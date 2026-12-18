"""Build the public headline index. No article bodies or publisher markup are stored."""
import concurrent.futures, datetime as dt, email.utils, html, json, re, sys
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

sources = {
    'Offshore Energy': 'https://www.offshore-energy.biz/feed/',
    'LNG Prime': 'https://lngprime.com/feed/',
    'U.S. EIA': 'https://www.eia.gov/rss/todayinenergy.xml',
    'OilPrice.com': 'https://oilprice.com/rss/main',
    'Offshore Engineer': 'https://www.oedigital.com/rss',
}
pattern = re.compile(r'\b(oil|gas|lng|lpg|crude|petroleum|opec\w*|brent|wti|diesel|gasoline|refiner\w*|petrochem\w*|drill\w*|rigs?|fpso\w*|tanker\w*|subsea|pipeline\w*|hydrocarbon\w*|frack\w*|shale|aramco|adnoc|qatarenergy|exxon\w*|chevron|petrobras|totalenergies|baker hughes|halliburton|slb|condensate|wellhead\w*|oilfield\w*|wellbore\w*|upstream)\b', re.I)
UTC = dt.timezone.utc

def date(text):
    try:
        t = dt.datetime.fromisoformat(text.replace('Z', '+00:00'))
    except ValueError:
        t = email.utils.parsedate_to_datetime(text)
    if not t or not t.tzinfo:
        raise ValueError('Missing timezone')
    return t.astimezone(UTC)

def parse(name, data, now):
    if len(data)>3_000_000 or b'<!doctype' in data.lower() or b'<!entity' in data.lower():
        raise ValueError('Expected a small RSS or Atom feed')
    root = ET.fromstring(data)
    host = urlsplit(sources[name]).hostname.removeprefix('www.')
    found = []
    for item in root.findall('.//item') + root.findall('.//{*}entry'):
        try:
            title = ' '.join(html.unescape(item.findtext('{*}title','')).split())
            link = item.find('{*}link')
            url = urlsplit((link.text or link.get('href','')).strip())
            if url.scheme not in ('http','https') or url.netloc.lower() not in (host,'www.'+host) or not url.path.strip('/'):
                continue
            if not 8 <= len(title) <= 350 or '<' in title or not pattern.search(title):
                continue
            raw = next((item.findtext('{*}'+k) for k in ['pubDate','published','date','updated'] if item.findtext('{*}'+k)), '')
            stamp = date(raw.strip())
            if not now-dt.timedelta(days=30) <= stamp <= now:
                continue
            found.append(dict(title=title,source=name,url=urlunsplit(('https',url.netloc,url.path,url.query,'')),published=stamp.isoformat()))
        except (TypeError,AttributeError,ValueError,OverflowError):
            continue
    return found

def fetch(name):
    try:
        req = Request(sources[name], headers={'User-Agent':'OpenDrill-Headlines/1.0 (+https://rajkumar0103.github.io/opendrill/)', 'Accept':'application/rss+xml,application/atom+xml,application/xml,text/xml'})
        with urlopen(req,timeout=15) as r:
            rows = parse(name,r.read(3_000_001),dt.datetime.now(UTC))
        print(name,len(rows),'relevant items')
        return rows
    except Exception as exc:
        print(name,'unavailable',type(exc).__name__,str(exc)[:90])
        return []

def build(path):
    now = dt.datetime.now(UTC)
    old = json.loads(path.read_text()) if path.exists() else {'items':[]}
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        fresh = [row for rows in pool.map(fetch,sources) for row in rows]
    if not fresh:
        sys.exit('No current matching articles. Keeping last successful index.')
    unique = {}
    for row in old['items']+fresh:
        if now-dt.timedelta(days=30) <= date(row['published']) <= now:
            unique[row['url']]=row
    seen=set()
    items=[]
    for row in sorted(unique.values(),key=lambda x:x['published'],reverse=True):
        key=re.sub(r'\W','',row['title'].casefold())
        if key not in seen:
            items.append(row)
            seen.add(key)
    result={'checked':now.isoformat(timespec='seconds'),'active':sorted({r['source'] for r in fresh}),'items':items[:100]}
    path.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')

if __name__=='__main__':
    build(Path(sys.argv[1]))
