---
publish: true
type: topic_review
title: "Brain-Controlled Electrical Stimulation, Exoskeletons and Walking Restoration"
description: "Organizes the topic around neural decoding and human motor execution, functional electrical stimulation, brain–spinal cord interfaces, exoskeletons and walking assistance, feedback, and evidence of functional recovery."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Brain-Controlled Electrical Stimulation, Exoskeletons and Walking Restoration

> **Topic introduction:** This topic focuses on how brain–computer interfaces (BCIs) are linked in research to motor-execution methods such as functional electrical stimulation, spinal cord stimulation, and exoskeletons. Two reading lines—restoration of one's own limb function and external motor assistance—distinguish neural-intent estimation, execution commands, body or device movement, assisted functional performance, and independent functional change after rehabilitation.
>
> **Evidence boundary:** This is a deepened structural review draft. Candidate technologies, devices, applications, and study names come from the master blueprint; reviewed Foundation main text and original scientific materials have not yet been obtained. The reading relations below are pending verification and provide no stimulation parameters, treatment prescriptions, human–device operating plans, safety limits, or unverified clinical effects.

## Topic Scope and Reading Objectives

This topic focuses on brain-controlled functional electrical stimulation (FES), brain-triggered spinal cord electrical stimulation, brain-controlled exoskeletons, and standing/walking-related functional studies. The core reading question is how neural information participates in executing human movement or assistive devices, and how studies distinguish actual movement, functional performance with device support, and functional change after training or intervention.

R-24 mainly discusses interaction between external devices and the environment; R-25 focuses on execution technologies directly related to one's own limb movement and wearable motor assistance; R-26 further organizes rehabilitation evidence by clinical population, training design, controls, and follow-up. R-19 explains neural write-in and modulation boundaries; R-27 explains sensory feedback.

This draft provides no electrical-stimulation implementation, electrode placement, device tuning, gait-controller parameters, or personal rehabilitation advice.

## Foundational Knowledge Needed for Understanding

Core candidate dependencies are F/M09 Output Mapping and Assistive Execution, F/M10 Neural Write-In and Feedback Techniques, F/H05 Neural Stimulation and Feedback Actuators, F/Y03 Representative Implementations of Communication, Motor and Closed-Loop Systems, F/A02 Motor and Functional Substitution, and F/A03 Rehabilitation and Functional Recovery.

Supplemental knowledge includes C-027 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Sensorimotor Circuits|Sensorimotor Circuits]] and C-029 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Corticospinal Tract|Corticospinal Tract]] in F/C03; motor intent, attempted movement, sensorimotor integration, and motor learning in F/C04; control and feedback concepts in F/C07; and clinical impairment, functional substitution versus functional recovery, and task-specific training in F/C08.

Formal main text must distinguish stimulation or device commands, actual physiological or mechanical responses, participant voluntary movement ability, and clinical evaluation objects. Specific mechanisms and relations must be supported by reviewed nodes and original evidence.

## Topic Organization Framework

A reading order is adopted: "functional impairment and movement goals → neural information and tasks → execution routes → commands and feedback → actual movement and assistance → research cases → function and rehabilitation evaluation → safety and sustained use."

FES, spinal cord stimulation, and exoskeletons are distinct candidate technical objects that may form combined systems in real studies, but no shared physiological mechanism, control architecture, or clinical applicability is presupposed.

## Core Professional Content

### 1. Goals of Own-Limb Movement and Assisted Execution

Necessary background is drawn from clinical and rehabilitation knowledge in F/C08, clarifying functional goals of actual studies around upper-limb grasping, standing, walking, and other specific motor tasks.

