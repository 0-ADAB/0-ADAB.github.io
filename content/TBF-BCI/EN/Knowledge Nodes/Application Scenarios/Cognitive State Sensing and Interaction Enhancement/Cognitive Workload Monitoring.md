---
publish: true
type: application
title: "Cognitive Workload Monitoring"
description: "Brain-state sensing applications for complex human–machine operation, sustained tasks, and digital learning, covering EEG, fNIRS, and multimodal workload estimation, with emphasis on reference labels, cross-task and cross-session generalization, real-environment validation, and evidence boundaries for adaptive interaction."
aliases:
  - Mental workload monitoring
  - Cognitive workload monitoring
review_status: needs_review
agent: GPT-6.2
---

# Cognitive Workload Monitoring

> **One-line introduction:** Cognitive workload monitoring uses neural information such as EEG to estimate changes in cognitive load during task execution and provides state information for interface design, task management, and adaptive assistance; human validation exists in working-memory tasks, complex operations, and real flight environments, but classification results under specific conditions cannot yet be regarded as a general cognitive-workload measurement capability. (Zander & Kothe, 2011, J Neural Eng; Dehais et al., 2019, Sensors; Pušica et al., 2025, Front Neuroergon)

## Quick Understanding

Cognitive workload (CWL; related literature also uses mental workload, MWL) concerns the cognitive demands placed on a user and the psychological resources invested while completing a task. The same task may impose different loads on people with different experience, strategies, or current states, so task difficulty, individual experience, and actual performance need to be evaluated separately. (Pušica et al., 2025, Front Neuroergon)

Unlike brain–computer interfaces that issue deliberate commands, workload monitoring usually obtains state information from the user's ongoing activity. When the system uses this information to change the interface or assistance strategy, it can form adaptive interaction driven by a passive brain–computer interface (pBCI). (Zander & Kothe, 2011, J Neural Eng; Aricò et al., 2016, Front Hum Neurosci)

This node distinguishes three functional levels:

| Level | Functional goal | Validation requirements |
| --- | --- | --- |
| Observation of workload-related activity | Study differences in brain activity under different demand or load conditions | Observables, reference labels, statistical associations, and confounders |
| Individual state monitoring | Estimate the current load class or continuous score | Independent testing, generalization ability, and online timeliness |
| Adaptive interaction | Adjust task pacing, interface, or automated assistance according to estimated state | Incremental value of neural information, actual task outcomes, and user experience |

Being able to distinguish high from low task demand is not equivalent to accurately measuring cognitive workload in arbitrary scenarios; being able to trigger automation is not equivalent to automation being beneficial.

## Application Needs and Applicable Scenarios

| Scenario | Main functional need | Boundaries of existing evidence |
| --- | --- | --- |
| Aviation and air-traffic management | Sense high-demand phases to inform interface prompts and task assistance | Real-flight EEG recordings and closed-loop air-traffic-control simulator experiments exist; actual accident-prevention effects cannot yet be established. (Dehais et al., 2019, Sensors; Aricò et al., 2016, Front Hum Neurosci) |
| Multitask and supervisory control | Estimate the load of concurrent tasks to help evaluate human–machine task allocation | Multi-Attribute Task Battery (MATB) and cross-task studies exist; load labeling and generalization in complex tasks remain challenging. (Hinss et al., 2023, Sci Data; Pušica et al., 2025, Front Neuroergon) |
| Digital learning | Adjust presentation pacing of learning material according to state estimates | Real-time adaptive learning controlled studies exist; EEG adaptation alone did not show a significant overall learning advantage. (Beauchemin et al., 2024, Front Hum Neurosci) |
| Human-factors experiments and interface evaluation | Compare load changes across tasks, interfaces, and operating conditions | EEG, fNIRS, and fusion studies exist; laboratory classification performance cannot be directly extrapolated to field settings. (Herff et al., 2014, Front Hum Neurosci; Aghajani et al., 2017, Front Hum Neurosci) |

Actual research participants include healthy volunteers, air-traffic-control trainees, and pilots. Participation of professionals in experiments does not mean that corresponding systems have been deployed in everyday occupational activity. Industrial control and road driving have related needs, but this round did not comprehensively verify field applications in each industry.

### Application Boundaries

