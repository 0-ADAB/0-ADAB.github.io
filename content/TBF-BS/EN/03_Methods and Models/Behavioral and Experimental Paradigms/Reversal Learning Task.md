---
publish: true
type: method
title: "Reversal Learning Task"
axis: Methods and Models
category: "Behavioral and Experimental Paradigms"
core: false
description: "The reversal learning task changes the correspondence between learned stimuli or actions and reward/punishment outcomes to investigate how individuals use feedback to update choices, and the contributions of learning, exploration, and state inference to performance."
aliases:
  - "Reversal Learning Task"
  - "Reversal learning"
  - "Reversal learning task"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Reversal Learning Task

> **In one sentence:** The reversal learning task asks participants to first learn that one stimulus or action is more rewarding, then — after the experimental rule changes, usually without explicit notification — observes whether they can use new feedback to update their choices. It is used to study **feedback-driven behavioral adaptation and cognitive flexibility**, rather than specifically measuring a single "response inhibition ability." (Dias et al., 1996, Nature; Izquierdo et al., 2017, Neuroscience; Walton et al., 2010, Neuron)

## Quick Understanding

Suppose you must choose repeatedly between two patterns, A and B. Initially A is more likely to bring reward, and you gradually learn to choose A. After a while, the reward rule quietly reverses and B becomes the more advantageous option. The researcher observes when you reduce choosing A, when you switch to B, and whether a single bad piece of feedback changes your mind immediately. Animal experiments can use food or water rewards; human experiments often use points, monetary gains, or other outcomes. (Cools et al., 2002, J Neurosci; Bari et al., 2010, Neuropsychopharmacology; Izquierdo et al., 2017, Neuroscience)

There are three phenomena that must not be confused:

1. **Learning the rule:** whether the initially better choice is discriminated.
2. **Detecting the change:** after the reward/punishment contingency is swapped, whether the participant notices that prior experience no longer applies.
3. **Stable relearning:** whether the new advantageous choice can be maintained, rather than switching randomly after every loss.

**The reversal task is not a "switch-button" task.** The experiment should keep stimulus identity, button location, and reward association separate; only the swapping of the reward/punishment mapping is the core reversal here. Researchers must also distinguish genuine rule changes from occasional nonrewards under probabilistic feedback. (Dias et al., 1996, Nature; Hampton et al., 2006, J Neurosci; Izquierdo et al., 2017, Neuroscience)

**An important counterintuitive result:** OFC (orbitofrontal cortex) damage does not always lead to persistent choice of the old answer; some monkeys instead **switch excessively between options**, possibly because they cannot accurately learn "which choice produced the feedback." Therefore an elevated error total cannot automatically be interpreted as "failure to inhibit the old behavior." (Walton et al., 2010, Neuron; Izquierdo et al., 2017, Neuroscience)

## Principles and Operational Procedures

### 1. What is the task and what are its main variants?

Reversal learning usually keeps the original task dimension and candidate options, turning a previously advantageous option into a disadvantageous one while making another option better. By contrast, attentional set shifting may require shifting from a color dimension to a shape dimension; extinction tasks may simply withhold reward for the old behavior without introducing a new optimal option. (Dias et al., 1996, Nature; Clarke et al., 2005, J Neurosci; Izquierdo et al., 2017, Neuroscience)

| Variant | Typical implementation | Main use | Confound risk |
| --- | --- | --- | --- |
| Deterministic reversal | Before the change, choosing A always earns reward and B does not; swapped after reversal | Adaptation when the rule change is unambiguous | Sensory discrimination, comprehension, motor response, initial learning |
| Probabilistic reversal (PRLT) | A has a higher reward probability than B, but A may occasionally fail; reverse the probability mapping | Feedback integration and state inference under noise | Reward/punishment sensitivity, misleading feedback, exploratory tendency |
| Serial/multiple reversal | Repeatedly swap the same pair or replace multiple stimulus pairs | Learning that "rules can change," transfer of reversal experience | Number patterns, overtraining, fatigue |
| Reward/punishment versions | Separate points gained, points lost, no reward, and punishment | Asymmetry of positive vs negative feedback | Value scale, negative motivation, loss aversion |
| Stimulus–outcome / action–outcome | Update pattern value or action outcomes separately | Value updating, choice–outcome attribution | Position preference, execution, and credit assignment |
| Fixed/random/performance-triggered reversal | Reverse after a set number of trials, at random change points, or only after reaching criterion | Modulating environmental predictability | Participants learning to count down, or confounds between reversal timing and ability |

The above are **design factors that can be combined**, not a formally unified mutually exclusive classification. Merely saying "a reversal learning task was used" is insufficient for another laboratory to replicate it. (Hampton et al., 2006, J Neurosci; Behrens et al., 2007, Nat Neurosci; Costa et al., 2015, J Neurosci; Izquierdo et al., 2017, Neuroscience)

### 2. Example procedure for a probabilistic version

**The following is a teaching illustration, not a universal standard.** Let the initial reward probabilities for the two options be A = 0.80 and B = 0.20; at the true reversal point they swap to A = 0.20 and B = 0.80. Specific experiments may use other probabilities, reward magnitudes, and trigger rules. (Cools et al., 2002, J Neurosci; Bari et al., 2010, Neuropsychopharmacology)

1. **Task instructions and practice:** confirm that participants can discriminate the patterns, understand feedback, and execute button presses; save the number of practice trials and exclusion criteria.
2. **Initial acquisition:** present A/B, make repeated choices and receive feedback. Record behavioral trajectories, rewards, and nonresponses; prespecify a fixed stage length or a "learning-to-criterion" rule.
3. **Reversal trigger:** quietly swap the reward contingencies of the two options at the preset time or by the preset rule. Record the **true change point**, rather than calling the participant's first switch the change point.
4. **Relearning after reversal:** observe how the proportion of choosing the old option declines and the new option gains dominance, recording early exploration and later stabilization separately.
5. **Repeated reversal or termination:** if there are multiple reversals, archive each reversal rule and the number of training trials; retain in the analysis those who failed to reach criterion or terminated early.
6. **Behavioral and model analysis:** compare initial learning, early post-reversal, and stable post-reversal stages, fit alternative models, and check whether they can simulate trial-by-trial choices. (Hampton et al., 2006, J Neurosci; Costa et al., 2015, J Neurosci; Wilson & Collins, 2019, eLife)

