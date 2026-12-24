---
publish: true
type: hardware
title: Microwire Electrode Arrays
description: Neural electrode arrays composed of multiple independent microscale conductive wires together with their insulation, support, and connection structures, covering single wires, multifilament bundles, chronic neural recording, and microwire–CMOS high-density integration.
aliases:
- Microwire electrode array
- Microwire neural array
- Intracortical microwire array
- Microwire bundle
- Microwire neural electrode array
- Micro-wire electrode array
review_status: needs_review
agent: GPT-6.2
---

# Microwire Electrode Arrays

> **In one sentence:** Microwire electrode arrays are devices that integrate multiple microscale conductive wires with locally exposed functional sites into a multichannel neural interface, acquiring extracellular potentials from microwires distributed at different locations in neural tissue and used for neural population electrophysiology and invasive brain–computer interface research (Nicolelis et al., 2003, PNAS; Obaid et al., 2020, Sci. Adv.).

## Quick understanding

The basic unit of a microwire electrode is a thin conductor whose non-recording portion is appropriately insulated and whose exposed end forms an electrical interface with tissue. Multiple microwires form an array via a support, spacing structures, bundle configurations, or connection modules. Common functional structures include regular parallel wire arrays, distributed multi-region microwire arrays, microwire bundles, tetrodes, and microwire arrays directly connected to high-density CMOS front ends.

Unlike Michigan probes, which fabricate multiple sites on a single planar silicon shank, classic microwire arrays typically provide one main exposed recording region per independent conductive wire; tetrodes use multiple closely spaced independent channels to jointly observe nearby neural activity. Microwire structures facilitate the use of different wire lengths, materials, and spatial layouts, but as channel count increases, independent wiring, assembly, tissue occupancy, and signal transmission become important constraints. Modern microwire–CMOS interfaces explore large-scale acquisition by shortening analog interconnects and enabling high-density parallel connection (Nicolelis et al., 2003, PNAS; Obaid et al., 2020, Sci. Adv.; Sahasrabuddhe et al., 2021, J. Neural Eng.).

## Device definition and function

| Object | Function and boundary |
| --- | --- |
| Single microwire electrode | A single conductive wire with a locally exposed region forms a recording or specific stimulation interface. |
| Regular microwire array | Multiple independent wires arranged at predetermined spacing, providing multiple lateral or depth sampling locations. |
| Microwire bundle | Multiple wires organized in a bundle geometry, which may share delivery or support structures but can still have independent signal paths. |
| Tetrode | Four closely spaced independent recording channels; helps identify units from the responses of a single spike event across multiple channels, and does not mean four necessarily independent neurons. |
| Micro–macro composite deep electrode | Adds microwire recording capability alongside a macroscopic deep contact interface; the clinical use of the complete depth lead is maintained by an adjacent node. |
| Carbon fiber microelectrode array | May use independent fiber geometries similar to microwires; the conductive core is not a traditional metal wire. |
| Microwire–CMOS array | A microwire group connected to dense electronic front ends to support parallel amplification and sampling; CMOS capacity does not equal the actual number of usable microwires. |
| Michigan and Neuropixels | Multiple sites can be distributed along an integrated silicon probe shank, representing different mechanical and wiring configurations. |
| Utah array | Three-dimensional silicon needles supported by a common substrate; although serving a similar multi-location sampling purpose, it is not an independent metal-wire array. |
| Flexible polymer intracortical electrode | Based primarily on patterned thin-film circuitry and polymer structures; coating a traditional microwire with polymer insulation does not make it a thin-film probe. |

Source: (Jorfi et al., 2015, J. Neural Eng.; Nicolelis et al., 2003, PNAS; Obaid et al., 2020, Sci. Adv.; Kozai et al., 2012, Nat. Mater.).

This article does not treat any wire-diameter threshold as a unified classification standard for all microwire electrodes, nor does it regard all microwire arrays as cortical penetrating arrays. The Argo platform of Sahasrabuddhe et al. supports both penetrating and surface-contact configurations, which must be recorded separately.

### Technology development timeline

