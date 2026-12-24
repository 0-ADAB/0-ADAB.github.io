---
publish: true
type: method
title: Fault Detection and Degraded-Mode Control
description: Through fault analysis, online quality monitoring, independent diagnosis, and constrained state transitions, maintain verified safety functions or enter a use-relevant degraded state when a brain-computer interface is abnormal, and evaluate fault coverage and recovery capability.
aliases:
- Fault detection and isolation
- Fault-tolerant control
- Graceful degradation
- FDI
- FTC
- Fault diagnosis and fault-tolerant control
review_status: needs_review
agent: GPT-6.2
---

# Fault Detection and Degraded-Mode Control

> **One-sentence introduction:** Fault detection and degraded-mode control turns device and algorithm abnormalities into observable, decidable state information and, based on risk analysis, selects verified responses that limit the impact of abnormalities on brain-computer interface function and safety (Isermann, 2005, Annu Rev Control; Zhang & Jiang, 2008, Annu Rev Control; ISO, 14971:2019).

## Quick understanding

A brain-computer interface may continuously produce control commands that look plausible but are in fact wrong. For example, an EEG channel that saturates is treated by software as low-power activity, stale neural data are decoded repeatedly, or a stimulation artifact is identified as a physiological state requiring more treatment. The fact that a device has not crashed does not prove that the system has no fault.

Fault detection answers "is something abnormal"; fault isolation answers "which component or path might be involved"; fault diagnosis further estimates the nature and extent of the abnormality; fault tolerance and degraded-mode control answer "given the known uncertainty, how can verified safety functions be maintained". Recovery is a separate state transition that requires verification that the fault has been removed and the relevant conditions are met, not merely clearing an alarm.

The core of this node is: **abnormal observation → quality and diagnostic determination → risk-related state transition → verification of actual output → controlled recovery**. Degradation does not necessarily mean reducing stimulation intensity or cutting power; for some therapeutic and motor-assistance devices, the sudden loss of normal function may itself create danger. The safe state depends on the specific use and risk, and there is no uniform default action applicable to all BCIs.

## Method objective and applicable conditions

Applicable to continuous or asynchronous BCIs, bidirectional sensory interfaces, therapeutic closed-loop stimulation, and brain-controlled assistive devices. The objective is to verify that the system can identify the defined abnormalities and maintain the necessary functions or enter the predetermined state within the approved operating constraints; it does not guarantee that all unknown faults can be identified.

| Object | Input | Output |
| --- | --- | --- |
| Quality monitoring | Raw neural data, timestamps, device state | Data validity, abnormality indicators, and candidate causes |
| Fault diagnosis | Independent measurements, models, events, and module states | Fault detection, isolation, severity, and uncertainty |
| Degraded-mode control | Fault state, risk, and current function | Verified mode and actual output |
| Recovery | Evidence that the fault is cleared, versions, and calibration state | Controlled return or continued restricted operation |
| Verification | Bench/simulation fault ground truth, system logs | Evidence of detection, latency, coverage, and risk-related behavior |

This document is about system safety and research methods; it does not provide patient stimulation adjustment values, degraded-mode logic for specific human devices, or protection-bypass schemes. Fault injection, deliberate perturbation, and abnormal-output verification are used only in simulation, benches, non-human loads, or specially approved non-clinical environments with the human output disconnected; actual clinical devices are operated by professional teams according to approved risk controls.

## Basic principles

### 1. Fault, error, failure, and hazard

The following engineering working definitions are used, without presenting them as the verbatim terminology of any standard:

- Fault: the cause or abnormal state in which a component or process deviates from expected conditions.
- Error: a deviation of internal data or state from the correct value.
- Failure: the inability of the system to provide the required function under specified conditions.
- Hazard: a potential source of harm; a hazardous situation is a circumstance in which a person or other object is exposed to a hazard.

For example, a clock reset in the acquisition driver is a fault, a feature window containing discontinuous samples is an error, and an erroneous control output is a functional failure; if the device connected has mechanical or therapeutic effects, a hazardous situation may further result. Not every error causes harm, and not all risks come from hardware faults. Design errors, misuse, mislabeling, model drift, and hazards under normal conditions of use likewise require risk evaluation (ISO, 14971:2019).

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]], availability, and safety are also distinct: reliability concerns the continued performance of a function over a specified period, availability concerns whether the system is usable when needed, and safety concerns unacceptable risk. A system that frequently drops out may reduce some erroneous outputs but is unavailable; a system that always produces output may appear highly available yet be unsafe. A single "online rate" cannot replace all risk-control evidence.

