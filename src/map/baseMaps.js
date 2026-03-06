export const BASEMAPS = {
  otm: {
    label: "OpenTopoMap",
    createLayer: () => {
      return L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
        minZoom: 5,
        maxZoom: 17,
        attribution: `&copy; <a href="https://opentopomap.org">OpenTopoMap</a> | &copy; <a href="http://viewfinderpanoramas.org">SRTM</a> | &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>`,
      });
    },
  },
  osm: {
    label: "OpenStreetMap",
    createLayer: () => {
      return L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        minZoom: 5,
        maxZoom: 19,
        attribution:
          '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      });
    },
  },
  scan25fr: {
    label: "Scan25 FR",
    createLayer: () => {
      return L.tileLayer(
        "https://data.geopf.fr/private/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN25TOUR&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_6_16&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&apikey=ign_scan_ws",
        {
          minZoom: 7,
          maxZoom: 16,
          attribution: "© IGN-Scan25",
        },
      );
    },
  },
  scan25es: {
    label: "Scan25 ES",
    createLayer: () => {
      return L.tileLayer(
        "https://www.ign.es/wmts/mapa-raster?" +
          "SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
          "&STYLE=default&TILEMATRIXSET=GoogleMapsCompatible" +
          "&FORMAT=image/jpeg" +
          "&LAYER=MTN" +
          "&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
        {
          minZoom: 7,
          maxZoom: 16,
          attribution: "© Instituto Geográfico Nacional de España",
        },
      );
    },
  },
  othofr: {
    label: "Ortho FR",
    createLayer: () => {
      return L.tileLayer(
        "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_0_19&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
        {
          minZoom: 7,
          maxZoom: 19,
          attribution: "© IGN-Orthophotos",
        },
      );
    },
  },
  othoes: {
    label: "Ortho ES",
    createLayer: () => {
      return L.tileLayer(
        "https://www.ign.es/wmts/pnoa-ma?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=OI.OrthoimageCoverage&STYLE=default&FORMAT=image/jpeg&TILEMATRIXSET=GoogleMapsCompatible&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
        {
          minZoom: 7,
          maxZoom: 20,
          attribution: "© Instituto Geográfico Nacional de España",
        },
      );
    },
  },
};

export const DEFAULT_BASEMAP_ID = "otm";
