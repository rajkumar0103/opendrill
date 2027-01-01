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
 {file:'clear-path.html',href:'./clear-path.html',group:'learn',nav:'Petroleum clear path',icon:'learn',title:'Petroleum Engineering Clear Path | OpenDrill',description:'A 25-subject educational study outline from engineering foundations to career preparation, with existing lessons, practice tools and clear limits.'},
 {file:'academy.html',href:'./academy.html',nav:'Learning roadmap',title:'Petroleum engineering learning roadmap | OpenDrill',description:'Follow eight stages of the petroleum lifecycle with foundation lessons, drilling chapters, visual labs and applied exercises.'},
 {file:'field.html',href:'./field.html',nav:'Interactive petroleum field',css:['./landing.css'],title:'Interactive petroleum field | OpenDrill',description:'Explore onshore and offshore wells in a conceptual coastal field and inspect simulated field measurements.'},
 {file:'industry.html',href:'./industry.html',nav:'Oil and gas news',css:['./news.css'],title:'Oil and gas industry news | OpenDrill',description:'Browse oil and gas headlines by publisher and subject, with links to the original reports.'},
 {file:'tools.html',href:'./tools.html',nav:'Tool directory',title:'Engineering tools | OpenDrill',description:'Choose an engineering calculator, analyse drilling performance, build a bottom hole assembly or work through a directional survey.'},
 {file:'glossary.html',href:'./glossary.html',group:'learn',nav:'Glossary',title:'Petroleum engineering glossary | OpenDrill',description:'Search petroleum engineering terms, abbreviations and definitions across the well lifecycle.'},
 {file:'subsurface.html',href:'./subsurface.html',group:'calculate',nav:'Subsurface tools',css:['./subsurface.css'],title:'Subsurface and production calculators | OpenDrill',description:'Work through 13 calculations from log interpretation to production and practise 52 technical interview question pairs.'},
 {file:'forecast.html',href:'./forecast.html',group:'learn',nav:'Reservoir lab',css:['./forecast.css','./news.css'],title:'Reservoir and production lab | OpenDrill',description:'Explore exponential decline, gas material balance, Vogel inflow and nodal analysis with interactive plots and interview cases.'},
 {file:'case.html',href:'./case.html',group:'learn',nav:'Sable well study',title:'From log to first flow | OpenDrill',description:'Use five worked examples to connect water saturation, oil volume, pressure buildup and well productivity.'},
 {file:'index.html',href:'./',group:'start',nav:'Home',icon:'home',custom:true,title:'OpenDrill | Petroleum Engineering & Drilling Calculators',description:'OpenDrill is a free, open-source petroleum engineering learning platform with drilling calculators, worked examples, a 3D rig and interview practice.'},
 {file:'lessons.html',href:'./lessons.html',group:'learn',nav:'Foundation lessons',icon:'learn',css:['./lessons.css'],title:'Foundation lessons | OpenDrill',description:'A structured petroleum engineering course from units and geology through drilling, completions, well testing and economics.'},
 {file:'learn.html',href:'./learn.html',group:'learn',nav:'Drilling chapters',icon:'learn',title:'OpenDrill Academy | Drilling engineering',description:'Introductory drilling and petroleum engineering chapters with worked examples, self-checks and interactive visuals.'},
 {file:'drilling-worksheets.html',href:'./drilling-worksheets.html',group:'calculate',nav:'Drilling worksheets',title:'Drilling worksheets | OpenDrill',description:'Tally a drill string, find weight on bit from a BHA package, draw hole sections and casing as a well cross-section, and review tool packages by hole section.'},
 {file:'calculators.html',href:'./calculators.html',group:'calculate',nav:'Calculators',css:['./hub.css'],title:'OpenDrill | Engineering calculators',description:'Use 89 petroleum engineering calculators across drilling, reservoir, geology, production, subsea and economics, with worked steps, units and limits.'},
 {file:'wellsite.html',href:'./wellsite.html',group:'calculate',nav:'Well-site toolkit',title:'OpenDrill | Well-site toolkit',description:'Work through kill mud weight, ICP, FCP, pump strokes, ROP, standpipe pressure and cement slurry volume with worked formulas.'},
 {file:'troubleshooting.html',href:'./troubleshooting.html',group:'learn',nav:'Problem scenarios',title:'OpenDrill | Drilling problem scenarios',description:'Solve fictional drilling problems: kicks, losses, stuck pipe, washouts, cementing and coring, with step-by-step solutions.'},
 {file:'visual-lab.html',href:'./visual-lab.html',group:'calculate',nav:'Visual lab',custom:true,title:'Visual Engineering Lab | OpenDrill',description:'Explore five interactive visual labs in reservoir, production and drilling engineering.'},
 {file:'methodology.html',href:'./methodology.html',group:'learn',nav:'Methodology',title:'OpenDrill | Methodology and validation',description:'Inspect the formula checks, sources, software version and limits of each OpenDrill calculator.'},
 {file:'about.html',href:'./about.html',group:'learn',nav:'About',title:'OpenDrill | About the project',description:'Meet the OpenDrill project, follow updates and find citation and contribution information.'},
 {file:'bha.html',href:'./bha.html',group:'calculate',nav:'BHA builder',icon:'bha',title:'OpenDrill | BHA geometry builder',description:'Build a bottomhole assembly sequence and inspect length, OD and ID summaries.'},
 {file:'construction.html',href:'./construction.html',group:'calculate',nav:'Well construction',icon:'rig',title:'OpenDrill | Example well construction',description:'Follow one example land well from the 36 inch conductor to the completion: casing, BHA, BOP stack, wellhead and downhole tools for each hole section.'},
 {file:'packages.html',href:'./packages.html',group:'calculate',nav:'Equipment packages',icon:'bha',title:'OpenDrill | Drilling equipment packages by hole size',description:'Browse typical tool and equipment packages for 36, 26, 17-1/2, 12-1/4, 8-1/2 and 6 inch holes, tubular running, well control, fishing and P&A.'},
 {file:'ddr.html',href:'./ddr.html',group:'calculate',nav:'DDR & NPT',icon:'ddr',title:'OpenDrill | DDR and NPT dashboard',description:'Analyse daily drilling report activity, weighted ROP and non-productive time.'},
 {file:'survey.html',href:'./survey.html',group:'calculate',nav:'Directional surveys',icon:'survey',title:'OpenDrill | Directional survey explorer',description:'Minimum-curvature survey coordinates, dogleg severity and trajectory plots.'},
 {file:'interview.html',href:'./interview.html',group:'learn',nav:'Interview centre',icon:'interview',css:['./interview.css'],title:'OpenDrill | Petroleum engineering interview centre',description:'Practise petroleum engineering interview questions across disciplines, with worked answers and self-checks.'},
 {file:'references.html',href:'./references.html',group:'learn',nav:'Manuals & references',icon:'library',css:['./references.css'],title:'OpenDrill | Petroleum engineering reference library',description:'Search curated petroleum engineering manuals, textbooks, official training syllabi, technical reports and standards by discipline and access type.'},
 {file:'rig3d.html',href:'./rig3d.html',group:'explore',nav:'3D virtual rig',icon:'rig',title:'OpenDrill | 3D virtual rig',description:'Explore an interactive, physically shaded 3D drilling rig and link each system to calculators and academy chapters.'},
 {file:'wellbore3d.html',href:'./wellbore3d.html',group:'explore',nav:'3D wellbore',icon:'well',title:'OpenDrill | 3D wellbore',description:'Visualise a directional survey as a 3D wellbore with casing, formations and dogleg severity colouring.'}
];
export const byFile=f=>pages.find(p=>p.file===f);
export const synced=pages.filter(p=>p.file);
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const icon=k=>'<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>';
export function head(p){
 const url=SITE+(p.file==='index.html'?'':p.file),t=esc(p.title),d=esc(p.description);
 return '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+t+'</title><meta name="description" content="'+d+'"><link rel="canonical" href="'+url+'"><meta name="theme-color" content="#101f32"><meta property="og:type" content="website"><meta property="og:site_name" content="OpenDrill"><meta property="og:title" content="'+t+'"><meta property="og:description" content="'+d+'"><meta property="og:url" content="'+url+'"><meta property="og:image" content="'+SITE+'og-image.png"><meta property="og:image:alt" content="OpenDrill: open-source petroleum engineering education"><meta name="twitter:card" content="summary_large_image">'+structured(p)+(p.preconnect?'<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>':'');
}
export function links(p){return '<link rel="icon" type="image/svg+xml" href="./brand.svg"><link rel="stylesheet" href="./workspace.css">'+(p.css||[]).map(h=>'<link rel="stylesheet" href="'+h+'">').join('');}
export function top(p){
 const link=(file,label)=>{const x=byFile(file+'.html');return '<a href="'+x.href+'"'+(p.file===x.file?' aria-current="page"':'')+'>'+esc(label||x.nav)+'</a>'};
 const curriculum='<a href="./curriculum/">Curriculum beta</a>';
 const menu=siteMap.map(g=>{
  if(g.files.length===1)return link(g.files[0],g.label);
  const current=g.files.some(f=>p.file===f+'.html');
  return '<details'+(current?' class="here"':'')+'><summary>'+esc(g.label)+'</summary><div>'+g.files.map(f=>link(f)).join('')+(g.label==='Academy'?curriculum:'')+'</div></details>';
 }).join('');
 return '<a class="skip" href="#main">Skip to content</a><header class="mast"><a class="od-logo" href="./"><img src="./brand.svg" width="34" height="34" alt="">OpenDrill</a><button id="menu-toggle" aria-controls="od-nav" aria-expanded="false">Menu</button><nav id="od-nav" aria-label="Main navigation">'+menu+'</nav><button id="od-find" type="button" aria-label="Search OpenDrill, Control or Command K">Search</button><button id="mode" aria-label="Switch colour theme" type="button">☀</button></header><div class="app-content">';
}
export const siteMap=[
 {label:'Home',files:['index']},
 {label:'Academy',files:['clear-path','academy','lessons','learn','case','construction']},
 {label:'Engineering tools',files:['tools','calculators','drilling-worksheets','wellsite','subsurface','bha','packages','ddr','survey']},
 {label:'Simulation lab',files:['field','rig3d','wellbore3d','visual-lab','forecast']},
 {label:'Career centre',files:['interview','troubleshooting']},
 {label:'Library',files:['references','glossary']},
 {label:'Industry',files:['industry']},
 {label:'About',files:['about','methodology']}
];
export function foot(){
 const col=g=>'<div><strong class="foot-h">'+esc(g.label)+'</strong>'+g.files.map(f=>{const x=byFile(f+'.html');return '<a href="'+x.href+'">'+esc(x.nav)+'</a>'}).join('')+(g.label==='Academy'?'<a href="./curriculum/">Curriculum beta</a>':'')+'</div>';
 return '<footer class="od-foot"><nav class="foot-map" aria-label="Site map">'+siteMap.filter(g=>g.files.length>1).map(col).join('')+'</nav><div class="foot-base"><small class="built-by">Built by Raj Kumar Mandapalli · Educational use only · Free and open source</small><a href="./about.html">About OpenDrill</a><a href="./methodology.html">Methodology &amp; validation</a><a href="'+REPO+'/blob/main/CHANGELOG.md">Changelog</a><a href="'+REPO+'">GitHub</a></div></footer></div>';
}
export const shell='<link rel="stylesheet" href="./opendrill-theme.css"><link rel="stylesheet" href="./control.css"><link rel="stylesheet" href="./platform.css"><script src="./theme.js"></script><link rel="manifest" href="./manifest.webmanifest"><script type="module" src="./control.mjs"></script>';
export const regions={head:'chrome:head',links:'chrome:links',top:'chrome:top',foot:'chrome:foot'};
export function sync(html,p){
 const put=(src,key,body)=>{const a='<!--'+regions[key]+'-->',b='<!--/'+regions[key]+'-->',i=src.indexOf(a),j=src.indexOf(b);
  if(i<0||j<i)throw Error(p.file+': missing '+a+' markers');return src.slice(0,i+a.length)+body+src.slice(j);};
 if(p.custom)return put(put(put(html,'links',shell),'top',top(p)),'foot',foot());
 return put(put(put(put(html,'head',head(p)),'links',links(p)+shell),'top',top(p)),'foot',foot());
}
export function sitemap(){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...pages.filter(p=>p.file).map(p=>p.file==='index.html'?'':p.file),'curriculum/'].map(path=>' <url><loc>'+SITE+path+'</loc></url>').join('\n')+'\n</urlset>\n';}
export const robots=()=>'User-agent: *\nAllow: /\nSitemap: '+SITE+'sitemap.xml\n';

function structured(p){
 const org={'@type':'Organization',name:'OpenDrill',url:SITE,founder:{'@type':'Person',name:'Raj Kumar Mandapalli'}};
 const obj=p.file==='learn.html'?{'@type':'Course',provider:org}:p.file==='calculators.html'?{'@type':'SoftwareApplication',applicationCategory:'EducationalApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}:{'@type':'WebPage'};
 return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...obj,name:p.title,description:p.description,author:{'@type':'Person',name:'Raj Kumar Mandapalli'}})+'</script>';
}
