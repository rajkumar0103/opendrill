// Plain-language tool descriptions and fictional example strings for an 8½ in hole.
const tool=(kind,length,od,id,what)=>({kind,what,size:{length,od,id}});
export const tools={
 'Drill bit':tool('bit',1,8.5,null,'Cuts the rock. It is always at the very bottom.'),
 'Mud motor':tool('motor',30,6.75,null,'Turns the bit using mud flow. A bent housing lets the driller steer.'),
 'Stabilizer':tool('stab',5,8.25,2.8,'Has blades that touch the hole wall. It keeps the BHA centred and controls direction.'),
 'MWD tool':tool('mwd',30,6.75,3,'Measurement while drilling: sends inclination and direction to surface.'),
 'Drill collar':tool('collar',30,6.5,2.8125,'A thick, heavy pipe. It gives the weight that pushes the bit into the rock.'),
 'Drilling jar':tool('jar',30,6.5,2.75,'Delivers a hammer blow up or down to free stuck pipe.'),
 'Crossover':tool('collar',3,6.5,2.8,'A short joint that connects two different thread types.'),
 'HWDP':tool('collar',90,5,3,'Heavy-weight drill pipe: a step between stiff collars and flexible drill pipe.')
};
export const presets=[
 {name:'Straight hole (packed)',why:'Three stabilizers close together make a stiff BHA that tends to keep the hole going the way it already is.',list:['Drill bit','Stabilizer','Drill collar','Stabilizer','Drill collar','Stabilizer','Drill collar','Drilling jar','HWDP']},
 {name:'Drop angle (pendulum)',why:'With no stabilizer near the bit, the collars below the first stabilizer hang like a pendulum and pull the bit back towards vertical.',list:['Drill bit','Drill collar','Drill collar','Stabilizer','Drill collar','Drilling jar','HWDP']},
 {name:'Build angle (fulcrum)',why:'A stabilizer just above the bit acts as a pivot. The collars above it bend, which tilts the bit upwards.',list:['Drill bit','Stabilizer','Drill collar','Drill collar','Drill collar','Stabilizer','Drilling jar','HWDP']},
 {name:'Directional (motor + MWD)',why:'The motor steers and the MWD tool reports where the hole is going.',list:['Drill bit','Mud motor','Stabilizer','MWD tool','Drill collar','Drill collar','Drilling jar','HWDP']}
];
export const build=p=>p.list.map(name=>({name,...tools[name].size}));
export function advice(rows){
 const has=n=>rows.some(r=>r.name===n),out=[];
 if(rows[0]?.name!=='Drill bit')out.push('The bit should be the bottom item.');
 if(rows.filter(r=>r.name==='Drill bit').length>1)out.push('There is more than one bit.');
 if(!has('Drill collar'))out.push('No drill collar: there is little weight to put on the bit.');
 if(!has('Drilling jar'))out.push('No jar: freeing stuck pipe would be harder.');
 if(rows.some(r=>r.name!=='Drill bit'&&r.od>=8.5))out.push('A tool is as wide as the 8½ in hole or wider.');
 return out.length?out:['The basic items are there: bit at the bottom, drill collars and a jar.'];
}
