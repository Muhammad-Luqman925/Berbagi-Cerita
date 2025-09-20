export function updateSkipLink() {
  const skipLink = document.querySelector("a.skip-link");
  const mainContent = document.getElementById("mainContent");

  if (skipLink && mainContent) {
    skipLink.addEventListener("click", (e) => {
      e.preventDefault();
      mainContent.setAttribute("tabindex", "-1");
      mainContent.focus();
    });
  }
}
