---
publish: true
aliases:
  - Microwire electrode array
  - Microwire neural array
  - Intracortical microwire array
  - Microwire bundle
  - Microwire neural electrode array
  - Micro-wire electrode array
title: Microwire Electrode Arrays
description: A neural electrode array composed of multiple independent microscale conductive wires together with insulation, support, and connection structures, covering single wires, multi-wire bundles, chronic neural recording, and microwire–CMOS high-density integration.
created: 2026-12-19T06:26:15.254Z
---

# Microwire Electrode Arrays

> **One-sentence introduction:** A microwire electrode array is a device that integrates multiple microscale conductive wires with locally exposed functional sites into a multichannel neural interface; it can acquire extracellular potentials through microwires distributed at different locations in neural tissue and is used in neural population electrophysiology and invasive brain–computer interface research (Nicolelis et al., 2003, PNAS; Obaid et al., 2020, Sci. Adv.).

## Quick understanding

The basic unit of a microwire electrode is a fine conductor whose non-recording portions are appropriately insulated, with the exposed end forming an electrical interface with tissue. Multiple microwires form an array through a scaffold, spacer structures, bundling, or connecting modules. Common functional configurations include regular parallel-wire arrays, distributed multi-brain-region microwire arrays, microwire bundles, tetrodes, and microwire arrays directly connected to high-density CMOS front ends.

Unlike Michigan probes, which fabricate multiple sites on a single planar silicon shank, classic microwire arrays usually provide one main exposed recording area per independent conductive wire; tetrodes use multiple adjacent independent channels to jointly observe nearby neural activity. Microwire structures make it easy to vary wire length, material, and spatial layout, but as channel count increases, individual wiring, assembly, tissue occupancy, and signal transmission become important constraints. Modern microwire–CMOS interfaces explore large-scale acquisition by shortening analog interconnects and using high-density parallel connections (Nicolelis et al., 2003, PNAS; Obaid et al., 2020, Sci. Adv.; Sahasrabuddhe et al., 2021, J. Neural Eng.).

## Device definitions and functions

| Object | Function and boundaries |
| --- | --- |
| Single microwire electrode | One conductive wire plus a locally exposed area forms a recording or specific stimulation interface. |
| Regular microwire array | Multiple independent wires arranged at predetermined spacing, providing multiple lateral or depth sampling positions. |
| Microwire bundle | Multiple wires organized in a bundle geometry; they may share a delivery or support structure while retaining independent signal paths. |
| Tetrode | Four nearby independent recording channels; responses of the same spike event across multiple channels help identify units, but these are not four necessarily independent neurons. |
| Micro–macro composite deep electrode | Adds microwire recording capability on top of a macroscopic deep-contact interface; the clinical use of the complete deep-lead system is covered by the adjacent node. |
| Carbon-fiber microelectrode array | Can use an independent-fiber geometry similar to microwires; the conductive core is not a conventional metal wire. |
| Microwire–CMOS array | Microwire sets connect to dense electronic front ends to support parallel amplification and sampling; CMOS capacity is not equal to the actual number of usable microwires. |
| Michigan and Neuropixels | Multiple sites can be distributed along an integrated silicon probe shank; these are different mechanical and wiring configurations. |
| Utah array | Three-dimensional silicon needles supported by a shared base; although it serves a similar multi-site sampling purpose, it is not an array of independent metal wires. |
| Flexible polymer intracortical electrodes | Based mainly on patterned thin-film traces and polymer structures; a conventional microwire with a polymer coating does not thereby become a thin-film probe. |

Sources: (Jorfi et al., 2015, J. Neural Eng.; Nicolelis et al., 2003, PNAS; Obaid et al., 2020, Sci. Adv.; Kozai et al., 2012, Nat. Mater.).

This article does not treat any wire-diameter threshold as a uniform classification criterion for all microwire electrodes, nor does it treat all microwire arrays as cortical penetrating arrays. The Sahasrabuddhe et al. Argo platform supports both penetrating and surface-contact configurations, which must be reported separately.

### Technology development history

