---
publish: true
aliases:
  - Event triggering
  - Event marking
  - Trigger synchronization
  - Event timestamp synchronization
  - TTL trigger
  - Event timestamp alignment
title: Event Triggering and Timestamp Synchronization
description: Defines the relationships among physical events, digital triggers, event markers, and the sampling clock, explaining trigger encoding, time mapping, fixed-delay and jitter correction, physical-reference measurement, and online validation of event timing in BCI.
created: 2026-12-19T06:26:14.974Z
---

# Event Triggering and Timestamp Synchronization

> **In one sentence:** Event triggering and timestamp synchronization is the method by which stimuli, responses, feedback, or control events are placed in temporal relation to neural recordings through hardware pulses, software markers, physical-event detection, and verifiable clock mapping; the fact that a trigger code has been correctly recorded does not imply that the time of the true physical event has been accurately measured (Appelhoff & Stenner, 2021, Behav Res Methods; Lepauvre et al., 2024, Behav Res Methods).

## Quick Understanding

A P300 experiment might first schedule the display of a target in the program, then call a drawing command, wait for the monitor to refresh, and finally cause the screen pixels to actually light up. The program can send an event code at any of these stages, and the EEG amplifier can record this digital pulse. However, if the screen is still not emitting light when the code appears, then the ERP latency obtained using the code as the zero point will carry a systematic error. If the error is not constant across events, the averaged waveform over repeated trials may also broaden and the peak amplitude decrease.

Reliable event marking therefore needs to answer three questions: what happened, when it actually happened, and how that moment maps onto the sampling coordinates of the neural data. Hardware triggers can convey event identity, independent measurements such as photodiodes can confirm the physical onset, and software logs preserve task semantics and context. The three complement one another, and one layer should not be treated as the true event clock merely because it has high temporal resolution (PsychoPy, 2026, Timing; Lepauvre et al., 2024, Behav Res Methods).

## Method Objectives and Applicability

### 1. Temporal objects and inputs/outputs

| Object | Definition | Examples and limitations |
| --- | --- | --- |
| Planned event | The event the experimental program intends to occur, and its planned time | Display the target on the next frame; not yet realized |
| Software marker | The moment and code value at which a segment of program executes or is logged | flip callback, keypress callback; subject to scheduling and driver errors |
| Electrical trigger | A digital state change detected at a device input | TTL rising edge; not guaranteed to equal stimulus onset |
| Physical event | An actual observable change in the external world | Light onset, sound pressure, movement, button contact |
| Sampling time | The moment corresponding to a sample in the neural recording | ADC clock and sample index |
| Unified timestamp | An estimate of the event in an agreed reference clock | Corrected values should carry source and quality information |
| Data availability time | The moment the online program actually obtains an event or neural sample | Affected by buffering and transmission |

Inputs include event definitions, an event coding table, raw trigger channels or event logs, sample counts, clock information, and independent physical references (where applicable). Outputs include event identifiers, raw times, corrected times, corresponding sample indices, duration, match status, measurement error, and processing records. An actual unknown physical onset should be marked as unknown or represented only by a proxy time; it should not be filled in with a software timestamp and claimed as measured.

This node handles the occurrence, marking, and sampling localization of a single event; multimodal data synchronization handles long-term time-domain mapping, resampling, and fusion across multiple devices; trial segmentation and event annotation handle constructing analysis intervals and labels from already-localized events. The three have interfaces with one another but are not three names for the same method.

### 2. Determine the physical reference according to event nature

Controlled events such as visual stimuli, audio, or system outputs can be arranged by the researcher, but their actual occurrence still needs to be detected. Uncontrolled events such as user actions, natural gaze, keypresses, and voluntary intention cannot be determined solely by instruction scheduling. Actions can be assigned an operational onset via motion sensors or EMG, but EMG onset, joint-displacement onset, and subjective intention onset are not the same moment. Voluntary human intention generally has no directly observable precise zero point.

