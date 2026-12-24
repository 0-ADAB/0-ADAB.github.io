---
publish: true
type: hardware
title: Focused Ultrasound Transducers and Driving Systems
description: Electroacoustic conversion, focusing structures, drive electronics, acoustic field calibration, closed-loop interfaces, and biophysical safety limits of low-intensity focused ultrasound neuromodulation.
aliases:
- Focused ultrasound transducer and drive system
- FUS transducer
- tFUS transducer and driver
- 经颅聚焦超声换能器
review_status: needs_review
agent: GPT-6.2
---

# Focused Ultrasound Transducers and Driving Systems

> **One-sentence introduction:** Focused ultrasound transducers and driving systems (focused ultrasound transducer and drive system) convert controlled electrical signals into a spatially concentrated ultrasound field, which can serve as the physical output stage of low-intensity transcranial ultrasound stimulation (transcranial ultrasound stimulation, TUS) for non-invasive neuromodulation and brain–computer interface stimulation-feedback research (Murphy et al., 2025, Clin. Neurophysiol.; Martin et al., 2024, Brain Stimul.).

## Quick Understanding

The transducer converts electrical energy into acoustic energy and uses a curved surface, acoustic lens, or multi-element interference to concentrate the acoustic energy within a certain spatial region. The driving system handles generation of electrical signals, power output, timing, and element control. Together with the head-coupling medium, the two determine the ultrasound field that enters tissue.

Low-intensity focused ultrasound (low-intensity focused ultrasound, LIFU) neuromodulation research aims to change neural activity without causing tissue ablation. The transducer's geometric focus, free-field peak acoustic pressure, individual intracranial peak field, and the actual range of neural response are not equal. A device's output display does not directly represent the exposure level in the brain (Martin et al., 2024, Brain Stimul.; Murphy et al., 2025, Clin. Neurophysiol.).

## Device Definition and Function

This node mainly covers the emitting transducers and signal and power driving devices used for low-intensity transcranial focused ultrasound stimulation (transcranial focused ultrasound, tFUS). Boundaries with other ultrasound devices are retained; complete neuromodulation experiments, clinical treatments, or device fabrication schemes are not expanded.

| Object | Function and boundary |
| --- | --- |
| Focused ultrasound transducer | Performs electroacoustic conversion and forms an ultrasound field with a certain spatial distribution. |
| Ultrasound driving system | Generates and amplifies electrical signals; multi-element systems can also manage relative timing and output. |
| Impedance matching network | Changes the electrical load relationship between driver and transducer; not responsible for focusing within tissue. |
| Acoustic matching layer, lens, and coupling medium | Respectively used for interface acoustic energy transfer, beam shape adjustment, and propagation path connection. |
| Functional ultrasound imaging (fUS) transducer | Usually requires transmit/receive and imaging chains to obtain hemodynamics-related information; not equivalent to a stimulation transducer. |
| Hydrophone | Measures acoustic pressure under specified conditions; neither a stimulation-generating device nor a neural recording sensor. |
| High-intensity focused ultrasound (HIFU) system | Can be used for applications such as thermal ablation; differs substantially from low-intensity neuromodulation in output, purpose, and risk evaluation. |
| Ultrasound combined with microbubble blood–brain barrier opening system | Involves intravascular microbubbles and their acoustic response; the risk assumptions of contrast-agent-free neuromodulation cannot be carried over. |
| Neuronavigation and brain-state analysis system | Handles localization, measurement, or control decisions; an external cooperating link of the stimulator. |

Source: (Murphy et al., 2025, Clin. Neurophysiol.; Martin et al., 2024, Brain Stimul.; Aubry et al., 2025, Brain Stimul.). Focusing is a class of acoustic-field formation methods, not an intensity level or clinical indication.

## Physical Structures and Operating Principles

### Electroacoustic Conversion and Transducer Structures

Common emitting transducers use the inverse piezoelectric effect (inverse piezoelectric effect): an applied electric field causes strain in the piezoelectric material, and periodic strain couples through an acoustic interface into the medium, forming a pressure wave. The material, thickness, resonance, mechanical boundaries, and load of the piezoelectric layer affect the electroacoustic frequency response. A specific device may use piezoelectric ceramics or other suitable materials; its material and conversion efficiency cannot be inferred from operating frequency alone.

