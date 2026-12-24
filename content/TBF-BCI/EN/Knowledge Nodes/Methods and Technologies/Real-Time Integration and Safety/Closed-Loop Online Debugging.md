---
publish: true
type: method
title: Closed-Loop Online Debugging
description: Under real-time constraints and feedback conditions, perform layered diagnosis, calibration, verification, and controlled changes on the acquisition, synchronization, feature, decoding, execution, and feedback chain of a brain–computer interface, maintaining observable, reproducible, and safe system operation.
aliases:
- Closed-loop online debugging
- Online BCI calibration
- Real-time closed-loop validation
- BCI online troubleshooting
- Closed-loop real-time debugging
review_status: needs_review
agent: GPT-6.2
---

# Closed-Loop Online Debugging

> **One-sentence introduction:** Closed-loop online debugging is a methodological system that, under real-time operating conditions with actual feedback engaged, locates errors and faults in the BCI signal chain and control chain, calibrates models, and verifies latency, stability, functional performance, and abnormal-state behavior through independent testing (Schalk et al., 2004, IEEE TBME; Wilson et al., 2010, IEEE TBME; Jarosiewicz et al., 2013, J Neural Eng).

## Quick Understanding

The fact that an offline algorithm can identify a segment of recorded neural signals does not mean it can reliably control a real-time device. An online system also faces continuous input, computational deadlines, buffering and communication, hardware status, changes in user behavior after observing feedback, and signal nonstationarity. The object of closed-loop online debugging is not the single accuracy of some classifier but the entire system chain.

A typical chain is: **neural acquisition → time synchronization → preprocessing → features → decoding → control mapping → actual execution → feedback → changes in neural activity and behavior**.

Online debugging finds errors and faults; online calibration estimates or updates models and mappings; verification checks whether predefined technical requirements are satisfied; validation checks whether the system is fit for its intended use. The four are related but not equivalent. Running in real time does not by itself constitute a closed loop: if the user or system cannot obtain output feedback and thereby influence subsequent behavior, the system may still be performing real-time open-loop analysis.

## Method Objectives and Applicable Conditions

This node is a BCI engineering method spanning recording modalities, applicable to brain-controlled cursors, communication, robotics, neurofeedback, and approved closed-loop stimulation systems. Where stimulation is involved, actual human output, clinical programming, and hardware safety are governed by the specific approved protocol and professional team. The fault injection, simulation, replay, and control experiments listed here are intended only for phantom/simulation environments with human output disconnected, or for approved nonclinical system testing; they do not provide methods for altering human stimulation parameters or bypassing safeguards.

| Level | Input | Verifiable output |
| --- | --- | --- |
| Data source | Raw waveforms, timestamps, channel mapping | Complete signal with correct units, ordering, and timing |
| Signal processing | Reference, filtering, and feature windows | Causal features consistent with a known implementation |
| Decoding | Model, calibration data, and state | Class, probability, or continuous estimate with validity flag |
| Control | Decoder output and control constraints | Verified control commands and state changes |
| Execution and feedback | Commands, communication, and effectors | Actual execution and observable feedback |
| Safety and operations | Logs, quality status, and risk controls | Anomaly handling, fallback records, and traceable versions |

Schalk and colleagues' [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] organizes the system into four modules: data source, signal processing, user application, and operator interface. This architecture provides a basis for layered testing; this node further refines responsibility boundaries for synchronization, control, and actual output as an engineering clarification, not as a requirement that all BCIs use [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] (Schalk et al., 2004, IEEE TBME).

## Fundamental Principles

### 1. Closed-Loop Model and Distribution Shift

Let $x_k$ be the latent state of the user and environment, $y_k$ the neural observation, $z_k$ the feature, $u_k$ the decoded control variable, and $o_k$ the actual state of the effector. This can be abstracted as

$$
y_k=H(x_k)+v_k,\quad z_k=F(y_{\le k}),\quad
u_k=D_\theta(z_{\le k}),\quad o_{k+1}=G(o_k,u_k,w_k).
$$

