---
publish: true
aliases:
  - Transcranial electrical stimulation electrode
  - tES electrode
  - 经颅电刺激电极
title: tES Stimulation Electrodes
description: Electrode components, conductive media, scalp interface, current distribution, performance evaluation, and application boundaries of closed-loop neuromodulation for low-intensity transcranial electrical stimulation.
created: 2026-12-19T06:26:15.277Z
---

# tES Stimulation Electrodes

> **One-sentence introduction:** Transcranial electrical stimulation (tES) stimulation electrodes are electrode assemblies that couple current output from a stimulator into scalp tissue; their materials, contact geometry, and conductive media affect current delivery, spatial distribution, and skin tolerance (Bikson et al., 2019, Brain Stimul.; Antal et al., 2026, Clin. Neurophysiol.).

## Quick Understanding

Low-intensity tES applies controlled current to the body through scalp electrodes. Current passes through the scalp, skull, and other tissues, forming a spatially distributed electric field, part of which acts on brain tissue. Electrodes not only provide electrical connection but also determine the interface conditions between electrochemical reactions and skin. The stimulator generates the output waveform, while the brain electric field also depends on the configuration of all electrodes, individual tissue anatomy, and electrical properties. Therefore, electrode area or the current displayed by the stimulator cannot alone determine stimulation intensity in the brain (Bikson et al., 2019, Brain Stimul.; Antal et al., 2026, Clin. Neurophysiol.).

## Device Definition and Function

This node focuses on scalp stimulation electrodes in low-intensity, noninvasive tES, mainly including electrodes used for transcranial direct current stimulation (tDCS), transcranial alternating current stimulation (tACS), and transcranial random noise stimulation (tRNS). The broader tES name also includes other waveforms and high-intensity techniques; conditions for low-intensity electrodes are not extended to different techniques such as electroconvulsive therapy (ECT) (Bikson et al., 2019, Brain Stimul.).

| Object | Function and boundary |
| --- | --- |
| Physical electrode | Forms electrical connection with leads and electrolyte, undergoing corresponding electrochemical processes. |
| Electrode assembly | Includes electrode body, electrolyte, carrier material, housing, and other parts that participate in or limit the current path. |
| Electrode–scalp interface | The actual contact region where current enters or leaves the body; its area is not necessarily equal to the internal conductor area. |
| Stimulator | Controls output waveform, current, and related protection states; not equivalent to the electrode. |
| Montage | Position, area, shape, and current distribution of all stimulation electrodes. |
| EEG recording electrode | Mainly used to sense potential; identical material alone does not imply suitability for outputting stimulation current. |

Source: (Bikson et al., 2019, Brain Stimul., terminology framework and Table 2; Antal et al., 2026, Clin. Neurophysiol.).

Compared with peripheral neuromuscular electrical stimulation, tES discussed here mainly aims to modulate brain function. Compared with transcranial magnetic stimulation (TMS), it relies on a conductive scalp interface rather than a coil generating a changing magnetic field that induces an electric field in tissue.

## Physical Structures and Operating Principles

### Electrode Assembly and Electrochemical Interface

| Component | Engineering role |
| --- | --- |
| Conductor | May use conductive rubber, silver/silver chloride (Ag/AgCl), and other materials to form electrical connection with the stimulator. |
| Electrolyte | For example, suitable gel or carrier sponge, coupled to skin through ionic conduction. |
| Carrier and confinement structure | Holds electrolyte and defines contact shape; may use sponge, container, or adhesive structure. |
| Leads and connectors | Connect to stimulator output and transmit mechanical load; require compatibility with the corresponding device. |
| Insulating fixation structure | Maintains position and contact, avoiding unintended conductive paths. |

Source: (Bikson et al., 2019, Brain Stimul.; Minhas et al., 2010, J. Neurosci. Methods; Antal et al., 2026, Clin. Neurophysiol.).

Electron current in metal or other conductors must couple to ion current at the electrode–electrolyte interface. Capacitive processes and Faradaic reactions may coexist at the interface. Material, polarity, electrolyte composition, and current duration can affect electrode polarization, chemical products, and local temperature. Under direct current, electrochemical tolerance cannot be judged from alternating impedance alone.

