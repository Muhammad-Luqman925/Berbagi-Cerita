import { HomePresenter } from "./presenters/homePresenter";
import { StoryPresenter } from "./presenters/storyPresenter";
import { AddPresenter } from "./presenters/addPresenter";
import { LoginPresenter, setupLoginActions } from "./presenters/loginPresenter";
import {
  RegisterPresenter,
  setupRegisterActions,
} from "./presenters/registerPresenter";
import { LoginModel } from "./models/loginModel";

const routes = {
  "/": HomePresenter,
  "/story": StoryPresenter,
  "/add": AddPresenter,
  "/login": LoginPresenter,
  "/register": RegisterPresenter,
};

export default async function router(params = {}) {
  const root = document.getElementById("app");
  if (!root) return;

  const hash = location.hash;

  if (hash === "#mainContent") {
    const main = document.getElementById("mainContent");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus();
    }
    return;
  }

  // Normal route handling
  const cleanHash = hash.slice(1) || "/";
  const segments = cleanHash.split("/").filter(Boolean);
  const path = "/" + (segments[0] || "");
  const param = segments[1];

  const page = routes[path];
  let content = "";

  if (!page) {
    content = `
      <main id="mainContent">
        <section class="not-found">
          <h1>404 - Halaman tidak ditemukan</h1>
          <p>Halaman yang kamu cari tidak tersedia.</p>
          <a href="#/" class="btn btn-primary">Kembali ke Beranda</a>
        </section>
      </main>
    `;
  } else if (path === "/") {
    const token = LoginModel.getToken();
    // ✅ Teruskan params ke HomePresenter
    await page(root, token, false, params);
    return;
  } else if (path === "/add") {
    const token = LoginModel.getToken();
    await page(root, token);
    return;
  } else if (path === "/story") {
    const token = LoginModel.getToken();
    content = await page(root, param, token, true);
  } else {
    content = await page(root, param);
  }

  if (document.startViewTransition) {
    document.startViewTransition(() => {
      root.innerHTML = content;
      if (path === "/login") setupLoginActions();
      if (path === "/register") setupRegisterActions();
    });
  } else {
    root.innerHTML = content;
    if (path === "/login") setupLoginActions();
    if (path === "/register") setupRegisterActions();
  }
}
