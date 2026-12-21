---
publish: true
aliases:
  - Brain-controlled exoskeleton gait state machine
  - BCI exoskeleton
  - Gait finite state machine
  - FSM
  - Hybrid gait control
  - Brain-controlled lower-limb exoskeleton
  - Gait phase control
title: Brain-Controlled Exoskeleton Gait State Machine
description: Explains the hierarchical state machine linking intention states, device modes, and actual gait phases in brain-controlled lower-limb exoskeletons, covering asynchronous start and stop, sequential evidence, sensor fusion, hybrid systems, state constraints, fault verification, and the evidentiary boundaries of human studies and rehabilitation.
created: 2026-12-19T06:26:15.165Z
---

# Brain-Controlled Exoskeleton Gait State Machine

> **One-sentence summary:** A brain-controlled exoskeleton gait state machine uses neural decoding to issue high-level intention requests such as walking, stopping, or posture transitions, and combines them with the device mode, the actual gait phase, and an independent safety state to decide which task transitions are admissible, so that a low-bandwidth BCI and the continuous control of a lower-limb robot work in coordination; correctly recognizing motor intention does not mean that gait can be executed independently and safely (Do et al., 2013, J Neuroeng Rehabil; López-Larraz et al., 2016, Front Neurosci).

## Quick understanding

The user wants to start walking, and the brain–computer interface may recognize walking motor imagery. The exoskeleton may at that moment be in a seated posture, preparing to stand, in double-leg support, in single-leg swing, or in a fault state. The same "walk" command cannot produce the same movement in every state; if the user wants to stop, the system likewise needs to know the current mechanical and bodily state before a verified control layer can carry out the corresponding response.

Brain-controlled exoskeletons usually do not require the brain to generate, directly and continuously, the full trajectories of every hip, knee, and ankle joint. The BCI can be responsible for issuing high-level action requests, while the exoskeleton is responsible for verified gait trajectories, phase recognition, balance, and low-level execution. The state machine is responsible for connecting these processes, which differ in timescale and semantics.

This node discusses the mathematics, information interfaces, and research validation of hierarchical control; it does not provide hardware commands that could directly drive a human exoskeleton, joint angle/torque configurations, patient initiation conditions, or specific safe-shutdown procedures. Actual human use must be carried out by qualified medical and device-engineering teams according to the applicable device, patient assessment, and approved protocols.

## Method objectives and applicable conditions

### 1. Three classes of state must be defined independently

| State layer | Example | Primary information source |
| --- | --- | --- |
| User intention | Walking attempt, stop request, rest, unknown | EEG/ECoG decoding, confirmation, or other input |
| Device task mode | Seated, preparing to stand, standing, walking task, transitioning, fault | Device controller and actual execution receipts |
| Biomechanical gait phase | Stance, swing, contact transition, etc. | Plantar pressure, joint, IMU, contact sensors |
| Safety and authorization state | Authorization valid, sensor abnormality, professional intervention required | Independent device and study safety mechanisms |

The names above are generic semantic categories, not the set of available commands of any particular product. In particular, a stop request differs from actual rest, and the absence of a detected walking intention does not equal an explicit user request to stop. Movement phase should not be inferred solely from the output of a neural classifier; actual device feedback is an important source of mechanical state.

Inputs include time-stamped neural features, decoding evidence, task and device states, actual gait sensor data, quality and authorization states; outputs are high-level task requests together with their acceptance/rejection records, state transition logs, actual execution feedback, and performance evaluation. Low-level gait trajectories and torque control, patient protection, and balance assistance belong to the specific device design and are not directly determined by the mathematical abstraction of this node.

### 2. Different experimental conditions and device types

| Experimental type | Primary function | Evidentiary boundary |
| --- | --- | --- |
| Virtual walking/avatar | Tests neural state or movement decoding | Does not demonstrate actual lower-limb mechanics or human safety |
| Treadmill and suspended gait orthosis | Constrained walking task | Cannot be extrapolated directly to free overground walking |
| Overground lower-limb exoskeleton | Device-supported functions such as standing up and walking | Depends on support mode, device, and participant conditions |
| Self-supporting exoskeleton | The machine provides substantial balance and posture support | Does not mean that all lightweight devices can stand without support |
| Crutch-assisted exoskeleton | Human and machine jointly accomplish posture and balance tasks | Crutches, upper-limb ability, and assistant support must be reported |
| Rehabilitation training | Motor intention combined with movement feedback | Post-intervention clinical function must be measured separately |

Do et al. (2013) used a robotic gait orthosis suspended above a treadmill; López-Larraz et al. (2016) studied an overground exoskeleton design without body-weight or balance support; Ferrero et al. (2024) used a self-supporting REX device. The three differ in mechanical support, task, and population, and cannot be ranked directly on decoding accuracy alone (Do et al., 2013, J Neuroeng Rehabil; López-Larraz et al., 2016, Front Neurosci; Ferrero et al., 2024, J Neuroeng Rehabil).

