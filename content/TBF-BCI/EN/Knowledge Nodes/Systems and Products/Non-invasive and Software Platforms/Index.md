---
publish: true
type: group_overview
title: "Non-invasive and Software Platforms"
description: "Organizing case knowledge around non-invasive brain–computer interface research systems, EEG acquisition platforms, signal analysis software, data-stream interfaces, algorithm benchmarks, and spelling and rehabilitation systems."
aliases: []
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# Non-invasive and Software Platforms

## Group Overview

This group focuses on non-invasive brain–computer interfaces and software platforms, covering motor-imagery research systems, general BCI software, EEG acquisition platforms, neural data interfaces, signal analysis platforms, data-stream synchronization and algorithm benchmarking platforms, as well as spelling and rehabilitation systems. It provides a knowledge entry point for reading the systems and tools involved in BCI research, development, data processing, and specific task implementations.

## Core Knowledge Content

> This section defines the reading scope based on the completed node list (F/Y02, 16 items); node bodies and actual file names have not yet been checked, so no wikilinks are established for the entries yet.

- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Graz Motor Imagery BCI Research System|Graz Motor Imagery BCI Research System]]:** taking the Graz motor-imagery brain–computer interface research system as the subject, read the system implementation related to the motor-imagery task.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System|Wadsworth BCI Research System]]:** understand the content related to this BCI research system through Wadsworth BCI.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]]:** taking [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] as the subject, understand the software platform related to BCI research and development.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenViBE|OpenViBE]]:** read knowledge about the software platform for BCI experiments and system development through [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenViBE|OpenViBE]].
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenBCI Acquisition Platform|OpenBCI Acquisition Platform]]:** taking OpenBCI as the subject, understand content related to the neural signal acquisition platform.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System|g.tec intendiX Spelling System]]:** read a specific system case of the BCI spelling task through g.tec intendiX.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BrainFlow Neural Data Interface|BrainFlow Neural Data Interface]]:** taking BrainFlow as the subject, understand software tools related to neural data interfaces.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform|MNE-Python Neural Signal Analysis Platform]]:** understand the software platform related to neural signal analysis through MNE-Python.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Brain Products EEG Acquisition Platform|Brain Products EEG Acquisition Platform]]:** taking the Brain Products EEG acquisition platform as the subject, read related acquisition-system knowledge.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/EEGLAB Neural Signal Analysis Platform|EEGLAB Neural Signal Analysis Platform]]:** understand the software platform related to neural signal analysis through EEGLAB.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/EMOTIV EEG Acquisition Platform|EMOTIV EEG Acquisition Platform]]:** taking EMOTIV as the subject, understand content related to the EEG acquisition platform.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Lab Streaming Layer (LSL) Data Stream Synchronization Platform|Lab Streaming Layer (LSL) Data Stream Synchronization Platform]]:** understand platform knowledge related to data-stream transmission and synchronization through Lab Streaming Layer (LSL).
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MOABB BCI Algorithm Benchmark Platform|MOABB BCI Algorithm Benchmark Platform]]:** taking MOABB as the subject, understand the platform related to BCI algorithm benchmark evaluation.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System|g.tec recoveriX Rehabilitation System]]:** read a rehabilitation-system case related to BCI through g.tec recoveriX.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform|g.tec EEG Acquisition Platform]]:** taking the g.tec EEG acquisition platform as the subject, understand content related to its acquisition system.
- **[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System|Tsinghua University SSVEP High-Speed Spelling Research System]]:** taking the Tsinghua University steady-state visual evoked potential (SSVEP) high-speed spelling research system as the subject, read the related spelling research implementation.

## Knowledge Associations

The Graz and Wadsworth research systems, [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] and [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenViBE|OpenViBE]] can be read as research- and development-related topics, and the EEG acquisition platforms, neural data interfaces, signal analysis software, data-stream synchronization platforms, and algorithm benchmark platforms can be read separately; the spelling and rehabilitation systems correspond to specific task-related cases. This group retains the original membership of each member, does not treat software tools and complete BCI systems as technical objects at the same level, and makes no judgment about platform capability or compatibility.

