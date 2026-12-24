---
publish: true
type: method
title: Neurofeedback Training Paradigm
description: A closed-loop training approach that uses real-time feedback of neural activity to promote self-regulation, covering target variables, signal processing, reinforcement rules, feedback latency, control designs, learning and transfer, and the boundaries of clinical evidence.
aliases:
- Neurofeedback training paradigm
- Neurofeedback training
- NFB
- NFT
- Neurobiofeedback training
review_status: needs_review
agent: GPT-6.2
---

# Neurofeedback Training Paradigm

> **In one sentence:** [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] training (NFT) feeds a target variable computed from a participant's neural activity back to that participant in real time or by stage, enabling them to learn to regulate it; independent experiments then test whether regulation transfers to feedback-free settings and produces behavioral or clinical benefits (Sitaram et al., 2017, Nat Rev Neurosci; Ros et al., 2020, Brain).

## Quick understanding

Researchers first define the neural variable they want the participant to regulate, for example the frequency-band power of the EEG in a specific brain region, or the blood-oxygen-level-dependent signal measured by functional magnetic resonance imaging in a designated brain region. The acquisition system continuously estimates this variable and maps it onto perceivable feedback. The participant tries to change it using prescribed mental strategies or through self-directed exploration, and receives feedback related to their current neural activity.

A rising score on the training interface may arise from genuine neural regulation, but also from relaxed thresholds, natural state changes, signal artifacts, practice effects, or non-specific intervention factors. Therefore, whether training has succeeded cannot be judged from the number of interface rewards alone. At least three questions must be examined separately: does the target neural variable change; can regulation still be performed after feedback is removed; and do independent behavioral or clinical measures improve? Neural regulation and clinical efficacy do not necessarily occur together (Ros et al., 2020, Brain; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group, 2021, J Am Acad Child Adolesc Psychiatry).

## Methodological goals and applicable conditions

### 1. The minimal definition of neurofeedback and neighboring methods

| Method | Information and target in the loop | Relationship to neurofeedback training |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] | Feeds a measured neural variable or a transformed value back to the participant to promote regulation | The core of this node |
| Peripheral biofeedback | Feeds peripheral physiological variables such as electromyography, heart rate, and skin conductance back to the participant | Can serve as a control or a combined intervention; not all biofeedback is neurofeedback |
| Active BCI | Maps neural activity to device commands to accomplish external operational tasks | Neural-control learning can overlap with neurofeedback, but the ultimate goal may be functional control |
| Passive BCI | Estimates states from neural activity during natural tasks | Does not automatically constitute neurofeedback training if no regulation target and related feedback are provided to the user |
| Closed-loop neuromodulation | Adjusts external stimulation according to detected signals | External stimulation can directly change neural activity; it is not equivalent to the participant learning self-regulation |
| Conventional cognitive training | Provides feedback based on task accuracy or speed | If the feedback has no correspondence to the target neural variable, it is not target-specific neurofeedback |

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] can use different recording techniques and explicit or implicit learning strategies. Participants need not be able to describe directly how they regulate a neural variable, nor is the feedback interface required to display the raw EEG waveform; however, the experiment must specify how neural data contribute to feedback generation and what regulatory capability the training is intended to develop (Sitaram et al., 2017, Nat Rev Neurosci).

### 2. Research objectives and their evidence hierarchy

| Level | Core question | Minimum basis for evaluation |
| --- | --- | --- |
| Technical feasibility | Can neural features be extracted and fed back stably? | The signal, quality, latency, and coverage actually displayed |
| Online regulation | Does the target variable change in the designated direction during feedback? | Raw or standardized target features and a matched baseline |
| Training learning | Does regulation strengthen over the course of training? | Within-session and across-session changes, fixed-scale comparisons |
| Specific learning | Does the change exceed control conditions and non-specific factors? | Controls matched to the research question, artifact control |
| Transfer | Can regulation still be performed on demand after feedback is removed? | A no-feedback transfer task |
| Retention | Can regulation or behavioral change be maintained after training ends? | Follow-up at prespecified time points |
| Functional effect | Does it improve a specified behavior or clinical outcome? | Independent behavioral tasks, clinical endpoints, and appropriate controls |

This is not a formal evidence-grading classification but a layering of endpoints in neurofeedback experiments. The CRED-nf consensus of Ros et al. requires reporting the actual feedback variable, neural regulation, training process, and behavioral outcomes, and emphasizes control-group design, preregistration, and reporting transparency (Ros et al., 2020, Brain).

### 3. Inputs, outputs, and necessary conditions

- Input: an explicitly chosen neural recording, such as electroencephalography (EEG), real-time functional MRI (rtfMRI), functional near-infrared spectroscopy (fNIRS), or another appropriate neural measurement.
- Feedback target: a traceable frequency band, amplitude, power ratio, region-of-interest signal, functional connectivity, or multivariate pattern.
- Intervention operations: a defined direction of regulation, baseline, feedback mapping, reinforcement conditions, training task, and strategy instructions.
- Output: the actual feedback sequence, target neural variable, user regulation performance, and independent endpoints.
- Prerequisites: the neural information needed for feedback can be obtained on the declared time scale; signal quality, feedback discriminability, and the scientific rationale for the target variable have been checked; risks and control conditions comply with research ethics.

The mere existence of average EEG differences in a disease group is insufficient to prove that training that frequency band will improve symptoms. Observational associations, regulability, and the effect of interventions that change the variable require different kinds of evidence.

## Basic principles

### 1. Information flow in the neurofeedback loop

Let $x_t$ be the raw neural data, $m_t$ a quality mask, $z_t=\phi(x_{[t-W,t]})$ the target feature computed from a history window, $b_t$ a baseline or reference value, $q_t$ the internal feedback score, and $F_t$ the feedback actually presented to the participant. The general form can be written as

$$
z_t=\phi(x_{[t-W,t]}),\qquad
q_t=g(z_t,b_t,m_t;\eta_t),
$$

$$
F_t=\mathcal H(q_t).
$$

$W$ is the analysis-window length, $\eta_t$ contains the threshold, normalization, display scale, and smoothing parameters, and $\mathcal H$ is the feedback-presentation function. After perceiving $F_t$, the participant may change their mental strategy, attentional state, or other behavior, thereby affecting subsequent neural activity. During training, $\eta_t$ may also be updated according to an adaptation rule.

This representation is abstracted from the real-time measurement and presentation process of neurofeedback; it is not a specific physiological learning model (Sitaram et al., 2017, Nat Rev Neurosci; Ros et al., 2020, Brain). It is important to distinguish:

- the actual neural target value $z_t$;
- the score $q_t$ after baseline and threshold transformation;
- the $F_t$ actually presented on the screen or device;
- the rewards and subjective experience obtained by the participant;
- behavioral outcomes outside training.

If only the displayed score is saved, without the raw target value, baseline, and mapping parameters, it will be difficult to determine whether score changes come from neural changes or algorithmic changes.

