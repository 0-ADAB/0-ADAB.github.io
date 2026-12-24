---
publish: true
type: hardware
title: Event Triggering and Synchronization Hardware
description: Event pulses, digital I/O, hardware clocks, cross-device synchronization, measurement of real physical events, and timing-error verification in neural recording and closed-loop brain–computer interfaces.
aliases:
- Event trigger hardware
- Hardware synchronization
- TTL trigger interface
- Event marker device
- 同步触发模块
review_status: needs_review
agent: GPT-6.2
---

# Event Triggering and Synchronization Hardware

> **One-sentence introduction:** Event triggering and synchronization hardware is the physical interface that establishes temporal relationships among neural recording, stimulation, and behavioral devices through mechanisms such as digital or analog event signals, hardware clocks, and timestamps; in brain–computer interfaces it supports event-locked analysis, multimodal fusion, and closed-loop control (Appelhoff & Stenner, 2021, Behav. Res. Methods; Artoni et al., 2017, Front. Hum. Neurosci.).

## Quick Understanding

When an experimental program requires a graphic to appear on screen, the event in the program, the actual illumination of the display, and the event marker saved by the recording system can occur at different times. Trigger hardware can deliver an observable electrical event to the recording device or issue a start request to a stimulator; synchronization hardware helps establish the relationship between the clocks or sampling times of different devices. An accurate event marker does not mean the actual stimulation also occurred accurately.

For example, in a P300 brain–computer interface (BCI), event-related potentials must be analyzed relative to the true stimulus time; in motor-imagery combined with EMG recording, drift between independent clocks can gradually misalign the originally corresponding movement and EEG times; in closed-loop stimulation, one must further determine whether the stimulation output actually occurred and whether the brain state still satisfied the control condition at that time (Appelhoff & Stenner, 2021, Behav. Res. Methods; Artoni et al., 2017, Front. Hum. Neurosci.; LSL, accessed 2026, Time Synchronization).

## Device Definition and Function

| Object | Function and boundary |
| --- | --- |
| Event trigger | Generates or receives an event signal with defined semantics, which can serve as a start request or an event marker. |
| Digital I/O | Conveys logic states, event codes, or control requests; need not have an independent timestamp. |
| Event-timestamp module | Records the event occurrence time or count value within a specified clock domain. |
| Hardware sampling clock | Provides the sampling period or a corresponding time base. |
| Synchronization pulse and distribution module | Distributes a common event or clock reference to multiple devices. |
| Photodiode, microphone, motion sensor, etc. | Detects actual optical, acoustic, or mechanical output and can establish a real physical-event reference. |
| Digital isolator | Conveys logic states across an electrical isolation boundary; it is not a time-synchronization algorithm. |
| Data-stream synchronization software | Estimates clock offset and unifies the time coordinate; can work together with hardware triggers. |
| Stimulator and actuator | Produces the actual physical output; receiving a trigger does not mean output has been completed. |

Source: (VPixx, accessed 2026, DATAPixx3; Intan Technologies, accessed 2026, RHD Controller; Appelhoff & Stenner, 2021, Behav. Res. Methods; LSL, accessed 2026, Time Synchronization).

This article focuses on hardware event interfaces and time bases, and does not expand on the complete experimental workflows of ERP, SSVEP, or phase-triggered stimulation. Triggering, marking, synchronization, and real-time control can be carried out by the same device, but they are distinct functions. Hardware synchronization need not mean all devices start sampling simultaneously; as long as the temporal relationship is reliably characterized, the corresponding data alignment can be achieved.

## Physical Structure and Working Principle

### Trigger Signals and Logic Interfaces

Digital triggers commonly represent events by logic high and low levels and their transitions. Equipment documentation often uses the term TTL (transistor–transistor logic) trigger, but a specific device may use TTL-compatible CMOS logic, and the actual electrical thresholds, allowed input ranges, and output load capability are not identical. An interface name cannot replace an electrical specification.

