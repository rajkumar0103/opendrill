// Educational example well: how the hole sections, casing, BHAs, BOP stacks, downhole tools and completion
// fit together in one land well. Depths, weights and grades are illustrative round numbers.
// Hole and casing sizes, bit pins, collar connections and crossovers come from packages-data.mjs so the two pages agree.
// It is NOT a well programme, a casing or BHA design, or an equipment selection.

import {sections,chapterTitles} from './packages-data.mjs';
export {chapterTitles};

export const disclaimer='Illustrative example well for learning how the pieces fit together. Depths, weights, grades, cement tops, tool counts and pressure ratings are round example values. They are not a well programme, a casing, BHA or cementing design, or an equipment selection. Every real well needs its own design, checks and approvals.';

export const well={
 name:'Example land well',
 profile:'Vertical (about 3 degrees maximum), onshore, oil or gas producer',
 rig:'Land rig with top drive and a 10,000 psi BOP system',
 tdM:5000
};

export const M_TO_FT=3.28084;
export const fmt=(m,unit='m',dec=0)=>{
 const v=unit==='ft'?m*M_TO_FT:m;
 return v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+' '+unit;
};

const inch=s=>{const m=String(s??'').match(/(\d+)(?:-(\d+)\/(\d+))?/);return m?+m[1]+(m[2]?+m[2]/+m[3]:0):NaN;};
const norm=c=>String(c).replace('API ','');
const sec=Object.fromEntries(sections.map(s=>[s.id,s]));

