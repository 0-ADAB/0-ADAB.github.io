---
publish: true
type: concept
title: "External Validity"
axis: Evidence and Reasoning
category: "Evidence Quality"
core: false
description: "External validity evaluates whether an observation or causal effect from a particular study can be supported by evidence for generalization to a clearly specified target population, species, task, time, environment, and implementation conditions."
aliases:
  - External validity
  - Generalizability of research findings
  - external validity
  - generalizability
tags:
  - Type/Concept
  - Layer/World
review_status: needs_review
agent: "GPT-6"
---

# External Validity

> **One-sentence definition:** **External validity** is an evidence-based evaluation of whether the conclusions of a study can extend beyond **the actual participants, stimuli, tasks, settings, timing, and modes of implementation of the study** to apply to a **pre-specified target context or target population**. It is not a permanent property of a study or sample; the same experimental result may have strong external validity for one kind of subject and insufficient evidence for another (Shadish et al., 2002, Houghton Mifflin; Rothwell, 2005, Lancet; Simons et al., 2017, Perspect Psychol Sci).

**Key reading point:** Finding a relationship in a controlled setting and that relationship still holding in other people, other species, other tasks, or even real clinical settings are two different questions. External validity is not about blindly pursuing "large and representative" samples, but about **declaring where generalization is intended, which changes in conditions might change the conclusion, and what cross-condition evidence supports the generalization** (Yarkoni, 2022, Behav Brain Sci).

## Quick Understanding

Suppose researchers use a laboratory task to find that a certain brain region is active while a mouse learns to turn left or right, and that a specific manipulation changes the mouse's choice. This conclusion may hold in the original experiment, but the claim "this brain region has the same function in all voluntary human actions" is still several steps away from verification: Are human and mouse circuits comparable? Is the behavioral construct of the turning task the same as that of real-life decision-making? Is the effect preserved under different sensory cues, rewards, and stress conditions? Are the cell types and doses of the intervention comparable? Cross-species cell classification studies have indeed found both conserved features and important differences; one cannot assume equivalence merely from brain regions with the same name or from homologous cells (Hodge et al., 2019, Nature; Bakken et al., 2021, Nature).

The same problem arises in human research. If an "attentional neuromarker" predicts attention task performance in a dataset of healthy adults, this provides evidence of predictive ability **under those testing conditions**, but does not yet prove it can be used for screening children, patients with cognitive impairments, or different hospitals. Conversely, **truly independent testing** on different datasets can strengthen the credibility of a given extrapolation claim (Rosenberg et al., 2016, Nat Neurosci; Scheinost et al., 2019, NeuroImage).

The six most common questions about external validity are:

1. **For whom?** Do the participants come only from a single university, one age group, a particular disease stage, or a conveniently recruited population?
2. **Under what circumstances?** How do laboratory tasks, stimuli, rewards, social interactions, and natural environments differ?
3. **For what behavior or signal?** Does the same measure still represent the same construct in a new context?
4. **At what time?** Can acute experiments, developmental stages, post-intervention training, and long-term follow-up be extrapolated to one another?
5. **Through what mechanism?** Do the circuits that operate in the source setting still function the same way in the target setting?
6. **With what kind of evidence?** Direct cross-setting replication, cross-sample prediction, cross-species mechanistic comparison, or statistical transport relying on explicit assumptions?

Writing external validity clearly prevents confusion between "an inference is supported in this paradigm" and "it holds in all brains." This is also the basic starting point for studying behavioral contexts, natural behavior, and diversity of psychological samples (Henrich et al., 2010, Behav Brain Sci; Krakauer et al., 2017, Neuron; Datta et al., 2019, Neuron).

## Concept Definition and Boundaries

### 1. External Validity Concerns **Specific Conclusions and Targets**

A rigorous statement requires four elements: **what the source study is, what proposition is being generalized, what the target population/setting is, and what premises are required for transport**. Without a target population, "having high external validity" is almost untestable.

| Adjacent concept | Core question | Key boundary with external validity |
| --- | --- | --- |
| **Internal validity** | Under the actual study conditions, is the relationship or causal effect obtained credible? | High internal validity does not guarantee applicability across settings; but without a reliable source effect, there is no effect to transport safely |
| **Measurement validity** | Are the task, scale, BOLD, or electrophysiological measure sufficient to support a construct interpretation? | Measures with the same name may mean different things in two populations/species; this is an important prerequisite for extrapolation, not the whole of external validity |
| **Replication / reproducibility** | To what extent do compatible results emerge when the study is rerun? | Replication under the same conditions tests the stability of the source conclusion; replication with changed conditions can also test generalization boundaries |
| **Statistical power** | Given a specific true effect and test, what is the probability of detection? | A larger N can increase information, but cannot automatically repair sample selection bias or a mismatch with the target setting |
| **Ecological validity** | In what ways do the experimental task and setting correspond to the real-world activities of interest? | "Looking like reality" does not guarantee generalizable inferences; simple tasks can also provide strong mechanistic evidence for a well-defined construct |
| **Measurement invariance** | Are readings comparable across groups, times, or conditions? | Non-invariant measures can create apparent group differences and hinder external generalization |
| **Generalizability** | Often refers to generalizing from a research sample to a target population that includes it or shares the same population | Terminology is not fully consistent across the literature; one should specify whether source and target overlap |
| **Transportability** | Often refers to transporting a causal effect obtained in a source setting to a different target population/setting | Emphasizes causal structure, effect modification, target covariates, and identifiability; not merely checking that two groups are demographically similar |
| **External validation of predictive models** | Once the model is locked, how does it perform on new samples, new sites, or new time periods? | Generalizable prediction does not prove the same causal mechanism, nor does it guarantee that intervention effects can be transported |

Classic study design emphasizes generalization across the dimensions of participants, interventions, settings, and outcomes; the causal transport literature further reframes this as a question of **whether the target population's causal effect is identifiable**. Generalization from trial → target can be called generalization or transportability; **different authors are not fully consistent in how they name source–target set relations**, so priority should be given to writing out the mathematical target and sampling scheme (Shadish et al., 2002, Houghton Mifflin; Pearl & Bareinboim, 2014, Stat Sci; Dahabreh et al., 2020, Stat Med).

### 2. "Lab vs. Real World" Is Not a High/Low Dichotomy

