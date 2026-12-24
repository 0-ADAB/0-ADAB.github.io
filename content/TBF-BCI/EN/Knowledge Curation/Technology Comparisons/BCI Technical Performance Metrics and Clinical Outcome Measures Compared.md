---
publish: true
type: technical_comparison
title: "BCI Technical Performance Metrics and Clinical Outcome Measures Compared"
description: "Distinguishes evaluation metrics at each level—algorithm performance, engineering reliability, online task performance, user experience, functional assistance, and clinical outcomes—for brain–computer interfaces, along with measurement conditions, statistical criteria, clinical significance, and real-world evidence; currently a structural review draft awaiting foundational knowledge and evidence."
aliases: []
review_status: draft
agent: GPT-6.2
---

# BCI Technical Performance Metrics and Clinical Outcome Measures Compared

> **Comparison objective:** On the basis of specified research purpose, evaluation objects, measurement conditions, statistical criteria, and evidence scope, understand what questions each level of evaluation metrics for brain–computer interfaces can and cannot answer, and what evidence is required between technical performance, actual function, and clinical outcomes.
>
> [!warning] Draft status
> This draft is constructed according to D-20 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_, the three-stage knowledge organization principles, and the technical comparison template. Actual Foundation node text from Stage 1, human review records, and original scientific evidence have not yet been obtained. The evaluation hierarchy, candidate metrics, comparison matrices, and verification protocols below are editorial organization designs; they are not verified metric definitions, clinical standards, research results, or technical recommendations. The formal version must supplement the corresponding scientific evidence and real knowledge dependencies.

## Comparison Scope and Objects

### Core Question and Curation Positioning

This note addresses technical performance metrics and clinical outcome metrics in the evaluation system of brain–computer interfaces (Brain–Computer Interface, BCI), focusing on distinguishing the evaluation objects of classification metrics, task metrics, and clinical outcomes, so as to avoid directly interchanging results from different levels.

This note is neither a comprehensive ranking of technical approaches nor an attempt to establish a single total score capable of uniformly measuring all BCIs. Formal content should explain, in light of specific research purposes and usage conditions, the definition, measurement method, applicable scope, and the conclusions each metric can support.

The relationship between technical and clinical evaluation must be grounded in actual research evidence. Clinical effectiveness, long-term safety, or activities-of-daily-living benefit must not be inferred solely from model accuracy, signal quality, response speed, or device demonstration results.

### Candidate Evaluation Hierarchy

To organize different evaluation objects—classification, task, and clinical outcome—in the master blueprint, this note proposes the following editorial hierarchy. No fixed causal order is presupposed among levels, nor is it a formal scientific classification or evidence grading system.

| Evaluation level | Question it intends to answer | Candidate evidence objects |
| --- | --- | --- |
| Signal and data quality | Do the actually recorded data meet the measurement and analysis requirements of the study? | Recordings, channels, interference, and usable data |
| Algorithm and decoding performance | How well does the model predict the target variable under a specified validation protocol? | Classification, regression, event, and sequence prediction |
| Engineering and system performance | Can the complete system operate under specified conditions and handle anomalies? | Real-time operation, data integrity, continuous operation, and recovery |
| Online interaction and task performance | Can the user complete an actual task through the system? | Selection, communication, trajectory, operation, and task failures |
| User experience and usage conditions | Can the user accept and actually use the system? | Usability, burden, sense of control, support, and maintenance |
| Functional and clinical outcomes | Does device assistance or intervention achieve explicit functional and clinical goals? | Functional activities, clinical scales, life participation, and safety |
| Long-term and real-world evaluation | What results are obtained in the actual use setting and observation period? | Continued use, functional maintenance, follow-up, resources, and risks |

This hierarchy is used to organize existing studies and does not imply that all seven levels must appear in every study. Depending on research purpose, the primary evaluation endpoint may differ.

### Applicable Objects and Functional Purposes

The formal version should first specify the technical task and application goal of each study.