For electrodes containing Ag/AgCl, the reversible electrochemical process between silver chloride and silver is an important feature, but actual reactions are still affected by electrode state, gel, and load. Not any Ag/AgCl recording electrode can safely sustain continuous stimulation (Minhas et al., 2010, J. Neurosci. Methods).

### Electrode Types and Geometries

| Type | Structural features and applicable boundaries |
| --- | --- |
| Carrier sponge electrode | Conductive part combined with sponge carrying electrolyte, usually forming a larger scalp contact area. |
| Gel or conductive paste electrode | Forms interface with viscous electrolyte; contact range depends on actual gel shape and confinement structure. |
| High-definition electrode (HD electrode) | Often uses smaller contact areas and corresponding electrode holders, can form multi-electrode montages. |
| Adhesive hydrogel electrode | Forms contact from corresponding adhesive material and conductive structure; use conditions determined by design validation. |

Source: (Bikson et al., 2019, Brain Stimul.; Oxford University Press, 2021, tES Devices; Antal et al., 2026, Clin. Neurophysiol.).

High-definition transcranial direct current stimulation (HD-tDCS) is an implementation of electrodes and current configuration, not the name of a particular conductor. Smaller electrodes combined with multi-channel current distribution can change the brain electric field distribution, but focality must be evaluated under defined targets, individual models, and comparison conditions.

### Contact Area, Current Density, and Charge

For current flowing into or out of a contact region, the average normal current density can be expressed as:

$$
\overline{J}_n=\frac{I}{A}
$$

$I$ is the electrode current (A), $A$ is the actual conductive contact area (m²), and $\overline{J}_n$ has units of A/m². This expression only represents a surface average and cannot describe peaks at electrode edges, local dry regions, or uneven contact.

The net charge over a period of time is:

$$
Q=\int_{t_1}^{t_2} I(t)\,dt
$$

$Q$ has units of C, and $Q/A$ is the net charge density averaged over that area (C/m²). For alternating waveforms, net charge over a complete cycle may be close to zero, but instantaneous current, charge per phase, interfacial reactions, and tissue exposure still exist, so this cannot be used to conclude there is no risk.

The above are definitional relationships, using the dose and electrode-area terminology proposed by Bikson et al. (2019); for nonuniform interfaces and skin tolerance, see Antal et al. (2026). Electrode-average current density and local brain current density are not the same physical quantity, nor a universal safety threshold.

### Electrode Impedance and Stimulator Output

The electrode interface contains impedance and electrochemical polarization that vary with time and frequency. A constant-current stimulator regulates current within its allowed output voltage range; abnormal contact may increase required output voltage or trigger a stop condition. Total loop impedance reported by the stimulator may include contributions from multiple electrodes and body tissue and cannot be automatically attributed to a single electrode.

Low total impedance does not exclude electrolyte bridging, current concentration, or local skin damage. Actual protection states, impedance algorithms, and allowed ranges should be understood according to device instructions (Minhas et al., 2010, J. Neurosci. Methods; Antal et al., 2026, Clin. Neurophysiol.).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions and meaning |
| --- | --- | --- |
| Electrode conductor material and surface state | material, treatment | Must be evaluated together with corresponding electrolyte and waveform. |
| Effective scalp contact area and shape | cm², mm | Distinguish internal conductor, housing, and actual conductive contact area. |
| Electrolyte | composition, volume, etc. | Record model and state; do not replace specific material with a generic name. |
| Electrode polarization and interface impedance | V, Ω | State waveform, measurement frequency, time, and load. |
| Average current density and charge density | A/m², C/m² | Specify area definition and current waveform; not local maxima. |
| Temperature and pH changes | °C, pH | Record measurement location, time, and test medium. |
| Geometric positioning and contact stability | mm, position label | Evaluate with head shape, fixation, and wearing time. |
| Electrochemical durability | cycle count, surface change | Requires specified test protocol; cannot be inferred from material name alone. |
| Skin tolerance | observation record, scale | Record stimulation conditions, sample, and adverse event definition. |

Source: (Bikson et al., 2019, Brain Stimul.; Minhas et al., 2010, J. Neurosci. Methods; Antal et al., 2026, Clin. Neurophysiol.).

