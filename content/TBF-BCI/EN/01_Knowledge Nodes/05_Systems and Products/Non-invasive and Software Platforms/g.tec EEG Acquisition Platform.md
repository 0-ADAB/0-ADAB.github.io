---
publish: true
title: g.tec EEG Acquisition Platform
description: The neurophysiological acquisition hardware and software system of g.tec in Austria, represented by the wired g.USBamp and g.HIamp and the wireless g.Nautilus, supporting EEG recording, real-time data access, signal processing, and brain–computer interface experiment integration.
created: 2026-12-19T06:26:15.477Z
---

# g.tec EEG Acquisition Platform

> **One-line introduction:** The g.tec EEG acquisition platform is a neurophysiological acquisition hardware and software system offered by the Austrian company g.tec medical engineering GmbH. It consists of wired and wireless bioelectric amplifiers, electrodes, device-access interfaces, and supporting recording and processing software, and supports electroencephalography (EEG) and other compatible physiological signal acquisition as well as brain–computer interface (BCI) experiment development. (g.tec, verified 2026, Suite 2024; g.tec, verified 2026, g.USBamp RESEARCH; g.tec, verified 2026, g.HIamp Configurator; g.tec, verified 2026, g.Nautilus PRO Flexible)

## Quick Understanding

Researchers select acquisition equipment according to the task: g.USBamp suits wired recording with relatively few channels, g.HIamp offers a larger channel scale, and g.Nautilus is used for wireless recording. After amplification and digitization, signals are provided by device-access services to recording programs or custom experiment software.

The platform can support offline analysis and real-time feedback research, but it has no unified motor-imagery classification accuracy, spelling speed, or rehabilitation efficacy. The corresponding results depend on the specific device, experimental protocol, algorithm, and user.

g.NEEDaccess is the device-access and network interface; g.Recorder, g.HIsys, and g.BSanalyze provide recording, real-time processing, and offline analysis functions respectively, each with independent licensing conditions. (g.tec, verified 2026, Suite 2024)

## System Identity and Design Goals

**Developing entity:** g.tec medical engineering GmbH, Austria. The node title is a descriptive name of the product system, not a single commercial model.

**Design goals:** to provide configurable neurophysiological signal acquisition, experiment-event integration, online analysis, and a custom application development environment.

**Node scope:** centered on g.USBamp, g.HIamp, g.Nautilus, and g.tec Suite 2024. The intendiX spelling system and recoveriX rehabilitation system are specific task applications, and their performance is not attributed as a general metric of the acquisition platform. The Unicorn series is a separate product line and is not expanded in full here. Although g.HIamp also supports compatible electrocorticography (ECoG) and other signals, non-invasive recording is the main subject of discussion in this node.

**Version boundary:** the verification date of the material is 2026-12-07. Current official product pages list RESEARCH, PRO, and multi-purpose configurations respectively. Electrodes and amplifiers used in historical studies are not necessarily identical to current products. Suite 2024 is the name of a software system, from which the specific revision number of a current installation package cannot be determined. Complete device manuals, firmware, and software release snapshots were not obtained.

## System Architecture and Key Components

### Acquisition Devices

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| g.USBamp RESEARCH | 16 unipolar or 8 bipolar channels per unit; 24 bit ADC; simultaneous sampling; up to 38.4 kHz/channel | Current manufacturer specifications; specific output sample rate determined by device configuration | (g.tec, verified 2026, g.USBamp RESEARCH) |
| g.USBamp RESEARCH | DC coupling, USB 2.0, 8 digital trigger inputs, 4 digital outputs, 4 independent ground groups | Same as above; not a universal specification of all historical versions | (g.tec, verified 2026, g.USBamp RESEARCH) |
| g.HIamp | 16, 32, 80, 144, or 256 channel configurations; 24 bit; USB; 16 digital trigger inputs | Manufacturer-listed PRO / RESEARCH series; maximum internal sample rate 38.4 kHz/channel | (g.tec, verified 2026, g.HIamp Configurator; g.tec, verified 2026, High-density EEG) |
| g.Nautilus Multi-Purpose | 8, 16, 32, or 64 EEG channel configurations; 24 bit; 2.4 GHz wireless; manufacturer-rated indoor range up to 10 m | Multi-purpose configuration; physiological channel allocation depends on the actual selection | (g.tec, verified 2026, g.Nautilus Multi-Purpose) |
| g.Nautilus PRO Flexible | 32 unipolar or 16 bipolar channels; 24 bit; internal sampling 1.024 MHz/channel; 2 ms sampling interval at 500 Hz | Current specific model; internal conversion rate differs from output rate | (g.tec, verified 2026, g.Nautilus PRO Flexible) |
| g.Nautilus PRO Flexible | base station with 8 digital trigger inputs; built-in lithium battery, 32-channel rated battery life over 10 h | Manufacturer-rated, not independently measured | (g.tec, verified 2026, g.Nautilus PRO Flexible) |

