// Educational equipment packages: what a complete, generic tool list for an operation looks like.
// Sizes are typical industry-standard values (API / IADC conventions) written in original words.
// They are illustrative checklists, NOT a well programme, equipment selection or compatibility check.
// No supplier, rental-company or customer inventory is represented.

export const disclaimer='Educational checklist of typical industry sizes. It is not a well programme, equipment selection, strength or compatibility check. Confirm every size, connection, rating and quantity against the approved programme, the operator and regulator requirements, API/ISO standards and the supplier data sheets before ordering or running anything.';

export const standards=[
 'API Spec 7-1 (rotary drill stem elements)','API RP 7G (drill stem design and operating limits)','API Spec 5DP (drill pipe)',
 'API Spec 5CT (casing and tubing)','API RP 5C1 (care and use of casing and tubing)','API Spec 7K (drilling and well servicing equipment)',
 'API Spec 16A (drill-through equipment)','API Std 53 (BOP equipment systems)','API RP 64 (diverter systems)','NORSOK D-010 (well integrity, incl. abandonment barriers)'
];

export const categories=[
 {id:'drilling',name:'Hole-section packages',blurb:'Everything run to drill one hole size, from bit to rig floor.'},
 {id:'casing',name:'Tubular running',blurb:'Casing, liner and tubing running equipment by pipe size.'},
 {id:'control',name:'Well control',blurb:'Surface pressure-control equipment by section.'},
 {id:'remedial',name:'Fishing and abandonment',blurb:'Contingency and end-of-life operations.'}
];

export const chapterTitles={4:'Rig types, systems and crew',7:'Drillstring, tubulars and connections',8:'BHA components and tool selection principles',9:'Drill bits, rock cutting and performance',
 10:'Drilling fluids and circulation systems',13:'Flow area, velocity, volumes and pump output',14:'Hydraulics, bit nozzles and pressure losses',16:'Directional drilling and survey geometry',
 17:'Casing, liners and well architecture',18:'Cementing and zonal isolation',19:'Well control and barrier awareness',21:'Torque, drag, buoyancy and drillstring mechanics',
 23:'Stuck pipe, fishing and recovery concepts',30:'Completion, testing, intervention and abandonment'};

const item=(name,size,spec,qty,note='',optional=false)=>({item:name,size,spec,qty,note,optional});

