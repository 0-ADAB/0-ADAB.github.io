---
publish: true
aliases:
  - Robot arm inverse kinematics
  - BCI robot arm command mapping
  - Inverse kinematics
  - IK
  - Jacobian inverse kinematics
  - Robotic arm kinematics
  - Brain-controlled robotic arm command mapping
title: Robotic Arm Inverse Kinematics and BCI Command Mapping
description: Explains mapping of continuous and discrete BCI commands to robot task space and joint space, coordinate transformations, analytical and numerical inverse kinematics, singularities, redundancy, constrained solving, and human closed-loop evidence.
created: 2026-12-19T06:26:15.160Z
---

# Robotic Arm Inverse Kinematics and BCI Command Mapping

> **One-sentence summary:** Robotic arm inverse kinematics and BCI command mapping convert neurally decoded directions, end-effector poses, velocities, or high-level goals into joint motions permitted by robot kinematics, and achieve functional operation through constraints, feedback, and layered execution; the existence of a kinematic solution, successful numerical solving, and real-device safety are three distinct conditions (Lynch & Park, 2017, Modern Robotics; Hochberg et al., 2012, Nature).

## Quick Understanding

A user wants the robotic arm's hand to move forward. The neural interface may provide only a three-dimensional direction and speed, while the robot has multiple shoulder, elbow, and wrist joints. Moving the end effector forward does not mean all joints rotate forward. Inverse kinematics determines suitable joint configurations or velocities from the desired end-effector state. In many postures, the same end-effector position can be achieved with different elbow positions; near certain positions, the required joint changes may be very large, or end-effector motion in the specified direction may be impossible.

From BCI output to an actual robot, coordinate systems, task modes, command freshness, workspace, collisions, and device state also need management. Inverse kinematics solves only geometric motion relationships; it neither automatically identifies which object the user wants to grasp, nor directly generates legal motor torques, nor guarantees that the robot avoids the human body. This node discusses general mathematical methods and research architectures, with examples limited to mathematical simulations without humans or hardware.

## Method Objectives and Applicable Conditions

### 1. Inputs, Outputs, and Control Layers

| Level | Input → Output | Responsibility and Boundaries |
| --- | --- | --- |
| Neural decoding | Neural features → continuous vector, class, or goal | Estimates user commands |
| Command semantic mapping | Decoded output, task state → target pose/velocity/action | Defines control coordinates and modes |
| Goal inference and autonomous assistance | User commands, environment → candidate goals and reference trajectories | Not equal to true user intention |
| Inverse kinematics | Desired end-effector motion, current joint state → joint configuration/velocity | Satisfies geometric relations and selected constraints |
| Trajectory and low-level control | Reference motion → actuation requests | Actual velocity, acceleration, force, and dynamic limits |
| Device feedback and protection | True state, environment, faults → acceptance or safety handling | Independent risk control |

(Lynch & Park, 2017, Modern Robotics; Downey et al., 2016, J Neuroeng Rehabil)

Inverse kinematics (IK) differs from inverse dynamics. The former solves for motion coordinates; the latter estimates required forces or torques from motion and dynamic parameters. Motion planning addresses the full path from start to goal and obstacles. A goal pose being reachable does not mean the straight-line path to it from the current state is collision-free, nor that executable solutions satisfying dynamic limits exist in all postures.

### 2. Representation of Neural Commands

| BCI Output | Mapped Object | Main Requirements |
| --- | --- | --- |
| Discrete direction | Fixed-coordinate direction or short-duration motion request | Explicit step size, mode, and stop semantics |
| 2D/3D velocity | End-effector translational velocity | Coordinates, gain, actual time step |
| Six-dimensional twist | Translational and angular velocity | Direction representation, units, and reference frame |
| Target pose | Position and orientation goal | IK, reachability, and path planning |
| Hand shape/grasp | Grasp state or low-dimensional hand synergies | Matching with arm position, contact, and object |
| High-level goal | Object selection, transport, placement request | Perception, planning, confirmation, and autonomy |

