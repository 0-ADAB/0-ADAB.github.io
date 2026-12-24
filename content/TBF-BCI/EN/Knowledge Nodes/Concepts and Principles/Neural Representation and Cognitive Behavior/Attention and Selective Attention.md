---
publish: true
type: concept
title: Attention and Selective Attention
description: The cognitive system's functions of prioritizing, maintaining, and controlling information and action, covering alerting, orienting, executive attention, sensory gain, behavioral and neural measures, and BCI attention decoding.
aliases:
- Attention
- Selective attention
- Attentional selection
- Selective attention
- Attentional selection
review_status: needs_review
agent: GPT-6.2
---

# Attention and Selective Attention

> **One-sentence definition:** Attention is a set of cognitive functions that enable information processing and action control to be preferentially allocated according to task demands; selective attention emphasizes selecting task-relevant information among competing inputs, objects, or responses and modulating its processing (Petersen & Posner, 2012, Annu. Rev. Neurosci.; Corbetta & Shulman, 2002, Nat. Rev. Neurosci.).

## Quick Understanding

In an environment where several people speak at once, a person can follow one person's speech as far as possible; in a BCI where multiple flashing targets appear simultaneously, the user can also concentrate processing priority on the target they want to select. Both examples involve selective attention rather than simply raising the person's overall level of arousal.

Attention is not a fixed single brain region, EEG frequency band, or value that can be measured unconditionally from 0 to 100. It can manifest as altered sensory processing, maintenance of task goals, shifting of attentional direction, and control under conflict. An awake person's attentional direction may not match the task, and a person who selected the correct target may also find it hard to sustain the selection for long due to fatigue. Understanding these different dimensions helps explain BCI signal changes and decoding failures (Petersen & Posner, 2012, Annu. Rev. Neurosci.).

## Conceptual Definition and Boundaries

| Object | Main question | Boundary |
| --- | --- | --- |
| Attention | How information priority, task preparation, and control are organized | A superordinate set of functions, not a single unified quantity. |
| Selective attention | Which of several competing information sources is processed preferentially | Can select space, feature, object, time, or sensory modality. |
| Sustained attention | Whether task-relevant processing can be maintained over a longer period | A temporal dimension; does not necessarily require multiple simultaneously competing targets. |
| Divided/distributed attention | How multiple tasks or information sources share processing capacity | Not equivalent to all information being fully processed in parallel. |
| Orienting | How the position or object with processing priority changes | Can include covert orienting without eye movements. |
| Alerting | Whether one is ready to respond to an upcoming stimulus | May contain no information about stimulus location. |
| Executive attention | How goals are maintained, conflict is handled, and responses are regulated | Overlaps with executive function; not a synonym for all attention. |
| [[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal\|Arousal]] | Overall sleep–wake and response-readiness state | Does not directly indicate which target is attended. |

Basis: (Petersen & Posner, 2012, Annu. Rev. Neurosci.; Corbetta & Shulman, 2002, Nat. Rev. Neurosci.). This node centers on attentional functions and selection mechanisms; arousal and tonic alertness are maintained in independent nodes of the same batch. The implementation of specific attention training, clinical scales, P300, SSVEP, and auditory attention decoding belongs to method or signal nodes.

### Multiple intersecting dimensions of classification

- By selection object: spatial selection, feature selection, object selection, sensory modality selection.
- By control source: selection guided by current goals, rules, and expectations, versus reorienting triggered by environmental changes, salience, or behaviorally relevant stimuli.
- By overt behavior: overt attention may be accompanied by eye, head, or body turning; covert attention emphasizes that no obvious turning is required.
- By time: preparation induced by brief cues, attentional shifting, sustained maintenance, and attentional fluctuations.

These classifications are functional analyses, not four mutually independent physiological systems. Goal-directed and stimulus-driven influences can also jointly affect the same selection; for example, whether a sudden alarm captures attention depends on its physical salience and task relevance.

## Core Principles and Key Properties

### Functional decomposition of attention networks

The attention framework of Petersen and Posner distinguishes three classes of function: alerting, orienting, and executive control. Later anatomical and functional research expanded the framework further and does not require each function to correspond strictly to a single network (Petersen & Posner, 2012, Annu. Rev. Neurosci.).

