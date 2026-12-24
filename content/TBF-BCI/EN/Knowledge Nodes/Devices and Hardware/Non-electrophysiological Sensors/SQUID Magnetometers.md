---
publish: true
type: hardware
title: "SQUID Magnetoencephalography Sensors"
description: "Superconducting quantum interference devices for magnetoencephalography measurement and their flux coupling, feedback readout, noise performance, cryogenic interfaces, and brain–computer interface application limits."
aliases:
  - SQUID-based MEG sensor
  - Superconducting quantum interference device
  - 超导量子干涉器件
review_status: needs_review
agent: GPT-6.2
---

# SQUID Magnetoencephalography Sensors

> **One-sentence introduction:** The superconducting quantum interference device (superconducting quantum interference device, SQUID) uses superconducting quantum interference to achieve highly sensitive magnetic-flux measurement, and through magnetic-field coupling and feedback readout forms a magnetoencephalography (magnetoencephalography, MEG) sensor for non-invasively recording the weak magnetic fields produced by neural currents in the brain (Bonavolontà et al., 2025, Sensors).

## Quick Understanding

Electrical activity of neuronal populations in the brain can form extremely weak magnetic fields outside the head. Typical MEG signals can be on the order of about 100 fT, though actual amplitude varies with neural source, task, and measurement location. Conventional SQUID-MEG uses arrays of cryogenic superconducting sensors to receive these fields and reduces interference with magnetic shielding and signal-readout systems (Brookes et al., 2022, Trends Neurosci.).

A SQUID senses magnetic flux first, rather than directly outputting neuronal current or an image of brain-region activity. Only after channel calibration yields magnetic-field or field-gradient time series can brain-state recognition or neural-source localization be performed.

## Device Definition and Function

This node discusses the SQUID sensor class used for magnetoencephalography, focusing on direct-current SQUID (direct-current SQUID, dc-SQUID) and its flux-coupling and feedback-readout structures, covering both low- and high-temperature superconducting implementations. Array design, source-localization algorithms, and clinical workflow of complete MEG systems are outside the main maintenance scope of this node.

| Object | Function and boundary |
| --- | --- |
| SQUID chip | Senses magnetic flux coupled to a superconducting loop and produces a corresponding voltage change. |
| Pickup coil (pickup coil) | Couples the magnetic field of the measurement region; signal may be transferred to the SQUID via a superconducting flux transformer. |
| SQUID magnetometer | Measures the magnetic-field component defined by the pickup structure. |
| SQUID gradiometer | Measures the difference in magnetic field at spatially separated positions, expressible as a field gradient after calibration. |
| SQUID-MEG system | Contains sensors, cryostat, readout and acquisition electronics, head-position recording, and environmental noise reduction. |

Source: (Bonavolontà et al., 2025, Sensors, Sections 2, 4).

Unlike optically pumped magnetometers (optically pumped magnetometer, OPM), the SQUID's core sensing mechanism relies on superconducting loops and Josephson junctions; OPMs use the interaction of atomic magnetic moments with magnetic fields. Both can be used for MEG, but cryogenic requirements, sensor position, and environmental conditions differ (Brookes et al., 2022, Trends Neurosci.).

## Physical Structures and Operating Principles

### Superconducting Loop and Josephson Junction

A typical dc-SQUID consists of a superconducting loop and two Josephson junctions (Josephson junction). The junctions allow supercurrent to pass through weak links, and the superconducting phase relationship along the two paths in the loop is affected by magnetic flux. With an appropriate bias current applied, the device's average output voltage varies periodically with coupled flux (Bonavolontà et al., 2025, Sensors, Section 2, Figs. 1–2).

The fundamental period is the flux quantum (flux quantum):

$$
\Phi_0=\frac{h}{2e}\approx 2.068\times10^{-15}\ \mathrm{Wb}
$$

where $h$ is the Planck constant (J·s), $e$ is the elementary charge (C), and $\Phi_0$ is the flux quantum (Wb). This period does not mean a SQUID can only measure integer multiples of the flux quantum; with appropriate bias and low-noise readout, changes far smaller than one flux quantum can be resolved.

### Magnetic-Field Coupling and Flux Transformer

A common flux transformer (flux transformer) connects the pickup coil and input coil into a superconducting loop, with the input coil inductively coupled to the SQUID loop. Its role is to improve the conversion efficiency of external magnetic field into SQUID flux without simply increasing the SQUID loop inductance. Implementations also exist where the pickup structure is directly integrated with the chip.

