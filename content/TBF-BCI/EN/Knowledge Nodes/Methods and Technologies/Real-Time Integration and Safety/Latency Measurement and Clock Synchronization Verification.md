---
publish: true
type: method
title: Latency Measurement and Clock Synchronization Verification
description: Establish a unified temporal relationship across neural recording, stimulation, decoding, communication, execution, and behavioral events; independently measure actual end-to-end latency, clock offset, drift, jitter, and synchronization error; and verify time-sensitive closed-loop function.
aliases:
- Latency measurement
- Clock synchronization validation
- End-to-end latency
- Time synchronization
- Timing verification
- End-to-end latency and synchronization verification
review_status: needs_review
agent: GPT-6.2
---

# Latency Measurement and Clock Synchronization Verification

> **One-sentence introduction:** Latency measurement and clock synchronization verification defines physical events and the semantics of their timestamps, establishes cross-device time mappings, and uses independent measurement to confirm the actual input-to-feedback time difference and its uncertainty, providing trustworthy timing evidence for neural signal interpretation, real-time decoding, and closed-loop control (Wilson et al., 2010, IEEE TBME; Kothe et al., 2025, Imaging Neurosci).

## Quick understanding

High sampling rates, aligned network clocks, and fast processing are indicators of different kinds. Even when devices share the same network clock, they may buffer data inside the sensor for tens of milliseconds; even when software sends a feedback command immediately, the display, speaker, stimulator, or mechanical device may produce the real output only later.

Three questions must therefore be distinguished:

1. **Clock synchronization:** how the same physical instant corresponds across the timelines of different devices.
2. **Event alignment:** whether data timestamps truly represent the time at which sampling, stimulation, action, or feedback occurred.
3. **End-to-end latency:** how long actually elapses from a defined input event to the real output event.

Synchronization makes the time difference between two events computable, but it does not remove physical processing, transmission, or physiological delays. Stable latency does not mean that the clocks of different devices are already aligned. A timestamp with many decimal places does not imply corresponding physical accuracy.

## Method objective and applicable conditions

This node applies to EEG, ECoG, SEEG, intracortical recording, optical and hemodynamic imaging, multimodal behavioral recording, and brain-controlled actuators and approved closed-loop stimulation systems. The focus is on time metrology and independent verification, not on any particular BCI decoding algorithm or clinical stimulation timing prescription.

| Stage | Real event that must be identified | Main evaluation |
| --- | --- | --- |
| Sensor | Physical input, sampling, or exposure instant | Sampling-time semantics, device-internal latency |
| Data stream | Data generation, buffering, sending, receiving | Transmission and backlog, packet loss, staleness |
| Processing | Samples covered by a feature, instant the feature becomes available | Window, algorithm, and computation time |
| Control | Model decision, command issue and acknowledgment | Decision latency, association with the actual command |
| Execution | Real output of display, sound, motion, or stimulation | Physical feedback latency |
| Cross-device | Observation of the same reference event on each timeline | Clock offset, drift, synchronization residual |
| Physiological response | Independently measurable neural, muscular, or behavioral event | Physiological latency and actual control function |

Measurement requires a defined intended use, permissible timing error, the real events to be observed, the reference clock, and the measurement equipment. For devices with actual human stimulation or mechanical risk, timing verification and abnormal-condition testing should use approved non-human loads, simulation, or benches; any human connection, stimulation parameters, and control timing are determined by the specific clinical and device safety plan.

## Basic principles

### 1. Time base, resolution, and timestamp semantics

| Concept | Definition and limits of interpretation |
| --- | --- |
| Resolution | The smallest increment a timer or recording can distinguish; not equal to accuracy |
| Time accuracy | How closely a measured time approaches an independent reference |
| Precision | Consistency of repeated measurements; may be high even with a fixed bias |
| Offset | Difference between the readings of two clocks at a specified instant |
| Skew | Difference in the ticking rate of two clocks |
| Drift | Change over time in the offset or frequency relationship; the specific term must be stated |
| Jitter | Short-term variation relative to expected timing; the statistical definition should be stated |
| Latency | Time elapsed between two defined events |
| Data age | Time between the moment data are used and their physical sampling or valid reference instant |

