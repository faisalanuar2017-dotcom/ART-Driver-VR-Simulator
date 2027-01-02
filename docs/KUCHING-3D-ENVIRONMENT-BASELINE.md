# Kuching Semi-Realistic 3D Environment Baseline

**Project:** ART Driver Operational Simulator  
**Baseline:** V3.36 visual development (architecture foundation)  
**Geographical scope:** Full KUTS Blue Line, Rembus Depot to Hikmah Exchange  
**Visual treatment:** Semi-realistic 3D urban Kuching  
**Rendering runtime:** Existing A-Frame 1.7.0 / bundled Three.js  
**Status:** Architecture foundation only; not yet integrated into the live simulator or geographically calibrated.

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

## 7. Integration sequence

1. Obtain and review a licensed Kuching OSM extract and verified project GIS.
2. Create a data manifest and attribution file.
3. Calibrate GIS coordinates to the existing A-Frame route coordinate system.
4. Load the renderer after A-Frame has initialised, initially in a separate test scene.
5. Compare road/station alignment and confirm no conflict with the current camera or vehicle.
6. Integrate scenery behind the existing vehicle/cockpit without changing operational code.
7. Run regression checks for route selection, speed, CBTC, ATP/EB, deadman, OCC, station docking, doors, dwell and announcements.
8. Profile on HONOR Pad 9 and then verify WebXR/Meta Quest compatibility.

## 8. Station register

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

## 9. Data attribution

When OpenStreetMap data is used, provide visible attribution such as:
`© OpenStreetMap contributors` and link to `https://www.openstreetmap.org/copyright`. Follow ODbL requirements for distribution of adapted databases. Record the extract date, bounding area, source and processing steps in the data manifest.
