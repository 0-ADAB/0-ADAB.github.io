---
publish: true
aliases:
  - Discrete target acquisition task
  - Center-out task
  - Point-to-point target acquisition
  - Discrete target acquisition paradigm
title: Discrete Movement Target Acquisition Task
description: A brain–computer interface motor control task with explicit start conditions, target regions, and selection endpoints, covering center-out, random point-to-point, grid selection, control mapping, speed–accuracy, and trajectory evaluation.
created: 2026-12-19T06:26:14.934Z
---

# Discrete Movement Target Acquisition Task

> **One-sentence introduction:** The discrete movement target acquisition task (Discrete target acquisition task) requires users to move a controlled object from a specified start state to a discrete target through a brain–computer interface and to complete acquisition according to a dwell time, click, or other explicit termination condition, in order to evaluate the accuracy, speed, and stability of continuous neural control in a finite task (Simeral et al., 2011, J Neural Eng; Gilja et al., 2015, Nat Med; Thompson et al., 2014, J Neural Eng).

## Quick Understanding

A cursor is shown at the center of the screen, and a target then appears in the upper right. The participant moves the cursor to the target through neural activity and holds within the target for a prescribed time or issues an independent click command. The complete trajectory from target appearance to selection success is recorded, along with non-completion, misselection, and exits from the target. Repeating targets of different distances, directions, and sizes allows analysis of control precision, reaction time, path correction, and selection difficulty.

"Discrete" here means that a task has an explicit target identity, start, and end, not that the neural decoder is required to produce only discrete classes. For example, intracortical signals can decode two-dimensional velocity continuously, and selection is then completed by a separate click classifier; EEG motor imagery can also be mapped to continuous velocity or stepwise direction commands. The final task event is discrete, while the controlled object's movement can be continuous.

Discrete target acquisition has been repeatedly validated in neural cursor experiments with real participants with tetraplegia and amyotrophic lateral sclerosis, and can be used to compare functional usability of different decoders, control strategies, and long-term recordings (Simeral et al., 2011, J Neural Eng; Gilja et al., 2015, Nat Med; Pandarinath et al., 2017, eLife). It differs from continuous tracking tasks that pursue a moving target, and cannot by itself represent actual hand function, natural communication, or clinical functional recovery.

## Method Goals and Applicability Conditions

### 1. Questions the Experiment Answers

| Research goal | Main operation | Interpretable result |
| --- | --- | --- |
| Continuous motor control | User moves the cursor or endpoint according to feedback | Trajectory, movement time, and endpoint error |
| Discrete selection | Dwell on the target or issue a click | Selection accuracy, misselection, and selection time |
| Speed–accuracy relationship | System varies distance and target width | Difficulty–time relationship under specified conditions |
| Decoder comparison | Use the same task to compare different models | Relative control performance in actual closed loop |
| Long-term stability | Repeat the same protocol across sessions | Cross-day performance under specified calibration conditions |
| Functional translation | Extend from target acquisition to keyboard or other interfaces | Task completion and operational burden in the target application |

These goals can be studied on the same platform, but no single metric can substitute for all of them. Thompson et al.'s performance-reporting consensus especially emphasizes transparency of task conditions, selection method, and time conventions (Thompson et al., 2014, J Neural Eng).

### 2. Task Types and Applicability

| Type | Target organization | Core use and boundary |
| --- | --- | --- |
| Center-out | Move from a fixed center to one of the peripheral directions | Control direction is comparable; a fixed start may permit strategy memorization |
| Center-out-and-back | Peripheral and central targets alternate | Can test movements in opposite directions; whether return counts must be explicit |
| Random point-to-point | Starting position and next target change across trials | Various displacements and directions; actual distance distribution must be saved |
| Grid task | One of many selectable cells becomes the target | Covers positioning and selection; cell density and post-error handling affect throughput |
| Target width/distance task | System manipulates distance and width | Used for Fitts's law and speed–accuracy analysis |
| Multi-degree-of-freedom target acquisition | Allowable regions set for position, posture, or joint variables | Different units per degree of freedom and selection conditions must be defined separately |

These are related task families rather than six mutually exclusive algorithms; for example, random point-to-point can also use a Fitts difficulty design. Gilja et al. used center-out-and-back and random point-to-point, Simeral et al. used eight-direction and random Fitts tasks, and Pandarinath et al. used grid selection to evaluate communication control capability (Gilja et al., 2015, Nat Med; Simeral et al., 2011, J Neural Eng; Pandarinath et al., 2017, eLife).

### 3. Inputs, Outputs, and Necessary Prerequisites

