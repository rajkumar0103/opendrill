// Conceptual field geometry only; dimensions and stages are illustrative.
export const bounds={x:9,z:5.6,bottom:-6.9,sea:0.05};
export const lifecycle=[
 {name:"Exploration",description:"Map geological structures and investigate possible traps. Survey paths indicate the concept of subsurface imaging.",stage:"geology"},
 {name:"Appraisal",description:"An appraisal well and reservoir interval illustrate how geological uncertainty is investigated.",stage:"reservoir"},
 {name:"Drilling",description:"Onshore and offshore rigs connect surface operations with the subsurface. The visible well paths are conceptual, not well designs.",stage:"drilling"},
 {name:"Completion",description:"The well is prepared for production; highlighted lower intervals represent the connection to reservoir rock.",stage:"drilling"},
 {name:"Production",description:"Illustrative flow travels toward surface facilities. Actual recovery and rates depend on field-specific engineering.",stage:"production"},
 {name:"Abandonment",description:"Rigs and flowing particles are removed, representing the end of producing life. Well integrity and restoration remain essential.",stage:"production"}
];
export function terrain(x,z){
 const shore=1.2+0.44*Math.sin(z*.7);
 const land=1/(1+Math.exp((x-shore)*2));
 const hills=1.08*Math.exp(-((x+6.4)**2*.24+(z+2.3)**2*.18))+.62*Math.exp(-((x+3.8)**2*.46+(z+3.3)**2*.28));
 return -1.15+land*(1.55+hills+.16*Math.sin(x*1.3+z*.5)+.1*Math.cos(z*2+x*.4))-.16*(1-land)*Math.sin(x*.7+z*.4);
}
export const layerFractions=[0,.14,.28,.42,.55,.65,.78,.88,1];
export function layerHeight(x,z,i){const t=layerFractions[i];return terrain(x,z)*(1-t)+bounds.bottom*t+(Math.sin(x*.49+z*.27)*.46+Math.sin(x*.88-z*.25)*.13)*Math.sin(Math.PI*t);}
export function normalizePhase(value){const n=Number(value);return Number.isFinite(n)?Math.max(0,Math.min(lifecycle.length-1,Math.round(n))):2;}
