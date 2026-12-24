// Written-out arithmetic for the drill-string worksheet, well cross-section, hole-section comparison and visual lab.
import {num} from './steps-pdf.mjs';

export function drillStringSteps({mud,sections,off,on}){
 const bf=1-mud/65.5,steps=[['Buoyancy factor = 1 − mud density ÷ 65.5','1 − '+num(mud)+' ÷ 65.5 = '+num(bf)]];
 let L=0,W=0,inside=0,annulus=0,blocked=false;
 sections.forEach((s,i)=>{
  const tag='Section '+(i+1)+': ',len=s.n*s.len,air=s.n*s.w*(s.byLength?s.len:1),cap=d2=>Math.PI/4*d2*len*12/9702;
  steps.push([tag+'length = count × length each',num(s.n)+' × '+num(s.len)+' = '+num(len)+' ft']);
  steps.push([tag+'weight in air',(s.byLength?num(s.n)+' × '+num(s.len)+' ft × '+num(s.w)+' lbf/ft':num(s.n)+' × '+num(s.w)+' lbf each')+' = '+num(air)+' lbf']);
  steps.push([tag+'weight in mud = air weight × buoyancy factor',num(air)+' × '+num(bf)+' = '+num(air*bf)+' lbf']);
  steps.push([tag+'inside capacity (9702 in³ = 1 bbl)','π ÷ 4 × '+num(s.id)+'² × '+num(len)+' × 12 ÷ 9702 = '+num(cap(s.id**2))+' bbl']);
  steps.push([tag+'diametral clearance = bore − OD',num(s.bore)+' − '+num(s.od)+' = '+num(s.bore-s.od)+' in']);
  if(s.bore>s.od){
   const a=cap(s.bore**2-s.od**2);annulus+=a;
   steps.push([tag+'annular capacity','π ÷ 4 × ('+num(s.bore)+'² − '+num(s.od)+'²) × '+num(len)+' × 12 ÷ 9702 = '+num(a)+' bbl']);
  }else{blocked=true;steps.push([tag+'annular capacity','No positive clearance, so no annular volume.']);}
  L+=len;W+=air;inside+=cap(s.id**2);
 });
 const answers=[['Total tally',num(L)+' ft'],['Weight in air',num(W)+' lbf'],['Weight in mud',num(W*bf)+' lbf'],['Inside capacity',num(inside)+' bbl'],['Annular capacity',blocked?'Not available: a section has no positive clearance':num(annulus)+' bbl']];
 steps.push(['Total tally = sum of section lengths',num(L)+' ft'],['Total weight in mud = total air weight × buoyancy factor',num(W)+' × '+num(bf)+' = '+num(W*bf)+' lbf']);
 steps.push(['Total inside capacity = sum of section inside capacities',num(inside)+' bbl']);
 if(!blocked)steps.push(['Total annular capacity = sum of section annular capacities',num(annulus)+' bbl']);
 if(Number.isFinite(off)&&Number.isFinite(on)&&on>=0&&on<=off){
  steps.push(['Weight on bit = off-bottom hookload − on-bottom hookload',num(off)+' − '+num(on)+' = '+num(off-on)+' lbf']);
  answers.push(['Weight on bit (hookload)',num(off-on)+' lbf']);
 }
 return {steps,answers};
}

export function wellSteps(parts,strings){
 const steps=[],answers=[];let top=0;
 parts.forEach((r,i)=>{
  const tag=(r.name||'Section '+(i+1))+': ';
  steps.push([tag+'interval length = bottom depth − previous bottom',num(r.bottom)+' − '+num(top)+' = '+num(r.bottom-top)+' ft']);
  if(r.casing){
   steps.push([tag+'casing length = shoe depth − top depth',num(r.shoe)+' − '+num(r.top)+' = '+num(r.shoe-r.top)+' ft']);
   steps.push([tag+'clearance per side = (hole − casing OD) ÷ 2','('+num(r.hole)+' − '+num(r.casing)+') ÷ 2 = '+num((r.hole-r.casing)/2)+' in']);
   answers.push([tag+'clearance per side',num((r.hole-r.casing)/2)+' in']);
  }else steps.push([tag+'casing','Open hole, so there is no casing length or clearance.']);
  top=r.bottom;
 });
 answers.unshift(['Well depth',num(top)+' ft']);
 let bottom=top;
 ['Drill collars','Heavyweight drill pipe','Drill pipe'].forEach((name,i)=>{
  if(!strings[i])return;
  steps.push([name+': top depth = bottom of this part − its length',num(bottom)+' − '+num(strings[i])+' = '+num(bottom-strings[i])+' ft']);
  answers.push([name,num(bottom-strings[i])+'–'+num(bottom)+' ft']);
  bottom-=strings[i];
 });
 return {steps,answers};
}

