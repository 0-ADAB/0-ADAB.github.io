---
publish: true
type: hardware
title: Utah Microelectrode Arrays
description: The historical structure of three-dimensional penetrating silicon microelectrode arrays, tip interfaces, interconnects and recording performance, human BrainGate studies, chronic reliability, and regulatory boundaries.
aliases:
- Utah electrode array
- UEA
- Utah microelectrode array
- Utah Array
- Utah microelectrode array
review_status: needs_review
agent: GPT-6.2
---

# Utah Microelectrode Arrays

> **In one sentence:** The Utah microelectrode array (Utah electrode array, UEA) is a class of three-dimensional penetrating silicon microelectrode arrays supported by a common substrate, establishing an extracellular electrical interface with cortical tissue through individual needle-tip electrodes, and has been used in long-term invasive brain–computer interface research (Campbell et al., 1991, IEEE TBME; Hahn et al., 2026, Nat. Med.).

## Quick understanding

The classic Utah array resembles a two-dimensional matrix of many tiny silicon needles. The needles extend from a common substrate into tissue, and the effective recording region of an electrode is typically near the needle tip. Potentials at different tips can be routed out independently through wires, amplified by low-noise circuitry, sampled, and then used for analysis of spiking activity, local field potentials (LFP), and neural population features. Unlike Michigan-type probes, which place multiple depth sites along a single silicon shank, the classic Utah array mainly places penetrating needles at multiple lateral positions.

The number of physical needles, connectable contacts, simultaneously acquired channels, the proportion of electrodes with detectable spikes, and the number of separable neurons are different metrics. The classic 10×10 geometry contains 100 needle positions, while the arrays used in the BrainGate study are 96-channel; one cannot assume that each needle necessarily yields one stable single-neuron recording, nor treat the total channel count of a multi-array system as the needle count of a single array (Jones et al., 1992, Ann. Biomed. Eng.; Hahn et al., 2026, Nat. Med.).

## Device definition and function

| Object | Function and boundary |
| --- | --- |
| Classic Utah array | A three-dimensional parallel matrix of silicon needles, typically with recording or stimulation sites at the tips. |
| Utah Slant Array | A related variant with graded needle lengths, often used in peripheral nerve research; not equivalent to a standard equal-length cortical array. |
| Michigan-type silicon probe | A planar thin-film microfabricated probe shank that can place multiple depth sites on the same shank. |
| Neuropixels | A high-density silicon probe family integrating channel-selection and digitization electronics. |
| ECoG and µECoG | Record potentials mainly on the cortical surface, without penetrating needles into brain parenchyma as the measurement mechanism. |
| Percutaneous connection base | Connects the array's lead wires to external equipment; it is not the array itself. |
| Recording headstage, ADC, and stimulator | Perform amplification, sampling, or stimulation output; not automatically implemented by a passive array. |

Source: (Campbell et al., 1991, IEEE TBME; Jones et al., 1992, Ann. Biomed. Eng.; Blackrock, accessed 2026, Utah Array; NIH, accessed 2026, Devices & Support).

This article focuses on the classic intracortical Utah array and its research/clinical translation versions; peripheral slanted-needle arrays, acquisition controllers, and complete implanted neuroprostheses should be maintained separately. Custom geometries and material options of a product family cannot serve as specifications of a single fixed model.

### Technical evolution

In 1991 Campbell et al. published a silicon-based three-dimensional array process, using semiconductor materials and three-dimensional microfabrication to realize individually conductive needle structures. In 1992 Jones et al. further reported a glass/silicon composite substrate array. Although the two share a technical lineage, their insulation and packaging systems differ; early prototypes and current commercial products should not be regarded as completely identical in materials. Subsequent long-term animal electrophysiology and human clinical feasibility studies established evidence of multi-year recording and neural control; that evidence is attached to the specific implantation and recording systems of each study.

## Physical structure and operating principle

### Three-dimensional microfabricated structure