// ---- Casing strings (API 5CT sizes; ID and drift for the example weight) ----------------------
// idIn and driftIn are the published values for the stated weight. The 30" conductor is made-to-order, so its figures are approximate.
export const strings=[
 {id:'c30',size:'30"',sizeNum:30,name:'Conductor',stage:'s36',topM:0,shoeM:60,weight:'About 310 ppf (1" wall)',grade:'X52 line pipe',conn:'Conductor connector or welded',idIn:28.0,driftIn:27.875,approx:true,
  tocM:0,cement:'Cemented to surface with a stab-in or inner string, or driven or jetted in place instead.',
  accessories:[
   {name:'Cutting or guide shoe',size:'30"',depthM:60,note:'Reinforced shoe on the bottom joint.'},
   {name:'Conductor connectors or welded joints',size:'30"',depthM:null,note:'Per the conductor design.'},
   {name:'Centralisers',size:'30" in 36" hole',depthM:null,note:'A few on the lower joints.',optional:true}
  ]},
 {id:'c20',size:'20"',sizeNum:20,name:'Surface casing',stage:'s26',topM:0,shoeM:645,weight:'94 ppf',grade:'K-55',conn:'API BTC',idIn:19.124,driftIn:18.936,
  tocM:0,cement:'Lead and tail cement pumped to surface. Top-up job if the cement falls back.',
  accessories:[
   {name:'Float shoe',size:'20"',depthM:645,note:'Rounded nose, check valve.'},
   {name:'Float collar',size:'20"',depthM:633,note:'About one joint above the shoe, forming the shoe track.'},
   {name:'Centralisers',size:'20" in 26" hole',depthM:null,note:'Bow-spring, spacing from the standoff design.'},
   {name:'Casing head housing (A-section)',size:'21-1/4" 2,000 psi',depthM:0,note:'Landed on the 20" at surface; hangs the 13-3/8" later.'},
   {name:'Cementing head, bottom and top plugs',size:'20"',depthM:null,note:'Plugs sized to the casing ID.'}
  ]},
 {id:'c13',size:'13-3/8"',sizeNum:13.375,name:'Intermediate casing',stage:'s17',topM:0,shoeM:1895,weight:'68 ppf',grade:'N-80',conn:'API BTC',idIn:12.415,driftIn:12.259,
  tocM:0,cement:'Lead and tail cement to surface across weak zones, with a stage collar as a contingency.',
  accessories:[
   {name:'Float shoe',size:'13-3/8"',depthM:1895,note:''},
   {name:'Float collar',size:'13-3/8"',depthM:1883,note:''},
   {name:'Stage cementing collar',size:'13-3/8"',depthM:900,note:'Run only if the first stage cannot reach the surface.',optional:true},
   {name:'Centralisers',size:'13-3/8" in 17-1/2" hole',depthM:null,note:'Bow-spring; rigid on the lower joints.'},
   {name:'Casing hanger (mandrel type)',size:'13-3/8"',depthM:0,note:'Lands in the A-section head, with a pack-off tested after landing.'},
   {name:'Cementing head, bottom and top plugs',size:'13-3/8"',depthM:null,note:''}
  ]},
 {id:'c9',size:'9-5/8"',sizeNum:9.625,name:'Intermediate casing',stage:'s12',topM:0,shoeM:3295,weight:'47 ppf',grade:'L-80',conn:'Premium (gas-tight) or API BTC',idIn:8.681,driftIn:8.525,
  tocM:1500,cement:'Cement from the shoe to about 400 m inside the 13-3/8" shoe. Stage tool in reserve for losses.',
  accessories:[
   {name:'Float shoe',size:'9-5/8"',depthM:3295,note:''},
   {name:'Float collar',size:'9-5/8"',depthM:3283,note:''},
   {name:'Stage cementing collar',size:'9-5/8"',depthM:2100,note:'Lets two stages place the cement top without breaking down weak rock.',optional:true},
   {name:'Centralisers',size:'9-5/8" in 12-1/4" hole',depthM:null,note:'Rigid in the lower section, bow-spring above.'},
   {name:'Casing spool (B-section)',size:'21-1/4" 2,000 psi x 13-5/8" 10,000 psi',depthM:0,note:'Installed on the A-section after the 13-3/8" is cemented. Hangs the 9-5/8".'},
   {name:'Casing hanger and pack-off',size:'9-5/8"',depthM:0,note:'Landed in the B-section. Pack-off tested after landing.'},
   {name:'Cementing head, bottom and top plugs',size:'9-5/8"',depthM:null,note:''}
  ]},
 {id:'c7',size:'7"',sizeNum:7,name:'Production liner',stage:'s8',topM:3180,shoeM:4295,weight:'29 ppf',grade:'P-110',conn:'Premium (gas-tight)',idIn:6.184,driftIn:6.059,
  tocM:3180,cement:'Cemented to the liner top, then the hanger packer is set and excess cement circulated out. Tie back to surface later if the programme calls for it.',
  overlapM:115,
  accessories:[
   {name:'Float shoe',size:'7"',depthM:4295,note:''},
   {name:'Float collar',size:'7"',depthM:4283,note:''},
   {name:'Landing collar',size:'7"',depthM:4271,note:'Seat for the liner wiper plug.'},
   {name:'Centralisers',size:'7" in 8-1/2" hole',depthM:null,note:'Rigid, because the annulus is small.'},
   {name:'Liner hanger with packer',size:'7" in 9-5/8" (47 ppf)',depthM:3184,note:'Hydraulic or mechanical set; the packer seals the overlap.'},
   {name:'Tie-back receptacle (polished bore)',size:'7"',depthM:3180,note:'Top of the liner. Allows a later tie-back string.'},
   {name:'Liner running tool, drill pipe wiper plug and dart',size:'7"',depthM:null,note:'Run on drill pipe. The tool is released after setting the hanger.'}
  ]},
 {id:'c45',size:'4-1/2"',sizeNum:4.5,name:'Reservoir liner',stage:'s6',topM:4200,shoeM:4995,weight:'13.5 ppf',grade:'P-110',conn:'Premium (gas-tight)',idIn:3.920,driftIn:3.795,
  tocM:4200,cement:'Cemented to the liner top. Hole is cleaned and displaced to completion fluid after the cement.',
  overlapM:95,
  accessories:[
   {name:'Float shoe',size:'4-1/2"',depthM:4995,note:''},
   {name:'Float collar',size:'4-1/2"',depthM:4983,note:''},
   {name:'Landing collar',size:'4-1/2"',depthM:4971,note:'Seat for the liner wiper plug.'},
   {name:'Centralisers',size:'4-1/2" in 6" hole',depthM:null,note:'Rigid, a few per joint.'},
   {name:'Liner hanger with packer',size:'4-1/2" in 7" (29 ppf)',depthM:4204,note:'Slim hydraulic hanger.'},
   {name:'Tie-back receptacle (polished bore)',size:'4-1/2"',depthM:4200,note:'Top of the liner.'},
   {name:'Liner running tool, drill pipe wiper plug and dart',size:'4-1/2"',depthM:null,note:''}
  ]}
];
export const stringById=id=>strings.find(s=>s.id===id);

