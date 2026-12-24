---
publish: true
type: method
title: Public BCI Dataset Selection and Evaluation Protocols
description: Select public neural data according to the research question, signal modality, participant and session structure, label semantics, data licensing, and generalization goals, and establish independent, reproducible training-test and statistical evaluation protocols.
aliases:
- Public BCI dataset selection
- BCI dataset evaluation protocol
- Cross-dataset evaluation
- Public brain-computer interface datasets
review_status: needs_review
agent: GPT-6.2
---

# Public BCI Dataset Selection and Evaluation Protocols

> **In one sentence:** The Public BCI Dataset Selection and Evaluation Protocol aligns the actual acquisition conditions of the data, task labels, units of statistical independence, and deployment goals, prespecifying how training, validation, and testing are conducted so that algorithmic conclusions can be reproduced and do not exceed what the data support (Jayaram & Barachant, 2018, J Neural Eng; PhysioNet, EEGMMIDB v1.0.0).

## Quick Understanding

Public brain-computer interface datasets are not arbitrary collections of interchangeable EEG files. The same motor-imagery (MI) label may arise from different cues, feedback, limbs, devices, and populations; multiple tasks from the same group of people do not amount to multiple independent populations. A large dataset does not necessarily suit real-world use, and many experimental labels do not mean that every sample is an independent observation.

Selecting a dataset should begin by clarifying the research question, then checking four levels: **acquisition context and signal source → labels and temporal support → independent partitioning and usable information → metrics, statistics, and extrapolation scope**. Frameworks such as MOABB can standardize loading and algorithm comparison, but cannot decide the scientific question, data independence, or licensing for the researcher. This node complements "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/MOABB Benchmark Evaluation|MOABB Benchmark Evaluation]]", focusing on data selection and experimental protocols rather than software APIs.

## Method Goals and Applicable Conditions

Applies to offline algorithm development, reproduction, transfer, robustness, and pretraining evaluation on public EEG, ECoG, intracortical recording, fNIRS, and multimodal BCI data. Research data and data for clinical product validation have different requirements; public data do not automatically possess clinical representativeness or permission for human use.

| Goal | Preferred data attributes | Required evaluation |
| --- | --- | --- |
| Within-session algorithm comparison | Clearly defined trials and labels, sufficient independent trials | Within-session split by trial or event group |
| Cross-day generalization | Multiple independent dates for the same person, real date order | Leave-one-session-out or strictly chronological split |
| Cross-subject generalization | Sufficient independent participants, demographic and task information | Hold out complete target participants |
| Cross-device/institution | Independent acquisition centers, mappable hardware and labels | Held-out external datasets for testing |
| Asynchronous control | Continuous recording and no-intention intervals | False activations/time, missed detections, actual waiting |
| Multimodal fusion | Synchronized recording, timestamps, modality availability | Modality matching, ablation, and missing-modality tests |
| Clinical extrapolation | Target patients and use scenarios | Independent clinical and online studies |

This article provides no self-measured results for any specific dataset; all cited figures are descriptions from original papers or data catalogs. Downloading raw data, accepting licenses, unpacking, and running code must all be completed independently.

## Basic Principles

### 1. Datasets, cohorts, files, and samples are not the same object

A dataset is the unit of organization and release; a cohort is the scientific source of participants and acquisition activities; a file is a storage entity; and a sample may be a time point, trial, window, character, or session. A single raw dataset can appear on multiple download sites, in MOABB classes, BIDS mirrors, re-preprocessed datasets, or paper appendices; different names do not imply independent sources.

Establish a source-identity table containing at least the original study, project/data DOI, participant identifier ranges, sessions, tasks, derivative versions, and associated cohorts. If two datasets derive from the same participants, check for overlap in cross-dataset independent validation. When identity overlap cannot be ruled out, do not claim the two are definitely independent. Open download, permitted redistribution, and permission for commercial use are also distinct concepts.

A neural data sample can be abstracted as

$$
(x_i,y_i,m_i),\quad m_i=(d_i,s_i,v_i,r_i,e_i,[t_a,t_b]),
$$

