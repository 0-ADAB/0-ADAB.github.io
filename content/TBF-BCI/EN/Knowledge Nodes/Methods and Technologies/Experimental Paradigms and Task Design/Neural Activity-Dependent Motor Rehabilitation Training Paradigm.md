---
publish: true
type: method
title: Neural Activity-Dependent Motor Rehabilitation Training Paradigm
description: By making assisted movement, electrical stimulation, or sensory feedback contingent on the participant's target neural activity, a closed loop of motor rehabilitation is constructed, and the link between neural activity and feedback, training dose, voluntary motor recovery, and long-term retention are independently verified.
aliases:
- Brain-contingent motor rehabilitation paradigm
- BCI-based motor rehabilitation
- Brain state-dependent rehabilitation
- Neural activity-contingent motor rehabilitation
- Brain–computer interface closed-loop motor rehabilitation paradigm
review_status: needs_review
agent: GPT-6.2
---

# Neural Activity-Dependent Motor Rehabilitation Training Paradigm

> **One-sentence introduction:** The neural activity-dependent motor rehabilitation training paradigm (Brain-contingent motor rehabilitation paradigm) uses a brain–computer interface to detect or estimate movement-related neural activity, making assisted movement, peripheral stimulation, or related sensory feedback contingent on the participant's current neural state, in order to study whether such closed-loop training can promote motor function recovery that does not depend on immediate device assistance (Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun; Mrachacz-Kersting et al., 2019, Ann Neurol).

## Quick Understanding

After stroke, some patients can attempt to move the affected hand or foot but cannot produce sufficient voluntary movement. Neural activity-dependent training can detect related EEG changes while the patient attempts movement; once prescribed conditions are met, the system drives an orthosis, functional electrical stimulation, or another assistive device, giving the patient sensory and motor feedback related to their motor task. During training, whether neural activity and feedback are actually contingent, whether the patient participates actively, whether feedback produces the prescribed movement, and whether the patient improves motor function without device help after training all need independent measurement.

One of the most important experimental controls for this paradigm is: two groups of participants perform the same motor task and receive as similar as possible a dose of assisted movement or stimulation, but one group's feedback is determined by its current movement-related neural activity, while the other group's feedback is decoupled from current neural activity. Such a comparison helps study whether the contingency between neural activity and feedback has independent rehabilitation value, rather than merely verifying that electrical stimulation or a robot can move the limb (Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun).

Early human studies have provided clinical and neurophysiological results supporting the approach, but this cannot be taken to mean that all BCI rehabilitation schemes have proven effective. A 2026 Cochrane systematic review included 43 randomized controlled trials with 1628 stroke patients and concluded that, relative to conventional rehabilitation, upper-limb motor function may improve slightly; the additional benefit relative to sham BCI for motor function and activities of daily living remains uncertain, and overall evidence certainty is low to very low (Qin et al., 2026, Cochrane Database Syst Rev).

Therefore, this node maintains separately the paradigm's long-term practice base, specific-mechanism evidence, and clinical efficacy evidence.

## Method Goals and Applicability Conditions

### 1. Core Questions and Knowledge Boundaries

| Scientific question | Main operations and independent endpoints | Supportable conclusions |
| --- | --- | --- |
| Can target movement-related neural activity be detected? | Motor imagery/attempt task versus rest control; independent neural evaluation | Identifiability of the specified neural pattern |
| Is feedback contingent on current target neural activity? | Neural decision, actual stimulation, and assisted-movement logs | Whether closed-loop contingency is implemented as per protocol |
| Can contingent feedback produce neurophysiological change? | Matched-stimulation control, pre/post-training neural measures | Change in the specified neurophysiological indicator |
| Can it promote voluntary motor recovery? | Randomization or appropriate control; clinical evaluation after withdrawal of immediate assistance | Functional benefit under the specified patients and intervention conditions |
| Are functional changes maintained and transferred? | Delayed follow-up and independent daily-activity tasks | Retention and functional transfer under the specified time and environment |
| Can training be delivered stably and safely? | Effective feedback dose, unavailable time, and adverse events | Feasibility of protocol implementation and observed risks |

This node does not duplicate the complete text of motor imagery paradigms, attempted movement paradigms, neurofeedback training paradigms, functional electrical stimulation (Functional electrical stimulation, FES) technology, or movement-related cortical potential (Movement-related cortical potential, MRCP) detection. Those methods can serve as inputs, triggers, or execution modules of the closed loop; this node is responsible for the experimental methods of linking neural activity with rehabilitation feedback, intervention controls, and independent motor recovery evaluation.

### 2. Functional Substitution, Immediate Assistance, and Rehabilitation Recovery

| Concept | Core meaning | Evaluation condition |
| --- | --- | --- |
| Functional substitution (Functional substitution) | Using an external mechanical device to replace impaired limb function | Actual task performance with the device on |
| Immediate assistance (Assistive function) | The device helps the patient's own limb produce or improve movement | Comparison between device on and the specified baseline |
| Motor rehabilitation (Motor rehabilitation) | Training promotes improvement of independent motor function or activity ability | Independent measurement before/after intervention with immediate assistance withdrawn |
| Recovery and compensation (Recovery and compensation) | The former concerns improvement of impaired function; the latter can use different strategies to accomplish tasks | Motor quality, clinical function, and strategy evaluation |
| Neural modulation (Neural modulation) | Specified neural indicators change with task or training | Independent neurophysiological measurement; cannot automatically infer functional benefit |

A system may provide both immediate assistance and training, but the two effects must be reported separately. For example, a mechanical orthosis successfully driving finger extension does not mean the patient can actively extend; a neural model learning to accurately recognize affected-side movement attempts does not mean muscle strength or upper-limb function scores will necessarily improve.

Ramos-Murguialday et al. and Biasiucci et al. established neural-contingent feedback through an orthosis and FES, respectively, and used independent motor function indicators to evaluate training outcomes, providing original human-study evidence for this distinction.

### 3. Operational Definition of the Paradigm

This node defines neural activity dependence as: under given task permission and safety conditions, **the neural activity measured at the current time or within a clearly specified time range actually participates in determining whether feedback occurs, when it occurs, the feedback type, or the amount of assistance**.

The following conditions need to be distinguished:

- EEG is used only for pre-training screening, after which electrical stimulation is delivered on a fixed schedule: this is not a closed loop dependent on current neural activity.
- A neural score determines whether stimulation starts, but the stimulation waveform and movement pattern are fixed: this is still neural-dependent feedback, but does not represent continuous independent control.
- Movement intention detection drives a preset orthosis action: neural triggering is combined with mechanical assistance.
- The neural score continuously changes the amount or direction of assistance: this is a more continuous closed-loop mapping.
- Only neural activity is fed back to the user, without establishing assisted movement or related peripheral sensory feedback: this is neurofeedback training; if independent motor recovery is the primary endpoint, it may also constitute an adjacent scheme in motor rehabilitation research.

