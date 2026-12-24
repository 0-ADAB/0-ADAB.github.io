---
publish: true
type: topic_review
title: "BCI Performance, Task and User Evaluation Frameworks"
description: "Organizes a multi-layer evaluation topic around technical performance, decoding and control, communication efficiency, system reliability, user experience, clinical function, and real-life outcomes."
aliases: []
review_status: draft
agent: GPT-6.2
---

# BCI Performance, Task and User Evaluation Frameworks

> **Topic introduction:** Organized along evaluation objects and metric conventions, this topic extends from algorithmic performance of brain–computer interfaces (BCIs) to interactive tasks, system operation, user experience, functional benefit, and real life. The focus is on clarifying what each metric measures, how it is obtained, under what conditions it is comparable, and which conclusions it cannot support.
>
> **Evidence boundary:** This is a deepened structural review draft. Candidate metrics, evaluation methods, and questions are organized according to the master blueprint; reviewed Foundation main text, original metric definitions, and actual research materials have not yet been obtained. No unverified formulas, performance numbers, clinical thresholds, or cross-technology rankings are provided.

## Topic Scope and Reading Objectives

This note covers the twenty-one evaluation concepts of F/C09 and related F/M12 methods, organizing application boundaries around the practical control and clinical questions of F/Q03 and F/Q06.

R-14 is the S7 system-layer review, R-32 covers research design, statistics, and bias, and R-21 covers data and reproducible protocols. This note specifically organizes metric definitions, statistical conventions, and relations among task and user evaluation; it does not establish a unified scoring system or replace independent scales or algorithm nodes.

The reading objective is to trace a reported metric back to the actual measured object, calculation conditions, denominator, level of assistance, and applicable scope, and to distinguish performance from user value.

## Foundational Knowledge Needed for Understanding

Core dependencies are F/C09 Evaluation Metrics and Evidence Concepts, F/M12 Experiments, Benchmarks and Clinical Evaluation, F/Q03 Real-Time Performance and Human–Machine Collaboration, and F/Q06 Clinical and Real-World. Signal and statistical foundations in F/C06, control and interaction foundations in F/C07, clinical and rehabilitation foundations in F/C08, and system integration and safety in F/M11 are supplemented.

Formal main text must distinguish neural signal quality, model prediction, commands, actual device actions, task outcomes, user experience, and clinical outcomes. Formulas and scientific explanations are inherited from reviewed nodes and retain the definitions actually used in the original studies.

## Topic Organization Framework

A reading order is adopted: "evaluation purpose → metric conventions → algorithmic prediction → online control → communication and practical tasks → system reliability → user experience → clinical and life outcomes → conditioned synthesis."

This order is an editorial evaluation perspective, not a clinical-maturity model. Results at each level require independent evidence and cannot be automatically derived from one another.

## Core Professional Content

### 1. Evaluation Levels and Research Claims

| Evaluation level | Actual measured object to be verified |
| --- | --- |
| Recording and signal | Data quality, usable recordings, measurement conditions |
| Decoding | Categories, continuous variables, sequences, and their errors |
| Command and control | Activation, confirmation, rejection, device execution |
| Task | Completion, failure, time, assistance conditions |
| User experience | Usability, sense of agency, burden, and preference |
| Clinical function | Functional scales, clinical outcomes, and change |
| Real life | Activity participation, sustained use, caregiving, and quality of life |

Formal articles should state which evaluation level a study addresses. Multiple layers may be organized for the same system, but an algorithmic score or device action must not be treated directly as a clinical outcome.

### 2. Metric Conventions and Traceability Fields

For each actual metric, the plan is to retain: original metric name and definition, measured object, unit, formula or scale version, numerator and denominator, statistical unit, aggregation method, observation period, task conditions, error and missing-data handling, level of assistance, comparison baseline, and original source.

This record structure is an editorial review arrangement and adds no YAML fields. If a study provides only aggregate values, retain that limitation and do not reverse-engineer unreported individual results.

