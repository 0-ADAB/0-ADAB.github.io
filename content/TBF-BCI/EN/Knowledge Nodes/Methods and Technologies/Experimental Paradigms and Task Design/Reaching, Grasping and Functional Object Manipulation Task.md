---
publish: true
aliases:
  - Reach-to-grasp task
  - Functional object manipulation task
  - Reach, grasp and object transfer task
title: Reaching, Grasping, and Functional Object Manipulation Task
description: Methods for evaluating neural control of a robotic arm or one's own limb to perform reaching, grasping, transport, release, and everyday functional tasks, covering multiple degrees of freedom, contact states, sensory feedback, assistive control, and functional assessment.
created: 2026-12-18T18:36:28.464Z
---

# Reaching, Grasping, and Functional Object Manipulation Task

> **In one sentence:** The reach-to-grasp and functional object manipulation task takes real or explicitly modeled objects as interaction targets, requires the user to control end-effector position, posture, or hand state through a brain–computer interface to perform prescribed actions such as approaching, contacting, grasping, transporting, and releasing, and independently evaluates actual functional performance under device assistance (Hochberg et al., 2012, Nature; Collinger et al., 2013, Lancet; Ajiboye et al., 2017, Lancet).

## Quick Understanding

Moving a cursor into a target region only requires satisfying a position condition, whereas grasping an object usually also requires approaching from a feasible direction, adjusting hand aperture and posture, forming stable contact, holding the object, and releasing it at a designated location. If the task involves drinking, retrieving an object, or pouring, task-specific outcome conditions must also be met. Even if a user can already move a robotic hand near an object, failure can still occur because of unsuitable posture, inability to maintain a stable grasp after contact, or incorrect release.

The reach-to-grasp task is therefore not simply a matter of replacing discrete target acquisition on a 2D screen with a 3D robotic arm; it adds experimental variables such as real physical contact, object properties, coordination across movement phases, and sensory feedback. Hochberg et al. conducted 3D touching and grasping and drinking experiments in participants with long-standing tetraplegia; Collinger et al. further validated control of end-effector position, posture, and hand opening/closing; Flesher et al. compared functional performance with added artificial tactile feedback versus visual feedback alone. Together these studies support the BCI experimental value of this task family, but do not establish universal long-term independent effectiveness for all users (Hochberg et al., 2012, Nature; Collinger et al., 2013, Lancet; Flesher et al., 2021, Science).

## Method Objectives and Applicability

### 1. Independent Scientific Questions and Knowledge Boundaries

| Research question | Task operation | Main evaluation |
| --- | --- | --- |
| Can neural control approach an object? | Move the hand or end-effector from a start position to a graspable region | Reach rate, approach time, posture error |
| Can an effective grasp be formed and maintained? | Adjust hand shape, contact, force application, and holding | Grasp success, slip, drops, number of attempts |
| Can multiple control dimensions be coordinated? | Adjust position, posture, and hand shape simultaneously or in stages | Coupling, phase durations, independent control ability |
| Does artificial sensory feedback improve control? | Compare feedback under the same movement decoding conditions | Completion time, post-contact corrections, functional success |
| Can real-life tasks be completed? | Operations with independent endpoints such as retrieval, transport, and drinking | End-to-end success rate, assistance level, user burden |
| Does device assistance bring recovery after training? | Independent evaluation with the device withdrawn before versus after training | Belongs primarily to the motor rehabilitation node |

This node mainly evaluates functional operation under neural control, rather than providing a complete account of robotic mechanics, neural decoding algorithms, functional electrical stimulation (FES) hardware, invasive stimulation techniques, or disease rehabilitation efficacy. Spatial, temporal, and trajectory metrics from discrete motor target acquisition tasks can be reused, but contact and object-state definitions must be added.

### 2. Controlled Objects and Study Populations

| Controlled object | Variables the user can operate | Main limitations |
| --- | --- | --- |
| Virtual robotic arm or virtual hand | Simulated variables such as position, posture, and hand shape | Contact and friction models may not represent real objects |
| Physical robotic arm / prosthesis | End-effector or joint control variables | Workspace, collisions, actuator speed, and gripper capability |
| User's own limb assisted by electrical stimulation | Muscle activation mapping, joint movement, and grasping | Muscle state, fatigue, joint constraints, and actual sensation |
| Exoskeleton / orthosis | Prescribed joints or movement patterns | The mechanical device may perform part of the movement, not all under independent user control |
| Shared control system | Targets, movement phases, or continuous commands | Contributions of automatic targeting, grasping, or obstacle avoidance must be recorded |

The Hochberg and Collinger studies used external robotic arms; the Bouton and Ajiboye studies used intracortical recordings to drive muscle stimulation to assist movement of the user's own limb. The four differ in controlled objects and preserved motor functions, and cannot be compared directly by a single success percentage (Hochberg et al., 2012, Nature; Collinger et al., 2013, Lancet; Bouton et al., 2016, Nature; Ajiboye et al., 2017, Lancet).

### 3. Experimental Inputs, Outputs, and Prerequisites

Inputs include continuous neural signals, object geometry and initial state, the user's task goal, and mechanical and feedback configurations. Outputs include actual limb or gripper trajectories, posture and aperture, contact state, final object state, user selections, and logs of all assisted behaviors.

The following must be confirmed in advance:

