---
publish: true
aliases:
  - Michigan probe
  - Michigan-style silicon probe
  - Michigan-style microelectrode
  - Planar silicon neural probe
  - 密歇根型硅微电极
  - Michigan 型硅探针
title: Michigan Silicon Probes
description: Planar multit-site penetrating neural electrodes from the silicon micromachining technology lineage of the University of Michigan, covering probe shanks, thin-film interconnects, electrode interfaces, mechanical scale, model specifications, and chronic recording evidence.
created: 2026-12-19T06:26:15.243Z
---

# Michigan Silicon Probes

> **One-sentence introduction:** Michigan-style silicon probes are a category of planar penetrating multisite neural microelectrode technology developed from silicon micromachining research associated with the University of Michigan. They use silicon probe shanks to carry microelectrodes and thin-film interconnects arranged along depth or laterally, supporting multichannel recording of extracellular neural activity (Najafi et al., 1985, IEEE Trans. Electron Devices; Jorfi et al., 2015, J. Neural Eng.).

## Quick Understanding

A traditional single microwire electrode typically picks up nearby extracellular potentials at its exposed site. Michigan-style silicon probes use micromachining technology to arrange multiple independent recording sites on a single slender silicon shank, and can also integrate multiple shanks into an array. Different sites can obtain potential signals from different tissue depths or locations, supporting analysis of activity across layers of a brain region and recording of neuronal populations.

The core feature of Michigan probes is the planar micromachined structure and designable site geometry, not a fixed channel count or material recipe. Traditional passive silicon probes mainly route each site's signal through separate thin-film traces to an external amplifier; later silicon probes can also be combined with active electronics. The high-density CMOS probe Neuropixels continues some technical ideas of silicon micromachining and multisite recording, but has dedicated programmable channels and an integrated electronics architecture and should not share one set of specifications with classic passive Michigan probes (Najafi et al., 1985, IEEE Trans. Electron Devices; Jun et al., 2017, Nature).

## Device Definition and Function

"Michigan probe" usually describes a historical technology lineage and a planar silicon microelectrode configuration, not a single commercial model on sale. This node focuses on classic and subsequent passive Michigan-style silicon probes, while noting their technical connection to active probes, and does not expand on all silicon-based microelectrode products.

| Object | Function and boundary |
| --- | --- |
| Shank | An elongated silicon support structure carrying sites and interconnects; one shank can contain multiple recording sites. |
| Recording site | A locally exposed conductive region forming an electrochemical interface with tissue. |
| Michigan-style single-shank probe | Multiple sites arranged along a single planar silicon shank, usable for across-depth recording. |
| Michigan-style multi-shank array | Multiple planar silicon shanks forming a lateral and depth sampling structure; each shank can contain one or more sites. |
| Passive silicon probe | The probe body mainly carries electrodes and interconnects; recording signals are processed by an external front end. |
| Active silicon probe | Integrates active electronics on the probe or a nearby base; specific location and channel architecture depend on design. |
| Utah electrode array | Classic structure is a three-dimensional array of penetrating needles, usually with recording sites at the tips; different from the Michigan-style planar multisite structure. |
| Neuropixels | A named high-density CMOS probe series integrating site selection, amplification, multiplexing, and digitization; generational specifications should be maintained independently. |
| Microwire or tetrode electrodes | Recording achieved by separate fine conductors and corresponding arrangements, distinct from planar silicon-substrate thin-film processes. |

Source: (Jorfi et al., 2015, J. Neural Eng.; Najafi et al., 1985, IEEE Trans. Electron Devices; Kipke et al., 2003, IEEE TNSRE; Jun et al., 2017, Nature).

The number of recording sites, number of routed signal lines, number of simultaneously acquired channels, and number of finally identified neurons cannot be directly equated. Michigan-style probes overlap with broad planar microelectrodes, silicon probes, and deep recording electrodes, but these terms are not fully synonymous.

### Technological Evolution and Historical Identity