| Candidate application | Organizational role in this topic |
| --- | --- |
| A-010 [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Movement and Functional Replacement/Brain-Controlled Upper-Limb Functional Electrical Stimulation\|Brain-Controlled Upper-Limb Functional Electrical Stimulation]] | Own-limb upper-limb movement execution and task evaluation |
| A-011 [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Movement and Functional Replacement/Brain-Controlled Lower-Limb Standing and Walking\|Brain-Controlled Lower-Limb Standing and Walking]] | Standing, walking, and actual assistance conditions |
| A-012 Brain-Controlled Exoskeleton for Daily Assistance (extended) | External wearable motor assistance and use evidence |
| A-014 to A-016 | Motor rehabilitation background after stroke or spinal cord injury |
| A-017, A-018 | Background on rehabilitation robotics and FES training |
| A-019, A-020 | Adjacent rehabilitation directions, mainly left to R-26 |

The applications in the table are not confirmed indications. Formal curation must explain participant functional status, residual motor ability, research goals, and assistance conditions based on actual studies; a technology must not be selected directly from a disease name.

### 2. Functional Substitution, Assisted Movement, and Functional Recovery

C-093 Functional Substitution and Functional Recovery, C-094 Activity and Participation, and C-095 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Clinical and Rehabilitation Foundations/Neurorehabilitation and Task-Specific Training|Neurorehabilitation and Task-Specific Training]] are candidate background.

| Reading object | Evaluation conditions to be verified |
| --- | --- |
| Task performance with device or stimulation on | Actual system assistance conditions and movement evaluation |
| Daily function with system assistance | Use environment, support conditions, and independence |
| Change during training | Training arrangement, actual tasks, and model changes |
| Functional evaluation after training | Whether evaluated under different conditions, outcomes, and time points |
| Sustained function and life changes | Follow-up, activity participation, and other interventions |

These are editorial evaluation dimensions, not a uniform clinical-maturity grading. Formal main text must retain researchers' outcome definitions and must not identify movement under device assistance directly as recovered neural function.

D-18 handles detailed conditioned comparison of functional substitution and rehabilitation training.

### 3. Neural Motor Representation, Tasks, and Output

Background is planned from C-033 to C-036, C-041 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]], C-042 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Learning|Motor Learning]], and task nodes such as M-015, M-016, and M-026.

Formal cases must verify whether the user actually moved, attempted movement, used motor imagery, or performed another task; what the signal and label sources were; and whether the model predicted a category, continuous variable, movement phase, or other defined state.

For residual movement, EMG, external motion sensors, and device state, verify separately whether they were used for labeling, confounder checks, control feedback, or model input. Contributions of neural signals and other information are further organized by R-20 and P-01.

### 4. Distinguishing Responsibilities of Motor-Execution Technologies

| Candidate route | Core method or application | Responsibilities to be verified in the formal text |
| --- | --- | --- |
| Functional electrical stimulation | M-105, A-010 | Relation between decoded commands and actual limb movement |
| Brain-triggered spinal cord stimulation | M-120, A-011 | Brain information, stimulation execution, and motor tasks |
| Exoskeleton assistance | M-106, A-012 | Control commands, mechanical execution, and human interaction |
| Rehabilitation robot training | A-017 | Training goals, actual assistance, and evaluation |
| FES rehabilitation training | A-018 | Training process, feedback, and functional outcomes |

This table is a candidate technology-responsibility mapping and does not imply the routes are mutually exclusive or share the same physiological action. Specific actuators, stimulation sites, system relations, and research purposes must be verified from original materials.

### 5. System Reading Chain for Brain-Controlled FES

M-105 Functional Electrical Stimulation Command Mapping, H-045 FES Stimulation Electrodes and Stimulator, and A-010 are the core.

Formal main text should follow a real study in recording neural signals, model targets, command mapping, stimulation-execution devices, actual movement, and evaluation. Distinguish model output, system-determined stimulation command, actual device output, and movement outcome.

If a study includes assistive sensing or closed-loop feedback, determine the actual role of each information source; do not attribute all movement changes to a single neural signal.

This draft provides no stimulation settings, body-site configuration, stimulation sequences, intensity, or operating procedures; corresponding medical and engineering content must be verified against professional evidence and applicable device conditions.

