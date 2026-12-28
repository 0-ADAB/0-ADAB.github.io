---
publish: true
aliases:
  - Virtual environment command mapping
  - BCI virtual reality control
  - Virtual reality BCI
  - Avatar control
  - VR command mapping
  - Virtual reality brain control
  - Virtual avatar control
title: Virtual Environment Command Mapping
description: Explains the semantic and spatial transformation from BCI decoding outputs to virtual scenes, avatars, navigation, and interaction actions, covering discrete/continuous control, multiple coordinate systems, events and simulation time, shared assistance, embodied feedback, and virtual-to-real transfer validation.
created: 2026-12-19T06:26:15.173Z
---

# Virtual Environment Command Mapping

> **One-sentence introduction:** Virtual environment command mapping is the method of translating BCI outputs—categories, control vectors, selection events, or neural feedback—into navigation, avatar motion, and object interaction in a virtual scene, forming a closed loop through coordinate transformation, temporal scheduling, state constraints, and perceptual feedback; success in a virtual task does not mean that a real physical actuator has equivalent control capability or safety (Leeb et al., 2007, Comput Intell Neurosci; Wang et al., 2012, J Neural Eng).

## Quick Understanding

When a user imagines moving both feet, the system may recognize this as "forward." But whether this command means moving north in the virtual world, moving in the direction the character faces, or moving along the headset's line of sight must be defined by the interaction design. If the system also changes the walking direction when the user turns their head to look around, then even when the user produces the same neural command, the resulting scene motion will differ. Similarly, a grasp command may merely trigger a pre-authored animation, or it may require real-time control of the virtual hand's position and orientation.

The virtual environment is therefore a closed-loop experimental platform of neural input, software execution, and feedback, not merely a visualization backdrop. For each action, it is necessary to specify its semantics, coordinate frame, timing, whether it is machine-assisted, the actual execution result, and how the user can cancel or correct it. Good virtual control performance can provide evidence for subsequent design, but it cannot replace the mechanical and clinical validation of real robots or human exoskeletons.

## Method Objectives and Applicability Conditions

### 1. Interface Layering

| Layer | Input → Output | Responsibility |
| --- | --- | --- |
| Neural readout | Neural features → category, probability, or vector | Provide evidence of intention |
| Command interpretation | Decoded output + current mode → action request | Specify semantics, temporal validity, and control source |
| Spatial mapping | User/view/character coordinates → world coordinates | Direction, scale, and reference origin |
| Interaction and simulation | Request + scene state → simulated motion or event | Collisions, paths, objects, and animation |
| Rendering and feedback | Simulated state → images, sound, etc. | Actual visible result, feedback latency |
| Task evaluation | Actual execution logs + goal reference → metrics | Separate neural, assistive, and scene contributions |

Inputs include raw neural output, confidence or quality, event timing, the goal/scene, the current virtual pose, non-neural inputs, and mode; outputs include the actual virtual action, event acknowledgments, trajectories, task results, and state logs. This node does not re-derive neural feature extraction or real robotic-arm dynamics. If only a two-dimensional on-screen cursor is controlled, refer to cursor mapping; if the virtual task involves text entry or selection, it must be validated together with confirmation and dwell control.

### 2. Different Applications and Information Boundaries

| Paradigm | Typical output semantics | Other information sources that must be distinguished |
| --- | --- | --- |
| MI self-paced navigation | Forward/stop, turning, continuous velocity | Known routes, path planning, automatic obstacle avoidance |
| P300/SSVEP scene selection | Target category, menu, scene operation | Visual stimulus identity, eye movements, or clicks |
| Virtual robotic arm | Pose, direction, grasp/release, or target | IK, object snapping, automatic grasping |
| Full-body avatar | Posture, locomotion, action mode | Headset, controllers, body tracking |
| Speech avatar | Audio, mouth shapes, facial expressions | Synthesis model, animation, and text priors |
| ErrP-based feedback BCI | Error/mismatch evidence | User's actual actions and adaptation strategy |

