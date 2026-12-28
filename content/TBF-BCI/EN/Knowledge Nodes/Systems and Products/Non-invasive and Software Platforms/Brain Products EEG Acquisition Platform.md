---
publish: true
title: Brain Products EEG Acquisition Platform
description: The research EEG acquisition hardware and software system of Brain Products (Germany), covering laboratory and mobile amplifiers, electrode systems, event synchronization, data recording, and analysis software.
created: 2026-12-19T06:26:15.459Z
---

# Brain Products EEG Acquisition Platform

> **One-sentence introduction:** The Brain Products EEG acquisition platform is a neurophysiological recording hardware and software system provided by Brain Products GmbH (Germany), represented by amplifiers such as BrainAmp, actiCHamp Plus, and LiveAmp and by BrainVision software. It supports the recording and analysis of scalp electroencephalography (EEG), experimental events, and auxiliary physiological signals, providing an acquisition foundation for brain-computer interface (BCI) and cognitive neuroscience research. (Brain Products, verified 2026, BrainAmp; Brain Products, verified 2026, actiCHamp; Brain Products, verified 2026, LiveAmp; Brain Products, verified 2026, Recorder 2)

## Quick Understanding

Researchers select amplifiers and electrodes according to the experimental environment, establish channel, reference, sampling, and trigger configurations, inspect signals through recording software, and save data. Fixed laboratory recording, mobile recording, and magnetic-resonance environments require different configurations. The platform can provide data to external real-time analysis programs, but the acquisition system itself does not specify a BCI decoding algorithm or feedback strategy. (Brain Products, verified 2026, Recorder 2; Brain Products, verified 2026, Recorder 1)

## System Identity and Design Goals

**Developer:** Brain Products GmbH, located in Gilching, Germany. The node title is a descriptive name for the product system, not the formal model of a single product.

**Design goals:** Provide configurable potential recording, event marking, external sensor access, and data-analysis capabilities for neurophysiological experiments.

**Node scope:** Centered on the classic BrainAmp, actiCHamp Plus, and LiveAmp and the accompanying BrainVision Recorder and Analyzer; the newly listed BrainAmp II, BrainAmp II MR, and Composer in 2026 are recorded separately, and their specifications are not merged with older models. The in-depth device principles of electrodes, triggers, and amplifiers are left to separate hardware nodes. (Brain Products, 2026, New Releases)

Material verification date: 2026-12-07. Official specifications are dynamic pages and do not represent the actual configuration of every production batch. Complete user manuals from the registered download area and all software/hardware revision histories were not obtained.

## System Architecture and Key Components

### Representative Acquisition Configurations

| Module or specification | Function / parameters and units | Corresponding versions and conditions | Source |
| --- | --- | --- | --- |
| BrainAmp Standard / DC | 32 channels per unit; expandable to 256 channels; 16-bit ADC, 5 kHz/channel | Classic series, not BrainAmp II | (Brain Products, verified 2026, BrainAmp) |
| BrainAmp Standard | AC coupling; range ±3.28 mV; 0.1 µV/bit | Standard model | (Brain Products, verified 2026, BrainAmp) |
| BrainAmp DC | Optional AC/DC coupling; range ±3.28 or ±16.384 mV | Resolutions of 0.1 or 0.5 µV/bit, respectively | (Brain Products, verified 2026, BrainAmp) |
| BrainAmp ExG | 8 or 16 bipolar channels; the 16-channel version can be configured via AUX Box as 8 bipolar and 8 AUX | Peripheral physiological signal expansion | (Brain Products, verified 2026, BrainAmp) |
| actiCHamp Plus | 32-channel module, up to 160 EEG + 8 AUX; 24-bit, independent ADC per channel | Fixed laboratory configuration | (Brain Products, verified 2026, actiCHamp) |
| LiveAmp | 8-, 16-, 32-, and 64-channel configurations; 24-bit; 250, 500, or 1000 Hz; built-in three-axis accelerometer | At 1000 Hz, up to 32 EEG/ExG, AUX, and accelerometer channels in total | (Brain Products, verified 2026, LiveAmp) |
| Data transmission | BrainAmp uses a fiber-optic connection; LiveAmp supports wireless and microSD recording | Specific connection depends on model and accessories | (Brain Products, verified 2026, BrainAmp; Brain Products, verified 2026, LiveAmp) |

