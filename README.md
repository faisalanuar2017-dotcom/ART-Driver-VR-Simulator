# ART Driver Operational Simulator — Concept Prototype V3.33

A browser-based, driver-perspective research and learning prototype exploring how an ART vehicle simulator can be designed and developed.

**Current version:** Concept V3.33  
**Scenario:** ART-001  
**Platform:** HTML, JavaScript, A-Frame and WebXR  
**Purpose:** Research, experimentation and simulator-development study

## V2.1 features

- Conceptual ART driver cabin with a seated, first-person viewpoint.
- Steering-wheel interaction.
- Simplified accelerator and brake interactions.
- Vehicle HMI concept with illustrative hydrogen/fuel-cell, propulsion, guidance, steering and braking status.
- Simulated OCC radio communication.
- Separate driver movement request, simulated OCC grant and driver acknowledgement.
- Generic movement-supervision concept.
- Operations panel, HMI, OCC radio and driving tabs.
- Cockpit view and full-screen options.
- Basic training scenario state and event log.

## Training scenario outline

1. Vehicle assigned and driver reporting.
2. Cabin inspection.
3. Simulated vehicle start-up.
4. Illustrative system-readiness review.
5. Establish simulated radio communication with OCC.
6. Submit movement-authority request.
7. OCC role makes a separate simulated decision.
8. Driver acknowledges the simulated instruction.
9. Explore simplified vehicle-control interactions.

The prototype deliberately separates the driver's request from the OCC grant and acknowledgement. It does not automatically grant movement authority.

## How to run

### GitHub Pages
Open the published project site:

https://faisalanuar2017-dotcom.github.io/ART-Driver-VR-Simulator/

### Local Windows test
1. Download or clone the repository.
2. Open a terminal in the project folder.
3. Run `py -m http.server 8000`.
4. Open `http://localhost:8000` in Chrome.

The page loads A-Frame 1.7.0 from its CDN, so an internet connection is required. WebXR immersive mode requires a compatible browser and a secure context (HTTPS or localhost).

### V2.2 additions
- Extended forward road environment visible through the windscreen, with road edges, lane markings, a simulated junction, roadside trees/buildings and illustrative traffic signals.
- Optional sound control. After the user taps SOUND ON, the browser can play a low synthetic cabin ambience and short interface/radio tones. Sound can be muted with SOUND OFF.

The audio is procedural synthesis, not recorded vehicle, hydrogen-system or OCC audio. Browser/device audio support and user-gesture requirements may vary.

## Project files

- `index.html` — simulator interface, 3D cabin scene and scenario logic.
- `README.md` — project overview and instructions.
- `DESIGN_BASELINE.md` — conceptual design baseline, workflow and validation boundaries.

## Research scope and limitations

This project is a conceptual research and learning demonstrator. It is not an approved operational simulator, formal competency assessment tool, vehicle-control application or validated representation of the SMSB ART vehicle.

The hydrogen/fuel-cell indications, start-up states, HMI messages, vehicle dynamics, steering response, braking response, guidance status and OCC dialogue are illustrative only. No actual hydrogen pressures, fuel-cell limits, diagnostic codes, safety interlocks, braking performance or operating thresholds are modelled.

The movement-supervision interface is generic. **CBTC is not assumed to be the actual ART control technology.** Confirm the actual control-system architecture before introducing system-specific behaviour or terminology.

There is no connection to an ART vehicle, hydrogen equipment, LiDAR, signalling, CBTC, OCC or operational network. Do not use this prototype for real vehicle operation or operational decision-making.

Any later use for formal training would require validation of the vehicle geometry, controls, operational sequence, system behaviour, radio protocol, movement-authority process, abnormal scenarios and assessment criteria by appropriately authorised project engineering, operations, safety and training personnel.

## Version history

- **V1.0–V1.2:** Initial browser-based driver-cabin and operations-panel prototypes.
- **V2.0:** Redesigned conceptual structure with steering, accelerator/brake interaction, illustrative hydrogen HMI, OCC communication and generic movement-supervision workflow.


### V2.2 additions
- Increased forward road/guideway visibility by adjusting the driver eye position and lowering the dashboard body.
- Reworked the conceptual road scene with stronger road-edge markings, centre markings, guidance-corridor markers, a junction, traffic-signal illustrations and roadside scenery.
- Added live cockpit HMI text on the central, system and OCC displays. The display updates when simulated hydrogen/fuel-cell start-up, propulsion readiness, guidance review, OCC communication, movement request, authority grant and acknowledgement states change.

The road scene remains illustrative scenery and does not represent a surveyed route or actual approved guideway layout. HMI values are illustrative simulator states only.


## V2.3 features

- Reworked the conceptual cabin using a broad windscreen, wraparound instrument console, central driver HMI, left system-status display and right OCC display.
- Added a visible conceptual steering wheel with clickable left and right grip areas that rotate the complete wheel assembly in small increments.
- Retained simplified accelerator and brake pedal interactions.
- Added dashboard-mounted simulated start-up, system-check and OCC-call touch controls.
- Expanded the OCC request workflow: after the driver submits a request, OCC immediately returns a simulated "request received / stand by" message. The simulated OCC role then makes a separate grant or withhold decision. Driver acknowledgement is required after a grant.
- Added an explicit withheld state and a re-request path after a simulated withhold decision.
- Updated cockpit HMI text to show hydrogen/fuel-cell, propulsion, guidance, OCC-link, movement-authority and speed states.

The cabin layout is inspired by a modern transit driver's console but is an original conceptual model, not a reproduction or measured model of a specific ART vehicle. OCC messages are illustrative and are not approved radio phraseology.


## V2.4 — Visual proportion refinement

The V2.4 visual revision responds to the first tablet inspection of the V2.3 cockpit. The earlier dashboard screens and wheel looked oversized and obstructed much of the forward view.

Changes:
- Reduced the central and side HMI screen sizes and lowered them closer to the dashboard surface.
- Repositioned the display layout into a compact three-screen arrangement: central driver information, left system status and right OCC status.
- Reduced the steering-wheel diameter and adjusted its position to better suit the seated first-person viewpoint.
- Lowered and simplified the wraparound console to leave more of the windscreen view open.
- Reworked the forward road / guideway scene with clearer edge lines, subtle guidance-corridor markers, centre markings, a junction, illustrative signal heads and roadside scenery.
- Changed the cockpit HMI wording to shorter labels intended to fit the compact screens.

These are visual-design refinements to a conceptual model. They do not establish real vehicle dimensions, ergonomics or actual ART equipment layouts.


## V2.5 — Windscreen sightline and integrated HMI refinement

This revision responds to a tablet review showing that the road was not clearly visible and the dashboard HMI appeared as three blank, oversized monitor panels.

Changes:
- Lowered and reduced the three HMI display modules so they sit closer to the dashboard and leave more of the forward windscreen sightline open.
- Changed the HMI text to use A-Frame's default text font instead of an unsupported generic "monospace" font alias. This is intended to resolve the blank display appearance.
- Simplified HMI text sizing and positioning for the compact screen areas.
- Strengthened road-surface contrast, edge lines and centre markings, and extended the visible road environment.
- Adjusted camera pitch slightly downwards to improve the view of the road ahead.
- Retained driver controls, live internal HMI state updates, radio/OCC workflow and optional synthetic audio.

The revised rendering must still be checked on the target tablet. The road, markings, signals and buildings remain illustrative scenery rather than an actual route or approved guideway model.


## V2.6 — Integrated cockpit and graphical HMI refinement

V2.6 focuses on cockpit presentation and display readability.

- Replaced the separate monitor-like arrangement with a continuous wraparound dashboard fascia.
- Added a larger central driver display with a speed readout, simulated H2/fuel-cell, propulsion and guidance states, and status lamps.
- Added a left-side subsystem display for hydrogen/fuel-cell, propulsion, guidance, steering and braking status.
- Added a right-side OCC display for radio link, movement request, response and authority state.
- Linked the display text and status lamps to the simulator's internal scenario state.
- Retained the forward road scene, interactive steering wheel, pedals, dashboard controls, simulated OCC request/grant/withhold flow and optional sound.

