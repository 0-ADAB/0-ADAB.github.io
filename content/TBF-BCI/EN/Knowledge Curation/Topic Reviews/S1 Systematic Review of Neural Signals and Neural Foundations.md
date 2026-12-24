---
publish: true
type: topic_review
title: "S1 Systematic Review of Neural Signals and Neural Foundations"
description: "Organizes the BCI S1 systems-layer topic review according to tasks, neural functions and representations, signal formation, and observability."
aliases: []
review_status: draft
agent: GPT-6.2
---

# S1 Systematic Review of Neural Signals and Neural Foundations

> **Topic Guide:** This topic is the curation entry point for S1 signals and neural foundations in the BCI systems and pipeline. It is intended to organize knowledge around tasks, neural representations, and signals, helping readers understand the information objects of interest to the system and their observability, and establishing reading background for S2 acquisition and hardware.

> **Evidence Boundary:** This is currently a structural review draft. The organizational scope of S1 comes from the Master Blueprint; reviewed Foundation main texts and primary evidence have not yet been obtained. The relationships below are a reading framework awaiting verification and are not established conclusions about neural mechanisms, signal attribution, or task decoding.

## Scope of the Topic and Reading Objectives

Starting from the information required by the system, this topic organizes the neuroscience foundations and candidate signal objects of brain–computer interfaces (BCIs). It mainly answers three questions: what information does the system task need to describe? How does research define the corresponding neural representations? Which signals and measurement conditions are relevant to these research questions?

R-02 focuses on the generation of neural electrical activity and multi-scale recording, and R-03 on neural representations of movement, speech, and sensation; this topic organizes the reading relationships among both and tasks and signals at the systems level and does not repeat the complete definitions of independent foundational nodes. Hardware acquisition, signal processing, and decoding implementation are covered by the S2, S3, and S4 topics, respectively.

## Foundational Knowledge Required for Understanding

Using the cellular electrophysiology, population activity, and neurovascular coupling of F/C02 as background on signal sources, and the brain-region and functional organization of F/C03 and neural representation and cognitive behavior of F/C04 as task background.

Through F/G01 through F/G04, introduce the recording scales of neural electrical activity, rhythms and frequency bands, event-related and evoked signals, and magnetic, hemodynamic, and optical signals. The formal text should distinguish, on the basis of reviewed nodes, neural processes, measured physical quantities, observed signals, and analytical representations.

## Organizing Framework for the Topic

Adopt the explanatory order "tasks and information requirements → functional organization and neural representation → signal formation and objects of observation → task-related signal evidence → connection between S1 and S2."

S1 is a systems-level reading layer in the knowledge base, not an independent hardware module. The above order is not a universal physiological causal chain, nor does it imply that every BCI task has a unique corresponding neural representation and recording signal.

## Core Professional Content

### 1. System tasks and information objects

It is intended to introduce the system's information requirements according to movement interaction, communication and expression, stimulus selection, state awareness, and feedback-related tasks. For each type of task, the research goal and task conditions should first be defined before discussing the neural activity to be studied.

| Candidate task direction | Information object of intended focus | Candidate concept nodes |
| --- | --- | --- |
| Movement interaction | Motor planning, intention, imagery, attempt, and execution | C-032 through C-036 |
| Speech and communication | Speech production, language-related activity, inner speech and attempted speech | C-026, C-043 |
| Stimulus and sensory interaction | Sensory functional organization, attention, and sensorimotor integration | C-023 through C-025, C-038, C-041 |
| State awareness | Attention, workload, arousal, and vigilance | C-038 through C-040 |
| Feedback-related tasks | Motor learning, prediction error, and error monitoring | C-042, C-044 |

This table is only for organizing candidate dependencies between tasks and concepts, and does not imply that a definite relationship between a specific task and a signal has been established.

### 2. Functional organization and neural representation

It is intended to build an understanding of representation questions around the functional organization of F/C03 and C-030 neural coding and C-031 neural population coding. In conjunction with motor, language, sensory, and cognitive tasks, the formal text needs to specify the behavioral variables defined in the study, the neural-activity objects observed, and the evidence for representation.

Explanations of brain regions and functional associations should retain the experimental task, recording object, location, and research design, and must not infer a unique function from a brain-region name. Detailed background on movement, speech, and sensation is covered by R-03, and background on cognitive states and learning by R-04.

### 3. Sources of neural activity and multi-scale observation

It is intended to introduce, from C-010 through C-019, neurons, membrane potentials, action potentials, synaptic activity, population activity, oscillations, synchrony, and neurovascular coupling, and to organize the necessary physiological background for different objects of observation.

| Observed content | Candidate signal knowledge | Interpretive conditions to verify |
| --- | --- | --- |
| Single-unit and population electrical activity | SUA, MUA, LFP (G-001 through G-003) | Signal definitions, recording conditions, and source interpretation |
| Electrical activity in cortex, scalp, and other locations | ECoG, EEG, SEEG, endovascular neural electrical signals, SCP (G-004 through G-008) | Recording locations, reference configurations, and observable scope |
| Magnetic and hemodynamic-related signals | Neuromagnetic signals, hemoglobin concentration changes, BOLD, functional ultrasound signals (G-028 through G-031) | Measured physical quantities, association with neural activity, and measurement conditions |
| Extended optical recording | Optical signals of neural calcium activity and neural voltage (G-032, G-033) | Indication mechanisms, research subjects, and scope of application |