| Year | Representative work | Technical significance |
| --- | --- | --- |
| 1970 | Wise, Angell, and Starr's integrated-circuit approach to microelectrodes | Developed extracellular microelectrodes using semiconductor-processing ideas. |
| 1975 | Wise and Angell's low-capacitance multielectrode probe | Treated interconnects and parasitic capacitance as important recording design issues. |
| 1985 | Najafi, Wise, and Mochizuki's high-yield multichannel array | Demonstrated planar silicon shanks, multilayer insulated thin-film traces, and compatibility with integrated electronics. |
| 1988 | Drake et al.'s planar multisite intracortical single-unit recording | Evaluated the actual extracellular recording performance of the structure. |
| 1990 | Najafi, Ji, and Wise's silicon probe scaling study | Studied scaling constraints of micromachined geometry, mechanical strength, and channel crosstalk. |
| 2003–2004 | Kipke, Vetter, et al.'s chronic implant recording | Provided quantitative evidence for long-term recording of multi-shank and planar silicon probes in rodents. |

Source: (Wise et al., 1970, IEEE Trans. Biomed. Eng.; Wise & Angell, 1975, IEEE Trans. Biomed. Eng.; Najafi et al., 1985, IEEE Trans. Electron Devices; Drake et al., 1988, IEEE Trans. Biomed. Eng.; Najafi et al., 1990, IEEE Trans. Biomed. Eng.; Kipke et al., 2003, IEEE TNSRE; Vetter et al., 2004, IEEE Trans. Biomed. Eng.).

The above are verified representative literature nodes, not an exclusive complete invention history, and do not claim that all later planar silicon probes evolved directly from one product.

## Physical Structures and Operating Principles

### Planar Silicon Micromachined Structure

| Component | Structural function and limitation |
| --- | --- |
| Silicon support shank | Provides geometry, mechanical support, and site positioning. The silicon substrate does not necessarily serve as the recording electrode conductor. |
| Recording site | Locally exposed conductive region coupling extracellular potentials through the electrode–tissue interface. |
| Thin-film conductor | Connects each site to the base or related circuitry within the plane of the shank. |
| Insulation layer | Isolates interconnects from surrounding media and other lines while leaving functional site openings. |
| Probe base and pads | Expand connection area and support connection to external connectors or flexible interconnects. |
| Flexible or other connection lines (by design) | Carry signals between the recording end and the base, affecting mechanical stress and the recording chain. |
| Bracket, header, and reference path | Support corresponding assembly and potential reference; structure varies with acute or chronic use protocols. |

The classic structure of Najafi et al. (1985) used deep boron diffusion and anisotropic etch-stop techniques to form the silicon support body, with thin-film trace materials including polysilicon or tantalum, insulated above and below by silicon nitride and silicon dioxide. This description belongs to the paper's device, not a unified manufacturing recipe for modern commercial Michigan-style probes. Other silicon micromachining routes and insulation and metal systems can also realize planar probes (Najafi et al., 1985, IEEE Trans. Electron Devices; Jorfi et al., 2015, J. Neural Eng.).

### Recording Sites and Geometric Arrangement

| Layout | Spatial sampling characteristic |
| --- | --- |
| Single-column linear sites | Sample multiple depths along the shank length, suitable for analysis of across-layer potentials and population activity. |
| Double-column or staggered sites | Adjacent sites can obtain different spatial waveforms of the same local discharge, aiding multichannel identification. |
| Clustered sites (polytrode, etc.) | Arrange multiple adjacent sites in a local region, balancing spatial waveforms with single-unit separation. |
| Multi-shank array | Expands lateral coverage; actual geometry depends on shank spacing, shank length, and site distribution on each shank. |

Site pitch usually describes the geometric distance between centers of adjacent sites, but complex staggered layouts can have pitches in different directions. For an ideal single uniform column of $N$ sites with adjacent center distance $d$, the span between the first and last centers is $(N-1)d$. This mathematical relation does not include the size of the sites themselves, so it may differ from a manufacturer's total coverage length defined by the outer edges of the sites.

