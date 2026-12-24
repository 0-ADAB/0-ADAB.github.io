---
publish: true
type: technical_comparison
title: "Traditional Classification, Riemannian Geometry and Deep EEG Decoding Compared"
description: "Organizes the representation, models, training, generalization, real-time deployment, and fair evaluation of conventional classification, Riemannian geometry, and deep learning decoding approaches under the same EEG tasks, data benchmarks, and validation protocols; currently a structural review draft."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Traditional Classification, Riemannian Geometry and Deep EEG Decoding Compared

> **Comparison objective:** On the basis of specified electroencephalography tasks, input data, feature representations, model training conditions, and validation protocols, understand the actual differences among conventional classification, Riemannian geometry, and deep learning decoding approaches, as well as the scope of comparison supported by existing evidence.
>
> [!warning] Draft status
> This draft is organized according to D-11 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Foundation node text, human review records, and original scientific evidence have not yet been obtained. The method names, comparison matrices, and evaluation protocols below are candidate editorial organization, not verified mechanisms, experimental results, or model-selection conclusions.

## Comparison Scope and Objects

### Shared Tasks and Levels of Comparison

This note focuses on decoding methods in scalp [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]] (EEG) brain–computer interfaces. The primary comparison scope is classification tasks with explicit labels and evaluation protocols; continuous estimation, sequence generation, and other output tasks are included only where they bear an actual relationship to the classification approaches, and are not evaluated together directly.

The master blueprint designates three candidate directions: conventional classification, Riemannian geometry, and deep EEG decoding. These are not presupposed to be strictly mutually exclusive algorithm categories: the formal version must distinguish feature representation, geometric space, classifier, network architecture, and the complete decoding pipeline, allowing combination methods to be described according to actual implementation.

| Candidate direction | Representative objects to be verified | Editorial focus of this note |
| --- | --- | --- |
| Conventional Classification | Linear Discriminant Analysis (LDA), Support Vector Machine (SVM), logistic regression, etc. | Input features, discriminative models, training conditions, and complete pipeline |
| Riemannian Geometry | Covariance-based Minimum Distance to Mean (MDM), tangent-space mapping and subsequent classification | Matrix representation, geometric definitions, reference objects, and classification methods |
| Deep Learning | EEGNet and other convolutional networks, temporal models, and other verified EEG networks | Data input, network architecture, training strategy, output, and deployment conditions |
| Hybrid implementations (as needed) | Combining spatial features with learned models, geometric representations with classifiers, etc. | Actual component dependencies, independent contributions, and combined verification |

Candidate names do not indicate that reviewed corresponding nodes already exist in this knowledge base. Formal inclusion must be based on actual Foundation content and original sources.

### Adjacent Curation Boundaries

- D-09 covers preprocessing, artifact control, and signal preservation.
- D-10 covers mathematical definitions and estimation conditions of time–frequency, spatial, and covariance features.
- D-12 covers output and evaluation differences between discrete selection and continuous motor decoding.
- D-14 covers protocol comparisons for calibration, transfer learning, and online adaptation.
- R-11 covers systematic explanation of neural decoding and models.
- R-21 and R-32 cover topical content on datasets, reproducibility resources, and experimental evaluation.

This note focuses on comparing model approaches and complete decoding pipelines, without duplicating formula derivations, software tutorials, or all architectural details of individual algorithms.

## Comparison Conditions and Evaluation Criteria

### Shared Benchmarks and Input Conditions

A formal comparison must first lock down the task, dataset, data version, participant scope, recording equipment, channel layout, sampling rate, and label definitions. If the same dataset contains multiple tasks or versions, the actual subset used and the exclusion rules must be retained.

| Dimension | Actual conditions to be verified |
| --- | --- |
| Task | Paradigm, class labels, number of classes, task timing, and control target |
| Input | Raw or processed EEG, time window, frequency band, channels, and data units |
| Preprocessing | Referencing, filtering, artifact handling, normalization, and step order |
| Representation | Handcrafted features, covariance matrices, network input, and actual dimensions |
| Model | Algorithm or network version, training objective, parameters, and decision rule |
| Data volume | Participants, sessions, trials, samples per class, and usable data volume |
| Parameter selection | Search range, selection basis, validation data, and stopping condition |
| Evaluation protocol | Within-subject, cross-session, cross-day, cross-subject, or other actual splits |
| Engineering conditions | Hardware, software, batch size, window, runtime, and resources |

### Two Fair-Comparison Questions

The formal version must clarify which level a study is comparing:

1. **Classifier-level comparison:** Keep input features, data splits, and evaluation as consistent as possible, changing only the subsequent classification method, in order to verify comparative evidence for a specific model.
2. **Full-pipeline comparison:** Allow each approach to use its actually designed features, representations, networks, and training pipelines, but record all differences and limit the result to the performance of the entire pipeline.