### 3. Classification Accuracy and Class Distribution

C-096 Classification Accuracy and Balanced Accuracy, C-097 Sensitivity, Specificity and Precision, and C-098 F1 Score and ROC AUC are the core.

| Candidate metric | Calculation conditions to be verified |
| --- | --- |
| Accuracy and balanced accuracy | Classes, sample distribution, calculation, and averaging method |
| Sensitivity and specificity | Positive events, negative conditions, and denominators |
| Precision | Predicted class and corresponding statistical object |
| F1 | Actual definition and multiclass aggregation method |
| ROC AUC | Scores, threshold range, and class handling |

Formal curation must specify whether a metric targets trials, events, time windows, or other objects; retain training, validation, and independent test scopes separately. Scores using different classes, evaluation units, or aggregation methods cannot be compared directly.

### 4. Information Transfer and Selection Efficiency

C-099 Information Transfer Rate (ITR) is the core, linked to C-084 Speed–Accuracy Tradeoff.

Verify the formula used by the original study, target set, accuracy, time definition, assumptions, and failure handling. For multi-stage selection, repeated stimulation, confirmation, and error correction, determine whether the study's time calculation covers these stages.

Do not infer effective text-production speed directly from a theoretical information metric, and do not provide unified ITR conversions across paradigms in this note.

### 5. Continuous Estimation and Trajectory Evaluation

C-100 Correlation Coefficient and Coefficient of Determination (R²) and C-101 Root Mean Square Error (RMSE) are the main entries.

| Candidate object | Conditions to be verified |
| --- | --- |
| Predicted variable | Position, velocity, direction, or other actual state |
| Correlation | Variables, calculation period, and aggregation method |
| R² | Actual definition, baseline, and calculation method |
| RMSE | Variable units, dimensions, error, and time alignment |
| Trajectory outcome | Actual device action, assistance, and evaluation |

A continuous model's prediction error, real trajectory, task success, and control burden are distinct evaluation objects. Their relation should be explained by study evidence; a user's control capability must not be computed on your own from a single offline error value.

### 6. Asynchronous Interaction, False Triggers, and Rejection

C-105 is the core, supplemented by candidate methods in M-029, M-157, and M-098.

Formal main text needs to explain the no-control state, activation events, false triggers, rejections, missed detections, and observation time. Verify event definitions, error denominators, thresholds, and conditions under which the model is allowed to output.

Accuracy within cued trials and false-trigger evaluation during long-term operation should be recorded separately. Different studies using per-trial, per-unit-time, or other conventions must retain those differences without unjustified conversion.

### 7. Target Acquisition, Task Success, and Throughput

C-102 Target Acquisition Time and Task Success Rate, and C-103 Fitts' Law and Throughput are the core.

| Reading object | Task information to be verified |
| --- | --- |
| Target acquisition | Target location, size, task, and success criteria |
| Completion time | Actual start/end points, timeouts, and failures |
| Task success | Completion conditions, total attempts, and exclusions |
| Throughput | Formula used, task, and calculation convention |
| Trajectory and errors | Actual movement, assistance, retries, and recovery |

Assumptions and applicable tasks of specific metrics are supported by foundational nodes. Metrics for cursors, robotic arms, exoskeletons, and virtual interfaces cannot be compared directly without regard to task difficulty, control degrees of freedom, and device assistance.

### 8. Evaluation of Text and Speech Output

C-104 Word Error Rate (WER), C-125 Character Error Rate (CER), and C-126 Correct Characters Per Minute and Effective Communication Rate are the core.

Formal instances should verify reference text, character or word segmentation, error definitions, time start/end points, language assistance, error correction, and submission conditions. Copying spelling, prompted corpora, free expression, and real communication need separate evaluation.

If a study reports both raw model output and language-assisted results, retain both separately. Speech naturalness, intelligibility, and content correctness require their own evaluation methods; a text error rate must not replace all speech metrics.