This node belongs to "Cognitive State Sensing and Interaction Enhancement" and mainly discusses load estimation during task execution. Compared with fatigue and alertness monitoring, it focuses more on current task demands and resource investment; high load does not necessarily imply fatigue, and low load does not imply adequate alertness. Unlike attention neurofeedback, it does not take learning self-regulation as its main functional goal; unlike brain–computer interfaces for augmentation tasks, it centers on the validity of state estimation and only briefly describes subsequent adaptive interaction.

Cognitive load theory in education and its construct distinctions are not fully expanded here, nor is a general load classifier directly interpreted as being able to separate different components of learning load. Estimates based only on task difficulty, keyboard and mouse input, eye tracking, or heart rate are not independent BCI evidence, but can serve as reference labels, controls, or multimodal inputs. This article does not provide clinical diagnosis, occupational fitness determination, or automation safety certification standards.

## Scientific and Technical Foundations

### Observables and Reference Labels

Cognitive workload is not a physical quantity directly measured by EEG devices. Studies establish operational definitions through task conditions, subjective reports, behavioral performance, and physiological observations. (NASA, undated, NASA-TLX; Pušica et al., 2025, Front Neuroergon)

| Level | Examples | Interpretive boundary |
| --- | --- | --- |
| External demand | The n value in n-back, number of concurrent tasks, event rate | Experimentally manipulated condition, not direct ground truth of individual load |
| Subjective load | NASA-TLX, mental effort ratings | Post-task ratings are not second-by-second labels |
| Behavioral performance | Reaction time, error rate, tracking deviation, missed detections | Influenced by ability, strategy, and speed–accuracy trade-offs |
| Neural observations | EEG power, ERP, fNIRS hemoglobin-concentration-related changes | Influenced by recording conditions and other psychological and physiological processes |
| Model output | Load class, probability, or continuous score | Meaning depends on labels, task, population, and validation conditions |

The NASA Task Load Index (NASA-TLX) includes six dimensions: mental demand, physical demand, temporal demand, performance, effort, and frustration; the original method combines them into a weighted composite score. When using an unweighted version or a subset of subscales, the calculation method should be stated explicitly. The total score is not a pure measure of cognitive resource consumption. (NASA, undated, NASA-TLX)

### EEG Spectrum and Event-Related Potentials

Chikhi and colleagues pooled 45 effect sizes from 24 studies with 723 participants to analyze EEG band-power changes under high versus low workload conditions. The table below uses the random-effects model results from the main text of the paper. (Chikhi et al., 2022, Psychophysiology)

| Frequency band (scope of that review) | Hedges' g | 95% CI | Interpretation |
| --- | --- | --- | --- |
| Theta (4–8 Hz) | 0.68 | 0.41 to 0.95 | Overall increase, with marked between-study heterogeneity (I² = 64.3%) |
| Alpha (8–12 Hz) | −0.25 | −0.45 to −0.04 | Overall decrease, per main text §3.3.2 |
| Beta (12–30 Hz) | 0.50 | 0.21 to 0.79 | Overall increase, but the relationship must be considered together with other influences |

The upper bound of the alpha confidence interval in that article's abstract appears as 0.04, whereas main text §3.3.2 gives −0.04 and reports p < 0.05; the main-text result is used here, and the discrepancy is preserved for human review. The theta-band analysis also reported publication bias, with trim-and-fill adjusted g = 0.35 (95% CI 0.01–0.69). These are group-level effect sizes, not individual classification accuracies or actual workload thresholds.

Event-related potentials (ERPs) can also be used to study workload-related activity. In real flight, Dehais and colleagues observed that the amplitude of target-related P300 under high-load operating conditions was lower than under monitoring conditions for some targets, but individual ERP classification performance was close to the chance level for binary classification. That study also observed higher occipital low-theta (4–6 Hz) power under low-load conditions, which must not be conflated with the group-level frontal theta effect. (Dehais et al., 2019, Sensors)

EEG correlations are not the sole causal mechanism of cognitive workload, and changing power in a given band does not imply that workload has been effectively regulated.

### fNIRS and Multimodal Information

Functional near-infrared spectroscopy (fNIRS) estimates oxygenated- and deoxygenated-hemoglobin-related changes from near-infrared light absorption. Prefrontal hemodynamic features have been used to discriminate n-back load conditions, but they are not direct measurements of instantaneous neuronal firing and are also affected by cardiovascular, respiratory, and motion artifacts. (Herff et al., 2014, Front Hum Neurosci)

