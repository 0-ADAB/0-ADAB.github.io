---
publish: true
type: method
title: "Error-Related Potential Detection Paradigm"
description: Establishes event-locked and asynchronous error-related EEG detection experiments by manipulating or recording perceivable error events, and validates neural detection and closed-loop error-correction effects.
aliases:
- Error-related potential detection paradigm
- ErrP detection paradigm
- Error-related EEG detection paradigm
review_status: needs_review
agent: GPT-6.2
---

# Error-Related Potential Detection Paradigm

> **One-sentence introduction:** The error-related potential detection paradigm (Error-related potential detection paradigm, ErrP detection paradigm) elicits or observes errors in behavior and feedback, records the related EEG responses, and tests whether error processing can be identified in a single event or during continuous operation, providing information for BCI validation, error correction, and adaptation (Ferrez & Millán, 2008, IEEE TBME; Chavarriaga et al., 2014, Front Neurosci).

## Quick Understanding

A user wants the cursor to move right, but the device moves it left. The researcher can record the electroencephalogram ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG) after the erroneous action is presented and test whether it contains an identifiable component different from feedback on a correct action. If a classifier can identify this difference after a single feedback, the system can use it to query the user, cancel the command, or adjust subsequent control parameters.

Errors in the experiment must have a clear meaning: the user makes a mistake, the interface misinterprets the user's intention, the observed external device behavior deviates from the goal, or feedback tells the user that a previous choice failed. These situations differ in reference time, perceptual conditions, and cognitive processes. Error-related potentials (Error-related potentials, ErrPs) are not a single waveform with a fixed time, fixed polarity, and presence only on errors; errors elicited in experiments are also not necessarily all perceived by participants (Chavarriaga et al., 2014, Front Neurosci; Nieuwenhuis et al., 2001, Psychophysiology).

Unlike actively sending commands through motor imagery, users can naturally produce error-related responses while monitoring the device, without having to specifically imagine a movement to express "incorrect." However, such responses usually arise after the relevant error has occurred or become perceivable, and cannot serve as a safety warning before all errors occur. Detection capability, the psychological meaning of error identification, and the actual benefit of automatic error correction need to be validated separately.

## Method Objectives and Applicable Conditions

### 1. Research Objects and Boundaries with Adjacent Nodes

| Object | Main question | Boundary of this node |
| --- | --- | --- |
| Error-related negativity (Error-related negativity, ERN/Ne) | What are the potential components near one's own response error? | Only the basic neurophysiology needed for paradigm design |
| Feedback-related negativity (Feedback-related negativity, FRN) | Feedback-locked response when an outcome or expectation violation is learned | Does not expand full reward and decision theory |
| Interaction error detection | Did the device perform an action the user did not expect? | One of the core paradigms of this node |
| Observation error detection | Can a user identify error processing when monitoring an external agent? | One of the core paradigms of this node |
| Asynchronous intention detection | When does the user want to issue a control command? | Event semantics differ from error-processing detection |
| Passive cognitive monitoring | Estimate cognitive states in natural tasks | ErrP is one source of event-related information among them |
| Reinforcement learning or automatic error correction | How to change subsequent decisions based on error feedback? | Only explains interface, evaluation, and risks; does not expand full algorithms |

"Error" is an outcome relative to the task goal, instruction, rule, or participant expectation, and is not equivalent to arbitrary abnormal EEG, arbitrary negative emotion, or movement failure. The output of an ErrP detector also cannot serve as the sole evidence of whether the user agrees with a system behavior. The above division is based on interaction-error research and the paradigm classification in reviews (Ferrez & Millán, 2008, IEEE TBME; Chavarriaga et al., 2014, Front Neurosci).

### 2. Inputs, Outputs, and Experimental Prerequisites

- Input: synchronized EEG or other applicable neural recordings; task goal, actual action, feedback events, and timestamps; optional eye tracking, EMG, kinematics, and subjective judgments.
- Reference: correct/error event labels obtained according to pre-specified rules, and, where necessary, error-awareness or expectation information.
- Output: single-trial error score, binary label, or error detection time during continuous operation; may further feed into error-correction strategies.
- Prerequisites: participants understand the task rules and have the opportunity to perceive the relevant error; event timing has sufficient precision; correct and error conditions can obtain independent references; detection input meets the declared online availability.
- Applicability limits: errors deliberately injected in the laboratory are usually clearer and more controllable, and do not represent all gradual, ambiguous, or semantically complex errors in natural interaction.

### 3. Distinguishing Objective Error, Error Awareness, and System Output

Let the target or expected command be $g_i$, the actual behavior $a_i$, and the error label given by the task rules $E_i$. For discrete commands, a simple definition is $E_i=\mathbf1[a_i\ne g_i]$. If multiple correct actions are allowed, define the permitted set $\mathcal A(g_i)$ and use $E_i=\mathbf1[a_i\notin\mathcal A(g_i)]$. Both definitions rely on clear task rules.

Also let $A_i$ denote whether the participant reports awareness of the error, and $D_i$ the detector output. $E_i,A_i,D_i$ are not equivalent:

| Case | Experimental treatment |
| --- | --- |
| Objective error and user aware | Supports studying the related neural response to an aware error |
| Objective error but user unaware | Retain the objective label and study awareness differences separately |
| Objectively correct but user believes it is an error | Retain the subjective–objective conflict and do not force it into an ordinary correct trial |
| Insufficient reference | Mark as unknown and avoid using model output to infer ground truth |
| Error detected but no correction executed | Distinguish detection, policy rejection, and final action |