| Representative study | Technical significance |
| --- | --- |
| 1978 freely moving animal microwire technology | Early chronic single-unit research technology, demonstrating the value of independent filamentary conductors for neural recording in awake animals. |
| 2003 Nicolelis et al. | Chronic recording in nonhuman primates with large-scale microwire arrays across multiple brain regions. |
| 2003 Carmena et al. | Multi-brain-region microwire neural signals driving a closed-loop robotic arm to reach and grasp. |
| 2012 Prasad et al. | Long-term failure analysis of tungsten wire material, impedance, electrophysiology, and tissue response. |
| 2012 Kozai et al. | Integration of ultrafine carbon fibers, insulation, and functional surfaces into a microscale composite interface. |
| 2020 Obaid et al. | Parallel interface between a three-dimensional microwire array and a high-density CMOS pixel array. |
| 2021 Sahasrabuddhe et al. | The Argo platform extends microwire–CMOS acquisition, digitization, and data throughput. |

Sources: (A microwire technique, 1978; Nicolelis et al., 2003; Carmena et al., 2003, PLoS Biol.; Prasad et al., 2012, J. Neural Eng.; Kozai et al., 2012; Obaid et al., 2020; Sahasrabuddhe et al., 2021). These are representative technology milestones, not a complete history of invention or a list of marketed products.

## Physical structure and operating principles

### Microwire unit and array components

| Component | Function and engineering constraints |
| --- | --- |
| Conductive wire core | Conducts recording potentials or specific stimulation output; material and diameter affect resistance, strength, and bending stiffness. |
| Sidewall insulation | Confines current pathways outside the target area; material, thickness, wet-state insulation, and mechanical durability must be validated. |
| Exposed recording end | Forms the local electrode–tissue electrochemical interface; end-face, bevel, conical, or other geometries may have different effective areas. |
| Functional tip coating | Can alter interfacial impedance or charge-transfer characteristics and need not be the same material as the wire core. |
| Array support and spacer structures | Maintain the position, orientation, or spacing of different wires; rigid support and free wire length jointly determine the mechanical response. |
| Wire junction/connector | Connects each microwire to the front end; must ensure numbering, continuity, insulation, and strain relief. |
| CMOS parallel interface (as designed) | Connects multiple wire cores individually to electronic pixels or amplifiers through dense contacts. |
| Reference electrode | Defines the actual potential measurement reference; the reference structure depends on experimental design and system configuration. |

Traditional studies can use fine wires of tungsten, platinum-iridium, and similar materials with polymer insulation; composite microelectrodes can use carbon fiber as the conductive core. The Prasad et al. study used PI-insulated tungsten wires; the Sahasrabuddhe et al. Argo paper used 90% Pt/10% Ir alloy wires and described thin inorganic insulation layers. Materials and insulation structures cannot be mixed across papers (Prasad et al., 2012; Kozai et al., 2012; Sahasrabuddhe et al., 2021).

### Core conduction and mechanical scale

For a uniform circular-cross-section conductor of length $L$ and core diameter $d$, the DC resistance is approximately:

$$
R=\frac{4\rho L}{\pi d^2}
$$

$\rho$ is resistivity (Ω·m), $L$ and $d$ are in m, and $R$ is in Ω. Reducing the wire diameter increases the core resistance at the same length. A real system also includes end interface impedance, cable resistance, and connection resistance; core resistance cannot replace the 1 kHz site impedance of a microwire.

For a uniform solid circular-cross-section beam, the second moment of area is:

$$
I=\frac{\pi d^4}{64},\qquad B=EI
$$

$E$ is Young's modulus and $B$ is bending stiffness (N·m²). With material, boundary conditions, and other conditions held constant, halving the diameter reduces the ideal wire core's bending stiffness to 1/16 of its original value. Outer insulation, functional coatings, composite cores, and contacts within a bundle can alter overall mechanical behavior. The tissue compliance of fine wires and their stability under axial compression involve a design trade-off; wire diameter alone cannot determine the conditions for human implantation.

Wire core diameter, outer diameter with insulation, equivalent diameter of the exposed site, and actual tissue contact area are four different parameters. Even if two microwires have the same core diameter, tip shape, exposure length, and coating can produce different electrochemical responses.

### Spatial layout and tissue occupancy

The spatial layout of an array can be a regular planar projection, an irregular bundle arrangement, separate modules across multiple brain regions, or a three-dimensional distribution at different depths. In a regular parallel array, if the lateral center-to-center pitch is $p$ and $n$ wires are arranged on each side, the center span from the first to the last wire is $(n-1)p$; the actual base and implanted tissue extent also must account for outer margins, wire diameter, and tissue deformation.