### 3. Functional assistance and rehabilitation

Assistive applications focus on function and usability while the device is operating; rehabilitation applications additionally focus on the person's own motor function and neural changes after training. A correct walking intention triggering the device, the exoskeleton completing the walk, and improved walking ability after the device is discontinued are distinct endpoints. Research in which a brain–spine interface restores neural control pathways through spinal stimulation also cannot automatically serve as direct validation of a brain-controlled mechanical exoskeleton state machine; for example, the digital bridge of Lorach et al. (2023) is a different effector technology (Lorach et al., 2023, Nature).

## Basic principles

### 1. Formal definition of a finite state machine

A discrete finite state machine (FSM) can be written as

$$
\mathcal M=(S,E,\delta,s_0,O),
$$

where $S$ is the set of states, $E$ the set of input events, $\delta$ the state transition relation or function, $s_0$ the initial state, and $O$ the output/action semantics. For a valid current state $s_k$ and event $e_k$, the abstract update is $s_{k+1}=\delta(s_k,e_k)$. Real systems usually require additional guards, timing constraints, and error handling; when a guard is not satisfied, one must not default to an arbitrary state transition.

For example, "standing task completed" in a study log may allow the supervisory state to change from "transitioning" to "standing confirmed". The key point is that this event comes from verified device and mechanical feedback, not from the fact that the software has already sent a stand-up request. Request, acceptance, execution in progress, actual completion, and fault have different semantics.

The role of the finite state machine is to make the possible event orders and state constraints explicit. By itself it cannot prove human balance or mechanical safety. Especially for a human exoskeleton, the actual fault response may need to change with the current support state, and a single software `STOP` or immediate motor power cut cannot be regarded as a universally safe solution.

### 2. Hierarchical states and hybrid systems

Combining the user intention state $i_t$, the device task mode $m_t$, the gait phase $\phi_t$, and the independent quality/authorization state $h_t$ gives

$$
s_t=(i_t,m_t,\phi_t,h_t).
$$

The theoretical number of states of a simple Cartesian product is the product of the sizes of the individual state sets, but a large number of combinations are illegal or unreachable on real devices. Hierarchical modeling can reduce duplicated logic: high-level neural decoding provides requests, the task supervision layer manages semantics and modes, the gait control layer handles cyclic movement, and the independent protection layer manages risk.

A human–robot system has different continuous dynamics in different gait or device modes, and can be abstracted as a hybrid system

$$
\dot x=f_m(x,u,d),\quad x\in\mathcal D_m,
$$

transitioning to $m'$ when a discrete event occurs and the corresponding guard is satisfied, where the continuous state may be updated through the reset map $x^+=R_{m\to m'}(x^-)$. Here $x$ denotes joint, motion, and environmental state, and $d$ denotes disturbance. This expression is only a theoretical framework describing the coupling of discrete and continuous dynamics; it does not provide any real human control law.

In gait contact transitions, continuous motion is not simply determined by classifier output. Mechanical state, contact conditions, load, and the device controller have their own timescales. Neural output can produce high-level requests relatively slowly while gait execution is still handled by the verified low-level device processing; the two layers need not share the same update rate.

### 3. Decoding brain-controlled intention: motor imagery, motor attempt, and phase

EEG-based brain-controlled walking can exploit sensorimotor rhythm ERD/ERS, movement-related cortical potentials (MRCP), and learned features. A distinction should be made between motor imagery (MI), motor attempt (MA), actual movement, and the sensory feedback produced by passive exoskeleton-driven movement. The decoder of López-Larraz et al. (2016) combined ERD and MRCP, with training labels distinguishing rest from motor attempt; its cue-guided paradigm cannot be directly equated with fully free natural walking intention recognition.

The output can be

$$
p_t=P(\text{walking request}\mid z_{\le t}),
$$

where $z_{\le t}$ is the neural evidence obtained up to the current moment. Probabilities need to be calibrated to the task, the true state, and the data; this is not a mechanical gait phase probability, nor does it mean that the true intention has been directly measured.

During continuous gait, mechanical motion, EMG, eye movements, cable and electrode movement may alter the EEG signal, and genuine sensory feedback also changes cortical activity. If a model is trained only on seated or stationary data and then applied in a moving state, both the input distribution and the meaning of the labels may change. Model reliability must be validated separately for different device modes and actual postures, rather than pooling classification performance across all movement periods.

### 4. Two-state supervisory logic and hysteresis

Do et al. (2013) modeled BCI–RoGO as a two-state machine with idling and walking, temporally averaged the neural posterior probability, and used different transition thresholds to reduce noise and user burden. Their logic is high-level supervision, not the direct generation of each step's joint trajectory (Do et al., 2013, J Neuroeng Rehabil).

