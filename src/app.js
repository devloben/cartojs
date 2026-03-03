import { createMap } from "./map/createMap.js";
import { BASEMAPS, DEFAULT_BASEMAP_ID } from "./map/baseMaps.js";

// 1) créer la map
const map = createMap("map");

// 2) récupérer l'entrée du basemap par défaut
const basemapDef = BASEMAPS[DEFAULT_BASEMAP_ID];

if (!basemapDef) {
  throw new Error("BaseMap inconnue");
}

// 3) créer le layer
const basemapLayer = basemapDef.createLayer();

// 4) ajouter à la map
basemapLayer.addTo(map);
