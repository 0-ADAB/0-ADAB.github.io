---
publish: true
type: topic_review
title: "MEG, fNIRS, fMRI and fUS Brain-Computer Interfaces"
description: "Organizes the magnetoencephalography, near-infrared spectroscopy, functional magnetic resonance imaging, and functional ultrasound BCI topic around measured physical quantities, sensors and recording conditions, data processing, task decoding, and research boundaries."
aliases: []
review_status: draft
agent: GPT-6.2
---

# MEG, fNIRS, fMRI and fUS Brain-Computer Interfaces

> **Topic Guide:** Starting from candidate measurement mechanisms beyond EEG, this topic separately organizes the signal objects, hardware, and task studies of magnetoencephalography (MEG), functional near-infrared spectroscopy (fNIRS), functional magnetic resonance imaging (fMRI), and functional ultrasound imaging (fUS). The reading focus is on distinguishing neural activity, actual physical measurements, analytical representations, and interaction outcomes, rather than treating different technologies as versions of the same signal with different precision.

> **Evidence Boundary:** This document is an in-depth structural review draft. Candidate measurement mechanisms and reading scope are determined according to the Master Blueprint; reviewed Foundation main texts and primary scientific evidence have not yet been obtained. It does not provide verified spatiotemporal resolution, response latency, device performance, clinical suitability, or technology maturity rankings.

## Scope of the Topic and Reading Objectives

This topic concerns the measurement basis and system application boundaries of MEG, fNIRS, fMRI, and fUS in brain–computer interface (BCI) research. The core reading goal is to identify what each technology actually measures, how sensors, data, and research tasks are organized, and what evidence supports the brain-activity associations and actual interaction capabilities reported by studies.

This article is not a general neuroimaging textbook and does not comprehensively cover purely diagnostic imaging, basic neuroimaging analysis, or instrument design. Only candidate content related to brain-information interaction, state awareness, neurofeedback, and similar matters is included in the text. Extended optical recording is marked separately and is not mixed into one category with the four main measurement routes.

R-06 covers the physics and materials foundations of measurement; R-08 covers signals and neural foundations; R-09 through R-11 cover acquisition, processing, and decoding; and D-02 covers a contextualized comparison of electrical, magnetic, optical, hemodynamic, and ultrasound measurements.

## Foundational Knowledge Required for Understanding

With F/C05 measurement physics and materials, F/G04 magnetic, hemodynamic, and optical signals, F/M01 brain-signal acquisition and localization, and F/H03 non-electrophysiological sensors as core dependencies.

The intention is to organize the physical background of each route from C-049 light absorption and scattering, C-050 modified Beer–Lambert law, C-051 blood-oxygen-level-dependent (BOLD) effect, C-052 biomagnetism, C-053 ultrasound Doppler effect, and C-123 spatial resolution and temporal resolution; supplementary verification covers C-019 neurovascular coupling and F/C06 signal and statistical foundations.

The formal text needs to distinguish physical quantities, neurophysiological interpretations, measurement-system outputs, features, and model targets. The corresponding mechanisms and mathematical relationships should be supported by the respective reviewed nodes and primary evidence.

## Organizing Framework for the Topic

Adopt the reading order "measurement objects and mechanisms → sensors and recording configurations → signal organization and interference → tasks and decoding → online interaction and evaluation → boundaries of technical applicability."

The four routes are developed separately, followed by a discussion of cross-route evaluation definitions. This structure is not a unified signal-formation model for the four technologies, nor does it imply that they share the same physiological sources, spatiotemporal characteristics, or deployability conditions.

## Core Professional Content

### 1. Knowledge objects of the four measurement routes

| Candidate route | Physical basis | Candidate signal | Methods and devices |
| --- | --- | --- | --- |
| MEG | C-052 biomagnetism | G-028 neuromagnetic signals | M-006; H-022 SQUID, H-023 OPM |
| fNIRS | C-049, C-050 optical measurement foundations | G-029 concentration changes of oxygenated and deoxygenated hemoglobin | M-007; H-024 light sources and photodetectors |
| fMRI | C-051 BOLD | G-030 BOLD fMRI signals | M-008; H-025 magnets and radiofrequency coils |
| fUS | C-053 ultrasound Doppler effect | G-031 cerebral blood flow and blood volume signals | M-009; H-026 functional ultrasound transducers |