Closed-loop BCI also needs to distinguish decoding decisions, dispatch of control commands, controller receipt, and actual execution. For stimulation systems, software commands and actual output belong to different physical layers; the relevant validation must be performed by qualified personnel in accordance with device instructions, isolation, and experimental safety requirements (Lepauvre et al., 2024, Behav Res Methods).

## Basic Principles

### 1. Temporal chain and error decomposition

Suppose a physical event occurs at the reference time $t_e$, and the recorded marker, after correction to the reference clock, is $\hat t_m$; define the signed error

$$
e=\hat t_m-t_e.
$$

A positive value means the marker is later than the physical event, a negative value means it is earlier. Express it as $e=b+\eta$, where $b$ is the fixed bias under specified conditions and $\eta$ is the time-varying residual. A finer model can include errors in event dispatch, driver queuing, device input detection, quantization, and time mapping; the stages may be correlated, so one cannot assume their variances add independently.

If the bias $\hat b$ is estimated from independent calibration, the correction is $\hat t_e=\hat t_m-\hat b$. Bias correction does not remove single-trial jitter; when the bias changes with display position, stimulus type, system load, or time, a single global constant is also insufficient. Data before and after correction should be preserved and the applicable conditions of the calibration stated.

Temporal precision describes the spread of repeated errors; accuracy also involves bias. A trigger system with low jitter but a large fixed offset can have good repeatability without accurate physical timing. Timestamp display precision and clock precision are also different metrics (Bridges et al., 2020, PeerJ; Lepauvre et al., 2024, Behav Res Methods).

### 2. Digital pulses, status codes, and edges

An ideal single-line pulse can be written as

$$
u(t)=A\mathbb1[t_0\le t<t_0+w],
$$

where $t_0$ is the electrical edge time and $w$ is the pulse width. A digital input maps voltage to discrete states; thresholds, interface type, sampling, debouncing, and latching mechanisms are determined by the specific hardware. TTL is often used as a name for event pulses, but one cannot infer from this that all inputs have the same voltage range, ground, or isolation. It is strictly forbidden to connect directly to human recording/stimulation devices using voltage levels or grounding that have not been confirmed with the device.

For an ideal input that reads the state periodically with sampling period $T_s$, if $0<w<T_s$ and the pulse onset is uniform relative to the sampling grid, the probability of sampling a high level at least once is $w/T_s$. This is a calculation example without latching or noise; real trigger ports may latch asynchronously, have a separate clock, or require several consecutive samples to be stable. The design pulse width should satisfy device specifications and independent measurement, rather than inferring a guaranteed value directly from a nominal EEG sampling rate.

A multi-bit status code can be written $v[n]=\sum_{k=0}^{B-1}2^k b_k[n]$, where $B$ is the number of bits. If 0 is specified as no event, events can be identified by rising edges, nonzero state changes, or changes in a designated bit. Different encoding protocols must specify:

- Whether a nonzero→nonzero change represents a new event;
- How to establish distinguishable boundaries when the same event code occurs twice consecutively;
- Whether intermediate states can occur when multiple bits change simultaneously;
- Whether overlapping events use bit-field combinations, separate lines, or other transmission;
- Whether the device side includes extra status bits or a signed-integer interpretation.

Assume the state sequence `[0, 32, 32, 33, 32, 0]`. If only 0→nonzero is detected, only the first event is found; if all nonzero changes are new events, there are three events: 32, 33, 32. The two are not algorithm errors but different protocol assumptions. MNE's `find_events` explicitly provides parameters such as `consecutive`, `output`, `mask`, and `min_duration` to distinguish these cases (MNE-Python, 1.13.2, find\_events).

### 3. Edge detection, pulse width, and digital debouncing

