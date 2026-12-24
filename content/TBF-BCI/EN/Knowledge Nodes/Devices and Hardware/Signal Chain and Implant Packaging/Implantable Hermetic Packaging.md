---
publish: true
type: hardware
title: Implantable Hermetic Packaging
description: Hermetic electronic enclosures, sealing interfaces, feedthroughs, and environmental isolation structures for long-term implanted neural interfaces, covering moisture ingress, helium leak testing, thin-film encapsulation, reliability validation, and biocompatibility boundaries.
aliases:
- Implantable hermetic packaging
- Hermetic enclosure
- Hermetic encapsulation
- 植入式气密外壳
- 植入电子学气密封装
review_status: needs_review
agent: GPT-6.2
---

# Implantable Hermetic Packaging

> **One-sentence introduction:** Implantable hermetic packaging is a physical barrier that establishes a controlled internal environment for long-term implanted electronics. It limits the ingress of body fluid, ions, and moisture through low-permeability enclosures, sealed joints, and necessary hermetic feedthroughs, while maintaining functional connections to neural electrodes, power sources, and communication components (Dalrymple et al., 2025, Bioelectron. Med.; Lee et al., 2021, Biomed. Eng. Lett.).

## Quick Understanding

Long-term implanted amplifiers, digital processing chips, and stimulation circuits must operate in an aqueous, ion-containing, and biologically active environment. Even if the electronics themselves function properly, gradual moisture ingress into the package or the arrival of ions at conductor surfaces can cause leakage current, corrosion, insulation degradation, and circuit failure. The purpose of hermetic packaging is to maintain the internal environment required by the electronics, apart from the functional interfaces where the device must be exposed to tissue.

Traditional implantable stimulators often use rigid metal or ceramic packages, with leads crossing the package boundary through insulated feedthroughs. Micro neural interfaces also investigate thin-film coatings, chip-scale packaging, and flexible materials; these solutions do not necessarily have a conventional sealed cavity. No fluid ingress over a short period, hydrophobicity of a polymer surface, material biocompatibility, passing a particular helium leak test, and reliability for long-term human use are different conclusions (Lee et al., 2021, Biomed. Eng. Lett.; Nanbakhsh et al., 2025, Nat. Commun.).

## Device Definition and Function

This node centers on environmental isolation structures for the electronics of active implanted neural interfaces, including cavity-style packages and micro thin-film packages used to understand their boundaries. The electrode–tissue interface itself usually requires electrical, optical, or other functional coupling with tissue, and all implanted components should not be broadly treated as fully sealed.

| Object | Responsibility and knowledge boundary |
| --- | --- |
| Hermetic enclosure | A low-permeability material and sealed boundaries enclosing a controlled cavity. |
| Seal joint | Connects the enclosure, lid, insulating windows, and other parts; affects leakage of the complete barrier. |
| Hermetic feedthrough | Establishes electrical paths across an insulating and sealed boundary. |
| Implant header | Supports connections between external implanted leads and the device; need not be a hermetic electronics cavity. |
| Thin-film or conformal coating | A protective layer conforming to component surfaces; its moisture resistance and durability must be verified by material and structure. |
| Chip passivation layer | Protects the semiconductor surface and internal structures; does not directly represent certification of a complete implant module package. |
| Lead insulation and electrode windows | Separately isolate conductive paths and preserve functional tissue interfaces; distinct from sealing of a closed cavity. |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Measurement Physics and Materials/Biocompatibility\|Biocompatibility]] evaluation | Concerns biological risks from contact materials and their changes; not equivalent to moisture-resistance evaluation. |
| Sterile and transport packaging | Used for storage, transport, and maintaining sterility before use; not the long-term in vivo barrier referred to in this node. |

Source: (Dalrymple et al., 2025, Bioelectron. Med.; Lee et al., 2021, Biomed. Eng. Lett.; FDA, 2021, Implanted BCI Guidance).