### 2. Learning mechanisms and the boundaries of scientific explanation

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] studies often explain neural changes during training in terms of operant conditioning, reinforcement learning, attention and strategy control, and feedback-related plasticity. Sitaram et al.'s review notes that learning self-regulation can involve multiple neural mechanisms, and that the mechanisms are not identical across techniques, targets, and tasks (Sitaram et al., 2017, Nat Rev Neurosci).

From an engineering perspective, if the target direction of regulation is $d\in\{+1,-1\}$, one can define a regulation error or reward:

$$
R_t=\mathbf1[d(z_t-b_t)\ge\theta],
$$

where $d=+1$ means increasing the target variable, $d=-1$ means decreasing it, and $\theta$ is the success threshold on the chosen scale. Participants can perceive outcomes related to their own neural activity and explore strategies to improve the success rate in subsequent operations. This expression merely represents the feedback dependency; it is not equivalent to having identified a reinforcement-learning algorithm in the brain, nor does it prove that actual regulation is accomplished through one particular synaptic mechanism.

Changes in real experiments may also be influenced by the target instructions themselves, practice of mental strategies, expectation, therapeutic contact, retesting, and natural fluctuations. CRED-nf discusses specific and non-specific mechanisms in neurofeedback and requires collecting information related to controls. Attribution to target-specific neurofeedback requires experimental designs that can distinguish these explanations (Ros et al., 2020, Brain; Sorger et al., 2019, NeuroImage).

### 3. Target variables for EEG neurofeedback

#### 3.1 Band power and amplitude

Let an EEG channel $x[n]$ be band-pass filtered as specified to give $x_B[n]$; one definition of mean-square power is

$$
P_B[n]=\frac1M\sum_{j=0}^{M-1}x_B[n-j]^2,
$$

where $M$ is the number of analysis samples. With the input measured in µV, power is in µV². The root-mean-square amplitude is $\sqrt{P_B}$, in µV. If the magnitude of the analytic signal is used as the narrow-band envelope, this can be formalized as

$$
A_B(t)=|x_B(t)+i\mathcal H_{\mathrm{Hilbert}}\{x_B(t)\}|.
$$

An ideal Hilbert transform is non-causal; real-time estimation must use a realizable causal approximation or an explicit buffering delay. Narrow-band envelopes, mean-square power, and spectral integration can all describe band activity, but their computational scales, temporal responses, and amplitude definitions differ. Amplitude reported in µV cannot be compared directly with power reported in µV².

Individualized alpha feedback can determine the individual alpha peak frequency from the baseline spectrum and select the target range accordingly; fixed-band feedback uses the same frequency limits for all participants. Zoefel et al. used individually determined upper-alpha band training, and Belinskaia et al. used individualized parietal alpha envelope feedback. Whether individualized bands are re-estimated at each session and whether a fixed reference is used are experimental parameters that must be registered (Zoefel et al., 2011, NeuroImage; Belinskaia et al., 2020, J Neural Eng).

#### 3.2 Band ratios and multiple reward conditions

For the theta/beta power ratio (TBR):

$$
TBR=\frac{P_\theta}{P_\beta}.
$$

The numerator and denominator must use consistent power scales, and the denominator must be nonzero. A decrease in the ratio can result from reduced theta power, increased beta power, or both, so it is advisable to report both components and their data quality. For extremely small denominators, invalidity, regularization, or other handling should be predefined; using $\epsilon$ smoothing changes the metric definition and must be stated explicitly.

In some training protocols, reward requires the theta, beta, and artifact conditions to be satisfied simultaneously. For example:

$$
R_t=\mathbf1[P_{\theta,t}\le a_t,\ 
P_{\beta,t}\ge b_t,\ m_t=1].
$$

This differs from comparing TBR directly against a threshold; the actual program must be consulted to determine which quantity controls the reward. The [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group's ADHD randomized trial used a configuration that decreased theta, increased beta, and monitored global and electromyographic activity, illustrating that replication must preserve multiple feedback conditions rather than record only a single label of "TBR training" ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group, 2021, J Am Acad Child Adolesc Psychiatry).

#### 3.3 Sensorimotor rhythm regulation

In motor-imagery training, event-related desynchronization (ERD) or synchronization (ERS) can be computed relative to rest or a pre-task baseline. Using a relative power-change definition:

$$
\Delta P_{\%}=100\frac{P_{\mathrm{task}}-P_{\mathrm{base}}}{P_{\mathrm{base}}}.
$$

A decrease in power corresponds to a negative value. Another common formulation defines ERD as $100(P_{\mathrm{base}}-P_{\mathrm{task}})/P_{\mathrm{base}}$, in which case desynchronization is positive. Both sign conventions can express the same change, but they must be specified. If the neurofeedback goal is to enhance ERD under a specified motor-imagery condition, the hemisphere, muscle group, affected side, frequency band, and reference state should also be stated.

Pichiorri et al. added BCI feedback to motor-imagery practice in patients with stroke and reported changes in sensorimotor alpha and beta desynchronization after training together with functional improvement. This evidence supports the research value under the specified clinical and task conditions; it is not proof that any movement-related rhythm change has a rehabilitative effect (Pichiorri et al., 2015, Ann Neurol).

### 4. Hemodynamic neurofeedback

#### 4.1 Real-time functional MRI (rtfMRI)

Functional magnetic resonance imaging often uses the blood-oxygen-level-dependent (BOLD) signal to indirectly characterize hemodynamic changes associated with neural activity. The mean signal in a designated region of interest (ROI) can be defined as

$$
S_t=\frac1{|\mathcal R|}\sum_{v\in\mathcal R}I_v(t),
$$

where $\mathcal R$ is the set of ROI voxels and $I_v(t)$ is the preprocessed voxel signal. One form of percent signal change is

$$
PSC_t=100\frac{S_t-S_{\mathrm{ref}}}{S_{\mathrm{ref}}}.
$$

The reference $S_{\mathrm{ref}}$ can be estimated from a specified rest interval or another predefined state; real studies may also use a contrast ROI, a dynamic baseline, an online general linear model (GLM), or a multivariate pattern score. The baseline-computation method, head-motion correction, spatial registration, and processing latency must all be recorded.

Mean BOLD change in an ROI is not a direct measure of neuronal firing; it is influenced by the hemodynamic response, respiration, cardiovascular factors, and movement. Even if feedback is updated immediately after each scan volume arrives, a physiological response delay remains (Sulzer et al., 2013, NeuroImage). Young et al.'s use of an amygdala ROI in a depression study is a concrete instance of feedback from a target brain region (Young et al., 2017, Am J Psychiatry).

#### 4.2 Functional near-infrared spectroscopy (fNIRS)

fNIRS estimates changes in oxygenated and deoxygenated hemoglobin concentrations from changes in near-infrared light absorption. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] can use the concentration change in a brain region or a combination of channels, or its value relative to baseline, task contrast, and model-based estimates. If $H_{c,t}$ denotes the change of the specified hemoglobin in channel $c$, weighted-channel feedback can be described by

