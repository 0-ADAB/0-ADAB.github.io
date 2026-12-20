---
publish: true
title: Non-invasive and Software Platforms
description: Organizes case-based knowledge around non-invasive brain–computer interface research systems, EEG acquisition platforms, signal analysis software, data-streaming interfaces, algorithm benchmarks, and spelling and rehabilitation systems.
created: 2026-12-19T06:26:15.482Z
---

# Non-invasive and Software Platforms

## Group overview

This group is organized around non-invasive brain–computer interfaces and software platforms. It covers motor imagery research systems, general BCI software, EEG acquisition platforms, neural data interfaces, signal analysis platforms, data-stream synchronization and algorithm-benchmarking platforms, and spelling- and rehabilitation-related systems, providing a knowledge entry point for reading about the systems and tools involved in BCI research, development, data processing, and specific task implementations.

## Core knowledge content

> This section is scoped according to the completed node list (F/Y02, 16 items); the node bodies and actual filenames have not yet been checked, so wikilinks are not yet created for the entries.

- **Graz motor imagery BCI research system**: Taking the Graz motor imagery BCI research system as its object, covers system implementations related to motor imagery tasks.
- **Wadsworth BCI research system**: Provides an introduction to the content of this BCI research system around the Wadsworth BCI.
- **BCI2000**: Taking BCI2000 as its object, introduces software platforms related to BCI research and development.
- **OpenViBE**: Covers software platform knowledge related to BCI experiments and system development around OpenViBE.
- **OpenBCI acquisition platform**: Taking OpenBCI as its object, introduces content related to neural signal acquisition platforms.
- **g.tec intendiX spelling system**: Covers specific system cases for BCI spelling tasks around g.tec intendiX.
- **BrainFlow neural data interface**: Taking BrainFlow as its object, introduces software tools related to neural data interfaces.
- **MNE-Python neural signal analysis platform**: Provides knowledge of software platforms for neural signal analysis around MNE-Python.
- **Brain Products EEG acquisition platform**: Taking the Brain Products EEG acquisition platform as its object, covers knowledge of related acquisition systems.
- **EEGLAB neural signal analysis platform**: Covers knowledge of software platforms for neural signal analysis around EEGLAB.
- **EMOTIV EEG acquisition platform**: Taking EMOTIV as its object, introduces content related to EEG acquisition platforms.
- **Lab Streaming Layer (LSL) data stream synchronization platform**: Covers platform knowledge related to data-stream transmission and synchronization around Lab Streaming Layer (LSL).
- **MOABB BCI algorithm benchmark platform**: Taking MOABB as its object, introduces platforms related to benchmarking BCI algorithms.
- **g.tec recoveriX rehabilitation system**: Covers cases of BCI-related rehabilitation systems around g.tec recoveriX.
- **g.tec EEG acquisition platform**: Taking the g.tec EEG acquisition platform as its object, introduces content related to its acquisition system.
- **Tsinghua University SSVEP high-speed spelling research system**: Taking the Tsinghua University steady-state visual evoked potential (SSVEP) high-speed spelling research system as its object, covers implementations of related spelling research.

## Knowledge connections

Graz and Wadsworth research systems, as well as BCI2000 and OpenViBE, can be read as research- and development-related topics, and EEG acquisition platforms, neural data interfaces, signal-analysis software, data-stream synchronization platforms, and algorithm-benchmarking platforms can each be read separately; spelling and rehabilitation systems correspond to specific task-related cases. This group retains the original membership assignments and does not treat software tools and complete BCI systems as technical objects at the same level, nor does it make judgments about platform capabilities or compatibility.

> **Overview:** This directory organizes knowledge on neural signal acquisition, data access and synchronization, real-time experiment development, signal analysis, algorithm evaluation, and application systems around specific systems and software infrastructure for non-invasive brain–computer interfaces (Non-invasive Brain–Computer Interface, Non-invasive BCI). It currently includes 16 representative nodes, mainly within the scalp electroencephalography (Electroencephalography, EEG) technology ecosystem.

## I. Knowledge scope and positioning

Non-invasive brain–computer interfaces can acquire relevant neural activity without implanting neural recording electrodes and convert signals in specific tasks into information usable by a computer or external device. This directory focuses mainly on scalp EEG and its software processing ecosystem and does not cover all non-invasive neural technologies.