### Representative Research Electrode: Ag/AgCl Ring Electrode

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Conductor type | Ag/AgCl ring | Research electrode of Minhas et al.; not a general commercial specification | Research selection | (Minhas et al., 2010, J. Neurosci. Methods) |
| Reported ring electrode diameter | 12 mm | Optimized electrode–gel combination in the original study | Research structural parameter | Ibid., abstract |
| Matching gel | CCNY-4 | Same optimized combination | Research configuration | Ibid., abstract |
| Anode-side potential and temperature rise | In the authors' comparison, Ag/AgCl ring and disc electrodes did not show the rising trend of most other tested combinations | Electrode–gel comparison test | Research observation | Ibid., abstract |

That study compared multiple conductor and gel combinations, and the ring electrode's outer diameter cannot be directly converted to actual scalp contact area. This node retains only explicitly verified structure and qualitative results; original stimulation conditions are in the source paper and are not treatment regimens. Local temperature, pH values, full samples, and long-term durability of each combination were not fully verified, so these metrics are not filled in.

### Distinction Between Specification and Dose

Electrode body dimensions, applicable electrolyte, and interface stability are device metrics; actual stimulation current, waveform, duration, and spatial configuration of all electrodes are experimental dose. A configuration used in a study does not constitute permission for other models, different populations, or long-term use (Bikson et al., 2019, Brain Stimul.).

## Interfaces and Conditions of Use

- **Skin and mechanical interface:** Scalp condition, contact stability, and actual conductive area should be checked per device regulations; fixation structures must not cause unintended electrolyte spread or local discomfort (Antal et al., 2026, Clin. Neurophysiol.).
- **Electrolyte interface:** Conductor and electrolyte combinations require corresponding design validation. Different gels, carrier materials, and conductors must not be arbitrarily substituted merely because they conduct electricity (Minhas et al., 2010, J. Neurosci. Methods).
- **Electrical interface:** Verify stimulator-supported electrode types, output channels, and protection conditions; multi-channel systems need clarity on current direction and device control state for each electrode (Bikson et al., 2019, Brain Stimul.).
- **Positioning interface:** Both electrode position and area are dose information; record actual coordinates, head shape, and full configuration when necessary. Standard scalp labels are not equivalent to precise brain electric field targets.
- **Combined recording interface:** When used with recording hardware such as EEG, consider stimulation artifacts, front-end saturation, synchronization, and combined electrical safety; do not assume ordinary EEG electrodes and amplifiers are suitable for simultaneous stimulation.
- **Professional use conditions:** Actual stimulation settings and device suitability should be determined by professional assessment, corresponding device instructions, and approved research or clinical conditions.

Source: (Bikson et al., 2019, Brain Stimul.; Antal et al., 2026, Clin. Neurophysiol.; Ketz et al., 2018, J. Neurosci.).

## Relationship to Brain–Computer Interfaces

In closed-loop neuromodulation, tES electrodes belong to the stimulation output end. EEG and other signals can be used to estimate brain state, and a real-time analysis module controls the trigger or temporal characteristics of stimulation. Stimulation electrodes deliver current and do not perform brain-state classification; ordinary open-loop tES does not automatically become a brain–computer interface (BCI) merely by having a stimulation function.

Ketz et al. (2018) studied closed-loop tACS driven by sleep EEG slow-wave detection, showing that real-time brain signals can be used to control noninvasive electrical stimulation. The goal of that study was sleep-related memory, not motor prosthesis control or electrode bench testing.

Phase estimation of neural signals, stimulation command timing, actual output waveform, and post-stimulation brain response should be distinguished. Stimulator synchronization accuracy cannot directly prove that a target brain region achieved the desired electric field or achieved clinical benefit (Ketz et al., 2018, J. Neurosci.).

## Performance Validation and Research Evidence

### Validation of Electrode Materials and Gel Combinations

Minhas et al. (2010) studied high-definition transcutaneous DC stimulation electrodes, examining electrode durability, skin tolerance, and subjective pain, and comparing electrode potential, temperature, and pH. The study reported that, among the material combinations tested, appropriately designed Ag/AgCl ring electrodes with matching gel could achieve good tolerance.

This result supports treating electrode material and electrolyte as a joint design object; it does not prove all small-area electrodes are safe, nor should the original study's output conditions be regarded as cross-model safety limits. Cited content comes from the abstract and publisher-searchable body snippets; complete item-by-item test records were not obtained.

### Closed-Loop Functional Study

