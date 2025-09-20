// views/homeView.js
export const HomeView = {
  renderHero() {
    return `
      <header class="landing-hero">
        <div class="hero-text">
          <h1>Berbagi Cerita</h1>
          <p>
            Temukan kisah menarik dari orang lain, bagikan pengalamanmu,
            dan jadilah bagian dari komunitas yang saling mendukung.
          </p>
          <div class="hero-cta">
            <a href="#/login" class="btn btn-primary">Login Sekarang</a>
            <a href="#/register" class="btn btn-secondary">Daftar Gratis</a>
          </div>
        </div>
      </header>
    `;
  },

  renderLoading() {
    return `
      <section aria-busy="true">
        <p>Memuat cerita...</p>
      </section>
    `;
  },

  renderStories(stories) {
    const truncateText = (text, maxWords) => {
      if (!text) return "";
      const words = text.split(" ");
      if (words.length <= maxWords) return text;
      return words.slice(0, maxWords).join(" ") + " ...";
    };

    return `
    <main id="mainContent" tabindex="-1" class="stories-container">
      <h1>Daftar Cerita</h1>
      <div class="stories">
        ${stories.map((story) => `
          <article class="story-card">
            <figure>
              <img src="${story.photoUrl}" alt="Foto ${story.name}">
            </figure>

            <header>
              <h2>${story.name}</h2>
            </header>

            <section class="story-content">
              <p>${truncateText(story.description, 20)}</p>
              <small>${new Date(story.createdAt).toLocaleDateString("id-ID", {
                dateStyle: "long"
              })}</small>
            </section>

            <footer class="actions">
              <a href="#/story/${story.id}" class="btn-detail">Lihat Detail</a>
              ${story.lat && story.lon
                ? `<a href="#/story/${story.id}" class="btn-map">Lihat di Peta</a>`
                : ""}
              <button class="btn-delete" data-id="${story.id}">Hapus Lokal</button>
            </footer>
          </article>
        `).join("")}
      </div>
    </main>
    `;
  },

  renderError(message) {
    return `
      <main id="mainContent" tabindex="-1">
        <section role="alert">
          <p style="color:red;">${message}</p>
        </section>
      </main>
    `;
  },

  // 🔹 Binding event listener → sesuai MVP
  bindDelete(handler) {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-delete");
      if (btn) handler(btn.dataset.id);
    });
  },

  bindSearchFilter(handler) {
    document.addEventListener("input", (e) => {
      if (e.target.id === "searchInput") {
        handler(e.target.value, null);
      }
    });
    document.addEventListener("change", (e) => {
      if (e.target.id === "filterSelect") {
        handler(null, e.target.value);
      }
    });
  }
};
