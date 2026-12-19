// Weight on bit (WOB) from a bottom-hole assembly, worked section by section.
// Educational model: straight hole, uniform sections, equal fluid density inside and outside the steel,
// axial component only (no drag, no buckling, no dynamic loads). It is not a drilling recommendation.

export const STEEL_PPG=65.5;          // matches the drill-string worksheet on the calculators page
export const STEEL_LBF_PER_IN2_FT=2.67; // pi/4 x 489.5 lb/ft3 / 144 in2/ft3, in lbf/ft per square inch of steel

export const kinds={
 bit:'Bit and bit sub',motor:'Motor or rotary steerable',mwd:'MWD / LWD',nm:'Non-magnetic collar',stab:'Stabiliser',
 collar:'Drill collar',jar:'Drilling jar',hwdp:'Heavy-weight drill pipe',pipe:'Drill pipe'
};
// Sections that normally carry compression. HWDP and pipe are listed but not counted unless the user ticks them.
export const carriesCompression=kind=>!['hwdp','pipe'].includes(kind);

export const buoyancyFactor=mud=>{
 if(!Number.isFinite(mud)||mud<=0||mud>=STEEL_PPG)throw Error('Enter a mud density above 0 and below '+STEEL_PPG+' ppg.');
 return 1-mud/STEEL_PPG;
};
export const steelWeight=(od,id)=>Math.round(STEEL_LBF_PER_IN2_FT*(od*od-id*id)*10)/10;

const R=(kind,name,n,len,od,id,w)=>({kind,name,n,len,od,id,w:w??steelWeight(od,id),bha:carriesCompression(kind)});
// One teaching BHA per hole size in the equipment packages page (same ids as packages-data.mjs).
// Collar, jar and HWDP sizes follow the package for that hole; counts are illustrative, tuned so each
// example reaches its illustrative target with the neutral point inside the collars.
const build=({collar,mwd,motor,hwdp,pipe,nm=null,counts})=>{
 const [cOD,cID]=collar;
 const rows=[
  R('bit','Bit and bit sub',1,3,cOD,Math.min(cID,3)),
  R('motor','Motor or rotary steerable',counts.motor,30,motor[0],motor[1]),
  R('mwd','MWD / LWD',counts.mwd,30,mwd[0],mwd[1]),
  R('nm','Non-magnetic collar',counts.nm,30,cOD,cID),
  R('stab','Near-bit and string stabilisers',counts.stab,5,cOD,cID),
  R('collar','Drill collars below the jar',counts.low,30,cOD,cID),
  R('jar','Drilling jar',counts.jar,32,cOD,cID),
  R('collar','Drill collars above the jar',counts.high,30,cOD,cID),
  R('hwdp','Heavy-weight drill pipe',counts.hwdp,30,hwdp.od,hwdp.id,hwdp.w),
  R('pipe','Drill pipe (first joints only)',counts.pipe,30,pipe.od,pipe.id,pipe.w)
 ];
 return rows;
};
const HW5={od:5,id:3,w:49.3},DP5={od:5,id:4.276,w:20.9};
const HW35={od:3.5,id:2.0625,w:25.3},DP35={od:3.5,id:2.764,w:14.5};

export const bhaPackages=[
 {id:'36',hole:'36"',stage:'Conductor / spud',target:15000,mud:9,
  rows:build({collar:[9.5,3],mwd:[9.5,3],motor:[9.5,3],hwdp:HW5,pipe:DP5,counts:{motor:0,mwd:0,nm:0,stab:2,low:2,jar:0,high:1,hwdp:10,pipe:10}})},
 {id:'26',hole:'26"',stage:'Top hole',target:30000,mud:9.5,
  rows:build({collar:[9.5,3],mwd:[9.5,3],motor:[9.5,3],hwdp:HW5,pipe:DP5,counts:{motor:0,mwd:0,nm:0,stab:2,low:6,jar:1,high:3,hwdp:15,pipe:10}})},
 {id:'17-5',hole:'17-1/2"',stage:'Surface / intermediate',target:40000,mud:10,
  rows:build({collar:[9.5,3],mwd:[9.5,3],motor:[9.625,3],hwdp:HW5,pipe:DP5,counts:{motor:0,mwd:1,nm:0,stab:3,low:7,jar:1,high:4,hwdp:15,pipe:10}})},
 {id:'12-25',hole:'12-1/4"',stage:'Intermediate',target:35000,mud:10.5,
  rows:build({collar:[8,2.8125],mwd:[8,2.8125],motor:[8,2.8125],hwdp:HW5,pipe:DP5,counts:{motor:0,mwd:1,nm:1,stab:3,low:9,jar:1,high:4,hwdp:15,pipe:10}})},
 {id:'8-5',hole:'8-1/2"',stage:'Production / reservoir',target:25000,mud:11,
  rows:build({collar:[6.5,2.8125],mwd:[6.75,2.8125],motor:[6.75,2.8125],hwdp:HW5,pipe:DP5,counts:{motor:0,mwd:1,nm:1,stab:3,low:11,jar:1,high:5,hwdp:15,pipe:10}})},
 {id:'6',hole:'6"',stage:'Slim reservoir section',target:10000,mud:10,
  rows:build({collar:[4.75,2.25],mwd:[4.75,2.25],motor:[4.75,2.25],hwdp:HW35,pipe:DP35,counts:{motor:0,mwd:1,nm:1,stab:3,low:8,jar:1,high:4,hwdp:15,pipe:10}})}
];

