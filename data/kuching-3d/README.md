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
