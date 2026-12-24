---
publish: true
type: method
title: Safety Limits and Emergency Stop for Brain-Controlled Commands
description: Explains the amplitude, rate, and feasibility limits on BCI requests, together with data freshness, independent safety supervision, protective stop, emergency stop, restart authorization, and validation evidence; distinguishes software algorithms from actual safety functions.
aliases:
- BCI command safety limiting
- Command saturation
- Emergency stop
- Protective stop
- Safety filter
- Safety limiting
- Brain-controlled emergency stop
- Safety supervision
review_status: needs_review
agent: GPT-6.2
---

# Safety Limits and Emergency Stop for Brain-Controlled Commands

> **One-sentence introduction:** Safety limiting and emergency stop for brain-controlled commands reduce the risk caused by erroneous intent or system failure by restricting the acceptable range of neurally decoded commands, identifying data invalidation and hazardous states, and applying appropriate stop and recovery management through independent and validated protective functions; ordinary software clipping, model rejection, and brain-controlled stop requests cannot by themselves be equated with a safety-rated emergency stop function (ISO 13850:2015; ISO 13849-1:2023; FDA, 2021, Implanted BCI Guidance).

## Quick Understanding

If a brain–computer interface misclassifies a noise fluctuation as sustained forward movement, limiting the maximum output speed can reduce part of the impact but cannot guarantee that no collision will occur. If the user asks to stop, the decoder may miss the request; if the acquisition software freezes, a continuous command may remain stuck at its last valid value. Even when the upper-level software displays "stopped", the physical actuator may still be braking, holding a load, or affected by a fault.

Safety design must therefore distinguish at least the following: whether a command is applicable, whether the command lies within the permitted range, whether the real device is in a confirmed safe state, whether independent protection is available, and how authorization is restored after a fault. Emergency stop is supplementary protection for hazardous situations, not a substitute for normal control, risk assessment, or other protective functions. For load-bearing exoskeletons, robots that contact the human body, and electrical stimulation devices, abrupt removal of power can itself create risk.

This node provides abstract control mathematics, risk analysis, the scope of standards, and a framework for research validation. It is not a safety certification, a medical prescription, or an engineering solution that can be connected directly to real actuators, and it provides no human-device limits, specific emergency stop circuits, braking parameters, or safety function configurations.

## Method Objectives and Applicability Conditions

### 1. Layers and Knowledge Boundaries

| Layer | Primary purpose | What it cannot replace |
| --- | --- | --- |
| Neural signal QC | Identify missing, abnormal, and inapplicable input | Detection of real physical hazards |
| Decoder rejection | Withhold an intent decision for low-confidence or out-of-distribution input | Independent device safety functions |
| Command limiting | Restrict the amplitude, rate of change, and semantics of ordinary control proposals | Safety-rated speed monitoring and braking |
| Shared control / safety filtering | Correct proposals within the range the model permits | Validated risk protection and redundancy |
| Independent safety supervision | Execute protective functions according to actual state and risk | The user's expression of intent |
| Stop and recovery management | Respond to cancellation, protective stop, or emergency stop and prevent unintended restart | Device-specific safety design and acceptance |

The inputs include raw neural commands, quality and confidence, source and timestamp, actuator state, environmental observations, task state, and independent safety state; the outputs include the ordinary restricted proposal, rejections together with their reasons, actual execution feedback, and a safety event log. The requirements, architecture, boundaries, and performance level of the actual safety functions must be determined by a qualified device and risk management team. A safety level cannot be inferred backwards from the validation accuracy of a neural model.

### 2. Stop Terminology

| Concept | Semantics | Distinguishing focus |
| --- | --- | --- |
| User stop intent | The user expresses an intention to stop through the BCI or another channel | Decoding errors are possible and cannot be taken directly as stopped |
| Ordinary / operational stop | Normal task completion, pause, or cancellation | Proceeds according to the device control design |
| Protective stop | Interruption of operation in order to reduce risk | Trigger conditions and recovery rules follow the device safety requirements |
| Emergency stop (E-stop) | A function designed to avoid or mitigate an emergency hazard | Supplementary protection, independent accessibility, and latched state |
| Safe state | A risk-controlled state determined by risk analysis | Not necessarily equal to power removal or to all speeds being zero |
| Reset and restart | Releasing the latched state and regaining execution authorization | Reset itself should not automatically start hazardous motion |

