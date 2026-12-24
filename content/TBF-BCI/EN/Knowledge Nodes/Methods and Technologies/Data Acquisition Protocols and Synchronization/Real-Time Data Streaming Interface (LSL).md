---
publish: true
aliases:
  - Lab Streaming Layer
  - LSL
  - liblsl
  - pylsl
  - Real-time neural data streaming interface
title: Real-Time Data Streaming Interface (LSL)
description: Centered on the Lab Streaming Layer publish–subscribe architecture, stream metadata, timestamps and network time correction, chunk transfer, buffering, reconnection recovery, XDF recording, and real-time processing acceptance, explaining its interface semantics and real-time boundaries in BCI.
created: 2026-12-19T06:26:14.983Z
---

# Real-Time Data Streaming Interface (LSL)

> **One-sentence introduction:** The Lab Streaming Layer (LSL) is a network publish–subscribe and synchronization interface for experimental measurement time series that uses stream metadata, per-sample timestamps, and cross-host clock offset estimation to support near-real-time reading and multi-stream recording; by itself it does not guarantee accuracy of device physical sampling times, timely execution of control commands, or hard real-time deadlines (Kothe et al., 2025, Imaging Neurosci; LSL, 1.13, Introduction).

## Quick Understanding

EEG acquisition applications send each multichannel sample to an LSL outlet; decoding applications find it through a resolver and then establish an inlet to receive data. Experiment programs can also independently publish event marker streams; recording programs can subscribe simultaneously to neural signals, behavioral data, and events. Senders need not design dedicated files or network protocols for each receiving application.

However, a stream having been discovered does not mean it is the correct device for this experiment; successfully reading samples does not mean no historical samples were lost; and data carrying timestamps does not mean the timestamps represent the ADC's physical sampling instants. Real-time applications must separately manage stream identity, data integrity, a unified time coordinate, data freshness, and control safety state.

## Method Objectives and Applicable Conditions

### 1. System Responsibilities

| Object | Responsibility | Not guaranteed |
| --- | --- | --- |
| liblsl | Core discovery, transport, time correction, and interfaces | Correct hardware driver, hard real time |
| outlet | Publish a data stream with a fixed structure | Automatic measurement of device-internal latency |
| resolver | Find available streams | Automatically determine the unique correct source from the name |
| inlet | Subscribe to a stream and read data and metadata | Never dropping samples or permanently retaining all history |
| LabRecorder | Write multiple streams and synchronization information to XDF | Authenticity of experimental labels, and that all expected streams were recorded |
| XDF importer | Read recordings and perform time correction according to options | That offline correction can be used as-is for causal online processing |
| BCI application | Features, decoding, fusion, output, and quality gating | That LSL automatically provides controllers and safety certification |

(Kothe et al., 2025, Imaging Neurosci; LSL, 1.13, Introduction)

This node focuses on the LSL interface and real-time application implementation. The multimodal data synchronization node discusses the mathematics of cross-device time domains and measured error budgets; the event triggering node discusses physical event measurement. LSL is one tool for implementing synchronization, not the whole of either method.

### 2. Task Differences for Real-Time Interfaces

Single-stream continuous decoding may care more about data arrival latency than multi-device temporal consistency; event-locked decoding such as P300 must map markers and EEG to a unified clock; EEG–EMG fusion needs to manage the valid coverage of two regularly sampled streams simultaneously; motion cameras and task markers may be irregularly sampled and should not be forcibly linearly dejittered. LSL is primarily aimed at controlled experimental local area networks; it is not a general-purpose message bus for the open Internet, nor a certified control link for medical devices (LSL, 1.13, Time Synchronization; Kothe et al., 2025, Imaging Neurosci).

## Basic Principles

### 1. Stream Structure and Identity Contract

A stream consists of a sample sequence $(x_n,t_n)$. For a numeric stream with a fixed number $C$ of channels, $x_n\in\mathbb R^C$ (the actual type is declared by the stream); all channels in the same sample share one timestamp. If a device scans channels sequentially rather than sampling them simultaneously, one LSL sample timestamp cannot automatically express the per-channel sampling phase difference; this must be handled in the device adaptation layer or recorded.

