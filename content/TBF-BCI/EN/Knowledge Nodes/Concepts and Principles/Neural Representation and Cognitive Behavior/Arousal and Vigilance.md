---
publish: true
type: concept
title: Arousal and Vigilance
description: Overall activation along the sleep–wake axis and the capacity to maintain response readiness to potential stimuli and sustained monitoring, covering terminology conventions, neuromodulation, sleep homeostasis and circadian rhythms, vigilance decrement, and passive BCI.
aliases:
- Arousal and vigilance
- Arousal
- Vigilance
- Alertness
- Arousal level
- Alertness
review_status: needs_review
agent: GPT-6.2
---

# Arousal and Vigilance

> **One-sentence definition:** In the broad neuroscience context, arousal describes the organism's activation and response-readiness along the sleep–wake axis; vigilance often refers to the sustained maintenance of sensitivity to potential stimuli or the capacity for effective monitoring, while alertness, arousal, and vigilance have differing definitions across research fields (Oken et al., 2006, Clin. Neurophysiol.; van Schie et al., 2021, Sleep Med.).

## Quick Understanding

A person can be awake yet find it hard to maintain stable task performance over a long time. For example, when watching a monitoring screen on which targets appear only rarely for an extended period, responses may slow and omissions increase. Here the sleep–wake state, the degree of task engagement, and the capacity for sustained attention are distinct dimensions.

In BCI, a user's failure to produce the expected neural signature may stem from a change in attentional direction, fatigue, drowsiness, degraded signal quality, or a decoder mismatch. Vigilance monitoring aims to provide additional state information for human–machine interaction, not to determine directly from a single frequency band whether the user is awake, understands the task, or is conscious. Different physiological and behavioral observations should be cross-validated against one another (Oken et al., 2006, Clin. Neurophysiol.).

## Conceptual Definition and Boundaries

The Chinese term "警觉" may correspond to alertness, alerting, or vigilance; "觉醒" may also mean the arousal level or a brief arousal event in sleep medicine. To avoid conflating them, this node adopts the following operational distinctions while retaining differences among sources.

| Term | Main meaning in this node | Interpretive boundary |
| --- | --- | --- |
| Wakefulness | The overall behavioral/physiological state distinguished from sleep | Wakefulness does not guarantee good attention or cognitive performance. |
| [[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal\|Arousal]] (arousal level) | The state dimension of overall activation and response readiness | May also specifically refer to a transient rise event elicited by a stimulus. |
| Alertness (immediate alertness) | Readiness to respond quickly and effectively to stimuli at the present moment | Baseline and short-term changes can be discussed; long-term maintenance is not necessarily included. |
| Alerting | Changes in readiness induced by warning signals and the like | One of the functions within the attention-network framework. |
| Vigilance (sustained vigilance) | The capacity to maintain perception of potential events or monitoring over time | Some literature uses it approximately interchangeably with sustained attention or tonic alertness. |
| Sustained attention | Maintaining task-directed attention in a sustained task | Has an explicit task direction and temporal demand. |
| Drowsiness | A state tending toward sleep or subjective/objective sleepiness | Not equivalent to all fatigue or attentional lapses. |
| Fatigue | Functional or subjective changes related to load, sleep, or physical state | Not necessarily accompanied by drowsiness, nor definable by a single EEG ratio. |

(Oken et al., 2006, Clin. Neurophysiol.) points out that common meanings of vigilance include sustained attention and sustained alertness. (van Schie et al., 2021, Sleep Med.) proposes a finer distinction applicable in sleep medicine: alertness is a state related to current stimulus sensitivity, arousal is a stimulus-evoked rise in that state, and vigilance emphasizes the capacity to maintain alertness above a threshold. This is a terminological proposal, not a uniform standard that all studies must adopt.

This article organizes content in terms of the broad state and the sustained capacity; clinical sleep staging, microarousal scoring, and diagnosis of disorders of consciousness have their own norms and cannot be directly equated with the functional terminology of this node.