Packaging and interconnection are closely related but have different knowledge-maintenance focuses: "[[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Signal Chain and Implant Packaging/Percutaneous Connectors and Fully Implanted Connection Modules|Percutaneous Connectors and Fully Implanted Connection Modules]]" emphasizes connection topology and channel continuity; this node emphasizes the hermetic barrier, moisture-containing environments, package integrity, and lifetime evidence. Packaging also participates in heat conduction and wireless field propagation; related thermal management and telemetry principles should be maintained in their respective independent nodes.

## Physical Structures and Operating Principles

### Functional Layers of a Cavity-Style Package

| Structure | Engineering significance |
| --- | --- |
| Main enclosure and lid | Form the mechanical boundary protecting the electronics and withstand specified environmental and mechanical loads. |
| Seal seam | The junction between the enclosure and lid or window; local defects may become leakage paths. |
| Insulating feedthrough substrate | Isolates conductive pins or other conductive paths from the enclosure and adjacent channels. |
| Conductive feedthrough | Connects electrodes, energy sources, or other lines to internal circuits across the sealed wall. |
| Internal interconnects and substrate | Support electrical connections and mechanical assembly among chips and circuits. |
| Controlled internal atmosphere | Initial internal moisture content and gases released by materials affect the long-term environment. |
| Electromagnetic or optical windows (by design) | Provide specific propagation interfaces for wireless power, communication, or optical functions. |
| External protection and header (by design) | Support connections outside the feedthroughs, tissue contact, and mechanical stress management. |

Source: (Dalrymple et al., 2025, Bioelectron. Med.; Kelly et al., 2011, IEEE Trans. Biomed. Eng.; Suaning et al., 2026, J. Biomed. Mater. Res. B).

Cavity reliability depends on all potential weak locations in the complete boundary, not on the main enclosure material alone. Seal rings, window joints, and interfaces between feedthrough insulators and conductors can all affect leakage. A polymer protective layer outside the header can reduce specific environmental and mechanical risks, but need not carry the same function as a hermetic enclosure.

### Material Systems and Structural Trade-offs

| Material or category | Typical role and conditions requiring independent verification |
| --- | --- |
| Titanium and applicable metals | Serve as conventional low-permeability rigid enclosures; seams, surface state, mechanical strength, and electromagnetic field interactions must be evaluated. |
| Ceramics such as alumina | Can serve electrical insulation, feedthrough substrate, or package wall roles; joint reliability and brittleness must be evaluated. |
| Glass and applicable dielectric windows | Can be used for insulating seals or specific electromagnetic and optical interfaces; thermal expansion matching and mechanical integrity vary by structure. |
| Silicon-based microfabricated packages | Support miniaturization and integration with semiconductor manufacturing; small-cavity leak testing and interconnect density have additional constraints. |
| Polymer films such as parylene and polyimide | Can provide conformal insulation, flexible substrates, and some moisture resistance; bulk diffusion, interfacial delamination, and electrochemical aging must be considered. |
| Silicone elastomers such as PDMS | Valuable for compliance and encapsulation, but permeable to moisture; the material name alone does not qualify it as a conventional hermetic barrier. |
| Inorganic thin films and composite multilayer barriers | Used in research to reduce permeation or protect surfaces; pinholes, residual stress, cracks, and interlayer adhesion must be verified. |

Source: (Lee et al., 2021, Biomed. Eng. Lett.; Nanbakhsh et al., 2025, Nat. Commun.; Kelly et al., 2011, IEEE Trans. Biomed. Eng.).

Different materials need not be mutually exclusive. For example, implant electronics may sit inside a metal cavity while leads are insulated by flexible polymer; thin-film coatings may also be combined with a hermetic boundary. High-stiffness metals and ceramics have advantages for mechanical protection, but volume, mass, and layout may limit neural interface miniaturization. Flexible coatings favor conformability and reduced volume, but require reliability evidence matching their real failure mechanisms.

### Sealing Interfaces and Feedthroughs

