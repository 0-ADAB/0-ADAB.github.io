---
publish: true
type: hardware
title: Vibrotactile Actuators
description: Mechanical vibration actuators for tactile stimulation and feedback, covering eccentric rotating mass, linear resonance, voice coil, piezoelectric drive, human coupling, dynamic characterization, and BCI validation.
aliases:
- Vibrotactile actuator
- Vibrotactile tactor
- Vibration motor
- 振动触觉刺激器
review_status: needs_review
agent: GPT-6.2
---

# Vibrotactile Actuators

> **One-sentence introduction:** A vibrotactile actuator converts electrical or other input into vibration perceivable by the human mechanoreceptive system, and can serve tactile stimulation, task cueing, or closed-loop feedback functions in a brain–computer interface (BCI) (Chatterjee et al., 2007, J. Neuroeng. Rehabil.; TI, accessed 2026, DRV2605).

## Quick Understanding

Vibrotactile actuators can produce time-varying mechanical action at a skin-contact region. They can provide sensory input before BCI decoding, or feed back task result after decoding, for example converting virtual cursor position into perceivable vibration changes. The two uses have different causal directions in the loop.

Motor drive commands, actuator housing acceleration, actual motion at the contacting skin, and subjective vibration intensity are distinct variables. Even with identical drive settings, wearing location, fixation preload, contact area, clothing, and soft-tissue mechanical properties can still change the sensory outcome. Vibrotactile actuators may also change sensorimotor rhythms in the EEG through afferent sensation, so one cannot assume feedback affects only the user's subjective feeling and not the decoded signal (Chatterjee et al., 2007, J. Neuroeng. Rehabil.; Yao et al., 2013, IEEE EMBC).

## Device Definition and Function

This node focuses on non-invasive mechanical vibration output devices and the necessary drive and contact components, distinguished from general force-feedback devices, neural electrical stimulators, and sensors used to measure vibration. Mechanical vibration can act on the skin or couple through soft tissue to deeper structures; tendon vibration proprioception research and skin tactile feedback are not the same physiological paradigm.

| Object | Function and boundary |
| --- | --- |
| Eccentric rotating mass actuator (ERM) | A rotating unbalanced mass produces periodic mechanical force. |
| Linear resonant actuator (LRA) | Electromagnetic force drives an elastically supported moving mass, forming vibration near resonance. |
| Voice coil actuator (VCA) | Electromagnetic force drives a moving part; can form wider-bandwidth vibration depending on mechanical design. |
| Piezoelectric vibration actuator | Uses the inverse piezoelectric effect to produce deformation and vibration. |
| Drive electronics | Provide electrical output, waveform control, and applicable state detection. |
| Contact head and fixation parts | Establish mechanical coupling between the output end and the human body; not a power source. |
| Accelerometer, force sensor | Measure mechanical quantities for output characterization or to assist feedback control. |
| Kinesthetic force-feedback device | Applies force or torque to a limb; need not rely on vibration. |
| Electro-tactile stimulator | Applies electrical stimulation to tissue through electrodes; differs in energy-coupling mechanism from mechanical vibration. |

Source: (TI, accessed 2026, DRV2605; Precision Microdrives, 2024, C10-100; Chatterjee et al., 2007, J. Neuroeng. Rehabil.; Interleaving Study, 2022, Front. Virtual Real.).

Vibrotactile actuators can be embedded in haptic gloves, wristbands, vests, robot control interfaces, or other wearable devices. Array count, number of independently driven channels, and the number of locations a user can reliably distinguish cannot substitute for one another.

## Physical Structures and Operating Principles

### Eccentric Rotating Mass Actuator

An ERM (eccentric rotating mass) generally consists of a rotating motor, eccentric mass, bearing, housing, and connecting parts. Under steady angular velocity, rigid support, and point-mass approximation, the amplitude of the rotating inertial force produced by the unbalanced mass is:

$$
F_0=m_e r_e\omega^2,\qquad f=\frac{\omega}{2\pi}
$$