where $d_i$ is the data source, $s_i$ the participant, $v_i$ the session, $r_i$ the run, $e_i$ the raw event or trial, and the time interval the sample support. For time-series classification, $x_i$ may be a channel × time matrix; for neural decoding regression, $y_i$ may be a trajectory or continuous behavioral variable. All augmented samples must retain their original source identity so that same-source leakage can be controlled.

### 2. Label semantics and true observations

| Label | Actual source | Cannot be assumed |
| --- | --- | --- |
| MI cue | Visual or acoustic cue requiring the participant to imagine an action | That the participant actually imagined as intended, or that the recording necessarily comes from brain activity |
| ME label | Actual movement cue or movement sensing | That execution and imagination share the same physiological distribution |
| P300 target | The attended target and presented event designated by the task | That every target produces a distinguishable P300 |
| SSVEP label | Stimulus frequency, phase, and target | Absence of eye movements, gaze, or visual confounds |
| Clinical intention | Task, written cues, behavior, or investigator inference | Equivalence to true instantaneous intention |
| Movement trajectory | Sensor or motion-device observations | An absolutely faithful neural drive quantity |
| fNIRS task | Experimental conditions, blood-oxygenation-related changes | Direct neural electrical activity or the same timing as EEG |

It should be made explicit whether label time refers to the cue, the actual stimulus, movement onset, task end, or post hoc annotation. Sample counts and temporal support vary with event definition, device clock, filtering, and windowing. Prediction after a fixed cue is cued classification; genuinely self-initiated behavior may require detecting when an intention is present, and asynchronous function cannot be inferred directly from cue labels.

### 3. Representative datasets and selection boundaries

The following is not a complete global dataset list. Priority is given to examples with clear official entry points and confirmable acquisition scale and tasks.

| Dataset and citation | Modality and task | Sample structure and use | Important boundaries |
| --- | --- | --- | --- |
| BCI Competition IV 2a / BNCI2014\_001 (MOABB, BNCI2014\_001) | EEG, four-class MI | 9 participants, 2 sessions, suitable for within-session, cross-day, and multiclass evaluation | The MOABB class and original competition data share a source; artifact markers and original train/test must be checked |
| BCI Competition IV 2b / BNCI2014\_004 (MOABB, BNCI2014\_004) | EEG, left/right-hand MI | 9 participants, 5 sessions, 3 bipolar EEG + 3 EOG, 250 Hz | Not equivalent to 2a; includes no-feedback and feedback sessions, and the channel count is not 6 EEG channels |
| EEGMMIDB (PhysioNet, EEGMMIDB v1.0.0) | EEG, motor execution and imagery | S001–S109 directories; 64 EEG, 160 Hz, 14 runs per participant protocol | The meaning of T1/T2 depends on the run; actual files and valid participant count to be verified |
| OpenBMI (Lee et al., 2019, GigaScience; MOABB, Lee2019\_MI) | EEG, multiple paradigms | 54 participants; MI portion 2 sessions, 62 EEG, 1000 Hz, two-class | MI/ERP/SSVEP from the same cohort are not treated as independent populations |
| Wang SSVEP Benchmark (Wang et al., 2017, IEEE TNSRE; MOABB, Wang2016) | EEG, 40-target SSVEP | 35 healthy participants, 64 channels, 6 blocks × 40 trials; catalog indicates 250 Hz | Cued selection task; not natural asynchronous operation or a clinical cohort |
| Shin EEG+NIRS (Shin et al., 2017, IEEE TNSRE; TU Berlin, hBCI) | EEG+NIRS, left/right-hand MI and mental arithmetic/rest | 29 participants, raw bimodal material and quality information | The EEG loading class may not include all NIRS; experiments A/B share a source |
| BCI Competition IV Dataset 4 (BBCI, Competition IV) | ECoG, finger-movement regression | Official competition training and testing entry points | Regression rather than MI classification; specific files, units, and splits to be checked against the original description |
| Handwriting BCI (Willett et al., 2021, Dryad) | Intracortical recording, handwritten-text decoding | Public data archive linked to the paper, suitable for reproducing a specific communication task | Not a large-sample cross-subject EEG benchmark; no inference of general clinical capability |

The MOABB data catalog is a useful secondary index but does not replace the original data description. Original paper publication years and software class names may differ; for example, `Wang2016` corresponds to recordings made online in 2016 and published in a journal in 2017. Different data formats, licenses, artifact markers, and updated versions should be confirmed item by item; catalog-page statistics must not be treated as samples already loaded and verified.

