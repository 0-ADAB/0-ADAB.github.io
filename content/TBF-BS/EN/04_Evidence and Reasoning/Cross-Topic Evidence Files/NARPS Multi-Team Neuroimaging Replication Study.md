---
publish: true
type: evidence
title: "NARPS Multi-Team Neuroimaging Replication Study"
axis: Evidence and Reasoning
category: "Cross-Topic Evidence Files"
core: false
description: "70 independent teams analyzed the same fMRI dataset and tested the same 9 a priori hypotheses: no two teams chose exactly the same analysis workflow, hypothesis-testing results diverged considerably, but aggregating across teams in a meta-analysis yielded significant consensus."
aliases:
  - NARPS
  - Neuroimaging Analysis Replication and Prediction Study
  - Multi-Team Neuroimaging Analysis Study
  - 70-Team Study
tags:
  - Type/Evidence
  - Layer/Evidence
review_status: needs_review
evidence_type:
  - Multi-team collaboration study
  - Methodological empirical test
study_design: "Distributed collaboration design with the same dataset, the same set of hypotheses, and independent analysis by multiple teams"
species:
  - Human
methods:
  - Task-based fMRI
  - Multi-team independent analysis
  - Cross-team meta-analysis
  - Prediction market
supports:
  - "Analytic flexibility is sufficient to change the conclusions of hypothesis tests on the same data"
contradicts:
  - "The implicit assumption that 'with the same dataset and the same hypotheses, skilled teams will reach essentially the same results'"
confidence: unassessed
---

# NARPS Multi-Team Neuroimaging Replication Study

> **What was observed:** 70 independent teams analyzed the same task-based fMRI dataset and tested the same 9 a priori hypotheses; **no two teams chose exactly the same analysis workflow**; hypothesis-testing results diverged considerably, and even teams whose intermediate statistical maps were highly correlated could report different conclusions. But aggregating the teams' results in a meta-analysis produced significant consensus on activated regions (Botvinik-Nezer et al., 2020, Nature).

## Original Study Information

This node brings together multi-team analysis studies and their methodological background literature.

- **Core study:** The Neuroimaging Analysis Replication and Prediction Study (NARPS) by Botvinik-Nezer et al. (2020, Nature), in which 70 teams analyzed the same dataset.
- **Early quantification of analytic flexibility:** Carp (2012, Front Neurosci) estimated the number of possible analysis paths for a single fMRI experiment, pointing out that undisclosed choice spaces are themselves a source of false positives.
- **Field agenda document:** Poldrack et al. (2017, Nat Rev Neurosci) proposed an agenda for transparent and reproducible neuroimaging research, anticipating a multi-team collaborative mode of testing.

## Experimental Design and Subjects

**Data and hypotheses.** The project selected a task-based fMRI dataset (108 participants performing a risky-decision-making task) and determined 9 hypotheses to be tested in advance; the data were made available to participating teams. 70 independent teams each completed the analysis independently, including the full chain of preprocessing, first-level modeling, and statistical inference (Botvinik-Nezer et al., 2020, Nature).

**Purpose of the distributed design.** Unlike "one team replicating another team's analysis," the multi-team design simultaneously captures **the space of analysis choices under the same data** and **the impact of these choices on conclusions**. The project also ran a prediction market in which field researchers placed bets on whether each hypothesis would be judged significant.

## Core Results

**Workflow diversity.** No two of the 70 teams used exactly the same analysis workflow; differences spanned preprocessing, motion correction, smoothing, first-level modeling, thresholding, and inference methods, among other steps (Botvinik-Nezer et al., 2020, Nature).

**Divergence of conclusions.** Hypothesis-testing results diverged considerably; differences in reported results were associated with several methodological steps. Notably, even when teams' intermediate statistical maps (activation maps) were highly correlated at the map level, final hypothesis-testing conclusions could still differ—the divergence occurred in the later part of the inference chain (Botvinik-Nezer et al., 2020, Nature).

**Consensus after aggregation.** After aggregating each team's results with meta-analytic methods, significant consensus emerged on activated regions. In other words: divergence was concentrated in "which hypotheses were judged significant," while "which regions are involved in the task" had group-level consensus (Botvinik-Nezer et al., 2020, Nature).

**Systematic bias in peer judgment.** The prediction market showed that field researchers (including those with direct knowledge of the dataset) **overestimated** the likelihood of obtaining significant results (Botvinik-Nezer et al., 2020, Nature).

**Methodological background.** Carp (2012, Front Neurosci) had already pointed out that the number of analysis paths for a single fMRI experiment is enormous; NARPS turned this theoretical concern into an empirical measurement. The agenda document by Poldrack et al. (2017, Nat Rev Neurosci) anticipated the direction of improving verifiability through collaboration and shared workflows.

## Which Scientific Claims Does This Bear On?

- **'fMRI conclusions are sensitive to analysis choices':** direct evidence from this project, **empirically established**.
- **'Divergence means the effect does not exist':** the aggregated consensus refutes this interpretation, **weakened by evidence**.
- **'Field researchers can accurately estimate the likelihood of significance in their own data':** refuted by the prediction market results, **weakened by evidence**.