Conventional cavity packages can use methods such as welding to form a metal-sealed boundary and create feedthroughs through specialized metal–insulator joints. Specific materials, joining systems, and packaging processes vary by device design; this node does not generalize one product's welding method to all devices, nor does it provide manufacturing or implantation procedures.

In high-channel-count neural interfaces, the number of physical feedthroughs, internal signal paths, and neural recording channels need not correspond one-to-one. Proximal multiplexing and digitization may reduce the number of independent lines crossing the enclosure, but increase electronics power consumption and long-term reliability burden inside the package. If the density of independent analog feedthroughs is increased, insulation, contact impedance, parasitic coupling, joint strength, and manufacturing consistency must be addressed together (Suaning et al., 2026, J. Biomed. Mater. Res. B; Dalrymple et al., 2025, Bioelectron. Med.).

### Moisture Ingress and Internal Moisture Content

Leakage in a sealed rigid cavity can arise from joint defects or tiny channels. Polymer films may undergo bulk moisture diffusion without obvious cracks; interfaces between a film and metal or another polymer layer may also form ingress paths. These mechanisms should not all be described by a single unconditional leak rate.

Under a one-dimensional, steady-state, homogeneous-medium, and constant-diffusion-coefficient approximation, Fick's diffusion relation can be written as:

$$
J=-D\frac{\partial c}{\partial x}
$$

$J$ is mass flux (e.g., mol·m⁻²·s⁻¹), $D$ is the diffusion coefficient (m²/s), and $c$ is concentration (mol/m³). This relation explains only concentration-gradient-driven diffusion; actual thin-film permeation is also affected by material solubility, temperature, humidity, thickness, interfaces, defects, and long-term material changes. Water vapor transmission rate cannot be directly interpreted as the helium leak rate of a package of any shape or material (Lee et al., 2021, Biomed. Eng. Lett.).

For a cavity with a defined free volume $V$, if the gas-phase moisture within it is described by a simplified ideal-gas relation:

$$
p_wV=n_wRT
$$

$p_w$ is water vapor partial pressure (Pa), $n_w$ is the amount of water vapor (mol), $R$ is the gas constant, and $T$ is absolute temperature (K). Under the simplified assumptions of constant temperature and free volume, and neglecting adsorption, condensation, reactions, and other water-storage mechanisms, the same increase in gas-phase moisture produces a larger partial-pressure change in a smaller cavity.

This relation explains why miniaturization changes moisture-management requirements, but is not used to directly calculate real implant lifetime. Initial moisture content, internal material outgassing, local temperature, actual leakage paths, and circuit sensitivity to moisture all require independent evaluation. Leak rate and lifetime are not in simple one-to-one correspondence.

### Helium Leak Testing and Measurement Constraints for Small Cavities

Helium fine-leak detection determines leakage across a package boundary using tracer gas and mass spectrometry. Measurements can be affected by package free volume, test pressure and time, instrument sensitivity, and gas escape before testing. Fine leaks, gross leaks, internal residual gas, and humidity checks address different problems.

Common expressions of leak quantity include std cm³/s or atm·cm³/s. The gas, reference state, and physical quantity definition from the original source must be preserved; two numerical values with similar-looking units should not be compared directly without a reference state. Instrument detection limits, detected leak quantities, specified pass criteria, and model-derived true leak rates belong to different levels.

Lee et al. (2021) noted in their review that for tiny cavities with internal volume below approximately $10^{-3}$ cm³, conventional helium fine-leak methods may no longer be reliable. Polymer surface adsorption, bulk permeation, and the absence of a gas-phase cavity are also obstacles to interpreting results. That volume is a detection-applicability issue summarized in the review, not a uniform boundary for all instruments or medical devices. No detected leak is not equivalent to strict zero leakage.

### Accelerated Aging and Functional Monitoring

For thin-film packages or devices with complex material interfaces, studies often combine accelerated environmental aging and electrical monitoring to evaluate durability. Elevated temperature may accelerate specific failure processes, but high temperature may also introduce mechanisms absent in the real body.