A wall clock is suitable for dates and association with external events and may jump because of system time correction; a monotonic clock is suitable for measuring time differences within a single run but does not inherently share an origin with the monotonic clocks of other devices. Timestamps from different devices cannot be subtracted directly merely because they use the same unit. The clock source, time unit, time-segment identity, resolution, restarts, and time-correction events should be recorded.

Neural devices may record the ADC sampling instant, the end time of a data block, the time the driver received the data, or the time the host generated it. A camera may mark the start, center, or end of exposure, or the delivery of a video frame; in scanning imaging, different pixels or slices may also be acquired at different times. If the time of an event marker has no physical definition, its value cannot be interpreted even if it is precise.

### 2. Affine mapping of clocks

Let the clocks of two devices A and B approximately satisfy, over a finite, continuous interval:

$$
t_B=a t_A+b+\epsilon(t_A).
$$

$a$ is the relative frequency scale (dimensionless), $b$ is the time offset parameter (s), and $\epsilon$ is the residual error. If B time must be mapped to A, this can be written as

$$
\hat t_A=\frac{t_B-\hat b}{\hat a}.
$$

When the clock frequency relationship is stable, multiple pairs of corresponding reference events $(t_{A,i},t_{B,i})$ can be used to estimate the affine relationship. If the event-time error of A is negligible relative to that of B, ordinary linear regression can be used to estimate:

$$
\hat a=\frac{\sum_i(t_{A,i}-\bar t_A)(t_{B,i}-\bar t_B)}
{\sum_i(t_{A,i}-\bar t_A)^2},
\qquad
\hat b=\bar t_B-\hat a\bar t_A.
$$

If both axes have appreciable measurement error, an estimator consistent with the error model should be used rather than assuming A is error-free. In the case of clock jumps, restarts, or nonlinear drift, model the segments separately instead of forcing the entire session onto a single straight line.

Relative frequency deviation is often expressed in ppm: $\rho=(a-1)\times10^6$. Teaching example: if the relative frequency deviation between two clocks is constant at 20 ppm, and they are initially aligned with no other errors, the offset after 1 h is approximately $20\times10^{-6}\times3600=0.072$ s, i.e., 72 ms. This is a mathematical demonstration, not a measured clock specification of any specific device.

### 3. Two-way network synchronization and path asymmetry

The four-timestamp relationship of NTPv4 can be used to explain the basic mechanism of network synchronization (Mills et al., 2010, RFC 5905). A sends at $t_1$, B receives at $t_2$, B returns at $t_3$, and A receives at $t_4$. Assuming that the clock frequency difference during the exchange is negligible and that the propagation delays in the two directions are approximately equal, the estimated offset of B relative to A is

$$
\hat\theta=\frac{(t_2-t_1)+(t_3-t_4)}{2},
$$

and the corresponding round-trip delay estimate is

$$
\hat\delta=(t_4-t_1)-(t_3-t_2).
$$

If the actual delays in the two directions are $d_{AB},d_{BA}$, the systematic error in the offset estimate is

$$
\hat\theta-\theta=\frac{d_{AB}-d_{BA}}{2}.
$$

Choosing observations with a small round-trip delay can therefore reduce part of the queuing effect but cannot eliminate stable path asymmetry. The result of network time correction also cannot automatically identify buffering inside the acquisition device, sensor processing, driver, or output-actuator latency.

The above is a simplified derivation of the NTP four-timestamp relationship; the formal protocol also includes clock filtering, selection, and correction mechanisms. IEEE 1588-2019 (PTP) in turn targets precision clock synchronization for networked measurement and control systems. Timing accuracy can be improved when hardware timestamping, appropriate network equipment, and a verified timing architecture are available, but merely declaring PTP support does not mean that any fixed error level is achieved (IEEE, 1588-2019). The official IEEE full text was not obtained for this node, and the empirical accuracy of any PTP configuration is not presented as a standard guarantee.