| Component | Role and engineering constraints |
| --- | --- |
| Piezoelectric active layer and electrodes | Convert electrical signals into mechanical vibration; electrodes and encapsulation must maintain insulation and reliability. |
| Backing layer (by design) | Changes mechanical damping and backward acoustic energy, affecting ringdown, bandwidth, and efficiency. |
| Acoustic matching layer | Reduces interface reflection within a specific frequency band; its role differs from electrical impedance matching. |
| Curved active layer or acoustic lens | Forms a fixed or specific-geometry beam; the lens material itself also changes propagation. |
| Multi-element array and interconnects | Support multi-channel driving; element geometry and mutual coupling affect the actual field. |
| Housing, sealing, and connectors | Provide mechanical support and electrical connection, protecting internal structures. |
| Coupling water bag, gel, etc. | In a specific device form the acoustic propagation path from the emitting surface to the body. |

Source: (Murphy et al., 2025, Clin. Neurophysiol., Section 2; Martin et al., 2024, Brain Stimul., Transducer description).

### Acoustic Propagation and Interfaces

Under the ideal approximation of a linear, homogeneous, non-dispersive medium, frequency $f$ (Hz), sound speed $c$ (m/s), and wavelength $\lambda$ (m) satisfy:

$$
\lambda=\frac{c}{f}
$$

The acoustic characteristic impedance is $Z_a=\rho c$, where $\rho$ is the medium density (kg/m³) and $Z_a$ has units of Pa·s/m. For normal incidence of a plane wave between two homogeneous lossless fluids, the intensity reflection coefficient is:

$$
R=\left(\frac{Z_2-Z_1}{Z_2+Z_1}\right)^2
$$

This is a basic acoustic model, not a skull transmission coefficient. The skull is a solid with complex geometry and material distribution, which may involve refraction, scattering, absorption, mode conversion, and phase distortion. Air gaps in the skin and coupling medium cause significant propagation changes. Sound speed and attenuation vary with the medium; a soft-tissue propagation model cannot directly replace an individual skull model (Murphy et al., 2025, Clin. Neurophysiol.).

### Focusing Forms and Spatial Field Distribution

| Type | Principle and limitations |
| --- | --- |
| Single-element spherical focused transducer | Concentrates acoustic energy through curved-surface geometry; the focal zone is determined mainly by geometry and frequency; usually requires mechanical change of relative position. |
| Acoustic lens focusing | Uses different propagation paths or sound speeds in the lens to form the required wavefront; both lens and coupling structure affect the reference coordinates. |
| Annular array | Changes the axial focal zone through relative driving of each ring element; arbitrary three-dimensional scanning capability cannot be assumed. |
| Two-dimensional multi-element phased array | With corresponding independent driving and element layout, can support spatial beam steering and compensation for propagation distortion; also introduces side lobes, element errors, interconnects, and calibration burden. |

Source: (Martin et al., 2024, Brain Stimul.; Murphy et al., 2025, Clin. Neurophysiol.). At fixed aperture and propagation conditions, frequency and wavelength affect the diffraction scale; a smaller wavelength can support a narrower focal zone, but high-frequency propagation loss may increase. Effective aperture, focal length, lens, and individual acoustic conditions are all constraints; there is no universal intracranial resolution determined by frequency alone.

The focal zone is a spatial region, not a mathematical point. Axial and transverse widths, spatial peak position, center position, and the relative-amplitude definition used should be recorded separately. The −3 dB and −6 dB widths are not the same quantity; when computing dB from pressure amplitude or intensity, the corresponding definition must be used. The reporting consensus of Martin et al. (2024) requires retaining axial and transverse dimensions at both thresholds and the spatial reference position. Side lobes and local hot spots in the skull cannot be represented by the main-lobe width.

### Electrical Drive and Power Chain

| Module | Responsibility |
| --- | --- |
| Signal generation and digital timing control | Generates control signals for the carrier and pulse envelope, recording trigger events. |
| Radio-frequency power amplifier (RF amplifier) | Provides electrical drive power within a specified frequency band and load conditions. |
| Electrical impedance matching network (optional) | Reduces reflection and transmission loss from load mismatch; varies with operating frequency and load. |
| Multi-element drive and synchronization | Provides timing consistency and relative control of multiple outputs; specific independence depends on the device. |
| Electrical power and output status monitoring | Monitors electrical output, abnormal loads, and faults; does not directly measure intracranial acoustic pressure. |
| Positioning, temperature, and protection interface (by model) | Supports device positioning, abnormal stop, or status recording. |

