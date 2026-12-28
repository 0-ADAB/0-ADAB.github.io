---
publish: true
aliases:
  - Functional electrical stimulation command mapping
  - FES command mapping
  - BCI-FES
  - Brain-controlled FES
  - Functional electrical stimulation control mapping
title: Functional Electrical Stimulation (FES) Command Mapping
description: Explains semantic conversion from BCI decoding outputs to functional electrical stimulation action requests, discrete and continuous control, muscle recruitment and dynamics, feedback control, stimulation artifacts, independent safety authorization, and human-study evidence.
created: 2026-12-19T06:26:15.150Z
---

# Functional Electrical Stimulation (FES) Command Mapping

> **One-sentence summary:** Functional electrical stimulation (FES) command mapping converts intentions or motor goals decoded by a BCI into functional action requests implemented by an authorized stimulation system, and uses individualized muscle responses, movement feedback, and independent safety constraints to achieve controllable functional movement; neural classifier outputs cannot be used directly as human stimulation parameters without validation (Peckham & Knutson, 2005, Annu Rev Biomed Eng; Ajiboye et al., 2017, Lancet).

## Quick Understanding

When a paralyzed user attempts to open the hand, a BCI may recognize the intent to open it. But recognizing "open hand" completes only information decoding. The system must still know whether the request is compatible with the current task and body state, whether execution is authorized, whether a functional action profile confirmed by clinical professionals exists, and whether the device can reliably execute and provide feedback.

The goal of FES is to coordinate electrically evoked muscle contractions to produce functionally meaningful movement, not merely to make muscles contract. FES can serve as an assistive neuroprosthesis that helps complete actions while the system is running; it can also be part of a rehabilitation intervention that uses the association between motor attempts and sensory feedback to promote training. Action capability during operation and long-term motor recovery after the device is switched off are different research endpoints.

This node discusses control and interface principles and provides no human electrode placement, output dosage, stimulation waveform settings, or code that can directly drive a human stimulator. Actual applications belong to professional medical devices and clinical research and require specific device labeling, individual assessment, ethics approval, and supervision by qualified professionals.

## Method Objectives and Applicable Conditions

### 1. Definition and Interface Boundaries

FES refers to evoking muscle contraction by electrically stimulating intact peripheral motor nerves and coordinating these contractions into functional movement. NMES (neuromuscular electrical stimulation) is a broader muscle activation technique and is not necessarily aimed at a complete functional task; FES is not transcranial electrical stimulation and should not be simply equated with neural stimulation for sensory feedback (Peckham & Knutson, 2005, Annu Rev Biomed Eng).

| Level | Input and Output | Responsibility |
| --- | --- | --- |
| Neural decoding | Neural features → intention scores/classes/motor goals | Estimates user requests; does not grant stimulation authority |
| Command mapping | Intention request + current task state → functional action request | Defines action semantics, modes, and state validity |
| Motor control | Functional goal + movement feedback → abstract execution demand | Individualized model and feedback correction |
| Dedicated stimulation system | Authorized action profile → actual stimulation | Device limits, clinical configuration, independent protection |
| Human body and feedback | Actual activation, movement, and sensation | Provides observable functional effects and anomaly information |

Actual stimulator output and software requests are different objects; an execution receipt also does not mean the action was completed correctly. Actual output status and independent movement observations should be retained.

### 2. Applicable Tasks and Distinction of Evidence

| Application | Decoded Object | Functional Goal | Evaluation Focus |
| --- | --- | --- | --- |
| Discrete hand actions | Classes such as hand opening and grasping | Invoking approved action modes | Action recognition and success, false triggers |
| Continuous upper-limb neuroprosthesis | Goals, joint or end-effector motion | Coordinating multi-degree-of-freedom movement | Trajectory, task success, assistance dependence |
| Gait assistance | Intention or movement phase | Assistance compatible with gait phase | Timing, gait, stability |
| Rehabilitation training | States such as motor attempt/rest | Functional feedback associated with attempts | Clinical scales, follow-up, control conditions |

