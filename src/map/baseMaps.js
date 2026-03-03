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
  cosm: {
    label: "CyclOSM",
    createLayer: () => {
      return L.tileLayer(
        "https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png",
        {
          minZoom: 7,
          maxZoom: 20,
          attribution:
            '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        },
      );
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
};

export const DEFAULT_BASEMAP_ID = "otm";

// export const BASEMAPS = {
//   JawgStreets: {
//     // Forcer du 256px (pas de {r}) pour éviter les tuiles 512px sur écrans Retina
//     url: `https://tile.jawg.io/jawg-streets/{z}/{x}/{y}.png?access-token=${process.env.NEXT_PUBLIC_JAWG_API_KEY}`,
//     options: {
//       detectRetina: false,
//       minZoom: 7,
//       maxZoom: 17,
//       attribution: `<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`,
//     },
//   },

//   OpenTopoMap: {
//     url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
//     options: {
//       minZoom: 7,
//       maxZoom: 17,
//       attribution: `&copy; <a href="https://opentopomap.org">OpenTopoMap</a> | &copy; <a href="http://viewfinderpanoramas.org">SRTM</a> | &copy; <a https://www.openstreetmap.org/copyright">OpenStreetMap</a>`,
//     },
//   },

//   CyclOSM: {
//     url: `https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png`,
//     options: {
//       minZoom: 7,
//       maxZoom: 20,
//       attribution: `<a href="https://github.com/cyclosm/cyclosm-cartocss-style/releases" title="CyclOSM - Open Bicycle render">CyclOSM</a> | Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors |`,
//     },
//   },

//   "TF-OpenCycleMap": {
//     url: `https://tile.thunderforest.com/cycle/{z}/{x}/{y}.png?apikey=${process.env.NEXT_PUBLIC_THUNDERFOREST_API_KEY}`,
//     options: {
//       minZoom: 7,
//       maxZoom: 22,
//       attribution: `&copy; <a href="http://www.thunderforest.com/">Thunderforest</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors |`,
//     },
//   },

//   "TF-Outdoors": {
//     url: `https://tile.thunderforest.com/outdoors/{z}/{x}/{y}.png?apikey=${process.env.NEXT_PUBLIC_THUNDERFOREST_API_KEY}`,
//     options: {
//       minZoom: 7,
//       maxZoom: 22,
//       attribution: `&copy; <a href="http://www.thunderforest.com/">Thunderforest</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors |`,
//     },
//   },

//   "Scan25 FR": {
//     url: "https://data.geopf.fr/private/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN25TOUR&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_6_16&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&apikey=ign_scan_ws",
//     options: { minZoom: 7, maxZoom: 16, attribution: "© IGN-Scan25 |" },
//   },

//   "Scan25 ES": {
//     url:
//       "https://www.ign.es/wmts/mapa-raster?" +
//       "SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
//       "&STYLE=default&TILEMATRIXSET=GoogleMapsCompatible" +
//       "&FORMAT=image/jpeg" +
//       "&LAYER=MTN" +
//       "&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 20,
//       attribution: "© Instituto Geográfico Nacional de España |",
//     },
//   },

//   "Ortho FR": {
//     url: "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_0_19&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: { minZoom: 7, maxZoom: 19, attribution: "© IGN-Orthophotos |" },
//   },

//   "Ortho ES": {
//     url: "https://www.ign.es/wmts/pnoa-ma?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=OI.OrthoimageCoverage&STYLE=default&FORMAT=image/jpeg&TILEMATRIXSET=GoogleMapsCompatible&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 20,
//       attribution: "© Instituto Geográfico Nacional de España |",
//     },
//   },

//   OACI: {
//     url: "https://data.geopf.fr/private/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN-OACI&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_6_11&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&apikey=ign_scan_ws",
//     options: {
//       minZoom: 7,
//       maxZoom: 11,
//       attribution: `© <a href="https://geoservices.ign.fr/">IGN-GeoServices</a> |`,
//     },
//   },

//   Cassini: {
//     url: "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=BNF-IGNF_GEOGRAPHICALGRIDSYSTEMS.CASSINI&STYLE=normal&FORMAT=image%2Fpng&TILEMATRIXSET=PM_6_14&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 14,
//       attribution: `© <a href="https://geoservices.ign.fr/">IGN-GeoServices</a> |`,
//     },
//   },

//   EtatMajor: {
//     url: "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_6_15&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 15,
//       attribution: `© <a href="https://geoservices.ign.fr/">IGN-GeoServices</a> |`,
//     },
//   },

//   Scan1950: {
//     url: "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN50.1950&STYLE=SCAN50_1950&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_3_15&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 15,
//       attribution: `© <a href="https://geoservices.ign.fr/">IGN-GeoServices</a> |`,
//     },
//   },

//   "Histo 1950-1965": {
//     url: "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS.1950-1965&STYLE=BDORTHOHISTORIQUE&FORMAT=image%2Fpng&TILEMATRIXSET=PM_0_18&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 18,
//       attribution: `© <a href="https://geoservices.ign.fr/">IGN-GeoServices</a> |`,
//     },
//   },

//   "Histo 1965-1980": {
//     url: "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS.1965-1980&STYLE=BDORTHOHISTORIQUE&FORMAT=image%2Fpng&TILEMATRIXSET=PM_3_18&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 18,
//       attribution: `© <a href="https://geoservices.ign.fr/">IGN-GeoServices</a> |`,
//     },
//   },

//   "Histo 2000": {
//     url: "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS2000-2005&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_6_18&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
//     options: {
//       minZoom: 7,
//       maxZoom: 18,
//       attribution: `© <a href="https://geoservices.ign.fr/">IGN-GeoServices</a> | `,
//     },
//   },
//   Strava: {
//     url: "https://heatmap-external-{s}.strava.com/tiles/all/red/{z}/{x}/{y}.png?px=256",
//     options: {
//       minZoom: 7,
//       maxNativeZoom: 12,
//       maxZoom: 15,
//       attribution: `© Strava | `,
//     },
//   },
// };
