/* Template for tools/package.py. Never intercept another project on this host. */
const NAME='korea-living-guide-v3-';
const CACHE=NAME+'__REVISION__';
const URLS=__FILES__;
const OPTIONAL=__OPTIONAL__;
const HASHES=__MEDIA_HASHES__;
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
// Preserve the visitor's offline choice across text-only revisions.
// Copy only matching published assets. Never fetch optional files in the background.
async function copySavedMedia(key){
 const older=await caches.open(key),latest=await caches.open(CACHE);
 for(const path of OPTIONAL){
  const url=absolute(path),stored=await older.match(url);
  if(!stored||stored.status!==200||await latest.match(url))continue;
  const hash=await crypto.subtle.digest('SHA-256',await stored.clone().arrayBuffer());
  const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
  if(hex===HASHES[path])await latest.put(url,stored);
 }
}
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(NAME)&&key!==CACHE){
   try{await copySavedMedia(key)}catch{ /* Storage can be unavailable. Leave core instructions accessible. */ }
   await caches.delete(key);
  }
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