// ---- Completion (run after drilling) ----------------------------------------------------------
export const completion={
 id:'completion',title:'Completion',
 tubing:[
  {size:'3-1/2"',weight:'9.3 ppf',grade:'L-80',conn:'Premium',idIn:2.992,driftIn:2.867,fromM:0,toM:4165},
  {size:'2-7/8"',weight:'6.5 ppf',grade:'L-80',conn:'Premium',idIn:2.441,driftIn:2.347,fromM:4165,toM:4840}
 ],
 packerM:4150,perforations:[4860,4940],
 tools:[
  {name:'Tubing hanger',size:'7-1/16" 10,000 psi, 3-1/2" bore',depthM:0,note:'Lands in the tubing head, with a control-line penetrator and a back-pressure valve profile.'},
  {name:'Tubing-retrievable safety valve (SCSSV) and control line',size:'3-1/2"',depthM:150,note:'Surface-controlled, fail-closed.'},
  {name:'Side-pocket mandrels',size:'3-1/2"',depthM:1400,note:'Gas lift valves or dummy valves. Run only if artificial lift is planned.',optional:true},
  {name:'Sliding sleeve',size:'3-1/2"',depthM:4080,note:'Circulation or selective production.',optional:true},
  {name:'Landing nipple (X profile)',size:'3-1/2"',depthM:4100,note:'Plug or gauge profile.'},
  {name:'Production packer',size:'7" 29 ppf casing, 3-1/2" bore',depthM:4150,note:'Set above the 4-1/2" liner top (4,200 m). Isolates the annulus.'},
  {name:'Crossover 3-1/2" x 2-7/8"',size:'3-1/2" x 2-7/8"',depthM:4165,note:'Reduces to the tail run into the 4-1/2" liner.'},
  {name:'No-go landing nipple (XN)',size:'2-7/8"',depthM:4825,note:'Positive stop for plugs and gauges.'},
  {name:'Wireline entry guide (mule shoe)',size:'2-7/8"',depthM:4840,note:'Guides tools back into the tubing.'},
  {name:'Perforations (tubing- or wireline-conveyed guns)',size:'4-1/2" liner',depthM:4860,note:'4,860 to 4,940 m, above the landing collar.'},
  {name:'Downhole pressure and temperature gauge',size:'2-7/8"',depthM:4800,note:'Permanent or retrievable.',optional:true}
 ],
 wellhead:[
  {name:'Tubing head spool (C-section)',spec:'13-5/8" 10,000 psi x 7-1/16" 10,000 psi',kind:'head'},
  {name:'Tubing hanger and back-pressure valve',spec:'7-1/16" 10,000 psi, 3-1/2" bore',kind:'other'},
  {name:'Adapter flange',spec:'7-1/16" 10,000 psi x 4-1/16" 10,000 psi',kind:'spool'},
  {name:'Christmas tree',spec:'4-1/16" 10,000 psi: lower and upper master valves, swab valve, wing valve, choke',kind:'tree'}
 ],
 notes:['The BOP is nippled down and replaced by the tubing head and the tree. Tubing is run through the BOP before that.',
  'The packer, tubing and annulus are pressure-tested to the programme pressures before the well is perforated or flowed.',
  'The tubing hanger and each valve have their own pressure rating and pressure test.']
};