### 4. Prior criteria for data selection

Establish a dataset card that fixes the intended research scope:

| Item | Question to answer |
| --- | --- |
| Goal match | Whether the task, participants, motor/sensory/language content, and deployment context are relevant |
| Acquisition quality | Whether sampling rate, channel types, reference, units, filtering, and device are specified |
| Label quality | Whether event sources, actual timing, classes, unknown and rejection cases are interpretable |
| Independence | Whether there are sufficient participants, dates, centers, and independent trials |
| Data completeness | Whether there are missing data, bad channels, untested cases, trial exclusions, and the original denominator |
| Access | Actual version, persistent identifier, download, license, and ethical use |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] | Whether traces lead back to raw data and transformation rules |
| External validation | Whether independent of development and pretraining data |

Selection should not be decided after seeing model performance across datasets. If data are excluded in advance because of licensing, data quality, or task mismatch, auditable reasons should be reported. If downloading fails, formats are corrupted, or algorithm runs fail, these should be retained as distinct types of "not evaluable" and not indiscriminately labeled invalid data.

### 5. Evaluation protocols and usable target information

Let $\mathcal T,\mathcal V,\mathcal E$ denote the training, validation, and test sets. Independence should be established on the entities required by the research question, not merely by ensuring that window indices differ.

| Protocol | Units that must be independent | Permitted target information and limits |
| --- | --- | --- |
| Within-session | Raw trials / complete event groups | Same-session training data may be used |
| Cross-session | Sessions or dates | Other sessions from the same person may be used for training; temporal order must be specified separately |
| Prospective cross-day | Future dates and their derived data | Only data that had already occurred at that time may be used |
| LOSO | Target participant | Strict zero-calibration must not use target training data |
| Unsupervised target adaptation | Test labels and future disallowed samples | Explicitly permitted batches of unlabeled target data |
| Few-shot target calibration | Remaining independent target test samples | Preset calibration count, timing, and labels |
| Cross-dataset transfer | Target cohort or center | Explicit spatial, label, and frequency-band mapping; check identity overlap |
| Locked external test | An entire independent dataset | Not used for model selection or frequent tuning |

LOSO (leave-one-subject-out) can be used for cross-subject estimation, but if the complete data of each target participant takes part in normalization, unsupervised alignment, or test-time adaptation, this should be made explicit as a protocol that permits target information and must not still be described as entirely unseen target data. Leave-one-session-out may use future sessions for training and cannot be directly called prospective prediction.

Pretrained models also require checking for data contamination. Public benchmarks may enter foundation-model pretraining, model selection, or literature reproduction. If the training corpus cannot be verified, potential overlap should be reported and strictly external independent testing must not be claimed. An inability to prove data contamination does not mean one must assert that contamination has occurred.

### 6. Temporal leakage and window partitioning

For example, a 4 s trial with a 1 s window and 0.5 s step produces 7 overlapping windows. When folds are randomized by window, shared samples from the same trial may enter training and test separately, so evaluation no longer reflects generalization to new trials. Derived samples should be generated only after grouping by raw event, or grouping by source should be made explicit.

If splitting by contiguous time blocks, filtering, resampling, state initialization, label dependence, and feature history must also be considered. Non-overlap on both sides does not guarantee independence at the boundary: bidirectional filtering may use data after the boundary, and long windows may cross it. Reasonable boundaries should be set according to the actual temporal support of signal processing, and discarded data recorded. At deployment only inputs available at that moment may be used; results from retrospective cleaning, realignment, and zero-phase filtering belong to offline analysis and do not represent online causal performance.

In nested tuning, the outer test and inner model selection must be strictly separated:

$$
\lambda_k^\ast=\arg\max_\lambda S_{\rm inner}(\lambda,\mathcal T_k),\qquad
s_k=S(f_{\lambda_k^\ast,\mathcal T_k},\mathcal E_k).
$$

Internal splits should match the generalization goal (for example, participant groups for cross-subject problems). Learning CSP, normalization, artifact models, feature selection, and frequency-band search on all data can all leak. Fixed, prespecified processing differs from learning parameters from the entire test set, but causality and target-information conditions must still be stated.

### 7. Cross-dataset harmonization and confounding