`StreamInfo` declares the name, type, channel count, nominal sampling rate, data type, and source ID; extended XML metadata can record channel labels, units, and device descriptions. A nominal sampling rate of zero indicates an irregular stream; 0 must not be treated as an actual physical sampling frequency. A stream's data format and channel structure should remain consistent throughout publication. Objects with different sampling rates, types, or semantics should preferably be published separately rather than mixing string events and floating-point waveforms in the same fixed numeric sample.

`source_id` should be stable and uniquely identify the expected source, so that connections can be recognized and recovered; it is not an access credential or encrypted identity. Names, types, and channel counts can repeat. After resolving candidate streams, the application should verify the source ID, channel dictionary, units, sampling rate, device, and session information; when multiple candidates appear, it should refuse to silently choose the first item. Even if the source ID is correct, the stream instance, metadata, and sampling continuity after restart still need revalidation (LSL, 1.13, Introduction; liblsl, 1.13, Stream Outlets; liblsl, 1.18, Recovery).

### 2. Clock and Timestamp Semantics

LSL's `local_clock()` returns a monotonic high-precision clock in seconds whose origin does not represent UTC, calendar time, or experiment start. For the sending host clock $c_s$ and receiving host clock $c_r$, LSL `time_correction()` gives the correction $\hat\Delta$ to be added to remote timestamps:

$$
\hat t_r=t_s+\hat\Delta(t_s).
$$

This requires $t_s$ to be a time in the sending host's LSL clock domain. A device's own counter $c_d$ must first be mapped to the sender clock through validation, e.g., $t_s=\alpha c_d+\beta$; directly writing the Unix epoch or device startup counts into ordinary LSL timestamps would make the default correction meaningless. If a custom shared hardware clock is used, its relationship to ordinary LSL time and the importer's correction configuration must be made explicit (LSL, 1.13, FAQs; liblsl, 1.13, Stream Inlets).

Timestamps should preferably express an estimate of the sampling/physical event instant. If the device provides only the time at which data arrive at the sending host, a measured fixed device delay $d$ can be used as $\hat t_s=t_{\rm arrival}-\hat d$. A guessed constant must not be subtracted arbitrarily without measurement. This correction only reduces estimation bias; it does not recover device-internal jitter, nor does it make data arrive earlier.

### 3. NTP-Type Time Correction and Path Asymmetry

Let A's packet send and receive times be $t_0,t_3$, and B's packet receive and reply times be $t_1,t_2$. Assuming the clock rate is stable during the exchange, B's estimated offset relative to A and the RTT are

$$
\theta=\frac{(t_1-t_0)+(t_2-t_3)}2,\qquad
r=(t_3-t_0)-(t_2-t_1).
$$

Mapping B's time to A requires subtracting $\theta$ under this definition; the LSL API returns a correction intended to be added, and the two must not be confused. If the forward and reverse delays are $d_f,d_b$, respectively, the offset error is $(d_f-d_b)/2$. LSL periodically exchanges multiple packets and uses low-RTT estimates to reduce queuing noise; the formal paper describes a typical default correction period of about 5 s. Low RTT does not rule out persistent path asymmetry, nor can it measure latencies inside the ADC, USB, wireless acquisition, and driver buffers (Kothe et al., 2025, Imaging Neurosci; LSL, 1.13, Time Synchronization).

The uncertainty in the extended `time_correction` interface is related to RTT and is not a complete confidence interval for the physical sampling error of the device. The first time-correction estimate may block; the application should complete stream establishment and time-correction checks before formal control, rather than calling it for the first time within a critical output cycle (liblsl, 1.13, Stream Inlets).

### 4. Raw Timestamps, Online Post-Processing, and Offline Correction

By default the inlet can return raw timestamps. Depending on the installed version, post-processing such as `proc_clocksync` (mapping remote time to the receiving clock), `proc_dejitter` (smoothing timestamps of regular streams), and `proc_monotonize` (keeping timestamps monotonic) can be configured. Enabling automatic clock correction and then manually adding the correction again results in double correction. After timestamp post-processing is enabled, the raw value at the receiver may not be recoverable by inverting the processed value; therefore scientific recording should preferably save the raw stream and offset information separately. Monotonization cannot recover lost samples or prove that true sampling times are monotonic.

For regular, continuous data, one can fit offline

$$
\hat t_n=a+bn,\qquad f_{\rm eff}=1/b,
$$

