---
publish: true
type: concept
title: Motor Learning
description: A relatively persistent change in motor ability induced by practice and experience, covering skill acquisition, sensorimotor adaptation, retention and transfer, feedback learning, multi-timescale models, and BCI human–machine co-adaptation.
aliases:
- Motor learning
- Motor skill learning
- Motor skill learning
review_status: needs_review
agent: GPT-6.2
---

# Motor Learning

> **One-sentence definition:** Motor learning is a relatively persistent change in motor ability caused by practice or experience, involving the calibration of existing movements, the acquisition of new skills, and the retention and transfer of the corresponding memories; it cannot be judged solely from immediate performance during practice (Krakauer et al., 2019, Compr. Physiol.; Kantak & Winstein, 2012, Behav. Brain Res.).

## Quick Understanding

When first using a brain-computer interface to move a cursor, a user may need repeated attempts before steadily reaching a target. After much practice, they may control the cursor faster and more accurately. However, if the system keeps providing stronger assistance during practice, the improvement in performance may come from the device completing part of the action for the user rather than the user acquiring a new ability. Even if the last training trial was successful, one still needs to observe after some time whether control can still be achieved when assistance is reduced or the task changes.

Motor learning is concerned with precisely this kind of change in ability. It includes adapting to changes in the body or environment (for example, a shift in visual feedback), learning new movement sequences, and establishing from scratch a neural-signal–device control relationship that did not previously exist. Different phenomena have different learning mechanisms and retention times and cannot all be summarized by a single learning curve or a change in one brain region (Krakauer et al., 2019, Compr. Physiol.; Ganguly & Carmena, 2009, PLoS Biol.).

## Conceptual Definition and Boundaries

| Object | Core meaning | Distinction from motor learning |
| --- | --- | --- |
| Motor performance | The observable speed, accuracy, or task-completion ability at a given moment | May be influenced by cues, assistance, fatigue, or motivation; short-term improvement does not equal learning. |
| Skill acquisition | Gradually acquiring more effective action selection and precise execution through practice | Not limited to correcting deviations in existing movements. |
| Sensorimotor adaptation | Recalibrating existing movements to adapt to changes in the body, environment, or sensory mapping | One kind of motor learning; does not represent all skill acquisition. |
| Sequence learning | Acquiring the ordering of movements, temporal structure, or predictive relationships within a sequence | Improved sequence speed and improved single-movement precision can be dissociated. |
| De novo learning | Acquiring an input–output relationship not previously mastered | In BCI it may manifest as establishing new neural control rules. |
| Motor memory retention | Ability change still demonstrable some time after practice ends | The test time and conditions must be specified. |
| Transfer/generalization | Performance of the learned ability under new goals, movements, environments, or device conditions | Depends on task relationships; unconditional cross-domain transfer is not guaranteed. |
| Rehabilitation/functional recovery | Improvement in motor or daily-living function after injury | May involve learning, natural recovery, compensation, treatment, and other causes. |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity\|Neuroplasticity]] | Functional or structural change in the nervous system | Related to learning, but a single neural change does not prove a persistent improvement in ability. |

Sources: (Krakauer et al., 2019, Compr. Physiol.; Kantak & Winstein, 2012, Behav. Brain Res.; Dayan & Cohen, 2011, Neuron).

This node adopts the behavioral and neuroscience concept of motor learning and does not directly describe parameter updates of machine-learning algorithms as motor learning by the user. BCI human–machine co-adaptation may include both at once, but the objects of evaluation need to be defined separately. The full training workflow, clinical rehabilitation protocols, and decoder-optimization algorithms belong to their respective independent nodes.

## Core Principles and Key Properties

### Practice Performance, Acquisition, Consolidation, and Retention

The time course of motor learning can be understood along the following functional dimensions, without requiring every task to pass through strictly separate stages:

| Dimension | Main observations | Interpretive boundary |
| --- | --- | --- |
| Acquisition | Task performance and strategy changes during practice | Includes immediate feedback and assistance effects. |
| Consolidation | Changes in memory stability after practice, resistance to interference, or offline performance changes | Not all post-rest improvements should be attributed to the same mechanism. |
| Retention | Re-execution under prescribed conditions after a delay | Affected by the test interval and environmental changes. |
| Relearning | The learning process when an old mapping reappears | Faster relearning can be a savings effect or may involve explicit strategies. |
| Transfer | Performance on different goals, movements, limbs, or tasks | The extent of transfer is determined by the specific training and test conditions. |