Source: (Murphy et al., 2025, Clin. Neurophysiol.; Martin et al., 2024, Brain Stimul.; Brainbox, consulted 2026, NeuroFUS PRO). A transducer has a frequency-dependent complex impedance; generator voltage setting, amplifier rated power, true input electrical power, total acoustic power, and spatial peak intensity are different quantities. An electrical power reading cannot be rewritten directly as an acoustic dose. Electrical matching is also not the same as skull acoustic matching.

### Waveform Hierarchy and Field Description

Carrier frequency describes oscillation of the acoustic wave; pulse repetition frequency (pulse repetition frequency, PRF) describes repetition of a group of pulses; pulse-train length and the interval between pulse trains describe exposure on a longer time scale. Transducer frequency response and ringdown may make the true acoustic envelope differ from the digital control envelope.

For a local traveling wave under the linear propagation approximation, the time-averaged acoustic intensity can be estimated from the root-mean-square acoustic pressure $p_{\mathrm{rms}}$ (Pa):

$$
I=\frac{p_{\mathrm{rms}}^2}{\rho c}
$$

$I$ has units of W/m², and $p_{\mathrm{rms}}$ must correspond to a defined averaging time window; in complex near fields, standing waves, or nonlinear propagation, this approximation cannot be applied directly to actual energy flow. Peak negative pressure, peak positive pressure, and root-mean-square acoustic pressure should also not be confused.

Spatial-peak pulse-average intensity ($I_{\mathrm{SPPA}}$) and spatial-peak temporal-average intensity ($I_{\mathrm{SPTA}}$) differ in the averaging time window. When calculating or comparing, acoustic impedance, acoustic envelope, spatial position, and time range must be specified; in particular, an average within a single pulse must not be treated as a long-term exposure average. Martin et al. (2024) list intensity as an optional derived reporting quantity, emphasizing traceability of direct acoustic pressure and time parameters. This section only explains metrics and does not provide human exposure calculations or stimulation configuration schemes.

### Free Field, Intracranial Field, and Neural Effects

The free field usually uses an unobstructed water bath as the reference measurement environment. For transcranial applications, the skull and other tissues change beam attenuation and wavefront; focus shift, local field strength, and non-target region exposure must be considered separately. Imaging- and acoustic-model-based intracranial estimates can support localization and risk assessment, but depend on tissue parameters, the model, and validation quality. Free-field calibration, model prediction, and actual human neurophysiological response cannot substitute for one another (Martin et al., 2024, Brain Stimul.; Murphy et al., 2025, Clin. Neurophysiol.).

Possible biophysical pathways of low-intensity ultrasound neuromodulation involve mechanical action and its downstream cellular responses, among others; effects in research are influenced by target, neural state, and acoustic conditions, and a single acoustic parameter cannot be defined directly as an excitatory or inhibitory command. Auditory pathways and other non-target sensory effects can also change recording and behavioral results (Murphy et al., 2025, Clin. Neurophysiol.; Braun et al., 2020, Brain Stimul.).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions and meaning |
| --- | --- | --- |
| Center frequency and operating band | kHz, MHz | Distinguish transducer center frequency, actual drive frequency, and acoustic bandwidth. |
| Aperture, curvature, and nominal focal length | mm | Indicate emitting surface, lens, and geometric reference point. |
| Number of elements, channels, and independent outputs | count | Do not assume physical elements correspond one-to-one with independent amplifiers. |
| Electrical complex impedance and matching | Ω, frequency response | Check frequency, load, and connection state. |
| Electrical input power, total acoustic power | W | Record measurement point, averaging time, and conversion conditions separately. |
| Free-field spatial peak acoustic pressure | Pa, MPa | Distinguish positive pressure, negative pressure, amplitude, and field position. |
| Transverse and axial focal-zone width | mm | State threshold, focus configuration, and measurement method. |
| Controllable focal-zone range | mm or coordinate range | Not equivalent to the actually reachable intracranial target range. |
| Pulse timing and trigger error | time, Hz | Record the difference between true acoustic output and command. |
| Intracranial exposure estimate and uncertainty | acoustic pressure, temperature rise, etc. | Explain individual propagation model, reference, and validation. |
| Thermal management and stability | temperature, time | Distinguish transducer housing, coupling medium, and tissue temperature. |

