---
publish: true
aliases:
  - MOABB
  - Mother of All BCI Benchmarks
  - MOABB benchmark evaluation
  - Open BCI Benchmark Evaluation
title: MOABB Benchmark Evaluation
description: Use the open Mother of All BCI Benchmarks framework to organize EEG datasets, paradigms, decoding pipelines, and evaluation protocols; conduct reproducible within-session, cross-session, and cross-subject algorithm comparisons; and correctly handle data leakage, statistical inference, and the boundary of generalization to deployment.
created: 2026-12-18T18:31:34.770Z
---

# MOABB Benchmark Evaluation

> **In one sentence:** MOABB (Mother of All BCI Benchmarks) is an open algorithm-benchmarking framework for brain–computer interfaces. By unifying data access, paradigm definitions, decoding pipelines, and evaluation protocols, it gives algorithm comparisons across multiple EEG datasets clearer conditions for reproducibility (Jayaram & Barachant, 2018, J Neural Eng; Chevallier et al., 2024, arXiv).

## Quick Understanding

MOABB's role is not to provide a single EEG dataset called MOABB, nor to produce a universal accuracy leaderboard valid for all brain–computer interfaces. It maps EEG datasets from different sources, acquisition conditions, and tasks onto data readable through a common interface, and compares algorithms using unified paradigms and evaluation rules.

A scientifically meaningful benchmark result must answer: which datasets were used, which subjects and sessions, what task and preprocessing, how training and testing were split, how hyperparameters were selected, which metric was finally used for evaluation, and at what statistical unit the results were aggregated.

**Dataset → Paradigm → Pipeline → Evaluation protocol → Results and statistical analysis.**

For example, the same CSP+LDA classifier under random folds within one session, transferred across different days for the same person, and transferred to a person never seen before are three different scientific questions. Even if all output scores in the 0–1 range, they cannot be treated as the same kind of algorithm capability. MOABB's main value lies in the explicitness of the comparison conditions, not in the algorithm names themselves.

## Method Objectives and Applicability

This node focuses on MOABB's public EEG datasets and offline decoding benchmarks, covering representative paradigms such as motor imagery (MI), P300/ERP, and SSVEP. The software catalog changes with versions, so the inclusion count of the original paper is not treated as a fixed size for the current software. Other extended paradigms or data must be verified against the specific version and data documentation. MOABB cannot directly replace invasive neural interfaces, real online control, or clinical efficacy studies.

| Object | Research question | Main boundary |
| --- | --- | --- |
| Within-session evaluation | Generalization to independent trials within the same session for a known subject | Drift on future dates not tested |
| Cross-session evaluation | Generalization across different sessions of the same subject | Not transfer to unseen subjects |
| Cross-subject evaluation | Using other people's data to predict the target subject | Whether target data may participate in training must be stated |
| Learning curve | Relationship between the amount of training and performance | Sampling method and test set must be fixed |
| Cross-dataset study | Generalization across devices, populations, or protocols | Not the same as simply running cross-validation separately on multiple datasets |

Cross-dataset comparison usually means repeating the evaluation on multiple datasets and then aggregating results; cross-dataset transfer means the training set and test set come from different datasets. The two must not be confused. The current software's implementation and support for different transfer modes should be checked against the API of the version in use.

## Basic Principles

### 1. Five Levels of Abstraction and Data Identity

| Level | Meaning | What must be fixed |
| --- | --- | --- |
| Dataset | Data download, loading, and metadata | Dataset class, source, version, license, subjects, sessions |
| Paradigm | Converting raw recordings into specified task samples | Events, classes, windows, channels, frequency bands, resampling, scoring |
| Pipeline | Algorithm combination from trial input to prediction | Features, estimator, hyperparameters, training, and preprocessing |
| Evaluation | Splitting samples and repeatedly fitting and scoring | Split unit, seed, target calibration, internal tuning |
| Analysis | Aggregating results and comparing algorithms | Pairing, statistical unit, effect size, multiple comparisons |

The official API defines evaluation as the process of generating generalization statistics from subjects, sessions, and trials; metrics may vary with the task and paradigm (MOABB Docs, API). Original datasets have their own research designs and licenses; reading them through MOABB does not change the conditions of data use, nor does it prove that all data share the same channels, reference, or event definitions.

