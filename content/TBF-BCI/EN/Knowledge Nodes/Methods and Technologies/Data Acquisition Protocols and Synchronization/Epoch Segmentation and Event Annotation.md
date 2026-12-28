---
publish: true
aliases:
  - Epoching
  - Trial segmentation
  - Event annotation
  - Event-related segmentation
  - Event labeling
  - Epoch extraction
title: Epoch Segmentation and Event Annotation
description: Construct trials and analysis windows from continuous neural recordings according to verified events, states, and temporal rules, and specify sampling indices, annotation semantics, baselines, event overlap, missing-value handling, independent data splits, and online availability.
created: 2026-12-19T06:26:14.990Z
---

# Epoch Segmentation and Event Annotation

> **One-sentence introduction:** Epoch segmentation and event annotation organize continuous neural signals into analysis units with a clear time zero, extent, label, and quality information according to experimental events, behavioral states, or temporal rules, and ensure that these units can be traced back to the original recording; segmentation rules and label semantics directly affect the validity of neuroscience inference and brain-computer interface (BCI) decoding (Robbins et al., 2021, NeuroImage; MNE-Python, 1.13.2, Epochs).

## Quick Understanding

A motor imagery experiment may first cue the subject to prepare, then present a left-hand or right-hand imagery cue, followed by execution and rest phases. The recording software obtains a long continuous signal and several event codes. Analysts may cut a segment of signal around each cue, or extract multiple consecutive windows from the execution state. But an experimental trial, an analysis epoch, and a decoding window are not always the same object: one trial may contain multiple stimuli, multiple events, and multiple overlapping windows, or may fail to yield any valid window because of recording gaps.

Event annotation should state the meaning of the event itself, when it happens, how long it lasts, and where it comes from, rather than merely assigning a class number to each array. For example, "cue to imagine the left hand" is a task instruction and does not equal having independently observed that the subject actually imagined the left hand. Correct segmentation and annotation should preserve this distinction and should also keep records of failed segmentations, rejected segments, and uncertain labels, so that the analysis object is not quietly changed.

## Method Objectives and Applicable Conditions

### 1. Inputs, Outputs, and Object Hierarchy

Inputs include raw or explicitly preprocessed continuous neural recordings, sampling clocks, valid intervals, event and behavioral logs, task design, event dictionaries, and quality annotations. Outputs may be trial tables, fixed-length epoch tensors, variable-length state segments, sliding-window feature inputs, and the corresponding time coordinates, labels, original recording indices, and rejection records.

| Object | Operational definition | Main limitation |
| --- | --- | --- |
| Event | An experimental or behavioral event occurring at a definite time, or a transition marker of an event phase | Not necessarily a complete trial |
| Annotation | A description of a point event or sustained interval and its meaning | May denote a quality issue rather than a task label |
| Trial | One task unit defined by the experimental design | May contain multiple stimuli, responses, and feedback |
| Epoch | A signal segment cut around a specified event or temporal rule | May cross trial boundaries and must be declared |
| Window | A time range used for statistics or prediction | May overlap and is not necessarily independent |
| Label | Supervisory information about task category, behavior, or goal | Must specify whether it is a true measurement, a proxy, or a model prediction |
| Group ID | Membership in a person, session, trial, or original recording | Used to prevent dependent samples from leaking across sets |

(Robbins et al., 2021, NeuroImage; BIDS, 1.11.2, Events; MNE-Python, 1.13.2, Epochs)

This node does not cover hardware trigger generation and multi-device clock mapping themselves; those belong to event triggering and timestamp synchronization and multimodal data synchronization. Bad-channel detection and artifact repair belong to adjacent quality-control nodes. The focus here is how acquired events and quality information are converted into computable, auditable trials and labels.

### 2. Segmentation Objects for Different BCI Tasks

| Paradigm | Typical analysis unit | Label source and issues |
| --- | --- | --- |
| Cue-based MI | Cue-locked epoch or task execution window | Instructions such as left/right hand are intention proxies; the actual strategy is unknown |
| P300 | Single-stimulus epoch; multiple stimuli form one target selection | Target/non-target is determined by the preset goal and stimulus identity; selection-level membership must be retained |
| SSVEP | Fixed window or online sliding window after stimulus onset | Target frequency, phase, and candidate set must be explicit |
| ErrP | Epoch around the actual feedback event | Correct/error should be defined by an independent task outcome or a specified reference |
| Continuous intracortical decoding | Continuous time bins, history windows, movement trajectory segments | Behavioral measures such as velocity and position, and neural-behavioral lag |
| Autonomous/asynchronous control | Intention and non-control states in a continuous time stream | Unknown, cancellation, rest, and transitions cannot be merged unconditionally |