ISO 13850:2015 specifies the principles of the emergency stop function for machinery; IEC 60204-1:2016+A1:2021 concerns the electrical equipment of machines; and the terminology of ISO 10218-1:2025 can be used to understand functions such as protective stop, monitored standstill, and speed in industrial robots, although the latter explicitly excludes medical robots and several kinds of assistive devices. The terminology is borrowed here rather than applying its full set of requirements directly to all BCIs (ISO 13850:2015; IEC 60204-1:2016+A1:2021; ISO 10218-1:2025).

### 3. Different Risk Scenarios

Ordinary limiting for a pure on-screen cursor or a virtual scene is usually intended to stabilize interaction and avoid unintended input; if an action sends information, performs transactions, or triggers a physical device, corresponding confirmation and authorization are also required. Robots, wheelchairs, and exoskeletons involve speed, collision, contact force, load bearing, and braking. FES involves actual energy input into the human body, and protective measures must be determined by dedicated medical devices and a specialized team. A single uniform "safe speed" or a single STOP message cannot be defined as adequate protection for all of these systems.

## Basic Principles

### 1. Risk Chain and Layers of Protection

The emergence of a hazardous consequence can be conceptualized as

$$
z_t\to\hat i_t\to u_{\rm nominal}\to u_{\rm accepted}\to x_{t+1}\to H,
$$

where $z_t$ is the neural observation, $\hat i_t$ is the inferred intent, $u$ is the command, $x$ is the actual state, and $H$ denotes the hazardous consequence. A fault can occur at any link; the same erroneous intent can lead to different consequences in different environments and device states. A classifier's misclassification rate is not the probability of a hazardous consequence. Hazards can also occur when neural decoding is entirely correct, for example through mechanical failure, an abrupt environmental change, or failure of low-level control.

ISO 12100:2010 provides the general principles for risk assessment and risk reduction for machinery. An applicable design usually gives priority to inherently safe design and engineering safeguards before considering the necessary usage information and supplementary measures. One cannot first select a machine-learning threshold and then present its accuracy as proof of adequate risk reduction (ISO 12100:2010).

As an illustration, let $F$ be an abnormal command, $B$ the event that protection fails to prevent that command, and $H$ the hazardous consequence. For this specific causal path one can write

$$
P(F\cap B\cap H)=P(F)P(B\mid F)P(H\mid F,B).
$$

This does not cover other hazard paths, nor can dependent faults be treated as independent events. If the neural program and the protective program share a clock, processor, power supply, or sensor, common-cause failure may exist. One cannot simply multiply the error rates of two classifiers to prove that system risk is extremely low.

### 2. Scalar and Per-Axis Limiting

For an abstract ordinary command $u$, interval clipping is

$$
\operatorname{clip}(u,l,h)=\min(h,\max(l,u)).
$$

Per-axis clipping of a vector is $a_i=\operatorname{clip}(u_i,l_i,h_i)$. It is a mathematical operation that projects the command onto an axis-aligned box constraint. For a dimensionless two-dimensional example with $u=(2,1)$ and both axis ranges equal to $[-1,1]$, the result $(1,1)$ changes the direction; if the interface is expected to preserve direction, per-axis clipping is not necessarily appropriate.

Moreover, each per-axis magnitude being at most $b$ does not guarantee that the Euclidean norm is at most $b$; its upper bound is $\sqrt m b$ (for $m$ axes). The numerical range of one software variable is not a physical speed or force range; units, mapping gain, reference frame, and actuator dynamics must be explicit. NaN, Inf, a wrong data type, or an unknown coordinate cannot be turned into trustworthy input by numerical clipping.

### 3. Norm Limits and Weighted Spaces

For the Euclidean ball $\|a\|_2\le r$, the projection is

$$
a=
\begin{cases}
u,&\|u\|\le r,\\
r u/\|u\|,&\|u\|>r.
\end{cases}
$$

