---
publish: true
title: EMOTIV EEG Acquisition Platform
description: EMOTIV's wearable EEG acquisition hardware and software system, covering fixed-electrode headsets, configurable electrode caps, the Cortex data-access interface, and recording and brain-computer interface applications.
created: 2026-12-19T06:26:15.468Z
---

# EMOTIV EEG Acquisition Platform

> **One-sentence introduction:** The EMOTIV EEG acquisition platform is a non-invasive wearable electroencephalography (EEG) hardware and software system developed by EMOTIV. Through wireless headsets, the Cortex application programming interface (API), and recording software, it supports neuroscience research, personal use, and brain-computer interface (BCI) application development. (EMOTIV, verified 2026, Homepage; EMOTIV, verified 2026, Cortex Getting Started)

## Quick Understanding

Researchers choose INSIGHT 2, EPOC X, or FLEX 2.0 according to the task and access EEG, motion-sensor data, signal quality, and software-computed results through a wireless connection. Fixed-electrode devices and configurable electrode caps have different spatial coverage. Platform outputs can be divided into device-measured data, computed band powers, model-inferred states, and commands; the last two cannot be taken directly as objective ground truth for emotion, intention, or disease. Access to raw EEG depends on the model and licensing. (EMOTIV, verified 2026, Data Subscription; EMOTIV, verified 2026, Data Sample Object)

## System Identity and Design Goals

The developer is EMOTIV. The node title is a descriptive name for the product system, not a single model. The platform targets portable recording, out-of-lab research, personal use, and custom BCI development. This node mainly discusses INSIGHT 2, EPOC X, FLEX 2.0, and Cortex, and records experimental validation of the earlier EPOC and EPOC Flex. The official catalog also lists the MN8 in-ear device, which is not fully expanded this round. (EMOTIV, verified 2026, Homepage; EMOTIV, verified 2026, Cortex Getting Started)

The material verification date is 2026-12-07. Dynamic manuals do not lock source commits, and not all hardware revisions, firmware, or the latest Cortex installation-package version were obtained. Historical studies do not automatically apply to current models.

## System Architecture and Key Components

| Module or specification | Function / parameters and units | Corresponding versions and conditions | Source |
| --- | --- | --- | --- |
| INSIGHT 2 | 5 EEG channels: AF3, AF4, T7, T8, Pz; plus CMS/DRL electrodes | Fixed layout, left mastoid reference area | (EMOTIV, verified 2026, Insight 2 Specs) |
| INSIGHT 2 | 128 SPS; internal 2048 Hz; 16-bit; 0.128 µV/LSB | Semi-dry polymer electrodes, Bluetooth 5.0, nominal battery life up to 20 h | (EMOTIV, verified 2026, Insight 2 Specs) |
| EPOC X | 14 EEG channels; 128/256 SPS; internal 2048 Hz; single ADC sequential sampling | Depends on connection and settings | (EMOTIV, verified 2026, EPOC X Specs) |
| EPOC X | 14/16-bit output; 0.51 µV/LSB in 14-bit mode | Saline-wetted felt-pad Ag/AgCl electrodes | (EMOTIV, verified 2026, EPOC X Specs) |
| EPOC X | Proprietary 2.4 GHz or BLE; nominal battery life up to 9 h | USB data connection requires Extender | (EMOTIV, verified 2026, EPOC X Specs) |
| Early EPOC Flex | 32 channels; 128 SPS; internal 1024 Hz; single ADC sequential sampling | Historical manual, not FLEX 2.0 | (EMOTIV, verified 2026, EPOC Flex Specs) |
| Early EPOC Flex | 14-bit, 0.51 µV/LSB; maximum rate of change 32.64 µV/sample | Old-version compressed-transmission limit | (EMOTIV, verified 2026, EPOC Flex Specs) |
| FLEX 2.0 | 32 channels; 128/256 SPS; internal 2048 Hz; dual ADC sequential sampling | Gel or saline electrodes, BLE5 | (EMOTIV, verified 2026, Flex 2 Specs) |
| FLEX 2.0 | Nominal 16-bit output, 0.51 µV/LSB; battery life up to 6 h | Bit-depth descriptions are inconsistent, see below | (EMOTIV, verified 2026, Flex 2 Specs) |