Carefully controlled laboratory tasks can reduce interference and improve identification of specific causal effects, but may omit the actions, motivations, social factors, and strategies present in natural settings. Naturalistic observations cover a wider range of behavior but may make it harder to rule out confounding or precisely manipulate variables. The two should be complementary: **first specify exactly what behavior needs to be explained, then compare mechanistic predictions across settings**. Computational ethology and neurobehavioral research are working to enrich the quantifiable link between experimental tasks and natural actions (Anderson & Perona, 2014, Neuron; Krakauer et al., 2017, Neuron; Datta et al., 2019, Neuron).

### 3. "A Representative Sample" Is Not a Necessary and Sufficient Condition for All Generalization

**Not every biased sample is incapable of extrapolation.** If the causal effect under study is insensitive to the sampled variables and environmental factors, some effects may still be transportable even when the source sample differs from the target population in age, education, or cultural composition. Conversely, a sample that appears highly "representative" may be unsuitable for the target inference if the task, implementation procedure, or outcome definition differs from the target scenario (Rothwell, 2005, Lancet; Pearl & Bareinboim, 2014, Stat Sci).

The core is not "all variables are the same in source and target," but rather: **are the key variables that would modify the target effect identified, measured, and supported with common support?** For unknown effect modifiers, insufficient overlap, or non-invariant outcome measures, simply adding more participants cannot remedy the problem (Stuart et al., 2011, J R Stat Soc A; Westreich et al., 2017, Am J Epidemiol).

### 4. The Level of Inference Must Be Explicit

- **Mechanistic level:** Whether a certain ion channel or cellular pathway has a similar function under comparable conditions.
- **Task level:** Whether the experimental manipulation produces a similar effect under another set of stimuli, rewards, or behavioral readouts.
- **Individual level:** Whether a group-average association describes the changes in one person over time.
- **Population level:** Whether the average effect in one participant sample still represents the target age, culture, or disease distribution.
- **Clinical/practice level:** Whether predictive or therapeutic benefit still holds after changes in the intervention protocol, equipment, and follow-up conditions.

Levels cannot be crossed by intuition. "Homologous cell classes" does not equal "homologous whole-animal behavior," and "stable average between-group effects" does not equal "being able to judge a particular patient reliably" (Fisher et al., 2018, PNAS; Hodge et al., 2019, Nature; Marek & Laumann, 2025, Neuropsychopharmacology).

## Structure and Mechanisms (Where Applicable)

> This section discusses the **inferential structure of external generalization**, not the biological mechanisms inside nerve cells.

### 1. The Testing Chain from Experimental Facts to Generalizable Claims

**Research conclusion in the source setting → explicit definition of the target population/scenario → inventory of differences in samples, stimuli, tasks, and measurements → hypotheses about effect modification and mechanistic stability → independent cross-context testing or statistical transport → applicable scope and uncertainty in the target setting.**

At each step, falsifiable predictions should be listed: if one claims "the choice mechanism triggered by reward does not depend on the specific sensory modality," it should be tested in visual, auditory, and other matched tasks; if one claims a brain marker can be used in a new hospital, external validation should be carried out at the new site with locked preprocessing and models (Simons et al., 2017, Perspect Psychol Sci; Scheinost et al., 2019, NeuroImage).

### 2. Standardization and Transportability of Causal Effects

Let $S=1$ denote the source trial and $T$ the target population to which generalization is desired; let $Z$ be baseline variables comparable in both populations that may affect the treatment effect. For a binary treatment $A$, the target average treatment effect can be written as:

$$
\mathrm{ATE}_{T}
=E_T[Y(1)-Y(0)]
=\sum_z E_{S=1}[Y(1)-Y(0)\mid Z=z]P_T(Z=z).
$$

This is an **identifiability expression that holds when the conditions are satisfied**, not a universal formula that can be plugged into any study; continuous $Z$ corresponds to an integral. The important conditions it requires usually include:

1. **The source effect estimate is credible.** Randomization or a defensible identification design, accurate treatment implementation and outcome measurement.
2. **Conditional effects are transportable.** Given sufficient $Z$, the treatment effects in the source and target settings are the same, or any difference has a structurally explicit modeled explanation.
3. **Common support / positivity.** Every combination of $Z$ requiring inference in the target has usable comparable observations in the source data; for populations with no coverage at all, pure weighting cannot "create" empirical support.
4. **Treatment, outcome, and measurement comparability.** If the experimental drug dose, the actually implemented version of rehabilitation training, or the outcome definition changes, one should state whether they still represent the same intervention proposition.
5. **The target covariate distribution is observable or has a credible source.** Incorrect target population definitions, unrepresentative target data, and extreme weights all undermine interpretation.

For related conditions and standardization, propensity-of-participation weighting, and doubly robust estimation, see the causal generalization and transport literature (Cole & Stuart, 2010, Am J Epidemiol; Stuart et al., 2011, J R Stat Soc A; Pearl & Bareinboim, 2014, Stat Sci; Westreich et al., 2017, Am J Epidemiol; Dahabreh et al., 2020, Stat Med).

### 3. A Back-Checked Hypothetical Example: Why Might Two Populations Have Different Means?

The following are entirely **hypothetical teaching values, not real trial results from the literature**. Suppose an intervention has a true average effect of 2 units in a low-risk group and 8 units in a high-risk group, and that the conditional effects in both groups **remain the same** in the source and target settings.

| Condition | Low-risk group | High-risk group | Weighted average effect |
| --- | --- | --- | --- |
| Composition of the source trial | 70% | 30% | $0.70\times2+0.30\times8=3.8$ |
| Composition of the target population | 20% | 80% | $0.20\times2+0.80\times8=6.8$ |

Under this minimal hypothetical scenario, the source-population average effect estimated by the trial, **3.8**, cannot directly describe the target-population average effect, **6.8**. Weighting the source results by the target/source stratum weights allows back-calculation to **6.8**, provided both target strata are represented in the source data and all key effect modifiers have been addressed.

This is **not "the source trial was done wrong"**: it shows that the source trial and the target population answer different average-effect questions. Nor should this example be read as statistical weighting naturally eliminating all selection bias—weights are powerless against unobservable effect modification, severe lack of common support, and inconsistent target measurement (Stuart et al., 2011, J R Stat Soc A; Westreich et al., 2017, Am J Epidemiol).

