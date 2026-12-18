// Αποθηκεύει μόνο τα αρχεία της εφαρμογής για χρήση χωρίς ίντερνετ.
// Δεν βλέπει και δεν στέλνει ποτέ τα οικονομικά δεδομένα.
const V='eopyy-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
// Σβήνει μόνο παλιές δικές της εκδόσεις, όχι την cache του Ταμείου.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('eopyy-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // Πρώτα δίκτυο (για ενημερώσεις), αλλιώς αποθηκευμένο αντίγραφο.
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(ca=>ca.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
