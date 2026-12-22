import {well,stages,strings,completion,stringById,stageById,buildBha,clearance,fmt,yOf,programRows,toCsv,chapterTitles} from './construction-data.mjs';
import {sections} from './packages-data.mjs';

const $=id=>document.getElementById(id);
const detail=$('detail'),svg=$('schematic');
const NS='http://www.w3.org/2000/svg';
const sec=Object.fromEntries(sections.map(s=>[s.id,s]));
const pkgId={'36':'hole-36','26':'hole-26','17-5':'hole-17-5','12-25':'hole-12-25','8-5':'hole-8-5','6':'hole-6'};
const state={stage:'s12',tab:'hole',unit:'m'};

const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs)){if(v===false||v==null)continue;if(k==='class')n.className=v;else if(k==='text')n.textContent=v;else n.setAttribute(k,v===true?'':v);}
 for(const k of kids.flat())if(k!=null)n.append(k);return n;};
const se=(tag,attrs={},...kids)=>{const n=document.createElementNS(NS,tag);
 for(const [k,v] of Object.entries(attrs))if(v!=null&&v!==false)n.setAttribute(k,v);
 for(const k of kids.flat())if(k!=null)n.append(k);return n;};
const D=m=>fmt(m,state.unit);
const L=m=>fmt(m,state.unit,1);
const table=(cols,rows,{label,num=[]}={})=>{
 const head=el('thead',{},el('tr',{},...cols.map(c=>el('th',{scope:'col',text:c}))));
 const body=el('tbody');
 for(const r of rows)body.append(el('tr',{},...r.map((c,i)=>{
  const content=c instanceof Node?c:document.createTextNode(String(c??''));
  return i===0?el('th',{scope:'row'},content):el('td',{class:num.includes(i)?'num':null},content);})));
 return el('div',{class:'table',tabindex:'0',role:'region','aria-label':label},el('table',{},el('caption',{text:label}),head,body));
};
const optBadge=()=>el('span',{class:'badge',text:'Optional'});
const withBadge=(name,optional)=>{const f=document.createDocumentFragment();f.append(name);if(optional)f.append(optBadge());return f;};
const list=items=>el('ul',{class:'plain'},...items.map(t=>el('li',{text:t})));