Direct control and high-level goal control are not equivalent: the details of the latter can be generated automatically by the virtual scene. If the actual head pose is used to determine the viewing direction and eye movements are used to determine the target, the resulting function is a hybrid interaction outcome and cannot be counted entirely toward the dimensions of the neural readout.

## Basic Principles

### 1. Discrete Commands, Continuous States, and Event Semantics

Let the neural model output $z_t$, mapped to $u_t=\mathcal M(z_{\le t},s_t)$, where $s_t$ is the task and interaction state. Continuous control (e.g., velocity) has duration and update semantics; discrete control (e.g., grasping, confirming, switching tools) has one-shot event semantics.

If the classifier outputs a "select" every 50 ms, this does not mean that a selection should be executed once per frame. One must distinguish entry events, hold states, releases, and new requests. For continuous motion, the validity time should be checked when reading an old command; for discrete events, there should be a unique ID and a consumption record. The absence of new evidence does not amount to the user confirming a stop, but in purely virtual tasks operations should be made predictable according to a predefined input-expiry policy, and this state should be logged.

A research command record may include `command_id, source, decoder_version, capture_time, decision_time, received_time, type, value, coordinate_frame, valid_until, quality, mode`. After processing by the actual environment, fields such as `accepted/rejected, applied_time, resulting_state, reason` are generated. This structure is an engineering suggestion, not a unified BCI protocol.

### 2. Coordinate Spaces and Direction Transformations

Use world coordinates $\{W\}$, character-local coordinates $\{A\}$, and view coordinates $\{V\}$. If $R_{WA}$ is the rotation from character to world and $p_{WA}$ is the position of the character origin in world coordinates, then

$$
p_W=R_{WA}p_A+p_{WA},\qquad d_W=R_{WA}d_A.
$$

Positions include translation, whereas direction vectors do not. If there is a unit scale $s$, length-related vectors must additionally be multiplied by the corresponding scale. Normalizing a direction removes magnitude information; if the norm of the neural output represents speed, one must not normalize unconditionally after rotation.

In homogeneous form,

$$
T_{WA}=\begin{bmatrix}R_{WA}&p_{WA}\\0&1\end{bmatrix},\qquad
T_{WV}=T_{WA}T_{AV}.
$$

The order of transformations is not interchangeable. A VR runtime may change the coordinate origin because of spatial relocalization or a change of reference space, so transformations and versions should be recorded. The official OpenXR spaces specification defines the semantics of reference spaces such as VIEW and LOCAL; VIEW is based on the head pose and is not the same as the direction of eye gaze. Different engines may differ in axis orientation, handedness, and units, so conversions must be verified with independent tests (Khronos, OpenXR, Spaces).

For example, in a purely planar model where the character yaw is $\psi$ and the local two-dimensional vector is $u=(u_x,u_y)$, one may define

$$
R(\psi)=\begin{bmatrix}\cos\psi&-\sin\psi\\\sin\psi&\cos\psi\end{bmatrix}.
$$

If $\psi=\pi/2$, the local $(1,0)$ maps to the world $(0,1)$. This is a mathematical right-handed two-dimensional coordinate convention; one cannot directly assume that a given engine's forward axis or positive yaw direction is the same.

### 3. View-relative Movement and World-fixed Movement

World-fixed mapping keeps the relationship between neural direction and scene coordinates unchanged; character-relative mapping changes with body orientation; view-relative mapping changes with the head's viewing direction. View-relative movement can increase the naturalness of some navigation tasks, yet it causes the movement direction to change when the user turns their head to look around.

If virtual motion is restricted to the horizontal plane, let the vertical unit vector be $n$ and the view forward direction be $f$; its horizontal projection is

$$
f_h=f-(n^\top f)n.
$$

