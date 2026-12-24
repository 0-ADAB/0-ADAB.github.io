---
publish: true
type: hardware
title: Deep EEG and Stimulation Electrodes
description: Multi-contact electrodes and micro-macro composite electrodes used for recording deep intraparenchymal potentials, functional localization, or therapeutic stimulation, covering structural differences between SEEG and DBS, spatial sampling, directional stimulation, interfaces, and safety evidence.
aliases:
- Depth electrode
- Intracerebral depth electrode
- SEEG electrode
- Deep brain stimulation lead
- DBS electrode
- Deep EEG electrode
- Deep brain stimulation electrode
review_status: needs_review
agent: GPT-6.2
---

# Deep EEG and Stimulation Electrodes

> **One-sentence introduction:** Deep EEG and stimulation electrodes are slender electrode devices with one or more exposed conductive contacts that establish an electrical interface within the brain parenchyma. They are commonly used for stereoelectroencephalography (SEEG) monitoring, functional localization, and deep brain stimulation (DBS); different uses involve different structural designs, ancillary equipment, and durations of use (FDA, 2023, K223269; DIXI, 2026 accessed, MICRODEEP; Boston Scientific, 2026 accessed, DBS Leads).

## Quick Understanding

Scalp EEG and cortical surface EEG have difficulty directly covering certain sulci, deep nuclei, and medial brain structures. Rod-shaped depth electrodes can provide multiple sampling contacts over a certain spatial extent within the brain, recording relative potentials at different local positions. SEEG is usually used for invasive clinical evaluation of refractory epilepsy and also provides a research window for human deep neurophysiology and BCI studies. DBS leads mainly deliver stimulation output from a paired pulse generator to target neural tissue; some sensing-capable systems can also record local electrical activity associated with disease state.

The electrode is only a tissue-electrical interface. It is not an amplifier, constant-current source, or pulse generator, and it does not independently provide stereotaxy, epilepsy diagnosis, motor-intention decoding, or therapeutic efficacy. Temporary SEEG electrodes cannot replace chronic DBS leads simply because of structural similarity: the two are not interchangeable in material evaluation, connection method, permitted duration of use, or safety evidence (FDA, 2023, K223269; Oehrn et al., 2024, Nat. Med.).

## Device Definition and Functions

| Device Category | Main Functions and Boundaries |
| --- | --- |
| SEEG depth electrode | Multi-contact intracranial recording; some models may, under specified conditions, be used for monitoring and functional-localization stimulation. |
| DBS ring-contact lead | Connects to a chronic stimulation system; ring contacts are used for electrical stimulation in a specific space or sensing by the corresponding system. |
| DBS segmented directional lead | Divides some ring levels into independently controllable circumferential segments. |
| Micro-macro composite depth electrode | Large contacts provide intracranial potentials at a larger scale, while microwires or micro-sites observe more local electrical activity. |
| High-density thin-film depth electrode | Integrates denser microscale sites along a slender carrier; research devices can extend to single-unit signals. |
| Cortical grids and strips | Form contacts mainly on the brain surface and are not intraparenchymal rod-shaped interfaces. |
| Penetrating cortical microelectrodes | Such as Michigan, Utah, or flexible intracortical probes, centered on microscale local recording; they overlap with but are not equivalent to clinical millimeter-scale multi-contact depth leads. |
| Implantable pulse generator (IPG) | Generates and manages stimulation output; the electrode lead itself does not determine pulse amplitude or waveform. |
| Neural recording headstage | Defines the measurement reference and performs amplification, filtering, and digitization; it is not implemented by the deep contacts themselves. |

Sources: (FDA, 2023, K223269; Lee et al., 2024, journal study; Boston Scientific, 2026 accessed, DBS Leads; Fried et al., 1999, J. Neurosurg.).

This node organizes SEEG and DBS by device form and does not address stereotactic surgery, epilepsy diagnostic workflows, treatment prescriptions, or complete DBS systems. Clinical electrode models are governed by the corresponding registration documents and instructions for use; deep signals temporarily acquired in research do not constitute permission for long-term BCI implantation.

### Three Electrical Scales

| Interface | Observation or Action Characteristics | Cannot Be Directly Inferred |
| --- | --- | --- |
| Millimeter-scale macro contacts | Record superimposed population potentials with spatial summation and can also serve as specific stimulation interfaces | Individual neuron identity; a single anatomical source |
| Microscale recording sites | Can observe local spikes or local field potentials, depending on signal quality and the front end | That every site necessarily has single units or a definite number of neurons |
| Segmented stimulation contacts | Provide circumferential selection freedom and can alter the spatial distribution of current under a matched controller | Completely isolated stimulation boundaries or absolute selectivity |

