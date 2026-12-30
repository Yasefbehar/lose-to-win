// Lose to Win service worker - cache version 2026-12-29-oils-butter-cheese-vinegar
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
