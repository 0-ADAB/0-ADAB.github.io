---
publish: true
aliases:
  - Action observation
  - AO
  - Movement observation
title: Action observation
description: Action perception and sensorimotor representations involved in observing the actions of others, videos, or virtual agents, covering mirror neurons, motor resonance, cross-task network differences, limitations of mu-rhythm measures, and relevance to BCI rehabilitation.
created: 2026-12-18T17:45:45.095Z
---

# Action Observation

> **One-sentence definition:** Action observation (AO) is the process of acquiring motor information by perceiving the actions of others or displayed actions. It can recruit part of the neural networks involved in action perception, preparation, and execution even when the observer does not actively perform the corresponding action, but it is not equivalent to actual movement or motor imagery (Gallese et al., 1996, Brain; Hardwick et al., 2018, Neurosci. Biobehav. Rev.).

## Quick Understanding

When watching someone pick up a cup, a person not only receives visual information about shape, color, and position, but can also recognize that the hand is approaching the cup, that the fingers are forming a grasp, and anticipate the possible outcome of the action. Studies have found that such observation can be accompanied by activity in part of the sensorimotor system, even if observers themselves do not make the same movement.

This activity offers a possibility for designing BCI tasks for people with motor impairment: meaningful action videos or virtual-hand movements could guide users into engaging in sensorimotor processing. It does not require users to necessarily produce natural limb movement, but whether observation elicits a distinguishable neural signal, whether users perform motor imagery, and whether combined training improves actual motor ability must each be verified separately. Seeing an action, understanding an action, imagining an action, and recovering movement are not the same thing (Szameitat et al., 2012, NeuroImage; Borges et al., 2022, Cochrane Database Syst. Rev.).

## Conceptual Definition and Boundaries

In the neuroscience and rehabilitation BCI literature, AO usually refers to observing goal-directed actions or actions with biological motion characteristics. This note focuses on visual motor observation and its sensorimotor correlates; it does not define all visual motion stimuli or all social-cognitive phenomena as the same concept.

| Concept | Task and object of observation | Main distinction |
| --- | --- | --- |
| AO | Observing external actions, such as a real person or a video of grasping | Has external action input; does not require executing the same action. |
| Motor imagery (MI) | Internally simulating an action without corresponding overt execution | May not depend on an external video; may use visual or kinesthetic imagery. |
| AO+MI / AOMI | Performing prescribed motor imagery while observing an action | Two processes participate jointly; not equivalent to AO alone. |
| Motor attempt | Genuinely intending to perform a specified action, although movement may be limited by impairment | Does not necessarily produce measurable limb displacement. |
| Motor execution | Actually realizing motor output | Involves motor commands and corresponding bodily or device output. |
| Passive movement | Movement of the body produced by an external agent | Has proprioceptive input but does not require active commands. |
| Imitation | Executing the corresponding action after or during observation | Includes action perception and actual movement. |
| Action observation training (AOT) | Organized observation training, often combined with motor practice | An intervention method, not a synonym for the cognitive process of AO. |

Basis: (Hardwick et al., 2018, Neurosci. Biobehav. Rev.; Szameitat et al., 2012, NeuroImage; Borges et al., 2022, Cochrane Database Syst. Rev.; Chye et al., 2022, Neurosci. Biobehav. Rev.).

The degree of AO engagement can range from free viewing, to attending to a specific limb according to cues, to observing and judging the goal of an action or preparing to imitate it. Observers may also spontaneously imagine actions during free viewing; task instructions alone cannot prove that a mental process is fully pure. BCI studies should record the actual instructions and the corresponding behavioral and electromyographic conditions.

## Core Principles and Key Properties

### Different Levels of Action Information

| Level | Information content | Cannot be directly inferred |
| --- | --- | --- |
| Low-level visual motion | Displacement, velocity, local direction, optic flow | The true goal of the observed agent. |
| Body and action structure | Body parts, joint configuration, and action timing | That the observer's own body issued the same motor commands. |
| Goal–object relations | Actions such as grasping, pushing, and pulling, and their possible outcomes | A unique intention or hidden mental state. |
| Sensorimotor associations | Motor and sensory representations within prior experience | That motor execution or long-term plasticity necessarily occurs. |