Prerequisites for FES to produce movement depend on the site of neurological injury, excitable peripheral neuromuscular structures, joint status, and other clinical factors. Whether it suits a given person cannot be judged from BCI signals or the disease name alone. Transcutaneous surface, percutaneous, and implanted systems also differ in risk, selectivity, and device constraints; research results cannot be extrapolated directly across systems.

## Basic Principles

### 1. Layered Mapping from Intention to Functional Action

Let neural data be $z_{\le t}$, decoder output $r_t=f_\theta(z_{\le t})$, task state $s_t$, and movement observation $x_t$; the functional request is

$$
a_t=\pi_{\rm map}(r_t,s_t,x_t).
$$

$a_t$ can be an action label, desired joint target, movement phase, or normalized functional demand, and need not and should not equal physical quantities such as actual stimulation current. Denote the set of actions authorized clinically and by the device as $\mathcal A_{\rm auth}(s_t,x_t)$; mapping outputs can be accepted by the independent execution layer only within the applicable conditions:

$$
a_t\in\mathcal A_{\rm auth}(s_t,x_t).
$$

If authorization, state, or quality evidence is insufficient, the output is a rejection, wait, or safety-handling request preset by professionals. This set is only a control-architecture abstraction, not a mathematical prescription from which real stimulation settings can be generated automatically.

An actual system simultaneously involves decoding time, mapping request time, device acceptance time, actual execution time, and movement onset time. Failure at any layer may prevent action completion. Failure to recognize, rejection, command failure, and insufficient mechanical/physiological response must be distinguished.

### 2. Discrete Commands, State Machines, and Sequential Evidence

For a class-probability vector $p_t$, the maximum class $\hat k_t=\arg\max_k p_t(k)$ is a candidate action, not execution permission. An abstract state machine can be defined with states such as unauthorized, awaiting intention, action request pending confirmation, executing, completed, or fault. State transitions depend on validated task rules, intention evidence, user cancellation, actual execution feedback, and independent safety status. Conflicting action requests require arbitration; repeated requests should have clear identity and idempotent semantics.

For noisy intention evidence, temporal evidence accumulation, entry/exit hysteresis, or persistence tests can reduce single-point fluctuations. The general form

$$
b_t=\rho b_{t-1}+(1-\rho)e_t
$$

describes exponential smoothing of evidence $e_t$, $0\le\rho<1$. This discusses only processing dimensionless evidence and does not specify human stimulation onset thresholds. Increasing smoothing generally improves stability but prolongs detection time; it may be unfavorable for brief intentions and cancellation actions. Classifier confidence can be interpreted as probability only after calibration on relevant data and cannot serve as proof of a safe state.

The rehabilitation study by Biasiucci et al. used decoded evidence of motor attempt and rest and triggered FES through feedback association; its clinical configuration was managed by therapists, and the results cannot directly prescribe universal thresholds for other devices (Biasiucci et al., 2018, Nat Commun).

### 3. Functional Action Libraries versus Continuous Goals

A discrete action library maps a finite set of classes to predefined functional actions. Its advantages are clear semantics and ease of auditing and validation; its limitations are a limited number of actions and difficulty expressing flexible trajectories or varying loads. Bouton et al. demonstrated neural control of multiple hand and wrist movements in one tetraplegic participant, providing direct human evidence for action-mode mapping (Bouton et al., 2016, Nature).

A continuous neuroprosthesis can instead interpret decoder outputs as movement velocity, position, or task-space goals, with lower-level controllers coordinating human movement. Particular distinctions are needed between:

- Target pose and actual pose;
- Joint movement and activation of individual muscles;
- User requests and movement produced by assistive support or a robot;
- The meaning of positive and negative values of movement direction or velocity versus physical stimulation parameters.

A negative movement-velocity direction does not imply that some negative stimulation intensity should be generated. Dimensional mismatch must be resolved through legal action representations and control allocation; decoded values must not be copied dimension by dimension directly to hardware outputs.

### 4. Muscle Recruitment and Nonlinear Responses

In abstract dynamics, let the effective activation of the $i$th muscle be $a_i\in[0,1]$, jointly determined by device output and body state:

$$
a_i(t)=\mathcal R_i(u_{0:t},q_{0:t},\dot q_{0:t},f_{0:t},\zeta_{0:t}).
$$