All displayed values and statuses remain illustrative software states, not live vehicle instrumentation.


## V2.7 — Interaction repair and reduced cockpit obstruction

V2.7 addresses the V2.6 tablet review. The JavaScript opening tag in the previous HTML had been damaged during a scene replacement, which prevented the UI interaction code from executing. The script boundary has been restored.

Changes:
- Restored the inline JavaScript block so the overview/HMI/OCC/driving tabs, report/inspection/start-up/system-check actions, OCC request/grant/withhold/acknowledgement, steering/pedals, cockpit-view toggle, full-screen control, reset and sound control can execute.
- Reduced the three HMI display modules and lowered them onto the dashboard fascia to expose more of the forward scenery.
- Retained a central speed/status display, left subsystem display and right OCC / movement-authority display.
- Retained clickable dashboard buttons, steering grips and pedal controls.

The new source was checked for a valid opening and closing script boundary, a single A-Frame scene, and matching HTML IDs for JavaScript element references. Live browser testing is still required.


## V2.8 — Natural seated driver viewpoint

V2.8 adjusts the A-Frame camera to provide a more natural seated eye-level view:
- Camera eye position: 1.62 m above the conceptual cabin floor.
- Initial pitch: 2 degrees downward to keep the gaze close to the road ahead.
- Field of view: 70 degrees to reduce the wide-angle appearance.
- Existing cockpit geometry, road scene, displays and interaction logic are retained.

These are visualisation parameters only. They are not derived from measured ART cabin dimensions or human-factors validation.


## V2.9 — Road visibility and version-label correction

V2.9 responds to the tablet screenshot review, which showed the simulator still displaying V2.7 labels and no clearly visible road through the windscreen.

Changes:
- Corrected the operations-panel version label and cabin scene label to V2.9.
- Replaced the outside road and terrain surfaces, previously represented by thin planes, with solid 3D box geometry.
- Increased contrast between the road surface and surrounding terrain.
- Added continuous road-edge markings, narrow conceptual corridor markings and repeated centre dashes close to the vehicle.
- Retained the illustrative junction, transverse crossing, signal heads, roadside trees and buildings.
- Adjusted the seated camera pitch slightly further downward while retaining the same eye height and field of view.
- Preserved the current dashboard, HMI, steering and OCC interactions.

The road is a generic visual training environment. Its markings and traffic signals are not a representation of an approved ART route, virtual-track guidance pattern, TSP configuration or operating instruction.


## V2.10 — Driver station and HMI sightline refinement

V2.10 responds to the driver's first-person review of V2.9. The seat, steering wheel and eye point are treated as one driver station, while the HMI modules are moved into a lower glance zone.

Changes:
- Moved the conceptual seat cushion and backrest approximately 200 mm forward.
- Moved the first-person eye point forward by approximately 200 mm while retaining a nominal 1.62 m eye height.
- Moved the steering wheel forward by approximately 200 mm so the wheel remains associated with the seated driver station.
- Lowered the left, central and right HMI display modules to keep their upper edges below the central forward sightline.
- Retained the central speed and vehicle-status display, left subsystem status display, right OCC / authority display, status lamps, pedals and dashboard controls.
- Kept the solid road surface, guidance-corridor illustration, road markings and roadside scenery.
- Retained the existing scenario workflow and interaction code.

The 200 mm seat / eye-point adjustment and the HMI locations are conceptual starting assumptions. They require review against actual ART cab dimensions, seated anthropometry, eye ellipse, reach envelope, steering-wheel posture, pedal reach, display viewing angles and route sightlines before any operational or design acceptance.


## V2.11 — Raised driver station, forward pedals and driver-facing HMI

V2.11 responds to the first-person ergonomic review of V2.10.

Changes:
- Moved the conceptual seat cushion and backrest forward and raised them by approximately 140 mm.
- Raised the driver eye point from 1.62 m to 1.76 m and moved it forward by approximately 180 mm to remain coordinated with the raised / advanced seat.
- Raised the steering wheel centre from 0.76 m to 0.99 m and moved the assembly forward to keep it aligned with the driver's raised reach zone and the HMI cluster.
- Relocated the brake and accelerator pedal assemblies forward beneath the dashboard / cockpit and raised their conceptual support plane slightly.
- Grouped the left, central and right HMI instruments into separate assemblies.
- Reclined each HMI by 10 degrees toward the driver; the left and right displays are additionally angled 10 degrees inward toward the driver centreline.
- Retained the same JavaScript element IDs so dynamic status updates and existing control logic remain connected.
- Retained the road environment, steering interactions, pedal interactions, dashboard buttons and simulated OCC workflow.

The geometric changes are conceptual design assumptions only. Final seat, eye point, steering, pedal and display geometry must be validated using actual cab measurements, driver anthropometry, reach and clearance studies, field-of-view review and authorised human-factors engineering.


## V2.12 — Forward seat / pedal geometry and driver-facing HMI

V2.12 responds to the first-person review of V2.11.

Changes:
- Moved the seat cushion and backrest a further 300 mm forward in the conceptual cabin, while retaining their V2.11 height.
- Moved the driver eye point forward by 300 mm to remain coordinated with the revised seat position; nominal eye height remains 1.76 m.
- Moved both brake and accelerator pedal supports and clickable plates forward into the footwell beneath the cockpit, to z = -1.88 m in the conceptual model. Their labels are repositioned accordingly.
- Increased the HMI recline toward the driver from 10 to 20 degrees.
- Increased inward yaw of the left and right HMI assemblies from 10 to 15 degrees; the central HMI remains centred.
- Retained dashboard, steering-wheel, HMI state, road, driver workflow, OCC and pedal/steering interactions.

These are model-space design assumptions. The seat, eye point, pedal locations and HMI angles require actual cab-dimension, driver anthropometry, reach, leg-clearance, eye-point, sightline and display-glance validation.


## V2.13 — Side-offset visible pedal arrangement

V2.13 responds to the driver's first-person screenshot review. The steering wheel visually obscured the brake and accelerator plates because both were close to the centreline.

Changes:
- Replaced the two centred pedal plates with separate left and right pedal assemblies in the lower footwell.
- Brake is placed on the driver's left side; accelerator is placed on the driver's right side.
- Pedals remain low and forward beneath the cockpit/dashboard.
- Added a visible support / footwell base, slightly inclined pedal faces, clear BRAKE and ACCELERATOR labels, and PRESS labels.
- Retained the existing `brake3d` and `accelerator3d` IDs, so the existing interactive event handlers continue to operate.
- Steering-wheel position, raised/forward seat, driver viewpoint, angled HMI, road scenery and OCC workflow are retained.

The side-offset is a visualisation and interaction choice for the training prototype. Actual pedal spacing, foot travel, pedal force, reach envelope, heel support and leg posture require vehicle-specific ergonomic validation.


## V2.14 — Integrated HMI instrument fascia

V2.14 responds to the visual review requesting an HMI arrangement closer to a modern photorealistic transit cockpit.

Changes:
- Added one continuous dark instrument fascia behind the left, central and right HMI modules so the screens read as part of the dashboard rather than three separate monitors.
- Added upper and lower trim lines to create a recessed / framed instrument-cluster appearance.
- Added angled dashboard side wings to blend the central fascia into the wraparound console.
- Retained separate screen functions: left subsystem status, central driver speed / vehicle state, right OCC / authority.
- Increased the left/right display inward yaw slightly and increased HMI recline toward the driver.
- Refined display housing and screen colours and increased selected text sizes for legibility.
- Preserved existing HMI element IDs, state-update functions, pedal controls, steering interaction, road scenery and OCC workflow.

The arrangement is an original conceptual design inspired by modern transit cockpit ergonomics, not a reproduction of any real vehicle console or a measured ART cab layout. Final geometry, visibility, display angles, glare and information hierarchy need human-factors review.


