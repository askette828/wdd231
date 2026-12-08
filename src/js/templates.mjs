import spritePath from "../images/sprite.symbol.svg";

export function alertTemplate(alert) {
  const alertType = alert.category === "Park Closure"
    ? "closure"
    : alert.category.toLowerCase();

  return `<li class="alert">
    <svg class="icon" focusable="false" aria-hidden="true">
      <use xlink:href="${spritePath}#alert-${alertType}"></use>
    </svg>
    <div>
      <h3 class="alert-${alertType}">${alert.title}</h3>
      <p>${alert.description}</p>
    </div>
  </li>`;
}

export function visitorCenterTemplate(center) {
  return `<li>
    <h4><a href="visitor-center.html?id=${encodeURIComponent(center.id)}">${center.name}</a></h4>
    <p>${center.description}</p>
    <p>${center.directionsInfo}</p>
  </li>`;
}

export function activityTemplate(activity) {
  return `<li>${activity.name}</li>`;
}

export function listTemplate(data = [], contentTemplate) {
  return `<ul>${data.map(contentTemplate).join("")}</ul>`;
}

export function vcImageTemplate(image) {
  return `<li><img src="${image.url}" alt="${image.altText || ""}"></li>`;
}

export function vcAmenityTemplate(amenity) {
  return `<li>${amenity}</li>`;
}

export function vcAddressTemplate(address) {
  return `<li>${[address.line1, address.line2, address.line3, address.city, address.stateCode, address.postalCode]
    .filter(Boolean)
    .join(", ")}</li>`;
}

export function vcContactTemplate(contact) {
  return `<li>${contact.description || contact.phoneNumber || contact.emailAddress || ""}</li>`;
}

export function pageTitleTemplate(center) {
  return `<h1>${center.name}</h1>`;
}

export function visitorCenterOverviewTemplate(center) {
  const image = center.images?.[0];
  return `<img src="${image?.url || ""}" alt="${image?.altText || center.name}">
    <p>${center.description || "Visitor center information is not available."}</p>`;
}

export function detailsTemplate(id, icon, summary, content) {
  return `<details name="vc-details" id="${id}">
    <summary><svg class="icon" role="presentation" focusable="false"><use xlink:href="/images/sprite.symbol.svg#${icon}"></use></svg>${summary}</summary>
    ${content}
  </details>`;
}

export function addressesTemplate(addresses) {
  return listTemplate(addresses, vcAddressTemplate);
}

export function amenitiesTemplate(amenities) {
  return listTemplate(amenities, vcAmenityTemplate);
}

export function galleryTemplate(images) {
  return listTemplate(images, vcImageTemplate);
}

export function contactsTemplate(contacts) {
  return listTemplate(contacts, vcContactTemplate);
}

export function directionsTemplate(center) {
  const url = center.directionsUrl
    ? `<a href="${center.directionsUrl}">Get directions</a>`
    : "";
  return `<p>${center.directionsInfo || "Directions are not available."}</p>${url}`;
}