// ---- Stages: hole section, BHA, BOP, wellhead, tools -------------------------------------------
const rig={safety:true};
export const stages=[
 {id:'s36',sectionId:'36',stringId:'c30',holeTdM:62,fluid:'Spud mud (bentonite gel) or water',
  tokens:['bit','bitsub','stab','dc:1','stab','dc:2','hwdp:1'],steer:'Packed assembly. No motor or MWD at this depth.',
  bop:{title:'No BOP: conductor stage',boreIn:null,rating:null,stack:[],lines:[],tests:[],
   notes:['A shallow conductor hole is drilled with the bell nipple and flow line on a conductor adapter, or the conductor is driven or jetted instead.','Shallow-gas hazard is assessed in the programme and may add a diverter even at this depth.']},
  wellhead:['30" conductor, top cut level and prepared for the diverter adapter.'],
  evaluation:['None, or a survey for verticality.'],
  notes:['The 36" bit is often run as a smaller pilot with a hole opener behind it, listed as an optional item in the package.']},
 {id:'s26',sectionId:'26',stringId:'c20',holeTdM:650,fluid:'Water-based gel or polymer mud',
  tokens:['bit','bitsub','motor','stab','mwd','nmdc:1','stab','dc:6','jar','dc:3','hwdp:9'],steer:'Vertical-drilling motor (or a packed assembly) with MWD to hold verticality.',
  bop:{title:'Diverter system',boreIn:29.5,rating:'500 psi',
   stack:[
    {name:'Conductor adapter flange',spec:'30" conductor to 29-1/2" 500 psi',kind:'head'},
    {name:'Diverter spool with two vent outlets',spec:'29-1/2" 500 psi',kind:'spool'},
    {name:'Diverter packer (annular type)',spec:'29-1/2" 500 psi, hydraulically closed',kind:'annular'},
    {name:'Bell nipple and flow line',spec:'Above the diverter',kind:'other'}
   ],
   lines:['Two diverter vent lines at least 10" ID, running to separate downwind locations, with full-opening valves that open as the packer closes.'],
   tests:['Function test the diverter and the line valves before spudding. A flow test of the vent lines, not a pressure test to 500 psi, is how most programmes treat it.'],
   notes:['A 26" bit cannot pass a 21-1/4" bore, so the top hole is drilled through a larger diverter (see the clearance check).','A diverter routes shallow gas away from the rig. It is not a well-control stack and does not shut the well in.']},
  wellhead:['30" conductor with the diverter on top.','After the 20" casing: A-section casing head housing 21-1/4" 2,000 psi.'],
  evaluation:['MWD gamma and surveys.','Wireline logs only if the programme calls for them.'],
  notes:[]},
 {id:'s17',sectionId:'17-5',stringId:'c13',holeTdM:1900,fluid:'Water-based polymer mud, KCl optional',
  tokens:['bit','bitsub','motor','stab','mwd','nmdc:1','stab','dc:8','jar','dc:3','hwdp:15'],steer:'Motor with MWD to hold or correct the vertical trajectory.',
  bop:{title:'21-1/4" 2,000 psi BOP',boreIn:21.25,rating:'2,000 psi',
   stack:[
    {name:'Casing head housing (A-section)',spec:'20" casing, 21-1/4" 2,000 psi top flange, side outlets',kind:'head'},
    {name:'Drilling spool',spec:'21-1/4" 2,000 psi with choke and kill outlets',kind:'spool'},
    {name:'Blind (or blind/shear) ram',spec:'21-1/4" 2,000 psi',kind:'blind'},
    {name:'Pipe ram',spec:'21-1/4" 2,000 psi, 5" fixed bore',kind:'ram'},
    {name:'Annular preventer',spec:'21-1/4" 2,000 psi',kind:'annular'},
    {name:'Bell nipple and flow line',spec:'Above the annular',kind:'other'}
   ],
   lines:['Choke line and kill line from the spool outlets, each with a hydraulic valve and a manual valve, to a choke manifold rated at least to the stack.'],
   tests:['Pressure test the stack and lines to the programme pressures before drilling out the 20" shoe. Test the casing to the programme pressure.','Function test the preventers from the driller\'s panel.'],
   notes:['Rating here is set for shallow pressure. It is stepped up for the next section.','Wear bushing in the casing head while drilling.']},
  wellhead:['A-section: 20" casing head housing 21-1/4" 2,000 psi, wear bushing installed.'],
  evaluation:['MWD/LWD gamma and resistivity.','Optional wireline logs (caliper and resistivity) if the programme calls for them.'],
  notes:[]},
 {id:'s12',sectionId:'12-25',stringId:'c9',holeTdM:3300,fluid:'Inhibitive water-based mud (KCl polymer) or oil-based mud',
  tokens:['bit','bitsub','motor','stab','mwd','nmdc:1','stab','dc:9','jar','dc:3','hwdp:15'],steer:'Motor with MWD, or a rotary steerable system if a trajectory change is needed.',
  bop:{title:'13-5/8" 10,000 psi BOP',boreIn:13.625,rating:'Rams 10,000 psi, annular 5,000 psi',
   stack:[
    {name:'Casing head housing (A-section)',spec:'21-1/4" 2,000 psi, 13-3/8" hung inside',kind:'head'},
    {name:'Casing spool (B-section)',spec:'21-1/4" 2,000 psi x 13-5/8" 10,000 psi',kind:'head'},
    {name:'Drilling spool',spec:'13-5/8" 10,000 psi with choke and kill outlets',kind:'spool'},
    {name:'Lower pipe ram',spec:'13-5/8" 10,000 psi, 5" fixed bore',kind:'ram'},
    {name:'Blind/shear ram',spec:'13-5/8" 10,000 psi',kind:'blind'},
    {name:'Upper pipe ram',spec:'13-5/8" 10,000 psi, 5" fixed bore',kind:'ram'},
    {name:'Annular preventer',spec:'13-5/8" 5,000 psi',kind:'annular'},
    {name:'Bell nipple and flow line',spec:'Above the annular',kind:'other'}
   ],
   lines:['Choke line and kill line from the drilling spool outlets, each with a hydraulic and a manual valve, to a 10,000 psi choke manifold, mud-gas separator and flare line.'],
   tests:['Test the stack and lines before drilling out: low-pressure then high-pressure to the programme pressures.','Test the 9-5/8" casing and the shoe (leak-off or formation integrity test) before going deeper.'],
   notes:['The annular is commonly rated lower than the rams, so the stack\'s working pressure when closed on pipe may be set by the annular.','Rams are chosen to match the pipe in the hole. Change them when the string OD changes.']},
  wellhead:['A-section: 20" head with the 13-3/8" hung inside.','B-section: casing spool 21-1/4" 2,000 psi x 13-5/8" 10,000 psi, hangs the 9-5/8" casing.','Wear bushing in the spool while drilling.'],
  evaluation:['LWD gamma, resistivity and density-neutron if required.','Optional wireline suite: resistivity, sonic, density-neutron, caliper.'],
  notes:['The 12-1/4" bit has little room in 13-3/8" (68 ppf) casing. Check the margin in the clearance table.']},
 {id:'s8',sectionId:'8-5',stringId:'c7',holeTdM:4300,fluid:'Water-based or oil-based mud, as the formation requires',
  tokens:['bit','bitsub','motor','stab','mwd','nmdc:1','stab','dc:9','jar','dc:3','hwdp:15'],steer:'Motor with MWD for a vertical hole, or rotary steerable.',
  bop:{title:'13-5/8" 10,000 psi BOP (same stack)',boreIn:13.625,rating:'Rams 10,000 psi, annular 5,000 psi',
   stack:[
    {name:'Casing head housing (A-section)',spec:'21-1/4" 2,000 psi',kind:'head'},
    {name:'Casing spool (B-section)',spec:'13-5/8" 10,000 psi top, 9-5/8" hung inside',kind:'head'},
    {name:'Drilling spool',spec:'13-5/8" 10,000 psi with choke and kill outlets',kind:'spool'},
    {name:'Lower pipe ram',spec:'13-5/8" 10,000 psi, 5" fixed bore',kind:'ram'},
    {name:'Blind/shear ram',spec:'13-5/8" 10,000 psi',kind:'blind'},
    {name:'Upper pipe ram',spec:'13-5/8" 10,000 psi, 5" fixed bore',kind:'ram'},
    {name:'Annular preventer',spec:'13-5/8" 5,000 psi',kind:'annular'},
    {name:'Bell nipple and flow line',spec:'Above the annular',kind:'other'}
   ],
   lines:['Same choke and kill lines and manifold as the previous section.'],
   tests:['Re-test the stack after any ram change and at the programme interval.','Test the pack-off after landing the 9-5/8".'],
   notes:['The BOP stays on the B-section while the reservoir sections are drilled.']},
  wellhead:['B-section spool holds the 9-5/8" casing with a tested pack-off.','Wear bushing in the spool while drilling.'],
  evaluation:['LWD/MWD: gamma, resistivity, density-neutron, as required.','Wireline logs, formation testing and sampling as the programme requires.'],
  notes:['The 7" is run as a liner here. It can be tied back to surface later.']},
 {id:'s6',sectionId:'6',stringId:'c45',holeTdM:5000,fluid:'Reservoir drill-in fluid (low solids, non-damaging)',
  tokens:['bit','bitsub','motor','stab','mwd','nmdc:1','stab','dc:6','jar','dc:3','hwdp:18'],steer:'Slim motor with MWD, or slim rotary steerable.',
  taper:{smallSize:'3-1/2"',smallLenM:1200},
  bop:{title:'13-5/8" 10,000 psi BOP (rams changed for the tapered string)',boreIn:13.625,rating:'Rams 10,000 psi, annular 5,000 psi',
   stack:[
    {name:'Casing head housing (A-section)',spec:'21-1/4" 2,000 psi',kind:'head'},
    {name:'Casing spool (B-section)',spec:'13-5/8" 10,000 psi top',kind:'head'},
    {name:'Drilling spool',spec:'13-5/8" 10,000 psi with choke and kill outlets',kind:'spool'},
    {name:'Lower pipe ram',spec:'13-5/8" 10,000 psi, variable bore 3-1/2" to 5"',kind:'ram'},
    {name:'Blind/shear ram',spec:'13-5/8" 10,000 psi',kind:'blind'},
    {name:'Upper pipe ram',spec:'13-5/8" 10,000 psi, variable bore 3-1/2" to 5"',kind:'ram'},
    {name:'Annular preventer',spec:'13-5/8" 5,000 psi',kind:'annular'},
    {name:'Bell nipple and flow line',spec:'Above the annular',kind:'other'}
   ],
   lines:['Same choke and kill lines and manifold.'],
   tests:['Test the variable-bore rams on both pipe sizes (3-1/2" and 5") with a test joint of each.','Shear capability of the blind/shear ram is checked against the heaviest pipe it must cut.'],
   notes:['A tapered string (3-1/2" below, 5" above) needs rams that close on both sizes.','An 11" or 7-1/16" stack is the usual smaller alternative where the wellhead allows it. See the package.']},
  wellhead:['Same A and B sections. The 7" liner hangs below inside the 9-5/8".'],
  evaluation:['LWD gamma and resistivity, or wireline logs through the reservoir.','Cased-hole logs: cement bond across the liners.'],
  notes:['The tapered string and slim BHA need a torque and drag check in the real programme.']}
];
export const stageById=id=>stages.find(s=>s.id===id);

