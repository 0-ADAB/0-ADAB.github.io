---
publish: true
aliases:
  - Flexible polymer intracortical electrode
  - Flexible polymer neural probe
  - Polymer-based intracortical microelectrode
  - Flexible thin-film intracortical probe
  - Polymer penetrating neural electrode
title: Flexible Polymer Intracortical Electrodes
description: Penetrating intracortical neural electrodes that use thin-film polymers as the primary support or insulating structure, covering multilayer interconnects, microscale mechanics, implantation-assist interfaces, chronic recording, and high-channel-count integration.
created: 2026-12-19T06:26:15.258Z
---

# Flexible Polymer Intracortical Electrodes

> **In one sentence:** Flexible polymer intracortical electrodes are a class of microelectrodes that use thin polymer layers to carry conductive traces and functional sites and acquire extracellular neural potentials through slender, flexible structures that enter the cortical parenchyma; they can improve the mechanical conditions of chronic neural interfaces by reducing structural bending stiffness and optimizing interconnects (Luan et al., 2017, Sci. Adv.; Chung et al., 2019, Neuron).

## Quick Understanding

Conventional silicon probes use silicon as the slender support; flexible polymer intracortical probes instead commonly sandwich metal conductors between insulating polymer films, with local openings forming tiny sites that contact tissue. The electrode itself does not identify neuronal identity; rather, it transfers nearby extracellular potentials to the recording electronics. With appropriate spatial sampling and downstream analysis, spike activity, local field potentials (LFPs), and neural population features used for decoding can be obtained.

The main tension in flexible design is that long-term implantation favors a structure that conforms to tissue as much as possible, whereas establishing an interface within tissue requires controlled positioning and sufficient mechanical support. Ultrathin probes bend easily, which helps reduce some mechanical loading, but they also buckle readily under axial compression. Devices studied may therefore use temporary supports, detachable delivery mechanisms, or bundled structures. Flexibility is not non-invasiveness, nor does it automatically imply the absence of glial responses, stretchability, freedom from fracture, or usability for life (Luan et al., 2017, Sci. Adv.; Guan et al., 2019, Sci. Adv.; Musk, 2019, JMIR).

## Device Definition and Function

| Object | Definition and boundaries |
| --- | --- |
| Flexible polymer intracortical electrode | Polymer films form the primary mechanical structure, with functional sites entering the cortical parenchyma; may be a single shank, multiple shanks, or independent fine filaments. |
| Multi-site polymer probe | Multiple openings distributed along a single film; sites may be distributed along the depth or laterally. |
| Ultraflexible electronic thread (NET) | A representative thin-film probe technology with an extremely small cross-section and bending stiffness; not a general term for all flexible polymer probes. |
| Flexible bundled microelectrode | Multiple independent flexible filaments form a bundle; after deployment, individual filaments may have different mechanical boundaries. |
| Michigan silicon probe | Planar microfabricated sites on silicon support shanks; even if the tail is a flexible cable, the shank is not a flexible polymer shank. |
| Utah array | Multiple silicon needles extend from a shared substrate into tissue; the mechanical configuration differs. |
| μECoG | Primarily records potentials from the cortical surface; polymers may also be used, but the recording location differs. |
| Stretchable and soft-tissue-matched neural electrodes | A mechanical technology class spanning structural forms; this node focuses on the specific construction, interconnects, and recording capabilities of penetrating polymer probes. |
| Microwire electrode | Independent conductive filaments form the main core; external insulation may be polymer; a polymer substrate carrying thin-film traces is not required. |

This node does not treat the commercial N1 implant, the 2019 Neuralink white-paper prototype, NET, or other research devices as the same product, nor does it treat a flexible cable or a polymer insulation layer itself as sufficient conditions for intracortical probe flexibility. Sources: (Luan et al., 2017, Sci. Adv.; Chung et al., 2019, Neuron; Musk, 2019, JMIR; Jorfi et al., 2015, J. Neural Eng.).

### Representative Technology Lineages

