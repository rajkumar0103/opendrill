// Well-site teaching calculations: kill sheet, pump strokes, ROP, SPP and cement volumes.
// Oilfield units. Educational only; not a kill sheet or cement programme.
const num=(v,name,positive=false)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<0||(positive&&v===0))throw new Error(name+(positive?' must be greater than zero.':' must be zero or more.'));return v;};
export const capacity=(od,id=0)=>{num(od,'Diameter',true);num(id,'Inner pipe diameter');if(id>=od)throw new Error('Pipe OD must be smaller than the surrounding diameter.');return (od*od-id*id)/1029.4;};
export function killSheet({mw,tvd,sidpp,scrp}){
 num(mw,'Mud weight',true);num(tvd,'TVD',true);num(sidpp,'SIDPP');num(scrp,'Slow circulating pressure',true);
 const hydrostatic=.052*mw*tvd,exact=mw+sidpp/(.052*tvd);
 // Kill weight is rounded up to 0.1 ppg so it is never below the calculated value.
 const kmw=Math.ceil(exact*10-1e-6)/10;
 return {hydrostatic,formation:hydrostatic+sidpp,kmw,icp:scrp+sidpp,fcp:scrp*kmw/mw};
}
export function strokes({pipeId,pipeOd,hole,length,liner,stroke,efficiency}){
 num(length,'Length',true);num(liner,'Liner size',true);num(stroke,'Stroke length',true);num(efficiency,'Efficiency',true);
 if(efficiency>100)throw new Error('Efficiency cannot exceed 100 percent.');
 num(pipeId,'Pipe ID',true);if(pipeId>=pipeOd)throw new Error('Pipe ID must be smaller than pipe OD.');
 const output=.000243*liner*liner*stroke*efficiency/100,inside=capacity(pipeId)*length,annulus=capacity(hole,pipeOd)*length;
 return {output,inside,annulus,toBit:inside/output,toSurface:annulus/output};
}
export function rop({footage,hours}){num(footage,'Footage drilled');num(hours,'On-bottom hours',true);return footage/hours;}
export function spp({surface,string,bit,annulus}){return num(surface,'Surface loss')+num(string,'Drill string loss')+num(bit,'Bit loss')+num(annulus,'Annular loss');}
export function cement({hole,casingOd,casingId,openLength,excess,shoeTrack,collarDepth,yieldFt3}){
 num(openLength,'Open-hole cement length',true);num(excess,'Excess');num(shoeTrack,'Shoe track length');num(collarDepth,'Float collar depth',true);num(yieldFt3,'Slurry yield',true);
 num(casingId,'Casing ID',true);if(casingId>=casingOd)throw new Error('Casing ID must be smaller than casing OD.');
 const annulus=capacity(hole,casingOd)*openLength*(1+excess/100),track=capacity(casingId)*shoeTrack,total=annulus+track;
 return {annulus,track,total,sacks:Math.ceil(total*5.6146/yieldFt3),displacement:capacity(casingId)*collarDepth};
}

// Step-by-step working using the visitor's own numbers. Each function validates through its calculator first.
const n=(v,d=0)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const g=v=>v.toLocaleString('en-US',{maximumFractionDigits:4});
export const working={
 kill(v){const r=killSheet(v),base=.052*v.tvd;return [
  'Hydrostatic pressure: 0.052 × '+g(v.mw)+' × '+g(v.tvd)+' = '+n(r.hydrostatic)+' psi.',
  'Formation pressure: '+n(r.hydrostatic)+' + '+g(v.sidpp)+' = '+n(r.formation)+' psi.',
  'Extra mud weight: '+g(v.sidpp)+' ÷ (0.052 × '+g(v.tvd)+') = '+n(v.sidpp/base,3)+' ppg.',
  'Kill mud weight: '+g(v.mw)+' + '+n(v.sidpp/base,3)+' = '+n(v.mw+v.sidpp/base,3)+', rounded up to '+n(r.kmw,1)+' ppg.',
  'ICP: '+g(v.scrp)+' + '+g(v.sidpp)+' = '+n(r.icp)+' psi.',
  'FCP: '+g(v.scrp)+' × '+n(r.kmw,1)+' ÷ '+g(v.mw)+' = '+n(r.fcp)+' psi.'];},
 strokes(v){const r=strokes(v);return [
  'Pump output: 0.000243 × '+g(v.liner)+'² × '+g(v.stroke)+' × '+g(v.efficiency/100)+' = '+n(r.output,4)+' bbl/stroke.',
  'Drill string volume: '+g(v.pipeId)+'² ÷ 1029.4 × '+g(v.length)+' = '+n(r.inside,1)+' bbl.',
  'Annular volume: ('+g(v.hole)+'² − '+g(v.pipeOd)+'²) ÷ 1029.4 × '+g(v.length)+' = '+n(r.annulus,1)+' bbl.',
  'Surface to bit: '+n(r.inside,1)+' ÷ '+n(r.output,4)+' = '+n(r.toBit)+' strokes.',
  'Bit to surface: '+n(r.annulus,1)+' ÷ '+n(r.output,4)+' = '+n(r.toSurface)+' strokes.'];},
 rop(v){const r=rop(v);return ['Divide footage by on-bottom hours: '+g(v.footage)+' ÷ '+g(v.hours)+' = '+n(r,1)+' ft/h.'];},
 spp(v){const r=spp(v);return ['Surface plus drill string: '+g(v.surface)+' + '+g(v.string)+' = '+g(v.surface+v.string)+' psi.',
  'Add the bit: '+g(v.surface+v.string)+' + '+g(v.bit)+' = '+g(v.surface+v.string+v.bit)+' psi.',
  'Add the annulus: '+g(v.surface+v.string+v.bit)+' + '+g(v.annulus)+' = '+n(r)+' psi.'];},
 cement(v){const r=cement(v),bare=r.annulus/(1+v.excess/100);return [
  'Annular volume: ('+g(v.hole)+'² − '+g(v.casingOd)+'²) ÷ 1029.4 × '+g(v.openLength)+' = '+n(bare,1)+' bbl.',
  'Add open-hole excess: '+n(bare,1)+' × '+g(1+v.excess/100)+' = '+n(r.annulus,1)+' bbl.',
  'Shoe track: '+g(v.casingId)+'² ÷ 1029.4 × '+g(v.shoeTrack)+' = '+n(r.track,1)+' bbl.',
  'Total slurry: '+n(r.annulus,1)+' + '+n(r.track,1)+' = '+n(r.total,1)+' bbl.',
  'Cubic feet: '+n(r.total,1)+' × 5.6146 = '+n(r.total*5.6146,1)+' ft³.',
  'Sacks: '+n(r.total*5.6146,1)+' ÷ '+g(v.yieldFt3)+' = '+n(r.total*5.6146/v.yieldFt3,2)+', rounded up to '+n(r.sacks)+'.',
  'Displacement: '+g(v.casingId)+'² ÷ 1029.4 × '+g(v.collarDepth)+' = '+n(r.displacement,1)+' bbl.'];}
};
