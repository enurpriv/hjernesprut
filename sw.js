// Tjenestearbeider: gjør at Hjernesprut kan installeres som app.
// Henter alltid nyeste versjon fra nettet, og bruker lagret kopi hvis nettet mangler.
// (Selve tale-til-tekst trenger likevel nett, fordi den gjøres hos Google.)
const LAGER = "hjernesprut-v1-0";
const FILER = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(LAGER).then(c => c.addAll(FILER)));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(svar => {
        const kopi = svar.clone();
        caches.open(LAGER).then(c => c.put(e.request, kopi));
        return svar;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
