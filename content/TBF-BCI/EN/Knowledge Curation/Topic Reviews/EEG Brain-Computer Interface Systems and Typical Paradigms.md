---
publish: true
type: topic_review
title: "EEG Brain-Computer Interface Systems and Typical Paradigms"
description: "Organizes the EEG BCI technology system topic around the objects of observation in scalp EEG, acquisition devices, typical experimental paradigms, data processing, decoding and interaction, and representative system platforms."
aliases: []
review_status: draft
agent: GPT-6.2
---

# EEG Brain-Computer Interface Systems and Typical Paradigms

> **Topic Guide:** This topic is a curation entry point for EEG brain–computer interfaces organized by technical route. Starting from the objects of observation and recording conditions of scalp EEG, it is intended to connect typical paradigms, features, decoding, actual interaction, and representative system platforms, helping readers understand how an EEG BCI study constitutes a complete technical implementation.

> **Evidence Boundary:** This document is an in-depth structural review draft. The Master Blueprint provides candidate signals, devices, methods, paradigms, and platforms; reviewed Foundation main texts and primary evidence have not yet been obtained. The side-by-side organization of paradigms, signals, and algorithms below is a reading mapping awaiting verification, not a validated relationship of applicability, a technology ranking, or a statement of product capability.

## Scope of the Topic and Reading Objectives

This topic focuses on the BCI technology system whose primary recording modality is scalp electroencephalography (EEG), and is intended to help readers understand actual EEG BCI systems from multiple angles: signals, hardware, task paradigms, data processing, decoding, and interaction evaluation.

This article is not a repetitive compilation of R-08 through R-14; instead, centered on the EEG technical route, it selects and organizes knowledge directly related to EEG at each system layer. Detailed electrophysiological mechanisms are covered by R-02, mathematical foundations by R-05, the full system of processing and decoding methods by R-10 and R-11, and technical differences by comparison topics such as D-03, D-06, D-07, and D-08.

This draft does not provide specific experimental stimulation parameters, device wiring, or usage prescriptions, nor does it assert the current capabilities, medical suitability, or regulatory status of any product.

## Foundational Knowledge Required for Understanding

With G-005 scalp EEG and G-008 direct-current and slow cortical potentials in F/G01 as the core objects of recording, this topic draws on F/G02 rhythms and frequency bands and F/G03 event-related and evoked signals.

The main candidate dependencies are F/M01 brain-signal acquisition and localization, F/M02 experimental paradigms and task design, F/H01 non-invasive electrophysiological devices, and F/Y02 non-invasive and software platforms. To achieve coherent reading from paradigm to system, it is intended to supplement verification of knowledge directly related to EEG in F/C05, F/C06, F/G05, F/M03 through F/M08, F/M09, and F/M12.

The formal text needs to distinguish EEG-recorded signals, researcher-defined tasks, brain-activity representations, model predictions, and user operations, and must not treat signal names, paradigm names, and algorithm names as the same knowledge object.

## Organizing Framework for the Topic

Adopt the editorial order "objects of observation → acquisition hardware and measurement conditions → paradigms and tasks → data processing and representation → decoding and execution → evaluation → representative systems and software."

The typical paradigms section centers on each respective task and the signals of interest to the study; the systems section focuses on the completeness of actual implementations. Performance, user burden, and applicable scope of different paradigms are covered by the corresponding primary evidence and technology comparisons; no single optimal solution is presupposed.

## Core Professional Content

### 1. Objects of observation in EEG and boundaries of interpretation

It is intended, based on G-005, G-008, and the necessary knowledge of neural electrophysiology, volume conduction, and the electrode interface, to organize the sources of EEG signals, actual objects of measurement, and reference conditions.

The δ, θ, α, μ, β, γ, and high-gamma activity and ERD/ERS of F/G02 are intended as candidate background for rhythm- and task-related representations; ERP, P300, N200, SSVEP, transient VEP, ASSR, SEP, MRCP, readiness potential, ErrP, MMN, and c-VEP of F/G03 are intended as candidate knowledge entry points for event- and stimulus-related signals.

The formal text should verify, for each object included in the EEG discussion, the recording method, frequency or temporal definitions, task conditions, and signal interpretation; it must not regard all the above signals as unique to EEG, nor map one frequency band directly to a single function.

For questions about EEG sources, spatial interpretation, and observability, it is intended to verify M-011 EEG source localization and P-01 as needed, and not to infer a definite source of neural activity directly from scalp electrode locations.

### 2. EEG acquisition devices and recording configurations

All nine candidate devices of F/H01 are taken as the full organizational scope.