This expression preserves the direction of a nonzero vector but may change the magnitude on all axes. $r$ must use the same dimension as $u$. If the action combines different units, for example translational velocity and angular velocity, an unweighted norm cannot be taken directly; one may define a positive-definite matrix $W$ and use $u^\top W u$ to describe the normalized action scale. The weights change the relative meaning of the axes, and physical feasibility is usually not merely a ball or an ellipsoid.

The same task-space velocity, mapped through the Jacobian inverse of different robot configurations, may produce entirely different joint velocities. Limiting only the high-level vector does not guarantee that joint motion, contact force, or actual speed all remain within safe boundaries. Actual monitoring should target the physical variables corresponding to the risk and be designed independently by a specialized team.

### 4. Rate Limits, Smoothing, and Latency

In ordinary numerical control, a rate limit can be explained by the scalar recursion:

$$
a_k=a_{k-1}+\operatorname{clip}(u_k-a_{k-1},-r_-\Delta t,r_+\Delta t).
$$

where $r_\pm$ is the permitted rate of change for normal commands and $\Delta t$ is the chosen time step. It addresses a different problem from magnitude clipping: a magnitude limit acts on the current value, whereas a rate limit acts on the difference between adjacent values. Higher-order motion constraints also involve quantities such as the rate of change of acceleration (jerk). If the time step is wrong, samples are missing, or the coordinate frame changes, the numerical rate of change may lose its original meaning.

Low-pass smoothing can reduce short-term noise but introduces dynamic lag; a zero input may also leave a previous motion proposal in the filter state. Ordinary speed limiting and comfort smoothing must not be regarded as an emergency stop path. The braking behavior, mutual priority, and energy management of the actual protective stop and emergency stop are determined by the dedicated device design and should not be replaced by adjusting an ordinary neural mapping filter.

### 5. State-Dependent Feasible Sets and the Theoretical Boundaries of Safety Filtering

Let the ordinary control proposal be $u_{\rm nom}$ and the abstract feasible set in the current state $x$ be $\mathcal U(x)$. The minimal-modification idea can be written as

$$
u^*=\arg\min_{u\in\mathcal U(x)}\|u-u_{\rm nom}\|_W^2.
$$

If the set is nonempty, closed, and convex, and $W$ is positive definite, this projection usually has a unique solution. The actual physically feasible set may be nonconvex, change with state, and depend on an uncertain environment. If the solver reports infeasibility, the safety constraints must not be relaxed arbitrarily in exchange for a feasible solution; the situation must be handled by a validated risk disposition mechanism.

A control barrier function (CBF) can describe, in theory, the forward invariance of a safe set. For the control-affine system $\dot x=f(x)+g(x)u$, define the set $\mathcal C=\{x:h(x)\ge0\}$ and, under appropriate mathematical assumptions, consider the constraint

$$
L_fh(x)+L_gh(x)u+\alpha(h(x))\ge0.
$$

Ames et al. (2017) organize CBFs and performance objectives as a quadratic program. The theoretical guarantee depends on model accuracy, feasibility, the initial state, regularity, and the control implementation; when the state lies outside the safe set, the model is inaccurate, latency is present, or the actuator cannot realize the command, the invariance result for continuous systems cannot be invoked directly. Relative degree, discrete sampling, and uncertainty also require appropriate extensions. This passage is control-theoretic knowledge and provides no barrier functions, parameters, solver configurations, or protective implementation schemes for real devices (Ames et al., 2017, IEEE TAC).

### 6. Decoder Rejection, Non-Control States, and Hazardous False Triggers

For a probabilistic classifier $\hat p(k\mid z)$, common rejection logic relies on the maximum a posteriori, the predictive entropy, the inter-class margin, or OOD detection. Rejection expresses, at the model level, that no trustworthy intent is being output; it does not mean that the device has safely stopped. If the device is still executing a previous task, how to handle the rejection requires support from the device mode and independent protection.

A distinction must be drawn between:

- genuine non-control (the user did not request an action);
- an explicit stop intent;
- neural quality failure or insufficient data;
- the system lacking authorization to accept the current command;
- the current action being impossible to complete within the permitted conditions.

