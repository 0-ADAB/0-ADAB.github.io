---
publish: true
aliases:
  - Optically pumped magnetometer
  - OPM
  - 光泵磁强计
  - 光学泵浦磁力计
title: Optically Pumped Magnetometers (OPM)
description: Optically pumped atomic magnetometers for magnetoencephalography, covering optical polarization, magnetic-field readout, noise and dynamic range, magnetic-environment interfaces, and brain–computer interface research.
created: 2026-12-19T06:26:15.333Z
---

# Optically Pumped Magnetometers (OPM)

> **One-sentence introduction:** An optically pumped magnetometer (optically pumped magnetometer, OPM) uses optical pumping to establish atomic spin polarization and measures magnetic fields through the response of atomic spins to the magnetic field and optical readout; it can be used for non-invasive magnetoencephalography (magnetoencephalography, MEG) recording (Tierney et al., 2019, NeuroImage).

## Quick Understanding

OPMs convert magnetic-field changes into changes in the spin state of an atomic ensemble, then use transmitted light intensity or polarization changes to produce an electrical signal. Some high-sensitivity OPMs used for MEG operate near zero magnetic field and do not require the superconducting cryogenics needed by SQUIDs, so they can be placed closer to the scalp. However, ambient magnetic fields, sensor thermal management, motion, and dynamic range all affect recording quality (Tierney et al., 2019, NeuroImage; Seymour et al., 2022, NeuroImage).

## Device Definition and Function

This node focuses on alkali-metal-vapor, near-zero-field optically pumped magnetometers commonly used for brain magnetic measurements; it does not restrict all atomic magnetometers to the same operating mode or atomic species.

| Object | Function and boundary |
| --- | --- |
| Vapor cell | Provides an atomic ensemble that can be optically polarized and responds to magnetic fields. |
| Pump and probe optics | Establish polarization and read its changes; may share one beam or use separate optical paths. |
| Photodetector | Converts transmitted light or polarization-related light intensity into an electrical signal. |
| Field-control coils and readout circuitry | Modulate and compensate magnetic fields and produce a calibratable output. |
| OPM-MEG array | Multiple sensor heads with supporting positioning, field-control, acquisition, and analysis systems. |

Source: (Tierney et al., 2019, NeuroImage; Schofield et al., 2024, Imaging Neurosci.).

An OPM does not use the human body as the illuminated optical detection medium; its optical action occurs mainly inside the sensor vapor cell. It therefore differs from fNIRS tissue optical-absorption measurement. Compared with SQUID brain magnetic sensors, OPMs do not read magnetic fields through flux interference in a superconducting loop.

## Physical Structures and Operating Principles

### Optical Pumping and Atomic Polarization

Alkali-metal OPMs often use atomic vapors such as rubidium. Light with appropriate frequency and polarization interacts with atomic energy levels, changing the population distribution among atomic states and forming net spin polarization. An external magnetic field causes precession of this polarization, while collisions and other relaxation processes reduce it. Optical pumping continuously replenishes polarization, forming a measurable steady-state or dynamic response (Tierney et al., 2019, NeuroImage).

The Larmor angular frequency of an ideal spin in a magnetic field is:

$$
\omega_L=|\gamma|B
$$

where $\omega_L$ is angular frequency (rad/s), $\gamma$ is the gyromagnetic ratio of the corresponding atomic spin system (rad·s⁻¹·T⁻¹), and $B$ is magnetic field strength (T). Real alkali-metal vapor responses must account for hyperfine structure, collisions, and effective gyromagnetic ratio; the free-electron gyromagnetic ratio cannot be applied directly to all sensor calibrations.

Near-zero-field OPMs commonly use field-induced changes in the polarization component rather than necessarily counting Larmor precession cycles directly.

### Spin-Exchange-Relaxation-Free Operating Region

The spin-exchange relaxation-free (spin-exchange relaxation-free, SERF) operating region uses high atomic density and sufficiently low magnetic field to reduce effective relaxation caused by spin-exchange collisions. High sensitivity is not achieved by raising temperature alone; vapor density, other relaxation mechanisms, pump power, and optical readout noise all affect performance (Tierney et al., 2019, NeuroImage).

SERF is not a common property of all OPMs. Restrictions on background magnetic field for near-zero-field sensors cannot be generalized directly to finite-field atomic magnetometers.

### Typical Sensor Head Structure