| Function | Typical information-processing question | Representative neural systems involved |
| --- | --- | --- |
| Alerting | When to prepare to process a stimulus | Noradrenaline-related modulation and frontoparietal regions. |
| Orienting | Which spatial location or sensory object to process | Frontal–parietal selection and orienting networks. |
| Executive control | How to handle competing rules and responses | Medial frontal cortex, anterior cingulate, and other cognitive control networks. |

The classic framework of Corbetta & Shulman (2002, Nat. Rev. Neurosci.) further distinguishes a goal-directed frontoparietal system from a partially separate network involved in reorienting. This is a functional framework based on specific research findings; one cannot interpret the dorsal network as receiving only internal goals and the ventral network as receiving only physical salience, nor directly determine network activity from a single scalp EEG electrode location.

### Competition, gain, and selective processing

When multiple inputs compete for limited processing resources, task goals, expectations, and stimulus features can alter each input's relative weight in subsequent representations. Visual cortex research found that memory tasks can be accompanied by different forms of neural enhancement, suppression, and sustained activity (Desimone, 1996, PNAS); Mangun (1995, Psychophysiology) organized how spatial attention modulates earlier visual processing.

A response model used for illustration rather than as a physiological law can be written as:

$$
r_i(a)=b_i+g_i(a)q_i+\eta_i.
$$

$r_i$ is the neural or sensor response, $b_i$ is the baseline, $q_i$ is the stimulus-related response magnitude, $a$ denotes the attention condition, $g_i(a)$ is a dimensionless gain, and $\eta_i$ is other fluctuation. If $r_i$ is a firing rate, then $b_i,q_i,\eta_i$ have units of Hz; if it is an ERP amplitude, then the corresponding voltage units apply.

This schematic model helps distinguish baseline, gain, and noise changes, but actual attention effects may also involve tuning, competitive suppression, temporal structure, and changes in neural correlation. One cannot conclude from an increased response in one channel that attention caused pure multiplicative gain, nor infer from the absence of response enhancement that there is no attention.

### Stages of sensory selection and behavioral outcomes

Selective attention can affect the processing of sensory input, the encoding of information, and task decisions. Different paradigms manipulate stimuli, target probability, response requirements, and timing differently, so attention-related effects may appear at different time stages.

The visual study of Clark & Hillyard (1996, J. Cogn. Neurosci.) used central fixation and left/right visual field selection and found enhanced P1 and N1 responses in attended conditions, but no corresponding effects on C1 and P2 (see Key Studies). This indicates that earlier selective modulation of visual processing exists in that specific experiment, but does not mean that all attention effects necessarily appear in the same cortex or at the same latency.

Attention is not interchangeable with consciousness, memory, or decision-making: the effects of attention can be studied through conditional differences in behavior and brain activity, but whether participants recognize the content, form a reportable memory, and make the correct selection are other outcomes that still need independent measurement.

### Operationalization through behavioral contrasts

The Attention Network Test (ANT) uses reaction-time differences between cue and interference conditions to assess several attentional functions (Fan et al., 2002, J. Cogn. Neurosci.). Its common conceptual contrast forms are:

$$
A_{\rm alert}=RT_{\rm no\ cue}-RT_{\rm double\ cue},
$$

$$
A_{\rm orient}=RT_{\rm center\ cue}-RT_{\rm spatial\ cue},
$$

$$
C_{\rm conflict}=RT_{\rm incongruent}-RT_{\rm congruent}.
$$

$RT$ is a within-condition reaction-time statistic (such as the mean), usually in ms. The first two terms describe, respectively, the alerting advantage without spatial information and the spatial cueing advantage; the third term represents the extra time cost of conflict conditions. The meaning of a positive value depends on the specific contrast and cannot be uniformly interpreted as "larger means better attention". Complete task design, condition aggregation, and outlier reaction-time handling should refer to the corresponding ANT version; the formulas represent only the classic contrasts.

If the means of both conditions contain measurement error, the variance of the difference estimate satisfies:

$$
\operatorname{Var}(U-V)=\operatorname{Var}(U)+\operatorname{Var}(V)-2\operatorname{Cov}(U,V).
$$

