// Adds the step-by-step panels to the drill-string worksheet and well cross-section on the calculators page.
import {stepPanel} from './steps-pdf.mjs';
import {drillStringSteps,wellSteps} from './worksheet-steps.mjs';
const $=s=>document.querySelector(s),value=(node,q)=>node.querySelector(q).valueAsNumber;
const labelled=(node,prefix)=>[...node.querySelectorAll('input,select')].filter(i=>i.value!=='').map(i=>[prefix+i.closest('label').firstChild.textContent.trim(),i.tagName==='SELECT'?i.selectedOptions[0].text:i.value]);
function wire(form,panel,read){
 const refresh=()=>panel.show(read());
 for(const type of ['input','change','click','submit','reset'])form.addEventListener(type,()=>queueMicrotask(refresh));
 refresh();
}
const ds=$('#ds-form'),dsHost=document.createElement('div');ds.after(dsHost);
wire(ds,stepPanel(dsHost,'drill-string-steps'),()=>{
 if(!$('#ds-totals').children.length)return null;
 const rows=[...$('#ds-rows').children];
 const get=k=>value(ds,'[data-field='+k+']');
 const sections=rows.map(r=>({...Object.fromEntries(['n','len','w','od','id','bore'].map(k=>[k,value(r,'[data-field='+k+']')])),byLength:r.querySelector('[data-field=basis]').value==='length'}));
 const inputs=[['Mud density (ppg)',String(get('mud'))],...rows.flatMap((r,i)=>labelled(r,'Section '+(i+1)+' · '))];
 if(Number.isFinite(get('off')))inputs.push(['Off-bottom hookload (lbf)',String(get('off'))]);
 if(Number.isFinite(get('on')))inputs.push(['On-bottom hookload (lbf)',String(get('on'))]);
 return {title:'Drill string tally, volumes and weight on bit',inputs,...drillStringSteps({mud:get('mud'),sections,off:get('off'),on:get('on')}),notes:['Educational model: vertical, fully immersed steel, equal fluid density inside and outside. It ignores drag, pressure effects and stretch.']};
});
const wb=$('#wb-form'),wbHost=document.createElement('div');$('#wb-info').after(wbHost);
wire(wb,stepPanel(wbHost,'well-cross-section-steps'),()=>{
 if($('#wb-error').textContent)return null;
 const rows=[...$('#wb-rows').children];
 const parts=rows.map((r,i)=>({name:r.querySelector('[data-well=name]').value||'Section '+(i+1),...Object.fromEntries(['hole','bottom','casing','top','shoe'].map(k=>[k,value(r,'[data-well='+k+']')]))}));
 const strings=['collars','heavy','pipe'].map(k=>value(wb,'[data-string='+k+']'));
 const inputs=[...rows.flatMap((r,i)=>labelled(r,parts[i].name+' · ')),['Drill collars length (ft)',String(strings[0])],['Heavyweight drill pipe length (ft)',String(strings[1])],['Drill pipe length (ft)',String(strings[2])]];
 return {title:'Well cross-section',inputs,...wellSteps(parts,strings),notes:['Schematic vertical well. Clearances are nominal body clearances, not running clearances through couplings.']};
});
