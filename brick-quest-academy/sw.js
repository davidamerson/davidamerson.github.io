const CACHE='brick-quest-academy-bc657599b597';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./narration-79320b64a6.js',...["./nj-nya-8dda041a5c.glb","./nj-morro-702605d0bb.glb","./nj-kai-kd-f91dd58854.glb","./nj-jay-7d7a9795bb.glb","./nj-cole-4129d1a40c.glb","./nj-zane-a489406012.glb","./nj-wu-5dd45649cf.glb","./nj-lloyd-kd-8c44ebeed5.glb","./nj-samukai-2190b5e988.glb","./nj-lloyd-v2-fcd963d56c.glb","./nj-cole-earth-b49f746d82.glb","./nj-kai-drifter-27eb07ffbd.glb","./nj-lloyd-first-de0c934f1b.glb","./nj-techno-26f65f3aeb.glb","./nj-jay-zx-86110c74c4.glb","./nj-young-271f9e6b52.glb","./nj-cole-zx-342b23db22.glb","./nj-kai-fire-25a654e355.glb","./nj-zane-zx-513331ae1f.glb","./nj-jay-bolt-5bc49b1acc.glb","./nj-kai-custom-a8b5b551d1.glb","./nj-zane-custom-3f8060f985.glb","./nj-deepstone-c3a21dba4d.glb","./nj-skeleton-d254514a3b.glb","./nj-samukai-block-95c84e8dbd.glb"]];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(names=>Promise.all(names.filter(name=>name.startsWith('brick-quest-academy-')&&name!==CACHE).map(name=>caches.delete(name))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).catch(()=>caches.open(CACHE).then(cache=>cache.match('./index.html'))));
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache=>cache.match(request)).then(saved=>saved||fetch(request)));
});
