---
publish: true
type: question
title: "How Do Decoding Errors Propagate to Actuators?"
description: "Synthesizes the mechanisms by which decoding errors in continuous motor-control brain–computer interfaces propagate to actual movement through command mapping, temporal filtering, actuator kinematics, and closed-loop feedback, distinguishing error magnitude, systematic bias, temporal structure, and online task performance."
aliases:
  - "How do decoding errors propagate to effectors in BCIs?"
review_status: needs_review
agent: GPT-6.2
---

# How Do Decoding Errors Propagate to Actuators?

> **Core question:** In continuous motor-control brain–computer interfaces (BCIs), how do unintended control components produced by neural decoding become movement deviations through command mapping, gain, temporal filtering, and actuator dynamics? How do user feedback correction and robotic assistance alter this propagation process, such that decoding errors of the same magnitude produce different online task performance?

## Why Does It Matter?

A decoder output deviating from user intention does not mean that the actuator's position will deviate from the target by the same magnitude. For example, a persistent bias in velocity commands may cause the cursor to drift continuously, whereas short-term directional fluctuations may manifest as trajectory jitter. The two have different impacts on a user's performance in a target-reaching task. Cursor-drift observations in human BCIs and human closed-loop simulation experiments both support distinguishing systematic bias from the temporal structure of errors. (Perge et al., 2013, J Neural Eng; Marathe & Taylor, 2015, J Neural Eng)

Therefore, offline decoding accuracy is only part of control-system evaluation. Judging the motor consequences of errors also requires examining the physical meaning of decoder outputs, subsequent processing, and whether users can correct deviations based on feedback. Feedback-control studies in actual human BCIs have shown that control gain, smoothing parameters, and task requirements affect online performance. (Willett et al., 2017, J Neural Eng; Willett et al., 2019, Sci Rep)

## Scope and Operational Definitions

### Objects of Discussion

This node focuses on continuous motor-control BCIs (also called brain–machine interfaces, BMIs, in the relevant literature), using intracortical BCI cursor-control experiments with velocity control as direct evidence and human closed-loop simulation, shared control of robotic arms, and general robot kinematics as supplementary evidence.

Here, the cursor is treated as a virtual effector, and physical devices such as robotic arms as physical actuators. A cursor has no real joints, inertia, driving forces, or contact dynamics; therefore, error-propagation laws from cursor experiments cannot be applied to physical robots without qualification.

This node does not address erroneous action triggering caused by discrete classification errors, word errors in speech BCIs, muscle-force errors caused by functional electrical stimulation, or complete robot safety-control design.

### Distinguishing Errors at Different Levels

The following definitions are the operational framework adopted by this node to specify where errors are measured, not unified industry standards. Let $k$ be the discrete time step.

| Level | Notation or measurement | Meaning |
| --- | --- | --- |
| Decoding error | $e_d[k]=\hat u[k]-u^*[k]$ | Deviation of decoder output $\hat u$ from the reference intention $u^*$ for the same variable, coordinate, and time reference. |
| Command error | $e_c[k]=c[k]-c^*[k]$ | Deviation of the command $c$ sent to the controlled object from the defined reference command $c^*$ after gain, filtering, coordinate transformation, or shared control. |
| Execution tracking error | $e_{\mathrm{tr}}[k]=y[k]-y_{\mathrm{ref}}[k]$ | Deviation of actual output $y$ from the corresponding reference state $y_{\mathrm{ref}}$ received by the actuator; the reference state should have the same physical quantity as the output. |
| Task error | For example, $e_g[k]=p[k]-g[k]$ | Deviation of actual position $p$ from task goal $g$, or another task-defined degree of non-attainment. |

Decoding error and task error are not equivalent. For example, a cursor not yet having reached the target does not necessarily mean that the current velocity decoding is wrong; conversely, a device accurately tracking an erroneous velocity command may still produce a large task error.