For EEG trials with a fixed window and fixed channels, one can generally write

$$
X\in\mathbb R^{N\times C\times T}
$$

where $N$ is the number of trials, $C$ the number of EEG channels, and $T$ the number of sample points per trial; there are also labels $y$ and metadata $M$, such as subject, session, and run. The actual software may also return structures such as MNE Epochs, whose shape depends on the interface and paradigm. The channel order, units, time window, classes, and sampling rate of the data must all be part of the feature contract. Matrices with different electrode orders must not be treated as the same spatial coordinates merely because their input dimensions match.

### 2. Paradigms and Task Definitions

| Paradigm | Observable signal | Common algorithms | Comparison caveats |
| --- | --- | --- | --- |
| MI | Rhythmic and spatial-covariance changes related to imagined movement | CSP, FBCSP, Riemannian covariance, deep networks | Left/right hand differs from hand/foot tasks; number of classes and windows differ |
| P300/ERP | Event-locked evoked responses and related potentials | xDAWN, spatiotemporal features, LDA, Riemannian methods | Target/non-target ratio; single-stimulus differs from full selection |
| SSVEP | Responses related to visual stimulus frequency and harmonics | CCA, filter-bank CCA, template correlation methods | Number of frequencies, window length, template training, and actual presentation conditions |

Different paradigms may use different scoring rules; a binary AUC and a four-class accuracy cannot be ranked directly against each other. The official benchmark results page explicitly states that for the MI scenario, ROC-AUC is used for binary classification and accuracy for more than two classes; this rule belongs to the corresponding paradigm and results-page settings, and does not mean every MOABB evaluation is limited to these two metrics (MOABB Docs, Paper Results; MOABB Docs, Paradigm Example).

### 3. Mathematical Meaning of a Typical Pipeline

Taking common spatial pattern (CSP) for MI as an example, in a simplified binary covariance model one searches for a spatial filter $w$:

$$
\max_w\frac{w^\mathsf T C_1w}{w^\mathsf T(C_1+C_2)w}.
$$

$C_1,C_2$ are class-conditional covariance estimates from the training set. This optimization can be expressed as a generalized eigenvalue problem; practical implementations must consider trace normalization, regularization, rank, reference, and the number of spatial filters selected. The filtered temporal variance or log variance can be fed into a classifier. CSP must be estimated using only the current training fold; one must not first compute the spatial filter using all labels and then perform cross-validation.

For covariance methods, if the single-trial data $X_i$ has been mean-centered over time, the sample covariance can be defined as:

$$
\widehat C_i=\frac{1}{T-1}X_iX_i^\mathsf T.
$$

When $T$ is insufficient or operations such as referencing cause a rank drop, $\widehat C_i$ may be only positive semidefinite. A common shrinkage form is $(1-\lambda)\widehat C_i+\lambda\mu I$, where $\mu$ is an appropriate scale; $\lambda$ and the estimation rule must correspond to the pipeline version. For positive-definite matrices $A,B$, the affine-invariant Riemannian distance can be written as

$$
d_R(A,B)=\|\log(A^{-1/2}BA^{-1/2})\|_F.
$$

This differs from taking a Euclidean distance directly on raw waveforms. Riemannian minimum distance to mean classification (MDM) compares the test covariance with class centers estimated from training data; tangent-space methods map covariances to the tangent space at a reference point before classification. Whether the centers, reference point, cross-sample normalization, or target-domain calibration use test data determines whether the actual evaluation is inductive learning or a transfer protocol that permits target information.

xDAWN-type algorithms for P300 use training-period events and signal estimates to enhance the spatial representation of evoked responses; CCA for SSVEP evaluates correlation between the EEG and predetermined reference signals. CCA variants using individually trained templates differ from standard reference CCA, which requires no individual labels. Deep networks additionally require recording the data shape, optimization, early stopping, number of training epochs, initialization, random seeds, hardware, and failed trials. The above are general algorithmic principles and do not imply that every MOABB pipeline with a corresponding name uses the same implementation; the specific configuration should lock the version and parameters.

