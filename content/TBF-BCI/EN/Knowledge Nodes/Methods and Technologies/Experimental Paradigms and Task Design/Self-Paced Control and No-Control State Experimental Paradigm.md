---
publish: true
aliases:
  - Self-paced BCI paradigm
  - Intentional control and no-control paradigm
  - IC/NC paradigm
title: Self-Paced Control and No-Control State Experimental Paradigm
description: A continuous experimental paradigm for studying user-initiated brain–computer interface control and unintended activation during non-control periods, covering state definitions, task design, continuous operation, and evaluation.
created: 2026-12-19T06:26:14.937Z
---

# Self-Paced Control and No-Control State Experimental Paradigm

> **One-sentence introduction:** The self-paced control experimental paradigm lets participants decide for themselves when to initiate control and continuously observes system behavior during times when they do not wish to control, to verify whether a brain–computer interface can balance effective control with suppression of unintended activation (Mason & Birch, 2000, IEEE TBME; Townsend et al., 2004, IEEE TNSRE; Yong et al., 2012, J Neuroeng Rehabil).

## Quick Understanding

Many cued brain–computer interface (Brain–Computer Interface, BCI) experiments prescribe the task periods in advance, and the decoder only needs to recognize the target within a known interval when the user is ready to control. Real assistive communication, environmental control, and neuroprosthesis use, however, usually include long stretches of time when the user does not intend to issue a command. Even if a classifier can accurately distinguish left- from right-hand motor imagery, it cannot be credited with autonomous control capability if it keeps issuing left/right commands while the user is reading, thinking, or resting.

Self-paced (Self-paced) focuses on whether the user decides the timing of control; asynchronous (Asynchronous) focuses on whether the system operates without providing the start of each control in advance. The no-control state (No-control state, NC) is not a particular EEG waveform; rather, relative to the target interface, the user has no intention of issuing a control command. Experiments need to record intentional control (Intentional control, IC), no-control, state transitions, and the system's actual output simultaneously. The two classes of states should be obtained under the same interface, available stimuli, and recording conditions to yield interpretable data (Townsend et al., 2004, IEEE TNSRE; Yong et al., 2012, J Neuroeng Rehabil).

## Method Goals and Applicability Conditions

### Research Objects and Basic Questions

| Research question | Necessary observations | Supportable conclusions |
| --- | --- | --- |
| Can the user initiate control at a self-chosen moment? | User-initiated tasks and independent reference, continuous decoded output | Event recognition capability and latency for the specified task |
| Can the system stay neutral when the user does not wish to control? | Sufficiently long NC recordings representative of actual scenarios, complete output logs | False activation burden under the corresponding conditions |
| Can the system recognize the command the user wants to execute? | IC events with target classes and output classes | Command recognition and end-to-end success rate |
| Can the task still be completed after an error occurs? | Online feedback, user error correction, task completion time | Actual operational performance of the specific closed-loop system |

The experiment applies to interfaces that use motor imagery, movement attempts, visual evoked responses, or other definable neural tasks as control input. The specific neural features, sensors, and decoding algorithms may differ. This node is responsible for the organization of control authority and experimental states; it does not elaborate the full physiological mechanisms of each neural feature, nor all details of movement-onset annotation algorithms.

### Three Independent Dimensions: Task Pacing, Decoding Timing, Output Semantics

| Dimension | Available conditions | Property that cannot be automatically inferred |
| --- | --- | --- |
| User task pacing | Externally cued onset, self-chosen onset, self-chosen onset within a permitted interval | Self-chosen onset does not mean absence of external constraints |
| Decoding operation | Known trial windows, continuous sliding windows, analysis triggered by independent events | Continuous classification does not necessarily mean the user can freely choose timing |
| System output | Mandatory choice per window, rejection allowed, continuous control, discrete commands | Having a rejection class does not mean the system has completed continuous NC validation |

Therefore, simulating continuous recognition on cued data is an offline simulation of asynchronous decoding; choosing one's own movement moment within each trial is a restricted self-paced task; only a real feedback system without per-control cues and allowing long periods of non-operation further covers free-use contexts. The title and abstract of Townsend et al.'s study explicitly describe simulating an asynchronous BCI with motor imagery recordings, rather than claiming to have conducted unconstrained natural use (Townsend et al., 2004, IEEE TNSRE).