For a magnetometer calibrated in a uniform field and operating in the linear region, an effective area can be defined:

$$
A_{\mathrm{eff}}=\frac{\partial\Phi_{\mathrm{SQUID}}}{\partial B}
$$

and the input-equivalent flux noise converted to input-equivalent field noise:

$$
S_B^{1/2}(f)=\frac{S_\Phi^{1/2}(f)}{|A_{\mathrm{eff}}|}
$$

where $A_{\mathrm{eff}}$ has units m², $B$ is the measured field component (T), $\Phi_{\mathrm{SQUID}}$ is the flux coupled to the SQUID (Wb), and $S_\Phi^{1/2}$ and $S_B^{1/2}$ are the flux and field noise amplitude spectral densities in Wb/√Hz and T/√Hz. This conversion uses the effective area under the corresponding calibration conditions, not the geometric area of the pickup coil. For nonuniform brain fields, pickup-coil spatial response must also be considered; gradiometers require corresponding gradient calibration coefficients (Bonavolontà et al., 2025, Sensors, Section 2.2).

### Flux-Locked Loop and Readout Electronics

A flux-locked loop (flux-locked loop, FLL) uses a feedback coil to generate compensating flux, keeping the SQUID near a selected operating point. The feedback quantity, once calibrated, serves as the measurement of input flux change. This negative feedback extends the linear readout range, but its bandwidth, maximum feedback amount, and maximum flux slew rate remain limited by the specific circuit (Bonavolontà et al., 2025, Sensors, Fig. 3; Rombetto et al., 2014, Sensors, Section 2.1).

A typical information chain is: brain magnetic field → pickup structure → SQUID flux → voltage change and FLL feedback → calibration and digital acquisition. Subsequent analog-to-digital conversion (ADC), filtering, and decoding are not part of the superconducting quantum interference mechanism itself.

### Magnetometers and Gradiometers

| Structure | Measurement method and engineering significance |
| --- | --- |
| Magnetometer | Sensitive to the field component over the region covered by the pickup structure. |
| Axial gradiometer (axial gradiometer) | Uses pickup positions separated along the coil axis for differencing. |
| Planar gradiometer (planar gradiometer) | Uses approximately coplanar adjacent pickup positions for differencing. |

For a first-order gradiometer, when field variation is sufficiently gradual relative to the baseline distance, the differential field divided by the baseline distance approximates the field gradient in the corresponding direction. A differential structure can suppress some spatially common environmental fields but cannot eliminate all external interference; actual effect depends on coil balance, spatial layout, and calibration (Bonavolontà et al., 2025, Sensors, Section 2.2).

### Low- and High-Temperature Superconducting Implementations

Conventional low-critical-temperature (low-$T_c$) MEG uses a liquid-helium cryogenic system to maintain sensor operation and vacuum insulation between the body and cryogenic components. High-critical-temperature (high-$T_c$) approaches can use superconducting materials such as yttrium barium copper oxide (YBCO) with liquid-nitrogen cooling, enabling some research implementations to place sensors closer to the scalp. High-temperature superconductors still require cryogenic conditions and are not equivalent to room-temperature sensors (Brookes et al., 2022, Trends Neurosci.; Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.).

## Key Technical Specifications and Performance

### Main Evaluation Metrics

| Metric | Unit or expression | Verification conditions and meaning |
| --- | --- | --- |
| Flux noise amplitude spectral density | Wb/√Hz or $\mu\Phi_0/\sqrt{\mathrm{Hz}}$ | State frequency, operating temperature, and whether readout noise is included. |
| Field noise amplitude spectral density | fT/√Hz | State field calibration method, frequency band, and test environment. |
| Field-gradient noise amplitude spectral density | fT/(cm·√Hz) or T/(m·√Hz) | Not directly comparable with magnetometer noise values. |
| Effective area | m² | Reflects conversion from uniform field to SQUID flux. |
| Low-frequency noise and corner frequency | noise spectrum, Hz | Describes low-frequency noise increase relative to white noise. |
| Dynamic range and maximum slew rate | Wb, $\Phi_0$, Wb/s or $\Phi_0$/s | Consider feedback circuit, bandwidth, and overload conditions. |
| Channel crosstalk | % or dB | State whether measured on feedback flux, electrical coupling, or other basis. |
| Operating temperature | K | Distinguish actual operating temperature from material critical temperature. |
| Pickup-to-scalp distance | mm | Affects sampled brain-field amplitude and spatial response. |
| Acquisition bandwidth, sampling rate | Hz | A joint configuration of sensor and readout acquisition system, not the chip's intrinsic response speed. |

