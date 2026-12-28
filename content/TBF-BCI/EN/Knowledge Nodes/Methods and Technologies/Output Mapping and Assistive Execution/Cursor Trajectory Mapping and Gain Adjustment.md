---
publish: true
aliases:
  - Cursor trajectory mapping
  - Cursor gain adaptation
  - Control-display gain
  - BCI cursor control
  - Velocity decoder
  - Cursor gain
  - Continuous cursor control
title: Cursor Trajectory Mapping and Gain Adjustment
description: Explains continuous BCI cursor position, velocity, and incremental mapping; analyzes the decoding matrix, gain, exponential smoothing, bias, noise, and human–machine closed-loop dynamics; and gives empirical boundaries for individualized parameter tuning, trajectory evaluation, and the speed–accuracy trade-off.
created: 2026-12-19T06:26:15.144Z
---

# Cursor Trajectory Mapping and Gain Adjustment

> **One-sentence summary:** Cursor trajectory mapping and gain adjustment convert position, velocity, or direction evidence from neural decoding into continuous movement in display space. Through scaling, dynamic smoothing, and bias management, they regulate attainable speed, positioning stability, and closed-loop human–machine performance. Higher gain or lower offline prediction error does not necessarily yield better online control (McFarland & Wolpaw, 2003, Appl Psychophysiol Biofeedback; Willett et al., 2019, Sci Rep).

## Quick Understanding

A brain–computer interface decoder can output a continuous two-dimensional vector indicating "right." The interface still must decide how many pixels to move per second, how velocity changes over time, where to stop, and what to do when input fails. If every small noise fluctuation is amplified, the cursor may reach the target quickly but fail to stay there; if smoothed too heavily, the cursor is stable but continues moving for some time after the user changes direction.

Therefore, arrival speed, stopping ability, and control latency must be examined together. Gain is the conversion from decoder output to movement scale and is not equal to the quality of the neural features themselves; smoothing changes dynamics but cannot automatically eliminate persistent bias. Users also adapt to new control dynamics based on visual feedback, so parameter optimization is a joint closed-loop problem involving the person, the decoder, and the task, not merely fitting a proportionality constant to historical data.

## Method Objectives and Applicable Conditions

### 1. Inputs, Outputs, and Mapping Types

Inputs are the acquired neural features, decoder outputs and their quality, actual decision intervals, display coordinates, and the usable area. Outputs are desired and actual cursor positions, velocities, states, gain configurations, and trajectory logs. The decoder's raw vector should be retained so that cursor positions after boundary clipping, automatic snapping, or stopping gating do not become the sole observation.

| Mapping Type | Output Meaning | Main Problems Addressed |
| --- | --- | --- |
| Absolute position | Directly estimates the current target position | Bias and instantaneous position jumps |
| Relative displacement | Movement increment per step | Update-rate dependence and error accumulation |
| Velocity | Movement per unit time | Integral drift, stopping, and stability |
| Direction with acceleration scale | Direction and speed arise from different evidence | Directional instability at small magnitudes |
| Discrete direction | Finite direction commands, fixed or variable step size | Quantization, switching frequency, and reachability |
| Shared assistive mapping | User output superimposed on goal or environmental assistance | Boundaries of goal information and autonomy |

This node focuses on cursor position and trajectory dynamics. Selection confirmation and dwell-time control handle when to commit; individualized decoder calibration handles parameter estimation from neural features to predicted outputs; shared autonomy control handles arbitration between machine goals and human–machine commands. Cursor trajectories can be influenced by all these modules simultaneously, but they should be recorded separately during evaluation.

### 2. Units and Control-Display Coordinates

Neural output may be dimensionless normalized evidence, pixels/s, screen widths/s, target distances/s, or other units. If the neural output is already a physical velocity, gain should not be interpreted again as a dimensionless vector. The experimental screen's coordinate origin, positive vertical-axis direction, resolution, aspect ratio, display size, scaling, and cursor radius should be fixed or recorded.

