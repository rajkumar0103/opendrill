export const levels=['Foundation','Introductory','Core','Applied','Advanced','Specialist'];
export const key='opendrill.curriculum.saved.v1';
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function validate(catalogue,pathways){
 const rows=catalogue.chapters;
 if(!Array.isArray(rows)||!Array.isArray(pathways.starters))throw Error('Missing curriculum records');
 const byId=new Map();
 for(const c of rows){
  if(!/^C-D\d+-\d{3}$/.test(c.id)||byId.has(c.id)||!Number.isInteger(c.level)||c.level<0||c.level>5||!Number.isFinite(c.hours)||c.hours<=0||!Array.isArray(c.prerequisites)||!Array.isArray(c.objectives)||!['draft','planned'].includes(c.status)||c.published!==false||c.independently_reviewed!==false)throw Error('Invalid record: '+c.id);
  byId.set(c.id,c);
 }
 const active=new Set(),done=new Set();
 function visit(id){
  if(active.has(id))throw Error('Prerequisite cycle: '+id);
  if(done.has(id))return;
  const c=byId.get(id);if(!c)throw Error('Unknown prerequisite: '+id);
  active.add(id);for(const p of c.prerequisites)visit(p);active.delete(id);done.add(id);
 }
 for(const id of byId.keys())visit(id);
 for(const p of pathways.starters)for(const c of p.chapters){if(!byId.has(c.id)||!c.helpful_first.every(id=>byId.has(id)))throw Error('Invalid pathway: '+p.career)}
 return byId;
}
export function filter(rows,{query='',domain='',level='',status='',saved=false}={},bookmarks=new Set()){
 const q=query.trim().toLowerCase();
 return rows.filter(c=>(!q||[c.title,c.id,c.domain_name,...c.objectives].join(' ').toLowerCase().includes(q))&&(!domain||c.domain===domain)&&(level===''||c.level===Number(level))&&(!status||c.status===status)&&(!saved||bookmarks.has(c.id)));
}
export function route(hash){
 const h=hash.replace(/^#\/?/,'');const m=h.match(/^chapter\/(C-D\d+-\d{3})$/);
 return m?{view:'chapter',id:m[1]}:{view:['pathways','saved'].includes(h)?h:h?'missing':'catalogue'};
}
export function readSaved(store){try{const v=JSON.parse(store.getItem(key));return new Set(Array.isArray(v)?v.filter(id=>typeof id==='string'):[])}catch{return new Set()}}
export function writeSaved(store,ids){try{store.setItem(key,JSON.stringify([...ids]));return true}catch{return false}}
export function prerequisites(ids,byId){
 const roots=new Set(ids),out=new Set();
 function visit(id){for(const p of byId.get(id).prerequisites)if(!out.has(p)){out.add(p);visit(p)}}
 ids.forEach(visit);return [...out].filter(id=>!roots.has(id));
}