For an abstract two-state decision that is not connected to a real device, let the smoothed evidence be $\bar p_t$, with an entry threshold $\theta_{\rm on}$ and an exit threshold $\theta_{\rm off}$ satisfying $\theta_{\rm off}<\theta_{\rm on}$. Dual thresholds can keep the current logical state in the intermediate region and reduce repeated switching near the threshold. Specific thresholds, timings, and the handling of input failure must be based on the actual risk of use and on professional validation, not copied directly from the parameters of one research participant.

If "no walking evidence" is merely a lack of support rather than an explicit stop intention, directly interpreting a low $p_t$ as a stop may cause errors. Whether to use two independent intention decoders, a state-dependent stop model, or another confirmed stop request should be decided by task semantics. A valid exit must also be distinguished from a safe stop of the actual device.

### 5. State-conditioned decoding and labels for different states

Ferrero et al. (2024) trained two models: a Static model using only training data from standing still, and a Motion model using only data from exoskeleton-assisted walking. The former judges the intention to start walking, and the latter judges the intention to stop under moving conditions. The control mode switches according to the exoskeleton state. This design directly addresses the changes in signal distribution and task semantics caused by the movement state.

This can be formalized as

$$
p_t=P_\theta(i_t\mid z_{\le t},m_t).
$$

The conditioning variable $m_t$ must come from a reliable device state available at that time, and must not use true labels obtained after the fact. If the system incorrectly believes it has entered the walking state, it may invoke a decoder that does not apply. State confirmation, model switching instants, the initial history window, and the handling of mixed data during transitions should be checked.

The same MI evidence may be interpreted as different high-level requests in different device modes. This is a state-dependent command dictionary, not an unconditional increase in multi-class intention recognition capability. The study of Kim et al. (2026) used eye-movement activation together with state-dependent MI commands, which is hybrid control, and the contributions of neural and non-neural input must be accounted for separately (Kim et al., 2026, J Neuroeng Rehabil).

### 6. Sequential evidence, time delay, and false triggering

Let the $k$-th neural output evidence be $e_k$; a sliding average, exponential smoothing, state posterior, or another validated sequential mechanism can reduce the fluctuation of single predictions. One general mathematical form is

$$
b_k=\rho b_{k-1}+(1-\rho)e_k,\qquad 0\le\rho<1.
$$

It describes evidence statistics only and does not define any execution threshold for a human device. The stronger the evidence smoothing, the harder it is to respond to short-term changes; if the data overlap heavily, several consecutive predictions are not several independent events either.

If the feature window length is $T_w$ and the update step is $h$, and a purely simulated system requires $m$ window outputs that are fully valid after a new intention occurs, the ideal earliest time at which this set of outputs can be obtained is not earlier than

$$
T_w+(m-1)h.
$$

If mixed windows already present before the intention onset are allowed, the time may differ; if additional feedback, confirmation, and device execution are required, the actual latency increases further. Adjacent windows of the same neural input may overlap heavily, so the per-window false alarm rate cannot simply be raised to a power to obtain the continuous false-trigger rate. This expression is used to explain algorithmic delay, not to prescribe control parameters for a real exoskeleton.

Intention detection delay, state transition delay, and actual movement onset/offset delay should be measured separately. A higher recognition rate does not mean that stop requests can be answered in time; start accuracy and stop accuracy, and start latency and stop latency, should all be reported independently.

### 7. Gait cycle and phase definition

A typical gait cycle can be defined as the interval from one initial contact of the same foot to the next initial contact. The stance phase is the period in which the foot is in contact with the ground, and the swing phase is the period in which the foot leaves the ground and moves toward the next contact position; normal overground walking may include double support. Heel contact first is not a necessary condition for all pathological gaits and device-supported gaits, so initial contact is more general than heel strike.

For two consecutive initial contacts of the same foot, $t_k,t_{k+1}$, known offline, the cycle phase can be defined as

$$
\varphi(t)=2\pi\frac{t-t_k}{t_{k+1}-t_k},\qquad t\in[t_k,t_{k+1}).
$$

This phase uses the time of the next contact and is therefore normalized after the fact. If real-time estimation uses a predicted cycle $\hat T_k$, then $\hat\varphi(t)=2\pi(t-t_k)/\hat T_k$ is an estimate and must be corrected as new observations arrive. One cannot compute online phase with future true contact times and still claim causal detection.

Discrete gait phase estimation can be performed by recognizing signals from plantar contact, joint state, IMU, and other sensors, while continuous phase can also use temporal models, oscillators, and learning methods. The review by Vu et al. (2020) covers gait phase detection algorithms for lower-limb prostheses and discusses the value of the relevant sensing methods for powered assistive devices. It is general evidence from an adjacent field, not a specific demonstration of EEG exoskeleton phase recognition accuracy (Vu et al., 2020, Sensors).

### 8. Sensor fusion and phase uncertainty

Let the observation of gait phase be $y_t=(y_t^{\rm contact},y_t^{\rm IMU},y_t^{\rm joint},\dots)$. For discrete states, the estimate can be obtained with a transition and observation model