// ---- Schematic -------------------------------------------------------------------------------
const CX=150,SC=4,LABEL_X=236,VW=440;
function drawSchematic(){
 svg.replaceChildren(svg.querySelector('title')||se('title',{id:'schematic-title'}));
 svg.querySelector('title').textContent='Well schematic: '+stages.map(s=>sec[s.sectionId].hole+' hole with '+stringById(s.stringId).size+' '+stringById(s.stringId).name.toLowerCase()).join('; ')+'. Total depth '+D(well.tdM)+'.';
 const defs=se('defs',{},se('pattern',{id:'hatch',width:5,height:5,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},
  se('rect',{width:5,height:5,fill:'#3a3220'}),se('line',{x1:0,y1:0,x2:0,y2:5,stroke:'#e6c07a','stroke-width':1.3})));
 svg.append(defs);
 svg.append(se('rect',{class:'earth',x:0,y:yOf(0),width:VW,height:yOf(well.tdM)-yOf(0)+30}));
 svg.append(se('line',{class:'gl',x1:6,x2:VW-6,y1:yOf(0),y2:yOf(0)}),se('text',{x:12,y:yOf(0)-5,class:'dim'},'Ground level'));

 // hole intervals and cement
 stages.forEach((s,i)=>{
  const p=sec[s.sectionId],top=i?stages[i-1].holeTdM:0,w=p.holeNum*SC;
  svg.append(se('rect',{class:'hole',x:CX-w/2,y:yOf(top),width:w,height:yOf(s.holeTdM)-yOf(top)}));
 });
 for(const [i,st] of strings.entries()){
  const prev=i?strings[i-1]:null,hole=sec[stageById(st.stage).sectionId].holeNum;
  const seg=(from,to,outerIn)=>{
   if(to<=from)return;const ow=outerIn*SC,iw=st.sizeNum*SC;
   for(const sgn of [-1,1])svg.append(se('rect',{class:'cement',x:sgn<0?CX-ow/2:CX+iw/2,y:yOf(from),width:(ow-iw)/2,height:yOf(to)-yOf(from)}));
  };
  const toc=st.tocM??st.shoeM;
  if(prev){seg(Math.max(toc,st.topM),Math.min(prev.shoeM,st.shoeM),prev.idIn);seg(Math.max(toc,prev.shoeM),st.shoeM,hole);}
  else seg(toc,st.shoeM,hole);
 }
 // interior fluid and casing steel
 for(const st of strings){
  const w=st.sizeNum*SC;
  for(const sgn of [-1,1])svg.append(se('rect',{class:'steel',x:sgn<0?CX-w/2:CX+w/2-3,y:yOf(st.topM),width:3,height:yOf(st.shoeM)-yOf(st.topM)}));
  svg.append(se('rect',{class:'steel',x:CX-w/2,y:yOf(st.shoeM)-3,width:w,height:3}));
  if(st.topM>0){// liner hanger
   svg.append(se('rect',{class:'tool',x:CX-w/2-5,y:yOf(st.topM),width:w+10,height:7,rx:1}));
  }
 }
 // completion
 if(state.stage==='completion'){
  completion.tubing.forEach(t=>{const wi=({'3-1/2"':3.5,'2-7/8"':2.875})[t.size]*SC;
   for(const sgn of [-1,1])svg.append(se('rect',{class:'tube',x:sgn<0?CX-wi/2:CX+wi/2-2,y:yOf(t.fromM),width:2,height:yOf(t.toM)-yOf(t.fromM)}));});
  const pw=stringById('c7').idIn*SC;
  svg.append(se('rect',{class:'tool',x:CX-pw/2,y:yOf(completion.packerM)-5,width:pw,height:10,rx:2}));
  const sv=completion.tools.find(t=>t.name.startsWith('Tubing-retrievable'));
  svg.append(se('rect',{class:'tool',x:CX-14,y:yOf(sv.depthM)-4,width:28,height:8,rx:2}));
  const [p0,p1]=completion.perforations,w45=stringById('c45').sizeNum*SC;
  for(let d=p0;d<=p1;d+=20)for(const sgn of [-1,1])svg.append(se('line',{class:'perf',x1:CX+sgn*(w45/2-2),x2:CX+sgn*(w45/2+10),y1:yOf(d),y2:yOf(d)}));
 }
 // labels
 for(const st of strings){
  const y=yOf(st.shoeM),x0=CX+st.sizeNum*SC/2;
  svg.append(se('line',{class:'lead',x1:x0,x2:LABEL_X-6,y1:y,y2:y}),
   se('text',{x:LABEL_X,y:y-2},st.size+' '+st.name.toLowerCase()),
   se('text',{x:LABEL_X,y:y+11,class:'dim'},'shoe '+D(st.shoeM)+(st.topM?' · top '+D(st.topM):'')));
 }
 stages.forEach((s,i)=>{const p=sec[s.sectionId],top=i?stages[i-1].holeTdM:0;
  svg.append(se('text',{x:CX-78,y:(yOf(top)+yOf(s.holeTdM))/2+4,'text-anchor':'end',class:'dim'},p.hole+' hole'));});
 // selection bands
 const items=[...stages.map((s,i)=>({id:s.id,from:i?stages[i-1].holeTdM:0,to:s.holeTdM,label:sec[s.sectionId].hole+' hole section'})),
  {id:'completion',from:0,to:well.tdM,label:'Completion'}];
 for(const it of items){
  const y0=yOf(it.from),y1=yOf(it.to);
  if(it.id==='completion')continue;
  if(it.id===state.stage)svg.append(se('rect',{class:'sel',x:0,y:y0,width:VW,height:y1-y0}),se('rect',{class:'selbar',x:0,y:y0,width:4,height:y1-y0}));
  const band=se('rect',{class:'band',x:0,y:y0,width:VW,height:y1-y0,tabindex:0,role:'button','aria-label':'Select '+it.label});
  band.addEventListener('click',()=>select(it.id));
  band.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(it.id);}});
  svg.append(band);
 }
}