$m_e$ is the equivalent eccentric mass (kg), $r_e$ the eccentric distance (m), $\omega$ the angular velocity (rad/s), $f$ the rotation frequency (Hz), and $F_0$ the force amplitude (N). This is an ideal unbalanced-force model, not the actual normal force on the skin. Housing, mounting, human load, and speed variation all change the measured response.

For a conventional ERM, changing the motor drive usually changes speed and inertial force together, so frequency and amplitude are coupled. Motor acceleration and deceleration take time, and the actual mechanical waveform of a short tactile event can differ markedly from the input envelope. A driver can improve start and stop behavior with appropriate control functions, but chip startup time cannot be used to infer the time the motor takes to reach steady state (TI, accessed 2026, DRV2605; Interleaving Study, 2022, Front. Virtual Real.).

### Linear Resonant Actuator

An LRA (linear resonant actuator) typically includes a coil, magnetic parts, a moving mass, elastic suspension, and housing. In different designs the coil or magnet may be the moving part. Its small-displacement mechanical response can be understood with a single-degree-of-freedom linear model:

$$
m\ddot x+b\dot x+kx=F_d(t)
$$

$m$ is the equivalent moving mass (kg), $b$ the equivalent viscous damping coefficient (N·s/m), $k$ the elastic stiffness (N/m), $x$ the displacement from equilibrium (m), and $F_d$ the driving force (N). The undamped natural frequency is:

$$
f_n=\frac{1}{2\pi}\sqrt{\frac{k}{m}}
$$

The actual frequency response also depends on damping, electromagnetic coupling, motion limits, drive control, and mounting boundary. The peak frequencies of acceleration, displacement, and force need not coincide exactly. This model explains only resonance and bandwidth, not the complete dynamic model of a manufacturer's device.

An LRA generally has high vibration efficiency within its effective resonance region; output may drop away from resonance. Its frequency can be set by drive control, but acceleration is not constant across the whole frequency range. Resonance tracking, overdrive, and braking are functions offered by some drivers; actual effect still requires verification against the actuator and load (TI, accessed 2026, DRV2605; Precision Microdrives, 2024, C10-100).

### Voice Coil, Piezoelectric, and Other Vibration Structures

| Structure | Conversion mechanism | Main constraints |
| --- | --- | --- |
| Voice coil | Current in a coil interacts with a magnetic field, producing force along the designed direction. | Moving mass, suspension, stroke, coil heating, and reaction-force path. |
| Piezoelectric bending or stack structure | Applied electric field induces material strain, output as deformation through a mechanical structure. | Stroke, drive voltage, load stiffness, hysteresis, and brittleness. |
| Electromagnetic push–pull structure | Electromagnetic attraction or other electromagnetic action drives the moving part. | Force–position relation, gap, heating, and noise. |
| Multi-actuator array | Multiple spatial locations output independent or correlated vibration. | Mechanical crosstalk, synchronization, wearing fit, power consumption, and contact consistency. |

Source: (Interleaving Study, 2022, Front. Virtual Real.). LRA and voice-coil designs may share electromagnetic drive principles; the two names reflect mechanical implementation and frequency-response characteristics more than entirely different underlying physics. Piezoelectric structures have different drive requirements from ordinary rotating motors, and one cannot assume the same driver chip is universally compatible.

### Vibration Displacement, Velocity, and Acceleration

For a single-direction steady sinusoidal displacement $x(t)=X\sin(2\pi ft)$, where $X$ is peak displacement (m) and $f$ frequency (Hz), the peak velocity and acceleration are:

$$
v_{\mathrm{pk}}=2\pi fX,\qquad a_{\mathrm{pk}}=(2\pi f)^2X
$$