// a is the result of analyse() from wob.mjs
export function holeSteps(hole,a){
 const counted=a.rows.filter(r=>r.counted),tag=hole+' hole: ';
 return [
  [tag+'buoyancy factor = 1 − mud density ÷ 65.5','1 − '+num(a.mud)+' ÷ 65.5 = '+num(a.bf)],
  ...counted.map(r=>[tag+r.name+' axial weight = air weight × buoyancy × cos(inclination)',num(r.air)+' × '+num(a.bf)+' × '+num(a.cos)+' = '+num(r.axial)+' lbf']),
  [tag+'weight counted toward WOB',counted.map(r=>num(r.axial)).join(' + ')+' = '+num(a.governing)+' lbf'],
  [tag+'factored WOB = design factor × counted weight',num(a.factor)+' × '+num(a.governing)+' = '+num(a.maxWob)+' lbf'],
  [tag+'difference = factored WOB − target',num(a.maxWob)+' − '+num(a.target)+' = '+num(a.headroom)+' lbf'],
  [tag+'neutral point = start of section + (target − weight below) ÷ weight per foot',a.np?num(a.np.row.from)+' + ('+num(a.target)+' − '+num(a.np.row.cumAxialBefore)+') ÷ '+num(a.np.row.axial/a.np.row.L)+' = '+num(a.np.at)+' ft above bit':'The target is not reached within the listed sections.']
 ];
}

export function labSteps(id,v,r){
 const s=(what,work)=>[what,work],d=r.details.map(x=>x[0]);
 if(id==='darcy')return [
  s('Permeability in m² = mD × 9.869233e−16',num(v.k)+' × 9.869233e−16 = '+(v.k*9.869233e-16).toExponential(6)+' m²'),
  s('Pressure difference in Pa = kPa × 1000',num(v.dp)+' × 1000 = '+num(v.dp*1000)+' Pa'),
  s('Viscosity in Pa·s = cP × 0.001',num(v.mu)+' × 0.001 = '+num(v.mu*.001)+' Pa·s'),
  s('Flow rate q = k × A × ΔP ÷ (μ × L)',(v.k*9.869233e-16).toExponential(6)+' × '+num(v.a)+' × '+num(v.dp*1000)+' ÷ ('+num(v.mu*.001)+' × '+num(v.length)+') = '+d[0].toExponential(6)+' m³/s'),
  s('Flow per day = q × 86400',d[0].toExponential(6)+' × 86400 = '+num(r.value)+' m³/day')];
 if(id==='hydrostatic')return [
  s('Pressure gradient = 0.052 × mud weight','0.052 × '+num(v.mw)+' = '+num(d[0])+' psi/ft'),
  s('Pressure = gradient × true vertical depth',num(d[0])+' × '+num(v.depth)+' = '+num(r.value)+' psi')];
 if(id==='annular'){const q=231*v.q;return [
  s('Open annular area = π × (hole² − pipe²) ÷ 4','π × ('+num(v.hole)+'² − '+num(v.pipe)+'²) ÷ 4 = '+num(d[0])+' in²'),
  s('Flow in in³/min = gal/min × 231','231 × '+num(v.q)+' = '+num(q)+' in³/min'),
  s('Velocity in in/min = flow ÷ area',num(q)+' ÷ '+num(d[0])+' = '+num(q/d[0])+' in/min'),
  s('Velocity in ft/min = in/min ÷ 12',num(q/d[0])+' ÷ 12 = '+num(r.value)+' ft/min')];}
 if(id==='water-cut')return [
  s('Total liquid = oil + water',num(v.oil)+' + '+num(v.water)+' = '+num(d[0])+' bbl/day'),
  s('Water fraction = water ÷ total',num(v.water)+' ÷ '+num(d[0])+' = '+num(v.water/d[0])),
  s('Water cut = fraction × 100',num(v.water/d[0])+' × 100 = '+num(r.value)+' %')];
 return [
  s('Bulk rock volume = 7758 × area × thickness','7758 × '+num(v.a)+' × '+num(v.h)+' = '+num(d[0])+' bbl'),
  s('Pore volume = bulk volume × porosity ÷ 100',num(d[0])+' × '+num(v.phi)+' ÷ 100 = '+num(d[1])+' rb'),
  s('Oil-filled volume = pore volume × (1 − Sw ÷ 100)',num(d[1])+' × (1 − '+num(v.sw)+' ÷ 100) = '+num(d[2])+' rb'),
  s('Tank oil = oil-filled volume ÷ Bo',num(d[2])+' ÷ '+num(v.bo)+' = '+num(r.value)+' STB')];
}