Under the approximation of a single thermally activated reaction mechanism, the Arrhenius relation is:

$$
r=A\exp\left(-\frac{E_a}{RT}\right)
$$

$r$ is the reaction rate (units depend on definition), $A$ is the corresponding pre-exponential factor, $E_a$ is activation energy (J/mol), $R$ is the gas constant, and $T$ is in K. If the failure mechanism and activation energy are the same under two conditions, changes in reaction rate can be modeled. A fixed temperature acceleration factor cannot be applied without validation to lifetime prediction for all polymers, metal seams, feedthroughs, or complete implants.

| Observable | Main use | Insufficient to judge alone |
| --- | --- | --- |
| Leakage current, insulation resistance | Detect changes in conductive paths and degradation of electrical insulation. | All moisture ingress and local material damage. |
| Electrochemical impedance spectroscopy (EIS) | Analyze dielectric and interfacial changes under the corresponding model. | The unique failure cause or universal lifetime. |
| Circuit function and data transmission | Observe whether real function remains usable. | Absence of latent package damage. |
| Microscopy and materials analysis | Observe corrosion, cracks, delamination, and other changes. | Clinical risk of the complete system. |
| Time to failure | Describe a specific test, sample, and failure criterion. | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] in the real body over an equivalent time. |

Source: (Lee et al., 2021, Biomed. Eng. Lett.; Nanbakhsh et al., 2025, Nat. Commun.). A distinction must be made between testing only material coupons, testing specimens with representative interfaces, and testing powered complete devices. Specimens that have not failed during aging are evidence of survival up to the observation time, not a known final failure lifetime.

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions and significance |
| --- | --- | --- |
| Enclosure, window, and feedthrough materials | Material, grade, structure | Specify tissue-contact and internal materials; general terms such as titanium alone are insufficient. |
| Outline and internal free volume | mm, cm³ | Distinguish overall outline volume from internal gas-phase free volume. |
| Hermetic leak rate | atm·cm³/s, std cm³/s, etc. | Specify gas, reference state, test method, and detection limit. |
| Internal residual moisture | Partial pressure, fraction, etc. | Specify measurement method, state, temperature, and criterion. |
| Water vapor transmission rate | mass / area / time | Applies to a specific film and temperature/humidity; not cavity leak rate. |
| Feedthrough count and density | count, count/cm² | Specify conductor type and effective area. |
| Interconnection and insulation performance | Ω, A, F | Retain paths, frequency, environment, and aging state. |
| Joint strength and mechanical durability | Pa, N, cycle count | Distinguish local bonding from durability of the complete structure. |
| Thermal and electromagnetic interfaces | Temperature, frequency, link metrics | Consider interaction of package materials with power delivery, telemetry, and thermal paths. |
| Environmental aging results | Time, failure fraction, state | Record test medium, temperature, load, sample, and failure definition. |
| Implant use reliability | Follow-up, events, functional continuity | Distinguish package failure from electrode, lead, or disease causes. |

Source: (Lee et al., 2021, Biomed. Eng. Lett.; Suaning et al., 2026, J. Biomed. Mater. Res. B; FDA, 2021, Implanted BCI Guidance).

### Research Example 1: Hermetic Wireless Subretinal Neurostimulator

Kelly et al. (2011) reported a wireless subretinal stimulation system used in preclinical studies in Yucatan minipigs. A titanium hermetic enclosure housed the stimulation chip and other electronic components, with electrical feedthroughs providing connections to the receiving coil and electrode array. Its electronics packaging was separate from the tissue interface of the subretinal electrodes.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Stimulation chip channels | 15 | Paper prototype | Research structure | (Kelly et al., 2011, IEEE Trans. Biomed. Eng.) |
| Enclosure | Titanium hermetic housing | Same prototype | Research structure | Ibid. |
| Helium leak test pass criterion | Below 1 × 10⁻⁹ std cc He/s | Criterion used in the paper's package evaluation | Specific research criterion | Ibid., packaging-related body text |
| Wireless function verification | In vitro verification in saline | Final assembled device | Research verification condition | Ibid. |

