---
publish: true
type: technical_comparison
title: "Comparison of EEG Electrodes and Wear Configurations"
description: "Organizes a conditional technical comparison of scalp EEG electrodes by contact method, wear preparation, motion artifacts, repeated placement, and usage burden; currently a structural review draft awaiting foundational knowledge and evidence."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Comparison of EEG Electrodes and Wear Configurations

> **Comparison objective:** With the scalp electroencephalography (EEG) recording task, electrode configuration, and wearing conditions specified, understand the signal acquisition requirements, usage burden, and repeated-recording conditions of different electrodes and wear configurations.
>
> [!warning] Draft status
> This draft is organized according to D-03 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Foundation node text, human review records, and original scientific evidence have not yet been obtained, so no specific impedance, preparation time, artifact level, or decoding performance conclusions are entered.

## Comparison Scope and Objects

This topic is limited to the electrodes and wear configurations involved in scalp electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG) acquisition, focusing on contact, preparation, motion artifacts, and repeated-placement conditions.

The master blueprint lists non-invasive electrophysiological devices, brain signal acquisition and localization, measurement physics and materials, and long-term stability and generalization as candidate material scopes. This note treats the electrode itself and the complete wear configuration as two distinct comparison levels.

The formal version may determine, on the basis of reviewed nodes, whether specific electrode objects such as wet, dry, and semi-dry are included, and specify the source definitions adopted for each name. The above objects are candidate comparison scopes proposed in this draft; they do not imply that the corresponding node construction has been completed, nor do they presuppose a unified classification.

For caps, fixation structures, channel layouts, and other placement configurations, only content related to actual EEG acquisition and user conditions is discussed. Placement method, amplifier configuration, and electrode performance are not treated as directly equivalent, nor is the discussion expanded into a ranking of complete EEG products.

## Comparison Conditions and Evaluation Criteria

| Comparison dimension | Conditions to be specified in the formal text |
| --- | --- |
| Electrode definition and contact method | Electrode category, material, actual contact design, and device model |
| Contact and impedance measurement | Measurement method, frequency, reference conditions, measurement time, and units |
| Preparation and wearing | Preparation steps, channel count, personnel assistance, wearing environment, and timing scope |
| Signal quality | Reference configuration, amplification and acquisition settings, metric definitions, and data-processing conditions |
| Motion artifacts | Motion type, task conditions, artifact identification methods, and evaluation criteria |
| Repeated placement | Relocalization, recording interval, repeated-measurement protocol, and calibration conditions |
| Usage burden | Duration of use, experience evaluation methods, cleaning and maintenance, and subject conditions |
| BCI task performance | Paradigm, algorithm, validation protocol, task metrics, and statistical criteria |

This note intends to record measurement results at the electrode level and overall performance at the wear-configuration level separately. When specific models, channel counts, reference schemes, user conditions, or task protocols are inconsistent, comparability limitations should be stated explicitly.

## Core Technical Comparison

The following are candidate electrode objects and comparison conditions to be verified. Object names and classification boundaries still require confirmation against actual Foundation nodes and sources.

| Comparison dimension | Wet EEG electrodes | Dry EEG electrodes | Semi-dry EEG electrodes | Comparison conditions and limitations |
| --- | --- | --- | --- | --- |
| Contact method and structure | To be verified | To be verified | To be verified | Based on specific devices and source definitions |
| Contact impedance | No source obtained yet | No source obtained yet | No source obtained yet | Unify or state measurement frequency and conditions |
| Preparation and wearing time | No source obtained yet | No source obtained yet | No source obtained yet | Specify channel count, personnel, and timing scope |
| Signal quality | No source obtained yet | No source obtained yet | No source obtained yet | Match to acquisition configuration and evaluation metrics |
| Motion artifacts | No source obtained yet | No source obtained yet | No source obtained yet | Specify motion tasks and detection methods |
| Repeated-placement performance | No source obtained yet | No source obtained yet | No source obtained yet | Specify localization and repeated-recording protocol |
| Usage burden and maintenance | No source obtained yet | No source obtained yet | No source obtained yet | Match to usage period, setting, and population |

This table is for structural review only and does not represent confirmed technical differences.

### Electrode Contact and Measurement Conditions

