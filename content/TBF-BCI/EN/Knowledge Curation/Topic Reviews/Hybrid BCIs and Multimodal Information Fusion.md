---
publish: true
type: topic_review
title: "Hybrid BCIs and Multimodal Information Fusion"
description: "Organizes a topic review around the definition of hybrid BCIs, signal sources and responsibilities, multimodal synchronization, fusion locations, verification of independent contributions, and actual interaction boundaries."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Hybrid BCIs and Multimodal Information Fusion

> **Topic introduction:** Organized along information sources and system responsibilities, this topic covers multiple brain signals, auxiliary physiological recordings, environmental information, model fusion, and shared control in hybrid brain–computer interfaces (BCIs). The reading focus is to understand exactly what information a joint system uses, how each input participates in a task, and how a study demonstrates the contribution of brain signals within it.
>
> **Evidence boundary:** This is a deepened structural review draft. Candidate knowledge objects and topic boundaries have been determined according to the master blueprint, but reviewed Foundation main text and original scientific evidence have not yet been obtained. The groupings, interfaces, and review questions below are editorial arrangements, not verified fusion mechanisms, algorithmic advantages, or experimental conclusions.

## Topic Scope and Reading Objectives

This topic focuses on hybrid BCIs and multimodal information fusion, answering four types of reading questions: what sources a system's inputs have; how different sources are aligned in time and task; at which stage an actual implementation combines information; and how to evaluate neural signals, auxiliary inputs, and overall system performance separately.

R-16 to R-18 explain signals and hardware by recording route, R-10 and R-11 explain processing and decoding methods, and R-12 and R-13 cover output execution and feedback adaptation. R-20 centers on relationships among multiple sources of information; it does not repeat complete definitions of individual signals, nor does it classify any multi-sensor system directly as a hybrid BCI.

## Foundational Knowledge Needed for Understanding

Core candidate dependencies are F/C01 Domain Boundaries and Classification, F/G05 Auxiliary Physiological and Artifact Signals, F/M03 Data Acquisition Protocols and Synchronization, and F/M07 Deep Learning and Sequence Decoding. C-005 Hybrid BCI and M-091 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Deep Learning and Sequence Decoding/Multimodal Feature Fusion|Multimodal Feature Fusion]] serve as the concept and method entry points respectively.

Supplemental verification covers brain signals involved in actual studies within F/G01 to F/G04, signal and statistical fundamentals in F/C06, processing and representation methods in F/M04 and F/M05, and data splitting, confounder checks, and ablation evaluation in F/M12.

Formal main text must distinguish physical sensors, signal modalities, analysis features, supervised labels, model inputs, and external control information. Multichannel recordings, multiband features, multitask paradigms, and multiple physical measurement methods cannot substitute for one another merely by count or name.

## Topic Organization Framework

A reading order is adopted: "concept and system boundary → information sources and roles → joint tasks and synchronization → modality-specific processing → information fusion → contribution and reliability verification → online interaction and evaluation."

This order serves to trace actual data flow, not a fixed architecture for all hybrid systems. Formal curation should select real systems to describe where information enters, how it participates in decisions, and where it exits, rather than assembling a nonexistent system from several independent technical names.

## Core Professional Content

### 1. Definition and Organizational Dimensions of Hybrid BCIs

The formal concept, interaction types, control modes, and feedback relations of hybrid BCIs are to be verified from C-001, C-005, and C-004, C-006, C-007. The following are distinct reading dimensions for examining a system:

| Reading dimension | Question to be verified |
| --- | --- |
| Neural recording source | Does it involve one or more brain-signal measurement mechanisms? |
| Task and paradigm | Are different tasks, stimuli, or control paradigms combined? |
| Auxiliary physiological input | Are EOG, EMG, ECG, or movement information used? |
| Models and algorithms | How do multiple features, model outputs, or external priors participate in decisions? |
| Interaction execution | Are environmental sensing, autonomous device control, or other assistive operations introduced? |

These dimensions may overlap and cannot be treated directly as a formal classification of hybrid BCIs. Formal main text should determine, according to the reviewed definition of C-005, which actual systems are hybrid interfaces and which are merely multichannel recordings, multi-feature analyses, or studies with auxiliary sensing.