### 4. Hardware synchronization, trigger markers, and software time synchronization

| Method | Main capability | Limitation that must be independently verified |
| --- | --- | --- |
| Shared sampling clock | Constrains the sampling rate and relative phase relationship of devices | Channel sampling delay, clock distribution, actual start point |
| Common hardware event | Provides a common reference across multiple recordings | Trigger path, electrical or detection delay, edge determination |
| Independent external measurement | Observes actual input and output with a common reference instrument | The instrument's own latency, probing conditions, and uncertainty |
| Network synchronization such as NTP/PTP | Establishes relationships among device clocks | Network asymmetry, timestamp location, device-internal latency |
| Data-stream frameworks such as LSL | Multi-stream timestamps, clock offset, and data-stream alignment | True meaning of source timestamps, device-internal latency, connection and configuration |
| Post hoc alignment | Reconstructs temporal relationships from common events or applicable signals | Only applies to identifiable events; non-causal results cannot represent online performance |

Sharing a trigger does not necessarily mean sharing a sampling clock; sharing a clock also does not automatically guarantee that the actual latency with which each device observes the same physical event is zero. When an external reference event is used, the transfer and detection delays of the reference itself should be stated and included in the error budget.

Lab Streaming Layer (LSL) provides a mechanism for acquiring and synchronizing multimodal time series on a local network. The official documentation distinguishes clock synchronization (clock correction) from dejitter (smoothing of timestamp jitter); the preconditions for smoothing regularly sampled time series differ from those for irregular event streams (LSL, v1.13 Documentation, Time Synchronization). Whether clock correction has been performed and in which direction should be saved, to avoid applying an offset twice to already corrected timestamps; source timestamps and correction information should also be saved, rather than retaining only the smoothed result.

The formal 2025 paper on LSL explicitly distinguishes observed timestamps, actual event time, clock offset, and device-specific fixed offsets (Kothe et al., 2025, Imaging Neurosci). This can therefore be expressed with the following simplified model:

$$
t_{\rm obs}=t_{\rm actual}+b_{\rm clock}+\tau_{\rm device}+\eta.
$$

$b_{\rm clock}$ is the clock offset in the defined direction, $\tau_{\rm device}$ is the timestamp bias introduced by the device or acquisition path, and $\eta$ is random variation and unmodeled error. Correcting the clock addresses only part of this; the device bias must be measured independently. If buffering latency varies with load, a single fixed $\tau_{\rm device}$ cannot correct all conditions.

### 5. Sampling windows, filtering, and true information time

Let the sampling rate be $f_s$; a regularly sampled sequence is

$$
t_n=t_0+\frac{n}{f_s}.
$$

This is the ideal regular-sampling model; actual devices require checks of dropped samples, the sampling-clock frequency, and the timestamp reconstruction rule. If a feature uses $N$ consecutive samples and adjacent windows advance by $H$ samples, the window span is usually written $N/f_s$, the difference between the first and last sample is $(N-1)/f_s$, and the update interval is $H/f_s$. Overlapping windows can increase the output update rate, but this does not mean that each output contains new, independent information.

For a linear-phase FIR filter of order $M$ running causally at a constant sampling rate, the group delay is $M/(2f_s)$. In general, group delay is defined as

$$
\tau_g(\omega)=-\frac{d\varphi(\omega)}{d\omega}.
$$

If $\omega$ is in rad/s, then $\tau_g$ is in s; if rad/sample is used, the result is in samples and must be converted to seconds. The group delay of an IIR filter generally varies with frequency and cannot be given as a single fixed value. Two-pass zero-phase filtering uses future data and, although it can remove offline phase shift, cannot be implemented as-is for real-time causal feedback.

