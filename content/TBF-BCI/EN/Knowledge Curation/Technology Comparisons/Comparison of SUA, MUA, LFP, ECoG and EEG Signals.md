---
publish: true
type: technical_comparison
title: "Comparison of SUA, MUA, LFP, ECoG and EEG Signals"
description: "Establishes a technical comparison around recording scales of neural electrical activity, signal characterization, recording conditions, and evaluation criteria; currently a structural review draft awaiting foundational knowledge and evidence."
aliases: []
review_status: draft
agent: GPT-6.2
---

# SUA, MUA, LFP, ECoG and EEG Signals Compared

> **Comparison objective:** With the recorded object, recording location, signal definitions, and application tasks specified, understand the differences among observed objects of neural electrical activity and what conditional comparisons those differences can support.
>
> [!warning] Draft status
> This draft is organized according to D-05 of the _Construction Master Blueprint_ and the technical comparison template. Foundation node text, human review records, and original scientific evidence have not yet been obtained, so no specific signal properties, performance values, or technical superiority conclusions are entered.

## Comparison Scope and Objects

The objects compared in this topic are single-unit activity (Single-unit Activity, SUA), multi-unit activity (Multi-unit Activity, MUA), local field potential ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Local Field Potential|Local Field Potential]], LFP), electrocorticography (Electrocorticography, ECoG), and scalp electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG).

The above names are candidate knowledge objects and common acronym expansions in the project; their strict definitions, recording methods, and scopes of applicability must still be determined on the basis of reviewed nodes and original sources.

This topic is organized around the observed objects of neural electrical activity. Specific electrode materials, device models, implantation routes, and system products are included only when explaining recording conditions; objects at different technical levels are not ranked directly as if they were comparable products.

The central question of the comparison is: for a specified BCI task, what evidence-supported observational information can different recording scales and signal definitions provide? Under what conditions can that information be compared?

## Comparison Conditions and Evaluation Criteria

A formal comparison needs to determine a common task or research question in advance and retain the necessary experimental context for each body of material.

| Condition | Content to be recorded |
| --- | --- |
| Study objects | Species, population, brain region, sample, and research setting |
| Recording conditions | Actual recording location, device, channel configuration, reference setup, and acquisition protocol |
| Signal definition | Source definition of observed object, processing method, and frequency range |
| Temporal and spatial scales | Metric definitions, measurement methods, units, and recording conditions |
| Task and evaluation | Task requirements, model, validation split, evaluation metrics, and statistical criteria |
| Long-term recording | Observation period, repeated-recording conditions, maintenance, and failure definitions |

These are the editorial comparison dimensions intended for this note and do not imply that every signal has been shown to be applicable to all dimensions.

Materials should be handled separately as direct comparisons under the same conditions, side-by-side compilations from different studies, and qualitative comparisons. The formal text needs to specify which form of evidence each conclusion belongs to.

## Core Technical Comparison

At present, only the five comparison objects designated by the blueprint are confirmed. Since no verifiable foundation text or original evidence is available, the table below records what needs to be checked for each object; it is not a table of actual technical parameters.

| Object | Core content to be confirmed | Evidence status this round |
| --- | --- | --- |
| SUA | Identification criteria for single units, recording conditions, and related task metrics | No source obtained yet |
| MUA | Definition of multi-unit activity, detection and aggregation criteria, and recording conditions | No source obtained yet |
| LFP | Source definition of field potentials, frequency range, reference method, and spatial scale | No source obtained yet |
| ECoG | Actual interface location, recording configuration, and measurement criteria for spatial and temporal scales | No source obtained yet |
| EEG | Actual recording location, reference method, interference control, and task evaluation conditions | No source obtained yet |

The formal comparison table intends to use signal definition, recording location, measured physical quantity, spatial scale, temporal scale, acquisition conditions, task performance, and applicability limitations as candidate comparison rows. Whether a given dimension is retained depends on the evidence obtained and its comparability.

Fixed spatial resolution, frequency bands, latency, or accuracy ranges are not entered for now. Missing sources are neither equivalent to the absence of that property in the object nor equivalent to a failure to report relevant results in the research.

## Key Studies and Evidence Differences

The evidence-organization focus of this section includes:

1. Whether a single study compares multiple signal objects under an explicit common task.
2. Whether different studies have consistent tasks, recording conditions, evaluation methods, and statistical criteria.
3. Whether the results support signal characteristics, decoding performance in a specific task, or functional outcomes in an actual system.
4. Whether cited parameters are theoretical descriptions, nominal device specifications, or measured results.

The above research materials have not been obtained, so it is not possible to confirm whether direct comparison studies exist or to judge the consistency of evidence across existing studies.

## Technical Trade-offs and Applicability Scenarios

The formal version should organize, after determining application scenarios and comparison conditions, the recording capabilities, acquisition requirements, signal limitations, and task-related performance explicitly supported by sources.

This draft does not infer that one class of signal is overall superior on the basis of recording location, signal scale, or a single metric. Discussions involving devices, surgery, long-term safety, maintenance, and clinical use should distinguish signal properties from specific implementation conditions.

No applicability recommendations or technology-selection conclusions can be formed at present.

## Conditional Conclusions and Evidence Gaps

This round has completed the definition of comparison objects and evaluation dimensions, but cannot yet answer questions about the actual differences, comparable performance, and technical trade-offs among the five signal classes in specific tasks.

Formal conclusions need to distinguish:

- Results that can be directly compared under common conditions;
- Materials that support only independent descriptions of each object;
- Results whose conditions are inconsistent and therefore cannot yet be compared directly.

The current limitation reflects insufficient materials and foundational knowledge dependencies in this round, not the absence of relevant research in the corresponding fields.

## Foundation Nodes and Further Reading

Candidate dependencies listed under D-05 of the master blueprint:

- F/C02: Neural cells and electrophysiology.
- F/G01: Recording scales of neural electrical activity.
- F/G02: Rhythms and frequency bands.
- F/M01: Brain signal acquisition and localization.
- F/Q01: Observability and decodability.

Candidate further-reading topics are [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/Generation of Neural Electrical Activity and Multi-Scale Recording|Generation of Neural Electrical Activity and Multi-Scale Recording]], and [[TBF-BCI/EN/Knowledge Curation/Question Reviews/Observability of Neural Information and Attribution of Signal Sources|Observability of Neural Information and Attribution of Signal Sources]]. The actual files and review status have not been verified, so no formal wikilinks are generated.

## References

No scientific sources actually supporting comparison conclusions were obtained in this round, so no scientific reference table is listed.

Editorial scope is based on D-05 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; comparison organization requirements are based on the _BCI Technical Comparison Template v0.1_ and the _Three-Stage Knowledge Organization Principles v1.0_. These documents define construction scope and quality requirements and do not constitute scientific evidence for technical comparisons.