| Research or application direction | Main evaluation objects to be verified |
| --- | --- |
| Basic neuroscience research | Measurement validity, neural representation, and research hypotheses |
| Decoding and engineering research | Target-variable prediction, validation protocols, and system operating conditions |
| Non-medical interaction | Actual interaction tasks, user experience, and risks |
| Assistive communication and motor substitution | Function under device assistance, independence, and actual use |
| Rehabilitation training | Post-training functional outcomes, comparator differences, and maintenance |
| Sensory reconstruction and bidirectional BCI | Perception, closed-loop function, usage conditions, and related safety |
| Long-term implantation and real deployment | Continuous operation, maintenance, risks, function, and user outcomes |

The above directions are candidate organizational scopes and do not indicate that corresponding technologies, studies, or clinically applicable populations have been verified in this round.

### Content Boundaries with Other Curation Entries

- D-08: No-control state, false triggers, and control timing.
- D-09, D-10: Measurement and validation conditions for preprocessing and feature representation.
- D-11, D-14: Model comparison, data splitting, calibration, and generalization protocols.
- D-12, D-13: Dedicated evaluation metrics for different decoding output forms.
- D-15, D-16: Control authority, feedback, and corresponding task evaluation.
- D-17: Complete system engineering performance and long-term reliability.
- D-18: Difference in outcomes between functional substitution and rehabilitation training.
- D-19: Actual comparison conditions between BCI and conventional approaches.
- R-14, R-32, R-33: Complete topical coverage of evaluation and clinical translation, research design, and evaluation systems.
- P-09, P-10: Clinical evidence and real-world deployment issues.

This note focuses on maintaining the comparison relationships and conclusion boundaries among different evaluation levels. Mathematical definitions of specific metrics and specialized measurement methods should be maintained by reviewed Foundation nodes; complete empirical comparisons of technical approaches are handled by their respective curation entries.

## Comparison Conditions and Evaluation Criteria

### Unified Recording Requirements for Metric Definitions

Metrics with the same name should not be presumed to have identical meaning without definition verification. For each metric, the formal version must at least confirm the evaluation object, calculation or measurement method, unit, statistical denominator, measurement time point, aggregation level, and applicable scope.

| Verification item | Content to be specified in the formal text |
| --- | --- |
| Metric name | Original name, abbreviation, source definition, and actual implementation |
| Evaluation object | Signal, prediction, command, trajectory, functional activity, or clinical outcome |
| Numerator and denominator | Events, samples, trials, time, participants, or other units of count |
| Unit and direction | Actual unit, scale range, and direction of result change |
| Measurement time point | Offline, online, baseline, during training, after training, or follow-up |
| Evaluation conditions | Task, device, environment, assistance conditions, and data permissions |
| Aggregation level | Time window, trial, session, participant, or study |
| Uncertainty | Dispersion, confidence interval, and statistical methods actually used in the original study |
| Missing and failures | Handling of exclusions, rejections, incompletions, loss to follow-up, and invalid recordings |
| Interpretation boundary | Conclusions this metric can support and conclusions it cannot replace |

### Candidate Signal and Algorithm Evaluation Metrics

| Candidate metric | Definitions and conditions that must be verified |
| --- | --- |
| Signal-to-Noise Ratio (Signal-to-Noise Ratio, SNR) | Definitions of signal and noise, estimation method, frequency band, and units |
| Proportion of valid channels | Total channels, validity criteria, recording configuration, and observation period |
| Proportion of valid data | Usable recording range, exclusion rules, and statistical denominator |
| Classification Accuracy (Accuracy) | Ground-truth labels, number of classes, correct predictions, and total evaluation samples |
| Balanced Accuracy (Balanced Accuracy) | Class scope, calculation method, and class aggregation rule |
| Precision, Recall, and F1 score | Positive-class definition, averaging method, threshold, and rejection handling |
| Area Under the Curve (AUC) | Curve type, classes, threshold range, and calculation criterion |
| Root Mean Square Error (RMSE) | Prediction target, reference value, unit, and data range |
| Coefficient of Determination (R²) and correlation coefficient | Reference variable, calculation definition, time alignment, and aggregation |
| Character, word, and phoneme error rates | Editing unit, reference sequence, insertion/deletion/substitution, and normalization |
| Information Transfer Rate (Information Transfer Rate, ITR) | Formula, probability assumptions, number of options, and timing scope |

This table is not a formal metric dictionary. Relevant mathematical formulas must be filled in only after verification against Foundation nodes and original sources; no universal calculation form or cross-study conversion relationship is defined here.

