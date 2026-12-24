---
publish: true
type: topic_review
title: "BCI Rehabilitation for Stroke and Spinal Cord Injury"
description: "Organizes rehabilitation evidence around functional impairment in stroke and spinal cord injury, training goals, combined BCI rehabilitation approaches, study controls, clinical outcomes, and follow-up."
aliases: []
review_status: draft
agent: GPT-6.2
---

# BCI Rehabilitation for Stroke and Spinal Cord Injury

> **Topic introduction:** Starting from the functional needs of people studied in stroke and spinal cord injury research, this topic organizes the systematic process by which brain–computer interfaces (BCIs) participate in rehabilitation training and clinical evaluation. The focus is on understanding the relationship among neural activity, motor tasks, and feedback during training, and on distinguishing movements performed with system assistance, performance changes during training, and independent functional recovery after training.
>
> **Evidence boundary:** This is a deepened structural review draft. Candidate knowledge is organized according to the master blueprint and the topic review template; reviewed Foundation main text and original clinical studies have not yet been obtained. This note provides no individualized rehabilitation plan, training dose, stimulation parameters, clinical efficacy judgment, or indication recommendation. What follows is an editorial reading framework pending verification.

## Topic Scope and Reading Objectives

This topic focuses on motor rehabilitation after stroke and spinal cord injury, covering candidate applications such as upper-limb and lower-limb training, robot-assisted training, functional electrical stimulation (FES), and virtual-reality-assisted training, while retaining an adjacent reading entry for cognitive rehabilitation.

R-07 covers clinical impairment and rehabilitation foundations, R-25 covers technical implementation of electrical stimulation, exoskeletons, and gait reconstruction, R-13 covers feedback and adaptation, and R-14 covers systematic evaluation and clinical translation. This note takes study populations, training design, controls, and follow-up as its main thread without repeating full definitions of specific devices and algorithms.

The reading objective is to understand which function the study aims to restore, what role the BCI plays during training, how change is measured, and what evidence can support functional recovery or real-life benefit.

## Foundational Knowledge Needed for Understanding

Core dependencies are F/C08 Clinical and Rehabilitation Foundations, F/A03 Rehabilitation and Functional Recovery, F/M12 Experiments, Benchmarks and Clinical Evaluation, and F/Q06 Clinical and Real-World Use.

Key concepts to verify include C-086 BCI-Relevant Functional Impairment in Spinal Cord Injury, C-087 BCI-Relevant Functional Impairment in Stroke, C-093 Functional Substitution and Functional Restoration, C-094 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Clinical and Rehabilitation Foundations/Activity and Participation (ICF)|Activity and Participation (ICF)]], and C-095 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Clinical and Rehabilitation Foundations/Neurorehabilitation and Task-Specific Training|Neurorehabilitation and Task-Specific Training]]. Supplementary candidates include C-018 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity|Neuroplasticity]], C-041 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]], C-042 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Learning|Motor Learning]], and the clinical outcome and evidence concepts of F/C09.

Formal main text must inherit definitions from reviewed nodes and explain the relationship among neural activity changes, task performance, motor function, and activity and participation in light of the study's actual measurement conditions. None of these changes may directly substitute for another evaluation object.

## Topic Organization Framework

An explanatory order is adopted: "clinical population and functional status → rehabilitation goals → neural tasks and feedback → combined training → controls and evaluation → functional change and follow-up → real-world use and evidence boundaries."

This order does not constitute a clinical treatment pathway, nor does it presuppose that stroke and spinal cord injury share the same recovery mechanism. Different study populations, stages, training systems, and outcomes must be verified separately.

## Core Professional Content

### 1. Stratification of Clinical Populations and Functional Impairments

C-086 and C-087 are planned to establish the reading background for study populations. The formal article should retain the injury type, functional impairment, time since injury or disease duration, residual abilities, comorbidities, and actual inclusion and exclusion criteria as reported by the study.

| Candidate research direction | Specific conditions to be verified |
| --- | --- |
| Post-stroke upper-limb rehabilitation | Upper-limb functional status, training stage, task participation, and evaluation |
| Post-stroke lower-limb rehabilitation | Standing, walking, and related assistive conditions |
| Motor rehabilitation after spinal cord injury | Injury level and severity, residual function, and training goals |
| Cross-population studies | Group definitions, shared conditions, and the scope permitted for comparison |

The above are research reading dimensions, not an indication classification. Determine whether a study includes participants at different injury stages, severities, or assistive needs, and avoid directly extrapolating results from one population to another.

