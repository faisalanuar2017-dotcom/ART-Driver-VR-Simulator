# ART Driver Operational VR Simulator — Prototype V1

## Purpose
A browser-based WebXR training demonstrator for a driver-perspective ART cabin and scripted OCC communication. It demonstrates the normal training workflow from driver reporting to simulated revenue-line entry.

## Included
- `index.html` — complete A-Frame scene, driver dashboard, scripted OCC controller and scenario state logic.
- `DESIGN_BASELINE.md` — architecture, scenario, boundaries and development notes.

## Run on Windows
1. Extract this folder.
2. Open a terminal in this folder.
3. Run `py -m http.server 8000`
4. Open `http://localhost:8000` in Chrome.
5. Use the buttons in the panel. You can also use WASD and mouse look in the 3D cabin.
6. To test VR, use a secure HTTPS host and open the URL in the Meta Quest Browser. Select Enter VR. A-Frame and its CDN must be reachable.

## Prototype interactions
- Report for duty
- Cabin inspection
- Simulated start-up
- Simulated system check
- Call OCC
- Request simulated movement authorisation
- Acknowledge OCC instruction
- Simulated departure
- Confirm revenue-line entry
- View assessment summary
- Reset scenario

## Important limitations
This is a concept demonstrator, not an approved training device or operational control system. It does not interface with a real ART vehicle, OCC, hydrogen system, LiDAR, virtual track, signalling, traffic signal priority or movement authority system. All vehicle indications and OCC decisions are illustrative. Replace the scenario, terminology, checks, interlocks and assessment criteria with approved project documentation and obtain engineering, operations, safety and training validation before formal use.