The maximum sampling rate of actiCHamp Plus varies with configuration: 100 kHz for 32 EEG + 8 AUX, 50 kHz for 64 EEG + 8 AUX, and 25 kHz for 96 to 160 EEG + 8 AUX. The manufacturer-listed maximum EEG bandwidth is DC to 7500 Hz; the maximum sampling rate must not be interpreted directly as an equivalent signal bandwidth. (Brain Products, verified 2026, actiCHamp)

The LiveAmp hardware low-pass filter is a third-order sinc filter; sampling rates of 250, 500, and 1000 Hz correspond to −3 dB frequencies of 65, 131, and 262 Hz, respectively. Wireless bandwidth is also affected by environmental interference. (Brain Products, verified 2026, LiveAmp)

### Nominal Measurement Specifications and Boundaries

| Model | Manufacturer-nominal input noise | Digital quantization specification |
| --- | --- | --- |
| BrainAmp Standard | ≤2 µVpp | 0.1 µV/bit |
| BrainAmp DC | ≤1 µVpp | 0.1 or 0.5 µV/bit |
| actiCHamp Plus | 2 µVpp (DC–35 Hz) | approx. 0.04883 µV/bit (EEG) |
| LiveAmp | <2 µVpp (0.01–65 Hz, 250 Hz sampling, battery and shorted input) | approx. 40.7 nV/bit |

Source: (Brain Products, verified 2026, BrainAmp; Brain Products, verified 2026, actiCHamp; Brain Products, verified 2026, LiveAmp).

Noise measurement conditions are not uniform, so the systems cannot be ranked directly by actual human-recording quality on this basis. The digital quantization step is not the effective resolution or the smallest reliably measurable signal. Electrode contact, reference mode, movement, and environmental interference also affect recordings.

### Accompanying Software

| Software | Responsibility | Version and conditions |
| --- | --- | --- |
| BrainVision Recorder 1 | Acquisition, impedance checking, online display, event recording, and TCP/IP data output | Current officially recommended recording-version series for BrainAmp and LiveAmp |
| BrainVision Recorder 2 | Workspace configuration, recording, marking, and RDA/LSL stream output | Current official page explicitly supports actiCHamp and actiCHamp Plus |
| BrainVision Analyzer | Offline filtering, epoching, averaging, independent component analysis, and processing-history management | Official download page lists 2.3.2 |
| BrainVision LSL Connectors | Provide data from supported devices to the Lab Streaming Layer (LSL) | Separate access programs are provided for BrainAmp, LiveAmp, and actiCHamp |

Source: (Brain Products, verified 2026, Recorder 1; Brain Products, verified 2026, Recorder 2; Brain Products, verified 2026, Analyzer; Brain Products, verified 2026, Analyzer Downloads; Brain Products, verified 2026, Software Downloads).

Recorder and Analyzer handle recording and analysis, respectively. Recorder 2 introduces the BrainVision Recording Format (BVRF), which organizes metadata based on JSON; the official list states that Analyzer 2.3.1 supports it. An older BrainVision file reader must not be automatically assumed to support the new format.

## Data and Control Flow

### Acquisition and Synchronization

The following is a function-level flow based on official interface descriptions and does not mean that all models use the same communication link.

```mermaid
flowchart TD
    E["Scalp electrodes"] --> A["EEG amplifier and ADC"]
    T["Physical trigger / stimulus sensor"] --> A
    A --> R["Compatible Recorder or LSL connector"]
    R --> F["Recorded signals and event markers"]
    R --> S["Optional RDA / LSL stream"]
    F --> P["BrainVision Analyzer or external analysis"]
    S --> D["External BCI decoder"]
    D --> V["Optional feedback"]
```

Based on: (Brain Products, verified 2026, Recorder 1; Brain Products, verified 2026, Recorder 2; Brain Products, verified 2026, Software Downloads; Brain Products, 2021, Timing Verification).

Remote Data Access (RDA) and LSL are optional paths for external programs to obtain data. Compatibility should be verified for the specific device and recording-software combination. Software event markers, hardware triggers, the actual moment of stimulus appearance, and the moment data arrive at the host cannot substitute for one another.

