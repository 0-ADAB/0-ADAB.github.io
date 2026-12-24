---
publish: true
type: method
title: Passive Cognitive State Monitoring Paradigm
description: Without requiring users to actively issue brain-control commands, neural recordings are used to estimate task-related cognitive states, covering operational definitions, state elicitation, reference labels, confound control, and online monitoring evaluation.
aliases:
- Passive cognitive state monitoring
- Passive brain-computer interface paradigm
- pBCI cognitive state monitoring
- Cognitive monitoring paradigm
review_status: needs_review
agent: GPT-6.2
---

# Passive Cognitive State Monitoring Paradigm

> **One-sentence introduction:** The passive cognitive state monitoring paradigm collects neural activity while the user performs a primary task or is in a natural state, and estimates cognitive load, attention, and other task-related states to inform assessment or adaptive human-computer interaction, without requiring the user to actively generate specific brain activity in order to send commands to the interface (Zander & Kothe, 2011, J Neural Eng).

## Quick understanding

While reading, using a driving simulator, or operating a complex interface, users may experience increased load, attentional drift, or reduced vigilance. Researchers can simultaneously record electroencephalography (EEG), task events, behavioral performance, and subjective reports, and investigate whether the neural activity contains information that is related to these states and usable for prediction. Unlike motor-imagery cursor control, the user's primary task here is not to modulate brain signals in order to issue commands.

However, cognitive states do not have a directly measurable ground truth the way target coordinates on a screen do. High task difficulty, slower responses, and high subjective load are, respectively, an experimental manipulation, a behavioral outcome, and a subjective experience; they may be correlated but are not equivalent. A credible monitoring study must first state which label the model is actually predicting, and then demonstrate that the result is not merely the identification of the task interface, actions, temporal order, or other confounding information (Brouwer et al., 2012, J Neural Eng; Hogervorst et al., 2014, Front Neurosci; Hinss et al., 2023, Sci Data).

## Method objectives and applicable conditions

### 1. "Passive" refers to the mode of interaction, not to the absence of user activity

The main feature of a passive brain-computer interface (pBCI) is that it uses brain activity that is not intended as an explicit brain-control command to provide interaction information. Users may still actively perform cognitive tasks, move, press keys, observe stimuli, or report their experience. Passive does not mean that no external stimuli are needed, that no experimental task is required, that there is no control state, that the eyes are closed at rest, that there is no perception, or that informed consent is unnecessary (Zander & Kothe, 2011, J Neural Eng).

| Adjacent approach | Primary information semantics | Boundary with this node |
| --- | --- | --- |
| Active BCI | The user actively generates neural patterns to issue commands | The primary goal is control intention, not natural cognitive state |
| Reactive BCI | The user selects or attends to stimuli to produce an identifiable response | The presence or absence of external stimuli is not the sole criterion for passive BCI |
| Passive cognitive monitoring | Cognitive state is estimated from neural activity during a primary task | The monitored signal does not require the user to actively generate it as a command |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] | Neural variables are fed back to the user to train self-regulation | The primary target of intervention is the regulation of neural variables |
| Neuroadaptive interface | State estimates are used to change system behavior | Involves decision-making and closed-loop intervention beyond monitoring |
| Non-neural behavioral monitoring | Responses, eye movements, operation logs, etc. are used to predict state | Can serve as a baseline or multimodal input, but should not by itself be called a brain-computer interface |

For example, an experiment can use external deviation events to elicit error-related brain responses and use the classification output to automatically adjust a cursor, without the user having to actively generate a neural command. The implicit cursor study by Zander et al. is exactly such a neuroadaptive application (Zander et al., 2016, PNAS).

### 2. Operational definitions of the monitored targets

| Cognitive target | Operational experimental definition | Typical reference | Should not be directly equated with |
| --- | --- | --- | --- |
| Mental workload | The cognitive burden, effort, and related dimensions experienced under specified task demands | Difficulty manipulation, subjective scales, behavioral performance | Task difficulty itself, a single EEG band |
| Sustained attention / Vigilance | Maintaining responsiveness to relevant events over a period of time | Reaction time, omissions, accuracy, repeated measurements | General intelligence, all attentional abilities |
| Mind-wandering | Thinking that deviates from the primary task within a specified task context | Experience-sampling reports, behavioral and neural correlates | All internal thought, a single operational error |
| Conflict / error monitoring | Processing of actual responses, external operations, or expectation violations | Task conflict, error events, subjective acceptability | All user intentions, emotional valence |
| Drowsiness and fatigue-related states | States defined by independent tasks, time, physiology, or subjective scales | Long-duration tasks, response changes, independent reports, etc. | Merely elapsed task time, merely slow responses |

The distinctions in the table combine cognitive load experiments, driving sustained-attention data, mind-wandering reports, and implicit evaluation research. Different targets may coexist or influence one another, and all states cannot be compressed into an unvalidated single "focus level." Sustained attention and fatigue are also not entirely identical constructs; if a model actually predicts reaction time or a drowsiness grouping, the corresponding name should be used (Hogervorst et al., 2014, Front Neurosci; Cao et al., 2019, Sci Data; Compton et al., 2024, Cogn Affect Behav Neurosci; Zander et al., 2016, PNAS).

### 3. Inputs, outputs, and preconditions