Source: (Bonavolontà et al., 2025, Sensors, Sections 2, 4; Rombetto et al., 2014, Sensors, Section 2; Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.).

Noise amplitude spectral density is not a fixed minimum detectable signal amplitude. Actual SNR relates to signal spectrum, measurement bandwidth, source–sensor distance, environmental noise, and data processing and cannot be determined from a single white-noise metric alone.

### Cryogenic SQUID Research Implementation: CNR 163-Channel System

The following is from the 2014 system developed by Italy's National Research Council (CNR) reported by Rombetto et al. The paper does not provide a version number identifying an independent commercial model.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Operating temperature | 4.2 K | liquid-helium immersed SQUID | research operating condition | (Rombetto et al., 2014, Sensors), 2.1 |
| Single-sensor white noise | down to 5 fT/√Hz | FLL readout, frequency above 10 Hz, measurement described in Fig. 2 | research measurement | Ibid., 2.1, Fig. 2 |
| Low-frequency noise corner | below 3 Hz | single sensor of Fig. 2; authors mainly attribute to amplifier low-frequency noise | research measurement and author interpretation | Ibid., 2.1, Fig. 2 |
| System field noise | about 5 fT/√Hz | array measurement inside cryostat and magnetically shielded environment | system measurement | Ibid., Fig. 4, Section 3 |
| Sensor composition | 154 measurement channels, 9 reference channels | 163 integrated SQUID magnetometers in total | research configuration | Ibid., 2.1, Fig. 3 |
| Continuous acquisition bandwidth | DC–400 Hz | 163-channel acquisition system | system capability reported in paper | Ibid., 2.2 |
| Synchronous sampling rate | 1025 Hz | synchronous channel sampling after digital processing | acquisition configuration reported in paper | Ibid., 2.2 |

Noise data follow Section 2.1 and Figs. 2 and 4 of the paper. Section 3 separately states average intrinsic noise of a single SQUID of about 2 fT/√Hz but does not clearly unify this with the Fig. 2 caption, so this figure is not taken as a definite result of the same single-sensor measurement, and no system noise increment is computed from it.

### High-Temperature SQUID Research Implementation: 7-Channel On-Scalp Prototype

The following separately records the liquid-nitrogen-cooled YBCO magnetometer array developed by Pfeiffer et al., published online 2019 and formally in 2020. Values come from the paper abstract and research-institution bibliographic record.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Number of magnetometers | 7 | YBCO SQUID research prototype | research configuration | (Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.) |
| Minimum cryostat temperature | 70 K | liquid-nitrogen-cooled prototype | research measurement | Ibid. |
| Adjacent sensor center spacing | 12.0, 13.4 mm | dense on-scalp array | research structural parameter | Ibid. |
| Distance from head surface | 1–3 mm | placement of SQUIDs in this prototype | reported distance | Ibid. |
| Field noise | 50–130 fT/√Hz | at 10 Hz, each magnetometer | research measurement | Ibid. |
| Feedback flux crosstalk | below 0.6% | feedback flux coupling between sensors | research measurement | Ibid. |
| Cryogenic hold time | over 16 h | single fill of 0.9 L liquid nitrogen | research measurement | Ibid. |

The two studies differ in sensor material, layout, readout conditions, and noise-test environment. Noise differences cannot be attributed entirely to superconducting material, nor can overall human-recording SNR or BCI performance be inferred directly from the two sets of numbers.

## Interfaces and Conditions of Use

- **Human and mechanical interface:** Conventional cryogenic arrays sit inside an insulated helmet and do not require conductive electrode–skin contact. Insulation gap and head size affect actual sensing distance, and a fixed array must control or monitor head motion relative to it (Brookes et al., 2022, Trends Neurosci.).
- **Cryogenic interface:** The operating temperature of the corresponding superconducting device must be maintained. Supply, maintenance, and vibration-management requirements for liquid helium, liquid nitrogen, and other cooling designs should be determined per implementation, not by applying one model's maintenance cycle (Rombetto et al., 2014, Sensors; Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.).
- **Electrical interface:** Sensors need compatible bias, amplification, and feedback readout. Pins, power supply, feedback coupling coefficients, and calibration constants are determined by the specific device and associated electronics (Bonavolontà et al., 2025, Sensors, Section 2).
- **Magnetic environment interface:** Conventional MEG uses a magnetically shielded room (magnetically shielded room, MSR) and corresponding noise-reduction configuration, with reference sensors when needed to estimate residual environmental field; stimulation, recording, and feedback accessories must consider magnetic noise (Rombetto et al., 2014, Sensors, Sections 3–4).
- **Spatial and data interface:** For source localization or comparison of recording conditions, preserve channel position, orientation, type, calibration unit, and head-position information. Magnetometer and gradiometer data have different units and must not be interpreted raw as the same physical quantity (Bonavolontà et al., 2025, Sensors, Section 4).