Antisaccade studies show that ERN and Pe do not have the same relationship to error awareness; therefore "presence of ERN" cannot be interpreted directly as the participant consciously knowing the error (Nieuwenhuis et al., 2001, Psychophysiology).

## Basic Principles

### 1. Error Sources and Event-Locked Components

| Type | Main locking event | Common observation and interpretation |
| --- | --- | --- |
| Response ErrP | Actual erroneous response or related EMG onset | ERN/Ne is usually a frontocentral negative change near the response, which may be followed by Pe |
| Feedback ErrP | Presentation of feedback informing the action outcome | FRN is usually modulated by outcome and expectation about 200–300 ms after feedback |
| Interaction ErrP | Interface actually executes an output that does not match user expectation | May include multiple positive and negative components; response-ERN timing cannot be applied directly |
| Observation ErrP | Presentation of an erroneous behavior of an observed agent | Does not require the user to produce an erroneous action, but requires the corresponding task judgment |

The time ranges are typical phenomena summarized in the review, not a universal window for automatic detection. The difference wave of interaction errors in some experiments includes positive, negative, and positive components about 200 ms, 250 ms, and 320 ms after feedback; different paradigms, feedback types, and error discriminability can change peak times. The frontocentral distribution is related to performance-monitoring networks such as the medial frontal cortex and anterior cingulate cortex (Anterior cingulate cortex, ACC), but scalp potentials do not uniquely determine neural sources. Accurate source localization also depends on head models, inverse-problem assumptions, and additional validation (Chavarriaga et al., 2014, Front Neurosci, ErrPs and BMI-related discussion).

Gehring et al. found that under different speed and accuracy requirements, response-error-related activity changes and is related to corrective behavior. This provides original research evidence that error processing is modulated by task goals. Nieuwenhuis et al. further found in the antisaccade task that a relatively prominent Ne can be observed regardless of whether error awareness is reported, while Pe is more prominent in perceived errors. These results cannot be generalized to a single consciousness index for all ErrP components (Gehring et al., 1993, Psychol Sci; Nieuwenhuis et al., 2001, Psychophysiology).

### 2. Performance Monitoring, Conflict, and Expectation Violation

Error-processing research involves explanations such as conflict monitoring, reinforcement learning, and expectation violation. Some feedback-related responses depend not only on the correctness of the objective outcome but also on the relation between the outcome and expectation, value, or task importance. Different explanations may be supported under different task conditions; a single frontocentral negative wave cannot be used to assert that a specific psychological mechanism has been uniquely identified (Chavarriaga et al., 2014, Front Neurosci).

For example, let $V_i$ denote the participant's expected outcome value and $R_i$ the actual outcome value; a difference $\delta_i=R_i-V_i$ can be constructed as a mathematical example for analyzing expectation violation. This quantity requires an independently defined value or expectation model; it is not a physical measurement unit of scalp EEG, nor is it equivalent to dopamine activity directly measured from ErrP.

Errors in paradigms are usually infrequent, so error events may simultaneously be low-probability events. Low probability, salience, stimulus change, and attentional allocation may elicit other event-related responses. If all red feedback is labeled error and all green feedback correct, the classifier may exploit color-elicited signals; even if only EEG is used, that does not automatically prove it has identified error cognition. Experiments can cross-manipulate feedback appearance, occurrence probability, correctness, and expectancy, or test transfer across different error types.

### 3. Event Timeline and Reference Error

Let $t_{\mathrm{command}}$ be command issuance time, $t_{\mathrm{marker}}$ the software error marker, $t_{\mathrm{physical}}$ the time the actual erroneous behavior occurs, $t_{\mathrm{visible}}$ the time of the physical stimulus at which the user can perceive the error, $t_{\mathrm{aware}}$ the subjective awareness time, and $t_{\mathrm{det}}$ the detection output time.

These times usually do not coincide, and not all of them may be measurable. In particular, $t_{\mathrm{aware}}$ is not a quantity that can be determined directly from software timestamps. If the study uses the appearance of actual feedback as the reference, the detection latency is defined as

$$
L=t_{\mathrm{det}}-t_{\mathrm{visible}}.
$$

If the error-injection marker is used instead, the measured latency also includes the interval from injection to feedback appearance. In the robot experiment of Lopes-Dias et al., the mean interval from the calibration-phase software error marker to actual upward movement of the robot was measured as 0.210±0.004 s, and the reference was corrected using actual position information. In the online phase, this mean delay was used to estimate the error onset rather than assuming the marker is the moment the visible error occurs (Lopes-Dias et al., 2019, Sci Rep, Defining events).

For a display, a photoelectric sensor can verify frame appearance; for a robot, position or velocity logs can be used; for sound, the actual output can be recorded. It is advisable to save both program time and physical time, and report synchronization residuals and uncertainty. If subjective reporting requires a key press, it should be time-stamped separately from the target event so that the model cannot exploit the reporting action.

### 4. Estimation of Event-Related Potentials and Difference Waves

Let the continuous signal be $x_c(t)$, $c$ the channel, and the reference time of event $i$ be $t_i$. For a specified baseline interval $B$, one can compute

$$
X_{ic}(\tau)=x_c(t_i+\tau)-
\frac1{|B|}\sum_{b\in B}x_c(t_i+b).
$$

If $x$ is in μV, it remains in μV after baseline correction. Average separately by error and correct categories:

$$
\bar X_{c,E}(\tau)=\frac1{N_E}\sum_{i:E_i=1}X_{ic}(\tau),
\qquad
\bar X_{c,C}(\tau)=\frac1{N_C}\sum_{i:E_i=0}X_{ic}(\tau),
$$