This table is a candidate association mapping in the Blueprint, not a complete physical explanation that has been established. The formal text should explain item by item what mechanistic evidence is required between neural activity and the measured physical quantities, and how the actual instrument output is processed and interpreted.

For blood flow, blood oxygen, and optical measurements, it is intended in particular to verify neurovascular coupling and other physiological influences; for MEG, to verify biomagnetism and actual sensor measurement conditions. Not all non-electrophysiological measurements are to be classified as the same kind of indirect hemodynamic signal.

### 2. MEG: neuromagnetic signals and sensor configurations

With G-028, M-006, and C-052 as the core, the intention is to organize reading from the definition of neuromagnetic signals, actual physical measurement, and recording configurations.

The formal text should verify the definition of the measured magnetic field, sensor spatial configuration, reference and environmental conditions, evidence for association with neural activity, and the analytical methods used to move from sensor data to interpretation of brain activity. Content involving localization of signal sources must retain the model and measurement conditions; sensor locations must not be equated directly with signal sources.

H-022 SQUID magnetoencephalography sensors and H-023 optically pumped magnetometers (OPMs) are intended as two device reading entry points. Verify separately the specific system version, sensing principle, actual layout, environmental control, conditions of use, and research evaluation. Do not infer the spatial resolution, motion tolerance, or wearability of an entire system from the name of a type of sensor.

M-048 magnetoencephalography environmental noise suppression is a supplementary candidate processing node. Formal articles need to explain the specific interference sources, processing methods, and evaluation of the processed data, and must not provide unsourced noise levels or universal configurations.

### 3. MEG task research and interaction boundaries

It is intended to treat motor, sensory, stimulus-selection, or other MEG tasks as research directions to be screened. Specific examples are included only when reviewed foundational nodes or actual sources support an MEG implementation.

For actual studies, the user task, observation time, model inputs, prediction targets, whether output is online, whether feedback exists, and the evaluation method need to be specified. Neuromagnetic activity research, offline task classification, and BCI systems with actual interactive functions should be distinguished.

If a study uses a specific laboratory environment or sensor layout, the actual conditions must be retained; results from research prototypes must not be directly generalized to home or daily use. Typical MEG BCI systems and their performance are not fabricated in this draft.

### 4. fNIRS: optical measurement and hemoglobin-related representations

With C-049, C-050, G-029, M-007, and H-024 as candidate cores, the plan is to organize the chain of interpretation from light sources and light propagation to detector output and hemoglobin-related signals.

| Reading stage | Content to verify in the formal text |
| --- | --- |
| Optical measurement | Actual light sources, wavelengths, detection, and measurement configurations |
| Tissue propagation | Light absorption, scattering, and applicable conditions of actual models |
| Concentration-change estimation | Variables, assumptions, and outputs of the modified Beer–Lambert law |
| Physiological interpretation | Neurovascular coupling, systemic physiological activity, and other influences |
| Spatial configuration | Light-source and detector positions, measurement channels, and research subjects |

Formal articles must explain, using specific method definitions, the difference between optical observations and concentration estimates, and distinguish actual measured quantities, estimated quantities, and the neural activity of interest to researchers. A definite neural intention cannot be asserted solely on the basis of hemoglobin concentration changes.

Quantitative content concerning measurement depth, spatial resolution, timing of signal changes, and instrument configuration must be verified by real evidence. This draft does not provide universal parameters or derivations of formulas.

### 5. fNIRS data quality, tasks, and models

M-047 short-separation channel regression of hemodynamic signals and physiological noise correction, G-037 motion and inertial sensor signals, and G-038 respiratory and cardiovascular physiological interference are intended as supplementary dependencies.

The formal text needs to verify separately recording quality, motion-related effects, auxiliary physiological measurements, short-separation channel configuration, correction models, and evaluation of the residual signal. A denoised signal must not be automatically assumed to originate entirely from the target brain activity.

It is intended to explain, according to the specific study, task timing, the time window of model inputs, state or class labels, training and testing conditions, online updates, and interaction output. The impact of the temporal characteristics of hemodynamic signals on task design must be supported by primary evidence; response-time figures are not given apart from the device and task.

Where combined EEG and fNIRS studies exist, they are intended to connect with R-20, separately recording each modality's sources, synchronization and fusion methods, and evaluation of independent or joint contributions. Results from a single modality and from a hybrid system cannot be directly interchanged.

### 6. fMRI: BOLD signals and imaging conditions

With C-051, G-030, M-008, and H-025 as the core, the intention is to organize the actual objects of observation in BOLD fMRI, MRI hardware, and imaging recording conditions.