Between two coordinate systems, position and velocity transform differently: translation acts on position but not velocity, whereas scaling and rotation can act on both. If the transformed gain is in pixels/s while another study expresses it in workspace widths/s, conversion must use the actual workspace; numerical values cannot be compared directly. Different Willett et al. studies used target distances/s and workspace widths/s, respectively, and normalized the decoding matrix so that gain has a well-defined movement-scale meaning (Willett et al., 2017a, J Neural Eng; Willett et al., 2017b, J Neural Eng).

## Basic Principles

### 1. Linear Neural Output and Coordinate Transformation

Let the trained neural features be $f_t\in\mathbb R^p$, the training mean be $\mu$, and the decoding matrix be $D\in\mathbb R^{2\times p}$. A linear output is

$$
u_t=D(f_t-\mu)+b.
$$

If $u_t$ is dimensionless direction/magnitude evidence, display velocity can be defined as $v_t=G u_t$, where $G$ is the velocity gain matrix, simplest as $\beta I$. If feature units or standardization change, the meanings of $D$ and $G$ change together. In fact, for any nonzero scalar $c$, $(cD,\beta/c)$ gives the same linear mapping; therefore, without fixing the scale of the decoding matrix, $\beta$ itself cannot be uniquely interpreted as cursor velocity gain.

When two-dimensional coordinates need transformation, we can write $v^{\rm disp}=A G u_t$, where $A$ contains the corresponding rotation, reflection, and unit conversion. If the gains of the two axes differ, direction also changes:

$$
\theta_{\rm out}=\operatorname{atan2}(g_yu_y,g_xu_x).
$$

Thus anisotropic gain can compensate for differences in ability between axes, but it may also distort the direction the user expects. Accuracy in every direction and the trajectory should be evaluated together, rather than merely making one axis faster.

### 2. Position, Displacement, and Velocity Integration

Absolute position mapping is schematically $p_t=p_{\rm origin}+G u_t$; velocity mapping uses the actual update interval:

$$
p_{t+1}=p_t+\Delta t_t v_t.
$$

If the output already represents displacement per step, it is no longer multiplied by $\Delta t_t$. For example, at 100 pixels/s and an update interval of 20 ms, the ideal displacement is 2 pixels; if the update interval becomes 40 ms, displacement should be 4 pixels. If velocity is treated directly as displacement, changing the update frequency incorrectly scales the actual speed.

Actual display position can be written $p_{t+1}=\Pi_{\Omega}(p_t+\Delta t_t v_t)$, where $\Omega$ is the valid workspace. A rectangle can be clipped axis by axis, but the clipped displacement differs from the desired velocity. Commands persistently directed beyond the wall may be hidden by the boundary; if the velocity filter still accumulates outward state internally, renewed inward control may be delayed. It should be explicit whether actual position and internal velocity at the boundary are stored and updated separately.

For abnormally long update intervals, old commands should not simply be integrated to the current time, producing huge jumps; data staleness and recovery rules should be specified separately. Stopping behavior in actual devices needs to be verified for each specific application.

### 3. Separating Exponential Smoothing from Gain

Willett et al. separate common linear velocity decoding from first-order low-pass dynamics, using

$$
v_{t+1}=\alpha v_t+(1-\alpha)\beta u_t,
\qquad 0\le\alpha<1,
$$

$$
p_{t+1}=p_t+\Delta t\,v_{t+1}.
$$

Here $\alpha$ determines smoothing, and $\beta$ determines the steady-state velocity scale of the normalized control vector. After normalization of the decoding matrix, $\beta$ can be interpreted as the steady-state velocity corresponding to a sustained standard directional input. This parameterization is compatible with a particular steady-state Kalman velocity model that has no cross-axis dynamics and uses the same smoothing coefficient; it cannot be claimed to be equivalent to all Kalman decoders (Willett et al., 2017a, J Neural Eng; Willett et al., 2019, Sci Rep).

For fixed input $u$ and zero initial velocity, the recursion gives

$$
v_n=\beta u(1-\alpha^n).
$$