| Form | Content expressed | Key constraints |
| --- | --- | --- |
| Single-line pulse | Event occurrence or start request | Active polarity, pulse width, edge, interval between repeated events. |
| Multi-bit parallel encoding | Event category and state | Consistency of multi-bit updates, read moment, encoding table, and conflicts. |
| Digital level gating | A period of permission or activation | Distinguish a sustained state from discrete edges. |
| Serial communication and conversion module | Digital events generated via commands | Software scheduling, serial transmission, buffering, and conversion delay. |
| Analog event waveform | Physical event represented by amplitude or threshold | Sampling rate, filtering, noise, and decision criteria. |
| Shared clock or reference pulse | Frequency reference or temporal relationship | Clock compatibility, synchronization protocol, path skew, and loss-of-lock behavior. |

Source: (Appelhoff & Stenner, 2021, Behav. Res. Methods; VPixx, accessed 2026, DATAPixx3; Intan Technologies, accessed 2026, RHS Controller).

For parallel events that carry category information, the receiving device must be able to obtain a stable code at the active moment; if changes on different lines are not synchronized, an intermediate state may be read. Some acquisition devices continuously sample digital inputs, while others capture edges with independent event logic or save counter timestamps; the two can respond differently to short pulses and consecutive events.

### Typical Hardware Components

| Module | Responsibility and engineering significance |
| --- | --- |
| Microcontroller (MCU) | Receives commands, manages digital I/O, generates events, or uses timers. |
| FPGA or programmable logic | Provides parallel timing and hardware event handling in specific implementations. |
| Oscillator, clock distribution, and phase-locked circuits | Provide or distribute the hardware time base. |
| Input buffering and level conversion | Adapt to the corresponding digital signal or improve edge recognition. |
| Output drivers and fan-out | Provide logic outputs to paired devices; load and channel skew must be checked. |
| Counters and event capture | Record the local count value corresponding to an edge. |
| Buffer storage and host interface | Save events and data for later transfer; the transfer moment is not the event moment. |
| Isolation module (as designed) | Convey events or clocks across a specified boundary, possibly adding extra delay. |
| Physical-event detector | Obtains measurement references of actual outputs such as light, sound, or displacement. |

Source: (VPixx, accessed 2026, DATAPixx3; VPixx, accessed 2026, Digital Scope; Appelhoff & Stenner, 2021, Behav. Res. Methods). These modules are not required to be integrated into a single device; the specific timers, oscillator types, and input-capture modes should be confirmed by model.

### Sampling Time and Event Quantization

Let the ideal uniform sampling frequency be $f_s$ (S/s); the sampling period is:

$$
T_s=\frac{1}{f_s}
$$

If an event can only be identified from the change in digital state between adjacent samples, and no additional sub-sample time estimation is used, its temporal resolution is constrained by $T_s$. For example, 1 kS/s corresponds to an ideal sampling interval of 1 ms. This is a mathematical conversion and does not mean the system timing error is necessarily no more than 1 ms.

For ideal periodic sampling, when the first sample at which a change is observed is used to mark the event, the quantization delay can fall within one sampling interval; input filtering, detection method, pulse width, clock error, and dropped samples must also be considered. Only under specific assumptions such as uniformly distributed error is the standard deviation of the quantization error $T_s/\sqrt{12}$. Hardware edge capture can have count precision independent of the neural data sampling rate, but a mapping between event counts and neural samples must subsequently be established.

### Clock Offset, Frequency Deviation, and Drift

The local times of two devices can be approximated over a finite interval as:

$$
t_B=\alpha t_A+\beta+\epsilon(t)
$$

$t_A$ and $t_B$ are the times of the two clocks (s), $\alpha$ is the relative clock rate (dimensionless), $\beta$ is the time offset (s), and $\epsilon(t)$ is the residual error not explained by the linear model. The ppm (parts per million) representation of relative frequency error can be written as $(\alpha-1)\times10^6$.

For example, assuming the relative frequency deviation of two devices is 20 ppm and remains constant over the whole interval, a relative time drift of about 72 ms may accumulate over 1 h; this is an example calculation, not a specific oscillator specification. Aligning the two timestamps only at the start of recording cannot eliminate subsequent drift.