## Core Principles and Key Properties

### Distinct Levels of State, Capacity, and Task Performance

Vigilance level generally cannot be observed directly in isolation. The object of study can be divided into four layers:

| Level | Examples | Question to be addressed |
| --- | --- | --- |
| Latent physiological state | Sleep pressure, activity of wake-promoting systems | Whether appropriate physiological mechanisms or measurement evidence exist. |
| Cognitive readiness and task capacity | Sustained vigilance, current response readiness | Whether valid, reproducible operational definitions exist. |
| Actual observables | EEG, eye movements, pupil, reaction time | Whether they are affected by other variables. |
| Human–machine task performance | Omitted commands, erroneous operations, control speed | Whether device, algorithm, or environmental confounds exist. |

A change at one level does not guarantee that other levels change in the same direction or on the same time scale. For the dissociation between subjective sleepiness and actual performance in sleep-restriction studies, see (Van Dongen et al., 2003, Sleep).

### Neural Systems of Sleep–Wake Regulation

[[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal|Arousal]] state is regulated by multiple interconnected neural and neurotransmitter systems and cannot be attributed to a single "arousal center". (Oken et al., 2006, Clin. Neurophysiol.) discusses the physiological basis of vigilance from a multisystem perspective. (Saper et al., 2010, Neuron) discusses wake-promoting and sleep-promoting circuits, state transitions, and drivers such as homeostasis and circadian rhythms.

| System or mechanism | Role in this concept | Interpretive boundary |
| --- | --- | --- |
| Ascending arousal-regulating pathways | Involved in maintaining wakefulness and cortical response readiness | Composed of multiple neural systems, not a single axonal bundle. |
| Locus coeruleus–norepinephrine (LC-NE) | Involved in arousal, task-related responses, and behavioral adjustments | Not merely a simple degree of overall activation. |
| Hypothalamic orexin/hypocretin-related system | Involved in maintaining a stable awake state | Its activity cannot be measured from a single scalp EEG index. |
| Preoptic sleep-promoting neurons | Involved in sleep promotion and state transitions | The sleep circuit is not a single static switch. |
| Widespread cortical and subcortical activity | Changes with behavioral state, sensory task, and modulatory input | Local state and global behavioral state need not agree completely. |

(Saper et al., 2001, Trends Neurosci.) proposes a state-switching framework in which sleep-promoting and wake-promoting populations mutually inhibit each other, and discusses the importance of orexin-related neurons for stable wakefulness. The model explains some regularities of state transitions and does not imply that cognitive vigilance as a whole can be reduced to a binary sleep switch.

### Homeostatic Pressure and Circadian Rhythm: The Two-Process Framework

The two-process model of sleep regulation describes regulation as the interaction between a sleep homeostatic process S and a process C influenced by the circadian pacemaker (Borbély et al., 2016, J. Sleep Res.).

- Process S reflects the homeostatic drive related to sleep–wake history, typically accumulating during sustained wakefulness and dissipating during sleep.
- Process C reflects the temporal structure organized by endogenous circadian rhythms, which does not exactly coincide with the external local clock time.
- Together they affect the timing and intensity of sleep, and they also provide a background for studying vigilance changes over time, but they are not directly equivalent to any particular reaction-time model.

For example, in the typical exponential form of the homeostatic model, the approach of the dimensionless state $S$ can be illustrated as follows:

$$
S_{\rm wake}(t)=S_U-(S_U-S_0)e^{-t/\tau_w},
$$

$$
S_{\rm sleep}(t)=S_L+(S_0-S_L)e^{-t/\tau_s}.
$$

$S_U,S_L$ are the upper and lower asymptotes, $\tau_w,\tau_s$ are the corresponding time constants with the same units as $t$, and $S_0$ is the value at the start of the episode. This is an idealized mathematical expression related to the two-process framework; it does not mean that these parameters have been estimated from an individual's EEG, nor is it a clinical threshold. Circadian rhythm is not fixed to any particular external schedule; sleep history, time-zone changes, and individual differences all affect the actual state.

