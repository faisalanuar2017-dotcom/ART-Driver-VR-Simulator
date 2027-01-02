# Kuching Semi-Realistic 3D Environment Baseline

**Project:** ART Driver Operational Simulator  
**Baseline:** V3.36 visual development (architecture foundation)  
**Geographical scope:** Full KUTS Blue Line, Rembus Depot to Hikmah Exchange  
**Visual treatment:** Semi-realistic 3D urban Kuching  
**Rendering runtime:** Existing A-Frame 1.7.0 / bundled Three.js  
**Status:** Stage 1 illustrative scenery generator committed; not yet integrated into the live simulator. Geographic calibration is deferred to a later stage.

## 1. Design intent

Build a geographically referenced, semi-realistic 3D representation of the Kuching urban environment along the KUTS Blue Line. The visual environment is an independent rendering layer. Existing ART operating simulation logic, HTML/HMI controls, route progression, speed supervision, CBTC, ATP, emergency braking, deadman vigilance, OCC communication, passenger doors, dwell logic and announcements remain authoritative and must not be rewritten by the scenery work.

## 2. Existing application compatibility

The current `index.html` already loads A-Frame 1.7.0. A-Frame exposes its Three.js runtime through `AFRAME.THREE`. This baseline therefore extends the existing engine; it does not add a second Three.js runtime or replace A-Frame.

The first implementation is deliberately a standalone browser script:
- `src/kuching-3d/kuching-environment.js`
- Exposes `window.Kuching3DEnvironment`
- Consumes a GeoJSON FeatureCollection and an explicit map-to-world alignment.
- Adds a named Three.js group to the existing A-Frame scene.
- Returns object counts and a dispose function.
- Does not bind to or modify operational simulation variables.

## 3. Geographic data strategy

Use OpenStreetMap as an initial source for public road/building/vegetation geometry, subject to the Open Database License and attribution requirements. Use verified project GIS, station coordinates and approved alignment information for the ART route and station assets. Satellite imagery can be used as a visual reference only where licensing permits.

Required GeoJSON layers:
1. Road centre-lines with road class and width where available.
2. Building footprints with building levels or height where available.
3. Tree points or mapped vegetation features where available.
4. Station points/polygons from verified project data.
5. ART guideway centre-line and TSP/intersection references from verified project data.

**Do not invent station coordinates or infer the ART alignment from chainage alone.** Existing station names and chainages are retained as operational labels, but they are not sufficient to geographically position the map.

## 4. Coordinate calibration

The renderer requires an explicit `alignment` object:
- `originLonLat`: verified [longitude, latitude] in WGS84.
- `headingDegrees`: calibrated bearing used to align the GIS corridor to the existing 3D route direction.
- `worldOffset`: optional {x, z} offset in existing A-Frame world units.
- `worldUnitsPerMetre`: scale. Default is 0.9 to support calibration against the current scene's approximate route scale, but it must be validated against known project geometry.

Example (placeholders only; replace with verified values):

```js
const alignment = {
  originLonLat: [/* verified longitude */, /* verified latitude */],
  headingDegrees: /* calibrated bearing */,
  worldOffset: { x: 0, z: 0 }
};
```

The current route scene contains station entities positioned using simplified longitudinal coordinates. Those positions are not proof of surveyed geographical coordinates. Calibration must use at least two known geographic control points and their corresponding scene positions; more control points are recommended to check residual error and local distortion.

## 5. Initial renderer capabilities

The foundation currently supports:
- GeoJSON LineString and MultiLineString roads as 3D-width road meshes.
- GeoJSON Polygon and MultiPolygon building footprints as extruded building volumes.
- Building height from `height` or `building:levels`, with conservative defaults when data is absent.
- GeoJSON tree Point features as stylised trunk/canopy meshes.
- Shared road material and shadow-aware building/tree meshes.
- Explicit disposal of generated geometry/materials.

It does not yet implement:
- A complete Kuching data extract.
- Surveyed route/guideway alignment.
- Detailed facade textures, windows, roofs or signage.
- Traffic simulation, pedestrians or moving road vehicles.
- Station architectural models.
- Streaming/chunk loading, LOD or mobile performance profiling.
- Automated integration with the live simulation update loop.

## 6. Tablet performance approach

The HONOR Pad 9 is the primary development/test device. Build and test in small corridor sections before loading the complete route. The next iteration should add spatial chunks, visibility-distance management, instancing for repeated vegetation/street furniture, shared materials, capped shadow distance and low/medium/high quality profiles. Avoid loading all city geometry into one unbounded scene group.

## 7. Calibration-free illustrative environment (Stage 1)\n\nThe project now includes `src/kuching-3d/kuching-illustrative-scene.js`. It creates a Kuching-inspired visual context beside the existing schematic straight ART route using procedural geometry. It does not require GeoJSON, GPS coordinates, a route bearing or map calibration. The scene uses stylised low-rise commercial blocks, occasional taller buildings, tropical trees, green verges and streetlights. Its dimensions are configurable to fit the existing scene.\n\nThis is deliberately an illustrative urban environment, not a geographically accurate digital twin. It must not be used to infer the real KUTS guideway, road geometry, station positions or operating restrictions. The generator is separate from the existing simulation logic and is not yet activated in `index.html`; integration and visual regression testing are the next step.\n\n## 8. Integration sequence