| Component | Role and constraint |
| --- | --- |
| Common substrate | Maintains needle-array positions and bears assembly and connection loads. |
| Conductive silicon needles | Form slender conductive structures entering tissue; their morphology and material affect mechanical reliability. |
| Tip metallization | Forms the exposed electrochemical interface; materials such as platinum or iridium oxide have different interface properties. |
| Shank-side and substrate insulation | Limits current paths in non-target regions, preventing inter-needle short circuits and leakage. |
| Glass insulation and separation structures | Establish electrical isolation of different needles in the relevant processes; not all early versions are the same. |
| Backside bond pads and wire bundle | Connect channels to external or implanted electronics while introducing mechanical and electrical constraints. |
| Reference and ground paths | Define measurement potential relationships; the specific reference location and grounding scheme depend on the system. |

The 1991 prototype used conductive silicon regions, mechanical and chemical micromachining, tip metallization, and polyimide coating; the 1992 study described a glass/silicon composite substrate. Modern Blackrock product pages additionally list Parylene-C insulation and platinum/SIROF options. These are material records of different designs or product families, not a manufacturing recipe that can be copied directly (Campbell et al., 1991, IEEE TBME; Jones et al., 1992, Ann. Biomed. Eng.; Blackrock, accessed 2026, Utah Array).

### Site geometry and spatial coverage

If an ideal square matrix has $n$ needles along one side with a needle-center pitch $d$, the span from the first to the last needle center is $(n-1)d$. In the 10×10 example with a 400 µm pitch, the span is 3.6 mm, while the substrate outline including edges can be about 4 mm or 4.2 mm. The center span, the substrate outer dimension, and the actual tissue-influenced area are different. Geometric pitch is also not single-neuron localization precision; spatial summation of local extracellular potentials and the tissue environment alter the sampling information of each electrode.

The geometric depth range of an equal-length needle array is limited by needle length, but tissue curvature, displacement, and interface state affect actual sampling positions. Slanted-needle structures offer a range of lengths; tissue depth at all sites cannot be inferred from the name.

### Extracellular recording

In an ideal point-source model in a homogeneous, infinite, isotropic, quasi-static ohmic medium:

$$
\phi(r)=\frac{I}{4\pi\sigma r}
$$

where $\phi$ is electric potential (V), $I$ is point-source current (A), $\sigma$ is conductivity (S/m), and $r$ is distance (m). Real neurons have distributed sources and sinks, and brain tissue does not satisfy all ideal assumptions. This expression illustrates the importance of distance and the conducting medium; it is not used to infer the number of recordable neurons or a safe stimulation range.

The recording end directly obtains extracellular voltage relative to a reference. Spike events may originate from a single neuron or multiple neurons; LFP and spike-band power may also contain population information useful for decoding. Threshold detection, spike sorting, and motion decoding are not physical functions of the array itself.

### Electrode interface, noise, and stimulation

The electrode–electrolyte interface is frequency dependent and is often approximated by access resistance, double-layer-related capacitance, interfacial charge-transfer terms, or constant-phase elements. The impedance magnitude at 1 kHz alone cannot represent voltage noise across all frequency bands, tissue state, or the electrode's reversible charge-injection capability.

For purely resistive thermal noise, under the approximation of constant temperature and a specified bandwidth:

$$
v_{\mathrm{rms}}=\sqrt{4k_BTR\Delta f}
$$

where $k_B$ is the Boltzmann constant, $T$ is absolute temperature (K), $R$ is resistance (Ω), and $\Delta f$ is the noise bandwidth (Hz). For a real complex impedance, the frequency dependence of its real part must be considered. Electrode surface, recording front end, reference, and other physiological activity all affect the observed signal.

Stimulation use involves electrode polarization, actual current paths, waveform, charge injection, tissue reaction, and output protection. Platinum and SIROF differ in impedance and charge-exchange characteristics, but low impedance does not constitute proof of an allowable stimulation dose; it must be evaluated independently for the specific electrode, stimulator, and research protocol. Recording usability does not imply stimulation usability (Blackrock, accessed 2026, Utah Array; Flesher et al., 2021, Science).

### Chronic interface and failure identification

