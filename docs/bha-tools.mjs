// Plain-language tool descriptions, fictional sizes per hole section and example strings.
export const sections={
 '17.5':{label:'17½ in surface-to-intermediate hole',casings:['30','20'],dc:9.5,motor:9.625,mwd:9.5,hwdp:5,id:3},
 '12.25':{label:'12¼ in intermediate hole',casings:['30','20','13⅜'],dc:8,motor:8,mwd:8,hwdp:5,id:2.8125},
 '8.5':{label:'8½ in production hole',casings:['30','20','13⅜','9⅝'],dc:6.5,motor:6.75,mwd:6.75,hwdp:5,id:2.8125},
 '6':{label:'6 in reservoir hole below a liner',casings:['30','20','13⅜','9⅝','7 liner'],dc:4.75,motor:4.75,mwd:4.75,hwdp:3.5,id:2.25}
};
const tool=(kind,size,what)=>({kind,size,what});
export function toolsFor(hole){
 const s=sections[String(hole)],h=Number(hole);
 return {
 'Drill bit':tool('bit',{length:1,od:h,id:null},'Cuts the rock. It is always at the very bottom.'),
 'Mud motor':tool('motor',{length:30,od:s.motor,id:null},'Turns the bit using mud flow. A bent housing lets the driller steer.'),
 'Stabilizer':tool('stab',{length:5,od:h-.25,id:s.id},'Blades nearly touch the hole wall. It centres the BHA and controls direction.'),
 'MWD tool':tool('mwd',{length:30,od:s.mwd,id:s.id},'Measurement while drilling: sends inclination and direction to surface.'),
 'Drill collar':tool('collar',{length:30,od:s.dc,id:s.id},'A thick, heavy pipe. It gives the weight that pushes the bit into the rock.'),
 'Drilling jar':tool('jar',{length:30,od:s.dc,id:s.id},'Delivers a hammer blow up or down to free stuck pipe.'),
 'Crossover':tool('xo',{length:3,od:s.dc,id:s.id},'A short joint that connects two different thread types.'),
 'HWDP':tool('hwdp',{length:90,od:s.hwdp,id:s.hwdp===5?3:2.25},'Heavy-weight drill pipe: a step between stiff collars and flexible drill pipe.')
 };
}
export const tools=toolsFor('8.5');
export const presets=[
 {name:'Straight hole (packed)',why:'Stabilizers close together make a stiff BHA that tends to keep the hole going the way it already is.',list:['Drill bit','Stabilizer','Drill collar','Stabilizer','Drill collar','Stabilizer','Drill collar','Drilling jar','HWDP']},
 {name:'Drop angle (pendulum)',why:'With no stabilizer near the bit, the collars hang like a pendulum and pull the bit back towards vertical.',list:['Drill bit','Drill collar','Drill collar','Stabilizer','Drill collar','Drilling jar','HWDP']},
 {name:'Build angle (fulcrum)',why:'A stabilizer just above the bit acts as a pivot. The collars above it bend, which tilts the bit upwards.',list:['Drill bit','Stabilizer','Drill collar','Drill collar','Drill collar','Stabilizer','Drilling jar','HWDP']},
 {name:'Directional (motor + MWD)',why:'The motor steers and the MWD tool reports where the hole is going.',list:['Drill bit','Mud motor','Stabilizer','MWD tool','Drill collar','Drill collar','Drilling jar','HWDP']}
];
export const build=(p,hole='8.5')=>p.list.map(name=>({name,...toolsFor(hole)[name].size}));
export function advice(rows,hole='8.5'){
 const has=n=>rows.some(r=>r.name===n),out=[];
 if(rows[0]?.name!=='Drill bit')out.push('The bit should be the bottom item.');
 if(rows.filter(r=>r.name==='Drill bit').length>1)out.push('There is more than one bit.');
 if(!has('Drill collar'))out.push('No drill collar: there is little weight to put on the bit.');
 if(!has('Drilling jar'))out.push('No jar: freeing stuck pipe would be harder.');
 if(rows.some(r=>r.name!=='Drill bit'&&r.od>=Number(hole)))out.push('A tool is as wide as the hole or wider.');
 return out.length?out:['The basic items are there: bit at the bottom, drill collars and a jar.'];
}
