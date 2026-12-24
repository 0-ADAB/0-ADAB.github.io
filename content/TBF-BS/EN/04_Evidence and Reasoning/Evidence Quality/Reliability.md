---
publish: true
type: concept
title: "Reliability"
axis: Evidence and Reasoning
category: "Evidence Quality"
core: false
description: "Reliability is the degree to which measurement results preserve stable differences or maintain consistency for specified objects, settings, and repeated conditions; its interpretation must distinguish measurement error, true state change, and the specific research purpose."
aliases:
  - Reliability
  - Measurement Reliability
  - measurement reliability
tags:
  - Type/Concept
  - Layer/World
review_status: needs_review
agent: "GPT-6"
---

# Reliability

> **Definition in one sentence:** Reliability evaluates whether measurement scores, under specified objects, time intervals, raters, and acquisition conditions, preserve the differences of interest with acceptable error; it is not a single attribute of an instrument or task that remains constant regardless of the context of use. (Shrout & Fleiss, 1979, Psychol Bull; de Vet et al., 2006, J Clin Epidemiol; Mokkink et al., 2010, J Clin Epidemiol; Koo & Li, 2016, J Chiropr Med)

## Quick Understanding

**The most crucial distinction: an experiment can reliably produce group differences yet be unsuitable for stably ranking different individuals.**

For example, a Stroop or Flanker task may repeatedly yield a mean reaction-time difference across a group of participants, but if that difference between participants is small and each individual's task score fluctuates between two measurements, its test–retest reliability for **stable individual differences** research may be poor. This is the point of the "reliability paradox"; it does not warrant the assertion that the task has no value for testing **within-subject experimental effects**. (Hedge et al., 2018, Behav Res Methods; Enkavi et al., 2019, PNAS; Parsons et al., 2019, Adv Methods Pract Psychol Sci)

Consider also a brain-imaging measure: consistent inter-individual rankings across two scans do not mean the absolute values are identical; mediocre test–retest reliability for a single functional connection does not mean a high-dimensional connectivity map cannot identify the same person. Which reliability index is actually used depends on whether the research question requires comparing **individual rankings, absolute values, short-term states, long-term traits, or the entire pattern**. (Bland & Altman, 1986, Lancet; de Vet et al., 2006, J Clin Epidemiol; Finn et al., 2015, Nat Neurosci; Noble et al., 2019, NeuroImage)

The judgment can be broken down into four questions:

1. **What is being measured?** A reaction-time difference, neural activity amplitude, scale total score, diagnostic classification, or an entire connectome pattern?
2. **Stable for how long?** Adjacent trials within the same experiment, from one day to the next, from one month to the next, or before versus after a specific intervention?
3. **Stable under what conditions?** The same rater, different raters, the same machine, different scanning centers, or different populations?
4. **What is it going to be used for?** Testing average treatment effects, ranking individuals, tracking individual change, or performing clinical threshold classification? (de Vet et al., 2006, J Clin Epidemiol; Mokkink et al., 2010, J Clin Epidemiol; Koo & Li, 2016, J Chiropr Med; Matheson, 2019, PeerJ)

Without answering these questions, merely reporting "this study has high reliability" or "ICC = some value" is scientifically insufficient. In particular, **reliability, absolute agreement, construct validity, and independent replication of the findings** need to be reported separately. (Cronbach & Meehl, 1955, Psychol Bull; Shrout & Fleiss, 1979, Psychol Bull; de Vet et al., 2006, J Clin Epidemiol; Koo & Li, 2016, J Chiropr Med)

## Conceptual Definition and Boundaries

### 1. What Reliability Is and Is Not

In classical test theory (CTT), an observed value can be written as "true score + measurement error." Under applicable assumptions, reliability expresses the proportion of total variance accounted for by the true differences of interest. Here the "true score" is an expected quantity in a statistical model and does not automatically correspond to a complete, objective psychological entity or neural mechanism. (Cronbach, 1951, Psychometrika; Cronbach & Meehl, 1955, Psychol Bull; Sijtsma, 2009, Psychometrika)

Therefore, the following concepts must be strictly distinguished:

| Term | Specific object of judgment | Important boundary |
| --- | --- | --- |
| **Test–retest reliability** | Whether the same objects maintain relative positions or measurement properties over time | Affected by interval length, learning, natural state fluctuations, and sample heterogeneity; not all change is instrument noise. (de Vet et al., 2006, J Clin Epidemiol; Matheson, 2019, PeerJ; Flournoy et al., 2024, NeuroImage) |
| **Internal consistency** | Whether multiple items/trials within a single administration jointly form a score | Often measured by α, ω, or split-half methods; **not equivalent to across-day test–retest reliability**, nor does it automatically prove unidimensionality. (Cronbach, 1951, Psychometrika; Sijtsma, 2009, Psychometrika; Dunn et al., 2014, Br J Psychol; McNeish, 2018, Psychol Methods) |
| **Inter-rater reliability** | How consistent the judgments of multiple raters are about the objects | For continuous data, ICC can be chosen according to the design; for nominal categories, κ is often used. Inter-rater agreement cannot replace diagnostic validity. (Cohen, 1960, Educ Psychol Meas; Landis & Koch, 1977, Biometrics; Shrout & Fleiss, 1979, Psychol Bull) |
| **Intra-rater reliability** | Whether the same rater is consistent across repeated ratings | Must consider memory, changes in training, unblinding of information, and the interval between repeated ratings. (Shrout & Fleiss, 1979, Psychol Bull; Koo & Li, 2016, J Chiropr Med) |
| **Agreement / measurement error** | How much the numerical values of two measurements themselves differ | Suitable for judging instrument interchangeability, individual change, and clinical thresholds; cannot be replaced by a correlation coefficient. (Bland & Altman, 1986, Lancet; de Vet et al., 2006, J Clin Epidemiol; Mokkink et al., 2010, J Clin Epidemiol) |
| **[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] / replicability** | Whether the same data can be recomputed and whether similar scientific effects can be found again in new samples | It evaluates research results and analyses, whereas reliability primarily evaluates measurement instruments and scores; the two concepts influence each other but are not equivalent. (Lazic, 2010, BMC Neurosci; Parsons et al., 2019, Adv Methods Pract Psychol Sci; Marek et al., 2022, Nature) |
| **Construct validity** | Whether measurement results genuinely support the interpretation of the target construct | A wrong measure can still have high reliability if it measures stably; high reliability does not automatically guarantee that the intended theoretical object was measured. (Cronbach & Meehl, 1955, Psychol Bull; Eisenberg et al., 2019, Nat Commun) |

