// Bump this cache version on EVERY RefIQ publish, including content-only releases.
const CACHE='refiq-core-v37.0-quiz1';
const CORE=['/index.html','/styles.css','/data.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(CORE.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('refiq-core-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;const path=u.pathname==='/'?'/index.html':u.pathname;if(!CORE.includes(path))return;e.respondWith((async()=>{let live;try{live=await fetch(r,{cache:'no-store'})}catch(error){const cached=await (await caches.open(CACHE)).match(path);if(cached)return cached;throw error}if(live.ok){try{await (await caches.open(CACHE)).put(path,live.clone())}catch{}}return live})())});
