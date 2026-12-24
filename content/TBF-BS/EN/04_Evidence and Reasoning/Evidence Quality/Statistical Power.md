---
publish: true
type: concept
title: "Statistical Power"
axis: Evidence and Reasoning
category: "Evidence Quality"
core: false
description: "Statistical power is the conditional probability that a study can reject the corresponding null hypothesis given a true effect, study design, significance criterion, and test model; its assessment should be carried out jointly with sample size, effect magnitude, error structure, and inferential purpose."
aliases:
  - Test power
  - Statistical test power
  - Statistical power
  - Power analysis
tags:
  - Type/Concept
  - Layer/World
review_status: needs_review
agent: "GPT-6"
---

# Statistical Power

> **One-sentence definition:** **Statistical power** is the probability that a prespecified statistical test can reject the corresponding null hypothesis **given that a specific true effect exists and that the study design and statistical model hold**, usually written as $1-\beta$. It helps judge **how much chance a study has of finding the effect it hopes to find**, and helps avoid misreading an underinformed negative result as "no effect" (Cohen, 1992, Psychol Bull; Lakens, 2022, Collabra Psychol).

**Key reading point:** Power is a design property concerning **how a test procedure performs in hypothetical scenarios**, not "the probability that the hypothesis is true" after observing a $p$ value, nor an overall quality score for a paper's results. A high-power design can still be biased, measurement-invalid, or subject to erroneous multiple comparisons; a low-power study that happens to reach significance does not, by virtue of significance alone, establish that the effect estimate is reliable (Wasserstein & Lazar, 2016, Am Stat; Gelman & Carlin, 2014, Perspect Psychol Sci).

## Quick Understanding

Imagine two experiments that both aim to determine whether a certain training slightly improves performance on a memory task. Experiment A has very noisy data and few independent subjects, while Experiment B has good measurement precision and more independent subjects. If the true effect is the same, the test procedure is the same, and neither study has other biases, Experiment B usually has a better chance of distinguishing a true effect from random fluctuation. **That is the intuitive meaning of statistical power.**

Low power first increases the **risk of missing a true effect**; in addition, after filtering through a significance threshold, "published positive effects" in small samples are often inflated, a phenomenon known as the winner's curse or **effect-size inflation**. Its harm is not only "often failing to find an effect" but may also be "when an effect is found by chance, overstating its magnitude" (Button et al., 2013, Nat Rev Neurosci; Gelman & Carlin, 2014, Perspect Psychol Sci).

But low power should not be equated with "all significant results are false positives." **In a single prespecified test with properly controlled Type I error rate, changing power does not automatically change the established $\alpha$.** The credibility of a significant finding also depends on the prior proportion of tested hypotheses that are true, analytic flexibility, selective publication, and other biases; these are related but distinct issues from low power (Ioannidis, 2005, PLoS Med; Simmons et al., 2011, Psychol Sci).

In brain science, statistical power is especially important because a study may simultaneously contain different levels such as **humans/animals, experimental trials, stimulus items, neurons, synapses, voxels, and imaging sites**. Tens of thousands of cellular observations cannot automatically substitute for a sufficient number of independent animals; a single significant whole-brain association cannot directly represent a reproducible behavioral prediction for new subjects (Lazic, 2010, BMC Neurosci; Westfall et al., 2014, J Exp Psychol Gen; Marek et al., 2022, Nature).

## Conceptual Definition and Boundaries

### 1. Under What Conditions Is Power Defined?

For a specified alternative effect parameter $\theta_1$, under a prespecified rejection region $R$:

$$
\operatorname{Power}(\theta_1)
= P_{\theta_1}(T \in R)
= 1-\beta(\theta_1).
$$

Here $T$ is the test statistic and $R$ is the decision rule for rejecting the null hypothesis. **Statistical power is usually a curve that varies with the true effect size, not a fixed percentage inherent in the data.** If the true effect the design aims to detect is very small, conditional power may also be low; if the actual effect is larger than assumed in planning, power may be higher (Cohen, 1992, Psychol Bull; Lakens, 2022, Collabra Psychol).

| Term | Strict meaning | Common misconception |
| --- | --- | --- |
| Type I error rate $\alpha$ | The probability that the test procedure incorrectly rejects the null hypothesis when it is true | "$\alpha$ is the probability that a result is false after obtaining a positive result" |
| Type II error rate $\beta(\theta_1)$ | The probability that the test fails to reject the null hypothesis when the specified alternative true effect holds | "All nonsignificant results have the same false-negative rate" |
| Statistical power $1-\beta(\theta_1)$ | Detection probability under fixed effect, analysis, and decision rules | "The probability that a study result is true/credible" |
| Effect size | The difference, correlation, or parameter of interest; may be in raw or standardized units | "A small standardized $d$ is necessarily unimportant" |
| Smallest effect size of interest (SESOI) | The smallest effect important enough for a specific theory, decision, or practical use | "Simply applying Cohen's small/medium/large effects determines significance" |
| Test significance (p-value) | The probability of observing data at least as extreme under the null hypothesis and model | "The smaller $p$ is, the higher the a priori power must be" |
| Estimation precision | The uncertainty range of an effect estimate, e.g., confidence interval width | "High power guarantees a narrow interval or guarantees significance" |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] (replicability) | Whether an independent new study obtains results compatible with the claim | "Reaching 80% power guarantees replication" |

Type I error rate, power, confidence intervals, and hypothesis prior probabilities must not be conflated; the ASA statement on statistical interpretation specifically opposes treating the significance threshold as a truth-verdict machine (Wasserstein & Lazar, 2016, Am Stat).

### 2. What Different Uses Does Power Have?

**A priori power analysis:** Before data collection, given an effect scenario, $\alpha$, the test, expected noise, the independent sampling unit, design structure, and target power, determine the sample size or whether the test can meet the target. It serves **design** and does not promise that the true effect equals the researcher's assumed value (Lakens, 2022, Collabra Psychol).