### 6. Upper-Limb FES and Functional Restoration Studies

Y-021 Bouton et al. 2016 Brain-Controlled FES System and Y-022 [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Representative Implementations for Communication, Movement and Closed-Loop/Ajiboye et al. 2017 Brain-Controlled Upper-Limb Functional Restoration System|Ajiboye et al. 2017 Brain-Controlled Upper-Limb Functional Restoration System]] are the main candidate cases.

| Case review direction | Original evidence to be retained |
| --- | --- |
| Study population | Actual functional impairment and inclusion conditions |
| Recording and decoding | Interface, neural signals, tasks, and models |
| Movement execution | Actual responsibilities of the FES device and other assistance |
| Functional tasks | Hand, upper-limb, or other actual tasks |
| Evaluation conditions | System on versus off, tasks, assistance, and controls |
| Study limitations | Sample, operating conditions, durability, and safety records |

The two studies must be traced independently; do not mix their device structures, participants, and results. At present only candidate study names are available, so specific experimental configurations, success rates, or clinical conclusions cannot be reported.

### 7. Brain–Spinal Cord Interface and Lower-Limb Movement Restoration

M-120 Brain-Triggered Spinal Cord Electrical Stimulation, H-046 [[TBF-BS/EN/05_Applications and Translation/Treatment and Neuromodulation/Spinal Cord Stimulation|Spinal Cord Stimulation]] Electrode, and Y-024 Lorach et al. 2023 Brain–Spinal Cord Interface are the core.

Formal main text needs to explain the relation among brain recording, model prediction, stimulation-related output, execution system, and human movement in the actual study. For spinal cord stimulation, verify the actual target, research purpose, device configuration, and evaluation conditions; do not describe it as an identical execution mechanism to peripheral FES.

If walking assistance, training, additional devices, or other interventions were present, retain the real conditions. Distinguish in particular movement under system assistance, training effects, follow-up function, and other clinical outcomes.

No specific paper has been obtained, so no walking distance, duration, independent-movement ability, or specific physiological-mechanism conclusions are reported.

### 8. Brain-Controlled Exoskeletons and Mechanical Assistance

M-106 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Output Mapping and Assistive Execution/Brain-Controlled Exoskeleton Gait State Machine|Brain-Controlled Exoskeleton Gait State Machine]], H-049 Robotic Joint Actuator, H-050 Rehabilitation Exoskeleton Actuation Device, and A-012 are the core, with the extended tag retained.

| Candidate reading stage | Actual implementation to be verified |
| --- | --- |
| Movement goal | User task and neural-model output |
| State representation | Actual movement phases, device states, and their definitions |
| Command mapping | Relation between decoded results and commands accepted by the device |
| Mechanical assistance | Actuation device, autonomous functions, and other support |
| Human interaction | Actual movement, burden, assistance conditions, and evaluation |
| Stopping and anomalies | Actual safety mechanisms and test conditions |

Formal curation should explain which variables the user actually controls, which actions the device undertakes autonomously, and whether researchers or other devices assist. The appearance of exoskeleton movement does not directly prove restoration of voluntary user movement.

### 9. Exoskeleton Studies and Implanted Platform Cases

Y-028 Benabid et al. 2019 Full-Body Exoskeleton Brain-Control Implementation (extended) and Y-026 CLINATEC WIMAGINE Implanted Recording and Transmission Platform (extended) are candidate entries.

Verify separately the responsibilities of the recording/transmission platform, the control method actually used in the research system, participant tasks, assistive devices, environment, and safety evaluation. Recording or transmission capability of an implanted platform must not be equated with validation of exoskeleton motor function.

Both candidate objects retain the blueprint's extended tag; do not infer commercial deployment, independent walking, or regulatory status from their names. Actual research conditions and limitations await verification from original materials.

### 10. Standing, Walking, and Movement-Phase Evaluation

A-011 and M-106 organize reading relations among task definitions, movement states, execution, and feedback for standing and walking.