### 4. Common Evaluation Approaches and What They Can and Cannot Do

| Method | What it mainly answers | When it helps | What it cannot solve |
| --- | --- | --- | --- |
| Direct cross-context experiment | Does the target relationship recur in another laboratory, population, or task? | Target data can actually be obtained, and tasks/treatments are comparable | Different results cannot automatically be attributed to one specific cause |
| Sample/target population covariate table | How much do the two groups differ on observable effect modifiers? | Age, disease, recruitment source, and other important covariates are observable | Cannot prove that unmeasured effect modifiers do not exist |
| Propensity scores, standardization, and weighting | Estimate the target population average effect under identifiability assumptions | A credible source effect, target covariates, and common support are available | Uncovered target populations, differences in intervention versions, or failure of conditional stability |
| External validation of a locked model on different samples | Are predictions, error, and calibration still acceptable at new sites/time periods? | Neuroimaging classification, prediction, or risk scoring tools | Does not directly prove that the model's predictors have a causal role |
| Design sensitivity analysis | How sensitive is the conclusion if an effect modifier, weight, or sample composition changes? | Main uncertainties are known and reasonable scenarios can be specified | Cannot turn unobserved behaviors/species into real evidence |
| Multi-task / cross-species mechanistic experiments | Can conserved structures support functional analogies in different biological contexts? | Comparable homologous circuits, appropriate behavioral tasks, and transportable interventions | Same-named molecules, cells, or brain regions are not sufficient to guarantee full functional equivalence |

The sample–target population similarity index proposed by Tipton is a **statistical description of specific covariates and sample overlap**, not an "external validity score for a study"; prevention program research also shows how to assess differences between trial participants and the target population (Stuart et al., 2015, Prev Sci). A 2026 clinical methods application further illustrates that even for the same completed randomized trial, defining "all those eligible for the trial" or "those who might receive the therapy in the real world" as the target population are extrapolation tasks requiring separate justification (Tipton, 2014, J Educ Behav Stat; Young et al., 2026, Epidemiology).

### 5. Specific Transport Paths in Brain Science

**Behavioral tasks → natural behavior.** Neural activity measured in head-fixed two-alternative forced-choice tasks in mice may partly arise from licking, facial, bodily, and other spontaneous movements; recordings of natural activity can reveal common variables omitted by simplified tasks. Two sets of original recordings in 2019 provided a strong reminder of this, but do not mean that laboratory tasks have all lost their value (Musall et al., 2019, Nat Neurosci; Stringer et al., 2019, Science).

**Rodents → humans.** Comparative transcriptomics can reveal shared cell subtype structure, but humans and mice differ in cell proportions, laminar distribution, gene expression, and morphology; cross-species cellular analysis of motor cortex in humans, marmosets, and mice also shows both similarities and unique features. The appropriate inference is to **determine which level may be conserved and which level requires additional testing**, rather than broadly asserting "animal research cannot be extrapolated" (Hodge et al., 2019, Nature; Bakken et al., 2021, Nature).

**Adults → children / the elderly / clinical populations.** Brain imaging–behavior relationships in adults do not necessarily apply to developmental or aging stages; large longitudinal and multi-cohort brain development reference models show that age changes can be assessed more systematically, while sample composition, scan harmonization, and cross-site validation remain important (Bethlehem et al., 2022, Nature).

**Training data → new data.** Cross-validation within a single dataset typically first measures model performance under similar data-generating conditions; rigorous external validation should consider new individuals, new scanners, new hospitals, new time periods, and different label distributions. Cross-validation estimates themselves may have wide uncertainty intervals with small samples, and data leakage and repeated tuning further affect conclusions (Varoquaux, 2018, NeuroImage; Scheinost et al., 2019, NeuroImage).

**Group means → individuals.** Stable brain–behavior associations at the group level may be insufficient to explain dynamic changes within one person; individual-level mechanistic hypotheses should be tested with sufficiently dense longitudinal designs (Fisher et al., 2018, PNAS; Marek & Laumann, 2025, Neuropsychopharmacology).

## Key Studies and Reproducibility

### 1. Support and Limitations of Different Evidence Lines

| Evidence line | Representative studies | Existing support | What should not be over-generalized |
| --- | --- | --- | --- |
| Study design and clinical application boundaries | (Shadish et al., 2002, Houghton Mifflin; Rothwell, 2005, Lancet) | Inference targets include populations, settings, intervention conditions, and outcomes | Not all studies require a probabilistically representative sample to infer mechanisms |
| Transport of causal effects to a target population | (Cole & Stuart, 2010, Am J Epidemiol; Pearl & Bareinboim, 2014, Stat Sci; Dahabreh et al., 2020, Stat Med) | Trial conclusions can be expressed as target population estimates under bounded assumptions | Balance on measured covariates is insufficient to prove that all effect modification has been controlled |
| Representativeness and reporting frameworks | (Henrich et al., 2010, Behav Brain Sci; Rad et al., 2018, PNAS; Simons et al., 2017, Perspect Psychol Sci) | Point out population skew and recommend clearly defining generalization boundaries | Do not directly prove that every neural mechanism is culturally heterogeneous |
| Generalization of predictive patterns to new subjects | (Wager et al., 2013, N Engl J Med; Rosenberg et al., 2016, Nat Neurosci) | Some physiological and cognitive predictive patterns can be tested across different experimental datasets | Does not represent clinical validity already established for all diseases and equipment settings |
| External validation methods for predictive models | (Varoquaux, 2018, NeuroImage; Scheinost et al., 2019, NeuroImage) | Independent preprocessing, rigorous splitting, and out-of-sample testing are key | Stratified cross-validation cannot automatically replace genuine out-of-domain validation |
| Laboratory tasks and natural actions | (Anderson & Perona, 2014, Neuron; Musall et al., 2019, Nat Neurosci; Stringer et al., 2019, Science; Datta et al., 2019, Neuron) | Rich behavioral tracking can reveal variables uncontrolled in simplified paradigms | More natural tasks may also introduce new confounds |
| Cross-species mechanistic similarities and differences | (Hodge et al., 2019, Nature; Bakken et al., 2021, Nature) | Homologous cell classifications provide empirical layered support while revealing molecular differences | Correspondence of cell transcriptomes does not imply correspondence of arbitrary pharmacological/behavioral effects |
| Cross-age, multi-cohort neuroimaging references | (Bethlehem et al., 2022, Nature; Kang et al., 2024, Nature) | Multi-cohort data and design optimization can improve some extrapolation and replication problems | Larger samples do not mean all participant populations are covered |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] of population brain–behavior associations | (Marek et al., 2022, Nature; Marek & Laumann, 2025, Neuropsychopharmacology) | Many smaller effects require sufficient information to replicate robustly | "Stable association" does not equal cross-cultural/clinical/individual causal validity |
| Different definitions of the clinical target population | (Young et al., 2026, Epidemiology) | The same trial can raise different transport questions for different real-world target populations | A cardiovascular intervention methods case, not an independent experimental replication in neuroscience |

