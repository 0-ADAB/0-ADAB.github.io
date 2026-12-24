---
publish: true
type: method
title: Experimental Tasks and Annotation for Asynchronous Intention Detection
description: For the detection of self-initiated intention events in continuous neural signals, clarifying task objectives, reference events, proxy timestamps, uncertainty, continuous labels, and event-level validation protocols.
aliases:
- Asynchronous intention detection task design
- Asynchronous movement intention detection
- Asynchronous Movement Intention Detection and Event Annotation
review_status: needs_review
agent: GPT-6.2
---

# Experimental Tasks and Annotation for Asynchronous Intention Detection

> **In one sentence:** Experimental tasks and annotation for asynchronous intention detection establish a trainable and evaluable intention-detection problem from continuous neural recordings that do not provide the decoder with the onset of each target event, by means of pre-defined tasks, independent behavioral references, and explicit temporal tolerance rules (Lew et al., 2012, Front Neuroeng; Ofner et al., 2019, Sci Rep; Crell et al., 2025, Front Hum Neurosci).

## Quick Understanding

When participants decide for themselves when to reach, attempt to grasp, or issue a brain-controlled command, researchers usually cannot measure the moment at which subjective intention begins as directly as one measures a voltage. What can be recorded directly are EEG, EMG, movement trajectories, task cues, and user reports, among others. The experimental design must specify which of these events serves as the reference for training and evaluation. For example, a segment of EEG preceding the start of hand movement may be labeled as a movement-preparation-related sample, or a user report after the participant attempts an action may be used to establish a possible event interval.

There is an interpretive boundary between these labels and true intention. The EMG onset is an observed timestamp of peripheral muscle activity, not the precise moment of central intention; the appearance of a cue represents only the experimental instruction; and the absence of visible movement does not automatically imply that the participant had no intention. Asynchronous detection performance must be examined over complete continuous recordings, not only on segments cropped around the ground-truth onset (Lew et al., 2012, Front Neuroeng; Ofner et al., 2019, Sci Rep; Pereira et al., 2021, J Neural Eng).

## Method Objectives and Applicability

### 1. Defining the Detection Target: Occurrence, Category, and Control Semantics

Asynchronous detection primarily answers when a specified event occurs or when it can be predicted from neural signals. It differs from being forced to select an action category within a known time window. The experiment must distinguish the following objectives before data collection:

| Detection target | Reference object | Output |
| --- | --- | --- |
| Prediction of actual movement onset | Peripheral EMG or measurable movement onset | Predicted onset event and lead time |
| Attempt detection | Proxy timestamp or report interval for the participant's completed attempt task | Attempt event, category, and detection time |
| Motor imagery detection | Agreed imagery task and available reference | Imagery-related event or sustained state |
| BCI control intention detection | Behavior or confirmation by which the user wishes to issue a specified control command | Control trigger, category, and optional retraction |
| Action category recognition | Defined action task types | Action or intention category |

A single study may include both detection and classification, but the two have different denominators and errors. The study by Jochumsen and Niazi reported, separately, the recognition of movement-intention versus idle segments and the recognition of different functional action types, illustrating that binary detection and action-category decoding are different problems (Jochumsen & Niazi, 2020, J Neural Eng).

This node focuses on reference-event construction, annotation, temporal relationships, and evaluation for asynchronous tasks. Control authority, system-level organization of prolonged no-control states, stimulus layout, and specific neural decoding algorithms belong to other independent methods and are not repeated in full here.

### 2. Minimal Inputs and Outputs of the Experiment

- **Inputs:** continuous neural recordings; task instructions and their timestamps; synchronized behavioral signals or user reports that can be used to define reference events; session and full-trial identifiers.
- **Intermediates:** event tables, reference sources, annotation uncertainty, valid-data masks, training labels, and evaluation matching windows.
- **Outputs:** the detection time of each candidate intention, optional category, event-level counts of hits/misses/false detections, and detection latency relative to the specified reference timestamp.
- **Necessary prerequisites:** clearly defined semantics of the target event, a reference source independent of the neural model under evaluation, traceable annotation and clock relationships, and no information unavailable at inference time entering the model.

If there is insufficient basis to obtain the actual occurrence time of a self-initiated event, interval-level, task-block-level, or user-confirmation-level annotation may still be used; but then only conclusions consistent with the corresponding annotation precision are supported, and millisecond-level identification of intention onset cannot be claimed.

### 3. Strength of Evidence Across Tasks

| Task condition | Available reference | Main limitation |
| --- | --- | --- |
| Motor execution | EMG, trajectory, force, key press | Peripheral timestamp is not equal to the start of central preparation |
| Motor attempt with residual activity | Detectable EMG or minor movement, cue, report | Residual activity may be insufficient or unstable |
| Motor attempt with no visible movement at all | Task cue, user report, allowed interval | The actual attempt time may not be verifiable precisely |
| Motor imagery | Specified cue, report, sustained task interval | Should not be required to correspond one-to-one with actual EMG onset |
| Self-initiated control command | User goal, independent confirmation, device log | Device output itself is not an independent ground truth of intention |

The Ofner et al. study constructed reference events from task cues and delayed vocal reports in attempted hand movements without visible motion in participants with cervical spinal cord injury; Crell et al. instead constructed timestamps using motion capture in participants capable of executing movements. These two evidence conditions cannot be directly equated (Ofner et al., 2019, Sci Rep; Crell et al., 2025, Front Hum Neurosci).

## Basic Principles

### 1. Intention Events and the Measurable Timeline

Let $t_I$ be the moment of true subjective intention formation or action commitment, $t_C$ the moment the experimental cue appears, $t_E$ the EMG onset, $t_M$ the measurable movement onset, $t_R$ the user report time, $t_D$ the moment the decoder emits an event, and $t_A$ the moment the actuator actually responds. These symbols distinguish experimental variables; they do not imply that they can always be measured independently, nor that a fixed temporal order exists.

| Timestamp | Directly recorded or estimated | Interpretable event |
| --- | --- | --- |
| $t_C$ | Photodiode, audio synchronization, or program trigger log | External cue occurrence |
| $t_E$ | EMG signal annotated by specified threshold or manual rules | Activation of the designated muscle group |
| $t_M$ | Trajectory, velocity, force, or key-press change | Start of the specified observable action |
| $t_R$ | User vocalization, button press, available confirmation channel | Subjective report or confirmation |
| $t_D$ | Decoder event log | Model and gating produce an output |
| $t_A$ | Actuator sensing or interface actual-response log | Device action/feedback occurrence |
| $t_I$ | Independent precise ground truth generally unavailable directly | Latent event requiring an explicit operational definition |