### Operational Definition: NC Is Not a Synonym for Resting State

| State | Operational definition | Observable basis |
| --- | --- | --- |
| IC | The participant wishes to issue a prescribed command to the current interface | Target task, independent confirmation, observable movement proxy, or pre-specified intention intervals |
| NC | The participant has no intention to issue a command to the current interface | Explicit non-operation instructions, non-selection intervals within natural tasks, and behavioral records |
| Transition or uncertain | Preparing, ending, withdrawing, or reference information insufficient to confirm state | Raw annotations, time intervals, and uncertainty marks |
| Unavailable | Device disconnection, insufficient data quality, safety lockout, or system pause | Device and program logs |

During NC, voluntary movement, visual search, speech, attention allocation, or other cognitive activity may still occur. Conversely, when the user wants to issue a command but the neural pattern does not reach threshold, the reference state can still be IC rather than being redefined as NC based on the model's rejection result. Yong et al.'s discussion of natural reading, thinking, and resting contexts explicitly reflects this task-relative definition (Yong et al., 2012, J Neuroeng Rehabil).

## Basic Principles

### Reference State, Decoded State, and Device State

The reference state can be denoted $Y(t)\in\{0,1,\ldots,K,?\}$: 0 is NC, 1 to $K$ are defined control classes, and the question mark is reference uncertainty; the decoder output is $\widehat Y(t)$, and the actual device action is separately denoted $A(t)$. These three need not coincide. For example, a reference IC may be rejected because signal quality is insufficient; a decoded IC incorrectly predicted may be blocked by a safety gate; and an actual device action may fail to execute because of a communication problem. Evaluation should save the three time series separately, not substitute one for another.

For tasks with explicit events, state ground truth can be established from experimental operations and behavioral reference, but the precise timing of true subjective intention is usually not directly measurable. Self-paced tasks should therefore not automatically label all periods with no observed movement in continuous recordings as NC. Pereira et al. discussed the problem that, in the absence of movement, movement preparation or inhibition may still be present and an independent ground truth is lacking (Pereira et al., 2021, J Neural Eng).

### Neural Features and Control Detection

Early asynchronous switch studies used low-frequency movement-related features; later studies also used movement-related potentials and changes in μ and β rhythm power to detect control intention (Mason & Birch, 2000, IEEE TBME; Fatourechi et al., 2008, J Neural Eng). Different control paradigms may use different features:

| Paradigm | Signals that may be used | Main challenge during NC |
| --- | --- | --- |
| Movement-related control | Movement-related cortical potential (Movement-related cortical potential, MRCP), sensorimotor rhythms | Natural movement, movement preparation, EOG and EMG, day-to-day variability |
| Visual stimulus control | Steady-state visual evoked potential (Steady-state visual evoked potential, SSVEP), etc. | Non-selective visual responses while stimuli remain present, saccades, and attention changes |
| Hybrid control | EEG plus auxiliary channels such as eye tracking | Semantic confusion between target pointing and confirmation commands; auxiliary channel failure |

Zhang et al.'s SSVEP study included different idle states and reported that their false activation rates were not all the same; thus using eyes-closed rest as the only NC condition cannot sufficiently validate an eyes-open operating environment (Zhang et al., 2015, Int J Neural Syst). Yong et al.'s hybrid keyboard used gaze to determine the candidate target and an independent brain-controlled switch to confirm, showing that "looking at a target" and "wanting to select a target" can belong to different operations (Yong et al., 2012, J Neuroeng Rehabil).

### Continuous Decision-Making and Rejection

Let the neural feature window obtained by sampling be $X_t=X[t-W,t]$, where $W$ is the window length (seconds) and the decision step is $h$ seconds. The detector may output a control score $s_t$, and the command classifier outputs $q_t(k)$. A two-stage rule is

$$
\widehat Y_t =
\begin{cases}
0,&s_t<\theta\\
\arg\max_{1\le k\le K}q_t(k),&s_t\ge\theta .
\end{cases}
$$

