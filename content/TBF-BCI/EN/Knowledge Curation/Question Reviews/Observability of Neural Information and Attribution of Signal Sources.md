---
publish: true
type: question_review
title: "Observability of Neural Information and Attribution of Signal Sources"
description: "Organizes research questions and evidence boundaries around measurable neural information, measurement scale, signal mixing, auxiliary signals, and source attribution in BCIs."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Observability of Neural Information and Attribution of Signal Sources

> **Overall question:** Under what conditions can signals recorded by a BCI support knowledge of neural activity, and how can one determine which signal source the information used by a decoder comes from?
>
> **Draft status:** This is a structural review draft. Current inputs are the construction master blueprint, methodology, Agent norms, and curation template; they do not include reviewed Foundation node main text or original scientific evidence. What follows is a problem organization and scope awaiting verification—not verified research conclusions.

## Question Background and Scope

This article centers on signal observation and source attribution in BCI research, discussing measurement objects, recording scales, spatial mixing, contributions from non-brain sources, and interpretation boundaries. It does not rank acquisition technologies overall, nor does it treat source attribution and the validity of intention decoding as the same problem. Discussion of decoding and language models is left to P-02.

## Sub-Questions and Organizational Framework

The table below is an editorial framework. Numbers and candidate knowledge objects come from the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and do not indicate that the corresponding nodes have been built or passed review.

| Sub-question | Content to be understood | Existing Foundation nodes or coverage status |
| --- | --- | --- |
| What neural information can a recording observe? | Clarify recording object, physical quantity, anatomical location, and spatiotemporal scale. | Candidate dependencies: Q-001; C-123; G-001 to G-007; G-028 to G-031; main text and review status to be verified |
| How does spatial mixing limit source identification? | Discuss the relation between observations and source activity and conditions for identifiability. | Candidate dependencies: Q-002; C-045; C-072; main text and review status to be verified |
| How can brain activity be distinguished from auxiliary and artifact signals? | Identify contributions of eye movement, EMG, and other physiological signals, and verification methods. | Candidate dependencies: Q-003; G-034 to G-040; M-140; main text and review status to be verified |
| What interpretations can correlation support? | Distinguish evidence requirements for signal correlation, source attribution, and causal explanation. | Candidate dependencies: Q-005; C-067; C-072; main text and review status to be verified |

## Existing Research on Each Sub-Question

This section reserves evidence-organization scope for each sub-question. Since reviewed nodes and original studies have not been obtained, no research results or scientific explanations are formed at this stage.

### Measurement Objects and Observable Scales

Organize separately the physical quantities, interface locations, and actual research conditions corresponding to electrical, magnetic, hemodynamic, and other recording objects, distinguishing instrument measurements from literature interpretations of neural sources. For non-invasive recordings, focus on verifying the observable scale involved in Q-001; do not presuppose that a given technique can directly identify specific neurons or cognitive content.

### Spatial Mixing and Source Identification

Centered on Q-002, organize studies of source identification under different measurement conditions. Evidence organization should distinguish observed signals, model-estimated sources, and independently verified sources. Where a study reports only localization results, retain its model conditions and verification scope, and do not give a judgment of source uniqueness in advance.

### Contributions of Brain-Derived Information and Non-Brain Signals

Centered on Q-003, examine separately whether a study simultaneously records electrooculography, electromyography, or other auxiliary signals, whether it reports exclusion of confounders, and what attribution those exclusion results specifically support. Distinguish intentional use of auxiliary signals in hybrid interfaces from potential confounding in interpreting brain-source decoding.

### From Correlation to Source Explanation

Centered on Q-005 and related statistical concepts, organize how studies define target neural information and which experimental results support their source explanations. Examine correlation, predictive performance, and causal evidence separately; do not automatically treat any one of them as the basis for the others.

## Existing Responses and Validation Results

Research approaches to be organized include source localization, simultaneous recording of auxiliary signals, confounder exclusion, and controlled validation. At this stage, corresponding node main text and original studies have not been obtained, so unverified effectiveness results are not listed and no technology-selection advice is proposed.

## Evidence Synthesis and Cross-Question Relations

This article organizes measurement scale, source identification, confounder control, and interpretation boundaries in parallel. Formal synthesis must verify measurement objects, recording locations, tasks, and validation methods in each study, distinguishing results that directly support source attribution from results that support only predictive correlation. This framework is an editorial arrangement and does not represent verified cross-question causal relations.

## Relatively Sound Overall Understanding at Present

Existing inputs support only defining the overall question and organizational scope. They cannot yet answer which neural sources different recording techniques can reliably identify, nor determine the actual contribution of auxiliary signals to specific decoding results. A conditional overall understanding requires corresponding reviewed nodes and evidence.

## Unresolved Questions and Knowledge Gaps

Current gaps involve measurement physics, definitions of recorded signals, observability and identifiability, auxiliary-signal contributions, and attribution verification. Actual Foundation node main text, review records, and scientific sources have not been obtained, so the degree of coverage in this knowledge base cannot be assessed, still less can these problems be identified as gaps in field research.

## Foundation Nodes and Further Reading

Candidate dependency ranges specified by the master blueprint: F/C05 Measurement Physics and Materials; F/C06 Signal and Statistical Foundations; F/G01 Recording Scales of Neural Electrical Activity; F/G04 Magnetic, Hemodynamic and Optical Signals; F/G05 Auxiliary Physiological and Artifact Signals; F/Q01 Observability and Decodability.

The above ranges serve only for subsequent node selection; actual filenames, main text, and human-review status have not been confirmed, so no Obsidian bidirectional links are established and candidate nodes are not treated as completed reading entries.

## 关键文献与资料

No original sources actually obtained and verified to support this article's scientific statements are available, so no blank reference table or fabricated citations are generated. The question scope and editorial organization are based on the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the _Three-Stage Knowledge Organization Principles v1.0_; main-text structure follows _BCI\_Template\_question\_review\_v0.1_. These construction documents are not scientific evidence.
