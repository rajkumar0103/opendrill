// Fixed assumptions and bounded controls for the Sable teaching case.
export function evaluateCase(rt,bo,area,dt,pwf){
 const v=[rt,bo,area,dt,pwf],bounds=[[2.5,40],[1,1.5],[50,150],[1,48],[2000,2900]];
 if(v.some((x,i)=>!Number.isFinite(x)||x<bounds[i][0]||x>bounds[i][1]))throw RangeError('Outside the classroom example');
 const ratio=.1/(.2**2*rt),sw=Math.sqrt(ratio),oil=1-sw,pore=7758*area*20*.2;
 const delta=3000-pwf,horner=(120+dt)/dt;
 const fmt=n=>Number(n.toPrecision(7)).toLocaleString('en-US',{maximumSignificantDigits:7});
 return [
 [sw*100,'Water saturation (%)','Sw² = 0.10 ÷ (0.20² × '+rt+') ≈ '+fmt(ratio)+' → Sw ≈ '+fmt(sw)+' → oil fraction ≈ '+fmt(oil)],
 [1000/bo,'Stock-tank oil (STB)','1,000 reservoir bbl ÷ '+bo+' rb/STB ≈ '+fmt(1000/bo)+' STB'],
 [pore*oil/bo,'Initial oil (STB)','7,758 × '+area+' × 20 × 0.20 = '+fmt(pore)+' reservoir bbl of pores → × '+fmt(oil)+' ÷ '+bo+' ≈ '+fmt(pore*oil/bo)+' STB'],
 [horner,'Horner ratio','(120 + '+dt+') ÷ '+dt+' ≈ '+fmt(horner)+' → log₁₀(H) ≈ '+fmt(Math.log10(horner))],
 [600/delta,'Productivity index (STB/day/psi)','3,000 − '+pwf+' = '+delta+' psi → 600 ÷ '+delta+' ≈ '+fmt(600/delta)+' STB/day/psi']
 ];
}
if(typeof document!=='undefined'){
 const sliders=[...document.querySelectorAll('[data-experiment]')];
 for(const el of sliders)el.parentElement.hidden=false;
 function refresh(){
  const rows=evaluateCase(...sliders.map(el=>el.valueAsNumber));
  sliders.forEach((el,i)=>{
   const block=el.closest('article'),[value,label,steps]=rows[i];
   block.querySelector('b').textContent=el.value;
   block.querySelector('output').textContent=label+' ≈ '+value.toLocaleString('en-US',{maximumFractionDigits:4});
   block.querySelector('code').textContent=steps;
  });
 }
 sliders.forEach(el=>el.addEventListener('input',refresh));
 document.querySelector('#restore-case').onclick=()=>{for(const el of sliders)el.value=el.defaultValue;refresh()};
 refresh();
}