The table is an operational classification of experimental designs, not a recommendation for a uniform time window. Each task should separately define what information is available during training and deployment: for example, offline analysis can segment by the actual movement onset, whereas real-time prediction cannot use the future movement onset as input before the action occurs.

## Basic Principles

### 1. Event Time, Trial Identity, and Hierarchical Relations

The event table should retain, as far as possible, a unique `event_id`, a parent `trial_id` or `selection_id`, event type, raw timestamp, corrected time, duration, source, quality, and association status. For a trial, events such as preparation, cue, execution, response, feedback, and end may form an order or partial order. Different events may overlap; one cannot mechanically assume that a trial has only one trigger code.

When organizing trials as a state machine, one can define a state set $\mathcal S$ and an allowed transition set $\mathcal A\subseteq \mathcal S\times\mathcal S$. Events trigger transitions and record their time. For example, `rest→cue→active→feedback→rest` is only an illustration of an assumed paradigm; real tasks may allow timeouts, skipping feedback, early cancellation, or repeated selection. Validation should be judged against the real task's state machine, not by treating every record that deviates from the most common sequence as an error.

For trials lacking an end event, the end position may be derived from a fixed duration only when the experimental protocol indeed specifies that duration and no early termination; derived values should be kept separate from actually detected values. If missing events make trial identity unrecognizable, mark the trial as incomplete or for manual review; do not fill it in automatically from the next row.

### 2. Conversion from Time to Sample Coordinates

Let the continuous recording be $x_c[n]$, with channels $c=1,\ldots,C$ and $n=0,\ldots,N-1$, at sampling rate $f_s$ Hz. Let the first stored sample time be $t_0$ and the synchronization-verified event time be $t_i$. Under regular, uninterrupted sampling,

$$
q_i=f_s(t_i-t_0),\qquad n_i=\operatorname{round}(q_i).
$$

$q_i$ is the continuous sample coordinate and $n_i$ is the index obtained under the specified rounding convention. With nearest-sample selection, the ideal quantization error magnitude does not exceed $1/(2f_s)$, excluding device clock and physical event detection errors. If event objects use sample numbers of the original acquisition system while the current file has been cropped, the corresponding start offset must be subtracted or the official coordinate conversion used.

BIDS Events specifies that `onset` is relative to **the first stored data point of the corresponding data file**; negative onsets are legal, but a negative onset does not mean that samples with negative indices exist in the file. MNE `events_from_annotations` can convert annotations into sample events in a Raw object with an appropriate time origin; directly using `int(onset*sfreq)` may confuse truncation, rounding, and `first_samp` coordinates (BIDS, 1.11.2, Events; MNE-Python, 1.13.2, events\_from\_annotations).

If the sampling interval is irregular, the sample corresponding to an event can be found from actual timestamps, defined as $n_i=\arg\min_n|t[n]-t_i|$ or the first sample not earlier than the event; the two operations differ. Clock resets and recording gaps must be segmented first; one cannot find a distant sample inside missing time and declare the event valid.

### 3. Fixed-Length Epochs: Endpoint Conventions

Let the requested interval relative to the event be $[a,b)$ seconds, with $a<b$. Define the discrete offset set

$$
\mathcal K=\{k\in\mathbb Z:a\le k/f_s<b\}.
$$

On an ideal regular grid, the start offset is $k_a=\lceil af_s\rceil$ and the stop offset is $k_b=\lceil bf_s\rceil$, so

$$
X_i[c,j]=x_c[n_i+k_a+j],\quad
j=0,\ldots,L-1,\qquad L=k_b-k_a.
$$

This is a half-open interval definition relative to an event already aligned to the sample grid. If windowing must be exact with respect to the original floating-point time, one can decide directly from actual sample times and $t_i+a,t_i+b$; boundaries may differ by one sample. The actual relative time axis should be kept, rather than assuming that requested endpoints are all exactly achievable.

