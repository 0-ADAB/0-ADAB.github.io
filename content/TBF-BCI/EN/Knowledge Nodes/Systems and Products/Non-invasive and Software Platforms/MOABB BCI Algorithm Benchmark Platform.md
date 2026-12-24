---
publish: true
type: system
title: "MOABB BCI Algorithm Benchmark Platform"
description: "An open-source algorithm-evaluation framework for EEG-based brain–computer interface research, providing interfaces for dataset adaptation, experimental paradigms, train-test partitioning, model pipelines, and cross-dataset statistical comparison."
aliases:
  - MOABB
  - Mother of All BCI Benchmarks
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# MOABB BCI Algorithm Benchmark Platform

> **One-sentence introduction:** MOABB (Mother of All BCI Benchmarks) is a Python-based open-source brain–computer interface (BCI) algorithm benchmarking platform. Through unified EEG data access, preprocessing, machine-learning interfaces, and evaluation protocols, it supports reproducible comparison of different decoding algorithms across multiple public datasets. (Jayaram & Barachant, 2018, J Neural Eng)

## Quick Understanding

Researchers can select an experimental paradigm such as motor imagery (MI), several public datasets, and several classification pipelines, train and test models under the same evaluation protocol, and then compare results. MOABB's focus is not to provide a single fixed best classifier, but to reduce inconsistencies in data access, processing, and evaluation conditions across studies. (MOABB Developers, verified 2026, API)

The original 2018 study found that an algorithm's advantage on a single dataset does not necessarily persist on other datasets, indicating the practical value of broadening validation. (Jayaram & Barachant, 2018, J Neural Eng)

MOABB itself contains no EEG acquisition hardware, nor is it a complete online BCI system responsible for actual stimulus, feedback, or actuator control.

## System Identity and Design Goals

- **Official name:** Mother of All BCI Benchmarks (MOABB).
- **Developing body:** the original authors Vinay Jayaram and Alexandre Barachant; subsequently maintained by an open-source project under NeuroTechX and multi-institution contributors.
- **Design goals:** to simplify access and consistent processing of public EEG data, establish reusable decoding pipelines and evaluation protocols, and improve the credibility of BCI algorithm comparisons.
- **Software license:** the 2018 paper explicitly states the software uses a BSD open-source license; licenses for individual datasets and third-party algorithms must be verified separately.

Source: (Jayaram & Barachant, 2018, J Neural Eng; MOABB Developers, verified 2026, Homepage).

**Node scope:** this node discusses the algorithm-evaluation framework, does not treat MOABB as an independent original EEG database, and does not repeat MNE-Python's general neural-signal analysis architecture.

**Version boundary:** the verification date is 2026-12-07. The official change log lists 1.8.0 (2026-10-06), while the software citation recommended on the project homepage is still marked 1.7.1. These are respectively the queried release record and citation metadata; actual installed versions across distribution channels are not inferred from them. Dynamic API documentation does not pin a source commit; historical papers and current software interfaces are described separately. (MOABB Developers, 1.8.0, Release History; MOABB Developers, verified 2026, Homepage)

## System Architecture and Key Components

The official API documentation organizes the system around four core concepts: Dataset, Paradigm, Evaluation, and Pipeline. (MOABB Developers, verified 2026, API)

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| `moabb.datasets` | reads raw data and converts it into MNE Raw objects, preserving subject and recording-session hierarchy | depends on the specific dataset adapter | (MOABB Developers, verified 2026, API) |
| `moabb.paradigms` | defines task categories, signal processing, and scoring conditions | e.g., MI, P300, SSVEP | (MOABB Developers, verified 2026, API) |
| `moabb.evaluations` | organizes train-test partitioning, model fitting, and evaluation | within-session, cross-session, cross-subject, etc. | (MOABB Developers, verified 2026, API) |
| Pipeline | combines feature transforms and classifiers; trains and predicts through compatible machine-learning interfaces | the original platform adopted the unified scikit-learn interface | (Jayaram & Barachant, 2018, J Neural Eng) |
| `moabb.analysis` | result statistics and visualization | depends on specific statistical methods and evaluation conditions | (MOABB Developers, verified 2026, API) |
| `moabb.benchmark` | wraps multiple evaluation stages to run benchmark experiments | current online API documentation | (MOABB Developers, verified 2026, API) |

MOABB uses existing recordings; electrode positions, sampling rates, referencing schemes, hardware, and original task conditions are determined by each dataset. A unified data interface does not imply that all data share the same channel layout, physical sampling conditions, or population distribution.

Current software dependencies and runtime environment should be confirmed from the specific distribution package. This round did not verify the complete dependency lock file, minimum Python version, or compatibility of all optional deep-learning backends for 1.8.0, and does not add unconfirmed installation specifications.