The corresponding peak-to-peak acceleration is $2a_{\mathrm{pk}}$; the RMS value of an ideal sinusoid is $a_{\mathrm{pk}}/\sqrt{2}$. Acceleration is commonly expressed in units of gravitational acceleration $g$, with standard gravity approximately 9.80665 m/s². The g here is not the mass unit gram. These relations do not apply to simple peak conversion of arbitrary pulses, non-sinusoidal, or multi-frequency signals.

The same displacement at different frequencies corresponds to different accelerations; the same acceleration is not the same subjective tactile intensity. Reporting vibration must specify measurement point, direction, load, waveform, and whether peak, peak-to-peak, or RMS is meant. In particular, acceleration measured by the manufacturer on a standard inertial test mass cannot be interpreted directly as human tissue acceleration (Precision Microdrives, 2024, C10-100).

### Drive Chain, Envelope, and Timing

| Module | Responsibility |
| --- | --- |
| Control input | Accepts high-level events, feedback state, or preset waveform requests. |
| Driver | Converts control quantities into electrical output matching actuator requirements. |
| Actuator | Converts electrical energy into mechanical motion. |
| Fixation and contact layer | Determines the mechanical path by which vibration energy enters the body. |
| Output sensing (by design) | Obtains measured acceleration, displacement, force, etc. |
| Timing and event interface | Marks the relative time of commands and actual output. |

The carrier frequency, envelope modulation frequency, event repetition frequency, and controller refresh rate of vibration are different. Short pulses can show durations different from the input because of mechanical build-up and decay. Drivers that estimate internal state via back-EMF do not necessarily measure vibration at the human contact surface directly (TI, accessed 2026, DRV2605).

### Human Coupling and Sensory Information

Skin and deep mechanoreceptive systems respond differently to stimulus frequency, location, and mechanical waveform. Vibration can encode intensity, location, or temporal events, but a correspondence between physical output and sensory quantity must be established with psychophysical measurement. Contact-head area, fixation stiffness, and preload affect output transfer; mechanical crosstalk can make adjacent vibration regions hard to distinguish.

Vibration applied to the tendon or other sites may also affect proprioception and movement-related brain activity. Skin tactile thresholds cannot be generalized directly to different sites, tendon stimulation, or populations with nerve injury. The ISO 13091 series addresses measurement and interpretation of vibrotactile perception thresholds at the fingertips, whose scope differs from general tactile-display safety or BCI performance specifications (ISO, 2001/2021, ISO 13091; Chatterjee et al., 2007, J. Neuroeng. Rehabil.).

## Key Technical Specifications and Performance

### Evaluation Metrics

| Parameter or metric | Unit / expression | Verification conditions and meaning |
| --- | --- | --- |
| Nominal frequency, natural or resonant frequency | Hz | Distinguish drive frequency, mechanical resonance, and effective output band. |
| Vibration acceleration | m/s², g | Specify peak, peak-to-peak, or RMS; record direction and load. |
| Displacement and contact force | µm, mm, N | Specify contact structure and measurement object. |
| Frequency response and bandwidth | Hz, amplitude–phase curves | Indicate excitation and output quantity, mounting, and load. |
| Start and stop time | ms | Require a specified mechanical-response threshold; do not substitute digital command time. |
| Voltage, current, and power consumption | V, A, W | Specify electrical waveform, load, duty cycle, and thermal state. |
| Mass and dimensions | g, mm | Distinguish bare device, contact head, driver, and worn assembly. |
| Contact state and mechanical crosstalk | N, mm, transfer ratio | Depend on wearing and multi-channel structure. |
| Output repeatability and drift | %, time | Concern temperature, aging, and fixation state. |
| Subjective detection and identification | threshold, accuracy | Require specified site, population, task, and psychophysical method. |

Source: (Precision Microdrives, 2024, C10-100; Interleaving Study, 2022, Front. Virtual Real.; ISO, 2001/2021, ISO 13091).

### Device Example: Precision Microdrives C10-100

