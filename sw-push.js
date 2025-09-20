// Push event → tampilkan notifikasi
self.addEventListener("push", event => {
  console.log("📩 Push event received");

  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = {
      title: "Notifikasi",
      options: { body: event.data.text() }
    };
  }

  const title = data.title || "Notifikasi Baru";
  const options = {
    body: data.options?.body || "Anda mendapat notifikasi baru",
    badge: "/icon-152.png",
    data: data.options?.data || { url: "/" }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Klik notifikasi → buka URL
self.addEventListener("notificationclick", event => {
  console.log("🔔 Notifikasi diklik:", event.notification);

  event.notification.close();
  const targetUrl = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(windowClients => {
      for (let client of windowClients) {
        if (client.url.includes(targetUrl) && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "test-push") {
    console.log("📩 Service Worker terima test-push message:", event.data);

    self.registration.showNotification("Test Notifikasi 🚀", {
      body: "Notif ini muncul langsung dari SW (manual trigger)",
      icon: "/icons/icon-192.png"
    });
  }
});