A horizontal unit direction is defined only when $\|f_h\|>0$. When the view is nearly vertical, the projection approaches zero and the direction becomes sensitive to noise; virtual interaction rules such as retaining the previous valid direction, using the body orientation, or rejecting ambiguous mappings must be specified in advance. This method does not involve real-device pose control.

While the user is rotating the view, using the pose at the time the command is generated versus the pose at execution has different semantics. If command latency is large, both should be recorded and fixed in the experimental design. For reproducible research, saving only local directions without the reference coordinate frame and corresponding timestamps usually cannot uniquely reconstruct the world trajectory.

### 4. Continuous Position, Velocity, and Gain

Taking the virtual planar position $p_t$ as an example, the decoded vector $u_t$ can be transformed through gain, coordinates, and dynamic smoothing:

$$
v_{t+1}=\alpha_t v_t+(1-\alpha_t)G R_tu_t,
\qquad p_{t+1}=p_t+\Delta t_t v_{t+1}.
$$

Here it is assumed that $G$ is a gain defined in world coordinates; if the per-axis gains are defined in local coordinates, $R_t G u_t$ should be used instead. An anisotropic $G$ and a rotation generally do not commute. $\alpha_t$ can be computed from the time constant $\tau$ as $\exp(-\Delta t_t/\tau)$; if the simulation updates at every step but neural evidence arrives only intermittently, it should be made explicit when to hold and when to expire, rather than treating each rendered frame as a new neural sample.

If the output is a displacement rather than a velocity, it must not be multiplied by $\Delta t$ again; if the gain unit is virtual length/s, the real motion scale also depends on the scene units and the VR scale. Collision, path, or boundary rules may be imposed on virtual character motion; the actual trajectories resulting from these rules should be saved independently of the raw neural proposal.

### 5. Multiple Timelines in Game Engines

The real BCI sampling clock, the host monotonic clock, game simulation time, the physics update clock, and rendered display time need not agree. Unity's `Time.deltaTime` represents the frame interval and returns `fixedDeltaTime` inside `FixedUpdate`; the latter belongs to in-game time affected by timeScale. The official Input System documentation separately distinguishes dynamic, fixed, and manual input processing; each rendered frame may contain zero, one, or multiple fixed updates (Unity, 6000.0, Time; Unity, Input System 1.13, Settings; Unity, Input System 1.12, Fixed timing).

This yields several important constraints:

- Real data freshness and experimental response time should be based on an explicit real-time domain, not on a game clock that may be paused or slowed.
- Continuous velocity should be integrated over the simulation step; one-shot actions are consumed only once and must not be executed repeatedly across multiple fixed updates.
- When rendering and physics simulation are not synchronized, the on-screen state may be an interpolated state and not necessarily the current physical state.
- A fixed simulation step does not mean that the operating system actually invokes it at fixed intervals, so hard real-time behavior cannot be claimed on that basis.

Let the actual arrival of a neural event be $t_a$, application processing be $t_c$, simulation application be $t_p$, and actual display be $t_d$. The measured latency to display is $t_d-t_a$; computing from the true intention or the onset of the neural window requires a separate starting point. Recording the timestamp of each layer is more informative than recording only "game FPS."

### 6. Event Queues, Holding, and Reconnection

Suppose there is a timestamped command sequence $(u_k,t_k)$. For a valid continuous state, zero-order hold between two updates can be written as $u(t)=u_k$, $t_k\le t<t_{k+1}$. However, when a new command does not arrive as expected, the old state must not be held indefinitely. Virtual tasks can set their own age budgets, expiry states, and cancellation rules, with concrete values derived from the task and user trials.

Discrete events are deduplicated by unique ID and sequence number, and continuous states can select the latest valid value according to time and version. Out-of-order arrival does not mean that an older value may overwrite a newer state; restarts, scene switches, or character replacement may also invalidate object IDs and command semantics. For cross-thread reception, data-acquisition callbacks should preferably be separated from engine application actions and passed through bounded queues or snapshots; thread safety depends on the actual SDK. Record queue overflows and discard reasons, and do not hide latency.