| Module | Engineering function |
| --- | --- |
| Vapor cell and heating assembly | Establish the required atomic vapor density; specific gas composition and operating temperature depend on design. |
| Laser and polarization optics | Provide the optical conditions required for atomic transitions. |
| Photodiode or polarization detection | Convert optical changes caused by atomic response into electrical signals. |
| Local compensation and modulation coils | Adjust the magnetic field at the vapor cell, supporting readout and field control. |
| Thermal isolation and housing | Control sensor-head outer-surface temperature and fix optical and mechanical geometry. |
| Drive and demodulation electronics | Control laser, heating, and coils, and output magnetic-field-related data. |

Source: (Tierney et al., 2019, NeuroImage; Schofield et al., 2024, Imaging Neurosci.). The latter describes 64 three-axis sensor heads using rubidium-87 vapor cells, pump lasers, field-control coils, and two photodiodes, but this does not represent the internal construction of all OPMs.

### Optical Readout, Calibration, and Field Feedback

Atomic polarization changes the interaction of light with the vapor. Depending on implementation, transmission intensity changes or polarization rotation can be used to read the spin response, which is formed into a voltage through photodetection and demodulation.

Near a selected operating point, if the single-axis output is approximately linear with the target magnetic-field component:

$$
\delta V(f)=G(f)\delta B(f)
$$

where $\delta V$ is output change (V), $\delta B$ is magnetic-field change (T), and $G(f)$ is the complex transfer function at that frequency (V/T). The corresponding input-equivalent magnetic-field noise is:

$$
S_B^{1/2}(f)=\frac{S_V^{1/2}(f)}{|G(f)|}
$$

$S_V^{1/2}$ has units V/√Hz and $S_B^{1/2}$ has units T/√Hz. The above relations apply only under linear conditions with valid calibration and without saturation; when multi-axis coupling is significant, the full response matrix must be considered.

Local feedback or closed-loop field control can improve the linear operating range, but does not mean the same sensitivity is maintained under arbitrary background-field conditions (Tierney et al., 2019, NeuroImage; Schofield et al., 2024, Imaging Neurosci.).

### Single-Axis, Multi-Axis, and Array Sampling

A sensor can measure one or more magnetic-field components. For multi-axis OPMs, each axis's gain, direction, and cross-response should be calibrated separately. The number of measurement channels of multiple physical sensor heads may exceed the number of heads. For example, 64 three-axis sensor heads can provide 192 measurement channels; this does not mean 192 independent spatial locations (Schofield et al., 2024, Imaging Neurosci.).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit or expression | Verification conditions |
| --- | --- | --- |
| Magnetic-field noise amplitude spectral density | fT/√Hz | Frequency band, axis, shielded environment, readout and filtering conditions. |
| Measurement dynamic range | nT | Linear operating region and maximum trackable change; distinguish zero-field compensation capability. |
| Allowed background field and gradient | nT, nT/m | Whether zero-field calibration, local compensation, and motion conditions apply. |
| Frequency response and bandwidth | Hz | Amplitude and phase response, cutoff-frequency definition. |
| Sensitive-axis and cross-axis response | direction, ratio | Per-axis calibration and residual background-field conditions. |
| Vapor-cell size and sensitive volume | mm, mm³ | Affects spatial averaging and atom number. |
| Sensitive-volume-to-scalp distance | mm | Not equal to housing-to-scalp distance. |
| Power consumption and surface temperature | W, °C | Each operating mode, stabilization time, and heat-dissipation conditions. |
| Inter-channel crosstalk | %, dB | Must distinguish modulation field, feedback field, and electronic crosstalk. |

Source: (Tierney et al., 2019, NeuroImage; Seymour et al., 2022, NeuroImage; Iivanainen et al., 2024, Opt. Express).

Noise amplitude spectral density cannot be interpreted directly as the minimum magnetic-field amplitude at arbitrary measurement bandwidth. When comparing sensors, frequency response, external interference, measurement axis, and spatial geometry must also be considered.

### Commercial Device Configuration in Research

The following are QuSpin QZFM Gen2.0 dual-axis sensors used in a 2023 epilepsy-like brain magnetic recording study; the data are device specifications reported in the paper, not independently verified latest manufacturer datasheets for this node.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Number of sensors | 6 | Gen2.0 dual-axis OPM | research configuration | (Hillebrand et al., 2023, Sci. Rep.) |
| Magnetic-field sensitivity | 7–13 fT/√Hz | paper-reported value; snippets do not specify complete noise-test conditions | paper-relayed device specification | Ibid. |
| Dynamic range | ±5 nT | same model | paper-relayed device specification | Ibid. |
| Bandwidth | 0 to about 130 Hz | same model | paper-relayed device specification | Ibid. |
| Recording axes | radial and one tangential | study measured both axes simultaneously | research configuration | Ibid. |
| Control software | QZFM UI 6.5.10 | study used three-axis field nulling | research configuration | Ibid. |

