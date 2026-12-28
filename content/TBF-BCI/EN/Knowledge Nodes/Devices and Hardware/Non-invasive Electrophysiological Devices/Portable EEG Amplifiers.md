---
publish: true
aliases:
  - Portable EEG amplifier
  - Mobile EEG amplifier
title: Portable EEG Amplifiers
description: Bioelectric analog front-end, digital conversion, power and communication, timing synchronization, and performance and safety evaluation for mobile EEG acquisition.
created: 2026-12-19T06:26:15.311Z
---

# Portable EEG Amplifiers

> **One-sentence introduction:** A portable EEG amplifier (portable EEG amplifier) is lightweight acquisition hardware that performs low-noise conditioning, digitization, and output of scalp electroencephalography (electroencephalography, EEG) potential differences, and can be used with head-mounted electrodes for mobile brain–computer interface research (Xu et al., 2017, IEEE Rev. Biomed. Eng.; Niso et al., 2023, NeuroImage).

## Quick Understanding

EEG electrodes provide scalp potential signals, while the amplifier acquires weak bioelectric changes in the presence of electrode offset, environmental interference, and body movement. Portable designs usually integrate the analog front end, analog-to-digital conversion, power supply, and data transmission into a small device. Wireless transmission is only an optional data interface; it does not mean there are no wires between electrodes and amplifier, nor does it guarantee signal quality during movement (Niso et al., 2023, NeuroImage).

## Device Definition and Function

This article discusses portable acquisition electronics for non-invasive scalp EEG, without specifying commercial models and without covering a complete decoder or clinical diagnostic system.

| Object | Responsibility and boundary |
| --- | --- |
| EEG electrodes | Establish the potential-sensing interface between skin and electronics. |
| Active electrode | Integrates buffering or amplification circuitry near the electrode; can form the acquisition chain together with the main amplifier. |
| Portable EEG amplifier | Implements differential readout, signal conditioning, digitization, and the corresponding data interface. |
| EEG cap and fixation devices | Determine electrode position, contact, and mechanical stability. |
| Wireless receiver and computer | Receive digital data for recording, processing, or decoding. |

Source: (Xu et al., 2017, IEEE Rev. Biomed. Eng.; Niso et al., 2023, NeuroImage).

There is no uniform quality or size boundary for portability. A device may use a separate belt-worn module, head-mounted integrated electronics, or other mobile configurations. Research-grade, consumer-grade, and medical uses are not performance levels determined by weight or channel count alone.

## Physical Structures and Operating Principles

### Differential Analog Front End

An EEG channel measures the difference between two potentials. For an ideal linear differential amplifier:

$$
V_o=A_d(V_+-V_-)+A_c V_{\mathrm{cm}},\quad V_{\mathrm{cm}}=(V_++V_-)/2
$$

where $V_+$ and $V_-$ are input voltages, $A_d$ is the differential gain, and $A_c$ is the common-mode gain. The common-mode rejection ratio (common-mode rejection ratio, CMRR) can be expressed as:

$$
\mathrm{CMRR}=20\log_{10}|A_d/A_c|
$$

in dB. This definition applies at a specified frequency and under linear conditions; real electrode impedance imbalance, cable coupling, and body common-mode voltage affect the rejection capability of the whole acquisition chain. A high nominal CMRR does not guarantee the absence of power-line interference in actual recordings (Xu et al., 2017, IEEE Rev. Biomed. Eng.).

### Electrode Interface and Input Dynamic Range

High input impedance reduces the loading effect of the electrode interface. Electrode half-cell potentials, skin-interface changes, etc. can produce offsets far larger than the target EEG changes, so sufficient input range and offset tolerance are required. Saturation may occur when front-end gain is too large or the offset exceeds the range; subsequent digital filtering cannot recover an already clipped waveform.

Active electrodes can provide low-output-impedance buffering near the scalp, mitigating some wire-borne interference; whether they provide voltage gain depends on the specific circuit. Passive electrodes can also be used with a suitable high-input-impedance amplifier (Xu et al., 2017, IEEE Rev. Biomed. Eng.).