### 2. WEIRD Bias Is a Warning, Not a Universal Verdict of Invalidity

A classic 2010 review pointed out that many conclusions in human psychology come from small samples in **Western, Educated, Industrialized, Rich, and Democratic (WEIRD)** societies; a 2018 work continued the discussion of population representativeness and writing practices in published research (Henrich et al., 2010, Behav Brain Sci; Rad et al., 2018, PNAS).

The conclusion supported by this evidence is: **there is a need to test whether culture, education, institutions, language, and life experience change a given effect, rather than assuming they are necessarily irrelevant**. It does not support the converse claims that "all brain science experiments based on university students are invalid" or "only globally random sampling permits the study of any universal mechanism." Especially in basic synaptic physiology, single visual mechanisms, or specific lesion studies, the target population may already be narrow.

### 3. Replication Is Not Generalization, and Generalization Is Not the Same Effect Size

If a psychological task replicates smoothly in the same university, with the same equipment and similar students, this supports the **reproducibility** of the task-specific effect; only if it still holds across ages, cultures, stimuli, rewards, or recording environments does support for the corresponding **external validity** gradually accumulate. But changes in effect size across settings may reflect genuine effect modification rather than necessarily indicating that one experiment failed (Simons et al., 2017, Perspect Psychol Sci; Yarkoni, 2022, Behav Brain Sci).

Studies should record "**which conditions were held constant, which were changed, and what effect differences the changes were expected to produce**." If task items mean different things in different cultures, measurement comparability must first be repaired; if an intervention requires different doses at different ages, the consistency of the actually implemented versions must be discussed; if the target population is not covered by the source sample, it may be impossible to identify the target effect from existing data at all (Rothwell, 2005, Lancet; Westreich et al., 2017, Am J Epidemiol).

### 4. Reliability, Power, Reproducibility, and External Validity Should Be Assessed Together but Not Confused

Individual scores on common cognitive tasks may be unstable on retest; the retest performance of commonly used task fMRI individual measures also has limitations. These are issues of **measurement and individual-difference use**, not proof that any group-mean mechanistic interpretation of the task is inadmissible (Hedge et al., 2018, Behav Res Methods; Noble et al., 2019, NeuroImage; Elliott et al., 2020, Psychol Sci).

On the other hand, large-sample empirical work on brain–phenotype associations indicates that some smaller effects tend to yield unstable results at common sample sizes; improving sampling design, longitudinal measurement, and population composition can enhance reproducibility, but **whether existing samples cover the new target context** remains a separate evidentiary task (Marek et al., 2022, Nature; Kang et al., 2024, Nature).

### 5. A Practical Checklist for Auditing "Generalization Claims"

| What the authors want to generalize | What must be specified | Study designs providing stronger support | Red flags |
| --- | --- | --- | --- |
| A specific psychological task measures a general cognitive ability | Whether the construct and response processes of the task are comparable across groups | Cross-group task decomposition, invariance testing, multiple stimuli and tasks | Assuming the same psychological ability is measured solely from the same scale title |
| An intervention in mice reveals human brain mechanisms | Whether homologous circuits, behavioral readouts, intervention time windows, and functions correspond | Cross-species cell/circuit mapping and functional validation with comparable tasks | "The knockout works in mice, so it must work the same way in humans" |
| A neurobiomarker can be used in hospitals | Whether the target disease spectrum, sites, equipment, labels, and intervention policies are consistent | Locked algorithms, multicenter external validation, calibration, and subgroup checks | Claiming broad clinical validity after repeated CV on the same dataset |
| A controlled experiment can guide real-world settings | What new variables or different resource constraints exist in real-world settings | Lab-to-field bridging, cross-setting interventions, preregistered boundary tests | Calling a setting "ecologically valid" simply because it looks realistic |
| A trial effect can be generalized to the social population | Target population definition, effect modification, common support, and outcome comparability | Explicit trial-to-target standardization, weighting, or a new randomized trial in the target | Claiming transport is fully proven after comparing only demographic tables |
| A group effect applies to every individual | Whether between-group and within-individual processes are the same | Sufficient individual longitudinal records, individualized prediction, and testing on new individuals | Inferring the mechanism of a single patient from a significant group correlation |
| The study has been "independently replicated" and is therefore universal | Which dimensions were held constant and which were systematically changed in the replication | Preregistered tests across teams, ages, tasks, devices, and times | Substituting repeated reanalysis of the same data for genuine external testing |

## Relatively Stable Conclusions at Present

