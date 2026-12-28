---
publish: true
aliases:
  - Co-adaptive training
  - Coadaptive BCI
  - Mutual learning in BCI
  - Human-machine co-adaptation
title: Co-adaptive Training
description: User skill learning and decoder adaptation in the human–machine loop, feedback and task-difficulty design, dual timescales, evidence of neuroplasticity, training retention, and functional evaluation.
created: 2026-12-19T06:26:15.005Z
---

# Co-adaptive Training

> **One-sentence introduction:** Co-adaptive training (Co-adaptive training) organizes, within the brain–computer interface feedback loop, the user's learning of controllable neural activity patterns and the machine's learning of a decoding mapping suited to the current user, and adjusts the application and feedback as needed, so as to obtain stable, retainable control skills (Vidaurre et al., 2011, Neural Comput; Perdikis et al., 2018, PLoS Biol).

## Quick Understanding

Conventional BCI often first collects training data without real-time feedback, then trains a decoder and puts it into use. When faced with real-time feedback, however, users may adopt different motor-imagery strategies, attentional patterns, or error-correction behaviors, and the original model may not be suitable. At the same time, users themselves need to learn how to modulate brain activity stably, rather than merely being passively classified by the machine.

Co-adaptive training treats the user and the decoder as mutually influencing learners: the algorithm provides interpretable feedback, the user tries to improve the strategy, and the algorithm in turn uses new data to improve the mapping. The application layer can also support skill formation through target difficulty, control assistance, and speed requirements. Its goal is not to change the model without limit, but to establish coordination among usability, machine tracking, and the stability of user learning. A fixed decoder can support skill consolidation; appropriate machine updates can also coexist with neuroplasticity, and the two bodies of evidence are not contradictory (Ganguly & Carmena, 2009, PLoS Biol; Orsborn et al., 2014, Neuron).

## Method Objectives and Applicability Conditions

### Objects, Inputs, and Outputs

- Objects: mainly active-control BCIs, with evidence concentrated in sensorimotor rhythm (SMR)/motor imagery (MI) EEG and intracortical neural cursors. For evoked BCIs such as P300 and SSVEP, training and feedback designs can be adopted, but their learning mechanisms cannot be assumed to be the same as for MI.
- Inputs: neural data, signal quality, the initial decoder, task cues/targets, feedback and assistive-control logs, user strategy and training time, and optionally behavioral outcomes, subjective workload, and long-term follow-up.
- Outputs: the individualized decoder and its versions, the user's skill-learning trajectory, training/task-difficulty configurations, fixed-model probe performance, and evaluations of skill retention and transfer.
- Objective: build a system that the user can control actively, reliably, and continuously; reduce ineffective training and burden, rather than only improving the machine's offline classification rate.
- Boundaries: the online decoder updating node describes machine update rules; semi-supervised and weakly supervised calibration describes the sources of training information; co-adaptive training must focus on user learning and human–machine interaction. Observing only changes in algorithm parameters, or only an immediate increase in accuracy, is insufficient to demonstrate bidirectional adaptation and long-term skill formation.

### Three Levels in Training

| Level | Object of adaptation | Evaluation question |
| --- | --- | --- |
| User level | Neural strategies, attention, feedback understanding, motor skills | Can control improve and be maintained under a fixed mapping? |
| Machine level | Feature selection, classifier, decoding parameters, statistical tracking | Can generalization improve under the same data and supervision budget? |
| Application level | Difficulty, feedback, degree of assistance, command timing | Does it make real tasks more actionable rather than merely automatically completed? |

Perdikis et al. integrated all three levels of learning into long-term MI-BCI training and examined this approach in a Cybathlon game with two users with spinal cord injury (Perdikis et al., 2018, PLoS Biol). The three levels of metrics must be kept separate, because when the application layer provides stronger assistance, game completion rates may rise even if brain-signal discrimination does not improve.

### Prerequisites and User Differences

Users must be able to perceive feedback, understand the task, and attempt modulation within the permitted neural/behavioral states. Participants with severe motor impairment may differ from healthy participants in sensory function, attentional capacity, fatigue, task comprehension, and device comfort. Poor performance during feedback-free calibration does not directly prove a lack of learning ability, nor does it guarantee success in subsequent co-training. The historical literature uses "BCI illiteracy" to describe the phenomenon of failing to achieve adequate control of some BCIs; this concept depends on the task, model, and evaluation protocol and should not be treated as a fixed personal trait or a medical diagnosis (Vidaurre et al., 2011, Neural Comput; Faller et al., 2014, PLoS One).