The same visual displacement may come from a human hand, a robot, or an abstract object; these stimuli differ in movement trajectory, salience, and semantics. If a study aims to explain biological-motion-specific effects, it should distinguish bodily movement from low-level visual change, object properties, and task attentional demands. If the control condition is only a static screen, differences between observation and baseline may simultaneously include ordinary visual motion and attentional effects.

### Direct and Indirect Evidence for Mirror Neurons

Mirror neurons are objects defined by the response properties of neurons: under appropriate conditions, the same neuron shows activity both when the individual performs a given action and when it observes a similar action. Classic macaque studies recorded neurons with this property in area F5 of the ventral premotor cortex (Gallese et al., 1996, Brain).

This definition concerns the same cell's responses across conditions, not spatial overlap between activations in two brain regions. The following levels of evidence should be distinguished:

| Level | What is actually measured | Statement it can support |
| --- | --- | --- |
| Single-cell recording | Firing of a single neuron under execution and observation conditions | A particular neuron has mirror-like response properties. |
| Population imaging such as fMRI | Spatial patterns of voxel-level blood-flow-related activity | The two tasks may recruit similar regions or networks. |
| TMS-evoked MEP | Corticospinal pathway and muscle responses under specific conditions | Observation is associated with changes in pathway excitability. |
| EEG rhythms | Scalp-recorded band power or temporal changes | Observation-related changes in sensorimotor or other processing. |

None of the latter three types of measurement can alone confirm that the same neuron responds to both AO and execution. Nor can the concept of mirror neurons, on the basis of such evidence alone, be inferred to be a necessary and sufficient mechanism for understanding all actions, generating empathy, or restoring motor function.

### Motor Resonance and the Sensorimotor Network

Motor resonance is often used to describe activity or excitability modulation in the observer's motor system that is related to the observed action during action observation. (Fadiga et al., 1995, J. Neurophysiol.) This phenomenon has been studied using hand-muscle MEPs evoked during action observation, revealing modulation linked to the muscle pattern of the observed action.

Functionally, external action information may be linked to existing sensorimotor representations through visual processing, parietal, and premotor regions. The imaging meta-analysis of Hardwick et al. (2018, Neurosci. Biobehav. Rev.) supports similar premotor–parietal recruitment patterns for AO and motor imagery, while showing differences from actual execution in subcortical and motor cortical recruitment.

The action observation network (AON) is a description of the regions found to be associated across multiple types of studies. The AON, the mirror neuron system, and the entire sensorimotor network should not be treated as strict synonyms; the same premotor or parietal region may also participate in action planning, attention, and spatial transformation.

### Similarities and Differences Among Action Observation, Motor Imagery, and Motor Execution

| Dimension | AO | MI | ME (motor execution) |
| --- | --- | --- | --- |
| External action input | Usually present | Not necessary | Depends on the task |
| Actual movement of the corresponding limb | Not necessary | Usually not required | Yes, as a typical task definition |
| Internal simulation | May occur | The primary task requirement | May include prediction and preparation |
| Post-movement sensory feedback | Mainly observed external feedback | May involve imagined sensations | May generate actual proprioceptive, tactile, and visual feedback |
| Neural networks | Part of action-related cortex | Partly shared cortical and subcortical activity | Includes networks related to actual execution |
| Movement artifacts | Need to exclude covert or incidental movement | Need to exclude residual movement | Actual movement raises the risk of artifacts |

The table is a functional comparison of task definitions and mechanisms, not a ranking of neural response strength that every experiment necessarily obtains. AO and MI can occur simultaneously; passive movement can also recruit the sensorimotor network. Group-level imaging results cannot be taken as a signal ranking for every individual (Hardwick et al., 2018, Neurosci. Biobehav. Rev.; Szameitat et al., 2012, NeuroImage).

### Mu- and Beta-Rhythm Modulation in EEG

The mu rhythm of sensorimotor regions overlaps with the general scalp alpha frequency range; common analyses focus on approximately 8–13 Hz and on power changes in the beta band. Event-related desynchronization (ERD) and synchronization (ERS) describe band-power changes relative to baseline and do not require maintaining the same phase as every cycle of an event (Pfurtscheller & Lopes da Silva, 1999, Clin. Neurophysiol.).

When the convention "activity minus baseline" is explicitly chosen, one can use:

$$
\Delta P_\%(t)=100\frac{P(t)-P_0}{P_0},
\qquad P_0>0.
$$