Micro-macro composite structures combine these interfaces without eliminating their respective physical and measurement limitations.

## Physical Structure and Working Principles

### Rod-Shaped Multi-Contact Structures and Interconnects

| Component | Engineering Role and Constraints |
| --- | --- |
| Slender insulating carrier | Supports multiple contacts and internal conductors; bending performance, outer diameter, and material determine some mechanical conditions. |
| Ring-shaped macro contact | Forms a circumferential conductive interface at a specified axial position; exposed area varies with diameter, contact length, and edge shape. |
| Segmented contact | Provides discrete circumferential conductive regions at some axial positions; must correspond correctly to channel and orientation markers. |
| Internal conductor | Connects each contact to the proximal end; must maintain mutual insulation, continuity, and fatigue reliability. |
| Inter-contact insulation | Restricts pathways between nonfunctional regions and the tissue electrolyte. |
| Proximal connection and strain relief | Interfaces with recording equipment or an implanted extension; provides electrical and mechanical connections. |
| Orientation markers (depending on design) | Help identify lead orientation or position by combining imaging and device information. |
| Microwire bundle (composite design) | Adds local micro-potential recording through a specific structure; has different impedance and recording conditions from macro contacts. |

The DIXI MICRODEEP product page describes platinum/iridium contacts and a multi-contact structure with a 0.8 mm outer diameter; the Boston Scientific Vercise Cartesia series includes leads with different contact counts and circumferential configurations. These specific parameters cannot be generalized to all deep electrodes. Micro-macro electrodes also need not share the same distal microwire-bundle layout (DIXI, 2026 accessed, MICRODEEP; Boston Scientific, 2026 accessed, DBS Leads; Fried et al., 1999, J. Neurosurg.).

### Geometric Parameters and Axial Coverage

Approximating a macro contact as the lateral surface of a complete cylinder of diameter $d$ and length $l$, and ignoring edges and end faces, its geometric area is:

$$
A_{\mathrm{GSA}}\approx\pi d l
$$

With $d,l$ in mm, the area is in mm². Segmented contacts cannot simply use the full ring area; insulating gaps, circumferential angle, curvature, and end shape affect the actual area. Geometric area is not electrochemically active area.

If $n$ contacts of equal length are equally spaced with center-to-center distance $p$, the ideal span from the first to the last center is $(n-1)p$, and the outer-edge span of the first and last contacts is approximately $(n-1)p+l$. Center-to-center spacing differs from the edge gap between adjacent contacts; the manufacturer's spacing definition must be checked. Actual spatial coverage is also not equal to the total lead length or the contact-region length.

### Deep Potentials and Reference Configuration

A deep recording contact measures the voltage difference between itself and the reference terminal:

$$
v_i(t)=\phi_i(t)-\phi_{\mathrm{ref}}(t)
$$

In the ideal case where two adjacent channels use the same reference, bipolar re-referencing is:

$$
v_{ij}=v_i-v_j=\phi_i-\phi_j
$$

This operation may suppress far-field components shared by the two contacts, but may also reduce genuine shared neural activity; the difference does not mean that a current source has been precisely localized between the two contacts. Signal amplitude, coherence, and evoked responses across brain regions depend on reference choice, contact location, tissue conductivity, and analysis method. Studies of cortico-cortical evoked potentials in SEEG have already shown the importance of reference selection for localization judgments (The Referential Montage, 2022/2023, research paper).

Macro-contact signals are usually the superposition of multiple neural sources. Microwires or high-density micro-contacts can extend to spike recording but require appropriate front ends, bandwidth, and classification criteria; the two cannot be compared unconditionally using the same frequency band or amplitude threshold (Lee et al., 2024, journal study).

### Electrical Stimulation and Tissue Electric Fields

In a quasi-static conductive medium, the potential $\phi$ and electric field $\mathbf E$ are related by:

$$
\mathbf E=-\nabla\phi,\qquad \mathbf J=\boldsymbol{\sigma}\mathbf E
$$

