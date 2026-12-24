---
publish: true
type: technical_comparison
title: "Neural Signal Preprocessing and Artifact Suppression Methods Compared"
description: "Organizes a technical comparison of neural signal preprocessing and artifact suppression methods around interference sources, processing goals, method assumptions, processing pipelines, signal preservation, online constraints, and reproducible validation; currently a structural review draft."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Neural Signal Preprocessing and Artifact Suppression Methods Compared

> **Comparison objective:** On the same or clearly comparable recorded data, target neural information, and validation protocols, to understand the problems addressed by different preprocessing and artifact suppression methods, their applicability premises, signal-preservation requirements, and actual processing costs.
>
> [!warning] Draft status
> This note is an in-depth structural review draft built according to D-09 of the Master Blueprint. Actual Foundation text, review records, and original scientific evidence have not yet been obtained. The method names, validation dimensions, and candidate protocols below are editorial organization awaiting verification; they do not represent scientific confirmation of method mechanisms, effectiveness, or optimal parameters.

## Comparison Scope and Objects

### Processing Goals and Signal Scope

This note takes neural signal preprocessing in brain–computer interfaces (Brain–Computer Interface, BCI) as its topic, focusing on the comparison of processing goals, artifact identification and suppression, preservation of target neural signals, and downstream task validation.

Before comparison, the input signal type, recording mode, task goal, and actual data-quality problems should be specified. Processing methods for different neural electrophysiological recordings must not be regarded as identical implementations merely because they share the same name.

The first edition proposes to take scalp electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG) processing as the main comparison scope; the applicability to electrocorticography, local field potentials, and other neural signals must be verified separately, and EEG processing results must not be assumed to generalize to other recording scales.

### Candidate Methods and Technical Levels

The following methods are candidate subjects for verification proposed in this draft; they should be deduplicated, adjusted, or deleted after the actual foundation nodes are obtained.

| Candidate method or method group | Processing questions this note proposes to check |
| --- | --- |
| Reference setup and re-referencing (Re-referencing) | Actual reference definition, channel requirements, and impact on the recorded representation |
| Frequency filtering and notch filtering (Filtering / Notch Filtering) | Target frequency bands processed, filter configuration, and signal-preservation conditions |
| Anti-aliasing and resampling (Anti-aliasing / Resampling) | Sampling-rate conversion, timing preservation, and actual processing protocol |
| Bad channels and abnormal data processing | Rules and basis for identification, marking, interpolation, or exclusion |
| Independent component analysis ([[TBF-BS/EN/03_Methods and Models/Data Analysis/Independent Component Analysis\|Independent Component Analysis]], ICA) | Decomposition method, component identification, and validation conditions for component handling |
| Regression and adaptive filtering (Regression / Adaptive Filtering) | Reference inputs, model parameters, interference estimation, and online constraints |
| Artifact subspace reconstruction (Artifact Subspace Reconstruction, ASR) | Calibration, thresholds, subspace processing, and target-signal preservation |
| Epoch rejection (Epoch Rejection) | Data-rejection criteria, amount of valid data, and impact on evaluation |

The objects above lie at different processing levels. Some methods may be combined within the same pipeline; the formal version does not presuppose all methods to be mutually exclusive alternatives.

### Boundaries with Other Curation Topics

D-05 addresses the comparison of signal scales, D-10 addresses the comparison of time-frequency, spatial, and covariance features, D-11 addresses the comparison of decoding models, and R-10 addresses the overall explanation of the preprocessing and feature-engineering pipeline. This note retains only the upstream and downstream knowledge necessary for understanding the comparison of preprocessing methods.

## Comparison Conditions and Evaluation Criteria

### Definitions of Artifacts, Interference, and Data-Quality Problems

A formal comparison first needs to specify the processing targets in the particular study, rather than collectively calling all abnormal recordings the same kind of noise.

| Candidate problem | Evidence and identification basis to be checked |
| --- | --- |
| Electrooculography-related interference (Electrooculography, EOG) | Actual eye-movement or blink recordings, auxiliary signals, and labeling basis |
| Electromyography-related interference (Electromyography, EMG) | Muscle-activity recordings, task conditions, and their supporting evidence |
| Power-line or other environmental interference | Interference source, frequency, recording environment, and detection method |
| Motion and electrode-contact anomalies | Actual motion recordings, contact state, device and event information |
| Bad channels, saturation, and abnormal data | Raw recordings, device status, and abnormality criteria |
| Other task-related changes | Experimental evidence needed to distinguish them from genuine neural activity |

The above are candidate verification objects; they do not imply that every recording contains the corresponding interference, nor are auxiliary physiological signals described as brain-derived signals. For abnormal data lacking an independent basis for identification, the formal text should retain the uncertainty.

### Unified Comparison Conditions