// ---- Hole sections --------------------------------------------------------------------------
// One parameter row per section; the builder below turns it into a complete package so the five
// sections stay consistent (bit pin, collar connection, crossover and handling sizes all derive from it).
export const sections=[
 {id:'36',hole:'36"',holeNum:36,stage:'Conductor / spud',casing:'30" conductor casing',casingOD:'30"',casingWeights:'wall thickness per conductor design',pilot:'26" or 17-1/2" pilot hole',
  bitType:'Milled-tooth tricone, or a hole opener over a smaller pilot bit',bitConn:null,stab:'35-7/8"',
  motor:'Not normally run (vertical spud)',rss:'Not normally run',mwd:'Single-shot or basic MWD for verticality',dc:'9-1/2"',dcConn:'7-5/8" Reg',dcAlt:'11", 8-5/8" Reg (heavier weight on bit)',
  jar:'9-1/2"',hwdp:'5" NC50',dpOD:'5"',dpMain:'5" 19.5 ppf S-135, NC50',dpAlt:'5-1/2" 21.9 ppf S-135, 5-1/2" FH',dpConn:'NC50',tj:'6-5/8"',
  junk:'Check fish OD and minimum clearance',fishJar:'9-1/2"',
  bop:'Confirm equipment and barriers against the approved conductor design',bopShort:'Site-specific design',
  bopNote:'Review the shallow-gas assessment and clear bore. Hole size alone cannot determine the barrier configuration.',lessons:[7,8,9,17],
  calcs:['Annular velocity','Annular volume','Triplex pump flow']},
 {id:'26',hole:'26"',holeNum:26,stage:'Top hole',casing:'20" casing',casingOD:'20"',casingWeights:'94 to 133 ppf',pilot:'12-1/4" or 17-1/2" pilot hole',
  bitType:'Milled-tooth or TCI tricone; PDC where the formation allows',bitConn:'7-5/8" API Reg',stab:'25-7/8"',
  motor:'9-5/8" to 11-1/4"',rss:'9-1/2" and above',mwd:'9-1/2"',dc:'9-1/2"',dcConn:'7-5/8" Reg',dcAlt:'11" OD, 8-5/8" Reg (heavier weight on bit)',
  jar:'9-1/2"',hwdp:'5" NC50',dpOD:'5"',dpMain:'5" 19.5 ppf S-135, NC50',dpAlt:'5-1/2" 21.9 ppf S-135, 5-1/2" FH',dpConn:'NC50',tj:'6-5/8"',
  junk:'26"',fishJar:'9-1/2"',
  bop:'Example diverter: 29-1/2" at 500 psi',bopShort:'29-1/2" 500 psi diverter',
  bopNote:'A full-size 26" bit cannot pass through a 21-1/4" bore. Verify minimum clear bore along the entire assembly against the largest tool OD and the approved programme.',lessons:[7,8,9,17],
  calcs:['Annular velocity','Annular volume','Triplex pump flow']},
 {id:'17-5',hole:'17-1/2"',holeNum:17.5,stage:'Surface / intermediate',casing:'13-3/8" casing',casingOD:'13-3/8"',casingWeights:'54.5 to 72 ppf',pilot:'12-1/4" pilot hole',
  bitType:'Milled-tooth, TCI tricone or PDC',bitConn:'7-5/8" API Reg',stab:'17-3/8"',
  motor:'9-5/8" (11-1/4" for larger bores)',rss:'9-1/2"',mwd:'9-1/2" (8" in some strings)',dc:'9-1/2"',dcConn:'7-5/8" Reg',dcAlt:'8", 6-5/8" Reg (lighter BHA)',
  jar:'9-1/2" (8" alternative)',hwdp:'5" NC50',dpOD:'5"',dpMain:'5" 19.5 ppf S-135, NC50',dpAlt:'5-1/2" 21.9 ppf S-135, 5-1/2" FH',dpConn:'NC50',tj:'6-5/8"',
  junk:'17-1/2"',fishJar:'9-1/2" or 8"',
  bop:'21-1/4" at 2,000 psi (or 20-3/4" at 3,000 psi) annular with pipe and blind rams, on the 20" casing head',bopShort:'21-1/4" 2,000 psi or 20-3/4" 3,000 psi',
  bopNote:'Land configuration; subsea stacks use a different bore and rating.',lessons:[7,8,9,14,17],
  calcs:['Annular velocity','Annular volume','Hydraulic horsepower']},
 {id:'12-25',hole:'12-1/4"',holeNum:12.25,stage:'Intermediate',casing:'9-5/8" casing',casingOD:'9-5/8"',casingWeights:'40 to 53.5 ppf',pilot:'8-1/2" pilot hole',
  bitType:'PDC or TCI tricone',bitConn:'6-5/8" API Reg',stab:'12-1/8"',
  motor:'9-5/8" (8" for lower flow rates)',rss:'9-1/2"',mwd:'8" (9-1/2" for larger tools)',dc:'8"',dcConn:'6-5/8" Reg',dcAlt:'9-1/2", 7-5/8" Reg (heavier weight on bit)',
  jar:'8"',hwdp:'5" NC50 (or 5-1/2" FH)',dpOD:'5"',dpMain:'5" 19.5 ppf S-135, NC50',dpAlt:'5-1/2" 21.9 ppf S-135, 5-1/2" FH',dpConn:'NC50',tj:'6-5/8"',
  junk:'12-1/4"',fishJar:'8"',
  bop:'13-5/8" at 5,000 or 10,000 psi: annular, two pipe rams, blind/shear rams and a drilling spool',bopShort:'13-5/8" 5,000 or 10,000 psi',
  bopNote:'Rating is set by expected surface pressure in the programme, not by the hole size.',lessons:[7,8,9,14,17,19],
  calcs:['Annular velocity','Annular volume','Triplex pump flow','Hydraulic horsepower','Equivalent circulating density']},
 {id:'8-5',hole:'8-1/2"',holeNum:8.5,stage:'Production / reservoir',casing:'7" casing',casingOD:'7"',casingWeights:'23 to 32 ppf',pilot:'6" pilot hole',
  bitType:'PDC (usual) or TCI tricone',bitConn:'4-1/2" API Reg',stab:'8-3/8"',
  motor:'6-3/4"',rss:'6-3/4"',mwd:'6-3/4"',dc:'6-1/2"',dcConn:'NC50',dcAlt:'6-3/4", NC50',
  jar:'6-1/2"',hwdp:'5" NC50',dpOD:'5"',dpMain:'5" 19.5 ppf S-135, NC50',dpAlt:'4-1/2" 16.6 ppf S-135, NC46',dpConn:'NC50',tj:'6-5/8"',
  junk:'8-1/2"',fishJar:'6-1/2"',
  bop:'13-5/8" or 11" at 10,000 psi: annular, pipe rams, blind/shear rams and a drilling spool',bopShort:'13-5/8" or 11" 10,000 psi',
  bopNote:'Match the bore to the casing head or tubing head in the wellhead design.',lessons:[7,8,9,14,17,18],
  calcs:['Annular velocity','Annular volume','Triplex pump flow','Hydraulic horsepower','Buoyed string weight']},
 {id:'6',hole:'6"',holeNum:6,stage:'Slim reservoir section',casing:'4-1/2" liner',casingOD:'4-1/2"',casingWeights:'11.6 to 13.5 ppf',tubing:'3-1/2" or 2-7/8" tubing',pilot:'',
  bitType:'PDC (usual) or TCI tricone; 6-1/8" is also common',bitConn:'3-1/2" API Reg',stab:'5-7/8"',
  motor:'4-3/4"',rss:'4-3/4"',mwd:'4-3/4"',dc:'4-3/4"',dcConn:'NC38',dcAlt:'4-3/4" spiral, NC38 (shorter, lighter string)',
  jar:'4-3/4"',hwdp:'3-1/2" NC38',dpOD:'3-1/2"',dpMain:'3-1/2" 13.3 ppf S-135, NC38',dpAlt:'4" 14 ppf S-135, NC40',dpConn:'NC38',tj:'4-3/4"',
  junk:'6"',fishJar:'4-3/4"',
  bop:'11" at 10,000 psi, or 7-1/16" at 10,000 or 15,000 psi',bopShort:'11" 10,000 psi or 7-1/16" 10,000/15,000 psi',
  bopNote:'Slim holes leave little annular clearance; check surge, swab and kick-tolerance limits in the programme.',lessons:[7,8,9,14,17,18],
  calcs:['Annular velocity','Annular volume','Drill pipe capacity']}
];