$P(t)$ and $P_0$ are quantities under the same frequency band, channel, and power scale. Negative values indicate power decrease; another common ERD reporting convention uses the opposite sign and must be checked when used. The dB change can also be expressed as $10\log_{10}[P(t)/P_0]$, which requires positive power.

Mathematical example: with a baseline of 20 µV² and an observation window of 15 µV², the above percentage is −25%, and the dB change is approximately −1.25 dB. This example is not a measured value from a human observation experiment.

Mu suppression is only a power change at a particular frequency and location. The registered report of Hobson & Bishop (2016, Cortex) found that baseline choice affects detection of biological-motion-related suppression, and that attention-related alpha suppression constitutes an important confound. Beta changes also did not show the mirror-system pattern prespecified by the study. Therefore, any 8–13 Hz power decrease cannot be directly identified as mirror neuron activation.

### Corticospinal Excitability and MEPs

Under experimental conditions, motor evoked potentials (MEPs) can be used to examine the responses of the corticospinal pathway during observation. A common outcome is the evoked potential amplitude of a specified muscle, compared with the same condition or a control condition. This amplitude is influenced by multiple factors, including stimulation site, pathway state, spinal and muscle excitability, and background electromyographic activity.

The observation effects of (Fadiga et al., 1995, J. Neurophysiol.) support modulation of action-related pathways; they do not mean that the observer has produced visible movement or that MEPs directly measure the firing of specific mirror cells. If a study compares AO, MI, and AOMI, it must specify its task instructions and whether background electromyographic activity is matched. This note does not provide TMS stimulation procedures or treatment prescriptions.

### Observational Experience, Attention, and Task Factors

Observation perspective, the observed limb, whether the action is familiar, whether the goal is clear, whether one is preparing to imitate, and whether MI is performed simultaneously can all change the cognitive task as defined in an experiment. First-person and third-person videos may also alter spatial mapping and visual input.

Studies must distinguish:

- Whether action-related effects exceed a matched non-biological visual motion control;
- Whether gaze, stimulus speed, and attentional targets are consistent across observation conditions;
- Whether slight voluntary movement or muscle tension is present;
- Whether the same observer uses different mental strategies at different stages;
- Whether neural signal changes occur only during observation or are accompanied by retained behavioral change after training.

These are not established unified optimal stimulus designs; rather, they are interpretive boundaries derived from the shared and distinct features of observation and other movement-related conditions and from the nonspecificity of the mu rhythm (Hardwick et al., 2018, Neurosci. Biobehav. Rev.; Hobson & Bishop, 2016, Cortex).

## Relationship to Brain–Computer Interfaces

| Scenario | Role of AO | Object of independent validation |
| --- | --- | --- |
| AO task decoding | Using observation-related neural activity to discriminate conditions | Excluding physical video differences, eye movements, and other non-target information. |
| AO-guided MI | Providing action goals, trajectories, and visual cues for internal simulation | Comparison with MI alone and AO alone, not merely with rest. |
| BCI-FES | Linking sensorimotor-related states with peripheral action feedback | Separate verification of neural triggering, actual muscle output, and functional improvement. |
| Virtual-hand and robotic feedback | Enabling users to observe execution outcomes related to the task goal | Distinguishing feedback processing, genuine intention, and observation-evoked activity. |
| Motor rehabilitation | Serving as an action-perception and practice component within training | Immediate brain activity, training performance, and long-term clinical outcomes. |

In closed-loop systems, AO can serve both as a front-end cue and as back-end feedback. In the latter case, neural features may be induced by visual feedback of the actuator's movement rather than by the intention preceding that control command. If data after feedback are used to predict an earlier command, evaluation may suffer from temporal information leakage. Event locking and whether data are available at the actual time of control should be specified explicitly.

## Key Studies and Evidence

### Animal Single-Neuron and Human Pathway Studies

Gallese et al. (1996, Brain) recorded 532 neurons in area F5 of 2 macaques and described 92 mirror neurons that were active both when the monkey executed a specified action and when it observed a similar action. This proportion pertains to the sampled set in that experiment and does not represent a fixed proportion of mirror neurons among all F5 cells, in other brain regions, or in the human brain (verified abstract).