Across datasets there may be changes in channel count, location, reference, sampling, stimulation, task, age, and clinical status. Identical channel names do not imply consistent spatial locations, references, or signal distributions. Explicit mapping should be done based on coordinates and definitions, retaining missing channels and interpolation markers. Resampling creates no new independent information and cannot recover high-frequency content missing from originally low-sampled data.

When class semantics differ across datasets, selecting a common label subset may change the research question; for example, retaining only left/right hand in four-class MI means the evaluation is no longer a four-class task. In cross-source classification, if target labels are strongly correlated with device/center, the model may rely on acquisition source rather than the intended brain activity. The distribution within each center/class should be examined and, where necessary, device-source prediction and appropriate control features evaluated. A high accuracy alone cannot establish that brain-intent decoding has been achieved.

Multimodal EEG+NIRS requires independent verification of temporal alignment and data quality. If EEG and NIRS windows depend on different temporal support, it should be made explicit whether all samples had been acquired at the time of decision; the slow hemodynamic response cannot be used with fixed long offline windows to directly claim low-latency online control.

### 8. Metrics, statistics, and baselines

Accuracy, balanced accuracy, macro F1, and ROC-AUC each answer different questions. For an imbalanced two-class P300 task, if the target proportion is 1/6, always predicting "non-target" can achieve 5/6 accuracy; this mathematical example shows that accuracy alone is insufficient. Target/non-target performance and complete character-selection results should be reported. AUC expresses ranking ability, not percentage correctness.

Asynchronous control requires reporting the false-activation rate during periods of no control:

$$
r_{\rm FA}=N_{\rm false}/T_{\rm idle}.
$$

Specify the no-control duration, trigger definition, merging of repeated events, and rejection policy. Continuous regression may report MAE, RMSE, correlation coefficient, and coefficient of determination; a high correlation does not mean amplitude and bias are correct, and R² may be negative. Communication may report actual correct characters/minute, errors, and correction costs; theoretical information transfer rate cannot ignore waiting, rejection, assistance, and language models.

For $n$ independent participants, one may aggregate with equal participant weight as $\bar s=n^{-1}\sum_i s_i$, which has a different meaning from pooling all trials. Across sessions, state whether aggregation is done per person or per session first; across datasets, report each dataset's result and heterogeneity. If one person has multiple sessions, all sessions, folds, or overlapping windows must not be treated as independent participants when computing confidence intervals. Paired comparisons should match algorithms on the same independent unit; small samples require appropriate inference and a statement of uncertainty.

It is recommended to retain simple baselines, domain-standard baselines, training budgets, and failure records. Chance level is determined by class distribution, scoring, and decision protocol, and is not universally 50%. Permutation tests should permute at units that preserve the dependency structure—for example, accounting for group structure among repeated trials within one person; the entire hierarchical dataset should not be shuffled indiscriminately.

## Implementation Flow and Key Parameters

1. Define the generalization target, labels, timing, permitted target information, primary metric, and baselines.
2. Build dataset cards for candidates and source relationships, predetermining inclusion and exclusion criteria.
3. Confirm raw data and licensing; after download, fix the version/checksum and retain source files.
4. Verify channels, units, events, artifacts, missing data, and tasks on loading, and build a data manifest.
5. Split by independent units first, then apply transforms that require training-time fitting and nested tuning.
6. Save predictions, scores, failures, test timing, and model identity for every evaluation.
7. Report finally on the untouched test set, interpreting offline, simulated-online, and real-online evidence separately.

BIDS provides ways to organize event files and other metadata; event tables can contain stimuli, responses, and other events, but using BIDS does not mean label semantics have been verified (BIDS, Events v1.11.2). Fix the version and validator in use; original label mappings and derivative relationships should still be stored separately.

A suggested evaluation protocol manifest (fictional identifiers, for research archiving only):

```yaml
protocol_id: example_cross_session_v1
dataset_id: fixed_source_revision
cohort_id: recorded_original_cohort
task: left_right_motor_imagery
split:
  unit: session
  chronological: true
  target_calibration: none
  manifest: recorded_split_file
preprocessing:
  fit_scope: training_only
  window_semantics: documented_relative_to_event
  causal: documented
metrics:
  primary: balanced_accuracy
  secondary: [confusion_matrix, per_subject_score]
statistics:
  unit: subject
  failures: retained_with_reason
```

