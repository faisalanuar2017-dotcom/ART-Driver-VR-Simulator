# TSP Roundabout Junction — Visual Design Note

**Project:** ART Driver Operational Simulator (concept research prototype)  
**Build:** Isolated `preview/` scene  
**Status:** Representative scenery prototype; traffic-control behaviour not implemented

## Objective

Make the ART / public-road interface at a Traffic Signal Priority (TSP) junction visible from the driver cockpit. The first scene is a representative roundabout, not a surveyed or approved KUTS junction.

## Scene content

- ART dedicated-lane crossing.
- Public-road approaches and circulating roundabout carriageway.
- Central island.
- Public traffic signal heads.
- Temporary waiting car and motorcycle placeholders.
- TSP / public traffic hold / ART priority labels.

## Conceptual sequence

1. ART approaches and a TSP priority request is initiated.
2. The traffic controller holds conflicting public traffic movements.
3. ART proceeds only after the required safe-passage indication and junction conditions are confirmed.
4. Public traffic is released after ART clears the conflict area.

A priority request is not itself permission to enter the junction. TSP is traffic-priority coordination, not an ATP speed restriction.

## Current boundary

The current update is scenery only. Signal heads are illustrative; they do not change phase in response to ART. Public traffic is not yet dynamically stopped or released, and junction clearance is not detected. Car and motorcycle geometry are temporary placeholders, not realistic imported models. Existing driving, CBTC, OCC, route, station and braking logic is not intentionally changed by this visual addition.

## Verification required

- Inspect the junction from the driver cockpit at the relevant approach.
- Check visual scale, alignment and visibility on HONOR Pad 9 / mobile Chrome.
- Confirm the roundabout does not obstruct the ART dedicated lane or driver sightline.
- Only after visual acceptance, consider replacing placeholders with licensed 3D assets and adding a separately scoped TSP behaviour demonstrator.

## Safety and research disclaimer

This is a conceptual learning scene only. It is not an approved traffic-signal design, junction-control system, operational procedure or validated safety function.
