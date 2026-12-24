---
publish: true
type: topic_review
title: "S3 Systematic Review of Neural Signal Preprocessing and Feature Engineering"
description: "Uses the data flow and quality control as the main thread to organize the systems topic of neural signal synchronization, preprocessing, artifact identification, feature representation, and model inputs."
aliases: []
review_status: draft
agent: GPT-6.2
---

# S3 Systematic Review of Neural Signal Preprocessing and Feature Engineering

> **Topic Guide:** Starting from the acquired data delivered by S2, this topic builds the systems reading framework of S3 around how data enter preprocessing, which interferences need to be identified, how representations required by models are organized, and how the information retained during processing is verified.

> **Evidence Boundary:** This document is an in-depth structural review draft. The Master Blueprint provides candidate knowledge objects and the topic scope; reviewed Foundation main texts and scientific sources have not yet been obtained. The processes, classifications, and review questions below are editorial organization, not verified signal-processing mechanisms, algorithm performance, or clinical conclusions.

## Scope of the Topic and Reading Objectives

The core organizational object of S3 is the data processing and quality control of neural signals before they enter a model. This topic carries forward the acquisition configurations, channel, and timing information of R-09 and provides R-11 with a reading entry point for data and representations. Readers should be able to trace the actual data flow to determine the relationships among raw recordings, processing operations, training labels, and model inputs, and to judge what evidence is needed to interpret processing effects.

Mathematical definitions and derivations are covered by R-05 and foundational nodes, and contextualized comparisons of specific methods by D-09 and D-10. This topic does not set uniform sampling rates, filter bands, window lengths, artifact decision thresholds, or feature configurations, and does not stipulate that all BCIs must use explicit handcrafted features.

## Foundational Knowledge Required for Understanding

With the concepts of sampling, aliasing, signal-to-noise ratio, time–frequency representation, stationarity, correlation, coherence, and phase and amplitude in F/C06 as mathematical background; auxiliary physiological and interference signals in F/G05 as quality-control background; and the synchronization, event, and label knowledge of F/M03 as data-organization background.

When understanding this topic, a distinction should be drawn among raw observed quantities, transformed signals, features used by models, and labels defined by researchers for tasks. The specific definition and relationships of each object must be supported by reviewed nodes and sources.

## Organizing Framework for the Topic

Adopt the following editorial reading order:

1. Check the raw recordings and task metadata.
2. Check timing, events, trials, and training labels.
3. Organize preliminary quality checks and preprocessing operations.
4. Discuss artifacts and specialized processing according to measurement modality.
5. Organize temporal, frequency, spatial, and population features.
6. Verify data splits, transformation fitting, and online implementation.
7. Specify the inputs and quality information delivered to S4.

This is a reading order for reviewing actual systems, not a fixed processing pipeline for all systems. The formal text should obtain from the specific implementation the actual order, inputs and outputs, and dependencies of each operation.

## Core Professional Content

### 1. Identity and temporal organization of raw data

The data-processing section is intended to begin with the identity of the recorded objects rather than directly listing filters and algorithms. It is necessary to determine signal types, channel names and locations, units, sampling conditions, referencing, processing already performed in the device, event markers, and auxiliary sensor recordings.

F/M03 provides the complete candidate chain:

| Candidate node | Core question intended to be organized |
| --- | --- |
| M-030 Event triggering and timestamp synchronization | Where are event times generated, which clock is used, and how is alignment verified? |
| M-031 Multimodal data synchronization | How are the time bases, latencies, and alignment records of each data source retained? |
| M-032 Trial segmentation and event annotation | How are trial onset and offset, baseline, and task stages defined? |
| M-033 Signal quality checking and bad-channel detection | What are the objects of inspection, criteria, anomaly records, and subsequent handling? |
| M-034 BIDS neural data organization specification and application | Which version and data extensions are adopted, and how are metadata recorded? |
| M-035 Real-time data-stream interface (LSL) | What are the actual stream configuration, timing records, and data delivery conditions? |
| M-036 Training-label acquisition and alignment | Do labels come from cues, behavior, device state, or manual annotation, and how are they verified? |