$\theta$ is the detection threshold; scores may be probabilities or non-probabilistic discriminant quantities, and arbitrary classifier scores should not be directly called calibrated intention probabilities. One may also train a $K+1$-class model that includes NC, then apply rejection based on confidence. Both require independent validation of NC performance, especially when the NC in training data differs from the actual use environment.

At decision time $t$, if the window or filtering process contains data after $t$, then offline results cannot serve as evidence of online detection with the same latency. Task cues or the true onset may be used for training and evaluation, but if that information is provided at inference time, the system's actual dependence on it must be made explicit.

### Dwell Time, Hysteresis, and Refractory Period

Dwell time and a refractory period can be used to reduce sporadic predictions and repeated commands. Townsend et al. explicitly applied both to continuous motor imagery classification simulation (Townsend et al., 2004, IEEE TNSRE). In actual systems, three types of constraints should be distinguished:

- Score sustained above threshold: an event is produced only when the condition is met for $m$ consecutive decisions; $m=\lceil d/h\rceil$ corresponds to at least $m$ decision samples, and the time from the first positive sample to the $m$-th sample is $(m-1)h$. If a full $d$ seconds is required, timestamps should be used to decide, rather than mixing the two definitions.
- Hysteresis (Hysteresis): different entry and exit thresholds $\theta_{\mathrm{on}}>\theta_{\mathrm{off}}$ are used to suppress toggling around the threshold.
- Output refractory period: no new command of the same class or of any class is allowed for $r$ seconds after a command; it should be stated whether the score must first fall back before triggering again.

A reproducible discrete control state machine is: `READY → CANDIDATE → EMIT → REFRACTORY → READY`; if the entry condition is no longer met during the candidate period, it returns to READY, and on device failure it transitions to DISABLED. For continuous velocity control, a separate stopping rule should be defined; every positive time window must not be treated as an independent command.

This is an engineering state expression organized from sustained decisions and refractory mechanisms, not a line-by-line implementation of the original algorithms. Longer dwell or refractory periods may reduce false outputs but also delay the first action, suppress brief commands, or cause the second of two consecutive genuine intentions to be missed. The false-trigger improvement cannot be reported alone while ignoring these costs.

### Class Priors and Actual Control Frequency

For a calibrated binary classifier, if the control prior is $\pi=P(IC)$, sensitivity is $Se$, and specificity is $Sp$, then under the same statistical unit the positive predictive value is

$$
PPV=\frac{\pi Se}{\pi Se+(1-\pi)(1-Sp)}.
$$

If $\pi=0.01$, $Se=0.9$, and $Sp=0.99$, then $PPV\approx47.6\%$. This is a constructed independent-decision example, not study data. It shows that even with high specificity, when the control proportion is very low, positive judgments may still contain many errors. Window-level PPV cannot be directly taken as command-level PPV, because adjacent windows and output gating have temporal dependence.

## Implementation Workflow and Key Parameters

### 1. Establishing Control Semantics and Operating Conditions

First clarify the interface's target commands, whether stimuli must be continuously maintained, whether user confirmation is required, and what behavior counts as unintentional control. Record whether participants have residual movement, vision, or sensation; record whether the auxiliary channel is actually used for target selection, timing markers, inference gating, or only for evaluation.

Risks and stopping rules should be determined before the experiment. Errors of actuators such as neuroprostheses and wheelchairs may carry different costs from text entry; early studies should be tested in approved simulations or protected environments, and unprotected physical execution should not be enabled based only on offline accuracy. This is an engineering recommendation based on the actual consequences of asynchronous control errors, not a clinical safety certification standard.

### 2. Choosing the Degree of Self-Pacing

| Task organization | Operational design | Main limitation |
| --- | --- | --- |
| Cued baseline | Gives target and explicit onset markers | Suitable for signal calibration; cannot demonstrate autonomous onset |
| Self-initiated trial | Provides target; allows the participant to choose start within a wide interval | Trial boundaries and waiting constraints exist |
| Free control block | In a continuously running interface, the user chooses when to operate and when not to | Independent intention reference is harder to obtain |
| Long NC block | Interface remains runnable while participants perform specified non-control activities | Must cover activities that actually occur |
| Closed-loop functional task | Neural output actually changes the interface; allows correction, exit, and re-operation | Feedback and learning change behavior and must be evaluated separately |