## Basic Principles

### 1. The Human–Machine Loop and Endogenous Distribution Change

Let $u_t$ be the user's goal, $h_t$ their internal learning/strategy state, $z_t$ observable neural features, $\theta_t$ decoder parameters, and $s_t$ the external task state. A schematic closed loop is

$$
z_t\sim P(\cdot\mid u_t,h_t,s_t),\quad
a_t=f_{\theta_t}(z_t),\quad
s_{t+1}=G(s_t,a_t,\xi_t),
$$

$$
b_t=F(s_{t+1},u_t,a_t),\qquad
h_{t+1}=U_h(h_t,b_t,\ldots),\quad
\theta_{t+1}=U_\theta(\theta_t,z_t,\tilde y_t,\ldots).
$$

$a_t$ is the decoded command, $b_t$ the feedback, $\xi_t$ environmental disturbance, and $\tilde y_t$ the available training reference. $h_t$ is a conceptual latent variable, not a directly measurable index of brain plasticity; the above equations are a general way of organizing closed-loop factors, not a verified physiological learning law.

Because feedback depends on the decoder and controller, machine updates change the distribution of future training samples; user learning also changes the inputs seen by the decoder. Therefore, training multiple algorithms on fixed recordings cannot fully replace closed-loop comparison (Merel et al., 2016, PLoS Comput Biol).

### 2. Timescales of the Two Learners

In a teaching model that assumes the user's strategy can be approximated by differentiable latent parameters, let $J(h,\theta)$ be the loss; joint learning can be shown schematically as

$$
h_{k+1}=h_k-\eta_h\nabla_h J(h_k,\theta_k),
\quad
\theta_{k+1}=\theta_k-\eta_m\nabla_\theta J(h_k,\theta_k).
$$

Real humans are not known gradient-descent algorithms, and the losses of user and machine need not be the same. This simplification only shows that when both sets of parameters change simultaneously, optimizing one side's objective alone does not necessarily guarantee stability of the whole loop.

The joint update can be linearized near a fixed point; defining the local error vector $\delta_k=[\delta h_k^\top,\delta\theta_k^\top]^\top$ gives $\delta_{k+1}\approx M\delta_k$. For a fixed linear system, a spectral radius $\rho(M)<1$ is the condition for local linear asymptotic stability; in a real human–machine loop $M$ is unknown and may change over time, so this condition cannot be used to claim that actual co-learning converges.

Updating the machine too quickly may expose the user to a continuously changing feedback mapping; updating too slowly may leave initial performance too low for the user to obtain meaningful control feedback. The SmoothBatch study observed rapid performance gains with intermediate-timescale updates and retention after updates stopped; the RML study observed faster performance acquisition with step-by-step adaptation in specific animal tasks (Orsborn et al., 2012, IEEE Trans Neural Syst Rehabil Eng; Dangi et al., 2014, Neural Comput). This experimental evidence indicates that timescale is a design variable, not the universal superiority of any one fixed speed.

### 3. Training Mechanisms for EEG SMR/MI

Motor imagery can be accompanied by changes in sensorimotor rhythm power, and typical tasks exploit event-related desynchronization/synchronization (ERD/ERS) in the mu/alpha and beta ranges. Training should select features according to the user's individual frequency bands and spatial distribution, rather than requiring all users to produce the same direction of change or a fixed peak. If the resting baseline power $P_0(f)>0$, a signed relative change is defined as

$$
ERD_{\%}(t,f)=100\frac{P(t,f)-P_0(f)}{P_0(f)} .
$$

Under this convention a power decrease is negative; some papers define ERD as a positive percentage decrease, so the sign convention, frequency band, time window, and baseline must be recorded. A relative change in power is not a neuronal firing rate and does not directly demonstrate that learning has occurred. Fatigue, electromyographic activity, and changes in electrode contact during repeated training can also change power.

Individualized spatial filters and log band power can form discriminative features. Taking a two-class case as an example, with mean difference $\Delta\mu=\mu_1-\mu_0$ and pooled within-class covariance $\Sigma$, the Fisher-type separability is