NET research takes reducing the burden on the implanted structure and tissue interface as its core; Chung et al. used modular polymer multi-site arrays to achieve large-scale recording across brain regions; Neurotassel research resolved the tension between flexibility and delivery through bundled assembly of independent microfilaments; the Neuralink 2019 white paper explored system scaling with independently positionable thin-film threads, dedicated recording electronics, and a delivery device. These studies each address different problems; their long-term reliability cannot be ranked directly by channel count, nor do they imply a single lineage of inheritance among the technologies.

## Physical Structure and Working Principles

### Multilayer Thin Films and Interconnects

| Structure | Function | Main engineering constraints |
| --- | --- | --- |
| Polymer support and dielectric layers | Form the thin-film profile, fix the traces in place, and isolate them from tissue fluid | Thickness, moisture absorption, wet dielectric properties, residual stress, dimensional stability |
| Metal thin-film traces | Transmit signals from each functional site to the connection end | Line width, thickness, resistance, bending strain, contact resistance |
| Electrode openings | Expose local conductive areas to electrolyte contact | Effective area, opening alignment, edge insulation, site uniformity |
| Site surface treatment | Alter frequency-dependent impedance and charge-exchange properties | Adhesion, coating damage, long-term electrochemical stability |
| Probe transition and tail | Transition from the microscale structure to connectable pads and the head end | Stress concentration, fatigue, lead pull, assembly yield |
| Temporary mechanical support interface | Assist the flexible structure in establishing its position within tissue in specific research architectures | Additional tissue burden from the support, residue after detachment, positioning deviation |
| Reference electrode and front end | Form the potential measurement chain | Reference stability, input impedance, noise, channel mapping |

Typical polymers include polyimide (PI), Parylene-C, and SU-8, among others, but not every material is suited to every use. PI can serve both as support and as the dielectric between traces; Parylene-C can be used for conformal insulation or as an auxiliary film in specific processes; SU-8 can form microstructures. Material names cannot substitute for actual thickness, process residues, interlayer adhesion, and biological evaluation. The 2019 Neuralink prototype encapsulated gold thin-film traces with PI and reported two site surface treatments; NET's extremely small thin-film cross-section is another implementation. Sources: (Musk, 2019, JMIR, Threads; Luan et al., 2017, Sci. Adv.; Jorfi et al., 2015, J. Neural Eng.).

### Bending Compliance and Axial Stability

In the approximation of a uniform, rectangular, linear-elastic beam with width $w$, thickness $t$, and Young's modulus $E$, the bending stiffness along the thickness direction is:

$$
B=EI=\frac{Ewt^3}{12}
$$

where $B$ has units of N·m². Thickness affects bending stiffness cubically; for the same material, width, and boundary conditions, halving the thickness reduces bending stiffness in that direction to one eighth. The other bending direction of a thin film may have a completely different stiffness. Real probes are multilayer composite structures; the positions of their metal layers, the neutral axis, and residual stress must all be taken into account, and the substrate modulus cannot be treated directly as the stiffness of the whole probe.

Under axial compression, the Euler critical buckling load of an ideal slender beam is:

$$
F_{\mathrm{cr}}=\frac{\pi^2 EI}{(KL)^2}
$$

$L$ is the free length, and $K$ is a boundary-dependent effective-length factor. This expression only explains why reducing bending stiffness or increasing the unsupported length lowers buckling resistance; real tissue is nonlinear, frictional, viscoelastic, and has complex interfaces, so not all assumptions hold, and it cannot be used to determine human implantation parameters. Long-term compliance within tissue and mechanical stability during interface establishment must be verified separately (Luan et al., 2017, Sci. Adv.; Guan et al., 2019, Sci. Adv.).

### Thin-Film Routing and Electrical Scales

The DC resistance of a uniform rectangular metal trace is approximately:

$$
R_{\mathrm{trace}}=\rho\frac{\ell}{w_m t_m}
$$

$\rho$ is the resistivity of the material (Ω·m), $\ell$ is the trace length (m), and $w_m,t_m$ are the trace width and thickness. Reducing line width can increase routing density but may increase resistance, sensitivity to manufacturing defects, and local temperature rise. Shortening the probe shank does not necessarily shorten the entire lead; total trace resistance should include the thin film, transitions, and connectors.