Long-term recording decline may involve tissue reaction, changes in the relative position of neurons and needle tips, insulation degradation, or wire/connection failure. Increased impedance may indicate an open circuit or interface change, while decreased impedance may also arise from insulation leakage; a single impedance value cannot uniquely localize a fault. Waveform amplitude, noise, channel yield, and actual decoding performance should be observed jointly. A stable population signature does not guarantee that the same single neuron can be tracked long-term.

## Key technical specifications and performance

### Metric system

| Metric | Unit/expression | Conditions |
| --- | --- | --- |
| Needle count, site count, usable channels | count | Physical structure and electrical mapping recorded separately. |
| Needle length, substrate, and pitch | mm, µm | Specify version, center distance, dimension direction, and variant. |
| Electrode metal and insulation | material | Distinguish tip, sidewall, substrate, and wire. |
| Impedance and phase | Ω, angle | Record frequency, medium, reference, and aging state. |
| Input-referred noise, crosstalk | µV RMS, dB | Preserve the entire chain and frequency band. |
| Proportion of electrodes with detectable spikes | % | Specify criteria, time window, and denominator. |
| Recording persistence | d, years | Distinguish device failure, study termination, and end of observation. |
| Decoding quality | dSNR, accuracy, etc. | Specify task, algorithm, calibration, and evaluation method. |
| Tissue and safety events | type, count, follow-up | Distinguish array, connection, surgery, and whole system. |

### Early original research specifications

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Substrate dimensions | 4.2×4.2×0.12 mm | 1991 single-crystal silicon prototype | Research structure | Campbell et al., 1991, IEEE TBME |
| Needle count and length | 100, 1.5 mm | Same prototype | Research structure | Ibid. |
| Needle-base thickness | about 0.09 mm | Same prototype | Research structure | Ibid. |
| Tip material | Platinum | Same prototype | Research structure | Ibid. |
| Substrate planar dimensions | 4.2×4.2 mm | 1992 glass/silicon composite array | Research structure | Jones et al., 1992, Ann. Biomed. Eng. |
| Needle arrangement and length | 10×10, about 1.5 mm | Same as above | Research structure | Ibid. |
| Needle-base diameter | about 80 µm | Same as above | Research structure | Ibid. |

The early papers were verified only against formal abstracts; the base dimensions of the two generations differ, were not averaged, and current manufacturing specifications are not inferred from historical processes.

### Commercial product family and human-study configurations

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Pitch | 400 µm | Blackrock Utah Array product family | Vendor nominal | Blackrock, accessed 2026, Utah Array |
| Standard research needle length | 0.5–1.5 mm | Product-family selectable configurations | Vendor nominal | Ibid. |
| Standard clinical needle length | 1.0–1.5 mm | Vendor classification, not equal to all indications | Vendor nominal | Ibid. |
| Platinum impedance range | 20–800 kΩ | Product page does not list complete measurement conditions | Vendor nominal | Ibid. |
| SIROF/IrOx impedance range | 1–80 kΩ | Same page does not list complete measurement conditions | Vendor nominal | Ibid. |
| Lead-bundle length | 20–130 mm | Customizable | Vendor nominal | Ibid. |
| Insulation | Parylene-C | Product-family description | Vendor nominal | Ibid. |
| Recording channels | 96/array | Platinum arrays of the BrainGate 2004–2019 enrolled cohort | Human-study configuration | Hahn et al., 2026, Nat. Med. |

The vendor page's main introduction states a maximum of 96 electrodes per single array, while the FAQ uses 96–128 and a maximum of 128; the specification table separately lists 16–1024 channels without limiting them to a single array. Because product variants and statistical conventions have not been fully reconciled, one cannot claim that a classic single array has a fixed 128 or 1024 channels. The impedance range does not state a measurement frequency, so it cannot be labeled as measured at 1 kHz on one's own.

## Interfaces and conditions of use

