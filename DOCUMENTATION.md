# ART Driver Operational Simulator — Project Documentation

**Baseline:** Concept V2.73  
**Repository:** `faisalanuar2017-dotcom/ART-Driver-VR-Simulator`  
**Deployment:** GitHub Pages  
**Scenario:** ART-001  
**Status:** Research and learning prototype

## 1. Purpose

This repository contains a browser-based, driver-perspective conceptual simulator for studying the design and development of an Autonomous Rapid Transit (ART) driver simulator. It is not an approved operational training device, vehicle controller, signalling system or safety-validation tool.

## 2. Repository files

| File | Purpose |
|---|---|
| `index.html` | Main simulator application: HTML interface, CSS styling, JavaScript state logic and A-Frame scene. |
| `README.md` | Project overview, features and version/release history. |
| `DESIGN_BASELINE.md` | Functional and technical design baseline, assumptions, workflows and verification boundaries. |
| `DOCUMENTATION.md` | This document: repository structure, architecture, operation, troubleshooting and maintenance guidance. |

## 3. Application architecture

The prototype is currently implemented as a single-page application in `index.html`.

- **Presentation layer:** HTML controls, page panels, HMI displays, OCC panels and cockpit HUD.
- **Styling layer:** CSS layout, responsive behaviour, active/disabled states and cockpit presentation.
- **Simulation layer:** JavaScript state object and functions controlling scenario progression, route, movement, CBTC mode, radio, station stop, passenger exchange, doors and faults.
- **3D layer:** A-Frame scene and camera, vehicle cabin and interactive cockpit elements.
- **Input layer:** DOM click/change handlers and pointer events for pedals and steering interactions.

Because the application is concentrated in one file, a syntax error in a script block can prevent a large group of controls from receiving event handlers. Always validate the complete script after source changes.

## 4. Main user workflows

1. Load the simulator and select the Operations or Cockpit view.
2. Complete the simulated vehicle inspection and start-up checks.
3. Select/register a CBTC operating mode.
4. Select a destination on the Vehicle HMI and set the route.
5. Establish the simulated OCC radio link.
6. Submit a movement-authority request.
7. Obtain the simulated OCC grant and complete driver acknowledgement.
8. Operate the vehicle using the available driving controls.
9. Approach and dock at stations; complete the configured door and passenger dwell sequence.
10. Use the event log and fault monitor to review normal and abnormal scenarios.

Control availability is state-dependent. A disabled button is not necessarily defective: inspect its prerequisite state and on-screen status before treating it as an interaction failure.

## 5. Control groups

- **Navigation:** Operations, OCC, HMI and Driving pages.
- **CBTC:** operating-mode selection and registration.
- **Route:** destination selector and set-route action.
- **OCC:** radio, movement request, grant/withhold and driver acknowledgement.
- **EB recovery:** acknowledge EB/fault, request CBTC reset, execute reset, then select/register a mode and obtain fresh movement authority.
- **Camera:** front, left 90° and right 90° views.
- **Station:** doors, passenger exchange, dwell and close-door/depart actions.
- **Driving:** accelerator, brake, steering, stop and reset.

## 6. Troubleshooting unresponsive controls

If many unrelated controls are unresponsive at the same time, investigate a page-level JavaScript failure before editing individual controls.

1. Open the deployed page in a desktop browser.
2. Perform a hard refresh using **Ctrl+Shift+R**.
3. Open Developer Tools (F12) and select **Console**.
4. Reload the page and inspect the first red error. The first parse/runtime error is usually more useful than later cascading errors.
5. Record the exact error message and file/line number.
6. Confirm the relevant script block loads and that the expected DOM element IDs exist.
7. Check whether the control is disabled by its current simulation-state prerequisites.
8. Test in a current Chromium-based browser and, where possible, a second browser/device.

### Common distinction

- **All or most controls fail:** suspect a JavaScript parse error, an exception during initialisation, or an overlay intercepting pointer events.
- **Only one control fails:** inspect its element ID, event-handler registration, disabled condition and target function.
- **Selector opens but value cannot be changed:** inspect CSS overlays, pointer-events, focus behaviour and selector options.
- **Button is grey/disabled:** inspect its state prerequisites; do not bypass safety/state gates simply to make it clickable.

## 7. Source maintenance and release control

- Fetch the latest file from the `main` branch before editing.
- Preserve existing functions and features unless a change is explicitly intended.
- Make small, traceable changes and update the version/title and release notes.
- Check for malformed quotes, template literals, escaped newlines and missing braces/parentheses.
- Verify that all expected element IDs exist and that event handlers are registered only after the elements are available.
- Review the browser Console after deployment.
- Keep README and design baseline aligned with the version in `index.html`.

## 8. V2.73 change note

V2.73 corrects the malformed JavaScript expression in the driver station-side readout by using `textContent` rather than an HTML string containing unescaped quotation marks. The V2.71 correction to malformed escaped line breaks in the EB recovery update is retained. These corrections address identified source-level blockers, but do not constitute end-to-end browser testing. Live control interaction must still be verified after deployment.

## 9. Safety and validation boundary

All vehicle dynamics, speed limits, station approach behaviour, CBTC modes, movement authority, OCC actions, emergency-brake recovery, platform-side assignments and door logic are illustrative. They must not be treated as approved KUTS operating requirements or used to train or assess operational drivers without formal engineering validation, hazard analysis, stakeholder approval and controlled verification against authoritative project documents.


## V2.73 correction note

A missing `setCockpitHudMinimised(minimised)` function declaration left its body orphaned and caused a script parse failure. The declaration has been restored. The complete inline JavaScript passes syntax parsing. This does not replace browser testing of all controls.