Feedback makes subsequent $x_{k+1}$ depend on $o_{k+1}$ and on the user's perception of and reaction to it. $v_k,w_k$ denote noise or disturbance. For a stimulation system, the observation $H$ may also depend on the actual stimulation output. This expression is a unified information-flow representation and does not specify a clinical control law.

Offline training data are usually obtained under a specific task or an older model. After deployment, the user adjusts behavior after seeing or feeling the control result, and the input feature distribution and intent labels may change. Such closed-loop distribution shift makes open-loop goodness of fit insufficient to predict real control performance. Jarosiewicz and colleagues compared open-loop and closed-loop calibration in two participants with tetraplegia using matched amounts of calibration data and matched calibration-to-test intervals, providing direct human methodological evidence (Jarosiewicz et al., 2013, J Neural Eng).

### 2. Causality and Window Time Semantics

Let the sampling rate be $f_s$ and the feature use the most recent $N$ valid samples:

$$
z_k=F(y_{k-N+1},\ldots,y_k).
$$

The engineering definition of the corresponding sampling-window duration is usually $N/f_s$ (the interval between first and last sample is $(N-1)/f_s$). If the window advances by $H$ samples each time, the ideal update period is $H/f_s$. Windows may overlap; the number of updates is not the number of independent observations. The first output requires accumulating the necessary data, and the wait for each later update depends on where the event occurs, buffering, and scheduling—the entire window length should not be mechanically added to the computational latency of every update.

Online causal processing cannot access unknown samples after $k$. Common offline–online inconsistencies include:

- Bidirectional zero-phase filtering uses future data and cannot be run online as-is.
- Whole-segment means, standard deviations, or baselines depend on the future part of the test data.
- Frequency bands, channels, or features are selected using all trials before train/test splitting, causing information leakage.
- Offline resampling, interpolation, and event correction differ from online packet boundaries.
- A state filter is reset incorrectly at each data block, creating edge transients.

Testing should compare the offline reference implementation and the online implementation under **the same input, the same initial state, and the same causal rules**. If two algorithms inherently use different phase or temporal information, pointwise agreement should not be demanded, nor should the difference in results be misjudged as a programming error.

### 3. Time Budget: Sampling, Processing, and Actual Output

Wilson and colleagues decomposed BCI timing performance into ADC latency, data acquisition/processing, output devices, and other stages, and noted a time difference between issuing a display command and its actual presentation on the screen (Wilson et al., 2010, IEEE TBME).

The following events should be defined rather than recording only a single software completion time:

| Time marker | Definition |
| --- | --- |
| $t_s$ | Actual time of occurrence of the input sample or independent reference event |
| $t_b$ | Time at which the processing module obtains the data block containing that sample |
| $t_f$ | Time at which the feature is valid and available for decision |
| $t_d$ | Time at which the decoding decision is complete |
| $t_c$ | Time at which the control command is issued |
| $t_o$ | Time at which the effector actually executes or the feedback is actually presented |

End-to-end engineering latency is

$$
T_{\rm e2e}=t_o-t_s.
$$

If segmentation is performed along the single event chain above, the sum of the actual time differences of the segments is obtained; if events involve asynchrony, pipelining, overlapping windows, or concurrent execution, the per-segment means or maxima across trials cannot be mechanically added into an end-to-end latency for any particular trial. For tasks in which the time of intent is not directly observable, $t_s$ may only be a measured event proxy and cannot be called true brain-intent latency.

**Teaching example:** Suppose a simulation system without human output updates every 20 ms; a frame's processing time measured by timestamps is 8 ms, but buffering and feedback presentation together take 47 ms. Then the frame takes about 55 ms from the specified input event to actual feedback (provided these intervals do not overlap). The 8 ms cannot be used as the latency of the whole system. This number is a computational illustration, not a universal BCI experimental metric.

### 4. Real-Time Scheduling, Queues, and Overload

