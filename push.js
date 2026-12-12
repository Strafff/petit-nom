/* Notifications de Petit Nom (version hébergée) : abonnement Firebase Cloud Messaging.
   Le jeton est rangé dans tokens/{uid} = {token, code, at} ; la fonction serveur (functions/) s'en sert pour prévenir. */
(function () {
  const V = 'https://www.gstatic.com/firebasejs/10.14.1/';
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function load(u) { return new Promise((ok, ko) => { if (document.querySelector('script[src="' + u + '"]')) return ok(); const t = document.createElement('script'); t.src = u; t.onload = ok; t.onerror = ko; document.head.appendChild(t); }); }
  const P = {
    /* 'off' : pas de config ; 'install' : iPhone, ajouter d'abord à l'écran d'accueil ; 'no' : navigateur sans notifications ;
       'denied' : refusées dans les réglages ; 'on' : actives ; 'ask' : on peut demander */
    state() {
      if (!window.PN_FB || !window.PN_VAPID || !window.firebase) return 'off';
      if (ios && !standalone) return 'install';
      if (!('serviceWorker' in navigator) || !('Notification' in window) || !('PushManager' in window)) return 'no';
      if (Notification.permission === 'denied') return 'denied';
      if (Notification.permission === 'granted' && localStorage.getItem('petitnom.push') === '1') return 'on';
      return 'ask';
    },
    /* À appeler depuis un toucher (obligatoire sur iPhone). */
    async enable(db, uid, code) {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') return false;
      await load(V + 'firebase-messaging-compat.js');
      const reg = await navigator.serviceWorker.register('sw.js');
      const token = await firebase.messaging().getToken({ vapidKey: window.PN_VAPID, serviceWorkerRegistration: reg });
      if (!token) return false;
      await db.doc('tokens/' + uid).set({ token, code: code || '', at: Date.now() });
      localStorage.setItem('petitnom.push', '1');
      return true;
    },
    /* Garde le code de la partie à jour et renouvelle le jeton s'il a changé. */
    async sync(db, uid, code) {
      if (P.state() !== 'on') return;
      try {
        await load(V + 'firebase-messaging-compat.js');
        const reg = await navigator.serviceWorker.register('sw.js');
        const token = await firebase.messaging().getToken({ vapidKey: window.PN_VAPID, serviceWorkerRegistration: reg });
        if (token) await db.doc('tokens/' + uid).set({ token, code: code || '', at: Date.now() });
      } catch (e) { console.warn('push', e); }
    }
  };
  window.PNPush = P;
})();
