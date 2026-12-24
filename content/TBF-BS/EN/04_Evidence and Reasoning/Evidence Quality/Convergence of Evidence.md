---
publish: true
type: concept
title: "Convergence of Evidence"
axis: Evidence and Reasoning
category: "Evidence Quality"
core: false
description: "Convergence of evidence compares the support and counterevidence that different study designs, measurement scales, and analytical methods provide for the same scientific proposition, examining in particular whether sources of bias are independent, whether inferential targets are consistent, and whether agreement or disagreement can rule out competing explanations."
aliases:
  - Converging evidence
  - Evidence convergence
  - Evidence triangulation
  - Cross-method convergence of evidence
tags:
  - Type/Concept
  - Layer/World
review_status: needs_review
agent: "GPT-6"
---

# Convergence of Evidence

> **One-sentence definition:** **Convergence of evidence** is an evidence-evaluation process that, around one clearly specified scientific proposition, systematically compares results obtained from **different data sources, study designs, measurement scales, and causal-identification methods**, judging whether they support one another, whether their main bias sources are sufficiently distinct, and what kind of disagreement forces revision of the original explanation; it is not "citing more papers in the same direction" or "averaging all results" (Campbell & Fiske, 1959, Psychol Bull; Lawlor et al., 2016, Int J Epidemiol; Munafò & Davey Smith, 2018, Nature; Gutierrez et al., 2025, Eur J Epidemiol).

## Quick Understanding

Suppose a paper says, "The hippocampus is involved in some kind of memory." On a first reading, one might easily assume that finding a few more fMRI papers showing "hippocampal activation" gives multiple proofs of this proposition. But if those papers use the same task, the same analysis software, the same subject pool, and similar exclusion rules, **they may all inherit the same bias**; even with many papers, agreement alone can hardly establish that "the hippocampus is causally necessary for that memory."

