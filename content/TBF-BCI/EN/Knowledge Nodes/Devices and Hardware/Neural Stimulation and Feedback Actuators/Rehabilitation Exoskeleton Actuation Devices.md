---
publish: true
type: hardware
title: Rehabilitation Exoskeleton Actuation Devices
description: Wearable mechanical actuation hardware for motor rehabilitation, covering rigid and soft exoskeletons, human mechanical interfaces, assistive control, multi-layer performance validation, and closed-loop BCI applications.
aliases:
- Rehabilitation exoskeleton
- Robotic rehabilitation exoskeleton
- Wearable rehabilitation robot
- 康复机器人外骨骼
review_status: needs_review
agent: GPT-6.2
---

# Rehabilitation Exoskeleton Actuation Devices

> **One-sentence introduction:** Rehabilitation exoskeleton actuation devices are wearable hardware that form a mechanical coupling with human limbs and provide movement assistance, constraint, or resistance through active actuation or passive mechanical elements; in BCI they can carry out movement intention and provide sensory feedback functions (Cha et al., 2025, Ann. Rehabil. Med.; Frolov et al., 2017, Front. Neurosci.).

## Quick Understanding

Exoskeletons transmit mechanical output to limbs through brackets, straps, fabric, or other human interfaces. Active devices use power sources such as motors and pneumatic actuators to generate mechanical action; passive devices rely on elasticity, damping, or other mechanical mechanisms and do not necessarily have active output capability. Rehabilitation training focuses on patient participation, movement quality, and post-training functional change, while daily assistance mainly focuses on functional compensation while worn. The same hardware can take on different tasks, but applicable populations and validation goals cannot substitute for each other.

BCI can convert motor-imagery-related EEG activity into exoskeleton action requests. The device's actual movement can in turn form feedback through proprioception, skin touch, and vision. This closed loop differs from rehabilitation devices that simply move according to a preset program; whether lasting functional improvement occurs still requires independent clinical evaluation (Frolov et al., 2017, Front. Neurosci.; Ramos-Murguialday et al., 2013, Ann. Neurol.).

## Device Definition and Function

This node takes the overall mechanical actuation device of rehabilitation exoskeletons as its object, covering representative designs of upper limb, hand, and lower limb, and focuses on describing how power output acts on the human body through wearable structures. It does not expand on complete BCI decoding algorithms, individual rehabilitation prescriptions, or the full software architecture of named products.

| Object | Function and boundary |
| --- | --- |
| Motors, cylinders, and other power sources | Convert input energy into mechanical action; subcomponents of the actuation device. |
| Robotic joint actuator | Provides output at one joint; cannot represent the whole exoskeleton's human interface or multi-joint coordination. |
| Rigid exoskeleton | Forms an external mechanical skeleton through rigid links, joints, and fixation structures. |
| Soft exosuit | Mainly uses fabric anchors, cables, or soft actuation elements to transmit mechanical action. |
| Passive exoskeleton | Uses springs, dampers, or constraints to provide assistance or resistance; not necessarily able to actively input mechanical energy. |
| End-effector rehabilitation robot | Mainly applies force or guides movement at the limb endpoint, usually without a wearable structure corresponding to multiple human joints. |
| Functional electrical stimulation (FES) | Stimulates neuromuscular tissue through electrodes to produce the body's own contraction, distinct from external mechanical actuation. |
| External support, weight relief, and walking aids | Provide balance, load bearing, or weight reduction; can be combined with exoskeletons but are not inherent components of all exoskeletons. |
| Complete rehabilitation robot system | Includes modules for actuation, sensing, control, power, safety, and therapist interaction. |

Source: (Cha et al., 2025, Ann. Rehabil. Med.; Shahid et al., 2018, Biomimetics; Awad et al., 2017, Sci. Transl. Med.).

Soft and rigid are the main mechanical configurations, not mutually exclusive exhaustive design categories. For example, rigid fixation parts can combine with flexible transmission, and soft exoskeletons may also have rigid power modules. Wearable does not necessarily mean the entire power system is carried on the body.

## Physical Structures and Operating Principles

### Functional Chain and Composition of the Actuation Device

The transmission process from power source to human movement generally includes: energy input, actuator output, transmission, exoskeleton load-bearing structure, human interface, and limb dynamic response. The controller can change power output according to motion, force, or task state; this controller is not equivalent to a BCI decoder.