- **Inputs:** continuous neural recordings, task state, and stimulus timing; optionally eye movements, peripheral physiology, behavioral logs, and subjective reports.
- **Supervision / reference:** explicit task-condition labels, independent reports, behavioral measures, or a predefined combination thereof.
- **Outputs:** condition classification, continuous state scores, event-related estimates, and the corresponding uncertainty; where necessary, these feed into an adaptive control policy.
- **Preconditions:** the target construct and its time scale are explicit, the training reference is traceable, the acquisition and evaluation conditions are sufficiently independent, and the signal source matches the application target.
- **Boundaries:** a single model score cannot directly serve as a clinical diagnosis, a comprehensive measure of cognitive ability, or a judgment about the content of a person's thoughts.

## Basic principles

### 1. Separation of latent states and observables

Let $z_t$ denote the latent cognitive state under the study's definition, $d_t$ the task demands, $c_t$ contextual and individual factors, $x_t$ neural features, $b_t$ behavioral measures, and $s_t$ subjective reports. The research question can be expressed by the following conditional relationships:

$$
x_t\sim p(x\mid z_t,d_t,c_t),\qquad
b_t\sim p(b\mid z_t,d_t,c_t),
$$

$$
s_t\sim p(s\mid z_{[t-W,t]},c_t).
$$

$W$ is the time range covered by the report. This is a formal organization of the latent-state measurement problem, not a complete generative model validated by any single paper. Because task demands, fatigue, visual input, and body movement can simultaneously influence neural signals and behavior, predicting some label from $x_t$ does not automatically prove that the model uniquely identified $z_t$.

For example, if the training labels are 0-back and 2-back, then the model output is in principle a prediction of these two defined conditions. Only with additional evidence that the task-load change is independently validated subjectively and behaviorally, and that the model remains valid under different task designs, can it be more defensibly interpreted as a task-related load estimate. Hogervorst et al. specifically controlled visual input and body movement and compared different physiological measures, showing that confound control is part of construct interpretation (Hogervorst et al., 2014, Front Neurosci).

### 2. EEG spectral features

In load-monitoring studies, the power of bands such as θ and α and the associated spatial distributions are often used; the specific direction and magnitude vary with task, brain region, individual, preprocessing, and reference state. Brouwer et al. compared spectral features, ERP features, and their combination; the results of Hogervorst et al. also show that the discriminative ability of different electrodes and features is not consistent (Brouwer et al., 2012, J Neural Eng; Hogervorst et al., 2014, Front Neurosci).

For a discrete signal $x[n]$ in μV with sampling rate $f_s$ Hz and a windowed segment of length $N$, one two-sided power spectral density estimate is

$$
\widehat S_{xx}(f_k)=
\frac{\left|\sum_{n=0}^{N-1}w[n]x[n]e^{-2\pi i kn/N}\right|^2}
{f_s\sum_{n=0}^{N-1}w[n]^2}.
$$

$w[n]$ is the window function and $f_k=kf_s/N$. For real signals a one-sided spectrum can be constructed by multiplying the positive-frequency terms other than DC and Nyquist by 2. Spectral averaging over multiple overlapping segments reduces the estimation variance; the window length, overlap, window function, and spectral normalization must be reported.

The power in a specified band $B$ is

$$
P_B=\sum_{f_k\in B}\widehat S_{xx}(f_k)\Delta f,
\qquad \Delta f=f_s/N.
$$

When a one-sided spectrum is used, a consistent set of frequencies must be applied. The power spectral density is in μV²/Hz, and the band-integrated power is in μV². Absolute power, relative power, or log power may be used:

$$
P_{\mathrm{rel},B}=\frac{P_B}{P_{\mathrm{total}}},
\qquad
L_B=10\log_{10}(P_B/P_{\mathrm{ref}}).
$$

Relative power depends on the bands included in the denominator; changes in other bands also alter relative power. Log power requires an explicit reference value, and zero values and invalid samples must be handled separately. The above formulas are mathematical definition examples of spectral features, not a replication of all feature computations in the cited papers.

In common configurations, the θ, α, and β bands may correspond to approximately 4–8, 8–13, and 13–30 Hz, respectively, but the boundaries differ across studies; a fixed band definition cannot replace verification of the specific paper or the individual peak frequency. Frontal θ, posterior α, or the θ/α ratio should not be interpreted as a direct measurement corresponding one-to-one with a particular cognitive state.

### 3. Event-related potentials and event-locked monitoring

Event-related potentials (ERPs) extract short-latency EEG features with reference to the time markers of external stimuli, responses, or feedback. For example, after a letter appears in an n-back task, components such as P3 may change with task requirements and goal-related processing; external device actions that deviate from user expectations may also elicit classifiable responses (Brouwer et al., 2012, J Neural Eng; Zander et al., 2016, PNAS).

Let the $i$-th event time be $t_i$, the baseline interval be $B$, and the baseline-corrected event segment for channel $c$ be

$$
E_{ic}(\tau)=x_c(t_i+\tau)-
\frac1{|B|}\sum_{b\in B}x_c(t_i+b).
$$

Mean amplitude, latency, or spatiotemporal features can be computed. ERP averages can reveal differences between groups or conditions, but this does not mean that every individual event can be reliably classified. Features used for online monitoring can only be computed once the post-stimulus window has been fully acquired; for example, with a feature using 500 ms after the stimulus, one cannot claim at 100 ms after the stimulus that a decision has already been made using all features.

In real tasks, if the event occurrence rate depends on the load condition, the number of ERP occurrences may itself carry task information. Therefore, the discriminative ability when events occur, the method of state estimation between events, and the monitoring coverage of the entire run must be reported separately.

### 4. Other physiological measures and confounders

