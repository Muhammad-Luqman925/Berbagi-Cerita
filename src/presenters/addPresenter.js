import { StoryModel } from "../models/storyModel";
import { AddView } from "../views/addView";
import { setupCamera, getCameraBlob, destroyCamera } from "../views/camera";
import { setupMap } from "../views/map";
import { savePendingStory } from "../utils/db";

export async function AddPresenter(root, token, returnHtml = false) {
  // 🔒 Cek autentikasi
  if (!token) {
    const html = AddView.renderDenied();
    return returnHtml ? html : (root.innerHTML = html);
  }

  const html = AddView.renderForm();
  if (returnHtml) return html;
  root.innerHTML = html;

  // 📷 Setup kamera & peta
  setupCamera();
  setupMap((lat, lon) => {
    const form = document.getElementById("addForm");
    if (form) {
      form.lat.value = lat.toFixed(6);
      form.lon.value = lon.toFixed(6);
    }
  });

  // 🖇️ Bind event submit
  AddView.bindFormSubmit(async ({ description, lat, lon, method, photo }) => {
    let photoBlob = photo;
    if (method === "camera") {
      photoBlob = await getCameraBlob();
    }

    if (!photoBlob) {
      AddView.showMessage("Foto belum dipilih.", true);
      return;
    }

    // Buat FormData
    const formData = new FormData();
    formData.append("description", description);
    formData.append("photo", photoBlob);
    if (lat) formData.append("lat", lat);
    if (lon) formData.append("lon", lon);

    AddView.toggleLoading(true);
    AddView.showMessage("");

    try {
      if (!navigator.onLine) {
        // ✅ Simpan ke IndexedDB pendingStories
        await savePendingStory({
          description,
          photo: photoBlob,
          lat,
          lon,
          createdAt: Date.now(),
        });
        AddView.showMessage("Cerita disimpan offline. Akan dikirim saat online.");
        destroyCamera();
        setTimeout(() => (window.location.hash = "#/"), 1000);
        return;
      }

      // ✅ Kalau online → langsung kirim ke API
      const result = await StoryModel.addStory(formData, token);
      if (!result.error) {
        AddView.showMessage("Cerita berhasil ditambahkan!");
        destroyCamera();
        setTimeout(() => (window.location.hash = "#/"), 1000);
      } else {
        AddView.showMessage(result.message, true);
      }
    } catch (err) {
      AddView.showMessage(err.message, true);
    } finally {
      AddView.toggleLoading(false);
    }
  });
}