This definition is an operational scope organized from original closed-loop motor rehabilitation studies, not a unified academic nomenclature or regulatory classification.

### 4. Applicable Participants and Necessary Prerequisites

Current main clinical evidence focuses on post-stroke motor dysfunction, especially studies using EEG motor imagery or attempted movement combined with assistive devices, FES, and neurofeedback (Qin et al., 2026, Cochrane Database Syst Rev).

Different diseases, lesion sites, disease stages, and residual functions correspond to different physiological and clinical conditions. Protocols from studies of severe chronic post-stroke hand paralysis cannot be directly generalized to acute stroke, spinal cord injury, peripheral nerve injury, or other diseases.

Before the study, clarify:

- Clinical diagnosis, disease stage, lesion site, and motor function baseline.
- Whether participants can understand instructions, perform imagery or attempts, perceive feedback, and express the need to pause.
- Muscle strength, sensation, joint range of motion, spasticity, and the feasibility of the actual assisted movement.
- Validity of neural recording, target neural features, and possible artefacts.
- Device scope of application, professional operation, medical safety assessment, ethical approval, and stopping rules.
- Conventional rehabilitation background, pre/post-training independent evaluation, and follow-up plan.

This article is an experimental methods node; it does not provide prescriptions for patients to self-administer electrical stimulation, neural stimulation, or rehabilitation therapy, nor does it set stimulation intensity, training frequency, or clinical admission criteria that are universal across populations.

## Basic Principles

### 1. Movement-Related Neural Activity and the Sensorimotor Loop

The generation and recovery of post-stroke motor dysfunction involve multi-level neural and muscular systems. Some patients can produce neural activity related to movement attempts or motor imagery even when they cannot perform visible movement. Studies can use sensorimotor rhythms (Sensorimotor rhythms, SMR), MRCP, or other neural features to build task-related detectors.

A decrease in movement-related rhythm power can be described by event-related desynchronization (Event-related desynchronization, ERD). Let the band power during the task be $P_T$ and the reference-period power be $P_B>0$; one definition taking desynchronization as positive is

$$
ERD_{\%}=100\frac{P_B-P_T}{P_B}.
$$

Power units must be consistent, and the result is a percentage. If the relative power change $(P_T-P_B)/P_B$ is used, a power decrease is negative; the sign must be explicit in reporting. Target neural activity may be a change in a specific hemisphere, region, and frequency band, or may be estimated jointly from multiple features. Different patients have different cortical lesions and neural signal distributions; a particular electrode or fixed lateralization direction cannot be universally mandated.

Ramos-Murguialday et al. linked ipsilesional sensorimotor rhythm desynchronization to orthosis movement; Biasiucci et al. used individualized EEG features to recognize hand-extension attempts (Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun).

### 2. Candidate Mechanisms of Neural Activity-Dependent Feedback

The paradigm involves several processes that may coexist:

| Mechanism level | Process that may participate | Required evidence |
| --- | --- | --- |
| Neural modulation learning | The user gradually produces the specified neural activity more reliably | Neural variables at fixed scale and evaluation of modulation without feedback |
| Sensorimotor contingency | Movement-related activity and peripheral afference co-occur within a specified period | Actual neural and feedback timing, independent controls |
| Activity-dependent plasticity (Activity-dependent plasticity) | Repeated contingent activity changes the functional state of the nervous system | Independent neurophysiological indicators and appropriate controls |
| Task practice and active engagement | Repeated attempts, attention, and goal-related motor practice | Training dose, engagement, and non-BCI active controls |
| Peripheral assistance and tissue state | Repeated assisted movement, muscle activation, and joint movement | Controls matched for assistance dose and clinical measurement |
| Functional transfer | Neural and behavioral changes progressively manifest as voluntary functional improvement | Motor and activity evaluation with the device off |

These are not a fixed causal chain proven to hold simultaneously in all BCI rehabilitation schemes. A study can show that cortical excitability changes under a certain neural contingency, but cannot prove improvement in daily-life function from this alone, nor directly localize specific synaptic plasticity processes.

Mrachacz-Kersting et al.'s 2012 study paired motor-imagery-related cortical potentials with peripheral nerve afference at different times and found that changes in cortical motor output depended on the temporal relationship in that experiment. The study supports that the timing between neural activity and sensory afference may have physiological significance; it does not mean all BCI rehabilitation requires the same temporal offset, nor does it directly prove long-term functional recovery in patients (Mrachacz-Kersting et al., 2012, J Physiol).

### 3. Formalization of Temporal Dependence and Feedback Causality

Let the continuous neural recording be $x(t)$, the causal feature window length be $W$, and the target activity detector be

$$
z(t)=\phi(x_{[t-W,t]}),\qquad
s(t)=f_\theta(z(t)).
$$

$s(t)$ may be a discriminant score or a calibrated probability. Define $B(t)=1$ to mean target neural activity is detected according to prescribed rules, and $B(t)=0$ to mean it is not detected; unknown or unavailable states should be marked separately.

Let task permission $Q(t)$, signal quality $M(t)$, and safety permission $K(t)$ all be binary states; a discrete triggering rule can be expressed as

$$
A_{\rm command}(t)=
\mathbf1[B(t)=1,\ Q(t)=1,\ M(t)=1,\ K(t)=1,\ R(t)=1],
$$

where $R(t)$ indicates that the refractory period and repeated-trigger conditions permit triggering. This expression is an engineering definition example; actual systems may also use multi-score integration, dwell decisions, manual confirmation, continuous assistance mapping, or state machines allowing withdrawal.

Actual feedback $A_{\rm physical}(t)$ is the actual electrical stimulation output, actual assistive device movement, or other observable feedback; it cannot be replaced directly by the software command. Commands may fail to execute due to device failure, patient discomfort, safety gating, or transmission problems. Even if stimulation is output, it may not produce the planned effective movement.

Therefore, at least three layers of records should be saved:

1. The estimate and quality of current target neural activity.
2. The assistance request made by the control policy.
3. The actual feedback and real movement outcome.

This formalization is based on the closed-loop structure of contingent BCI-FES and orthosis studies, not a reproduction of the complete control program of any study.

### 4. Time Reference, Latency, and Pairing Window

Let $t_C$ be the task cue, $t_N$ the confirmation of target neural activity by the detection rule, $t_D$ the software command, $t_A$ the start of actual feedback, $t_M$ the start of measurable assisted movement, and $t_S$ the time when the related sensory afference reaches the specified physiological site.

Among these, $t_C,t_N,t_D,t_A,t_M$ can be obtained through appropriate recording or operational definitions, but $t_S$ usually can only be estimated from measurements and physiological models. These time points are not the precise occurrence times of subjective intention.

Engineering latency can be decomposed as

$$
L_{N\to A}=t_A-t_N,\qquad
L_{A\to M}=t_M-t_A.
$$