### 4. Train–Test Splits and Levels of Generalization

| Protocol | Training source | Test source | Interpretation |
| --- | --- | --- | --- |
| WithinSession | Some trials from the same subject and same session | Trials in that session not used for fitting | Within-session generalization |
| CrossSession | Other sessions of the same subject | A held-out complete session | Cross-session generalization |
| CrossSubject | Other subjects | A held-out subject | Cross-person generalization |
| Target calibration | Source data plus explicitly permitted target calibration data | Remaining independent test samples from the target | Transfer under target-calibration conditions |
| Chronological | Past sessions or earlier time periods | Future time periods | A deployment problem closer to real temporal order |

In the official documentation, `WithinSessionSplitter` defaults to five folds, stratified K-fold, with shuffling; grouping can be configured. `CrossSessionSplitter` defaults to grouping by session and uses LeaveOneGroupOut; the documentation notes that CrossSessionEvaluation reads data subject by subject. The official documentation for `CrossSubjectEvaluation` states that by default the training phase uses only source subjects and performs no target calibration; there are also target-data modes and custom split configurations (MOABB Docs, WithinSessionSplitter; MOABB Docs, CrossSessionSplitter; MOABB Docs, CrossSubjectEvaluation).

Note: leave-one-session-out may use sessions after the target session, so it is not equivalent to predicting the future from the past alone. If the research goal is long-term deployment, a chronological split must be defined separately; the default cross-session evaluation must not be called true prospective validation. Using unlabeled target data for alignment or adaptation is also a different protocol, and the time point and scope at which target data becomes available must be specified.

### 5. Information Leakage and Nested Validation

For outer split $k$, with training set $\mathcal T_k$ and test set $\mathcal E_k$, one must have $\mathcal T_k\cap\mathcal E_k=\varnothing$, and separation must be maintained at the independent unit required by the scientific question (for example, subject or session). Non-overlapping trial indices alone are insufficient: after a single original trial is cut into overlapping windows or augmented samples, they may still cross the train–test boundary.

The outer test set is used for final evaluation, and inner training/validation for selecting the hyperparameter $\lambda$:

$$
\lambda_k^\ast=\arg\max_\lambda
\operatorname{CV}_{\rm inner}(\mathcal T_k;\lambda),
\qquad s_k=\operatorname{Score}(f_{\lambda_k^\ast,\mathcal T_k},\mathcal E_k).
$$

Inner splits must also match the corresponding generalization target, avoiding the use of only random trial splits to represent the target-transfer problem in a cross-subject experiment. If preprocessing involves fitting across trials (for example, spatial filtering, normalization, feature selection, data-driven artifact models), it should be placed inside the training pipeline or handled under a rigorously stated protocol. Fixed filtering operations with no cross-sample fitting differ from estimating statistical parameters using the whole dataset; however, offline filtering may use future time points, so even in the absence of label leakage this cannot directly establish online causal performance.

Typical failures include: using test labels to select frequency bands; repeatedly optimizing a network on the outer test set and still calling it independent; using all sessions of every subject for normalization while claiming no target data was seen; performing overlapping-window augmentation before splitting so that segments from the same source cross folds; and retaining only algorithm–subject combinations that ran successfully.

### 6. Metrics and Statistical Units

Accuracy is

$$
Acc=\frac{1}{N}\sum_{i=1}^N\mathbf1(\hat y_i=y_i).
$$

For tasks with class imbalance, one can supplement it with balanced accuracy $\frac1K\sum_{c=1}^{K}TP_c/N_c$, per-class recall, a confusion matrix, and so on. Binary ROC-AUC can be understood as the probability that a randomly drawn positive sample scores higher than a randomly drawn negative sample (counting ties as half):

$$
AUC=P(s^+>s^-)+\tfrac12P(s^+=s^-).
$$

AUC measures ranking ability, not accuracy at a fixed threshold, and it does not provide an actual false-trigger rate. A model with an AUC of 0.85 must not be written as having 85% accuracy. If a task requires asynchronous control, continuous output, or language-model assistance, task-specific metrics are needed; offline AUC is insufficient to infer online functionality.