In the example above, even if A is truly the best option, choosing A still has a **20% chance of nonreward on a given trial**. Thus "nonreward" is not synonymous with "the rule must have reversed"; correctness should be defined by the **experiment's underlying reward rule**, and actual reward receipt recorded separately. (Bari et al., 2010, Neuropsychopharmacology; Izquierdo et al., 2017, Neuroscience)

### 3. What raw data to collect

| Suggested field | Content or use |
| --- | --- |
| Participant/animal, session, trial number | Mark hierarchical units; avoid treating trials as independent participants |
| Two stimulus identities, left/right screen positions, chosen action | Separate stimulus learning, action preference, and spatial side bias |
| Hidden true rule and reward probability of each option | Check against the generating rule and mark the true reversal time correctly |
| Actual outcome, outcome valence, reward magnitude | Distinguish reward from punishment, omissions, and misleading negative feedback |
| Reaction time, nonresponse, invalid button presses | Check motivation, execution deficits, and delays |
| Reversal event number, trigger method, number of rule changes | Compare reversals and keep the analysis recomputable |
| Practice flags, exclusion reasons, and termination reasons | Prevent retaining only high-performing participants or animals |

This is an **editorially reviewable field list proposed by this node**, not the unaltered standard of any particular paper. For pharmacological and neural interventions, also archive dose, time window, brain-region localization, stimulation parameters, and target verification; for animals, record training schedules and reward-motivation state. (Bari et al., 2010, Neuropsychopharmacology; Izquierdo et al., 2017, Neuroscience; Wilson & Collins, 2019, eLife)

### 4. Behavioral measures and what they really mean

| Measure | How it is defined | Main interpretation and limitations |
| --- | --- | --- |
| Initial acquisition accuracy / criterion | proportion of choosing the advantageous option before reversal / trials to reach a predefined criterion | Identifies weak initial-association learners; avoids mistaking this for a reversal-specific deficit |
| Post-reversal old-option choices (perseverative choices) | number/proportion of continuing to choose the old advantageous option within a specified window after the true reversal | May arise from slow value updating or from cautiously waiting for more evidence |
| Trials to criterion after reversal | trials needed to reach the new preset criterion after reversal | Must report fixed duration, censoring at criterion, dropouts, and those who never reached criterion |
| Reversal cost | performance difference between the reversal and initial learning stages | Stage duration and learning opportunities must be comparable |
| Win–stay / Lose–shift | conditional probabilities of staying after a win and switching after a loss | Describes the feedback–choice relation; **not** a direct measure of learning rate |
| Reversal-aligned behavioral curves | choice proportion/RT displayed around the true change point | Separates switching latency, restabilization, and later fluctuations |
| Total reward, reaction time, omission rate | actual payoff, action execution, and motivation | Not equal to a standalone "cognitive flexibility score" |
| Model parameters | learning rate, feedback sensitivity, choice persistence, hidden-state belief | All are latent-variable estimates under a given model; require recovery and reliability validation |

Note especially that in probabilistic tasks, a **correct choice** usually means "choosing the option with the higher expected reward under the true generating rule," not "this trial happened to pay off." The two must be coded separately, or performance will be systematically misrecorded. (Cools et al., 2002, J Neurosci; Izquierdo et al., 2017, Neuroscience; Waltmann et al., 2022, Behav Res Methods)

### 5. Using models to test competing explanations

**Simple reinforcement learning:**

\[
\delta\_t=r\_t-Q\_t(a\_t),\qquad Q\_{t+1}(a\_t)=Q\_t(a\_t)+\alpha\delta\_t.
]

Here (a\_t) is the current choice, (Q\_t) the estimated value, (r\_t) the outcome, and (\alpha) the learning rate. Models can also distinguish positive and negative update rates ((\alpha\_+,\alpha\_-)), but whether these extra parameters are recoverable and necessary must be established by model comparison, not by assuming by default that "everyone has two independent learning rates." (Bari et al., 2010, Neuropsychopharmacology; Schaaf et al., 2024, Behav Res Methods; Wilson & Collins, 2019, eLife)

**Value-guided choice and persistence preference:**

\[
P\_t(a)=\frac{\exp{\beta Q\_t(a)+\kappa\mathbf{1}(a=a\_{t-1})}}%
{\sum\_b\exp{\beta Q\_t(b)+\kappa\mathbf{1}(b=a\_{t-1})}}.
]

(\beta) indicates how much choice depends on value differences (inverse temperature), and (\kappa) here describes the tendency to **continue choosing the same action**, which need not arise from the current reward value. Other papers may set a separate parameter for "stimulus persistence"; the two definitions must not be confused. High (\kappa) is not a direct diagnosis of obsessive-compulsive disorder or other psychiatric disorders. (Walton et al., 2010, Neuron; Apergis-Schoute et al., 2024, Biol Psychiatry Glob Open Sci; Wilson & Collins, 2019, eLife)

**Hidden-state/Bayesian models:** assume an unannounced environmental state ("is A or B currently better"), infer that state by integrating feedback, and allow the environment to reverse with a prior probability (hazard rate). Compared with gradually updating each option's value, this can yield different predictions in participants familiar with reversal structure. (Hampton et al., 2006, J Neurosci; Behrens et al., 2007, Nat Neurosci; Costa et al., 2015, J Neurosci; Wilson et al., 2014, Neuron)

