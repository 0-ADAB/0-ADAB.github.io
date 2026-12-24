---
publish: true
aliases:
  - Functional ultrasound transducer
  - fUS transducer
title: Functional Ultrasound Transducers
description: Ultrasound transmit/receive arrays for functional ultrasound brain imaging, covering acoustic-electrical conversion, acoustic interfaces, performance validation, and brain–computer interface application limits.
created: 2026-12-19T06:26:15.335Z
---

# Functional Ultrasound Transducers

> **One-sentence introduction:** A functional ultrasound transducer (functional ultrasound transducer) is acoustic-electrical conversion hardware for functional ultrasound imaging (functional ultrasound imaging, fUS/fUSI); it transmits ultrasound and receives tissue and blood backscatter echoes to provide raw signals for brain hemodynamic imaging (Macé et al., 2011, Nat. Methods; Griggs et al., 2024, Nat. Neurosci.).

## Quick Understanding

Functional ultrasound uses rapidly repeated ultrasound echo measurements, combined with multi-angle plane-wave imaging and tissue clutter suppression, to obtain power-Doppler images sensitive to blood flow in small vessels. Local hemodynamic changes related to neural activity can be characterized through these images. The transducer determines the transmittable and receivable acoustic field and acoustic frequency band, but does not directly measure neuronal action potentials, nor does it independently perform image reconstruction or brain-state identification (Macé et al., 2011, Nat. Methods; Macé et al., 2013, IEEE Trans. Ultrason. Ferroelectr. Freq. Control).

## Device Definition and Function

This node focuses on pulse-echo array probes for brain functional imaging, discussing piezoelectric linear-array transducers. Functional ultrasound is not a single transducer material or packaging standard; the same type of array can be used for other ultrasound measurements under different imaging sequences.

| Object | Function and boundary |
| --- | --- |
| Transducer element | Converts drive electrical signals into acoustic waves and converts received pressure changes into electrical signals. |
| Array probe | Composed of multiple elements, acoustic structures, interconnects, and packaging; supports spatial sampling and beam steering. |
| Transmit/receive electronics | Provide excitation, transmit/receive switching, weak-signal amplification, and digital sampling; not equivalent to the transducer. |
| Functional ultrasound imaging system | Combines probe, acquisition, beamforming, clutter filtering, and functional image computation. |
| Focused-ultrasound stimulation transducer | Mainly delivers acoustic energy to target tissue; differs from functional imaging transducers in acoustic field, operating sequence, and evaluation purpose. |

Source: (Kim & Roh, 2017, Biomed. Eng. Lett.; Macé et al., 2013, IEEE Trans. Ultrason. Ferroelectr. Freq. Control; Ultrasound Technologies, 2020, Review).

## Physical Structures and Operating Principles

### Piezoelectric Conversion and Acoustic Structure

Conventional medical arrays can use piezoelectric ceramic or piezoelectric composite as the active layer. When an electric field is applied, the inverse piezoelectric effect causes mechanical deformation of the active material; when an incident acoustic wave causes stress, the direct piezoelectric effect produces a detectable electrical signal. Elements can have independent electrodes and signal connections.

| Structure | Main responsibility |
| --- | --- |
| Piezoelectric active layer | Performs acoustic-electrical energy conversion. |
| Acoustic matching layer | Reduces acoustic impedance mismatch between active material and load, improving energy transfer. |
| Backing layer | Absorbs backward acoustic energy and suppresses ringing; its loss also affects sensitivity. |
| Kerf | Separates adjacent elements and affects mechanical crosstalk. |
| Acoustic lens | Achieves focusing in a specific direction in probes using this structure and protects the acoustic surface. |
| Electrical interconnects and packaging | Connect transmit/receive circuitry, providing structural support and necessary insulation. |

Source: (Kim & Roh, 2017, Biomed. Eng. Lett., structure section). If the internal material formulation, matching-layer thickness, and backing impedance of a specific research probe are not disclosed, they cannot be inferred from typical structures.

### Acoustic Impedance, Wavelength, and Echo Localization

For a linear acoustic wave in a homogeneous medium, acoustic impedance can be expressed as $Z=\rho c$, where $\rho$ is density (kg/m³), $c$ is sound speed (m/s), and $Z$ has units of Rayl. The impedance difference between two media affects acoustic energy reflection, so an air gap between probe and tissue significantly impedes coupling.

