---
publish: true
title: Fatigue and Vigilance State Monitoring
description: A brain-state-sensing application for sustained-attention tasks and safety-critical operations, covering distinctions among mental fatigue, sleepiness, reduced vigilance, and microsleep, EEG and multimodal monitoring, online warning, and the evidence boundaries of real-task validation.
created: 2026-12-19T06:26:15.621Z
---

# Fatigue and Vigilance State Monitoring

> **In one sentence:** Fatigue and vigilance state monitoring uses neural information such as EEG to estimate fatigue, sleepiness, or vigilance changes during sustained tasks, providing information for state alerts, rest decisions, and safety-assist interaction. Laboratory, driving-simulator, and real-road recording studies exist, but the feasibility of state recognition does not equal proven accident-prevention effectiveness. (Tran et al., 2020, Psychophysiology; Perrier et al., 2016, Biol Psychol; Davin et al., 2026, Sleep Med Rev)

## Quick Understanding

The main task of this application is not to have the operator actively issue commands through brain signals, but to acquire neural information related to the current functional state while the operator performs driving, monitoring, or other sustained-attention tasks. The system can present the information to the operator, or, when preset conditions are met, issue an alert or provide auxiliary input to the task-management system.

Fatigue, sleepiness, and reduced vigilance are related but are not interchangeable measurement targets. Prolonged cognitive tasks can induce fatigue; sleep deprivation and circadian factors can reduce the ability to stay awake and react promptly; a brief lapse of attention does not necessarily mean the person has fallen asleep. (Lim & Dinges, 2008, Ann N Y Acad Sci; Tran et al., 2020, Psychophysiology; Faidah et al., 2026, Transp Res Part F)

This node distinguishes three functional levels:

| Level | Actual goal | Evidence requirement |
| --- | --- | --- |
| State monitoring | Identify current fatigue, sleepiness, or vigilance changes | Comparison with clearly defined state-reference labels |
| Risk prediction | Identify a high-risk state within a future time window before an actual operational error occurs | Prospective validation with a temporal precedence relationship |
| Warning and assistive interaction | Convert state estimates into reminders, rest recommendations, or other auxiliary measures | Independently test whether the intervention reduces functional errors or risk |

If neural information actually participates in automatic analysis and interaction, it can be viewed as an application of a passive brain-computer interface (pBCI); merely recording signals and performing offline analysis belongs to related state-sensing research and should not be written as an operating interactive closed loop.

## Application Needs and Applicable Scenarios

### Target Users and Actual Tasks

| Scenario | Functional need | Existing studies and their boundaries |
| --- | --- | --- |
| Road driving | Detect sleepiness and slowed reactions, helping the driver take safety measures | Driving-simulator, real-road EEG recordings, and online-warning prototypes exist; accident prevention still requires independent validation. (Perrier et al., 2016, Biol Psychol; Lin et al., 2008, IEEE TBME) |
| Rail and other long-duration watch-keeping tasks | Monitor fatigue and vigilance fluctuations during monotonous tasks | EEG task studies with professional train drivers exist; this does not mean real-time warning has been validated on operating trains. (Lees et al., 2023, Behav Sci) |
| Sustained attention and cognitive tasks | Quantify changes related to sleep deprivation, prolonged work, and mental fatigue | Behavioral vigilance tasks and EEG spectral studies exist; experimental results cannot be directly extrapolated to complex work environments. (Basner et al., 2011, Acta Astronaut; Tran et al., 2020, Psychophysiology) |
| Wearable daily monitoring | Reduce the burden of conventional multi-channel EEG equipment | A wireless in-ear EEG sleepiness-classification proof of concept exists and still needs real-task validation. (Kaveh et al., 2024, Nat Commun) |

Safety-critical settings such as aviation and industrial control rooms have similar functional needs, but this round's direct application evidence is dominated by road driving, experiments with professional drivers, and controlled sustained-attention tasks; potential scenarios are not written as validated deployments.

### Application Boundaries