Kantak & Winstein (2012, Behav. Brain Res.), summarizing motor-skill research, note that some more challenging practice conditions may worsen immediate performance while favoring delayed retention. The implication is that performance at the end of training should not substitute for an evaluation of learning. Dayan & Cohen (2011, Neuron), drawing on neuroimaging and animal studies, discuss the functional and structural plasticity involved in skill acquisition, consolidation, and retention; these temporal dimensions do not correspond one-to-one to fixed brain regions.

### Task Relationships of Different Learning Types

Sensorimotor adaptation usually changes the relationship between existing movements and their outcomes; for example, a previously acquired goal-reaching movement shows systematic errors under a new feedback mapping. Adaptation may contain updates to expected sensory consequences and may also be accompanied by explicit aiming strategies.

Skill acquisition concerns how movements that could not originally be performed efficiently gradually become fast, accurate, and stable. Merely reducing the error caused by a fixed perturbation does not necessarily indicate that a more general motor skill has been acquired. Krakauer et al. (2019, Compr. Physiol.) emphasize the limited representativeness of traditional adaptation and sequence-learning experiments for complex skill acquisition, and discuss research directions such as new learning of arbitrary visuomotor mappings and improvements in movement precision.

For BCI, learning new neural activity patterns under a fixed decoder is closer to a kind of new-mapping learning, whereas a user compensating for gain or directional changes within an existing control mode may have features of adaptation. One cannot presuppose the same neural mechanisms or transfer scope simply because both tasks show error reduction.

### Error Signals and State Updates

If the target of the $n$th practice trial is $r_n$ and the actual outcome is $y_n$, the task error can be defined as $e_n=r_n-y_n$. Here the sign convention is "target minus actual", used only for the subsequent adaptation-update model; it differs from the "actual minus prediction" convention used in the "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Prediction Error and Error Monitoring|Prediction Error and Error Monitoring]]" node. Both the reference and the sign must be made explicit. Task error, sensory prediction error, and reward feedback need not be the same.

A linear state model used to describe trial-by-trial adaptation:

$$
x_{n+1}=a x_n+b e_n.
$$

$x_n$ denotes the adaptation state in the specified coordinates, $a$ is the retention coefficient, and $b$ is the error-sensitivity coefficient; if $x,e$ use the same unit (for example, degrees), both coefficients are dimensionless. If state and error have different units, $b$ carries the corresponding conversion unit. Simplified models often assume $0\le a\le1$, $b\ge0$, and choose a state convention in which a positive error drives the correct direction.

When $e_n=0$, the next state is $a x_n$; after $k$ consecutive zero-error updates it is $a^kx_n$. For example, with $a=0.9$, the state after 10 zero-error updates is about 34.9% of its initial value. This is a mathematical result of the model, not the true fixed decay proportion of motor memory, and does not imply that every trial is equally long in physical time.

### Dual-Timescale Adaptation Models

(Smith et al., 2006, PLoS Biol.) proposed explaining short-term motor adaptation with states that have different retention and error sensitivities. One representation corresponding to their framework is:

$$
\begin{aligned}
x_{f,n+1}&=A_f x_{f,n}+B_f e_n,\\
x_{s,n+1}&=A_s x_{s,n}+B_s e_n,\\
x_n&=x_{f,n}+x_{s,n}.
\end{aligned}
$$

Here $f,s$ denote the fast and slow processes. Typical constraints are $B_f>B_s$ and $A_s>A_f$: the fast process responds strongly to error but retains weakly, whereas the slow process responds weakly but retains strongly. The two states here are latent model variables and are not required to be implemented separately by two identified types of neurons or two fixed brain regions.

Under an adapt-then-washout protocol, the two states can point in different directions so that the total output is temporarily close to zero. If no error updates are subsequently provided, the fast state decays more quickly and the previously canceled slow state can re-emerge, producing spontaneous recovery. Smith et al. used a reaching task with zero-error clamping to verify this counterintuitive prediction.