Hogervorst et al. simultaneously recorded EEG, ECG, respiration, skin conductance, and pupil/blink measures, and evaluated load estimation in an n-back task that controlled visual input and movement; combining other modalities was not significantly better than the best single modality. This study supports the idea that multisource information may be useful but does not guarantee a gain, and it also cautions that different physiological variables may reflect different processes (Hogervorst et al., 2014, Front Neurosci).

| Information source | Actual observation or proxy | Main interpretive risk |
| --- | --- | --- |
| EEG | Scalp potentials, spectra, event-related components | EMG, eye movements, referencing scheme, task-related sensory input |
| Pupil / eye movements | Pupil size, fixation, blinks, and eye closure | Illumination, visual task, calibration, and missing data |
| ECG / heart rate variability | Inter-beat intervals and their variability | Respiration, posture, movement, medication, and time window |
| Skin conductance | Skin-conductance-related changes | [[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal\|Arousal]], emotion, temperature, movement |
| Behavior | Reaction time, operational errors, trajectory performance | Task difficulty, strategy, motor ability, and practice |

If the research goal is purely brain-signal monitoring, it should be clearly indicated which auxiliary signals are used for labeling or artifact rejection and which enter the inference. When actual deployment permits multimodal input, the joint effect can be evaluated, but all predictive information cannot be interpreted as coming from neural activity.

### 5. Continuous state estimation and time scales

In continuous monitoring, features can be extracted every $h$ seconds from the past $W$ seconds, and the model outputs

$$
q_t(k)=P_\theta(Y_t=k\mid X_{[t-W,t]},C_t).
$$

Here $Y_t$ is an explicitly operationalized label rather than a directly measurable latent state; $C_t$ denotes the contextual information the model is allowed to use. If continuous-scale regression is used, $\widehat y_t=f_\theta(X_{[t-W,t]})$ can be used to estimate a reference scale or behavioral index.

Adjacent windows may overlap heavily, and the model output may also be smoothed:

$$
\widetilde q_t=\alpha q_t+(1-\alpha)\widetilde q_{t-h}.
$$

Smoothing reduces short-term fluctuations but delays state changes. The sampling rate, feature history window, model output interval, smoothing time constant, and the temporal resolution of the reported reference must not be conflated. Even if a state is output every second, if the training labels come from two-minute task blocks or a single retrospective scale, one cannot claim on that basis that the true state changes have been verified second by second.

For discrete latent states, temporal filtering with a persistence assumption may be used, e.g., predicting the probability $\pi_t(k)=\sum_jP_{jk}\widetilde\pi_{t-h}(j)$ and then updating with the available observation likelihood. This form requires a clear semantics of the observation model and the transition matrix; the discriminative posterior must not be treated directly as an observation likelihood and thereby double-count the prior. This is an engineering extension of temporal estimation, and it is not claimed that all the representative studies above adopted this structure.

## Implementation workflow and key parameters

### 1. Predetermine the monitoring target and the verifiable claims

It is advisable to first write out the main hypothesis corresponding to the study labels, for example:

- Can two experimental load conditions within the same task be distinguished?
- Can subjective load or response changes at different times within the same condition be predicted?
- Can the model transfer to an unseen task, unseen participants, or a new session?
- Can online monitoring, after triggering an intervention, improve task performance or reduce errors?

The four questions differ in their validation data and in the required independence. They should not be merged before the study into a vague "cognitive state accuracy."

### 2. Task elicitation paradigms

#### n-back working memory load

Letters or other stimuli are presented continuously, and participants judge whether the current stimulus is identical to the $n$-th item before it. Conditions such as 0-back, 1-back, and 2-back can be designed; 0-back usually uses matching to a prespecified target, and the exact instructions must be stated. Changing $n$ manipulates working-memory-related demands, but stimulus probability, presentation rate, response mapping, difficulty adaptation, and learning state must be recorded at the same time.

Brouwer et al. and Hogervorst et al. used n-back to compare different load conditions; the latter controlled visual input and body movement to reduce confounding (Brouwer et al., 2012, J Neural Eng; Hogervorst et al., 2014, Front Neurosci).

It is advisable to match the stimulus appearance, target proportion, required number of key presses, and block duration across conditions. The task difficulty manipulation should be checked independently, for example by comparing subjective effort, error rate, and reaction time; if high difficulty leads to extensive guessing or giving up, the neural differences may not correspond to higher load under sustained engagement.

#### Multi-Attribute Task Battery (MATB)

Different demands are generated through parallel subtasks such as monitoring, tracking, resource management, or communication. The specific subtasks and difficulty parameters must be recorded according to the implementation used. Compared with a single n-back, such tasks can produce load conditions closer to complex human-machine operation, but they may also be accompanied by changes in visual input, key presses, continuous movement, and feedback frequency. The COG-BCI database of Hinss et al. contains MATB and n-back and can be used to distinguish within-task and cross-task evaluation (Hinss et al., 2023, Sci Data).

If the event rates of multiple subtasks are varied, the difficulty parameters of each subtask, the actual number of stimuli, and the responses and completion should be saved, and a baseline predicting from task logs alone should be established; if simple statistics of task event rates alone can fully identify the experimental condition, it must be further examined whether the neural model provides individual state information beyond condition identification.

#### Psychomotor vigilance task (PVT)

Participants wait for stimuli at varying intervals and make a prescribed response as quickly as possible. Each reaction time, premature response, omission, or protocol-defined lapse can be recorded. The specific stimulus intervals, task duration, and lapse threshold must be taken from the protocol used; a fixed reaction-time cutoff cannot be treated as the universal ground truth of vigilance for all cognitive monitoring tasks.