Shank length, usable longitudinal span of sites, and the actual brain depth recorded are also different. Actual recording position needs to be determined by combining tissue anatomy and probe location evidence; nominal shank length cannot be interpreted directly as effective neural recording coverage depth (NeuroNexus, consulted 2026, A1x16-3mm-100-177; Jorfi et al., 2015, J. Neural Eng.).

### Extracellular Potentials and Measurement Boundaries

Under the ideal approximation of a low-frequency quasistatic, homogeneous infinite, isotropic ohmic conducting medium, the potential caused by a point current source can be written as:

$$
\phi(r)=\frac{I}{4\pi\sigma r}
$$

$I$ is the point-source current (A), $\sigma$ is medium conductivity (S/m), $r$ is distance (m), and $\phi$ is the potential relative to a distant reference (V). This expression is only a basic model for understanding the relationship between distance, tissue conduction, and extracellular potential; real neurons have distributed transmembrane currents, sources and sinks, boundaries, and anisotropy, so a neuron should not be approximated as a single isolated point source to precisely predict recording range.

The direct observable of extracellular recording is the voltage relative to a reference potential, not the intracellular membrane potential of a neural cell. Action-potential-related spikes and local field potential (LFP) can be characterized from recording data in appropriate frequency bands; their origins, spatial summation, and processing conventions differ. The geometric spacing of recording sites cannot be interpreted directly as physiological spatial resolution or the minimum distance between neurons that can be individually identified.

### Electrode–Tissue Impedance and Noise

An electrochemical interface with frequency-dependent behavior forms between an electrode site and body fluid. A simplified equivalent model can be constructed from access resistance, interface capacitance, and charge-transfer-related terms; real impedance may require non-ideal models such as a constant phase element. Measured impedance includes material, geometric area, effective surface area, medium, measurement reference, and frequency conditions.

For ideal equilibrium thermal noise under a specified frequency band and approximately constant impedance in a purely resistive condition, the root-mean-square voltage noise is:

$$
v_{\mathrm{n,rms}}=\sqrt{4k_BT R\Delta f}
$$

$k_B$ is the Boltzmann constant (J/K), $T$ is absolute temperature (K), $R$ is resistance (Ω), and $\Delta f$ is measurement bandwidth (Hz). For real complex impedance, thermal noise evaluation requires consideration of the real part of impedance and frequency integration; the 1 kHz impedance magnitude cannot be inserted directly into this formula to predict complete electrode noise. Interfacial electrochemical noise, amplifier noise, and external interference can also contribute to recording noise.

Reducing site geometric area may raise impedance, but surface morphology and coatings alter the actual interface. A smaller site does not automatically guarantee a higher signal-to-noise ratio, and lower impedance does not automatically guarantee that more single neurons can be identified. Site area, material, 1 kHz impedance, full-band noise, spike amplitude, and number of separable units should be recorded separately (Jorfi et al., 2015, J. Neural Eng.; NeuroNexus, consulted 2026, A1x16-3mm-100-177).

### Mechanical Scale, Stiffness, and Penetrating Structure

For a uniform rectangular-cross-section beam when bending along the thickness direction is considered, the second moment of area is:

$$
I_b=\frac{wt^3}{12}
$$

where $w$ is width (m), $t$ is thickness along the bending direction (m), and $I_b$ has units of m⁴. In a linear-elastic small-deformation beam model, bending stiffness is $EI_b$, where $E$ is the Young's modulus in the corresponding direction (Pa).

This relationship shows that changing thickness has a significant effect on bending stiffness, but silicon has crystallographically dependent mechanical properties, and real probes also have tapered geometry, thin-film residual stress, connection constraints, and fracture defects. For an ideal slender column, linear elasticity, and specified end conditions, the Euler buckling load satisfies:

$$
F_{\mathrm{cr}}=\frac{\pi^2 EI_b}{(KL)^2}
$$

$L$ is the effective geometric length, $K$ is a dimensionless end-condition coefficient, and $F_{\mathrm{cr}}$ has units of N. This expression only explains the influence of structural scale and boundary conditions and cannot serve as a load limit for clinical implantation tools, insertion control, or a basis for human manipulation.