It is recommended to validate progressively from controlled tasks to natural tasks, rather than treating calibration-block performance as free-use performance. Crell et al. showed that a rapid cued paradigm can generate data for training asynchronous movement detection; they additionally used self-paced operation to evaluate transfer, illustrating that training pacing and testing pacing need to be recorded separately (Crell et al., 2025, Front Hum Neurosci).

### 3. Constructing the NC Condition Matrix

The following is a design recommendation organized from published NC definitions and idle-detection studies; it does not prescribe that all BCIs must adopt every condition.

| NC condition | Operational method | Validation goal |
| --- | --- | --- |
| Same stimuli, no selection | Same interface as IC, stimuli visible, explicit instruction not to select | Determine whether stimulus responses are mistaken for commands |
| Passive viewing/reading | Browse text or observe feedback without issuing commands | Examine visual attention, eye movements, and natural cognition |
| Non-target activity | Normal actions or thoughts that are task-relevant but not commands | Examine hard negatives similar to IC |
| Idle/rest | Maintain prescribed eye state and posture | Establish baseline false activation rate |
| State transitions | Continue recording NC after an IC ends, or cancel the task midway | Examine repeated triggering, falling back, and reactivation |
| Low-quality/missing input | Separately record actual signal anomalies or controlled masking | Examine rejection, unavailable time, and recovery |

For visual BCI, eyes-closed rest and eyes-open viewing of stimuli should be separated; for movement BCI, body activity that does not send commands to the interface and inhibitory or cancellation conditions within users' abilities should be included as far as possible. The studies of Zhang et al. and Pereira et al. support respectively that different visual idle conditions and eye-movement-only conditions have different error behavior (Zhang et al., 2015, Int J Neural Syst; Pereira et al., 2021, J Neural Eng).

NC construction must also avoid exploitable experimental shortcuts: if IC is always accompanied by a cue tone while NC has no cue tone, the model may recognize the cue rather than control; if IC and NC come from different experimental days, recording drift may become a class cue; if each control appears at a fixed interval, temporal position itself can predict events. Stimuli, durations, bodily states, and block order should be controlled as far as possible, and time-only or auxiliary-sensor-only baselines should be checked separately.

### 4. Continuous Acquisition and Independent Reference

Acquisition should retain complete sessions, not only segments near successful control. Save neural data, device clocks, stimulus presentation times, user targets, actions or independent confirmation, prediction scores, gating states, command times, and feedback outcomes. Behavioral reference may be used in training, but during evaluation its source, measurement error, and whether it enters the inference model should still be saved.

For visual-stimulus interfaces, the actual time a frame appears may differ from the time the software issues the stimulus instruction; for physical auxiliary interfaces, the time the software issues a command may also differ from the actuator's actual response. A common hardware trigger or synchronized clock is recommended, with latency recorded. Rejection intervals caused by signal artefacts should not be removed from usability statistics without documentation.

### 5. Training, Tuning, and Freezing

First split sets by participant, session, or complete trial, then extract overlapping windows from continuous data; normalization, feature selection, resampling configuration, class weights, and detection thresholds should be determined in training and validation. Class reweighting or NC subsampling may be used in training, but the actual deployed control proportion cannot be replaced by the training balance ratio.

For designs intended to jointly limit false activation and maintain sensitivity, solve on the validation set:

$$
\max_{\theta,d,r}TPR_{\mathrm{event}}
\quad\text{subject to}\quad
FAR_{\mathrm{NC}}\le F_{\max},
$$

with additional constraints on maximum allowed latency, shortest detectable control duration, and availability. $F_{\max}$ is in events/min and is determined by application risk and user needs. If no configuration satisfies all constraints, infeasibility should be reported rather than repeatedly adjusting thresholds on the test set. Crell et al. compared detection rates under a specified FP/min limit, and Townsend et al. introduced dwell time and refractory period; both provide research support for this kind of parameter design. The optimization expression above is an operational restatement (Crell et al., 2025, Front Hum Neurosci; Townsend et al., 2004, IEEE TNSRE).

