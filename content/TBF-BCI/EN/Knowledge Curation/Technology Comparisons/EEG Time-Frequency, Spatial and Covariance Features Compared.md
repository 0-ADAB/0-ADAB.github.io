---
publish: true
type: technical_comparison
title: "EEG Time-Frequency, Spatial and Covariance Features Compared"
description: "Organizes a comparison of EEG feature methods around feature definitions, data representations, estimation conditions, temporal and spatial information, data requirements, interpretability, generalization, and downstream decoding validation; currently a structural review draft."
aliases: []
review_status: draft
agent: GPT-6.2
---

# EEG Time-Frequency, Spatial and Covariance Features Compared

> **Comparison objective:** On the premise that the EEG task, input data, feature computation definitions, and validation protocol are clearly specified, to understand the information organized by different feature representations, their data dependencies, and the conditions for evaluating downstream tasks.
>
> [!warning] Draft status
> This note is an in-depth structural review draft built according to D-10 of the Master Blueprint. Actual Foundation node text, review records, and original scientific evidence have not yet been obtained. Therefore, the feature classification, method names, and comparison framework below are editorial designs awaiting verification; feature mechanisms, performance rankings, optimal parameters, or unverified mathematical formulas are not provided for now.

## Comparison Scope and Objects

### Comparison Levels of Feature Representation

This note focuses on feature extraction and representation in scalp electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG) brain–computer interfaces. It mainly compares three candidate feature directions: time–frequency, spatial, and covariance, and includes the time-domain and frequency-domain baselines needed to understand time–frequency methods.

Formal comparisons should distinguish raw recordings, preprocessed signals, feature computation methods, feature output forms, subsequent representational transformations, and decoding models. The effect of a complete decoding pipeline must not be directly attributed to the independent effect of a single feature.

The following candidate objects are proposed; the actual inclusion scope is subject to verification of foundation nodes and sources:

| Candidate representational direction | Representative candidate methods | Questions this note proposes to verify |
| --- | --- | --- |
| Time-domain and frequency-domain baselines | Time-domain statistical features, event-locked waveform features, power spectral density (PSD), band power | Actual feature definitions, time windows, and frequency ranges |
| Time–frequency representation (Time–Frequency Representation) | Short-time Fourier transform (STFT), wavelet transform (Wavelet Transform) | Time–frequency computation method, window or scale, and output organization |
| Spatial representation (Spatial Representation) | Spatial filtering, common spatial patterns (CSP), filter bank common spatial patterns (FBCSP) | Channel relationships, spatial transformation, fitting conditions, and subsequent features |
| Covariance representation (Covariance Representation) | Covariance matrix, regularized covariance estimation, tangent space mapping (Tangent Space Mapping) | Matrix definition, estimation conditions, and representational transformation |

The candidate groups above are not presupposed to be strictly mutually exclusive scientific categories. For studies that actually combine time–frequency, spatial, and covariance processing, the responsibilities of each step should be explained separately according to the real computational pipeline, without counting them repeatedly as independent methods.

### Boundaries with Other Curation Topics

- D-09: Preprocessing and artifact suppression methods.
- D-11: Traditional classification, Riemannian geometry, and deep EEG decoding methods.
- D-14: Individual calibration, transfer learning, and online adaptive methods.
- R-10: Overall pipeline of preprocessing and feature engineering.
- R-11: Overall review of neural decoding and models.

This note focuses on explaining feature representations and computational conditions. Content related to decoding geometry methods, such as tangent space mapping, retains only the parts needed to understand feature inputs and transformations; complete classification and distance methods are maintained by D-11.

## Comparison Conditions and Evaluation Criteria

### Data, Tasks, and Units of Analysis

Formal comparisons should record signal type, acquisition configuration, task paradigm, participants, dataset version, preprocessing pipeline, and the data range used for computing features.