Taking $t_M$ as reference, the lead time can be defined as $L_M=t_M-t_D$; a positive value indicates detection preceding the measurable action. The lead time $L_E=t_E-t_D$ referenced to $t_E$ is a different metric. Even if both are positive, this cannot establish that detection preceded the moment at which the participant became aware of the intention.

Lew et al. observed in a self-paced reaching experiment that EMG activity preceded the action onset defined by key release, so the same detection output has different lead times relative to different references. Ofner et al. found that participants' interpretation of the delayed-report instruction was inconsistent across two sessions, requiring the evaluation reference to be adjusted. These examples show that the source of a timestamp and its bias are part of the experimental definition (Lew et al., 2012, Front Neuroeng; Ofner et al., 2019, Sci Rep).

### 2. Neurophysiological Basis and Interpretive Boundaries

The movement-related cortical potential (MRCP) is associated with self-initiated movement preparation, execution, and post-movement processes. The readiness potential (RP) is typically a slow negative change observed in averages over multiple trials after aligning to the action timestamp. Movement-related rhythms can also exhibit event-related desynchronization/synchronization (ERD/ERS), which can serve as additional detection features (Lew et al., 2012, Front Neuroeng; Crell et al., 2025, Front Hum Neurosci).

For a reference time $t_i$, the aligned average signal is

$$
\bar x_c(\tau)=\frac1N\sum_{i=1}^{N}x_c(t_i+\tau).
$$

$c$ is the channel and $\tau$ is the time relative to the reference event. This average can highlight components with a stable temporal relationship to the reference event, but it cannot prove that every single trial has the same waveform, still less allow the moment at which the average negative change begins to be defined as the true onset of subjective intention in every instance.

Schurger et al. proposed a leaky stochastic accumulator model to explain how, in some spontaneous movements without explicit temporal cues, the average readiness potential aligned to action onset is affected by spontaneous fluctuations and threshold selection, and tested its predictions with additional EEG experiments. This is original research on the interpretation of the readiness potential; it does not imply that all movement-preparation activity lacks functional significance, nor does it deny the predictive utility of the MRCP (Schurger et al., 2012, PNAS).

Therefore, the engineering validity of intention detection should be separated from the neurophysiological interpretation of intention formation: a model can effectively predict a certain action-reference event, but this is insufficient to prove that it directly measures conscious decisions, volition, or behavioral necessity.

### 3. Label Error from Task Cue to Actual Event

In a cued task, let the delay of the actual action relative to the cue be

$$
D_i=t_{M,i}-t_{C,i}.
$$

If $t_C$ is adopted as the proxy timestamp for the action, the mean of $D_i$ reflects systematic bias and the standard deviation reflects event-alignment variability. Being able to measure this bias on an independent validation set with movements does not guarantee that attempted tasks in participants without movements have the same distribution.

Crell et al. reported in a rapid cued-training paradigm that motor execution occurred on average 95 ms after the cue (SD 151 ms). Even adding 95 ms uniformly to all cues corrects only the mean bias in that sample and cannot eliminate the roughly 151 ms of inter-individual and inter-trial variability; tasks without visible movement require additional evidence (Crell et al., 2025, Front Hum Neurosci, Fig. 3).

If the reference is $t_{\mathrm{ref}}=t_{\mathrm{event}}+\epsilon$, then the observed latency is

$$
t_D-t_{\mathrm{ref}}=(t_D-t_{\mathrm{event}})-\epsilon.
$$

Here $\epsilon$ is the annotation error. Thus the measured decoding latency contains both the true detection timing and the reference error. Reporting should preserve the measurement source, synchronization error, annotation strategy, and their uncertainty, rather than giving conclusions that exceed the reference precision.

### 4. Point Events, Sustained States, and Temporal Tolerance Intervals

A single action can give rise to several different annotation objects:

| Annotation type | Definition | Applicable task |
| --- | --- | --- |
| Point event | Reference onset $t_i$, with duration treated as zero | Onset detection, event alignment |
| Sustained interval | $[a_i,b_i)$, denoting a specified task or measurable behavioral state | Sustained imagery, sustained control, action execution |
| Uncertain-onset interval | $t_i\in[l_i,u_i]$ | Delayed reports, attempts with unclear boundaries |
| Training positive window | Supervised labels generated from a point or interval | Neural model training |
| Evaluation matching window | Time range within which a detection may be matched to a reference | Event-level scoring |

Training positive windows, reference events, and evaluation tolerance windows are distinct levels. For example, using neural features from the 500 ms before movement onset as training input does not mean that every moment within those 500 ms is identified as a verified time of intention occurrence; allowing a detection up to 1000 ms after movement onset to count as a hit does not mean the system achieves pre-movement prediction.

## Implementation Workflow and Key Parameters

### 1. Establishing Task Conditions and an Independent Behavioral Reference

It is recommended to first clarify the main hypothesis of the experiment and then select the task. The following schemes are summarized from studies of self-initiated actions, cue transfer, attempted actions, and eye-movement-only controls; they are experimental design recommendations, not a complete replication of any single paper.

| Condition | User behavior | Reference record | Question tested |
| --- | --- | --- | --- |
| Cued execution | Execute the action according to a specified cue | Cue, EMG, and kinematics | Calibrate signals and the cue–action time difference |
| Self-selected onset execution | Choose the action onset within an allowed window | EMG, kinematics, task-allowed boundaries | Continuous detection under self-initiated timing |
| Self-selected onset attempt | Attempt the specified action within an allowed window | Delayed report, measurable residual activity | Feasibility of detection when there is no obvious movement |
| No-movement or empty trial | Do not execute the target task under the same stimulus conditions | Explicit instruction and independent behavioral record | False detections caused by non-target stimuli and waiting |
| Non-target action | e.g., looking toward the target without reaching | Eye tracking, EMG, kinematics | Specificity and action/eye-movement confounds |
| Cancellation or suppression | Abort a planned action according to the experimental instruction | Cancellation instruction, behavior, and report | Distinguishing movement prediction from execution commitment |

Basis: Lew et al. had participants self-select movement onset after being given a target direction and noted that adding empty trials helps model non-movement periods; Pereira et al. compared self-initiated reaching with gaze shift versus gaze shift alone; Ofner et al. used action-attempt and rest tasks; Crell et al. compared cued training with self-paced testing (Lew et al., 2012, Front Neuroeng; Pereira et al., 2021, J Neural Eng; Ofner et al., 2019, Sci Rep; Crell et al., 2025, Front Hum Neurosci).

