---
publish: true
aliases:
  - Multimodal data synchronization
  - Multimodal time alignment
  - Clock synchronization
  - Time stamping
  - LSL
  - Multimodal temporal alignment
title: Multimodal Data Synchronization
description: Establish mappings from different neural, behavioral, and device clocks to a unified time base, describing error budgets and validation for hardware triggers, clock correction, timestamps, resampling, latency measurement, and online fusion.
created: 2026-12-19T06:26:14.979Z
---

# Multimodal Data Synchronization

> **One-sentence introduction:** Multimodal data synchronization is the process of mapping independently acquired neural signals, behavior, stimuli, environmental, and control events onto a comparable time base, and measuring or compensating for device latency, clock drift, and timestamp errors, so that multi-stream data can be used for trustworthy event analysis, neural decoding, and closed-loop control (Kothe et al., 2025, Imaging Neurosci; LSL, 1.13, Time Synchronization).

## Quick Understanding

EEG amplifiers, eye trackers, EMG devices, and motion cameras often each use their own oscillator, counter, and data buffer. Even if the start buttons are pressed at the same time, each device's first sample does not necessarily correspond to the same real moment; even when aligned at the start, rate differences between independent clocks cause relative time to drift gradually. The time at which software receives a data packet may also lag behind actual sampling by several milliseconds or more, depending on transport and device configuration.

The core of synchronization is not to make every file have the same length, but to establish each sample's or event's position on a unified timeline and the uncertainty of that position. Event segmentation, interpolation, or fusion can then be performed according to the analysis task. The same sampling rate does not imply clock synchronization; clock synchronization does not imply that actual sampling, stimulus presentation, and data availability times are fully consistent either.

## Method Objectives and Applicable Conditions

### 1. Time Objects and Information Levels

| Time object | Meaning | Main error sources |
| --- | --- | --- |
| Physical event time | Screen illumination, sound arrival, actual movement or stimulus onset | Device response, propagation, and detection |
| Sensor sampling time | ADC sampling, camera exposure, or reference position of optical integration | Clock, integration window, scanning mode |
| Device raw timestamp | Device counter or local clock reading | Quantization, drift, reset |
| Host receive time | Driver or application receives sample/data packet | Buffering, network, USB, scheduling |
| Unified timestamp | Estimate after mapping raw time to a common reference | Correction model, path asymmetry, marker error |
| Decision/execution time | Decoding result available and actuator taking effect | Window waiting, computation, communication, actuator |

(Kothe et al., 2025, Imaging Neurosci; LSL, 1.13, Time Synchronization; Bridges et al., 2020, PeerJ)

The inputs are multiple data streams carrying device identity, sampling counts, raw timestamps, data validity, and synchronization references; the outputs are time mapping functions, corrected timestamps, event associations, and error reports. Different modalities may continue to use their native sampling rates without first being converted to a common sampling grid. Time synchronization does not handle spatial coordinate calibration, behavioral label semantics, or physiological lags of neural hemodynamic responses; nor is it the same as cross-session feature alignment.

### 2. Different Requirements of BCI Tasks for Synchronization

- ERP and error-related potentials: require accurate physical onsets of stimuli/responses to avoid waveforms and latencies being distorted by jitter.
- SSVEP, phase-dependent analysis, and phase-locked stimulation: need to control the phase error produced by timing errors, and to check stimulus refresh and device filtering.
- Intracortical motor decoding: align spikes, LFP, and kinematics, targets, outputs, and actuator timestamps; one should distinguish true neural-behavioral lead/lag from instrumental delay.
- EEG–EMG, eye tracking, motion capture: require common events and true sampling/exposure times to avoid mistaking artifacts or device lag for neural lead signals.
- EEG–fNIRS: hardware time alignment does not mean that hemodynamic responses and electrical activity occur at the same moment; physiological response lag should be modeled separately.
- Asynchronous BCI: online fusion may involve different arrival speeds of different streams and requires clarifying when data are available and when to output, rather than only correcting labels after the fact.

There is no uniform maximum synchronization error applicable to all tasks. The error budget should be formulated from the shortest target physiological timescale, the highest frequency of interest, acceptable decoding delay, and the cost of false triggering.

## Basic Principles

### 1. Clock Offset, Rate Deviation, and Drift

Choose a reference time $t$. The local clock of device $i$ can be approximately written over a continuous stable operating interval as

$$
c_i(t)=a_i t+b_i+\epsilon_i(t).
$$

