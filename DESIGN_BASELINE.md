# ART Driver Operational Simulator — Design Baseline V2.98

**Document status:** Research and development baseline  
**Simulator version:** Concept Prototype V2.98  
**Scenario:** ART-001  
**Primary perspective:** Seated ART driver  
**Technology:** HTML, CSS, JavaScript, A-Frame 1.7.0 and WebXR

## 1. Purpose and design intent

This project is a research and learning demonstrator exploring how to design and develop a driver-perspective simulator for an Autonomous Rapid Transit (ART) vehicle.

The conceptual simulator represents a driver cabin with a steering wheel and foot-operated accelerator and brake controls, an illustrative vehicle HMI, a hydrogen fuel-cell propulsion concept, simulated radio communication with an Operations Control Centre (OCC), and a generic movement-supervision workflow.

The project is intended to support experimentation with 3D environments, human-machine interaction, vehicle-state simulation, scenario logic, radio interaction and immersive VR development. It is not an approved operational simulator, a validated representation of the SMSB ART vehicle, or a vehicle-control application.

## 2. Design principles

1. **Driver-perspective experience:** The trainee remains in a seated, forward-facing driver perspective.
2. **Conceptual engineering design:** Cabin layout, display arrangement and control placement are independently designed as a conceptual model. Actual vehicle conformity is not claimed.
3. **Separation of functions:** Driver inputs, vehicle/HMI state, propulsion concept, guidance concept, OCC communication, movement authority and scenario logic are represented as distinct functional areas.
4. **Explicit OCC decision:** A driver's movement request does not automatically grant authority. A separate simulated OCC action is required, followed by driver acknowledgement.
5. **Research-only modelling:** Vehicle states, system indications, movement response and radio messages are illustrative.
6. **No live interfaces:** The prototype is disconnected from all real ART, hydrogen, guidance, signalling, OCC and operational systems.

## 3. Conceptual cockpit and driver controls

### 3.1 Driver position and cabin

- Seated driver eye position and first-person camera.
- Conceptual cabin shell and panoramic front windscreen.
- Forward external guideway scene.
- Dashboard and HMI arrangement.
- Steering wheel positioned in front of the driver.
- Footwell with separate illustrative brake and accelerator pedals.
- Left-side system status area and right-side OCC radio area.

### 3.2 Driver controls

| Control | Conceptual role | V2.0 implementation |
|---|---|---|
| Steering wheel | Driver steering input | Button-based left/right input changes the displayed steering angle and wheel orientation |
| Accelerator pedal | Driver propulsion demand | Simulated press increases the displayed speed in discrete increments |
| Brake pedal | Driver braking input | Simulated press decreases the displayed speed in discrete increments |
| Release pedals | Release foot-control input | Returns the pedal indication to released |
| Controlled stop | Training convenience action | Sets the simulated speed to zero and records an event |

The current speed response is deliberately simplified. It is not a physical vehicle-dynamics model and does not represent actual ART steering, acceleration, braking, traction or handling performance.

## 4. Vehicle HMI concept

The vehicle HMI is organised around the following conceptual information groups.

| HMI group | Intended information |
|---|---|
| Vehicle identity and mode | Vehicle identifier and simulated operating mode |
| Hydrogen / fuel-cell concept | Illustrative hydrogen-system and fuel-cell state |
| Propulsion | Illustrative propulsion readiness |
| Guidance | Illustrative LiDAR/guidance availability |
| Steering | Illustrative steering-system status |
| Braking | Illustrative braking-system status |
| Communication | OCC radio-link status |
| Movement authority | Request, grant and acknowledgement state |
| Driving information | Simulated speed and steering input |
| Event log | Driver actions, OCC messages and scenario events |

No real hydrogen pressure, fuel-cell operating limits, purge sequence, isolation state, safety interlock, diagnostic code, alarm threshold or manufacturer-specific start-up logic is modelled. HMI labels and values are not manufacturer data.

## 5. Hydrogen propulsion concept

The simulator includes a conceptual hydrogen/fuel-cell status area to explore how propulsion-system information may be presented to a driver.

V2.0 currently uses simplified illustrative states, including standby and simulated ready. It does not calculate hydrogen consumption, fuel-cell power, battery energy, thermal state, high-pressure storage, ventilation, leak detection or hydrogen safety logic.

Any future hydrogen-system model must remain an abstract research model unless supported by reliable system architecture, equipment data and authorised technical requirements. Real operating instructions and safety responses must not be inferred from this prototype.

## 6. Guidance and movement-supervision concept

The design recognises a conceptual separation between:
- Driver steering and foot controls.
- Vehicle propulsion and braking.
- Onboard monitoring and vehicle HMI.
- Guidance / LiDAR concept.
- OCC communication.
- Movement supervision and authority.

The prototype uses the neutral term **movement supervision**. It does not establish that the actual ART uses CBTC. CBTC-specific architecture, messages, movement-authority logic, train-control functions or interfaces must not be introduced as factual ART characteristics until the project's approved system architecture confirms them.

## 7. OCC communication and authority workflow

The OCC function is represented as a simulated training role. V2.0 provides:
- Establish simulated radio communication.
- Submit a simulated movement request.
- Display a separate simulated OCC grant action.
- Record driver acknowledgement.
- Enable simplified driving interactions only after acknowledgement of the simulated authority.

The radio dialogue and authority messages are examples created for the demonstrator. They are not approved SMSB radio phraseology, communications protocol, operational authority or permission to move.

## 8. Scenario ART-001 — normal training sequence

| Stage | Scenario state | V2.0 behaviour |
|---|---|---|
| S00 | Vehicle assigned | Initial state; ART-01 assigned for training |
| S01 | Driver reporting complete | Driver reporting action recorded |
| S02 | Cabin inspection complete | Inspection action recorded |
| S03 | Simulated start-up complete | Illustrative hydrogen/fuel-cell and propulsion state set to simulated ready |
| S04 | System readiness reviewed | Illustrative HMI review marks selected conceptual status items available |
| S05 | OCC communication established | Simulated radio link is established and event logged |
| S06 | Movement request submitted | Driver request recorded; no automatic grant occurs |
| S07 | Simulated authority granted | Separate OCC-role action records the simulated grant |
| S08 | Simulated authority acknowledged | Driver acknowledgement recorded; simplified driving controls become available |

V2.0 does not yet implement a validated route, actual departure movement, revenue-line entry, stopping points, speed profile, traffic signal priority or operational journey. These are potential future research increments, subject to a defined and validated scenario model.

## 9. Software and runtime architecture

### 9.1 Current prototype implementation

V2.0 is a single-page web application using:
- HTML for the application structure.
- CSS for the operations panel, HMI tabs and responsive layout.
- JavaScript for scenario state, UI updates, event logging and simple control behaviour.
- A-Frame 1.7.0 for the 3D scene and WebXR entry.
- A-Frame CDN dependency for loading the framework.

### 9.2 Logical modules

The current single-file implementation combines functions that may be separated as the project develops:

1. Driver Interface — operational panel, HMI tabs and cockpit view.
2. Cabin and Interaction — 3D cabin, steering wheel, pedals and clickable controls.
3. Vehicle State Model — illustrative propulsion, guidance, steering, braking and speed state.
4. HMI Presentation — vehicle status, warnings/indications and driving information.
5. Radio / OCC Simulation — simulated communication, request, grant and acknowledgement.
6. Scenario State Machine — workflow sequencing and state gating.
7. Event Logger — driver and OCC events displayed in the event log.
8. VR Interaction — A-Frame camera, cursor and controller laser interaction.

### 9.3 Candidate modular structure for later development

```text
src/
  core/
    ScenarioStateMachine.js
    EventBus.js
  cabin/
    CabinScene.js
    DriverControls.js
  vehicle/
    VehicleState.js
    SteeringModel.js
    PropulsionModel.js
    BrakeModel.js
  hmi/
    DriverHMI.js
    SystemStatus.js
  occ/
    OCCController.js
    RadioService.js
    MovementSupervision.js
  scenarios/
    ART-001.json
  assessment/
    AssessmentLogger.js
assets/
  models/
  textures/
  audio/
index.html
README.md
DESIGN_BASELINE.md
```

This is a proposed future structure; V2.0 currently keeps the implementation in `index.html`.

## 10. Interaction and device support

- Desktop: mouse interaction with the operations panel and 3D scene.
- Tablet: touch interaction with the responsive operations interface and 3D scene.
- VR: A-Frame WebXR entry and controller laser interaction are included as a prototype capability.
- Meta Quest 3: intended future immersive test platform, subject to browser/WebXR compatibility and interaction testing.

The prototype loads A-Frame from a CDN and therefore requires internet access. Immersive WebXR normally requires a supported browser and secure origin such as HTTPS or localhost.

## 11. Research limitations and assurance boundary

This is a disconnected research and learning demonstrator. It has no connection to an ART vehicle, hydrogen equipment, LiDAR, signalling, CBTC, OCC or any operational network.

The following are not validated or implemented as real system functions:
- Actual ART cabin geometry and control placement.
- Actual hydrogen/fuel-cell start-up and shutdown logic.
- Vehicle diagnostic values, alarms, limits and interlocks.
- Actual steering, propulsion and braking dynamics.
- Actual LiDAR/guidance behaviour.
- Actual movement-control or signalling architecture.
- Actual OCC radio protocol and movement-authority process.
- Operational driving rules, restrictions and emergency responses.
- Formal competency standards or assessment criteria.

The simulator must not be used for real vehicle operation, operational decision-making or formal competency assessment. Any future formal training use would require a defined verification and validation programme and review by appropriately authorised operations, engineering, safety and training personnel against approved project documentation.

## 12. Future development roadmap

| Increment | Research / development focus |
|---|---|
| V2.0 | Conceptual cockpit, steering/pedal interactions, illustrative hydrogen HMI, OCC communication and generic movement-supervision workflow |
| V2.5 | Improve cabin proportions, seated viewpoint, external scenery, control interaction and visual HMI layout |
| V3.0 | Develop structured vehicle-state models, configurable scenarios, illustrative fault states and event logging |
| V3.5 | Explore more detailed vehicle dynamics and subsystem simulation using explicit assumptions and test cases |
| V4.0 | Improve immersive VR interaction for Meta Quest 3 and evaluate Unity/OpenXR if appropriate |
| V5.0 | Explore instructor configuration, scenario scoring, replay and research assessment reports |

## 13. Version history

- **V1.0:** Initial browser-based driver-cabin demonstrator and scripted OCC workflow.
- **V1.1:** Corrected the 3D cabin view and windscreen visibility.
- **V1.2:** Added operations-panel and cockpit viewing modes.
- **V2.0:** Introduced the conceptual steering/accelerator/brake arrangement, illustrative hydrogen/fuel-cell HMI, OCC request/grant/acknowledgement workflow and generic movement-supervision concept.


## 14. V2.1 — Forward environment and sound design

### 14.1 Forward road scene
V2.1 extends the conceptual exterior environment ahead of the front windscreen. It includes:
- A longer simulated road/guideway surface.
- Visible road-edge markings and broken centre markings.
- A conceptual junction with cross markings.
- Illustrative roadside traffic-signal heads.
- Simple roadside barriers, trees and low-rise buildings.
- A distant "SIMULATED GUIDEWAY" marker.

These objects are scenery for visualisation and are not a survey-accurate road, approved ART guideway, traffic-signal design, TSP arrangement or route representation.

### 14.2 Sound design
V2.1 adds a user-controlled SOUND ON/OFF function:
- Low-level synthetic cabin ambience.
- Short interface feedback tones.
- Short radio-style tones when simulated OCC messages are logged.

Audio uses browser-generated tones/oscillators; it is not recorded vehicle sound, a real hydrogen fuel-cell sound signature, actual radio audio or approved OCC voice protocol. The user must enable sound through a button because browser audio policies generally require a user gesture. Device/browser support and volume behaviour must be tested.

### 14.3 Version history update
- **V2.1:** Extended forward road/guideway scenery and added optional synthetic cabin ambience and interface/radio audio cues.


## 15. V2.2 — Forward road visibility and live cockpit HMI

### 15.1 Driver viewpoint and dashboard geometry
The driver camera eye position is adjusted upward and the dashboard body is lowered to reduce obstruction of the view through the front windscreen. The display panels remain mounted in the forward dashboard area.

### 15.2 Forward road / guideway scene
The previous exterior scene is replaced with a higher-contrast conceptual road environment placed immediately beyond the windscreen. It contains:
- A continuous paved road surface extending into the distance.
- Road-edge lines and broken centre markings.
- Two narrow conceptual guidance-corridor markers.
- A junction and crossing markings.
- Illustrative traffic-signal heads.
- Roadside barriers, trees and low-rise buildings.
- An extended visual horizon / guideway marker.

These items are visual scenery for research and do not represent actual ART road geometry, surveyed alignment, approved virtual-track markings, traffic signals, TSP design or a route plan.

### 15.3 Live cockpit HMI status
The central driver HMI, left system display and right OCC display now receive updates from the simulator's JavaScript state. The displays are intended to show changes for:
- Hydrogen / fuel-cell simulated state.
- Propulsion readiness.
- Guidance status.
- OCC radio link.
- Movement request.
- Movement authority state and acknowledgement.

This is a visual linkage to the demonstrator's internal state, not live vehicle diagnostics or real equipment feedback.

### 15.4 Version history update
- **V2.2:** Improved the windscreen road view by changing the camera and dashboard geometry, replaced the road scenery with a more visible conceptual guideway environment, and added state-linked text on the cockpit HMI displays.


## 16. V2.3 — Console arrangement, steering interaction and OCC feedback

### 16.1 Conceptual console arrangement
V2.3 takes visual direction from a modern transit driver's console and introduces:
- A broad forward windscreen.
- A wraparound instrument desk with a lighter lower fascia and dark instrument surface.
- A central driver HMI.
- A left system-status display.
- A right OCC / movement-authority display.
- A steering wheel aligned to the seated driver position.
- Separate foot-operated accelerator and brake controls.
- Dashboard touch controls for simulated start-up, system check and OCC call.

The layout is conceptual. Dimensions, reach envelopes, ergonomics, field of view and actual device positions have not been validated against a vehicle cab.

### 16.2 Steering-wheel interaction
The steering wheel is represented as a 3D ring with hub, spokes and left/right grip touch areas. Selecting a grip changes the wheel assembly angle by a small fixed training increment. The Driving tab also retains steering-left and steering-right controls.

This is interaction scaffolding only. It does not model steering ratio, road-wheel angle, tyre dynamics, lateral acceleration, LiDAR path-following or actual ART steering characteristics.

### 16.3 Cockpit HMI status
The central, left and right HMI displays are linked to the simulator's internal state and show illustrative values for:
- Hydrogen / fuel-cell state.
- Propulsion readiness.
- Guidance status.
- OCC communication link.
- Movement request.
- OCC response.
- Movement authority and acknowledgement.
- Simulated vehicle speed.

The displays are state-linked within the software only. They do not show actual vehicle instrumentation or live diagnostic information.

### 16.4 OCC request and response workflow
When the driver submits a simulated movement-authority request:
1. The driver request is added to the event log.
2. The OCC role immediately responds with a simulated receipt message: "Request received. Stand by while the simulated OCC controller reviews the request."
3. The OCC role then makes a separate decision using either the **Grant** or **Withhold** action.
4. If granted, the driver must acknowledge the simulated instruction before simplified driving interactions become available.
5. If withheld, the status shows that the request is withheld and the driver remains stopped within the scenario. The user may submit a new request after review.

This workflow demonstrates a request, receipt, decision and acknowledgement pattern. Its messages, decision criteria, timing and authority model are illustrative, not approved SMSB procedures or a real movement-authority system.

### 16.5 Version history update
- **V2.3:** Reworked the conceptual console layout, added clickable steering-wheel grips and dashboard touch controls, linked cockpit HMI displays to simulator state, and added OCC receipt / grant / withhold / acknowledgement feedback.


## 17. V2.4 — Cockpit proportions and forward view