In action-cancellation experiments, events in which preparation occurred but execution ultimately did not should not automatically serve as negative samples of "never having had an intention". If the goal is to predict a future actual action, non-execution can constitute a negative under the task definition; if the goal is to identify a control intention that has already been generated, it may belong to a positive, cancelled, or uncertain state. This must be decided in advance according to the primary objective.

### 2. Designing Task Rhythm and Avoiding Predictable Timing

Record the length of the self-initiation-allowed window, the minimum interval, the maximum waiting time, rest rules, and task-direction cues. In constrained self-initiated tasks, participants may choose the action at an uncertain time, but are still subject to external goals and waiting requirements. This cannot be described directly as free movement without any cue.

The actual distribution of inter-action intervals should be examined, not only the program settings. Even when events have no explicit onset cue, fixed intervals, trial countdowns, or task deadlines can allow the model to infer actions from temporal structure. If the true neural information gain needs to be tested, a non-neural baseline using only the cue, elapsed time, and the previous event interval should be added and evaluated under different waiting-duration conditions.

Training-data acquisition efficiency and test ecological validity need to be handled separately. Cued training can reduce the difficulty of manual annotation, but the visual, auditory, or preparation activity induced by the cue may differ from the distribution of self-initiated tasks. Crell et al. explicitly separated rapid cued training from self-initiated execution testing; Ofner et al. also discussed the influence of cue-related potentials on training for self-initiated attempt classification (Crell et al., 2025, Front Hum Neurosci; Ofner et al., 2019, Sci Rep).

### 3. Synchronizing Continuous Neural and Behavioral Recordings

It is recommended to save on a common timeline:

- EEG, ECoG, or intracortical signals and the sampling clock.
- EMG, motion capture, inertial measurement units (IMU), force sensing, or key presses.
- Actual visual and auditory cue timestamps and software-issued timestamps.
- User reports, experimenter event markers, and trials that cannot be confirmed.
- Decoder input-window cutoff times, model outputs, event gating, command issuance, and actuator responses.

Auxiliary signals may be used for annotation or for inference; the two must be clearly distinguished. If EMG is used as a label and simultaneously fed into the decoder, the system constitutes detection using peripheral information, and its results cannot be interpreted directly as purely neural prediction of movement onset.

For independent device clocks, a fit can be obtained from repeated synchronization events:

$$
t_{\mathrm{EEG}}=a_mt_m+b_m .
$$

$a_m$ describes the relative clock rate and $b_m$ the time offset, with time in seconds. The fit residuals, the range of synchronization events, and whether drift or disconnection occurred must be saved. Aligning only once at the start of acquisition is insufficient to confirm that no clock drift occurred over a long recording.

The temporal precision of discrete sampling should also be made explicit. A sampling rate of $f_s$ Hz corresponds to a sampling interval of $1/f_s$ seconds; even if times are recorded to three decimal places, the timestamps of a low-sampling-rate signal cannot be interpreted as true 1 ms measurement precision. When the nearest sample is used, the quantization error for ideal uniform sampling is no more than half a sampling interval, but device latency, filtering, and detection-algorithm errors may be larger.

### 4. Reference-Onset Annotation: EMG, Kinematics, and Reports

#### 4.1 EMG Reference

Muscle-activation onset can be defined using the rectified envelope of surface electromyography (sEMG), a sliding root mean square (RMS), or manual review. Taking a causal RMS as an example:

$$
R[n]=\sqrt{\frac1M\sum_{j=0}^{M-1}e[n-j]^2}.
$$

$e[n]$ is the EMG processed with the specified bandwidth and $M$ is the number of samples in the window; if the input unit is μV, the RMS is also in μV. $\mu_B,\sigma_B$ can be estimated from a confirmed baseline, and a candidate threshold $\theta=\mu_B+k\sigma_B$ can then be defined.

If $q$ consecutive samples above threshold are required, it should be made explicit whether the annotation uses the first above-threshold sample or the sample at which the duration condition is confirmed complete. The former is a retrospective candidate onset, the latter an online-usable decision time, and the two differ by $(q-1)/f_s$ seconds. $k$, $q$, baseline duration, and filtering must be validated for the muscle group, device, and noise conditions; there are no fixed settings universally applicable across diseases and tasks.

This rule is one reproducible engineering example. Rodpongpun et al. in their original text manually inspected EMG start and end and generated training segments; Lew et al. also used EMG controls to check pre-movement detection and EMG contamination. The RMS threshold form above must not be passed off as the precise implementation of those papers (Rodpongpun et al., 2020, Comput Math Methods Med; Lew et al., 2012, Front Neuroeng).

When spasticity, tremor, postural maintenance activity, absent EMG, or sequential activation of multiple muscle groups is present, the earliest above-threshold channel may not correspond to the target action. The selected muscle, movement direction, threshold, rationale for reference selection, and manual modifications must be recorded. Trials without a reliable EMG onset should be retained as uncertain rather than filled with a speculative time.

#### 4.2 Kinematic or Force Reference

If a position vector $p(t)$ (m) is recorded, one discrete velocity estimate is

$$
v_n=\frac{\|p_n-p_{n-1}\|_2}{t_n-t_{n-1}} .
$$

Velocity is in m/s. An onset threshold can be chosen from resting noise, task movement amplitude, and sensor precision, combined with duration, displacement, or direction constraints. Force, angular velocity, and acceleration likewise require their own units, device noise, and thresholds. Thresholds from different reference sensors cannot be directly interchanged.

Crell et al. extracted movement onset with a motion-capture velocity threshold and, because the movements in that experiment contained two velocity peaks, selected the first of two consecutive threshold crossings as the movement onset. This rule depends on the kinematics of their specific task and should not be applied directly to walking, tremor, or complex multi-joint movements (Crell et al., 2025, Front Hum Neurosci, §2.3–2.4 and Fig. 2).

When the kinematic onset and the EMG onset disagree, the two values should not simply be averaged. They may correspond to different physiological events. It is recommended to retain both sets of original annotations, select the primary reference according to a pre-defined primary endpoint, and use $t_M-t_E$ as an auxiliary timing metric.

#### 4.3 Reports and Interval Annotation When There Is No Visible Movement

When the participant has no reliably recordable movement, user reports can provide an independent but imprecise reference. If the user is asked to report $d$ seconds after attempting the action, the report time $t_R$ can be used to construct a proxy estimate $\tilde t=t_R-d$. If the report delay can only be bounded within $[d_{\min},d_{\max}]$, the corresponding onset interval is

$$
t_{\mathrm{event}}\in[t_R-d_{\max},t_R-d_{\min}].
$$