### LC-NE Activity and Task Engagement

Building on primate neurophysiological and computational research, (Aston-Jones & Cohen, 2005, Annu. Rev. Neurosci.) proposes adaptive gain theory, distinguishing phasic and tonic LC activity modes. The former is related to short-latency responses after task-related decisions and to maintaining current behavior, while the latter, in this framework, is linked to changes in task utility, disengagement from the current task, and exploration of other behaviors.

This is an evidence-supported functional theory; one should not directly define tonic as low arousal or phasic as high arousal. Higher activation also does not necessarily mean better performance; the relationship between state and task demands may be non-monotonic. One cannot assert the activity mode of the LC from a person's pupil size or frontal power alone.

(Joshi et al., 2016, Neuron) directly compared monkey neuronal activity with pupil changes and found that the relationship is not unique to the LC. The pupil is therefore a proxy related to multiple physiological processes, not a specific measure of norepinephrine.

### Vigilance Decrement: Time, Cognitive Resources, and Decision Criteria

Vigilance decrement refers to the phenomenon in which task detection performance deteriorates over time during sustained monitoring. Its cause need not be a reduction in arousal level. Task load, event rate, stimulus discriminability, memory demands, motivation, and response decision criteria can all influence the observed results.

(Warm et al., 2008, Hum. Factors) synthesizes task, subjective-load, and physiological studies and points out that prolonged monitoring can involve substantial cognitive load and stress. This constrains the view that explains vigilance decrement simply as the task being too easy and lacking stimulation.

Standard definitions from signal detection theory can be used to distinguish sensitivity from response criterion. In the equal-variance Gaussian signal detection model, let $H$ be the hit rate, $F$ the false-alarm rate, and $\Phi^{-1}$ the inverse cumulative distribution function of the standard normal distribution:

$$
d'=\Phi^{-1}(H)-\Phi^{-1}(F),\qquad
c=-\frac12[\Phi^{-1}(H)+\Phi^{-1}(F)].
$$

$d'$ and $c$ are both dimensionless model quantities; under this convention $c>0$ indicates a more conservative reporting criterion. Hit and false-alarm probabilities must be computed separately on the basis of true target and non-target trials. If an empirical probability is exactly 0 or 1, the inverse function diverges, and the boundary correction used should be stated. The formulas are standard model definitions, not the only indices for all monitoring tasks (Stanislaw & Todorov, 1999, Behav. Res. Methods Instrum. Comput.).

A numerical example: a decrease in hit rate may be accompanied by a decrease in false-alarm rate; in that case a more conservative response criterion is one plausible explanation, and a decrease in sensory sensitivity cannot be concluded from hit rate alone. (Parasuraman, 1979, Science), studying different memory loads and event rates, indeed found that the sensitivity and response-criterion explanations of vigilance decrement are task-dependent.

### Behavioral Measures: PVT and Sustained-Attention Performance

The psychomotor vigilance test (PVT) evaluates behavioral vigilance through timely responses to stimuli. A variety of statistics can be used:

| Index | Meaning | Limitation |
| --- | --- | --- |
| Reaction time RT | Time from stimulus to the designated response, commonly in ms | Affected by sensory and motor capacity and by device latency. |
| Response speed $1/RT$ | Reciprocal of reaction time; in s⁻¹ if RT is in seconds | The mean of reciprocals is not the reciprocal of mean RT. |
| Lapse | Counted according to a predefined reaction-time cutoff or non-response rule | The cutoff and task version must be specified; it is not a uniform standard for arbitrary tasks. |
| Errors or premature responses | Responding at the wrong time or under the wrong stimulus condition | Related to vigilance, control strategy, and task understanding alike. |
| Time course | Changes in speed and lapses across time segments | The overall mean cannot substitute for short-term fluctuations. |

