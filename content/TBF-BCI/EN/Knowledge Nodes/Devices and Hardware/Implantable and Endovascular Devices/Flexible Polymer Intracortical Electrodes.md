---
publish: true
type: hardware
title: Flexible Polymer Intracortical Electrodes
description: Penetrating intracortical neural electrodes with thin-film polymers as the main support or insulation structure, covering multilayer interconnects, microscale mechanics, insertion-assist interfaces, chronic recording, and high-channel-count integration.
aliases:
- Flexible polymer intracortical electrode
- Flexible polymer neural probe
- Polymer-based intracortical microelectrode
- 柔性薄膜皮层内探针
- 聚合物穿透式神经电极
review_status: needs_review
agent: GPT-6.2
---

# Flexible Polymer Intracortical Electrodes

> **In one sentence:** Flexible polymer intracortical electrodes are microelectrodes that use thin polymer layers to carry conductive traces and functional sites and acquire extracellular neural potentials through slender flexible structures entering cortical parenchyma; they can improve the mechanical conditions of chronic neural interfaces by reducing structural bending stiffness and optimizing interconnects (Luan et al., 2017, Sci. Adv.; Chung et al., 2019, Neuron).

## Quick understanding

Conventional silicon probes use silicon as the slender support; flexible polymer intracortical probes more often sandwich metal conductors between insulating polymer films, with local openings forming tiny sites that contact tissue. The electrode itself does not identify neuron identity; it transmits nearby extracellular potentials to recording electronics. With appropriate spatial sampling and downstream analysis, spike activity, local field potentials (LFP), and neural population features for decoding can be obtained.

The main contradiction of flexible design is that long-term implantation wants the structure to conform to tissue as much as possible, while establishing an intracortical interface requires controlled positioning and sufficient mechanical support. Ultrathin probes bend easily, which helps reduce some mechanical loads but also makes them prone to buckling under axial compression. Research devices therefore may use temporary support, detachable delivery mechanisms, or bundled structures. Flexibility is not noninvasiveness, nor does it automatically imply no glial reaction, stretchability, no fracture, or lifelong use (Luan et al., 2017, Sci. Adv.; Guan et al., 2019, Sci. Adv.; Musk, 2019, JMIR).

## Device definition and function

| Object | Definition and boundary |
| --- | --- |
| Flexible polymer intracortical electrode | Polymer film forms the main mechanical structure and functional sites enter cortical parenchyma; may be single-shank, multi-shank, or independent thin filaments. |
| Multisite polymer probe | Multiple opening sites distributed on a single film; sites may be arranged in depth or laterally. |
| Nanoelectronic thread (NET) | A representative thin-film probe technology with extremely small cross-section and bending stiffness; not a collective term for all flexible polymer probes. |
| Flexible bundled microelectrode | Multiple independent flexible filaments form a group; after deployment each filament may have different mechanical boundaries. |
| Michigan silicon probe | Planar microfabricated sites on a silicon support shank; a flexible cable tail does not make it a flexible polymer shank. |
| Utah array | Multiple silicon needles extending from a common substrate into tissue, a different mechanical configuration. |
| μECoG | Mainly acquires potentials from the cortical surface; may also use polymers, but the recording location differs. |
| Stretchable and soft-tissue-matched neural electrodes | A mechanical technology category across structural forms; this node focuses on the specific construction, interconnects, and recording capability of penetrating polymer probes. |
| Microwire electrode | An independent conductive wire is the main core and the outer insulation may be polymer; need not use a polymer substrate carrying thin-film traces. |

This node does not treat the commercial N1 implant, the 2019 Neuralink white-paper prototype, NET, or other research devices as the same product, nor does it treat a flexible cable or polymer insulation layer itself as a sufficient condition for intracortical probe flexibility. Source: (Luan et al., 2017, Sci. Adv.; Chung et al., 2019, Neuron; Musk, 2019, JMIR; Jorfi et al., 2015, J. Neural Eng.).

### Representative technology lineages

