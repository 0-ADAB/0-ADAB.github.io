---
publish: true
type: topic_review
title: "S2 Systematic Review of BCI Acquisition and Hardware Systems"
description: "Organizes the BCI S2 acquisition and hardware topic around sensors, localization and references, analog front ends, digital sampling, data transmission and synchronization, and implant packaging."
aliases: []
review_status: draft
agent: GPT-6.2
---

# S2 Systematic Review of BCI Acquisition and Hardware Systems

> **Topic Guide:** This topic is the curation entry point for S2 acquisition and hardware in the BCI systems and pipeline. Starting from the signal objects of interest to S1, it is intended to organize knowledge on sensing, recording configurations, signal chains, digital acquisition, and data delivery, helping readers understand hardware composition and its connection to subsequent signal processing.

> **Evidence Boundary:** This document is a structural review draft. It currently organizes candidate devices, methods, and processes according to the Master Blueprint; reviewed Foundation main texts and primary evidence have not yet been obtained. It does not provide specific device performance, design parameters, safety limits, or unverified system architectures.

## Scope of the Topic and Reading Objectives

This topic focuses on the acquisition and hardware systems of brain–computer interfaces (BCIs) and is intended to explain how to organize technical knowledge on recording methods, sensors, localization and references, amplification, sampling, synchronization, and transmission.

R-06 covers the physics, materials, and interface principles of measurement; R-08 covers the neural representations and signal background required by the system; this topic centers on hardware composition and the acquisition data flow, leaving specific digital preprocessing and feature construction to R-10. Implantation procedures, medical device engineering validation, and specific product specifications are not developed in this draft.

## Foundational Knowledge Required for Understanding

It is intended to introduce the brain-signal acquisition and localization methods of F/M01, the data acquisition protocols and synchronization of F/M03, and the electrodes, non-electrophysiological sensors, analog front ends, analog-to-digital conversion, processing, transmission, and packaging components of F/H01 through F/H04.

From the mathematical and physical foundations organized in R-05 and R-06, inherit the necessary concepts of sampling, signals and noise, measurement interfaces, and materials. Specific definitions and parameter relationships must be based on reviewed foundational nodes and evidence.

## Organizing Framework for the Topic

This topic adopts the reading order "recording target → sensors and interfaces → localization and measurement configuration → signal conditioning and digitization → transmission, synchronization, and quality checks → S3 data delivery." For implantable systems, cross-stage conditions such as power supply, connection, packaging, and thermal management are organized separately.

The above order uses candidate knowledge of electrophysiological acquisition as the main explanatory thread and is not intended as a universal hardware architecture for all magnetic, optical, ultrasound, or magnetic resonance systems. The actual workflow of each measurement technology must be verified separately against its primary materials.

## Core Professional Content

### 1. From recording targets to acquisition methods

Intended to follow the signal definitions and research tasks of S1 and, based on the recording technologies of F/M01, organize candidate hardware for different measurement routes.

| Acquisition direction | Candidate acquisition methods | Candidate device knowledge |
| --- | --- | --- |
| Scalp electrophysiology | M-001 scalp electroencephalography recording technology (EEG) | H-001 through H-009 |
| Intracortical, cortical surface, and deep recordings | M-002 through M-004 | H-010 through H-017, H-019 through H-021 |
| Endovascular neural electrical recording | M-005 | H-018 endovascular stent electrodes and related devices |
| [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] measurement | M-006 | H-022, H-023 |
| Near-infrared, magnetic resonance, and functional ultrasound | M-007 through M-009 | H-024 through H-026 |
| Extended optical recording | M-010 | H-027 |

This table is a candidate mapping of methods and devices, not an evaluation of acquisition performance, invasiveness routes, or clinical suitability. The measurement location, composition, and conditions of actual devices must be verified item by item; specific route comparisons are covered by D-01 through D-04.

### 2. Sensors, recording locations, and reference configurations

Using electrophysiological acquisition as an example, it is intended to organize knowledge on electrodes and fixation devices, interface locations, localization and registration, references, and grounding. For non-electrophysiological systems, locations, sensing configurations, and corresponding measurement conditions are organized according to their respective measurement mechanisms.

The formal text needs to explain actual recording channels, sensor locations, reference configurations, and localization methods used in the study. It is intended to inherit relevant content from M-011 EEG source localization, M-012 electrode localization and image registration, M-013 neural recording reference and grounding strategies, and M-014 electrode placement systems.

A distinction should be drawn between the physical location of sensors and inferences about the sources of neural activity; localization methods and source attribution must not be conflated as the same result. Detailed material-interface background is covered by R-06, and specific scalp electrode approaches are organized by D-03.

### 3. Signal conditioning and analog front ends

It is intended to establish a reading framework for the electrophysiological signal chain around H-028 low-noise bioelectric amplifiers, H-029 instrumentation amplifiers, H-030 analog front ends (AFEs), H-032 multi-channel acquisition and multiplexing chips, and H-033 implantable neural recording ASICs.

This section is intended to explain the functions undertaken by each candidate component and how these components are organized in actual systems. The formal text needs to record input signal conditions, amplification and conditioning configurations, channel organization, interference control, and the basis of evaluation, and to distinguish individual component specifications from complete-system measurement results.

H-052 digital isolation and power isolation modules and H-053 neural recording cables and shielding assemblies are included as related candidate hardware. Specific circuit structures, protective measures, gain, and noise parameters must be supported by reviewed materials and are not fabricated in this draft.

### 4. Digital sampling, channel organization, and embedded processing

With H-031 analog-to-digital converters (ADCs), H-032 multi-channel acquisition and multiplexing chips, and H-034 FPGAs and embedded processors as the core, the intention is to organize the system description from instrument output to digital data.

