---
publish: true
type: system
title: "OpenBCI Acquisition Platform"
description: "OpenBCI's modular non-invasive bioelectric signal acquisition platform, centered on the Cyton, Cyton + Daisy, and Ganglion boards and supporting software, supporting EEG recording, data transmission, and BCI research and development."
aliases:
  - OpenBCI
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# OpenBCI Acquisition Platform

> **One-sentence introduction:** The OpenBCI acquisition platform is a modular bioelectric signal acquisition hardware and software system provided by OpenBCI, Inc. It uses external electrodes, portable multi-channel acquisition boards, wireless transmission, and computer software to record electroencephalography (EEG), electromyography (EMG), and electrocardiography (ECG) signals, serving brain–computer interface (BCI) research, engineering development, and education. (OpenBCI, verified 2026, Hardware & Software; OpenBCI, verified 2026, GUI)

## Quick Understanding

Users record EEG through scalp electrodes; the acquisition board amplifies and digitizes the weak potential-difference signals and transmits the data to a computer. The OpenBCI GUI can display and save signals and can also provide data to external programs. To implement motor-imagery classification, P300 spelling, or other BCI tasks, one must additionally design the experimental paradigm, feature extraction, classifiers, and feedback logic. (OpenBCI, verified 2026, GUI; Frey, 2016, PhyCS)

The platform has three classic configurations: the 8-channel Cyton, the 16-channel configuration with the Daisy expansion board added, and the 4-channel Ganglion. The configurations differ in acquisition channels, wireless-output sampling rates, and data formats. Measurement performance of a complete experimental system cannot be judged solely from the board name or analog-to-digital bit depth. (OpenBCI, verified 2026, Hardware & Software; OpenBCI, verified 2026, Cyton Data Format; OpenBCI, verified 2026, Ganglion Data Format)

## System Identity and Design Goals

- **Official name and developing body:** OpenBCI, Inc.; this node uses "OpenBCI acquisition platform" as a descriptive name, not the model of any single product.
- **Core configurations:** the Cyton, Cyton + Daisy, and Ganglion bioelectric acquisition boards and the OpenBCI GUI (Graphical User Interface).
- **Design positioning:** an extensible bioelectric recording tool convenient for engineering development, experimental evaluation, and research. The manufacturer explicitly positions its classic evaluation boards and kits for development, demonstration, or evaluation purposes, not as medical diagnostic devices.
- **Intended users:** neural engineering researchers, BCI software developers, and bioelectric-signal teaching personnel.

Source: (OpenBCI, verified 2026, Hardware & Software; OpenBCI, verified 2026, Liability Policy)

**Node scope:** this node discusses the named system series formed by the classic acquisition boards and corresponding data-receiving software. Daisy is an expansion module for Cyton, not a complete acquisition system that can operate independently. Ultracortex is an optional electrode-carrying device, not a necessary condition for using OpenBCI boards; compatible ordinary EEG caps can also be used. (OpenBCI, verified 2026, Cyton Specs; OpenBCI, verified 2026, Hardware & Software)

This node does not merge all other OpenBCI products, individual electrodes, chips, or applications developed with OpenBCI data into the same hardware configuration.

**Version and material boundary:** the material verification date is 2026-12-07. General specifications are based on official online documentation accessible that day, where Cyton Specs describes V3 design materials; the GUI documentation explicitly distinguishes the BrainFlow access method from v5 onward. Each experiment is recorded according to the devices, sampling configuration, and software version reported in its paper. Official pages are dynamically updated material; this round did not pin all hardware revision numbers, firmware versions, and the actual latest GUI release number, and does not treat the document-access date as a product-release date.

## System Architecture and Key Components

### Classic Acquisition Board Configurations

The following table describes official specifications and specified communication modes, not independent noise, bandwidth, or long-term stability tests.