### 2. Functional Substitution and Functional Restoration

C-093 is planned as the center for distinguishing the different evaluation conditions of interest to studies.

| Evaluation object | Evidence to be verified |
| --- | --- |
| Movements performed with system assistance during training | Actual stimulation or mechanical assistance, movement, and task |
| Performance changes during training | Practice, feedback, model updates, and task conditions |
| Motor function after training | Measurement time point, system on or off, and assistive conditions |
| Retention and transfer | Follow-up arrangements, task changes, and other interventions |
| Activity and participation | Real-life function, assistive needs, and assessment tools |

This distinction is intended to prevent successful brain-controlled execution from being described as recovery of voluntary motor function. A specific study may attend to both functional substitution and training benefit; retain separate evidence for each. Detailed comparison is left to D-18.

### 3. Rehabilitation Goals and Neural Task Design

M-015 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experimental Paradigms and Task Design/Motor Imagery Paradigm|Motor Imagery Paradigm]], M-016 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experimental Paradigms and Task Design/Attempted Movement Paradigm|Attempted Movement Paradigm]], M-017 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experimental Paradigms and Task Design/Motor Execution and Observation Paradigm|Motor Execution and Observation Paradigm]] (extended), and C-095 are planned to be combined in organizing training tasks.

Formal main text needs to explain the user's actual task, target movement, cues, behavioral capacity, and the neural activity of interest to the study. Definitions of motor imagery, attempted movement, observation, and execution must be distinguished; a study's uniform use of one term does not establish identical training conditions.

For residual movement, electromyography, and other auxiliary sensing information, verify whether they are used for labels, quality control, feedback, or execution assistance; if such information enters the model, retain its actual contribution and evaluation conditions.

### 4. System Role of the BCI in Rehabilitation Training

Planned on the unit of an actual study, tracing neural recording, representation, intent or state prediction, training-device execution, user feedback, and clinical evaluation.

| Stage | Actual information to be verified |
| --- | --- |
| Neural task | Task definition, cues, and mode of participation |
| Recording and processing | Signals, channels, features, and quality |
| Decoding | Prediction target, calibration, training, and evaluation |
| Combined devices | Robots, FES, virtual environments, or other actual assistance |
| Feedback | Information source, carrier, and actual timing |
| Training evaluation | Completed tasks, practice process, and clinical outcomes |

This table is not a rehabilitation training protocol. Formal instances must determine whether a study-defined link exists between decoder output and feedback or motor assistance, and what was actually validated. The mere co-presence of EEG equipment and a training robot does not establish that neural information participated in training control.

### 5. Post-Stroke Upper-Limb Motor Rehabilitation

With A-014 Post-Stroke Upper-Limb Motor Rehabilitation as the core, actual studies are planned to be organized by target function, tasks, and combined training approaches.

Formal main text should specify whether the study addresses shoulder and elbow movement, wrist and hand activity, or other actual functions; verify pre-training status, existing rehabilitation regimens, BCI-related tasks, assistance methods, training schedule, and outcomes.

If the study uses the Fugl-Meyer Assessment of Motor Recovery (M-150), retain the actual scale range, scoring conditions, measurement time points, and basis for interpreting change. A change in a single scale must not be used to infer improvement in all upper-limb functions or in activities of daily living.

For combined training with robots, FES, or visual feedback, record the role and control condition of each separately, avoiding attribution of the entire effect of combined training to the BCI.

### 6. Post-Stroke Lower-Limb Motor Rehabilitation

With A-015 as the core, lower-limb motor tasks, assisted execution, and actual functional evaluation are planned to be organized.

Determine whether the study describes lower-limb movement training, posture and standing tasks, gait training, or another target; whether participants used support, mechanical assistance, stimulation, or human assistance; and how the model and device participated in the task.

For walking or standing evaluation, retain the actual measurement tools, assistive conditions, observation time points, and limitations reported by the study. Movement driven by a training device must not be described directly as independent walking ability.

Specific motor execution and exoskeleton technology are covered by R-25; clinical outcomes and research evidence are linked between this note and R-14.

### 7. Motor Rehabilitation After Spinal Cord Injury

With A-016 as the core, C-086, C-029 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Corticospinal Tract|Corticospinal Tract]], and actual motor studies are planned to be combined in organizing injury background and rehabilitation goals.

The formal article should specify the injury characteristics, functional status, and residual abilities of the study population, and distinguish upper- versus lower-limb tasks, assisted execution, and post-training evaluation. For studies involving brain–spinal interfaces, FES, or exoskeletons, retain the specific system and combined intervention conditions.