(Basner & Dinges, 2011, Sleep) compared the sensitivity of different PVT statistics and test durations to sleep deprivation. Their results support the importance of response-speed and lapse-related statistics, and also show that using different time windows or indices changes the nature of the measurement. The PVT is not a tool for directly measuring neurotransmitters or diagnosing consciousness.

### Physiological Indices and Their Non-Specificity

| Observation | State information it may support | Main confounders |
| --- | --- | --- |
| EEG spectrum | Candidate features of arousal, drowsiness, and local state changes | Eye opening/closing, brain region, reference, movement and EMG, task load. |
| Event-related potentials | Temporal structure of task-stimulus processing and response | Stimulus conditions, target probability, attentional direction, and data volume. |
| EOG and video eye tracking | Eye closure, blinks, eye movements | Gaze behavior, lighting, sensors, and eye condition. |
| Pupil | Stimulus-related and slowly varying physiological readiness information | Light reflex, cognitive load, and regulation by multiple brain regions. |
| Autonomic-related measures | Clues related to state changes such as heart rate and electrodermal activity | Emotion, movement, respiration, and environmental influences. |
| Subjective scales | Level of experienced drowsiness or fatigue | Subjective experience and objective capacity need not change in synchrony. |

Sources: (Oken et al., 2006, Clin. Neurophysiol.; Joshi et al., 2016, Neuron; Zheng & Lu, 2017, J. Neural Eng.).

In EEG, power in a specified frequency band is often computed:

$$
P_B=\int_{f_1}^{f_2}S_{xx}^{(1)}(f)\,df.
$$

$S_{xx}^{(1)}$ is the one-sided PSD with units such as µV²/Hz; $P_B$ has units of µV². Band ratios such as $P_\theta/P_\alpha$ are dimensionless when the denominator is nonzero, but their definition depends on frequency band, channel, state, and preprocessing, and they are not a standardized arousal scale. (Zheng & Lu, 2017, J. Neural Eng.) reported increases in theta and alpha activity and a decrease in gamma activity in their specific drowsiness-estimation study; this observation does not support using a uniform direction or fixed threshold across arbitrary tasks and eye-opening/closing conditions.

PERCLOS is a proxy measure based on the proportion of time within a specified window that the eyelids reach a prescribed degree of closure. Conceptually it can be expressed as:

$$
q=\frac{T_{\rm closed}}{T_{\rm valid}}.
$$

$T_{\rm closed}$ is the valid observation duration meeting the closure criterion, and $T_{\rm valid}>0$ is the total valid observation duration; when reported as a percentage it is multiplied by 100. The specific closure criterion, handling of brief blinks, and missing-data policy vary by implementation, and no universal diagnostic threshold should be inferred from this formula. Zheng & Lu used PERCLOS obtained from an eye-tracking device as the vigilance label; because it involves ocular behavior, the corresponding model cannot be regarded as directly observing an independent latent brain state.

### Latent-State Estimation and Time Scales

For slowly varying state estimation, a general form can be used for illustration:

$$
z_{k+1}=f(z_k,c_k)+w_k,\qquad
o_k=g(z_k,c_k)+v_k.
$$

$z_k$ is the defined latent vigilance state, $c_k$ denotes task and environmental conditions, $o_k$ includes measurable EEG, behavioral, and other information, and $w_k,v_k$ are process and measurement uncertainties. This is an engineering illustration, not a validated unified arousal dynamics model. The scale, meaning, and identifiability of the latent state depend on training labels and observational constraints.

Multiple time scales are especially important: sleep pressure can accumulate over hours, state during a task can change over minutes, and short-term attentional fluctuations and lapses can occur on a seconds scale. Different time windows correspond to different state targets. Overly long smoothing may mask abrupt state changes, while overly short windows may be affected by artifacts and estimation variance; offline estimation that uses future observations cannot directly represent real-time monitoring capability.

## Relationship to Brain-Computer Interfaces