In an approximately homogeneous medium:

$$
\lambda=\frac{c}{f},\qquad z\simeq\frac{ct}{2}
$$

$\lambda$ is wavelength (m), $f$ is acoustic frequency (Hz), $t$ is round-trip travel time (s), and $z$ is the distance of the reflector along the propagation path (m). The distance formula assumes approximately straight-line propagation and a given sound speed, and does not include errors from skull refraction, sound-speed inhomogeneity, and multipath propagation.

Source: (Kim & Roh, 2017, Biomed. Eng. Lett.; Ultrasound Technologies, 2020, Review). Increasing frequency generally shortens wavelength, but tissue attenuation, skull propagation, and probe bandwidth also limit usable imaging depth.

### Array Geometry and Rapid Acquisition

A linear array consists of elements arranged in one dimension and can form two-dimensional images using element firing timing and receive delays. Element pitch, effective aperture, element height, and acoustic lens jointly affect beam width, sidelobes, and slice thickness. A two-dimensional matrix array can provide electronic beam steering in an additional direction, but actual volumetric imaging capability still depends on channel count and acquisition architecture (Kim & Roh, 2017, Biomed. Eng. Lett.).

Functional ultrasound often uses plane-wave transmission: one firing covers a larger imaging region, echoes from multiple elements are received, and images from different firing angles are coherently compounded. This allows adjustment between image quality and acquisition speed (Macé et al., 2013, IEEE Trans. Ultrason. Ferroelectr. Freq. Control).

### From Acoustic Echoes to Functional Signals

Repeated echoes form image sequences with high temporal sampling rate; subsequent processing suppresses clutter caused by tissue motion and computes power-Doppler signals related to blood scattering. Power Doppler is sensitive to blood-flow changes and, under specific conditions, can characterize relative cerebral blood volume changes, but does not directly give neural firing or absolute cerebral blood flow (Macé et al., 2011, Nat. Methods; Ultrasound Technologies, 2020, Review).

The acoustic center frequency, pulse repetition frequency (pulse repetition frequency, PRF), compounded image frame rate, and final functional image refresh rate must be distinguished. These are different physical quantities; an MHz-level center frequency or kHz-level echo acquisition speed cannot be used to state the actual feedback speed of a BCI.

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit | Meaning and necessary conditions |
| --- | --- | --- |
| Center frequency, bandwidth | MHz, % | Must state the frequency-band definition for pulse-echo or transmit response. |
| Element count and pitch | count, mm | Determine geometric sampling conditions; independent element count does not necessarily equal simultaneous electronic channel count. |
| Effective aperture, element height | mm | Affect lateral beam and slice thickness; need to combine with focusing conditions. |
| Electrical impedance, element crosstalk | Ω, dB | Affect circuit matching and effective spatial sampling. |
| Pulse-echo sensitivity | dB or corresponding voltage ratio | Must record reflector, distance, load, and drive conditions. |
| Axial, lateral, and slice-thickness resolution | mm or µm | Should be measured separately, stating depth and point-spread-function evaluation method. |
| Acoustic output | Pa, W, W/cm², etc. | Must state pressure definition, spatiotemporal averaging aperture, measurement location, and pulse configuration. |
| Final functional image refresh rate | Hz | Determined by the complete imaging and processing chain. |

Source: (Kim & Roh, 2017, Biomed. Eng. Lett.; Ultrasound Technologies, 2020, Review; FDA, 2026 accessed, Ultrasound Imaging).

### Representative Research Configuration: Non-Human Primate Closed-Loop Functional Ultrasound

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Array type | miniature linear array | research probe coupled to dural surface, specific commercial model not verified | research configuration | (Griggs et al., 2024, Nat. Neurosci.), Methods |
| Element count | 128 | same probe | paper-reported specification | Ibid. |
| Center frequency | 15.6 MHz | same probe | paper-reported specification | Ibid. |
| Element pitch | 0.1 mm | same probe | paper-reported specification | Ibid. |
| Functional image stream | 2 Hz | with real-time ultrafast ultrasound acquisition system | research system operating configuration | Ibid. |