Joint degrees of freedom, end-effector task-space degrees of freedom, independently neurally controlled dimensions, and final assisted-system function counts are different metrics. For example, three-dimensional position, three-dimensional orientation, and one-dimensional grasp form seven-dimensional task control, which does not imply that only seven physical motors exist, nor that the user can independently control every joint unconditionally.

The three-dimensional reach-and-grasp study by Hochberg et al., the seven-dimensional neuroprosthesis study by Collinger et al., and the ten-dimensional control study by Wodlinger et al. provide human evidence at different output dimensionalities, but the performance of these complete systems cannot be attributed to a single IK algorithm (Hochberg et al., 2012, Nature; Collinger et al., 2013, Lancet; Wodlinger et al., 2015, J Neural Eng).

## Basic Principles

### 1. Forward Kinematics and Coordinate Transformations

Let $q=(q_1,\ldots,q_n)^\top$ be the joint configuration. Revolute joints are usually expressed in rad and prismatic joints in m. Taking robot base frame $\{B\}$ and end-effector frame $\{E\}$ as an example, the homogeneous transform

$$
{}^BT_E(q)=
\begin{bmatrix}R(q)&p(q)\\0_{1\times3}&1\end{bmatrix}
\in SE(3).
$$

Here $R\in SO(3)$ is a rotation matrix satisfying $R^\top R=I,\det R=1$, and $p$ is the end-effector position. For a serial open chain, forward kinematics is obtained by multiplying the joint transforms in order according to the chosen convention; the product of exponentials representation can also be used.

If the camera or BCI display frame is $\{C\}$, transforming a target point into the robot base requires

$$
{}^Bp={}^BR_C\,{}^Cp+{}^Bt_C.
$$

Directions and free vectors use only rotation and appropriate scaling, without directly adding positional translation. For a full six-dimensional twist, the appropriate adjoint transformation should be used according to the chosen spatial/body twist definition and reference point. If $V=(\omega,v)$ ordering is used and $\hat V$ is the corresponding $se(3)$ matrix, then

$$
\widehat{\operatorname{Ad}_T V}=T\hat V T^{-1}.
$$

The meaning of specific components depends on which coordinate origin the twist's rigid-body velocity is based at. One must not simply swap coordinate axes and claim that full pose/velocity calibration is complete. The origins and axis directions of vision, robot base, tool center point (TCP), display, and user frames must all be explicit (Lynch & Park, 2017, Modern Robotics).

### 2. Existence and Multiple Solutions of the IK Problem

Pose IK solves

$$
{}^BT_E(q)={}^BT_{E,d}.
$$

A position-only task can reduce to $f_p(q)=p_d$. Depending on robot structure, goal, and constraints, there may be a unique solution, finitely many solutions, infinitely many solutions, or no solution. Redundant robots may have a continuum of solutions for a low-dimensional task; non-redundant robots may still have multiple configuration branches. Different joint solutions not only change posture but may also affect distance to the human body, subsequent operability, and obstacle risk.

Failure of a solver to converge does not prove that the goal is absolutely unreachable, nor does a numerical solver reporting success prove path safety. Analytical solutions apply to specific structures; numerical solutions depend on initial values, termination criteria, and local models. Near workspace boundaries, actual geometry, tool offsets, and joint limits especially need checking.

### 3. Analytical Example: Planar Two-Link Arm

As a purely mathematical model, consider two revolute joints with link lengths $l_1,l_2>0$ and end-effector position

$$
x=l_1\cos q_1+l_2\cos(q_1+q_2),
$$

$$
y=l_1\sin q_1+l_2\sin(q_1+q_2).
$$

By the law of cosines,

$$
c_2=\frac{x^2+y^2-l_1^2-l_2^2}{2l_1l_2}.
$$