For $N$ parallel wires of equal outer diameter $d_o$ used only in an ideal-geometry comparison, the total cross-sectional area is approximately:

$$
A_{\mathrm{sum}}=N\frac{\pi d_o^2}{4}
$$

This quantity excludes the shared support, inter-wire spaces, temporary supports, displacement, and vascular effects. Geometric area cannot be interpreted directly as the amount of tissue damage, nor can the nominal projection of a wire array determine true three-dimensional site positions. Local relative positions within a microwire bundle, free segments, fixation conditions, and tissue motion may all change long-term spatial sampling.

### Extracellular neural potentials

In an infinite, homogeneous, isotropic, quasi-static ideally conductive medium, the potential generated by a point current source can be written as:

$$
\phi(r)=\frac{I_s}{4\pi\sigma r}
$$

$I_s$ is the source current (A), $\sigma$ is the medium conductivity (S/m), and $r$ is the distance (m). Real neurons consist of spatially distributed sources and sinks, tissue conductivity is heterogeneous, and electrode sites are not ideal points. This equation therefore only illustrates the basic relationship between extracellular potential and distance and medium; it is not used to estimate the number of neurons a single wire can record.

The recording output is the extracellular potential at the microwire's exposed site relative to the reference terminal. Low-frequency activity, broadband spikes, multi-unit data, and sorted single-unit data must be distinguished according to the actual acquisition band and analysis criteria. A spike may be recorded jointly by multiple adjacent wire tips, or its recognizable waveform may be lost because of tissue displacement or noise changes.

### Microwire clusters and tetrodes

Adjacent recording pathways can observe different waveforms and amplitudes of the same neural event. Tetrodes use four adjacent measurement positions to form multidimensional event features that aid spike classification; the relative spatial coupling of different pathways to the neural source provides additional information.

Four physical pathways do not equal four physiological units. A single channel may contain activity from multiple neurons, multiple channels may contain the same unit, and classification algorithms may erroneously split or merge activity. The quality of a tetrode configuration must be judged by the continuity of each pathway, relative positions, correlated noise, and unit-separation metrics. If one microwire fails, the remaining pathways may still record, but one should no longer assume a complete tetrode configuration.

### High-density integration of microwires and CMOS

In conventional architectures, microwires reach the multichannel front end through individual cables and connectors. Long analog interconnects increase parasitic capacitance, external interference, and assembly burden. Obaid et al. coupled the proximal ends of three-dimensional microwire bundles to dense electronic pixel arrays, allowing the tissue-interface geometry and the electronic front-end layout to be optimized separately to some extent. Sahasrabuddhe et al. further built the Argo system using dedicated CMOS amplifier arrays and high-speed digital acquisition.

Key issues in such interfaces include:

| Engineering issue | Impact |
| --- | --- |
| Mechanical contact between microwire ends and chip contacts | Determines whether conduction actually occurs and how stable the contact is. |
| Mapping of chip pixels to microwires | Irregular layouts may produce empty pixels or multiple wires coupled to the same contact, among other cases; the mapping must be verified. |
| Electronic front-end channel capacity | Limits the theoretical simultaneous readout capability and is not equal to the number of successfully connected channels. |
| Analog input and noise | Input impedance, capacitance, frequency band, and dynamic range jointly affect spike and LFP recording. |
| Multiplexing and digitization | Reduces the number of external leads but requires verification of time synchronization, crosstalk, effective number of bits, and power consumption. |
| Packaging and thermal management | High-density electronics introduce new mechanical, energy, environmental, and thermal constraints. |

If $N$ channels are acquired at sampling rate $f_s$ with an effective bit width of $b$ bits per sample, the uncompressed net sample data rate is:

$$
R_{\mathrm{data}}=N f_s b
$$

Taking the Argo-reported system capability of 65,536 channels, 32 kHz, and 12 bit as an example, the net sample data rate is about 25.17 Gbit/s (theoretical product, excluding additional protocol and transmission overhead). The connection rate and number of acquired channels in actual studies may be lower than system capacity; the original paper reports that full-sensor readout can reach about 26 Gbit/s. This quantity is not equivalent to the effective information transfer rate of a BCI (Sahasrabuddhe et al., 2021).

## Key technical specifications and performance

### Representative research devices