Source: (Martin et al., 2024, Brain Stimul.; Murphy et al., 2025, Clin. Neurophysiol.; Aubry et al., 2025, Brain Stimul.).

### Commercial Research Device Example: NeuroFUS Series

Brainbox's published transducer specification table lists separate fields for different models. The table below uses the model columns from the same transducer page, retaining only structural specifications and focal geometry, and does not describe them as human use settings.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Center frequency | 500 kHz | CTX-500-2CH | Supplier nominal | (Brainbox, consulted 2026, NeuroFUS Transducers) |
| Number of channels | 2 | CTX-500-2CH | Supplier nominal | Ibid. |
| Distance to Focus | 57 mm | CTX-500-2CH, original page field retained | Supplier nominal | Ibid. |
| Transverse focal-zone diameter | 5.90 mm | CTX-500-2CH, threshold not specified on the page | Supplier nominal | Ibid. |
| Center frequency | 500 kHz | DPX-500-4CH | Supplier nominal | Ibid. |
| Number of channels | 4 | DPX-500-4CH | Supplier nominal | Ibid. |
| Distance to Focus | 145 mm | DPX-500-4CH, original page field retained | Supplier nominal | Ibid. |
| Transverse focal-zone diameter | 5.90 mm | DPX-500-4CH, threshold not specified on the page | Supplier nominal | Ibid. |

The page also has a Penetration Distance field, but does not fully explain its reference point and measurement basis relative to Distance to Focus; the above distances cannot be taken directly as intracranial depth or human-reachable stimulation depth. Complete calibration reports and hardware revision numbers for the models were not obtained. Some web pages differ in certain power and geometry fields, so their values are not mixed, and power data lacking a test basis are not written as general specifications.

The accompanying NeuroFUS PRO page describes functions such as multi-channel axial control, electrical output monitoring, logging, and abnormal stop. These are the supplier's descriptions of an integrated research system, not independently measured intracranial dose accuracy or safety certification (Brainbox, consulted 2026, NeuroFUS PRO).

### Beam Geometry in Human Studies

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Transverse spatial resolution scale | 4.9 mm | Legon et al. S1 stimulation study, beam as described in the abstract | Research-reported value | (Legon et al., 2014, Nat. Neurosci.) |
| Axial spatial resolution scale | 18 mm | Same beam and study | Research-reported value | Ibid. |

The original abstract uses the expression lateral and axial spatial resolution. The original basis is retained here; complete field maps and measurement thresholds were not obtained, so no accuracy ranking against the commercial transverse diameters in the table above can be made, nor can this be interpreted as the actual neural activation range.

## Interfaces and Conditions of Use

- **Electrical interface:** Transducer, power drive, and matching components must be verified as a set for the specific model. Identical connectors or matching center frequency cannot prove electrical compatibility.
- **Acoustic interface:** Coupling material, medium geometry, and contact state affect propagation. Acoustic field calibration should preserve medium and environmental conditions, reference coordinates, measurement tools, and calibration source.
- **Positioning interface:** Mechanical support, neuronavigation, head model, and relative position jointly determine the coordinate relationship. A clear transform is needed between the free-field focus reference and the anatomical target.
- **Monitoring interface:** Drive electrical state, actual acoustic output, and tissue temperature-rise estimation belong to different monitoring levels. A normal reading in one channel does not prove the others are normal.
- **Synchronization and control:** Distinguish software trigger, drive output, acoustic arrival, and neural recording time; brain-state triggering must be constrained by validated device safety controls.
- **Combined recording:** Combined use with EEG, MRI, etc. requires separate checks of electrical interference, mechanical vibration, recording artifacts, imaging compatibility, and non-target sensory effects; a general supplier compatibility statement cannot replace verification of the specific system.
- **Data and maintenance:** Record model, version, calibration date, positioning information, actual waveform measurements, and fault state, to avoid carrying over outdated calibration after a device update.

Source: (Martin et al., 2024, Brain Stimul.; Murphy et al., 2025, Clin. Neurophysiol.; Braun et al., 2020, Brain Stimul.). This article is not a guide to device procurement, wiring, design and fabrication, human positioning, or stimulation operation.

## Relationship to Brain–Computer Interfaces

### Stimulation Output and Closed Loop