function drillingPackage(p){
 const xo=p.dcConn===p.dpConn?'None needed: '+p.dpConn+' throughout':p.dcConn+' box x '+p.dpConn+' pin';
 const groups=[
  {id:'bit',name:'Bit and hole opening',items:[
   item('Drill bit',p.hole,p.id==='36'?p.bitType+'; connection per supplier drawing':p.bitType+'; '+p.bitConn+' pin','1 per run','Type, IADC code and nozzles follow the bit programme.'),
   item('Bit sub with float valve recess',p.dc+' OD',p.id==='36'?'Verify both connections against the assembly drawing':p.bitConn.replace('API ','')+' box x '+p.dcConn+' box','1','Carries the float valve when one is run.'),
   ...(p.pilot?[item('Hole opener',p.hole,'Concentric or eccentric; opens a '+p.pilot,'1','Only when the section is drilled as pilot hole then opened.',true)]:[]),
   item('Roller reamer / stabilising reamer',p.hole,'3-point, run instead of a string stabiliser in abrasive or tight hole','1 to 2','Optional.',true)
  ]},
  {id:'dir',name:'Directional and measurement tools',items:[
   item('Positive displacement motor (PDM)',p.motor,'Adjustable bent housing; stabilised or slick sleeve to suit the hole','1','Directional or high-RPM runs.',true),
   item('Rotary steerable system (RSS)',p.rss,'Push-the-bit or point-the-bit, with its own stabilised collar','1','Alternative to the motor for steerable runs.',true),
   item('MWD / LWD',p.mwd,'Directional sensors and gamma; add formation-evaluation modules as the programme requires','1 string','Service-company tool.'),
   item('Non-magnetic drill collar',p.dc,'Same connections as the collars; length set by survey azimuth and latitude','1 to 2','Isolates the survey sensor from steel.')
  ]},
  {id:'bha',name:'Collars, stabilisation and jarring',items:[
   item('String stabilisers',p.stab,'Integral 3-blade, hardfaced; about 1/8" under the bit size','2 to 3','Positions come from the BHA design.'),
   item('Drill collars',p.dc,p.dcConn+'; spiral or slick with slip and elevator recesses','As designed','Count follows weight on bit and buckling checks.'),
   item('Alternative collars',p.dcAlt,'Use when a heavier or lighter BHA is designed','As designed','Optional.',true),
   item('Drilling jar',p.jar,'Hydraulic-mechanical; same connection as the collars','1','Placement comes from BHA analysis.'),
   item('Jar accelerator / intensifier',p.jar,'Run above the jar with collars between','1','Optional.',true),
   item('Crossover subs',p.dc+' to '+p.dpOD,xo,p.dcConn===p.dpConn?'0':'2 plus a spare','For the listed collar and pipe only. Recheck connections for any substitutions.'),
   item('Heavy-weight drill pipe (HWDP)',p.hwdp,'Same connection as the drill pipe','As designed (typically 15 to 30 joints)','Transition between collars and drill pipe.')
  ]},
  {id:'string',name:'Drill string',items:[
   item('Drill pipe',p.dpMain,'Range 2, IEU; tool joint OD '+p.tj,'To TD plus margin','Primary string.'),
   item('Alternative drill pipe',p.dpAlt,'Use for a heavier or longer string, or hydraulics','To TD plus margin','Optional.',true),
   item('Pup joints','5, 10 and 15 ft','Same grade and connection as the string','2 to 4 sets','Used to space out at the rotary table.'),
   item('Saver sub / top drive sub',p.dpConn,'Matches the top drive quill and the pipe','1 plus a spare','Protects the quill thread.')
  ]},
  {id:'handling',name:'Rig handling tools',items:[
   item('Drill pipe elevators',p.dpOD,'18-degree taper or square shoulder to suit the tool joint; rated above maximum hook load','1 plus a spare','Rating is checked against the programme hook load.'),
   item('Collar elevator or lift subs',p.dc,'Lift nubbin or collar recess to suit '+p.dcConn,'1 set','For picking up BHA components.'),
   item('Rotary slips, drill pipe',p.dpOD,'API rotary slips with inserts for the pipe OD','1 plus a spare',''),
   item('Rotary slips and safety clamp, collars',p.dc,'Collar slips plus a safety clamp above them','1 plus a spare','Slips alone can let a collar slide through.'),
   item('Tongs or iron roughneck dies',p.dpOD+' pipe ('+p.tj+' tool joint) and '+p.dc+' collars','Dies and jaws cut for each OD; backup tong for collars','1 set',''),
   item('Make-up torque chart and thread compound','Per connection','API modified compound; torque from the connection data sheet','1','Use the compound the connection data sheet specifies.')
  ]},
  {id:'pc',name:'Pressure control and safety valves',items:[
   item('BOP or diverter stack',p.bopShort,p.bop,p.id==='36'?'Per design':'1 stack',p.bopNote),
   item('Full-opening safety valve (FOSV) and inside BOP',p.dpConn+' (and '+p.dcConn+' for collars)','Open-position valve kept on the rig floor with crossovers to every connection in the string','1 of each plus crossovers','Must be reachable and fit the pipe in the hole.'),
   ...(p.id==='36'?[]:[item('Wear bushing and running tool','To suit the wellhead','Protects the casing head profile during drilling','1','Retrieval is part of the section plan.'),
   item('Test plug and BOP test equipment','To suit the wellhead','Pressure test the stack before drilling out','1 set','Test pressures come from the programme.')])
  ]},
  {id:'contingency',name:'Fishing and contingency (see the Fishing package)',items:[
   item('Junk basket / magnet',p.junk,'Reverse-circulating junk basket and fishing magnet','1 each','On call, not run by default.',true),
   item('Fishing jar and bumper sub',p.fishJar,'Match the drilling jar OD and connection','1 set','On call, not run by default.',true),
   item('Overshot and grapples','Sized to the fish','Fish OD (tool joint '+p.tj+', collar '+p.dc+') sets the bowl and grapple','As needed','Keep catch sizes for each OD in the string.',true)
  ]},
  {id:'casing',name:'End of section: running '+p.casing,items:[
   item('Casing or liner',p.casingOD,p.casingWeights+'; see the Tubular running package for connections','To section TD','Grade, weight and thread come from the casing design.'),
   item('Float shoe and float collar',p.casingOD,'Match the casing thread and drift; shoe track length per programme','1 each','Check the float valve rating.'),
   item('Centralisers',p.casingOD+' in '+p.hole+' hole','Bow-spring or rigid; spacing from the standoff design','Per standoff design','Fewer in a slim annulus.'),
   item('Cementing head and plugs',p.casingOD,'Bottom and top plug set sized to the casing ID','1 set','Cement design is a separate package.'),
   ...(p.tubing?[item('Completion tubing',p.tubing,'Compare the maximum connection and accessory OD with the minimum drift along the completion path. Confirm required clearance.','Per completion design','Completion string, not part of the drilling run.',true)]:[])
  ]}
 ];
 return {
  id:'hole-'+p.id,category:'drilling',title:p.hole+' hole section',short:p.hole+' hole',stage:p.stage,
  summary:'Drilling a '+p.hole+' hole for '+p.casing+'. The package lists the bit, BHA, string, handling and pressure-control items, and the casing that closes the section.',
  glance:[['Hole size',p.hole],['Casing / liner',p.casing],...(p.tubing?[['Tubing candidates',p.tubing]]:[]),['Main drill pipe',p.dpMain],['Collars',p.dc+' ('+p.dcConn+')'],['Stabiliser OD',p.stab],['Surface pressure control',p.bopShort]],
  groups,lessons:p.lessons,calcs:p.calcs,link:'bha.html'
 };
}