## Data and Control Flow

### Typical Algorithm Benchmark Flow

The diagram below is organized from the core concepts described in the official API and represents offline evaluation logic, not the software's internal call graph.

```mermaid
flowchart TD
    D["Original dataset"] --> A["Dataset adapter"]
    A --> R["MNE Raw and recording metadata"]
    R --> P["Paradigm: events and preprocessing"]
    P --> E["Evaluation splitter"]
    E --> T["Training partition"]
    E --> H["Held-out partition"]
    T --> F["Fit pipeline"]
    F --> Q["Predict held-out data"]
    H --> Q
    Q --> S["Scores by dataset, subject and session"]
    S --> M["Statistical comparison"]
```

Basis: (MOABB Developers, verified 2026, API; MOABB Developers, verified 2026, CrossSubjectEvaluation).

Feature learning, model training, and transforms that need to fit data should be confined to training or calibration data allowed by the protocol. Fixed preprocessing and operations that estimate parameters from data should be explicitly distinguished. A unified software interface does not automatically guarantee the absence of data leakage in arbitrary custom pipelines.

### Evaluation Protocols

| Protocol | Basic partitioning method | Main evaluation question |
| --- | --- | --- |
| Within-session evaluation | K-fold cross-validation within each session of each subject | generalization under the same recording condition |
| Cross-session evaluation | different recording sessions of the same subject separated for training and testing, default leave-one-session-out | generalization across recording times |
| Cross-subject evaluation | by default trained on other subjects and evaluated on the held-out subject | generalization to new users |

Source: (MOABB Developers, verified 2026, API; MOABB Developers, verified 2026, WithinSessionEvaluation; MOABB Developers, verified 2026, CrossSubjectEvaluation; MOABB Developers, 1.8.0, Release History).

The current change log also describes transfer-learning settings that allow calibration data from the target subject to be retained separately. When using such settings, whether target data are labeled, the calibration proportion, and the test-set boundary must be explicit; they must not be conflated with settings that use no target-subject data at all. (MOABB Developers, 1.8.0, Release History)

### Evaluation Metrics and Statistical Units

The official benchmark-results page states that its motor-imagery within-session experiments use five-fold cross-validation: binary tasks report the Area Under the Receiver Operating Characteristic Curve (ROC-AUC), and multi-class tasks report Accuracy. Each subject–session combination is first averaged over within-fold results, then the mean and standard deviation across combinations are computed. (MOABB Developers, verified 2026, Benchmark Results)

ROC-AUC and Accuracy measure different properties and cannot be treated as the same metric even when both are displayed as percentages. Results across folds involve overlapping training data, so the number of folds cannot be directly treated as an independent-subject sample size.

The official change log describes an added Corrected Resampled t-test to account for variance-estimation issues from cross-validation overlap. The statistical method still needs to be chosen based on the specific evaluation design and data independence; it must not be assumed that all historical MOABB papers use this new interface. (MOABB Developers, 1.8.0, Release History)

## Actual Validation and System Performance

### 1. Original Cross-Dataset Study (2018)

Jayaram and Barachant compared EEG decoding methods using 12 open datasets with data from more than 250 subjects. Results showed that even better-performing methods were not significantly advantageous on every dataset; several algorithms previously validated on a single dataset failed to retain cross-dataset advantages. (Jayaram & Barachant, 2018, J Neural Eng)

This round verified the formal journal abstract and did not re-check item by item the algorithm list, frequency bands, subject-inclusion conditions, and specific statistical values in the full text, so corresponding rankings are not added. This study is the platform developers' original validation, not an independent clinical trial.

### 2. Extended Benchmark Study (2024 preprint)

Chevallier et al. published an extended benchmark study comparing 30 machine-learning pipelines across 36 public EEG datasets.

| Study component | Count |
| --- | ---: |
| Motor-imagery datasets | 14 |
| P300 datasets | 15 |
| [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Event-Related and Evoked Signals/Steady-State Visual Evoked Potential (SSVEP)\|Steady-State Visual Evoked Potential (SSVEP)]] datasets | 7 |
| Raw-signal-class pipelines | 11 |
| Riemannian Geometry pipelines | 13 |
| Deep Learning pipelines | 6 |

Source: (Chevallier et al., 2024, arXiv).

The authors' abstract reports that spatial-covariance-matrix-based Riemannian geometry methods performed well under the compared conditions, and that deep-learning methods' competitiveness was related to data volume. The study also considered runtime and environmental impact. This round verified only the preprint abstract and the project's public-results page, did not confirm formal peer-reviewed publication status, does not describe it as a completed peer-reviewed paper, and does not derive an algorithm ranking universal to all tasks.

