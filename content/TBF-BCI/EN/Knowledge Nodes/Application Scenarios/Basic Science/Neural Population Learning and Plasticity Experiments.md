---
publish: true
type: application
title: "Neural Population Learning and Plasticity Experiments"
description: "Using closed-loop brain–computer interfaces as an experimental tool, this entry organizes representative evidence and evaluation boundaries for learning constraints of neural population activity, reassociation of activity patterns, across-day plasticity, corticostriatal mechanisms, and human–machine co-adaptation."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Neural Population Learning and Plasticity Experiments

> **One-line introduction:** Closed-loop Brain–Computer Interfaces (BCI) are used to precisely set and change the mapping between neural activity and task output, in order to study how biological nervous systems acquire new skills, reorganize population activity, and form relatively stable control capabilities (Ganguly & Carmena, 2009, PLoS Biol; Sadtler et al., 2014, Nature; Oby et al., 2019, PNAS).

## Quick Understanding

BCI can serve not only as an assistive control device but also as an experimental tool for studying learning and Neural Plasticity. Compared with directly studying limb movement, researchers can explicitly specify how recorded neural activity affects external outputs such as cursors and sounds, and change this relationship during training, thereby testing whether different control requirements are easily learned by the nervous system (Sadtler et al., 2014, Nature; Koralek et al., 2012, Nature).

Existing experiments have revealed learning phenomena at different timescales: short-term training usually more readily uses existing population activity structure; multi-day training can, under certain conditions, form activity patterns not previously observed; and long-term practice with a fixed mapping can form relatively stable population tuning relationships (Ganguly & Carmena, 2009, PLoS Biol; Golub et al., 2018, Nat Neurosci; Oby et al., 2019, PNAS).

This entry focuses on the user's biological nervous system, not the training of artificial neural networks. Improved behavioral performance, changes in recorded signals, and synaptic plasticity are evidence at different levels and need to be verified separately. Improved decoding accuracy alone cannot determine what changes have occurred in the biological nervous system.

## Application Needs and Applicable Scenarios

This entry belongs to scientific research applications, with the main goals of neural population learning mechanisms and their implications for BCI control design, not direct evaluation of disease-treatment efficacy.

| Experimental subject and scenario | Research need | Scope supported by existing experiments |
| --- | --- | --- |
| Non-human primate intracortical recording | Study population activity structure, decoding-map perturbation, short-term adaptation, and across-day learning | Macaque motor-cortex cursor control, fixed-decoder training, and manifold-perturbation experiments (Ganguly & Carmena, 2009, PLoS Biol; Sadtler et al., 2014, Nature; Oby et al., 2019, PNAS) |
| Rodent cortical and subcortical recording | Study reward learning, cross-region interaction, and candidate cellular mechanisms | Auditory-output control and striatal-receptor-related intervention studies (Koralek et al., 2012, Nature) |
| Implanted BCI human studies | Test human cognitive strategies, neural activity modulation, and across-day stable control | Intrac parietal recording and long-term cortical-EEG training studies in participants with tetraplegia (Sakellaridi et al., 2019, Neuron; Silversmith et al., 2021, Nat Biotechnol) |
| Non-invasive human neurofeedback | Study how macroscopic brain activity structure constrains new-task learning | Real-time fMRI virtual-avatar control experiments (Busch et al., 2026, Nat Neurosci) |

**Knowledge boundaries:** This entry discusses task-related learning of neural activity, changes in population representations, and interaction with decoder adaptation. Purely offline model training, neural signal drift compensation, clinical efficacy of stroke rehabilitation, general mechanisms of stimulation-induced synaptic plasticity, and the complete design of specific neuroprosthetic systems are not developed systematically here.

For rehabilitation applications, this entry can only provide basic research evidence on relevant learning mechanisms. The ability to control an external device does not mean recovery of impaired limb function; and neural activity changes are not sufficient evidence of clinical efficacy.

## Scientific and Technical Foundations

### Operant Conditioning and Closed-Loop Learning

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Operant Conditioning|Operant Conditioning]] refers to the establishment of a connection between a behavior or modifiable activity and its consequences, thereby changing the probability of that activity occurring. In 1969, Fetz reported that in awake macaques, reinforcing a high firing rate of a single precentral cortical neuron with food reward could bring the related neural activity under operant conditioning (Fetz, 1969, Science).

In modern closed-loop BCI tasks, recorded neural signals are converted into external outputs; the subject adjusts subsequent activity based on feedback and task outcomes. The experimenter can control which signals directly affect the output, and which activity patterns can achieve success or reward (Ganguly & Carmena, 2009, PLoS Biol; Koralek et al., 2012, Nature).