Focused ultrasound can serve as the write-out stage in a research closed-loop neural interface: brain activity recording, brain-state estimation, feedback control, ultrasound output, and response measurement form distinct links. The hemodynamic readout of fUS and tFUS stimulation are two types of function; even when the same physical medium is used, it does not mean an ordinary imaging transducer can directly take on a validated stimulation task.

Brain-state-related stimulation requires reliable measurement and correspondence between control events and true physical output. Open-loop ultrasound stimulation or experiments that only record EEG after stimulation do not automatically become closed-loop BCIs. Intracranial acoustic focal-zone size also cannot alone predict information write-in rate, sensory discriminability, or clinical benefit (Murphy et al., 2025, Clin. Neurophysiol.).

Yin and Tu (2026) propose incorporating ultrasound readout and state-related write-in into a unified closed-loop acoustic brain–computer interface framework, and discuss the importance of feedback evaluation. This is a perspective article, not a primary trial validating a complete clinical system; this node uses it as a source for the application framework, not as hardware performance evidence (Yin & Tu, 2026, BME Front.).

## Performance Validation and Research Evidence

### Validation Levels for Acoustic Field and Drive Performance

| Level | Information obtainable | Insufficient to prove alone |
| --- | --- | --- |
| Electrical bench characterization | Frequency response, output monitoring, load state, and trigger timing | Intracranial acoustic exposure. |
| Free-field acoustic pressure measurement | Acoustic pressure distribution, focal zone, and side lobes in a reference medium | Individual intracranial focus and safety. |
| Skull model or ex vivo measurement | Attenuation and wavefront changes under specific propagation conditions | All tissue responses in an living individual. |
| Human physiological and behavioral studies | Neural responses recorded or reported in specific tasks | Universal stimulation mechanisms, efficacy, and long-term reliability. |

Source: (Martin et al., 2024, Brain Stimul.; Murphy et al., 2025, Clin. Neurophysiol.). A hydrophone's own frequency response, calibration, and finite sensing area affect spatial measurement; reports must state the source and method of the field parameters obtained.

### Human Somatosensory Cortex Study

Legon et al. (2014) studied the effect of tFUS on sensory-related activity in the human primary somatosensory cortex. The study reported reduced amplitude of median-nerve-stimulation-evoked somatosensory potentials, changes in oscillatory spectra, and improved performance in a sensory discrimination task. After changing the focus location, the described effect on sensory-evoked activity no longer appeared. Beam geometry is shown in the table above.

This supports the feasibility of spatially related neuromodulation under specific research conditions, does not prove that every participant has the same physiological effect, nor does it mean all adjacent neural structures are unaffected. This article verified the abstract and did not obtain complete acoustics and sample statistics available for item-by-item review (Legon et al., 2014, Nat. Neurosci.).

### Independent Verification of the Auditory Confound

Braun et al. (2020) conducted a visual-cortex TUS and EEG study in 18 healthy participants, combined with ex vivo skull experiments. Without auditory masking, most participants could identify the stimulation state and showed responses resembling auditory evoked potentials; under the masking condition used in the study, group-level identification no longer deviated significantly from chance level, but 3 individuals could still identify stimulation.

The ex vivo results support that skull-conducted vibration is related to pulse repetition frequency. The study suggests that observing stimulation-locked EEG changes alone is insufficient to determine that they arise from direct target modulation; whether blinding is effective should be verified separately. The masking effect also cannot be generalized to all devices and participants. The behavioral results in the main text of the study also have a design limitation from a fixed condition order (Braun et al., 2020, Brain Stimul., Methods, Results).

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and evidence boundary |
| --- | --- |
| Tissue thermal effects | Ultrasound absorption may cause temperature rise; thermal exposure differs among skull, skin, and brain tissue. |
| Mechanical action | Pressure fields and mechanical effects require evaluation; conditions involving microbubbles or vascular fragility cannot carry over the general low-risk assumption. |
| Non-target acoustic field | Distortion, reflection, side lobes, and position error may lead to exposure of non-target regions. |
| Auditory and somatosensory confounds | Skull-conducted vibration may change perception, blinding, and EEG results; supported by direct human studies. |
| Electrical and mechanical faults | Load mismatch, changed connection state, encapsulation, or support anomalies may change output or position. |
| Calibration failure | Changes in transducer or drive state, coupling conditions, and version may invalidate existing calibration. |
| Combined-device risks | Combined imaging and electrophysiology must be verified per specific combination; a single-device statement cannot be extended to the whole system. |
| Uncertainty of long-term effects | Short-term physiological change and no obvious immediate injury do not constitute proof of long-term safety or clinical efficacy. |