When users with paralysis control a BCI, the true moment-by-moment movement intention usually cannot be obtained directly as in full-limb kinematics. Using goal direction, cued movement, or a fitted user control policy as the intention reference each rely on specific assumptions. Willett et al. decomposed decoded output into a model-estimated user control component and decoding noise; this is one inferential approach, not a direct observation of the error relative to true intention. (Willett et al., 2017, J Neural Eng; Willett et al., 2019, Sci Rep)

### Main Descriptive Dimensions of Error

- **Systematic bias:** A nonzero mean offset of the output over the long term or within local periods, such as an unintended persistent velocity component.
- **Random fluctuations and temporal structure:** The magnitude, frequency spectrum, or autocorrelation properties of errors, such as rapid jitter versus slowly varying errors.
- **Directional and cross-dimensional errors:** Deflection of output direction, or unintended movement in other dimensions accompanying movement in the target dimension.
- **State and time dependence:** Errors changing with recording conditions, control state, task phase, or calibration period.

The descriptions above may overlap; bias can change over time, and random errors need not be independent and identically distributed. Studies of signal instability in human BCIs and error-spectrum experiments support analyzing these properties separately rather than using a single error magnitude alone. (Perge et al., 2013, J Neural Eng; Marathe & Taylor, 2015, J Neural Eng)

## Existing Knowledge and Main Interpretations

### 1. Decoding Errors Enter the Execution System Through Command Mapping

A common continuous motor-control chain can be summarized as:

Neural activity → neural features → decoded output → command gain and filtering → actuator control commands → actual movement → user sensory feedback → subsequent neural activity.

In shared-control systems, environmental perception and machine autonomous policies may also intervene at the control-command generation stage. The order and variable definitions in specific systems are not entirely consistent. (Willett et al., 2017, J Neural Eng; Downey et al., 2016, J Neuroeng Rehabil)

For a fixed linear decoding mapping $\hat u[k]=Wz[k]+b$, where $z$ is the neural feature vector, $W$ is the decoding weight matrix, and $b$ is the intercept, if the features undergo an additive perturbation $\delta z[k]$ while the mapping is held constant, the difference between the two outputs is:

$$
\delta \hat u[k]=W\delta z[k]
$$

This is an algebraic relationship of the linear mapping. The elements of $W$ carry dimensions that convert units of each feature into units of the corresponding control variable; this shows that the effect of a feature perturbation depends on the weights and perturbation direction, not merely on the magnitude of change in each channel. This relationship does not include changes in true intention, nor can it independently describe a full Kalman decoder with recursive states.

Real human studies and computational simulations by Perge et al. indicate that changes in the apparent firing rates of neural units can produce directional velocity biases; changes in different neural units do not affect control equally. (Perge et al., 2013, J Neural Eng, Methods, Results 3.4–3.5)

### 2. Velocity Errors Accumulate into Position Errors Through Integration

In an ideal cursor model without boundary clipping, added assistance, or execution lag, if position is updated directly from a velocity command:

$$
p[k+1]=p[k]+\Delta t\,v[k]
$$

where $p$ is the position vector (for example, in m or screen-coordinate units), $v$ is the corresponding velocity (position units/s), and $\Delta t$ is the update period (s).

For a reference trajectory $p^*$ with the same update period, defining $\delta p=p-p^*$ and $\delta v=v-v^*$, subtracting the two equations gives:

$$
\delta p[N]=\delta p[0]+\Delta t\sum_{k=0}^{N-1}\delta v[k]
$$

Therefore, if the initial position is the same and the velocity error is a constant vector $b_v$, then:

$$
\delta p[N]=N\Delta t\,b_v
$$

A persistent velocity bias in this model causes position drift that grows with time. Velocity errors of alternating sign may partially cancel over some periods, but this does not guarantee accurate instantaneous trajectories or satisfaction of target-holding requirements.