$$
z_t=\sum_{c=1}^Cw_c(H_{c,t}-\bar H_{c,\mathrm{base}})
$$

with explicitly defined weights $w_c$. Concentration changes are usually reported in the concentration or concentration-times-distance convention used by the system; the device and optical-path handling must be confirmed, and values must not be uniformly converted to absolute concentrations without verification.

Like BOLD, fNIRS reflects hemodynamic-related activity, has a physiological response lag, and can be affected by scalp blood flow and systemic physiology. Mihara et al. used near-infrared-recorded hemoglobin signals to provide feedback in a motor-imagery study with patients who had stroke (Mihara et al., 2013, Stroke). This node does not equate fNIRS signal values directly with neuronal activity amplitude.

### 5. Baseline, normalization, and feedback scale

For a neural variable $z_t$, let the mean and standard deviation of an independent reference state be $\mu_B,\sigma_B$. Common standardizations include

$$
z^{(Z)}_t=\frac{z_t-\mu_B}{\sigma_B},
\qquad
z^{(\%)}_t=100\frac{z_t-\mu_B}{\mu_B}.
$$

The former is a dimensionless standardized score and requires $\sigma_B>0$; the latter requires $\mu_B$ to be on an appropriate ratio scale and nonzero. For signed quantities such as ERP amplitudes, percent change should not be used without judgment.

| Baseline type | Function | Risks and documentation requirements |
| --- | --- | --- |
| Fixed pretraining baseline | Unifies the scale during training | Cannot automatically adapt to across-day drift |
| Per-session baseline | Adapts to the signal distribution of the day | May mask long-term post-training baseline changes |
| Per-block rest baseline | Compares current regulation with rest | Rest may also be affected by the preceding training block |
| Rolling baseline | Adapts to slow changes | May renormalize sustained successful neural change to zero |
| Population reference | Compares with a specified reference group | The reference group, measurement conditions, and target applicability require independent validation |

If training is renormalized every day, identical interface standardized scores do not imply identical absolute neural states. It is advisable to store both the unnormalized neural variable and the analysis results under a fixed reference. CRED-nf requires reporting the baseline or contrast condition and the units of the target variable (Ros et al., 2020, Brain).

### 6. Continuous feedback, threshold feedback, and reinforcement schedules

Continuous proportional feedback can be written as

$$
F_t=\operatorname{clip}_{[0,1]}
\left(\frac{d(z_t-b_t)-L}{U-L}\right),\quad U>L,
$$

where $L,U$ are the lower and upper bounds of the feedback display scale. The output is a display value from 0 to 1 that can be mapped to height, brightness, or sound changes. After saturation, further changes in the neural value will not change the display; the saturation proportion should be recorded so that participants are not left unable to distinguish change for long periods.

Binary feedback can give a success cue depending on whether a threshold is crossed; periodic feedback can display average performance after a regulation block; hybrid approaches can provide a continuous signal and discrete rewards simultaneously. CRED-nf requires stating whether feedback is continuous or intermittent, proportional or binary, the rationale for the reinforcement schedule, and the actual amount of reward (Ros et al., 2020, Brain).

For an adaptive threshold, one can construct a rule based on a target success proportion $p^*$. Let the direction-aligned feature of the previous training block be $u_t=d(z_t-b)$, with empirical distribution $\widehat F$; one may then choose

$$
\theta_{\mathrm{next}}=\widehat F^{-1}(1-p^*).
$$

For example, to have about 60% of samples in the previous block's distribution meet the reward condition, the next block's threshold can be set at its 40th percentile; repeated discrete values, distribution drift, and quality masks will make the actual proportion differ. This expression is a checkable illustration of adaptation, not a universally recommended success rate for neurofeedback.

**Interpretation risk of threshold adaptation:** If the threshold is continually set from recent data so that reward probability stays near a fixed level, the number of rewards can remain constant while absolute brain activity has changed markedly; likewise, relaxing the threshold can produce more rewards without improvement of the neural target. Therefore training learning cannot be judged from the reward proportion under an adaptive threshold alone.

### 7. Feedback latency and temporal association

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] latency comprises signal acquisition, feature estimation, transmission, computation, smoothing, display, and physiological response. At least three quantities should be distinguished:

1. Feedback update period: the time between adjacent outputs.
2. Effective feature time: which segment of historical activity the current output mainly reflects.
3. End-to-end feedback latency: the time from a change in the reference signal to the actual appearance of feedback; the definition must be consistent with the measurement method.

For example, a 1-second sliding average updated every 100 ms gives an update rate of 10 Hz, but a newly occurring change gradually enters the whole window; 100 ms cannot be interpreted as the full response latency. For a linear-phase causal finite impulse response (FIR) filter of length $N$, the group delay is

$$
\tau_{\mathrm{FIR}}=\frac{N-1}{2f_s}.
$$

If $N=101$ and $f_s=250$ Hz, the ideal linear-phase group delay is 200 ms. Narrow-band envelope estimation, other filters, and nonlinear processing have different delays, and this formula cannot be applied directly to them.

Belinskaia et al. compared parietal alpha feedback conditions with an additional 250 ms or 500 ms delay on top of the system's base latency, and observed that the time course of alpha changes during training and afterwards depended on feedback delay. This shows that feedback latency itself can change experimental results; that study addressed a specific EEG target and feedback design and cannot establish a unified millisecond threshold for all neurofeedback.

The latency of hemodynamic feedback also includes the physiological process from neural activity to an observable blood-flow response. rtfMRI can present feedback continuously or intermittently after a block; the specific method should be validated against the target variable, noise, and strategy requirements, and the fast-feedback standards of EEG cannot be generalized directly to BOLD or fNIRS (Sulzer et al., 2013, NeuroImage).

## Implementation workflow and key parameters

### 1. Target selection and preregistration

First determine the research purpose: to verify that a target neural variable is regulable, to study mechanisms of regulation, to improve cognitive behavior, or to evaluate a clinical rehabilitation intervention. For each purpose, specify the primary endpoint, the smallest meaningful effect, the sample-size rationale, the type of control, and the analysis plan.

The choice of target variable should answer:

- Why choose this frequency band, brain region, or multivariate pattern?
- Is there independent evidence that it is related to the behavior or disorder under study?
- Can it be estimated stably on the actual feedback time scale?
- Why is the direction of regulation set to increase, decrease, or regulate toward a target range?
- Are there sufficient artifact controls and independent evaluation approaches?

One should not first collect many frequency bands, brain regions, and behavioral outcomes and then select the quantity that changed significantly as an after-the-fact "prespecified target." CRED-nf explicitly includes preregistration and sample-size justification among experimental design requirements (Ros et al., 2020, Brain, Items 1a–1b).