| Parameter or metric | Value/range and units | Model and test conditions | Nature of the value | Source |
| --- | --- | --- | --- | --- |
| Microwires implanted per animal | 96–704 wires | Nicolelis et al., 3 adult rhesus macaques | Actual implanted count | Nicolelis et al., 2003, PNAS |
| Single-module scale | 16–64 microwires | Multiple arrays used in the Carmena et al. closed-loop experiment | Structural description in the paper | Carmena et al., 2003, PLoS Biol. |
| Spacing between adjacent microwires | 300 µm | Configuration in the Carmena et al. study | Structural value reported in the paper | Carmena et al., 2003 |
| Tungsten microwire array | 16 channels, 50 µm wire diameter | PI-insulated tungsten wires; animal study by Prasad et al. | Structural value reported in the paper | Prasad et al., 2012 |
| Study sample and observation range | 25 rats; acute to up to 9 months | The tungsten-wire study above | Actual study scope | Prasad et al., 2012 |
| Argo chip system capacity | 65,536 channels (256×256) | Dedicated CMOS array | System design/readout capability | Sahasrabuddhe et al., 2021 |
| Sampling rate and resolution | 32 kHz, 12 bit | Description of the full-channel Argo system | System specifications in the paper | Sahasrabuddhe et al., 2021 |
| CMOS amplifier pixel size | 50×50 µm² | Argo, Table 1 | Structural value reported in the paper | Sahasrabuddhe et al., 2021 |
| Microwire tip impedance | 300–500 kΩ | Argo, Table 1, electrochemically sharpened wire tips; not to be extrapolated to other models | Measured range in the paper; Table 1 does not list a separate frequency | Sahasrabuddhe et al., 2021 |
| Microwire–CMOS connection rate | 71±2.9% (SEM) | 32 bonded assemblies, pitch 60–300 µm | Benchtop measurement | Sahasrabuddhe et al., 2021 |
| Input-referred noise | 6.3±0.5 µV RMS (SD) | Argo Table 1; specific surface-array instance with recording bandwidth 300–6000 Hz | Benchtop measurement, not in vivo noise for all microwires | Sahasrabuddhe et al., 2021 |
| Penetrating in vivo recording | Arrays of up to about 1,300 microwires; 791 units detected | Argo rat cortical study | Animal study result | Sahasrabuddhe et al., 2021 |
| Surface in vivo recording | 30,146 connected pixels, 86% connection rate | Argo array of about 35,000 wires on a 12×12 mm² sheep cortical surface | Result for a specific assembly and recording | Sahasrabuddhe et al., 2021 |

The connection rate in Argo Table 1 is a statistic across multiple assemblies, whereas the 86% for the specific surface array is one assembly instance; the two cannot be treated as the same population mean. Nor can the number of cortical-surface LFP channels be used to claim the same number of spike recordings or neurons within the cortical parenchyma.

### Specification fields and counting conventions

| Dimension | Necessary information to be recorded |
| --- | --- |
| Wire core and insulation | Core diameter, outer diameter, material composition ratio, insulation type and thickness, exposed area. |
| Array geometry | Number of wires, pitch definition, arrangement, free segment, distribution extent, and support method. |
| Site electrochemistry | Impedance frequency and phase, test medium, operating point, surface treatment, and reference. |
| Electrical connections | Conduction rate, open/short circuits, contact resistance, pixel mapping, and crosstalk. |
| Recording function | Signal band, noise definition, usable channels, and spike and unit identification conditions. |
| Chronic stability | Usable channels at each time point, persistence of single-unit recording, failed samples, and tissue evaluation. |
| System performance | Actual simultaneous acquisition, data throughput, power consumption, temperature rise, and operating environment. |

Physical wire count, number of identifiable electronic inputs, number of simultaneously sampled channels, number of sites passing quality screening, and number of isolated units should all be reported separately. When the manufacturer has not provided a specific model and test data, do not fill in uniform values for wire diameter, impedance, lifetime, or clinical stimulation ratings.

## Interfaces and operating conditions