ADC is an analog-to-digital converter. Internal conversion frequency, output sample rate, and usable analog bandwidth are different specifications; effective output bandwidth cannot be inferred from the internal sampling frequency. The maximum channel configuration of g.HIamp does not mean maximum throughput can be maintained under arbitrary software and network conditions.

The g.Pype interface documentation gives 250 or 500 Hz sampling options for g.Nautilus; the manufacturer's EEG-fNIRS combination description further restricts the 64 EEG channel configuration to 250 Hz, while 8/16/32 channels allow 250 or 500 Hz. This restriction applies specifically to the combination examined and cannot be applied unconditionally to all historical wireless hardware. (g.tec, verified 2026, g.Pype Devices; g.tec, verified 2026, EEG-fNIRS)

### Nominal Input Noise

| Device | Manufacturer-rated input noise | Test conditions |
| --- | --- | --- |
| g.USBamp RESEARCH | <0.4 µV RMS | 1–30 Hz |
| g.Nautilus PRO Flexible | <0.6 µV RMS | 1–30 Hz, maximum input sensitivity |

Source: (g.tec, verified 2026, g.USBamp RESEARCH; g.tec, verified 2026, g.Nautilus PRO Flexible).

RMS is root mean square. These values are nominal electrical specifications and cannot represent the artifact level, effective number of bits, or decoding performance in human EEG. This round did not obtain unified noise test conditions for all current g.HIamp models, so their values are not listed.

### Electrodes and Auxiliary Signals

g.HIamp supports compatible active and passive electrodes; the official page of g.Nautilus Multi-Purpose lists g.SAHARA hybrid active electrodes and g.SCARABEO active electrodes. Historical studies also used gel-based g.LADYbird and gel-free g.SAHARA. Electrode type and amplifier model must be recorded together; signal quality cannot be judged from the amplifier brand alone. (g.tec, verified 2026, High-density EEG; g.tec, verified 2026, g.Nautilus Multi-Purpose; Radüntz, 2018, Front Physiol)

Compatible sensors can be used for electrocardiography (ECG), electromyography (EMG), electrooculography (EOG), and other physiological recordings. Specific channel occupancy, input range, and calibration methods are determined by the corresponding device and sensor.

### Software Components and Licensing

| Software | Main function | Corresponding conditions |
| --- | --- | --- |
| g.NEEDaccess | device discovery, configuration, acquisition, and network data access, providing Python, MATLAB, C, .NET, and network APIs | Core component of Suite 2024 |
| g.Recorder | signal display, recording, review, and data export | Basic / Professional, separately licensed |
| g.HIsys | acquisition, visualization, and real-time processing in MATLAB/Simulink | Basic / Professional; advanced BCI, external interfaces, and stimulus integration configured by license |
| g.BSanalyze | offline neurophysiological data analysis | Separately licensed |
| g.Pype | Python data processing pipeline that can connect to supported devices and output to LSL, UDP, etc. | Independent SDK; the device interfaces examined depend on the GDS service |

Source: (g.tec, verified 2026, Suite 2024; g.tec, verified 2026, g.HIsys; g.tec, verified 2026, g.Pype Devices).

The official Suite 2024 description characterizes its overall operating environment as Windows; the g.Pype device support table additionally lists Windows, macOS, and Linux x86\_64. These correspond to different software components and cannot be interpreted as all Suite applications being cross-platform runnable.

## Data and Control Flow

### Acquisition and Data Access