> **Overview:** This directory organizes knowledge about neural signal acquisition, data access and synchronization, real-time experiment development, signal analysis, algorithm evaluation, and application systems around the specific systems and software infrastructure of non-invasive brain–computer interfaces (Non-invasive Brain–Computer Interface, Non-invasive BCI). It currently includes 16 representative nodes, mainly the scalp electroencephalography (EEG) technology system.

## I. Knowledge Scope and Positioning

Non-invasive brain–computer interfaces obtain relevant neural activity without implanting neural recording electrodes and convert signals in specific tasks into information usable by a computer or external device. This directory mainly concerns scalp EEG and its software processing system, and does not cover all non-invasive neural technologies.

Acquisition devices and software platforms are not mutually exclusive categories: the former acquire signals, while the latter handle data access, analysis, experiment organization, or evaluation; a specific BCI system integrates the corresponding hardware and software according to task requirements. Some software can also process other neurophysiological data and is not limited to non-invasive BCI.

This directory emphasizes the identity, composition, data flow, actual validation, application status, and limitations of specific systems and platforms. General signal principles, algorithm derivations, and individual device specifications are not repeated in the overview.

## II. Overall Technology System

The following six categories of technical responsibility are used to organize reading and do not constitute new physical directories or node types.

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

The diagram is a functional-relationship illustration, not a fixed system architecture. The data-synchronization module need not be deployed independently, offline analysis and algorithm evaluation are not mandatory runtime steps for every online system, and the feedback path depends on the specific task.

| Technical direction | Node count |
| --- | ---: |
| Neural signal acquisition platforms | 4 |
| Data interface and synchronization platforms | 2 |
| Real-time BCI experiment development platforms | 2 |
| Neural signal analysis platforms | 2 |
| BCI algorithm benchmark evaluation platforms | 1 |
| Specific BCI research and application systems | 5 |
| **Total** | **16** |

## III. Core Composition and Node Navigation

### 3.1 Neural Signal Acquisition Platforms

Acquire, amplify, digitize, and output neural electrophysiological signals. Selection needs to combine electrode layout, sampling settings, noise, transmission, and actual recording conditions.

| Knowledge node | Main positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenBCI Acquisition Platform\|OpenBCI Acquisition Platform]] | Modular open bioelectric acquisition | acquisition boards, data interfaces, and signal-quality validation |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Brain Products EEG Acquisition Platform\|Brain Products EEG Acquisition Platform]] | Research-grade laboratory and mobile EEG | BrainAmp, actiCHamp Plus, LiveAmp, and BrainVision |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform\|g.tec EEG Acquisition Platform]] | Research acquisition and real-time experiment integration | g.USBamp, g.HIamp, g.Nautilus, and supporting software |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/EMOTIV EEG Acquisition Platform\|EMOTIV EEG Acquisition Platform]] | Wearable EEG and application development | INSIGHT, EPOC, FLEX series, and Cortex API |

### 3.2 Data Interface and Synchronization Platforms

Device access addresses how to acquire data; data-stream synchronization addresses transmission and time alignment between different programs and devices. The two can cooperate but cannot replace each other.

| Knowledge node | Main positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BrainFlow Neural Data Interface\|BrainFlow Neural Data Interface]] | Cross-device biosignal access and processing | unified acquisition interface, device adaptation |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Lab Streaming Layer (LSL) Data Stream Synchronization Platform\|Lab Streaming Layer (LSL) Data Stream Synchronization Platform]] | Multi-source data-stream transmission and time synchronization | publish-subscribe, clock offset, timestamp correction |

### 3.3 Real-Time BCI Experiment Development Platforms

Organize online acquisition, signal processing, decoding, experiment tasks, and feedback. Specific algorithms and hardware configurations depend on the experiment being built.

| Knowledge node | Main positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000\|BCI2000]] | General real-time BCI software platform | modular architecture, online processing, and application control |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenViBE\|OpenViBE]] | Graphical real-time experiment development platform | acquisition server, scenario design, and processing modules |

### 3.4 Neural Signal Analysis Platforms

Mainly handle recording management, preprocessing, feature analysis, and statistical research. The two software ecosystems overlap in function, but their specific implementations and extension systems differ.