For discrete classification, continuous estimation, and sequence decoding, retain their respective evaluation objects. If comparison across different output forms is needed, one must turn to actually comparable functional tasks rather than directly ranking numerical values of different metrics.

### Candidate Engineering and System Evaluation Metrics

| Candidate metric | Definitions and conditions that must be verified |
| --- | --- |
| End-to-end latency | Measurement start/end, processing, transmission, execution, and feedback scope |
| Inference time | Model, computing platform, input size, and actual measurement method |
| Update cycle and output frequency | Data window, update rule, and actual output state |
| Data integrity | Missing, erroneous, and duplicate data, and the statistical object |
| False triggers and missed detections | Event definition, no-control periods, observation duration, and denominator |
| System availability and continuous operation | Available state, planned and unplanned interruptions, and observation period |
| Failures and recovery | Failure definition, recovery conditions, time, and actual output state |
| Power consumption and operating time | Component or whole-system boundary, operating mode, and load conditions |
| Calibration and maintenance time | User operations, data acquisition, computation, preparation, and support scope |

Model inference time, communication latency, end-to-end control response, and full task duration are recorded separately. Engineering metrics must state the actual hardware, software version, and environment; nominal specifications cannot replace measured results of the complete system.

### Candidate Task and User Evaluation Metrics

| Candidate metric | Definitions and conditions that must be verified |
| --- | --- |
| Task success rate | Target, completion criterion, all valid tasks, and failures |
| Selection or operation time | Start point, end point, waiting, confirmation, error correction, and timeout |
| Communication efficiency | Actually expressed content, error correction, confirmation, and complete duration |
| Trajectory and movement performance | Reference trajectory, device authority, assistance, and error definition |
| User autonomy | Command initiation, target selection, cancellation, takeover, and evaluation tools |
| Usability | Actual scale, user background, task, and usage environment |
| Cognitive or operational burden | Measurement tool, task duration, participants, and comparison conditions |
| Usage preference and satisfaction | Evaluation time point, actual range of choices, and survey method |
| Independent use | Steps the user can complete autonomously, personnel support, and external device dependence |

The actual versions and applicability of scales for usability, burden, and user preference must be verified. For example, the System Usability Scale (System Usability Scale, SUS) and NASA Task Load Index (NASA Task Load Index, NASA-TLX) are candidate material only; this round provides no universal interpretation thresholds and does not assume all BCI studies use these tools.

### Candidate Functional, Clinical, and Real-World Outcomes

| Outcome direction | Definitions and conditions that must be verified |
| --- | --- |
| Level of functional impairment | Specific scale, applicable population, baseline, and evaluation time point |
| Activity ability | Actual functional task, device state, personnel support, and evaluation tool |
| Communication function | Expression goal, actual communication, user independence, and usage conditions |
| Activities of daily living | Actual setting, evaluation object, assistance conditions, and measurement method |
| Life participation and quality of life | Participant reports, scale version, time point, and applicable scope |
| Clinical change | Within-group change, between-group difference, effect estimate, and uncertainty |
| Functional maintenance | Follow-up duration, device state, and other treatments |
| Safety and tolerability | Adverse events, severity, relatedness, observation period, and denominator |
| Long-term use | Usage frequency, maintenance, dropout, function, and actual deployment setting |

The formal version may verify the Fugl-Meyer Assessment (FMA), Action Research Arm Test (Action Research Arm Test, ARAT), Activities of Daily Living (Activities of Daily Living, ADL), and other outcome tools against actual sources, but must not presuppose that they apply to all diseases, target populations, or application directions.

### Statistical Unit and Result Aggregation

Planned verification focuses on the independent evaluation unit of each result: model prediction window, trial, task, session, participant, or study. The actual repeated-measures structure and the statistical treatment adopted by the original study should be retained.

A large number of prediction windows from the same participant must not be treated directly as evidence from a large number of independent participants, nor should window-level sample size be used to infer the adequacy of a clinical study sample.

Means, individual results, distributions, and uncertainty should be presented separately according to what the source actually reports. Where the study does not report corresponding information, mark it as unverifiable and do not compute unsupported statistics yourself.

## Core Technical Comparison

The tables below are verification matrices for formal technical comparison. The listed content consists of evaluation objects and conclusion-checking rules this note intends to organize, not verified scientific relationships or research results.