A distinction must be made among the physical event time of the signal, the effective response time after filtering, the time represented by the feature window, the time at which the model actually obtains the data, and the time at which the output is produced. For hemodynamic signals such as fNIRS and fUS, the physiological response time is also independent of electronic link latency; high-frequency ultrasound acquisition or a high update rate cannot be used to claim real-time neural intent response.

### 6. End-to-end event chain and latency decomposition

Wilson et al. proposed staged measurement of BCI temporal performance, covering ADC, data processing, and feedback output (Wilson et al., 2010, IEEE TBME). One unified event nomenclature for BCI research is as follows:

| Symbol | Event |
| --- | --- |
| $t_0$ | Independently observable input or predefined reference event |
| $t_1$ | Actual acquisition/exposure instant of the corresponding sample |
| $t_2$ | Data available at the processing end |
| $t_3$ | Features and decoding result available |
| $t_4$ | Control command actually issued |
| $t_5$ | Actual device output or physical presentation of feedback |
| $t_6$ | Relevant neural, muscular, or behavioral response (if independently measured) |

All of these times must be mapped to a common timeline or measured by the same reference system. Define

$$
L_{\rm e2e}=t_5-t_0.
$$

If $t_0$ is a real physical input, this value covers the defined event chain; if $t_0$ is only a task cue or the arrival time of a data block, it must be named according to its actual meaning and cannot be called the full latency from true intent to feedback.

When the stages strictly correspond to the same event and are contiguous end to end, the time difference can be decomposed as the sum of the intervals; if the system is pipelined, asynchronously processed, or uses overlapping windows, the same event should be tracked throughout, avoiding summing the worst values of different events or double-counting waiting time already included.

### 7. Latency, jitter, and phase error

In a periodic signal of frequency $f$, if the time deviation is $\Delta t$, the phase error under ideal steady-state conditions is

$$
\Delta\phi=2\pi f\Delta t.
$$

For example, for a 10 Hz analog sinusoidal signal, a 10 ms time deviation corresponds to about 36°; the same time deviation at 40 Hz corresponds to about 144°. These are merely mathematical examples of phase relationships, not recommendations for human stimulation timing. The phase of real non-stationary oscillations is also affected by filtering, instantaneous frequency changes, phase estimation, and prediction error.

In event-related EEG, random event-alignment error can blur the trial-averaged waveform; if the true waveform $s(t)$ is displaced by a time error $\epsilon$ on each trial, and the error is independent of the waveform, the averaged waveform is approximately

$$
\bar s(t)=\int s(t-\epsilon)p_\epsilon(\epsilon)\,d\epsilon.
$$

This is equivalent to convolving the waveform with the distribution of time error. Under the corresponding conditions, high temporal-frequency components may be attenuated. A fixed offset, by contrast, may shift the latency of the ERP as a whole. Systematic bias and jitter should therefore be reported separately, and timing cannot be verified only by the averaged event-alignment result.

## Implementation workflow and key parameters

### 1. Define the quantity to be measured and acceptance criteria

Define timing requirements according to the scientific question: ERP latency, stimulus-evoked responses, the relationship between motor intent and EMG, false triggering in asynchronous control, feedback latency, or system real-timeness. The permissible error differs among these requirements. The quantity to be measured, its unit, event start and end conditions, observable ground truth, risk, and acceptance criteria should be stated explicitly; a single millisecond threshold cannot be specified for all BCIs.

### 2. Establish the time architecture and event dictionary

| Parameter | What to record |
| --- | --- |
| Clock | Device, monotonic/calendar clock, timing unit, time-segment ID |
| Timestamp | Semantics of sampling/exposure/driver reception/command/actual execution |
| Sampling | Nominal and measured rate, data blocks, gaps, and sequence numbers |
| Synchronization | Reference event, correction direction, offset, frequency scale, and residual |
| Data stream | Buffering, transport, timestamp location, reconnection, and data age |
| Algorithm | Causal window, filtering, update period, model version |
| Output | Command, independently established real output event, and detection method |
| Measurement | Reference instrument, calibration, resolution, event-detection rule, and uncertainty |