Encoding all of the above as an ordinary zero vector loses semantics and may lead downstream components to interpret an invalidation as a validated neutral input. For long-duration control tasks, event-level metrics of non-control false triggers are needed rather than merely counting cued movement classification accuracy.

### 7. Command Freshness and Independent Supervision

LSL or other streaming interfaces may involve buffering, latency, and reconnection. Let the current reference time be $t$, the command acquisition time be $t_c$, the actual receipt time be $t_a$, and the decision time be $t_d$; the data age can then be expressed as $A=t-t_c$. The time domains should be calibrated; a negative value of $A$ may indicate a clock error. Even when the connection is active, if the data source has not updated, the input may be stale.

Supervisory signals, heartbeats, and command age are different observations. A heartbeat only shows that a component is still running; it does not prove that its output is correct, that the neural data are valid, or that the device feedback is genuine. A software watchdog likewise does not automatically acquire functional safety properties; its failure modes, independence, diagnostic capability, and real response must be validated against the applicable standards and the specific system.

For reconnection and restart, it should be made explicit whether the old command has lapsed, what the real current device state is, and whether the configuration and authorization are still valid. Ordinary software reconnection should not be interpreted as re-authorizing physical motion. Unique request IDs, timestamps, versions, and acknowledgements can improve auditing but cannot replace independent execution protection.

### 8. Stop Response, Actual Stopping, and Energy States

The instants at which the user requests a stop, the system detects it, the device accepts it, the protective action begins, and the actual hazardous state is brought under control must be recorded separately. Let $t_{\rm req}$ be the request time, $t_{\rm ack}$ the acceptance time, and $t_{\rm observed}$ the time at which an independent observation reaches the specified state; one can then define

$$
L_{\rm request}=t_{\rm ack}-t_{\rm req},\qquad
L_{\rm outcome}=t_{\rm observed}-t_{\rm req}.
$$

The latency of an acknowledgement message is not the actual stopping time. For a simplified one-dimensional model with constant velocity, a fixed reaction delay, and constant deceleration, a kinematic derivation can show that the stopping distance includes both the motion during the reaction period and the motion during braking; when a real human-contact or load-bearing system does not satisfy the simple model, this estimate cannot replace professional measurement and risk analysis. This article does not derive braking limits or safety distances for real devices from it.

A speed of zero also does not mean that energy has been eliminated: actuators holding a posture, energy-storing mechanical components, and external loads may still present risk. Conversely, cutting power is not necessarily a safe action, especially for load-bearing, balancing, or human-support devices. The validated safe state should be defined according to the specific hazard and the device requirements.

The machine stop categories of IEC 60204-1 are usually distinguished as follows: category 0 (an uncontrolled stop by immediate removal of actuator power), category 1 (a controlled stop followed by removal of power), and category 2 (a controlled stop with power maintained). This is a conceptual explanation; in the applicable machinery standards framework, emergency stop usually employs category 0 or 1, with the specific choice and implementation depending on the risk and the applicable standard. Maintaining operation under category 2 cannot be called compliance with emergency stop requirements directly, nor can power removal be treated as a universal strategy for all medical devices. This round verified only the official IEC version information and the stop principles of public machinery regulations; no license for the full IEC text was obtained, and no claim is made to have reviewed the stop category clauses article by article (IEC 60204-1:2016+A1:2021; ISO 13850:2015).

### 9. Latching, Reset, and Restart of Emergency Stop

Emergency stop differs from a normal task pause. For applicable machinery, the emergency stop function must take priority for hazard disposition, must not be overridden by ordinary control commands, and must maintain the stop request until an appropriate deliberate reset. Reset means releasing the latched state and permitting restart according to established rules, not automatically resuming the previous motion. Other protective measures should remain effective.

The public text of Annex III 1.2.4.3 of Regulation (EU) 2023/1230 explicitly provides that emergency stop devices are supplementary to other protective measures and requires that releasing the device does not directly start the machinery. Its Article 54 gives a general application date of 2027-01-20 (with exceptions for some provisions), so this article, dated 2026-12-08, cites its design principles without presenting a regulation that does not yet apply generally as a set of currently binding obligations in their entirety (EU, 2023/1230, Annex III and Art.54).

