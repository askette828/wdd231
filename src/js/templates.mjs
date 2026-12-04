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
    <h4>${center.name}</h4>
    <p>${center.description}</p>
    <p>${center.directionsInfo}</p>
  </li>`;
}

export function activityTemplate(activity) {
  return `<li>${activity.name}</li>`;
}