Each event should have a clear identity and correspondence. For example, the same output cannot be unconditionally matched to multiple inputs by nearest timestamp; lost events, duplicate events, and sequences with the same number in different time segments should all be recorded separately.

### 3. Independent measurement and synchronization verification

The following are measurement designs for non-clinical benches, phantoms, or approved experiments, not procedures for human electrical connection or stimulation.

1. Choose an appropriate and independent reference measurement for the physical event to be measured. Display output can be identified as a real luminance change by optical detection; sound can be captured as the actual waveform by acoustic detection; motion output can be observed with a validated position or motion sensor; electrical stimulation output is measured only on a compliant non-human load with approved test equipment.
2. Acquire the relevant events on a common reference timeline and retain each device's own raw timestamps.
3. Estimate the offset and frequency relationship for the device clocks, keeping the fitting events and the independent verification events separate.
4. Compare the alignment residuals of the same physical event across data streams, and independently measure the time difference from input to actual output.
5. Repeat verification under representative data rates, operating modes, run durations, computational loads, and communication conditions.
6. Save all anomalies, unmatched events, clock restarts, packet loss, and recovery, and establish versioned results and raw records.

Optical, acoustic, and other reference detectors have their own response time, sampling accuracy, and threshold error, and must be calibrated with their influence stated. Output timing cannot be verified only with markers that software sends to itself, since this may ignore the entire physical execution chain.

### 4. Real-time and offline synchronization must be separated

Offline, the common events of the entire session can be used to fit the clock relationship and correct drift, achieving a lower residual; a real-time system can use only the synchronization data available at that moment and may have an uncorrected offset. For closed-loop use, the time mapping actually applied in real time and its version should be recorded, and the post hoc reconstruction evaluated independently.

Two classes of results should be distinguished:

- Actual online synchronization: the data time relationship and residual used by the system at the time.
- Offline correction: the result of realigning with complete post hoc information.

A difference between the two is not necessarily an error; but an offline residual cannot be used to claim that the online system has equal accuracy. If a device restarts or the clock relationship changes, a new time segment should be created to prevent extrapolating the old transformation across discontinuous conditions.

### 5. Test configuration matrix

| Condition | Verification purpose |
| --- | --- |
| Normal data rate and representative load | Baseline offset, jitter, and end-to-end latency |
| Many channels and high data rate | Check buffering, processing, and tail latency |
| Long-duration operation | Check frequency drift, re-correction, and accumulated offset |
| Multiple devices/modalities in parallel | Check cross-stream alignment and shared paths |
| Different output modes | Actual latency of display refresh, acoustic, and simulated actuation |
| Non-clinical communication anomalies and reconnection | Verify time segments, gaps, staleness, and recovery evidence |
| Software/firmware/model changes | Regression-test the affected latency and synchronization requirements |

Fault testing that involves real medical stimulation or mechanical risk must not be performed with a human connected. The test configuration, measurement instruments, and verified functions must correspond explicitly to the actual product and research use.

## Performance evaluation and quality control

### 1. Independent synchronization residual

If $t_{A,i}$ and $t_{B,i}$ correspond to the same physical reference event, the mapped residual can be defined as

$$
e_i=\hat t_{A,i}(t_{B,i})-t_{A,i}.
$$

Report the signed bias (mean or median), absolute error, standard deviation or MAD, RMSE, quantiles, maximum observed error, and unmatched fraction separately. A mean near zero may result from cancellation of positive and negative errors; it cannot be used to conclude that the absolute error is small.

If the events used for fitting are exactly the same as the verification events, the resulting residual mainly reflects how well the model fits the in-sample data and cannot adequately demonstrate the alignment accuracy of independent events. Nonlinear fits with many degrees of freedom in particular may mask real timing errors, and the model should be independently validated and interpreted.