This set of relationships is a simplified kinematic derivation organized from existing BCI velocity-integration implementations, not a new BCI experimental result. Real users can change subsequent commands, and the cursor may also have boundary constraints, so the equations above cannot be used directly to predict long-term bias in a real closed loop. (Chase et al., 2009, Neural Netw; cursor position update in Methods; Perge et al., 2013, J Neural Eng)

### 3. Gain and Smoothing Change the Magnitude and Temporal Structure of Errors

The velocity-decoding system studied by Willett et al. separately parameterized the mapping from neural activity to a low-dimensional control vector, the velocity gain, and temporal smoothing. This can be written as:

$$
v[k]=\alpha v[k-1]+(1-\alpha)\beta u[k]
$$

where $u$ is the decoded control vector before smoothing, $v$ is the cursor velocity, $0\leq\alpha<1$ is a dimensionless smoothing coefficient, and $\beta>0$ is the velocity gain (if $u$ and $v$ use different units, the gain includes the corresponding unit conversion).

For a reference output using the same parameters, assuming identical initial velocity and considering only an additive decoding error $e_d[k]$, one obtains:

$$
\delta v[k]=\alpha\delta v[k-1]+(1-\alpha)\beta e_d[k]
$$

Thus, in this first-order linear model:

- Gain changes the output scale of both the effective motor command and the error.
- Smoothing suppresses rapidly varying error components but also allows past errors to continue affecting current velocity.
- For a constant error $e_d=b$, the steady-state velocity bias is $\beta b$; increasing smoothing alone cannot eliminate this constant bias.

These conclusions are algebraic corollaries for a specific decoding dynamics and apply when parameters are fixed and there is no nonlinear clipping or other control intervention. Smoothing also affects user feedback correction, so actual online effects cannot be judged solely by the noise-reduction capability of the filter. (Willett et al., 2017, J Neural Eng; Willett et al., 2019, Sci Rep)

### 4. The Temporal Structure of Errors Determines How Easily Feedback Can Correct Them

In a human closed-loop BMI simulator, Marathe and Taylor varied error magnitude and spectral distribution and found that, even for errors of equal magnitude, low-frequency slowly varying errors were harder to correct than rapidly changing errors. The study also found that under specific conditions where slowly varying errors and feedback delay coexisted, reducing velocity gain could instead shorten target acquisition time. (Marathe & Taylor, 2015, J Neural Eng)

This observation is compatible with the kinematic relationship for accumulation of velocity errors, but it is not a universal frequency ranking across all actuators and control tasks. For example, tracking control, mechanical structure, and contact processes of physical robotic arms may respond differently to commands at different frequencies. It cannot be asserted from cursor experiments that high-frequency errors are always harmless in real robots.

### 5. Physical Actuators Also Include Kinematic and Tracking-Control Stages

If the decoder directly outputs joint velocities, or if end-effector movement commands are converted to joint velocities through inverse kinematics, joint errors and end-effector errors are affected by the robot configuration.

Differential robot kinematics gives:

$$
V=J(q)\dot q
$$

where $q$ is the joint coordinate, $\dot q$ is the joint velocity, $V$ is the end-effector velocity under the specified coordinate convention (which may include linear and angular velocity), and $J(q)$ is the corresponding Jacobian matrix.

At the same configuration, comparing only joint-velocity perturbations gives:

$$
\delta V=J(q)\delta\dot q
$$

For different actual and reference configurations, changes in the Jacobian matrix must also be considered, so the equation above cannot be treated as a complete trajectory error model. Near singular configurations, the realizability of some end-effector movement directions declines; when inverse kinematics is used to generate joint velocities, some commands near singular configurations may require very large joint velocities, and the actual result depends on the inverse-solution method and constraints. (Lynch & Park, 2017, Modern Robotics, Ch. 5)