This node belongs to "Cognitive State Sensing and Interaction Enhancement," focusing on evaluating state recognition, risk alerts, and their real-task value. Unlike attention neurofeedback, the core goal here is to sense the current state rather than train the user to acquire lasting volitional self-regulation of neural activity; unlike general cognitive-load adaptive interfaces, this node prioritizes maintaining wakefulness, sustained vigilance, and fatigue risk.

Pure heart-rate, eye-tracking, or camera monitoring is not taken as independent evidence of a brain-computer interface, but its role is retained in multimodal comparisons and fusion. Sleep-disorder diagnosis, complete sleep staging, chronic-disease-related fatigue assessment, and autonomous-driving system safety certification are adjacent problems; this node does not expand on their clinical standards or complete technical systems.

## Scientific and Technical Foundations

### Monitoring Targets and Reference Labels

| Target | Operational meaning adopted in this node | Reference labels and limitations |
| --- | --- | --- |
| Mental fatigue | Subjective tiredness, difficulty sustaining effort, or related functional changes after sustained cognitive activity | Fatigue self-rating, task conditions, behavioral performance, and EEG changes; prolonged work does not necessarily mean everyone has the same degree of fatigue |
| Drowsiness / sleepiness | Reduced ability to stay awake or increased tendency to fall asleep | Immediate sleepiness self-rating, eye activity, and sleep-related EEG features |
| Vigilance / alertness | The functional state of maintaining timely detection and response during a sustained task | Reaction time, misses, sustained-attention task performance; cannot be measured directly by a single EEG band |
| Microsleep episode (MSE) | Brief sleep-like activity occurring when wakefulness is expected | Labeled according to each study's EEG, electro-oculography (EOG), and behavioral criteria; duration and scoring standards still differ |

The above are application-level distinctions adopted from sleep and mental-fatigue research, not unified diagnostic standards. (Lim & Dinges, 2008, Ann N Y Acad Sci; Tran et al., 2020, Psychophysiology; Faidah et al., 2026, Transp Res Part F)

Sleep pressure, circadian rhythms, and time on task (ToT) can all affect vigilance performance. Studies should record prior sleep, experimental time of day, and task duration to avoid merging changes caused by different factors into a single fatigue mechanism. (Lim & Dinges, 2008, Ann N Y Acad Sci; Perrier et al., 2016, Biol Psychol)

### EEG Features and Their Interpretation

Scalp electroencephalography (EEG) is a common neural observation in this application. Band power, power ratios, and time-frequency changes can serve as inputs to state estimation, but the meaning of a feature depends on recording location, eyes-open/closed conditions, task, and reference label.

Tran et al. systematically reviewed and meta-analyzed 21 studies of mental fatigue in non-clinical adults, reporting an overall increase in fatigue-related theta and alpha activity. This provides group-level evidence for spectral features but cannot directly determine a state-classification threshold for an individual operator. (Tran et al., 2020, Psychophysiology)

Not all fatigue studies observed the same changes. Lees et al., in monotonous tasks with professional train drivers and non-professional drivers, found that self-rated fatigue or sleepiness was negatively correlated with some theta, alpha, and beta variables in frontocentral and temporal regions; in Morales et al.'s single-channel EEG simulated-driving experiment, delta power changed in an inverted-U shape and beta power increased with task time. The tasks, spatial locations, and label conventions of different studies must be retained separately. (Lees et al., 2023, Behav Sci; Morales et al., 2017, Accid Anal Prev)

For example, a state feature using total band power can be defined as:

$$
P_B(t)=\int_{f_1}^{f_2}S_{xx}(f,t)\,df
$$

where $B=[f_1,f_2]$ is a prespecified frequency band and $S_{xx}(f,t)$ is the power spectral density within the corresponding analysis time window. If EEG is measured in μV and power spectral density in μV²/Hz, the integrated absolute band power has units μV². Relative power or a band-power ratio requires an additional definition of the denominator. This equation is a general description of feature computation, not a formula for fatigue level or the complete algorithm of a specific device.

An association between the EEG spectrum and state does not mean a particular oscillation causes fatigue, nor that increasing or decreasing that band's power can restore safe driving ability.

### Distinguishing Neural, Behavioral, and Subjective Measures