The former includes transmission after the detection decision, command scheduling, and device start-up; the latter includes the actual response of the actuator or peripheral neuromuscular system. If the midpoint of the neural feature window is used as reference, how much historical information the window contains must also be stated. A model updating every 50 ms does not mean complete sensory feedback occurs within 50 ms.

For MRCP-contingent stimulation studies, the focus may be the timing correspondence between afference and a specified neural potential phase; for sustained movement attempts with FES, the focus may be whether target activity is still present before and during stimulation. Biasiucci et al. focused on the latter question and analyzed neural–FES co-occurrence near stimulation onset; Mrachacz-Kersting et al. 2012 focused on the afference timing for a specific potential phase. The two pairing definitions must not be forcibly merged into a unified millisecond-level standard (Mrachacz-Kersting et al., 2012, J Physiol; Biasiucci et al., 2018, Nat Commun).

### 5. Neural Activity Contingency versus Classification Accuracy

Under a pre-specified statistical unit, a contingency table of target neural activity detection $B$ versus actual feedback $A$ can be constructed:

|  | Actual feedback given A=1 | No feedback given A=0 |
| --- | ---: | ---: |
| Target activity detected B=1 | $n_{11}$ | $n_{10}$ |
| Target activity not detected B=0 | $n_{01}$ | $n_{00}$ |

In this table, $B$ is the neural model detection result, not necessarily the independent ground truth of actual subjective intention. It therefore cannot be indiscriminately called the confusion matrix of true intention detection. Contingency descriptive indices can be defined:

$$
C_{\rm agreement}=\frac{n_{11}+n_{00}}{n_{11}+n_{10}+n_{01}+n_{00}},
$$

$$
C_{\rm conditional}=
P(A=1|B=1)-P(A=1|B=0)
=\frac{n_{11}}{n_{11}+n_{10}}-
\frac{n_{01}}{n_{01}+n_{00}}.
$$

The second expression requires both conditional denominators to be non-zero. $C_{\rm conditional}$ reflects, under the prescribed statistical unit, the difference in feedback probability between target activity being detected and not detected. It is not determined by neural recognition accuracy alone.

The proportion of feedback events that had detected target activity, $n_{11}/(n_{11}+n_{01})$, and the proportion of detected target activity that received actual feedback, $n_{11}/(n_{11}+n_{10})$, should also be reported. If a denominator is zero, the value is undefined and should not be filled as 0 or 100%.

Constructed example: among 100 independently defined valid decision opportunities, group A has $(n_{11},n_{10},n_{01},n_{00})=(36,4,4,56)$; group B has $(16,24,24,36)$. Both groups have 40 actual feedback events and both have 40 target activities detected, but group A has a contingency agreement rate of 92% and a conditional probability difference of about 0.833, whereas group B has an agreement rate of 52% and a conditional probability difference of 0. That is, the same feedback dose does not guarantee the same neural–feedback contingency.

This example is a mathematical construction, not clinical data. Biasiucci et al. used related contingency counts to study whether neural activity and FES were actually contingent; the conditional probability difference in this article is an auditable supplementary definition and is not passed off as the specific metric of the original paper (Biasiucci et al., 2018, Nat Commun).

Particular attention is needed:

- Overlapping time windows must not be treated as independent events.
- When task rest periods are long, a large number of $n_{00}$ may make the agreement rate high.
- Actual feedback in turn changes neural signals; when evaluating trigger contingency, it is advisable to clarify the neural information available before stimulation.
- If task permission, feedback probability, and neural scores all vary with fixed cues, statistical association can appear even without direct neural control. Analysis should be conducted within matched task phases, and actual feedback rules saved.

### 6. Main Feedback Implementation Types

| Type | What neural activity controls | Feedback features and limitations |
| --- | --- | --- |
| Orthosis/exoskeleton contingent movement | Starts, maintains, or selects assisted actions | Can produce relatively controllable joint movement; actual voluntary muscle contribution must be measured separately |
| BCI-FES | Triggers or modulates stimulation of target muscles | May produce voluntarily related sensory input and assisted movement; stimulation and movement outcomes need independent verification |
| Contingent peripheral nerve stimulation | Time-paired with the specified neural state | Can be used for mechanism research; does not necessarily require a complete functional movement |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]]-assisted motor practice | Uses the target neural variable to modulate display or other feedback | Can train neural control, but is not the same as real peripheral movement feedback |
| Task-related composite feedback | Combines visual, motor, tactile, etc. | Effect attribution must distinguish each component and its contingency rules |

Original studies support several specific implementations, but there is insufficient basis to prescribe that all patients should choose the same kind of feedback. Ramos-Murguialday et al. provide orthosis evidence, Biasiucci et al. provide BCI-FES evidence, Pichiorri et al. provide evidence for BCI-supported motor imagery training, and Mrachacz-Kersting et al. provide physiological and clinical research evidence for contingent stimulation.

## Implementation Workflow and Key Parameters

### 1. Clarify Intervention Goals and Research Hypotheses

Different research goals correspond to different primary endpoints. For example:

- Mechanism research: can contingent stimulation change the specified cortical excitability index?
- Technical validation: can participants trigger enough compliant assisted movements during actual training?
- Specific rehabilitation research: is contingent feedback superior to non-contingent feedback matched for stimulation and training dose?
- Clinical comparison: as an add-on to conventional rehabilitation, does it improve independent motor function?
- Long-term application research: can it be delivered safely under the specified service conditions and maintain and transfer functional benefit?

Primary hypothesis, primary endpoint, sample-size rationale, allocation method, intervention period, analysis population, and follow-up time should be pre-registered. In particular, it is necessary to distinguish whether the main comparison is against conventional therapy, active training, or sham BCI. Different controls answer different questions.

### 2. Baseline and Participant Stratification

| Variable | Reason to record |
| --- | --- |
| Disease type and stage | Natural recovery speed, stability, and mechanisms may differ |
| Lesion location and severity | Affects target neural activity, residual movement, and feedback availability |
| Affected side and dominant side | Interprets electrodes, movements, and functional tasks |
| Baseline upper/lower-limb motor function | Sets independent evaluation and expected difficulty |
| Available sensory function | Confirms whether feedback is perceivable and safe |
| Cognition, vision, and task comprehension | Affects following instructions and active engagement |
| Conventional rehabilitation, medication, and other interventions | May affect neural activity and functional change |
| Pre-training neural recordings and BCI usability | Interprets calibration failure, screening, and representativeness |

Baseline functional differences may create different improvement room, especially near the scale ceiling or floor. Random allocation can balance known and unknown factors in expectation; small trials may still be imbalanced, and key baseline variables should be considered according to the pre-specified analysis plan. Covariate matching or balanced allocation without randomization must not be described as a randomized trial.

Ramos-Murguialday et al. conducted a randomized sham-feedback study in patients with severe chronic post-stroke hand weakness; Biasiucci et al. used chronic stroke patients with covariate-balanced allocation. The selection and allocation limitations of the latter need to be retained independently (Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun).