```mermaid
flowchart TD
    E["EEG electrodes"] --> A["Amplifier and ADC"]
    T["External hardware triggers"] --> A
    A --> G["Device service / g.NEEDaccess"]
    G --> R["g.Recorder"]
    R --> H["HDF5 recording"]
    H --> B["Offline analysis"]
    G --> P["g.HIsys or custom processing"]
    P --> D["Optional BCI decoder"]
    D --> F["Optional feedback / external control"]
    P --> L["Optional LSL or UDP output"]
```

The diagram is organized from Suite 2024, g.HIsys, and raw data access documentation; it is a function-level relationship diagram and does not indicate that all programs must be chained in the same process sequence, nor that all functions belong to the base license. (g.tec, verified 2026, Suite 2024; g.tec, verified 2026, g.HIsys; g.tec, 2026, Raw EEG Access)

g.NEEDaccess allows a device-connected host to provide data to network clients, supporting multi-client access. The g.Pype official training documentation further notes that when opening a specific g.USBamp or g.HIamp directly through the device service, only one program can occupy that device at a time. Direct device occupancy and server-side distribution to multiple clients are mechanisms at different levels.

### Triggers and Sample Integrity

g.USBamp and g.HIamp support digital event inputs. The g.Pype g.USBamp API exposes trigger inputs as additional channels, but when the sample counter is enabled it occupies physical channel 16 rather than adding a new measurement channel. When using the counter, the actual number of retained EEG channels should be checked. (g.tec, verified 2026, g.USBamp API)

The supported interfaces of g.Nautilus can return auxiliary fields such as acceleration, counter, connection quality, battery level, digital inputs, and validity indicators, which should be interpreted according to the channel description of the corresponding driver. This information helps check the integrity of wireless recording, but the presence of a field alone cannot establish that no packets were lost. (g.tec, verified 2026, g.Pype Devices)

500 Hz corresponds to a 2 ms sample interval. Event time resolution, physical stimulus latency, wireless transmission time, and closed-loop response time each require separate measurement; the 2 ms cannot be interpreted as the full-system latency.

### Files and Interoperability

2026 manufacturer documentation states that g.Recorder uses HDF5 for recordings and can convert to EDF, GDF, and GDF24. g.HIsys Professional provides a Lab Streaming Layer (LSL) interface; g.Pype can also send data through supported output nodes. Whether external analysis software can read a specific file, retain all metadata, and correctly interpret events needs verification in the actual version. (g.tec, 2026, Raw EEG Access)

## Actual Validation and System Performance

### 1. Mobile EEG Signal Quality Comparison (2018)

Radüntz compared six mobile EEG device configurations. Twenty-four adults participated, performing rest, computer games, and cognitive tasks in an unshielded office; test order was randomized, with one device tested per day for 60 min. The following excerpts the summary results of two g.Nautilus electrode combinations from the original Table 2.

| Electrode / acquisition combination | Device-related artifact proportion | Signal-to-noise ratio (SNR) |
| --- | ---: | ---: |
| g.LADYbird / g.Nautilus (gel) | 3.19% | 5.09 dB |
| g.SAHARA / g.Nautilus (gel-free) | 16.21% | −0.50 dB |

Source: (Radüntz, 2018, Front Physiol, Table 2, Methods, Discussion).

Both configurations recorded alpha power differences between eyes-open and eyes-closed; the gel configuration additionally recorded the examined frontal theta and parietal alpha task effects. The gel-free configuration did not show a significant frontal theta increase. The artifact proportion was manually marked by professionals, excluding physiological artifacts such as eye movements; it is therefore not the proportion of all artifacts. The SNR also depends on the study's definitions of signal and noise. This comparison shows the importance of the specific electrode combination and cannot generalize its results to all current g.Nautilus models.

### 2. Wireless EEG Music Pleasure Evaluation (2020)

Chabin et al. compared g.Nautilus with SAHARA electrodes, EMOTIV EPOC+, and a laboratory reference EEG. Sixteen participants listened to self-selected music excerpts and reported subjective pleasure. The study found no significant agreement between g.Nautilus and the reference system on the examined music-emotion measures; the authors considered EPOC+ more suitable for this specific task. (Chabin et al., 2020, PLoS One)

