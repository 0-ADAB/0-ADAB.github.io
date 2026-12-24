---
publish: true
type: topic_review
title: "Sensory Feedback and Sensory Neuroprostheses"
description: "Organizes the topic around sensory function organization, artificial touch and proprioception, feedback encoding and calibration, bidirectional interfaces, sensory neuroprostheses, and functional and safety evaluation."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Sensory Feedback and Sensory Neuroprostheses

> **Topic introduction:** Starting from what sensory information a user needs to obtain, this topic organizes candidate technologies and research evidence for artificial touch, proprioception, sensory substitution, and sensory restoration. The focus is on distinguishing presentation of external feedback, sensations produced by neural stimulation, the user's interpretation of information, and whether feedback actually improves functional control.
>
> **Evidence boundary:** This is a deepened structural review draft. Candidate neuroscience, feedback technologies, actuators, and applications are organized according to the master blueprint; reviewed Foundation main text and original scientific evidence have not yet been obtained. What follows is a reading framework pending verification, providing no stimulation parameters, device operating protocols, perceptual outcomes, safety limits, or clinical efficacy conclusions.

## Topic Scope and Reading Objectives

This topic centers on A-021 Artificial Tactile Feedback for Neuroprostheses and A-022 Proprioception Restoration and Motor Feedback, retaining extended entries for A-023 Visual Neuroprostheses and A-024 Auditory and Other Sensory Restoration.

R-03 covers the neuroscience background of sensory and motor representations, R-13 covers general closed-loop feedback and learning, R-19 covers technical boundaries of read-out, write-in, and modulation, and R-24 and R-25 cover external devices and motor function execution. This note focuses on sensory information content, encoding, perceptual evaluation, and functional use.

The reading objective is to identify what information a system actually measures, how it is presented to the user, what the user perceives, and whether the study demonstrates that this information can participate in behavioral control.

## Foundational Knowledge Needed for Understanding

Core candidate dependencies are F/C03 Brain Regions and Functional Organization, F/C07 Control and Interaction Foundations, F/M10 Neural Write-In and Feedback Technologies, F/H05 Neural Stimulation and Feedback Actuators, F/A04 Sensory Restoration, and F/Y03 Representative Implementations of Communication, Motor, and Closed-Loop Systems.

Planned verification focuses on C-022 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Posterior Parietal Cortex|Posterior Parietal Cortex]], C-023 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Primary Somatosensory Cortex|Primary Somatosensory Cortex]], C-024 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Visual Cortex|Visual Cortex]], C-025 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Auditory Cortex|Auditory Cortex]], and C-027 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Sensorimotor Circuits|Sensorimotor Circuits]]; C-080 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Sensory Substitution and Sensory Restoration|Sensory Substitution and Sensory Restoration]]; and C-083 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Sense of Agency and Body Ownership|Sense of Agency and Body Ownership]]; supplemented by C-041 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]] and the perception, interference, and function questions of F/Q04.

Formal main text should distinguish sensory objects, physical stimuli, neural activity, subjective sensation, behavioral judgment, and control outcomes, without automatically treating these as the same evaluation level.

## Topic Organization Framework

An explanatory order is adopted: "sensory functional needs → sensory and motor background → information acquisition → feedback pathways and encoding → perception and calibration → actual control → extended sensory applications → long-term safety and evidence."

This order is an editorial reading arrangement, not a universal mechanism of sensation generation or a design specification for neuroprostheses. Actual systems may use conventional sensory presentation, neural stimulation, or multiple pathways, and must be verified separately against original studies.

## Core Professional Content

### 1. Sensory Needs and Functional Tasks

The four candidate applications of F/A04 establish the topic scope.

| Candidate application | Reading focus of this topic |
| --- | --- |
| A-021 Artificial tactile feedback for neuroprostheses | Contact or other sensory information, perception, and tasks |
| A-022 Proprioception restoration and motor feedback | Position, movement state, and feedback function |
| A-023 Brain-interface applications of visual neuroprostheses (extended) | Actual visual perception, interfaces, and functional evidence |
| A-024 Brain-interface applications of auditory and other sensory restoration (extended) | Perceptual objects, interface locations, and domain boundaries |

Formal main text should explain what information needs feedback based on the actual task. For example, robotic object manipulation and limb movement may have different sensory information requirements, but the specific relation between information and function must be demonstrated by real studies.

