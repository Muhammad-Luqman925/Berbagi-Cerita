// loginPresenter.js
import { LoginView } from "../views/loginView";
import { LoginModel } from "../models/loginModel";
import { NavbarPresenter } from "../presenters/navbarPresenter"; // ✅ pakai presenter
import router from "../router";

export async function LoginPresenter() {
  return LoginView.render();
}

export function setupLoginActions() {
  LoginView.bindLogin(async ({ email, password }) => {
    LoginView.showLoading(true);
    LoginView.showMessage("");

    try {
      const data = await LoginModel.login(email, password);

      if (!data.error && data.loginResult?.token) {
        LoginModel.saveToken(data.loginResult.token);
        LoginView.showMessage("Login berhasil! Mengalihkan ke beranda...");

        const header = document.getElementById("header");

        // ✅ render navbar via Presenter (sesuai MVP)
        NavbarPresenter(header, (keyword, filter) => {
          if (window.location.hash === "#/" || window.location.hash === "") {
            router({ keyword, filter });
          }
        });

        setTimeout(() => {
          window.location.hash = "#/"; // arahkan ke home
          router();
        }, 800);
      } else {
        LoginView.showMessage(data.message || "Login gagal", true);
      }
    } catch (err) {
      LoginView.showMessage(`Error: ${err.message}`, true);
    } finally {
      LoginView.showLoading(false);
    }
  });
}