### 3. Choose Motor Tasks and Target Neural Features

Common tasks may include affected-hand extension, finger opening and closing, upper-limb reaching, ankle dorsiflexion, or other definable movements. Selection needs to match the rehabilitation goal. For example, training aimed at hand extension should not infer recovery of complete complex grasping ability from hand neural signal changes alone.

| Task | Neural training target | Independent reference |
| --- | --- | --- |
| Movement attempt and rest | Recognize attempt-related patterns | Cue and behavioral reference, residual EMG |
| Motor imagery and rest | Recognize imagery-related patterns | Task instructions, comprehension, and reports |
| Self-initiated movement attempts | Continuous detection not dependent on each actual onset | Independent annotation or proxy and uncertainty |
| Task-related assisted movement | Map detection results to functional movement | Actual movement and feedback |
| Precise contingent stimulation | Correspondence between the specified potential phase and sensory afference | Timing estimation, stimulation logs, and neurophysiological evaluation |

Motor imagery and movement attempt are not synonyms. In patients without measurable movement, the actual onset time may lack independent ground truth. If the training model uses only external cue periods as labels, it should be explicit that it estimates the prescribed attempt condition, not the known subjective intention of every millisecond.

Target feature selection can be performed in independent calibration data, recording electrodes, frequency bands, time windows, reference, feature selection method, training split, and model version. For ipsilesional, contralesional, or bilateral networks, the only effective patient-individual feedback target cannot be automatically specified merely from the "normal brain pattern."

### 4. Calibration Experiment and Usability Validation

The main goal of the calibration phase is to establish a neural model that distinguishes the target motor task from non-target states. It is recommended to include:

1. Explain and verify that participants can understand the task.
2. Save target movement cues, rest cues, and prescribed execution windows.
3. Synchronously record neural data, residual EMG, eye movements, or actual movement (if available).
4. Split training, validation, and test by complete trial or run block.
5. Determine features, thresholds, and causal processing on an independent calibration validation set.
6. Record participants who failed to establish a reliable model and how they were handled.

It is inadvisable to retain only patients who easily control the BCI post hoc and then interpret the effects as average efficacy for all clinically eligible patients. If the goal is indeed screening suitable users, screening rules should be set in advance, and the screening proportion and target population range should be reported.

Biasiucci et al. did not use low BCI performance as an exclusion criterion; they used individual initial calibration to distinguish hand-extension attempts from rest, used the same classifier in subsequent therapy, and adjusted the trigger threshold during training. This shows that versions of the classification model and trigger rules need to be recorded separately (Biasiucci et al., 2018, Nat Commun).

### 5. Timing Design for Single-Trial Training

The following is a state-machine illustration organized from contingent feedback studies, not intervention software or a clinical operating procedure that can be used directly in patients.

```text
BASELINE / REST
  → PREPARE
  → TASK_ALLOWED
  → DETECT_CANDIDATE
  → FEEDBACK_REQUEST
  → FEEDBACK_VERIFIED
  → RECOVERY / REST

TASK_ALLOWED：
  只有符合神经检测、质量和安全条件才请求关联反馈
  若超时或无法确认目标状态，记录未触发试次

任何阶段：
  设备异常、用户暂停、专业人员中止或安全限制
  → STOPPED / INVALID
  保留原因、时间及实际已完成剂量
```

For the sham-feedback control, a pre-determined non-contingent rule generates requests rather than the current neural detection directly triggering them. Both groups can still record neural activity synchronously to audit actual contingency. Even if sham feedback is not triggered by neural signals, it may coincidentally coincide with target activity; the true co-occurrence rate of sham feedback must not be assumed to be zero merely by group assignment.

In sustained attempt tasks, patients may be instructed to continue attempting during assisted movement. This design differs from briefly paired stimulation only before movement onset. Start, end, actual feedback, and participant instructions should be recorded, and time windows of different pairing mechanisms should not be mixed.

### 6. Adaptive Thresholds, Repetition Control, and Training Dose

Clinical training usually focuses on whether participants can obtain sufficient effective practice, not only classification accuracy. A too-high threshold may lead to many non-triggers; a too-low threshold may produce feedback weakly related to target neural activity. If the threshold is changed, the reason, actual neural target values, and feedback counts need to be saved to avoid misinterpreting learning effects because of threshold changes.

Let the number of training opportunities be $N_{\rm opp}$, the number of actual feedback events $N_A$, and the number of contingent feedback events confirmed by independent rules $N_{\rm pair}$; one may report

$$
R_{\rm feedback}=\frac{N_A}{N_{\rm opp}},\qquad
R_{\rm pair|feedback}=\frac{N_{\rm pair}}{N_A},
$$

as well as the number of pairings per session $N_{\rm pair}$. The latter ratio requires $N_A>0$. It should also be stated how "contingency" is defined by the detector, independent neural criteria, or manual review; this metric cannot replace the detection sensitivity for true movement intention.

Training dose can be recorded at several levels:

| Level | Recommended record |
| --- | --- |
| Planned attendance | Number of sessions, planned duration per session |
| Actual attendance | Completed sessions, absences, rescheduling |
| Task attempts | Number and duration of valid and invalid attempts |
| Actual assistance | Number of feedback events, duration of valid assisted movement |
| Neural-contingent assistance | Number and duration of events meeting the preset contingency rule |
| Conventional rehabilitation | Other training actually received by both groups |
| User burden | Preparation, pauses, fatigue, discomfort, and dropout |

For continuous valid feedback, $D_{\rm valid}=\sum_k m_k\Delta t_k$ can be computed from the valid flag $m_k$ and time interval $\Delta t_k$ of each time segment. If the neural contingency mask $b_k$ and actual feedback $a_k$ are also recorded, the duration satisfying all conditions $\sum_km_kb_ka_k\Delta t_k$ can be constructed. This duration does not directly equal the effective physiological pairing dose, because the time points within continuous feedback are not independent pairing events.

Biasiucci et al. set within-session threshold adjustments to maintain feasible task difficulty; this practice suggests that actual feedback amount and threshold changes both need recording, and a uniform optimal trigger rate should not be inferred from one paper (Biasiucci et al., 2018, Nat Commun).

### 7. Choice of Control Conditions: Separating Overall Benefit from Contingency-Specific Effects

| Control | Primary factor controlled | Remaining interpretive limitation |
| --- | --- | --- |
| Conventional rehabilitation | Background of usual clinical care | Differences in extra training time, contact, and expectations |
| Time-matched active motor practice | Practice and training dose | Device feedback and sensory input may differ |
| Independent FES/robot assistance | Peripheral stimulation or assisted movement itself | Active task, feedback timing, or degree of engagement may differ |
| Sham BCI (Sham BCI) | Decouples direct dependence on current target neural activity | Coincidental co-occurrence, perceived controllability, and expectations still need verification |
| Yoked feedback (Yoked feedback) | Matches feedback count and time distribution as far as possible | Individual actual activity differs from replayed feedback; perceived experience may differ |
| Different temporal contingency conditions | Tests the importance of temporal relationships | Neural detection, stimulation sensation, and other factors should be the same |
| Unassisted motor imagery | Mental practice itself | Cannot fully control feedback, sensation, and device experience |