### 2. Fault classification and observability

| Category | Representative abnormality | Possible observables and limits |
| --- | --- | --- |
| Electrodes and front end | Contact change, bad channel, saturation, reference contamination | Flat line, clipping, spectrum, impedance, shared components; different causes may look similar |
| Data transmission | Packet loss, duplication, out-of-order arrival, stale data | Sequence numbers, raw timestamps, queues, and data age |
| Clock | Frequency drift, restart, jump | Independent event alignment, residuals, time-segment identifiers |
| Software | Resource exhaustion, timeout, abnormal state, unit or ordering errors | Logs, independent outputs, checksums, and runtime monitoring |
| Model | Feature-distribution drift, wrong model, mismatch, unavailable classes | Input contract, version, confidence, independent labels, or task performance |
| Execution | Command not executed, actual state inconsistent with command | Independent feedback at the execution end or an appropriate non-human load |
| User and environment | Fatigue, movement change, EMG, EMI | Physiological and task covariates; not every change should be treated as a fault |

Detecting an abnormality is not the same as determining the root cause. Two different faults may produce the same residual (non-isolable), and some latent faults have no independent observable evidence in routine data. If fault types cannot be distinguished, the diagnostic uncertainty should be stated explicitly rather than forcing a classification. Observability, independent measurements, and explicit fault models must be designed (Isermann, 2005, Annu Rev Control).

### 3. Rule-based and consistency-based detection

Applicable where clear physical or interface constraints exist, such as the validity of data units, sampling rates, channel order, sequence numbers, timestamps, model input dimensions, and device states. If the object checked is a message with a defined format, integrity can be verified against the protocol contract; but passing a transmission check does not prove that the data correspond to the correct patient, the correct sensor, or the current moment.

For neural recordings, the $k$-th data window can be assigned a valid fraction

$$
q_k=\frac{N_{{\rm valid},k}}{N_{{\rm expected},k}}.
$$

The numerator must be computed according to predefined quality rules, and the denominator includes the samples expected to be obtained, not only those received. Records of validity should also state bad channels, reasons for gaps, and coverage of the target features. A high valid fraction across the whole window does not guarantee that critical data near a specific event are available.

The abnormal amplitude and spectrum of physiological data must be interpreted together with the task and the recording type. Genuine neural events, epilepsy-related activity, EMG, and front-end saturation cannot be reliably distinguished by a single generic amplitude threshold. Thresholds must come from independent calibration, known hardware states, or verified risk requirements.

### 4. Model residuals and statistical detection

General state-space representation:

$$
x_{k+1}=F(x_k,u_k,w_k),\qquad
y_k=H(x_k,u_k)+v_k.
$$

$x_k$ is the system state, $u_k$ is the known input, $y_k$ is the measured quantity, and $w_k,v_k$ are process and observation disturbances. A prediction $\hat y_k$ is obtained from the fault-free model, and the residual is defined as

$$
r_k=y_k-\hat y_k.
$$

$Isermann$'s model-based diagnostic framework emphasizes using input–output relationships to generate residuals, going beyond monitoring that only checks signal amplitude (Isermann, 2005, Annu Rev Control). For BCIs, the predicted quantity can be a simulated effector state, a sensor reference, or part of the observations expected by the model; unknown true intent cannot be treated as directly available fault-free prediction ground truth.

When the residual is approximately zero-mean, its covariance $\Sigma$ is reliably estimated and invertible, a standardized statistic can be constructed:

$$
J_k=r_k^\mathsf T\Sigma^{-1}r_k.
$$

This quantity is dimensionless. If the assumptions of independent multivariate Gaussianity and a correct model are also met, $J_k$ has the corresponding chi-square distribution; real neural data are often non-Gaussian, correlated, and non-stationary, and the covariance may be rank-deficient because of referencing or projection. Calibration must be performed on independent normal and abnormal data, and the ideal distribution should not be used directly to produce generic clinical thresholds.

The residual structure may differ among faults. Consistency among multiple observations aids isolation, but if they share the same power supply, reference, or software path, redundant observations may fail simultaneously. Independent redundancy must be verified rather than merely increasing the number of same-source signals.