| Component | Responsibility and constraints |
| --- | --- |
| Power module | Electric or fluid drive produces mechanical output; constrained by power supply, heat dissipation, or air source capability. |
| Transmission structure | Gears, links, lead screws, cables, elastic elements, etc. transmit or transform power. |
| Rigid links and joints | Provide movement guidance and load paths; geometry must fit the human body. |
| Fabric anchors and flexible load-bearing structures | Distribute pulling force to limbs; deformation, slippage, and contact state affect transmission. |
| Human fixation and fitting components | Supports, straps, footplates, sleeves, and adjustment mechanisms form mechanical coupling. |
| State sensing | Encoders, inertial measurement, load and plantar contact sensing, etc. selected by design. |
| Control and drive module | Manages motion targets, actuator state, assist modes, and protection logic. |
| Stops, limits, and external support | Restrict movement or maintain specified safe states according to risk and device design. |

Source: (Shahid et al., 2018, Biomimetics; Awad et al., 2017, Sci. Transl. Med.; Cha et al., 2025, Ann. Rehabil. Med.). A specific device need not integrate all sensors, supports, or protection components.

### Actuation Structures for Different Body Parts

| Body part | Main mechanical action | Specific interface issues |
| --- | --- | --- |
| Shoulder, elbow, wrist exoskeletons | Support limb weight, assist joint movement, or provide resistance. | Shoulder movement center changes with posture; forearm rotation and wrist movement need adaptation. |
| Hand exoskeletons | Assist finger flexion/extension, grasp, or release. | Finger length differences, multi-joint coupling, thumb opposition, and space for held objects. |
| Hip and knee exoskeletons | Assist standing and gait-related flexion/extension. | Pelvic fixation, weight bearing, foot–ground contact, and balance. |
| Ankle–foot exoskeletons or soft assist devices | Assist ankle-related movement and gait tasks. | Foot fixation, footwear, lever arms, ground contact, and gait timing. |
| Multi-joint lower-limb exoskeletons | Coordinate multiple joints and bilateral limbs. | Multi-joint coordination, support conditions, fall risk, and power-loss behavior. |

Source: (Cha et al., 2025, Ann. Rehabil. Med.; Shahid et al., 2018, Biomimetics; Awad et al., 2017, Sci. Transl. Med.). Number of controlled degrees of freedom, number of movable joints, number of actively driven axes, and number of independent power sources are different metrics. A hand device covering multiple fingers may still use coupled actuation rather than independent control of each finger.

### Actuation and Transmission Types

| Type | Working characteristics | Main engineering constraints |
| --- | --- | --- |
| Motors with local joint transmission | Produce output near the joint through rotary or linear transmission. | Mass distribution, backdrivability, friction, heating, transmission stiffness. |
| Remote motors with cable transmission | Transmit power to limbs through cables or Bowden cables. | Cable tension, sheath friction, slack, path deformation, and anchor slippage. |
| Pneumatic soft actuators | Pressure deforms a flexible structure creating traction or bending action. | Pressure supply, air paths, material deformation, hysteresis, and response speed. |
| Elastic assist structures | Store and release mechanical energy through elastic deformation, or adjust compliance with active actuation. | Energy storage/release, load conditions, range of motion, and stiffness variation. |

Source: (Shahid et al., 2018, Biomimetics, actuation mechanisms section; Frolov et al., 2017, Front. Neurosci.; Awad et al., 2017, Sci. Transl. Med.). For motor-side transmission ratio, reflected inertia, and joint torque control, see the established topic "robotic joint actuators"; only problems specific to human wearing and overall actuation are expanded here.

### Human Mechanical Coupling and Torque Transmission

For an external force application point and a human joint center, in a specified coordinate and approximate rigid-body model, mechanical torque satisfies:

$$
\boldsymbol{\tau}=\mathbf r\times\mathbf F
$$

$\mathbf r$ is the position vector from joint center to force application point (m), $\mathbf F$ is external mechanical force (N), and $\boldsymbol{\tau}$ is its torque (N·m). A real exoskeleton may apply force through multiple contact points and the joint center changes with posture, so motor shaft torque cannot be interpreted directly as net human joint torque.

