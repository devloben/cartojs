function validateBasemapDefs(basemapDefs) {
  if (!basemapDefs || typeof basemapDefs !== "object") {
    throw new Error(
      "addBasemapControl: basemapDefs doit etre un objet non vide.",
    );
  }

  for (const [id, def] of Object.entries(basemapDefs)) {
    if (!def || typeof def !== "object") {
      throw new Error(`addBasemapControl: definition invalide pour "${id}".`);
    }

    if (typeof def.label !== "string" || def.label.trim() === "") {
      throw new Error(`addBasemapControl: label invalide pour "${id}".`);
    }

    if (typeof def.createLayer !== "function") {
      throw new Error(`addBasemapControl: createLayer manquant pour "${id}".`);
    }
  }
}

function buildBasemapLayers(basemapDefs) {
  const layersById = {};
  const baseLayersByLabel = {};
  const seenLabels = new Set();

  for (const [id, def] of Object.entries(basemapDefs)) {
    if (seenLabels.has(def.label)) {
      throw new Error(`addBasemapControl: label duplique "${def.label}".`);
    }

    const layer = def.createLayer();
    if (!layer || typeof layer.addTo !== "function") {
      throw new Error(`addBasemapControl: layer invalide pour "${id}".`);
    }

    seenLabels.add(def.label);
    layersById[id] = layer;
    baseLayersByLabel[def.label] = layer;
  }

  return { layersById, baseLayersByLabel };
}

export function addBasemapControl(map, basemapDefs, defaultId) {
  if (!map || typeof map.addLayer !== "function") {
    throw new Error("addBasemapControl: map Leaflet invalide.");
  }

  if (typeof defaultId !== "string" || defaultId.trim() === "") {
    throw new Error(
      "addBasemapControl: defaultId doit etre une chaine non vide.",
    );
  }

  validateBasemapDefs(basemapDefs);
  const { layersById, baseLayersByLabel } = buildBasemapLayers(basemapDefs);

  if (!layersById[defaultId]) {
    throw new Error(`addBasemapControl: defaultId "${defaultId}" introuvable.`);
  }

  layersById[defaultId].addTo(map);
  //L.control.layers(baseLayersByLabel).addTo(map);
}
