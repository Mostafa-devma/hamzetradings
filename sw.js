/* Hamze General Trading service worker: works offline and loads fast on weak connections.
   Pages, CSS and JS: network first (edits show up straight away), cache as fallback.
   Images and fonts: cache first. Bump VERSION to clear old caches. */
const VERSION = "hamze-v2";
const CORE = ["./", "index.html", "css/styles.css", "js/main.js", "manifest.webmanifest", "images/logo.webp", "images/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const cacheFirst = async (req) => {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") (await caches.open(VERSION)).put(req, res.clone());
  return res;
};

const networkFirst = async (req) => {
  try {
    const res = await fetch(req);
    if (res.ok) (await caches.open(VERSION)).put(req, res.clone());
    return res;
  } catch {
    return (await caches.match(req, { ignoreSearch: true })) || caches.match("index.html");
  }
};

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  // Video is streamed in ranges (206), which the Cache API can't store: let the browser handle it
  if (req.destination === "video" || req.destination === "audio" || req.headers.has("range")) return;
  const url = new URL(req.url);
  const isFont = url.hostname.endsWith("fonts.gstatic.com") || url.hostname.endsWith("fonts.googleapis.com");
  if (req.destination === "image" || isFont) e.respondWith(cacheFirst(req));
  else if (url.origin === location.origin) e.respondWith(networkFirst(req));
});
