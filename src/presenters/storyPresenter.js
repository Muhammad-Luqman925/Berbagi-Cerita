import { StoryModel } from "../models/storyModel";
import { StoryView } from "../views/storyView";
import { saveStories, getStories } from "../utils/db.js";

export async function StoryPresenter(root, id, token, returnHtml = false) {
  let html = StoryView.renderLoading();

  try {
    // 🔹 Ambil detail dari API
    const data = await StoryModel.getStoryDetail(id, token);
    if (!data.error && data.story) {
      html = StoryView.renderStory(data.story);
    } else {
      html = StoryView.renderError(data.message || "Gagal memuat detail cerita");
    }
  } catch (err) {
    console.warn("⚠️ Offline mode, coba ambil detail dari IndexedDB:", err.message);

    // 🔹 Ambil semua story yang pernah disimpan di IndexedDB
    const cachedStories = await getStories();
    const cachedStory = cachedStories.find(story => story.id === id);

    if (cachedStory) {
      html = StoryView.renderStory(cachedStory);
    } else {
      html = StoryView.renderError("Detail tidak tersedia offline.");
    }
  }

  return returnHtml ? html : (root.innerHTML = html);
}

export async function fetchStories() {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch("https://story-api.dicoding.dev/v1/stories", {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!res.ok) throw new Error("Gagal fetch API");

    const { listStory } = await res.json();

    // ✅ Simpan ke IndexedDB
    await saveStories(listStory);

    return listStory;
  } catch (err) {
    console.warn("⚠️ Gagal fetch API, fallback ke IndexedDB:", err);
    return await getStories();
  }
}
