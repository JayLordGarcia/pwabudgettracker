const CACHE_NAME = "allowance-app"
const FILES_TO_CACHE = ["/index.html","/style.css","/script.js","/manifest.json"]
self.addEventListener("install", event => {
event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE)))
self.skipWaiting()
})
self.addEventListener("activate", event => {
event.waitUntil(self.clients.claim())
})
self.addEventListener("fetch", event => {
event.respondWith(caches.match(event.request).then(response => {
return response || fetch(event.request).catch(() => {
if(event.request.mode==="navigate"){return caches.match("/index.html")}
})
}))
})