### 6. Evaluation Levels and Key Parameters

| Parameter/record item | Unit | Why it needs to be recorded |
| --- | --- | --- |
| Self-paced waiting range, NC duration | s, min | Determines task constraints and false activation statistical exposure |
| Number and timing of IC events | count, s | Affects detection-rate uncertainty and missed detections caused by refractory period |
| Input window and sliding step | s, ms | Determines information amount, correlation, and causal processing conditions |
| Threshold, dwell condition, exit condition | score, s | Determines actual triggering rule, not merely the classification boundary |
| Refractory period, gating availability | s, % | Determines continuous commands and actual false activation opportunities |
| Command matching window | s | Affects hits, repeated commands, and false activation determination |
| Feedback type, correction, and timeout | s, class | Changes user behavior and actual task completion rate |
| Artefact handling and rejection time | %, s | Prevents obtaining an apparently low false trigger rate by pausing the system |

## Performance Evaluation and Quality Control

### Window-Level Evaluation and Its Limitations

For reliably labeled time windows, sensitivity $TP/(TP+FN)$, specificity $TN/(TN+FP)$, and false positive rate $FP/(FP+TN)$ can be computed. These counts are in window units. Overlapping windows cannot be assumed independent; confidence intervals given by window count may be too narrow. Continuous NC windows are often far more numerous than IC windows, and simple accuracy may be dominated by correctly rejected windows.

For example, construct a 600-second recording in which only 6 seconds are IC. A system that always rejects all control has a time-based accuracy of 99% but hits no control intention. This example illustrates that accuracy alone is insufficient to evaluate autonomous control; it is not measured data from a published study. Thompson et al.'s performance-reporting tutorial distinguishes discrete and continuous BCI and emphasizes metrics matched to the task (Thompson et al., 2014, J Neural Eng).

### Event-Level Counts and NC Exposure

Let there be $N$ reference control events, using a predetermined tolerance window and one-to-one matching rule. Each reference event matches at most one correct output; extra commands should be separately counted as repeats, wrong classes, or false activations. Define

$$
TPR_{\mathrm{event}}=\frac{N_{\mathrm{matched}}}{N},
\qquad
FAR_{\mathrm{NC}}=\frac{N_{\mathrm{false,NC}}}{T_{\mathrm{NC}}/60}.
$$

Here $T_{\mathrm{NC}}$ is in seconds and FAR is in events/min. The rate of unmatched outputs across the entire recording should also be reported; it may include wrong-class and repeated commands during IC and is not necessarily the same as NC-specific FAR. The original Crell et al. study uses movement events as the unit and sets a matching window and refractory period, illustrating that event evaluation and per-sample evaluation are different conventions (Crell et al., 2025, Front Hum Neurosci, Fig. 2).

**Window-level FPR divided by step size cannot simply be taken as the true false activation rate.** For example, with classification every 0.1 seconds, a 1% window FPR may correspond to an expected 6 positive windows per minute, but if those windows cluster into one continuous error, only one command may actually be produced; with a refractory period, the number of outputs changes further. It is necessary to replay the actual online trigger logic or directly record command events.

### Two Success Rates for Multi-Class Control

Successful detection only indicates that a control event occurred; it does not guarantee the command class is correct. It is recommended to report both:

$$
P_{\mathrm{correct,end}}=
\frac{N_{\mathrm{matched,correct\,class}}}{N_{\mathrm{reference}}}
$$

and the class accuracy among detected events. The former includes missed detections in the denominator; the latter is a conditional accuracy. If only half of the events are detected and the class accuracy after detection is 90%, the end-to-end correct control rate is 45% (a constructed example under the same matching convention). Whether wrong classes are executed must be checked against device logs.

### Latency and Repeated Operations

