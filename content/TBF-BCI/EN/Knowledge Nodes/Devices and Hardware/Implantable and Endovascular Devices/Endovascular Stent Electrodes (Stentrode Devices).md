---
publish: true
type: hardware
title: Endovascular Stent Electrodes (Stentrode Devices)
description: Minimally invasive implant interfaces that use an endovascular expandable stent to carry multisite neural recording contacts, centered on Stentrode animal prototypes and human study configurations, covering vascular endocortical EEG, device structure, tissue coupling, signal performance, and safety limits.
aliases:
- Stentrode
- Endovascular stent-electrode array
- Endovascular neural electrode
- 血管内神经电极
- 血管内支架式电极
review_status: needs_review
agent: GPT-6.2
---

# Endovascular Stent Electrodes (Stentrode Devices)

> **One-sentence introduction:** Endovascular stent-electrode arrays, represented by Synchron's Stentrode device, integrate neural recording contacts onto an endovascular stent to obtain vascular electrocorticography (vECoG) from adjacent brain tissue. They can form a brain–computer interface together with implanted electronic modules and external decoding systems (Oxley et al., 2016, Nat. Biotechnol.; Mitchell et al., 2023, JAMA Neurol.).

## Quick Understanding

Traditional brain-surface electrodes need direct access to the brain surface, while intracortical microelectrodes need to establish recording sites inside neural tissue. Stentrode uses another tissue-interface route: the electrode carrying structure lies inside a cerebral blood vessel adjacent to the target cortex, and collects neural population activity through electrical coupling between tissue and vessel. The human study used an endovascular position in the superior sagittal sinus adjacent to motor cortex, connecting the recording head via a lead to a subcutaneous electronic unit, with an external receiving module passing information to a computer.

Its purpose is neither to read single-neuron spikes directly nor to accomplish intention recognition by the stent body alone. The endovascular route avoids the corresponding procedures of open brain-surface electrode placement or direct cortical penetration, but still requires invasive vascular procedures, an implanted device, and professional follow-up. Vessel location, tissue-to-electrode distance, long-term vessel patency, recording reference, and electrocardiographic artifacts can all affect actual signal quality (Mitchell et al., 2023, JAMA Neurol.; Feldman et al., 2026, Adv. Sci.).

## Device Definition and Function

| Object | Definition |
| --- | --- |
| Endovascular stent electrode | A class of neural electrode interface using an expandable endovascular structure as the carrier. |
| Stentrode | A named device and technology lineage; this article distinguishes early animal prototypes, SWITCH, and COMMAND human study configurations. |
| Vascular electrocorticography (vECoG) | Population potential signals recorded from an endovascular location, not a complete device name. |
| Clinical vascular stent | Used mainly for vascular medical purposes; need not have neural recording contacts, insulated leads, or signal interfaces. |
| Cortical grid and strip electrodes | Form brain-surface interfaces at corresponding subdural/epidural locations, differing from the carrier geometry and tissue boundaries inside the vessel lumen. |
| Penetrating arrays such as Utah and Michigan | Electrodes enter the brain parenchyma for more local sampling; they cannot directly share channel and signal metrics merely because they are also implanted electrodes. |
| Implanted receiver-transmitter unit (IRTU) | The implanted module connecting the endovascular electrode and serving as the system electronics and telemetry interface, not the stent electrode itself. |
| Complete endovascular BCI | A system comprising electrodes, leads, implanted and external electronics, decoding software, and user interaction. |

Basis: (Oxley et al., 2016, Nat. Biotechnol.; John et al., 2018, Sci. Rep.; Mitchell et al., 2023, JAMA Neurol.).

"Endovascular" describes the contact location between device and tissue and does not mean it belongs to noninvasive brain–computer interfaces. "Fully implanted" describes a system architecture in which internal components have no long-term transcutaneous wired interface, but a complete BCI can still rely on external receiving, power supply, or computing modules; this node records only verified configurations and does not speculate about undisclosed power details.

### Technology Lineage and Version Boundaries

The 2016 study subject was a passive endovascular stent recording array, mainly evaluating chronic animal neural recording and vessel patency. The 2018 study compared signal quality of endovascular, subdural, and epidural electrodes. The 2021 first-in-human experience and the 2023 SWITCH study further documented digital device control and safety observations. The 2025 COMMAND signal paper and the 2026 electrocardiographic artifact paper focused on evaluating human endovascular recording quality. Mechanical structures, references, circuits, and software versions may differ across papers; their data are not spliced into one set of current commercial product specifications.