| Synchronization strategy | Function achievable | Limitations |
| --- | --- | --- |
| Common sampling clock | Establishes a common sampling-frequency reference among compatible devices | Does not guarantee identical input-filter delay or sampling start phase. |
| Common start pulse | Establishes a start-event relationship | Independent clocks may still gradually diverge. |
| Periodic synchronization markers | Provides multiple reference points for cross-device time mapping | Depends on reliable event detection and the mapping model. |
| Device timestamps and host-clock mapping | Converts time coordinates for independent data streams | Timestamps may already include acquisition, buffering, or interface delay. |
| Synchronous acquisition of multiple input types on one device | Records events and neural signals on a common hardware time base | Group delay of each analog channel still needs evaluation. |

Source: (Artoni et al., 2017, Front. Hum. Neurosci.; LSL, accessed 2026, Time Synchronization; Intan Technologies, accessed 2026, RHD Controller). The linear clock model does not apply to all cases of temperature change, clock jumps, or data interruption.

### Real Physical Events and Timestamps

For a stimulation event, one can define at least the software request time $t_{\mathrm{cmd}}$, the trigger output time $t_{\mathrm{trig}}$, the true physical output time $t_{\mathrm{phys}}$, and the record marker time $t_{\mathrm{mark}}$. When these quantities have been unified into the same time coordinate:

$$
\Delta t_{\mathrm{mark}}=t_{\mathrm{phys}}-t_{\mathrm{mark}}
$$

$\Delta t_{\mathrm{mark}}$ is the offset of the real physical event relative to the record marker. A positive value means the physical output is later than the marker. Its mean, standard deviation, quantiles, and anomalous events characterize different aspects respectively; an average latency alone is not sufficient.

Photoelectric detection can measure the true luminance change at a specified display location, acoustic detection can measure acoustic events, and motion sensing can provide the time a mechanical action occurs. Different sensors also have their own responses and measurement thresholds; their results do not necessarily represent the precise moment a human percept occurs. Video-frame synchronization markers can still deviate from display line-by-line scanning, backlighting, and pixel response (VPixx, accessed 2026, DATAPixx3).

### Closed-Loop Timing

In a closed loop, a series of time intervals can describe the latency from brain-signal acquisition to actuator output. Acquisition, data buffering, feature computation, decision, communication, hardware triggering, and physical response can all contribute latency. Parallel or overlapping stages cannot be mechanically summed by taking each stage's maximum.

For a periodic frequency $f$ (Hz), if there is a fixed time offset $\Delta t$ (s), the absolute ideal phase error is:

$$
|\Delta\phi|=2\pi f|\Delta t|
$$

in rad, and can be taken modulo the period. This relationship explains the engineering constraints of phase-sensitive BCIs; it does not imply that all brain rhythms are stable sinusoidal signals, nor is it a basis for clinical stimulation configuration. The accuracy of time synchronization, prediction error, and real-time response latency all need to be measured separately.

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Check condition |
| --- | --- | --- |
| Number of input and output channels | count | Distinguish physical lines, logical encoding, and bidirectional channels. |
| Digital logic range | V | Input high/low thresholds, allowed range, output load conditions. |
| Timestamp resolution | s, count period | Not equal to true time accuracy. |
| Input capture and output latency | µs, ms | Specify start/end events, hardware and software paths. |
| Latency jitter | SD, quantiles, etc. | Indicate whether latency fluctuation or event-interval fluctuation is computed. |
| Multi-channel skew | s | Relative time difference of the same event at different ports. |
| Shortest identifiable pulse | s | Depends on input detection and sampling method. |
| Clock frequency stability | ppm, etc. | Temperature, time, reference, and aging conditions. |
| Missing or duplicated events | ratio, count | Specify the total number of events and the detection criterion. |
| Buffer and maximum event throughput | events/s, capacity | Distinguish sustained and burst loads. |
| Physical-event alignment error | ms, distribution | Use independent sensors and a common time reference. |

Source: (VPixx, accessed 2026, Digital Scope; Appelhoff & Stenner, 2021, Behav. Res. Methods; Artoni et al., 2017, Front. Hum. Neurosci.).