Here $u$ is an abstract input delivered by a dedicated device, $q,\dot q$ are joint states, $f$ is fatigue state, and $\zeta$ represents factors such as contact and neuromuscular state. Recruitment mappings typically have thresholds, nonlinearity, saturation, and time variation. Responses differ across muscles, individuals, and recording days; surface electrode selectivity and access to deep structures are also limited.

A conceptual first-order model describes activation dynamics:

$$
\tau_a\dot a(t)+a(t)=\phi(u(t-d)),
$$

where $\tau_a$ is the time scale of activation change, $d$ is the physiological part of the total delay, and $\phi$ is an unknown nonlinear function. This expression explains the dynamics between command and movement and does not determine human stimulation dosage. Actual responses may also show asymmetric activation/deactivation times, hysteresis, multi-muscle coupling, and fatigue.

In electrically evoked contractions, recruitment order and spatial selectivity differ from natural voluntary movement; it cannot be assumed unconditionally that recruitment follows a particular motor-unit size order. Rapid muscle fatigue is an important limitation of FES control (Peckham & Knutson, 2005, Annu Rev Biomed Eng; Downey et al., 2017, IEEE TNSRE).

### 5. Human Movement Dynamics and Multi-Degree-of-Freedom Control

Representing human motion with joint coordinates $q$, a general mechanical equation can be written as

$$
M(q)\ddot q+C(q,\dot q)\dot q+g(q)
=\tau_{\rm voluntary}+\tau_{\rm FES}+\tau_{\rm support}+\tau_{\rm ext}.
$$

$M$ is the inertia matrix, $C$ represents velocity-dependent terms, and $g$ is the gravity term; the right-hand side includes voluntary torque, stimulation-evoked torque, mechanical support, and external action. This equation describes only the controlled object and is not a patient-parameter model.

Stimulation-evoked joint torque depends on the forces and moment arms of multiple muscles and can be written as $\tau_{\rm FES}=R(q)F_m$. A single action may require coordination of multiple muscles; the combinations of different muscles that produce the same joint torque are usually non-unique, and there are co-contraction, antagonism, joint-range, and load limits. Not all joint degrees of freedom can necessarily be controlled independently by the selected stimulation channels.

The upper-limb neuroprosthesis of Ajiboye et al. also used a gravity-support device and neural control of some of its movement. Thus the end-effector functional outcomes in the study were not achieved by FES alone, and evaluation must retain the roles of mechanical support and actuators (Ajiboye et al., 2017, Lancet).

### 6. Control Allocation and Motor Synergies

For a desired functional goal $r$ and an abstract reachable action set $\mathcal U$, control allocation can be described through optimization:

$$
v^*=\arg\min_{v\in\mathcal U}
\left[\ell_{\rm task}(\hat y(v),r)+\lambda\ell_{\rm effort}(v)
+\gamma\ell_{\rm change}(v,v_{\rm prev})\right].
$$

$v$ is a dimensionless high-level action demand, $\hat y$ is the predicted movement effect; $\ell_{\rm task}$ measures goal error, and the other terms can represent unnecessary action changes and control cost. This is a schematic general control model; it does not give physical stimulation output calculations, human parameters, or a deployable solver.

In real FES, the admissible set must be defined by validated device and clinical configurations and may change with the current body state. When a goal cannot be reached, unreachability should be reported and a validated alternative used, rather than increasing output without limit. Feasibility of optimization, numerical convergence, and real human safety are three distinct conditions.

Motor synergies can reduce control dimensionality; a high-level synergy representation can be written as $v=B\alpha$, where $B$ is a task-related basis and $\alpha$ low-dimensional coefficients. However, statistical synergies in data do not necessarily satisfy physiological executability; they must be reconfirmed when the participant, device, electrodes, or task change. This expression is only a mathematical representation and should not be used to generate actual electrode combinations.

### 7. Open-Loop, Feedback Control, and Layered Closed Loops

Open-loop action modes rely on task and individual conditions determined in advance and do not adjust actions using real-time movement error. Feedback control corrects high-level demands based on actual angles, velocities, posture, force, or movement phase. In BCI there may simultaneously be a neural decoding loop, a motor control loop, and a user sensory feedback loop; the variables and delays of each loop should be explicit.