The model supports the existence of more than one learning dynamic on short time scales, but does not prove that all motor learning can be described by two fixed exponential processes. Parameter identifiability depends on task manipulations and observed information; fitting only one error-decrement curve may be insufficient to estimate the four coefficients independently. For related principles, see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Observability and Identifiability|Observability and Identifiability]]".

### Explicit Strategies, Implicit Adaptation, and Reinforcement Feedback

Motor learning can include strategy changes that can be reported, such as deliberately adjusting the aiming direction; it can also include adaptation that is not fully explained by the reported strategy. (Taylor et al., 2014, J. Neurosci.) specifically studied the explicit and implicit contributions in sensorimotor adaptation. The review by Krakauer et al. (2019, Compr. Physiol.) further emphasizes that adaptation, decision-making, and skill learning are not interchangeable phenomena.

In experiments, observed behavior can be conceptually decomposed as:

$$
y_n = g(x_n,s_n,c_n)+\epsilon_n.
$$

$x_n$ is the hypothesized implicit adaptation state, $s_n$ is the strategy, $c_n$ represents contextual and assistance conditions, and $\epsilon_n$ is observational fluctuation. This is an illustrative model for distinguishing variables, not an assumption that real behavior is necessarily additive. Inferences about the components can be made only with appropriate task manipulations, strategy reports, or other independent measurements.

Reward or punishment may also influence learning, but their action is not equivalent to continuous spatial error updates. The human motor-adaptation experiments of (Galea et al., 2015, Nat. Neurosci.) report that negative feedback related to the previous movement's performance can accelerate learning, while positive feedback shows no corresponding acquisition-speed advantage yet improves retention after performance feedback is withdrawn. This double dissociation indicates that acquisition speed and memory retention can be affected by different feedback factors. It does not justify recommending punishment in all BCI training, nor does it prove that any reward mechanism generally improves long-term learning.

### Speed, Accuracy, and Stability in Skill Evaluation

Learning does not manifest only as an increase in speed. If responses are faster after practice but endpoint error is larger, this may merely reflect a change in the speed–accuracy strategy. Multiple indices can be reported together to clarify ability change:

| Index | Definition or convention | Interpretive focus |
| --- | --- | --- |
| Task success rate | Successful trials divided by valid trials | The success threshold, timeout, and retries must be specified. |
| Endpoint error | Distance between the actual endpoint and the target position | Use the same coordinates and units; distinguish signed bias from absolute error. |
| Trajectory error | Distance under a specified temporal alignment or path matching | The temporal alignment method may mask speed differences. |
| Completion time | Duration from the defined start event to task success | Which waiting periods and confirmations are included must be stated. |
| Output variability | Dispersion of trajectories or endpoints across repeated trials | Variability may reflect noise, exploration, and task redundancy. |
| Retention amount | Difference between the delayed test and the pre-practice or end-of-practice value | The comparison direction and assistance conditions must be fixed. |

For example, using position vectors $p_i$ and targets $p_i^*$, the endpoint root-mean-square error can be defined as:

$$
\mathrm{RMSE}=\sqrt{\frac1N\sum_{i=1}^{N}\|p_i-p_i^*\|_2^2}.
$$

If position is in cm, the RMSE unit is cm. If targets differ across trials, the index requires comparison in the same coordinate system. The formula above is a descriptive error quantity; it does not automatically remove device error, process noise, or individual differences.

For an index $Q$ where "a larger value means better performance", a retention ratio can be defined:

$$
R=\frac{Q_{\rm delayed}-Q_{\rm pre}}
{Q_{\rm end}-Q_{\rm pre}}.
$$

It is only a descriptive ratio under an explicit convention, requiring the difference between the end of practice and the pretest to be nonzero and the test scale and conditions to be comparable. If there is no improvement during practice, the denominator is close to zero and the ratio becomes highly unstable; if delayed performance exceeds the end-of-practice value, $R$ can be greater than 1. Different studies may express retention as an absolute difference or other indices, and this ratio should not be treated as a unified learning scale. New learning during the test period also changes the retention estimate.