Acquisition devices and software platforms are not mutually exclusive categories: the former acquires signals, while the latter undertakes responsibilities such as data access, analysis, experiment organization, or evaluation; specific brain–computer interface systems integrate the corresponding software and hardware according to task requirements. Some software can also process other neurophysiological data and is not limited to non-invasive brain–computer interfaces.

This directory emphasizes the identity, composition, data flow, actual validation, application status, and limitations of specific systems and platforms. General signal principles, algorithm derivations, and standalone device specifications are not repeated in the overview.

## II. Overall technical framework

The following six technical roles are used to organize reading and do not constitute new physical directories or node types.

```mermaid
flowchart TD
    A["Non-invasive EEG acquisition"] --> B["Device access and synchronization"]
    B --> C["Real-time experiment development"]
    B --> D["Signal analysis"]
    C --> E["Task-specific BCI systems"]
    D --> F["Algorithm benchmarking"]
    F -.->|Evaluation informs design| C
    E -.->|Recorded data| D
    E -.->|Task-dependent feedback| U["User"]
    U --> A
```

This diagram is a functional relationship illustration, not a fixed system architecture. Data synchronization modules are not necessarily deployed independently, and offline analysis and algorithm evaluation are not required runtime stages for every online system; feedback paths depend on the specific task.

| Technical area | Number of nodes |
| --- | ---: |
| Neural signal acquisition platforms | 4 |
| Data interface and synchronization platforms | 2 |
| Real-time BCI experiment development platforms | 2 |
| Neural signal analysis platforms | 2 |
| BCI algorithm benchmark evaluation platforms | 1 |
| Specific BCI research and application systems | 5 |
| **Total** | **16** |

## III. Core components and node navigation

### 3.1 Neural signal acquisition platforms

Acquire, amplify, digitize, and output neuroelectrophysiological signals. Selection needs to consider electrode layout, sampling settings, noise, transmission, and actual recording conditions.

| Knowledge node | Primary positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/OpenBCI Acquisition Platform\|OpenBCI Acquisition Platform]] | Modular open bioelectrical acquisition | Acquisition boards, data interfaces, and signal-quality validation |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Brain Products EEG Acquisition Platform\|Brain Products EEG Acquisition Platform]] | Research-grade laboratory and mobile EEG | BrainAmp, actiCHamp Plus, LiveAmp, and BrainVision |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform\|g.tec EEG Acquisition Platform]] | Research acquisition and real-time experiment integration | g.USBamp, g.HIamp, g.Nautilus, and accompanying software |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/EMOTIV EEG Acquisition Platform\|EMOTIV EEG Acquisition Platform]] | Wearable EEG and application development | INSIGHT, EPOC, FLEX series, and Cortex API |

### 3.2 Data interface and synchronization platforms

Device access addresses how to acquire data, while data stream synchronization addresses transmission and time alignment between different programs and devices. The two can work together but cannot replace each other.

| Knowledge node | Primary positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/BrainFlow Neural Data Interface\|BrainFlow Neural Data Interface]] | Cross-device biosignal access and processing | Unified acquisition interface and device adaptation |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Lab Streaming Layer (LSL) Data Stream Synchronization Platform\|Lab Streaming Layer (LSL) Data Stream Synchronization Platform]] | Multi-source data-stream transmission and time synchronization | Publish–subscribe, clock offset, and timestamp correction |

### 3.3 Real-time BCI experiment development platforms

Organize online acquisition, signal processing, decoding, experimental tasks, and feedback. Specific algorithms and hardware configurations depend on the experiment being constructed.

| Knowledge node | Primary positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/BCI2000\|BCI2000]] | General-purpose real-time BCI software platform | Modular architecture, online processing, and application control |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/OpenViBE\|OpenViBE]] | Graphical real-time experiment development platform | Acquisition server, scenario design, and processing modules |

### 3.4 Neural signal analysis platforms

Mainly handle recording management, preprocessing, feature analysis, and statistical research. The two software ecosystems overlap in functionality, but their specific implementations and extension systems differ.