The formal text needs to explain the definition of the specific BOLD signal, the relationship between imaging data and analytical variables, neurovascular background, and physiological conditions affecting interpretation. For magnets and radiofrequency coils, the plan is to verify actual system responsibilities, imaging configurations, research subjects, and limitations, without interpreting hardware specifications directly as BCI information-transfer capability.

The spatial and temporal conditions section is intended to distinguish the actual definitions of image acquisition, data reconstruction, signal representation, model output, and feedback update. Each performance figure needs to correspond to a specific study and imaging protocol.

This draft does not provide MRI operating parameters, device settings, safety screening, or medical examination recommendations; the boundaries of related equipment use are subject to professional sources and actual studies.

### 7. fMRI online decoding and neurofeedback

It is intended to establish reading entry points around real-time imaging data processing, state- or task-related decoding, neurofeedback, and actual feedback presentation. Representative cases are included only after obtaining research evidence directly related to brain-information interaction.

| Candidate stage | Actual information to verify |
| --- | --- |
| Data acquisition | Actual images and recording timing, tasks, and events |
| Online processing | Available data, analyzed regions or representations, and processing conditions |
| Decoding | Model targets, training labels, outputs, and evaluation |
| Feedback | Feedback information, presentation mode, updating, and participation conditions |
| Research results | Actual definitions of neural activity, task performance, or clinical outcomes |

It is necessary to distinguish the research goals of offline brain-state identification, real-time neurofeedback, and external device control. If a study demonstrates only a certain activity-regulation or classification capability, it should not automatically be extended into conclusions of complete functional interaction or clinical effectiveness.

For studies with feedback training, verify feedback conditions, user learning, and interpretation of results together with R-13, R-19, and R-04.

### 8. fUS: ultrasound measurement and cerebral blood-flow-related signals

The core is intended to be C-053 ultrasound Doppler effect, G-031 functional ultrasound cerebral blood flow and blood volume signals, M-009 functional ultrasound imaging, and H-026 functional ultrasound transducers.

The formal text needs to determine the actual ultrasound measurement modality, transducer configuration, objects of measurement, blood-flow- or blood-volume-related representations derived from data, and evidence for association with neural activity. Measured physical quantities, analytical estimates, and task-related variables should be distinguished; functional ultrasound readout and focused ultrasound neuromodulation must not be conflated as the same process.

It is intended to verify the animal or human subjects, measurement locations, interface conditions, data processing, research tasks, and actual validation stage of specific experiments. Recording capability in one type of experimental subject cannot be used to infer non-invasive, long-term, or daily-use capability in humans.

fUS is one of the main measurement routes in this article, but the research stage and clinical translation status of its different implementations still await verification by specific evidence. No judgment on the latest developments or maturity is given in this draft.

### 9. fUS decoding research and system validation

This section is intended to organize functional ultrasound BCIs according to the data chain of actual studies: recorded data, blood-flow-related representations, task or behavioral labels, decoding targets, system outputs, and evaluation.

The formal text needs to verify whether a study uses offline analysis or online interaction, whether actual feedback exists, what the task output is, and how model performance is evaluated. For the spatial scope, temporal resolution, signal processing, and hardware conditions in a study, the original definitions and actual data must be retained.

If a study includes independent neural signals or behavioral recordings, the plan is to determine whether this information is used for labels, confound screening, independent validation, or model input, and not to attribute the joint results of a multimodal system to the contribution of a single fUS signal.

At this stage, no reviewed specific system nodes or primary papers have been obtained, so research examples, decoding results, or clinical applications are not fabricated.

### 10. Extended optical recording and boundaries with adjacent technologies

The Blueprint's F/G04, F/M01, and F/H03 also list the following extended candidate objects:

| Extended node | Reading boundary to be retained |
| --- | --- |
| G-032 Optical signals of neural calcium activity | Actual indicated object, experimental conditions, and interpretation of observations |
| G-033 Optical signals of neural voltage | Recording object, measurement mechanism, and research scope |
| M-010 Calcium imaging and optical voltage recording | Actual research subjects, technical routes, and applicable limitations |
| H-027 Optical neural recording probes | Device structure, recording configurations, and experimental uses |

The above are explicitly extension items and are not included in the unified performance comparison of the four main routes. The formal text provides brief explanations only when the corresponding reviewed content has been obtained and has a direct reading relationship with this topic.

