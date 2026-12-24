---
publish: true
aliases:
  - MRI magnets and radiofrequency coils
  - MRI 主磁体与 RF 线圈
title: MRI Magnets and Radiofrequency Coils
description: Physical structure, measurement principles, performance metrics, and brain–computer interface boundaries of the main magnet and radiofrequency transmit/receive coils of magnetic resonance imaging.
created: 2026-12-19T06:26:15.324Z
---

# MRI Magnets and Radiofrequency Coils

> **One-sentence introduction:** The main magnet of magnetic resonance imaging (magnetic resonance imaging, MRI) establishes the static magnetic field, while radiofrequency coils (radiofrequency coil, RF coil) are responsible for exciting nuclear spin magnetization and/or receiving the magnetic resonance signal; the two are the core hardware for the generation and acquisition of magnetic resonance signals (Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging).

## Quick Understanding

In conventional proton MRI, once the body enters the main field, hydrogen nuclei form a net magnetization; an RF transmit coil applies an alternating magnetic field that tips the net magnetization away from equilibrium. The precessing transverse magnetization then induces a signal in the receive coil. Gradient coils additionally provide the field variations needed for spatial encoding, while receive electronics and a computer handle acquisition and image reconstruction (Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging; Gruber et al., 2018, J. Magn. Reson. Imaging).

In functional magnetic resonance imaging (functional MRI, fMRI), this hardware is used to acquire magnetic resonance images that reflect brain-function-related changes, rather than to directly measure neuronal electrical activity.

## Device Definition and Function

This node discusses the two hardware classes of the main magnet and radiofrequency coils for human MRI, focusing on brain imaging applications, without specifying commercial models and without attributing the performance of a whole scanner to a single device.

| Device | Main function |
| --- | --- |
| Main magnet | Generates a static magnetic field $B_0$ with specified strength, spatial uniformity, and temporal stability. |
| RF transmit coil (transmit coil, Tx coil) | Generates the RF magnetic field for nuclear magnetic resonance excitation, whose effective rotating component is denoted $B_1^+$. |
| RF receive coil (receive coil, Rx coil) | Receives the magnetic resonance signal produced by precessing magnetization. |
| Transmit/receive coil (transmit/receive coil, Tx/Rx coil) | One coil performing both transmit and receive functions, requiring appropriate T/R switching and protection design. |
| Gradient coil | Generates time-varying magnetic fields with specified spatial gradients for spatial encoding; not an RF coil discussed in this node. |
| Shim system | Compensates static-field spatial nonuniformity, using passive magnetic material or active shim coils. |

Source: (Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging; Gruber et al., 2018, J. Magn. Reson. Imaging; Marques et al., 2019, J. Magn. Reson. Imaging).

## Physical Structures and Operating Principles

### Main Magnet

MRI main magnets can be divided into the following categories by how the static field is generated. Actual geometry, cooling method, and field strength depend on the specific design (Marques et al., 2019, J. Magn. Reson. Imaging).

| Type | Physical structure and working method | Engineering constraints |
| --- | --- | --- |
| Superconducting magnet | Uses superconducting windings at cryogenic temperature to carry current; conventional high-field human systems mostly use cylindrical magnets. | Requires cryogenic maintenance and quench protection; cooling and helium management requirements vary by magnet design. |
| Permanent magnet | Uses permanent magnetic material and a corresponding magnetic circuit to generate the static field. | Does not rely on continuous excitation current; must handle magnet mass, temperature stability, and field uniformity. |
| Resistive magnet | Generates the field from continuous current in ordinary conducting windings. | Has resistive losses and requires power supply and heat dissipation. |

A superconducting magnet may have a cryostat, cooling system, and shielding structure to limit fringe fields; not all magnets have the same liquid-helium inventory or venting structure. Main-magnet design and shimming together affect field uniformity in the target imaging region; after the patient enters, susceptibility differences in tissue introduce additional local field variation (Marques et al., 2019, J. Magn. Reson. Imaging; Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging).