$$
d_F^2=\Delta\mu^\top\Sigma^{-1}\Delta\mu
$$

It is non-negative and dimensionless when $\Sigma$ is positive definite; high-dimensional small-sample settings require regularization. If a fixed feature transform is used, observing separability and held-out classification rates across training days can provide clues about task-related changes in neural representation, but artifacts, state changes, and selection bias must still be excluded. If feature selection is also continuously updated, increased separability may reflect only algorithm optimization and cannot be attributed directly to user learning.

Vidaurre et al. used a training pipeline that gradually moved from a subject-independent classifier to an individualized model, first performing supervised adaptation and then unsupervised adaptation to track drift; one participant who initially lacked a clear resting SMR peak developed the peak during training and learned to modulate it (Vidaurre et al., 2011, Neural Comput). This is an individual observation and does not prove that all low-performing users share the same mechanism.

### 4. Feedback Information and Credit Assignment

Feedback can be discrete correct/incorrect, continuous cursor position, velocity, a probability bar, sound, or other task-related outcomes. Feedback should allow the user to understand the relationship between the current attempt and the result. If the neural window length is $T_w$, processing delay $T_p$, and device and display delay $T_d$, the total latency from the start of a full-window-based response to display includes at least these components (the specific pipeline and time stamps alter the actual values). End-to-end latency must be measured rather than reporting only classifier computation time.

Temporal mismatch between feedback and neural intent affects credit assignment: users may attribute the outcome of a strategy to a later or earlier action. Excessive smoothing can reduce feedback noise but increases delay. Overly random feedback, frequent remapping, or automatically assisted success can also deprive feedback of diagnostic value. This note does not specify a single optimal feedback delay; its effects must be verified for the task, sensory modality, and control cycle.

Applied feedback can be distinguished at least into:

- Knowledge of results: whether the attempt succeeded and the task duration;
- Knowledge of performance: control direction, interpretable progress of neural features, and so on;
- Assistive feedback: the system deliberately supplies a portion of goal-directed control to improve the initial experience.

These categories are an organizational aid for implementation and do not imply that any one type of feedback has been proven best in all BCIs. The mutual-learning approach of Perdikis et al. emphasizes joint design of the application layer with the user and machine layers (Perdikis et al., 2018, PLoS Biol).

### 5. Assistive Control and Gradual Fading

For continuous control, if $a_{\rm BCI}$ is the neural decoding output and $a_{\rm expert}$ the goal-directed assistive action, one can define

$$
a_t=(1-\gamma_t)a_{\rm BCI,t}+\gamma_t a_{\rm expert,t},\quad 0\le\gamma_t\le1.
$$

The two outputs must share coordinates and units; for discrete commands, probabilistic mixing or task-state gating may be used instead of numerical averaging. At $\gamma=1$ the action is performed entirely by the assistant, and success cannot demonstrate neural control; only $\gamma=0$ is the pure decoding output under this mixture model. Assistive actions may change the states reached and the training data. Merel et al. discuss mixture-of-experts policies and gradually reducing assistance during training within an imitation-learning framework (Merel et al., 2016, PLoS Comput Biol).

Difficulty adjustment can change target size, distance, time limits, the number of available classes, command speed, and so on. The criteria for adjustment should be specified in advance, and independent measurement blocks at fixed difficulty should be retained. Otherwise, a higher success rate as the task becomes easier does not indicate growth in the user's neural skill. Conversely, unchanged accuracy after difficulty increases does not mean no learning occurred.

### 6. Individualized Task Selection and From Cued to Voluntary Control

The severe-motor-impairment study by Faller et al. collected data from three states—left-hand MI, right-hand MI, and eyes-open relaxation—automatically selected the MI task more distinguishable from the non-control state, trained an LDA with individualized band log-power features, and recalibrated periodically. This pipeline reflects a design that first establishes usable simple control and then moves to self-paced tasks (Faller et al., 2014, PLoS One).

Task selection involves multiple comparisons: if the best result is sought and reported in the same data across all candidate tasks, actual performance may be overestimated. Tasks and frequency bands should be selected using training data and confirmed in independent feedback blocks. Not everyone should be fixed to training left- versus right-hand MI; whether strategy changes are permitted must be stated in the record, because a strategy change may be genuine learning or may make old labels inconsistent with neural activity.