| Evaluation direction | Main measurement object | Candidate evaluation method | Conclusion overreach to prevent |
| --- | --- | --- | --- |
| Signal quality | Actual neural recordings and data | Noise, channels, data retention | Interpreting recording quality directly as clinical benefit |
| Decoding performance | Model output and reference labels | Classification, regression, sequence evaluation | Interpreting offline prediction directly as online task ability |
| Systems engineering | Complete operation process and components | Latency, stability, failures, and resources | Inferring full-system reliability from a single component |
| Online task | Actual device behavior and functional task | Success, time, errors, and recovery | Equating assisted results with recovery of own function |
| User experience | Actual users and interaction process | Burden, preference, control, and usability | Substituting task scores for user experience |
| Clinical function | Predefined functional and clinical outcomes | Scales, activities, comparison, and follow-up | Inferring causal efficacy directly from within-group change |
| Long-term use | Daily use and observation period | Usage, maintenance, dropout, risks, and function | Inferring long-term real-world effect from short experiments |

### Signal and Algorithms: From Measurement to Prediction

The formal version intends to start from actual signal recording, data processing, and target-variable definitions to explain what reference labels, independent validation, and statistical criteria performance evaluation requires.

If a study changes acquisition conditions, preprocessing, features, and decoding model simultaneously, retain the complete pipeline differences. Separate signal-quality or algorithmic contributions are organized only where the study can distinguish the role of each stage.

For results such as accuracy, prediction error, and sequence error rate, the formal version should state the data source, evaluation object, label definition, training and test scope, failure handling, and actual statistical unit.

### Offline Prediction vs. Online Interaction

| Verification dimension | Offline evaluation must confirm | Online evaluation must confirm |
| --- | --- | --- |
| Data availability | Recorded data, event boundaries, labels, and post-hoc processing | Data and labels actually available during operation |
| Output object | Model prediction or data replay result | Real command, execution, or actual display result |
| Timing conditions | Data processing and offline calculation criteria | Real acquisition, processing, execution, and feedback timing |
| No-control and anomalies | Whether corresponding data and evaluation are included | Actual no-control periods, errors, and recovery |
| User role | Participant task in the study protocol | Real interaction, error correction, and user feedback |
| Functional result | Whether corresponding independent functional evidence exists | Actual task goal and completion status |

The formal version needs to distinguish offline analysis, continuous data replay, online open-loop evaluation, and online closed-loop tasks according to how the study was actually conducted. Specific category names must be checked against original study definitions.

Offline model output must not be treated as an executed device command, nor should a controlled online experiment automatically be treated as evidence of independent daily use.

### Technical Surrogate Metrics and Direct Functional Outcomes

Planned comparison verifies whether a technical metric was used by a study as an intermediate metric, exploratory metric, or Surrogate Endpoint, and whether its relationship to actual clinical outcomes has been appropriately validated.

| Inference to be verified | Corresponding evidence that must be obtained |
| --- | --- |
| Signal quality change and model performance change | Corresponding recordings, processing, model, and independent validation |
| Model performance and actual control improvement | Real output, control protocol, and task results |
| Task performance and user autonomy | Authority, assistance modules, and actual user evaluation |
| Device-assisted effect and clinical function | Explicit device state, clinical measurement, and functional goal |
| Intermediate neural indicators and post-training outcomes | Corresponding intervention, neural measurement, clinical outcome, and relationship validation |
| Short-term results and long-term benefit | Longitudinal or follow-up evidence with actual observation duration |

The table above lists only inferences requiring verification and does not indicate that these relationships are established. Even if a technical metric is statistically associated with a clinical outcome, whether it can serve as a surrogate endpoint must be judged according to the applicable conditions of the actual study; its qualification must not be assumed.

### Functional Assistance, Post-Training Recovery, and Device State

This section remains consistent with D-18, organizing actual function while the device is used and functional outcomes after training or intervention ends, separately.