The steady-state velocity is $\beta u$, and the time scale for reaching steady state depends on $\alpha$ and $\Delta t$. The equivalent first-order time constant is

$$
\tau=-\frac{\Delta t}{\log\alpha},\qquad 0<\alpha<1.
$$

When the update interval changes, $\alpha_t=e^{-\Delta t_t/\tau}$ can preserve an approximately consistent physical smoothing time scale; fixing $\alpha$ directly changes the actual time constant. $\alpha=0$ corresponds to no such recursive smoothing and requires no logarithm.

If velocity at some moment is $v_0$ and input is zero thereafter, integrating with the post-update velocity gives the future total coasting displacement as

$$
\sum_{n=1}^{\infty}\Delta t\,\alpha^n v_0
=\Delta t\frac{\alpha}{1-\alpha}v_0.
$$

This is a mathematical corollary for an infinite time horizon, fixed step size, and no boundaries. If the old velocity is integrated before updating, the first term differs. It shows that heavy smoothing may produce a longer stopping distance; real human control actively corrects in the opposite direction and does not equal the zero-input model.

### 4. Noise, Drift, and the Statistical Cost of Smoothing

Let decoder output be $u_t=s_t+\epsilon_t$, where $s_t$ is the ideal command and $\epsilon_t$ is zero-mean noise. If each step is independent and identically distributed with single-axis variance $\sigma_u^2$, then under steady conditions with constant $s_t$, the velocity noise variance after recursive smoothing is

$$
\sigma_v^2=\alpha^2\sigma_v^2+(1-\alpha)^2\beta^2\sigma_u^2
=\beta^2\sigma_u^2\frac{1-\alpha}{1+\alpha}.
$$

The first equality states the steady-state variance equation, and the second gives its solution. This expression relies on conditions such as white noise, fixed gain, linear smoothing, and no feedback-induced changes. Actual decoding noise is correlated, and users also correct through feedback, so online data are needed for testing. Increasing $\beta$ raises velocity noise; increasing $\alpha$ reduces short-term velocity variance but increases dynamic lag.

Furthermore, for white noise continuously integrated after first-order smoothing without boundaries or feedback, the velocity autocovariance decays as $\alpha^{|k|}$, and the long-term position variance growth rate is

$$
\lim_{N\to\infty}\frac{\operatorname{Var}(p_N-p_0)}{N}
=(\Delta t)^2\beta^2\sigma_u^2.
$$

Because the low-pass DC gain is unchanged, long-term random drift does not necessarily vanish with smoothing; shorter-term trajectories may look smoother, but this does not establish more accurate long-term positioning. This expression is an analytical derivation for an ideal model, not a human measurement.

If a constant bias $b_u$ exists, the steady-state bias velocity is $\beta b_u$, producing persistent position drift. Simply increasing smoothing does not reduce DC bias. For input-quality faults, freezing the position or returning to a predefined interface state constitutes quality gating and does not prove that the user actively stopped.

### 5. Signal-Dependent and Signal-Independent Noise

A conceptual model can be written as

$$
\operatorname{Cov}(\epsilon_t\mid s_t)=\Sigma_0+\Sigma_{\rm dep}(s_t),
$$

where $\Sigma_0$ is the noise floor that persists even when the user attempts to stop. Traditional motor models often assume that movement noise increases with the size of the control signal, so slower movement can improve accuracy. However, in the intracortical BCI studied, Willett et al. found substantial signal-independent noise, making it difficult for users to acquire smaller targets even when they try their best to reduce speed (Willett et al., 2017b, J Neural Eng).

Linear gain amplifies both the effective signal and the independent noise. For distant targets, high gain can reduce transit time; near small targets, high noise may make the cursor repeatedly overshoot, increasing dial-in. This phenomenon shows that optimizing movement time must consider both arrival and stopping, rather than fitting only the offline velocity correlation coefficient.

### 6. Nonlinear Velocity Scaling, Dead Zones, and Dynamic Gain

Given $r=\|u\|$, a radial transformation that preserves direction can be written as