### 2. Combining Multiple Brain Signals and Multiple Paradigms

Background on joint recording is to be organized from candidate knowledge corresponding to R-16 to R-18. Review scenarios include combining EEG with blood-flow-related measurements, combining different signal representations in implanted recordings, and combining different experimental paradigms under one recording method.

| Candidate reading scenario | Object to be verified |
| --- | --- |
| Different physical measurement mechanisms | Actual measured quantities, sensing configurations, time bases, and task conditions |
| Different representations of the same signal | Whether raw data are shared, feature definitions, and dependencies |
| Combined tasks or paradigms | Labels, task timing, outputs, and decision responsibilities |
| Combined locations or interfaces | Recording locations, data sources, spatial interpretation, and actual configuration |

These are coverage-check scenarios; no verified system instance has been selected. In particular, distinguish multiple features derived from one signal from independent measurement modalities, and do not treat feature count as the number of independent information sources without verifying information dependence.

### 3. Roles of Auxiliary Physiological and Artifact Signals

All seven candidate knowledge objects of F/G05 are included in this section. The focus is not to uniformly remove non-brain signals, but to clarify their role in a specific study.

| Candidate signal | Actual role to be verified |
| --- | --- |
| G-034 Electrooculography (EOG) | Eye-movement artifact recording, auxiliary selection, labels, or model input |
| G-035 Electromyography (EMG) | Movement-related auxiliary measurement, confounder check, or control input |
| G-036 Electrocardiography (ECG) | Physiological state recording, artifact identification, or auxiliary analysis |
| G-037 Motion and inertial sensing signals | Behavioral annotation, device state, motion artifact, or auxiliary control |
| G-038 Respiratory and cardiovascular physiological artifacts | Physiological noise evaluation, state measurement, and signal correction |
| G-039 Power-line and electromagnetic interference signals | Environmental quality checks and artifact handling |
| G-040 Stimulation-evoked recorded artifacts | Stimulus event marking, recording usability, and coordination verification |

The uses listed are reading questions pending verification and do not prove that the corresponding signal can implement any specific function. A signal's role may vary across studies; formal articles should specify whether it actually enters the decoder, is used only for labeling, or is used only for quality control.

Q-003 "How can the contributions of brain activity, EMG, and eye movement to decoding be distinguished?" is the key question entry for this section. Detailed attribution of sources is handled by P-01.

### 4. Sources of Tasks, Labels, and Auxiliary Information

This section builds on M-036 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Data Acquisition Protocols and Synchronization/Training Label Acquisition and Alignment|Training Label Acquisition and Alignment]] and supplements verification of actual task design in F/M02. Each modality should record its acquisition target, data period, label-generation method, and scope of participation in training or inference separately.

Verify whether the target variable comes from task cues, actual behavior, user reports, device state, or other independent measurements. For motor tasks, if a motion sensor both generates labels and enters the model, explain its dual role according to the actual evaluation protocol; for selection tasks, distinguish eye-movement-assisted operation from eye recordings used only to exclude confounders.

These review scenarios do not represent actual experimental results. Formal main text must determine what information a study goal permits; results obtained using external labels or other inputs must not automatically be interpreted as pure brain-signal decoding capability.

### 5. Multimodal Acquisition, Synchronization, and Data Alignment

The seven candidate methods of F/M03 form the main line for data organization.

| Candidate node | Verification focus in multimodal scenarios |
| --- | --- |
| M-030 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Data Acquisition Protocols and Synchronization/Event Triggering and Timestamp Synchronization\|Event Triggering and Timestamp Synchronization]] | Clocks, event sources, and actual alignment basis |
| M-031 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Data Acquisition Protocols and Synchronization/Multimodal Data Synchronization\|Multimodal Data Synchronization]] | Temporal relations among streams, offsets, and change records |
| M-032 Trial Segmentation and Event Annotation | Task phases and observation windows for each modality |
| M-033 Signal Quality Check and Bad-Channel Detection | Quality flags, anomalies, and missing data for each stream |
| M-034 BIDS Neural Data Organization Standard and Application | Modality metadata, extension specifications, and versions |
| M-035 Real-Time Data Stream Interface (LSL) | Actual interfaces, timestamps, and synchronization verification conditions |
| M-036 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Data Acquisition Protocols and Synchronization/Training Label Acquisition and Alignment\|Training Label Acquisition and Alignment]] | Label sources, corresponding periods, availability, and verification |