### Static Field and Resonance Frequency

For a given nuclear species, the Larmor frequency (Larmor frequency) is related to the local static field strength:

$$
f_0=\frac{|\gamma|}{2\pi}B_0
$$

where $f_0$ is the resonance frequency (Hz), $\gamma$ is the gyromagnetic ratio (gyromagnetic ratio, rad·s⁻¹·T⁻¹), and $B_0$ is the static field strength (T). This relation describes nuclear spin precession in an ideal static field; actual resonance frequency is also affected by local field and chemical environment. The operating frequency of an RF coil must match the target nuclear species and actual field strength (Gruber et al., 2018, J. Magn. Reson. Imaging).

Conventional human MRI mainly targets protons; RF coils for different field strengths or nuclear species cannot be interchanged merely on the basis of similar appearance or connectors.

### RF Coil Structure and Electromagnetic Coupling

A common receive unit contains a conductive loop, tuning capacitor, matching circuit, and preamplifier interface. Receive-only coils usually also include detuning circuitry to reduce coupling during transmission. Actual coils may use other resonator structures and are not all simple loops.

During RF transmission, current produces an alternating magnetic field that excites the net magnetization; during reception, transverse magnetization changes induce a voltage. The weak received signal is preamplified, frequency-converted, and digitally acquired before reconstruction. Tuning (tuning) sets the appropriate resonant frequency, while matching (matching) satisfies RF power-transfer or receive-noise optimization requirements; the two must not be confused (Gruber et al., 2018, J. Magn. Reson. Imaging).

### Typical RF Coil Structures

| Structure | Characteristics and use |
| --- | --- |
| Volume coil | Surrounds the target region; the birdcage coil (birdcage coil) is a typical structure that can provide fairly uniform RF excitation. |
| Surface coil | Placed close to target tissue, with higher local receive sensitivity that usually decreases with distance. |
| Phased-array coil | Multiple receive elements cover the target region, using each element's spatial sensitivity profile for signal combination and parallel imaging. |
| Parallel transmit coil (parallel transmit coil, pTx coil) | Multiple transmit channels provide separately controllable RF excitation, offering extra degrees of freedom to improve excitation uniformity while increasing safety-assessment and control requirements. |

Source: (Gruber et al., 2018, J. Magn. Reson. Imaging; Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging).

Head receive arrays often use multi-element structures adapted to head shape. Electromagnetic coupling between adjacent elements can affect noise and sensitivity; design can reduce its impact through geometric overlap and preamplifier decoupling (Gruber et al., 2018, J. Magn. Reson. Imaging).

## Key Technical Specifications and Performance

### Evaluation Metrics for Main Magnet and RF Coils

| Device | Parameter or metric | Unit and explanation |
| --- | --- | --- |
| Main magnet | Static field strength | T; affects nuclear magnetization and operating frequency, not equivalent to gradient field strength. |
| Main magnet | Field uniformity | ppm; state the specified diameter spherical volume (diameter spherical volume, DSV), load, and peak-to-peak or RMS statistical definition. |
| Main magnet | Temporal stability | e.g. ppm/h; describes field drift over a specified time and environment. |
| Main magnet | Bore, fringe field | cm, T or mT; affect subject space and environmental safety layout respectively. |
| RF coil | Operating frequency | MHz; matched to nuclear species and actual field strength. |
| RF coil | Transmit efficiency, excitation uniformity | Can be evaluated as $B_1^+$ per square root of input power (µT/√W) and its spatial distribution; record load and power reference location. |
| RF coil | Receive sensitivity, signal-to-noise ratio (signal-to-noise ratio, SNR) | State spatial location, load, sequence, bandwidth, and calculation method. |
| RF coil | Quality factor (quality factor, Q) | dimensionless; reflects resonant loss, distinguishing loaded from unloaded. |
| RF coil | Channel count, coupling | Channel count is a number; coupling can be evaluated by scattering parameters (S-parameters, dB); number of array elements does not necessarily equal number of simultaneously independent acquisition channels. |
| RF coil | Geometry factor (geometry factor, g-factor) | dimensionless; reflects extra noise amplification in parallel-imaging reconstruction, depending on acceleration direction, factor, and array geometry. |