### 5. Drift detection is not fault diagnosis

Neural signals and user behavior are naturally non-stationary. One can distinguish changes in the input distribution $P(X)$, changes in the relationship between intent and features $P(Y|X)$, the class prior $P(Y)$, and changes in device execution. A change in the input distribution does not necessarily cause control failure; similar input distributions do not mean that the intent mapping is still correct.

The probability or confidence of a model output is not an independent safety guarantee. For inputs outside the training distribution, a model may be confidently wrong. Judgment should combine data validity, the model contract, the task, and independent verification. Confidence above a certain value should not be treated as absolute safety, and in the absence of true labels the model's own output certainly cannot be used to prove that accuracy has not declined.

Enhancing model robustness to changes in neural recordings during training, online diagnosis, fault isolation, and automatic switching are different approaches. Sussillo et al. trained robust decoders using long-term historical data and synthetic perturbations; Jarosiewicz et al. used self-calibration to mitigate non-stationarity in human intracortical BCIs (Sussillo et al., 2016, Nat Commun; Jarosiewicz et al., 2015, Sci Transl Med). These two studies support reducing the impact of non-stationarity but do not amount to an established, complete safety-critical fault-control system.

### 6. Passive fault tolerance and active reconfiguration

Passive fault tolerance handles a certain range of uncertainty through pre-designed control or model robustness, without needing to identify the specific fault at each disturbance; active fault tolerance uses detection, isolation, and reconfiguration to change the operating mode. The review by Zhang and Jiang discusses active reconfigurable fault-tolerant control architectures and their practical challenges (Zhang & Jiang, 2008, Annu Rev Control).

| Approach | Principle | Main limitation |
| --- | --- | --- |
| Robust decoding | Cover representative neural variation in training and validation | Unknown distributions and severe faults may not be covered |
| Invalid-data identification | Distinguish unusable data from normal low activity | Missing data may itself cause loss of important function |
| Constrained fallback mode | Use another function path validated in advance | The fallback mode may also fail or be unsuitable for the current task |
| Controlled restriction of function | Retain only functions verified as still deliverable | Functional goals, risk, and user burden change after degradation |
| Professional intervention or exit | Execute the approved process when necessary conditions cannot be maintained | The risk of exit itself must be evaluated in advance |

The above is a classification of modes, not the execution logic of a human device. It does not specify the concrete safe output of stimulation or mechanical actuators, or a fixed choice among maintaining, stopping, and restarting when a fault occurs.

### 7. State machine and transition verification

This can be abstracted as a finite set of states: initialization, normal, abnormal pending confirmation, degraded, risk-related fault state, and recovery pending verification. State variables should record the reason for entry, duration, permitted functions, current version, and observation validity. The criteria for state transitions are defined by the specific design and risk analysis.

Important engineering properties include:

- An unverified state should not be incorrectly labeled as normal.
- Any mode switch should be traceable to a defined event and the actual output.
- Brief recovery differs from stable recovery, and evidence that a fault is cleared must meet predetermined requirements.
- Repeated, concurrent, and out-of-order events should not create undefined states.
- The model, channel mapping, filter state, and actuator configuration after rollback must be compatible.

In pure software simulation, the permitted states and transitions can be written as properties that can be checked automatically; for physical systems, actual execution and transition transients must also be measured. Conformance of the state-machine code to its logic does not mean that the whole closed loop is safe, especially when monitoring and execution share a faulty path.

## Implementation workflow and key parameters

### 1. Risk-driven fault list

IEC 60812:2018 provides a methodological framework for FMEA/FMECA (failure mode and effects analysis / criticality analysis). ISO 14971:2019 specifies the risk management process for medical devices; FMEA is only one analysis method and cannot replace complete risk management (IEC, 60812:2018; ISO, 14971:2019).

A recommended fault record contains:

| Field | Content |
| --- | --- |
| Function/component | Acquisition, reference, clock, decoding, control, or execution |
| Failure mode | A specific, falsifiable deviation |
| Cause and preconditions | Known causes, assumptions, and undeterminable items |
| Local effect | Change in module data, state, or function |
| System effect | Control, feedback, and potential hazardous situations |
| Detection evidence | Independent observation, model, or state information |
| Risk control | Approved design requirements and permitted behavior |
| Verification | Bench/simulation cases, acceptance conditions, results, and evidence IDs |
| Residual risk | What remains uncovered, non-isolable, and the basis for disposition |