If $|c_2|\le1$, two configuration branches can be written:

$$
q_2=\operatorname{atan2}(\pm\sqrt{1-c_2^2},c_2),
$$

$$
q_1=\operatorname{atan2}(y,x)
-\operatorname{atan2}(l_2\sin q_2,l_1+l_2\cos q_2).
$$

Reachable distances satisfy $|l_1-l_2|\le\sqrt{x^2+y^2}\le l_1+l_2$, without joint limits. At full extension or folding the two branches merge; if $l_1=l_2$ and the target is at the origin, $q_1$ is not unique, and the ordinary atan2 branch formula requires special handling.

This example shows that the target does not necessarily determine a unique joint configuration, and jumps between IK branches may make a continuous target trajectory correspond to a discontinuous joint trajectory. Choosing the branch close to the previous configuration and satisfying limits is one engineering design, not necessarily optimal in all scenarios.

### 4. Jacobian and Differential Inverse Kinematics

For position tasks, $J_p(q)=\partial f_p/\partial q$. Near a fixed configuration, the first-order motion relation is

$$
\dot p=J_p(q)\dot q,\qquad
\Delta p\approx J_p(q)\Delta q.
$$

For spatial or body twists, $\mathcal V=J(q)\dot q$ can likewise be used, but $J$ must correspond to the same twist coordinates and component ordering. If $J$ is an invertible square matrix, formally $\dot q=J^{-1}\mathcal V_d$; practical computation generally avoids explicit inversion.

For the planar two-link arm, the position Jacobian above is

$$
J=
\begin{bmatrix}
-l_1\sin q_1-l_2\sin(q_1+q_2)&-l_2\sin(q_1+q_2)\\
l_1\cos q_1+l_2\cos(q_1+q_2)&l_2\cos(q_1+q_2)
\end{bmatrix}.
$$

Its determinant is $l_1l_2\sin q_2$, and the matrix is singular when $q_2=0$ or $\pi$ (mod $2\pi$), so the end effector locally cannot produce arbitrary two-dimensional velocity. Singularity is a kinematic property of the configuration and task, not an error of the neural decoder. Even if the decoded direction is perfectly correct, it may be impossible to realize as intended.

### 5. Moore–Penrose Pseudoinverse

When task dimension $m$ differs from joint number $n$, or the matrix is rank-deficient, use the SVD

$$
J=U\Sigma V^\top,\quad
J^\dagger=V\Sigma^\dagger U^\top,
$$

where nonzero singular values $\sigma_i$ are replaced by $1/\sigma_i$ in $\Sigma^\dagger$, and zeros remain zero. The minimum-norm least-squares solution is

$$
\dot q=J^\dagger \mathcal V_d.
$$

If the desired velocity lies outside the column space of $J$, this solution can only minimize the squared residual and cannot realize the original goal. The achieved task velocity is $JJ^\dagger\mathcal V_d$. When $J$ has full row rank and $m\le n$, $J^\dagger=J^\top(JJ^\top)^{-1}$; when it has full column rank, the other form can be used. Near singularity, reciprocals of small $\sigma_i$ amplify noise and numerical error.

For the same Jacobian, if the neural velocity error covariance is $\Sigma_u$ and constraints, configuration changes, and feedback are ignored, the joint-velocity error covariance is approximately

$$
\Sigma_{\dot q}=J^\dagger\Sigma_u(J^\dagger)^\top.
$$

Thus low-signal-to-noise neural commands may be amplified near singular configurations; simply increasing BCI gain may also worsen the problem.

### 6. Damped Least Squares (DLS) and Singularity Robustness

DLS reduces sensitivity to singularities by trading off task residual against joint-velocity norm:

$$
\dot q_\lambda=\arg\min_{\dot q}
\big(\|J\dot q-\mathcal V_d\|_2^2+
\lambda^2\|\dot q\|_2^2\big).
$$

For $\lambda>0$, the solution is