MNE `Epochs` `tmin,tmax` uses the nearest or matching start and end samples and **includes both endpoints**, unlike the half-open interval above. Taking 500 Hz, $a=-0.2$ s, $b=0.8$ s as a demonstration, the half-open interval has 500 points, while including both endpoints gives 501 points. Both can be correct, but the time axis, FFT length, baseline range, and model input must be consistent. This example is computed from the software definition and is not a recommended ERP time window (MNE-Python, 1.13.2, Epochs).

### 4. Boundaries, Gaps, and Variable-Length Trials

If the window $W_i=[t_i+a,t_i+b)$ exceeds the valid recording range, or crosses device resets, dropped samples, or concatenation boundaries, it should be handled according to a predefined policy:

- reject directly and retain the reason;
- retain the valid subinterval and represent it with actual duration and a mask;
- explicitly pad for fixed-input models, providing the mask, padding value, and applicable conditions.

Zero padding must not be treated as true zero potential, zero firing, or a rest state; mirroring and edge extension also introduce synthetic data, and in particular the padded interval should not be used to estimate new ERP components or independent connectivity information. For variable-length trials, distinguish analysis by actual state duration, fixed truncation, padding, variable-length sequence modeling, and time normalization.

Time normalization can use $u=(t-t_{\rm start})/D$, where $D$ is the true trial duration; this lets trials of different lengths share a relative progress axis but changes real physical time relationships. For example, the same 20 Hz oscillation stretched differently corresponds to different normalized frequencies. Using time-warped data for latency, frequency, or online prediction analysis requires separate explanation. When the true end time is unknown during online operation, the complete trial duration cannot be used for instantaneous normalization.

### 5. Sliding Windows, Dependence, and Cross-Trial Leakage

Let the fixed window width be $T_w$ and the step size be $h$. Within a complete interval of length $D\ge T_w$, the number of windows that start at or after the interval start and do not exceed the end is

$$
M=1+\left\lfloor\frac{D-T_w}{h}\right\rfloor.
$$

When $0<h<T_w$, the temporal proportion shared by adjacent windows is $(T_w-h)/T_w$; when $h\ge T_w$, the overlap is zero. Example: a 4 s trial, 1 s window, and 0.1 s step produce 31 windows, with adjacent windows sharing 90% of the time. 31 windows do not equal 31 independent trials, and they share the same class cue and participant state. This example is an arithmetic demonstration.

For a continuous stream, a causal window can be written as $W_t=(t-T_w,t]$; a centered window $[t-T_w/2,t+T_w/2)$ uses future data and must delay its output or be used only for offline analysis. If one raw trial derives multiple windows, all windows should be assigned to the same data fold; if consecutive windows cross trial boundaries, they must also be handled according to real temporal dependence, filter support, and the prediction target. Cross-subject goals require that an entire person does not appear in both training and test.

Brookshire et al.'s comparison of two types of translational EEG tasks showed that random splitting by segment significantly overestimates performance on unseen populations; their data come from disease identification and seizure detection rather than MI-BCI, so they serve only as a direct counterexample for EEG leakage and the effect size cannot be treated as a fixed estimate for all BCI (Brookshire et al., 2024, Front Neurosci).

### 6. Event-Locked Averaging and Window Design

For $M$ epochs of the same class after alignment, the average waveform is

$$
\bar X_c[k]=\frac1M\sum_{i=1}^M X_i[c,k].
$$

Under the assumption of independent, zero-mean, homoscedastic noise, the variance of the averaged noise is $1/M$ of the single-trial variance. Shared drift, dependence between repeated stimuli, and overlapping epochs change this relationship. One cannot use more heavily overlapping windows to simulate more independent ERP trials.

Windows should be chosen according to the task and the temporal scale of the signal: ERPs may need to cover the baseline and the component of interest; MI may use a segment after the cue to separate cue-evoked responses from sustained imagery; continuous movement decoding needs to construct samples from behavioral output and historical information. All data-driven choices should be made within the training/development set. Reporting the classification result of the time window that shows the largest test difference after the fact both changes the feature definition and changes the independence of the final evaluation.

### 7. Baseline Correction and Its Statistical Cost

For each trial and each channel, let the baseline sample set be $\mathcal B$, and define

$$
B_{ic}=\frac1{|\mathcal B|}\sum_{k\in\mathcal B}X_i[c,k],\qquad
Y_i[c,k]=X_i[c,k]-B_{ic}.
$$