| Observation type | Example | Main limitation |
| --- | --- | --- |
| Neural information | EEG band power, sleep-like activity | Susceptible to recording quality, eye movement, EMG, and state changes |
| Subjective information | Karolinska Sleepiness Scale (KSS) | Discrete-time self-rating, not a continuous neural label |
| Behavioral vigilance | Reaction time and lapses in the psychomotor vigilance test (PVT) | Sensitive to sleep deprivation, but not every slow response is a microsleep |
| Eye information | Percentage of eye closure over time (PERCLOS), blinks, saccade velocity | Can reflect some sleepiness signs but is not equivalent to EEG-confirmed microsleep |
| Actual task | Standard deviation of lane position (SDLP), corrective responses, missed detections, or operational errors | Affected by task and environment, not a specific diagnostic indicator of fatigue |

The standard 10-minute PVT often defines a vigilance lapse with a reaction-time threshold of about 500 ms. The 3-minute brief PVT validated by Basner et al. used a different lapse threshold (355 ms), so lapse counts from different test versions cannot be interchanged directly. (Basner et al., 2011, Acta Astronaut)

KSS has validation studies comparing it with behavioral performance and EEG variables, but scale scores, eye metrics, and EEG power cannot be treated as the same physical quantity. (Kaida et al., 2006, Clin Neurophysiol)

A 2026 review of combined EEG and eye-tracking monitoring systems included 47 studies, suggesting partially overlapping physiological manifestations of fatigue, cognitive load, and stress, and that multimodal combinations help distinguish states; the classification gains in included studies do not mean all sensor combinations have cross-scenario advantages. (Rivas-Vidal et al., 2026, Front Neuroergon)

### From Current-State Detection to Early Warning

If $X_{\leq t}$ denotes the signals available up to time $t$, current-state estimation can be abstracted as $\hat y_t=f(X_{\leq t})$; future-risk prediction targets events within a prespecified future time window. When validating a prediction, EEG, reaction time, or other information from after the prediction time must not be used as model input.

For example, in a driving task, constructing a label from a slowed response that has already occurred and then identifying the EEG time window containing that response is contemporaneous state recognition and cannot be claimed as predicting the lapse in advance. Prediction lead time should be reported together with the actual event time and the complete system latency.

## Implementation and Interaction Tasks

### Main Implementation Paths

| Path | Information acquisition and output | Representative validation |
| --- | --- | --- |
| Multi-channel scalp EEG | Record multi-region activity, extract state-related features, and build associations with behavioral or subjective labels | Driving-simulator and real-road task studies. (Perrier et al., 2016, Biol Psychol; Cao et al., 2019, Sci Data) |
| Few-channel or single-channel EEG | Simplify the acquisition configuration and evaluate spectral features or classification output at limited locations | Single-channel EEG simulated-driving validation. (Morales et al., 2017, Accid Anal Prev) |
| Wireless in-ear EEG | Record with in-ear dry electrodes and wireless devices to classify sleepiness states | Small sample, repeated recordings, and leave-one-user-out validation; classification performed offline. (Kaveh et al., 2024, Nat Commun) |
| Multimodal monitoring | Jointly analyze EEG with eye tracking, EOG, or task behavior | Systematic reviews support the feasibility of fusion studies; actual incremental value must be compared with matched unimodal controls. (Rivas-Vidal et al., 2026, Front Neuroergon) |
| Online monitoring and alerts | Automatically process EEG and generate warnings based on preset decisions | Early wireless embedded BCIs integrated online vigilance monitoring and warning modules. (Lin et al., 2008, IEEE TBME) |

### Task Flow and Online Operation

1. **Define the monitoring target:** Specify whether the target is self-rated fatigue, sleepiness, microsleep, reduced behavioral vigilance, or future operational risk, and prespecify the reference standard.
2. **Acquisition and calibration:** Record EEG and, as needed, synchronized eye and task information; check electrode contact, time synchronization, signal quality, and baseline conditions.
3. **Online estimation:** Perform feature extraction and state judgment on the actually available signal window, retaining cases of unavailable signal, low confidence, or inability to judge.
4. **Feedback and handling:** Issue an alert or request safe handling according to task rules. Absence of an alarm must not be interpreted as confirmed safety, nor may an alert be treated as a substitute for sleep and rest.
5. **Effect evaluation:** Record detection performance, warning lead time, false alarms, missed detections, operator response, and real functional outcomes separately.