- The user can understand the task and obtain the necessary sensory feedback.
- Objects, target regions, and success criteria lie within the device's reachable space.
- Permissions for neural decoding, actual control, and assistive control are clearly defined.
- Physical operation has approved safety constraints, independent protection, and a manual abort mechanism.
- Sufficient independent observations confirm holding, transport, and release, rather than judging success solely from model output.

This node does not provide human electrical stimulation dosages, implant stimulation parameters, or robotic safety limits; these must be determined by the device, qualified professionals, and research ethics approval.

## Basic Principles

### 1. Task Phases and Observable States

Reach-to-grasp does not require all actions to occur in a strictly non-overlapping temporal sequence. In natural behavior, hand preshaping can occur during the reach, and posture adjustments can continue after contact. For reproducible evaluation, a set of observable events can be specified and phases constructed from them, without treating event segmentation as the only true partition of neural processes.

| Phase / event | Example observable definition | Typical failure |
| --- | --- | --- |
| Start | User gains control, hand in prescribed initial state | Not ready, inconsistent start point |
| Reach | Hand moves toward the object approach region | Timeout, workspace unreachable, collision |
| Hand preshaping | Aperture or hand shape adjusted to suit the object | Insufficient aperture, wrong posture |
| First contact | Force sensing or independent observation confirms contact | Contacting wrong surface, pushing the object |
| Grasp | Reaches a predefined grasp state | Empty grasp, no stable hold formed |
| Lift / Transport | Object moves with the hand to specified conditions | Slip, drop, abnormal tilt |
| Placement | Object reaches prescribed position or support surface | Wrong placement, posture out of limits |
| Release | Hand separates from object, object remains in target state | Premature release, failure to let go, re-drop |
| Functional completion | Specified task outcome condition met | Grasp succeeded but actual task not completed |

Hochberg et al. reported touching and grasping performance separately; Flesher et al. further evaluated object manipulation time by phase, finding that time improvements from artificial touch were mainly associated with the grasp phase. These studies show that phase metrics can provide more explanatory evidence than a single total time (Hochberg et al., 2012, Nature; Flesher et al., 2021, Science).

### 2. Control Dimensionality, Degrees of Freedom, and Automation Division

Let the robotic arm joint configuration be $q\in\mathbb R^n$; the end-effector state is obtained by forward kinematics:

$$
p=f_p(q),\qquad R=f_R(q).
$$

where $p$ is the 3D end-effector position and $R$ is the posture rotation matrix. The hand configuration can be denoted separately as $h$, e.g. one common opening/closing variable or multiple hand-shape control dimensions. Differential kinematics can be written as

$$
\begin{bmatrix}v\\\omega\end{bmatrix}=J(q)\dot q,
$$

$v$ is the end-effector linear velocity, $\omega$ the angular velocity, and $J(q)$ the Jacobian matrix. This is a general kinematic expression used to illustrate the relationship between task design and controlled object, not replication parameters for a specific robotic arm.

If the neural interface decodes end-effector velocity and hand commands, actual joint motion may be completed by inverse kinematics, posture holders, or low-level servos. The mechanical degrees of freedom of the arm, the number of neural decoding output channels, the number of task degrees of freedom controllable simultaneously, and the actual independent regulation ability must be distinguished.

For example:

- 3D position plus a single hand aperture: nominally four-dimensional control; if hand posture is fixed, one cannot claim the user has independent rotational ability.
- 3D position, 3D posture, plus one grasp dimension: nominally seven-dimensional control.
- 3D position, 3D posture, plus four hand-shape dimensions: nominally ten-dimensional control.

Collinger et al. validated seven-dimensional control; Wodlinger et al. later extended it to ten dimensions in the same participant. The latter is not independent replication evidence from a new participant; ten output dimensions also do not equate to fully uncoupled ten-dimensional control (Collinger et al., 2013, Lancet; Wodlinger et al., 2015, J Neural Eng).

### 3. Evaluation of Position, Posture, and Hand Shape

For target position $p^*$ and actual position $p$, the position error is

$$
e_p=\|p-p^*\|_2.
$$

If position is in m, $e_p$ is in m. Actual grasping may allow a region rather than a single point, and the target position can also be computed dynamically from object pose and graspable surfaces.

If the task includes a target posture $R^*$, the rotation angle error can be computed as:

$$
e_R=\arccos\left[\operatorname{clip}_{[-1,1]}
\left(\frac{\operatorname{tr}((R^*)^\top R)-1}{2}\right)\right].
$$

The result lies between 0 and $\pi$ radians; a valid rotation matrix should be used and converted to degrees as needed. This expression is the mathematical definition of the rotation angle in SO(3). For axisymmetric objects, multiple hand postures may be equally valid; in that case error should be defined against the set of allowed postures rather than an arbitrary single orientation.

Hand aperture can be represented by the distance between the thumb and other designated parts, gripper encoders, or joint-angle proxies. Different grippers differ in morphology, inter-finger coupling, and aperture definition. If the task only requires a final stable grasp, a hand shape differing from a preset template is not necessarily an error.

It is not recommended to add cm, °, and aperture units directly to define a total error. If a composite metric is needed, scale, weights, and task-level meaning should be specified; ideally report each component and the end-to-end outcome together.

### 4. Grasp Contact and Object Stability

In an idealized two-finger pinch example, let each side apply a normal force $N$, the coefficient of static friction be $\mu$, the object mass $m$, and gravitational acceleration $g$. If the object is held vertically and statically, normal forces on both sides are symmetric, and there is no other support, a simplified necessary condition to avoid sliding under gravity is

