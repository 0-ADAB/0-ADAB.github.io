---
publish: true
aliases:
  - Micro-electrocorticography
  - μECoG
  - µECoG
  - High-density micro-ECoG array
  - 微型皮层脑电阵列
title: High-Density Micro-Electrocorticography Arrays (uECoG)
description: Microelectrode arrays for high-density cortical surface potential recording, covering thin-film structures, spatial sampling, active multiplexing, signal quality, human intraoperative speech decoding, and clinical translation.
created: 2026-12-19T06:26:15.272Z
---

# High-Density Micro-Electrocorticography Arrays (μECoG)

> **One-sentence introduction:** High-density micro-electrocorticography arrays (μECoG) are array hardware that use microelectrodes and smaller site spacing to collect extracellular potentials from the cortical surface, enabling dense spatial sampling of local cortical activity without needle penetration into the brain parenchyma as the recording mechanism (Viventi et al., 2011, Nat. Neurosci.; Duraivel et al., 2023, Nat. Commun.).

## Quick Understanding

Conventional clinical ECoG usually covers the brain surface with millimeter-scale contacts and larger center spacing. By shrinking electrodes and spacing, μECoG places more sites within a given area, allowing the spatial potential distribution of the same region to be measured more finely. It can use passive thin-film electrodes or be combined with local buffering and multiplexing electronics.

μECoG is neither a high-density version of scalp EEG nor a penetrating microelectrode array. Although electrodes may not enter the brain parenchyma, it remains an intracranial invasive interface with risks of surgery, tissue contact, infection, and connection. Site count, center spacing, recording area, number of channels that can be acquired simultaneously, and actual physiological spatial resolution must all be recorded separately.

## Device Definition and Function

| Object | Function and boundary |
| --- | --- |
| μECoG array | Micro recording sites densely arranged at a cortical surface interface. |
| Conventional ECoG grids and strips | Focused on clinical surface coverage and localization; need not have micron-scale sites. |
| High-density macro ECoG | Smaller pitch than conventional grids; forms a continuum with μECoG and cannot be classified by channel count alone. |
| Penetrating silicon probes and Utah arrays | Obtain local activity from electrodes inside the brain parenchyma, with different structures and tissue interfaces. |
| Passive thin-film array | Each electrode is routed by wiring to external acquisition electronics. |
| Active multiplexing array | The array contains local buffering, selection, or multiplexing electronics, reducing lead count. |
| Recording controller | Provides sampling, digitization, or data reception; specific responsibilities depend on array architecture. |
| Cortical stimulator | Manages stimulation current or voltage output; not all μECoG devices support this function. |

Source: (Viventi et al., 2011, Nat. Neurosci.; Duraivel et al., 2023, Nat. Commun.; FDA, 2025, K242618).

This node takes the structure and sampling characteristics of dense micro surface electrodes as its main knowledge boundary and does not set an unrecognized unified pitch threshold. Different papers may classify an array as micro-ECoG based on electrode area, pitch, density, or application. Specific geometry and recording location should be preserved rather than inferring identical specifications from the name. Indications, coverage geometry, and complications of conventional clinical grids and strips are maintained in the corresponding node.

## Physical Structures and Operating Principles

### Structure of Thin-Film Arrays

| Component | Role and design constraints |
| --- | --- |
| Flexible substrate | Carries electrodes and wiring; affects overall bending stiffness and tissue conformity. |
| Exposed electrode sites | Form an electrochemical measurement interface with tissue fluid and the cortical surface. |
| Thin-film interconnects | Connect sites to the headend; constrained by width, resistance, insulation, and routing density. |
| Insulation and encapsulation | Isolate nonfunctional areas and maintain site openings; thin-film encapsulation is not equivalent to a hermetic cavity. |
| Reference or auxiliary sites | Provide measurement reference or other observations; count and configuration depend on model. |
| Tail connection and strain relief | Establish connection between the array and external acquisition system, affecting conformity and mechanical load. |
| Local active circuitry (by design) | Supports buffering and multiplexing, introducing power, noise, heating, and packaging requirements. |

