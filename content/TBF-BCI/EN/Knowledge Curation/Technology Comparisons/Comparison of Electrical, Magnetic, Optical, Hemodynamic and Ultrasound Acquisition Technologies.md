---
publish: true
type: technical_comparison
title: "Comparison of Electrical, Magnetic, Optical, Hemodynamic and Ultrasound Acquisition Technologies"
description: "Organizes a comparison of multiple brain-signal acquisition technologies around the measured physical quantity, neural activity representation, acquisition conditions, spatiotemporal scales, and task constraints; currently a structural review draft awaiting supporting foundation knowledge and evidence."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Comparison of Electrical, Magnetic, Optical, Hemodynamic and Ultrasound Acquisition Technologies

> **Comparison objective:** On the basis of a clear specification of the physical quantities measured by each technology, the grounds linking them to neural activity, and actual task conditions, to understand the observational information that different acquisition technologies can provide and their limitations.
>
> [!warning] Draft status
> This draft is organized according to D-02 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Foundation node text, human review records, and original scientific evidence have not yet been obtained, so specific measurement principles, spatiotemporal resolution values, or technology performance conclusions are not provided for now.

## Comparison Scope and Objects

This topic organizes content according to the five candidate acquisition directions listed in the Master Blueprint: electrical, magnetic, optical, hemodynamic, and ultrasound. This division is intended for curation and reading; it does not presuppose that the five directions are technology categories whose physical principles are entirely mutually exclusive.

The formal text must explain, for each specific implementation separately, the measured physical quantity, the actual sensing principle, the neural or physiological process represented, and how the relevant information is used for brain–computer interface (Brain–Computer Interface, BCI) tasks.

Among these, the specific assignment of optical measurements, hemodynamic-related measurements, and ultrasound technology needs to be determined on the basis of actual implementations and the definitions in the literature. If a technology involves multiple candidate directions, it is described according to its explicit measurement object and implementation conditions, without being counted repeatedly as different independent technologies. Purely diagnostic imaging and technologies without a clear relationship to brain-information interaction are not the main subject of this topic.

This note compares acquisition directions and their task constraints; details of the recording scales of electrophysiological signals are organized under D-05, and specific sensor materials and device structures are covered by the corresponding foundation nodes.

## Comparison Conditions and Evaluation Criteria

| Comparison dimension | Conditions that the formal text needs to specify |
| --- | --- |
| Measured physical quantity | Actual observable, unit of measurement, sensing mechanism, and reference conditions |
| Neural activity representation | Relationship between the observable and the target neural or physiological process, and the evidence |
| Temporal scale | Separate definitions of sampling interval, measurement response, and system latency |
| Spatial scale | Definition and validation method of sensing coverage, localization, or resolving capability |
| Acquisition and deployment | Device configuration, operating environment, human-subject conditions, and the specific usage protocol |
| Interference and signal quality | Sources of interference, signal-quality metrics, and corresponding control conditions |
| BCI task validation | Task goal, input data, model, output, and validation protocol |
| Safety and boundaries of applicability | Safety constraints involved in the specific implementation and the scope of application of the study |

The above is a proposed comparison framework; it does not imply that different technologies can be evaluated by the same criteria across all dimensions.

The formal text should record instrument sampling parameters, actual measurement capability, and end-to-end BCI task performance separately. Where spatial resolution, temporal resolution, response time, or latency is involved, the definitions in the original text must be verified; direct comparison must not be made merely because the units are the same.

## Core Technical Comparison

| Candidate acquisition direction | Observables and technical conditions to be verified | Tasks and limitations to be verified | Evidence status in this round |
| --- | --- | --- | --- |
| Electrical | Actual electrical quantities measured, interface location, referencing method, and recording configuration | Task-related signals, interference control, and evaluation conditions | Source not yet obtained |
| Magnetic | Actual magnetic quantities measured, sensor type, measurement environment, and localization method | Signal quality, equipment conditions, and task validation | Source not yet obtained |
| Optical | Optical quantities measured, sensing mechanism, measurement location, and observed object | Basis for validating the relevant physiological or neural representation | Source not yet obtained |
| Hemodynamic | Hemodynamic or related physiological indicator used, specific measurement method, and temporal definition | Conditions under which the observed indicator corresponds to the task goal | Source not yet obtained |
| Ultrasound | Actual ultrasound measurement mechanism, measurement object, configuration, and output metrics | BCI-related validation, usage conditions, and safety restrictions | Source not yet obtained |