1. **External validity is always relative to a clearly specified target population and intended use.** There are no unconditional claims of being "equally valid for all people and all situations"; clearly stating the sample, setting, stimuli, timing, and intervention conditions is the starting point for auditing extrapolation (Shadish et al., 2002, Houghton Mifflin; Rothwell, 2005, Lancet; Simons et al., 2017, Perspect Psychol Sci).
2. **Internal and external validity do not substitute for each other, nor need they be designed as a trade-off.** Controlled experiments can first establish interpretable local effects, and then progressively extend the applicable domain through multi-task, cross-group experiments or assumption-supported statistical transport (Pearl & Bareinboim, 2014, Stat Sci; Dahabreh et al., 2020, Stat Med).
3. **Statistical transport has explicit identifiability conditions, especially effect-modifier variables, treatment and outcome comparability, and common support.** Propensity scores/reweighting can help adjust for observed differences, but cannot conjure nonexistent target-stratum data or resolve all unknown mechanistic changes (Stuart et al., 2011, J R Stat Soc A; Westreich et al., 2017, Am J Epidemiol; Young et al., 2026, Epidemiology).
4. **Brain science especially needs to distinguish levels in extrapolation.** Human and mouse cortical cell classifications may be partly conserved, while specific molecular features and behavioral effects may differ; neural activity measured in fixed tasks is also affected by widespread spontaneous movement and background state (Hodge et al., 2019, Nature; Bakken et al., 2021, Nature; Musall et al., 2019, Nat Neurosci).
5. **External prediction requires genuinely independent data contexts and a locked analysis pipeline.** Effective prediction of neuroimaging patterns on new datasets is positive evidence, but internal cross-validation cannot automatically replace validation across sites, time periods, or clinical populations (Wager et al., 2013, N Engl J Med; Rosenberg et al., 2016, Nat Neurosci; Varoquaux, 2018, NeuroImage; Scheinost et al., 2019, NeuroImage).
6. **Increasing sample size, improving test–retest reliability, and raising replication success rates can improve research credibility, but are insufficient on their own to prove external validity.** Whether target conditions change and whether constructs are comparable require independent experimental and theoretical grounds (Elliott et al., 2020, Psychol Sci; Marek et al., 2022, Nature; Yarkoni, 2022, Behav Brain Sci; Marek & Laumann, 2025, Neuropsychopharmacology).

## Controversies and Boundaries of Inference

### 1. Which Is More Important: "Representative Sampling" or "Transportable Mechanisms"?

For descriptive population rates (such as the prevalence of a symptom in a population), sampling representativeness of the target population has direct importance; for the average causal effect of a specific intervention, one also needs to know **for whom or under what conditions the effect changes**, and consider the treatment definition and target population. Matching sample composition can increase confidence, but **demographic similarity alone does not guarantee that the underlying mechanisms are the same**; conversely, a biased sample may still support generalization to a specific target when conditional effects are genuinely stable (Cole & Stuart, 2010, Am J Epidemiol; Tipton, 2014, J Educ Behav Stat).

### 2. Does "The Closer an Experiment Is to Real Life, the Higher Its External Validity" Hold?

Not automatically. Natural settings contain richer but harder-to-control behavioral variables and can help reveal states missed in the lab; but without clear manipulated variables, feedback records, or controls, it may also be harder to determine which mechanism is operating. A carefully simplified experiment can test a well-defined mechanism, and then organized bridging experiments can test its conditions of applicability—this is more reliable than evaluating external validity by "scenario realism" alone (Anderson & Perona, 2014, Neuron; Datta et al., 2019, Neuron; Krakauer et al., 2017, Neuron).

### 3. Can "Homologous Cells and Brain Regions" Guarantee Cross-Species Functional Equivalence?

No. Humans and mice have matchable transcriptomic cell classes, but also differences in morphology, proportions, laminar distribution, and gene expression; comparisons of motor cortex in humans, marmosets, and mice likewise show that homology is not identity. For drug targets and clinical disease mechanisms, one must continue to verify **receptor expression, microcircuits, network states, behavioral readouts, and intervention parameters**, rather than stopping the argument after a single molecular correspondence (Hodge et al., 2019, Nature; Bakken et al., 2021, Nature).

### 4. Does "Being Able to Predict across Samples" Equal "Understanding the Psychological Construct"?

No. A model may obtain predictive performance by using age, motion, site, or other non-target information correlated with the target label. External prediction supports a statistical use; to claim that a unique mechanism of attention, pain, or psychiatric disease has been identified requires further testing of constructs, confounds, and intervention effects. Likewise, activation of a brain region does not guarantee that a particular psychological process necessarily exists (Poldrack, 2006, Trends Cogn Sci; Wager et al., 2013, N Engl J Med; Scheinost et al., 2019, NeuroImage).

### 5. Can "Large, Cross-Site Data" Prove That Results Generalize to Everyone?

No. Large samples enhance the statistical stability of the target population average effect, but if different studies lack certain ages, cultures, disease stages, or technical environments, there may still be no direct information about the target domain. Large lifespan brain charts and BWAS design analyses provide positive examples of cross-dataset modeling, while also reminding us to attend to harmonization, sample limitations, and inference targets (Bethlehem et al., 2022, Nature; Kang et al., 2024, Nature).

### 6. When Does a Result "Failing to Replicate" in a New Setting Count as a Counterexample?

First determine the boundary claimed by the source conclusion: if it was originally claimed only for trained healthy adults, different results in newborns or patients do not constitute a direct refutation of the original limited proposition; but if the authors claimed the effect is a "universal mechanism of all human brains," then such differences directly limit its universality. One must also compare measurement invariance, statistical power, task implementation, and intervention fidelity; otherwise "no significance under changed conditions" by itself is insufficient to identify effect heterogeneity (Simons et al., 2017, Perspect Psychol Sci; Yarkoni, 2022, Behav Brain Sci).

### 7. What Are the Risks of Assigning a Single "High/Medium/Low Score" to External Validity?

The risk lies in compressing qualitatively different generalization paths into a single number: a mouse cellular physiology paper may be highly transportable to similar neurons and stimulus conditions, yet have weak external evidence for human cognition or patient outcomes; a clinical multi-site predictive model may have strong out-of-sample evidence in the target population but does not answer the causal mechanism of the predicted construct.

**A more appropriate way of recording** is to evaluate separately:

- **Target scope:** Where did the paper originally claim to generalize?
- **Conditions tested:** Which people, species, settings, tasks, and times were actually covered?
- **Effect modifiers found:** Which changes make the results substantially different?
- **Untested key boundaries:** Under what conditions does the claim remain reasonable but unverified conjecture?
- **Next discriminating experiment:** What new data could overturn or narrow the current generalization claim?

External validity should not be automatically upgraded because a paper has many citations, was published in a certain journal, or has more significant statistical results (Rothwell, 2005, Lancet; Marek & Laumann, 2025, Neuropsychopharmacology).

## Related Nodes

