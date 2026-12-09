import "../css/style.css";
import "../css/home.css";
import { getParkData } from "./parkService.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";
import { fixAssetPaths } from "./navigation.mjs";

fixAssetPaths();

async function init() {
  const parkData = await getParkData();
  setHeaderFooter(parkData);
}

init();