This result does not directly contradict the 2018 study: the former evaluated agreement of measures for a specific emotional task, while the latter compared artifacts, SNR, and task-related band changes. Neither device can be judged superior on all tasks from this, nor can a non-significant agreement be interpreted as a complete inability to record EEG.

### 3. Actual Closed-Loop Application Evidence (2024)

Brunner et al. used g.Nautilus PRO with 16 active scalp electrodes in a randomized controlled pilot trial of stroke rehabilitation, combining individualized motor-imagery classification, virtual limb feedback, and functional electrical stimulation (FES). The study supports that the corresponding wireless acquisition system can be integrated into a specified rehabilitation task, but the complete therapeutic system and efficacy should be recorded independently in the recoveriX node. (Brunner et al., 2024, J Neuroeng Rehabil)

### 4. Scope of Nominal Latency

The official g.USBamp RESEARCH product page lists EEG-to-transcranial-magnetic-stimulation trigger latency below 4 ms in a specific closed-loop configuration, and EEG-to-stimulation-command latency below 5 ms when using a compatible stimulation system. This round did not obtain the complete measurement protocol, sample distribution, or independent verification results, so these are recorded only as manufacturer claims. They cannot represent the latency of stimulation actually reaching tissue, the total latency of an arbitrary real-time classifier, or the performance of other amplifiers. (g.tec, verified 2026, g.USBamp RESEARCH)

## Application and Translation Status

The platform has been used in mobile EEG, cognitive tasks, wireless physiological recording, and stroke rehabilitation BCI research. The manufacturer also lists combined EEG-fNIRS recording, eye-tracking integration, and multimodal real-time processing solutions. The existence of a functional near-infrared spectroscopy (fNIRS) combination does not mean all combinations have completed independent synchronization validation. (Radüntz, 2018, Front Physiol; Chabin et al., 2020, PLoS One; Brunner et al., 2024, J Neuroeng Rehabil; g.tec, verified 2026, EEG-fNIRS)

### U.S. Regulatory Records

| Device name | FDA 510(k) number | Decision date | Decision and classification |
| --- | --- | --- | --- |
| G.USBAMP | K060803 | 2006-05-02 | Substantial equivalence (SESE); physiological signal amplifier, GWL |
| g.HIamp | K123255 | 2012-12-20 | Substantial equivalence (SESE); physiological signal amplifier, GWL |

Source: (FDA, 2006, K060803; FDA, 2012, K123255). Both are records of physiological signal amplifiers classified under 21 CFR 882.1835 in public U.S. Food and Drug Administration (FDA) registrations.

A 510(k) substantial equivalence decision differs from premarket approval (PMA) and does not prove that all BCI products built on the amplifier have medical authorization. The current g.HIamp manufacturer configuration page distinguishes PRO from RESEARCH versions explicitly marked research-use-only. g.USBamp RESEARCH cannot be identified as a current medical device version solely on the basis of a historical registration of the same name. This round did not complete the one-to-one correspondence between historical registrations and current hardware revisions for sale, nor did it independently verify the current regulatory number, all indications, EU certificates, or other regional authorizations of g.Nautilus. (g.tec, verified 2026, g.HIamp Configurator)

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence-based limitations and usage implications |
| --- | --- |
| Electrode–human fit | Gel and gel-free configurations differ in signal quality; long-term wear comfort of dry electrodes must be considered. (Radüntz, 2018, Front Physiol) |
| Task dependence | Good performance of wireless EEG in one task does not guarantee measurement agreement in another. (Chabin et al., 2020, PLoS One) |
| Sampling and channel settings | Wireless sample rate depends on channel configuration; enabling the g.USBamp counter may occupy a measurement channel. (g.tec, verified 2026, EEG-fNIRS; g.tec, verified 2026, g.USBamp API) |
| Network and device access | Device occupancy and service distribution should be distinguished; wireless quality, buffering, and validity fields need checking in the actual configuration. (g.tec, verified 2026, Suite 2024; g.tec, verified 2026, g.Pype Devices) |
| Version and licensing | The base access interface does not include all advanced recording and real-time processing functions. (g.tec, verified 2026, Suite 2024) |
| Regulatory boundary | Research versions and medical device versions cannot be conflated. (g.tec, verified 2026, g.HIamp Configurator; FDA, 2012, K123255) |

