/* Notifications de Petit Nom : prévient l'autre parent d'un match, et les parents d'un vote de la famille. */
const { onDocumentWritten, onDocumentCreated } = require('firebase-functions/v2/firestore');
const { setGlobalOptions } = require('firebase-functions/v2');
const admin = require('firebase-admin');
const { newMatches, matchText } = require('./logic');

admin.initializeApp();
setGlobalOptions({ region: 'europe-west1', maxInstances: 5 });
const db = admin.firestore();
const APP = 'https://strafff.github.io/petit-nom/';

async function notify(uid, title, body) {
  const t = await db.doc('tokens/' + uid).get();
  const token = t.exists && t.data().token;
  if (!token) return;
  try {
    await admin.messaging().send({
      token,
      notification: { title, body },
      webpush: { fcmOptions: { link: APP }, notification: { icon: APP + 'icons/icon-192.png' } }
    });
  } catch (e) {
    if (/registration-token-not-registered|invalid-argument/.test(e.code || '')) await db.doc('tokens/' + uid).delete();
    else console.warn('notify', uid, e.code || e);
  }
}

/* Un parent vient d'ajouter des oui : l'autre parent est prévenu des nouveaux prénoms en commun. */
exports.matchNotif = onDocumentWritten('duo/{uid}', async ev => {
  const before = ev.data.before.exists ? ev.data.before.data() : {};
  const after = ev.data.after.exists ? ev.data.after.data() : null;
  if (!after || !after.code) return;
  const partners = await db.collection('duo').where('code', '==', after.code).limit(8).get();
  await Promise.all(partners.docs.filter(d => d.id !== ev.params.uid).map(d => {
    const m = newMatches(before.yes, after.yes, d.data().yes);
    return m.length ? notify(d.id, "C'est un match !", matchText(after.name, m)) : null;
  }));
});

/* Un proche a voté : les parents du vote sont prévenus (créateur + autre parent relié). */
exports.familyNotif = onDocumentCreated('famille/{id}/v/{u}', async ev => {
  const v = ev.data.data();
  const f = await db.doc('famille/' + ev.params.id).get();
  if (!f.exists) return;
  const owner = f.data().owner;
  const who = String(v.name || 'Un proche').slice(0, 30);
  const body = `${who} a voté pour ${String(v.pick).slice(0, 60)}`;
  const ids = new Set([owner]);
  const mine = await db.doc('duo/' + owner).get();
  if (mine.exists && mine.data().code) {
    const ps = await db.collection('duo').where('code', '==', mine.data().code).limit(8).get();
    ps.docs.forEach(d => { if ((d.data().fam || '') === ev.params.id) ids.add(d.id); });
  }
  ids.delete(ev.params.u);
  await Promise.all([...ids].map(id => notify(id, 'Vote de la famille', body)));
});
