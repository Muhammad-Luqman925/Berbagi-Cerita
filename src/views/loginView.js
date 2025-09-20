// loginView.js
export const LoginView = {
  render() {
    return `
      <main id="mainContent" class="login-container">
        <aside class="login-left">
          <figure>
            <img src="/img-ilustrasi.png" alt="Ilustrasi masuk aplikasi" class="login-illustration" />
          </figure>
        </aside>

        <section class="login-right">
          <header>
            <h1 class="login-title">Masuk ke Akun</h1>
          </header>
          <form id="loginForm" class="login-form" aria-label="Form Login">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Masukkan email" required />

            <label for="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Masukkan password" required />

            <button type="submit" class="btn btn-primary full-width" id="loginBtn">
              <span class="label">Login</span>
              <span class="spinner" style="display:none;" aria-hidden="true"></span>
            </button>

            <p class="login-extra">
              Belum punya akun? <a href="#/register">Daftar Gratis</a>
            </p>
          </form>
          <section aria-live="assertive">
            <p id="loginMessage" role="alert"></p>
          </section>
        </section>
      </main>
    `;
  },

  bindLogin(handler) {
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.email.value;
      const password = form.password.value;
      handler({ email, password });
    });
  },

  showLoading(isLoading) {
    const loginBtn = document.getElementById("loginBtn");
    if (!loginBtn) return;

    const label = loginBtn.querySelector(".label");
    const spinner = loginBtn.querySelector(".spinner");

    loginBtn.disabled = isLoading;
    label.textContent = isLoading ? "Masuk..." : "Login";
    spinner.style.display = isLoading ? "inline-block" : "none";
  },

  showMessage(message, isError = false) {
    const box = document.getElementById("loginMessage");
    if (!box) return;
    box.style.color = isError ? "red" : "green";
    box.textContent = message;
  }
};