$$
\dot q_\lambda=(J^\top J+\lambda^2I)^{-1}J^\top\mathcal V_d
=J^\top(JJ^\top+\lambda^2I)^{-1}\mathcal V_d.
$$

Along SVD directions, the amplification factor changes from $1/\sigma_i$ to $\sigma_i/(\sigma_i^2+\lambda^2)$. Its maximum is $1/(2\lambda)$, obtained by differentiating with respect to $\sigma$; motion along small singular values gradually attenuates instead of being amplified without bound. This lowers noise amplification but increases task-tracking residual. Wampler and Nakamura–Hanafusa respectively proposed related damping and singularity-robust IK schemes in 1986, providing the classical basis for this technique (Wampler, 1986, IEEE TSMC; Nakamura & Hanafusa, 1986, J Dyn Syst Meas Control).

Translational and rotational residuals with different units cannot be added directly without weights. A weighted form can be written

$$
\min_{\dot q}\|J\dot q-\mathcal V_d\|_{W_x}^2+
\lambda^2\|\dot q\|_{W_q}^2.
$$

$W_x,W_q$ must be defined according to task units and purpose; when $W_q$ is positive definite and $\lambda>0$, the quadratic objective is strictly convex. Damping parameter values depend on Jacobian scale and weights and cannot be compared directly across robots. DLS is only soft regularization and does not automatically satisfy physical joint-velocity, collision, or force limits.

### 7. Redundant Degrees of Freedom and Null Space

In an unconstrained linear differential model, if $\dot q_0=J^\dagger\mathcal V_d$, then

$$
\dot q=J^\dagger\mathcal V_d+(I-J^\dagger J)w
$$

gives other solutions with the same minimum-square task velocity; when the target velocity is reachable, the second term does not change that instantaneous task velocity. $w$ can represent secondary preferences such as reducing joint deviation or improving configuration. If DLS replaces the pseudoinverse, $I-J_\lambda^\dagger J$ is generally no longer an exact null-space projection, and secondary actions may alter the primary task. Finite step sizes, configuration changes, and dynamics also affect null-space properties.

A classical matrix measure of manipulability is $m(q)=\sqrt{\det(JJ^\top)}$, applicable to a specified task Jacobian; it approaches zero near rank deficiency. This metric is affected by coordinate scaling, task dimension, and chosen units; it cannot compare unnormalized different robots or tasks and does not indicate safety distance from the human body.

### 8. Numerical Pose IK and Orientation Error

General nonlinear IK can be solved iteratively from local error:

$$
q_{k+1}=q_k+\eta J(q_k)^\dagger e_k.
$$

$\eta$ is the numerical step size, and $e_k$ must be defined in the same local coordinates as the Jacobian used. For a full pose, the body error can be written as the $se(3)$ matrix logarithm of

$$
\widehat e_k=\log\big(T(q_k)^{-1}T_d\big),
$$

converted into a six-dimensional twist-type error and paired with the body Jacobian. This form is a local geometric expression of Newton-type IK; when the rotation is near $\pi$, the logarithm map has branch and numerical sensitivity issues. Directly subtracting Euler angles element by element may encounter angle jumps and singularities; quaternions also must handle $q$ and $-q$ representing the same rotation. Do not confuse orientation error with joint-angle variables using the same letter.

Chapter 6 of Lynch and Park's Modern Robotics covers analytical and numerical IK, Newton–Raphson, and homogeneous pose representations. This node uses that textbook as a mathematical source and does not infer the performance of any specific BCI system from it (Lynch & Park, 2017, Modern Robotics).

### 9. Constrained IK, Trajectories, and Risk Boundaries

A general constrained solve can be written as

$$
\min_{\dot q\in\mathcal U(q,x)}
\|J(q)\dot q-\mathcal V_d\|_{W_x}^2+
\lambda^2\|\dot q\|_{W_q}^2.
$$