Therefore a clear group-average difference does not mean individual differences are reliable enough. The meta-analysis of Macleod et al. (2010, Neuropsychology) reported reliability differences and interactions among network scores, suggesting that a single ANT value cannot be used as a precise measure of independent attentional ability.

Attention tasks also need to assess reaction time, accuracy, omissions, and error responses together. Faster responses may come with higher error rates; slow responses may also arise from limited motor execution rather than insufficient attention. For BCI users with limb paralysis, whether an overt motor response is required is especially relevant to measurement validity.

### Neural representations: event-related responses and steady-state frequency tagging

| Observed representation | How it relates to selective attention | What cannot be directly inferred |
| --- | --- | --- |
| Visual ERP | Compares evoked responses under attention conditions to identical or matching stimuli | That a change in a single component means all attentional functions improved. |
| P300 | Can be used for communication interfaces during task-relevant events and target recognition | That any positive potential is a P300 or reflects current true intention. |
| SSVEP | Compares responses at the designated frequency and its harmonics under sustained periodic stimulation | That spectral peaks are caused only by attention, or necessarily do not depend on eye movements. |
| Continuous speech tracking | Compares the temporal relationship between neural responses and different speech streams | That stronger tracking necessarily means full semantic comprehension. |
| fMRI | Compares blood-oxygen-level-dependent activity under different attention tasks | That a seconds-scale hemodynamic response equals millisecond-scale neural selection timing. |

Basis: (Clark & Hillyard, 1996, J. Cogn. Neurosci.; Hillyard et al., 1997, Hum. Brain Mapp.; O'Sullivan et al., 2015, Cereb. Cortex; Farwell & Donchin, 1988, Electroencephalogr. Clin. Neurophysiol.).

For example, in a frequency-tagged visual selection experiment, measuring the amplitudes $A_1,A_2$ at the two stimulus frequencies separately allows construction of a dimensionless normalized index describing the condition difference:

$$
M=\frac{A_{\rm attended}-A_{\rm unattended}}
{A_{\rm attended}+A_{\rm unattended}}.
$$

When both are non-negative amplitudes and the denominator is positive, $M$ lies between −1 and 1. It is only a mathematically well-defined difference index, not a specific statistic from the Hillyard et al. paper or a universal attention index. If PSD, power, or different stimulus frequencies are compared, one should ensure that scaling, signal strength, and condition balance are interpretable. When the attentional target is highly correlated with visual fixation, eye movements and retinal stimulus differences need to be independently ruled out.

### Selective attention and statistical decoding

Let $Y$ be the prescribed attentional target and $X$ a segment of neural signal and processed features. A classifier estimates $P(Y\mid X)$ or outputs target scores and does not directly observe internal attention itself. The task-cue label $Y_{\rm cue}$ and the target the participant actually selects at a given moment $Y_{\rm actual}$ may differ; sustained-attention failures, comprehension errors, or spontaneous switches all introduce label noise.

For auditory selection, candidate speech envelopes $\{s_j(t)\}$ and the EEG-based stimulus reconstruction $\hat s(t)$ can be compared by correlation. This representation uses the statistical relationship between speech input and neural responses and does not require word-by-word semantic recognition. The study of O'Sullivan et al. embodies this approach, but results with windows of about 60 seconds cannot be directly extrapolated to short-term real-time switching (O'Sullivan et al., 2015, Cereb. Cortex).

## Relation to Brain–Computer Interfaces

| BCI scenario | Role of attention | Evaluation boundary |
| --- | --- | --- |
| P300 spelling | Task-relevant target events can evoke distinguishable potential responses | Target recognition differs from final character output; target probability, repeated stimulation, and error correction must be considered. |
| SSVEP selection | Periodic stimulus responses can be modulated by spatial attention and other factors | Physical stimulus properties, eye movements, visual ability, and signal-to-noise ratio also affect classification. |
| Auditory attention decoding | Infers the attended object from continuous sound and neural activity | Real-world multi-speaker settings, moving sources, and switching latency need independent validation. |
| Passive BCI | Estimates task engagement and selection state from neural data | Does not require the user to intentionally issue commands, but output meaning and labels must be specified. |
| Motor and rehabilitation BCI | Attention affects understanding of cues, maintenance of task strategy, and processing of feedback | Motor decoding failure cannot be attributed solely to inattention. |