Najafi et al. (1990) studied the effects of silicon probe scaling on strength, stiffness, and electrical crosstalk. Reducing shank cross-section helps shrink the structural footprint and changes compliance; it may also increase constraints on mechanical failure and interconnect routing. A thin, bendable silicon shank is also not equivalent to a low-modulus flexible polymer probe (Najafi et al., 1990, IEEE Trans. Biomed. Eng.; Jorfi et al., 2015, J. Neural Eng.).

### Passive Recording and Interconnect Chain

Classic passive probes route each site's voltage through thin-film conductors and external connectors to an amplifier, after which acquisition electronics filter and digitize it. Long, thin thin-film interconnects can produce resistance, capacitance, and adjacent-channel coupling, and high-impedance electrodes are also more susceptible to input loading and external electric fields. When different sites use a common reference or other configurations, the reference state affects the observed signal.

Active buffering, multiplexing, and digitization near the electrodes can change the signal chain, but also introduce power consumption, heat, and packaging requirements. The 1985 original research already proposed compatibility with on-chip MOS circuits, but this cannot justify calling all probes in that paper modern active probes with a complete on-chip ADC (Najafi et al., 1985, IEEE Trans. Electron Devices; Jun et al., 2017, Nature).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions and significance |
| --- | --- | --- |
| Number of shanks and layout | count, geometry diagram | Distinguish single-shank, multi-shank, planar, and three-dimensional combinations. |
| Shank length, width, thickness, and tapered geometry | mm, µm | Specify dimension reference location and specific version. |
| Number of sites and geometric area | count, µm² | Distinguish physical sites from effective recording channels. |
| Site pitch and span | µm, mm | Specify direction, center distance, or outer-edge convention. |
| Site material and surface treatment | material, model | Do not infer coating or electrochemical capability from bare substrate. |
| Impedance and phase | Ω, angle, frequency | Specify medium, excitation, and reference. |
| Input-referred noise | µV RMS | Specify the whole recording chain, frequency band, and input state. |
| Interconnect crosstalk | %, dB | Indicate frequency, test signal, and adjacent paths. |
| Mechanical strength and compliance | Pa, N, stiffness, etc. | Specify geometry, crystallographic orientation, and test boundaries. |
| Number of recorded units and SNR | count, ratio, dB | Depends on classification algorithm, quality criteria, brain region, and recording conditions. |
| Long-term functional continuity | days, weeks, ratio | Distinguish device function, site function, and tracking of the same neuron. |

Source: (Najafi et al., 1990, IEEE Trans. Biomed. Eng.; Vetter et al., 2004, IEEE Trans. Biomed. Eng.; Jorfi et al., 2015, J. Neural Eng.).

### Classic Research Device: The 1985 High-Yield Array

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Typical shank length | 3 mm | Typical structure in the paper | Research design | (Najafi et al., 1985, IEEE Trans. Electron Devices) |
| Typical shank width | 50 µm | Same structure | Research design | Ibid. |
| Typical thickness | 15 µm | Same structure | Research design | Ibid. |
| Fabrication yield | over 80% | Micromachining process described by the authors | Research-reported value | Ibid. |
| Traces and insulation | Polysilicon or tantalum; silicon nitride and silicon dioxide | Material system described in the paper | Research structure | Ibid. |

The paper mentions the development of a 10-channel signal processor; this belongs to the development work described at the time, and it cannot be inferred that all fabricated probes integrated that processor or had only 10 physical recording sites. Fabrication yield also does not equal long-term implantation success rate.

### Scaling Study: The 1990 Silicon Microelectrode

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Reduced silicon substrate thickness | 8 µm | Boron etch-stop technique in the paper | Research-reported geometry | (Najafi et al., 1990, IEEE Trans. Biomed. Eng.) |
| Reduced silicon substrate width | 16 µm | Same scaling study | Research-reported geometry | Ibid. |
| Feature size | 1 µm | Trace/array micromachining scale discussed in the paper | Research conclusion | Ibid. |
| Inter-channel electrical crosstalk | below 1% | Conclusion on feature scale described in the paper | Research-reported value | Ibid. |