The unit of analysis needs to be specified as the whole trial, a fixed time window, an event-locked interval, a sliding window, or another interval in a continuous recording. If different studies use different units of analysis, their relationship to the target task should be specified, and comparison must not rest solely on final accuracy.

### Computational Definitions and Representational Outputs

| Comparison dimension | Conditions that the formal text needs to specify |
| --- | --- |
| Input data | Number of channels, number of samples, sampling rate, event and reference configuration |
| Temporal range | Time-window length, start and end, overlap, and actual event alignment |
| Frequency range | Band boundaries, frequency estimation method, relevant units, and parameters |
| Spatial range | Actual channel layout, spatial transformation, and channel-selection conditions |
| Covariance estimation | Data centering, estimator definition, sample range, and regularization |
| Feature output | Dimensions, units, and normalization of vectors, matrices, or other structures |
| Parameter learning | Whether fitting requires labels, fitting data, reference objects, and update protocol |
| Data requirements | Actual data volume in the study, feature size, and evaluation conditions |
| Interpretability | Evidential relationship of features to observed signals, spatial distributions, or task variables |
| Downstream performance | Decoding model, validation splits, evaluation metrics, and statistical definitions |
| Real-time constraints | Actual computation time, data windows, buffering, and resource conditions |

### Verification Requirements for Mathematical Definitions

In the formal draft, each feature should be described on the basis of the source with its input and output symbols, mathematical definition, parameters, dimensions, and conditions of applicability. If different definitions or implementation versions exist, they should be recorded separately, and features sharing a name must not be assumed to use the same computation.

For representations that require statistical estimation, the sample selection, estimation method, and parameters of the original study should be checked. If matrix transformations are used, the reference matrix, transformation definition, and output organization should be specified; where regularization is involved, the method and configuration actually adopted should be recorded.

Formulas, units, and values must be traceable to actual sources. This round does not presuppose unified formulas or parameters.

### Independence of Training and Test Data

Formal comparisons should specify whether each feature-extraction step involves learning parameters from data, which data and labels are involved, and whether refitting occurs within each training split.

Spatial filters, feature standardization, frequency-band or feature selection, covariance reference objects, dimensionality reduction, and other data-driven transformations all require checking the actual estimation scope.

If a study allows test-time adaptation, it should specify which data are available during the adaptation phase, whether labels are used, and how the final evaluation is isolated. Results obtained under different conditions of information availability must not be treated as the same validation protocol.

## Core Technical Comparison

The table below is the verification matrix for feature representations. Each cell describes a question proposed for investigation, not a proven feature property.

| Comparison dimension | Time–frequency representation: awaiting verification | Spatial representation: awaiting verification | Covariance representation: awaiting verification | Comparison conditions and limitations |
| --- | --- | --- | --- | --- |
| Input organization | Time window, frequency, or scale settings | Channel configuration, data, and spatial transformation | Sample interval, channels, and matrix definition | Match the raw data and preprocessing |
| Output form | Coefficients, power, or other feature forms | Projected signals or subsequently computed features | Matrices or transformed feature forms | Specify dimensions, units, and computational definitions |
| Parameter configuration | Actual settings such as window function, scale, and frequency band | Filters, objective functions, and selection rules | Estimator, regularization, and reference objects | Record software, version, and source |
| Data fitting | Data used for parameter determination and frequency-band selection | Data and labels used to learn spatial transformations | Data used for estimating and fitting reference objects | Retain training, validation, and test boundaries |
| Information interpretation | Temporal–frequency structure and its relationship to the task | Spatial representation and its relationship to observed signals | Channel statistical relationships and the boundaries of their interpretation | Correlation and physiological interpretation must be grounded |
| Data requirements | Requirements for time windows, sampling, and feature dimensionality | Channel configuration and conditions on fitting data | Samples, matrix estimation, and stability conditions | Do not presuppose a unified data-volume threshold |
| Task performance | Actual decoding and task validation results | Actual decoding and task validation results | Actual decoding and task validation results | Same model or clearly specified differences in composition |
| Real-time performance and generalization | Window and computational overhead, repeated use | Channel changes, updates, and repeated validation | Estimation, transformation, and cross-condition validation | Based on real online or cross-condition studies |