Let the update period be $T_u$ and the completion time of one processing pass relative to task release be $C_k$. Under the simplified single-task, no-extra-scheduling condition, $C_k>T_u$ means that pass cannot complete within one update period. Real systems must also consider preemption, multiple threads, drivers, resource locks, and communication. A mean run time shorter than the update period does not guarantee that deadlines will never be missed.

For a simplified single queue with arrival rate $\lambda$ and effective service rate $\mu$, long-term stability usually requires $\lambda<\mu$ (still dependent on the specific queueing conditions). Under sustained overload, buffers may grow without bound, so control commands come from increasingly old samples; even if packets are not dropped immediately, real-time performance has already failed.

The following must be distinguished:

- Data loss: gaps appear in the sampling sequence.
- Data staleness: samples are intact but exceed the freshness required for control.
- Computational timeout: a task misses its specified deadline.
- Duplication or reordering: the received data sequence no longer corresponds to true acquisition times.

For risky effectors, the safe behavior under overload must be predetermined from system risk and the approved design; it cannot be assumed that dropping the oldest or newest packet, holding the last command, or automatically resending is always safe.

### 5. Synchronization and Clock Drift

The local clocks of different devices may approximately satisfy

$$
t_B=a t_A+b+\epsilon(t_A).
$$

Here $a$ is the relative frequency scale, $b$ a fixed offset, and $\epsilon$ uncorrected jitter and nonlinear error. Synchronization must distinguish clock alignment from true input/output path latency. Network timestamps can correct some clock offsets but cannot automatically identify sensor-internal buffering, USB device latency, or screen refresh time.

Lab Streaming Layer (LSL) provides a framework for multi-stream timestamps and network clock synchronization; its formal 2025 paper reports that in one EEG/EMG alignment experiment the difference between the two signals was less than 0.5 ms after offset and jitter correction. That result is an empirical measurement for a specific configuration and does not guarantee the same precision for arbitrary devices, networks, and access paths (Kothe et al., 2025, Imaging Neurosci). LSL recording synchronization is also not a deterministic scheduling mechanism for safety-critical control.

### 6. Calibration, Intent Estimation, and User Adaptation

Initial calibration can obtain a model from task cues, real movements, or intent proxies under assisted conditions. Closed-loop calibration uses data generated while the participant is actually in control, but the labels still may not be true intent: for example, a cursor moving toward a target does not necessarily mean the user wanted to reach the target in a straight line at every instant.

Taking a linear state-space decoder as an example:

$$
\mathbf x_k=A\mathbf x_{k-1}+\mathbf w_k,\qquad
\mathbf z_k=C\mathbf x_k+\mathbf v_k.
$$

Here $\mathbf x_k$ can represent the task-defined movement state and $\mathbf z_k$ the neural features. The Kalman filter estimates by combining state prediction and observation update; the covariances, dimensions, and initial conditions of the process and observation models all affect the result.

Gilja and colleagues proposed ReFIT-KF, which re-estimates the decoding model using assumptions about closed-loop feedback-related intent and demonstrated repeatable high performance in long-term cursor-control studies in two monkeys (Gilja et al., 2012, Nat Neurosci). This shows the importance of matching training labels to real feedback conditions, but does not mean the same intent assumption applies to all users, language BCIs, or multi-degree-of-freedom mechanical control.

Two kinds of adaptation must be distinguished:

- The user learns to control the system; neural activity may change with feedback even if the model is frozen.
- Decoder parameters are updated; the output mapping may change even if the user's task is the same.

When both change simultaneously, simply comparing before/after accuracy cannot separate their respective contributions.

### 7. Nonstationarity and Monitoring

Neural activity, contact impedance, single-unit recordings on microelectrodes, reference, posture, and attention may change over time. These can be categorized as:

- Input quality changes, such as bad channels, saturation, or missing packets;
- Feature distribution changes, such as altered means or covariances;
- Changes in the mapping from input to intent, such as altered relationships due to different tasks or neural learning;
- Effector and feedback changes, such as altered latency, control gain, or display state.

Taking standardized features as an example:

$$
z_i(t)=\frac{x_i(t)-\mu_i}{\sigma_i}.
$$

The source and update strategy of $\mu_i,\sigma_i$ must be preserved; if the variance approaches zero, a validated implementation should be used and validity recorded. A fixed baseline, an adaptive baseline, and post hoc normalization over the whole data segment are not the same algorithm. Online updating cannot be used to eliminate all real task changes, nor can unconfirmed anomalous data be allowed to contaminate calibration statistics.

Jarosiewicz and colleagues demonstrated self-calibrating communication by automatically handling nonstationarity; Sussillo and colleagues trained more robust decoders using long-term historical data and synthetic perturbations (Jarosiewicz et al., 2015, Sci Transl Med; Sussillo et al., 2016, Nat Commun). These represent different routes: adaptation at deployment versus robustness enhancement at training time. The latter still requires validation on future data; the former also requires evaluation of update errors and fallback.

## Implementation Workflow and Key Parameters

### 1. Staged Debugging and Gate Criteria

The following stages are an engineering verification framework suggested by this node, synthesized from [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]]'s modular architecture, real-time latency studies, and medical-device software verification principles; they are not the only process prescribed verbatim by any regulator (Schalk et al., 2004, IEEE TBME; Wilson et al., 2010, IEEE TBME; FDA, 2023, Device Software Functions).

| Stage | Environment and task | Basis for entering the next stage |
| --- | --- | --- |
| Unit testing | Known inputs, synthetic features; human output disconnected | Values, units, boundaries, anomalous inputs, and version consistency |
| Offline replay | Fixed raw data, simulated causal reception | Agreement with reference implementation; no future-sample leakage |
| Real-time replay | Recorded data sent at real-time pace, output to a simulated environment | Deadlines, buffering, synchronization, missing packets, and logs verifiable |
| Software-in-the-loop (SIL) | Software controller with a virtual effector | Command semantics, state transitions, and abnormal conditions conform to design |
| Hardware-in-the-loop (HIL) | Actual device interfaces and safety simulation loads | Actual output, interfaces, timing, and protection behavior meet requirements |
| Controlled online verification | Approved human/animal study or specific nonclinical task | Function, safety, and usability under real feedback meet predefined endpoints |
| Post-release regression | Repeated testing and follow-up of a fixed version | Changes introduce no unacceptable new risk or regression defect |

When the verification conditions of the previous stage are not met, online trial and error with real users must not replace bench troubleshooting. For risky systems such as stimulation or motor assistance, entry into clinical verification and all safety states are determined by the approved protocol and the professional team.

### 2. Logging and Configuration Management

Every run should have a unique session ID, run ID, and build version. The following are recommended for retention:

| Category | Content |
| --- | --- |
| Raw data | Channel labels, units, sampling rate, reference, timestamps, serial numbers, and quality flags |
| Preprocessing | Filters, state initialization, resampling, masks, feature windows, and update period |
| Model | Model weights, architecture, input feature order, normalization, training data, and version |
| Runtime environment | Software/firmware versions, device identifiers, operating system, and important dependencies |
| Control | Command semantics, dimensions, version, state machine, and allowed operation boundaries |
| Feedback | Actual presentation and execution times, task, target, and external sensor status |
| Operations | Packet loss, timeouts, anomalies, manual intervention, recovery, and fallback |
| Data audit | Trial inclusion, withdrawal, change times, associated risks, and verification reports |

The purpose of retaining raw data and intermediate quantities is to locate the first module at which inconsistency appears; keeping only final accuracy or screenshots cannot reproduce the error. For human data, identifiable information should also be managed according to ethical and privacy requirements, and complete logs should not be made public by default.

### 3. Fault-Location Matrix

The following troubleshooting questions target bench/simulation environments and professionally approved data analysis. They must not be used to alter protection, power, or stimulation output while connected to a human.