| Module or specification | Cyton | Cyton + Daisy | Ganglion | Source |
| --- | --- | --- | --- | --- |
| Bioelectric acquisition channels | 8 | 16 | 4 | (OpenBCI, verified 2026, Hardware & Software) |
| Analog Front End (AFE) | TI ADS1299 | two ADS1299, on the main board and expansion board respectively | MCP3912 | (OpenBCI, verified 2026, Cyton Specs; OpenBCI, verified 2026, Ganglion Specs) |
| ADC raw data bits | 24 bit | 24 bit | 24 bit; wireless data additionally compressed | (OpenBCI, verified 2026, Cyton Data Format; OpenBCI, verified 2026, Ganglion Data Format) |
| Per-channel sampling rate at standard wireless output | 250 Hz | 125 Hz | 200 Hz | (OpenBCI, verified 2026, Hardware & Software) |
| Computation and communication | PIC32MX250F128B, RFduino wireless module, USB receiver | inherits Cyton communication, Daisy connects via an inter-board interface | Simblee Bluetooth Low Energy (BLE) module | (OpenBCI, verified 2026, Cyton Specs; OpenBCI, verified 2026, Ganglion Specs) |
| Accelerometer | LIS3DH three-axis | main-board LIS3DH three-axis | LIS2DH three-axis | (OpenBCI, verified 2026, Cyton Specs; OpenBCI, verified 2026, Ganglion Specs) |
| Local storage | microSD | main-board microSD, can record unaveraged data | documentation notes microSD function is unsupported | (OpenBCI, verified 2026, Cyton Data Format; OpenBCI, verified 2026, Ganglion Specs) |
| Power supply | battery | provided by Cyton | battery | (OpenBCI, verified 2026, Cyton Specs; OpenBCI, verified 2026, Ganglion Specs) |

The sampling rates in the table are limited to the standard transmission configuration described in the official FAQ. The wireless output rate cannot directly replace the chip's internal conversion rate; the difference is explained in the next section. Ganglion's analog-front-end chip model differs from Cyton's, so ADS1299 gain settings or numerical conversion formulas cannot be applied.

### Neural Interface and Channel Settings

The acquisition board itself does not specify the anatomical positions of EEG electrodes. Actual experiments require selecting electrodes, referencing schemes, bias electrodes, and recording channels. Cyton's channel-configuration interface supports independent channel enable/disable, input-source selection, gain, and BIAS, SRB1, and SRB2 settings; the default gain is 24×, with options of 1, 2, 4, 6, 8, 12, and 24×. (OpenBCI, verified 2026, Cyton SDK)

Ganglion product material additionally states that its analog filtering attenuates signals below about 0.3 Hz; Ganglion therefore cannot be understood directly by Cyton's low-frequency recording capability, nor can the full frequency response be inferred solely from that cutoff. (OpenBCI, verified 2026, Ganglion Product)

Electrode contact, reference configuration, and signal saturation must be checked with the actual task. The ADC's 24-bit data depth is a digital-encoding specification and does not mean the system has 24-bit effective resolution; effective resolution also depends on actual noise and recording conditions.

### Software and External Interfaces

The official OpenBCI GUI supports data recording, display, playback, and stream output under Windows, macOS, and Linux. From GUI v5 onward, its acquisition communication is handled by the integrated BrainFlow Java library. The documentation states recorded data can be saved in CSV or BDF+ format and transmitted to external analysis programs. (OpenBCI, verified 2026, GUI)

BrainFlow is an independent software library, not a component chip of OpenBCI-proprietary hardware; other software with appropriate device drivers can also receive OpenBCI data. Specific runtime environments, drivers, and supported interfaces must be verified per software version. (OpenBCI, verified 2026, Hardware & Software; OpenBCI, verified 2026, GUI)

## Data and Control Flow

### Acquisition and Output

The following diagram describes the main information directions of a standard wireless acquisition configuration; software analysis and feedback are optional external BCI applications.

```mermaid
flowchart TD
    E["Surface electrodes"] --> A["Analog front end and ADC"]
    A --> B["Board firmware and packet encoding"]
    B --> W["Wireless link and receiver"]
    W --> G["OpenBCI GUI / compatible driver"]
    G --> S["Recording and visualization"]
    G --> P["External signal processing and decoding"]
    P --> F["Optional task output or feedback"]
    G -->|Configuration commands| B
    A -->|Cyton: optional local recording| SD["microSD"]
```