EEG and fNIRS provide information at different physiological levels and time scales. Specific working-memory experiments observed fusion classification superior to single-modality classification, but such advantages must be interpreted together with the target task, validation split, additional equipment burden, and time window. (Aghajani et al., 2017, Front Hum Neurosci)

### State Estimation and Control

State estimation can be abstractly expressed as:

$$
\widehat{y}_t=f_{\phi}(X_{t-W:t},c_t)
$$

where $X_{t-W:t}$ is a window of length $W$ of neural signals or features up to time $t$, $c_t$ is available task context, $\phi$ denotes calibrated model parameters, and $\widehat{y}_t$ is a load-related class or score. This formula illustrates an application-level information relationship and is not the algorithm of any specific paper.

When task information is used as a model input, a baseline in which task information alone predicts the outcome should be compared to test whether brain signals provide additional information. The controller also requires separate decision logic; the goal is not unconditionally reducing load, since excessively low task demand may also be a condition to avoid. (Aricò et al., 2016, Front Hum Neurosci)

## Implementation Routes and Interaction Tasks

| Implementation route | Signal and task output | Validation conditions |
| --- | --- | --- |
| EEG spectral monitoring | Power spectrum and spatial features of continuous signals, outputting load class or score | Offline analysis in real flight and online monitoring in air-traffic control. (Dehais et al., 2019, Sensors; Aricò et al., 2016, Front Hum Neurosci) |
| ERP probing | Responses evoked by standardized probe events, estimating task-related processing changes | Auditory oddball in real flight; individual classification performance limited. (Dehais et al., 2019, Sensors) |
| Prefrontal fNIRS | Features such as amplitude and trend of hemoglobin changes | Offline single-trial classification in n-back. (Herff et al., 2014, Front Hum Neurosci) |
| EEG–fNIRS fusion | Combined electrical activity and hemodynamic features | Offline comparison against single modalities in controlled working-memory experiments. (Aghajani et al., 2017, Front Hum Neurosci) |
| State-adaptive interface | Estimated results trigger assistance functions or pacing adjustments | Actual closed loops in air-traffic-control simulator and digital learning. (Aricò et al., 2016, Front Hum Neurosci; Beauchemin et al., 2024, Front Hum Neurosci) |

### Tasks and Online Examples

n-back manipulates working-memory demand by asking whether the current stimulus matches the stimulus from n positions earlier; MATB studies multitask conditions through combinations of tracking, monitoring, resource management, and communication. Labels for different conditions need to be combined with actual behavioral and subjective evaluation. The COG-BCI dataset contains 29 participants, 3 independent recording sessions, and 4 tasks (MATB, n-back, PVT, Flanker), totaling more than 100 hours of EEG; its load-classification benchmarks mainly use MATB and n-back. (Hinss et al., 2023, Sci Data)

Aricò and colleagues connected an EEG workload index to an air-traffic-control simulator, using individualized calibration, frontal theta and parietal alpha features, and a 30-second moving average to judge high versus low load online and start or stop automated assistance. The 30 seconds is the smoothing time window of that experiment, not the sampling interval, complete system latency, or a unified control parameter for other tasks. (Aricò et al., 2016, Front Hum Neurosci)

### General Implementation Flow

1. Define the monitored construct, task demands, labels, and acceptable consequences of misclassification.
2. Acquire neural and necessary task, behavioral, and subjective information, and check signal quality and time synchronization.
3. Build features and an estimation model, validate on independent splits, and specify unusable and rejection conditions.
4. Output estimates online and configure assistance decisions as needed, retaining takeover, correction, pausing, and failure fallback.
5. Evaluate monitoring performance, response timeliness, functional outcomes, and use burden separately.

This is an application framework summarized from representative studies, not an operating specification for any specific device.

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Dimension | Metrics and interpretive requirements |
| --- | --- |
| Label validity | Whether the task-difficulty manipulation produces corresponding subjective or behavioral changes; whether labels fit the signal window |
| Classification and estimation | Balanced accuracy, per-class recall, F1, confusion matrix; continuous estimates should additionally report error and calibration |
| Generalization | Independent testing across sessions for the same person, unseen users, unseen tasks, external devices, or field data |
| Online timeliness | Window length, update interval, end-to-end latency, proportion of valid data, rejection rate |
| Functional outcomes | Task accuracy, reaction time, operational errors, subjective workload, and human takeover performance |
| Incremental value | Comparison with task rules, behavior, or other sensors, separating the contribution of automation itself |
| User experience | Wearing and calibration time, comfort, acceptability, dropout, and maintenance burden |

