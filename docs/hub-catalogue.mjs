// One catalogue for every calculator on the Calculators page, grouped by engineering discipline.
// The 22 hydraulics and torque-and-drag tools and the 24 service calculators keep their own interfaces.
// Everything else (13 subsurface lessons plus the extra models) is listed here and drawn as the same kind of card.
import {models as base} from './subsurface.mjs';
import {extraModels,disciplines,fmt} from './extra-models.mjs';
import {calculators} from './calculators.mjs';
import {serviceCalcs} from './service-calcs.mjs';
export {disciplines,fmt};
const baseDiscipline={density:'geology',shale:'geology',archie:'geology',bo:'reservoir',rs:'reservoir',stoiip:'reservoir',giip:'reservoir',recovery:'reservoir',horner:'reservoir',drawdown:'reservoir',pi:'production','water-cut':'production',gor:'production'};
export const hubModels=[
 ...base.map(m=>({...m,discipline:baseDiscipline[m.id],lab:'./subsurface.html#'+m.id})),
 ...extraModels
];
export const DRILLING_CORE=calculators.length;
export const DRILLING_SERVICE=serviceCalcs.length;
export const byDiscipline=id=>hubModels.filter(m=>m.discipline===id);
export const counts=()=>Object.fromEntries(disciplines.map(d=>[d.id,byDiscipline(d.id).length+(d.id==='drilling'?DRILLING_CORE+DRILLING_SERVICE:0)]));
export const total=()=>Object.values(counts()).reduce((a,b)=>a+b,0);
