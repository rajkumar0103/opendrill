// Calculators for well control, tubulars and running, fishing, hole opening and inspection.
// Oilfield units. Educational models: uniform geometry, nominal steel properties (E = 30,000,000 psi),
// no temperature, wear, dynamic or connection effects. They are not a substitute for manufacturer or API data.

export const E_STEEL=30e6;
const need=(v,label,{positive=false,max=Infinity}={})=>{
 if(typeof v!=='number'||!Number.isFinite(v))throw Error(label+' must be a number.');
 if(v<0||(positive&&v===0))throw Error(label+(positive?' must be above zero.':' cannot be negative.'));
 if(v>max)throw Error(label+' is above the supported maximum of '+max+'.');
 return v;
};
const p=(v,l,o)=>need(v,l,{positive:true,...o});
const n=(v,l)=>need(v,l);
const circ=(od,id)=>{p(od,'Outside diameter');n(id,'Inside diameter');if(id>=od)throw Error('Inside diameter must be smaller than the outside diameter.');return od};
const steelArea=(od,id)=>{circ(od,id);return Math.PI/4*(od*od-id*id)};
const holeCap=(d)=>Math.PI/4*d*d*12/(231*42);       // bbl/ft for a circular diameter in inches
// API 5C3 boundary between yield and plastic collapse for a given minimum yield strength (psi).
export function yieldCollapseLimit(Y){
 const A=2.8762+0.10679e-5*Y+0.21301e-10*Y**2-0.53132e-16*Y**3;
 const B=0.026233+0.50609e-6*Y;
 const C=-465.93+0.030867*Y-0.10483e-7*Y**2+0.36989e-13*Y**3;
 const k=B+C/Y;
 return (Math.sqrt((A-2)**2+8*k)+(A-2))/(2*k);
}

export const groups=['Well control and BOP','Tubulars, running and supply','Fishing and stuck pipe','Hole opening','Inspection'];
const f=(x,d=2)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:d}).format(x);

