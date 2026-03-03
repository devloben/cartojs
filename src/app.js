import { createMap } from "./map/createMap.js";
import { BASEMAPS, DEFAULT_BASEMAP_ID } from "./map/baseMaps.js";
import { addBasemapControl } from "./map/addBasemapControl.js";

// 1) créer la map et le controleur
const map = createMap("map");
addBasemapControl(map, BASEMAPS, DEFAULT_BASEMAP_ID)