The above is an application-layer process summary, not a safety-certification standard or a universal warning threshold. A specific system must also consider independent safety measures for network drops, device failure, and missing signals.

### Representative Driving-Research Paradigms

The sustained-attention driving dataset released by Cao et al. includes an immersive simulation task with randomly induced lane departures. The study records events such as departure onset and the operator's corrective-response onset and end, which can be used to analyze the relationship between neural signals and reaction time. The data provide a method-validation resource and do not automatically provide fatigue ground truth or accident-warning labels usable in any road scenario. (Cao et al., 2019, Sci Data)

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Dimension | Results and conditions to report |
| --- | --- |
| State recognition | Sensitivity, specificity, precision, recall, F1, or ROC-AUC; specify class definitions and reference labels |
| Generalization performance | Performance within the same person across time periods and days, with unseen users, and on external datasets; retain the unit of train/test splitting |
| Online usability | Proportion of valid data, signal interruptions, model rejection rate, processing and transmission latency |
| Event warning | Event-level sensitivity, false alarms per hour, actual lead time, and rules for merging consecutive alarms |
| Functional outcomes | Reaction time, missed detections, lane departures, and task failures; accidents or near-misses require corresponding field data |
| Human factors and safety | Alarm comprehension, response behavior, alarm fatigue, wearing burden, and withdrawal and failure handling |

For example, if TP, FP, and FN represent the counts of correctly detected, falsely alarmed, and missed events, respectively, event sensitivity is $TP/(TP+FN)$ and precision is $TP/(TP+FP)$. The event-matching time tolerance and the rules for counting repeated alarms must be specified; these cannot be interchanged directly with classification results per time window.

For low-incidence events, overall accuracy may mainly reflect non-event samples. Safety-critical systems need to examine missed detections, false alarms, and unavailable periods together, rather than optimizing only average accuracy.

### Representative Human Studies

| Study | Subjects, design, and task | Main results | Interpretation boundary |
| --- | --- | --- | --- |
| Real-time warning prototype (Lin et al., 2008, IEEE TBME) | Four-channel physiological acquisition, wireless transmission, embedded processing, and online sleepiness warning | Reported online feasibility of real-time processing and warning feedback | Only the abstract was verified this round; unverified sensitivity, latency, or road-accident data are not adopted. |
| Real-road driving (Perrier et al., 2016, Biol Psychol) | Healthy participants drove one hour on a real highway under normal sleep and after one night of total sleep deprivation, respectively; continuous EEG | After sleep deprivation, SDLP and alpha and theta power increased and were affected by task time; changes in SDLP and EEG were not significantly correlated | A real-road association study, not a closed-loop warning trial; the negative result shows spectral changes cannot be directly converted into driving performance. |
| Single-channel simulated driving (Morales et al., 2017, Accid Anal Prev) | 15 drivers, 2-hour simulated driving; frontocentral single-channel EEG, saccade velocity, subjective ratings, and driving performance | Delta power rose then fell, beta power rose with time; saccade velocity declined and time spent speeding increased | Supports observation of EEG changes during a task, not validation of real-time event classification or accident prediction for an independent user. |
| Sustained-attention public dataset (Cao et al., 2019, Sci Data) | 27 participants, 62 recordings, 32-channel EEG, approximately 90-minute designed simulated-driving task | Provides synchronized EEG, lane-departure, and corrective-event data | A data paper does not provide proof of a classifier's clinical or practical safety effectiveness. |
| Professional-driver task study (Lees et al., 2023, Behav Sci) | 63 train drivers and 30 non-professional drivers; monotonous driving task, 32-channel EEG, and self-rating scales | Fatigue and sleepiness scores did not differ significantly between groups; some theta, alpha, and beta variables in frontocentral and temporal regions were negatively correlated with scores | Professional drivers participating in a study is not equivalent to monitoring in an operating railway environment; correlation cannot prove the cause of professional differences or online warning performance. |
| Wireless in-ear EEG (Kaveh et al., 2024, Nat Commun) | 9 participants, 35 hours of electrophysiological data, sleepiness-inducing task; offline classification including leave-one-user-out splits | Support vector machine reported 93.2% accuracy on seen users and 93.3% on unseen users | Small sample, specific task and labels; unseen-user validation is not independent road or cross-device validation. The study was not an actual on-road real-time alarm trial. |

