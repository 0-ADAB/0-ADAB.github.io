---
publish: true
type: topic_review
title: "Generation of Neural Electrical Activity and Multi-Scale Recording"
description: "Organizes a structural review draft around the physiological sources of neural electrical activity, population activity, measurement locations, and different recording scales."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Generation of Neural Electrical Activity and Multi-Scale Recording

> **Topic introduction:** Starting from the electrophysiological foundations of neural cells, this topic is planned to progressively organize neural population activity, extracellular measurements, and neural electrical signals at different spatial scales, helping readers understand the sources of signals recorded by BCIs and the boundaries of their interpretation.
>
> **Evidence boundary:** This is currently a structural review draft. Topic scope and candidate-dependency mapping have been completed according to the master blueprint; reviewed foundational node main text and original evidence have not yet been obtained. All listed mechanistic relations are reading questions pending verification.

## Topic Scope and Reading Objectives

This topic focuses on the process of understanding neural electrical activity from its physiological sources to recorded signals, mainly answering: what basic physiological processes does neural electrical activity involve? How are the sources of recorded signals related to measurement conditions? How should observed objects at different scales be understood?

The topic does not expand on specific electrode design, amplification/sampling, and filtering workflows, does not undertake performance rankings of recording techniques, and does not comprehensively discuss non-electrophysiological measurement methods.

## Foundational Knowledge Needed for Understanding

Before reading, concepts such as neurons and glial cells, membrane potential, action potentials, synaptic transmission, population activity, measurement physics, and spatial organization of brain regions are planned to be introduced. This knowledge should remain in the respective foundational nodes; this topic organizes only the explanations necessary for understanding signal sources.

Definitions and conditions of application for each concept must be inherited from the reviewed main text of F/C02, F/C03, and F/C05.

## Topic Organization Framework

A reading order is adopted: "cellular electrophysiology → neural population activity → measurement process → recording scales → signal interpretation." This order is an editorial framework for the topic and does not imply a simple additive or fixed conversion relation among different classes of recorded signals.

## Core Professional Content

### 1. Cellular Basis of Neural Electrical Activity

Knowledge of resting membrane potential, action potentials, synaptic transmission, and postsynaptic potentials is organized first. Formal main text needs to distinguish the object described by each concept, the conditions under which it occurs, and its relation to actually observed signals.

C-010 to C-014 are planned as core dependencies. Specific ionic mechanisms, quantitative parameters, and potential-change processes must be verified from original sources; this draft does not supplement mechanism details for which evidence has not been obtained.

### 2. From Cellular Activity to Neural Population Activity

This section is planned to organize neural population activity, neural oscillations, synchrony, and phase coupling as background for understanding multi-scale observations, and to discuss how to distinguish physiological sources, descriptions of population activity, and representations in signal analysis.

The key is to verify which physiological processes can explain observed results under specific recording conditions, and which associations are interpretations specific to a given study. C-015, C-016, C-017, and related signal nodes are planned dependencies.

### 3. Relation between Neural Activity and Measurement

This section is organized around four questions: measurement object, recording location, medium, and reference conditions. The main text should explain what the measured value in a study actually describes, and retain the recording configuration that affects interpretation.

Necessary principles are planned to be drawn from F/C05 Measurement Physics and Materials, and spatial anatomical background from F/C03. Specific propagation, source, and measurement relations are to be expanded only after verification.

### 4. Organization of Multi-Scale Neural Electrical Signals

| Candidate observed object | Core question this topic plans to explain | Candidate nodes |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Recording Scales of Neural Electrical Activity/Single-Unit Activity (SUA)\|Single-Unit Activity (SUA)]] and [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Recording Scales of Neural Electrical Activity/Multi-Unit Activity (MUA)\|Multi-Unit Activity (MUA)]] | How are single-unit and multi-unit signals defined, and what are the recording and identification conditions? | G-001, G-002 |
| [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Recording Scales of Neural Electrical Activity/Extracellular Local Field Potential (LFP)\|Extracellular Local Field Potential (LFP)]] | How do the sources and recording conditions of field potentials affect interpretation? | G-003 |
| Electrocorticography (ECoG) | How should recording location and signal sources be described? | G-004 |
| Scalp [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] (EEG) | How is the relation between scalp measurements and brain-activity sources interpreted? | G-005 |
| Deep and Stereoelectroencephalography (SEEG), endovascular recording | How do anatomical locations correspond to recorded objects? | G-006, G-007 |
| Direct current and slow cortical potentials (SCP) | How must the temporal characteristics and recording conditions of the signal be delimited? | G-008 |

This table is a candidate content mapping, not a technical performance comparison table. Specific comparison conditions and evidence for SUA, MUA, LFP, ECoG, and EEG are handled separately by the D-05 technical comparison.

### 5. Rhythms, Frequency Bands, and Signal Interpretation

Signal objects such as delta, theta, alpha, mu, beta, gamma, high-gamma activity, and event-related desynchronization/synchronization (ERD/ERS) are planned to be introduced from F/G02.

Formal main text needs to separately explain the definition of a frequency band or event-related representation, applicable signals, analysis conditions, and limits of physiological interpretation, avoiding equating a band name directly with a unique neural function or signal source.

## Current Understanding and Applicability Boundaries

The organizational focus of this topic is to connect physiological sources with observed objects. Which cross-scale relations can actually be established, and how specific signals and their spatiotemporal characteristics are interpreted, must depend on reviewed scientific materials and recording conditions. No formal conclusions on these relations can be given at present, and gaps in the knowledge base must not be treated as research gaps in the scientific field.

## Foundation Nodes and Further Reading

The following are only candidate dependencies in the master blueprint; node existence, main text, and review status have not been verified.

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/C02 Neural Cells and Electrophysiology | C-010 to C-017: cellular electrical activity, population activity, oscillations, and synchrony |
| F/C03 Brain Regions and Functional Organization | Recorded objects and anatomical background |
| F/C05 Measurement Physics and Materials | Observation process, physical measurement conditions, and interpretation limits |
| F/G01 Recording Scales of Neural Electrical Activity | G-001 to G-008: definitions and sources of each recorded object |
| F/G02 Rhythms and Frequency Bands | G-009 to G-016: rhythms, frequency bands, and event-related modulation |

Further reading directions: D-05 Comparison of SUA, MUA, LFP, ECoG, and EEG Signals; R-03 Neural Representation Foundations of Movement, Speech, and Sensation; R-08 [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review|Systematic Review]] of S1 Neural Signals and Neural Foundations. Unverified bidirectional links are not established for now.

## References

Editorial basis for this draft: R-02 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1. No verifiable scientific sources have been obtained, so no fabricated citations or blank reference table are generated.