## V2.15 — Slim fascia and compact driver-facing HMI

V2.15 responds to the tablet review of V2.14. The unified instrument fascia was visually too tall and broad, the outer HMI modules approached the viewport edges, and the 3D cabin title was clipped.

Changes:
- Reduced the instrument fascia height from 0.78 m to 0.50 m and lowered its centre to y = 1.19 m.
- Reduced fascia width and depth, and lowered the upper trim to preserve more of the forward windscreen / road view.
- Shortened and lowered the wraparound side wings so they do not form tall side blocks.
- Moved the left and right HMI modules inward and slightly lower, and reduced their housing and screen sizes so they are more comfortably within the driver's view.
- Reduced the central HMI housing slightly and lowered it to align with the slimmer fascia.
- Retained 24-degree driver-facing recline and 18-degree inward yaw for the two side displays.
- Replaced the oversized 3D cabin title with a smaller, less intrusive label; the version number remains visible in the operations panel.
- Preserved the existing HMI state IDs, indicator lamps, road mesh, steering / pedal controls and OCC scenario workflow.

This is a visual refinement of the conceptual cockpit. The final screen positions, viewing angles, instrument fascia dimensions and road sightlines require review using actual cab data and human-factors validation.


## V2.16 — Interactive pedal depression and simulated response

V2.16 adds a visible pedal-depression animation to both 3D pedal controls.

- Clicking the accelerator makes the accelerator plate move downward and rotate slightly, then return to its neutral position. When simulated movement authority has been acknowledged, the same action increases the simulated speed display.
- Clicking the brake makes the brake plate move downward and rotate slightly, then return to neutral. The same action reduces simulated speed and clears the moving state when speed reaches zero.
- The existing operations-panel accelerator and brake actions call the same pedal animation, so both the on-screen controls and 3D pedal controls provide consistent feedback.
- The release-pedals control returns both pedal plates to their neutral geometry.
- A short optional tone is played only when the user has enabled simulator sound.
- The simulated-authority gate is retained: pressing the accelerator before acknowledgement animates the pedal and records an inhibition message, but does not increase simulated speed.

The animation is a visual training interaction. It does not model physical pedal travel, force, braking curves, powertrain dynamics or a real vehicle interface.


## V2.17 — Reliable pedal selection and visible vehicle-motion simulation

V2.17 responds to the V2.16 tablet test report that selecting the physical 3D pedals produced no useful visible response or road movement.

### Input improvements
- Replaced the single scene cursor configuration with separate A-Frame mouse/touch and XR-select cursor components.
- Retained hand-controller laser interaction for immersive VR.
- Enabled a timed gaze cursor as a fallback for mobile/headset use without a controller.
- Increased the visible brake and accelerator plate dimensions to make them easier to target.
- Retained the existing `brake3d` and `accelerator3d` identifiers and click handlers.

### Pedal response
- Increased pedal depression animation from a subtle 45 mm / 8-degree movement to a more visible 105 mm / 16-degree illustrative movement.
- Added a longer press / hold / return animation and colour feedback.
- Accelerator selection now increases simulated speed by 5 km/h per accepted press, up to 35 km/h.
- Brake selection reduces simulated speed by 5 km/h per press, down to zero.
- The accelerator remains inhibited until the trainee completes the simulated OCC grant and acknowledgement sequence; pedal movement and an inhibition message still appear when it is pressed before acknowledgement.
- Optional tones remain dependent on the SOUND ON control.

### Visible vehicle movement
- Added a requestAnimationFrame road-motion loop driven by the simulated speed value.
- Road centre markings, crossing markings, roadside signal heads, trees and buildings move toward the driver to represent forward travel.
- Passing scenery is recycled to the far end of the extended road environment to sustain the visual travel effect.
- The continuous road surface and edge / corridor lines remain fixed as the visual reference surface.

This is a simple kinematic visual demonstrator. It does not model actual ART traction, steering geometry, CBTC movement authority, braking curves, acceleration limits, ride dynamics, route geometry or vehicle telemetry.


## V2.18 — Movement diagnosis and visible motion test

V2.18 responds to the user report that the vehicle did not appear to move after accelerator selection.

Changes:
- Added a movement-state tile to the Driving page. It displays STOPPED or MOVING — ROAD SCENERY ACTIVE.
- Added a dedicated MOTION TEST button on the Driving page. It is disabled until the separate simulated OCC authority has been granted and acknowledged. When enabled, it sets the visual training speed to 15 km/h to provide a clear test of the motion-rendering loop.
- Increased the simulated speed increment per accelerator press from 5 km/h to 10 km/h, capped at 35 km/h.
- Increased the simulated speed reduction per brake press from 5 km/h to 10 km/h, bounded at zero.
- Added more evenly spaced road centre-line dashes so forward movement is easier to see from the driver's viewpoint.
- Changed the road-motion loop to require both a positive speed and the moving flag.
- Retained the authority gate. Accelerator and motion-test inputs do not enable traction before the OCC grant and driver acknowledgement.
- Retained the existing 3D pedal click handlers and pedal animation.

Use the root GitHub Pages URL for testing; the earlier version-specific subfolder URL returned a 404 in the user's browser. The motion test is a diagnostic visual control, not a representation of actual ART propulsion or control behaviour.


## V2.19 — Live HMI speed indication and radio voice controls

V2.19 adds an integrated simulated speed indication and a controlled radio voice interface.

### Speed indication
- Enlarged the digital speed value on the central 3D driver HMI.
- Added a speed progress bar scaled to the prototype display range of 0–35 km/h.
- Changed the speed ring and bar colour to amber at the upper part of the illustrative range.
- Added a live speed readout and matching progress bar to the 2D Vehicle HMI panel.
- Both displays use the same simulator state value as the road-motion animation.

### Radio communication controls
- Added a push-to-talk button using browser speech recognition when available and permitted.
- Added a text-entry fallback for browsers without speech recognition or when microphone permission is unavailable.
- Added two editable training phrase shortcuts: radio check and movement-authority request.
- Added a TRANSMIT TO OCC control; messages appear in the driver / OCC event log.
- Added a SPEAK OCC REPLY control using browser speech synthesis to read the latest simulated OCC response aloud.
- A spoken or typed request for movement authority submits a simulated request but does not grant authority. OCC grant and driver acknowledgement remain separate controls.
- A spoken acknowledgement phrase is not treated as formal driver acknowledgement; the separate ACKNOWLEDGE INSTRUCTION control remains required.
- Microphone and speech playback capability depend on browser support, HTTPS context and user permission.

Voice recognition / synthesis is a browser capability and may not be available on every device or browser. Typed-message transmission remains available as a fallback.

All radio phrases are generic training examples. They are not approved SMSB radio phraseology or an operational instruction.


## V2.20 — Larger, centred HMI speed indication

V2.20 improves the legibility of the numerical vehicle-speed indication.

- Increased the central 3D HMI speed-number scale from 0.58 to 0.96.
- Repositioned the numerical value to the centre of the circular speed-ring graphic.
- Increased the unit label to 0.25 scale and centred it beneath the digits.
- Repositioned and widened the speed bar so it aligns beneath the speed ring and updates across its full length.
- Increased the 2D Vehicle HMI speed readout to 23 px, bold, with a slightly taller progress bar.
- Kept the same live S.speed data binding for both displays.
- Retained the road-motion loop, accelerator/brake behaviour, radio push-to-talk, typed-message fallback and spoken OCC response.

The numeric size and panel arrangement are visual design values for the prototype. Final speed-display legibility, glance time, visual angle and hierarchy require evaluation at the intended display size and driver eye point.


## V2.21 — Central HMI speed display scale 2.00

V2.21 sets the central 3D HMI speed digits to an exact scale of 2.00 on all axes, as requested.