Inputs include neural recordings, the target and start state, controller configuration, actual feedback, and selection rules. Outputs include at least per-trial target identity, controlled object trajectory, selection events, times, and outcomes. Studies need to predefine the target space, degrees of freedom allowed for control, participant action instructions, success and failure criteria, and feedback mode.

The task can be used with intracortical brain–computer interfaces (Intracortical brain–computer interface, iBCI), electroencephalography (Electroencephalography, EEG) BCI, or other recording methods, but different recording modalities, signal dimensions, users, and decoders cannot be ranked horizontally by success rate alone. If the study uses eye movement, EMG, a joystick, or automatic navigation assistance, the roles of neural input and other inputs should be made explicit.

This node maintains only experimental methods for finite target acquisition. Continuous moving-target tracking maintains sustained error under a moving reference; reach-and-grasp and object manipulation maintain contact, posture, and object state; character selection maintains actual communication content and text error correction. They may reuse target acquisition methods but should not duplicate their complete evaluation systems.

## Basic Principles

### 1. Control Space, Target Region, and Actual Output

Let $p(t)\in\mathbb R^d$ be the actual controlled object position, $g_i$ the target center of trial $i$, and $s_i$ the actual position at control start. For a circular or spherical target of radius $R_i$, if the hit condition is whether the cursor center lies inside:

$$
H_i(t)=\mathbf1[\|p(t)-g_i\|_2\le R_i].
$$

If the cursor also has radius $r_c$, then "contact suffices" can be defined as center distance no greater than $R_i+r_c$; "cursor fully inside" requires center distance no greater than $R_i-r_c$, with $R_i\ge r_c$. Rectangular targets should use the corresponding geometric region and boundary rules. The three criteria have different effective widths; even if the displayed target is the same, the difficulty is not necessarily the same.

The displacement distance is defined as $D_i=\|g_i-s_i\|_2$. Design distance between target centers must be distinguished from the actual distance from the trial's actual starting point to the target. In continuous random point-to-point tasks, if the previous selection succeeded at the target edge, the next actual displacement may differ from the center-to-center distance.

If normalized screen coordinates are used, the horizontal and vertical axis scales may differ. Let the effective screen width be $W_s$ and height $H_s$; normalized coordinates $(x_n,y_n)$ correspond to the physical distance

$$
d=\sqrt{(W_s\Delta x_n)^2+(H_s\Delta y_n)^2}.
$$

$W_s,H_s$ may be in cm or pixels, but units must be consistent. For visual angle, conversion should be based on viewing distance and observation geometry. Normalized units must not be mistaken for physical distance.

### 2. Neural Decoding and Control Mapping

Let the neural feature be $x_k$, the decoder raw output $u_k=f_\theta(x_k)$, and the update interval $\Delta t$. If the output is a velocity vector, it can be formalized as:

$$
p_{k+1}=\Pi_\Omega[p_k+\Delta t\,G u_k].
$$

$G$ is a gain matrix or scaling factor, $\Omega$ is the reachable workspace, and $\Pi_\Omega$ denotes the prescribed boundary handling. If $u$ is a normalized score, then $G$ is responsible for converting it into position units/s. If the decoder directly predicts position, the same integration rule cannot be used.

The actual cursor trajectory is also affected by velocity clipping, smoothing, drift correction, workspace constraints, and assistive control. The velocity produced by the neural model and the velocity finally sent should be saved separately. Gilja et al. compared a Velocity Kalman filter (Velocity Kalman filter, VKF) with a recalibrated feedback-intention-trained Kalman filter (ReFIT-KF) on the same target task, illustrating the use of target acquisition for control-algorithm comparison (Gilja et al., 2015, Nat Med).

For users who have lost the ability to move their body, a common training surrogate is intended velocity toward a known target. The direction can be constructed as

$$
d_k=\frac{g_i-p_k}{\|g_i-p_k\|_2}.
$$

Direction is undefined at zero distance; near the target the user may wish to decelerate rather than continue moving at maximum speed. This equation only describes a target-direction surrogate; it does not equal the actual subjective motor command, nor does it represent the complete ReFIT implementation of any particular paper. If the real target is fed to an automatic controller during testing, this should be disclosed separately rather than attributing all effects to neural decoding.

### 3. Target Contact, Dwell, and Click Are Different Events

Reaching the target is not the same as successful acquisition. They can be defined separately:

- First entry (First entry): the first time $H_i(t)=1$ after control begins.
- Dwell (Dwell): continuously remaining in the target's allowable region for a preset time $d$.
- Click (Click): an independent selection signal occurs and the selection position satisfies the target condition.
- Acquisition (Acquisition): all success conditions are met, recorded by the task program.
- Erroneous termination: misselection of another target, timeout, voluntary abandonment, or safety stop.