For events with an independent reference timestamp, define $\Delta_i=t_{\mathrm{emit},i}-t_{\mathrm{ref},i}$, where a negative value means an output earlier than the reference. Report median, percentiles, miss rate, and the tolerance window setting. When latency is computed only for hit trials, this condition should be stated; a system may rapidly recognize only easy trials while missing difficult ones.

Beyond first triggering, it is recommended to record the user's correction time after an erroneous command, the resolvable interval between two consecutive commands, how long output continues after control ends, and the time needed to return to availability. For states with intention but sustained non-operation, absence of output cannot by itself establish user satisfaction.

### No Events Does Not Mean Zero Risk

With no false activations in $T$ minutes of observed NC, the empirical rate is 0, but one cannot assert the true false activation rate is 0. Under the assumption that events follow a homogeneous-intensity Poisson process,

$$
P(N=0)=e^{-\lambda T},
\qquad
\lambda_{95\%,upper}=-\ln(0.05)/T\approx 3/T.
$$

For example, 30 minutes with no error corresponds to a one-sided 95% upper bound of about 0.10 events/min. To push the upper bound to 0.01 events/min under this model, at least about 300 minutes of error-free exposure are needed. Real false activations may cluster, vary across sessions, or depend on behavioral state, so this formula is only a mathematical example for planning exposure time; in practice results should be reported per person, per session, and per NC type with appropriate intervals, not treating repeated windows as independent population samples.

### System Availability and Exposure Denominators

Define

$$
Availability=\frac{T_{\mathrm{enabled}}}{T_{\mathrm{scheduled}}}.
$$

False activation rates per minute of scheduled NC time and per minute of enabled NC time can be computed together, with reasons for pauses noted. For example, completely shutting down the system during artefacts may reduce false outputs within scheduled time while preventing the user from controlling. Yong et al. compared ignoring, rejecting, and removing artefacts and explicitly noted that rejection leaves the system unavailable during the corresponding periods (Yong et al., 2012, J Neuroeng Rehabil).

It is recommended to report candidate outputs before and after external safety gating separately in false activation statistics; in real user evaluation, record task success rate, cancellation rate, correction counts, fatigue, and other outcomes. Thresholds, matching windows, and refractory periods should be frozen before independent testing. If a curve obtained by scanning thresholds on the same test data is reported, it should be labeled an offline performance curve rather than a generalization result for an operating point chosen in advance.

## Relation to Brain–Computer Interfaces

In assistive communication, autonomous control means the user can read the interface and select a character only when needed; in movement assistance, it means the device does not make unintended movements when there is no target control. Self-paced and NC experiments are responsible for validating this control authority, not merely neural-pattern recognition within a given window. Visual stimuli may persist and the user may maintain a fixed gaze, so "whether external stimuli are present" and "whether the user is autonomously issuing a control command" are different dimensions (Yong et al., 2012, J Neuroeng Rehabil; Zhang et al., 2015, Int J Neural Syst).

This paradigm can be combined with motor imagery, visual stimuli, attempted speech, and other methods; if eye movement or EMG is used as a control gate, its degree of involvement should be stated, and results from hybrid systems cannot be directly described as pure neural interface performance. Experimental feasibility, real closed-loop usability, and clinical effectiveness in patient populations also need separate validation.

## Representative Studies and Reproduction Information

### Mason and Birch (2000): Early Asynchronous Brain-Controlled Switch

The study proposed a low-frequency asynchronous switch using 1–4 Hz features related to motor imagery and compared it with a switch based on μ power and outlier handling. Offline hit rates were 38%–81%, with corresponding false positive rates of 0.3%–11.6%. The abstract obtained did not sufficiently explain the denominator for continuous-operation counts behind these percentages, so the original reporting convention is retained without conversion to per-minute events. This result demonstrates offline recognition performance of a particular prototype, not usability of a modern online system (Mason & Birch, 2000, IEEE TBME, Abstract).

### Townsend, Graimann, and Pfurtscheller (2004): Simulation of Continuous Classification

The study used left/right-hand motor imagery EEG to simulate an asynchronous BCI, combining dwell time and refractory period to optimize hits and idle false detections. The abstract was verified, but sufficient full-text detail was not obtained to determine each participant's window, threshold, and final values, so parameters are not supplied. The study's reuse value lies in continuous decision mechanisms and joint IC/NC evaluation, not empirical evidence of unconstrained autonomous operation (Townsend et al., 2004, IEEE TNSRE).