FMEA works bottom-up on the effects of individual failure modes, but the review should also start from hazardous situations and examine combinations of multiple events, common-cause failures, and hazards in the normal state. A simple product of severity, occurrence, and detectability cannot replace the judgment of unacceptable risk; the rating scales and acceptance criteria are determined by the quality and risk management processes.

### 2. Staged verification

1. Establish the intended functions, data contracts, and risk-related operating states.
2. Identify fault categories and independent observables, stating which faults can be detected, isolated, or not confirmed.
3. Derive testable requirements, observation metrics, and criteria from the approved risk controls.
4. Verify detection and state behavior in offline replay, SIL, HIL, and non-human loads with the real human output disconnected.
5. Evaluate coverage for relevant fault combinations, long-duration operation, recovery, model changes, and common-cause failures.
6. Preserve real output evidence, failures, residual risks, and post-change regression. Actual human trials require independent approval.

For applicable design and verification frameworks for physiological closed-loop controllers, see IEC 60601-1-10 and the FDA 2023 guidance; the former addresses medical electrical systems that automatically control physiological variables and is not a uniform mandatory standard for all visual-feedback BCIs (IEC, 60601-1-10; FDA, 2023, Physiologic Closed-Loop Control). This document organizes general ideas only from the official scope and did not obtain the complete clauses of the standards.

### 3. Non-clinical fault-injection matrix

| Simulation/bench scenario | Verification question |
| --- | --- |
| Recorded signal unavailable or some channels missing | Is missing data distinguished from genuine low activity, and is the predetermined functional state met |
| Duplicated, out-of-order, or stale data | Are timing and ordering problems identified, and is the actual output consistent with the design |
| Model or feature contract mismatch | Is the configuration conflict detected, and are the version and rejection reason retained |
| Runtime timeout or resource anomaly | Are missed deadlines recorded, and is the risk-related output verified |
| Inconsistent independent execution feedback | Is a successful command distinguished from actual execution failure |
| Simulated multiple faults and common-cause failures | Are the necessary risk controls still present when a single monitoring path fails |
| Fault clearance and reconnection | Is recovery performed under approved conditions rather than unverified automatic recovery |

Fault injection requires independent ground truth, with the fault start and end, the affected object, and the initial state of each test clearly defined. For actual stimulation or mechanical devices, no abnormal-output test may be performed with a human connected. This matrix does not include fault-trigger values or safety control parameters that could be used directly on clinical devices.

### 4. Logging and traceable states

Preserve raw signal quality, fault-decision events, diagnostic uncertainty, state transitions, actual outputs, human intervention, and recovery evidence. Each event must include a common timeline or a verified clock mapping, along with the software, model, configuration, and device identity.

Diagnostic events and alarm display may differ: the system may detect something that the user is not informed of, or an alarm may be missed because the alarm channel has failed. The states observable by the operator, the actual execution, and the logs should be verified for consistency. The normality of all underlying devices cannot be proven by checking only a single "OK" field.

## Performance evaluation and quality control

### 1. Detection rate, false-alarm rate, and isolation

For predefined fault events, let $TP$ be the number of correctly detected events, $FN$ the missed detections, and $FP$ the false alarms under fault-free conditions. The detection rate is $TP/(TP+FN)$; the event-level precision is $TP/(TP+FP)$. If the normal state has no natural discrete event unit, false alarms are better expressed separately as

$$
R_{\rm FA}=\frac{N_{\rm false}}{T_{\rm normal}}
$$

(for example, false alarms per hour). Window-level accuracy should not directly replace fault-event-level performance. When a persistent fault triggers repeatedly, it should be counted under a predefined merging rule; for isolation, the confusion matrix and the fraction that cannot be determined must be reported.

### 2. Detection, response, and recovery time

Define the true fault onset $t_f$, the detection instant $t_d$, the state-transition instant $t_m$, and the instant $t_o$ at which the predetermined output state is reached. Then

$$
L_d=t_d-t_f,\qquad L_{\rm total}=t_o-t_f.
$$