Liquid crystal polymer (LCP), polyimide (PI), and other flexible materials can all serve as thin-film substrates or part of an insulation system. Viventi et al. used flexible silicon nanomembrane transistors to realize an active matrix; Duraivel et al. used LCP thin-film arrays with an external Intan headend; the Layer 7-T regulatory document describes a PI substrate, platinum sites, and a PI upper layer. The three differ in materials, signal architecture, and conditions of use (Viventi et al., 2011, Nat. Neurosci.; Duraivel et al., 2023, Nat. Commun.; FDA, 2025, K242618).

### Cortical Surface Potentials and Spatial Averaging

ECoG directly measures extracellular voltage between an electrode and a reference. Signals arise from currents generated by neural activity propagating through tissue and body fluid, involving spatial superposition of many neural sources. Smaller exposed electrodes may reduce spatial averaging caused by electrode geometry, but do not mean only one neuron directly beneath is measured.

Approximating an ideal contact site as a uniform spatial averager over area $A$, one can write:

$$
v_A(t)\approx\frac{1}{A}\int_A\phi(\mathbf r,t)\,dA-v_{\mathrm{ref}}(t)
$$

where $\phi$ is surface potential (V), $A$ is site area (m²), and $v_{\mathrm{ref}}$ is reference potential (V). This model ignores electrode interfacial impedance distribution, contact boundaries, and the effect of the conducting medium on measurement; it only explains the concept of contact area and spatial averaging and cannot be used to determine actual neural source locations.

The spatial distribution of signals is also affected by sulci, gyri, tissue conductivity, reference, and recording frequency band. Subdural versus epidural position, local fluid layers, and array conformity also change signals. Increased electrode density may provide additional independent information or may add highly correlated redundant channels. Whether decoding improves must be verified with independent tasks and actual data.

### Site Pitch, Density, and Coverage

For an ideal two-dimensional square regular grid with center spacing $p$, under the boundary-free approximation, site density per unit area is:

$$
\rho_s\approx\frac{1}{p^2}
$$

If $p$ is in cm, $\rho_s$ has units of sites/cm². A 1 mm center spacing corresponds to about 100 sites/cm², while 10 mm corresponds to about 1 site/cm² (geometric examples, not product specifications). Real array edges, missing sites, irregular layouts, and manufacturer area definitions can all change actual density.

For the spatial signal of an ideal uniform grid, if it can be approximated as a band-limited function in some direction, the sampling spatial frequency is $1/p$, with a corresponding Nyquist spatial frequency of $1/(2p)$. Cortical surface potentials are usually not ideal band-limited signals, so this relationship cannot be used directly to claim physiological resolution equals twice the pitch. Electrode size and tissue conduction have already altered observable spatial information.

The effective coverage of a high-density array must consider site count, site layout, channel availability, anatomical location, and conformity together. Gaining more local observations by reducing pitch may come at the cost of coverage; increasing density while maintaining area raises wiring and data load.

### Passive and Active Matrices

Passive arrays generally need to route electrical signals from each site and then amplify and digitize at the headend. High-density interconnects can become a bottleneck for scaling arrays, including thin-line resistance, adjacent-channel capacitance, and connector size.

Active matrices use local electronics for buffering or selection, allowing a group of sites to share part of the output path. Viventi et al.'s research prototype had buffering and selection transistors in each cell, organized for acquisition in rows and columns. Local active circuitry reduces external lead count but introduces issues such as switch settling time, channel crosstalk, multiplex sampling skew, and power-supply heating.

For ideal channel-by-channel time-division multiplexing, if each output sequentially handles $M$ inputs and the multiplex slot rate is $f_m$, the sampling rate per site is approximately $f_m/M$. This relationship excludes idle slots, calibration, conversion, and settling time. Array total sampling rate, per-channel sampling rate, and true simultaneous sampling are different concepts. Multichannel timing differences require characterization in studies of fast propagating waves or phase.

### Impedance, Noise, and Signal Chain

A smaller electrode's reduced geometric area may raise electrode interfacial impedance, but rough surfaces, metallization, and electrochemical properties alter the effective area. Electrode impedance is generally frequency-dependent. High-impedance sites, together with amplifier input capacitance, interconnect parasitics, and reference circuitry, determine signal fidelity.

For a simplified single-ended linear voltage-source model:

$$
H(f)=\frac{Z_{\mathrm{in}}(f)}{Z_s(f)+Z_{\mathrm{in}}(f)}
$$

where $Z_s$ is equivalent source impedance, $Z_{\mathrm{in}}$ is input load impedance (Ω), and $H$ is a dimensionless transfer ratio. Real multichannel differential acquisition is more complex. Impedance data at 1 kHz alone are insufficient to compute signal-to-noise ratio across all frequency bands.