SPS means Samples per Second, ADC is Analog-to-Digital Converter, and LSB is Least Significant Bit. The internal sampling rate is not the output sampling rate, and the quantization step is not the effective measurement precision. CMS/DRL is Common Mode Sense / Driven Right Leg and is not counted as an additional independent EEG measurement channel.

### Electrodes and Signal Specifications

The fixed EPOC X positions are AF3, F7, F3, FC5, T7, P7, O1, O2, P8, T8, FC6, F4, F8, AF4. Neither it nor INSIGHT 2 has fixed C3/C4 channels, so motor-imagery configurations relying on central electrodes cannot be reused directly. FLEX 2.0 can select electrodes from the standard position set listed in the manual, but does not record 72 channels simultaneously. (EMOTIV, verified 2026, Insight 2 Specs; EMOTIV, verified 2026, EPOC X Specs; EMOTIV, verified 2026, Flex 2 Specs)

| Manual signal specification | INSIGHT 2 | EPOC X | Early Flex | FLEX 2.0 |
| --- | --- | --- | --- | --- |
| Bandwidth (Hz) | 0.5–45 | 0.2–45 | 0.2–45 | 0.2–45 |
| Coupling | AC | AC | AC | AC |
| Digital filtering | Fifth-order sinc | Fifth-order sinc | Fifth-order sinc | Fifth-order sinc |
| Mains handling | 50/60 Hz notch | 50/60 Hz notch | 50/60 Hz high attenuation | 50/60 Hz notch |

Source: (EMOTIV, verified 2026, Insight 2 Specs; EMOTIV, verified 2026, EPOC X Specs; EMOTIV, verified 2026, EPOC Flex Specs; EMOTIV, verified 2026, Flex 2 Specs).

The official comparison page additionally lists EPOC X frequency response 0.16–43 Hz and INSIGHT 2 0.5–43 Hz; a unified cutoff-frequency definition with the manual bandwidths was not confirmed. The FLEX 2.0 manual lists 16-bit output, 16-bit ADC, discarding two noise-floor-related bits, and 0.51 µV/LSB; this round does not infer effective bit count from them. API raw EEG has already been processed by device-internal filtering and is not equivalent to unprocessed electrode potentials. (EMOTIV, verified 2026, Comparison; EMOTIV, verified 2026, Flex 2 Specs)

### Software Components

Cortex manages devices, sessions, licensing, and data streams; clients obtain data through the API. EMOTIV PRO provides research-recording functions; the record-export interface supports EDF or CSV, with specific data types limited by the format and recording license. (EMOTIV, verified 2026, Cortex Getting Started; EMOTIV, verified 2026, Export Record)

## Data and Control Flow

```mermaid
flowchart TD
    E["Scalp electrodes"] --> A["ADC and digital filtering"]
    A --> W["Wireless transport"]
    W --> C["Cortex session"]
    C --> R["Authorized EEG stream"]
    C --> Q["Contact and signal quality"]
    C --> P["Computed band powers"]
    C --> M["Model-derived outputs"]
    R --> D["External BCI decoder"]
    D --> F["Optional application feedback"]
    M --> F
    C --> S["Recording and authorized export"]
```

The diagram is based on device manuals and the data-subscription documentation and is a function-level information flow; external decoding and feedback are not required components of the platform. (EMOTIV, verified 2026, EPOC X Specs; EMOTIV, verified 2026, Data Subscription; EMOTIV, verified 2026, Export Record)

An application authorizes and establishes a device session, then subscribes to data streams and parses data according to the returned column names. The subscription ends when the session closes. (EMOTIV, verified 2026, Subscribe; EMOTIV, verified 2026, Data Subscription)

| Stream name | Content | Output rate |
| --- | --- | --- |
| eeg | EEG, in µV | 128/256 Hz, depending on model |
| mot | Motion sensors | Depends on model and settings |
| dev / eq | Device status, contact, and EEG quality | 2 Hz |
| pow | Band-power estimates | 8 Hz |
| met | Model performance metrics | 0.1 or 2 Hz |
| com | Mental-command classification results | 8 Hz |
| fac | Facial-expression recognition | 32 Hz, depending on device support |
| sys | System events such as training | Not fixed |

Source: (EMOTIV, verified 2026, Data Subscription; EMOTIV, verified 2026, Data Sample Object).