$$
b_t(\phi)\propto p(y_t\mid\phi)\sum_{\phi'}P(\phi\mid\phi')b_{t-1}(\phi').
$$

For continuous phase, a corresponding state-space estimate can be used. This expression is a general probabilistic model and does not imply that the sensors are independent. Contact, angle, velocity, and inertial data may share common noise and time offsets, and observation quality should be evaluated on a unified time base.

A distinction must be made between phase classification accuracy and error at critical transition instants. Even if long stance segments are recognized accurately, the timing error near transitions may be unacceptable. Actual sensor noise, packet loss, wearing state, and the different movement patterns of patients all change the distribution. When a detector is undefined or observations are inconsistent, the unknown state should be retained, and a real mechanical action must not be forced solely on the basis of the most likely phase.

### 9. High-level requests, actual mode, and state consistency

To improve traceability, the following event types can be defined for research data:

| Event type | Semantics that must be recorded |
| --- | --- |
| intention evidence | Neural classification, evidence time, model version |
| requested action | High-level functional request issued by the user/system |
| accepted/rejected | Actual acceptance or rejection by the device supervision layer, and the reason |
| execution status | Execution stage and state of the real device |
| observed gait event | Gait event observed by independent sensors |
| completion | Completion confirmed by device and task evidence |
| abort/fault | Cancellation, failure, fault, and independent handling record |

This table is a logging design, not an actual device control protocol. By associating a unique identifier, source clock, acknowledgment, and actual events with each request, analysis can separate cases such as "decoding correct but device did not execute", "decoding wrong but blocked by gating", and "execution successful but target wrong". After a network recovers, previously unfinished tasks should likewise not be treated directly as currently authorized actions.

### 10. Shared time-window gating and asynchronous control

Cued experiments often predefine rest periods and permitted walking periods, and the device accepts certain requests only during legal periods. This can reduce actual false starts during the experiment, but the reason may be the external task state provided by the experimenter rather than a more accurate neural classifier. Raw neural candidates and gated outputs should be recorded separately.

Let $F$ denote that the classifier produces an undesired candidate start and $G$ that the candidate passes the specified task gate; then the probability that this candidate leads to an actual request is

$$
P(F\cap G)=P(F)P(G\mid F).
$$

This decomposition only states the relation between events and cannot assume that gating and misclassification are independent. Whether the actual device moves also depends on other permissions and execution states. López-Larraz et al. (2016) reported that without their shared-control time-window restriction, a substantial number of trials in both healthy participants and patients might have produced numerous undesired activations. This is important evidence for distinguishing raw false positives from effective system control.

Fully asynchronous control has no periods of true intention known in advance, and should evaluate conditions such as rest, goal change, unknown, and voluntary stop. Using known cue periods as an aid is a valid experimental design, but its performance cannot be labeled directly as cue-free free control.

### 11. Motion artifact, feedback, and label leakage

A moving exoskeleton causes EEG electrode displacement, cable disturbance, neck EMG, and posture changes, and brings genuine tactile/proprioceptive feedback. One conceptual model is

$$
z_{\rm obs}=z_{\rm neural}+z_{\rm artifact}+z_{\rm feedback}+\epsilon.
$$

Neural activity related to genuine feedback is not the same as electrical or mechanical artifact; the additive form also does not apply to all saturation or nonlinear failures. If the training label is whether the exoskeleton actually moved, the classifier may learn to recognize machine motion rather than the user's intention to start or stop.

Motor imagery in the stationary state, passive walking, neural activity before an attempted start, stop requests during walking, and auxiliary sensors should be examined separately. Using future device states after the intention occurs as real-time neural classification input causes leakage; the current device mode can serve as a legitimate conditioning variable, but the moment at which it becomes available must be specified.

The longitudinal dataset of Sarkar et al. (2026) contains EEG, EOG, IMU, and exoskeleton state, providing a public data resource for comparing the contributions of neural, eye-movement, movement, and device feedback. It consists of healthy participants and cannot be used to directly demonstrate clinical safety or recovery effects in patients with SCI (Sarkar et al., 2026, Sci Data).

### 12. Safety and regulatory boundaries

A powered human exoskeleton is a device with a real risk of physical injury. The 2025 version of 21 CFR §890.3480 in the United States classifies powered lower-limb exoskeletons used for medical purposes as prescription medical devices, Class II (special controls), listing requirements for mechanical, electrical, electromagnetic compatibility, software validation, and hazard analysis, among others. This clause applies to the defined US device category and cannot be regarded as a complete compliance checklist for other jurisdictions or for all research systems (US CFR, 2025, §890.3480).

System safety and neural classification accuracy are independent issues. Patient suitability, falls, support, joints, skin, fatigue, mechanical contact, power supply, communication, sensing, and fault risk need to be assessed by a qualified team. Situations such as sit-to-stand transitions, stopping during movement, loss of balance, and power loss should be handled by the protection mechanisms of the specific device and its clinical approval. This node does not provide actual transition guards, patient physiological thresholds, start/stop parameters, or motor control logic, and a human device must not be deployed directly on the basis of an abstract state machine.

## Implementation workflow and key parameters

### 1. Research and validation workflow

1. Define the intended use, target population, task, and device support mode; clarify the functional assistance and rehabilitation endpoints.
2. Have qualified personnel complete device suitability, patient assessment, and independent risk management; the study must hold the appropriate authorization.
3. Establish independent data semantics for intention, device mode, gait phase, and safety state, and explicitly define unknown and cancellation.
4. Design the neural training task, retaining instructions, actual actions, device states, and time provenance, and avoid passing off actual execution as independent intention.
5. Evaluate state-dependent decoders, evidence statistics, and latency in offline data; check state logic and anomalous events in non-human simulation.
6. Have a professional device team perform compliant bench testing and independent safety testing; confirm actual receipts, state consistency, and fault responses.
7. In approved human experiments, record neural candidates, accepted requests, actual gait, errors, and task outcomes separately according to validated procedures.
8. Report performance by task period, actual population, device support, and scope of independent validation; rehabilitation effects additionally require clinical controls and follow-up.

### 2. Key parameters and responsibility for confirmation

| Object | Main question | Required basis |
| --- | --- | --- |
| intention label | MI, MA, stop request, unknown | Experimental task, actual observation, and provenance |
| $T_w,h$ | Neural feature window and update interval | Actual causal latency, signal quality |
| state-specific model | Distribution changes such as static/moving | Tests within independent states and across transitions |
| evidence aggregation | Sequential evidence and reliability | False positives, misses, start/stop latency |
| mode vocabulary | Device task semantics | Control specification and feedback of the specific device |
| gait observation | Phase and contact state estimation | Sensor timing, calibration, and error |
| request validity | Request validity, expiry, duplication, and cancellation | Device protocol and actual acceptance |
| authorization / protection | Clinical and device execution permission | Risk analysis by the professional team |
| support condition | Balance, weight bearing, and the role of assistants | Actual experimental setup and patient condition |

This table does not provide configuration values for actual human use. The parameters of the original papers apply to their research environments and cannot be used directly as start and stop settings for a different exoskeleton, patient, or task.

### 3. Illustration of a purely offline log audit

The following code only checks whether the request, acknowledgment, and completion records in a hypothetical research log share the same identifier and are ordered correctly in time; it does not control a robot, nor does it judge whether the real human state is safe.

```python
def audit_request(row):
    fields = ("request_id", "request_time",
              "ack_time", "observed_completion_time")
    if any(row.get(key) is None for key in fields):
        return "incomplete evidence"
    if not row["request_time"] <= row["ack_time"] <= row["observed_completion_time"]:
        return "check clock or event ordering"
    return "consistent logged ordering"

demo = dict(request_id="sim-001", request_time=1.0,
            ack_time=1.2, observed_completion_time=2.0)
print(audit_request(demo))
```

The times here are synthetic data. Real device receipts, actual states, and time mapping need independent validation; even a consistent log order does not prove that an action was correct or safe. Events in which a request was rejected, cancelled, or not completed should retain a separate state and should not be deleted from the dataset.

## Performance evaluation and quality control

### 1. Event-level rather than window-level classification only

Let there be $N_{\rm req}$ expected action requests in a manual or independent task reference, with $N_{\rm hit}$ correctly matched requests, $N_{\rm miss}$ misses, and $N_{\rm FA}$ additional undesired requests. When each expected request is defined to match at most once,

$$
{\rm Recall}_{\rm event}=\frac{N_{\rm hit}}{N_{\rm req}},\qquad
{\rm Precision}_{\rm event}=\frac{N_{\rm hit}}{N_{\rm hit}+N_{\rm FA}}.
$$

The matching rule, tolerated time range, whether repetition is allowed, and the handling of unconfirmed intentions must be stated. For long non-control periods, the number of false-start candidates and the number of actual false movements per hour can be reported; if non-control ground truth is unavailable, state clearly which type of surrogate period is used. Window-level accuracy is affected by the length of rest periods and the phase distribution and cannot directly replace event-level false alarms.

Compute separately for raw decoding candidates, gated high-level requests, actual device state transitions, and completed actions. A classification error may be blocked by gating, or a correct command may fail to be realized because of a device fault; attributing all errors simply to the BCI conflates the problems.

### 2. Transition and gait phase timing error

Let the gait event time in the independent sensor reference be $t_i^*$ and the estimated time be $\hat t_i$, with error $e_i=\hat t_i-t_i^*$. Report signed bias, median absolute error/P95, misses, and duplicates; for cyclic phase, the circular distance can be used

$$
d(\hat\varphi,\varphi)=|\operatorname{atan2}(\sin(\hat\varphi-\varphi),\cos(\hat\varphi-\varphi))|.
$$

Phase error is expressed in rad and cannot be mixed directly with time error. If the reference phase is obtained by post hoc cycle normalization, its definition and the fact that it cannot be obtained in real time should be stated. Raw signal times, decoding decisions, accepted requests, actual gait onset, and movement offset should be recorded separately so that the latency of different stages can be computed.

### 3. Functional and safety-related metrics

Evaluate the correctness of actual actions, success rate, completion of walking tasks, movement latency, gait and assistance conditions, user workload, usability, as well as unintended stops, anomalous requests, and professional intervention. All attempts and incomplete tasks need to be recorded, not only the samples in which the device already started successfully. Adverse events such as falls, near misses, and pain are recorded and handled according to the approved protocol; the absence of observed events does not prove that risk is zero.

Conditions such as treadmill, body-weight support, crutches, machine self-support, therapists, and environment should be stated explicitly. If two studies differ in support mode, walking time, success rate, and user independence cannot be compared directly and unconditionally. Safety-related acceptance must be independent of the decoding model and of human task success rates.

### 4. Evaluation of rehabilitation effects

In rehabilitation research, clinical measures such as WISCI II, LEMS, SCIM III, the 10-meter walk, and the 6-minute walk can be used, but each scale has a different assessment meaning and applicability and must be administered by appropriate professionals according to the study protocol. Primary endpoints, secondary endpoints, within-group change, between-group difference, and follow-up should be reported separately. A significant improvement after intervention in one group but not in the other does not directly imply that the degree of improvement differs significantly between the two groups.

The pilot randomized trial of Hu et al. (2026) showed significant within-group improvement in the 10MWT and 6MWT in the BCI–exoskeleton group, but the between-group differences did not reach significance; this needs to be distinguished from the authors' positive interpretation of the overall intervention. Clinical improvement is not the state machine false alarm rate, nor does it prove that the neural decoding parameters are optimal (Hu et al., 2026, Ann Neurol).

### 5. Cross-session, distribution shift, and reproducibility

Evaluate by independent participant or session, and avoid overlapping EEG windows from the same walk crossing training and test. Report failures separately for static and moving phases, different tasks, device support, and populations. If the model is updated across sessions, the training source and temporal order should be stored, strictly distinguishing adaptation that uses target-session labels from genuinely calibration-free operation.

Synchronized EOG/IMU/exoskeleton state can be used for ablation to test whether classification depends mainly on non-neural movement information. Continuous closed loops should be replayed in the order of actual data arrival and state switching; a high score obtained using future gait completion information does not represent real-time performance. Public datasets can validate algorithmic statistics and temporal logic but do not replace human device acceptance.

## Relation to brain–computer interfaces

The state machine connects low-bandwidth neural decoding with complex gait control. EEG can provide high-level action requests and the exoskeleton can handle gait execution; richer signals such as ECoG may also support more continuous high-level or multidimensional control. Shared autonomy strategies reduce inapplicable commands through task semantics and device sensing, but at the same time they change the information conditions of the system and the user's control authority.

Unlike a robotic arm, a lower-limb device often involves weight bearing and balance, and state transitions and fault handling must incorporate continuous human–robot dynamics. Unlike FES, a powered exoskeleton acts on the body mainly through an external mechanical device, and the effects of electrical stimulation commands or spinal stimulation cannot be applied directly to the evaluation of a mechanical gait state machine. For rehabilitation goals, it should be further demonstrated that feedback linked to motor intention yields an independent functional benefit, rather than merely reporting successful walking while the device is switched on.

## Representative studies and reproduction information

### 1. The 2013 brain-controlled treadmill gait orthosis

Do et al. studied BCI–RoGO in two participants (one healthy, one paraplegic due to SCI), with the device suspended above a treadmill. Each person completed five cued online sessions of 5 min each. The paper's abstract reports a mean offline decoding accuracy of 86.30%, a mean cross-correlation of $0.812\pm0.048$ between the command cue and the device walking state, and a mean of 0.8 false positives per session with no misses reported. The two-state supervisory machine used sliding EEG features and dual thresholds on the averaged posterior, with thresholds differing across individuals. The study was not overground free walking or a long-term safety validation. This round of verification used Springer's public methods and the PubMed/PMC abstract, and does not treat individual transition thresholds as general device parameters (Do et al., 2013, J Neuroeng Rehabil).

### 2. The 2016 overground exoskeleton and the role of gating

López-Larraz et al. validated a closed-loop system in three healthy participants and four patients with incomplete SCI. The abstract reports a proportion of correctly decoded trials of $84.44\pm14.56\%$ in the healthy group; three of the four patients completed at least one successful BMI session, with a reported mean performance of $77.61\pm14.72\%$. Their shared control let the exoskeleton execute only during specific permitted periods, and the authors estimated that without this restriction about $55.22\pm16.69\%$ and $40.45\pm16.98\%$ of trials in healthy participants and patients, respectively, would have encountered undesired activation. The latter two figures are the paper's hypothetical ungated results, not measured unprotected human accident rates.

This is important counter-evidence: cue constraints can improve the reliability of control across the whole experiment, but they cannot be used to claim that free asynchronous decoding is already reliable. The results are a small-sample proof of concept, and no whole-population efficacy is inferred from the abstract. This round of verification used Frontiers' public methods and abstract (López-Larraz et al., 2016, Front Neurosci).

### 3. The 2019 semi-invasive multi-limb exoskeleton

Benabid et al. reported, in a 24-month study, one tetraplegic participant using bilateral wireless epidural ECoG to control a virtual avatar and a laboratory exoskeleton; a second enrolled person was excluded because of implantation technical problems. The study included simulated walking and demonstrated control of upper-limb multi-joint tasks with up to eight degrees of freedom. The abstract reports a success rate of $64.0\%\pm5.1\%$ for the virtual avatar task and $70.9\%\pm11.6\%$ for the laboratory exoskeleton task, with the model remaining usable for up to about seven weeks without recalibration. These success rates correspond to the reaching-to-touch and wrist tasks described in the text and **cannot be interpreted as independent overground walking success rates**. This round relies on the official Lancet Neurology abstract and does not add unverified specific gait control parameters (Benabid et al., 2019, Lancet Neurol).

### 4. The 2024 static/motion dual model

Ferrero et al. studied five healthy participants without BCI experience over five experimental sessions, training neural models separately on the static and moving states and validating asynchronous start and stop tasks in a self-supporting REX. The public text, Fig. 3–4, and Methods show that the two models correspond to different device movement conditions. This supports the design direction of state-conditioned decoding rather than a single static classifier covering all phases.

The paper also shows that open-loop training performance and closed-loop performance are not directly consistent. User feedback, mood, and actual movement conditions may affect performance. A high accuracy in static training therefore cannot replace validation in the moving phase. Here the Methods and Conclusion index excerpts of the public PMC text are used, without adopting per-person stop rates or safety conclusions that were not independently verified (Ferrero et al., 2024, J Neuroeng Rehabil).

### 5. The 2026 comparison of BCI and smartwatch control

Kim et al. (officially published 2026-03-03) compared SCI users performing the same tasks—standing up, walking, stopping, and sitting down—with an MI–BCI and with smartwatch control of the exoskeleton. The public Methods show that the system was not purely EEG-based fully autonomous control but used an eye-movement-related activation mechanism, state-conditioned tasks, and a sequential evidence buffer. The authors report that during crutch-assisted walking, participants subjectively found their BCI more practical, easier to use, and more satisfying. This study is a pilot comparison; it does not prove that BCI is generally faster or safer than a smartwatch, nor can eye-movement confirmation be regarded as a purely brain signal. This round of verification used the official journal record, the Methods index, and the abstract, and does not add unverified participant numbers, per-task latency, or actual device thresholds (Kim et al., 2026, J Neuroeng Rehabil).

### 6. The 2026 pilot randomized rehabilitation trial

Hu et al. (published online 2026-01-02, May 2026 issue) conducted a single-center, prospective, randomized, single-blind pilot study with 21 patients with SCI, 10 in BCI+exoskeleton and 11 in exoskeleton alone; both groups received conventional rehabilitation plus four weeks of additional training. The primary endpoint was WISCI II.

The official abstract reports within-group improvement in LEMS in the BCI+exoskeleton group with $p=0.003$; within-group improvement in the 10MWT and 6MWT with $p<0.001$ and $p=0.031$, respectively, but the between-group differences for the latter two were not significant. The between-group difference in HADS reduction was $p=0.003$. EEG showed related changes while MRI showed no structural change. The abstract does not provide the complete between-group effect size and confidence interval for the primary endpoint WISCI II, and this node does not claim on that basis that the primary endpoint was significantly superior to the control. The study is evidence for a rehabilitation intervention, not an isolated ablation of the state machine or a validation of free-walking safety (Hu et al., 2026, Ann Neurol).

### 7. The 2026 public longitudinal reproduction resource

The data paper of Sarkar et al. (2026-06-01) reports multimodal recordings of EEG-controlled exoskeleton use in seven healthy participants over nine sessions spanning 15–81 days; it includes EEG, EOG, IMU, and device state, open-loop training, and closed-loop stop–walk–stop tasks. Both the data paper DOI and the NEMAR dataset entry are traceable; the NEMAR identifier is `on007788`, the dataset DOI is 10.82901/nemar.on007788, and the associated OpenNeuro dataset is `ds007788`.

This resource can support independent research on cross-session neural decoding, state-conditioned models, motion artifacts, and temporal alignment. Data from healthy participants cannot directly demonstrate safety or rehabilitation in the SCI population. This article did not download the full data or run BIDS validation or model reproduction (Sarkar et al., 2026, Sci Data; Sarkar et al., 2026, NEMAR).

## Applicability limits and failure conditions

- Motor imagery, actual movement, neural feedback, and device state are not the same object; conflating labels can inflate decoding results.
- Cue-window gating and asynchronous free intention recognition have different information conditions; gating blocking an error does not mean the raw decoding had no false positives.
- The signal distributions of the static and walking states differ, and start and stop models may have different failure rates and latencies.
- Correct discrete logic of the state machine does not prove that continuous movement, balance, contact, and low-level control are safe.
- Future phase, completion time, device actions, and human confirmation cannot be passed off as input available online at the time.
- Virtual, suspended, overground, self-supporting, and crutch-assisted systems cannot be extrapolated horizontally without qualification, and results in healthy people cannot directly demonstrate patient benefit.
- Within-group clinical significance and between-group significance, and device-operating function and long-term rehabilitation effects, must be distinguished.
- This round did not perform real-device testing, human experiments, public dataset reproduction, or safety certification; no actual human exoskeleton drive configuration or execution procedure is provided.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Do et al., 2013, J Neuroeng Rehabil | Do AH, Wang PT, King CE, Chun SN, Nenadic Z. Brain-computer interface controlled robotic gait orthosis. | 10:111 | https://doi.org/10.1186/1743-0003-10-111 | Human proof of concept | Public Methods and abstract; two-state machine, two participants, treadmill condition |
| López-Larraz et al., 2016, Front Neurosci | López-Larraz E et al. Control of an ambulatory exoskeleton with a brain–machine interface for spinal cord injury gait rehabilitation. | 10:359 | https://doi.org/10.3389/fnins.2016.00359 | Human proof of concept | Public abstract and methods; three healthy and four SCI participants, time-window gating |
| Ferrero et al., 2024, J Neuroeng Rehabil | Ferrero L et al. Brain–machine interface based on deep learning to control asynchronously a lower-limb robotic exoskeleton: a case-of-study. | 21:48 | https://doi.org/10.1186/s12984-024-01342-9 | Human asynchronous control study | Public Methods, Fig. 3–4, Conclusion; five healthy participants, dual models |
| Vu et al., 2020, Sensors | Vu HTT et al. A review of gait phase detection algorithms for lower limb prostheses. | 20:3972 | https://doi.org/10.3390/s20143972 | Review of adjacent methods | Formal abstract; gait phase detection, not specific BCI validation |
| Benabid et al., 2019, Lancet Neurol | Benabid AL et al. An exoskeleton controlled by an epidural wireless brain–machine interface in a tetraplegic patient: a proof-of-concept demonstration. | 18:1112–1122 | https://doi.org/10.1016/S1474-4422(19)30321-7 | Long-term human proof of concept | Formal abstract; simulated walking and upper-limb tasks, not independent walking rate |
| Lorach et al., 2023, Nature | Lorach H et al. Walking naturally after spinal cord injury using a brain–spine interface. | 618:126–133 | https://doi.org/10.1038/s41586-023-06094-5 | Human brain–spine interface study | Formal abstract; different effector, not used as direct evidence for mechanical exoskeletons |
| Kim et al., 2026, J Neuroeng Rehabil | Kim KT, Jeong JH, Sung DJ et al. Motor imagery BCI enables more practical and user-friendly exoskeleton control than smartwatch for users with spinal cord injury: a preliminary study. | 23:121; published 2026-03-03 | https://doi.org/10.1186/s12984-026-01924-9 | Human pilot comparison | Formal abstract and Methods; hybrid confirmation, task state, subjective usability |
| Hu et al., 2026, Ann Neurol | Hu X et al. Brain-computer interface-controlled exoskeleton training for lower-limb rehabilitation in spinal cord injury: a pilot randomized clinical trial. | 99:1124–1138; online 2026-01-02 | https://doi.org/10.1002/ana.78144 | Pilot randomized clinical trial | Formal abstract; 21 participants, boundaries of within-group/between-group effects |
| Sarkar et al., 2026, Sci Data | Sarkar S, Nathan K, Kilicarslan A, Eguren D, Grossman R, Contreras-Vidal JL. EEG-controlled exoskeleton for walking and standing: a longitudinal multimodal dataset of healthy individuals. | 13:1253; 2026-06-01 | https://doi.org/10.1038/s41597-026-07476-w | Public data paper | Formal abstract and method excerpts; seven healthy participants, nine sessions |
| Sarkar et al., 2026, NEMAR | Sarkar S, Nathan K, Contreras-Vidal JL. EEG-controlled exoskeleton for walking and standing – a longitudinal study of healthy individuals. | NEMAR on007788; v1.0.0 | https://doi.org/10.82901/nemar.on007788 | Public dataset | Official repository record; linked to OpenNeuro ds007788, not downloaded |
| US CFR, 2025, §890.3480 | Office of the Federal Register. Powered lower extremity exoskeleton. | 21 CFR §890.3480; annual edition of 2025-04-01 | https://www.govinfo.gov/app/details/CFR-2025-title21-vol8/CFR-2025-title21-vol8-sec890-3480 | Official annual edition of a US regulation | Device category and special controls; not a complete compliance basis for all jurisdictions |