**Sensitivity power analysis:** When sample size or resources are already fixed, show how much power the study has for different assumed effect sizes, or which effects it can adequately detect. This is usually more meaningful than backfilling the effect already observed (Lakens, 2022, Collabra Psychol).

**Precision-based planning:** When the primary goal is **estimating how large the effect is** rather than crossing a significance threshold, sample size can be determined from the desired interval width; this is a complementary but distinct sample-size justification from power analysis (Lakens, 2022, Collabra Psychol).

**Observed/post-hoc power:** If, after the study, the just-observed effect estimate is treated as the true effect and "observed power" is recomputed, the result for common tests is almost just a restatement of the significance result and **cannot serve as independent supplementary evidence for whether a nonsignificant result is meaningful**. Instead, report the effect estimate, confidence interval, and sensitivity or equivalence judgments based on theoretically justified effects (Hoenig & Heisey, 2001, Am Stat).

### 3. The Link and Division of Labor Between Power and Evidence Quality

- **Distinction from measurement validity:** If measurement is very precise but the actual indicator is not the target construct, increasing the sample only estimates the wrong object more precisely; conversely, a valid indicator with large error may also fail to yield an informative conclusion because of low power (Elliott et al., 2020, Psychol Sci).
- **Distinction from false positives:** A power analysis with strict $\alpha$ control cannot fix the double-use problem of "selecting a significant voxel first and then confirming that effect in the same data," nor unreported multiple attempts (Kriegeskorte et al., 2009, Nat Neurosci; Simmons et al., 2011, Psychol Sci).
- **Distinction from causal inference:** A huge observational dataset can still contain confounding, selection bias, or reverse causation; adequate power only means the specified statistical test is more likely to reject the null, not that causal mechanisms are automatically identified (Ioannidis, 2005, PLoS Med).
- **Distinction from replication:** In a validation study, if the new experiment has very low power, **a single failure to reach significance** cannot serve as a strong refutation; replication should compare the range of detectable effects, interval estimates, direction, and prespecified scientific criteria (Simonsohn, 2015, Psychol Sci; Open Science Collaboration, 2015, Science).

## Structure and Mechanisms (Where Applicable)

> This chapter does not describe neural circuits but decomposes **how power is jointly determined by study design, data structure, and decision rules**.

### 1. Six Major Determinants

1. **Target true effect:** The closer the effect to be tested is to zero, the harder it usually is to detect with other conditions fixed. The target should not be determined solely by effect estimates from previous small-sample significant papers, so as not to write the "winner's curse" into the next sample-size plan (Albers & Lakens, 2018, J Exp Soc Psychol).
2. **Independent sample size and allocation:** Other things being equal and with an appropriate statistical model, increasing the number of independent experimental units usually reduces the sampling uncertainty of estimates. Severe imbalance between groups, dropout, and missing data can reduce the effective information (Cohen, 1992, Psychol Bull).
3. **Residual variance and signal reliability:** Controlling task noise, using reliable indicators, repeated measurements, and improving imaging quality can increase the precision of effect estimates; but if added observations are highly correlated, the gain is far smaller than adding the same number of independent units (Elliott et al., 2020, Psychol Sci; Westfall et al., 2014, J Exp Psychol Gen).
4. **Statistical test and assumptions:** One-sided versus two-sided, paired versus independent, regression versus multilevel models, parametric versus nonparametric tests, and covariate plans all change the corresponding power function. One cannot change the directional hypothesis after seeing the data while continuing to use the original $\alpha$.
5. **Multiple comparisons and screening:** When many tests are performed across whole-brain voxels, multiple frequency bands, and behavioral measures, the family-wise error rate (FWE), false discovery rate (FDR), or a corresponding hierarchical/predefined ROI strategy must be decided in advance. How false positives are controlled changes the statistical threshold and the ability to detect effects (Nichols & Hayasaka, 2003, Stat Methods Med Res).
6. **Data collection and stopping rules:** When to stop, which trials to exclude, and which set of covariates and preprocessing parameters to choose must enter the design justification. Without corresponding adjustment, repeatedly probing significance can cause the actual error rate to deviate from the assumed one (Simmons et al., 2011, Psychol Sci; Poldrack et al., 2017, Nat Rev Neurosci).

### 2. A Computationally Verified Sample-Size Example

The following applies **only to one idealized model**: a two-sample $t$ test for two independent groups of equal size from normal populations with equal variance, two-sided; Cohen's $d$ is the difference between the two group means divided by the common standard deviation; nominal $\alpha=0.05$ and **target power $80\%$**. Using the noncentral $t$ distribution to back-solve case by case, take the **minimum integer number per group** that reaches the target (Cohen, 1992, Psychol Bull; Lakens, 2022, Collabra Psychol).

| Planned effect ($d$) | $\alpha$ used per test | Minimum number per group | Total for both groups | Power back-calculated from noncentral $t$ |
| --- | --- | --- | --- | --- |
| 0.2 | 0.05 | 394 | 788 | 80.06% |
| 0.5 | 0.05 | 64 | 128 | 80.15% |
| 0.8 | 0.05 | 26 | 52 | 80.75% |
| 0.5 | 0.0025 (Bonferroni example for 20 comparisons) | 122 | 244 | 80.09% |

**Important:** This is not a universal minimum sample-size list for brain-science research. It entirely ignores clustering, dropout, nonnormality, uncertainty in actual effect estimates, and the requirements of other tests; the Bonferroni row merely illustrates that **tightening the per-test threshold raises the number needed to detect the same effect**, and does not mean real whole-brain imaging should simply perform 20 independent $t$ tests. Still less should the number of trials per animal be plugged into the "number per group" column. A power target of 80% is a common design choice, not a universal scientific and ethical pass mark (Lakens, 2022, Collabra Psychol; Nichols & Hayasaka, 2003, Stat Methods Med Res).

### 3. The Most Common "Independent Unit" Pitfall in Brain Science

