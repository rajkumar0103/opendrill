// Single source of truth for site-wide page chrome (head metadata, sidebar, top bar, footer).
// Pages keep only their own <main>; run `node tools/sync-site.mjs` after editing this file.
export const REPO='https://github.com/rajkumar0103/opendrill';
export const SITE='https://rajkumar0103.github.io/opendrill/';
export const groups=[
 {id:'start',label:null},
 {id:'learn',label:'Learn'},
 {id:'calculate',label:'Calculate'},
 {id:'explore',label:'Explore in 3D'}
];
const I={
 home:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
 learn:'<path d="M3 5c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2zM12 7v14"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M7 6h10M8 11h1m6 0h1M8 15h1m6 0h1M8 19h1m6 0h1"/>',
 bha:'<path d="M10 2h4v5h-4zM8 7h8v5H8zM10 12h4v6h-4zM7 18h10l-5 4z"/>',
 ddr:'<path d="M4 3v17h17M8 16v-5m5 5V6m5 10v-8"/>',
 survey:'<path d="M4 3v17h17M7 5v4c0 6 5 8 12 8"/><circle cx="7" cy="5" r="1.5"/><circle cx="19" cy="17" r="1.5"/>',
 rig:'<path d="M12 2l6 20H6zM8 14h8M9.5 9h5M5 22h14"/>',
 library:'<path d="M4 3h14v18H4zM8 7h6M8 11h6M8 15h4M18 6h3v15h-3"/>',
 interview:'<path d="M4 4h16v11H9l-5 4zM8 8h8M8 11h5"/>',
 well:'<path d="M8 2v8c0 6 4 6 8 12M11 2v8c0 4 2 5 5 9"/>'
};
export const pages=[
 {file:'index.html',href:'./',group:'start',nav:'Home',icon:'home',custom:true,title:'OpenDrill | Explore petroleum engineering',description:'Open-source petroleum engineering education, starting with drilling engineering, petroleum geoscience and interactive engineering workspaces.'},
 {file:'learn.html',href:'./learn.html',group:'learn',nav:'OpenDrill Academy',icon:'learn',title:'OpenDrill Academy | Drilling engineering',description:'Introductory drilling and petroleum engineering chapters with worked examples, self-checks and interactive visuals.'},
 {file:null,href:'./#calculator-section',group:'calculate',nav:'Calculators',icon:'calc',virtual:true},
 {file:'bha.html',href:'./bha.html',group:'calculate',nav:'BHA builder',icon:'bha',title:'OpenDrill | BHA geometry builder',description:'Build a bottomhole assembly sequence and inspect length, OD and ID summaries.'},
 {file:'ddr.html',href:'./ddr.html',group:'calculate',nav:'DDR & NPT',icon:'ddr',title:'OpenDrill | DDR and NPT dashboard',description:'Analyse daily drilling report activity, weighted ROP and non-productive time.'},
 {file:'survey.html',href:'./survey.html',group:'calculate',nav:'Directional surveys',icon:'survey',title:'OpenDrill | Directional survey explorer',description:'Minimum-curvature survey coordinates, dogleg severity and trajectory plots.'},
 {file:'interview.html',href:'./interview.html',group:'learn',nav:'Interview centre',icon:'interview',css:['./interview.css'],title:'OpenDrill | Petroleum engineering interview centre',description:'Practise petroleum engineering interview questions across disciplines, with worked answers and self-checks.'},
 {file:'references.html',href:'./references.html',group:'learn',nav:'Manuals & references',icon:'library',css:['./references.css'],title:'OpenDrill | Petroleum engineering reference library',description:'Search curated petroleum engineering manuals, textbooks, official training syllabi, technical reports and standards by discipline and access type.'},
 {file:'rig3d.html',preconnect:true,href:'./rig3d.html',group:'explore',nav:'3D virtual rig',icon:'rig',title:'OpenDrill | 3D virtual rig',description:'Explore an interactive, physically shaded 3D drilling rig and link each system to calculators and academy chapters.'},
 {file:'wellbore3d.html',preconnect:true,href:'./wellbore3d.html',group:'explore',nav:'3D wellbore',icon:'well',title:'OpenDrill | 3D wellbore',description:'Visualise a directional survey as a 3D wellbore with casing, formations and dogleg severity colouring.'}
];
export const byFile=f=>pages.find(p=>p.file===f);
export const synced=pages.filter(p=>p.file&&!p.custom);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const icon=k=>'<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>';
export function head(p){
 const url=SITE+(p.file==='index.html'?'':p.file),t=esc(p.title),d=esc(p.description);
 return '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+t+'</title><meta name="description" content="'+d+'"><link rel="canonical" href="'+url+'"><meta name="theme-color" content="#101f32"><meta property="og:type" content="website"><meta property="og:site_name" content="OpenDrill"><meta property="og:title" content="'+t+'"><meta property="og:description" content="'+d+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+SITE+'og-image.png"><meta property="og:image:alt" content="OpenDrill: open-source petroleum engineering education"><meta name="twitter:card" content="summary_large_image">'+(p.preconnect?'<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>':'');
}
export function links(p){return '<link rel="icon" type="image/svg+xml" href="./brand.svg"><link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./icon-192.png"><link rel="stylesheet" href="./workspace.css">'+(p.css||[]).map(h=>'<link rel="stylesheet" href="'+h+'">').join('')+'<link rel="stylesheet" href="./palette.css"><script type="module" src="./palette.mjs"></script><script type="module" src="./pwa.mjs"></script>';}
export function top(p){
 const nav=groups.map(g=>{const items=pages.filter(x=>x.group===g.id);
  return (g.label?'<p class="nav-label">'+g.label+'</p>':'')+'<nav aria-label="'+(g.label||'Home')+'">'+items.map(x=>'<a href="'+x.href+'"'+(x.file===p.file?' aria-current="page"':'')+'>'+icon(x.icon)+esc(x.nav)+'</a>').join('')+'</nav>';}).join('');
 const g=groups.find(x=>x.id===p.group);
 const crumb='<a href="./">Home</a> / '+(g.label?g.label+' / ':'')+'<b>'+esc(p.nav)+'</b>';
 return '<a class="skip" href="#main">Skip to content</a><aside class="app-sidebar" aria-label="Site sidebar"><a class="brand" href="./"><img src="./brand.svg" alt="" width="43" height="43"><span><strong>OpenDrill</strong><small>Petroleum field atlas</small></span></a>'+nav+'<div class="sidebar-bottom"><strong>Open source · MIT</strong>Release candidate 4<br><a href="'+REPO+'">GitHub source</a><br><a href="'+REPO+'/blob/main/REVIEW.md">Engineering review</a></div></aside><div class="app-content"><header class="app-topbar"><span class="crumb">'+crumb+'</span><span class="top-status"><i class="status-dot" aria-hidden="true"></i><a href="'+REPO+'/issues/1">Educational prototype</a></span></header>';
}
export function foot(){
 const col=(t,items)=>'<div><h2>'+t+'</h2><ul>'+items.map(([h,l])=>'<li><a href="'+h+'">'+l+'</a></li>').join('')+'</ul></div>';
 return '<footer class="app-footer"><div class="footer-grid"><div><strong>OpenDrill</strong><p>Free, open-source educational drilling engineering. Not validated for operational use.</p></div>'
 +col('Learn',pages.filter(x=>x.group==='learn').map(x=>[x.href,x.nav]))
 +col('Calculate',pages.filter(x=>x.group==='calculate').map(x=>[x.href,x.nav]))
 +col('Explore in 3D',pages.filter(x=>x.group==='explore').map(x=>[x.href,x.nav]))
 +col('Project',[[REPO,'GitHub'],[REPO+'/issues','Report an issue'],[REPO+'/blob/main/CONTRIBUTING.md','Contribute'],[REPO+'/blob/main/REVIEW.md','Engineering review']])
 +'</div><p class="footer-note">MIT licensed · AI-assisted educational software · Never enter confidential well data.</p></footer></div>';
}
export const regions={head:'chrome:head',links:'chrome:links',top:'chrome:top',foot:'chrome:foot'};
export function sync(html,p){
 const put=(src,key,body)=>{const a='<!--'+regions[key]+'-->',b='<!--/'+regions[key]+'-->',i=src.indexOf(a),j=src.indexOf(b);
  if(i<0||j<i)throw Error(p.file+': missing '+a+' markers');return src.slice(0,i+a.length)+body+src.slice(j);};
 return put(put(put(put(html,'head',head(p)),'links',links(p)),'top',top(p)),'foot',foot());
}
export function sitemap(){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.filter(p=>p.file).map(p=>' <url><loc>'+SITE+(p.file==='index.html'?'':p.file)+'</loc></url>').join('\n')+'\n</urlset>\n';}
export const robots=()=>'User-agent: *\nAllow: /\nSitemap: '+SITE+'sitemap.xml\n';