| Representative study | Technical significance |
| --- | --- |
| 1978 microwire technique in freely moving animals | Early chronic single-unit technique demonstrating the value of independent filamentary conductors for neural recording in awake animals. |
| 2003, Nicolelis et al. | Chronic multi-region, large-scale microwire array recordings in nonhuman primates. |
| 2003, Carmena et al. | Multi-region microwire neural signals driving closed-loop robotic arm reaching and grasping. |
| 2012, Prasad et al. | Long-term failure analysis of tungsten wire material, impedance, electrophysiology, and tissue response. |
| 2012, Kozai et al. | Integration of ultrafine carbon fibers, insulation, and functional surfaces into microscale composite interfaces. |
| 2020, Obaid et al. | Parallel interface between three-dimensional microwire arrays and high-density CMOS pixel arrays. |
| 2021, Sahasrabuddhe et al. | The Argo platform extends microwire–CMOS acquisition, digitization, and data throughput capabilities. |

Source: (A microwire technique, 1978; Nicolelis et al., 2003; Carmena et al., 2003, PLoS Biol.; Prasad et al., 2012, J. Neural Eng.; Kozai et al., 2012; Obaid et al., 2020; Sahasrabuddhe et al., 2021). The above are representative technical milestones, not a complete invention history or list of market products.

## Physical structure and operating principle

### Microwire units and array components

| Component | Function and engineering constraint |
| --- | --- |
| Conductive wire core | Carries recording potentials or specific stimulation output; material and diameter affect resistance, strength, and bending stiffness. |
| Sidewall insulation | Restricts current paths in non-target regions; material, thickness, wet-state insulation, and mechanical durability require verification. |
| Exposed recording tip | Forms a local electrode–tissue electrochemical interface; end-face, beveled, tapered, or other geometries may have different effective areas. |
| Functional tip coating | Can alter interface impedance or charge-exchange characteristics and need not be the same material as the wire core. |
| Array support and spacing structures | Maintain the position, orientation, or spacing of different wires; rigid support and free wire length together determine mechanical response. |
| Lead bunching/connector | Connects each microwire to the front end, requiring assurance of numbering, continuity, insulation, and strain relief. |
| CMOS parallel interface (by design) | Uses dense contacts to connect individual wire cores to electronic pixels or amplifiers. |
| Reference electrode | Defines the actual potential measurement reference; the reference structure depends on experimental design and system configuration. |

Traditional studies may use fine wires of tungsten, platinum–iridium, etc., with polymer insulation; composite microelectrodes can use carbon fibers as the conductive core. Prasad et al. used PI-insulated tungsten wires; the Argo paper of Sahasrabuddhe et al. used 90% Pt/10% Ir alloy wires and described an inorganic insulating thin layer. Materials and insulation structures must not be mixed across papers (Prasad et al., 2012; Kozai et al., 2012; Sahasrabuddhe et al., 2021).

### Core conduction and mechanical scale

For a uniform conductor with a circular cross-section, length $L$, and core diameter $d$, the DC resistance is approximately:

$$
R=\frac{4\rho L}{\pi d^2}
$$

$\rho$ is the resistivity (Ω·m), $L$ and $d$ are in m, and $R$ is in Ω. Reducing the wire diameter increases the core resistance for the same length. A real system also includes tip interface impedance, cable, and connection resistance; the core resistance cannot replace the 1 kHz site impedance of a microwire.

The second moment of area of a uniform solid circular cross-section is:

$$
I=\frac{\pi d^4}{64},\qquad B=EI
$$

$E$ is Young's modulus and $B$ is bending stiffness (N·m²). With the same material, boundaries, and other conditions, halving the diameter reduces the bending stiffness of an ideal wire core to 1/16 of the original. Outer insulation, functional coatings, composite cores, and mutual contact within a bundle alter the overall mechanical behavior. There is a design trade-off between the tissue compliance of fine wires and their stability under axial compression; human implantation conditions cannot be determined by wire diameter alone.

Core diameter, outer insulated diameter, equivalent diameter of the exposed site, and actual tissue contact area are four different parameters. Even if two microwires have the same core diameter, tip shape, exposed length, and coating can produce different electrochemical responses.

### Spatial layout and tissue occupancy

Array spatial layouts can be regular planar projections, irregular bundle arrangements, separate modules for multiple brain regions, or three-dimensional distributions at different depths. In a regular parallel array, if the lateral center-to-center pitch is $p$ and $n$ wires are arranged on each side, the span between the centers of the first and last wires is $(n-1)p$; the actual base and implanted tissue extent must also account for outer edges, wire diameter, and tissue deformation.