### 17.1 Design review input
A tablet review of the V2.3 scene showed that the large dashboard screens and steering wheel dominated the view and reduced the visible road area. The HMI text was also difficult to read at the displayed scale.

### 17.2 Geometry refinement
V2.4 introduces:
- A compact central driver display.
- Smaller left system and right OCC displays.
- A lower, lighter wraparound dashboard console.
- A smaller steering wheel positioned for a seated driver's perspective.
- A clearer windscreen frame and a longer visible forward road / guideway scene.
- Road-edge markings, discrete centre markings, a guidance-corridor visual, junction / crossing markings, illustrative signal heads, roadside trees and low-rise buildings.

### 17.3 HMI layout
The three displays have distinct conceptual roles:
- **Central:** ART identifier, simulated speed, hydrogen/fuel-cell state, propulsion, guidance, OCC link and authority.
- **Left:** hydrogen/fuel-cell, propulsion and guidance status.
- **Right:** OCC link, request state, response and authority.

The HMI uses shorter labels to fit the compact display areas. Values continue to be driven by the internal training-simulation state and are illustrative only.

### 17.4 Validation boundary
V2.4 is a visual prototype iteration. No physical measurements, driver anthropometry, reach envelope, display legibility, sightline, road geometry or actual vehicle equipment arrangement has been validated. Higher visual fidelity will require purpose-built 3D assets, materials, lighting and iterative review in the target headset / device.


## 18. V2.5 — Windscreen sightline and integrated HMI refinement

### 18.1 Design review findings
The V2.4 tablet screenshot showed three main issues:
- The HMI screens appeared as large blank rectangles.
- The display modules sat too high in the driver's forward field of view.
- The road / guideway scenery was not clearly visible through the windscreen.

### 18.2 V2.5 corrections
The following changes were made in the conceptual scene:
- Lowered the central, system and OCC HMI panels and reduced their height.
- Positioned the displays close to the dashboard top surface, rather than high in the windscreen opening.
- Removed the generic `monospace` font setting from the 3D HMI text elements and retained the A-Frame default font, which is also used by other visible scene labels.
- Reduced HMI text scale to fit the compact panels.
- Increased contrast of the road surface, road edges and centre markings.
- Adjusted the camera pitch slightly downward to expose more of the road surface through the forward windscreen.

### 18.3 Expected behaviour
The central HMI should display simulated vehicle speed, hydrogen/fuel-cell state, propulsion state, guidance state, OCC link and movement-authority state. The left and right displays show system and OCC information respectively. The display values are updated from the prototype's internal scenario state.

### 18.4 Verification status
The HTML source and DOM element references were checked after the V2.5 update. The actual visual result has not yet been confirmed on the user's HONOR Pad 9. A new screenshot review is required to confirm that the HMI text renders and the road view is visible.

### 18.5 Version history update
- **V2.5:** Reduced and lowered HMI displays, removed the generic monospace font setting, improved road contrast and adjusted the driver camera pitch to improve the forward sightline.


## 19. V2.6 — Integrated dashboard and graphical HMI

### 19.1 Dashboard design
V2.6 replaces the detached-looking display arrangement with a continuous conceptual wraparound fascia and a more coherent central instrument area. The HMI modules are positioned as integrated dashboard instruments rather than separate monitor panels.

### 19.2 Central driver display
The central display provides:
- Simulated speed in km/h.
- Hydrogen / fuel-cell state.
- Propulsion readiness.
- Guidance availability.
- Graphical status lamps for selected system groups.

### 19.3 Left system display
The left display presents concise status for:
- Hydrogen / fuel cell.
- Propulsion.
- Guidance.
- Steering.
- Braking.

### 19.4 Right OCC display
The right display presents:
- Radio-link status.
- Movement request status.
- Simulated OCC response.
- Movement-authority state.

### 19.5 Dynamic HMI linkage
Display text and indicator-lamp colours are updated from the local JavaScript scenario state. The HMI is not connected to a real vehicle network or diagnostic source. A green indication means only that the relevant illustrative state has been set by the prototype workflow.

### 19.6 Existing interaction retained
V2.6 retains:
- Steering-wheel left/right grip interactions.
- Simplified accelerator and brake controls.
- Driver reporting, cabin inspection, simulated start-up and system review.
- Simulated OCC radio link, request receipt, grant/withhold decision and driver acknowledgement.
- Optional synthetic cabin ambience and interface/radio tones.
- Roadside visual environment through the windscreen.

### 19.7 Verification boundary
The source includes the new dashboard geometry, HMI text elements, indicator lamps and state-update logic. The visual layout and text legibility require confirmation on the HONOR Pad 9 and, later, Meta Quest 3. No actual cab dimensions, display ergonomics, control positions or ART subsystem data have been validated.

### 19.8 Version history update
- **V2.6:** Replaced the monitor-like layout with a continuous conceptual dashboard, added a central speed/status display, left subsystem display, right OCC display, and state-linked indicator lamps.


## 20. V2.7 — Interaction bootstrap repair and reduced dashboard footprint

### 20.1 V2.6 issue
The V2.6 HTML contained a malformed inline script opening boundary immediately after the A-Frame scene. Consequently, the browser parsed the application JavaScript as ordinary page content instead of executing it. This explains why tabs, cockpit-view controls, OCC actions and driving controls did not respond.

### 20.2 Interaction repair
V2.7 restores the `<script>` opening tag immediately after the closing A-Frame scene. Existing JavaScript scenario logic and event handlers are retained. Source-level checks confirm:
- One A-Frame scene closing tag.
- Matching inline script opening and closing tags.
- No missing HTML element IDs among the JavaScript references extracted from `$(...)` selectors.
- Retained handler definitions for page tabs, cockpit view, full screen, reset, OCC workflow, steering, accelerator and brake.

### 20.3 Cockpit geometry refinement
The HMI modules have been reduced and lowered to occupy a narrower band immediately above the dashboard fascia. The central display retains the speed gauge and concise vehicle status. The left display shows subsystem readiness. The right display shows OCC link, request, response and authority. The forward road scene is retained.

### 20.4 Expected tablet behaviour
On the HONOR Pad 9 browser:
- Selecting OVERVIEW, VEHICLE HMI, OCC RADIO or DRIVING should switch the operations panel content.
- COCKPIT VIEW should hide the operations panel; SHOW OPERATIONS PANEL should restore it.
- FULL SCREEN should enter/exit browser full screen where supported.
- Scenario buttons should update the workflow, HMI status and event log.
- OCC request should produce a receipt / stand-by message, followed by a separate grant or withhold action.
- Steering grips and Driving-tab steering buttons should change the displayed wheel angle after simulated authority acknowledgement.

### 20.5 Verification boundary
The source repair is confirmed at repository level. The live GitHub Pages build and actual tablet interaction need a fresh user test. The controls remain conceptual simulation interactions and do not connect to any real vehicle system.

### 20.6 Version history update
- **V2.7:** Restored the broken JavaScript bootstrap, retained the existing control handlers and reduced the HMI/dashboard footprint to improve forward scenery visibility.


## 21. V2.8 — Seated driver eye-level camera refinement

### 21.1 Design objective
The V2.7 tablet review showed a viewpoint that did not feel like a natural seated driver's sightline. The initial camera pitch was angled slightly upward and the wide field of view increased the impression of looking across the dashboard at an oblique angle.

### 21.2 Camera settings
V2.8 adopts the following conceptual viewing parameters:
- Camera position: x = 0, y = 1.62 m, z = 0.30 m.
- Initial camera pitch: -2 degrees, a small downward viewing angle towards the road.
- Field of view: 70 degrees.

The camera remains centred on the vehicle longitudinal axis. User look-controls remain enabled for subsequent visual inspection.

### 21.3 Expected viewing behaviour
The intended result is a more natural forward gaze from a seated driver's eye position, with the road visible ahead and the HMI/steering wheel occupying the lower visual field. The view should avoid a pronounced upward tilt and minimise wide-angle distortion.

### 21.4 Verification boundary
The camera settings are conceptual starting values, not measured dimensions or validated human-factors parameters. Final eye position, eye point, display sightlines, field of view and viewing angles would require vehicle cab measurements and ergonomic validation. The updated view must be checked on the HONOR Pad 9 and subsequently in the Meta Quest 3 headset.

### 21.5 Version history update
- **V2.8:** Adjusted the seated camera position, set a slight downward viewing pitch and reduced the field of view to create a more natural driver-eye perspective.


## 22. V2.9 — Solid road geometry and version-label correction

### 22.1 Review finding
The V2.8 tablet screenshot still displayed V2.7 in the operations panel and cabin label, despite the browser page title and URL using V2.8. The road surface also remained visually indistinct through the windscreen.

### 22.2 Version-label correction
The following visible labels are aligned to V2.9:
- HTML document title.
- Operations-panel prototype version.
- 3D cabin scene title.

### 22.3 Road geometry change
The outside environment's road and terrain surfaces are changed from thin plane meshes to solid 3D box meshes:
- A solid dark road body with a clear top surface.
- A separate lower terrain body in green-grey.
- High-contrast road-edge strips.
- Narrow conceptual corridor markers.
- Repeated centre markings starting near the windscreen.
- A transverse junction / crossing, illustrative signals, trees and low-rise buildings.

The solid road body is raised slightly above the surrounding terrain to reduce coincident-surface and visibility issues. This is a visual rendering technique, not a real road cross-section.

### 22.4 Driver viewpoint
The camera eye height remains 1.62 m. Initial pitch is adjusted to 4 degrees downward, with a 70-degree field of view. These settings are provisional visual assumptions, not measured ART cab ergonomics.

### 22.5 Verification status
The source file was checked for the new road mesh, road-edge markings, version labels, script boundaries and JavaScript syntax. Actual road visibility remains subject to confirmation on the HONOR Pad 9.

### 22.6 Version history update
- **V2.9:** Replaced thin road planes with solid road and terrain meshes, increased road contrast, corrected visible version labels and adjusted camera pitch slightly downward.


## 23. V2.10 — Driver station position and HMI sightline

### 23.1 Design review finding
The V2.9 first-person screenshot showed that the driver seat / wheel relationship and the HMI cluster were not yet convincing ergonomically. The HMI upper portions occupied too much of the forward visual line, making it difficult to monitor the road and instruments together.

### 23.2 Driver station adjustment
The conceptual seat and driver eye point are moved forward together:
- Seat cushion centre: longitudinal coordinate changed from z = +0.72 m to z = +0.52 m.
- Seat backrest centre: longitudinal coordinate changed from z = +1.06 m to z = +0.86 m.
- Driver camera: longitudinal coordinate changed from z = +0.30 m to z = +0.10 m.
- Driver eye height remains y = 1.62 m.
- The steering-wheel assembly is moved forward from z = -1.43 m to z = -1.23 m.

This is a nominal 0.20 m adjustment in the conceptual model. The coordinate changes are model-space values and must not be treated as actual ART cab dimensions.

### 23.3 HMI glance zone
The central, left and right HMI display modules are lowered from their prior positions:
- Central screen centre moves from y = 1.49 m to y = 1.23 m.
- Left and right screen centres move from y = 1.48 m to y = 1.23 m.
- Display heights are reduced to keep the upper screen edges below the driver's approximate straight-ahead sightline.
- Text and status elements are repositioned within their respective display modules.
- Existing HMI data bindings to the scenario state and status lamps are retained.

The intent is to keep the forward road view as the primary sightline and place HMI information in a lower glance zone, not to prescribe a validated display arrangement.

### 23.4 Road and dashboard retention
The solid road body, edge markings, conceptual guidance-corridor lines, junction, signal heads and roadside scenery are retained. The dashboard fascia, steering grips, accelerator, brake, dashboard touch controls, OCC radio functions and workflow logic are also retained.

### 23.5 Human-factors validation required
A proper ergonomic review should verify:
- Driver eye ellipse / seated eye point for the intended driver population.
- Primary road sightline and near-field road visibility over the dashboard.
- Display sightline, glance angle, legibility and information hierarchy.
- Steering-wheel reach, posture and adjustment range.
- Pedal reach, ankle / knee posture and seat travel.
- Clearance, ingress / egress and occupant restraint interfaces.

No measured ART cab data or human-factors standard compliance is claimed by this prototype iteration.

### 23.6 Version history update
- **V2.10:** Moved the conceptual seat, eye point and steering wheel forward by 200 mm, lowered the HMI cluster into a lower glance zone and retained the road and scenario-interaction features.


## 24. V2.11 — Raised driver station, relocated pedals and angled HMI

### 24.1 Design review input
The V2.10 first-person view prompted a further ergonomic adjustment:
- Driver seat should move forward and rise.
- Brake and accelerator pedals should be moved forward into a footwell beneath the cockpit / dashboard.
- Steering wheel should rise into closer vertical alignment with the HMI.
- HMI screens should be tilted toward the driver rather than remaining in a flat, straight vertical plane.

### 24.2 Driver seat and eye-point update
The conceptual driver seat is moved forward and lifted:
- Seat cushion centre: (x=0, y=0.72 m, z=0.23 m).
- Seat backrest centre: (x=0, y=1.30 m, z=0.58 m).
- Camera eye point: (x=0, y=1.76 m, z=-0.08 m).

Compared with V2.10, the seat assembly rises by approximately 0.14 m and moves forward by approximately 0.29 m in model coordinates. The camera eye point rises by approximately 0.14 m and moves forward by approximately 0.18 m. These are model-space changes, not actual ART vehicle dimensions.

### 24.3 Steering wheel update
The steering assembly is moved to (x=0, y=0.99 m, z=-1.35 m). This raises the steering-wheel centre into closer vertical alignment with the central HMI. Existing steering interaction IDs and rotation logic are retained.

### 24.4 Pedal / footwell update
The brake and accelerator pedal support and clickable pedal plates are relocated forward to z=-1.22 m, with pedal plate centres at y=0.385 m. Pedal labels are moved forward with the plates. The arrangement is intended to place pedals beneath the cockpit fascia and in front of the raised seat.

### 24.5 HMI driver-facing angle
Each HMI screen has been grouped into a dedicated assembly:
- Left system HMI: assembly rotation (x=10°, y=+10°, z=0°).
- Central driver HMI: assembly rotation (x=10°, y=0°, z=0°).
- Right OCC HMI: assembly rotation (x=10°, y=-10°, z=0°).

The 10-degree pitch reclines the display surface toward the seated driver. The additional inward yaw angles on the two outer screens orient them toward the driver centreline. Existing child IDs for display values, rings and status lamps are retained for dynamic updates.

### 24.6 Interaction and road retention
V2.11 preserves:
- Driver workflow and scenario state machine.
- Vehicle HMI, OCC radio and driving tabs.
- Simulated request / receipt / grant / withhold / acknowledgement sequence.
- Steering grips, accelerator and brake interactions.
- Road mesh and visible roadside scenery.
- Cockpit / operations view and sound controls.

### 24.7 Human-factors validation required
The proposed locations and angles are visualisation values, not certified ergonomic values. Before operational use, the design would need:
- Actual ART cab reference dimensions and datum.
- Intended driver population and anthropometric percentiles.
- Adjustable seat travel and seat height envelope.
- Eye ellipse, sightline and dashboard occlusion check.
- Steering reach and posture check.
- Pedal reach, foot clearance and leg posture check.
- HMI glance angle, legibility, glare and information-priority assessment.
- Accessibility, ingress / egress and restraint-system clearance assessment.

### 24.8 Version history update
- **V2.11:** Moved and raised the seat, raised the eye point and steering wheel, moved the pedals forward under the cockpit and angled the three HMI assemblies toward the driver.


## 25. V2.12 — Forward driver station, footwell pedal and HMI orientation adjustment

### 25.1 Design review input
The V2.11 screenshot showed a useful forward road view, but further adjustment was requested:
- Move the seat further forward to improve the apparent road and side-scene view.
- Move both brake and accelerator pedals further forward beneath the cockpit.
- Increase the HMI slant toward the driver's viewing position.

### 25.2 Seat and eye point
The seat is advanced a further 0.30 m in model coordinates:
- Seat cushion centre changes from z = +0.23 m to z = -0.07 m.
- Seat backrest centre changes from z = +0.58 m to z = +0.28 m.
- Camera eye point changes from z = -0.08 m to z = -0.38 m.
- Seat heights and nominal camera eye height (1.76 m) are retained.