Control theory can express the mapping from high-level movement error to abstract demand as

$$
e_t=r_t-y_t,\qquad v_t=\mathcal C(e_{\le t},x_{\le t}).
$$

Proportional–integral, model-predictive, adaptive, and nonlinear control are different design directions, but their gains and actual human stimulation settings cannot be determined directly from this node. Safety protection of clinical devices should be independent of high-level controllers to prevent error integration, fatigue, or model mismatch from producing abnormal demands.

The systematic review by Chaikho et al. included 135 studies and conference papers on lower-limb transcutaneous FES, emphasizing the nonlinearity, time variation, and fatigue dependence of muscle responses and noting that validation of novel nonlinear control in people with neuromuscular disorders still needs strengthening (Chaikho et al., 2022, Sensors).

### 8. Fatigue, Time-Varying Effectiveness, and Electromechanical Delay

A hidden state $f_t$ can represent muscle effectiveness that changes with use, and

$$
f_{t+1}=F_f(f_t,a_t,x_t,\xi_t),\qquad
y_{t+1}=F_y(y_t,a_{t-d},f_t,\xi_t)
$$

describes the coupling between fatigue and movement response. No specific fatigue rate or recovery constant is assumed here. The same request may produce different movements at different times; reduced movement amplitude may also arise from external load, posture change, sensor faults, or contact changes and cannot be automatically attributed to fatigue.

Downey et al. (2017) studied stimulation-induced fatigue under isometric quadriceps conditions in healthy people and reported significantly increased electromechanical delay and reduced control effectiveness of the recruitment curve. The original study was not a closed-loop functional movement trial in patients with neurological injury, so the delays or recruitment parameters obtained cannot be used directly in clinical practice (Downey et al., 2017, IEEE TNSRE).

The control system should simultaneously observe functional error, execution status, and anomaly information. When action effectiveness declines, the cause should be assessed and the authorized mode paused or adjusted according to rules preset by professionals, rather than compensated autonomously without limit. Fixed-delay controllers may become mismatched under fatigue; closed-loop stability and stopping behavior need empirical validation.

### 9. Stimulation Artifacts, Feedback, and Label Contamination

Electrical stimulation may produce large-amplitude electrical artifacts in neural recordings and may also induce EMG, movement, and sensory-evoked neural activity. A conceptual observation can be written as

$$
z_{\rm obs}(t)=z_{\rm neural}(t)+a_{\rm stim}(t)+a_{\rm motion}(t)+\epsilon(t),
$$

but a simple additive model is insufficient when amplifiers saturate. Artifact removal does not guarantee recovery of the true neural signal during saturation, and sensory feedback should not all be treated as electrical artifact.

Young et al. (2018) studied artifacts in microelectrode brain recordings caused by FES and signal-processing methods, directly showing that simultaneous neural recording and stimulation require dedicated validation (Young et al., 2018, J Neural Eng). Execution logs should record time evidence of requests, confirmations, and actual output, as well as signal-quality flags. If post-stimulation data are used during training as ground truth for pre-stimulation intention, the model may learn the stimulation itself or evoked feedback, creating a self-triggering loop. Decoding applicability without stimulation, during stimulation, and after stimulation should be validated independently, and actual execution output should not be used as an independent intention reference.

### 10. Safety Authorization and Separation of Faults

FES is a medical device technology that applies energy directly to the human body. FDA guidance on powered muscle stimulators and EMS consumer information note risks such as electric shock, burns, skin irritation, pain, and interference with implanted devices; this guidance addresses specific US device categories and labeling and does not represent the complete regulation of all implanted or investigational FES (FDA, 1999, Powered Muscle Stimulator Guidance; FDA, Electronic Muscle Stimulators).

Three independent concepts should be separated architecturally: user intention evidence, functional request feasibility, and actual human execution permission. No software classification score can replace the latter two. The safety layer should manage output limits, duration, abnormal states, and stopping behavior under device-specific and clinically approved configurations, and must be able to operate independently of the BCI control flow. Communication failures, stale commands, repeated commands, restarts, sensor anomalies, and emergency stopping all need to be designed and validated by professionals; sudden stopping in some tasks may also create risks such as falls, so specific safety handling must be preset according to the context of use, and a generic "return to zero" should not replace clinical risk analysis.