For $N$ ideal parallel wires of equal outer diameter $d_o$ used only for geometric comparison, the total cross-sectional area is approximately:

$$
A_{\mathrm{sum}}=N\frac{\pi d_o^2}{4}
$$

This quantity excludes the common support, inter-wire space, temporary support, displacement, and vascular effects. Geometric area cannot be interpreted directly as the amount of tissue damage, nor can the true three-dimensional site locations be determined from the nominal projection of a linear array. Local relative positions within a microwire bundle, free segments, fixation conditions, and tissue motion can all alter long-term spatial sampling.

### Extracellular neural potentials

In an infinite, homogeneous, isotropic, and quasi-static ideal conducting medium, the potential produced by a point current source can be written as:

$$
\phi(r)=\frac{I_s}{4\pi\sigma r}
$$

$I_s$ is the source current (A), $\sigma$ is the medium conductivity (S/m), and $r$ is distance (m). Real neurons consist of spatially distributed sources and sinks, tissue conductivity is inhomogeneous, and electrode sites are not ideal points. Therefore this expression only illustrates the basic relationship between extracellular potential, distance, and medium, and is not used to estimate the number of neurons recordable by a single wire.

The recording output is the extracellular potential at the microwire's exposed site relative to the reference terminal. Low-frequency activity, broadband spikes, multi-unit and sorted single-unit data must be distinguished according to the actual acquisition band and analysis criteria. Spikes may be jointly recorded by multiple adjacent wire tips, or may lose identifiable waveforms due to tissue displacement or noise changes.

### Microwire clusters and tetrodes

Adjacent recording channels can observe different waveforms and amplitudes of the same neural event. A tetrode forms multidimensional event features from four closely spaced measurement locations to assist spike sorting; the spatial coupling of different channels to the neural source provides additional information.

Four physical channels do not equal four physiological units. A single channel may contain activity from multiple neurons, multiple channels may contain the same unit, and sorting algorithms may incorrectly split or merge activity. Tetrode quality must be judged by channel continuity, relative position, correlated noise, and unit separation metrics. If one microwire fails, the remaining channels may still have recording function, but the assumption of a complete tetrode configuration should no longer be used.

### High-density integration of microwires and CMOS

In traditional architectures, microwires enter a multichannel front end via their own cables and connectors. Long analog interconnects increase parasitic capacitance, external interference, and assembly burden. The 2020 study by Obaid et al. coupled the proximal ends of a three-dimensional microwire bundle to a dense electronic pixel array, allowing the geometry of the tissue interface and the layout of the electronic front end to be optimized somewhat independently. Sahasrabuddhe et al. further used a dedicated CMOS amplification array and high-speed digital acquisition to form the Argo system.

Key issues in such interfaces include:

| Engineering issue | Impact |
| --- | --- |
| Mechanical contact between microwire tips and chip contacts | Determines whether conduction actually occurs and contact stability. |
| Mapping of chip pixels to microwires | Irregular layouts can produce empty pixels or multiple wires coupled to the same contact; mapping must be verified. |
| Electronic front-end channel capacity | Limits theoretical simultaneous readout capability and does not equal the number of successful connections. |
| Analog input and noise | Input impedance, capacitance, bandwidth, and dynamic range jointly affect spike and LFP recording. |
| Multiplexing and digitization | Reduce the number of external leads, but timing synchronization, crosstalk, effective number of bits, and power consumption require verification. |
| Packaging and thermal management | High-density electronics introduce new mechanical, energy, environmental, and thermal constraints. |

If $N$ channels are acquired at a sampling rate $f_s$ with an effective bit width $b$ per sample, the uncompressed net sample data rate is:

$$
R_{\mathrm{data}}=N f_s b
$$

Taking the Argo-reported system capability of 65,536 channels, 32 kHz, and 12 bit as an example, the net sample data rate is about 25.17 Gbit/s (theoretical product, excluding additional protocol and transmission overhead). Actual connection rates and acquisition channel counts in research may be lower than system capacity; the original paper reported that full-sensor readout can reach about 26 Gbit/s. This quantity is not equivalent to the BCI effective information transfer rate (Sahasrabuddhe et al., 2021).