Such experiments can establish a clear causal relationship from neural signals to device output. But this causal relationship is not equivalent to having proven that a particular neuron or synapse has the same role in natural motor learning.

### Neural Population Activity and the Intrinsic Manifold

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neural Population Activity|Neural Population Activity]] describes the activity patterns produced simultaneously by multiple neurons or recording channels. Taking intracortical recording as an example, the spike counts of each channel within a time window can be represented as a vector:

$$
\mathbf{x}_t=(x_{1,t},x_{2,t},\ldots,x_{N,t})^\top
$$

where $N$ is the number of recording units included in the analysis, and $x_{i,t}$ is the spike count of the $i$-th unit within time window $t$. Counts are dimensionless integers; dividing by the time-window length (in seconds) gives an estimate of mean firing rate in Hz. A recording unit may be a single neuron or multi-unit threshold-crossing activity, and the two must be distinguished according to the actual recording method.

In Neural Space, each recording unit corresponds to one dimension. The Intrinsic Manifold, in the experiment by Sadtler et al., refers to a low-dimensional shared-activity subspace estimated by Factor Analysis (FA). Its statistical structure reflects the common variation patterns of the recorded population; the authors proposed that this structure may be related to constraints of the neural network itself (Sadtler et al., 2014, Nature).

In a linear low-dimensional model, the relationship can be illustrated as:

$$
\mathbf{x}_t=\boldsymbol{\mu}+\mathbf{L}\mathbf{z}_t+\boldsymbol{\epsilon}_t
$$

where $\boldsymbol{\mu}\in\mathbb{R}^N$ is the mean activity, $\mathbf{L}\in\mathbb{R}^{N\times d}$ is the loading matrix, $\mathbf{z}_t\in\mathbb{R}^d$ is the low-dimensional factor, and $\boldsymbol{\epsilon}_t$ is the residual not explained by shared factors; $d<N$. The scales of loadings and latent variables follow the specific model convention, while the product and residual share the units of the input features. This equation is used to explain a linear factor model; it is not a confirmed biological synaptic mechanism, nor a complete algorithmic reproduction of the original paper (Sadtler et al., 2014, Nature; Golub et al., 2018, Nat Neurosci).

The following need to be distinguished:

- **Intrinsic manifold:** the main shared activity structure estimated from limited observations and a statistical model.
- **Neural Repertoire:** the range of activity patterns observed under a specific baseline task and sampling conditions.
- **Manifold dimensionality:** an estimate that varies with task richness, recording scale, number of samples, dimensionality-reduction model, and selection criteria; it is not a fixed physiological constant of a brain region.

Even if a certain activity lies within the original low-dimensional subspace, it may exceed the range of activity observed at baseline; therefore, new population activity patterns are not synonymous with outside-manifold activity (Sadtler et al., 2014, Nature; Oby et al., 2019, PNAS).

### Map Perturbation and Learning Constraints

Sadtler et al. first projected intracortical spike counts into a low-dimensional factor space and then converted them into cursor movement through a Kalman Filter. By changing the mapping, two types of learning requirements could be constructed (Sadtler et al., 2014, Nature):

| Perturbation type | Meaning in that study | Requirement placed on learning |
| --- | --- | --- |
| Within-Manifold Perturbation (WMP) | Changes the relationship between the original low-dimensional factors and cursor movement, retaining the original population shared-activity subspace | Use the existing coordinated activity structure to adapt to the new mapping |
| Outside-Manifold Perturbation (OMP) | Changes the relationship from neural activity to control space, so that efficient control requires patterns that deviate from the original shared-activity structure | May require generating activity outside the range of original patterns or changing the shared-variation structure |

Here WMP and OMP are conditions defined by the paper's experimental operations, not a classification universal to all BCI algorithms. In particular, one cannot automatically call all rotational perturbations WMP, nor all difficult tasks OMP.

### Short-Term Adaptation, Across-Day Learning, and Levels of Mechanism

Golub et al. compared several candidate population-learning strategies and found that short-term within-manifold perturbation learning was more consistent with Neural Reassociation: the animals changed how existing activity patterns corresponded to task goals, while the overall repertoire of activity patterns was largely preserved. Oby et al. subsequently found that under multi-day gradual training, activity beyond the baseline repertoire could appear, part of which had components outside the original manifold (Golub et al., 2018, Nat Neurosci; Oby et al., 2019, PNAS).