## Evidence Quality

- **The design directly measured the target quantities.** The space of analysis choices, between-team divergence, and meta-analytic consensus were all available simultaneously, which is impossible in single-team studies (Botvinik-Nezer et al., 2020, Nature).
- **Limitation of a single dataset.** Only one dataset, one type of task (risky decision-making), and one set of acquisition parameters were used; on datasets with different tasks or different signal-to-noise ratios, the magnitude of analytic flexibility's impact may differ.
- **Teams self-selected rather than being randomly assigned.** Each team used its preferred pipeline, so what was measured was variation in "actual field practice," not a uniform sample of "all possible analyses"; the magnitude of divergence is therefore a lower-bound estimate for actual workflows.
- **The data-acquisition side was not tested.** Effects of acquisition parameters, scanners, and participant state were outside the project's scope; multi-site studies (such as the ABCD project) address a different kind of variation (see "[[TBF-BS/EN/04_Evidence and Reasoning/Cross-Topic Evidence Files/ABCD Multi-Site Brain Network Replication|ABCD Multi-Site Brain Network Replication]].md" in this directory).

## What Cannot Be Concluded?

1. **Cannot conclude "fMRI is not reproducible" or "activation conclusions are all false."** Aggregation across teams produced significant consensus; divergence was concentrated in thresholding and inference choices at the hypothesis-testing level (Botvinik-Nezer et al., 2020, Nature).
2. **The magnitude of divergence cannot be extrapolated to other tasks or data.** The single-dataset, single-task design determines the scope of the conclusion.
3. **"No two teams had the same workflow" should be read only as evidence of heterogeneity in the field, nothing more.** It shows that the space of analysis choices is real and actually used; its impact on specific studies must still be assessed case by case.
4. **This cannot be used to deny the value of preregistration, nor to treat preregistration as a sufficient condition.** What this project showed is that analysis choices need to be made explicit and shared; this is complementary to, not mutually exclusive with, preregistration, shared workflows, and multi-team collaboration (Botvinik-Nezer et al., 2020, Nature; Poldrack et al., 2017, Nat Rev Neurosci).

## Related Nodes

- [[TBF-BS/EN/04_Evidence and Reasoning/04_Evidence and Reasoning|Evidence and Reasoning Axis]]: the place of evidence quality, inference boundaries, and cross-topic evidence files in the overall framework.
- [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]: the distinction between computational reproducibility, independent replication, and cross-context generalization; the place of analytic flexibility in the overall framework.
- [[TBF-BS/EN/03_Methods and Models/03_Methods and Models|Methods and Models Axis]]: inference boundaries of functional MRI and data-analysis methods.

**Related file in the same directory (not yet published, so no invalid wikilink is added):** "[[TBF-BS/EN/04_Evidence and Reasoning/Cross-Topic Evidence Files/Cautionary Case of Multiple Comparisons in fMRI|Cautionary Case of Multiple Comparisons in fMRI]].md"—multiple-comparison correction is a specific source within the space of analysis choices and complements this node's evidence on analytic flexibility.

## Key Literature and Resources

**Editorial note:** Main-text citations uniformly follow the "author—year—journal abbreviation" format: parenthetical citations are written as `(Author et al., Year, Journal)`, and narrative citations as "Author et al. (Year, Journal)". Three or more authors use `et al.`, two authors use `&`, and a single author uses the surname alone. The table below is sorted by publication year, and the "In-text citation" column gives the corresponding parenthetical form. Bibliographic metadata were checked entry by entry against Crossref; literature is current through October 2026.

| In-text citation | Authors, year, and paper title | Journal/volume/pages | DOI/permanent entry | Nature of evidence | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Carp, 2012, Front Neurosci) | Carp J (2012). On the plurality of (methodological) worlds: Estimating the analytic flexibility of fMRI experiments | Front Neurosci 6, 149 | [Original entry](https://doi.org/10.3389/fnins.2012.00149) | Methodological analysis | Estimated the number of analysis paths for fMRI experiments; theoretical quantification, with no empirical measurement of team behavior. |
| (Poldrack et al., 2017, Nat Rev Neurosci) | Poldrack RA; Baker CI; Durnez J; Gorgolewski KJ; Matthews PM; Munafò MR; … Yarkoni T (2017). Scanning the horizon: Towards transparent and reproducible neuroimaging research | Nat Rev Neurosci 18(2), 115–126 | [Original entry](https://doi.org/10.1038/nrn.2016.167) | Field agenda review | Proposed a practical agenda for transparent and reproducible neuroimaging; a normative document, not an empirical result. |
| (Botvinik-Nezer et al., 2020, Nature) | Botvinik-Nezer R; Holzmeister F; Camerer CF; Dreber A; Huber J; Johannesson M; … Schonberg T (2020). Variability in the analysis of a single neuroimaging dataset by many teams | Nature 582(7810), 84–88 | [Original entry](https://doi.org/10.1038/s41586-020-2314-9) | Multi-team collaboration study | 70 teams, 9 a priori hypotheses; no two teams had the same workflow; considerable divergence in hypothesis testing but significant consensus on activation after aggregation; single dataset and task. |