// ---- Fishing ---------------------------------------------------------------------------------
const fishing={
 id:'fishing',category:'remedial',title:'Fishing and contingency',short:'Fishing',stage:'Any section',
 summary:'Tools kept on location or on call to recover stuck, parted or dropped items. Sizes depend on the hole and on the exact fish, so this package lists tool families and the dimensions that drive their selection.',
 glance:[['Typical fish','Drill pipe, collars, BHA, junk'],['Key sizing inputs','Hole size, fish OD, fish ID, connection'],['Overshot','OD clears the hole; bowl matches the fish'],['Junk tools','Hole-size baskets and mills']],
 groups:[
  {id:'catch',name:'Catching tools',items:[
   item('Overshot with grapples and control','Bowl for the fish OD','Spiral or basket grapple, packer or mill control, release and circulate','1 per fish OD','Dress with the grapple that fits the exact OD.'),
   item('Spear (internal catch)','Fish ID','Release spear, stop ring and nose guide','1 per fish ID','For pipe, casing or a tool with a clear bore.'),
   item('Taper tap and die collar','Fish thread','Tapered thread to cut into a box or over a pin','1 each','For parted connections with no catch surface.'),
   item('Impression block','Hole or fish size','Lead or composite to show the shape of the top of the fish','1','Run before committing to a catch tool.',true)
  ]},
  {id:'junk',name:'Junk recovery',items:[
   item('Reverse-circulating junk basket','Hole size','Circulates to carry junk into the barrel; mill shoe and catcher','1 per hole size','Sizes by section: 36", 26", 17-1/2", 12-1/4", 8-1/2", 6".'),
   item('Boot basket or fishing magnet','Hole size','Strong magnet or boot basket above the bit','1 each','Run in the BHA or on its own.'),
   item('Junk mill / flat-bottom mill','Hole size','Carbide or tungsten dressed face','1 per hole size','For metal on bottom.'),
   item('String mill / watermelon mill','Hole size','Dressed OD for restrictions and casing','1','Optional.',true)
  ]},
  {id:'jar',name:'Jarring and string',items:[
   item('Fishing jar','Match the drilling jar OD','Hydraulic or mechanical, with an accelerator or intensifier','1 set','Sizes by section: 9-1/2", 8", 6-1/2", 4-3/4".'),
   item('Bumper sub and safety joint','Match the jar OD','Provides a controlled release point if the fish will not free','1 each','The safety joint lets the string back off above the tool.'),
   item('Fishing string and crossovers','Collars and drill pipe as for drilling','Crossovers for every connection between the string and the fishing tools','1 set','Keep the original drilling connections available.'),
   item('Circulating sub','To suit the string','Opens a bypass port to circulate above the fish','1','Helpful when the bore is blocked.',true)
  ]},
  {id:'wash',name:'Washover and milling',items:[
   item('Washover shoe and pipe','ID over the fish, OD under the hole','Cuts down over the fish so the stuck point can be freed or backed off','Per fish','Radial clearance gets small in slim holes. Check the supplier clearance chart.'),
   item('Pilot / starter mill','Casing or hole size','Starts a window or dresses a damaged top of fish','1','Optional.',true),
   item('Backoff and free-point services','Per string','Wireline free-point and string shot or chemical cutter','On call','Service-company operation.',true)
  ]}
 ],
 matrix:{caption:'Fish dimensions you can expect in each hole section (from the drilling packages)',
  columns:['Hole section','Drill pipe (tool joint OD)','Drill collars','Fishing jar OD','Junk basket / mill size'],
  rows:sections.map(p=>[p.hole,p.dpOD+' ('+p.tj+')',p.dc,p.fishJar,p.junk])},
 lessons:[23,8,7],calcs:['Buoyed string weight'],link:null
};