Although optical recording and fNIRS both involve optical measurement, the specific objects measured and their mechanisms still need to be verified separately; functional ultrasound recording and focused ultrasound neuromodulation should also be organized separately as readout and write-in. The latter is discussed further in R-19.

### 11. Data organization, temporal conditions, and multimodal connections

It is intended to establish common reading questions for the four routes from the knowledge in F/M03 on synchronization, event annotation, label alignment, data organization, and real-time data streams.

| Review dimension | Conditions to be retained |
| --- | --- |
| Time | Original acquisition instants, processing windows, model output, feedback, and task timing |
| Space | Sensor configurations, spatial definitions of images or channels, localization, and analysis scope |
| Data representation | Raw instrument data, processed signals, features, and model inputs |
| Quality | Environmental interference, physiological influences, motion, missing data, and related evaluations |
| Joint measurement | Actual responsibilities of other modalities, synchronization, fusion, and contribution analysis |

The temporal responses, sampling or imaging cycles, and system update rates of different routes should be defined item by item. End-to-end interaction speed must not be inferred directly from an acquisition timing parameter. Where cross-route timing comparisons are made, the start and end points, processing methods, and evaluation task must be specified.

Detailed data processing and fusion are organized under R-10 and R-20; this section does not add a unified acquisition protocol.

### 12. Contextualized evaluation and research boundaries

It is intended to organize comparison conditions according to actual research claims rather than to construct a composite technology score.

| Evaluation direction | Content to verify in the formal text |
| --- | --- |
| Physical measurement | Measured objects, sensing mechanisms, instruments, and experimental conditions |
| Association with neural information | Tasks, evidence for physiological mechanisms, and interpretation by sources |
| Space and time | Definition of resolution, measurement conditions, and actual temporal sequence |
| Decoding performance | Target variables, data splits, units of analysis, and results |
| Online interaction | Outputs, feedback, operating time, and anomalies |
| Use and translation | Environmental requirements, burden, research subjects, and long-term evidence |

D-02 covers direct or contextualized comparisons of different physical measurement technologies. This topic does not infer overall superiority from technology names or a single metric.

Representative studies must correspond to actual sources, research stage, subjects, tasks, and measurement configurations. Primary texts are currently lacking, so a separate chapter on representative studies and implementations is not established for now.

## Current Understanding and Boundaries of Application

This draft has established a candidate reading framework for the four routes of MEG, fNIRS, fMRI, and fUS, covering all six related signal and six sensor candidate objects in F/G04 and F/H03, and explicitly marking extended optical recording.

Specific physical mechanisms, signal interpretation, quantitative metrics, online interaction capability, and research maturity still await scientific verification. Formal curation must distinguish brain-activity measurement, signal analysis, decoding validation, and genuine brain–computer interaction, retaining actual interfaces, experimental subjects, and research conditions. Laboratory research, clinical application, and widespread deployment must not be conflated.

## Foundation Nodes and Further Reading

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/C05 measurement physics and materials | Physical mechanisms and resolution concepts such as C-049 through C-053 and C-123 |
| F/G04 magnetic, hemodynamic, and optical signals | G-028 through G-033: four main routes and extended signals |
| F/M01 brain-signal acquisition and localization | M-006 through M-010: acquisition methods and extended recording |
| F/H03 non-electrophysiological sensors | H-022 through H-027: six candidate sensors |
| F/C02, F/C06 (supplementary candidates) | C-019 neurovascular coupling and signal statistical foundations |
| F/G05, F/M03, F/M04 (supplementary candidates) | Auxiliary physiological signals, synchronization, and processing methods such as M-047 and M-048 |
| F/M07, F/M12 (supplementary candidates) | Fusion, models, and validation conditions for actual tasks |

All of the above are Blueprint candidate mappings; formal documents and review status have not yet been verified. Directions for further reading: R-06, R-08, R-09, R-10, R-11, R-13, R-19, R-20, R-29; D-02, D-09; P-01. Candidate navigation entries N/T02 and N/T03.

## 关键文献与资料

Editorial basis: BCI Knowledge Base Content Development Master Blueprint v1.0, R-18 and corresponding candidate nodes; Three-Stage Knowledge Organization Principles v1.0; Topic Review Template v0.1; Knowledge Curation Agent Prompt v1.0. The above documents do not constitute scientific evidence for physical mechanisms or technical performance. Reviewed Foundation main texts and primary studies have not yet been obtained; no scientific citations or reference list are established for now.