This belongs to general robot kinematics, not an error-amplification factor that has been widely measured in human BCIs. Practical devices also need to distinguish reference-command error from execution tracking error; this node did not obtain direct BCI evidence that uniformly and quantitatively decomposes specific robotic-arm dynamics, actuation-force limits, and contact errors.

### 6. User Feedback, Adaptation, and Shared Control Alter Error Propagation

Human BCI users do not passively receive decoded output. By modeling the relationship between neural population activity and cursor state, Willett et al. found that users continue feedback correction after reaching a target and can change control strategies according to gain and smoothing conditions. (Willett et al., 2017, J Neural Eng)

Therefore, a decoding error in the closed loop changes the state of the controlled object, and the state change may in turn change the user's next control intention. Fixed neural input in offline replay cannot fully reflect this interaction. Experiments and simulations by Chase et al. also indicate that users can compensate for some decoding biases, and performance gaps between offline algorithms do not necessarily persist in online control. (Chase et al., 2009, Neural Netw)

Shared control further changes the mapping from decoded commands to the actuator. In robotic-arm grasping assistance, Downey et al. used:

$$
c=(1-\lambda)r+\lambda d
$$

where $c$ is the final translational velocity command, $r$ is the autonomous module's velocity command, $d$ is the BMI velocity command, and $\lambda$ is the dimensionless fusion weight denoted by $\alpha$ in the original paper. When the robot command and weights are fixed, the contribution of an additive error $\delta d$ in the BMI velocity command to the final command is $\lambda\delta d$.

This is a conditional algebraic interpretation of the fusion formula in the original study. If decoding errors also change the hand position, goal inference, or fusion weights, propagation across the entire task can no longer be simplified to a fixed multiplier. Shared control itself may also produce erroneous goals or inappropriate commands. The original study demonstrated functional gains from specific grasping assistance but did not separately estimate propagation coefficients for various decoding errors. (Downey et al., 2016, J Neuroeng Rehabil, Methods)

## Key Studies and Evidence

### 1. From Neural Signal Instability to Cursor Drift: Perge et al. (2013)

- **Participants and conditions:** The study analyzed within-day neural-signal changes in human participants with implanted intracortical electrodes; two of them had closed-loop cursor-control evaluation data (S3: 108 evaluations; A1: 20 evaluations).
- **Design:** The study combined actual cursor trajectories, analyses of apparent firing-rate changes, and computational simulations to examine the relationship between neural-signal changes and directional bias.
- **Actual results:** Results 3.5 reports significant directional bias in 61/108 evaluations (about 56%) for S3 and in 3/20 evaluations (15%) for A1. When severe, bias may prevent the cursor from reaching the target.
- **Simulation results:** In Fig. 5, changing the mean firing rate of simulated neural units produced persistent directional bias; changing tuning direction produced rotated trajectory distortion; increasing noise produced jitter.
- **Limitations:** The perturbations in the simulation were artificially set, whereas the human signal changes were actual observations. The authors noted that the global rotated distortion shown in the simulation was not observed in the real participants' trajectories, possibly related to adaptation; not all simulated error patterns can be treated as phenomena measured in humans.

The per-person results in the main text are more specific than the summary in the abstract, so the per-person statistics from Results 3.5 and Table 1 are used here, and 56% is not reported as a pooled incidence across both participants.

(Perge et al., 2013, J Neural Eng; full text Methods, Results 3.4–3.5, Fig. 5–7, Table 1)

### 2. Error Magnitude, Spectrum, Feedback Delay, and Gain: Marathe and Taylor (2015)

- **Participants and task:** Human participants manipulated an on-screen cursor through wrist movement to perform a target-reaching task in a closed-loop BMI simulator; implanted neural signals were not directly used to drive the cursor.
- **Experimental design:** The system varied the magnitude, frequency composition, feedback delay, and command gain of simulated decoding errors to examine their independent and interactive effects on target acquisition.
- **Main results:** Errors of comparable magnitude were harder to correct when they had larger slowly varying components; when low-frequency errors and delay coexisted, reducing velocity gain could instead speed target acquisition.
- **Support and limitations:** This is human closed-loop simulation evidence directly manipulating error properties, supporting that error magnitude alone is insufficient to predict task performance. The known additive errors in the simulator make it easy to control variables, but cannot directly represent the error distribution of real human neural decoding.

