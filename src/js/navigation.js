export function enableNavigation() {
  const menuButton = document.querySelector("#global-nav-toggle");
  const globalNav = document.querySelector(".global-nav");

  if (!menuButton || !globalNav) return;

  menuButton.addEventListener("click", (event) => {
    const button = event.target.tagName === "BUTTON"
      ? event.target
      : event.target.closest("button");
    const isOpen = globalNav.classList.toggle("show");

    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
  });
}