| Experimental material | Data that look plentiful | Possible independent experimental units | What must be confirmed |
| --- | --- | --- | --- |
| Single-cell electrophysiology | Thousands of spike recordings from a few animals | Animals, randomized brain regions, or other units truly independently manipulated | Multiple cells/trials are nested within the animal level; correlations cannot be ignored |
| Two-photon imaging | Multiple days, multiple fields of view, hundreds of neurons in a single mouse | The animal or independently randomized experimental units | Days, fields of view, cells, and task trials may be crossed/nested and cannot simply be summed |
| Slice/culture experiments | One animal contributing multiple slices or culture wells | Animals, independent culture batches, or randomly assigned cultures | Depends on the level at which the intervention was truly randomized |
| Cognitive tasks and EEG | A few subjects with hundreds of trials each | Subjects, plus stimulus-item random effects (depending on inferential target) | More trials reduce within-subject noise but do not equal more subjects |
| Multisite fMRI | Multiple scans and features at the same site | Subjects with appropriate random effects for site/batch | Whether family relatedness, scanner, acquisition batch, and site differences are modeled |

If many neurons are measured per animal and all neurons are then mistakenly treated as mutually independent "mice," standard errors can be severely underestimated and false-positive control fails. Lazic's analysis and hierarchical bootstrap studies provide concrete examples; the correct approach is first to clarify **the unit of randomization, the unit of independent sampling, and the population to which generalization is desired**, then choose animal-level aggregation, mixed-effects models, hierarchical bootstrap, or an appropriate randomization test (Lazic, 2010, BMC Neurosci; Saravanan et al., 2020, Neuron Behav Data Anal Theory).

In addition, when subjects respond to a set of words, images, or stimuli, **the stimulus items themselves are a source of sampling**; if the claim is meant to apply to "new images, new words, or new stimuli," the design and analysis must reflect this variability appropriately rather than treating subjects as the only random source (Westfall et al., 2014, J Exp Psychol Gen).

### 4. Why Can Low Power Coexist with "Inflated Significant Effects"?

Assume the true effect is small; with small samples, effect estimates fluctuate widely across experiments. Only results that happen to deviate in a favorable direction and cross the significance threshold are more likely to be selected for reporting, so **the selected effects may on average be larger than the true effect**. This relates to Type S (sign) and Type M (magnitude) errors under a fixed true effect (Gelman & Carlin, 2014, Perspect Psychol Sci).

This **post-selection inflation** is neither the same as "the original test necessarily raises the false-positive rate" nor the same as "the effect cannot exist." Treating selected significant effect values as unbiased truths for subsequent sample-size planning can cause the next batch of studies to remain underpowered (Albers & Lakens, 2018, J Exp Soc Psychol). When undisclosed analytic choices or repeated data collection are present, the problem compounds with risk of loss of control over the actual Type I error rate (Simmons et al., 2011, Psychol Sci).

### 5. How to Design More Informative Experiments?

**Define the inferential goal first, not $N$ first:**

- To detect an effect: specify the smallest effect size of interest, target power, testing strategy, adjusted error rate, and target sampling unit;
- To estimate an effect: first set the desired confidence interval width or other precision criterion;
- To argue for no substantial effect: prespecify a scientifically negligible effect bound and design **equivalence tests** with the corresponding sample size;
- Sample constrained: explicitly state the maximum resource constraint, detectability, and estimation precision, and frame conclusions as exploratory or preliminary evidence rather than fabricating a post hoc "adequate power" rationale (Lakens, 2017, Soc Psychol Personal Sci; Lakens, 2022, Collabra Psychol).

For animal studies, ARRIVE 2.0 recommends publicly reporting the actual number of experimental units, sample size per group, the method used to determine sample size, and inclusion/exclusion criteria; this is a **transparent reporting standard** and cannot be equated with empirical proof that a given animal experiment was adequately powered (Percie du Sert et al., 2020, PLoS Biol).

## Key Studies and Reproducibility

### 1. From Classical Methods to Brain-Science Empirical Evidence

| Evidence tier | Representative studies | What it can support | Limitations to retain |
| --- | --- | --- | --- |
| Theory and design definitions | (Cohen, 1992, Psychol Bull; Lakens, 2022, Collabra Psychol) | Power is conditional on effect, test, noise, and decision threshold; sample size needs an interpretable justification | Planned values are not guarantees about the unknown true effect |
| Positive selection and research practice | (Ioannidis, 2005, PLoS Med; Gelman & Carlin, 2014, Perspect Psychol Sci; Simmons et al., 2011, Psychol Sci) | Low power interacts with bias, priors, and selective reporting to affect credibility | Assumptions in statistical models are not a measured uniform distortion rate across all fields |
| Research methods and transparency | (Hoenig & Heisey, 2001, Am Stat; Kriegeskorte et al., 2009, Nat Neurosci; Poldrack et al., 2017, Nat Rev Neurosci) | Improper post-hoc power, circular analysis, and researcher degrees of freedom mislead inference | They concern different problems and cannot be reduced to "just increase the sample" |
| Past power and publication ecology | (Button et al., 2013, Nat Rev Neurosci; Szucs & Ioannidis, 2017, PLoS Biol; Szucs & Ioannidis, 2020, NeuroImage) | Systematic examination of sample sizes, effect estimates, and power justifications in past research | Includes historical period/discipline sampling and dependence on research hypotheses; not an exact detection rate for all of current brain science |
| Multilevel and stimulus sampling | (Lazic, 2010, BMC Neurosci; Westfall et al., 2014, J Exp Psychol Gen; Saravanan et al., 2020, Neuron Behav Data Anal Theory) | Identifying the true experimental units and hierarchical structure is a prerequisite for credible power | Different clustering designs require different models and power-calculation methods |
| Task-fMRI replication and measurement | (Turner et al., 2018, Commun Biol; Elliott et al., 2020, Psychol Sci) | Multi-task data reveal limits of small-sample replicability and individual measurement reliability | Imaging task-activation effects and individual-difference biomarkers serve different purposes |
| Large-scale brain–behavior associations | (Marek et al., 2022, Nature; Kang et al., 2024, Nature) | Small-effect associations in broad populations require appropriate samples and designs to improve stability | Does not mean all neuroimaging, intensive single-subject measurement, or intervention studies need thousands |
| Can moderate samples suffice? | (Spisak et al., 2023, Nature; Tervo-Clemmens et al., 2023, Nature) | Model validation approach, phenotype, and data quality determine whether replication is possible with smaller samples | Scholarly debate is not independent replication; training and test samples must not be mixed |
| More recent field reviews | (Marek & Laumann, 2025, Neuropsychopharmacology; Wacker et al., 2026, Psychophysiology) | Recent brain-association studies still face challenges of power, preregistration, and external generalization | Insufficient replication does not automatically yield a definite proportion of "false significant results" |