### 2. Calibration and localization

EEG neurofeedback requires recording electrode positions, reference electrode, sampling rate, analog and digital filtering, quality rules, and target band; rtfMRI requires recording the ROI definition method and the acquisition and processing configuration; fNIRS requires recording probe positions, channels, wavelengths, hemoglobin variables, and optical-path/handling methods.

Selection of an individualized target can be completed in an independent localization or baseline recording. If the same post-training data are used to reselect the electrode or ROI showing the most improvement, and the learning effect at that location is then reported, a selection bias is created. Localization data, target-determination rules, all exclusion reasons, and versions should be preserved.

It should also be checked whether participants can perceive the visual, auditory, or other form of feedback and whether they understand the task instructions. rtfMRI training in particular needs to explain feedback delay and signal noise, otherwise users may change strategies frequently, leading to erroneous judgments about the target response (Sulzer et al., 2013, NeuroImage).

### 3. Training tasks and session organization

| Stage | Task requirement | Data to record |
| --- | --- | --- |
| Pretraining baseline | A specified rest or neutral task, with no target-related feedback presented | Absolute target values, quality, and behavioral baseline |
| No-feedback regulation pretest | Attempt regulation using the prescribed strategy | Regulation ability before training |
| Feedback familiarization | Understand the feedback, operation, and pause rules | Task comprehension, actual display, and discomfort |
| Feedback training block | Practice the specified regulation under target neurofeedback | Neural variable, display, rewards, strategies |
| Between-block rest | Recover or perform a neutral task according to protocol | Rest variables, state recovery, and artifacts |
| No-feedback transfer | The same or a specified new task, with no target feedback shown | Regulation ability without feedback |
| Posttraining baseline/behavioral test | Repeat baseline or an independent behavioral endpoint | Neural and behavioral changes |
| Delayed follow-up | Repeat the primary evaluation at a predetermined time | Retention, treatment changes, and attrition |

This organization is an optional structure assembled from the feedback, rest, baseline, and transfer time points listed in CRED-nf, not a fixed clinical prescription that every paradigm must include with identical durations and numbers of repetitions. No-feedback transfer and post-training rest are different tasks: one tests active or learned-strategy regulation, the other tests changes in the reference state.

Training dose should be recorded as follows:

$$
D_{\mathrm{scheduled}}=\sum_s\sum_b T_{s,b},
\qquad
D_{\mathrm{valid}}=\sum_t m_t\Delta t.
$$

$T_{s,b}$ is the planned effective training duration of block $b$ in session $s$; $m_t$ is the valid-feedback mask defined by prespecified rules. Both are in seconds or minutes. Scheduled training, actual attendance, valid feedback, transfer practice, and total time on site should be kept separate, and a statement such as "trained ten times" must not replace a dose description.

### 4. Real-time data processing and artifact constraints

| Signal problem | Possible feedback bias | Control requirement |
| --- | --- | --- |
| Blinks, saccades, and eye closure | Alter low-frequency potentials or alpha activity | Record eye state, electrooculography, and processing rules |
| Frontal, facial, or neck EMG | Alter broadband and high-frequency power | Real-time quality control and, if necessary, independent EMG monitoring |
| Poor electrode contact or drift | Abnormal power, mean, or ratio | Independent quality flags and pause conditions |
| fMRI head motion and physiological fluctuations | Affect ROI or connectivity estimates | Motion correction and control of motion, respiration, etc. |
| fNIRS scalp blood flow and movement | Alter hemoglobin-related quantities | Document applicable physiological, motion, and spatial controls |
| Software data loss | Display lag or retention of old feedback | Save timestamps, data age, and invalid status |

Artifact control is not an optional post hoc step, because if artifacts generate rewards during training, participants may learn to change their eye or muscle state rather than the target neural variable. The actual behavior of online artifact rejection must be saved; one cannot recompute ideal feedback from post hoc cleaned EEG and claim that the participant saw that result at the time. CRED-nf requires reporting online processing and artifact-correction methods and recommends comparing artifact differences between groups (Ros et al., 2020, Brain, Items 3d–3e).

For invalid data, the system can pause, display an invalid notice, or use another clearly marked safe behavior; it should not silently repeat the last valid value as new neural activity feedback. If holding the previous value is used, the hold duration and its effect on training exposure must be saved.

### 5. Reproducibility requirements for feedback procedures and timing

It is advisable to save the following complete chain rather than only the final mean score of each session.

| Variable | Meaning |
| --- | --- |
| `signal_time` | Timestamp or sample index of the raw data |
| `feature_window_start/end` | The input interval that formed the current feedback |
| `feature_raw` | The actually extracted target neural variable |
| `baseline_value` | The baseline currently in use and its version |
| `feature_normalized` | The transformed target value |
| `threshold` | The current reward threshold and the reason for its update |
| `quality_flag` | Whether the current data are usable and the artifact reason |
| `feedback_value` | The value sent to the display or feedback device |
| `feedback_time` | The actual moment the feedback appeared, or an available proxy |
| `reward` | The reward or success indication actually issued |
| `condition/session/block` | Condition, session, block, and independent-event identifiers |

The following is an illustration of auditable processing logic, not clinical software that has been run:

```text
Initialize the fixed target feature, calibration parameters, and training conditions
At each feedback update time:
    Read the latest valid neural data with known timing
    Obtain the target feature according to prespecified causal processing and quality rules
    If the data are invalid:
        Execute the prescribed invalid-feedback behavior
        Save quality and pause records
    Otherwise:
        Compute the feedback value using the current baseline and feedback mapping
        Decide the reward according to the established reinforcement conditions
        Present the feedback and record the actual time
Adjust the threshold or scale at prespecified update points
Save the configuration before and after adjustment
Evaluate target neural regulation in independent intervals with no feedback presented
```

If the display-chain latency needs to be measured, a test signal with known timing can be fed into the actual processing pipeline and the resulting display changes recorded, for example using a photoelectric sensor or appropriate synchronization recording. The difference in processing delay between the test signal and the real target feature should be explained separately. Measuring only the software's send time cannot represent the moment the user actually receives feedback.

### 6. Choosing controls: determined by the scientific question

Sorger et al. systematically discussed the applicability of common fMRI neurofeedback controls, noting that no single best option suits all research objectives; CRED-nf recommends using controls matched to the question and, where feasible, blinding (Sorger et al., 2019, NeuroImage; Ros et al., 2020, Brain).

