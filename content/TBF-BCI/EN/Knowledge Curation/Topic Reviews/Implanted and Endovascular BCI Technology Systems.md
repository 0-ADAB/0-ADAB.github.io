---
publish: true
type: topic_review
title: "Implanted and Endovascular BCI Technology Systems"
description: "Organizes implanted and endovascular BCI technology systems around interface anatomical location, recorded objects, implanted devices, signal chain and packaging, system implementation, and long-term use evidence."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Implanted and Endovascular BCI Technology Systems

> **Topic introduction:** Starting from where a neural interface is actually located, this topic provides a reading framework linking recorded objects, electrode structures, material interfaces, implanted signal chains, data transmission, decoding interaction, and long-term use. The focus is on understanding the distinctions among interface location, devices, and complete systems, and on the conditions under which results from different studies should be interpreted.
>
> **Evidence boundary:** This is a deepened structural review draft. Candidate knowledge is organized according to the master blueprint; reviewed Foundation main text and original scientific evidence have not yet been obtained. The technical routes, device mappings, and review questions in this note constitute an editorial framework pending verification and do not represent validated conclusions on performance, safety, or clinical applicability.

## Topic Scope and Reading Objectives

This topic focuses on implanted and endovascular brain–computer interfaces (BCIs), organized separately along intracortical, cortical-surface, deep, and endovascular recording paths. The reading objective is to identify the interface location, recorded object, device form, signal chain, system task, and evidence conditions of each implementation, and to distinguish an electrode component, a complete research system, and a clinical application.

R-02 covers the fundamentals of neural electrical activity and recording scales, R-06 covers physical measurement and materials fundamentals, R-09 covers acquisition hardware systems, and R-10 to R-15 cover processing, decoding, execution, feedback, evaluation, and real-time integration. This note selects content directly related to implantation paths to connect them, without maintaining independent device definitions or algorithm details.

This topic provides no implantation surgical procedure, specific medical device operation, stimulation parameters, or individual indication advice. Current regulatory status is not inferred from candidate product names.

## Foundational Knowledge Needed for Understanding

Core candidate dependencies are F/G01 Recording Scales of Neural Electrical Activity, F/M01 Brain Signal Acquisition and Localization, F/H02 Implanted and Endovascular Devices, F/H04 Signal Chain and Implant Packaging, and F/Y01 Representative Intrusive and Endovascular Systems.

Understanding this topic also requires verifying as needed the invasiveness classification in F/C01, cellular and population electrical activity in F/C02, functional organization in F/C03, and electrode-interface and biomaterial concepts in F/C05.

Formal main text should separately define anatomical location, device structure, measured signal, analysis representation, acquisition system, and clinical task, without collapsing them into a single technical classification. Actual associations between each device and recorded object must be supported by original sources.

## Topic Organization Framework

An explanatory order is adopted: "interface location → recorded signals → device structure and materials → acquisition and packaging → data processing and interaction → long-term reliability → representative systems and evaluation."

This order is an editorial reading arrangement. Interface location, material flexibility, channel count, implantation extent, transmission method, and system task are different descriptive dimensions and do not form a single ranking of technical superiority.

## Core Professional Content

### 1. Description of Interface Location and Invasion Path

C-002 "Classification of BCI Invasiveness" and actual anatomical location are planned as the starting point for reading entries on different recording paths.

| Candidate recording path | Corresponding method node | Description to be verified |
| --- | --- | --- |
| Intracortical recording | M-003 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Intracortical Extracellular Electrical Recording\|Intracortical Extracellular Electrical Recording]] | Tissue in which electrodes reside, recording sites, channels, and tissue-contact conditions |
| Cortical-surface recording | M-002 ECoG Recording | Actual positional relation of interface to cortex and meninges, and coverage area |
| Deep recording | M-004 SEEG | Recording location, research objective, purpose of implantation, and actual signals |
| Endovascular recording | M-005 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Endovascular Neural Electrical Recording\|Endovascular Neural Electrical Recording]] | Endovascular device position, relation to target brain region, and recording conditions |

Naming and anatomical classification of specific paths should follow Foundation nodes and actual system materials. Do not classify endovascular routes directly as non-invasive, nor judge surgical risk, recording quality, or long-term safety from a broad invasiveness label. Conditional comparison of different invasion paths is handled by D-01.

### 2. Recorded Objects and Spatial Scales

Reading an implanted interface cannot stop at electrode location; the actual data recorded must also be identified. G-001 to G-004, G-006, and G-007 are planned to organize the main observation objects, with EEG, SCP, and similar items as necessary recording-scale background.