### Analog Conditioning and Digital Acquisition

| Module | Function |
| --- | --- |
| Input protection and bias network | Maintain front-end operating conditions and provide corresponding protection; implementation varies by model. |
| Instrumentation amplifier or integrated bioelectric front end | Read differential signals and control noise, gain, and offset. |
| Filtering and anti-aliasing structure | Limit interference entering the target digital band; may include analog and oversampled digital filtering. |
| Analog-to-digital converter (ADC) | Convert conditioned signals into discrete digital samples. |
| Clock and event interface | Define sampling timing and the time relationship to external task events. |
| Controller, storage, and communication modules | Manage configuration, data packaging, recording, and transmission. |
| Battery and power management | Provide power for mobile operation, controlling supply noise and runtime. |

Source: (Xu et al., 2017, IEEE Rev. Biomed. Eng.; Brain Products, consulted 2026, LiveAmp).

For an ideal uniform-quantization $N$-bit converter with an input equivalent full-scale span of $V_{\mathrm{span}}$, the nominal quantization step is $V_{\mathrm{span}}/2^N$. This is not the actual input noise or effective resolution; analog noise, nonlinearity, and digital filtering all affect usable precision. Sampling rate also cannot replace an effective passband specification.

### Reference and Common-Mode Control

The reference electrode determines the potential difference in referenced recordings, and the bias or common-mode control electrode establishes corresponding circuit operating conditions; specific naming and connection methods vary by device. Neither should be assumed equivalent to protective ground. Offline re-referencing can change channel combinations but cannot recover information lost to front-end overload or reference-electrode failure (Xu et al., 2017, IEEE Rev. Biomed. Eng.).

## Key Technical Specifications and Performance

### Main Metrics

| Parameter | Unit | Verification conditions and meaning |
| --- | --- | --- |
| Input-equivalent noise | µV RMS, µVpp, or V/√Hz | State frequency band, shorted or analog load, gain, and statistical method. |
| Input impedance | Ω | Distinguish differential, to common-mode reference, and test frequency. |
| Input range | mV, V | Include electrode offset tolerance; not to be confused with the minimum measurable change. |
| CMRR | dB | State frequency and source-impedance balance conditions. |
| Channel count | count | Distinguish referenced, bipolar, and auxiliary signals. |
| ADC bits and effective resolution | bit, V/LSB | Nominal bits do not guarantee the same effective number of bits. |
| Sampling rate, effective passband | Hz | Verify filter response, phase, and acquisition mode together. |
| Data loss and latency | %, ms | Record wireless environment, buffering, and retransmission conditions. |
| Clock drift, event jitter | ppm, ms | Evaluate together with external events and true sampling times. |
| Mass and runtime | g, h | Specify electrodes, accessories, communication mode, and battery conditions. |

Source: (Xu et al., 2017, IEEE Rev. Biomed. Eng.; Niso et al., 2023, NeuroImage; Brain Products, consulted 2026, LiveAmp).

### Representative Commercial Configuration: LiveAmp 32

The following comes from the official specification page of the Brain Products LiveAmp series, limited to its 32-channel configuration and series-common parameters explicitly applicable on the page. The specific hardware revision was not publicly verified.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Input range | ±341.6 mV | LiveAmp series | Nominal | (Brain Products, consulted 2026, LiveAmp) |
| Input noise | less than 2 µVpp | 250 Hz sampling, 0.01–65 Hz, internal battery, shorted inputs | Manufacturer specification | Ibid. |
| Input impedance | greater than 200 MΩ | DC, EEG/ExG input to GND | Nominal | Ibid. |
| Differential input impedance | greater than 400 MΩ | DC | Nominal | Ibid. |
| Common-mode rejection | greater than 80 dB | 50/60 Hz | Nominal | Ibid. |
| ADC | 24 bit | Series specification | Nominal | Ibid. |
| Nominal quantization step | about 40.7 nV/bit | 683.2 mV full-scale span | Manufacturer-calculated value | Ibid. |
| Sampling rate | 250, 500, 1000 Hz | 1000 Hz wireless mode constrained by total channels and ambient bandwidth | Nominal configuration | Ibid. |
| Low-pass cutoff frequency | 65, 131, 262 Hz | Corresponding to the three sampling rates above, third-order sinc, −3 dB | Nominal | Ibid. |
| Hardware high-pass | none | DC-coupled | Design description | Ibid. |
| Storage | wireless PC recording and/or microSD card | Depends on mode | Manufacturer function | Ibid. |