- Central numerical speed text: `scale="2.00 2.00 2.00"`.
- Enlarged the circular speed ring to frame the larger digits.
- Enlarged and lowered the km/h label and speed bar.
- Shifted the adjacent vehicle-status text toward the right to reduce overlap with the enlarged speed digits.
- Increased the matching Vehicle HMI operations-panel speed readout from 23 px to 46 px.
- Retained live speed state binding, speed-bar updates, road-motion loop, radio push-to-talk and OCC voice playback.

The 2.00 scale is a visual design setting. Actual legibility and fit within the central display must be confirmed on the HONOR Pad 9.


## V2.26 — Finalised central speed display proportions

V2.26 applies the approved central speed-readout proportions to the live prototype.

- Central 3D speed digits use an exact scale of `2.0 2.0 2.0`.
- The circular gauge is retained at inner radius `0.095` and outer radius `0.112`.
- Circle position, speed-readout position, and other HMI elements remain unchanged.
- The dynamic speed value continues to update from the simulator state.

These are visual prototype settings and require confirmation on the target tablet and VR headset. The simulator remains training-only and has no live ART or OCC connection.


## V2.27 — Consistent and more legible 3D HMI typography

V2.27 improves the visual consistency and readability of the three cockpit HMI panels.

- All three panel headings use text scale `0.26` and high-contrast white text.
- Operational status text across the left, centre and right panels uses text scale `0.24` with a consistent light text colour.
- Status content is shortened and reorganised into four lines on the side panels and three lines on the central panel to reduce wrapping and improve scanning.
- Dashboard control labels are slightly enlarged.
- The central speed numeral remains at `2.0 2.0 2.0`; the ring remains at inner/outer radii `0.095 / 0.112`.

This is a visual prototype refinement. Actual legibility, line fit and viewing angles remain subject to confirmation on the HONOR Pad 9 and Meta Quest 3. The simulator remains training-only and has no live ART or OCC connection.


## V2.28 — Substantial HMI typography enlargement

V2.28 responds to the tablet screenshot review, where the V2.27 type-size adjustment was still not sufficiently legible.

- Three cockpit panel headings are increased to scale `0.38`.
- Operational HMI text on the left, centre and right panels is increased to scale `0.34`.
- HMI status labels are shortened to reduce line wrapping at the larger type size.
- The `km/h` unit and dashboard control labels are enlarged for better hierarchy.
- The panel layout, central speed numeral scale `2.0`, and circle radii `0.095 / 0.112` are retained.

This remains a visual research prototype. Confirm line fit and legibility on the HONOR Pad 9 and Meta Quest 3; source validation cannot confirm the final rendered appearance.


## V2.29 — Emphasised H2 and propulsion readiness text

V2.29 gives the two primary readiness indications on the left System Status panel greater visual priority.

- `H2 / FC READY*` and `PROPULSION READY*` are displayed as separate text elements at scale `0.40`.
- The two lines update dynamically from the simulated start-up state.
- Guidance and control status remain below at scale `0.29` to preserve a clear hierarchy.
- The central speed numeral and circular gauge retain their V2.28 settings.

The typography is a visual training-prototype setting and requires confirmation on the HONOR Pad 9 and Meta Quest 3. No live vehicle or OCC interface is present.


## V2.30 — Stronger H2 / FC and propulsion readiness hierarchy

V2.30 makes the two requested readiness lines substantially larger after the prior tablet review showed insufficient visible improvement.

- H2 / FC readiness: dedicated line at scale `0.52 0.52 0.52`.
- Propulsion readiness: dedicated line at scale `0.52 0.52 0.52`.
- The labels remain dynamically updated from the simulated start-up state.
- Guidance and control status are consolidated into a smaller secondary line at scale `0.24`.
- The central speed value remains at scale `2.0`; the circular speed gauge remains unchanged.

The current build should be loaded with a fresh cache-busting URL. Final appearance and line fit still require user-side visual confirmation.


## V2.31 — Simulated hydrogen consumption during movement

V2.31 adds a dynamic hydrogen-level display to the central driver HMI.

- Simulated H2 level initialises at `100.0%` and is displayed as a numeric percentage with a horizontal level bar.
- H2 level decreases only while the simulated vehicle is moving, the simulated speed is above zero, and the hydrogen/fuel-cell start-up state is active.
- The illustrative consumption rule is `H2 percentage points consumed = speed (km/h) × 0.001 × elapsed seconds`. For example, this produces a simulated reduction of about 0.9 percentage points per minute at 15 km/h and 2.1 points per minute at 35 km/h.
- Consumption pauses when the vehicle is stopped or speed reaches zero. The display bar changes from green to amber and then red as the simulated level falls.
- Reset restores the simulated H2 level to `100.0%`.

The rate is an arbitrary training-display parameter to make the level change observable. It is not based on measured ART hydrogen consumption, tank capacity, fuel-cell efficiency, route profile or an engineering performance model. The display is not connected to the actual vehicle.


## V2.32 — Trip kilometre counter and distance-based H2 consumption

V2.32 adds a trip-distance counter and changes the H2 calculation to use kilometres travelled.

- The central HMI displays `TRIP 0.000 KM`; the Driving panel also displays Trip Distance.
- Trip distance accumulates only while the simulated vehicle is moving with a positive speed.
- Distance increment per movement frame is `speed (km/h) × elapsed time (seconds) ÷ 3,600`.
- Simulated H2 consumption is `3.6 percentage points per kilometre`. H2 level is reduced by the distance increment multiplied by this rate.
- At 15 km/h, the trip counter adds approximately 0.25 km per minute and H2 falls by approximately 0.9 percentage points per minute.
- Braking while still moving continues to accumulate distance at the reduced speed. A full stop pauses both distance accumulation and H2 consumption.
- Reset returns trip distance to `0.000 km` and H2 level to `100.0%`.

The consumption factor is retained from the former time/speed formula so the visible reduction rate remains comparable, but it is now calculated directly from distance. It is an illustrative training parameter, not measured ART vehicle data or a validated tank/range model.


## V2.33 — Overview and OCC Radio workflow synchronisation

V2.33 links the Overview activity checklist to the same simulation state used by the OCC Radio panel.

- Step 5 — Call OCC: Overview status reflects whether the preconditions are complete and the radio link has been established.
- Step 6 — Request Authority: Overview shows whether the request is ready, sent and awaiting OCC, withheld, or granted.
- OCC Decision: a separate status row reflects the simulated OCC grant or withhold response.
- Step 7 — Driver Acknowledgement: Overview shows when acknowledgement is locked, required, or completed.
- The OPEN OCC RADIO PANEL shortcut opens the OCC Radio tab; actions performed there update the Overview statuses through the shared scenario state.
- The Overview action buttons are ordered so the simulated OCC grant/withhold decision appears before Step 7 driver acknowledgement.

OCC grant remains a separate simulated controller action. A driver request does not automatically grant movement authority, and acknowledgement remains unavailable until the simulated grant is issued. The workflow remains training-only.


## V2.34 — Cockpit workflow dashboard layout

V2.34 introduces a cockpit-mode dashboard overlay based on the approved visual reference.

- A wide OCC authorisation workflow panel displays Step 5 Call OCC, Step 6 Request Authority, OCC Decision, and Step 7 Driver Acknowledgement.
- A companion OCC Radio panel displays radio link, movement request, OCC response, and driver acknowledgement states.
- Both panels update from the existing shared simulator state whenever the scenario is refreshed.
- An OPEN OPERATIONS button returns the user to the Overview operations panel.
- The overlay appears in Cockpit View and is hidden in Operations View; the underlying A-Frame cabin, driving controls, H2/trip display, and scenario logic are retained.

This is a browser-based interface overlay for the training demonstrator. It does not connect to a live ART vehicle or OCC system. Final placement and responsive fit should be checked on the HONOR Pad 9 and Meta Quest 3.


## V2.35–V2.36 — Concept CBTC train-control layer

The cockpit dashboard now includes a conceptual CBTC train-control panel alongside the separate OCC movement-authorisation workflow.