Source: (Aubry et al., 2025, Brain Stimul.; Murphy et al., 2025, Clin. Neurophysiol.; Braun et al., 2020, Brain Stimul.).

The ITRUSST 2025 formal biophysical safety consensus discusses the mechanical index, transcranial mechanical index, and thermal-related evaluation quantities, including temperature rise, thermal index, and thermal dose, and states their applicable assumptions and evidence boundaries. What experts propose is a basis for judging risk as not significant under specific premises, not a definite injury threshold, nor a substitute for regulatory requirements, ethical review, or individual professional assessment. This article does not transcribe operating parameters that could be used directly for human exposure, and does not provide a self-stimulation scheme. The reporting consensus (2024) and the safety consensus (2025) are different documents; a complete report does not automatically prove safety.

At present, this article has not obtained complete calibration, fault testing, or regulatory labeling for specific models; it cannot be concluded on this basis that the above research devices have obtained a particular therapeutic indication or can be used on humans without supervision.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Martin et al., 2024, Brain Stimul.) | Eleanor Martin et al. ITRUSST consensus on standardised reporting for transcranial ultrasound stimulation | Brain Stimulation 17(3), 607–615 | [DOI](https://doi.org/10.1016/j.brs.2024.04.013) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12436198/) | Expert reporting consensus; main text | Systems, free field, intracranial exposure estimation, and metric definitions; not a safety-threshold guide. |
| (Murphy et al., 2025, Clin. Neurophysiol.) | Keith R. Murphy et al. A practical guide to transcranial ultrasonic stimulation from the IFCN-endorsed ITRUSST consortium | Clinical Neurophysiology 171, 192–226 | [DOI](https://doi.org/10.1016/j.clinph.2025.01.004) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/39933226/) | Expert practical guide; abstract and Section 2 text excerpts | Acoustics, transducers, drive chain, and combined recording; not certification of specific models. |
| (Aubry et al., 2025, Brain Stimul.) | Jean-François Aubry et al. ITRUSST consensus on biophysical safety for transcranial ultrasound stimulation | Brain Stimulation 18(6), 1896–1905 | [DOI](https://doi.org/10.1016/j.brs.2025.10.007) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41072763/) | Expert safety consensus; abstract and publisher excerpts | Mechanical and thermal risks, applicable population assumptions; not universal injury thresholds. |
| (Brainbox, consulted 2026, NeuroFUS Transducers) | Brainbox. NeuroFUS Transducers | Supplier technical page, verified 2026-12-08 | [official site](https://brainbox-neuro.com/products/neurofus-transducers) | Supplier specification table | CTX-500-2CH and DPX-500-4CH verified separately; focal thresholds and versions incomplete. |
| (Brainbox, consulted 2026, NeuroFUS PRO) | Brainbox. NeuroFUS PRO | Supplier product page, verified 2026-12-08 | [official site](https://brainbox-neuro.com/products/neurofus) | Supplier system function description | Monitoring and axial control descriptions; not an independent trial. |
| (Legon et al., 2014, Nat. Neurosci.) | Wynn Legon et al. Transcranial focused ultrasound modulates the activity of primary somatosensory cortex in humans | Nature Neuroscience 17(2), 322–329 | [DOI](https://doi.org/10.1038/nn.3620) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/24413698/) | Original human study; abstract | Beam geometry and somatosensory-related findings; complete field map not verified. |
| (Braun et al., 2020, Brain Stimul.) | Verena Braun et al. Transcranial ultrasound stimulation in humans is associated with an auditory confound that can be effectively masked | Brain Stimulation 13(6), 1527–1534 | [DOI](https://doi.org/10.1016/j.brs.2020.08.014) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7710976/) | Original human and ex vivo study; main text | 18 people, auditory identification, and residual masking effects; specific research conditions. |
| (Yin & Tu, 2026, BME Front.) | Chuhao Yin, Juan Tu. Ultrasound Brain-Computer Interfaces for Transcranial [[TBF-BS/EN/05_Applications and Translation/Neuroengineering/Closed-Loop Neuromodulation\|Closed-Loop Neuromodulation]] | BME Frontiers 7, 0312 | [DOI](https://doi.org/10.34133/bmef.0312) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42756320/) | Perspective article; abstract | Read/write closed-loop framework, not clinical validation. |