The camera translation is coordinated with the seat translation to keep the first-person point of view consistent with the conceptual occupant position.

### 25.3 Forward pedal position
Both pedal supports and pedal plates are moved into the forward footwell:
- Brake support and plate centre: z = -1.88 m.
- Accelerator support and plate centre: z = -1.88 m.
- Pedal labels are repositioned to the same forward footwell region.

The existing brake and accelerator DOM IDs remain unchanged so the event handlers remain attached. This change is a visual layout assumption only; foot length, ankle movement, knee angle, heel support, pedal spacing, reach and seat travel have not been validated.

### 25.4 HMI orientation
The three HMI displays remain grouped as separate assemblies. Their orientation is changed:
- Left system display: 20 degrees recline toward the driver and 15 degrees inward yaw.
- Central driver display: 20 degrees recline toward the driver, 0 degrees yaw.
- Right OCC display: 20 degrees recline toward the driver and 15 degrees inward yaw.

The previous orientations were 10 degrees recline and 10 degrees inward yaw for the side displays. The change aims to make the screens more readable from the updated seated eye point. Actual display readability, viewing distance, glare, reflections and recommended glance angles need human-factors assessment.

### 25.5 Retained functionality
V2.12 retains:
- Road / guideway visual environment.
- Driver overview and vehicle HMI panels.
- Simulated hydrogen / fuel-cell and propulsion status.
- LiDAR / guidance status indicators.
- OCC radio request / receipt / grant / withhold / acknowledgement flow.
- Steering-wheel interaction.
- Brake and accelerator controls.
- Full-screen and cockpit / operations view controls.

### 25.6 Verification boundary
The source was checked for JavaScript syntax, matching HTML IDs, updated seat / pedal / HMI geometry, and retained road and interaction functions. The final ergonomic impression and rendering must still be reviewed on the HONOR Pad 9 and Meta Quest 3. No actual vehicle interface or safety-critical behaviour is represented.

### 25.7 Version history update
- **V2.12:** Advanced seat and eye point by a further 300 mm, relocated both pedals forward beneath the cockpit, and increased HMI recline / inward orientation.


## 26. V2.13 — Side-offset pedal visibility and footwell layout

### 26.1 Design review finding
The V2.12 first-person screenshot showed that the steering wheel obscured much of the pedal geometry. Although the pedal objects were placed forward beneath the cockpit, their projected positions remained close to the steering centreline.

### 26.2 V2.13 pedal arrangement
The two pedal controls are now modelled as distinct side-offset assemblies:
- **Brake:** left side of the driver's footwell.
- **Accelerator:** right side of the driver's footwell.
- Both assemblies are located low and forward beneath the dashboard.
- A common visual footwell base provides a clear reference surface.
- Each pedal face is inclined slightly toward the driver and has an associated support block.
- BRAKE / ACCELERATOR and PRESS labels make the functions easier to distinguish in the first-person view.

### 26.3 Interaction continuity
The original element IDs `brake3d` and `accelerator3d` are retained. Existing JavaScript event handlers therefore continue to bind to the relocated pedal objects without changing the training state-machine functions.

### 26.4 Retained driver station
V2.13 retains the V2.12 seat and eye point, steering wheel, angled left / central / right HMI assemblies, road scenery, dashboard buttons, simulated OCC request / grant / withhold / acknowledgement workflow, and cockpit / operations view.

### 26.5 Human-factors validation required
The side-offset arrangement improves visual separation in the prototype but does not establish a validated pedal layout. Further review should check:
- Driver foot spacing and natural ankle / knee posture.
- Accelerator and brake reach without lateral body movement.
- Heel-rest location and foot transfer path between pedals.
- Clearance from steering column, seat structure and dashboard.
- Pedal face angle, travel, actuation force and return behaviour.
- Visibility and legibility in the seated position.

Actual ART cab measurements and authorised human-factors review are required before treating the arrangement as a representative vehicle layout.

### 26.6 Version history update
- **V2.13:** Separated the brake and accelerator into visible left / right footwell assemblies while retaining the existing interactive control IDs.


## 27. V2.14 — Integrated HMI instrument fascia and driver-facing displays

### 27.1 Design review input
The V2.13 view showed the three HMI screens as distinct monitor-like objects mounted on top of the dashboard. The requested visual direction is closer to a photorealistic transit cockpit in which the displays are recessed into a single wraparound instrument panel and angled toward the driver.

### 27.2 Unified instrument fascia
V2.14 adds a continuous instrument fascia behind the three display modules:
- A single dark upper instrument surround spans the left, central and right HMI zones.
- Upper and lower trim lines frame the instrument area.
- Angled side wings blend the instrument housing into the wraparound dashboard console.
- The lower light-coloured console surface remains in place, creating a two-tone dashboard finish.

The shared fascia is intended to visually connect the three display zones and reduce the appearance of detached monitor panels.

### 27.3 Display orientation
The left, central and right display groups remain independently positioned:
- Left subsystem HMI: 24 degrees recline toward the driver and 18 degrees inward yaw.
- Central driver HMI: 24 degrees recline toward the driver, centred on the vehicle axis.
- Right OCC HMI: 24 degrees recline toward the driver and 18 degrees inward yaw.

These are visualisation angles, not validated recommended viewing angles. The central screen remains aligned to the vehicle centreline.

### 27.4 Display appearance and hierarchy
The display housings and glass colours are refined to blend into the instrument fascia. Selected headings and status text sizes are increased. The display roles remain:
- **Left:** hydrogen / fuel-cell, propulsion, guidance, steering and braking status.
- **Central:** simulated speed and primary vehicle status.
- **Right:** OCC link, movement request, OCC response and movement authority.

The existing HTML element IDs are retained so the JavaScript state update logic remains connected.

### 27.5 Retained functionality
V2.14 retains the V2.13 seat, eye point, steering wheel, separated left / right pedals, dashboard buttons, road / guideway environment, scenario workflow, simulated OCC decision / acknowledgement process, cockpit view, operations panel and sound controls.

### 27.6 Verification boundary
The source was checked for JavaScript syntax, unresolved DOM element references, preserved HMI IDs, pedal IDs, road mesh and interaction handlers. The visual effect of the fascia and screen mounting must be confirmed in the browser on the HONOR Pad 9 and subsequently in Meta Quest 3. No measured ART cab geometry or human-factors compliance is claimed.

### 27.7 Version history update
- **V2.14:** Added a shared instrument fascia, top / lower trim, wraparound side wings, refined HMI appearance and slightly increased driver-facing screen angles.


## 28. V2.15 — Slim instrument fascia and compact HMI layout

### 28.1 Design review finding
The V2.14 tablet screenshot confirmed that the shared fascia connected the three displays, but its height and width produced an oversized dark structure that intruded into the forward windscreen view. The side HMI modules also approached the edges of the visible field, and the 3D scene title was clipped by the display boundary.

### 28.2 Slim fascia geometry
V2.15 changes the fascia to a lower-profile structure:
- Fascia centre: (x=0, y=1.19 m, z=-2.205 m).
- Fascia width reduced to 4.12 m model units.
- Fascia height reduced to 0.50 m model units.
- Fascia depth reduced to 0.20 m model units.
- Upper trim lowered to y=1.435 m.
- Lower trim adjusted to y=0.945 m.
- Shorter dashboard side wings are reduced to 0.40 m height.

The fascia and trim are oriented to follow the 24-degree HMI recline and visually frame the screens.

### 28.3 Compact side HMI layout
The left and right HMI assemblies are moved inward from x=±1.52 m to x=±1.30 m and lowered from y=1.25 m to y=1.20 m. Side display housing width is reduced to 0.84 m and height to 0.42 m. Screen glass is correspondingly reduced.

The left and right yaw remain 18 degrees inward, with 24 degrees of recline toward the driver. The central display is also lowered and slightly reduced.

### 28.4 Cabin label
The oversized 3D cabin title is reduced to a small label positioned lower within the scene. The version identity remains visible in the operations panel and browser title.

### 28.5 Functionality retained
V2.15 preserves:
- Central driver speed and state display.
- Left subsystem status display.
- Right OCC / movement-authority display.
- Existing HMI dynamic-update IDs and indicator lamps.
- Road mesh and roadside scenery.
- Steering wheel, brake and accelerator controls.
- Driver workflow and OCC request / receipt / grant / withhold / acknowledgement sequence.
- Operations panel, cockpit view, full-screen and sound controls.

### 28.6 Verification boundary
Source validation confirmed JavaScript syntax, matching DOM IDs and retention of road, HMI and pedal IDs. Visual verification on the HONOR Pad 9 is still required. The geometry and viewing angles remain conceptual and are not derived from measured ART cab data.

### 28.7 Version history update
- **V2.15:** Reduced and lowered the instrument fascia, shortened side wings, brought outer HMI displays inward, compacted the central display and reduced the 3D cabin title to improve the driver's forward view.


## 29. V2.16 — Interactive accelerator and brake pedal movement

### 29.1 Design objective
V2.16 makes the two visible foot pedals respond when selected. A trainee should receive visual feedback that the pedal has been depressed, while the simulator's existing speed logic responds to the same action.

### 29.2 Pedal visual animation
A new `animatePedal(which)` function animates the relevant pedal plate:
- Initial plate position remains at its neutral local position.
- On selection, the pedal plate translates down by approximately 45 mm in the local model.
- The plate rotates by approximately 8 degrees to suggest pedal depression.
- The animation returns the pedal plate to neutral over a short transition.
- The support blocks and pedal labels remain static to provide a fixed visual reference.
- A new animation cancels an earlier animation of the same pedal to avoid overlapping motion.

The animation operates on the existing `brake3d` and `accelerator3d` A-Frame elements. Their IDs are retained for event-handler compatibility.

### 29.3 Simulated accelerator response
When selected:
1. Accelerator pedal animation runs.
2. If simulated movement authority has not been acknowledged, the simulator logs an inhibition message and does not increase speed.
3. If authority is acknowledged, simulated speed increases by a fixed training increment, capped at the prototype's configured maximum.
4. The speed display and pedal-state indication refresh.

This is a discrete training input, not a continuous pedal-throttle curve.

### 29.4 Simulated brake response
When selected:
1. Brake pedal animation runs.
2. Simulated speed decreases by a fixed training increment, with a lower limit of zero.
3. The simulated moving flag clears when speed reaches zero.
4. The speed display and pedal-state indication refresh.

This is not a validated service-brake or emergency-brake model.

### 29.5 Release and stop behaviour
The release-pedals action cancels any pending visual pedal animation, restores both pedal plates to neutral and sets the displayed pedal state to RELEASED. The controlled-stop action triggers the brake animation and sets simulated speed to zero.

### 29.6 Shared input pathways
The existing operations-panel accelerator and brake buttons call the same functions as the 3D pedal selections. This keeps their visual and simulated responses consistent.

### 29.7 Sound feedback
If the trainee has explicitly enabled simulator sound, a short tone accompanies the pedal selection. No audio is played until the sound control is enabled.

### 29.8 Verification boundary
Source checks confirm JavaScript syntax, existing pedal DOM IDs, animation function references, speed increment / decrement logic, release reset and the simulated-authority gate. The animation and simulated speed response require live browser testing. No real pedal force, travel characteristic, propulsion dynamics, braking distance or vehicle control connection is represented.

### 29.9 Version history update
- **V2.16:** Added visual movement of the accelerator and brake plates, coupled to the existing simulated speed increment / decrement logic, with neutral return animation and optional sound feedback.


## 30. V2.17 — Pedal input reliability and road-motion simulation

### 30.1 User-test issue
The V2.16 tablet test reported that selecting the brake or accelerator did not produce a clearly visible response and that the vehicle / road environment did not appear to move.

### 30.2 Input-source configuration
V2.17 separates the A-Frame input modes:
- A mouse / touchscreen cursor component using `rayOrigin: mouse`.
- An XR select cursor component using `rayOrigin: xrselect`.
- Existing hand-controller laser controls for VR interaction.
- A timed gaze cursor on the camera as an input fallback.

The scene raycaster is restricted to `.clickable` entities and uses a larger interaction range. This aims to improve the ability to select the pedals on a touchscreen and through XR input.

### 30.3 Pedal visual response
The brake and accelerator plates are enlarged to improve targetability. The pedal animation now:
- Presses down by approximately 105 mm in the conceptual local geometry.
- Rotates by approximately 16 degrees.
- Holds briefly in the depressed state.
- Returns to neutral over the remaining animation interval.
- Changes colour during the press for additional visual feedback.

These values are visual demonstration parameters only and do not represent real pedal travel or force.

### 30.4 Accelerator response
When the accelerator is selected:
1. The visual pedal animation occurs.
2. If simulated OCC authority has not been acknowledged, the system logs an inhibition message, refreshes the HMI and leaves speed at zero.
3. If acknowledged simulated authority is present, speed increases by a fixed 5 km/h increment, capped at 35 km/h.
4. The speed indication updates and the road-motion loop begins / continues.

The simulated authority gate remains in place to reinforce the difference between a driver request and a separately granted and acknowledged movement permission.

### 30.5 Brake response
When the brake is selected:
1. The brake pedal animation occurs.
2. Simulated speed decreases by a fixed 5 km/h increment, with a lower bound of zero.
3. The moving state clears when the speed reaches zero.
4. The speed indication and event log are updated.

This is not a service-brake or emergency-brake dynamics model.

### 30.6 Forward road motion
A continuous animation-frame loop reads the simulator's internal speed value. When speed is greater than zero, it advances:
- Broken centre-line road markings.
- Junction / crossing surface and transverse markings.
- Roadside traffic-signal posts and signal heads.
- Roadside trees.
- Low-rise roadside buildings.

When moving objects pass the near-field threshold, their Z-coordinate is recycled to the far end of the extended road environment. The underlying road surface and continuous edge / corridor lines remain fixed. This produces a simplified forward-travel illusion from the static driver viewpoint.

### 30.7 Retained functionality
V2.17 retains the dashboard, HMI state updates, steering input, pedals, simulated hydrogen / fuel-cell / propulsion / guidance indicators, OCC request / grant / withhold / acknowledgement sequence, sound control, operations panel and cockpit view.

### 30.8 Verification boundary
The source was checked for:
- JavaScript syntax.
- Unique HTML element IDs.
- Valid script boundaries.
- Existing pedal and HMI DOM identifiers.
- Dual mouse/XR cursor configuration.
- Pedal animation and speed-response functions.
- The continuous road-motion loop and moving-scene object identifiers.

Live testing is still needed on the HONOR Pad 9 and Meta Quest 3. The model does not connect to a real ART vehicle, OCC or CBTC system and does not reproduce actual vehicle dynamics or approved operating procedures.

### 30.9 Version history update
- **V2.17:** Separated touchscreen and XR cursor inputs, enlarged and strengthened the pedal animation, retained the authority gate, and added speed-driven road / roadside scenery movement.


## 31. V2.18 — Movement diagnosis and visible road-motion test

### 31.1 User-test issue
The user reported that the vehicle did not move. Source review showed that accelerator input was gated behind the simulated OCC grant and driver acknowledgement, while the user interface did not provide a dedicated visible movement diagnostic. The road-motion loop also relied on the internal speed value without a separately displayed movement state.

### 31.2 Movement status indication
The Driving page now includes a dedicated VEHICLE MOTION tile:
- **STOPPED — 0 km/h** when simulated speed is zero.
- **MOVING — ROAD SCENERY ACTIVE** when simulated speed is above zero.

This lets the trainee distinguish an authority/input issue from a visual rendering issue.

### 31.3 Dedicated visual motion test
A MOTION TEST · 15 km/h button has been added to the Driving page. It is disabled unless the simulated movement-authority sequence has been completed through OCC grant and driver acknowledgement. When enabled, it sets the simulator's speed state to 15 km/h and marks the simulated vehicle as moving.

This button is a diagnostic visual test only. It does not model a real driving command and does not represent an operational vehicle interface.