Parasitic capacitance forms between adjacent traces, between electrodes, and with the surrounding medium; the crude parallel-plate model $C\approx\epsilon A/d$ only indicates that thinning the dielectric or increasing overlap area may increase capacitance. In actual fine traces, fringe fields, multilayer stacks, and conductive tissue take the system far from ideal parallel-plate conditions. When high-impedance sites are connected through long interconnects to an amplifier, leakage, input capacitance, and crosstalk merit particular verification.

For a simplified series model of electrode impedance $Z_e(f)$ and front-end input impedance $Z_{\mathrm{in}}(f)$:

$$
H(f)=\frac{Z_{\mathrm{in}}(f)}{Z_e(f)+Z_{\mathrm{in}}(f)}
$$

Only when simplifying conditions such as the measurement reference, parasitic branches, and front-end characteristics hold can this expression approximately describe signal division. High input impedance and appropriate site impedance help reduce loading effects, but signal-to-noise ratio is still affected by tissue potentials, amplifier noise, movement, and so on. Detailed electrochemical metrics of electrode surface materials are maintained under "Microelectrode Materials and Surface Coatings".

### Neural Signals and Spatial Sampling

Intracortical electrodes measure extracellular voltage relative to a reference through the electrochemical interface between ionically conductive tissue and electronic conductors. Site geometry and distance affect recording amplitude; a small exposed area does not mean that only one neuron is recorded. Nearby sites may observe the same spike event; shared waveforms across multiple sites can be used for spike sorting, but may also produce correlated redundancy. Single-unit counts depend on screening, sorting, and stability criteria.

Channel counts should at least distinguish: physical sites, independent leads, inputs actually connected, simultaneously sampled channels, sites with valid signals, sites where spikes are detected, and units identified through analysis. The actual position of a flexible probe may also change with tissue displacement and deformation; complete in vivo three-dimensional spatial resolution cannot be inferred from site pitch on the fabrication drawing (Chung et al., 2019, Neuron; Musk, 2019, JMIR).

### Temporary Mechanical Assistance and Chronic Interfaces

Flexible probes can form a mechanical structure at deployment through a detachable support mechanism or a temporary dissolvable material; the aim is to separate, as far as possible, the rigidity required during deployment from the compliance desired for long-term retention. The mechanical-assistance principles of NET, Neurotassel, and Neuralink research differ. What must be evaluated is not only the nominal dimensions of the assistive mechanism, but also the total tissue-contact volume, mechanical load, positioning success rate, effective electrodes left behind, and long-term tissue response. Only engineering interfaces are described here; no invasive implantation procedure is provided.

### Verification Dimensions for Manufacturing and Packaging

Thin-film photolithography and patterning can support complex multi-site layouts; interfaces between conductors and insulating layers, opening edges, and tail transitions are usually areas requiring focused verification. Passing dry-state resistance after fabrication does not imply reliable wet-state insulation. Multichannel designs must also consider manufacturing yield, shorts between adjacent channels, and leakage paths, with independent sampling evaluations of devices from the same batch and from different batches where necessary. Polymer thin-film insulation is not synonymous with a hermetic metal or ceramic cavity (Jorfi et al., 2015, J. Neural Eng.; FDA, 2021, Implanted BCI Guidance).

## Key Technical Specifications and Performance

### Representative Device Parameters (Not to Be Combined into a Unified Specification)

| Parameter or metric | Value/range and units | Model and test conditions | Nature of the value | Source |
| --- | --- | --- | --- | --- |
| NET-10 cross-section | 10 × 1.5 µm² (dimensions in the two directions of the cross-section) | Luan et al. research-grade ultraflexible probe | Structural value from the paper | Luan et al., 2017, Sci. Adv.; Bioinspired flexible electronics, 2020, Materials Today Bio |
| Multichannel polymer probe | 32- and 64-channel devices | Chung et al. modular platform; not a fixed specification for a single filament | Design value from the paper | Chung et al., 2019, Neuron |
| System recording capability | 1,024 channels | Chung et al. modular platform in freely moving rats | System capability | Chung et al., 2019, Neuron |
| Single-unit recording duration | ≥160 days | Specific chronic animal experiments of Chung et al. | Measured recording period; does not represent all channels | Chung et al., 2019, Neuron |
| Neurotassel microfilament cross-section | 3 × 1.5 µm² | Guan et al. scalable microfilament structure | Design value | Guan et al., 2019, Sci. Adv. |
| Neurotassel scaling | 1,024 filaments, bundle diameter approximately 100 µm | Demonstration of assembled structure, not the number of simultaneously effective neural channels | Structural value from the paper | Guan et al., 2019, Sci. Adv. |
| Neuralink prototype array | Up to 96 threads, 32 sites per thread, 3,072 sites in total | 2019 white-paper prototype | Design capacity | Musk, 2019, JMIR |
| Neuralink prototype thread thickness and length | Nominally 4–6 µm; typically approximately 20 mm long | 2019 multilayer thin-film threads | Nominal values stated in the paper | Musk, 2019, JMIR |
| Representative site pitch | 50 µm | One thread in Neuralink 2019 Figure 7 | Structural value from the paper | Musk, 2019, JMIR |
| Neuralink System A | 1,020 simultaneous recordings from 1,280 implanted sites | One rat experiment in the white paper | Actual recording configuration | Musk, 2019, JMIR |