$$
v=
\begin{cases}
\psi(r)u/r,&r>0,\\
0,&r=0.
\end{cases}
$$

Choosing a monotonic function $\psi$ allows small magnitudes to correspond to low speeds and large magnitudes to relatively higher speeds. An illustrative design is $\psi(r)=kr^\gamma$ ($\gamma>1$), combined where necessary with an explicit velocity limit; this is not a term-by-term reproduction of the original optimal nonlinear function in Willett et al., and no cross-user recommended $\gamma$ is given.

A dead zone can be expressed as $\psi(r)=k\max(0,r-r_0)$. It can suppress some small-amplitude noise, but may delete genuine small, fine movements and produce pronounced switching near the threshold. Direction normalization $u/\|u\|$ is especially sensitive near zero and cannot allow noise directions to obtain the same speed as large commands.

Dynamic gain may also depend on position, target distance, movement phase, user state, and historical performance. If $\beta$ depends on the known target location, it should be recorded whether this target information is confirmed by the user or obtained by the machine in actual use. Using evaluation ground truth to reduce gain inserts automatic assistance into the task; it is no longer purely cursor control with an unknown target. Willett et al. (2019) used a closed-loop model to design a nonlinear velocity function and, in online testing with two participants, improved the dynamic range of speed and reduced target acquisition time. This indicates that nonlinear mapping is an empirically supported direction, but it does not mean that arbitrary dead zones or power functions are effective.

### 7. Distinguishing Bias Adjustment from Gain Adjustment

For EEG power control, the study by McFarland and Wolpaw used a recent average rhythm amplitude to control the intercept so that the user could adjust bidirectional movement; the slope determines movement scale. Abstractly,

$$
v_t=g_t(f_t-\mu_t),
$$

where $\mu_t$ estimates the baseline and $g_t$ is the gain. If an online estimate treats a genuine sustained intention to move right as baseline drift, it will gradually cancel meaningful signal. Baseline estimation should rely on explicit neutral conditions, trustworthy historical data, and an adaptation protocol, rather than unconditionally setting the mean of the entire movement period to zero.

Options include freezing the training mean, updating only during an independently confirmed neutral state, or using validated slow baseline adaptation. Gain adjustment should consider control amplitude, target acquisition, and stopping; the two use different evaluation metrics. Jarosiewicz et al. (2015) demonstrated the value of automatic software mitigation of nonstationarity in long-duration self-paced point-and-click input with a human intracortical BCI, but that work cannot directly establish any unified gain-update formula (Jarosiewicz et al., 2015, Sci Transl Med).

### 8. Human–Machine Feedback Control Model

The user provides feedback based on target position, current cursor, and velocity. A simplified discrete error is $e_t=g-p_t$, and a conceptual human strategy can be expressed as

$$
u_t=K_p e_t-K_v v_t+\eta_t.
$$

Here $K_p$ describes control toward the target, $K_v$ describes braking, and $\eta$ is neural and behavioral variability that departs from the model. This linear expression is used only to explain feedback and braking; it does not represent the complete behavioral model of the original study. Willett et al. (2017a) noted that in real users the change in control magnitude near the target is nonlinear, that users continuously correct through feedback within the target, and that they adjust neural modulation according to velocity and decoding dynamics.

For example, in one dimension with no noise, delay, or smoothing, $u=K_p(g-p)$, so

$$
e_{t+1}=(1-\Delta t\beta K_p)e_t.
$$

Stability requires $|1-\Delta t\beta K_p|<1$, i.e., $0<\Delta t\beta K_p<2$. When the value is greater than 1 but less than 2, the cursor may alternately overshoot the target. Real users have sensory/neural processing delays, adaptation, nonlinearity, and noise, so this simple condition cannot be taken as the true BCI gain limit.

For a two-dimensional system including exponential smoothing, assuming independent axes and fixed $K_p,K_v$, the first-order state matrix can be obtained from $v_{t+1}=\alpha v_t+(1-\alpha)\beta(K_pe_t-K_vv_t)$ and $e_{t+1}=e_t-\Delta t v_{t+1}$; its eigenvalues should be checked for lying within the unit circle. Adding delay increases the state dimension and changes the stability region. This explains the rationale for joint tuning; it does not provide unvalidated controller parameters for individuals.

