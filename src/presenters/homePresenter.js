import { StoryModel } from "../models/storyModel";
import { HomeView } from "../views/homeView";
import { saveStories, getStories, deleteStory } from "../utils/db";

export async function HomePresenter(root, token, returnHtml = false, params = {}) {
  let html = "";

  if (!token) {
    html = HomeView.renderHero();
    if (returnHtml) return html;
    root.innerHTML = html;
    return;
  }

  html = HomeView.renderLoading();
  if (!returnHtml) root.innerHTML = html;

  try {
    const data = await StoryModel.getStories(token);
    if (!data.error && data.listStory) {
      await saveStories(data.listStory.map(s => ({ ...s, id: String(s.id) })));
    }
  } catch (err) {
    console.warn("⚠️ Gagal fetch API, fallback ke IndexedDB:", err.message);
  }

  // ✅ Ambil semua data dari IndexedDB
  let all = await getStories();
  console.log("📊 Jumlah cerita di IndexedDB:", all.length);
  console.log("🔎 Params diterima di HomePresenter:", params);

  // ✅ Filter by keyword
  if (params.keyword) {
    const keyword = params.keyword.toLowerCase();
    all = all.filter(s =>
      (s.name || "").toLowerCase().includes(keyword) ||
      (s.description || "").toLowerCase().includes(keyword)
    );
    console.log("📊 Setelah filter keyword:", all.length);
  }

  // ✅ Filter by lokasi
  if (params.filter === "withLocation") {
    all = all.filter(s => s.lat && s.lon);
    console.log("📊 Setelah filter withLocation:", all.length);
  }
  if (params.filter === "withoutLocation") {
    all = all.filter(s => !s.lat || !s.lon);
    console.log("📊 Setelah filter withoutLocation:", all.length);
  }

  html = all.length > 0
    ? HomeView.renderStories(all)
    : HomeView.renderError("Tidak ada cerita yang cocok.");

  if (returnHtml) {
    return html;
  } else {
    root.innerHTML = html;

    // ✅ Delete handler
    HomeView.bindDelete(async (id) => {
      await deleteStory(String(id));
      const updated = await getStories();
      root.innerHTML = HomeView.renderStories(updated);
    });
  }
}