### Research-Grade Synchronization Device: VPixx DATAPixx3

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Digital inputs | 24 | DATAPixx3, DB25 | Manufacturer claim | (VPixx, accessed 2026, DATAPixx3) |
| Digital outputs | 24 | Same model, DB25 | Manufacturer claim | Same as above |
| Input tolerance voltage | 5 V | Official digital input specification | Manufacturer claim | Same as above |
| Analog inputs | 16 single-ended or 8 differential | Corresponding analog subsystem | Manufacturer claim | Same as above |
| Analog input quantization | 16 bit | Corresponding ADC | Manufacturer claim | Same as above |
| Maximum analog sampling rate | 200 kS/s per channel | Manufacturer states simultaneous sampling of each channel | Manufacturer claim | Same as above |
| Digital change logging rate | 1 MHz | Gen 2, firmware revision 29 or higher, Digital Scope mode | Manufacturer claim | (VPixx, accessed 2026, Digital Scope) |

A 1 MHz logging rate corresponds to an ideal time interval of 1 µs, but one cannot claim on this basis that actual display illumination, neural recording, or the complete experiment achieves 1 µs end-to-end accuracy. The manufacturer also notes that earlier Lite/Full products differ in analog and audio functions; the actual hardware and firmware must be checked rather than carrying over all functions from the latest page.

### Electrophysiology Recording Controllers: Intan RHD and RHS

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Digital input/output | 2 each | RHD Recording Controller base configuration | Manufacturer claim | (Intan Technologies, accessed 2026, RHD Controller) |
| Analog input/output | 2 each, ±10 V | Same controller | Manufacturer claim | Same as above |
| Expanded digital input/output | 16 each | Paired I/O Expander | Manufacturer claim | Same as above |
| Expanded analog input/output | 8 each | Paired I/O Expander | Manufacturer claim | Same as above |
| Recording and triggering | Analog and digital inputs recorded synchronously with amplifier waveforms | RHD | Manufacturer feature | Same as above |
| Stimulation triggering | Digital or analog inputs can trigger stimulation or segmented recording | RHS Stim/Recording Controller | Manufacturer feature | (Intan Technologies, accessed 2026, RHS Controller) |

RHD and RHS are not interchangeable systems. The official site does not give edge-capture error or cross-device relative skew for the above I/O in all configurations; this node does not supply precise latency. A trigger being able to execute stimulation does not mean the stimulation safety state has been independently verified.

## Interface and Conditions of Use

- Electrical interface: Check logic range, input/output direction, reference potential, isolation boundary, connectors, and load. Do not assume direct connectivity merely because both parties claim TTL.
- Event semantics: Specify edges, states, category codes, repeated events, and abnormal states; distinguish sending, receiving, execution, and actual output.
- Clock interface: Record shared clocks, device-independent clocks, clock-offset measurements, and the clock domain in which timestamps reside.
- Real output interface: The timing of stimulation or action should be clarified through the corresponding physical observation, avoiding treating the program's time marker as the real output.
- Data interface: Preserve raw event values, sample counts, raw timestamps, correction models, missing data, and firmware version to enable reanalysis.
- Human connection boundary: Trigger lines may create additional electrical paths. When combined with neural recording, stimulation, or other medical systems, isolation and faults must be evaluated within approved system combinations.
- Closed-loop control: Under false triggering, communication interruption, clock loss of lock, and event expiry, the system should have a safe state matching its intended use.

Source: (LSL, accessed 2026, Time Synchronization; VPixx, accessed 2026, DATAPixx3; Intan Technologies, accessed 2026, RHS Controller; FDA, 2021, Implanted BCI Guidance).

## Relationship to Brain–Computer Interfaces

| BCI scenario | Synchronization hardware responsibility | Evaluation focus |
| --- | --- | --- |
| P300 and other ERPs | Mark events and align them with neural samples | Real event onset, time offset, and jitter. |
| SSVEP and coded visual stimulation | Save stimulus time, state, or coded events | Phase error, dropped frames, and real optical waveform. |
| Motor imagery and motor attempt | Align cues, brain signals, and feedback | Differences between cues and real actions or feedback occurrence. |
| EEG–EMG and kinematics fusion | Establish temporal relationships among different data streams | Clock drift, sampling-rate error, and filter delay. |
| Brain-state-dependent stimulation | Provide constrained event requests to the stimulator | Total latency of estimation, control, triggering, and physical stimulation. |