- Neural tissue interface: Record actual needle length, pitch, metallization, and tissue position; needle length is not a direct measurement of depth.
- Electrical interface: Specify array mapping, reference, connectable channels, recording front-end range, and frequency band; a generic connector must not be directly regarded as human-compatible.
- Mechanical interface: Preserve the identity of leads, substrate, base, and fixation components, and attend to external loads and relative tissue motion.
- Data interface: Distinguish raw voltage, spike events, sorted units, and band power; preserve calibration, bad channels, and versions.
- Combined stimulation: Keep output, actual events, recording overload, and safety evidence separate; do not infer human stimulation configurations from recording impedance.
- Clinical research: Use within the scope of the specific device, regulatory permission, and ethical approval; long-term research records cannot replace verification of a model's indications.

## Relationship to brain–computer interfaces

The Utah array is the readout end of an intracortical BCI and can also become the write-in end in a bidirectional system with appropriate stimulation capability and approved protocols. Motor cortex neural population activity can be used to infer movement intent; somatosensory cortex stimulation can produce task-related sensations. More data channels do not necessarily improve decoding linearly, because inter-channel information correlation, recording quality, task, and algorithm can all limit performance.

In long-term use, spike detectability and decoding performance may diverge: channels without clearly sortable spikes may still provide useful band-power information. Maintenance should evaluate electrode physical function, neural observation quality, and online task capability separately (Hahn et al., 2026, Nat. Med.).

## Performance validation and research evidence

### Cross-species chronic recording data

Sponheim et al. (2021) retrospectively analyzed 17 rhesus macaques, 2 human subjects, 55 arrays, and more than 6,000 recording sets. The reported mean duration of usable recordings was 622 days, with individual cases exceeding 1,000 days and up to about 9 years. The study found that iridium-oxide tips had a better proportion of effective electrodes than platinum at certain mid-term observations, but comparisons across time periods were not fully consistent.

The 622 days is a statistic of recording usability in that dataset, not a design lifetime, warranty, or failure median for any newly implanted array. Reasons for recording termination, animal-versus-human differences, and study design all limit extrapolation (Sponheim et al., 2021, J. Neural Eng.).

### The 2026 BrainGate twenty-year data evaluation

The formal online version in Nature Medicine of 2026-11-26 is used, not the earlier preprint. The following are statistics supported by the formal abstract and main text.

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Subjects and arrays | 14 people, 20 arrays | BrainGate early enrolled cohort | Retrospective research sample | Hahn et al., 2026, Nat. Med. |
| Recording sessions | 2,289 | Formal published version | Research statistics | Ibid. |
| Mean proportion of electrodes with detectable spikes | 35.6% | Array yield as defined by the study | Research finding | Ibid. |
| Mean decline | 7 percentage points | Longest recording observation up to 7.3 years | Research finding | Ibid. |
| Sustained meaningful motor decoding | 11/14 arrays | Arrays with corresponding decoding analysis, median dSNR>1 | Research finding | Ibid. |

The study also showed an approximately logarithmic relationship between channel count and dSNR. Here "twenty-year" refers to the entire span of data collection across the study, not the follow-up length of each implanter. The denominator of 11/14 is the arrays with corresponding analysis, not the clinical success rate of 14 patients. The analysis is not a randomized controlled trial and overlaps in cohort with earlier BrainGate reports, so it should not be accumulated again as independent subjects.

### Bidirectional human neural interface

Flesher et al. (2021) combined motor cortex recording with somatosensory cortex microstimulation in one participant with tetraplegia, comparing robot-arm tasks with and without artificial tactile feedback. In the upper-limb assessment tasks used in the study, median completion time fell from 20.9 s to 10.2 s. The study supports the functional value of artificial tactile feedback, but is not an independent trial of the array's lifetime or clinical efficacy as a single component; the result also depends on sensing, decoding, and stimulation systems.

### Human safety observations

Rubin et al. (2023, Neurology; Rubin et al., 2023) reported 14 BrainGate participants with 12,203 cumulative days of safety observation; of 68 device-related adverse events, 6 were serious. The most common problem was skin irritation around the percutaneous base. The study did not observe the abstract-specified outcomes of intracranial infection, device-related permanent disability increase, or death. This is Class IV feasibility safety evidence; the event count is not the number of patients, nor the failure rate of the array material alone.

