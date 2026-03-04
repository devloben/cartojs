import { createMap } from "./map/createMap.js";
import { BASEMAPS, DEFAULT_BASEMAP_ID } from "./map/baseMaps.js";
import { addBasemapControl } from "./map/addBasemapControl.js";

function assertAppPrerequisites(mapId) {
  if (!window.L) {
    throw new Error("Leaflet n'est pas chargé (window.L introuvable).");
  }

  const mapContainer = document.getElementById(mapId);
  if (!mapContainer) {
    throw new Error(`Conteneur de carte introuvable: #${mapId}`);
  }
}

function intitApp() {
  const mapId = "map";
  assertAppPrerequisites(mapId);

  const map = createMap(mapId);
  addBasemapControl(map, BASEMAPS, DEFAULT_BASEMAP_ID);
}

try {
  intitApp();
} catch (error) {
  console.error("[App init error]", error);
}