If dwell allows time to accumulate after briefly leaving the target, its meaning differs from requiring continuous dwell. For discrete sampling, elapsed duration is recommended to be determined from entry time and the current actual time, rather than indiscriminately treating sample count times step size as the difference between first and last times.

Suppose that at a sampling interval of 40 ms, the cursor begins to remain in the target from the first hit sample time $t_0$. If a full 500 ms is required, then under ideal uniform sampling one must wait until $t_0+520$ ms (the 13th interval) to meet the condition. If the program judges by 13 consecutive positive samples, then from the first to the 13th sample is only 480 ms. This constructed example shows that the actual program timing logic needs to be recorded; it is not a reproduction of the implementation used in the original paper.

Dwell does not require an additional independent neural click channel, but increases selection time and may induce unintended selections; click can shorten the wait, yet introduces click misses, false clicks, and coupling between movement and selection. Simeral et al. used continuous velocity and independent click-state classification, and Gilja et al. used a 500 ms hold condition for target acquisition (Simeral et al., 2011, J Neural Eng; Gilja et al., 2015, Nat Med).

### 4. Fitts's Law and Index of Difficulty

Fitts's law originates from the empirical relationship among distance, target width, and movement time in human motor control. Fitts's 1954 original study is the historical basis of this method (Fitts, 1954, J Exp Psychol). In BCI evaluation tutorials, the Shannon-form index of difficulty is commonly used:

$$
ID=\log_2(1+D/W),
\qquad MT=a+b\,ID.
$$

$D$ is the task-defined movement distance, $W$ is the effective target width along the movement axis, and both use the same unit; $ID$ is in bits, $MT$ in seconds, $a$ in seconds, and $b$ in seconds/bit. Target radius must not be treated as width; for circular targets under cursor-center judgment, the diameter is usually used. Different historical forms such as $\log_2(2D/W)$ are not equivalent to the definition above, and reporting conventions must be preserved when comparing papers.

Under fixed experimental conditions and a reasonable difficulty range, the relationship of time increasing with difficulty can be fitted. This relationship is an empirical model; it is not the case that every BCI control must have a strictly linear relationship. When tasks use boundary targets, fixed velocity, direction classification, shared control, or different dwell times, the time composition and difficulty relationship may change (Thompson et al., 2014, J Neural Eng).

Mathematical example: if $D=8$ cm and $W=2$ cm, then $ID=\log_2(5)\approx2.322$ bits; if completion time is 2 s, the nominal throughput of that trial is about 1.161 bit/s. This value is computed from the specified geometry and time, not a measured information rate of neural signals.

### 5. Nominal Width, Effective Width, and Successful Selection Error

When endpoint coordinates exist and the sampling rules are suitable, the effective width can be computed from the dispersion of actual endpoints. A common human–computer interaction convention is $W_e=4.133\sigma_\parallel$, where $\sigma_\parallel$ is the standard deviation of endpoints projected along the movement axis; 4.133 roughly corresponds to the central 96% width of a normal distribution. This convention is a statistical definition example; the original text of a specific ISO version was not verified in this node, and it is not a formal compliance statement.

Let the movement unit direction of trial $i$ be $\hat d_i=(g_i-s_i)/D_i$, and the endpoint be $p_{i,\mathrm{end}}$; the along-axis endpoint error can be constructed as:

$$
e_i^\parallel=\hat d_i^\top(p_{i,\mathrm{end}}-g_i).
$$

Zero-displacement trials have no clear movement axis. Endpoint variance should be estimated within the same difficulty and appropriate groups, not pooling different directions or difficulties unconditionally. Retaining only successful selections may truncate the endpoint distribution; in dwell tasks the endpoint necessarily lies inside the target, which makes $W_e$ constrained by the success rule. Handling of failures and misselections must be specified in advance.

Nominal difficulty, effective difficulty, the trial-averaged $ID/MT$, and the inverse of the regression slope $1/b$ are different quantities. These throughput values cannot be treated as fully equivalent across studies.

## Implementation Workflow and Key Parameters

### 1. Fix the Task Protocol First, Then Determine the Decoding Algorithm

It is recommended to write the experimental purpose and primary endpoint as explicit questions, such as "under the same 500 ms dwell rule, compare target acquisition time and success rate of two velocity decoders." If target size, control gain, and selection method are changed simultaneously, attribution becomes difficult.

The task may be divided into calibration, independent testing, and practical application phases. Calibration may display a preset trajectory, assist the user's movement, or use an existing decoder; the evaluation phase should state which assistance remains enabled. If each test block adaptively adjusts target difficulty according to performance, the adjustment process must be preserved, and fixed difficulties should be set aside for independent comparison.