High-gamma activity in cortical signals can be used in motor, sensory, and speech-related research. High-gamma power, spike-band energy, evoked signal-to-noise ratio (ESNR), and circuit input-referred noise are different metrics. The speech-related HG in Duraivel et al.'s study used a 70–150 Hz analysis band; this cannot be used to define the analog band of all μECoG hardware as that range.

### Data Load and Synchronization

When $N$ channels are sampled at $f_s$ (S/s) per channel and each sample is represented by $b$ bits, the pure sample data rate is:

$$
R_{\mathrm{raw}}=Nf_sb
$$

in bit/s. Assuming 1,024 channels, 2 kS/s, and 16 bit, the computed value is 32.768 Mbit/s; this example does not represent the actual sampling configuration of Layer 7-T or other products. Timestamps, packaging, file formats, and transport protocols may increase actual data volume.

Large-scale surface sampling requires precise preservation of electrode mapping and time base. When recording propagation of cortical activity, multiplex skew, acquisition filtering, and incorrect site coordinates can produce spurious spatial propagation. Continuous color maps shown by software smoothing or interpolation do not mean every pixel has an independent measured electrode.

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions |
| --- | --- | --- |
| Site count and recording channels | count | Distinguish physical sites, routed leads, and simultaneous sampling capability. |
| Site size and exposed area | µm, µm² | Distinguish outer diameter, opening, and effective electrochemical area. |
| Pitch, density, and area | µm, sites/cm², mm² | Specify center distance, area definition, and missing sites. |
| Substrate and total thickness | µm | Describe material, layer count, packaging, and connection region separately. |
| Bending stiffness and mechanical reliability | N·m², etc. | Structure, bending direction, wet state, and cycling conditions. |
| Electrode impedance and crosstalk | Ω, dB | Frequency, medium, reference, channel, and aging state. |
| Sampling and analog bandwidth | S/s, Hz | Distinguish multiplexing, front-end filtering, and stored data. |
| Input-referred noise | µV RMS | Recording band and whether electrode noise is included. |
| Power consumption and thermal behavior | W, °C | Especially important for active devices. |
| Spatial and neural signal metrics | correlation, ESNR, decoding metrics | Depend on actual task, reference, and analysis method. |

### 2011 Active Flexible Matrix Prototype

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Site/transistor count | 360/720 | 2 transistors per cell | Research structure | Viventi et al., 2011, Nat. Neurosci. |
| Site size | 300×300 µm | Figure 1 prototype | Research geometry | Ibid. |
| Center spacing | 500 µm | Same prototype | Research geometry | Ibid. |
| Coverage | 10×9 mm | Area reported by authors | Research structure | Ibid. |
| Total thickness | 25 µm | Optimized thin-film structure | Research specification | Ibid. |
| Sampling performance | >10 kS/s | 360-channel design described in paper | Research-reported value | Ibid. |
| Lead count | about 9-fold reduction versus independent leads | Corresponding multiplex architecture | Research-reported value | Ibid. |

The paper proposed scalability to 25,600 electrodes, which is not equal to having completed actual chronic recording at that count. This table is limited to the prototype validated in the original study and does not treat it as a product or human authorization.

### Human LCP Thin-Film Arrays

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Channel count | 128 | 8×16 array used in S1–S3 | Research configuration | Duraivel et al., 2023, Nat. Commun. |
| Site diameter and pitch | 200 µm, 1.33 mm | Same array | Research geometry | Ibid. |
| Channel count | 256 | Array used in S4 | Research configuration | Ibid. |
| Site diameter and pitch | 200 µm, 1.72 mm | 256-channel version | Research geometry | Ibid. |
| Site density | 34–57 sites/cm² | Two μECoG configurations in the paper | Research-reported value | Ibid. |
| Acquisition front end | Custom headend with Intan RHD chip | Paper Methods | Research structure | Ibid. |

The paper describes the 256-channel array as a 12×22 layout, while the full rectangular product is 264; this article retains the reported 256 channels and actual center spacing and does not assume every grid position has a site. No complete pad mapping was obtained, so missing positions are not fabricated. The device is a custom noncommercial research array.

