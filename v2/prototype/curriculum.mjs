// Development-only curriculum adapter for Batch 2 reconstructed records.
export function buildCatalogue(curriculum, manifest) {
  if (!Array.isArray(curriculum.chapters) || !Array.isArray(manifest.chapters)) throw new Error('Missing chapter arrays');
  const byId = new Map();
  for (const c of curriculum.chapters) {
    if (!/^C-D\d+-\d{3}$/.test(c.id) || byId.has(c.id)) throw new Error('Invalid or duplicate chapter ID: '+c.id);
    if (!Number.isInteger(c.level) || c.level<0 || c.level>5 || !Array.isArray(c.prerequisites)) throw new Error('Invalid metadata: '+c.id);
    byId.set(c.id,c);
  }
  const active=new Set(), visited=new Set();
  function visit(id) {
    if(active.has(id)) throw new Error('Dependency cycle: '+id);
    if(visited.has(id)) return;
    if(!byId.has(id)) throw new Error('Missing prerequisite: '+id);
    active.add(id);
    for(const p of byId.get(id).prerequisites) visit(p);
    active.delete(id);visited.add(id);
  }
  for(const id of byId.keys()) visit(id);
  const drafts=new Map();
  for(const d of manifest.chapters) {
    if(!byId.has(d.id)||drafts.has(d.id)||d.published!==false||d.independently_reviewed!==false) throw new Error('Unexpected draft manifest record: '+d.id);
    drafts.set(d.id,d);
  }
  return [...byId.values()].map(c=>({id:c.id,title:c.title,domain:c.domain,level:c.level,hours:c.hours,prerequisites:[...c.prerequisites],status:drafts.has(c.id)?'draft':'planned',published:false}));
}
export function filterCatalogue(records,{domain='',level='',query=''}={}) {
  const q=query.trim().toLowerCase();
  return records.filter(c=>(!domain||c.domain===domain)&&(level===''||c.level===Number(level))&&(!q||(c.title+' '+c.id).toLowerCase().includes(q)));
}
