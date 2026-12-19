import {calculators,calculate} from './calculators.mjs';
// Hand-solvable cases use simple ratios, special angles and fixed unit factors.
const cases=[
 [[10,5000],2600,'A 0.52 psi/ft gradient over 5,000 ft gives 2,600 psi.'],
 [[10,5000,260],11,'260 psi over 5,000 ft adds one ppg.'],
 [[12,5,3],18.382396,'The gap area is 4π in². Divide 231 in³/s by that area to get in/s, then multiply by 5 for ft/min.'],
 [[5,3,808.5],12.566371,'808.5 ft is 9,702 inches. With 9,702 in³ per barrel, the answer equals the numerical area, 4π.'],
 [[3,8],37.5,'Three eighths of the shift is 37.5%.'],
 [[1],0.06894757,'6,894.757 Pa divided by 100,000 Pa per bar.'],
 [[1],119.8264,'NIST conversion for one pound per US gallon.'],
 [[2,808.5],3.141593,'A one-inch internal radius gives π in² over 9,702 inches.'],
 [[5,3,808.5],12.566371,'Outer area minus bore area is (6.25 − 2.25)π in² over 9,702 inches.'],
 [[2,7,100],0.28559933,'Three cylinders displace 21π in³ per stroke, or π/11 gallons.'],
 [[2,7,110,50],15.707963,'At half efficiency, 110 strokes deliver 55 × π/11 gallons each minute.'],
 [[171.4,100],10,'17,140 divided by the rounded field constant 1,714 gives 10.'],
 [[4,16],0.78539816,'Four quarter-inch radii give a combined area of π/4 in².'],
 [[24,0.77],10,'24 gallons per minute is 92.4 in³/s. Across 0.77 in² this gives 120 in/s.'],
 [[171.4,100,2],3.18309886,'Spread 10 hydraulic horsepower over π square inches.'],
 [[24,2],2.450986,'92.4 in³/s through π in² gives about 29.41 in/s.'],
 [[20,210],4,'840 gallons at 210 gallons per minute takes four minutes.'],
 [[13.1,65.5],0.8,'Fluid density is one fifth of steel density, leaving four fifths.'],
 [[5000,13.1,65.5],4000,'One fifth of 5,000 lbf is offset by buoyancy.'],
 [[6000,60],3000,'The axial component at 60° from vertical is half the weight.'],
 [[5000,90,0.2],1000,'At 90° the full weight is normal to the axis. One fifth gives friction.'],
 [[5000,90,0.2,3],250,'A 1,000 lbf friction force acts through a quarter-foot radius.']
];
export function benchmarks(){
 return cases.map(([inputs,expected,why],i)=>{
  const actual=calculate(i,inputs),calc=calculators[i];
  return {i,calc,inputs,expected,why,actual,pass:Math.abs(actual-expected)<=1e-6*Math.abs(expected)};
 });
}
if(typeof document!=='undefined'){
 const host=document.getElementById('example-checks');
 if(host){
  const results=benchmarks();
  document.getElementById('example-count').textContent=results.filter(r=>r.pass).length+' of '+results.length+' examples match in this browser.';
  for(const r of results){
   const row=document.createElement('details'),title=document.createElement('summary');
   title.textContent=(r.pass?'Match · ':'Mismatch · ')+r.calc.name+' · '+Number(r.actual.toPrecision(7))+' '+r.calc.unit;
   row.append(title);
   for(const s of [r.inputs.map((x,i)=>r.calc.fields[i][0]+' = '+x).join(' · '),r.why,'Expected '+r.expected+' '+r.calc.unit+' · Calculated '+Number(r.actual.toPrecision(10))+' '+r.calc.unit]){
    const p=document.createElement('p');p.textContent=s;row.append(p);
   }
   const link=document.createElement('a');link.href='./calculators.html#calc-'+r.i;link.textContent='Open calculator and enter the inputs above →';row.append(link);host.append(row);
  }
 }
}