This transformation removes the estimated constant level and leaves the units unchanged. For any two time points $k,l$,

$$
\operatorname{Cov}(Y_k,Y_l)=\operatorname{Cov}(X_k,X_l)
-\operatorname{Cov}(X_k,B)-\operatorname{Cov}(X_l,B)+\operatorname{Var}(B).
$$

Therefore baseline noise enters all corrected time points and changes the covariance structure. If the true baseline differs between conditions, contains prior responses, or is affected by anticipatory activity, simple subtraction may remove true signal or introduce spurious differences. Alday proposed using the baseline as a GLM covariate and estimating its effect from data; fixed whole-epoch correction and no correction are both special cases of that form (Alday, 2019, Psychophysiology).

Baseline correction is not a mandatory step for all features; for long-term continuous power, covariance, or autonomous control tasks, the statistical goal should be made explicit. Pre-event baseline differs from training-set feature standardization: the former uses data near the current event; if the online baseline includes data not yet available at prediction time, it creates look-ahead information. MNE `baseline=(a,b)` includes both endpoints, and `baseline=None` performs no such correction (MNE-Python, 1.13.2, Epochs).

### 8. Filtering Before or After Segmentation

The temporal response of a digital filter may cross trial boundaries. The output of a finite impulse response filter at a given time is

$$
y[n]=\sum_{k=0}^{L_h-1}h[k]x[n-k]
$$

(causal FIR form). If the input data come from a truncated epoch, the true history is missing near the window start, and the padding rule changes the output. For symmetric non-causal filtering, the output also depends on future data, and the end point has the same problem.

Filtering a continuous valid block before segmentation usually helps reduce repeated edge transients per epoch; however, filtering across packet loss, concatenated recordings, and severe artifacts may still propagate contamination. If the continuous filter support crosses the training/test boundary, independent blocks and guard regions should be set according to deployment conditions, filter direction, and data dependence. Strict online evaluation must not use future samples from offline bidirectional filtering.

Widmann et al.'s practical study of electrophysiological filtering explicitly discusses filtering-induced signal distortion, impulse response, group delay, causality, and different implementations. The actual support length of a filter and IIR decay cannot be inferred from a single cutoff frequency; the design and edge handling should be recorded and their effect examined in the target window (Widmann et al., 2015, J Neurosci Methods).

### 9. Overlapping Events and Regression Deconvolution

Segmenting around one event does not mean that neural responses to other events are absent. If stimuli, key presses, eye movements, or feedback occur close together, the observed waveform may contain superimposed responses evoked by multiple events. Under a simplified linear time-invariant superposition assumption, for a single-channel signal:

$$
x[n]=\sum_{r=1}^R\sum_{i\in\mathcal E_r}
h_r[n-n_i]+\epsilon[n].
$$

$r$ indexes the event class, $h_r$ is the assumed event response kernel, and $n_i$ is the event position for that class. Traditional averaging around one event class mixes in the relative-time distribution of other events. One can construct a time-expanded design matrix $D$, with each column corresponding to an event type and its relative delay, and estimate responses by linear regression:

$$
\hat\beta=\arg\min_\beta\|x-D\beta\|_2^2+\lambda\|\beta\|_2^2.
$$

The regularization term is only an optional illustration; concrete methods may use different losses, basis functions, and nonlinear covariates. If different events always occur at the same interval and in the same order, design columns may be highly correlated and response components hard to identify; increasing recording length does not necessarily solve collinearity. Variation in event intervals and meaningful experimental contrasts help separate responses.

Ehinger and Dimigen's Unfold method combines overlap correction, regression ERP, and nonlinear modeling, and supports modeling of different events such as stimuli, responses, and fixations. Deconvolution outputs are model estimates and should not be called independently measured pure single-trial components, nor does real-time BCI have to use full-segment deconvolution (Ehinger & Dimigen, 2019, PeerJ; Unfold, 1.2, Documentation).

### 10. Label Semantics, Unknowns, and Weak Supervision

Let the target intention be the latent variable $Y^*$ and the observable experimental label be $\tilde Y$. Experimental cues, actual behavior, feedback correctness, and model pseudo-labels each have different sources; usually one cannot assume $\tilde Y=Y^*$ without verification. For example, if the subject does not perform imagery as cued, the cue label can still truthfully represent the task schedule but is not the intention ground truth.