For a cable-driven device, under an ideal single pulling path with a known effective moment arm, its torque about a specified rotation axis can be expressed as $\tau=F_c r_\perp$, where $F_c$ is the pulling force transmitted to the human side and $r_\perp$ is the corresponding effective moment arm. This relationship is a mechanical definition, ignoring other contact forces, fabric deformation, and friction. Remote actuator output pulling force is not necessarily equal to the actual pulling force at the human interface.

When a rigid exoskeleton uses mechanical axes to guide limb movement, mismatch between mechanical and human joint motion can produce additional load. Soft devices do not necessarily use explicit mechanical joint axes but still need body anchors to establish action–reaction force paths, so contact pressure, soft tissue deformation, slippage, and transmission efficiency issues also exist (Shahid et al., 2018, Biomimetics; Cha et al., 2025, Ann. Rehabil. Med.; Awad et al., 2017, Sci. Transl. Med.).

### Output Power, Mechanical Work, and Human Burden

For an ideal rotary joint, under a consistent sign convention:

$$
P_j=\tau_j\dot\theta_j,\qquad W_j=\int_{t_1}^{t_2}P_j(t)\,dt
$$

$P_j$ is mechanical power (W), $\tau_j$ is corresponding joint torque (N·m), $\dot\theta_j$ is angular velocity (rad/s), and $W_j$ is mechanical work over the time interval (J). The specific meaning of positive and negative mechanical work depends on coordinate and target conventions. Multi-joint systems need analysis by axis and measurement point.

Device battery power consumption, motor mechanical output, human joint mechanical work, work produced by muscle itself, and human metabolic consumption are quantities at different levels. Even if an exoskeleton provides positive mechanical work at a joint, the human body may produce different metabolic outcomes by changing other joints' movement, stabilization strategies, or muscle activity. The Awad et al. (2017) soft exoskeleton human study therefore reported kinematics, propulsive force, and walking energy cost together, not just device output.

### Sensing, State Recognition, and Actuation Control

| Sensing or control level | Role |
| --- | --- |
| Joint encoder | Obtains mechanical joint position and motion state. |
| IMU and other motion sensors | Measure inertial-related quantities of device or human segments; specific posture obtained by estimation methods. |
| Load, tension, or contact sensing | Supports mechanical interaction and load state estimation; measurement location must be distinguished. |
| Foot–ground contact or gait state recognition | Identifies gait-related events, providing conditions for lower-limb assist timing. |
| Position, velocity, and force control | Regulates low-level output of the actuation device; does not directly define clinical goals of training. |
| Assist-as-needed | Adjusts assistance level according to task or participant state; an interaction strategy, not a fixed hardware structure. |
| BCI intention request | Provides high-level task or action control information; must be distinguished from device safety state and actual motion feedback. |

Source: (Cha et al., 2025, Ann. Rehabil. Med.; Shahid et al., 2018, Biomimetics; Frolov et al., 2017, Front. Neurosci.).

Goals such as assisted movement, passive training, active assistance, resistance training, and functional compensation may require different control modes. A device's mechanical compliance, apparent compliance formed by control, and post-power-loss state may also differ. Algorithm-output target trajectories cannot replace actual human movement measurement.

## Key Technical Specifications and Performance

### Overall Actuation and Human Interface Metrics

| Parameter or metric | Unit / expression | Verification conditions and meaning |
| --- | --- | --- |
| Active axes and passive degrees of freedom | count, joint name | Indicate which axes are actuator-driven and which are only for adaptation. |
| Range of motion | °, rad | Distinguish mechanical range, control range, and clinically allowed range. |
| Continuous and peak joint torque | N·m | State speed, thermal state, duty cycle, and measurement point. |
| Tension, endpoint force, and contact load | N | Distinguish actuator side, transmission end, and human interface measurement. |
| Output power and mechanical work | W, J | Preserve movement direction, measurement location, and integration interval. |
| Motion tracking and assist timing error | °, ms, etc. | Distinguish task command, device motion, and human motion. |
| Human fit range | cm, kg, etc. | Include segment dimensions, body weight, fixation, and support conditions. |
| Contact pressure, shear, and relative slip | Pa, N, mm | Related to contact location, wearing state, and movement. |
| Device mass and mass distribution | kg | Distinguish worn mass, external power system, and total system mass. |
| Power supply and battery life | Wh, h | State movement task, load, and assist state. |
| Mechanical compliance, backdrivability, and failure state | stiffness, torque, state | Specify power on/off, load, and braking conditions. |
| Functional assessment | speed, walking distance, scales, etc. | Distinguish immediate worn assistance, post-training unassisted performance, and long-term follow-up. |