The above are proposed editorial evaluation criteria and do not require all studies to satisfy one single protocol. If multiple components are changed at the same time, the result cannot be attributed to a single algorithm.

### Data Splitting and Information Leakage

| Validation issue | What to check |
| --- | --- |
| Within-subject validation | Unit of train/test trial splitting and correlation within the same recording |
| Cross-session or cross-day | Order of sessions, scope of training data, and pre-test calibration |
| Cross-subject | Whether training and test participants are separated, and available target-subject data |
| Sliding windows | Whether overlapping windows from the same trial or continuous recording cross sets |
| Data-driven processing | Fitting scope of normalization, spatial filters, reference matrices, and feature selection |
| Model selection | Data used for hyperparameter search, early stopping, and threshold tuning |
| Data augmentation | Source of generated or transformed data and train/test separation |
| Pretraining and adaptation | Scope of pretraining data, target-domain information, labels, and update timing |

In formal result tables, indicate whether evaluation was an independent test, cross-validation, nested validation, or another actual method. If the splitting unit or model-selection information is insufficient, do not presume that data leakage has been excluded.

### Performance, Statistics, and Computing Resources

Planned metrics to verify include accuracy, Balanced Accuracy, F1 score, confusion matrix, and other actually used metric definitions. For class imbalance, multiclass tasks, or protocols with rejection options, state the corresponding statistical denominators, averaging methods, and handling of unoutput samples.

Results should specify whether aggregation is by trial, session, participant, or dataset. When reporting means, also retain dispersion or uncertainty provided by the original study; cross-study comparisons must check the pairing unit and statistical tests used.

Training time, single-inference time, memory, model size, amount of calibration data, and end-to-end response are recorded separately. A standalone model inference result must not be equated directly with real-time BCI performance.

## Core Technical Comparison

The matrix below is a verification structure for formal content; none of its cells currently contain verified scientific evidence.

| Comparison dimension | Conventional classification: to be verified | Riemannian geometry: to be verified | Deep learning: to be verified | Comparison conditions and limitations |
| --- | --- | --- | --- | --- |
| Input and representation | Feature definitions, dimensions, and preprocessing | Matrix estimation and geometric representation | Input tensors, spatiotemporal organization, and processing | Shared data or explicitly stated input differences |
| Model definition | Discriminant function, learning objective, and parameters | Distance, mean, mapping, and decision rule | Network layers, objective function, and output | Corresponding actual implementation and version |
| Parameter estimation | Feature fitting and model training | Covariance, reference objects, and subsequent learning | Network optimization, initialization, and training configuration | Specify scope of training data |
| Calibration conditions | Sample size and parameter selection | Matrix estimation, reference, and adaptation data | Pretraining, training, and target data | Do not presuppose a uniform minimum data volume |
| Generalization verification | Cross-trial, cross-session, and cross-subject results | Cross-condition representation and actual adaptation | Independent test and actual transfer configuration | Corresponding to the same evaluation protocol |
| Interpretability | Features, weights, and explanation methods | Geometric representation and basis for interpretation | Network analysis and explanation verification | Do not substitute visualization for physiological evidence |
| Engineering cost | Training, inference, and feature costs | Matrix estimation, transformation, and decision costs | Training, inference, memory, and deployment | Corresponding to actual computing conditions |
| Failures and limitations | Outlier samples and task limitations | Estimation, input conditions, and anomalies | Data conditions, training failures, and limitations | Retain unreported and failed records |

### Conventional Features and Classification Models

The formal version intends to explain the conventional approach in terms of actual input features, labels, model definitions, and discriminative processes. For candidate objects such as LDA, SVM, and logistic regression, verify training objectives, regularization, parameter selection, class handling, and actual output form separately.

For combinations of features and classification models such as Common Spatial Patterns (CSP), record whether feature extraction and classifier were fitted separately or tuned jointly, and whether the study independently verified their respective contributions. Final accuracy alone does not justify inferring that either the feature or the classifier component is more effective.

### Covariance and Riemannian Geometry Approaches

Formal content should first rely on covariance estimation knowledge covered by D-10 to specify matrix definitions, estimation samples, regularization, and applicable mathematical conditions, then organize geometric distances, reference matrices, mean estimation, tangent-space representation, and decision methods.

For candidate approaches such as MDM and classification after tangent-space mapping, verify item by item the actual geometric definitions, fitting scope of reference objects, parameters, and subsequent classifiers used in the original study. If cross-domain alignment or updating is involved, retain the relevant adaptation protocol and leave detailed transfer comparison to D-14.

Mathematical definitions, formulas, and actual performance must be included only after verification against original sources; this round does not fill in default metrics or estimation formulas.

### Deep EEG Decoding Approaches

Planned organization is by input organization, network architecture, training objective, optimization process, output, and validation conditions. Network names cannot replace actual structure and implementation version.