### 2. Center-Out and Center-Out-and-Back Design

A standardized design illustration (not original paper parameters):

Let the workspace center be $c$, the peripheral target distance be $D$, and the number of directions be $K$; target positions are

$$
g_j=c+D\begin{bmatrix}\cos(2\pi j/K)\\\sin(2\pi j/K)\end{bmatrix},
\quad j=0,\ldots,K-1.
$$

When $K=8$, the direction spacing is 45°. Whether targets are near the edge depends on the workspace size and target radius. The center-out-and-back mode should save separate labels for each peripheral movement and return movement; if the program automatically resets the cursor to the center, the return phase is not user-controlled and does not count as an independent movement success.

Targets may be balanced across directions and presented randomly to avoid always proceeding clockwise. If direction expectation or sequential learning is studied, a fixed sequence may intentionally be used, but it should be interpreted separately from an unknown-direction task. Reports should state whether the cursor was already controllable before target appearance, and whether center dwell is part of the next trial's preparation time.

Gilja et al.'s center-out-and-back task included eight peripheral positions and used different target configurations to compare with prior studies and decoders. Because task conditions differ, values from different experimental configurations in the original paper cannot be directly combined (Gilja et al., 2015, Nat Med).

### 3. Random Point-to-Point and Multi-Difficulty Tasks

When randomly choosing the next target, explicit constraints are recommended:

| Design parameter | Role |
| --- | --- |
| Minimum displacement | Avoid the new target overlapping the current cursor, which would yield success without movement |
| Maximum displacement | Keep the target reachable and control the timeout proportion |
| Distance levels | Provide different movement amplitudes |
| Width levels | Provide different endpoint precision requirements |
| Direction distribution | Test directional asymmetry |
| Boundary spacing | Avoid mechanical-stop advantages provided by boundaries |
| Errors and reset | Determine where the next trial starts |
| Random seed and actual sequence | Reproduce and compare configurations |

If the independent effects of distance and width are to be estimated, a crossed design with multiple $D$ and multiple $W$ is recommended, rather than changing only their ratio. The same $ID$ can arise from a short distance with a small target and a long distance with a large target, and the actual difficulty of neural control need not be the same.

For example, three distance and three width levels could be tested in a normalized workspace, but the concrete values should be determined by the reachable area, cursor size, pilot data from users, and safety conditions. Fixed difficulties should not be promised in advance to be reachable. Test data should record success rate and timeout for each condition, rather than fitting only on successful conditions.

### 4. Grid Target Acquisition Design

The grid task examines both movement positioning and discrete selection. Row and column counts, cell size, gaps, target probability, initial position, whether misselection is allowed, whether to continue after an error, whether to reset automatically, and the different difficulty of boundary versus interior cells must be specified.

If there are $N$ cells, the single-opportunity correct rate under uniform random forced selection is $1/N$. However, random movement may produce different spatial occupancy and click distributions, so this is not a necessary success rate for a continuous random-control baseline. Empirical baselines such as non-neural replay, random control, or center hold can be established under a fixed controller and target distribution.

Pandarinath et al. used a grid task to evaluate neural cursor communication by three participants with paralysis, involving both speed control and selection strategy differences. Grid throughput must be interpreted according to the original scoring convention; geometric Fitts throughput or text communication speed should not be directly equated with that grid metric (Pandarinath et al., 2017, eLife).

### 5. Experimental State Machine and Time Reference

Suggested task state definitions:

```text
SETUP → READY → TARGET_VISIBLE → CONTROL_ENABLED
      → IN_TARGET → SELECTED → INTERTRIAL
      → 下一试次

IN_TARGET 离开目标时：按规则重置或暂停驻留计时
CONTROL_ENABLED 或 IN_TARGET：
      超时、误选、用户取消或安全停止 → FAILED/ABORTED
任何状态：
      设备不可用 → DISABLED，保留时间及原因
```

The above is an engineering illustration for task reproduction. Actual systems may have different state transitions. If the user already controls the cursor before the target appears, `CONTROL_ENABLED` may precede `TARGET_VISIBLE`; this must be determined from logs rather than under fixed assumptions.

Each trial should ideally record $t_{\rm cue}$ (actual target appearance), $t_{\rm enable}$ (control enabled), $t_{\rm move}$ (defined movement onset), $t_{\rm entry}$ (first entry), $t_{\rm select}$ (selection), $t_{\rm feedback}$ (outcome feedback), and $t_{\rm next}$ (next target appearance). Movement onset may be defined by a cursor speed threshold, but it does not represent the onset of subjective movement intention. Program triggers and actual display frames need to be checked for synchronization.