### 2. Power Problems in Historical Studies: How Far Can One Assert?

A 2013 methodological analysis in neuroscience argued that many previous studies had low power under reasonable effect assumptions and pointed to the risk of magnitude inflation when significant results were obtained; a 2017 study further estimated effects and power from published statistical results in cognitive neuroscience and psychology; a 2020 study examined historical changes in sample size in neuroimaging. These sources use **different inclusion scopes, estimation methods, and true-effect assumptions**, and a single historical median should not be treated as a fixed diagnosis of the current field as a whole (Button et al., 2013, Nat Rev Neurosci; Szucs & Ioannidis, 2017, PLoS Biol; Szucs & Ioannidis, 2020, NeuroImage).

Likewise, a 2011 audit of statistical reporting found inconsistencies between test statistics, degrees of freedom, and $p$ values in papers, reminding us that beyond power one must check basic statistical arithmetic; this does not directly prove that all reporting errors stem from small samples (Bakker & Wicherts, 2011, Behav Res Methods).

**Errata/versions:** Button et al. (2013) has a post-publication corrigendum; Szucs and Ioannidis (2017) published a correction in 2021. When citing the associated numerical conclusions, check the journal's latest version, especially avoiding copying unverified sample counts or inference proportions from earlier commentary articles.

### 3. Imaging Studies: Different Questions Cannot Be Decided by One Sample-Size Line

**Task-fMRI "activation" studies:** When there is much data but few subjects, certain large-effect within-group task contrasts can detect fairly stable group-average changes; but small-sample spatial activation maps/effect estimates may be unstable; a 2018 independent large-sample resampling study provided a direct comparison under different tasks and replication definitions (Turner et al., 2018, Commun Biol). Meanwhile, the **individual test–retest reliability** of common task-fMRI activation measures was low in other studies, indicating that "group-mean effects are detectable" does not equal "individual personality/disease differences can be reliably quantified" (Elliott et al., 2020, Psychol Sci).

**Brain-wide association studies (BWAS):** A large multi-cohort study in 2022 pointed out that many broad individual-difference association effects are small and unstable in typical small samples, and that replication improves when scaling to thousands or more (Marek et al., 2022, Nature).

**Not all BWAS must be planned at the same scale:** A 2023 debate noted that some high-quality datasets using appropriate cross-validated multivariate prediction analyses can obtain partially replicable results with moderate samples; the original authors' reply emphasized differences in validation definitions, training-data requirements, and phenotypes. A 2024 cross-cohort study further found that **study design itself** can change the magnitude and replicability of standardized effects (Spisak et al., 2023, Nature; Tervo-Clemmens et al., 2023, Nature; Kang et al., 2024, Nature).

**Continuing evidence in 2025–2026:** Analyses of population mental-health imaging emphasize that larger samples do not guarantee cross-population generalization, and models may learn "shortcuts" from confounders; a 2026 systematic review of brain-association studies published in 2024 included **515 studies** and reported a **median sample size of 101 and about 5% mentioning preregistration**. This is an **audit of 2024 research practice under specific search conditions**, not a direct measurement of the truth value of "how many specific papers are false positives" (Marek & Laumann, 2025, Neuropsychopharmacology; Wacker et al., 2026, Psychophysiology).

### 4. How Should Negative Results Be Examined?

| Observation | What one cannot say | More informative next step |
| --- | --- | --- |
| $p>0.05$, wide confidence interval | "It has been proved there is no effect" | State the compatible range of effects and assess whether meaningful effects are excluded |
| $p>0.05$, interval falls within a prespecified substantively null bound | "There is absolutely no effect" | Conduct an equivalence test against the prespecified bound and state whether data support equivalence within it |
| Nonsignificant even with a larger sample | "No brain region has this mechanism" | Check the target effect, indicator validity, design bias, and generalization to new tasks |
| Replication study nonsignificant | "The original study must have been falsified" | Compare the original study's detectable effects, replication intervals, design, and effect direction |
| Significant with a large sample but a tiny effect | "Significant means clinically meaningful" | Report the raw effect, costs, and smallest effect size of interest |
| Many exploratory results significant without preregistration | "The probability itself guarantees the conclusion" | Distinguish exploration from confirmation, adjust for multiple testing, and conduct independent validation |

Equivalence tests (e.g., TOST) provide a clearer way to judge whether "a meaningful large effect can be excluded by the data" than merely looking at $p>0.05$, provided equivalence bounds have a domain rationale rather than being moved arbitrarily after results are known (Lakens, 2017, Soc Psychol Personal Sci). The "small telescopes" approach to replication evaluation likewise focuses on the range of effects the original study had the ability to detect, not merely whether each of the two papers is significant (Simonsohn, 2015, Psychol Sci).

## Currently Fairly Stable Conclusions

