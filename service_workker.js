const CACHE_NAME = "welltrack-v1";
const files = ["./", "./index.html", "./index.css", "./manifest.json", "./iconwelltrack.png"];

self.addEventListener("install", function(e) {
    e.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(files);
        })
    );
});

self.addEventListener("fetch", function(e) {
    e.respondWith(
        caches.match(e.request).then(function(response) {
            return response || fetch(e.request);
        })
    );
});

