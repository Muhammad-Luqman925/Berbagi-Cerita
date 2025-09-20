import { openDB } from "idb";

const DB_NAME = "berbagi-cerita-db";
const STORE_NAME = "stories";
const PENDING_STORE = "pendingStories";
const DB_VERSION = 2; // ⬅️ naikkan versi DB

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(PENDING_STORE)) {
        db.createObjectStore(PENDING_STORE, { keyPath: "id", autoIncrement: true });
      }
    },
  });
}

/* ----------------- STORIES ----------------- */

// ✅ Simpan banyak stories sekaligus
export async function saveStories(stories) {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, "readwrite");
  for (const story of stories) {
    tx.store.put({ ...story, id: String(story.id) }); // id dipaksa string
  }
  await tx.done;
}

// ✅ Ambil semua stories
export async function getStories() {
  const db = await initDB();
  return db.getAll(STORE_NAME);
}

// ✅ Ambil story berdasarkan ID
export async function getStoryById(id) {
  const db = await initDB();
  return db.get(STORE_NAME, String(id));
}

// ✅ Hapus story berdasarkan ID
export async function deleteStory(id) {
  const db = await initDB();
  return db.delete(STORE_NAME, String(id));
}

// ✅ Hapus semua story (opsional)
export async function clearStories() {
  const db = await initDB();
  return db.clear(STORE_NAME);
}

/* ----------------- PENDING STORIES ----------------- */

// ✅ Simpan cerita yang dibuat offline
export async function savePendingStory(story) {
  const db = await initDB();
  const tx = db.transaction(PENDING_STORE, "readwrite");
  await tx.store.add({
    ...story,
    createdAt: story.createdAt || Date.now(),
  });
  await tx.done;
}

// ✅ Ambil semua pending stories
export async function getPendingStories() {
  const db = await initDB();
  return db.getAll(PENDING_STORE);
}

// ✅ Hapus pending story setelah sukses sync
export async function deletePendingStory(id) {
  const db = await initDB();
  const tx = db.transaction(PENDING_STORE, "readwrite");
  await tx.store.delete(id);
  await tx.done;
}

// ✅ Bersihkan semua pending stories (opsional)
export async function clearPendingStories() {
  const db = await initDB();
  return db.clear(PENDING_STORE);
}