`pow` uses the most recent 2 s of EEG in µV²/Hz; bands are theta 4–8 Hz, alpha 8–12 Hz, low beta 12–16 Hz, high beta 16–25 Hz, and gamma 25–45 Hz. 8 Hz is the update rate, not the EEG sampling rate or an independent estimation frequency.

Raw EEG requires the `eeg` license scope and an activated session. The general subscription document says a paid license is required, while the device-specific development guides state that INSIGHT and MN8 can obtain all data streams at no extra cost, whereas EPOC X and EPOC Flex require a premium Developer API license to access raw EEG. The two documents differ in granularity; permissions should be checked against the actual account, device, and version. (EMOTIV, verified 2026, Subscribe; EMOTIV, verified 2026, Cortex Getting Started)

EEG samples contain COUNTER, INTERPOLATED, timestamp, contact quality, and event markers. INTERPOLATED=1 indicates a Cortex-interpolated sample, not a directly received one. Continuous output does not mean wireless acquisition is lossless. Unix timestamps also cannot prove that actual stimuli are synchronized with physical sampling. (EMOTIV, verified 2026, Data Sample Object)

The older EPOC X configuration note limits Bluetooth EEG to 128 Hz, requiring a dedicated receiver for 256 Hz; this limit must not be generalized to FLEX 2.0, which uses a different wireless implementation. (EMOTIV, verified 2026, EPOC Configuration; EMOTIV, verified 2026, Flex 2 Specs)

## Actual Validation and System Performance

### 1. Early EPOC P300 BCI Comparison (2013)

Nine healthy participants used EPOC and an ANT EEG system to complete a P300 BCI experiment under sitting and treadmill constant-speed walking conditions. The study compared classification performance under the same electrode conditions and reported EPOC performed significantly worse, with a medium-to-large effect size. This round verified the formal abstract and did not review all classification scores and connection details item by item. The result does not represent EPOC X or other later models. (Duvinage et al., 2013, Biomed Eng Online)

### 2. EPOC Flex Saline-Version Synchronized Validation (2020)

Williams et al. recorded the early EPOC Flex saline version simultaneously with a Neuroscan Synamps2, comparing 16-channel EEG across five experimental paradigms, each analyzed with 20 participants; some excluded participants were replaced by new ones, so the sample counts of the five tasks cannot be added as an independent participant count.

| Metric | Study-reported result |
| --- | --- |
| Mismatch negativity (MMN) peak | BF10 = 0.25 |
| P300 peak | BF10 = 0.26 |
| MMN/P300 waveform intraclass correlation (ICC) | >0.81 |
| N170 peak | BF10 = 35.88, supporting a device difference |
| N170 waveform ICC | P8: 0.87–0.97; P7: 0.52–0.84 |
| 15 Hz steady-state visual evoked potential (SSVEP) signal-to-noise ratio | Neuroscan 19.94; Flex 8.98; BF10 = 51764 |
| 15 Hz response SNR z-score | Neuroscan 12.47; Flex 11.22 |
| Resting alpha power | BF10 = 0.28 (device comparison) |

Source: (Williams et al., 2020, PeerJ, Abstract, Methods).

The study preset Bayes Factor (BF10) below 0.33 or above 3 as the stopping criterion supporting the respective model. BF10 is not a p-value, and similarity in some peaks does not mean the entire platform is equivalent. Both devices detected significant responses at the stimulus frequency, but Flex had lower SNR; values are carried over from the original text and are not relabeled in dB. The median number of rejected trials in Table 3 was Neuroscan 0 and Flex 4.5, using a rejection threshold exceeding ±150 µV. The number of rejections is not the number of wireless packet losses.

The first author's research position was funded by a university–EMOTIV industry partnership, and the paper discloses the conflict of interest. Thus, although the study had a scientific control, it was not a test completely free of manufacturer involvement. This round verified the abstract and the methods and results sections; re-access to the full text was restricted and statistics were not recalculated.

### Evidence Boundaries

The above studies support the feasibility of specific historical devices for recording event-related potentials (ERP), resting EEG, and SSVEP, while retaining classification-performance and SNR limitations. This round did not obtain unified end-to-end latency, long-term packet-loss rate, clinical efficacy, or general accuracy of proprietary state-recognition algorithms for current models.

## Application and Translation Status