### 2. Reliability Depends on Population Heterogeneity

Relative reliability indices such as ICC compare **differences between objects** alongside **error/time variation within objects**. Thus, even if the absolute error of the measurement process is completely unchanged, ICC can fall whenever the range of true differences between people in the sample narrows; with a highly heterogeneous sample, ICC may appear high. When comparing ICCs across two studies, one must attend to their included populations, distribution ranges, and testing conditions. (de Vet et al., 2006, J Clin Epidemiol; Matheson, 2019, PeerJ)

This is also an important reason why "reliability studies in healthy volunteers cannot directly guarantee that an instrument is equally reliable in patient populations, in a given age group, or in tracking the same individual through an intervention." (de Vet et al., 2006, J Clin Epidemiol; Fisher et al., 2018, PNAS; Matheson, 2019, PeerJ)

### 3. "High Reliability" Should Be Relative to a Specific Use, Not a Fixed Number

The literature sometimes classifies an ICC as "poor/moderate/good/excellent," but such thresholds are **empirical guidelines for a given context**, not universal laws of nature. The practical consequences of the same estimate may differ for group-level average effects, individual risk classification, and clinical measurement change. Priority should be given to reporting confidence intervals, absolute error, the form of the index, and whether pre-specified requirements for the intended use were met. (McGraw & Wong, 1996, Psychol Methods; Koo & Li, 2016, J Chiropr Med; Prinsen et al., 2018, Qual Life Res)

"Reliability = 0.80" should not be stated as "80% of research results were successfully replicated," nor does it mean "each participant's measurement error is 20%." It is a ratio under a specific statistical model and sample variance structure. (Shrout & Fleiss, 1979, Psychol Bull; de Vet et al., 2006, J Clin Epidemiol)

## Structure and Mechanism (Where Applicable)

This concept has no specific cellular or anatomical structure; here "structure" refers to **which stable and unstable sources of variation observed scores arise from, and how to choose matching statistical indices**.

### 1. A Simplified Decomposition of Variance

The classical measurement model can be written as:

\[
X=T+E,\qquad
\rho\_{XX'}=\frac{\operatorname{Var}(T)}{\operatorname{Var}(X)}
\=\frac{\sigma\_T^2}{\sigma\_T^2+\sigma\_E^2}.
]

Here (T) is the true score under this model and (E) is measurement error; the additive-variance expression requires assumptions such as true scores and errors being uncorrelated. For repeated scans, neural circuit states, and learning tasks, it may also be necessary to distinguish **stable individual differences, true state changes, training effects, equipment drift, and random error**; not all across-session changes can automatically be dumped into "noise." (Cronbach, 1951, Psychometrika; de Vet et al., 2006, J Clin Epidemiol; Fisher et al., 2018, PNAS; Flournoy et al., 2024, NeuroImage)

**The following are self-constructed teaching examples, not estimates from any experiment:** if the true between-individual variance is 4 and the error variance is 1, then reliability is (4/(4+1)=0.80); if the error variance remains 1 while the sample true variance is 1, then reliability is (1/(1+1)=0.50). **The two scenarios have the same absolute measurement error but different reliability.** This shows that ICC-type indices are not fixed instrument properties independent of the sample. (de Vet et al., 2006, J Clin Epidemiol; Matheson, 2019, PeerJ)

### 2. Which Indices to Use for Which Kinds of Data

| Object of measurement and research use | Common statistics | Must be considered at the same time |
| --- | --- | --- |
| Multiple scale items / trials within the same session | α, ω, properly designed split-half reliability | Unidimensional/multidimensional structure, local item dependence, length, and trial sampling method. (Cronbach, 1951, Psychometrika; Sijtsma, 2009, Psychometrika; Dunn et al., 2014, Br J Psychol; McNeish, 2018, Psychol Methods) |
| Continuous scores across sessions or multiple raters | ICC, confidence intervals, test–retest models | One-way/two-way, random/mixed effects, **consistency vs absolute agreement**, single rating vs average rating. (Shrout & Fleiss, 1979, Psychol Bull; McGraw & Wong, 1996, Psychol Methods; Koo & Li, 2016, J Chiropr Med) |
| Whether values from two devices or two measurements can be interchanged | Bland–Altman difference plot, bias, and limits of agreement | Systematic offset, whether differences vary with measurement magnitude, and clinically acceptable error ranges. (Bland & Altman, 1986, Lancet; de Vet et al., 2006, J Clin Epidemiol) |
| Agreement of nominal categories | Raw agreement rate, Cohen κ, etc. | Category distribution, chance agreement, costs of missed/wrong diagnoses, and rare categories. (Cohen, 1960, Educ Psychol Meas; Landis & Koch, 1977, Biometrics) |
| Intensive long-term scanning / behavioral tracking of individuals | Hierarchical variance decomposition, short-term consistency, long-interval stability | Within-individual state changes and between-individual differences must not be conflated. (Laumann et al., 2015, Neuron; Fisher et al., 2018, PNAS; Gratton et al., 2018, Neuron; Flournoy et al., 2024, NeuroImage) |
| Using reaction-time differences to measure individual traits | Test–retest of difference scores, split-half reliability, and hierarchical task models | Robust average effects, individual-difference variance, and error in difference scores are different questions. (Hedge et al., 2018, Behav Res Methods; Enkavi et al., 2019, PNAS; Parsons et al., 2019, Adv Methods Pract Psychol Sci) |

**The most basic requirement for ICC reporting:** one must report the specific model, whether "absolute agreement" or "consistency of ranking" is being evaluated, whether it is a single rating or the average of multiple raters, the estimate and confidence interval, and state the time interval, raters, equipment, and target population. Different versions of ICC may answer different questions even when their values are similar. (Shrout & Fleiss, 1979, Psychol Bull; McGraw & Wong, 1996, Psychol Methods; Koo & Li, 2016, J Chiropr Med)

**Do not substitute a correlation coefficient for absolute agreement.** If device B always measures a fixed amount more than device A, the Pearson correlation between the two devices can still be high, but B may not be directly substitutable for A. In that case, bias, the spread of differences, and limits of agreement should be reported. (Bland & Altman, 1986, Lancet; de Vet et al., 2006, J Clin Epidemiol)

### 3. Internal Consistency: What α and ω Can Each Establish

For (k) standardized items with a mean inter-item correlation of (\bar r), standardized α can be written as:

\[
\alpha=\frac{k\bar r}{1+(k-1)\bar r}.
]

**Teaching example:** when the mean inter-item correlation is 0.30 throughout, α is about **0.682** for 5 items and about **0.811** for 10 items. This demonstrates that **adding similar items raises α but does not necessarily broaden construct coverage, strengthen explanatory validity, or improve long-interval test–retest reliability.** (Cronbach, 1951, Psychometrika; Sijtsma, 2009, Psychometrika; McNeish, 2018, Psychol Methods)

When item loadings differ and the measurement model does not satisfy the corresponding assumptions, α may not be a suitable estimate of total-score reliability. ω can provide an alternative estimate under an explicit factor model, but it likewise requires a reasonable measurement structure and model testing; replacing all α values with ω is not an unconditionally correct upgrade. (Sijtsma, 2009, Psychometrika; Dunn et al., 2014, Br J Psychol; McNeish, 2018, Psychol Methods)

### 4. How Measurement Error Affects Brain–Behavior Correlations

Under the classical assumptions of **independent measurement errors, linear correlation, and independence of true scores and errors**, the observed correlation between two measures may be attenuated:

\[
r\_{\mathrm{obs}}=r\_{\mathrm{true}}\sqrt{\rho\_X\rho\_Y}.
]

**Teaching example:** if the reliabilities of two measures are 0.64 and 0.81 and the true-score correlation is 0.50, the theoretical observed correlation is (0.50\sqrt{0.64\times0.81}=0.36). Working backward recovers the example's 0.50 from an observed correlation of 0.36. **This is not a recommendation to unconditionally "divide by reliability" to correct correlations in real research**: imprecise estimates, shared error, nonlinear models, range restriction, and mismatch of latent-variable models all change the applicability. (de Vet et al., 2006, J Clin Epidemiol; Hedge et al., 2018, Behav Res Methods; Matheson, 2019, PeerJ)

### 5. Additional Levels and Error Sources in Neuroscience

In addition to conventional measurement error, neural measures face issues such as head motion, arousal level, fatigue, medication and hormonal state, preprocessing choices, differences between scanning centers, brain-region registration, and signal changes over time. A single-voxel BOLD effect, a pre-defined ROI, a single functional connection edge, and the full connectome fingerprint cannot share the same "reliability" conclusion. (Birn et al., 2013, NeuroImage; Finn et al., 2015, Nat Neurosci; Laumann et al., 2015, Neuron; Noble et al., 2019, NeuroImage; Elliott et al., 2020, Psychol Sci)

At the same time, recording many cells in one animal, or having the same person complete many trials, does not yield the same number of **independent experimental subjects**. Hierarchical data should model variation at the levels of trials, cells, sessions, individuals, and laboratories separately, avoiding pseudoreplication that inflates statistical evidence. (Lazic, 2010, BMC Neurosci; Fisher et al., 2018, PNAS)

### 6. A Reliability Audit Workflow Directly Usable for New Studies

The following are **editorial recommendations** compiled from the methodological literature, not a uniform scoring tool prescribed item by item by any standard document:

1. **Clarify the unit of measurement and the intended use:** individual trait, momentary state, experimental effect, clinical change, or instrument interchangeability; do not choose a coefficient first and then work backward to the research purpose.
2. **Pre-specify sources of error:** between-subject, within-trial, between-session, between-rater, between-scanning-center, and processing-pipeline variation; retain enough repeated measurements for key variance components to be identifiable.
3. **Choose matching indices and models:** for example, use κ for classification, report difference values for numerical agreement, use an ICC appropriate to the design for individual ranking, and choose theoretically justified α/ω or trial split-half methods for internal consistency.
4. **Report uncertainty:** coefficients, confidence intervals, sample size, test interval, equipment/task version, exclusion criteria, and the actual number of trials per participant.
5. **Report external validation alongside:** reliability answers "can it be measured stably," while construct validity, independent replication, clinical associations, and cross-population testing are needed to answer "what was measured" and "what is it for." (Cronbach & Meehl, 1955, Psychol Bull; de Vet et al., 2006, J Clin Epidemiol; Koo & Li, 2016, J Chiropr Med; Prinsen et al., 2018, Qual Life Res; Matheson, 2019, PeerJ; Parsons et al., 2019, Adv Methods Pract Psychol Sci)

## Key Studies and Reproducibility

### I. Measurement Theory and Statistical Indices: From Internal Consistency to Absolute Error

- **1951—1960:** The introduction of α and κ provided tools for item consistency and categorical rating consistency, respectively; Cronbach and Meehl further emphasized in 1955 that measurement reliability and construct interpretation are not the same. (Cronbach, 1951, Psychometrika; Cronbach & Meehl, 1955, Psychol Bull; Cohen, 1960, Educ Psychol Meas)
- **1977—1996:** Studies of observer agreement, ICC forms, and method comparisons progressively distinguished rating categories, relative ranking, and absolute differences. Failing to use a specified ICC type or reporting only high correlations is likely to miss systematic offsets. (Landis & Koch, 1977, Biometrics; Shrout & Fleiss, 1979, Psychol Bull; Bland & Altman, 1986, Lancet; McGraw & Wong, 1996, Psychol Methods)
- **2006—2018:** Taxonomies of measurement properties and subsequent methodological guidelines require reliability, measurement error, and validity to be assessed separately; several methodological papers question treating α as a "certificate of reliability" in the absence of structural and model checks. (de Vet et al., 2006, J Clin Epidemiol; Sijtsma, 2009, Psychometrika; Mokkink et al., 2010, J Clin Epidemiol; Dunn et al., 2014, Br J Psychol; Koo & Li, 2016, J Chiropr Med; McNeish, 2018, Psychol Methods; Prinsen et al., 2018, Qual Life Res)

### II. Behavioral Tasks: Significant, Robust Experimental Effects Do Not Equal Stable Individual Ranking

**Negative results for classic tasks.** Hedge et al. conducted three studies across seven classes of classic cognitive paradigms and found that test–retest reliability varied widely among task measures, with some clearly unsuitable for use in stable-individual-difference correlation analysis without modification, while group-mean reaction-time effects could at the same time be robust. Their core counterexamples target **uses for individual differences** and do not deny within-subject or group effects of classic experiments. (Hedge et al., 2018, Behav Res Methods)

**Cross-measure comparison.** Enkavi et al., combining literature and new-sample retesting, found that some behavioral tasks of self-regulation have markedly lower reliability as stable-trait measures than questionnaires; Eisenberg et al. further noted that behavioral tasks and self-report measures need not share the same latent construct structure. Thus "questionnaires are more reliable than behavioral tasks" does not mean the former necessarily measure the neural mechanism of interest more accurately. (Eisenberg et al., 2019, Nat Commun; Enkavi et al., 2019, PNAS)

**Response in research practice.** Parsons et al. recommend that cognitive-behavioral papers routinely report task split-half/test–retest reliability rather than only significant condition-mean effects. The broader conclusion is that before relating behavioral measures to neural structure, function, drug response, or clinical outcomes, one must first check whether the measure contains enough individual-difference information. (Hedge et al., 2018, Behav Res Methods; Parsons et al., 2019, Adv Methods Pract Psychol Sci)

**Recent positive evidence.** In a 2026 study, Robison et al. had 255 young adult participants complete 24 measures of cognitive ability, with about two weeks between the two testing sessions, and found that several individual tasks and construct-level latent variables could have adequate or even high stability, with latent-variable structures remaining comparable on retest. At the same time, some latent variables were too highly correlated, so discriminant validity still needs checking. **This is not mutually exclusive with earlier low-reliability findings**: task designs, constructs, sampling schemes, and statistical estimation targets differ. The study cannot prove that all classic inhibition tasks have solved their reliability problems. (Robison et al., 2026, Behav Res Methods)

### III. Brain Imaging: Different Units of Measurement Give Different Reliability Pictures

| Research thread | Key observation | Interpretive boundary |
| --- | --- | --- |
| **Resting-state single edges: systematic review** | Noble et al. pooled 25 studies usable for quantitative meta-analysis and reported a mean ICC of about **0.29** for individual functional connections, with a 95% CI of about **0.23–0.36**. (Noble et al., 2019, NeuroImage) | The reliability of **single edges** cannot directly summarize whole-brain fingerprint identification or individual network topology. |
| **Common task-based fMRI: meta-analysis** | Elliott et al.'s meta-analysis of 90 experiments reported a mean ICC of about **0.397**; ICCs for multi-task ROI measures in specific datasets varied widely. (Elliott et al., 2020, Psychol Sci) | This is a summary of the selected tasks, acquisitions, and measures; it does not mean all task fMRI is unusable. |
| **Sampling length: original study** | Birn et al. showed that longer resting-state data acquisition can improve the reliability of specific functional-connectivity estimates. (Birn et al., 2013, NeuroImage) | More measurement information is not a universal fix for state drift, head motion, or other failure points. |
| **High-dimensional individual identification** | Finn et al. found that whole functional-connectivity patterns could identify the same participant in a new scan. (Finn et al., 2015, Nat Neurosci) | **Identification accuracy** is not the ICC of each connection and cannot by itself validate a psychological construct. |
| **Individualized high-density recording** | Laumann, Gordon, Gratton, and colleagues observed relatively stable individual functional organization in densely sampled participants, with limited but non-negligible state/session differences. (Laumann et al., 2015, Neuron; Gordon et al., 2017, Neuron; Gratton et al., 2018, Neuron) | These studies differ from large group meta-analyses in number of individuals, scanning density, and statistical objects. |
| **Repeated longitudinal task scans** | Flournoy et al. found low across-month test–retest measures in an emotion-processing task but higher internal consistency at shorter time scales. (Flournoy et al., 2024, NeuroImage) | Across-session changes may mix true state fluctuations with measurement error; a target time scale must be specified. |

This body of evidence should not be packaged as "2019—2020 found low brain-imaging reliability, which later individual-mapping studies overturned." **Single connections, ROI activations, whole networks, and temporal dynamics represent different statistical objects.** Different studies may all be correct at the same time. (Finn et al., 2015, Nat Neurosci; Laumann et al., 2015, Neuron; Gratton et al., 2018, Neuron; Noble et al., 2019, NeuroImage; Elliott et al., 2020, Psychol Sci; Flournoy et al., 2024, NeuroImage)

### IV. The Relationship Between Reliability and Replication

- **Low measurement reliability** limits the precision of stable-individual-difference correlation analyses but does not mean a particular average experimental effect is unreplicable. (Hedge et al., 2018, Behav Res Methods; Enkavi et al., 2019, PNAS; Matheson, 2019, PeerJ)
- **High measurement reliability** does not equal high validity. For example, a highly stable signal may also reflect a participant's idiosyncratic motor strategy, acquisition artifacts, or unrelated psychological processes. (Cronbach & Meehl, 1955, Psychol Bull; Sijtsma, 2009, Psychometrika; Eisenberg et al., 2019, Nat Commun)
- **A larger sample size** can improve estimates of small effects and their cross-sample stability but does not automatically remove the test–retest error of individual measures; sample-size issues for brain–behavior associations should be reported separately from reliability issues. (Matheson, 2019, PeerJ; Marek et al., 2022, Nature)
- **Long-term and short-term stability** are not the same parameter, and trials, raters, participants, and laboratories cannot be treated as mutually independent observations without modeling. (Lazic, 2010, BMC Neurosci; Fisher et al., 2018, PNAS; Flournoy et al., 2024, NeuroImage)

## Currently Fairly Stable Conclusions

1. **Reliability has a specific object of measurement, time scale, and conditions of use.** One must first state the measure and the intended inference before choosing an appropriate coefficient or error assessment. (Shrout & Fleiss, 1979, Psychol Bull; de Vet et al., 2006, J Clin Epidemiol; Mokkink et al., 2010, J Clin Epidemiol; Koo & Li, 2016, J Chiropr Med)
2. **Internal consistency, test–retest, inter-rater agreement, and absolute error cannot substitute for one another.** α/ω is not ICC; correlation is not absolute agreement; rater agreement does not guarantee diagnostic accuracy. (Cohen, 1960, Educ Psychol Meas; Bland & Altman, 1986, Lancet; Sijtsma, 2009, Psychometrika; Dunn et al., 2014, Br J Psychol)
3. **Classic cognitive tasks can have reliable experimental mean effects yet lack stable individual-difference signals.** Such conclusions are supported by multi-task retesting and cross-measure-source studies, but depend on the specific tasks, measures, and research designs. (Hedge et al., 2018, Behav Res Methods; Enkavi et al., 2019, PNAS; Parsons et al., 2019, Adv Methods Pract Psychol Sci)
4. **Common resting-state single-connection and task-fMRI individual-difference measures show low test–retest ICC in some studies, while high-density whole-network recording shows conditions for improvement.** The measures operate at different levels, so the conclusions do not conflict. (Birn et al., 2013, NeuroImage; Finn et al., 2015, Nat Neurosci; Laumann et al., 2015, Neuron; Gordon et al., 2017, Neuron; Gratton et al., 2018, Neuron; Noble et al., 2019, NeuroImage; Elliott et al., 2020, Psychol Sci)
5. **Reliability is not a fixed attribute independent of sample heterogeneity.** ICC must be judged together with between-individual differences and error sources, and estimates across ages, disease severities, and populations should not be transferred wholesale. (de Vet et al., 2006, J Clin Epidemiol; Matheson, 2019, PeerJ)
6. **Improving measurement quality requires equal attention to task design and statistical models.** The 2026 multi-task retest evidence shows that some cognitive constructs can attain relatively good measurement stability; but improvements in reliability must still be combined with validity and external validation. (McNeish, 2018, Psychol Methods; Robison et al., 2026, Behav Res Methods)

## Controversies and Boundaries of Inference

### 1. Does a Low Test–Retest ICC Mean Measurement Noise or "True Fluctuation"?

If a study aims to measure stable traits across years, substantial short-term change can undermine reliable ranking; but if the object of study is emotion, arousal, or learning processes, context-varying true states are precisely the target. One should use dense longitudinal designs, variance decomposition, and explicit specification of intervention time courses rather than declaring data "useless" merely because ICC is low. (Fisher et al., 2018, PNAS; Gratton et al., 2018, Neuron; Flournoy et al., 2024, NeuroImage)

### 2. Dependence of ICC on Sample Range Can Mislead Research Comparisons

With a given device's absolute error unchanged, ICC can rise in a highly variable sample and fall in a sample of similar individuals. Thus "the patient group has a higher ICC than the healthy group" does not necessarily mean the device measures more precisely in patients; it may simply be that true variation is greater in the patient group. It is advisable to compare absolute-error indices, the distribution of study objects, and confidence intervals at the same time. (de Vet et al., 2006, J Clin Epidemiol; Matheson, 2019, PeerJ)

### 3. Which Is Better, α or ω? There Is No Model-Free Universal Answer

The widespread use of α does not mean its assumptions generally hold; ω usually depends more heavily on a clearly specified factor model. For multidimensional scales, short tasks, or highly correlated items, no single coefficient can replace theoretical modeling, content coverage, and measurement-invariance testing. Empirical thresholds also cannot serve directly as criteria of construct validity. (Cronbach, 1951, Psychometrika; Sijtsma, 2009, Psychometrika; Dunn et al., 2014, Br J Psychol; McNeish, 2018, Psychol Methods)

### 4. Rare Categories, Rater Bias, and the Interpretation of κ

In the identification of rare diagnoses or rare events, a high raw agreement rate can co-occur with particular marginal category distributions, so κ must be interpreted together with category base rates, observed distributions, and the costs of misclassification. κ values from different study populations cannot simply be ranked as "which rater is more expert." (Cohen, 1960, Educ Psychol Meas; Landis & Koch, 1977, Biometrics)

### 5. Fingerprinting, Decoding, and Stable Scores Are Different Kinds of Evidence

Even if a high-dimensional connectome can accurately distinguish participants, it does not follow that **a single edge, a psychological construct, or a clinical diagnosis** has equally high reliability. Network-level reproducibility, individual identification, and single-edge ICC must retain their respective denominators, statistical units, and uses. (Finn et al., 2015, Nat Neurosci; Laumann et al., 2015, Neuron; Gordon et al., 2017, Neuron; Noble et al., 2019, NeuroImage)

### 6. Statistical Sample Size and Number of Measurement Repeats Must Not Be Confused

Many trials from one person or many cells from one animal can improve estimation of certain within-individual parameters but cannot automatically substitute for independent participants, independent animals, and independent laboratories. Treating nested observations as independent individuals affects confidence intervals and significance, and can also distort the understanding of "whether measurement is stable." (Lazic, 2010, BMC Neurosci; Fisher et al., 2018, PNAS)

### 7. Specific Unresolved Research Questions

- **Task design:** How can reproducible individual-difference information be increased while preserving interpretable experimental effects, avoiding one-sided optimization of group-level significance?
- **Multiple time scales:** How can true neural state changes be distinguished from scanner error, with "short-term consistency" and "long-term stability" reported separately?
- **Individual maps:** Can the stability of high-dimensional network fingerprints translate into externally validated clinical predictions that do not depend on equipment and preprocessing features?
- **Dynamic longitudinal models:** In experiments with practice effects, learning, and disease change, how should valid time invariance or change-score reliability be defined?
- **Cross-population and multi-center:** How can genuine improvements in reliability estimates be distinguished from changes in sample heterogeneity, and how should acceptable absolute-error ranges be chosen?
- **New techniques:** Can the measurement advantages of multi-task latent variables and long-session individual imaging be replicated in independent laboratories and clinical populations? (Birn et al., 2013, NeuroImage; Koo & Li, 2016, J Chiropr Med; Matheson, 2019, PeerJ; Elliott et al., 2020, Psychol Sci; Flournoy et al., 2024, NeuroImage; Robison et al., 2026, Behav Res Methods)

**Summative boundaries of inference:** When reliability is low, stable individual ranking should not be performed while ignoring error; when reliability is high, one cannot directly claim that the construct is accurate, that causal relations hold, or that results generalize across species. Interpreting any coefficient requires simultaneously stating the **object of measurement, conditions of repetition, estimation method, amount of data, and intended use**. (Cronbach & Meehl, 1955, Psychol Bull; de Vet et al., 2006, J Clin Epidemiol; Koo & Li, 2016, J Chiropr Med; Prinsen et al., 2018, Qual Life Res)

## Related Nodes

- **Evidence quality nodes of the same kind:** [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Construct Validity|Construct Validity]], [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]], Measurement Error, Internal Consistency, Inter-Rater Agreement, Measurement Invariance, [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Statistical Power|Statistical Power]].
- **Methods and models:** Classical Test Theory, Item Response Theory, latent variable models, intraclass correlation coefficient (ICC), Cronbach α, McDonald ω, Bland–Altman analysis, longitudinal multilevel models.
- **Brain science methods:** task-based fMRI, resting-state functional connectivity, EEG/event-related potentials, neuronal population recording, brain–behavior associations, brain-imaging prediction models.
- **Related scientific questions:** inhibitory control, attentional control, working memory, emotional state change, and whether individual differences can be mapped onto brain networks.