## Relationship to Brain–Computer Interfaces

SQUID magnetoencephalography sensors serve as the neural-signal acquisition front end of MEG brain–computer interfaces (brain–computer interface, BCI). They measure external magnetic fields produced by brain currents, and downstream algorithms can use task-related field time-series features for brain-state classification and online feedback.

Lal et al. (2005) studied a MEG-based motor-imagery online BCI and reported that, using feature elimination and regularized support vector machines on data from 10 healthy subjects, 4 subjects could spell a short name with the trained classifier. The authors also noted shortcomings when extending this imagery task to a multi-class interface (Lal et al., 2005, ICML).

This study supports early proof of concept of MEG online control, not an independent performance test of a specific SQUID chip. This node verified only the public abstract from the research institution and did not fill in unconfirmed sensor model, channel count, classification accuracy, or end-to-end latency.

SQUID recordings reflect magnetic fields from electrophysiological processes and do not rely on blood-oxygen changes as the primary measurement mechanism. However, sensor noise, sampling rate, and the feedback latency and control effect of a complete BCI belong to different evaluation levels; practical application must also consider constraints of fixed arrays, cryogenic maintenance, and shielded environments (Brookes et al., 2022, Trends Neurosci.; Lal et al., 2005, ICML).

## Performance Validation and Research Evidence

### Cryogenic Integrated Magnetometer and Array Validation

Rombetto et al. (2014) performed single-sensor voltage–flux response measurements, array noise-spectrum tests, and magnetic-shielding tests in a 163-channel system, with preliminary eye-open/eye-closed recordings in healthy volunteers. Section 4 of the paper reports analyzing brain magnetic signals after environmental noise reduction via reference channels.

The study evaluates sensor response, system noise, and human recording separately, supporting the working feasibility of a specific integrated magnetometer and supporting hardware. Preliminary human results cannot replace clinical diagnostic accuracy, long-term reliability, or BCI online-control validation (Rombetto et al., 2014, Sensors, Sections 2–4).

### High-Temperature Superconducting On-Scalp Array Validation

Pfeiffer et al. (2020) measured cryogenic hold time, sensing spacing, field noise, and feedback crosstalk of the 7-channel array, and reported recordings of auditory evoked fields and modulation of visual-cortex alpha activity.

The study demonstrates technical feasibility of on-scalp MEG recording for this specific high-temperature superconducting prototype but cannot establish suitability for all brain regions, all subjects, or whole-head coverage tasks. Because this node's verification scope was the abstract and institutional bibliography, full subject counts, detailed trial sequences, and statistical analyses were not filled in (Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.).

Both studies were conducted by the respective device-development teams and should not be described as independent third-party certification.

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and applicable boundary |
| --- | --- |
| Cryogenic refrigerants | Liquid helium and liquid nitrogen pose cold-contact injury risk and can reduce oxygen concentration in enclosed spaces after vaporization. Refrigerant handling must follow device and facility cryogenic safety regulations (NIH MEG Core, consulted 2026, Safety; University of Pennsylvania EHRS, consulted 2026, Cryogens and Dry Ice). |
| Insulation and sensing distance | Conventional liquid-helium SQUID arrays require an insulating gap between body and cryogenic components, affecting field acquisition amplitude and coverage for different head sizes (Brookes et al., 2022, Trends Neurosci.). |
| Environmental magnetic noise and vibration | Power supplies, moving magnetic objects, and equipment vibration can affect recording; residual interference may remain after shielding (Rombetto et al., 2014, Sensors, Sections 3–4). |
| Feedback overload and nonlinearity | Exceeding the FLL feedback range or maximum slew rate can invalidate the linear calibration relation; abnormal data must be checked per specific readout system (Bonavolontà et al., 2025, Sensors, Section 2.1). |
| Low-frequency noise | Flux-vortex motion within superconducting structures and readout amplifiers can contribute low-frequency noise, affecting slowly varying signal measurement (Bonavolontà et al., 2025, Sensors; Rombetto et al., 2014, Sensors). |
| Head motion | Relative position changes between fixed array and brain source alter signal amplitude and spatial distribution, limiting free-movement scenarios (Brookes et al., 2022, Trends Neurosci.). |
| Neural source interpretation | Outside-head magnetic fields do not correspond one-to-one with brain current sources; source localization requires models and constraints and cannot determine the anatomical origin of neural activity from a single SQUID channel (Bonavolontà et al., 2025, Sensors, Section 4). |