Human parietal experiments also found that, when compensation for the perturbation by changing intent direction was allowed, participants could adopt a Re-aiming strategy; when their available strategies were insufficient to meet task requirements, a single training session did not produce the required new activity pattern. This suggests that explicit cognitive strategies can explain part of short-term neural activity changes, without needing to interpret every tuning change as synaptic remodeling within the recorded area (Sakellaridi et al., 2019, Neuron).

Regarding cross-region and cellular mechanisms, rodent experiments observed learning-related activity changes in motor cortex and dorsal striatum; a genetic intervention reducing striatal N-methyl-D-aspartate (NMDA) receptor function simultaneously weakened the corresponding activity changes and learning performance. This provides interventional evidence, but its conclusions remain limited by the animal model, intervention scope, and specific task (Koralek et al., 2012, Nature).

Therefore, statistical manifold constraints, cognitive strategies, population activity reorganization, and synaptic mechanisms should be interpreted as different levels and should not be treated as already fully equivalent mechanisms.

## Implementation and Interaction Tasks

### Representative Experimental Paradigms

| Paradigm | Neural information and task output | Key experimental operation | Research purpose |
| --- | --- | --- | --- |
| Operant reinforcement of neural activity | Single-unit firing rate with feedback, food reward | Associate reward with specified neural activity | Test the modifiability of neural activity (Fetz, 1969, Science) |
| Across-day learning with a fixed mapping | Motor-cortex population activity controls a 2D cursor | Keep recording units and decoder stable, practice across days | Study skill consolidation and population tuning stability (Ganguly & Carmena, 2009, PLoS Biol) |
| Direct vs. indirect neuron comparison | Simultaneously record neurons entering and not entering the decoder | Compare brain-control and original limb-control conditions | Test whether task-related changes extend to neurons not directly involved in decoding (Ganguly et al., 2011, Nat Neurosci) |
| Manifold perturbation | Low-dimensional factors mapped to cursor velocity | Construct WMP and OMP, compare initial impairment and subsequent learning | Study learning constraints of the original population structure (Sadtler et al., 2014, Nature) |
| Multi-day gradual training | Intracortical population activity controls a cursor | Gradually introduce OMP, track multi-day behavior and neural activity | Test formation of new population patterns (Oby et al., 2019, PNAS) |
| Cross-region mechanism study | Motor-cortex activity controls sound pitch; striatal activity observed simultaneously | Reward, behavioral control, and receptor-related intervention | Study the role of cortico-striatal plasticity in skill acquisition (Koralek et al., 2012, Nature) |
| Human cognitive-strategy experiment | Parietal neural activity controls a cursor target | Change the neuron-to-target relationship, collect verbal reports | Distinguish re-aiming from generation of new activity patterns (Sakellaridi et al., 2019, Neuron) |
| Human non-invasive manifold feedback | Real-time fMRI (rt-fMRI) controls virtual-avatar turning | Compare the learnability of different low-dimensional components | Test the relation between macroscopic brain-activity geometry and learning (Busch et al., 2026, Nat Neurosci) |

### Experimental Procedures and Necessary Controls

The following are research-evaluation suggestions summarized from representative experiments, not operating procedures uniformly implemented by each paper.

1. **Define task and baseline:** Specify goals, feedback, reward, or success criteria; record baseline behavior, neural activity, and signal quality.
2. **Establish initial mapping:** Record input features, dimensionality-reduction model, and decoder version; preserve the mapping for later comparison.
3. **Implement learning conditions:** Depending on the research question, use fixed-mapping practice, map perturbation, gradual training, or adaptive decoding.
4. **Synchronized acquisition:** Save neural activity, cursor or actuator output, targets, feedback, trial outcomes, and mapping-update logs. Where necessary, record actual limb movement and electromyography to rule out non-target cues.
5. **Distinguish adaptation from retention:** Evaluate initial impairment after perturbation, improvement during practice, Aftereffect when restoring the original mapping, and across-day retention, relearning, and interference.
6. **Check alternative explanations:** Compare whether recording drift, engagement, cognitive strategies, assistive control, and decoder changes can explain the observed results.

For across-day single-unit analysis, waveform, firing properties, and recording stability should be checked; if the same recording unit cannot be reliably matched, it should be made explicit that the comparison is at the population level rather than a long-term comparison of the same neuron. The study by Ganguly and Carmena was based on relatively stable recordings and a fixed mapping, and used perturbation tests to examine the dependence of learned control (Ganguly & Carmena, 2009, PLoS Biol).

