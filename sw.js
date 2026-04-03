const CACHE_NAME = 'botella-v1';
// Lista de archivos que quieres que funcionen sin internet
const ASSETS = [
  './',
  './index.html',
  './sugerencias_botella.js',
  './logica_sugerencias.js',
  './manifest.json',
  './icono.png'
];

// Instalar y guardar archivos en la memoria del celular
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Recuperar los archivos de la memoria cuando no hay conexión
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});