Source: (Artoni et al., 2017, Front. Hum. Neurosci.; LSL, accessed 2026, Time Synchronization; Intan Technologies, accessed 2026, RHS Controller). Event markers themselves do not identify brain states, nor do they increase the neural-recording sampling rate. Their value lies in clarifying the temporal meaning of data, avoiding misattribution, and supporting reproducible closed-loop evaluation.

## Performance Verification and Research Evidence

### USB Event-Marking Comparative Study

Appelhoff and Stenner (2021), in simulated experiments on Windows and Linux, compared the native parallel port, four MCUs, and a LabJack U3, acquired digital events with LabStreamer, and evaluated latency and jitter with an LSL time reference.

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Number of MCUs | 4 | Arduino Uno, Leonardo, Teensy LC, Teensy 3.2 | Study configuration | (Appelhoff & Stenner, 2021, Behav. Res. Methods) |
| Digital measurement sampling rate | 10 kHz | LabStreamer input | Study configuration | Same as above |
| MCU marker latency | Less than 1 ms | The paper's simulated experiment and time reference | Study result | Same as above |
| LabJack U3 abnormal latency | Up to 7 ms | Windows, outlier results in writeRegister mode | Study observation | Same as above |

The study shows that, among the implementations tested, USB MCUs can replace traditional parallel ports for event marking, but it does not prove that all USB devices have the same latency. Its reference time is based on simulated key presses and host events, and the result is not the total error from actual display illumination to an EEG sample. macOS was not included in the tests. The LabJack result also shows that the calling method and host environment change the actual performance of the hardware chain.

### EEG–EMG Cross-Device Synchronization Verification

The paper by Artoni et al. appeared in Frontiers in Human Neuroscience, volume 11, 2017, and was formally published online in January 2018. The study corrected the temporal relationship among different devices through common events and linear resampling, reporting 1.7 ms jitter and an alignment-error range of −5 to 5 ms over a 10 min recording. The authors also emphasize that manufacturer-claimed sampling rates are insufficient to guarantee synchronization.

This study is a synchronization-technique verification for a specific EEG–EMG combination; the result cannot be transferred as synchronization accuracy for all wireless sensors. Here the formal abstract is used; its specific pulse-connection procedures involving human electrodes are not reproduced, and the complete curves of per-device nonlinear error were not verified (Artoni et al., 2017, Front. Hum. Neurosci.).

### Boundaries of Software Time Mapping

The Lab Streaming Layer (LSL) documentation states that it can save local timestamps and estimates of clock offset across hosts; for regularly sampled data, clock mapping and de-jittering can be performed at import. But if a device has unknown acquisition or buffering delay before data enter LSL, host-clock correction alone cannot recover the true event time. For devices that do not share the LSL time base, the documentation also discusses common hardware pulses and independent clock mapping (LSL, accessed 2026, Time Synchronization).

### Verification Levels

| Level | Independent measurement object | Not a substitute for |
| --- | --- | --- |
| Output event bench test | Digital edges, repeatability, encoding, and skew between ports | Actual stimulation output. |
| Input capture | Error and omissions from input to timestamp | Group delay of neural analog channels. |
| Multi-device clock | Offset, drift, residuals, and loss of lock | Human neural response time. |
| Physical output measurement | Optical, acoustic, or mechanical events and their markers | Brain-state prediction and clinical effect. |
| Online closed-loop evaluation | Latency distribution and failures from measurement to actual execution | Universal performance of all device versions. |

The above is an evaluation framework compiled from verified device documentation and research, not a test report completed by this node itself.

## Safety, Reliability, and Limits of Applicability