For a binarized reference $b[n]$, a rising edge can be defined as $b[n-1]=0,b[n]=1$. Analog photoelectric or acoustic references can use thresholds, hysteresis, minimum duration, and baseline-noise checks. The time detected by thresholding is an operational time defined by the sensor and detector, not an infinitely precise physical onset. For a slow ramp, changing the threshold directly changes the estimated time; for noisy signals, repeated threshold crossings must be prevented.

The minimum pulse-width rule can reject overly short glitches but may delete genuinely fast events. Upper and lower hysteresis thresholds can reduce repeated triggering by noise; debouncing rules should not be confused with the true duration of an event. Digital state transitions can also be affected by signed interpretation, trigger-line bit masks, byte order, or multi-device flag bits. Raw values and transformed code values should be preserved for auditing.

For the ideal case of regular sampling with the marker at the first sample exceeding the threshold, the detection quantization delay is approximately $[0,T_s)$; if the independent physical time is mapped to the nearest sample, the error is approximately in $[-T_s/2,T_s/2]$. These two conventions differ, and the former usually has a positive bias. Actual measurements also include sensor filtering, threshold variation, and time-mapping error.

### 4. Display refresh, pixel timing, and visual markers

A display with a fixed refresh rate $f_r$ has a frame period $T_r=1/f_r$. 60 Hz corresponds to about 16.67 ms and 120 Hz to about 8.33 ms; these numbers are period calculations, not the real response time of any display. There is a temporal relationship between the software command and the next frame refresh; if a refresh is missed, the update may be delayed by one or more frames. Screen scanning, position, LCD grayscale response, refresh mode, and display processing all affect the actual light change.

Detecting each update with a photoelectric marker in a screen corner can measure the time difference between the photoelectric signal and the software/TTL marker. However, a corner marker and the actual stimulus location may have different scan times; the target region, brightness change, and refresh conditions need to be tested. For flickering or phase-encoded SSVEP, detecting the actual waveform, frame sequence, and dropped frames is especially important. Recording only the `flip` call time is not sufficient to prove the true stimulus phase.

PsychoPy's official timing documentation recommends using a physical stimulus detector and frame-interval checks. Cross-platform experiments by Bridges et al. show that native experiment software can have very low repeated-timing variability in the tested configurations, but still has fixed delays and browser differences (PsychoPy, 2026, Timing; Bridges et al., 2020, PeerJ).

### 5. Audio and response events

An audio chain typically includes the software request, audio buffer, sound-card conversion, speaker response, and air propagation. The software playback time cannot replace the actual sound-pressure onset at the target location. Recording the real signal with a microphone or an appropriate acoustic measurement can establish the delay distribution; if only a sound-card loopback is used, it mainly measures the electronic chain and cannot automatically include acoustic propagation.

Similarly, a keyboard event may pass through switch scanning, device transmission, and operating-system and application processing. Recording a button-contact reference, a hardware response box, or an independent motion signal can measure the deviation between the physical response and the log. The reaction-time difference itself may be only tens of milliseconds; when system delays are condition-dependent, they can be mixed into research effects (Lepauvre et al., 2024, Behav Res Methods).

### 6. Software markers and network clocks

If an event log uses a local clock $c$ and the neural recording is localized in a reference clock $t$, the short-term constant relative-rate model is

$$
\hat t=\alpha c+\beta.
$$

Here $\alpha$ is the rate conversion and $\beta$ is the bias. A single common anchor can estimate only the bias if the rate is assumed known; multiple anchors at different times are needed to estimate drift. Clock resets, lost events, and long-term nonlinear changes require segmentation or other models.

LSL uses local monotonic time and periodic measurement of clock bias. `time_correction()` is added to the sent-stream timestamps, as defined by that interface, to obtain estimates in the receiving clock domain. Offline XDF import can use bias estimates over the whole record to estimate drift; online, only past-available information is used. Software clock alignment cannot eliminate the unknown delay between a physical event and its software generation (LSL, 1.13, Time Synchronization; Kothe et al., 2025, Imaging Neurosci).

### 7. From timestamps to sample indices