| Comparison dimension | Conditions that the formal text needs to specify |
| --- | --- |
| Input data | Same data version, recording task, channels, reference, and sampling configuration |
| Processing goal | Interference to be suppressed, neural information to be preserved, and scope of evaluation |
| Parameter settings | Method version, parameter source, fitting data, thresholds, and adjustment procedure |
| Processing location | Continuous recordings or segmented data, pipeline order, and upstream and downstream steps |
| Signal preservation | Evaluation method for waveform, spectral, temporal, or spatial information |
| Interference suppression | Residual-interference metrics, auxiliary references, annotations, or grounds for comparison |
| Downstream validation | Tasks, features, models, data splits, and evaluation criteria |
| Engineering cost | Runtime, buffering, computing resources, proportion of usable data, and manual processing burden |

Signal-level evaluation and task-level evaluation must be distinguished. Reporting only decoding performance cannot establish that a method completely preserves the neural signal; likewise, reporting only interference metrics cannot automatically lead to actual task performance.

### Data Splits and Information-Leakage Verification

It is recommended to check whether the parameters of each processing step are fixed definitions, estimated from training data, or updated using online data actually permitted in real time.

For pipelines involving fitting, data-driven thresholds, component selection, spatial transformations, or standardization, the data range used for parameter estimation and the relationships among training, validation, and test recordings should be recorded.

The formal evaluation protocol must state when the test data become available to the system. Information not yet available in actual online operation must not be used to simulate real-time processing without stating this limitation.

## Core Technical Comparison

The table below is a method-level technical verification matrix; the actual mechanisms, parameter ranges, and effectiveness of all methods still await confirmation by original sources.

| Method group | Inputs and premises to be verified | Processing targets and outputs to be verified | Key limitations to be verified |
| --- | --- | --- | --- |
| Re-referencing | Original reference, channel layout, and usable channels | Reference-transformed data and spatial representation | Reference choice, bad channels, and cross-dataset consistency |
| Frequency filtering and notch filtering | Sampling rate, target frequency band, and definition of interference | Filtered signal and preserved frequency bands | Phase, edges, transients, and online implementation |
| Anti-aliasing and resampling | Original sampling rate, target sampling rate, and event timestamps | Converted samples and their temporal correspondence | Timing error and target-signal preservation |
| Bad-channel handling | Channel-quality criteria, layout, and detection rules | Data after marking, interpolation, or removal | Information loss, spatial representation, and channel consistency |
| ICA | Data used for decomposition, channel configuration, and basis for component identification | Signal after keeping or removing components | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] of identification, fitting scope, and reproducibility |
| Regression and adaptive filtering | Auxiliary signals, model, and actual update conditions | Interference estimate and processed signal | Reference-signal quality, parameters, and signal mixing |
| ASR | Calibration data, threshold, and implementation version | Data segments actually processed and outputs | Representativeness of calibration, threshold, and information preservation |
| Epoch rejection | Abnormality criteria and basis for labels | Retained data, excluded intervals, and number of valid samples | Sample reduction, selection bias, and online interruptions |

This matrix cannot be used to judge which method is most effective. The formal table should be filled in with the corresponding citations, values, and comparison conditions on the basis of actual method implementations and study results.

### Processing Pipelines and Step Dependencies

It is proposed to organize the reading in the order of data-quality checks, reference and sampling-condition handling, artifact identification and handling, inspection of processing results, and downstream feature or decoding validation.

This order is only for the editorial explanation of this note and does not represent a general processing pipeline that has been validated. The actually executed order, parameter dependencies among methods, and intermediate data handling should be recorded for each study.

For studies comparing complete pipelines, controlled experiments that change only a single step should be distinguished from those that change multiple steps simultaneously. If several stages are changed, the result must not be attributed to one method in the absence of independent evidence.

### Frequency Processing, Timing Preservation, and Online Constraints

The formal draft proposes to check filter type, actual frequency response, order or other design parameters, edge handling, phase-related settings, and the software version used.

Online and offline processing should be described separately in terms of the data range that can be accessed, buffering methods, processing latency, and event-time alignment. If a study uses offline two-way processing or another approach that depends on extra data, it should be checked whether the result can be used in an actual online system and must not be equated directly.

### Component, Subspace, and Reference-Assisted Processing

For candidate methods such as ICA, ASR, regression, and adaptive filtering, it is necessary to obtain separately the algorithm definition, actual fitting or calibration protocol, basis for interference identification, and post-processing validation materials.

Particular attention should be paid to which data are used to estimate the model, how the components or abnormal intervals to be handled are decided, whether manual work is involved, and whether results are reproducible across operators or repeated processing.

The names of components, visualizations, or waveform changes before and after processing alone must not be used to assert that all artifacts have been correctly identified and removed.

### Bad Channels, Abnormal Data, and Valid Samples

