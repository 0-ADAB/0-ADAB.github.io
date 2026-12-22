---
publish: true
aliases:
  - Lab Streaming Layer
  - LSL
title: Lab Streaming Layer (LSL) Data Stream Synchronization Platform
description: An open-source network data-stream framework for multimodal physiological and behavioral data, providing stream discovery, sample transport, clock-offset estimation, and synchronized recording interfaces.
created: 2026-12-19T06:26:15.486Z
---

# Lab Streaming Layer (LSL) Data Stream Synchronization Platform

> **One-sentence introduction:** Lab Streaming Layer (LSL) is an open-source software framework for multimodal data transport and temporal synchronization. Through data-stream discovery over a local area network, sample timestamps, and cross-host clock-offset measurement, it supports joint recording and online access of neurophysiological, behavioral, and experimental event data. (Kothe et al., 2025, Imaging Neurosci)

## Quick Understanding

A brain–computer interface (BCI) experiment may record electroencephalography (EEG), electromyography (EMG), eye tracking, and stimulus events simultaneously. These data sources may use different computers and sampling clocks. LSL allows each program to publish a data stream, while other programs discover and subscribe to these streams and simultaneously obtain the information needed to map different hosts' timestamps onto a common time domain.

For example, an experiment program publishes stimulus markers, an acquisition driver publishes EEG samples, and a recording program saves both along with the corresponding clock-offset information. Subsequent analysis can use this information to align the recordings. LSL does not directly measure brain activity, nor is it responsible for determining whether a stimulus was actually displayed on screen. (Kothe et al., 2025, Imaging Neurosci; LSL, verified 2026, Time Synchronization)

## System Identity and Design Goals

- **Official name:** Lab Streaming Layer (LSL); the core communication library is called `liblsl`.
- **Developing body:** a multi-institution collaborative open-source project; the authors of the 2025 formal system paper include Christian Kothe, Seyed Yahya Shirazi, Tristan Stenner, David Medine, and others, involving institutions such as Intheon Labs and UC San Diego SCCN.
- **Design goals:** to provide general data-stream access, synchronization information, and connection-recovery mechanisms for experiments using different devices and computers, reducing the workload of designing dedicated synchronization networks for each instrument setup.
- **Intended users:** neural engineering, multimodal neuroscience, behavioral research, and experimental software developers.

Source: (Kothe et al., 2025, Imaging Neurosci).

**Node scope:** This node describes the LSL core communication framework and related recording and import tools. Device drivers, decoding algorithms, experimental stimulus programs, and feedback actuators belong to specific integrated applications. BrainFlow's device-access function and LSL's data-stream communication responsibility are different; the two can be combined but are not the same software package.

**Version and material boundary:** The verification date is 2026-12-07. The core principles are based on the 2025 formal paper and official documentation obtained in this round. GitHub release records mark liblsl v1.17.7 (2026-04-22, short commit `64988c6`) as Latest, while v1.18.0 series beta records also exist. This round did not verify the latest version across all distribution channels, and does not treat newly added implementations in beta documentation as existing features of v1.17.7. (LSL, v1.17.7, Releases)

## System Architecture and Key Components

LSL uses a publisher–subscriber network communication model, so one data source can be used by multiple receiving programs. The core library handles discovery, connection establishment, transport, and time-correction information; application programs define the data and how it is used. (LSL, verified 2026, User Guide)

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| `liblsl` | implements the core communication and time-measurement mechanisms | general architecture | (LSL, verified 2026, User Guide) |
| Stream Outlet | publishes a data stream and its description, providing samples | at least one publishing application | (LSL, verified 2026, User Guide) |
| Resolver (stream discovery) | queries matching streams via UDP | depends on network reachability and configuration | (LSL, verified 2026, User Guide) |
| Stream Inlet | receives samples, queries metadata and time correction | TCP data connection | (LSL, verified 2026, User Guide) |
| `time_correction()` | returns the offset needed to convert remote LSL timestamps to the local time domain, in s | per the queried liblsl 1.13 API | (LSL, 1.13, Inlet API) |
| LabRecorder | writes multi-stream data and synchronization information into XDF files | a related standalone recording application | (LSL, verified 2026, Time Synchronization) |
| XDF import tools | perform offline synchronization based on recorded clock offsets and timestamps | e.g., pyxdf, xdf-Matlab | (LSL, verified 2026, Time Synchronization) |