NET research centers on reducing implanted structure and tissue-interface burden; Chung et al. achieved cross-region, large-scale recording with modular polymer multisite arrays; the Neurotassel study addressed the flexibility-versus-delivery contradiction through bundled assembly of independent microfilaments; the 2019 Neuralink white paper explored system scaling with independently positionable thin-film filaments, dedicated recording electronics, and delivery devices. These studies solve different problems; long-term reliability cannot be ranked directly by channel count, nor is there a single line of inheritance among the technologies.

## Physical structure and operating principle

### Multilayer films and interconnects

| Structure | Function | Main engineering constraint |
| --- | --- | --- |
| Polymer support and dielectric layers | Form film contour, fix traces, and isolate tissue fluid | Thickness, moisture absorption, wet-state dielectric performance, residual stress, dimensional stability |
| Metal thin-film traces | Carry signals from each functional site to the connection end | Line width, thickness, resistance, bending strain, contact resistance |
| Electrode openings | Keep local conductive areas in contact with electrolyte | Effective area, opening alignment, edge insulation, site uniformity |
| Site surface treatment | Alter frequency-dependent impedance and charge-exchange characteristics | Adhesion, coating damage, long-term electrochemical stability |
| Probe transition and tail | Transition from microscale structure to connectable pads and headstage | Stress concentration, fatigue, lead pulling, assembly yield |
| Temporary mechanical support interface | Assist flexible structures in establishing intracortical positions in specific research architectures | Extra tissue burden from support, residue after detachment, and positioning error |
| Reference electrode and front end | Form the potential measurement chain | Reference stability, input impedance, noise, channel mapping |

Typical polymers include polyimide (PI), Parylene-C, and SU-8, but not every material suits every use. PI can serve both as support and as inter-trace dielectric; Parylene-C can be used for conformal insulation or as an auxiliary film in specific processes; SU-8 can form microstructures. A material name cannot replace actual thickness, processing residues, interlayer bonding, and biological evaluation. The 2019 Neuralink prototype encapsulated gold thin-film traces with PI and reported two site surface treatments; the extremely small thin-film cross-section of NET is another implementation. Source: (Musk, 2019, JMIR, Threads; Luan et al., 2017, Sci. Adv.; Jorfi et al., 2015, J. Neural Eng.).

### Bending compliance and axial stability

In the approximation of a uniform, rectangular, linear-elastic beam with width $w$, thickness $t$, and Young's modulus $E$, the bending stiffness along the thickness direction is:

$$
B=EI=\frac{Ewt^3}{12}
$$

where $B$ has units N·m². Thickness has a cubic effect on bending stiffness; with the same material, width, and boundaries, halving the thickness can reduce bending stiffness in that direction to one-eighth. The other bending direction of a thin film may have completely different stiffness. A real probe is a multilayer composite whose metal-layer positions, neutral axis, and residual stress must all be included; the substrate modulus must not be taken directly as the stiffness of the whole probe.

The Euler buckling critical force of an ideal slender beam under axial compression is:

$$
F_{\mathrm{cr}}=\frac{\pi^2 EI}{(KL)^2}
$$

where $L$ is free length and $K$ is the effective-length factor dependent on boundaries. This expression only explains why reducing bending stiffness or increasing unsupported length lowers buckling resistance; real tissue has nonlinearity, friction, viscoelasticity, and complex interfaces and does not satisfy all assumptions, so it cannot determine human implantation parameters. Long-term compliance in tissue and mechanical stability during interface establishment require separate verification (Luan et al., 2017, Sci. Adv.; Guan et al., 2019, Sci. Adv.).

### Thin-film routing and electrical scale

The DC resistance of a uniform rectangular metal trace is approximately:

$$
R_{\mathrm{trace}}=\rho\frac{\ell}{w_m t_m}
$$

where $\rho$ is material resistivity (Ω·m), $\ell$ is trace length (m), and $w_m,t_m$ are trace width and thickness. Shrinking line width can increase routing density but may increase resistance, sensitivity to fabrication defects, and local temperature rise. Shortening the probe shank does not necessarily shorten the entire lead; total trace resistance should include the thin film, transitions, and connector.