$$
\Delta_c(\tau)=\bar X_{c,E}(\tau)-\bar X_{c,C}(\tau).
$$

The difference wave is the difference between conditional averages, not an error signal recorded independently of correct responses. Correct feedback may also produce responses such as P3. Differences between condition waveforms may come from cognitive differences or from different stimuli or movements, and therefore need to be interpreted together with paradigm controls.

Under ideal conditions of independent, zero-mean noise, the noise standard deviation of an $N$-trial average decreases as $1/\sqrt N$. Actual continuous EEG has temporal correlation, non-stationarity, and cross-trial dependence, so this law alone cannot estimate all experimental uncertainty. When there are few error trials, the noise in the error average is usually larger; it is advisable to report the number of valid trials per condition and participant-level waveform intervals. A significant difference in the group average does not guarantee single-trial identifiability in an individual.

### 5. Time-Domain and Time–Frequency Features

Time-domain features can be amplitudes within specified time windows across multiple channels, or certain pre-specified segment means, peaks, slopes, etc. For $M$ samples in the window $[a,b]$, one mean feature is

$$
f_{c,[a,b]}=\frac1M\sum_{j=1}^M X_{ic}(\tau_j).
$$

Peak features may be more sensitive to noise and timing offsets; selecting the time point with the largest difference on the test data and then reporting classification performance produces feature-selection bias. The original study by Lopes-Dias et al. used multichannel time-domain amplitudes and principal component analysis (Principal component analysis, PCA) for single-trial detection (Lopes-Dias et al., 2019, Sci Rep).

Error-related neural responses also include spectral modulation; for example, some studies observed increased θ activity and changes in β; time–frequency features may provide useful information in situations with large latency variability (Chavarriaga et al., 2014, Front Neurosci). Taking the windowed power of a band-passed signal as an example:

$$
P_{c,B}(\tau)=\frac1M\sum_{j=0}^{M-1}x_{c,B}(\tau-j)^2.
$$

Here sample index represents time; if the signal unit is μV, the power unit is μV². Event-related power change can be expressed as $10\log_{10}[P(\tau)/P_{\mathrm{base}}]$, requiring the reference power to be positive and consistently computed. This definition is a computational example, not a uniform ErrP frequency band, time window, or the feature implementation of a paper.

The averaged ERP contains components with phase stability relative to the event; computing power per trial first and then averaging can also reflect activity that is not necessarily phase-locked. Therefore "power of the averaged waveform" and "average of single-trial power" are not interchangeable.

### 6. Single-Trial Classification and Continuous Detection

Let the neural feature vector be $h_i\in\mathbb R^D$ and the binary label be error or correct. For linear discriminant analysis (Linear discriminant analysis, LDA), under the assumption that the two classes share covariance matrix $\Sigma$, the linear log-score of error relative to correct can be written as

$$
s(h)=w^\top h+b,\qquad
w=\Sigma^{-1}(\mu_E-\mu_C),
$$

$$
b=-\tfrac12(\mu_E^\top\Sigma^{-1}\mu_E-
\mu_C^\top\Sigma^{-1}\mu_C)+\ln(\pi_E/\pi_C).
$$

$\mu_E,\mu_C$ are training class means and $\pi_E,\pi_C$ model priors. If the number of features is large relative to the number of samples, the sample covariance may be singular or unstable to estimate. Shrinkage estimation can be used, for example

$$
\Sigma_\lambda=(1-\lambda)\widehat\Sigma+
\lambda\frac{\operatorname{tr}(\widehat\Sigma)}{D}I,\quad0\le\lambda\le1.
$$

These are mathematical examples of LDA and shrinkage; the specific shrinkage target and parameter estimation need to be documented according to the actual implementation. Lopes-Dias et al. used PCA and shrinkage LDA; this formula should not be regarded as having verified all their software configurations.

In event-locked detection, the external feedback event $t_i$ is known at inference time, so a score can be computed from a specified post-stimulus window and a single decision given. In asynchronous detection, the system does not receive the true error onset; instead it extracts a historical window every $h$ seconds along the duration axis:

$$
h_t=\phi(X_{[t-W,t]}),\qquad
s_t=f_\theta(h_t).
$$

When $s_t$ reaches a threshold, a detection can be output according to persistence criteria, refractory periods, hysteresis, or other event-generation rules. Negative examples for the asynchronous task include continuously correct operating periods, not only pre-selected correct event segments. The 2019 continuous robot experiment of Lopes-Dias et al. explicitly separated calibration events from online asynchronous detection, providing original evidence for this design.

## Implementation Workflow and Key Parameters

### 1. Select an Error-Elicitation Task According to the Research Objective

| Task | Way errors are produced | Label source and specific risks |
| --- | --- | --- |
| Choice reaction / Flanker | Participant makes an erroneous response | Stimulus rules and actual response; number of errors not directly controlled |
| Antisaccade | Failure to suppress reflexive eye movement toward the stimulus as instructed | Eye-movement recording and awareness report; ocular artifact contamination must be handled |
| Feedback judgment | Shows success or failure of a previous choice | Independent actual outcome and feedback; true errors must be distinguished from false feedback |
| Simulated BCI interaction | Interface executes a command not matching the goal with a given probability | Goal, injection marker, and actual action; not equivalent to real neural-master-control errors |
| External agent supervision | Observe an agent execute a correct or erroneous path | Path rules and goal; participant does not control the device |
| Real BCI discrete selection | Use the primary decoder to produce a character or direction, then detect errors | Specified target or independent user confirmation; natural errors may correlate with task difficulty |
| Continuous control | Trajectory deviation, stopping, or other anomalies at unpredictable times | Actual state and reference; when the error becomes perceivable must be verified |