The formal text needs to explain separately the temporal meanings of cue presentation, task occurrence, behavioral measurement, and data annotation, and must not assume they are inherently identical. For continuous-control tasks, the plan is to focus on verifying alignment between neural recordings and movement trajectories; for stimulus-selection tasks, on verifying stimulus identity and event timing; for speech tasks, on verifying the corpus, annotations, and temporal correspondence.

### 2. Preliminary quality checks and data usability

Quality checking is intended to describe problems first and then organize handling options. Based on M-033 and M-045, the plan is to verify channel anomalies, missing segments, trial quality, and related inspection records, and to determine which recordings are retained, removed, interpolated, or separately annotated.

Review needs to distinguish three objects: whether raw recordings meet expected acquisition conditions, whether processed recordings meet analytical needs, and whether model inputs are consistent with the planned task and evaluation conditions. The rationale for each processing step and data coverage information should be retained; visually smoother data or higher model scores must not be the sole evidence of quality.

The formal text also needs to specify whether quality checks apply consistent rules across classes, participants, sessions, and experimental conditions, and to record data that cannot be recovered and its impact on subsequent analyses.

### 3. Common signal transformations and interpretation of parameters

It is intended, based on M-037 through M-041, to organize operations related to sampling, frequency selection, referencing, and baseline.

| Candidate operation | Inputs and conditions to verify | Outputs and limitations to verify |
| --- | --- | --- |
| Antialiasing filtering and resampling (M-037) | Raw sampling conditions, frequency range of interest, order of implementation | New sampling conditions, temporal correspondence, and evidence of information retention |
| Digital band-pass and notch filtering (M-038) | Filtering purpose, type, and frequency and phase conditions | Frequency response, temporal response, edge handling, and online applicability |
| Common-average and bipolar referencing (M-039) | Channel composition, original reference, and spatial layout | New reference definition, channel meaning, and comparability |
| Surface Laplacian transform (M-040) | Electrode locations and spatial computation method | Definition of the output representation and boundaries of interpretation |
| Baseline correction and detrending (M-041) | Baseline period, trend definition, and task events | Basis of the transform, units of the result, and retention of task-related information |

The formal text should explain, according to the acquisition modality and task, why a transformation is used, how its output enters subsequent analyses, and whether the study verified the expected effect. Parameters, mathematical definitions, algorithm versions, and causality must be verified; method names must not substitute for configuration descriptions.

Online processing requires separate verification of what data range is available at the current instant, processing latency, initialization state, and boundary handling. Whether future samples used in offline analysis, bidirectional processing, or statistics computed over an entire segment can be used in real-time scenarios should be treated as a separate review question.

### 4. Auxiliary physiological signals, interference sources, and role distinctions

The seven knowledge objects in F/G05 are electrooculography (EOG), electromyography (EMG), electrocardiography (ECG), motion and inertial sensor signals, respiratory and cardiovascular physiological interference, power-line and electromagnetic interference, and stimulus-evoked recording artifacts.

These objects should not all be written as noise to be removed in curation. The formal text must determine whether, in a specific task, a signal is defined as an interference source, an auxiliary measurement, a quality marker, or a valid input to a hybrid interface.

For example, when reviewing a motor-intention study, it is necessary to verify whether electromyographic and motion-sensor data were recorded, how they participated in labeling or assisted control, and what evidence the study used to distinguish information related to brain activity from information from other sources. When reviewing a system in which stimulation and recording coexist, it is necessary to verify the correspondence between stimulation events and recording anomalies, the processing conditions, and the usability of the residual data.

These are examples of evidence organization, not actual experimental results. Synthesis of evidence for source attribution is left to P-01, and mixed-signal inputs to R-20.

### 5. Artifact handling and quality evaluation

It is intended to organize M-042 through M-046 according to the actual objects and processing conditions of each method, rather than directly ranking denoising capability.

| Candidate method | Conditions to verify | Evaluation to verify |
| --- | --- | --- |
| Independent component analysis for artifact removal (ICA) | Input data, decomposition, and rules for identifying components | Basis for component selection, reconstructed signal, and retention of related information |
| Artifact subspace reconstruction (ASR) | Calibration data, algorithm version, and anomaly criteria | Scope of reconstructed or excluded data and task conditions |
| Eye-movement and electromyographic artifact regression | Auxiliary recordings, alignment, and regression configuration | Evaluation of target interference and residual signals |
| Bad-channel interpolation and trial rejection | Criteria for bad channels and trials, missing positions | Data coverage, interpolation scope, and sample changes |
| Stimulation-artifact suppression | Stimulation and recording configurations, timing, and processing windows | Residual artifacts, usable signal periods, and limitations |

