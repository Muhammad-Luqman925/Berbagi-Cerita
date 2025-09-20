import './style.css';
import 'leaflet/dist/leaflet.css';
import router from './router';
import { NavbarPresenter } from './presenters/navbarPresenter';
import Footer from './components/footer';
import { updateSkipLink } from './utils/skip-link';
import { getPendingStories, deletePendingStory } from './utils/db';
import { StoryModel } from './models/storyModel';

let lastParams = {}; // ✅ simpan parameter terakhir (search & filter)

function initLayout() {
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");

  // ✅ Navbar dengan callback search/filter
  NavbarPresenter(header, (keyword, filter) => {
    lastParams = { keyword, filter };
    if (window.location.hash === "#/" || window.location.hash === "") {
      router(lastParams);
    }
  });

  // ✅ Render footer statis
  footer.innerHTML = Footer();

  // ✅ Render halaman pertama
  router(lastParams);
  updateSkipLink();
}

// ✅ Registrasi Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then(reg => console.log("✅ SW registered:", reg))
      .catch(err => console.log("❌ SW failed:", err));
  });
}

// ✅ Sync pending stories ketika kembali online
window.addEventListener("online", async () => {
  console.log("🌐 Koneksi online, mencoba sync pending stories...");
  const token = localStorage.getItem("token");
  const pending = await getPendingStories();

  for (const story of pending) {
    try {
      const formData = new FormData();
      formData.append("description", story.description);
      formData.append("photo", story.photo);
      if (story.lat) formData.append("lat", story.lat);
      if (story.lon) formData.append("lon", story.lon);

      const result = await StoryModel.addStory(formData, token);
      if (!result.error) {
        await deletePendingStory(story.id);
        console.log("✅ Story tersync:", story.description);
      } else {
        console.warn("❌ Gagal sync story:", result.message);
      }
    } catch (err) {
      console.error("🔥 Error sync story:", err.message);
    }
  }
});
window.addEventListener("online", async () => {
  console.log("🌐 Koneksi online, mencoba sync pending stories...");
  const token = localStorage.getItem("token");
  const pending = await getPendingStories();

  for (const story of pending) {
    try {
      const formData = new FormData();
      formData.append("description", story.description);
      formData.append("photo", story.photo);
      if (story.lat) formData.append("lat", story.lat);
      if (story.lon) formData.append("lon", story.lon);

      const result = await StoryModel.addStory(formData, token);
      if (!result.error) {
        await deletePendingStory(story.id);
        console.log("✅ Story tersync:", story.description);

        // ✅ Tampilkan notifikasi kalau diizinkan
        if (Notification.permission === "granted") {
          new Notification("Cerita berhasil tersinkron 🎉", {
            body: story.description,
            icon: "/icons/icon-192.png",
          });
        }
      } else {
        console.warn("❌ Gagal sync story:", result.message);
      }
    } catch (err) {
      console.error("🔥 Error sync story:", err.message);
    }
  }
});

function enableSkipLinkFix() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a.skip-link");
    if (!link) return;

    const targetId = link.getAttribute("href").replace("#", "");
    const target = document.getElementById(targetId);

    if (target) {
      e.preventDefault();
      target.setAttribute("tabindex", "-1");
      target.focus();
    }
  });
}

window.addEventListener("load", () => {
  initLayout();
  enableSkipLinkFix();
});

// ✅ Router jalan tiap hash berubah → bawa serta lastParams
window.addEventListener("hashchange", () => {
  router(lastParams);
  updateSkipLink();
});

// ✅ Update skip-link kalau ada perubahan storage (misalnya login/logout)
window.addEventListener("storage", updateSkipLink);