$\mathbf E$ is in V/m, $\mathbf J$ is current density (A/m²), and $\boldsymbol{\sigma}$ denotes tissue conductivity (S/m, possibly a tensor). The electric field around an electrode is affected by contact geometry, return-current location, tissue inhomogeneity, encapsulation tissue, and the associated output control. Axonal orientation, structure, and membrane dynamics also affect neural recruitment, so electric-field amplitude itself is not the clinical stimulation effect.

Complete ring contacts approximate a circumferentially symmetric boundary, but actual tissue is not fully symmetric. Directional segmented contacts can alter the circumferential current distribution; the actual orientation of the contacts and the output independence of the controller are necessary conditions. A clinical study's "therapeutic window" is the relationship between efficacy and adverse-effect thresholds for a specific patient, target, symptom, and test design; it is not a fixed lead specification (Dembek et al., 2017, Mov. Disord.).

### Charge, Interface Polarization, and Stimulation Artifacts

Stimulation involves electrochemical conversion between electronic and ionic conductors. Charge balance, reversible charge exchange, and tissue injury are distinct safety dimensions. Per-phase charge can conceptually be represented as the time integral of current; normalized by geometric area, it gives mean charge density. These quantities are used for research characterization, not as a stand-alone basis for selecting therapeutic parameters.

When stimulation and sensing happen simultaneously on the same lead or a nearby lead, stimulation can couple into the recording end through tissue and interconnects, causing front-end saturation, recovery delay, filter transients, or residual artifacts. DBS systems with sensing capability must specify the choice of stimulation and recording contacts, sampling conditions, usable frequency bands, and limits of artifact handling. Proving only that the recording pathway conducts does not prove accurate recording under arbitrary stimulation conditions (Oehrn et al., 2024, Nat. Med.; Cogan, 2008, Annu. Rev. Biomed. Eng.).

## Key Technical Specifications and Performance

| Parameter or Metric | Value/Range and Unit | Model and Test Conditions | Nature of the Value | Source |
| --- | --- | --- | --- | --- |
| Electrode outer diameter | 0.8 mm | DIXI MICRODEEP product family | Manufacturer specification | DIXI, 2026 accessed, MICRODEEP |
| Number of contacts | 5–18 | Different configurations in the same product family | Manufacturer-specified range | DIXI, 2026 accessed, MICRODEEP |
| Total length / effective exploration length | 100 cm / 16–80.5 mm | Same product family; total length is not implantation depth | Manufacturer specification | DIXI, 2026 accessed, MICRODEEP |
| Contact material | Platinum/iridium | MICRODEEP product family | Manufacturer material statement | DIXI, 2026 accessed, MICRODEEP |
| Temporary duration of use | Less than 30 days | Ad-Tech Spencer Probe Depth Electrodes, K223269 | Regulatory statement of intended use, not a general recommendation for indwelling duration | FDA, 2023, K223269 |
| DBS ring and segmented layout | 8 contacts: 2 ring contacts and 2 levels with 3 segments each | Vercise Cartesia 8-contact series | Manufacturer specification | Boston Scientific, 2026 accessed, DBS Leads |
| DBS directional lead diameter / contact count | 1.3 mm / 16 | Vercise Cartesia X and HX product families | Manufacturer specification | Boston Scientific, 2026 accessed, Cartesia X/HX |
| High-density flexible depth prototype | Up to 128 channels; recording depth up to 10 cm | Lee et al. research electrode | Device capability reported in the paper | Lee et al., 2024, journal study |

Product-family ranges do not mean that every model has the same contact count, length, and spacing. The Cartesia 8-contact version and the X/HX 16-contact version should be maintained separately; similar product names do not make system connections or MRI conditions interchangeable.

### Specific Electrode Configurations in Human SEEG Studies

A study comparing evoked-potential references in 8 patients with refractory epilepsy reported two actual electrode types. The following are the paper's device descriptions, not specifications for all manufacturer products.

| Configuration in the Study | Contacts and Geometry | Notes |
| --- | --- | --- |
| Ad-Tech reduced-diameter | Typically 10 contacts, outer diameter 0.86 mm, contact length 2.28 mm, spacing 4 or 5 mm, contact area 6.19 mm² | Geometry given in the paper |
| DIXI depth electrode | Typically 15 contacts, outer diameter 0.8 mm, contact length 2 mm, spacing 3.5 mm, contact area 5.03 mm² | Geometry given in the paper |

Source: (The Referential Montage, 2022/2023, research paper). Both areas roughly match the cylindrical lateral-area approximation, but this cannot be used to infer charge-injection limits for different models.

### Electrical Performance and Reliability Documentation Requirements