Detection speed, software state-transition speed, and the time for the physical output to reach the predetermined state are different. An undetected fault has no definable finite detection latency and should be reported as a missed detection; it cannot be deleted so that only the mean time of fast detections is computed. Detection latency, error confirmation, actual control, and the necessary physiological response time must be distinguished.

Recovery time likewise requires explicit start and end events; the instant an alarm is cleared does not substitute for the instant at which valid function is restored. Tail latency, timeouts, the longest continuous abnormality, and recovery failures should be reported, not only successful cases.

### 3. Fault coverage and residual risk

For a predefined and representative set of $M$ fault cases, the fraction that meets the detection and actual response requirements can be computed:

$$
C_{\rm cases}=\frac{M_{\rm pass}}{M}.
$$

This is only a coverage metric for the given test set, not the system's probabilistic coverage of all future faults or a proportional reduction in clinical risk. The case weights, test boundaries, reproduction conditions, and reasons for untested items must be stated. Multiple variants of the same cause are not multiple independent risk categories. High coverage may still miss a single fault with severe consequences.

### 4. Independent evaluation of post-degradation function and safety

| Metric | Scope of verification |
| --- | --- |
| Normal function | Task performance and additional monitoring overhead when no fault occurs |
| Abnormality detection | Detection, false alarms, isolation, and latency |
| Actual output | Whether physical or simulated execution meets the predetermined constraints |
| Degraded function | Range of functions still available, task effectiveness, and user notification |
| Recovery | Reconnection, state consistency, model compatibility, and failures |
| Risk | Unacceptable behavior, residual risk, and evidence gaps |

Availability can be expressed as the fraction of time during which specific functional requirements are met, but a degraded state may meet safety requirements without meeting full functional requirements, and the two should be reported separately. Testing under long-duration operation and varying load cannot be replaced by a short, ideal task.

## Relationship to brain–computer interfaces

Changes in neural signals are a common problem in BCIs, and reliable models can reduce the recalibration burden, but improving robustness alone is insufficient to solve fault diagnosis. For active asynchronous BCIs, false triggering at rest should be evaluated in particular; for motor-assistance systems, commands, actual movements, and feedback must be verified; for stimulation closed loops, the real output and the safety behavior of abnormal states must be independently verified.

Fault detection and degraded-mode control divide the work with "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Closed-Loop Online Debugging|Closed-Loop Online Debugging]]": the latter focuses on locating and reproducing system problems, while this node focuses on designing risk-related abnormal responses during operation and controlled recovery. Together with "Software Version and Model Traceability" it enables tracing from an erroneous output back to the data, model, device, and change.

## Representative studies and reproducibility information

### 1. General fault diagnosis and fault-tolerance methods

(Isermann, 2005, Annu Rev Control) discusses model-based fault detection and diagnosis, including the use of inputs, outputs, and dynamic models to build diagnostic information richer than simple signal checks. The publisher abstract and retrievable full-text excerpts were verified; the residuals and statistics in this document are general control and statistical expressions, not the complete implementation of a specific device in that paper.

(Zhang & Jiang, 2008, Annu Rev Control) reviews active reconfigurable fault-tolerant control, covering fault diagnosis, control reconfiguration, and practical application challenges. The publisher search results and DOI were verified; performance from industrial control or aerospace systems is not extrapolated to human BCIs.

### 2. Animal validation of neural decoding robustness

(Sussillo et al., 2016, Nat Commun) compared recurrent neural network decoders (MRNN) trained with multi-day historical recordings and training-data perturbations against approaches such as FIT-KF in two non-human primates, in closed-loop cursor-control challenges involving cross-day recording changes and loss of high-information electrodes. Retrievable excerpts of the publisher's full text report that the old-calibration FIT decoder (FIT Old) failed completely in 4/6 sessions for monkey R and 6/6 sessions for monkey L, with failure defined as the animal being unable to complete one block with that decoder; the same study also compared MRNN with same-day calibrated FIT in interleaved experiments.

These are fault-challenge conditions for specific animals, tasks, and models and cannot be regarded as human device failure rates. The session denominator cannot be treated as the number of independent animals, nor can a robust-decoding result be called degraded-mode control validated for medical risk. The formal article and retrievable full text were verified; the electrode-perturbation magnitude, per-session accuracy, and latency were not recomputed.

### 3. Human self-calibrating communication