- CBTC data-link status: shown as simulated/not-ready until the system-check activity is completed.
- Train position: shown as a simulated trip-reference distance, using the existing cumulative trip kilometre counter. It is not an absolute track location.
- Movement authority: shown as not issued, awaiting OCC approval, issued / acknowledgement required, acknowledged, or withheld.
- ATP supervision: shown as standby, armed pending driver acknowledgement, or active with the prototype's 35 km/h demonstration cap.
- Control mode: shown as a GOA2 driver-present / supervised concept for this demonstrator.
- OCC radio remains a separate voice-communication channel; it is not the CBTC data link.
- The simulated OCC approval leads to a simplified CBTC MA indication. Driver acknowledgement is still a separate action, and the accelerator remains inhibited until the simulated CBTC system check, OCC approval, MA issue and acknowledgement are complete.
- The CBTC panel, Overview tiles and Vehicle HMI statuses use the same scenario state. The train-position readout follows the trip-distance counter while moving.

**Architecture caveat:** This is a conceptual CBTC training layer requested for simulator experimentation. It is not confirmation that the actual ART/KUTS vehicle uses CBTC. LiDAR guidance remains a separate function in the model. Real route setting, interlocking, train separation, radio/data communications, train localisation and safety-certified ATP/ATO functions are not implemented. The 35 km/h cap is a prototype value, not an approved ART speed limit.


## V2.37 — CBTC mode selection before movement

V2.37 adds a mandatory CBTC mode selector with the three project-provided labels:

- `SATO`
- `RM`
- `ATP-CutOut`

The selector is available in both the Overview operations page and the cockpit CBTC Train Control panel. It becomes available after the simulated system check. A mode must be selected before a movement-authority request can be submitted. The selected mode is reflected in the cockpit, Overview and Vehicle HMI status displays.

Changing the selected mode while stationary clears any existing movement request, OCC grant, MA issue, withhold or driver acknowledgement; the request/approval sequence must be repeated for the new selection. Mode selection is locked while the training vehicle is moving.

The ATP status panel explicitly shows `ATP CUT OUT — NOT ACTIVE` when ATP-CutOut is selected. For SATO and RM, mode-specific ATP rules are labelled as not modelled. The three options currently act as selection/state labels only; their detailed driving behaviour, speed limits, braking curves, interlocks and operating restrictions are not implemented because these require confirmation against approved system documentation. The prototype's 35 km/h demonstration cap remains a software cap and is not an approved operating limit.


## V2.38 — CBTC mode registration visible to OCC

V2.38 makes the selected driving mode visible to the simulated CBTC and OCC status displays before the driver establishes the OCC voice-radio link or requests movement authority.

- When the driver selects SATO, RM or ATP-CutOut in the Overview selector, the selected value remains visible in the Overview and cockpit CBTC selector.
- The simulator marks the selected mode as registered in its conceptual CBTC state and displays the selected mode in the OCC Radio page as **CBTC Mode Received by OCC**.
- The cockpit CBTC mode status changes to show the selected mode and that the simulated OCC display is aware of it.
- Call OCC and the OCC Radio connection control remain disabled until system check and CBTC mode registration are complete.
- When the driver then calls OCC, the scripted radio exchange explicitly includes the selected driving mode.
- A mode change while stationary updates the OCC awareness display and clears any previous request / authority / acknowledgement state so the sequence must be repeated.

This represents a simulated mode-registration / OCC-awareness workflow only. It does not create a real CBTC network connection, transmit a real vehicle mode telegram, or prove that the actual ART CBTC architecture uses these labels or this communication path.


## V2.39 — ART movement sound effect

V2.39 adds a generated, speed-responsive propulsion / rolling sound to the existing SOUND ON/OFF system.

- The movement sound is created using the Web Audio API after the user enables SOUND ON, preserving browser audio-permission behaviour.
- A soft low-frequency motor hum and filtered rolling-noise layer fade in when the simulated vehicle is moving above zero speed.
- Motor pitch, filter character and rolling-noise level rise with simulated speed.
- The sound smoothly fades out when the vehicle stops, speed returns to zero, or SOUND OFF is selected.
- Existing radio tones, cockpit ambience and CBTC / OCC workflow are retained.

The sound is synthesised for training feedback. It is not a recording, acoustic measurement or verified sound profile of an actual ART vehicle.


## V2.40 — 80 km/h maximum, 30 / 60 km/h zones and ATP intervention workflow

V2.40 expands the illustrative route speed envelope to a maximum of **80 km/h** and introduces two distance-referenced speed-restriction areas:

- **Restricted Area A:** trip reference 0.150 km to 0.300 km, maximum 30 km/h.
- **Restricted Area B:** trip reference 0.450 km to 0.600 km, maximum 60 km/h.
- **Other route sections:** maximum 80 km/h.

When SATO or RM is selected in this concept simulator, crossing into a restricted area above its displayed limit triggers a simplified ATP intervention. The simulated vehicle automatically stops at the zone boundary, cancels the prior request / OCC grant / MA / driver acknowledgement and latches the ATP event. The driver must use **RESET CBTC MODE**, select and register a mode again, submit a fresh movement-authority request, obtain an explicit simulated OCC grant, and separately acknowledge the new authority before the accelerator is enabled.

The OCC radio link remains available after the stop. The OCC panel reports the intervention and explains the reset / re-authorisation sequence. Selecting **ATP-CutOut** disables this demonstrator's automatic ATP intervention, consistent with the existing display that ATP is not active in that mode.

**Training-only boundary:** the route distances, 30 / 60 / 80 km/h values, automatic stop, mode reset and OCC exchange are software demonstration parameters. They are not approved ART speed restrictions, a validated ATP braking curve, a safety-certified ATP function, a real route map or a live OCC / CBTC interface. The simplified stop is immediate; no physical braking distance, jerk, adhesion, gradient, train dynamics or safety response timing is represented. Confirm actual ART operating limits, ATP architecture and reset / authority procedures from approved project documentation before using this concept for operational instruction.


## V2.41 — Continuous tablet accelerator and brake controls

V2.41 changes the Driving-page controls from one-step speed changes to press-and-hold operation on the tablet/browser interface:

- Holding **ACCELERATOR** raises simulated speed progressively at 8 km/h per second, up to 80 km/h in an open section.
- Holding **BRAKE** reduces simulated speed progressively at 14 km/h per second.
- Releasing either control stops the corresponding speed change while the vehicle coasts at its current simulated speed.
- The 30 km/h and 60 km/h restricted areas remain enforced by the generic ATP demonstration logic for SATO / RM. Exceeding the active restriction triggers the automatic-stop and reset / fresh OCC-grant / driver-acknowledgement sequence.
- The 3D VR pedal click retains a discrete +10 / -10 km/h training input for controller / ray interaction.

These rates are prototype dynamics for interaction feedback, not measured ART acceleration, deceleration or braking performance. The 80 km/h value and route restrictions remain illustrative only.


## V2.42 — Updated local speed restrictions

V2.42 revises the two location-based training speed zones while retaining the 80 km/h open-section maximum:

- **Building Area:** trip reference 0.150 km to 0.300 km; maximum **45 km/h**.
- **Tangen Area:** trip reference 0.450 km to 0.600 km; maximum **75 km/h**.
- **Other / open sections:** maximum **80 km/h**.

The generic ATP intervention for SATO / RM now monitors the 45 km/h Building Area limit and the 75 km/h Tangen Area limit. Exceeding the active limit triggers the simulated automatic stop, cancels the previous authority state, and requires CBTC mode reset, mode re-selection / registration, a fresh OCC movement-authority request, an explicit OCC grant and separate driver acknowledgement. The ATP-CutOut selection continues to display ATP as not active and disables this prototype intervention.

These route distances and limits are illustrative simulator settings, not approved ART route restrictions or operating limits. The name “Tangen Area” is used as the location label supplied for this iteration; confirm spelling / route reference before formal training use.


## V2.43 — 75 km/h open-area ATP limit and two passenger stations

V2.43 revises the route model around the existing straight ART road scene:

- **Open areas:** simulated ATP limit 75 km/h.
- **Station approaches:** 45 km/h on the approach / inter-station section.
- **ART Station 01:** station point at 150 m (0.150 km).
- **ART Station 02:** station point at 200 m (0.200 km).
- **Vehicle model ceiling:** 80 km/h. This is the simulator's capability ceiling; with SATO / RM selected, ATP supervises the lower 75 km/h open-area limit and 45 km/h station approach limits.

The route view is extended to show the existing straight road, roadside buildings, and two new station platforms / signs. The route-distance model now stops the simulated vehicle at each station point. The driver then opens the doors, completes the passenger-disembarkation step, and closes the doors before departure. Normal station departure retains the existing acknowledged movement authority; it does not create an artificial ATP trip or automatically demand another OCC grant. ATP overspeed intervention still causes an automatic stop, cancels the previous authority and requires CBTC reset, mode re-selection, a fresh movement request, OCC grant and driver acknowledgement.

The 150 m and 200 m values are interpreted as metres (0.150 km and 0.200 km) to fit the existing short demonstrator route. The route, platforms, 75 / 45 km/h limits, 80 km/h model ceiling and passenger exchange are illustrative training features, not surveyed ART infrastructure, approved speed restrictions, actual station names or validated operational procedures.


## V2.44 — KUTS Blue Line route replacement

V2.44 replaces the two generic placeholder stops at 150 m / 200 m with the Blue Line station sequence transcribed from the provisional KUTS Virtual Track Layout supplied by the user (drawing date 30.08.2023):

| Code | Station | Schematic distance |
|---|---|---:|
| SM00P | Rembus | KM 0.2 |
| SM01 | Universiti | KM 4.8 |
| SM02 | Melaban | KM 5.8 |
| SM03 | Sigitin | KM 7.8 |
| SM04 | Unimas | KM 9.1 |
| SM05 | Heart Centre | KM 10.0 |
| SM06 | Riveria | KM 13.5 |
| SM07 | Stutong | KM 15.6 |
| SM08 | Wan Alwi | KM 17.8 |
| SM09 | Viva City Mall | KM 19.1 |
| SM10/SR10 | Simpang Tiga | KM 20.9 |
| SM11 | The Spring | KM 21.6 |
| SM12 | Batu Lintang | KM 23.9 |
| SM13 | Sarawak General Hospital | KM 25.2 |
| SM14 | Hikmah Exchange | KM 27.0 |

The route is modelled from **Rembus (KM 0.2)** to **Hikmah Exchange (KM 27.0)**. A new KUTS Blue Line page presents the full station sequence and live route progress. The forward 3D scene places station platforms / signs at each named station, using a compressed visual distance scale so stations appear progressively as the route odometer advances. Station groups reset to their original positions when the scenario is reset.

Normal station arrival stops the training vehicle at the route reference. The driver opens doors, completes simulated passenger disembarkation, and closes the doors before continuing under the existing acknowledged authority. Hikmah Exchange is treated as the route terminus. The earlier placeholder stops at 150 m / 200 m have been removed.

**Training-only limits:** open-area ATP supervision is 75 km/h; station approach supervision is 45 km/h for the 300 m before each station; 80 km/h remains the vehicle-model capability ceiling. These are illustrative settings, not approved ART restrictions. Only the Blue Line is modelled from the supplied schematic; Green and Red Line branches, exact geographic alignment, TSP / crossing locations, grade-separated geometry, route curvature and depot connectors are not fully represented. The source schematic itself is provisional and dated 30.08.2023.


## V2.45 — Route information separated from Vehicle HMI; SATO automatic door opening

Station names, codes and kilometre chainages remain on the **KUTS BLUE LINE** route page and 3D scenery signage. The Overview and Vehicle HMI no longer display station names or route chainage. The cockpit position field is a generic simulated data-availability indication, not a location readout.

The Vehicle HMI now displays two operating states: **DOCKING STATUS** (DOCKED / NOT DOCKED) and **PASSENGER DOOR STATUS** (OPEN / CLOSED). The Driving page uses the same operational states instead of duplicating next-station names and chainage.

For the **SATO training mode**, station arrival automatically sets the simulated docking state and opens passenger doors. The driver must manually select **CLOSE DOORS (DRIVER) / DEPART** after passenger exchange. The button is unavailable until the vehicle is docked, stationary and doors are open. Separate manual door-open and passenger-complete controls are hidden in SATO mode. Non-SATO modes retain the illustrative manual open / passenger-exchange / close sequence. A normal station stop retains the existing acknowledged movement authority.

These are demonstrator behaviours only. Automatic door-opening logic, platform-side selection, interlocks, door proving and SATO operational rules have not been validated against actual ART design or approved operating instructions.


## V2.46 — HMI route setting from Rembus Depot and smoother movement feedback

V2.46 adds a **ROUTE SET-UP** panel to the Vehicle HMI. The scenario now begins at **Rembus Depot, KM 0.0**; Rembus (SM00P, KM 0.2) is the first passenger station. The driver selects a destination station from the Blue Line list and sets a station-to-station route. The current vehicle location is used as the route origin: Rembus Depot initially, then the last station served after each completed route leg.

The route must be set before a movement-authority request can be transmitted or traction can be enabled. The selected destination remains active through intermediate station stops. At the selected destination, the vehicle docks and follows the existing door procedure; after the driver closes the doors, the route leg is marked complete and the driver can set a new destination from that station. The existing OCC request, explicit grant and driver acknowledgement remain separate prerequisites for each new route leg. Normal intermediate station stops do not demand a new OCC grant.

The 3D route now begins at the Rembus Depot, shows the depot facility, and positions all 15 station structures using the same visual distance factor as scenery movement. Station structures no longer recycle in the short roadside-prop loop, preventing them from appearing at locations inconsistent with their Blue Line chainage.

**Movement feel:** the visual scenery factor increases from 30 to 120 virtual metres per route kilometre (4×). At a displayed 30 km/h, the roadside environment now moves at 1.0 virtual metre per second rather than 0.25 m/s. The odometer, station chainages and speed-zone triggering still use the same simulated route distance and speed calculations.

**Audio:** generated motor and rolling layers are reduced from gain targets 0.065 / 0.032 to 0.030 / 0.011, with a lower motor pitch curve. Cabin ambience gain is reduced from 0.45 to 0.16. Radio and warning tones remain separate.

All route selection, route progression, scene scale, motor sound and door actions remain training simulations, not a real ART route-setting, ATS/CBTC, train dynamics, acceleration, acoustic model, interlocking or safety function. The 80 km/h vehicle-model ceiling and 75 / 45 km/h training speed supervision remain illustrative, not approved operating limits.


## V2.47 — TSP approach restrictions, station docking and five-minute dwell

The former blanket 45 km/h station-approach rule is replaced with separate location-based training restrictions:

- **Open Blue Line sections:** 75 km/h (80 km/h remains the absolute simulator capability ceiling).
- **TSP / traffic-light approach:** 45 km/h from 150 m before each mapped TSP chainage.
- **Station approach:** 20 km/h for the final 200 m before the station stop, then zero at the station.

The 28 represented TSP references are: 4.3, 4.5, 6.2, 6.3, 8.1, 8.2, 8.5, 8.6, 9.2, 10.3, 10.5, 12.2, 12.4, 12.8, 13, 13.3, 14.9, 15, 15.4, 15.7, 15.8, 15.9, 16.4, 23, 25.3, 25.8, 26.3, 26.4 km. Matching unlit TSP markers are placed in the 3D route scenery at those chainages and excluded from the roadside-object recycling loop. If restriction windows overlap, the lowest active limit wins. The generic ATP intervention stops the vehicle if it exceeds the active limit while SATO / RM enforcement is enabled; ATP-CutOut remains excluded.

