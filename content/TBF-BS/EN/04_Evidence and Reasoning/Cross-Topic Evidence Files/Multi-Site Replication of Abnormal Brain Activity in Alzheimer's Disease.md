---
publish: true
type: evidence
title: "Multi-Site Replication of Abnormal Brain Activity in Alzheimer's Disease"
axis: Evidence and Reasoning
category: "Cross-Topic Evidence Files"
core: false
description: "Grab-AD pooled resting-state fMRI from 688 individuals across 6 sites: reduced activity in the default network, basal ganglia, and cingulate cortex in Alzheimer's disease, with increased activity in prefrontal cortex and hippocampus; under leave-one-site-out cross-validation, diagnostic classification AUC 0.85 and MMSE prediction r=0.56."
aliases:
  - Grab-AD
  - Multi-Site Study of Brain Activity in Alzheimer's Disease
  - Abnormal Brain Activity in AD
  - Alzheimer's disease functional MRI
tags:
  - Type/Evidence
  - Layer/Evidence
review_status: needs_review
evidence_type:
  - Multi-site observational study
  - Meta-analytic technique
  - Machine learning prediction
study_design: "Multi-site pooled case-control study + leave-one-site-out cross-validation"
species:
  - Human
methods:
  - Resting-state fMRI
  - Seed-based d mapping (SDM) meta-analysis
  - Leave-one-site-out cross-validation
supports:
  - "AD-related functional changes are stably detectable in cross-site pooled samples and correlate with cognitive scores"
contradicts:
  - "The pessimistic interpretation that 'inconsistency across studies of AD brain functional changes makes it unsuitable as an object of study'"
confidence: unassessed
---

# Multi-Site Replication of Abnormal Brain Activity in Alzheimer's Disease

> **What was observed:** Grab-AD pooled resting-state fMRI data from 6 neuroimaging centers, 688 individuals in total (252 AD, 221 mild cognitive impairment, 215 healthy controls), and used meta-analytic techniques to compare group differences: relative to healthy controls, AD showed reduced functional connectivity and local activity in the default network, basal ganglia, and cingulate cortex, and increased connectivity or local activity in prefrontal cortex and hippocampus (significant after Bonferroni correction). Under leave-one-site-out cross-validation, the model's mean AUC for individual diagnostic status was 0.85, and its mean prediction correlation for MMSE clinical scores was 0.56 (Jin et al., 2020, Hum Brain Mapp).

## Original Study Information

This node brings together multi-site pooled studies and their methodological background literature.

- **Core study:** The Grab-AD project by Jin et al. (2020, Hum Brain Mapp), which pooled one of the largest AD resting-state fMRI multi-site databases at the time.
- **Sample-size rationale:** Marek et al. (2022, Nature), based on three large datasets totaling about 50,000 individuals, demonstrated that brain–phenotype association studies require samples on the order of thousands to obtain reproducible effect sizes.
- **[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] constraint:** The meta-analysis by Noble et al. (2019, NeuroImage) gives a mean test–retest reliability of ICC = 0.29 for a single functional connection, setting an upper bound on any individual-level prediction.

## Experimental Design and Subjects

**Data and grouping.** 6 centers, 252 AD, 221 MCI, 215 healthy controls; resting-state fMRI as the main modality, supplemented by clinical scores (MMSE) and amyloid burden indices in a subset of participants (Jin et al., 2020, Hum Brain Mapp).

**Analysis methods.** Meta-analytic techniques such as seed-based d mapping (SDM) were used to compare data across centers in a unified way, mitigating the reporting heterogeneity of single-center studies; machine learning models (with features selected from fMRI measures) predicted individual diagnostic status and clinical scores; validation used **leave-one-site-out cross-validation**—holding out one center's data as the test set at a time, directly testing cross-site generalization (Jin et al., 2020, Hum Brain Mapp).

## Core Results

**Direction of group differences.** AD relative to healthy controls: reduced functional connectivity and local activity in the default network, basal ganglia, and cingulate cortex; increased connectivity or local activity in prefrontal cortex and hippocampus; all surviving Bonferroni correction (Jin et al., 2020, Hum Brain Mapp).

**Correlation with clinical measures.** The magnitude of these functional changes correlated with the degree of cognitive impairment and, in some samples, with amyloid burden (Jin et al., 2020, Hum Brain Mapp).

**Individual-level prediction.** Under leave-one-site-out cross-validation, mean AUC for predicting diagnostic status was 0.85, and mean correlation for predicting MMSE was r = 0.56 (p < .0001). This goes a step beyond "the existence of group differences": the model retained predictive power at sites **never included in training** (Jin et al., 2020, Hum Brain Mapp).

**Reading of the methodological background.** Detectability of group differences is directly related to sample size: Marek et al. (2022, Nature) showed that brain–phenotype associations have inflated effect sizes and fail to replicate at conventional sample sizes, stabilizing only at thousands of individuals; the test–retest reliability reported by Noble et al. (2019, NeuroImage) serves as a reminder that the reliability ceiling of a single connection limits any single-scan-based individual prediction.

## Which Scientific Claims Does This Bear On?