The NET cross-section, the Neurotassel single-filament cross-section, and Neuralink's thin-film thickness each describe different geometric quantities of different devices. They cannot be used directly to compare total implantation area or tissue impact. The number of manufacturable filaments and the number of in vivo recording channels of Neurotassel are also not the same metric.

### Recommended Performance Fields to Maintain

| Dimension | Metrics and conditions that should be explicitly recorded |
| --- | --- |
| Mechanical | Width, thickness, shank length, free length, bending direction, wet stiffness, cyclic deformation, and damage |
| Electrical | Metal trace resistance, site impedance spectrum, insulation leakage, interchannel coupling, and test medium |
| Acquisition | Sampling rate, ADC resolution, simultaneous channels, recording bandwidth, input-referred noise, and saturation rate |
| Physiological | Spike amplitude, SNR definition, unit-determining criteria, effective channel rate, referencing method |
| Chronic | Sample size at each time point, recording duration, failed channels, unit-identity determination across repeated recordings |
| Manufacturing | Full-circuit yield, assembly yield, site defects, connection continuity, batch differences |
| Tissue | Animal species, observation period, microvasculature and blood–brain barrier, glial and neuronal evaluation methods |

In the absence of a specific version of technical documentation, no unified impedance, stiffness, maximum indwelling time, stimulation rating, or human safety threshold is set for this category.

## Interfaces and Conditions of Use

- **Tissue interface:** Penetrating sites enter the brain parenchyma; actual postoperative site positions should be distinguished from nominal geometry. Tissue contact, fixation, and displacement conditions all affect the signal and long-term response.
- **Electrical interface:** Passive probes are typically connected to a dedicated multichannel low-noise front end and use the reference path specified by the system. The input impedance, input range, connectors, and channel mapping of the device and front end must match.
- **Mechanical interface:** Between the flexible segment and the rigid head end, all loads must be prevented from concentrating at the thin-film bend. A compliant recording structure does not mean that the connector is equally compliant.
- **Data interface:** Multichannel raw-data throughput depends on the actual number of channels acquired, the sampling rate, and the effective bit width; head-end multiplexing, data encoding, and wireless/wired transmission are handled by the system.
- **Stimulation interface:** If a specific device supports stimulation, the site material, insulation, stimulation output, and tissue safety conditions must be independently demonstrated; a recording site does not automatically become a qualified stimulation site merely because it is conductive.
- **Environmental and medical conditions:** Chronic implantation involves sterility, tissue compatibility, packaging, electrical and clinical-trial risk management; laboratory devices must not be used as clinical products.

The above principles are given in Luan et al. (2017), Chung et al. (2019), Musk (2019), and FDA (2021).

## Relationship to Brain–Computer Interfaces

In the invasive BCI signal chain, flexible polymer probes sit at the very front end of the bioelectric interface. They provide potential observables for motor intention, speech-related activity, sensory or other cognition-related neural features; specific tasks require research evidence with the appropriate location, signals, and subjects.