- **[[TBF-BS/EN/04_Evidence and Reasoning/04_Evidence and Reasoning|04_Evidence and Reasoning]] Axis / Evidence Quality:** measurement validity; statistical power; reproducibility; reliability; construct validity; sample representativeness; selection bias; ecological validity; transportability; measurement invariance; effect heterogeneity.
- **[[TBF-BS/EN/04_Evidence and Reasoning/04_Evidence and Reasoning|04_Evidence and Reasoning]] Axis / Inference Methods:** internal validity; target population; trial standardization; effect modification; common support and positivity; causal inference; preregistration and scope-of-applicability statements.
- **[[TBF-BS/EN/03_Methods and Models/03_Methods and Models|03_Methods and Models]] Axis:** cross-species comparative studies; cross-laboratory replication; neuroimaging external validation; multi-site data harmonization; target population weighting; propensity-of-participation scores; individualized models; computational ethology; cross-task bridging experiments.
- **[[TBF-BS/EN/02_Research Objects and Scales/02_Research Objects and Scales|02_Research Objects and Scales]] Axis:** mouse and human cortex; central executive network (an initial draft was generated; Vault to be verified); boundary cells; AMPA receptors.
- **[[TBF-BS/EN/01_Scientific Questions/01_Scientific Questions|01_Scientific Questions]] Axis:** [[TBF-BS/EN/01_Scientific Questions/Movement and Action/How Does the Brain Select Actions|How Does the Brain Select Actions]]; How the [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum|Cerebellum]] Contributes to [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Learning|Motor Learning]]; How the [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum|Cerebellum]] Uses Error Signals to Correct Movement; Whether Long-Term Potentiation Is Involved in Memory Formation (each node needs to state its species, circuit, and task extrapolation conditions one by one).
- **[[TBF-BS/EN/05_Applications and Translation/05_Applications and Translation|05_Applications and Translation]] Axis:** clinical transport of neuroimaging biomarkers; animal models of neurological drugs; extrapolation of rehabilitation protocols; cross-population use of digital neurocognitive assessments.

## Key Literature and Resources

**Unified citation convention:** The text uses `(Author et al., Year, Journal Abbreviation)`, retaining both surnames for two authors; monographs use the publisher in place of the journal. The table below contains original authors and titles, formal publication information, DOI/stable entry, nature of the resource, main support, and limitations. **This is a narrative selection of resources with evidence boundaries, not a systematic review conducted under a preregistered protocol.**