The following table comes from C10-100 data sheet R006-PROD (2024), page 3. Its test mass and rated conditions are manufacturer characterization conditions, not recommendations for human stimulation.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Housing diameter | 10 ± 0.1 mm | C10-100 | Manufacturer nominal | (Precision Microdrives, 2024, C10-100) |
| Body thickness | 3.7 ± 0.15 mm | excluding leads etc. | Manufacturer nominal | Ibid. |
| Single-unit mass | 2 g | bare device | Manufacturer nominal | Ibid. |
| Rated vibration frequency | 175 Hz | same model | Manufacturer nominal | Ibid. |
| Resonant frequency | 174 ± 8 Hz | same model | Manufacturer nominal | Ibid. |
| Rated inertial test load | 100 g (mass) | standard test mass | Manufacturer test condition | Ibid. |
| Minimum vibration amplitude | 1 g (peak-to-peak acceleration) | rated voltage, specified inertial load | Manufacturer spec lower bound | Ibid. |

The 100 g load mass must not be interpreted as acceleration, nor must 1 g peak-to-peak be written as 1 g RMS. The manufacturer also lists typical normalized amplitude on the data sheet front page; to avoid mixing different descriptive conventions, the value used here is the explicitly labeled minimum peak-to-peak and its test condition from page 3.

### Driver Example: TI DRV2605

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Supported types | ERM, LRA | DRV2605 (not DRV2605L) | Manufacturer function | (TI, accessed 2026, DRV2605) |
| Supply range | 2.5–5.5 V | official product page | Manufacturer nominal | Ibid. |
| Startup time | 0.7 ms | product page parameter, not mechanical build-up test | Manufacturer nominal | Ibid. |
| Control interface | analog, I²C, PWM; supports hardware trigger | official function description | Manufacturer function | Ibid. |
| Dynamic control | automatic overdrive, braking; LRA resonance tracking | official function description | Manufacturer function | Ibid. |

Chip startup time cannot be treated as end-to-end latency of vibration feedback. These electrical specifications also do not mean any LRA paired with this chip will achieve a specified haptic performance; specific matching should follow the corresponding device documentation.

### Bandwidth Examples of Different Commercial Actuators

A 2022 psychophysical study of interleaved narrowband tactile stimuli compared commercial devices in its Table 1. For example, C2 had an operating frequency range of 200–300 Hz, C2-HDLF 50–160 Hz, and the L5 voice-coil actuator 35–1000 Hz. These are the devices' operating ranges listed in the paper, not independent bandwidth measurements under unified load and unified amplitude criteria, and cannot be used to directly rank vibration intensity or energy efficiency (Interleaving Study, 2022, Front. Virtual Real.).

## Interfaces and Conditions of Use

- Electrical interface: actuator type, drive method, and supply conditions must be matched by model; avoid applying ERM DC-motor control directly to resonant or piezoelectric devices.
- Human mechanical interface: record contact location, contact head, fixation method, direction, and wearing load. Arrays must preserve each channel's corresponding location and mechanical crosstalk information.
- Output measurement: specify the direction, bandwidth, and measurement point of accelerometer, displacement, or force measurement; the sensor's own mass can change the mechanical condition of a small actuator.
- Feedback interface: distinguish decoding state, drive command, and real vibration event; use physical output detection to establish a common time base when necessary.
- Joint EEG recording: mechanical vibration, drive current, and the user's response can produce non-neural interference or genuine sensory-related brain activity, which must be separated by appropriate controls.
- Conditions of use: record device model, operating mode, fixation structure, calibration state, and discomfort events. The product spec of a single device cannot replace safety evaluation of the complete human-contact apparatus.

Source: (Chatterjee et al., 2007, J. Neuroeng. Rehabil.; TI, accessed 2026, DRV2605; Precision Microdrives, 2024, C10-100; Yao et al., 2013, IEEE EMBC).

## Relationship to Brain–Computer Interfaces

### Tactile Feedback and Tactile Input

