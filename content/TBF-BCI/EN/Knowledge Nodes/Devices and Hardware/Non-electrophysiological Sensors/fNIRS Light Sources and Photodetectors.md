---
publish: true
aliases:
  - fNIRS light sources and photodetectors
title: fNIRS Light Sources and Photodetectors
description: Light-emitting and photoelectric detection devices for functional near-infrared spectroscopy, covering structure, measurement principles, performance metrics, interfaces, and safety limits.
created: 2026-12-19T06:26:15.320Z
---

# fNIRS Light Sources and Photodetectors

> **One-sentence introduction:** The light sources and photodetectors of functional near-infrared spectroscopy (functional near-infrared spectroscopy, fNIRS) are respectively responsible for providing measurement light to tissue and receiving the optical signal returning after propagation through tissue; they are the core hardware of optical hemodynamic measurement (Althobaiti & Al-Naib, 2020, Appl. Sci.).

## Quick Understanding

The emitter and receiver on the scalp together form an optical measurement channel. Near-infrared light is absorbed and scattered as it passes through scalp, skull, and brain tissue; continuous-wave devices record changes over time in returned light intensity at different wavelengths, and downstream computation estimates concentration changes of oxygenated hemoglobin (HbO) and deoxygenated hemoglobin (HbR). Detectors do not directly record neuronal firing, and light intensity alone cannot determine whether a change originates from brain tissue or scalp (SfNIRS, consulted 2026, CW Systems; Naseer & Hong, 2015, Front. Hum. Neurosci.).

## Device Definition and Function

This article discusses categories of light-emitting and detection devices used for non-invasive brain-function measurement through the scalp, focusing on continuous wave (continuous wave, CW) while also addressing special requirements of frequency-domain and time-domain devices, without specifying commercial models.

| Object | Function and boundary |
| --- | --- |
| Light source | Produces measurement light with specified spectral and temporal characteristics. |
| Photodetector | Converts received light into a measurable electrical signal or photon-counting events. |
| Optode | The emitting or receiving end forming an optical interface with tissue; may contain optical fiber, lens, packaging, or directly mounted optoelectronic devices. |
| Channel | Formed by an identifiable emitter–receiver pair; multiple wavelengths may correspond to the same spatial pair. |

These distinctions follow optical-instrument structure and channel definitions (Althobaiti & Al-Naib, 2020, Appl. Sci.; Zhao et al., 2020, Biomed. Opt. Express). Source drive, analog front end, digital acquisition, and decoding software are other modules working with the devices of this node, not inherent functions of a single optoelectronic device.

## Physical Structures and Operating Principles

### Light Sources

Common semiconductor light sources include light-emitting diodes (light-emitting diode, LED) and laser diodes (laser diode, LD). The former usually have a broader spectrum suitable for direct integration into wearable optodes; the latter usually have a narrower spectrum suitable for designs with high requirements for wavelength precision and fiber coupling. Output power and wavelength of both types may vary with temperature (SfNIRS, consulted 2026, CW Systems).

Wavelength selection must consider differences in the absorption spectra of HbO and HbR. For conventional CW measurement estimating concentration changes of both hemoglobin species simultaneously, at least two wavelengths with sufficiently different absorption characteristics are required. The finite spectral width of an LED means the nominal peak wavelength cannot represent the actual spectrum in all cases (SfNIRS, consulted 2026, CW Systems).

### Photodetectors

| Type | Detection mechanism and engineering characteristics |
| --- | --- |
| PIN photodiode | Incident light generates carriers and a photocurrent; no avalanche internal multiplication, weak-light performance affected by readout-circuit noise. |
| Avalanche photodiode (avalanche photodiode, APD) | Internal gain obtained through carrier multiplication under a high electric field; bias, temperature, and multiplication noise must be considered. |
| Silicon photomultiplier (silicon photomultiplier, SiPM) | Uses multiple avalanche microcells for high-gain detection; saturation under strong light must be noted. |
| Photomultiplier tube (photomultiplier tube, PMT) | Photocathode generates photoelectrons amplified through dynode stages; suitable for weak-light detection, but high-voltage supply and volume add integration constraints. |