| Control form | Main object controlled | Explanations it cannot rule out on its own |
| --- | --- | --- |
| No training / waitlist | Natural course, repeated evaluation, etc. | Differences in expectation, contact time, and training engagement |
| Treatment as usual | Comparison with an actual clinical reference protocol | Differences in expectation and contact between the two protocols |
| Same strategy but no feedback | Mental strategies, task practice | Differences in feedback interface, rewards, and expectation |
| Sham feedback | Non-specific feedback experience and part of expectation effects | Differences in perceived controllability and feedback statistics |
| Yoked feedback | Similar appearance and statistical distribution of real feedback | Mismatch between the current participant's actual activity and the replay |
| Real feedback from another brain region or frequency band | Specificity of the target variable | The control variable may also have genuine functional effects |
| Opposite direction of regulation | Specificity of certain target directions | Asymmetry in difficulty, strategies, and physiological effects between the directions |
| Peripheral biofeedback / active cognitive training | Common factors in self-regulation or cognitive practice | Intervention specificity depends on the control content |

These controls answer different questions. For example, real feedback outperforming no feedback can support the added effect of the entire feedback training package, but cannot on its own separate brain-activity-correlated feedback, rewards, and expectation effects; real target feedback outperforming credible sham feedback is more helpful for estimating the contribution of the present feedback contingency, but one must also confirm that the two groups' actual feedback experiences and signal quality are comparable.

Sham feedback design cannot merely ensure identical animation. It is advisable to compare feedback-value distributions, reward probabilities, durations, autocorrelation, interface saturation, pause behavior, and perceived controllability. Where necessary, pair feedback sequences from other participants, but preserve their provenance, mapping, quality handling, and whether any partial adjustment was made based on the current participant's state.

### 7. Randomization, blinding, and non-specific factors

For studies suitable for randomized controlled designs, the allocation procedure, allocation concealment, and whether participants, trainers, outcome assessors, and analysts are each blinded should be specified. Double blinding cannot be achieved for all real-feedback conditions; when it cannot be implemented, the reason should be stated and observer bias controlled as far as possible.

CRED-nf also recommends collecting motivation, expectation, effort, and subjective sense of success, and reporting whether strategies were provided and which strategies participants actually used (Ros et al., 2020, Brain, Items 2–3). This information helps explain intervention differences, but if post-randomization expectation is affected by the treatment, it should not be removed outright as an ordinary confounding covariate without justification, because it may also lie on the pathway of the intervention's effect.

Asking about group guesses and their confidence before and after training is one way to test whether blinding was maintained; one cannot conclude that all non-specific factors were balanced merely because participants' guesses are close to chance level. If a study uses different trainers or different devices, the differences they may introduce should also be documented.

### 8. Key parameters and reporting standards

| Parameter | Unit/form | Documentation focus |
| --- | --- | --- |
| Target signal and direction of regulation | Band, ROI, model, increase/decrease | Rationale and operational definition |
| Acquisition configuration | Hz, channels, reference, TR, etc. | Original observation conditions |
| Analysis window and update interval | ms, s | Actual feature time range |
| Filtering and artifact rules | Frequency, order, threshold, mask | Real-time feasibility |
| Baseline and standardization | Method and units | Fixed or dynamically updated |
| Feedback mapping and saturation | Proportional, binary, display scale | What was actually presented |
| Reinforcement and threshold adjustment | Timing, threshold, reward rate | Correspondence between feedback and neural activity |
| End-to-end latency | ms or s | Actual measurement, statistics, and physiological delay |
| Training dose | Sessions, min | Scheduled and effective training kept separate |
| Strategy instructions | Verbatim instructions or protocol | Consistency across conditions and spontaneous strategies |
| Controls and blinding | Randomization, masking, control provenance | Causal interpretations that can be supported |
| Evaluation time points | Pretraining, during training, transfer, follow-up | Distinguishing learning, retention, and efficacy |

## Performance evaluation and quality control

### 1. Feedback validity and actual neural regulation

The first level is to verify that feedback was truly generated by the declared neural variable. For example, feedback values can be recomputed from the saved target values, thresholds, and mapping parameters and compared point by point with the actual send log; at the same time, check whether quality-invalid intervals generated rewards.

Next, compute the change in the target neural variable itself relative to a reference. Let the mean of the regulation period for participant $i$ in session $s$ be $\bar z_{is,R}$, the matched rest or baseline mean be $\bar z_{is,B}$, and the direction be $d$; one can define:

$$
M_{is}=d(\bar z_{is,R}-\bar z_{is,B}).
$$

$M>0$ indicates a change toward the target direction; the unit is the same as for $z$. If Z-scores or percentages are used, the specific scale and reference must be retained. This quantity is only an illustrative regulation metric; amplitude, ratio, pattern score, proportion of time in a specified state, or other appropriate definitions can be chosen for different targets.

CRED-nf explicitly requires reporting successful regulation of the target variable used for feedback, rather than reporting only exploratory brain-activity measures not used for feedback (Ros et al., 2020, Brain, Item 5a).

### 2. Separate evaluation of reward rate, quality, and threshold

Define the reward proportion over valid time:

$$
P_R=\frac{\sum_t m_tR_t\Delta t}{\sum_t m_t\Delta t}.
$$

Also report the data-validity rate:

$$
Q=\frac{\sum_t m_t\Delta t}{\sum_t\Delta t}.
$$

If the reward rate is 80% but valid feedback occupies only 50% of total training time, then rewarded time is only 40% of total training time (under the stated rules). This illustrative construction shows that the denominator of the reward rate must be clear. If the quality rules switch off all high-artifact data, the duration of the switched-off portion and the reasons should also be reported.

Consider another dynamic-threshold example: a person's target power on day one is 10 units with a threshold of 9; on day two the power is still 10 but the threshold drops to 7. Displayed rewards may increase, but the absolute target neural value has not changed. Therefore at least target data under a common baseline, absolute quantity, or fixed scale are needed as independent evidence of learning.

### 3. Within-session and across-session learning curves

CRED-nf recommends plotting changes in the regulation variable within each training session and across different sessions, while reporting the reference state before and after training. Learning need not be linear or monotonic; familiarization during initial attempts, rest, and fatigue can all produce changes (Ros et al., 2020, Brain, Item 5b).

One session-level description is

$$
M_{is}=\alpha_i+\beta_i s+\epsilon_{is},
$$

where $\beta_i$ is the individual linear trend (units of the target variable per session). This can serve as an exploratory learning indicator, but it is not appropriate to force all participants into the learner category solely on the basis of $\beta_i>0$, especially when there are few trials or high noise. Criteria for successful learning should be defined in advance, taking the baseline and random fluctuation into account, and successive changes together with their intervals should be reported.

For between-group training trends, a repeated-measures model can be used, for example

$$
M_{is}=\beta_0+\beta_1 G_i+\beta_2s+
\beta_3G_is+b_i+\epsilon_{is},
$$

where $G_i$ is the group and $b_i$ is a participant-level random intercept. $\beta_3$ characterizes the difference in trends between the two groups. Whether to use nonlinear trends, random slopes, categorical session variables, and residual correlation structures should be decided according to the prespecified design and the actual data. This is an example of statistical modeling, not the only model prescribed by CRED-nf.

### 4. Transfer, retention, and regulation specificity