// ---- Tubular running (casing, liner, tubing) -------------------------------------------------
const casing={
 id:'tubular-running',category:'casing',title:'Tubular running services',short:'Tubular running',stage:'End of each section',
 summary:'Equipment to pick up, make up, run and land casing, liners and tubing. Elevators, slips and tong dies follow the pipe OD; torque comes from the connection data sheet.',
 glance:[['Casing sizes covered','30", 20", 13-3/8", 9-5/8", 7", 4-1/2"'],['Tubing covered','5-1/2", 4-1/2", 3-1/2", 2-7/8"'],['Torque method','Torque-turn monitoring'],['Handling','Elevators, spider, casing running tool']],
 groups:[
  {id:'tools',name:'Running and handling tools',items:[
   item('Power casing tong and power unit','To the pipe OD','Hydraulic tong with die sets per OD; torque class above the connection maximum','1 set','Large OD pipe needs a large-bore tong.'),
   item('Torque-turn monitoring system','Per connection','Load cell and turns counter; plots torque against turns for each joint','1','Rejects a bad make-up before it is run.'),
   item('Casing elevators','To the pipe OD','Side-door or slip-type; rated above the buoyed string load','1 plus a spare','Slip-type for heavy strings.'),
   item('Spider / slips (casing)','To the pipe OD','Rotary-table or flush-mounted; rated to the string load','1','Heavy strings need hydraulic spiders.'),
   item('Casing running tool (CRT)','To the pipe ID or OD','Internal gripping or external; allows fill and circulate while running','1 per size','Optional with a top drive.',true),
   item('Single-joint elevator and stabbing guide','To the pipe OD','For picking up from the V-door and aligning the pin','1 each','')
  ]},
  {id:'prep',name:'Pipe preparation',items:[
   item('Drift mandrel and thread gauges','Per size and connection','API drift for the pipe and a thread inspection kit','1 set','Run each joint before it goes in.'),
   item('Thread compound and cleaning','Per connection','Compound that matches the connection data sheet','Per job','Use the data-sheet compound.'),
   item('Thread protectors, pup joints and marker joints','Per size','Space-out and marker joints for the depth correlation','Per job',''),
   item('Pipe handling and inspection','Per size','Pick-up and lay-down machine, racks, visual and thread inspection','Per job','Bucking units make up crossovers and accessories off the rig.')
  ]},
  {id:'float',name:'Float equipment and accessories',items:[
   item('Float shoe and float collar','To the casing','Check valves to prevent back-flow and shoe track for the cement','1 each','Rating is checked against the cement and fluid.'),
   item('Centralisers and stop collars','To casing in hole','Bow-spring or rigid; spaced per the standoff design','Per design',''),
   item('Stage tool and cement baskets','To the casing','For multi-stage cementing or weak zones','Optional','Per cement design.',true),
   item('Liner hanger, packer and running tool','Liner size in the host casing','Mechanical or hydraulic set; setting tool and pack-off bushing','1 set','Only for liners.',true),
   item('Cement head and wiper plugs','To the casing ID','Top and bottom plugs; quick-connect head','1 set','')
  ]}
 ],
 matrix:{caption:'Typical casing and tubing sizes, with the hole they are run in',
  columns:['Pipe OD','Run in hole','Common weights (ppf)','Typical connection','Handling note'],
  rows:[
   ['30"','36"','Per conductor design','Per approved conductor drawing','Very heavy; crane or large-capacity elevator and spider'],
   ['20"','26"','94, 106.5, 133','API BTC or premium','Heavy; slip-type elevator and spider'],
   ['13-3/8"','17-1/2"','54.5, 61, 68, 72','API BTC or premium','Large-bore tong'],
   ['9-5/8"','12-1/4"','40, 43.5, 47, 53.5','API BTC/LTC or premium','Common intermediate or production string'],
   ['7"','8-1/2"','23, 26, 29, 32','Premium (gas-tight) or API LTC','Often a liner with a hanger'],
   ['4-1/2"','6"','11.6, 13.5','Premium or API LTC','Slim liner; low clearance'],
   ['5-1/2" tubing','9-5/8" casing','17, 20, 23','Premium or API EUE','Completion string'],
   ['4-1/2" tubing','7" casing','12.6, 13.5','Premium or API EUE','Completion string'],
   ['3-1/2" tubing','7" casing or 4-1/2" liner','9.2, 9.3, 10.2','Check coupling OD against minimum drift','Completion string'],
   ['2-7/8" tubing','4-1/2" liner','6.4, 6.5','Check coupling OD against minimum drift','Completion string in a slim liner']
  ]},
 lessons:[17,18,7],calcs:['Buoyed string weight'],link:null
};