export const serviceCalcs=[
 // ---------------------------------------------------------------- well control and BOP
 {id:'maasp',group:0,name:'Maximum allowable annular surface pressure (MAASP)',unit:'psi',formula:'(LOT equivalent MW − MW) × 0.052 × shoe TVD',
  note:'Uses the leak-off test equivalent mud weight at the casing shoe. Re-calculate whenever the mud weight changes. Includes no safety margin.',
  fields:[['Leak-off test equivalent mud weight (ppg)',14],['Current mud weight (ppg)',10],['Casing shoe TVD (ft)',8000]],
  run:(lot,mw,tvd)=>{p(lot,'Leak-off equivalent mud weight');p(mw,'Mud weight');p(tvd,'Shoe TVD');if(lot<mw)throw Error('The leak-off equivalent is below the current mud weight, so there is no pressure margin.');return (lot-mw)*0.052*tvd},
  work:(v,r)=>'('+f(v[0],2)+' − '+f(v[1],2)+') × 0.052 × '+f(v[2],0)+' = '+f(r,0)+' psi'},
 {id:'formation-pressure',group:0,name:'Formation pressure from shut-in',unit:'psi',formula:'SIDPP + 0.052 × MW × TVD',
  note:'Shut-in drill pipe pressure after stabilisation plus the hydrostatic pressure of the mud in the drill pipe. Use true vertical depth.',
  fields:[['Shut-in drill pipe pressure (psi)',300],['Mud weight (ppg)',10],['TVD (ft)',10000]],
  run:(s,mw,tvd)=>n(s,'Shut-in drill pipe pressure')+0.052*p(mw,'Mud weight')*p(tvd,'TVD'),
  work:(v,r)=>f(v[0],0)+' + 0.052 × '+f(v[1],2)+' × '+f(v[2],0)+' = '+f(r,0)+' psi'},
 {id:'influx-height',group:0,name:'Influx height in the annulus',unit:'ft',formula:'Pit gain ÷ annular capacity,  capacity = (D² − d²) ÷ 1029.4 bbl/ft',
  note:'Assumes the whole influx sits in one uniform annulus. If it straddles the collars and pipe, work section by section.',
  fields:[['Pit gain (bbl)',20],['Hole diameter (in)',8.5],['Pipe OD (in)',5]],
  run:(g,D,d)=>{p(g,'Pit gain');p(D,'Hole diameter');p(d,'Pipe OD');if(d>=D)throw Error('Pipe OD must be smaller than the hole diameter.');return g/((D*D-d*d)*Math.PI/4*12/(231*42))},
  work:(v,r)=>f(v[0],1)+' ÷ [('+f(v[1],3)+'² − '+f(v[2],3)+'²) ÷ 1029.4] = '+f(r,0)+' ft'},
 {id:'influx-density',group:0,name:'Influx density from shut-in pressures',unit:'ppg',formula:'MW − (SICP − SIDPP) ÷ (0.052 × influx height)',
  note:'A rough indicator only: gauge accuracy, influx migration and mixed fluids all affect it. Needs a valid influx height.',
  fields:[['Mud weight (ppg)',10],['Shut-in casing pressure (psi)',500],['Shut-in drill pipe pressure (psi)',300],['Influx height (ft)',436]],
  run:(mw,sicp,sidpp,h)=>{p(mw,'Mud weight');n(sicp,'Casing pressure');n(sidpp,'Drill pipe pressure');p(h,'Influx height');if(sicp<sidpp)throw Error('Casing pressure is normally at least the drill pipe pressure. Check the readings.');const r=mw-(sicp-sidpp)/(0.052*h);if(r<0)throw Error('These inputs give a negative density. Check the pressures and the influx height.');return r},
  work:(v,r)=>f(v[0],2)+' − ('+f(v[1],0)+' − '+f(v[2],0)+') ÷ (0.052 × '+f(v[3],0)+') = '+f(r,2)+' ppg'},
 {id:'accumulator',group:0,name:'Accumulator usable fluid',unit:'gal',formula:'V × (P_pre ÷ P_min − P_pre ÷ P_max)',
  note:'Boyle’s law with nitrogen precharge, absolute pressures ignored for simplicity, as in the usual field rule. Excludes temperature and gas non-ideality. Use the rating and closing-volume data for your BOP.',
  fields:[['Total bottle capacity (gal)',400],['Precharge pressure (psi)',1000],['Minimum useful pressure (psi)',1200],['Maximum system pressure (psi)',3000]],
  run:(V,pre,min,max)=>{p(V,'Bottle capacity');p(pre,'Precharge');p(min,'Minimum pressure');p(max,'Maximum pressure');if(!(pre<min&&min<max))throw Error('Pressures must rise in order: precharge, then minimum, then maximum.');return V*(pre/min-pre/max)},
  work:(v,r)=>f(v[0],0)+' × ('+f(v[1],0)+' ÷ '+f(v[2],0)+' − '+f(v[1],0)+' ÷ '+f(v[3],0)+') = '+f(r,1)+' gal'},

 // ---------------------------------------------------------------- tubulars, running and supply
 {id:'plain-end-weight',group:1,name:'Plain-end weight per foot',unit:'lb/ft',formula:'10.69 × (OD − t) × t',
  note:'Pipe body only. Threaded and coupled or upset weights are higher; use the product data sheet for the nominal weight.',
  fields:[['Outside diameter (in)',9.625],['Wall thickness (in)',0.472]],
  run:(od,t)=>{p(od,'Outside diameter');p(t,'Wall thickness');if(t>=od/2)throw Error('Wall thickness must be less than half the outside diameter.');return 10.69*(od-t)*t},
  work:(v,r)=>'10.69 × ('+f(v[0],3)+' − '+f(v[1],3)+') × '+f(v[1],3)+' = '+f(r,1)+' lb/ft'},
 {id:'body-yield',group:1,name:'Pipe-body yield strength',unit:'lbf',formula:'π/4 × (OD² − ID²) × Y',
  note:'Axial load at which the plain pipe body yields. Excludes connections, wear, bending and combined loads. Y is the minimum yield strength in psi.',
  fields:[['Outside diameter (in)',9.625],['Inside diameter (in)',8.681],['Minimum yield strength (psi)',80000]],
  run:(od,id,Y)=>steelArea(od,id)*p(Y,'Yield strength'),
  work:(v,r)=>'0.7854 × ('+f(v[0],3)+'² − '+f(v[1],3)+'²) × '+f(v[2],0)+' = '+f(r,0)+' lbf'},
 {id:'burst',group:1,name:'Internal pressure (burst) rating',unit:'psi',formula:'0.875 × 2 × Y × t ÷ OD',
  note:'The API Barlow rating with the 12.5% wall tolerance factor. Excludes connection ratings, axial load and wear.',
  fields:[['Outside diameter (in)',9.625],['Wall thickness (in)',0.472],['Minimum yield strength (psi)',80000]],
  run:(od,t,Y)=>{p(od,'Outside diameter');p(t,'Wall thickness');p(Y,'Yield strength');if(t>=od/2)throw Error('Wall thickness must be less than half the outside diameter.');return 0.875*2*Y*t/od},
  work:(v,r)=>'0.875 × 2 × '+f(v[2],0)+' × '+f(v[1],3)+' ÷ '+f(v[0],3)+' = '+f(r,0)+' psi'},
 {id:'yield-collapse',group:1,name:'Yield-strength collapse pressure',unit:'psi',formula:'2Y × [(D/t − 1) ÷ (D/t)²]',
  note:'Valid only for thick walls: the calculator stops when D/t exceeds the API 5C3 yield-to-plastic boundary for that grade (about 13.4 at 80,000 psi). Thinner pipe collapses in the plastic, transition or elastic range, so use API 5C3 tables there.',
  fields:[['Outside diameter (in)',2.875],['Wall thickness (in)',0.217],['Minimum yield strength (psi)',80000]],
  run:(od,t,Y)=>{p(od,'Outside diameter');p(t,'Wall thickness');p(Y,'Yield strength');if(t>=od/2)throw Error('Wall thickness must be less than half the outside diameter.');const dt=od/t,lim=yieldCollapseLimit(Y);if(dt>lim)throw Error('D/t of '+f(dt,2)+' is above the yield-collapse limit of '+f(lim,2)+' for this grade. Use API 5C3 plastic, transition or elastic collapse instead.');return 2*Y*(dt-1)/(dt*dt)},
  work:(v,r)=>'D/t = '+f(v[0]/v[1],2)+';  2 × '+f(v[2],0)+' × ('+f(v[0]/v[1]-1,2)+' ÷ '+f((v[0]/v[1])**2,1)+') = '+f(r,0)+' psi'},
 {id:'safety-factor',group:1,name:'Design safety factor',unit:'ratio',formula:'Rated capacity ÷ expected load',
  note:'Use the same units for both. Compare the result with your company or regulator’s minimum design factor for that load case.',
  fields:[['Rated capacity',1086000],['Expected load',650000]],
  run:(rating,load)=>p(rating,'Rated capacity')/p(load,'Expected load'),
  work:(v,r)=>f(v[0],0)+' ÷ '+f(v[1],0)+' = '+f(r,2)},
 {id:'lot-weight',group:1,name:'Tubular lot weight',unit:'tonnes',formula:'Joints × length × weight per foot ÷ 2204.62',
  note:'Metric tonnes, for transport and lifting estimates. Uses plain weights; add couplings, protectors and packaging separately.',
  fields:[['Number of joints',100],['Average joint length (ft)',40],['Weight per foot (lb/ft)',47]],
  run:(j,len,w)=>{if(!Number.isInteger(j))throw Error('The number of joints must be a whole number.');return p(j,'Joints')*p(len,'Joint length')*p(w,'Weight per foot')/2204.62},
  work:(v,r)=>f(v[0],0)+' × '+f(v[1],1)+' × '+f(v[2],1)+' ÷ 2204.62 = '+f(r,2)+' t'},
 {id:'joints-needed',group:1,name:'Joints needed for a string length',unit:'joints',formula:'Round up (string length ÷ average joint length)',
  note:'Rounded up to whole joints. Add spares and make-up loss (thread engagement) for the running tally.',
  fields:[['Required string length (ft)',12000],['Average joint length (ft)',40]],
  run:(L,j)=>Math.ceil(p(L,'String length')/p(j,'Joint length')-1e-9),
  work:(v,r)=>'⌈'+f(v[0],0)+' ÷ '+f(v[1],2)+'⌉ = '+f(r,0)+' joints'},
 {id:'closed-end-displacement',group:1,name:'Closed-end displacement',unit:'bbl',formula:'π/4 × OD² × L × 12 ÷ (231 × 42)',
  note:'The volume displaced when pipe is run closed-ended, for example with a float or plug. Open-ended pipe displaces only its steel volume.',
  fields:[['Outside diameter (in)',9.625],['Length (ft)',1000]],
  run:(od,L)=>holeCap(p(od,'Outside diameter'))*p(L,'Length'),
  work:(v,r)=>'0.7854 × '+f(v[0],3)+'² × '+f(v[1],0)+' × 12 ÷ 9702 = '+f(r,1)+' bbl'},
 {id:'torque-convert',group:1,name:'Torque conversion',unit:'N·m',formula:'ft·lbf × 1.3558179',
  note:'Converts make-up torque from foot-pounds to newton-metres.',
  fields:[['Torque (ft·lbf)',10000]],
  run:t=>n(t,'Torque')*1.3558179483314,
  work:(v,r)=>f(v[0],0)+' × 1.3558179 = '+f(r,0)+' N·m'},
 {id:'tong-torque',group:1,name:'Tong torque from line pull',unit:'ft·lbf',formula:'Line pull × lever arm',
  note:'Ideal geometry: the pull is perpendicular to the arm and the gauge is calibrated. Real torque readings also depend on the load cell calibration and the angle of the line.',
  fields:[['Line pull (lbf)',5000],['Lever arm (ft)',4]],
  run:(F,a)=>p(F,'Line pull')*p(a,'Lever arm'),
  work:(v,r)=>f(v[0],0)+' × '+f(v[1],2)+' = '+f(r,0)+' ft·lbf'},

 // ---------------------------------------------------------------- fishing and stuck pipe
 {id:'free-point',group:2,name:'Free-point depth from pipe stretch',unit:'ft',formula:'L = stretch × E × A ÷ (12 × pull)',
  note:'Use the extra stretch between two pulls, not the total from hookload. Friction, doglegs, tool joints and mixed strings make field results approximate: confirm with a free-point tool.',
  fields:[['Extra stretch (in)',10],['Extra pull (lbf)',30000],['Pipe OD (in)',5],['Pipe ID (in)',4.276]],
  run:(e,F,od,id)=>p(e,'Stretch')*E_STEEL*steelArea(od,id)/(12*p(F,'Pull')),
  work:(v,r)=>f(v[0],2)+' × 30,000,000 × '+f(steelArea(v[2],v[3]),3)+' ÷ (12 × '+f(v[1],0)+') = '+f(r,0)+' ft'},
 {id:'pipe-stretch',group:2,name:'Pipe stretch under load',unit:'in',formula:'δ = F × L × 12 ÷ (E × A)',
  note:'Elastic stretch of one uniform pipe size. Excludes friction, buoyancy changes and mixed sections.',
  fields:[['Axial load (lbf)',30000],['Free length (ft)',4400],['Pipe OD (in)',5],['Pipe ID (in)',4.276]],
  run:(F,L,od,id)=>n(F,'Load')*p(L,'Length')*12/(E_STEEL*steelArea(od,id)),
  work:(v,r)=>f(v[0],0)+' × '+f(v[1],0)+' × 12 ÷ (30,000,000 × '+f(steelArea(v[2],v[3]),3)+') = '+f(r,2)+' in'},
 {id:'max-overpull',group:2,name:'Available overpull to a design limit',unit:'lbf',formula:'Design factor × yield strength − hook load',
  note:'A negative answer means the hook load already exceeds the limit. Use the weakest component and a buoyed hook load. Excludes drag and dynamic loads.',
  fields:[['Weakest component yield strength (lbf)',560000],['Design factor (0 to 1)',0.9],['Current buoyed hook load (lbf)',250000]],
  run:(Y,df,hl)=>{p(Y,'Yield strength');if(typeof df!=='number'||!(df>0&&df<=1))throw Error('The design factor must be above 0 and at most 1.');return df*Y-n(hl,'Hook load')},
  work:(v,r)=>f(v[1],2)+' × '+f(v[0],0)+' − '+f(v[2],0)+' = '+f(r,0)+' lbf'},
 {id:'torsional-yield',group:2,name:'Pipe-body torsional yield',unit:'ft·lbf',formula:'0.096167 × J × Y ÷ OD,  J = π/32 × (OD⁴ − ID⁴)',
  note:'Plain pipe body, new condition. Tool joints usually govern make-up and working torque, and wear reduces the value. Do not exceed connection limits.',
  fields:[['Outside diameter (in)',5],['Inside diameter (in)',4.276],['Minimum yield strength (psi)',105000]],
  run:(od,id,Y)=>{circ(od,id);p(Y,'Yield strength');const J=Math.PI/32*(od**4-id**4);return 0.096167*J*Y/od},
  work:(v,r)=>'J = '+f(Math.PI/32*(v[0]**4-v[1]**4),2)+' in⁴;  0.096167 × J × '+f(v[2],0)+' ÷ '+f(v[0],3)+' = '+f(r,0)+' ft·lbf'},

 // ---------------------------------------------------------------- hole opening
 {id:'hole-volume',group:3,name:'Open-hole volume',unit:'bbl',formula:'D² ÷ 1029.4 × L',
  note:'Gauge hole with no washout and no pipe inside. Subtract pipe volume for an annulus.',
  fields:[['Hole diameter (in)',17.5],['Length (ft)',1000]],
  run:(D,L)=>holeCap(p(D,'Hole diameter'))*p(L,'Length'),
  work:(v,r)=>f(v[0],3)+'² ÷ 1029.4 × '+f(v[1],0)+' = '+f(r,1)+' bbl'},
 {id:'enlarged-volume',group:3,name:'Volume removed by a hole opener',unit:'bbl',formula:'(D² − d²) ÷ 1029.4 × L',
  note:'In-place rock volume between the pilot hole and the opened hole over the interval. Multiply by rock density for mass, or add washout for returns.',
  fields:[['Opened hole diameter (in)',17.5],['Pilot hole diameter (in)',12.25],['Interval length (ft)',1000]],
  run:(D,d,L)=>{p(D,'Opened hole diameter');p(d,'Pilot hole diameter');p(L,'Length');if(d>=D)throw Error('The pilot hole must be smaller than the opened hole.');return holeCap(D)*L-holeCap(d)*L},
  work:(v,r)=>'('+f(v[0],3)+'² − '+f(v[1],3)+'²) ÷ 1029.4 × '+f(v[2],0)+' = '+f(r,1)+' bbl'},
 {id:'washout',group:3,name:'Hole enlargement from caliper',unit:'% over gauge volume',formula:'((actual ÷ gauge)² − 1) × 100',
  note:'Compares the caliper (or average) diameter with the bit size, so it is a volume excess. Irregular holes need a log, not a single number.',
  fields:[['Gauge (bit) diameter (in)',12.25],['Measured average diameter (in)',14]],
  run:(g,a)=>((p(a,'Measured diameter')/p(g,'Gauge diameter'))**2-1)*100,
  work:(v,r)=>'(('+f(v[1],2)+' ÷ '+f(v[0],2)+')² − 1) × 100 = '+f(r,1)+' %'},

 // ---------------------------------------------------------------- inspection
 {id:'remaining-wall',group:4,name:'Remaining wall thickness',unit:'%',formula:'measured wall ÷ nominal wall × 100',
  note:'Compare with the acceptance class in your inspection standard or customer specification. This calculator applies no class limit.',
  fields:[['Nominal wall (in)',0.362],['Measured minimum wall (in)',0.31]],
  run:(nom,m)=>n(m,'Measured wall')/p(nom,'Nominal wall')*100,
  work:(v,r)=>f(v[1],3)+' ÷ '+f(v[0],3)+' × 100 = '+f(r,1)+' %'},
 {id:'worn-yield',group:4,name:'Yield strength at measured wall',unit:'lbf',formula:'π × t × (OD − t) × Y',
  note:'Assumes uniform wear from the inside or outside of a circular pipe at the thinnest measured wall, which is conservative for localised wear. Excludes connections and combined loads.',
  fields:[['Outside diameter (in)',5],['Measured minimum wall (in)',0.31],['Minimum yield strength (psi)',105000]],
  run:(od,t,Y)=>{p(od,'Outside diameter');p(t,'Measured wall');p(Y,'Yield strength');if(t>=od/2)throw Error('Wall thickness must be less than half the outside diameter.');return Math.PI*t*(od-t)*Y},
  work:(v,r)=>'π × '+f(v[1],3)+' × ('+f(v[0],3)+' − '+f(v[1],3)+') × '+f(v[2],0)+' = '+f(r,0)+' lbf'}
];