Attention can be either a decoding target or a contextual variable affecting other decoding tasks. For cognitive monitoring approaches in passive BCIs see Zander & Kothe (2011, J. Neural Eng.). A system may have good decoding performance under fixed attention conditions and decline during attentional shifts or distraction; this task dependence must be confirmed by independent target-task evaluation.

## Key Studies and Evidence

### Effects of visual selection on early evoked responses

Clark & Hillyard (1996, J. Cogn. Neurosci.) randomly presented figure stimuli in the left and right visual fields under central fixation and had participants attend to one side. The abstract reports enhancement of P1 (100–130 ms) and N1 (120–200 ms) on the attended side, with no corresponding attention effects on C1 (50–100 ms) or P2 (200–240 ms). The authors' dipole model linked P1 modulation to extrastriate visual cortex.

This provides timing and spatial-model evidence under a specific selection task; dipole localization depends on forward models and constraints, and the absence of a C1 effect cannot be unconditionally extrapolated to claim that V1 is never affected by attention. The abstract was verified here.

Hillyard et al. (1997, Hum. Brain Mapp.) used 8.6 and 12.0 Hz flickering backgrounds with superimposed left and right letter streams in separate fMRI and SSVEP sessions. When a location was attended, the tagged-frequency response at that location increased, and source-model results corresponded to the distribution of extrastriate cortex activation in fMRI. This supports using frequency tagging to study attentional modulation; the two signals were not recorded simultaneously, nor is it proof of online multi-target control fully independent of eye movements (abstract verified).

### Attention Network Test and later reliability evidence

Fan et al. (2002, J. Cogn. Neurosci.) studied an approximately 30-minute ANT in 40 healthy adults, reporting no marked correlation among the three scores while finding that alerting and orienting can modulate interference effects.

Macleod et al. (2010, Neuropsychology) pooled 15 studies and 1129 healthy individuals. Weighted split-half reliabilities of the reaction-time network scores were 0.20 for alerting, 0.32 for orienting, and 0.65 for executive control; after Spearman–Brown correction they were 0.38, 0.55, and 0.81, respectively. The study also found various interactions and correlations among networks. These results limit strong claims that the three difference scores are strictly independent or that single measurements are reliable; they do not thereby refute the functional decomposition of attention itself (all abstracts verified).

### Use of selective attention in communication interfaces

Farwell & Donchin (1988, Electroencephalogr. Clin. Neurophysiol.) proposed and tested an early interface using P300 for computer communication, providing an important BCI example of neural selection of task-relevant events. Only the abstract has been verified here; accuracy or communication rates that were not verified are not listed.

O'Sullivan et al. (2015, Cereb. Cortex) inferred the attended speaker in a multi-speaker environment using a single about-60-second EEG segment without trial averaging. The abstract reports that the EEG attention estimate was significantly associated with high-level task performance and notes that a neural processing delay of about 200 ms contributed importantly to decoding. This delay is not an online output latency, nor does it mean that the 60-second observation window can be shortened to 200 ms.

## Applicable Limitations and Uncertainties

- Attention has object, time, and control dimensions; one must state which function is being studied and not use a single EEG index as a label for overall attention.
- Attention-related response differences may be jointly affected by arousal, fatigue, stimulus intensity, sensory ability, eye movements, motor output, and task motivation.
- Cue timing, target probability, and decision costs differ across tasks and can change the same component; specific time windows and frequency bands are not universal physiological thresholds.
- Group effects in behavioral tests, split-half reliability, individual state recognition, and clinical diagnostic capability are different levels of evidence.
- Task cues do not necessarily equal the true direction of attention; evaluating algorithms requires independently handling labels, data splitting, temporal dependence, and cross-session transfer.
- Decodability does not equal complete explanation of neural mechanisms; high classification accuracy also does not prove semantic comprehension or causal control of attention.
- The attention network framework has been expanded many times, and anatomical definitions of networks sharing the same name across studies cannot be merged without checking.

## Related Nodes

[[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal|Arousal]] and alertness: basic readiness and persistence; prediction error and error monitoring: conflict, feedback evaluation, and control adjustment; time-domain and frequency-domain representations: ERP and frequency tagging; phase and amplitude: neural response quantification. The formal independent nodes for P300, SSVEP, auditory attention decoding, and ANT await vault-wide verification.