1. **Statistical power is a detection probability conditional on a specific alternative effect and design.** It cannot be independently certified as truth after results are in based solely on observed effects or $p$ values; observed post-hoc power should not replace effect estimates and intervals (Cohen, 1992, Psychol Bull; Hoenig & Heisey, 2001, Am Stat).
2. **Low power not only increases misses but also tends to inflate effect magnitudes that survive significance screening.** But false-positive error rates are also governed by multiple attempts, model misspecification, circular analysis, and other factors; the probability that a positive conclusion is false cannot be derived from power alone (Button et al., 2013, Nat Rev Neurosci; Gelman & Carlin, 2014, Perspect Psychol Sci; Kriegeskorte et al., 2009, Nat Neurosci).
3. **True independent experimental units and error structure are central to power design.** Cells/trials from a single animal are usually correlated; ignoring the animal level or stimulus sampling can cause severe false precision and inferential bias (Lazic, 2010, BMC Neurosci; Westfall et al., 2014, J Exp Psychol Gen; Saravanan et al., 2020, Neuron Behav Data Anal Theory).
4. **There is no single minimum sample size applicable to all brain-science research.** Within-task average activation, brain–phenotype individual-difference associations, causal intervention experiments, and rare-disease longitudinal studies differ in expected effects, independent units, errors, and inferential goals; each requires its own design justification (Turner et al., 2018, Commun Biol; Marek et al., 2022, Nature; Kang et al., 2024, Nature).
5. **A strong sample-size justification is more than a screenshot of an 80% power calculation.** Specifying SESOI, variance, sample hierarchy, missing/dropout, primary test, corrections, and stopping rules, and reporting sensitivity and precision across effect scenarios, brings one closer to an auditable research plan (Lakens, 2022, Collabra Psychol; Percie du Sert et al., 2020, PLoS Biol).
6. **Statistical power cannot substitute for measurement validity, research transparency, or external generalization.** Stably detectable associations may reflect confounding or mislabeling; reproducible brain–behavior effects may not represent new clinical populations (Poldrack et al., 2017, Nat Rev Neurosci; Marek & Laumann, 2025, Neuropsychopharmacology).

## Controversies and Inferential Boundaries

### 1. The Judgment "Published Results Have Low Power, So Most Are False" Is Too Strong

When power is low, a smaller proportion of true effects is detected at a fixed significance threshold; at the same prior proportion, the positive predictive value of the set of significant results may also worsen. But **a single power number cannot yield the posterior probability that a particular paper is true, still less the base rate of true effects in an entire discipline**. Ioannidis's framework reveals how these conditions interact, rather than adjudicating the truth of any individual paper (Ioannidis, 2005, PLoS Med). Similarly, a 2026 systematic review of brain-association articles reflects research-practice problems, not a measurement of which specific results are false (Wacker et al., 2026, Psychophysiology).

### 2. Large Samples Do Not Guarantee That Assumptions, Constructs, or Models Hold

Increasing $N$ can reduce some random sampling error but can also make tiny systematic biases appear extremely "significant." Nonindependent ROI selection in imaging, invalid spatial-cluster thresholds, site confounding, and mismatched measurement targets cannot be automatically fixed by blindly increasing $N$ (Kriegeskorte et al., 2009, Nat Neurosci; Eklund et al., 2016, PNAS; Marek & Laumann, 2025, Neuropsychopharmacology). High-precision measurement of a small amount of valid information cannot be easily replaced by scattered, poor-quality large samples either.

### 3. Does Increasing Power Mean One Should Collect Data Indefinitely?

Increasing power usually brings benefits, but **cost, ethics, animal welfare, rare-sample constraints, and expected information gain** must all be considered. Small-sample experiments can legitimately be used for exploration, variance estimation, method validation, or descriptive work on rare samples, provided uncertainty is stated honestly and they are not disguised as decisive tests of tiny effects. Prespecified effect scenarios, precision planning, and feasible resource constraints can jointly constitute a sample-size rationale (Lakens, 2022, Collabra Psychol; Percie du Sert et al., 2020, PLoS Biol).

### 4. Can Some Small Samples Also Have High Power?

**Yes.** For studies with large effects, stable measurement, effective within-subject matching, strong interventions, and preregistered primary contrasts, smaller independent samples may still have high power for specific effects; but this **does not permit** automatically making the same judgment for studies of small effects, high noise, or thousands of association tests. Cross-paradigm generalization requires re-planning (Marek et al., 2022, Nature; Spisak et al., 2023, Nature; Kang et al., 2024, Nature).

### 5. Is "Cross-Validation" in Multivariate Prediction and Machine Learning Enough to Solve the Problem?

Not necessarily. Cross-validation can assess how some predictive results perform on unseen test data, but if leakage occurs in preprocessing, feature selection, hyperparameter tuning, or family-member splitting, the evaluation may still be overly optimistic; success at one site does not guarantee transfer to another population. The 2023 BWAS debate illustrates that **training-set size, definitions of internal/external validation, and the prediction target** materially affect "how many subjects are enough" (Spisak et al., 2023, Nature; Tervo-Clemmens et al., 2023, Nature; Marek & Laumann, 2025, Neuropsychopharmacology).

### 6. Nonsignificant Results Neither Prove "Nothing" nor Automatically Oppose Existing Positive Literature

If a design lacks adequate ability to detect the target effect, nonsignificance only indicates that the data are insufficient to reject the null under that decision criterion. Replicating or refuting an existing finding requires constrained reasoning using design precision, intervals, equivalence bounds, and specific competing hypotheses, not comparing which paper has "more asterisks" (Hoenig & Heisey, 2001, Am Stat; Simonsohn, 2015, Psychol Sci; Lakens, 2017, Soc Psychol Personal Sci).

### 7. A Practical Checklist for Reviewing Brain-Science Papers

| Check question | Minimum acceptable information | Red flags and follow-up questions |
| --- | --- | --- |
| What is the real research hypothesis? | Primary outcome, effect direction, SESOI or plausible effect range | The paper only says "sample size followed previous work," with no plan for which effect to estimate |
| Who/what is the independent experimental unit? | Animals/humans/independent cultures/stimulus units and the level of randomization | Treating all cells from a few animals directly as a large number of independent subjects |
| Where does the assumed effect come from? | Independent priors, robust prior evidence, multiple conservative effect scenarios | Directly using the most significant effect from the team's own small pilot experiment |
| How was the significance test specified? | Two-/one-sided, $\alpha$, multiple comparisons, model, stopping rule | Post hoc selection of favorable tests while still citing an a priori power justification |
| How was data noise estimated? | Variance, repeated-measure correlations, missingness, site and batch effects | Inability to account for the standard deviation or correlation used in the power calculation |
| What effect size can a negative result exclude? | Confidence interval, SESOI, equivalence bounds where appropriate | Claiming "no effect has been proved" solely from $p>0.05$ |
| Are positive results reliable? | Effect estimate and interval, independent validation, control of selective reporting | $p<0.05$ but an implausibly large effect inconsistent with domain experience |
| Is there cross-method or cross-team evidence? | [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Preregistration\|Preregistration]]/data and code, independent replication, external prediction tests | "Repeated validation" only within the same dataset, pipeline, and population |