// ---- Panels ----------------------------------------------------------------------------------
function holePanel(s){
 const p=sec[s.sectionId],st=stringById(s.stringId),c=clearance(s),i=stages.indexOf(s),top=i?stages[i-1].holeTdM:0;
 const g=el('dl',{class:'glance'},...[['Hole',p.hole+' · '+D(top)+' to '+D(s.holeTdM)],['Casing',st.size+' '+st.name.toLowerCase()],['Fluid',s.fluid],['Stage',p.stage]].map(([k,v])=>el('div',{},el('dt',{text:k}),el('dd',{text:v}))));
 const strTable=table(['Property','Value'],[
  ['Size and type',st.size+' '+st.name+(st.topM?' (liner)':'')],['Weight and grade',st.weight+', '+st.grade],['Connection',st.conn],
  ['ID / drift',st.idIn.toFixed(3)+'" / '+st.driftIn.toFixed(3)+'"'+(st.approx?' (approximate, made to order)':'')],
  ['Top / shoe',D(st.topM)+' / '+D(st.shoeM)+(st.overlapM?' · overlap '+D(st.overlapM)+' inside the previous string':'')],
  ['Cement top',D(st.tocM)],['Cementing',st.cement]],{label:'Casing string details'});
 const tag=(ok,tight)=>el('span',{class:'badge '+(ok?(tight?'warn':'ok'):'warn'),text:ok?(tight?'Tight':'Pass'):'Fails'});
 const cell=(margin)=>{if(margin==null)return 'Not applicable';const f=document.createDocumentFragment();f.append(margin.toFixed(3)+'" clear');f.append(tag(margin>0,margin<0.05));return f;};
 const clr=table(['Check','Limit','Margin'],[
  ['Largest tool OD ('+c.largestOdIn+'" bit)',c.prevString?'Previous casing drift '+c.driftIn.toFixed(3)+'"':'Open hole at surface',cell(c.driftMarginIn)],
  ['Largest tool OD','BOP bore '+(c.boreIn?c.boreIn.toFixed(3)+'"':'none at this stage'),cell(c.boreMarginIn)],
  ['Casing OD to run '+st.size,c.prevString?'Previous casing drift '+c.driftIn.toFixed(3)+'"':'Open hole',cell(c.casingMarginIn)]
 ],{label:'Clearance checks'});
 return [g,el('h3',{text:'Casing string'}),strTable,el('h3',{text:'Clearance'}),clr,
  el('p',{class:'muted',text:'Drift is the guaranteed minimum pipe bore for the stated weight. Tight margins need tolerance checks on the real bit, stabilisers and casing.'}),
  el('h3',{text:'Formation evaluation'}),list(s.evaluation),
  ...(s.notes.length?[el('h3',{text:'Notes'}),list(s.notes)]:[]),
  el('p',{},el('a',{href:'./packages.html#'+pkgId[s.sectionId],text:'Full equipment checklist for the '+p.hole+' hole section'}))];
}
function bhaPanel(s){
 const p=sec[s.sectionId],b=buildBha(s);let cum=0;
 const rows=b.components.map(c=>{cum+=c.len*c.n;
  const w=Math.max(8,c.odNum/p.holeNum*100),big=c.name==='String stabiliser'||c.name==='Drill bit';
  const bar=el('span',{class:'bar'+(big?' wide':''),style:'width:'+w+'%','aria-hidden':'true'});
  return [withBadge(c.name+(c.n>1?' × '+c.n:''),false),c.od,(c.bot?c.bot+' / ':'')+c.top,L(c.len*c.n),L(cum),bar];});
 const str=table(['Drill string above the BHA','OD','Specification','Length','Joints (about)'],b.stringRows.map(r=>[r.name,r.od,r.spec,L(r.lenM),r.joints]),{label:'Drill string above the BHA',num:[3,4]});
 const t=table(['Component (bottom to top)','OD','Connections','Length','From bit','Profile'],rows,{label:'BHA, bottom to top',num:[3,4]});
 t.querySelectorAll('tbody tr').forEach(tr=>tr.lastElementChild.classList.add('profile'));
 const safety=p.dpConn===p.dcConn?'Full-opening safety valve and inside BOP: '+p.dpConn+' for the whole string.':'Full-opening safety valve and inside BOP: '+p.dpConn+' for the pipe, plus crossovers to '+p.dcConn+' for the collars.';
 return [el('p',{},el('strong',{text:'Steering: '}),s.steer),
  el('div',{class:'glance'},...[['BHA length',L(b.bhaLenM)],['Bit',p.hole+', '+p.bitConn+' pin'],['Collars',p.dc+', '+p.dcConn],['Drill pipe',p.dpMain]].map(([k,v])=>el('div',{},el('dt',{text:k}),el('dd',{text:v})))),
  t,str,
  el('p',{class:'muted',text:'Lengths are typical single-component values and the counts are examples. A real BHA comes from a design that checks weight on bit, buckling, dogleg, torque and drag and hydraulics. Crossover subs are inserted wherever two connections do not mate. '+safety}),
  el('p',{},el('a',{href:'./bha.html',text:'Open the BHA geometry builder'}))];
}
function bopPanel(s){
 const b=s.bop,out=[el('h3',{text:b.title}),
  el('p',{class:'muted',text:b.boreIn?'Bore '+b.boreIn.toFixed(3)+'" · '+b.rating+'. Listed from the top of the stack down.':'No preventer on the well at this stage.'})];
 if(b.stack.length)out.push(el('ol',{class:'stack','aria-label':b.title+', top to bottom'},...[...b.stack].reverse().map(e=>el('li',{class:e.kind},el('b',{text:e.name}),el('span',{text:e.spec})))));
 if(b.lines.length)out.push(el('h3',{text:'Lines and manifold'}),list(b.lines));
 out.push(el('h3',{text:'Wellhead at this stage'}),list(s.wellhead));
 if(b.tests.length)out.push(el('h3',{text:'Testing'}),list(b.tests));
 if(b.notes.length)out.push(el('h3',{text:'Notes'}),list(b.notes));
 out.push(el('p',{},el('a',{href:'./learn.html#chapter-19',text:'Chapter 19: '+chapterTitles[19]})));
 return out;
}
function toolsPanel(s){
 const st=stringById(s.stringId),p=sec[s.sectionId];
 const rows=st.accessories.map(a=>[withBadge(a.name,a.optional),a.size,a.depthM==null?'Along the string':D(a.depthM),a.note]);
 return [el('h3',{text:'Run with the '+st.size+' '+st.name.toLowerCase()}),table(['Tool','Size','Depth','Note'],rows,{label:'Casing and cementing tools',num:[2]}),
  el('h3',{text:'Kept on call for this section'}),
  table(['Tool','Size','Note'],[
   ['Reverse-circulating junk basket and magnet',p.junk,'Not run by default.'],
   ['Fishing jar and bumper sub',p.fishJar,'Match the drilling jar OD and connection.'],
   ['Overshot and grapples','Sized to the fish','Tool joint '+p.tj+' and collar '+p.dc+' set the catch sizes.']],{label:'Contingency tools'}),
  el('p',{},el('a',{href:'./packages.html#fishing',text:'Fishing and contingency package'}),' · ',el('a',{href:'./packages.html#tubular-running',text:'Tubular running package'}))];
}
function completionStringPanel(){
 const tub=table(['Tubing','Interval','Weight and grade','ID / drift','Connection'],completion.tubing.map(t=>[t.size,D(t.fromM)+' to '+D(t.toM),t.weight+', '+t.grade,t.idIn.toFixed(3)+'" / '+t.driftIn.toFixed(3)+'"',t.conn]),{label:'Tubing strings'});
 const tools=table(['Tool (top to bottom)','Size','Depth','Note'],completion.tools.map(t=>[withBadge(t.name,t.optional),t.size,D(t.depthM),t.note]),{label:'Completion tools',num:[2]});
 return [el('p',{text:'3-1/2" tubing runs to the packer, then a 2-7/8" tail continues into the 4-1/2" liner. Perforations are between '+D(completion.perforations[0])+' and '+D(completion.perforations[1])+'.'}),tub,tools,
  el('p',{class:'muted',text:'Packer depth is above the 4-1/2" liner top ('+D(stringById('c45').topM)+') so it seals inside the 7" liner. Tail size, packer type and the lift method are design choices for the real well.'}),
  el('p',{},el('a',{href:'./packages.html#tubular-running',text:'Tubular running package (tubing sizes and weights)'}))];
}
function completionHeadPanel(){
 return [el('h3',{text:'Wellhead and tree (top to bottom)'}),el('ol',{class:'stack','aria-label':'Wellhead and tree, top to bottom'},...[...completion.wellhead].reverse().map(e=>el('li',{class:e.kind},el('b',{text:e.name}),el('span',{text:e.spec})))),
  el('h3',{text:'Notes'}),list(completion.notes)];
}