### Multi-Channel Research Prototype Measurements

A 2024 four-channel OPM study reported the following results across 18 modules and 72 measurement channels:

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Magnetic-field noise | mean 12.3 fT/√Hz; SD 1.4; range 9.6–16.1 | 72 channels, averaged 10–44 Hz | study measurement | (Iivanainen et al., 2024, Opt. Express) |
| Equivalent sensitivity derived from gradient difference | mean 6.0 fT/√Hz; SD 1.5; range 3.8–12.3 | differential-derived metric from the same study | study-derived | Ibid. |

The study also reported a mean 3 dB bandwidth of 100 Hz (Iivanainen et al., 2024, Opt. Express, abstract). The second row is the gradiometrically inferred sensitivity described in the original study; its unit remains fT/√Hz and must not be rewritten as directly measured magnetic-field-gradient noise (fT/(cm·√Hz)), nor does it mean every channel reaches 6 fT/√Hz in any environment.

## Interfaces and Conditions of Use

- **Human and mechanical interface:** Sensor heads can be mounted in head-shaped wearable structures. Record sensitive-volume position, measurement axis, and head-coordinate relationship; fixing the housing position does not mean magnetic-field measurement orientation has been calibrated (Tierney et al., 2019, NeuroImage).
- **Magnetic-environment interface:** Near-zero-field OPMs usually require a magnetically shielded room and field-compensation devices. Local nulling and control of residual field across the entire motion space are different tasks (Seymour et al., 2022, NeuroImage).
- **Electrical and thermal interface:** Use matched laser, heating, and field-control electronics; wearing method should be determined by the actual device's rated conditions, heat dissipation, and surface-temperature requirements (Schofield et al., 2024, Imaging Neurosci.).
- **Array interface:** Modulation and compensation coils of multiple sensors may couple to each other; array calibration and response during simultaneous operation should be evaluated (Iivanainen et al., 2024, Opt. Express).
- **Data interface:** Preserve per-axis magnetic-field time series, gains, directions, sampling, and event-synchronization information, and distinguish raw signals from data after environmental noise reduction (Tierney et al., 2019, NeuroImage; Seymour et al., 2022, NeuroImage).

## Relationship to Brain–Computer Interfaces

OPMs can serve as the magnetic-field acquisition frontend for MEG brain–computer interfaces (brain–computer interface, BCI). Their recordings reflect external magnetic fields formed by neural currents, not blood-oxygen-level changes as the main measurement mechanism.

The 2021 study "Practical real-time MEG-based neural interfacing with optically pumped magnetometers" explored OPM-MEG real-time neural interfacing in two visual BCI paradigms, supporting the technical feasibility of using neural magnetic responses for interface control in a research setting (Wittevrongel et al., 2021, BMC Biol.).

Compared with fixed cryogenic arrays, wearable OPMs allow changing sensor layout and head-motion conditions; however, residual magnetic fields, posture changes, and field gradients can cause significant motion artifacts. Therefore, freedom of wearing and reliable decoding in an unshielded environment are not the same conclusion. Sensor noise and bandwidth also cannot be converted directly into BCI accuracy or feedback latency (Seymour et al., 2022, NeuroImage).

## Performance Validation and Research Evidence

### Multi-Axis Brain Magnetic Measurement Study

A 2023 study of epilepsy-like activity used 6 dual-axis Gen2.0 OPMs to record radial and tangential magnetic fields simultaneously. The study shows that actual brain magnetic measurement can use multi-axis sensor structures, but its clinical research objective differs from BCI control; diagnostic sensitivity or general BCI performance cannot be inferred from this device configuration (Hillebrand et al., 2023, Sci. Rep.).

### Multi-Channel Prototype and System Validation

A 2024 four-channel module study reported noise statistics across 72 channels and distinguished direct magnetic-field sensitivity from differential-derived sensitivity. Another 2024 portable OPM-MEG study described a system using 64 three-axis sensor heads and 192 measurement channels. The two are different implementations; their noise, size, and readout parameters are not merged (Iivanainen et al., 2024, Opt. Express; Schofield et al., 2024, Imaging Neurosci.).

### Online Neural Interface Evidence