| BCI scenario | Role of arousal and vigilance | Evidence boundary |
| --- | --- | --- |
| Passive BCI | Estimate user state and provide contextual information for the interface | Requires reliable labels; model scores must not be treated as the true degree of consciousness. |
| Active communication BCI | Conditions affecting the user's ability to maintain the goal, process stimuli, and output intention | Errors or omissions may have multiple causes. |
| Long-duration robotic control | State changes may affect feedback processing and command stability | Safety must be guaranteed by independent risk controls. |
| Rehabilitation BCI | Task engagement, fatigue, and drowsiness affect the interpretability of experiments | Vigilance indices are not directly regarded as rehabilitation efficacy. |
| Adaptive interface | Study interaction pacing, prompts, and control switching on the basis of state estimates | Actual benefits need independent evaluation in the closed loop. |

(Zander & Kothe, 2011, J. Neural Eng.) proposes the idea of passive BCI, using real-time neural state decoding for human–machine interaction in general. Vigilance estimation can fall within this kind of use; however, label validity, false-alarm rate, state-switch latency, and effects on the user's actual task all require separate verification.

For monitoring scenarios, one should distinguish the two tasks of "predicting that the user is about to miss an event" and "recognizing that the user's eyes are closed". If training labels come from ocular behavior, evaluation results first demonstrate the ability to estimate that proxy variable, not a direct prediction of accident probability or safety state.

## Key Studies and Evidence

### Sleep Restriction, Subjective Sleepiness, and Dissociation from Performance

(Van Dongen et al., 2003, Sleep) studied 48 healthy adults aged 21–38 under standardized laboratory conditions, including randomized restriction conditions of 4, 6, or 8 hours of time in bed per night for 14 consecutive nights, and a condition of 3 nights of total sleep deprivation. The abstract reports cumulative cognitive performance impairment in the 4-hour and 6-hour conditions, whereas subjective sleepiness showed only smaller further changes after an initial change and did not significantly distinguish the 4-hour from the 6-hour condition.

This indicates that the time courses of subjective feelings and objective performance may differ. Time in bed is not actual total sleep time, and the experimental values cannot be treated as individual safe sleep thresholds for every person. PubMed notes a 2004 erratum for this article; the erratum text was not obtained this time, so precise cumulative wakefulness thresholds in the model or unverified details are not cited.

### Human Comparison of PVT Index Sensitivity

(Basner & Dinges, 2011, Sleep) studied 74 healthy participants: 31 in a 33-hour sustained-wakefulness experiment and 43 in an experiment of 5 consecutive nights with 4 hours in bed per night; each completed a 10-minute PVT every 2 hours. The abstract reports effect sizes of lapse and response-speed-related indices of 1.59–1.94 in the total sleep deprivation experiment and 0.88–1.21 in the partial deprivation experiment, while mean and median reaction-time indices performed less well.

Here the effect sizes are the range of results reported by the authors in specific paired comparisons, not fixed physiological values of vigilance decrement. Regarding the validity of shorter tests, the paper also retains the caveat that independent comparative validation is needed. Verification here was at abstract level.

### Task Dependence of Vigilance Decrement

(Parasuraman, 1979, Science) studied sustained-monitoring performance by varying memory load and event rate, and found that only a particular combination of high load and fast events showed decrement reflecting reduced perceptual sensitivity, whereas under other conditions it was better explained by a change in response criterion (abstract verified).

The review by (Warm et al., 2008, Hum. Factors) further synthesizes subjective and physiological load-related evidence and argues against regarding sustained monitoring as a uniformly effortless task. These two lines of research mean that vigilance state, task load, and response strategy need to be considered separately in passive BCI.

### The Pupil as a Non-Specific State Observation

The monkey study by (Joshi et al., 2016, Neuron) reports that LC activity can precede some spontaneous or event-related pupil changes, but the superior colliculus, inferior colliculus, and cingulate cortex also show pupil-related activity. The study supports using the pupil to study neural state while controlling factors such as illumination, yet it limits interpretation of the pupil as a specific readout of the LC (abstract verified).