## Key References and Resources

**Organization of resources:** Entries are ordered by formal publication year; the main text uses `(Author et al., Year, Journal)`, and the evidence type of original studies, methodological papers, systematic reviews, and professional standards is recorded at the end. The DOIs below are permanent entry points verified by public search; key figures are supported by abstracts or full texts of the corresponding studies, but this round **did not independently recompute the raw data of all papers**.

| In-text citation | Author, year, and paper title | Journal information | DOI / permanent link | Resource nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cronbach, 1951, Psychometrika) | Cronbach, L. J. — Coefficient Alpha and the Internal Structure of Tests (1951) | Psychometrika 16(3):297–334 | [DOI](https://doi.org/10.1007/BF02310555) | Classic measurement methods paper | Defines α and its item relationships; α is not sufficient evidence of validity or unidimensionality. |
| (Cronbach & Meehl, 1955, Psychol Bull) | Cronbach, L. J. & Meehl, P. E. — [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Construct Validity\|Construct Validity]] in Psychological Tests (1955) | Psychol Bull 52(4):281–302 | [DOI](https://doi.org/10.1037/h0040957) | Classic theory | Construct interpretation requires systematic validation; high reliability does not automatically establish construct validity. |
| (Cohen, 1960, Educ Psychol Meas) | Cohen, J. — A Coefficient of Agreement for Nominal Scales (1960) | Educ Psychol Meas 20(1):37–46 | [DOI](https://doi.org/10.1177/001316446002000104) | Foundation of categorical rating methods | Introduces κ to correct for chance agreement; not suitable for directly evaluating continuous values. |
| (Landis & Koch, 1977, Biometrics) | Landis, J. R. & Koch, G. G. — The Measurement of Observer Agreement for Categorical Data (1977) | Biometrics 33(1):159–174 | [DOI](https://doi.org/10.2307/2529310) | Method development | Statistical methods for observer agreement on categorical data; empirical thresholds cannot be mechanically applied across settings. |
| (Shrout & Fleiss, 1979, Psychol Bull) | Shrout, P. E. & Fleiss, J. L. — Intraclass Correlations: Uses in Assessing Rater Reliability (1979) | Psychol Bull 86(2):420–428 | [DOI](https://doi.org/10.1037/0033-2909.86.2.420) | ICC theory / method | The form of ICC is determined by raters, objects, and intended use; results from different models cannot be directly compared. |
| (Bland & Altman, 1986, Lancet) | Bland, J. M. & Altman, D. G. — Statistical Methods for Assessing Agreement Between Two Methods of Clinical Measurement (1986) | Lancet 1(8476):307–310 | [DOI](https://doi.org/10.1016/S0140-6736\(86\)90837-8) | Original methods paper | Method agreement requires analysis of differences and bias; high correlation does not equal high agreement. |
| (McGraw & Wong, 1996, Psychol Methods) | McGraw, K. O. & Wong, S. P. — Forming Inferences About Some Intraclass Correlation Coefficients (1996) | Psychol Methods 1(1):30–46 | [DOI](https://doi.org/10.1037/1082-989X.1.1.30) | Statistical inference method | Distinguishes ICC models and their confidence intervals; the version must be specified when reporting. |
| (de Vet et al., 2006, J Clin Epidemiol) | de Vet, H. C. W., Terwee, C. B., Knol, D. L. & Bouter, L. M. — When to Use Agreement Versus Reliability Measures (2006) | J Clin Epidemiol 59(10):1033–1039 | [DOI](https://doi.org/10.1016/j.jclinepi.2005.10.015) | Method comparison | Distinguishes relative-ranking reliability from absolute measurement agreement; reliability is affected by between-person heterogeneity in the sample. |
| (Sijtsma, 2009, Psychometrika) | Sijtsma, K. — On the Use, the Misuse, and the Very Limited Usefulness of Cronbach’s Alpha (2009) | Psychometrika 74(1):107–120 | [DOI](https://doi.org/10.1007/s11336-008-9101-0) | Methodological critique | Explains the assumptions of α and common misuses; scale structure cannot be inferred from α alone. |
| (Lazic, 2010, BMC Neurosci) | Lazic, S. E. — The Problem of Pseudoreplication in Neuroscientific Studies: Is It Affecting Your Analysis? (2010) | BMC Neurosci 11:5 | [DOI](https://doi.org/10.1186/1471-2202-11-5) | Original methodological review | Neurons/trials are not equivalent to independent animals or participants; the unit of analysis in study design must be correct. |
| (Mokkink et al., 2010, J Clin Epidemiol) | Mokkink, L. B., Terwee, C. B., Patrick, D. L. et al. — The COSMIN Study Reached International Consensus on Taxonomy, Terminology, and Definitions of Measurement Properties for Health-Related Patient-Reported Outcomes (2010) | J Clin Epidemiol 63(7):737–745 | [DOI](https://doi.org/10.1016/j.jclinepi.2010.02.006) | Expert consensus / terminology framework | Distinguishes reliability, error, and other measurement properties; mainly focused on health-related self-report outcomes. |
| (Birn et al., 2013, NeuroImage) | Birn, R. M., Molloy, E. K., Patriat, R. et al. — The Effect of Scan Length on the Reliability of Resting-State fMRI Connectivity Estimates (2013) | NeuroImage 83:550–558 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.05.099) | Original repeat-scan study | These data and protocol show that longer scans improve the reliability of connectivity estimates; not a universal duration threshold for any task. |
| (Dunn et al., 2014, Br J Psychol) | Dunn, T. J., Baguley, T. & Brunsden, V. — From Alpha to Omega: A Practical Solution to the Pervasive Problem of Internal Consistency Estimation (2014) | Br J Psychol 105(3):399–412 | [DOI](https://doi.org/10.1111/bjop.12046) | Measurement methods tutorial | Introduces the application and assumptions of ω; changing coefficients does not automatically improve measurement content. |
| (Finn et al., 2015, Nat Neurosci) | Finn, E. S., Shen, X., Scheinost, D. et al. — Functional Connectome Fingerprinting: Identifying Individuals Using Patterns of Brain Connectivity (2015) | Nat Neurosci 18:1664–1671 | [DOI](https://doi.org/10.1038/nn.4135) | Original individual-identification study | Whole-connectivity patterns can have stable identity signatures; this does not equal high reliability for each connection or each cognitive construct. |
| (Laumann et al., 2015, Neuron) | Laumann, T. O., Gordon, E. M., Adeyemo, B. et al. — Functional System and Areal Organization of a Highly Sampled Individual Human Brain (2015) | Neuron 87(3):657–670 | [DOI](https://doi.org/10.1016/j.neuron.2015.06.037) | High-density repeated observations in a single individual | Extensive scanning helps stabilize individual maps; a single high-density case cannot represent population test–retest distributions. |
| (Koo & Li, 2016, J Chiropr Med) | Koo, T. K. & Li, M. Y. — A Guideline of Selecting and Reporting Intraclass Correlation Coefficients for Reliability Research (2016) | J Chiropr Med 15(2):155–163 | [DOI](https://doi.org/10.1016/j.jcm.2016.02.012) | Methods guideline | Emphasizes reporting ICC type, absolute/relative agreement, single/average ratings, and confidence intervals; thresholds serve only as empirical references. |
| (Gordon et al., 2017, Neuron) | Gordon, E. M., Laumann, T. O., Gilmore, A. W. et al. — Precision Functional Mapping of Individual Human Brains (2017) | Neuron 95(4):791–807.e7 | [DOI](https://doi.org/10.1016/j.neuron.2017.07.011) | Original dense individual-imaging study | Individualized maps become more stable with more data and better acquisition quality; this cannot be taken to claim that all nodes are reliable. |
| (Fisher et al., 2018, PNAS) | Fisher, A. J., Medaglia, J. D. & Jeronimus, B. F. — Lack of Group-to-Individual Generalizability Is a Threat to Human Subjects Research (2018) | PNAS 115(27):E6106–E6115 | [DOI](https://doi.org/10.1073/pnas.1711978115) | Dense longitudinal methods and empirical evidence | Within- and between-group variation may differ, suggesting that traits and states need to be estimated separately. |
| (Gratton et al., 2018, Neuron) | Gratton, C., Laumann, T. O., Nielsen, A. N. et al. — Functional Brain Networks Are Dominated by Stable Group and Individual Factors, Not Cognitive or Daily Variation (2018) | Neuron 98(2):439–452.e5 | [DOI](https://doi.org/10.1016/j.neuron.2018.03.035) | High-density scanning of a small number of participants | Group and individual features can appear stably; the sample and measures differ from single-edge ICC summaries. |
| (Hedge et al., 2018, Behav Res Methods) | Hedge, C., Powell, G. & Sumner, P. — The Reliability Paradox: Why Robust Cognitive Tasks Do Not Produce Reliable Individual Differences (2018) | Behav Res Methods 50:1166–1186 | [DOI](https://doi.org/10.3758/s13428-017-0935-1) | Multi-task retest experiment | Classic tasks can have robust group effects but low individual-ranking reliability; this does not assert that all cognitive tasks are unreliable. |
| (McNeish, 2018, Psychol Methods) | McNeish, D. — Thanks Coefficient Alpha, We’ll Take It from Here (2018) | Psychol Methods 23(3):412–433 | [DOI](https://doi.org/10.1037/met0000144) | Methodological critique / tutorial | Points out the limitations of α and alternative models; both ω and α require checking model assumptions. |
| (Prinsen et al., 2018, Qual Life Res) | Prinsen, C. A. C., Mokkink, L. B., Bouter, L. M. et al. — COSMIN Guideline for Systematic Reviews of Patient-Reported Outcome Measures (2018) | Qual Life Res 27(5):1147–1157 | [DOI](https://doi.org/10.1007/s11136-018-1798-3) | Professional methods guideline | Standardizes the assessment of measurement properties in systematic reviews; standards for health self-report scales cannot be applied to fMRI without adjustment. |
| (Eisenberg et al., 2019, Nat Commun) | Eisenberg, I. W., Bissett, P. G., Enkavi, A. Z. et al. — Uncovering the Structure of Self-Regulation Through Data-Driven Ontology Discovery (2019) | Nat Commun 10:2319 | [DOI](https://doi.org/10.1038/s41467-019-10301-1) | Latent-variable study with multiple measurement sources | Questionnaire and behavioral-task constructs need not overlap; good reliability still does not mean the same content was measured. |
| (Enkavi et al., 2019, PNAS) | Enkavi, A. Z., Eisenberg, I. W., Bissett, P. G. et al. — Large-Scale Analysis of Test–Retest Reliabilities of Self-Regulation Measures (2019) | PNAS 116(12):5472–5477 | [DOI](https://doi.org/10.1073/pnas.1818430116) | Original retesting + review | Commonly used behavioral tasks can show weaker retest performance as stable personal traits than questionnaires; results are limited by specific tasks and populations. |
| (Matheson, 2019, PeerJ) | Matheson, G. J. — We Need to Talk About Reliability: Making Better Use of Test-Retest Studies for Study Design and Interpretation (2019) | PeerJ 7:e6918 | [DOI](https://doi.org/10.7717/peerj.6918) | Methodological paper | Recommends incorporating source population, measurement error, and differences from the target research sample into design; not a clinical threshold guideline. |
| (Noble et al., 2019, NeuroImage) | Noble, S., Scheinost, D. & Constable, R. T. — A Decade of Test-Retest Reliability of Functional Connectivity: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] (2019) | NeuroImage 203:116157 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.116157) | Systematic review and meta-analysis | Summarized ICC of about 0.29 for single resting-state connections; cannot be extrapolated to individual whole-network maps. |
| (Parsons et al., 2019, Adv Methods Pract Psychol Sci) | Parsons, S., Kruijt, A.-W. & Fox, E. — Psychological Science Needs a Standard Practice of Reporting the Reliability of Cognitive-Behavioral Measurements (2019) | Adv Methods Pract Psychol Sci 2(4):378–395 | [DOI](https://doi.org/10.1177/2515245919879695) | Methodological recommendation / tutorial | Recommends routine reporting of retest and split-half estimates for behavioral tasks; a practice recommendation, not to be treated as proof of effectiveness. |
| (Elliott et al., 2020, Psychol Sci) | Elliott, M. L., Knodt, A. R., Ireland, D. et al. — What Is the Test-Retest Reliability of Common Task-Functional MRI Measures? New Empirical Evidence and a [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] (2020) | Psychol Sci 31(7):792–806 | [DOI](https://doi.org/10.1177/0956797620916786) | Meta-analysis + original retesting | Mean ICC of about 0.397 for task-fMRI measures across 90 experiments; not representative of all tasks and populations. |
| (Marek et al., 2022, Nature) | Marek, S., Tervo-Clemmens, B., Calabro, F. J. et al. — Reproducible Brain-Wide Association Studies Require Thousands of Individuals (2022) | Nature 603:654–660 | [DOI](https://doi.org/10.1038/s41586-022-04492-9) | Large-sample original study | Small-effect brain–phenotype associations require large samples to reduce instability; not a direct measurement of single-measure test–retest reliability. |
| (Flournoy et al., 2024, NeuroImage) | Flournoy, J. C., Bryce, N. V., Dennison, M. J. et al. — A Precision Neuroscience Approach to Estimating Reliability of Neural Responses During Emotion Processing: Implications for Task-fMRI (2024) | NeuroImage 285:120503 | [DOI](https://doi.org/10.1016/j.neuroimage.2023.120503) | Original study with repeated longitudinal scans | Low across-month retest stability and higher short-term internal consistency can coexist; state fluctuations and measurement error need to be separated. |
| (Robison et al., 2026, Behav Res Methods) | Robison, M. K., Campbell, S., Garner, L. D. et al. — A Comprehensive Psychometrics of Cognitive Ability Measures: Reliability, Practice Effects, and the Stability of Latent Factor Structures Across Retesting (2026) | Behav Res Methods 58:Article 56 | [DOI](https://doi.org/10.3758/s13428-025-02897-8) | Recent original multi-task retest study | 24 tasks, 255 young adults, two-week retest; multi-task latent variables can be fairly stable, but constructs may still lack clear separation. |