Source: (Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging; Gruber et al., 2018, J. Magn. Reson. Imaging). The above metrics are not general acceptance thresholds.

### Representative Commercial Configuration

The following parameters come from the official Siemens Healthineers MAGNETOM Prisma product webpage and serve only to illustrate how real equipment specifications are expressed; they are not merged with the research prototype described below as the same device. The public page does not provide the complete hardware revision number, test protocol, and serial number needed for this node.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Main field strength | 3 T | MAGNETOM Prisma | manufacturer nominal | (Siemens Healthineers, consulted 2026, MAGNETOM Prisma) |
| Helium management | zero helium boil-off | same model; public webpage does not list abnormal conditions | manufacturer design statement | Ibid. |
| Independent RF receive channels | 48 or 64 | Tim 4G receive architecture, configuration-dependent | manufacturer nominal | Ibid. |
| Head/neck coil | Head/Neck 64 | head/neck application configuration shown on official page | manufacturer model name, not number of channels actually enabled for brain region | Ibid. |

A zero helium boil-off design statement cannot be interpreted as "no liquid helium" or "no quench risk"; nominal information on a product webpage is not independent performance verification.

## Interfaces and Conditions of Use

- **Magnet and environmental interface:** Magnet installation must consider fringe fields, surrounding equipment, shimming, and MR-environment access control. Superconducting systems must also meet the cooling and abnormal-condition handling requirements specified by their design (Marques et al., 2019, J. Magn. Reson. Imaging; FDA, consulted 2026, Benefits and Risks).
- **Mechanical and human interface:** Head coils must fit the target region and fixation method; receive arrays close to target tissue can improve local sensitivity but must balance comfort, subject space, and safety isolation. Device-required padding must not be removed solely to increase sensitivity (Gruber et al., 2018, J. Magn. Reson. Imaging; FDA, consulted 2026, Benefits and Risks).
- **Electrical interface:** The transmit side works with RF power amplifiers and tuning/matching networks; the receive side works with low-noise amplification, detuning control, and receive electronics. Specific connectors, bias conditions, protection circuits, and licensed configurations should follow the corresponding model's technical documentation (Gruber et al., 2018, J. Magn. Reson. Imaging).
- **EMC and data interface:** RF interference and array coupling must be controlled. Multi-channel receive signals are acquired by the scanner and undergo image reconstruction; coil spatial sensitivity is important information for parallel imaging. Reconstructed images and raw receive data belong to different processing stages (Gruber et al., 2018, J. Magn. Reson. Imaging).

## Relationship to Brain–Computer Interfaces

Real-time functional magnetic resonance imaging (real-time fMRI, rtfMRI) can analyze acquired data during an experiment and convert blood oxygen level dependent (blood oxygen level dependent, BOLD) responses into feedback for brain–computer interface (brain–computer interface, BCI) and neurofeedback (neurofeedback) research (Weiskopf, 2012, NeuroImage).

The main magnet determines static-field conditions, and the head RF coil affects the sensitivity and spatial coverage of measurable magnetic resonance signals. BOLD imaging still relies on gradient encoding, imaging sequences, image reconstruction, and downstream analysis; the magnet and coil themselves do not perform brain-state decoding.

BOLD is a hemodynamic correlate of neural activity, not a direct electrophysiological recording. Increasing static field strength, receive channel count, or image SNR does not by itself prove improved real-time decoding accuracy, feedback latency, or clinical efficacy (Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging; Weiskopf, 2012, NeuroImage). MRI-compatible stimulation and response devices must also meet the actual safety conditions of the MR environment.