The official LSL access notes state that the actiCHamp series has no dedicated reference channel and that its connector outputs unreferenced EEG; the LiveAmp LSL access guide explicitly states that this connector cannot check impedance, so preparation must be completed in suitable recording software. The BrainAmp LSL Connector is not intended for recordings in magnetic-resonance environments. (Brain Products, verified 2026, Software Downloads; Brain Products, verified 2026, Mobile EEG-fNIRS)

### Timing Metrics

The sampling interval can be calculated from the sampling rate; for example, 1000 Hz corresponds to 1 ms. This does not mean that the latency from physical stimulus to recording, network output, or closed-loop feedback is 1 ms. Trigger offset, transmission delay, and jitter should be measured separately.

## Actual Validation and System Performance

### 1. Manufacturer Timing Test (2021)

The manufacturer published a test example comparing a photosensor, hardware triggers, and LSL markers, and provided XDF data and an analysis script.

| Comparison metric | LiveAmp example | actiCHamp series example |
| --- | --- | --- |
| Hardware trigger vs. screen light signal difference | approx. 18 ms | approx. 18 ms |
| Hardware trigger vs. LSL marker difference | approx. 13 ms | approx. 3 ms |

Source: (Brain Products, 2021, Timing Verification, Fig. 4).

This configuration used a 60 Hz screen; the LSL marker appeared first, followed by the hardware trigger and the actual screen update. The above values are time differences in a specific test chain, not amplifier-inherent latency or a latency guarantee for all versions. The study was provided by the manufacturer, not independently verified. This round did not download the XDF file to recalculate.

### 2. Comparison of Mobile and Fixed EEG Systems (2026)

Epinat-Duclos et al. compared the EMOTIV EPOC Flex, Brain Products LiveAmp, and BrainAmp. The study used the same 32-electrode scale, within-subject comparison, separate recording sessions for different devices, and a counterbalanced device-order design, including spectral and visual and auditory event-related potential (ERP) tasks.

All three devices recorded occipital alpha power changes, spectral responses varying with flicker frequency, and N170, N200, P300, and mismatch negativity (MMN). (Epinat-Duclos et al., 2026, PeerJ, Discussion)

This result supports the feasibility of the mobile devices for recording in the specified tasks but does not prove equivalence across all metrics. Separate recording sessions for different devices are not a synchronous signal comparison with shared electrodes. Re-access to the full text was restricted; this round did not fully verify the number of subjects, exclusions, or per-metric differences, so no values are added and no claim is made that one device is comprehensively superior.

### 3. BrainAmp vs. OpenBCI Cyton Synchronized Comparison (2026)

Five healthy volunteers used shared scalp-electrode signals to complete visual oddball, flanker, and word-association tasks, examining P3b, error-related negativity (ERN), and N400, respectively. BrainAmp recorded at 1000 Hz, Cyton at 250 Hz, and BrainAmp used BrainVision Recorder 1.25.024; the signals were then offline-downsampled and cross-correlation-aligned.

| Metric | Inter-device comparison result |
| --- | --- |
| Pearson r² of waveforms at ERP locations of interest | 97%–100% |
| Mean absolute error | approx. 1 µV |
| Mean arctangent absolute percentage error | approx. 20% |
| Mean amplitude in ERP component windows | No significant device difference detected |
| Standard deviation in ERP component windows | Significant device difference present |