This note is based on the formal abstract and did not obtain complete test frequencies, sample counts, or measurement tables for each probe geometry. The 1 µm is a micromachining feature size, not a neural recording site pitch, spatial resolution of recorded neurons, or actual tissue damage range.

### Commercial Research Device: NeuroNexus A-Series

NeuroNexus research planar silicon probes embody configurable geometry in Michigan-style design. The following two specific models have the same shank length and site spacing listed on the official page but different site areas; this node does not merge them into one model.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Shank and channel count | 1 shank, 16 channels | A1x16-3mm-100-177 | Manufacturer nominal | (NeuroNexus, consulted 2026, A1x16-3mm-100-177) |
| Shank length | 3 mm | Same model | Manufacturer nominal | Ibid. |
| Site area | 177 µm² | Same model | Manufacturer nominal | Ibid. |
| Site pitch | 100 µm | Same model | Manufacturer nominal | Ibid. |
| Site material | Iridium | Same model | Manufacturer nominal | Ibid. |
| Substrate thickness options | 15 or 50 µm | Same model, optional configurations | Manufacturer nominal | Ibid. |
| Shank and channel count | 1 shank, 16 channels | A1x16-3mm-100-703 | Manufacturer nominal | (NeuroNexus, consulted 2026, A1x16-3mm-100-703) |
| Site area | 703 µm² | Same model | Manufacturer nominal | Ibid. |
| Site pitch and shank length | 100 µm, 3 mm | Same model | Manufacturer nominal | Ibid. |
| Site material | Iridium | Same model | Manufacturer nominal | Ibid. |
| Substrate thickness options | 15 or 50 µm | Same model, optional configurations | Manufacturer nominal | Ibid. |

The official table also lists vertical spans of 1515 and 1530 µm for the two models, which are not the same as the 1500 µm first-to-last center span calculated from 16 sites at 100 µm center pitch. The webpage does not fully explain the span calculation; this note retains the possible measurement-boundary difference and does not declare either value erroneous. The specific impedance distributions, assembly versions, mechanical fatigue, and stimulation capability of the two models require corresponding documentation; both are for research use and do not constitute permission for human implantation.

## Interfaces and Conditions of Use

- **Neural tissue interface:** Verify probe geometry, site material, intended recording range, and tissue conditions. The relative position of probe and tissue may change over time; this note does not provide implantation or explantation procedures.
- **Recording electronics interface:** For passive probes, verify external headstage input impedance, noise, channel count, reference, and filtering. The number of sites need not equal the number of channels an external device can acquire simultaneously.
- **Mechanical and connection interfaces:** Preserve the identity of the base, flexible interconnects, connectors, and fixation structures; connection state and relative motion affect actual recording.
- **Site and channel mapping:** Preserve probe geometry, the channel corresponding to each electrode, reference location, bad channels, and recording configuration, avoiding confusion between site ordering and anatomical depth.
- **Tissue and signal localization:** Anatomical location is determined by corresponding tissue-localization evidence and cannot be inferred solely from probe length or recording channel number.
- **Data and maintenance:** Retain model, batch, packaging, surface treatment, impedance test conditions, acquisition system, and long-term recording status; statistics from different experiments or devices must be stored independently.

Source: (Kipke et al., 2003, IEEE TNSRE; Vetter et al., 2004, IEEE Trans. Biomed. Eng.; Jorfi et al., 2015, J. Neural Eng.; NeuroNexus, consulted 2026, A1x16-3mm-100-177).

## Relationship to Brain–Computer Interfaces

Michigan-style silicon probes mainly serve neural signal readout in invasive brain–computer interfaces (BCI). Multiple sites arranged along a shank support simultaneous observation of activity at multiple depths, providing data for research on neural coding, population dynamics, and intracortical control signals.

