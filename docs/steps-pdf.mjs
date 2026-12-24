// Shared "show every step, save as PDF" control.
// data = {title, inputs:[[label,value]], steps:[[what, working]], answers:[[label,value]], notes:[text]}
export const num=x=>new Intl.NumberFormat('en-US',{maximumSignificantDigits:7}).format(x);
export function stepsReport(data){
 return {title:data.title+' — step by step',sections:[
  {title:'Your inputs',headers:['Input','Value'],rows:data.inputs},
  {title:'Step by step',headers:['Step','What we do','Working'],rows:data.steps.map(([what,work],i)=>[i+1,what,work])},
  {title:'Answer',headers:['Result','Value'],rows:data.answers}
 ],notes:data.notes.filter(Boolean)};
}
function style(){
 if(document.getElementById('od-steps-style'))return;
 const s=document.createElement('style');s.id='od-steps-style';
 s.textContent='.od-pdf{margin:10px 0;padding:9px 16px;font:600 14px/1.4 system-ui,sans-serif;color:#06131f;background:#72d5ff;border:0;border-radius:10px;cursor:pointer}.od-pdf:disabled{opacity:.45;cursor:default}.od-steps{margin:14px 0}.od-steps summary{cursor:pointer;font-weight:700}.od-steps li{margin:0 0 8px;overflow-wrap:anywhere}.od-steps code{display:block;white-space:normal}';
 document.head.append(s);
}
// A button that opens the printable view. get() returns the data, or null when the inputs are invalid.
export function pdfButton(get,filename){
 style();
 const b=document.createElement('button');b.type='button';b.className='od-pdf';b.textContent='Save steps as PDF';
 b.addEventListener('click',async()=>{
  const data=get();if(!data)return;
  const {downloadReport}=await import('./report.mjs');
  downloadReport(stepsReport(data),filename);
 });
 return b;
}
// A numbered list of steps plus the PDF button, for tools that had no on-screen working.
export function stepPanel(host,filename){
 let data=null;
 const box=document.createElement('details');box.className='od-steps';box.open=true;
 const summary=document.createElement('summary');summary.textContent='Step-by-step working';
 const ol=document.createElement('ol'),button=pdfButton(()=>data,filename);
 box.append(summary,ol,button);host.append(box);
 return {show(next){
  data=next;ol.replaceChildren();box.hidden=!next;
  if(!next)return;
  for(const [what,work] of next.steps){
   const li=document.createElement('li'),code=document.createElement('code');
   code.textContent=work;li.append(what,code);ol.append(li);
  }
 }};
}