Source: (Cha et al., 2025, Ann. Rehabil. Med.; Awad et al., 2017, Sci. Transl. Med.; Awad et al., 2020, IEEE Open J. Eng. Med. Biol.; IEC, 2019+AMD1:2024, IEC 80601-2-78).

### Rigid Commercial Example: EksoNR

FDA's US 510(k) database records EksoNR (K200574) from Ekso Bionics. The 2020 submission summary describes the device as a powered orthosis with a metal support structure, coupled to the human body through body fixation straps and foot structures, with battery-powered motors driving hip and knee joints. An integrated trunk module houses control and power, with an additional handheld user interface and companion walking-support requirements.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Main actuation sites | hip, knee | EksoNR, device corresponding to K200574 | Submission structure description | (FDA, 2020, K200574) |
| Power type | battery-powered motor | Same submitted device | Submission structure description | Ibid. |
| Load-bearing and fixation structure | metal orthotic frame, body straps | Same submitted device | Submission structure description | Ibid. |
| US regulatory record | 510(k) substantial equivalence decision | 2020-06-19, product code PHL | Regulatory record | Ibid. |

The above records are not complete specifications for all subsequent EksoNR models and software revisions, nor do they provide independent per-axis torque, total device weight, or battery-life validation. This article did not obtain complete formal data for these metrics and does not fabricate them. Historical submission applicable conditions follow the corresponding regulatory documents, and this does not claim that all regions and all patient populations are currently eligible.

### Research Example: Portable Soft Lower-Limb Exoskeleton

Awad et al. (2020) evaluated the immediate walking assistance effect of a portable soft exoskeleton prototype in people after stroke; the study abstract distinguished no-device, worn but unpowered, and active-assist conditions.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Device mass | less than 5 kg | Portable soft exoskeleton prototype; abstract did not detail mass distribution | Research-reported value | (Awad et al., 2020, IEEE Open J. Eng. Med. Biol.) |
| Assist site | affected-side ankle | Assistance for plantarflexion and dorsiflexion-related tasks | Research configuration | Ibid. |
| 10-meter walk test speed change | median 0.14 ± 0.06 m/s | Active assist vs no-exoskeleton baseline; expressed per abstract statistics | Human study result | Ibid. |
| 6-minute walk distance change | 32 ± 8 m | Active assist vs no-exoskeleton baseline; expressed per abstract statistics | Human study result | Ibid. |

The abstract states the unpowered worn condition did not significantly change the reported walking metrics. Speed and distance results are immediate device assistance effects for specific participants, not actuator rated performance or proof of motor recovery after training without the device. This article did not review full-text samples, error-term definitions, and all individual results item by item, retains the abstract's original statistical framing, and does not label ± values itself as standard deviation or confidence interval.

### Research Example: Pneumatic Hand Exoskeleton

The BCI rehabilitation study of Frolov et al. (2017) used a movable polymer framework covering the hand and fingers and pneumatic actuators for finger extension. EEG classification results could change mechanical feedback online; the original paper body reported a classification update interval of 100 ms and about 5 s to fully open the fingers under maximum recognition conditions.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Mechanical structure | polymer movable framework, pneumatic actuators | Frolov et al. research device | Research configuration | (Frolov et al., 2017, Front. Neurosci.) |
| EEG classification update time | 100 ms | Classification based on most recent 1 s of signal | Research system configuration | Ibid. |
| Time to fully open fingers | 5 s | Under maximum recognition count condition stated in paper | Research system operation description | Ibid. |

100 ms is not the pneumatic actuator's mechanical response time, nor the end-to-end action latency of the whole BCI. 5 s is not an unloaded actuator speed detached from the control strategy, and cannot be used to infer maximum output force, air pressure, or hand joint torque.

## Interfaces and Conditions of Use