### 6. Neural Acquisition, Calibration, and Control Configuration

| Parameter | Unit/format | Effect on results |
| --- | --- | --- |
| Recording modality, channels, and effective features | EEG/ECoG/intracortical, etc. | Determines the source and quality of neural input |
| Sampling rate, feature window, and step | Hz, ms | Affects information and real-time response |
| Control variables | Position, velocity, direction, click | Determines the target acquisition mechanism |
| Control gain, smoothing, clipping | Configuration, position units/s | Changes movement speed and precision |
| Click threshold, duration, refractory period | Score, ms | Affects misselection and repeated clicks |
| Target geometry, workspace, start point | cm, pixel, or ° | Determines task difficulty |
| Feedback delay and update | ms, Hz | Affects online correction |
| Dwell, timeout, misselection handling | s, class | Determines completion criteria and time denominator |
| Calibration, testing, online update | Time and version | Distinguishes model adaptation from stability |
| Automation and assistance | Rules and enabled periods | Distinguishes user control from algorithm contribution |

Calibration and test data should be split by complete trial or session before extracting overlapping feature windows. If online adaptation uses the just-completed trial, the label source and parameter update time should be recorded; one cannot claim the model never saw the test environment while post hoc optimizing the model on all test recordings.

Cursor boundary handling requires particular explanation. For example, confining the cursor to the screen edge may make corner targets easier to dwell on; target snapping or automatic deceleration may reduce fine-control difficulty. Thompson et al. explicitly noted that throughput comparability between targets near boundaries and targets in open space is limited (Thompson et al., 2014, J Neural Eng).

### 7. Fair Comparison of Decoders and Learning Process

When comparing models A and B, target sequences, control variables, effective trial time, selection method, and feedback should be matched as far as possible. If output gain or filtering needs to be tuned separately for each, this should preferably be included in a pre-defined complete algorithm configuration, and a control under identical post-processing conditions should also be reported.

Within-session randomization or counterbalanced blocks may be used to reduce fatigue and order-of-learning effects. When a new decoder is first used, a pre-specified familiarization phase should be given and saved separately. Model replacement may change the user's subsequent neural activity; replaying neural data collected under the old model does not equal the new model's closed-loop performance.

In multi-day studies, distinguish three situations: a fixed model across days, recalibration each time, and online adaptation. High performance long after implantation does not mean the entire period was completely calibration-free or continuously available. Simeral et al. repeated signal processing and model training every day; their validation at about 1000 days after implantation should be understood under that condition (Simeral et al., 2011, J Neural Eng).

### 8. Trial Log Example

| Time (s) | Event | Description |
| ---: | --- | --- |
| 0.000 | target\_visible | Peripheral target appears |
| 0.100 | control\_enabled | Control enabled |
| 0.420 | movement\_onset | Kinematic criterion |
| 1.800 | target\_enter | First entry |
| 2.000 | target\_exit | Exit; dwell failed |
| 2.300 | target\_enter | Re-entry |
| 2.820 | acquired | Decision after the 500 ms dwell criterion is met |
| 3.500 | next\_target | Next trial |

This is a constructed log, not human data. With control enabled as the start, selection time is 2.720 s; with actual cursor movement onset as the start, movement and selection time is 2.400 s; from first entry to selection is 1.020 s. The complete target cycle is 3.500 s. All these times are reasonable but represent different processes, and only the shortest should not be used for throughput computation.

## Performance Evaluation and Quality Control

### 1. Success Rate, Failure Classification, and Actual Time

Let $n_s$ be the number of successful acquisition trials and $n$ the specified evaluation population:

$$
P_{\mathrm{success}}=n_s/n.
$$

$n$ should be explicit as all started trials, valid trials, or trials after excluding device failures; the number excluded and reasons should also be reported. Failures can be classified as timeout, wrong target, repeated or wrong click, failure to dwell stably, user cancellation, device failure, and safety stop.

Report success rate for each target difficulty and direction, not only aggregated. A success rate near 100% may merely reflect a large target size and does not necessarily mean the same performance on smaller targets or an actual keyboard. Thompson et al. regarded continuous-task accuracy as highly dependent on task settings (Thompson et al., 2014, J Neural Eng).

Computing mean completion time only over successful trials creates conditional selection bias. It is recommended to report both the time distribution for successful trials and the time cost of all attempts; if survival analysis is used for timeouts, incomplete events may be handled by protocol as censored or competing events, rather than assuming misselection equals random censoring.

### 2. Time Decomposition and Selection Difficulty After First Contact

For a successful trial from full enablement to selection:

$$
T_{\mathrm{acq}}=
(t_{\mathrm{move}}-t_{\mathrm{enable}})
+(t_{\mathrm{entry}}-t_{\mathrm{move}})
+(t_{\mathrm{select}}-t_{\mathrm{entry}}).
$$

The terms represent operational reaction time, first-arrival time, and selection time after first arrival, respectively. The last term may be related to dial-in time and includes exits, corrections, and dwell or click waiting. Definitions must be explicit; it is not purely neural reaction time.

If the device has already moved before the target appears or is inside the target from the start, the decomposition above needs special treatment. Zero-displacement, target–cursor overlap, and trials completed without measurable movement should be counted separately. Fitts throughput especially depends on a clear selection event; counting success as soon as the target is touched may reward uncontrolled random movement (Thompson et al., 2014, J Neural Eng).

### 3. Trajectory Length and Path Efficiency

For a discrete position sequence $p_0,\ldots,p_K$ from start to the prescribed termination, define

$$
L=\sum_{k=1}^{K}\|p_k-p_{k-1}\|_2.
$$

$L$ is in position units. If the endpoint is the actual selection point $p_K$, a bounded path efficiency can be defined as

$$
PE=\frac{\|p_K-p_0\|_2}{L},\quad L>0.
$$

By the triangle inequality, $PE\le1$, but a straight-line move to a wrong position can also have high efficiency, so it must be interpreted jointly with correctness. If the numerator uses the target-center distance $D$, $D/L$ can exceed 1 because actual selection may occur on the near side of the target; it should not then be forced to serve as an efficiency index between 0 and 1.

The shortest distance from the start point to the allowable target region can alternatively be used as the numerator, for example $D_{\min}=D-R$ for a circular target when the start is outside, but the hit geometry must be consistent. When original papers use distance ratios or movement efficiency, their specific definitions should be retained.

Constructed example: from (0,0) through (3,0) to (3,4), path length is 7, net displacement is 5, and $PE=5/7\approx0.714$. With a low sampling rate and high-frequency jitter in the trajectory, discrete path length may underestimate the actual curve length; different configurations need the same sampling and smoothing conventions.

### 4. Directional Deviation, Overshoot, and Trajectory Correction

Define the unit vector from start toward the target as $\hat d$. The position projections are

$$
a_k=(p_k-p_0)^\top\hat d,\quad
q_k=p_k-p_0-a_k\hat d.
$$

$\|q_k\|$ is the orthogonal deviation from the ideal movement axis. Orthogonal root-mean-square error, maximum deviation, and number of direction reversals can be computed. Referenced to the target center, maximum along-axis overshoot can be defined as $\max(0,\max_k a_k-D)$. If overshoot beyond the far-side target boundary is evaluated, the threshold should instead be $D+R$ or a corresponding value.

It must be explicit whether overshoot is computed only after first entry and whether reset for the next trial is included. The number of movement-direction changes depends on sampling and threshold; a prescribed minimum speed and duration are recommended to filter micro-jitter. The number of exits after first entry should also be reported to reflect stability near the target.

These mathematical quantities are operational definitions given for the trajectory-quality metrics discussed by Thompson et al., not a unified computational code for the field (Thompson et al., 2014, J Neural Eng).

### 5. Fitts Throughput and Fit Quality

Given trial $i$'s difficulty $ID_i$ and time $MT_i$, nominal throughput can be defined as

$$
TP_i=ID_i/MT_i,\qquad
\overline{TP}=\frac1n\sum_i TP_i.
$$

Total difficulty divided by total time can also be computed, or the slope fitted in a pre-specified model and then $1/b$ taken. When trial times differ and the intercept $a$ is nonzero, these quantities are generally not equal. Reports should state which statistic is used, whether time includes selection, whether effective width is used, and how failures are counted.

It is recommended to plot success rate, movement time, and confidence intervals for each difficulty, and to check linear-fit residuals and whether saturation exists. With only one fixed difficulty, $ID/MT$ can be computed but the difficulty–time relationship cannot be estimated independently. If the estimated slope is zero or negative, infinite or negative movement information rate should not be claimed directly; the difficulty range, task, and statistical model should be verified.

### 6. Grid Net Selection Throughput versus Traditional ITR

For a grid task within a fixed time $T$, an error-penalized net throughput can be constructed:

$$
B_{\mathrm{net}}=\frac{(N_C-N_E)\log_2 N}{T},
$$

where $N$ is the number of selectable targets and $N_C,N_E$ are the numbers of correct and wrong selections. This is an example illustrating the net-count convention; actual studies may use $\log_2(N-1)$, different error costs, or a zero floor, and this equation should not be attributed to Pandarinath et al.'s exact implementation without verification. A negative numerator indicates negative net performance under this definition and should not be truncated without explanation.