### Combined EEG and Eye-Movement Vigilance Estimation

(Zheng & Lu, 2017, J. Neural Eng.) used an eye-tracking device to obtain PERCLOS proxy labels, combined EEG with forehead EOG features, and employed a statistical model accounting for temporal dependence to estimate continuously varying states. The abstract reports that the combined modality and temporal-dependence modeling were beneficial relative to comparison conditions such as single modality, and that a frontal configuration with four shared electrodes achieved performance comparable to other measurement locations.

The study also suggests that ocular signals can provide information different from and complementary to EEG; because the target labels themselves are related to eyelid behavior, the EOG's prediction of the labels should not be attributed entirely to decoding an independent brain state. This time the full abstract was verified; the complete results tables for per-participant sample sizes, data splits, and errors were not obtained, so specific correlation coefficients or classification accuracies are not filled in, nor are the experimental results treated as validation for road safety or clinical diagnosis.

## Applicability Limits and Uncertainties

- [[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal|Arousal]], vigilance, alerting, sustained attention, and fatigue differ in their usage across the literature; the actual observations and targets must be specified first.
- A single physiological signal cannot uniquely identify vigilance, subjective sleepiness, consciousness, or task capacity without considering other conditions.
- Eye movements, EMG, illumination, posture, medication, and sensory and motor capacity can all influence the indices; the actual task and acquisition conditions should be retained.
- Physiological state, behavioral performance, and subjective experience can dissociate. Absence of a behavioral response alone cannot prove absence of arousal or unconsciousness.
- The statistical relationship of vigilance decrement does not prove a unique physiological mechanism; different tasks may be driven by changes in sensitivity or in response criterion.
- Continuous models must guard against temporal-window overlap and leakage of future information; accurate proxy labels do not equal true validity for the target state.
- False alarms, misses, and uncertainty in safety-critical scenarios need independent control; vigilance estimation does not replace professional diagnosis or safety mechanisms.

## Related Nodes