- **Tissue and mechanical interface:** Microwire deployment and fixation are determined by the specific research or medical system design. Long-term position and mechanical response are affected by wire material, insulated outer diameter, support structure, fixation boundary, and tissue motion. Establishing an invasive interface requires professional qualifications and ethics and risk management; this article does not provide implantation procedures.
- **Recording electrical interface:** Use a front end matched to the electrode impedance and signal bandwidth, and confirm the actual connection mapping, reference, and input dynamic range. High-impedance sites cannot be connected like low-impedance ordinary digital signal lines.
- **Stimulation interface:** A stimulation function can be discussed only if the specific device has passed stimulation-related evaluation in the relevant system and under applicable conditions. A recording microwire cannot automatically be regarded as an implantable stimulation electrode merely because it conducts electricity.
- **Data interface:** High-density architectures should distinguish front-end sampling rate, effective number of bits, bus throughput, and sustainable write-to-disk rate. Missing data or synchronization errors can affect population-activity analysis.
- **Chronic conditions:** Insulation, connections, the tissue interface, and front-end reliability must be evaluated together; a single benchtop conduction test and short-term recording do not prove long-term function.
- **Clinical use:** Research microwires and approved deep electrodes or implanted systems are subject to different regulatory conditions; MRI, sterilization, stimulation use, and long-term indwelling must be supported by the specific device documentation.

Sources: (Nicolelis et al., 2003; Prasad et al., 2012; Sahasrabuddhe et al., 2021; FDA, 2021, Implanted BCI Guidance).

## Relationship to brain–computer interfaces

| BCI function | Physical capability provided by microwire arrays | Performance requiring separate validation |
| --- | --- | --- |
| Motor decoding | Multi-site spike and population-feature recording | Decoding accuracy, real-time performance, and across-day stability |
| Multi-brain-region cooperative observation | Separate arrays can provide distributed signals | Actual electrode coverage, common reference, and time synchronization |
| Chronic motor neuroprosthesis | Established basis of long-term animal neural-activity recording and closed-loop studies | Human safety, home use, and long-term task performance |
| High-channel-count interfaces | Combining microwires with dense electronics can scale parallel acquisition | Assembly yield, actually usable channels, energy consumption, and packaging |
| Combined deep micro–macro recording | Local microscale activity can be analyzed together with macro-contact signals | Anatomical correspondence, data quality, and clinical use |

Microwire arrays occupy the neural signal sensing stage in a BCI. A larger number of units may expand the available sources of information, but it may also bring redundancy, low-quality channels, and processing burden; closed-loop performance depends on the task, features, training, feedback, and user state and cannot be determined directly from array capacity.

The nonhuman primate study by Carmena et al. provides direct BCI evidence of microwire arrays driving robotic-arm control, whereas the Argo study mainly validates high-density recording capability; the latter's channel count should not be presented as an achieved closed-loop BCI performance (Carmena et al., 2003; Sahasrabuddhe et al., 2021).

## Performance validation and research evidence

### Chronic multi-brain-region recording in nonhuman primates

Nicolelis et al. studied microwire-array recordings in multiple cortical regions of 3 adult rhesus macaques, with 96–704 total wires per individual. The study reported 421 units obtained 3–4 weeks after implantation, with a mean peak-to-peak voltage of 115±3 µV and a signal-to-noise ratio above 5:1; a single session recorded at most 247 cortical neurons, and at least 58 units were still isolated in one animal 18 months after implantation.

These data belong to different recording periods and statistical conventions. Unit detection after 18 months indicates that this study configuration could obtain long-term neural activity; it does not prove that these units were the same set of neurons throughout, nor can 421 units divided by a single animal's maximum of 704 wires be treated as a reliable effective rate. (Nicolelis et al., 2003, PNAS; abstract)

### Closed-loop reaching and grasping

Carmena et al. used neural population signals from multiple frontal–parietal regions to demonstrate closed-loop control of robotic-arm reaching and grasping tasks in nonhuman primates. The arrays used 16–64-wire module combinations, with two animals implanted with 96 and 320 microwires, respectively. Its significance is combining multichannel chronic neural recording with real-time behavioral control to form direct evidence of BCI function; it is not a hardware performance benchmark for all modern microwire arrays, nor is it a human clinical efficacy study. (Carmena et al., 2003, PLoS Biol.; abstract and main-text search excerpts)

### Long-term failure of tungsten wires: biological and non-biological factors

Prasad et al. observed 16-channel, 50 µm PI-insulated tungsten wire arrays in 25 rats over a study period ranging from acute to up to 9 months. The study analyzed electrophysiology, impedance, recording-tip morphology, immune response, and the blood–brain barrier, among other measures. The early post-implantation period of about 2–3 weeks was reported as a stage with marked changes in multiple device and interface properties.