### 1,024-Channel Thin-Film Array and Layer 7-T

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Array scale | 1,024 channels | Hettick et al. research prototype | Research configuration | Hettick et al., 2026, Nat. Biomed. Eng. |
| Fabrication yield | 91% | 1,024-channel array in the study | Research measurement | Ibid. |
| Fabrication yield | >93% | 529-channel array in the study | Research measurement | Ibid. |
| Electrode count | 1,024 | Layer 7-T, K242618 regulatory document | Product structure | FDA, 2025, K242618 |
| Interconnect | 16 striplines, 64 paths each | 6th PDF page of same-model document | Product structure | Ibid. |
| Materials | PI, platinum sites | Same-model document | Product structure | Ibid. |
| Device type | Passive, no wireless function | Same-model document | Regulatory material | Ibid. |
| Duration of use | temporary use, less than 30 days | US 510(k) label | Regulatory scope | Ibid. |

Fabrication yield is not equal to clinical recording success rate. Research prototype geometry, materials, and performance cannot be automatically transferred to an approved model; the PCB connection part of Layer 7-T is called a headstage in the document, but the device as a whole is passive and should not be miswritten as having an integrated ADC or wireless system.

## Interfaces and Conditions of Use

- Tissue interface: Record subdural/epidural position, actual coverage, and contact state; do not equate no penetration with no surgical risk.
- Electrical interface: Specify passive/active structure, reference, routed channels, external headend inputs, and matched acquisition controller.
- Spatial interface: Preserve actual site coordinates, array deformation, localization method, and image registration error; actual brain region cannot be inferred from a nominal rectangular grid alone.
- Data interface: Preserve per-channel sampling rate, filtering, timestamps, bad channels, multiplex timing, and calibration; avoid displayed interpolation being interpreted as actual data.
- Combined recording and stimulation: If a model allows stimulation, electrode interface, output device, and recovery of recording must still be verified separately; safe stimulation capability cannot be derived from electrode count.
- Safety and maintenance: Confirm duration of use, sterility, connections, MRI, and other compatibility according to the specific approved protocol and device label; do not perform unverified reuse or modification.

## Relationship to Brain–Computer Interfaces

μECoG can be used in research on surface neural population coding and is especially suitable for analyzing speech, motor, and sensory activity changes between adjacent cortical regions. Compared with penetrating recordings, its direct observables and distribution of spatial information differ and cannot be compared simply by channel count.

For speech BCI, high-density surface arrays may observe articulator-related activity more finely, but the system still needs training, feature estimation, decoding, and output. Syllable repetition in patients who can speak normally during surgery is not the same task as long-term attempted speech control in patients with aphasia or anarthria. Offline phoneme classification, real-time text generation, word error rate, and autonomous communication in daily life require different evidence.

## Performance Validation and Research Evidence

### Animal Validation of Flexible Active Matrix

Viventi et al. (2011) obtained sleep spindles, single-trial visually evoked responses, and experimental epilepsy-related electrical activity from the cat brain surface, observing complex spatial propagation patterns. The study shows that an active dense matrix can observe local spatiotemporal activity; it is not validation of long-term human implantation, nor a general proof that all electrodes sample independently and simultaneously.

### 2023 Human Intraoperative Speech Decoding

Duraivel et al. conducted an intraoperative μECoG study in 4 patients with normal speech and compared it with data from 11 other epilepsy patients using traditional intracranial recordings. Paper Figure 4c gives four-class vowel results.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| μECoG four-class accuracy | 71% | 4 participants, first-position vowel | Research result | Duraivel et al., 2023, Nat. Commun. |
| Conventional ECoG accuracy | 36.7% | 4 control-data participants | Research result | Ibid. |
| SEEG accuracy | 36.5% | 7 control-data participants | Research result | Ibid. |
| Random baseline | 25% | Four classes | Research baseline | Ibid. |
| Median HG ESNR | 2.9 dB / 1.2 dB | μECoG / standard intracranial recording | Research result | Ibid. |

The comparison groups are not randomized same-patient array swaps; disease type, recording environment, and array coverage differ. The difference between 71% and 36.7% is 34.3 percentage points; the 35% improvement stated in the paper abstract should not be misread as a relative growth rate. The ESNR difference is 1.7 dB and does not mean electronic circuit noise was reduced by the same magnitude. The paper also includes spatial downsampling and simulated contact-area analyses; these analyses must not all be treated as actual array-swap experiments.

