// ✅ camera.js (final + retake photo)
let stream = null;
let canvas = null;
let video = null;

export function setupCamera() {
  const methodRadios = document.querySelectorAll('input[name="photoMethod"]');
  const uploadGroup = document.getElementById("uploadGroup");
  const cameraGroup = document.getElementById("cameraGroup");
  const cameraSelect = document.getElementById("cameraSelect");
  video = document.getElementById("video");
  canvas = document.getElementById("canvas");
  const captureBtn = document.getElementById("captureBtn");

  // Tambahan tombol ambil ulang
  let retakeBtn = document.getElementById("retakeBtn");
  if (!retakeBtn) {
    retakeBtn = document.createElement("button");
    retakeBtn.type = "button";
    retakeBtn.id = "retakeBtn";
    retakeBtn.className = "btn btn-secondary";
    retakeBtn.textContent = "🔄 Ambil Ulang";
    retakeBtn.style.display = "none";
    captureBtn?.parentNode?.insertBefore(retakeBtn, captureBtn.nextSibling);
  }

  if (!uploadGroup || !cameraGroup || !cameraSelect || !video || !canvas || !captureBtn) {
    console.error("❌ setupCamera gagal: elemen DOM tidak ditemukan");
    return;
  }

  // Ganti metode upload <-> kamera
  methodRadios.forEach(radio => {
    radio.addEventListener("change", async () => {
      if (radio.value === "camera" && radio.checked) {
        uploadGroup.style.display = "none";
        cameraGroup.style.display = "block";
        await initCameraList();
      } else {
        uploadGroup.style.display = "block";
        cameraGroup.style.display = "none";
        destroyCamera();
      }
    });
  });

  // Pilih kamera dari dropdown
  cameraSelect.addEventListener("change", () => {
    const deviceId = cameraSelect.value;
    if (deviceId) startCamera(deviceId);
  });

  // Tombol capture
  captureBtn.addEventListener("click", () => {
    if (!canvas || !video) return;
    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    // 📸 Tampilkan hasil foto, sembunyikan live kamera
    canvas.style.display = "block";
    video.style.display = "none";
    cameraSelect.style.display = "none";
    captureBtn.style.display = "none";
    retakeBtn.style.display = "inline-block";

    console.log("📸 Foto diambil dari kamera");

    // ⏹️ Matikan kamera setelah foto diambil
    destroyCamera();
  });

  // Tombol ambil ulang
  retakeBtn.addEventListener("click", async () => {
    canvas.style.display = "none";
    video.style.display = "block";
    cameraSelect.style.display = "inline-block";
    captureBtn.style.display = "inline-block";
    retakeBtn.style.display = "none";
    await initCameraList();
    console.log("🔄 Kamera dinyalakan lagi untuk ambil ulang");
  });
}

async function initCameraList() {
  try {
    await navigator.mediaDevices.getUserMedia({ video: true });
    const devices = await navigator.mediaDevices.enumerateDevices();
    const cameraSelect = document.getElementById("cameraSelect");
    const cameras = devices.filter(device => device.kind === "videoinput");

    cameraSelect.innerHTML = "";

    if (cameras.length === 0) {
      console.warn("⚠️ Tidak ada kamera terdeteksi");
      return;
    }

    if (cameras.length === 1) {
      cameraSelect.style.display = "none";
      await startCamera(cameras[0].deviceId);
    } else {
      cameraSelect.style.display = "inline-block";
      cameras.forEach((cam, i) => {
        const option = document.createElement("option");
        option.value = cam.deviceId;
        option.text = cam.label || `Kamera ${i + 1}`;
        cameraSelect.appendChild(option);
      });
      await startCamera(cameras[0].deviceId);
    }

    console.log(`✅ ${cameras.length} kamera terdeteksi`);
  } catch (err) {
    alert("Tidak dapat mengakses kamera: " + err.message);
    console.error("❌ initCameraList error:", err);
  }
}

async function startCamera(deviceId) {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { deviceId: { exact: deviceId } }
    });
    const video = document.getElementById("video");
    if (video) {
      video.srcObject = stream;
      video.style.display = "block";
      console.log("▶️ Kamera dimulai:", deviceId);
    }
  } catch (err) {
    alert("Gagal memulai kamera: " + err.message);
    console.error("❌ startCamera error:", err);
  }
}

export function destroyCamera() {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
    stream = null;
    console.log("⏹️ Kamera dimatikan");
  }
  if (video) {
    video.srcObject = null;
  }
}

export async function getCameraBlob() {
  return new Promise((resolve) => {
    if (!canvas) return resolve(null);
    canvas.toBlob(blob => resolve(blob), "image/jpeg");
  });
}