COG-BCI includes PVT, which can be studied together with working memory, multitasking, and conflict tasks to examine different cognitive constructs; this article did not obtain sufficient evidence to specify PVT diagnostic thresholds applicable to all populations (Hinss et al., 2023, Sci Data).

#### Sustained-attention driving simulation

Participants maintain lane position in a simulated drive, the system introduces vehicle deviations at random times, and the responses of detecting and correcting the deviation are recorded. The data of Cao et al. contain three main events (deviation onset, response onset, and response end), from which behavioral response delays can be computed. Sluggishness may be related to drowsiness and attentional changes, but it is also affected by steering strategy and motor ability (Cao et al., 2019, Sci Data).

If the goal is early warning, only EEG and auxiliary signals available before the deviation may be used. Predicting the same reaction time from signals after the deviation and during the corrective action is a retrospective behavioral-correlate estimate, not early detection.

#### Mind-wandering and experience sampling

The sustained attention to response task (SART) can use frequent events that require a response together with a minority of events that require inhibiting the response; the Stroop task requires responding according to a specified stimulus dimension while inhibiting interfering information. Experience sampling questions appear at random during the task, asking whether the participant was just now focused on the task.

Compton et al. compared SART and Stroop and combined random probes with retrospective reports at the end of the task; their results indicate that task context affects mind-wandering reports and some neural correlates (Compton et al., 2024, Cogn Affect Behav Neurosci). The probe moment itself alters attention and produces response-related activity, so the input used for estimating the pre-probe state should not include signals after the probe appears and is answered.

#### Errors / conflict and expectation violation

Responses related to monitoring can be elicited by events such as task incongruency conditions, error feedback, or external devices deviating from expectations. The objective event properties, actual errors, participants' subjective judgments, and model outputs must be saved separately. A poorer objective trajectory does not necessarily equal subjective user non-acceptance; nor does decoding an event-related response from a model directly yield all user goals.

Zander et al. defined the experimental condition by the deviation of discrete cursor movements from the target direction and simultaneously collected participants' accept/reject key judgments; the online system did not use the key presses as control input (Zander et al., 2016, PNAS).

### 3. Establishing a reference-label system: store task, behavior, and subjective experience separately

| Reference layer | Raw record | Scientific claim supported |
| --- | --- | --- |
| Manipulation layer | Difficulty, task type, event rate, condition time markers | Discrimination of the specified experimental conditions |
| Behavioral layer | Reaction time, omissions, accuracy, trajectory error | Prediction of observable performance or its changes |
| Subjective layer | Experience probes, effort scales, fatigue reports | Prediction of a specific self-report reference |
| Physiological layer | Independent auxiliary sensors, expert ratings and their methods | Consistency with a specific physiological proxy |
| Derived layer | Predefined composite state labels, confidence | Interpreted only when the combination rule and construct validation hold |

For the same task block, it is not necessary to force all layers to use the same category. For example, high difficulty with low subjective effort can be a genuine observation rather than being automatically judged as a labeling error. It is advisable to retain raw scale values, behavioral records, condition labels, and reasons for missingness; if they are combined into high/low load labels, the combination and threshold selection rules should be disclosed.

The NASA Task Load Index (NASA-TLX) is a subjective assessment instrument. The official page lists six subscales (mental demand, physical demand, temporal demand, performance, effort, and frustration) and forms a total score by a weighting method. The original weighted scoring and the unweighted simplified scoring should be clearly distinguished; the scale is not an instantaneous neural ground truth (NASA, official TLX documentation).

If each subscale rating is $R_j$ and the weights are $w_j\ge0$, the general weighted mean can be written as

$$
S=\frac{\sum_{j=1}^{6}w_jR_j}{\sum_{j=1}^{6}w_j}.
$$

This expression conveys the weighted aggregation structure; the weight generation, subscale direction, and range should follow the version actually used, and custom weights must not be passed off as the official scoring. Hogervorst et al. actually used the Rating Scale Mental Effort (RSME), ranging from 0–150, rather than NASA-TLX; the two scales cannot be used interchangeably (Hogervorst et al., 2014, Front Neurosci, Materials and Methods).

### 4. Probe labeling and temporal uncertainty

Let the $i$-th experience probe appear at $t_i$, and the report $y_i$ reflect the pre-probe state. Researchers may construct an analysis window $[t_i-W,t_i)$ of length $W$, but this window is only a proxy assumption about the time range of the report, not proof that the state was constant throughout.

Compton et al. set 15 random probes per task and analyzed the EEG spectrum in the 5 s before the probe and the ERPs of several stimulus trials before the probe; only participants with sufficient reports of both classes in both tasks were included. Sample selection and report sparsity are part of the interpretation of the results (Compton et al., 2024, Cogn Affect Behav Neurosci, Methods).

Recommendations:

- Save the probe appearance, response time, and raw response, and avoid treating the response moment as the state onset.
- Do not automatically label all time between probes as the state reported at the preceding probe.
- Preselect the analysis window and conduct sensitivity analyses over reasonable window lengths.
- If the analysis windows of two probes overlap, keep the data split of the same event group and avoid reusing raw signals across sets.
- Mark times lacking a state reference as unknown; do not backfill ground truth from model predictions.

For studies in which the state duration cannot be obtained independently, window classification performance should not be converted into a complete event detection rate or a precise state duration.

### 5. Reaction time and behavioral reference construction

In event-response tasks, the reaction time can be defined as

$$
RT_i=t_{\mathrm{response},i}-t_{\mathrm{stimulus},i}.
$$

If the input is in seconds, multiplying by 1000 converts it to ms. The actual stimulus onset time marker and the measurement rule for key-press or movement onset must be explicit; premature responses, omissions, device latency, and invalid trials should be separated.