$a_i$ is the relative rate (dimensionless), $b_i$ is the time origin offset (s), and $\epsilon_i$ denotes higher-order drift, reading noise, or other unmodeled error. Its approximate inverse mapping is

$$
\hat t=g_i(c)=\alpha_i c+\beta_i,\qquad
\alpha_i=1/a_i,\quad\beta_i=-b_i/a_i.
$$

Clock rate error is often expressed in ppm: 1 ppm is $10^{-6}$ s/s. If the relative rate difference between two clocks is 20 ppm, initially aligned exactly and never corrected again, the accumulated time difference after 10 min is about $600\times20\times10^{-6}=0.012$ s, i.e., 12 ms; after 1 h about 72 ms. The above are calculation examples, not measured device specifications. Actual drift may vary with temperature, power management, clock adjustments, or restarts (Mills et al., 2010, RFC 5905; Kothe et al., 2025, Imaging Neurosci).

Note the different concepts: offset is the time deviation at a given moment; skew/frequency offset is the relative rate difference; jitter is rapid variation or measurement residual, with specific definitions depending on the protocol; latency is the delay for an event or sample to pass through the device to a specified point. Smaller jitter can coexist with larger fixed latency. Timestamp resolution is also not accuracy: displaying six decimal places does not prove microsecond-level true precision.

### 2. Synchronization Pulses and Affine Fitting

Let the same physical pulse appear in the records of two devices, giving matched clock pairs $(c_j,t_j)$, and estimate by weighted least squares

$$
(\hat\alpha,\hat\beta)=\arg\min_{\alpha,\beta}\sum_j w_j[t_j-(\alpha c_j+\beta)]^2.
$$

If there are no weights and the device time is treated as having no measurement error,

$$
\hat\alpha=\frac{\sum_j(c_j-\bar c)(t_j-\bar t)}{\sum_j(c_j-\bar c)^2},
\qquad \hat\beta=\bar t-\hat\alpha\bar c.
$$

A single pulse can only estimate the offset under a given rate assumption and cannot independently identify the rate; two distinct time anchors can yield an affine mapping but provide no redundant validation. Long recordings require multiple anchors distributed throughout the recording plus independent checkpoints. If clock readings on both sides contain non-negligible errors, ordinary least squares may produce errors-in-variables bias, and an appropriate fit should be used according to device characteristics.

Matching must be based on unique event identifiers, pulse sequences, or validated sequence alignment; missed pulses, duplicate pulses, and counter reset after restart will all cause simple pairing by index to fail. One may first check interval sequences and residuals, then use robust fitting, piecewise models, and explicit rules for anomalous anchors. Robust algorithms cannot automatically recover pairs that are unrecognizable.

If residuals show curvature or steps over time, one should distinguish device reconnection, clock reset, actual rate change, and buffering behavior. Separate fits can be made for contiguous intervals, recording the segment boundaries and the uncertainty of the time mapping. It is strictly forbidden to use a single smooth curve across a known data gap and treat interpolation as actual measurement.

### 3. Shared Sampling Clock, Hardware Triggering, and Physical Event Detection

A shared hardware clock can reduce relative rate deviations among multiple acquisition devices; if devices support an external sampling clock and synchronized start, sampling phase and trigger response need to be checked. A shared clock does not automatically compensate for fixed delays of ADC digital filtering, wireless transmission, camera exposure, and image processing.

TTL/digital pulses, photodiodes, microphones, motion/force sensors, etc. can establish physical time anchors. A trigger signal is only an electronic event: a display trigger code may appear before or after the actual pixels on the screen change. The presentation time in the stimulus software log does not necessarily equal screen illumination or sound arrival either. The official PsychoPy timing documentation recommends measuring the delay between triggers and physical presentation and its variation, and checking for dropped frames (PsychoPy, 2026, Timing Issues and synchronisation; Bridges et al., 2020, PeerJ).

Hardware connection schemes must comply with device electrical interfaces, isolation, and manufacturer and research-site safety requirements, especially for devices connected to the human body. Trigger interfaces whose levels, grounding, or electrical isolation have not been confirmed must not be connected directly to human recording/stimulation devices. This node does not provide connection circuits or safety certification for specialized medical devices.