| Function | Role of mechanical output | Quantities to distinguish in evaluation |
| --- | --- | --- |
| Motor-imagery feedback | Map decoding result to vibration event. | Decoding, actual vibration, perception, and subsequent task performance. |
| Sensory cue or guidance | Provide spatial or temporal cue before or during task. | Cue effect versus brain-controlled feedback effect. |
| Robot state feedback | Map contact, grasp, or motion state to touch. | Sensing accuracy, encoding, and sensory identification. |
| Tactile-evoked interface | Provide external stimulus that produces sensory-related brain response. | Actual stimulus timing and target-related neural response. |

Source: (Chatterjee et al., 2007, J. Neuroeng. Rehabil.; Hehenberger et al., 2021, Front. Hum. Neurosci.; Yao et al., 2013, IEEE EMBC).

Tactile feedback may reduce reliance on visual feedback, but users still need sufficiently usable sensory pathways and learning ability. Vibration may also change sensorimotor rhythms themselves; therefore, for the same BCI decoder, data distributions before and after adding feedback need not be identical. Closed-loop improvement cannot be attributed solely to the actuator's frequency, amplitude, or material.

## Performance Validation and Research Evidence

### Vibration-Only Feedback Motor-Imagery BCI

Chatterjee et al. (2007) used a vibrating voice-coil device placed on the upper arm to convert a one-dimensional control state into vibration feedback. After combined visual and vibration training, the study recorded target-task performance under vibration-only feedback.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Participants | 6 people | µ-rhythm motor-imagery BCI | Research sample | (Chatterjee et al., 2007, J. Neuroeng. Rehabil.) |
| Mean target-task accuracy | 56% | vibration-only feedback | Human study result | Ibid. |
| Highest accuracy | 72% | same study | individual best result | Ibid. |
| Random baseline | 15% | task as defined in paper | research baseline | Ibid. |

The study found vibration on the upper arm on the same or opposite side as the imagined movement could affect task performance; training may reduce this bias. The result supports that the tactile channel can carry closed-loop feedback, but it is not an effect under untrained conditions, nor a clinical proof for all actuators or feedback-encoding schemes.

### Sensory Stimulation in Motor Imagery and Negative Results

Yao et al. (2013) compared motor-imagery tasks with and without mechanical vibrotactile stimulation in 10 healthy participants. Some participants with initially weak control performed better with stimulation, but the abstract also reported that stimulation-induced rhythm changes could make training and test conditions inconsistent, reducing offline performance. Therefore, enhancement of sensorimotor rhythms cannot automatically be equated with stable decoding improvement.

Hehenberger et al. (2021) added vibration guidance to a visually guided center-out motor-imagery task. For low-frequency EEG decoding of rightward and forward imagined directions, group-level peak accuracy was 70% with vibration guidance and 67% without, not significantly different; for discriminating motor imagery from rest, some spectral-feature comparisons favored vibration guidance. This suggests direction information and movement-state information should be evaluated separately.

The above two studies use only conclusions explicitly supported by their abstracts; full trial-by-trial data or actuator calibration records were not obtained, and no mechanical dose or hardware error is added.

### Validation Hierarchy

| Validation level | Object | Cannot directly substitute for |
| --- | --- | --- |
| Electrical bench | input, drive state, power consumption | real mechanical output. |
| Mechanical bench | acceleration, frequency response, start/stop, thermal, repeatability | response at human contact. |
| Human psychophysics | detection, identification, comfort, tolerance | neural decoding and clinical benefit. |
| Online BCI | control and feedback task performance | single-actuator performance and long-term safety. |

Source: (Precision Microdrives, 2024, C10-100; ISO, 2001/2021, ISO 13091; Chatterjee et al., 2007, J. Neuroeng. Rehabil.).

## Safety, Reliability, and Limitations of Use

Risks of vibrotactile actuators vary with location, contact, time, and mechanical load. Potential problems include local discomfort, contact pressure and skin injury, sensory overload, heating, fixation failure, moving mass striking mechanical limits, and unintended sustained output. Users with reduced sensation may not reliably report discomfort; evaluation must be based on the complete device and population, not on healthy-human sensory thresholds as safety limits.