## Physical Structures and Operating Principles

### Main Components and Their Relationships

| Structure | Function | Concerns |
| --- | --- | --- |
| Stent carrier structure | Supports recording sites and forms endovascular mechanical contact. | Expansion characteristics, wall apposition, stent integrity, local blood flow, and tissue response. |
| Multiple exposed recording contacts | Couple local extracellular potentials to conductive paths. | Material, exposed area, spacing, frequency-dependent impedance. |
| Conductive interconnects and insulation | Carry each contact's signal to the implanted electronic module. | Continuity, wet-state insulation, mechanical fatigue, crosstalk. |
| Endovascular and proximal leads | Transmit signals between the spatially separated recording head and IRTU. | Fixation, stiff-to-soft transition, long-term integrity. |
| Measurement reference | Establishes the relative potential baseline. | Distal versus local stent reference may introduce different common signals. |
| IRTU | Implanted electronics and external communication interface. | Specific configuration, noise, acquisition bandwidth, system energy, and packaging. |
| External receiving and computing modules | Pass recorded data to control and decoding systems. | Communication reliability, latency, signal processing, and control state. |

The SWITCH main-text Devices section explicitly describes a 16-electrode recording head, platinum contacts, a transvascular lead, and a subcutaneous IRTU in the infraclavicular region. The COMMAND preprint Figure 1 further shows the relationship among the implanted unit, external telemetry receiving unit, and computing system (Mitchell et al., 2023, JAMA Neurol.; Chetty et al., 2025, medRxiv). The table above is a functional decomposition and does not imply that complete mechanical drawings or manufacturing specifications were obtained.

### Volume Conduction and Measurement Scale

Neural activity generates extracellular current sources and potential fields, and a conducting medium allows potentials to propagate in space outside the source. Potentials measured by an endovascular contact are affected by the spatial distribution of neural sources, distance, tissue conductivity, vessel wall, blood, contact geometry, and reference. A simplified quasistatic linear model can represent sensor mixing as:

$$
v_i(t)=\sum_{k=1}^K L_{ik}s_k(t)-v_{\mathrm{ref}}(t)+\eta_i(t).
$$

where $s_k$ is some linear representation of source activity, $L_{ik}$ is a spatial coupling coefficient matched to the unit definitions, and $v_i,v_{\mathrm{ref}},\eta_i$ are observed potential, reference potential, and other disturbances respectively. This expression is a simplified forward model illustrating multisource mixing and reference effects, not an individualized finite-element model of Stentrode; specific vascular and tissue conductivity parameters were not verified, so human recording distance or signal amplitude is not computed from it.

The spatial resolution of population potentials varies with source orientation, recording location, frequency, and spatial sampling. Stentrode proximity to motor cortex does not mean the electrode receives activity only from the corresponding cortical column. John et al. (2018, Sci. Rep.), in a three-interface comparison in sheep, found that spatial resolution depends on array position and frequency and cannot be derived from contact pitch alone.

### Electrode–Vessel Tissue Interface and Electrochemical Impedance

Endovascular contacts still form an electron–ion electrical interface between the conductive tissue environment and the metal surface. Electrode impedance is a frequency-dependent complex quantity:

$$
Z_e(f)=\frac{V(f)}{I(f)}=|Z_e(f)|e^{i\theta_e(f)}.
$$

where $Z_e$ is in Ω and $\theta_e$ is the impedance phase angle. The impedance phase angle expresses the phase relationship between voltage and current under specified test conditions, not neural oscillation phase.

After chronic implantation, tissue integration between stent and vessel wall may change interfacial capacitive and resistive components. Opie et al. (2016, J. Neural Eng.), using electrochemical impedance spectroscopy, imaging, and histology, found that some interface changes appear clearly in impedance phase while the 1 kHz impedance magnitude can remain relatively stable. This shows that impedance at a single frequency is insufficient to track all tissue changes.