| BCI-related use | Information provided by the probe | Requires independent verification |
| --- | --- | --- |
| Intracortical spike recording | Waveforms related to extracellular discharges near sites | Single-unit isolation, recording stability, signal origin. |
| LFP recording | Field potential data from multiple locations | Reference, frequency band, volume conduction, and tissue location. |
| Movement-related neural decoding research | Population discharge and field potential features | Task design, data partitioning, online control performance. |
| Chronic neural interface | Electrode and neural activity recordings across time | Tissue reaction, bad channels, connection state, and functional continuity. |

Source: (Drake et al., 1988, IEEE Trans. Biomed. Eng.; Kipke et al., 2003, IEEE TNSRE; Vetter et al., 2004, IEEE Trans. Biomed. Eng.).

A probe directly measures extracellular voltage; neuronal identity and discharge events are usually obtained through corresponding signal processing and sorting. Spikes recorded across days or weeks cannot directly prove that the same neuron was continuously identified, nor can chronic animal recording be directly interpreted as clinical motor BCI effectiveness.

If a specific silicon probe also supports electrical stimulation, this must be confirmed separately by model, site material, electrochemical conditions, and system safety evidence; recording performance cannot substitute for allowable stimulation output and tissue safety evaluation.

## Performance Validation and Research Evidence

### Early Studies of Planar Multisite Recording

Drake et al. (1988) published a performance study of planar multisite microprobes in recording extracellular intracortical single-unit activity. This is an important document in the transition of Michigan-style probes from micromachined structures to actual neural recording validation. Currently verifiable PubMed records include title, authors, journal, and DOI, but no abstract or full text supporting specific sample counts, signal-to-noise ratios, or spatial selectivity was obtained. Therefore this node uses it only as a historical research entry point and does not give unverified quantitative experimental results (Drake et al., 1988, IEEE Trans. Biomed. Eng.).

### 2003 Chronic Four-Shank Array Study