| Knowledge node | Main positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform\|MNE-Python Neural Signal Analysis Platform]] | Python neurophysiological signal analysis | data organization, preprocessing, and analysis |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/EEGLAB Neural Signal Analysis Platform\|EEGLAB Neural Signal Analysis Platform]] | MATLAB EEG analysis toolbox | data structures, independent component analysis (ICA), scripting, and plug-ins |

### 3.5 BCI Algorithm Benchmark Evaluation Platforms

Compare decoding algorithms under defined data sets, experimental paradigms, and train-test protocols, focusing on generalization ability and reproducibility rather than designating a unified optimal classifier.

| Knowledge node | Main positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MOABB BCI Algorithm Benchmark Platform\|MOABB BCI Algorithm Benchmark Platform]] | Multi-dataset EEG decoding evaluation | within-session, cross-session, cross-subject evaluation, and statistical comparison |

### 3.6 Specific BCI Research and Application Systems

Integrate neural signal acquisition, processing, decoding, and output or feedback according to specific tasks. Their performance can only be interpreted under the corresponding experiments and usage conditions.

| Knowledge node | Main positioning/technology | Reading focus/application |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Graz Motor Imagery BCI Research System\|Graz Motor Imagery BCI Research System]] | Motor imagery and sensorimotor rhythms | movement-intent decoding and online feedback |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI Research System]] | Sensorimotor rhythms and visual event-related potentials | continuous cursor control and assistive communication |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System\|g.tec intendiX Spelling System]] | P300 event-related potential | character selection and assistive communication |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System\|Tsinghua University SSVEP High-Speed Spelling Research System]] | Steady-state visual evoked potential, joint frequency-phase modulation | high-speed character selection and spelling |
| [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System\|g.tec recoveriX Rehabilitation System]] | Motor imagery, visual feedback, and functional electrical stimulation | post-stroke motor training and rehabilitation research |

## IV. Main Technology Routes and Application Relationships

Current specific application systems mainly involve the following three categories of EEG decoding route.

| Technology route | Signal or task characteristic | Representative nodes |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] (MI) and Sensorimotor Rhythm (SMR) | uses movement-related rhythm changes for classification or continuous control | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Graz Motor Imagery BCI Research System\|Graz BCI]], [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI]], [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System\|recoveriX]] |
| P300 [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Event-Related Potential\|Event-Related Potential]] (ERP) | makes discrete selections based on target-related stimulus responses | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System\|intendiX]], [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI]] |
| [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Event-Related and Evoked Signals/Steady-State Visual Evoked Potential (SSVEP)\|Steady-State Visual Evoked Potential (SSVEP)]] | distinguishes targets using responses related to periodic visual stimuli | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System\|Tsinghua SSVEP High-Speed Spelling System]] |

At the application level, existing nodes mainly cover assistive communication, motor control, and rehabilitation training. Functional electrical stimulation (FES) is a feedback and execution method, not a EEG decoding paradigm parallel to MI, P300, and SSVEP.

## V. Relationships Between Systems and Evidence Boundaries

### 5.1 Acquisition, Access, and Synchronization

The nominal channel count, sample rate, and bit depth of an acquisition platform cannot directly represent actual human recording quality. Device-internal latency, network transmission latency, physical stimulus timing, and software timestamps also need separate consideration.

[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BrainFlow Neural Data Interface|BrainFlow]] mainly handles device access and a unified data interface; [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Lab Streaming Layer (LSL) Data Stream Synchronization Platform|LSL]] mainly handles cross-program data-stream transmission and time synchronization. Actual combinations need verification of drivers, data formats, channels, and timestamp conditions.

### 5.2 Analysis, Evaluation, and Online Control

Neural signal analysis software is mainly used for data processing and research analysis; algorithm benchmark platforms focus on model comparison under defined evaluation protocols. Offline evaluation scores are not equivalent to online control performance, and offline processing methods cannot be used directly in real-time systems without validation.

[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform|MNE-Python]], [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/EEGLAB Neural Signal Analysis Platform|EEGLAB]], and [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MOABB BCI Algorithm Benchmark Platform|MOABB]] have related responsibilities, but general algorithm principles need not be maintained redundantly. [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] and [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenViBE|OpenViBE]] can be used to organize actual online experiments.

### 5.3 General Platforms and Specific Applications