| Metric | Conditions Requiring Matching Documentation |
| --- | --- |
| Site impedance | Frequency, measurement excitation, environment, reference path, and implantation time |
| Lead resistance | Specific contact and connection path; distinguish from site impedance |
| Insulation between conductors | Leakage and short circuits in the wet state, after temperature and bending, and after long-term exposure |
| Sensing quality | Sampling bandwidth, reference scheme, amplifier noise, stimulation state |
| Stimulation output | Verified with the matching stimulator and actual load; not replaced by electrode parameters |
| Direction and position | Correspondence of imaging and channel markers; positional uncertainty |
| Long-term integrity | Lead fracture, connection failure, migration, encapsulation, and changes in contacts |

Without complete instructions for use and electrochemical test reports for each model, no unified stimulation current, pulse width, long-term duration of use, or MRI scanning configuration is given.

## Interface and Conditions of Use

The tissue interface of a depth electrode is the intracranial brain parenchyma or the adjacent space specified by the clinical design. It must be established by a specialized medical team based on the indication, imaging, risk management, and actual device instructions. This article does not provide surgical trajectories, implantation-depth selection, stimulation programs, or electrode removal methods.

SEEG leads are usually connected to external acquisition or dedicated stimulation/localization equipment; the connection system must conform to the contact numbering and input conditions defined by the manufacturer. DBS leads usually form a system with a specified extension and IPG; actual compatibility also depends on connectors, channel count, device version, and the regulatory scope of use. Sensing capability relies on matching amplification, sampling, and artifact-handling modules.

MRI is a system-level conditional issue. A manufacturer's "MR Conditional" designation does not mean safety for all field strengths, coils, lead connections, or lead-fracture states; the current MRI instructions applicable to the patient's complete implanted configuration must be consulted. Isolation and patient leakage protection for temporarily connected external equipment also cannot be replaced by the electrode itself (Boston Scientific, 2026 accessed, Cartesia X/HX; FDA, 2023, K223269).

## Relationship to Brain-Computer Interfaces

| Direction of Use | Role of Deep Electrodes | Evidence Boundary |
| --- | --- | --- |
| Temporary human BCI research | Provide population potentials at multiple deep and intracortical spatial locations | Research during clinical monitoring cannot establish the safety of chronic home BCI |
| Motor intention and motor imagery | Acquire task-related broadband power or other local features | Performance depends on clinical electrode coverage and individual state |
| Speech decoding | Record deep electrical activity in brain regions involved in speech tasks | Overt-speech decoding cannot be directly equated with covert speech communication in people with aphasia |
| Adaptive neuromodulation | Sense disease-related signals and adjust stimulation through a controller | Requires sensing-capable systems and independent clinical evidence; not all DBS is closed-loop |
| Combined micro-macro recording | Link macroscopic local fields with local spike activity | Micro contacts and macro contacts do not necessarily sample the same neural population |

SEEG is an electrophysiological recording method, not a specific BCI decoder. DBS is not necessarily a BCI either; only when neural signals, a control strategy, output, and feedback form a corresponding closed loop can its closed-loop neural-interface properties be discussed in specific terms. Relevant evidence appears in Feasibility of Stereo EEG (2024), Speech decoding from sEEG (2024), and Oehrn et al. (2024).

## Performance Validation and Research Evidence

### Motor BCI: Human Feasibility of SEEG

A 2024 feasibility study of SEEG-based BCI in adults and children reported that 17 subjects could control an overt-movement BCI, but only 9 of them achieved accuracy of at least 80% on motor-imagery BCI. The results suggest that real movement and imagined tasks differ in decodability; success with overt movement cannot be generalized directly to patients who cannot move. This evidence comes from research in a clinical monitoring setting, not from an electrode comparison designed for long-term BCI or a long-term home study. (Feasibility of Stereo EEG, 2024; abstract and full-text search excerpts)

### Speech Signals: Decoding Evidence from Depth Electrodes

A 2024 study on sEEG speech decoding used publicly available deep EEG data corresponding to Dutch words spoken by epilepsy subjects to explore deep-learning decoding. Its significance is that deep macroscopic neural potentials can be used to study speech-related information; this node does not present offline decoding scores on the dataset as real-time speech neuroprosthesis performance, nor does it attribute algorithmic results to electrode material or contact size. (Speech decoding from sEEG, 2024; abstract)

### High-Density Flexible Depth Electrodes: Extending the Recording Scale