Another approach is to compare mutually different methods: can **human lesions** cause a specific deficit in new-memory formation? Do **neuronal recordings in freely moving rodents** show spatial information? Can **animal behavioral lesion studies** rule out a purely motor impairment? Can **stimulating cell ensembles active during learning at a specific time point** alter memory expression? These are several genuinely existing lines of evidence in hippocampal research. They mutually strengthen the view that "the hippocampal system participates in some memory and spatial processing," but the objects of study are not identical and cannot be combined into "any hippocampal neuron is sufficient and necessary for all memories" (Scoville & Milner, 1957, J Neurol Neurosurg Psychiatry; O'Keefe & Dostrovsky, 1971, Brain Res; Morris et al., 1982, Nature; Squire, 1992, Psychol Rev; Liu et al., 2012, Nature).

A different line of research provides another key reminder: single-unit recordings in visual cortex showed that attention can change neural responses when objects compete; microstimulation of the frontal eye fields can alter visual signals in V4. But when the superior colliculus was briefly inactivated, animals' attentive behavior could be impaired while some classical attentional modulation in visual cortex measured by the study remained. Thus new evidence **does not merely add more votes in favor**; it can force researchers to narrow the strong hypothesis "cortical gain is sufficient for attention" to "cortical gain is an important but insufficient component" (Moran & Desimone, 1985, Science; Moore & Armstrong, 2003, Nature; Zénon & Krauzlis, 2012, Nature).

To understand "convergence of evidence," one can begin by asking three things:

1. **Is it the same proposition?** "Hippocampal cells encode position," "the hippocampus is involved in spatial navigation," and "the hippocampus is necessary for some component of episodic memory" are not the same statement and need not have the same experimental answer.
2. **Is the evidence genuinely independent?** Different papers may share subjects, datasets, analytical dependencies, scales, theoretical premises, or publication bias; changing the technique does not necessarily eliminate common confounding.
3. **What do the agreements and disagreements mean?** One must spell out which explanation predicts which observations, which bias could produce false positives, and what negative result could overturn the strongest version of the claim (Lawlor et al., 2016, Int J Epidemiol; NASEM, 2019, NAP Report; Wolters, 2025, Eur J Epidemiol).

Research-oriented knowledge bases are especially well suited to this approach: a node's "currently fairly stable conclusions" should not be a mere concatenation of single-paper abstracts; instead, support, limitations, conflicts, and unfinished validation from different lines of evidence should be placed in a single evidence map.

## Conceptual Definition and Boundaries

### 1. What Exactly Does Convergence of Evidence Evaluate?

**The core unit is not the paper but a truth-evaluable claim and its chain of evidence.** Each claim should at least specify: the object (species, population, brain region, cell type), the manipulation (stimulation, lesion, or task), the observed measure (firing, BOLD, behavior, or cellular indicator), temporal and spatial scales, control conditions, expected effect direction, and whether one seeks to demonstrate **co-occurrence, representation, prediction, mechanism, or causal necessity**. Causal inference additionally requires clarity about the temporal order of intervention and outcome and about potential common causes (Hill, 1965, Proc R Soc Med; Lawlor et al., 2016, Int J Epidemiol; Poldrack, 2006, Trends Cogn Sci).

| Easily confused term | Question it directly answers | Relation to this node | Most common misconception |
| --- | --- | --- | --- |
| **Convergent validity** | When the same construct is measured by different methods, do the results agree? | The form of convergence of evidence at the **measurement-construct** level | "Correlation among multiple scales" proves the construct is causally real |
| **Discriminant validity** | Can the same construct be distinguished from adjacent but different constructs? | Prevents several methods from actually measuring common demand/noise | Ignoring common factors such as task difficulty, motion, or language |
| **Computational reproducibility** | Can the original result be reconstructed with the same data and computational steps? | One prerequisite for checking the evidence-processing chain | Successful recomputation = new independent evidence |
| **Independent replication** | With newly collected data testing the same scientific question, does the conclusion hold within tolerated error? | Improves reliability at the sample/setting level | One failure = fraud in the original study; one success = universal validity |
| **Methodological triangulation** | Using designs with maximally different key bias sources, is the same causal explanation still supported? | The type of convergence especially emphasized in this node | Three techniques giving the same result necessarily rule out all biases |
| **Systematic review** | Does a comprehensive evaluation of a question follow explicit search and inclusion rules? | Provides traceable material for an evidence map | Writing a review means convergence of evidence has succeeded |
| **Meta-analysis** | Under interpretable statistical assumptions, how can pooled effects and heterogeneity be quantified? | Suited to quantitative synthesis of **comparable estimation targets** | If results point in the same direction, they should be pooled into one average |
| **Certainty of evidence / GRADE** | How confident are we in the evidence for an outcome, and how does this affect practice recommendations? | A formal framework useful in clinical-translation settings | All "brain region functions" in basic brain science share the same numerical grade |
| **Multimodal integration** | How are recordings from different instruments spatially/temporally registered or jointly modeled? | May provide material for convergence but does not equal completed causal comparison | fMRI + EEG automatically become two mutually independent lines of evidence |

These terms are not mutually exclusive: a study can first achieve computational reproducibility, then independent replication, then organize behavior, lesions, recordings, and interventions into triangulation; if there are multiple comparable quantitative effects, a meta-analysis can additionally be performed separately. The U.S. National Academies report uses the distinction between "computational reproducibility with the same data" and "independent replication with new data"; other disciplines may use the English terms oppositely, so operational definitions should be stated when comparing across papers (Campbell & Fiske, 1959, Psychol Bull; NASEM, 2019, NAP Report; Guyatt et al., 2008, BMJ; Page et al., 2021, BMJ).

### 2. "Independence" Has Multiple Levels; Checking Different Authors or Equipment Is Not Enough

| Level of independence | Relatively favorable situation | Common sources to watch for |
| --- | --- | --- |
| **Sampling independence** | Different cohorts, different animal batches, genuinely new data | The same cohort such as ABCD reanalyzed across many papers; overlap between training and test sets |
| **Operational independence** | Complementary designs such as lesions, stimulation, recording, and natural observation | Different designs all rely on the same behavioral report or task instruction |
| **Measurement independence** | Behavior and electrophysiology, tissue or structural information can constrain each other | Both instruments affected by head motion, arousal, drugs, or task difficulty |
| **Analytical independence** | Independent protocols, blinding, preregistration, checks across multiple reasonable pipelines | All teams inherit the same preprocessing error or fixed ROI |
| **Bias-structure independence** | The confounding bias of one design and the selection bias of another differ in direction and can be accounted for | Several methods affected by common disease severity, education level, or publication filtering |
| **Knowledge-dissemination independence** | Different research groups did not jointly adjust primary endpoints in advance because they knew the expectations | The same study repeatedly cited across reviews/meta-analyses, creating apparent "multiple support" |

**What is ultimately needed is not complete independence (often unattainable in research practice) but explicit marking of key dependencies and priority for evidence whose main bias sources differ.** For causal triangulation, if the possible bias directions of different methods can be predicted, even mutually opposite, and results still agree, this is usually more persuasive; if bias directions are unknown, the strength of convergence should be downgraded rather than assuming they cancel out (Lawlor et al., 2016, Int J Epidemiol; Gutierrez et al., 2025, Eur J Epidemiol; Munafò & Davey Smith, 2018, Nature).

### 3. First Compare the Same "Estimand" Before Speaking of Agreement

- **Correlational claim:** "In this task, activity in a certain brain region is correlated with reaction time."
- **Predictive claim:** "Use activity in a certain brain region to predict accuracy in unseen subjects."
- **Necessity claim:** "After selectively interrupting that region or circuit, performance on some component of behavior declines."
- **Sufficiency claim:** "Under specified conditions, stimulating a certain population can induce a specified behavior."
- **Generalization claim:** "The same operational relationship can still be observed across different tasks, ages, brain regions/cell populations, and even species."

They may all support a broad theory but cannot be directly interchanged as the same effect size. In particular, "fMRI activation" cannot directly imply "that region is necessary" or "it uniquely processes a function"; such **reverse inference** from brain activation to a specific mental process requires additional evidence such as functional selectivity of the region (Poldrack, 2006, Trends Cogn Sci; Yarkoni, 2022, Behav Brain Sci).

## Structure and Mechanisms (Where Applicable)

### 1. A Reusable Convergence-of-Evidence Workflow

1. **Write down the target claim.** Fix species, population, task, variables, and level of conclusion in one sentence; state whether it is descriptive or causal. If the paper actually studied "resting-state functional connectivity," do not rewrite it as "direct information transfer occurs between brain regions."
2. **List plausible explanations side by side.** Include the target mechanism, general arousal/motion/language/task difficulty, measurement artifacts, reverse causation, common confounding, and analytic choices; mark what observation pattern each explanation is most likely to produce (Hill, 1965, Proc R Soc Med; Poldrack, 2006, Trends Cogn Sci).
3. **Build a "study–evidence" index.** For each study record authors, DOI, truly independent sample ID, whether data are shared with other papers, model, preregistration, outcomes, and correction history, rather than mechanically counting paper titles.
4. **Disentangle what each study actually measured.** MRI BOLD, single-unit firing, animal behavior, molecular markers, optogenetics, and human symptoms have different errors and causal meanings; if necessary, first build a variable correspondence table.
5. **Draw a bias map for each method.** Address confounding, selection, measurement error, statistical selection/circular analysis, and the direction in which effects may be pushed. If the direction cannot be stated, mark "unknown," not "zero bias" (Lawlor et al., 2016, Int J Epidemiol; Sterne et al., 2016, BMJ; Mathur & VanderWeele, 2022, Annu Rev Public Health).
6. **Distinguish study independence, replication, and generalization.** Multiple measurements within the same study require handling correlated effects; multiple analysis teams using the same MRI dataset do not equal multisite replication with new sampling (Hedges et al., 2010, Res Synth Methods; Silberzahn et al., 2018, Adv Methods Pract Psychol Sci; Botvinik-Nezer et al., 2020, Nature).
7. **Seek genuinely discriminating observations.** The most valuable is not the tenth result of the same kind but a new method, negative control, intervention time window, or external cohort that separates the target theory from its main competing explanation.
8. **Integrate agreement and disagreement.** Classify results as supporting, partially supporting, insufficient evidence, opposite direction, or incomparable; for the last two, state whether the cause is differing estimands, genuine heterogeneity, or uncontrolled bias.
9. **Pool quantitatively only when comparable.** Suitable studies can be analyzed for effect size and heterogeneity; when designs or populations differ greatly, use stratified/bias-sensitivity analyses and, if necessary, decline to give a single pooled effect (Higgins et al., 2003, BMJ; Mathur & VanderWeele, 2022, Annu Rev Public Health; Villner & Bottai, 2025, Stat Med).
10. **Write conclusions at the level that can be inferred.** Keep separate the description of phenomena, exclusion of some alternative explanations, limited causal evidence, and cross-population generalization; name the next experiment most likely to change the judgment.

The above workflow is a **practical recommendation for writing research nodes**, integrated from multi-method validity, epidemiological triangulation, and systematic-review tools; it is not a globally mandatory "standard for convergence of evidence" (Campbell & Fiske, 1959, Psychol Bull; Lawlor et al., 2016, Int J Epidemiol; Gutierrez et al., 2025, Eur J Epidemiol; Page et al., 2021, BMJ).

### 2. An Actionable "Convergence-of-Evidence Review Matrix"

For the same claim, it is recommended that research notes fill in the following fields for each piece of evidence:

| Field | Check question | Suggested value or wording |
| --- | --- | --- |
| **Claim/estimand** | Exactly which statement does this study support? | Precise object, manipulation, outcome, and inferential level |
| **Direct observation** | What was actually recorded: behavior, firing, BOLD, morphology, or model output? | Specify the readout; avoid writing interpretation as observation |
| **Study type** | Observational, lesion, reversible intervention, natural experiment, model, meta-analysis, or review? | Archive different types separately |
| **Independent sampling** | Were subjects, animals, cohorts, experiments, or published data reused? | Independent / partially overlapping / identical / unknown |
| **Key biases** | What are the most likely confounding, measurement, selection, and statistical biases? | List the top 1–3 priorities and direction (if determinable) |
| **Discriminability** | Which result is hard for the main alternative model to predict? | Yes / partial / none; with counterexamples and controls |
| **Comparability of estimand** | Does it test the same brain region, time window, and function as other evidence? | Same / similar / different / unclear |
| **Result direction and uncertainty** | What are the estimate, interval, primary endpoint, and negative results? | Do not replace all results with "significant/nonsignificant" |
| **Verification status** | Have code recomputation, new-sample replication, and independent technical validation been completed? | Record separately rather than ticking a single "replicated" box |
| **Evidence synthesis** | At what level can a conclusion reasonably be drawn, and what remains open? | Supported / limited support / conflict / uncertain, with reasons |

The review matrix provides no fixed weighting of "one experiment = N points" and assigns no automatic weight by citation count; if used for certainty-of-evidence assessment of clinical interventions, appropriate risk-of-bias tools and formal frameworks such as GRADE must be used for the corresponding task (Guyatt et al., 2008, BMJ; Sterne et al., 2016, BMJ; Sterne et al., 2019, BMJ).

### 3. Why Is Bias Structure More Important Than the "Method Name"?

The following is an **illustrative discrimination table**, not a final assessment of any published brain-region function:

| Evidence source | Questions it is good at discriminating | Possible shared blind spots | Which method types make combination more meaningful |
| --- | --- | --- | --- |
| **Task-based fMRI** | Whole-brain activity distribution under a task condition | Task confounds, the indirect hemodynamic nature of BOLD, threshold/ROI decisions | Lesions, TMS, single-unit recording, independent tasks |
| **Neuronal recording** | Activity–behavior relationships with high spatiotemporal precision | Selective cell sampling, motion/arousal confounds, dependence of stimulus/neuron pairs | Reversible intervention, behavioral controls, structural connectivity |
| **Lesion studies** | Causal clues from damaged structure and lost behavior | Disconnection, compensation, nonrandom lesions, co-damage to other structures | Reversible targeted intervention, individualized functional localization |
| **TMS/optogenetics/local inactivation** | Causal contributions of specific times and accessible circuits | Unphysiological stimulation, spread to neighboring regions, compensation, state dependence | Natural-task recording, lesions, new species or new tasks |
| **Multi-cohort prediction** | External predictability on unseen data | Cohort selection, site/scanner confounding, label and model leakage | Mechanistic intervention, heterogeneous-source cohorts, sensitivity analysis |
| **Systematic review / meta-analysis** | Distribution of estimates across studies and systematic inconsistency | Publication bias, duplicated source studies, differing estimands | Raw-data recomputation, prospective replication, and cross-design triangulation |

Independence of imaging ROIs is also a basis for cross-method convergence: if significant brain regions are selected on the same data and their effects then tested in that data, the so-called "discovery + confirmation" is not two independent pieces of evidence (Kriegeskorte et al., 2009, Nat Neurosci).

Image-based pooling also needs to distinguish **coordinate-based meta-analysis** (CBMA/ALE) from **image-based meta-analysis** (IBMA): collecting only reported peak coordinates cannot fully preserve each study's spatial statistical signal; clustered hotspots must not be taken to mean "the same anatomical coordinate is necessarily significant in every original study" (Salimi-Khorshidi et al., 2009, NeuroImage; Eickhoff et al., 2012, NeuroImage; Müller et al., 2018, Neurosci Biobehav Rev).

### 4. Two Basic Limitations of Quantitative Integration

**(1) More results do not necessarily mean stronger evidence.** Multiple effects derived from the same data are correlated; multiple papers reusing the same cohort, or multiple meta-analyses including largely the same studies, fail the premise of "adding independent samples." Statistical pooling should deduplicate, flag overlaps, and account for correlations among effect sizes; robust variance or appropriate multilevel methods may be needed (Hedges et al., 2010, Res Synth Methods; Higgins et al., 2003, BMJ).

**(2) Formal multiplication of Bayesian evidence requires independence.** For a hypothesis `H` and its alternative `¬H`, the joint Bayes factor of two pieces of evidence is `P(E1,E2 | H) / P(E1,E2 | ¬H)`. Only under necessary assumptions such as **conditional independence of the two pieces of evidence given H and given ¬H** can the joint ratio be written as the product of the individual Bayes factors. In reality, shared databases, shared analysis pipelines, and common confounding undermine the legitimacy of such direct multiplication. **This paragraph is a logical explanation of a probability rule, not an empirical Bayes factor computed for any brain-science conclusion** (Lawlor et al., 2016, Int J Epidemiol; Ioannidis, 2005, PLoS Med).

### 5. Four Issues to Distinguish Especially When Doing a Meta-Analysis

- **Are effects comparable?** When the direction is the same but ages, brain-region definitions, tasks, and measurement indicators differ, a "common mean effect" may be scientifically uninformative; report a range or stratified results rather than a single value where necessary (Villner & Bottai, 2025, Stat Med).
- **Is heterogeneity explained?** I² estimates a statistical proportion attributable to between-study differences and is affected by uncertainty and design; a small I² cannot rule out common systematic bias (Higgins et al., 2003, BMJ).
- **How do small-study effects/publication bias affect conclusions?** Funnel-plot asymmetry is a warning rather than a "proof of fabrication" detector; combine it with sensitivity analyses and unpublished material when important (Egger et al., 1997, BMJ; Mathur & VanderWeele, 2022, Annu Rev Public Health).
- **Are the statistical operations themselves correct?** Treating SD as SE, mishandling multi-arm studies, mechanically choosing models by I², or overinterpreting subgroups can all make a beautiful pooled forest plot yield a wrong conclusion (Kanellopoulou et al., 2025, Cochrane Evid Synth Methods).

## Key Studies and Reproducibility

### 1. Evolution of Concepts and Methods: Different Papers Support Different Levels of Claims

| Evidence route | Representative resources and evidence type | What it actually adds | Main limitations |
| --- | --- | --- | --- |
| **Convergent and discriminant validity** | Multitrait–multimethod matrix (Campbell & Fiske, 1959, Psychol Bull) | Emphasizes that measuring the same construct should converge and measuring different constructs should discriminate | Measurement agreement is not causal discovery |
| **Multidimensional causal evidence consideration** | Bradford Hill's perspective on causal assessment (Hill, 1965, Proc R Soc Med) | Emphasizes dimensions such as temporal order, alternative explanations, and cross-design information | Cannot serve as a scorecard that mechanically accumulates evidence items |
| **Statistical methods for synthesizing evidence** | Funnel plots, I², and robust methods for dependent effects (Egger et al., 1997, BMJ; Higgins et al., 2003, BMJ; Hedges et al., 2010, Res Synth Methods) | Help characterize bias, heterogeneity, and dependence | Do not automatically repair errors in original experimental designs |
| **Triangulation methods** | Epidemiological triangulation and cross-method research commentary (Lawlor et al., 2016, Int J Epidemiol; Munafò & Davey Smith, 2018, Nature) | Emphasizes the same target question with mutually different key biases | Some biases cannot be quantified accurately or their direction identified |
| **Research transparency and replication** | Independent replication projects and National Academies terminology (Open Science Collaboration, 2015, Science; NASEM, 2019, NAP Report; Munafò et al., 2017, Nat Hum Behav) | Establish conditions for replication, sharing, and re-evaluation | Replication pass rates cannot simply be treated as a node's "probability of being true" |
| **Risk-of-bias tools** | ROBINS-I, RoB 2, GRADE, PRISMA (Sterne et al., 2016, BMJ; Sterne et al., 2019, BMJ; Guyatt et al., 2008, BMJ; Page et al., 2021, BMJ) | Distinguish design bias, certainty of evidence, and reporting transparency | Frameworks have different targets and cannot replace one another |
| **2025 advances in evidence synthesis** | Triangulation reviews, synthesis-method reviews, and editorial commentary (Gutierrez et al., 2025, Eur J Epidemiol; Villner & Bottai, 2025, Stat Med; Wolters, 2025, Eur J Epidemiol) | Systematize bias mapping, heterogeneity, and cross-design synthesis | Mainly methodological derivations and domain examples, not new brain-mechanism findings |

### 2. Brain-Science Example 1: How Does Cross-Scale Evidence on the Hippocampus Actually "Converge"?

| Research level | Representative original evidence | Value added relative to other levels | Conclusions that cannot be assembled |
| --- | --- | --- | --- |
| **Human lesions / memory behavior** | Memory impairment after bilateral medial temporal lobe damage in humans (Scoville & Milner, 1957, J Neurol Neurosurg Psychiatry) | Provides lesion evidence for some processes of recent memory formation/retention | Lesions include multiple structures and cannot alone prove "place cells are responsible for all memory" |
| **Rodent single neurons** | Place-related firing in the hippocampus of freely moving rats (O'Keefe & Dostrovsky, 1971, Brain Res) | Shows the hippocampus contains recordable neural representations related to spatial location | Correlated firing does not equal behavioral necessity or sufficiency |
| **Rat navigation lesions** | Impaired hidden-goal spatial navigation after hippocampal damage (Morris et al., 1982, Nature) | Links the hippocampus to behaviorally demanding spatial outcomes in animals | Navigation and human episodic memory are not the same measurement task |
| **Cross-species theoretical integration** | Review of hippocampal memory research in rats, monkeys, and humans (Squire, 1992, Psychol Rev) | Helps organize differences across species, memory systems, and tasks | A review is not a new independent experiment and cannot be double-counted with source studies |
| **Cell-ensemble causal intervention** | Hippocampal cell ensembles labeled during learning, later optogenetic activation triggers fear-memory expression (Liu et al., 2012, Nature) | Adds interventional evidence for the relationship between a specific ensemble and memory expression | Evoking freezing does not prove the ensemble is sufficient for all human recollection |

**Appropriate synthesis statement:** The hippocampal system has converging evidence for multiple memory/spatial processes; different experiments respectively support place-related representations, clues to necessity in specific memory/navigation tasks, and interventional effects on specific cell ensembles. **Inappropriate statement:** that all these papers are verifying exactly the same memory algorithm, or that sufficiency and necessity have been demonstrated for every kind of memory. The historical cross-species review is an integration, not a new randomized replication (Squire, 1992, Psychol Rev; Lawlor et al., 2016, Int J Epidemiol).

### 3. Brain-Science Example 2: How Did Attention Research Move from "Convergence" to "Falsifiable Division of Labor"?

**Recording level:** In macaque visual association cortex, when competing objects shared a receptive field, the attentional target influenced neural responses, supporting the view that attention participates in sensory coding (Moran & Desimone, 1985, Science).

**Intervention level:** Subthreshold microstimulation of the FEF could enhance corresponding V4 visual signals in a location-specific manner, showing that intercortical control has an operable causal role rather than all response enhancement coming from the sensory organ itself (Moore & Armstrong, 2003, Nature).

**Counterexample level:** Reversible inactivation of the superior colliculus impaired performance on some attentional selection tasks while some recorded cortical attention-related enhancement remained. This does not negate the measurements of the first two experiments but does refute the **strong sufficiency claim** that "whenever classical cortical gain occurs, perceptual attention must be normal" (Zénon & Krauzlis, 2012, Nature).

**Therefore, convergence of evidence does not require all results to have the same direction and metrics.** If a result conflicts with a strong model but fits a more specific, distributed mechanistic model, the conclusion should be revised and the specific circuit or time window specified rather than hiding the counterexample. Such handling can sometimes be more valuable than adding a tenth fMRI activation paper (Munafò & Davey Smith, 2018, Nature; Lawlor et al., 2016, Int J Epidemiol).

### 4. Brain-Science Example 3: Why Can "Multiple Confirmations" from the Same Data Be Unreliable?

**Different statistical interpretations:** Studies in which multiple teams analyzed the same dataset show that even when professionals are performing reasonable analyses, results change with analytic choices; the 2018 cross-domain project and the 2020 fMRI project each provide practical cases. **Multiple analysts are not multiple independent batches of subjects**, so their results cannot be directly treated as multiple neurobiological replications (Silberzahn et al., 2018, Adv Methods Pract Psychol Sci; Botvinik-Nezer et al., 2020, Nature).

**Shared analytic artifacts:** In imaging studies, the false-positive control of some cluster-inference methods is inadequate; if multiple teams consistently use the same method, they may repeat the same error. This classic benchmark study published a correction, and its limitations apply only under specific method conditions, not to all imaging studies (Eklund et al., 2016, PNAS).

**Larger samples can also be affected by shared bias:** A large 2022 brain–behavior association study illustrated sample-size and replicability problems for specific weak-effect studies; a 2025 audit of automated processing of developmental MRI in large cohorts further showed that poor-quality scans/processing artifacts can produce false positives or false negatives in associations. **Increasing N cannot automatically eliminate systematic measurement bias**, nor can "large sample" be miswritten as "cross-design causal convergence" (Marek et al., 2022, Nature; Elyounssi et al., 2025, Nat Neurosci).

**Additional limits of reverse inference:** If multiple neuroimaging studies all report "a region was activated," one needs to assess whether that region is also frequently activated in other psychological tasks. Only activation information discriminative for a specific construct can support stronger inferences about mental processes (Poldrack, 2006, Trends Cogn Sci; Campbell & Fiske, 1959, Psychol Bull).

### 5. New Developments in 2025: Systematic Bias Mapping and Automated Assisted Synthesis

A 2025 methods review in health sciences decomposed evidence triangulation into **the target causal question, key biases of different designs, potential bias directions, and relationships among evidence**, using health outcomes as cases; this logic is instructive for cross-design argumentation in brain science, but because it applies to population-exposure research one cannot directly substitute its estimands for questions of neural-circuit manipulation (Gutierrez et al., 2025, Eur J Epidemiol).

A review of research-synthesis methods that year surveyed hierarchical models, bias adjustment, Bayesian approaches, and other integration methods, emphasizing design and population heterogeneity. Another work attempted to have large language models extract and organize causal evidence across designs; it shows automation has the potential to reduce the workload of material organization, **but does not mean models can automatically judge whether the scientific estimands of different papers are truly the same, or automatically eliminate errors in literature extraction** (Villner & Bottai, 2025, Stat Med; Shi et al., 2025, Nat Commun).

A methodological commentary on triangulation in the neuro-immune interdisciplinary field emphasizes the relationship between different scales, mechanistic explanations, and systemic theories, reminding brain-science researchers that when interpreting genes/cells/circuits/behavior they cannot arbitrarily substitute lower- and higher-level data as equivalent evidence (Liaghat & Konsman, 2024, Brain Behav Immun).

### 6. How Should Independent Replication, Negative Results, and Disagreement Be Recorded?

| Situation | Appropriate way to record | Most valuable next test |
| --- | --- | --- |
| Multiple new samples with the same task support the result | "Same-method replication supported; samples/labs and heterogeneity checked" | Cross-task/cross-method tests and stricter controls |
| Different techniques support the same specific mechanism | "Cross-method support; possible shared biases listed" | Interventions that distinguish outcomes under the alternative model |
| Multiple papers from the same original cohort | "Multiple analyses/secondary studies; **not new independent samples**" | Truly external samples and independent pipelines |
| Original significant, replication nonsignificant | "Result uncertain/heterogeneous; do not directly judge the study wrong" | Compare effect sizes, intervals, power, and operational differences |
| Intervention direction seemingly conflicts with observational result | "Need to separate co-occurrence, necessity, and sufficiency claims" | Redefine the tasks and time windows for necessity/sufficiency |
| Only model simulation succeeds | "Computable in principle; **no corresponding biological causal validation yet**" | Explicit in vivo recording or interventional counterfactual test |
| Multiple studies share the same artifact | "Apparent convergence may be explained by shared bias" | Independent measurement/QC, blinded recomputation, additional negative controls |

What matters scientifically is the ability to **explain disagreement**: different tasks or species producing different actual effects may themselves be progress; a failed replication should not automatically be viewed as dishonesty by the original authors (NASEM, 2019, NAP Report; Open Science Collaboration, 2015, Science; Yarkoni, 2022, Behav Brain Sci).

## Currently Fairly Stable Conclusions

1. **Mere "agreement across many papers" does not constitute strong convergence; shared data, assumptions, and biases must be checked.** In particular, distinguish replication, data reuse, multiple analyses by the same team, and genuinely complementary research designs (Lawlor et al., 2016, Int J Epidemiol; Munafò & Davey Smith, 2018, Nature; Hedges et al., 2010, Res Synth Methods).

2. **The most persuasive case for cross-method convergence is when different methods provide discriminating results with different key bias sources for the same specific claim.** Convergent validity must be paired with discriminant validity; if all methods are driven by the same task difficulty or measurement artifact, agreement in direction does not resolve the problem (Campbell & Fiske, 1959, Psychol Bull; Gutierrez et al., 2025, Eur J Epidemiol).

3. **Computational reproducibility, independent replication, and convergence of causal evidence answer different questions and should be recorded side by side.** The first checks the original analysis chain, the second tests consistency of new observations, and the third tries to have different evidence types jointly rule out competing explanations (NASEM, 2019, NAP Report; Munafò et al., 2017, Nat Hum Behav; Lawlor et al., 2016, Int J Epidemiol).

4. **Brain-region activity, causal necessity, and sufficiency must be argued separately.** The examples of hippocampal recording/lesion/optogenetics and attention-system recording/stimulation/inactivation show that multiscale evidence can strengthen some conclusions while limiting overly strong unified-mechanism claims (Scoville & Milner, 1957, J Neurol Neurosurg Psychiatry; Morris et al., 1982, Nature; Liu et al., 2012, Nature; Moran & Desimone, 1985, Science; Zénon & Krauzlis, 2012, Nature).

5. **Meta-analysis is a quantitative synthesis tool but does not automatically remove bias, dependence, or heterogeneity in the original studies.** Inclusion criteria, handling of multiple effects from one study, comparability of estimands, small-study effects, and statistical implementation all directly affect its interpretation (Egger et al., 1997, BMJ; Higgins et al., 2003, BMJ; Müller et al., 2018, Neurosci Biobehav Rev; Mathur & VanderWeele, 2022, Annu Rev Public Health; Kanellopoulou et al., 2025, Cochrane Evid Synth Methods).

6. **Negative results and differences unpredicted by theory are part of convergence of evidence.** When designs disagree, the first step is to analyze bias and the true scope of applicability, not merely count articles supporting the argument (Wolters, 2025, Eur J Epidemiol; Gutierrez et al., 2025, Eur J Epidemiol; Yarkoni, 2022, Behav Brain Sci).

7. **Transparent material organization and automated tools can facilitate convergence of evidence but cannot replace specific design/bias evaluation.** In particular, recent cross-paper automated extraction and large-cohort MRI processing should retain human source-text review, version tracking, and external validation (Shi et al., 2025, Nat Commun; Elyounssi et al., 2025, Nat Neurosci; Page et al., 2021, BMJ).

## Controversies and Inferential Boundaries

### 1. Can Consistent Results Across Methods Be Called "Causal Proof"?

Consistency alone cannot be called causal proof. Reasons may include shared unmeasured confounding across studies, inadequate control conditions, or all techniques relying on a misplaced construct. Causal language should at least examine temporal order, actual interventions, competing models, confounding, potential selection mechanisms, and the scope of generalization. Hill's perspective on causal judgment is a set of considerations, not a mechanical checklist in which "satisfying several items proves guilt/causation" (Hill, 1965, Proc R Soc Med; Lawlor et al., 2016, Int J Epidemiol; Sterne et al., 2016, BMJ).

### 2. Does Triangulation Require Every Piece of Evidence to Be "Perfectly Independent"?

No, and it is rarely achievable. More important is identifying and dispersing the most serious biases as far as possible; if the main biases of two designs may point in the same direction, the strength of convergence is weakened; if their bias sources differ and some biases should have produced opposite-direction results while observations still agree, the inference may be stronger. But judging bias direction requires specific evidence; one cannot substitute "assumed independence" for verification (Lawlor et al., 2016, Int J Epidemiol; Gutierrez et al., 2025, Eur J Epidemiol).

### 3. Why Can an "Overall Significant" Meta-Analysis Not Replace Evidence Evaluation?

If included studies have different estimands, the mean can be precise yet scientifically confused. Funnel-plot asymmetry, dependent effect sizes, errors in multi-arm trials, and inappropriate subgroups can distort the pooled result, and significance does not exclude selective reporting or methodological bias. Basic neuroscience should be especially cautious about directly pooling values from single-cell changes, animal behavior, patient symptoms, or fMRI under different tasks into one effect size (Egger et al., 1997, BMJ; Hedges et al., 2010, Res Synth Methods; Mathur & VanderWeele, 2022, Annu Rev Public Health; Kanellopoulou et al., 2025, Cochrane Evid Synth Methods).

### 4. Do Consistent Imaging "Hotspots" Mean the Same Brain Region or Neural Circuit?

No. Group spatial normalization, task instructions, BOLD responses, and the practice of reporting only thresholded peaks all affect where co-occurrence appears and how it is interpreted. ALE and other coordinate-based meta-analyses can assess cross-study spatial convergence, but convergence of peak coordinates does not imply the same cell type, circuit connectivity, or direct causal manipulation; full statistical maps and independent lesions/interventions usually provide different constraints (Salimi-Khorshidi et al., 2009, NeuroImage; Eickhoff et al., 2012, NeuroImage; Müller et al., 2018, Neurosci Biobehav Rev; Poldrack, 2006, Trends Cogn Sci).

### 5. What Is the Most Common Logical Leap in Writing "There Are Many Types of Evidence" as a Causal Chain?

Writing **a brain region firing during a task** as "it encodes a certain mental construct," then as "it causes that construct to arise," and finally as "it is necessary for this ability in all species." Each step requires new discriminating evidence. Activation of a molecule or cell ensemble during learning also does not mean it constitutes the sole causal pathway for all behavioral stages (Poldrack, 2006, Trends Cogn Sci; Liu et al., 2012, Nature; Yarkoni, 2022, Behav Brain Sci).

### 6. Why Can High-Quality Independent Replication Also Fail?

Sample sampling, operationalization, developmental stage, memory task, measurement scale, or analytic settings may change the true effect; a null result may also lack precision. Evaluation should compare effect sizes and intervals, whether controls are equivalent, statistical power, and whether predicted true moderators exist, rather than taking a binary significance verdict as the whole of the replication result (Open Science Collaboration, 2015, Science; Button et al., 2013, Nat Rev Neurosci; NASEM, 2019, NAP Report).

### 7. Does Convergence of Evidence Equal "The Broader It Is, the More It Should Be Generalized Across Species"?

No. Human hippocampal lesions, neuronal recordings in newborn mice/adult rats, and nonhuman-primate attention tasks each target different systems. Cross-species convergence deserves attention, but it cannot mask differences in hippocampal long-axis function, task type, development, and cell identity. More generally, the choice of tasks and materials itself constrains broad conceptual generalization in psychology and brain science (Squire, 1992, Psychol Rev; Yarkoni, 2022, Behav Brain Sci).

### 8. Could Consensus Across Multiple Studies Be the Same Error Repeated Together?

Yes. A failed imaging statistical threshold, a shared structural MRI quality problem, or systematic bias from using the same preprocessing script can all make multiple papers point in the same direction. Larger samples, more runs, or multiple software versions do not automatically eliminate common errors. Priority should be given to validation with independent sampling, independent measurement, and different bias structures (Eklund et al., 2016, PNAS; Botvinik-Nezer et al., 2020, Nature; Elyounssi et al., 2025, Nat Neurosci).

### 9. Can a Single Score Automatically Evaluate the "Strength of Convergence of Evidence"?

There is currently insufficient basis to set universal precise numbers for all brain-science concepts. Clinical interventions have systems such as GRADE and RoB 2 tailored to specific designs; using them as a "review heuristic" for research nodes is acceptable, but one cannot add one fMRI, one single-cell study, and one theoretical model to obtain "evidence credibility 87%" (Guyatt et al., 2008, BMJ; Sterne et al., 2019, BMJ; Gutierrez et al., 2025, Eur J Epidemiol).

### 10. Can 2025 AI Evidence-Synthesis Tools Already Replace Expert Judgment?

Not yet. Automated summarization and cross-design organization can help with retrieval and data extraction, but key steps—whether the target propositions are truly the same, whether research samples overlap, in which direction measurement bias would push results, and which negative results count as key counterexamples—require explicit checking based on source texts and domain knowledge. Performance achieved by algorithms on specific benchmarks cannot be directly extrapolated to all brain-science causal judgments (Shi et al., 2025, Nat Commun; Villner & Bottai, 2025, Stat Med).

**Overall boundary to retain:** This node organizes methodological principles of convergence of evidence and an actionable framework for literature judgment; it has not performed a systematic search, effect-size pooling, or formal multicenter bias scoring across the whole brain-science field. The final evidence grade for any brain-science claim still requires an independent evidence inventory and falsifiable predictions built around that claim.

## Related Nodes

**Evidence quality candidates:** independent replication, evidence triangulation, convergent and discriminant validity, researcher degrees of freedom, reproducibility, evidence grading, heterogeneity, publication bias, negative results, identification assumptions in causal inference, external validity, reverse inference.

**Methods and models candidates:** systematic review, meta-analysis, ALE coordinate-based meta-analysis, cross-modal data fusion, causal graphs and confounding control, bias-sensitivity analysis, ROBINS-I, RoB 2, GRADE, Bayesian evidence updating, population neural decoding, lesion–symptom mapping, optogenetic causal intervention, cross-pipeline robustness audits.

**Cross-cutting research questions that can be built:** how to determine whether a brain region is necessary or sufficient for a behavior, how in vivo neural recording and human imaging can constrain each other, when cross-species evidence can converge, and why multiple neuroimaging meta-analyses may yield different "core brain regions."

## Key Literature and Resources

In-text citations use **`(Author et al., Year, Journal abbreviation)`**; two authors use `(Author A & Author B, Year, Journal abbreviation)`; institutional reports use the institution name. The table below takes **full paper titles, journal/volume/pages, DOI, resource type, and specific support boundaries** as its main fields. **Original experiments, independent replications, statistical/computational methods, reviews, commentaries, and evidence policy must be understood separately**; cross-scale theoretical reviews cannot be counted as an additional original experiment.

| In-text citation | Authors, year, and full paper title | Journal, volume/pages / institution | DOI / permanent link | Resource type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Scoville & Milner, 1957, J Neurol Neurosurg Psychiatry) | Scoville W. B.; Milner B. (1957). _Loss of recent memory after bilateral hippocampal lesions_ | J Neurol Neurosurg Psychiatry · 20(1):11–21 | [DOI](https://doi.org/10.1136/jnnp.20.1.11) | Original human lesion evidence | Links medial temporal lobe damage to recent-memory impairment; affected by surgical extent, case heterogeneity, and nonspatial memory |
| (Campbell & Fiske, 1959, Psychol Bull) | Campbell D. T.; Fiske D. W. (1959). _Convergent and discriminant validation by the multitrait-multimethod matrix_ | Psychol Bull · 56(2):81–105 | [DOI](https://doi.org/10.1037/h0046016) | Classic measurement-validity method | Different methods measuring the same construct should converge and be distinguishable from different constructs; correlation agreement alone does not establish causation |
| (Hill, 1965, Proc R Soc Med) | Hill A. B. (1965). _The environment and disease: Association or causation?_ | Proc R Soc Med · 58(5):295–300 | [DOI](https://doi.org/10.1177/003591576505800503) | Historical methodology for causal inference | Assesses causal plausibility from multiple kinds of evidence; Hill's perspective is not proof by mechanical item-by-item scoring |
| (O'Keefe & Dostrovsky, 1971, Brain Res) | O'Keefe J.; Dostrovsky J. (1971). _The hippocampus as a spatial map. Preliminary evidence from unit activity in the freely-moving rat_ | Brain Res · 34(1):171–175 | [DOI](https://doi.org/10.1016/0006-8993\(71\)90358-1) | Original single-unit recording in rats | Early discovery of place-related hippocampal firing; does not prove single-cell firing is sufficient and necessary for spatial memory |
| (Morris et al., 1982, Nature) | Morris R. G. M.; Garrud P.; Rawlins J. N. P.; O'Keefe J. (1982). _Place navigation impaired in rats with hippocampal lesions_ | Nature · 297:681–683 | [DOI](https://doi.org/10.1038/297681a0) | Rat lesion + behavior experiment | Hippocampal damage impairs hidden-goal spatial navigation; does not address involvement in all forms of memory |
| (Moran & Desimone, 1985, Science) | Moran J.; Desimone R. (1985). _Selective attention gates visual processing in the extrastriate cortex_ | Science · 229(4715):782–784 | [DOI](https://doi.org/10.1126/science.4023713) | Macaque visual neuronal recording | Spatial attention changes cortical responses to competing visual stimuli; correlation does not prove a single circuit is necessary |
| (Squire, 1992, Psychol Rev) | Squire L. R. (1992). _Memory and the hippocampus: A synthesis from findings with rats, monkeys, and humans_ | Psychol Rev · 99(2):195–231 | [DOI](https://doi.org/10.1037/0033-295X.99.2.195) | Cross-species review / theoretical integration | Synthesizes hippocampal memory functions across species; not a new independent original experiment, and the original journal article has a corrigendum |
| (Egger et al., 1997, BMJ) | Egger M.; Davey Smith G.; Schneider M.; Minder C. (1997). _Bias in meta-analysis detected by a simple, graphical test_ | BMJ · 315(7109):629–634 | [DOI](https://doi.org/10.1136/bmj.315.7109.629) | Diagnosis of small-study effects in meta-analysis | Funnel-plot asymmetry can suggest publication and other biases; asymmetry alone cannot establish fabrication or publication bias |
| (Higgins et al., 2003, BMJ) | Higgins J. P. T.; Thompson S. G.; Deeks J. J.; Altman D. G. (2003). _Measuring inconsistency in meta-analyses_ | BMJ · 327(7414):557–560 | [DOI](https://doi.org/10.1136/bmj.327.7414.557) | Statistical methods for heterogeneity | Explains inconsistency measures such as I²; I² cannot show that all differences are due to confounding |
| (Moore & Armstrong, 2003, Nature) | Moore T.; Armstrong K. M. (2003). _Selective gating of visual signals by microstimulation of frontal cortex_ | Nature · 421:370–373 | [DOI](https://doi.org/10.1038/nature01341) | FEF microstimulation + cortical single-unit recording | Local prefrontal intervention can change V4 visual responses; does not prove all attentive behavior originates uniquely in the FEF |
| (Ioannidis, 2005, PLoS Med) | Ioannidis J. P. A. (2005). _Why most published research findings are false_ | PLoS Med · 2(8):e124 | [DOI](https://doi.org/10.1371/journal.pmed.0020124) | Statistical argument / simulation / 2022 correction | Shows that power, bias, and priors affect research credibility; the title is not a measured proportion across all of science |
| (Poldrack, 2006, Trends Cogn Sci) | Poldrack R. A. (2006). _Can cognitive processes be inferred from neuroimaging data?_ | Trends Cogn Sci · 10(2):59–63 | [DOI](https://doi.org/10.1016/j.tics.2005.12.004) | Reverse-inference analysis of brain imaging | Inferring mental function from regional activation depends on selectivity and priors; network convergence cannot serve as proof of a unique function |
| (Guyatt et al., 2008, BMJ) | Guyatt G. H.; Oxman A. D.; Vist G. E.; et al. (2008). _GRADE: An emerging consensus on rating quality of evidence and strength of recommendations_ | BMJ · 336(7650):924–926 | [DOI](https://doi.org/10.1136/bmj.39489.470347.AD) | Clinical evidence-quality and recommendation framework | Distinguishes certainty of evidence from strength of recommendations; not a uniform scoring standard for all basic neuroscience |
| (Kriegeskorte et al., 2009, Nat Neurosci) | Kriegeskorte N.; Simmons W. K.; Bellgowan P. S. F.; Baker C. I. (2009). _Circular analysis in systems neuroscience: The dangers of double dipping_ | Nat Neurosci · 12(5):535–540 | [DOI](https://doi.org/10.1038/nn.2303) | Statistical methodology in neuroscience / simulation | Nonindependent ROI selection and validation can inflate significance and effects; independent selection is not double dipping |
| (Salimi-Khorshidi et al., 2009, NeuroImage) | Salimi-Khorshidi G.; Smith S. M.; Keltner J. R.; Wager T. D.; Nichols T. E. (2009). _Meta-analysis of neuroimaging data: A comparison of image-based and coordinate-based pooling of studies_ | NeuroImage · 45(3):810–823 | [DOI](https://doi.org/10.1016/j.neuroimage.2008.12.039) | Comparison of neuroimaging meta-analysis methods | Image-level and coordinate-level pooling carry different information; similarity of reported peak coordinates does not imply whole-image homogeneity |
| (Hedges et al., 2010, Res Synth Methods) | Hedges L. V.; Tipton E.; Johnson M. C. (2010). _Robust variance estimation in meta-regression with dependent effect size estimates_ | Res Synth Methods · 1(1):39–65 | [DOI](https://doi.org/10.1002/jrsm.5) | Meta-regression method for dependent effect sizes | Multiple effect sizes from the same study require handling dependence; they cannot simply serve as additional independent studies |
| (Eickhoff et al., 2012, NeuroImage) | Eickhoff S. B.; Bzdok D.; Laird A. R.; Kurth F.; Fox P. T. (2012). _Activation likelihood estimation meta-analysis revisited_ | NeuroImage · 59(3):2349–2361 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.09.017) | Neuroimaging ALE method | Convergence in coordinate space requires modeling cross-study random effects and spatial uncertainty; the method does not prove region-specific causation |
| (Liu et al., 2012, Nature) | Liu X.; Ramirez S.; Pang P. T.; et al. (2012). _Optogenetic stimulation of a hippocampal engram activates fear memory recall_ | Nature · 484:381–385 | [DOI](https://doi.org/10.1038/nature11028) | Mouse neuronal activity tagging + optogenetics | Activating learning-related hippocampal ensembles can evoke fear-memory expression; does not imply all human memory mechanisms have been localized |
| (Zénon & Krauzlis, 2012, Nature) | Zénon A.; Krauzlis R. J. (2012). _Attention deficits without cortical neuronal deficits_ | Nature · 489:434–437 | [DOI](https://doi.org/10.1038/nature11497) | Macaque superior colliculus inactivation + cortical recording | Reduced behavioral attention can coexist with some classical cortical gain; constrains the sufficiency of a single gain mechanism |
| (Button et al., 2013, Nat Rev Neurosci) | Button K. S.; Ioannidis J. P. A.; Mokrysz C.; et al. (2013). _Power failure: Why small sample size undermines the reliability of neuroscience_ | Nat Rev Neurosci · 14:365–376 | [DOI](https://doi.org/10.1038/nrn3475) | Power-methods review | Small samples can make significant results unstable and inflate effects; not a fixed sample threshold for all brain-science research |
| (Open Science Collaboration, 2015, Science) | Open Science Collaboration (2015). _Estimating the reproducibility of psychological science_ | Science · 349(6251):aac4716 | [DOI](https://doi.org/10.1126/science.aac4716) | Independent replication project / meta-research | Replication results and uncertainty vary; cannot be treated as a universal replication rate for brain science |
| (Eklund et al., 2016, PNAS) | Eklund A.; Nichols T. E.; Knutsson H. (2016). _Cluster failure: Why fMRI inferences for spatial extent have inflated false-positive rates_ | PNAS · 113(28):7900–7905 | [DOI](https://doi.org/10.1073/pnas.1602413113) | Imaging statistics benchmark experiment / formal correction | Exposes false-positive problems under some cluster-inference parameters; does not show all fMRI methods fail |
| (Lawlor et al., 2016, Int J Epidemiol) | Lawlor D. A.; Tilling K.; Davey Smith G. (2016). _Triangulation in aetiological epidemiology_ | Int J Epidemiol · 45(6):1866–1886 | [DOI](https://doi.org/10.1093/ije/dyw314) | Theory and cases of causal-evidence triangulation | Key biases of different designs should be largely unrelated and direction-assessable; cross-domain application requires adaptation |
| (Sterne et al., 2016, BMJ) | Sterne J. A. C.; Hernán M. A.; Reeves B. C.; et al. (2016). _ROBINS-I: A tool for assessing risk of bias in non-randomised studies of interventions_ | BMJ · 355:i4919 | [DOI](https://doi.org/10.1136/bmj.i4919) | Bias-assessment tool for nonrandomized intervention studies | Assesses confounding, selection, intervention classification, and reporting; does not directly cover all neurophysiological designs |
| (Munafò et al., 2017, Nat Hum Behav) | Munafò M. R.; Nosek B. A.; Bishop D. V. M.; et al. (2017). _A manifesto for reproducible science_ | Nat Hum Behav · 1:0021 | [DOI](https://doi.org/10.1038/s41562-016-0021) | Initiative for research-method reform | Transparent methods, recomputation, and incentives complement each other; not a randomized trial proving all measures effective |
| (Munafò & Davey Smith, 2018, Nature) | Munafò M. R.; Davey Smith G. (2018). _Robust research needs many lines of evidence_ | Nature · 553:399–401 | [DOI](https://doi.org/10.1038/d41586-018-01023-3) | Commentary on evidence triangulation | Beyond independent replication, evidence with different bias patterns should be included; a methodological commentary, not an independent causal experiment |
| (Müller et al., 2018, Neurosci Biobehav Rev) | Müller V. I.; Cieslik E. C.; Laird A. R.; et al. (2018). _Ten simple rules for neuroimaging meta-analysis_ | Neurosci Biobehav Rev · 84:151–161 | [DOI](https://doi.org/10.1016/j.neubiorev.2017.11.012) | Review of best practices in neuroimaging meta-analysis | Emphasizes inclusion criteria, coordinate information, statistical models, and study independence; not a new neural-function experiment |
| (Silberzahn et al., 2018, Adv Methods Pract Psychol Sci) | Silberzahn R.; Uhlmann E. L.; Martin D. P.; et al. (2018). _Many analysts, one data set: Making transparent how variations in analytic choices affect results_ | Adv Methods Pract Psychol Sci · 1(3):337–356 | [DOI](https://doi.org/10.1177/2515245917747646) | Multiple teams analyzing the same dataset / with correction | Reasonable analytic choices by professionals can still yield different estimates; the number of teams is not the number of independent samples |
| (NASEM, 2019, NAP Report) | National Academies of Sciences, Engineering, and Medicine (2019). _[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] and Replicability in Science_ | NAP Report · National Academies Press | [DOI](https://doi.org/10.17226/25303) | National Academies consensus report | Distinguishes computational reproducibility with the same data from independent replication with new data; terminology may differ across disciplines |
| (Sterne et al., 2019, BMJ) | Sterne J. A. C.; Savović J.; Page M. J.; et al. (2019). _RoB 2: A revised tool for assessing risk of bias in randomised trials_ | BMJ · 366:l4898 | [DOI](https://doi.org/10.1136/bmj.l4898) | Bias tool for randomized trials | Helps judge risk by randomization, deviations from protocol, missing data, and selective reporting; not a universal credibility number |
| (Botvinik-Nezer et al., 2020, Nature) | Botvinik-Nezer R.; Holzmeister F.; Camerer C. F.; et al. (2020). _Variability in the analysis of a single neuroimaging dataset by many teams_ | Nature · 582:84–88 | [DOI](https://doi.org/10.1038/s41586-020-2314-9) | Meta-research on multiple analysis teams in neuroimaging | The same raw fMRI data can yield different statistical conclusions; not an assessment of all teams' motivations |
| (Page et al., 2021, BMJ) | Page M. J.; McKenzie J. E.; Bossuyt P. M.; et al. (2021). _The PRISMA 2020 statement: An updated guideline for reporting systematic reviews_ | BMJ · 372:n71 | [DOI](https://doi.org/10.1136/bmj.n71) | Reporting standard for systematic reviews | Enhances transparency of literature screening and analysis; PRISMA compliance does not guarantee bias has been eliminated |
| (Marek et al., 2022, Nature) | Marek S.; Tervo-Clemmens B.; Calabro F. J.; et al. (2022). _Reproducible brain-wide association studies require thousands of individuals_ | Nature · 603:654–660 | [DOI](https://doi.org/10.1038/s41586-022-04492-9) | Brain–behavior analysis across large imaging cohorts / with correction | Large samples are key to stability for some weak-effect BWAS; should not be extrapolated to high-effect lesion or intervention studies |
| (Mathur & VanderWeele, 2022, Annu Rev Public Health) | Mathur M. B.; VanderWeele T. J. (2022). _Methods to address confounding and other biases in meta-analyses: Review and recommendations_ | Annu Rev Public Health · 43:19–35 | [DOI](https://doi.org/10.1146/annurev-publhealth-051920-114020) | Review of bias-sensitivity methods for meta-analysis | Unmeasurable confounding and bias magnitude must still be examined before pooling effects; a pooled p value cannot replace sensitivity checks |
| (Yarkoni, 2022, Behav Brain Sci) | Yarkoni T. (2022). _The generalizability crisis_ | Behav Brain Sci · 45:e1 | [DOI](https://doi.org/10.1017/S0140525X20001685) | Theoretical critique of construct–measurement–generalization | Convergence of results for the same task/stimuli does not automatically represent broad cognitive constructs; online 2020, volume issue 2022 |
| (Liaghat & Konsman, 2024, Brain Behav Immun) | Liaghat A.; Konsman J. P. (2024). _Methodological advice for the young at heart investigator: Triangulation to build better foundations_ | Brain Behav Immun · 115:737–746 | [DOI](https://doi.org/10.1016/j.bbi.2023.11.003) | Methodological commentary across neuro-immune systems | Advocates multi-method, cross-level, and systems inference; not a new experiment validating a brain circuit |
| (Elyounssi et al., 2025, Nat Neurosci) | Elyounssi S.; Kunitoki K.; Clauss J. A.; et al. (2025). _Addressing artifactual bias in large, automated MRI analyses of brain development_ | Nat Neurosci · 28:1787–1796 | [DOI](https://doi.org/10.1038/s41593-025-01990-7) | Large-scale MRI image-quality audit | Shared motion/image artifacts can create or mask associations; agreement across large samples and multiple outcomes still requires checking shared bias |
| (Gutierrez et al., 2025, Eur J Epidemiol) | Gutierrez S.; Glymour M. M.; Davey Smith G. (2025). _Evidence triangulation in health research_ | Eur J Epidemiol · 40:743–757 | [DOI](https://doi.org/10.1007/s10654-024-01194-6) | 2025 review of bias mapping / triangulation | Emphasizes complementarity of design, confounding, selection, and measurement biases; examples focus on health research rather than brain-region localization |
| (Kanellopoulou et al., 2025, Cochrane Evid Synth Methods) | Kanellopoulou A.; Dwan K.; Richardson R. (2025). _Common statistical errors in systematic reviews: A tutorial_ | Cochrane Evid Synth Methods · 3(2):e70013 | [DOI](https://doi.org/10.1002/cesm.70013) | Methods tutorial / statistical errors in meta-analysis | Points out SD/SE confusion, wrong model selection, and multi-arm trial dependence; not an estimate of error rates in the field |
| (Shi et al., 2025, Nat Commun) | Shi X.; Zhao W.; Chen T.; et al. (2025). _Evidence triangulator: Using large language models to extract and synthesize causal evidence across study designs_ | Nat Commun · 16:7355 | [DOI](https://doi.org/10.1038/s41467-025-62783-x) | Algorithm / research-synthesis tool validation | LLMs can assist cross-design organization; extraction errors, bias mapping, and causal conclusions all require human audit |
| (Villner & Bottai, 2025, Stat Med) | Villner P.; Bottai M. (2025). _A review of methods for research synthesis_ | Stat Med · 44(28–30):e70314 | [DOI](https://doi.org/10.1002/sim.70314) | 2025 review of research-synthesis methods | Pooling plans must account for heterogeneity in design, population, and estimands; statistical synthesis does not automatically yield causal conclusions |
| (Wolters, 2025, Eur J Epidemiol) | Wolters F. J. (2025). _Triangulation in biomedical research: Navigating an ocean of uncertainty_ | Eur J Epidemiol · 40:739–741 | [DOI](https://doi.org/10.1007/s10654-025-01265-2) | Methodological commentary / risk note | Points out that triangulation still requires managing study heterogeneity; does not constitute new independent etiological evidence |

- **Resources and time point:** The publication-period sources referenced in this node span **1957–2025**; proofreading was based on journals, PubMed, publishers, and National Academies sources publicly available before 2026-10-17. This scope was chosen for topical representativeness, **not as an exhaustive database search or a formal systematic review**.
- **Known errata:** Squire (1992, Psychol Rev) has a journal corrigendum; Eklund et al. (2016, PNAS) has a [formal correction](https://doi.org/10.1073/pnas.1612033113); Ioannidis (2005, PLoS Med) has a [2022 correction](https://doi.org/10.1371/journal.pmed.1004085) revising formulas in tables; Marek et al. (2022, Nature) has a [publisher correction](https://doi.org/10.1038/s41586-022-04692-3); Silberzahn et al. (2018, Adv Methods Pract Psychol Sci) also has a journal correction. These errata are not counted as additional independent original studies; if their formulas, figures, or data are cited precisely, the corrected version must be checked first.
- **Evidence-type note:** Methodological reviews, thought commentaries, tool introductions, algorithm benchmarks, multi-team same-data studies, and actual independent experiments answer different questions. That a tool can complete image organization, literature extraction, or statistical pooling does not mean its causal inference is automatically valid in all brain-science contexts.
