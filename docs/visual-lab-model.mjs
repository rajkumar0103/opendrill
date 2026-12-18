import {calculators} from './calculators.mjs';

// Fictional classroom examples only. Input intervals are demonstration ranges, not operating limits.
const field=(key,label,symbol,unit,min,max,step,value,explain)=>({key,label,symbol,unit,min,max,step,value,explain});
export const fmt=(n,d=3)=>n!==0&&Math.abs(n)<10**(-d)?n.toExponential(3):n.toLocaleString('en-US',{maximumFractionDigits:d});
const result=(value,unit,label,details,working,insight)=>({value,unit,label,details,working,insight});
const hydro=calculators.find(c=>c.name==='Hydrostatic pressure');
const annular=calculators.find(c=>c.name==='Annular velocity');
export const labs=[
{id:'darcy',discipline:'Reservoir engineering',name:'Flow through porous rock',short:'Darcy flow',formula:'Q = k A Δp / (μ L)',description:'Explore steady single-phase flow through a horizontal porous core.',
source:['Penn State — Subsurface Fluid Flow, section 3.1','https://personal.ems.psu.edu/~fkd/courses/eme_497/lecture_materials/4_1_Subsurface_Fluid_Flow.pdf#page=3'],
assumptions:'Homogeneous porous core, steady incompressible single-phase horizontal laminar flow. No gravity, multiphase or wellbore effects. Motion is schematic, not computational fluid dynamics.',
fields:[
field('k','Permeability','k','mD',1,1000,1,150,'Intrinsic permeability describes the ability of a connected pore network to transmit fluid.'),
field('a','Cross-sectional area','A','m²',.1,20,.1,3,'A larger cross-sectional area allows more flow for the same pressure gradient.'),
field('dp','Pressure difference','Δp','kPa',0,2000,10,500,'The upstream-to-downstream pressure difference drives flow.'),
field('mu','Dynamic viscosity','μ','cP',.5,20,.1,2,'Higher viscosity means more resistance to fluid motion.'),
field('length','Core length','L','m',.1,100,.1,10,'A longer path gives a smaller average pressure gradient for the same pressure difference.')],
calculate(v){const q=v.k*9.869233e-16*v.a*v.dp*1000/(v.mu*.001*v.length),daily=q*86400;return result(daily,'m³/day','Volumetric flow rate',[[q,'m³/s','SI flow rate'],[v.dp/v.length,'kPa/m','Pressure gradient'],[daily/v.a,'m/day','Darcy flux']],'( '+fmt(v.k)+' × 9.869233e−16 × '+fmt(v.a)+' × '+fmt(v.dp)+' × 1000 ) ÷ ( '+fmt(v.mu)+' × 0.001 × '+fmt(v.length)+' ) × 86400 = '+fmt(daily,6)+' m³/day',v.dp===0?'Without a pressure difference, this horizontal model predicts zero flow.':'Holding other inputs constant, doubling permeability doubles flow; doubling viscosity halves it.');}},
{id:'volumetrics',discipline:'Reservoir engineering',name:'Oil initially in place',short:'Volumetrics',formula:'N ≈ 7758 A h φ (1 − S_w) / Bₒ',description:'Follow bulk rock volume into pore volume, oil-filled pore volume and equivalent stock-tank oil volume.',
source:['Texas A&M University repository — volumetric estimates, equations 49–51','https://oaktrust.library.tamu.edu/server/api/core/bitstreams/3c70dd7d-bb56-4445-8b94-3bea521b9fc2/content#page=114'],
assumptions:'Uniform net oil-bearing rock, oil and water only, average effective porosity and initial water saturation, constant initial oil formation volume factor. No recovery factor or commercial classification; oil in place is not recoverable reserves.',
fields:[
field('a','Reservoir area','A','acre',1,5000,1,320,'Areal footprint of the modeled net interval.'),
field('h','Net oil-bearing thickness','h','ft',1,250,1,25,'Aggregate thickness of modeled oil-bearing rock; not gross thickness.'),
field('phi','Effective porosity','φ','%',0,45,1,20,'Pore space as a percentage of bulk rock volume, converted to fraction.'),
field('sw','Initial water saturation','S_w','%',0,100,1,30,'Water-filled fraction of pore volume; with oil and water only, the remaining fraction is oil.'),
field('bo','Oil formation volume factor','Bₒ','rb/STB',.5,3,.01,1.25,'Reservoir oil volume per unit of stock-tank oil volume.')],
calculate(v){const bulk=v.a*v.h*7758,pore=bulk*v.phi/100,oil=pore*(1-v.sw/100),n=oil/v.bo;return result(n,'STB','Initial oil in place',[[bulk,'bbl','Bulk rock volume equivalent'],[pore,'rb','Pore volume'],[oil,'rb','Oil-filled pore volume']],'7758 × '+fmt(v.a)+' × '+fmt(v.h)+' × ('+fmt(v.phi)+'/100) × (1 − '+fmt(v.sw)+'/100) ÷ '+fmt(v.bo)+' = '+fmt(n)+' STB','Higher water saturation reduces the oil-filled share of the pore volume. Oil in place is not recoverable reserves.');}},
{id:'hydrostatic',discipline:'Drilling engineering',name:'Hydrostatic pressure profile',short:'Hydrostatics',formula:'P ≈ 0.052 × MW × TVD',description:'Explore the linear pressure contribution of a fictional constant-density static fluid column.',
source:['OpenStax College Physics — pressure and depth (P = ρgh)','https://openstax.org/books/college-physics/pages/11-section-summary'],
assumptions:'Uniform static density, zero surface gauge pressure, approximate oilfield conversion, vertical depth only. No circulation, friction, compressibility, formation pressure, temperature, surface backpressure or well-control design.',
fields:[
field('mw','Fluid density','MW','ppg',1,16,.1,9,'Fluid weight in pounds per US gallon; higher density produces a steeper hydrostatic gradient.'),
field('depth','True vertical depth','TVD','ft',0,10000,10,3000,'Vertical drop from the reference surface, not measured depth along a well.')],
calculate(v){const p=hydro.run(v.mw,v.depth);return result(p,'psi','Hydrostatic contribution',[[.052*v.mw,'psi/ft','Approximate gradient'],[v.depth/2,'ft','Midpoint depth'],[p/2,'psi','Midpoint pressure']],'0.052 × '+fmt(v.mw)+' × '+fmt(v.depth)+' = '+fmt(p)+' psi','Pressure contribution increases linearly with vertical depth under these assumptions; this is not a pressure-window assessment.');}},
{id:'annular',discipline:'Drilling engineering',name:'Annular flow geometry',short:'Annular velocity',formula:'A = π(D² − d²)/4;  v = 231 Q/(12 A)',description:'Compare geometry and bulk-average axial velocity for a full circular concentric annulus.',
source:['SLB Energy Glossary — annular velocity; Q = vA by volumetric continuity','https://glossary.slb.com/en/terms/a/annular_velocity'],
assumptions:'Uniform concentric circular geometry and full annulus, average velocity only. No eccentricity, friction, rheology, cuttings, hole-cleaning evaluation or flow recommendations.',
fields:[
field('q','Volumetric flow','Q','US gpm',0,500,5,200,'Volume crossing a section per minute. A fictional input, not a recommended flow rate.'),
field('hole','Outer diameter','D','in',3,18,.1,9,'Diameter of the outer circular fluid boundary.'),
field('pipe','Inner pipe OD','d','in',1,17,.1,5,'Outer diameter of the central pipe, which must be smaller than the outer boundary.')],
calculate(v){if(v.pipe>=v.hole)throw new Error('Inner pipe OD must be smaller than outer diameter.');const a=Math.PI*(v.hole-v.pipe)*(v.hole+v.pipe)/4,vel=annular.run(v.q,v.hole,v.pipe);return result(vel,'ft/min','Bulk-average annular velocity',[[a,'in²','Open annular area'],[100*a/(Math.PI*v.hole**2/4),'%','Open area fraction'],[(v.hole-v.pipe)/2,'in','Radial clearance']],'A = π('+fmt(v.hole)+'² − '+fmt(v.pipe)+'²)/4 = '+fmt(a,6)+' in²; v = 231 × '+fmt(v.q)+' ÷ (12 × '+fmt(a,6)+') = '+fmt(vel)+' ft/min','At fixed flow, reducing annular area increases average velocity. It does not establish acceptable operating conditions.');}},
{id:'water-cut',discipline:'Production engineering',name:'Produced liquid composition',short:'Water cut',formula:'WC = 100 Q_w / (Q_o + Q_w)',description:'Explore produced oil, water and the water fraction of total liquid volume at common reference conditions.',
source:['SLB Energy Glossary — water cut','https://glossary.slb.com/en/terms/w/water_cut'],
assumptions:'Oil and water only; rates measured over the same interval and at the same reference conditions. No gas fraction or reservoir saturation inference. Water cut is undefined at zero total liquid.',
fields:[
field('oil','Oil liquid rate','Q_o','bbl/day',0,3000,10,700,'Oil volume per day measured at the common reference conditions.'),
field('water','Water liquid rate','Q_w','bbl/day',0,3000,10,300,'Water volume per day measured at those same reference conditions.')],
calculate(v){const total=v.oil+v.water;if(total===0)throw new Error('At least one liquid rate must be positive.');const wc=100*v.water/total;return result(wc,'%','Water cut',[[total,'bbl/day','Total liquid rate'],[100*v.oil/total,'%','Oil fraction'],[v.oil,'bbl/day','Oil liquid rate']],'100 × '+fmt(v.water)+' ÷ ('+fmt(v.oil)+' + '+fmt(v.water)+') = '+fmt(wc)+'%','Water cut describes the produced liquid mixture, not the water saturation of the reservoir.');}}
];
export const getLab=id=>labs.find(l=>l.id===id)||labs[0];
export const defaults=lab=>Object.fromEntries(lab.fields.map(f=>[f.key,f.value]));
export function evaluate(lab,values){const v={};for(const f of lab.fields){const n=values[f.key];if(typeof n!=='number'||!Number.isFinite(n)||n<f.min||n>f.max)throw new Error(f.label+' must be between '+f.min+' and '+f.max+' '+f.unit+' for this classroom model.');v[f.key]=n;}const r=lab.calculate(v);if(!Number.isFinite(r.value)||r.details.some(([n])=>!Number.isFinite(n)))throw new Error('Result is not finite. Check example inputs.');return r;}
export const resultText=r=>r.label+': '+fmt(r.value,6)+' '+r.unit+'. '+r.details.map(([n,u,l])=>l+': '+fmt(n,6)+' '+u).join('; ')+'.';
