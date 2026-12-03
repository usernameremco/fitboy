// Fitboy service worker: de pagina zelf eerst van internet (zodat updates meteen binnenkomen), de rest uit de bewaarde kopie.
const V="fitboy-v25";
const CORE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./apple-touch-icon.png","./fitboy.txt","./body_blauw.jpg","./Ch42_1001_Normal.jpg","./Ch42_1001_Glossiness.jpg","./Ch42_1001_Specular.jpg","./Ch42_1002_Diffuse.png",
 "./jumping_jacks_2.txt","./air_squat.txt","./push_up.txt","./situps.txt","./burpee.txt"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const put=(r,res)=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 const page=r.mode==="navigate"||/\/(index\.html)?(\?.*)?$/.test(new URL(r.url).pathname+new URL(r.url).search)&&new URL(r.url).origin===location.origin;
 if(page){e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>put(r,res)).catch(()=>caches.match(r).then(h=>h||caches.match("./index.html"))));return;}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>put(r,res)).catch(()=>hit)));});