Diagram basis: (OpenBCI, verified 2026, Cyton Specs; OpenBCI, verified 2026, Cyton Data Format; OpenBCI, verified 2026, Ganglion Data Format; OpenBCI, verified 2026, GUI)

### Cyton Numerical Conversion

Cyton's ADS1299 raw channel data are signed 24-bit values. The official data-format description gives the following conversion relationship:

$$
V_{in}=C\frac{4.5}{G(2^{23}-1)}
$$

where $C$ is the signed ADC count, $G$ is the gain of the corresponding channel, $V_{in}$ is in V, and 4.5 V is the reference voltage used by this formula. At the default $G=24$, each count corresponds to about $0.02235\ \mu\mathrm{V}$. This is an ideal numerical conversion ratio, not the actually measured input noise or minimum detectable EEG amplitude. (OpenBCI, verified 2026, Cyton Data Format)

When read through drivers such as BrainFlow, data may already have been converted to microvolts; raw counts from on-board SD require conversion according to the actual recording configuration. Data already scaled must not be converted again, and the default ratio must not be reused after changing the gain.

### Cyton + Daisy: On-Board Acquisition Versus Wireless Output

The official data-format description notes that both ADS1299 chips on the main board and Daisy acquire data at 250 samples/s; the standard serial wireless link sends 250 packets per second, alternating between two groups of eight channels. The transmitted value is the average of the current and previous sample, so the host obtains 125 Hz output per channel; the first packet lacks a previous sample for averaging. The official recommendation is to use an SD card to record unaveraged on-board data for subsequent processing. (OpenBCI, verified 2026, Cyton Data Format)

This means:

- the 16-channel wireless output is not a complete raw recording at 250 Hz per channel;
- adjacent wireless packets carry different groups of eight channels and cannot be treated unprocessed as the same raw sampling instant;
- if research depends on cross-channel temporal relationships or higher frequency bands, the receiving software's merging method and the correspondence between on-board records and event timing should be checked.

The above limitations arise from this standard transmission protocol and make no inference about other unverified firmware or communication extensions.

### Ganglion: Wireless Compression

Ganglion's official data-format description states the BLE protocol uses 20-byte packets, sending about 100 packets per second, with each packet carrying two bioelectric sampling instants, achieving 200 Hz output. Raw 24-bit data use 19-bit or 18-bit encoding in standard wireless mode, the latter reserving transmission space for accelerometer or auxiliary data. (OpenBCI, verified 2026, Ganglion Data Format)

The documentation has some inconsistency between the main text and the packet-ID quick-reference table. This node does not copy its packet-number mapping as a fixed decoding specification; when implementing a receiving program, verify against the actual firmware and driver code. The official specifications page and data-format page also use different conventions for voltage-resolution descriptions; this round did not re-check all analog gains and compression implementations and does not treat a particular conversion value as Ganglion's actual measurement precision.

### Feedback and Timing Boundaries

Data recording, channel-configuration commands, and real-time visualization do not constitute a complete closed-loop BCI. If an application requires neural-activity-driven selection, control, or feedback, the corresponding decoding and task logic must be implemented by an external program. The instant wireless data arrive at the host is not necessarily the instant of physical sampling or stimulus occurrence; actual experiments need to verify event alignment, fixed latency, and jitter. (Knierim et al., 2023, Sensors; D’Amico & de Sa, 2026, Sensors)

## Actual Validation and System Performance

### 1. Early BCI Application Comparison (2016)

Frey compared an early OpenBCI board with the g.tec g.USBamp using simultaneous recording from the same electrodes, examining spectral and time-domain features required for cognitive-load monitoring and a visual P300 spelling task. The author reported that OpenBCI obtained EEG and classification results close to the reference device in the tested tasks, though the reference device still had an overall advantage. (Frey, 2016, PhyCS)

This round verified the conference publication record and the author's public abstract and did not fully verify sample sizes, classification metrics, and hardware revision numbers for each condition, so no specific accuracies are added and conclusions about the early board are not directly generalized to all current OpenBCI models. The study supports the feasibility of specific BCI applications, not medical-device equivalence.

