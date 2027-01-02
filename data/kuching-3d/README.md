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