- **Human mechanical interface:** Assess according to device-applicable body segments, dimensions, joint state, and fixation requirements; consider differences between anatomical and device motion, contact load, and soft tissue deformation.
- **Power and supply interface:** Record power source, worn mass, external power supply, and battery state. Whether power loss causes locking, free movement, or other behavior depends on specific design.
- **State sensing interface:** Clarify physical meaning of encoder reference coordinates, force sensor location, foot–ground contact, and motion state; sensor output is not an automatically validated human joint quantity.
- **Upper-level control interface:** Clarify intention categories, action requests, device-allowed states, and actual motion feedback; BCI signals must not directly control the power stage without safety constraints.
- **Assistive support and environmental interface:** Whether walkers, protective harnesses, weight-relief systems, therapists, and use environment are necessary should be checked per device applicable conditions; do not assume all exoskeletons can stand or walk independently.
- **Synchronization and combined recording:** Preserve EEG timing, classification output, action commands, actual displacement, force or pressure, and fault events; electric drive and human movement may change EEG recording quality.
- **Maintenance and hygiene:** Wear of straps, fabric, cables, contact pads, and transmission components affects human coupling; specific disinfection, calibration, and repair conditions follow device instructions.

Source: (Cha et al., 2025, Ann. Rehabil. Med.; Frolov et al., 2017, Front. Neurosci.; IEC, 2019+AMD1:2024, IEC 80601-2-78; FDA, 2020, K200574). This article does not provide individualized prescriptions for wearing, loading, joint range, training intensity, or fault handling.

## Relationship to Brain–Computer Interfaces

### Movement Intention Execution and Sensory Closed Loop

Motor-imagery or movement-attempt BCI can convert recognized brain state into action requests, which are then implemented as mechanical assistance by a constrained device controller. Human perception of movement, touch, and proprioception brought by the exoskeleton can form online feedback with intention signals. Research-oriented motor function recovery pathways emphasize the association between intention and feedback, but successful mechanical movement does not equal correct brain signal decoding or that neuroplastic changes have occurred.

The following evaluation chain can be distinguished:

| Link | Independent evaluation question |
| --- | --- |
| Neural recording | Is brain activity measurement reliable and affected by eye movement, EMG, and motion artifacts? |
| Intention recognition | Decoding accuracy, missed detections, false triggers, and latency. |
| Execution control | Whether action requests are accepted and constrained, and whether the device reaches actual motion targets. |
| Human interaction | Real limb movement, participation level, force, and sensory feedback. |
| Clinical outcome | Post-training functional change, retention, and transfer to daily activities. |

Source: (Frolov et al., 2017, Front. Neurosci.; Ramos-Murguialday et al., 2013, Ann. Neurol.). EEG recognition frequency, robot low-level refresh rate, and closed-loop human feedback latency cannot substitute for each other.

### Motor Function Compensation and Recovery

Functional compensation refers to improved task performance during device use; functional recovery requires evaluating change in the body's own ability after training, usually measured under specified unassisted or standardized conditions. Immediate increases in walking speed, finger opening, or reduced movement burden are valuable assistance evidence but insufficient to prove post-training neural functional recovery.

Non-BCI exoskeleton studies can provide important evidence for mechanical action and human interfaces but cannot automatically support brain-controlled approaches being superior to other control approaches. BCI studies must distinguish the brain-state dependence of feedback from the effect of exoskeleton movement itself.

## Performance Validation and Research Evidence

### Mechanical and Human Interaction Validation

| Evidence level | Claims it can support | Insufficient to prove alone |
| --- | --- | --- |
| Single-actuator bench test | Output force, torque, tracking, and thermal characteristics | Wearing safety and actual human force. |
| Whole-device mechanical test | Range of motion, load, structure, and control performance | Clinical training effect. |
| Healthy-human wearing study | Usability in specific human sizes and tasks | Safety or efficacy in neurologically impaired populations. |
| Patient immediate-assistance study | Change in movement performance under worn conditions | Lasting recovery after assistance stops. |
| Controlled rehabilitation trial | Functional change in specific populations and training regimens | Full contribution of the independent actuator to the outcome. |

Source: (Cha et al., 2025, Ann. Rehabil. Med.; IEC, 2019+AMD1:2024, IEC 80601-2-78; Awad et al., 2017, Sci. Transl. Med.; Frolov et al., 2017, Front. Neurosci.).

### Immediate Biomechanical Results of Soft Exoskeleton