It is advisable to distinguish the following types:

| Label type | Example | Main quality requirement |
| --- | --- | --- |
| Experimentally assigned | Left-hand MI cue, target character | Randomization and correctness of the event dictionary |
| Direct behavioral measurement | Actual position, velocity, key press | Synchronization, measurement error, missingness |
| Proxy label | Target direction approximating user intention | Assumptions, assisted control, failure conditions |
| Manual annotation | Movement onset/offset, artifact type | Rules, inter-annotator agreement |
| Model output/pseudo-label | Decoding class, prediction confidence | Model version and information source |
| Unknown/invalid | No response obtained or time localization failed | Not merged with a true non-control class |

If multiple labels hold simultaneously (for example, eye movement begins during stimulus presentation), multiple events, independent attributes, or multi-label vectors can be saved; raw semantics must not be deleted merely to suit a single-label classifier. If a label can be confirmed only after the task ends, it can serve as offline supervision or evaluation information but cannot enter the input features at that time.

### 11. Point Events, Interval Events, and Window Labels

Define the task state on the interval $I_k=[a_k,b_k)$ and the analysis window $W_i$. If a state label must be assigned to a window, it can be defined by window center time, end-of-window state, full interval containment, or maximum overlap. The maximum overlap proportion is illustrated as

$$
r_{ik}=\frac{|W_i\cap I_k|}{|W_i|}.
$$

Under preset minimum proportions and conflict rules, the largest can be selected, or mixed labels retained. Half-open intervals prevent adjacent non-overlapping states that share a boundary from being assigned twice; if real states overlap, multiple labels should be allowed. A window-center rule may ignore many other states inside the window, while an end-of-window rule assigns earlier data to the new state right when the state switches. Labels for predicting future actions may also correspond to a target at $t+h_p$; the prediction horizon must distinguish input time from target time.

### 12. Machine-Readable Event Representation in BIDS and HED

BIDS 1.11.2 Events requires `onset` and `duration` as the first two columns of the event table, in seconds; negative onset is allowed, and duration is non-negative or `n/a` when unknown. `trial_type`, `response_time`, `HED`, etc. are optional. Project columns can be added with a companion JSON defining their meaning. The event table has one event per row, not necessarily one complete trial per row (BIDS, 1.11.2, Events).

HED (Hierarchical Event Descriptors) expresses events with a structured vocabulary and context, distinguishing a marker at an instant from an event that actually unfolds over time. Robbins et al.'s work proposes linking event markers with machine-processable semantic descriptions and supports standardized annotation in data environments such as BIDS. HED specification version, tag library, and validation should be recorded with the data; this article does not invent current vocabulary tags or claim that custom text has passed HED validation (Robbins et al., 2021, NeuroImage; Robbins et al., 2022, Neuroinformatics).

The following is an illustrative project table (not actual experimental data):

```tsv
onset	duration	trial_type	trial_id	event_id	label_source
2.000	0.000	cue_left	01	e001	task_instruction
2.000	4.000	imagery_interval	01	e002	task_schedule
6.320	0.000	response	01	e003	button_recording
```

The second row represents a task-scheduled interval and must not be treated as an independently measured true imagery duration. Two events may share the same onset; they must not be treated as duplicate errors merely because they fall at the same sampling instant. When event occurrence time and duration are unknown, follow the missing values allowed by the specification; do not use zero to replace an unknown duration.

## Implementation Workflow and Key Parameters

### 1. Annotation and Segmentation Workflow

1. Retain source data, raw events, acquisition time coordinates, and quality intervals; verify the event clock against the real task log.
2. Define the event dictionary, task state machine, trial and selection identity; distinguish cues, actual behavior, feedback, predictions, and unknowns.
3. Determine independent data groups and the training/development/test protocol before generating related windows.
4. Map event times to original sampling coordinates; check negative times, simultaneous events, missing values, wrong codes, and recording boundaries.
5. Define epoch start/end, endpoints, baseline, preprocessing, step size, label alignment, and validity rules.
6. Generate segments and retain original coordinates, floating-point times, quality masks, and complete derivation relationships.
7. Fit data-dependent thresholds, templates, spatial transforms, and features within the corresponding training fold; save a rejection log.
8. Verify identity, event counts, actual time axes, label sources, and data-fold independence for all data; for online use also check arrival and prediction times.