### 2. Latency distribution and deadline violations

Let $\ell_i=t_{{\rm out},i}-t_{{\rm in},i}$ be the measured latency of successfully matched events. Reports should include the median, mean, standard deviation, P95/P99, maximum observed value, number of samples, and test duration. Jitter can be defined as the standard deviation, the peak-to-peak range, or the error distribution relative to expected timing, but the definition must be explicit so that different studies do not compare different quantities.

If a deadline $D_i$ for the $i$-th output is determined in advance, events that do not reach the expected output within the deadline can be counted as violations:

$$
r_{\rm miss}=\frac{N_{\rm late}+N_{\rm absent}}{N_{\rm expected}},
$$

where late and absent outputs should be counted under mutually exclusive rules. Events that produce no output cannot simply be deleted from the latency sample; they are themselves an important reliability indicator. High-quantile latency is sensitive to sample size, and the maximum observed value does not represent a proven worst-case execution time.

For continuous control, attention should also be paid to the data age at the time of use:

$$
A(t)=t-t_{\rm sample,last},
$$

where $t_{\rm sample,last}$ is the instant of the latest valid physical sample used by that actual decision. If inputs from several modalities are not synchronized, the time and window of each modality should be recorded separately; the freshness of the whole feature set cannot be represented only by the timestamp of the newest data item.

### 3. Measurement uncertainty

If the measurement uncertainties of the input and output events are $u_{\rm in},u_{\rm out}$, and the clock mapping carries an additional uncertainty $u_{\rm map}$, then in the special case where they are mutually independent and each can be expressed as a standard uncertainty:

$$
u_L=\sqrt{u_{\rm in}^2+u_{\rm out}^2+u_{\rm map}^2}.
$$

If a common time base, shared measurement path, or correlated errors exist, covariance terms should be used and double counting avoided. Fixed path bias and random measurement uncertainty must also be distinguished. For systems for which only bounded errors can be given, a separate conservative error-bound evaluation can be made; the standard deviation of some empirical residual cannot be taken directly as a complete confidence interval.

The time-base resolution of the measurement equipment, calibration, detector response, edge determination, timestamp quantization, clock fitting, and network asymmetry may all contribute error. Reports should state whether the precision of the test results is sufficient to support the acceptance criteria, rather than using many decimal places to create a false sense of accuracy.

### 4. Data integrity and clock events

| Quality-control item | Typical check |
| --- | --- |
| Sampling sequence | Loss, duplication, out-of-order arrival, sampling interval, and actual data rate |
| Clock state | Restarts, jumps, frequency changes, synchronization failure |
| Event identity | One-to-one correspondence of events, real outputs, and unmatched records |
| Processing window | Sample provenance, causality, representative instant of the window |
| Online logs | Raw and corrected times, model and state at the time |
| Results | Latency distribution, errors, and complete denominators for anomalous events |
| Retesting | Verification after configuration changes and fixes, avoiding selection of only the best results |

Missing samples cannot be replaced by smoothed timestamps, nor can a fully regular time series be reconstructed from the nominal sampling rate while real clock anomalies are ignored. If the duration of a data gap cannot be determined, the corresponding time interval should be marked as having insufficient evidence.

## Relationship to brain–computer interfaces

- **ERP, SSVEP, and neural evoked responses:** The alignment between the actual stimulus presentation time and EEG sampling determines the interpretation of latency, phase, and cross-trial analyses.
- **Motor and communication BCIs:** Actual feedback latency changes the user's closed-loop control experience; high offline classification accuracy does not guarantee low-latency control.
- **ICMS, aDBS, and other stimulation interfaces:** The temporal association of real stimulation events, valid acquisition intervals, and state estimates is required, distinguishing artifacts, genuine evoked activity, and safety-related outputs.
- **Brain–spinal cord interfaces:** Brain activity, decoding, stimulation, EMG, and movement have different time scales, and engineering latency must be distinguished from neuromuscular response.
- **Imaging-based BCIs:** The time range of sampling and reconstruction, the physical imaging latency, and the physiological response are distinct levels.