(Marathe & Taylor, 2015, J Neural Eng; PubMed abstract and PMC-indexed abstract)

### 3. Offline Decoding Quality and Online Control Adaptation: Chase et al. (2009)

The study compared decoding methods including the population vector algorithm (PVA) and the optimal linear estimator (OLE) in offline simulation and closed-loop experiments. The study reported that the advantages of some methods in offline reconstruction were markedly reduced in online control, that users could compensate for certain types of decoding bias, and that errors in estimating decoding parameters could reduce the performance of theoretically optimal methods.

This study provides evidence that offline error and closed-loop function do not correspond in a simple way, but it does not mean that all systematic bias can be eliminated through learning, nor that offline evaluation is without value.

(Chase et al., 2009, Neural Netw; journal abstract and relevant Methods paragraphs indexed by PMC)

### 4. Control Strategies and Parameter Evaluation in Real Human BCIs: Willett et al. (2017, 2019)

The 2017 study used human intracortical BCI cursor tasks and modeled the relationship among user control commands, the target, cursor position, and velocity. The study found that users adjusted neural activity according to control gain and smoothing characteristics and continued error correction near the target.

The 2019 study further used data from three BrainGate2 participants to evaluate cursor control under different gains, smoothing parameters, target radii, and distances. An individualized feedback-control model could predict performance changes caused by changes in parameters and task conditions in held-out data.

These two studies support evaluating decoding parameters in closed-loop models and real online tests, but do not provide a general error-propagation function for physical actuators. The two papers also should not be mechanically regarded as mutually independent large-sample clinical replications.

(Willett et al., 2017, J Neural Eng; abstract and PMC-indexed model description; Willett et al., 2019, Sci Rep; abstract and PMC-indexed Methods and model-validation paragraphs)

### 5. Command Remapping in Shared Control: Downey et al. (2016)

Two participants with tetraplegia used a BMI to control a robotic arm and completed object-transport tasks with and without vision-guided grasping assistance. The study fused neurally decoded velocity commands with autonomous robot commands using weights that varied with position; results showed improved performance under the assistance condition.

This study is an example in which decoded output is not the final execution command in a real robotic arm. It did not independently manipulate the direction, magnitude, or spectrum of decoding errors, so the proportion of error attenuation cannot be inferred from the amount of functional improvement, nor can it prove that the autonomous module does not introduce new errors.

(Downey et al., 2016, J Neuroeng Rehabil; journal Methods, abstract)

## Current Best-Supported Answers

1. **Decoding errors first affect control commands and then become movement deviations through the execution system.** The propagation relationship depends on whether the decoded output is position, velocity, or another movement variable, as well as subsequent mapping and processing. For a simple velocity-integration system, persistent bias can accumulate into position drift; cursor drift related to neural-signal changes has been observed in human iBCIs. (Chase et al., 2009, Neural Netw; Perge et al., 2013, J Neural Eng)
2. **Error magnitude is not the only determinant.** Systematic bias, temporal correlation, spectral distribution, and command gain all affect final performance. In the human simulator, slowly varying errors of the same magnitude were harder to correct than rapid fluctuations, but this conclusion is subject to task conditions. (Marathe & Taylor, 2015, J Neural Eng)
3. **Gain and smoothing alter both errors and user control dynamics.** Some errors can be suppressed by filtering, while persistent bias does not necessarily disappear with smoothing. Real users also adjust their control strategies, so parameters should be evaluated using online data rather than only comparing offline reconstruction errors. (Willett et al., 2017, J Neural Eng; Willett et al., 2019, Sci Rep)
4. **Propagation through physical actuators also depends on kinematics, tracking control, and assistance strategies.** The relationship from joint velocities to end-effector velocity varies with configuration; shared control can change the actual contribution of decoded commands, but its functional gains do not mean that decoding itself is more accurate. (Lynch & Park, 2017, Modern Robotics; Downey et al., 2016, J Neuroeng Rehabil)
5. **Closed-loop errors cannot be generalized as a fixed unidirectional amplification factor.** Users can compensate for some decoding biases, and state changes in the controlled object also affect subsequent commands. Existing evidence supports evaluating command errors and actual task performance together, but is insufficient to provide a unified error-propagation model across BCIs, tasks, and actuators. (Chase et al., 2009, Neural Netw; Willett et al., 2019, Sci Rep)