The above cannot serve as independent acoustic-output, noise, or safety-certification data for the probe. The study's specific drive voltage, frequency response under load, and complete acoustic-field measurement data were not sufficiently verified in the original-text snippets obtained for this node and are not filled in.

### Evidence Boundary of Spatial Resolution

A 2020 ultrasound neurotechnology review cited a resolution estimate of approximately 100 × 100 × 300 µm³ obtained by measuring the point-spread function of particle flow in sub-wavelength channels at 15 MHz. This is a spatial-response estimate for a specific imaging scheme, not an inherent specification of all 15 MHz probes, nor does it represent single-neuron recording capability (Ultrasound Technologies, 2020, Review).

## Interfaces and Conditions of Use

- **Acoustic interface:** Requires an acoustic coupling medium suitable for the actual contact site, avoiding air gaps as much as possible. Griggs et al.'s study used ultrasound gel to couple the probe to the dura; this animal-study configuration cannot be directly regarded as a non-invasive transcranial measurement condition (Griggs et al., 2024, Nat. Neurosci.).
- **Skull and mechanical interface:** Attenuation and acoustic-field distortion from skull propagation limit brain imaging; probe position, orientation, and motion relative to brain tissue must be controlled. Whether an acoustic window is needed depends on species, skull condition, and device design (Ultrasound Technologies, 2020, Review).
- **Electrical interface:** The array connects to matched multi-channel transmit/receive electronics. Drive, impedance matching, transmit/receive switching, amplification, and sampling conditions should be determined by the specific probe and host system (Kim & Roh, 2017, Biomed. Eng. Lett.).
- **Data interface:** Distinguish raw element radio-frequency echoes, beamformed images, and processed functional images; preserving probe geometry, sequence timing, and spatial registration information helps interpret imaging results (Macé et al., 2013, IEEE Trans. Ultrason. Ferroelectr. Freq. Control).
- **Synchronization interface:** BCI studies need to align functional-image timing with behavioral tasks and feedback events; actual latency depends on acquisition window and computation chain (Griggs et al., 2024, Nat. Neurosci.).

## Relationship to Brain–Computer Interfaces

The functional ultrasound transducer serves as the acoustic acquisition frontend. Power-Doppler-based functional images can provide hemodynamic spatial features related to motor planning for brain–computer interfaces (brain–computer interface, BCI) or brain–machine interfaces (brain–machine interface, BMI).

Norman et al. (2021) used functional ultrasound for single-trial motor-intent decoding in a non-human primate study; Griggs et al. (2024) subsequently reported online closed-loop functional ultrasound BMI. The two respectively support feasibility of offline decoding and online closed-loop research; neither is a general classification-performance validation for all probes (Norman et al., 2021, Neuron; Griggs et al., 2024, Nat. Neurosci.).

Because the signal mainly relies on neurovascular coupling, high-speed acquisition cannot eliminate the temporal limits of the hemodynamic response. Acoustic resolution, functional imaging refresh rate, classification accuracy, and end-to-end control latency should be evaluated independently.

## Performance Validation and Research Evidence

### Foundational Functional Imaging Study

Macé et al. (2011) used high-speed plane-wave illumination to improve microvascular blood-flow measurement, obtaining whisker-stimulation-related cortical and thalamic responses in rats and observing spread of epilepsy-like activity. The study supports the functional ultrasound imaging principle and animal brain function recording use; it cannot establish that imaging performance is the same under complete adult human skull conditions (Macé et al., 2011, Nat. Methods, abstract).

### Motor-Intent and Closed-Loop Validation

Norman et al. (2021) used a 128-element, 15.6 MHz, 0.1 mm-pitch linear-array probe for primate recording under acoustic coupling gel. Original method snippets reported functional Doppler images updated at 1 Hz. This is that study's acquisition configuration and is not merged with the 2 Hz configuration of the later closed-loop study.