### Neuroplasticity and Distributed Learning Networks

Dayan & Cohen (2011, Neuron) summarize functional and structural changes in motor-skill learning and the cellular and molecular evidence provided by animal experiments. Motor learning involves multiple processes in cortical, subcortical, and interconnected systems, not simply increased activation of the primary motor cortex.

| Neural system | Research link to motor learning | What cannot be inferred directly |
| --- | --- | --- |
| Motor and premotor cortex | Changes in neural activity patterns, action selection, and skill-related representations | Stronger activity means more learning. |
| [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Cerebellum\|Cerebellum]]-related networks | Prediction error, movement calibration, and adaptation | All learning is driven by a single sensory prediction error. |
| Basal ganglia–related networks | Learning problems such as action selection, feedback value, and sequences | The effects of reward feedback equate to a single dopamine mechanism. |
| Sensory and parietal networks | State information, spatial relationships, and task feedback | Changes in sensory responses necessarily reflect retention. |

Sources: (Dayan & Cohen, 2011, Neuron; Krakauer et al., 2019, Compr. Physiol.). This is a summary at the level of research functions, not a table of mutually exclusive anatomical functions. Neuroimaging changes may accompany learning but cannot independently distinguish causal mechanisms, experience of use, and changes in task difficulty. Functional-recovery research also needs to distinguish regaining the original control mode from using remaining abilities to form compensatory strategies.

### Fixed Mappings, Human–Machine Co-adaptation, and Neural Constraints in BCI

Let $r_k$ be the neural feature, $\theta_k$ the decoder parameters, and $u_k=D_{\theta_k}(r_k)$ the device command. The actual device state $y_k$ in turn affects the user's subsequent neural activity through sensory feedback. Humans and devices can each be treated as closed-loop components with changing states.

$$
\theta_{k+1}=\mathcal A(\theta_k,r_k,\text{feedback}_k),\qquad
r_{k+1}\sim P_{\psi_k}(\cdot\mid\text{task, feedback}).
$$

$\mathcal A$ is the algorithm's update rule, and $\psi_k$ represents the user-related latent control strategy or neural state. This expression is only a system-level distinction, not an established neural learning equation. If the human and decoder update simultaneously, an increase in control performance cannot be attributed directly to one side. A fixed decoder or a dedicated retention test can provide more targeted evidence of user learning, but other session-related changes still need to be controlled.

Neural population activity is also not an arbitrarily generatable independent variable. Sadtler et al. (2014, Nature) used a closed-loop BCI that mapped neural activity to cursor velocity to study how the existing population activity space constrains learning. The intrinsic manifold defined by a low-dimensional covariation structure can serve as a mathematical object describing preexisting population patterns; it is a data- and model-dependent subspace, not a fixed anatomical boundary. The original study used low-dimensional factor analysis to describe the covariation structure of calibration data and designed two types of perturbations according to whether the decoding mapping required activity outside the original manifold. Its Figure 2 used changes in success rate and target acquisition time relative to the original mapping to measure learning, so the study should not be understood solely in terms of a single accuracy figure (Sadtler et al., 2014, Nature).

## Relationship to Brain-Computer Interfaces

| BCI direction | Role of motor learning | Independent object of evaluation |
| --- | --- | --- |
| Fixed-decoder control | The user practices to form an effective neural control pattern | Retention, performance, and neural changes after the decoder is fixed. |
| Adaptive decoding | The user and the algorithm may adjust jointly | User ability, algorithm improvement, and distribution changes must be separated. |
| Motor rehabilitation BCI | Links motor attempts with task feedback | Movement without device assistance, daily living, and retention. |
| Bidirectional sensory feedback | Supplements action-outcome information and supports calibration | Immediate feedback benefits and post-training learning are evaluated separately. |
| Neural mechanism research | Studies the learnability of activity patterns through manipulable mappings | Animal tasks, recording scope, and model assumptions. |

BCI can serve as a device providing functional substitution or as a tool for studying or promoting motor learning. The success criteria of these two goals differ: the former may rely on the device to continuously assist task completion, whereas the latter needs to show whether the learned ability persists under specified conditions. Failure to recover natural movement after training does not mean that an assistive BCI has no functional value.

