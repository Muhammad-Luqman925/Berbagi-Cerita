const API_BASE = "https://story-api.dicoding.dev/v1";
const VAPID_PUBLIC_KEY = "BCCs2eonMI-6H2ctvFaWg-UYdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk";

// ✅ Utility: convert base64 string ke Uint8Array
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  return Uint8Array.from([...rawData].map(char => char.charCodeAt(0)));
}

// ✅ Utility: convert ArrayBuffer ke Base64 string
function arrayBufferToBase64(buffer) {
  if (!buffer) return "";
  return btoa(String.fromCharCode.apply(null, new Uint8Array(buffer)));
}

// ✅ Subscribe user ke push notification
export async function subscribeUser() {
  try {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      alert("Browser tidak mendukung Push Notification!");
      return;
    }

    // ✅ Cek permission
    if (Notification.permission === "default") {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        alert("Izin notifikasi ditolak.");
        return;
      }
    } else if (Notification.permission === "denied") {
      alert("Izin notifikasi diblokir. Silakan ubah di pengaturan browser.");
      return;
    }

    const reg = await navigator.serviceWorker.ready;

    // Buat subscription baru
    const subscription = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
    });

    // ✅ Buat payload aman
    const payload = {
      endpoint: subscription.endpoint,
      keys: {
        p256dh: arrayBufferToBase64(subscription.getKey("p256dh")),
        auth: arrayBufferToBase64(subscription.getKey("auth"))
      }
    };

    console.log("Payload to send:", payload);

    // Kirim ke server Dicoding
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE}/notifications/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    console.log("Subscribe result:", data);

    if (!data.error) {
      localStorage.setItem("isSubscribed", "true");
      alert("Berhasil subscribe notifikasi 🔔");
    } else {
      alert("Gagal subscribe notifikasi!");
    }
  } catch (err) {
    console.error("Subscribe fatal error:", err);
    alert("Terjadi error saat mencoba subscribe.");
  }
}

// ✅ Unsubscribe user
export async function unsubscribeUser() {
  try {
    const reg = await navigator.serviceWorker.ready;
    const subscription = await reg.pushManager.getSubscription();

    if (!subscription) {
      alert("Belum ada subscription aktif.");
      return;
    }

    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE}/notifications/subscribe`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ endpoint: subscription.endpoint })
    });

    const data = await res.json();
    console.log("Unsubscribe result:", data);

    if (!data.error) {
      await subscription.unsubscribe();
      localStorage.setItem("isSubscribed", "false");
      alert("Berhasil unsubscribe notifikasi 🔕");
    } else {
      alert("Gagal unsubscribe notifikasi!");
    }
  } catch (err) {
    console.error("Unsubscribe fatal error:", err);
    alert("Terjadi error saat unsubscribe.");
  }
}

// ✅ Cek subscription aktif atau tidak
export async function checkSubscription() {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    console.warn("❌ Browser tidak mendukung Push API");
    return false;
  }

  try {
    const reg = await navigator.serviceWorker.ready;
    const subscription = await reg.pushManager.getSubscription();

    if (subscription) {
      console.log("✅ Subscription aktif di browser:", subscription);
      console.log("Endpoint:", subscription.endpoint.slice(0, 60) + "...");

      localStorage.setItem("isSubscribed", "true");
      return true;
    } else {
      console.log("❌ Belum ada subscription aktif");
      localStorage.setItem("isSubscribed", "false");
      return false;
    }
  } catch (err) {
    console.error("🔥 Error saat cek subscription:", err);
    return false;
  }
}