When a smoothed behavioral state is desired, the median of recent responses can be defined:

$$
m_t=\operatorname{median}\{RT_i:t-W<t_i\le t\}.
$$

This is an optional derived behavioral index, not a universal definition in all fatigue studies. If future responses are used to label earlier neural features, a prediction task can be formed, but these future data should only serve as supervision and evaluation information and must not enter the real-time features. The index may be unavailable when no events occur, and missing-data handling must be defined separately.

### 6. Confound control and the experimental matrix

| Confound | Possible spurious high performance | Recommended check |
| --- | --- | --- |
| Visual luminance and stimulus amount | Pupil, visual ERP, and posterior spectral differences | Match stimuli, record luminance, compare visual conditions separately |
| Movement, EMG, and eye movements | Key-press frequency or body activity directly identifies difficulty | Synchronized auxiliary recordings, stratification by movement condition, or a baseline |
| Temporal order | The second half is always high load or fatigue | Counterbalance order, report a time baseline |
| Task type | The model identifies letter vs. driving tasks rather than load | Cross-task holdout and within-task different-load contrasts |
| Individual differences | Individual identity correlates with label distribution | Participant-group splits, separate calibration |
| Sleep, medication, and physical state | Alter physiological baselines and behavior | Record relevant variables per ethics and study needs |
| Equipment and data quality | Some condition classes have more missing data and artifacts | Independent quality flags, missingness rates, and rejection statistics |

These checks combine the control of task confounds by Hogervorst et al. and the analysis of task-order effects by Compton et al. Not all variables need to be model inputs; some are used for experimental balancing or post hoc interpretation (Hogervorst et al., 2014, Front Neurosci; Compton et al., 2024, Cogn Affect Behav Neurosci).

### 7. Continuous data, preprocessing, and splitting

It is advisable to record at least the following levels: participant, session, task, task block, trial, stimulus, probe, and model decision window. Split the data first according to the intended generalization target, and only then fit normalization, feature selection, spatial filtering, class thresholds, and the model; in model testing, avoid overlapping time windows from a complete block crossing sets.

| Validation target | Reasonable independent unit |
| --- | --- |
| New trials within the same session | Complete trial / continuous block |
| Same user across days | Independent session |
| New user | Participant |
| New task | Task and its conditions |
| New task and new user | Joint holdout of task and participant |
| Actual online operation | Subsequent continuous time segments under a frozen configuration |

If labeled calibration, unsupervised adaptation, or pseudo-labeling is used in the target domain, the data used and the time available must be recorded separately; semi-supervised transfer under a small amount of target-task supervision must not be called zero-shot generalization. Wang et al. used semi-supervised cross-task domain adaptation, which supports the research value of this class of methods, but the applicability of their results depends on how target-domain information is used (Wang et al., 2024, IEEE JBHI).

### 8. From monitoring scores to alerts or neuroadaptation

The $q_t$ output by the monitoring model and the actual system action $a_t$ belong to different levels:

$$
\widehat y_t=f_\theta(X_t),\qquad
a_t=\pi(\widehat y_t,c_t,\text{quality}_t).
$$

$\pi$ is a defined policy, which may choose not to intervene, prompt the user, reduce task load, or adjust the interface. Model scores that have not been probability-calibrated should not be interpreted directly as probability thresholds. An actual policy should include data-quality rejection, duration, suppression of repeated alerts, and user permission to stop.

A reproducible illustrative rule is: the system prompts the user only when the estimated high-load probability continuously reaches the threshold $\theta$, the signal quality is acceptable, and the minimum alert interval has been exceeded. Multiple consecutive windows do not represent multiple independent pieces of evidence; the number of false alerts and the response delay should be measured in real continuous operation.

If an alert changes task demands, user behavior, or neural signals, the subsequent data distribution will also change. The monitoring, the intervention, and the post-intervention responses need to be recorded, and whether the system genuinely improves operation, rather than merely reducing the model's own "high-load" output, must be verified through a fixed-policy control or appropriate randomization (Zander et al., 2016, PNAS).

## Performance evaluation and quality control

### 1. Separate manipulation validity from measurement validity

Before comparing decoding models, first report whether the experimental manipulation actually produced the expected independent reference differences: task performance, subjective effort, behavioral responses, or other predefined quantities. A manipulation check should not rely on the planned design alone as evidence, nor should a high model accuracy be taken as proof that the difficulty manipulation successfully changed the target construct.

Classification results must also consider label reliability and state changes. For studies with only task-level labels, it is acceptable to explicitly evaluate task-condition classification, but the same result should not be restated as validated moment-by-moment subjective state identification.

### 2. Imbalanced classification and continuous regression

For binary classification, define

$$
Se=\frac{TP}{TP+FN},\quad
Sp=\frac{TN}{TN+FP},\quad
BA=\frac{Se+Sp}{2},
$$

where $BA$ is the balanced accuracy. The precision is $PPV=TP/(TP+FP)$, and F1 is

$$
F_1=\frac{2TP}{2TP+FP+FN}.
$$

For different tasks or different state priors, the class distribution, confusion matrix, ROC-AUC, and where necessary the precision–recall curve should be reported together. For multiclass problems, per-class recall and macro averages may be reported; three-class accuracy and binary accuracy must not be judged directly against each other.

If the monitoring target is a continuous scale or response index, the following can be evaluated:

$$
MAE=\frac1N\sum_i|\widehat y_i-y_i|,\quad
RMSE=\sqrt{\frac1N\sum_i(\widehat y_i-y_i)^2}.
$$