The existence of an artificial sensation must not be taken to imply restoration of all normal sensory capacity.

### 2. Sensory Functional Organization and Sensorimotor Integration

Necessary background is planned from sensory-related brain regions and circuits in F/C03 and from C-041 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]].

For tactile studies, verify the sensory object, neural interface location, actual perceptual reports, and corresponding evidence; for proprioception studies, explain the position, movement, or other body-state information defined by the study and its relation to the task.

Descriptions of brain region function should retain original study conditions; a brain region's name does not establish that stimulation necessarily produces a given sensation. Specific mechanisms of sensorimotor integration are handled by R-03, R-04, and the Foundation nodes.

### 3. Sensory Substitution, Sensory Restoration, and Information Presentation

C-080 is planned as the main conceptual dependency to distinguish sensory goals from actual information pathways in a study.

| Reading dimension | Questions to be verified |
| --- | --- |
| Original information | Device contact, position, movement, or other actual variables |
| Presentation pathway | Visual, auditory, vibration, tactile, or neural stimulation |
| Perceptual object | Sensation actually reported or discriminated by the user |
| Functional goal | Whether used for task judgment, action, or other functions |
| Restoration claim | Whether the study has evidence supporting corresponding functional restoration |

This table does not define a formal scientific classification. Specific terminology for sensory substitution, sensory restoration, and direct neural write-in must be determined from reviewed nodes. A user's ability to utilize substitute information must not be described as full restoration of natural sensation without evidence.

### 4. Sources and Measurement of Sensory Information

H-048 [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Neural Stimulation and Feedback Actuators/Tactile Sensors and Force Feedback Devices|Tactile Sensors and Force Feedback Devices]] are planned as the core, supplemented by external device state, motion measurement, and other sensing information according to the actual study.

Formal main text should state whether information comes from physical sensors, device controllers, task models, or other sources, and retain the measured variables, timing, units, processing, and evaluation conditions.

If feedback is generated from model estimates rather than direct measurement, clarify the relationship between the estimate and actual state. The presence of a feedback signal is not equivalent to accurate transmission of real physical information.

### 5. Conventional Sensory Feedback and Artificial Sensory Presentation

M-111 Visual Feedback, M-112 Auditory Feedback, and M-113 Vibration and Tactile Feedback are planned as the main methods, with H-047, H-048, and H-054 as corresponding candidate devices.

| Candidate modality | Content the formal text plans to verify |
| --- | --- |
| Visual | Feedback object, presentation, and conditions of use |
| Auditory | Information encoding, discriminability, and task |
| Vibration and tactile | Actual application site, sensation, and evaluation |
| Force feedback | Relation between measurement and actuation, device, and user state |

Usability, burden, and functional effects across carriers should be compared according to actual studies. Detailed conditional comparison is handled by D-16.

Interface feedback may participate in a closed loop without automatically implying direct neural information write-in. Formal curation should define the actual role of each pathway according to the boundaries of R-19.

### 6. Neural Write-In and Direct Stimulation Feedback

M-114 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Intracortical Microstimulation (ICMS)|Intracortical Microstimulation (ICMS)]], M-115 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Cortical Surface Electrical Stimulation|Cortical Surface Electrical Stimulation]], and M-123 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation Parameter Encoding and Sensory Calibration|Stimulation Parameter Encoding and Sensory Calibration]] are planned as the focus.

The formal article should specify the stimulation target, actual recording location, feedback information, perceptual evaluation, and research purpose of a real system. The name of a stimulation method alone does not establish that it produced tactile, proprioceptive, or any other specific experience.

Other neural stimulation and modulation methods among M-116 to M-122 are included only when original evidence directly relevant to sensory restoration is obtained, retaining extended markers for focused ultrasound and optogenetic methods. General state modulation and therapeutic stimulation are organized by R-19 and R-28.

This draft provides no electrical stimulation parameters, stimulation site procedures, or medical device usage protocols.

### 7. Artificial Tactile Feedback

With A-021 as the core, information acquisition, encoding, presentation, and user perceptual evaluation are planned to be organized starting from sensory information actually obtained in device interaction.