1. Obtain and review a licensed Kuching OSM extract and verified project GIS.
2. Create a data manifest and attribution file.
3. Calibrate GIS coordinates to the existing A-Frame route coordinate system.
4. Load the illustrative generator after A-Frame has initialised; the current feature branch includes the first integration in `index.html`.
5. Compare road/station alignment and confirm no conflict with the current camera or vehicle.
6. Integrate scenery behind the existing vehicle/cockpit without changing operational code.
7. Run regression checks for route selection, speed, CBTC, ATP/EB, deadman, OCC, station docking, doors, dwell and announcements.
8. Profile on HONOR Pad 9 and then verify WebXR/Meta Quest compatibility.

## 9. Station register

The operational station register remains the existing project sequence:

| Order | Reference | Station | Chainage |
|---:|---|---|---:|
| 0 | Depot | Rembus Depot | 0.0 km |
| 1 | SM01 | Universiti | 4.8 km |
| 2 | SM02 | Melaban | 5.8 km |
| 3 | SM03 | Sigitin | 7.8 km |
| 4 | SM04 | UNIMAS | 9.1 km |
| 5 | SM05 | Heart Centre | 10.0 km |
| 6 | SM06 | Riveria | 13.5 km |
| 7 | SM07 | Stutong | 15.6 km |
| 8 | SM08 | Wan Alwi | 17.8 km |
| 9 | SM09 | Viva City Mall | 19.1 km |
| 10 | SM10/SR10 | Simpang Tiga | 20.9 km |
| 11 | SM11 | The Spring | 21.6 km |
| 12 | SM12 | Batu Lintang | 23.9 km |
| 13 | SM13 | Sarawak General Hospital | 25.2 km |
| 14 | SM14 | Hikmah Exchange | 27.0 km |

These chainages are route references, not geographic coordinates.

## 10. Data attribution

When OpenStreetMap data is used, provide visible attribution such as:
`© OpenStreetMap contributors` and link to `https://www.openstreetmap.org/copyright`. Follow ODbL requirements for distribution of adapted databases. Record the extract date, bounding area, source and processing steps in the data manifest.


## 11. Published-source reconciliation (2 January 2027)

A source review identified a material difference between early planning documents and later published project information. The 25 October 2021 Revised EIA describes an earlier Samarahan Line design with a 28.5 km alignment and legacy station naming/numbering, including SM06 Riveria, SM07 NorthBank, SM08 Tabuan Jaya Police Complex, SM09 VivaCity and IS1 Wisma Persekutuan. It also contains indicative WGS84 station coordinates. These coordinates must NOT be copied directly into the current simulator because the design and station numbering have since evolved.

Sarawak Metro's current public KUTS page includes December 2026 construction-gallery references for SM01 University, SM02 Melaban, SM03 Sigitin, SM07 Stutong, SM09 The Spring and SM14 Hikmah Exchange. It also states that its Phase 1 transit map is subject to final alignment design changes. The Ministry of Transport Sarawak reported on 1 September 2026 that the Blue Line is 27.6 km and includes 15 stations. The 2021 EIA's 28.5 km design length and its old station mapping therefore remain historical design references only.

### Data governance decision

- Do not treat the old chainage register above as surveyed or current GIS data.
- Do not use the 2021 EIA station coordinates as current station coordinates without design-authority confirmation.
- Treat the official December 2026 construction-gallery labels as current public visual references, not as coordinate control points.
- Obtain current approved station setting-out coordinates, guideway centre-line (including vertical profile/structure type), depot boundary and route chainage schedule from the project GIS/design authority before creating stations-verified.geojson or art-alignment-verified.geojson.
- Use OpenStreetMap only for surrounding context (roads/buildings/vegetation), with ODbL attribution; do not infer the ART guideway by snapping to the nearest public road.

### Public reference register

| Source | What it supports | Limitation |
|---|---|---|
| Sarawak Metro KUTS project page, including December 2026 gallery | Current public project imagery and labels for selected Blue Line stations/structures | Public map notes that alignment may change; no downloadable surveyed GIS coordinates |
| Ministry of Transport Sarawak news, 1 Sep 2026 | 27.6 km Blue Line and 15-station description | Progress/news context, not engineering alignment geometry |
| Revised KUTS EIA, Issue 2.0, 25 Oct 2021 | Earlier route narrative, historical station coordinates and structure descriptions | Earlier design; not suitable as current setting-out data without reconciliation |
| OpenStreetMap | Surrounding road/building/vegetation context | Community-mapped context; not the project alignment or station authority |

**Development decision (2 January 2027):** proceed immediately with the calibration-free illustrative scenery generator. The first integrated section is a visual prototype and requires device testing. Accurate GIS alignment and station-coordinate verification are deferred until a later enhancement stage. The GIS-based renderer remains available for that future stage.