Source: (D'Amico & de Sa, 2026, Sensors, Abstract, §2).

The study switched to cross-correlation alignment because of a problem with the Cyton photosensor recording. BrainAmp served here as a comparison reference, not as an independently calibrated standard of true neural potentials. This result does not prove that the two devices are fully equivalent, nor does it validate the absolute measurement error or real-time BCI classification performance of the entire BrainAmp series.

### Evidence Boundaries

This round did not obtain an independent end-to-end performance benchmark for the BrainAmp II or the full actiCHamp Plus configuration, and does not attribute classic-series validation results to the new models. Neither were unified long-term packet-loss rates, control latency, or human clinical efficacy metrics obtained.

## Application and Translation Status

The research evidence obtained involves resting EEG, visually evoked responses, cognitive ERP, and mobile EEG recording. The manufacturer also offers multimodal recording, multi-person simultaneous recording, and BCI application solutions; these application descriptions are design and integration materials and do not mean that every task has been independently validated. (Epinat-Duclos et al., 2026, PeerJ; D'Amico & de Sa, 2026, Sensors; Brain Products, verified 2026, Hyperscanning)

As of the verification date, the official product catalog lists the above series and the new series. Catalog records do not guarantee inventory or delivery. The official Analyzer product page explicitly marks it as a non-medical product; this round did not independently verify the regulatory registration, regions, or indications of the amplifiers and does not extend the software classification to all hardware. (Brain Products, verified 2026, Analyzer; Brain Products, 2026, New Releases)

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence and applicability boundary |
| --- | --- |
| Magnetic-resonance compatibility | The specification tables of the classic BrainAmp Standard, DC, and ExG explicitly state they are not for use in the MR scanning room; dedicated MR models must be used according to the actual manual and specified conditions. (Brain Products, verified 2026, BrainAmp; Brain Products, verified 2026, Amplifier Selection) |
| Wireless transmission | LiveAmp wireless bandwidth is affected by environmental interference; packet-free operation cannot be assumed from the nominal sampling rate alone. (Brain Products, verified 2026, LiveAmp) |
| Event synchronization | The manufacturer's timing test shows that LSL markers, hardware triggers, and light signals have different offsets and should be measured for the actual system. (Brain Products, 2021, Timing Verification) |
| Reference and impedance | Different connectors have different data-reference and impedance functions; actual settings should be checked before connecting to external programs. (Brain Products, verified 2026, Software Downloads; Brain Products, verified 2026, Mobile EEG-fNIRS) |
| Software compatibility | Recorder 2 support for the classic BrainAmp and LiveAmp was not confirmed on the official pages examined; planned features are not written as implemented. (Brain Products, verified 2026, Recorder 2) |

Human connection, power supply, external triggers, and combinations with stimulation devices should follow the specific original manuals and ethical and electrical-safety assessments. Under MR conditions, safety cannot be judged from the product name or the manufacturer-advertised maximum field strength alone. The above are engineering assessment requirements, not observations of specific incidents. This round did not obtain complete adverse-event, long-term safety, or independent cybersecurity-audit materials.

## Version Evolution and Reproduction Materials

The official new-products page updated in November 2026 lists BrainAmp II (up to 128 referential EEG channels, up to 20 kHz), BrainAmp II MR (manufacturer-described MR-conditional application up to 7 T, up to 20 kHz), and the near-real-time processing software BrainVision Composer. These are only public new-product descriptions; actual release configurations, MR usage restrictions, sales status, and independent performance tests were not fully verified. (Brain Products, 2026, New Releases)

Verifiable entry points:

- [Classic BrainAmp](https://www.brainproducts.com/solutions/brainamp/)
- [actiCHamp series](https://www.brainproducts.com/solutions/actichamp/)
- [LiveAmp series](https://www.brainproducts.com/solutions/liveamp/)
- [Recorder 2](https://www.brainproducts.com/solutions/recorder/)
- [Software and firmware downloads](https://www.brainproducts.com/downloads/more-software/)
- [Manufacturer timing test and data](https://pressrelease.brainproducts.com/timing-verification/)
- [Original manual catalog](https://www.brainproducts.com/downloads/manuals/) (some downloads require registration)

For reproduction, it is advisable to record the actual model, hardware revision, firmware, recording software and connector versions, channels and reference, sampling rate, coupling and filtering, trigger path, physical event timing, network configuration, and handling of lost data. This article did not run the devices, download experimental data, or independently reproduce experiments.

## References

Verification date: 2026-12-07. The verification year of a dynamic webpage does not represent its publication date; manufacturer specifications and original measured evidence are used separately.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Brain Products, verified 2026, BrainAmp) | Brain Products GmbH. BrainAmp series | Official technical page | [Document](https://www.brainproducts.com/solutions/brainamp/) | Manufacturer specifications | Classic-model channels, sampling, noise, transmission, and MR restrictions |
| (Brain Products, verified 2026, actiCHamp) | Brain Products GmbH. actiCHamp series | Official technical page | [Document](https://www.brainproducts.com/solutions/actichamp/) | Manufacturer specifications | Channel combinations, sampling, bandwidth, and noise |
| (Brain Products, verified 2026, LiveAmp) | Brain Products GmbH. LiveAmp series | Official technical page | [Document](https://www.brainproducts.com/solutions/liveamp/) | Manufacturer specifications | Wireless, filtering, sampling, noise, and storage |
| (Brain Products, verified 2026, Recorder 1) | Brain Products GmbH. BrainVision Recorder 1 | Official software page | [Document](https://www.brainproducts.com/solutions/recorder-1/) | Manufacturer technical description | Recording functions, compatibility, and network interface |
| (Brain Products, verified 2026, Recorder 2) | Brain Products GmbH. BrainVision Recorder 2 | Official software page | [Document](https://www.brainproducts.com/solutions/recorder/) | Manufacturer technical description | BVRF, RDA, LSL, and device compatibility |
| (Brain Products, verified 2026, Analyzer) | Brain Products GmbH. BrainVision Analyzer | Official software page | [Document](https://www.brainproducts.com/solutions/analyzer/) | Manufacturer technical description | Offline analysis and non-medical product positioning |
| (Brain Products, verified 2026, Analyzer Downloads) | Brain Products GmbH. Download BrainVision Analyzer | Official download page | [Document](https://www.brainproducts.com/downloads/analyzer/) | Release record | Currently listed 2.3.2, not actually installed |
| (Brain Products, verified 2026, Software Downloads) | Brain Products GmbH. Download More Software & Firmware | Official download page | [Document](https://www.brainproducts.com/downloads/more-software/) | Technical description | LSL connectors and reference/MR restrictions |
| (Brain Products, verified 2026, Mobile EEG-fNIRS) | Brain Products GmbH. Mobile EEG-fNIRS: LiveAmp with actiCAP electrodes & Artinis Brite | Official access guide | [Document](https://www.brainproducts.com/support-resources/mobile-eeg-fnirs-liveamp-with-acticap-electrodes-and-artinis-brite/) | Integration technical description | LSL access and impedance-check limitations |
| (Brain Products, 2021, Timing Verification) | Brain Products. How to verify timing in your Brain Products based EEG setup | 2021-12-07, manufacturer technical article | [Full text](https://pressrelease.brainproducts.com/timing-verification/) | Manufacturer test | Fig. 4, actual timing example; not an independent test |
| (Epinat-Duclos et al., 2026, PeerJ) | Epinat-Duclos J, Rossignon A, Prado J, Van der Henst JB, Paulignan Y, Beaudoin-Gobert M, Lecaignard F, Bedoin N. Evaluating portable EEG: a comparison between two wireless systems (EPOC Flex and LiveAmp) and the wired BrainAmp system | PeerJ 14:e20416, 2026-01-05 | [DOI](https://doi.org/10.7717/peerj.20416); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12782033/) | Original comparative study; abstract and discussion sections of the full text | Mobile vs. fixed device task comparison; re-access restricted, methods and values not fully verified |
| (D'Amico & de Sa, 2026, Sensors) | D'Amico A, de Sa VR. Comparing Simultaneous Scalp EEG Recordings from the OpenBCI Cyton and Brain Products BrainAmp | Sensors 26(4):1153, 2026-02-11 | [DOI](https://doi.org/10.3390/s26041153); [Full text](https://www.mdpi.com/1424-8220/26/4/1153) | Original synchronized comparison study; abstract and methods sections | Five subjects, three ERPs, signal similarity, and alignment limitations |
| (Brain Products, verified 2026, Hyperscanning) | Brain Products GmbH. Hyperscanning Solutions | Official application page | [Document](https://www.brainproducts.com/solutions/application-fields/hyperscanning/) | Manufacturer integration description | Multi-person simultaneous recording solution; not independent performance validation |
| (Brain Products, verified 2026, Amplifier Selection) | Brain Products GmbH. How to decide which EEG amplifier best fits your research | Official technical article | [Document](https://www.brainproducts.com/support-resources/how-to-decide-which-eeg-amplifier-best-fits-your-research/) | Manufacturer selection guidance | MR-dedicated models and conditional-use boundaries |
| (Brain Products, 2026, New Releases) | Brain Products GmbH. New releases | Official new-products page, updated 2026-11-19 | [Document](https://www.brainproducts.com/new-releases/) | Manufacturer new-product description | BrainAmp II, II MR, Composer; full specifications and independent performance not verified |