**Exploration and credit-assignment models:** behavioral switching may also arise from exploring for information or from failing to attribute the outcome accurately to a particular choice; OFC lesion studies show evidence of "excessive switching," so a single "number of perseverative errors" cannot distinguish these computational processes. (Daw et al., 2006, Nature; Walton et al., 2010, Neuron; Jocham et al., 2016, Neuron)

**Minimum modeling checks:** state the likelihood, parameter bounds, and priors; simulate data for parameter and model recovery; perform predictive checks on individual time series; compare reasonable candidate models and report fit uncertainty. If two models produce nearly the same observable behavior on the actual task, one cannot claim on the basis of tiny fit differences that a particular real brain mechanism has been identified. (Wilson & Collins, 2019, eLife; Schaaf et al., 2024, Behav Res Methods; Waltmann et al., 2022, Behav Res Methods)

## What It Can and Cannot Answer

### 1. Direct observation and relatively secure inference

The reversal learning paradigm directly provides data on **stimulus or action choices, reaction times, reward/punishment feedback, and how choice trajectories change around rule swaps**; controlled designs can test whether this task performance changes after an intervention. Combined with models, one can further estimate how participants use feedback, but learning rate, state beliefs, motivation, and action persistence are all latent explanations requiring independent validation. (Cools et al., 2002, J Neurosci; Hampton et al., 2006, J Neurosci; Izquierdo et al., 2017, Neuroscience)

