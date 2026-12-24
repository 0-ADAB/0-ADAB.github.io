---
publish: true
type: method
title: "Motor Execution and Observation Paradigm"
description: "Establish distinguishable experimental conditions through actual voluntary movement and action observation, study movement-related neural representations, and support research on signal calibration, decoding validation, and feedback training for brain–computer interfaces."
aliases:
- "Motor execution and action observation paradigm"
- "Motor execution and action observation paradigms"
review_status: needs_review
agent: GPT-6.2
---

# Motor Execution and Observation Paradigm

> **One-sentence introduction:** The motor execution and observation paradigm sets up independent experimental conditions of actual voluntary movement and action observation to compare movement-related neural representations, providing a basis for signal assessment, task design, and feedback research in brain–computer interfaces. (Duann & Chiou, 2016, PLoS One; Xu et al., 2019, Front Hum Neurosci)

## Quick Understanding

Motor execution (ME) is a task in which participants actually perform a specified voluntary movement; action observation (AO; also called motor observation, MO) is a task in which participants observe an action presented by another person, a video, or another medium without being required to actually perform that action. The two can constitute independent conditions within the same experiment to compare neural activity related to action production and action perception; they can also be used separately in research on brain–computer interface (BCI) signal acquisition, feature evaluation, and rehabilitation feedback. (Duann & Chiou, 2016, PLoS One; Xu et al., 2019, Front Hum Neurosci)

## Method Objectives and Applicable Conditions

In this node, "execution and observation" refers to two separable task conditions, not a requirement to execute and observe the same action simultaneously. If a study asks observers to simultaneously perform motor imagery or imitation, the condition should be explicitly labeled a composite task and not classified as pure AO. If actual voluntary movement cannot be completed because of paralysis, the task must be handled according to the definition of motor attempt, residual function, and behavioral records.

### Inputs, Outputs, and Knowledge Boundaries

| Content | Motor execution (ME) | Action observation (AO/MO) |
| --- | --- | --- |
| Input task | Specified action, limb, temporal sequence, or movement goal | Actual person, video, or other action presentation and observation instruction |
| Behavior | Actively produce actual movement | Watch the action while keeping the target limb still (pure observation condition) |
| Event ground truth | Cue time, EMG onset, kinematic onset, or completion time | Video onset, actual action onset, and offset times |
| Neural measurement | Activity related to execution, preparation, and sensory feedback | Activity related to observation, visual attention, and action-related processing |
| Constructible outputs | Action class, onset detection, movement-related features | Observation state or its related neural features; if needed, further validate whether it can be used for control |

This table summarizes task definitions and experimental recording requirements based on representative studies. (Duann & Chiou, 2016, PLoS One; Hobson & Bishop, 2016, Cortex) Detectable neural changes in AO do not imply that the observer has issued a voluntary control command; decoding movement during ME also cannot exclude contributions from EMG and movement artifacts.

## Basic Principles

### Sensorimotor Rhythm Changes