## Safety, reliability, and limitations of applicability

| Risk | Boundary of applicability |
| --- | --- |
| Tissue penetration and bleeding | Depends on surgery, tissue, and actual geometry; microscale does not mean noninvasive. |
| Neuroinflammation and relative micromotion | Can alter signal quality and tissue state. |
| Needle breakage, insulation degradation | Require specific failure analysis; cannot be localized by a single electrical metric. |
| Percutaneous connection-related issues | Different from the array's own risks; risk estimates cannot be transferred from full-implant studies. |
| Stimulation and recording interference | Require evaluation of electrode, output circuit, and recording recovery. |
| Regulatory and clinical extrapolation | Research devices, short-term use permissions, and long-term clinical trials are different categories. |

The NIH BRAIN Initiative device catalog lists use of the NeuroPort array shorter than 30 days as 510(k) and longer than 30 days as an IDE/IRB research pathway. The vendor page's wording about breakthrough device designation should not be read as market approval of a long-term BCI. The FDA 2021 implanted BCI guidance addresses research related to patients with paralysis or amputation and cannot replace the current labeling and permission of a specific model (NIH, accessed 2026, Devices & Support; FDA, 2021, Implanted BCI Guidance).

This article has not obtained complete IFUs, independent electrochemical data, or human long-term material failure reports for each commercial variant, and does not provide implantation, modification, or stimulation parameter protocols.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Campbell et al., 1991, IEEE TBME | P. K. Campbell et al. A silicon-based, three-dimensional neural interface: manufacturing processes for an intracortical electrode array | IEEE TBME 38(8), 758–768 | [DOI](https://doi.org/10.1109/10.83588) | Original research; abstract | Early structure and materials. |
| Jones et al., 1992, Ann. Biomed. Eng. | K. E. Jones, P. K. Campbell, R. A. Normann. A glass/silicon composite intracortical electrode array | Ann Biomed Eng 20(4), 423–437 | [DOI](https://doi.org/10.1007/BF02368134) | Original research; abstract | Composite substrate structure. |
| Blackrock, accessed 2026, Utah Array | Blackrock Neurotech. Utah Array | Official product page, accessed 2026-12-08 | [Official website](https://blackrockneurotech.com/products/utah-array/) | Vendor materials | Product-family specifications, differing channel statements on the webpage. |
| Sponheim et al., 2021, J. Neural Eng. | Caleb Sponheim et al. Longevity and reliability of chronic unit recordings using the Utah, intracortical multi-electrode arrays | J Neural Eng 18(6), 2021 | [DOI](https://doi.org/10.1088/1741-2552/ac3eaf) | Retrospective study; abstract and main-text fragments | Cross-species chronic recording, not a lifetime guarantee. |
| Hahn et al., 2026, Nat. Med. | Nick V. Hahn et al. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period | Nature Medicine, online 2026-11-26 | [DOI](https://doi.org/10.1038/s41591-026-04530-3) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/43099185/) | Human retrospective study; formal abstract and main-text fragments | Uses formal published statistics, not mixed with the preprint. |
| Flesher et al., 2021, Science | Sharlene N. Flesher et al. A brain-computer interface that evokes tactile sensations improves robotic arm control | Science 372, 831–836 | [DOI](https://doi.org/10.1126/science.abd0380) | Human single-case study; abstract | Bidirectional BCI task results. |
| Rubin et al., 2023 | Daniel B. Rubin et al. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System | Neurology, 2023 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Human safety study; abstract | Safety observations and event definitions. |
| NIH, accessed 2026, Devices & Support | NIH BRAIN Initiative. Devices & Support Specific Manufacturers | Official catalog, accessed 2026-12-08 | [Official website](https://www.braininitiative.nih.gov/research/neural-recording-and-modulation/public-private-partnerships-program/devices-support) | Institutional materials | NeuroPort regulatory pathway, not a replacement for full labeling. |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, May 2021 | [Official website](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Public guidance scope | Scope of nonclinical and clinical research. |