- **'There are cross-site replicable functional connectivity changes in AD':** direct evidence from this project, **fairly well established** (limited to the included sites and scanning protocols).
- **'This pattern can serve directly as a clinical diagnostic biomarker':** AUC 0.85 was obtained under leave-one-site-out cross-validation, **promising but not clinically validated**.
- **'Inconsistency across studies means this line of research is hopeless':** multi-site pooling is itself a methodological response to inconsistency, **weakened**.

## Evidence Quality

- **Multi-site design plus site-wise cross-validation is a strength.** Leave-one-site-out validation directly tests generalization across scanners and acquisition pipelines, closer to real-world conditions than internal cross-validation within a single site (Jin et al., 2020, Hum Brain Mapp).
- **But this is a pooling within the same biobank, not an independent replication.** Data from the various centers were coordinated by the project, so scanning parameters, diagnostic procedures, and preprocessing were not fully independent; "cross-site generalization" and "independent replication across studies" are tests of different strength.
- **Diagnostic labels and clinical heterogeneity.** AD diagnosis relied on clinical criteria, and differences in disease duration, comorbidity, and medication among included samples were not fully controlled; all of these factors may enter the predictive model.
- **Predictive accuracy and interpretability.** The models reported predictive performance; which connections drive predictions and whether these correspond to pathological mechanisms are separate questions not addressed by this project.

## What Cannot Be Concluded?

1. **AUC 0.85 must not be treated as clinically usable diagnostic performance.** Leave-one-site-out cross-validation pitted healthy participants against already-diagnosed patients, not early discrimination in a real clinical setting (e.g., AD vs. other types of dementia) (Jin et al., 2020, Hum Brain Mapp).
2. **The pattern of group differences must not be taken as a mechanistic explanation.** "Reduced default-network activity and increased hippocampal activity" is a description of a statistical pattern; it does not distinguish cause from effect, nor is it equivalent to a pathological process.
3. **The model cannot be applied directly across databases.** Both training and validation were within Grab-AD's set of sites; transfer to other acquisition parameters or populations requires new external validation.
4. **This case cannot be used to infer the maturity of neuroimaging biomarkers for other diseases.** This file evaluates only one line of evidence: AD resting-state fMRI.

## Related Nodes

- [[TBF-BS/EN/04_Evidence and Reasoning/04_Evidence and Reasoning|Evidence and Reasoning Axis]]: the place of evidence quality, inference boundaries, and cross-topic evidence files in the overall framework.
- [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]: the place of sample-size thresholds, measurement reliability, and external validation in the overall framework.
- [[TBF-BS/EN/05_Applications and Translation/05_Applications and Translation|Applications and Translation Axis]]: evidence standards and translation boundaries of diagnostic and biomarker nodes.
- [[TBF-BS/EN/01_Scientific Questions/01_Scientific Questions|Scientific Questions Axis]]: how scientific-question nodes on Alzheimer's disease mechanisms should cite this file in the future.

## Key Literature and Resources

**Editorial note:** Main-text citations uniformly follow the "author—year—journal abbreviation" format: parenthetical citations are written as `(Author et al., Year, Journal)`, and narrative citations as "Author et al. (Year, Journal)". Three or more authors use `et al.`, two authors use `&`, and a single author uses the surname alone. The table below is sorted by publication year, and the "In-text citation" column gives the corresponding parenthetical form. Bibliographic metadata were checked entry by entry against Crossref; literature is current through October 2026.

| In-text citation | Authors, year, and paper title | Journal/volume/pages | DOI/permanent entry | Nature of evidence | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Noble et al., 2019, NeuroImage) | Noble S; Scheinost D; Constable RT (2019). A decade of test-retest reliability of functional connectivity: A systematic review and meta-analysis | NeuroImage 203, 116157 | [Original entry](https://doi.org/10.1016/j.neuroimage.2019.116157) | Methodological meta-analysis | Mean test–retest reliability of a single functional connection ICC = 0.29; the reliability ceiling constrains individual-level prediction, not AD-specific evidence. |
| (Jin et al., 2020, Hum Brain Mapp) | Jin D; Wang P; Zalesky A; … Liu Y (2020). Grab-AD: Generalizability and reproducibility of altered brain activity and diagnostic classification in Alzheimer's disease | Hum Brain Mapp 41(12), 3379–3391 | [Original entry](https://doi.org/10.1002/hbm.25023) | Multi-site pooled observational study | 6 sites, 688 individuals; reduced default network/basal ganglia/cingulate activity and increased prefrontal and hippocampal activity in AD; leave-one-site-out validation AUC 0.85, MMSE r = 0.56; pooled within the same biobank, not an independent replication. |
| (Marek et al., 2022, Nature) | Marek S; Tervo-Clemmens B; Calabro FJ; Montez DF; Kay BP; Hatoum AS; … Dosenbach NUF (2022). Reproducible brain-wide association studies require thousands of individuals | Nature 603(7902), 654–660 | [Original entry](https://doi.org/10.1038/s41586-022-04492-9) | Original analysis, sample-size threshold | Three datasets totaling about 50,000 individuals; brain–phenotype associations stable only at thousands; supports the large-sample logic, not AD-specific. |
