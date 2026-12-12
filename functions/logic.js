/* Calculs purs, testables sans Firebase. */
const arr = a => (Array.isArray(a) ? a.filter(x => typeof x === 'string') : []);
/* Prénoms que ce parent vient d'ajouter à ses oui et que l'autre avait déjà dits oui. */
function newMatches(beforeYes, afterYes, partnerYes) {
  const was = new Set(arr(beforeYes)), p = new Set(arr(partnerYes));
  return arr(afterYes).filter(n => !was.has(n) && p.has(n));
}
function matchText(name, m) {
  const who = String(name || "L'autre parent").slice(0, 30);
  if (m.length === 1) return `${who} a aussi dit oui à ${m[0]}`;
  return `${who} a aussi dit oui à ${m.slice(0, 3).join(', ')}${m.length > 3 ? ` et ${m.length - 3} autres` : ''}`;
}
module.exports = { newMatches, matchText };