## Key technical specifications and performance

### Representative research devices

| Parameter or metric | Value/range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Microwires implanted per animal | 96–704 | Nicolelis et al., 3 adult rhesus monkeys | Actual implanted count | Nicolelis et al., 2003, PNAS |
| Single-module scale | 16–64 microwires | Multiple arrays used in Carmena et al. closed-loop experiments | Paper structure description | Carmena et al., 2003, PLoS Biol. |
| Adjacent microwire spacing | 300 µm | Carmena et al. study configuration | Paper structural value | Carmena et al., 2003 |
| Tungsten microwire array | 16 channels, 50 µm wire diameter | PI-insulated tungsten wires; Prasad et al. animal study | Paper structural value | Prasad et al., 2012 |
| Research sample and observation range | 25 rats; acute up to 9 months | The above tungsten-wire study | Actual research range | Prasad et al., 2012 |
| Argo chip system capacity | 65,536 channels (256×256) | Dedicated CMOS array | System design/readout capability | Sahasrabuddhe et al., 2021 |
| Sampling rate and resolution | 32 kHz, 12 bit | Argo full-channel system description | Paper system specification | Sahasrabuddhe et al., 2021 |
| CMOS amplifier pixel size | 50×50 µm² | Argo, Table 1 | Paper structural value | Sahasrabuddhe et al., 2021 |
| Microwire tip impedance | 300–500 kΩ | Argo, Table 1, electrochemically sharpened tips; not extrapolated to other models | Paper measured range; frequency not listed separately in Table 1 | Sahasrabuddhe et al., 2021 |
| Microwire–CMOS connection rate | 71±2.9% (SEM) | 32 connection sets, pitch 60–300 µm | Bench measurement | Sahasrabuddhe et al., 2021 |
| Input-referred noise | 6.3±0.5 µV RMS (SD) | Argo Table 1; a specific surface-array instance recorded bandwidth 300–6000 Hz | Bench measurement, not in vivo noise for all microwires | Sahasrabuddhe et al., 2021 |
| Penetrating in vivo recording | Up to about 1,300 microwire array; 791 units detected | Argo rat cortical study | Animal study result | Sahasrabuddhe et al., 2021 |
| Surface in vivo recording | 30,146 connected pixels, 86% connection rate | Argo sheep cortical surface array of about 35,000 wires, 12×12 mm² | Specific assembly and recording result | Sahasrabuddhe et al., 2021 |

The Argo Table 1 connection rate is a statistic across multiple assemblies, whereas the 86% of a specific surface array is a single assembly instance; the two cannot be treated as the same population mean. The channel count of cortical surface LFP also cannot be used to claim the same number of spike recordings or neurons obtained within cortical parenchyma.

### Specification fields and counting conventions

| Dimension | Necessary information to record |
| --- | --- |
| Wire core and insulation | Core diameter, outer diameter, material ratio, insulation type and thickness, exposed region. |
| Array geometry | Wire count, pitch definition, arrangement, free segment, distribution extent, and support method. |
| Site electrochemistry | Impedance frequency and phase, test medium, operating point, surface treatment, and reference. |
| Electrical connection | Continuity rate, open/short circuits, contact resistance, pixel mapping, and crosstalk. |
| Recording function | Signal band, noise definition, effective channels, and spike and unit identification criteria. |
| Chronic stability | Effective channels at each time point, sustained unit recording, failed samples, and tissue evaluation. |
| System performance | Actual simultaneous acquisition, data throughput, power consumption, temperature rise, and operating environment. |

Physical wire count, identifiable electronic input count, simultaneous sampling count, sites passing quality screening, and separated unit count must all be kept distinct. When a manufacturer does not provide a specific model and test data, a unified wire diameter, impedance, lifetime, or clinical stimulation rating must not be filled in.

## Interfaces and conditions of use