Existing research uses include P300 BCI, auditory and visual ERP, SSVEP, and resting EEG; the manufacturer provides personal and application development tools. (Duvinage et al., 2013, Biomed Eng Online; Williams et al., 2020, PeerJ; EMOTIV, verified 2026, Cortex Getting Started)

The official homepage states products are intended for research and personal use, are not sold as medical devices under EU MDR 2017/745, and are not designed for disease diagnosis or treatment. That statement is not an independent review of global regulatory databases, and this round did not verify FDA or other regional registration of each model. (EMOTIV, verified 2026, Homepage)

A recent official selection article lists EPOC X PRO: 16 channels, 24-bit, 128/256 Hz, with 512 Hz marked as a future firmware feature. This article does not treat future features as implemented and has not verified formal delivery status. (EMOTIV, 2026, EEG System Selection)

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence and usage boundary |
| --- | --- |
| Fixed layout | Tasks should match the actual electrode coverage. (EMOTIV, verified 2026, Insight 2 Specs; EMOTIV, verified 2026, EPOC X Specs) |
| Signal quality | The historical Flex study had SNR and trial-quality differences. (Williams et al., 2020, PeerJ) |
| Classification performance | Early EPOC performed worse than the reference device on a P300 task. (Duvinage et al., 2013, Biomed Eng Online) |
| Wireless integrity | Interpolation flags and counters should be recorded. (EMOTIV, verified 2026, Data Sample Object) |
| Software licensing | Data access and export are subject to licensing. (EMOTIV, verified 2026, Subscribe; EMOTIV, verified 2026, Export Record) |
| Electrode maintenance | Saline felt pads may dry out during long recordings. (EMOTIV, 2026, EEG System Selection) |

Human studies should evaluate skin contact, cleaning, power supply, and usage environment according to the actual manuals; external actuators and flashing stimuli additionally require verification of erroneous output, stop conditions, and human safety. Neural data may involve sensitive personal information, so account services, transmission, storage, and deletion conditions should be verified. These are engineering recommendations, not observed product incidents. This round did not obtain independent safety audits, long-term adverse-event statistics, or complete safety instructions.

## Version Evolution and Reproduction Materials

| Time or version | Record | Boundary |
| --- | --- | --- |
| 2013 | Early EPOC P300 comparison | Not an EPOC X validation |
| INSIGHT, 2019 and earlier | 14-bit, 128 SPS | Kept separate from INSIGHT 2 |
| 2020 | Early Flex saline-version validation | Not a FLEX 2.0 validation |
| INSIGHT 2 | 16-bit, nominal up to 20 h | Specifications from manuals examined |
| FLEX 2.0 | Dual ADC, 128/256 SPS | Does not carry over old compressed specifications |
| 2026 | EPOC X PRO new-product description | 512 Hz is a future feature |

Source: (Duvinage et al., 2013, Biomed Eng Online; EMOTIV, verified 2026, Insight Legacy Specs; Williams et al., 2020, PeerJ; EMOTIV, verified 2026, Insight 2 Specs; EMOTIV, verified 2026, Flex 2 Specs; EMOTIV, 2026, EEG System Selection).