### 3. Official Public Results: Algorithm Advantage Changes with Dataset

The following selects the same evaluation condition for left- versus right-hand motor imagery from the project's public-results page: five-fold cross-validation within each session, binary ROC-AUC, reported as percentages. Means and standard deviations correspond to subject–session combinations, not independent cross-validation folds.

| Dataset | ACM+TS+SVM | CSP+LDA |
| --- | ---: | ---: |
| BNCI2014\_001 | 91.71 ± 10.30 | 82.34 ± 17.26 |
| Cho2017 | 73.56 ± 14.54 | 71.38 ± 14.54 |
| PhysionetMI | 63.55 ± 21.24 | 65.75 ± 17.37 |
| Shin2017A | 68.97 ± 23.45 | 72.30 ± 21.79 |

Source: (MOABB Developers, verified 2026, Benchmark Results).

Here CSP is Common Spatial Patterns, LDA is Linear Discriminant Analysis, TS is Tangent Space, and SVM is Support Vector Machine; ACM retains the official pipeline identifier, and this round did not verify item by item the exact implementation of that pipeline's source code.

In the first two datasets ACM+TS+SVM reports higher means, and in the last two CSP+LDA reports higher means. This is a descriptive comparison and does not represent tested statistical significance of the differences. Excerpting only four datasets cannot replace a complete benchmark analysis. Original datasets may have different sample sizes and session counts, so the arithmetic mean of the four means cannot be directly treated as the average effect across all participants.

This round verified the project's results table, did not download per-subject results or execute code, and does not treat it as independent reproduction. The exact software version and all hyperparameters corresponding to the public-results page were not further verified.

### Overall Evidence Boundary

The above evidence supports the feasibility of standardized offline algorithm comparison, not treating a score as MOABB's own fixed classification accuracy. No platform-level evidence of real-time latency, online closed-loop control reliability, or clinical efficacy was obtained.

## Application and Translation Status

MOABB's main applications include:

- comparing EEG decoding pipelines under the same experimental paradigm and partitioning protocol;
- evaluating generalization across sessions and across subjects;
- testing the applicability of single-dataset study conclusions using multiple public datasets;
- establishing reusable reference experiments for new algorithms.

These uses are supported by the original research and official interface documentation. (Jayaram & Barachant, 2018, J Neural Eng; MOABB Developers, verified 2026, API)

The public version history shows the project continuously maintains dataset adapters, evaluation protocols, and result-management functions. Its research-application positioning does not mean models trained with the framework have received medical-device approval. This round did not verify specific commercial medical systems or regulatory status. (MOABB Developers, 1.8.0, Release History)

## Safety, Reliability, and Applicability Limitations

| Aspect | Evidence-based limitation and usage implication |
| --- | --- |
| Dataset dependence | the same algorithm's performance can vary with dataset; single-dataset advantages should not be extrapolated. (Jayaram & Barachant, 2018, J Neural Eng) |
| Evaluation-protocol differences | within-session, cross-session, and cross-subject results correspond to different generalization tasks; protocols allowing target calibration must be reported separately. (MOABB Developers, verified 2026, API; MOABB Developers, 1.8.0, Release History) |
| Statistical unit | official results tables first average scores within folds; correlated folds must not be treated as independent individuals. (MOABB Developers, verified 2026, Benchmark Results) |
| Data-adaptation errors | the 1.8.0 change log notes that Zhou2020 previously had inconsistent channel counts across runs and erroneous channel-cache issues; old caches need recomputation. (MOABB Developers, 1.8.0, Release History) |
| Result attribution | the change log corrected result attribution and cache identifiers for multi-subject held-out folds; version and result provenance should be retained. (MOABB Developers, 1.8.0, Release History) |
| Model-file overwrite | the change log notes that old model-save paths did not include paradigm and other information and could overwrite model files from other experiments; updated path rules differ from historical files. (MOABB Developers, 1.8.0, Release History) |

The last three items are officially reported software defects or changes and cannot be used to conclude that a particular historical paper was necessarily affected. Before using historical results, confirm whether the specific dataset, version, and configuration involve the corresponding issue.

Public accessibility of a dataset does not mean unrestricted use or redistribution; original data licensing, subject privacy, and use restrictions must be checked. If an offline-trained model is integrated into an actual human-control system, online causal processing, no-intent states, erroneous outputs, communication interruption, and safe-stop mechanisms still require separate verification. These are engineering and research-design requirements, not reported MOABB-specific human adverse events.

## Version Evolution and Reproduction Materials