Formal main text needs to distinguish device recording time, physical event time, time of arrival at the processing program, and time of availability to the model. Timestamp alignment must not be described directly as synchronous occurrence of different physiological processes; specific physiological response relations still require original evidence.

Also verify sampling or update-rate differences, resampling conditions, missing segments, time windows, and information accessible to the online system. Do not set a unified clock precision or permissible delay on your own.

### 6. Modality-Specific Processing and Common Representation

Building on R-10, explain separately how an actual system organizes quality checking, artifact handling, referencing or correction, feature extraction, and input representation for each data stream.

Formal main text needs to retain independent signal definitions, units, processing versions, and time conditions for each modality, rather than interpreting all recordings as features of the same dimension. Verify relevant processing methods in M-037 to M-050 and candidate representations in M-051 to M-068 according to the actual study.

For normalization, spatial transformations, dimensionality reduction, and learned features, determine the fitting data and applicable scope. For multiple representations derived from the same source data, explain their source relation. Information unavailable at test time should not be included in fusion inputs without stating evaluation boundaries.

### 7. Where Fusion Occurs and Its Actual Responsibilities

With M-091 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Deep Learning and Sequence Decoding/Multimodal Feature Fusion|Multimodal Feature Fusion]] as the core, candidate reading entry points are organized by the point of combination in the data flow.

| Editorial reading entry | Actual implementation to be verified |
| --- | --- |
| Data or input-level combination | How are input data represented, aligned, and delivered to a common model? |
| Feature-level combination | How are representations formed, concatenated, or transformed for each modality? |
| Intra-model combination | How do inputs enter shared or separate processing modules? |
| Output or decision-level combination | How are model outputs, scores, and decision rules combined? |
| Execution-level assistance | Is other information used only for command confirmation, constraints, or autonomous execution? |

The above is an editorial decomposition of a system, not a reviewed classification of fusion methods. An actual system may span multiple positions, which must be determined from the original architecture. In particular, environmental-assisted execution and neural-signal feature fusion must not be treated as the same algorithm.

Verify M-081 to M-086 and M-091 in F/M07 as needed, retaining training conditions, input structures, and model versions for the convolution, temporal, representation-learning, or other models actually used. The extended tags on M-085 and M-086 are retained and are not used to infer current foundational model capabilities.

### 8. Information Contribution, Baselines, and Ablation Verification

This section is the key evidence entry for multimodal research. Verify from evaluation methods M-137 to M-143 whether a study established baselines or ablations corresponding to its claims.

| Candidate evaluation question | Evidence to be determined |
| --- | --- |
| Contribution of a single brain signal | Corresponding input conditions, model, task, and independent evaluation |
| Contribution of auxiliary information | Whether auxiliary sources were evaluated separately and the actual results |
| Contribution of combined inputs | Whether combined and single-source conditions are comparable |
| Contribution of model configuration | Whether model structure, training data, or tuning conditions differed |
| Contribution of external priors or auxiliary control | Actual role of other information in task outcomes |
| Uncertainty of evaluation results | Statistical units, samples, intervals, and actual limitations |

This table does not require all studies to adopt the same ablation scheme. Formal curation should state which comparisons a study actually provided, what contribution interpretations they support, and which contributions remain indistinguishable.

A combined model scoring higher than a single-source model alone does not justify inferring independence, complementarity mechanisms, or clinical value of the two information types; such interpretations must correspond to comparable conditions and original sources.

### 9. Data Leakage, Confounders, and Validation Splits

M-137, M-138, M-139, and M-140 are the focus for verifying whether different modalities were trained and evaluated under the same subject, session, trial, or time-period splits.

Priority review items include overlap between label sources and inputs, overlapping windows, repeated samples across modalities, fit scope of feature transformations, external priors, and information availability time. For studies using motion, EMG, or eye-movement inputs, distinguish permitted auxiliary information from confounders affecting attribution to brain signals according to the study goal.

If the goal is to evaluate an overall hybrid system, auxiliary-input contributions should be described under system conditions; if the goal is to demonstrate independent decoding of specific neural information, evidence requirements should be verified separately according to the actual study claim.

