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

export const StoryView = {
  renderStory(story) {
    const createdDate = new Date(story.createdAt).toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
    });

    const html = `
      <main id="mainContent">
        <article class="story-detail">
          <header>
            <h1>${story.name}</h1>
          </header>

          <figure>
            <img src="${story.photoUrl}" alt="Foto ${story.name}">
          </figure>

          <section class="story-description">
            <time datetime="${story.createdAt}">${createdDate}</time>
            <p>${story.description}</p>
          </section>

          <section class="story-location">
            <h2>Lokasi</h2>
            <div id="map" style="height:300px; border-radius:8px; margin-top:10px;"></div>
          </section>

          <footer>
            <a href="#/" class="btn btn-secondary">⬅ Kembali</a>
          </footer>
        </article>
      </main>
    `;

    setTimeout(() => {
      const map = L.map("map").setView([story.lat, story.lon], 13);

      // 📌 Base layers
      const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      });

      const cartoLight = L.tileLayer(
        "https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution: "© OpenStreetMap contributors © <a href='https://carto.com/'>CARTO</a>",
          subdomains: "abcd",
          maxZoom: 19,
        }
      );

      const cartoDark = L.tileLayer(
        "https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/{z}/{x}/{y}{r}.png",
        {
          attribution: "© OpenStreetMap contributors © <a href='https://carto.com/'>CARTO</a>",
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

      // Pasang default OSM
      osm.addTo(map);

      // 📌 Layer switcher
      const baseMaps = {
        "OSM Standard": osm,
        "Carto Light": cartoLight,
        "Carto Dark": cartoDark,
        "Esri Satelit": esriSat,
      };
      L.control.layers(baseMaps).addTo(map);

      // ✅ Marker dengan title & popup
      L.marker([story.lat, story.lon], {
        title: story.name,
      })
        .addTo(map)
        .bindPopup(`<b>${story.name}</b><br>${story.description}`)
        .openPopup();
    }, 100);

    return html;
  },

  renderLoading() {
    return `<main id="mainContent"><p>Memuat detail cerita...</p></main>`;
  },

  renderError(message) {
    return `
      <main id="mainContent">
        <section class="error">
          <p style="color:red;">${message}</p>
          <a href="#/" class="btn btn-secondary">Kembali</a>
        </section>
      </main>
    `;
  },
};