The best control depends on the scientific question. To estimate the additional efficacy of contingency, it is advisable to match actual assistance counts, training duration, task instructions, device, sensory input, and conventional rehabilitation as far as possible. To evaluate real-world overall rehabilitation value, a conventional-therapy control remains meaningful, but cannot alone prove a contingency mechanism.

Ramos-Murguialday et al. compared real brain-controlled orthosis movement with random orthosis movement and matched subsequent physical therapy; Biasiucci et al. designed the timing and count distribution of non-contingent stimulation based on early real-feedback data. Both schemes reflect the value of experimentally manipulating contingency (Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun).

### 8. Blinding, Randomization, and Consistency of Actual Intervention

For clinical efficacy studies, independent allocation procedures, allocation concealment, pre-registration, and blinded outcome assessors should be used where possible. If participants or therapists can infer group from feedback controllability, this limitation should be reported, and group guesses, expectations, and subjective controllability measured where appropriate.

Sham-feedback designs cannot merely state "identical appearance." Actual feedback in the two groups should also be compared for:

- Number and duration of assistance in each effective training block;
- Distribution of feedback timing relative to task cues;
- Actual assisted movement amplitude and degree of completion;
- Task success experience and number of pauses;
- Actual degree of contingency between neural activity and feedback;
- Instances of trainers adjusting thresholds or intervening manually.

A non-significant difference in mean feedback counts between groups is insufficient to prove strict dose equivalence. The size of differences and their uncertainty should be reported. If a study aims to test that two doses are comparable, it should be evaluated against a pre-specified equivalence margin and corresponding analysis design, not merely $p>0.05$.

Although Biasiucci et al. designed double-blind conditions, the researchers noted that experienced therapists might guess group assignment, and placebo effects were not independently assessed; the study allocation also cannot necessarily be regarded as a directly randomized procedure. These limitations affect causal interpretation and must not be omitted simply because clinical results were positive.

### 9. Real-Time Processing and Safety Quality Control

| Problem | Possible consequence | Should record and check |
| --- | --- | --- |
| Residual movement and EMG contamination | Model uses peripheral muscle activity rather than target brain activity | Synchronous auxiliary recording, neural input scope, and artefact rules |
| Eye movements, attention, and posture changes | Form non-target classification information | Task condition matching, independent quality checks |
| Recording artefacts caused by electrical stimulation | Model scores after stimulation are changed by non-neural activity | Explicit pre/post-stimulation processing, rejection, and signal quality |
| Sensory responses after stimulation/movement | Mistaking feedback-induced neural change for prior intention | Audit triggering using information available before stimulation |
| Cross-session drift | Neural model and fixed threshold fail | Calibration rules, fixed scale, and version logs |
| Assisted movement does not reach target | Planned pairing does not produce expected feedback | Actual movement, sensing, and therapist verification |
| Fatigue, discomfort, disease changes | Reduce effective training or create risk | Rest, stopping, medical assessment, and adverse events |
| Software and device failures | Unintended feedback or inability to execute | Independent safety permission, actual feedback logs, and unavailable intervals |

Electrical stimulation parameters, applicability, monitoring, and safety stopping must be determined by professionals according to the device and clinical protocol. This article does not provide an electrical stimulation plan that can be directly used in individuals or patients; original study settings should not be reported as clinical recommendations either.

For potentially high-risk actions, the device's own independent safety measures must be retained. EEG classifier accuracy, software gating, or error-free training records must not be treated as device safety certification.

### 10. Minimal Synchronized Records and Data Structure

A cross-layer time axis is recommended to avoid saving only final per-session scores.

| Data field | Description |
| --- | --- |
| `participant/session/run/trial` | Clinical subject and task hierarchy |
| `group/protocol_version` | Actual intervention group and version |
| `cue_time/attempt_allowed` | Cue and task permission, not the true intention onset |
| `feature_start/end` | Information range of the current neural decision |
| `neural_feature/score/model_version` | Neural target, model score, and version |
| `threshold/threshold_update` | Actual threshold and adaptation record |
| `quality/safety/permission` | Neural signal and system permission states |
| `decoder_event_time` | Neural detection event |
| `command_time` | Actual command issued |
| `feedback_actual_start/end` | Actual feedback start/end or explicit proxy |
| `movement_actual` | Observable assisted movement and degree of completion |
| `manual_override/abort` | Manual assistance, abort, and reason |
| `adverse_event` | Adverse events actually occurring |
| `assessment_id/time/device_state` | Independent clinical assessment time point and device state |

Raw data and derived analysis data should be saved separately as logs, counting rules, timing-matching definitions, and versions. If neural triggering and feedback come from different device clocks, synchronization error and drift should be recorded. Analysis should not equate stimulation software confirmation with the movement or sensory feedback the patient actually received.

## Performance Evaluation and Quality Control

### 1. Layering of Technical, Neurophysiological, and Clinical Endpoints

| Level | Main endpoint | Evidence it cannot replace |
| --- | --- | --- |
| Technical | Neural identification, trigger rate, false triggering, and feedback latency | Cannot replace motor recovery |
| Closed loop | Actual contingent feedback and effective dose | Cannot directly prove plasticity |
| Neurophysiological | Movement-related neural activity, excitability, connectivity, etc. | Cannot directly prove clinical improvement |
| Body function | Voluntary movement, muscle strength, joint motion, and motor control | Not equivalent to daily activity independence |
| Activity ability | Independent evaluation of upper-limb tasks, walking, etc. | Not equivalent to all life contexts |
| Long-term clinical | Functional retention, daily living, and quality of life | Requires independent follow-up and controls |
| Safety and usability | Abort, device failure, adverse events, and burden | No observed events does not prove no risk |

Each level can form a valid study, but reporting should correspond to its true endpoint. The Cochrane review evaluated upper limb, lower limb, activities of daily living, and adverse events separately, showing that these outcomes should not be merged into a single "rehabilitation response rate" (Qin et al., 2026, Cochrane Database Syst Rev).

### 2. Technical Performance and Actual Feedback Execution

For independently labeled task conditions, detection sensitivity, specificity, and false trigger rate can be computed; for actual feedback opportunities, feedback rate, degree of contingency, and effective dose should be computed separately. If the neural classification model has rejection, the number of rejections and the denominator should be reported.

It is recommended to answer the following questions independently:

- Is there enough neural signal available for the current motor task?
- Does neural detection occur during time periods compliant with task rules?
- Is feedback actually produced after detection?
- Does feedback produce the expected assisted movement?
- How much time cannot be trained because of signal quality or safety restrictions?
- Are the feedback amount and timing distribution matched between the real and non-contingent groups?

