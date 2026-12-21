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

// Step-by-step working using the visitor's own numbers: formula, substitution, then answer.
const n=(v,d=0)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const g=v=>v.toLocaleString('en-US',{maximumFractionDigits:4});
export const working={
 kill(v){const r=killSheet(v),gradient=.052*v.mw,base=.052*v.tvd,extra=v.sidpp/base;return [
  'Mud pressure gradient = 0.052 × MW = 0.052 × '+g(v.mw)+' = '+g(gradient)+' psi/ft.',
  'Hydrostatic pressure = gradient × TVD = '+g(gradient)+' × '+g(v.tvd)+' = '+n(r.hydrostatic)+' psi.',
  'Formation pressure = hydrostatic + SIDPP = '+n(r.hydrostatic)+' + '+g(v.sidpp)+' = '+n(r.formation)+' psi.',
  'Pressure per 1 ppg at this depth = 0.052 × TVD = 0.052 × '+g(v.tvd)+' = '+g(base)+' psi/ppg.',
  'Extra mud weight needed = SIDPP ÷ that value = '+g(v.sidpp)+' ÷ '+g(base)+' = '+n(extra,3)+' ppg.',
  'Kill mud weight = MW + extra = '+g(v.mw)+' + '+n(extra,3)+' = '+n(v.mw+extra,3)+' ppg, rounded up to '+n(r.kmw,1)+' ppg.',
  'ICP = SCRP + SIDPP = '+g(v.scrp)+' + '+g(v.sidpp)+' = '+n(r.icp)+' psi.',
  'Density ratio = KMW ÷ MW = '+n(r.kmw,1)+' ÷ '+g(v.mw)+' = '+n(r.kmw/v.mw,4)+'.',
  'FCP = SCRP × density ratio = '+g(v.scrp)+' × '+n(r.kmw/v.mw,4)+' = '+n(r.fcp)+' psi.'];},
 strokes(v){const r=strokes(v),l=v.liner*v.liner,i=v.pipeId*v.pipeId,h=v.hole*v.hole,o=v.pipeOd*v.pipeOd;return [
  'Square the liner ID: '+g(v.liner)+' × '+g(v.liner)+' = '+g(l)+' in².',
  'Efficiency as a decimal = '+g(v.efficiency)+' ÷ 100 = '+g(v.efficiency/100)+'.',
  'Pump output = 0.000243 × liner² × stroke × efficiency = 0.000243 × '+g(l)+' × '+g(v.stroke)+' × '+g(v.efficiency/100)+' = '+n(r.output,4)+' bbl/stroke.',
  'Drill string capacity = ID² ÷ 1029.4 = '+g(i)+' ÷ 1029.4 = '+n(i/1029.4,5)+' bbl/ft.',
  'Drill string volume = capacity × length = '+n(i/1029.4,5)+' × '+g(v.length)+' = '+n(r.inside,1)+' bbl.',
  'Square the diameters: hole '+g(v.hole)+'² = '+g(h)+', pipe '+g(v.pipeOd)+'² = '+g(o)+'.',
  'Annular capacity = (hole² − pipe²) ÷ 1029.4 = ('+g(h)+' − '+g(o)+') ÷ 1029.4 = '+n((h-o)/1029.4,5)+' bbl/ft.',
  'Annular volume = capacity × length = '+n((h-o)/1029.4,5)+' × '+g(v.length)+' = '+n(r.annulus,1)+' bbl.',
  'Strokes, surface to bit = string volume ÷ pump output = '+n(r.inside,1)+' ÷ '+n(r.output,4)+' = '+n(r.toBit)+' strokes.',
  'Strokes, bit to surface = annular volume ÷ pump output = '+n(r.annulus,1)+' ÷ '+n(r.output,4)+' = '+n(r.toSurface)+' strokes.'];},
 rop(v){const r=rop(v);return ['Footage drilled = '+g(v.footage)+' ft.','On-bottom drilling time = '+g(v.hours)+' h.','ROP = footage ÷ hours = '+g(v.footage)+' ÷ '+g(v.hours)+' = '+n(r,1)+' ft/h.'];},
 spp(v){const r=spp(v),a=v.surface+v.string,b=a+v.bit;return ['SPP = surface + drill string + bit + annular losses.',
  'Surface + drill string = '+g(v.surface)+' + '+g(v.string)+' = '+g(a)+' psi.',
  'Add the bit loss = '+g(a)+' + '+g(v.bit)+' = '+g(b)+' psi.',
  'Add the annular loss = '+g(b)+' + '+g(v.annulus)+' = '+n(r)+' psi.'];},
 cement(v){const r=cement(v),h=v.hole*v.hole,o=v.casingOd*v.casingOd,i=v.casingId*v.casingId,ca=(h-o)/1029.4,ct=i/1029.4,bare=ca*v.openLength,factor=1+v.excess/100,ft3=r.total*5.6146;return [
  'Square the diameters: hole² = '+g(h)+', casing OD² = '+g(o)+', casing ID² = '+g(i)+'.',
  'Annular capacity = (hole² − OD²) ÷ 1029.4 = ('+g(h)+' − '+g(o)+') ÷ 1029.4 = '+n(ca,5)+' bbl/ft.',
  'Annular volume = capacity × open-hole length = '+n(ca,5)+' × '+g(v.openLength)+' = '+n(bare,1)+' bbl.',
  'Excess factor = 1 + '+g(v.excess)+' ÷ 100 = '+g(factor)+'.',
  'Annular slurry with excess = '+n(bare,1)+' × '+g(factor)+' = '+n(r.annulus,1)+' bbl.',
  'Casing capacity = ID² ÷ 1029.4 = '+g(i)+' ÷ 1029.4 = '+n(ct,5)+' bbl/ft.',
  'Shoe track volume = '+n(ct,5)+' × '+g(v.shoeTrack)+' = '+n(r.track,1)+' bbl.',
  'Total slurry = annular + shoe track = '+n(r.annulus,1)+' + '+n(r.track,1)+' = '+n(r.total,1)+' bbl.',
  'Total in cubic feet = '+n(r.total,1)+' × 5.6146 = '+n(ft3,1)+' ft³.',
  'Sacks = ft³ ÷ yield = '+n(ft3,1)+' ÷ '+g(v.yieldFt3)+' = '+n(ft3/v.yieldFt3,2)+', rounded up to '+n(r.sacks)+'.',
  'Displacement = casing capacity × float collar depth = '+n(ct,5)+' × '+g(v.collarDepth)+' = '+n(r.displacement,1)+' bbl.'];}
};