For regularly sampled signals, if an ideal jitter-free event is marked only as the nearest sample point, the absolute value of the quantization error is at most about $\Delta t/2$; actual trigger sampling may use the next sample point, in which case the error is about $[0,\Delta t)$, and filtering or threshold detection adds further error. The specific sampling-event mechanism must be verified, and the ideal half-sampling interval must not be used as the upper bound of systematic error.

### 4. Two-Way Network Time Exchange (NTP type)

Let A's send/receive times be $t_1,t_4$ and B's receive/send times be $t_2,t_3$. If the clock rate difference during the exchange is negligible, B's estimated offset relative to A and the round-trip network delay are respectively

$$
\hat\theta=\frac{(t_2-t_1)+(t_3-t_4)}2,\qquad
\hat d=(t_4-t_1)-(t_3-t_2).
$$

Here a positive offset means B's clock leads A's; mapping B's time to A requires subtracting this offset. Let the true forward/reverse transmission delays be $d_f,d_b$; then under the above model

$$
\hat\theta-\theta=(d_f-d_b)/2.
$$

It can be seen that low round-trip delay does not guarantee path symmetry. Choosing low-delay samples across multiple exchanges can reduce the effect of queuing variability, but persistent asymmetry still causes bias. Protocol offset sign conventions and the direction of an API's correction may differ; one must follow the actual definitions rather than merely adding or subtracting by the name "offset" (Mills et al., 2010, RFC 5905).

NTP is aimed at network clock coordination and cannot unconditionally infer the accuracy of the sensor's actual sampling instants. The system UTC clock may be adjusted by time correction; acquisition programs should use a monotonic clock suitable for relative time measurement and record its mapping to absolute time.

### 5. PTP and Dedicated Clock Systems

IEEE 1588-2019 defines the Precision Time Protocol (PTP) for coordinating device clocks in distributed networked measurement and control systems. The public abstract of the standard describes capabilities such as sub-microsecond synchronization under appropriate design, but this is not a measured guarantee for arbitrary ordinary Ethernet, software timestamps, or physiological devices. Network topology, hardware timestamps, switching equipment, grandmaster, profile, and path asymmetry handling all affect actual performance (IEEE, 1588-2019, PTP).

PTP can synchronize clocks that support the protocol; if a sensor's internal ADC, camera, or wireless module uses an independent clock, an internal device-to-host/PTP clock mapping still needs to be established. When building a clock system with PPS, a shared reference frequency, and dedicated synchronization inputs, sampling phase, trigger response, and fault recovery should likewise be verified. Protocol selection should be based on end-to-end measurements.

### 6. Lab Streaming Layer (LSL) and XDF

LSL organizes data, channel metadata, and timestamps from different devices as streams. The official 1.13 documentation notes that, by default, raw timestamps are not directly rewritten; the recording side can obtain sample/block timestamps and periodic clock offset measurements. `lsl_local_clock()` is a local monotonic clock in seconds with an arbitrary origin, not equivalent to UTC; `time_correction()` returns the correction amount used to map stream timestamps to the receiver's clock, which is added according to that API convention (LSL, 1.13, Time Synchronization).

The offline LabRecorder/XDF route saves raw timestamps and clock offsets; importers typically apply a linear fit to the offsets to correct constant-rate drift and, for regularly sampled streams, segment at data discontinuities and fit a straight line to sample indices and timestamps to remove timing jitter. The raw XDF and import options must be saved so that re-estimation is possible. This process does not alter the ADC's raw physical measurements and does not recover missing samples.

Online, `proc_clocksync` can be enabled according to the task, `proc_dejitter` enabled as needed for regularly sampled streams, or `time_correction()` used explicitly. Dejittering requires estimating a stable sampling structure and has an initialization transition; the same method cannot be applied by default to irregularly sampled, event-marker, and frame-dropping streams. The LSL 1.13 documentation also notes that non-LSL clocks need a separate mapping, which can be established using a common hardware pulse or pairwise recording of device and LSL times.

LSL addresses the host clock domain and the temporal organization of data streams, but if the interfacing program mistakes host arrival time for device sampling time, device-internal buffering and fixed delay still remain. When true sampling timestamps are available they should be preserved preferentially, and how the device driver generates each sample's time within a block should be checked. A block being obtained all at once at the receiver does not mean all samples were acquired simultaneously.

### 7. Timestamp Dejittering and Packet Loss

For data with an ideal fixed sampling rate and continuous sample index $n$, one can fit

$$
\hat t_n=t_0+n/f_{\rm eff}.
$$