### Time-Domain, Frequency-Domain, and Time–Frequency Representations

The formal version proposes to first verify the actual definitions of time-domain statistics, event-locked waveforms, power spectra, and band power, and then explain how time–frequency methods are organized in specific tasks.

For STFT, wavelets, and other time–frequency methods, record item by item the window or scale settings, frequency range, boundary handling, output data structure, normalization method, and correspondence to event timing.

If a study addresses the limitation between temporal and frequency scales, sources supporting that conclusion must be used, and the specific algorithm and parameter conditions must be stated. Better temporal resolution, frequency resolution, or decoding performance must not be inferred merely from the name of a transformation.

### Spatial Transformations and Spatial Features

For CSP, FBCSP, or other candidate spatial processing methods, the formal draft needs to check the actual inputs, training data and labels, optimization objective, solution method, selection rules, and subsequent feature computation.

It is necessary to distinguish the numerical representation of spatial filters, spatial patterns or other visualizations, and the authors' interpretation of the relevant brain regions or physiological sources. Any inference from spatial weights to the source of brain activity must be supported by appropriate evidence.

When filter-bank combinations are involved, specify the actual order of frequency-band processing, spatial transformation, feature selection, and the final model, and do not attribute the performance of the complete combined pipeline to a single component.

### Covariance Estimation and Matrix Representations

The formal version needs to specify the covariance definition, centering method, sample range, matrix dimensions, estimator, and regularization configuration used in the original study.

If symmetric positive definite (Symmetric Positive Definite, SPD) matrices, reference matrices, tangent space, or other geometric representations are involved, the mathematical premises and actual implementation of the original study should be checked. Using a covariance matrix does not by itself mean that a study satisfies all conditions of a particular geometric method.

For missing channels, channel-layout changes, different time windows, and cross-recording conditions, it needs to be explained on the basis of the actual study whether adaptation was performed and whether the corresponding performance was validated.

### Combined Features and Downstream Models

The formal version should allow processing pipelines that jointly use time–frequency, spatial, and covariance features to be presented on the basis of actual sources. Each step should distinguish fixed processing, learned parameters, feature concatenation, transformation, and final decoding.

If a study changes both features and classifiers, the combined results can only be described according to the actual evidence. Only when the study design can distinguish the contributions of each part may conclusions about the role of an individual feature method be compiled.

### Feature Stability and Interpretability

This section proposes to verify separately the feature computation and update conditions used in within-session, cross-session, cross-day, cross-subject, and cross-task validation.

If a study reports feature stability, it should state which metric was used, the scope of comparison, and the statistical definition. Feature repeatability, task relevance, model interpretability, and actual task generalization performance should be presented separately, without automatically substituting any one metric for another.

## Key Studies and Evidence Differences

### Evidence Organization and Comparability

| Evidence category | Main content to be extracted | Conclusion boundary |
| --- | --- | --- |
| Mathematical definitions and methodological literature | Feature formulas, parameters, estimation conditions, and output structure | Does not directly represent actual task performance |
| Studies directly comparing features | Common data, preprocessing, decoder, and validation protocol | Limited to the corresponding task and implementation |
| Complete decoding pipeline studies | Features, model, training, testing, and actual results | Does not automatically determine the contribution of an individual feature |
| Stability and generalization studies | Repeated recordings, cross-subject, cross-day, or cross-task protocols | Limited to the conditions actually covered |
| Engineering or online implementation studies | Windows, computational overhead, resources, and interaction validation | Not to be replaced by offline results |

### Candidate Unified Validation Protocol

It is recommended to check the following when compiling existing studies:

1. Whether the same data version, task, preprocessing, unit of analysis, and evaluation metrics are used.
2. Whether the same decoding model is used under comparable conditions, or whether joint changes in features and model are explicitly stated.
3. Whether the parameter search range, model-selection process, and test-data isolation method of each method are recorded.
4. Whether feature dimensionality, training-data volume, computational overhead, and related failure cases are stated.
5. Whether cross-trial, cross-session, cross-day, or cross-subject validation appropriate to the actual task is used.
6. Whether the statistical uncertainty, individual differences, and limitations reported in the study are retained.

The above is an editorial verification scheme, not a completed new experiment, nor does it constitute evidence of method performance.

### Extraction of Results from Studies

For each verifiable study, it is proposed to record its data and samples, task paradigm, signal configuration, preprocessing, feature definitions and parameters, fitting data, decoder, validation protocol, results, and limitations.

If a study reports performance under different parameters, the actual search range and selection basis should be retained; if it does not report feature computation cost, statistical uncertainty, or generalization conditions, the corresponding gaps should be marked rather than filled in independently.

This round has not obtained actual studies or method documentation, so direct comparative evidence, specific mathematical definitions, and differences among studies cannot be confirmed.

## Technical Trade-offs and Application Scenarios

The formal draft proposes to organize technology trade-offs supported by existing evidence for each feature direction according to task-related information, data availability conditions, actual channel configuration, allowable time windows, and engineering resources.

For motor imagery, event-related selection, visually evoked signals, and other tasks, the features actually adopted and their research basis should be verified separately. A paradigm name must not be used to infer that a particular feature is necessarily suitable for that task.

Data requirements, interpretability, cross-condition performance, computational overhead, and decoding performance should be stated independently. Results of a single benchmark must not be generalized into a uniform conclusion for all EEG tasks, nor should overall performance or computational efficiency be inferred directly from feature dimensionality.

At present, no default feature combinations, frequency-band settings, time windows, numbers of spatial filters, covariance regularization parameters, or overall method rankings are provided.

## Conditional Conclusions and Evidence Gaps

This round has completed the candidate comparison scope of time-domain and frequency-domain baselines, time–frequency, spatial, and covariance representations, and established a verification framework for mathematical definitions, parameter estimation, information preservation, validation splits, and task performance.

A formal comparison needs to obtain actual mathematical-statistics and signal-processing nodes, nodes for each feature method, and nodes on feature evaluation and experimental validation, and to verify specific method literature and studies under identical conditions. For method combinations, it also needs to confirm whether independent evidence exists for the actual contribution of each step.

At present it is impossible to determine the actual performance, data requirements, optimal parameters, or generalization advantages of each type of feature. The gaps above reflect limitations in the knowledge and evidence coverage of this round and are not equivalent to a research gap in the field.

## Foundation Nodes and In-Depth Reading

Candidate foundation dependencies designated by Master Blueprint D-10:

- F/C06: Signals and statistical foundations.
- F/M05: Feature extraction and representation.
- F/M12: Experimental, benchmark, and clinical evaluation.

Further verification may cover C-057 sampling theorem and aliasing, M-051 time-domain statistical features, M-137 training–validation–test set partitioning, and actually existing nodes on time–frequency analysis, spatial filtering, covariance estimation, feature selection, and evaluation metrics.

Related navigation topics are N/S3 and N/T07; related curation notes include D-09, D-11, D-14, R-05, R-10, and R-11.

The above is the candidate dependency and in-depth reading scope; actual files and review status have not been confirmed, and no formal Obsidian wikilinks are generated.

## References

This round has not obtained scientific materials supporting the mathematical definitions of features, actual computational parameters, data requirements, or task performance, so no table of scientific references is listed for now.

The editorial scope is based on D-10 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; the organization and evidence requirements are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_. The project documents above do not constitute scientific evidence for the feature methods or their effectiveness.