(Jarosiewicz et al., 2015, Sci Transl Med) demonstrated that software self-calibration mitigates non-stationarity in intracortical BCIs, supporting self-paced point-and-click typing by users with tetraplegia, with the abstract reporting time spans from several hours to several days. The PubMed abstract and retrievable excerpts of the PMC manuscript were verified; independent continuous-use durations and all results were not checked participant by participant. Self-calibration is a method for mitigating drift and does not mean that hardware faults can be isolated or that safe takeover is possible.

### 4. Scope of regulatory methods

The official catalog entries of IEC 60812, ISO 14971, and IEC 60601-1-10 and the FDA publication page for the physiologic closed-loop guidance were verified. This round did not obtain the complete standard clauses or the page-by-page guidance text, and does not claim by their names that the fault matrix meets all medical device requirements. No fault injection on real devices or independent reproduction experiments were carried out.

## Applicable limitations and failure conditions

- Unobservable, common-cause, or unknown faults may not be identified by routine quality metrics.
- Physiological changes, task changes, and faults may be confounded; model confidence is not a safety proof.
- Redundant paths may fail simultaneously when they share hardware or software.
- Automatic adaptation may absorb abnormal data, making faults harder to detect; fallback also requires independent verification.
- Degradation or exit may itself create risk, and a uniform stop or maintain-output rule cannot be prescribed for all devices.
- Simulation coverage, animal tasks, and human function studies are not equivalent to product-level safety verification.

To be supplemented: the risk matrix for the actual target devices, independent fault ground-truth data, cross-modal fault-detection benchmarks, formal verification of all operating states and recovery conditions, and the full text of the standards. The workflow, metrics, and matrices in this node are an engineering synthesis; no physical or human experiments were performed.

## Related nodes

Closed-loop online debugging; electrical stimulation safety testing; electromagnetic compatibility and electrical safety testing; stimulation and recording timing coordination; software version and model traceability; latency measurement and clock synchronization verification. The archive paths and bidirectional link targets have not been checked.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Isermann, 2005, Annu Rev Control) | Isermann R. Model-based fault-detection and diagnosis – status and applications | 29, 2005 | <https://www.sciencedirect.com/science/article/pii/S1367578805000052> | Control engineering review | Abstract and retrieved full text; model-based diagnosis and residual concepts, not BCI clinical evidence |
| (Zhang & Jiang, 2008, Annu Rev Control) | Zhang Y, Jiang J. Bibliographical review on reconfigurable fault-tolerant control systems | 32:229–252 | <https://doi.org/10.1016/j.arcontrol.2008.03.008> | Control engineering review | Publisher-retrieved abstract; active reconfiguration and fault tolerance |
| (Sussillo et al., 2016, Nat Commun) | Sussillo D et al. Making brain–machine interfaces robust to future neural variability | 7:13749 | <https://doi.org/10.1038/ncomms13749> | Original non-human primate study | Abstract and retrieved excerpts of the publisher full text; cross-day, channel perturbation, and old-model failure |
| (Jarosiewicz et al., 2015, Sci Transl Med) | Jarosiewicz B et al. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface | 2015-11-11 | <https://pubmed.ncbi.nlm.nih.gov/26560357/> | Original human study | Abstract and retrieved excerpts of the PMC manuscript; non-stationarity and self-calibration |
| (IEC, 60812:2018) | IEC. Failure modes and effects analysis (FMEA and FMECA) | 2018 | <https://webstore.iec.ch/en/publication/26359> | International standard | Official scope; complete methodological clauses not obtained |
| (ISO, 14971:2019) | ISO. Medical devices — Application of risk management to medical devices | 2019 | <https://www.iso.org/standard/14971> | International standard | Official scope; risk management, complete clauses not obtained |
| (IEC, 60601-1-10) | IEC. Requirements for the development of physiologic closed-loop controllers | 2007+A1:2013+A2:2020 | <https://webstore.iec.ch/en/publication/67383> | International collateral standard | Official scope; development and verification of physiologic closed-loop controllers, not all BCIs |
| (FDA, 2023, Physiologic Closed-Loop Control) | FDA. Technical Considerations for Medical Devices with Physiologic Closed-Loop Control Technology | 2023-09 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/technical-considerations-medical-devices-physiologic-closed-loop-control-technology> | Regulatory guidance | Official publication page; non-clinical, design, and labeling scope, not verified page by page |