This work supports a multifactorial explanation of failure: material structure, interfacial electrochemistry, neural tissue, and electrical signal quality must be evaluated together. The direction of impedance change alone cannot determine whether electrode performance improved or insulation was damaged; nor can the longest observation time in a single animal be used to infer the service life of the entire array. (Prasad et al., 2012, J. Neural Eng.; abstract)

### Carbon fibers and ultrasmall composite microelectrodes

Kozai et al. combined an ultrasmall carbon-fiber conductive core, dielectric protection, and a functional recording layer, showing that microwire interface design can be modified by adjusting the wire core and surface structure. This study supports exploring materials beyond conventional metal microwires; it does not prove that carbon fiber is superior to platinum-iridium or tungsten under all recording, stimulation, and long-term use conditions.

Another high-density carbon-fiber recording array study reported 22 units recorded on 20 channels in rat motor cortex, with unit SNR ranging from 1.4 to 8.0. This result reflects a specific array instance, not the average yield of all carbon-fiber arrays. (Kozai et al., 2012, Nat. Mater.; A high-density carbon fiber array, 2019, J. Neural Eng.; abstract)

### Direct connection of microwires to CMOS

The 2020 study by Obaid et al. proposed a modular strategy for connecting three-dimensional microwires to high-density electronic chips and discussed coupling with different types of pixel arrays. Its contribution is to achieve a high-density parallel interface between independent wire structures in neural tissue and microelectronic readout, reducing the extent to which conventional wire-by-wire connections become an expansion bottleneck. The pixel counts of different chips do not mean that a corresponding number of in vivo recording pathways has been realized. (Obaid et al., 2020, Sci. Adv.; abstract and main-text search excerpts)

### Argo: parallel readout, connection rate, and in vivo validation

The 2021 Argo paper by Sahasrabuddhe et al. reports a dedicated CMOS acquisition capacity of 65,536 channels. In actual animal experiments, a penetrating array was used for cortical spike recording in rats and detected 791 units; another sheep experiment used a surface array and obtained LFP-related recordings on about 30,000 channels.

Table 1 reports an average connection rate of 71±2.9% (SEM) across 32 microwire–sensor bonds. The specific sheep surface array described in the paper had about 35,000 physical electrodes and 30,146 connected pixels. This study is representative in high-channel-count electronic acquisition and microwire-interface validation, but the research architecture is aimed at head-fixed animal experiments, not at a fully implantable human product in which all 65,536 intracortical microwires work stably long-term. The original paper's capacity, connection statistics, animal recordings, and technology outlook must be cited separately. (Sahasrabuddhe et al., 2021, J. Neural Eng.; main text and Table 1)

## Safety, reliability, and limitations of use

| Risk or failure | Engineering manifestation and limitations |
| --- | --- |
| Conductor fracture and fatigue | Intermittent open circuits and lost channels; damage to the microwire itself must be distinguished from damage at the junction. |
| Corrosion of tungsten wires and other conductors | Changes in tip morphology, material quality, and the electrochemical interface; evidence on chronic materials depends on the specific configuration. |
| Sidewall insulation degradation | Unintended exposure, abnormally low impedance, coupling between adjacent pathways, or altered signal spatial pattern. |
| Changes in site coatings | Changes in electrochemical impedance, noise, and charge-transfer capability, possibly accompanied by particle or chemical release. |
| Tissue reaction and displacement | Changes in distance to neural sources, local inflammation, or vascular damage; these need not synchronize with single-frequency impedance. |
| Bundle structure and rigid fixation | May transmit relative-motion loads; individual fine wires being compliant does not mean the complete array is compliant. |
| CMOS connection and mapping failures | Empty contacts, intermittent connections, incorrect mapping, or loss of independence among some pathways. |
| High-density acquisition system burden | Power consumption, local heat, data loss, and packaging reliability require full-system evaluation. |
| Invasive clinical risks | Hemorrhage, infection, tissue damage, etc.; individual risk cannot be estimated from animal recording duration or wire diameter. |

Sources: (Prasad et al., 2012; Jorfi et al., 2015; Obaid et al., 2020; Sahasrabuddhe et al., 2021; FDA, 2021).

Reliability evaluation should include initial function, changes during use, the final failure mode, and the complete sample count, avoiding showing only the few channels that still have good signals long-term while ignoring failed devices. Continued overall array recording, stability of individual units, continued conduction of a single microwire, and tissue safety are different endpoints.