**Transfer run:** The same regulation is requested without presenting target neurofeedback. No-feedback regulation before and after training can be compared:

$$
\Delta M_{\mathrm{transfer}}=
M_{\mathrm{post,noFB}}-M_{\mathrm{pre,noFB}}.
$$

Keep the task instructions, measurement configuration, and reference frame comparable. Being able to regulate without feedback after training under the same instructions does not mean that the same regulation will occur automatically in everyday environments; the scope of the transfer task must be specified.

**Retention test:** Repeat the neural and behavioral evaluations at a prespecified delayed time. Record whether training continued, other interventions were received, or medication changed during the interval. Short-term post-training rest changes differ from retention of learning over weeks or months.

**Specificity:** In addition to the target variable, examine neighboring bands, control electrodes, control ROIs, artifacts, and other prespecified non-target variables. If the target and several non-target quantities change simultaneously, this may reflect general arousal or recording changes, or broad training-induced neural regulation; interpretation must rely on the specific controls, and broad changes should not be treated directly as target-specific success.

### 5. Causal evaluation of behavioral and clinical outcomes

Pretraining-to-posttraining differences alone cannot rule out natural recovery, retesting, therapeutic contact, and expectation effects. Let $Y$ be an independent behavioral or clinical evaluation, $G=1$ the experimental group and $G=0$ the control group; one descriptive difference-in-differences is

$$
\Delta\Delta=
(\bar Y_{1,\mathrm{post}}-\bar Y_{1,\mathrm{pre}})
-(\bar Y_{0,\mathrm{post}}-\bar Y_{0,\mathrm{pre}}).
$$

This quantity expresses the difference in change between the two groups; statistical analysis can use baseline-adjusted regression, repeated-measures models, or other prespecified methods. In a randomized trial, the analysis population, missing-data handling, primary endpoint, effect size, and confidence interval should be reported. If allocation was not random, between-group differences and other temporal changes must also be considered.

A correlation between changes in neural measures and clinical changes does not prove that neural change mediates the therapeutic effect. To test a mechanistic role of neural regulation, appropriate temporal ordering, reliable measurement, an explicit causal model, and control of relevant confounders are needed; one cannot make a causal judgment merely by comparing the treatment outcomes of so-called learners versus non-learners, because learner grouping is usually determined by variables measured after randomization.

For clinical endpoints, statistical significance must also be distinguished from clinical significance. The minimal clinically important difference (MCID) should be justified independently for the disease, scale, population, and time point used; this node should not set a uniform threshold for all neurofeedback training. CRED-nf explicitly includes effect size, behavioral measurement, and clinical study design among reporting considerations (Ros et al., 2020, Brain).

### 6. Distinguishing three levels of success with actual evidence

The ADHD trial by the [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group provides an instructive counterexample: the real TBR feedback group showed a larger training-period TBR decrease relative to controls, yet the primary attention-deficit symptom outcome did not demonstrate real feedback superior to sham feedback. Here the evidence for neural regulation and for clinical symptom improvement are inconsistent ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group, 2021, J Am Acad Child Adolesc Psychiatry).

Therefore it is recommended to report fully according to the following matrix rather than summarize with a single "effective" label:

| Target neural regulation | Independent behavioral improvement | Reasonable interpretation |
| --- | --- | --- |
| Credible evidence | Credible between-group evidence | Supports the corresponding intervention protocol; mechanisms still require verification |
| Credible evidence | Improvement not demonstrated | Supports neural regulation, insufficient to claim clinical efficacy |
| Regulation not demonstrated | Behavioral improvement present | Cannot be attributed to the target neural variable on this basis; examine non-specific factors and measurement |
| Neither demonstrated | No independent improvement | No evidence of the expected learning or efficacy established |

"Not demonstrated" differs from "demonstrated ineffective"; it should be interpreted in light of effect intervals, statistical power, intervention delivery, and measurement reliability. An exploratorily significant secondary measure cannot replace a prespecified primary endpoint that did not improve.

### 7. Safety, experience, and adverse events

Record participant discontinuations, fatigue, headache, discomfort, symptom changes, and other adverse events prespecified in the study or actually occurring, and report the situation in both the experimental and control groups. The specific types of adverse events and risks depend on the recording equipment, feedback stimuli, tasks, clinical status, and concurrent interventions; one cannot conclude that the entire training is risk-free merely because non-invasive recording is used.

A mechanism for participants to pause or withdraw should be in place during training. Treatment adjustments, medication changes, and rehabilitation plans for clinical patients should be managed by the appropriate professionals; the study design must not replace clinical evaluation with unverified feedback metrics. This article does not provide disease-treatment prescriptions, dose recommendations, or regulatory-approval judgments.

## Relationship to brain–computer interfaces

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] and BCI share real-time neural measurement, feature extraction, feedback mapping, and user-learning mechanisms. In active control systems, users can learn to produce more distinguishable neural patterns through device-movement feedback; in rehabilitation systems, feedback can link a specific motor imagery or movement attempt to a sensory outcome. The primary endpoint should be selected according to the purpose of the system.

| BCI use | Function served by neurofeedback | Additional outcomes requiring validation |
| --- | --- | --- |
| Motor-imagery training | Lets the user perceive feedback related to target neural activity | Neural regulation, no-feedback transfer |
| Cursor or device control | Improves the user's adaptation to the control mapping | Actual task error, control stability, and usability |
| Neurorehabilitation | Links neural activity during training to sensory/task outcomes | Independent functional evaluation, controls, and retention |
| Cognitive or affective research | Examines whether target neural activity can be regulated | Independent behavioral, state, or mechanistic evidence |

The stroke studies by Pichiorri et al. and Mihara et al. support investigating neurofeedback as an add-on method under specified motor-imagery and conventional rehabilitation conditions (Pichiorri et al., 2015, Ann Neurol; Mihara et al., 2013, Stroke). These trials do not imply that neurofeedback has established uniform efficacy for all stroke stages, severity levels, or cognitive disorders.

Unlike passive cognitive monitoring, neurofeedback generally promotes regulation by presenting information related to a target neural variable; unlike continuous tracking tasks, it can take the target neural variable itself as the primary object of training and evaluation. The three paradigms can be combined, but their respective research claims and validation requirements cannot be conflated.

## Representative studies and replication information

### Zoefel, Huster, and Herrmann (2011): Individualized upper-alpha training

- Participants and task: 14 participants received neurofeedback training, with 5 sessions over one week; cognitive performance was evaluated with a mental-rotation task at the first and last sessions.
- Implementation: feedback depended on individually determined upper-alpha activity; comparison was made with a control that received no feedback.
- Results: 11 of the 14 participants showed significant training success as defined by the original study; increases in upper alpha and cognitive-performance improvement relative to the no-feedback control were reported.
- Boundaries: the no-feedback control cannot fully control for feedback experience, perceived controllability, and expectation; this result is not generalized to claim that all alpha training enhances cognition.
- Verification scope: the formal abstract. The complete target-frequency determination rules, control-group size, randomization, and statistical details were not obtained and are not supplied.