// ---- Well control ----------------------------------------------------------------------------
const control={
 id:'well-control',category:'control',title:'Well control equipment',short:'Well control',stage:'Every section',
 summary:'Surface pressure-control equipment by hole section. Bore and rating step up as the well gets deeper and the expected surface pressure rises. Equipment only; operating procedures are in the programme and the well-control course.',
 glance:[['Stack bores (API)','29-1/2", 21-1/4", 13-5/8", 11", 7-1/16"'],['Ratings','500 to 15,000 psi'],['Standards','API Spec 16A, API Std 53, API RP 64'],['Not covered','Procedures and calculations']],
 groups:[
  {id:'stack',name:'BOP stack components',items:[
   item('Annular preventer','Stack bore','Seals around any pipe size or the open hole; rating matches the stack','1','Lower rating than the rams in many stacks.'),
   item('Pipe rams','Stack bore, one set per pipe OD','Fixed or variable bore; the bore must match the pipe in the hole','2 sets (upper and lower)','Change rams when the string OD changes.'),
   item('Blind / shear rams','Stack bore','Close on an empty hole or shear pipe, per the shear capability','1 set','Shear capability is checked against the pipe in the hole.'),
   item('Drilling spool, choke and kill outlets','Stack bore','Side outlets for the choke and kill lines','1','Placement is part of the stack design.'),
   item('Choke and kill valves (HCR) and lines','Per rating','Hydraulically operated valve plus a manual valve on each line','1 set','')
  ]},
  {id:'control',name:'Control and circulation',items:[
   item('BOP control unit and accumulator','Per stack','Closing unit with a remote panel at the driller\'s position','1 set','Size volume to the stack and the fluid type.'),
   item('Choke manifold','Rating matches the stack','Adjustable chokes, valves and a bypass; pressure-tested','1','Rating at least equals the stack.'),
   item('Mud-gas separator and flare line','Per programme','Takes returns from the choke manifold','1','Part of the surface system.'),
   item('Trip tank and flow-check equipment','Per programme','Small tank and a flow sensor to watch hole fill','1','')
  ]},
  {id:'valves',name:'Drill-string valves',items:[
   item('Full-opening safety valve (FOSV)','To the pipe connection','Keep open and ready on the rig floor with a wrench','1 per connection type','A crossover is needed for every connection in the string.'),
   item('Inside BOP (IBOP) / non-return valve','To the pipe connection','Dart or float type; check each string size','1 per connection type',''),
   item('Kelly cock / top drive valve','To the quill','Upper and lower valves on the top drive','Per rig','')
  ]},
  {id:'test',name:'Testing and wellhead',items:[
   item('Test plug and test stump','To the wellhead profile','Pressure test the stack and lines before drilling out','1 set','Test pressures follow the programme.'),
   item('Wear bushing and running tool','To the wellhead profile','Protects the seat for the casing hanger','1','')
  ]}
 ],
 matrix:{caption:'Typical land stack bore and rating by hole section',
  columns:['Hole section','Typical stack bore and rating','Notes'],
  rows:sections.map(p=>[p.hole,p.bopShort,p.bopNote])},
 lessons:[19,4,17],calcs:['Hydrostatic pressure'],link:null
};

