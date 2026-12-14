/* Template for tools/package.py. Never intercept another project on this host. */
const NAME='korea-living-guide-v3-';
const CACHE=NAME+'64da209d2493aa59';
const URLS=[
 "calculator/index.html",
 "data/costs.csv",
 "data/equipment.csv",
 "data/market.csv",
 "data/market2.csv",
 "data/mobility.csv",
 "data/regions.csv",
 "data/rents.csv",
 "diagrams/house.png",
 "diagrams/map.png",
 "diagrams/systems.png",
 "guide/actions.js",
 "guide/art/app-192.png",
 "guide/art/app-512.png",
 "guide/art/badge.svg",
 "guide/art/cabin.webp",
 "guide/art/plan-10.svg",
 "guide/art/plan-15.svg",
 "guide/art/plan-6.svg",
 "guide/art/valley.webp",
 "guide/audio/blackout.mp3",
 "guide/audio/co.mp3",
 "guide/audio/cold.mp3",
 "guide/audio/fire.mp3",
 "guide/audio/flood.mp3",
 "guide/audio/heat.mp3",
 "guide/audio/no-water.mp3",
 "guide/audio/quake.mp3",
 "guide/audio/signal.mp3",
 "guide/audio/slide.mp3",
 "guide/audio/wildfire.mp3",
 "guide/calculators.js",
 "guide/films.js",
 "guide/films/food.vtt",
 "guide/films/food.webp",
 "guide/films/help.vtt",
 "guide/films/help.webp",
 "guide/films/power.vtt",
 "guide/films/power.webp",
 "guide/films/room.vtt",
 "guide/films/room.webp",
 "guide/films/site.vtt",
 "guide/films/site.webp",
 "guide/films/water.vtt",
 "guide/films/water.webp",
 "guide/icons.js",
 "guide/library.js",
 "guide/lucide-license.txt",
 "guide/manifest.webmanifest",
 "guide/model.js",
 "guide/site.js",
 "guide/style.css",
 "guide/ui.js",
 "guide/weather.js",
 "index.html",
 "offgrid/battery.png",
 "offgrid/cover.png",
 "offgrid/daejeon.csv",
 "offgrid/gravity.png",
 "offgrid/index.html",
 "offgrid/layout.png",
 "offgrid/parts.csv",
 "offgrid/rain.png",
 "offgrid/solar.png",
 "tools/check.cjs",
 "tools/offline-files.txt"
];
const OPTIONAL=[
 "guide/films/food.mp4",
 "guide/films/help.mp4",
 "guide/films/power.mp4",
 "guide/films/room.mp4",
 "guide/films/site.mp4",
 "guide/films/water.mp4",
 "guide/print/first.pdf",
 "guide/print/home.pdf",
 "guide/print/systems.pdf",
 "offgrid/field-guide.pdf",
 "output/pdf/korea-living-guide.pdf"
];
const absolute=p=>new URL(p,self.registration.scope).href;
const ASSETS=new Set([...URLS,...OPTIONAL].map(absolute));
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  for(let i=0;i<URLS.length;i+=8){
   await cache.addAll(URLS.slice(i,i+8).map(p=>new Request(absolute(p),{cache:'reload',credentials:'same-origin'})));
  }
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(NAME)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('message',event=>{
 const port=event.ports[0],cmd=event.data?.cmd;
 if(!port||!['check','pin','unpin'].includes(cmd))return;
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  let ready=0;
  try{
   for(const asset of OPTIONAL){
    const href=absolute(asset);
    if(cmd==='unpin')await cache.delete(href);
    else{
     const exists=await cache.match(href);
     if(!exists&&cmd==='pin')await cache.add(new Request(href,{cache:'reload',credentials:'same-origin'}));
     if(exists||cmd==='pin')ready++;
    }
    if(cmd==='pin')port.postMessage({ready,total:OPTIONAL.length});
   }
   port.postMessage({ready,total:OPTIONAL.length,done:true});
  }catch(e){port.postMessage({ready,total:OPTIONAL.length,error:true,done:true})}
 })());
});
async function part(response,range){
 const m=range.match(/^bytes=(\d*)-(\d*)$/);
 if(!m)return response;
 const bytes=await response.arrayBuffer(),size=bytes.byteLength;
 const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
 const end=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;
 if(start>=size||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(bytes.slice(start,end+1),{status:206,headers:{
  'Content-Type':response.headers.get('Content-Type')||'audio/mpeg',
  'Content-Range':'bytes '+start+'-'+end+'/'+size,
  'Accept-Ranges':'bytes','Content-Length':String(end-start+1)
 }});
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const u=new URL(req.url);u.search='';u.hash='';
 const key=u.href===self.registration.scope?absolute('index.html'):u.href;
 if(!ASSETS.has(key))return;
 event.respondWith((async()=>{
  const cached=await (await caches.open(CACHE)).match(key);
  if(!cached)return fetch(req);
  const range=req.headers.get('Range');
  return range?part(cached,range):cached;
 })());
});