## Performance Validation and Research Evidence

### 3 T, 32-Channel Head Receive Array Prototype

Wiggins et al. (2006) developed a head-conforming 32-channel receive-only phased-array coil using mutually overlapping circular elements and evaluated SNR and noise amplification in accelerated imaging with phantoms and human imaging.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Static field | 3 T | 32-channel research prototype | research configuration | (Wiggins et al., 2006, Magn. Reson. Med.) |
| Receive channel count | 32 | receive-only array | research configuration | Ibid. |
| Cortical SNR ratio | up to 3.5× | relative to a larger commercial 8-channel head coil | research measurement | Ibid. |
| Corpus-callosum SNR ratio | 1.4× | same comparator | research measurement | Ibid. |
| Peak g-factor relative value | 59% | fourfold acceleration, relative to 8-channel array | research measurement | Ibid. |
| Peak g-factor relative value | 26% | fivefold acceleration, relative to 8-channel array | research measurement | Ibid. |

Evidence boundary: this node verified the original paper's PubMed abstract and bibliographic information. The abstract does not provide all samples, sequences, bandwidths, acceleration directions, and complete measurement details, so these parameters are not filled in. The comparators differ in size, so the gain cannot be attributed entirely to channel count, and local SNR ratios cannot be generalized to whole brain, other coils, or BCI classification performance. This study is a development team's validation of its own prototype, not independent product certification.

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and applicable boundary |
| --- | --- |
| Static-field attraction and torque | Ferromagnetic objects may be displaced and cause injury; implants may also experience force. A continuously energized superconducting magnet must not be considered field-free simply because scanning has stopped (FDA, consulted 2026, Benefits and Risks). |
| Cryogenic system and quench | A superconducting winding losing superconductivity involves release of stored magnetic energy; helium-containing systems must also consider coolant and abnormal venting risks. Specific protection and handling depend on magnet construction (Marques et al., 2019, J. Magn. Reson. Imaging). |
| RF heating and burns | RF electric fields can cause tissue energy absorption; conductive objects or implant leads can introduce local heating; use must follow applicable device and accessory safety conditions (FDA, consulted 2026, Benefits and Risks). |
| RF coupling and failure | Receive coils require appropriate protection during transmission; detuning failure, abnormal coupling, or component loss can affect safety and signal quality (Gruber et al., 2018, J. Magn. Reson. Imaging). |
| High-field excitation nonuniformity | At higher operating frequencies, the in-body RF field distribution may become more nonuniform, producing regional signal differences; higher field strength does not guarantee improved image quality in all brain regions (Gruber et al., 2018, J. Magn. Reson. Imaging). |
| Other equipment and implants | Magnetic fields and RF energy can cause device displacement, heating, malfunction, or image artifacts; check the actual model's MR Safe, MR Conditional, or MR Unsafe labeling and applicable conditions (FDA, consulted 2026, Benefits and Risks). |

Gradient-switching-related acoustic noise and peripheral nerve stimulation are also MRI system safety issues but cannot be attributed to the same physical mechanisms as the main magnet or RF coil (FDA, consulted 2026, Benefits and Risks).

### RF Exposure and Safety Standards

The specific absorption rate (specific absorption rate, SAR) expresses the rate of RF power absorbed per unit mass, in W/kg. Whole-body average SAR alone cannot describe all local heating situations; coil type, body load, and conductive accessories must be included in safety assessment (Gruber et al., 2018, J. Magn. Reson. Imaging; FDA, consulted 2026, Benefits and Risks).

IEC 60601-2-33:2022 is the particular standard for basic safety and essential performance of medical magnetic resonance equipment. The IEC official page states that its November 2025 amendment incorporates two interpretation sheets from 2023 and 2025 (IEC, 2022/2025 amendment, IEC 60601-2-33).