| Reading stage | Actual content to be verified |
| --- | --- |
| Sensory source | Contact, force, or other information defined by the study |
| Encoding | Actual relation between information and feedback output |
| Actuator | Real stimulation or feedback modality |
| Perception | Location, intensity, quality, or other evaluation of the sensation |
| Repeatability | Measurements within the same condition and across sessions |
| Function | Object manipulation, judgment, and other actual tasks |

The variables in this table are candidate review directions and do not imply that every study performed each evaluation. The formal article should distinguish whether a sensation can occur, be discriminated, be repeatable, and be used in an actual task.

### 8. Proprioception Restoration and Motor Feedback

With A-022 as the core, reading relations among body or device position, movement state, sensory information, and behavioral control are planned to be organized.

Formal instances need to determine the proprioceptive object defined by the study, whether feedback comes from limb movement, device state, or other information, and distinguish genuine perceptual evaluation, visual assistance, and task performance.

If a study includes vibration, mechanical feedback, or neural stimulation, explain the actual presentation pathway, user reports, and verification conditions separately. A user's ability to control a limb or device does not by itself imply restored proprioception.

Implementation related to motor assistance, gait, and exoskeletons is handled by R-25; this note focuses on verifying the role of sensory information.

### 9. Stimulation Encoding and Sensory Calibration

With M-123 as the core, Q-023 and Q-024 are planned to be combined in organizing sensory encoding evidence.

| Candidate evaluation stage | Content the formal text must verify |
| --- | --- |
| Input variable | Original information and actual definition of its range |
| Encoding relation | Correspondence between information and stimulation or feedback output in the actual study |
| Sensory report | Participant reporting method and specific perceptual object |
| Discrimination ability | Experimental tasks, controls, and evaluation criteria |
| Repeated measurement | Actual time periods, sessions, and changes |
| Comparison with natural sensation | Comparison object, conditions, and result limitations |

Specific encoding relations, parameters, and perceptual changes must be based on original evidence; this draft does not construct stimulation mapping rules or a unified sensory scale on its own.

For differences between artificial and natural sensation, retain the evaluation methods actually used by the study, and do not extend a single participant's description of a sensation into full sensory restoration.

### 10. Sensory Feedback Pathways in Bidirectional Interfaces

A reading path for real systems is planned: neural read-out, device execution, state sensing, feedback encoding, and user sensation.

Formal cases need to verify how brain signals participate in control, whether the device produces real movement, where feedback information is obtained, when it is presented to the user, and how the study evaluates the user's adjustment of behavior based on feedback.

Distinguish feedback used internally by a model or device, sensory information obtained by the user, and direct neural write-in. A specific bidirectional interaction relationship is recognized only when supported by the original study.

Closed-loop timing and control models are handled by R-13 and R-15; this draft adds no controller structure or operating protocol.

### 11. Evidence Conditions for Simultaneous Recording and Stimulation

M-124 Timing Coordination of Stimulation and Recording, M-046 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Stimulation Artifact Suppression|Stimulation Artifact Suppression]], G-040 Stimulation-Evoked Recording Artifacts, and Q-025 are planned as supplementary dependencies.

Formal main text should record neural recording, stimulation events, actual data quality, processing methods, and decoding results separately, verifying the true temporal relation between stimulation and recording and the evaluation of mutual interference in the study.

The ability of a system to produce sensory feedback does not imply that recording quality is unaffected. If a study verified stimulation and recording only under separate conditions, retain that limitation rather than describing it as completed simultaneous closed-loop validation.

### 12. Verification of Sensory Feedback and Functional Control

With Q-026 as the focus, M-142 Offline Evaluation and Online Closed-Loop Evaluation and M-143 Ablation Experiments and Baseline Comparisons are planned to organize evidence of feedback function.

| Evaluation claim | Evidence to be verified separately |
| --- | --- |
| The user generates a sensation | Perceptual reports and experimental conditions |
| The sensation is discriminable | Actual tasks and correctness evaluation |
| The sensation is repeatable | Repeated and cross-session measurements |
| Information participates in control | Feedback conditions and behavioral or device outcomes |
| Functional improvement | Actual comparison, tasks, and assistive conditions |
| User experience or life benefit | User evaluation and real-world use evidence |

The above is neither a presupposed causal chain nor a clinical validation hierarchy. Formal curation should state which of these claims each study actually supports, rather than automatically inferring higher levels from lower-level results.

### 13. Visual, Auditory, and Other Extended Sensory Neuroprostheses