$\mathcal U(q,x)$ denotes the engineering-validated feasible set at the current state. It may reflect joint, velocity, acceleration, obstacle, and tool constraints; specific boundaries depend on the device, environment, and risk analysis. This expression illustrates the difference between constraints and soft regularization and does not constitute a directly deployable collision-protection program.

If the goal is infeasible, the solver status and residual should be reported explicitly and handled according to pre-specified interaction and device policies. Forcing iterations on an infeasible goal, abruptly switching solution branches, or continuing stale commands may cause unexpected motion. For real robotic arms, geometric feasibility must also be verified together with full trajectories, dynamics, loads, contacts, device state, and actual safety functions. Independent protection should not be replaced by neural classifier confidence.

### 10. BCI Command Mapping and Shared Assistance

At high level, neural output can be written $u_t=D_\theta(z_{\le t})$, with reference task velocity $\mathcal V_d=\mathcal M(u_t,s_t)$, where $s_t$ is mode and task state. Continuous velocity requires explicit base or end-effector coordinates, sign conventions, gain, and actual time interval; discrete directions require definitions of new requests, cancellation, and mode switching. Non-control states, input failure, and normal zero velocity should have distinct logging semantics.

The user's target pose $\hat T_d$ can be expressed directly by the BCI or completed by autonomous perception and planning. In the latter case, autonomous proposals, raw neural commands, and actual joint actions should be retained. Downey et al. used a vision system to identify objects and candidate stable grasp regions in two tetraplegic participants and provided end-effector positioning assistance during approach; this success-rate improvement does not prove that users gained more independent neural control dimensions, nor that the IK algorithm used is universally superior to other solvers (Downey et al., 2016, J Neuroeng Rehabil).

Hybrid EEG–EOG, SSVEP, or MI systems can also achieve multidimensional functional operation through discrete commands and autonomous machine planning. The asynchronous hybrid BCI of Zhou et al. used SSVEP and blink EOG to provide 15 commands, with machine vision handling fine grasping; EOG here is not EEG control information and must be distinguished when reporting control sources (Zhou et al., 2023, IEEE TNSRE).

## Implementation Workflow and Key Parameters

### 1. Design and Acceptance Workflow

1. Define the task, user-controlled dimensions, goal expression, modes, and responsibilities of autonomous assistance.
2. Verify robot structure, tool coordinates, encoders, and perception coordinates; test forward kinematics through independent calibration.
3. Specify units, directions, timing, and availability of position, velocity, orientation, or grasp requests.
4. Test analytical/numerical solutions, singularities, different initial values, branches, unreachability, and residuals in purely mathematical simulation.
5. Select constraints, solver, and trajectory layers according to the robot and task; have a qualified team independently establish actual safety protection.
6. Verify actual command-to-motion latency, execution feedback, and exception handling on compliant testbeds and within authorized procedures.
7. In independent human studies, evaluate decoding, mapping, solving, actual motion, and user task ability separately; retain the contribution of machine assistance.

### 2. Parameter Table

| Parameter | Meaning | Verification Conditions |
| --- | --- | --- |
| $T(q),J(q)$ | Forward kinematics and Jacobian | Robot model, coordinates, and tool calibration |
| Task dimensions | Position, orientation, hand shape, or goal | Actual dimensions controlled by the user |
| Gain and frame | Neural output scale and reference frame | Units, directions, feedback, and latency |
| $\sigma_{\min}$ | Minimum singular value or rank | Task scaling, numerical tolerance |
| $\lambda,W_x,W_q$ | DLS damping and weights | Trade-off between residual and joint norm |
| Initial state | Iteration initial value/solution branch | Continuity, reachability |
| Solver tolerance | Numerical stopping criteria | Position and rotation defined separately |
| Constraints | Feasible states and execution limits | Device risk analysis, not general hyperparameters |
| Feedback timestamps | Freshness of state and commands | Actual sampling and execution times |

### 3. Non-Human Mathematical Example