This example is not an existing MOABB API configuration or a real experimental result. If leave-one-session-out is actually used instead of chronological ordering, the protocol must be modified accordingly. Any hyperparameters and channel selections must record their training-time scope of application.

## Performance Evaluation and Quality Control

| Check dimension | Audit requirement |
| --- | --- |
| Data source | Original and mirror DOIs, cohort, version, license |
| Samples | Actual participant count, sessions, runs, events, and valid-trial denominator |
| Signal | Channels, units, reference, sampling rate, labels, and anomalies |
| Independence | Same-source/augmented/pretraining overlap, use of test data |
| Evaluation | Outer splits, inner tuning, metrics, rejection, and statistical unit |
| Failures | Mark not-downloaded, corrupted, unlabeled, and algorithm errors separately |
| Extrapolation | Population, device, task, deployment, timing, and clinical limitations |

For the expected $N$ evaluation units, report the completed count and failure categories. Averaging only over successful participants may introduce bias; one may report a prespecified common comparable subset while also listing full coverage and reasons for non-evaluability. After algorithm updates, affected protocols must be re-evaluated, and cached scores from different versions must not be mixed.

## Relationship to Brain-Computer Interfaces

Public data can help screen algorithms, test cross-subject and cross-day robustness, and improve research reproducibility. But high offline scores do not prove real feedback adaptation, independent home use, medical-device safety, or clinical benefit. Multicenter clinical trials additionally require participants, actual devices, controls, clinical endpoints, and safety follow-up; HIL and real-time online tests evaluate system causality, timing, and anomalous behavior. None of these forms of evidence can be replaced by the same public-data leaderboard.

## Representative Studies and Reproduction Information

1. The official PhysioNet EEGMMIDB v1.0.0 HTML specifies 14 runs (two baselines and four motor/imagery tasks each repeated three times), 64 EEG, 160 Hz, and EDF+. T1/T2 denote left/right fist or both fists/both feet depending on the run, so a uniform left/right-hand label cannot be used across all data. The official license is ODC Attribution v1.0. The full data description and file directory were verified; per-participant data were not downloaded (PhysioNet, EEGMMIDB v1.0.0).
2. 2a/2b are different tasks of the competition data; MOABB documentation specifies 2a as 9 participants, 2 sessions and 2b as 9 participants, 5 sessions. The current loading documentation for 2a offers several options for handling source artifact markers, and actual epoch exclusion depends on configuration; these conditions must be fixed for reproduction. MOABB was not installed and data loading was not performed (BBCI, Competition IV; MOABB, BNCI2014\_001; MOABB, BNCI2014\_004).
3. The formal abstract by Wang et al. reports 35 healthy participants (8 experienced, 27 naïve), 40 targets, 6 blocks per participant, and 40 trials per block. This configuration supports train/test splitting by block, but a single session cannot demonstrate cross-day generalization. The abstract search and official MOABB data page were verified; data were not downloaded (Wang et al., 2017, IEEE TNSRE; MOABB, Wang2016).
4. The original TU Berlin entry for the public EEG+NIRS data of Shin et al. describes 29 participants and per-channel quality information; experiments A/B correspond to MI and mental arithmetic/rest, respectively. MOABB documentation lists EEG at 200 Hz and NIRS at 12.5 Hz; these are the stated acquisition conditions, while actual modality loading and raw timing remain to be checked. The NEMAR A/B mirror and the original data must not be double-counted as independent cohorts (Shin et al., 2017, IEEE TNSRE; TU Berlin, hBCI; MOABB, Shin2017A).
5. The DOI of the public Dryad archive by Willett et al. was verified, published in 2021 with an update record; not all files, license details, and analysis code were checked, and no character error rate or cross-subject performance that was not run is reported (Willett et al., 2021, Dryad).

## Applicability Limits and Failure Conditions

- Mirrors, derivative data, and different tasks from the same cohort are not independent external validation.
- Random windows, preprocessing fitted on all data, test-set tuning, and pretraining overlap can cause leakage.
- Cue labels, neural activity, actual intention, and behavioral output are not the same variable.
- Differences in classes, timing, channels, and reference can cause cross-dataset confounding.
- Public download does not equal unrestricted redistribution or suitability for clinical use.
- Offline classification, continuous asynchronous control, real user experience, and clinical benefit require different evidence.

