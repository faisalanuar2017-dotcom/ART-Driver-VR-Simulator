# ART Driver Operational Simulator — V3.36 Kuching Preview

This folder contains an isolated preview copy of the simulator with the first calibration-free Kuching scenery layer integrated.

- Preview entry: `index.html`
- Scenery module: `src/kuching-3d/kuching-illustrative-scene.js`
- The root `index.html` remains unchanged.
- This is a conceptual visual prototype, not an approved training or vehicle-control system.
- The urban scenery is illustrative and is not geographically aligned to the actual KUTS route.

## Test
Open the GitHub Pages preview URL:

`https://faisalanuar2017-dotcom.github.io/ART-Driver-VR-Simulator/preview/`

On mobile Chrome, reload the page if an older cached copy appears. Confirm the header reads V3.36 Kuching Environment Preview, then inspect the forward view and both side windows. Record any frame-rate drops, overlapping buildings, or objects obstructing the ART corridor.


## Representative TSP roundabout junction — January 2027

The preview includes one representative TSP roundabout scene at the existing forward junction location. The visual layer contains:

- Public-road approaches and a circulating roundabout carriageway.
- A central landscaped island.
- The ART dedicated-lane crossing.
- Illustrative public-traffic signal heads.
- Temporary car and motorcycle placeholders on the held approach.
- TSP / public-traffic-hold / ART-priority visual labels.

### Intended TSP concept

Traffic Signal Priority coordinates the junction for an approaching ART. The public traffic controller holds conflicting car and motorcycle movements; ART proceeds only after the required safe-passage indication is confirmed. Public traffic is released after ART has cleared the conflict area. A priority request alone is not permission for ART to enter the junction.

### Current implementation boundary

This commit adds scenery only. It does not implement or validate the TSP request, traffic-signal phase changes, public-traffic holding, junction-clearance detection or release sequence. The car and motorcycle are temporary primitive placeholders, not realistic imported 3D assets. The junction is illustrative and is not a surveyed KUTS location or approved traffic-engineering design. Existing ART movement, CBTC, OCC, station and braking logic is intended to remain unchanged.

Test from the driver cockpit and check the roundabout visibility, approach alignment, scale and tablet performance before extending the visual design to other TSP locations.