This table is an index of verification objects for the five directions, not a table of actual performance comparisons. The formal technical comparison table needs to be filled in after the specific technologies and metric definitions have been confirmed.

### Measured Physical Quantities and Neural Activity Representation

The formal version should explain item by item what the sensor actually records, and on what evidence the study links the observations to neural activity, cognitive states, or behavioral tasks. For intermediate physiological mechanisms between the observable and the target neural process, the corresponding sources and conditions of applicability should be retained.

The name of an observable must not be used directly in place of an explanation of the source of the neural information, nor may it be inferred, without sources, that a type of acquisition technology can measure specific cognitive content.

### Temporal Scale, Spatial Scale, and Measurement Conditions

This section proposes to compile descriptions of the temporal and spatial scales of each technology, without presetting fixed values or a technology ranking. Formal comparisons should specify the particular device, measurement configuration, evaluation method, and the original study's definition of each metric.

If different measurement metrics cannot be harmonized, they should be explained item by item, rather than forcibly combined into a single "resolution" metric.

### Device Deployment and BCI Task Constraints

This section proposes to record the actual usage environment, device configuration, data-processing conditions, and task validation results. For exploratory measurement methods, it should be confirmed whether existing studies have actually completed BCI information-interaction validation, and a distinction should be made among measurement feasibility, decoding validation, and complete interactive system implementation.

## Key Studies and Evidence Differences

The formal version should organize sources separately by validation of measurement principles, evidence for neural representation, validation of acquisition performance, and actual BCI task studies.

Cross-technology comparisons need to check whether studies use comparable objects, tasks, signal definitions, evaluation methods, and experimental conditions. For studies that do not adopt a common validation protocol, their observations and limitations may be presented separately, but no overall performance ranking may be directly formed on that basis.

Original materials have not yet been obtained in this round, so direct comparative evidence among the five directions, study results, or the state of application maturity cannot be confirmed.

## Technical Trade-offs and Application Scenarios

It is proposed to compile technology trade-offs explicitly supported by existing sources according to the observational information, response conditions, usage environment, equipment conditions, and safety requirements of the actual task.

Materials on optical, hemodynamic-related, and ultrasound directions need to be checked simultaneously for their direct relevance to BCI. If a study only validates measurement capability or belongs to an adjacent technology, it is not automatically regarded as a validated brain–computer interface system.

This round offers no recommendations on technology routes, nor any unsourced ranking of the spatiotemporal scales, cost, or portability of different acquisition directions.

## Conditional Conclusions and Evidence Gaps

This round has completed the organization of the comparison scope, the verification framework for measurement objects, and the task evaluation conditions.

It remains to obtain the actual acquisition-technology nodes, signal nodes, measurement-principle nodes, and sensor nodes for each direction, together with original evidence capable of supporting neural activity representation and BCI applications. Only after the specific technologies and metric definitions are clarified can a traceable cross-technology comparison be formed.

The current insufficiency of materials must not be used to infer that a given technology has not been studied or lacks application value.

## Foundation Nodes and In-Depth Reading

Candidate foundation dependencies designated by Master Blueprint D-02:

- F/C05: Measurement physics and materials.
- F/G01: Recording scales of neural electrical activity.
- F/G04: Magnetic, hemodynamic, and optical signals.
- F/M01: Brain-signal acquisition and localization.
- F/H03: Non-electrophysiological sensors.

Related navigation topics are N/T02, N/T03, and N/S1; related curation candidates include D-05 [[TBF-BCI/EN/Knowledge Curation/Technology Comparisons/Comparison of SUA, MUA, LFP, ECoG and EEG Signals|Comparison of SUA, MUA, LFP, ECoG and EEG Signals]] and R-06 Physical Measurement and Material Foundations of Brain–Computer Interfaces.

Actual file names and review status have not been verified; the above is only a candidate sourcing and reading scope, and no formal wikilinks are established.

## References

This round has not yet obtained scientific sources supporting the measurement principles, performance, or task conclusions of the various technologies, so no table of scientific references is listed for now.

The editorial scope is based on D-02 and the inclusion boundaries of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; the organizational specifications are based on the _Three-Stage Knowledge Organization Principles v1.0_ and the _BCI Technical Comparison Template v0.1_. The project documents above do not constitute scientific evidence for the technology comparison.
