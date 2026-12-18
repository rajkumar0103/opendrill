import datetime,unittest
from tools.news import parse,UTC
class NewsTest(unittest.TestCase):
    def test_filter(self):
        now=datetime.datetime(2026,12,18,tzinfo=UTC)
        def item(title,link='https://oilprice.com/a',date='Thu, 17 Dec 2026 12:01:00 GMT'):
            return f'<item><title>{title}</title><link>{link}</link><pubDate>{date}</pubDate></item>'
        data='<rss><channel>'+item('Oil &amp; gas markets')+item('Weather forecast')+item('Gas production','https://bad.example/a')+item('New LNG deal',date='invalid')+item('Late oil news',date='Sat, 19 Dec 2026 12:00:00 GMT')+'</channel></rss>'
        rows=parse('OilPrice.com',data.encode(),now)
        self.assertEqual([r['title'] for r in rows],['Oil & gas markets'])
        with self.assertRaises(ValueError):parse('OilPrice.com',b'<!DOCTYPE rss><rss/>',now)