| In-text citation | Authors, year, and paper/monograph title | Journal, volume/pages / publication information | DOI / permanent link | Nature of resource | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Shadish et al., 2002, Houghton Mifflin) | Shadish, W. R., Cook, T. D., & Campbell, D. T. (2002). Experimental and Quasi-Experimental Designs for Generalized Causal Inference. | Houghton Mifflin; monograph | [Original entry](https://books.google.com/books?id=bhLLmgEACAAJ) | Classic methods monograph | Includes generalization of treatments, participants, settings, and outcomes in study design; a normative framework that cannot automatically validate a given brain experiment. |
| (Rothwell, 2005, Lancet) | Rothwell, P. M. (2005). External validity of randomised controlled trials: "To whom do the results of this trial apply?" | Lancet 365:82–93 | [Original entry](https://doi.org/10.1016/S0140-6736\(04\)17670-8) | Clinical methods review | Shows that even well-conducted randomized trials may have limited extrapolation due to inconsistencies in inclusion/exclusion, follow-up, and clinical context. |
| (Poldrack, 2006, Trends Cogn Sci) | Poldrack, R. A. (2006). Can cognitive processes be inferred from neuroimaging data? | Trends Cogn Sci 10:59–63 | [Original entry](https://doi.org/10.1016/j.tics.2005.12.004) | Methods review / reverse inference | Brain region activity and psychological processes are not one-to-one; construct measurement and extrapolation issues are related but distinct. |
| (Cole & Stuart, 2010, Am J Epidemiol) | Cole, S. R., & Stuart, E. A. (2010). Generalizing evidence from randomized clinical trials to target populations: The ACTG 320 trial. | Am J Epidemiol 172:107–115 | [Original entry](https://doi.org/10.1093/aje/kwq084) | Original methods application / clinical data | Demonstrates standardizing trial effects to an explicitly defined target population; depends on measured effect modifiers and model assumptions. |
| (Henrich et al., 2010, Behav Brain Sci) | Henrich, J., Heine, S. J., & Norenzayan, A. (2010). The weirdest people in the world? | Behav Brain Sci 33:61–83 | [Original entry](https://doi.org/10.1017/S0140525X0999152X) | Cross-cultural review / theoretical commentary | WEIRD sample skew challenges universal human psychological assumptions; does not mean every psychological law is necessarily culture-dependent. |
| (Stuart et al., 2011, J R Stat Soc A) | Stuart, E. A., Cole, S. R., Bradshaw, C. P., & Leaf, P. J. (2011). The use of propensity scores to assess the generalizability of results from randomized trials. | J R Stat Soc A 174:369–386 | [Original entry](https://doi.org/10.1111/j.1467-985X.2010.00673.x) | Methods research / program evaluation | Uses propensity of trial participation to compare sample and target population; can only handle differences on measured covariates. |
| (Wager et al., 2013, N Engl J Med) | Wager, T. D., Atlas, L. Y., Lindquist, M. A., et al. (2013). An fMRI-based neurologic signature of physical pain. | N Engl J Med 368:1388–1397 | [Original entry](https://doi.org/10.1056/NEJMoa1204471) | Original study / multi-sample neuroimaging | Validated neural patterns of heat-induced pain across several sample groups; not a universal certification for all clinical pain or cross-device use. |
| (Anderson & Perona, 2014, Neuron) | Anderson, D. J., & Perona, P. (2014). Toward a science of computational ethology. | Neuron 84:18–31 | [Original entry](https://doi.org/10.1016/j.neuron.2014.09.005) | Research outlook / behavioral methods | Advocates quantifiable measurement of natural behavior; ecological scenario realism cannot be directly equated with mechanistic generalizability. |
| (Pearl & Bareinboim, 2014, Stat Sci) | Pearl, J., & Bareinboim, E. (2014). External validity: From do-calculus to transportability across populations. | Stat Sci 29:579–595 | [Original entry](https://doi.org/10.1214/14-STS486) | Causal inference theory | Studies cross-setting causal transportability via selection diagrams; identifiability depends on explicit structural assumptions. |
| (Tipton, 2014, J Educ Behav Stat) | Tipton, E. (2014). How generalizable is your experiment? An index for comparing experimental samples and populations. | J Educ Behav Stat 39:478–501 | [Original entry](https://doi.org/10.3102/1076998614558486) | Methods and simulation / sample comparison | Assesses trial sample representativeness and weighting conditions via observable covariate similarity; the index is not a validity score. |
| (Stuart et al., 2015, Prev Sci) | Stuart, E. A., Bradshaw, C. P., & Leaf, P. J. (2015). Assessing the generalizability of randomized trial results to target populations. | Prev Sci 16:475–485 | [Original entry](https://doi.org/10.1007/s11121-014-0513-z) | Original application / prevention programs | Assesses applicability of trial results in implementation settings; still limited by selection mechanisms and covariate measurement. |
| (Rosenberg et al., 2016, Nat Neurosci) | Rosenberg, M. D., Finn, E. S., Scheinost, D., et al. (2016). A neuromarker of sustained attention from whole-brain functional connectivity. | Nat Neurosci 19:165–171 | [Original entry](https://doi.org/10.1038/nn.4179) | Original study / brain connectivity prediction | Demonstrates cross-dataset prediction on specified datasets and tasks; does not mean the model is unconditionally applicable to children, disease, or clinical settings. |
| (Krakauer et al., 2017, Neuron) | Krakauer, J. W., Ghazanfar, A. A., Gomez-Marin, A., MacIver, M. A., & Poeppel, D. (2017). Neuroscience needs behavior: Correcting a reductionist bias. | Neuron 93:480–490 | [Original entry](https://doi.org/10.1016/j.neuron.2016.12.041) | Research stance / methods review | Decomposing behavioral questions is indispensable for neural causal explanation; a methodological claim rather than a single experimental proof of a behavioral mechanism. |
| (Simons et al., 2017, Perspect Psychol Sci) | Simons, D. J., Shoda, Y., & Lindsay, D. S. (2017). Constraints on generality (COG): A proposed addition to all empirical papers. | Perspect Psychol Sci 12:1123–1128 | [Original entry](https://doi.org/10.1177/1745691617708630) | Methodological recommendation / reporting framework | Recommends stating generalization boundaries for persons, settings, and materials; not a uniform generalization grade derived from statistical computation. |
| (Westreich et al., 2017, Am J Epidemiol) | Westreich, D., Edwards, J. K., Lesko, C. R., Stuart, E., & Cole, S. R. (2017). Transportability of trial results using inverse odds of sampling weights. | Am J Epidemiol 186:1010–1014 | [Original entry](https://doi.org/10.1093/aje/kwx164) | Causal statistical methods | Describes a transport method using inverse odds of sampling weights; reliable extrapolation is impossible with unobserved effect modification or missing common support. |
| (Fisher et al., 2018, PNAS) | Fisher, A. J., Medaglia, J. D., & Jeronimus, B. F. (2018). Lack of group-to-individual generalizability is a threat to human subjects research. | PNAS 115:E6106–E6115 | [Original entry](https://doi.org/10.1073/pnas.1711978115) | Original longitudinal data + theory | Group-average associations are not the same as within-individual dynamic relationships; not all group models are non-individualizable. |
| (Hedge et al., 2018, Behav Res Methods) | Hedge, C., Powell, G., & Sumner, P. (2018). The reliability paradox: Why robust cognitive tasks do not produce reliable individual differences. | Behav Res Methods 50:1166–1186 | [Original entry](https://doi.org/10.3758/s13428-017-0935-1) | Original test–retest / methods analysis | Robust group-mean tasks do not necessarily distinguish individuals reliably, limiting individual-difference extrapolation; does not negate within-group experimental effects. |
| (Rad et al., 2018, PNAS) | Rad, M. S., Martingano, A. J., & Ginges, J. (2018). Toward a psychology of Homo sapiens: Making psychological science more representative of the human population. | PNAS 115:11401–11405 | [Original entry](https://doi.org/10.1073/pnas.1721165115) | Sampling status analysis / recommendations | Points out limitations of psychology sample coverage and extrapolation to human universality; a field-level observation. |
| (Varoquaux, 2018, NeuroImage) | Varoquaux, G. (2018). Cross-validation failure: Small sample sizes lead to large error bars. | NeuroImage 180:68–77 | [Original entry](https://doi.org/10.1016/j.neuroimage.2017.06.061) | Computational validation / methods assessment | Cross-validation results for small-sample brain prediction have great uncertainty; internal CV cannot replace out-of-sample testing at new sites. |
| (Datta et al., 2019, Neuron) | Datta, S. R., Anderson, D. J., Branson, K., Perona, P., & Leifer, A. (2019). Computational neuroethology: A call to action. | Neuron 104:11–24 | [Original entry](https://doi.org/10.1016/j.neuron.2019.09.038) | Methods outlook / computational ethology | Advocates integrating decomposition of naturalistic behavior with neural recording; does not automatically fix sample selection or causal confounding. |
| (Hodge et al., 2019, Nature) | Hodge, R. D., Bakken, T. E., Miller, J. A., et al. (2019). Conserved cell types with divergent features in human versus mouse cortex. | Nature 573:61–68 | [Original entry](https://doi.org/10.1038/s41586-019-1506-7) | Original cross-species single-nucleus transcriptomics | Cortical cell classes show both conservation and human–mouse differences; homologous class names cannot guarantee consistent pharmacological or circuit function. |
| (Musall et al., 2019, Nat Neurosci) | Musall, S., Kaufman, M. T., Juavinett, A. L., Gluf, S., & Churchland, A. K. (2019). Single-trial neural dynamics are dominated by richly varied movements. | Nat Neurosci 22:1677–1686 | [Original entry](https://doi.org/10.1038/s41593-019-0502-4) | Original mouse behavior + whole-cortex imaging | Spontaneous and task-associated movements significantly affect cortical readouts; fixed experimental contexts may omit natural behavioral variables. |
| (Noble et al., 2019, NeuroImage) | Noble, S., Scheinost, D., & Constable, R. T. (2019). A decade of test-retest reliability of functional connectivity: A systematic review and meta-analysis. | NeuroImage 203:116157 | [Original entry](https://doi.org/10.1016/j.neuroimage.2019.116157) | Systematic review / imaging test–retest | Functional connectivity reliability depends on the measure and acquisition conditions; reliability is related to but distinct from extrapolation. |
| (Scheinost et al., 2019, NeuroImage) | Scheinost, D., Noble, S., Horien, C., et al. (2019). Ten simple rules for predictive modeling of individual differences in neuroimaging. | NeuroImage 193:35–45 | [Original entry](https://doi.org/10.1016/j.neuroimage.2019.02.057) | Neuroimaging modeling practice recommendations | Gives reporting rules for external testing, splitting, and handling confounds; does not prove that following these rules confers clinical validity. |
| (Stringer et al., 2019, Science) | Stringer, C., Pachitariu, M., Steinmetz, N., et al. (2019). Spontaneous behaviors drive multidimensional, brainwide activity. | Science 364:255–259 | [Original entry](https://doi.org/10.1126/science.aav7893) | Original mouse population imaging | Movement and spontaneous behavior can be broadly correlated with neural activity; does not mean all brain activity is caused by movement. |
| (Dahabreh et al., 2020, Stat Med) | Dahabreh, I. J., Robertson, S. E., Steingrimsson, J. A., Stuart, E. A., & Hernán, M. A. (2020). Extending inferences from a randomized trial to a new target population. | Stat Med 39:1999–2014 | [Original entry](https://doi.org/10.1002/sim.8426) | Statistical tutorial / transport inference | Addresses differing trial target populations, effect modification, and standardization; relies on exchangeability, positivity, and model fit assumptions. |
| (Elliott et al., 2020, Psychol Sci) | Elliott, M. L., Knodt, A. R., Ireland, D., et al. (2020). What is the test-retest reliability of common task-functional MRI measures? New empirical evidence and a meta-analysis. | Psychol Sci 31:792–806 | [Original entry](https://doi.org/10.1177/0956797620916786) | Meta-analysis + test–retest data | Test–retest reliability of common task fMRI individual measures is limited; does not imply group activation contrasts are invalid. |
| (Bakken et al., 2021, Nature) | Bakken, T. E., Jorstad, N. L., Hu, Q., et al. (2021). Comparative cellular analysis of motor cortex in human, marmoset and mouse. | Nature 598:111–119 | [Original entry](https://doi.org/10.1038/s41586-021-03465-8) | Original cross-species single-cell comparison | Identifies shared and unique cellular features of motor cortex across species; class correspondence does not imply identical functional intervention effects. |
| (Bethlehem et al., 2022, Nature) | Bethlehem, R. A. I., Seidlitz, J., White, S. R., et al. (2022). Brain charts for the human lifespan. | Nature 604:525–533 | [Original entry](https://doi.org/10.1038/s41586-022-04554-y) | Multi-cohort original neuroimaging / normative models | Cross-site and age modeling demonstrates the possibility of broad coverage, still depending on data representativeness, harmonization, and out-of-sample testing; has a published correction. |
| (Marek et al., 2022, Nature) | Marek, S., Tervo-Clemmens, B., Calabro, F. J., et al. (2022). Reproducible brain-wide association studies require thousands of individuals. | Nature 603:654–660 | [Original entry](https://doi.org/10.1038/s41586-022-04492-9) | Multi-cohort resampling / brain–behavior association | Many low-effect brain–phenotype associations require high informational content to replicate stably; not a uniform N threshold for all neuroscience experiments. |
| (Yarkoni, 2022, Behav Brain Sci) | Yarkoni, T. (2022). The generalizability crisis. | Behav Brain Sci 45:e1 | [Original entry](https://doi.org/10.1017/S0140525X20001685) | Methods theory / critical argument | The samples and conditions covered by statistical tests are often narrower than the populations covered by verbal claims; online 2020, volume 2022. |
| (Kang et al., 2024, Nature) | Kang, K., Seidlitz, J., Bethlehem, R. A. I., et al. (2024). Study design features increase replicability in brain-wide association studies. | Nature 636:719–727 | [Original entry](https://doi.org/10.1038/s41586-024-08260-9) | Large multi-cohort methods empirical study | Study design and sampling can change standardized effects and their reproducibility; stable replication does not equal completed cross-device/population transport. |
| (Marek & Laumann, 2025, Neuropsychopharmacology) | Marek, S., & Laumann, T. O. (2025). Replicability and generalizability in population psychiatric neuroimaging. | Neuropsychopharmacology 50:52–57 | [Original entry](https://doi.org/10.1038/s41386-024-01960-w) | Methods perspective / psychiatric imaging | Explicitly separates replicability from generalization to target populations; online 2024, volume 2025, with a published correction. |
| (Young et al., 2026, Epidemiology) | Young, J. C., Dahabreh, I. J., James, S., et al. (2026). Extending inferences from a randomized trial to trial-eligible and treatment-candidate target populations: Examples of generalizability and transportability. | Epidemiology 37:603–611 | [Original entry](https://doi.org/10.1097/EDE.0000000000001994) | Original clinical target population transport case | Different target populations can raise different inference questions; the clinical vascular intervention example demonstrates the method only, not direct neurological research. |

- **Sources and evidence types:** The table identifies methods monographs, theoretical/methods papers, clinical data applications, original neuroimaging and cross-species experiments, systematic reviews, and practice recommendations. They are supporting evidence at different levels and should not be accumulated as mutually independent strict replications. This edition prioritizes publishers, PubMed, professional societies, or stable DOI entries; it does not guarantee that every paywalled full text and supplementary dataset was obtained.
- **Year convention:** The paper by Stuart et al. in _J R Stat Soc A_ was published online in 2010, with the formal volume in 2011; Yarkoni's paper first appeared online in 2020, with the formal volume in 2022; the paper by Marek and Laumann appeared online in 2024, with the formal volume in 2025. The text uses the formal volume years and does not treat online and volume appearances as two separate studies.
- **Corrections and versions:** The 2022 _Nature_ brain development atlas by Bethlehem et al. had a correction published that year; the 2025 _Neuropsychopharmacology_ perspective by Marek and Laumann has a subsequent correction. Before citing details and figure values, manually check the publisher's latest revision.
- **Computational example:** The source average effect, target average effect, and stratified weighting back-calculation of the two-level teaching example were each verified with code and found consistent; all numbers are artificially set illustrative parameters, **not real effect sizes or sample compositions from any publication**.