// ---- BHA builder -----------------------------------------------------------------------------
function lengths(h){
 return {bit:h>=30?.9:h>=20?.7:h>=15?.5:h>=10?.4:h>=7?.3:.25,
  bitSub:h>=10?1:.8,motor:h>=10?9.5:h>=7?8:6.5,mwd:h>=10?10:h>=7?9:8,jar:h>=10?5.5:h>=7?5:4.5,
  stab:1.6,dc:9.4,hwdp:9.4,dp:9.4,xo:.7};
}
export function buildBha(stage){
 const p=sec[stage.sectionId],len=lengths(p.holeNum),c=norm(p.dcConn),dpc=norm(p.dpConn),bitc=norm(p.bitConn||p.dcConn);
 const comps=[];
 const push=comp=>{
  const prev=comps[comps.length-1];
  if(prev&&prev.top!==comp.bot){
   const big=prev.odNum>=comp.odNum?prev:comp;
   comps.push({name:'Crossover sub',od:big.od,odNum:big.odNum,bot:prev.top,top:comp.bot,len:len.xo,n:1,note:prev.top+' to '+comp.bot+'.',auto:true});
  }
  comps.push(comp);
 };
 const body=(name,od,conn,l,n=1,note='')=>({name,od,odNum:inch(od),bot:conn,top:conn,len:l,n,note});
 for(const t of stage.tokens){
  const [k,cnt]=t.split(':');const n=+cnt||1;
  if(k==='bit')push({name:'Drill bit',od:p.hole,odNum:p.holeNum,bot:null,top:bitc,len:len.bit,n:1,note:p.bitType+'.'});
  else if(k==='bitsub')push({name:'Bit sub with float valve',od:p.dc,odNum:inch(p.dc),bot:bitc,top:c,len:len.bitSub,n:1,note:'Carries the float valve.'});
  else if(k==='motor')push(body('Positive displacement motor (PDM)',p.motor,c,len.motor,1,'Bent housing and a stabilised sleeve to suit the hole.'));
  else if(k==='stab')push(body('String stabiliser',p.stab,c,len.stab,1,'Hardfaced, about 1/8" under the hole size.'));
  else if(k==='mwd')push(body('MWD / LWD',p.mwd,c,len.mwd,1,'Directional sensors and gamma at least.'));
  else if(k==='nmdc')push(body('Non-magnetic drill collar',p.dc,c,len.dc,n,'Isolates the survey sensor from steel.'));
  else if(k==='dc')push(body('Drill collar',p.dc,c,len.dc,n,'Spiral or slick, with elevator and slip recesses.'));
  else if(k==='jar')push(body('Drilling jar',p.jar,c,len.jar,1,'Hydraulic-mechanical. Placement comes from the BHA analysis.'));
  else if(k==='hwdp')push(body('Heavy-weight drill pipe (HWDP)',p.hwdp.match(/\d+(-\d+\/\d+)?"/)[0],dpc,len.hwdp,n,'Transition between collars and drill pipe.'));
  else throw new Error('unknown token '+t);
 }
 const bhaLenM=comps.reduce((a,x)=>a+x.len*x.n,0);
 const rows=[];
 const tdM=stage.holeTdM;
 if(stage.taper){
  const small=stage.taper.smallLenM,bigLen=Math.max(0,tdM-bhaLenM-small);
  rows.push({name:'Drill pipe',od:stage.taper.smallSize,odNum:inch(stage.taper.smallSize),lenM:small,joints:Math.round(small/len.dp),spec:p.dpMain,bot:dpc==='NC50'?'NC38':dpc,top:'NC38'});
  rows.push({name:'Crossover sub',od:'5"',odNum:5,lenM:len.xo,joints:1,spec:'NC38 box x NC50 pin',bot:'NC38',top:'NC50',auto:true});
  rows.push({name:'Drill pipe',od:'5"',odNum:5,lenM:bigLen,joints:Math.round(bigLen/len.dp),spec:'5" 19.5 ppf S-135, NC50',bot:'NC50',top:'NC50'});
 }else{
  const dpLen=Math.max(0,tdM-bhaLenM);
  rows.push({name:'Drill pipe',od:p.dpOD,odNum:inch(p.dpOD),lenM:dpLen,joints:Math.round(dpLen/len.dp),spec:p.dpMain,bot:dpc,top:dpc});
 }
 return {components:comps,bhaLenM,stringRows:rows,note:stage.steer};
}

// ---- Checks ----------------------------------------------------------------------------------
export function clearance(stage){
 const i=stages.indexOf(stage),prev=i>0?stringById(stages[i-1].stringId):null;
 const p=sec[stage.sectionId],bha=buildBha(stage);
 const largest=Math.max(...bha.components.map(c=>c.odNum));
 const drift=prev?prev.driftIn:null,bore=stage.bop.boreIn;
 const m=a=>a==null?null:+(a-largest).toFixed(3);
 const run=stringById(stage.stringId);
 const casingFit=prev?+(prev.driftIn-run.sizeNum).toFixed(3):null;
 return {hole:p.holeNum,largestOdIn:largest,prevString:prev,driftIn:drift,boreIn:bore,
  driftMarginIn:m(drift),boreMarginIn:m(bore),casingMarginIn:casingFit,
  ok:(drift==null||largest<drift)&&(bore==null||largest<bore)&&(casingFit==null||casingFit>0)};
}

export function validateWell(){
 const out=[];
 let prevTd=0;
 for(const [i,s] of stages.entries()){
  const p=sec[s.sectionId],st=stringById(s.stringId);
  if(!p)out.push(s.id+': unknown section');
  if(!st){out.push(s.id+': unknown string');continue;}
  if(s.holeTdM<=prevTd)out.push(s.id+': hole TD not deeper than the previous');
  if(st.shoeM>s.holeTdM)out.push(s.id+': shoe below hole TD');
  if(s.holeTdM-st.shoeM>10)out.push(s.id+': rat hole too long');
  if(st.topM>=st.shoeM)out.push(s.id+': string top below shoe');
  if(st.tocM!=null&&(st.tocM<st.topM||st.tocM>st.shoeM))out.push(s.id+': TOC outside the string');
  if(st.sizeNum>=p.holeNum)out.push(s.id+': casing not smaller than hole');
  if(i>0){const prev=stringById(stages[i-1].stringId);
   if(st.sizeNum>=prev.idIn)out.push(s.id+': string does not fit inside the previous');
   if(st.topM<prev.topM)out.push(s.id+': string top above the previous top');
   if(st.topM>0&&st.topM>=prev.shoeM)out.push(s.id+': liner has no overlap');
   if(st.topM>0){const ov=prev.shoeM-st.topM;if(ov!==st.overlapM)out.push(s.id+': overlap mismatch '+ov);}
   if(p.holeNum>=prev.driftIn)out.push(s.id+': bit does not pass the previous drift');
  }
  const bha=buildBha(s);
  for(let k=1;k<bha.components.length;k++)if(bha.components[k-1].top!==bha.components[k].bot)out.push(s.id+': connection mismatch at '+bha.components[k].name);
  for(const c of bha.components)if(!(c.odNum>0&&c.odNum<=p.holeNum))out.push(s.id+': '+c.name+' OD not under hole size');
  if(bha.bhaLenM>s.holeTdM)out.push(s.id+': BHA longer than the hole');
  if(!clearance(s).ok)out.push(s.id+': clearance check fails');
  for(const a of st.accessories)if(a.depthM!=null&&(a.depthM<st.topM||a.depthM>st.shoeM))out.push(s.id+': accessory outside the string: '+a.name);
  if(s.bop.boreIn!=null&&!s.bop.stack.length)out.push(s.id+': bore without a stack');
  prevTd=s.holeTdM;
 }
 const last=stringById(stages.at(-1).stringId);
 if(stages.at(-1).holeTdM!==well.tdM)out.push('TD mismatch');
 const tubing=completion.tubing;
 if(tubing[0].fromM!==0)out.push('tubing does not start at surface');
 for(let i=1;i<tubing.length;i++)if(tubing[i].fromM!==tubing[i-1].toM)out.push('tubing gap');
 if(completion.packerM>=stringById('c45').topM)out.push('packer below the 4-1/2" liner top');
 if(completion.packerM<=stringById('c7').topM)out.push('packer above the 7" liner top');
 if(tubing[0].driftIn>=stringById('c7').driftIn)out.push('tubing too large for the 7"');
 if(tubing.at(-1).toM>=completion.perforations[0])out.push('tail below the perforations');
 if(completion.perforations[1]>=stringById('c45').shoeM-24)out.push('perforations too close to the landing collar');
 for(const t of completion.tools)if(t.depthM<0||t.depthM>last.shoeM)out.push('tool outside the well: '+t.name);
 return out;
}

// ---- Schematic mapping: depth to screen position, stretched between section depths -------------
export const anchors=[[0,24],[62,78],[650,178],[1900,288],[3300,398],[4300,498],[5000,606]];
export function yOf(depthM){
 for(let i=1;i<anchors.length;i++){
  const [d0,y0]=anchors[i-1],[d1,y1]=anchors[i];
  if(depthM<=d1)return y0+(depthM-d0)/(d1-d0)*(y1-y0);
 }
 return anchors.at(-1)[1];
}

// ---- Program table and CSV ---------------------------------------------------------------------
export function programRows(){
 return stages.map(s=>{
  const p=sec[s.sectionId],st=stringById(s.stringId);
  return {stage:s.id,hole:p.hole,fromM:i0(s),tdM:s.holeTdM,string:st.size,name:st.name,weight:st.weight,grade:st.grade,conn:st.conn,topM:st.topM,shoeM:st.shoeM,tocM:st.tocM,bop:s.bop.title};
 });
}
function i0(s){const i=stages.indexOf(s);return i===0?0:stages[i-1].holeTdM;}

const cell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
export function toCsv(){
 const lines=[['Stage','Item','Size','Detail','Top (m)','Bottom (m)','Note'].map(cell).join(',')];
 const add=(...r)=>lines.push(r.map(cell).join(','));
 for(const s of stages){
  const p=sec[s.sectionId],st=stringById(s.stringId),b=buildBha(s);
  add(p.hole+' hole','Hole',p.hole,s.fluid,i0(s),s.holeTdM,'');
  add(p.hole+' hole','Casing',st.size,st.name+', '+st.weight+', '+st.grade+', '+st.conn,st.topM,st.shoeM,st.cement);
  let depth=s.holeTdM;
  for(const c of b.components){add(p.hole+' hole','BHA (bottom to top)',c.od,c.name+(c.n>1?' x'+c.n:'')+', '+(c.bot||'cutting face')+' / '+c.top,'','',c.note);depth-=c.len*c.n;}
  for(const r of b.stringRows)add(p.hole+' hole','String',r.od,r.name+', '+r.spec,'','','About '+r.joints+' joints');
  for(const e of s.bop.stack)add(p.hole+' hole','BOP / wellhead',e.name,e.spec,'','','');
  for(const a of st.accessories)add(p.hole+' hole','Downhole tool',a.size,a.name+(a.optional?' (optional)':''),a.depthM??'','',a.note);
 }
 for(const t of completion.tools)add('Completion','Completion tool',t.size,t.name+(t.optional?' (optional)':''),t.depthM,'',t.note);
 for(const t of completion.wellhead)add('Completion','Wellhead and tree','',t.name+': '+t.spec,'','','');
 return lines.join('\r\n')+'\r\n';
}