### 10. Missing Modalities, Asynchronous Operation, and Calibration Burden

M-092 to M-100 in F/M08 Calibration, Generalization and Adaptation are supplemented to examine unavailability of a single data source, quality degradation, session changes, and model updates under actual operating conditions.

Formal main text needs to record whether the system actually supports missing inputs, how anomalies are detected, when rejection or recalibration occurs, and the corresponding verification conditions. Having multiple model inputs does not imply reliable operation when any one input fails.

For asynchronous interaction, verify task definitions and no-control states in M-029 and M-157, clarifying whether each input participates simultaneously in activation, confirmation, and stopping. Specific thresholds, failure strategies, and recovery conditions must be supported by actual system materials.

For long-term use, separately record preparation, repeated wearing, calibration, synchronization, and maintenance conditions for multiple sensors. Cross-day and cross-subject generalization is further organized by P-04.

### 11. Multi-Source Information in Shared Control and Actual Interaction

Necessary background is drawn from C-078 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Shared Control|Shared Control]], M-104 Shared Autonomy Control Algorithms and Assistance Strategies, and R-12 to organize the responsibilities of multiple information sources in command formation and device execution.

For example, formal instances should separately explain whether brain signals determine the target, whether other sensors provide environmental state, whether autonomous device functions handle action planning, and whether the user can confirm or cancel operations. These are system questions pending verification, not specific robot-control schemes.

Evaluation must retain model outputs, final commands, actual device actions, assistive control, and task results simultaneously. Overall performance with environmental sensing or autonomous execution must not be attributed entirely to neural information.

Detailed comparison of control methods is handled by D-15, and user autonomy and cognitive load are further organized by P-07.

### 12. Tracing Evidence Back from an Actual Fusion Architecture

One real study is planned as the unit for organizing the following information: research object and task; brain signals and auxiliary data; synchronization and quality; processing and representation of each input stream; fusion location; model output and execution; independent contributions and overall evaluation; limitations and long-term use conditions.

Formal instances must be supported by reviewed nodes and original studies, keeping system version, experimental conditions, and results aligned. Corresponding materials have not been obtained, so the separate representative-studies and implementations section is omitted, and no typical hybrid system or experimental metrics are fabricated.

## Current Understanding and Applicability Boundaries

This draft establishes a reading framework spanning the definition of hybrid interfaces, seven auxiliary physiological and artifact signals, seven data-acquisition and synchronization methods, fusion locations, contribution verification, and real interaction.

The mechanisms of specific fusion methods, independent contributions of each modality, joint performance, robustness to interference, or long-term use advantages cannot yet be verified. Formal curation should distinguish auxiliary signals, confounder sources, fusion inputs, and execution information, and must not infer performance improvement from the mere presence of multiple modalities. Lack of evidence in the knowledge base does not mean the research direction lacks scientific studies.

## Foundation Nodes and Further Reading

| Candidate group | Knowledge it is intended to cover |
| --- | --- |
| F/C01 Domain Boundaries and Classification | C-005 and related interaction modes |
| F/G05 Auxiliary Physiological and Artifact Signals | G-034 to G-040: seven signals |
| F/M03 Data Acquisition Protocols and Synchronization | M-030 to M-036: seven methods |
| F/M07 Deep Learning and Sequence Decoding | M-091 and actual fusion models |
| F/G01 to F/G04 (supplementary candidates) | Brain signals involved in actual studies |
| F/M04, F/M05, F/M08, F/M12 (supplementary candidates) | Modality processing, features, adaptation, baselines, and evaluation |
| F/C07, F/M09, F/Q01 (supplementary candidates) | Shared control and attribution of signal sources |

The above are candidate dependencies; formal node main text and review records have not been obtained. Further reading directions: R-10, R-11, R-12, R-15, R-16, R-18, R-21; D-09, D-14, D-15; P-01, P-04, P-07. Candidate navigation entries N/T03 and N/T06.

## References

Editorial basis: R-20 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and related candidate nodes; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above serve only scope and organizational conventions and are not scientific evidence. Reviewed Foundation main text and original studies have not been obtained, so no fabricated citations or scientific reference table are generated.