| Candidate device | Content to verify in the formal text |
| --- | --- |
| H-001 Wet EEG electrodes | Contact medium, installation, and measurement conditions |
| H-002 Dry EEG electrodes | Contact structure, recording configuration, and evaluation |
| H-003 Semi-dry EEG electrodes | Actual interface form and conditions of use |
| H-004 Active and passive EEG electrodes | Device function, signal chain, and specific implementation |
| H-005 Capacitive non-contact EEG electrodes | Coupling mode, environment, and measurement conditions |
| H-006 Ear-EEG electrodes | Recording location, tasks, and signal evaluation |
| H-007 Flexible wearable EEG electrodes | Material structure, fixation, and actual use evidence |
| H-008 EEG caps and head-mounted fixation devices | Electrode positions, fixation conditions, and user burden |
| H-009 Portable EEG amplifiers | Actual channels, sampling, transmission, and operating conditions |

Device categories involve different dimensions of classification; the formal text must not conflate material, contact mode, amplification configuration, and wearing location into mutually exclusive categories.

It is intended to combine M-001 scalp EEG recording technology, M-013 neural recording reference and grounding strategies, and M-014 the 10–20 and 10–10 electrode placement systems to verify actual recording locations, references, grounding, sampling conditions, channels, and on-device processing. Specific hardware principles and signal chains are left to R-06 and R-09, and device comparisons to D-03.

### 3. Common reading questions for typical paradigms

For each actual paradigm, it is intended to organize separately the task prompt, mode of user participation, target signal, events and labels, acquisition conditions, representation, decoding, output, and evaluation.

| Reading dimension | Question to verify |
| --- | --- |
| User task | What does the user actually need to imagine, attempt, attend to, select, or perform? |
| Signal object | What activity or representation does the study observe? |
| Experimental timing | How are cues, stimuli, tasks, and feedback scheduled and marked? |
| Features and models | What inputs, algorithms, and decision conditions are actually used? |
| Interactive output | What are the final selection, command, device action, or feedback? |
| Usage constraints | How are sensory ability, gaze, training, calibration, and evaluation conditions described? |

This framework is only for organizing reading; different tasks must not be placed under an unverified unified performance definition. Classifications such as synchronous versus asynchronous, active versus reactive, and passive BCI need to be interpreted separately according to the actual definitions in F/C01.

### 4. Motor imagery, attempted movement, and motor-related paradigms

The core is intended to be M-015 motor imagery paradigm, M-016 attempted movement paradigm, and M-017 motor execution and observation paradigm (extension).

The formal text needs to define actual movement, imagery, attempted movement, and observation tasks separately, and record the behavioral abilities of the research participants, task cues, trial or continuous timing, and how labels are obtained.

It is intended to verify whether related knowledge such as G-012 μ rhythm, G-013 β rhythm, G-016 ERD/ERS, G-024 MRCP, and G-025 readiness potential supports the interpretation of signals in specific studies. Candidate entry points for features and decoding include M-055 band power and envelope, M-057 CSP, M-058 FBCSP, M-063 covariance and Riemannian geometry, as well as the classification or continuous estimation methods used in the actual study.

The above is a candidate reading mapping and does not imply that every signal and method applies to all motor tasks. Formal articles should explain, on an example-by-example basis, calibration, visual or other feedback, model updates, and screening for motor and electromyographic confounds.

For rehabilitation tasks, performance with device assistance and functional evaluation after training also need to be distinguished; related clinical research is organized under R-26.

### 5. P300 and event-related selection paradigms

This section is intended to be organized around G-017 ERP, G-018 P300, G-019 N200, and the M-018 P300 stimulus-selection paradigm.

The formal text needs to explain how the study constructs candidate targets and events, what the user's actual task is, how stimuli correspond to labels, how event-related representations enter the decoder, and how candidate results are aggregated into a final selection.

It is intended to verify the roles of M-056 ERP amplitude and latency features, M-062 xDAWN spatial filtering, and the specific classification methods in actual studies. Trial or stimulus-sequence definitions, training and testing protocols, repeated observations, and actual selection time need to be recorded.

Evaluation is intended to distinguish the prediction of an individual event, final character or target selection, error correction, and effective communication speed; a single classification score must not be taken directly as complete spelling efficiency. Specific representative implementations must be verified against primary materials of candidate systems such as Y-009 and Y-013.

### 6. SSVEP and code-modulated visual evoked paradigms

This section is intended to center separately on G-020 steady-state visual evoked potential and the M-019 SSVEP frequency–phase encoding paradigm, as well as G-041 code-modulated visual evoked response and the M-020 c-VEP paradigm.

| Reading object | Actual information to verify |
| --- | --- |
| SSVEP | Target encoding, stimulus and event definitions, signal representation, reference or template, final decision |
| c-VEP | Code-sequence definition, temporal alignment, signal response, template or model, output and evaluation |
| Conditions of visual participation | Whether gaze, attention, and specific visual task demands are required |
| Evaluation and burden | Number of targets, task time, errors, calibration, and actual user evaluation |