### 2. Parameter Records

| Parameter | Main meaning | Basis for verification |
| --- | --- | --- |
| event anchor | Alignment zero point | Physical event, software proxy, and synchronization error |
| $a,b,T_w,h$ | Window start/end, width, step | Task goal, independent development set, actual latency |
| endpoint rule | Include/exclude endpoints | Software convention, sample count, time axis |
| baseline | Reference window and correction method | Prior stimuli, condition differences, causality |
| filter support | Real time range used by the filter | Boundaries, phase, guard region |
| gap policy | Missing and discontinuity handling | Valid coverage, mask, maximum allowed gap |
| label rule | Target source and alignment logic | Window center, end, interval, or prediction horizon |
| group ID | Independent validation unit | Person, session, trial, selection, or continuous block |
| rejection rule | Quality screening | Training fit, reason logging, class retention rate |

### 3. MNE Implementation and Version Conventions

```python
import mne
event_id = {"cue_left": 1, "cue_right": 2}
events, ids = mne.events_from_annotations(
    raw, event_id=event_id, use_rounding=True
)
epochs = mne.Epochs(
    raw, events, event_id=ids,
    tmin=-0.2, tmax=0.8, baseline=None,
    reject_by_annotation=True,
    event_repeated="error", preload=True
)
# 另保存原始事件、试次归属、epochs.selection 和 drop_log。
```

The example's time range, labels, and mapping are only for illustrating the API and were not executed on real data. In MNE 1.13.2, `Epochs` includes the nearest start and end samples; `event_repeated` can be set to error, keep the first, or merge events sharing the same sample index, with error as the default. Merging creates new event identities, which must be confirmed to match experimental semantics. If epochs are generated directly from annotation onset, the annotation's own duration does not automatically become the epoch duration. `events_from_annotations` can generate spaced events inside long annotations via `chunk_duration`, but by default extracts only onsets; generating windows does not increase the number of independent trials.

`reject_by_annotation=True` screens out overlapping epochs according to the corresponding bad-segment annotations. The BAD prefix, channel scope, and actual handling rules must be checked; retain the original quality table and `drop_log`, not just the finally accepted tensors. The number of rows in `Epochs` `metadata` must correspond to the input events, and its mapping must be checked after subsequent selections (MNE-Python, 1.13.2, Epochs; MNE-Python, 1.13.2, events\_from\_annotations).

### 4. Pseudo-Code Consistent with Online Data Streams

```text
for each sample or event in actual arrival order:
    update buffer and valid-time intervals
    retain raw event id, source time and mapped time
    for pending decision:
        required = interval fixed by causal task rule
        if required data are available and quality is acceptable:
            emit segment, valid mask, group id and decision time
        elif deadline exceeded:
            record missing/late segment; follow validated fallback
```

Availability here includes both sampling time and actual arrival time. If offline replay uses finally corrected times, complete future labels, and all data, it can only describe post hoc analysis and is not a strict online reproduction.

## Performance Evaluation and Quality Control

### 1. Structural Verification of Events and Segmentation

Check expected/actual event counts, classes and order, unique IDs, durations, concurrent events, unpaired events, and time residuals; construct boundary cases with small manually inspectable samples (first sample, last sample, multiple events at the same instant, packet loss, negative onset, device restart). Verify each epoch's true sample indices, sample count, time zero, and original recording values. A fixed shape is not a sufficient condition for correctness.

### 2. Annotation Quality

For discrete manual annotation, report the confusion matrix, per-class agreement rate, and Cohen's kappa:

$$
\kappa=\frac{p_o-p_e}{1-p_e},
$$

where $p_o$ is the observed agreement proportion and $p_e$ is the chance agreement rate obtained from the two annotators' marginal proportions. With highly imbalanced classes, kappa and raw agreement may trend differently; when $p_e=1$ the formula degenerates. For temporal intervals, also report start/end time errors and overlap (IoU):

$$
{\rm IoU}(A,B)=\frac{|A\cap B|}{|A\cup B|}.
$$

Without an independent reference, agreement does not equal correctness; especially when intention labels cannot be obtained directly, it must be stated clearly that only agreement with the proxy definition is being evaluated.

### 3. Trial Retention and Selection Bias