### 7. Scene Interaction, Object Selection, and State Machines

Virtual objects can be selected via ray casting, spatial overlap, collision, or target ID. If the ray originates from the head or eye movements while the BCI provides only confirmation, the different roles of the two inputs must be reported. With multiple candidate objects, occlusion, distance, priority, and ambiguity handling must be defined. Automatic snapping, automatic positioning, or automatic grasping can improve completion rates but alters the requirements for independent user control.

Actions such as grasping, carrying, and placing can be described by a finite state machine, for example distinguishing `free`, `selected`, `holding`, and `released` in the virtual log. State transitions should be based on actual engine events; the start of an animation does not mean that the object has already been attached, and receipt of a grasp command does not mean that grasping succeeded. Command issuance, collision/hit, animation, and task completion should be recorded separately.

For avatar motion, pre-authored animations, skeletal IK, or physics simulation may be used. A pre-authored walking animation represents only visual appearance and does not mean that the BCI output a complete gait trajectory; automatic lip-sync likewise does not mean that the neural model predicted every facial joint.

### 8. Shared-Autonomy Navigation and Goal Information

High-level navigation can combine the user command $u_t$ with an autonomous proposal $a_t$:

$$
v_t=(1-\alpha_t)u_t+\alpha_t a_t,\qquad 0\le\alpha_t\le1.
$$

This is a simplified blending in a control space with consistent units. If the machine plans the path or automatically avoids virtual obstacles, the user needs only to express a direction or goal, which may substantially improve task completion. Machine-known information should be written into the evaluation protocol: whether the system knows the correct goal, whether there is a preset route, whether only forward or stop is allowed, and whether turning is automatic.

If the user wants to change the goal or take a detour while the assistive policy insists on the original goal, successfully reaching the old goal may still be an interaction failure. Design independent goal-change and cancellation tasks to evaluate which degrees of freedom the user can truly control. High-level goal prompting and direct motion decoding should be compared under the same information conditions; otherwise the results reflect only the performance of the complete system.

### 9. Embodiment, Visual Feedback, and ErrP

Body ownership, sense of agency, and spatial presence with respect to a virtual avatar are distinct experiential constructs. Mapping distortion, movement latency, and incongruence with vision/proprioception may affect these experiences. ErrP can serve as neural evidence of erroneous or mismatched feedback, but it is not a direct readout of every kind of subjective discomfort or intention error.

Iwane et al. (2024) recorded EEG from 37 participants under different conditions of avatar movement distortion to study ErrP-based human–avatar mapping adaptation, adjusting the mapping in a closed loop with reinforcement learning. Their results support the direction of using implicit feedback for mapping adjustment; this is not a purely brain-controlled navigation experiment in which all virtual actions are driven by EEG, nor does it prove that user confirmation or subjective evaluation is unnecessary. The respective sources of the distortion imposed by the system, the user's actual movements, and the EEG decoding should be recorded.

Visual stimuli, eye movements, and head movements may influence the EEG, especially in free VR navigation. If the classifier recognizes that the character is moving through movement artifacts rather than through user intention, offline accuracy may be inflated. Non-neural inputs, movement, and feedback should be recorded synchronously, and appropriate negative controls performed.

### 10. Virtual-to-Real Transfer

Let the virtual state transition be $x_{t+1}=F_{\rm sim}(x_t,u_t)$ and that of the real device be $x_{t+1}=F_{\rm real}(x_t,u_t,d_t)$. Even with the same neural decoder and command dictionary, the dynamics, feedback, latency, noise, actuation limits, and task risk may still differ. A collision-free path in simulation cannot prove that the real environment is collision-free, and the fact that virtual objects can be reset precisely does not mean that actual mechanical equipment can be safely reset.