### 31.4 Accelerator and brake response
- Accelerator selection produces pedal animation and increases simulated speed by 10 km/h per accepted press, capped at 35 km/h.
- Brake selection animates the brake pedal and decreases simulated speed by 10 km/h, with a minimum of zero.
- Accelerator remains inhibited until simulated authority has been acknowledged.
- Controlled stop sets speed to zero and stops the motion loop.

### 31.5 Road-motion visibility
Additional centre-line dashes are added at regular intervals across the visible road length. The motion loop now checks both S.moving and positive S.speed before updating the position of the road dashes, crossing markings, traffic signals, trees and buildings.

### 31.6 Interaction and source verification
Existing 3D pedal click handlers are retained. Source checks confirmed:
- JavaScript syntax.
- No duplicate DOM element IDs.
- No missing DOM references used by the script.
- Motion-test button and event binding.
- Motion-test authority gate.
- Accelerator / brake speed response.
- Motion-loop and expanded road-dash references.

Live testing on the HONOR Pad 9 is still required. No real ART vehicle, OCC or movement-control interface is connected.

### 31.7 Version history update
- **V2.18:** Added a gated 15 km/h motion test, visible movement status, larger speed steps, more frequent centre-line dashes and explicit moving-state control in the road-motion loop.


## 32. V2.19 — Live HMI speed indication and radio voice controls

### 32.1 Design objective
V2.19 adds more direct driver feedback by presenting the current simulated speed in the central 3D HMI and the 2D Vehicle HMI page. It also introduces a user-controlled simulated radio speaking function.

### 32.2 Central HMI speed indicator
The central driver display retains the circular speed-ring graphic and digital numeric value. V2.19:
- Enlarges the digital speed readout.
- Adds a horizontal speed bar underneath the numeric / unit area.
- Scales the bar against a visualisation range of 0 to 35 km/h.
- Changes the ring and bar colour to amber near the upper portion of the illustrative range.
- Updates the number and bar from the same `S.speed` variable used by the simulated road-motion loop.

The speed display represents only the prototype's software state. It is not sourced from a vehicle speed sensor or any real train / ART control network.

### 32.3 Vehicle HMI panel speed display
The 2D Vehicle HMI operations panel includes a matching numerical speed readout and progress bar. This enables the trainer / trainee to cross-check the value shown in the 3D cockpit display.

### 32.4 Driver push-to-talk
The OCC RADIO panel includes a push-to-talk function:
- Uses the browser SpeechRecognition or webkitSpeechRecognition interface when available.
- Starts speech capture only after the user selects PUSH TO TALK.
- Presents the captured transcript in the radio message field for review before transmission.
- Provides a typed-message alternative if speech recognition is not supported or microphone permission is denied.
- Displays microphone and voice-channel status.

Speech input availability depends on the browser, secure HTTPS context, device microphone, network requirements of the browser speech service and the user's permission settings.

### 32.5 Driver-to-OCC message transmission
The driver can:
- Enter or dictate a message.
- Select TRANSMIT TO OCC.
- Review the message in the event log.
- Use generic training phrase shortcuts for radio check and movement-authority request.

A message requesting movement authority sets the scenario to request submitted and produces a simulated OCC stand-by response. It does not grant authority automatically.

A phrase containing acknowledgement terminology does not set the driver's acknowledged state. The separate ACKNOWLEDGE INSTRUCTION control remains the explicit action for the training workflow.

### 32.6 OCC voice response
A SPEAK OCC REPLY control uses browser speech synthesis to read the latest scripted OCC response. The user activates playback explicitly. If speech synthesis is unavailable, the textual OCC response remains visible in the panel and event log.

### 32.7 Retained workflow and movement behaviour
V2.19 retains:
- Driver reporting, cabin inspection, simulated start-up and system status review.
- Radio connection, request, separate OCC grant / withhold and driver acknowledgement.
- Simulated accelerator / brake pedal response and speed updates.
- Road-motion animation driven by simulated speed.
- Steering and cockpit / operations panel controls.

### 32.8 Verification boundary
Source validation confirms JavaScript syntax, unique element IDs, all referenced DOM IDs, speed display update references, radio control event bindings, speech-recognition fallback, speech-synthesis playback, and retention of the movement-authority gate and road-motion loop.

The implementation has not been live-tested on the user's HONOR Pad 9. Speech recognition and synthesis depend on browser support, permissions and device configuration. Voice phrases are generic training examples and are not approved operational phraseology.

### 32.9 Version history update
- **V2.19:** Added a larger live central HMI speed readout and progress bar, a matching Vehicle HMI speed tile, browser-based push-to-talk speech capture with typed fallback, quick radio phrase shortcuts, driver-to-OCC message transmission, and controlled voice playback of OCC responses.


## 33. V2.20 — HMI speed-number legibility improvement

### 33.1 Design review input
The user review found that the speed number on the central 3D HMI was too small for comfortable reading from the simulated driver position.

### 33.2 Central 3D HMI
V2.20 makes the speed value the primary numerical element within the circular speed-ring:
- Text scale increased from 0.58 to 0.96.
- Numeric text repositioned from the left-offset location to the centre of the speed ring.
- Text width increased to 0.66 model units.
- Digital value remains updated from the simulator's `S.speed` state.
- The km/h label is enlarged to 0.25 scale and centred directly beneath the numeric value.
- The horizontal speed bar is widened and moved beneath the ring / unit so the three elements form one coherent speed-indication group.
- The fill animation is recalibrated to the new track width and left-edge origin.

### 33.3 2D Vehicle HMI
The speed readout in the operations Vehicle HMI panel is increased to 23 px, bold, and given a slightly taller progress bar. It continues to display the same `S.speed` value used by the cockpit HMI and road-motion loop.

### 33.4 Retained functions
V2.20 retains:
- Speed-driven road scenery motion.
- Simulated accelerator and brake response.
- Movement-authority grant and acknowledgement gate.
- Driver radio push-to-talk and typed fallback.
- OCC speech playback.
- Existing HMI system-status, hydrogen / fuel-cell, propulsion, guidance and authority indications.

### 33.5 Verification boundary
Source checks confirm JavaScript syntax, no duplicate HTML IDs, all JavaScript DOM references present, and preserved speed-state bindings, road-motion loop and radio functions. The larger speed indication must still be viewed on the HONOR Pad 9 and assessed from the actual driver perspective. The visual scale is a prototype value, not a human-factors compliance claim.

### 33.6 Version history update
- **V2.20:** Enlarged and centred the central HMI speed number, enlarged the km/h label, recalibrated the progress bar and increased the 2D Vehicle HMI speed readout.


## 34. V2.21 — Central HMI speed digits at scale 2.00

### 34.1 Design request
The user requested a further increase of the speed-number font, specifying an exact scale value of 2.00.

### 34.2 3D central HMI adjustment
- The central speed-number A-Frame text scale is set to `2.00 2.00 2.00`.
- The circular speed ring is enlarged to inner radius 0.215 and outer radius 0.245.
- The km/h label is enlarged and repositioned below the digits.
- The horizontal speed bar is widened and moved lower to remain visually distinct from the unit label.
- The dynamic speed-bar fill origin and travel range are recalibrated to the revised track geometry.
- The adjacent system-status text is moved further right and reduced slightly to limit overlap with the enlarged number.

### 34.3 2D Vehicle HMI adjustment
The operations-panel speed value is enlarged from 23 px to 46 px, representing a 200% size increase. The same live `S.speed` value continues to drive this readout and its progress bar.

### 34.4 Retained functionality
V2.21 retains:
- Dynamic speed update from the simulator state.
- Speed-driven road scenery movement.
- Accelerator / brake response and motion test.
- Radio push-to-talk, typed message fallback and spoken OCC response.
- Simulated OCC movement request, grant / withhold and acknowledgement separation.

### 34.5 Verification boundary
The source was checked for JavaScript syntax, duplicate IDs, unresolved DOM references, exact 2.00 speed text scale, increased speed ring and bar dimensions, retained radio functions and retained road-motion loop. The enlarged display must still be visually checked on the HONOR Pad 9 to confirm that the digits fit the actual tablet viewport and the central HMI screen.


## 35. V2.26 — Finalised central speed display proportions

### 35.1 Approved visual setting
The central 3D HMI numerical speed readout is set to an exact A-Frame text scale of `2.0 2.0 2.0` on the X, Y and Z axes. This supersedes the larger experimental scales and retains the compact numeric appearance selected during the visual review.

### 35.2 Circular gauge retained
The speed ring is retained at:
- Inner radius: `0.095`
- Outer radius: `0.112`
- Position: `-.45 0 .095`

No further reduction or relocation of the circle is included in V2.26. The speed text remains at its existing position within the ring. Other dashboard panels, status indicators, labels and controls are unchanged.

### 35.3 Functional and verification boundary
The displayed speed remains dynamically driven by the simulator state. V2.26 is a visual refinement only; it does not change the scenario logic, simulated movement authority sequence, radio functions, road-motion logic or control behaviour. Source values were re-fetched after commit to verify the speed scale and ring geometry. Actual readability and fit should continue to be checked on the HONOR Pad 9 and Meta Quest 3. This prototype is not an approved operational simulator and has no live interface to ART or OCC systems.


## 36. V2.27 — Consistent and more legible 3D HMI typography

### 36.1 Typography hierarchy
The three cockpit HMI panels now share one typography hierarchy:
- Panel headings: A-Frame text scale `0.26 0.26 0.26`, white.
- Operational status text: A-Frame text scale `0.24 0.24 0.24`, light high-contrast text.
- Dashboard START / CHECK and OCC RADIO labels: increased from `0.21` to `0.23` scale.

### 36.2 Status information layout
To allow larger type without unnecessary line wrapping, the left system panel presents four concise rows: H2 / fuel cell, propulsion, guidance, and controls. The central panel presents three concise rows: H2 / fuel cell, propulsion and guidance. The right OCC panel presents four concise rows: radio, request, OCC response and authority. Status values continue to be populated dynamically from the existing simulator state.

### 36.3 Unchanged speed gauge and functionality
The central speed numeral remains at `2.0 2.0 2.0`. The circular gauge remains at inner radius `0.095`, outer radius `0.112`, and position `-.45 0 .095`. The typography refinement does not alter speed-state logic, road motion, radio operation, movement request, simulated OCC grant / withhold, or driver acknowledgement.

### 36.4 Verification boundary
The updated HTML was checked for JavaScript syntax, duplicate element IDs and unresolved references used by the JavaScript. The committed source was fetched again to verify the new text scales and retained speed-gauge geometry. These checks do not replace visual confirmation on the HONOR Pad 9 and Meta Quest 3; actual legibility and line fit should be reviewed at the driver's seated eye point. The prototype is for training and research only and has no live ART or OCC connection.


## 37. V2.28 — Substantial HMI typography enlargement

### 37.1 Driver feedback and design response
The tablet screenshot review showed that the V2.27 font adjustment remained too small at the driver's displayed view. V2.28 therefore applies a larger step-change rather than a marginal increment.

### 37.2 Font hierarchy
- Left, centre and right panel headings: scale `0.38 0.38 0.38`.
- Operational status text across the three panels: scale `0.34 0.34 0.34`.
- `km/h` unit label: scale `0.36 0.36 0.36`.
- START / CHECK and OCC RADIO dashboard labels: scale `0.30 0.30 0.30`.

The effective text-wrap widths were reduced in proportion to the larger scale, while wording was shortened to keep the status rows within the existing panel width.

### 37.3 Unchanged HMI geometry and speed gauge
The cockpit panel locations and overall dashboard arrangement are retained. The central speed digits remain at scale `2.0 2.0 2.0`; the circular gauge remains at inner radius `0.095`, outer radius `0.112`, and position `-.45 0 .095`.

### 37.4 Verification boundary
The updated source was checked for JavaScript syntax, duplicate HTML IDs and unresolved JavaScript references. The committed file was fetched again to verify the HMI text scales and retained speed-gauge settings. Actual legibility, line fit and visual balance still require confirmation on the HONOR Pad 9 and Meta Quest 3. The prototype remains for training and research only, without live ART or OCC interfaces.


## 38. V2.29 — Emphasised H2 and propulsion readiness text

### 38.1 Design requirement
The tablet cockpit screenshot review identified the H2 / fuel-cell readiness and propulsion readiness indications as difficult to read. V2.29 therefore enlarges these two key indications independently from the secondary system status text.

### 38.2 HMI implementation
- H2 / fuel-cell readiness: dedicated text element, scale `0.40 0.40 0.40`.
- Propulsion readiness: dedicated text element, scale `0.40 0.40 0.40`.
- Guidance and control status: retained as secondary information at scale `0.29 0.29 0.29`.
- The two primary readiness values are updated dynamically from the existing simulated start-up state.

### 38.3 Unchanged elements
The left panel geometry and indicator lamps remain in place. The central speed numeral remains at scale `2.0 2.0 2.0`; the circular speed gauge retains inner and outer radii `0.095 / 0.112`. Right and central HMI panel layouts are unchanged.

### 38.4 Verification boundary
The HTML source was checked for JavaScript syntax, duplicate IDs and unresolved JavaScript element references. The committed source was fetched to verify the separate text elements, dynamic bindings and unchanged speed-gauge geometry. Final line fit and actual readability require visual confirmation on the HONOR Pad 9 and Meta Quest 3. This is a training/research prototype and has no live ART or OCC connection.


## 39. V2.30 — Stronger H2 / FC and propulsion readiness hierarchy

### 39.1 Reason for revision
The prior V2.29 typography increase was reported as not visibly changing the displayed result. V2.30 applies a more substantial increase and gives the H2 / fuel-cell and propulsion indications their own dedicated lines.

### 39.2 Primary readiness text
- H2 / FC readiness text: scale `0.52 0.52 0.52`, width `1.2`, positioned at `-.33 .055 .085`.
- Propulsion readiness text: scale `0.52 0.52 0.52`, width `1.2`, positioned at `-.33 -.035 .085`.
- Text values are updated dynamically as `H2 / FC` plus the simulated hydrogen/fuel-cell state and `PROPULSION` plus the simulated propulsion state.
- Guidance availability and control status are consolidated into a secondary line at scale `0.24`.

### 39.3 Retained settings
The central speed numeral remains at scale `2.0 2.0 2.0`; the circular gauge remains at inner radius `0.095`, outer radius `0.112`, and position `-.45 0 .095`. No changes are made to scenario sequencing or simulated OCC authority handling.

### 39.4 Verification boundary
The updated source was fetched after commit and checked for JavaScript syntax, duplicate IDs, unresolved JavaScript element references, dynamic text assignments and retained speed-gauge settings. These checks confirm the committed source but do not confirm GitHub Pages deployment or the user's rendered display. The live build should be opened with a fresh cache-busting URL and visually checked on the HONOR Pad 9 and Meta Quest 3. The prototype remains a training/research demonstrator only, with no live ART or OCC connection.


## 40. V2.31 — Simulated hydrogen consumption during movement

### 40.1 Purpose
V2.31 introduces an illustrative hydrogen-level simulation so a trainee can observe the H2 indication reducing while the vehicle is moving in the training scenario.

### 40.2 HMI display
The central driver HMI includes:
- Numeric H2 level: `H2 100.0%` at initial/reset state.
- A horizontal level bar, filled in proportion to the remaining simulated level.
- Green indication above 50%, amber indication from 20% through 50%, and red indication below 20%.
- The percentage is shown to one decimal place so small changes can be observed during a short movement exercise.

### 40.3 Illustrative consumption rule
The movement loop calculates elapsed time between animation frames. While `S.moving` is true, simulated speed is greater than zero, and the fuel-cell start-up state is active, H2 is reduced using:

`H2 reduction (percentage points) = simulated speed (km/h) × 0.001 × elapsed time (seconds)`

This gives illustrative consumption rates of approximately 0.9 percentage points per minute at 15 km/h and 2.1 points per minute at 35 km/h. The value is clamped between 0% and 100%. It is an arbitrary prototype parameter selected to make the HMI change visible during demonstration; it is not derived from ART vehicle data and must not be interpreted as actual hydrogen consumption or range.