Lee et al. reported customizable high-density flexible depth electrodes supporting up to 128 recording channels; the study reported that LFP and spike activity could be obtained in deep structures, with cross-species validation. This work expands the technical intersection between conventional clinical macro contacts and microscale neural recording; the designed channel count alone cannot support the conclusion that all contacts achieve long-term human single-unit recording. (Lee et al., 2024; abstract)

### Directional DBS: Validation of Clinical Direction Selection

Dembek et al. included 10 patients with Parkinson's disease and used a prospective randomized double-blind design across 20 monopolar test evaluations to compare directional with conventional ring stimulation; the study examined side-effect thresholds, the therapeutic window, and motor improvement. The design can support evidence that segmented contacts provide value for directional selection, but it does not prove that every direction, every patient, or all directional models can achieve better long-term outcomes. (Dembek et al., 2017, Mov. Disord.; abstract)

### Chronic Adaptive DBS: A System-Level Study of Sensing and Stimulation

In 2024, Oehrn et al. reported in Nature Medicine a blinded randomized feasibility study of chronic adaptive DBS versus conventional DBS in Parkinson's disease, using specific physiological activity as a feedback signal. This study supports the system-level feasibility of chronic neural sensing-driven adjustment of stimulation. The results involve the combined effects of the implanted interface, choice of neural marker, controller, patient state, and clinical evaluation; they cannot be attributed to the DBS lead alone and do not establish general sensing capability for all DBS devices. (Oehrn et al., 2024, Nat. Med.; publication page)

## Safety, Reliability, and Limitations of Use

### Clinical Risks and Evidence Boundaries

Mullin et al.'s 2016 systematic review and meta-analysis of SEEG complications reported a pooled prevalence of hemorrhage of 1.0% (95% CI 0.6–1.4%) and of infection of 0.8% (95% CI 0.3–1.2%). These are pooled clinical complications across the study populations, not per-contact or per-lead failure rates; case selection, operative technique, complication definitions, and era affect generalizability, so they are not suitable for directly calculating individual risk or predicting long-term DBS risk. (Mullin et al., 2016, Epilepsia)

| Risk Dimension | Manifestations Requiring Attention |
| --- | --- |
| Invasive clinical risks | Hemorrhage, infection, tissue injury, and other neurological complications. |
| Mechanical integrity | Lead and contact fracture, internal open circuits, positional changes, and connector failure. |
| Electrical reliability | Insulation damage, leakage, abnormal impedance, poor contact, and stimulation or recording failure. |
| Stimulation risks | Unintended neural recruitment, tissue injury, electrochemical changes at the interface, and abnormal device output. |
| MRI and electromagnetic environment | RF-induced heating, induced signals, device abnormalities, and related effects; evaluated under full system conditions. |
| Chronic tissue changes | Changes at the local tissue interface and alterations in the electrode–tissue positional relationship; not covered by short-term monitoring evidence. |
| Limits of recording interpretation | Clinical coverage is nonrandom; medication state and pathological activity can affect data interpretation. |

The FDA's 2023 K223269 is a regulatory record for specific Spencer Probe depth electrodes; its scope of use for fewer than 30 days cannot be extended to long-term implantation. Conversely, the medical scope of use for chronic DBS leads cannot automatically be extended to other brain targets or BCI uses. Safety evaluation of depth electrodes must consider the lead, power source, connectors, stimulator, and the complete clinical system, not only contact materials (FDA, 2023, K223269; Cogan, 2008; FDA, 2021, Implanted BCI Guidance).

## Related Nodes

- [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Implantable and Endovascular Devices/ECoG Grids and Strip Electrodes|ECoG Grids and Strip Electrodes]]: Cortical surface macro-contact interfaces.
- [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Implantable and Endovascular Devices/High-Density Micro-Electrocorticography Arrays (uECoG)|High-Density Micro-Electrocorticography Arrays (uECoG)]]: Dense surface micro-sites.
- [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Implantable and Endovascular Devices/Michigan Silicon Probes|Michigan Silicon Probes]]: Penetrating planar multi-site neural probes.
- Microwire electrode arrays, microelectrode materials, and surface coatings: micro-macro composite structures and electrochemical interfaces.
- Implantable pulse generators (IPGs) and constant-current neural stimulators: stimulation generation and control components.

## References