Transfer requires independent verification of coordinates and scale, latency, actual reachability, action modes, perceptual uncertainty, and failure responses. Devices suitable for human wear or contact additionally require professional assessment and independent safety mechanisms. The examples in this node operate only on numerical simulation and do not provide interfaces for driving real devices.

## Implementation Workflow and Key Parameters

### 1. Setting Up a Virtual Interaction Experiment

1. Define the task, scene objectives, user-controlled dimensions, and scope of machine assistance, distinguishing known from unknown goals.
2. Fix the decoding interface, event semantics, reference coordinates, units, and time domain; save non-neural inputs.
3. Implement virtual action mapping, candidate confirmation, state machines, and actual execution acknowledgments.
4. Test frame-rate changes, pauses, coordinate rotations, collisions, and duplicate events under synthetic inputs.
5. When interfacing with real-time neural streams, record acquisition, arrival, decoding, application, simulation, and display times.
6. Tune gain, smoothing, confirmation, and assistance policies in development sessions, and validate task performance in independent sessions.
7. Record actual trajectories, all failures, user feedback, and scene versions; if transferring to real devices, conduct separate professional acceptance testing.

### 2. Key Parameters

| Parameter | Meaning | What to verify |
| --- | --- | --- |
| frame / transform | Reference space and transformations | World, character, view, and origin |
| command type | Continuous velocity or discrete event | Hold, release, repetition, and cancellation |
| gain / smoothing | Motion scale and dynamics | Time step, units, direction |
| update mode | Input, simulation, and rendering scheduling | Real time vs. game time |
| data age / queue | Freshness and buffering | Pause, loss, reconnection |
| target and hit-test | Selection and object identity | Occlusion, overlap, confirmation |
| assistance | Automatic pathing, animation, grasping | Information scope, user autonomy |
| scene / model version | Reproducible state | Scene, objects, random seed, model |

### 3. Hardware-Free Two-Dimensional Worked Example

```python
import numpy as np

def virtual_step(pos, local_vel, yaw, dt):
    R = np.array([[np.cos(yaw), -np.sin(yaw)],
                  [np.sin(yaw),  np.cos(yaw)]])
    return np.asarray(pos) + dt * (R @ np.asarray(local_vel))

p = virtual_step([0., 0.], [1., 0.], np.pi/2, 0.1)
assert np.allclose(p, [0., 0.1])
```

This example demonstrates only two-dimensional rotation and numerical integration; it does not handle networking, collisions, tracking, queues, or a real engine. It cannot serve as an axis-definition reference for Unity/OpenXR or as a program for an actual actuator. Tests should additionally include identical integration results across different frame intervals, coordinate relocalization, and duplicate consumption of one-shot events.

## Performance Evaluation and Quality Control

### 1. Evaluate Neural and Virtual Tasks Separately

At the neural layer, report categorical/continuous outputs, non-control false positives, and valid data coverage; at the command layer, report action-event hits, rejections, expirations, duplicates, and target errors; at the scene layer, report completion rates, trajectories, collisions, and actual feedback. Virtual automation may prevent erroneous commands from producing visible actions, so neural accuracy cannot be inferred from task success rates alone.

For navigation tasks, the path length is $L=\sum_i\|p_i-p_{i-1}\|$, and one may report the ratio of the actual endpoint's straight-line displacement to the path length; if the reference path requires obstacle avoidance, the feasible shortest path in the same scene can be used as the baseline, with the handling of failed tasks stated. Also report target docking error, out-of-bounds events, timeouts, wrong targets, and the number of automatic assistance interventions.

### 2. Timing and Causal Verification

Measure the latency from command to actual display and from expression proxy to display, reporting the median, P95/P99, and failures separately; check the simulation step, dropped rendering frames, buffering, and input expiry. For precise studies of visual ERPs or SSVEP, a true display reference may be used instead of substituting engine call time for physical presentation. Reconstructing the path post hoc according to the final goal is not an online causal reproduction.