## Key Studies and Evidence

### Dissociation Between Motor Performance and Retention

The review by Kantak & Winstein (2012, Behav. Brain Res.) focuses on comparing performance at the end of training with performance in delayed tests, noting that practice conditions may have different effects on immediate performance and long-term retention, so delayed retention or transfer is one of the more suitable indicators for judging learning. The study provides evidence for the conceptual and evaluation framework and does not treat any single retention interval as sufficient validation for all skills (abstract verified).

### Short-Term Dual-Process Adaptation

(Smith et al., 2006, PLoS Biol.) verified the spontaneous recovery predicted by the two-state system in experiments on adaptation, washout, and zero-error feedback of human reaching movements. The fast process is more sensitive to error and retains weakly, whereas the slow process is the opposite. The experiments demonstrate that learning dynamics on different time scales can appear in minute-scale tasks; they do not provide fixed time constants or neural localization applicable to all tasks (abstract verified).

### Differences in Motivational Feedback

(Galea et al., 2015, Nat. Neurosci.) separately assessed the learning and retention of error adaptation, reporting that negative feedback promotes acquisition whereas positive feedback improves retention after performance feedback is withdrawn. The research supports that the effect of feedback type is related to the stage of evaluation. Only the abstract was verified here; the full sample, per-group effect sizes, and all conditions were not obtained, so specific feedback intensity or training recommendations are not filled in.

### Fixed Decoders and Neural Population Memory

In a long-term neural prosthetic control study in macaques, Ganguly & Carmena (2009, PLoS Biol.) combined stable primary motor cortex recordings with a fixed decoder. Skilled control was accompanied by relatively stable population activity patterns; altering the neural population or the decoder could temporarily affect control, and a second mapping could be learned. The authors linked these features to motor memory. This is an animal study and cannot prove that all long-term implanted recordings in humans are stable, nor does it mean that all neuronal representations are fixed (abstract verified).

Sadtler et al. (2014, Nature) used an intracortical closed-loop cursor BCI in rhesus macaques, altering the mapping from neural activity to cursor velocity to study the relationship between the structure of intrinsic population activity and learning. The main finding of the original study was that mapping adjustments within the existing manifold are relatively easier to learn; mappings outside the existing activity structure were harder to acquire within the short duration studied. It does not follow that outside-manifold patterns are forever unlearnable, nor are per-animal accuracies or long-term training data filled in that were not obtained in full.

### Controlled Study of BCI Contingent Feedback in Chronic Stroke

The double-blind sham-controlled study of (Ramos-Murguialday et al., 2013, Ann. Neurol.) enrolled 32 patients with chronic stroke and severe hand weakness. Sixteen received arm-orthosis feedback contingent on sensorimotor rhythm desynchronization over the affected hemisphere, and 16 received random feedback; both groups received the same subsequent physical therapy. The abstract reports training of about 17.8 ± 1.4 days and a significant group × time interaction in the combined hand/modified arm Fugl-Meyer score (cFMA), with a reported difference of 3.41 ± 0.563 points, p=0.018. The abstract does not specify next to this figure what the ± denotes statistically, so it is not labeled here as SD or SEM.

This study provides evidence that contingent neural feedback combined with a rehabilitation program is associated with functional improvement, but it did not separately measure all potential mechanisms of motor learning. The results cannot be interpreted as the stronger a single ERD the more learning necessarily occurs, nor are pre–post intervention comparisons treated as validated evidence of all long-term retention and daily-living outcomes.

## Applicability Limits and Uncertainties

- Performance during practice, acquisition speed, delayed retention, and transfer must be separated; assistance enhancement, cues, and fatigue changes can all affect performance.
- Adaptation, sequence learning, new-mapping learning, and improvements in skill precision have different research conventions and cannot substitute for one another.
- Models such as the dual-process model belong to specific theoretical and experimental frameworks; the number of states, parameters, and neural implementation have no uniformly fixed values.
- Explicit and implicit contributions require appropriate manipulation or observation; behavioral error alone cannot uniquely identify them.
- Causal claims linking neural activity changes and plasticity to functional learning require additional evidence; correlation does not equal mechanism.
- When BCI user learning and algorithm learning occur simultaneously, decoder versions, feedback, and assistance conditions must be retained.
- Animal closed-loop learning, healthy-participant experiments, and clinical stroke studies cannot be directly extrapolated as the same effect.
- No training dose, stimulation prescription, or individual rehabilitation plan is set on the basis of the studies in this article.