| BCI engineering goal | Potential value offered by such probes | Matters requiring separate verification |
| --- | --- | --- |
| High-dimensional neural observation | Multi-site thin films and dense interconnects | Usable channel rate, independent information content, real-time throughput |
| Cross-layer and cross-region recording | Probes of different lengths, layouts, or independent probes can be designed | In vivo position, cross-region temporal synchronization, reference consistency |
| Chronic decoding | Compliant structures may alleviate some mechanical mismatch | Long-term feature drift, channel failure, decoder recalibration |
| Bidirectional interface | Appropriate materials and circuits may support stimulation and recording | Safe charge injection, recovery from stimulation artifacts, closed-loop latency |

Existing animal recording studies can support hardware feasibility; the 2019 Neuralink prototype paper cannot substitute for later human-product versions and clinical data. Device geometry optimization, unit stability, and overall BCI functional performance are distinct levels of evaluation (Chung et al., 2019, Neuron; Musk, 2019, JMIR).

## Performance Validation and Research Evidence

### NET: Chronic Tissue-Interface Observations

Luan et al. evaluated ultraflexible NETs through chronic electrophysiology, two-photon imaging, and histology in mice, reporting local microvascular restoration and histological results showing no typical chronic glial scar under their design. The strength of the evidence lies in including both electrical function and tissue observations, rather than using impedance alone as a substitute for biocompatibility. The conclusions depend on the specific probe scale, observation window, and animal model; they cannot be extended to claim that any polymer electrode causes no chronic inflammation, nor can they serve as conclusions about the safety of multi-year human implantation. (Luan et al., 2017, Sci. Adv.; abstract and body-text search snippets)

### Modular Polymer Arrays: Long-Term and Multi-Region Recording

Chung et al.'s platform supports up to 1,024-channel acquisition in freely moving rats and reports unit recordings lasting at least 160 days. The paper also records device and implantation failures: in one group of 16 modules, 8 were used for unit activity, 2 for LFP, and 6 did not reach expected function (including issues with position, connections, and highly correlated low-quality signals). This shows that the maximum supported channel count does not mean that all modules succeed, and that chronic stability evidence cannot ignore failed samples. (Chung et al., 2019, Neuron; abstract and body-text search snippets)

A follow-up methods paper from the same technical team showed that a set of 512 unit-recording channels yielded 375 units distributed across six recording locations. This result is a specific configuration, not a fixed ratio for all 1,024-channel systems. (Chung et al., 2019, JoVE; abstract)

### Neurotassel: Assembly of Independent Flexible Filaments

Guan et al. proposed Neurotassel, which can form deployable bundled structures through elastocapillary self-assembly. Its significance lies in combining large numbers of extremely fine electrode filaments into a temporary mechanical whole while retaining independent flexible filaments as a technical approach. The 1,024 filaments in the paper are a demonstration of a scalable structure and should not be interpreted as having verified 1,024 neurons that can be tracked long-term. Material separation, the spatial positions of independent filaments, and long-duration function still need to be characterized separately. (Guan et al., 2019, Sci. Adv.; abstract)

### Neuralink 2019: Measurements and Limitations of the High-Density Prototype

Figures 7–8 of the white paper report recording results for System A in rats: in one experiment, there were 1,280 implanted sites in total, of which 1,020 could be recorded simultaneously; the array's spike-detecting site rate was 43.4%, and other experiments reported up to 70%. Multiple neighboring sites may detect the same spike, so this rate is not a single-neuron count or decoding accuracy. The report is a prototype study publicly released by the developer, not an independent clinical control, and cannot be applied to later products. (Musk, 2019, JMIR; main text)

## Safety, Reliability, and Applicability Limits

| Risk or failure | Manifestation and direction of evaluation |
| --- | --- |
| Injury during establishment of the tissue interface | Hemorrhage, blood–brain barrier disruption, local tissue injury; flexible structures still require invasive procedures. |
| Mechanical deformation and positional change | Buckling, thin-film wrinkling, traction at the fixed end, changes in position within tissue; affects recording space and stability. |
| Metal trace fatigue | Cracks, increased resistance, intermittent open circuits; static continuity tests are insufficient to identify all fatigue failures. |
| Interlayer separation and moisture absorption | Insulation degradation, shunt currents, coupling between adjacent channels; may manifest as abnormally low impedance. |
| Site changes | Corrosion, coating detachment, changes in impedance and noise; the root cause of failure cannot be determined from single-frequency impedance alone. |
| Tissue response | Inflammation, tissue remodeling, and changes in the location of neural sources; animal histological results do not guarantee long-term human safety. |
| System burden | Power consumption, heat, cabling, and data processing of the multichannel front end; not determined by the flexible probe material alone. |