### 2. Around-the-Ear EEG and Timing Validation (2023)

Knierim et al. compared OpenBCI Cyton + Daisy with the MBrainTrain Smarting Mobi, including bench timing tests, sequential recordings from 14 healthy adults, and a simultaneous around-the-ear EEG comparison from one participant. The simultaneous comparison used the 8-channel Cyton, not the 16-channel Daisy configuration. (Knierim et al., 2023, Sensors, §3–5)

The bench test generated voltage changes from computer audio output and simultaneously recorded software event markers. The study used the OpenBCI LSL Python interface, Windows 10, Python 3.6.0, and LabRecorder 1.14.0. There were 32 recordings, each with about 400 stimuli; latency was defined as the time from the event marker to the signal reaching half the peak of the trial-averaged response, and jitter was the standard deviation of latencies across trials.

| OpenBCI test condition | Per-channel sampling rate | Reported lag | Jitter |
| --- | ---: | ---: | ---: |
| Default 16 ms FTDI buffer, conventional timestamp correction | 125 Hz | 337.31 ms | — |
| Same as above | 250 Hz | 328.16 ms | — |
| Default buffer, authors' proposed block timestamp correction | 125 Hz | 529.52 ms | 3.19 ms |
| Same as above | 250 Hz | 527.07 ms | 1.69 ms |
| FTDI buffer adjusted to 1 ms | 125 Hz | 21.92 ms | 4.36 ms |
| Same as above | 250 Hz | 18.12 ms | 2.10 ms |

Source: the same paper, §3.1–3.3, Fig. 7. (Knierim et al., 2023, Sensors)

125 Hz corresponds to the 16-channel configuration; 250 Hz corresponds to the 8-channel Cyton configuration. The "—" in the table means this node did not extract a specific value for that condition, not that jitter was zero. The original study's aggregate values and metric definitions must be read together with Fig. 7.

Block correction improved timestamp stability but did not eliminate the fixed offset; offline correction also does not mean online physical transport latency was shortened. The experiment includes timing effects of the stimulus program, audio output, transmission, and recording software, so the table values cannot be directly interpreted as ADC conversion latency.

The 14-person experiment compared eyes-open/closed, mental-arithmetic load, and auditory P300 responses, with amplifier order randomized; the authors also compared frequency- and time-domain features from one participant's simultaneous recording. Overall results support the use of OpenBCI, after the specified timing treatment, for around-the-ear EEG research, but not all tasks or subjects were equivalent to the Smarting Mobi. This round did not recompute physiological-response statistics item by item. (Knierim et al., 2023, Sensors, §4–6)

### 3. Simultaneous Scalp EEG and Multi-Class ERP Comparison (2026)

D’Amico and de Sa compared simultaneous recordings from Cyton and a Brain Products BrainAmp in five healthy volunteers. Both amplifiers shared the same set of electrode signals, recorded with gel Ag/AgCl electrodes; Cyton was 8-channel at 250 Hz and BrainAmp at 1000 Hz. Cyton used OpenBCI GUI Beta 6.0.0 with the FTDI buffer set to 1 ms, and the recording stream was saved through Lab Streaming Layer (LSL) with LabRecorder 1.16.4. (D’Amico & de Sa, 2026, Sensors, §2)

| Item | Study result or condition |
| --- | --- |
| Tasks | visual oddball (P3b), flanker (error-related negativity, ERN), word association (N400) |
| Post-processing | BrainAmp downsampled to 250 Hz; both signals interpolated, non-causal FIR filtered, and aligned by cross-correlation |
| Waveform similarity at ERP component locations | Pearson $r^2$ of 97%–100% |
| Mean absolute error (MAE) | about 1 µV |
| Mean arctangent absolute percentage error (MAAPE) | about 20% |
| ERP component windows | no significant difference in mean amplitude, but significant difference in standard deviation |

Source: the paper abstract, §2.3–2.4. (D’Amico & de Sa, 2026, Sensors)