The units match those of the reference. Correlation supplements the trend of change, but a high correlation does not mean the values are well calibrated; a model may consistently underestimate load and still achieve a high correlation. For ordinal classification of scales, note whether the class distances are defined, and evaluate rank agreement where necessary.

### 3. Probability calibration and real deployment priors

For binary probabilities $q_i$ and true labels $y_i\in\{0,1\}$, the Brier score is defined as

$$
BS=\frac1N\sum_i(q_i-y_i)^2.
$$

The observed positive proportion and the predicted probability can be compared across probability bins, reporting the calibration curve and the number of samples in each bin. This evaluates probabilistic predictions for the defined label; it does not mean that the latent cognitive construct has been fully measured.

A constructed example: if the true high-risk state accounts for only 2%, with 90% sensitivity and 95% specificity, then per 1000 independent decision epochs one expects 18 true positives and 49 false positives, giving a positive predictive value of about 26.9%. Thus, in low-incidence monitoring scenarios, high classification accuracy does not necessarily yield a low false-alert burden. Real continuous signals have temporal correlation and alert gating, so the window-level PPV cannot be taken directly as the alert-event PPV.

### 4. Online time scales, coverage, and alert metrics

It is advisable to record separately:

- the latency to the first available estimate, the update interval, and the signal history length;
- the time to first reaching the threshold after a reliable reference state change;
- the hit status for each reference event or sustained-state interval;
- the number of unmatched alerts over the complete recording and the exposure during non-target periods;
- valid monitoring time, rejections, device disconnections, and voluntary user withdrawal;
- whether actual behavior improves after an alert, and the side effects of the intervention.

If the monitoring target provides only block-level labels, report block-level evaluation and the output time scale, and do not extrapolate event detection latencies without independent onsets. If an independent event reference exists, a one-to-one matching or state-interval overlap rule must be prespecified.

For example, define the unmatched alert rate per minute as $FAR=N_{\mathrm{false}}/T_{\mathrm{eligible,min}}$. It must be stated whether the denominator is the total enabled time or the time in explicitly non-target states; unknown reference intervals cannot be defaulted to true negatives.

### 5. Recommended independent control matrix

| Control | Purpose |
| --- | --- |
| Task difficulty, event rate, and time only | Determine whether experimental rhythms or environmental information are being exploited |
| Behavior / eye movements / peripheral physiology only | Evaluate the increment from neural information |
| EEG only vs. multimodal input | Separate the performance of neural and auxiliary signals |
| Within-task holdout vs. cross-task holdout | Test construct transfer |
| Same user vs. new user | Test individual dependence |
| Causal vs. offline methods using the whole recording | Confirm the time scale actually achievable in monitoring |
| With adaptation vs. without adaptation | Assess the contribution of target-domain data |
| Monitoring with the intervention off vs. on | Distinguish predictive capability from human-machine system effects |

For a behavior-only baseline, if behavior also serves as the label, it must be clear whether the goal is to predict future behavior or to identify already observed behavior; feeding the same instantaneous behavior into both the model and the definition of the answer creates label circularity. If multimodal fusion yields no significant gain, the negative result should also be retained. The study of Hogervorst et al., for instance, did not observe a significant additional benefit of combined sensors over the best single sensor (Hogervorst et al., 2014, Front Neurosci).

### 6. Statistical units and deployment evaluation

Hundreds of time windows from the same participant are not hundreds of independent participants. It is advisable to aggregate at the participant or session level and use appropriate stratified analyses for repeated measures; report the number of class samples, invalid data, task order, confidence intervals, and whether tuning was independent for each individual. If multiple bands, brain regions, tasks, and time windows are tested, prespecified and exploratory analyses should be distinguished.

For adaptive systems, the actual task errors, response times, work efficiency, user burden, and interruptions caused by the intervention should also be recorded. An effective monitoring model does not necessarily correspond to an effective adaptive policy, especially when false alerts themselves increase load. Privacy protection, user awareness, and the right to withdraw are engineering and research design requirements; the meaning of "passive" cannot substitute for user consent.

## Relationship to brain-computer interfaces

Passive cognitive monitoring is an important experimental method in neuroergonomics and neuroadaptive human-computer interaction, and can be used to study workload, attentional changes, error awareness, and the adaptation of devices to user state. It is complementary to active neural control: the same system can use active signals to select targets while separately using passive signals to monitor task burden or identify errors.

Its evidence requires layered interpretation. Experimental condition discriminability, prediction of individual state references, generalization across environments, and the effectiveness of real system interventions each require independent validation. For high-risk applications such as driving and industrial equipment, a laboratory monitoring model cannot directly serve as the sole safety protection measure. Nor should cognitive state prediction be turned into unvalidated personal ability assessment, disease diagnosis, or covert surveillance.

## Representative studies and reproduction information

### Zander and Kothe (2011): the conceptual basis of passive BCI

The original review proposed using real-time brain-signal decoding for cognitive monitoring and for human-machine systems in general, expanding the application scope of BCI beyond active command control. That article is used here to define the paradigm, not to validate the performance of any specific cognitive state algorithm. This node obtained the PubMed bibliographic information and abstract, and did not use them to write up an unverified complete classification theory (Zander & Kothe, 2011, J Neural Eng).

### Brouwer et al. (2012): joint monitoring with n-back and spectral / ERP features

Thirty-five participants completed different n-back conditions. The study compared spectral features, ERPs, and their joint model; under the two-minute information condition, high versus low load was identified at about 80%–90%; under the 2.5-second or single-letter information condition, the joint model achieved performance significantly above chance for 32 of the 35 participants. The study simulated online estimation and was not a validation in continuous real-world settings. The 2.5-second result is the number of participants significantly above chance, not an accuracy of 80%–90% for everyone.