### 3. Experience and Independent Controls

Record presence, sense of agency, body ownership, workload, and VR discomfort. Use accessible assessment methods suited to the population, and specify the scales and task conditions. Virtual environments are not zero-risk: visual discomfort, headset occlusion, and real body movements still require appropriate experimental supervision.

Controlled experiments should separately compare BCI-only, hybrid input, shared autonomy, and an appropriate non-neural baseline; for ErrP adaptation, compare conditions with and without feedback and with and without mapping distortion. Record genuine user goal changes and voluntary cancellations to avoid overestimating autonomy in tasks that succeed only along a preset route.

## Relationship to Brain–Computer Interfaces

Virtual environments can be used for training, calibration, performance evaluation, and closed-loop neurofeedback. They support studying navigation, arm movement, avatar embodiment, and complex interaction at relatively low physical risk, and they allow controlled scene states to be recorded clearly. They can also serve as an early simulation platform for robotic arms, exoskeletons, and other systems, but virtual tasks, real motor control, and clinical function must be distinguished. Adaptive algorithms may exploit environmental information to improve performance; the contribution of neural signals still requires independent ablation and validation of effective timing.

## Representative Studies and Reproduction Information

### 1. Single-Subject Asynchronous Virtual Wheelchair

Leeb et al. (2007) had a single participant with tetraplegia due to SCI control a virtual wheelchair using beta activity generated by foot motor imagery, advancing along a virtual street and stopping at the avatar's position. The abstract reports an average performance of about 90% on the tested asynchronous task, with a maximum of 100% in a single run. This result depends on a single subject and a specified virtual task and does not represent arbitrary three-dimensional navigation, real wheelchair control, or error-free initiation. Verified against the PubMed abstract (Leeb et al., 2007, Comput Intell Neurosci).

Scherer et al. (2008) further investigated self-paced navigation through virtual worlds. Their motivation was to shift communication timing from machine prompting to user-determined pacing. This round verified the formal bibliographic identity and the beginning of the abstract; opening the full text was limited by browser verification, so navigation results and task parameters were not added (Scherer et al., 2008, IEEE TBME).

### 2. Virtual Walking and Stopping

Wang et al. (2012) studied eight healthy individuals and one participant with SCI who, after 10 min of training, used kinesthetic motor imagery of walking to control an avatar's linear walking and stopping. Across 45 online sessions, the mean number of successful stops was 8.5±1.1 (out of 10), the completion time was 303±53 s versus a theoretical perfect time of 211 s, and 44/45 sessions differed significantly from a random walk. The offline mean accuracy was 77.2±11.0%. The study demonstrates self-paced control of a specified one-dimensional walking task, which is not equivalent to free three-dimensional walking or real lower-limb rehabilitation. Verified against the IOP and PubMed abstracts (Wang et al., 2012, J Neural Eng).

### 3. Embodied Error Feedback

Iwane et al. (2024) collected EEG from 37 participants under different magnitudes of avatar reaching distortion and investigated ErrP and closed-loop reinforcement-learning adaptation. The abstract reports the generalization of a non-individualized decoder to new users and mapping adjustment. This round did not obtain the complete numerical values or raw experimental data, so "plug-and-play" is not described as requiring no setup whatsoever for all new users, and no unverified accuracy figures are inserted (Iwane et al., 2024, J Neural Eng).

### 4. Speech and Facial Avatar

Metzger et al. (2023) used cortical surface recordings to achieve text, speech, and virtual facial movement output, demonstrating speech-related orofacial movements and non-verbal communicative actions in a single participant with severe paralysis. This study is direct BCI evidence for facial avatar output, unlike navigation; its text rate cannot be interpreted as a skeletal-animation frame rate or as facial movement precision. Verified against the formal abstract (Metzger et al., 2023, Nature).

### 5. Interfaces for Reproduction