const tabsFor=id=>id==='completion'?[['string','Completion string'],['head','Wellhead and tree']]:[['hole','Hole and casing'],['bha','BHA'],['bop','BOP and wellhead'],['tools','Downhole tools']];
function render(){
 const isComp=state.stage==='completion',tabs=tabsFor(state.stage);
 if(!tabs.some(t=>t[0]===state.tab))state.tab=tabs[0][0];
 const picker=el('ul',{class:'picker','aria-label':'Choose a stage'},
  ...[...stages.map(s=>[s.id,sec[s.sectionId].hole+' hole',stringById(s.stringId).size+' '+(stringById(s.stringId).topM?'liner':'casing')]),['completion','Completion','Tubing and tree']].map(([id,a,b])=>{
   const bt=el('button',{type:'button','aria-current':String(id===state.stage)},a,el('small',{text:b}));bt.addEventListener('click',()=>select(id));return el('li',{},bt);}));
 const tablist=el('div',{role:'tablist','aria-label':'Details'},...tabs.map(([id,label])=>{
  const b=el('button',{type:'button',role:'tab',id:'tab-'+id,'aria-selected':String(id===state.tab),'aria-controls':'tabpanel',tabindex:id===state.tab?'0':'-1',text:label});
  b.addEventListener('click',()=>{state.tab=id;sync();render();document.getElementById('tab-'+id).focus();});
  b.addEventListener('keydown',e=>{const i=tabs.findIndex(t=>t[0]===id),n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
   if(n){e.preventDefault();state.tab=tabs[(i+n+tabs.length)%tabs.length][0];sync();render();document.getElementById('tab-'+state.tab).focus();}});
  return b;}));
 let body;
 if(isComp)body=state.tab==='head'?completionHeadPanel():completionStringPanel();
 else{const s=stageById(state.stage);body=({hole:holePanel,bha:bhaPanel,bop:bopPanel,tools:toolsPanel})[state.tab](s);}
 const title=isComp?'Completion':sec[stageById(state.stage).sectionId].hole+' hole · '+stringById(stageById(state.stage).stringId).size+' '+stringById(stageById(state.stage).stringId).name.toLowerCase();
 const panel=el('div',{role:'tabpanel',id:'tabpanel','aria-labelledby':'tab-'+state.tab},...body);
 detail.replaceChildren(el('h2',{text:title}),picker,tablist,panel);
 drawSchematic();renderProgram();
}
function renderProgram(){
 const rows=programRows().map(r=>[r.hole,D(r.fromM)+' to '+D(r.tdM),r.string+' '+r.name.toLowerCase(),r.weight+', '+r.grade,r.topM?D(r.topM):'Surface',D(r.shoeM),D(r.tocM),r.bop]);
 rows.push(['Completion','To '+D(well.tdM),'3-1/2" tubing, 2-7/8" tail','9.3 and 6.5 ppf, L-80',  'Surface',D(completion.tubing.at(-1).toM),'Not applicable','Tubing head and tree']);
 $('program').replaceChildren(table(['Section','Interval','Casing or liner','Weight and grade','Top','Shoe','Cement top','BOP at this stage'],rows,{label:'Well program',num:[1,4,5,6]}));
}
function select(id){state.stage=id;state.tab=tabsFor(id)[0][0];sync();render();}
function sync(){history.replaceState(null,'','#'+state.stage+'/'+state.tab);}