If there are $K$ folds for the same subject–session combination, the protocol may first compute the within-session mean $\bar s_{is}=K^{-1}\sum_k s_{isk}$. If fold sizes differ, this mean of fold scores may differ from the metric computed by pooling predictions across all folds, so the aggregation method used must be preserved. The official MOABB results page states that within-session five-fold scores are averaged first and then returned as one score per subject–session, with the standard deviation computed from those scores rather than from all folds (MOABB Docs, Paper Results).

Further aggregation can use equal weight per session, per subject, or per dataset; different schemes answer different questions. Differing numbers of sessions per subject change the weights; if the goal is to represent a typical subject, aggregation should first be defined at the subject level. Subjects from multiple datasets may not be independent or may overlap in origin, and equal weighting by dataset does not automatically resolve heterogeneity.

### 7. Paired Comparisons and Meta-Analysis

For the same subject or matched evaluation unit $i$, compare the score difference between algorithms A and B, $d_i=s_{Ai}-s_{Bi}$. Under appropriate assumptions, one can report the mean difference and the standardized paired effect $d_z=\bar d/s_d$, where $s_d$ is the standard deviation of the differences. If $s_d=0$, this standardized quantity is undefined. This formula is a general paired-effect example and does not guarantee that the current version inside MOABB uses exactly the same formula.

MOABB's `compute_dataset_statistics` documentation gives `perm_cutoff=20`, used to choose the threshold between a permutation and a Wilcoxon test; the official statistics tutorial also shows dataset-level standardized effects and cross-dataset combined results (MOABB Docs, Dataset Statistics; MOABB Docs, Statistical Analysis). The specific paired aggregation, one-/two-sided testing, p-value correction, effect size, and pooling weights should be checked against the actual software source code and version; their details must not be assumed from API names alone.

If Stouffer-type p-value combination is used, p-values with the appropriate direction and tail definition are usually first converted to $z_j$ and then combined with justified weights as $Z=\sum_jw_jz_j/\sqrt{\sum_jw_j^2}$; its common form relies on independence and the distribution under the null hypothesis. Cross-dataset overlap, effect heterogeneity, and small samples all affect interpretation. Combined significance must not replace the raw performance and clinical relevance of each dataset. For pairwise comparisons of multiple pipelines, hypotheses, correction method, and effect size should be defined in advance, to avoid deciding the "champion" after the fact by the smallest p-value.

## Implementation Workflow and Key Parameters

### 1. Define the Version and Benchmark Scope

The original 2018 paper reported 12 public datasets and more than 250 subjects; the 2024 benchmark preprint reported 36 datasets and 30 pipelines. The current official changelog lists MOABB 1.8.0 (2026-10-06), and the software catalog has expanded, so the 36 from the old paper must not be used as the current dataset count (Jayaram & Barachant, 2018, J Neural Eng; Chevallier et al., 2024, arXiv; MOABB Docs, Changelog). No software was installed in this pass; the version record is release information verified in the official changelog and does not prove that the latest version is consistent across all distribution channels. Reproduction experiments must lock the actually installable release artifacts and dependencies.

### 2. Dataset Examples

| Class | Official catalog record | Suitable questions |
| --- | --- | --- |
| BNCI2014\_001 | 9 people, 2 sessions, 25 channels (22 EEG), 250 Hz, 4 classes | Within-/cross-session, multi-class or selected binary MI |
| BNCI2014\_004 | 9 people, 5 sessions, 6 channels (3 EEG), 250 Hz, 2 classes | Binary MI, multi-session transfer |

Source: (MOABB Docs, BNCI2014\_001; MOABB Docs, BNCI2014\_004). The total channel count includes non-EEG channels; the EEG channels actually selected by the paradigm, the labels, and the valid trials must be verified from the loaded data. The official data pages list licenses, and use and sharing follow the original data licenses; no data was downloaded and no original competition files were checked in this pass.

### 3. Minimal Illustrative Script

The following example is compiled from the official Quickstart and evaluation API. It aims to define a checkable binary MI within-session CSP+LDA baseline and does not claim to have been run or to have produced scores. It should be executed in a locked software environment compatible with the API; if the version differs, first check the constructors and return fields.