For each named model, record input dimensions, network configuration, parameter count, loss function, optimizer, training epochs, early stopping, regularization, data augmentation, and actual computing resources (limited to what the source provides).

If a pretrained model is used, distinguish pretraining data, fine-tuning data, and target test data; if a model is claimed to require no individual calibration, verify whether the actual protocol still uses data from the target participant.

### Model Size, Interpretability, and Failure Cases

This section intends to organize research on model size and data volume, explanation methods and their validation, and failure records during training and inference. Learned weights, spatial maps, attention, or other explanation results must not be described directly as neural source localization or physiological mechanisms without independent support.

If a study reports that a model fails for a specific participant, task, or recording condition, retain the failure definition, sample coverage, and original limitations, rather than presenting only successful instances.

### Real-Time Deployment and Model Updating

The formal version needs to state the actual time boundaries of preprocessing, feature computation, model inference, and output confirmation separately. If a study reports only offline classification, it cannot serve as end-to-end real-time validation.

Model deployment and online updating should distinguish fixed models, test-time adaptation, and other actual update methods, retaining the data and label conditions permitted and linking the corresponding foundational knowledge.

## Key Studies and Evidence Differences

| Evidence type | Content to be extracted | Conclusion boundary |
| --- | --- | --- |
| Original method papers | Mathematical definitions, network or model, applicable conditions | Not equivalent to cross-task performance |
| Public benchmark studies | Data version, tasks, pipeline, splits, and actual results | Limited to the corresponding benchmark |
| Component ablation studies | Changed component, fixed conditions, and results | Not automatically generalizable to other combinations |
| Cross-session and cross-subject studies | Target data conditions, adaptation protocols, and independent evaluation | Not equivalent to generalization to arbitrary users |
| Online implementation studies | Computing hardware, real output, latency, and task results | Cannot be replaced by offline data |
| Independent replication or multi-dataset studies | Implementation source, configuration, replication scope, and differences | Supports only the actually verified scope |

### Study Extraction and Reproducibility Requirements

For each study, the plan is to record: study identity, task, data and samples, preprocessing, input representation, model configuration, training and hyperparameter selection, splits, evaluation metrics, actual results, statistical uncertainty, failures and limitations, and code and data versions.

If a study does not provide hyperparameters, random settings, split details, or a public implementation, state the actual absence explicitly; do not assume all models use the same optimization budget or reproducible configuration.

If different studies use the same dataset but different trial screening, labels, evaluation methods, or data splits, these must still be stated separately and not ranked solely by accuracy.

This round obtained no scientific studies or method implementation materials, so specific benchmarks, direct comparative evidence, or any model performance conclusions cannot be confirmed.

## Technical Trade-offs and Applicability Scenarios

The formal version intends to organize trade-offs supported by existing research under explicit conditions such as limited individual calibration data, fixed tasks, cross-session use, cross-subject generalization, and real-time deployment.

Comparisons must retain both actual task performance and data/label requirements, model maintenance, and resource costs. If one model performs better under a specific protocol, that must be limited to the studied task, implementation, and metric, not generalized as overall superiority of that class of approaches.

No default classifier, geometric metric, network architecture, training parameter, or overall technical ranking is recommended at this stage.

## Conditional Conclusions and Evidence Gaps

This round has completed the organizational structure of the three candidate model directions, two comparison criteria (classifier level and full pipeline), verification of data splitting and information leakage, and the evaluation scope for statistics, interpretability, and online deployment.

The formal version needs to obtain reviewed nodes on signal statistics, feature representation, conventional classification, geometric methods, deep networks, and experimental validation, and to verify same-condition studies or explicitly bounded parallel results. At present, differences among models in performance, data requirements, generalization, computing resources, or applicability cannot be determined.

Lack of obtained materials does not mean that research has not been reported; no research gap is inferred from it.

## Foundation Nodes and Further Reading

Candidate foundational dependencies designated by D-11 of the master blueprint:

- F/C06: Signal and statistical foundations.
- F/M05: Feature extraction and representation.
- F/M06: Conventional decoding and continuous estimation.
- F/M07: Deep learning and sequence decoding.
- F/M12: Experiments, benchmarks, and clinical evaluation.

Priority may be given to verifying M-069 Linear Discriminant Analysis (LDA), M-137 training/validation/test set splitting, and actually existing nodes on covariance estimation, geometric representation, classifiers, deep models, and evaluation. Related navigation entries are N/S4 and N/T07; related curation entries are D-09, D-10, D-14, R-11, R-21, and R-32.

Actual files, text, and review status have not been confirmed, and no formal Obsidian wikilinks are created.

## References

No scientific sources supporting mathematical definitions, performance, generalization, or deployment conclusions for these models were obtained in this round, so no scientific reference table is listed.

Editorial scope is based on D-11 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; organizational and evidence constraints are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above project documents do not constitute scientific evidence of algorithm effectiveness.