| Evaluation state | Result object to be verified | Interpretation limit |
| --- | --- | --- |
| Baseline without BCI | Original function and conventional assistance conditions | Cannot replace subsequent comparator results |
| While using BCI | Real functional task and device support | Does not automatically represent recovery of own function |
| After intervention ends | Predefined functional or clinical outcome | Must state whether the device still participated in evaluation |
| During follow-up | Functional maintenance, continued use, and other interventions | Do not exceed the actual observation duration |
| Real-life setting | Actual activities, participation, and personnel support | Limited to the actual setting and users |

If a study reports both device-assisted results and post-training results, record the specific time points, evaluation objects, and comparison conditions separately; do not merge them into one efficacy value.

### Clinical Endpoints and Clinical Significance

The formal version intends to distinguish Primary Endpoint, Secondary Endpoint, and Exploratory Endpoint, based on the original study protocol, registration, or actually published materials.

For functional scale changes, verify separately:

- The measurement tool, its applicable population, version, and scoring rules.
- Actual data at baseline, post-intervention, and follow-up time points.
- Within-group changes and between-group comparisons reported by the original study.
- Effect estimates, confidence intervals, statistical tests, and missing-data handling.
- Basis for judging clinical significance, and whether an applicable Minimal Clinically Important Difference (MCID) exists.

Statistical significance, measured change, and actual clinical importance are distinct interpretive questions. The formal version needs to verify the corresponding definitions and sources; do not infer benefit magnitude from a single P value, and do not set a universal clinical significance threshold across populations.

For conclusions such as no significant difference, non-inferiority, or equivalence, retain the original design, comparison margin, and estimate; do not interpret a non-significant difference automatically as clinical equivalence.

### Patient Reports, Observer Ratings, and Actual Use

For Patient-Reported Outcome (Patient-Reported Outcome, PRO), Patient-Reported Outcome Measure (PROM), caregiver ratings, and clinician measurements, the formal version needs to record the actual reporter, evaluation tool, language version, time point, and task conditions.

If participants rely on assistive communication to complete an evaluation, verify how the study collected their actual views and how missing data were handled.

Objective task results, subjective user experience, caregiver burden, and clinical ratings are presented separately; one type of metric must not replace the others. For a one-time preference survey, do not infer long-term acceptance directly.

### Safety, Reliability, and Actual Exposure

The formal version needs to specify the original study definitions and recording methods for engineering failures, usage errors, Adverse Events (Adverse Event, AE), and Serious Adverse Events (Serious Adverse Event, SAE).

| Candidate safety and reliability metrics | Verification focus |
| --- | --- |
| Device and system failures | Failure object, type, actual impact, and recovery |
| Usage anomalies | Unintended output, erroneous operation, and real consequences |
| Adverse events | Event definition, observed object, actual recording, and relatedness determination |
| Serious adverse events | Severity definition used by the study and actual results |
| Exposure time | Implant duration, operating time, or actual usage period |
| Withdrawal and intervention discontinuation | Reason, timing, and whether related to the device or intervention |
| Long-term observation | Follow-up coverage, loss to follow-up, maintenance, and unresolved anomalies |

The absence of observed events in a small number of participants or a short-term study does not justify inferring that the system carries no risk. If studies use different event definitions, participant scopes, or exposure durations, do not compare risk proportions directly.

Specific safety standards, clinical and regulatory requirements are maintained by corresponding Foundation nodes and topical sources based on actual materials; this draft does not set safety thresholds or clinical usage conditions.

## Key Studies and Evidence Differences

### Conclusion Boundaries of Different Evidence Types

| Evidence type | Actual content to extract | Conclusions it cannot automatically replace |
| --- | --- | --- |
| Measurement and methodology studies | Metric definitions, measurement methods, and validation conditions | Actual system function or clinical effect |
| Offline benchmark studies | Data, splits, models, and prediction results | Real online control and long-term use |
| Engineering validation | Actual system configuration, tests, anomalies, and limitations | User benefit or clinical effectiveness |
| Online task studies | Real device output, tasks, failures, and user conditions | Clinical functional recovery and broad applicability |
| User studies | Evaluation tools, interaction conditions, reporters, and results | Clinical efficacy and long-term continued use |
| Controlled clinical studies | Population, comparison protocol, outcomes, estimates, and limitations | Effects in uncovered populations or scenarios |
| Long-term follow-up and real-world studies | Actual use, function, risks, support, and loss to follow-up | Results beyond the observation period |
| Systematic reviews and evaluation standards | Inclusion scope, study quality, definitions, and applicable conditions | Technical or clinical conclusions not supported by originals |