Conventional SQUID-MEG is non-invasive magnetic-field recording and does not require MRI-like strong static fields or RF excitation to obtain brain magnetic signals. However, this measurement feature does not prove that any combination of cryogenic system, head-position coil, stimulation device, or implanted electronics is safely compatible.

NIH MEG Core's public safety specification supports attention to training, environmental ventilation, and oxygen monitoring for liquid-helium use. This specification is a facility-specific safety-management document, not a general product-certification standard for all SQUID-MEG equipment. This node did not verify current safety certification, failure rates, or maintenance life of specific commercial models, and therefore provides no general numerical limits or safety guarantees.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bonavolontà et al., 2025, Sensors) | Carmela Bonavolontà, Antonio Vettoliere, Pierpaolo Sorrentino, Carmine Granata. Superconducting Quantum Magnetometers for Brain Investigations | Sensors, 25(15), 4625 | [DOI](https://doi.org/10.3390/s25154625) | Specialized review; publisher text verified | Sections 2, 4; SQUID principles, feedback, flux transformation, system structure, and limits; not proof of specific product specs. |
| (Brookes et al., 2022, Trends Neurosci.) | Matthew J. Brookes et al. [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] with optically pumped magnetometers (OPM-MEG): the next generation of functional neuroimaging | Trends in Neurosciences, 45(8), 621–634 | [DOI](https://doi.org/10.1016/j.tins.2022.05.008) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10465236/) | Specialized review; text verified | Introduction and technical-advantage sections; signals, insulation, and motion limits of conventional cryogenic SQUID; OPM development expectations not treated as universally achieved. |
| (Rombetto et al., 2014, Sensors) | Sara Rombetto, Carmine Granata, Antonio Vettoliere, Maurizio Russo. Multichannel System Based on a High Sensitivity Superconductive Sensor for [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] | Sensors, 14(7), 12114–12126 | [DOI](https://doi.org/10.3390/s140712114) | Original hardware study; publisher text verified | Sections 2–4, Figs. 2–4; cryogenic magnetometer and 163-channel system; unclear wording of single-sensor noise in Sections 2, 3 noted in the text. |
| (Pfeiffer et al., 2020, IEEE Trans. Biomed. Eng.) | Christoph Pfeiffer et al. A 7-Channel High-Tc SQUID-Based On-Scalp MEG System | IEEE Transactions on Biomedical Engineering, 67(5), 1483–1489; published online 2019-08-30 | [DOI](https://doi.org/10.1109/TBME.2019.2938688) · [institution record](https://research.chalmers.se/en/publication/517809) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/31484107/) | Original hardware study; abstract and institution bibliography verified | Abstract Methods, Results; measured metrics and human-recording feasibility of 7-channel prototype; full-text test details not verified. |
| (Lal et al., 2005, ICML) | Thomas N. Lal et al. A Brain Computer Interface with Online Feedback Based on [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] | Proceedings of the 22nd International Conference on Machine Learning, 2005 | [DOI](https://doi.org/10.1145/1102351.1102410) · [institution abstract](https://www.neurotechcenter.org/publications/2005/brain-computer-interface-online-feedback-based-magnetoencephalography) | Original BCI study; abstract verified | Supports motor-imagery online MEG-BCI proof of concept; not specific SQUID model or universal clinical efficacy. |
| (NIH MEG Core, consulted 2026, Safety) | National Institutes of Health MEG Core. Safety | Official facility safety webpage; consulted 2026-12-08 | [official webpage](https://megcore.nih.gov/index.php/Safety) | Facility safety specification; public material | Liquid-helium use, training, ventilation/oxygen monitoring conditions; not a product safety-certification standard. |
| (University of Pennsylvania EHRS, consulted 2026, Cryogens and Dry Ice) | University of Pennsylvania Environmental Health & Radiation Safety. SOP: Cryogens and Dry Ice | Lab safety SOP; consulted 2026-12-08 | [official webpage](https://ehrs.upenn.edu/health-safety/lab-safety/chemical-hygiene-plan/standard-operating-procedures/sop-cryogens-and-dry) | Institutional safety specification; public material | Cold injury and oxygen-deficiency risk of liquid helium and nitrogen; no MEG-specific certification conditions. |