### 40.4 Operating behaviour
- Initial state and Reset: H2 level = 100.0%.
- Vehicle moving with simulated speed above zero: H2 level gradually decreases.
- Vehicle stopped, speed equal to zero, or movement inactive: H2 level holds its current value.
- Braking while still moving: consumption continues at the reduced simulated speed.
- The H2 level is independent of the OCC request/grant/acknowledgement workflow; existing movement authorisation logic remains unchanged.

### 40.5 Verification boundary
The updated HTML was fetched after commit and checked for JavaScript syntax, duplicate IDs, unresolved JavaScript element references, dynamic H2 text and bar updates, movement-loop consumption logic, reset-to-100% behaviour, and unchanged speed-gauge settings. This validates source structure only. Visual rendering and the observed rate must be checked in the user's browser. The H2 model is a training-only illustration; the prototype has no connection to live ART, hydrogen storage, fuel-cell, OCC or vehicle systems.


## 41. V2.32 — Trip kilometre counter and distance-based H2 consumption

### 41.1 Design intent
The driver HMI now presents a trip-distance indication in kilometres so the trainee can see distance accumulating while applying the accelerator and moving through the training scenario. Hydrogen consumption is calculated from the distance travelled rather than directly from elapsed time.

### 41.2 Distance accumulation
A `tripKm` state variable is initialised to `0`. During each animation frame where simulated movement is active and speed is greater than zero:

`distanceDeltaKm = speed (km/h) × elapsed time (s) ÷ 3,600`

The distance increment is added to the cumulative trip distance. The 3D central HMI displays `TRIP 0.000 KM`; the Driving operations panel also displays the trip distance to three decimal places. Distance is not added while stationary.

### 41.3 Distance-based H2 calculation
The H2 model uses an illustrative consumption factor of `3.6 percentage points per kilometre`:

`H2 reduction (percentage points) = distanceDeltaKm × 3.6`

This rate preserves the approximate rate implied by the previous V2.31 speed-and-time formula. At 15 km/h, the vehicle accumulates approximately 0.25 km per minute and H2 reduces by approximately 0.9 percentage points per minute. At other speeds, both distance and consumption change proportionally. H2 remains clamped between 0% and 100%.

### 41.4 Operating behaviour
- Initial / Reset: trip distance `0.000 km`, H2 `100.0%`.
- Accelerator after the existing simulated authority acknowledgement: speed increases; trip kilometres and H2 consumption accumulate while moving.
- Braking with speed still above zero: distance and consumption continue at the reduced speed.
- Controlled stop / speed zero: trip distance and H2 level hold.
- The movement-authority sequence is unchanged; the kilometre counter does not bypass the OCC grant and driver acknowledgement requirements.

### 41.5 Verification boundary
The source was fetched after commit and checked for JavaScript syntax, duplicate IDs, unresolved element references, trip-distance HMI bindings, distance-per-frame calculation, H2-per-kilometre calculation, reset behaviour, and unchanged speed gauge settings. This is source-level verification only. The displayed kilometre increment and H2 reduction rate require visual checking in the browser. The consumption factor is an arbitrary training value and is not actual ART hydrogen consumption, vehicle efficiency, tank capacity or range information. The prototype has no live vehicle or OCC connection.


## 42. V2.33 — Overview and OCC Radio workflow synchronisation

### 42.1 Design objective
The Overview page shall show the live state of the operational activities that are performed through or responded to by the simulated OCC Radio workflow. The Overview and OCC Radio tabs use the same scenario state so actions on either page produce consistent status indications.

### 42.2 Linked workflow statuses
The Overview includes a dedicated OCC Radio & Movement Authorisation status panel:

1. **Step 5 — Call OCC:** status is linked to the radio connection state. It shows whether the system check is still required, the call is ready, or the radio link is established.
2. **Step 6 — Request Authority:** status is linked to the movement request state. It shows when a request is locked pending radio connection, ready to send, sent / awaiting OCC, withheld, or granted.
3. **OCC Decision:** a distinct status shows OCC standing by, request received / under review, grant issued, or request withheld.
4. **Step 7 — Driver Acknowledgement:** status shows waiting for an OCC grant, acknowledgement required after grant, locked following a withhold, or driver acknowledgement completed.

### 42.3 Cross-navigation and shared response state
An OPEN OCC RADIO PANEL shortcut in Overview navigates to the OCC Radio tab. The Overview Call OCC, Request Authority, OCC Grant / Withhold and Driver Acknowledgement actions and the corresponding OCC Radio controls invoke the same underlying functions and scenario-state variables. The `refresh()` routine synchronises all status indications after each action, including typed or voice-transcribed radio requests.

### 42.4 Workflow order and authority principle
The display sequence is Step 5 Call OCC, Step 6 Request Authority, OCC Decision (Grant or Withhold), then Step 7 Driver Acknowledgement. The OCC decision must precede driver acknowledgement: the driver can acknowledge only after the simulated OCC has granted authority. A request alone never constitutes authority. Accelerator permission remains governed by the existing simulated acknowledgement state.

### 42.5 Verification boundary
The updated source was fetched after commit and checked for JavaScript syntax, duplicate element IDs, unresolved JavaScript element references, all four Overview status targets, shared-state refresh assignments, and the OCC Radio navigation shortcut. This is source-level verification only; browser interaction and visual status transitions require confirmation in the user's session. The workflow remains a training demonstrator and is not connected to a live vehicle, OCC, signalling or operational network.


## 43. V2.34 — Cockpit workflow dashboard layout

### 43.1 Design reference
V2.34 implements the accepted visual direction for an integrated driver-cockpit overview. The layout uses a wide operational workflow panel on the left and a compact OCC Radio status panel on the right, using dark navy / teal surfaces, cyan borders, high-contrast text and state-dependent status colours.

### 43.2 Operational workflow panel
The panel shows the linked sequence:
1. Step 5 — Call OCC / establish radio link.
2. Step 6 — Request movement authority.
3. OCC Decision — grant or withhold.
4. Step 7 — Driver acknowledgement.

Each row includes a state indicator and a textual state. The row and indicator styling changes according to the shared simulation state: completed, pending or withheld.

### 43.3 OCC Radio panel
The companion panel displays four live indicators: radio link, movement request, OCC response and driver acknowledgement. These are not independent status variables; they are derived from the same state used by the Overview and OCC Radio functions. This keeps the cockpit overlay, Overview checklist, and OCC Radio panel synchronised.

### 43.4 Navigation and display behaviour
The dashboard overlay is shown while the body is in Cockpit View. The OPEN OPERATIONS button exits cockpit display mode and returns the operations panel to its Overview page. The existing top navigation and SHOW OPERATIONS PANEL control remain available. Responsive CSS reduces panel spacing and text sizing for narrower tablet displays.

### 43.5 Retained behaviour and verification boundary
The overlay does not replace the A-Frame cabin, lower driver HMI, speed display, trip distance, H2 simulation, driving controls or scenario state machine. OCC grant / withhold remains a separate simulated controller action, and driver acknowledgement remains enabled only after a grant. The updated HTML was fetched after commit and checked for JavaScript syntax, duplicate IDs, unresolved DOM references, all dashboard status bindings, and the operations-navigation handler. Final screen placement and usability remain subject to visual checking on the HONOR Pad 9 and Meta Quest 3. This remains a training-only demonstrator with no live ART, vehicle or OCC connection.


## 44. V2.35 — Concept CBTC train-control layer

### 44.1 Purpose and architecture boundary
V2.35 introduces a conceptual CBTC-oriented control layer to the ART driver-training demonstrator. It is an exploratory simulator configuration, not evidence that the actual ART/KUTS vehicle is controlled by CBTC. The LiDAR guidance function remains separately represented. The CBTC layer is displayed as an additional conceptual train-control and movement-supervision model.

### 44.2 Functional status model
The cockpit CBTC Train Control panel and Vehicle HMI show the following simulated functions:
- **CBTC data link:** shown as not ready until the system-check action is completed; afterwards displayed as a simulated data link online.
- **Train position:** displayed using the cumulative trip-distance counter as a trip reference. This is not a track-coordinate or absolute train-localisation solution.
- **Movement Authority (MA):** not issued, awaiting OCC approval, issued / acknowledgement required, active / acknowledged, or not issued after an OCC withhold.
- **ATP supervision:** standby before MA, armed while awaiting driver acknowledgement, and active after acknowledgement. The panel displays the prototype demonstration speed cap.
- **Control mode:** GOA2 driver-present / supervised is used as the demonstrator's operating-mode assumption.

### 44.3 OCC / ATS and CBTC interaction
The driver-to-OCC voice-radio channel remains separate from the conceptual CBTC data link. The simplified training sequence is:
1. Driver establishes the simulated OCC radio link.
2. Driver submits a simulated movement-authority request.
3. The simulated OCC controller grants or withholds the request.
4. Following a grant, the simplified CBTC layer indicates that a conceptual MA has been issued.
5. The driver separately acknowledges the simulated authority.
6. The accelerator is enabled only after the CBTC system check, OCC grant, MA issue and driver acknowledgement have been completed.

This is an intentionally simplified interface/state model. It does not implement or validate the real allocation of functions between OCC/ATS, interlocking, wayside/zone controller and onboard equipment. Route setting, interlocking conditions, safe train separation, communications availability, train localisation integrity and the safety case for MA generation are not modelled.

## 45. V2.36 — CBTC supervision display refinement

### 45.1 Cockpit and overview presentation
The previous right-hand OCC Radio status card in the cockpit overlay is replaced by a CBTC Train Control card. It presents CBTC Data Link, Train Position, Movement Authority, ATP Supervision and Control Mode. The left-side OCC movement-authorisation workflow remains in place. The separate OCC Radio tab and lower OCC / Movement HMI remain available for voice communication and scripted OCC responses.

The Overview and Vehicle HMI pages also contain CBTC status tiles. These, the cockpit panel, and the movement-permission logic are derived from the same scenario state.

### 45.2 Simulated speed supervision
The prototype uses a fixed `35 km/h` demonstration cap. The accelerator is clamped to this value, and the ATP display reports the current simulated speed against the cap after acknowledgement. This is a software demonstration limit, not a certified ATP curve, braking model, line speed, or approved ART operating restriction.

### 45.3 Live position display
The displayed train position is explicitly identified as a trip reference and updates from the cumulative trip-kilometre counter during motion. It is not presented as a CBTC absolute-position measurement.

### 45.4 Verification and safety boundary
The committed HTML was re-fetched and checked for JavaScript syntax, duplicate element IDs, unresolved JavaScript element references, dynamic CBTC status bindings, MA state handling, acknowledgement gating, speed-cap handling, reset behaviour and live trip-reference updates. These are source-level checks only. The simulator remains disconnected from all real ART, CBTC, LiDAR, radio, OCC and operational networks. The actual ART control architecture, approved operation mode and system terminology must be confirmed against authoritative project design documents before this concept is presented as an as-built system.


## 46. V2.37 — CBTC mode selection before movement

### 46.1 Mode options and user interface
V2.37 adds a mandatory selection control for the three mode labels provided for this ART simulator concept:
- `SATO`
- `RM`
- `ATP-CutOut`

The selector is presented in two locations: the Overview page under CBTC Mode Selection, and the right-side CBTC Train Control cockpit panel. Both controls use the same `S.cbtcMode` state and remain synchronised. Selection is enabled after the simulated system check and locked while the simulated vehicle is moving.

### 46.2 Sequence gate
A CBTC mode must be selected before a movement-authority request can be submitted, whether the request is made from the Overview action, OCC Radio action or typed/voice-transcribed radio request. The simulated OCC grant action also checks that a mode has been selected. Driver acknowledgement and movement controls continue to require the preceding simulated system check, OCC request, OCC grant, MA issue and acknowledgement sequence.

### 46.3 Change of mode after a request
If the mode is changed while stationary after a request, OCC decision, MA issue or acknowledgement has been recorded, those prior authority/request states are cleared. The radio link remains available, but the driver must submit a new movement-authority request and repeat the OCC decision and acknowledgement sequence for the newly selected mode. Mode changes are rejected while speed is above zero or movement remains active.

### 46.4 Mode-specific indication and limitations
- **SATO:** displayed as selected. Mode-specific driving and ATP behaviour are not modelled.
- **RM:** displayed as selected. Mode-specific driving and ATP behaviour are not modelled.
- **ATP-CutOut:** displayed as selected, with the ATP status explicitly showing `ATP CUT OUT — NOT ACTIVE`.

The software does not infer the detailed operational meaning, restrictions or interlocks for these mode labels. The options are selection/state labels only pending validation of the approved mode descriptions, permitted movements, authority conditions, speed restrictions, braking behaviour, driver responsibilities and ATP/ATS interaction. The existing 35 km/h cap is a generic software demonstration cap that remains in place for all choices; it must not be mistaken for ATP supervision or an authorised speed limit.

### 46.5 Verification boundary
The updated source was re-fetched and checked for JavaScript syntax, duplicate element IDs, unresolved DOM references, both selector elements, selection-state synchronisation, mandatory mode checks in request/grant/acknowledgement/accelerator paths, reset-to-unselected behaviour, mode-change invalidation of earlier authority state, and ATP-CutOut status indication. This is source-level verification only. Actual interface rendering and interaction need to be checked on the target tablet / headset. The prototype is disconnected from live ART, CBTC, OCC, radio and vehicle systems.


## 47. V2.38 — CBTC mode registration visible to OCC

### 47.1 Functional intent
The selected CBTC driving mode is to be visible as an explicit mode-registration state, not merely a local dropdown value. This allows the simulator's OCC display to show which mode the driver selected before the movement-authority request workflow begins.

### 47.2 Mode selection and registration
After the simulated system check, the driver selects one of the provided mode labels: `SATO`, `RM` or `ATP-CutOut`. The simulator stores the mode in the shared scenario state and marks the selection as conceptually registered to the CBTC layer. The Overview selector and cockpit selector remain synchronised. The Overview mode status changes to `[MODE] SELECTED — OCC AWARE`.

### 47.3 OCC mode awareness
The OCC Radio page now contains two additional indications:
- **CBTC Mode Received by OCC:** displays the selected mode, for example `SATO — RECEIVED VIA SIMULATED CBTC`.
- **Mode Registration:** shows whether a driver selection has been registered and is visible to the simulated OCC display.

The cockpit CBTC Train Control panel also indicates the selected mode with an OCC-awareness status. When the driver establishes the OCC voice-radio link, the scripted driver call explicitly states the selected driving mode and the scripted OCC reply confirms that the mode is visible in the simulated OCC control display.

### 47.4 Sequence gate
Completion of system check and CBTC mode registration are prerequisites for enabling the Call OCC / Establish Radio Link control. The movement-authority request remains gated by the selected mode and radio link. The subsequent OCC grant / withhold, CBTC MA issue and separate driver acknowledgement sequence remains unchanged. Changing the selected mode while stationary updates the simulated OCC mode-awareness display and clears any existing request, grant, MA issue, withhold or acknowledgement state.

### 47.5 Verification and architecture boundary
The source was fetched after commit and checked for JavaScript syntax, duplicate element IDs, unresolved DOM references, shared mode selection state, dynamic Overview/OCC/cockpit mode indicators, system-check and mode-registration gates on the OCC connection control, request/grant/acknowledgement gates, mode-change invalidation and reset behaviour. These checks verify the source structure only. The mode-registration state is a conceptual UI/data-state simulation; it does not establish a real CBTC data link, send a real train-control message, or validate the actual ART control architecture. Confirm the real system's mode-selection procedure, interface ownership, data exchange and OCC awareness requirements against approved system design and operating documentation before using this as a procedural model.


## 48. V2.39 — ART movement sound effect

### 48.1 Design objective
Provide an audible cue that the simulated ART vehicle is moving, complementing the visual road-scene movement, speed display and H2 / trip-distance changes.

### 48.2 Sound character
The generated sound combines:
- A soft low-frequency, triangle-wave motor tone with two sine-wave harmonics.
- A filtered noise layer representing smooth tyre / road rolling ambience.

