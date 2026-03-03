export function addBasemapControl(map, basemapDefs, defaultId) {
  const layersById = {};
  const baseLayers = {};

  Object.entries(basemapDefs).forEach(([id, def]) => {
    const layer = def.createLayer();
    layersById[id] = layer;
    baseLayers[def.label] = layer;
  });

  if (!layersById[defaultId]) {
    throw new Error("DEFAULT_BASEMAP_ID n'existe pas dans BASEMAPS");
  }

  layersById[defaultId].addTo(map);
  L.control.layers(baseLayers).addTo(map);
}