to remove some jitter related to arrival time; discontinuous intervals should first be identified and segmented. Dejittering for regular sampling is not applicable to markers, variable-frame-rate video, or truly irregular events. Online smoothing uses past data and has an initialization phase, whereas offline fitting uses information from the whole recording; the two have different information budgets. The LSL 1.13 synchronization documentation explicitly distinguishes online post-processing from correction during XDF import (LSL, 1.13, Time Synchronization).

### 5. Per-Sample and Chunk Sending

LSL supports `push_sample` and `push_chunk`. In the C++ API, if a regular stream submits $m$ samples at once with only one timestamp $t_{\rm last}$, its semantics are the **acquisition time of the last sample**; the other samples are derived from the nominal sampling rate:

$$
t_{j}=t_{\rm last}-\frac{m-1-j}{f_s},\qquad j=0,\ldots,m-1.
$$

As a purely mathematical example, a 10-sample chunk at 500 Hz has an interval of 18 ms between the first and last samples; mistakenly passing the first sample's time as the last sample's time shifts the whole chunk by 18 ms. This form assumes uniform and continuous sampling within the chunk. For irregular sampling or when true per-sample times are available, an appropriate per-timestamp interface or per-sample pushing should be used; whether the specific language binding supports timestamp arrays and the parameter names need to be checked against the version. `pushthrough` instructs sending to the receiver as soon as possible, but the chunk size specified at outlet construction may take precedence over that flag (liblsl, 1.13, Stream Outlets).

### 6. Latency Budget of Chunk Length

If a device accumulates $m$ regular samples before publishing, ignoring other delays, the waiting time for position $j$ within the chunk is

$$
L_j=(m-1-j)/f_s,\quad
L_{\max}=(m-1)/f_s,\quad
\bar L=(m-1)/(2f_s).
$$

Thus reducing chunk length lowers waiting time but increases sending, wake-up, and call overhead. Taking a 20-point chunk at 1000 Hz as an example, the first sample waits 19 ms and the average is 9.5 ms; even if timestamp synchronization accuracy is sub-millisecond, the data may still not be available until tens of milliseconds later. The 5–30 ms data chunk suggested in the LSL FAQ is a general engineering trade-off range, not a hard real-time guarantee or a default for all tasks (LSL, 1.13, FAQs).

Total online latency should distinguish sampling, device-internal buffering, sending, network, inlet queue, feature window waiting, computation, and actuator. These stages may overlap, so their mean values cannot be unconditionally summed. True feedback latency must be measured from the physical event to actual output.

### 7. Bandwidth, Serialization, and Queues

For $C$ channels, $b$ bytes per value, and sampling rate $f_s$, the net payload excluding timestamps, protocol headers, and other overhead is

$$
R=Cbf_s\quad \text{bytes/s}.
$$

For example, 128 channels, float32, and 2000 Hz gives about 1.024 MB/s; multiple subscribers and streams increase the actual link load. Data structures, timestamp compression, TCP/IP framing, and memory copying determine actual throughput. The liblsl 1.18 development documentation provides descriptions of internal sample encoding and synchronous sending modes; these are implementation details of a specific version and should not be treated as fixed protocol guarantees across versions (liblsl, 1.18, Data transport).

Let the number of samples in the receive buffer be $Q_n$, with $A_n$ arriving and $S_n$ consumed in one cycle, and finite capacity $K$; a simplified queue is

$$
Q_{n+1}=\min(K,\max(0,Q_n+A_n-S_n)).
$$

If the sustained average consumption rate is insufficient, queue backlog will make real-time output increasingly stale; when capacity is finite, a drop or blocking policy is inevitably needed. Reliable TCP transport and an application queue that never loses items are different propositions. The liblsl 1.18 development recovery documentation explicitly states that the oldest samples may be dropped when the send or receive queue is full, and that there is no per-sample loss log. For long-term recording, it is recommended to also save device sample counts or monotonic sequence numbers; timestamp anomalies can only serve as auxiliary evidence (liblsl, 1.18, Recovery).

### 8. Data Freshness and Causal Buffering

Let the decision time be $t_d$ and the corrected time of the most recent valid sample be $t_s$; then the data age is $A=t_d-t_s$. The actual sample availability time $t_a\le t_d$ must also be checked. If $A$ is an anomalously negative value, the clock mapping, timestamp semantics, and error bounds should be checked; if it is too large, the input should be treated as stale even if the connection still exists.