### 1,024-Site Human Intraoperative Mapping

Konrad et al. (2025) reported 8 patients undergoing brain-tumor-related surgery, 4 for sensory-evoked-potential-related motor area mapping and 4 for awake language mapping. The study reported phase-reversal localization performance at the 0.4 mm scale and observed language-related beta activity. This is specific intraoperative mapping evidence; 0.4 mm must not be generalized as absolute spatial resolution for any brain region or signal (Konrad et al., 2025, J. Neural Eng.).

Hettick et al.'s paper was online in 2025 and published in the 2026 volume, including pig, cadaver, and 5 human intraoperative studies. Animal chronic tissue observation was 42 days; it must not be written as 42-day human chronic implantation. Several authors had employment, consultancy, or equity relationships with the developing company, and this should be preserved when evaluating independence (Hettick et al., 2026, Nat. Biomed. Eng.). Whether the two clinical series overlap was not fully verified and should not be accumulated as 13 independent participants.

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and evidence boundary |
| --- | --- |
| Intracranial surgical risk | No penetrating needles does not mean noninvasive or noninjurious. |
| Conformity, migration, and local load | Affect signal quality and tissue state; flexibility is not a safety guarantee. |
| Thin-film insulation and interconnect degradation | Can cause leakage, crosstalk, open circuits, and recording attenuation. |
| High-density channel mismatch | Site impedance, front-end performance, bad channels, and configuration differences need separate records. |
| Active electronics thermal load | Depends on local power, packaging, and tissue environment. |
| Artifacts and localization error | Acoustic, movement, electromagnetic, and misregistration effects can influence neural interpretation. |
| Clinical extrapolation | Intraoperative short recordings, animal chronic studies, and long-term clinical BCI are not the same level of evidence. |

On March 30, 2025, the FDA made a 510(k) substantial equivalence decision for Layer 7-T, with a scope of temporary (less than 30 days) cortical surface recording, monitoring, and stimulation. The official summary also notes single use, no MRI compatibility, and use in professional medical settings. This node verified PDF pages 4 and 6 of the regulatory original; this authorization must not be written as approval for long-term fully implanted BCI on the market (FDA, 2025, K242618). Other research devices may not borrow this authorization.

Complete long-term safety and reliability reports for all research arrays were not obtained; this article does not provide procedures for implantation, removal, stimulation configuration, or device modification.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Viventi et al., 2011, Nat. Neurosci. | Jonathan Viventi et al. Flexible, foldable, actively multiplexed, high-density electrode array for mapping brain activity in vivo | Nature Neuroscience 14, 1599–1605 | [DOI](https://doi.org/10.1038/nn.2973) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3235709/) | Device and animal study; body | Active matrix, geometry, multiplexing, and spatial recording. |
| Duraivel et al., 2023, Nat. Commun. | Suseendrakumar Duraivel et al. High-resolution neural recordings improve the accuracy of speech decoding | Nature Communications 14, 6938 | [DOI](https://doi.org/10.1038/s41467-023-42555-1) | Human study; body and figures | LCP array, ESNR, phoneme classification, cross-group comparison limits. |
| Konrad et al., 2025, J. Neural Eng. | Peter Konrad et al. First-in-human experience performing high-resolution cortical mapping using a novel microelectrode array containing 1024 electrodes | Journal of Neural Engineering 22(2), 2025 | [DOI](https://doi.org/10.1088/1741-2552/adaeed) | Human intraoperative study; abstract | 8 mapping cases and specific spatial performance. |
| Hettick et al., 2026, Nat. Biomed. Eng. | Mark Hettick et al. Minimally invasive implantation of scalable high-density cortical microelectrode arrays for multimodal neural decoding and stimulation | Nature Biomedical Engineering 10, 1206–1221; online 2025-10-02, 2026 volume | [DOI](https://doi.org/10.1038/s41551-025-01501-w) | Device, animal, and human study; abstract and body excerpts | Yield, 42-day animal observation, 5 intraoperative cases, conflicts of interest. |
| FDA, 2025, K242618 | FDA. Layer 7-T, K242618 | 2025-03-30; 510(k) original PDF pages 4 and 6 | [FDA document](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242618.pdf) · [Database](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K242618) | Regulatory document; page images verified | 1,024 sites, passive structure, temporary indication, and MRI limits. |