This node divides the work with "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation and Recording Timing Coordination|Stimulation and Recording Timing Coordination]]": the latter focuses on synchronized stimulation recording, artifacts, and data validity; this node focuses on how to establish a time base and independently verify event times. Together with "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Closed-Loop Online Debugging|Closed-Loop Online Debugging]]" it supports causal operation testing, and it provides "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Fault Detection and Degraded-Mode Control|Fault Detection and Degraded-Mode Control]]" with reviewable evidence about timeouts, stale data, and synchronization anomalies.

## Representative studies and reproducibility information

### 1. BCI2000 system latency measurement

(Wilson et al., 2010, IEEE TBME) proposed actual measurement of different timing stages of a BCI system, covering acquisition, processing, and feedback output, and compared several typical experimental configurations. The publicly retrievable full text reports that a preliminary test of one Bluetooth connection showed an ADC latency of about 40 ms, with greater latency jitter than a serial interface. That result pertains to the specific device and configuration at the time of the study and cannot be interpreted as all Bluetooth EEG having 40 ms latency, nor is it the end-to-end latency of the system.

PubMed bibliographic identity, the formal abstract, and retrievable excerpts of the public manuscript were verified at <https://pmc.ncbi.nlm.nih.gov/articles/PMC3161621/>; direct access to the full text was restricted. Not all measured conditions in Table II were rechecked item by item, and the [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] test tools were not run.

### 2. LSL multimodal synchronization

(Kothe et al., 2025, Imaging Neurosci) describes per-sample timestamps, network clock synchronization, and offset and jitter handling in LSL, and discusses independent measurement of device-internal timing bias. A retrievable figure caption reports that in one EEG/EMG synchronization experiment, the difference between the two signals after correcting offset and jitter was less than 0.5 ms.

This result is a relative alignment performance under a specific configuration and correction conditions; it is not a guarantee that all LSL streams, devices, networks, and real-time control achieve 0.5 ms, nor is it equal to one-way network latency or complete BCI output latency. The formal PubMed abstract, retrievable PMC figure captions, and official documentation were verified; the residual statistics of that figure, the measurement equipment, and all correction steps were not independently reproduced or fully checked.

The official documentation (LSL, v1.13 Documentation, Time Synchronization) provides interfaces and processing notes related to time synchronization. Practical use requires recording the installed version, the timestamp generation mechanism, clock correction, and device-offset verification, rather than citing only the name of the `stable` documentation.

### 3. Independent benchmarks for stimulus presentation and response time

(Bridges et al., 2020, PeerJ) compared the visual, auditory, and response-time performance of experiment-generation software in laboratory and online environments, using independent measurement methods such as the Black Box Toolkit. The study emphasizes the distinction between accuracy and precision and notes that absolute timing accuracy in browser environments may be poor. For reaction-time precision measured with a high-performance keypad, the abstract reports that most packages were below 10 ms in all tested browsers and that PsychoPy was below 3.5 ms in all tested browsers. The numbers here are precision in the study's specific measurements, not absolute reaction-time error, stimulus presentation latency, or BCI latency.

The formal abstract and the retrievable PMC full text were verified; the study provides public entry points to its OSF experimental code, raw data, and analysis code. This round has not yet located and pinned the specific archived version or executed the experiment, so no unverified repository address is generated.

### 4. Network clock protocols

(Mills et al., 2010, RFC 5905) provides the NTPv4 protocol and the four-timestamp offset/round-trip-delay relationships. The official IETF HTML text and related retrievable excerpts were verified; the error expression for path asymmetry in this document is a mathematical derivation based on that relationship.

(IEEE, 1588-2019) The official catalog entry and DOI were verified; it addresses precision clock synchronization for networked measurement and control systems. The complete standard text was not obtained, so unverified configurations, performance limits, or test clauses are not cited. Whatever time protocol is used in an experiment does not exempt the physical event latency from independent verification.

