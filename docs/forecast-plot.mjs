import {n} from './forecast-models.mjs';
export function plot(r){
 const h=r.scaleY||r.maxY,x=t=>84+500*t/r.maxX,y=t=>245-195*t/h;
 let svg='<svg viewBox="0 0 612 306" role="img" aria-label="'+r.y+' against '+r.x+'. '+r.secondary+'"><text x="84" y="24">'+r.y+'</text>';
 for(let j=0;j<=4;j++){
  const u=84+125*j,v=245-195*j/4;
  svg+='<path stroke="#355267" d="M84 '+v+'H584 M'+u+' 50V245"/><text x="74" y="'+(v+5)+'" text-anchor="end">'+n(h*j/4)+'</text><text text-anchor="middle" x="'+u+'" y="268">'+n(r.maxX*j/4)+'</text>';
 }
 svg+='<text x="334" y="297" text-anchor="middle">'+r.x+'</text>';
 r.curves.forEach(([,fn],k)=>{
  const pts=Array.from({length:101},(_,i)=>{const a=r.maxX*i/100;return x(a).toFixed(2)+','+y(fn(a)).toFixed(2)});
  svg+='<polyline fill="none" stroke-width="3.5" '+(k?'stroke="#ffc574" stroke-dasharray="9 5"':'stroke="#67e4d4"')+' points="'+pts.join(' ')+'"/>';
 });
 if(r.point){
 const [a,b]=r.point;
 svg+='<path d="M'+x(a)+' 245V'+y(b)+'H84" stroke="#daedf6" stroke-dasharray="3 5" fill="none"/><circle cx="'+x(a)+'" cy="'+y(b)+'" r="7" stroke="#092135" stroke-width="3" fill="#fff"/>';
 }
 return svg+'</svg><figcaption>'+r.curves.map(([label],i)=>'<span>'+(i?'┄ ':'━ ')+label+'</span>').join(' ')+(r.point?' · ● Selected point':'')+'</figcaption>';
}