### Synthesized Evidence on Neural-Activity Changes

The combined results of Tran et al. (2020) across 21 studies support an association between mental fatigue and changes in theta and alpha band activity. The effect sizes are group-level EEG-activity changes, not state-classification accuracy, and cannot determine an absolute power threshold for warning. (Tran et al., 2020, Psychophysiology)

Hussein et al. systematically reviewed 62 EEG driving-drowsiness recognition studies published from 2018 to 2022 and found that more than half used simulated-driving experiments. This suggests that despite the large number of algorithm studies, laboratory performance and real-road effectiveness still need separate verification. (Hussein et al., 2023, Comput Methods Biomech Biomed Engin)

### Recent Synthesis on Microsleep and Driving Risk

A 2026 systematic review by Faidah et al. included 45 studies, with a search covering 2011 through 1 February 2026. Some automated EEG microsleep-detection studies reported accuracies of 84.7%–98.2%, but because of differences in event definitions, time windows, class proportions, and validation methods, the authors did not perform a unified pooling or technical ranking. The review noted insufficient independent-user and cross-dataset validation and inadequate reporting of false alarms. (Faidah et al., 2026, Transp Res Part F)

A 2026 meta-analysis of sleepiness-assessment tools by Davin et al. included 61 studies (1,441 participants). Multiple subjective and objective sleepiness measures were associated with impaired driving performance; however, the authors rated evidence for KSS, PERCLOS-80, and microsleep as low certainty and evidence for EEG power as very low certainty, noting that predictive uses require further study. (Davin et al., 2026, Sleep Med Rev)

These two reviews examined event definitions and detection methods, and the relationship between sleepiness measures and driving performance, respectively; neither is a randomized trial or efficacy meta-analysis of EEG closed-loop warning reducing accidents.

### From Monitoring to Intervention: Do Warnings Work?

In a 2010 virtual-reality simulated-driving study, Lin et al. recorded 30-channel EEG from 11 healthy participants and provided an auditory cue in half of the events with no timely correction, comparing them with events without a cue. The study observed short-term behavioral improvement and changes in occipital theta and alpha activity, with some spectral effects lasting at least 30 seconds. (Lin et al., 2010, Neuroimage)

The key boundary is that the experiment delivered an auditory cue after an unresponsive event had already occurred, rather than proving that EEG predicted and prevented the event in advance. It supports the feasibility of short-term arousal feedback, not that EEG-triggered feedback is superior to behavior-triggered feedback, nor that warnings can eliminate sleep deprivation or reduce road accident rates in the long term.

### Evidence Summary

Existing EEG studies support state features related to fatigue and sleepiness, classification in some controlled settings, and online-warning prototypes. Real-road results and recent reviews suggest that the mapping between state indicators and actual operational risk remains uncertain.

The following results should not be conflated: classification accuracy on the same dataset, offline generalization to unseen users, real-time recognition of current sleepiness, early prediction of future lapses, and the actual intervention effect of reducing accidents. The available material is insufficient to establish a unified EEG fatigue threshold or independent safety-guarantee capability applicable to all people and scenarios.

## Current Maturity and Translation Conditions

Existing studies have covered multi-channel EEG, simplified acquisition, in-ear wireless EEG, driving simulation, real-road recording, and embedded online warning. Published online prototypes demonstrate the feasibility of part of the engineering chain, while portable devices and multimodal recognition still need reliability testing under target use conditions. (Lin et al., 2008, IEEE TBME; Kaveh et al., 2024, Nat Commun; Rivas-Vidal et al., 2026, Front Neuroergon)