For a regularly and continuously sampled neural file, if the reference time of the first stored sample is $t_s$, the sampling rate is $f_s$, and the estimated event time is $\hat t_e$:

$$
q=(\hat t_e-t_s)f_s,\qquad
n=\operatorname{round}(q).
$$

Here $q$ is the continuous sample coordinate with the first sample as zero, and $n$ is the nearest integer index (the tie-rounding rule must be fixed). For example, with $f_s=500$ Hz and an event 1.003 s after the first sample, $q=501.5$, and different tie rules may choose 501 or 502; the quantization is about 1 ms. Preserve the floating-point timestamp and the chosen integer index; do not repeatedly recompute time from an already-rounded index, which accumulates error.

If the object being read contains raw `first_samp`, cropping offsets, segmentation, or dropped packets, map to the coordinates of the actual data object rather than directly multiplying relative seconds by the sampling rate as a global index. MNE's events array uses sample numbers and `Annotations` uses seconds and a time origin; it is recommended to use its official conversion interfaces and check the result. BIDS `onset` is zero at the first stored data point of the corresponding data file, which need not equal the moment the acquisition system started (MNE-Python, 1.13.2, events\_from\_annotations; BIDS, 1.11.2, Events).

### 8. Event matching and marker reliability

When unique event IDs are available, plans, logs, TTL, and physical references can be associated by ID, and then time residuals and order verified. When only event codes and timing are available, avoid simply aligning row by row after a missed marker. A monotonic match can be sought based on event category, adjacent intervals, and allowed time deviation. The general cost form of dynamic programming is

$$
J=\sum_{(i,j)\in M}c(i,j)+\lambda_a N_a+\lambda_b N_b.
$$

Here $M$ is the set of legal order-preserving matched pairs, $c$ is the cost of code value and time difference, and $N_a,N_b$ are the unmatched counts on the two sides. This is a general engineering form of sequence matching, not a specific algorithm from any cited study. Allowed matching rules, missing costs, and ambiguity handling should be set in advance; code sequences with multiple identical cycles may have several near-optimal matches, and uniqueness should not be forced.

When validating pairs, check not only the residuals of matched events but also unmatched, duplicate, wrong-code, out-of-range, and condition-specific error rates. Deleting failed matches and then reporting a beautiful mean error hides data-integrity problems.

### 9. Effects of timing error on ERP and phase

If the true response is $s(t)$ and a marker with error is used as the zero point, the observed event-locked waveform can be written as $s(t+e)$. Under the assumption that $e$ is independent of the true response, the average is the shift-average of the error distribution and the response. If $e$ is zero-mean Gaussian with standard deviation $\sigma$, the frequency-domain mean amplitude factor is

$$
H(f)=\exp[-2\pi^2f^2\sigma^2].
$$

Taking 40 Hz and $\sigma=5$ ms as a theoretical example, $H\approx0.454$; if there is a fixed bias of 5 ms with no jitter, there is only a phase shift and no such random averaging attenuation. For single-trial phase estimation, the absolute phase difference caused by a time error $\delta t$ for a sinusoidal signal is $2\pi f|\delta t|$. At 40 Hz, 1 ms corresponds to 14.4°. These are derived from ideal signal models and are not measured conclusions for any device.

In latency studies, a fixed marker bias directly shifts the estimated time zero; a condition-dependent bias can produce spurious condition differences. Real ERP waveforms are also affected by physiological variability, filtering, and noise, and maximizing waveform-alignment correlation alone cannot prove accurate triggering.

### 10. Online event processing and data availability

Suppose a physical event occurs at $t_e$, the software learns of the marker at $t_a$, and the output feature requires a window of length $T_w$ after the event. Even if the event time can be estimated precisely after the fact, one must wait for both the corresponding neural samples and the marker to arrive. In the ideal case without other processing, the moment the feature is completed is at least no earlier than $\max(t_a,t_e+T_w)$; in practice it also includes data transmission and computation. Low trigger jitter cannot be equated with low BCI control latency.