$d_{\min},d_{\max}$ must come from the actual protocol or independent calibration; when they cannot be verified, leave them unknown and do not supply values yourself. A distinction must also be made between the timestamp of the user's vocalization and the timestamp of the experimenter's key press after hearing it; the latter two include additional reaction latency.

In a closed-loop attempted-grasping study with a participant with cervical spinal cord injury, Ofner et al. required a vocal report after each attempt and had the experimenter record the events; the implementation of the report delay differed between the two sessions, so the study used different true-positive window offsets. This example shows that reports are not precise intention ground truth and that reference rules need to be checked against actual implementation (Ofner et al., 2019, Sci Rep, Proof-of-Concept of an online classifier).

The act of reporting may itself cause movement, speech, or auditory activity. If the report occurs close to the target attempt, the model may learn report-related neural activity. Reports should be annotated separately and, depending on the experimental objective, isolated, masked, or provided with a report control; delayed reporting is only one design that reduces overlap and cannot guarantee complete elimination of contamination.

### 5. Multiple-Annotator Verification and Reference Uncertainty

For events that cannot be determined fully automatically, it is recommended to first establish event criteria and then have annotators who do not use the output of the decoder under evaluation perform the review. Event annotations should store the original candidate, manual acceptance or modification, the reason for modification, and the final version. For events that are difficult to judge, annotators should not be forced to give a precise point.

For corresponding events $t_i^{(1)},t_i^{(2)}$ given by two annotators, one can compute:

$$
d_i=t_i^{(1)}-t_i^{(2)},\qquad
MAE_{\mathrm{annot}}=\frac1N\sum_i |d_i|.
$$

The unit is seconds or ms. It is recommended to report the paired bias, median absolute difference, agreement rate within the tolerance window, and the number of events that could not be matched. If the width of the uncertain-onset interval is comparable to the target detection latency, the temporal precision of the conclusion should be reduced or interval-based evaluation should be used.

This part consists of quality-control recommendations assembled from the auditability requirements of manual EMG annotation and user-report tasks; it is not a current unified BCI annotator-agreement standard (Rodpongpun et al., 2020, Comput Math Methods Med; Ofner et al., 2019, Sci Rep).

### 6. Preserving the Distinction Between the Raw Event Table and Derived Labels

It is recommended to organize raw events using the event-file specification of the Brain Imaging Data Structure (BIDS). BIDS 1.11.2 `events.tsv` specifies `onset` and `duration` as the first two columns, with time in seconds and the first stored sample of the corresponding task data file as time zero; `trial_type` can be used for event categories, `n/a` can be used for unknown onsets, events may overlap in time, and other custom columns should be described in the data dictionary (BIDS, 1.11.2, Events).

The following is a **constructed annotation example**, used only to illustrate recording semantics; it is not data from any human experiment. `event_id`, `trial_id`, `reference_source`, and `confidence` in the example are custom fields, not required BIDS columns; real data should describe their meanings in `events.json`.

| onset (s) | duration (s) | trial\_type | event\_id | trial\_id | reference\_source | confidence |
| ---: | ---: | --- | --- | --- | --- | --- |
| 0.000 | 10.000 | baseline | e01 | t01 | protocol | instructed |
| 10.000 | 0.000 | target\_cue | e02 | t02 | hardware\_trigger | measured |
| 10.000 | 8.000 | self\_paced\_allowed | e03 | t02 | protocol | instructed |
| 13.420 | 0.000 | emg\_onset | e04 | t02 | emg\_review | measured\_proxy |
| 13.610 | 0.000 | movement\_onset | e05 | t02 | kinematics | measured\_proxy |
| 13.350 | 0.000 | decoder\_emit | e06 | t02 | decoder\_log | output\_only |
| 14.100 | 0.000 | movement\_offset | e07 | t02 | kinematics | measured\_proxy |
| 20.000 | 8.000 | attempt\_allowed | e08 | t03 | protocol | instructed |
| 25.400 | 0.000 | user\_report | e09 | t03 | report\_audio | subjective\_proxy |
| n/a | n/a | attempt\_onset | e10 | t03 | insufficient\_reference | unknown |

In the table the decoder outputs at 13.350 s, 70 ms before the EMG timestamp and 260 ms before the kinematic timestamp; neither is the true lead time relative to subjective intention. The actual attempt onset of the last entry is unknown, and the presence of a report does not justify recording 25.400 s directly as the moment of intention occurrence.

It is recommended to additionally save `onset_lower`, `onset_upper` (reference-onset interval), `annotator_id`, `annotation_version`, `clock_id`, `parent_event_id`, and the reason for modification; if a field is not applicable or unknown, retain an explicit missing value. The raw event table and training labels should be managed in separate files or versions so that changing the training time window does not overwrite behavioral evidence.

### 7. Generating Training Labels from Reference Events

Let the continuous neural signal generate, at decision time $t_j$, a history window

$$
X_j=X[t_j-W,t_j],
$$

where $W$ is the input history duration (s) and the model step size is $h$ seconds. The prediction time should be defined by the window cutoff or the actual availability time, avoiding treating the middle of the window as the real-time output moment.

Depending on the research objective, different training labels can be chosen:

| Objective | Example positive label | Limitation |
| --- | --- | --- |
| Point-event detection | $t_j$ close to $t_i+d$ | Sensitive to discrete-time alignment, few positives |
| Pre-movement prediction | $t_j\in[t_i-a,t_i-b]$, $a>b\ge0$ | Labels are pre-movement proxies, not true intention intervals |
| Action-state detection | $t_j$ within an annotated action-duration interval | May use post-movement neural and sensory feedback |
| Uncertain onset | Candidate times compatible with the reference interval | Precise frame-by-frame ground truth should not be forced |

$d$ is the target detection offset; positive values allow post-action decisions, negative values require anticipation. For discrete output steps, a point event can be mapped to the nearest legal decision step, or a pre-defined tolerance can be used. If multiple events map to the same step, a merge, exclusion, or multi-label strategy should be specified.

The following is a conservative example of pre-movement label generation:

$$
y_j=
\begin{cases}
1,&t_j\in\bigcup_i[t_i-a,t_i-b]\\
0,&t_j\in\mathcal N\\
?,&\text{其他}
\end{cases}.
$$

$\mathcal N$ is the set of non-target times that can clearly serve as negatives, and the question mark denotes unknown, transitional, or unqualified samples. In actual generation, positive and negative sets must be ensured not to conflict; unresolved overlaps should be retained as uncertain. If the window history contains a previous action, report, or feedback incompatible with the current label, this should also be handled according to a pre-defined rule.