The Cyton analog input in the study failed to accurately record the photosensor signal, so cross-correlation was used for alignment. The two recordings had a mean offset of 31 ms (standard deviation 21 ms), which the authors attributed possibly to the recording software. This offset is not Cyton's intrinsic latency measured independently by component. One participant was excluded from the P300 analysis due to many rejected trials, but their data were used for other ERP analyses. (D’Amico & de Sa, 2026, Sensors, §2.1, §2.4.2, §4.1)

The result supports ERP-recording similarity under specific processing conditions, but does not prove the two devices' signals are completely identical, nor does it equal online BCI classification accuracy, full-band equivalence, or clinical diagnostic equivalence. The sample was small, and offline alignment and filtering were important conditions for the result.

### 4. Ganglion Evidence Gap

This round verified Ganglion's official hardware and communication specifications but did not obtain specialized original research evidence sufficient to quantify timing error, effective resolution, noise, and human BCI performance between this model and an independent reference device. Therefore Cyton or Cyton + Daisy validation data are not cited as Ganglion performance. This is a limitation of this round's search and verification scope and does not mean such research does not exist.

## Application and Translation Status

The application evidence obtained in this node supports OpenBCI's use in EEG spectral research, cognitive-load analysis, visual P300 spelling prototypes, and around-the-ear and scalp ERP experiments. (Frey, 2016, PhyCS; Knierim et al., 2023, Sensors; D’Amico & de Sa, 2026, Sensors)

This evidence mainly concerns recording quality and experimental feasibility and cannot be used to claim that the acquisition board itself has achieved clinical assistive communication, neural-function restoration, or long-term autonomous control.

**Commercial status:** as of 2026-12-07, the official shop catalog queried this round still lists Cyton, Cyton + Daisy, and Ganglion products. This record supports their identity as commercial products and does not mean every model was in stock or immediately deliverable that day. (OpenBCI, verified 2026, Shop Boards)

**Regulatory boundary:** the manufacturer's liability policy explicitly states its evaluation boards and kits are not intended for medical, clinical, or diagnostic use. (OpenBCI, verified 2026, Liability Policy) This round did not independently verify specific product records in FDA, EU, or other regional regulatory databases, so no judgment is made about global regulatory approval status. A manufacturer's statement also cannot replace institutional ethics review or human electrical-safety evaluation.

## Safety, Reliability, and Applicability Limitations

| Aspect | Evidence-based condition and usage limitation |
| --- | --- |
| Power supply and human connection | official board materials require battery power. Different pages and product revisions may use different voltage ranges; the specific physical label and original manufacturer's applicability instructions should govern. (OpenBCI, verified 2026, Cyton Specs; OpenBCI, verified 2026, Ganglion Specs; OpenBCI, verified 2026, Ganglion Product) |
| Conflicting power specifications | Ganglion Specs lists 3.3–12 V while the product page lists 3.3–6 V; this round did not confirm the applicable hardware revision and does not treat the wider range as a basis for safe use. (OpenBCI, verified 2026, Ganglion Specs; OpenBCI, verified 2026, Ganglion Product) |
| Transmission and sampling | Daisy wireless output is alternated and averaged, and Ganglion uses compression. Acquisition bandwidth and digital resolution must be evaluated by the actual transmission method. (OpenBCI, verified 2026, Cyton Data Format; OpenBCI, verified 2026, Ganglion Data Format) |
| Time synchronization | default buffering and timestamp processing can cause large offsets or jitter; software correction and physical latency are different metrics. (Knierim et al., 2023, Sensors) |
| Trigger recording | one experiment reported that Cyton's analog input failed to accurately record that study's photosensor signal. The relationship between external triggers and acquisition events must be independently verified. (D’Amico & de Sa, 2026, Sensors) |
| Signal quality and generalization | signal similarity in specified tasks cannot replace measurement validation for other electrodes, active scenarios, frequency bands, and subjects. (D’Amico & de Sa, 2026, Sensors; Knierim et al., 2023, Sensors) |

With human connection, bench-test external-signal wiring schemes must not be copied directly as human-use schemes. When external power, triggers, connections to other devices, or self-modification are involved, electrical-safety and isolation assessment must be performed for the specific integrated system. Battery power alone does not prove the whole system meets medical-grade safety requirements.