The sound is intentionally restrained for a hydrogen-electric transit concept. It is a synthesized interface effect, not a field recording or a validated acoustic representation of the ART vehicle.

### 48.3 Speed response and operating behaviour
The sound engine is initialised when the user enables the existing SOUND ON control. While the simulator is moving above zero speed and sound is enabled, the motor tone and rolling layer fade in. Oscillator pitch and filter frequencies increase with simulated speed, and the sound level rises progressively with speed. When speed returns to zero, simulated movement stops, or SOUND OFF is selected, the sound gain ramps down smoothly.

The movement sound is updated from the shared simulator state and does not introduce a new movement command, override, or authority path. The existing CBTC mode selection, simulated OCC grant, MA issue, driver acknowledgement, accelerator gating, braking and stop controls remain unchanged.

### 48.4 Audio permission and user operation
Browsers generally require an explicit user interaction before Web Audio playback. The existing SOUND ON/OFF button is therefore retained as the audio-enabling control. Users should enable sound before starting the movement sequence. Sound remains muted when the button is OFF.

### 48.5 Verification boundary
The updated HTML was fetched after commit and checked for JavaScript syntax, duplicate IDs, unresolved DOM references, movement-sound creation and update functions, speed-responsive oscillator pitch and gain behaviour, stop / mute fade-out conditions, and the refresh-state hook. These are source-level checks only. Actual loudness, audible frequency balance and perceived realism must be assessed on the HONOR Pad 9 and Meta Quest 3 speakers / headphones. The sound is illustrative and is not measured or approved as the real ART acoustic signature.


## 49. V2.40 — Route speed zones and simulated ATP intervention / re-authorisation

### 49.1 Design intent
V2.40 increases the concept simulator's open-section maximum from 35 km/h to 80 km/h and adds two location-referenced speed-restriction zones. Speed and zone values are demonstrator inputs only; they are not sourced from an approved ART route or operating instruction.

### 49.2 Demonstration route profile

| Route trip-reference interval | Displayed limit |
|---|---:|
| 0.000 km to 0.150 km | 80 km/h maximum |
| 0.150 km to 0.300 km — Restricted Area A | 30 km/h |
| 0.300 km to 0.450 km | 80 km/h maximum |
| 0.450 km to 0.600 km — Restricted Area B | 60 km/h |
| Beyond 0.600 km | 80 km/h maximum |

The trip odometer is used as a route-progress reference for this exercise. It is not an absolute position or a surveyed route coordinate.

### 49.3 ATP intervention and stop behaviour
When SATO or RM is selected, the generic training ATP layer monitors the active zone limit. If the vehicle enters a restricted area above its limit, or the driver accelerates above the active zone limit, the software triggers an ATP intervention, sets simulated speed to zero, stops the road-motion loop, records the zone / limit / trip reference, and cancels the previous movement request, OCC decision, MA and acknowledgement. The stop is deliberately immediate for a simple state-machine demonstration; it is not a physical brake model or a validated ATP braking curve.

Selecting ATP-CutOut disables the demonstrator ATP intervention and displays ATP as not active. The 80 km/h simulator cap remains a software maximum.

### 49.4 CBTC mode reset and OCC re-authorisation
After an ATP intervention, the selected mode is locked and the **RESET CBTC MODE** action becomes available. The driver must reset the mode, select and register a mode again, then submit a fresh movement request over the established simulated OCC radio link. The OCC grant / withhold remains a separate controller action. A grant issues the illustrative MA; the driver must separately acknowledge it. Only after that sequence are the movement controls enabled again. The previous authority is never restored automatically after the ATP stop.

The OCC status and cockpit workflow indicate ATP intervention, cancelled authority, reset requirement and the subsequent request / grant / acknowledgement states. The last trip zone and trip reference are retained in the event log for review.

### 49.5 Verification and safety boundary
The committed source was checked for JavaScript syntax, unique HTML IDs, resolved DOM references, 80 km/h speed-gauge scaling, 30 / 60 km/h zone definitions, zone-entry and in-zone overspeed checks, automatic stop / authority cancellation, reset action gating, mandatory mode re-selection, fresh OCC grant and driver acknowledgement gates, and ATP-CutOut behaviour. These are source-level checks only. Browser rendering, tablet interaction, headset controls, audio and route progression must be tested in the user's session.

All speeds and route positions are invented simulator parameters. No actual ART line speed, local speed restriction, braking curve, ATP design, safe braking distance, radio / CBTC telegram, OCC process or safety case has been verified or implemented. The simulator remains disconnected from live ART, CBTC, LiDAR and OCC equipment.


## 50. V2.41 — Continuous tablet throttle / brake input

### 50.1 Design objective
Make speed response continuous and more intuitive on the tablet Driving page. The previous V2.40 tablet button used a single +10 km/h step per tap, which could be mistaken for a non-responsive or fixed-speed control.

### 50.2 Input response
- Pointer-down / press-and-hold on **ACCELERATOR** raises speed at 8 km/h per second, clamped at the 80 km/h open-section maximum.
- Pointer release, cancellation, loss of pointer capture or browser-window blur releases the accelerator command.
- Pointer-down / press-and-hold on **BRAKE** reduces speed at 14 km/h per second to zero. Releasing the brake ends the deceleration command.
- The 3D VR accelerator / brake click interactions remain discrete +10 / -10 km/h steps.
- Full stop and ATP intervention clear any held input so the vehicle cannot continue accelerating after the stop.

### 50.3 Retained ATP and OCC sequence
The active route-zone limit remains 30 km/h in Area A, 60 km/h in Area B and 80 km/h in open sections. SATO / RM use the generic simulated ATP intervention. The intervention cancels prior authority; the driver must reset CBTC mode, select/register again, request movement authority, receive a separate simulated OCC grant and acknowledge the new authority before movement resumes. ATP-CutOut remains an explicitly inactive ATP demonstration selection.

### 50.4 Verification boundary
Source-level checks passed for JavaScript syntax, unique element IDs, resolved DOM references, continuous accelerator/brake rates, pointer press/release event wiring, input clear on reset / stop / ATP intervention, 80 km/h maximum clamp, and retention of speed-zone ATP logic. Browser-level testing is still required on the HONOR Pad 9 and Meta Quest 3. Speed response rates are invented interaction settings and do not represent ART vehicle performance or validated safety behaviour.


## 51. V2.42 — Building Area 45 km/h and Tangen Area 75 km/h

### 51.1 Change objective
Update the two user-specified restricted-area speed limits and identify the corresponding demonstration locations, retaining the 80 km/h open-section maximum.

### 51.2 Current demonstration route profile

| Route trip-reference interval | Location label | Current simulated limit |
|---|---|---:|
| 0.000 km to 0.150 km | Open section | 80 km/h |
| 0.150 km to 0.300 km | Building Area | 45 km/h |
| 0.300 km to 0.450 km | Open section | 80 km/h |
| 0.450 km to 0.600 km | Tangen Area | 75 km/h |
| Beyond 0.600 km | Open section | 80 km/h |

The distance references are retained from V2.40; only the restriction values and location labels have changed in V2.42. The trip odometer remains a simulated route-progress reference, not an absolute or surveyed ART location.

### 51.3 ATP and OCC sequence
For SATO / RM, the generic training ATP layer monitors 45 km/h at the Building Area and 75 km/h at the Tangen Area. On overspeed, the training vehicle automatically stops, previous request / OCC grant / MA / acknowledgement states are cancelled, and the driver must reset CBTC mode, select and register again, submit a new movement request, obtain explicit simulated OCC grant and separately acknowledge it. ATP-CutOut remains represented as ATP not active and does not trigger this demonstrator intervention.

### 51.4 Verification boundary
The committed source was checked for JavaScript syntax, unique element IDs, resolved DOM references, retained 80 km/h maximum, the two exact zone boundaries, updated 45 / 75 km/h values, dynamic active-zone status, automatic stop and authority cancellation, CBTC reset and fresh OCC grant / acknowledgement gates, and updated version / documentation labels. These are source-level checks only. The browser deployment and physical tablet / VR interactions still require user-side verification.

The 45 / 75 / 80 km/h values and distance references are illustrative training parameters only. They are not an approved ART speed profile, surveyed alignment, building proximity rule, tangent / curve restriction, certified ATP curve or safety case. “Tangen” is retained as the user-provided zone name pending confirmation of the official place / route spelling.


## 52. V2.43 — Open-area ATP limit and passenger stations on the existing route

### 52.1 Route intent
Retain the user's existing straight-road route scene and introduce two station stops along it. The former Tangen Area speed restriction is removed. The concept ATP profile is 75 km/h in open sections and 45 km/h on station approaches. The simulator's absolute speed ceiling remains 80 km/h; under SATO / RM, ATP intervention is expected above the lower active limit.

### 52.2 Demonstration route profile

| Route reference | Location / activity | Simulated limit / action |
|---|---|---|
| 0.000 km to 0.100 km | Open area | ATP limit 75 km/h |
| 0.100 km to 0.150 km | Approach to ART Station 01 | ATP limit 45 km/h |
| 0.150 km | ART Station 01 | Normal station stop; passenger exchange |
| 0.150 km to 0.200 km | Station 01 to Station 02 / approach | ATP limit 45 km/h |
| 0.200 km | ART Station 02 | Normal station stop; passenger exchange |
| Beyond 0.200 km | Open area | ATP limit 75 km/h |

Distances are odometer references in metres expressed as kilometres. They are not surveyed coordinates. The requested 150 and 200 distance references are interpreted as 150 m and 200 m so they fit this short demonstrator route; a true 150 km / 200 km route would require a substantially different route scale and scenario structure.

### 52.3 Station visualisation and passenger sequence
Two roadside ART station platforms with canopy, station sign and simplified waiting-passenger figures are added to the existing straight road. Their visual locations move with the road scenery at 150 m and 200 m. On crossing each station reference, the simulator stops at the odometer point without cancelling acknowledged movement authority. The driver follows this sequence:
1. Vehicle stopped at station.
2. Open doors / start disembarkation.
3. Complete passenger disembarkation.
4. Close doors / depart.

The next station is shown on the Driving and Vehicle HMI panels. Accelerator use is inhibited until passenger exchange and door closure are complete. The previously acknowledged movement authority remains in force for normal departure; a new OCC grant is not required solely because of a normal station stop.

### 52.4 ATP intervention and authority reset
With SATO or RM selected, the generic ATP layer supervises 75 km/h in open areas and 45 km/h on station approaches. An overspeed intervention remains separate from a normal station stop: it stops the vehicle, cancels the prior request / grant / MA / acknowledgement, and requires CBTC mode reset, mode re-selection and registration, a new request, explicit OCC grant and a new driver acknowledgement. ATP-CutOut continues to disable the generic demonstrator ATP intervention.

### 52.5 Verification boundary
The HTML source was checked for JavaScript syntax, unique HTML IDs, resolved DOM references, correct open-area and station-approach limits, station references at 0.150 km and 0.200 km, station scene groups and road markings, station crossing detection, passenger exchange actions, authority retention on normal station departure, route reset geometry, and retained ATP / OCC re-authorisation behaviour. These are source-level checks only. Browser visual fit, tablet controls and Meta Quest presentation still need to be checked in the user's session.

All distances, station geometry, passenger exchange, speed limits and stopping logic are illustrative software features. No actual ART route alignment, platform dimensions, passenger door controls, timetable, braking curves, statutory speed restrictions or operating procedures have been verified or implemented.


## 53. V2.44 — Blue Line route model and station sequence

### 53.1 Route reference
The driver simulator route is revised from two invented short-distance station points to the provisional KUTS Blue Line schematic supplied by the user (drawing date 30.08.2023). The modelled direction is Rembus to Hikmah Exchange, from KM 0.2 to KM 27.0.

### 53.2 Station chain transcribed from the schematic

| Sequence | Code | Station | Chainage |
|---:|---|---|---:|
| 1 | SM00P | Rembus | 0.2 km |
| 2 | SM01 | Universiti | 4.8 km |
| 3 | SM02 | Melaban | 5.8 km |
| 4 | SM03 | Sigitin | 7.8 km |
| 5 | SM04 | Unimas | 9.1 km |
| 6 | SM05 | Heart Centre | 10.0 km |
| 7 | SM06 | Riveria | 13.5 km |
| 8 | SM07 | Stutong | 15.6 km |
| 9 | SM08 | Wan Alwi | 17.8 km |
| 10 | SM09 | Viva City Mall | 19.1 km |
| 11 | SM10/SR10 | Simpang Tiga | 20.9 km |
| 12 | SM11 | The Spring | 21.6 km |
| 13 | SM12 | Batu Lintang | 23.9 km |
| 14 | SM13 | Sarawak General Hospital | 25.2 km |
| 15 | SM14 | Hikmah Exchange | 27.0 km |

The chainages are read from the photographed provisional schematic and should be checked against the latest approved alignment / station schedule before operational use.

### 53.3 Route navigation and 3D scene
A KUTS Blue Line navigation page provides the station chain, current route kilometre, last/current station, next station and active ATP speed zone. The 3D road corridor is extended and a platform / station sign group is placed at each Blue Line station reference. A visual compression factor of 30 scene metres per route kilometre keeps the 26.8 km route in a practical browser scene while the odometer and station chainages retain the schematic kilometre references. This is a visual representation only; it does not reproduce the exact scale or geographic alignment.

### 53.4 Station stop sequence
At each station reference, the software stops the simulated vehicle and holds acceleration until the driver performs open doors, passenger disembarkation complete and close doors / depart. The existing movement authority remains acknowledged for normal station departure; a new OCC grant is not automatically demanded by a routine station stop. Hikmah Exchange is treated as the route terminus; completing passenger exchange there marks the Blue Line run complete.

### 53.5 ATP speed supervision
The demonstrator has an 80 km/h absolute vehicle-model ceiling. The current training profile is 75 km/h on open sections and 45 km/h for the 300 m leading to each station. Overspeed intervention remains separate from normal station arrival: it stops the vehicle, cancels the authority state, and requires CBTC mode reset, mode re-registration, fresh OCC request, OCC grant and driver acknowledgement. ATP-CutOut disables the simulated ATP layer.

### 53.6 Scope and verification boundary
Source-level checks cover JavaScript syntax, unique HTML IDs, resolved DOM references, 15 station records, route start and end chainages, station structure IDs, compressed visual route progression, 45 / 75 / 80 km/h speed profile, station arrival / passenger exchange sequence, terminal handling, route page live status and reset of 3D station positions. Browser and headset rendering still require user-side testing.

This is a Blue Line-only schematic training model. The photographed drawing also contains provisional Green and Red Line routes, TSP crossings, depot connections, hydrogen refuelling locations, turnback / stabling areas and grade-separated / at-grade distinctions. Those items have not been fully reconstructed as operational 3D geometry in this release. All route distances and speed rules must be verified against approved project documents. No live ART route, CBTC or OCC connection is present.


## 54. V2.45 — Vehicle HMI focus and SATO station-door sequence

### 54.1 Display ownership
Station names, station codes, kilometre chainages and route-progress information are assigned to the KUTS Blue Line route page and 3D station signage. The Overview and Vehicle HMI pages no longer display station names or route chainage. The cockpit train-position status is retained only as generic simulated position-data availability; it does not reveal the route kilometre or station name.

The Vehicle HMI displays **Docking status** (DOCKED / NOT DOCKED) and **Passenger door status** (OPEN / CLOSED). The Driving control page presents the same two states instead of repeating route-station identity and chainage.

### 54.2 SATO door operation
When a station reference is reached, the route engine stops the training vehicle and sets the docked state. When the selected training mode is SATO, the simulator automatically changes passenger-door status to OPEN on docking. The driver is then required to select **CLOSE DOORS (DRIVER) / DEPART** manually after the passenger exchange. This command closes the simulated doors, clears the docked state and permits departure under the existing acknowledged movement authority.

For non-SATO modes, the previous manual-open and passenger-exchange-complete controls remain available, followed by manual door closure. The door-close control is enabled only while the vehicle is docked, stationary and passenger doors are open. Normal station arrival does not clear the acknowledged movement authority and does not request an additional OCC grant.

