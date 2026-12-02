// Fitboy service worker: bewaart de app, het figuur en de animaties, zodat alles ook zonder internet werkt.
const V="fitboy-v1";
const CORE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./apple-touch-icon.png","./fitboy.txt","./body_blauw.jpg","./Ch42_1001_Normal.jpg","./Ch42_1001_Glossiness.jpg","./Ch42_1001_Specular.jpg","./Ch42_1002_Diffuse.png",
 "./jumping_jacks_2.txt","./air_squat.txt","./push_up.txt","./situps.txt","./burpee.txt"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>hit)));});
