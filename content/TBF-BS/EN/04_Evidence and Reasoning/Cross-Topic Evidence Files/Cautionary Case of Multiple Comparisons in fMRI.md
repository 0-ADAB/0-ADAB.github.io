---
publish: true
type: evidence
title: "Cautionary Case of Multiple Comparisons in fMRI"
axis: Evidence and Reasoning
category: "Cross-Topic Evidence Files"
core: false
description: "The dead-salmon demonstration and two large-scale empirical tests together show that conventional parametric fMRI statistics under uncorrected or cluster-inference thresholds have false-positive rates far above the nominal level; multiple-comparison correction is a necessary part of activation inference, not an optional step."
aliases:
  - Dead Salmon Study
  - Dead salmon study
  - Multiple Comparisons in fMRI
  - Cluster failure
tags:
  - Type/Evidence
  - Layer/Evidence
review_status: needs_review
evidence_type:
  - Methodological empirical test
  - Demonstrative case study
study_design: "Single-participant demonstration + large-scale family-wise error rate simulation based on real resting-state data"
species:
  - Human
methods:
  - Task-based fMRI statistical inference
  - Family-wise error rate simulation
  - Nonparametric permutation test
supports:
  - "fMRI parametric statistics violate nominal error-rate control under cluster inference"
contradicts:
  - "The common practice of assuming 'conventional thresholds plus smoothing are sufficient to control false positives'"
confidence: unassessed
---

# Cautionary Case of Multiple Comparisons in fMRI

> **What was observed:** A dead Atlantic salmon showed significant activation clusters in a "social perspective-taking" task contrast when uncorrected multiple-comparison statistics were used; they disappeared after correction (Bennett et al., 2010, J Serendipitous Unexpected Results). This is not an isolated case: a systematic analysis of 1,484 real resting-state datasets showed that SPM parametric statistics, at a nominal 5% family-wise threshold, yielded actual false-positive rates between 1% and 70% depending on parameter settings (Eklund et al., 2012, NeuroImage); across SPM, FSL, and AFNI and about 3 million random task-group analyses, parametric methods were conservative for voxel-wise inference but **cluster inference was invalid** (Eklund et al., 2016, PNAS).

## Original Study Information

This node brings together one demonstrative study and two methodological empirical tests, all centered on the same question: can conventional fMRI statistical thresholds control the false positives introduced by multiple comparisons?

- **Demonstrative case:** Bennett et al. (2010, J Serendipitous Unexpected Results) administered the same social perspective-taking task used with human participants to a post-mortem Atlantic salmon and compared the results of uncorrected, FWER-corrected, and FDR-corrected statistics. The paper was published in a small open-access journal, has no DOI, and its permanent entry is a PDF on the authors' institutional website; the study won the 2012 Ig Nobel Prize (neuroscience), but the paper itself is a serious methodological argument.
- **SPM8 family-wise error rate test:** Eklund et al. (2012, NeuroImage) used 1,484 real resting-state datasets to estimate the true family-wise error rate in SPM8, with permutation tests on the same datasets as a control.
- **Cross-software cluster inference test:** Eklund et al. (2016, PNAS) compared parametric methods with permutation tests in SPM, FSL, and AFNI using about 3 million random task-group analyses, evaluating voxel-wise and cluster-level inference separately.
- **Methodological recommendation:** Woo et al. (2014, NeuroImage) systematically reviewed the flaws of cluster-size thresholding and offered alternatives.

## Experimental Design and Subjects

| Study | Data and subjects | Core operation | Control condition |
| --- | --- | --- | --- |
| Bennett et al. 2010 | 1 post-mortem Atlantic salmon (single participant) | The same social-picture perspective-taking task as humans; the same data analyzed with uncorrected, FWER, and FDR thresholds | The three statistical criteria on the same data served as mutual controls |
| Eklund et al. 2012 | 1,484 real resting-state fMRI datasets, SPM8 | Analyzed under different repetition times, task designs, and parameter settings to estimate the true family-wise error rate at a nominal 5% threshold | Random permutation tests on the same datasets |
| Eklund et al. 2016 | About 3 million random task-group analyses, real resting-state data | Compared SPM, FSL, and AFNI with nonparametric permutation methods | Parametric vs. nonparametric; voxel-wise vs. cluster inference |
| Woo et al. 2014 | Existing literature and simulations | Evaluated the behavior of cluster-size thresholding inference | Comparison of different thresholds and smoothing settings |