Awad et al. (2017) studied a soft assist device in people in the recovery phase after chronic stroke, using fabric anchors and cables to transmit power, evaluating immediate effects in treadmill and overground walking.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Affected-side ankle swing-phase dorsiflexion change | increase 5.33 ± 0.91° | Controlled treadmill biomechanical evaluation stated in abstract | Human study measurement | (Awad et al., 2017, Sci. Transl. Med.) |
| Affected-side forward propulsive force | increase 11 ± 3% | Same controlled evaluation | Human study result | Ibid. |
| Bilateral forward propulsion asymmetry | decrease 20 ± 4% | Same study | Human study calculated result | Ibid. |
| Walking energy cost | decrease 10 ± 3% | Same study | Human study result | Ibid. |

Results support that fabric and cable transmitted mechanical assistance can produce immediate kinematic and energy-related effects in specific stroke populations. The study did not require BCI control as a necessary condition, nor do the above data prove lasting neural recovery. This article is based on the abstract and does not merge this study with the 2020 portable prototype specifications.

### BCI Hand Exoskeleton Multicenter Randomized Controlled Study

Frolov et al. (2017) enrolled 74 stroke patients, comparing motor-imagery EEG-related hand exoskeleton feedback with brain-independent mechanical movement.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Study sample | 74 people | BCI group 55, control group 19 | Research sample | (Frolov et al., 2017, Front. Neurosci.) |
| ARAT grasp subscore | 0 \[0;14] to 3 \[0;15] points | BCI group, original median and interquartile range | Within-group change, p less than 0.01 | Ibid. |
| ARAT pinch subscore | 0 \[0;7] to 1 \[0;12] points | BCI group, same as above | Within-group change, p less than 0.01 | Ibid. |

Both groups showed improved upper-limb clinical assessment; the abstract noted grasp and pinch subscores had significant within-group improvement only in the BCI group. Significance in only one group does not equal a significant difference in amount of change between the two groups. This evidence involves brain-controlled feedback, pneumatic exoskeleton, and overall training, not an independent controlled test of pneumatic actuator output performance.

### Randomized Sham-Controlled Study of Brain-Controlled Orthosis

Ramos-Murguialday et al. (2013) enrolled 32 chronic stroke patients with severe hand motor impairment, 16 each in experimental and control groups. The experimental group used sensorimotor rhythm changes to drive online movement of a hand and upper-arm orthosis, while the control group's orthosis movements occurred randomly; both groups later received the same behavioral physical therapy. The study reported a group-by-time interaction for combined upper-limb Fugl-Meyer motor score and an improvement difference of 3.41 ± 0.563 points (p = 0.018) for the experimental group versus control.

This is a proof of concept of brain-state-related mechanical feedback combined with physical therapy, not an efficacy estimate for all exoskeletons or all stroke rehabilitation regimens. This article verified the abstract and did not obtain complete long-term follow-up and hardware mechanical test data (Ramos-Murguialday et al., 2013, Ann. Neurol.).

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and evaluation boundary |
| --- | --- |
| Joint motion mismatch | Differences between device and human movement geometry may produce non-target loads. |
| Contact pressure and skin injury | Fixation parts, weight bearing, slippage, and repeated use can change local tissue burden. |
| Out-of-range motion and unintended mechanical output | May relate to anomalies in sensing, control, actuator, or human state. |
| Falls and loss of support | Active assistance of lower-limb devices does not automatically guarantee balance; support and use scenarios must be checked. |
| Power loss and communication interruption | Sudden loss of assistance or abnormal locking can both create risk and need verification under actual load scenarios. |
| Thermal, electrical, and mechanical life | Power modules and human contact parts need evaluation per device operating conditions. |
| Misrecognition and closed-loop timing | BCI erroneous requests, latency, and motion artifacts may affect task execution. |
| Clinical applicability | Degree of neural injury, muscle strength, range of motion, and other individual conditions can change device suitability. |
| Evidence generalization limits | Bench performance, immediate assistance, and post-training functional change belong to different validation levels. |

Source: (IEC, 2019+AMD1:2024, IEC 80601-2-78; Cha et al., 2025, Ann. Rehabil. Med.; Frolov et al., 2017, Front. Neurosci.).

IEC 80601-2-78:2019 and its 2024 amendment concern basic safety and essential performance of medical robots that interact physically with patients with motor dysfunction. Standard applicability depends on manufacturer intended use, and conformity of one actuator cannot replace whole-system safety evaluation. When the ISO catalog was checked in 2026, Edition 2 was still at International Draft Standard stage and could not serve as a formally published replacement version. This article verified only public IEC and ISO standard descriptions and did not obtain the standard full text or specific model compliance test reports.

