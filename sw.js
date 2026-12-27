// Garde le jeu sur l'appareil pour qu'il marche sans réseau.
// À chaque mise à jour : augmenter VERSION, et le ?v= dans index.html (même numéro).
const VERSION = 3;
const CACHE = `pendu-v${VERSION}`;
const FICHIERS = [
  "./",
  `style.css?v=${VERSION}`,
  `jeu.js?v=${VERSION}`,
  "langues/fr.json",
  "langues/en.json",
  "langues/es.json",
  "polices/grandstander.woff2",
  "icone.svg",
  "manifest.webmanifest",
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" })))));
});

// D'autres jeux partagent cbesse.net : on n'efface que nos anciens caches.
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((cles) => Promise.all(cles.filter((c) => c.startsWith("pendu-") && c !== CACHE).map((c) => caches.delete(c))))
    .then(() => self.clients.claim()));
});

// Cache d'abord : ça ouvre tout de suite, même avec un mauvais wifi.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cle = e.request.mode === "navigate" ? "./" : e.request;
    const garde = await cache.match(cle);
    if (garde) return garde;
    const reponse = await fetch(e.request);
    if (reponse.ok) cache.put(cle, reponse.clone());
    return reponse;
  })());
});