Source: SfNIRS (consulted 2026, CW Systems, Section 5); Althobaiti & Al-Naib (2020, Appl. Sci., Section 2).

### Optical Measurement and Electrical Readout

Downstream readout of a CW system can use charge integration and analog-to-digital conversion (ADC); for example, Zhao et al.'s module connects a photodiode to a DDC114 integrating a charge amplifier and ADC. Changes caused by light propagation in tissue must be distinguished from instrument factors such as circuit gain and integration time (Zhao et al., 2020, Biomed. Opt. Express).

Different measurement approaches impose different requirements on emitter and detector devices:

| Measurement approach | Emitter and detector measurement requirements |
| --- | --- |
| Continuous wave (CW) | Measure returned light intensity; source encoding may be used to distinguish wavelengths and channels. |
| Frequency domain (frequency domain, FD) | Use intensity-modulated light and measure amplitude attenuation and phase change of the returned signal, requiring corresponding modulation and phase-measurement capability. |
| Time domain (time domain, TD) | Emit short optical pulses and measure the temporal distribution of returned light, requiring fast detection and time-resolution capability. |

Source: Althobaiti & Al-Naib (2020, Appl. Sci., Sections 2–5).

CW channel light intensity is converted to hemoglobin concentration changes via the modified Beer–Lambert law (modified Beer–Lambert law, MBLL) and path-length-related assumptions; conventional single-distance CW intensity measurement does not independently determine absolute absorption and scattering coefficients (Althobaiti & Al-Naib, 2020, Appl. Sci.; SfNIRS, consulted 2026, CW Systems).

## Key Technical Specifications and Performance

### Metrics and Their Meaning

| Metric | Common unit | Explanation and verification conditions |
| --- | --- | --- |
| Peak wavelength, spectral width | nm | Determine spectral selection and applicability of hemoglobin absorption coefficients; state temperature and drive conditions. |
| Optical output power | mW | Distinguish device emitted power from power actually incident on tissue, and state operating duty cycle. |
| Detection sensitivity | noise-equivalent power (NEP), W or W/√Hz | Respectively equivalent noise power under specified measurement conditions or bandwidth-normalized metric; comparisons require unified definition, wavelength, and bandwidth or integration time. |
| Dynamic range (dynamic range) | dB or ratio | Characterizes measurable signal range; state noise floor, saturation ceiling, and calculation convention. |
| Internal gain | dimensionless | Distinguish internal multiplication of the optoelectronic device from downstream circuit gain. |
| Detection area | mm² | Affects light-collection ability and optode spatial layout. |
| Effective channel sampling rate | Hz | A readout-system metric, affected by channel encoding and integration time, not equivalent to device response speed. |

Source: SfNIRS (consulted 2026, CW Systems, Sections 4–6); Zhao et al. (2020, Biomed. Opt. Express, Sections 2.1.3, 3.1). NEP and dynamic range under different conditions cannot be compared directly.

### Verifiable Parameters in One Research Implementation

The following are all from the fiberless high-density diffuse optical tomography (high-density diffuse optical tomography, HD-DOT) research prototype published by Zhao et al. in 2020 and do not represent specifications of all fNIRS devices.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| LED wavelengths | 740, 855 nm | OSA-Opto OIS-170-740-XT, OIS-170-IT855-XT | Selection parameters reported in paper | (Zhao et al., 2020, Biomed. Opt. Express), 2.1.1 |
| ADC resolution | 20 bit | DDC114 charge digitizer | Device specification reported in paper, not measured effective bits | Ibid., 2.1.1 |
| Time per measurement | 6.8 ms | dual-integration readout, integration windows 0.5 and 6.3 ms | Design configuration | Ibid., 2.1.3 |
| Noise-equivalent power | median 318 fW; range 268–409 fW | dark measurements from 9 subjects, 3 paradigms, 48 detectors | System measurement under in-vivo measurement conditions | Ibid., 3.1 |
| Long-integration dynamic range | 94.2 dB | maximum measurable optical power 16.3 nW at selected gain | System measurement | Ibid., 3.1 |
| Dual-integration effective dynamic range | 142.6 dB | counting the effective measurement upper limit extended by dual integration | System effective metric based on measurement and readout strategy | Ibid., 3.1 |

