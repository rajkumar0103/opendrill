// Each row is evaluated once at build time and again on input in the browser.
// Units are fixed per exercise. Fractions, ratios and percentages are distinct.
const slb='https://glossary.slb.com/en/terms/';
const logs='https://wiki.aapg.org/Standard_interpretation';
const vol='https://wiki.aapg.org/index.php?title=Reserves_estimation';
const groups=['Petrophysics','Reservoir fluids','Reservoir engineering','Well testing','Production engineering'];
const requireValue=(ok,msg)=>{if(!ok)throw RangeError(msg)};
export const fmt=x=>Number(x.toPrecision(9)).toString();
const product=(label,xs)=>[label,xs.map(fmt).join(' × '),xs.reduce((a,b)=>a*b,1)];
const ratio=(label,a,b)=>[label,fmt(a)+' ÷ '+fmt(b),a/b];
const diff=(label,a,b)=>[label,fmt(a)+' − '+fmt(b),a-b];
const pct=x=>product('Convert to percent',[x,100]);
const capacity=[['Area (acres)',100],['Net pay (ft)',20],['Porosity (fraction)',.2,1],['Initial water saturation (fraction)',.5,1,true]];
function volume(factor,label,[a,h,phi,sw,b]){
 const bulk=product('Bulk volume',[factor,a,h]),pv=product('Pore volume',[bulk[2],phi]),hc=diff('Hydrocarbon fraction',1,sw),v=product('Hydrocarbon volume at reservoir conditions',[pv[2],hc[2]]);
 return [bulk,pv,hc,v,ratio(label,v[2],b)];
}
const pressures=[['Reservoir pressure (psia)',3000],['Flowing bottomhole pressure (psia)',2500]];
function drawdown(p,f){requireValue(p>=f,'Flowing pressure exceeds reservoir pressure. Check the datum or flow direction.');return diff('Pressure difference (psi)',p,f)}
const raw=[
['density',0,'Density porosity','%',logs,
'How much pore space does the density log imply?','In a clean interval, bulk density is the weighted mean of matrix and pore-fluid densities. Solving ρb = (1 − φ)ρma + φρf for φ gives the fraction of the density contrast attributable to pores.',
'ρb must lie between the two endpoints. Gas, mixed minerals and borehole effects can bias this estimate.',
[['Matrix density (g/cm³)',2.65],['Bulk density (g/cm³)',2.32],['Fluid density (g/cm³)',1]],
([m,b,f])=>{requireValue(m>f&&b>=f&&b<=m,'Require matrix > fluid and bulk between them.');return [diff('Density deficit',m,b),diff('Full contrast',m,f),ratio('Pore fraction',m-b,m-f),pct((m-b)/(m-f))]}],
['shale',0,'Linear shale estimate','%',logs,
'Where does this gamma ray reading sit between local reference beds?','Subtract the clean baseline, then divide by the full clean-to-shale span. This linear screening model treats the gamma ray index as an apparent shale fraction.',
'The two endpoints map to 0% and 100%. Radioactive clean sands can give false highs. Outside readings need investigation.',
[['Clean reference (API)',20,Infinity,true],['Observed gamma ray (API)',50,Infinity,true],['Shale reference (API)',120]],
([a,x,b])=>{requireValue(a<b&&x>=a&&x<=b,'Choose increasing endpoints bracketing the observation.');return [diff('Above clean',x,a),diff('Reference span',b,a),ratio('Gamma ray index',x-a,b-a),pct((x-a)/(b-a))]}],
['archie',0,'Archie water saturation','%','https://wiki.aapg.org/Archie_equation',
'What fraction of the pores contains brine?','Archie models the resistivity of a fully brine-filled rock as R₀ = aRw/φᵐ. Partial saturation raises resistivity to Rt = R₀/Swⁿ. Rearrange and take the positive nth root.',
'Use clean rock with negligible conductive minerals and Rw at formation temperature. A result over 100% flags inconsistent inputs or model assumptions.',
[['Water resistivity (Ω·m)',.1],['True resistivity (Ω·m)',10],['Porosity (fraction)',.2,1],['Coefficient a',1],['Cementation exponent m',2],['Saturation exponent n',2]],
([w,t,p,a,m,n])=>{const r=a*w/p**m,s=(r/t)**(1/n);requireValue(r<=t*(1+1e-12),'Sw exceeds 100%. Check Rw, Rt, porosity and exponents.');return [['Brine-filled resistivity',fmt(a)+' × '+fmt(w)+' ÷ '+fmt(p)+'^'+fmt(m),r],ratio('Swⁿ',r,t),['Water fraction',fmt(r/t)+'^(1 ÷ '+fmt(n)+')',s],pct(s)]}],
['bo',1,'Oil formation volume factor','rb/STB',slb+'o/oil_formation_volume_factor',
'How much reservoir oil corresponds to one tank barrel?','Divide the oil volume at the specified reservoir conditions by the stabilised tank oil from that same sample. Multiplying tank barrels by Bo reverses the conversion.',
'Use positive volumes from a single separation path. Exclude any separate free gas phase.',
[['Reservoir oil (rb)',1250],['Stock-tank oil (STB)',1000]],([a,b])=>[ratio('Reservoir barrels per tank barrel',a,b)]],
['rs',1,'Solution gas–oil ratio','scf/STB',slb+'g/gas-oil-ratio',
'How much gas was dissolved in an oil sample?','Sum the gas liberated across the specified separation stages and stock tank at common standard conditions. Normalise by the remaining stock-tank oil.',
'Zero liberated gas gives zero Rs. Exclude free gas entering with the sample. Use the same surface reference conditions for both readings.',
[['Separator gas (scf)',4500,Infinity,true],['Tank flash gas (scf)',500,Infinity,true],['Stabilised oil (STB)',10]],
([a,b,c])=>[['Liberated gas',fmt(a)+' + '+fmt(b),a+b],ratio('Solution gas per tank barrel',a+b,c)]],
['stoiip',2,'Stock-tank oil initially in place','STB',vol,
'How much oil did the mapped rock contain initially?','Each acre-foot holds about 7,758 reservoir barrels. Apply net thickness, porosity and oil saturation to the rock volume. Divide by initial Bo to express the oil at surface conditions.',
'Assumes uniform net oil pay without free gas. At Sw = 1 the result is zero. Do not apply net-to-gross twice or label this volume reserves.',
[...capacity,['Initial Bo (rb/STB)',1.25]],v=>volume(7758,'Tank oil',v)],
['giip',2,'Gas initially in place','scf',vol,
'How much free gas is present in a gas interval?','An acre-foot is 43,560 cubic feet. Multiply rock volume by porosity and gas fraction to obtain reservoir cubic feet. Divide by initial Bg to get standard cubic feet.',
'Gas and water only. Bg must be in reservoir ft³ per scf, not reservoir barrels per thousand scf. Doubling area doubles GIIP.',
[...capacity,['Initial Bg (reservoir ft³/scf)',.005]],v=>volume(43560,'Standard gas',v)],
['recovery',2,'Ultimate recovery factor','%',slb+'r/recovery_factor',
'What share of the original oil does the forecast recover?','Add cumulative production to forecast remaining production from the same accumulation. Divide this ultimate volume by original oil in place.',
'Stay between 0 and 100%. Keep the evaluation date and stock-tank basis consistent. A forecast is not a reserves classification.',
[['Produced oil (STB)',100000,Infinity,true],['Remaining forecast (STB)',200000,Infinity,true],['Original oil (STB)',1200000]],
([a,b,c])=>{requireValue(a+b<=c,'Ultimate oil exceeds original oil. Check volumes and boundaries.');return [['Ultimate oil',fmt(a)+' + '+fmt(b),a+b],ratio('Recovered fraction',a+b,c),pct((a+b)/c)]}],
['horner',3,'Horner time ratio','dimensionless','https://blasingame.engr.tamu.edu/z_zCourse_Archive/P648_20A/P648_20A_Lectures_%28working_lectures%29/20200127_P648_20A_Lec_06_%28Work%29_PBU_RadFlw_%5BPDF%5D.pdf',
'Where does a pressure sample fall on the buildup plot?','After one constant-rate production period, divide total elapsed time by shut-in duration. Plot the measured pressure against the logarithm of this ratio.',
'H exceeds one and approaches one with time. One coordinate cannot establish radial flow, skin or reservoir pressure. Variable rates require history analysis.',
[['Producing time (h)',120],['Shut-in time (h)',12]],([a,b])=>[['Elapsed hours',fmt(a)+' + '+fmt(b),a+b],ratio('Horner ratio',a+b,b)]],
['drawdown',3,'Pressure drawdown','psi',slb+'p/pressure_drawdown',
'What pressure difference drives inflow?','Reference the representative reservoir and flowing bottomhole pressures to one elevation. Subtract the flowing value from the reservoir value.',
'Zero difference gives zero driving pressure in this model. A wellhead reading includes other pressure changes and cannot replace bottomhole pressure.',
pressures,([a,b])=>[drawdown(a,b)]],
['pi',4,'Oil productivity index','STB/day/psi',slb+'p/productivity_index_pi',
'Which well delivers more oil for each psi of drawdown?','The linear relationship q = J × Δp passes through zero rate at zero drawdown. Solve for J by dividing observed stabilised oil rate by the positive drawdown.',
'Use a consistent pressure datum and a single-phase linear regime. At fixed rate, twice the drawdown implies half the index. One point cannot establish linearity.',
[...pressures,['Oil rate (STB/day)',600,Infinity,true]],([a,b,c])=>{requireValue(a>b,'The index needs strictly positive drawdown.');return [drawdown(a,b),ratio('Rate per psi',c,a-b)]}],
['water-cut',4,'Water cut','%',slb+'w/water_cut',
'How much of the produced liquid is water?','At a common surface basis, liquid rate equals oil plus water. Divide water rate by that total and multiply by one hundred.',
'Between 0 and 100%. Exclude gas. No liquid means an undefined fraction. A single sample may miss intermittent water.',
[['Water (bbl/day)',300,Infinity,true],['Oil (bbl/day)',700,Infinity,true]],([w,o])=>{requireValue(w+o>0,'Enter a positive liquid total.');return [['Total liquid',fmt(w)+' + '+fmt(o),w+o],ratio('Water fraction',w,w+o),pct(w/(w+o))]}],
['gor',4,'Producing gas–oil ratio','scf/STB',slb+'g/gas-oil-ratio',
'How much gas does production deliver per barrel of oil?','Divide measured produced gas at standard conditions by stock-tank oil over the same interval. Include produced free gas and liberated solution gas on a consistent accounting basis.',
'Zero gas gives zero GOR. With zero oil the ratio is undefined. Correct for injected lift gas before inferring formation GOR.',
[['Produced gas (scf/day)',360000,Infinity,true],['Stock-tank oil (STB/day)',600]],([g,o])=>[ratio('Gas per tank barrel',g,o)]]
];
export const models=raw.map(([id,k,title,unit,source,why,derive,limit,fields,solve])=>({
 id,group:groups[k],title,unit,source,why,derive,limit,fields,
 run(v){
 requireValue(v.length===fields.length,'Complete every input.');
 fields.forEach(([name,,max=Infinity,zero=false],i)=>requireValue(Number.isFinite(v[i])&&(zero?v[i]>=0:v[i]>0)&&v[i]<=max,name+' must be '+(zero?'nonnegative':'positive')+(max===1?' and at most one':'')+'.'));
 const steps=solve(v);
 requireValue(steps.every(s=>Number.isFinite(s[2])),'Arithmetic overflow. Check magnitudes.');
 return {steps,value:steps.at(-1)[2]};
 }
}));