const num=(v,label)=>{if(!Number.isFinite(v))throw Error(label+' must be a number.');return v};

export function analyse({mud,inclination=0,target,factor=0.85,sections}){
 const bf=buoyancyFactor(mud);
 num(inclination,'Inclination');num(target,'Target WOB');num(factor,'Design factor');
 if(inclination<0||inclination>=90)throw Error('Use an inclination from 0° up to, but not including, 90°.');
 if(target<=0)throw Error('Enter a target WOB above zero.');
 if(factor<0.3||factor>1)throw Error('Use a design factor from 0.30 to 1.00. Typical practice keeps the neutral point inside the collars with a margin, which is about 0.85.');
 const cos=Math.cos(inclination*Math.PI/180);
 const rows=[];let cumL=0,cumAir=0,cumBuoyed=0,cumAxial=0,bhaAxial=0,bhaAir=0,bhaLen=0,jarAt=null,jarRow=null,belowJarBha=0;
 sections.forEach((s,i)=>{
  const tag='Section '+(i+1)+(s.name?' ('+s.name+')':'')+': ';
  const {n,len,w,od,id}=s;
  if(![n,len,w,od,id].every(Number.isFinite))throw Error(tag+'complete every number.');
  if(!Number.isSafeInteger(n)||n<0)throw Error(tag+'the count must be a whole number, 0 or more. Use 0 to leave the section out.');
  if(n===0)return;
  if(len<=0||w<=0||od<=0||id<0||id>=od)throw Error(tag+'use positive length, weight and OD, with ID smaller than OD.');
  const L=n*len,air=L*w,buoyed=air*bf,axial=buoyed*cos;
  const row={index:i,name:s.name||kinds[s.kind]||'Section',kind:s.kind,bha:!!s.bha,n,len,w,od,id,L,air,buoyed,axial,from:cumL,to:cumL+L,
   cumAxialBefore:cumAxial,cumAxial:cumAxial+axial,capacity:factor*(s.bha?bhaAxial+axial:bhaAxial)};
  if(s.bha){bhaAxial+=axial;bhaAir+=air;bhaLen+=L}
  cumL+=L;cumAir+=air;cumBuoyed+=buoyed;cumAxial+=axial;
  row.cumAir=cumAir;row.cumBuoyed=cumBuoyed;row.capacity=factor*bhaAxial;
  if(s.kind==='jar'&&jarAt===null){jarAt=rows.length;jarRow=row;belowJarBha=bhaAxial-(s.bha?axial:0)}
  rows.push(row);
 });
 if(!rows.length)throw Error('Add at least one section with a count of 1 or more.');
 if(!bhaAxial)throw Error('Tick "Carries compression" on at least one section, such as the drill collars.');
 // Neutral point: where the weight below equals the WOB (no margin) and where it would sit with the design factor.
 const locate=(load)=>{
  for(const r of rows){
   if(r.cumAxial>=load){
    const perFt=r.axial/r.L,at=r.from+(load-r.cumAxialBefore)/perFt;
    return {at,row:r,inBha:r.bha};
   }
  }
  return null;
 };
 const required=target/factor,np=locate(target),designNp=locate(required);
 // With a jar in the string, only the weight below it may be counted: the jar should stay in tension.
 const governing=jarAt===null?bhaAxial:belowJarBha;
 const maxWob=factor*governing,margin=governing-required;
 const collar=sections.find(s=>s.kind==='collar'&&s.n>0)||sections.find(s=>s.bha&&s.n>0);
 const perJoint=collar.len*collar.w*bf*cos;
 const jar=jarAt===null?null:{below:belowJarBha,capacity:factor*belowJarBha,from:jarRow.from,ok:factor*belowJarBha>=target,npBelow:!!np&&np.at<=jarRow.from};
 return {bf,cos,rows,total:{L:cumL,air:cumAir,buoyed:cumBuoyed,axial:cumAxial},bha:{axial:bhaAxial,air:bhaAir,L:bhaLen},
  maxWob,required,margin,ok:margin>=0,np,designNp,jar,governing,
  joint:{name:collar.name||'collar',axial:perJoint,add:margin<0?Math.ceil(-margin/perJoint):0,spare:margin>0?Math.floor(margin/perJoint):0},
  target,factor,mud,inclination};
}