Device performance is also constrained by electrode loading effects, input impedance, front-end noise, and other parasitic paths. Abnormally low impedance may arise from unintended conduction, and abnormally high impedance may be related to electrode or lead failure; both require interpretation together with the complete circuit, recorded signals, and imaging. Related electrode electrochemical mechanisms are maintained in the node "[[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Implantable and Endovascular Devices/Microelectrode Materials and Surface Coatings|Microelectrode Materials and Surface Coatings]]."

### Endovascular Support and Tissue Integration

The stent structure must maintain its intended geometry within the vessel and interact with the local vascular mechanical environment. Vessel wall tissue can progressively cover part of the stent structure. Opie et al. observed neointimal coverage and stent integration in a chronic sheep study; this histological result belongs to a specific animal model and study configuration and should not be converted directly into the same integration time or safety probability in humans.

Objects that need separate evaluation include:

- Whether stent-to-vessel-wall contact and position are stable;
- Whether the vessel lumen remains patent, without thrombus or stenosis;
- Whether exposed functional contacts and their insulation still meet electrical requirements;
- Whether tissue response has altered frequency bands, spatial coupling, and reference signals;
- Whether the mechanical and electrical connection from stent to implanted module is intact.

Vessel patency does not guarantee every channel is usable; stable electrode impedance does not guarantee the same neural source is always sampled equivalently. Stent tissue integration and future conditions for removal or replacement also require independent verification, and safe removal cannot be inferred from conventional stent experience (Oxley et al., 2016, Nat. Biotechnol.; Opie et al., 2016, J. Neural Eng.; Mitchell et al., 2023, JAMA Neurol.).

### Reference Schemes and Electrocardiographic Artifacts

Electrode output is the potential relative to a reference:

$$
v_i(t)=\phi_i(t)-\phi_{\mathrm{ref}}(t).
$$

Under ideal conditions with a shared reference, subtracting two channels cancels the common reference term, giving $v_i-v_j=\phi_i-\phi_j$. This does not guarantee that all common neural sources or artifacts are eliminated. Spatial processing such as common-average reference and Laplacian may simultaneously suppress genuine widespread activity.

Because the device has an endovascular recording head and a subcutaneous electronic unit at different locations, a distal reference may introduce a marked electrocardiographic component. Feldman et al. (2026, Adv. Sci.) compared different rereferencing schemes and reported that local or spatial rereferencing reduced ECG artifacts relative to a distal monopolar reference, but resting beta activity also decreased; their band-limited independent component analysis (BL-ICA) study indicates that artifact suppression and preservation of motor features should be evaluated together.

Therefore, low inter-channel correlation by itself does not prove better signal, and high-frequency motor features also require checking for ECG harmonics, power-line frequency, and movement-related interference. Electrode spatial sampling and post-processed spatial selectivity are different concepts.

### Channel Count, Spatial Sampling, and Signal Bandwidth

Under an ideal regular linear arrangement, $N$ contacts with equal center spacing $p$ have a first-to-last center span of $(N-1)p$. Actual Stentrode contacts are distributed along a three-dimensional stent structure, so the true coverage length cannot be derived directly from 16 contacts and 3 mm spacing. Contact center positions, circumferential layout, and imaging location must be verified.

Physical contact count, electronic channel count, contacts usable for reference, actually simultaneously recorded channels, passing-signal channels, and number of decodable commands are different counts. The "effective signal bandwidth" referred to in papers may also be estimated from whether spectral power exceeds a noise baseline, rather than the cutoff frequency of the acquisition electronics' analog filter. SWITCH defined effective bandwidth as the highest frequency band whose average power in resting recordings exceeded the noise floor (Mitchell et al., 2023, JAMA Neurol.).

## Key Technical Specifications and Performance

### SWITCH Human Study Configuration

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Recording head electrode count | 16 | Synchron Stentrode in SWITCH | Paper structural description | Mitchell et al., 2023, JAMA Neurol., Devices |
| Contact material | Platinum | SWITCH recording head | Paper material description | Ibid. |
| Contact surface area | 0.3 mm² | Single contact of SWITCH recording head | Paper structural description | Ibid. |
| Contact spacing | 3 mm | SWITCH recording head | Paper structural description; full three-dimensional array length not inferred | Ibid. |
| Impedance from recording electrode to IRTU reference electrode | 37 (11) kΩ, mean (SD) | SWITCH study report; measurement frequency not separately listed in this section | Paper measured description | Ibid. |
| Effective signal bandwidth | 233 (16) Hz, mean (SD); range 206–245 Hz | 4 participants included in analysis, resting signals, judged by noise floor | Human study result | Ibid., Feasibility End Points |
| Position change | 0.45 (0.28) mm, mean (SD) | Absolute difference in distal electrode-to-reference distance between 3- and 12-month imaging | Human imaging measurement, not device mechanical tolerance | Ibid., Safety End Points |

