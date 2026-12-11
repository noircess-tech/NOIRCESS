export const appearanceModes = ['system', 'light', 'dark'];
export function validAppearance(value) {
  return appearanceModes.includes(value) ? value : 'system';
}
export function routeIsActive(pathname, href) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
}
export function entryId(value) {
  return value.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function normalized(value) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
export function findResults(index, query, limit = 12) {
  const q = normalized(query);
  if (!q) return index.filter(item => item.kind === 'page').slice(0, limit);
  const terms = q.split(/\s+/);
  return index.map((item, order) => {
    const title = normalized(item.title);
    const haystack = normalized(item.title + ' ' + item.description);
    if (!terms.every(term => haystack.includes(term))) return null;
    const score = (title === q ? 100 : title.startsWith(q) ? 50 : title.includes(q) ? 25 : 0) + terms.filter(term => title.includes(term)).length * 5;
    return { item, score, order };
  }).filter(Boolean).sort((a,b)=>b.score-a.score || a.order-b.order).slice(0, limit).map(result=>result.item);
}