// ---- Setup -----------------------------------------------------------------------------------
$('summary').replaceChildren(...[['Total depth',D(well.tdM)],['Profile',well.profile],['Hole sections',String(stages.length)],['Casing and liners',String(strings.length)],['BOP rating','Up to 10,000 psi'],['Completion','3-1/2" tubing, 2-7/8" tail']].map(([k,v])=>el('div',{},el('dt',{text:k}),el('dd',{text:v}))));
document.querySelectorAll('input[name=unit]').forEach(r=>r.addEventListener('change',()=>{if(r.checked){state.unit=r.value;$('summary').firstElementChild.lastElementChild.textContent=D(well.tdM);render();}}));
$('print').addEventListener('click',()=>window.print());
$('csv').addEventListener('click',()=>{
 const blob=new Blob([toCsv()],{type:'text/csv;charset=utf-8'});
 const a=el('a',{href:URL.createObjectURL(blob),download:'opendrill-example-well-program.csv'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
});
const rel=$('related');
for(const n of [17,18,19,8,30])rel.append(el('li',{},el('a',{href:'./learn.html#chapter-'+n,text:'Chapter '+n+': '+chapterTitles[n]})));
rel.append(el('li',{},el('a',{href:'./packages.html',text:'Equipment packages by operation'})),el('li',{},el('a',{href:'./wellbore3d.html',text:'3D wellbore view'})));
function fromHash(){
 const [st,tab]=location.hash.slice(1).split('/');
 if(st&&(stageById(st)||st==='completion')){state.stage=st;state.tab=tab||tabsFor(st)[0][0];}
}
window.addEventListener('hashchange',()=>{fromHash();render();});
fromHash();render();