The device webpage explicitly states that wireless bandwidth cannot be guaranteed under all interference conditions. Shorted-input noise does not include noise generated by real electrodes and skin; 24-bit conversion also does not mean every 40.7 nV of actual EEG change can be reliably resolved. The official page states the device is not a medical device and is not for use in MR scan rooms.

### Data Rate and Timing Precision

Without protocol overhead, the nominal load of uncompressed data can be expressed as $R=N_{\mathrm{ch}}f_sb$, where $N_{\mathrm{ch}}$ is the number of channels, $f_s$ is the sampling rate, and $b$ is the number of transmitted bits per sample. The actual wireless load also includes data frames, time markers, auxiliary channels, and retransmission; the ADC bit count is not necessarily the on-wire encoding bit count. This relationship is only for estimating digital data load and cannot determine a device's actual wireless throughput capability (Niso et al., 2023, NeuroImage; Brain Products, consulted 2026, LiveAmp).

## Interfaces and Conditions of Use

- **Electrode interface:** Match electrode type, reference and bias connections, electrical input range, and connectors; active electrodes also require compatible supply and output conditions (Xu et al., 2017, IEEE Rev. Biomed. Eng.).
- **Mechanical interface:** When worn, cable pull and relative module movement should be limited, balancing head-mounted mass and body range of motion (Niso et al., 2023, NeuroImage).
- **Power and communication:** Verify the device's allowed recording, charging, and external-connection states. Wireless recording and active electrodes may change runtime; whether charging while worn is allowed follows the specific manual (Brain Products, consulted 2026, LiveAmp).
- **Event interface:** Markers for visual stimuli, feedback, and external control should be aligned to the true sampling clock. End-to-end timing error should be measured rather than taking wireless reception time directly as sampling time (Niso et al., 2023, NeuroImage).
- **Data interface:** Preserve physical units, gain, sampling rate, referencing method, channel mapping, and missing-data markers. Device-internal filtering should be distinguished from offline processing.

## Relationship to Brain–Computer Interfaces

A portable EEG amplifier belongs to the signal-acquisition front end of a brain–computer interface (brain–computer interface, BCI). It provides digital input for paradigms such as event-related potentials (ERP), movement-related rhythms, and steady-state visual evoked potentials; feature extraction, classification, and feedback are handled by downstream modules.

De Vos et al. (2014) compared a wireless mobile amplifier with a conventional wired laboratory device in a P300 speller task, reporting that in that study's training and test accuracy and information-transfer-rate evaluation, the wireless device performed comparably to the conventional system. This supports the feasibility of mobile BCI for specific tasks and does not mean any portable device or free-movement scenario can achieve the same performance (De Vos et al., 2014, J. Neural Eng.).

## Performance Validation and Research Evidence

### Levels of Electronics and Whole-Device Validation

Front-end validation should distinguish shorted-input noise, common-mode rejection under simulated electrode loads, gain and frequency response to known inputs, and the artifact and usable-channel proportion in human recordings. Wireless timestamps, packet loss, and runtime belong to system-operation evaluation and cannot be replaced by analog front-end specifications (Xu et al., 2017, IEEE Rev. Biomed. Eng.; Niso et al., 2023, NeuroImage).

### Mobile P300 Study

