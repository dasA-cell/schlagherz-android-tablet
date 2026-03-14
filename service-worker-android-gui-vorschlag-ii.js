const CACHE='schlagherz-android-gui-vorschlag-ii-v1-cache';
const APP_SHELL=[
  './',
  './schlagherz_android_tablet_v24_gui_vorschlag_ii.html?v=1',
  './manifest-android-gui-vorschlag-ii.webmanifest?v=1',
  './icon-192.svg',
  './icon-512.svg'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP_SHELL))); self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(
    caches.match(e.request).then(cached=>cached||fetch(e.request).then(r=>{
      const copy=r.clone();
      caches.open(CACHE).then(c=>c.put(e.request,copy));
      return r;
    }).catch(()=>caches.match('./schlagherz_android_tablet_v24_gui_vorschlag_ii.html?v=1')))
  );
});