```python
import numpy as np

# Dimensionless two-link model; verifies mathematics only, not connected to mechanical equipment
l1 = l2 = 1.0
q1, q2 = 0.3, 0.01
J = np.array([
    [-l1*np.sin(q1)-l2*np.sin(q1+q2), -l2*np.sin(q1+q2)],
    [ l1*np.cos(q1)+l2*np.cos(q1+q2),  l2*np.cos(q1+q2)]
])
v = np.array([1.0, 0.0])
U, s, Vt = np.linalg.svd(J)
dq_pinv = np.linalg.pinv(J) @ v
lam = 0.1
dq_dls = J.T @ np.linalg.solve(J@J.T + lam**2*np.eye(2), v)
for name, dq in [("pinv", dq_pinv), ("dls", dq_dls)]:
    print(name, "norm", np.linalg.norm(dq),
          "residual", np.linalg.norm(J@dq-v))
```

The lengths, vectors, and damping in this example are teaching values and cannot be used for real devices. The aim is to show the norm–residual trade-off of the pseudoinverse and DLS near singular configurations. Complete IK requires combining target pose, iteration, actual models, constraints, and safety systems.

## Performance Evaluation and Quality Control

### 1. Kinematic and Numerical Validation

- Generate end-effector poses from known joint configurations, then solve IK and reconstruct by forward kinematics; compare poses rather than requiring identical joint solutions.
- Check directional derivatives of the position Jacobian by finite differences; the orientation Jacobian should use a consistent local twist definition.
- Record singular values, condition numbers, iteration counts, convergence and failure reasons, initial-value sensitivity, and task residual.
- Report unreachable, near-singular, branch-merging, and joint-limit cases separately; failures cannot be ignored while counting only successful solutions.

Position error can be defined as $e_p=\|p_d-p(q)\|$; orientation angle error can use

$$
e_R=\arccos\left(\operatorname{clip}\left[
\frac{\operatorname{tr}(R_d^\top R)-1}{2},-1,1\right]\right).
$$

Report them in length and rad, respectively, not combined directly as dimensionless. When actual device observations are used, kinematic model error should be distinguished from sensor calibration error.

### 2. Execution and Task Evaluation

Real motion requires comparing the target reference, IK solution, low-level control commands, and actual feedback. Report trajectory error, velocity and motion changes, solve-time distribution, command rejection rate, unreachable-goal proportion, and actual task success. Reaching a target differs from successful grasping, and grasp success does not equal reliable transport or placement of the object.

For complete BCI tasks, report total attempts, success rate, completion time, wrong goals, cancellations, assistance intervention, and faults. If methods differ in success rate, comparing mean time only among successful trials may introduce selection bias. For shared systems, compare raw BCI, assistance, and actual motion under the same task and control-source conditions.

### 3. Control Sources and Autonomy

Report the number of independent neural output dimensions, non-neural assistive signals (e.g., EOG), the goal-selection method, and autonomous planning authority separately. A 6/7-degree-of-freedom robotic arm completing a task with a few neural commands plus autonomous planning does not mean the neural interface directly controls all axes. Evaluate the user's actual ability to change goals and cancel, distinguishing preset-goal tasks from free-selection tasks.

For real devices, software simulation, numerical kinematic correctness, and human safety acceptance need independent records. An accident-free short trial cannot be used to claim that all faults are controlled.

## Relationship to Brain–Computer Interfaces

Inverse kinematics is a key interface from task space to robot joint space for motor-type BCIs. In intracortical interfaces, continuous velocity and orientation decoding can support multi-degree-of-freedom movement; non-invasive interfaces often rely on discrete commands, independent clicking, and shared autonomous functions to reduce dimensionality requirements. Both routes require explicit command coordinates, task goals, feedback, and layered kinematics and safety.

