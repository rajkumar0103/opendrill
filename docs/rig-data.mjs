// Educational equipment catalogue for the 3D virtual rig. Original, generic descriptions only.
// pos is the label anchor in scene units; stage is the construction step at which the item appears.
export const zones=[
 {id:'hoisting',name:'Hoisting system',blurb:'Raises and lowers the drill string and casing.'},
 {id:'rotating',name:'Rotating system',blurb:'Turns the drill string and bit.'},
 {id:'circulation',name:'Circulating system',blurb:'Pumps, conditions and returns drilling fluid.'},
 {id:'control',name:'Well control',blurb:'Contains wellbore pressure and shuts in the well.'},
 {id:'power',name:'Power system',blurb:'Generates and distributes rig power.'},
 {id:'well',name:'Well construction',blurb:'The casing, cement and open hole below ground.'},
 {id:'bha',name:'Bottom hole assembly',blurb:'The tools at the bottom of the drill string.'}
];
const item=(id,zone,name,stage,pos,chapter,calc,summary,...facts)=>({id,zone,name,stage,pos,chapter:'chapter-'+chapter,calc,summary,facts});
export const equipment=[
 item('derrick','hoisting','Derrick / mast',2,[-2.6,30,1.5],4,null,'The steel lattice tower that carries the crown block, travelling block and the weight of the string.','Rated by maximum hook load and wind load.','Racked pipe leans against the fingerboard near the monkey board.'),
 item('crown','hoisting','Crown block',2,[0,47.6,0],4,null,'Fixed sheaves at the top of the mast over which the drilling line is strung.','Works with the travelling block to multiply the drawworks pull.'),
 item('travelling','hoisting','Travelling block and hook',2,[0,29,1],4,null,'The moving sheave block that carries the top drive and the string.','Hook load includes string weight in mud plus block and top drive.'),
 item('drawworks','hoisting','Drawworks',2,[-4.6,9.6,-3],4,null,'The winch whose drum spools the drilling line to raise and lower the block.','Brakes must hold the full hook load.','Auxiliary brakes absorb energy while lowering heavy strings.'),
 item('topdrive','rotating','Top drive',2,[0,21,1],4,null,'A motor that hangs from the travelling block, turns the string and lets mud be pumped at the same time.','Drills with stands instead of single joints.'),
 item('rotary','rotating','Rotary table and drill floor',2,[1.6,7.4,2.2],4,null,'The working floor where connections are made. Slips here hold the string.','Tongs or an iron roughneck apply make-up torque.'),
 item('pipe','rotating','Drill pipe stands (racked)',2,[3.6,22,-2.6],7,'Drill pipe capacity','Drill pipe stood back in the mast, three joints to a stand.','Racked stands save connections on trips.'),
 item('racks','rotating','Catwalk and pipe racks',2,[0,2.4,17],7,null,'Tubulars are stored flat on racks and pulled up to the floor along the catwalk and V-door.','Each joint is measured and recorded in the pipe tally.'),
 item('pumps','circulation','Mud pumps',2,[14,3.6,-9],13,'Triplex pump output','Large piston pumps that send mud down the string and back up the annulus.','Output depends on liner size, stroke length, speed and efficiency.'),
 item('standpipe','circulation','Standpipe and rotary hose',2,[5.6,19,-2],10,null,'The high-pressure pipe up the mast and the flexible hose that feed mud to the top drive.','Standpipe pressure is read here.'),
 item('tanks','circulation','Mud tanks',2,[19,4.2,3],10,null,'Steel pits that hold and mix the drilling mud. Agitators keep solids in suspension.','Pit volume changes are an early sign of a kick or losses.'),
 item('shakers','circulation','Shale shakers',2,[11,6.2,2.2],10,null,'Vibrating screens that remove rock cuttings from mud returning from the well.','Cuttings seen here show how well the hole is being cleaned.'),
 item('degasser','circulation','Degasser',2,[24,8.4,0],10,null,'A vessel that removes gas from returning mud before it is pumped again.','Gas-cut mud is lighter and lowers hydrostatic pressure.'),
 item('generators','power','Power generation',2,[-20,5.2,-6],4,null,'Engine-generator sets and control house that power the rig.','Load changes strongly between drilling and tripping.'),
 item('wellhead','control','Wellhead',3,[0.9,0.5,0.9],17,null,'The steel fitting at surface that hangs and seals each casing string.','The blowout preventer bolts on top of it.'),
 item('bop','control','Blowout preventer stack',4,[1.6,3.8,0.6],19,null,'Annular preventer and ram preventers that can close the well.','Pipe rams close around pipe; blind or shear rams close the bore.','Function and pressure tests follow operator and regulator requirements.'),
 item('choke','control','Choke and kill manifold',4,[-9,2.8,7],19,null,'Valves and chokes used to circulate a kick out under controlled back-pressure.','Connected to the BOP by the choke and kill lines.'),
 item('conductor','well','Conductor casing',1,[-1.9,-3.5,0],17,'Annular volume','The first and widest pipe. It holds loose surface soil and guides the next bit.','Often driven or cemented before the rig arrives.'),
 item('surfacecsg','well','Surface casing',3,[-1.55,-10.5,0],17,'Annular volume','Protects shallow water zones and supports the wellhead and BOP.','Usually cemented back to surface.'),
 item('intermediate','well','Intermediate casing',5,[-1.2,-20,0],17,'Annular volume','Isolates weak or troublesome formations before drilling deeper.','Its shoe is leak-off tested before drilling ahead.'),
 item('production','well','Production casing',6,[-0.85,-29,0],17,'Buoyed string weight','Run across to the top of the reservoir section to isolate everything above.','Designed for burst, collapse and tension.'),
 item('cement','well','Cement sheath',3,[1.7,-12,0],18,'Annular volume','Cement fills the space between casing and rock, supporting the pipe and sealing zones.','Top of cement is checked against the programme.'),
 item('openhole','well','Open hole',6,[0.62,-35.5,0],11,'Hydrostatic pressure','The newest part of the well, not yet cased. Mud pressure holds back formation fluids.','Mud weight must stay between pore and fracture pressure.'),
 item('drillstring','rotating','Drill string in the well',6,[0.15,-18,0],7,'Drill pipe capacity','Joints of pipe from the top drive to the bottom hole assembly. Mud flows down inside and back up outside.','Tool joints are the thicker ends where joints connect.'),
 item('jar','bha','Drilling jar',6,[0.35,-35,0],23,null,'Delivers a hammer blow up or down to free stuck pipe.','Its position in the BHA is chosen before the run.'),
 item('collars','bha','Drill collars',6,[0.4,-37.4,0],8,'Buoyed string weight','Thick, heavy pipes that put weight on the bit.','Spiral grooves lower the risk of differential sticking.'),
 item('stabilizer','bha','Stabilizer',6,[0.6,-40.6,0],8,null,'Spiral blades that centre the BHA and help control hole angle.','Blade diameter is close to the hole size.'),
 item('bit','bha','Drill bit',6,[0.55,-43.4,0],9,'Total nozzle flow area','A PDC bit with cutters that shear the rock. Nozzles jet mud to clean it.','Weight, rotation and hydraulics all affect how fast it drills.')
];
export const stages=[
 {name:'1. Site and conductor',text:'The site is levelled and the wide conductor pipe is set to hold back loose soil.'},
 {name:'2. Rig up',text:'The rig arrives: substructure, mast, hoisting gear, pumps, tanks and power are assembled.'},
 {name:'3. Surface hole',text:'The first hole is drilled, surface casing is run and cemented, and the wellhead is fitted.'},
 {name:'4. Install BOP',text:'The blowout preventer and choke manifold are installed and tested before drilling deeper.'},
 {name:'5. Intermediate section',text:'A deeper hole is drilled and intermediate casing is cemented to isolate problem zones.'},
 {name:'6. Drill to the reservoir',text:'Production casing is set, then the reservoir section is drilled with the BHA on the drill string.'}
];
export const byId=id=>equipment.find(e=>e.id===id);
export function validateCatalogue(items=equipment,list=zones){
 const ids=new Set(),zoneIds=new Set(list.map(z=>z.id)),problems=[];
 for(const e of items){
  if(ids.has(e.id))problems.push('duplicate id '+e.id);ids.add(e.id);
  if(!zoneIds.has(e.zone))problems.push(e.id+': unknown zone');
  if(!/^chapter-\d+$/.test(e.chapter))problems.push(e.id+': bad chapter link');
  if(!(Array.isArray(e.pos)&&e.pos.length===3&&e.pos.every(Number.isFinite)))problems.push(e.id+': bad position');
  if(!e.summary||!e.facts?.length||(e.calc!==null&&!e.calc))problems.push(e.id+': missing text');
 }
 return problems;
}
