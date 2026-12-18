import {fmt} from './visual-lab-model.mjs';
export const SIZE={width:720,height:420};
const C={bg:'#101f2d',panel:'#193344',line:'#36576a',muted:'#aec4d2',text:'#ecf5fa',teal:'#86ded8',amber:'#f6bf76',blue:'#80b5ed',stone:'#8d7d65',dark:'#0b1923'};
const col=(focus,key)=>focus===key?C.amber:C.teal;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function text(c,t,x,y,color=C.text,size=15,align='left',weight=500){c.fillStyle=color;c.font=weight+' '+size+'px Arial, DejaVu Sans, sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y);}
function box(c,x,y,w,h,color,stroke,r=0){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);if(color){c.fillStyle=color;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke();}}
function line(c,x,y,xx,yy,color=C.line,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function dot(c,x,y,r,color,stroke){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke();}}
function arrow(c,x,y,xx,yy,color=C.teal,width=2){line(c,x,y,xx,yy,color,width);const a=Math.atan2(yy-y,xx-x);c.beginPath();c.moveTo(xx,yy);c.lineTo(xx-9*Math.cos(a-.55),yy-9*Math.sin(a-.55));c.lineTo(xx-9*Math.cos(a+.55),yy-9*Math.sin(a+.55));c.closePath();c.fillStyle=color;c.fill();}
function poly(c,pts,color,stroke){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
function pill(c,x,y,w,t,on){box(c,x,y,w,29,on?'#493b2d':C.panel,on?C.amber:C.line,5);text(c,t,x+w/2,y+15,on?C.amber:C.muted,13,'center',600);}
function bar(c,x,y,w,h,segments){let offset=0;for(const [fraction,color] of segments){box(c,x+w*offset,y,w*fraction,h,color);offset+=fraction;}box(c,x,y,w,h,null,C.line);}
function base(c,title,sub){box(c,0,0,720,420,C.bg);for(let i=24;i<720;i+=24)line(c,i,0,i,420,'#162938');for(let j=24;j<420;j+=24)line(c,0,j,720,j,'#162938');box(c,15,14,690,392,C.bg,C.line,10);text(c,title,32,37,C.text,19,'left',700);text(c,sub,32,62,C.muted,12);}
function darcy(c,v,r,f,t){
 base(c,'Porous core · horizontal flow','Schematic channels and particles — not a computational fluid model.');
 box(c,47,165,80,115,'#27576a',col(f,'dp'),7);box(c,593,165,80,115,'#213e53',col(f,'dp'),7);
 text(c,'INLET',87,116,C.muted,12,'center');text(c,'OUTLET',633,116,C.muted,12,'center');
 const x=130,y=135,w=460,h=170;box(c,x,y,w,h,'#25515d',col(f,'a'),8);
 c.save();c.beginPath();c.roundRect(x+2,y+2,w-4,h-4,7);c.clip();
 for(let j=0;j<5;j++)for(let i=0;i<16;i++){let s=Math.sin((i+1)*28.9+(j+1)*47.7)*1209.67;s-=Math.floor(s);dot(c,x+12+i*30+(j%2)*8,y+9+j*36+Math.sin(i*2)*7,8+s*7,['#807562','#9b896a','#6c6559','#b4a18a'][Math.floor(s*4)],f==='k'?C.amber:'#605b50');}
 const speed=r.value===0?0:clamp(Math.log10(1+r.value)*.19,.025,1);
 for(let j=0;j<4;j++){const cy=y+28+j*37;c.beginPath();for(let i=0;i<=40;i++){const u=i/40,xx=x+u*w,yy=cy+Math.sin(u*17+j)*6;i?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.strokeStyle='#80b9bc';c.lineWidth=2;c.stroke();if(r.value>0)for(let i=0;i<5;i++){const u=(t*speed*.3+i*.2+j*.035)%1;dot(c,x+u*w,cy+Math.sin(u*17+j)*6,3.6,col(f,'mu'));}}
 c.restore();
 if(r.value>0){arrow(c,57,222,121,222,col(f,'dp'),3);arrow(c,599,222,661,222,col(f,'dp'),3);}
 text(c,'Δp = '+fmt(v.dp)+' kPa',360,105,col(f,'dp'),17,'center',700);
 line(c,x,320,x+w,320,col(f,'length'),2);line(c,x,314,x,326,col(f,'length'),2);line(c,x+w,314,x+w,326,col(f,'length'),2);
 text(c,'L = '+fmt(v.length)+' m',360,342,col(f,'length'),14,'center');
 pill(c,32,367,205,'k = '+fmt(v.k)+' mD',f==='k');pill(c,248,367,222,'A = '+fmt(v.a)+' m²',f==='a');pill(c,481,367,207,'μ = '+fmt(v.mu)+' cP',f==='mu');
}
function volumes(c,v,r,f){
 base(c,'Rock volume → pore fluid → stock tank','Diagram is not to scale; composition bars are proportional.');
 const x=40,y=147,w=238,h=100,dx=91,dy=44;
 poly(c,[[x,y],[x+dx,y-dy],[x+w+dx,y-dy],[x+w,y]],'#a89574',col(f,'a'));
 for(let i=0;i<5;i++){const a=y+i*20,str=f==='h'?C.amber:'#5f665d';poly(c,[[x,a],[x+w,a],[x+w,a+20],[x,a+20]],['#69645a','#8c7961','#817667','#af9d7f','#817766'][i],str);poly(c,[[x+w,a],[x+w+dx,a-dy],[x+w+dx,a+20-dy],[x+w,a+20]],['#56574f','#736650','#665d50','#92806b','#685d50'][i],str);}
 for(let j=0;j<4;j++)for(let i=0;i<7;i++)dot(c,x+14+i*34,y+12+j*24,3+((i+j)%3),'#d2c1a3');
 text(c,'A = '+fmt(v.a)+' acre',x+170,y-dy-17,col(f,'a'),14,'center',700);
 line(c,375,103,375,203,col(f,'h'),2);text(c,'h = '+fmt(v.h)+' ft',205,267,col(f,'h'),15,'center',600);
 const bx=427,bw=250,ph=v.phi/100,sw=v.sw/100;
 text(c,'Bulk rock volume',bx,100,C.text,15,'left',600);
 bar(c,bx,122,bw,34,[[1-ph,C.stone],[ph,col(f,'phi')]]);text(c,'Matrix',bx,173,C.muted,12);text(c,'Pore '+fmt(v.phi)+'%',bx+bw,173,col(f,'phi'),12,'right');
 text(c,'Pore-fluid composition',bx,208,C.text,15,'left',600);
 bar(c,bx,230,bw,34,[[1-sw,C.amber],[sw,C.blue]]);text(c,'Oil '+fmt(100-v.sw)+'%',bx,281,col(f,'sw'),12);text(c,'Water '+fmt(v.sw)+'%',bx+bw,281,C.blue,12,'right');
 text(c,'Net rock volume',205,292,C.muted,13,'center');text(c,'Not recoverable reserves',205,313,C.amber,13,'center');
 pill(c,32,367,175,'φ = '+fmt(v.phi)+'%',f==='phi');pill(c,218,367,187,'S_w = '+fmt(v.sw)+'%',f==='sw');
 box(c,427,310,250,86,'#223c4c',col(f,'bo'),7);text(c,'÷ Bₒ '+fmt(v.bo),552,329,col(f,'bo'),13,'center');text(c,fmt(r.value,0)+' STB',552,354,C.amber,20,'center',700);text(c,'Initial oil in place',552,380,C.muted,12,'center');
}
function hydro(c,v,r,f){
 base(c,'Static fluid column','Hydrostatic contribution only — not a pressure-window or well-control model.');
 const x=70,y=110,w=126,h=226;box(c,x,y,w,h,C.panel,col(f,'mw'),7);
 let hh=h*(v.depth/10000);const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#83c6d6');g.addColorStop(1,'#276894');
 if(hh>0)box(c,x+5,y+5,w-10,Math.max(0,hh-5),g,null,3);
 text(c,fmt(v.mw)+' ppg',133,93,col(f,'mw'),15,'center',700);if(v.depth>0)arrow(c,54,y,54,y+hh,col(f,'depth'),2);
 text(c,fmt(v.depth)+' ft TVD',133,357,col(f,'depth'),14,'center',600);
 const gx=300,gy=111,gw=340,gh=225;const maxP=9000,maxD=10000;
 for(let i=0;i<=4;i++){const yy=gy+gh*i/4,xx=gx+gw*i/4;line(c,gx,yy,gx+gw,yy,C.line);line(c,xx,gy,xx,gy+gh,C.line);text(c,fmt(maxD*i/4,0),gx-12,yy,C.muted,12,'right');text(c,fmt(maxP*i/4,0),xx,gy+gh+18,C.muted,12,'center');}
 const ex=gx+gw*r.value/maxP,ey=gy+gh*v.depth/maxD;line(c,gx,gy,ex,ey,col(f,'mw'),3);dot(c,ex,ey,5,C.amber,C.bg);
 text(c,'Depth (ft)',gx,94,col(f,'depth'),12);text(c,'Pressure contribution (psi)',gx+gw/2,379,C.muted,12,'center');
 text(c,'Endpoint: '+fmt(r.value)+' psi',gx+gw,90,C.amber,15,'right',700);
}
function annulus(c,v,r,f,t){
 base(c,'Concentric annulus · section and side view','Bulk motion and geometry only — not cuttings transport or hole-cleaning analysis.');
 const cx=207,cy=225,R=101,rr=R*v.pipe/v.hole;dot(c,cx,cy,R,'#255f6d',col(f,'hole'));dot(c,cx,cy,rr,'#9aa8b0',col(f,'pipe'));dot(c,cx,cy,rr*.6,'#263c4f','#60727f');
 for(let i=0;i<12;i++){const a=i*Math.PI/6,m=(R+rr)/2;dot(c,cx+m*Math.cos(a),cy+m*Math.sin(a),Math.min(4,(R-rr)*.21),C.teal);}
 text(c,'Cross section',cx,90,C.text,15,'center',600);text(c,'D = '+fmt(v.hole)+' in',cx,112,col(f,'hole'),13,'center');line(c,cx-rr,cy,cx+rr,cy,col(f,'pipe'),2);text(c,'d = '+fmt(v.pipe)+' in',cx,340,col(f,'pipe'),13,'center');
 const x=480,y=112,w=137,h=213,gap=w*(1-v.pipe/v.hole)/2;box(c,x,y,w,h,'#255467',col(f,'hole'),4);box(c,x+gap,y,w-2*gap,h,'#9aa5ad',col(f,'pipe'),2);
 if(r.value>0){const speed=clamp(Math.log10(1+r.value)*.22,.03,.85);for(const xx of [x+gap/2,x+w-gap/2])for(let j=0;j<4;j++){const yy=y+h-12-((t*speed*65+j*h/4)%(h-22));arrow(c,xx,yy+8,xx,yy-8,col(f,'q'),2);}}
 text(c,'Side view',x+w/2,90,C.text,15,'center',600);text(c,fmt(r.value)+' ft/min',x+w/2,346,C.amber,17,'center',700);
 pill(c,32,367,310,'Q = '+fmt(v.q)+' US gpm',f==='q');pill(c,354,367,334,'Open area = '+fmt(r.details[0][0])+' in²',f==='hole'||f==='pipe');
}
function mixture(c,v,r,f){
 base(c,'Produced-liquid composition','Proportional partition of oil and water volumes — not a separator model.');
 const total=v.oil+v.water,oil=v.oil/total,water=v.water/total,x=220,y=107,w=280,h=166;
 box(c,x,y,w,h,C.panel,C.line,12);c.save();c.beginPath();c.roundRect(x+4,y+4,w-8,h-8,9);c.clip();const ih=h-8,wy=y+4+ih*oil;
 if(oil>0)box(c,x+4,y+4,w-8,ih*oil,'#d0ab65');if(water>0)box(c,x+4,wy,w-8,ih*water,'#5c9ed9');if(oil>.15)text(c,'OIL '+fmt(oil*100)+'%',360,y+4+ih*oil/2,C.dark,18,'center',700);if(water>.15)text(c,'WATER '+fmt(water*100)+'%',360,wy+ih*water/2,C.dark,18,'center',700);c.restore();
 text(c,'Oil rate',47,121,C.amber,13);text(c,fmt(v.oil)+' bbl/d',47,143,col(f,'oil'),16,'left',700);if(v.oil)arrow(c,48,167,210,167,col(f,'oil'),3);
 text(c,'Water rate',674,196,C.blue,13,'right');text(c,fmt(v.water)+' bbl/d',674,218,col(f,'water'),16,'right',700);if(v.water)arrow(c,510,239,674,239,col(f,'water'),3);
 text(c,'Total liquid: '+fmt(total)+' bbl/day',360,303,C.text,16,'center',600);bar(c,44,330,632,26,[[oil,C.amber],[water,C.blue]]);text(c,'Oil '+fmt(oil*100)+'%',44,379,C.amber,14,'left',600);text(c,'Water cut '+fmt(r.value)+'%',676,379,C.blue,14,'right',600);
}
export function drawLab(c,id,v,r,focus='',time=0){if(!r){base(c,'Check example inputs','The visual is paused until valid values are supplied.');text(c,'No calculated result',360,210,C.muted,22,'center',600);return;}if(id==='darcy')darcy(c,v,r,focus,time);else if(id==='volumetrics')volumes(c,v,r,focus);else if(id==='hydrostatic')hydro(c,v,r,focus);else if(id==='annular')annulus(c,v,r,focus,time);else mixture(c,v,r,focus);}