The home communication implementation of [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System|Wadsworth BCI]] uses [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]], illustrating the distinction between general software and a specific integrated hardware–software system.

[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform|g.tec acquisition platform]] has developer and technical associations with [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System|intendiX]] and [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System|recoveriX]], but the performance, clinical outcomes, and regulatory status of specific applications cannot be generalized to the entire acquisition platform.

### 5.4 From Experimental Validation to Actual Use

| Evaluation level | Main focus |
| --- | --- |
| Device and signal quality | noise, artifacts, data integrity, and physical timing |
| Algorithm performance | classification or prediction performance under a defined train-test split |
| Online system performance | task completion rate, control speed, misselection, and feedback latency |
| Daily-use performance | long-term stability, setup burden, usage environment, and support conditions |
| Clinical outcome | functional improvement under controlled conditions, safety, and applicable population |

For example, the [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System|SSVEP high-speed spelling system]] needs to distinguish stimulus window, nominal selection rate, and spelling speed after including error correction; [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System|Wadsworth BCI]] needs to distinguish laboratory performance, device availability, and actual home use; [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System|recoveriX]] needs to distinguish training decoding performance, single-group functional improvement, and randomized controlled trial outcomes. The metrics of each system should be interpreted in combination with the research conditions recorded in the original node.

## VI. Suggested Reading Paths

The following paths are organized by reading purpose and do not indicate that direct compatibility between the listed platforms has been verified.

| Reading purpose | Suggested reading order |
| --- | --- |
| Understand overall EEG-BCI implementation | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenBCI Acquisition Platform\|OpenBCI]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BrainFlow Neural Data Interface\|BrainFlow]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Lab Streaming Layer (LSL) Data Stream Synchronization Platform\|LSL]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000\|BCI2000]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/OpenViBE\|OpenViBE]] |
| Understand signal analysis and algorithm evaluation | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform\|MNE-Python]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/EEGLAB Neural Signal Analysis Platform\|EEGLAB]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MOABB BCI Algorithm Benchmark Platform\|MOABB]] |
| Learn about research and wearable devices | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Brain Products EEG Acquisition Platform\|Brain Products]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform\|g.tec]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/EMOTIV EEG Acquisition Platform\|EMOTIV]] |
| Learn about assistive communication and control | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Graz Motor Imagery BCI Research System\|Graz BCI]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Wadsworth BCI Research System\|Wadsworth BCI]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec intendiX Spelling System\|intendiX]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/Tsinghua University SSVEP High-Speed Spelling Research System\|Tsinghua SSVEP]] |
| Learn about rehabilitation and clinical translation | [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec recoveriX Rehabilitation System\|recoveriX]] → [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/g.tec EEG Acquisition Platform\|g.tec acquisition platform]] |

## VII. Current Coverage Boundary and Further Extension

The existing 16 nodes have established the foundation of an EEG-based non-invasive BCI system, but are not a complete list of all non-invasive neural technologies or commercial devices.

Further appropriate expansion can follow actual research needs:

- Other representative EEG acquisition and analysis platforms, such as BioSemi ActiveTwo and FieldTrip.
- Other specific control systems and experimental paradigms, such as Berlin BCI, shared-control brain-controlled wheelchairs, and coded visual evoked potential (c-VEP) research systems.
- Non-EEG neural signals and hybrid interfaces, such as specific implementations of functional near-infrared spectroscopy (fNIRS) brain–computer interfaces.

These are only candidate directions; they are not included among the current 16 cited nodes, and no unverified bidirectional links are established.

## VIII. Summary

Through the technical responsibilities, composition, collaboration relationships, and actual validation evidence of specific systems and software platforms, this directory establishes a system-level understanding of non-invasive brain–computer interfaces.

At this stage, priority should be given to maintaining the accuracy, version information, and associations of existing nodes. Specific parameters, experimental data, original reference materials, and evidence limitations are maintained independently by each node; this overview handles overall description, knowledge association, and reading navigation.

> **Maintenance note:** This overview is summarized from the construction content and records of the current 16 delivered nodes. Delivery does not equal formal review approval; specific facts and review status are subject to each independent node. Links use the existing file names carrying the `_delivered` suffix; if the suffix is removed upon formal inclusion, the link targets should be updated accordingly.