This node does not list implementable stimulation currents, pulse widths, frequencies, electrode positions, wiring, or direct hardware commands. They are not reusable default values for a knowledge node across patients. Non-human simulation and compliant bench testing can be used to study control interfaces but cannot replace medical supervision and human safety validation.

## Implementation Workflow and Key Parameters

### 1. From Decoding Semantics to Execution Acceptance

1. Clarify whether the goal is runtime functional assistance or rehabilitation intervention; define the action vocabulary, intention evidence, and task endpoints.
2. Qualified clinical and device teams determine applicability, legal configurations, action reachability, and risk control.
3. Separate the neural decoder, functional command mapping, motor control, and independent stimulator protection; each layer has clear responsibilities and states.
4. Validate action semantics, conflicts, cancellation, unknown states, timeliness, and fault handling in non-human simulation.
5. Validate communication, device acceptance, actual output feedback, and motion sensors on compliant testbeds and within approved research procedures.
6. Record actual requests, execution, movement, assistance, stimulation-related artifacts, and anomalies; evaluate causality using the time information actually available.
7. In authorized human studies, separately evaluate task success, movement quality, false triggers, tolerability, and adverse events; rehabilitation use additionally requires clinical evaluation and follow-up after device withdrawal.

### 2. Knowledge Boundaries of Parameters

| Parameter Object | Main Role | Responsibility for Confirmation |
| --- | --- | --- |
| Action vocabulary | Request semantics and task state | Research protocol and clinical team |
| Decoder evidence | Intention scores and rejection | Independent decoding validation |
| Kinematic target | Desired functional movement | Individual functional assessment |
| Response model | Nonlinearity, time variation, and reachability | Approved individual measurements |
| Sensor feedback | Movement and execution status | Calibration, validity, and latency |
| Timing and freshness | Timeliness of requests and feedback | End-to-end measurement |
| Device-authorized profile | Actual action configuration and safety limits | Legal device and qualified professionals |
| Fault state / stop policy | Anomaly and safety handling | Independent risk analysis and acceptance |

The last two items should not be automatically searched as machine-learning hyperparameters. All physical stimulation configurations and human operations must be determined by authorized personnel based on the specific device and patient condition.

### 3. Schematic Interface Log Not Connected to a Human Device

High-level records may include `request_id, user_intent_class, decoder_version, decision_time, evidence_quality, functional_goal, authorization_state, accepted_or_rejected, execution_feedback_time, measured_motion, safety_event`. These are research log semantics, not stimulator protocol fields, nor control messages that can be sent directly to a device.

In simulation, one can first check conflicting action requests, delays and repeated requests, error states, feedback loss, authorization state after restart, and whether the records distinguish user requests from actual movement. Production device commands and independent safety functions must be separately designed and validated by authorized engineering and medical teams.

## Performance Evaluation and Quality Control

### 1. Layered Evaluation

The decoding layer reports class accuracy, misidentification of non-control states, evidence coverage, and recognition latency; the command mapping layer reports the proportion of legal requests, rejections, conflicts, false triggers, and cancellations; the device layer reports consistency between request confirmation and actual execution, faults, and stopping behavior; the movement layer reports actual task completion and movement quality.

Let there be $N$ tasks within a specified valid evaluation scope and $N_s$ successes; the task success rate is $N_s/N$. The denominator must state whether rejections, timeouts, unreachability, and early aborts are included. Counting only successfully initiated actions overestimates complete usable capability. Continuous trajectories can be evaluated by

$$
{\rm RMSE}_q=\sqrt{\frac1N\sum_i\|q_i-\hat q_i\|^2}
$$

for goal deviation, with units, coordinate frames, and whether it was produced by external assistance stated. Time metrics must distinguish intention to detection, detection to command, execution to movement, and task completion.

### 2. Assistance Effects, Fatigue, and User Experience

