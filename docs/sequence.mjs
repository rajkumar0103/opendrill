// Use stable saved identifiers. The route order is independent of the two source indexes.
export const stages = [
 ['Petroleum fundamentals','How a well is built, field units and basic fluid mechanics',['drilling-lifecycle','01-units-pressure-density','02-fluid-mechanics',3]],
 ['Exploration & geoscience','Petroleum systems, rock properties and log interpretation',['04-petroleum-geology','05-reservoir-rock-and-petrophysics',2,27],['case','Interpret the Sable well']],
 ['Reservoir engineering','Fluid properties, reserves and reservoir behaviour',['03-thermodynamics-and-pvt','06-reservoir-engineering','14-well-testing-and-formation-evaluation'],['visual-lab#darcy','Explore Darcy flow']],
 ['Drilling engineering','Rig systems, well design, hydraulics and the drillstring',[1,4,5,'07-drilling-engineering','07a-rig-site-deep-dive',7,8,9,'07b-drilling-calculations','07c-drilling-calculations-set-2','07d-drilling-calculations-set-3',10,11,12,13,14,15,'08-drilling-fluids-and-hydraulics','08x-drilling-fluids-workbook',16,'12-directional-drilling','12a-directional-drilling-expanded','12x-directional-drilling-workbook',17,18,'09-casing-cementing-wellhead','09x-casing-cementing-workbook',20,21,22,23,24,'13-drilling-problems','13x-drilling-problems-workbook',25,26],['rig3d','Explore the virtual rig']],
 ['Completions & well services','Completion equipment, testing and intervention',[30],['construction','Follow an example well']],
 ['Production engineering','Production methods, inflow and well performance',['11-completions-and-production'],['forecast','Compare production models']],
 ['Surface facilities','Introduction to surface equipment and processing through selected reading',[],['references#ref-046','Study oil and gas processing']],
 ['Well integrity & abandonment','Barriers and well control. See chapter 30 for abandonment.',[19,'10-well-control','10x-well-control-workbook'],['learn#chapter-30','Review the abandonment overview']],
 ['HSE','Safety and human factors',[6]],
 ['Petroleum economics','Well planning, reserves and economics',[28,'15-reserves-and-economics','15x-reserves-and-economics-workbook']],
 ['Digital engineering','Performance analysis, automation and field practice',[29,31,'16-field-technical-engineering'],['ddr','Analyse drilling activity']]
];

export function urlFor(item){
 return typeof item==='string'?'./lessons.html#lesson-'+item:'./learn.html#chapter-'+item;
}
export const order=stages.flatMap(stage=>stage[2]);
export function adjacent(item,direction){
 const i=order.indexOf(item);
 return order[i+direction]===undefined?'./academy.html':urlFor(order[i+direction]);
}