```python
from moabb.datasets import BNCI2014_001
from moabb.paradigms import LeftRightImagery
from moabb.evaluations import WithinSessionEvaluation
from mne.decoding import CSP
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.pipeline import make_pipeline

dataset = BNCI2014_001()
dataset.subject_list = [1, 2]  # teaching subset, not the full benchmark
paradigm = LeftRightImagery(fmin=8, fmax=30)

pipelines = {
    "CSP+LDA": make_pipeline(
        CSP(n_components=4, reg="ledoit_wolf", log=True),
        LinearDiscriminantAnalysis(solver="lsqr", shrinkage="auto")
    )
}
evaluation = WithinSessionEvaluation(
    paradigm=paradigm,
    datasets=[dataset],
    random_state=42,
    overwrite=True,
    n_jobs=1,
)
results = evaluation.process(pipelines)
print(results)
results.to_csv("moabb_example_results.csv", index=False)
```

This example selects the left/right-hand binary case, two subjects, 8–30 Hz, and a fixed-parameter pipeline. It does not reproduce the 2024 multi-dataset benchmark; the parameters are pedagogical choices, not an optimal configuration. `overwrite=True` is intended to avoid accidentally reusing existing scores; the actual cache directory and handling of old results depend on the version documentation. CSP is placed inside the scikit-learn Pipeline so that it is fitted on the training fold; if tuning is performed, an additional inner split appropriate to the task must be set up. Accuracy, runtime, or confidence intervals must not be reported when the example has not been executed.

### 4. Experiment Record Checklist

| Item | What to record |
| --- | --- |
| Software | Versions, commits, and dependency lists for MOABB, MNE, scikit-learn, pyRiemann, etc. |
| Data | Dataset names, original sources, version or checksum, license, subject and session ranges |
| Paradigm | Classes, events, tmin/tmax, frequency bands, channels, resampling, scoring rules |
| Splits | Training/test indices, subjects, sessions, run, seed, target calibration |
| Algorithm | Full pipeline, hyperparameters, inner search space, training and random state |
| Execution | Hardware, threads, GPU, cache, runtime, errors, and failures |
| Results | Scores per evaluation unit, statistical protocol, effects, intervals, full denominators |
| Reproduction | Raw data access method, code, output version, and environment constraints |

The official Quickstart and API can support building a basic framework (MOABB Docs, Quickstart; MOABB Docs, API). Full reproduction additionally requires checking the actually loaded data and software differences; saving only a results CSV or a paper table is insufficient. Whether cache keys fully cover changes in parameters, version, and input data requires independent verification, to avoid mixing old results with new settings.

## Performance Evaluation and Quality Control

### 1. Fair Comparison

Under the same research question, one should use matched data, the same splits, and equally available labels; when a task permits algorithms to use different reasonable internal preprocessing, these differences must also be stated as part of the algorithm. One must not force all paradigms to use the same frequency band or fixed channel set, nor let one algorithm search repeatedly on the test set while others use fixed parameters.

For algorithm failures, missing data, insufficient memory, failure to converge, and rank-deficient data, the corresponding records should be retained and inclusion rules stated. If two algorithms are compared only on the subset of data where both succeeded, that subset and its difference from the full set should be reported, to avoid survivorship bias.

### 2. Statistical and Reproducibility Quality-Control Matrix

| Check item | Acceptance question |
| --- | --- |
| Data and labels | Are classes, events, and sample origins correct? |
| Independence | Is the split made at the actual generalization unit, and do derived samples cross boundaries? |
| Preprocessing | Are training-fitted parameters, causality, and referencing explicit? |
| Scores | Do metric, chance level, denominator, and aggregation method match? |
| Statistics | Are subject pairing, heterogeneity, effects, and multiple comparisons clear? |
| Resources | Are hardware, runtime, and cache comparable? |
| Failures | Are unevaluable data, algorithms, or trials fully retained? |
| Reproduction | Are version, code, configuration, data, and raw outputs sufficient to repeat? |

Independent, balanced binary trials with fixed probability can use a binomial distribution to describe the chance number of correct responses, but actual cross-validation predictions may be correlated through shared training data, the same subjects, and overlapping samples. Significance analysis should choose a method appropriate to the evaluation unit and split structure, and must not assume that every fold or every trial is an independent clinical sample. Report effect sizes and intervals, not only p-values.