| Candidate signal | Content to be verified |
| --- | --- |
| G-001 [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Recording Scales of Neural Electrical Activity/Single-Unit Activity (SUA)\|Single-Unit Activity (SUA)]] | Basis for unit identification, recording configuration, sorting, and quality criteria |
| G-002 [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Recording Scales of Neural Electrical Activity/Multi-Unit Activity (MUA)\|Multi-Unit Activity (MUA)]] | Activity definition, channels, and statistical basis |
| G-003 [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Local Field Potential\|Local Field Potential]] (LFP) | Recording conditions, frequency and reference configuration, and source interpretation |
| G-004 Electrocorticography (ECoG) | Actual electrode location, signal, and representation definition |
| G-006 Deep EEG and SEEG signals | Recording location, target activity, and study conditions |
| G-007 Endovascularly recorded neural electrical signals | Sensing location, reference, and actual signal evaluation |

Formal main text should clarify distinctions among raw recordings, spike events, firing rates, and band power. Specific mechanisms and scale relations among signals must be supported by R-02 and original sources; detailed comparison is handled by D-05.

For spatial and temporal resolution, C-123's definition and estimation methods in specific studies are planned for verification; electrode count, channel count, geometric dimensions, or sampling rate must not directly substitute for usable neural information content.

### 3. Intracortical Devices and Recording Systems

H-010 to H-014 are planned to organize five candidate device classes, describing actual structure, recording sites, materials, connections, and study conditions separately.

| Candidate device | Content the formal text plans to verify |
| --- | --- |
| H-010 Utah microelectrode array | Actual array version, site structure, connections, and research use |
| H-011 Michigan silicon probe | Probe form, recording sites, and system configuration |
| H-012 Neuropixels neural probe | Specific version, acquisition architecture, study population, and use |
| H-013 Flexible polymer intracortical electrode | Materials and structure, actual implantation configuration, recording, and follow-up evidence |
| H-014 Microwire electrode array | Wire and site structure, connections, and recording conditions |

The formal article needs to specify whether a device was used for basic neuroscience research, animal experiments, human studies, or a specific functional interaction task. A device's recording capability does not automatically prove that it completed task validation in a human BCI.

M-049 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Spike Detection and Spike Sorting|Spike Detection and Spike Sorting]], M-050 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Threshold-Crossing Counting|Threshold-Crossing Counting]], and M-066 Neural Firing Rate and Time Binning are planned to be combined to determine what representation an actual study selected. Specific methods and parameters are left to R-10; this note does not establish a unified processing protocol.

### 4. Cortical-Surface and Deep Devices

H-015 Cortical EEG Grid and Strip Electrodes, H-016 High-Density Micro-ECoG Arrays (μECoG), and H-017 Deep EEG and Stimulation Electrodes are planned as the core.

For the cortical-surface part, planned verification covers electrode coverage area, contact sites, geometric layout, signals, and task conditions, distinguishing a high-density recording device from a complete acquisition system. Actual anatomical locations in the study should be retained rather than judging invasiveness from a product name alone.

For deep interfaces, actual responsibilities of recording and stimulation, clinical monitoring or research purpose, study population, and tasks are planned for verification. If a device is used for both stimulation and recording, explain read-out and write-in functions and corresponding evidence separately; clinical deep stimulation or monitoring alone must not be treated as a validated BCI implementation.

This section connects with the technical boundaries of R-19 and the sensory-feedback topic of R-27. Specific electrode configurations and recording conditions must be obtained from reviewed materials; no implantation procedure is provided.

### 5. Endovascular Interfaces and Stent-Based Devices

H-018 Endovascular Stent Electrode (Stentrode Device), M-005, and G-007 are planned as the core, combined with Y-003 [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/Synchron Stentrode BCI System|Synchron Stentrode BCI System]] for reading.

Formal main text needs to specify the device's positional relation to blood vessels and the target brain region, actual observed quantities, connections and data links, and the tasks and evaluation methods used by the study. For engineering and clinical issues specific to endovascular implantation, verify the observed objects, follow-up conditions, related events, and researchers' interpretations from real studies.

Three levels are planned to be organized separately: the stent electrode as a device object, neural signal recording and data transmission as a technical process, and the interactive tasks actually completed by the user. Validation at one level must not be generalized directly as success at another.

For vascular-related risks, long-term stability, and corresponding clinical management, only evidence-reading entries are retained; no medical measures, risk quantification, or individual judgment are provided here.

### 6. Electrode Materials, Tissue Interface, and Long-Term Changes