The OpenXR reference space definitions and Unity's input and time documentation provide inspectable software semantics, but they are not performance experiments with brain-controlled devices. Reproduction requires fixing the runtime, engine, input system, headset and scene configuration, random seed, neural model, mapping version, and real-time logs. No actual Unity/OpenXR project or participant experiment was run.

## Applicability Limitations and Failure Conditions

- Errors in coordinate handedness, origin, scale, and pose timing will change the execution direction of an otherwise correct neural command.
- Confusing continuous states with one-shot events causes repeated actions; inconsistency between simulation pauses and the real clock can cause old commands to be applied incorrectly.
- Automatic pathing, animation, and perceptual assistance change the informational conditions of the task; system task success does not equal pure neural control capability.
- VR feedback, eye movements, and head movements may become confounders in neural classification; ErrP cannot replace confirmation of the user's true intention.
- Correctness in virtual simulation does not prove the safety, mechanical stability, or clinical efficacy of real actuators.
- This round did not reproduce any real engine, device, or user study; the example provides only mathematical verification, and the experimental literature was verified only up to the abstracts.

## References

| In-text citation | Author/Institution, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| Leeb et al., 2007, Comput Intell Neurosci | Leeb R et al. Self-paced (asynchronous) BCI control of a wheelchair in virtual environments: a case study with a tetraplegic. | 2007:79642 | https://doi.org/10.1155/2007/79642 | Single-case human study | PubMed abstract; specified virtual navigation task |
| Scherer et al., 2008, IEEE TBME | Scherer R et al. Toward self-paced brain-computer communication: navigation through virtual worlds. | 55:675–682 | https://doi.org/10.1109/TBME.2007.903709 | Original research | Formal bibliographic identity and abstract excerpt; full-text access restricted |
| Wang et al., 2012, J Neural Eng | Wang PT, King CE, Chui LA, Do AH, Nenadic Z. Self-paced brain–computer interface control of ambulation in a virtual reality environment. | 9:056016 | https://doi.org/10.1088/1741-2560/9/5/056016 | Online human study | Formal abstract; nine participants, 45 sessions, linear virtual walking |
| Iwane et al., 2024, J Neural Eng | Iwane F et al. Customizing the human-avatar mapping based on EEG error related potentials. | 21(2) | https://doi.org/10.1088/1741-2552/ad2c02 | Human mapping and feedback study | PubMed abstract; 37 participants, ErrP adaptation |
| Metzger et al., 2023, Nature | Metzger SL et al. A high-performance neuroprosthesis for speech decoding and avatar control. | 620:1037–1046 | https://doi.org/10.1038/s41586-023-06443-4 | Human neuroprosthesis study | Formal abstract; facial avatar and multimodal output |
| Khronos, OpenXR, Spaces | Khronos Group. OpenXR specification source: Spaces. | Official specification source; main branch, verified 2026-12-08 | https://github.com/KhronosGroup/OpenXR-Docs/blob/main/specification/sources/chapters/spaces.adoc | Official specification source | VIEW/LOCAL definitions; main is not a fixed release version |
| Unity, 6000.0, Time | Unity. Time.deltaTime; Time.fixedDeltaTime. | Unity 6000.0 official API | https://docs.unity.com/en-us/engine/6000.0/script-reference/unityengine/time/fixeddeltatime | Official documentation | Game time and fixed updates; accompanying deltaTime API |
| Unity, Input System 1.13, Settings | Unity. Input settings. | Input System 1.13.1 | https://docs.unity.cn/Packages/com.unity.inputsystem%401.13/manual/Settings.html | Official documentation | Dynamic, fixed, and manual updates |
| Unity, Input System 1.12, Fixed timing | Unity. Optimize for fixed-timestep or physics-based scenarios. | Input System 1.12.0 | https://docs.unity.cn/Packages/com.unity.inputsystem%401.12/manual/timing-optimize-fixed-update.html | Official documentation | Fixed simulation step differs from actual scheduling |
