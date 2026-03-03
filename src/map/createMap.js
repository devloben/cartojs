export function createMap(mapId = "map", options = {}) {
  const center = options.center ?? [42.88, 0.3];
  const zoom = options.zoom ?? 7;

  const map = L.map(mapId, {
    center: center,
    zoom: zoom,
    zoomControl: options.zoomControl ?? false,
  });

  return map;
}