This is an operationalized form assembled from studies of pre-movement segments, point-event annotation, and continuous classification. Rodpongpun et al. used fixed-length pre-movement segments, while Crell et al. used point positive labels with specific time offsets; different objectives cannot be directly mixed into the same training task (Rodpongpun et al., 2020, Comput Math Methods Med; Crell et al., 2025, Front Hum Neurosci).

### 8. Constructing Negative Samples and Exclusion Intervals

Negative samples should not be defined as all samples falling outside the positive time windows, unless the study explicitly accepts this proxy definition. At a minimum, a distinction should be made between known no-target tasks, unverified pre-movement intervals, post-execution periods, cancelled actions, non-target movements, assisted reports, and device anomalies.

Rodpongpun et al. used the 2 seconds before movement as MRCP segments and the 2 seconds after movement end as non-MRCP segments. The latter is that study's specific negative-sample definition and does not prove that post-movement signals equal true rest or absence of intention. The post-movement period may contain rhythm recovery, feedback, and residual movement information; therefore the study's segment-classification results and the full continuous idle false-activation rate need to be interpreted separately (Rodpongpun et al., 2020, Comput Math Methods Med, §2.3–2.4).

For continuous evaluation, one should first declare which intervals are valid, which are indeterminate, and which do not issue commands to the system. When difficult transition intervals are excluded from scoring, report the excluded duration and the impact on the conclusions; times that the model easily misclassifies must not simply be deleted to obtain a better score.

### 9. Preprocessing, Causality, and Label Leakage

For real-time detection, feature and signal preprocessing may only read inputs already available at the decision time. For example, a causal finite impulse response filter is

$$
z[n]=\sum_{k=0}^{L-1}h[k]x[n-k].
$$

where $h[k]$ are the filter coefficients and $L$ is the length. If a symmetric linear-phase causal FIR is used, its group delay is $(L-1)/(2f_s)$ seconds; the delay of other filters is not necessarily constant. Although bidirectional zero-phase filtering is suitable for some offline analyses, it uses future samples and cannot be taken directly as evidence that a real-time system has achieved the same pre-movement predictive performance.

The filter settings for physiology-alignment analysis and the model's online configuration should be recorded separately. For example, the full recording may be used to estimate the morphology of the average ERP or MRCP, but inputs used for predictive performance must comply with the declared temporal-availability conditions. For offline-generated movement timestamps, post hoc use of kinematics or manually reviewed labels is allowed; such post hoc information must not enter the neural features under evaluation.

### 10. Data Partitioning and Training

It is recommended to preserve the `participant/session/run/trial/event` hierarchy. Group first according to the research objective, then extract sliding windows. When only random window partitioning is performed, overlapping inputs or data near the same reference event may appear in both training and test, failing to demonstrate generalization to new events. If adjacent trials cause input windows to cross boundaries, appropriate guard regions or contiguous whole-segment grouping should be used to ensure that test inputs contain no raw samples from training time periods.

Fit standardization, spatial filtering, feature selection, and the model on the training set; use the validation set to tune the input window, target time offset, threshold, and eventization rules; keep an independent test set frozen. Crell et al. used cross-validation to select the input window and detection offset, but adjusted the threshold per participant on the self-paced test run to obtain a specified FP/min operating point. Their reported results are therefore appropriately interpreted as a performance operating point on that self-paced recording, not as a score obtained with a threshold fixed in advance on external independent data (Crell et al., 2025, Front Hum Neurosci, §2.4 and Results).

If transfer across days, across participants, or from motor execution to motor attempt needs to be validated, corresponding held-out sets should be set up separately rather than substituting one result for another.

### 11. Parameter-Recording Checklist

| Parameter | Unit/format | Basis to be specified |
| --- | --- | --- |
| Reference event and source | Event category, device/report | Distinction among action, EMG, cue, and intention proxy |
| Self-initiation-allowed window, event interval | s | Rhythm constraints and actual distribution |
| Annotation threshold, smoothing, and duration | Physical units, s | EMG/velocity noise and task conditions |
| Clock synchronization and latency residuals | ms | Cross-device alignment and measurement precision |
| Onset uncertainty | Interval, ms, category | Reference reliability and supportable conclusions |
| Training window length, step, offset | ms or s | Model history and target definition |
| Positive, negative, and unknown labels | Rules and version | Reproducible derived labels |
| Matching window and refractory period | s | Actual event-level evaluation rules |
| Excluded/unusable intervals | s, reason | Test exposure and selection bias |
| Data grouping and model version | Identifier | Train-test independence |

## Performance Evaluation and Quality Control

### 1. Window-Level Classification Is Not Event Detection

At the window level, sensitivity, specificity, precision, and the Matthews correlation coefficient (MCC) can be computed. Under the binary-count definition,

$$
MCC=
\frac{TP\,TN-FP\,FN}
{\sqrt{(TP+FP)(TP+FN)(TN+FP)(TN+FN)}}.
$$

When the denominator is zero, the software's return rule must be made explicit; the mathematical expression itself does not define this case. MCC can be used for imbalanced training or model selection, but window counts are not equivalent to true event hits. Crell et al. used sample-wise MCC during training and event-level TPR and FP/min in self-paced runs, providing a concrete illustration of this distinction (Crell et al., 2025, Front Hum Neurosci).

### 2. One-to-One Event Matching

Let the reference point be $r_i$ and the decoder output time be $d_j$, with an allowed lead $a\ge0$ seconds and an allowed lag $b\ge0$ seconds determined in advance. Define the candidate matching relation:

$$
-a\le d_j-r_i\le b.
$$

If necessary, category agreement is additionally required. Each reference event is matched to at most one output, and each output to at most one reference. If multiple reference windows overlap, a global matching or deterministic greedy rule must be specified. For example, one may first find the maximum number of matches among all legal edges and then minimize the total absolute time difference among tied solutions; alternatively, the first match in temporal order may be selected, but different rules may produce different results. The actual implementation should be published.

A constructed reproducible example: reference events at 10, 20, and 30 s; the allowed matching window is from 0.5 s before to 1.0 s after the reference; detection outputs at 9.7, 10.2, 18.0, 20.8, and 32.0 s. Using the first output within each reference event for matching:

| Reference event | Matched output | Relative latency | Judgment |
| ---: | ---: | ---: | --- |
| 10.0 s | 9.7 s | −0.3 s | Hit |
| 20.0 s | 20.8 s | +0.8 s | Hit |
| 30.0 s | none | n/a | Miss |

Of the remaining outputs, 10.2 s is a duplicate detection, and 18.0 s and 32.0 s are out-of-window outputs. If the protocol counts all unmatched outputs as false detections, then TP=2, FN=1, FP=3, event TPR=66.7%, and event precision=40%; if duplicate outputs are suppressed by gating, recalculation must be based on the actual output log and must not be arbitrarily deleted at the statistics stage.