### Neural Interface and Data Boundary

LSL does not specify electrodes, analog-to-digital conversion bit depth, physical units of signals, or sampling frequency. This information should be defined by the data source and driver. A receiving program must check the stream name, type, channel descriptions, nominal sampling rate, and unique source identifier (`source_id`), rather than assuming a stream comes from the intended device based on name alone.

A data stream can represent continuously sampled signals or irregularly occurring events. Event-marker streams must not have timestamp smoothing applied under the assumption of continuous, equally spaced signals. (LSL, verified 2026, User Guide; LSL, verified 2026, Time Synchronization)

## Data and Control Flow

### Data Transport and Recording

The following diagram is organized according to the official user guide and synchronization documentation and represents a typical multi-source recording configuration, not the network topology of a specific experiment.

```mermaid
flowchart TD
    A["EEG acquisition and driver"] --> O1["EEG outlet"]
    B["Stimulus application"] --> O2["Marker outlet"]
    O1 --> I1["EEG inlet"]
    O2 --> I2["Marker inlet"]
    O1 <-.->|Clock probes| I1
    O2 <-.->|Clock probes| I2
    I1 --> R["LabRecorder"]
    I2 --> R
    R --> X["XDF: samples, timestamps and offsets"]
    X --> P["Offline synchronization and analysis"]
    I1 --> Q["Optional online decoding"]
```

Diagram basis: (LSL, verified 2026, User Guide; LSL, verified 2026, Time Synchronization).

The data source timestamps its samples and the receiver obtains the data over the network. By default, received timestamps must not be assumed to have already undergone cross-host correction; real-time applications should explicitly select time correction and post-processing methods, while offline applications can save the raw synchronization information and handle it uniformly at import time.

### Clock-Offset Estimation

LSL uses a Network Time Protocol (NTP)-like exchange to estimate clock offsets between hosts. Let the sender's transmission time be $t_0$, the remote receive and reply times be $t_1,t_2$, and the sender's reply-reception time be $t_3$; each time uses its own host's clock, in seconds.

The Round-Trip Time (RTT) is estimated as:

$$
RTT=(t_3-t_0)-(t_2-t_1)
$$

The remote clock offset relative to the sender is defined as:

$$
\theta=\frac{(t_1-t_0)+(t_2-t_3)}{2}
$$

Under this sign convention, mapping remote time to the sender requires subtracting $\theta$. The actual API's `time_correction()` returns the correction amount to be added to remote timestamps; usage should follow the API's sign convention.

The above estimation relies on approximately symmetric bidirectional transmission times; if the delays in the two directions differ, the estimate may have systematic bias. The official synchronization documentation describes 8 UDP exchanges per measurement by default, selecting the result with the smallest round-trip time to reduce the effect of transient network congestion; the 2025 paper describes periodic re-measurement every 5 s by default to handle clock drift. (LSL, verified 2026, Time Synchronization; LSL, 1.13, Inlet API; Kothe et al., 2025, Imaging Neurosci)

### Offline Synchronization and Timestamp Jitter

LabRecorder saves sample timestamps and clock-offset records. A reference XDF import program can use a linear fit of the offset series to correct clock drift and perform timestamp dejittering on regularly sampled streams. This process corrects the time coordinate and does not necessarily change signal values or resample data of different sampling rates onto a common grid. (LSL, verified 2026, Time Synchronization)

Device-internal latency between physical sampling and driver reception is not directly measured by the network exchange above. If a device timestamps data when it reaches the host, internal latency still requires separate calibration. Software stimulus event markers likewise need to be distinguished from actual physical stimulus times. (Kothe et al., 2025, Imaging Neurosci)

## Actual Validation and System Performance

### 1. Official Interface Clock-Correction Precision Statement

The liblsl 1.13 Inlet API documentation gives an empirical description: under good network conditions, time-correction estimation precision can be below 1 ms, with an empirical value of about ±0.2 ms; the document also notes that the uncertainty returned by the extended interface is related to round-trip time, typically about 0.2 ms on wired networks and about 2 ms on wireless networks, potentially significantly higher on poorer networks. (LSL, 1.13, Inlet API)