**SATO passenger operation:** passenger doors open automatically on station docking and a real-time five-minute dwell timer starts. Vehicle HMI and Driving show the countdown. The driver CLOSE DOORS control stays disabled until all five minutes have elapsed. The driver then selects **CLOSE DOORS (DRIVER) / DEPART**. After closure, the driver selects the next station and completes a fresh movement-authority request, explicit simulated OCC grant and driver acknowledgement before movement. The route selector permits only the next station in sequence. For non-SATO modes, door opening is manual and starts the five-minute timer; passenger-exchange completion remains required before closure.

TSP chainages are read from the photograph of the provisional schematic dated 30.08.2023 and should be confirmed against the current approved TSP register/alignment. The 150 m TSP approach, 200 m station approach, 20 km/h station limit and five-minute dwell are simulator assumptions, not approved ART restrictions, braking curves, signal aspects or door-control rules.


## V2.48 — Route-selection repair and motion/audio response tuning

The Vehicle HMI route selector now refreshes the SET ROUTE button immediately when the driver selects a destination. A previous station selection is cleared when the current station index changes, so the next station can be selected without fighting a stale value. The selector continues to permit only the next station in sequence.

The visual route scale increases from 120 to 900 virtual metres per route kilometre (0.90 visual metres per route metre). All 15 station groups and 28 TSP markers are repositioned using the same scale. The road surface, edges, guide lines and terrain are extended to the 24.3 km visual corridor. Odometer, station chainages, ATP zones and displayed km/h remain unchanged. Scenery motion is now 5.0 m/s at 20 km/h, 7.5 m/s at 30 km/h and 18.75 m/s at 75 km/h.

Generated motor/rolling sound now follows a square-root speed response to improve low-speed audibility. The motor and rolling gain targets increase with speed; the fundamental motor pitch curve is 40 + displayed speed in Hz. Filter and gain transitions are shortened for a smoother, more responsive sound. Cabin ambience, radio and warning tones remain unchanged. The traction acceleration ramp is still 8 km/h per second; this release principally changes perceived scenery movement and sound feedback, not the simulated speed ramp.

All motion and audio remain illustrative. The scene scale and generated sound are not calibrated to an actual ART vehicle.


## V2.49 — Vehicle HMI forward-destination selection correction

V2.49 fixes the route selector condition found during tablet testing. V2.48 compared the chosen option index for equality with the current station index. That meant every later destination was disabled, and a selected future station was cleared by the HMI refresh. The V2.49 logic is directional: options with an index **less than** the current station index (already served) are disabled; the current and all later stations are available. The route setter accepts any valid destination index at or ahead of the current station index.

The selected journey can be set from Rembus Depot to Rembus, Universiti, Melaban or any later station. The vehicle still stops at each intervening passenger station, where the existing simulated docking, SATO auto-door opening, five-minute dwell and driver manual door closure are applied. If the selected destination is later than the next station, the selected route remains active through intermediate stops and ends at the chosen destination. The V2.48 900 visual-metres-per-route-kilometre scenery scale and speed-responsive audio are unchanged.


## V2.50 — Variable passenger dwell and explicit driver door closure

V2.50 replaces the fixed five-minute dwell with a selectable Vehicle HMI preset. Available settings are **00:30, 00:45, 01:00, 01:30, 02:00, 03:00 and 05:00**; the default after scenario reset is **01:00**. The driver can change the target while the vehicle is stationary, not docked and with passenger doors closed. The selected target is used for the next station stop. It is locked while the doors are open or the vehicle is moving, so the timer cannot be shortened during an active passenger exchange.

At a SATO station docking, the doors open automatically and the selected dwell countdown begins. The HMI and Driving page display the remaining time and selected target. When the countdown reaches 00:00, the **CLOSE DOORS (DRIVER)** control becomes enabled on both the Vehicle HMI and Driving page. The driver confirms the platform is clear and presses the control manually. The control closes the simulated doors and continues through the existing route/authority conditions. The non-SATO door-open and passenger-exchange procedure is retained, with the same configurable dwell timer.


## V2.72 — Simulator control recovery and source correction

V2.72 corrects a malformed JavaScript statement in the driver station-side readout that prevented the main simulator script from parsing. When a script fails to parse, its event-handler registration does not run; the visible controls can therefore appear present but remain unresponsive. The earlier V2.71 correction addressed malformed line-break escapes in the EB recovery-state update. This release corrects the remaining syntax issue identified in the camera/readout section.

The source retains the route destination selector, CBTC mode selectors, OCC workflow controls, EB recovery sequence, camera-view controls, station door/dwell controls and driving inputs. This release is a source-level correction; live browser interaction still requires verification in the deployed GitHub Pages site.

**Refresh guidance:** use a hard refresh (Ctrl+Shift+R) after deployment. If controls remain unresponsive, inspect the browser Developer Tools Console for the first JavaScript error before changing individual button handlers.


## V2.73 — Restore cockpit HUD minimisation function

A further source review found that the cockpit HUD minimisation function declaration was missing while its function body and event handlers remained in the script. This left orphaned statements at script scope and caused a JavaScript parse error. V2.73 restores the `setCockpitHudMinimised(minimised)` function declaration around the existing body. The complete inline JavaScript now passes a JavaScript syntax parse check. This is source-level validation; live browser interaction remains to be confirmed.


## V2.96 — Direction-aware station platform and automatic passenger-door sequence

V2.96 records the station passenger-exchange sequence and directional platform convention for the conceptual KUTS Blue Line journey.

### Station approach, docking and door operation

- The vehicle approaches the selected station under the illustrative SATO / ATC speed profile and stops at the station chainage.
- Docking is confirmed and the simulated vehicle remains stationary.
- In SATO mode, the platform-facing passenger doors open automatically on docking. The opposite-side doors remain locked.
- The selected passenger dwell timer starts automatically with door opening. The default dwell remains **01:00**; the existing selectable presets are retained.
- The countdown is displayed in the driver HMI. Door closure remains inhibited until the selected dwell has elapsed.
- After dwell completion, the driver confirms the platform is clear and manually selects **CLOSE DOORS**.
- The simulator confirms the doors CLOSED / SECURED and releases the simulated door interlock. The driver then applies the accelerator to continue the journey under the existing acknowledged movement authority.
- Non-SATO modes retain the manual door-opening and passenger-exchange sequence.

### Direction and platform-side convention

| Journey direction | Platform-facing side | Destination |
|---|---|---|
| UP | RHS | Towards Hikmah Exchange |
| DOWN | LHS | Towards Rembus Depot |

The station-side selection logic is direction-aware. **Stutong (SM07)** is separately identified as a **central-island platform** station; its platform type is not represented as a side-platform arrangement. The conceptual driver-facing side follows the direction convention above.

### Current implementation boundary

The active route progression in this build remains the UP journey from Rembus Depot towards Hikmah Exchange. The DOWN-side mapping is defined in the station-side logic for the future return-journey increment, but a complete reverse route, reverse station progression, scenery progression and driver-selectable direction control are **not yet implemented**. The Stutong platform geometry and the directional door-side convention require confirmation against approved project drawings before being treated as actual infrastructure or operating rules.

All automatic door opening, dwell timing, door proving, interlock release, ATC behaviour and platform-side selection are illustrative training logic only. They are not connected to an actual ART, ATC, CBTC, OCC or door-control system and are not validated operating instructions.


## V2.97 — Station docking capture correction

V2.97 corrects a station-arrival condition in the SATO / ATC movement loop. The final proportional speed-reduction stage could reduce speed towards zero before the route odometer reached the exact station chainage. Because the earlier docking trigger required the proposed position to cross the exact chainage, the vehicle could stop just short of the station and never enter the docked state.

The station-arrival detector now uses a **5 m conceptual docking capture window**. When the next selected station is within this window, the route position is snapped to the station reference and the existing station-arrival function is called. The established arrival sequence then stops the vehicle, sets DOCKED status, selects the platform-facing side and, in SATO mode, opens the simulated platform-side doors and starts the dwell timer. The opposite-side doors remain locked.

The 5 m capture window is a software tolerance for this demonstrator, not a real ART stopping tolerance, platform alignment criterion or validated docking accuracy. Browser-level testing is still required to confirm station arrival, visible HMI updates, door-side indication and dwell countdown in the deployed site.