(Zoefel et al., 2011, NeuroImage)

### Belinskaia et al. (2020): Experimental manipulation of feedback delay

- Task: individualized alpha activity at parietal site P4 was trained, with feedback presented visually.
- Controls: feedback was presented immediately after processing was complete, or with an additional 250 ms or 500 ms delay.
- Dose: fifteen 2-minute training blocks with 15-second intervals; 2-minute baselines were recorded before and after training.
- Results: the time course of alpha changes during training was affected by the delay; sustained post-training alpha changes were negatively correlated with delay, and no sustained change was observed in the longest-delay condition. The paper also analyzed the occurrence rate, duration, and amplitude of alpha-activity episodes.
- Interpretation: the additional 250 or 500 ms is not the total latency. The findings support the importance of controlling latency for that feature, feedback implementation, and experimental conditions; they do not establish a unified maximum delay for all neurofeedback.
- Verification scope: the formal PubMed abstract; the specific envelope-estimation algorithm, total end-to-end latency, and group data were not reproduced.

(Belinskaia et al., 2020, J Neural Eng)

### Pichiorri et al. (2015): BCI-assisted motor imagery and stroke rehabilitation

Twenty-eight inpatients with subacute stroke and severe motor impairment were randomly assigned to a BCI-assisted motor-imagery group or a motor-imagery group without BCI support, 14 per group; the intervention lasted 1 month in both and was added to conventional rehabilitation. The primary endpoint was the upper-limb Fugl-Meyer Assessment of Motor Recovery (FMA).

The paper's abstract reports that the BCI group had a higher probability of clinically relevant FMA improvement (p<0.03), and observed changes in sensorimotor alpha and beta desynchronization related to motor imagery of the affected hand. Functional improvement was correlated with some resting-connectivity changes, but that correlation alone cannot prove that a neural variable mediated the functional improvement.

The study was a randomized controlled pilot trial, applicable to those patients, tasks, and training conditions; it is not a general conclusion about clinical efficacy. The published abstract was verified; the complete number of intervention sessions, actual training time per session, and all clinical effect intervals were not obtained (Pichiorri et al., 2015, Ann Neurol).

### Mihara et al. (2013): A pilot trial of near-infrared neurofeedback for motor imagery after stroke

Twenty patients with hemiparesis after subcortical stroke received six motor-imagery practice sessions in addition to standard rehabilitation and were randomly assigned to real or sham feedback. The real group used near-infrared-recorded hemoglobin signals, while the sham group used unrelated random signals.

The original abstract reports greater functional improvement on the hand/finger Fugl-Meyer subscale in the real group, with a time-by-group interaction of F(2,36)=15.5, p<0.001; motor-imagery-related premotor activity was also higher than in the sham group. This was a small-sample pilot trial and does not imply that all fNIRS configurations or patients with stroke derive the same benefit. The formal abstract was verified; unconfirmed group sizes, specific display scales, and latencies are not supplied (Mihara et al., 2013, Stroke).

### Young et al. (2017): Real-time fMRI amygdala feedback

Thirty-six unmedicated adults with depression were randomly assigned to an amygdala-feedback group (19) or a parietal control-region feedback group (17), each receiving two rtfMRI neurofeedback sessions. The task used positive autobiographical memory as the mental-activity condition, and the training goal was to increase the amygdala-related hemodynamic response.

The formal abstract reports improved depressive symptoms and recall of positive specific memories in the real-target group; by the end of the study, 6 participants in the experimental group and 1 in the control group met the authors' remission criterion. This control compares feedback from different brain regions; it is not a no-treatment control. The small sample, short training, and specified task conditions limit clinical generalization; general treatment recommendations for depression cannot be established on this basis.

The PubMed abstract and the PMC research abstract were verified; not all analysis details needed to recompute remission rates, confidence intervals, and long-term retention were obtained (Young et al., 2017, Am J Psychiatry).

### Neurofeedback Collaborative Group (2021): Neural–clinical separation in a double-blind randomized controlled trial in ADHD