The traditional discrete information transfer rate (Information transfer rate, ITR) is usually based on the assumptions of independent, uniform classes and uniform errors:

$$
B=\log_2 N+P\log_2 P+(1-P)\log_2\frac{1-P}{N-1}.
$$

$P$ is the single-selection accuracy; multiplying by selection frequency gives bit/s or bit/min. This quantity differs from Fitts difficulty throughput and from actual text communication speed. If error costs, selection times, and class priors are non-uniform, direct task metrics and the limitations of the formula used need to be reported.

### 7. Click Independence, Misselection, and No-Control State

For an independent click channel, the target position at click trigger, intended click periods, and non-triggered opportunities should be recorded. The proportion of clicks at the correct position, missed clicks inside the target, false clicks outside the target, and per-minute false activation rate during non-control can be counted. False clicks inside the target are not necessarily unrelated to the trajectory; if the user produces a click early, coupling between speed and selection may cause failure.

A target acquisition task that mandates operation after a fixed trial start does not cover behavior when the user does not wish to control. If used for a long-term self-paced interface, evaluation of output suppression during no-target, reading, or resting periods should also be added. High target success rate cannot be used to infer a low idle false activation rate (Thompson et al., 2014, J Neural Eng).

### 8. Statistical Independence and Controls

At least the following comparisons are recommended:

| Control | Purpose of interpretation |
| --- | --- |
| Same target sequence, same controller parameters | Rule out difficulty and post-processing differences |
| Fixed center versus random start | Test fixed-start strategies |
| Different target width/distance | Test speed–precision and difficulty dependence |
| Dwell versus click | Test selection-method costs |
| No-neural or replay control | Estimate geometric and automation baselines |
| With/without assistive control | Estimate the shared-control contribution |
| Same-day and cross-day holdout | Evaluate stability and calibration requirements |

Multi-target trials are nested in sessions, and multiple sessions are nested in participants. Group inference should use participants as the primary independent unit; single cases can report conditional performance and uncertainty by session and trial, but hundreds of targets must not be treated as hundreds of independent patients. Settings with very low failure rates also need observed counts and intervals; zero errors is not zero risk.

## Relation to Brain–Computer Interfaces

Discrete target acquisition has long been used in continuous neural motor control research because it has repeatable target geometry, observable trajectories, and a definite endpoint. It can support decoder training, online algorithm comparison, control learning, long-term recording performance validation, and translation from cursor control to assistive communication.

It differs from purely discrete EEG classification tasks, which may directly output a target class without producing a continuous trajectory. If a study directly selects grid cells through SSVEP or P300, selection accuracy and time can still be evaluated, but without a continuous movement trajectory, path efficiency and Fitts movement indices do not apply.

This task also cannot replace contact, object holding, and safety evaluation of physical grasping, and target acquisition success with the device turned on cannot be interpreted as the patient's own motor recovery. Practical applications need further validation according to the functional target.

## Representative Studies and Reproduction Information

### Simeral et al. (2011): Point-and-Click Validation After Long-Term Implantation

A participant with tetraplegia after brainstem stroke underwent five consecutive days of prospective testing about 1000 days after implantation. Motor cortex microelectrode recordings were used, Kalman velocity decoders and linear discriminant click classifiers were built daily, and eight-direction center-out and random Fitts target tasks were administered. The abstract reports an overall correct target acquisition rate of 91.3%±0.1% (mean±SD as given by the authors).

The important evidence of this study is closed-loop usability after long-term implantation under repeated calibration conditions, not completely calibration-free continuous operation for 1000 days. Source: [original article entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC3715131/); this node verified the formal abstract but did not verify all daily target difficulties, timing, and throughput details (Simeral et al., 2011, J Neural Eng).

### Gilja et al. (2015): Clinical Translation of Control Algorithms

Two participants with ALS controlled a velocity cursor using intracortical recordings. Tasks included center-out-and-back and random point-to-point, requiring a 500 ms hold on the target. Center-out-and-back included eight peripheral positions; the trial counts used in the paper for the historical Radial-8 comparison were 665 and 358, respectively. To compare VKF and ReFIT, larger targets were additionally used so that both achieved relatively high success rates, allowing comparison of time and trajectories.

This shows that the same study may use different task difficulties for different scientific questions. The success rates, times, and difficulties of all its experiments cannot be treated as one uniform configuration. The Task design in the original Methods can be used to reproduce the task logic; this node did not obtain complete raw trajectories and parameter files, so performance ratios are not recomputed (Gilja et al., 2015, Nat Med).

### Pandarinath et al. (2017): Grid Control and Communication