In cued tasks, each window is often assumed to belong to a target class; during voluntary use, much of the time may be in a non-control state. Training should introduce idle, cancel, recovery, and selection confirmation states, and evaluate false triggers of spontaneous control separately. Faller et al. obtained different numbers of successful participants in cued and self-paced tasks, indicating that the former cannot be taken as direct evidence of voluntary control.

### 7. Neuroplasticity, Fixed Mapping, and Interference

Intracortical BCIs map neural population activity directly to external behavior, providing manipulable closed-loop conditions for studying learning constraints. Ganguly and Carmena paired relatively stable neuronal populations with a fixed decoder in two macaques and observed that long-term control co-occurred with stable population activity patterns; switching to a new decoder caused reversible performance degradation, and control recovered after restoring the old decoder. The paper also reports that under daily retraining conditions performance was more variable and did not show the same stabilization trend within the corresponding observation period (Ganguly & Carmena, 2009, PLoS Biol, Results, Fig. 7 and Fig. S4).

This study supports the importance of a fixed mapping for skill consolidation, but it does not imply that any online adaptation hinders learning. Orsborn et al. used CLDA under nonstationary recordings and different limb-movement contexts and observed that machine adaptation can coexist with beneficial neuroplasticity, skill retention, and resistance to interference with the original motor network (Orsborn et al., 2014, Neuron). The two studies differ in recording conditions and update objectives; co-adaptation needs to evaluate when to adjust, when to freeze, and whether old skills remain accessible.

### 8. Learning Difficulty Inside and Outside the Neural Manifold

Assume population activity $r\in\mathbb R^m$ is mainly distributed in a low-dimensional subspace $U\in\mathbb R^{m\times q}$ in the initial task, with $U^\top U=I_q$. This can be approximated as

$$
r-\mu=Uz+\epsilon,\quad
v=W(r-\mu),
$$

where $z$ is the low-dimensional activity and $v$ the control output. The projection $P_U=UU^\top$ can distinguish changes inside and outside the original space:

$$
\Delta r_{\parallel}=P_U\Delta r,\quad
\Delta r_{\perp}=(I-P_U)\Delta r.
$$

If the new output required by the task can be achieved by recombining existing population activity patterns, the needed neural changes may be easier to produce; if activity combinations that were previously difficult to generate must be formed, short-term learning may be harder. This is a simplified linear-geometric explanation and does not mean that real neural systems operate only in a fixed linear subspace.

Sadtler et al. changed the BCI mapping in macaques and compared perturbations inside and outside the original neural manifold to study how short-term learning is constrained by population activity structure (Sadtler et al., 2014, Nature). Golub et al. proposed that learning can occur by reassociating existing population activity patterns with motor outputs (Golub et al., 2018, Nat Neurosci); Oby et al. further observed the formation of new activity patterns supporting new control abilities over multi-day training (Oby et al., 2019, PNAS). These studies show that difficulty in the short term does not mean something can never be learned, and that learning may involve both reallocation of existing patterns and formation of new ones; macaque intracortical manifold constraints cannot be converted directly into training durations or therapeutic effects for EEG users.

### 9. Training Stages and Update Strategies

An engineering stage design based on published co-adaptation studies is as follows; it does not represent a unified standard protocol.

| Stage | User task | Machine strategy | Criterion for advancing |
| --- | --- | --- | --- |
| Familiarization and signal check | Understand the task, try strategies, learn the feedback | Channel QC, initial reference | Feedback is interpretable; signal is usable |
| Minimal calibration | A small number of cued tasks | Population model / individual initialization | Independent initial operability |
| Guided co-adaptation | Repeated tasks, explore controllable strategies | Supervised or reliable proxy updates | Sustained improvement at fixed difficulty |
| Increasing autonomy | Reduce cues and assistance, add non-control states | Restricted update scope and weak supervision | Independent idle and intended control |
| Consolidation and retention | Fixed-mapping practice, cross-day follow-up | Frozen or necessary light maintenance | Real skill retention and transfer |

Stages need not have the same length; adjust according to observable performance, fatigue, and user willingness. Stopping criteria must not be determined by final test labels. Model candidates should be checked on independent calibration/validation data before deployment, and historical models should be retained so that gains from machine updates can be distinguished from changes in user ability.

### 10. Attribution Design for Co-Adaptation