The formal version should first verify the actual structure, contact method, and experimental conditions of each electrode object, and then organize data on impedance and signal quality. For results on the same device under different test conditions, the corresponding conditions should be retained, and a uniform impedance pass threshold should not be set by the author.

The specific relationship between electrode contact state and recording results can be explained only after directly supporting evidence is obtained.

### Wear Preparation and Complete Acquisition Configuration

This section intends to organize wear-configuration materials by electrode preparation, fixation and localization, reference setup, recording preparation, and post-use cleaning and maintenance.

For preparation time or usage burden, one must confirm which steps the original study counted, how many channels were used, whether researchers assisted, and whether relocalization was included. Results with different timing scopes must not be combined directly for comparison.

### Motion Artifacts and Repeated Placement

The formal version should distinguish study designs for static recording, motion tasks, and repeated-placement experiments, and record how artifacts were identified, how data were rejected, how signal quality was evaluated, and how task validation was performed.

Repeated-placement studies must distinguish measurements within a single recording, recordings after re-wearing, and cross-day recordings. Explanations of the causes of change should come from the actual evidence of the study rather than being inferred directly from electrode category.

## Key Studies and Evidence Differences

This note needs to separately verify measurement studies of electrodes or interfaces, human-factors studies of wear configurations, acquisition studies under motion conditions, and repeated-placement and BCI task-validation studies.

For direct comparison studies, one should record whether the configurations used a common task, matched channel configurations, consistent data processing, and evaluation protocols; for studies evaluated separately, their respective conditions should be retained.

Manufacturer nominal specifications, experimental measurements, subject experience, and actual task performance are different objects of evidence and cannot substitute for one another. No verifiable studies are available in this round, so neither the coverage of direct comparisons nor the consistency across studies can be confirmed.

## Technical Trade-offs and Applicability Scenarios

The formal version intends to organize, by scenario—fixed-environment recording, motion or interaction tasks, repeated use, and other scenarios with actual research support—the applicability conditions of each electrode and wear configuration.

Specific technical trade-offs should address signal-recording requirements, preparation and maintenance conditions, user experience, and actual task outcomes separately. One must not infer that a class of electrodes is better suited to all EEG brain–computer interface tasks solely from a single impedance value, wearing time, or decoding result.

No selection conclusions for specific electrode types or wear configurations can be given at present.

## Conditional Conclusions and Evidence Gaps

This round has clarified the comparison levels of electrode objects versus wear configurations, as well as the four core organizational issues of contact, preparation, motion artifacts, and repeated placement.

The formal comparison still requires verification of actual electrode classifications, device definitions, contact and recording parameters, wearing protocols, artifact evaluation methods, and task-validation evidence. For results without common evaluation conditions, they should be described independently or marked as non-comparable rather than forced into a ranking.

The current insufficiency reflects gaps in this round's knowledge input and evidence verification, not the absence of relevant technologies or direct comparison studies in the field.

## Foundation Nodes and Further Reading

Candidate foundational dependencies designated by master blueprint D-03:

- F/C05: Measurement physics and materials.
- F/H01: Non-invasive electrophysiological devices.
- F/M01: Brain signal acquisition and localization.
- F/Q02: Long-term stability and generalization.

Related navigation topics are N/S2, N/T08, and N/E04; related curation candidates include R-09, [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/S2 Systematic Review of BCI Acquisition and Hardware Systems|S2 Systematic Review of BCI Acquisition and Hardware Systems]], and R-16, [[TBF-BCI/EN/Knowledge Curation/Topic Reviews/EEG Brain-Computer Interface Systems and Typical Paradigms|EEG Brain-Computer Interface Systems and Typical Paradigms]].

The actual node files, review status, and corresponding sources have not been verified; the above are only candidate dependencies and reading scopes, and no formal Obsidian wikilinks are created.

## References

No scientific materials actually supporting electrode performance, wearing differences, or usage conditions were obtained in this round, so no scientific reference table is listed.

Editorial scope is based on D-03 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; organizational standards are based on the _Three-Stage Knowledge Organization Principles v1.0_ and the _BCI Technical Comparison Template v0.1_. These project documents define the curation scope and evidence requirements and do not constitute scientific evidence for electrode technology comparisons.