### Human–Machine Co-Adaptation vs. Fixed Mapping

Fixed Decoder training makes it easier to exclude parameter updating as a direct source of performance improvement; Closed-loop Decoder Adaptation allows the algorithm to update parameters based on feedback or training data. The two answer different questions.

In Co-adaptation, both the user's activity and the system parameters may change. Silversmith et al. found in a human study that retaining and continuing to adapt decoder weights across days was associated with consolidation of population representations and more stable control, whereas daily re-initialization produced unstable relearning (Silversmith et al., 2021, Nat Biotechnol).

This result does not mean fixed decoders are superior in all applications, nor that all performance gains from algorithmic adaptation come from neural plasticity. Studies should record biological signal changes, model updates, and output behavior separately.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions and Metrics

The following are evaluation suggestions oriented to the research purposes of this entry; specific calculations and statistical designs should follow the original studies or a pre-specified analysis plan.

| Evaluation goal | Recommended metrics or controls | Interpretation boundary |
| --- | --- | --- |
| Online learning | Task success rate, target-acquisition time, path deviation, and across-trial learning curves | Record assistance level, mapping changes, and how failed trials are handled |
| Initial perturbation and recovery | Pre-perturbation performance, initial impairment after perturbation, and subsequent improvement | Do not replace amount of learning with final performance |
| Skill retention | Across-day initial performance, Aftereffect upon restoring the original mapping, relearning, and interference | Immediate compensation is not equivalent to long-term retention |
| Unit activity change | Firing rate, tuning direction, and modulation depth | Rule out unit-identity changes, strategy, and input-state changes |
| Population activity change | Shared covariance structure, angle between low-dimensional subspaces, projection components, and activity range | Fix or explicitly record the estimation model, baseline, and dimensionality |
| Mechanism verification | Units not entering the decoder, no-perturbation controls, cross-region recording, and justified interventions | Report correlational and causal evidence separately |

If a single experiment reports a success rate, it should state whether the denominator is all valid initiated trials or another trial set; target-acquisition time should state whether only successful trials are counted. Repeated trials, training sessions, and participants belong to different statistical levels, and multiple sessions cannot be treated as multiple independent animal or human samples.

For neural activity changes, it is advisable to check baseline estimation error, sampling range, and across-day recording quality. For outside-manifold changes, one should state whether comparison used the baseline manifold or a refitted manifold, to avoid mistaking statistical changes for learning-induced reorganization due to a change of coordinate system.

### Representative Original Studies

#### 1. Fixed Mapping and Long-Term Skill Acquisition: Ganguly and Carmena, 2009

The study recorded populations of neurons in [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Primary Motor Cortex|Primary Motor Cortex]] (M1) of two macaques, used a fixed decoder to control a 2D cursor, and tracked across-day training.

Improved behavioral performance was accompanied by gradual stabilization of population directional tuning patterns; changing the decoder or reducing the number of neural units involved in control could reversibly affect learned control. The study also reported that after one mapping was consolidated, another mapping could be learned (Ganguly & Carmena, 2009, PLoS Biol).

**Evidence boundary:** The study supports the formation of stable skill-related representations under a specific mapping, does not prove that all motor-cortex activity is fixed, and does not directly locate the synapses responsible for memory storage.

Verification scope: original PubMed abstract, Figs. 1–4 and related perturbation captions; the formal DOI is 10.1371/journal.pbio.1000153, taking care not to confuse it with the commentary article e1000152 in the same issue.

#### 2. Direct and Indirect Neuron Activity Changes: Ganguly et al., 2011

The study simultaneously observed neurons directly entering the decoder and neurons not directly entering it, in a macaque neuroprosthetic control task.

The authors found that skilled control was accompanied by differential activity changes in the two neuron populations, that these changes were stable across days, and that they could coexist with activity structure related to original upper-limb control (Ganguly et al., 2011, Nat Neurosci).

**Evidence boundary:** Direct neurons are a population defined by the decoding relationship; indirect neurons are not physiologically unrelated to the task, nor necessarily located in the output null space. Verification scope was the publisher's original abstract; unverified population effect sizes were not filled in.

#### 3. Cortico-Striatal Mechanism: Koralek et al., 2012

Rodents controlled sound pitch by modulating M1 activity to reach specified auditory targets. The study also examined activity in the Dorsal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Striatum|Striatum]] (DS).