The key point in the design: the Eklund series used **real data** rather than pure simulations, and therefore included the instrument's true noise structure and spatial/temporal autocorrelation; this is what makes it more convincing than earlier simulation studies. The Bennett study, by contrast, was a single-participant demonstration whose role was intuitive illustration; statistically it provides no quantitative estimate of error rates.

## Core Results

**Demonstrative case.** With multiple comparisons uncorrected, the salmon data showed significant activation clusters in the body cavity and spinal cord for the "social" vs. "non-social" contrast; after controlling the family-wise error rate (FWER) and false discovery rate (FDR), no significant voxels remained even under relaxed thresholds (Bennett et al., 2010, J Serendipitous Unexpected Results). The authors pointed out on this basis that a typical fMRI volume contains about 130,000 voxels, so without multiple-comparison correction the probability of at least one false positive is nearly certain, and relying on conventional statistical thresholds is not an effective form of multiple-comparison control.

**Systematic test in SPM8.** At a nominal 5% family-wise threshold, the proportion of the 1,484 datasets with significant activity ranged from 1% to 70% depending on repetition time, task design, and parameter settings; with random permutation tests on the same data it was 1%–19% (Eklund et al., 2012, NeuroImage). The authors attributed the high error rates to SPM's global AR(1) autocorrelation correction failing to capture the residual spectrum, especially at short repetition times; they also explicitly stated that this conclusion **cannot be generalized to parametric fMRI analysis in general**, since other software may give different results.

**Cross-software and cluster inference.** At a nominal 5% family-wise error rate, the parametric methods in all three mainstream packages were conservative for voxel-wise inference but **invalid** for cluster inference; the main cause was that the spatial autocorrelation function did not match the assumed Gaussian shape. By contrast, nonparametric permutation tests were close to the nominal level for both voxel-wise and cluster inference (Eklund et al., 2016, PNAS). Woo et al. (2014, NeuroImage) further explained the systematic flaws of cluster-size thresholding and more robust alternatives.

## Which Scientific Claims Does This Bear On?

- **'A certain brain region is significantly activated in a certain task':** the statistical basis of such claims is exactly what these tests examine; when multiple-comparison handling is not reported, such claims should be treated as **evidence strength unknown**.
- **'Cluster inference thresholds are sufficient to control false positives':** directly refuted by Eklund et al. (2016, PNAS), **weakened by evidence**.
- **'Multiple-comparison correction destroys real effects':** a common concern about correction; the Eklund series shows that uncorrected false-positive rates far exceed the nominal level, so the cost of correction must be compared with the cost of not correcting on the same scale.

## Evidence Quality

- **Complementary evidence types.** Bennett et al. (2010, J Serendipitous Unexpected Results) provide an intuitive demonstration, Eklund et al. (2012, NeuroImage; 2016, PNAS) provide large-scale quantitative tests based on real data, and Woo et al. (2014, NeuroImage) provide methodological recommendations.
- **Simulations rather than measurements of the published literature.** All three tests used controlled data to estimate error rates and did not rely on sampling published papers; this avoids publication bias, but the cost is that **"how many conclusions in the published fMRI literature are false positives" was not directly measured**.
- **Software- and version-specific.** The quantitative conclusions of Eklund et al. (2012, NeuroImage) apply to a specific version and default settings of SPM8; Eklund et al. (2016, PNAS) extended this to three packages but still to specific versions. Behavior after software updates needs to be reassessed.
- **Permutation tests are not a cure-all.** Eklund et al. (2016, PNAS) found permutation methods close to the nominal level in the settings tested, but implementation details of permutation tests (exchangeability assumptions, variance smoothing) can themselves introduce problems, which the paper discusses explicitly.

## What Cannot Be Concluded?