Here $f_{\rm eff}$ is the effective sampling rate relative to the reference clock, not necessarily equal to the device's nominal sampling rate. This model applies to contiguous intervals of approximately uniform sampling; if true sampling-interval variation exists, the original time structure should be preserved. If $m$ samples are lost but the index is compressed into a continuous sequence, all subsequent times will be wrongly advanced by about $m/f_s$.

Loss, duplication, wraparound, and out-of-order data should be identified from hardware counters, packet sequence numbers, time intervals, and contiguous-interval flags. For marker events, intervals are inherently irregular and should not be dejittered as if at a fixed rate. For camera frames, exposure time, frame completion, and decoding time differ; variable frame rates and rolling shutters may also make the actual time differ across positions within a single frame.

Kothe et al.'s 2025 formal paper found, under the tested conditions of regularly sampled professional EEG/EMG devices, that enabling jitter handling gave an inter-stream latency standard deviation of about 0.5 ms; the same processing sometimes degraded synchronization performance for highly irregular webcam sampling. This empirical counterexample shows that dejittering assumptions should be validated by stream type rather than enabled universally (Kothe et al., 2025, Imaging Neurosci, Figs. 5–6).

### 8. Time Mapping and Resampling Are Two Steps

The raw samples $x_i[n]$ first receive unified timestamps $\hat t_i[n]$. Only when the analysis genuinely requires a common time grid is $u_k=u_0+k\Delta u$ constructed and $\tilde x_i(u_k)$ computed.

For continuous real-valued signals, the simplest linear interpolation for $t_n\le u<t_{n+1}$ is

$$
\tilde x(u)=x[n]+\frac{u-t_n}{t_{n+1}-t_n}(x[n+1]-x[n]).
$$

This method assumes local linearity and provides no general anti-aliasing filtering. Before downsampling, components above the new Nyquist frequency should be suppressed according to the target frequency and filter bandwidth, and filter group delay and edge effects recorded. For a regular sampling-rate ratio $L/M$, polyphase resampling can be equivalently implemented by interpolation, low-pass filtering, and decimation; for irregular data, explicit non-uniform time methods are needed. Simply stretching arrays without timestamps to the same length must not be treated as synchronization.

| Object | Reasonable handling | Key limitations |
| --- | --- | --- |
| EEG/EMG/LFP continuous waveforms | Native grid or anti-aliased resampling | Amplitude-phase response, causality |
| Spike timestamps | Per-event transformation then rebinning | Do not interpolate discrete spike events |
| Event codes, class labels | Keep event times/intervals, look up by state rules | Do not use linear interpolation to create spurious classes |
| Movement position/velocity | Interpolate by timestamp or state estimation | Gaps, coordinates, and true dynamics |
| Circular phase | Complex unit phasor or appropriate circular statistics | Avoid linear artifacts across $\pi$ |
| Quaternion orientation | Appropriate rotational interpolation and normalization | Coordinate frames, sign equivalence, and missing data |
| fNIRS | Keep native low-frequency observations or reasonable resampling | Do not create fast neural information through interpolation |

The above are engineering handling suggestions constrained by data type and must be validated against measured data. Any long gap requires a maximum interpolation span and missing-data flags; resampling cannot recover lost or aliased original information.

### 9. Propagation of Synchronization Error to ERP and Phase

A fixed timing error $\delta t$ produces, for a sinusoid of frequency $f$, a phase

$$
\delta\phi=2\pi f\,\delta t.
$$

For example, at 40 Hz a 1 ms error corresponds to $14.4^\circ$; if phase error caused by timing error is to be kept within $10^\circ$, the ideal budget is $10/(360\times40)\approx0.694$ ms, before accounting for filtering, phase estimation, and stimulus errors themselves. This is a theoretical conversion, not a device standard.

If event timing errors are independent, zero-mean, Gaussian, with standard deviation $\sigma_t$, then the average phasor attenuation for a coherent sinusoidal component is

$$
\left|E[e^{i2\pi f\epsilon}]\right|
=\exp[-(2\pi f)^2\sigma_t^2/2].
$$

Fixed offsets rotate phase; random jitter reduces mean phase consistency. For ERP average waveforms, independent event misalignment convolves the true template with the error distribution, which may reduce and broaden peaks. The formulas are direct consequences of the above statistical model and do not assume that actual jitter is necessarily Gaussian.

### 10. Causality and End-to-End Latency in Online Fusion