- **Tissue and mechanical interface:** The deployment and fixation of microwires are determined by the specific research or medical system design. Their long-term position and mechanical response are affected by wire material, insulated outer diameter, support structure, fixation boundaries, and tissue motion. Establishing an invasive interface requires professional qualification and ethical and risk management; this article does not provide implantation procedures.
- **Recording electrical interface:** Use a front end matched to electrode impedance and signal bandwidth, and confirm the actual connection mapping, reference, and input dynamic range. High-impedance sites must not be connected as ordinary low-impedance digital signal lines.
- **Stimulation interface:** Stimulation function may be discussed only after a specific device has passed stimulation-related evaluation under the corresponding system and applicable conditions. A recording microwire does not automatically become an implantable stimulation electrode merely because it conducts electricity.
- **Data interface:** High-density architectures must distinguish front-end sampling rate, effective number of bits, bus throughput, and sustainable disk-write rate. Data loss or synchronization errors can affect population activity analysis.
- **Chronic conditions:** Insulation, connection, tissue interface, and front-end reliability must be evaluated together; a single bench continuity check and short-term recording do not prove long-term function.
- **Clinical use:** Research microwires and approved deep electrodes or implanted systems have different regulatory conditions; MRI, sterilization, stimulation use, and long-term indwelling must be supported by specific device documentation.

Basis: (Nicolelis et al., 2003; Prasad et al., 2012; Sahasrabuddhe et al., 2021; FDA, 2021, Implanted BCI Guidance).

## Relationship to brain–computer interfaces

| BCI function | Physical capability provided by microwire arrays | Performance requiring separate verification |
| --- | --- | --- |
| Motor decoding | Recording of multi-location spikes and population features | Decoding accuracy, real-time performance, and cross-day stability |
| Multi-region coordinated observation | Separate arrays can provide distributed signals | Actual electrode coverage, common reference, and timing synchronization |
| Chronic motor neuroprosthesis | Basis in long-term animal neural recording and closed-loop research | Human safety, home use, and long-term task performance |
| High-channel-count interface | Combining microwires with dense electronics can scale parallel acquisition | Assembly yield, actual usable channels, energy consumption, and packaging |
| Deep micro–macro combined recording | Local microscale activity can be analyzed together with macro contact signals | Anatomical correspondence, data quality, and clinical use |

Microwire arrays lie at the neural-signal sensing stage of a BCI. An increased unit count may expand available information sources but can also introduce redundancy, low-quality channels, and processing burden; closed-loop performance depends on the task, features, training, feedback, and user state, and cannot be determined directly from array capacity.

The nonhuman primate study of Carmena et al. provides direct BCI evidence of microwire-array-driven robotic arm control, whereas the Argo study mainly validates high-density recording capability; the channel count of the latter must not be written as an already-achieved closed-loop BCI performance (Carmena et al., 2003; Sahasrabuddhe et al., 2021).

## Performance validation and research evidence

### Chronic multi-region recording in nonhuman primates

Nicolelis et al. studied microwire array recordings from multiple cortical areas in 3 adult rhesus monkeys, with per-animal total wire counts of 96–704. The study reported 421 units obtained 3–4 weeks after implantation, with a mean peak-to-peak amplitude of 115±3 µV and signal-to-noise ratio above 5:1; a maximum of 247 cortical neurons was recorded in a single session, and at least 58 units were still isolated in one animal 18 months after implantation.

These figures belong to different recording sessions and statistical conventions. Unit detection at 18 months shows that the study configuration could obtain long-term neural activity; it does not prove that these units were the same group of neurons from the beginning, nor can 421 units divided by the maximum 704 wires in one animal be taken as a reliable effective rate. (Nicolelis et al., 2003, PNAS; abstract)

### Closed-loop reaching and grasping

Carmena et al. used neural population signals from multiple frontal–parietal areas to demonstrate closed-loop control of a robotic arm reaching and grasping tasks in nonhuman primates. The arrays used were combinations of 16–64 wire modules, with 96 and 320 microwires implanted in two animals respectively. Its significance lies in combining multichannel chronic neural recording with real-time behavioral control to form direct BCI functional evidence; it is neither a hardware performance benchmark for all modern microwire arrays nor a human clinical efficacy study. (Carmena et al., 2003, PLoS Biol.; abstract and main-text search excerpts)

### Long-term tungsten-wire failure: biological and non-biological factors

Prasad et al. observed 16-channel, 50 µm PI-insulated tungsten wire arrays in 25 rats, with a study period from acute up to 9 months. The study analyzed electrophysiology, impedance, recording-tip morphology, immune response, and blood–brain barrier indicators. Approximately 2–3 weeks after implantation was reported as a stage when several device and interface properties changed most markedly.

