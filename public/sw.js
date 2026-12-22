// Still He Moves service worker. It only exists so phones offer "Install app".
// It caches nothing: every page and story always comes fresh from the network.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