### Parameter Records of Different Study Configurations

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Animal chronic recording duration | up to 190 days | 2016 passive stent recording array, awake active sheep | Animal observation | Oxley et al., 2016, Nat. Biotechnol. |
| Impedance spectroscopy observation period | 91 days | Functional contacts in Opie et al. study | Animal electrical measurement | Opie et al., 2016, J. Neural Eng. |
| 100 Hz impedance phase angle | day 0 −67.8° ± 8.8°; day 91 −43.8° ± 0.8° | Same animal study; abstract did not specify the statistical definition of ± here | Animal measured value | Ibid. |
| Stent tissue coverage | more than 85% of stent struts covered by neointima within two weeks | This animal histological observation | Animal measured value | Ibid. |
| COMMAND recording configuration | 16-channel stent array | Five-case longitudinal report, superior sagittal sinus | Preprint device description | Chetty et al., 2025, medRxiv |
| Low/high gamma analysis bands | 30–70 Hz / 70–200 Hz | COMMAND two-ALS-case motor attempt paper | Research analysis settings, not hardware bandwidth | Kacker et al., 2025, J. Neural Eng. |

The animal observation times and electrochemical test periods of the two 2016 studies differ. SWITCH mean impedance also cannot be compared directly with the phase angles or impedances at different frequencies in the Opie study.

### Unverified or Non-Unified Specifications

Complete engineering data sheets for each human study version were not obtained; model-level composition of the stent alloy, expansion dimensions and tolerances, complete three-dimensional contact coordinates, lead per-channel impedance, the complete version correspondence table of acquisition sampling rate and input noise, power and communication protocols, and long-term sealing and fatigue testing are not fabricated. Values in existing studies are used only for the corresponding study configurations and do not represent current product ratings or clinical instructions for use in different regions.

## Interfaces and Conditions of Use

### Biological and Mechanical Interfaces

The recording head contacts the endovascular environment and must satisfy professional applicability conditions related to relative position to the target cortex and vascular anatomy. SWITCH evaluated participants' motor cortex activity and suitable venous anatomy; the study inclusion process itself limits generalization of results to other populations (Mitchell et al., 2023, JAMA Neurol.).

Endovascular implantation involves professional neurointerventional and medical risk management. This node does not provide access routes, implantation procedures, antithrombotic regimens, postoperative self-management, or device removal procedures. Specific clinical conditions must be determined by the corresponding professional team and research protocol.

### Electrical and Data Interfaces

- Electrode–lead–IRTU is the internal electrical connection path; selection of contact channels and reference affects the measured signal.
- The internal-external wireless interface and external data system are responsible for sending signals to the computer; the wireless reception process must not be treated as the electrode's own neural decoding capability.
- Data acquisition should specify reference, recording bandwidth, effective sampling rate, failed-channel handling, and artifact conditions. Offline digital rereferencing and actual hardware reference should be labeled separately.
- A task-control system needs individualized decoding and appropriate interaction mechanisms. If an eye tracker is used for pointer movement and BCI for clicking, describe them according to the actual system division of labor.

Basis: (Mitchell et al., 2023, JAMA Neurol.; Chetty et al., 2025, medRxiv; Feldman et al., 2026, Adv. Sci.).

## Relationship to Brain–Computer Interfaces

| BCI stage | Stentrode's role | Should not be directly equated with |
| --- | --- | --- |
| Neural signal acquisition | Provides endovascular population potential recordings adjacent to motor cortex. | Single-neuron spike sampling or complete cortical coverage. |
| State features | Can obtain task-related frequency-band amplitude changes. | Automatically determining movement intention or neural mechanisms. |
| Intention decoding | Provides data to an individualized classifier. | Number of electrode channels equals degrees of control freedom. |
| Digital interaction | Supports selection, clicking, and digital device control in a complete system. | Independent unassisted multi-degree-of-freedom continuous motor control. |
| Long-term use | Requires continuously stable signals and a reliable electronic link. | Vessel patency or impedance stability means lifelong reliability. |

