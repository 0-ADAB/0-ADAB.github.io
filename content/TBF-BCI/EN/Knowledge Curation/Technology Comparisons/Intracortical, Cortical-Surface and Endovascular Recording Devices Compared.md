---
publish: true
type: technical_comparison
title: "Intracortical, Cortical-Surface and Endovascular Recording Devices Compared"
description: "Organizes a technical comparison of neural recording devices around their actual anatomical locations, structures and materials, signal acquisition, packaging, and long-term reliability; currently a structural review draft awaiting supporting foundation knowledge and evidence."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Intracortical, Cortical-Surface and Endovascular Recording Devices Compared

> **Comparison objective:** On the basis of a clear specification of the actual recording location, device structure, and usage conditions, to understand the technical differences among intracortical, cortical-surface, and endovascular recording devices, and the scope within which evidence on long-term use applies.
>
> [!warning] Draft status
> This draft is organized according to D-04 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Foundation node text, human review records, and original scientific evidence have not yet been obtained, so specific device parameters, signal performance, long-term reliability, or safety conclusions are not provided for now.

## Comparison Scope and Objects

This topic focuses on devices used for neural signal recording in implantable brain–computer interfaces (Brain–Computer Interface, BCI), organizing the comparison by three candidate recording locations: intracortical, cortical surface, and endovascular.

The objects of comparison are specific recording devices and their actual usage configurations, rather than substituting the category name of an invasive approach directly for a device definition. For different anatomical layers of the cortical surface, different vascular locations, and different intracortical recording depths, the actual devices and original sources should be verified before separate explanation.

This note takes the recording device as the primary technical level and focuses on the electrode–tissue interface, materials, structure, packaging, connection modes, and long-term reliability. Communication, power supply, and software architecture of the complete system are included only when explaining the dependency conditions of the device.

The boundaries with other curation notes are as follows:

- D-01 mainly organizes the interface locations and complete-system costs of different invasive pathways.
- D-05 mainly organizes different neural electrical activity observables and recording scales.
- This note mainly organizes the engineering properties, usage conditions, and reliability evidence of specific recording devices.

## Comparison Conditions and Evaluation Criteria

| Comparison dimension | Conditions that the formal text needs to specify |
| --- | --- |
| Actual recording location | Anatomical site, tissue layer, recording location, and localization method |
| Device structure | Electrode form, recording sites, dimensions, arrangement, substrate, and fixation method |
| Materials and tissue interface | Contact materials, surface treatment, interface measurement conditions, and corresponding tissue evidence |
| Signal recording | Definition of the recorded signal, channel configuration, reference setup, and acquisition protocol |
| Packaging and connections | Packaging extent, lead or connection mode, related system configuration, and validation conditions |
| Implantation and maintenance | Procedural route, operating cycle, maintenance conditions, and necessary interventions |
| Long-term reliability | Observation duration, definition of an effective channel, failure classification, and endpoint of failure |
| Safety | Study subjects, risk types, definition of adverse events, and follow-up scope |

The above are editorial comparison dimensions; they do not imply that a unified evaluation framework already exists for each type of device or that study results are directly comparable.

Formal comparisons need to distinguish the number of recording sites from the number of usable recording channels, nominal device specifications from actual measurement results, and local device reliability from complete-system reliability. All specific parameters should retain the actual model, version, and measurement conditions.

## Core Technical Comparison

The table below is intended to examine the comparison structure proposed for this note. Because verifiable scientific materials have not been obtained, content awaiting verification is not described as actual technical differences.

| Comparison dimension | Intracortical recording devices | Cortical-surface recording devices | Endovascular recording devices | Comparison conditions and limitations |
| --- | --- | --- | --- | --- |
| Actual anatomical location | Specific recording site and depth to be verified | Actual tissue layer to be verified | Vascular site and device position to be verified | Use the definitions of the original study |
| Electrode structure and materials | Source not yet obtained | Source not yet obtained | Source not yet obtained | Correspond to the specific device version |
| Recording sites and channels | Source not yet obtained | Source not yet obtained | Source not yet obtained | Distinguish nominal from actually usable counts |
| Signals and acquisition conditions | Source not yet obtained | Source not yet obtained | Source not yet obtained | Specify the recording object and configuration |
| Packaging and connections | Source not yet obtained | Source not yet obtained | Source not yet obtained | Distinguish the device from the complete system |
| Long-term reliability | Source not yet obtained | Source not yet obtained | Source not yet obtained | Harmonize or state the observation period and endpoint |
| Safety and maintenance | Source not yet obtained | Source not yet obtained | Source not yet obtained | Correspond to the actual population and follow-up conditions |

### Anatomical Location and Device Structure