High classification accuracy and low actual trigger rate can occur together, for example when a stricter threshold is chosen; high trigger rate and lower specificity can also occur together. Clinical training should not claim optimal contingency merely by choosing the threshold that produces the most feedback.

### 3. Neurophysiological Evaluation and Mechanistic Interpretation

Depending on the research goal, one may choose:

- ERD/ERS related to motor imagery or attempts.
- MRCP amplitude and its temporal relationship to prescribed events.
- Motor evoked potential (Motor evoked potential, MEP) and other corticospinal excitability-related indicators.
- Resting or task-related functional connectivity and effective connectivity (Effective connectivity).
- Residual EMG activity and kinematic performance.

These indicators reflect different processes. Scalp EEG connectivity estimates are not direct measures of anatomical connectivity; MEP amplitude changes do not uniquely correspond to a particular cortical plasticity mechanism. Signal processing, reference, quality, measurement time points, and between-group controls should be saved, and causal statements limited.

Mrachacz-Kersting et al.'s 2012 physiological study used MEP to evaluate excitability changes under specified contingent conditions; Biasiucci et al. observed that connectivity changes correlated with motor improvement; Ramos-Murguialday et al. reported functional imaging and EMG-related results. These phenomena support further mechanistic research but are insufficient to prove that a certain neural indicator mediates all clinical benefit.

### 4. Fugl-Meyer Motor Function Assessment

The Fugl-Meyer Assessment (Fugl-Meyer Assessment, FMA) originates from methods for measuring post-stroke hemiplegic physical function. The commonly used upper-extremity motor subscale (FMA-UE) is on a 66-point scale, and the lower-extremity motor subscale (FMA-LE) on a 34-point scale; the actual scale version, items, and scoring manual used should be followed, rather than changing the scoring and still using the original scale name (Fugl-Meyer et al., 1975, Scand J Rehabil Med).

Standard scales and study-specific modifications need to be distinguished. Ramos-Murguialday et al. used a cFMA combining hand and modified upper-limb items with a maximum of 54 points; its 3.41-point change cannot be directly treated as an equivalent change to the same value on the standard 66-point FMA-UE (Ramos-Murguialday et al., 2013, Ann Neurol).

Let the participant's pre-training, post-training, and follow-up scores be $Y_{\rm pre},Y_{\rm post},Y_{\rm follow}$, respectively; then

$$
\Delta Y_{\rm post}=Y_{\rm post}-Y_{\rm pre},
\quad
\Delta Y_{\rm follow}=Y_{\rm follow}-Y_{\rm pre}.
$$

Retention or decline can be further expressed as $Y_{\rm follow}-Y_{\rm post}$. Scale scores are totals of prescribed items; an increase in points should not be directly interpreted as a linear percentage increase in motor ability.

### 5. Clinical Significance, Measurement Error, and Different Functional Levels

Minimal detectable change (Minimal detectable change, MDC) mainly concerns the range of measurement error; minimal clinically important difference (Minimal clinically important difference, MCID) concerns changes that are meaningful to patients and clinically. The two cannot substitute for each other.

If a classical measurement-error model is adopted, with standard error of measurement $SEM$ and two measurements having independent, identically distributed, approximately normal errors, one can construct

$$
MDC_{95}=1.96\sqrt{2}\,SEM.
$$

This is a psychometric definition example, not a universal fixed threshold for FMA. Actual MDC and MCID need to be determined according to the scale, disease stage, severity, population, and measurement studies. Biasiucci et al. used 5 points as the clinically relevant change criterion in their standard FMA-UE study; this criterion should retain the original study conditions and cannot be set as a universal standard for all stroke patients or all FMA versions.

Rehabilitation evaluation may also include the Action Research Arm Test (Action Research Arm Test, ARAT), muscle strength, spasticity, walking, and activities of daily living indicators. Primary outcomes should be pre-specified according to the specific rehabilitation goal, with corresponding standardized assessment. Even if physical function scores improve, it does not necessarily mean participants have acquired a corresponding degree of activity independence (Qin et al., 2026, Cochrane Database Syst Rev).

### 6. Effect Sizes and Causal Analysis in Controlled Studies

For intervention group $G=1$ and control group $G=0$, an intuitive between-group difference in change is

$$
\widehat\delta=
(\overline Y_{1,\rm post}-\overline Y_{1,\rm pre})
-(\overline Y_{0,\rm post}-\overline Y_{0,\rm pre}).
$$

Under the same scale the unit is points. Formal analysis may use pre-specified baseline-adjusted regression, mixed-effects models, or other methods appropriate to the design, reporting between-group estimates, confidence intervals, and missing-data handling, rather than only comparing "experimental group significant, control group not significant."

For example, construct data: real group mean improvement 6 points, control group mean improvement 3 points, then the between-group difference in change is 3 points; one cannot attribute all 6 points to the specific effect of neural-contingent feedback merely because the real group's pre-post test was significant. This example is a statistical illustration, not a clinical result.

If adherence differs after allocation, intention-to-treat (Intention-to-treat, ITT) analysis and per-protocol analysis answer different questions. The primary analysis population should be pre-specified and sensitivity analyses for missing data and discontinuation conducted. Reclassifying "learners" and "non-learners" after training according to whether BCI control was successful is grouping by a post-intervention variable and cannot automatically support a randomized causal comparison.

Correlation between the degree of neural activity contingency and FMA change may also be affected by baseline function, task engagement, feedback dose, and group. Even if the correlation is significant, it does not mean that every unit increase in contingency produces a definite clinical improvement. Mechanistic mediation analysis requires stronger designs and assumptions.

### 7. Retention, Transfer, and Withdrawal of Immediate Assistance

Evaluation at the end of training should make explicit whether BCI, FES, robot, or other motor assistance is still on. For research claims of voluntary motor recovery, the primary evaluation should be conducted under prescribed conditions without immediate device assistance; if other conventional assistance must be retained clinically, it should be standardized and recorded.

Three distinct evaluation scenarios are recommended:

1. **Device-on evaluation:** understand which movements the system can help complete at that time.
2. **Post-training evaluation without immediate assistance:** examine voluntary function or ability under clinical standards.
3. **Delayed follow-up and new-task evaluation:** examine whether improvement is retained and transfers to activities not directly trained.

If other rehabilitation, medication changes, or self-practice continue during follow-up, this information should be recorded. Follow-up scores remaining above baseline support a retention phenomenon, but without an appropriate concurrent control, all subsequent changes cannot be directly attributed to the original intervention.

### 8. Adverse Events and Implementation Feasibility

Device-related and clinically related adverse events, fatigue, pain, discomfort, skin problems, discontinuation, and abnormal movements should be pre-specified and actively collected. Report the subject, duration, management, severity, possible relationship, and whether the participant withdrew. The above are suggested research monitoring categories and do not mean every adverse event has been observed in this node's literature.