This table is used to identify what question an evidence type answers, not as a fixed evidence-grading system. Different research purposes require different appropriate evidence types; a study design or publication format alone does not mean it answers all evaluation questions.

### Verification Protocol for Experimental and Clinical Studies

The formal version plans to check existing studies against the following items:

1. Explicitly state research purpose, target population, task, technology version, comparator, and primary evaluation endpoint.
2. Verify measurement definitions, data sources, time ranges, statistical denominators, and evaluation units for each metric.
3. Check training/test separation, parameter selection, preprocessing fitting, and target data permissions.
4. Distinguish offline prediction, online output, actual task results, and clinical outcomes.
5. Confirm device state, assistance authority, personnel support, and other interventions.
6. For clinical comparisons, verify allocation method, baseline, actual comparator, evaluator blinding, and follow-up.
7. Retain effect estimates, statistical uncertainty, individual differences, multiple comparisons, and actual analysis scope.
8. Retain failures, rejections, invalid data, unfinished tasks, withdrawals, and adverse events.
9. Check whether study conclusions exceed the measured objects, study population, device configuration, and observation period.
10. For cross-metric or cross-level relationships, verify whether independent sources directly support them.

The above is an editorial protocol for organizing and reviewing existing studies, not a formal research guideline or an already conducted scientific experiment.

### Comparability Across Study Results

Direct comparison between studies should rest on real shared conditions, not on identical metric names.

| Comparability issue | Handling principle in the formal version |
| --- | --- |
| Same metric name, different denominators | Record original definitions and results separately; do not merge directly |
| Same task, different device assistance | Explain actual control authority and complete system differences |
| Same dataset, different splits | Clarify training/test protocol; do not rank directly |
| Same scale, different populations or time points | Retain population, baseline, and evaluation conditions |
| Multiple endpoints in one study | Correspond to each result; do not select only favorable metrics |
| Study did not report a result | State the actual status of non-reporting or non-acquisition |
| Study conditions cannot be unified | Describe evidence separately and state incomparability |
| Direct same-condition studies exist | Organize comparison results limited to that study's scope |

If the formal version cites pooled estimates from a review, verify the actual inclusion conditions, metric handling, statistical methods, and heterogeneity limitations. Do not convert numerical values from different tasks and scales into a unified BCI performance index on your own.

### Study Extraction and Source Traceability

Each formal study instance should retain study identity, research purpose, population and sample, device and version, task, evaluation metrics, measurement time points, comparison conditions, data split or study grouping, actual results, statistical uncertainty, failures and withdrawals, adverse events, original limitations, and source location.

For multiple experiments, multiple participants, or multiple system versions within one study, maintain the correspondence among configuration, metrics, and results; do not splice together the most favorable results from different conditions.

This round has not obtained scientific studies, original evaluation instrument documents, or clinical study full texts, so specific metric formulas, scale thresholds, actual research results, cross-level relationships, or evidence consistency cannot be confirmed.

## Technical Trade-offs and Applicability Scenarios

### Determining Main Evaluation Content by Research Question

This section only proposes candidate material priorities for formal curation; it does not constitute unified evaluation criteria or specific technology-selection advice.

| Usage goal or research scenario | Evaluation content to be prioritized | Other conditions to retain |
| --- | --- | --- |
| Offline algorithm comparison | Independent prediction results, statistics, and reproducibility conditions | Does not automatically yield online or clinical conclusions |
| Real-time BCI implementation | End-to-end response, actual output, failures, and recovery | User task and operating environment |
| Assistive communication | Real expression, complete duration, confirmation, and independence | Available input, usage burden, and actual setting |
| Motor function substitution | Real device task, control authority, and reliability | Device assistance and personnel support |
| Rehabilitation training | Post-training functional change, comparator, maintenance, and safety | Intervention content, time points, and concomitant treatment |
| Sensory feedback | Actual perception, closed-loop function, and related safety | Feedback content, sensory conditions, and actual task |
| Long-term implantation and home deployment | Continued use, maintenance, function, risks, and withdrawal | Actual follow-up and device version |

### Technical Trade-offs Among Metrics