### 9. Latency, Jitter, and Closed-Loop Timing

C-106 and M-126 are candidate core nodes, combined with Q-016 and Q-017.

| Time object | Measurement boundary to be verified |
| --- | --- |
| Data acquisition | Actual sampling and timestamps |
| Processing and inference | Definition from data availability to model output |
| Command and device | Confirmation, transmission, and actual execution |
| Feedback | Moment information is generated, presented, or received |
| End-to-end | Explicit start/end points, clocks, and test conditions |
| Jitter | Statistical definition, samples, and operating conditions |

This table is not a fixed latency formula. Parallelism, buffering, and event definitions in an actual pipeline must be verified; module latencies from different sources must not simply be summed into a system metric that does not exist.

### 10. System Availability, Failures, and Data Quality

C-107 System Availability Time and Failure Rate is the core, supplemented by M-128 and M-129.

Formal studies must state total observation period, operating time, planned or unplanned downtime, failure definitions, affected tasks, and recovery conditions. Bad channels, unavailable data, model failures, communication failures, and device failures should be organized separately according to actual records.

A single successful demonstration does not replace sustained-operation evaluation. For long-term implanted signal changes and device reliability, see P-03 and R-34; this note focuses on metric conventions rather than reinterpreting failure mechanisms.

### 11. Calibration Time, Learning, and User Burden

C-127 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Evaluation Metrics and Evidence Concepts/Calibration Time and Training Burden|Calibration Time and Training Burden]] is the core, combined with Q-020 and Q-022.

Distinguish device preparation, initial calibration, daily recalibration, user practice, task execution, error recovery, and technical-support time. Specific studies should record task conditions, user and model changes, and actual evaluation.

Model-training computation time alone must not be treated as the user's total preparation burden; cognitive load or fatigue must not be judged from usage count or device channel count alone.

### 12. Usability, User Experience, and Autonomy of Control

C-110, M-152 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/System Usability Scale (SUS) and User Interviews|System Usability Scale (SUS) and User Interviews]], and M-155 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Medical Device Usability Engineering and Human Factors Validation|Medical Device Usability Engineering and Human Factors Validation]] are the core, supplemented by C-083 and Q-019.

| Reading dimension | Actual evidence to be verified |
| --- | --- |
| Usability | Scale or observation method, users, and tasks |
| User preference | Comparison objects, interviews, and conditions of use |
| Experience and burden | Actual tools, evaluation timing, and context |
| Autonomy | Choice, confirmation, override, and stopping authority |
| Human-factors validation | Actual users, environment, tasks, and use errors |

Questionnaires, interviews, task observations, and professional human-factors validation should be recorded separately. Subjective satisfaction does not automatically prove device safety or clinical effectiveness, and task completion does not automatically prove the user feels autonomous.

### 13. Clinical Outcomes, Surrogate Endpoints, and Clinical Importance

C-108, C-109, and M-149 to M-151 are the core.

Formal articles need to specify the function targeted by an actual outcome, study population, scale version, scoring direction, and evaluation time point. A link between a surrogate endpoint and clinical outcome requires direct evidence.

Candidate tools such as Fugl-Meyer, GRASSP, and SCIM must be verified for applicability in the actual study. The source, method, and population limitations of a specific MCID cannot be omitted; no uniform threshold across diseases and scales is set in this draft.

### 14. Activities of Daily Living, Quality of Life, and Real-World Outcomes

C-128 Activities of Daily Living (ADL), C-129 Quality of Life and Patient-Reported Outcomes, and M-154 are the core.

Verify specific daily activities, whether system assistance was used, evaluation tools, reporters, actual environment, and follow-up. Caregiver assistance, technical support, and withdrawal should also be retained.

For functional substitution and recovery, separately record system on versus off, post-training state, and real-use conditions. Overall improvement in daily life must not be judged from a single laboratory task.

### 15. Evaluation Mapping for Real-Time and Human–Machine Collaboration Questions

