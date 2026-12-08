import { enableNavigation } from "./navigation.mjs";

export default function setHeaderFooter(parkData) {
  enableNavigation();
  const disclaimerAnchor = document.querySelector(".disclaimer a");
  if (disclaimerAnchor) {
    disclaimerAnchor.href = parkData.url;
    disclaimerAnchor.textContent = parkData.fullName;
  }

  document.title = parkData.fullName;

  const heroImg = document.querySelector(".hero-banner img");
  if (heroImg && parkData.images?.length) {
    heroImg.src = parkData.images[0].url;
    heroImg.alt = parkData.images[0].altText || parkData.fullName;
  }

  const heroContent = document.querySelector(".hero-banner__content");
  if (heroContent) {
    heroContent.innerHTML = `<h1 class="hero-banner__title">${parkData.fullName}</h1>
      <p class="hero-banner_subtitle">
        <span>${parkData.designation}</span>
        <span>${parkData.states}</span>
      </p>`;
  }
}