Let $P(H_i,D_j,T_k)$ denote task performance when the user is at learning stage $H_i$, decoder version $D_j$, and application configuration $T_k$. In principle, to identify user learning one could compare $P(H_1,D_0,T_0)-P(H_0,D_0,T_0)$; machine improvement could be compared across $D$ at a fixed user state and application condition. But $H$ is an internal state that cannot be directly recovered, and a user who has undergone training cannot be fully restored to a previous state, so this expression illustrates the identification problem rather than a directly computable causal decomposition.

Fixed-mapping probe blocks, retention of old models, independent offline decoding of historical and current recordings, crossover or balanced training schedules, and cross-day retention measurements can provide multiple lines of evidence. Probing with an old decoder changes feedback and user strategy, so order and carryover of adaptation must be controlled. Short-term online improvement, sustained improvement under a fixed mapping, measurable changes in neural representation, and long-term skill retention are complementary evidence.

## Implementation Workflow and Key Parameters

### 1. Pre-Training Preparation

1. Record the target function, user abilities, signal and feedback modalities, task safety boundaries, and acceptable training duration.
2. Confirm hardware and acquisition validity, and select cues, posture, rest arrangements, and input/output interfaces compatible with the user.
3. Define in advance the initial task, signal features, source of the population/historical model, data splits, and training success metrics.
4. Establish evaluation tasks and necessary independent references that do not change with model adaptation; record user experience and prior training.
5. For studies involving motor impairment, specify the study population, nature of the impairment, and functional goals; offline results from healthy users cannot replace actual training evidence for these users.

### 2. Training Run

- First confirm that the user understands the feedback, retain a no-control baseline, and provide interpretable, non-punitive training information.
- Check the initial model and identifiable tasks with brief independent blocks before selecting appropriate individual features.
- Record goals, actual actions, feedback, model version, assistive control, and signal quality block by block, and perform updates according to the permitted supervision.
- Predefine freezing conditions: signal anomalies, user fatigue, unreliable weak labels, rapid performance decline, or control risk.
- Periodically insert probe blocks with fixed mapping and fixed difficulty, so that progress is not measured only by dynamic-model performance during training.
- Gradually reduce cues toward real-use conditions and verify idle false triggers, cancellation, and recovery from failure.
- Re-test old skills, model reuse, and necessary calibration amount across days; save the training log and current individual model at the end.

### 3. Key Parameters

| Parameter | Unit/form | Basis for recording and selection |
| --- | --- | --- |
| Training dose | min, trials, sessions, days | Count rest, effective operating time, and failures |
| Task and feedback | Classes, visual/auditory, etc. | User comprehensibility and controllability |
| End-to-end feedback latency | ms/s | Measure rather than only computing model inference |
| Feedback smoothing and display rate | Window length, Hz | Responsiveness and noise |
| Initial model and supervision | Model version, label budget | Compare source model, individual data, and unlabeled adaptation |
| Update speed and scope | s, trials, parameter layers | Learning stability and drift tracking |
| Degree of assistance | 0–1 or an explicit policy | Save raw decoding output; withdraw or annotate during fixed probes |
| Difficulty | Target size, time limit, number of classes | Adjustment rules predefined; independent fixed-difficulty evaluation |
| Neural features and reference | Hz, spatial filter, baseline | Examine learning under the same reference |
| Freeze/rollback | State and conditions | Loss of control, data anomalies, and user choice |
| Retention and transfer intervals | Hours, days, sessions | Follow-up predefined by task; report incomplete cases |

The above are implementation and recording recommendations, not a fixed configuration uniformly validated in the literature. The 24 min of training, less than 5 min of initial feedback, and two-electrode control configuration in the 2014 study by Faller et al. belong to a specific experiment and cannot serve as default parameters for all tasks.

## Performance Evaluation and Quality Control

### 1. Measure User Skill, Machine, and Application Separately

| Level | Recommended metrics |
| --- | --- |
| User | Independent control at fixed model/difficulty, learning curves, cross-day retention, strategy transfer, subjective workload |
| Machine | True held-out classification/regression metrics, calibration sample cost, update stability, negative transfer |
| Application | Success rate, task duration, control throughput, error correction and false triggers, degree of assistance |
| Neural | Task features, spatiotemporal distribution, and repeatability under a fixed reference, with non-neural confounds controlled |