Parasitic capacitance forms between adjacent traces, electrodes, and surrounding medium; the rough parallel-plate model $C\approx\epsilon A/d$ only indicates that a thinner dielectric or larger overlap area may increase capacitance. Edge fields, multilayer stacks, and conductive tissue place real fine traces far from ideal plate conditions. When high-impedance sites connect to amplifiers through long interconnects, leakage, input capacitance, and crosstalk are especially worth verifying.

For a simplified series model of electrode impedance $Z_e(f)$ and front-end input impedance $Z_{\mathrm{in}}(f)$:

$$
H(f)=\frac{Z_{\mathrm{in}}(f)}{Z_e(f)+Z_{\mathrm{in}}(f)}
$$

This expression approximates signal division only when simplified conditions such as measurement reference, parasitic branches, and front-end characteristics hold. High input impedance and appropriate site impedance help reduce loading effects, but signal-to-noise ratio is still affected by tissue potential, amplifier noise, and motion. Detailed electrochemical metrics of electrode surface materials are maintained by "[[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Implantable and Endovascular Devices/Microelectrode Materials and Surface Coatings|Microelectrode Materials and Surface Coatings]]."

### Neural signals and spatial sampling

Intracortical electrodes measure extracellular voltage relative to reference through the electrochemical interface between ionically conducting tissue and the electronic conductor. Site geometry and distance affect recording amplitude; a tiny exposed area does not mean only one neuron is recorded. Neighboring sites may observe the same spike event, and common waveforms across sites can be used for spike sorting but may also produce correlated redundancy. Single-unit counts depend on screening, sorting, and stability criteria.

Channel counts can be divided at least into: physical sites, independent leads, actually connected inputs, simultaneously sampled channels, sites with valid signals, sites with detected spikes, and units identified by analysis. The actual position of a flexible probe may also change with tissue displacement and deformation, so complete in vivo three-dimensional spatial resolution cannot be inferred from site pitch in a fabrication drawing (Chung et al., 2019, Neuron; Musk, 2019, JMIR).

### Temporary mechanical assistance and chronic interface

Flexible probes can use detachable support mechanisms or temporarily soluble materials to form a mechanical structure during deployment; the aim is to separate as far as possible the rigidity needed for deployment from the compliance needed for long-term indwelling. The mechanical assistance principles of NET, Neurotassel, and Neuralink studies differ. What must be evaluated is not the nominal size of the assist mechanism alone, but overall tissue-contact volume, mechanical load, positioning success rate, effective electrodes left behind, and long-term tissue response. Only engineering interfaces are described here; no invasive implantation procedure is provided.

### Verification dimensions of fabrication and packaging

Thin-film lithography and patterning can support complex multisite layouts; interfaces between conductors and insulation layers, opening edges, and tail transitions are usually key areas to verify. Passing dry-state resistance after processing does not mean wet-state insulation is reliable. Multichannel designs must also consider fabrication yield, adjacent shorts, and leakage paths, with independent sampling of devices from the same batch and different batches where necessary. Polymer thin-film insulation is not synonymous with a metal or ceramic hermetic cavity (Jorfi et al., 2015, J. Neural Eng.; FDA, 2021, Implanted BCI Guidance).

## Key technical specifications and performance