M-151 GRASSP and SCIM Functional Assessments are candidate reading entries. Verify whether the study actually used these tools, the specific version, and the evaluation scope; do not apply them uniformly to all injury populations.

Y-022 Ajiboye et al. 2017 brain-controlled upper-limb functional restoration system and Y-024 Lorach et al. 2023 brain–spinal interface may serve as supplementary candidate case entries, but whether they support post-training functional restoration must be judged separately based on the original studies.

### 8. Combined Rehabilitation Robot Training

A-017 BCI Combined with Rehabilitation Robot Training, H-049 [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Neural Stimulation and Feedback Actuators/Robotic Joint Actuators|Robotic Joint Actuators]], and H-050 Rehabilitation Exoskeleton Actuator Devices are planned as candidate dependencies.

Verify the motor tasks during training, BCI output, the assistance actually provided by the robot, the participant's own movements, and feedback. For systems with voluntary execution or assisted control, explain the portion of task completion borne by the device.

If a formal study compares BCI plus robot training with other robot training approaches, retain the actual training, co-interventions, tasks, and evaluation conditions of both groups. Do not presuppose that one robot approach has superior rehabilitation efficacy.

### 9. Combined Functional Electrical Stimulation Training

A-018 BCI Combined with FES Rehabilitation Training, M-105 Functional Electrical Stimulation Command Mapping, and H-045 [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Neural Stimulation and Feedback Actuators/FES Stimulation Electrodes and Stimulators|FES Stimulation Electrodes and Stimulators]] are planned as candidate entries.

Formal main text needs to explain the correspondence among the neural task, decoding result, and actual stimulation execution, as well as the user's movement and feedback conditions. For stimulation, training, and clinical outcomes in the study, retain the original study's actual definitions and scope of verification.

Distinguish FES used for immediate motor assistance from FES used as a component of rehabilitation training. Movements while the system is on do not suffice to prove voluntary functional change after training.

This section provides no stimulation intensity, frequency, electrode placement, training prescription, or operating procedure.

### 10. Adjacent Directions: Virtual Reality and Cognitive Rehabilitation

A-019 BCI Combined with Virtual Reality Rehabilitation and A-020 BCI in Cognitive Rehabilitation are candidate knowledge entries.

For virtual-reality training, verify the virtual task, actual movement requirements, mode of BCI participation, feedback, and evidence of transfer from virtual tasks to real-world function. Real-life benefit must not be inferred solely from performance changes inside a virtual environment.

For cognitive rehabilitation, distinguish cognitive training goals, neural-state monitoring, feedback training, and cognitive demands within motor rehabilitation tasks. Expand only when a specific study is directly relevant to the stroke or spinal cord injury topic; other content belongs to topics such as R-04, R-28, and R-29.

### 11. Training Dose, Co-Interventions, and Actual Controls

M-147 Randomized Controlled Trials and Sham Stimulation Controls, M-148 Single-Case and Crossover Designs, and M-163 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Multicenter Clinical Trial Design|Multicenter Clinical Trial Design]] are planned to organize clinical evidence.

| Study information | Content to be retained in formal curation |
| --- | --- |
| Training schedule | Actual number of sessions, duration, tasks, and completion |
| Control conditions | Usual rehabilitation, other assistive training, or the control actually used in the study |
| Co-interventions | Concurrent therapies, training, and other support |
| Allocation and measurement | Actual grouping, blinding, assessors, and procedures |
| Sample and missing data | Enrollment, withdrawal, adherence, and analysis scope |
| Follow-up | Time points, functional measurements, and subsequent interventions |

This table is for study review, not a recommended training dose or trial protocol. Differences in control intensity, training time, personnel attention, and other factors must be judged against the actual study for their effect on conclusions; unreported conditions must not be filled in on your own.

### 12. Clinical Outcomes and Clinical Importance

M-149 to M-152, C-108, C-109, C-110, C-128, and C-129 are planned as the main evaluation dependencies.

| Candidate evaluation entry | Conditions to be verified |
| --- | --- |
| M-149 Selection of clinical outcome scales | Study goal, population, measurement properties, and time point |
| M-150 Fugl-Meyer | Actual scale items and scoring conditions |
| M-151 GRASSP and SCIM | Version, functional object, and evaluation limitations |
| C-109 MCID | Applicable population, scale, source, and interpretation |
| C-128 ADL | Definition of activities of daily living, assistance, and measurement conditions |
| C-129 Quality of life and patient-reported outcomes | Instrument, reporter, and actual observation time |
| M-152 User evaluation | Usability, interviews, and actual use conditions |