| Knowledge node | Primary positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform\|MNE-Python Neural Signal Analysis Platform]] | Python neurophysiological signal analysis | Data organization, preprocessing, and analysis |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/EEGLAB Neural Signal Analysis Platform\|EEGLAB Neural Signal Analysis Platform]] | MATLAB EEG analysis toolbox | Data structures, independent component analysis (ICA), scripts, and plugins |

### 3.5 BCI algorithm benchmark evaluation platforms

Compare decoding algorithms under explicit datasets, experimental paradigms, and training–test protocols, focusing on generalization ability and reproducibility rather than specifying a single optimal classifier.

| Knowledge node | Primary positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/MOABB BCI Algorithm Benchmark Platform\|MOABB BCI Algorithm Benchmark Platform]] | Multi-dataset EEG decoding evaluation | Within-session, cross-session, and cross-subject evaluation and statistical comparison |

### 3.6 Specific BCI research and application systems

Integrate neural signal acquisition, processing, decoding, and output or feedback according to the specific task. Their performance can only be interpreted within the corresponding experimental and usage conditions.

| Knowledge node | Primary positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Graz Motor Imagery BCI Research System\|Graz Motor Imagery BCI Research System]] | Motor imagery and sensorimotor rhythms | Motor-intent decoding and online feedback |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI Research System]] | Sensorimotor rhythms and visual event-related potentials | Continuous cursor control and assistive communication |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System\|g.tec intendiX Spelling System]] | P300 event-related potential | Character selection and assistive communication |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System\|Tsinghua University SSVEP High-Speed Spelling Research System]] | Steady-state visual evoked potentials, joint frequency–phase modulation | High-speed character selection and spelling |
| [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System\|g.tec recoveriX Rehabilitation System]] | Motor imagery, visual feedback, and functional electrical stimulation | Post-stroke motor-function training and rehabilitation research |

## IV. Main technical routes and application relationships

The current specific application systems mainly involve the following three types of EEG decoding routes.

| Technical route | Signal or task feature | Representative nodes |
| --- | --- | --- |
| Motor imagery (Motor Imagery, MI) and sensorimotor rhythm (Sensorimotor Rhythm, SMR) | Use motor-related rhythm changes for classification or continuous control | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Graz Motor Imagery BCI Research System\|Graz BCI]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System\|recoveriX]] |
| P300 event-related potential (Event-Related Potential, ERP) | Discrete selection based on target-related stimulus responses | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System\|intendiX]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI]] |
| Steady-state visual evoked potential (Steady-State Visual Evoked Potential, SSVEP) | Use responses related to periodic visual stimulation to distinguish targets | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System\|Tsinghua SSVEP high-speed spelling system]] |

At the application level, the existing nodes mainly cover assistive communication, motor control, and rehabilitation training. Functional electrical stimulation (Functional Electrical Stimulation, FES) is a feedback and execution method, not an EEG decoding paradigm on a par with MI, P300, and SSVEP.

## V. Relationships among systems and evidence boundaries

### 5.1 Acquisition, access, and synchronization

The nominal channel count, sampling rate, and bit depth of an acquisition platform cannot directly represent actual human recording quality. Device-internal latency, network transmission latency, the physical stimulation instant, and software timestamps also need to be considered separately.

[[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/BrainFlow Neural Data Interface|BrainFlow]] mainly handles device access and a unified data interface; [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Lab Streaming Layer (LSL) Data Stream Synchronization Platform|LSL]] mainly handles cross-program data-stream transmission and time synchronization. Actual combinations require verification of drivers, data formats, channels, and timestamp conditions.

### 5.2 Analysis, evaluation, and online control

Neural signal analysis software is mainly used for data processing and research analysis; algorithm benchmark platforms focus on model comparison under explicit evaluation protocols. Offline evaluation scores are not equivalent to online control performance, and offline processing methods cannot be used directly in real-time systems without validation.

[[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform|MNE-Python]], [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/EEGLAB Neural Signal Analysis Platform|EEGLAB]], and [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/MOABB BCI Algorithm Benchmark Platform|MOABB]] have related responsibilities, but general algorithm principles need not be maintained repeatedly. [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] and [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/OpenViBE|OpenViBE]] can be used to organize actual online experiments.

### 5.3 General platforms and specific applications