### Representative device parameters (not spliced into a unified specification)

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| NET-10 cross-section | 10 × 1.5 µm² (dimensions in two cross-section directions) | Luan et al. research ultraflexible probe | Paper structural value | Luan et al., 2017, Sci. Adv.; Bioinspired flexible electronics, 2020, Materials Today Bio |
| Multichannel polymer probe | 32- and 64-channel devices | Chung et al. modular platform, not a fixed specification of a single filament | Paper design value | Chung et al., 2019, Neuron |
| System recording capability | 1,024 channels | Chung et al. modular platform in freely moving rats | System capability | Chung et al., 2019, Neuron |
| Single-unit recording duration | ≥160 days | Chung et al. specific chronic animal experiment | Measured recording period, not all channels | Chung et al., 2019, Neuron |
| Neurotassel filament cross-section | 3 × 1.5 µm² | Guan et al. scalable microfilament structure | Design value | Guan et al., 2019, Sci. Adv. |
| Neurotassel scaling | 1,024 filaments, bundle diameter about 100 µm | Assembly structure demonstration, not the number of simultaneously valid neural channels | Paper structural value | Guan et al., 2019, Sci. Adv. |
| Neuralink prototype array | Up to 96 filaments, 32 sites per filament, 3,072 sites total | 2019 white-paper prototype | Design capacity | Musk, 2019, JMIR |
| Neuralink prototype filament thickness and length | Nominal 4–6 µm; typical length about 20 mm | 2019 multilayer thin-film filament | Paper nominal value | Musk, 2019, JMIR |
| Representative site pitch | 50 µm | One filament in Neuralink 2019 Figure 7 | Paper structural value | Musk, 2019, JMIR |
| Neuralink System A | 1,020 simultaneous recordings of 1,280 implanted sites | One rat experiment in the white paper | Actual recording configuration | Musk, 2019, JMIR |

NET cross-section, Neurotassel single-filament cross-section, and Neuralink film thickness respectively describe different geometric quantities of different devices. Total implanted area or tissue impact must not be compared directly from them. The manufacturable filament count and in vivo recording channel count of Neurotassel are also not the same metric.

### Recommended performance fields to maintain

| Dimension | Metrics and conditions to specify |
| --- | --- |
| Mechanical | Width, thickness, shank length, free length, bending direction, wet-state stiffness, cyclic deformation, and damage |
| Electrical | Metal trace resistance, site impedance spectrum, insulation leakage, inter-channel coupling, and test medium |
| Acquisition | Sampling rate, ADC resolution, simultaneous channels, recording bandwidth, input-referred noise, and saturation rate |
| Physiological | Spike amplitude, SNR definition, unit criteria, effective channel rate, and reference method |
| Chronic | Sample size at each time point, recording duration, failed channels, and unit identity determination across recordings |
| Fabrication | Complete-circuit yield, assembly yield, site defects, connection continuity, and batch differences |
| Tissue | Animal species, observation period, microvasculature and blood–brain barrier, glial and neuronal evaluation methods |

In the absence of version-specific technical documentation, no unified impedance, stiffness, maximum indwelling time, stimulation rating, or human safety threshold is set for this category.

## Interfaces and conditions of use

- **Tissue interface:** Penetrating sites enter brain parenchyma; actual postoperative site position should be distinguished from nominal geometry. Tissue contact, fixation, and displacement conditions all affect signals and long-term response.
- **Electrical interface:** Passive probes usually connect to dedicated multichannel low-noise front ends and use the reference path specified by the system. Input impedance, input range, connectors, and channel mapping between device and front end must match.
- **Mechanical interface:** Between the flexible segment and the rigid headstage, all loads must be avoided concentrating at the thin-film transition. A compliant recording structure does not mean the connector is equally compliant.
- **Data interface:** Multichannel raw data throughput depends on actual acquisition count, sampling rate, and effective bit width; headstage multiplexing, data encoding, and wireless/wired transmission are handled by the system.
- **Stimulation interface:** If a specific device supports stimulation, site material, insulation, stimulation output, and tissue safety conditions must be proved independently; a recording site does not automatically become a qualified stimulation site because it conducts.
- **Environmental and medical conditions:** Chronic implantation involves sterility, tissue compatibility, packaging, electrical and clinical trial risk management; laboratory devices must not be used as clinical products.

The above principles are found in Luan et al. (2017), Chung et al. (2019), Musk (2019), and FDA (2021).

## Relationship to brain–computer interfaces

In the invasive BCI signal chain, flexible polymer probes lie at the very front of the bioelectric interface. They offer potential observation of motor intent, speech-related activity, sensory or other cognitive-related neural features; specific tasks require studies with corresponding locations, signals, and subjects.