Kipke et al. (2003) studied a 16-channel planar silicon array with 4 penetrating shanks and 4 recording sites per shank; the chronic assembly included an integrated silicon ribbon cable and a percutaneous connector.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Research sample | 6 rats | Consecutively enrolled animal series | Research sample | (Kipke et al., 2003, IEEE TNSRE) |
| Probe structure | 4 shanks, 4 sites per shank, 16 channels | Same chronic study array | Research configuration | Ibid. |
| Spikes recorded beyond 6 weeks | 5/6 (83%) | Implanted arrays in this study | Research observation | Ibid. |
| Still functional beyond 28 weeks | 4/6 (66%, per authors' original wording) | Same study | Research observation | Ibid. |
| Sites with spikes during continuous recording | over 80% per animal | Multiple recording sessions described in the abstract | Research-reported value | Ibid. |

This result provides chronic recording evidence for a specific planar silicon array. Functional duration is not equivalent to preservation of single-neuron identity; 4/6 is the proportion of samples still functional up to the corresponding time, not an average device lifespan or a universal survival rate for all Michigan-style probes.

### 2004 Long-Term Reliability Study

Vetter et al. (2004) evaluated long-term function and signal quality of 14 silicon-substrate micromachined probes in 10 rodents.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Number of animals and probes | 10, 14 | Consecutive study series | Research sample | (Vetter et al., 2004, IEEE Trans. Biomed. Eng.) |
| Longest reported recording time | 127 d | Study described in the paper's abstract | Research observation | Ibid. |
| Probes remaining functional during evaluation | 13/14 (93%) | Corresponding evaluation period | Research observation | Ibid. |
| Sites continuously recording discriminable spikes | over 90% | Amplitude and waveform discrimination conditions described in the abstract | Research result | Ibid. |

The original study's histological observations support the feasibility of maintaining electrical contact under those experimental conditions, but cannot prove that all tissue had no inflammation or chronic degeneration. The two chronic studies are recorded separately and are not added into a single independent clinical sample or unified failure rate; it has not been re-verified whether animals were shared, devices reused, or more detailed per-probe censoring information exists.

### Hierarchy of Recording and Reliability Evaluation

| Validation level | Conclusions it can support | Cannot directly replace |
| --- | --- | --- |
| Micromachining and microscopic characterization | Structural dimensions, fabrication consistency | In vivo recording results. |
| Electrical bench and saline testing | Impedance, crosstalk, front-end noise | Real neuronal signals or long-term tissue reaction. |
| Mechanical characterization | Stiffness and strength under specific conditions | Safety in individual tissue. |
| Acute animal recording | Signals in specific brain regions and conditions | Long-term recording stability. |
| Chronic animal studies | Continuity of recording function and corresponding tissue evidence | Long-term human effectiveness. |
| Online BCI evaluation | Neural control effects in specific tasks | Individual probe performance or medical authorization. |

Source: (Najafi et al., 1990, IEEE Trans. Biomed. Eng.; Kipke et al., 2003, IEEE TNSRE; Vetter et al., 2004, IEEE Trans. Biomed. Eng.; Jorfi et al., 2015, J. Neural Eng.).

## Safety, Reliability, and Limitations

| Risk or limitation | Mechanism and evidence boundary |
| --- | --- |
| Tissue-penetration-related damage | Related to geometry, tissue, and implantation process; reducing shank cross-section cannot guarantee no damage. |
| Silicon shank fracture or mechanical failure | Silicon brittleness, geometry, and mechanical loads can affect reliability. |
| Micromotion and relative displacement | Can change the spatial relationship between electrode and neuron, mechanical load, and recording quality. |
| Foreign-body reaction and tissue changes | Neuroinflammation, glial reaction, and other tissue changes can affect the long-term electrode interface. |
| Degradation of sites and insulation | May involve material changes, leakage, crosstalk, or signal attenuation. |
| Connection and fixation failure | State of wires, pads, and connectors can affect channel function. |
| Interpretation of signal quality | Changes in unit count, amplitude, or impedance do not necessarily have a unique failure cause. |
| Clinical applicability | Chronic animal results and research-use commercial specifications do not equal human approval or therapeutic effect. |

Source: (Jorfi et al., 2015, J. Neural Eng.; Najafi et al., 1990, IEEE Trans. Biomed. Eng.; Kipke et al., 2003, IEEE TNSRE; Vetter et al., 2004, IEEE Trans. Biomed. Eng.).

Long-term recording with traditional planar silicon probes is affected by multiple factors: materials, geometry, packaging, connections, tissue, and neural signals. This note did not obtain complete human biocompatibility, sterilization, long-term mechanical, and regulatory reports for the listed commercial devices, does not claim they are approved for clinical use, and does not provide implantation, explantation, device modification, or human electrical stimulation protocols.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wise et al., 1970, IEEE Trans. Biomed. Eng.) | K. D. Wise, J. B. Angell, A. Starr. An integrated-circuit approach to extracellular microelectrodes | IEEE Transactions on Biomedical Engineering 17(3), 238–247 | [DOI](https://doi.org/10.1109/TBME.1970.4502738) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/5431636/) | Foundational research; bibliographic record | Historical entry for silicon micromachined electrodes; no specific parameters extracted from it. |
| (Wise & Angell, 1975, IEEE Trans. Biomed. Eng.) | K. D. Wise, J. B. Angell. A low-capacitance multielectrode probe for use in extracellular neurophysiology | IEEE Transactions on Biomedical Engineering 22(3), 212–219 | [DOI](https://doi.org/10.1109/TBME.1975.324562) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/1116854/) | Original hardware research; bibliographic record | History of low-capacitance multielectrode probes; full-text parameters not verified. |
| (Najafi et al., 1985, IEEE Trans. Electron Devices) | K. Najafi, K. D. Wise, T. Mochizuki. A high-yield IC-compatible multichannel recording array | IEEE Transactions on Electron Devices 32(7), 1206–1211 | [DOI](https://doi.org/10.1109/T-ED.1985.22102) · [IEEE](https://ieeexplore.ieee.org/document/1484848/) | Original device research; publisher abstract | Silicon shanks, materials, typical dimensions, fabrication yield, and integrated-circuit compatibility. |
| (Drake et al., 1988, IEEE Trans. Biomed. Eng.) | K. L. Drake, K. D. Wise, J. Farraye, D. J. Anderson, S. L. BeMent. Performance of planar multisite microprobes in recording extracellular single-unit intracortical activity | IEEE Transactions on Biomedical Engineering 35(9), 719–732 | [DOI](https://doi.org/10.1109/10.7273) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/3169824/) | Original recording research; bibliographic record | Historical planar multisite single-unit study; quantitative results not obtained. |
| (Najafi et al., 1990, IEEE Trans. Biomed. Eng.) | K. Najafi, J. Ji, K. D. Wise. Scaling limitations of silicon multichannel recording probes | IEEE Transactions on Biomedical Engineering 37(1), 1–11 | [DOI](https://doi.org/10.1109/10.43605) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/2303265/) | Original hardware research; abstract | Silicon scaling, feature size, stiffness, and crosstalk conclusions. |
| (Kipke et al., 2003, IEEE TNSRE) | Daryl R. Kipke, Rio J. Vetter, Justin C. Williams, Jamille F. Hetke. Silicon-substrate intracortical microelectrode arrays for long-term recording of neuronal spike activity in cerebral cortex | IEEE Transactions on Neural Systems and Rehabilitation Engineering 11(2), 151–155 | [DOI](https://doi.org/10.1109/TNSRE.2003.814443) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/12899260/) | Chronic animal study; abstract | 6 rats, four-shank structure, and 6-week and 28-week functional continuity. |
| (Vetter et al., 2004, IEEE Trans. Biomed. Eng.) | Rio J. Vetter, Justin C. Williams, Jamille F. Hetke, Elizabeth A. Nunamaker, Daryl R. Kipke. Chronic neural recording using silicon-substrate microelectrode arrays implanted in cerebral cortex | IEEE Transactions on Biomedical Engineering 51(6), 896–904 | [DOI](https://doi.org/10.1109/TBME.2004.826680) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/15188856/) | Chronic animal study; abstract | 10 animals, 14 probes, 127 days, 13/14, and site recording performance. |
| (Jorfi et al., 2015, J. Neural Eng.) | Mehdi Jorfi, John L. Skousen, Christoph Weder, Jeffrey R. Capadona. Progress towards biocompatible intracortical microelectrodes for neural interfacing applications | Journal of Neural Engineering 12(1), 011001 | [DOI](https://doi.org/10.1088/1741-2560/12/1/011001) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4428498/) | Technical review; abstract and Michigan-style section | Technical classification, mechanical and neuroinflammation-related failure issues. |
| (NeuroNexus, consulted 2026, A1x16-3mm-100-177) | NeuroNexus. Linear Single-Shank 16-Channel Probe, 3 mm; A1x16-3mm-100-177 | Official model specification webpage, consulted 2026-12-08 | [Official site](https://www.neuronexus.com/products/electrodes/probe/prb_acl--a1x16_3mm_100_177) | Manufacturer materials | Specific model sites, shank geometry, material, thickness options, and research use. |
| (NeuroNexus, consulted 2026, A1x16-3mm-100-703) | NeuroNexus. Linear Single-Shank 16-Channel Probe, 3 mm; A1x16-3mm-100-703 | Official model specification webpage, consulted 2026-12-08 | [Official site](https://www.neuronexus.com/products/electrodes/probe/prb_acl--a1x16_3mm_100_703) | Manufacturer materials | Another independent area configuration, not a mixed specification of the 177 µm² model. |
| (Jun et al., 2017, Nature) | James J. Jun et al. Fully integrated silicon probes for high-density recording of neural activity | Nature 551, 232–236 | [DOI](https://doi.org/10.1038/nature24636) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5955206/) | Original active-probe research; abstract | Structural boundary of integrated active silicon probes; not classic Michigan specifications. |