Each stream can use a bounded ring buffer to extract features over a true-time range. For event-triggered windows, one must wait for data covering the target end time to arrive, and the window must not contain missing data beyond what is allowed. Different streams may differ in latest time, arrival latency, and valid coverage; fusion requires setting allowed waiting and timeout rules. Dropping stale input, degrading to a validated single-stream model, or pausing output are different decision strategies and should not be decided implicitly by the LSL interface.

### 9. Connection Recovery and State Machine

A stable `source_id` and recovery configuration can support rediscovering a stream after an outlet interruption, but data that were never sent cannot be recovered by the protocol. Stream recovery may be accompanied by sampling counter reset, clock jumps, device calibration changes, or metadata inconsistency. It is recommended that applications adopt the state set `DISCOVERING / WARMUP / READY / DEGRADED / LOST / REVALIDATING`, record the reason for entering each state, and after recovery recheck identity, clock, valid data continuity, and applicability of the decoding model. These state names are an engineering illustration, not official LSL enumerations.

The discovery service, data transport, and time-correction service may be affected separately by firewalls, subnets, wireless isolation, or configuration. Being able to connect TCP data does not necessarily prove that UDP time correction succeeds; they need to be diagnosed separately. Sensitive neural data must not be exposed to unauthorized networks for convenience of connection. LSL is not a substitute for identity authentication, data governance, or clinical safety mechanisms (liblsl, 1.18, Recovery).

### 10. XDF and Real-Time Logging

LabRecorder writes raw timestamps, metadata, and offset records from multiple streams into XDF. The official importer can use the complete recording to correct drift and dejitter, but the corrected time axis cannot uniquely reconstruct the arrival order of each online sample. To reproduce online decisions, one additionally needs to record inlet arrival times, queue state, model version, decision times, quality gating, and actual execution feedback.

The raw XDF should be retained, with synchronization, dejittering, and breakpoint options recorded at import; when outputting BIDS or analysis formats, the conversion provenance should be saved. The presence of a stream in XDF does not mean it completely covers all trials; expected streams and time ranges should be checked. LSL and BIDS belong respectively to the stream transport/recording layer and the data organization layer (LSL, 1.13, Introduction; LSL, 1.13, Time Synchronization).

## Implementation Workflow and Key Parameters

### 1. Deployment Workflow

1. List each device and its data semantics, and define stream name, type, source ID, data type, channel order, units, and timestamp source.
2. Verify device acquisition counts and true time in the sending application; if only arrival time is available, measure device latency and record the applicable configuration.
3. Set chunk length, publishing cadence, and buffers; verify discovery, data connection, time correction, and reconnection on the LAN.
4. On the receiving side, check identity and metadata for all candidate streams and fix the selection rule; allow feature computation only after warm-up and time correction are complete.
5. Use bounded buffers and construct causal windows based on timestamps, counters, and arrival times; handle late, duplicate, and missing data.
6. Record raw XDF, device logs, and online decision logs; determine dejittering and synchronization strategies separately for different streams.
7. Use independent physical anchors and load tests for acceptance; test anomalies and recovery first in a simulated-output environment, then deploy to authorized execution systems.

### 2. Python Non-Human Simulation Interface

The following only simulates two-channel numeric data to facilitate checking the interface, clock semantics, and stream identity; it does not connect to human acquisition or stimulation devices. In this round, pylsl was not installed or run; deployment needs to pin the actual versions of liblsl and the Python binding.

```python
# sender.py
from pylsl import StreamInfo, StreamOutlet, local_clock
import math, time

info = StreamInfo("DemoSignal", "Simulation", 2, 100,
                  "float32", "demo-lsl-source-v1")
channels = info.desc().append_child("channels")
for label in ("sine", "cosine"):
    ch = channels.append_child("channel")
    ch.append_child_value("label", label)
    ch.append_child_value("unit", "arbitrary")
outlet = StreamOutlet(info, chunk_size=0, max_buffered=5)
for n in range(300):
    stamp = local_clock()
    a = 2 * math.pi * n / 100
    outlet.push_sample([math.sin(a), math.cos(a)], stamp)
    time.sleep(0.01)
```

The loop's `sleep` is not an accurate 100 Hz scheduler; actual intervals must be checked from the timestamps. This example only demonstrates the interface and is not a synchronization performance test for regular streams.

