import { NavbarView } from "../components/navbar";
import { checkSubscription, subscribeUser, unsubscribeUser } from "../push.js";

/**
 * NavbarPresenter
 * @param {HTMLElement} root - elemen container untuk navbar
 * @param {Function} onSearchFilter - callback untuk search/filter → diteruskan ke HomePresenter
 */
export function NavbarPresenter(root, onSearchFilter) {
  const token = localStorage.getItem("token");
  const isSubscribed = localStorage.getItem("isSubscribed") === "true";

  // ✅ Render navbar
  root.innerHTML = NavbarView.render(token, isSubscribed);

  // ✅ Logout
  NavbarView.bindLogout(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("isSubscribed");
    alert("Berhasil logout");

    // re-render navbar tanpa token
    NavbarPresenter(root, onSearchFilter);

    // redirect ke login
    window.location.hash = "#/login";
  });

  // ✅ Search & Filter → teruskan ke HomePresenter
  NavbarView.bindSearchFilter((keyword, filter) => {
    if (onSearchFilter) {
      onSearchFilter(keyword, filter);
    }
  });

  // ✅ Subscribe / Unsubscribe Notifikasi
  NavbarView.bindSubscribe(async () => {
    const isSub = await checkSubscription();
    if (isSub) {
      await unsubscribeUser();
      localStorage.setItem("isSubscribed", "false");
    } else {
      await subscribeUser();
      localStorage.setItem("isSubscribed", "true");
    }

    // render ulang navbar biar tombol update
    NavbarPresenter(root, onSearchFilter);
  });
}