A ring buffer should be used to retain pre-event data, support late markers, duplicate markers, and clock updates, and define window-completeness and timeout policies. If a marker arrives too late to fall within the buffer, report that the window cannot be constructed rather than implicitly filling with zeros. For control actions already executed, offline correction of markers must not rewrite the actual decision history.

## Implementation Workflow and Key Parameters

### 1. From experimental design to acceptance

1. Define the event state machine and event-code dictionary: stimulus plan, physical onset, offset, response, feedback, cancellation, and actual execution.
2. Specify which kind of time each event needs: program execution, physical occurrence, sampling position, or online arrival; determine the reference clock and error budget.
3. Confirm the acquisition device's digital-input protocol, bit width, pulse width, isolation, and marker path; software codes retain detailed semantics.
4. Establish physical references for key events; use the same display position, refresh settings, audio device, and task load as the formal experiment.
5. Independently calibrate fixed delay, jitter, long-tail errors, missed codes, and wrong codes; preserve raw records and failure cases.
6. In the formal recording, save unique event identifiers, raw codes, source times, acquisition counts, synchronization anchors, and device configuration.
7. Generate corrected events based on validated time mapping and event-matching rules; keep raw and derived fields and do not overwrite the original records.
8. Before generating trials/labels, audit event completeness; online, also measure data arrival and actual control timing.

(Appelhoff & Stenner, 2021, Behav Res Methods; Lepauvre et al., 2024, Behav Res Methods)

### 2. Parameters and audit fields

| Parameter | Role | Selection and checks |
| --- | --- | --- |
| event dictionary | Mapping of code values to semantics | Version, uniqueness, legality of task states |
| edge / pulse width | Capture of electrical events | Device protocol and measurement; no universal width |
| debounce / minimum duration | Glitch rejection | True event duration versus noise |
| display refresh / location | Actual visual onset | Physical reference and dropped frames |
| clock mapping | Device clock to reference clock | Bias, rate, segmentation, and anchors |
| latency correction | Fixed time-difference compensation | Independent calibration and condition dependence |
| matching tolerance | Cross-log association | Wrong codes, missed codes, ambiguity, time budget |
| sample rounding | Sampling localization | Time origin, sampling rate, and tie handling |
| buffer and timeout | Online availability | Late-arrival distribution, actual latency, and failure policy |

It is recommended to record item-level fields such as `event_id, event_type, raw_code, source_clock, source_timestamp, physical_timestamp, corrected_timestamp, sample_index, match_status, correction_version`. These are traceability engineering recommendations, not the full set of fields required by BIDS.

### 3. MNE software illustration

```python
import mne
events = mne.find_events(
    raw, stim_channel="STI 014",
    output="onset", consecutive=True,
    shortest_event=2
)
# consecutive=True should only be used when the protocol explicitly states that a nonzero code change means a new event.
# Cross-check item by item against the raw digital channel, task log, and physical event reference.
```

This example was not run on real data. `shortest_event=2` is the interface default for the version examined, not the hardware minimum trigger width; the `min_duration` value in seconds and the `shortest_event` count in samples have different meanings. If a genuine single-sample event is valid, adjust and verify according to the device protocol. For annotation objects, use `mne.events_from_annotations(raw, event_id=...)`, noting that the default regular expression excludes annotations beginning with BAD or EDGE; these quality markers must still be retained and must not be misread as task events (MNE-Python, 1.13.2, find\_events; MNE-Python, 1.13.2, events\_from\_annotations).

## Performance Evaluation and Quality Control

### 1. Timing error and completeness

For $N$ independently validated events, let $e_j=\hat t_j-t_j^*$, where $t_j^*$ is the physical reference. Report