**Review and design advice:** When using this checklist, reformulate "is power sufficient?" into the more precise question: **sufficient for which meaningful effect, which primary analysis, and under which statistical and sampling conditions?** For questions that cannot be answered, mark "insufficient evidence to judge" rather than automatically declaring the study invalid.

## Related Nodes

- **Evidence and Reasoning Axis / Evidence Quality:** measurement validity (a previously generated research draft, pending verification of formal inclusion); reproducibility; effect size; selective reporting; confidence interval; false positives; false negatives; multiple comparisons; researcher degrees of freedom; experimental units and pseudoreplication; independent replication.
- **Evidence and Reasoning Axis / Inference Methods:** causal inference; equivalence tests; preregistration; levels of research evidence; estimation precision; interpretation of negative results; meta-analysis and publication bias.
- **Methods and Models Axis:** statistical power analysis; sample-size planning; mixed-effects models; hierarchical bootstrap; fMRI multiple-comparison correction; brain–behavior association analysis; cross-validation and external validation; animal experiment design; experimental randomization.
- **Scientific Questions Axis:** how the brain selects actions; how the cerebellum contributes to motor learning; how the cerebellum uses error signals to correct movement; whether long-term potentiation participates in memory formation (the experimental units, effect definitions, and negative counterevidence for these nodes should be examined separately).
- **Applications and Translation Axis:** neuroimaging biomarkers; trial design for rare neurological diseases; multicenter neuroscience research; external generalization of clinical prediction models.

## Key Literature and Resources

**Formatting rules:** In-text citations take the form `(Author et al., Year, Journal abbreviation)`; both surnames are retained for two authors, and `et al.` is used for multiple authors; multiple references are combined with semicolons. The table below contains **full English paper titles, publication volume/pages or article number, searched DOI or stable original entry, resource type, and support boundaries**. This is a research-style narrative synthesis of evidence, **not a preregistered systematic review of all power literature**.