For class imbalance, balanced accuracy can be reported:

$$
\mathrm{BA}=\frac{1}{K}\sum_{k=1}^{K}\frac{TP_k}{TP_k+FN_k}
$$

where $K$ is the number of classes, and $TP_k$ and $FN_k$ are the numbers of correctly recognized and missed instances of class $k$. This metric is the mean of per-class recall and is not equivalent to ordinary accuracy or a group-level effect size.

Validation should split data by appropriate units such as participants, sessions, or task blocks to prevent information leakage from adjacent or overlapping windows across training and test sets. If labeled data from the target domain are used to calibrate a threshold or select a model, the result cannot be called zero-calibration generalization.

### Representative Studies: Laboratory and Real Environments

| Study | Subjects, task, and design | Main results | Interpretive boundary |
| --- | --- | --- | --- |
| Prefrontal fNIRS (Herff et al., 2014, Front Hum Neurosci) | 10 participants; 8 prefrontal channels; 1-, 2-, 3-back and rest; offline classification | Mean accuracy 78% for 1-back versus 3-back; 58.5% for 1 versus 2-back; 61% for 2 versus 3-back | 78% is binary rather than three-class accuracy; adjacent load levels are harder to distinguish. |
| EEG–fNIRS fusion (Aghajani et al., 2017, Front Hum Neurosci) | 17 healthy participants, 14 analyzed after excluding 3 for signal quality or task performance; letter n-back; offline tenfold cross-validation | Mean accuracy for 3-back versus rest in a 5-second window: EEG 83.5%, fNIRS 75.3%, fusion 90.1% | Specific binary condition combining task and rest differences; not real-time cross-person classification. Longer windows may improve classification performance but increase detection time. |
| Real flight (Dehais et al., 2019, Sensors) | 22 pilots recruited, 18 included in classification analysis; six dry-electrode EEG; low load = monitoring instructor flying, high load = piloting oneself; within-person fivefold cross-validation | ERP features mean balanced accuracy 50.4% (SD 1.8); continuous spectral features 70.8% (SD 12.5) | Group P300 differences did not translate into effective individual ERP classification; operating modes also differed, creating confounding; offline analysis is not a field real-time safety system. |
| Multi-session public dataset (Hinss et al., 2023, Sci Data) | 29 participants, 3 sessions; example three-level load classification on MATB and n-back | Example pipeline mean accuracy above 65% | Data description and benchmark validation, not product performance or field-benefit evidence. |

### Cross-Task and Cross-Session Generalization

| Study | Tasks and method | Main results | Interpretive boundary |
| --- | --- | --- | --- |
| Semi-supervised transfer (Wang et al., 2024, IEEE JBHI) | MATB-II and n-back; spectral features and semi-supervised domain adaptation; own dataset and COG-BCI | Cross-task accuracies 90.98% ± 9.36% and 96.61% ± 4.35%; cross-task and cross-subject conditions 75.39% ± 9.56% and 90.98% ± 9.36% | Specific semi-supervised adaptation protocol, not general generalization without target-domain data. Only the abstract was verified in this round; specific target-domain labeling configuration awaits full-text check. |
| Cross-task systematic review (Pušica et al., 2025, Front Neuroergon) | EEG machine-learning studies organized by single-task, multi-task, label source, and validation condition | Among multi-task studies labeled by quantitative task load, better-performing models also showed a performance gap relative to single-task or subjectively labeled studies | Fig. 10 compares the best Cohen's κ per selected category, not a unified effect size across all models; task similarity affects transfer. |
| Cross-session early stopping (Abinaya, 2026, MethodsX) | Three EEG data subsets; 50 labeled target-session segments for early-stopping model selection; 14 directional transfer combinations | Binary classification accuracy improved in all 14 combinations; preparation workflow including drift screening requires about 4 minutes of target-session recording | Requires target-session labels, so not zero-calibration; validation of a data-analysis method, not an actual deployment trial. |

Accuracies obtained under different numbers of classes, task conditions, labels, and validation splits should not be ranked directly. In particular, discriminating rest from a high-load task is not equivalent to identifying adjacent load levels during continuous work.