Human connection, electrical isolation, external triggers, and stimulation equipment combinations require safety assessment by appropriate professionals according to the corresponding version manuals. An arbitrary integrated system cannot be presumed to meet medical electrical safety requirements solely from the amplifier's nominal applied-part type. Stimulation-control applications also need verification of abnormal output, communication interruption, and safe-stop mechanisms. These are engineering assessment recommendations, not observed product incidents.

This round did not obtain complete adverse-event statistics, long-term wireless packet-loss distributions, independent cybersecurity audits, calibration certificates for all models, or current manuals, and does not interpret missing material as safety having been proven.

## Version Evolution and Reproduction Materials

| Time or version | Source-supported record | Evidence boundary |
| --- | --- | --- |
| 2006 | g.USBamp U.S. 510(k) decision | Not the product's first release date |
| 2012 | g.HIamp U.S. 510(k) decision | Does not automatically cover all subsequent configurations |
| 2018 | Mobile EEG comparison of g.Nautilus electrode combinations | Historical study configuration |
| 2020 | Wireless EEG music pleasure evaluation | Specific task validation |
| Suite 2024 | Device access, recording, and analysis software system | Specific installation package revision not verified |
| 2026 | Manufacturer published raw data access and file format documentation | Developer interoperability statement, verification not executed |

Source: (FDA, 2006, K060803; FDA, 2012, K123255; Radüntz, 2018, Front Physiol; Chabin et al., 2020, PLoS One; g.tec, verified 2026, Suite 2024; g.tec, 2026, Raw EEG Access).

Verifiable entry points:

- [g.USBamp RESEARCH](https://www.gtec.at/product/gusbamp-research-16-channel-biosignal-amplifier/)
- [g.HIamp configuration](https://www.gtec.at/product-configurator/g-hiamp/)
- [g.Nautilus PRO Flexible](https://www.gtec.at/product/gnautilus-pro-flexible-wireless-clinical-eeg-system/)
- [Suite 2024](https://www.gtec.at/product/gtec-suite-2024-software/)
- [g.Pype device support documentation](https://gpype.gtec.at/content/1_basic_concepts/supported_devices.html)
- [2018 comparison study](https://doi.org/10.3389/fphys.2018.00098)
- [2020 comparison study](https://doi.org/10.1371/journal.pone.0244820)

It is recommended to record the actual amplifier model and hardware revision, firmware, software and license, channel and electrode configuration, reference and ground, input range, output sample rate, filtering, data block size, trigger path, counter and validity fields, network environment, and file conversion parameters. If used for real-time BCI, the train-test split and physical timing measurement results should also be saved.

This round did not install software, connect hardware, download raw data, or actually run synchronization and closed-loop experiments, and did not complete independent reproduction.

## References

Verification date: 2026-12-07. The verification year of dynamic web pages is not the publication year. Regulatory material, manufacturer specifications, and original research are used respectively to support the corresponding facts.

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (g.tec, verified 2026, g.USBamp RESEARCH) | g.tec. g.USBamp RESEARCH 16-channel biosignal amplifier | Official product page | [Technical specifications](https://www.gtec.at/product/gusbamp-research-16-channel-biosignal-amplifier/) | Manufacturer technical documentation | Channel, sampling, noise, and latency claims; not independent measurements |
| (g.tec, verified 2026, g.HIamp Configurator) | g.tec. g.HIamp Configurator | Official configuration page | [Configuration](https://www.gtec.at/product-configurator/g-hiamp/) | Manufacturer material | Channel configuration and PRO / RESEARCH distinction; not independent regulatory verification |
| (g.tec, verified 2026, High-density EEG) | g.tec. High-Density EEG & Eye Tracking | Official technical page | [Technical specifications](https://www.gtec.at/product/high-density-eeg-eye-tracking/) | Manufacturer material | g.HIamp channel configuration, 24 bit, and compatible electrodes |
| (g.tec, verified 2026, g.Nautilus Multi-Purpose) | g.tec. g.Nautilus Multi-Purpose Brain & Body Monitoring | Official product page | [Technical specifications](https://www.gtec.at/product/gnautilus-multi-purpose-brain-body-monitoring/) | Manufacturer material | Wireless, multimodal, and electrode configuration |
| (g.tec, verified 2026, g.Nautilus PRO Flexible) | g.tec. g.Nautilus PRO Flexible Wireless Clinical EEG System | Official product page | [Technical specifications](https://www.gtec.at/product/gnautilus-pro-flexible-wireless-clinical-eeg-system/) | Manufacturer material | Specific 32-channel model and noise, sampling, battery life |
| (g.tec, verified 2026, Suite 2024) | g.tec. g.tec Suite 2024 | Official software page | [Software description](https://www.gtec.at/product/gtec-suite-2024-software/) | Manufacturer technical documentation | Device interface, licensing, recording, and processing environment |
| (g.tec, verified 2026, g.HIsys) | g.tec. g.HIsys Professional | Official software page | [Software description](https://www.gtec.at/product/ghisys-biosignal-acquisition-analysis/) | Manufacturer technical documentation | Simulink, real-time processing, and external interfaces |
| (g.tec, verified 2026, g.Pype Devices) | g.tec. g.Pype Docs: Supported Devices and Platforms | Official SDK documentation | [Interface description](https://gpype.gtec.at/content/1_basic_concepts/supported_devices.html) | Developer documentation | Device service, sampling, and auxiliary channels |
| (g.tec, verified 2026, g.USBamp API) | g.tec. g.Pype Docs: g.USBamp | Official SDK reference documentation | [Interface](https://gpype.gtec.at/content/7_sdk_reference/backend_sources/g_usbamp.html) | Developer documentation | Trigger and counter channel behavior |
| (g.tec, verified 2026, EEG-fNIRS) | g.tec. g.Nautilus Wireless EEG-fNIRS | Official combination system page | [Technical specifications](https://www.gtec.at/product/gnautilus-wireless-eeg-fnirs/) | Manufacturer technical documentation | Channel and sample-rate combination limits; not independent synchronization testing |
| (g.tec, 2026, Raw EEG Access) | g.tec. Raw EEG Data Access with g.tec | 2026-11-03 official technical article | [Full text](https://www.gtec.at/2026/11/03/raw-eeg-data-access-with-g-tec-real-time-streams-apis-and-file-formats-in-one-place/) | Manufacturer technical note | LSL, file formats, and licensing conditions |
| (Radüntz, 2018, Front Physiol) | Radüntz T. Signal Quality Evaluation of Emerging EEG Devices | Frontiers in Physiology, 9, 98 | [DOI](https://doi.org/10.3389/fphys.2018.00098) | Original comparison study; Methods, Results, Table 2 verified | 24 people, artifacts and SNR; historical devices and tasks |
| (Chabin et al., 2020, PLoS One) | Chabin T, Gabriel D, Haffen E, Moulin T, Pazart L. Are the new mobile wireless EEG headsets reliable for the evaluation of musical pleasure? | PLoS One, 15(12), e0244820 | [DOI](https://doi.org/10.1371/journal.pone.0244820); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7775075/) | Original comparison study; abstract and results paragraphs | 16 people music pleasure task; cannot generalize to all EEG applications |
| (Brunner et al., 2024, J Neuroeng Rehabil) | Brunner I et al. Brain computer interface training with motor imagery and functional electrical stimulation for patients with severe upper limb paresis after stroke: a randomized controlled pilot trial | Journal of NeuroEngineering and Rehabilitation, 2024 | [DOI](https://doi.org/10.1186/s12984-024-01304-1) | Original application study; methods verified in a previous recoveriX node, not re-reviewed in full this round | Application example of 16-channel wireless acquisition; not an independent amplifier performance test |
| (FDA, 2006, K060803) | U.S. Food and Drug Administration. 510(k) Premarket Notification: G.USBAMP | 2006-05-02 decision | [FDA registration](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K060803) | Original U.S. regulatory database | Substantial equivalence decision, classification; does not cover all current research versions |
| (FDA, 2012, K123255) | U.S. Food and Drug Administration. 510(k) Premarket Notification: g.HIamp | 2012-12-20 decision | [FDA registration](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K123255) | Original U.S. regulatory database | Substantial equivalence decision, classification; subsequent product revisions not verified one by one |