BCI users may have motor impairments, and conventional pushbuttons may not be directly operable by the person concerned. Independent stop/intervention channels suited to the user and to support personnel should be determined through risk and accessibility design; a brain-controlled stop can serve as an additional means of user control, but its convenience must not be used to claim safety-rated emergency stop performance. The actual devices, responsibilities, and access methods must be validated by a qualified team according to the intended use, the user population, and the risk.

### 10. Functional Safety, Common-Cause Failure, and Independence of Validation

ISO 13849-1:2023 provides design and integration methods for the parts of a machine control system that perform safety functions. The performance level (PL) depends on architecture, probability of dangerous failure, diagnostic coverage, common-cause failure, and other design requirements; it is not a metric computed from decoding accuracy. Merely copying two ordinary applications onto the same computer does not automatically yield functional independence either.

The following shared dependencies need to be considered in the risk analysis:

- whether neural decoding, ordinary control, and protection share a computing platform, power supply, and communication;
- whether a situation exists in which a single sensor error affects control and monitoring at the same time;
- whether software updates, configuration errors, and restarts can cause several protections to fail simultaneously;
- whether the operator can actually reach and understand the stop control;
- how the real state and the recovery authorization are verified after a fault.

This article provides no PL calculation or safety circuit design. Whether the required safety performance is met must be determined by a qualified team on the basis of the complete standards, component data, operating environment, and validation results.

### 11. Applicability of Standards and Regulation

| Material | Primary object | Application boundary |
| --- | --- | --- |
| ISO 12100:2010 | Risk assessment and risk reduction for machinery | General principles; not equivalent to a medical risk file |
| ISO 13850:2015 | Design principles of the machinery emergency stop function | Applicability and exceptions must be verified |
| IEC 60204-1:2016+A1:2021 | Electrical equipment of machines | Does not automatically cover all medical systems |
| ISO 13849-1:2023 | Safety-related control systems of machinery | Scope of high-demand/continuous mode; not a decoding grade |
| ISO 10218-1:2025 | Industrial robots | The official scope excludes medical robots, prostheses, and others |
| ISO 14971:2019 | Risk management for medical devices | Full life-cycle risk management; not a general numerical limiting standard |
| FDA 2021 BCI Guidance | Implanted BCI; research in paralysis/amputation | Recommendations for non-clinical testing and clinical studies |
| 21 CFR §890.3480 (2025 edition) | Powered lower-limb exoskeletons in the United States | Special controls for a specific prescription device class |

(ISO 12100:2010; ISO 13850:2015; IEC 60204-1:2016+A1:2021; ISO 13849-1:2023; ISO 10218-1:2025; ISO 14971:2019; FDA, 2021, Implanted BCI Guidance; US CFR, 2025, §890.3480)

Medical devices and industrial robots have different user populations, operating environments, and applicable regulatory requirements. ISO 14971:2019 is a risk management framework for medical devices; the FDA 2021 final guidance addresses non-clinical testing and clinical trial design for implanted BCIs used in patients with paralysis or amputation and should not be generalized directly into complete regulation for all non-invasive research systems. The U.S. powered lower-limb exoskeleton provision classifies a specific prescription device as Class II and requires related software validation, hazard analysis, and mechanical, electrical, and other testing. This article makes no determination of applicability for specific products or jurisdictions.

## Implementation Workflow and Key Parameters

### 1. Risk-Driven Research and Validation Workflow

1. Define the intended use, users, environment, effectors, normal operation, and reasonably foreseeable misuse.
2. Have a qualified team identify the hazards, hazardous situations, risk chains, and required independent protection, and determine the applicable standards and regulatory requirements for the specific device.
3. Separate the neural readout, ordinary command processing, execution control, and safety-related functions, and define the information and authorization explicitly.
4. Validate numerical limiting, timing and mode semantics, failure logging, and target feasibility in pure software simulation; do not treat simulation results as proof of human safety.
5. Have a specialized device team perform fault analysis, acceptance of the independent protective functions, and measurement of actual stop feedback on a compliant non-human bench.
6. Conduct human tasks according to the approved research protocol, recording all failures, interventions, anomalies, and actual execution states.
7. Evaluate residual risk, accessibility, and long-term change; every model, software, or hardware update that affects safety is re-validated through the corresponding risk management process.