```python
# receiver.py
from pylsl import resolve_byprop, StreamInlet, local_clock

candidates = resolve_byprop(
    "source_id", "demo-lsl-source-v1", timeout=5)
if len(candidates) != 1:
    raise RuntimeError("Ambiguous or absent stream")
inlet = StreamInlet(candidates[0], max_buflen=5,
                    recover=False, processing_flags=0)
inlet.open_stream(timeout=5)
offset = inlet.time_correction(timeout=5)
for _ in range(30):
    samples, stamps = inlet.pull_chunk(timeout=0.1, max_samples=64)
    arrived = local_clock()
    offset = inlet.time_correction(timeout=0.5)
    for x, t_remote in zip(samples, stamps):
        t_local = t_remote + offset
        age = arrived - t_local
        print(t_remote, t_local, age, x)
```

Automatic post-processing is not applied by default in order to show the sign of the explicit correction; production applications need to catch timeouts, connection loss, and empty chunks, use real counters, and separately estimate device latency. Using the current offset for each batch is a simplified online approximation, not an offline full-recording drift fit. The interface meanings follow the official liblsl documentation; no claim is made that all Python versions have been verified.

### 3. Parameter Table

| Configuration | Meaning | Main acceptance checks |
| --- | --- | --- |
| source\_id / stream metadata | Unique source and data contract | Restart, streams with the same name, channel consistency |
| nominal\_srate | Nominal frequency or irregular stream | Actual time differences, device sampling counts |
| chunk\_size | Publish batch size | First-sample/average waiting, throughput |
| max\_buffered / max\_buflen | Finite history buffer | Pauses, backlog, sample loss |
| pull timeout / max\_samples | Receive blocking and batch size | Control period, timeouts, and empty reads |
| timestamp semantics | Acquisition/event/arrival and owning clock | Physical calibration, chunk timestamp semantics |
| processing flags | Automatic time correction and dejittering | Double correction, initialization, irregular streams |
| recover | Automatic recovery policy | Disconnection, identity, clock, and data continuity |
| age budget | Maximum data age | Task and end-to-end measurements |

## Performance Evaluation and Quality Control

### 1. Evaluate Timing and Transport Separately

For correction error $e_j=\hat t_j-t_j^*$ against an independent physical anchor, report mean offset, standard deviation, P95/P99 of absolute error, and maximum; for actual arrival latency $L_j=t_{a,j}-\hat t_j$, report the distribution and exceedance rate separately. The two must not be conflated into a single "latency". If the time reference itself has error, its resolution and measurement range should be declared.

For known increasing sample counts, check for missing, duplicate, out-of-order, and restart segments; without counters, completeness can only be estimated from time intervals, device logs, or external references. Record stream coverage intervals, queue backlog, CPU/network load, and XDF writing separately. Do not report errors only for surviving samples while ignoring offline periods.

### 2. Fault Injection and Online Acceptance

In a non-human simulation environment, test sender pauses, receiver blocking, duplicate sources, wrong sampling rates, metadata changes, offline restarts, clock correction timeouts, and dejittering of irregular streams. Verify that the application can mark gaps, limit data age, not treat stale input as a new command, and recheck state before recovery. For real-time features, save the truly available data at the decision instant, and replay offline in the original arrival order.

Task-level metrics include valid output coverage, P99 end-to-end latency, the proportion of missed control cycles, marker–signal alignment error, and recovery time after failure. The performance of the LSL adaptation layer is not equivalent to neural decoding accuracy. If the actuator involves the human body or safety-critical control, an independent device safety layer should handle limits, authorization, and failure handling.

## Relation to Brain-Computer Interfaces

LSL can connect EEG, EMG, eye tracking, task markers, and decoding results into a scalable experimental data stream. It is especially useful for event-locked analysis and offline traceable recording, and can also support the input interface of online models. Decoder output can be recorded as an independent research stream with model version and temporal semantics; ordinary LSL streams should not be used directly as stimulation or robot command channels without authentication and validity checks. Closed-loop systems should have a separate command protocol, permissions, state confirmation, and validated safety mechanisms.

## Representative Studies and Reproducibility Information

### 1. Formal LSL Study