1. **Cannot conclude that fMRI findings are generally false.** The tests above estimated **the behavior of statistical thresholds**, not the proportion of true findings in the published literature; uncorrected studies may produce false positives but may also report real effects.
2. **Cannot conclude that multiple-comparison correction is a sufficient condition.** Correction addresses only multiple comparisons as one source of error; analytic pipeline flexibility, non-independent analyses, circular inference, and other problems exist independently (see "[[TBF-BS/EN/04_Evidence and Reasoning/Cross-Topic Evidence Files/NARPS Multi-Team Neuroimaging Replication Study|NARPS Multi-Team Neuroimaging Replication Study]].md" in this directory and the published node "[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]").
3. **The playful nature of a demonstrative study must not be taken as a reason to dismiss its evidence as weak, nor conversely as a reason to trust it.** The force of Bennett et al. (2010, J Serendipitous Unexpected Results) comes from independent quantitative verification by the Eklund series, not from the salmon itself.
4. **Specific numbers cannot be applied across software or versions.** The 1%–70% figure is an estimate for specific SPM8 settings; citations must state the software, version, and parameter conditions at the same time (Eklund et al., 2012, NeuroImage).

## Related Nodes

- [[TBF-BS/EN/04_Evidence and Reasoning/04_Evidence and Reasoning|Evidence and Reasoning Axis]]: the place of evidence quality and inference boundaries in the overall framework.
- [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]: multiple comparisons is one mechanism by which analytic flexibility produces false positives; both are discussed generally at the "[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]" node.
- [[TBF-BS/EN/03_Methods and Models/03_Methods and Models|Methods and Models Axis]]: inference boundaries of functional MRI and data-analysis methods.

## Key Literature and Resources

**Editorial note:** Main-text citations uniformly follow the "author—year—journal abbreviation" format: parenthetical citations are written as `(Author et al., Year, Journal)`, and narrative citations as "Author et al. (Year, Journal)". Three or more authors use `et al.`, two authors use `&`, and a single author uses the surname alone. The table below is sorted by publication year, and the "In-text citation" column gives the corresponding parenthetical form. Bibliographic metadata were checked entry by entry against Crossref; entries without a DOI are given a permanent institutional entry and marked as awaiting manual verification. Literature is current through October 2026.

| In-text citation | Authors, year, and paper title | Journal/volume/pages | DOI/permanent entry | Nature of evidence | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bennett et al., 2010, J Serendipitous Unexpected Results) | Bennett CM; Baird AA; Miller MB; Wolford GL (2010). Neural correlates of interspecies perspective taking in the post-mortem Atlantic salmon: An argument for proper multiple comparisons correction | J Serendipitous Unexpected Results 1(1), 1–5 | [Original entry](http://prefrontal.org/files/papers/Bennett-Salmon-2010.pdf) (the journal has no DOI; the entry is the authors' institutional website) | Demonstrative study, single participant (post-mortem salmon) | Intuitively showed that uncorrected statistics can produce significant clusters in an object with no neural activity; provides no quantitative estimate of error rates. |
| (Eklund et al., 2012, NeuroImage) | Eklund A; Nichols TE; Knutsson H (2012). Does parametric fMRI analysis with SPM yield valid results? An empirical study of 1484 rest datasets | NeuroImage 61(3), 565–578 | [Original entry](https://doi.org/10.1016/j.neuroimage.2012.03.093) | Methodological empirical test based on real data | At a nominal 5% threshold the actual false-positive rate was 1%–70%; conclusions limited to a specific SPM8 version and settings. |
| (Woo et al., 2014, NeuroImage) | Woo CW; Krishnan A; Wager TD (2014). Cluster-extent based thresholding in fMRI analyses: Pitfalls and recommendations | NeuroImage 91, 412–419 | [Original entry](https://doi.org/10.1016/j.neuroimage.2013.12.058) | Methodological analysis and recommendations | Reviewed the systematic flaws of cluster-size thresholding and offered alternatives; methodological advice, not new data. |
| (Eklund et al., 2016, PNAS) | Eklund A; Andersson M; Josephson C; Johannesson M; Knutsson H (2016). Cluster failure: Why fMRI inferences for spatial extent have inflated false-positive rates | PNAS 113(28), 7900–7905 | [Original entry](https://doi.org/10.1073/pnas.1602413113) | Methodological empirical test, about 3 million random group analyses | Parametric methods conservative for voxel-wise inference but invalid for cluster inference; permutation tests close to nominal level; specific software versions. |