$$
2\mu N\ge mg.
$$

This only states the relationship among mass, surface friction, and normal force. Actual grasping is also affected by contact location, shape, torque, acceleration, compliance, object fragility, and hand dynamics. This ideal expression must not be used directly as a basis for robotic grip force or human stimulation safety settings.

Experiments should record contact, hand closing, object control, lifting, and releasing separately. A closed gripper does not necessarily mean the object has been grasped; a force signal may come from the table or a support rod; visual overlap of object and hand alone is insufficient to prove a stable hold.

The foam-ball task of Hochberg et al. used specific observational criteria to define successful touch and grasp, where grasp included the case that the ball or top of the support cone was within the hand's enclosing volume at hand closure. Therefore that grasp outcome is not synonymous with lifting, free transport, or stable release (Hochberg et al., 2012, Nature).

### 5. Object State, Task Success, and Stage-wise Probability

Let $C_1$ be reaching the graspable region, $C_2$ successful grasping, $C_3$ successful transport, and $C_4$ successful placement and release. If the task protocol requires all these stages to succeed, the end-to-end success probability is

$$
P(C_1\cap C_2\cap C_3\cap C_4)
=P(C_1)P(C_2|C_1)P(C_3|C_1,C_2)P(C_4|C_1,C_2,C_3).
$$

This is the chain rule of conditional probability and does not require stages to be independent. Constructed example: reach rate 90%, grasp rate after reaching 80%, transport rate after successful grasp 90%, placement-release rate after prior success 95%, giving 61.56% overall. Reporting only 90% reach or 80% conditional grasp would overestimate full-task performance.

However, if the task allows re-grasping, detours, or retries after failure, stages are not one-way absorbing states. The full event sequence and number of retries should be retained and scored according to final task conditions. One cannot treat every failed grasp as an independent complete-task failure, nor omit these intermediate failures.

### 6. Neural Intent Proxies and Contact-Related Control

For point-to-point movement, a training proxy can be constructed from target direction. For object manipulation, the target is not only a spatial point but also includes hand posture, aperture, and object state. Intent before and after contact may differ: before contact one needs to move; at contact one may wish to slow down and close the hand; after grasping one needs to maintain stability and change movement direction.

The task state can be formalized as $s_t=(p_t,R_t,h_t,o_t,c_t)$, where $o_t$ denotes object pose or state and $c_t$ contact information. The model output is $u_t=f_\theta(x_t)$ and the device executes action $a_t=\pi(u_t,s_t)$. If $\pi$ uses real object position or contact state directly for automatic control, the output is determined jointly by neural commands and the automatic policy.

Wodlinger et al. found that including the object in calibration conditions helped that participant control hand shape at actual contact. This suggests a task-distribution difference between object-free aperture calibration and real grasping, but does not support the same effect for all devices or training algorithms (Wodlinger et al., 2015, J Neural Eng).

For participants without observable own movement, demonstration trajectories, target positions, commands, and other proxy supervision can be used; the proxy source must be preserved. The trajectory executed by the robot for the user must not be taken directly as the exact joint movement the user actually intended.

### 7. Visual, Tactile, and Proprioceptive Feedback

Vision can provide relative position, posture, and some contact information about hand and object, but may be insufficient for grasp stability, occlusion, and fine contact. Tactile feedback can convey contact-related information through peripheral or central sensory pathways; proprioceptive feedback involves limb position and movement-related sensation. The two cannot simply be merged into a single "sensory restoration."

Flesher et al. used gripper sensor signals to control microstimulation of the somatosensory cortex, providing artificial tactile feedback in addition to vision. Movement control in the study was five-dimensional, while the sensory stimulation channels belonged to the return information pathway and should not be counted as independent motor control degrees of freedom. The time improvement with the tactile condition occurred mainly in the grasp phase, showing that feedback evaluation should observe task phases rather than compare only overall neural classification scores (Flesher et al., 2021, Science).

For FES-assisted own-limb tasks, users may retain vision or partial own sensation, and electrical stimulation and assistive devices also affect feedback. Whether genuine identifiable proprioception, touch, or pain exists cannot be inferred merely from limb movement; user sensory function and feedback conditions need to be recorded independently.

## Implementation Workflow and Key Parameters

### 1. Establish a Hierarchical Task System

The following design matrix is a reusable experimental structure compiled from classic human studies, not a uniform clinical protocol that all projects must adopt.

| Level | Task | Main isolated ability |
| --- | --- | --- |
| A | Single-axis, single-joint, or aperture target acquisition | Basic control and reachable range |
| B | 3D position approach without real contact | Spatial movement and feedback adjustment |
| C | Touch an object with constrained posture or hand shape | Approach precision and real contact |
| D | Grasp and hold an object | Post-contact stability |
| E | Lift, transport, and place | Multi-stage coordination |
| F | Change object shape, position, and grasp style | Generalization and multi-DOF regulation |
| G | Functional tasks such as drinking and retrieval | End-to-end function and assistance burden |

Hochberg et al. extended from touch and grasp to drinking; Collinger and Wodlinger et al. extended from end-effector control to hand manipulation; Ajiboye et al. compared virtual and real own-limb control and performed functional demonstrations. It is recommended to select the necessary levels according to specific research goals, not treat all levels as one performance metric (Hochberg et al., 2012, Nature; Collinger et al., 2013, Lancet; Wodlinger et al., 2015, J Neural Eng; Ajiboye et al., 2017, Lancet).

