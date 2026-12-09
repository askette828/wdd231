export function fixAssetPaths() {
  const basePath = import.meta.env.BASE_URL;
  document.querySelectorAll("use[xlink\\:href^=\"/images/\"]").forEach((icon) => {
    const path = icon.getAttribute("xlink:href");
    icon.setAttribute("xlink:href", `${basePath}${path.slice(1)}`);
  });
}

function setMainNavigation(menuButton, globalNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = globalNav.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
  });
}

function setSubNavigation(submenuButton) {
  submenuButton.addEventListener("click", () => {
    const parentItem = submenuButton.closest("li");
    const submenu = parentItem.querySelector(".global-nav__submenu");
    const isOpen = submenu.classList.toggle("show");
    submenuButton.setAttribute("aria-expanded", String(isOpen));
    parentItem.classList.toggle("submenu-open", isOpen);
  });
}

export function enableNavigation() {
  const menuButton = document.querySelector("#global-nav-toggle");
  const globalNav = document.querySelector(".global-nav");

  if (!menuButton || !globalNav) return;

  setMainNavigation(menuButton, globalNav);
  document.querySelectorAll(".global-nav__split-button__toggle").forEach(setSubNavigation);
}