## Evidence Quality and Inference Boundaries

- **Limits of intention ground truth:** Moment-by-moment true intention of users with paralysis usually cannot be measured directly. Goal-direction assumptions, fitted control policies, and offline movement references each have different errors and cannot be called true decoding error without qualification.
- **Direct versus auxiliary evidence:** Perge and Willett et al. provide real human BCI data; Marathe and Taylor's study is human closed-loop simulation; Lynch and Park provide robot kinematics theory. Their objects of study and inferential capabilities differ.
- **Causality:** Artificially injected simulated errors can examine the impact of specific perturbations; observations of human firing-rate changes and cursor drift, model analyses, and simulations support mechanistic interpretations but do not prove that all neural-signal changes cause errors in the same way.
- **Model conditions:** The linear mapping, velocity integration, and first-order smoothing formulas all use explicit simplifying conditions. The Jacobian relationship belongs to differential kinematics at a specified configuration. Nonlinear clipping, boundaries, contact, dynamic feedback, and authority switching in actual systems may alter the propagation relationship.
- **Samples and translation:** Real human studies have limited samples; multiple evaluations or trials are not equivalent to multiple independent participants. Cursor reaching and physical robot grasping are different tasks; error magnitude or completion time in one task cannot be treated as a clinical safety threshold.
- **Source coverage:** This round was a targeted search, not a systematic review. Direct access to some PubMed, PMC, and publisher pages was restricted; only actually obtained indexed abstracts, original passages, and accessible full text were used, with verification scope noted item by item. Details from full texts that were not obtained are not filled in.

## Open Questions

The following are questions that the evidence verified in this node cannot yet adequately answer; their presence does not mean that no research exists in the relevant fields:

- How can decoding error, user intention changes, command-processing error, and physical execution tracking error be estimated separately in real human BCIs, and how can estimation uncertainty be quantified?
- Under matched tasks and error magnitudes, how large is the impact of decoding errors with different spectra, directions, and cross-dimensional correlation structures on physical robotic-arm operation?
- When a device contacts an object, switches control modes, or reaches movement limits, how do decoding errors affect task failure and safety-related metrics?
- During long-term use, how can the compensation capabilities of user adaptation, automatic calibration, and shared control for persistent errors be evaluated separately?

## Related Nodes

- _How Does Closed-Loop Latency Affect Control Performance?_: Further discusses feedback timing constraints and the interaction between gain and error.
- _What Are the Bottlenecks in Continuous Multi-Degree-of-Freedom Control?_: Further discusses cross-dimensional erroneous movement, independent control capability, and task evaluation.
- _How Can [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Shared Control|Shared Control]] Preserve User Autonomy?_: Further discusses command fusion, machine intention inference, and user error-correction authority.

The above nodes have been delivered in earlier construction tasks and are currently cited as plain text.

## References