### Fatourechi, Ward, and Birch (2008): A Switch Using Multiple Neural Phenomena

The study used movement-related potential, μ power, and β power features, detected control with support vector machines and multi-classifier combinations after stationary wavelet transform and matched filtering. The approach illustrates that one task can combine different neural features. The abstract obtained supports the methodological route, but unverified experimental configurations are not converted into recommended parameters here (Fatourechi et al., 2008, J Neural Eng).

### Yong et al. (2012): Self-Paced Hybrid Keyboard and Artefact-Aware Usability

Seven participants without motor impairment performed self-paced text entry; EEG from 15 motor cortex channels plus EOG and facial EMG were recorded at 128 Hz sampling. Within each 10-minute input session, eye movements were responsible for pointing, and a reach movement simulated confirmation through a hand switch to obtain continuous recordings. The last session was used for pseudo-online testing. The classification window was 1 second with 87.5% overlap (8 decisions per second). With a zero-gaze-duration criterion, the proposed artefact-removal method achieved a TPR of 44.7% at a false activation rate of 2 per minute; when the gaze criterion increased to 1 second, it reached 73.1%. The study's eye-movement duration should be distinguished from sustained neural-score decisions. Hand-switch confirmation replaced real brain-controlled confirmation during acquisition, so these are pseudo-online results from continuous data, not performance of users genuinely relying on neural feedback to complete all text entry (Yong et al., 2012, J Neuroeng Rehabil, Methods, Table 1, Discussion).

### Zhang et al. (2015): Multi-Condition Validation of Visual Idle States

Nine participants, three SSVEP targets, and multiple idle conditions; the offline control-state classification accuracy with the maximum evoked response spatial filter method was 88.0±11.1%, and idle FPR ranged from 7.4±5.6% to 14.2±10.1% across conditions. In online simulation, 24 control commands were correctly identified on average 22.0±2.9 times; eyes-open idle was about 0.5 events/min and eyes-closed about 0.05 events/min. The two statistical levels and the idle conditions must be kept separate. The above comes from the abstract; the specific idle task settings, thresholds, and simulation implementation were not fully verified (Zhang et al., 2015, Int J Neural Syst).

### Pereira et al. (2021): Online Comparison of Natural Reaching and Eye-Movement-Only

Participants without motor impairment self-initiated reach-and-grasp actions and gaze shifts, or gaze shifts only. After EOG artefact removal, stratified classification used saccade timing as the analysis reference. Correct recognition of actions was 54.1% (SD 14.4%); in the eye-movement-only task, false recognition as upper-limb actions was 21.5% (SD 14.1%), and false activation in a separate resting condition was 1.7±1.6 per minute. The study shows that similar but non-target activity and rest should be counted separately for false detection; that the system does not rely on upper-limb movement-onset input does not mean it does not rely on eye-movement-related events, and results cannot be directly extrapolated to participants without residual eye movements (Pereira et al., 2021, J Neural Eng, Abstract, Discussion).

## Applicability Limits and Failure Conditions

- **Insufficient NC coverage:** Only eyes-closed rest or tidy experimental windows cannot represent real non-operating activity.
- **Reference circularity:** Inferring whether the user intentionally controlled from the classifier output makes evaluation non-independent; cancellation, non-confirmation, and missing reference need separate records.
- **Pacing shortcuts:** Fixed time intervals, cues, stimulus differences, or different sessions can provide classification information unrelated to the target intention.
- **Repeated activation:** Overlapping positive windows without explicit event-formation rules may turn one intention into multiple commands.
- **Suppression cost:** Reducing FAR through very long refractory periods, strict gating, or frequent pauses may simultaneously lose availability and short-interval control.
- **Offline–online inconsistency:** Non-causal filtering, whole-segment normalization, or knowing the start and end in advance cannot directly represent real-time autonomous control.
- **Clinical extrapolation:** Results from healthy volunteers or a single paradigm cannot prove that target patients perform the same under fatigue, posture changes, and disease progression.