Task-related oscillatory power changes can be observed in scalp electroencephalography (EEG). Event-related desynchronization (ERD) and event-related synchronization (ERS) describe changes in oscillatory activity relative to a reference state and differ from phase-locked event-related potentials (ERP). (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

ME, AO, and motor imagery (MI) may all be accompanied by power decreases in the central sensorimotor μ rhythm (approximately 8–13 Hz); the β band may also show task-related modulation. The actually usable frequency, spatial distribution, onset time, and duration vary with participant and task. Duann and Chiou performed joint independent component analysis on three left-hand tasks in the same group of healthy participants and found that ERD on the same movement-related component differed in depth and duration. (Duann & Chiou, 2016, PLoS One)

ME includes voluntary movement and the sensory input produced by that movement; AO does not have the same voluntary movement and its sensory consequences. Therefore, the occurrence of similar frequency-band changes in the two task types does not establish that their neural mechanisms or information content are fully equivalent.

### Distinguishing μ Suppression from Visual α

The central μ rhythm and the occipital visual α rhythm overlap in frequency range. A power decrease at 8–13 Hz alone cannot confirm that action-specific sensorimotor activity has been observed. Visual changes in action videos, the level of attention, and baseline settings can all affect α/μ power comparisons. (Hobson & Bishop, 2016, Cortex)

Hobson and Bishop compared videos of human hand actions with non-biological motion and found that, with different resting baselines, central μ suppression lacked clear specificity for biological action; using the static phase of the same trial's video as the baseline improved specificity, but some individuals still did not show the expected suppression. Therefore:

- Central and occipital spatial distributions and spectral responses should be examined jointly.
- Compared conditions must control visual stimulation, attention, and baseline differences.
- Scalp EEG μ suppression should not be treated directly as specific proof of mirror neuron system (MNS) activity.

This study does not negate all action observation-related activity; rather, it limits the interpretation of specific cellular systems inferred directly from scalp band power. (Hobson & Bishop, 2016, Cortex)

### Computation of Power Changes

Given uniform signal preprocessing and power estimation, the following normalization definition can be used:

$$
D(t,f)=100\frac{P(t,f)-P_{\mathrm{ref}}(f)}{P_{\mathrm{ref}}(f)}
$$

A logarithmic power ratio can also be used:

$$
L(t,f)=10\log_{10}\frac{P(t,f)}{P_{\mathrm{ref}}(f)}
$$

$P(t,f)$ is the task-window band power and $P_{\mathrm{ref}}(f)>0$ is the matched baseline power; the two must use the same unit; $D$ is a percentage and $L$ is in decibels (dB). Negative values in both formulas indicate a power decrease. The above is the computational convention chosen for this node; not all literature uses the same sign, baseline, or averaging order; normalizing single trials before averaging and normalizing after averaging power are not necessarily equivalent.

The time-frequency ERD reported by Duann and Chiou uses a decibel representation; the baseline comparisons of Hobson and Bishop show that baseline choice affects the interpretation of observation tasks. Therefore, cross-condition comparisons must report the reference window and make explicit whether the output is power, relative power, or a logarithmic ratio. (Duann & Chiou, 2016, PLoS One; Hobson & Bishop, 2016, Cortex)

## Implementation Workflow and Key Parameters

The following are design principles extracted from published methods; specific timing and acquisition configurations follow the experiment being reproduced.

### Task Condition Design

| Condition | Example instruction | Necessary records or controls |
| --- | --- | --- |
| ME | According to the cue, slowly clench the specified hand once | Movement verification by electromyography (EMG), accelerometry, or video; record speed and completion |
| AO | Watch the specified hand clench without actually performing or deliberately imitating it | Actual video event markers; monitor unintended movement and eye movements |
| MI (optional) | Without actual movement, imagine performing the same action yourself | Imagery type and compliance; monitor residual activity |
| Static visual control | View a still image while keeping gaze and limb stable | Matched stimulus material and viewing conditions |
| Non-biological dynamic control (selected according to study aim) | Watch dynamic stimuli not involving the target human action | Record matching of motion energy, luminance, attention demands, etc. |

The ME, AO, and MI task examples come from a within-subject experiment on left-hand clenching; the static and non-biological dynamic controls are based on research designs addressing μ/α confounding. (Xu et al., 2019, Front Hum Neurosci; Hobson & Bishop, 2016, Cortex) Non-biological stimuli do not automatically mean that visual features, attention, or difficulty are fully matched; the actual matching strategy should be reported.

### A Single Trial and Experimental Run

A typical cue-based structure is:

`基线/注视 → 条件提示 → 执行或观察 → 恢复/间隔 → 下一试次`

Task conditions can be presented in pseudo-random order within the same run to reduce confounding by fixed order; at the same time, record the event type, accurate action onset markers, missed trials, and quality flags for each condition. If the observation task contains a static pre-frame, video onset and action onset should be distinguished as two time points.

Taking the experiment of Xu et al. (2019) as a verifiable example:

| Parameter | Configuration in that study |
| --- | --- |
| Population | 13 healthy right-handed participants; 1 excluded for EEG quality issues; 12 analyzed |
| Task | Slow clenching of the non-dominant left hand, with three conditions: ME/MI/AO |
| Timing | 1 s fixation cross; 3 s task; 3–5 s rest (mean 4 s) |
| AO material | Third-person-view 3 s video of slow left-hand clenching |
| Runs | 4 runs, 15 trials each |
| Acquisition | 64-channel recording (including 2 EOG), hardware band-pass 0.1–250 Hz, sampling 1000 Hz, linked mastoid reference |
| Offline processing | Artifact subspace reconstruction (ASR), 1–50 Hz band-pass, downsampling to 250 Hz, average reference, independent component analysis (ICA) |

(Xu et al., 2019, Front Hum Neurosci; Materials and Methods, Figure 1)

The above parameters belong to that experiment; 1000 Hz, 3 s, or 1–50 Hz, etc., should not be treated directly as optimal settings for all ME/AO experiments. If studying slow potentials, continuous kinematic decoding, or different stimulus types, the acquisition and analysis ranges should be determined afresh.

### Recording, Preprocessing, and Features

1. Record EEG and event markers synchronously; ME studies add EMG and kinematics according to purpose, and AO studies add electrooculography (EOG), eye tracking, and task compliance monitoring according to purpose.
2. Check the actual stimulus timing and channel quality; mark blinks, facial and neck muscle activity, electrode movement, and the reasons for trial exclusion. If unintended movement occurs during AO, mark it according to pre-specified criteria.
3. For SMR analysis, perform time-frequency estimation based on the specified frequency band, reference window, and event window, retaining spatial distribution information for central and occipital regions.
4. Spatial methods such as independent component analysis (ICA) can be used to study common movement-related components. The basis for component selection must be reported; a component cannot be presumed free of artifact solely because it shows the expected ERD. If the goal is generalized decoding, ICA and feature selection should be determined before independent testing.
5. Train or compare the corresponding models, distinguishing three types of output: task-condition detection, movement-class identification, and single-trial feature significance. If connected to an external device, additionally evaluate closed-loop control and actual functional performance.

Duann and Chiou used ICA on the joint data of the three tasks to compare common components; this exploratory offline design is suitable for mechanistic comparison and is not equivalent to a validated online generalization classification pipeline. (Duann & Chiou, 2016, PLoS One; Xu et al., 2019, Front Hum Neurosci)

### Minimal Parameter Set for Reproduction

| Parameter | Information to record |
| --- | --- |
| Movement condition | Limb and side, posture, joint, speed, load, rhythm, actual motor capacity |
| Observation condition | Biological/non-biological stimulus, viewpoint, action and object, whether simultaneous imagery or imitation occurs, video frame rate, and action events |
| Baseline | Eyes open/closed, static video frame or fixation, reference window length and position |
| Controls | Match visual and attentional demands; detect eye movements, EMG, and actual movement |
| Acquisition and processing | Sampling rate, reference, channels, filtering, artifact control, power estimation, and spatial processing |
| Evaluation | Feature detection threshold, comparison conditions, unit of analysis, independent validation method, online control metrics (if applicable) |

This table is a recommendation for reproduction records, based on the condition dependence revealed by the studies in the next section; it does not imply that a unified parameter standard already exists.

## Performance Evaluation and Quality Control

### Distinguishing Levels of Evaluation

**Physiological effect evaluation:** ERD/ERS amplitude, time course, central and occipital spatial distributions, left–right hemisphere differences, and within- and between-participant variability can be compared. A significant within-group change cannot directly serve as proof of stable single-person decoding.

**Single-trial feature detection:** If the threshold and time window are pre-specified, the detection proportion can be expressed as:

$$
R_{\mathrm{det}}=\frac{n_{\mathrm{det}}}{n_{\mathrm{valid}}}
$$

$n_{\mathrm{det}}$ is the number of valid trials meeting the pre-defined suppression criterion, $n_{\mathrm{valid}}$ is the number of valid trials for that condition, and the proportion times 100 is the percentage. It is not a complete classification accuracy under conditions with negative examples. The study of Xu et al. used the power-suppression detection proportion as its outcome and did not set a NoGo condition; a false-alarm rate or online classification performance cannot be derived from this proportion. (Xu et al., 2019, Front Hum Neurosci)

**Decoding and online evaluation:** If the goal is to distinguish ME/AO/rest or movement classes, the class proportions and independent test design must be specified, and the confusion matrix, class recall, or balanced accuracy reported. Continuous control must additionally report idle false-trigger rate, latency, and number of effective control events. Parameter selection, normalization, and feature training should avoid using independent test data; a post hoc optimal time window for offline physiological analysis cannot directly serve as an online prospective result.

## Relationship to Brain–Computer Interfaces

- **Motor execution condition:** Can serve as a reference condition for action labels and physiological signal evaluation, used to study movement-related features. For people with severe motor impairment, ME data from healthy individuals should not be treated directly as an equivalent substitute for their neural signals. (Duann & Chiou, 2016, PLoS One; Foldes et al., 2017, J Neurophysiol)
- **Action observation condition:** Can be used to study sensorimotor activity and the visual presentation of actions in feedback training; if used as an independent control input, its specificity, false triggering, and user autonomy require additional validation. ERD during an observation task alone does not prove rehabilitation efficacy. (Hobson & Bishop, 2016, Cortex; Xu et al., 2019, Front Hum Neurosci)

## Representative Studies and Reproducibility Information

### Within-Subject Comparison of Movement-Related ERD

Duann and Chiou (2016) included 13 healthy right-handed participants; each run contained 5 trials of each of the three movement conditions, 15 trials in total; ICA was used to identify EEG components commonly related to the three tasks. For the non-dominant left-hand clenching task, α-band ERD during ME was more sustained and easily detected, the mean response during MO was earlier but suppression was shorter, and MI and MO showed only partial ERD similar to ME. The study described MO suppression in the selected component as approximately 300 ms with an amplitude of approximately 2.5 dB; this value is a result of that specific experiment and cannot be regarded as a general physiological constant for AO. (Duann & Chiou, 2016, PLoS One; Results, Discussion)

### Single-Trial Detection and Individualized Windows

Xu et al. (2019) used ICA to separate a common μ component and detected power suppression with a sliding window. Among the 12 healthy participants analyzed, after selecting a 150 ms window, the mean detection proportions for individualized time windows were reported:

| Condition | Detection proportion of μ suppression in individualized time windows |
| --- | ---: |
| ME | 90.00% |
| MI | 74.14% |
| MO | 67.89% |

(Xu et al., 2019, Front Hum Neurosci; Abstract, Results, Discussion)

These results support the value of studying individualized detection time windows, but they are detection proportions under that dataset and analysis setting and did not validate online control performance on unseen independent data. The 2019 study and the 2016 study share partially overlapping authors and similar experimental setups; this node does not count them as fully independent replication and did not confirm whether the samples overlapped.

### Tests of Action Observation Specificity

Hobson and Bishop (2016) compared observation of hand actions, actions with and without objects, and kaleidoscope dynamic videos, and added self-movement as a positive control. Each observation video had 40 repetitions; each clip consisted of a 4 s static phase, a 2 s movement phase, and a 2 s final-frame static phase. The study compared three baseline methods and found that a within-trial static baseline favored discrimination of movement-related central suppression; even so, some participants did not show the expected μ suppression. This work limits the interpretation that "any central 8–13 Hz power decrease is mirror neuron activity". (Hobson & Bishop, 2016, Cortex; Methods, Results 3.7–3.8)

### Open Data and Reproducibility Entry Points

- **Public ME data:** [PhysioNet EEG Motor Movement/Imagery Dataset v1.0.0](https://doi.org/10.13026/C28G6P) contains 64-channel EEG (160 Hz) from 109 volunteers, including actual and imagined unilateral fist and bilateral fist/foot movements; 14 runs include eyes-open and eyes-closed baselines. The action meanings of event codes T0, T1, and T2 are interpreted according to the run type. The dataset does not include AO as an independent task and cannot be used to directly validate pure observation effects. (Schalk, 2009, PhysioNet)
- **AO reproducibility resources:** In Section 5.1 of their paper, Hobson and Bishop provide their [OSF project](https://osf.io/yajkz/), including analysis scripts, stimulus materials, and entry points to the raw EEG. This node verified the paper's resource statement but did not download or re-run all data. (Hobson & Bishop, 2016, Cortex)

## Application Limitations and Failure Conditions

- **Execution artifacts:** Actual movement may be accompanied by EMG, electrode movement, and eye movements. High accuracy in movement classification alone is insufficient to prove that the model relies entirely on neural activity.
- **Observation confounds:** Without static and visual dynamic controls, effects of attention/visual α cannot be excluded; observer imitation or implicit MI may also alter the meaning of the task. (Hobson & Bishop, 2016, Cortex)
- **Task non-equivalence:** ME includes actual movement and sensory feedback, whereas AO has only observation-related sensory input. Similar ERD does not prove the same motor command or full neural mechanism. (Duann & Chiou, 2016, PLoS One)
- **Individual differences and clinical transfer:** Characteristic frequencies and time windows may need individualization; results from healthy people, results from people with disease, and recordings from different brain regions cannot directly substitute for one another. (Xu et al., 2019, Front Hum Neurosci; Foldes et al., 2017, J Neurophysiol)
- **Validation design:** Multiple overlapping windows, repeated segments of the same video, and feature selection using the full dataset can cause test information leakage. Appropriate grouping by trial, run, or stimulus material is recommended, and the method for determining parameters should be reported.

The existing citations support the use of the two task types for studying related neural activity, but are insufficient to provide a universal optimal viewing perspective, duration, frequency band, or clinical rehabilitation prescription.

## Related Nodes

Related topics (existing knowledge-base file names and wikilinks to be verified): motor attempt paradigm, motor imagery paradigm, event-related desynchronization, sensorimotor rhythm, visual α rhythm, independent component analysis.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | G. Pfurtscheller; F. H. Lopes da Silva. 1999. Event-related EEG/MEG synchronization and desynchronization: basic principles | Clinical Neurophysiology, 110(11), 1842–1857 | [DOI](https://doi.org/10.1016/S1388-2457\(99\)00141-8) | Review; abstract verified | Distinguishing oscillatory power changes from ERP |
| (Duann & Chiou, 2016, PLoS One) | J.-R. Duann; J.-C. Chiou. 2016. A Comparison of Independent Event-Related Desynchronization Responses in Motor-Related Brain Areas to Movement Execution, Movement Imagery, and Movement Observation | PLOS ONE, 11(9), e0162546 | [DOI](https://doi.org/10.1371/journal.pone.0162546) | Original study; full text verified | Methods, Results, Discussion; three conditions, common ICA component, ERD features |
| (Xu et al., 2019, Front Hum Neurosci) | K. Xu; Y.-Y. Huang; J.-R. Duann. 2019. The Sensitivity of Single-Trial Mu-Suppression Detection for [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] Performance as Compared to [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Execution\|Motor Execution]] and Motor Observation Performance | Frontiers in Human Neuroscience, 13, 302 | [DOI](https://doi.org/10.3389/fnhum.2019.00302) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6728805/) | Original study; full text verified | Figure 1, Materials and Methods, Results; detection proportion is not online accuracy |
| (Hobson & Bishop, 2016, Cortex) | H. M. Hobson; D. V. M. Bishop. 2016. Mu suppression – A good measure of the human mirror neuron system? | Cortex, 82, 290–310 | [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4981432/) | Original study/registered report; full text verified | Baseline and non-biological dynamic controls; Table 6, Results 3.7–3.8, Discussion and Section 5.1 |
| (Foldes et al., 2017, J Neurophysiol) | S. T. Foldes; D. J. Weber; J. L. Collinger. 2017. Altered modulation of sensorimotor rhythms with chronic paralysis | Journal of Neurophysiology, 118(4), 2412–2420 | [DOI](https://doi.org/10.1152/jn.00878.2016) | Original study; relevant full-text passages verified | Effects of spinal cord injury and residual function; not an AO study |
| (Schalk, 2009, PhysioNet) | G. Schalk. 2009. EEG Motor Movement/Imagery Dataset | PhysioNet, v1.0.0 | [DOI](https://doi.org/10.13026/C28G6P) | Official dataset documentation; description page verified | ME and MI data, sampling and event rules; no pure AO condition |
