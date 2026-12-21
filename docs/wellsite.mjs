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
