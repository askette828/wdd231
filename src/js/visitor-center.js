import "../css/style.css";
import "../css/visitor-center.css";
import { getParkData, getParkVisitorCenterDetails } from "./parkService.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";
import { fixAssetPaths } from "./navigation.mjs";
import {
  addressesTemplate,
  amenitiesTemplate,
  contactsTemplate,
  detailsTemplate,
  directionsTemplate,
  galleryTemplate,
  pageTitleTemplate,
  visitorCenterOverviewTemplate
} from "./templates.mjs";

fixAssetPaths();

function getParam(param) {
  const searchParams = new URLSearchParams(window.location.search);
  return searchParams.get(param);
}

function setVisitorCenterDetails(center) {
  document.querySelector(".vc-title").innerHTML = pageTitleTemplate(center);
  const overview = visitorCenterOverviewTemplate(center);
  const imageEnd = overview.indexOf("<p>");
  document.querySelector(".vc-overview__image").innerHTML = overview.slice(0, imageEnd);
  document.querySelector(".vc-overview__description").innerHTML = `<p>${center.description || "Visitor center information is not available."}</p>`;

  const phoneNumbers = (center.contacts?.phoneNumbers || []).map((phone) => ({ phoneNumber: phone.phoneNumber }));
  const emailAddresses = (center.contacts?.emailAddresses || []).map((email) => ({ emailAddress: email.emailAddress }));
  document.querySelector(".vc-details").innerHTML = [
    detailsTemplate("vcAddresses", "heading-icon_map-pin", "Addresses", addressesTemplate(center.addresses || [])),
    detailsTemplate("vcDirections", "directions", "Directions", directionsTemplate(center)),
    detailsTemplate("vcAmenities", "heading-icon_info", "Amenities", amenitiesTemplate(center.amenities || [])),
    detailsTemplate("vcContacts", "phone", "Contact Information", contactsTemplate([...phoneNumbers, ...emailAddresses]))
  ].join("");
  document.querySelector(".vc-gallery ul").outerHTML = galleryTemplate(center.images || []);
}

async function init() {
  const parkData = await getParkData();
  setHeaderFooter(parkData);
  const centerId = getParam("id");

  if (!centerId) {
    document.querySelector(".vc-title").innerHTML = "<h1>Visitor Center</h1>";
    document.querySelector(".vc-overview__description").innerHTML = "<p>Select a visitor center from the Current Conditions page.</p>";
    return;
  }

  const center = await getParkVisitorCenterDetails(centerId);
  setVisitorCenterDetails(center);
}

init();