The paper mentioned that leakage measurements approached the noise floor of the detection system; therefore this node does not misstate the criterion as a precise measured value for all samples, nor write the authors' lifetime estimate as actual implant follow-up time. The online version of the original paper contains an ambiguous statement of the free-volume unit; this note does not correct it arbitrarily or include it in calculations. The structural evidence for this retinal neuroprosthesis supports understanding of implant packaging, but cannot replace system safety evaluation for cortical BCIs.

### Research Example 2: High-Channel-Count Packaging and Phoenix99

Suaning et al. (2026) proposed high-density feedthrough and interconnect packaging and demonstrated its implementation in the 99-channel retinal neuroprosthesis Phoenix99. The metrics verifiable from the abstract are as follows.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Feedthrough density | Approximately 250 contacts/cm² | Packaging method proposed in the paper | Research-reported value | (Suaning et al., 2026, J. Biomed. Mater. Res. B) |
| Interconnect impedance | Below 5 mΩ | Electronics connection pad to electrode path | Research-reported value | Ibid. |
| Bond strength | Approximately 10 MPa | Interconnect described in the paper | Research-reported value | Ibid. |
| Example stimulation channels | 99 | Phoenix99 example device | Research design | Ibid. |

The impedance and bond strength here are interconnect performance, not hermetic leak rate, biocompatibility, or mechanical load a patient can tolerate. Only the formal abstract was verified this time; sample numbers, per-item leak values, manufacturing yield, and long-term implantation outcomes were not fully reviewed, so this design is not called a clinically validated 99-channel packaging standard.

## Interfaces and Conditions of Use

- **Tissue interface:** Preserve information on actual contact materials, package surfaces, and intended contact environment; electrode windows, lead insulation, and hermetic enclosures are evaluated separately.
- **Electrical interconnection:** Verify feedthrough count, functional definitions, reference paths, internal and external connections, and available channels. High-density interconnects also require insulation and crosstalk evidence.
- **Mechanical interface:** Record the relative relationships of enclosure, windows, seal seams, supports, and header; connection and mechanical stress may affect seal integrity.
- **Internal environment:** Distinguish initial moisture, material release, long-term ingress, and operating temperature; aging results in the off state and powered state are not necessarily the same.
- **Wireless and thermal interfaces:** Materials and geometry may alter energy coupling, telemetry, and heat conduction. Evaluation should use the actual package and complete operating state, not bare-die metrics alone.
- **Validation and version:** Retain device model, package revisions, test objects, test methods, detection limits, failure criteria, and anomaly records. After changes to materials, seams, or feedthroughs, old evidence cannot be carried over unconditionally.

Source: (Lee et al., 2021, Biomed. Eng. Lett.; Kelly et al., 2011, IEEE Trans. Biomed. Eng.; FDA, 2021, Implanted BCI Guidance). This node does not provide procedures for manufacturing, opening, repairing, or welding medical implants, or for implanting them in humans.

## Relationship to Brain–Computer Interfaces

Hermetic packaging is supporting hardware for long-term implanted brain–computer interfaces (BCI) and does not directly acquire or decode neural signals. However, package failure can alter analog front-end noise, short signal paths, or interrupt communication, stimulation, and power delivery, affecting long-term system usability.

| BCI link | Role of packaging | Independent evaluation content |
| --- | --- | --- |
| Proximal recording electronics | Isolate the in vivo environment from sensitive circuits. | Wet-state insulation, noise, function, and long-term stability. |
| Implanted stimulation output | Protect energy and output electronics and provide lead paths. | Sealing, feedthroughs, and stimulation-related safety functions. |
| Telemetry and wireless charging | Provide packaging interfaces for corresponding receiving or transmitting structures. | Coupling, temperature rise, and communication system characteristics. |
| High-density interfaces | Balance package volume against interconnect count. | Channel integrity, power consumption, and local reliability. |