Wittevrongel et al.'s (2021) real-time spelling experiment included 3 participants, each spelling 5 predetermined words, with a 2 s visual stimulation window. Individual selection accuracies were 40/43 (93.02%), 38/38 (100%), and 38/38 (100%), with a mean accuracy of 97.7% reported in the abstract. A 750 ms stimulation window in a post-hoc simulation cannot be interpreted as a feedback latency actually achieved in the online experiment. The small sample and predetermined visual task limit extrapolation; this experiment is not clinical evidence of long-term use by patients (Wittevrongel et al., 2021, BMC Biol.).

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and applicable boundary |
| --- | --- |
| Background field and saturation | Residual magnetic fields and motion-induced changes may exceed the linear range, causing distortion or invalid data. |
| Motion artifacts | Sensors moving or rotating in a field gradient can generate non-neural signals; shielding cannot guarantee elimination. |
| Axis errors | Background fields and sensor response can cause the effective sensitive axis to deviate from the nominal direction, affecting spatial interpretation. |
| Thermal management | Vapor-cell heating is not the same as housing temperature; head-contact use requires verifying the actual device's surface temperature and heat-dissipation conditions. |
| Optoelectronic and field-control failure | Abnormal laser, photodetection, heating, or feedback circuits can affect gain or stability. |
| System electromagnetic compatibility | Stimulation devices, coils, cables, and surrounding equipment can generate magnetic noise. |
| Brain-source interpretation | Magnetic-field measurement does not directly give a unique intracranial current source; spatial models and constraints are still required. |

Source: (Tierney et al., 2019, NeuroImage; Seymour et al., 2022, NeuroImage; Schofield et al., 2024, Imaging Neurosci.).

OPMs do not require SQUID-style superconducting cryogenic cooling, but this does not mean no thermal risk, no magnetic-environment requirement, or compatibility with arbitrary accessories. Vapor-cell operating temperature, human-contact surface safety limits, laser class, long-term failure rate, and commercial product certification should be verified for the specific model. This node did not obtain complete product safety test documents and provides no cross-model safety guarantee.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Tierney et al., 2019, NeuroImage) | Tim M. Tierney et al. Optically pumped magnetometers: From quantum origins to multi-channel magnetoencephalography | NeuroImage 199, 598–608 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.05.063) | Specialized review; searched original-text snippets | Optical pumping, optical readout, sensitivity and bandwidth, array conditions; full text not reopened. |
| (Seymour et al., 2022, NeuroImage) | Robert A. Seymour et al. Interference suppression techniques for OPM-based MEG: Opportunities and challenges | NeuroImage 247, 118834 | [DOI](https://doi.org/10.1016/j.neuroimage.2021.118834) · [PMC8803550](https://pmc.ncbi.nlm.nih.gov/articles/PMC8803550/) | Specialized review; searched original-text snippets | Ambient fields, motion, and dynamic range. |
| (Hillebrand et al., 2023, Sci. Rep.) | Arjan Hillebrand et al. Non-invasive measurements of ictal and interictal epileptiform activity using optically pumped magnetometers | Scientific Reports 13, 4623 | [DOI](https://doi.org/10.1038/s41598-023-31111-y) | Original study; methods snippets | Gen2.0 dual-axis device specifications and actual configuration; not an independent manufacturer datasheet. |
| (Iivanainen et al., 2024, Opt. Express) | Joonas Iivanainen et al. Four-channel optically pumped magnetometer for a magnetoencephalography sensor array | Optics Express 32, 18334–18351 | [DOI](https://doi.org/10.1364/OE.517961) · [PMC11239169](https://pmc.ncbi.nlm.nih.gov/articles/PMC11239169/) | Original hardware study; results snippets | 72-channel noise and differential-derived metrics; not generalized to other modules. |
| (Schofield et al., 2024, Imaging Neurosci.) | Holly Schofield et al. A novel, robust, and portable platform for magnetoencephalography using optically-pumped magnetometers | Imaging Neuroscience 2, 1–22 | [DOI](https://doi.org/10.1162/imag_a_00283) · [PMC11533384](https://pmc.ncbi.nlm.nih.gov/articles/PMC11533384/) | Original study; methods snippets | Three-axis sensor-head structure, 64-head / 192-channel configuration. |
| (Wittevrongel et al., 2021, BMC Biol.) | Benjamin Wittevrongel et al. Practical real-time MEG-based neural interfacing with optically pumped magnetometers | BMC Biology 19, 158 | [DOI](https://doi.org/10.1186/s12915-021-01073-6) · [PMC8356471](https://pmc.ncbi.nlm.nih.gov/articles/PMC8356471/) | Original BCI study; verified abstract and publisher Results-related body text | Two visual BCI paradigms, three-participant spelling experiment, and results; not clinical efficacy evidence. |