Even if a small-sample study observes no adverse events, rarer risks cannot be ruled out on that basis. The 2026 Cochrane review considered evidence on adverse events under various controls still uncertain, indicating that safety conclusions require sufficient samples and systematic recording (Qin et al., 2026, Cochrane Database Syst Rev).

In clinical application, individual patient risk, device regulations, and professional evaluation take precedence over experimental model triggering results. Participants should retain the right to pause, refuse, and end training.

## Relation to Brain–Computer Interfaces

Neural activity-dependent motor rehabilitation training is a mature task family in which BCI extends from neural control and functional assistance to intervention research. Its methodological feature is that current brain activity has actual control over sensorimotor feedback, and the effects of repeated training are examined with independent neurophysiological and behavioral measurements.

Unlike direct neuroprosthetic control, this paradigm does not necessarily pursue maximum movement degrees of freedom or the highest continuous control speed. A relatively simple binary movement-attempt detector can provide contingent feedback in a particular experiment; however, whether it has therapeutic value depends on the actual implementation of pairing, control quality, training dose, and independent clinical endpoints. It also differs from ordinary neurofeedback in that its important object of study often includes the contingency between neural activity and peripheral sensorimotor feedback.

This paradigm can reuse methods from motor imagery, attempted movement, asynchronous intention detection, neurofeedback, and object manipulation nodes, but the technical results of those nodes cannot be directly transcribed into rehabilitation efficacy. Current evidence supports conducting such research but is not sufficient to conclude that BCI rehabilitation has stable specific efficacy in all patients, all tasks, and all control conditions (Qin et al., 2026, Cochrane Database Syst Rev).

## Representative Studies and Reproduction Information

### 1. Mrachacz-Kersting et al. (2012): A Physiological Study of Temporal Contingency

In a motor imagery ankle dorsiflexion task, the study paired peripheral afference with different phases of the cortical potential evoked by imagined movement (50 repetitions), and used transcranial magnetic stimulation-induced motor evoked potentials to evaluate cortical motor output. The abstract reports that significant changes were observed only when afference was paired with a specific negative peak phase.