This section needs to specify the definitions of bad channels and abnormal intervals, the basis for marking them, the actual deletion or replacement rules, and the remaining channels and valid samples after processing.

In formal study comparisons, it should also be checked which data were used for task results, which recordings were excluded, and whether exclusions affected participant or trial coverage. For results that do not report exclusion information, this evaluation limitation is retained.

## Key Studies and Evidence Differences

### Organizational Levels of Validation Evidence

| Evidence category | Core content to be extracted | Boundary to be specified |
| --- | --- | --- |
| Method principles and implementation documentation | Algorithm definition, version, parameters, inputs and outputs, and assumptions | Not equivalent to validated effectiveness |
| Studies with known interference or reference data | Interference construction or identification basis, genuine or reference signals, evaluation metrics | State differences from actual task data |
| Studies comparing real recordings | Same data, method settings, signal preservation, and residual interference | Retain recording conditions and labeling limitations |
| Downstream task validation studies | Fixed or clearly specified features, decoder, splits, and evaluation | Do not substitute task results for all signal-level evidence |
| Online system and repeated-use studies | Actual computation, latency, exception handling, and valid data | Do not infer directly from offline results |

### Candidate Controlled Experiment Design

To examine the comparability of studies, it is recommended to check the following editorial evaluation protocol:

1. Fix the raw data version, task, and objects of comparison, and specify the reference pipeline.
2. Record the configuration of each method and the basis for parameter selection.
3. For processing steps that require fitting, specify the data range that may be used.
4. Evaluate target-signal preservation, residual interference, data retention, and downstream task results separately.
5. For online studies, record buffering, runtime, latency, and interruption handling.
6. Record data that could not be processed, failed instances, and parameter-sensitivity results (if reported in the original study).

This protocol is an editorial scheme proposed for compiling existing studies, not a new experimental conclusion, nor does it imply that existing studies must have followed a unified procedure.

### Reproducibility Materials

The formal document should retain, according to what is actually available, the dataset and version, software and dependency versions, complete parameters, processing order, random settings, fitting scope, manual-selection records, and entry points for evaluation code.

If only a study abstract or incomplete configuration is available, the citation should be limited to what can actually be verified, and missing parameters must not be fabricated.

This round has not obtained scientific study texts or implementation materials, so it is not possible to judge the relative performance of the methods or the consistency of evidence.

## Technical Trade-offs and Application Scenarios

The formal version proposes to organize technology trade-offs according to scenarios such as offline analysis, real-time EEG interaction, recordings under motion conditions, and prolonged or repeated recordings.

Each scenario should specify the actual interference targets, the permitted data-processing range, the target neural information, acceptable engineering costs, and validation requirements. Changes in processed data, computational cost, manual burden, and actual decoding results need to be presented separately.

For combinations of pipelines supported by the sources, the complete configuration and applicable conditions should be retained; steps that performed well separately in different studies must not be arbitrarily combined and called an optimal pipeline.

At present, no unified preprocessing parameters, method rankings, or recommended combinations are provided.

## Conditional Conclusions and Evidence Gaps

This round has clarified the processing targets, the levels of candidate methods, the dual evaluation of signal preservation and artifact suppression, downstream task validation, online constraints, and the scope of reproducibility checks.

The formal version still needs actual method nodes, interference and auxiliary-signal nodes, acquisition and synchronization knowledge, evaluation protocols, and original studies capable of directly supporting processing results and technology trade-offs.

At the current stage it is impossible to confirm the actual suppression capability, optimal parameters, signal-preservation performance, or relative computational cost of any method. Absence of obtained evidence does not mean that studies did not report it, nor that the field lacks relevant methods or validation.

## Foundation Nodes and In-Depth Reading

Candidate foundation dependencies designated by Master Blueprint D-09:

- F/G05: Auxiliary physiological and interference signals.
- F/M03: Data acquisition protocols and synchronization.
- F/M04: Preprocessing and artifact handling.
- F/M12: Experimental, benchmark, and clinical evaluation.

Further verification may cover G-034 electrooculography (EOG), M-030 event triggering and timestamp synchronization, M-037 anti-aliasing filtering and resampling, and actually existing nodes on preprocessing, signal quality, and validation protocols.

Related navigation topics are N/S3 and N/T07; related curation notes include D-10, D-11, R-10, and R-32. The above is all a candidate sourcing scope; it does not mean that the actual nodes have been completed or reviewed, and no formal wikilinks are generated.

## References

This round has not obtained original scientific materials or implementation documentation capable of supporting preprocessing mechanisms, parameters, suppression effects, or signal-preservation results, so no table of scientific references is listed for now.

The editorial scope is based on D-09 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; the organization and evidence requirements are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_. The project documents above do not constitute scientific evidence for method effectiveness.