- [Cortex API](https://emotiv.gitbook.io/cortex-api)
- [2013 comparison study](https://doi.org/10.1186/1475-925X-12-56)
- [2020 synchronized validation](https://doi.org/10.7717/peerj.9713)
- [2020 study preregistration](https://osf.io/b764p): entry listed in the original text, materials not downloaded.

It is advisable to record the actual model, firmware, Cortex version and license, connection, output sampling rate and bit depth, channel positions and order, reference, electrode material, contact quality, interpolation flags, event path, physical timing, and export format. Proprietary state metrics require recording model and training configurations. This round did not connect a device, purchase a license, execute a data subscription, download raw data, or independently reproduce experiments.

## References

Verification date: 2026-12-07. The verification year of a dynamic document does not equal its publication year.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (EMOTIV, verified 2026, Homepage) | EMOTIV. Official homepage | Official homepage | [Entry](https://www.emotiv.com/) | Manufacturer material | Product and use statements; not an independent regulatory record |
| (EMOTIV, verified 2026, Cortex Getting Started) | EMOTIV. Getting Started | Cortex API | [Document](https://emotiv.gitbook.io/cortex-api) | Developer description | Interface licensing and model differences |
| (EMOTIV, verified 2026, Insight 2 Specs) | EMOTIV. Technical specifications | Insight 2 User Manual | [Manual](https://emotiv.gitbook.io/insight-2-user-manual/introduction/technical-specifications) | Manufacturer specifications | Electrodes, sampling, filtering, and battery life |
| (EMOTIV, verified 2026, Insight Legacy Specs) | EMOTIV. Technical Specifications | INSIGHT Manual, Pre-2019 / 2019 | [Manual](https://emotiv.gitbook.io/insight-manual/introduction/technical-specifications) | Historical specifications | Old-model output bit depth |
| (EMOTIV, verified 2026, EPOC X Specs) | EMOTIV. Technical specifications | EPOC X User Manual | [Manual](https://emotiv.gitbook.io/epoc-x-user-manual/introduction/technical-specifications) | Manufacturer specifications | 14 channels and sampling configurations |
| (EMOTIV, verified 2026, EPOC Flex Specs) | EMOTIV. Technical Specifications | EPOC Flex User Manual | [Manual](https://emotiv.gitbook.io/epoc-flex-user-manual/epoc-flex/technical-spec) | Historical specifications | Compression and rate-of-change limits |
| (EMOTIV, verified 2026, Flex 2 Specs) | EMOTIV. Technical Specifications | FLEX 2.0 User Manual | [Manual](https://emotiv.gitbook.io/flex-2.0-user-manual/introduction/technical-specifications) | Manufacturer specifications | Dual ADC, sampling; inconsistent bit-depth statements |
| (EMOTIV, verified 2026, Comparison) | EMOTIV. Compare Emotiv's Devices | Official comparison page | [Document](https://www.emotiv.com/comparison) | Manufacturer material | Frequency response; differs from some manual statements |
| (EMOTIV, verified 2026, Data Subscription) | EMOTIV. Data Subscription | Cortex API | [Document](https://emotiv.gitbook.io/cortex-api/data-subscription) | Technical documentation | Data streams and update rates |
| (EMOTIV, verified 2026, Subscribe) | EMOTIV. subscribe | Cortex API | [Interface](https://emotiv.gitbook.io/cortex-api/data-subscription/subscribe) | Technical documentation | Licensing, sessions, and column names |
| (EMOTIV, verified 2026, Data Sample Object) | EMOTIV. Data sample object | Cortex API | [Document](https://emotiv.gitbook.io/cortex-api/data-subscription/data-sample-object) | Technical documentation | Timestamps, interpolation, and band powers |
| (EMOTIV, verified 2026, Export Record) | EMOTIV. exportRecord | Cortex API | [Interface](https://emotiv.gitbook.io/cortex-api/records/exportrecord) | Technical documentation | EDF/CSV export and authorization |
| (EMOTIV, verified 2026, EPOC Configuration) | EMOTIV. EPOC+ and EPOC X configurations | EMOTIV App manual | [Document](https://emotiv.gitbook.io/cortex-manual/setting_up_your_eeg_device/epoc%2B-and-epocx-configurations) | Manufacturer configuration description | Bluetooth sampling limits; not all models |
| (EMOTIV, 2026, EEG System Selection) | EMOTIV. How to Choose the Right EEG System for Your Research | Recent official article | [Article](https://www.emotiv.com/blog/how-to-choose-the-right-eeg-system-for-your-research) | Manufacturer material | Electrode maintenance and new products; future features unconfirmed |
| (Duvinage et al., 2013, Biomed Eng Online) | Duvinage M, Castermans T, Petieau M, Hoellinger T, Cheron G, Dutoit T. Performance of the Emotiv Epoc headset for P300-based applications | BioMedical Engineering OnLine, 12, 56 | [DOI](https://doi.org/10.1186/1475-925X-12-56); [PubMed](https://pubmed.ncbi.nlm.nih.gov/23800158/) | Original comparative study; abstract | 9 people, two conditions, and negative results; full text not fully verified |
| (Williams et al., 2020, PeerJ) | Williams NS, McArthur GM, de Wit B, Ibrahim G, Badcock NA. A validation of Emotiv EPOC Flex saline for EEG and ERP research | PeerJ, 8, e9713 | [DOI](https://doi.org/10.7717/peerj.9713); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7427545/) | Original synchronized study; abstract, methods, and results sections | ERP, SSVEP, alpha, and rejection; industry-funded, full text re-access restricted |