The original study by De Vos et al. (2014) reported a comparison of wireless and conventional amplifiers in a P300 speller. Only the overall result explicitly supported by the abstract is used here; participant numbers, all parameters of the two devices, and itemized statistics were not fully verified, so unverified values are not reported and a non-significant difference is not interpreted as formal equivalence certification.

Niso et al. (2023) reviewed device and application studies of wireless EEG, compiling 48 wireless devices and 110 related studies. Their device range and research scenarios are heterogeneous, supporting a consolidated understanding of mobility, recording conditions, and device functions, but cannot serve as an independent measurement report for a specific product version on sale.

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and boundary |
| --- | --- |
| Electrical safety | The combined safety of body connection, leakage current, and external devices must be verified per specific device; battery power does not automatically mean medical isolation is qualified. |
| Front-end overload | Electrode offset, static electricity, and strong interference can cause saturation, producing unrecoverable data. |
| Motion artifacts | Relative electrode movement, cable pull, and electromyography can reduce recording quality. |
| Wireless interruption | Interference and distance can cause delay or data loss; local storage must be distinguished from real-time data integrity. |
| Battery and heat | Runtime varies with configuration; battery anomalies and worn thermal conditions should be assessed per device instructions. |
| Combined stimulation | Stimulation devices such as FES can introduce artifacts far exceeding EEG amplitude; the safety of simultaneous connection and overload-recovery capability must be verified. |

Source: (Xu et al., 2017, IEEE Rev. Biomed. Eng.; Niso et al., 2023, NeuroImage; Brain Products, consulted 2026, LiveAmp).

IEC 80601-2-26:2019 and its 2024 amendment concern the basic safety and essential performance of electroencephalographs within scope. This node verifies only the public scope and version of the IEC standard and does not provide leakage-current, isolation, or test-pass limits. Nominal specifications of research equipment cannot serve as proof of medical-device conformity (IEC, 2019+AMD1:2024, IEC 80601-2-26).

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Xu et al., 2017, IEEE Rev. Biomed. Eng.) | Jiawei Xu et al. Active Electrodes for Wearable EEG Acquisition: Review and Electronics Design Methodology | IEEE Reviews in Biomedical Engineering 10, 2017 | [DOI](https://doi.org/10.1109/RBME.2017.2656388) | Engineering review; abstract and institutional records verified | Active electrodes, front-end noise, offset, CMRR, input impedance; full text not fully verified. |
| (Niso et al., 2023, NeuroImage) | Guiomar Niso et al. Wireless EEG: A survey of systems and studies | NeuroImage 269, 119774 | [DOI](https://doi.org/10.1016/j.neuroimage.2022.119774) | Survey; publisher search excerpts verified | Wireless devices, mobile applications, and evaluation boundaries; not independent testing of current products. |
| (Brain Products, consulted 2026, LiveAmp) | Brain Products GmbH. LiveAmp series | Official technical specification webpage, consulted 2026-12-08 | [official webpage](https://www.brainproducts.com/solutions/liveamp/) | Manufacturer technical material; specification table verified | Model, noise conditions, sampling, input, storage, and use limitations; not independent measurement. |
| (De Vos et al., 2014, J. Neural Eng.) | Maarten De Vos et al. P300 speller BCI with a mobile EEG system: comparison to a traditional amplifier | Journal of Neural Engineering 11, 036008 | [DOI](https://doi.org/10.1088/1741-2560/11/3/036008) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/24763067/) | Original BCI study; abstract verified | P300 device comparison; trial statistics not fully verified. |
| (IEC, 2019+AMD1:2024, IEC 80601-2-26) | International Electrotechnical Commission. Medical electrical equipment — Part 2-26: Particular requirements for the basic safety and essential performance of electroencephalographs | 2019 edition and 2024 amendment consolidated version | [IEC](https://webstore.iec.ch/en/publication/92074) | Formal standard; public scope | Safety and essential performance of applicable equipment; full standard text not obtained. |