$$
b=\frac1N\sum_j e_j,\quad
s=\sqrt{\frac{\sum_j(e_j-b)^2}{N-1}},\quad
{\rm RMSE}=\sqrt{\frac1N\sum_je_j^2}.
$$

Also report the median, absolute-error P95/P99, maximum, proportion over budget, and per-condition errors. Record the expected number of events, received number, correct matches, missed events, and duplicate/wrong-code events. If the reference measurement also has error, state the reference error and the experimental temporal resolution. Do not report only the precision after successful matching.

### 2. Error budget and validation design

Set the acceptable error based on the task setting, rather than adopting the universal standard that "under 1 ms is all passing." For phase-locked tasks, a pure timing-error budget can be derived from the highest frequency of interest $f_{\max}$ and the allowed phase error $\phi_{\max}$ as $\delta_{\max}=\phi_{\max}/(2\pi f_{\max})$, and then leave room for phase estimation and actual device errors.

Repeat tests across experimental sessions and device loads, and compile separate statistics for different stimulus types, positions, code values, and response modalities; measure startup and long-duration running, reconnection, dropped frames, dense events, and concurrent disk writing. Fit the bias using calibration events and validate the correction with independent events; the fitting residuals from the same batch cannot serve as external accuracy.

### 3. Task-level checks

For ERP, check the effect of different time-marker rules on component amplitude, latency, and trial retention; for SSVEP, check actual flicker timing, phase stability, and accuracy; for motor BCI, check the distinction among intention proxies, behavioral occurrence, and control execution. Any method that selects a time shift by maximizing the final decoding score must be included in the training/validation protocol and must not be interpreted as independent hardware-synchronization evidence.

## Relationship to Brain–Computer Interfaces

Event triggering is an important interface for stimulus-locked BCI, error monitoring, motor preparation, and closed-loop neurofeedback. P300 requires localization of the true onset of target stimuli; SSVEP requires verifiable frequency and phase references; action-related decoding requires distinguishing action cues, actual actions, and intention; closed-loop systems require measuring the real time from command to execution. Combining software and hardware markers can improve traceability, but measurement must still be performed on the actual devices and paradigm (Kothe et al., 2025, Imaging Neurosci; Lepauvre et al., 2024, Behav Res Methods).

## Representative Studies and Reproduction Information

### 1. USB trigger measurements

Appelhoff and Stenner compared four microcontrollers, a LabJack U3, and a traditional parallel port in simulated experiments on Windows and Linux. The trigger latencies of all four microcontrollers were below 1 ms; the parallel port had mean latencies of about 0.210 ms (Windows) and 0.212 ms (Linux). The LabJack U3 showed outliers up to about 7 ms under Windows with direct register access. The paper also notes an operating-system-related latency of about 1.7 ms in its simulated keyboard-response path.

These results apply to the event-dispatch path and its measurement baseline, not to the full-chain accuracy from physical stimulus to EEG marker. The paper publishes device implementations and code materials; in this round the journal main text around Table 1 and the Discussion were checked, and the hardware experiments were not redone (Appelhoff & Stenner, 2021, Behav Res Methods).

### 2. Comparison of stimulus and response timing

Bridges et al. used external measurement tools to compare laboratory and online experiment-generation software. In the better-performing native-program configurations, repeated-measurement variability was usually below 1 ms; browser timing performance depended on the software and browser, and many response-measurement configurations showed intertrial variability of about 5–10 ms. The study also emphasized fixed delays and external-device issues. Therefore software precision cannot replace measurement of the specific display and input devices. In this round the public Discussion was checked, and all operating-system and device combinations were not obtained and reproduced item by item (Bridges et al., 2020, PeerJ).

### 3. Multicenter event-validation framework

Lepauvre et al., motivated by real timing challenges in multi-lab EEG/MEG, fMRI, and iEEG projects, proposed systematic testing and reporting of the physical implementation, time bias, and jitter of controlled and uncontrolled events. Their approach emphasizes externally observable references, the distinction between fixed bias and random fluctuations, and provides stimulus- and response-test ideas. This study supports experimental acceptance procedures and is not a universal accuracy standard for any one BCI trigger device (Lepauvre et al., 2024, Behav Res Methods).

