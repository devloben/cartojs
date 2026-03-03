import { BASEMAPS } from "./baseMaps.js";

export const baseLayers = {
    "OpenStreetMap": BASEMAPS.osm.createLayer(),
    "OpenTopoMap": BASEMAPS.otm.createLayer()
}