The formal published abstract was obtained, but all training blocks, hyperparameters, and statistical methods were not verified, and are therefore not written up here (Brouwer et al., 2012, J Neural Eng).

### Hogervorst et al. (2014): confound control and negative multisensor results for cognitive load

- Fourteen participants completed 0-, 1-, and 2-back conditions and a rest condition, rated with the RSME; 7 EEG positions, ECG, skin conductance, respiration, and eye movements were recorded.
- EEG was sampled at 256 Hz and eye movements at 60 Hz; the different sensors were recorded synchronously. Earlier data were used for training and later data for testing, simulating individual online classification.
- In the comparison of two-minute high- versus low-load segments, EEG performed at about 86%; EEG combined with eye movements at about 91%, and its improvement over EEG alone did not reach statistical significance.
- The study also compared 30-second segments, more closely spaced load conditions, and the effect of adding elapsed task time.
- Scope of the conclusion: with body activity and visual input controlled, the additional sensors did not demonstrate a significant gain; this cannot be generalized to the claim that multimodal input is useless in all real tasks.

(Hogervorst et al., 2014, Front Neurosci, Materials and Methods, Fig. 3, and Discussion)

### Lim et al. (2018): the STEW multitask load dataset

The open STEW dataset includes a Simultaneous Capacity (SIMKAP) experiment in a single session with 48 participants. The study used a nine-level subjective load rating, analyzed it with feature selection and support vector regression, and achieved 69% accuracy and a Cohen's kappa of 0.46 for the three-level load derived from the ratings. This result supports the feasibility of classifying that specific rating label; it does not represent universal three-level brain-load identification performance. This node obtained the PubMed abstract and did not download the data or verify all splitting conditions (Lim et al., 2018, IEEE TNSRE).

### Cao et al. (2019): sustained-attention driving simulation data

Twenty-seven healthy participants, 62 sessions, and 32-channel EEG, including random lane deviations and corrective responses. The paper describes a sustained-attention driving task of about 90 minutes, and the raw events can be used to analyze the delay from deviation to response onset. The long recordings provide conditions for studying vigilance-related changes, but an arbitrarily slow response cannot be treated directly as an independently confirmed drowsiness event.