This example serves only to illustrate the matching rule. Crell et al. used a −0.5 to +1.0 s matching window and a 1 s refractory period, providing a reference from an actual study; these parameters are not a field-wide standard (Crell et al., 2025, Front Hum Neurosci, Fig. 2).

### 3. Reporting Strict Pre-Movement Prediction Metrics

For studies whose main purpose is pre-movement prediction, even if post-action decisions are allowed for general detection, it is recommended to report the pre-emptive detection rate separately:

$$
TPR_{\mathrm{pre}}=
\frac{\#\{i:\text{匹配且 }d_i<r_i\}}
{N_{\mathrm{ref}}}.
$$

It differs from the proportion of early detections among hit trials only. Report the full latency distribution and the number of misses, avoiding the use of the average lead time of a few early hits in place of overall usability. If movement onset, EMG onset, or a report proxy is used as $r_i$, this must be indicated directly in the metric name or table header.

### 4. Temporal Tolerance Under an Uncertain Reference

If the onset is only known within an interval $[l_i,u_i]$, the possible range of the true latency corresponding to a detection output $d$ is

$$
[d-u_i,\ d-l_i].
$$

If this interval falls entirely within the allowed latency range $[-a,b]$, the temporal condition is satisfied for all possible reference times; if there is only partial overlap, one can only establish that some compatible reference time exists; if there is no overlap, the condition cannot be satisfied for that reference range. It is recommended to report strict hits, possible hits, non-matches, and indeterminates separately, rather than uniformly using the interval midpoint and pretending the reference is precise.

For example, if the reference onset may be between 12.0 and 12.4 s and the output is 12.1 s, the latency relative to the reference may be −0.3 to +0.1 s, making it impossible to determine whether it occurred before the action or attempt. Only when independent evidence further narrows the reference interval can a more precise conclusion be obtained.

### 5. False-Detection Rate and Exposure Time

The event-level true-positive rate and the unmatched-output frequency are, respectively,

$$
TPR=\frac{N_{\mathrm{matched}}}{N_{\mathrm{ref}}},
\qquad
FP/min=\frac{N_{\mathrm{unmatched}}}{T_{\mathrm{eval}}/60}.
$$

$T_{\mathrm{eval}}$ is in seconds and must be stated to be either all valid continuous periods, the periods after excluding positive tolerance windows, or only NC intervals. The above definition uses all unmatched events and the declared exposure and cannot be compared directly with the FP/min denominator of different studies. Repeated commands, wrong categories, periods of device unavailability, and reports that cannot be confirmed should all be recorded separately.

If a study evaluates the window detection rate as a function of time relative to the action, the TPR at a given time point is not the same quantity as the event hit rate in continuous operation. The times significantly above chance level and the peak TPR reported by Lew et al. belong to an event-aligned moment-by-moment analysis; Crell et al.'s continuous event matching uses a different convention (Lew et al., 2012, Front Neuroeng; Crell et al., 2025, Front Hum Neurosci).

### 6. Sources of Error and Independent Controls

| Control | Operation | Supported interpretation |
| --- | --- | --- |
| Cue-timing baseline | Use only the cue and elapsed time | Check whether experimental rhythm is exploited |
| EMG/kinematics-only prediction | Do not use neural features | Test the predictive power of peripheral references |
| Cued-to-self-paced transfer | Train and evaluate separately | Test distribution shift and cue effects |
| Eye-movement-only or non-target action | Retain similar external behavior | Test target-action specificity |
| Report-behavior control | Report alone without attempting the action | Test contamination by report-related activity |
| Causal versus non-causal preprocessing | Compare the same reference and task | Test apparent lead caused by future data |
| Annotation sensitivity analysis | Vary timestamps and matching windows within bounds set by independent evidence | Test the robustness of results to labeling assumptions |

The above are recommendations assembled from Lew et al.'s EMG comparison, Pereira et al.'s eye-movement-only control, and Ofner et al.'s report-timestamp issues; they do not imply that every study performed all of these controls (Lew et al., 2012, Front Neuroeng; Pereira et al., 2021, J Neural Eng; Ofner et al., 2019, Sci Rep).

For statistical inference, the participant and session levels should be preserved. When the number of windows far exceeds the number of reference events, the window count must not be used as the independent sample size for estimating cross-participant confidence intervals. It is recommended to report individual TPR, FP/min per session, valid exposure duration, and the number of reference events, and to determine the operating point on an independent validation set.

## Relationship to Brain–Computer Interfaces

In motor-assistance and neurorehabilitation BCIs, detection results can be used to relate the user's active attempt to external feedback in time. For example, an assisted action or feedback is triggered after the neural model detects movement preparation; but pre-movement detection performance itself cannot prove long-term neurorehabilitation efficacy. Niazi et al. validated MRCP detection in execution/imagery by healthy individuals and attempt tasks by stroke patients; Liu et al. studied continuous classification and asynchronous detection in a self-initiated ankle plantarflexion task in healthy individuals, providing methodological-level feasibility evidence for a motor-assistance closed loop (Niazi et al., 2011, J Neural Eng; Liu et al., 2018, IEEE TNSRE).

For other intention-detection tasks such as movement-free speech BCIs, motor-imagery brain switches, and visual selection, task cues, user intention, output events, and independent references must likewise be separated. Kinematic label construction cannot be applied directly to tasks in which real actions cannot be observed; report-, interval-, or confirmation-level evaluation should be used instead according to the available signals.

## Representative Studies and Reproducibility Information

### Lew et al. (2012): Separating Movement Preparation, EMG, and Movement Onset

- **Subjects:** 12 volunteers in total, including 2 stroke patients.
- **Task:** a self-timed center-out/in reaching task, with a direction cue given but participants instructed not to react immediately or to use a fixed waiting strategy; some tasks had a minimum-wait constraint.
- **Signals and methods:** 0.1–1 Hz slow cortical potentials; a 500 ms neural-amplitude window and linear discriminant analysis; EMG was also examined.
- **Results:** in the healthy participants of the first experiment, the time at which the detection rate significantly exceeded chance was on average 460±85 ms before the measurable movement onset, and EMG activation averaged 263±40 ms before the action. The mean maximum moment-by-moment TPR was 0.76±0.07, with the peak at 167±68 ms before the action.
- **Evidence boundary:** 460 ms is the time point significantly above chance used in the group analysis, not the average online lead time per action; the peak TPR and that lead time point correspond to different times. The non-movement-period analysis also cannot be converted directly into long-duration continuous-event FP/min.
- **[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]] location:** §2, §3.1, §3.3–3.4, Table 2, and Figs. 10, 14, 16.