It is intended to use M-059 CCA, M-060 FBCCA, M-061 TRCA, M-079 template matching, and other models in actual studies as candidate method entry points. The applicability of each method, its implementation, and its results must be verified by the specific study.

Actual conditions of use, comfort, and safety evaluation related to visual stimulation need to be retained from professional sources. This article does not provide stimulation frequencies, luminance, or other parameters directly usable for implementation, and makes no safety guarantee for the general population.

### 7. Auditory, tactile, slow cortical potential, and error-related paradigms

It is intended, based on M-021 auditory stimulus-selection paradigm, M-022 tactile stimulus-selection paradigm, M-023 slow cortical potential self-regulation paradigm, and M-024 error-related potential detection paradigm, to organize reading entry points different from typical visual selection.

| Paradigm | Candidate signal background | Content to verify in the formal text |
| --- | --- | --- |
| Auditory selection | Candidate knowledge such as ASSR, ERP, MMN | Stimulus object, task, auditory conditions, and actual decoding |
| Tactile selection | Candidate knowledge such as SEP, ERP | Stimulation location, task definition, perception, and evaluation |
| Slow cortical potential self-regulation | SCP | Training goal, feedback arrangement, recording, and evaluation of change |
| Error-related potential detection | ErrP | Definition of error, event timing, labels, and system response |

The correspondences between the above signals and paradigms still await verification by primary sources, and it is not presupposed that each signal is used in every paradigm. Error-detection research also needs to distinguish actual system errors, user-perceived errors, and experimental labels. Detailed comparison of visual, auditory, and tactile selection is covered by D-07.

### 8. Self-paced control, passive monitoring, and extended tasks

This section is intended to use M-029 self-paced control and no-control-state experimental paradigm, and M-157 experimental tasks and annotation for asynchronous intention detection as topic entry points for synchronous and asynchronous interaction, combined with M-156 gaze-dependent and gaze-independent task design to verify conditions of use.

For asynchronous systems, the focus of verification is intended to be the definition of the no-control state, continuous operating periods, activation, rejection, false triggering, missed detection, and stopping conditions. Specific detection thresholds and control performance must not be interpreted apart from the actual task and research sources.

For M-027 passive cognitive-state monitoring and M-028 neurofeedback training, it is intended to distinguish state estimation from active command control and retain state labels, feedback targets, and the mode of user participation. Detailed cognitive research is organized under R-04 and R-29.

M-025 speech decoding tasks and corpus design, and M-026 continuous motor target-tracking tasks serve as supplementary candidate tasks. They are included as examples only when actual evidence shows that EEG is used and supports the corresponding topic; EEG decoding capability must not be extrapolated directly from studies using other invasive recordings.

### 9. Task-oriented organization of EEG data processing, representation, and decoding

Intended to follow R-10 and R-11, organizing processing and decoding around the research conditions of actual paradigms rather than repeating the complete definitions of all algorithms.

| Stage | Candidate knowledge entry points | Relationships to verify |
| --- | --- | --- |
| Data and events | M-030 through M-036 | Acquisition, synchronization, labels, trials, and quality conditions |
| General processing | M-037 through M-041 | Sampling, filtering, referencing, baseline, and actual order |
| Interference handling | M-042 through M-045; G-034 through G-039 | Sources such as electrooculography and electromyography, and processing conditions |
| Time-domain, frequency-domain, and time–frequency representations | M-051 through M-056 | Task, time windows, signals, and feature definitions |
| Spatial, template, and covariance | M-057 through M-065, M-068 | Actual fitting scope, references, representations, and outputs |
| Traditional and deep models | F/M06, M-081 through M-084, etc. | Inputs, training objectives, and validation protocols |
| Calibration and rejection | F/M08 | Calibration data, session changes, adaptation, and rejection |

Formal examples need to retain the actual scope of preprocessing and feature fitting, verify whether test labels or information unavailable online were used, and clarify whether interfering signals are the object of study, auxiliary inputs, or confounding sources to be excluded.

For extended methods such as self-supervision and foundation models, further elaboration is intended only after reviewed nodes and actual EEG-applicable studies are obtained; state-of-the-art technical capability must not be inferred from model names.

### 10. Output interaction, feedback, and actual system integration

Intended to follow R-12, R-13, and R-15, organizing complete examples from EEG paradigm results to selection confirmation, digital interfaces, motor or rehabilitation execution, and feedback information.

The formal text should distinguish model output, final command, execution result, and user feedback. For tasks such as spelling, environmental operation, and cursor control, confirmation and error recovery should be explained; for training and motor assistance, feedback and execution conditions as well as the scope of research evaluation should be explained.

For system operation, the plan is to verify hardware data flow, software processing, event timing, model updates, actual output, system anomalies, and task results. Different studies may use different architectures; the module structure of one research platform must not be treated as a universal architecture for EEG BCIs.