If acquired signals are used to control actuators, erroneous outputs, communication interruption, and stop-and-recovery mechanisms must be verified separately. Local storage of neural data also does not automatically guarantee privacy; it should be assessed together with actual file permissions, external network output, and data-management practices.

This round did not verify unified long-term adverse-event monitoring, network-security audits, human electrical-safety certification, continuous packet-loss rates, or long-term calibration stability across models. This section describes evidence gaps and engineering-assessment requirements, not observed adverse events.

## Version Evolution and Reproduction Materials

### Verified Historical and Software Records

| Time or version | Content | Boundary |
| --- | --- | --- |
| 2016 | early OpenBCI board used in a comparison for P300 and cognitive-load research | specific board revision not verified. (Frey, 2016, PhyCS) |
| GUI v5 | official documentation records the start of using the BrainFlow Java library for device communication | full release date and version-change list not independently verified. (OpenBCI, verified 2026, GUI) |
| 2023 | Cyton and Cyton + Daisy around-the-ear EEG and timing tests published | results depend on the recording interface and buffer settings used. (Knierim et al., 2023, Sensors) |
| 2026 | 8-channel Cyton versus BrainAmp simultaneous ERP comparison; used GUI Beta 6.0.0 | the tested version in the paper is not the current latest official version. (D’Amico & de Sa, 2026, Sensors) |

### Reproduction Entry Points