## V2.99 — Visual fidelity and ART cockpit design baseline

V2.99 begins a visual-fidelity workstream for the road environment and driver station.

### Road environment
- Retains the two-way, trackless ART corridor with one continuous white virtual guidance line centred in each ART directional lane.
- Retains slim, low-profile NJB separators between the ART corridor and the public traffic lanes.
- Provides public-road traffic on both outer sides of the ART corridor, with cars and motorcycles outside the NJB.
- Refines the illustrative car and motorcycle geometry with additional body, glazing, wheel, lighting and material details.
- Applies material roughness / metallic settings to improve the appearance of the road and barrier surfaces.

### ART driver cockpit
The design direction is to evolve the generic conceptual cabin into a more convincing ART-inspired driver station: integrated instrument fascia, recessed driver-facing HMI, realistic material finishes, coherent steering and pedal placement, and a clear forward windscreen view. Existing interaction IDs and simulator workflows are to be preserved during visual redesign.

The current cockpit remains a conceptual design. It is not a measured reproduction of the actual SMSB ART cab. A photorealistic, vehicle-specific cockpit requires verified cab photographs or drawings, dimensions, equipment locations and approved human-factors information. Until those references are available, new cockpit geometry must be labelled ART-inspired and provisional.

### Asset and realism roadmap
The current V2.99 update is a procedural 3D geometry/material refinement, not a completed photorealistic asset replacement. A subsequent asset phase should introduce suitable licensed / original high-quality 3D models and PBR textures for road vehicles, NJB, road surfaces and cabin components. Asset loading must preserve browser performance and WebXR compatibility.

### Verification
Check the road from the driver viewpoint, both public traffic lanes, the slim NJB profile, ART guide-line centring, vehicle visibility and movement, cockpit sightlines, HMI readability, steering / pedal interactions and responsive desktop / tablet / VR rendering. GitHub source checks alone do not establish photorealistic quality or live runtime performance.

The scene remains illustrative and must not be treated as an approved road cross-section, barrier specification, ART vehicle geometry, operational training device or safety-validated simulator.


## V2.99 — Seated eye-level driver viewpoint

The driver camera has been adjusted to a seated eye-level position (conceptual camera height 1.72 m) with a wider 78-degree field of view. The cabin side walls have been reworked into lower kick panels, upper structure, slim pillars and lightly tinted transparent side glazing on both sides. This is intended to provide a more enveloping forward view while allowing the driver to look left and right through the side windows.

The forward windscreen, dashboard, central and side HMI displays, steering wheel and footwell remain in the scene. The existing left / front / right camera-view controls are retained. The wider field of view is a visual design choice for this prototype, not a validated human-factors setting. Review the apparent scale, distortion, side-window visibility and HMI readability on the target display / headset.

This is a geometry and camera-layout improvement, not a photorealistic finish. Verified ART cab photographs, dimensions and equipment references are still required for a faithful vehicle-specific recreation.


## V3.00 — ART-01 cockpit envelope and opposing-vehicle clearance

The cockpit interior geometry is now grouped and horizontally constrained to a narrower ART-01 vehicle envelope. The driver camera remains outside that scaled geometry group, so its eye position and view controls are not scaled. ART-02 remains centred on the DOWN virtual guidance line at x=2.15; its lane position has not been shifted to hide the overlap. This change is intended to prevent the oversized conceptual dashboard and side-cab geometry from extending into the opposing ART lane in the driver's view.

Review the deployed scene for cockpit proportions, HMI legibility, steering / pedal alignment, side-window sightlines and ART-02 passing clearance. The horizontal scale is provisional and requires visual review; it is not an actual ART vehicle dimension. This is a source-level geometry adjustment and has not been runtime-tested in the user's browser.


## V3.33 — Paired green ART virtual guidance markings

The ART corridor now displays a pair of parallel green/turquoise dashed lines for each direction of travel. Each pair is positioned symmetrically around the centre of its ART directional lane, directly beneath the conceptual vehicle path. The paired markings visually communicate the trackless ART guidance corridor and are intended as an illustrative representation of an ADAS/LiDAR-referenced virtual path.

The public-road lane dividers remain separate dashed white markings. The ART guidance markings are not physical rails, do not represent a surveyed or approved road marking standard, and do not implement actual LiDAR sensing, localisation, path planning or automatic steering. They are visual cues in this learning prototype only.

**Review points:** Confirm both green dashed pairs remain centred beneath ART-01 and ART-02 along the route, preserve separation between the two directional lanes, remain visually distinct from public-road markings, and do not conflict with station platforms, junctions or roadside objects. Actual line spacing, colour, dimensions and placement require validation against approved project road geometry and the ART supplier's sensor / guidance design before operational use.


## V3.34 — Three-coach ART consist concept

The conceptual vehicle representation has been extended to a three-coach formation for both ART-01 and opposing ART-02.

- **ART-01:** identified as a three-coach consist in the simulator configuration. The current driver cockpit view remains the lead-coach cab view; the full exterior three-coach body representation is not yet modelled for ART-01.
- **ART-02:** represented by three connected coach sections moving together as one opposing vehicle, with visual articulation connectors between adjacent sections.
- **Passenger doors:** ART-02 has a visual platform-side door on each coach. The three door panels are commanded together in the simulated platform-stop state.
- **Movement:** ART-02 continues to use the opposing-direction visual movement loop, with a longer pass/reset distance to accommodate the extended consist.

This is a conceptual geometry update, not a verified representation of the actual SMSB ART vehicle. Coach length, width, articulation geometry, door locations, passenger capacity, clearances and formation arrangement are provisional and must be checked against approved supplier drawings and project engineering information. The model does not establish actual vehicle dynamics, articulation behaviour, door interlocks or passenger safety performance.

**Review points:** Check that all three ART-02 coaches remain visually connected while approaching, passing and clearing ART-01; confirm that the platform-side doors are visible and aligned consistently at a station; and review the consist's clearance from the opposing vehicle, platforms, roadside structures and station furniture. Browser runtime behaviour still requires user verification.


## V3.35 — Automatic station voice announcement

When ART-01 reaches and docks at a station, the simulator now attempts to play an automatic spoken passenger announcement using the browser's speech-synthesis capability. The announcement identifies the station, states the configured platform side (LHS or RHS), and reminds passengers to mind the gap when alighting.

The announcement is triggered by the station-arrival event and is independent of the OCC radio voice-reply function. It uses the browser's available speech voice with an English (Malaysia) language preference. If speech synthesis is unavailable or blocked by the browser, the station name and platform-side information remain available through the existing HMI and event log.

**Review points:** Verify that the correct station name and platform side are spoken at each stop, the announcement is audible at a suitable volume and pronunciation, and speech does not overlap or interrupt other required audio. Browser voice availability and pronunciation vary by device and installed voices. This is a passenger-information demonstration only; announcement wording, timing, language, accessibility and volume require review against approved project requirements before operational use.


## Preview update — representative TSP roundabout scenery

The isolated `preview/` build now includes a first representative Traffic Signal Priority (TSP) roundabout junction visualisation. It depicts the ART dedicated-lane crossing, a public-road approach and circulating roundabout, central island, illustrative traffic signals, and temporary waiting public-vehicle placeholders.

TSP is a traffic-priority and junction-coordination function, not a speed restriction. The intended concept is that an ART priority request causes conflicting public traffic movements to be held, and ART proceeds only when the required safe-passage indication is confirmed. Public traffic is released after ART clears the conflict area. The current roundabout addition is scenery only; it is not yet connected to a working TSP request, signal phase, junction-clearance or public-traffic release sequence.

Preview: https://faisalanuar2017-dotcom.github.io/ART-Driver-VR-Simulator/preview/

The roundabout geometry and car/motorcycle placeholders are illustrative primitives, not finished realistic 3D assets or a surveyed junction. The root simulator remains separate from this preview change.
