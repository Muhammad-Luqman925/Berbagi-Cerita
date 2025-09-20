// registerPresenter.js
import { RegisterView } from "../views/registerView";
import { RegisterModel } from "../models/registerModel";

export async function RegisterPresenter() {
  return RegisterView.render();
}

export function setupRegisterActions() {
  RegisterView.bindRegister(async ({ name, email, password }) => {
    RegisterView.showLoading(true);
    RegisterView.showMessage("");

    try {
      const data = await RegisterModel.register(name, email, password);

      if (!data.error) {
        RegisterView.showMessage("Registrasi berhasil! Mengalihkan ke login...");
        setTimeout(() => {
          window.location.hash = "#/login";
        }, 1200);
      } else {
        RegisterView.showMessage(data.message || "Registrasi gagal", true);
      }
    } catch (err) {
      RegisterView.showMessage(`Error: ${err.message}`, true);
    } finally {
      RegisterView.showLoading(false);
    }
  });
}