### 2. Parameter Objects and Responsibility Boundaries

| Object | Items of concern | Basis for confirmation |
| --- | --- | --- |
| command type / units | Speed, displacement, class, function request | Explicit semantics and units |
| normal mapping bounds | Range of the ordinary numerical output | Task model and software validation |
| rate / smoothing | Ordinary control dynamics | Actual timing, noise, and lag |
| confidence / OOD | Model rejection | Independent data and the cost of error |
| freshness / timeout | Freshness of commands and feedback | Measured data link |
| safety function limits | Control boundaries for real physical risk | Device, risk assessment, and professional validation |
| stop / reset / restart | Stop function and recovery authorization | Applicable standards, independent safety system |
| feedback validity | Trustworthiness of the actual device state | Calibration, diagnostics, bench testing |
| version and change control | Configuration and model changes | Risk file and validation records |

Ordinary mapping parameters and safety function limits must be managed separately. The true safety boundaries of a human-device system must not be searched autonomously by the training process of a neural classifier.

### 3. Numerical-Only Simulation Comparison of Limiting

```python
import numpy as np
u = np.array([2., 1.])       # synthetic, dimensionless 2-D input
box = np.clip(u, -1., 1.)
ball = u / max(1., np.linalg.norm(u))
print("box:", box, "norm:", np.linalg.norm(box))
print("ball:", ball, "norm:", np.linalg.norm(ball))
```

The example connects to no robot, wheelchair, human stimulator, or exoskeleton, and its numbers carry no physical safety meaning. It only illustrates the mathematical difference between per-axis clipping and norm projection. Real safety protection, limit selection, stopping, and reset are not implemented by it.

## Performance Evaluation and Quality Control

### 1. Layered Evaluation and Event Auditing

Report the misclassifications of the neural model, interventions of the ordinary command limit, acceptance/rejection of device requests, actual execution, and independent safety events separately. A suggested log contains fields such as `request_id, source_time, input_quality, raw_command, mapped_command, modification_reason, device_ack, observed_state, safety_event, reset_event, version`. The fields are suggestions for research records, not a safety communication protocol.

For non-control periods with an independent reference, report erroneous candidates per hour and actual erroneous actions, and state explicitly whether the denominator is the valid observation duration or the total run time. If protection successfully prevents an error, the original misclassification record should not be deleted. Conversely, if a device error occurs while neural decoding is correct, counting only neural-layer errors is likewise insufficient.

### 2. Limiting, Intervention, and Task Usability

For commands in the same coordinate frame and units, the ordinary mapping modification ratio can be defined as

$$
r_{\rm modify}=\frac{1}{N}\sum_k\mathbb1[\|u_k-a_k\|>\epsilon].
$$

$\epsilon$ is a reporting numerical tolerance, not a safety threshold. The distribution of modification magnitudes, their duration, the reasons for command rejection, and the task completion rate can also be reported. Frequent limiting interventions do not necessarily indicate adequate risk control; they may also indicate that the ordinary control mapping is poorly matched. Few interventions may likewise reflect failed detection or an overly simple test environment. The results should be interpreted together with independent hazard and actual-state references.

### 3. Evidence from Stop Testing

In compliant non-human testing, record the times of initiation, acceptance, start of the protective action, and confirmation of the real state separately, and report the response distribution, the maximum observed value, over-budget cases, and unsuccessful stops. Safety requirements often target behavior under specified worst-case conditions, and a P95 or a mean cannot replace these validations. The applicable load, task modes, power supply, communication, sensor states, and environmental conditions must be covered, with the specific test scope determined by the risk analysis and the standards.

Fault recovery testing must independently verify reset and startup, stale commands and identity state, re-authorization, and actual execution. The user interface displaying stopped, the log receiving an acknowledgement, and the real physical hazard being under control must each be demonstrated separately.