Report the initial event count $N_k$, the number of valid trials $M_k$, the retention rate $M_k/N_k$, and rejection reasons by person, session, and condition. If artifacts correlate with motor conditions, the screened data may represent easier-to-control trials rather than all usage conditions. Available metadata of rejected and retained trials should be compared, and overall task failures, rejections, and valid coverage reported. Sampling for class balance should not delete the original count records.

ERP evaluation can combine standardized measurement error (SME) to check how different trial counts and single-trial noise affect the precision of specific amplitude/latency scores. For a fixed-window mean, under the independent-trial assumption, SME can be estimated by dividing the single-trial score standard deviation by $\sqrt M$; for nonlinear peak latency, corresponding resampling can be used. SME cannot detect constant event offsets or all systematic distortions (Luck et al., 2021, Psychophysiology).

### 4. Data Leakage and Task Performance

The independent unit for training, validation, and test is determined by actual use. Within-session prediction allows the same person in all sets but requires trial- or time-block independence; cross-person prediction should fully hold out the target person; cross-session prediction should be defined by real time and available calibration data. All overlapping windows and their derived features must have traceable group identities. Spatial filtering, normalization, templates, and label-driven window selection are all fit only within the permitted data range.

Report performance of different window widths, step sizes, baselines, and segmentation rules for the same task and the same time budget, distinguishing scientific measurement from online decision-making. Online evaluation must also measure waiting, missingness, timeouts, false triggers, and control outcomes, not only offline epoch accuracy with known conditions.

## Relation to Brain-Computer Interfaces

Epoch segmentation and annotation determine the input range and supervisory meaning of decoding samples. In ERP selection, all stimuli under one target selection must retain a common identity; in MI, the classifier must be prevented from recognizing only the cue itself or movement artifacts; asynchronous control should explicitly include non-control, transition, cancellation, and unknown states; continuous decoding must retain true temporal relations between neural and behavioral signals. BIDS and HED can improve the understandability of cross-experiment data, but machine-readable semantics, true time synchronization, label validity, and independent evaluation are requirements at different levels (Robbins et al., 2021, NeuroImage; Brookshire et al., 2024, Front Neurosci).

## Representative Studies and Reproducibility Information

### 1. HED Events and Context Annotation

Robbins et al.'s 2021 paper discusses events as processes unfolding over time and the distinction between event markers and experimental context, proposing to link markers and processes with machine-processable semantics. Their 2022 Neuroinformatics paper further explains the use of HED for FAIR reuse of time-series data. Both works support event vocabulary, semantics, and structured organization; they do not prove that any specific BCI label is the intention ground truth. The journal abstracts, full-text entry points, and HED method descriptions were verified; the exact current vocabulary version and data validation still require project-level testing (Robbins et al., 2021, NeuroImage; Robbins et al., 2022, Neuroinformatics).

### 2. Deconvolution and Baseline Correction

Ehinger and Dimigen's 2019 Unfold paper and tool documentation provide a route of time-expanded regression, overlapping response correction, and nonlinear models; Alday's 2019 study proposed the baseline covariate method. Both show that traditional epoch averaging and fixed baselines are not the only options for all tasks. This round verified Unfold's publication information and official tool features and Alday's journal abstract; simulations were not independently rerun and complete per-condition effect sizes were not obtained (Ehinger & Dimigen, 2019, PeerJ; Unfold, 1.2, Documentation; Alday, 2019, Psychophysiology).

### 3. Empirical Counterexample to Segment-Based Splitting

Brookshire et al. (2024) compared segment-level random holdout with subject-level holdout. In the study's Alzheimer's disease identification experiment, the authors reported a CNN test accuracy of 99.8% under random segment splitting; they also found that performance was strongly overestimated under unseen-subject evaluation. The literature survey included 63 relevant translational EEG studies, of which only 17 (27.0%) explicitly avoided this subject-information leakage. The study's disease identification task is not equivalent to BCI intention decoding, but it directly reveals the risk when related data from the same person cross training/test. Original Results 3.1.1 and 3.2 were verified; the value is not treated as the leakage level for all BCI (Brookshire et al., 2024, Front Neurosci).

### 4. Formal Document Rules and Software Interfaces

BIDS 1.11.2 Events defines time units, origin, duration, optional semantics, and additional columns; MNE-Python 1.13.2 `Epochs` and `events_from_annotations` documentation defines sampling boundaries, repeated events, and annotation conversion. The formal documentation was verified, but no BIDS Validator or actual MNE segmentation was run on user data. The software call examples are only reproduction entry points.