The home communication implementation of [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System|Wadsworth BCI]] uses [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]], reflecting the distinction between general-purpose software and a specific integrated hardware–software system.

The [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform|g.tec acquisition platform]] shares a developer and technical ties with [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System|intendiX]] and [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System|recoveriX]], but the performance, clinical outcomes, and regulatory status of specific applications cannot be directly generalized to the entire acquisition platform.

### 5.4 From experimental validation to real-world use

| Evaluation level | Main focus |
| --- | --- |
| Device and signal quality | Noise, artifacts, data integrity, and physical timing |
| Algorithm performance | Classification or prediction performance under an explicit training–test split |
| Online system performance | Task completion rate, control speed, false selections, and feedback latency |
| Daily-use performance | Long-term stability, setup burden, usage environment, and support conditions |
| Clinical outcomes | Functional improvement, safety, and applicable population under controlled conditions |

For example, the [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System|SSVEP high-speed spelling system]] needs to distinguish the stimulation window, nominal selection rate, and spelling speed after accounting for error correction; [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System|Wadsworth BCI]] needs to distinguish laboratory performance, device availability, and actual home use; [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System|recoveriX]] needs to distinguish training decoding performance, single-group functional improvement, and randomized controlled trial outcomes. The metrics for each system should be interpreted in light of the research conditions recorded in the original node.

## VI. Suggested reading paths

The following paths are organized by reading purpose and do not imply that the listed platforms have been verified to be directly compatible.

| Reading purpose | Suggested reading order |
| --- | --- |
| Understand the overall implementation of EEG-BCI | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/OpenBCI Acquisition Platform\|OpenBCI]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/BrainFlow Neural Data Interface\|BrainFlow]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Lab Streaming Layer (LSL) Data Stream Synchronization Platform\|LSL]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/BCI2000\|BCI2000]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/OpenViBE\|OpenViBE]] |
| Understand signal analysis and algorithm evaluation | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform\|MNE-Python]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/EEGLAB Neural Signal Analysis Platform\|EEGLAB]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/MOABB BCI Algorithm Benchmark Platform\|MOABB]] |
| Learn about research and wearable devices | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Brain Products EEG Acquisition Platform\|Brain Products]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform\|g.tec]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/EMOTIV EEG Acquisition Platform\|EMOTIV]] |
| Learn about assistive communication and control | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Graz Motor Imagery BCI Research System\|Graz BCI]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System\|intendiX]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System\|Tsinghua SSVEP]] |
| Learn about rehabilitation and clinical translation | [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System\|recoveriX]] → [[TBF-BCI/EN/01_Knowledge Nodes/05_Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform\|g.tec acquisition platform]] |

## VII. Current coverage boundaries and future extensions

The existing 16 nodes have established an EEG-centered foundation for non-invasive BCI systems, but they are not a complete list of all non-invasive neural technologies or commercial devices.

Future extensions can be made as appropriate to actual research needs:

- Other representative EEG acquisition and analysis platforms, such as BioSemi ActiveTwo and FieldTrip.
- Other specific control systems and experimental paradigms, such as the Berlin BCI, shared-control brain-controlled wheelchairs, and coded visual evoked potential (c-VEP) research systems.
- Non-EEG neural signals and hybrid interfaces, such as specific implementations of functional near-infrared spectroscopy (Functional Near-Infrared Spectroscopy, fNIRS) brain–computer interfaces.

These are only candidate directions, not included among the current 16 cited nodes, and no unverified bidirectional links are created.

## VIII. Summary

This directory builds a system-level understanding of non-invasive brain–computer interfaces through the technical responsibilities, composition, collaborative relationships, and actual validation evidence of specific systems and software platforms.

At this stage, priority should be given to maintaining the accuracy, version information, and relationships of existing nodes. Specific parameters, experimental data, original reference materials, and evidence limitations are maintained independently by each node; this overview is responsible for overall explanation, knowledge connections, and reading navigation.

> **Maintenance note:** This overview summarizes the construction content and records of the 16 currently delivered nodes. Delivery does not equal formal review approval; specific facts and review status are subject to each individual node. Links use existing filenames with the `_已交付` suffix; if the suffix is removed during formal inclusion, link targets should be updated accordingly.