| Main-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Perge et al., 2013, J Neural Eng) | Perge JA, et al. 2013. Intra-day signal instabilities affect decoding performance in an intracortical neural interface system. | Journal of Neural Engineering, 10(3):036004. | [DOI](https://doi.org/10.1088/1741-2560/10/3/036004) · [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3693851/) | Original human iBCI study and computational simulation | Verified PMC full-text Methods, Results 3.4–3.5, Fig. 5–7, Table 1; uses per-person statistics from the main text and distinguishes measured from simulated findings. |
| (Marathe & Taylor, 2015, J Neural Eng) | Marathe AR, Taylor DM. 2015. The impact of command signal power distribution, processing delays, and speed scaling on neurally-controlled devices. | Journal of Neural Engineering, 12(4):046031. | [PubMed](https://pubmed.ncbi.nlm.nih.gov/26170261/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4547796/) | Original human closed-loop simulation study | Verified PubMed and PMC indexed abstracts and bibliographic information; direct page access was restricted, full text was not obtained, and unverified exact effect sizes are not reported. |
| (Chase et al., 2009, Neural Netw) | Chase SM, Schwartz AB, Kass RE. 2009. Bias, optimal linear estimation, and the differences between open-loop simulation and closed-loop performance of spiking-based brain-computer interface algorithms. | Neural Networks, 22(9). | [PubMed](https://pubmed.ncbi.nlm.nih.gov/19502004/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2783655/) · [Journal](https://www.sciencedirect.com/science/article/pii/S0893608009000951) | Original BCI experiments and computational simulation | Verified journal and PubMed indexed abstracts and PMC-indexed cursor-update description; supports velocity-integration implementation, offline/online differences, and partial bias compensation. |
| (Willett et al., 2017, J Neural Eng) | Willett FR, Pandarinath C, Jarosiewicz B, et al. 2017. Feedback control policies employed by people using intracortical brain-computer interfaces. | Journal of Neural Engineering, 14(1):016001. | [DOI](https://doi.org/10.1088/1741-2560/14/1/016001) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27900953/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5239755/) | Original human iBCI study and feedback model | Verified indexed abstract, model description, and paragraphs related to figure captions; supports user feedback correction and parameter adaptation; true intention is estimated by the model. |
| (Willett et al., 2019, Sci Rep) | Willett FR, Young DR, Murphy BA, et al. 2019. Principled BCI Decoder Design and Parameter Selection Using a Feedback Control Model. | Scientific Reports, 9:8881. | [DOI](https://doi.org/10.1038/s41598-019-44166-7) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/31222030/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6586941/) | Original human iBCI study and feedback-model validation | Verified publisher and PubMed indexed abstracts and PMC-indexed paragraphs on the model and parameterization; supports evaluation of parameters and task conditions in three participants; direct journal-page access was restricted. |
| (Lynch & Park, 2017, Modern Robotics) | Lynch KM, Park FC. 2017. Modern Robotics: Mechanics, Planning, and Control. | Cambridge University Press, Chapter 5: Velocity Kinematics and Statics. | [Author companion teaching resources Ch. 5](https://modernrobotics.northwestern.edu/chapters/chapter5/) · [Velocity Kinematics and Statics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/velocity-kinematics-and-statics/) | Robotics textbook and author companion teaching resources | Verified author companion resources and publisher chapter index; supports Jacobian relationships, singular configurations, and velocity realizability; not BCI experimental evidence. |
| (Downey et al., 2016, J Neuroeng Rehabil) | Downey JE, Weiss JM, Muelling K, et al. 2016. Blending of brain-machine interface and vision-guided autonomous robotics improves neuroprosthetic arm performance during grasping. | Journal of NeuroEngineering and Rehabilitation, 13:28. | [DOI](https://doi.org/10.1186/s12984-016-0134-9) · [Journal full text](https://link.springer.com/article/10.1186/s12984-016-0134-9) | Original human iBCI shared-control study | Verified journal and PMC indexed abstracts and the fusion formula and weight definitions in Methods; supports command fusion and functional gains in a real robotic arm; did not measure independent error-propagation coefficients. |