Define the decision time $t_d$. Samples in each stream with timestamp $\hat t\le t_d$ have not necessarily arrived at the application; they must also satisfy the actual availability time $t_{\rm avail}\le t_d$. Real-time fusion must constrain both sampling time and availability time. Offline post-hoc interpolation may use samples that arrive after $t_d$, even if their corrected sampling time is earlier.

One can maintain a time buffer and last valid time per stream, and set a watermark (a time boundary at which data can be safely considered essentially complete), allowed waiting, and missing-data policies. Choosing fixed-lag fusion, using only past values, or refusing to output are all design options depending on task and latency cost; control decisions already executed in a practical online application cannot be backfilled.

End-to-end latency is defined as $L=t_{\rm act}-t_{\rm physical}$ (the exact start point and execution endpoint must be stated). Sampling, filtering, window waiting, transmission, queuing, computation, and actuation each contribute; some pipeline stages may run in parallel, so their mean values cannot always simply be summed. The distribution of latency from an external event to actual execution should be measured directly. Clock alignment accuracy and closed-loop response latency are different metrics.

## Implementation Workflow and Key Parameters

### 1. Experimental Design and Data Acquisition

1. List all devices, streams, clock sources, sampling rates, counters, buffering methods, and available hardware timestamps.
2. Define the reference clock, synchronization error budget, temporal resolution, acceptable latency, and missing-data policy according to the task.
3. Choose a shared sampling clock, repeated hardware events, network time exchange, or a hybrid scheme; establish a verifiable physical event reference.
4. Calibrate before formal recording with the same hardware, drivers, network, load, and experimental program to measure fixed offset, jitter, drift, and loss.
5. During formal acquisition, save raw data, raw timestamps, counters, synchronization anchors, time-correction records, and event logs; record restarts and configuration changes.
6. Fit the time mapping offline in segments and check residuals using anchors not used in the fit; if online, update only with past available timing information.
7. Resample, segment, and fuse as necessary; retain raw and corrected times and missing-data masks, and do not delete time gaps implicitly.
8. Save error metrics, synchronization parameters, and conversion versions along with the data and derived results; conduct independent closed-loop evaluation in the real task.

(Kothe et al., 2025, Imaging Neurosci; LSL, 1.13, Time Synchronization; PsychoPy, 2026, Timing Issues and synchronisation)

### 2. Key Parameters and Records

| Parameter | Meaning | Basis for selection |
| --- | --- | --- |
| reference clock | Common time base and origin | Monotonicity, cross-device mapping, absolute-time requirements |
| anchor period | Interval between synchronization anchors | Allowable drift and observation error; coverage of the whole recording |
| $\alpha,\beta$ | Clock mapping rate, offset | Valid matched anchors and residuals |
| segmentation | Intervals of restart, missing data, or drift change | Device counts, events, and residual changes |
| device latency | Delay from sampling to timestamp/availability time | External measurement and device documentation |
| resample rate | Analysis grid frequency | Bandwidth, anti-aliasing, task scale |
| max gap | Maximum gap allowed for interpolation | Signal dynamics, validation, and missing-data policy |
| buffer/watermark | Online fusion waiting | Trade-off between latency and missing rate |
| correction mode | Offline, causal online, dejittering | Stream sampling regularity and truly available information |

Under a simplified constant-rate-offset model, an initial limit on the anchor interval can be set as $T\le e_{\max}/\rho$ from the allowed residual drift $e_{\max}$ and the upper bound on uncorrected rate $\rho$. For example, with 20 ppm and an allowed pure drift error of 1 ms, $T\le50$ s; other latency, quantization, and measurement errors must be accounted for separately. This expression does not apply when the drift upper bound is unknown or clock steps are frequent, and must not be treated as a uniform hardware setting.

### 3. Recording and Version Information

It is recommended to save per stream the `stream_id`, device/driver version, clock domain, timestamp semantics (sampling, exposure, or arrival), raw counter, nominal/effective rate, start and end times, timing anchors, and segment-mapping version. Record event id, event type, source clock, raw time, physical detection time (if any), and corrected time. The above fields are engineering recommendations, not uniformly required BIDS fields.

In BIDS, an event's `onset` is relative to the first stored data point of the corresponding data file; multiple files cannot be considered synchronized merely because their own onsets are the same. The independent EMG modality chapter recommends specifying the synchronization method; one may record a common timestamp, TTL, acquisition start time, or cross-modal start/end events. File organization cannot replace clock mapping and error validation (BIDS, 1.11.2, Events; BIDS, 1.11.2, EMG).