| BCI engineering goal | Possible value of this probe class | Matters requiring separate verification |
| --- | --- | --- |
| High-dimensional neural observation | Multisite thin films and dense interconnects | Usable channel rate, independent information content, and real-time throughput |
| Cross-layer and cross-region recording | Probes of different lengths, layouts, or independence can be designed | In vivo position, cross-region timing synchronization, and reference consistency |
| Chronic decoding | Compliant structures may alleviate some mechanical mismatch | Long-term feature drift, channel failure, and decoder recalibration |
| Bidirectional interface | Suitable materials and circuits may support stimulation and recording | Safe charge injection, stimulation-artifact recovery, and closed-loop latency |

Existing animal recording studies support hardware feasibility; the 2019 Neuralink prototype literature cannot replace subsequent human product versions and clinical data. Device geometry optimization, unit stability, and complete BCI functional performance are different levels of evaluation (Chung et al., 2019, Neuron; Musk, 2019, JMIR).

## Performance validation and research evidence

### NET: chronic tissue-interface observation

Luan et al. evaluated ultraflexible NET through chronic electrophysiology, two-photon imaging, and histology in mice, reporting recovery of local microvasculature and no typical chronic glial scar histologically under their design. The strength of the evidence is that it includes both electrical function and tissue observation, rather than substituting impedance for tissue compatibility. Its conclusion depends on the specific probe scale, observation window, and animal model; it does not imply that any polymer electrode has no chronic inflammation, nor can it serve as a conclusion on human multi-year implantation safety. (Luan et al., 2017, Sci. Adv.; abstract and main-text search excerpts)

### Modular polymer arrays: long-term and multi-region acquisition

The platform of Chung et al. supported up to 1,024-channel acquisition in freely moving rats and reported unit recordings lasting at least 160 days. The paper also recorded device and implantation failures: in one group of 16 modules, 8 were used for unit activity, 2 for LFP, and 6 did not reach expected function (including problems with position, connection, and height-related low-quality signals). This shows that maximum supported channel count does not mean all modules succeed, and that chronic stability evidence cannot ignore failed samples. (Chung et al., 2019, Neuron; abstract and main-text search excerpts)

A later methods paper from the same team showed 375 units obtained from a set of 512 unit-recording channels, distributed across six recording locations. This result is a specific configuration, not a fixed ratio for all 1,024-channel systems. (Chung et al., 2019, JoVE; abstract)

### Neurotassel: assembly of independent flexible filaments

Guan et al. proposed Neurotassel, which can form deployable bundled structures through elastocapillary self-assembly. Its significance is a technical path combining a large number of extremely fine electrode filaments into a temporary mechanical whole while retaining independent flexible filaments. The 1,024 filaments in the paper are a scalable-structure demonstration and should not be interpreted as 1,024 verified long-term-trackable neurons. Material separation, spatial positions of independent filaments, and long-term function still require separate characterization. (Guan et al., 2019, Sci. Adv.; abstract)

### Neuralink 2019: measurements and limitations of a high-density prototype

Figures 7–8 of the white paper give recording results for System A in rats: one experiment had 1,280 implanted sites, of which 1,020 could be recorded simultaneously; the spike-detection site rate of that array was 43.4%, with other experiments reporting up to 70%. Multiple neighboring sites may detect the same spike, so this rate is not the number of single neurons or decoding accuracy. The report is a prototype study published by the developing entity, not an independent clinical control, and cannot be applied to later products. (Musk, 2019, JMIR; main text)

## Safety, reliability, and limitations of applicability

| Risk or failure | Manifestation and evaluation direction |
| --- | --- |
| Damage in establishing the tissue interface | Hemorrhage, blood–brain barrier disturbance, local tissue damage; flexible structures still require invasive procedures. |
| Mechanical deformation and position change | Buckling, film wrinkling, pulling at fixed ends, changed intracortical position; affects recording space and stability. |
| Metal trace fatigue | Cracks, resistance increase, intermittent open circuits; a static continuity test cannot identify all fatigue failures. |
| Interlayer separation and moisture absorption | Insulation degradation, bypass currents, adjacent-channel coupling; may appear as abnormally low impedance. |
| Site changes | Corrosion, coating shedding, impedance and noise changes; root cause cannot be judged from single-frequency impedance alone. |
| Tissue response | Inflammation, tissue remodeling, and neural-source position change; animal histology does not guarantee human long-term safety. |
| System burden | Power consumption, heat, cables, and data processing of multichannel front ends; not determined by the flexible probe material alone. |

