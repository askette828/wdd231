import "../css/style.css";
import "../css/conditions.css";
import { getParkData, getParkAlerts, getVisitorCenterData } from "./parkService.mjs";
import { alertTemplate, visitorCenterTemplate, activityTemplate } from "./templates.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";
import { enableNavigation } from "./navigation.js";

enableNavigation();

function setAlerts(alerts) {
  const alertsContainer = document.querySelector(".alerts > ul");
  alertsContainer.innerHTML = alerts.map(alertTemplate).join("");
}

function setVisitorCenters(centers) {
  const centersContainer = document.querySelector(".visitor details ul");
  centersContainer.innerHTML = centers.map(visitorCenterTemplate).join("");
}

function setActivities(activities) {
  const activitiesContainer = document.querySelector(".activities details ul");
  activitiesContainer.innerHTML = activities.map(activityTemplate).join("");
}

async function init() {
  const parkData = await getParkData();
  setHeaderFooter(parkData);
  setAlerts(await getParkAlerts(parkData.parkCode));
  setVisitorCenters(await getVisitorCenterData(parkData.parkCode));
  setActivities(parkData.activities);
}

init();