Unlike a cursor, a physical robotic arm has configuration redundancy, singularities, loads, and contact constraints. The proportional velocity mapping of a two-dimensional cursor cannot be copied directly into motor control. Improvements at the IK layer can enhance task execution but do not automatically improve neural decoding or restore the person's own motor function.

## Representative Studies and Reproduction Information

### 1. Classical Kinematic Methods

The textbook by Lynch and Park (2017) and its official Chapter 6 resources provide open-chain IK, Newton numerical solving, and pose matrix forms. Wampler (1986) proposed using DLS to balance end-effector residual and joint motion, and Nakamura and Hanafusa (1986) proposed the idea of singularity-robust inverse solutions. The two-link, SVD, and damping formulas in this document are standard mathematical derivations of these methods; this round verified the official textbook web page, original publication records, and abstracts, and did not independently reproduce the robot experiments and simulations of the classical papers.

### 2. Three-Dimensional Reaching and Grasping

Hochberg et al. (2012) demonstrated that an intracortical neural interface controlled a robotic arm for three-dimensional reach-and-grasp in two participants with long-standing tetraplegia; one participant used the robotic arm to drink under the specific system's support. The paper and supplementary videos described different robots and tasks. This evidence demonstrates functional feasibility under specific research conditions, not proof of safety for fully autonomous daily-life use of robotic arms. This round verified the Nature abstract and supplementary material descriptions and does not fill in unverified per-device kinematic implementation parameters (Hochberg et al., 2012, Nature).

### 3. Seven-Dimensional and Ten-Dimensional Continuous Control

Collinger et al. (2013) published a high-performance neuroprosthetic control study in one tetraplegic participant; the abstract of Wodlinger et al. (2015) explicitly notes that earlier work achieved three-dimensional translation, three-dimensional orientation, and one-dimensional grasp, seven dimensions in total, and further studies the difficulties and limitations of ten-dimensional anthropomorphic arm control. Here the dimensionalities and research-task boundaries are retained; success rates not verified are not added from paper titles, nor is ten-dimensional task control interpreted as ten mutually independent physical joints. In this round, PubMed full-text access encountered verification; retrievable bibliographic identities and abstract fragments were used (Collinger et al., 2013, Lancet; Wodlinger et al., 2015, J Neural Eng).

### 4. Vision-Guided Shared Grasping

Downey et al. (2016) reported success rates for shared assistance versus BCI-only in an ARAT-related object-transfer task with two participants: 78% versus 22% for participant 1, and 46% versus 0% for participant 2. Both participants' Fisher tests in this task had $p<0.001$. Median time for successful trials of participant 1 was 17.5 s versus 31.5 s, but the time difference was not significant ($p=0.31$). Machine vision and predefined stable grasp regions contributed to the assistance; the effect cannot be attributed to a single IK solver, nor can the non-significant time difference prove equivalence. This round verified the public main-text Results, Fig. 4, and tables and did not recompute the original statistics (Downey et al., 2016, J Neuroeng Rehabil).

### 5. Two Types of Evidence for Non-Invasive Multidimensional Operation

The abstract of Zhou et al.'s (2023) 10-person asynchronous hybrid SSVEP–EOG system reports average command accuracy above 92%, with all participants completing reach–grasp–drink tasks under the tested shared-control conditions; compared with direct control, there were fewer erroneous commands and shorter completion times. These results include contributions from eye movements and visual automation and are not a six-dimensional continuous control score from pure EEG.

The formal study by Forenzo et al. (2025) added independent clicking to two-dimensional MI control and conducted online screen and robotic-arm experiments in healthy and stroke participants; the abstract reports that robotic pick-and-place achieved an average of up to seven cups moved per 5-minute round. This metric corresponds to system-level task performance, not IK numerical precision. Both entries rely on formal journal abstracts; per-group scores or mechanical parameters not obtained were not treated as confirmed facts (Zhou et al., 2023, IEEE TNSRE; Forenzo et al., 2025, IEEE TNSRE).

