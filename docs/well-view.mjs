// Draws an illustrative well cross-section (not to scale) with the BHA in the open hole. Returns an SVG string.
import {sections,toolsFor} from './bha-tools.mjs';
const CX=180,OPEN=52,LX=306;
const heights={bit:58,motor:130,stab:74,mwd:110,collar:104,jar:122,xo:46,hwdp:132};
const rect=(x,y,w,h,fill,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const text=(x,y,t,extra='')=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="14" fill="#10222f" ${extra}>${t}</text>`;
const label=(y,from,title,sub='')=>`<path d="M${from} ${y}H${LX-6}" stroke="#10222f" stroke-width="1" fill="none"/><circle cx="${from}" cy="${y}" r="2.5" fill="#10222f"/>`+rect(LX-4,y-17,216,sub?38:24,'#ffffff','rx="5" opacity=".93"')+text(LX+2,y,title,'font-weight="700"')+(sub?text(LX+2,y+15,sub,'font-size="12"'):'');
const half=(od,hole)=>Math.max(9,Math.min(OPEN-2,od/hole*(OPEN-3)));
function draw(kind,y,h,w){
 const x=CX-w,W=2*w,joint=rect(x-1,y,W+2,7,'url(#steelDark)')+rect(x-1,y+h-7,W+2,7,'url(#steelDark)');
 switch(kind){
 case 'bit':{let c='';for(let i=0;i<4;i++){const bx=x+W*(i+.5)/4;for(let j=0;j<3;j++)c+=`<circle cx="${bx}" cy="${y+26+j*9}" r="3.6" fill="#1c1c1c" stroke="#e8c36a"/>`;}
  return rect(CX-w*.55,y,w*1.1,16,'url(#steelDark)')+`<path d="M${x} ${y+16}H${x+W}V${y+40}Q${x+W} ${y+h} ${CX} ${y+h}Q${x} ${y+h} ${x} ${y+40}Z" fill="url(#gold)" stroke="#6b4a12"/>`+c;}
 case 'stab':{const bw=w,body=w*.62;let blades='';for(let i=0;i<3;i++){const t=y+12+i*17;blades+=`<path d="M${CX-bw} ${t+14}L${CX+bw*.35} ${t-4}H${CX+bw}L${CX-bw*.35} ${t+14}Z" fill="url(#teal)" stroke="#0d3b38"/>`;}
  return rect(CX-body,y,body*2,h,'url(#steel)')+blades+rect(CX-body-1,y,body*2+2,6,'url(#steelDark)')+rect(CX-body-1,y+h-6,body*2+2,6,'url(#steelDark)');}
 case 'motor':return rect(x,y,W,h*.55,'url(#violet)')+`<path d="M${x} ${y+h*.55}H${x+W}L${x+W+4} ${y+h-22}L${x+W} ${y+h}H${x}L${x+4} ${y+h-22}Z" fill="url(#violet)" stroke="#3d2c63"/>`+`<path d="M${CX} ${y+10}${[1,2,3,4,5,6].map(i=>`q${i%2?9:-9} ${h*.035} 0 ${h*.07}`).join('')}" stroke="#f3edff" stroke-width="4" fill="none"/>`+joint;
 case 'mwd':return rect(x,y,W,h,'url(#blue)')+[0,1,2].map(i=>rect(x+4,y+24+i*22,W-8,9,'#0c2a45','rx="4"')).join('')+`<circle cx="${CX}" cy="${y+h-18}" r="6" fill="#ffd45a" stroke="#0c2a45"/>`+joint;
 case 'jar':return rect(x,y,W,h*.42,'url(#red)')+rect(CX-w*.55,y+h*.42,w*1.1,h*.2,'url(#chrome)')+rect(x,y+h*.62,W,h*.38,'url(#red)')+joint;
 case 'xo':return `<path d="M${CX-w} ${y}H${CX+w}L${CX+w*.7} ${y+h}H${CX-w*.7}Z" fill="url(#steelDark)" stroke="#222"/>`;
 case 'hwdp':return rect(CX-w*.72,y,w*1.44,h,'url(#steel)')+rect(x,y,W,18,'url(#steelDark)')+rect(x,y+h/2-9,W,18,'url(#steelDark)')+rect(x,y+h-18,W,18,'url(#steelDark)');
 default:{let g='';for(let t=y+14;t<y+h-16;t+=18)g+=`<path d="M${x} ${t+12}L${x+W} ${t}" stroke="#4b5963" stroke-width="3"/>`;return rect(x,y,W,h,'url(#steel)')+g+joint;}
 }
}
export function wellView(rows,hole='8.5',selected=-1){
 const sec=sections[String(hole)],tl=toolsFor(hole),n=sec.casings.length;
 const ground=110,shoes=[190,270,370,470,560].slice(0,n),lastShoe=shoes[n-1],bhaTop=lastShoe+90;
 const hs=rows.map(r=>heights[tl[r.name].kind]),bhaH=hs.reduce((a,b)=>a+b,0),bottom=bhaTop+bhaH,H=bottom+56;
 const outer=OPEN+8+(n-1)*13;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 ${H}" width="100%" role="group" aria-label="Well cross-section with casing strings and bottom hole assembly">`;
 const grad=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
 s+='<defs>'+grad('steel','#55646f','#dfe7ec','#4a5862')+grad('steelDark','#2b343b','#8d9aa3','#232b31')+grad('chrome','#9aa7b0','#ffffff','#7d8a93')+grad('gold','#7a5214','#f3cd72','#6b4610')+grad('teal','#12504b','#6fd3c7','#0f433f')+grad('violet','#4b3580','#b9a2ee','#42306f')+grad('blue','#1d4f7d','#8cc6f2','#173f66')+grad('red','#7d2d24','#e58d80','#6d261f')+
  '<pattern id="cement" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#b9b6ac"/><circle cx="2" cy="3" r="1.3" fill="#7d7a70"/><circle cx="6.5" cy="7" r="1" fill="#8c897f"/></pattern></defs>';
 // sky, rig and formations
 s+=rect(0,0,520,ground,'#cfe6f5');
 s+=`<g stroke="#31414d" stroke-width="2.5" fill="none"><path d="M${CX-42} ${ground-20}L${CX-10} 10H${CX+10}L${CX+42} ${ground-20}M${CX-35} ${ground-35}L${CX+27} 45L${CX-21} 45L${CX+35} ${ground-35}M${CX-27} 58H${CX+27}M${CX-18} 34H${CX+18}"/></g>`+rect(CX-62,ground-22,124,8,'#31414d')+rect(CX-56,ground-14,8,14,'#31414d')+rect(CX+48,ground-14,8,14,'#31414d')+rect(CX-11,ground-13,22,13,'#a5443a');
 const layers=[['#d9c08c','Sand and gravel'],['#8d8f86','Shale'],['#c9c3a5','Limestone'],['#7f7468','Shale (cap rock)'],['#e0b866','Sandstone (target)']];
 const cuts=[ground,230,360,lastShoe+40,bhaTop+bhaH*.55,H];
 layers.forEach(([c,name],i)=>{const y=cuts[i],h=cuts[i+1]-y;s+=rect(0,y,520,h,c)+text(8,y+h/2,name.split(' ')[0],'font-size="12" opacity=".8"');});
 // open hole and casings, outermost first
 s+=rect(CX-OPEN,lastShoe,2*OPEN,bottom+8-lastShoe,'#8a6a45','stroke="#5a4228" stroke-dasharray="4 3"');
 sec.casings.forEach((name,i)=>{
  const w=outer-i*13,shoe=shoes[i],liner=name.includes('liner'),top=liner?shoes[n-2]-35:ground;
  const toc=i<3?ground:liner?top:shoes[i-1]-30;
  s+=rect(CX-w-6,toc,2*w+12,shoe-toc+6,'url(#cement)')+rect(CX-w,top,2*w,shoe-top,'#8a6a45');
  for(const side of [-1,1]){const x=side<0?CX-w:CX+w-5;s+=rect(x,top,5,shoe-top,'url(#steelDark)')+`<path d="M${CX+side*w} ${shoe-16}L${CX+side*(w+9)} ${shoe}H${CX+side*(w-5)}Z" fill="#10222f"/>`;if(liner)s+=rect(x-2,top,9,14,'#e8a33d');}
 });
 s+=rect(CX-OPEN+5,ground,2*OPEN-10,lastShoe-ground,'#8a6a45');
 sec.casings.forEach((name,i)=>{const w=outer-i*13,size=name.replace(' liner','');s+=label(shoes[i]-12,CX+w-2,size+' in '+(name.includes('liner')?'liner':['conductor','surface casing','intermediate casing','production casing'][i]),name.includes('liner')?'hung inside 9⅝ in, cemented':'shoe set and cemented');});
 // drill pipe from surface to the top of the BHA
 s+=rect(CX-8,ground-30,16,bhaTop-ground+30,'url(#steel)');
 for(let y=ground+25;y<bhaTop-10;y+=62)s+=rect(CX-11,y,22,13,'url(#steelDark)');
 s+=label(lastShoe+38,CX+8,'Drill pipe','runs up to the rig')+label(lastShoe+80,CX+OPEN,hole==='6'?'6 in open hole':({'17.5':'17½','12.25':'12¼','8.5':'8½'})[hole]+' in open hole','not yet cased');
 // BHA: rows[0] is the bit, drawn at the bottom
 let y=bottom;
 rows.forEach((r,i)=>{const kind=tl[r.name].kind,h=hs[i],w=kind==='bit'?OPEN-2:half(r.od||1,Number(hole));y-=h;
  s+=`<g data-i="${i}" tabindex="0" role="button" aria-label="Component ${i+1}: ${r.name}" style="cursor:pointer">`+draw(kind,y,h,w)+(i===selected?rect(CX-OPEN-4,y,2*OPEN+8,h,'none','stroke="#ffe14d" stroke-width="4" rx="4"'):'')+label(y+h/2,CX+w,(i+1)+'. '+r.name,(Number.isFinite(r.od)?r.od:'?')+' in × '+(Number.isFinite(r.length)?r.length:'?')+' ft')+rect(CX-OPEN,y,520-CX+OPEN,h,'transparent')+'</g>';});
 s+=text(CX,bottom+30,'Bottom of hole','text-anchor="middle" font-weight="700"')+text(512,H-8,'Illustration, not to scale','text-anchor="end" font-size="11"');
 return s+'</svg>';
}