The 2025 paper by Kothe et al. compares instrument timing relationships in stand-alone and networked configurations, reporting that the mean setup offset between its BioSemi and DataIn markers was 12.20 ms in the stand-alone configuration and 6.26 ms in the networked configuration. This is an offset for the specific devices and computational layout, not proof that all networked systems are faster than stand-alone ones. The paper also tested 10 min multi-stream recording of about 2000 Hz EEG/EMG and 30 fps webcam; the pairwise time-difference standard deviation after dejittering regular EEG–EMG streams was about 0.5 ms, and the pairwise time differences were mean-centered first, so a zero center does not imply absence of fixed offset. Disabling dejittering increased fluctuations in the tested regular streams, while irregular streams such as webcam sometimes behaved oppositely (Kothe et al., 2025, Imaging Neurosci).

In this round, the formally public main text and the description around Figs. 4–6 were checked. The main-text search text showed obvious doubts in the display of some local time units, so the suspicious numerical values of the corresponding sub-millisecond jitter were not repeated. No hardware experiments were redone.

### 2. Documentation and Version Differences

The LSL 1.13 general documentation describes clocks and XDF; the liblsl 1.13 API describes outlet/inlet timestamps and chunk parameters; the 1.18 development internal documentation supplements queue overflow, recovery, and transport mechanisms. The latter is development-implementation evidence and should not automatically be taken to mean that the deployed stable version has the same functionality. Reproduction requires recording the operating system, network card, liblsl, pylsl, device drivers, LabRecorder, XDF importer, and all parameters, and retaining raw test logs.

## Applicability Limits and Failure Conditions

- Device-internal latency, incorrect clock domains, incorrect chunk timestamps, and path asymmetry are not automatically eliminated by LSL.
- Streams with the same name, source ID conflicts, and channel changes can lead to reading the wrong data; automatic recovery cannot guarantee continuity across restarts.
- Finite buffers, insufficient application consumption, network interruptions, or collector failure may cause missing or stale data.
- Automatic clock correction combined with manual correction produces errors; dejittering for regular streams must not be blindly applied to irregular data.
- Sub-millisecond alignment accuracy does not equal sub-millisecond data arrival or hard real-time control; offline correction cannot prove online causality.
- In this round, no pylsl/XDF experiments were run and no hardware measurements were made; no actual device latency, certification, or safety guarantee is provided.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Kothe et al., 2025, Imaging Neurosci | Kothe C et al. The lab streaming layer for synchronized multimodal recording. | 3; 2025-09-12 | https://doi.org/10.1162/IMAG.a.136 | Original system study | Main-text architecture, time correction, Figs. 4–6; results for specific configurations |
| LSL, 1.13, Introduction | Lab Streaming Layer. Introduction. | 1.13 documentation | https://labstreaminglayer.readthedocs.io/info/intro.html | Official documentation | Core components, streams, XDF |
| LSL, 1.13, Time Synchronization | Lab Streaming Layer. Time Synchronization. | 1.13 documentation | https://labstreaminglayer.readthedocs.io/info/time\_synchronization.html | Official documentation | Raw timestamps, online and offline correction |
| LSL, 1.13, FAQs | Lab Streaming Layer. FAQs. | 1.13 documentation | https://labstreaminglayer.readthedocs.io/info/faqs.html | Official documentation | Device clocks, chunk-length trade-offs |
| liblsl, 1.13, Stream Outlets | liblsl. Stream Outlets. | 1.13 API documentation | https://labstreaminglayer.readthedocs.io/projects/liblsl/ref/outlet.html | Official API | Last-sample chunk timestamp, pushthrough |
| liblsl, 1.13, Stream Inlets | liblsl. Stream Inlets. | 1.13 API documentation | https://labstreaminglayer.readthedocs.io/projects/liblsl/ref/inlet.html | Official API | time\_correction sign and uncertainty |
| liblsl, 1.18, Data transport | liblsl. Data transport (the streamfeed handshake). | 1.18 development documentation | https://labstreaminglayer.readthedocs.io/projects/liblsl/internals/streamfeed.html | Official implementation documentation | Version-specific transport, encoding, and queue modes |
| liblsl, 1.18, Recovery | liblsl. Connection recovery and failure modes. | 1.18 development documentation | https://labstreaminglayer.readthedocs.io/projects/liblsl/internals/recovery.html | Official implementation documentation | Buffer loss, recovery, and time-correction failures; not a stable-version guarantee |