For degradation of long-term BCI recording quality, distinguish electrode–tissue interface changes, interconnect mechanical damage, package ingress, electronics failure, telemetry interruption, and neurophysiological changes. Without evidence locating the failure, signal attenuation cannot be attributed directly to package leakage (Dalrymple et al., 2025, Bioelectron. Med.).

## Performance Validation and Research Evidence

### Evidence and Interpretation of Conventional Cavity Packaging

The study by Kelly et al. (2011) integrated a titanium cavity, feedthroughs, and wireless power and data functions into a preclinical visual neuroprosthesis, and reported package inspection and in vitro wireless operation results. Its value lies in showing that hermeticity, interconnection, and complete-system function need joint verification; it did not prove identical lifetime in all implant environments.

The study by Suaning et al. (2026) further addressed package scaling from the perspective of high channel density and multi-contact interconnects. It supports describing devices with explicit feedthrough density and electromechanical interconnect metrics, but does not support inferring hermeticity from channel count alone.

### One-Year Study of Non-Conventional Chip Encapsulation

Nanbakhsh et al. (2025) used custom integrated-circuit specimens from two foundries, compared regions without additional coating against PDMS-coated regions, and conducted a one-year accelerated in vitro and in vivo study. In vitro powered monitoring showed that electrical performance could remain stable, while materials analysis observed degradation in uncoated regions and limited degradation in PDMS-coated regions.

This result shows that intact circuit function does not equal material integrity, and that a moisture-permeable elastomer may provide important protection. The study is not universal lifetime evidence for all PDMS materials, all chip passivation layers, or all circuit designs; the authors' outlook for long-term use cannot be treated as years of actual human implantation already completed. This note relies on the formal abstract and does not convert accelerated aging time directly into real human lifetime (Nanbakhsh et al., 2025, Nat. Commun.).

### Hierarchy of Reliability Evidence

| Evidence level | Supported evaluation | Cannot directly substitute for |
| --- | --- | --- |
| Material films and joint coupons | Diffusion, adhesion, and specific failure mechanisms. | Complete-device hermeticity. |
| Package component inspection | Joint integrity, leakage, and insulation. | Actual implant performance under long-term operation. |
| Powered complete-system aging | Real function and latent environment-related failures. | All in vivo biological and mechanical conditions. |
| Chronic animal observation | Tissue and functional continuity of a specific structure. | Long-term human safety. |
| Human follow-up and failure analysis | Use state and events of a specific device. | Package-only failure rate without localization evidence. |

Source: (Lee et al., 2021, Biomed. Eng. Lett.; Nanbakhsh et al., 2025, Nat. Commun.; FDA, 2021, Implanted BCI Guidance).

## Safety, Reliability, and Limitations

| Risk or limitation | Mechanism and evaluation boundary |
| --- | --- |
| Body fluid and moisture ingress | May cause corrosion, leakage current, circuit damage, and unintended output. |
| Seal or feedthrough failure | Thermal stress, mechanical load, or material interface changes may alter sealing state. |
| Initial internal moisture and material outgassing | Even with an intact external barrier, the internal environment may be unsuitable for sensitive electronics. |
| Thin-film permeation and delamination | Bulk permeation differs from interfacial ingress; conventional leak testing cannot fully describe all thin films. |
| Biological risks | Tissue-contact materials, degradation products, and exposure after package failure require independent evaluation. |
| Thermal and electromagnetic effects | Packaging may alter local temperature, reception efficiency, and electromagnetic compatibility. |
| Micro-scale detection uncertainty | Small free volume may make conventional leak test results difficult to interpret. |
| Evidence extrapolation | Passing a test, short-term functional normality, or accelerated aging does not equal a clinical lifetime guarantee. |