// ---- Plug and abandonment --------------------------------------------------------------------
const pa={
 id:'plug-abandon',category:'remedial',title:'Plug and abandonment (P&A)',short:'P&A',stage:'End of life',
 summary:'Permanently isolating a well. Barriers are set by cement plugs, with mechanical plugs and retainers where needed, and casing is cut and recovered as the abandonment plan requires. Barrier requirements come from the regulator, so confirm them for the location.',
 glance:[['Typical casing sizes','20", 13-3/8", 9-5/8", 7", 4-1/2"'],['Barriers','Cement plugs, mechanical plugs, retainers'],['Casing recovery','Cutters and section mills'],['Standard','NORSOK D-010 (example)']],
 groups:[
  {id:'prep',name:'Wellbore preparation',items:[
   item('Casing scraper and brush','To the casing weight','Cleans the wall before plugs and cement','1 per casing size','Match scraper to casing ID.'),
   item('Workstring','3-1/2" or 5" drill pipe','Clean workstring with its own handling tools','To plug depth','Sizes follow the casing ID and the plug depth.'),
   item('Perforating gun / punch','To the casing OD','Make circulation ports for a squeeze or a cut-and-pull','As needed','Service-company tool.',true),
   item('Cement bond log','Per casing','Check the cement behind the casing','1','Service-company tool.')
  ]},
  {id:'barrier',name:'Barrier placement',items:[
   item('Cement plug (balanced)','Per casing ID','Cement design per programme; tag and pressure-test each plug','Per programme','Barrier length and testing come from the regulator.'),
   item('Bridge plug or cement retainer','Per casing size and weight','Drillable, wireline or tubing set; used as a base for plugs','1 per plug location','Check the setting range for the casing weight.'),
   item('Cement unit and batch mixer','Per job','Pumping and mixing with a pressure recorder','1','')
  ]},
  {id:'cut',name:'Cutting and recovery',items:[
   item('Casing cutter (internal)','Per casing size and weight','Mechanical or hydraulic knives for a clean cut','1 per casing size','Cut for recovery or for the wellhead.'),
   item('Section mill','Per casing size','Cuts a window so a plug can be set across the full annulus','1 per casing size','Optional.',true),
   item('Casing spear and jacks','Per casing size','Catch the cut casing and pull it out','1 set','Heavy casing needs high-capacity jacks.'),
   item('Wellhead cutting equipment','Per wellhead','Cold cutters or similar for the last section','1','')
  ]},
  {id:'final',name:'Finish and verify',items:[
   item('Pressure-test equipment','Per barrier','Test each barrier to the regulator\'s pressure','1','Chart recorder for the record.'),
   item('Wellhead cap and marker','Per location','Weld cap and a marker plate with well data','1','Or removal, per local rules.')
  ]}
 ],
 matrix:{caption:'Typical equipment size by casing being abandoned',
  columns:['Casing OD','Scraper / cutter size','Bridge plug or retainer','Workstring'],
  rows:[
   ['20"','To the casing weight (94 to 133 ppf)','20" retainer or plug','5" drill pipe'],
   ['13-3/8"','To the casing weight (54.5 to 72 ppf)','13-3/8" retainer or plug','5" drill pipe'],
   ['9-5/8"','To the casing weight (40 to 53.5 ppf)','9-5/8" retainer or plug','5" or 3-1/2" drill pipe'],
   ['7"','To the casing weight (23 to 32 ppf)','7" retainer or plug','3-1/2" drill pipe or tubing'],
   ['4-1/2"','To the casing weight (11.6 to 13.5 ppf)','4-1/2" retainer or plug','2-7/8" or 3-1/2" pipe']
  ]},
 lessons:[30,18,19],calcs:['Annular volume','Drill pipe capacity'],link:null
};