## Applicability Limits and Failure Conditions

- Timestamps alone do not guarantee alignment with real physical events, and rounding cannot fix device clock problems.
- Mixing the semantics of trials, events, windows, and labels makes the model training target unclear.
- Fixed windows may truncate important information; overly wide windows mix in other events; irregular missingness cannot be disguised as real neural signal with zero padding.
- Baseline correction, filtering, and resampling alter measurements and causality; when events overlap, ordinary averaging may mix in other components.
- Multiple windows, repeated stimuli, and data from the same person are dependent, and random splitting may cause information leakage.
- Quality screening may create class or population selection bias; unknown labels must not be forced to represent true non-control or correct/error states.
- HED/BIDS structural validation is not proof of label truth, clock accuracy, or decoding validity.
- This round did not execute real data conversion or software reproduction; some original methods were verified only to the abstract and official tool descriptions, and unverified experimental details were not filled in.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Robbins et al., 2021, NeuroImage | Robbins K, Truong D, Appelhoff S, Delorme A, Makeig S. Capturing the nature of events and event context using hierarchical event descriptors (HED). | 245:118766 | https://doi.org/10.1016/j.neuroimage.2021.118766 | Event semantics method study | Journal highlights and metadata; distinction between events and event markers |
| Robbins et al., 2022, Neuroinformatics | Robbins K, Truong D, Jones A, Callanan I, Makeig S. Building FAIR Functionality: Annotating Events in Time Series Data Using Hierarchical Event Descriptors (HED). | 20:463–481 | https://doi.org/10.1007/s12021-021-09537-4 | Method study | Abstract and publication information; HED reuse |
| BIDS, 1.11.2, Events | BIDS Specification. Events. | 1.11.2; verified 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html | Formal specification | Time origin, duration, HED, extra columns |
| MNE-Python, 1.13.2, Epochs | MNE-Python. mne.Epochs. | 1.13.2; verified 2026-12-08 | https://mne.tools/stable/generated/mne.Epochs.html | Official API | Endpoints, baseline, repeated events, metadata, selection and drop\_log |
| MNE-Python, 1.13.2, events\_from\_annotations | MNE-Python. mne.events\_from\_annotations. | 1.13.2; verified 2026-12-08 | https://mne.tools/stable/generated/mne.events\_from\_annotations.html | Official API | Annotation-to-event conversion, rounding and chunk\_duration |
| Brookshire et al., 2024, Front Neurosci | Brookshire G et al. Data leakage in deep learning studies of translational EEG. | 18:1373515 | https://doi.org/10.3389/fnins.2024.1373515 | Original comparative study and literature survey | Results 3.1.1, 3.2; translational EEG data, not MI-BCI |
| Alday, 2019, Psychophysiology | Alday PM. How much baseline correction do we need in ERP research? Extended GLM model can replace baseline correction while lifting its limits. | 56:e13451 | https://doi.org/10.1111/psyp.13451 | Method study | Journal abstract; baseline covariate |
| Widmann et al., 2015, J Neurosci Methods | Widmann A, Schröger E, Maess B. Digital filter design for electrophysiological data – a practical approach. | 250:34–46 | https://doi.org/10.1016/j.jneumeth.2014.08.002 | Method study | Abstract and highlights; filter response, causality, distortion |
| Ehinger & Dimigen, 2019, PeerJ | Ehinger BV, Dimigen O. Unfold: an integrated toolbox for overlap correction, non-linear modeling, and regression-based EEG analysis. | 7:e7838 | https://doi.org/10.7717/peerj.7838 | Original method and software | Publication identity and tool documentation cross-checked; original experiment not reproduced |
| Unfold, 1.2, Documentation | Unfold EEG Toolbox. Unfold 1.2 – EEG Deconvolution Toolbox. | 1.2 documentation; verified 2026-12-08 | https://www.unfoldtoolbox.org/ | Official software documentation | Deconvolution, multiple events, regression, basis functions |
| Luck et al., 2021, Psychophysiology | Luck SJ, Stewart AX, Simmons AM, Rhemtulla M. Standardized measurement error: A universal metric of data quality for averaged event-related potentials. | 58:e13793 | https://doi.org/10.1111/psyp.13793 | Method study | Abstract and definition; ERP score precision |