These are developer interface statements and must not be treated as the synchronization error of actual sampling times for all devices, nor should uncertainty, round-trip time, and physical-event alignment error be conflated as a single metric.

### 2. Multimodal Synchronization Performance Study (2025)

The formal paper by Kothe et al. reports multimodal synchronization evaluation on ordinary consumer laptops using regularly sampled professional EEG and EMG devices. With timestamp dejittering enabled (`HandleJitter=true`), the distribution of corrected relative delays between two streams was close to zero, with a standard deviation of about 0.5 ms. With dejittering disabled, jitter for professional devices increased by at least an order of magnitude. (Kothe et al., 2025, Imaging Neurosci, Fig. 5 and synchronization analysis results)

The same paper also reports that for consumer webcams with less regular sampling times, disabling dejittering sometimes improved synchronization results. When the regular-sampling assumption is not met, smoothing may be inappropriate. (Kothe et al., 2025, Imaging Neurosci, Fig. 6)

| Metric or condition | Result | Interpretation boundary |
| --- | --- | --- |
| Professional EEG and EMG, dejittering enabled | relative delay standard deviation about 0.5 ms | corrected jitter, not raw data-transport latency |
| Professional devices, dejittering disabled | jitter increased by at least an order of magnitude | a specific experimental comparison, not a uniform multiplier for all devices |
| Irregularly sampled camera | disabling dejittering sometimes improved results | the same correction strategy cannot be used for all data streams |

This round obtained the paper abstract and the results and limitations sections of the public text, but re-opening the full text encountered access verification; device models, number of repeated measurements, network topology, and exact software versions were not fully re-verified. The results above are therefore recorded only as described in the obtained paper, without adding specific experimental hardware parameters, and are not treated as independent reproduction results. The study included participation by platform developers.

### Scope of Performance Evidence

Current evidence supports the feasibility of millisecond-level multi-stream alignment under specified conditions. Maximum synchronization error, worst-case latency, sustained throughput, or packet-loss rate applicable to all devices, networks, and software versions have not been verified. For real-time BCI, correct corrected timestamps do not mean control output can be completed within the same short time.

## Application and Translation Status

The 2025 system paper positions LSL for multimodal neurophysiological and behavioral recording, including joint access to data such as EEG and EMG and real-time synchronization research. The platform can also support joint analysis of experimental events and external behavioral streams. (Kothe et al., 2025, Imaging Neurosci)

Its main role in BCI is data infrastructure, not performing motor-intent recognition, character selection, or functional restoration. Classification accuracy and clinical effects of specific applications should be supported by research evidence from the corresponding integrated systems.

Official code release records and documentation show ongoing maintenance activity; this round did not verify the regulatory status of specific integrated medical products, nor does it treat open-source releases as clinical approval. (LSL, v1.17.7, Releases)

## Safety, Reliability, and Applicability Limitations

| Aspect | Evidence-based limitation and usage implication |
| --- | --- |
| Device-internal latency | LSL cannot by itself measure data latency inside an acquisition device before it reaches software; an external common event should be used for calibration. (Kothe et al., 2025, Imaging Neurosci) |
| Network asymmetry and drift | clock-offset estimation depends on network transport conditions; offsets should be updated and checked for changes periodically. (LSL, verified 2026, Time Synchronization) |
| Connection recovery | streams can be re-discovered by unique `source_id`; recovery does not guarantee all data during a disconnection are recovered. (LSL, verified 2026, User Guide) |
| Buffer overflow | internal documentation of liblsl v1.18 beta notes that the oldest samples can be dropped when ordinary send or receive queues are full; check the actual version and sample continuity. (LSL, v1.18.0.b9, Recovery) |
| Firewall and synchronization | a data connection can be established while UDP clock measurement remains blocked; data arrival does not prove time correction succeeded. (LSL, v1.18.0.b9, Recovery) |
| Timestamp smoothing | for irregularly sampled devices, smoothing may instead reduce synchronization quality. (Kothe et al., 2025, Imaging Neurosci) |

For stimulus-locked ERP experiments, photodiodes, audio recapture, or other appropriate common physical events should be used to measure actual timing. For online control, the times of data acquisition, network transport, algorithm processing, and actuator response should be recorded separately, and safe-stop strategies for signal loss should be verified. These are engineering validation recommendations based on system boundaries, not experiments already performed.