### 3. Runtime and Online Performance

Benchmark computation time must state which stages are included: download, loading, preprocessing, training, hyperparameter search, inference, and caching. CPU/GPU, number of threads, data scale, and version affect the result. Batch offline inference time differs from actual feedback latency under continuous causal processing. MOABB scores also generally do not involve real-user adaptation, feedback devices, runtime failures, or human safety. For deployment, real-time replay, closed-loop online testing, and hardware-in-the-loop validation must be carried out separately.

## Relationship to Brain–Computer Interfaces

MOABB supports screening EEG decoding algorithms under a unified protocol, testing cross-subject/cross-session generalization, and studying reproducibility. It cannot convert offline performance directly into communication rate, functional improvement, clinical benefit, or safety. The AUC for motor imagery does not represent the probability that a real user triggers falsely without a cue; a P300 single-stimulus classification score is not the same as full spelling accuracy; and a fixed-window SSVEP classification accuracy is not the same as actual control efficiency with feedback and waiting costs.

Therefore benchmark results should serve as one piece of evidence for method selection and scientific comparison. Timing on real devices, actual use, recalibration burden, and risk-related functions still require independent validation.

## Representative Studies and Reproduction Information

### 1. The Original 2018 MOABB Paper

(Jayaram & Barachant, 2018, J Neural Eng) was formally published in 2018 and reported a comparison of decoding algorithms across 12 public datasets and more than 250 subjects, proposing a unified open framework for the problems of small sample sizes and insufficient reproducibility in BCI. The official DOI is 10.1088/1741-2552/aadea0. This pass verified the PubMed abstract and the official citation page but did not recompute the differences between algorithms figure by figure. The scale described in the paper refers to its experiments at that time, not to an upper limit on the software's later inclusion.

### 2. The 2024 Large-Scale Benchmark

The public preprint (Chevallier et al., 2024, arXiv) evaluated 30 pipelines on 36 public EEG datasets, consisting of 14 MI, 15 P300, and 7 SSVEP datasets; the algorithm categories were 11 raw-signal correlation methods, 13 Riemannian methods, and 6 deep-learning methods. The authors report that covariance-based Riemannian methods performed better under the conditions tested and discuss issues such as the need for sufficient training data for deep models. This is an observation under that study's tasks, algorithms, and training configurations; it cannot assert that any Riemannian method is necessarily superior to any deep-learning algorithm.

This pass verified the authors, abstract, and searched body-text passages of the arXiv HTML text, together with the official results page's public tables and aggregation notes. No formally peer-reviewed journal version was confirmed, so it is cited as a preprint and not described as an established journal paper. The 36×30 benchmark was not rerun, nor was the current software version substituted for the paper's environment to claim reproduction of the original results.

### 3. Software and Documentation Reproduction Boundaries

The official repository is <https://github.com/NeuroTechX/moabb>, and the software citation entry point is in the official documentation. This pass verified the 1.8.0 changelog date, evaluation split documentation, and results page; no code or data was downloaded and no dependencies were installed. API documentation links are rolling web pages, so the version and an archive must be saved in a formal reproduction. The script in this note is a minimal teaching example and provides no scores that have not been run.

## Applicability Limits and Failure Conditions

- MOABB is an evaluation framework, not a single dataset or a unified clinical metric.
- Default splits may not satisfy prospective temporal order; whether target data is available must be stated explicitly.
- Trial-level, session-level, subject-level, and dataset-level statistics must not be mixed.
- AUC, accuracy, communication, and functional metrics from different paradigms and classes cannot be compared directly.
- Heterogeneity in population, equipment, and tasks across public datasets limits generalization; software upgrades may change data loading and evaluation behavior.
- Offline benchmarks do not establish real-time, stable, long-term usability, or clinical safety.

To be supplemented: actual script execution in a fixed environment, verification of the full dataset and licenses, recomputation of the original preprint's experimental configuration and results, version-locked inspection of the statistical source code, and independent prospective and online evaluation. No results were generated in this pass that mimic a real benchmark.