### 2. Object Set, Task Difficulty, and Comparability

Experiments need to record the actual objects rather than merely writing "grasping different items." The following variables are recommended:

| Attribute | Unit / description | Possible influence |
| --- | --- | --- |
| Size, shape | cm, geometric model | Feasible grasp styles and aperture requirements |
| Mass, center of gravity | g, position | Holding and transport force demands |
| Surface material | Material, measurable friction conditions | Slip and stability |
| Rigidity or deformability | Description or measurement | Allowable grip force range |
| Initial pose, support method | Coordinates, posture | Approach direction and grasp constraints |
| Target container / platform | Geometry and position tolerance | Placement success criteria |
| Workspace, occlusion | Position and visual conditions | Reachability and feedback availability |
| Task content | Action instructions and completion conditions | End-to-end requirements |

If objects differ in difficulty, report results by object type and balance presentation order across decoders or feedback conditions. Repeated use of objects may produce specific strategy learning; if claiming manipulation of unseen objects, retain objects or initial poses different from training and state whether advance calibration is allowed.

Hochberg et al. used 6 cm diameter foam balls with specific support structures, where the aperture-to-target-size ratio and fixed posture constrained approach; Flesher et al. also noted that some small objects are harder to manipulate due to gripper fingertip contact and grasp morphology. Object size and hand mechanical capability should be treated as experimental interpretation factors, not all attributed to neural model capability (Hochberg et al., 2012, Nature; Flesher et al., 2021, Science).

### 3. Define Task Success and Stage Events

It is recommended to preset success conditions for each object type. For example, a transport task may require:

1. Obtain the object from a prescribed initial state.
2. The object leaves its original support surface to meet a specified observable condition.
3. Hold the object and move it to the destination region.
4. After release, remain in an acceptable state during a prescribed observation period.
5. No manual assistance exceeding the protocol or safety failure has occurred.

These are only examples of operational definitions, not an existing universal scoring standard. Success must not be judged solely by a software state machine entering `GRASPED`; external video, object tracking, contact sensing, weighing, or other independent evidence should be used. If re-grasping is allowed, final success and the number of retries must be recorded together.

For drinking tasks, define whether it is sufficient to bring the container to a predetermined position, or whether actual drinking and safe replacement are required. For pouring tasks, record the target container, pouring result, and spill rules. Real eating/drinking operations may only be performed under appropriate clinical supervision and protection; experimental surrogates and real-life tasks cannot be directly equated.

### 4. Calibration Conditions and Control Authority

The following calibration stages are recommended:

- Observing or imagining demonstration movements: obtain an initial neural mapping.
- Virtual or contact-free closed loop: confirm basic position and hand control.
- Task calibration with objects: learn neural mappings related to approach, hand shape, and contact state.
- Independent evaluation after freezing: do not use evaluation results to retrospectively select models or change success definitions.

Each stage should record neural signals, demonstration and actual trajectories, participant instructions, automatic assistance, and calibration duration. If assistance is progressively withdrawn, the actual assistance weight of each trial must be saved. Different studies may use different approaches; Hochberg et al. used staged calibration and hand-state classification, Wodlinger et al. examined the effect of object presence on calibration (Hochberg et al., 2012, Nature; Wodlinger et al., 2015, J Neural Eng).

A simple mathematical representation of shared control can be written as

$$
u_{\rm executed}=(1-\lambda)u_{\rm neural}+\lambda u_{\rm auto},
\qquad 0\le\lambda\le1.
$$

This expression is only an example of linear mixing; actual systems may use rules such as automatic completion after target selection, phase switching, or safety projection. Linear mixing is valid only when the two commands have the same semantics and units. The value of $\lambda$ and its update time should be recorded; after the system automatically completes a grasp, all movement phases cannot be attributed to independent brain control.

### 5. Sensory Feedback Controls

| Condition | Elements held constant | What can be tested |
| --- | --- | --- |
| Vision only | Movement decoding, task objects, action mapping | Baseline manipulation effect |
| Vision plus artificial touch | Same as baseline, plus related sensory feedback | Incremental functional value |
| With / without proprioception-related assistance | Match mechanical and movement conditions per system | Relative role of feedback and mechanical assistance |
| Irrelevant or delayed feedback | Match perceptual conditions where ethics and safety allow | Association of feedback with real contact |
| Different feedback information types | Same movement task and evaluation | Role of contact, hold, or state information |

These are design options drawn from bidirectional BCI and object-task studies; they do not claim every control has been fully validated in humans. The original study by Flesher et al. was a direct comparison of vision versus vision plus artificial touch, not a validation of touch replacing all senses under completely visual-free conditions (Flesher et al., 2021, Science).

The sensory location, identifiability, comfort, and feedback delay of artificial stimulation should be recorded separately. Feedback may improve the user's judgment of contact and may also change control strategy during approach; even if stimulation occurs only after contact, pre-contact behavioral differences may appear.

### 6. Synchronous Acquisition and Event Logging

For physical tasks, record neural input, decoding output, actual device control signals, joint or end-effector posture, gripper aperture, contact sensing, object state, and video as simultaneously as possible. If actuator commands and actual motion are recorded by different device clocks, use synchronization events to align clocks.

A minimal log may contain:

| Field | Meaning |
| --- | --- |
| `participant/session/trial` | Participant and independent trial |
| `object_id/pose/target` | Object, initial state, and destination state |
| `controller_version` | Decoding and actuator configuration |
| `neural_command/executed_command` | Raw neural command and actual control signal |
| `assist_mode/assist_events` | Automatic and manual assistance |
| `hand_pose/aperture` | End-effector posture and aperture |
| `contact_onset/grasp_verified` | Contact and independent grasp evidence |
| `lift/transport/release` | Key phases |
| `object_final_state` | Final object position, posture, and integrity |
| `feedback_condition` | Sensory and visual configuration |
| `abort_reason/intervention` | Abort, failure, and manual protection |
| `outcome/reference_source` | Final outcome and evidence source |

For real contact onset, force sensor thresholds, visual review, or both can confirm it. Thresholds should be established based on device noise and task, and cannot be uniformly specified. Command onset, contact, actual object movement, and subjective sensation onset are different events.

Example (constructed, not measured): control given at 0 s, contact at 2.8 s, grasp confirmed at 4.2 s, lift at 4.6 s, placement at 7.5 s, release at 8.0 s, object stability confirmed at 8.5 s. If timing starts from task permission, completion time is 8.5 s; if from actual movement onset, a separate movement-onset record is needed. The 1.4 s from contact to grasp confirmation cannot be taken directly as pure hand-movement decoding latency.

### 7. Physical Device and Safety Quality Control

Before testing begins, verify workspace, target positions, device operating mode, gripper contact conditions, manual protection, and system pause mechanisms. As task complexity increases, physical safety conditions must not be relaxed simply because a virtual task was previously completed successfully.

Record all safety aborts, including objects pushed toward an edge, arm approaching disallowed regions, user discomfort, fatigue, sensor failure, and staff intervention. An early stop to protect the user should not automatically be counted as an invalid trial removed from the denominator; it is recommended to report technical unavailability, safety aborts, and task incompletion together.

The two unsuccessful attempts in the Hochberg et al. drinking demonstration were aborted to prevent the bottle from being pushed off, illustrating that safety stops have real meaning in functional outcomes (Hochberg et al., 2012, Nature). This node does not specify universal thresholds for force, speed, current, or contact risk, nor does it replace formal device safety standards.

### 8. Key Parameter Checklist

| Parameter | Unit / format | Replication requirement |
| --- | --- | --- |
| Controlled object and degrees of freedom | Mechanical dimensions, neural command dimensions | Specify which dimensions are independently controlled by the user |
| Control update rate and velocity / gain | Hz, physical units | Distinguish neural output from actual movement |
| Object and start/end poses | cm, °, g, etc. | Preserve object properties and reachability |
| Hand shape and grasp conditions | Aperture, contact, holding rules | Correspond to independent grasp evidence |
| Feedback information and delay | Modality, ms | Real sensation and display timing |
| Automation and manual assistance | State, weight, reason | Record by phase |
| Success, timeout, and retry | Criteria, s, count | Clarify complete-task denominator |
| Safety aborts | Events and reasons | Retain incomplete records |
| Assessment scales and versions | Original / adapted | Do not mix scores directly |
| Data grouping and calibration | Trials, sessions, model versions | Distinguish training, adaptation, and independent testing |

## Performance Evaluation and Quality Control

### 1. Task Success and Conditional Success Rates

Let $N$ be all included initiated trials, $N_R$ reach or touch successes, $N_G$ grasp successes, and $N_F$ complete functional successes. One can report

$$
P_R=N_R/N,\quad P_G=N_G/N,\quad P_F=N_F/N.
$$

If the grasp definition requires prior touch and $N_R>0$, the conditional grasp rate is $N_G/N_R$. It should be clear whether success requires lifting or only hand closure. All denominators must be labeled, especially when different stages use different trial sets.

Hochberg et al. explicitly distinguished the grasp rate over all trials from the grasp rate after successful touch; this makes both percentages from the same experiment meaningful, but not interchangeable (Hochberg et al., 2012, Nature).

### 2. Time Decomposition and Failure Handling

For successful tasks, one can define based on mutually exclusive phases

$$
T_{\rm total}=T_{\rm reach}+T_{\rm grasp}+T_{\rm transport}+T_{\rm release}+\cdots .
$$

If phases overlap, use event differences to define non-overlapping intervals, or report phase activity durations without directly summing them. For repeated contacts and grasps, it is recommended to count the total time from first contact to final stable grasp rather than keeping only the last successful attempt.

Completion time should give both the distribution over conditionally successful trials and the proportion of incompletions. The 20.9 s and 10.2 s of Flesher et al. are median times of successfully completed trials; they cannot be taken as the average across all attempts while ignoring unsuccessful trials (Flesher et al., 2021, Science).

### 3. Object Manipulation Errors and Contact Quality

| Metric | Example definition | Notes |
| --- | --- | --- |
| Empty grasps | Hand closes but object not acquired | Requires independent judgment of object state |
| Slip / drop rate | Proportion of trials with object instability during a prescribed hold period | Distinguish active release from external disturbance |
| Grasp retries | Additional attempts before stable grasp obtained | Keep separate from complete failure |
| Object endpoint error | Final position or posture relative to destination region | Target may allow multiple states |
| Collision / safety abort rate | Prescribed disallowed contact or stop events | Not equivalent to ordinary object contact |
| Spill / damage | Objective failures related to functional tasks | Defined according to the actual task |
| Assistance proportion | Proportion of trials or time with automatic or manual intervention | Cannot report only device success |