### 9. Fitts' Law and BCI Counterexamples

The commonly used Shannon-form index of difficulty is

$$
ID=\log_2(1+D/W),
$$

where $D$ is target distance and $W$ is the width defined along the movement direction; the common regression is $MT=a+bID$. It is an empirical model; the original Fitts (1954) study was based mainly on natural movement and should not be applied to neural control without testing (Fitts, 1954, J Exp Psychol; Thompson et al., 2014, J Neural Eng).

In two intracortical BCI participants, Willett et al. (2017b) found that movement time in the specific task was better described by

$$
MT=a+bD+cR^{-2}.
$$

$R$ is the effective target radius. The study suggests that absolute target size and distance can separately affect movement time, rather than being determined only by the distance/size ratio; smaller targets are difficult to acquire because of the persistent noise floor. This is an empirical model under specific sample and decoding conditions, not a universal new law for all BCIs. Fitts' throughput can still serve as a predefined task metric, but model-fit residuals, absolute size, and timeouts should be reported together.

## Implementation Workflow and Key Parameters

### 1. Parameter Selection Workflow

1. Fix the units and normalization of the neural input features and decoding matrix, and distinguish position, displacement, and velocity outputs.
2. Establish display coordinates, workspace, target geometry, and selection rules; measure sampling, computation, and visual feedback delays.
3. Acquire data across directions, distances, and target sizes from development sessions; record the raw control vector, actual position, and selection outcomes.
4. Compare gain and smoothing jointly rather than optimizing gain alone; control other decoder parameters and interface conditions.
5. Candidate parameters and nonlinear scaling may be screened in a fitted user feedback model, but predictions must be validated on held-out data.
6. Compare candidates in independent online tests; account for learning, fatigue, order, and complete records of failed trials.
7. Save configuration versions; online adaptation should rely only on data available at that time and include exception fallbacks and feedback that users can understand.

### 2. Key Parameter Table

| Parameter | Meaning | Key Checks |
| --- | --- | --- |
| $D,\mu,b$ | Decoding matrix and baseline | Training version, feature scale, bias |
| $G,\beta$ | Mapping gain | Physical units, per-axis direction, normalization |
| $\alpha,\tau$ | Exponential smoothing/time constant | Actual update period, braking delay |
| $\Delta t$ | Integration time step | True timestamps, dropped frames |
| $\psi(r)$ | Nonlinear velocity function | Small-amplitude controllability, noise, velocity dynamic range |
| Dead zone | Low-amplitude evidence processing | Stopping and loss of genuine fine movements |
| $\Omega$ | Workspace | Boundary clipping and state consistency |
| Adaptation | Online adjustment rules | Available labels, drift, rollback |
| Selection mode | Click or dwell | Decomposition into arrival/positioning/confirmation |

### 3. Mathematical Simulation: Smoothing and Stopping Distance

```python
import numpy as np

dt = 0.02
u = np.r_[np.ones(50), np.zeros(100)]
for alpha in (0.0, 0.8, 0.95):
    beta = 1.0
    v, p = 0.0, 0.0
    trace = []
    for command in u:
        v = alpha*v + (1-alpha)*beta*command
        p += dt*v
        trace.append((p, v))
    print(alpha, trace[49], trace[-1])
```

The example is a dimensionless open-loop numerical integration, not connected to a BCI or a real user. It shows only first-order dynamics and the stopping process and is not intended for directly choosing clinical or user gain. Online tuning also requires measuring real feedback and noise.

## Performance Evaluation and Quality Control

### 1. Decomposing Trajectory, Accuracy, and Time