- Participants: 144 children aged 7–10 who met the study's ADHD symptom and TBR screening criteria were randomly assigned; 142 entered the modified intention-to-treat primary analysis.
- Intervention: the real group was trained to decrease theta and increase beta, with controls for global activity and electromyographic activity. The study prespecified 38 training sessions; the control group used prerecorded EEG to generate feedback, matched for training duration, intensity, and appearance, and incorporated each participant's artifact information into the control feedback settings.
- Neural outcome: the real-feedback group showed a larger training-period TBR decrease than the control group (p<0.001).
- Primary clinical outcome: attention-deficit symptoms rated by parents and teachers improved in both groups; at the end of treatment the between-group effect size was d=0.01, p=0.965, and at the 13-month follow-up d=0.23, p=0.412, neither demonstrating real feedback superior to control.
- Interpretation: this result does not support an added efficacy of TBR-specific training for the primary symptom endpoint under the trial's conditions. Regulation of the target neural variable and clinical benefit cannot substitute for each other; secondary outcomes are not used as surrogate evidence for the primary outcome.
- Replication entry: [Trial registration NCT02251743](https://clinicaltrials.gov/study/NCT02251743); the paper's supplementary material includes training and technical descriptions. This node verified the abstract, training methods, and result excerpts; no data recomputation was performed.

([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group, 2021, J Am Acad Child Adolesc Psychiatry)

### Westwood et al. (2025): Systematic review and meta-analysis of ADHD efficacy

Thirty-eight randomized trials with 2,472 participants were included. The primary analysis focused on overall ADHD symptoms reported by assessors who were probably or definitely unaware of group allocation. In that analysis, the standardized mean difference (SMD) across 20 trials and 1,214 participants was 0.04, 95% CI −0.10 to 0.18, showing no significant overall improvement. The analysis restricted to established standard protocols showed a small significant effect (9 trials, 681 participants, SMD 0.21, 95% CI 0.02 to 0.40); processing speed showed a small improvement among neuropsychological outcomes.

The authors' overall conclusion does not support neurofeedback as a clearly meaningful stand-alone treatment for ADHD. The review indicates that priority should be given to blinded outcomes, prespecified primary endpoints, and effect size. Its scope is the clinical treatment of ADHD; it cannot be used to reject all neurofeedback research in other disorders, other neural-regulation targets, or BCI control learning.

(Westwood et al., 2025, JAMA Psychiatry, Abstract; published online 2024, 2025 volume/issue)

## Applicability limits and failure conditions

- **Insufficient target rationale:** neural features associated with a disorder are not necessarily effective intervention targets; regulating them may not improve function.
- **Indiscernible feedback or excessive latency:** signal noise, delay, and display saturation weaken the temporal association between neural activity and feedback; the specific impact depends on the target variable and task.
- **Artifact learning:** eye movements, muscle activity, respiration, head motion, and other non-target signals may become the actual drivers of rewards.
- **Adaptive scales masking change:** dynamic normalization and thresholds can decouple scores from absolute neural regulation.
- **Inadequate controls:** expectation, mental strategies, practice, therapeutic contact, or natural recovery can produce non-specific changes.
- **Separation of neural learning and behavioral effects:** successfully changing the target signal does not imply that behavioral or clinical outcomes will necessarily improve.
- **Insufficient transfer and retention:** regulation with feedback does not represent the ability without feedback or in long-term real-world settings.
- **Analytic selection bias:** defining learners after the fact, selecting significant bands, reporting only improvers, or failing to handle attrition can affect conclusions.
- **Population and protocol differences:** different techniques, disorders, ages, target brain regions, and training schedules cannot be extrapolated to one another on the basis of a single study.

These limitations come from neurofeedback reviews, the CRED-nf consensus, control-methodology research, and the listed primary trials (Sitaram et al., 2017, Nat Rev Neurosci; Ros et al., 2020, Brain; Sorger et al., 2019, NeuroImage; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group, 2021, J Am Acad Child Adolesc Psychiatry; Westwood et al., 2025, JAMA Psychiatry).

This node does not prescribe universal training bands, fixed reward rates, uniform feedback latencies, or clinical courses of treatment. The formulas and workflow examples here are mathematical expressions of reproducible experimental variables and cannot replace actual device verification, formal research protocols, and disease-specific clinical evidence. CRED-nf is a consensus on experimental design and reporting; following the checklist does not mean that an intervention has been proven effective.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Sitaram et al., 2017, Nat Rev Neurosci) | Ranganatha Sitaram et al. Closed-loop brain training: the science of neurofeedback | Nat Rev Neurosci 18:86–100 | [DOI](https://doi.org/10.1038/nrn.2016.164); [2019 author correction](https://doi.org/10.1038/s41583-019-0161-1) | Professional review | Abstract and Key Points: definitions of neurofeedback, targets, and learning mechanisms; the review is not treated as uniform efficacy evidence. |
| (Ros et al., 2020, Brain) | Tomas Ros et al. Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist) | Brain 143:1674–1685 | [DOI](https://doi.org/10.1093/brain/awaa009); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7296848/) | Professional consensus | Excerpts related to Items 1–5 and discussion of behavioral endpoints were obtained: preregistration, controls, artifacts, feedback, and regulation evaluation; not a certification of clinical efficacy. |
| (Sorger et al., 2019, NeuroImage) | Bettina Sorger, Frank Scharnowski, David E. J. Linden, Michelle Hampson & Kymberly D. Young. Control freaks: Towards optimal selection of control conditions for fMRI neurofeedback studies | NeuroImage 186:256–265 | [DOI](https://doi.org/10.1016/j.neuroimage.2018.11.004); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6338498/) | Methodology review | Abstract and publication information: rationale for control selection and the scope of different designs; no single best sham feedback is prescribed on this basis. |
| (Sulzer et al., 2013, NeuroImage) | J. Sulzer et al. Real-time fMRI neurofeedback: progress and challenges | NeuroImage 76:386–399 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.03.033); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4878436/) | Professional review | Excerpts from sections on feedback presentation, instructions, and hemodynamic delay were obtained; not proof of a specific clinical effect. |
| (Zoefel et al., 2011, NeuroImage) | Benedikt Zoefel, René J. Huster & Christoph S. Herrmann. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] training of the upper alpha frequency band in EEG improves cognitive performance | NeuroImage 54:1427–1431 | [DOI](https://doi.org/10.1016/j.neuroimage.2010.08.078) | Original human study | Abstract: individualized upper alpha, five training sessions, mental rotation, and a no-feedback control; the complete protocol was not verified. |
| (Belinskaia et al., 2020, J Neural Eng) | Anastasiia Belinskaia, Nikolai Smetanin, Mikhail Lebedev & Alexei Ossadtchi. Short-delay neurofeedback facilitates training of the parietal alpha rhythm | J Neural Eng 17:066012 | [DOI](https://doi.org/10.1088/1741-2552/abc8d7) | Original human study | Abstract: additional-delay manipulation, training blocks, and alpha changes; no unified latency threshold is provided. |
| (Pichiorri et al., 2015, Ann Neurol) | Floriana Pichiorri et al. Brain-computer interface boosts motor imagery practice during stroke recovery | Ann Neurol 77:851–865 | [DOI](https://doi.org/10.1002/ana.24390) | Randomized controlled pilot trial | Formal abstract: subacute stroke, motor imagery, FMA, and neural changes; a small-sample add-on rehabilitation protocol. |
| (Mihara et al., 2013, Stroke) | Masahito Mihara et al. Near-infrared spectroscopy-mediated neurofeedback enhances efficacy of motor imagery-based training in poststroke victims: a pilot study | Stroke 44:1091–1098 | [DOI](https://doi.org/10.1161/STROKEAHA.111.674507) | Randomized controlled pilot trial | Abstract: real/sham feedback, six motor-imagery sessions, functional and hemodynamic outcomes; not extrapolated to all patients. |
| (Young et al., 2017, Am J Psychiatry) | Kymberly D. Young et al. Randomized Clinical Trial of Real-Time fMRI [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Amygdala\|Amygdala]] [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] for Major Depressive Disorder: Effects on Symptoms and Autobiographical Memory Recall | Am J Psychiatry 174:748–755 | [DOI](https://doi.org/10.1176/appi.ajp.2017.16060637); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5538952/) | Randomized controlled clinical study | Abstract: amygdala versus parietal feedback control, sample, and clinical outcomes; not all methods and long-term outcomes were confirmed. |
| ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Collaborative Group, 2021, J Am Acad Child Adolesc Psychiatry) | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Collaborative Group (L. Eugene Arnold et al.). Double-Blind Placebo-Controlled Randomized Clinical Trial of [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] for Attention-Deficit/Hyperactivity Disorder With 13-Month Follow-up | J Am Acad Child Adolesc Psychiatry 60:841–855 | [DOI](https://doi.org/10.1016/j.jaac.2020.07.906); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7904968/) | Double-blind randomized clinical trial | Abstract, Treatment Strategy and Dose, and Results: separation of TBR change and primary symptom outcomes; limited to the population and protocol used. |
| (Westwood et al., 2025, JAMA Psychiatry) | Samuel J. Westwood et al. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] for Attention-Deficit/Hyperactivity Disorder: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] | JAMA Psychiatry 82:118–129 | [DOI](https://doi.org/10.1001/jamapsychiatry.2024.3702); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11800020/) | Systematic review and meta-analysis | Abstract and main conclusions: probably blinded symptom assessment, standard protocols, and processing speed; specific to ADHD efficacy and does not reject other paradigms. |