This work supports a multifactorial explanation of failure: material structure, interface electrochemistry, neural tissue, and signal quality must be evaluated jointly. The direction of impedance change alone cannot determine whether electrode performance improved or insulation was damaged; nor can the longest observation time in one animal be extrapolated to the service life of the whole array. (Prasad et al., 2012, J. Neural Eng.; abstract)

### Carbon fiber and ultrasmall composite microelectrodes

Kozai et al. combined an ultrasmall carbon fiber conductive core, dielectric protection, and a functional recording layer, showing that microwire interface design can be changed by adjusting the core and surface structure. This study supports exploration of materials beyond traditional metal microwires, rather than proving that carbon fiber is superior to platinum–iridium or tungsten under all recording, stimulation, and long-term use conditions.

Another high-density carbon fiber recording array study reported 22 units recorded on 20 channels in rat motor cortex, with unit SNR in the range 1.4–8.0. This result reflects a specific array instance, not the average yield of all carbon fiber arrays. (Kozai et al., 2012, Nat. Mater.; A high-density carbon fiber array, 2019, J. Neural Eng.; abstract)

### Direct microwire-to-CMOS connection

The 2020 study by Obaid et al. proposed a modular strategy for connecting three-dimensional microwires to high-density electronic chips and discussed the ability to couple with different types of pixel arrays. Its contribution is enabling high-density parallel interfacing between independent filamentary structures in neural tissue and microelectronic readout, reducing the extent to which traditional one-by-one connection becomes a scaling bottleneck. The pixel count of different chips does not represent an achieved number of in vivo recording channels. (Obaid et al., 2020, Sci. Adv.; abstract and main-text search excerpts)

### Argo: parallel readout, connection rate, and in vivo validation

The 2021 Argo paper by Sahasrabuddhe et al. reported a dedicated CMOS acquisition capacity of 65,536 channels. In actual animal experiments, a penetrating array was used for spike recording in rat cortex and detected 791 units; another sheep experiment used a surface array and obtained LFP-related recordings from about 30,000 channels.

Table 1 reports a mean connection rate of 71±2.9% (SEM) across 32 microwire-to-sensor connection sets. The specific sheep surface array described in the paper had about 35,000 physical electrodes and 30,146 connected pixels. The study is representative in high-channel-count electronic acquisition and microwire interface validation, but its architecture targeted head-fixed animal experiments and is not a human full-implant product in which all 65,536 intracortical microwires work stably long-term. The capacity, connection statistics, animal recordings, and technical outlook of the original paper must be cited separately. (Sahasrabuddhe et al., 2021, J. Neural Eng.; main text and Table 1)

## Safety, reliability, and limitations of applicability

| Risk or failure | Engineering manifestation and limitation |
| --- | --- |
| Conductor fracture and fatigue | Intermittent open circuits and lost channels; damage to the microwire itself and to the bunching terminal must be distinguished. |
| Corrosion of tungsten and other conductors | Changes in tip morphology, material quality, and electrochemical interface; chronic material evidence depends on specific configurations. |
| Sidewall insulation degradation | Non-target exposure, abnormally low impedance, coupling between adjacent channels, or altered signal spatial profile. |
| Site coating changes | Altered electrochemical impedance, noise, and charge-exchange capability, possibly accompanied by particle or chemical release. |
| Tissue response and displacement | Changed neural-source distance, local inflammation, or vascular damage; not necessarily synchronized with single-frequency impedance. |
| Bundle structure and rigid fixation | May transmit relative-motion loads; a compliant fine wire itself does not mean the complete array is compliant. |
| CMOS connection and mapping failure | Empty contacts, intermittent connections, incorrect mapping, and partial loss of channel independence. |
| High-density acquisition system burden | Power consumption, local heating, data loss, and packaging reliability require complete system evaluation. |
| Invasive clinical risk | Hemorrhage, infection, tissue damage, etc.; individual risk cannot be estimated from animal recording duration or wire diameter. |