The SWITCH and COMMAND results support acquiring population signals related to motor attempts in specific patients; existing recording evidence does not automatically prove the same device can be used for stimulation, nor does it support deriving therapeutic effectiveness directly from recording performance. Endovascular stimulation, as an independent use, would require dedicated evidence of charge injection, tissue electric fields, neural recruitment, and clinical safety.

## Performance Validation and Research Evidence

### 2016: Animal Chronic Recording Feasibility

Oxley et al. (2016, Nat. Biotechnol.) obtained neural recordings with a passive endovascular stent array in sheep, with observation up to 190 days. The study abstract reported that venous lumen patency was maintained during observation and noted that the spectral content and bandwidth of vECoG were comparable to epidural surface arrays. The abstract is verified here; it is not inferred that every animal completed 190 days or that all electrodes remained effective long-term.

Opie et al. (2016, J. Neural Eng.) separately evaluated endovascular electrodes with electrochemical impedance spectroscopy. The 1 kHz impedance of usable electrodes remained relatively stable over the 91-day measurement period; the 100 Hz phase angle changed and, according to the abstract, stabilized after about 8 days. The model linked the change to increased interfacial capacitance, and histology also observed neointimal integration. Model interpretation and histological observation are different evidence; neither alone determines a unique causal mechanism.

### 2018: Comparison of Three Intracranial Recording Locations

John et al. (2018, Sci. Rep.) synchronously compared endovascular, subdural, and epidural signals four weeks after implantation in sheep. The study reported no significant differences in bandwidth or signal-to-noise ratio under the measured conditions, while spatial resolution depended on electrode location and frequency. Classification results were comparable, and signal-to-noise ratio was related to classification accuracy.

"Not significant" is not proof of equivalence with a prespecified equivalence margin; the experiment also cannot be directly extrapolated to all human electrodes and tasks. The vertical-axis label of original Figure 4a was formally corrected on November 27, 2018; pre-correction numerical labels should not be cited further (John et al., 2018, Sci. Rep., Correction).

### 2021: Early Human Digital Device Control

Oxley et al. (2021, J. Neurointerv. Surg.) reported the endovascular BCI experience of 2 participants with severe upper-limb paralysis. In the study, execution of digital tasks depended on the complete neural interface and interaction system and should not be understood as electrodes typing independently. This report belongs to the same early clinical research development lineage and cannot be simply added to the 4 cases of the later SWITCH study to claim 6 independent participants.

### 2023: SWITCH 12-Month Prospective Study

Mitchell et al. (2023, JAMA Neurol.) reported a single-center first-in-human study (NCT03834857): 5 enrolled, 4 included in final analysis, all 4 completing 12-month follow-up. The primary safety endpoint was device-related serious adverse events causing death or permanently increased disability; secondary endpoints included target vessel occlusion and device migration. No serious adverse events, target vessel occlusion, or clinically meaningful device migration occurred, but 8 mild device adverse effects were reported involving 4 participants (Table 2).

| Safety observation | Result | Boundary |
| --- | --- | --- |
| Primary endpoint events | 0 | 4 people, 12-month observation; cannot prove risk is zero. |
| Target vessel occlusion | 0 | Imaging evaluation at 3 and 12 months. |
| Device migration | 0 | Clinically meaningful change under the study definition. |
| Mild device adverse effects | 8 events | Including incisional bruising, hematoma, anemia, and postoperative fatigue; not no adverse events at all. |

In the same study, multiple classes of motor attempts could be decoded offline. The paper reported mean accuracy (SD) by class count: two classes 85.2% (7.9%), three classes 68.3% (12.5%), five or more classes 41.1% (8.0%), evaluated with balanced accuracy and corresponding chance-level comparison; different class counts are not the same directly comparable task. Participants also performed digital device control in the actual system, with early configurations combining an eye-tracking pointer and BCI clicking (Mitchell et al., 2023, JAMA Neurol., Figure 3). Figure 3D left panel has a further formal correction; the corrected page should be used (JAMA Neurol., 2023, Error in Figure 3).

The study is small, uses selective inclusion, and has no randomized control; it cannot provide a precise population-level estimate of serious event rates or a comparative safety conclusion versus penetrating electrodes.