### Functional Evidence and Negative Results for Adaptive Interaction

The air-traffic-control simulation experiment by Aricò and colleagues included 12 air-traffic-control trainees and compared scenarios with and without EEG-triggered automation. Mean offline cross-validation accuracy on calibration data was 75% ± 10%; the online system mainly enabled assistance during high-demand periods. The weighted reaction-time index showed improved task performance (p = 0.045), while the NASA-TLX subjective-load difference was only a trend (p = 0.068), not reaching the conventional 0.05 significance level. (Aricò et al., 2016, Front Hum Neurosci)

Here calibration classification results, online triggering behavior, subjective load scales, and behavioral performance must be distinguished. Comparison of assistance on versus off cannot by itself prove that EEG triggering is superior to matched automation triggered by task difficulty or other sensors.

Beauchemin and colleagues included 55 adults and compared fixed pacing, EEG workload adaptation, and EEG adaptation plus motivation. EEG adaptation alone showed no significant differences from fixed pacing in overall learning gain, subjective mental load, or cognitive engagement; the condition adding motivation reported better learning outcomes. (Beauchemin et al., 2024, Front Hum Neurosci)

This shows that state adaptation is not a sufficient condition for task enhancement. The study had no fixed-pacing-plus-motivation group, so the interactive contribution of motivation and EEG adaptation cannot be estimated independently.

### Synthesized Evidence

The systematic review by Basnet and Zahabi compiled 50 non-invasive real-time workload studies covering EEG, electrocardiography, electrodermal activity, and eye tracking, with about 74% using wearable devices. That review supports the necessity of selecting measurement methods according to the task rather than proving that EEG is generally superior to other sensors. (Basnet & Zahabi, 2025, Ergonomics)

Existing data support neural-activity workload correlations in specific tasks, individual classification, and some online adaptive interaction. Group effects, offline classification, real-time monitoring, and actual task benefits are distinct levels of evidence. Universal cross-person and cross-task cognitive-workload thresholds cannot yet be established, nor can it be guaranteed that adding neural information will improve learning outcomes, work efficiency, or operational safety.

## Current Maturity and Translation Conditions

This application has been validated in working-memory experiments, multitask benchmarks, real-flight recordings, and online air-traffic-control simulators. Real flight demonstrates the feasibility of acquiring usable brain signals in complex environments, but classification was an offline analysis; the air-traffic-control simulation actually operated a closed loop; the two differ in the nature of validation. (Dehais et al., 2019, Sensors; Aricò et al., 2016, Front Hum Neurosci)

The verification date for this round was 2026-12-07. Recently included studies include a cross-session methods paper in the December 2026 issue (published online 2026-08-27). Its short target-session preparation workflow provides evidence for recalibration research, but does not represent elimination of long-term drift or completion of product deployment. (Abinaya, 2026, MethodsX)

Further translation requires:

- Aligning the workload construct, task labels, and actual functional goals, avoiding recognition of mere differences between experimental conditions.
- Conducting independent generalization and signal-availability validation under target users, tasks, devices, and time conditions.
- Comparing with non-brain-signal and task-rule baselines to test the actual incremental value of neural information.
- Matching estimation windows, model updates, and control response times to task demands.
- Evaluating the consequences of automation intervention, withdrawal, and erroneous switching, and setting independent safety constraints.
- Recording wearing, calibration, maintenance, and long-term use burden, and conducting functional evaluation in target scenarios.

The above are application-validation requirements summarized from existing evidence boundaries, not uniform technical or regulatory standards. This node focuses mainly on non-clinical human–machine interaction and has not comprehensively verified commercial products, deployment scale, industry certifications, or regulatory status across regions; it makes no general judgment on market maturity.

## Safety, Ethics, and Practical Limits

### Signal Reliability and Interpretation Risks

EEG can be interfered with by eye movements, muscle activity, and motion; fNIRS is additionally affected by cardiovascular and respiratory activity and optode contact. Even if a model can distinguish two task conditions, it must be checked whether it relies on the target neural state or on operational movements or device differences. (Herff et al., 2014, Front Hum Neurosci; Dehais et al., 2019, Sensors)

Signal distributions may change during long-term recording, so cross-session performance must be validated separately; a single calibration result cannot be used to promise long-term stable monitoring. (Abinaya, 2026, MethodsX)