Clinical importance must not be judged from statistical significance alone, nor may algorithm accuracy changes be treated as clinical outcomes. This draft does not fill in unverified scale thresholds or effect sizes.

### 13. Follow-Up, Retention, and Transfer to Daily Life

With M-154 Longitudinal Follow-Up in Real-World Environments and Q-035 to Q-037 as cores, observation after training ends is planned to be organized.

The formal article needs to state when and under what conditions the study measured function, whether system assistance was retained, whether other interventions continued, and what retention, transfer, or life-function changes the study reported.

If only short-term training results are available, confine conclusions to that observation scope; if follow-up materials are not obtained, state the absence explicitly rather than writing "no long-term effect" for an unreported outcome.

### 14. Safety, Use Burden, and Clinical Extrapolation

The seven questions of F/Q06 are planned to serve as the overall evidence boundary.

| Candidate question | Content the formal text plans to verify |
| --- | --- |
| Q-035 Real functional benefit | Outcome definition, measurement, and real-life conditions |
| Q-036 Recovery versus assistive substitution | Separate evaluation of system assistance and independent function |
| Q-037 Training transfer | Retention, follow-up, and actual tasks |
| Q-038 Patient selection | Individual needs, functional status, and study conditions |
| Q-039 Sample size and design | Sample, controls, statistics, and extrapolation |
| Q-040 Home maintenance and caregiving | Use, support, preparation, and failure records |
| Q-041 Trial withdrawal and ongoing services | Study documents, device handling, and follow-up arrangements |

Supplement with verification of M-153 Adverse Event and Risk–Benefit Assessment and M-155 Human Factors Validation. For invasive systems, separately verify risks associated with implanted devices and long-term services. Do not conclude that a risk is absent merely because a study did not report an event.

### 15. Independent Evidence Records for Rehabilitation Studies

Each actual study is planned to be organized independently by study identity, clinical population, functional status, training goal, BCI system role, co-interventions, controls, evaluation scales, observation time points, adverse events, and limitations.

When multiple studies exist, first judge whether populations, training, and evaluation are comparable before deciding whether synthesis is appropriate. With no real clinical study main text currently obtained, no efficacy ranking, pooled effect size, or treatment recommendation can be formed; separate sections for representative studies and implementation are not set up for now.

## Current Understanding and Applicability Boundaries

This draft establishes a candidate reading framework for stroke and spinal cord injury rehabilitation, fully covering the seven applications of F/A03 and the seven clinical real-world questions of F/Q06, and organizing training technology, functional substitution, clinical evaluation, and sustained use separately.

Reviewed Foundation nodes, actual trial designs, and original results are still lacking, so it is not possible to confirm which training regimen is effective, for which population, or for how long. Formal curation must retain specific study conditions, controls, observation times, and evidence limitations, and must not replace a clinical review or individual medical advice with a structural review draft.

## Foundation Nodes and Further Reading

| Candidate group | Knowledge it is intended to cover |
| --- | --- |
| F/C08 Clinical and Rehabilitation Foundations | C-086, C-087, C-093 to C-095, etc. |
| F/A03 Rehabilitation and Functional Recovery | A-014 to A-020: seven applications |
| F/M12 Experiments, Benchmarks and Clinical Evaluation | M-147 to M-155, M-163, and other clinical research methods |
| F/Q06 Clinical and Real-World Use | Q-035 to Q-041: seven questions |
| F/C02, F/C03, F/C04 (supplementary candidates) | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity\|Neuroplasticity]], motor, and sensorimotor background |
| F/M02, F/M09, F/M10, F/H05 (supplementary candidates) | Neural tasks, training execution, and feedback |
| F/C09, F/Y03 (supplementary candidates) | Evaluation concepts and candidate studies directly relevant to rehabilitation |

The above are unverified candidate dependencies. Further reading directions: R-04, R-07, R-13, R-14, R-25, R-27, R-32, R-33, R-35; D-18, D-19, D-20; P-09, P-10. Candidate navigation entries N/A03, N/F06, and N/E05.

## References

Editorial basis: R-26 and related candidate nodes of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above documents support only topic scope and editorial structure. Reviewed Foundation main text, original clinical trial texts, and specific evidence-admission rules have not been obtained; no fabricated citations or scientific reference table are generated.