Here fW refers to the power quantity under the integration conditions used in the study, not fW/√Hz. Effective dynamic range is also not the nominal dynamic range of an independent photodiode.

## Interfaces and Conditions of Use

- **Optical and tissue interface:** Source and receiver may connect to the host via optical fiber or be integrated directly into a head-mounted module. Hair occlusion, optode displacement, and contact changes all reduce measurement quality. Record optode layout and source–detector separation (SfNIRS, consulted 2026, CW Systems; Zhao et al., 2020, Biomed. Opt. Express).
- **Electrical interface:** The emitter needs drive and control matched to its light source; the receiver needs bias and readout circuitry matched to the detector type. Specific supply voltage, pins, and maximum ratings should be checked against the selected model's datasheet; there is no unified interface specification applicable to all devices (SfNIRS, consulted 2026, CW Systems).
- **Channel identification:** Multi-source systems can use time- or frequency-division multiplexing (time/frequency multiplexing) to distinguish light sources and wavelengths. A time-division scheme may include an all-lights-off measurement to estimate background light; a frequency-division scheme uses corresponding demodulation to distinguish signals. CW frequency-division encoding is not equivalent to FD-NIRS tissue phase measurement (SfNIRS, consulted 2026, CW Systems; Althobaiti & Al-Naib, 2020, Appl. Sci.).
- **Data interface:** Preserve raw light-intensity time series separated by channel and wavelength and necessary instrument configuration to allow quality checks and recalculation of hemoglobin changes (SfNIRS, consulted 2026, CW Systems).

## Relationship to Brain–Computer Interfaces

In optical brain–computer interfaces (brain–computer interface, BCI), these two device classes serve as the signal-acquisition front end. Existing studies use tasks such as motor imagery and mental arithmetic to produce distinguishable hemodynamic responses, extract features from light-intensity or hemoglobin-concentration changes, and have a classifier output control or communication results (Naseer & Hong, 2015, Front. Hum. Neurosci.).

Device sensitivity and measurement stability affect the quality of usable signals but cannot alone determine task-classification accuracy. The temporal characteristics of the hemodynamic response, systemic physiological interference, and task design still limit BCI performance; increasing instrument sampling rate does not eliminate physiological response delay (Naseer & Hong, 2015, Front. Hum. Neurosci.).

## Performance Validation and Research Evidence

### In-Vivo Validation of Modular Optoelectronic Acquisition

Zhao et al. (2020) used 12 modules to build a research device with 24 emitting positions and 48 receiving positions. The study used short and long integration readout to accommodate different returned light intensities and evaluated measurement quality in human movement-related experiments.

Of 9 subjects, 2 were excluded because the proportion of valid channels in the 0–35 mm source–detector distance range was below 70%; the remaining 7 had a median valid-channel proportion of 94.5% in that range. This result uses the original study's data-quality criteria and is not device yield or BCI classification accuracy (Zhao et al., 2020, Biomed. Opt. Express, Section 3.1).

This study was conducted by the device-development team and supports the integration feasibility of a specific light-source, detector, and readout scheme. Its results cannot replace independent device verification nor be generalized to long-term wear safety or other populations.

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and applicable boundary |
| --- | --- |
| Light exposure and skin heating | Both optical absorption and conductive heat from the semiconductor junction of skin-mounted LEDs must be included in assessment. Existing experiments support conductive heat as a potentially important heat source, but temperature rise or power from one experiment cannot be taken as a universal safety threshold (Bozkurt & Onaral, 2004, Biomed. Eng. Online). |
| Eye exposure | Near-infrared light may be invisible, and lasers especially require protection against accidental eye exposure; operate according to device instructions and applicable optical-safety regulations (SfNIRS, consulted 2026, CW Systems). |
| Optode contact pressure | Skin-attached fixation must balance optical contact and comfort; prolonged use and fragile skin require special assessment (SfNIRS, consulted 2026, CW Systems). |
| Weak light and saturation | Longer source–detector distance usually weakens received light, while short distance or strong ambient light may cause saturation; check against actual readout conditions (Zhao et al., 2020, Biomed. Opt. Express; SfNIRS, consulted 2026, CW Systems). |
| Physiological and motion interference | Optical-coupling changes, scalp blood flow, and other systemic physiological changes can interfere with interpretation of brain-source signals; short-distance channels can help estimate superficial components but do not guarantee complete removal of interference (Naseer & Hong, 2015, Front. Hum. Neurosci.). |