The formal version should first explain the actual recording location, fixation method, materials, and recording-site configuration of each specific device, and then organize the engineering evidence related to structure.

Intracortical, cortical surface, and endovascular are candidate recording-location categories adopted in this note; they should not replace the explanation of specific device structures and implantation configurations. The Utah microelectrode array and other named devices are included only after the actual foundation nodes and sources have been confirmed.

### Electrode Interface, Recording Conditions, and Signal Quality

This section proposes to organize electrode-interface measurements, tissue contact conditions, and actual neural recording studies. For candidate metrics such as impedance, signal amplitude, noise, and channel usability, the measurement method, units, recording protocol, and actual device should be stated.

Only when corresponding evidence is obtained can the relationship between device structure or material properties and signal performance be explained. Overall recording capability must not be inferred from a single structural parameter.

### Packaging, Connections, and Implanted Systems

This section proposes to explain the actual dependency conditions of each specific device on packaging, fixation, connections, and external systems. The structure of the recording device itself should be distinguished from the power supply, communication, processing, or protection functions provided by the complete system.

Where implantation and maintenance conditions are involved, the research or technical materials of the corresponding system should be relied upon, avoiding generalization of the configuration of one named implementation to all devices of the same kind.

### Long-Term Reliability and Risks

The formal version should organize long-term recording, device failure, tissue-interface changes, and safety follow-up materials separately. It is necessary to check the object in which failure occurred, the timing, the specific manifestation, and the attribution basis adopted by the study.

A change in recording performance must not be directly equated with physical damage to the device, nor can short-term task results prove long-term reliability.

## Key Studies and Evidence Differences

This note needs to obtain separately device-structure and engineering-test materials, neural recording studies, long-term implantation observations, and safety studies.

For direct controlled studies under identical conditions, the actual devices, study subjects, recording configurations, common tasks, and evaluation criteria need to be recorded. When compiling results from different studies side by side, differences in materials, implantation locations, operating cycles, and validation conditions should be retained.

Histological observations, engineering failure tests, actual neural recordings, and clinical functional outcomes answer different research questions. Cross-level relationships must be supported by actual evidence; independent study results must not be spliced into the same experiment.

Relevant materials have not yet been obtained, so direct comparative evidence, long-term failure data, and their scope of application cannot be confirmed.

## Technical Trade-offs and Application Scenarios

The formal version proposes to compile technology trade-offs explicitly supported by the sources around the recording needs of specific tasks, device configuration, implantation and maintenance conditions, and long-term use requirements.

If a study supports only the performance or safety of a certain device under specific conditions, the scope of the conclusion should be limited accordingly. Overall device superiority must not be inferred from recording location, number of sites, a single decoding result, or performance over one observation period.

At present, no device-selection advice, long-term risk ranking, or clinical applicability conclusions are provided.

## Conditional Conclusions and Evidence Gaps

This round has clarified the scope of comparison at the device level, the three candidate recording locations, and the comparison dimensions related to engineering reliability.

A formal comparison still needs to obtain actual device nodes, materials and interface knowledge, recorded-signal nodes, packaging and system configuration, and evidence on long-term reliability and safety. Where specific technology trade-offs are involved, the corresponding comparison conditions and scope of application also need to be checked.

The evidence gaps of this round do not mean that related research does not exist in the field, nor that a certain type of device lacks long-term use value.

## Foundation Nodes and In-Depth Reading

Candidate foundation dependencies designated by Master Blueprint D-04:

- F/C05: Measurement physics and materials.
- F/G01: Recording scales of neural electrical activity.
- F/H02: Implanted and endovascular devices.
- F/Q02: Long-term stability and generalization.
- F/Q05: Safety and reliability.

Related navigation topics are N/T01, N/T08, and N/S2. Related curation notes include D-01 Comparison of Interface Locations and System Costs Across the Three Invasive Pathways of BCI, D-05 [[TBF-BCI/EN/Knowledge Curation/Technology Comparisons/Comparison of SUA, MUA, LFP, ECoG and EEG Signals|Comparison of SUA, MUA, LFP, ECoG and EEG Signals]], and P-03 Long-Term Implanted Signal Degradation and Interface Failure.

Actual foundation node files, review status, and corresponding sources have not yet been verified; therefore, only the names of candidate dependencies are retained, and no formal Obsidian wikilinks are established.

## References

This round has not obtained scientific materials actually supporting device structure, recording performance, long-term reliability, or safety conclusions, so no table of scientific references is listed for now.

The editorial scope is based on D-04 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; the organizational specifications are based on the _Three-Stage Knowledge Organization Principles v1.0_ and the _BCI Technical Comparison Template v0.1_. The project documents above are used to specify construction scope and quality requirements, not as scientific evidence.