The groupings above are arranged according to the candidate knowledge objects of the Blueprint. The sources, spatiotemporal characteristics, and associations of different signals need to be verified item by item; they must not simply be treated as versions of the same neural information at different precision levels. Technology comparisons are covered by D-02 and D-05.

### 4. Rhythms, events, and task-related signals

It is intended to organize commonly used observational descriptions in task research according to the rhythms and frequency bands of F/G02 and the event-related and evoked signals of F/G03.

The rhythms section includes δ, θ, α, μ, β, γ, and high-gamma activity as well as event-related desynchronization and synchronization (ERD/ERS). The event-related section includes event-related potentials (ERP), P300, N200, steady-state visual evoked potentials (SSVEP), transient visual evoked potentials, auditory and somatosensory evoked signals, movement-related cortical potentials, readiness potential, error-related potentials, mismatch negativity, and code-modulated visual evoked responses (c-VEP).

The formal text should distinguish signal names, experimental stimuli or tasks, temporal observation conditions, analytical methods, and physiological interpretations. A specific intention or cognitive state cannot be determined solely on the basis of a frequency band, waveform, or event-related feature. The design and decoding process of each specific paradigm are left to subsequent topics.

### 5. Observability and the S1–S2 connection

It is intended to take the relationship among tasks, neural representations, and recording signals as the organizational endpoint of S1, and to propose candidate information for the S2 acquisition and hardware topic to carry forward:

| Connection item | Information to be retained |
| --- | --- |
| Task conditions | Target behavior, cues or stimuli, event definitions, and observation periods |
| Neuroscience background | The neural activity and representational objects discussed, and their evidence |
| Signal definitions | Observed quantities, signal types, source interpretations, and necessary qualifications |
| Measurement requirements | Recording locations, temporal conditions, and measurement configurations used in the study |
| Interpretive limitations | Associations supported by current evidence and aspects that cannot yet be determined |

This table is an editorial connection checklist, not a unified data-interface standard, and it does not provide universal sampling parameters or sensor-selection rules. Specific acquisition configurations are covered by R-09, signal quality and artifact handling are left to R-10, and observability of neural information and signal-source attribution are left to P-01 for in-depth synthesis.

## Current Understanding and Boundaries of Application

This topic clarifies that S1 assumes the responsibility in the knowledge system for systematically explaining tasks, neural representations, and signal objects. Actual signal-formation mechanisms, task associations, observability, and decoding potential still require support from reviewed foundational nodes and corresponding experimental materials.

Formal curation needs to distinguish neural activity, actual measurements, analytical results, and subsequent model outputs, and to retain signal definitions, tasks, and recording conditions; statistical associations in a particular experiment must not be generalized into universal neural mechanisms. This draft does not offer conclusions about signal performance or decodability.

## Foundation Nodes and Further Reading

The following are candidate dependencies designated by the Blueprint; the actual node texts and review status have not yet been verified.

| Candidate group | Knowledge content it is intended to cover |
| --- | --- |
| F/C02 neurons and electrophysiology | C-010 through C-019: physiological sources and population activity |
| F/C03 brain regions and functional organization | C-020 through C-029, C-121: functional and anatomical background |
| F/C04 neural representation and cognitive behavior | C-030 through C-044, C-122: tasks, representations, and states |
| F/G01 recording scales of neural electrical activity | G-001 through G-008: electrophysiological signal objects |
| F/G02 rhythms and frequency bands | G-009 through G-016: rhythms and event-related modulation |
| F/G03 event-related and evoked signals | G-017 through G-027, G-041: event- and stimulus-related signals |
| F/G04 magnetic, hemodynamic, and optical signals | G-028 through G-033: other objects of observation and extended signals |

Directions for further reading: R-02 Generation of neural electrical activity and multi-scale recording; R-03 Foundations of neural representations of movement, speech, and sensation; R-09 [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/S2 Systematic Review of BCI Acquisition and Hardware Systems|S2 Systematic Review of BCI Acquisition and Hardware Systems]]; D-02 Comparison of electrical, magnetic, optical, hemodynamic, and ultrasound acquisition technologies; D-05 Comparison of SUA, MUA, LFP, ECoG, and EEG signals; P-01 Observability of neural information and signal-source attribution. The candidate navigation entry is N/S1, to be connected after formal review.

## References

Editorial basis: BCI Knowledge Base Content Development Master Blueprint v1.0, R-08 and N/S1; Three-Stage Knowledge Organization Principles v1.0; Topic Review Template v0.1; Knowledge Curation Agent Prompt v1.0. No verifiable scientific materials have been obtained; no fabricated citations or formal knowledge links are established.