| Reading object | Real research conditions to be verified |
| --- | --- |
| Standing | Support conditions, postural task, and success definition |
| Walking | Actual task and evaluation convention for distance or time |
| Movement phases | Phase labels, sensors, and actual state definitions |
| Level of assistance | Exoskeleton, stimulation, personnel, or other support |
| Environment | Laboratory, training setting, or actual use conditions |
| Functional outcomes | Measurement tools, observation time points, and controls |

This table is not a gait-control method or training plan. Formal articles should evaluate motor performance and assistance conditions according to the actual study; completion of a specific task must not be extended into unassisted walking ability.

### 11. Technical Boundaries of Stimulation and Feedback Actuators

Relevant devices of F/H05 are organized by actual system responsibility:

| Candidate device | Role to be verified |
| --- | --- |
| H-041 Implantable Pulse Generator | Actual stimulation system and state records |
| H-042 Constant-Current Neural Stimulator | Execution responsibility, verification, and conditions of use |
| H-045 FES Stimulation Electrodes and Stimulator | Actual movement-execution system |
| H-046 [[TBF-BS/EN/05_Applications and Translation/Treatment and Neuromodulation/Spinal Cord Stimulation\|Spinal Cord Stimulation]] Electrode | Target and research configuration |
| H-047 Vibrotactile Actuator | Feedback target and actual effect |
| H-048 Tactile Sensor and Force-Feedback Device | Actual source of sensing and feedback information |
| H-049 Robotic Joint Actuator | External device movement and control interface |
| H-050 Rehabilitation Exoskeleton Actuation Device | Wearable assistance and system evaluation |

Other stimulation and feedback devices are included only when relevant to the actual study and this topic. A device's physical output capability does not replace verification of the complete movement-restoration system.

### 12. Closed-Loop Feedback, Sensorimotor Integration, and Adaptation

Candidate background is drawn from conventional feedback in M-111 to M-113, M-123 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation Parameter Encoding and Sensory Calibration|Stimulation Parameter Encoding and Sensory Calibration]], and M-124 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation and Recording Timing Coordination|Stimulation and Recording Timing Coordination]].

Formal main text should verify visual, auditory, tactile, or other feedback received by the user, whether the system uses movement and device state, and whether feedback participates in model updates or training. Where neural stimulation and simultaneous recording exist, verify evidence on recording artifacts, timing, and usable data.

For improvement during training, distinguish user learning, device assistance, model adaptation, other rehabilitation interventions, and possible functional change. An interaction-performance improvement does not directly imply a specific neural-recovery mechanism.

Sensory restoration is organized in depth by R-27; closed-loop adaptation is handled by R-13.

### 13. Connection between Rehabilitation Training and Functional Evaluation

Based on the seven candidate applications of F/A03, a responsibility boundary with R-26 is planned.

| Candidate application | Connection to this topic |
| --- | --- |
| A-014 Post-Stroke Upper-Limb Motor Rehabilitation | Motor execution and training conditions |
| A-015 Post-Stroke Lower-Limb Motor Rehabilitation | Lower-limb tasks and assistance |
| A-016 Motor Rehabilitation after Spinal Cord Injury | Functional needs, systems, and training |
| A-017 BCI Combined with Rehabilitation Robot Training | Mechanical assistance and training tasks |
| A-018 BCI Combined with FES Rehabilitation Training | Stimulation execution and training conditions |
| A-019 BCI Combined with Virtual-Reality Rehabilitation | Adjacent training and feedback route |
| A-020 BCI in Cognitive Rehabilitation | Adjacent application, not expanded here |

This topic focuses on execution technology and system responsibilities, without repeating R-26's synthesis of clinical evidence. Formal articles should retain training arrangements, actual controls, co-interventions, assessment conditions, and follow-up results.

### 14. Evidence Levels from Movement Success to Functional Recovery