Data paper and entry point: [Scientific Data](https://doi.org/10.1038/s41597-019-0027-4). The abstract and data description were checked; the raw files were not actually downloaded and all event codings were not verified (Cao et al., 2019, Sci Data).

### Compton et al. (2024): probe-based mind-wandering and task context

Fifty-nine students took part in the SART and Stroop tasks, with task order counterbalanced. Each task had 15 random experience probes, and retrospective reports were collected afterwards. The main neural analysis included 37 participants who had sufficient state reports in both tasks; the spectrum in the 5 s before the probe and the ERPs of the corresponding stimuli were compared. Mind-wandering reports were associated with increased α power, but the P2 results varied with task context and do not fully support a simple perceptual-decoupling explanation. The paper also notes that the two tasks differ along several design dimensions and that the number of probes was limited.

This study provides evidence on neural correlates and reference labeling; it does not provide a validated real-time general-purpose mind-wandering detector (Compton et al., 2024, Cogn Affect Behav Neurosci, Methods, Discussion).

### Hinss et al. (2023): the COG-BCI multi-session, multi-task dataset

The open database contains 29 participants, 3 independent sessions, 4 tasks (MATB, n-back, PVT, Flanker), and more than 100 hours of EEG; the authors provide data validation at the subjective, behavioral, and physiological levels, as well as examples of workload estimation. The data are organized in BIDS and include behavioral results and records related to task order. This resource is suitable for designing cross-day and cross-task validation, but labels from different tasks cannot be pooled for training without a construct check. Entry point: [data description](https://doi.org/10.1038/s41597-022-01898-y), which provides a Zenodo data link; this node did not download the files (Hinss et al., 2023, Sci Data, Abstract and Data Records).

### Wang et al. (2024): cross-task load estimation

The study used power spectral density features and semi-supervised domain adaptation for cross-task identification between MATB-II and n-back; the abstract reports performance on the authors' own data and on COG-BCI, and notes that direct cross-task prediction may degrade. Because this node obtained only the abstract and did not verify the target-domain labeling proportions, all splitting rules, or the hyperparameters, the accuracy is not transcribed as a universal benchmark, and zero-shot generalization is not claimed (Wang et al., 2024, IEEE JBHI).

### Zander et al. (2016): from passive monitoring to implicit adaptation

Nineteen participants performed a cursor-movement evaluation, of whom 16 took part in the online stage; 64 channels, 500 Hz EEG. During calibration the cursor moved randomly on a grid, and a classifier was trained on EEG related to deviation from the target direction. Online, the predictions were used to update the subsequent direction probabilities; participants pressed keys to judge whether a movement was acceptable, but the key presses did not enter the control input. The study reports that the system improved target-directedness relative to random cursor movement.

This is evidence for using expectation-violation-related brain responses in implicit interaction within a specific task, not for identifying arbitrary targets or all cognitive states in natural environments. The arrangement in which participants were not told the specific effects of control was a research procedure under the study's ethics approval, and does not serve as a basis for waiving informed consent in general deployment (Zander et al., 2016, PNAS, Results, Materials and Methods).

## Applicability limits and failure conditions

- **Construct–label mismatch:** difficulty, slow responses, subjective burden, and the true cognitive state cannot be substituted for one another unconditionally.
- **State non-specificity:** θ, α, P3, pupil, and other measures are affected by many neural and environmental factors, and a single index is insufficient to uniquely identify a complex state.
- **Insufficient temporal precision:** block-level scales, probe reports, or retrospective behavior cannot provide a precise continuous ground truth of state.
- **Task and individual transfer:** different tasks, sessions, diseases, and equipment environments change the data distribution.
- **Confound shortcuts:** stimuli, actions, illumination, temporal order, missing data, and participant identity may support unintended classification.
- **Deployment failure:** low incidence, changes in signal quality, and feedback interventions can alter the actual reliability of alerts.
- **Application boundaries:** experimental state classification is not clinical diagnosis or a general cognitive measurement; high-risk decisions require independent validation and appropriate human oversight.

The above limitations are organized from the verified load studies, experience-sampling studies, and cross-task studies (Brouwer et al., 2012, J Neural Eng; Hogervorst et al., 2014, Front Neurosci; Compton et al., 2024, Cogn Affect Behav Neurosci; Wang et al., 2024, IEEE JBHI). Within the scope verified in this node, no unified neural ground truth or unified operating point applicable to all cognitive states, tasks, and individuals has been obtained. The mathematical definitions and engineering check recommendations in this article should be used according to the specific research object.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Zander & Kothe, 2011, J Neural Eng) | Thorsten O. Zander & Christian Kothe. Towards passive brain-computer interfaces: applying brain-computer interface technology to human-machine systems in general | J Neural Eng 8:025005 | [DOI](https://doi.org/10.1088/1741-2560/8/2/025005); [abstract](https://pubmed.ncbi.nlm.nih.gov/21436512/) | Conceptual review | Abstract and the authors' study description: definitions of passive BCI and cognitive monitoring; not evidence of a uniform effect. |
| (Brouwer et al., 2012, J Neural Eng) | Anne-Marie Brouwer et al. Estimating workload using EEG spectral power and ERPs in the n-back task | J Neural Eng 9:045008 | [DOI](https://doi.org/10.1088/1741-2560/9/4/045008) | Original study | Published abstract: n-back, spectral / ERP comparison, time scales, and results; full methods not verified. |
| (Hogervorst et al., 2014, Front Neurosci) | Maarten A. Hogervorst, Anne-Marie Brouwer & Jan B. F. van Erp. Combining and comparing EEG, peripheral physiology and eye-related measures for the assessment of mental workload | Front Neurosci 8:322 | [DOI](https://doi.org/10.3389/fnins.2014.00322); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4196537/) | Original study | Methods, Fig. 3, and Discussion: confound control, scales, multisensor comparison, and non-significant gain; simulated online. |
| (Lim et al., 2018, IEEE TNSRE) | W. L. Lim, O. Sourina & L. P. Wang. STEW: Simultaneous Task EEG [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] Data Set | IEEE TNSRE 26:2106–2114 | [DOI](https://doi.org/10.1109/TNSRE.2018.2872924) | Original data study | Abstract: 48 participants, SIMKAP, ratings, and three-level classification; data not downloaded. |
| (Cao et al., 2019, Sci Data) | Zehong Cao, Chun-Hsiang Chuang, Jung-Kai King & Chin-Teng Lin. Multi-channel EEG recordings during a sustained-attention driving task | Scientific Data 6:19 | [DOI](https://doi.org/10.1038/s41597-019-0027-4) | Original data description | Abstract and data description: continuous driving, event time markers; reaction time is a behavioral reference, not a direct drowsiness ground truth. |
| (Compton et al., 2024, Cogn Affect Behav Neurosci) | Rebecca J. Compton et al. Effects of task context on EEG correlates of mind-wandering | Cogn Affect Behav Neurosci 24:72–86 | [DOI](https://doi.org/10.3758/s13415-023-01138-9); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10827903/) | Original study | Methods and Discussion: experience probes, task context, neural results, and exclusion limitations; not an online decoding validation. |
| (Hinss et al., 2023, Sci Data) | Marcel F. Hinss et al. Open multi-session and multi-task EEG cognitive Dataset for passive brain-computer Interface Applications | Scientific Data 10:85 | [DOI](https://doi.org/10.1038/s41597-022-01898-y) | Original data description | Abstract, Data Records: multi-task, multi-session, and BIDS; no download or reproduction performed. |
| (Wang et al., 2024, IEEE JBHI) | Tao Wang et al. Using Semi-Supervised Domain Adaptation to Enhance EEG-Based Cross-Task Mental [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] Classification Performance | IEEE J Biomed Health Inform 28:7032–7039 | [DOI](https://doi.org/10.1109/JBHI.2024.3452410) | Original algorithm study | Abstract: cross-task and semi-supervised adaptation; target-domain data details not verified. |
| (Zander et al., 2016, PNAS) | Thorsten O. Zander, Laurens R. Krol, Niels P. Birbaumer & Klaus Gramann. Neuroadaptive technology enables implicit cursor control based on medial prefrontal cortex activity | PNAS 113:14898–14903 | [DOI](https://doi.org/10.1073/pnas.1605155114); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5206562/) | Original human study | Results and Methods: expectation violation, neural classification, and implicit adaptation; limited to the experimental context. |
| (NASA, official TLX documentation) | National Aeronautics and Space Administration. NASA Task Load Index (TLX) | Official web page, verified on 2026-12-09 | [NASA official documentation](https://www.nasa.gov/human-systems-integration-division/nasa-task-load-index-tlx/) | Official scale description | Six subscales and weighted subjective load assessment; not a direct measurement of neural state. |
