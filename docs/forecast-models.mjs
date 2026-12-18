// Fictional, bounded inputs for four independent classroom exercises.
// [display label, initial value, minimum, maximum, step]
const n=x=>Number(x.toPrecision(6)).toLocaleString('en-US',{maximumSignificantDigits:6});
export const lessons=[
{
 id:'decline',name:'Exponential decline',title:'Will a 20% decline cost us 20% of this year’s oil?',
 story:'A mature producer starts January at 1,000 stock-tank barrels per day. Finance needs a twelve-month volume. The last day’s rate alone cannot answer that question.',
 theory:'Imagine a savings account losing a fixed fraction every instant. Set dq/dt = −Dq. Dividing by q and integrating gives ln(q/qᵢ) = −Dt, so q = qᵢ exp(−Dt). The area under the rate curve gives cumulative production. Multiply years by 365 to match the daily rate.',
 example:'At D = 0.20/year and t = 1 year, exp(−0.20) ≈ 0.818731. The exit rate is 818.73 STB/day. The volume is 365 × 1,000 × (1 − 0.818731) / 0.20 ≈ 330,816 STB, about 9.37% below flat production.',
 caution:'D is a continuous nominal annual rate. An effective 20% annual loss would require D = −ln(0.8) ≈ 0.22314/year. This forecast assumes uninterrupted production under a stable operating regime. It does not estimate reserves.',
 tryIt:'Set decline to zero. The volume becomes initial daily rate × elapsed days. Then extend the forecast and compare cumulative oil with the exit rate.',
 recap:'Exit rate describes one instant. Total production is the area under the curve. State the time basis and the decline convention.',
 refs:[['Arps · Analysis of Decline Curves','https://doi.org/10.2118/945228-G'],['EIA · Production decline analysis','https://www.eia.gov/analysis/drilling/curve_analysis/2020/']],
 fields:[['Initial rate (STB/day)',1000,100,3000,50],['Nominal decline (%/year)',20,0,80,1],['Forecast (months)',12,1,120,1]],
 compute([q,d,m]){
 const D=d/100,t=m/12,end=q*Math.exp(-D*t),v=365*q*(D?-Math.expm1(-D*t)/D:t);
 return {value:v,unit:'STB',caption:'Cumulative oil',secondary:n(end)+' STB/day at month '+m,
 steps:['t = '+m+' ÷ 12 ≈ '+n(t)+' years','D = '+d+' ÷ 100 = '+n(D)+' per year','q = '+q+' × exp(−'+n(D)+' × '+n(t)+') ≈ '+n(end)+' STB/day',D?'N = 365 × '+q+' × (1 − exp(−'+n(D*t)+')) ÷ '+n(D)+' ≈ '+n(v)+' STB':'N = 365 × '+q+' × '+n(t)+' ≈ '+n(v)+' STB'],
 x:'Months',y:'Rate · STB/day',maxX:m,maxY:q,curves:[['Oil rate',x=>q*Math.exp(-D*x/12)]],point:[m,end]};
 }},
{
 id:'balance',name:'Gas material balance',title:'What can a pressure survey tell us about connected gas?',
 story:'A dry gas reservoir has produced 20 billion standard cubic feet. A second survey shows a pressure drop. Estimate the original connected gas, then test how much the answer depends on fluid properties.',
 theory:'Think of a sealed tank at constant temperature. In a fixed volume, the real-gas law gives gas quantity proportional to p/Z. Remaining gas divided by initial gas is (G − Gp)/G = (p/Z)/(pᵢ/Zᵢ). Rearrange to G = Gp / [1 − (p/Z)/(pᵢ/Zᵢ)].',
 example:'Initially 3,600 / 0.90 = 4,000 psia. Later 2,720 / 0.85 = 3,200 psia. The fraction removed is 1 − 3,200 / 4,000 = 0.20. Dividing 20 Bscf by 0.20 gives 100 Bscf originally and 80 Bscf remaining.',
 caution:'Use average absolute pressures and matched Z values. This two-point illustration assumes dry gas, constant pore volume and temperature, no influx and no injection. Multiple surveys are needed to assess the trend. The horizontal intercept is a mathematical extrapolation, not a production target.',
 tryIt:'Raise current pressure until p/Z approaches its initial value. The same withdrawal implies a much larger tank. A small pressure error now dominates the estimate.',
 recap:'The slope tracks depletion under restrictive assumptions. A near-flat line makes the intercept uncertain. Remaining gas is not the same as recoverable gas.',
 refs:[['Texas A&M · Gas material balance (PDF)','https://blasingame.engr.tamu.edu/z_zCourse_Archive/P613_05A/z_Ted/P613_05A_Lec_05_Gas_Mat_Balance_%28050204%29.pdf'],['Texas A&M · Material balance concepts (PDF)','https://blasingame.engr.tamu.edu/z_zCourse_Archive/P620_16C/P620_16C_Lectures_%28working_lectures%29/20161020_P620_16C_Lec_15_%28Work%29_Mod3_FunFld_03_MatBal_%5BPDF%5D.pdf']],
 fields:[['Initial pressure (psia)',3600,2000,5000,10],['Initial Z',.9,.65,1.2,.01],['Current pressure (psia)',2720,500,4500,10],['Current Z',.85,.65,1.2,.01],['Produced gas (Bscf)',20,1,80,1]],
 compute([pi,zi,p,z,gp]){
 const a=pi/zi,b=p/z,f=1-b/a;
 if(p>=pi||f<=1e-12)throw Error('This depletion model needs both pressure and p/Z to fall. Check the survey pair and gas factors.');
 const g=gp/f;
 return {value:g,unit:'Bscf',caption:'Initial connected gas',secondary:n(g-gp)+' Bscf remaining'+(f<.05?' · Small change in p/Z, highly sensitive estimate':''),
 steps:['Initial p/Z = '+pi+' ÷ '+zi+' ≈ '+n(a)+' psia','Current p/Z = '+p+' ÷ '+z+' ≈ '+n(b)+' psia','Fraction produced = 1 − '+n(b)+' ÷ '+n(a)+' ≈ '+n(f),'G = '+gp+' ÷ '+n(f)+' ≈ '+n(g)+' Bscf'],
 x:'Produced gas · Bscf',y:'p/Z · psia',maxX:g,maxY:a,curves:[['Tank model',x=>a*(1-x/g)]],point:[gp,b]};
 }},
{
 id:'vogel',name:'Vogel inflow',title:'Why does doubling drawdown give less than twice the oil?',
 story:'A solution-gas-drive well produces 700 STB/day at half the average reservoir pressure. A colleague projects 1,400 STB/day at zero flowing pressure. Test that straight-line assumption.',
 theory:'As gas evolves, oil mobility changes. Vogel fitted a dimensionless relationship to simulated well behaviour. Define r = flowing bottomhole pressure / average reservoir pressure. The oil rate fraction F(r) = 1 − 0.2r − 0.8r². Divide the test rate by F at the test point, then multiply by F at the new pressure.',
 example:'At 1,500 / 3,000 = 0.5, F = 1 − 0.1 − 0.2 = 0.7. The theoretical maximum is 700 / 0.7 = 1,000 STB/day. At 900 psia, F(0.3) = 0.868, giving 868 STB/day.',
 caution:'Use this empirical form for a saturated solution-gas-drive oil example at or below bubble point with negligible water. The zero-pressure intercept is theoretical. It omits tubing, facilities and operating limits. An undersaturated reservoir requires a different or composite relationship.',
 tryIt:'Set the target equal to the test pressure. The model must reproduce the test rate. At reservoir pressure the inflow falls to zero.',
 recap:'One stabilised point scales a curved inflow relation. Another point helps test it. Surface deliverability still depends on outflow.',
 refs:[['Vogel · Inflow Performance Relationships for Solution-Gas Drive Wells','https://doi.org/10.2118/1476-PA']],
 fields:[['Reservoir pressure (psia)',3000,1500,5000,50],['Test flowing pressure (psia)',1500,100,4500,50],['Test oil rate (STB/day)',700,50,2500,10],['Target flowing pressure (psia)',900,0,5000,50]],
 compute([p,p1,q,p2]){
 if(p1>=p||p2>p)throw Error('Test pressure must be below reservoir pressure. Target pressure cannot exceed reservoir pressure.');
 const F=r=>1-.2*r-.8*r*r,a=F(p1/p),b=F(p2/p),max=q/a,rate=max*b;
 return {value:rate,unit:'STB/day',caption:'Modelled inflow',secondary:n(max)+' STB/day theoretical maximum',
 steps:['Test ratio = '+p1+' ÷ '+p+' ≈ '+n(p1/p),'F = 1 − 0.2 × '+n(p1/p)+' − 0.8 × '+n(p1/p)+'² ≈ '+n(a),'qmax = '+q+' ÷ '+n(a)+' ≈ '+n(max),'Target F = 1 − 0.2 × ('+p2+'/'+p+') − 0.8 × ('+p2+'/'+p+')² ≈ '+n(b),'q = '+n(max)+' × '+n(b)+' ≈ '+n(rate)+' STB/day'],
 x:'Flowing pressure · psia',y:'Oil rate · STB/day',maxX:p,maxY:max,curves:[['Vogel',x=>max*F(x/p)],['Linear through test',x=>q*(p-x)/(p-p1)]],point:[p2,rate],scaleY:q*p/(p-p1)};
 }},
{
 id:'node',name:'Nodal analysis',title:'Why can a productive reservoir still deliver a low rate?',
 story:'A different, single-phase oil well has a measured productivity index. The surface system needs pressure to move that oil. Both sides must agree at the bottomhole node.',
 theory:'Picture a supply curve meeting a demand curve. The available pressure is pᵣ − q/J. Represent the required pressure over a narrow range with a straight line p₀ + kq. Equating them and collecting q gives q = (pᵣ − p₀)/(1/J + k).',
 example:'With pᵣ = 3,000 psia, p₀ = 1,800 psia, J = 2 STB/day/psi and k = 0.5 psi per STB/day, the rate is 1,200 / (0.5 + 0.5) = 1,200 STB/day. Both curves give 2,400 psia at that rate.',
 caution:'The linear outflow relation is a teaching approximation, not a tubing correlation. Its intercept includes static head. Real multiphase outflow may curve or have several intersections. Use one pressure datum and consistent rates.',
 tryIt:'Double J from 2 to 4. The rate increases to 1,600 STB/day, well short of doubling. The outflow slope still limits the gain.',
 recap:'Available and required pressure must match at the same rate. A change in reservoir performance cannot be evaluated in isolation from the rest of the system.',
 refs:[['Brown & Lea · Nodal Systems Analysis of Oil and Gas Wells','https://onepetro.org/JPT/article/37/10/1751/73380/Nodal-Systems-Analysis-of-Oil-and-Gas-Wells']],
 fields:[['Reservoir pressure (psia)',3000,1500,5000,50],['Outflow intercept (psia)',1800,500,4500,50],['Productivity (STB/day/psi)',2,.5,5,.1],['Outflow slope (psi per STB/day)',.5,0,2,.05]],
 compute([p,b,j,k]){
 const rate=Math.max(0,(p-b)/(1/j+k)),node=p-rate/j;
 const xmax=Math.min(p*j,Math.max(rate*1.35,p*j*.2));
 return {value:rate,unit:'STB/day',caption:'Matched forward rate',secondary:b>=p?'No positive intersection in this model':n(node)+' psia at the node',
 steps:b>=p?['At zero rate, '+p+' psia available ≤ '+b+' psia required. No positive forward rate satisfies both lines.']:['Pressure margin = '+p+' − '+b+' = '+(p-b)+' psi','Combined slope = 1 ÷ '+j+' + '+k+' ≈ '+n(1/j+k),'q = '+(p-b)+' ÷ '+n(1/j+k)+' ≈ '+n(rate)+' STB/day','Inflow = '+p+' − '+n(rate)+' ÷ '+j+' ≈ '+n(node)+' psia','Outflow = '+b+' + '+k+' × '+n(rate)+' ≈ '+n(b+k*rate)+' psia'],
 x:'Rate · STB/day',y:'Node pressure · psia',maxX:xmax,maxY:Math.max(p,b+k*xmax),curves:[['Inflow',x=>p-x/j],['Outflow',x=>b+k*x]],point:b>=p?null:[rate,node]};
 }}
];
export function solve(m,v){
 if(v.length!==m.fields.length||m.fields.some(([,init,lo,hi],i)=>!Number.isFinite(v[i])||v[i]<lo||v[i]>hi))throw Error('Use the displayed range for each input.');
 return m.compute(v);
}
export {n};