Define the start point $p_0$, target center $g$, and actual trajectory $p_i$. Path length is $L=\sum_i\|p_i-p_{i-1}\|$. If the endpoint of a successful arrival in the target region is $p_N$, then $\|p_N-p_0\|/L$ can express straight-line path efficiency ($L>0$); if center distance $D/L$ is used, it may exceed 1 when acquisition occurs at the boundary or the endpoint does not reach the center, so the definition must be stated.

Also report lateral trajectory deviation, number of target crossings, endpoint error, velocity distribution, within-target velocity/drift, and dwell failures. For timing, distinguish task start to first contact, first contact to confirmation, required dwell, and timeout. Traditional Fitts throughput $ID/MT$ is affected by task definition and the filtering of successful trials; when using empirical effective width, the endpoint distribution and calculation rules must also be declared (Thompson et al., 2014, J Neural Eng).

### 2. Bias, Velocity, and Dynamic Acceptance Checks

Under known no-control or hold conditions, measure mean velocity per axis, position drift rate, velocity noise spectrum, and abnormal jumps; under different directions, amplitudes, and target sizes, measure the control dynamic range. If a synthetic step is used to verify the time constant, the software mapping response should be distinguished from the human user's feedback response. Check the integration consistency of the same decoder output at different update frequencies, and record the proportions of boundary clipping and velocity limiting.

### 3. Fair Comparison and Online Adaptation

Gain and smoothing can make the same neural prediction produce very different closed-loop performance. Different decoders should be compared under the same dynamics and task conditions, or each method should be optimized separately with its corresponding parameter budget disclosed. The best gain for one method should not be directly attributed to its decoding algorithm in comparison with the untuned default of another method.

Offline reconstruction of velocity by RMSE, correlation coefficient, and $R^2$ are prediction metrics; online target success rate, correct selections per unit time, task time, and error rate are interaction metrics. They should be reported separately by level. For different assistive strategies, additionally report the raw decoded trajectory and the actual assisted trajectory. Online parameter updates should follow the order of first evaluating the current output and then adjusting based on data already acquired, rather than using post hoc target ground truth to reconstruct instantaneous performance.

## Relationship to Brain–Computer Interfaces

The cursor is a classic low-risk research environment for continuous BCI control and can help test neural readout, feedback learning, and motor dynamics. It is also often used as a preliminary calibration task for more complex robotic arm or communication systems. However, the scale, boundaries, and stopping strategy of a two-dimensional screen cursor should not be copied directly to a three-dimensional physical actuator, which additionally requires coordinates, reachability, motion planning, and independent safety control.

Cursor mapping and selection confirmation should be tuned jointly: under a fixed dwell requirement, speed and stability together determine task time; changing dwell or the target acceptance region may change the optimal gain. In long-term BCI use, it is also necessary to distinguish performance changes caused by neural signal drift, control-strategy learning, and gain changes.

## Representative Studies and Reproduction Information

### 1. EEG One-Dimensional Speed–Accuracy Experiment

McFarland and Wolpaw (2003) controlled a one-dimensional cursor with sensorimotor rhythm amplitude. In four longitudinal target tasks, they found that high gain favored targets at the ends and low gain favored central targets, and proposed adjusting gain according to the trend of accuracy related to target position. The study supports individualized adjustment; complete per-person parameters and effect sizes were not obtained from the public abstract, and it is not claimed that their adapter is optimal under all EEG paradigms (McFarland & Wolpaw, 2003, Appl Psychophysiol Biofeedback).

### 2. Intracortical BCI Feedback Control and a Fitts Counterexample

Willett et al. (2017a) used linear velocity decoding and exponential smoothing in three BrainGate2 participants. Varying gain and smoothing, they found that users could adapt their dynamics by reducing neural modulation under high gain and by braking more strongly under high smoothing. A separate study of two people (2017b) found that movement time was affected by the absolute target scale; translation and dial-in traded off with gain, producing a U-shaped total-time curve, and an empirical model using distance and the inverse square of target radius was proposed. The samples and experiments of the two studies may be related; the numbers should not simply be added to treat them as five independent participants. Abstracts, methods, and indexed result fragments were checked; data were not refitted.

### 3. User-Model-Based Parameter Optimization in 2019

