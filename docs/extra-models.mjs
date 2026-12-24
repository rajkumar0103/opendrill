// Additional educational calculators for the discipline hub. Same shape as subsurface.mjs models.
// Units are fixed per calculator and stated in the labels. Inputs are fictional examples.
// Field format: [label, default, max, mode] where mode is undefined (> 0), true (>= 0) or 'any' (any finite number).
const requireValue=(ok,msg)=>{if(!ok)throw RangeError(msg)};
export const fmt=x=>Number(x.toPrecision(9)).toString();
const product=(label,xs)=>[label,xs.map(fmt).join(' × '),xs.reduce((a,b)=>a*b,1)];
const ratio=(label,a,b)=>[label,fmt(a)+' ÷ '+fmt(b),a/b];
const diff=(label,a,b)=>[label,fmt(a)+' − '+fmt(b),a-b];
const sum=(label,xs)=>[label,xs.map(fmt).join(' + '),xs.reduce((a,b)=>a+b,0)];
const power=(label,a,p)=>[label,fmt(a)+'^'+fmt(p),a**p];
const pct=x=>product('Convert to percent',[x,100]);
const wiki=term=>'https://petrowiki.spe.org/index.php?search='+encodeURIComponent(term);
const RANKINE=459.67;
export const disciplines=[
 {id:'drilling',name:'Drilling',blurb:'Hydraulics, torque and drag, well control, tubulars, fishing and hole opening.'},
 {id:'reservoir',name:'Reservoir engineering',blurb:'Fluid properties, volumes in place, flow, well testing and displacement.'},
 {id:'geology',name:'Geology & petrophysics',blurb:'Log interpretation, rock properties, temperature and subsurface pressure.'},
 {id:'production',name:'Production engineering',blurb:'Inflow, chokes, gas wells and artificial lift.'},
 {id:'subsea',name:'Subsea engineering',blurb:'Seabed pressure, buoyancy, risers and flowlines.'},
 {id:'economics',name:'Petroleum economics',blurb:'Discounting, payback and unit costs for screening a project.'}
];
const raw=[
// ---------- Geology and petrophysics
['sonic','geology','Petrophysics','Sonic porosity (Wyllie time-average)','%',wiki('sonic porosity Wyllie time average'),
'How much pore space does the sonic log imply?','Travel time through the rock is the weighted sum of matrix and fluid travel times. Solving Δt = (1 − φ)Δtma + φΔtf for φ gives the fraction of the transit-time contrast.',
'Works in consolidated, compacted, liquid-filled rock. Uncompacted sands and gas read too high. Typical matrix values are about 55.5 µs/ft for sandstone and 47.5 for limestone.',
[['Matrix transit time (µs/ft)',55.5],['Observed transit time (µs/ft)',85],['Fluid transit time (µs/ft)',189]],
([ma,t,f])=>{requireValue(ma<f&&t>=ma&&t<=f,'Require matrix < fluid and observed between them.');return [diff('Excess over matrix',t,ma),diff('Full contrast',f,ma),ratio('Porosity fraction',t-ma,f-ma),pct((t-ma)/(f-ma))]}],
['bvw','geology','Petrophysics','Bulk volume water','fraction',wiki('bulk volume water'),
'How much of the rock volume is occupied by water?','Multiply porosity by water saturation. Zones at irreducible saturation show a roughly constant product.',
'Both inputs are fractions between 0 and 1. A drifting value across a zone suggests it is not at irreducible water saturation.',
[['Porosity (fraction)',.2,1],['Water saturation (fraction)',.3,1,true]],
([p,s])=>[product('Bulk volume water',[p,s])]],
['timur','geology','Petrophysics','Timur permeability estimate','md',wiki('Timur permeability'),
'What permeability does porosity and irreducible water saturation suggest?','Timur’s empirical relation k = 0.136 φ^4.4 / Swi² uses porosity and irreducible water saturation both in percent.',
'Empirical and formation specific. Calibrate to core data before use. Unsuitable for fractured or very low-permeability rock.',
[['Porosity (%)',20,100],['Irreducible water saturation (%)',20,100]],
([p,s])=>{const a=power('φ^4.4',p,4.4),b=product('0.136 × φ^4.4',[0.136,a[2]]),c=power('Swi²',s,2);return [a,b,c,ratio('Permeability',b[2],c[2])]}],
['geotherm','geology','Pressure and temperature','Formation temperature at depth','°F',wiki('geothermal gradient'),
'How hot is the formation at a given depth?','Temperature rises roughly linearly with depth from the surface temperature at the local geothermal gradient.',
'Uses a single constant gradient. Real gradients vary with lithology, heat flow and fluid movement.',
[['Surface temperature (°F)',70,Infinity,'any'],['Geothermal gradient (°F/100 ft)',1.6],['Depth (ft)',10000]],
([t,g,d])=>{const r=ratio('Depth in hundreds of feet',d,100);return [r,product('Temperature rise (°F)',[g,r[2]]),sum('Formation temperature',[t,g*r[2]])]}],
['overburden','geology','Pressure and temperature','Overburden pressure','psi',wiki('overburden pressure'),
'How much pressure does the rock column apply?','Pressure equals the weight of the overlying rock and fluid. A gradient of 0.433528 psi/ft corresponds to a bulk density of 1 g/cm³.',
'Uses one average bulk density. Real overburden integrates the density log from the surface, including water depth offshore.',
[['Average bulk density (g/cm³)',2.3],['Depth (ft)',10000]],
([r,d])=>{const g=product('Overburden gradient (psi/ft)',[0.433528,r]);return [g,product('Overburden pressure',[g[2],d])]}],
['effective-stress','geology','Pressure and temperature','Vertical effective stress','psi',wiki('effective stress'),
'How much of the overburden is carried by the rock grains?','Terzaghi’s effective stress is the overburden pressure minus the pore pressure. Both follow from gradient times depth.',
'Assumes a Biot coefficient of one. Pore pressure above overburden would be unphysical.',
[['Overburden gradient (psi/ft)',1],['Pore pressure gradient (psi/ft)',.465],['Depth (ft)',10000]],
([s,p,d])=>{requireValue(s>=p,'Pore pressure gradient cannot exceed the overburden gradient.');const so=product('Overburden pressure (psi)',[s,d]),pp=product('Pore pressure (psi)',[p,d]);return [so,pp,diff('Effective stress',so[2],pp[2])]}],
// ---------- Reservoir engineering
['bg','reservoir','Reservoir fluids','Gas formation volume factor','rcf/scf',wiki('gas formation volume factor'),
'How much reservoir volume does one standard cubic foot of gas occupy?','Apply the real-gas law at reservoir pressure and temperature and divide by the standard-condition volume. The constant 0.02827 combines standard pressure and temperature (14.7 psia, 520 °R).',
'Needs a z-factor from lab data or a correlation. Temperature must be absolute.',
[['Gas deviation factor z',.9],['Reservoir temperature (°F)',200,Infinity,'any'],['Reservoir pressure (psia)',3000]],
([z,tf,p])=>{requireValue(tf+RANKINE>0,'Temperature must be above absolute zero.');const tr=sum('Temperature (°R)',[tf,RANKINE]);return [tr,product('0.02827 × z × T',[0.02827,z,tr[2]]),ratio('Bg',0.02827*z*tr[2],p)]}],
['ct','reservoir','Reservoir fluids','Total system compressibility','1/psi',wiki('total compressibility'),
'How compressible is the rock and fluid system together?','Each phase contributes its saturation times its compressibility. Add the pore-volume compressibility of the rock.',
'Saturations must total one. Compressibilities are in 1/psi. Gas compressibility depends strongly on pressure.',
[['Oil saturation (fraction)',.7,1,true],['Water saturation (fraction)',.3,1,true],['Gas saturation (fraction)',0,1,true],['Oil compressibility (1/psi)',1e-5,Infinity,true],['Water compressibility (1/psi)',3e-6,Infinity,true],['Gas compressibility (1/psi)',1e-4,Infinity,true],['Formation compressibility (1/psi)',4e-6,Infinity,true]],
([so,sw,sg,co,cw,cg,cf])=>{requireValue(Math.abs(so+sw+sg-1)<1e-6,'Saturations must total one.');const a=product('Oil term',[so,co]),b=product('Water term',[sw,cw]),c=product('Gas term',[sg,cg]);return [a,b,c,sum('Total compressibility',[a[2],b[2],c[2],cf])]}],
['pz','reservoir','Reservoir engineering','Gas in place from p/z decline','Bcf',wiki('gas material balance p/z'),
'How much gas was there if pressure has fallen after known production?','For a volumetric gas reservoir p/z falls linearly with cumulative production. The fraction produced equals the fall in p/z over the initial value, so total gas is production divided by that fraction.',
'Volumetric (no water influx) dry-gas reservoirs only. Needs reliable average pressure and z at each point.',
[['Initial pressure (psia)',4000],['Initial z',.95],['Current pressure (psia)',3000],['Current z',.9],['Cumulative gas produced (Bcf)',20]],
([pi,zi,p,z,gp])=>{const a=ratio('Initial p/z',pi,zi),b=ratio('Current p/z',p,z);requireValue(b[2]<a[2],'Current p/z must be below the initial value.');const f=diff('Fraction produced',1,b[2]/a[2]);return [a,b,ratio('Pressure ratio',b[2],a[2]),f,ratio('Original gas in place',gp,f[2])]}],
['darcy-radial','reservoir','Flow and well testing','Steady-state radial oil rate','STB/d',wiki('radial flow Darcy law'),
'What rate does a pressure drawdown sustain through the reservoir?','Darcy’s law in radial geometry for steady state: q = 0.00708 k h Δp / (μ B [ln(re/rw) + s]).',
'Single-phase, steady-state, homogeneous reservoir. The skin factor may be negative for a stimulated well.',
[['Permeability (md)',100],['Net thickness (ft)',30],['Pressure drawdown (psi)',500],['Oil viscosity (cp)',1],['Oil formation volume factor (rb/STB)',1.2],['Drainage radius (ft)',745],['Wellbore radius (ft)',.328],['Skin factor',0,Infinity,'any']],
([k,h,dp,mu,b,re,rw,s])=>{requireValue(re>rw,'Drainage radius must exceed the wellbore radius.');const l=ratio('re ÷ rw',re,rw),ln=['ln(re/rw)','ln('+fmt(l[2])+')',Math.log(l[2])],den=sum('ln(re/rw) + s',[ln[2],s]);requireValue(den[2]>0,'The log term plus skin must be positive.');return [l,ln,den,product('0.00708 × k × h × Δp',[0.00708,k,h,dp]),product('μ × B × (ln + s)',[mu,b,den[2]]),ratio('Flow rate',0.00708*k*h*dp,mu*b*den[2])]}],
['radius-inv','reservoir','Flow and well testing','Radius of investigation','ft',wiki('radius of investigation well test'),
'How far into the reservoir has a pressure transient travelled?','The diffusion front moves as r = √(k t / (948 φ μ ct)) with time in hours.',
'An approximation for a homogeneous reservoir. Different definitions of radius exist, so use as a rough guide.',
[['Permeability (md)',50],['Time (hours)',100],['Porosity (fraction)',.2,1],['Viscosity (cp)',1],['Total compressibility (1/psi)',1e-5]],
([k,t,p,mu,ct])=>[product('k × t',[k,t]),product('948 × φ × μ × ct',[948,p,mu,ct]),ratio('r²',k*t,948*p*mu*ct),['Radius','√('+fmt(k*t/(948*p*mu*ct))+')',Math.sqrt(k*t/(948*p*mu*ct))]]],
['fw','reservoir','Displacement','Water fractional flow','fraction',wiki('fractional flow Buckley-Leverett'),
'What share of the flowing stream is water at this saturation?','With no gravity or capillary pressure, the water fraction depends on the mobility of oil against water: fw = 1 / (1 + (kro μw) / (krw μo)).',
'Horizontal linear flow without capillary or gravity effects. Relative permeabilities must be taken at the same saturation.',
[['Oil relative permeability',.5,1],['Water relative permeability',.2,1],['Oil viscosity (cp)',2],['Water viscosity (cp)',.5]],
([ko,kw,mo,mw])=>{const r=ratio('Oil-to-water mobility ratio',ko*mw,kw*mo);return [r,sum('1 + ratio',[1,r[2]]),ratio('Water fractional flow',1,1+r[2])]}],
['mobility-ratio','reservoir','Displacement','Mobility ratio','ratio',wiki('mobility ratio waterflood'),
'Will the displacing fluid finger past the oil?','Mobility is relative permeability divided by viscosity. The ratio of displacing to displaced mobility indicates sweep efficiency; values above one are unfavourable.',
'Uses end-point relative permeabilities. Gravity and heterogeneity change the real displacement.',
[['Water relative permeability (end point)',.3,1],['Water viscosity (cp)',.5],['Oil relative permeability (end point)',.8,1],['Oil viscosity (cp)',2]],
([kw,mw,ko,mo])=>{const a=ratio('Water mobility',kw,mw),b=ratio('Oil mobility',ko,mo);return [a,b,ratio('Mobility ratio',a[2],b[2])]}],
// ---------- Production engineering
['vogel','production','Inflow performance','Vogel inflow rate','STB/d',wiki('Vogel inflow performance relationship'),
'How much oil flows at a given bottomhole pressure?','Vogel’s relation for solution-gas drive gives q / qmax = 1 − 0.2 (pwf/pr) − 0.8 (pwf/pr)².',
'Saturated oil reservoirs with pwf below the bubble point. Use qmax from a stabilised test.',
[['Maximum rate qmax (STB/d)',1565],['Reservoir pressure (psia)',3000],['Flowing bottomhole pressure (psia)',1000,Infinity,true]],
([qm,pr,pw])=>{requireValue(pw<=pr,'Flowing pressure cannot exceed reservoir pressure.');const r=ratio('pwf ÷ pr',pw,pr),a=product('0.2 × ratio',[.2,r[2]]),b=product('0.8 × ratio²',[.8,r[2],r[2]]),f=['Rate fraction','1 − '+fmt(a[2])+' − '+fmt(b[2]),1-a[2]-b[2]];return [r,a,b,f,product('Rate',[qm,f[2]])]}],
['vogel-qmax','production','Inflow performance','Vogel maximum rate from a test','STB/d',wiki('Vogel inflow performance relationship'),
'What is the open-flow potential implied by one stable test?','Rearrange Vogel’s equation: qmax = qtest / [1 − 0.2 (pwf/pr) − 0.8 (pwf/pr)²].',
'The test must be stabilised with pwf below the bubble point. The result is a potential, not a sustainable rate.',
[['Reservoir pressure (psia)',3000],['Test flowing pressure (psia)',2000,Infinity,true],['Test rate (STB/d)',800]],
([pr,pw,q])=>{requireValue(pw<pr,'Test flowing pressure must be below reservoir pressure.');const r=ratio('pwf ÷ pr',pw,pr),f=['Rate fraction','1 − 0.2 × '+fmt(r[2])+' − 0.8 × '+fmt(r[2])+'²',1-.2*r[2]-.8*r[2]**2];return [r,f,ratio('qmax',q,f[2])]}],
['flow-eff','production','Inflow performance','Flow efficiency from skin','fraction',wiki('flow efficiency skin factor'),
'How much does skin reduce productivity?','Flow efficiency is the ratio of actual to ideal productivity: ln(re/rw) / (ln(re/rw) + s).',
'Steady-state radial flow. Positive skin reduces efficiency; negative skin increases it above one.',
[['Drainage radius (ft)',745],['Wellbore radius (ft)',.328],['Skin factor',5,Infinity,'any']],
([re,rw,s])=>{requireValue(re>rw,'Drainage radius must exceed the wellbore radius.');const ln=['ln(re/rw)','ln('+fmt(re/rw)+')',Math.log(re/rw)],den=sum('ln(re/rw) + s',[ln[2],s]);requireValue(den[2]>0,'The log term plus skin must be positive.');return [ln,den,ratio('Flow efficiency',ln[2],den[2])]}],
['gilbert','production','Surface and lift','Gilbert choke flow rate','STB/d',wiki('Gilbert choke correlation'),
'What liquid rate does a wellhead choke pass at critical flow?','Gilbert’s correlation: pwh = 435 R^0.546 q / S^1.89, with pwh in psig, R in Mscf/STB, q in STB/d and S in 64ths of an inch. Solve for q.',
'Critical (sonic) flow only, usually downstream pressure below about 55% of upstream. Empirical for a limited range of conditions.',
[['Wellhead pressure (psig)',400],['Choke size (64ths inch)',32],['Gas-liquid ratio (Mscf/STB)',.5]],
([p,s,r])=>{const a=power('S^1.89',s,1.89),b=power('R^0.546',r,.546),n=product('pwh × S^1.89',[p,a[2]]),d=product('435 × R^0.546',[435,b[2]]);return [a,b,n,d,ratio('Rate',n[2],d[2])]}],
['gaslift','production','Surface and lift','Gas-lift injection requirement','Mscf/d',wiki('gas lift injection gas liquid ratio'),
'How much injection gas lowers the flowing gradient to the target?','Required injection gas equals the gas-liquid ratio increase over the formation ratio times the liquid rate.',
'Screening estimate only. Real design needs valve depths, injection pressure and multiphase flow modelling.',
[['Liquid rate (STB/d)',1000],['Target total GLR (scf/STB)',800],['Formation GLR (scf/STB)',200,Infinity,true]],
([q,t,f])=>{requireValue(t>f,'Target GLR must exceed the formation GLR.');const d=diff('GLR to supply (scf/STB)',t,f);return [d,product('Gas (scf/d)',[d[2],q]),ratio('Injection gas',d[2]*q,1000)]}],
['erosional','production','Surface and lift','Erosional velocity (API RP 14E)','ft/s',wiki('erosional velocity API RP 14E'),
'How fast can the fluid flow in a line before erosion becomes a concern?','API RP 14E gives Ve = C / √ρm, with ρm the mixture density in lb/ft³ and C an empirical constant (100 for continuous service).',
'A screening guide, not a limit. Sand, corrosion and solids can erode at lower velocity, and C is often raised for corrosion-resistant lines.',
[['Empirical constant C',100],['Mixture density (lb/ft³)',8]],
([c,r])=>{const s=['√ρm','√'+fmt(r),Math.sqrt(r)];return [s,ratio('Erosional velocity',c,s[2])]}],
['gas-deliverability','production','Gas wells','Gas well back-pressure rate','Mscf/d',wiki('gas well deliverability back-pressure equation'),
'What rate does a gas well deliver at a given flowing pressure?','The empirical back-pressure equation is q = C (pr² − pwf²)^n. C and n come from a multipoint flow test; n lies between 0.5 and 1.',
'C is specific to the well and units. Replace the example value with a fitted one. Valid only within the tested range.',
[['Reservoir pressure (psia)',3000],['Flowing bottomhole pressure (psia)',2000,Infinity,true],['Performance coefficient C',.01],['Exponent n',.85,1]],
([pr,pw,c,n])=>{requireValue(pw<pr,'Flowing pressure must be below reservoir pressure.');requireValue(n>=.5,'Exponent n should be between 0.5 and 1.');const d=['pr² − pwf²',fmt(pr)+'² − '+fmt(pw)+'²',pr*pr-pw*pw],p=power('(pr² − pwf²)^n',d[2],n);return [d,p,product('Rate',[c,p[2]])]}],
// ---------- Subsea engineering
['sw-pressure','subsea','Hydrostatics and loads','Seawater hydrostatic pressure','psi',wiki('hydrostatic pressure seawater'),
'How much pressure acts at a given water depth?','Hydrostatic pressure equals 0.052 × fluid density (ppg) × vertical depth (ft). Seawater is typically about 8.5 to 8.6 ppg.',
'Uses a uniform density. Real seawater density varies with temperature and salinity. Add atmospheric pressure for absolute values.',
[['Seawater density (ppg)',8.55],['Water depth (ft)',5000]],
([d,h])=>[product('0.052 × density × depth',[0.052,d,h])]],
['buoyancy','subsea','Hydrostatics and loads','Submerged weight and buoyancy','lbf',wiki('buoyancy submerged weight'),
'How heavy is a subsea item in water?','Submerged weight is the weight in air minus the weight of displaced seawater (volume × density). Negative values mean the item floats.',
'Uses displaced volume of the closed external shape. Flooded or hollow items need the actual enclosed volume.',
[['Weight in air (lbf)',20000],['Displaced volume (ft³)',150],['Seawater density (lb/ft³)',64]],
([w,v,r])=>{const b=product('Buoyant force',[v,r]);return [b,diff('Submerged weight (negative floats)',w,b[2])]}],
['riser-tension','subsea','Hydrostatics and loads','Riser tensioner capacity (simplified)','lbf',wiki('riser top tension tensioner'),
'How much nominal tensioner capacity supports the riser?','Required tension is the submerged weight times a design factor. The nominal capacity must cover this with a tensioner efficiency factor and with some units out of service: capacity = T × N / (Rf × (N − n)).',
'A simplified screening estimate. Real design follows API RP 16Q and includes dynamics, motion and tolerances.',
[['Riser submerged weight (lbf)',400000],['Design factor',1.2],['Tensioner reduction factor Rf',.95,1],['Number of tensioners N',6],['Units out of service n',1,Infinity,true]],
([w,sf,rf,N,n])=>{requireValue(Number.isInteger(N)&&Number.isInteger(n)&&n<N,'Use whole numbers with n below N.');const t=product('Required tension',[w,sf]),av=ratio('Working fraction of units',N-n,N);return [t,av,product('Rf × working fraction',[rf,av[2]]),ratio('Nominal capacity',t[2],rf*av[2])]}],
['barlow','subsea','Pipes and flowlines','Thin-wall pipe pressure (Barlow)','psi',wiki('Barlow formula pipe pressure'),
'What internal pressure does a thin-walled pipe resist?','Barlow’s formula relates hoop stress to pressure: P = 2 S t F / D, with S the yield stress, t the wall thickness, D the outside diameter and F a design factor.',
'Screening only for thin-wall pipe under internal pressure. Real design follows a code and checks collapse, combined loads and corrosion allowance.',
[['Specified yield strength (psi)',52000],['Wall thickness (in)',.5],['Outside diameter (in)',10.75],['Design factor',.72,1]],
([s,t,d,f])=>{requireValue(t<d/2,'Wall thickness must be less than the pipe radius.');return [product('2 × S × t × F',[2,s,t,f]),ratio('Pressure',2*s*t*f,d)]}],
['pipeline-dp','subsea','Pipes and flowlines','Flowline pressure drop (Darcy–Weisbach)','kPa',wiki('Darcy-Weisbach pressure drop'),
'How much pressure does friction consume along a flowline?','Pressure drop = f (L/D) (ρ v² / 2). In SI units this gives pascals; divide by 1000 for kPa.',
'Single-phase, incompressible, steady flow with a given friction factor. Multiphase and compressible flow need dedicated models.',
[['Friction factor f',.015],['Length (m)',10000],['Inside diameter (m)',.2],['Fluid density (kg/m³)',900],['Velocity (m/s)',2]],
([f,l,d,r,v])=>{const a=product('f × L ÷ D',[f,l]),b=product('ρ × v² ÷ 2',[r,v,v,.5]),pa=a[2]/d*b[2];return [ratio('f L / D',a[2],d),b,['Pressure drop (Pa)',fmt(a[2]/d)+' × '+fmt(b[2]),pa],ratio('Pressure drop',pa,1000)]}],
['line-velocity','subsea','Pipes and flowlines','Line velocity from liquid rate','ft/s',wiki('flow velocity pipe liquid rate'),
'How fast does the liquid move through the line?','Divide the volumetric rate (barrels per day converted to ft³/s) by the internal flow area π d² / 4.',
'Liquid at line conditions. Compare against erosional velocity. Gas and multiphase flow vary with pressure.',
[['Liquid rate (bbl/d)',20000],['Inside diameter (in)',6]],
([q,d])=>{const a=['Flow area (ft²)','π × ('+fmt(d)+' ÷ 12)² ÷ 4',Math.PI*(d/12)**2/4],r=['Rate (ft³/s)',fmt(q)+' × 5.614583 ÷ 86400',q*5.614583/86400];return [a,r,ratio('Velocity',r[2],a[2])]}],
// ---------- Petroleum economics
['npv','economics','Project value','Net present value (five years)','MM USD',wiki('net present value petroleum project'),
'Is the project worth more than the money put into it, after discounting?','Each year’s net cash flow is divided by (1 + r)^t to bring it to today’s money. The initial investment is subtracted from the sum.',
'Annual cash flows, year-end timing, a single discount rate and no inflation. Enter negative flows for years with net costs. Real evaluations add tax, fiscal terms and uncertainty.',
[['Initial investment (MM USD)',10],['Year 1 net cash flow (MM USD)',3,Infinity,'any'],['Year 2 net cash flow (MM USD)',3.5,Infinity,'any'],['Year 3 net cash flow (MM USD)',3.5,Infinity,'any'],['Year 4 net cash flow (MM USD)',3,Infinity,'any'],['Year 5 net cash flow (MM USD)',2.5,Infinity,'any'],['Discount rate (%)',10,Infinity,true]],
([c0,a,b,c,d,e,r])=>{const k=1+r/100,cf=[a,b,c,d,e],pv=cf.map((x,i)=>['Year '+(i+1)+' discounted',fmt(x)+' ÷ '+fmt(k)+'^'+(i+1),x/k**(i+1)]),total=sum('Present value of inflows',pv.map(x=>x[2]));return [...pv,total,diff('Net present value',total[2],c0)]}],
['payback','economics','Project value','Simple payback period','years',wiki('payback period petroleum project'),
'How long until the investment is recovered?','Divide the initial investment by the steady annual net cash flow.',
'Ignores the time value of money and any cash flow after payback. Use the NPV for the decision and payback only as a liquidity indicator.',
[['Initial investment (MM USD)',10],['Annual net cash flow (MM USD)',3]],
([c,f])=>[ratio('Payback period',c,f)]],
['fd-cost','economics','Unit costs','Finding and development cost','USD/bbl',wiki('finding and development cost per barrel'),
'What did each new barrel of reserves cost to add?','Divide the exploration and development spending by the reserves added in the same period.',
'Use the same period and the same reserves basis (for example proved plus probable, oil equivalent) for cost and barrels. Excludes operating cost.',
[['Exploration and development spending (MM USD)',250],['Reserves added (MMbbl)',50]],
([c,r])=>[ratio('F&D cost',c,r)]],
['breakeven','economics','Unit costs','Undiscounted break-even oil price','USD/bbl',wiki('break-even oil price'),
'What price covers all costs with no discounting?','Total capital and operating cost divided by the barrels the company keeps after royalty.',
'Screening only. It ignores discounting, tax, price differentials and timing. The full-cycle price that gives zero NPV is higher.',
[['Capital cost (MM USD)',300],['Operating cost over the life (MM USD)',200],['Gross production (MMbbl)',20],['Royalty (fraction)',.125,1,true]],
([c,o,g,r])=>{const t=sum('Total cost (MM USD)',[c,o]),n=product('Net barrels (MMbbl)',[g,1-r]);return [t,n,ratio('Break-even price',t[2],n[2])]}]

];
function make(row){
 const [id,discipline,group,title,unit,source,why,derive,limit,fields,solve]=row;
 return {id,discipline,group,title,unit,source,why,derive,limit,fields,
  run(v){
   requireValue(v.length===fields.length,'Complete every input.');
   fields.forEach(([name,,max=Infinity,mode],i)=>{
    const ok=Number.isFinite(v[i])&&(mode==='any'?true:mode===true?v[i]>=0:v[i]>0)&&v[i]<=max;
    requireValue(ok,name+' must be '+(mode==='any'?'a number':mode===true?'nonnegative':'positive')+(max===1?' and at most one':'')+'.');});
   const steps=solve(v);
   requireValue(steps.every(s=>Number.isFinite(s[2])),'Arithmetic overflow. Check magnitudes.');
   return {steps,value:steps.at(-1)[2]};
  }};
}
export const extraModels=raw.map(make);
export const byDiscipline=id=>extraModels.filter(m=>m.discipline===id);