This round did not verify independent network security audits, medical-grade safety certification, long-term reliability statistics, or default encryption/authentication capabilities of each version. It therefore does not assume LAN transport already meets privacy-protection requirements for sensitive neural data, nor does it interpret connection-recovery functionality as validated medical-grade fail-safe protection.

## Version Evolution and Reproduction Materials

| Version or time | Verified record | Applicability boundary |
| --- | --- | --- |
| 2025 | formal system paper published in Imaging Neuroscience | paper publication year is not the software's first release date |
| v1.17.7 | release record dated 2026-04-22, short commit `64988c6` | the GitHub page visible this round is marked Latest; not all distribution channels verified |
| v1.18.0 beta | release page lists several beta versions; internal docs contain the v1.18.0.b9 identifier | beta behavior is not automatically treated as stable-version interface |

Source: (Kothe et al., 2025, Imaging Neurosci; LSL, v1.17.7, Releases; LSL, v1.18.0.b9, Recovery).

### Reproduction Entry Points

- [Official User's Guide](https://labstreaminglayer.readthedocs.io/info/user_guide.html)
- [Time Synchronization documentation](https://github.com/sccn/labstreaminglayer/blob/master/docs/info/time_synchronization.rst)
- [liblsl releases](https://github.com/sccn/liblsl/releases)
- [Inlet API](https://labstreaminglayer.readthedocs.io/projects/liblsl/ref/inlet.html)
- [2025 formal paper](https://doi.org/10.1162/IMAG.a.136)

It is recommended to record the liblsl and language-binding versions, devices and drivers, publisher and receiver host configurations, network method, data chunk size, timestamp source, buffer capacity, source identifiers, synchronization options, and actual physical-event measurement results. Offline recordings should retain the original XDF files, offset records, and import parameters.

This round did not actually install the software, run network synchronization tests, or download paper experimental data; independent reproduction was not completed.

## References

Verification date: 2026-12-07. The verification year of dynamic online documents does not represent the publication year; document versions and software release versions are recorded separately.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kothe et al., 2025, Imaging Neurosci) | Kothe C, Shirazi SY, Stenner T, Medine D, Boulay C, Grivich MI, Artoni F, Mullen T, Delorme A, Makeig S. The lab streaming layer for synchronized multimodal recording | Imaging Neuroscience, 3, 2025-09-12 | [DOI](https://doi.org/10.1162/IMAG.a.136); [PubMed](https://pubmed.ncbi.nlm.nih.gov/40959706/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12434378/) | formal peer-reviewed system paper; abstract and public text results and limitations verified | synchronization architecture, Fig. 5–6 results, and device-latency boundaries; full-text re-access limited, experimental configuration not fully verified |
| (LSL, verified 2026, User Guide) | Lab Streaming Layer. User's Guide | official online documentation, page marked 1.13 | [documentation](https://labstreaminglayer.readthedocs.io/info/user_guide.html) | developer technical documentation | publish-subscribe, UDP discovery, TCP transport, clock measurement and recovery |
| (LSL, verified 2026, Time Synchronization) | Lab Streaming Layer. Time Synchronization | official project documentation source, master branch | [documentation](https://github.com/sccn/labstreaminglayer/blob/master/docs/info/time_synchronization.rst) | developer technical documentation | clock exchange, minimum-RTT selection, XDF saving, and offline correction; commit not pinned |
| (LSL, 1.13, Inlet API) | Lab Streaming Layer. Stream Inlets | liblsl 1.13 API documentation | [interface](https://labstreaminglayer.readthedocs.io/projects/liblsl/ref/inlet.html) | developer technical documentation | correction sign convention, units, empirical precision, and network uncertainty |
| (LSL, v1.17.7, Releases) | Lab Streaming Layer. liblsl Releases | GitHub release record; v1.17.7, 2026-04-22 | [release page](https://github.com/sccn/liblsl/releases) | official version record | stable version and beta records; other distribution channels not verified |
| (LSL, v1.18.0.b9, Recovery) | Lab Streaming Layer. Connection recovery and failure modes | liblsl v1.18.0.b9-2-ga5a8101 internal documentation | [documentation](https://labstreaminglayer.readthedocs.io/projects/liblsl/internals/recovery.html) | developer beta implementation documentation | queue overflow, reconnection, and firewall issues; not automatically generalized to all stable versions |