(Fadiga et al., 1995, J. Neurophysiol.) compared conditions including observing a grasp, viewing the same object, observing a tracing movement in the air, and detecting changes in luminance. Hand-muscle MEPs increased during action observation, and the pattern of change was related to the muscle activity involved in executing the corresponding action. This result is indirect evidence of a pathway response in humans, not a human single-cell mirror-neuron recording (verified abstract).

### Imaging Meta-Analysis of Networks Across Three Task Types

Hardwick et al. (2018, Neurosci. Biobehav. Rev.) synthesized imaging data related to MI (303 experiments, 4,902 participants), AO (595 experiments, 11,032 participants), and ME (142 experiments, 2,302 participants). Their conclusions support partly shared premotor, parietal, and somatosensory-related cortical networks across the three task types, while AO did not show consistent subcortical recruitment and MI's subcortical recruitment was more similar to that of ME.

Such experiment-coordinate-based summaries characterize spatial consistency across experiments; they do not mean that every observation trial engages all shared brain regions, nor can they establish equal neural activity amplitudes or identical cell identities. The pooled participant counts for each task are the classification counts reported in the paper and are not summed into a total number of independent subjects.

Szameitat et al. (2012, NeuroImage) conducted within-participant fMRI comparisons of executed, imagined, observed, and passive wrist movements in 21 healthy volunteers, and explored related patterns in 5 patients with severe chronic hemiplegia. In healthy participants, activation patterns for passive movement were closest to active execution, followed by MI, and then AO; in the exploratory patient results, MI was closer to motor attempt, followed by passive movement, and then AO. This small-sample result limits the view that "AO is always closest to execution," but does not constitute a ranking of training methods for all patients (verified abstract).

### Counterexamples in Mu-Suppression Research

Hobson & Bishop (2016, Cortex) compared different baselines and biological versus non-biological stimuli in a registered report. The abstract notes that biological-motion-selective suppression at central electrodes was visible when using a within-trial static-stimulus baseline, and that even under this condition 16%–21% of participants still did not show mu suppression; beta power also did not conform to the presupposed mirror-system pattern. The authors concluded that mu suppression can be useful in related research, but the effect is weak, its reliability is limited, and it is susceptible to alpha confounds. This percentage is not the failure rate of AO-BCI, nor does it mean that individuals without suppression lack mirror-neuron activity.

### Boundaries of Evidence for Combined AO and MI

Chye et al. (2022, Neurosci. Biobehav. Rev.) synthesized studies of corticospinal excitability and behavioral motor outcomes separately. AOMI showed positive results compared with controls and AO alone, but did not show a corresponding advantage over MI alone. This contrast difference should be retained: that a combined intervention is effective does not mean it is necessarily superior to every individual component, nor does it establish synergistic interaction between the two processes (verified abstract).

### Randomized Stroke Study of Combined BCI-FES and Integrated Clinical Evidence

(Lee et al., 2022, Physiother. Theory Pract.) compared an AOT+BCI-FES group (13 participants) with a control group receiving FES (13 participants) among 26 stroke patients; both groups received conventional physical therapy. The abstract reports significant between-group differences after intervention in FMA-UE, WMFT, MAL, MBI, and some EEG indices. The study changed both AO and BCI trigger conditions, so the causal contribution of AO alone cannot be identified from this comparison. Full effect sizes and long-term follow-up results were not obtained, so specific improvement scores are not supplied here.

Borges et al. (2022, Cochrane Database Syst. Rev.) included 16 trials with 574 stroke participants, with searches up to May 2021. Most studies combined video observation with motor practice. The review considered that there may be a small improvement in upper-limb function and that hand function may improve, but evidence certainty was low; evidence for activities of daily living and quality of life was of very low certainty, with no clear benefit or harm established. Here, the effect of the combined intervention is not attributed directly to mirror neurons, nor is short-term neural modulation treated as evidence of clinical recovery.

## Applicability Limits and Uncertainties

- AO is a task and cognitive process and does not have a unique, universal EEG spectral signature.
- Single-cell properties of mirror neurons, population-imaging networks, and pathway excitability belong to different levels of observation.
- Mu suppression during observation may include attention, ordinary visual processing, and baseline differences; absence of suppression does not prove absence of sensorimotor processing.
- AO, MI, attempt, execution, and passive movement must not be used interchangeably as labels. Mental instructions and actual movement should be checked.
- Overlap of imaging networks does not equal equivalent mechanisms, equal activity levels, or identical clinical training effects.
- Studies of AOT combined with practice or of BCI-FES cannot identify the contribution of AO alone; limitations in the certainty of clinical evidence and in samples must be retained.
- No specific training dose, neurostimulation parameters, or clinical prescriptions are derived from the above evidence.