// Step-by-step working. Each entry returns rows of [what we do, the arithmetic with the user's numbers].
// The last row is always the answer. Every number is recomputed from the inputs, never typed in.
const fx=(x,d=2)=>f(x,d);
const STEPS={
 'maasp':(v,r)=>[
  ['Find how much heavier than the mud the shoe can tolerate','Leak-off equivalent − mud weight = '+fx(v[0])+' − '+fx(v[1])+' = '+fx(v[0]-v[1])+' ppg'],
  ['Convert ppg to a pressure gradient','0.052 × '+fx(v[0]-v[1])+' = '+fx(0.052*(v[0]-v[1]),4)+' psi/ft'],
  ['Multiply by the casing shoe depth','× '+fx(v[2],0)+' ft'],
  ['Answer: MAASP',fx(0.052*(v[0]-v[1]),4)+' × '+fx(v[2],0)+' = '+fx(r,0)+' psi']],
 'formation-pressure':(v,r)=>[
  ['Hydrostatic pressure of the mud column','0.052 × '+fx(v[1])+' × '+fx(v[2],0)+' = '+fx(0.052*v[1]*v[2],0)+' psi'],
  ['Add the shut-in drill pipe pressure',fx(v[0],0)+' + '+fx(0.052*v[1]*v[2],0)+' = '+fx(r,0)+' psi'],
  ['Answer: formation pressure',fx(r,0)+' psi']],
 'influx-height':(v,r)=>{const a=v[1]**2-v[2]**2,cap=a/1029.4;return [
  ['Difference of squared diameters (annular area factor)',fx(v[1],3)+'² − '+fx(v[2],3)+'² = '+fx(v[1]**2,3)+' − '+fx(v[2]**2,3)+' = '+fx(a,3)],
  ['Annular capacity in barrels per foot',fx(a,3)+' ÷ 1029.4 = '+fx(cap,5)+' bbl/ft'],
  ['Divide the pit gain by the capacity',fx(v[0],1)+' ÷ '+fx(cap,5)],
  ['Answer: influx height',fx(r,0)+' ft']]},
 'influx-density':(v,r)=>{const dp=v[1]-v[2],g=dp/v[3],def=g/0.052;return [
  ['Pressure difference caused by the influx','SICP − SIDPP = '+fx(v[1],0)+' − '+fx(v[2],0)+' = '+fx(dp,0)+' psi'],
  ['Spread it over the influx height',fx(dp,0)+' ÷ '+fx(v[3],0)+' ft = '+fx(g,4)+' psi/ft'],
  ['Convert to ppg (the mud weight the influx is missing)',fx(g,4)+' ÷ 0.052 = '+fx(def,3)+' ppg'],
  ['Subtract from the mud weight',fx(v[0])+' − '+fx(def,3)+' = '+fx(r,2)+' ppg'],
  ['Answer: influx density',fx(r,2)+' ppg']]},
 'accumulator':(v,r)=>{const a=v[0]*v[1]/v[2],b=v[0]*v[1]/v[3];return [
  ['Nitrogen volume when the system sits at its minimum useful pressure',fx(v[0],0)+' × '+fx(v[1],0)+' ÷ '+fx(v[2],0)+' = '+fx(a,1)+' gal'],
  ['Nitrogen volume when the system is fully charged',fx(v[0],0)+' × '+fx(v[1],0)+' ÷ '+fx(v[3],0)+' = '+fx(b,1)+' gal'],
  ['Usable fluid is the gas volume that was given up',fx(a,1)+' − '+fx(b,1)+' = '+fx(r,1)+' gal'],
  ['Answer: usable fluid',fx(r,1)+' gal']]},
 'plain-end-weight':(v,r)=>[
  ['Mean diameter of the wall','OD − t = '+fx(v[0],3)+' − '+fx(v[1],3)+' = '+fx(v[0]-v[1],3)+' in'],
  ['Multiply by the wall thickness',fx(v[0]-v[1],3)+' × '+fx(v[1],3)+' = '+fx((v[0]-v[1])*v[1],4)],
  ['Multiply by the steel factor 10.69','10.69 × '+fx((v[0]-v[1])*v[1],4)+' = '+fx(r,2)+' lb/ft'],
  ['Answer: plain-end weight',fx(r,1)+' lb/ft']],
 'body-yield':(v,r)=>{const a=steelArea(v[0],v[1]);return [
  ['Square both diameters','OD² = '+fx(v[0]**2,3)+',  ID² = '+fx(v[1]**2,3)],
  ['Steel cross-section area','0.7854 × ('+fx(v[0]**2,3)+' − '+fx(v[1]**2,3)+') = '+fx(a,3)+' in²'],
  ['Multiply by the minimum yield strength',fx(a,3)+' × '+fx(v[2],0)+' = '+fx(r,0)+' lbf'],
  ['Answer: body yield strength',fx(r,0)+' lbf']]},
 'burst':(v,r)=>{const q=v[1]/v[0],b=2*v[2]*q;return [
  ['Wall thickness as a fraction of OD',fx(v[1],3)+' ÷ '+fx(v[0],3)+' = '+fx(q,5)],
  ['Barlow pressure 2 × Y × t ÷ OD','2 × '+fx(v[2],0)+' × '+fx(q,5)+' = '+fx(b,0)+' psi'],
  ['Apply the 0.875 wall-tolerance factor','0.875 × '+fx(b,0)+' = '+fx(r,0)+' psi'],
  ['Answer: burst rating',fx(r,0)+' psi']]},
 'yield-collapse':(v,r)=>{const dt=v[0]/v[1],lim=yieldCollapseLimit(v[2]),t=(dt-1)/(dt*dt);return [
  ['Diameter-to-thickness ratio D/t',fx(v[0],3)+' ÷ '+fx(v[1],3)+' = '+fx(dt,3)],
  ['Check the yield-collapse limit for this grade','Limit = '+fx(lim,2)+';  '+fx(dt,2)+' is inside it, so the formula applies'],
  ['Form (D/t − 1) ÷ (D/t)²','('+fx(dt,3)+' − 1) ÷ '+fx(dt*dt,2)+' = '+fx(t,5)],
  ['Multiply by 2 × Y','2 × '+fx(v[2],0)+' × '+fx(t,5)+' = '+fx(r,0)+' psi'],
  ['Answer: yield collapse pressure',fx(r,0)+' psi']]},
 'safety-factor':(v,r)=>[
  ['Divide the rated capacity by the load',fx(v[0],0)+' ÷ '+fx(v[1],0)+' = '+fx(r,3)],
  ['Read the result',r>=1?'Above 1: capacity exceeds the load. Compare with the minimum design factor you must meet.':'Below 1: the load exceeds the rated capacity.'],
  ['Answer: safety factor',fx(r,2)]],
 'lot-weight':(v,r)=>[
  ['Total length of pipe',fx(v[0],0)+' × '+fx(v[1],1)+' = '+fx(v[0]*v[1],0)+' ft'],
  ['Weight in pounds',fx(v[0]*v[1],0)+' × '+fx(v[2],1)+' = '+fx(v[0]*v[1]*v[2],0)+' lb'],
  ['Convert to metric tonnes',fx(v[0]*v[1]*v[2],0)+' ÷ 2204.62 = '+fx(r,2)+' t'],
  ['Answer: lot weight',fx(r,2)+' tonnes']],
 'joints-needed':(v,r)=>[
  ['Divide the length by the joint length',fx(v[0],0)+' ÷ '+fx(v[1],2)+' = '+fx(v[0]/v[1],3)],
  ['Round up to a whole joint','⌈'+fx(v[0]/v[1],3)+'⌉ = '+fx(r,0)],
  ['Answer: joints needed',fx(r,0)+' joints']],
 'closed-end-displacement':(v,r)=>{const a=Math.PI/4*v[0]**2;return [
  ['Area of the outside circle','0.7854 × '+fx(v[0],3)+'² = '+fx(a,2)+' in²'],
  ['Volume in cubic inches (length × 12)',fx(a,2)+' × '+fx(v[1],0)+' × 12 = '+fx(a*v[1]*12,0)+' in³'],
  ['Convert to barrels (231 in³ per gal, 42 gal per bbl)',fx(a*v[1]*12,0)+' ÷ 9702 = '+fx(r,2)+' bbl'],
  ['Answer: closed-end displacement',fx(r,1)+' bbl']]},
 'torque-convert':(v,r)=>[
  ['Multiply foot-pounds by the conversion factor',fx(v[0],0)+' × 1.3558179 = '+fx(r,1)+' N·m'],
  ['Answer: torque',fx(r,0)+' N·m']],
 'tong-torque':(v,r)=>[
  ['Torque is force times lever arm',fx(v[0],0)+' lbf × '+fx(v[1],2)+' ft = '+fx(r,0)+' ft·lbf'],
  ['Answer: tong torque',fx(r,0)+' ft·lbf']],
 'free-point':(v,r)=>{const a=steelArea(v[2],v[3]);return [
  ['Steel cross-section area','0.7854 × ('+fx(v[2],3)+'² − '+fx(v[3],3)+'²) = '+fx(a,3)+' in²'],
  ['Stretch × modulus × area',fx(v[0],2)+' × 30,000,000 × '+fx(a,3)+' = '+fx(v[0]*E_STEEL*a,0)],
  ['Pull × 12 (to turn inches of pipe into feet)',fx(v[1],0)+' × 12 = '+fx(v[1]*12,0)],
  ['Divide the two numbers',fx(v[0]*E_STEEL*a,0)+' ÷ '+fx(v[1]*12,0)+' = '+fx(r,0)+' ft'],
  ['Answer: free-point depth',fx(r,0)+' ft']]},
 'pipe-stretch':(v,r)=>{const a=steelArea(v[2],v[3]);return [
  ['Steel cross-section area','0.7854 × ('+fx(v[2],3)+'² − '+fx(v[3],3)+'²) = '+fx(a,3)+' in²'],
  ['Load × length × 12',fx(v[0],0)+' × '+fx(v[1],0)+' × 12 = '+fx(v[0]*v[1]*12,0)],
  ['Modulus × area','30,000,000 × '+fx(a,3)+' = '+fx(E_STEEL*a,0)],
  ['Divide the load term by the stiffness term',fx(v[0]*v[1]*12,0)+' ÷ '+fx(E_STEEL*a,0)+' = '+fx(r,2)+' in'],
  ['Answer: stretch',fx(r,2)+' in']]},
 'max-overpull':(v,r)=>[
  ['Allowed load is the design factor times the yield strength',fx(v[1],2)+' × '+fx(v[0],0)+' = '+fx(v[1]*v[0],0)+' lbf'],
  ['Subtract the load already carried',fx(v[1]*v[0],0)+' − '+fx(v[2],0)+' = '+fx(r,0)+' lbf'],
  ['Read the result',r>=0?'Positive: this much extra pull is available before the limit.':'Negative: the hook load already exceeds the limit.'],
  ['Answer: available overpull',fx(r,0)+' lbf']],
 'torsional-yield':(v,r)=>{const j=Math.PI/32*(v[0]**4-v[1]**4);return [
  ['Fourth powers of the diameters','OD⁴ = '+fx(v[0]**4,1)+',  ID⁴ = '+fx(v[1]**4,1)],
  ['Polar moment of area J','π/32 × ('+fx(v[0]**4,1)+' − '+fx(v[1]**4,1)+') = '+fx(j,3)+' in⁴'],
  ['Multiply 0.096167 × J × Y','0.096167 × '+fx(j,3)+' × '+fx(v[2],0)+' = '+fx(0.096167*j*v[2],0)],
  ['Divide by the outside diameter',fx(0.096167*j*v[2],0)+' ÷ '+fx(v[0],3)+' = '+fx(r,0)+' ft·lbf'],
  ['Answer: torsional yield',fx(r,0)+' ft·lbf']]},
 'hole-volume':(v,r)=>[
  ['Square the diameter',fx(v[0],3)+'² = '+fx(v[0]**2,3)],
  ['Capacity in barrels per foot',fx(v[0]**2,3)+' ÷ 1029.4 = '+fx(v[0]**2/1029.4,5)+' bbl/ft'],
  ['Multiply by the length',fx(v[0]**2/1029.4,5)+' × '+fx(v[1],0)+' = '+fx(r,1)+' bbl'],
  ['Answer: hole volume',fx(r,1)+' bbl']],
 'enlarged-volume':(v,r)=>{const a=v[0]**2-v[1]**2;return [
  ['Difference of squared diameters',fx(v[0],3)+'² − '+fx(v[1],3)+'² = '+fx(v[0]**2,3)+' − '+fx(v[1]**2,3)+' = '+fx(a,3)],
  ['Barrels per foot removed',fx(a,3)+' ÷ 1029.4 = '+fx(a/1029.4,5)+' bbl/ft'],
  ['Multiply by the interval',fx(a/1029.4,5)+' × '+fx(v[2],0)+' = '+fx(r,1)+' bbl'],
  ['Answer: volume removed',fx(r,1)+' bbl']]},
 'washout':(v,r)=>[
  ['Diameter ratio',fx(v[1],2)+' ÷ '+fx(v[0],2)+' = '+fx(v[1]/v[0],4)],
  ['Square it to get the volume ratio',fx(v[1]/v[0],4)+'² = '+fx((v[1]/v[0])**2,4)],
  ['Subtract 1 and convert to a percentage','('+fx((v[1]/v[0])**2,4)+' − 1) × 100 = '+fx(r,1)+' %'],
  ['Answer: excess volume over gauge',fx(r,1)+' %']],
 'remaining-wall':(v,r)=>[
  ['Divide the measured wall by the nominal wall',fx(v[1],3)+' ÷ '+fx(v[0],3)+' = '+fx(v[1]/v[0],4)],
  ['Convert to a percentage',fx(v[1]/v[0],4)+' × 100 = '+fx(r,1)+' %'],
  ['Answer: remaining wall',fx(r,1)+' %']],
 'worn-yield':(v,r)=>{const a=Math.PI*v[1]*(v[0]-v[1]);return [
  ['Outside diameter minus the measured wall','OD − t = '+fx(v[0],3)+' − '+fx(v[1],3)+' = '+fx(v[0]-v[1],3)+' in'],
  ['Steel area at that wall','π × '+fx(v[1],3)+' × '+fx(v[0]-v[1],3)+' = '+fx(a,3)+' in²'],
  ['Multiply by the minimum yield strength',fx(a,3)+' × '+fx(v[2],0)+' = '+fx(r,0)+' lbf'],
  ['Answer: yield strength at the measured wall',fx(r,0)+' lbf']]}
};
for(const c of serviceCalcs)c.steps=STEPS[c.id];

export function runService(index,values){
 const c=serviceCalcs[index];
 if(!c||values.length!==c.fields.length)throw Error('Invalid calculator inputs.');
 const result=c.run(...values);
 if(!Number.isFinite(result))throw Error('The result is outside the numeric range.');
 return {result,work:c.work?c.work(values,result):'',steps:c.steps(values,result)};
}