### 54.3 Verification boundary
Source-level validation includes JavaScript syntax, unique element IDs, resolved DOM references, route-only station / chainage presentation, the two HMI state indicators, SATO auto-open on station arrival, manual close gating, non-SATO manual sequence, and docked-state reset after departure. Runtime state-machine checks were run against extracted station arrival and door-operation functions. Browser, tablet and Meta Quest presentation still require user testing.

The SATO automatic opening behaviour is a user-directed training assumption. It is not a claim about validated ART SATO door control, platform-side selection, door interlocks, door proving, dwell logic or the approved operating procedure. The simulator remains disconnected from real ART and OCC equipment.


## 55. V2.46 — Rembus Depot origin, HMI route selection and movement/audio tuning

### 55.1 Start location and HMI route setup
The scenario initial position is moved to **Rembus Depot at KM 0.0**. The first passenger station is Rembus (SM00P) at KM 0.2. A route setup panel is added to the Vehicle HMI with a read-only current origin and a destination selector populated from the 15-station Blue Line chainage list. At the depot, the origin is Rembus Depot. After a completed route leg, the origin becomes the station just served.

The driver must select a destination and use SET ROUTE before transmitting an OCC movement-authority request. The selected route is kept active while the vehicle stops at intermediate stations. After arriving at the selected destination and manually closing doors, the route leg is complete. The next route can then be selected from the current station. Each new route leg requires a fresh OCC request, grant and driver acknowledgement before movement. Existing acknowledged authority is retained for intermediate station departure during an active selected route.

### 55.2 Route and station-state logic
The route destination index controls which station ends the current selected journey. Station crossing events are only processed while a route is active and only through the selected destination. A route cannot be set while moving, docked, in an ATP trip or at the terminal. Destination must be later than the current origin in the Blue Line station sequence. The terminal remains Hikmah Exchange.

### 55.3 3D route scenery progression
The scenery scale changes from 30 to 120 virtual metres per route kilometre, providing four times the apparent road / roadside motion at the same simulated speed. Station scene origins are placed at their chainage multiplied by 120 and move by the same visual-distance increment as the route odometer. Station groups are excluded from the 150 m recycling loop used for generic roadside props; they remain tied to their station chainages until served. Road and terrain meshes are extended to cover the compressed 3.24 km visual corridor. The added Rembus Depot scene is reset to its initial position at scenario reset.

At 30 km/h, this factor represents 1.0 virtual metre per second of scenery movement (compared with 0.25 m/s in the previous version). This is a visual scaling choice, not a change to physical vehicle speed or route odometer rate.

### 55.4 Audio mix revision
The generated motor gain target is reduced to 0.030 and rolling-noise gain target to 0.011. The fundamental motor pitch progression is reduced to 36 + 0.90 × speed (Hz), and filter emphasis is lowered. Cabin ambience gain is reduced to 0.16. Radio beeps and driver/OCC notification tones retain their separate signal levels.

### 55.5 Verification boundary
Source checks include JavaScript syntax, unique HTML IDs, resolved DOM references, 15 station options, depot-origin route selection, destination validation, route-leg completion, route-set gating of OCC request and traction, retained SATO door close workflow, route/station scenery scale alignment, 4× visual motion factor, and the reduced audio gain/pitch settings. Runtime checks cover setting a route from Rembus Depot to Universiti and completing a selected route leg at Universiti.

The visual route remains a compressed straight corridor and is not an exact reproduction of the provisional plan. The route selector is a software demonstrator, not an actual ATS route-setting or interlocking function. Acceleration, braking, acoustic profile and ATP behaviour are illustrative only.


## 56. V2.47 — TSP speed restrictions and station passenger dwell

### 56.1 Approach speed profile

| Feature | Extent | Training speed |
|---|---|---:|
| Open section | Outside restriction windows | 75 km/h |
| TSP / traffic-light approach | 150 m leading into each mapped TSP chainage | 45 km/h |
| Station approach | Final 200 m before each station | 20 km/h |
| Station stop / docking | At station chainage | 0 km/h |

The 80 km/h value remains the absolute simulator capability ceiling. When restrictions overlap, the lowest active limit is applied. Under SATO / RM, exceeding the active training limit triggers the existing automatic ATP stop and authority-cancellation logic. ATP-CutOut disables the generic training ATP intervention.

### 56.2 Blue Line TSP chainages
The 28 TSP references transcribed from the supplied provisional schematic photograph dated 30.08.2023 are: 4.3, 4.5, 6.2, 6.3, 8.1, 8.2, 8.5, 8.6, 9.2, 10.3, 10.5, 12.2, 12.4, 12.8, 13, 13.3, 14.9, 15, 15.4, 15.7, 15.8, 15.9, 16.4, 23, 25.3, 25.8, 26.3, 26.4 km. An unlit TSP/signal marker is positioned at each chainage. The markers follow the compressed route scenery scale and are not recycled with generic roadside objects. They are visual location references only; signal aspects, actual road-traffic control, priority request logic and TSP controller interfaces are not implemented.

### 56.3 Station docking and dwell
At a selected station the vehicle stops at the station chainage and enters docked state. In SATO mode the passenger-door status automatically changes to OPEN and starts a five-minute wall-clock dwell. A countdown appears on Vehicle HMI and Driving. **CLOSE DOORS (DRIVER) / DEPART** stays disabled until all 300 seconds elapse. After the dwell, the driver manually closes the doors. For non-SATO modes, the driver manually opens the doors; the timer starts at door opening and passenger-exchange completion is also required before closure.

### 56.4 Station-to-next-station authority cycle
The HMI route selector is restricted to the next station in the sequence. After arrival, passenger dwell and manual door closure, the driver sets the next station route, submits a fresh OCC movement-authority request, receives a separate simulated OCC grant and driver acknowledgement before the next movement. Each station leg therefore has its own simulated authority cycle.

### 56.5 Verification boundary
Source checks cover JavaScript syntax, unique IDs, resolved DOM references, all 28 TSP records and marker IDs, marker positions at mapped chainages, exclusion from scenery recycling, TSP/station restriction windows, strictest-overlap selection, speed-boundary values, dwell remaining at 0 / 60 / 299 / 300 / 360 seconds, door-close inhibition until 300 seconds, live countdown refresh and next-station-only route selection. Browser, tablet and Meta Quest rendering still requires user testing.

All TSP locations, chainages, speed limits, station approach speed, five-minute dwell and door rules are illustrative training settings. Confirm TSP chainages against the approved register/alignment and verify operating rules against approved ART documentation before formal use. The prototype has no live ATP, traffic-signal, TSP, passenger-door or OCC connection.


## 57. V2.48 — Route selector repair and motion/audio response tuning

### 57.1 Route selector repair
The destination selector change event now refreshes the HMI route panel and recalculates the SET ROUTE button enabled state. On arrival at a station and completion of the route leg, a stale previous destination is cleared and only the next station in sequence remains selectable.

### 57.2 Visual movement scale
The scenery progression scale changes from 120 to 900 virtual metres per route kilometre, equivalent to 0.90 visual metres per route metre. The station scene groups and 28 TSP markers are repositioned at their chainages using the same factor. The road/terrain corridor is extended to 24.3 km. Route odometer, station chainages, ATP zone boundaries and displayed speed values are unchanged.

| Displayed speed | V2.47 scenery rate | V2.48 scenery rate |
|---:|---:|---:|
| 20 km/h | 0.67 m/s | 5.00 m/s |
| 30 km/h | 1.00 m/s | 7.50 m/s |
| 75 km/h | 2.50 m/s | 18.75 m/s |

### 57.3 Audio response
Motor and rolling sound gain curves now use the square root of normalised speed to improve low-speed audibility. Motor gain target is 0.040 and rolling target 0.014 at the 80 km/h model ceiling. Fundamental motor frequency is 40 + speed in Hz. Filter/gain transitions are slightly quicker so audio follows acceleration/deceleration more consistently. Cabin ambience, radio and warning tones are unchanged.

### 57.4 Verification boundary
Source verification covers JavaScript syntax, unique HTML IDs, resolved DOM references, HMI selection-change binding, stale-selection clearing, 15 station scene positions, 28 TSP marker positions, extended roadway/terrain geometry, calculated motion rates at 20 / 30 / 75 km/h, and revised audio curve source checks. Tablet touch, browser audio levels and Meta Quest rendering remain subject to user testing.

All visual dynamics and sound are training-only approximations, not calibrated ART vehicle performance or acoustic characteristics.


## 58. V2.49 — Forward destination route selection correction

### 58.1 Defect and correction
Tablet testing showed that later stations were unavailable in the HMI destination selector. The V2.48 refresh function disabled options unless their value was exactly equal to S.stationIndex and cleared a selected option whenever it was not exactly equal. V2.49 disables an option only when its station index is less than the current station index. It clears a stale value only when that value is behind the current location. The route setter now validates destination index greater than or equal to the current station index, subject to station-array bounds and the terminal restriction.

### 58.2 Route and stop behaviour
From Rembus Depot (station index 0), any of the 15 Blue Line stations can be selected. After a completed station stop, previously served stations become unavailable, but the current and all forward stations remain selectable. When a farther destination is selected, route progression stops the vehicle at every intervening station; passenger docking, SATO door auto-open, dwell timer and manual door close remain in force. The route leg completes when the selected destination is reached and the door-close procedure is performed.

### 58.3 Verification boundary
The route-selection predicate is checked at depot index 0, Rembus index 1 and Universiti index 2. Past stations are disabled, current/future stations are enabled, and a future selected value survives refresh. Route setup, station stop sequencing and other vehicle states remain simulator-only.


## 59. V2.50 — Variable passenger dwell and driver door-close control

### 59.1 Dwell configuration
The fixed 300-second setting is replaced by a driver-selectable Vehicle HMI preset. Available values are 30, 45, 60, 90, 120, 180 and 300 seconds. The default after simulator reset is 60 seconds. The selection is accepted only while the vehicle is stopped, not docked, and passenger doors are closed. It is locked during travel and throughout an active door-open dwell. The selected duration becomes the next station countdown target.

### 59.2 Station door and dwell sequence
In SATO mode, passenger doors automatically transition to OPEN when station docking is confirmed. The selected dwell countdown starts at that point. Vehicle HMI and Driving display the remaining time and selected target. When the countdown reaches zero, the close-door controls are enabled. The driver confirms the platform is clear and manually selects **CLOSE DOORS (DRIVER)**. This command closes the passenger doors and continues through the existing route/authority conditions. The same door-close action is available on both HMI and Driving pages. In non-SATO modes, manual door opening remains, starts the same selected timer, and passenger-exchange completion remains required.

### 59.3 Verification boundary
Source tests cover variable dwell countdown at every preset, timer expiry, early-close blocking, HMI and Driving door-close action binding, selector lock during docking/door-open and movement, and default reset. Dwell presets and door logic remain training-only; validate actual dwell plans, passenger-flow requirements, door interlocks and dispatch rules against approved project operating documentation before formal use.


## 60. V2.72 source correction and control verification boundary

### 60.1 Source correction
V2.72 corrects the malformed JavaScript expression in the driver station-side readout. The readout now uses `textContent` for station code, station name, platform side and provisional/confirmed status. This avoids embedding unescaped HTML quotation marks in a JavaScript string. The V2.71 correction to malformed escaped line breaks in the EB recovery-state update is retained.

### 60.2 Controls retained
The source includes controls for:
- Operations page navigation and workflow actions.
- CBTC mode selection in the Overview and cockpit interfaces.
- Vehicle HMI route destination selection and route setting.
- OCC radio connection, movement request, simulated grant/withhold and driver acknowledgement.
- EB/fault acknowledgement, CBTC reset request and reset execution.
- Cockpit/front/left/right camera view selection and HUD panel minimisation.
- Passenger door opening/closing, passenger exchange and dwell selection.
- Steering, accelerator, brake, stop and scenario reset.

### 60.3 Verification status
The source has been updated and the previously identified malformed statements have been corrected. Presence of event handlers in source is not proof of successful interaction in every browser/device. Browser-level verification must confirm: (1) no JavaScript parse/runtime errors on load; (2) each page tab changes the visible page; (3) each enabled selector accepts a value; (4) buttons execute the expected state transition; (5) disabled controls remain inhibited until their prerequisites are met; and (6) pointer/touch controls respond on supported devices.

### 60.4 Operational boundary
This remains a conceptual research and learning prototype. Speed profiles, signalling behaviour, authority logic, door interlocks, platform-side assumptions and abnormal recovery are illustrative and are not approved ART operating rules, safety evidence or a certified driver-training system.


## 61. V2.73 JavaScript parse correction

A source validation pass found an orphaned cockpit HUD minimisation function body: the function declaration was missing while its statements and event handlers remained. V2.73 restores the `setCockpitHudMinimised(minimised)` declaration. The full inline JavaScript passes a syntax parse check after this correction. This confirms syntactic validity only; runtime initialisation, DOM binding, pointer/touch behaviour and end-to-end control actions still require live browser verification.


## 62. V2.96 — Direction-aware station platform and passenger exchange

### 62.1 Station approach and docking

The active Blue Line scenario uses the selected station chainage as the station stopping reference. During the illustrative SATO / ATC journey, the vehicle speed is regulated by the configured training profile, the vehicle stops at the station reference, traction is inhibited and the station-docked state is set. The simulator records the current station and platform-side selection.

### 62.2 Directional platform-side rule

The conceptual platform-side convention is:

| Direction | Journey | Platform-facing doors |
|---|---|---|
| UP | Rembus Depot towards Hikmah Exchange | RHS |
| DOWN | Hikmah Exchange towards Rembus Depot | LHS |

The station-side helper uses the journey direction to return RHS for UP and LHS for DOWN. **SM07 Stutong** is separately tagged as a **CENTRAL_ISLAND** platform type. This distinguishes its platform arrangement from the side-platform type assigned by default to the other station records. The vehicle-facing door side remains direction-dependent.

The current route state is initialised to UP. A complete DOWN return route and user-facing direction selector have not yet been implemented; the DOWN mapping is therefore a prepared design rule, not a claim that reverse operation is already available.

### 62.3 Automatic door opening and dwell

On station docking in SATO mode, the simulator automatically sets the platform-facing door state to OPEN and keeps the opposite side locked. The configured dwell timer starts at the same point. The default dwell is 60 seconds, with the existing selectable presets of 30, 45, 60, 90, 120, 180 and 300 seconds. The timer is displayed and refreshed while the vehicle remains docked with doors open.

Non-SATO modes retain the manual door-open action and passenger-exchange completion condition. Automatic opening is therefore limited to the conceptual SATO scenario logic.

### 62.4 Manual door closure and departure

When the selected dwell reaches zero, the driver may manually select CLOSE DOORS. The command is inhibited while the timer remains active. The simulated door state transitions through CLOSING to CLOSED, the vehicle leaves the docked state, and the event log records the platform-facing door side and interlock release. The driver must then apply the accelerator to continue movement. Normal intermediate station departure retains the existing acknowledged movement authority; no new OCC grant is generated solely because of an intermediate stop.

### 62.5 Stutong central-island treatment

Stutong (SM07, schematic KM 15.6) is labelled CENTRAL_ISLAND in the station data. The current 3D scene does not establish or validate the real platform geometry, track arrangement, door alignment or passenger circulation. Central-island status and the direction-to-door-side convention must be verified against the approved station and track-layout drawings before any operational use.

### 62.6 Verification and assurance boundary

Source-level checks should confirm: (1) UP selects RHS; (2) DOWN selects LHS; (3) SM07 is identified as CENTRAL_ISLAND; (4) SATO docking opens only the selected platform-facing door side; (5) opposite-side doors remain locked; (6) dwell starts on automatic opening; (7) early door closure is inhibited; (8) driver closure becomes available after dwell; and (9) traction remains inhibited until simulated doors are CLOSED / SECURED.

The current deployed route supports the UP journey only. Reverse route selection, reverse station indexing, reverse scenery movement and end-to-end DOWN journey testing remain outstanding. The platform-side rule, door operation, dwell and interlock behaviour are conceptual training logic and are not approved ART operating rules, safety evidence or validated vehicle functions.


