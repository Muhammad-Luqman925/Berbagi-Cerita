// registerView.js
export const RegisterView = {
  render() {
    return `
      <main id="mainContent" class="register-container">
        <section class="register-left">
          <header>
            <h1 class="register-title">Buat Akun Baru</h1>
          </header>
          <form id="registerForm" class="register-form" aria-label="Form Register">
            <label for="name">Nama Lengkap</label>
            <input type="text" id="name" name="name" placeholder="Masukkan nama lengkap" required />

            <label for="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Masukkan email" required />

            <label for="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Minimal 8 karakter" required minlength="8" />

            <button type="submit" class="btn btn-primary full-width" id="registerBtn">
              <span class="label">Daftar</span>
              <span class="spinner" style="display:none;" aria-hidden="true"></span>
            </button>

            <p class="register-extra">
              Sudah punya akun? <a href="#/login">Login di sini</a>
            </p>
          </form>
          <section aria-live="assertive">
            <p id="registerMessage" role="alert"></p>
          </section>
        </section>

        <aside class="register-right">
          <figure>
            <img src="/img-ilustrasi.png" alt="Ilustrasi registrasi akun" class="register-illustration" />
          </figure>
        </aside>
      </main>
    `;
  },

  bindRegister(handler) {
    const form = document.getElementById("registerForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value;
      const email = form.email.value;
      const password = form.password.value;
      handler({ name, email, password });
    });
  },

  showLoading(isLoading) {
    const registerBtn = document.getElementById("registerBtn");
    if (!registerBtn) return;

    const label = registerBtn.querySelector(".label");
    const spinner = registerBtn.querySelector(".spinner");

    registerBtn.disabled = isLoading;
    label.textContent = isLoading ? "Mendaftarkan..." : "Daftar";
    spinner.style.display = isLoading ? "inline-block" : "none";
  },

  showMessage(message, isError = false) {
    const box = document.getElementById("registerMessage");
    if (!box) return;
    box.style.color = isError ? "red" : "green";
    box.textContent = message;
  }
};