The FDA's 2021 implanted BCI guidance provides recommendations on nonclinical validation and clinical study design for specific target patients. This article has not obtained long-term human safety reports, complete test documentation, or corresponding regulatory authorization for specific commercial microwire arrays, and makes no commitment regarding clinical use, safe lifetime, or therapeutic effectiveness on that basis.

## Related nodes

- [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/Michigan Silicon Probes|Michigan Silicon Probes]], [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/Utah Microelectrode Arrays|Utah Microelectrode Arrays]]: other penetrating recording configurations.
- [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/Stretchable and Soft-Tissue-Matched Neural Electrodes|Stretchable and Soft-Tissue-Matched Neural Electrodes]]: compliance and mechanical mismatch with tissue.
- Flexible polymer intracortical electrodes: thin-film multisite probes, distinct from independent-wire configurations.
- Microelectrode materials and surface coatings: electrochemical mechanisms at the exposed tip.
- Deep brain recordings and stimulation electrodes: composite deep interfaces combining macro-contacts and microwires.
- Neural recording cables and shielding assemblies; Neuropixels neural probes: signal interconnection and other high-channel-count technologies.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- | --- |
| A microwire technique, 1978 | A microwire technique for recording single neurons in unrestrained animals. | 1978, PMID 361174 | https://pubmed.ncbi.nlm.nih.gov/361174/ | Early method study | Abstract; recording technique in freely moving animals |
| Nicolelis et al., 2003, PNAS | Nicolelis MAL et al. Chronic, multisite, multielectrode recordings in macaque monkeys. | PNAS 100, 11041–11046 | https://doi.org/10.1073/pnas.1934665100 | Chronic animal study | Abstract; per-animal wire count, recording results, and observation periods |
| Carmena et al., 2003, PLoS Biol. | Carmena JM et al. Learning to Control a Brain–Machine Interface for Reaching and Grasping by Primates. | PLoS Biol. 1, e42 | https://doi.org/10.1371/journal.pbio.0000042 | Closed-loop animal BCI study | Abstract and main-text excerpts; array configuration and closed-loop tasks |
| Prasad et al., 2012, J. Neural Eng. | Prasad A et al. Comprehensive characterization and failure modes of tungsten microwire arrays in chronic neural implants. | J. Neural Eng. 9, 056015 | https://doi.org/10.1088/1741-2560/9/5/056015 | Chronic animal failure study | Abstract; tungsten microwires, tissue, and material changes |
| Kozai et al., 2012, Nat. Mater. | Kozai TDY et al. Ultrasmall implantable composite microelectrodes with bioactive surfaces for chronic neural interfaces. | Nat. Mater. (2012) | https://pubmed.ncbi.nlm.nih.gov/23142839/ | Original research | Abstract; carbon-fiber composite structure |
| A high-density carbon fiber array, 2019, J. Neural Eng. | A high-density carbon fiber neural recording array technology. | J. Neural Eng. (2019), PMID 30524060 | https://pubmed.ncbi.nlm.nih.gov/30524060/ | Original research | Abstract; rat recording example, not human |
| Obaid et al., 2020, Sci. Adv. | Obaid A et al. Massively parallel microwire arrays integrated with CMOS chips for neural recording. | Sci. Adv. 6, eaay2789 | https://doi.org/10.1126/sciadv.aay2789 | Original hardware research | Abstract and main-text search excerpts; microwire–chip interface |
| Sahasrabuddhe et al., 2021, J. Neural Eng. | Sahasrabuddhe K et al. The Argo: a high channel count recording system for neural recording in vivo. | J. Neural Eng. 18, 015002 | https://doi.org/10.1088/1741-2552/abd0ce | Original hardware and animal study | Main text and Table 1; system capability, connection rate, and in vivo examples |
| Jorfi et al., 2015, J. Neural Eng. | Jorfi M et al. Progress towards biocompatible intracortical microelectrodes for neural interfacing applications. | J. Neural Eng. (2015) | https://pubmed.ncbi.nlm.nih.gov/25460808/ | Subject review | Abstract and main-text excerpts; materials and chronic failure |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted Brain-Computer Interface (BCI) Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | May 2021, final guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing | Regulatory guidance | Official scope statement; not a specific device authorization |