Slip candidates can be established from contact sensing, but sensor thresholds cannot replace object motion or other reliable evidence. Grip force and movement quality need joint evaluation: greater force is not necessarily better, and a shorter grasp time is not necessarily safer.

### 4. Trajectory and Multi-dimensional Coordination

When reusing path length and efficiency from discrete target acquisition, confirm whether a feasible path must avoid objects, support structures, or other constraints. Low efficiency relative to a straight line may stem from necessary obstacle avoidance rather than poor neural control.

For simultaneous control of position, posture, and hand shape, one can report each variable's target error, direction reversals, mutual interference, and performance under single versus combined tasks. Merely increasing the number of output dimensions cannot prove the user simultaneously masters them independently; Wodlinger et al. provided actual ten-dimensional control evidence through multi-dimensional targets and object tasks, but results were limited to that participant and device (Wodlinger et al., 2015, J Neural Eng).

A cross-coupling analysis of single-dimensional control can be constructed, e.g. when the user is instructed to move only the $x$ axis, measure unintended displacement on other axes. For tasks requiring multi-dimensional coordination in real grasping, defining all dimensions changing together as error is inappropriate. Interpretation should follow the experiment's explicit targets and allowed degrees of freedom.

### 5. Upper-Limb Functional Assessment and Adapted Scales

The Action Research Arm Test (ARAT) is a clinical scale for upper-limb functional assessment; its original standardized use relates to stroke upper-limb evaluation. The conventional 19-item version includes grasp, grip, pinch, and gross movement, typically scored 0–3 per item for a total of 57. The specific standardized manual should be consulted when using it; this node obtained its formal validation abstract and evidence of the 19-item structure, but did not obtain the full manual and check items one by one, so it cannot claim all operational details have been verified (Yozbatiran et al., 2008, Neurorehabil Neural Repair; Koh et al., 2006, J Rehabil Med).

ARAT variants for robotic arms often remove items the device cannot perform, change objects, or adjust timing rules to the task environment. The number of items, maximum score, scoring, number of repetitions, and whether best or average score is used must be stated. Flesher et al. used a 9-item variant with a maximum of 27, not directly comparable to the standard 57, nor can score proportions be simply converted into a percentage of real upper-limb functional recovery (Flesher et al., 2021, Science).

In addition, Koh et al.'s psychometric analysis of the 19-item ARAT supports it as an ordinal scale for the upper-limb function construct, but does not support treating raw scores unconditionally as interval-level ability values. Therefore each additional point should not be interpreted as the same real change in ability (Koh et al., 2006, J Rehabil Med).

Own-limb neuroprosthesis studies may also use clinical assessments matched to the disease and function. Bouton et al. used hand-function-related assessments and performed functional tests with the assistive system on; this design supports the effect of device assistance rather than spontaneous recovery after device withdrawal (Bouton et al., 2016, Nature).

### 6. Experimental Evaluation of Feedback Effects

For the same participant with and without artificial sensory feedback, it is recommended to report:

- Success rate and completion time under the same objects and manipulation configuration;
- Time spent in phases such as approach, contact, grasp, and transport;
- Feedback perception, actual use, and usability;
- Same or balanced neural decoding and assistance parameters;
- Multi-session results, condition order, and prior learning.

If feedback reduces grasp-phase time while primary movement decoding accuracy is unchanged, it may still have real functional value. Conversely, when sensory feedback makes the user subjectively feel manipulation is easier but does not improve preset task endpoints, functional improvement cannot be claimed based on subjective experience alone.

Flesher et al. reported that median time of successful tasks with artificial touch fell by about half, with no significant change in the number of successful trials. This shows different endpoints can be inconsistent; speed improvement and success-rate improvement should be stated independently (Flesher et al., 2021, Science).

### 7. Assistive Control, Device-On and Device-Off Conditions

| Comparison | Question it can answer |
| --- | --- |
| Neural control vs non-neural automatic control | Additional contribution of the neural channel in the task |
| With / without shared control | Effect of automation on functional success and safety |
| Virtual vs physical | Contact, dynamics, and device limitations |
| Device on vs off | Assistive function at the time |
| Before vs after training, device off | Independent spontaneous motor recovery |
| Familiar vs unseen objects | Task and object generalization |
| Vision only vs vision plus artificial touch | Incremental value of sensory feedback |

Device-off controls must be conducted under safe, ethical, and practically feasible task conditions. When the same movement cannot be completed, the corresponding baseline can be recorded without forcing execution. The on/off controls of Ajiboye et al. showed that the own limb could perform movements previously difficult to achieve when using the neuroprosthesis; their study mainly establishes the feasibility of assisted function rather than proving recovery after long-term device withdrawal (Ajiboye et al., 2017, Lancet).

### 8. Statistics and Reproducibility

Multiple attempts per object, multiple tasks, and multiple sessions are correlated. Single-case studies can use session-level results and full event distributions to describe a specific participant's performance; each grasp cannot be treated as an independent patient for population inference. Multi-participant studies should specify the analysis level, predefine primary functional endpoints, and handle missing and failed data.

For manual video scoring, prespecified rules, ideally independent raters, and consistency checks are recommended, with blinding where necessary. If stimuli or device configuration are visible in the video and blinding is impossible, record the limitation. For adapted scale versions, state the changed items and reasons, and do not use unverified converted scores to claim clinical effects.