## 63. V2.97 — Station docking capture correction

### 63.1 Cause of the station-arrival failure

The SATO / ATC final approach target speed is reduced proportionally to the remaining distance in the final 20 m. The previous station-arrival condition required the proposed odometer position to reach or pass the exact station chainage. Under the proportional deceleration loop, the vehicle could approach the chainage asymptotically and settle just short of it. In that state, the station-arrival function was never called, so DOCKED status, automatic door opening and passenger dwell were not initiated.

### 63.2 Corrective logic

A 5 m station docking capture window is now applied to the next selected station while a route leg is active. If the station is within 0.005 km, the movement loop treats the station as reached and snaps the route odometer to the station's defined chainage. The existing `arriveAtStation(station)` function then performs the normal station-stop state transition.

The arrival sequence remains:
1. Set speed to zero and stop simulated movement.
2. Set station-arrived and station-docked states.
3. Determine the direction-dependent platform-facing side.
4. In SATO mode, open the selected platform-side doors and start the selected dwell timer.
5. Keep the opposite-side doors locked.
6. Refresh the Vehicle HMI, Driving page, cockpit door indication and route map.

### 63.3 Verification requirements

Verify at every selected station that the simulator enters DOCKED state when the vehicle reaches the 5 m capture window; speed becomes zero; the route marker snaps to the station chainage; SATO opens the correct platform-facing doors; the opposite side remains locked; and the selected dwell countdown starts and reaches zero. Also verify that non-SATO modes dock with doors closed and retain the manual door-opening procedure.

The 5 m capture window is a conceptual software tolerance only. It is not an approved ART stopping tolerance, docking accuracy, platform alignment specification or safety-related control function. Live browser testing remains necessary.


## 64. V2.98 — Visual fidelity and ART driver-cockpit baseline

### 64.1 Design objective

The next visual-development increment is to move away from visibly primitive box-like scenery and the generic conceptual cabin toward a more realistic ART driver-perspective experience. This is a visual design workstream. It does not change the underlying scenario workflow or establish any real vehicle-control behaviour.

### 64.2 Road cross-section baseline

The conceptual cross-section is:

**Public road traffic — slim NJB — ART UP lane — ART DOWN lane — slim NJB — public road traffic**

Requirements:
- Public cars and motorcycles are located on both outer sides of the ART corridor.
- Each public traffic side is separated from the ART corridor by a narrow, low-profile NJB divider.
- The NJB is a thin divider, not a high wall or broad median.
- ART-01 uses the UP-direction dedicated lane; the opposing ART-02 visual model uses the DOWN-direction dedicated lane.
- Each ART directional lane has its own central continuous white virtual guidance line.
- The white guidance lines represent the trackless virtual guidance reference. They are not rails, physical tracks or the central divider.
- Public vehicles remain outside the NJB and do not share the ART dedicated lanes in the normal visual scenario.

The current cross-section is an illustrative scene layout only. Barrier dimensions, road widths, clearances, lane widths, traffic direction, drainage, containment and roadside safety details must be taken from approved project road / civil drawings before being represented as factual design.

### 64.3 Current V2.98 implementation status

The V2.98 source update:
- Extends the visible road surface to include public traffic space on both sides.
- Retains the two white ART virtual guidance lines.
- Retains slim NJB divider geometry on both sides of the ART corridor.
- Keeps public car and motorcycle entities on both outer sides.
- Adds more detailed procedural geometry to public car and motorcycle models, including glazing, lights, wheel / rim details and material properties.
- Applies roughness and metallic material parameters to the road and barrier surfaces.
- Keeps the opposing ART-02 model centred on the DOWN guidance line.

These procedural models are an intermediate visual improvement. They are not photorealistic vehicle assets, and their dimensions / appearance are not representations of specific makes or approved ART dimensions.

### 64.4 ART-inspired driver cockpit design direction

The generic conceptual cabin is to be progressively redesigned as an ART-inspired driver cockpit with:
- A coherent driver seating and eye-point arrangement.
- A broad, unobstructed forward windscreen and road sightline.
- An integrated dashboard fascia with recessed / angled driver-facing displays.
- A legible central driving display and supporting system / communication displays.
- A realistic steering-column and wheel assembly.
- A properly integrated footwell with brake and accelerator controls.
- Consistent cabin materials, surface finishes, trim, lighting and shadows.
- Existing interactive controls and HMI state bindings preserved where practicable.

The intended visual language is a contemporary ART driver cab, not a generic bus dashboard or conventional rail locomotive cab. The final arrangement must not be described as the actual SMSB ART cockpit unless checked against authoritative vehicle references.

### 64.5 Reference-data and asset requirements

For a vehicle-specific cockpit, use verified driver-cab photographs, manufacturer / project drawings, dimensions, control equipment schedules and approved human-factors information. These references are required to confirm:
- Driver seat, eye point and viewing envelope.
- Steering wheel / control interface position and reach.
- Pedal location, spacing and footwell clearances.
- Windscreen framing, pillars and forward visibility.
- HMI locations, viewing angles, display sizes and information hierarchy.
- Switches, emergency controls and other physical equipment.

For photorealistic scenery, source original or appropriately licensed 3D assets and physically based rendering (PBR) textures for road vehicles, NJB, road surface and cabin components. Asset provenance, file size, polygon count, texture resolution and browser / WebXR performance should be recorded. Do not use unlicensed or unverified third-party models.

### 64.6 Architecture and regression constraints

Visual changes must preserve:
1. Scenario state and workflow logic.
2. Route selection and station progression.
3. Simulated OCC request / grant / acknowledgement sequence.
4. Existing HMI element IDs and state update bindings unless deliberately migrated.
5. Steering, accelerator, brake and door interactions.
6. Camera view controls, HUD minimisation and responsive layout.
7. Road-motion and scenery progression behaviour.

Any asset replacement must be tested for correct scale, orientation, origin, pivot, collision / interaction boundaries, lighting and performance. Decorative scenery must not be mistaken for a safety function.

### 64.7 Verification and acceptance

The V2.98 visual baseline is subject to user visual review. Verification should include:
- Driver-view inspection of the road and both public traffic sides.
- NJB profile confirmation: slim, low-profile and continuous in the viewed corridor.
- Confirmation that the public traffic remains outside the NJB.
- Confirmation that both white guidance lines remain centred in their ART lanes.
- Confirmation that ART-02 is centred over the DOWN guidance line.
- Car / motorcycle shape, orientation, movement and visibility.
- Cockpit windscreen sightline and display legibility.
- Steering, pedal, HMI and workflow regression checks.
- Desktop, tablet and supported WebXR performance.

A successful source update or syntax check is not evidence of photorealistic quality, ergonomic suitability or operational validity.

### 64.8 Assurance boundary

This remains a conceptual research and learning prototype. The NJB geometry, road cross-section, public traffic models, ART model, driver-cab geometry, HMI layout, controls and all simulated behaviours are illustrative. They are not approved civil / vehicle designs, safety evidence, a certified driver-training simulator or an operational control system.


## 65. V2.99 — Seated eye-level panoramic driver viewpoint

### 65.1 Camera and sightlines
- Driver camera identifier: `driverEyeCamera`.
- Conceptual camera position: x=0, y=1.72 m, z=-0.38 m.
- Initial forward pitch: -3 degrees; field of view: 78 degrees.
- Preserve a forward sightline through the panoramic windscreen to the ART corridor and road ahead.
- The left / front / right view controls remain available for deliberate side inspection.

### 65.2 Side glazing
- Replace the previous continuous opaque side-wall blocks with lower kick panels, upper cabin structure, slim vertical pillars and transparent, lightly tinted side glazing.
- Provide side glazing on both the left and right sides so the driver can inspect adjacent road context while seated.
- Retain the existing cabin footprint, dashboard, HMI, steering wheel, pedals and interaction IDs.
- Check glass transparency, reflections, frame obstruction and outside-scene visibility in the deployed browser.

### 65.3 Visual review and regression
Review the driver-eye perspective with the HMI, cockpit controls, dashboard, forward road and both side views visible in the same seated context. Confirm that the dashboard does not unnecessarily obscure the forward corridor, that HMI text remains readable, and that side pillars do not create excessive blind areas. Check the left / front / right camera controls, driving interaction, road-motion scenery and HUD behaviour after the change.

The 1.72 m camera height and 78-degree field of view are provisional visual settings only. They are not measured ART cab dimensions or validated ergonomic / human-factors values. This update does not establish photorealism or actual vehicle fidelity.


## 66. V3.00 — ART-01 cockpit envelope and opposing ART clearance

### 66.1 Geometry correction
The screenshot review showed the conceptual ART-01 dashboard / side-cab footprint extending too far laterally into the adjacent DOWN ART lane. ART-02 was already positioned on the DOWN virtual guidance line at x=2.15. The visual overlap was therefore addressed by constraining the ART-01 cockpit interior geometry as a group, rather than moving ART-02 off its guidance line. The driver camera remains outside the scaled cockpit group to preserve camera height, field of view and view controls.

### 66.2 Verification requirements
- Confirm ART-02 remains centred on the DOWN guidance line.
- Confirm ART-02 passes outside the ART-01 cockpit envelope and is visible through the appropriate side glazing.
- Confirm dashboard / HMI remain within the ART-01 cab and do not intrude into the adjacent lane.
- Check steering wheel, pedal and HMI proportions / interaction alignment.
- Check side glazing and camera view controls.
- Check the deployed browser at normal and full-screen sizes.

The horizontal scale is a provisional visual correction, not a measured vehicle dimension. No actual vehicle clearance, collision envelope or safety separation is established by this conceptual scene.


## 67. V3.33 — Paired green ART virtual guidance markings

### 67.1 Marking arrangement
Each ART directional lane is represented by two parallel dashed green/turquoise lines. The pair is centred symmetrically around the intended ART vehicle path, so the vehicle runs centrally between the two visual guidance traces. ART-01 UP and ART-02 DOWN each have their own paired guidance markings. These markings communicate a trackless virtual guidance corridor rather than physical rails.

Public-road lane dividers remain dashed white lines and are visually distinct from the green ART guidance pairs. Solid white edge lines continue to define the relevant road edges.

### 67.2 Intended conceptual meaning
The green paired markings are a visual aid representing an ADAS/LiDAR-referenced virtual path for a trackless ART concept. They are not a simulation of actual LiDAR returns, sensor fusion, localisation, path planning, steering control or safety-rated guidance. No claim is made that the current line geometry matches the supplier's actual sensor field, road-marking specification or approved project design.

### 67.3 Verification and design controls
- Verify that each green dashed pair is centred beneath its corresponding ART vehicle throughout the route.
- Verify consistent spacing and alignment through straight sections, stations, junctions and route transitions.
- Confirm the UP and DOWN pairs remain distinct and do not overlap each other or public-road lane markings.
- Confirm visibility and contrast in daytime, low-light and different display conditions.
- Confirm roadside objects, station structures and platform interfaces do not obscure or intersect the conceptual guidance markings.
- Obtain approved road cross-sections, ART supplier guidance / sensor requirements and project engineering approval before treating any dimensions, colours or placement as an operational design baseline.

The current arrangement is a conceptual visual representation only. It does not establish a validated ADAS/LiDAR system or operational guidance capability.


## 68. V3.34 — Three-coach ART consist concept

### 68.1 Vehicle formation
The conceptual simulator configuration identifies ART-01 and ART-02 as three-coach formations. ART-01 currently retains a lead-coach driver cockpit view; the complete external three-coach body geometry for ART-01 is not yet represented. ART-02 is visually represented by three coach bodies arranged longitudinally and moving as a single parent entity.

### 68.2 Articulation and passenger doors
Visual articulation connectors are included between the ART-02 coach bodies to communicate a connected multi-coach formation. A visual passenger-door panel is provided on each ART-02 coach. In the station-stop state, the three door panels are moved together to represent platform-side opening; they return to their closed positions when the vehicle leaves the simulated station state. This is visual behaviour only and does not model actual articulation mechanics, door control logic, interlocks or safety systems.

### 68.3 Provisional geometry and limitations
The coach dimensions, spacing, articulation connectors, door positions and overall consist length are illustrative placeholders. They are not derived from approved ART supplier drawings and must not be treated as vehicle dimensions, swept-path data, platform interface data or clearance criteria. No actual vehicle dynamics or passenger capacity is represented.

### 68.4 Verification requirements
- Check the three ART-02 coach bodies remain connected and correctly ordered during approach, passing and reset.
- Check that the consist clears ART-01 and remains within its conceptual opposing directional corridor.
- Check visual alignment of all three platform-side doors at station stops.
- Check the consist against station platform geometry, roadside structures, NJB divider and other scene objects.
- Confirm the actual number of coaches, formation orientation, vehicle dimensions, articulation arrangement and door locations against approved supplier drawings and project engineering requirements before further fidelity claims or operational use.
- Record any browser rendering or runtime defects separately from the conceptual design baseline.

The V3.34 update is a visual learning-prototype enhancement only. It is not a validated vehicle model, operational training device or approved representation of the SMSB ART fleet.


## 69. V3.35 — Automatic station voice announcement

### 69.1 Arrival trigger and announcement content
On the ART-01 station-docking event, the simulator invokes a browser speech-synthesis announcement. The message identifies the station by its configured name, announces the configured platform side (LHS or RHS), and includes a short passenger reminder to mind the gap when alighting. The announcement is triggered once by the station-arrival function for each docking event.

### 69.2 Audio implementation
The feature uses the browser Web Speech speech-synthesis interface and requests the `en-MY` language preference. It is independent of the OCC radio voice-reply feature. Actual voice selection, pronunciation, loudness and availability are dependent on the browser, operating system and installed speech voices. If speech synthesis is unavailable, the existing station HMI and event log remain the visual information channels.

### 69.3 Verification requirements and limitations
- Confirm the announcement is triggered at every intended ART-01 station arrival and is not repeated during the same docking event.
- Confirm the spoken station name matches the station displayed on the HMI.
- Confirm the announced LHS/RHS platform side matches the configured platform side for the current travel direction.
- Check pronunciation, intelligibility, volume and timing on the target desktop/browser and any intended headset.
- Check for overlap with OCC radio voice replies, warning tones and other audio.
- Review announcement wording, languages, accessibility, timing and audibility against approved project passenger-information requirements.

This feature is a browser-based passenger-announcement demonstration only. It is not an approved passenger information system and does not establish operational announcement content or timing.


## 18. Preview visual development — TSP roundabout junction (January 2027)

### 18.1 Purpose

A representative Traffic Signal Priority (TSP) roundabout scene has been added to the isolated `preview/` build to make the public-road / ART interface visible from the driver's perspective.

### 18.2 Visual elements

- Public-road approaches and circulating roundabout carriageway.
- Central island.
- ART dedicated-lane crossing.
- Illustrative traffic-signal heads on public-road approaches.
- Temporary waiting car and motorcycle placeholders.
- Visual labels identifying the TSP roundabout, public traffic hold and ART priority crossing.

### 18.3 Intended operating concept

TSP means Traffic Signal Priority. It is a junction traffic-coordination function, not an ATP speed restriction. An ART approach may initiate a priority request; conflicting public traffic movements are held by the traffic controller. ART is to proceed only after the required safe-passage indication and junction conditions are confirmed. Public traffic is released after ART clears the conflict area. A TSP request by itself is not movement authority or confirmation that the junction is safe to enter.

### 18.4 Implementation status and limitations

The January 2027 roundabout addition is a scenery-only prototype. The visual signal heads and waiting-vehicle placeholders do not yet implement live TSP phase control, priority-request messaging, public-traffic stop logic, junction-clearance detection or traffic release. The geometry is illustrative, not a surveyed KUTS junction. The car and motorcycle are primitive placeholders pending selection and integration of suitable 3D assets. No operational or safety performance is claimed.

The preview scenery addition is intended to remain separate from ART movement, CBTC, OCC, route, station, braking and other simulator logic. Verify cockpit visibility, scene scale, object alignment and performance on the target tablet before extending the design to additional TSP locations.
