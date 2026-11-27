self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const chave of await caches.keys()) await caches.delete(chave);
      await self.registration.unregister();
      for (const cliente of await self.clients.matchAll({ type: "window" })) cliente.navigate(cliente.url);
    })(),
  );
});
