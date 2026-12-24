// Preserve bookmarked sections from the former all-in-one homepage.
const routes = {
 'field-tour':'field.html#field-tour','field-lab':'field.html#field-lab',
 'field-telemetry':'field.html#field-telemetry','zone-industry':'industry.html',
 'industry-news':'industry.html','zone-tools':'tools.html',platform:'tools.html',
 'zone-learn':'academy.html',study:'academy.html',goals:'academy.html',
 'learning-scope':'academy.html',disciplines:'academy.html#disciplines',
 'zone-practise':'tools.html','zone-reference':'references.html',
 calculators:'calculators.html#calc-0','calculator-section':'calculators.html#calculator-section'
};
function redirect(){
 const id=location.hash.slice(1);
 if(Object.hasOwn(routes,id))location.replace('./'+routes[id]);
}
redirect();
window.addEventListener('hashchange',redirect);
