//Asignar nombre y version de cache
const CACHE_NAME = "v1_cache_my_pwa";

//Archivos a cachear en la aplicacion
var urlsToCache = [
    "./",  
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./img/progra_symbol_16x16.png",
    "./img/progra_symbol_32x32.png",
    "./img/progra_symbol_64x64.png",
    "./img/progra_symbol_96x96.png",
    "./img/progra_symbol_128x128.png",
    "./img/progra_symbol_144x144.png",
    "./img/progra_symbol_192x192.png",
    "./img/progra_symbol_256x256.png",
    "./img/progra_symbol_384x384.png",
    "./img/progra_symbol_512x512.png",
    "./img/progra_symbol_1024x1024.png"
];

//Evento install
self.addEventListener("install", e => {
    e.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            return cache.addAll(urlsToCache)
            .then(() => {
                self.skipWaiting()
            });
        })
        .catch(err => console.log("Cache registration failed: ", err))
    );
});

//Evento activate
self.addEventListener("activate", e => {
    const cacheWhitelist = [CACHE_NAME];   
    e.waitUntil(
        caches.keys()
        .then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
        .then(() => self.clients.claim())
    );
});

//Evento fetch
self.addEventListener("fetch", e => {
    e.respondWith(
        //Responde con los recursos en cache
        caches.match(e.request)
        .then(response => {
            if (response) {
                //Si hay respuesta en cahe, se devuelve la respuesta
                return response;
            }
            //Si no hay respuesta en cache, se hace la peticion a la url
            return fetch(e.request);
        })
    );
});