### 11. Evaluation and evidence from typical studies

It is intended to select candidate metrics suited to actual EEG tasks from the S7 evaluation system, including classification accuracy, balanced accuracy, ITR, false-trigger rate, rejection rate, task success rate, effective communication speed, calibration time, and user experience.

For studies of the same paradigm, target sets, task conditions, sample units, online or offline settings, training and test splits, and comparison bases should be verified. Across different paradigms, single classification scores, stimulus-selection times, or nominal information metrics must not be directly ranked as overall superiority or inferiority.

It is intended to use, as needed, the reviewed content of M-137 through M-146, as well as M-158 BCI Competition IV, M-159 PhysioNet EEG, M-160 SSVEP Benchmark, and M-161 P300 spelling public datasets. Specific data versions, evaluation protocols, and sources are organized in depth under R-21.

### 12. Responsibilities of representative systems, acquisition platforms, and software tools

F/Y02 contains eight candidate objects in total. This section only establishes entry points for example verification and does not claim to have consulted platform documentation or current versions.

| Candidate system or platform | Reading responsibility it is intended to assume |
| --- | --- |
| Y-008 Graz motor imagery BCI research system | Example of tasks, signals, processing, and feedback in motor imagery research |
| Y-009 Wadsworth BCI research system | Paradigms, system configurations, and evaluation evidence of representative studies |
| Y-010 [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000\|BCI2000]] | Actual software versions, data and task modules, and system implementation |
| Y-011 [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenViBE\|OpenViBE]] | Actual workflows, module configurations, and supported research examples |
| Y-012 OpenBCI acquisition platform | Actual hardware versions, recording configurations, and interface documentation |
| Y-013 g.tec intendiX spelling system | Specific spelling system, interaction conditions, and validation materials |
| Y-014 BrainFlow neural data interface | Software versions, device interfaces, and data delivery responsibilities |
| Y-015 MNE-Python neural signal analysis platform | Software versions, analysis pipelines, and reproducible research conditions |

The formal text needs to distinguish research systems, specific products, hardware acquisition platforms, software frameworks, data interfaces, and analysis tools, and must not compare them directly as products at the same level.

Example selection should aim to explain the signal–task–algorithm–interaction relationships. Each example must retain actual sources, versions, research subjects, configurations, and evaluation conditions. There are currently no verified studies and documents, so no separate chapter on representative studies and implementations is set up, and platform history, performance, or current product capabilities are not filled in.

## Current Understanding and Boundaries of Application

This draft has established a topic framework covering EEG signals and recordings, nine non-invasive devices, seventeen candidate experimental paradigms and task designs, data processing, decoding, interaction evaluation, and eight representative system platforms.

Specific EEG physiological sources, signal mechanisms of paradigms, algorithm suitability, platform functions, task performance, safety, and clinical applications still await verification against actual foundational nodes and primary materials. Formal curation does not treat all paradigms within the EEG technical route as mutually substitutable, does not extrapolate invasive research findings directly to EEG, and does not treat the names of research prototypes or commercial platforms as evidence of effectiveness.

## Foundation Nodes and Further Reading

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/G01 recording scales of neural electrical activity | G-005, G-008, and necessary background on recording scales |
| F/G02 rhythms and frequency bands | G-009 through G-016: eight representations |
| F/G03 event-related and evoked signals | G-017 through G-027, G-041: twelve signals |
| F/M01 brain-signal acquisition and localization | EEG-related methods such as M-001, M-011, M-013, and M-014 |
| F/M02 experimental paradigms and task design | M-015 through M-029, M-156, M-157: seventeen candidate methods, screened by EEG applicability evidence |
| F/H01 non-invasive electrophysiological devices | H-001 through H-009: nine devices |
| F/Y02 non-invasive and software platforms | Y-008 through Y-015: eight systems and tools |
| F/C05, F/C06, F/G05, F/M03 through F/M09, F/M12 (supplementary candidates) | Measurement, processing, decoding, execution, and evaluation required for actual EEG implementations |

The above are candidate mappings, not reviewed formal knowledge dependencies. Directions for further reading: R-02, R-06, R-09, R-10, R-11, R-12, R-13, R-14, R-15, R-21, R-26, R-29; D-03, D-06, D-07, D-08, D-09, D-10, D-11. Candidate navigation entries N/T02, N/T05, N/T08.

## References

Editorial basis: BCI Knowledge Base Content Development Master Blueprint v1.0, R-16, N/T02, N/T05, N/T08, and related candidate nodes; Three-Stage Knowledge Organization Principles v1.0; Topic Review Template v0.1; Knowledge Curation Agent Prompt v1.0. The above documents are used to determine scope, classification, and production standards, and are not evidence of scientific or product performance. Reviewed Foundation main texts and related primary materials have not been obtained; no scientific citations or reference list are established at present.