The above limitations are organized from continuous control research, idle-state controls, and performance-reporting principles (Townsend et al., 2004, IEEE TNSRE; Yong et al., 2012, J Neuroeng Rehabil; Pereira et al., 2021, J Neural Eng; Thompson et al., 2014, J Neural Eng). For silent control without an independent subjective reference, it remains necessary to make explicit that intention states can only be inferred through operational definitions and evidence.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Mason & Birch, 2000, IEEE TBME) | S. G. Mason & G. E. Birch. A brain-controlled switch for asynchronous control applications | IEEE Trans Biomed Eng 47:1297–1307 | [DOI](https://doi.org/10.1109/10.871402) | Original study | Abstract: asynchronous switch and offline hit/FPR; counting denominator not verified in full text. |
| (Townsend et al., 2004, IEEE TNSRE) | George Townsend, Bernhard Graimann & Gert Pfurtscheller. Continuous EEG classification during motor imagery—simulation of an asynchronous BCI | IEEE Trans Neural Syst Rehabil Eng 12:258–265 | [DOI](https://doi.org/10.1109/TNSRE.2004.827220) | Original method study | Abstract: continuous analysis, dwell, and refractory; simulation rather than natural closed loop. |
| (Fatourechi et al., 2008, J Neural Eng) | Mehrdad Fatourechi, Rabab K. Ward & Gary E. Birch. A self-paced brain-computer interface system with a low false positive rate | J Neural Eng 5:9–23 | [DOI](https://doi.org/10.1088/1741-2560/5/1/002) | Original study | Abstract: multiple neural phenomena, classifier combination; full-text parameters not elaborated. |
| (Yong et al., 2012, J Neuroeng Rehabil) | Xinyi Yong, Mehrdad Fatourechi, Rabab K. Ward & Gary E. Birch. Automatic artefact removal in a self-paced hybrid brain-computer interface system | J Neuroeng Rehabil 9:50 | [DOI](https://doi.org/10.1186/1743-0003-9-50); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3480939/) | Original study | Methods, Table 1, Discussion: IC/NC, hybrid keyboard, continuous pseudo-online evaluation, and artefact rejection. |
| (Zhang et al., 2015, Int J Neural Syst) | Dan Zhang, Bisheng Huang, Wei Wu & Siliang Li. An Idle-State Detection Algorithm for SSVEP-Based Brain-Computer Interfaces Using a Maximum Evoked Response Spatial Filter | Int J Neural Syst 25:1550030 | [DOI](https://doi.org/10.1142/S0129065715500306) | Original study | Abstract: multi-class idle, window-level and event-level results; online simulation. |
| (Pereira et al., 2021, J Neural Eng) | Joana Pereira, Reinmar Kobler, Patrick Ofner, Andreas Schwarz & Gernot R. Müller-Putz. Online detection of movement during natural and self-initiated reach-and-grasp actions from EEG signals | J Neural Eng 18(4) | [DOI](https://doi.org/10.1088/1741-2552/ac0b52) | Original study | Abstract and Discussion: self-initiated actions, eye-movement-only, resting controls; participants without motor impairment. |
| (Crell et al., 2025, Front Hum Neurosci) | Markus R. Crell, Kyriaki Kostoglou, Kathrin Sterk & Gernot R. Müller-Putz. A novel paradigm for fast training data generation in asynchronous movement-based BCIs | Front Hum Neurosci 19:1540155 | [DOI](https://doi.org/10.3389/fnhum.2025.1540155) | Original study | Abstract, event evaluation method, and Fig. 2: training versus self-paced testing, FP/min operating points; no universal threshold. |
| (Thompson et al., 2014, J Neural Eng) | David E. Thompson et al. Performance measurement for brain-computer or brain-machine interfaces: a tutorial | J Neural Eng 11:035001 | [DOI](https://doi.org/10.1088/1741-2560/11/3/035001) | Professional tutorial/workshop consensus | Abstract supports evaluation and reporting of discrete and continuous interfaces; formulas and examples in this node are explicitly marked operational restatements. |