## Relationship to Brain–Computer Interfaces

Reach-to-grasp and object manipulation tasks verify whether a BCI can extend from neural motor decoding to physically meaningful actions with practical function. They can be used with external robotic arms, neural-assisted control of the user's own limb, and bidirectional interfaces. Human studies have demonstrated related functional feasibility and expanded the task scope through sensory-feedback and own-limb assistance studies (Hochberg et al., 2012, Nature; Ajiboye et al., 2017, Lancet; Flesher et al., 2021, Science).

Their value lies not in having as many robotic degrees of freedom as possible, but in clarifying which actions the user can independently control in a specified task, which are completed by assistive algorithms, and whether object manipulation is genuinely successful. Laboratory-assisted function, long-term real-world use, independence in daily life, and spontaneous motor recovery after training must be distinguished. These claims require different evidence and controls.

## Representative Studies and Replication Information

### Hochberg et al. (2012): 3D Grasping in Participants with Long-Standing Tetraplegia

Two participants with long-standing tetraplegia used motor cortex recordings to control a robot. S3 completed 158 3D tasks across 4 sessions and T2 completed 45 in 1 session; the target was a 6 cm diameter foam ball. Hand posture was not a user-controlled variable. The paper recorded touch and grasp separately, determined by two independent video reviews.

| Participant / device | Touch rate over all trials | Grasp rate after successful touch | Grasp rate over all trials |
| --- | ---: | ---: | ---: |
| S3 / DLR | 48.8% | 43.6% | 21.3% |
| S3 / DEKA | 69.2% | 66.7% | 46.2% |
| T2 | 95.6% | 65.1% | 62.2% |