## Performance Evaluation and Quality Control

### 1. Timing Error Statistics

Let the unified time of an independent physical reference be $t_j^*$ and the estimate be $\hat t_j$, with residual $e_j=\hat t_j-t_j^*$. Report

$$
\bar e=\frac1N\sum_j e_j,\quad
s_e=\sqrt{\frac1{N-1}\sum_j(e_j-\bar e)^2},\quad
{\rm RMSE}=\sqrt{\frac1N\sum_j e_j^2}.
$$

The mean/median describes fixed offset, the standard deviation or robust scale describes fluctuation, and RMSE combines offset and fluctuation. Also report the P95/P99 of absolute error, the maximum, the proportion exceeding budget, sample missing rate, duration of continuous loss of lock, and recovery time. If only fit residuals from the same batch of anchors are available, it must be stated that these are internal fit errors, not independent accuracy.

It is necessary to distinguish the reference device's own error from the device under test; the difference between two imperfect clocks only indicates relative consistency and cannot independently identify each device's absolute error. When errors are correlated, variances cannot be summed without justification; given a known error covariance, the corresponding propagation model can be used to compute combined uncertainty.

### 2. Validation Experiments

- Feed a common pulse into all accessible recorders and detect it with an independent reference device; measure residuals and drift over the full period.
- Simultaneously record the display's photoelectric signal, audio signal, task codes, and application timestamps, and separately check the time differences of actual stimulus onset and event codes.
- Repeat tests under normal and high CPU/network load, long recordings, device reconnection, packet loss, and wireless state changes.
- For regular and irregular sampling separately, compare errors before and after dejittering against a true physical reference; do not use "smoother curves" as a correctness criterion.
- Evaluate offline, causal online, and resampled data separately to avoid treating post-hoc fit performance as a real-time guarantee.

### 3. BCI Task-Level Validation

Compare the effects of uncorrected, offset-only correction, and offset-plus-drift correction on ERP waveforms, phase consistency, neural-behavioral prediction, and control error. Labels and trials used to estimate the optimal neural-behavioral time lag must come only from development data; the clock must not be retroactively altered because the final test prediction is highest. Physiological lead/lag should be analyzed after independent hardware synchronization, taking common drive and behavioral feedback into account.

Online measurements include the data arrival latency distribution, fusion waiting, computation, and actual actuator response, reporting control behavior under timeout and missing-data conditions. Better offline phase/decoding performance does not automatically mean lower closed-loop latency. Without a measured physical clock reference, it should be made explicit that only software time-domain alignment has been achieved.

## Relation to Brain-Computer Interfaces

Synchronization forms the basis for EEG–EMG, EEG–eye tracking, EEG–movement, neural–behavioral labels, and joint stimulus–recording analysis. In P300 and SSVEP, the accurate time of events determines segmentation or phase reference; in intracortical continuous control, time mapping affects the neural–motor relationship learned in training; in closed-loop stimulation systems, the command issuance time and the actual stimulation time must be distinguished. LSL-related research provides empirical evidence for multi-stream recording and synchronization, but clinical devices and different stimulation systems need their own validation; safety of all systems must not be inferred from routine EEG/EMG experiments (Kothe et al., 2025, Imaging Neurosci).

## Representative Studies and Reproducibility Information

### 1. Formally Published LSL Multimodal Synchronization Study

The paper by Kothe et al. formally published in Imaging Neuroscience in 2025 (to be distinguished from the earlier bioRxiv preprint of the same title) describes LSL time synchronization and comparisons among EEG, EMG, and webcam. In the main text around Figs. 5–6, it reports that with the tested professional regularly sampled EEG/EMG devices, an ordinary consumer laptop, and default jitter handling, the corrected inter-stream latency distribution had a standard deviation of about 0.5 ms with its center near zero; disabling this processing increased jitter for professional devices by at least an order of magnitude. However, for tested irregular streams such as webcam, disabling processing sometimes improved performance.

These values pertain to the paper's specific configuration and inter-stream relative error; they are not LSL accuracy commitments for all hardware. Complete device, driver, and calibration methods should be checked against the original paper; this round obtained the synchronization results section of the public full text and has not repeated the measurements. There is also the official 1.13 documentation describing XDF import, online correction, and mapping pathways for non-LSL clocks (Kothe et al., 2025, Imaging Neurosci; LSL, 1.13, Time Synchronization).