Basis: (Prasad et al., 2012; Jorfi et al., 2015; Obaid et al., 2020; Sahasrabuddhe et al., 2021; FDA, 2021).

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] evaluation should include initial function, changes during use, final failure modes, and complete sample counts, avoiding presentation only of the few channels that still show good signals long-term while ignoring failed devices. Continued recording of the array as a whole, stability of a single unit, continuity of a single microwire, and tissue safety are distinct endpoints.

The FDA 2021 implanted BCI guidance provides recommendations for nonclinical validation and clinical study design for specific target patient populations. This article has not obtained long-term human safety reports, complete test documentation, or corresponding regulatory approvals for any specific commercial microwire array, and makes no commitment regarding clinical use, safe service life, or therapeutic efficacy.

## Related nodes

- Michigan 硅探针、Utah 微电极阵列: Other penetrating recording configurations.
- 可伸缩与软组织匹配神经电极: Compliance and tissue mechanical mismatch.
- Flexible polymer intracortical electrodes: thin-film multisite probes, distinguished from independent wire configurations.
- Microelectrode materials and surface coatings: electrochemical mechanisms at exposed tips.
- Deep EEG and stimulation electrodes: macro contacts combined with microwires in deep interfaces.
- Neural recording cables and shielding components, Neuropixels neural probes: signal interconnects and other high-channel-count technologies.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| A microwire technique, 1978 | A microwire technique for recording single neurons in unrestrained animals. | 1978, PMID 361174 | https://pubmed.ncbi.nlm.nih.gov/361174/ | Early method study | Abstract; recording technique in freely moving animals |
| Nicolelis et al., 2003, PNAS | Nicolelis MAL et al. Chronic, multisite, multielectrode recordings in macaque monkeys. | PNAS 100, 11041–11046 | https://doi.org/10.1073/pnas.1934665100 | Chronic animal study | Abstract; per-animal wire counts, recording results, and observation periods |
| Carmena et al., 2003, PLoS Biol. | Carmena JM et al. Learning to Control a Brain–Machine Interface for Reaching and Grasping by Primates. | PLoS Biol. 1, e42 | https://doi.org/10.1371/journal.pbio.0000042 | Closed-loop animal BCI study | Abstract and main-text excerpts; array configuration and closed-loop task |
| Prasad et al., 2012, J. Neural Eng. | Prasad A et al. Comprehensive characterization and failure modes of tungsten microwire arrays in chronic neural implants. | J. Neural Eng. 9, 056015 | https://doi.org/10.1088/1741-2560/9/5/056015 | Chronic animal failure study | Abstract; tungsten microwires, tissue, and material changes |
| Kozai et al., 2012, Nat. Mater. | Kozai TDY et al. Ultrasmall implantable composite microelectrodes with bioactive surfaces for chronic neural interfaces. | Nat. Mater. (2012) | https://pubmed.ncbi.nlm.nih.gov/23142839/ | Original research | Abstract; carbon fiber composite structure |
| A high-density carbon fiber array, 2019, J. Neural Eng. | A high-density carbon fiber neural recording array technology. | J. Neural Eng. (2019), PMID 30524060 | https://pubmed.ncbi.nlm.nih.gov/30524060/ | Original research | Abstract; rat recording instance, not human |
| Obaid et al., 2020, Sci. Adv. | Obaid A et al. Massively parallel microwire arrays integrated with CMOS chips for neural recording. | Sci. Adv. 6, eaay2789 | https://doi.org/10.1126/sciadv.aay2789 | Original hardware study | Abstract and main-text search excerpts; microwire-to-chip interface |
| Sahasrabuddhe et al., 2021, J. Neural Eng. | Sahasrabuddhe K et al. The Argo: a high channel count recording system for neural recording in vivo. | J. Neural Eng. 18, 015002 | https://doi.org/10.1088/1741-2552/abd0ce | Original hardware and animal study | Main text and Table 1; system capability, connection rate, in vivo instances |
| Jorfi et al., 2015, J. Neural Eng. | Jorfi M et al. Progress towards biocompatible intracortical microelectrodes for neural interfacing applications. | J. Neural Eng. (2015) | https://pubmed.ncbi.nlm.nih.gov/25460808/ | Professional review | Abstract and main-text excerpts; materials and chronic failure |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | May 2021, final guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing | Regulatory guidance | Official scope statement; not a specific device approval |