| Symptom | Priority level to check | Independent verification idea |
| --- | --- | --- |
| Abnormal amplitudes on all channels | Units, gain, reference, and front-end status | Compare known input with recorded values; check unit conversion |
| Some channels misaligned | Channel index, bad-channel map, and model input | Verify ordering with an independent label list and marked data |
| High offline, low online scores | Causality, windows, train/deploy distribution, and feedback | Controlled comparison with causal replay and closed-loop calibration |
| Output noticeably delayed | Buffering, queues, time base, and effector | Unified clock and measurement of actual output events |
| Drift during control | Baseline, feature distribution, decoding, or feedback | Record agreement between frozen model and current statistics |
| Performance changes after feedback is enabled | Stimulation artifacts, true neural response, and task changes | Independent signal quality and control-condition verification |
| Intermittent non-response | Dropout, timeout, state machine, or hardware execution | Command acknowledgment, serial numbers, and exception logs |
| Different results after restart | Initialization, configuration loading, or version inconsistency | Regression test with fixed input and explicit initial state |

Debugging should use a reproducible fault, a falsifiable hypothesis, and a single or explicitly recorded change as the basic unit; changing several modules at once reduces the ability to localize. For risk-related faults, necessary protection must not be disabled to improve control scores.

### 4. Verification of State Machines and Exception Recovery

A research system can be abstracted into states such as initialization, standby, calibration, running, invalid data, fault, and recovery. A state definition must include allowed inputs, output permissions, transition conditions, and logging. The safe state is use-dependent: for some simulation tasks, updates may be stopped, while an actual system with therapeutic needs or mechanical loads may require a different strategy. A uniform "power off", "hold last output", or "restart immediately" must not be treated as the safe response for all clinical BCIs.

Tests should cover repeated messages, delayed messages, an old model version, no valid data, clock jumps, and communication recovery. Fault injection should be implemented only in simulation or approved nonclinical environments that comply with risk management. Verification should demonstrate that output behavior conforms to the predetermined design, not merely that the software did not crash.

### 5. Version Isolation in Closed-Loop Calibration

It is recommended to store separately: the original model, candidate models, calibration data, and final verification data. If the model is updated in real time, record the update time, model version, triggering reason, data quality, and independent evaluation. Fallback must be verified, including consistency of the model, normalization state, channel mapping, and state estimate; replacing only one weight file may still leave incompatible preprocessing.

Training performance after continual learning must not be used to claim generalization of a fixed model, nor may the target labels after an online task be used retroactively to change already-reported online predictions. Corrected metrics should be explicitly labeled as offline re-analysis.

## Performance Evaluation and Quality Control

### 1. Technical Real-Time Metrics

For $N$ actual updates, define latency observations $\ell_k$ and a predefined deadline $d_k$:

$$
r_{\rm miss}=\frac1N\sum_{k=1}^N\mathbf 1(\ell_k>d_k).
$$

The median latency, P95/P99, maximum observed value, proportion of valid samples, data staleness, duration of consecutive failures, and measurement clock error should also be reported. If a timeout produces no actual output, it should be counted separately as a failure rather than being included only in the latencies of successful outputs. The maximum observed value is not a formally proven worst-case execution time.

Performance tests cover reasonably expected configurations including maximum anticipated data flow, peripherals, interfaces, and background load. Passing the mean time while exceeding tail latency may still fail the control objective. Test duration and real task time must also be reported separately.

### 2. Decoding and Control Function

| Task type | Evaluation metric | Note |
| --- | --- | --- |
| Synchronous classification | Class accuracy, balanced accuracy, confusion matrix | Independent trials, class distribution, and rejection |
| Asynchronous control | False triggers per time or during no-control periods, misses, and trigger latency | Do not let a majority of rest samples mask false triggers |
| Continuous control | Target acquisition, time, path, trajectory error, and failures | Fixed target size, speed limits, and assistance conditions |
| Communication | Correct characters/minute, errors, correction, and user burden | Distinguish raw/language-model assistance and total time |
| Stimulation closed loop | Recording validity, state estimation, actual output, and clinical/functional endpoints | Correct control algorithm does not replace clinical safety |