Attention and selective attention: objects of attention and executive control; prediction error and error monitoring: task failure and neural evaluation; time-domain and frequency-domain representation: EEG and ERP measurement; covariate shift and concept drift: transfer of state models. Formal independent node paths for sleep staging, PVT, passive BCI, and consciousness assessment remain to be verified.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Oken et al., 2006, Clin. Neurophysiol. | Oken BS, Salinsky MC, Elsas SM. Vigilance, alertness, or sustained attention: physiological basis and measurement | 117(9):1885–1901 | https://doi.org/10.1016/j.clinph.2006.01.017 | Review; abstract and PMC search snippets verified | Terminological differences, multisystem mechanisms, and EEG, eye-movement, autonomic, and behavioral measures. |
| van Schie et al., 2021, Sleep Med. | van Schie MKM, Lammers GJ, Fronczek R, Middelkoop HAM, van Dijk JG. Vigilance: discussion of related concepts and proposal for a definition | 83:175–181 | https://doi.org/10.1016/j.sleep.2021.04.038 | Conceptual review; abstract verified | A terminological definition proposal in the sleep-medicine context, not a unified field standard. |
| Saper et al., 2010, Neuron | Saper CB, Fuller PM, Pedersen NP, Lu J, Scammell TE. Sleep state switching | 68(6):1023–1042 | https://doi.org/10.1016/j.neuron.2010.11.032 | Review; abstract verified | Sleep–wake transitions and regulation by multiple drivers. |
| Saper et al., 2001, Trends Neurosci. | Saper CB, Chou TC, Scammell TE. The sleep switch: hypothalamic control of sleep and wakefulness | 24(12):726–731 | https://doi.org/10.1016/S0166-2236(00)02002-6 | Review; abstract verified | Hypothalamic sleep-promoting and orexin-related wake-promoting mechanisms; transition model. |
| Borbély et al., 2016, J. Sleep Res. | Borbély AA, Daan S, Wirz-Justice A, Deboer T. The two-process model of sleep regulation: a reappraisal | 25(2):131–143 | https://doi.org/10.1111/jsr.12371 | Review; abstract verified | Homeostatic and circadian dual processes and the boundaries of subsequent interpretation. |
| Aston-Jones & Cohen, 2005, Annu. Rev. Neurosci. | Aston-Jones G, Cohen JD. An integrative theory of locus coeruleus-norepinephrine function: adaptive gain and optimal performance | 28:403–450 | https://doi.org/10.1146/annurev.neuro.28.061604.135709 | Theoretical and research review; abstract verified | Theoretical account of LC-NE activity modes, task engagement, and exploration. |
| Joshi et al., 2016, Neuron | Joshi S, Li Y, Kalwani RM, Gold JI. Relationships between Pupil Diameter and Neuronal Activity in the Locus Coeruleus, Colliculi, and Cingulate Cortex | 89(1):221–234 | https://doi.org/10.1016/j.neuron.2015.11.028 | Original animal study; abstract verified | Association of pupil changes with neural activity in multiple brain regions; not LC-specific. |
| Van Dongen et al., 2003, Sleep | Van Dongen HPA, Maislin G, Mullington JM, Dinges DF. The cumulative cost of additional wakefulness: dose-response effects on neurobehavioral functions and sleep physiology from chronic sleep restriction and total sleep deprivation | 26(2):117–126; PubMed notes a 2004 erratum | https://doi.org/10.1093/sleep/26.2.117 | Human randomized controlled experiment; abstract verified | 48 participants, sleep restriction, and dissociation of subjective and objective changes; erratum text not obtained, model thresholds not used. |
| Basner & Dinges, 2011, Sleep | Basner M, Dinges DF. Maximizing sensitivity of the psychomotor vigilance test (PVT) to sleep loss | 34(5):581–591 | https://doi.org/10.1093/sleep/34.5.581 | Human repeated-measures study; abstract verified | 74 participants, 10-minute PVT, effect sizes of multiple indices, and limitations of short tests. |
| Parasuraman, 1979, Science | Parasuraman R. Memory load and event rate control sensitivity decrements in sustained attention | 205(4409):924–927 | https://doi.org/10.1126/science.472714 | Original human study; abstract verified | Distinguishes perceptual sensitivity decrement from response-criterion change. |
| Warm et al., 2008, Hum. Factors | Warm JS, Parasuraman R, Matthews G. Vigilance requires hard mental work and is stressful | 50(3):433–441 | https://doi.org/10.1518/001872008X312152 | Review; abstract verified | Evidence on cognitive resources, load, and stress in vigilance tasks; does not attribute decrement solely to low arousal. |
| Zheng & Lu, 2017, J. Neural Eng. | Zheng WL, Lu BL. A multimodal approach to estimating vigilance using EEG and forehead EOG | 14(2):026017 | https://doi.org/10.1088/1741-2560/aa5a98 | Human estimation-method study; full abstract verified | PERCLOS proxy labels, EEG/EOG fusion, four-shared-electrode configuration; not an accident-prevention trial. |
| Zander & Kothe, 2011, J. Neural Eng. | Zander TO, Kothe C. Towards passive brain-computer interfaces: applying brain-computer interface technology to human-machine systems in general | 8(2):025005 | https://doi.org/10.1088/1741-2560/8/2/025005 | Review; abstract verified | Research positioning of real-time cognitive state estimation and passive BCI. |
| Stanislaw & Todorov, 1999, Behav. Res. Methods Instrum. Comput. | Stanislaw H, Todorov N. Calculation of signal detection theory measures | 31(1):137–149 | https://doi.org/10.3758/BF03207704 | Methodological paper; abstract and formula search snippets verified | d′ and decision criterion in the equal-variance model; handling of extreme probabilities. |