### 2025: COMMAND Movement-Related High-Frequency Signals

Kacker et al. (2025, J. Neural Eng.) analyzed movement-attempt vECoG in two ALS participants in the COMMAND early feasibility study (NCT05035823), using 30–70 Hz and 70–200 Hz bands respectively. The observation intervals were months 4–6 and months 8–10 post-implantation. The study reported that amplitude differences between rest and movement attempts persisted within each three-month interval and that subject-specific classifiers achieved more than 90% movement-event detection accuracy.

This result belongs to specific data and tasks of two individuals and is not a guarantee for all trial participants, cross-patient models, or arbitrary online use; separability of different limb attempts also does not equal proven multi-degree-of-freedom real-time control.

### 2025: COMMAND Longitudinal Signal Report (Preprint)

Chetty et al. (2025, medRxiv, v1) reported signal characteristics about one year after implantation in 5 participants. The report abstract stated that most channels showed no significant temporal change in resting band power or impedance, and 30–200 Hz movement-related modulation remained visible over long-term observation. The paper also presents examples of different references and power-line and ECG artifacts.

The version obtained in this search is an unpublished peer-review preprint dated September 25, 2025. It cannot be written as formal clinical final results; its participants may overlap with the COMMAND two-case study above, and independent sample totals cannot be increased from it. The original report disclosed that several authors had employment, equity, or patent relationships with Synchron, and further independent studies remain valuable.

### 2026: ECG Artifacts and Preservation of Motor Features

Feldman et al. (2026, Adv. Sci.) studied the effects of different referencing schemes and BL-ICA on ECG artifacts and beta activity in Stentrode recordings. The authors reported that common local/spatial rereferencing reduced ECG interference while also reducing resting beta activity, and that BL-ICA separated ECG components to preserve movement-related beta features.

This result indicates that "signal quality" of an endovascular neural interface should not be judged only by artifact reduction but must also consider preservation of target physiological signals. The paper was formally published in 2026 (online September 4, issue in October); the abstract is verified here, and unverified participant counts and algorithm performance metrics are not added.

## Safety, Reliability, and Limitations of Use

| Dimension | Risks or evidence gaps to distinguish |
| --- | --- |
| Vascular risk | Thrombus, stenosis, occlusion, hemorrhage, and vascular structural changes; zero occlusion in 4 cases cannot infer safety for all individuals. |
| Implantation and perioperative period | Professional intervention-related risks and mild adverse events; no open brain tissue electrode placement does not mean no surgical risk. |
| Stent integration | Animal tissue integration data do not equal the same long-term human response; removal and revision risks require dedicated evidence. |
| Mechanical reliability | Stent migration, lead fatigue, and interface failure; stable imaging position cannot guarantee all conductors are electrically stable. |
| Electrical reliability | Wet-state insulation, channel continuity, reference changes, and electrochemical impedance; single-frequency impedance cannot replace full-chain testing. |
| Signal reliability | ECG, power-line frequency, movement, and common reference; artifact reduction and effective feature preservation must be evaluated separately. |
| System and clinical translation | Wireless telemetry, power supply, software, care, and long-term usability; device recording capability cannot replace complete system clinical validation. |
| MRI, stimulation, and other compatibility | Accurate model and applicable documentation for the complete implanted system must be obtained; specific conditions are not verified here, so no general commitment is given. |

Source: (Oxley et al., 2016, Nat. Biotechnol.; Opie et al., 2016, J. Neural Eng.; Mitchell et al., 2023, JAMA Neurol.; Feldman et al., 2026, Adv. Sci.).

As of this material verification (2026-12-08), human evidence used in this article comes mainly from papers related to the SWITCH and COMMAND studies. Trial registration numbers are used to trace study identity and do not mean a regulator has approved routine commercial sale or a therapeutic indication. Complete current regulatory approval documents, product instructions for use, and long-term engineering safety reports were not obtained; therefore current market status in specific regions is not judged, nor is a unified clinical duration of use, MRI compatibility, antithrombotic regimen, or stimulation rating given.

## Related Nodes