| Time or version | Verified record | Boundary |
| --- | --- | --- |
| 2018 | original peer-reviewed paper: 12 datasets, more than 250 people | historical validation scope, not the current dataset total |
| 2024 | extended benchmark preprint: 36 datasets, 30 pipelines | does not represent all currently available datasets |
| 1.6.0 | official change log describes target-subject calibration, corrected resampling statistics, and other features | not extrapolated backward to earlier studies |
| 1.7.1 | recommended software citation version on the currently queried homepage | not equal to the latest release number |
| 1.8.0, 2026-10-06 | version listed in the official change log, including data-adaptation and result-provenance fixes | not all distribution channels verified |

Source: (Jayaram & Barachant, 2018, J Neural Eng; Chevallier et al., 2024, arXiv; MOABB Developers, verified 2026, Homepage; MOABB Developers, 1.8.0, Release History).

### Reproduction Entry Points

- [Project homepage](https://moabb.neurotechx.com/)
- [API and main concepts](https://moabb.neurotechx.com/docs/api.html)
- [Source-code project](https://github.com/NeuroTechX/moabb)
- [Public benchmark results](https://moabb.neurotechx.com/docs/paper_results.html)
- [Version history](https://moabb.neurotechx.com/docs/whats_new.html)
- [Software citation archive](https://doi.org/10.5281/zenodo.10034223): the DOI provided on the project homepage; not identified in this round as a fixed-version source-code DOI.

For reproduction, it is recommended to record the datasets and their original versions, subject and session ranges, event categories, channel layouts, sampling rates, frequency bands, epoch windows, train-test partitions, calibration data, model hyperparameters, random seeds, evaluation metrics, statistical units, software dependencies, and cache-handling methods. If hyperparameter optimization is performed, independence of the optimization set and final evaluation set should be recorded separately.

This round did not install MOABB, download raw data, run benchmarks, or review a pinned source commit; independent computational reproduction was not completed.

## References

Verification date: 2026-12-07. The access year of dynamic technical documentation is not the first publication year. Formal papers, preprints, developer result tables, and change logs are used respectively to support the corresponding statements.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Jayaram & Barachant, 2018, J Neural Eng) | Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs | Journal of Neural Engineering, 15(6), 066011 | [DOI](https://doi.org/10.1088/1741-2552/aadea0); [PubMed](https://pubmed.ncbi.nlm.nih.gov/30177583/) | original peer-reviewed software study; formal abstract | identity, BSD license, 12 datasets and more than 250 people; full text not verified item by item |
| (Chevallier et al., 2024, arXiv) | Chevallier S, Carrara I, Aristimunha B, Guetschel P, Sedlar S, Lopes B, Velut S, Khazem S, Moreau T. The largest EEG-based BCI reproducibility study for open science: the MOABB benchmark | arXiv:2404.15319 | [preprint](https://arxiv.org/abs/2404.15319) | original research preprint; abstract | 36 datasets, 30 pipelines, and study conclusions; formal peer-reviewed status unconfirmed |
| (MOABB Developers, verified 2026, Homepage) | MOABB Developers. Mother of all BCI Benchmarks | project homepage; recommended citation marked 1.7.1 | [homepage](https://moabb.neurotechx.com/) | developer project material | software identity, citation, and source-code entry point; not proof of a unified version |
| (MOABB Developers, verified 2026, API) | MOABB Developers. API and Main Concepts | official dynamic API documentation | [documentation](https://moabb.neurotechx.com/docs/api.html) | developer technical documentation | core architecture and evaluation interfaces; source commit not pinned |
| (MOABB Developers, verified 2026, WithinSessionEvaluation) | MOABB Developers. moabb.evaluations.WithinSessionEvaluation | official API documentation | [interface](https://moabb.neurotechx.com/docs/generated/moabb.evaluations.WithinSessionEvaluation.html) | developer technical documentation | within-session cross-validation and parameters |
| (MOABB Developers, verified 2026, CrossSubjectEvaluation) | MOABB Developers. moabb.evaluations.CrossSubjectEvaluation | official API documentation | [interface](https://moabb.neurotechx.com/docs/generated/moabb.evaluations.CrossSubjectEvaluation.html) | developer technical documentation | cross-subject train-test and scoring-result fields |
| (MOABB Developers, verified 2026, Benchmark Results) | MOABB Developers. The largest EEG-based Benchmark for Open Science | official benchmark-results page | [results table](https://moabb.neurotechx.com/docs/paper_results.html) | developer public results | left/right-hand MI, five-fold evaluation, ROC-AUC, cross-session and subject aggregation; not independently reproduced |
| (MOABB Developers, 1.8.0, Release History) | MOABB Developers. What's new | official version history; 1.8.0, 2026-10-06 | [change log](https://moabb.neurotechx.com/docs/whats_new.html) | developer release and fix records | evaluation protocols, data adaptation, cache and result-attribution fixes; not all distribution channels verified |