| F/Q03 candidate question | Metrics and research conditions to be verified |
| --- | --- |
| Q-016 Closed-loop latency | Latency start/end points, task, and control performance |
| Q-017 Decoding error propagation | Independent measurement of prediction, command, execution, and outcome |
| Q-018 Speed–accuracy and false triggers | Actual speed, errors, and no-control state |
| Q-019 User autonomy | Assistive contribution, confirmation, and user control authority |
| Q-020 Human–machine co-adaptation | Training, model versions, and change evaluation |
| Q-021 Multi-degree-of-freedom continuous control | Actually controlled variables, assistance, and tasks |
| Q-022 Cognitive load and fatigue | Evaluation tools, time periods, tasks, and sustained use |

These are candidate mappings across evaluation objects and do not presuppose causal relations among metrics. Detailed question syntheses are handled by P-05 and P-07.

### 16. Evaluation Mapping for Clinical and Real-World Questions

| F/Q06 candidate question | Evidence to be retained in the formal text |
| --- | --- |
| Q-035 Functional benefit | Real tasks, functional outcomes, and needs |
| Q-036 Recovery versus assistive substitution | Device conditions and independent function |
| Q-037 Training transfer | Follow-up and daily environment |
| Q-038 Individual needs | Study population, residual abilities, and use goals |
| Q-039 Sample and design | Statistical unit, bias, and generalizability |
| Q-040 Maintenance and caregiving | Preparation time, support, failures, and burden |
| Q-041 Withdrawal and services | Actual arrangements, sustained support, and observation scope |

F/Q06 involves not only metric calculation but also research design and real service conditions. R-32, R-35, and R-36 deepen their respective responsibilities.

### 17. Conditioned Synthesis and Evidence Boundaries

Based on C-111 Study Evidence Levels and Bias, M-137 to M-146, and relevant methods in M-147 to M-155, verify whether evaluation aligns with research claims, tasks, and comparison conditions.

Do not combine accuracy, speed, clinical scales, user satisfaction, and safety records into an unverified total score. If different studies lack comparable metrics, retain the reason for missingness or incomparability.

Formal instances must independently present original metric definitions, actual data, research design, and limitations. This draft reports no study numbers and generates no fabricated cases.

## Current Understanding and Applicability Boundaries

This draft has organized all twenty-one evaluation concepts of F/C09 and candidate mappings for the seven questions each of F/Q03 and F/Q06, covering technical prediction, interactive tasks, user evaluation, clinical and real-life outcomes.

Specific formulas, scales, values, clinical thresholds, and cross-study comparability remain pending verification. Formal curation should select appropriate metrics for the evaluation object rather than seek a single score capable of measuring all BCIs uniformly.

## Foundation Nodes and Further Reading

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/C09 Evaluation Metrics and Evidence Concepts | C-096 to C-111, C-125 to C-129: twenty-one concepts |
| F/M12 Experiments, Benchmarks and Clinical Evaluation | M-137 to M-155, M-158 to M-164, selected by actual evaluation |
| F/Q03 Real-Time Performance and Human–Machine Collaboration | Q-016 to Q-022: seven questions |
| F/Q06 Clinical and Real-World | Q-035 to Q-041: seven questions |
| F/C06, F/C07, F/C08 (supplementary candidates) | Statistical, interaction, and clinical background |
| F/M02, F/M08, F/M11 (supplementary candidates) | Tasks, adaptation, timing, and reliability |

The above are candidate mappings; formal nodes have not been confirmed. Further reading directions: R-05, R-12, R-13, R-14, R-15, R-22 to R-27, R-32, R-34, R-36; D-20; P-05, P-07, P-09, P-10. Candidate navigation entries: N/E02, N/E04.

## References

Editorial basis: R-33 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above materials serve only scope and organizational conventions, not metric definitions, performance, or clinical evidence. Reviewed Foundation main text and original studies have not been obtained, so no scientific citations or reference table are generated for now.