- [Cyton Specs](https://docs.openbci.com/Cyton/CytonSpecs/): circuit composition and V3 design-file navigation.
- [Ganglion Specs](https://docs.openbci.com/Ganglion/GanglionSpecs/): device and PCB design-file navigation.
- [Cyton Data Format](https://docs.openbci.com/Cyton/CytonDataFormat/) and [Ganglion Data Format](https://docs.openbci.com/Ganglion/GanglionDataFormat/): data encoding and transmission protocols.
- [Cyton SDK](https://docs.openbci.com/Cyton/CytonSDK/): channel and acquisition configuration commands.
- [OpenBCI GUI](https://docs.openbci.com/Software/OpenBCISoftware/GUIDocs/): software installation, data recording, and output instructions.
- [2023 comparison study](https://doi.org/10.3390/s23094559): original timing tests, around-the-ear EEG methods, and the authors' timestamp-correction resource entry.
- [2026 comparison study](https://doi.org/10.3390/s26041153): simultaneous recording, ERP processing, and limitations.

For reproduction, it is recommended to save the board model and revision, firmware and driver versions, GUI or BrainFlow version, receiver and buffer settings, electrode layout, reference and gain, actual sampling rate, recording and transmission modes, missing-data handling, event-synchronization scheme, and preprocessing parameters. Timing-sensitive tasks should measure fixed offset, jitter, and physical-event alignment error separately rather than recording only the nominal sampling rate.

This round did not download hardware design projects or raw experimental data, run firmware, or independently reproduce experiments. Public design-file entry points do not mean all circuitry of actual production batches was reviewed.

## References

Verification date: 2026-12-07. The verification year of official documents indicates the access year, not the first publication year. Manufacturer materials support product structure and public interfaces; papers support specific experimental results; they do not substitute for one another.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (OpenBCI, verified 2026, Hardware & Software) | OpenBCI. Hardware & Software | official FAQ, dynamic page | [official documentation](https://docs.openbci.com/FAQ/HardFAQ/) | developer technical note | channels, wireless sampling rates, external-device compatibility of the three boards; not independent measurement |
| (OpenBCI, verified 2026, Cyton Specs) | OpenBCI. Cyton Specs | official hardware documentation, includes V3 design notes | [official documentation](https://docs.openbci.com/Cyton/CytonSpecs/) | developer hardware specifications | Cyton Board, USB Dongle, Daisy Module; all hardware revisions not confirmed consistent |
| (OpenBCI, verified 2026, Ganglion Specs) | OpenBCI. Ganglion Specs | official hardware documentation, dynamic page | [official documentation](https://docs.openbci.com/Ganglion/GanglionSpecs/) | developer hardware specifications | analog front end, communication, acceleration, and storage; power range differs from the product page |
| (OpenBCI, verified 2026, Ganglion Product) | OpenBCI. Ganglion Board (4-channels) | official product page, dynamic page | [product page](https://shop.openbci.com/products/ganglion-board) | manufacturer product description | power, low-frequency filtering, and storage notes; hardware revision referred to not confirmed |
| (OpenBCI, verified 2026, Cyton Data Format) | OpenBCI. Cyton Data Format | official communication specification, dynamic page | [official documentation](https://docs.openbci.com/Cyton/CytonDataFormat/) | developer technical documentation | Scale Factor, 16 Channel Data with Cyton+Daisy; wireless output versus on-board acquisition |
| (OpenBCI, verified 2026, Ganglion Data Format) | OpenBCI. Ganglion Data Format | official communication specification, dynamic page | [official documentation](https://docs.openbci.com/Ganglion/GanglionDataFormat/) | developer technical documentation | Binary Format, Sample Transmission, Packet ID Cheat Sheet; compression and packet format, boundary numbering to be checked |
| (OpenBCI, verified 2026, Cyton SDK) | OpenBCI. Cyton Board SDK | official interface documentation, dynamic page | [official documentation](https://docs.openbci.com/Cyton/CytonSDK/) | developer technical documentation | Channel Setting Commands; channel, input, gain, and reference settings |
| (OpenBCI, verified 2026, GUI) | OpenBCI. The OpenBCI GUI | official software documentation, dynamic page | [official documentation](https://docs.openbci.com/Software/OpenBCISoftware/GUIDocs/) | developer technical documentation | BrainFlow Java Library, Access Recorded Data; communication and recording from GUI v5 onward, latest release not verified |
| (OpenBCI, verified 2026, Liability Policy) | OpenBCI. Liability Policy | official liability policy, dynamic page | [official policy](https://docs.openbci.com/FAQ/Liability/) | manufacturer formal policy | non-medical-diagnostic positioning; not a regulator's approval conclusion |
| (OpenBCI, verified 2026, Shop Boards) | OpenBCI. OpenBCI Products – Boards | official product catalog, dynamic page | [catalog](https://shop.openbci.com/collections/openbci-products/boards) | manufacturer commercial catalog | product records of the three classic configurations; no guarantee of stock or delivery |
| (Frey, 2016, PhyCS) | Frey J. Comparison of an Open-hardware [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] Amplifier with Medical Grade Device in Brain-computer Interface Applications | Proceedings of the 3rd International Conference on Physiological Computing Systems, pp. 105–114, 2016 | [DOI](https://doi.org/10.5220/0005954501050114); [publication record](https://www.scitepress.org/PublishedPapers/2016/59545/); [author preprint abstract](https://arxiv.org/abs/1606.02438) | original conference study; publication information and abstract verified | early OpenBCI comparison and P300, cognitive-load tasks; full text not comprehensively verified, no precise performance values added |
| (Knierim et al., 2023, Sensors) | Knierim MT, Bleichner MG, Reali P. A Systematic Comparison of High-End and Low-Cost EEG Amplifiers for Concealed, Around-the-Ear EEG Recordings | Sensors, 23(9), 4559, 2023-05-08 | [DOI](https://doi.org/10.3390/s23094559); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10181552/) | original bench and human comparison study; abstract and method/result sections verified | §3–5, Fig. 7; timing configurations and errors, around-the-ear EEG; not a performance guarantee for all devices and tasks |
| (D’Amico & de Sa, 2026, Sensors) | D’Amico A, de Sa VR. Comparing Simultaneous Scalp EEG Recordings from the OpenBCI Cyton and Brain Products BrainAmp | Sensors, 26(4), 1153, 2026-02-11 | [DOI](https://doi.org/10.3390/s26041153); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12944456/) | original human simultaneous comparison study; abstract and method/limitation sections verified | §2, §4.1; multi-class ERP signal similarity, synchronization failure, and post-processing limitations; small sample, not a clinical equivalence validation |