The FDA 2021 guidance for implanted BCIs recommends, in section III.L.(3) (main text p. 20), evaluating the integrity of each sealing joint of the implant enclosure and considering environmental tests such as temperature changes, pressure changes, and mechanical loads. The corresponding official page was verified here; this is a non-binding recommendation for a specific implanted BCI use, not a uniform leak-rate numerical standard directly applicable to all implantable devices (FDA, 2021, Implanted BCI Guidance).

The official catalog of ISO 14708-1:2014 states that it specifies general requirements for active implantable medical devices and addresses type tests. At the 2026-12-08 consultation, the second edition was still the published version, with the next edition at the ISO/DIS stage. This note verifies only the public scope and status of the standard, does not transcribe unverified specific acceptance thresholds, and does not claim that research prototypes or any single material have passed all medical device safety evaluations (ISO, 2014, ISO 14708-1).

Process validation, batch consistency, complete standard testing, failure statistics, and long-term human data for a specific package still require independent evidence for the corresponding model. Implantable electronic devices must not be self-modified, opened, or used based on the functional performance of research samples.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Dalrymple et al., 2025, Bioelectron. Med.) | Dalrymple et al. Overcoming failure: improving acceptance and success of implanted neural interfaces | Bioelectronic Medicine, 2025 | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11907899/) | Academic review; packaging and interconnect body text excerpts | Titanium enclosure, feedthroughs, leads, and system failure boundaries. |
| (Lee et al., 2021, Biomed. Eng. Lett.) | Dong Hyeon Lee, Chae Hyun Kim, Jiman Youn, Joonsoo Jeong. Evaluation methods for long-term reliability of polymer-based implantable biomedical devices | Biomedical Engineering Letters 11(2), 97–105 | [DOI](https://doi.org/10.1007/s13534-021-00188-7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8155150/) | Technical review; main text | Conventional leak testing, small-cavity limitations, thin-film diffusion, aging, and electrical monitoring. |
| (Nanbakhsh et al., 2025, Nat. Commun.) | Kambiz Nanbakhsh et al. On the longevity and inherent hermeticity of silicon-ICs: evaluation of bare-die and PDMS-coated ICs after accelerated aging and implantation studies | Nature Communications 16, 12 | [DOI](https://doi.org/10.1038/s41467-024-55298-4) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/39746983/) | Original study; formal abstract | One-year study, difference between electrical function and materials analysis; not multi-year human follow-up. |
| (Kelly et al., 2011, IEEE Trans. Biomed. Eng.) | Shawn K. Kelly et al. A hermetic wireless subretinal neurostimulator for vision prostheses | IEEE Transactions on Biomedical Engineering 58(11), 3197–3205 | [DOI](https://doi.org/10.1109/TBME.2011.2165713) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4876049/) | Preclinical hardware study; abstract and packaging body text excerpts | 15 channels, titanium enclosure, leak criterion and measurement noise floor; questionable free-volume unit not verified. |
| (Suaning et al., 2026, J. Biomed. Mater. Res. B) | Suaning et al. Establishment of High Channel-Count Packaging in Active Implantable Medical Devices for Neuroprosthesis | Journal of Biomedical Materials Research Part B: Applied Biomaterials, 2026 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/41886434/) | Original hardware study; abstract | High-density feedthroughs, interconnect impedance, bonding, and Phoenix99; full text not verified item by item. |
| (FDA, 2021, Implanted BCI Guidance) | U.S. FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, 2021-05-20, III.L.(3), main text p. 20 | [Official page](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) · [PDF p. 24](https://www.fda.gov/media/120362/download#page=24) | Regulatory guidance; original text and page image verified | Package hermeticity and environmental testing recommendations, limited to the guidance scope. |
| (ISO, 2014, ISO 14708-1) | ISO 14708-1:2014 Implants for surgery — Active implantable medical devices — Part 1: General requirements for safety, marking and for information to be provided by the manufacturer | 2nd edition; confirmed 2019; consulted 2026-12-08 | [ISO catalog](https://www.iso.org/standard/52804.html) | Standards body public scope and version record | General requirements and type tests for active implantable devices; full text not obtained. |