### Potential Risks of Adaptive Systems

Erroneous workload estimates can lead to inappropriate task switching, information hiding, or automated intervention. Excessive automation can also reduce the operator's task engagement. These are potential risks inferred from system structure, not verified statements that incidents occurred in a specific system.

In safety-critical applications, monitoring should serve as auxiliary information rather than the sole safety basis, with authority allocation, abnormal fallback, and human takeover retained. A low workload score or absence of an alarm does not indicate that the operator is sufficiently alert, nor should it serve as permission to continue hazardous operations.

### Real-World Use Burden

Multisensor fusion can increase preparation, synchronization, and maintenance requirements. Wearing discomfort, acquisition failures, calibration burden, and long-term acceptability should be evaluated independently. This round did not obtain unified data sufficient to estimate long-term adverse-event rates, changes in real accidents, or cost-effectiveness, and makes no risk-free or economic-benefit promises.

### Autonomy, Privacy, and Occupational Fairness

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload|Workload]] monitoring involves neural data and inferences about individual states, so collection purposes, access permissions, storage and deletion rules, and error-review channels should be made explicit. In workplace and educational settings, unverified workload scores should not be used directly for ability grading, recruitment, performance punishment, or disease diagnosis.

Reasonable human oversight should be retained for automated decisions, avoiding the substitution of individual monitoring for reasonable task allocation, work environment, and organizational safety management. The above are application-governance and design requirements, not factual reports of privacy infringement or discrimination by specific systems.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Zander & Kothe, 2011, J Neural Eng) | Zander TO & Kothe C (2011). Towards passive brain-computer interfaces: applying brain-computer interface technology to human-machine systems in general. | Journal of Neural Engineering, 8(2), 025005. | [10.1088/1741-2560/8/2/025005](https://doi.org/10.1088/1741-2560/8/2/025005) | Conceptual and methodological review | Verified PubMed abstract and publisher bibliography; supports the pBCI concept, not as functional-benefit evidence. |
| (NASA, undated, NASA-TLX) | National Aeronautics and Space Administration. NASA Task Load Index (TLX). | NASA Human Systems Integration Division official page. | [NASA-TLX](https://www.nasa.gov/human-systems-integration-division/nasa-task-load-index-tlx/) | Official scale description | Verified six dimensions and weighted composite scoring; verification date 2026-12-07; not ground truth of EEG workload. |
| (Herff et al., 2014, Front Hum Neurosci) | Herff C, Heger D, Fortmann O, Hennrich J, Putze F & Schultz T (2014). Mental workload during n-back task—quantified in the prefrontal cortex using fNIRS. | Frontiers in Human Neuroscience, 7, 935 (2013 volume, published 2014-01-16). | [10.3389/fnhum.2013.00935](https://doi.org/10.3389/fnhum.2013.00935) | Human fNIRS experiment | Verified PMC abstract, Participants, Discussion; 78% is binary classification of 1-back versus 3-back. |
| (Aricò et al., 2016, Front Hum Neurosci) | Aricò P, et al. (2016). Adaptive Automation Triggered by EEG-Based Mental [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] Index: A Passive Brain-Computer Interface Application in Realistic Air Traffic Control Environment. | Frontiers in Human Neuroscience, 10, 539. | [10.3389/fnhum.2016.00539](https://doi.org/10.3389/fnhum.2016.00539) | Online pBCI air-traffic-control simulation experiment | Verified journal Subjects, Online classification, Fig. 3–4, and visible Discussion passages; distinguishes calibration from online effects and retains the non-significant subjective-load result. |
| (Aghajani et al., 2017, Front Hum Neurosci) | Aghajani H, Garbey M & Omurtag A (2017). Measuring Mental [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] with EEG+fNIRS. | Frontiers in Human Neuroscience, 11, 359. | [10.3389/fnhum.2017.00359](https://doi.org/10.3389/fnhum.2017.00359) | Multimodal human classification experiment | Verified journal excluded-subject, Fig. 10–12, and Table 2 passages; specific 5-second-window binary result, not online or cross-person performance. |
| (Dehais et al., 2019, Sensors) | Dehais F, Duprès A, Blum S, Drougard N, Scannella S, Roy RN & Lotte F (2019). Monitoring Pilot’s Mental [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] Using ERPs and Spectral Power with a Six-Dry-Electrode EEG System in Real Flight Conditions. | Sensors, 19(6), 1324. | [10.3390/s19061324](https://doi.org/10.3390/s19061324) | Real-flight recording and offline analysis | Verified journal abstract, §3.1–3.2, Fig. 4–5, and Discussion; distinguishes recruitment, classification sample, and ERP negative result. |
| (Chikhi et al., 2022, Psychophysiology) | Chikhi S, Matton N & Blanchet S (2022). EEG power spectral measures of cognitive workload: A meta-analysis. | Psychophysiology, 59(6), e14009. | [10.1111/psyp.14009](https://doi.org/10.1111/psyp.14009) | Systematic review and meta-analysis | Verified abstract, §3.3.1, §3.3.1.4, §3.3.2, and Discussion; alpha CI upper bound taken from main text −0.04 while abstract shows 0.04, discrepancy preserved; group effects are not classification performance. |
| (Hinss et al., 2023, Sci Data) | Hinss MF, Jahanpour ES, Somon B, Pluchon L, Dehais F & Roy RN (2023). Open multi-session and multi-task EEG cognitive Dataset for passive brain-computer Interface Applications. | Scientific Data, 10, 85. | [10.1038/s41597-022-01898-y](https://doi.org/10.1038/s41597-022-01898-y); [data entry](https://doi.org/10.5281/zenodo.6874128) | Open data description and benchmark validation | Verified journal abstract, Data Records, Mental workload estimation, technical validation conclusions; data not downloaded or re-run. |
| (Wang et al., 2024, IEEE JBHI) | Wang T, Ke Y, Huang Y, He F, Zhong W, Liu S & Ming D (2024). Using Semi-Supervised Domain Adaptation to Enhance EEG-Based Cross-Task Mental [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] Classification Performance. | IEEE Journal of Biomedical and Health Informatics, 28(12), 7032–7039. | [10.1109/JBHI.2024.3452410](https://doi.org/10.1109/JBHI.2024.3452410) | Cross-task domain adaptation study | Verified PubMed abstract; full text unavailable, specific target-domain labeling configuration awaits verification; not regarded as zero-calibration generalization. |
| (Beauchemin et al., 2024, Front Hum Neurosci) | Beauchemin N, et al. (2024). Enhancing learning experiences: EEG-based passive BCI system adapts learning speed to cognitive load in real-time, with motivation as catalyst. | Frontiers in Human Neuroscience, 18, 1416683. | [10.3389/fnhum.2024.1416683](https://doi.org/10.3389/fnhum.2024.1416683) | Digital learning controlled experiment | Verified PubMed abstract and journal Participants and other passages; non-significant result of EEG adaptation alone interpreted separately from the combined condition. |
| (Pušica et al., 2025, Front Neuroergon) | Pušica M, Mijović B, Leva MC & Gligorijević I (2025). Machine learning performance in EEG-based mental workload classification across task types: a systematic review. | Frontiers in Neuroergonomics, 6, 1621309. | [10.3389/fnrgo.2025.1621309](https://doi.org/10.3389/fnrgo.2025.1621309) | Systematic review | Verified PubMed abstract, journal §4.2.3.2, §4.2.4, and Fig. 10 description; compares best selected models, not a pooled-accuracy meta-analysis; three authors are employees of related EEG companies. |
| (Basnet & Zahabi, 2025, Ergonomics) | Basnet N & Zahabi M (2025). Real-time cognitive workload assessment using non-intrusive methods: a systematic review. | Ergonomics; published online 2025-12-30, 1–26 (verified bibliography shows ahead of print). | [10.1080/00140139.2025.2606779](https://doi.org/10.1080/00140139.2025.2606779) | Systematic review of multiple non-invasive sensors | Verified PubMed and journal abstract; 50 studies include non-neural sensors, not an EEG-specific accuracy meta-analysis. |
| (Abinaya, 2026, MethodsX) | Abinaya G (2026). Target-Session early stopping for cross-session EEG mental workload classification: a reusable deployment-oriented method. | MethodsX, 17, 104125; published online 2026-08-27, December 2026 issue. | [10.1016/j.mex.2026.104125](https://doi.org/10.1016/j.mex.2026.104125) | Cross-session model-selection methods study | Verified PubMed and publisher abstract; 50 labeled target segments, 14 transfer combinations, about four-minute preparation workflow; experiments not independently reproduced and field deployment not verified. |