(Lew et al., 2012, Front Neuroeng)

### Niazi et al. (2011): Execution, Imagery, and Attempt Tasks

The study used the initial negative phase of the MRCP in multichannel EEG and optimized spatial filtering for asynchronous movement detection. The abstract reported a TPR of 82.5±7.8% with latency −66.6±121 ms for motor execution in healthy individuals (15 people), a TPR of 64.5±5.33% for imagery in healthy individuals (10 people), and a TPR of 55.01±12.01% for attempts by stroke patients (5 people). These values come from the study's respective tasks, and the negative latency during execution cannot be generalized to no-movement attempts; full-text details sufficient to verify complete onset annotation and FP/min denominators for each group were not obtained, so they are not supplemented here (Niazi et al., 2011, J Neural Eng).

### Rodpongpun et al. (2020): Explicitly Reproducible EMG Segment Annotation

The study manually inspected EMG start and end after acquisition and used only trials in which the movement onset was at least 4 seconds after the end of the previous movement. According to the methods description, the 2 seconds before movement were extracted as MRCP and the 2 seconds after movement end as non-MRCP, yielding 1674 and 1544 segments. The paper compared frequency bands, spatial filters, and classifiers; it is cited here to illustrate segment-supervision construction, and its classification results are not equated with continuous-run performance. The authors provided a [data access point](http://www.cu-timeseries.com) and a way to contact the authors for the data in Data Availability; file availability and version were not independently downloaded and verified.

(Rodpongpun et al., 2020, Comput Math Methods Med, §2.3–2.4, Data Availability)

### Ofner et al. (2019): Attempt Tasks Without Hand Movement and Report Annotation

The study examined five classes of attempted arm/hand movements in 10 participants with cervical spinal cord injury, with a maximum mean offline category accuracy of 45% (chance level 20%); two closed-loop validations were also performed in one participant with complete hand paralysis, and the abstract reported 68.4% accuracy for two-class hand-opening versus palmar-grasp classification (chance level 50%).

In the closed-loop test, participants were presented with a movement or rest category and then made multiple self-initiated attempts within 60 seconds; vocal reports were used and the experimenter recorded the times. The protocol required reporting 2 seconds after each attempt, but in the first session, due to a comprehension deviation, the participant reported immediately after the attempt, and the study adjusted the true-positive evaluation window accordingly. This design shows that the absence of visible movement does not mean an independent task reference cannot be constructed, while also revealing the uncertainty of subjective report timestamps. The 68.4% is the reported two-class action-classification performance and cannot be interpreted directly as the event-detection sensitivity for all self-initiated attempts.

The study data can be found in the [NEMAR BNCI 2019-001 data entry](https://www.nemar.org/dataset/nm000149?v=v1.0.2); the catalog explicitly describes attempted movements and online proof of concept in 10 participants with cervical SCI, but the specific label files, export version, and mapping to the original paper were not downloaded and verified.

(Ofner et al., 2019, Sci Rep, Abstract, Proof-of-Concept of an online classifier; NEMAR, v1.0.2, nm000149)

### Pereira et al. (2021): Natural Goal-Directed Actions and Eye-Movement-Only Control

Participants without motor disorders self-initiated reach-and-grasp with gaze shifts, or shifted gaze only; after eye-movement artifact correction, the system used saccade onset-aligned EEG features and hierarchical classification. Action recognition was 54.1±14.4%, the eye-movement-only task was misclassified as upper-limb action 21.5±14.1% of the time, and a separate resting condition had 1.7±1.6 false activations/min. The study shows that the absence of an external action cue does not mean no other event timestamps are available; the eye-movement-only condition should also be evaluated separately from rest. The study discussed interpretive problems caused by the lack of a true intention reference when there is no action and by possible movement suppression (Pereira et al., 2021, J Neural Eng, Abstract, Discussion).

### Crell et al. (2025): Training Self-Initiated Movement Detection with Rapidly Cued Data

- **Subjects and task:** 10 participants; a rapid cued-training paradigm collected 300 cued movement trials in 18 minutes, and self-paced movement runs were additionally collected.
- **Annotation:** motion-capture velocity was used to determine movement onset; the cue and actual movement differed on average by +95±151 ms; the mean event interval was 3.9±1.4 s in self-paced runs and 3.3±0.6 s in cued runs.
- **Features:** low-pass at 3.5 Hz, downsampled to 10 Hz, using a history window and classified with shrinkage linear discriminant analysis (sLDA); the window length and detection offset relative to movement onset were selected during training.
- **Evaluation:** the event tolerance range was from 0.5 s before to 1 s after movement onset, with a 1 s refractory period. The threshold was adjusted per participant on self-paced runs to control the false-detection operating point; under a maximum of 1 FP/min the mean TPR was 31.8±29.8%, with an actual mean of 0.8±0.3 FP/min.
- **Limitations:** cued training and self-paced runs differed in some neural responses; the operating-point threshold was adjusted using self-paced run data, and no online feedback evaluation was performed. The training reference still relied on measurable movement onset, so this cannot be taken to establish that using cue labels in patients without movement would achieve the same result.
- **[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]:** §2.3–2.5, Figs. 2–4, Results, and Discussion; Data Availability states that raw data are available from the authors, but the data were not obtained or run in this node.

(Crell et al., 2025, Front Hum Neurosci)

### Liu et al. (2018) and Jochumsen and Niazi (2020): Task Extension and Evaluation Targets

Liu et al. studied continuous classification and asynchronous detection in a self-initiated ankle plantarflexion experiment with 10 healthy participants and reported detection rate, false detections, and latency relative to comparison methods. The abstract was verified, but complete absolute values and annotation parameters were not obtained, so they are not supplemented here.

Jochumsen and Niazi collected six functional lower-limb actions—sit-to-stand, walking, stepping up, lateral stepping, and stepping backward, among others—in 13 healthy participants, 50 times each, and the continuous EEG was then divided into movement-intention segments and rest segments for classification. The abstract reported approximately 80%–90% accuracy for movement-intention segment recognition and 54±3% for six-class action recognition. This result supports the feasibility of segment classification for extending task categories, but is not a false-activation rate for continuous asynchronous event detection.

(Liu et al., 2018, IEEE TNSRE; Jochumsen & Niazi, 2020, J Neural Eng)

## Applicability Limits and Failure Conditions

1. **Latent events cannot be observed directly.** Physiological preparation, subjective intention, attempt, EMG activation, and movement onset are not the same event.
2. **Cue contamination and temporal priors.** Cued training may learn stimulus and waiting-time regularities and fail in self-paced runs.
3. **Unstable proxy labels.** Different motor abilities, muscle groups, report channels, and task rhythms produce different reference errors.
4. **Post-movement information leakage.** Non-causal filtering, centered windows, and whole-segment preprocessing may let the model use actual movement or sensory feedback while appearing as offline pre-movement detection.
5. **Invalid negative-label semantics.** Not observing a movement or being outside a positive window does not automatically equal absence of intention; post-movement negative segments are not equivalent to true rest.
6. **Dependence on matching rules.** Wide matching windows, refractory periods, duplicate-event handling, and the exposure denominator can substantially alter metrics.
7. **Closed-loop label circularity.** Device feedback may alter subsequent behavior or reports, and the user's true intention cannot be confirmed solely from the model's trigger time.
8. **Insufficient individual and task transfer.** Healthy execution, patient attempts, motor imagery, and actual free operation must be validated separately.

The above limits are assembled from studies on movement-preparation interpretation, original asynchronous detection, attempt tasks, and rapid training (Schurger et al., 2012, PNAS; Lew et al., 2012, Front Neuroeng; Ofner et al., 2019, Sci Rep; Pereira et al., 2021, J Neural Eng; Crell et al., 2025, Front Hum Neurosci). This node has not obtained a unified cross-paradigm ground-truth standard for intention onset; reference windows, clinical operating points, and automatic-annotation thresholds need to retain their task conditions and should not serve as unconditional recommended parameters.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Lew et al., 2012, Front Neuroeng) | Eileen Lew, Ricardo Chavarriaga, Stefano Silvoni & José del R. Millán. Detection of self-paced reaching movement intention from EEG signals | Front Neuroeng 5:13 | [DOI](https://doi.org/10.3389/fneng.2012.00013) | Original research | §2–4, Table 2, and Figs. 10, 14, 16: self-paced reaching, EMG reference, moment-by-moment detection; not a continuous event-level lead time. |
| (Ofner et al., 2019, Sci Rep) | Patrick Ofner, Andreas Schwarz, Joana Pereira, Daniela Wyss, Renate Wildburger & Gernot R. Müller-Putz. Attempted Arm and Hand Movements can be Decoded from Low-Frequency EEG from Persons with Spinal Cord Injury | Sci Rep 9:7134 | [DOI](https://doi.org/10.1038/s41598-019-43594-9)；[full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6509331/) | Original human study | Abstract and closed-loop task method excerpt: SCI, vocal reports, delay differences; not all true-positive window details were obtained. |
| (Crell et al., 2025, Front Hum Neurosci) | Markus R. Crell, Kyriaki Kostoglou, Kathrin Sterk & Gernot R. Müller-Putz. A novel paradigm for fast training data generation in asynchronous movement-based BCIs | Front Hum Neurosci 19:1540155 | [DOI](https://doi.org/10.3389/fnhum.2025.1540155) | Original research | §2.3–2.5, Figs. 2–4, Results, and Discussion: timestamps, training labels, event matching, threshold operating point; not an online evaluation. |
| (Pereira et al., 2021, J Neural Eng) | Joana Pereira, Reinmar Kobler, Patrick Ofner, Andreas Schwarz & Gernot R. Müller-Putz. Online detection of movement during natural and self-initiated reach-and-grasp actions from EEG signals | J Neural Eng 18(4) | [DOI](https://doi.org/10.1088/1741-2552/ac0b52) | Original research | Abstract and Discussion: eye-movement-only and natural-action controls, false activations, reference limitations; population without motor disorders. |
| (Jochumsen & Niazi, 2020, J Neural Eng) | Mads Jochumsen & Imran Khan Niazi. Detection and classification of single-trial movement-related cortical potentials associated with functional lower limb movements | J Neural Eng 17:035009 | [DOI](https://doi.org/10.1088/1741-2552/ab9a99) | Original research | Abstract: six functional actions, segment detection, and category classification; not continuous event evaluation. |
| (Schurger et al., 2012, PNAS) | Aaron Schurger, Jacobo D. Sitt & Stanislas Dehaene. An accumulator model for spontaneous neural activity prior to self-initiated movement | Proc Natl Acad Sci USA 109:E2904–E2913 | [DOI](https://doi.org/10.1073/pnas.1210467109)；[full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3479453/) | Original model and human experiment | Abstract, model, and additional experiment: interpretive boundary of the readiness potential; not equivalent to a theory of all movement intention. |
| (Rodpongpun et al., 2020, Comput Math Methods Med) | Sura Rodpongpun, Thapanan Janyalikit & Chotirat Ann Ratanamahatana. Influential Factors of an Asynchronous BCI for Movement Intention Detection | Comput Math Methods Med 2020:8573754 | [DOI](https://doi.org/10.1155/2020/8573754)；[full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7125445/) | Original research | §2.3–2.4, Data Availability: manual EMG annotation, segment construction; not equivalent to event-level FP/min. |
| (Niazi et al., 2011, J Neural Eng) | Imran Khan Niazi et al. Detection of movement intention from single-trial movement-related cortical potentials | J Neural Eng 8:066009 | [DOI](https://doi.org/10.1088/1741-2560/8/6/066009) | Original human study | Abstract: execution, imagery, stroke attempts, and detection performance; complete label details not verified. |
| (Liu et al., 2018, IEEE TNSRE) | Dong Liu et al. EEG-Based Lower-Limb Movement Onset Decoding: Continuous Classification and Asynchronous Detection | IEEE Trans Neural Syst Rehabil Eng 26:1626–1635 | [DOI](https://doi.org/10.1109/TNSRE.2018.2855053) | Original research | Abstract: self-paced ankle plantarflexion, continuous classification, and asynchronous detection; healthy individuals, unverified values not supplemented. |
| (BIDS, 1.11.2, Events) | Brain Imaging Data Structure. Events | BIDS 1.11.2, verified on 2026-12-09 | [versioned documentation](https://bids-specification.readthedocs.io/en/v1.11.2/modality-agnostic-files/events.html) | Open-data specification | Event timing, duration, categories, and custom fields; does not prescribe scientific ground truth for neural intention annotation. |
| (NEMAR, v1.0.2, nm000149) | NEMAR. BNCI 2019-001 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] dataset for Spinal Cord Injury patients | nm000149 v1.0.2, verified on 2026-12-09 | [data entry](https://www.nemar.org/dataset/nm000149?v=v1.0.2) | Database record | Data object and task description; catalog-level verification, raw records not downloaded or reproduced. |