For the success rate $p=n_{\rm succ}/n$, the counting of timeouts, cancellations, incomplete trials, and assisted actions must be predefined. Learning curves can report improvement per unit of effective training time, $\Delta U/\Delta t$, but cannot be interpreted directly if difficulty differs before and after. The time to reach criterion should include those who never reach it, avoiding reporting only successful participants.

For retention, $U_{\rm retention}-U_{\rm end}$ can be computed under the same evaluation conditions; if recalibration, task-configuration changes, or continued user practice occurred in between, this should be recorded faithfully. Retention does not mean absence of drift, still less stopping all support.

### 2. Independent Controls

- User practice + fixed decoder.
- User practice + periodic adaptation.
- User practice + continuous adaptation.
- The same adaptation algorithm but different feedback or application adjustments.
- Where ethically and operationally feasible, arrange fixed difficulty, equal dose, balanced order, or independent-group controls.

Not every study can include all controls simultaneously. User learning often has irreversible or persistent effects, so simple crossover designs are subject to carryover; independent groups or appropriate longitudinal analyses should be chosen according to the research question. Report per-participant results and confidence intervals; a large number of repeated trials must not be treated as a large number of independent participants.

### 3. Neural Evidence and Confounds

ERD/ERS, between-class separation, topology, and spectrum should be examined under fixed features and reference; eye movements, EMG, movement, and electrode changes must be controlled to avoid mistaking non-neural control skills for neuroplasticity. Intracortical studies need to distinguish changes in tuning of the same recorded units from replacement of units. Low-dimensional visualization changes or correlations in neural activity alone are insufficient to prove the causal mechanism of new skill formation; experiments with mapping perturbations and behavioral controls provide stronger evidence (Sadtler et al., 2014, Nature; Oby et al., 2019, PNAS).

### 4. Real-World Use and Fatigue

Active-control and non-control periods should be evaluated separately, recording spontaneous use, erroneous actions, rejections, recovery time, and success in real device operation. For training burden, record rest, dropouts, and user subjective evaluations; speed must not be reported only for the smoothest continuous segments. Rehabilitation applications additionally require appropriate clinical functional scales, long-term follow-up, and suitable controls; improved BCI skill is not equivalent to neurological rehabilitation efficacy.

## Relationship to Brain–Computer Interfaces

Co-adaptation is an approach in closed-loop BCI that organizes algorithm adaptation and user training together. For MI, the machine can optimize individual frequency bands and decision boundaries while the user learns to produce identifiable rhythm changes; for intracortical control, the user can reorganize population activity to fit the external decoding mapping. Application-layer assistance, feedback, and rejection jointly affect whether the user can form stable operating skills.

Long-term operation does not require the model to remain unchanged forever: when recording conditions change, the observation mapping may have to be updated; however, priority should be given to preserving the control coordinates already mastered by the user. Cross-session feature alignment can preserve historical output mappings when neural observations change, and online decoder updating can handle residual mismatch. The specific benefits of these methods must be verified for the task in independent experiments.

## Representative Studies and Reproduction Information

### Vidaurre et al.: From a Population Model to an Individual Model (Vidaurre et al., 2011, Neural Comput)

Eleven volunteers underwent SMR-BCI co-adaptation, with supervised adaptation initially and unsupervised tracking later, and continuous feedback. The abstract reports that six participants (including one novice) achieved good performance within 3–6 min, and that a participant who was initially difficult to control gained significant control in less than 60 min. One individual without a clear resting SMR peak later developed and learned to modulate this feature. The specific "good performance" threshold and all operating parameters were not verified and cannot be extrapolated as a universal training duration.

### Faller et al.: Users with Severe Motor Impairment (Faller et al., 2014, PLoS One)