Response/antisaccade errors have original studies by Gehring et al. and Nieuwenhuis et al.; simulated interaction and external agent supervision have studies by Ferrez, Chavarriaga, et al.; continuous tasks are seen in Lopes-Dias et al. The specific experimental forms in the table are design synthesis based on the corresponding evidence, and not every task has the same decoding performance.

### 2. Error Types, Probabilities, and Randomization

Before the experiment, one must specify the operational definition of errors, target categories, occurrence timing, and the evidence participants can observe. It is advisable to distinguish:

- Direction or character errors: actual output does not match the specified target.
- Magnitude or velocity errors: direction may be correct but exceeds the allowed movement range.
- Stopping, omission, or delay: expected behavior is not executed within the allowed time.
- Unexpected but correct outcomes: there is a significant or rare change, but no task rule is violated.
- Outcomes the user cannot confirm: reference is uncertain and cannot be forced into a category.

Controllable injected errors can increase error sample size and reproducibility, but changing error probability may also change user expectations. Save planned and actual error proportions, per-category random seeds, error distribution across blocks, limits on adjacent errors, and whether participants know the occurrence probability. Natural-error data and injected-error data can be used in different training stages, but their sources and generalization should be reported separately.

A recommended control experiment is to balance movement direction and correctness. For example, with 50% left and right targets and correct and error feedback arranged within each target direction, the same actual movement direction can appear in both correctness conditions. This reduces the possibility that the model only identifies left/right stimulus direction, but eye position, spatial position, speed, and target difficulty still need to be checked. For error rarity, additional rare-correct or common-error conditions can test surprise-related effects; not all studies are required to use the same proportions.

### 3. Temporal Organization of Discrete Interaction Paradigms

A reproducible trial can include:

1. Display the target or allow the user to select the target, and save an independent reference.
2. Provide preparation time and record the task cue.
3. The primary controller outputs, or a simulated controller selects, an action.
4. Actually present the device action/character feedback and record the real presentation timestamp.
5. Retain enough time to obtain the target neural response; allow or delay user report according to the research purpose.
6. If closed-loop error correction is used, record the original command, detection, and corrective behavior.
7. Wait an appropriate interval before the next trial.

The post-feedback correct/error detection window cannot be applied unconditionally to a self-response error-locked signal. Too-short event intervals may cause the previous error, corrective action, next cue, and ERP to overlap. The distribution of actual event intervals should be registered, not just one mean trial duration.

In tasks where the user performs a cognitive evaluation, a post hoc report of whether the error was perceived can be requested; if the report overlaps with the primary ErrP window, a dedicated control, delayed report, or exclusion of report-related time from model input is needed. Reporting may change task processing, so experiments with and without reporting cannot be fully equated.

### 4. Error Onsets and Negative Examples in Continuous Paradigms

Continuous tasks should retain the complete control trajectory and use independent physical events to determine the start of the error or the perceivable change. A correct run may have no natural transient timestamp, so a virtual reference matching error expectation, task stage, and movement conditions can be selected during calibration; however, this reference does not represent an actual correct feedback event.

Lopes-Dias et al. used robot motion stopping and moving upward as errors, computed calibration onsets from position changes, and set virtual onsets for correct trials to obtain comparison segments. Online testing continuously slid the window without providing the classifier the true error onset (Lopes-Dias et al., 2019, Sci Rep). This scheme cannot be applied directly to semantic errors without obvious action changes, such as text-meaning errors, which may require another independent reference.

If a continuous deviation gradually accumulates, one can define separately:

$$
e(t)=\|p(t)-r(t)\|,\qquad
t_{\rho}=\inf\{t:e(t)\ge\rho\},
$$

where $p(t),r(t)$ are actual and reference positions and $\rho$ is the tolerated distance. If instantaneous noise is to be avoided, a duration above threshold can also be specified. This is a constructed example of a geometric error event; $t_\rho$ is an engineering threshold onset, not the participant's true awareness time. Boundaries, allowed lag, and non-target movement conditions should be specified in advance.

### 5. Event Log and Annotation Conventions

It is advisable to use an independent event table to save raw behavioral and device evidence, and then generate training labels. The following table is a constructed time-series example, not human study data.

| Time (s) | Event | Label or description |
| ---: | --- | --- |
| 8.000 | target\_shown | Target: right |
| 10.000 | command | User goal-related command |
| 10.100 | error\_injected | Device set to left |
| 10.150 | feedback\_visible | Actual visible error feedback |
| 10.600 | errp\_detected | Detector output |
| 10.680 | correction\_requested | Policy layer requests correction |
| 11.200 | user\_report | User confirms error |

In this example, the detection latency relative to visible feedback is 450 ms, and relative to the error-injection marker it is 500 ms. The two cannot be mixed. The user report is subjective evidence independent of the model, but it does not mean 11.200 s is when awareness occurred.

Minimal log fields should include `participant`, `session`, `trial`, `event_id`, `target`, `command`, `actual_action`, `error_type`, `objective_error`, `aware_report`, `marker_time`, `physical_time`, `reference_source`, `signal_quality`, `classifier_score`, `decision_time`, `correction_result`, and version. Keep missing values for unknown reference; using detection scores to fill true labels is prohibited.

### 6. Neural Acquisition, Artifact Control, and Time Locking