- Implantable leads and connectors: long-term interconnection between the recording head and electronic module.
- Microelectrode materials and surface coatings: impedance spectroscopy and electrode–tissue coupling.
- ECoG grids and strip electrodes: brain-surface recording interfaces.
- Time- and frequency-domain characterization, autocorrelation and cross-correlation, coherence, phase and amplitude: fundamental concepts of signal quality and task features.

The above are related topics provided or built in this batch; file paths and vault-wide bidirectional links after formal import still need verification.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Oxley et al., 2016, Nat. Biotechnol. | Oxley TJ et al. (2016). Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity | 34(3):320–327 | https://doi.org/10.1038/nbt.3428 | Animal original study (abstract verified) | Sheep chronic recording up to 190 days, vessel patency, and spectral comparison; not human long-term safety evidence. |
| Opie et al., 2016, J. Neural Eng. | Opie NL et al. (2016). Chronic impedance spectroscopy of an endovascular stent-electrode array | 13(4):046020 | https://doi.org/10.1088/1741-2560/13/4/046020 | Animal original study (abstract verified) | 91-day impedance spectroscopy, 100 Hz phase angle, and tissue integration; interface not judged by impedance magnitude alone. |
| John et al., 2018, Sci. Rep. | John SE et al. (2018). Signal quality of simultaneously recorded endovascular, subdural and epidural signals are comparable | 8:8427 | https://doi.org/10.1038/s41598-018-26457-7 | Animal controlled study (abstract and publication page verified) | Synchronous comparison of three interfaces at 4 weeks in sheep; not significant does not mean equivalence proven. |
| John et al., 2018, Sci. Rep., Correction | John SE et al. (2018). Author Correction: Signal quality of simultaneously recorded endovascular, subdural and epidural signals are comparable | 8:17469; 2018-11-27 | https://doi.org/10.1038/s41598-018-36257-8 | Formal correction | Corrects original Figure 4a vertical-axis labels; use the corrected figure. |
| Mitchell et al., 2023, JAMA Neurol. | Mitchell P et al. (2023). Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) Study | 80(3):270–278; NCT03834857 | https://doi.org/10.1001/jamaneurol.2022.4847 | Human single-center prospective study (publication body verified) | Devices, Safety End Points, Feasibility End Points, Table 2, and Figure 3; 4 cases at 12 months, not randomized controlled or universal safety proof. |
| JAMA Neurol., 2023, Error in Figure 3 | JAMA Neurology (2023). Error in Figure 3 | 80(5):533; 2023-03-27 | https://doi.org/10.1001/jamaneurol.2023.0594 | Formal correction | Corrects SWITCH Figure 3D left panel vertical axis to 0–30. |
| Oxley et al., 2021, J. Neurointerv. Surg. | Oxley TJ et al. (2021). Motor neuroprosthesis implanted with neurointerventional surgery improves capacity for activities of daily living tasks in severe paralysis: first in-human experience | J. Neurointerv. Surg.; online 2020, issue 2021 | https://doi.org/10.1136/neurintsurg-2020-016862 | Early human study (abstract and publication-page results verified) | 2 cases of digital device control; cannot be added to SWITCH sample as an independent trial. |
| Kacker et al., 2025, J. Neural Eng. | Kacker K et al. (2025). Motor activity in gamma and high gamma bands recorded with a Stentrode from the human motor cortex in two people with ALS | 22:026036; 2025-03-31 | https://doi.org/10.1088/1741-2552/adbd78 | Human original study (abstract and body excerpts verified) | COMMAND two cases, movement attempts, low/high gamma, three-month observation, and classification; not universal online performance. |
| Chetty et al., 2025, medRxiv | Chetty N et al. (2025). Signal properties and stability of a chronically implanted endovascular brain computer interface | medRxiv, v1; 2025-09-25 | https://doi.org/10.1101/2025.09.19.25335897 | Preprint (abstract, figure captions, and conflict disclosure verified) | COMMAND five-case longitudinal signals; non-peer-reviewed version, not equivalent to clinical final conclusions. |
| Feldman et al., 2026, Adv. Sci. | Feldman AK et al. (2026). Preserving Motor Features by Alternative Re-Referencing to Remove Heart Artifact on the Stentrode | 13(56):e76647; online 2026-09-04 | https://doi.org/10.1002/advs.76647 | Human signal method study (abstract verified) | ECG artifact, rereferencing, and beta feature preservation; does not prove artifacts can be eliminated under all conditions. |