This study is human evidence for the temporal contingency mechanism, not proof of functional improvement for all rehabilitation interventions. The verification scope was the formal abstract; the stimulation timing estimation or complete neurophysiological analysis was not reproduced. Original article: [DOI](https://doi.org/10.1113/jphysiol.2011.222851) (Mrachacz-Kersting et al., 2012, J Physiol).

### 2. Ramos-Murguialday et al. (2013): Contingent Orthosis Training with a Randomized Control

| Item | Verified original result |
| --- | --- |
| Participants | 32 participants with severe chronic post-stroke hand weakness unable to actively extend fingers |
| Grouping | 16 real contingent orthosis, 16 random non-contingent orthosis |
| Training | 4 weeks of weekday training, actually 17.8±1.4 days |
| Neural variable | Ipsilesional SMR desynchronization |
| Feedback | Upper-limb/hand orthosis movement; contingent on neural activity in the real group |
| Combined intervention | Both groups received the same subsequent behavioral physical therapy |
| Primary evaluation | Modified combined hand and upper-limb Fugl-Meyer score (cFMA, 54-point scale) |
| Main result | Reported a between-group time interaction and a cFMA improvement difference of 3.41±0.563 points, p=0.018 |

The study has value as a randomized sham-feedback control, but it used a specific chronic severe hand-impairment population and a modified scale, so it does not represent the average effect of standard FMA-UE in all patients. Source: [DOI](https://doi.org/10.1002/ana.23879); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC3700597/). Abstract and Methods were verified; patient data were not actually recomputed (Ramos-Murguialday et al., 2013, Ann Neurol).

### 3. Pichiorri et al. (2015): BCI-Supported Motor Imagery as an Add-On to Conventional Rehabilitation

28 patients with subacute stroke and severe motor deficits were randomized to BCI-supported motor imagery training or motor imagery training without BCI, 14 each, with a 1-month intervention. The primary outcome was upper-limb FMA. The abstract reports that the BCI group had a higher probability of reaching the study-defined clinically relevant improvement (p<0.03), and that some sensorimotor neural activity changes correlated with functional improvement.

This trial studied the added value of BCI-assisted motor imagery, not a direct test of the contingency-specific effect of an orthosis or FES. Currently only the formal abstract was verified; all feedback implementation and training dose details were not obtained, and are not supplied here. Source: [paper](https://doi.org/10.1002/ana.24390) (Pichiorri et al., 2015, Ann Neurol).

### 4. Biasiucci et al. (2018): Brain-Activity-Contingent FES with Long-Term Follow-Up

| Item | Verified original result |
| --- | --- |
| Participants | 27 patients with chronic stroke; 14 real BCI-FES, 13 sham FES |
| Allocation | Sequential enrollment; the first 4 entered the real group to build the sham-feedback statistical distribution, and subsequent allocation was balanced on important covariates |
| Neural recording | 16 scalp electrodes, 512 Hz; individualized model distinguishing hand-extension attempts from rest |
| Training | Planned 10 sessions over 5 weeks, about 60 minutes each (including preparation), rescheduled when necessary |
| Task | 15 hand-extension attempts per run, 3–8 runs per session |
| Control | Same device and instructions; sham group feedback not contingent on current neural activity |
| Clinical outcome | Real group FMA-UE improvement 6.6±5.6 points, sham group 2.1±3.0 points |
| Follow-up | 6–12 months; the original reported that benefits in the real group were retained, with one person in each group lacking follow-up evaluation |

The allocation method in the paper's body is more specific than the bibliographic record type in databases, so this node describes it as a double-blind sham-stimulation controlled study rather than directly as a strictly randomized trial. The study also reported correlation between the degree of neural–stimulation contingency and FMA change, but correlation alone cannot establish a mediation mechanism. The study noted limitations including possible therapist inference of group, dose differences, and lack of placebo-effect measurement.

Reproduction locations: Methods Subjects, Brain-computer interface, and BCI- and sham-FES therapies, Fig. 1, 3, 4, and Table 3. Source: [original article](https://doi.org/10.1038/s41467-018-04673-z); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC6010454/). Trial registration was EudraCT 2017-000755-97, described by the paper as retrospective registration; this node did not independently verify the registration history or run source-data analysis (Biasiucci et al., 2018, Nat Commun).

### 5. Mrachacz-Kersting et al. (2019): Lower-Limb Contingent Stimulation in Subacute Stroke

The study targeted movement-related brain-state-dependent stimulation in subacute stroke patients, compared the contingent intervention with a control condition, used lower-limb Fugl-Meyer scores as the primary functional endpoint, and also observed MEP. The abstract reports median lower-limb FMA improvement of 6.5 and 3 points in the contingent and control groups, respectively (p=0.029), and reports MEP amplitude changes after training sessions in the contingent group.

This study provides original clinical evidence for the lower limb and the contingent stimulation approach; its results cannot prove all lower-limb BCI rehabilitation schemes effective. Currently only the formal abstract's objectives, results, and conclusions were verified; all sample grouping, stimulation parameters, or long-term follow-up details were not obtained, and are not supplied here. Source: [paper](https://doi.org/10.1002/ana.25375) (Mrachacz-Kersting et al., 2019, Ann Neurol).

### 6. Qin et al. (2026): Cochrane Synthesis and Uncertainty about Specific Efficacy

The Cochrane review published in August 2026, with searches up to 27 October 2025, included 43 randomized controlled trials with 1628 stroke patients. The studies mainly involved subacute or chronic stroke, EEG motor imagery BCI, and combined schemes with robots, electrical stimulation, or neurofeedback.

For the sham BCI control, the pooled standardized mean difference (Standardized mean difference, SMD) for upper-limb motor function was 0.22, 95% confidence interval −0.08 to 0.52 (9 studies, 279 people; low-certainty evidence). This interval includes no difference; specific efficacy of contingency or BCI cannot be considered established.

The authors concluded that relative to conventional rehabilitation, upper-limb function may improve slightly; benefit for activities of daily living is very uncertain. Due to risk of bias, sample size, heterogeneity, and potential publication bias, overall evidence certainty is low to very low. Different controls and different clinical endpoints should be interpreted separately. The review did not include only neural activity-contingent FES with strict stimulation-dose matching, so its results also cannot alone refute all specific contingent schemes.

Verification scope: Cochrane official abstract and PubMed formal abstract; the risk-of-bias assessment, inclusion criteria, and forest plots of the 43 trials were not audited one by one. Source: [Cochrane official summary](https://www.cochrane.org/evidence/CD015065_brain-computer-interface-training-beneficial-improving-movement-and-daily-activities-after-stroke), [paper DOI](https://doi.org/10.1002/14651858.CD015065.pub2) (Qin et al., 2026, Cochrane Database Syst Rev).

## Applicability Limits and Failure Conditions

- **Neural detection failure:** Different lesions, task comprehension, fatigue, and signal drift may make the calibrated pattern unable to reproduce stably.
- **Uncertain proxy labels:** When no movement is visible, the task cue is not the true intention moment, and neural detection cannot be directly taken as the ground truth of subjective intention.
- **Closed-loop contingency not truly realized:** Software triggering is not the same as actual feedback; post-stimulation artefacts may contaminate contingency analysis.
- **Confounded dose and timing:** Differences between groups in actual assistance counts, timing, movement amplitude, and conventional rehabilitation weaken attribution to the contingency mechanism.
- **Selection bias and allocation bias:** Excluding patients with poorer control ability, non-random allocation, and dropout may affect population representativeness and efficacy estimation.
- **Insufficient mechanistic evidence:** Excitability, rhythm, or connectivity changes and their correlations cannot alone prove synaptic mechanisms or clinical mediation.
- **Separation of neural learning and clinical efficacy:** Higher neural identification rate or effective feedback rate does not necessarily improve device-free motor function.
- **Confusion of immediate assistance with recovery:** Functional performance with the device on is not voluntary recovery after assistance is withdrawn.
- **Heterogeneous clinical evidence:** Different disease stages, controls, devices, training content, and scales make results non-interchangeable.
- **Uncertainty of safety and long-term effects:** Small samples and limited follow-up are insufficient to establish safety, retention, and activity independence in all populations.

The above limitations are summarized from original studies of contingent stimulation and BCI motor rehabilitation, control designs, and the 2026 Cochrane review. Current evidence supports neural activity-dependent feedback as a BCI rehabilitation experimental paradigm with years of human practice; however, it cannot yet determine a unified optimal neural target, feedback latency, dose, or treatment plan with established specific efficacy for all patients.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Fugl-Meyer et al., 1975, Scand J Rehabil Med) | A. R. Fugl-Meyer, L. Jääskö, I. Leyman, S. Olsson & S. Steglind. The post-stroke hemiplegic patient. 1. A method for evaluation of physical performance | Scand J Rehabil Med 7:13–31 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/1135616/) | Foundational clinical measurement method | Bibliographic record and formal abstract: hemiplegic motor function evaluation; complete original scoring manual not obtained. |
| (Mrachacz-Kersting et al., 2012, J Physiol) | Natalie Mrachacz-Kersting, Signe Rom Kristensen, Imran Khan Niazi & Dario Farina. Precise temporal association between cortical potentials evoked by motor imagination and afference induces cortical plasticity | J Physiol 590:1669–1682 | [DOI](https://doi.org/10.1113/jphysiol.2011.222851) | Original human neurophysiological study | Abstract: motor imagery and afference timing, MEP changes; not long-term clinical efficacy. |
| (Ramos-Murguialday et al., 2013, Ann Neurol) | Ander Ramos-Murguialday et al. Brain-machine interface in chronic stroke rehabilitation: a controlled study | Ann Neurol 74:100–108 | [DOI](https://doi.org/10.1002/ana.23879); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3700597/) | Randomized sham-feedback controlled study | Abstract and Methods: contingent orthosis, matched physical therapy, and cFMA; specific population and modified scale. |
| (Pichiorri et al., 2015, Ann Neurol) | Floriana Pichiorri et al. Brain-computer interface boosts motor imagery practice during stroke recovery | Ann Neurol 77:851–865 | [DOI](https://doi.org/10.1002/ana.24390) | Randomized controlled pilot study | Abstract: BCI-supported motor imagery, independent function and neural results; not an FES contingency-specific trial. |
| (Biasiucci et al., 2018, Nat Commun) | Andrea Biasiucci et al. Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke | Nat Commun 9:2421 | [DOI](https://doi.org/10.1038/s41467-018-04673-z); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6010454/) | Original sham-stimulation controlled study | Methods, Fig. 1, 3–4, Table 3, and Discussion: contingent FES, dose, allocation, clinical and follow-up results; not strict randomization. |
| (Mrachacz-Kersting et al., 2019, Ann Neurol) | Natalie Mrachacz-Kersting et al. Brain state-dependent stimulation boosts functional recovery following stroke | Ann Neurol 85:84–95 | [DOI](https://doi.org/10.1002/ana.25375) | Original clinical intervention study | Abstract: subacute stroke, lower-limb FMA and MEP; complete method details not obtained. |
| (Qin et al., 2026, Cochrane Database Syst Rev) | Yu Qin et al. Brain-computer interface training for motor recovery after stroke | Cochrane Database Syst Rev 2026(8):CD015065, 2026-08-21 | [DOI](https://doi.org/10.1002/14651858.CD015065.pub2); [official abstract](https://www.cochrane.org/evidence/CD015065_brain-computer-interface-training-beneficial-improving-movement-and-daily-activities-after-stroke) | Systematic review and meta-analysis | Search to 2025-10-27; 43 RCTs, different controls and low/very low certainty; original trials not audited one by one. |