Training was accompanied by changes in functional interaction between cortex and striatum. Compared with littermate control mice, mice with a genetic intervention reducing striatal NMDA receptor function did not show the same learning improvement and related neural activity changes (Koralek et al., 2012, Nature).

**Evidence boundary:** The receptor intervention takes the results beyond a purely behavior–signal correlation, but it cannot determine that all BCI learning depends on the same molecular mechanism, nor prove that a human treatment is effective. Verification scope: original PMC abstract, genetic-intervention results, and selected main-text passages related to Fig. 4.

#### 4. Manifold Constraints: Sadtler et al., 2014

**Subjects and configuration:** Two rhesus monkeys (J, L), recording M1 population spike activity, using Factor Analysis and a Kalman Filter to control a cursor.

**Experimental conditions:** An intuitive mapping was first used to establish baseline, then switched to WMP or OMP. The study compared initial performance after perturbation introduction and improvement during practice, with evaluation including success rate and target-acquisition time.

| Paper Fig. 2d / Extended Data Fig. 2 | Monkey J | Monkey L |
| --- | ---: | ---: |
| Number of within-manifold perturbation sessions | 28 | 14 |
| Number of outside-manifold perturbation sessions | 39 | 15 |
| Comparison of success-rate improvement between the two perturbations, t-test | $p<0.001$ | $p=0.088$ |
| Comparison of target-acquisition-time improvement between the two perturbations, t-test | $p<0.0001$ | $p=0.0014$ |

Overall, the amount of learning was greater for within-manifold than outside-manifold perturbations. However, when success-rate improvement was considered alone, monkey L did not reach the commonly used 0.05 significance threshold. Number of sessions is not number of animal subjects (Sadtler et al., 2014, Nature).

**Evidence boundary:** The results indicate that the original population activity structure constrains learning at the hours timescale; they cannot infer that outside-manifold activity is never learnable. The paper also notes that manifold dimensionality estimates are affected by task, samples, and analysis choices.

Verification scope: original PubMed abstract, captions related to Figs. 1–4 and Extended Data Figs. 1–3, 6.

#### 5. Activity-Pattern Reassociation in Short-Term Learning: Golub et al., 2018

The study analyzed M1 population activity in three rhesus monkeys (J, L, N), comparing candidate learning strategies in a 2D center-out cursor task. Spike threshold-crossing counts were binned at 45 ms, and Factor Analysis was used to extract 10-dimensional shared activity factors.

The results were more consistent with a reassociation strategy that uses existing neural activity patterns and changes the relationship between these patterns and target movement, rather than achieving optimal control by arbitrarily expanding the activity-pattern repertoire (Golub et al., 2018, Nat Neurosci).

**Evidence boundary:** The paper explicitly states that the experiments and behavioral findings for monkeys J and L had been reported previously, so the paper cannot be counted as completely independent animal samples from the Sadtler et al. study. The results support a learning strategy in a specific short-term perturbation task and do not exclude new patterns in other tasks or longer training.