The formal version needs to determine, on the basis of actual studies, whether an improvement in one metric simultaneously changes other evaluation metrics. For example, when organizing response speed, false triggers, calibration burden, task completion, and resource consumption, retain actual conditions and joint results; do not presuppose a fixed ratio or inevitable trade-off among these metrics.

When a technical metric improves but functional outcomes have not been verified, limit it to a technical-level result; when a functional task improves but the independent algorithmic contribution cannot be confirmed, report according to the complete system or intervention.

This note sets no unified weights for metrics, computes no overall score, defines no universal pass threshold, and does not substitute any single technical metric for concrete evidence under specific population, task, and clinical conditions.

### Technical Translation and Actual Use

For translation from laboratory research to actual use, the formal version intends to verify in sequence whether existing evidence—actual technical validation, online function, clinical goals, usage support, and long-term observation—covers the proposed application claims.

Regulatory approval, clinical effectiveness, technical feasibility, user benefit, and cost-effectiveness must be verified separately. Evidence for one cannot replace the others. Relevant regulatory and economic materials should retain applicable region, intended use, version, and time.

No specific metric threshold, technical approach, clinical application, or usage protocol is recommended at this stage.

## Conditional Conclusions and Evidence Gaps

### Editorial Organization Completed in This Round

This round completed the candidate hierarchy for technical performance, systems engineering, online tasks, user experience, functional and clinical outcomes, and long-term real-world evaluation, and clarified the evidence required for metric definitions, measurement conditions, statistical criteria, device state, comparison conditions, and cross-level relationships.

The formal version should center on actual research questions, organize technical results and clinical outcomes separately, and verify cross-level relationships through original sources. No single metric should replace other levels, and no overall technical ranking unsupported by evidence should be constructed.

### Scientific Conclusions That Cannot Yet Be Formed

At present, the strict mathematical definitions of candidate metrics, applicability of scales, thresholds for clinically important differences, or actual BCI research results cannot be confirmed, nor can one determine whether a given technical performance can predict a specific clinical outcome.

These reflect insufficient foundational knowledge and evidence input in this round, not the absence of corresponding research or scientific basis in the field.

The formal version needs to obtain reviewed nodes on evaluation metrics and evidence concepts, experimental design, clinical evaluation, and real-world studies, verify actual original sources for each key claim, and then form complete conditional conclusions.

## Foundation Nodes and Further Reading

Candidate foundational dependencies designated by D-20 of the master blueprint:

- F/C09: Evaluation metrics and evidence concepts.
- F/M12: Experiments, benchmarks, and clinical evaluation.
- F/Q06: Clinical and real-world settings.

| Candidate foundational dependency scope | Content needed for formal curation | Status in this round |
| --- | --- | --- |
| F/C09 | Metric definitions, statistical interpretation, functional and clinical outcomes, and evidence concepts | Actual node unverified |
| F/M12 | Data splitting, task evaluation, study design, clinical validation, and statistical protocols | Actual node unverified |
| F/Q06 | Clinical effectiveness, real use, follow-up, and functional translation issues | Actual node unverified |

One may further verify C-096 Classification Accuracy and Balanced Accuracy, M-137 training/validation/test set splitting listed in the master blueprint, and actually existing nodes on task metrics, clinical scales, patient-reported outcomes, and real-world evaluation. The above identifiers are blueprint candidates and do not mean that nodes are completed or reviewed.

Related navigation topics are N/E02, N/E05, and N/S7. Directly related curation entries are D-12, D-13, D-17, D-18, D-19, R-14, R-32, R-33, P-09, and P-10.

Other technical comparisons may, once actually built and reviewed, cite relevant comparison content from this note according to their respective evaluation objects. This round does not modify other curation files, create navigation pages, or establish unverified Obsidian wikilinks.

## 关键文献与资料

No scientific materials supporting mathematical metric definitions, measurement validity, technical performance, clinical outcomes, clinical significance thresholds, or real-world results were obtained in this round, so no scientific reference table is listed.

Editorial scope is based on D-20 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ (foundational dependencies F/C09, F/M12, F/Q06; navigation entries N/E02, N/E05, N/S7). Organization and evidence requirements are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_.

The above project documents define curation scope and quality requirements, and do not constitute scientific evidence of technical performance, clinical effectiveness, or safety.
