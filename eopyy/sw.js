// Η εφαρμογή μεταφέρθηκε στο /eopyy/. Αυτός ο service worker απεγκαθιστά τον εαυτό του.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(self.registration.unregister().then(()=>self.clients.matchAll()).then(cs=>cs.forEach(c=>c.navigate('/eopyy/'))))});