| Parameter | Unit or format | Items to determine |
| --- | --- | --- |
| EEG channels and reference | electrode positions, reference scheme | frontocentral and other regional coverage, device limitations |
| Sampling rate and synchronization | Hz, ms | precision of stimulus and actual movement timing |
| Filtering and resampling | Hz, order | phase, group delay, real-time feasibility |
| Baseline and analysis window | ms or s | corresponding event type, whether affected by the previous event |
| EOG, eye tracking, EMG | channels and devices | annotation and control of eye-movement/motion confounds |
| Number of error and correct trials | trials | valid samples, randomization, and imbalance |
| PCA, features, or model | dimensions, parameters | fit on the training set only |
| Feedback and error type | category, location, intensity | actual perceptual conditions and comparability |
| Detection threshold and event generation | score, s | locked or asynchronous, repeated outputs |
| Evaluation matching window | s | consistent with the primary endpoint |

Moving stimuli and user correction may produce differences in eye movements and EMG, especially when feedback direction correlates with correctness. It is advisable to use synchronized EOG/eye-tracking baselines, balance direction, limit or record reporting actions, and compare performance before and after artifact removal (Chavarriaga et al., 2014, Front Neurosci, Confounds discussion).

Real-time detection must distinguish offline filtering used for physiological waveform display from causal processing used for prediction. Bidirectional filtering, centered windows, and whole-trial normalization can use future data; if these methods are used, results should be honestly labeled offline rather than claiming the same online latency. The 2019 experiment of Lopes-Dias et al. used a 1–10 Hz fourth-order causal Butterworth filter, showing that causal processing can be used in actual continuous detection; this is not a uniform frequency-band recommendation.

### 7. Data Splitting and Detector Training

First split by participant, original trial, or session, and then extract time windows. In continuous tasks, adjacent sliding windows are highly overlapping; they cannot be randomly shuffled and then treated as independent training and test sets. PCA, normalization, artifact models (if fitting is needed), feature selection, class weights, and probability calibration must all consider the data range used for fitting.

It is advisable to establish three evaluations in sequence:

- Independent trials within the same session: test basic single-trial distinguishability.
- Different sessions and different error manifestations: test across-day and cross-task transfer.
- Continuous online operation: test complete trials and actual error correction under a fixed detection configuration.

If training data artificially balance errors and correct trials while the deployed error rate is clearly lower, prior differences need to be handled. In the ideal case where the model is already calibrated and only the class prior changes while class-conditional feature distributions remain unchanged, the trained posterior $q$ can be converted to the deployed posterior $q'$:

$$
\operatorname{logit}q'=\operatorname{logit}q+
\operatorname{logit}\pi_{\mathrm{deploy}}-
\operatorname{logit}\pi_{\mathrm{train}},
$$

where $\operatorname{logit}p=\ln[p/(1-p)]$. If error type, user, or feedback conditions change, class-conditional distributions may also change, and this formula cannot guarantee calibration validity. The actual operating point should be determined in independent data similar to deployment.

## Performance Evaluation and Quality Control

### 1. Separate Physiological Distinguishability from Single-Trial Detection

Physiological analysis can report error/correct average waveforms, difference waves, pre-specified window mean amplitudes, latencies, time–frequency power, and spatial distributions. Multi-electrode, multi-time-point, and multi-band tests need multiple-comparison control or explicit exploratory analysis. Participants are one of the basic units of group inference; each highly correlated sampling point is not treated as an independent human sample.

Single-trial detection requires independent training and testing. Let error be positive and correct be negative:

$$
TPR=\frac{TP}{TP+FN},\quad
TNR=\frac{TN}{TN+FP},\quad
BA=\frac{TPR+TNR}{2}.
$$

When error classes are few, also report precision, recall, the confusion matrix, ROC-AUC, and, where necessary, precision–recall curves. The accuracy of the majority correct-class baseline may be high; overall accuracy cannot prove error detection capability.

Constructed example: of 1000 commands, 50 are errors; if error sensitivity is 80% and correct specificity is 90%, then TP=40, FN=10, TN=855, FP=95. Accuracy is 89.5% and balanced accuracy is 85%, but the positive predictive value of an error alarm is only 40/135≈29.6%. This shows that in a low-error-rate environment, many error-correction triggers may target commands that were originally correct.

### 2. Event-Level Scoring of Asynchronous Detection

In continuous recordings, each detection time must be matched one-to-one with an independent error onset. A valid relation can be defined as

$$
0\le t_{\mathrm{det},j}-t_{\mathrm{error},i}\le W_{\mathrm{match}},
$$

where $W_{\mathrm{match}}$ is in seconds. This example allows only post-error detection; if the protocol allows a small negative offset to cover reference error, its basis must be stated. When the tolerance windows of adjacent errors overlap, matching rules should be pre-specified to prevent one detection from being counted for multiple events.

The following should be reported separately:

- Number of reference errors, number of matched errors, and miss rate.
- Proportion of correct trials with no error detection at all.
- Number of unmatched detections per minute of continuous valid non-error time.
- Distribution of true-positive detection latencies, repeated triggers, and false detections before error occurrence.
- Proportion of time the device was unavailable and reference could not be obtained.

In the calibration phase of Lopes-Dias et al. (2019), a TP for an error trial was defined as no detection before the onset and at least one detection within 1.5 s after the onset; in the online phase, to account for secondary error-related potentials, this was relaxed to no detection before the onset and at least one detection after the onset. In both phases, TN required no detection during the entire correct trial. Therefore their online TPR/TNR cannot be directly interchanged with per-sliding-window sensitivity or fixed 1.5 s event-detection results (Lopes-Dias et al., 2019, Sci Rep, Threshold and Online ErrP detection).