Verification scope: original abstract and selected sections of PMC Results, Methods, and Code availability. The paper provides a MATLAB analysis code entry: [bci\_learning](https://github.com/mattgolub/bci_learning). No code was executed or dependency environment verified in this round.

#### 6. New Population Activity Patterns in Multi-Day Learning: Oby et al., 2019

The study performed 15 multi-day outside-manifold perturbation learning experiments in two monkeys, each lasting 6–16 days, averaging 9.2 days. To promote learning, a gradually introduced perturbation training approach was used; the paper also reports that multi-day exposure without gradual training gave inconsistent results, and single-day gradual training did not reach the multi-day learning effect.

Multi-day OMP learning was greater than single-day OMP learning (paper reports t-test $p<0.0001$). Using the known mapping, the study computed the range of cursor velocities that baseline activity patterns could produce, and later observed outputs beyond that range. Further decomposition showed that new activity could have both within-manifold and outside-manifold contributions (Oby et al., 2019, PNAS).

**Evidence boundary:** "New" here is relative to the observed baseline activity-pattern repertoire and the study's criteria, not proof that the animal never produced that activity in its entire life. The known mapping can link specific activity to improved cursor behavior, but cannot directly determine the synaptic location where that activity formed.

Verification scope: text corresponding to Figs. 1, 2, 4 in PMC Results and the original abstract. Number of experiments is not number of independent animal subjects; supplementary materials were not fully reviewed.

#### 7. Human Parietal Learning and Cognitive Strategies: Sakellaridi et al., 2019

The subject was a participant with long-standing complete cervical spinal cord injury and tetraplegia, with intracortical neuron recording in the Anterior Intraparietal Area (AIP). The participant attempted to control a screen cursor target by intended right-wrist movement and reported the strategies they used.

After changing the neuron-to-target mapping, when the task could be solved by re-aiming, the participant could adapt using existing activity patterns; when the experiment demanded activity combinations beyond known feasible cognitive strategies, a single roughly one-hour training session did not produce the required adaptation (Sakellaridi et al., 2019, Neuron).

**Evidence boundary:** The results support that human short-term learning is constrained by existing activity structure and cognitive strategies, but cannot conclude that human AIP cannot generate new patterns even after long-term training. Observed AIP activity changes also do not prove that the learning process necessarily occurs within AIP.

Verification scope: PMC author-manuscript Summary, Results, Discussion, and STAR Methods related content; Caltech institutional repository publication record and DOI.

#### 8. Human Across-Day Co-Adaptation: Silversmith et al., 2021

The study used chronically implanted 128-channel Electrocorticography (ECoG) recording in one paralyzed participant, comparing a training approach that retained and continued to adapt decoder weights across days with a daily re-initialization approach.

Across-day continued training was accompanied by consolidation of neural representations and more stable control, while daily decoder reset produced performance decline and unstable relearning. The study also reported that control dimensions could be gradually increased (Silversmith et al., 2021, Nat Biotechnol).

**Evidence boundary:** This is a single-case engineering validation in which biological learning and algorithmic updating coexist; all performance changes cannot be attributed solely to neural plasticity, nor can it be generalized to mean all BCI need no recalibration. Verification scope: publisher's original abstract and data/code availability statements; the paper is cited by its 2021 volume/issue (published online in 2020).

#### 9. Non-Invasive Human Manifold Geometry Experiment: Busch et al., 2026

The study used rt-fMRI to record multi-voxel Blood-Oxygen-Level-Dependent (BOLD) signals, using T-PHATE nonlinear manifold embedding and a manifold-regularized autoencoder to obtain feedback components controlling virtual-avatar movement direction. Of 20 recruited participants, 18 entered the neurofeedback analysis.

The study selected three components with different variance rankings: the intuitive mapping (IM) corresponded to the highest-variance component, WMP to the second-highest, and OMP to the lowest. The training order of WMP and OMP was balanced across participants.

The paper used the BrainControl metric to measure the proportion of avatar direction controlled by brain feedback (the remainder controlled by the ideal target direction), adjusting this proportion trial by trial according to task error. The following are mean changes at the final relative to the first trial for each condition; the unit is percentage points, not task accuracy.

| Condition | Mean ΔBrainControl | 95% confidence interval | $p$ value vs. zero change |
| --- | ---: | --- | ---: |
| IM | +49.33 | 45.33 to 55.33 | 0.0001 |
| WMP | +16.67 | 7.78 to 25.56 | 0.002 |
| OMP | −0.67 | −6.67 to 5.78 | 0.90 |

Source: Fig. 3b and Results; non-parametric randomization test (10,000 iterations, one-sided) and bootstrap confidence intervals were used (Busch et al., 2026, Nat Neurosci).

IM and WMP showed significant behavioral learning, OMP did not show significant improvement; the study also reported changes in explained variance of the target components associated with successful learning. The authors proposed Neural Realignment as an explanation.

**Evidence boundary:** OMP here is an operational definition of a low-variance component, not equivalent to the outside-manifold perturbation of a neuronal linear subspace in Sadtler et al. BOLD is a hemodynamic signal indirectly related to neural activity, not spike counts; the two experiments support related learning-constraint questions but cannot be merged as the same neural measurement or a direct repeated verification of the same mechanism.

Verification scope: PMC author-manuscript Results, Figs. 3–4, and Methods (participants, feedback computation, manifold-component selection); formal publication date 2026-06-09, volume/issue 29(10). Data and code entries are listed by the paper: [Dryad data resource](https://doi.org/10.5061/dryad.9cnp5hr0w), not downloaded or run in this round.

### Evidence Synthesis and Unresolved Questions

Existing evidence supports that skill-related representations can be relatively stable under a fixed mapping, that original population structure can constrain short-term learning, that multi-day training can change the observable activity range, and that some cross-region mechanisms participate in neuroprosthetic skill acquisition. The learning times, brain regions, recording methods, and control goals of different studies are not the same, so they should not be directly aggregated into a unified plasticity index.

In particular, the following need further distinction: whether new activity patterns come from local circuit changes, inputs from other brain regions, or strategy changes; whether different populations can achieve manifold-outside learning similar to animals under long-term training; and whether population activity changes can transfer to untrained natural movements or real-life tasks. The studies included in this entry are insufficient to give general conclusions on these questions; this is not a claim that relevant research does not exist.

## Current Maturity and Translation Conditions

As of 2026-12-07, the materials verified for this entry cover animal closed-loop neural control, fixed-mapping across-day learning, manifold perturbation, multi-day activity-pattern changes, cortico-striatal interventional studies, and implanted and non-invasive human experiments.

BCI as a tool for studying learning and population activity changes already has multiple original experimental supports. As a design basis for users, it needs to be evaluated by application: whether adapting to existing activity structure helps quickly establish control, whether gradual training can expand the usable activity range, and whether maintaining decoding relationships across days can reduce repeated-calibration burden (Sadtler et al., 2014, Nature; Oby et al., 2019, PNAS; Silversmith et al., 2021, Nat Biotechnol; Busch et al., 2026, Nat Neurosci).

It is recommended that translation validation in target populations examine actual neural signal quality, disease duration, residual function, learning time, long-term retention, adaptability after device changes, and usage burden. If used for rehabilitation, appropriate clinical controls, functional assessment in the unassisted state, and follow-up are also needed; BCI task performance or manifold changes alone cannot be used as a conclusion of rehabilitation efficacy.

This entry has not comprehensively verified the regulatory status, home use, and clinical efficacy of specific commercial systems, and does not set a unified maturity level for the entire BCI application field.

## Safety, Ethics, and Real-World Limits

### Experimental and Measurement Limitations

- **Sampling dependence:** The recorded subset of neurons and limited tasks cannot exhaust the activity range of an entire brain region. Estimation of manifolds and determination of new activity patterns must retain sampling and model limitations (Sadtler et al., 2014, Nature; Oby et al., 2019, PNAS).
- **Signal drift:** Electrode recording quality, unit identification, and signal preprocessing changes can affect across-day comparisons. It needs to be clear whether the same recording unit is tracked, whether a fixed analysis coordinate system is used, and how to distinguish drift from learning.
- **Cognitive and behavioral state:** Re-aiming, attention, fatigue, engagement, and task familiarity can affect neural activity. Human verbal reports can provide additional evidence but are not a complete direct measurement of internal strategies (Sakellaridi et al., 2019, Neuron).
- **Animal-to-human extrapolation:** Macaque M1, rodent cortico-striatal systems, human AIP, ECoG, and fMRI differ in activity scale, task, and feedback conditions; results should not be interpreted as the same local biological mechanism.
- **Co-adaptation confounding:** Decoder updates, assistive control, and dynamic adjustment of task difficulty can all affect task metrics and should be saved and reported separately (Silversmith et al., 2021, Nat Biotechnol; Busch et al., 2026, Nat Neurosci).

### Human Safety and Ethics

Invasive recording involves implantation-related risks and long-term device management. The stable use of neural signals for learning reported in studies does not mean that surgery, long-term devices, or all training approaches are safe. This round did not systematically verify implantation complications and adverse-event registries, so no general risk rate is provided.

Non-invasive rt-fMRI studies may still involve scan discomfort and equipment limitations. Busch et al.'s Methods explicitly report one participant who withdrew after the first session due to scan discomfort, and two participants whose data were excluded from neurofeedback analysis because of falling asleep or scanner equipment failure (Busch et al., 2026, Nat Neurosci). These situations should not be merged directly into the same type of adverse event.

Animal studies should meet corresponding animal-ethics approval and welfare requirements; human experiments need to ensure informed consent, the right to withdraw and pause training, reasonable training burden, and neural-data access control. If a system requires users to relearn by continuously changing the mapping, it is recommended to include their fatigue, acceptability, and functional benefit in the evaluation.

The above are risk-management suggestions for this entry, do not indicate that cited studies have satisfied all requirements item by item, and do not constitute a regulatory-compliance conclusion for a specific jurisdiction.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Fetz, 1969, Science) | Eberhard E. Fetz (1969). Operant conditioning of cortical unit activity. | Science 163(3870), 955–958 | [DOI](https://doi.org/10.1126/science.163.3870.955); [PubMed](https://pubmed.ncbi.nlm.nih.gov/4974291/) | Original animal study | Original PubMed abstract verified; supports operant reinforcement of single-unit activity, not evidence of population manifold or synaptic mechanism. |
| (Ganguly & Carmena, 2009, PLoS Biol) | Karunesh Ganguly, Jose M. Carmena (2009). Emergence of a stable cortical map for neuroprosthetic control. | PLoS Biology 7(7), e1000153 | [DOI](https://doi.org/10.1371/journal.pbio.1000153); [PubMed](https://pubmed.ncbi.nlm.nih.gov/19621062/) | Original animal study | Abstract, Figs. 1–4 and perturbation captions verified; supports fixed-mapping across-day skill and population tuning stability, synaptic mechanism not located. |
| (Ganguly et al., 2011, Nat Neurosci) | Karunesh Ganguly et al. (2011). Reversible large-scale modification of cortical networks during neuroprosthetic control. | Nature Neuroscience 14, 662–667 | [DOI](https://doi.org/10.1038/nn.2797); [PubMed](https://pubmed.ncbi.nlm.nih.gov/21499255/) | Original animal study | Publisher's original abstract excerpt verified; supports direct and indirect neuron population activity changes coexisting with original control, no unreviewed effect sizes provided. |
| (Koralek et al., 2012, Nature) | Aaron C. Koralek et al. (2012). Corticostriatal plasticity is necessary for learning intentional neuroprosthetic skills. | Nature 483, 331–335 | [DOI](https://doi.org/10.1038/nature10845); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3477868/) | Original animal study with genetic intervention | Original abstract, selected results related to Fig. 4, and discussion excerpts verified; supports cortico-striatal learning-related activity and receptor-intervention evidence, not human mechanism validation. |
| (Sadtler et al., 2014, Nature) | Patrick T. Sadtler et al. (2014). Neural constraints on learning. | Nature 512(7515), 423–426 | [DOI](https://doi.org/10.1038/nature13665); [PubMed](https://pubmed.ncbi.nlm.nih.gov/25164754/) | Original animal study | Abstract, captions related to Figs. 1–4 and Extended Data Figs. 1–3, 6 verified; supports hours-scale manifold constraints, retaining individual and dimensionality-estimation limits. |
| (Golub et al., 2018, Nat Neurosci) | Matthew D. Golub et al. (2018). Learning by neural reassociation. | Nature Neuroscience 21, 607–616 | [DOI](https://doi.org/10.1038/s41593-018-0095-3); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5876156/) | Original animal study with existing experimental data | Original abstract and selected Results, Methods, and code-statement sections verified; supports short-term reassociation strategy; some animal data overlap with the 2014 study. |
| (Oby et al., 2019, PNAS) | Emily R. Oby et al. (2019). New neural activity patterns emerge with long-term learning. | Proceedings of the National Academy of Sciences 116(30), 15210–15215 | [DOI](https://doi.org/10.1073/pnas.1820296116); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6660765/) | Original animal study | Abstract and selected Results sections corresponding to Figs. 1, 2, 4 verified; supports multi-day gradual training and patterns beyond the baseline activity range, supplementary materials not fully verified. |
| (Sakellaridi et al., 2019, Neuron) | Sofia Sakellaridi et al. (2019). Intrinsic variable learning for brain-machine interface control by human anterior intraparietal cortex. | Neuron 102(3), 694–705.e3 | [DOI](https://doi.org/10.1016/j.neuron.2019.02.012); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6922088/); [Caltech](https://authors.library.caltech.edu/records/s36my-hk448) | Original human study | Author-manuscript abstract, results, discussion, methods related content, and publication information verified; single-case short-term cognitive-strategy experiment, cannot determine long-term learning limits. |
| (Silversmith et al., 2021, Nat Biotechnol) | Daniel B. Silversmith et al. (2021). Plug-and-play control of a brain–computer interface through neural map stabilization. | Nature Biotechnology 39, 326–335; published online 2020 | [DOI](https://doi.org/10.1038/s41587-020-0662-5); [PubMed](https://pubmed.ncbi.nlm.nih.gov/32895549/) | Original human study | Publisher's abstract and data/code availability statements verified; supports co-adaptation with retained decoder weights across days and stable control, single case, cannot be attributed solely to neural plasticity. |
| (Busch et al., 2026, Nat Neurosci) | Erica L. Busch et al. (2026). Human learning of noninvasive brain–computer interfaces via manifold geometry. | Nature Neuroscience 29(10), 2429–2437; published online 2026-06-09 | [DOI](https://doi.org/10.1038/s41593-026-02311-2); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13318486/) | Original human study | Author-manuscript Results, Figs. 3–4, Methods, and publication information verified; supports rt-fMRI manifold-related learning and target-component changes, operationally different from intracortical spike manifolds. |