export const packages=[...sections.map(drillingPackage),casing,control,fishing,pa];
export const byId=id=>packages.find(p=>p.id===id);
export const inCategory=id=>packages.filter(p=>p.category===id);

export function validatePackages(list=packages){
 const problems=[],ids=new Set(),cats=new Set(categories.map(c=>c.id));
 for(const p of list){
  if(ids.has(p.id))problems.push('duplicate id '+p.id);ids.add(p.id);
  if(!cats.has(p.category))problems.push(p.id+': unknown category');
  if(!p.title||!p.summary)problems.push(p.id+': missing text');
  if(!Array.isArray(p.glance)||p.glance.length<3||p.glance.some(g=>g.length!==2||!g[0]||!g[1]))problems.push(p.id+': bad glance');
  if(!Array.isArray(p.groups)||!p.groups.length)problems.push(p.id+': no groups');
  const gids=new Set();
  for(const g of p.groups||[]){
   if(gids.has(g.id))problems.push(p.id+': duplicate group '+g.id);gids.add(g.id);
   if(!g.name||!g.items?.length)problems.push(p.id+'/'+g.id+': empty group');
   for(const i of g.items||[])for(const k of ['item','size','spec','qty'])if(!i[k]||typeof i[k]!=='string')problems.push(p.id+'/'+g.id+': item missing '+k);
  }
  if(p.matrix){
   if(!p.matrix.caption||!p.matrix.columns?.length)problems.push(p.id+': bad matrix header');
   for(const r of p.matrix.rows||[])if(r.length!==p.matrix.columns.length)problems.push(p.id+': matrix row width '+r[0]);
  }
  for(const n of p.lessons||[])if(!chapterTitles[n])problems.push(p.id+': unknown chapter '+n);
 }
 return problems;
}

const csvCell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
export function filterPackage(p,{query='',includeOptional=true}={}){
 const q=query.trim().toLowerCase();
 const match=fields=>fields.join(' ').toLowerCase().includes(q);
 const groups=p.groups.map(g=>({...g,items:g.items.filter(i=>
   (includeOptional||!i.optional)&&match([i.item,i.size,i.spec,i.qty,i.note]))}));
 const matrix=p.matrix&&{...p.matrix,rows:p.matrix.rows.filter(match)};
 return {...p,groups,matrix};
}
export function toCsv(source,options={}){
 const p=filterPackage(source,options);
 const lines=[['Package','Group','Item','Size','Specification / connection','Quantity','Optional','Note'].map(csvCell).join(',')];
 for(const g of p.groups)for(const i of g.items){

  lines.push([p.title,g.name,i.item,i.size,i.spec,i.qty,i.optional?'Yes':'No',i.note].map(csvCell).join(','));
 }
 if(p.matrix)for(const r of p.matrix.rows)lines.push([p.title,p.matrix.caption,r[0],r.slice(1).join(' | '),'','','',''].map(csvCell).join(','));
 return lines.join('\r\n')+'\r\n';
}
