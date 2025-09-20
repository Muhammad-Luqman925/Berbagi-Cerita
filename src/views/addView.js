// addView.js
export const AddView = {
  renderForm() {
    return `
      <main id="mainContent" tabindex="-1" class="add-story-container">
        <header>
          <h1>Tambah Cerita Baru</h1>
        </header>

        <form id="addForm" class="form" aria-label="Form Tambah Cerita">
          <!-- Deskripsi -->
          <label for="description">Deskripsi:</label>
          <textarea id="description" name="description" required></textarea>

          <!-- Metode Foto -->
          <fieldset class="method-select">
            <legend>Metode Foto:</legend>
            <label><input type="radio" name="photoMethod" value="upload" checked> Upload</label>
            <label><input type="radio" name="photoMethod" value="camera"> Kamera</label>
          </fieldset>

          <!-- Upload -->
          <section id="uploadGroup">
            <input type="file" id="photo" name="photo" accept="image/*">
          </section>

          <!-- Kamera -->
          <section id="cameraGroup" style="display:none">
            <label for="cameraSelect">Pilih Kamera:</label>
            <select id="cameraSelect" class="camera-select"></select>

            <div class="camera-preview">
              <video id="video" autoplay playsinline></video>
              <canvas id="canvas" style="display:none;"></canvas>
            </div>

            <button type="button" id="captureBtn" class="btn">📸 Ambil Foto</button>
          </section>

          <!-- Lokasi (opsional) -->
          <section class="location-section">
            <h2>Lokasi (Opsional)</h2>
            <div id="map" style="height:300px; border:1px solid #ccc; border-radius:8px;"></div>
            <div class="coordinate-group">
              <input type="number" id="lat" name="lat" placeholder="Latitude" step="any">
              <input type="number" id="lon" name="lon" placeholder="Longitude" step="any">
            </div>
          </section>

          <!-- Tombol -->
          <footer class="form-buttons">
            <button type="submit" class="btn" id="submitBtn">Kirim Cerita</button>
            <a href="#/" class="btn btn-secondary">Batal & Kembali</a>
          </footer>
        </form>

        <!-- Pesan -->
        <section aria-live="assertive">
          <p id="addMessage" role="alert" aria-describedby="addForm"></p>
        </section>
      </main>
    `;
  },

  renderDenied() {
    return `
      <main id="mainContent" tabindex="-1" class="access-denied">
        <article class="access-card">
          <h1>Akses Ditolak</h1>
          <p>Anda harus login terlebih dahulu untuk menambah cerita.</p>
          <a href="#/login" class="btn btn-primary">Login Sekarang</a>
        </article>
      </main>
    `;
  },

  bindFormSubmit(handler) {
    const form = document.getElementById("addForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const description = form.description.value;
      const lat = form.lat.value.trim();
      const lon = form.lon.value.trim();
      const method = document.querySelector("input[name='photoMethod']:checked").value;
      const photo = form.photo?.files[0] || null;

      // ✅ Validasi opsional lokasi
      if ((lat && !lon) || (!lat && lon)) {
        AddView.showMessage("Isi latitude & longitude lengkap, atau kosongkan keduanya.", true);
        return;
      }

      handler({ description, lat, lon, method, photo });
    });
  },

  showMessage(message, isError = false) {
    const box = document.getElementById("addMessage");
    if (!box) return;
    box.style.color = isError ? "red" : "green";
    box.textContent = message;
  },

  toggleLoading(isLoading) {
    const submitBtn = document.getElementById("submitBtn");
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.textContent = isLoading ? "Mengirim..." : "Kirim Cerita";
  }
};