The formal text is intended to organize artifact-handling effects, retention of the target signal, downstream task evaluation, and actual operating conditions together, without automatically interpreting improvement in a single metric as an overall improvement in preprocessing quality. Quantitative results and direct comparisons of individual techniques must be covered by D-09 under comparable conditions.

### 6. Specialized processing for different recording modalities

S3 does not refer only to scalp EEG processing. In addition to common transforms and artifact handling, the Blueprint lists four specialized methods that need to be organized separately:

- M-047 Short-separation channel regression and physiological noise correction for hemodynamic signals: verify recording configuration, channel definitions, auxiliary physiological information, and output quantities.
- M-048 Environmental noise suppression for magnetoencephalography: verify sensor types, environmental conditions, reference measurements, and processed data.
- M-049 Spike detection and spike sorting: verify detection objects, sorting criteria, unit identification, and quality evaluation.
- M-050 Threshold-crossing counting: verify threshold definitions, counting windows, channel conditions, and output representations.

This section needs to explain separately the processing objectives and output meanings of different recording modalities, and must not describe spike sorting, threshold counting, EEG frequency-domain analysis, and hemodynamic correction as interchangeable steps of the same kind. Specific scientific mechanisms and implementation details are left to the corresponding foundational nodes.

### 7. Feature engineering: from processed data to representations

The organizing center is intended to be the information expressed by model inputs, fully covering the eighteen candidate methods of F/M05.

| Representation direction | Candidate nodes | Interpretive relationships to verify |
| --- | --- | --- |
| Temporal statistics | M-051 | Statistical windows, variables, units, and task conditions |
| Frequency domain and time–frequency | M-052 FFT and Welch; M-053 STFT; M-054 wavelets; M-055 band power and envelope | Definitions of frequency, time, amplitude, or power and estimation conditions |
| Event-related | M-056 ERP amplitude and latency | Event alignment, time windows, peaks, or other estimation conventions |
| Spatial and task-related transforms | M-057 CSP; M-058 FBCSP; M-061 TRCA; M-062 xDAWN | Input channels, task information, fitting conditions, and output components |
| Reference and correlation representations | M-059 CCA; M-060 FBCCA | Reference signal or variable sets, correlation definitions, and output uses |
| Covariance and low-dimensional representation | M-063 covariance and Riemannian geometry; M-064 PCA; M-067 low-dimensional latent representations of populations | Definitions of matrices or latent variables, transformation conditions, and interpretation |
| Feature management | M-065 feature selection and normalization | Selection criteria, scope of statistic estimation, and preservation of transforms |
| Spiking statistics | M-066 neural firing rate and time binning | Recorded objects, time windows, and definitions of counts or rates |
| Phase and connectivity | M-068 phase and functional connectivity features | Statistics used, signal conditions, and interpretive boundaries of associations |

The formal text needs to link each representation with input data, the research task, and the interface to subsequent models. For methods that simultaneously serve feature transformation and discrimination, their roles in S3 and S4 should be verified according to the actual implementation; they must not be forced into a single processing layer.

### 8. Task-driven examples of processing-chain organization

The following three are editorial routes for reviewing coverage of candidate knowledge; they are not validated or recommended processing recipes.

| Reading scenario | Stages to verify | Key review questions |
| --- | --- | --- |
| Motor-imagery EEG | Events and trials, interference checks, frequency or spatial representations, classification inputs | What is the task rationale for the chosen representation, and do transforms use only permitted data? |
| Stimulus-selection EEG | Stimulus timing, reference signals or event-related representations, candidate-target inputs | Are stimulus identity, timing, and labels consistent, and is the meaning of outputs clear? |
| Intracortical continuous control | Recording quality, spikes or threshold counts, time binning, continuous-state inputs | How are unit or channel identity, temporal alignment, and model-input updates recorded? |