Griggs et al. (2024) used a miniature array and real-time acquisition device for closed-loop decoding studies in two monkeys during memory-guided eye-movement and other tasks. Its hardware specifications appear in the table above. The study demonstrates feasibility of online use under specific tasks and experimental interfaces; it does not prove non-invasive recording through the intact skull, long-term implantation safety, or human clinical benefit. The original-text snippets obtained for this article are insufficient to fully verify per-task accuracy and trial statistics, so no single overall accuracy is reported.

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and boundary |
| --- | --- |
| Acoustic thermal effects | Absorption of acoustic energy may cause tissue temperature rise; assess with actual pulse configuration, dwell time, and skull conditions. |
| Mechanical effects | Acoustic pressure and bubble-related effects depend on actual exposure; when contrast agents are present, safety interpretations from non-contrast conditions cannot be carried over. |
| Acoustic coupling failure | Air gaps, relative motion, and probe-pressure changes can affect echoes and functional images. |
| Skull propagation | Attenuation and distortion can reduce signal-to-noise ratio and alter spatial response; animal acoustic-window evidence is not equivalent to adult transcranial evidence. |
| Tissue clutter | Tissue motion or extravascular signals may be mixed into Doppler images and must be verified with actual filtering. |
| Invasive interface | If a cranial window or dural contact is used, risks additionally include corresponding surgery and tissue-interface risks. |

Source: (FDA, 2026 accessed, Ultrasound Imaging; Ultrasound Technologies, 2020, Review; Griggs et al., 2024, Nat. Neurosci.).

Diagnostic ultrasound safety management usually focuses on the thermal index (thermal index, TI), mechanical index (mechanical index, MI), and the as low as reasonably achievable (as low as reasonably achievable, ALARA) principle. These indices are exposure-management information, not directly measured brain-tissue temperature rise or individual risk probability. FDA's general diagnostic ultrasound description cannot replace dedicated safety evaluation for specific research-type fUS sequences, windowed interfaces, or long-term repeated exposure. This node did not verify the complete acoustic safety report or full text of dedicated standards for the corresponding equipment, and provides no general safety limits.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kim & Roh, 2017, Biomed. Eng. Lett.) | Jin Ho Kim, Yongrae Roh et al. Ultrasonic transducers for medical diagnostic imaging (authorship subject to linked original) | Biomedical Engineering Letters, 2017 | [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6208471/) | Engineering review; verified structure snippets | Array structures and types; does not prove internal construction of a specific fUS probe. |
| (Macé et al., 2011, Nat. Methods) | Emilie Macé et al. Functional ultrasound imaging of the brain | Nature Methods, 2011 | [publisher](https://www.nature.com/articles/nmeth.1641) | Original study; abstract | Rat functional ultrasound imaging and plane-wave principle. |
| (Macé et al., 2013, IEEE Trans. Ultrason. Ferroelectr. Freq. Control) | Emilie Macé et al. Functional ultrasound imaging of the brain: theory and basic principles | IEEE Transactions on Ultrasonics, Ferroelectrics, and Frequency Control, 2013 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/23475916/) | Principles study; abstract | Ultrafast plane-wave compounding imaging. |
| (Ultrasound Technologies, 2020, Review) | Ultrasound Technologies for Imaging and Modulating Neural Activity | 2020, journal full-text entry | [PMC7577369](https://pmc.ncbi.nlm.nih.gov/articles/PMC7577369/) | Specialized review; searched original-text snippets | Imaging vs. stimulation boundary, resolution, transcranial propagation, and translational challenges. |
| (Norman et al., 2021, Neuron) | Sumner L. Norman et al. Single-trial decoding of movement intentions using functional ultrasound neuroimaging | Neuron, 2021 | [DOI](https://doi.org/10.1016/j.neuron.2021.03.003) | Original study; abstract and method snippets | Primate probe configuration, 1 Hz image update, and intent decoding. |
| (Griggs et al., 2024, Nat. Neurosci.) | William S. Griggs, Sumner L. Norman et al. Decoding motor plans using a closed-loop ultrasonic brain–machine interface | Nature Neuroscience, 2024; published online 2023 | [DOI](https://doi.org/10.1038/s41593-023-01500-7) | Original study; abstract and method snippets | Online closed loop, elements, frequency, pitch, dural coupling, and refresh rate; not clinical efficacy evidence. |
| (FDA, 2026 accessed, Ultrasound Imaging) | U.S. Food and Drug Administration. Ultrasound Imaging | Official web page, accessed 2026-12-08 | [FDA](https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging) | Regulatory safety description; public content snippets | General diagnostic ultrasound safety and ALARA; not a certification for specific fUS equipment. |
