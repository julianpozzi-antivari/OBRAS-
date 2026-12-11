/* Service worker: guarda la app en el dispositivo para usarla sin internet. Cambiar VERSION al publicar una actualización. */
const VERSION='obras-v1.1.0';
const CORE=['./','./index.html','./manifest.webmanifest','./lib/xlsx.full.min.js',
  './fonts/barlow-latin-400-normal.woff2','./fonts/barlow-latin-500-normal.woff2','./fonts/barlow-latin-600-normal.woff2',
  './fonts/barlow-condensed-latin-500-normal.woff2','./fonts/barlow-condensed-latin-600-normal.woff2','./fonts/barlow-condensed-latin-700-normal.woff2',
  './icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
const EXTRA=['./ejemplo/ejemplo.json','./ejemplo/f1.jpg','./ejemplo/f2.jpg','./ejemplo/f3.jpg','./ejemplo/f4.jpg','./ejemplo/f5.jpg','./ejemplo/f6.jpg','./ejemplo/f7.jpg','./ejemplo/f8.jpg','./ejemplo/f9.jpg'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(async c=>{await c.addAll(CORE);try{await c.addAll(EXTRA)}catch(err){}}));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res;
  }).catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error())));
});