FDA K200574 is a US substantial equivalence record for a specific historical version, not permission for a BCI combined system, nor equivalent to permission in other countries, all current indications, or suitability for every patient. This article does not provide individualized training or advice on self-using medical exoskeletons.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cha et al., 2025, Ann. Rehabil. Med.) | Jun Min Cha, Juntaek Hong, Jehyun Yoo, Dong-Wook Rha. Wearable Robots for Rehabilitation and Assistance of Gait: A Narrative Review | Annals of Rehabilitation Medicine 49(4), 187–195 | [DOI](https://doi.org/10.5535/arm.250093) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12411867/) | Narrative review; abstract and body snippets | Rigid and soft devices, rehabilitation and assistance uses, translation limits; not systematic efficacy evaluation. |
| (Shahid et al., 2018, Biomimetics) | Talha Shahid, Darwin Gouwanda, Surya G. Nurzaman, Alpha A. Gopalai. Moving toward Soft Robotics: A Decade Review of the Design of Hand Exoskeletons | Biomimetics 3(3), 17 | [DOI](https://doi.org/10.3390/biomimetics3030017) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6352684/) | Technical review; abstract and actuation section | 45 hand exoskeleton designs, pneumatic and cable transmission; not model specifications. |
| (Awad et al., 2017, Sci. Transl. Med.) | Louis N. Awad et al. A soft robotic exosuit improves walking in patients after stroke | Science Translational Medicine 9(400), eaai9084 | [DOI](https://doi.org/10.1126/scitranslmed.aai9084) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/28747517/) | Original human study; abstract | Mechanical coupling and immediate biomechanical results; does not prove long-term recovery. |
| (Awad et al., 2020, IEEE Open J. Eng. Med. Biol.) | Louis N. Awad, Pawel Kudzia, Dheepak Arumukhom Revi, Terry D. Ellis, Conor J. Walsh. Walking faster and farther with a soft robotic exosuit: Implications for post-stroke gait assistance and rehabilitation | IEEE Open Journal of Engineering in Medicine and Biology 1, 108–115 | [DOI](https://doi.org/10.1109/OJEMB.2020.2984429) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33748765/) | Human prototype study; abstract | Portable prototype mass, speed, distance, statistical details pending full-text review. |
| (Frolov et al., 2017, Front. Neurosci.) | Alexander A. Frolov et al. Post-stroke Rehabilitation Training with a Motor-Imagery-Based [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]]-Controlled Hand Exoskeleton: A Randomized Controlled Multicenter Trial | Frontiers in Neuroscience 11, 400 | [DOI](https://doi.org/10.3389/fnins.2017.00400) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5517482/) | Multicenter randomized controlled human study; abstract and training procedure body | Pneumatic hand exoskeleton, online feedback, clinical subscore results; within-group change does not replace between-group comparison. |
| (Ramos-Murguialday et al., 2013, Ann. Neurol.) | Ander Ramos-Murguialday et al. Brain-machine interface in chronic stroke rehabilitation: A controlled study | Annals of Neurology 74(1), 100–108 | [DOI](https://doi.org/10.1002/ana.23879) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23494615/) | Randomized sham-controlled study; abstract | 32 patients, brain-controlled orthosis plus physical therapy evidence; not device-alone validation. |
| (FDA, 2020, K200574) | U.S. FDA. 510(k) Premarket Notification K200574, EksoNR; Ekso Bionics 510(k) Summary | US regulatory record, 2020-06-19; accessed 2026-12-08 | [Database](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K200574) | Official regulatory record and submission summary search snippet | Historical device identity, structure, and decision; no complete current labeling or safety report. |
| (IEC, 2019+AMD1:2024, IEC 80601-2-78) | IEC. Medical electrical equipment – Part 2-78: Particular requirements for basic safety and essential performance of medical robots for rehabilitation, assessment, compensation or alleviation | 2019+AMD1:2024, consolidated version 1.1; accessed 2026-12-08 | [IEC](https://webstore.iec.ch/en/publication/93014) · [ISO version record](https://www.iso.org/standard/68474.html) · [Edition 2 draft](https://www.iso.org/standard/90453.html) | Standards body public scope and version information | Scope and revision status; full text not obtained, no declaration of passing tests. |