This node verifies only the standard's public description; the full standard text was not obtained, so specific SAR limits, operating-mode criteria, or acceptance test procedures are not listed, nor is any specific magnet, RF coil, or research accessory judged to comply with the standard on that basis.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Moser et al., 2009, Eur. J. Nucl. Med. Mol. Imaging) | Ewald Moser, Andreas Stadlbauer, Christian Windischberger, Harald H. Quick, Mark E. Ladd. Magnetic resonance imaging methodology | European Journal of Nuclear Medicine and Molecular Imaging, 36, 30–41; published online 2008 | [DOI](https://doi.org/10.1007/s00259-008-0938-3) | Methodology review; relevant webpage text verified | Hardware sections and Fig. 1; supports three magnet types and hardware responsibilities; its historical market description is not adopted as a current market conclusion. The publication page also lists a corrigendum whose full text was not verified. |
| (Gruber et al., 2018, J. Magn. Reson. Imaging) | Bernhard Gruber et al. RF coils: A practical guide for nonphysicists | Journal of Magnetic Resonance Imaging, 2018 | [DOI](https://doi.org/10.1002/jmri.26187) | RF hardware review; relevant publisher webpage text verified | Transmit/receive, resonance matching, coil structures, decoupling, SNR, and high-field limits; not proof of specific model specifications. |
| (Marques et al., 2019, J. Magn. Reson. Imaging) | José P. Marques, Frank F. J. Simonis, Andrew G. Webb. Low-field MRI: An MR physics perspective | Journal of Magnetic Resonance Imaging, 2019 | [DOI](https://doi.org/10.1002/jmri.26637) | Physics and hardware review; relevant publisher webpage text verified | Magnet design, cooling, and low-field engineering conditions; low-field classifications and historical product information in the paper are not treated as current unified norms. |
| (Siemens Healthineers, consulted 2026, MAGNETOM Prisma) | Siemens Healthineers. MAGNETOM Prisma | Official product webpage; consulted 2026-12-08 | [official product page](https://www.siemens-healthineers.com/magnetic-resonance-imaging/3t-mri-scanner/magnetom-prisma) | Manufacturer technical introduction; webpage verified | Features & Benefits, Clinical Use; supports nominal field strength, helium management, receive architecture, and coil names; not independent testing. |
| (Wiggins et al., 2006, Magn. Reson. Med.) | G. C. Wiggins, C. Triantafyllou, A. Potthast, A. Reykowski, M. Nittka, L. L. Wald. 32-channel 3 Tesla receive-only phased-array head coil with soccer-ball element geometry | Magnetic Resonance in Medicine, 56(1), 216–223 | [DOI](https://doi.org/10.1002/mrm.20925) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/16767762/) | Original hardware study; abstract verified | Supports prototype configuration and reported SNR and relative g-factor results; full-text test details not verified. |
| (Weiskopf, 2012, NeuroImage) | Nikolaus Weiskopf. Real-time fMRI and its application to neurofeedback | NeuroImage, 62(2), 682–692 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.10.009) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/22019880/) | Review; abstract verified | Supports BCI and BOLD neurofeedback uses of real-time fMRI; not used to prove clinical efficacy. |
| (FDA, consulted 2026, Benefits and Risks) | U.S. Food and Drug Administration. MRI: Benefits and Risks | FDA official webpage; consulted 2026-12-08 | [official webpage](https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks) | Regulatory safety statement; webpage text verified | Risks, medical-device risks in the MR environment; does not replace specific device safety labeling. |
| (IEC, 2022/2025 amendment, IEC 60601-2-33) | International Electrotechnical Commission. Medical electrical equipment — Part 2-33: Particular requirements for the basic safety and essential performance of magnetic resonance equipment for medical diagnosis | IEC 60601-2-33:2022, 4th edition; 2025-11 amendment | [IEC official page](https://webstore.iec.ch/en/publication/67211) | Formal standard; only public version and scope verified | Basic safety and essential performance requirements for medical MR equipment; paid full text and specific clauses not verified. |