Source: (Luan et al., 2017, Sci. Adv.; Chung et al., 2019, Neuron; Jorfi et al., 2015, J. Neural Eng.; FDA, 2021, Implanted BCI Guidance).

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] verification should be divided into material/structure specimens, complete electrodes, devices with connectors, implanted systems, and clinical-use evidence. Accelerated aging must show that the chosen environment has not changed the dominant failure mechanism; multi-year implantation life must not be claimed directly from a single acceleration factor. The FDA 2021 guidance addresses nonclinical testing and clinical study considerations for implanted BCI in patients with paralysis or amputation and is not an approval list for any polymer material or electrode. Current indications, sterilization, and MRI conditions of specific commercial models should be maintained according to actual regulatory documents.

## Related nodes

- 可伸缩与软组织匹配神经电极: General mechanical adaptation and stretchable-material mechanisms.
- Michigan 硅探针、Utah 微电极阵列: Other penetrating structures and technology lineages.
- 高密度微皮层脑电阵列（μECoG）: Adjacent cortical-surface thin-film arrays.
- Microelectrode materials and surface coatings: functional-site electrochemistry; microwire electrode arrays: independent filamentary conductor configurations.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Luan et al., 2017, Sci. Adv. | Luan L et al. Ultraflexible nanoelectronic probes form reliable, glial scar–free neural integration. | Sci. Adv. 3 (2017), e1601966 | https://pubmed.ncbi.nlm.nih.gov/28246640/ | Original animal study | Abstract and main-text search excerpts; NET and tissue interface, not extrapolated to humans |
| Chung et al., 2019, Neuron | Chung JE et al. High-Density, Long-Lasting, and Multi-region Electrophysiological Recordings Using Polymer Electrode Arrays. | Neuron 101, 21–31.e5 | https://doi.org/10.1016/j.neuron.2018.11.002 | Original animal study | Abstract and main-text search excerpts; channels, duration, and failed modules |
| Chung et al., 2019, JoVE | Chung JE et al. Chronic Implantation of Multiple Flexible Polymer Electrode Arrays. | J. Vis. Exp. (2019) | https://pubmed.ncbi.nlm.nih.gov/31633681/ | Research methods paper | Abstract; specific acquisition instance |
| Guan et al., 2019, Sci. Adv. | Guan S et al. Elastocapillary self-assembled neurotassels for stable neural activity recordings. | Sci. Adv. (2019) | https://pubmed.ncbi.nlm.nih.gov/30944856/ | Original research | Abstract; bundle configuration and scale |
| Musk, 2019, JMIR | Musk E; Neuralink. An Integrated Brain-Machine Interface Platform With Thousands of Channels. | J. Med. Internet Res. 21(10):e16194 | https://doi.org/10.2196/16194 | Developer research white paper | Journal main text Threads, Results, Figures 7–8; 2019 version and animal results |
| Jorfi et al., 2015, J. Neural Eng. | Jorfi M et al. Progress towards biocompatible intracortical microelectrodes for neural interfacing applications. | J. Neural Eng. (2015) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4428498/ | Professional review | Main-text search excerpts; materials and tissue interface |
| Bioinspired flexible electronics, 2020, Materials Today Bio | Bioinspired flexible electronics for seamless neural interfacing and chronic recording. | Materials Today Bio (title search) | https://www.sciencedirect.com/org/science/article/pii/S2516023023006056 | Review | Main-text search excerpts; NET-10 geometry; bibliographic details subject to publisher page |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | May 2021, final guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing | Regulatory guidance | Official scope statement; not a device-approval document |
