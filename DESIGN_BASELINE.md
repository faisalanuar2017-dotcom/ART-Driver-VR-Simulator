# ART Driver Operational VR Simulator — Design Baseline V1.0

## 1. User experience
Single trainee perspective seated in a simulated ART driver cabin. A simulated OCC controller communicates by radio messages and scripted events. No OCC perspective switching.

## 2. Architecture
1. VR Driver Environment: cabin, dashboard, displays, radio.
2. Human Interaction: mouse/keyboard for desktop; VR controller ray interaction for headset.
3. Simulation Engine: workflow state machine, vehicle state and scenario progression.
4. OCC Simulation: scripted radio messages and simulated authorisation.
5. Scenario and Rules Engine: normal and abnormal training cases, preconditions and restrictions.
6. Assessment: action log, sequence completion and competency evidence.

## 3. Normal scenario ART-001
S00 Vehicle assigned
S01 Driver reporting complete
S02 Pre-operational inspection complete
S03 Simulated start-up complete
S04 System readiness verified
S05 OCC communication established
S06 Movement request submitted
S07 Simulated authority granted
S08 Departure completed
S09 Revenue-line entry confirmed

The state machine prevents departure before an explicit simulated authority grant and driver acknowledgement.

## 4. Prototype functional behaviour
- Driver reporting advances S00 to S01.
- Cabin inspection advances S01 to S02.
- Simulated start-up advances S02 to S03.
- System check advances S03 to S04.
- OCC call advances S04 to S05.
- Movement request advances S05 to S06.
- Scripted OCC response grants simulated authority and advances to S07.
- Driver acknowledgement enables departure.
- Departure advances to S08.
- Revenue-line confirmation advances to S09.

## 5. Software structure
Prototype V1 uses A-Frame 1.7.0, HTML, CSS and JavaScript in one file for easy installation. A later production-oriented structure should separate:
- `src/core/ScenarioStateMachine.js`
- `src/vehicle/VehicleModel.js`
- `src/occ/OCCController.js`
- `src/radio/RadioService.js`
- `src/assessment/AssessmentLogger.js`
- `src/ui/DashboardUI.js`
- `assets/models/`
- `assets/audio/`
- `scenarios/ART-001.json`

## 6. Future data model
Each event should capture event ID, scenario ID, simulated timestamp, actor, action, previous state, new state, result and assessment tag. Do not record personal data unless required and governed.

## 7. Safety and assurance boundary
The prototype is for concept demonstration and learning only. It is not a real vehicle controller, safety assurance tool, operational OCC connection or approved competency assessment device. No real ART interfaces are present. Operational terminology, start-up sequence, vehicle indications, radio protocol, movement authority and acceptance criteria must be sourced from approved ART documentation and validated by authorised operations, engineering, safety and training personnel.

## 8. Next development increments
- V1.1: improve 3D cockpit fidelity using approved cabin reference drawings and photos.
- V1.2: add radio audio, selectable scripted OCC responses and withheld-authority branch.
- V1.3: add abnormal scenarios and detailed assessment event logging.
- V2.0: instructor-controlled scenario console and multi-session reporting.
- Later: Unity/OpenXR implementation if higher-fidelity physical interaction, advanced simulation or integration is required.
