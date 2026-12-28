// A learning navigator, not an assessment or certification system.
export const disciplines=[
 {id:'geoscience',name:'Petroleum geoscience',status:'Foundations available',requires:[],topics:['Petroleum systems and basin formation','Rock properties and trapping','Formation evaluation and petrophysics'],href:'./learn.html#chapter-2'},
 {id:'reservoir',name:'Reservoir engineering',status:'Initial visual labs available',requires:['geoscience'],topics:['Available: Darcy flow and oil-in-place volumetrics','Planned: PVT and material balance','Planned: recovery mechanisms and simulation'],href:'./visual-lab.html#darcy'},
 {id:'drilling',name:'Drilling engineering',status:'Available · educational',requires:['geoscience'],topics:['Rig systems and well geometry','BHA, directional surveys and hydraulics','Drilling calculators, visual hydrostatics and annular velocity'],href:'./tools.html'},
 {id:'completions',name:'Completions & intervention',status:'Foundations available',requires:['drilling','reservoir'],topics:['Completion architecture','Well testing and stimulation concepts','Slickline, wireline and coiled tubing'],href:'./learn.html#chapter-30'},
 {id:'production',name:'Production engineering',status:'Initial visual lab available',requires:['reservoir','completions'],topics:['Available: water cut and produced-liquid composition','Planned: inflow and outflow performance','Planned: artificial lift and multiphase flow'],href:'./visual-lab.html#water-cut'},
 {id:'facilities',name:'Surface facilities & processing',status:'Planned workspace',requires:['production'],topics:['Separation and dehydration','Gas treatment and compression','Gathering and flow assurance'],href:'./references.html'},
 {id:'economics',name:'Economics & field development',status:'Foundations available',requires:['reservoir','production'],topics:['Field development planning','Cash flow and NPV concepts','Uncertainty and project evaluation'],href:'./learn.html#chapter-28'},
 {id:'hse',name:'HSE, integrity & sustainability',status:'Foundations available',requires:[],topics:['Safety and barrier concepts','Lifecycle integrity','Environmental impact and decommissioning'],href:'./learn.html#chapter-6'},
 {id:'digital',name:'Digital petroleum engineering',status:'Foundations available',requires:['drilling','reservoir'],topics:['Data literacy and DDR','Reproducible computation','Introductory digital twin concepts'],href:'./learn.html#chapter-31'}
];
export function parseReviewed(value){try{const v=JSON.parse(value||'[]');return new Set(Array.isArray(v)?v.filter(id=>disciplines.some(d=>d.id===id&&d.id!=='facilities')):[]);}catch{return new Set();}}
export function initRoadmap(root=document){
 const el=id=>root.getElementById(id),shell=el('skill-roadmap');if(!shell)return;
 let reviewed=new Set();try{reviewed=parseReviewed(localStorage.getItem('opendrill-roadmap-reviewed-v1'));}catch{}let current=disciplines[0].id;
 const nodes=el('skill-nodes'),btns=new Map(),doc=nodes.ownerDocument;
 function make(tag,txt,cls){const n=doc.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n;}
 function render(){const d=disciplines.find(x=>x.id===current);for(const x of disciplines){const b=btns.get(x.id);if(!b)continue;b.setAttribute('aria-pressed',String(x.id===current));b.querySelector('.skill-state').textContent=reviewed.has(x.id)?'Reviewed':x.status;}
  el('skill-name').textContent=d.name;el('skill-status').textContent=d.status;el('skill-prereqs').textContent=d.requires.length?d.requires.map(id=>disciplines.find(x=>x.id===id).name).join(' · '):'Start here; no suggested prerequisites.';
  el('skill-topics').replaceChildren(...d.topics.filter(t=>!t.startsWith('Planned')).map(t=>make('li',t)));const link=el('skill-link');link.href=d.href;link.textContent=d.status.startsWith('Planned')?'Browse available references':'Open lesson or lab';
  el('skill-review').textContent=reviewed.has(d.id)?'Mark as not reviewed':'Mark roadmap topic as reviewed';el('skill-review').setAttribute('aria-pressed',String(reviewed.has(d.id)));el('skill-progress').value=reviewed.size;el('skill-progress-label').textContent=reviewed.size+' of '+(disciplines.length-1)+' topics reviewed on this device';
 }
 for(const [name,ids] of [['Subsurface',['geoscience','reservoir']],['Well & field',['drilling','completions','production','facilities']],['Cross-disciplinary',['economics','hse','digital']]]){const group=make('div','','skill-group');group.append(make('h3',name,'skill-group-name'));for(const id of ids){const d=disciplines.find(x=>x.id===id),b=make('button','','skill-node');b.type='button';b.append(make('strong',d.name),make('span',d.status,'skill-state'));b.addEventListener('click',()=>{current=id;render();});btns.set(id,b);group.append(b);}nodes.append(group);}
 el('skill-review').addEventListener('click',()=>{if(reviewed.has(current))reviewed.delete(current);else reviewed.add(current);try{localStorage.setItem('opendrill-roadmap-reviewed-v1',JSON.stringify([...reviewed]));}catch{}render();});shell.hidden=false;el('discipline-fallback').hidden=true;render();
}
if(typeof document!=='undefined')initRoadmap();