## Related Nodes

Motor execution: actual motor output and neural dynamics; motor learning: skill retention and transfer; sensorimotor integration: action perception and feedback; attention and selective attention: visual selection and mu/alpha confounds. The formal paths of the nodes for motor imagery, ERD/ERS, mirror neurons, and AOT methods remain to be verified.

## References

| In-text citation | Authors/institutions, year, and title | Journal/publication information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Hardwick et al., 2018, Neurosci. Biobehav. Rev. | Hardwick RM, Caspers S, Eickhoff SB, Swinnen SP. Neural correlates of action: Comparing meta-analyses of imagery, observation, and execution | 94:31–44 | https://doi.org/10.1016/j.neubiorev.2018.08.003 | Imaging meta-analysis; verified publisher abstract and conclusions in the web full text | Overlap and differences among the three task networks; not single-neuron evidence. |
| Gallese et al., 1996, Brain | Gallese V, Fadiga L, Fogassi L, Rizzolatti G. Action recognition in the premotor cortex | 119(Pt 2):593–609 | https://doi.org/10.1093/brain/119.2.593 | Original animal single-cell study; verified abstract | 2 monkeys, 532 F5 neurons, 92 mirror neurons; not a human proportion. |
| Fadiga et al., 1995, J. Neurophysiol. | Fadiga L, Fogassi L, Pavesi G, Rizzolatti G. Motor facilitation during action observation: a magnetic stimulation study | 73(6):2608–2611 | https://doi.org/10.1152/jn.1995.73.6.2608 | Original human study; verified abstract | Enhanced hand-muscle MEPs and action-related patterns during observation; not direct neuronal recording. |
| Hobson & Bishop, 2016, Cortex | Hobson HM, Bishop DVM. Mu suppression – A good measure of the human mirror neuron system? | 82:290–310 | https://doi.org/10.1016/j.cortex.2016.03.019 | Original registered-report study; verified abstract | Baseline, alpha confounds, 16–21% without mu suppression; negative result retained. |
| Szameitat et al., 2012, NeuroImage | Szameitat AJ, Shen S, Conforto A, Sterr A. Cortical activation during executed, imagined, observed, and passive wrist movements in healthy volunteers and stroke patients | 62(1):266–280 | https://doi.org/10.1016/j.neuroimage.2012.05.009 | Human fMRI comparison and exploratory patient study; verified abstract | 21 healthy participants and 5 with severe hemiplegia; differences among tasks. |
| Borges et al., 2022, Cochrane Database Syst. Rev. | Borges LRDM et al. Action observation for upper limb rehabilitation after stroke | 8:CD011887 | https://doi.org/10.1002/14651858.CD011887.pub3 | Systematic review; verified Cochrane evidence abstract and PubMed bibliographic record | 16 trials, 574 participants; low to very low certainty; search up to May 2021. |
| Lee et al., 2022, Physiother. Theory Pract. | Lee SH, Kim SS, Lee BH. Action observation training and brain-computer interface controlled functional electrical stimulation enhance upper extremity performance and cortical activation in patients with stroke: a randomized controlled trial | 38(9):1126–1134; online 2020 | https://doi.org/10.1080/09593985.2020.1831114 | Human randomized controlled study; verified full abstract | 26 participants, combined AOT+BCI-FES intervention; independent AO effect cannot be isolated. |
| Chye et al., 2022, Neurosci. Biobehav. Rev. | Chye S et al. The effects of combined action observation and motor imagery on corticospinal excitability and movement outcomes: Two meta-analyses | 143:104911 | https://doi.org/10.1016/j.neubiorev.2022.104911 | Meta-analysis; verified abstract | AO+MI has advantages over AO or controls, but no advantage over MI; not all tasks. |
| Pfurtscheller & Lopes da Silva, 1999, Clin. Neurophysiol. | Pfurtscheller G, Lopes da Silva FH. Event-related EEG/MEG synchronization and desynchronization: basic principles | 110(11):1842–1857 | https://doi.org/10.1016/S1388-2457(99)00141-8 | Review; verified abstract | Distinction between ERD/ERS and ERP, band specificity; not an AO-specific signal. |