Ketz et al. (2018) included 16 participants and studied tACS during sleep phase-locked to endogenous slow-wave phase and frequency. The experiment reported that, relative to sham stimulation, target detection performance for generalized images after sleep improved under real stimulation, while no significant change was seen for repeated images.

This is a result from a closed-loop stimulation system study in a specific task, not independent validation of electrode material; sample size and experimental task limit result generalization. This article is based on the abstract and figure captions and does not write unverified effect sizes, actual electrode models, or long-term follow-up results (Ketz et al., 2018, J. Neurosci.).

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and boundary |
| --- | --- |
| Skin irritation and injury | Electrochemical products, local current concentration, and contact abnormality may increase skin risk. |
| Electrode polarization and chemical changes | Depend on conductor, electrolyte, polarity, and actual output; not evaluated from initial impedance alone. |
| Electrolyte drying, spreading, or bridging | Can change effective contact area and current path. |
| Fixation and contact failure | Displacement can change electric field distribution and local tolerance. |
| Device protection failure or exceeded output conditions | Need judgment combined with actual stimulator protection mechanisms and full configuration. |
| Implanted devices and special populations | Skull defects, implants, skin problems, and individual disease conditions require specific assessment. |
| Neural effect uncertainty | Electrode nominal location and current do not uniquely determine brain electric field and neuromodulation outcome. |

Source: (Minhas et al., 2010, J. Neurosci. Methods; Antal et al., 2026, Clin. Neurophysiol.).

The low-intensity tES safety guidelines endorsed by ESBS and IFCN and formally published in 2026 summarize evidence from 2017–2025 and update recommendations on electrode interfaces, application conditions, and safety screening. The scope of that guideline is the low-intensity techniques it defines and does not support arbitrary self-made electrodes or unverified device combinations. This article verified the guideline abstract, relevant publisher snippets, and institutional bibliographic information, did not fully check all recommendation clauses, and did not obtain specific product safety certification and testing documents, so it provides no cross-device safety assurance or individual stimulation regimen (Antal et al., 2026, Clin. Neurophysiol.).

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bikson et al., 2019, Brain Stimul.) | Marom Bikson et al. Transcranial electrical stimulation nomenclature | Brain Stimulation 12, 1349–1366 | [DOI](https://doi.org/10.1016/j.brs.2019.07.010) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6851475/) | Professional terminology consensus; abstract and body search snippets | tES scope, dose, electrode assembly, contact area, and montage. |
| (Minhas et al., 2010, J. Neurosci. Methods) | Preet Minhas et al. Electrodes for high-definition transcutaneous DC stimulation for applications in drug delivery and electrotherapy, including tDCS | Journal of Neuroscience Methods 190, 188–197 | [DOI](https://doi.org/10.1016/j.jneumeth.2010.05.007) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2920288/) | Original device study; abstract and body search snippets | Materials, gel, potential, temperature, tolerance; not universal safety limits. |
| (Antal et al., 2026, Clin. Neurophysiol.) | Andrea Antal et al. Low intensity transcranial electric stimulation: Safety, ethical, legal regulatory and application guidelines (2017–2025: An update) – endorsed by the European Society for Brain Stimulation (ESBS) and by the International Federation for Clinical Neurophysiology (IFCN) | Clinical Neurophysiology 184, 2111436; published online 2025 | [DOI](https://doi.org/10.1016/j.clinph.2025.2111436) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41622107/) | Expert guideline; abstract, publisher snippets, and institutional bibliography | Electrode design, safety, and use conditions; full text not clause-by-clause verified, not individual prescription. |
| (Ketz et al., 2018, J. Neurosci.) | Nicholas Ketz et al. Closed-Loop Slow-Wave tACS Improves Sleep-Dependent Long-Term Memory Generalization by Modulating Endogenous Oscillations | Journal of Neuroscience, 2018 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/30037830/) | Original study; abstract and figure captions verified | 16-person closed-loop tACS study; not independent electrode test. |
| (Oxford University Press, 2021, tES Devices) | Transcranial Electrical Stimulation Devices | Oxford Handbooks, 2021, online chapter | [Publisher](https://academic.oup.com/edited-volume/35468/chapter-abstract/323873672) | Professional handbook; chapter abstract | Electrode types and low-intensity tES device scope; full text not obtained. |