Evaluate actual function with and without assistance in the same task, duration of usable operation, fatigue, comfort, effort, subjective sense of control, and degree of independent completion. If gravity support, robotic arms, other sensory feedback, or therapist assistance are used, the configuration must be explicit and included in controls. Increased movement success may come from assistance rather than improved neural decoding; system success alone cannot be reported as claimed restoration of intention.

Adverse events and reasons for discontinuation must be fully recorded and handled according to the approved protocol and medical supervision. Not observing adverse events does not prove zero risk; small samples and short-term experiments are especially insufficient to estimate rare risks.

### 3. Rehabilitation Endpoints and Long-Term Evidence

Runtime neuroprosthesis evaluation addresses function while the device is on; rehabilitation research should compare baseline, post-intervention, and follow-up results under defined clinical assessment conditions, distinguishing within-group improvement from between-group differences. The Fugl-Meyer upper-extremity scale and similar instruments are used for specified functional measurement, not BCI classification accuracy. Control stimulation modes, other treatments, follow-up time points, and clinically meaningful thresholds must be specified; long-term associations and mechanisms of neural plasticity cannot be judged causal from correlation alone.

## Relationship to Brain–Computer Interfaces

BCI–FES links neural information decoding with human peripheral motor execution and can, under research conditions, help restore movement or associate motor attempts with sensory feedback. Discrete modes suit clearly defined functional requests, while continuous goals suit multi-degree-of-freedom neuroprostheses; both require individualized responses and independent safety mechanisms. Stimulation artifacts, fatigue, and feedback loops distinguish it from simple screen-cursor control. FES command mapping is not equivalent to stimulation-artifact suppression, neural decoder training, or shared autonomy control, but it needs these adjacent methods to provide reliable interfaces.

## Representative Studies and Reproduction Information

### 1. Bouton et al.: Wrist and Hand Functional Movements

In the 2016 Nature study, a tetraplegic participant with cervical spinal cord injury used multi-unit activity from an implanted motor-cortex array to control a customized neuromuscular electrical stimulation system, achieving sustained neural control of six wrist and hand movements and daily-function-related actions. This was a single-person proof of concept; clinical function changes while using the system should not be interpreted as permanent recovery after device withdrawal. The publisher abstract and figure captions were verified; stimulation configurations and the complete decoding pipeline were not reproduced (Bouton et al., 2016, Nature).

### 2. Ajiboye et al.: Reaching and Grasping

In the 2017 Lancet study, a tetraplegic participant used intracortical arrays, 36 percutaneous stimulation electrodes, and robotic-arm support to sequentially validate target acquisition with a virtual arm and with their own arm. The abstract reports point-to-point target acquisition accuracy of 80%–100% and success in 11 of 12 coffee-drinking attempts in one session. These results depend on the specific task, participant, FES, and assistive devices; they are not a general clinical success rate and cannot be compared directly as the gain of a single mapping algorithm (Ajiboye et al., 2017, Lancet).

### 3. Biasiucci et al.: Stroke Rehabilitation Control

The 2018 Nature Communications study included 27 chronic stroke participants, with 14 in the BCI–FES group and 13 in the sham-FES group. Both groups received corresponding training, differing in whether FES depended on neural activity. The paper's Fig. 1 reports that the BCI group's upper-limb Fugl-Meyer score improved after intervention by $6.6\pm5.6$ points (mean ± standard deviation), with a time × group interaction $p=0.04$ and follow-up of 6–12 months; the reported within-group follow-up comparison showed no significant decline. A non-significant decline cannot be interpreted as strict equivalence, nor can group means be used to infer benefit for every patient. The original text states that the trial had a retrospectively registered protocol; this round verified the public main-text Methods and Fig. 1 and does not restate stimulation doses or electrode prescriptions (Biasiucci et al., 2018, Nat Commun).

### 4. Evidence on Fatigue, Closed-Loop Control, and Artifacts

Downey et al.'s isometric stimulation-induced fatigue experiment found that electromechanical delay and recruitment effectiveness changed with fatigue; the review by Chaikho et al. noted time-varying nonlinearity and clinical validation gaps in feedback control of lower-limb transcutaneous FES; Young et al. studied FES artifact suppression in microelectrode neural recordings. All three support independent validation of human response models, closed-loop feedback, and neural recording quality. This document verified only public abstracts and parts of the main text and did not obtain complete parameters sufficient to reproduce all quantitative experiments, so no unconfirmed muscle-recruitment or artifact-effect numbers are entered.