### 4. Low-Frequency Hazards and Statistical Upper Bounds

Even if a certain event occurs in none of $n$ independent, identically distributed trials, its probability cannot be declared to be zero. Under a binomial model, the one-sided 95% exact upper bound with zero events is

$$
p_{\rm upper}=1-0.05^{1/n}\approx 3/n.
$$

For example, if a synthetic set of 1000 independent trials contains no event, the corresponding upper bound is about 0.30%, not zero. Real safety testing often involves dependence, distribution shift, and uncovered failure modes; this calculation cannot be used to prove a functional safety level directly, nor can it replace fault analysis, component reliability, worst-case validation, and the applicable regulatory requirements.

### 5. Safety, User Control, and Long-Term Change

In authorized tasks, evaluate genuine user cancellation, normal stopping, spurious intervention, assistance burden, and task outcome together. For users who cannot directly operate conventional inputs, their actual accessibility should be assessed rather than inferring that the user has independent control solely from the experimenter's ability to stop. Long-term records must account for neural drift, fatigue, model updates, environmental change, and device aging. Independent validation of the stop function cannot be replaced by short-term task success rates.

## Relationship to Brain–Computer Interfaces

Neural decoding is subject to noise, distribution shift, false rejection, and false triggering. Compared with ordinary human–machine interfaces, brain-controlled systems may find it harder to determine whether a given stationary output reflects a user stop, an input failure, or a model bias. Safety limiting can improve the behavior of ordinary control proposals, but it requires independent physical risk protection, actual feedback, and explicit stop and recovery authorization.

Its relationship to the confidence thresholds and rejection node is that a model decision does not equal physical safety; its relationship to shared autonomy is that task assistance must not override independent protection and user cancellation; and its relationship to manipulator inverse kinematics, FES command mapping, and exoskeleton gait state machines is that correct geometry, command, and state logic still require dedicated device safety acceptance.

## Representative Studies and Reproduction Information

### 1. Counterfactual Evidence from Gating in a Brain-Controlled Exoskeleton

López-Larraz et al. (2016) studied cue-guided brain-controlled overground exoskeleton walking in three healthy participants and four patients with incomplete SCI. The system permitted execution only during specific periods. The authors estimated that if this period gating were removed, approximately 55.22±16.69% and 40.45±16.98% of trials would encounter unintended activation in the healthy group and the patient group, respectively. These proportions are results of the study's assumption that gating was absent, not the actual incidence of accidents without protection; they show that raw neural misclassification and post-protection system behavior must be separated. They do not support the claim that cue-based gating can serve as an independent safety function for a free asynchronous system (López-Larraz et al., 2016, Front Neurosci). The official abstract and the public full text were verified.

### 2. Theoretical Evidence for Control Barrier Functions

Ames et al. (2017) studied a method that organizes safe-set invariance and stability objectives as a quadratic program. Its contribution lies at the control-theory level and provides a basis for understanding model constraints, feasibility, and performance trade-offs. Real BCI systems also involve model mismatch, observation and actuation latency, and device safety requirements; the paper is not a BCI emergency stop implementation or a medical device certification. The official IEEE publication information and the opening of the public full text were verified, and the theoretical experiments were not repeated.

### 3. Verification of Standards and Regulation

This round verified the official ISO versions and scopes, the official IEC consolidated 6.1 edition information, the official EUR-Lex regulatory text of the European Union, the U.S. GovInfo annual regulations, and the entry point of the FDA final guidance. Two boundaries are specifically retained: ISO 10218-1:2025 does not apply to the medical robots and other equipment excluded from its scope; and the general application date of Regulation (EU) 2023/1230 is 2027-01-20, so the overall requirements that will apply in the future must not be claimed in advance as current obligations.

Some ISO and IEC standard texts are available only on a paid basis; this node cites only verifiable scopes, versions, and public principles and makes no claim to have performed an article-by-article compliance review of all normative clauses. Real projects should obtain the complete text of the applicable standards and professional compliance support.

## Applicability Limits and Failure Conditions

