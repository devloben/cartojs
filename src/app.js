import { createMap } from "./map/createMap.js";
import { BASEMAPS, DEFAULT_BASEMAP_ID } from "./map/baseMaps.js";

// 1) créer la map
const map = createMap("map");

const layersById = {}
const baseLayers = {}

Object.entries(BASEMAPS).forEach(([id, def]) => {
  const layer = def.createLayer()
  layersById[id] = layer
  baseLayers[def.label] = layer
})

if(!layersById[DEFAULT_BASEMAP_ID]){
  throw new Error("DEFAULT_BASEMAP_ID n'existe pas dans BASEMAPS")
}

layersById[DEFAULT_BASEMAP_ID].addTo(map)

L.control.layers(baseLayers).addTo(map)