This round's literature-search verification date is 7 December 2026; the most recent synthesized evidence included is the meta-analysis of sleepiness-assessment tools in the December 2026 issue (published online 23 September 2026). This round focused on representative scientific and engineering studies and did not comprehensively verify the models, deployment scale, certification, procurement, and accident-rate data of commercial fatigue-monitoring devices; research prototypes or purchasable acquisition hardware are not equated with systems that have completed safety certification.

Further translation requires:

- Prespecifying the target state, reference labels, and actually acceptable missed-detection, false-alarm, and latency conditions.
- Splitting independent validation data by user, recording session, and field environment; avoiding information leakage from adjacent or overlapping signal windows across training and test sets.
- Verifying actual signal availability across device placement, movement, sweating, long-duration wear, and different sleep conditions.
- Comparing the incremental value of neural signals with behavioral, camera, or other sensor baselines.
- Verifying real handling after an alarm, alarm fatigue during sustained use, and independent fail-safe measures.
- Evaluating safety outcomes through representative field studies rather than reporting only classification metrics on controlled tasks.

These are application-design requirements derived from existing validation gaps, not promulgated unified regulatory or safety standards. (Hussein et al., 2023, Comput Methods Biomech Biomed Engin; Faidah et al., 2026, Transp Res Part F; Davin et al., 2026, Sleep Med Rev)

## Safety, Ethics, and Practical Limitations

### Safe Handling and Over-Reliance

Monitoring systems can miss detections, produce false alarms, or fail to obtain a valid signal. In driving and other safety-critical tasks, absence of an alarm does not mean the operator is fit to continue working; transient alertness after an alarm also does not prove the safety of subsequent tasks.

The US National Highway Traffic Safety Administration (NHTSA) drowsy-driving safety note emphasizes the importance of adequate sleep and recommends pulling over to a safe place to rest when drowsy while driving. Short-term alerting measures have limited effect and cannot replace adequate sleep. (NHTSA, n.d., Drowsy Driving)

Therefore, this node positions brain-state monitoring as auxiliary risk management, not a mechanism granting permission to continue driving while fatigued. Warnings in actual driving cannot replace safe stopping, reasonable rest, and applicable occupational safety requirements.

### Signal Reliability and Usage Burden

Few-channel or in-ear EEG may reduce some wearing burden, but its observable regions and signal quality differ from multi-channel scalp EEG. Interference from movement, eye, and muscle activity needs to be examined for the specific device. Accuracy under short controlled tasks cannot replace cross-day stability and long-duration wear evaluation. (Morales et al., 2017, Accid Anal Prev; Kaveh et al., 2024, Nat Commun)

This round obtained no data sufficient to quantify long-term adverse events, alarm compliance, maintenance costs, or actual accident-rate changes for EEG fatigue-monitoring devices, and makes no risk-free or cost-effectiveness promises.

### Autonomy, Privacy, and Occupational Equity

When using neural-state monitoring in the workplace, the collection purpose, access rights, retention period, withdrawal arrangements, and review path for abnormal results should be specified. Fatigue scores should not be used directly to diagnose disease, infer personality, determine fitness for work, or impose automatic penalties.

Monitoring of safety-critical positions should be coordinated with reasonable scheduling and sleep-and-rest management, avoiding the substitution of individual monitoring devices for organizational-level risk control. Fusion of neural signals with behavioral data should be limited in purpose, and operators should be guaranteed the opportunity to contest erroneous inferences.