To be supplemented: actual per-dataset downloads and raw-file verification, full license texts, cohort overlap checks, version-fixed preregistered cross-dataset evaluation, and independent clinical and online validation. No benchmark was run and no measured scores were generated.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/MOABB Benchmark Evaluation|MOABB Benchmark Evaluation]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Multicenter Clinical Trial Design|Multicenter Clinical Trial Design]]; Software Version and Model Traceability; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Real-Time Processing and Buffer Scheduling|Real-Time Processing and Buffer Scheduling]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Neural Data Encryption and Access Control|Neural Data Encryption and Access Control]]. Wikilink targets to be verified.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Jayaram & Barachant, 2018, J Neural Eng)|Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs|2018, 15:066011|<https://pubmed.ncbi.nlm.nih.gov/30177583/>|Original methodological study|Indexed abstract; unified benchmark, not recomputed |
| (PhysioNet, EEGMMIDB v1.0.0)|EEG Motor Movement/Imagery Dataset|2009, v1.0.0|<https://doi.org/10.13026/C28G6P>; <https://physionet.org/content/eegmmidb/1.0.0/>|Official data|Full HTML description and directory; not downloaded |
| (BBCI, Competition IV)|BCI Competition IV|2008 competition material|<https://www.bbci.de/competition/iv/>; <https://bbci.de/competition/iv/download/>|Original competition entry|Tasks and download list; not all data descriptions read or downloaded |
| (MOABB, BNCI2014\_001)|MOABB contributors. BNCI2014\_001|Rolling API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2014_001.html>|Data-loading documentation|9 participants, 2 sessions, source artifact handling; not executed |
| (MOABB, BNCI2014\_004)|MOABB contributors. BNCI2014\_004|Rolling API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2014_004.html>|Data-loading documentation|9 participants, 5 sessions, and channels; not executed |
| (Lee et al., 2019, GigaScience)|Lee MH et al. EEG dataset and OpenBMI toolbox for three BCI paradigms: an investigation into BCI illiteracy|8:giz002|<https://doi.org/10.1093/gigascience/giz002>; <https://pubmed.ncbi.nlm.nih.gov/30698704/>|Original open-data paper|Abstract search; 54 participants and paradigms; not downloaded |
| (MOABB, Lee2019\_MI)|MOABB contributors. Lee2019\_MI|Rolling API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.Lee2019_MI.html>|Data-loading documentation|MI configuration; not all OpenBMI paradigms |
| (Wang et al., 2017, IEEE TNSRE)|Wang Y et al. A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces|2017 journal|<https://pubmed.ncbi.nlm.nih.gov/27849543/>|Original data paper|Abstract search; 35 participants, 40 targets, 6 blocks; direct access restricted |
| (MOABB, Wang2016)|MOABB contributors. Wang2016|Rolling API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.Wang2016.html>|Data-loading documentation|Sampling rate, channels, targets, and sessions |
| (Shin et al., 2017, IEEE TNSRE)|Shin J et al. Open Access Dataset for EEG+NIRS Single-Trial Classification|2017|<https://doi.org/10.1109/TNSRE.2016.2628057>|Original data paper|Abstract search; two paradigms |
| (TU Berlin, hBCI)|Open access dataset for simultaneous EEG and NIRS Brain-Computer Interface (BCIs)|Original data release page|<https://doc.ml.tu-berlin.de/hBCI/>|Official data entry|29 participants, quality information; not downloaded |
| (MOABB, Shin2017A)|MOABB contributors. Shin2017A|Rolling API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.Shin2017A.html>|Data-loading documentation|EEG/NIRS sampling description; actual loading to be verified |
| (Willett et al., 2021, Dryad)|Willett F et al. Data from: High-performance brain-to-text communication via handwriting|released 2021-04-15, updated 2021-10-15|<https://doi.org/10.5061/dryad.wh70rxwmv>|Public data archive|Official catalog; not downloaded or reproduced |
| (BIDS, Events v1.11.2)|BIDS contributors. Events|v1.11.2, official documentation page|<https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html>|Data-organization specification|Event semantics and metadata; rolling stable link, validator not run |