### 4. Marker interfaces and data specifications

The `find_events` and `events_from_annotations` documentation of MNE-Python provides interface definitions for converting raw digital codes and annotations into events; the BIDS 1.11.2 Events specification defines time units and file origins; the LSL 1.13 documentation provides methods for cross-software clock mapping. These three belong respectively to event parsing, data organization, and synchronization mechanisms; no actual device testing was performed in this round.

## Applicability Limits and Failure Conditions

- Software event times, digital trigger edges, actual light/sound, and movement onsets may differ.
- Dropped frames, missed codes, status-code conflicts, repeated codes without returning to zero, incorrect bit masks, and pulses not being sampled can cause erroneous events.
- Fixed-bias correction cannot eliminate random jitter; the bias may change under different task conditions.
- Clock drift, restarts, or dropped packets invalidate simple timestamp subtraction and sample-index conversion.
- Post hoc waveform-correlation peaks cannot independently identify hardware delay and physiological time differences; an unknown intention time should not be impersonated by a planned event.
- Real online control is also limited by marker and data arrival times.
- The current evidence was checked against published paper main texts, some results, and official software documentation; it was not measured on the user's hardware and cannot constitute an actual latency guarantee.

## References

| In-text citation | Author(s) / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Appelhoff & Stenner, 2021, Behav Res Methods | Appelhoff S, Stenner T. In COM we trust: Feasibility of USB-based event marking. | 53:2450–2455 | https://doi.org/10.3758/s13428-021-01571-z | Original comparative study | Main-text Results, around Table 1, and Discussion; trigger-dispatch path |
| Bridges et al., 2020, PeerJ | Bridges D, Pitiot A, MacAskill MR, Peirce JW. The timing mega-study: comparing a range of experiment generators, both lab-based and online. | 8:e9414 | https://doi.org/10.7717/peerj.9414 | Original measurement study | Discussion; software and browser timing differences |
| Lepauvre et al., 2024, Behav Res Methods | Lepauvre A, Hirschhorn R, Bendtz K, Mudrik L, Melloni L. A standardized framework to test event-based experiments. | 56:8852–8868 | https://doi.org/10.3758/s13428-024-02508-y | Methods framework and experimental testing | Main-text terminology; controlled and uncontrolled event measurement |
| PsychoPy, 2026, Timing | PsychoPy. Timing Issues and synchronisation. | Official webpage; checked 2026-12-08 | https://psychopy.org/general/timing/ | Official documentation | Physical detection, display frame-interval checks |
| Kothe et al., 2025, Imaging Neurosci | Kothe C et al. The lab streaming layer for synchronized multimodal recording. | 3 | https://doi.org/10.1162/IMAG.a.136 | Original research | Public main text; stream synchronization and device differences |
| LSL, 1.13, Time Synchronization | Lab Streaming Layer. Time Synchronization. | 1.13; checked 2026-12-08 | https://labstreaminglayer.readthedocs.io/info/time\_synchronization.html | Official documentation | Clock calibration, XDF, and online processing |
| MNE-Python, 1.13.2, find\_events | MNE-Python. mne.find\_events. | 1.13.2; checked 2026-12-08 | https://mne.tools/stable/generated/mne.find\_events.html | Official API | Code-value changes, edges, and minimum-event definition |
| MNE-Python, 1.13.2, events\_from\_annotations | MNE-Python. mne.events\_from\_annotations. | 1.13.2; checked 2026-12-08 | https://mne.tools/stable/generated/mne.events\_from\_annotations.html | Official API | Annotation-to-sample events, default regex |
| BIDS, 1.11.2, Events | BIDS Specification. Events. | 1.11.2; checked 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html | Formal specification | onset and first stored data point, duration |