The above are governance requirements proposed from the structure of this application, not factual statements that a specific product has experienced privacy violations, discrimination, or safety incidents.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Lim & Dinges, 2008, Ann N Y Acad Sci) | Lim J & Dinges DF (2008). Sleep Deprivation and Vigilant Attention. | Annals of the New York Academy of Sciences, 1129, 305–322. | [10.1196/annals.1417.002](https://doi.org/10.1196/annals.1417.002) | Academic review | Journal abstract verified; supports sleep deprivation, vigilance lapses, and circadian and sleep-pressure factors, not EEG classifier validation. |
| (Kaida et al., 2006, Clin Neurophysiol) | Kaida K, et al. (2006). Validation of the Karolinska sleepiness scale against performance and EEG variables. | Clinical Neurophysiology, 117(7), 1574–1581. | [10.1016/j.clinph.2006.03.011](https://doi.org/10.1016/j.clinph.2006.03.011) | Scale-validation study | PubMed bibliography and visible abstract content verified; used only as background for KSS comparison with behavior and EEG, no unverified values cited. |
| (Basner et al., 2011, Acta Astronaut) | Basner M, Mollicone D & Dinges DF (2011). Validity and Sensitivity of a Brief Psychomotor Vigilance Test (PVT-B) to Total and Partial Sleep Deprivation. | Acta Astronautica, 69(11–12), 949–959. | [10.1016/j.actaastro.2011.07.015](https://doi.org/10.1016/j.actaastro.2011.07.015) | Behavioral-vigilance test validation study | PubMed abstract verified; supports the difference between standard and brief PVT thresholds, not an EEG state-detection study. |
| (Lin et al., 2008, IEEE TBME) | Lin CT, et al. (2008). Development of wireless brain computer interface with embedded multitask scheduling and its application on real-time driver's drowsiness detection and warning. | IEEE Transactions on Biomedical Engineering, 55(5), 1582–1591. | [10.1109/TBME.2008.918566](https://doi.org/10.1109/TBME.2008.918566) | Online BCI engineering study | PubMed abstract verified; supports wireless embedded processing and warning feasibility, full performance and field-outcome data not obtained. |
| (Lin et al., 2010, Neuroimage) | Lin CT, et al. (2010). Tonic and phasic EEG and behavioral changes induced by arousing feedback. | NeuroImage, 52(2), 633–642. | [10.1016/j.neuroimage.2010.04.250](https://doi.org/10.1016/j.neuroimage.2010.04.250) | Simulated-driving auditory-feedback experiment | PubMed abstract and visible Subjects, Introduction, and Results paragraphs verified; trigger condition was behavioral nonresponse, not EEG early prediction. |
| (Perrier et al., 2016, Biol Psychol) | Perrier J, et al. (2016). Driving performance and EEG fluctuations during on-the-road driving following sleep deprivation. | Biological Psychology, 121(A), 1–11. | [10.1016/j.biopsycho.2016.09.010](https://doi.org/10.1016/j.biopsycho.2016.09.010) | Real-road driving human study | PubMed abstract and journal Highlights verified; retains the negative result that EEG and SDLP changes were not significantly correlated. |
| (Morales et al., 2017, Accid Anal Prev) | Morales JM, et al. (2017). Monitoring driver fatigue using a single-channel electroencephalographic device: A validation study by gaze-based, driving performance, and subjective data. | Accident Analysis & Prevention, 109, 62–69. | [10.1016/j.aap.2017.09.025](https://doi.org/10.1016/j.aap.2017.09.025) | Single-channel EEG simulated-driving study | PubMed abstract verified; supports specific spectral trends and task changes, not real-time warning effectiveness. |
| (Cao et al., 2019, Sci Data) | Cao Z, Chuang CH, King JK & Lin CT (2019). Multi-channel EEG recordings during a sustained-attention driving task. | Scientific Data, 6, 19. | [10.1038/s41597-019-0027-4](https://doi.org/10.1038/s41597-019-0027-4); [raw data](https://doi.org/10.6084/m9.figshare.6427334.v5); [preprocessed data](https://doi.org/10.6084/m9.figshare.7666055.v3) | Data-description paper and public data | PubMed, PMC abstracts, and the data catalog NEMAR nm000275 source note verified; data not downloaded or independently reviewed. |
| (Tran et al., 2020, Psychophysiology) | Tran Y, Craig A, Craig R, Chai R & Nguyen H (2020). The influence of mental fatigue on brain activity: Evidence from a systematic review with meta-analyses. | Psychophysiology, 57(5), e13554. | [10.1111/psyp.13554](https://doi.org/10.1111/psyp.13554) | Systematic review and meta-analysis | PubMed and journal abstracts verified; supports 21 studies and the direction of spectral change, not classification-accuracy evidence. |
| (Hussein et al., 2023, Comput Methods Biomech Biomed Engin) | Hussein RM, Miften FS & George LE (2023). Driver drowsiness detection methods using EEG signals: a systematic review. | Computer Methods in Biomechanics and Biomedical Engineering, 26(11), 1237–1249; published online 2022-08-19. | [10.1080/10255842.2022.2112574](https://doi.org/10.1080/10255842.2022.2112574) | Systematic review | PubMed abstract verified; supports the number of included studies, the simulated-driving share, and method differences. |
| (Lees et al., 2023, Behav Sci) | Lees T, Chalmers T, Burton D, Zilberg E, Penzel T & Lal S (2023). Psychophysiology of Monotonous Driving, Fatigue and Sleepiness in Train and Non-Professional Drivers: Driver Safety Implications. | Behavioral Sciences, 13(10), 788. | [10.3390/bs13100788](https://doi.org/10.3390/bs13100788) | Professional and non-professional driver task study | PubMed and journal abstracts and bibliography verified; supports the sample and correlation directions, not operating-railway field deployment. |
| (Kaveh et al., 2024, Nat Commun) | Kaveh R, Schwendeman C, Pu L, Arias AC & Muller R (2024). Wireless ear EEG to monitor drowsiness. | Nature Communications, 15, 6520; published 2024-08-02. | [10.1038/s41467-024-48682-7](https://doi.org/10.1038/s41467-024-48682-7) | Wearable in-ear EEG human study | Complete PubMed abstract and journal bibliography verified; direct full-text access restricted, unverified label thresholds and latency not adopted; classification performed offline. |
| (Rivas-Vidal et al., 2026, Front Neuroergon) | Rivas-Vidal M, Calvo Cordoba A, García Cena CE & Farfán FD (2026). Combining EEG and eye-tracking for cognitive and physiological states monitoring: a systematic review. | Frontiers in Neuroergonomics, 6, 1736672; published 2026-01-29 (2025 volume). | [10.3389/fnrgo.2025.1736672](https://doi.org/10.3389/fnrgo.2025.1736672) | Systematic review | PubMed abstract and journal citation verified; supports multimodal and overlapping state features, not an accident-prevention meta-analysis. |
| (Faidah et al., 2026, Transp Res Part F) | Faidah UN, Lukodono RP & Sholihah Q (2026). Microsleep episodes and vigilance failure in driving: A systematic review of definitions, detection, and transport safety relevance. | Transportation Research Part F: Traffic Psychology and Behaviour, 103829; October 2026 issue. | [10.1016/j.trf.2026.103829](https://doi.org/10.1016/j.trf.2026.103829) | Systematic review | Journal abstract and visible Results and Conclusion paragraphs verified; supports definition heterogeneity and validation gaps, accuracy ranges cannot be pooled or ranked. |
| (Davin et al., 2026, Sleep Med Rev) | Davin A, et al. (2026). Sleepiness assessment tools for predicting fitness to drive: a systematic review and meta-analysis. | Sleep Medicine Reviews, 90, 102380; published online 2026-09-23, December 2026 issue. | [10.1016/j.smrv.2026.102380](https://doi.org/10.1016/j.smrv.2026.102380) | Systematic review and meta-analysis | Complete PubMed abstract and visible journal content verified; supports 61 studies, 1,441 people, and evidence certainty. The EEG-power slope and confidence-interval numbers in the abstract are inconsistent, so this article does not adopt that specific effect size pending full text. |
| (NHTSA, n.d., Drowsy Driving) | National Highway Traffic Safety Administration. Drowsy Driving: Avoid Falling Asleep Behind the Wheel. | US NHTSA road-safety guidance webpage. | [NHTSA official page](https://www.nhtsa.gov/risky-driving/drowsy-driving) | Official safety guidance | Tips to Drive Alert and Short-Term Interventions verified; verification date 2026-12-07; not brain-interface product certification or efficacy evidence. |