### Scope of Safety Standards

IEC 80601-2-71:2025 is a particular standard for the basic safety and essential performance of functional near-infrared spectroscopy medical electrical equipment within its defined scope, replacing the 2015 first edition. The official public scope explicitly excludes FD and TD functional near-infrared devices, tissue oximeters, and several non-brain-tissue measurement uses (IEC, 2025, IEC 80601-2-71).

This node verifies standard identity and applicable objects only from the official public scope; the paid full standard text was not obtained, so specific exposure limits, temperature-rise pass criteria, or conformity test procedures are not listed. Whether any specific hardware meets safety requirements must be judged from its actual configuration and test data.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Althobaiti & Al-Naib, 2020, Appl. Sci.) | Murad Althobaiti, Ibraheem Al-Naib. Recent Developments in Instrumentation of Functional Near-Infrared Spectroscopy Systems | Applied Sciences, 10(18), 6522 | [DOI](https://doi.org/10.3390/app10186522) | Instrumentation review; webpage text verified | Sections 2–5; device categories and CW, FD, TD measurement principles, not proof of current commercial model specifications. |
| (SfNIRS, consulted 2026, CW Systems) | Society for Functional Near Infrared Spectroscopy. Continuous-Wave fNIRS Systems | Introduction to fNIRS, online course; webpage does not clearly state publication year, consulted 2026 | [society course](https://fnirs.org/courses/introduction-to-fnirs/lessons/continuous-wave-fnirs-systems/) | Professional-society teaching material; webpage text verified | Sections 3–8; sources, detectors, encoding, interfaces, and safety; category descriptions do not replace model datasheets. |
| (Zhao et al., 2020, Biomed. Opt. Express) | Hubin Zhao et al. A wide field-of-view, modular, high-density diffuse optical tomography system for minimally constrained three-dimensional functional neuroimaging | Biomedical Optics Express, 2020 | [PMC7449732](https://pmc.ncbi.nlm.nih.gov/articles/PMC7449732/) | Original hardware-development study; relevant full-text sections verified | Sections 2.1, 3.1 and discussion; measurement performance of a specific prototype and sample, not independent verification. |
| (Naseer & Hong, 2015, Front. Hum. Neurosci.) | Noman Naseer, Keum-Shik Hong. fNIRS-based brain-computer interfaces: a review | Frontiers in Human Neuroscience, 9, 3 | [DOI](https://doi.org/10.3389/fnhum.2015.00003) | BCI review; webpage text verified | Measurement principles, tasks, interference, and feature extraction; not representative of current clinical efficacy. |
| (Bozkurt & Onaral, 2004, Biomed. Eng. Online) | Alper Bozkurt, Banu Onaral. Safety assessment of near infrared light emitting diodes for diffuse optical measurements | BioMedical Engineering OnLine, 3, 9 | [DOI](https://doi.org/10.1186/1475-925X-3-9) | Original thermal-effect experiment; webpage text verified | Skin optical absorption and device conductive heat; historical experiment cannot replace current safety standards. |
| (IEC, 2025, IEC 80601-2-71) | International Electrotechnical Commission. Medical electrical equipment – Part 2-71: Particular requirements for the basic safety and essential performance of functional near-infrared spectroscopy (NIRS) equipment | IEC 80601-2-71:2025, 2nd edition | [IEC official page](https://webstore.iec.ch/en/publication/68369) | Formal standard; only public scope and version information verified | Scope of application and exclusions; full clauses not verified. |
