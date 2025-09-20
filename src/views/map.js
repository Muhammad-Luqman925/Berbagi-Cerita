import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// ✅ Fix marker bawaan Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

let map;
let marker;

export function setupMap(onLocationSelected) {
  const mapContainer = document.getElementById("map");

  // ✅ Kalau offline → tampilkan pesan
  if (!navigator.onLine) {
    mapContainer.innerHTML = `
      <div class="map-offline">
        <p>🛰️ Map tidak tersedia saat offline</p>
      </div>
    `;
    mapContainer.style.display = "flex";
    mapContainer.style.alignItems = "center";
    mapContainer.style.justifyContent = "center";
    mapContainer.style.height = "300px";
    mapContainer.style.background = "#f0f0f0";
    return;
  }

  // ✅ Kalau online → load Leaflet map
  map = L.map("map").setView([-6.2088, 106.8456], 13);

  // 📌 Layer dasar (beberapa pilihan)
  const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
  });

  const cartoLight = L.tileLayer(
    "https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}{r}.png",
    {
      attribution:
        "© OpenStreetMap contributors © <a href='https://carto.com/'>CARTO</a>",
      subdomains: "abcd",
      maxZoom: 19,
    }
  );

  const cartoDark = L.tileLayer(
    "https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/{z}/{x}/{y}{r}.png",
    {
      attribution:
        "© OpenStreetMap contributors © <a href='https://carto.com/'>CARTO</a>",
      subdomains: "abcd",
      maxZoom: 19,
    }
  );

  const esriSat = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles © Esri",
      maxZoom: 19,
    }
  );

  // 📌 Pasang default layer (OSM)
  osm.addTo(map);

  // 📌 Tambahkan control layer switcher
  const baseMaps = {
    "OSM Standard": osm,
    "Carto Light": cartoLight,
    "Carto Dark": cartoDark,
    "Esri Satelit": esriSat,
  };
  L.control.layers(baseMaps).addTo(map);

  // ✅ Marker awal (draggable)
  const defaultLat = -6.2088;
  const defaultLon = 106.8456;

  marker = L.marker([defaultLat, defaultLon], {
    draggable: true,
    title: "Tentukan lokasi cerita",
  }).addTo(map);

  marker.on("dragend", () => {
    const { lat, lng } = marker.getLatLng();
    onLocationSelected(lat, lng);
  });

  map.on("click", (e) => {
    const { lat, lng } = e.latlng;
    marker.setLatLng([lat, lng]);
    onLocationSelected(lat, lng);
  });
}
