export function createMap(mapId = "map", options = {}) {
  if (typeof mapId !== "string" || mapId.trim() === "") {
    throw new Error("createMap: mapId doit etre une chaine non vide.");
  }

  const mapContainer = document.getElementById(mapId);
  if (!mapContainer) {
    throw new Error(`createMap: conteneur #${mapId} introuvable.`);
  }

  const center = options.center ?? [42.88, 0.3];
  const zoom = options.zoom ?? 7;

  if (!Array.isArray(center) || center.length !== 2) {
    throw new Error("createMap: center doit etre un tableau [lat, lng].");
  }

  if (!Number.isFinite(zoom)) {
    throw new Error("createMap: zoom doit etre un nombre.");
  }

  return L.map(mapId, {
    center: center,
    zoom: zoom,
    zoomControl: options.zoomControl ?? false,
  });
}