| In-text Citation | Authors/Institution, Year, and Title | Journal/Publication Details | DOI/Stable Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- | --- |
| FDA, 2023, K223269 | FDA. Spencer Probe Depth Electrodes, K223269. | 510(k), 2023-05-18 | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K223269 | Regulatory Record | Official database and regulatory-document index excerpt; temporary use; PDF not reviewed in full. |
| DIXI, 2026 accessed, MICRODEEP | DIXI medical. MICRODEEP Depth Electrodes. | Official product page, accessed 2026-12-08 | https://diximedical.com/en-us/solutions/microdeep | Manufacturer Specification | Webpage text; product-family ranges, not independent testing. |
| Boston Scientific, 2026 accessed, DBS Leads | Boston Scientific. DBS Leads and Accessories. | Official product page, accessed 2026-12-08 | https://www.bostonscientific.com/en-EU/products/deep-brain-stimulation-systems/Leads-and-Accessories.html | Manufacturer Materials | Product layout; regional versions require verification. |
| Boston Scientific, 2026 accessed, Cartesia X/HX | Boston Scientific. Vercise Cartesia X and Vercise Cartesia HX Directional Leads. | U.S. official product page, accessed 2026-12-08 | https://www.bostonscientific.com/us/en/healthcare-professionals/products/deep-brain-stimulation-dbs-systems/vercise-cartesia-x-and-vercise-cartesia-hx-directional-leads/fp00000495.html | Manufacturer Materials | Search excerpt; 16 contacts and diameter, conditional MRI statement. |
| The Referential Montage, 2022/2023, research paper | The Referential Montage Inadequately Localizes Cortico-cortical Evoked Potentials in SEEG. | Formal paper, PMC10069706 (online and issue years need to be distinguished) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10069706/ | Human Study | Main-text search excerpt; specific geometry and reference configuration. |
| Fried et al., 1999, J. Neurosurg. | Fried I et al. Cerebral microdialysis combined with single-neuron and electroencephalographic recording in neurosurgical patients. Technical note. | J. Neurosurg. (1999) | https://pubmed.ncbi.nlm.nih.gov/10507396/ | Human Study | Abstract; composite depth recording. |
| Lee et al., 2024, journal study | Lee K et al. Flexible, scalable, high channel count stereo-electrode for recording in the human brain. | 2024, PMID 38233418 | https://pubmed.ncbi.nlm.nih.gov/38233418/ | Primary Research | Abstract; research prototype, not a commercial approval. |
| Feasibility of Stereo EEG, 2024 | Feasibility of Stereo EEG Based Brain Computer Interfacing in An Adult and Pediatric Cohort. | 2024, PMID 38915599 | https://pubmed.ncbi.nlm.nih.gov/38915599/ | Human BCI Study | Abstract and main-text search excerpts; task success rate. |
| Speech decoding from sEEG, 2024 | Speech decoding from stereo-electroencephalography (sEEG) signals using advanced deep learning methods. | 2024, PMID 38885688 | https://pubmed.ncbi.nlm.nih.gov/38885688/ | Decoding Study | Abstract; public-data study. |
| Dembek et al., 2017, Mov. Disord. | Dembek TA et al. Directional DBS increases side-effect thresholds—A prospective, double-blind trial. | Mov. Disord. (2017) | https://doi.org/10.1002/mds.27093 | Human Clinical Study | Abstract; 10 participants, comparison of directions. |
| Oehrn et al., 2024, Nat. Med. | Oehrn CR et al. Chronic adaptive deep brain stimulation versus conventional stimulation in Parkinson’s disease: a blinded randomized feasibility trial. | Nat. Med. 30, 3345–3356 | https://doi.org/10.1038/s41591-024-03196-z | Human Feasibility Study | Publication page and abstract; system-level closed loop. |
| Mullin et al., 2016, Epilepsia | Mullin JP et al. Is SEEG safe? A systematic review and meta-analysis of stereo-electroencephalography-related complications. | Epilepsia (2016) | https://doi.org/10.1111/epi.13298 | [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and Meta-analysis | Abstract; pooled clinical complications. |
| Cogan, 2008, Annu. Rev. Biomed. Eng. | Cogan SF. Neural Stimulation and Recording Electrodes. | Annu. Rev. Biomed. Eng. 10, 275–309 | https://doi.org/10.1146/annurev.bioeng.10.061807.160518 | Specialist Review | Abstract; electrochemical interfaces and reversible charge. |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | May 2021, final guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing | Regulatory Guidance | Official website scope description; does not replace approval of a specific device. |