| Risk or limitation | Engineering significance |
| --- | --- |
| False or repeated triggering | Can change the task or cause unintended execution, especially when a stimulator is involved. |
| Missed events and encoding errors | Can produce incorrect trial classification or closed-loop states. |
| Clock drift and jumps | Fixed-delay correction is insufficient to handle changing temporal relationships. |
| Host scheduling and buffering | Can produce long-tail errors beyond the average latency. |
| Input level incompatibility | Can cause erroneous recognition or interface damage. |
| Added electrical loops | Can affect noise, isolation, and the safety of human-connected systems. |
| Actual stimulation not measured | Precise event marking does not prove that stimulation actually occurred. |
| Version dependence | Changes in firmware, operating system, drivers, and configuration can alter timing. |

Source: (Appelhoff & Stenner, 2021, Behav. Res. Methods; Artoni et al., 2017, Front. Hum. Neurosci.; FDA, 2021, Implanted BCI Guidance).

The FDA 2021 guidance on implanted BCIs addresses non-clinical testing and clinical study design for devices intended for patients with paralysis or amputation; timing tests of a single synchronization device cannot replace risk assessment of the whole system. This node has not obtained all electrical-safety reports and complete cross-device compatibility verification for the listed devices, and does not provide human stimulation-trigger configurations, rewiring, or fault-bypass schemes.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Appelhoff & Stenner, 2021, Behav. Res. Methods) | Stefan Appelhoff, Tristan Stenner. In COM we trust: Feasibility of USB-based event marking | Behavior Research Methods 53(6), 2450–2455 | [DOI](https://doi.org/10.3758/s13428-021-01571-z) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33852129/) | Independent bench study; abstract and publisher methods and discussion | Four MCUs, LabJack, latency, outliers, and operating-system limitations. |
| (Artoni et al., 2017, Front. Hum. Neurosci.) | Fiorenzo Artoni et al. Effective Synchronization of EEG and EMG for Mobile Brain/Body Imaging in Clinical Settings | Frontiers in Human Neuroscience 11, 652; published online 2018-01-11 | [DOI](https://doi.org/10.3389/fnhum.2017.00652) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/29379427/) | Original study on synchronization technique; formal abstract | Cross-device common events, drift, and 10 min error; cited by volume and year. |
| (VPixx, accessed 2026, DATAPixx3) | VPixx Technologies. DATAPixx3 Video I/O Hub | Official hardware webpage, accessed 2026-12-08 | [Technical documentation](https://docs.vpixx.com/hardware/datapixx3) | Manufacturer material | I/O and ADC specifications, Pixel Mode, version differences. |
| (VPixx, accessed 2026, Digital Scope) | VPixx Technologies. Logging Digital Inputs and Outputs with the DATAPixx3's Digital Scope | Official technical webpage, accessed 2026-12-08 | [Technical documentation](https://docs.vpixx.com/vocal/logging-digital-inputs-and-outputs-with-the-datapixx3-s-digital-scope) | Manufacturer material | Gen 2 firmware 29 and above, 1 MHz logging. |
| (Intan Technologies, accessed 2026, RHD Controller) | Intan Technologies. RHD Recording Controller | Official product page, accessed 2026-12-08 | [Website](https://www.intantech.com/recording_controller.html) | Manufacturer material | Base and expanded I/O, synchronous recording features. |
| (Intan Technologies, accessed 2026, RHS Controller) | Intan Technologies. RHS Stim/Recording Controller | Official product page, accessed 2026-12-08 | [Website](https://www.intantech.com/stim_record_controller.html) | Manufacturer material | Synchronous recording and stimulation-trigger features; not a whole-system latency test. |
| (LSL, accessed 2026, Time Synchronization) | Lab Streaming Layer. Time Synchronization | LSL 1.13 online documentation, accessed 2026-12-08 | [Documentation](https://labstreaminglayer.readthedocs.io/info/time_synchronization.html) | Project's official technical documentation | Clock mapping, offset, and hardware common events; not independent hardware-performance evidence. |
| (FDA, 2021, Implanted BCI Guidance) | U.S. FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, May 2021 | [Official guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Public description of regulatory guidance | Scope and verification background; unverified complete clauses are not cited. |