## Related Nodes

Closed-loop online debugging; real-time processing and buffer scheduling; software version and model traceability; neural data encryption and access control; functional near-infrared spectroscopy (fNIRS); electrocorticography (ECoG) recording techniques. The last two are used for methodological boundary comparison and do not imply that MOABB covers all their data. Archiving and wikilinks remain to be verified.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Jayaram & Barachant, 2018, J Neural Eng)|Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs|15:066011|<https://doi.org/10.1088/1741-2552/aadea0>; <https://pubmed.ncbi.nlm.nih.gov/30177583/>|Original method paper|Abstract; 12 datasets, more than 250 people, not recomputed |
| (Chevallier et al., 2024, arXiv)|Chevallier S, Carrara I, Aristimunha B et al. The largest EEG-based BCI reproducibility study for open science: the MOABB benchmark|arXiv:2404.15319, 2024-04-03|<https://arxiv.org/abs/2404.15319>|Public preprint|HTML body, abstract, and official results; 36 datasets, 30 pipelines, journal version not confirmed |
| (MOABB Docs, API)|MOABB contributors. API and Main Concepts|Official rolling documentation, retrieved 2026-12-08|<https://moabb.neurotechx.com/docs/api.html>|Software documentation|Evaluation, paradigms, data abstraction |
| (MOABB Docs, Quickstart)|MOABB contributors. Quickstart|Official rolling documentation|<https://moabb.neurotechx.com/docs/README.html>|Software documentation|Examples and software citation entry point; code not run in this note |
| (MOABB Docs, Changelog)|MOABB contributors. What's new|Records 1.8.0, 2026-10-06|<https://moabb.neurotechx.com/docs/whats_new.html>|Software version record|Official changelog, not the actual installed environment |
| (MOABB Docs, Paper Results)|MOABB contributors. The largest EEG-based Benchmark for Open Science|Official results page|<https://moabb.neurotechx.com/docs/paper_results.html>|Research results and documentation|Within-session five folds, scoring, and aggregated statistical units |
| (MOABB Docs, WithinSessionSplitter)|MOABB contributors. WithinSessionSplitter|Official API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.evaluations.WithinSessionSplitter.html>|Software documentation|Default stratified five folds, grouping configuration |
| (MOABB Docs, CrossSessionSplitter)|MOABB contributors. CrossSessionSplitter|Official API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.evaluations.CrossSessionSplitter.html>|Software documentation|Session grouping and leave-one-group-out validation |
| (MOABB Docs, CrossSubjectEvaluation)|MOABB contributors. CrossSubjectEvaluation|Official API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.evaluations.CrossSubjectEvaluation.html>|Software documentation|Training/target-calibration modes and splits, not executed |
| (MOABB Docs, Paradigm Example)|MOABB contributors. Explore Paradigm Object|Official example|<https://moabb.neurotechx.com/docs/auto_examples/data_management_and_configuration/plot_explore_paradigm.html>|Software documentation|Scoring and paradigm examples |
| (MOABB Docs, Dataset Statistics)|MOABB contributors. compute\_dataset\_statistics|Official API documentation|<https://moabb.neurotechx.com/docs/generated/moabb.analysis.meta_analysis.compute_dataset_statistics.html>|Software documentation|perm\_cutoff defaults to 20, source not inspected line by line |
| (MOABB Docs, Statistical Analysis)|MOABB contributors. Statistical Analysis and Chance Level Assessment|Official tutorial|<https://moabb.neurotechx.com/docs/auto_examples/advanced_examples/plot_statistical_analysis.html>|Software tutorial|Effect and cross-dataset aggregation examples; not executed |
| (MOABB Docs, BNCI2014\_001)|MOABB contributors. BNCI2014\_001|Official dataset documentation|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2014_001.html>|Dataset description|9 people, 2 sessions, 22 EEG, 250 Hz, 4 classes; not downloaded |
| (MOABB Docs, BNCI2014\_004)|MOABB contributors. BNCI2014\_004|Official dataset documentation|<https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2014_004.html>|Dataset description|9 people, 5 sessions, 3 EEG, 250 Hz, 2 classes; not downloaded |