H-019 [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Implantable and Endovascular Devices/Microelectrode Materials and Surface Coatings|Microelectrode Materials and Surface Coatings]], H-020 Implanted Leads and Connectors, and H-021 [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Implantable and Endovascular Devices/Stretchable and Soft-Tissue-Matched Neural Electrodes|Stretchable and Soft-Tissue-Matched Neural Electrodes]] (extended) are planned for full inclusion, supplemented by verification of interface and material knowledge such as C-046, C-047, C-055, and C-056.

| Reading level | Conditions to be verified |
| --- | --- |
| Materials and structure | Specific materials, coatings, geometry, and measurement methods |
| Electrode interface | Recording configuration, impedance conditions, signal evaluation, and time points |
| Biological tissue response | Study population, implantation location, observation duration, and evaluation basis |
| Connection and mechanical reliability | Leads, connections, system status, testing, and failure records |
| Long-term signal performance | Signal definition, usable recordings, tasks, and follow-up conditions |

Material properties, tissue response, device reliability, and decoding performance are evidence objects requiring separate verification. Long-term recording superiority must not be inferred from flexibility, coatings, or small size alone, nor may causal attribution of a specific failure mechanism be given without sources.

Long-term implanted signal degradation and interface failure are further synthesized in P-03. This section establishes necessary background for understanding actual devices and systems.

### 7. Implanted Acquisition Signal Chain

Building on R-09, the fifteen candidate components of F/H04 are planned to organize the signal chain and actual boundaries of an implanted system.

| Component responsibility | Candidate knowledge objects |
| --- | --- |
| Analog signal conditioning | H-028 Low-Noise Amplifier; H-029 Instrumentation Amplifier; H-030 AFE |
| Digital acquisition and channel organization | H-031 ADC; H-032 Multichannel Acquisition and Multiplexing; H-033 Neural Recording ASIC |
| Embedded processing | H-034 FPGA and Embedded Processors |
| Data transmission and timing | H-035 Wireless Telemetry; H-040 [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Signal Chain and Implant Packaging/Event Triggering and Synchronization Hardware\|Event Triggering and Synchronization Hardware]] |
| Power and packaging | H-036 Power Supply and Charging; H-037 Hermetic Packaging; H-038 Thermal Management |
| Connection and isolation | H-039 Percutaneous and Fully Implanted Connections; H-052 Isolation; H-053 Cables and Shielding |

The above are reading groupings of candidate components and do not imply that every system contains each as a separate module, nor do they represent the actual connection order.

Formal main text needs to verify actual hardware version, recording channels, digital sampling, in-device processing, data output, and external computing responsibilities; explain what test conditions the component metrics and overall system results reported by the study respectively belong to.

### 8. Wired, Wireless, and Fully Implanted Architectures

H-035 to H-039 are planned as the core for organizing system connections, data transmission, power, packaging, and thermal management. The anatomical location of the recording interface must be distinguished from the connection mode of the overall system.

| Review object | Actual information to be verified |
| --- | --- |
| Implantation extent | Which components are inside the body and which are outside |
| Data link | Transmission method, data scope, timing, and anomaly records |
| Power supply | Actual energy source, charging arrangements, and operating conditions |
| Packaging and connection | Device structure, environment, reliability testing, and follow-up |
| Maintenance and use | External components, preparation conditions, technical support, and failure handling |

Fully implanted, wireless, and suitable for independent daily use are separate claims requiring independent evidence. Operating duration, data quality, or safety must not be inferred from the term "wireless transmission."

Architecture comparison is handled by D-17 and end-to-end real-time integration by R-15. This note specifies no circuits, power consumption, or implanted-device safety limits.

### 9. From Implanted Recording to Functional Interaction

Knowledge from S1 to S7 is planned to be reorganized along an actual implanted system rather than duplicating the systematic layered reviews.

| System stage | Implementation information to be verified |
| --- | --- |
| S1 Signal | Neural representation object, recording location, task |
| S2 Acquisition | Electrodes, signal chain, transmission, and synchronization |
| S3 Processing | Spikes, field potentials, or other actual representations and quality records |
| S4 Decoding | Target variable, model, calibration, and evaluation conditions |
| S5 Execution | Cursor, robotic arm, text, speech, or other actual task |
| S6 Feedback | Information obtained by the user, device state, and adaptation process |
| S7 Evaluation | Algorithms, tasks, user, function, and clinical outcomes |

Formal instances should explain each stage along the real data flow of the same study as far as possible. Research background on movement, handwriting, speech, and sensory feedback is left to R-23, R-24, R-25, and R-27 respectively; do not splice different experiments into a nonexistent complete system.

### 10. Long-Term Reliability and Real-World Use Evidence

Longitudinal reading is planned around recording continuity, device operation, model calibration, failures, actual function, and user burden.

