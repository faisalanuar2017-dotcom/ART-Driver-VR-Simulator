# Kuching 3D map data

This directory is reserved for processed, licensed GeoJSON inputs used by the Kuching 3D environment renderer.

Expected future files may include:
- `roads.geojson`
- `buildings.geojson`
- `trees.geojson`
- `stations-verified.geojson`
- `art-alignment-verified.geojson`
- `manifest.json`

No geographic dataset is included in this architecture foundation. Add only data whose source, extract date, coordinate reference system and licence/attribution are recorded in `manifest.json`.

Use WGS84 longitude/latitude coordinates (EPSG:4326) for renderer input. Do not add guessed station points or a guessed ART alignment. Verify project station and guideway geometry before publishing a complete Kuching corridor.


## Source status

A review dated 2 January 2027 found that the 2021 Revised EIA contains historical station coordinates and an earlier station numbering/design, while Sarawak Metro's December 2026 public project page uses later station labels and notes that the transit map remains subject to final alignment changes. Do not import the historical EIA points as current station geometry. The project-approved station coordinate schedule and ART guideway GIS are required before publishing verified route layers.

Current public references:
- Sarawak Metro KUTS project information: https://www.mysarawakmetro.com/what-we-do/kuching-urban-transportation-system
- Ministry of Transport Sarawak, Blue Line 27.6 km / 15 stations report (1 September 2026): https://mot.sarawak.gov.my/web/subpage/news_view/960
- OpenStreetMap copyright and licence: https://www.openstreetmap.org/copyright


## OSM first-pass context extraction

The companion query `kuching-urban-context.overpass.ql` selects mapped major/local roads, building footprints and mapped tree points in a broad Kuching–Samarahan bounding box. It is a query template, not a downloaded dataset. Run it in Overpass Turbo and export as GeoJSON:

1. Open https://overpass-turbo.eu/.
2. Open the query file in this directory and paste its contents into the editor.
3. Run the query. If the service times out, split the area into smaller corridor chunks and repeat.
4. Export the result as GeoJSON and save it as `kuching-urban-context.geojson` in this directory.
5. Keep the export date, query extent, source and attribution in `manifest.json`.
6. Inspect the GeoJSON feature count and geometry types before loading it into the renderer.

The renderer can consume the exported GeoJSON FeatureCollection directly where OSM tags are retained. OSM roads are contextual road geometry only; they are not the ART guideway. Do not infer guideway geometry by snapping to roads or drawing a line through station names.

### Alignment and route integration gate

The existing simulator's Blue Line route sequence and chainages are the working operational reference. The current geographical guideway path remains illustrative until an authoritative project alignment is available. For the first scenery pass, create the urban context and a separate clearly-labelled illustrative corridor layer; do not present it as surveyed or approved. Preserve the existing route progression, speed supervision, CBTC, ATP/emergency brake, deadman, OCC, station docking, doors, dwell and announcement logic.

### Attribution

Display `© OpenStreetMap contributors` in the simulator map/environment information panel and link to https://www.openstreetmap.org/copyright. OSM data is licensed under ODbL; review the licence obligations before distributing the simulator or a derivative database.