Sources: (Luan et al., 2017, Sci. Adv.; Chung et al., 2019, Neuron; Jorfi et al., 2015, J. Neural Eng.; FDA, 2021, Implanted BCI Guidance).

Reliability validation should be divided into material/structural test specimens, complete electrodes, devices with connectors, implanted systems, and clinical-use evidence. Accelerated aging must demonstrate that the chosen environment does not alter the dominant failure mechanism; a single acceleration factor cannot be used to directly claim a multi-year implantation lifetime. The FDA 2021 guidance addresses nonclinical testing and clinical study considerations for implanted BCI devices in patients with paralysis or amputation; it is not an approval list for any polymer material or electrode. The current indications, sterilization, and MRI conditions of specific commercial models should be maintained according to the actual regulatory documents.

## Related Nodes

- [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/Stretchable and Soft-Tissue-Matched Neural Electrodes|Stretchable and Soft-Tissue-Matched Neural Electrodes]]: general mechanical matching and stretchable material mechanisms.
- [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/Michigan Silicon Probes|Michigan Silicon Probes]], [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/Utah Microelectrode Arrays|Utah Microelectrode Arrays]]: other penetrating structures and technology lineages.
- [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/High-Density Micro-Electrocorticography Arrays (uECoG)|High-Density Micro-Electrocorticography Arrays (uECoG)]]: adjacent cortical-surface thin-film arrays.
- Microelectrode materials and surface coatings: functional-site electrochemistry; microwire electrode arrays: independent filamentary conductor configurations.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Luan et al., 2017, Sci. Adv. | Luan L et al. Ultraflexible nanoelectronic probes form reliable, glial scar–free neural integration. | Sci. Adv. 3 (2017), e1601966 | https://pubmed.ncbi.nlm.nih.gov/28246640/ | Original animal study | Abstract and body-text search snippets; NET and tissue interface; not extrapolated to humans |
| Chung et al., 2019, Neuron | Chung JE et al. High-Density, Long-Lasting, and Multi-region Electrophysiological Recordings Using Polymer Electrode Arrays. | Neuron 101, 21–31.e5 | https://doi.org/10.1016/j.neuron.2018.11.002 | Original animal study | Abstract and body-text search snippets; channels, duration, and failed modules |
| Chung et al., 2019, JoVE | Chung JE et al. Chronic Implantation of Multiple Flexible Polymer Electrode Arrays. | J. Vis. Exp. (2019) | https://pubmed.ncbi.nlm.nih.gov/31633681/ | Methods paper | Abstract; specific acquisition example |
| Guan et al., 2019, Sci. Adv. | Guan S et al. Elastocapillary self-assembled neurotassels for stable neural activity recordings. | Sci. Adv. (2019) | https://pubmed.ncbi.nlm.nih.gov/30944856/ | Original research | Abstract; bundled configuration and scale |
| Musk, 2019, JMIR | Musk E; Neuralink. An Integrated Brain-Machine Interface Platform With Thousands of Channels. | J. Med. Internet Res. 21(10):e16194 | https://doi.org/10.2196/16194 | Developer research white paper | Journal main text Threads, Results, Figures 7–8; 2019 version and animal results |
| Jorfi et al., 2015, J. Neural Eng. | Jorfi M et al. Progress towards biocompatible intracortical microelectrodes for neural interfacing applications. | J. Neural Eng. (2015) | https://pmc.ncbi.nlm.nih.gov/articles/PMC4428498/ | Specialized review | Body-text search snippets; materials and tissue interface |
| Bioinspired flexible electronics, 2020, Materials Today Bio | Bioinspired flexible electronics for seamless neural interfacing and chronic recording. | Materials Today Bio (title search) | https://www.sciencedirect.com/org/science/article/pii/S2516023023006056 | Review | Body-text search snippets; NET-10 geometry; bibliographic details subject to the publication page |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted Brain-Computer Interface (BCI) Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | May 2021, final guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing | Regulatory guidance | Official scope statement; not a device approval document |