### 3. Thresholds, Refractory Periods, and False-Alarm Exposure Time

A high AUC of an event-locked model does not guarantee low false alarms during continuous operation. If a classification output is produced every 0.05 s, there are 1200 decision windows per minute; even with a window-level FPR of 0.5%, this corresponds to an expected number of about 6 positive windows/min. Positive windows may cluster into fewer events or recur after a refractory period, so the alarm rate must be computed according to the actual event-generation rules.

For a specified application, threshold $\theta$ and refractory period $r$ can be selected on a validation set:

$$
\max_{\theta,r}TPR_{\mathrm{event}}
\quad\text{subject to}\quad
FAR\le F_{\max},\quad
L_{95}\le L_{\max}.
$$

where $FAR$ is events/min per the declared non-error exposure, and $L_{95}$ is the 95th percentile of hit-event latency. If all constraints cannot be met, infeasibility should be reported. Threshold selection, matching windows, and deactivation rules must not be repeatedly tuned on the test set and then still reported as independent validation performance.

### 4. Can Error Detection Improve Primary BCI Performance?

Let the primary controller command accuracy be $p$, ErrP detection error sensitivity $s$, and correct specificity $c$. If a simple strategy is used that rejects upon detecting an error and accepts otherwise, then after one attempt:

$$
P(\mathrm{correct\,accepted})=pc,
$$

$$
P(\mathrm{wrong\,accepted})=(1-p)(1-s),
$$

$$
P(\mathrm{rejected})=p(1-c)+(1-p)s.
$$

The proportion of accepted commands that are correct is

$$
P(C\mid\mathrm{accepted})=
\frac{pc}{pc+(1-p)(1-s)}.
$$

This formula takes $s,c$ as actual probabilities conditional on the corresponding primary-control outcome; rejection does not automatically correct an error. Constructed example: $p=0.9,s=0.8,c=0.9$, then correct acceptance is 81%, wrong acceptance 2%, rejection 17%, and the correct rate among accepted commands is about 97.6%. Although the accuracy of accepted commands is higher than the original 90%, the rate of correct output per attempt drops from 90% to 81%; retry time after rejection also needs to be considered.

Under the further assumptions that each retry is independent and identically distributed, a retry always occurs after rejection, and each attempt takes fixed time $T$, the expected number of attempts until acceptance is $1/[pc+(1-p)(1-s)]$. If a wrong acceptance can no longer be changed, feedback delay is large, or users adjust strategy, this simplified model no longer describes the real process. The above is an engineering example derived from conditional probabilities, not an observed BCI effect. The review notes that ErrP error correction and learning place different demands on classification quality and interaction cost (Chavarriaga et al., 2014, Front Neurosci).

### 5. Cost-Sensitive Error-Correction Decisions

If the model outputs a calibrated error probability $q$, the cost of accepting an error is $C_E$, and the cost of rejecting a correct command is $C_R$, temporarily ignoring the costs of rejecting errors and accepting correct commands, the expected loss of accepting is $qC_E$ and that of rejecting is $(1-q)C_R$. Under this simplified condition, the rejection threshold is

$$
q>\frac{C_R}{C_E+C_R}.
$$

This is a constructed expression from decision theory, not an actual clinical operating point. For text input, confirmation and retry may carry lower risk but reduce speed; for physical assistive devices, erroneous actions and erroneous cancellation may both carry risk. Actual strategies should also consider confirmation cost, actuator safety constraints, reversible user operations, and model uncertainty, and cannot aim only at maximizing classification accuracy.

If ErrP is used as a reinforcement-learning signal, neural error scores, true environmental rewards, and policy actions need to be further distinguished. Model errors or changes in the feedback distribution may introduce bias, so the safety and effectiveness of online learning need independent validation and cannot be inferred from training-set ErrP accuracy.

### 6. Recommended Controls and Closed-Loop Endpoints

| Control | Question to be tested |
| --- | --- |
| Vision/direction/event-time prediction only | Does classification exploit task scheduling rather than error-related neural information? |
| Eye movement or EMG prediction only | Is there an action-related shortcut? |
| Rare correct and common error | Can erroneousness and rarity be distinguished? |
| Perceived and unperceived errors | Difference between objective error labels and awareness-related signals |
| Train on injected errors, test on natural errors | Transfer to real primary BCI errors |
| Locked detection and continuous detection | Effect of availability of true error timing |
| No automatic correction and automatic correction | End-to-end task effect and correction cost |
| Real correction and shadow output without execution | Difference between detection performance and user behavior after intervention |

These are validation recommendations organized from error-monitoring literature and actual closed-loop research; they do not mean all studies have executed all conditions. Closed-loop studies should report the final number of correct commands, number of correct commands canceled, number of user corrections, total task time, task completion rate, and user experience. Only when error correction actually changes device behavior and is independently evaluated can a real error-correction benefit be claimed; shadow mode can verify only detection and policy simulation.

## Relationship to Brain–Computer Interfaces

ErrP can serve as an auxiliary information channel that provides error-processing-related feedback on the primary interface's output without requiring the user to generate an additional explicit neural command. Its main uses include:

- Command rejection, confirmation, and retry in discrete spelling or direction control.
- Deviation detection in external agent supervision and shared control.
- Adjusting subsequent strategies based on the user's neural evaluation of device behavior.
- Detecting anomalies that have occurred and are perceivable by the user during continuous movement.