| In-text citation | Authors, year, and paper title | Journal, volume/pages / article number | DOI / permanent link | Resource type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cohen, 1992, Psychol Bull) | Cohen, J. (1992). A power primer. | Psychol Bull 112:155–159 | [Permanent entry](https://doi.org/10.1037/0033-2909.112.1.155) | Methods primer / classic statistical exposition | Provides power calculations for common tests and effect-size conventions; small/medium/large thresholds are not universal domain truths. |
| (Hoenig & Heisey, 2001, Am Stat) | Hoenig, J. M., & Heisey, D. M. (2001). The abuse of power: The pervasive fallacy of power calculations for data analysis. | Am Stat 55:19–24 | [Permanent entry](https://doi.org/10.1198/000313001300339897) | Methodological critique | Backfilling observed power with the effect derived from the data is circular; does not reject a priori power or sensitivity analysis. |
| (Nichols & Hayasaka, 2003, Stat Methods Med Res) | Nichols, T., & Hayasaka, S. (2003). Controlling the familywise error rate in functional neuroimaging: A comparative review. | Stat Methods Med Res 12:419–446 | [Permanent entry](https://doi.org/10.1191/0962280203sm341ra) | Review of multiple-comparison methods in imaging | Distinguishes FWE control and imaging threshold schemes; error-rate control can change power for a given effect. |
| (Ioannidis, 2005, PLoS Med) | Ioannidis, J. P. A. (2005). Why most published research findings are false. | PLoS Med 2:e124 | [Permanent entry](https://doi.org/10.1371/journal.pmed.0020124) | Statistical model / perspective paper | Credibility of significant findings depends on prior proportion, power, and bias; the title is not an established distortion rate for all fields. |
| (Kriegeskorte et al., 2009, Nat Neurosci) | Kriegeskorte, N., Simmons, W. K., Bellgowan, P. S. F., & Baker, C. I. (2009). Circular analysis in systems neuroscience: The dangers of double dipping. | Nat Neurosci 12:535–540 | [Permanent entry](https://doi.org/10.1038/nn.2303) | Methodology / neural data analysis | Nonindependent selection and testing on the same data can inflate results; independent selection or appropriate conditioning avoids this. |
| (Lazic, 2010, BMC Neurosci) | Lazic, S. E. (2010). The problem of pseudoreplication in neuroscientific studies: Is it affecting your analysis? | BMC Neurosci 11:5 | [Permanent entry](https://doi.org/10.1186/1471-2202-11-5) | Empirical audit / hierarchical data methods | Cells/slices/trials cannot automatically serve as independent experimental units; the appropriate model depends on randomization and sampling levels. |
| (Simmons et al., 2011, Psychol Sci) | Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011). False-positive psychology: Undisclosed flexibility in data collection and analysis allows presenting anything as significant. | Psychol Sci 22:1359–1366 | [Permanent entry](https://doi.org/10.1177/0956797611417632) | Simulation and original experiments / researcher degrees of freedom | Repeated peeking, variable selection, and post hoc reporting raise the actual false-positive rate; not purely a sample-size problem. |
| (Bakker & Wicherts, 2011, Behav Res Methods) | Bakker, M., & Wicherts, J. M. (2011). The (mis)reporting of statistical results in psychology journals. | Behav Res Methods 43:666–678 | [Permanent entry](https://doi.org/10.3758/s13428-011-0089-5) | Audit of reporting consistency in the literature | Reporting errors in test statistics, degrees of freedom, and p values; does not mean every error stems from insufficient power. |
| (Button et al., 2013, Nat Rev Neurosci) | Button, K. S., Ioannidis, J. P. A., Mokrysz, C., et al. (2013). Power failure: Why small sample size undermines the reliability of neuroscience. | Nat Rev Neurosci 14:365–376 | [Permanent entry](https://doi.org/10.1038/nrn3475) | Methods analysis / meta-research in neuroscience | Discusses low power, winner's curse, credibility, and ethics; has a corrigendum, and historical estimates cannot serve as today's fixed proportion. |
| (Gelman & Carlin, 2014, Perspect Psychol Sci) | Gelman, A., & Carlin, J. (2014). Beyond power calculations: Assessing Type S (sign) and Type M (magnitude) errors. | Perspect Psychol Sci 9:641–651 | [Permanent entry](https://doi.org/10.1177/1745691614551642) | Methodological theory / design analysis | Adds Type S (sign) and Type M (magnitude) error risks for significant results; both depend on assumed true effects and analytic design. |
| (Westfall et al., 2014, J Exp Psychol Gen) | Westfall, J., Kenny, D. A., & Judd, C. M. (2014). Statistical power and optimal design in experiments in which samples of participants respond to samples of stimuli. | J Exp Psychol Gen 143:2020–2045 | [Permanent entry](https://doi.org/10.1037/xge0000014) | Statistical theory / participant × stimulus crossed design | Ignoring stimulus sampling misestimates power and limits generalization; does not mean all tasks need the same random-effects structure. |
| (Open Science Collaboration, 2015, Science) | Open Science Collaboration. (2015). Estimating the reproducibility of psychological science. | Science 349:aac4716 | [Permanent entry](https://doi.org/10.1126/science.aac4716) | Multi-team replication study | Replication results across experiments deviated from original studies; replication cannot be judged merely by whether significance matches. |
| (Simonsohn, 2015, Psychol Sci) | Simonsohn, U. (2015). Small telescopes: Detectability and the evaluation of replication results. | Psychol Sci 26:559–569 | [Permanent entry](https://doi.org/10.1177/0956797614567341) | Replication-evaluation method | A replication can test the range of effects the original study should have been able to detect; a single nonsignificant result does not prove the effect is absent. |
| (Eklund et al., 2016, PNAS) | Eklund, A., Nichols, T. E., & Knutsson, H. (2016). Cluster failure: Why fMRI inferences for spatial extent have inflated false-positive rates. | PNAS 113:7900–7905 | [Permanent entry](https://doi.org/10.1073/pnas.1602413113) | Empirical method validation / brain imaging | Nominal false-positive control fails under some conventional cluster-inference conditions; cannot attribute this to insufficient N or generalize to all pipelines. |
| (Wasserstein & Lazar, 2016, Am Stat) | Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. | Am Stat 70:129–133 | [Permanent entry](https://doi.org/10.1080/00031305.2016.1154108) | Professional society statement on statistical interpretation | A p value is not the probability that H0 is true, nor does it measure effect size or scientific importance; a normative statement, not an original brain-science experiment. |
| (Szucs & Ioannidis, 2017, PLoS Biol) | Szucs, D., & Ioannidis, J. P. A. (2017). Empirical assessment of published effect sizes and power in the recent cognitive neuroscience and psychology literature. | PLoS Biol 15:e2000797 | [Permanent entry](https://doi.org/10.1371/journal.pbio.2000797) | Meta-research on literature data | Quantifies effect/power distributions and selective-reporting risk in past papers; has a 2021 correction, and post hoc estimates depend on assumptions. |
| (Lakens, 2017, Soc Psychol Personal Sci) | Lakens, D. (2017). Equivalence tests: A practical primer for t tests, correlations, and meta-analyses. | Soc Psychol Personal Sci 8:355–362 | [Permanent entry](https://doi.org/10.1177/1948550617697177) | Statistical methods tutorial / equivalence testing | Uses a prespecified smallest effect size of interest to define a meaningful null range; nonsignificance does not automatically support equivalence. |
| (Poldrack et al., 2017, Nat Rev Neurosci) | Poldrack, R. A., Baker, C. I., Durnez, J., et al. (2017). Scanning the horizon: Towards transparent and reproducible neuroimaging research. | Nat Rev Neurosci 18:115–126 | [Permanent entry](https://doi.org/10.1038/nrn.2016.167) | Methods review / transparency and replication | Analysis transparency, accessible data, and advance plans improve auditability; open practices cannot replace validity and adequate power. |
| (Turner et al., 2018, Commun Biol) | Turner, B. O., Paul, E. J., Miller, M. B., & Barbey, A. K. (2018). Small sample sizes reduce the replicability of task-based fMRI studies. | Commun Biol 1:62 | [Permanent entry](https://doi.org/10.1038/s42003-018-0073-z) | Independent large-sample resampling / task fMRI | Typical small samples show limited replication across tasks and metrics; results depend on task and replication definitions. |
| (Albers & Lakens, 2018, J Exp Soc Psychol) | Albers, C., & Lakens, D. (2018). When power analyses based on pilot data are biased: Inaccurate effect size estimators and follow-up bias. | J Exp Soc Psychol 74:187–195 | [Permanent entry](https://doi.org/10.1016/j.jesp.2017.09.004) | Simulation / a priori planning bias | Estimating effects from significant pilot results leads to inappropriate sample-size planning; conservative scenarios and uncertainty analyses are required. |
| (Elliott et al., 2020, Psychol Sci) | Elliott, M. L., Knodt, A. R., Ireland, D., et al. (2020). What Is the Test-Retest [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] of Common Task-Functional MRI Measures? New Empirical Evidence and a [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]]. | Psychol Sci 31:792–806 | [Permanent entry](https://doi.org/10.1177/0956797620916786) | Original test–retest + meta-analysis | Some task-fMRI individual-difference measures have limited reliability, potentially weakening brain–behavior associations; does not mean group-mean experimental effects are invalid. |
| (Szucs & Ioannidis, 2020, NeuroImage) | Szucs, D., & Ioannidis, J. P. A. (2020). Sample size evolution in neuroimaging research: An evaluation of highly-cited studies (1990–2012) and of latest practices (2017–2018) in high-impact journals. | NeuroImage 221:117164 | [Permanent entry](https://doi.org/10.1016/j.neuroimage.2020.117164) | Sampling audit of neuroimaging papers | Shows historical problems with sample size and a priori power justification; does not directly estimate the true detection rate for each design. |
| (Saravanan et al., 2020, Neuron Behav Data Anal Theory) | Saravanan, V., Berman, G. J., & Sober, S. J. (2020). Application of the hierarchical bootstrap to multi-level data in neuroscience. | Neuron Behav Data Anal Theory 3(5): article 13927 | [Permanent entry](https://nbdt.scholasticahq.com/article/13927-application-of-the-hierarchical-bootstrap-to-multi-level-data-in-neuroscience) | Simulation + animal behavior data / hierarchical resampling | Examines error control across the animal → neuron → trial hierarchy; one cannot claim hierarchical bootstrap outperforms mixed models for all data structures. |
| (Percie du Sert et al., 2020, PLoS Biol) | Percie du Sert, N., Hurst, V., Ahluwalia, A., et al. (2020). The ARRIVE guidelines 2.0: Updated guidelines for reporting animal research. | PLoS Biol 18:e3000410 | [Permanent entry](https://doi.org/10.1371/journal.pbio.3000410) | Reporting standard / expert consensus on animal research | Recommends reporting experimental units, sample-size justification, exclusion rules, and statistical methods; reporting guidelines are not effect-size proof for all studies. |
| (Lakens, 2022, Collabra Psychol) | Lakens, D. (2022). Sample Size Justification. | Collabra Psychol 8:33267 | [Permanent entry](https://doi.org/10.1525/collabra.33267) | Methods review / sample-size justification framework | Compares power-, precision-, and resource-based sample-size rationales; 80% is a chosen parameter, not a universal certificate of adequacy. |
| (Marek et al., 2022, Nature) | Marek, S., Tervo-Clemmens, B., Calabro, F. J., et al. (2022). Reproducible brain-wide association studies require thousands of individuals. | Nature 603:654–660 | [Permanent entry](https://doi.org/10.1038/s41586-022-04492-9) | Multi-cohort resampling of brain–phenotype associations | Small brain–behavior effects require large samples in broad-population association studies; unlike high-effect within-subject and intervention designs. |
| (Spisak et al., 2023, Nature) | Spisak, T., Bingel, U., & Wager, T. D. (2023). Multivariate BWAS can be replicable with moderate sample sizes. | Nature 615:E4–E7 | [Permanent entry](https://doi.org/10.1038/s41586-023-05745-x) | Methodological debate + supplementary analyses | Replication with smaller samples appears for high-quality data, appropriate cross-validation, and some phenotypes; not all BWAS need only few subjects. |
| (Tervo-Clemmens et al., 2023, Nature) | Tervo-Clemmens, B., Marek, S., Chauvin, R. J., et al. (2023). Reply to: Multivariate BWAS can be replicable with moderate sample sizes. | Nature 615:E8–E12 | [Permanent entry](https://doi.org/10.1038/s41586-023-05746-w) | Methodological debate / targeted reply | Explains key differences in sample splitting, model training, and independent validation for multivariate BWAS; the two sides are not strict replications of each other. |
| (Kang et al., 2024, Nature) | Kang, K., Seidlitz, J., Bethlehem, R. A. I., et al. (2024). Study design features increase replicability in brain-wide association studies. | Nature 636:719–727 | [Permanent entry](https://doi.org/10.1038/s41586-024-08260-9) | Large multi-cohort meta-research / longitudinal and cross-sectional comparison | Improved sampling variability and longitudinal models can strengthen stable associations; optimized designs do not guarantee removal of all bias. |
| (Marek & Laumann, 2025, Neuropsychopharmacology) | Marek, S., & Laumann, T. O. (2025). Replicability and generalizability in population psychiatric neuroimaging. | Neuropsychopharmacology 50:52–57 | [Permanent entry](https://doi.org/10.1038/s41386-024-01960-w) | Methods perspective / field benchmark | Emphasizes that large-sample replication does not equal external population generalization or construct validity; published online in 2024, formal issue in 2025, with a correction. |
| (Wacker et al., 2026, Psychophysiology) | Wacker, J., Paul, K., & Scharfenecker, A. (2026). Brain Association Studies in 2024: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] of Sample Sizes and Preregistrations. | Psychophysiology 63:e70365 | [Permanent entry](https://doi.org/10.1111/psyp.70365) | Systematic review / analysis of 2024 literature sample sizes | Brain–individual-difference association studies published in 2024 were often not preregistered and had limited sample sizes; the reported proportions are not measured false-discovery rates. |

- **Computational verification:** The example applies only to a two-sided, equal-variance, independent, balanced two-sample $t$ test, solving for sample size using the noncentral $t$ distribution and back-checking: the integer number in each row of the table reaches the target power, while reducing the per-group number by one falls below it. No assumption was made that experimental trial counts can replace independent subjects.
- **Nature of sources:** The collection covers classical statistical methods, professional statements, animal reporting standards, neuroscience meta-research, neuroimaging sample resampling, the 2023 debate with mutual replies, and a formally published 2026 systematic review; methodological debates, systematic reviews, guidelines, and original experiments are not counted as mutually independent strict replications.
- **Publication corrections:** The Button et al. 2013 article had a corrigendum in the same year; the Szucs and Ioannidis 2017 PLoS Biology paper has a 2021 corrigendum; the Marek et al. 2022 Nature paper also has a publisher correction; the Marek and Laumann 2025 volume paper was published online ahead of print in 2024 and has a 2025 correction. When citing the associated numbers again, prefer the publisher's latest version.
- **Specifically preserved opposing evidence:** The large-sample BWAS conclusion of Marek et al. (2022), the moderate-sample multivariate argument of Spisak et al. (2023), and the original authors' reply use different tests, data, and replication definitions; one should not simply judge that "one has completely overturned the other."
