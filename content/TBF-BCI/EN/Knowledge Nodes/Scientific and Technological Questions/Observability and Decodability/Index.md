---
publish: true
title: Observability and Decodability
description: Organizes scientific and technological questions around the observable scope of neural information, discrimination of signal sources, intention decoding, online control, and the contribution of neural information.
created: 2026-12-19T06:26:15.726Z
---

# Observability and Decodability

## Group Overview

This group addresses Observability and Decodability in brain–computer interfaces (BCIs), focusing on research questions from measurement of neural activity and signal sources and task representations to intention inference, online control, and language-assisted output. When reading, one should examine separately what information is contained in a recording, whether that information can support inference about target variables, and whether the inference can be used in an actual control task. The emphasis of the group is to clarify the evidence requirements of each of these questions, rather than assuming that all recordable neural information can be reliably decoded.

## Core Knowledge Content

> This page organizes the knowledge scope on the basis of the completed node list (F/Q01, 8 items). The item-by-item introductions and reading points in Knowledge Connections are editorial hints that have not been verified against node main texts; they do not imply that the original nodes already contain the corresponding discussions or research conclusions. Unverified wikilinks are not created for now.

- **What scales of neural information can non-invasive recordings observe?**: concerns the scope of neural information in non-invasive recordings; when reading, distinguish spatial and temporal scales, recording targets, measurement modalities, and the level of information actually verifiable in a study.
- **How does spatial aliasing of neural signals limit observability?**: concerns mixing and separation of signals from different spatial sources, emphasizing measurement conditions, assumptions of spatial models, and verification of the ability to distinguish sources.
- **How can the contributions of brain activity, EMG, and eye movements to decoding be distinguished?**: concerns attribution of decoded information to its source, emphasizing auxiliary physiological recordings, artifact control, control conditions, and changes in decoding performance after removing relevant information.
- **Can neural representations of different tasks be stably discriminated?**: concerns discriminability and repeatability of neural representations across task conditions; when reading, check task definitions, behavioral and stimulus differences, repeated measurements, and independent validation conditions.
- **Under what conditions do neural correlations support intention decoding?**: concerns whether associations between neural activity and intention variables can be used for prediction, emphasizing intention labeling, temporal relationships, confounders, independent testing, and delimitation of the scope of conclusions.
- **Can offline decoding ability translate into online control?**: concerns the relationship between offline prediction results and online closed-loop task performance, emphasizing real-time latency, feedback conditions, error accumulation, user adaptation, and actual task completion.
- **How can spontaneous intention be reliably distinguished from a no-control state?**: concerns detection of control intention and determination of no-control states in asynchronous interaction, emphasizing state labeling, false triggers, missed detections, detection latency, and evaluation conditions during sustained operation.
- **How much information in language-model output comes from neural signals?**: concerns the respective contributions of neural input and language priors in assisted language decoding, emphasizing no-neural-input baselines, neural-input controls, language-model conditions, and output evaluation methods.

## Knowledge Connections

**Measurement scope and information sources.** The three questions on non-invasive recording scale, spatial aliasing, and the contributions of brain activity versus auxiliary physiological activity can be read together, examining respectively what information can be obtained, whether sources can be distinguished, and what information the decoder actually uses; it is advisable not to judge the neural origin of a signal solely from classification results.

**Representation, prediction, and control.** Stable discrimination of task representations and the conditions under which neural correlations support intention decoding emphasize evidence at the level of representation and prediction; offline-to-online control and the distinction between spontaneous intention and no-control states further involve closed-loop interaction and sustained-operation conditions. When reading, clarify whether the object of validation is a statistical association, prediction on independent data, or actual control performance, and avoid substituting one type of evaluation for another.

**Auxiliary information and attribution of contribution.** The question on language-model contribution can be read in contrast with that on physiological-interference contribution; both concern how to identify the information on which output depends, but examine different sources and control conditions. It is advisable to check each piece of evidence against the control experiments, ablation analyses, independent validation, and scope of applicability in the actual nodes; this page does not presuppose any proportion of neural information contribution, decoding ceiling, or general performance conclusion.
