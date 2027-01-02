/*
 Kuching urban-context extract for ART simulator (illustrative context only).
 AOI is a broad first-pass bounding box covering Kuching/Samarahan urban areas.
 Review the map extent and reduce the AOI to corridor chunks before production use.
 Export through https://overpass-turbo.eu/ as GeoJSON.
*/
[out:json][timeout:180];
(
  way(1.35,110.20,1.63,110.55)["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|service)$"];
  way(1.35,110.20,1.63,110.55)["building"];
  node(1.35,110.20,1.63,110.55)["natural"="tree"];
);
out geom;