Three participants with paralysis performed neural cursor grid selection and text entry tests. Grid throughput reported in Fig. 3 of the paper was T6 2.2±0.4, T5 3.7±0.4, and T7 1.4±0.1 bit/s (mean±SD). The three had different evaluation session days and click configurations; T7 did not use the same HMM click method. The results are actual performance under the paper's grid scoring and should not be mixed with the Fitts throughput above.

The study also tested T6 while suppressing residual movement, providing a control example for the source of control input. Reproduction pointers: official publication page, Fig. 3, and Fig. 4; complete scoring source code and trial logs were not obtained, so the mathematical example formulas are not asserted to be the paper's implementation (Pandarinath et al., 2017, eLife).

### Thompson et al. (2014): A Reusable Evaluation Consensus

The tutorial originated from a 2013 international BCI conference workshop and organizes task and result-reporting requirements for discrete and continuous interfaces, discussing Fitts difficulty, trajectories, target selection, chance baselines, actual elapsed time, and idle performance. It is applicable to designing new comparable target tasks, but is not a mandatory regulatory standard and cannot eliminate non-comparability across tasks and populations (Thompson et al., 2014, J Neural Eng).

## Applicability Limits and Failure Conditions

- Target geometry, boundaries, and hit rules change difficulty; success rate alone cannot compare models.
- Ambiguous continuous dwell or click semantics distort misselection and time statistics.
- High gain, smoothing, rate limiting, and automatic assistance may simultaneously change success rate, trajectory, and latency; the actual control mapping must be preserved.
- The target-direction surrogate is not ground truth of subjective intention; using known targets for automatic control during testing should be explicitly disclosed.
- Analyzing only successful trials, shortening the time denominator, or excluding difficult targets causes selection bias.
- Nominal Fitts throughput, effective-width throughput, grid net throughput, and traditional ITR cannot be interchanged unconditionally.
- Repeated fixed trajectories, target positions, or cross-window data leakage may make offline results overestimate generalization.
- Validated screen cursor capability cannot replace validation of physical tasks, idle states, or long-term actual use.

These limitations are organized from the BCI evaluation consensus and several human target acquisition studies (Thompson et al., 2014, J Neural Eng; Simeral et al., 2011, J Neural Eng; Gilja et al., 2015, Nat Med; Pandarinath et al., 2017, eLife). The state machine, metric examples, and suggested configurations given in this article are explicitly marked mathematical definitions or experimental design restatements and are not presented as new empirical conclusions; the complete specification of a specific ISO version and all original paper code have not been obtained.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Fitts, 1954, J Exp Psychol) | Paul M. Fitts. The information capacity of the human motor system in controlling the amplitude of movement | J Exp Psychol 47:381–391 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/13174710/) | Foundational study | Bibliographic record verified; historical source, the Shannon form used in this article is supported separately by the Thompson tutorial. |
| (Simeral et al., 2011, J Neural Eng) | John D. Simeral, Sung-Phil Kim, Michael J. Black, John P. Donoghue & Leigh R. Hochberg. Neural control of cursor trajectory and click by a human with tetraplegia 1000 days after implant of an intracortical microelectrode array | J Neural Eng 8:025027 | [DOI](https://doi.org/10.1088/1741-2560/8/2/025027) | Original human study | Abstract: long-term implant, 5 days, velocity and click, two task types and correct rate; single case with daily calibration. |
| (Gilja et al., 2015, Nat Med) | Vikash Gilja et al. Clinical translation of a high-performance neural prosthesis | Nat Med 21:1142–1145 | [DOI](https://doi.org/10.1038/nm.3953); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC4805425/) | Original human study | Abstract and Task design excerpts: targets, hold, different configurations, and algorithm comparison; two participants. |
| (Pandarinath et al., 2017, eLife) | Chethan Pandarinath et al. High performance communication by people with paralysis using an intracortical brain-computer interface | eLife 6:e18554 | [DOI](https://doi.org/10.7554/eLife.18554); [figures](https://elifesciences.org/articles/18554/figures) | Original human study | Abstract, Fig. 3–4: grid throughput in three participants and residual movement control; full scoring code not verified. |
| (Thompson et al., 2014, J Neural Eng) | David E. Thompson et al. Performance measurement for brain-computer or brain-machine interfaces: a tutorial | J Neural Eng 11:035001 | [DOI](https://doi.org/10.1088/1741-2560/11/3/035001); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC4185283/) | Professional tutorial and workshop consensus | General Guidelines, Continuous BCIs, Eq. 8–9: task reporting, Fitts evaluation, trajectory and selection limitations; no uniform task parameters prescribed. |