| Candidate evaluation object | Evidence to be verified |
| --- | --- |
| Neural decoding | Actual task, model output, and prediction evaluation |
| Execution effectiveness | Stimulation or device action, measurement, and task completion |
| Assisted function | Movement performance and level of assistance with system support |
| Clinical function | Applicable scales, measurement time points, and control conditions |
| Real-world life | Activity participation, daily use, caregiving, and follow-up |

M-149 Selection of Clinical Outcome Scales, M-150 Fugl-Meyer, M-151 GRASSP and SCIM, C-108 Clinical Outcomes and Surrogate Endpoints, C-109 Minimal Clinically Important Difference, C-128, and C-129 are candidate background.

Each scale and assessment tool must be verified against the specific study population and goals; they must not be treated as common evaluation criteria for all motor studies. Detailed comparison of technical performance and clinical outcomes is handled by D-20.

### 15. Risk, Exception Handling, and Long-Term Use

M-110, M-128, M-129, M-133 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electrical Stimulation Safety Testing|Electrical Stimulation Safety Testing]], M-153 Adverse Event and Risk–Benefit Assessment, and M-154 Longitudinal Follow-Up in Real-World Environments are supplementary candidate dependencies.

Formal main text needs to record actual study devices, stimulation or mechanical assistance conditions, anomalies and failures, user stop authority, safety verification, and observation scope. For implanted devices, connect to R-17 and R-35 to verify risk–benefit and follow-up services in specific studies.

This note does not design emergency-stop logic, gait state machines, stimulation limiting, or medical-device safety schemes, nor provide electrical-stimulation therapy advice. Specific safety and applicability must be determined by actual device verification and professional medical materials.

## Current Understanding and Applicability Boundaries

This draft establishes a candidate reading framework for brain-controlled FES, brain–spinal cord interfaces, exoskeletons, and standing/walking restoration, covering neural tasks, execution routes, actual assistance, feedback, representative studies, and rehabilitation outcomes, with extended application tags explicitly retained.

Reviewed foundational main text and original studies are currently lacking, so specific neural-control mechanisms, device performance, clinical efficacy, long-term safety, or applicable populations cannot be confirmed. Formal curation must distinguish device-assisted movement, functional performance with system support, and independent functional recovery, and must not use a single study to support clinical conclusions beyond its conditions.

## Foundation Nodes and Further Reading

| Candidate group | Knowledge it is intended to cover |
| --- | --- |
| F/M09 Output Mapping and Assistive Execution | M-105, M-106, M-110, etc. |
| F/M10 Neural Write-In and Feedback Techniques | M-120, M-123, M-124, and related feedback methods |
| F/H05 Neural Stimulation and Feedback Actuators | H-041, H-042, H-045 to H-050, etc. |
| F/Y03 Representative Implementations of Communication, Motor and Closed-Loop Systems | Y-021, Y-022, Y-024, Y-026, Y-028 |
| F/A02 Motor and Functional Substitution | A-010 to A-012 as core |
| F/A03 Rehabilitation and Functional Recovery | A-014 to A-020, selected by this topic's responsibilities |
| F/C03, F/C04, F/C07, F/C08 (supplementary candidates) | Sensorimotor foundations, control, clinical and rehabilitation background |
| F/C09, F/M02, F/M11, F/M12, F/Q06 (supplementary candidates) | Tasks, evaluation, safety, and real-use evidence |

The above are candidate dependencies; actual node files and review status have not been confirmed. Further reading directions: R-07, R-12, R-13, R-14, R-15, R-17, R-19, R-24, R-26, R-27, R-35; D-15, D-16, D-18, D-20; P-05, P-06, P-08, P-09, P-10. Candidate navigation entries N/A02 and N/A03.

## References

Editorial basis: R-25 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and related candidate nodes; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above materials serve only to determine scope and production conventions and do not constitute medical, scientific, or device-safety evidence. Reviewed Foundation main text and original studies have not been obtained, so no scientific citations or reference table are established for now.