| Common overinterpretation | More accurate formulation and validation direction |
| --- | --- |
| "More errors after reversal means poor response inhibition" | May involve poor initial learning, negative-feedback sensitivity, slow detection of state change, or error misattribution; requires control tasks and model evidence. (Walton et al., 2010, Neuron; Izquierdo et al., 2017, Neuroscience) |
| "More switching means greater flexibility" | Frequent switching due to misleading nonrewards also loses rewards; pre- and post-reversal transitions must be examined separately. (Walton et al., 2010, Neuron; Costa et al., 2015, J Neurosci) |
| "Switching after one nonreward means detecting reversal" | In probabilistic versions a single nonreward does not prove a rule change; evidence and behavior across trials should be examined. (Bari et al., 2010, Neuropsychopharmacology; Hampton et al., 2006, J Neurosci) |
| "OFC activation in fMRI proves OFC is necessary for reversal" | Activation is not the same as causality; local lesions and lesions sparing passing fibers have also yielded negative results. (O'Doherty et al., 2001, Nat Neurosci; Cools et al., 2002, J Neurosci; Kazama & Bachevalier, 2009, J Neurosci; Rudebeck et al., 2013, Nat Neurosci) |
| "[[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Serotonin\|Serotonin]] inhibits old behavior, dopamine forms new behavior" | Neurotransmitter effects vary with drug, brain region, training history, and feedback conditions; a simple one-to-one mapping cannot be applied. (Clarke et al., 2004, Science; Bari et al., 2010, Neuropsychopharmacology; Costa et al., 2015, J Neurosci) |
| "More refined computational parameters are necessarily more reliable than behavioral measures" | Parameter recovery, test–retest reliability, independent prediction across sessions, and external validity must be assessed separately. (Waltmann et al., 2022, Behav Res Methods; Schaaf et al., 2024, Behav Res Methods; Kalender et al., 2025, Psychol Assess) |
| "Poor performance in clinical patients can be used for disease diagnosis" | Need to demonstrate discriminative validity, drug and symptom confounds, predictive value in independent samples, and must not jump from group differences to individual diagnosis. (Apergis-Schoute et al., 2024, Biol Psychiatry Glob Open Sci; Kalender et al., 2025, Psychol Assess) |

**Causal hierarchy:** brain lesions, pharmacology, and local interventions are closer than observational fMRI to "causal effects on specified task performance," but intervention targets, white-matter effects, motor execution, and emotional motivation still limit the scope of interpretation. Similar cross-species behavior is not sufficient to show identical neural computational mechanisms. (Dias et al., 1996, Nature; Hornak et al., 2004, J Cogn Neurosci; Rudebeck et al., 2013, Nat Neurosci; Izquierdo et al., 2017, Neuroscience)

## Spatial and Temporal Scales and Applicable Subjects

### 1. Time and hierarchy

- **Single trial/seconds:** choice, positive/negative feedback, reaction time, and switching; suitable for trial-level behavioral models, EEG, or neural recordings. Event-related fMRI records hemodynamic-related signals, not millisecond firing. (Cools et al., 2002, J Neurosci; Hampshire & Owen, 2006, Cereb Cortex; Ghahremani et al., 2010, Cereb Cortex)
- **Stage/minutes:** initial association learning, true reversal, gradual post-reversal adaptation, and stable choice, varying with reward probability, block length, and trigger mechanism. (Hampton et al., 2006, J Neurosci; Izquierdo et al., 2017, Neuroscience)
- **Across sessions/weeks:** repeated training forms a prior that "the environment may change"; stable individual-difference studies also need spaced retesting and cannot infer long-term stability directly from same-day model fits. (Costa et al., 2015, J Neurosci; Schaaf et al., 2024, Behav Res Methods; Williams et al., 2025, Behav Res Methods)
- **Neural intervention and clinical state:** pharmacological effects, brain lesions, disease, and medication state can alter initial learning, motivation, and feedback responses and cannot simply be grouped as a uniform "flexibility decline." (Clarke et al., 2005, J Neurosci; Bari et al., 2010, Neuropsychopharmacology; Apergis-Schoute et al., 2024, Biol Psychiatry Glob Open Sci)

### 2. Subjects and spatial scales

| Subjects | Common forms | Strengths | Specific limitations |
| --- | --- | --- | --- |
| Healthy adults and adolescents | Two on-screen options, points/money, eye movements and reaction times, can combine fMRI | Suitable for trial models and human task reports | Subjective reward value, attention and demand characteristics, age differences |
| Clinical populations | Same task plus symptom, medication, and illness-duration data | Study cross-diagnostic differences in feedback processing | Diagnostic heterogeneity and confounds from medication, motivation, and processing speed |
| Nonhuman primates | Visual touchscreen, repeated reversals, food reward, lesions or neural recording | Closer to causal intervention on complex frontal circuits | Extensive pretraining; motivation and lesion method determine results |
| Rats/mice | Odors, touchscreen visuals, nosepoke or lever tasks, food or water reward | Can combine cell-type and circuit manipulations | Sensory modality, food restriction, and motor demands differ from humans |

**What truly needs to be aligned across species is the task's information structure, not just accuracy**: which stimulus or action leads to which outcome, what feedback the participant sees, how long one can reasonably infer that a reversal has occurred, and whether extensive training has taken place. (Dias et al., 1996, Nature; Chudasama & Robbins, 2003, J Neurosci; Walton et al., 2010, Neuron; Izquierdo et al., 2017, Neuroscience)

### 3. Difficulty and training history change what is measured

Smaller reward-probability differences generally require more evidence to discriminate; too-frequent reversals may reward frequent exploration, and fixed reversal intervals let participants learn to predict timing rather than infer the rule from feedback alone. Well-trained primates may also switch from "trial-by-trial value learning" to a higher-order strategy of "there are implicit reversals in this task." Therefore one must record whether it is the first exposure to the task, the actual number of reversals, the probability arrangement, and the reversal interval. (Hampton et al., 2006, J Neurosci; Behrens et al., 2007, Nat Neurosci; Costa et al., 2015, J Neurosci)

## Quality Control and Typical Artifacts

### 1. Checklist at the design and data levels

| Risk | What false impression it creates | Recommended control |
| --- | --- | --- |
| Initial acquisition failure | Cannot discriminate in the first place, mistaken for reversal difficulty | Analyze the initial stage separately, prespecify criteria and handling of nonachievers |
| Confusion of stimulus and button positions | Seems to change value when only position changed | Randomize/counterbalance left/right positions, code by stimulus and action separately |
| Predictable reward sequence | Participant uses regularities rather than inferring hidden states | Pre-generate and archive random seeds, true feedback tables, and change points |
| Reversal always at a fixed trial | Countdown switching, measuring a timing strategy | Specify fixed vs random trigger; choose according to the research goal |
| Single "bad feedback" | Misread nonreward as a true reversal | Separate misleading pre-reversal nonrewards from genuine post-reversal changes |
| Drug or manipulation changes motivation | Choosing less and responding slowly interpreted as poor learning | Control reward sensitivity, reaction time, omissions, and initial learning |
| Only successful subjects retained across experiments | Fast learners kept, inflating ability | Report all enrolled, censoring, failures, and withdrawal rules |
| Multiple training sessions unreported | Experienced subjects have different higher-order rule knowledge | Archive training days, reversal counts, and prior task experience |
| Exploring and validating ROI in the same data | Circular neuroimaging inference | Prespecify contrasts/ROIs, test in independent samples or correct for multiple comparisons |
| Trials treated as independent subjects | Artificially inflated sample size, too-narrow confidence intervals | Use appropriate participant/animal random effects or hierarchical models |

This table is an **editorial review recommendation compiled from experimental-design and computational-modeling literature**, not a fixed task-scoring scale certified by a unified society. (Izquierdo et al., 2017, Neuroscience; Wilson & Collins, 2019, eLife)

### 2. Causal "counterexamples" that must be retained alongside

Early marmoset 5-HT depletion studies and some frontal lesion studies observed persistent old choices after reversal; Walton et al.'s primate OFC-lesioned monkeys instead showed **excessive switching**, suggesting abnormal option–outcome credit assignment can produce the same overall reversal failure. Reporting only the total number of errors can mask two opposite choice strategies. (Clarke et al., 2004, Science; Walton et al., 2010, Neuron)

In addition, selective lesions of some OFC subregions and a 2013 study using excitotoxic lesions sparing passing fibers found preserved performance on specific object-reversal tasks, not fully consistent with earlier lesion studies. Discuss subregions, white-matter pathway damage, lesion methods, training history, and task measures separately, rather than simply declaring "new negative results overturn all old studies" or insisting "OFC is necessary for all reversal tasks." (Fellows & Farah, 2003, Brain; Hornak et al., 2004, J Cogn Neurosci; Kazama & Bachevalier, 2009, J Neurosci; Rudebeck et al., 2013, Nat Neurosci)

### 3. Five indispensable checks for computational models

1. **Competing model specifications:** at least consider value learning, separate positive/negative feedback effects, persistence of the previous stimulus or action, plausible hidden-state inference, and exploration mechanisms.
2. **Parameter recovery:** simulate participant behavior with known parameters, then re-estimate them and check accuracy and mutual confounding.
3. **Model recovery:** separately simulate behavior generated by each candidate model and use the same model-comparison procedure to check whether the original model can be identified.
4. **Prediction, not just fitting:** compare pre-/post-reversal curves, switching after nonrewards, and predictive power for held-out trials/individuals/sessions.
5. **Avoid information leakage:** jointly estimating with two sessions can sometimes improve parameter consistency, but if the goal is to predict a future independent session, data from the predicted session must not be included in the individual parameters used for prediction. (Wilson & Collins, 2019, eLife; Waltmann et al., 2022, Behav Res Methods; Schaaf et al., 2024, Behav Res Methods; Kalender et al., 2025, Psychol Assess)

### 4. On reliability, one attractive number is not enough

Waltmann et al., in an experiment with N=40, found that high partial reliability could be obtained under specific mixed-effects and hierarchical parameter-estimation schemes, but results were affected by joint across-session modeling, priors, and model structure. Schaaf et al.'s online independent-session study found some reinforcement-learning parameters had very low reliability and others higher; the two results are not "mutually negating" and require explicit estimation methods and timescales. (Waltmann et al., 2022, Behav Res Methods; Schaaf et al., 2024, Behav Res Methods)

Williams et al. in 2025 used N=150 reversal-learning test–retest data and simulations to note that the **estimation precision** of reliability itself is constrained by sample size and variance components; reporting a single ICC cannot show the sources of between- versus within-person variance. Another clinical study of N=179 across the psychosis spectrum found several behavioral and model measures had poor-to-moderate test–retest reliability, with computational models showing no stable advantage. **Therefore clinical prediction studies must perform independent retesting and external validation in the target population.** (Williams et al., 2025, Behav Res Methods; Kalender et al., 2025, Psychol Assess)

Recommended reporting: the full definition of each measure, numbers of trials and reversals, denominators and censoring, the specific ICC model and confidence intervals, estimation priors, parameter and model recovery results, and convergent and discriminant evidence against symptoms or external behavior. Researchers may withhold patient data for privacy but must state the conditions for controlled review; unavailability of materials **does not mean the conclusion has been falsified**. (Waltmann et al., 2022, Behav Res Methods; Wilson & Collins, 2019, eLife; Williams et al., 2025, Behav Res Methods)

## Representative Experiments or Applications

### 1. Classic primate studies: reversal and attentional set shifting are not the same thing

Dias et al., through lesions of different prefrontal regions, found that reversing stimulus–reward associations and shifting attentional dimensions have different functional demands. This classic result supports decomposing "cognitive flexibility" into specific operations rather than lumping all switching tasks under the same inhibition score. (Dias et al., 1996, Nature)

### 2. Human imaging and lesions: from reward/punishment feedback to genuinely changing choices

O'Doherty et al.'s early monetary feedback task found reward- and punishment-related signals in orbitofrontal cortex; Cools et al. used event-related fMRI to separate negative feedback from actual behavioral reversal; Hampshire & Owen and Ghahremani et al. also tried to isolate specific control components of prefrontal and related networks from task events. **These results are neural correlates, not evidence that a single region is necessary.** (O'Doherty et al., 2001, Nat Neurosci; Cools et al., 2002, J Neurosci; Hampshire & Owen, 2006, Cereb Cortex; Ghahremani et al., 2010, Cereb Cortex)

Human frontal-lesion studies by Fellows & Farah and Hornak et al. further provide causal-level evidence that "specific prefrontal damage affects certain reward/punishment reversal performance"; but lesion extent, the ability to attend to feedback, and execution components need separate controls. (Fellows & Farah, 2003, Brain; Hornak et al., 2004, J Cogn Neurosci)

### 3. Rodent studies and conflict over OFC interventions

Schoenbaum et al. used odor discrimination and reversal tasks to test orbitofrontal–amygdala-related functions; Chudasama & Robbins compared orbitofrontal and infralimbic cortex across learning tasks. Both show that changing outcome mappings is not the entire function of a single local circuit. (Schoenbaum et al., 2003, Learn Mem; Chudasama & Robbins, 2003, J Neurosci)

Against the interpretation that "OFC damage necessarily makes individuals keep old choices," Kazama & Bachevalier found that selective lesions of particular orbitofrontal subregions were not necessary for object-reversal performance; Rudebeck et al., using different lesion methods, further suggested that damage to fibers passing through orbitofrontal cortex may explain some prior reversal deficits. **Negative evidence must be presented alongside positive evidence, and one lesion method must not be generalized to all functions of an entire brain region.** (Kazama & Bachevalier, 2009, J Neurosci; Rudebeck et al., 2013, Nat Neurosci)

Walton et al. found in a macaque dynamic reward task that OFC lesions could cause **excessive switching of choices**; model-based interpretation attributed this to difficulty in correctly assigning choice–outcome relations rather than to a pure "behavioral inhibition deficit," which better fit the data at the time. (Walton et al., 2010, Neuron)

### 4. Neurotransmitter interventions: feedback sensitivity and hidden-state inference

Clarke et al. found in marmosets that prefrontal 5-HT depletion affected value reversal but not attentional set shifting; Bari et al., in a rat probabilistic reversal task, further showed that serotonin-related manipulations altered responses to positive and negative feedback. Costa et al., using Bayesian analysis in repeatedly trained macaques, studied dopamine manipulation and reversal strategies, suggesting **neurotransmitter effects change with drug, training, and task structure**. (Clarke et al., 2004, Science; Clarke et al., 2005, J Neurosci; Bari et al., 2010, Neuropsychopharmacology; Costa et al., 2015, J Neurosci)

These results cannot be reduced to a one-to-one correspondence of "serotonin only inhibits, dopamine only rewards," still less can pharmacological changes in experimental animals be directly extrapolated to the etiology of a psychiatric disorder. (Izquierdo et al., 2017, Neuroscience; Costa et al., 2015, J Neurosci)

### 5. Competing theories from value updating to "task state"

Hampton et al. used a high-order hidden-state inference model in a probabilistic reversal task to study ventromedial frontal activity; Behrens et al. studied adjustment of environmental volatility and feedback weights. Wilson et al. later proposed a theoretical framework of "orbitofrontal cortex as a cognitive map of task space," and Schuck et al. provided support for hidden-state representations through human imaging decoding, but "proposing a theory," "finding a representation in imaging," and "proving causal necessity" remain three different kinds of evidence. (Hampton et al., 2006, J Neurosci; Behrens et al., 2007, Nat Neurosci; Wilson et al., 2014, Neuron; Schuck et al., 2016, Neuron)

Jocham et al.'s study further highlights a key mechanism: rewards or punishments must be attributed to **which choice**, rather than simply tallying whether a reward was recently obtained. This helps explain why some participants, even when they remember rewards, struggle to stably choose the truly advantageous action. (Jocham et al., 2016, Neuron)

### 6. OCD and computational psychiatry: changing the task can change the conclusion

Apergis-Schoute et al.'s 2024 formally published study included deterministic and probabilistic reversal versions and found OCD-related performance affected by punishment conditions, task uncertainty, and 5-HT medication state; persistence of old choices and excessive switching can co-occur in different settings. **This has no direct sufficiency for individual diagnosis**, and clinical comparisons cannot exclude confounding by medication selection. (Apergis-Schoute et al., 2024, Biol Psychiatry Glob Open Sci)

Test–retest studies of probabilistic reversal from 2022–2025 also remind us: even when computational models fit single-session data well, individual parameters may not be stable across occasions; clinical predictive use requires additional tests of construct validity, reliability, model identifiability, and external prediction in the target population. (Waltmann et al., 2022, Behav Res Methods; Schaaf et al., 2024, Behav Res Methods; Kalender et al., 2025, Psychol Assess; Williams et al., 2025, Behav Res Methods)

## Relationships to Other Methods

| Neighboring paradigm/method | Research focus different from reversal learning | How to combine to improve explanatory power |
| --- | --- | --- |
| Attentional set/dimension shifting | Relevant stimulus dimension may change from color to shape, without necessarily swapping rewards | Separate reward-rule updating from dimension shifting. (Dias et al., 1996, Nature; Clarke et al., 2005, J Neurosci) |
| Extinction and reacquisition | Reward stops, and there may not be another new advantageous option | Separate weakening of the old association from shifting among competing options. (Izquierdo et al., 2017, Neuroscience) |
| Two-armed bandit / exploration–exploitation tasks | The environment may be stable or slowly drifting, without an explicit reversal | Test whether switching arises from information gathering or rule change. (Daw et al., 2006, Nature; Costa et al., 2015, J Neurosci) |
| Reward devaluation | Changes the value of an outcome, not necessarily the reward-probability mapping | Separate outcome-value updating from stimulus–outcome associations. (Rudebeck et al., 2013, Nat Neurosci; Walton et al., 2010, Neuron) |
| Stop-signal / Go-NoGo | More directly studies response inhibition, not necessarily feedback-driven long-term relearning | Determine whether reversal errors truly arise from response inhibition. (Izquierdo et al., 2017, Neuroscience) |
| EEG/fMRI/multi-neuron recording | Measures neural activity; the task itself records only behavior and feedback | Separate neural correlates of feedback processing, state inference, and choice switching. (Cools et al., 2002, J Neurosci; Hampton et al., 2006, J Neurosci; Schuck et al., 2016, Neuron) |
| Lesions, pharmacology, specific circuit manipulations | Manipulates the nervous system rather than only recording choices | Gains stronger causal information about a region's or transmitter's contribution under task conditions, but requires target verification. (Clarke et al., 2004, Science; Walton et al., 2010, Neuron; Rudebeck et al., 2013, Nat Neurosci) |
| RL/Bayesian models, hierarchical statistics | Tests different latent computational processes using the same behavior | Constrain interpretation through model simulation, parameter recovery, recovery failures, and independent prediction. (Hampton et al., 2006, J Neurosci; Wilson & Collins, 2019, eLife; Schaaf et al., 2024, Behav Res Methods) |

**Practical choice:** if the goal is behavioral adaptation after a clear rule change, deterministic reversal is suitable; if the goal is how hidden states are inferred under misleading feedback, probabilistic reversal and change-point models fit better; if measuring stable individual traits, one must specially consider training amount, independent retesting, construct validity, and measure stability. No single version automatically satisfies all goals. (Izquierdo et al., 2017, Neuroscience; Waltmann et al., 2022, Behav Res Methods; Williams et al., 2025, Behav Res Methods)

## Related Nodes

- **Scientific questions:** how the brain selects actions, how reward learning updates, how habits form, how exploration and exploitation are balanced, how the prefrontal cortex implements flexible decisions.
- **Research objects:** orbitofrontal cortex (OFC), ventromedial prefrontal cortex (vmPFC), striatum, basal ganglia, amygdala, 5-hydroxytryptamine (serotonin), dopamine.
- **Methods and models:** reinforcement learning, Rescorla–Wagner updating, Bayesian state inference, reward devaluation, attentional set shifting, stop-signal paradigm, fMRI decoding, neuropharmacological intervention.
- **Evidence quality:** construct validity, reliability, reproducibility, causal inference, parameter recovery, model recovery, data leakage.

## References

**Compilation rules:** in-text citations are uniformly formatted as `(author, year, journal abbreviation)`; tables use formal journal volume/issue/year rather than the online-first year, and include DOI, material type, and "what it supports and what it cannot support." The literature covers classic primate lesions, rodent interventions, human imaging, computational models, and recent direct test–retest evidence. The bibliography and core results have been checked against public journal, PubMed, or PMC entry points; **all raw data were not recomputed paper by paper**.

| Citation in text | Authors and paper title | Journal and volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Dias et al., 1996, Nature) | Dias R.; Robbins T.W.; Roberts A.C. — Dissociation in prefrontal cortex of affective and attentional shifts | Nature 380:69–72 | [DOI](https://doi.org/10.1038/380069a0) | Original primate lesion experiment | Value reversal and attentional dimension shifting are dissociable; specific prefrontal lesions and paradigm limit interpretation. |
| (O'Doherty et al., 2001, Nat Neurosci) | O'Doherty J.; Kringelbach M.L.; Rolls E.T.; Hornak J.; Andrews C. — Abstract reward and punishment representations in the human orbitofrontal cortex | Nat Neurosci 4:95–102 | [DOI](https://doi.org/10.1038/82959) | Original human fMRI | Orbitofrontal activity during monetary reward/punishment reversal; correlation does not imply necessary mechanism. |
| (Cools et al., 2002, J Neurosci) | Cools R.; Clark L.; Owen A.M.; Robbins T.W. — Defining the neural mechanisms of probabilistic reversal learning using event-related functional magnetic resonance imaging | J Neurosci 22:4563–4567 | [DOI](https://doi.org/10.1523/JNEUROSCI.22-11-04563.2002) | Original human event-related fMRI | Separated negative-feedback receipt from actual reversal choices; early sample was small. |
| (Chudasama & Robbins, 2003, J Neurosci) | Chudasama Y.; Robbins T.W. — Dissociable contributions of the orbitofrontal and infralimbic cortex to pavlovian autoshaping and discrimination reversal learning | J Neurosci 23:8771–8780 | [DOI](https://doi.org/10.1523/JNEUROSCI.23-25-08771.2003) | Rat lesion experiment | OFC and infralimbic prefrontal cortex make different contributions; not the sole functional division in the brain. |
| (Fellows & Farah, 2003, Brain) | Fellows L.K.; Farah M.J. — Ventromedial frontal cortex mediates affective shifting in humans: evidence from a reversal learning paradigm | Brain 126:1830–1837 | [DOI](https://doi.org/10.1093/brain/awg180) | Original human focal-lesion study | Ventromedial frontal damage affected a specific reward reversal task; depends on lesion and task. |
| (Schoenbaum et al., 2003, Learn Mem) | Schoenbaum G.; Setlow B.; Nugent S.L.; Saddoris M.P.; Gallagher M. — Lesions of orbitofrontal cortex and basolateral amygdala complex disrupt acquisition of odor-guided discriminations and reversals | Learn Mem 10:129–140 | [DOI](https://doi.org/10.1101/lm.55203) | Rat lesion experiment | Odor discrimination and reversal were affected by circuit damage; motivation and discrimination learning cannot be omitted. |
| (Clarke et al., 2004, Science) | Clarke H.F.; Dalley J.W.; Crofts H.S.; Robbins T.W.; Roberts A.C. — Cognitive inflexibility after prefrontal serotonin depletion | Science 304:878–880 | [DOI](https://doi.org/10.1126/science.1094987) | Marmoset neurochemical intervention | Persistent old choices after 5-HT depletion; cannot be directly generalized as a psychiatric disease cause. |
| (Hornak et al., 2004, J Cogn Neurosci) | Hornak J.; O'Doherty J.; Bramham J.; Rolls E.T.; Morris R.G.; Bullock P.R.; Polkey C.E. — Reward-related reversal learning after surgical excisions in orbito-frontal or dorsolateral prefrontal cortex in humans | J Cogn Neurosci 16:463–478 | [DOI](https://doi.org/10.1162/089892904322926791) | Human surgical lesion comparison | Some reversal tasks impaired after OFC damage; attention to lesion extent and feedback attention. |
| (Clarke et al., 2005, J Neurosci) | Clarke H.F.; Walker S.C.; Crofts H.S.; Dalley J.W.; Robbins T.W.; Roberts A.C. — Prefrontal serotonin depletion affects reversal learning but not attentional set shifting | J Neurosci 25:532–538 | [DOI](https://doi.org/10.1523/JNEUROSCI.3690-04.2005) | Marmoset neurochemical intervention | Value reversal and attentional set shifting differ in sensitivity to 5-HT manipulation. |
| (Daw et al., 2006, Nature) | Daw N.D.; O'Doherty J.P.; Dayan P.; Seymour B.; Dolan R.J. — Cortical substrates for exploratory decisions in humans | Nature 441:876–879 | [DOI](https://doi.org/10.1038/nature04766) | Exploration–exploitation experiment + fMRI | Comparison of exploration strategies related to reversal; not the same standard reversal paradigm. |
| (Hampshire & Owen, 2006, Cereb Cortex) | Hampshire A.; Owen A.M. — Fractionating attentional control using event-related fMRI | Cereb Cortex 16:1679–1689 | [DOI](https://doi.org/10.1093/cercor/bhj116) | Original human fMRI | Neural correlates of feedback, reversal, dimension switching, and search stages can be separated. |
| (Hampton et al., 2006, J Neurosci) | Hampton A.N.; Bossaerts P.; O'Doherty J.P. — The role of the ventromedial prefrontal cortex in abstract state-based inference during decision making in humans | J Neurosci 26:8360–8367 | [DOI](https://doi.org/10.1523/JNEUROSCI.1010-06.2006) | Human fMRI + model comparison | Hidden-state inference outperformed a simple RL account; still depends on task and model set. |
| (Behrens et al., 2007, Nat Neurosci) | Behrens T.E.J.; Woolrich M.W.; Walton M.E.; Rushworth M.F.S. — Learning the value of information in an uncertain world | Nat Neurosci 10:1214–1221 | [DOI](https://doi.org/10.1038/nn1954) | Human environmental volatility learning | Volatility affected the weight of past feedback; cannot generalize to all reversal tasks. |
| (Kazama & Bachevalier, 2009, J Neurosci) | Kazama A.; Bachevalier J. — Selective aspiration or neurotoxic lesions of orbital frontal areas 11 and 13 spared monkeys' performance on the object discrimination reversal task | J Neurosci 29:2794–2804 | [DOI](https://doi.org/10.1523/JNEUROSCI.4655-08.2009) | Original primate negative-lesion experiment | Object reversal preserved after damage to some OFC subregions; does not mean the whole OFC is uninvolved. |
| (Bari et al., 2010, Neuropsychopharmacology) | Bari A.; Theobald D.E.; Caprioli D.; Mar A.C.; Aidoo-Micah A.; Dalley J.W.; Robbins T.W. — [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Serotonin\|Serotonin]] modulates sensitivity to reward and negative feedback in a probabilistic reversal learning task in rats | Neuropsychopharmacology 35:1290–1301 | [DOI](https://doi.org/10.1038/npp.2009.233) | Rat pharmacological experiment | 5-HT altered responses to positive and negative feedback; depends on pharmacological manipulation and task. |
| (Ghahremani et al., 2010, Cereb Cortex) | Ghahremani D.G.; Monterosso J.; Jentsch J.D.; Bilder R.M.; Poldrack R.A. — Neural components underlying behavioral flexibility in human reversal learning | Cereb Cortex 20:1843–1852 | [DOI](https://doi.org/10.1093/cercor/bhp247) | Original human fMRI experiment | Reversal behavior involves multiple prefrontal and control components; primarily correlational signals. |
| (Walton et al., 2010, Neuron) | Walton M.E.; Behrens T.E.J.; Buckley M.J.; Rudebeck P.H.; Rushworth M.F.S. — Separable learning systems in the macaque brain and the role of orbitofrontal cortex in contingent learning | Neuron 65:927–939 | [DOI](https://doi.org/10.1016/j.neuron.2010.02.027) | Primate lesions + modeling | OFC lesions can cause excessive switching and credit-assignment difficulty, not simple behavioral persistence. |
| (Rudebeck et al., 2013, Nat Neurosci) | Rudebeck P.H.; Saunders R.C.; Prescott A.T.; Chau L.S.; Murray E.A. — Prefrontal mechanisms of behavioral flexibility, emotion regulation and value updating | Nat Neurosci 16:1140–1145 | [DOI](https://doi.org/10.1038/nn.3440) | Primate lesion experiment sparing passing fibers | Some OFC excitotoxic lesions did not impair object reversal; suggests white-matter disruption. |
| (Wilson et al., 2014, Neuron) | Wilson R.C.; Takahashi Y.K.; Schoenbaum G.; Niv Y. — Orbitofrontal cortex as a cognitive map of task space | Neuron 81:267–279 | [DOI](https://doi.org/10.1016/j.neuron.2013.11.005) | Theoretical viewpoint | Hidden-state cognitive-map account of OFC; not new independent causal experimental evidence. |
| (Costa et al., 2015, J Neurosci) | Costa V.D.; Tran V.L.; Turchi J.; Averbeck B.B. — Reversal learning and dopamine: a Bayesian perspective | J Neurosci 35:2407–2416 | [DOI](https://doi.org/10.1523/JNEUROSCI.1989-14.2015) | Primate pharmacology + computational analysis | The roles of dopamine, training experience, and state inference in reversal strategies are conditional. |
| (Jocham et al., 2016, Neuron) | Jocham G.; Brodersen K.H.; Constantinescu A.O.; Kahn M.C.; Ianni A.M.; Walton M.E.; Rushworth M.F.S.; Behrens T.E.J. — Reward-guided learning with and without causal attribution | Neuron 90:177–190 | [DOI](https://doi.org/10.1016/j.neuron.2016.02.018) | Human model + fMRI | Action–outcome credit assignment and reward-driven updating can be dissociated; determined by task setup. |
| (Schuck et al., 2016, Neuron) | Schuck N.W.; Cai M.B.; Wilson R.C.; Niv Y. — Human orbitofrontal cortex represents a cognitive map of state space | Neuron 91:1402–1412 | [DOI](https://doi.org/10.1016/j.neuron.2016.08.019) | Human fMRI decoding | Unobservable task states could be decoded; not equivalent to causal necessity. |
| (Izquierdo et al., 2017, Neuroscience) | Izquierdo A.; Brigman J.L.; Radke A.K.; Rudebeck P.H.; Holmes A. — The neural basis of reversal learning: an updated perspective | Neuroscience 345:12–26 | [DOI](https://doi.org/10.1016/j.neuroscience.2016.03.021) | Cross-species review | Discusses construct validity and circuits of reversal paradigms; not consensus proven by a single study. |
| (Wilson & Collins, 2019, eLife) | Wilson R.C.; Collins A.G.E. — Ten simple rules for the computational modeling of behavioral data | eLife 8:e49547 | [DOI](https://doi.org/10.7554/eLife.49547) | Modeling methods paper | Model recovery, simulation, and estimation norms; not a direct experiment on reversal-task validity. |
| (Waltmann et al., 2022, Behav Res Methods) | Waltmann M.; Schlagenhauf F.; Deserno L. — Sufficient reliability of the behavioral and computational readouts of a probabilistic reversal learning task | Behav Res Methods 54:2993–3014 | [DOI](https://doi.org/10.3758/s13428-021-01739-7) | Original test–retest and hierarchical estimation | N=40; joint-session estimation can raise apparent reliability, independent prediction requires separate testing. |
| (Apergis-Schoute et al., 2024, Biol Psychiatry Glob Open Sci) | Apergis-Schoute A.M.; van der Flier F.E.; Ip S.H.Y. et al. — Perseveration and shifting in obsessive-compulsive disorder as a function of uncertainty, punishment, and serotonergic medication | Biol Psychiatry Glob Open Sci 4:326–335 | [DOI](https://doi.org/10.1016/j.bpsgos.2023.06.004) | Original clinical comparison | OCD performance affected by certainty, punishment, and medication state; cannot be used for diagnosis. |
| (Schaaf et al., 2024, Behav Res Methods) | Schaaf J.V.; Weidinger L.; Molleman L.; van den Bos W. — Test–retest reliability of reinforcement learning parameters | Behav Res Methods 56:4582–4599 | [DOI](https://doi.org/10.3758/s13428-023-02203-4) | Original behavioral/model test–retest | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] of reversal-task parameters spans a wide range with some low values; issue year 2024. |
| (Kalender et al., 2025, Psychol Assess) | Kalender G.; Olsen S.T.; Patzelt E.H.; Barch D.M.; Carter C.S.; Gold J.M.; Ragland J.D.; Silverstein S.M.; MacDonald A.W.; Widge A.S. — Test–retest reliability of computational parameters versus manifest behavior for decisional flexibility in psychosis | Psychol Assess 37:273–287 | [DOI](https://doi.org/10.1037/pas0001383) | Clinical test–retest | N=179; computational measures are not generally superior to direct behavioral measures. |
| (Williams et al., 2025, Behav Res Methods) | Williams B.; FitzGibbon L.; Brady D.; Christakou A. — Sample size matters when estimating test–retest reliability of behaviour | Behav Res Methods 57:Article 123 | [DOI](https://doi.org/10.3758/s13428-025-02599-1) | Test–retest + simulation | N=150; ICC and variance-component estimates require reporting precision and sample dependence. |