Extended application entries are retained based on A-023 and A-024. Background is planned from C-024 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Visual Cortex|Visual Cortex]], C-025 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Auditory Cortex|Auditory Cortex]], and C-008 Neuroprostheses.

The formal article should verify the actual neural interface location, perceptual object, study population, tasks, evaluation, and research limitations separately. In particular, distinguish general sensory neuroprostheses from information-interaction relations required by a strict BCI definition.

For visual perception, auditory perception, and other artificial sensations, do not assume normal sensory function from a technology's name. At this stage, no research instances or technology-maturity conclusions are constructed without original evidence.

### 14. Representative Studies and Independent Case Records

Y-023 Flesher et al. 2021 bidirectional robotic arm interface is the main candidate study; other studies directly involving sensory feedback are to be supplemented according to actual materials. Y-004 Hochberg et al. 2012 brain-controlled robotic arm implementation serves as adjacent background for external-device control and must not be treated as the same kind of feedback study without verification.

Formal cases are planned to be stored independently by source identity, study population, recording and stimulation interfaces, sensory information, encoding conditions, tasks, actual feedback comparisons, results, and limitations.

Currently only candidate names from the master blueprint are available; no specific participant counts, stimulation conditions, task performance, or feedback effects are reported, and a completed representative-studies section is not set up for now.

### 15. Sensory Safety, Long-Term Use, and User Autonomy

Q-027 "How are the safety boundaries of long-term neural stimulation determined?", C-083, M-133 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electrical Stimulation Safety Testing|Electrical Stimulation Safety Testing]], M-153 Adverse Event and Risk–Benefit Assessment, and M-154 Longitudinal Follow-Up in Real-World Environments are planned as supplementary candidates.

Formal main text must distinguish immediate perceptual results, long-term sensory stability, device operation, and professional safety verification, retaining the observation scope and adverse events of actual studies.

Also verify whether the user can understand, confirm, or stop feedback, and how the study evaluates sense of agency, body ownership, use burden, and actual needs. System safety must not be inferred from a subjective sense of agency, nor long-term benefit from short-term functional performance.

## Current Understanding and Applicability Boundaries

This draft establishes a candidate reading framework for artificial touch, proprioception, sensory substitution, direct neural write-in, and exploratory sensory neuroprostheses, linking information sources, perceptual calibration, bidirectional interaction, and functional evaluation, while explicitly retaining extended application markers for vision and hearing.

Reviewed Foundation main text, original studies, and device verification materials have not been obtained, so specific sensory mechanisms, encoding relations, differences between artificial and natural sensation, functional improvement, or long-term safety cannot be confirmed. Formal curation must verify separately the occurrence of sensation, discriminability, repeatability, and functional use.

## Foundation Nodes and Further Reading

| Candidate group | Knowledge it is intended to cover |
| --- | --- |
| F/C03 Brain Regions and Functional Organization | C-022 to C-025, C-027, and other sensory and motor background |
| F/C07 Control and Interaction Foundations | C-076, C-077, C-080, C-083, etc. |
| F/M10 Neural Write-In and Feedback Technologies | M-111 to M-115, M-123, M-124, etc. |
| F/H05 Neural Stimulation and Feedback Actuators | H-041, H-042, H-047, H-048, H-054, etc. |
| F/A04 Sensory Restoration | A-021 to A-024: four candidate applications |
| F/Y03 Representative Implementations of Communication, Motor, and Closed-Loop Systems | Y-023 as the main case entry |
| F/C01, F/C04, F/Q04 (supplementary candidates) | Neuroprosthesis boundaries, sensorimotor integration, and five questions |
| F/M04, F/M11, F/M12, F/C09 (supplementary candidates) | Artifacts, system safety, function, and user evaluation |

The above are candidate dependencies pending verification. Further reading directions: R-03, R-04, R-12, R-13, R-15, R-17, R-19, R-24, R-25, R-28; D-16, D-20; P-06, P-07, P-08. Candidate navigation entries N/A04 and N/T04.

## References

Editorial basis: R-27 and related candidate nodes of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above materials support scope and editorial conventions only, and do not constitute evidence of sensory mechanisms, functional improvement, or stimulation safety. Reviewed Foundation main text and original studies have not been obtained, so no scientific citations or reference table are established for now.