## Applicable limitations and failure conditions

- Clock synchronization cannot correct all device-internal, sampling, and output latency; a software marker is not necessarily a real physical event.
- Two-way network clock estimation depends on path and timestamp conditions, and asymmetry can produce a fixed bias.
- A fixed clock mapping cannot cover restarts, jumps, or complex drift; explicit time segments and uncertainties are required.
- Offline smoothing, two-pass filtering, and whole-session alignment cannot be used directly to describe the performance of a real-time causal system.
- A high update rate does not mean low end-to-end latency, and a low mean latency does not mean the absence of tail latency or failures.
- Physiological response time and electronic link latency must be separated; unobservable true intent cannot be used directly as reference ground truth.
- Any abnormal-condition verification of clinical stimulation or hazardous actuators must follow approved non-clinical and professional safety plans.

To be supplemented: the clock topology of the target BCI's actual devices, calibration reports of independent timing instruments, actual synchronization and latency distributions, long-run and reconnection data, formal IEEE clauses, and modality-specific matching-condition benchmarks. This document did not perform physical device measurements; all examples are mathematical illustrations or literature observations with stated conditions, and no general latency acceptance values are given.

## Related nodes

Closed-loop online debugging; stimulation and recording timing coordination; fault detection and degraded-mode control; software version and model traceability; functional ultrasound imaging (fUS); brain-triggered spinal cord stimulation. The actual archive paths and bidirectional link targets have not been verified, so plain-text associations are retained for now.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wilson et al., 2010, IEEE TBME) | Wilson JA, Mellinger J, Schalk G, Williams JC. A procedure for measuring latencies in brain-computer interfaces | 57(7):1785–1797 | <https://doi.org/10.1109/TBME.2010.2047259> | Original BCI engineering study | Formal abstract and PMC-retrieved full text; ADC, processing, actual feedback, and specific Bluetooth observations; not recomputed |
| (Kothe et al., 2025, Imaging Neurosci) | Kothe C et al. The lab streaming layer for synchronized multimodal recording | 3:IMAG.a.136 | <https://doi.org/10.1162/IMAG.a.136> | Method and software study | Formal abstract and figure captions retrieved from PMC <https://pmc.ncbi.nlm.nih.gov/articles/PMC12434378/>; device offset and synchronization examples |
| (LSL, v1.13 Documentation, Time Synchronization) | Lab Streaming Layer contributors. Time Synchronization | 1.13 documentation page, verified 2026-12-08 | <https://labstreaminglayer.readthedocs.io/info/time_synchronization.html> | Official software documentation | Clock correction, jitter smoothing, and timestamps; URL updates with versions, code not executed |
| (Mills et al., 2010, RFC 5905) | Mills D et al. Network Time Protocol Version 4: Protocol and Algorithms Specification | RFC 5905, 2010-06 | <https://datatracker.ietf.org/doc/html/rfc5905> | Internet protocol specification | Official IETF HTML; four-timestamp relationship; not a BCI latency guarantee |
| (IEEE, 1588-2019) | IEEE. IEEE Standard for a Precision Clock Synchronization Protocol for Networked Measurement and Control Systems | IEEE Std 1588-2019 | <https://doi.org/10.1109/IEEESTD.2020.9120376> | International technical standard | Official IEEE catalog and scope; full formal text and performance clauses not obtained |
| (Bridges et al., 2020, PeerJ) | Bridges D, Pitiot A, MacAskill MR, Peirce JW. The timing mega-study: comparing a range of experiment generators, both lab-based and online | 8:e9414 | <https://pubmed.ncbi.nlm.nih.gov/33005482/> | Independent experimental timing benchmark study | Formal abstract and PMC <https://pmc.ncbi.nlm.nih.gov/articles/PMC7512138/> retrieved excerpts; actual measurement, precision, and accuracy |