## Limitations and Failure Conditions

- Peripheral neuromuscular excitability, individual clinical status, movement range, and device applicability cannot be determined by BCI output.
- Decoding misclassification, unknown intention, loss of synchronization, or stale commands may produce erroneous movements; independent authorization and protection are required.
- Nonlinear muscle recruitment, fatigue, latency, and changes in external load cause fixed action mappings to become mismatched.
- Stimulation-related electrical and physiological signals may contaminate neural recordings; actual movement cannot automatically be treated as an independent intention label.
- Functional improvement while the device is on and rehabilitation improvement after it is switched off must not be conflated; single-person validation cannot be extrapolated directly to all patients.
- This document contains no human stimulation doses, wiring, output configurations, or executable hardware code and does not constitute a clinical prescription or safety certification. No device or human reproduction was conducted in this round; applicability, risks, and safety strategies must be independently confirmed by authorized professional teams.

## References

| In-text Citation | Authors/Institutions, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Nature | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| Peckham & Knutson, 2005, Annu Rev Biomed Eng | Peckham PH, Knutson JS. Functional electrical stimulation for neuromuscular applications. | 7:327–360 | https://doi.org/10.1146/annurev.bioeng.6.040803.140103 | Basic review | FES definition and functional applications; abstract and publication information |
| Bouton et al., 2016, Nature | Bouton CE et al. Restoring cortical control of functional movement in a human with quadriplegia. | 533:247–250 | https://doi.org/10.1038/nature17435 | Human proof of concept | Abstract and figure captions; six movements |
| Ajiboye et al., 2017, Lancet | Ajiboye AB et al. Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration. | 389:1821–1830 | https://doi.org/10.1016/S0140-6736(17)30601-3 | Human proof of concept | Abstract Methods/Findings; support assistance, single-person task performance |
| Biasiucci et al., 2018, Nat Commun | Biasiucci A et al. Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke. | 9:2421 | https://doi.org/10.1038/s41467-018-04673-z | Human controlled study | Public main text, Fig. 1, Methods; rehabilitation rather than online decoding accuracy |
| Downey et al., 2017, IEEE TNSRE | Downey RJ, Merad M, Gonzalez EJ, Dixon WE. The Time-Varying Nature of Electromechanical Delay and Muscle Control Effectiveness in Response to Stimulation-Induced Fatigue. | 25:1397–1408 | https://doi.org/10.1109/TNSRE.2016.2626471 | Original physiological control study | Abstract; isometric conditions in healthy participants, not extrapolated to patients |
| Chaikho et al., 2022, Sensors | Chaikho L, Clark E, Raison M. Transcutaneous Functional Electrical Stimulation Controlled by a System of Sensors for the Lower Limbs: A Systematic Review. | 22:9812 | https://doi.org/10.3390/s22249812 | Systematic review | Abstract; 135 articles, time-varying nonlinearity, and validation gaps |
| Young et al., 2018, J Neural Eng | Young D et al. Signal processing methods for reducing artifacts in microelectrode brain recordings caused by functional electrical stimulation. | 15:026014 | https://doi.org/10.1088/1741-2552/aa9ee8 | Original research | Public literature record and main-text access; FES artifacts |
| FDA, 1999, Powered Muscle Stimulator Guidance | FDA. Guidance Document for Powered Muscle Stimulator 510(k)s. | 1999 guidance document; retrieved 2026-12-08 | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-document-powered-muscle-stimulator-510ks-guidance-industry-fda-reviewersstaff-and | Regulatory guidance | Labeling, warnings, and medical supervision for specific categories; not a complete FES compliance list |
| FDA, Electronic Muscle Stimulators | FDA. Electronic Muscle Stimulators. | Official web page; retrieved 2026-12-08 | https://www.fda.gov/medical-devices/consumer-products/electronic-muscle-stimulators | Regulatory consumer information | Risks and device limitations; not a clinical prescription |