## Related Nodes

Motor observation: action information and observational training; motor execution: the action ability changed by learning; sensorimotor integration: state estimation and feedback; prediction error and error monitoring: adaptation-related error signals; covariate shift and concept drift: distribution changes in human–machine co-adaptation. Formal independent node paths for motor adaptation, motor imagery, reinforcement learning, and rehabilitation evaluation remain to be verified.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Krakauer et al., 2019, Compr. Physiol. | Krakauer JW, Hadjiosif AM, Xu J, Wong AL, Haith AM. Motor Learning | 9(2):613–663 | https://doi.org/10.1002/cphy.c170043 | Specialist review; publisher abstract verified | Adaptation, sequence learning, skill acquisition, and new-mapping learning; the publisher platform also displays a migrated DOI 10.1002/j.2040-4603.2019.tb00069.x. |
| Kantak & Winstein, 2012, Behav. Brain Res. | Kantak SS, Winstein CJ. Learning–performance distinction and memory processes for motor skills: a focused review and perspective | 228(1):219–231 | https://doi.org/10.1016/j.bbr.2011.11.028 | Review; abstract verified | Distinction between practice performance and delayed retention/transfer. |
| Dayan & Cohen, 2011, Neuron | Dayan E, Cohen LG. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity\|Neuroplasticity]] subserving motor skill learning | 72(3):443–454 | https://doi.org/10.1016/j.neuron.2011.10.008 | Review; abstract verified | Multiscale spatiotemporal plasticity in skill acquisition, consolidation, and retention. |
| Smith et al., 2006, PLoS Biol. | Smith MA, Ghazizadeh A, Shadmehr R. Interacting adaptive processes with different timescales underlie short-term motor learning | 4(6):e179 | https://doi.org/10.1371/journal.pbio.0040179 | Human study and model; abstract verified | Fast and slow adaptation processes and spontaneous recovery after washout. |
| Galea et al., 2015, Nat. Neurosci. | Galea JM, Mallia E, Rothwell J, Diedrichsen J. The dissociable effects of punishment and reward on motor learning | 18(4):597–602 | https://doi.org/10.1038/nn.3956 | Original human study; abstract verified | Different effects of negative feedback on acquisition and positive feedback on retention; limited to the study conditions. |
| Ganguly & Carmena, 2009, PLoS Biol. | Ganguly K, Carmena JM. Emergence of a stable cortical map for neuroprosthetic control | 7(7):e1000153 | https://doi.org/10.1371/journal.pbio.1000153 | Animal closed-loop BCI study; abstract verified | Stable population activity under a fixed decoding mapping and learning of a second mapping. |
| Sadtler et al., 2014, Nature | Sadtler PT et al. Neural constraints on learning | 512(7515):423–426 | https://doi.org/10.1038/nature13665 | Original animal study; abstract and PMC full text and Figure 2 caption verified | Closed-loop cursor mapping and intrinsic-manifold constraints; hour-scale rather than permanent limitation. |
| Ramos-Murguialday et al., 2013, Ann. Neurol. | Ramos-Murguialday A et al. Brain-machine interface in chronic stroke rehabilitation: a controlled study | 74(1):100–108 | https://doi.org/10.1002/ana.23879 | Human double-blind sham-controlled study; full abstract verified | 32 participants, contingent vs. random feedback, cFMA improvement; not a complete validation of long-term retention. |
| Taylor et al., 2014, J. Neurosci. | Taylor JA, Krakauer JW, Ivry RB. Explicit and implicit contributions to learning in a sensorimotor adaptation task | 34(8):3023–3032 | https://doi.org/10.1523/JNEUROSCI.3619-13.2014 | Original human study; bibliographic information verified | Research topic of explicit and implicit contributions; unverified detailed results not cited. |