The formal text should explain the sampling and digitization process, quantization representation, channel configuration, data formats, and actual processing tasks, and retain the measurement conditions of the specific system. Foundational principles such as the sampling theorem and aliasing are covered by R-05 and the corresponding nodes.

Signal conditioning and digitization in acquisition hardware, and digital preprocessing in S3, share an interface boundary that needs verification. The division is intended to follow actual device functions; it is not presupposed that all digital processing occurs on an external computer or that all hardware uses the same sampling architecture.

### 5. Data transmission, time synchronization, and acquisition quality checks

It is intended to organize the data delivery process from H-035 wireless telemetry modules, H-040 event triggering and synchronization hardware, and the acquisition protocol knowledge of F/M03.

| Candidate stage | Foundation nodes | Content to be explained in the formal text |
| --- | --- | --- |
| Time and events | M-030, M-031, H-040 | Clock, trigger, timestamps, and multimodal synchronization conditions |
| Data streams | M-035, H-035 | Configurations and recording conditions of transmission and real-time data streams |
| Events and labels | M-032, M-036 | Sources and alignment of trials, event annotations, and training labels |
| Preliminary quality checks | M-033 | Criteria for determining signal quality and bad channels |
| Data organization | M-034 | Data organization specifications and scope of application |

The above is an editorial decomposition of the data flow and does not represent the only acquisition protocol. Specific conclusions about synchronization accuracy, data loss, latency, and signal quality require measurement records from the corresponding actual system; performance must not be inferred from interface names.

### 6. Power supply, packaging, and connections for implantable systems

It is intended to combine H-020 implantable leads and connectors, H-036 implantable power supply and wireless charging modules, H-037 implantable hermetic packaging, H-038 thermal management structures, and H-039 percutaneous and fully implanted connection modules to organize the cross-stage engineering conditions of implantable acquisition systems.

This section should distinguish recording functions, connection and transmission methods, power supply conditions, and packaging and thermal management responsibilities. The formal text needs to retain system versions, actual implantation configurations, test environments, operating durations, and evaluation methods.

Safety, reliability, and long-term operating outcomes must not be inferred directly from device dimensions, wireless connections, or packaging names. Related materials and interface principles are explained by R-06, implant technology systems are left to R-17, and long-term implanted signal attenuation and interface failure are discussed in depth in P-03.

### 7. S2–S3 data delivery

It is intended to use digital recorded data, channel and location descriptions, sampling conditions, timestamps, reference configurations, event annotations, and quality records as candidate information items for the connection to S3.

The actual data flow should be verified according to the recording technology and experimental design. Which hardware settings and quality information need to be retained at the acquisition stage, which processing has already been completed on the device side, and how subsequent analyses use this information are the focus this topic intends to explain.

This section does not establish new data standards and does not prescribe uniform file formats or sampling parameters on its own initiative. Specific artifact handling, digital filtering, and feature engineering are organized by R-10.

## Current Understanding and Boundaries of Application

This draft has completed the topic's organizational framework for sensors, recording configurations, signal chains, sampling and transmission, and systems-engineering conditions. Actual component relationships, system architectures, acquisition performance, and safety and reliability still require support from reviewed foundational nodes and specific system evidence.

Formal curation should distinguish device-, component-, and system-level metrics, retain measurement conditions and data-processing boundaries, and must not generalize the electrophysiological acquisition workflow to all BCI measurement modalities or equate laboratory validation directly with long-term real-world deployment capability.

## Foundation Nodes and Further Reading

The following are candidate foundational dependencies specified in the Blueprint; actual files and review records have not yet been verified.

| Candidate group | Knowledge content it is intended to cover |
| --- | --- |
| F/M01 brain-signal acquisition and localization | M-001 through M-014: acquisition methods, localization, and reference configurations |
| F/M03 data acquisition protocols and synchronization | M-030 through M-036: timing, data streams, events, and quality checks |
| F/H01 non-invasive electrophysiological devices | H-001 through H-009: electrodes, fixation, and portable amplifiers |
| F/H02 implantable and endovascular devices | H-010 through H-021: implantable devices, materials, and connections |
| F/H03 non-electrophysiological sensors | H-022 through H-027: magnetic, optical, magnetic resonance, and ultrasound devices |
| F/H04 signal chains and implant packaging | H-028 through H-040, H-052, H-053: sampling, processing, transmission, and packaging |
| F/C05 measurement physics and materials (supplementary background) | Measurement principles and material interfaces, also the main foundation scope of N/S2 |

Directions for further reading: R-06 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/Physical Measurement and Materials Foundations for BCIs|Physical Measurement and Materials Foundations for BCIs]]; R-08 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/S1 Systematic Review of Neural Signals and Neural Foundations|S1 Systematic Review of Neural Signals and Neural Foundations]]; R-10 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/S3 Systematic Review of Neural Signal Preprocessing and Feature Engineering|S3 Systematic Review of Neural Signal Preprocessing and Feature Engineering]]; R-17 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/Implanted and Endovascular BCI Technology Systems|Implanted and Endovascular BCI Technology Systems]]; D-03 Comparison of EEG Electrodes and Wearing Solutions; D-04 Comparison of Intracortical, Cortical Surface, and Endovascular Recording Devices; P-03 Long-Term Implanted Signal Attenuation and Interface Failure. Candidate navigation entries are N/S2 and N/T08.

## References

Editorial basis: BCI Knowledge Base Content Development Master Blueprint v1.0, R-09 and N/S2; Three-Stage Knowledge Organization Principles v1.0; Topic Review Template v0.1; Knowledge Curation Agent Prompt v1.0. Actual foundational nodes and primary scientific materials have not been obtained at present; no fabricated device parameters, scientific citations, or reference list are generated.