### 2. Independent Comparison of Presentation Timing in Experimental Software

Bridges et al. (2020) used the Black Box Toolkit to measure visual, audio, and response timing of various experiment software, including lab and browser configurations. The abstract reports that in laboratory tests the mean timing accuracy of Psychtoolbox, PsychoPy, Presentation, and E-Prime in visual, audio, and response measurements was below 1 ms; the discussion notes that fixed delays still exist and that accuracy and lag in browser environments are more variable. This study supports the importance of measuring software configuration and physical devices; it is not a guarantee of synchronization error for arbitrary displays, keyboards, or eye trackers (Bridges et al., 2020, PeerJ).

### 3. Different Responsibilities of Protocols and Data Standards

RFC 5905 describes network clock offset, round-trip delay, and statistics; IEEE 1588-2019 provides a precision network clock protocol. Both specify time transfer, not BCI data content. The BIDS 1.11.2 Events and EMG chapters specify the event time origin and recommended ways of recording cross-modal synchronization; they do not verify actual physical instants of sensors. The relevant standards and official documents were checked against public texts/abstracts; all clauses of the IEEE standard and actual hardware configurations were not independently reviewed.

## Applicability Limits and Failure Conditions

- Without a common time reference, fixed offset, clock drift, and physiological lag in independent recordings may be unidentifiable.
- A single start pulse cannot identify subsequent rate differences; incorrect event pairing and counter resets can produce large misalignments.
- Persistent network path asymmetry, internal buffering, and incorrect timestamp semantics cannot be fixed merely by smoothing or higher display precision.
- Dejittering for regular sampling is not applicable to arbitrary irregular streams; interpolation cannot recover lost true samples.
- Full-recording offline fitting uses future timing information and cannot directly claim real-time performance; online operation requires evaluating availability time and control consequences.
- The evidence in this round includes public results of the formal paper, public protocol texts, and official documentation; user devices were not measured, and no general synchronization accuracy guarantee is provided. Specific experiments still require an independent physical reference and a complete error budget.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Kothe et al., 2025, Imaging Neurosci | Kothe C, Shirazi SY, Stenner T, Medine D, Boulay C, Grivich MI, Artoni F, Mullen T, Delorme A, Makeig S. The lab streaming layer for synchronized multimodal recording. | 3; formally published 2025-09-12 | https://doi.org/10.1162/IMAG.a.136 | Original research and platform description | Public main text around Figs. 5–6; different results for regular and irregular streams |
| LSL, 1.13, Time Synchronization | Lab Streaming Layer. Time Synchronization. | 1.13 documentation; checked 2026-12-08 | https://labstreaminglayer.readthedocs.io/info/time\_synchronization.html | Official technical documentation | Raw timestamps, XDF import, online correction, and non-LSL clocks |
| Mills et al., 2010, RFC 5905 | Mills D, Martin J, Burbank J, Kasch W. Network Time Protocol Version 4: Protocol and Algorithms Specification. | RFC 5905 | https://www.rfc-editor.org/rfc/rfc5905 | Protocol specification | Time offset, frequency deviation, and exchange model |
| IEEE, 1588-2019, PTP | IEEE. IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems. | IEEE Std 1588-2019; published 2020 | https://doi.org/10.1109/IEEESTD.2020.9120376 | Formal standard | Public abstract; protocol capability rather than measured hardware guarantee |
| Bridges et al., 2020, PeerJ | Bridges D, Pitiot A, MacAskill MR, Peirce JW. The timing mega-study: comparing a range of experiment generators, both lab-based and online. | 8:e9414 | https://doi.org/10.7717/peerj.9414 | Original comparative study | Abstract and Discussion; physical timing measurements |
| PsychoPy, 2026, Timing Issues and synchronisation | PsychoPy. Timing Issues and synchronisation. | Official documentation; checked 2026-12-08 | https://psychopy.org/general/timing/ | Official technical documentation | Dropped frames, photodetection, and trigger latency |
| BIDS, 1.11.2, Events | BIDS Specification. Events. | 1.11.2; checked 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html | Specification | Event time origin and duration |
| BIDS, 1.11.2, EMG | BIDS Specification. Electromyography. | 1.11.2; checked 2026-12-08 | https://bids-specification.readthedocs.io/en/stable/modality-specific-files/electromyography.html | Specification | Recommendations for recording cross-modal synchronization |