(Thompson et al., 2014, J Neural Eng) provides a dedicated tutorial on BCI performance measurement; this table is an applied summary for online debugging and does not treat accuracies from different tasks as a single performance scale.

### 3. Boundaries of Information Transfer Rate

For an ideal discrete communication model with $K$ equiprobable classes, accuracy $P$, and errors uniformly distributed among the other classes, the number of bits per single selection is

$$
B=\log_2K+P\log_2P+(1-P)\log_2\frac{1-P}{K-1}.
$$

If each selection takes an average actual time of $T$ seconds, the ideal bits per minute is $60B/T$. At $P=0$ or $1$ the corresponding limits should be used. This expression cannot be applied directly to continuous control, asymmetric errors, asynchronous rejection, language models, or free-conversation tasks. An explicit time denominator including necessary waiting, confirmation, and failures should be used; the sampling interval must not be treated as the time of one selection; in information terms, it must also be clear whether below-chance error patterns can be remapped. Direct task metrics should be reported first for actual communication.

### 4. Safety and Regression Acceptance

A record is recommended for each requirement: requirement ID, risk ID, configuration, test method, independent ground truth or reference, predefined acceptance criterion, actual result, deviations, and review record. A failed item must not be converted to a pass by changing the threshold after the fact; if a requirement is changed, record the rationale, risk impact, and retesting.

IEC 62304 covers medical-device software life-cycle processes, ISO 14971 specifies medical-device risk management processes, and the FDA 2023 software submission guidance describes corresponding submission-documentation recommendations. The three have different responsibilities; a single online debugging report cannot replace life-cycle and risk management (IEC, 62304:2006+A1:2015; ISO, 14971:2019; FDA, 2023, Device Software Functions). Applicable versions and jurisdictions must be determined specifically; this round checked only official scope and versions and does not claim completion of conformity testing.

## Relationship to Brain–Computer Interfaces

Closed-loop online debugging is the engineering bridge that turns algorithm research into a genuinely usable neural interface. For scalp EEG BCIs, the focus includes event synchronization, artifacts, and cross-session calibration; for ECoG/intracortical BCIs, the focus includes neural feature drift, multichannel data rates, and movement-feedback dependence; for aDBS, sensory-feedback ICMS, and brain–spinal cord interfaces, stimulation–recording coordination, actual execution, and clinical risk constraints must also be added.

The FDA 2023 guidance on physiologic closed-loop control technology addresses medical devices that use physiological variables for closed-loop control and provides recommendations on design, nonclinical testing, animal studies, and labeling; not all research BCIs in which the user corrects actions by watching a screen automatically fall within its scope. Applicability must be determined from the intended use and whether the system automatically controls a physiological variable (FDA, 2023, Physiologic Closed-Loop Control).

## Representative Studies and Reproducibility Information

### 1. Modular BCI2000 and Real-Time Measurement

(Schalk et al., 2004, IEEE TBME) proposed the general-purpose [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] platform, describing the data source, signal processing, user application, and operator interface. It supports modularizing devices, algorithms, and tasks in research; it does not prove that any configuration has deterministic real-time performance.

(Wilson et al., 2010, IEEE TBME) measured latencies across several [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000|BCI2000]] configurations, sampling rates, and channel counts, distinguishing ADC, processing, and actual feedback output. The searchable full text, Table II describes the configurations, and in the Results the relationship of video output latency to channel count, sampling rate, and task differs from processing latency. The abstract and public manuscript excerpt <https://pmc.ncbi.nlm.nih.gov/articles/PMC3161621/> were checked; all measured latencies in Table II were not verified item by item, and no universal millisecond ceiling is stated.

### 2. Matched Human Comparison of Open-Loop and Closed-Loop Calibration

(Jarosiewicz et al., 2013, J Neural Eng) used a center-out-back cursor task in two BrainGate2 participants with tetraplegia to compare decoders calibrated with open-loop and closed-loop data, controlling the amount of calibration data and the calibration-to-test interval. The value of this design is that it isolates as far as possible the effect of feedback condition on the model. The formal abstract and publisher methods summary were checked; complete effect sizes, task denominators, and statistical tables were not obtained, and unverified improvement percentages are not reported.