Sustained vibration can change motor performance or sensory-related neural activity. Joint recording must distinguish mechanical and electromagnetic artifacts, non-target sensory input, and genuine task-related responses. Device housing acceleration, manufacturer rated voltage, psychophysical thresholds, and human tolerance limits are not the same quantity. The public scopes of ISO 13091-1 and ISO 13091-2 respectively address measurement of fingertip thresholds and their analysis and interpretation; they do not constitute a general human-exposure safety standard for wearable vibration feedback (ISO, 2001/2021, ISO 13091).

This node did not obtain a complete risk analysis, long-term fatigue testing, or medical-device certification report for any specific wearing system, and does not provide individualized vibration stimulation dosage or self-directed rehabilitation training plans. Single- or short-term task results in BCI research cannot prove long-term efficacy.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Chatterjee et al., 2007, J. Neuroeng. Rehabil.) | Aniruddha Chatterjee et al. A brain-computer interface with vibrotactile biofeedback for haptic information | Journal of NeuroEngineering and Rehabilitation 4, 40 | [DOI](https://doi.org/10.1186/1743-0003-4-40) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2104531/) | Original human study; body text | Voice-coil feedback, sample, task results, and location bias. |
| (TI, accessed 2026, DRV2605) | Texas Instruments. DRV2605 Haptic driver for ERM/LRA with waveform library & auto-resonance tracking | Official product page, accessed 2026-12-08 | [official site](https://www.ti.com/product/DRV2605) | Manufacturer material | Driver structure, functions, and chip specs, not human or mechanical system measurement. |
| (Precision Microdrives, 2024, C10-100) | Precision Microdrives. Product Data Sheet C10-100, 10mm Linear Resonant Actuator | R006-PROD, 2024, page 3; related material on pages 1 and 6 | [data sheet](https://www.precisionmicrodrives.com/datasheets/C10-100%20-%20datasheet-006.pdf) | Manufacturer data sheet; spec-page image verification | Structure, frequency, load, and peak-to-peak; not human output. |
| (Interleaving Study, 2022, Front. Virtual Real.) | Psychophysical Studies of Interleaving Narrowband Tactile Stimuli to Achieve Broadband Perceptual Effects | Frontiers in Virtual Reality, 2022, Table 1 | [DOI](https://doi.org/10.3389/frvir.2022.894575) | Psychophysical study; body-text search snippet | Actuator categories and commercial device bands; author list and all experimental conditions not fully verified here, distinguished by short title. |
| (Yao et al., 2013, IEEE EMBC) | Lin Yao et al. Mechanical vibrotactile stimulation effect in motor imagery based brain-computer interface | IEEE EMBC 2013, 2772–2775 | [DOI](https://doi.org/10.1109/EMBC.2013.6610115) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/24110302/) | Original human study; abstract | Sample, partial improvement, and train–test inconsistency limitation. |
| (Hehenberger et al., 2021, Front. Hum. Neurosci.) | Lea Hehenberger et al. Directional Decoding From EEG in a Center-Out [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] Task With Visual and Vibrotactile Guidance | Frontiers in Human Neuroscience 15, 687252 | [DOI](https://doi.org/10.3389/fnhum.2021.687252) | Original human study; abstract | No significant group difference in direction decoding and movement-state features. |
| (ISO, 2001/2021, ISO 13091) | ISO 13091-1:2001 Mechanical vibration — Vibrotactile perception thresholds for the assessment of nerve dysfunction — Part 1: Methods of measurement at the fingertips；ISO 13091-2:2021 Part 2: Analysis and interpretation of measurements at the fingertips | ISO, public catalog, accessed 2026-12-08 | [Part 1](https://www.iso.org/standard/32509.html) · [Part 2](https://www.iso.org/standard/76366.html) | Standard public scope | Fingertip threshold measurement and interpretation; full text not obtained. |