Formal main text must distinguish observed signal changes from their possible causes, record the definition of usable channels, evaluation time points, device configuration, processing and model versions, and whether an independent failure analysis exists. A performance drop in one session, recalibration, or an amplitude change alone does not prove that a particular device has failed.

M-132 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Implantable Device Packaging and Hermeticity Testing|Implantable Device Packaging and Hermeticity Testing]], M-135 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Biocompatibility Evaluation Methods|Biocompatibility Evaluation Methods]], and M-136 Long-Term Implantation [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] Testing in F/M11, plus M-153 and M-154 in F/M12, are planned as supplements.

Clinical risk–benefit, device handling after trial withdrawal, and ongoing services are organized by R-14, R-35, and the corresponding questions of F/Q06. This note draws no conclusions on long-term safety or applicable clinical populations for any specific system.

### 11. Verification Entries for Representative Research Systems and Device Platforms

All seven candidate objects in F/Y01 are included in instance planning. The table below states only the intended reading role and does not claim that system technical materials have been verified.

| Candidate system or study | Instance content to be verified |
| --- | --- |
| Y-001 BrainGate BCI research system | Actual study version, recording and interaction chain, study population, and tasks |
| Y-002 Neuralink N1 BCI system | Specific version, interface device, data link, and publicly available verification materials |
| Y-003 Synchron Stentrode BCI system | Endovascular interface, actual data link, and clinical study conditions |
| Y-004 Hochberg et al. 2012 brain-controlled robotic arm implementation | Objects, control tasks, assistive conditions, and results in the original study |
| Y-005 Blackrock Neurotech MoveAgain system (extended) | System identity, version, verification, and regulatory materials |
| Y-006 Precision Neuroscience Layer 7 interface system (extended) | Device location, structure, version, research use, and evidence |
| Y-007 Utrecht fully implanted BCI | Actual implantation configuration, usage tasks, and follow-up conditions |

The formal article should distinguish a named device, a research program, a specific implementation in one paper, and a commercialized system. Each case must obtain original materials and keep the objects, conditions, and results of the same study aligned. Since these evidences have not been obtained, no completed representative-studies section is added.

### 12. Evaluation of Technical Routes and Evidence Boundaries

Conditions needed for comparison are planned to be organized by interface location, recorded object, usable data, hardware architecture, task capability, operational reliability, user burden, and clinical evidence, rather than comparing manufacturers directly.

For performance, retain the study task, sample, calculation basis, and time range; for safety, retain the specific device and study population, observation scope, and corresponding evaluation; for regulatory status, verify the actual region, date, product, and approved scope.

Specific comparisons are handled by D-01, D-04, D-05, and D-17. Unverified data do not enter comparison tables, and no overall ranking or so-called best implantation route is established.

## Current Understanding and Applicability Boundaries

This draft has established a reading framework covering four candidate recording paths, twelve implanted and endovascular devices, fifteen signal-chain and packaging components, and seven representative systems, organizing devices, signals, tasks, and long-term evaluation separately.

Reviewed Foundation main text and original studies are currently lacking, so specific anatomical configurations, recording capabilities, quantitative performance, long-term reliability, clinical effects, or regulatory status of each system cannot be confirmed. Formal curation must retain study versions, tasks, observation conditions, and evidence limitations; device structure cannot replace system evidence, nor can animal recording studies be extrapolated directly to human functional interaction.

## Foundation Nodes and Further Reading

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/G01 Recording Scales of Neural Electrical Activity | G-001 to G-008 knowledge related to implantation and recording scales |
| F/M01 Brain Signal Acquisition and Localization | M-002 to M-005, M-012, M-013, etc. |
| F/H02 Implanted and Endovascular Devices | H-010 to H-021: twelve devices |
| F/H04 Signal Chain and Implant Packaging | H-028 to H-040, H-052, H-053: fifteen components |
| F/Y01 Representative Intrusive and Endovascular Systems | Y-001 to Y-007: seven candidate systems or studies |
| F/C01, F/C05 (supplementary candidates) | Invasiveness classification, interface, materials, and measurement scales |
| F/M04, F/M05, F/M11, F/M12 (supplementary candidates) | Implanted recording processing, long-term reliability, and clinical evaluation |

The above are not verified formal knowledge dependencies. Further reading directions: R-02, R-06, R-09, R-14, R-15, R-19, R-23, R-24, R-25, R-27, R-35; D-01, D-04, D-05, D-17; P-03. Candidate navigation entries N/T01, N/T02, and N/T08.

## References

Editorial basis: R-17 and related candidate nodes of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above documents serve only to determine scope and conventions. Actual Foundation main text, review records, and original studies have not been obtained, so no scientific citations or reference table are generated for now.