### 3. ReFIT-KF Closed-Loop Intent Training

(Gilja et al., 2012, Nat Neurosci) demonstrated ReFIT-KF trained under closed-loop control assumptions in two monkeys and reported repeatable high performance years after implantation. Public manuscript: <https://pmc.ncbi.nlm.nih.gov/articles/PMC3638087/>. The formal abstract and related results excerpts were checked; the model was not run and all target-acquisition times for each animal were not recalculated. An animal cursor task must not be taken directly as clinical multi-degree-of-freedom control.

### 4. Self-Calibrating Communication in Humans

(Jarosiewicz et al., 2015, Sci Transl Med) used a virtual-keyboard point-and-click task in four participants with tetraplegia to compare retrospective target inference (RTI) calibration with standard calibration using cued targets. The original article reports that RTI calibration achieved typing speeds and accuracy comparable to standard calibration and demonstrated self-paced use over hours to days. Public manuscript: <https://pmc.ncbi.nlm.nih.gov/articles/PMC4765319/>.

Here target inference uses completed behavioral information for later calibration and does not mean future information may be used to rewrite past online decisions. The authors' paper contains specific results for each participant and typing condition; speeds, errors, and durations of each period were not recalculated table by table in this round, and the abstract "hours to days" is not used to claim that all people used the system independently for multiple consecutive days.

### 5. Enhancing Decoder Robustness at Training Time

(Sussillo et al., 2016, Nat Commun) trained decoders using long-term historical neural recordings and synthetic data perturbations to adapt to future recording changes. It provides a contrasting route to nonstationarity debugging, different from real-time self-calibration. The formal abstract and searchable full text <https://pmc.ncbi.nlm.nih.gov/articles/PMC5159828/> were checked; the model, training data, and independent test results were not recalculated.

### 6. Formal Study of LSL Multimodal Synchronization

(Kothe et al., 2025, Imaging Neurosci) formal paper doi:10.1162/IMAG.a.136 describes network data streams, timestamps, offset and jitter correction, and connection recovery. Public full text: <https://pmc.ncbi.nlm.nih.gov/articles/PMC12434378/>; in the EEG/EMG synchronization example the corrected difference is less than 0.5 ms. This round checked the formal abstract and figure-caption search excerpts and does not treat the result as a latency guarantee for all network hardware. [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]] requires retaining device-side buffering, drivers, software versions, network topology, and independent synchronization measurements, not merely comparing timestamp fields.

## Applicability Limits and Failure Conditions

- High offline accuracy, real-time processing, and a closed loop with real feedback are distinct evidence levels and cannot substitute for one another.
- Model self-calibration may absorb wrong labels or anomalous data, and user adaptation also changes the input distribution; independent testing and controlled changes are required.
- Mean latency, sampling rate, and update rate cannot describe tail latency, packet loss, stale data, and timeouts in actual execution.
- Without independent input and output events, end-to-end latency cannot be reliably decomposed; network timestamps do not automatically remove internal hardware latency.
- Fault recovery and safe states depend on system use and clinical risk and cannot be established by disabling protection for online trial and error.
- Bench verification, software life-cycle conformity, and clinical effectiveness all require independent evidence.

To be supplemented: independent benchmarks of real-time scheduling and worst-case execution time; complete data on per-condition latency, accuracy, and clinical endpoints for each representative study; public fault datasets for cross-modal online debugging; and full clauses of software, risk, and physiologic closed-loop standards applicable to the target medical device. This debugging matrix is a synthesized recommendation based on the literature and general engineering principles; no actual device was operated, and this is not a regulatory certification report.

## Related Nodes