- Software clipping can only limit a given variable and cannot independently prove that actual speed, force, energy, or collision risk is controlled.
- Smoothing, rejection, and heartbeats can all fail; an ordinary stop command, a device acknowledgement, and the removal of the real hazardous state must not be conflated.
- The theoretical guarantees of mathematical constraints depend on assumptions about the model, state, feasibility, sampling, and execution; they are not equivalent to functional safety certification.
- Emergency stop is supplementary protection; releasing the emergency stop latched state should not automatically resume hazardous motion. Actual stop behavior cannot be inferred from a generic zero vector or from power removal.
- Human effectors such as load-bearing, contact, and stimulation devices require independent professional design; output limits from other studies must not be transplanted.
- The absence of incidents in a small sample and high classification accuracy cannot prove that risk is sufficiently low; the scope, version, and complete clauses of standards must be verified independently.
- This round did not conduct actual device risk assessment, stop testing, fault-injection benches, human trials, or safety certification, and this article does not serve as a directly deployable safety controller or emergency stop configuration.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| ISO 12100:2010 | ISO. Safety of machinery — General principles for design — Risk assessment and risk reduction. | 2010; official catalogue | https://www.iso.org/standard/51528.html | International standard | Risk assessment methods; official scope, complete paid text not obtained |
| ISO 13850:2015 | ISO. Safety of machinery — Emergency stop function — Principles for design. | 2015; official catalogue | https://www.iso.org/standard/59970.html | International standard | Emergency stop principles and scope; complete text not reviewed |
| IEC 60204-1:2016+A1:2021 | IEC. Safety of machinery — Electrical equipment of machines — Part 1: General requirements. | 2016+AMD1:2021; Ed.6.1 | https://webstore.iec.ch/en/publication/71256 | International standard | Electrical equipment, emergency-stop-related edition; complete paid text not obtained |
| ISO 13849-1:2023 | ISO. Safety of machinery — Safety-related parts of control systems — Part 1: General principles for design. | 2023; Ed.4 | https://www.iso.org/standard/73481.html | International standard | Methods for safety-related control systems and their scope |
| ISO 10218-1:2025 | ISO. Robotics — Safety requirements — Part 1: Industrial robots. | 2025; Ed.3 | https://www.iso.org/standard/73933.html | International standard | Scope of industrial robots and explicit exclusion of medical robots, etc. |
| ISO 14971:2019 | ISO. Medical devices — Application of risk management to medical devices. | 2019; Ed.3 | https://www.iso.org/standard/14971.html | International standard | Medical device risk management; not general device limits |
| EU, 2023/1230, Annex III and Art.54 | European Union. Regulation (EU) 2023/1230 on machinery. | Annex III 1.2.4.3; Art.54; consolidated text | https://eur-lex.europa.eu/eli/reg/2023/1230/en | Official regulation | Public stop and reset principles and the general application date 2027-01-20 |
| FDA, 2021, Implanted BCI Guidance | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation — Non-clinical Testing and Clinical Considerations. | 2021-05; Final Guidance | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing | Regulatory guidance | Scope of implanted BCI research; not full product certification |
| US CFR, 2025, §890.3480 | Office of the Federal Register. Powered lower extremity exoskeleton. | 21 CFR §890.3480; 2025-04-01 annual edition | https://www.govinfo.gov/app/details/CFR-2025-title21-vol8/CFR-2025-title21-vol8-sec890-3480 | Official annual edition of a regulation | A specific U.S. prescription device class and its special controls |
| Ames et al., 2017, IEEE TAC | Ames AD et al. Control Barrier Function Based Quadratic Programs for Safety Critical Systems. | 62:3861–3876 | https://doi.org/10.1109/TAC.2016.2638961 | Original control theory | Theoretical safe sets and optimization; not BCI certification |
| López-Larraz et al., 2016, Front Neurosci | López-Larraz E et al. Control of an ambulatory exoskeleton with a brain–machine interface for spinal cord injury gait rehabilitation. | 10:359 | https://doi.org/10.3389/fnins.2016.00359 | Human proof of concept | Abstract and public full text; cue-based gating, counterfactual false activation |