S3 also completed 4/6 attempts in a designated drinking configuration; the other two were aborted for safety reasons. The drinking demonstration used different control and task settings and cannot be merged with the 3D foam-ball grasping results as one experiment. Sources: [Original article and video](https://doi.org/10.1038/nature11076), [PMC full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC3640850/). Verification scope: abstract and main-text touch-grasp and drinking passages; original trajectories or supplementary video review were not downloaded (Hochberg et al., 2012, Nature).

### Collinger et al. (2013): Seven-Dimensional Anthropomorphic Arm Control

One participant with tetraplegia received two 96-channel microelectrode arrays in motor cortex and completed 13 weeks of training. Motor control included 3D end-effector translation, 3D posture, and one-dimensional grasp; upper-limb-function-related tasks were used to evaluate actual robotic control.

The study's important evidence is multi-dimensional joint control and functional evaluation. Currently only the formal abstract and a Methods summary paragraph were obtained; the full target sequence, specific success-rate definitions, and adapted-scale configurations were not verified, so unverified absolute scores are not supplemented. Sources: [Original paper](https://doi.org/10.1016/S0140-6736\(12\)61816-9); [Full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC3641862/) (Collinger et al., 2013, Lancet).

### Wodlinger et al. (2015): Ten-Dimensional Control and Object-Related Calibration

In the same participant from the aforementioned Collinger et al. study, the one-dimensional aperture was extended to four-dimensional hand-shape control, forming a ten-dimensional task with simultaneous 3D position, 3D posture, and 4D hand shape. The abstract reports control above chance and notes that calibration with objects helped hand shaping at contact.

This study cannot be viewed as independent replication of seven- or ten-dimensional effects in a second patient. Currently only the formal abstract was verified; full dimensional targets, success rates, and specific assistance configurations were not verified. Source: [Paper](https://doi.org/10.1088/1741-2560/12/1/016011) (Wodlinger et al., 2015, J Neural Eng).

### Bouton et al. (2016): Neural Control of Own Hand Function

In one participant with cervical spinal cord injury, intracortical recordings and a forearm neuromuscular electrical stimulation system enabled neural control of six wrist-hand movements, with daily tasks related to grip, manipulation, and release. The paper reported functional improvement with the system on.

This is single-case evidence of using neural decoding to control muscle-assisted movement, not evidence of spontaneous recovery of damaged neural pathways through training. Verified source: [Official Nature abstract and figure/table descriptions](https://doi.org/10.1038/nature17435); full stimulation and functional assessment configurations were not obtained (Bouton et al., 2016, Nature).

### Ajiboye et al. (2017): Multi-joint Reach and Grasp of the Own Limb

One participant with chronic cervical spinal cord injury and tetraplegia used an intracortical interface to drive muscle stimulation and a gravity-supporting articulated arm support, performing single-joint, coordinated multi-joint target acquisition, and activities-of-daily-living tasks. The abstract reports 80%–100% accuracy on virtual and actual limb point-to-point tasks; a single coffee-drinking session succeeded 11/12 times, and self-feeding was also demonstrated.

The arm support and muscle stimulation pattern provided necessary execution assistance; these control effects cannot be described as native motor recovery without a device. Replication location: original Fig. 1–4 and abstract; trial registration [NCT00912041](https://clinicaltrials.gov/study/NCT00912041). The abstract, device, and figure descriptions were verified; the latest registration status was not checked and the original system was not executed (Ajiboye et al., 2017, Lancet).

### Flesher et al. (2021): Artificial Touch and Grasp-Phase Evaluation

In one participant with tetraplegia, motor cortex recordings controlled a robot, and somatosensory cortex microstimulation provided tactile information related to gripper contact. The task used a 9-item adapted ARAT with 3 attempts per item and best score taken, total 27; an object transport task was also included.

ARAT median was 21 in 4 sessions with tactile feedback and 17 in the subsequent 4 sessions without artificial touch; median completion time for successful trials fell from 20.9 s to 10.2 s. Phase analysis reported that reduced grasp time explained most of the total time improvement. The number of successful trials did not differ significantly. Different objects were limited by gripper shape and contact capability, and the main comparison was successive sessions in this single case, so it cannot be generalized as an average gain for all users.

Replication location: Fig. 1–2, Table 1, and related main text; [Paper](https://doi.org/10.1126/science.abd0380), [Full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/). Raw data were not downloaded, all supplementary materials checked, or stimulation reproduced (Flesher et al., 2021, Science).

## Applicability Limits and Failure Conditions

- **Reachability and mechanical limits:** Hand aperture, posture, support, and contact surfaces determine whether a task is feasible.
- **Misinterpretation of degrees of freedom:** Mechanical joint count, neural output dimensionality, and the user's actual independent control ability are not equivalent.
- **Supervision distribution shift:** Contact-free calibration does not necessarily suit post-contact hand shape and grasp behavior.
- **Confusion of evaluation levels:** Contact, grasp, transport, placement, and complete functional success rates are not interchangeable.
- **Perceptual and feedback differences:** Visual, tactile, and proprioceptive information may vary with user, device, and task.
- **Insufficient attribution of assistance:** Automatic trajectories, inverse kinematics, gravity assistance, and preset grasp modes should be explicitly disclosed.
- **Selection bias and scale adaptation:** Successful-trial times, selected participants, and adapted ARAT do not represent complete clinical ability.
- **Safety and long-term use boundaries:** Functional demonstrations are not safety certification, nor do they equate to independent daily living or long-term rehabilitation efficacy.

The above limits come from task conditions and clinical measurement evidence in human object-manipulation and sensory-feedback studies (Hochberg et al., 2012, Nature; Wodlinger et al., 2015, J Neural Eng; Flesher et al., 2021, Science; Koh et al., 2006, J Rehabil Med). Mathematical expressions, phase definitions, and log fields in this note are operational compilations and constructed examples, not new empirical findings or certified safe control protocols.

## References

| In-text citation | Author / institution, year, and title | Journal / publication information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Hochberg et al., 2012, Nature) | Leigh R. Hochberg et al. Reach and grasp by people with tetraplegia using a neurally controlled robotic arm | Nature 485:372–375 | [DOI](https://doi.org/10.1038/nature11076) | Original human study | Abstract and main-text touch-grasp and drinking passages: two people, object geometry, different denominators, and safety aborts; not representative of long-term independent use. |
| (Collinger et al., 2013, Lancet) | Jennifer L. Collinger et al. High-performance neuroprosthetic control by an individual with tetraplegia | Lancet 381:557–564 | [DOI](https://doi.org/10.1016/S0140-6736\(12\)61816-9) | Original human study | Abstract and Methods summary: single case, seven dimensions, 13 weeks; full score details not obtained. |
| (Wodlinger et al., 2015, J Neural Eng) | Brian Wodlinger et al. Ten-dimensional anthropomorphic arm control in a human brain-machine interface: difficulties, solutions, and limitations | J Neural Eng 12:016011 | [DOI](https://doi.org/10.1088/1741-2560/12/1/016011) | Original human study | Abstract: same participant extended to ten dimensions, object calibration; not independent patient replication. |
| (Bouton et al., 2016, Nature) | Chad E. Bouton et al. Restoring cortical control of functional movement in a human with quadriplegia | Nature 533:247–250 | [DOI](https://doi.org/10.1038/nature17435) | Original human study | Abstract and figure descriptions: six wrist-hand movements and device-assisted function; not evidence of spontaneous recovery. |
| (Ajiboye et al., 2017, Lancet) | Abidemi Bolu Ajiboye et al. Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration | Lancet 389:1821–1830 | [DOI](https://doi.org/10.1016/S0140-6736\(17\)30601-3); [Full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC5516547/) | Original human study | Abstract and Fig. 1–4: own limb, FES, mechanical support, and functional tasks; single case. |
| (Flesher et al., 2021, Science) | Sharlene N. Flesher et al. A brain-computer interface that evokes tactile sensations improves robotic arm control | Science 372:831–836 | [DOI](https://doi.org/10.1126/science.abd0380) | Original human study | Main text and Fig. 1–2: artificial touch, adapted ARAT, and time decomposition; single case, specified configuration. |
| (Yozbatiran et al., 2008, Neurorehabil Neural Repair) | Nuray Yozbatiran, Lucy Der-Yeghiaian & Steven C. Cramer. A standardized approach to performing the action research arm test | Neurorehabil Neural Repair 22:78–90 | [DOI](https://doi.org/10.1177/1545968307305353) | Clinical measurement method | Formal abstract: standardized assessment and reliability; manual not checked item by item. |
| (Koh et al., 2006, J Rehabil Med) | Chia-Lin Koh et al. Validation of the action research arm test using item response theory in patients after stroke | J Rehabil Med 38:375–380 | [DOI](https://doi.org/10.1080/16501970600803252) | Clinical measurement validation | Abstract: 351 people, 19 items, and ordinal score interpretation; not validation of a robotic adapted scale. |