Ferrez and Millán demonstrated that interaction errors in a simulated BCI can be detected at the single-trial level; Chavarriaga and Millán further studied a supervision setting without device control; Lopes-Dias et al. demonstrated the feasibility of online asynchronous detection during continuous robot control (Ferrez & Millán, 2008, IEEE TBME; Chavarriaga & Millán, 2010, IEEE TNSRE; Lopes-Dias et al., 2019, Sci Rep).

These results do not mean that ErrP can replace independent device safety monitoring, nor that the system can determine from an error response all the alternative commands the user truly wants. In multiclass tasks, "the current output is wrong" usually does not uniquely specify which output is correct. Automatic error correction needs additional information from primary-model candidates, task constraints, or user confirmation.

## Representative Studies and Reproducibility Information

### Gehring et al. (1993) and Nieuwenhuis et al. (2001): Response Errors and Awareness

The choice-reaction study of Gehring et al. manipulated speed and accuracy requirements and observed that error-related activity was influenced by task demands and related to compensatory behavior. Nieuwenhuis et al. used an antisaccade task and recorded both correctness and subjective judgment, finding that unperceived errors could still be accompanied by a prominent Ne, whereas Pe depended more on reported awareness. These two studies provide experimental-psychology and ERP-mechanism evidence and do not provide BCI closed-loop performance metrics. This node verified the published abstracts and the full PubMed abstract of the latter; it does not fill in unverified participant numbers, filtering, or absolute amplitudes (Gehring et al., 1993, Psychol Sci; Nieuwenhuis et al., 2001, Psychophysiology).

### Ferrez and Millán (2008): Error Feedback in Simulated Brain–Computer Interaction

Five healthy participants performed simulated human–computer interaction, studying the case where errors come from interface output rather than the participant making an erroneous action. The original abstract reports that when classifiers were built using data collected up to about 3 months earlier, the mean recognition rates for correct and error trials were 83.5% and 79.2%, respectively. These are single-trial recognition rates for each class, not false detections per minute in continuous monitoring, nor a combined accuracy for the two classes. This study supports the feasibility of interaction errors and detection across time, but the original abstract is insufficient to confirm all stimulus, training, and online feedback configurations; this article does not derive a universal window from it (Ferrez & Millán, 2008, IEEE TBME).

### Chavarriaga and Millán (2010): Observation of an External Agent Without Control

The study recorded EEG error-related responses while observing the performance of an external autonomous agent, and discussed their potential use in brain–computer interaction and learning. This paradigm differs from interaction errors where the user controls the agent and the interface subsequently misinterprets commands. The published abstract supports this task and research purpose; this article does not treat mixed performance fields displayed in the database as results of the original paper.

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]] entry points:

- [Original paper](https://doi.org/10.1109/TNSRE.2010.2053387)
- [MOABB BNCI2015\_013 data interface description](https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2015_013.html)
- [NEMAR nm000168 data record](https://doi.org/10.82901/nemar.nm000168)

The MOABB documentation states that the data contain 6 participants, 64 channels, and 512 Hz; the original BNCI release structure is two files per person, with 10 blocks per file, and the current loader represents each block as an independent session, so the 20 sessions in the interface cannot be interpreted as 20 independent acquisition days. When using the data, cross-day validation should be organized by original file or true acquisition session, not inferred only from loader field names. The NEMAR v1.0.2 entry notes a CC-BY-NC-ND-4.0 license, and reuse must comply with the data rights statement; this node did not download or execute the data interface (Chavarriaga & Millán, 2010, IEEE TNSRE; MOABB, BNCI2015\_013; NEMAR, v1.0.2, nm000168).

### Lopes-Dias et al. (2019): Asynchronous Detection During Continuous Robot Control

| Item | Verified study configuration |
| --- | --- |
| Participants | 15 |
| Main task | Continuous control of a robotic arm to a target using the right hand; primary control is not neural decoding |
| Injected errors | 30% of trials interrupt control and make the robotic hand move upward |
| Calibration reference | Onset of upward movement determined from actual robotic-arm position; virtual onsets set for correct trials |
| Preprocessing | eye-movement/blink handling, 1–10 Hz fourth-order causal filtering |
| Model training | 450 ms window starting 300 ms after the reference onset, 61-channel amplitude, PCA retaining 99% variance, shrinkage LDA |
| Threshold | asynchronous cross-validation 2×5 folds on calibration data, search of 41 thresholds; selected by the product of smoothed TPR and TNR |
| Online results | mean TPR 70%, mean TNR 86.8% |
| Correction behavior | valid detection after an error can restore robotic-arm control; false positives in correct trials are not shown to the user |

The original online criterion is more relaxed than in the calibration phase, and false positives in correct trials did not lead to actual erroneous corrections; therefore the results are evidence of feasibility of online detection and a specific recovery mechanism, not a complete measurement of the error-correction benefit when all error outputs are actually executed. Nor can it be claimed on this basis that users completed continuous robot movement by pure brain control.

Verification locations: Trials, Defining events, Train an ErrP classifier, Threshold, and Online ErrP detection in Methods; Results and Abstract. Data can be obtained from the corresponding author upon reasonable request; this article did not actually download or reproduce them (Lopes-Dias et al., 2019, Sci Rep).

### Lopes-Dias et al. (2021): Participants with Spinal Cord Injury and a Generic Classifier

The original study examined the online asynchronous detection of ErrP in participants with spinal cord injury using a generic classifier, providing a relevant research entry point for cross-participant and target-user validation. The formal bibliographic record and abstract confirm the study's participants and methodological aim; the current access obtained only limited abstract content and did not verify full sample, calibration requirements, or performance values, so no claim is made that the generic classifier reaches a specific clinical performance (Lopes-Dias et al., 2021, J Neural Eng).

## Applicability Limitations and Failure Conditions

- **Error not perceived:** An objective system error does not guarantee that the participant notices or understands the error; subjective state cannot be uniquely determined by the error label.
- **Non-specific components and mechanisms:** Conflict, expectancy, rarity, value, sensory stimulation, and movement may jointly alter event-related activity.
- **Reference error:** Deviations among the software error marker, actual action, feedback appearance, and subjective awareness change the waveform and detection latency.
- **Artifacts and condition shortcuts:** Eye movements, reporting, body movement, and color or direction may provide unintended classification cues.
- **Generalization of artificial errors:** Clear, discrete injected errors do not cover semantically complex or gradual errors in natural use.
- **Low error base rate:** Even with high specificity, falsely rejecting correct commands may still cause substantial interaction cost.
- **Dependence of asynchronous scoring:** Matching windows, handling of repeated detections, and refractory periods affect event counts; complete conditions must be reported.
- **Closed-loop intervention bias:** If false detections are not actually executed and correction is allowed only for true errors, the complete automatic error-correction effect under ground-truth-free conditions cannot be estimated on this basis.
- **Clinical and safety boundaries:** Differences in perception, cognition, and recording quality of target patients require dedicated evaluation; ErrP is usually a post-error response and should not replace independent physical protection.

The above is organized from original interaction and asynchronous detection studies and the limitations in reviews (Chavarriaga et al., 2014, Front Neurosci; Lopes-Dias et al., 2019, Sci Rep). The mathematical examples, log structure, and cost-sensitive rules in this article are checkable design recommendations, not a uniform ErrP standard or a validated configuration of any clinical system.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Gehring et al., 1993, Psychol Sci) | William J. Gehring, Brian Goss, Michael G. H. Coles, David E. Meyer & Emanuel Donchin. A Neural System for Error Detection and Compensation | Psychological Science 4:385–390 | [DOI](https://doi.org/10.1111/j.1467-9280.1993.tb00586.x) | Original human study | Published abstract: error monitoring, speed–accuracy demands, and compensation; not BCI. |
| (Nieuwenhuis et al., 2001, Psychophysiology) | Sander Nieuwenhuis et al. Error-related brain potentials are differentially related to awareness of response errors: Evidence from an antisaccade task | Psychophysiology 38:752–760 | [DOI](https://doi.org/10.1111/1469-8986.3850752); [Abstract](https://pubmed.ncbi.nlm.nih.gov/11577898/) | Original human study | Abstract: antisaccade, awareness, and Ne/Pe differences; not generalized to all interaction errors. |
| (Ferrez & Millán, 2008, IEEE TBME) | Pierre W. Ferrez & José del R. Millán. Error-related EEG potentials generated during simulated brain-computer interaction | IEEE Trans Biomed Eng 55:923–929 | [DOI](https://doi.org/10.1109/TBME.2007.908083) | Original human study | Abstract: simulated interaction, 5 participants, single-trial recognition, and cross-time data; methods not fully verified. |
| (Chavarriaga & Millán, 2010, IEEE TNSRE) | Ricardo Chavarriaga & José del R. Millán. Learning from EEG error-related potentials in noninvasive brain-computer interfaces | IEEE TNSRE 18:381–388 | [DOI](https://doi.org/10.1109/TNSRE.2010.2053387) | Original human study | PubMed abstract: external agent supervision and learning use; full values not verified. |
| (Chavarriaga et al., 2014, Front Neurosci) | Ricardo Chavarriaga, Aleksander Sobolewski & José del R. Millán. Errare machinale est: the use of error-related potentials in brain-machine interfaces | Front Neurosci 8:208 | [DOI](https://doi.org/10.3389/fnins.2014.00208) | Professional review | Sections on ErrP components, confounds, interaction, and continuous detection; not a single mechanism or operating-point standard. |
| (Lopes-Dias et al., 2019, Sci Rep) | Catarina Lopes-Dias, Andreea I. Sburlea & Gernot R. Müller-Putz. Online asynchronous decoding of error-related potentials during the continuous control of a robot | Sci Rep 9:17596 | [DOI](https://doi.org/10.1038/s41598-019-54109-x); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6879530/) | Original human study | Abstract, Trials, Defining events, classification and threshold methods: continuous online operation, evaluation differences, and correction limitations. |
| (Lopes-Dias et al., 2021, J Neural Eng) | Catarina Lopes-Dias et al. Online asynchronous detection of error-related potentials in participants with a spinal cord injury using a generic classifier | J Neural Eng 18:046022 | [DOI](https://doi.org/10.1088/1741-2552/abd1eb) | Original human study | Bibliographic record and limited abstract: SCI, generic classifier, and online asynchronous study; specific performance not verified. |
| (MOABB, BNCI2015\_013) | Mother of All BCI Benchmarks. moabb.datasets.BNCI2015\_013 | Online interface documentation, verified 2026-12-09 | [Official documentation](https://moabb.neurotechx.com/docs/generated/moabb.datasets.BNCI2015_013.html) | Official software documentation | Data interface and block/session representation; not an acquisition-day definition; loader not executed. |
| (NEMAR, v1.0.2, nm000168) | Ricardo Chavarriaga & José del R. Millán. BNCI 2015-013 Error-Related Potentials dataset | NEMAR v1.0.2, 2026 | [Data DOI](https://doi.org/10.82901/nemar.nm000168); [Catalog](https://nemar.org/dataset/nm000168) | Database record | Data source, version, and license; files not downloaded for verification; mixed performance fields in the catalog not used. |