Stimulation–Recording Timing Coordination; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Neural Recording Reference and Grounding Strategies|Neural Recording Reference and Grounding Strategies]]; Stimulation Parameter Coding and Sensory Calibration; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Closed-Loop Deep Brain Stimulation (aDBS)|Closed-Loop Deep Brain Stimulation (aDBS)]]; Brain-Triggered Spinal Cord Electrical Stimulation; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electromagnetic Compatibility and Electrical Safety Testing|Electromagnetic Compatibility and Electrical Safety Testing]]. Actual archives and backlinks have not been checked.

## References

| In-text citation | Authors/institution, year and title | Journal / release information | DOI / stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Schalk et al., 2004, IEEE TBME) | Schalk G et al. [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/BCI2000\|BCI2000]]: a general-purpose brain-computer interface (BCI) system | 51:1034–1043 | <https://doi.org/10.1109/TBME.2004.827072> | Method and platform paper | Formal abstract and research-institution records; modular architecture |
| (Wilson et al., 2010, IEEE TBME) | Wilson JA et al. A procedure for measuring latencies in brain-computer interfaces | 2010 Jul | <https://doi.org/10.1109/TBME.2010.2047259> | Engineering primary study | Formal abstract and public full-text excerpts; actual latency and output, tables not recalculated |
| (Jarosiewicz et al., 2013, J Neural Eng) | Jarosiewicz B et al. Advantages of closed-loop calibration in intracortical brain–computer interfaces for people with tetraplegia | 10:046012 | <https://doi.org/10.1088/1741-2560/10/4/046012> | Human methodological study | Abstract; two people, matched open/closed-loop calibration |
| (Gilja et al., 2012, Nat Neurosci) | Gilja V et al. A high-performance neural prosthesis enabled by control algorithm design | 15:1752–1757 | <https://doi.org/10.1038/nn.3265> | Animal primary study | Abstract and public results excerpts; ReFIT-KF and feedback intent |
| (Jarosiewicz et al., 2015, Sci Transl Med) | Jarosiewicz B et al. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface | 2015 | <https://pubmed.ncbi.nlm.nih.gov/26560357/> | Human primary study | Formal abstract and manuscript excerpts; four people and self-calibration |
| (Sussillo et al., 2016, Nat Commun) | Sussillo D et al. Making brain–machine interfaces robust to future neural variability | 7:13749 | <https://doi.org/10.1038/ncomms13749> | Primary study | Abstract and public full-text excerpts; training-time perturbation and historical data |
| (Kothe et al., 2025, Imaging Neurosci) | Kothe C et al. The lab streaming layer for synchronized multimodal recording | 3:IMAG.a.136 | <https://doi.org/10.1162/IMAG.a.136> | Method and software study | Formal abstract and PMC figure captions; synchronization example, not universal precision |
| (Thompson et al., 2014, J Neural Eng) | Thompson DE et al. Performance measurement for brain-computer or brain-machine interfaces: a tutorial | 2014 Jun | <https://pubmed.ncbi.nlm.nih.gov/24838070/> | Method tutorial | Formal abstract; performance-measurement principles, formulas not verified one by one |
| (IEC, 62304:2006+A1:2015) | IEC. Medical device software — Software life cycle processes | 2006+A1:2015 | <https://webstore.iec.ch/en/publication/22794> | International standard | Official catalog and scope; full clauses not obtained |
| (ISO, 14971:2019) | ISO. Medical devices — Application of risk management to medical devices | 2019 | <https://www.iso.org/standard/14971> | International standard | Official catalog and scope; not specific test limits |
| (FDA, 2023, Device Software Functions) | FDA. Content of Premarket Submissions for Device Software Functions | 2023-06 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/content-premarket-submissions-device-software-functions> | US regulatory guidance | Official page and searchable description; submission-documentation advice, not a complete verification method |
| (FDA, 2023, Physiologic Closed-Loop Control) | FDA. Technical Considerations for Medical Devices with Physiologic Closed-Loop Control Technology | 2023-09 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/technical-considerations-medical-devices-physiologic-closed-loop-control-technology> | US regulatory guidance | Official page; design, nonclinical, and labeling advice; specific scope to be determined |