Reviewed specific examples may be selected for formal articles to explain the inputs and outputs, parameters, sources, and applicable boundaries of each operation throughout. Complete primary materials for examples are not currently available, so the chapter on representative studies is omitted.

### 9. Data splits, fitting scope, and leakage screening

It is intended to supplement verification of M-137 through M-140 in F/M12 to explain how operations in S3 that require learning parameters connect with training, validation, and testing.

Formal curation should record whether each processing step is a fixed transform or requires parameter estimation; the participants, sessions, trials, or time segments used for fitting; whether evaluation data processing depends on their own labels or other information not permitted by the study plan; and whether hyperparameter selection and final evaluation are separated.

In particular, the plan is to examine overlapping windows, cross-session normalization, feature selection, spatial-filter fitting, sample-rejection rules, data augmentation, and related processing conditions. For systems intended for real-time use, verify whether offline evaluation uses data that would be unavailable in the online stage. Whether each item constitutes leakage and its impact should be judged according to the actual evaluation protocol and sources.

### 10. S3 data delivery to S4

This section uses an editorial interface checklist to help readers understand the sources of model inputs, rather than adding a formal data specification.

| Information item | Content to verify in examples |
| --- | --- |
| Input form | Raw or processed sequences, feature vectors, matrices, or other representations |
| Dimensions and units | Channels, time, frequency, feature order, and numerical definitions |
| Temporal information | Window boundaries, update period, label alignment, and availability time |
| Transform records | Methods, parameters, versions, fitting scope, and transform state |
| Quality information | Bad channels, missing data, artifact markers, processing failures, and applicable conditions |
| Evaluation boundaries | Data splits, available information, and online–offline differences |

Actual processed data, model inputs, and task labels must be verified through real systems or experimental materials. End-to-end organization of cross-layer latency and buffering is left to R-15.

## Current Understanding and Boundaries of Application

This draft has established a complete candidate reading framework from recording identity, timing, quality checks, and signal processing to specialized artifact control, features, and model inputs. The specific mathematical mechanisms of each processing method, parameter suitability, information-retention effects, and downstream evaluation results cannot yet be verified.

Formal curation must not substitute the number of methods covered for scientific explanation, nor generalize one example pipeline into the standard implementation of all BCIs. The tasks, acquisition configurations, parameters, processing versions, evaluation protocols, and outputs of specific studies must remain aligned.

## Foundation Nodes and Further Reading

The following are candidate mappings in the Master Blueprint, not yet formal knowledge dependencies.

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/C06 signal and statistical foundations | Concepts related to data transformation and representation in C-057 through C-073 |
| F/G05 auxiliary physiological and interference signals | G-034 through G-040: seven signal objects |
| F/M03 data acquisition protocols and synchronization | M-030 through M-036: timing, events, quality, and labels |
| F/M04 preprocessing and artifact handling | M-037 through M-050: fourteen processing methods |
| F/M05 feature extraction and representation | M-051 through M-068: eighteen feature methods |
| F/M12 experimental, benchmark, and clinical evaluation (supplementary candidate) | M-137 through M-140: data splits and leakage screening; M-142: online and offline evaluation |

Directions for further reading: R-05 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/Mathematics, Statistics and Information Theory for BCIs|Mathematics, Statistics and Information Theory for BCIs]]; R-09 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/S2 Systematic Review of BCI Acquisition and Hardware Systems|S2 Systematic Review of BCI Acquisition and Hardware Systems]]; R-11 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/S4 Systematic Review of Neural Decoding and Models|S4 Systematic Review of Neural Decoding and Models]]; D-09 Comparison of Neural Signal Preprocessing and Artifact Suppression Methods; D-10 Comparison of EEG Time–Frequency, Spatial, and Covariance Features; P-01 Observability of Neural Information and Signal-Source Attribution. Candidate navigation entries are N/S3 and N/T07.

## References

Editorial basis: BCI Knowledge Base Content Development Master Blueprint v1.0, R-10, N/S3, and the corresponding candidate foundational nodes; Three-Stage Knowledge Organization Principles v1.0; Topic Review Template v0.1; Knowledge Curation Agent Prompt v1.0. The above documents provide scope and standards, not scientific evidence. Reviewed Foundation main texts and primary sources have not been obtained; no scientific citations or reference list are established for now.