## Limitations and Failure Conditions

- Mismatches in coordinate frames, tool reference points, pose representation, and units can make correct neural commands produce erroneous motion.
- IK may have multiple solutions, no solution, or fail to converge locally; singular configurations amplify errors, and DLS trades some tracking accuracy for robustness.
- Null-space and first-order Jacobian conclusions rely on instantaneous linear conditions and do not guarantee finite-step motion or real dynamic safety.
- Position reachability does not equal collision-free paths; IK is not inverse dynamics, force control, or independent protection.
- Machine assistance improving task performance does not equal an increase in the user's independent neural control dimensions or accuracy.
- This document provides only mathematical simulations and research evidence; no real robotic arm, human experiment, or safety validation was run, and it is not a deployment plan for real actuators.

## References

| In-text Citation | Authors/Institutions, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Nature | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| Lynch & Park, 2017, Modern Robotics | Lynch KM, Park FC. Modern Robotics: Mechanics, Planning, and Control. Chapter 6: Inverse Kinematics. | Cambridge University Press; 2017 | https://modernrobotics.northwestern.edu/chapters/chapter6/ | Textbook and official supplementary resources | Analytical/numerical IK, Newton method, and pose representation |
| Wampler, 1986, IEEE TSMC | Wampler CW. Manipulator inverse kinematic solutions based on vector formulations and damped least-squares methods. | 16:93–101 | https://doi.org/10.1109/TSMC.1986.289285 | Classical original method | Publication information and abstract; DLS objective |
| Nakamura & Hanafusa, 1986, J Dyn Syst Meas Control | Nakamura Y, Hanafusa H. Inverse kinematic solutions with singularity robustness for robot manipulator control. | 108:163–171 | https://doi.org/10.1115/1.3143764 | Classical original method | Database abstract; singularity-robust inverse solutions |
| Hochberg et al., 2012, Nature | Hochberg LR et al. Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. | 485:372–375 | https://doi.org/10.1038/nature11076 | Original human BCI study | Nature abstract and supplementary descriptions; two-person three-dimensional operation |
| Collinger et al., 2013, Lancet | Collinger JL et al. High-performance neuroprosthetic control by an individual with tetraplegia. | 381:557–564 | https://doi.org/10.1016/S0140-6736(12)61816-9 | Original human study | PubMed bibliographic identity; seven dimensions cross-supported by a later paper's abstract |
| Wodlinger et al., 2015, J Neural Eng | Wodlinger B et al. Ten-dimensional anthropomorphic arm control in a human brain-machine interface: difficulties, solutions, and limitations. | 12:016011 | https://doi.org/10.1088/1741-2560/12/1/016011 | Original human study | PubMed abstract fragment; boundaries of seven- and ten-dimensional research |
| Downey et al., 2016, J Neuroeng Rehabil | Downey JE et al. Blending of brain-machine interface and vision-guided autonomous robotics improves neuroprosthetic arm performance during grasping. | 13:28 | https://doi.org/10.1186/s12984-016-0134-9 | Human closed-loop controlled study | Public Results and Fig. 4; assisted task and non-significant time results |
| Zhou et al., 2023, IEEE TNSRE | Zhou Y et al. Shared Three-Dimensional Robotic Arm Control Based on Asynchronous BCI and Computer Vision. | 31:3163–3175 | https://doi.org/10.1109/TNSRE.2023.3299350 | Human hybrid BCI study | Formal abstract; 10 participants, SSVEP, EOG, vision-based shared control |
| Forenzo et al., 2025, IEEE TNSRE | Forenzo D, Zhang Y, Wittenberg GF, He B. Continuous Reaching and Grasping With a BCI Controlled Robotic Arm in Healthy and Stroke-Affected Individuals. | 33:3888–3899 | https://doi.org/10.1109/TNSRE.2025.3611821 | Human online study | Formal abstract; MI movement and clicking, actual pick-and-place tasks |
