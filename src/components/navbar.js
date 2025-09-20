export const NavbarView = {
  render(token, isSubscribed) {
    return `
      <a href="#mainContent" class="skip-link">Lewati ke Konten Utama</a>
      <nav class="navbar">
        <div class="logo">Berbagi Cerita</div>
        <div class="nav-right" id="nav-right">
          <ul class="nav-links">
            <li><a href="#/">Home</a></li>
            ${token ? `
              <li><a href="#/add">Tambah Cerita</a></li>
              <li>
                <input type="search" id="searchInput"
                  placeholder="Cari cerita (nama/desc)"
                  class="nav-search">
              </li>
              <li>
                <select id="filterSelect" class="nav-filter">
                  <option value="all">Semua</option>
                  <option value="withLocation">Ada Lokasi</option>
                  <option value="withoutLocation">Tanpa Lokasi</option>
                </select>
              </li>
              <li>
                <button id="subscribeBtn" 
                  class="btn-subscribe ${isSubscribed ? "active" : "off"}">
                  ${isSubscribed ? "🔕 Unsubscribe" : "🔔 Subscribe"}
                </button>
              </li>
              <li><button id="logoutBtn" class="btn btn-logout">Logout</button></li>
            ` : `
              <li><a href="#/login" class="btn">Login</a></li>
              <li><a href="#/register" class="btn btn-secondary">Register</a></li>
            `}
          </ul>
        </div>
      </nav>
    `;
  },

  // 🔹 Binding listeners → View hanya pasang listener
  bindLogout(handler) {
    const btn = document.getElementById("logoutBtn");
    if (btn) btn.addEventListener("click", handler);
  },

  bindSearchFilter(handler) {
    const search = document.getElementById("searchInput");
    const filter = document.getElementById("filterSelect");
    if (search) search.addEventListener("input", () => handler(search.value, filter?.value));
    if (filter) filter.addEventListener("change", () => handler(search?.value, filter.value));
  },

  bindSubscribe(handler) {
    const btn = document.getElementById("subscribeBtn");
    if (btn) btn.addEventListener("click", handler);
  }
};