## References

| Citation in text | Authors/institution, year, and title | Journal/publication information | DOI/permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Petersen & Posner, 2012, Annu. Rev. Neurosci. | Petersen SE, Posner MI. The Attention System of the Human Brain: 20 Years After | 35:73–89 | https://doi.org/10.1146/annurev-neuro-062111-150525 | Review; relevant sections of PMC full text verified | Alerting, orienting, executive control framework and network evolution; not fixed independent anatomical modules. |
| Corbetta & Shulman, 2002, Nat. Rev. Neurosci. | Corbetta M, Shulman GL. Control of goal-directed and stimulus-driven attention in the brain | 3(3):201–215 | https://doi.org/10.1038/nrn755 | Review; abstract verified | Partially separate networks for goal-directed and stimulus-driven selection. |
| Desimone, 1996, PNAS | Desimone R. Neural mechanisms for visual memory and their role in attention | 93(24):13494–13499 | https://doi.org/10.1073/pnas.93.24.13494 | Review; abstract verified | Enhancement, suppression, and delay activity in monkey visual cortex memory tasks; does not generalize to all attention mechanisms. |
| Mangun, 1995, Psychophysiology | Mangun GR. Neural mechanisms of visual selective attention | 32(1):4–18 | https://doi.org/10.1111/j.1469-8986.1995.tb03400.x | Review; abstract verified | Spatial selection can modulate early visual processing. |
| Clark & Hillyard, 1996, J. Cogn. Neurosci. | Clark VP, Hillyard SA. Spatial selective attention affects early extrastriate but not striate components of the visual evoked potential | 8(5):387–402 | https://doi.org/10.1162/jocn.1996.8.5.387 | Original human study; abstract verified | Central fixation, VEP components, and specific latency ranges; source localization is a model estimate. |
| Hillyard et al., 1997, Hum. Brain Mapp. | Hillyard SA et al. Combining steady-state visual evoked potentials and f MRI to localize brain activity during selective attention | 5(4):287–292 | https://pubmed.ncbi.nlm.nih.gov/20408230/ | Original human study; abstract verified | 8.6 and 12.0 Hz background stimuli; SSVEP and fMRI mutually support each other; recorded separately. |
| Fan et al., 2002, J. Cogn. Neurosci. | Fan J, McCandliss BD, Sommer T, Raz A, Posner MI. Testing the efficiency and independence of attentional networks | 14(3):340–347 | https://doi.org/10.1162/089892902317361886 | Original human study; abstract verified | 40 adults, about 30-minute ANT, reaction times, and interactions among networks. |
| Macleod et al., 2010, Neuropsychology | Macleod JW et al. Appraising the ANT: Psychometric and theoretical considerations of the Attention Network Test | 24(5):637–651 | https://doi.org/10.1037/a0019803 | Pooled validation study; abstract verified | 15 studies and 1129 people, split-half reliability and interactions; limits single-session individual estimation. |
| O'Sullivan et al., 2015, Cereb. Cortex | O'Sullivan JA et al. Attentional Selection in a Cocktail Party Environment Can Be Decoded from Single-Trial EEG | 25; online 2014, print 2015; PMID 24429136 | https://doi.org/10.1093/cercor/bht355 | Original human study; abstract verified | About 60-second single-trial EEG, attended-speech decoding, and results related to a ~200 ms delay; not real-time clinical validation. |
| Farwell & Donchin, 1988, Electroencephalogr. Clin. Neurophysiol. | Farwell LA, Donchin E. Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials | 70(6):510–523 | https://doi.org/10.1016/0013-4694(88)90149-6 | Foundational human BCI study; abstract verified | Feasibility of a P300 communication interface; specific rates and clinical outcomes are not added from this. |
| Zander & Kothe, 2011, J. Neural Eng. | Zander TO, Kothe C. Towards passive brain-computer interfaces: applying brain-computer interface technology to human-machine systems in general | 8(2):025005 | https://doi.org/10.1088/1741-2560/8/2/025005 | Review; abstract verified | Research positioning of real-time cognitive state estimation and passive BCI. |