Willett et al. (2019) fitted individualized feedback control models to data from three participants and predicted performance after changes in gain, smoothing, and target size/distance in held-out data. In online validation with another two participants, an optimized nonlinear velocity scale increased the dynamic range of speed and shortened target acquisition time relative to an already optimized standard decoder. The paper's main text also notes that some decoding methods differ greatly under direct comparison but show almost no difference after matching gain and smoothing, suggesting that decoding method and dynamic parameters need to be separated. Here only the formally published abstract and public full-text index were used; model fitting and effect-size calculations were not re-executed (Willett et al., 2019, Sci Rep).

### 4. Self-Calibrating Long-Term Communication

Jarosiewicz et al. (2015) showed that software could automatically mitigate nonstationarity in intracortical recordings, enabling a tetraplegic participant to perform self-paced point-and-click input on hour-to-day scales. The evidence pertains to the complete self-calibration method and system, not to gain change alone. The public abstract and publication information were checked; system stability is not taken as a guarantee for arbitrary baseline/gain adaptation (Jarosiewicz et al., 2015, Sci Transl Med).

## Limitations and Failure Conditions

- Gains cannot be compared directly without normalizing the decoding scale; errors in units, coordinates, or update period distort trajectories.
- High gain amplifies noise and bias, while excessive smoothing increases braking and feedback lag; smoothing cannot remove DC drift.
- Nonlinear dead zones may delete small intentions, and dynamic gain using target ground truth changes the task's information conditions.
- Fitts' law is an empirical model; the signal-independent noise of the measured iBCI can cause it to fail.
- Users adapt to control dynamics; offline reconstruction scores and simulation optimality do not guarantee true online optimality.
- This round did not run decoding or parameter searches on actual participant data; examples are mathematical simulations only, and specific thresholds and gains require independent validation.

## References

| In-text Citation | Authors/Institutions, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Nature | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| McFarland & Wolpaw, 2003, Appl Psychophysiol Biofeedback | McFarland DJ, Wolpaw JR. EEG-based communication and control: speed-accuracy relationships. | 28:217–231 | https://doi.org/10.1023/A:1024685214655 | Original human EEG study | Abstract; four targets and gain adjustment |
| Willett et al., 2017a, J Neural Eng | Willett FR et al. Feedback control policies employed by people using intracortical brain–computer interfaces. | 14:016001 | https://doi.org/10.1088/1741-2560/14/1/016001 | Human closed-loop study | Abstract and Cursor Dynamics; feedback, gain, and smoothing |
| Willett et al., 2017b, J Neural Eng | Willett FR et al. Signal-independent noise in intracortical brain-computer interfaces causes movement time properties inconsistent with Fitts' law. | 14:026010 | https://doi.org/10.1088/1741-2560/aa5990 | Human closed-loop study | Abstract and indexed methods/results; Fitts counterexample |
| Willett et al., 2019, Sci Rep | Willett FR et al. Principled BCI Decoder Design and Parameter Selection Using a Feedback Control Model. | 9:8881 | https://doi.org/10.1038/s41598-019-44166-7 | Original model and online validation | Formal abstract and main-text index; nonlinear velocity, dynamic matching |
| Jarosiewicz et al., 2015, Sci Transl Med | Jarosiewicz B et al. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface. | 7:313ra179 | https://doi.org/10.1126/scitranslmed.aac7328 | Long-term human online study | Public abstract; nonstationarity and self-calibration |
| Fitts, 1954, J Exp Psychol | Fitts PM. The information capacity of the human motor system in controlling the amplitude of movement. | 47:381–391 | https://doi.org/10.1037/h0055392 | Basic motor behavior research | Publication information and abstract; empirical regularity of natural movement |
| Thompson et al., 2014, J Neural Eng | Thompson DE et al. Performance measurement for brain–computer or brain–machine interfaces: a tutorial. | 11:035001 | https://doi.org/10.1088/1741-2560/11/3/035001 | Methodological consensus | Main-text index; continuous-task metrics and conventions |