- Population: 22 participants with severe motor impairment, 20 of whom had not previously used a BCI.
- Tasks: left/right-hand MI and eyes-open relaxation; three bipolar electrode pairs were used for screening, selecting the more distinguishable task and the non-control state.
- Method: after less than 5 min of automatic calibration, visual feedback was provided; trial anomaly detection, automatic selection of log band power, and LDA training were applied, with periodic recalibration continuing.
- Results: during 24 min of cued training, 18/22 participants performed significantly above chance (at the paper's p=0.01 criterion); in subsequent self-paced training, 11/20 reached this criterion.
- Limitations: the denominators differ between the two stages; performing significantly above chance does not mean an assistive device is usable in daily life. No randomized control supports clinical efficacy for the whole population.
- Reproduction: the paper's Methods and Conclusions are open; data, code, and per-participant statistics were not recomputed.

### Ganguly and Carmena: Fixed Decoder and Skill Consolidation (Ganguly & Carmena, 2009, PLoS Biol)

Two macaques learned intracortical control under recording conditions lasting up to about 19 days. A fixed decoder and stable population recordings favored the formation of cortical activity patterns that could be repeatedly accessed; changing the decoder impaired existing control, and performance recovered after restoring the old model. The open full text, Fig. 7 and Fig. S4, provides comparisons of perturbation and daily retraining; this evidence does not mean adaptive algorithms are generally harmful.

### SmoothBatch, RML, and Neuroplasticity (Orsborn et al., 2012, IEEE Trans Neural Syst Rehabil Eng; Dangi et al., 2014, Neural Comput; Orsborn et al., 2014, Neuron)

SmoothBatch compared different initializations and intermediate-timescale updates in one nonhuman primate, with performance retained after adaptation stopped; RML showed faster performance acquisition in three macaques; the 2014 Neuron study further reported that CLDA coexisted with skill retention and beneficial plasticity. The animals, tasks, and result conventions of the three papers cannot be spliced into a single unified experiment. The detailed recursive parameter mechanisms are covered by the online decoder updating node.

### Neural Manifold Constraints and Long-Term Learning (Sadtler et al., 2014, Nature; Golub et al., 2018, Nat Neurosci; Oby et al., 2019, PNAS)

Three studies used animal intracortical BCIs to investigate short- and long-term neural population learning, providing evidence for manifold constraints, reassociation of existing patterns, and formation of new activity patterns over multiple days, respectively. Their importance lies in understanding how machine mappings constrain the behaviors a user can realize, not in providing a uniform training dose for clinical users. At present only formally published abstracts and part of the full texts have been verified, and specific effect sizes are not added.

### Perdikis et al.: Longitudinal Mutual Learning in Cybathlon (Perdikis et al., 2018, PLoS Biol)

Two users with chronic spinal cord injury controlled virtual competition game characters through long-term mutual-learning training. The paper provides learning-related evidence at the application, BCI-output, and EEG levels and observed control performance in an actual competition and under adverse conditions. Raw EEG and competition logs are available at https://doi.org/10.5281/zenodo.841764 (the paper's Data Availability statement). With a sample of two, general efficacy cannot be estimated from competition results; raw data were not downloaded or analyzed in this round.

### Schwarz et al.: Comparison of Supervision Approaches (Schwarz et al., 2019, Med Biol Eng Comput)

Two groups of ten each compared supervised and semi-supervised retraining in MI co-adaptation. The abstract reports a non-significant difference (p > 0.05), which does not mean the two training methods were verified as non-inferior. The study supports the feasibility of reducing label burden and cannot directly determine that the user learning mechanisms are identical.

## Applicability Limits and Failure Conditions

| Situation | Risk and direction of handling |
| --- | --- |
| Initial decoder too weak | Feedback hard to interpret; establish minimal reliable calibration or limited assistance |
| Model changes drastically and continuously | User cannot consolidate the mapping; restrict updates, use fixed probes and freezing |
| Training pursues only machine accuracy | Active neural control and user experience ignored; independent user evaluation |
| Assistance or difficulty changes mask failure | Save pure decoding output and fixed-configuration controls |
| Strategy changes treated as noise | Valid new skills may be removed; examine behavioral and neural evidence |
| EEG covaries with non-neural activity | Fabricated learning metrics; independent signal quality and physiological control |
| Long-term burden and fatigue | Performance decline, dropout bias; report failures and rest |
| Cued tasks succeed but voluntary control fails | Non-control states and true intent mismatch; independent verification |
| Fixed-model skill retained only in the training environment | Limited generalization; test new tasks or real environments |
| Training effects interpreted as rehabilitation | Missing evidence of clinical effect; independent clinical studies required |

This node has organized evidence from published original-paper abstracts, partially open full texts, and data-availability statements. The two-learner dynamics and control-mixture formulas are explicitly labeled mechanistic illustrations, not established equations of human neural learning. Raw data were not reproduced, and figure-by-figure effect sizes and long-term clinical functional outcomes were not verified for all studies; `draft` is retained pending human review.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Vidaurre et al., 2011, Neural Comput | Vidaurre C, Sannelli C, Müller KR, Blankertz B. Machine-learning-based coadaptive calibration for brain-computer interfaces. | 23(3):791–816 | https://doi.org/10.1162/NECO\_a\_00089 | Original research | Abstract: 11 participants, adaptation stages, and individual SMR observations. |
| Perdikis et al., 2018, PLoS Biol | Perdikis S, Tonin L, Saeedi S, Schneider C, Millán JDR. The Cybathlon BCI race: Successful longitudinal mutual learning with two tetraplegic users. | 16(5):e2003787 | https://doi.org/10.1371/journal.pbio.2003787 ; https://doi.org/10.5281/zenodo.841764 | Human longitudinal study | Open abstract and Data Availability: three-level mutual learning, two users, data entry point. |
| Ganguly & Carmena, 2009, PLoS Biol | Ganguly K, Carmena JM. Emergence of a stable cortical map for neuroprosthetic control. | 7(7):e1000153 | https://doi.org/10.1371/journal.pbio.1000153 | Animal closed-loop study | Open Results, Fig. 7/S4, Discussion: fixed mapping, perturbation, and retraining. |
| Orsborn et al., 2014, Neuron | Orsborn AL et al. Closed-loop decoder adaptation shapes neural plasticity for skillful neuroprosthetic control. | 82(6):1380–1393 | https://doi.org/10.1016/j.neuron.2014.04.048 | Animal closed-loop study | Published abstract: machine adaptation and plasticity, skill retention. |
| Faller et al., 2014, PLoS One | Faller J, Scherer R, Costa U, Opisso E, Medina J, Müller-Putz GR. A co-adaptive brain-computer interface for end users with severe motor impairment. | 9(7):e101168 | https://doi.org/10.1371/journal.pone.0101168 | Original human study | Public abstract and full-text excerpts: 22 participants, cued and self-paced results. |
| Merel et al., 2016, PLoS Comput Biol | Merel J, Carlson D, Paninski L, Cunningham JP. Neuroprosthetic Decoder Training as Imitation Learning. | 12(5):e1004948 | https://doi.org/10.1371/journal.pcbi.1004948 | Theory and simulation | Open Results: closed-loop samples, expert proxy, and assistive control. |
| Orsborn et al., 2012, IEEE Trans Neural Syst Rehabil Eng | Orsborn AL, Dangi S, Moorman HG, Carmena JM. Closed-loop decoder adaptation on intermediate time-scales facilitates rapid BMI performance improvements independent of decoder initialization conditions. | 20(4):468–477 | https://doi.org/10.1109/TNSRE.2012.2185066 | Animal closed-loop study | Abstract: SmoothBatch timescale and performance after updates stopped. |
| Dangi et al., 2014, Neural Comput | Dangi S et al. Continuous closed-loop decoder adaptation with a recursive maximum likelihood algorithm allows for rapid performance acquisition in brain-machine interfaces. | 26(9):1811–1839 | https://doi.org/10.1162/NECO\_a\_00632 | Animal closed-loop study | Abstract: three macaques, continuous updating and comparisons. |
| Sadtler et al., 2014, Nature | Sadtler PT et al. Neural constraints on learning. | 512:423–426 | https://doi.org/10.1038/nature13665 | Original animal study | Published bibliographic record and abstract: neural population activity constrains learning; effect sizes not recomputed. |
| Golub et al., 2018, Nat Neurosci | Golub MD et al. Learning by neural reassociation. | 21:607–616 | https://doi.org/10.1038/s41593-018-0095-3 | Original animal study | Publication entry: neural pattern reassociation mechanism; detailed results pending full-text check. |
| Oby et al., 2019, PNAS | Oby ER et al. New neural activity patterns emerge with long-term learning. | 116(30):15210–15215 | https://doi.org/10.1073/pnas.1820296116 | Original animal study | Published abstract and Significance: multi-day new population patterns and behavior. |
| Schwarz et al., 2019, Med Biol Eng Comput | Schwarz A, Brandstetter J, Pereira J, Müller-Putz GR. Direct comparison of supervised and semi-supervised retraining approaches for co-adaptive BCIs. | 57(11):2347–2357 | https://doi.org/10.1007/s11517-019-02047-1 | Human comparative study | Abstract: two groups of ten each, difference not significant. |
