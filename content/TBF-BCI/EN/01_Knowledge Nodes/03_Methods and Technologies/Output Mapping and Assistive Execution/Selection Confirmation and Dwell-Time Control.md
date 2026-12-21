---
publish: true
aliases:
  - Dwell time control
  - Dwell-to-select
  - Selection confirmation
  - Point-and-click BCI
  - Cumulative dwell
  - Target confirmation
  - Dwell selection
title: Selection Confirmation and Dwell-Time Control
description: Explains continuous and cumulative dwell, independent clicks, candidate confirmation, temporal gating, sequential evidence, misselection, and interaction efficiency evaluation in BCI pointing and selection, clarifying the distinctions among target contact, intent, and actual commitment.
created: 2026-12-19T06:26:15.176Z
---

# Selection Confirmation and Dwell-Time Control

> **One-sentence introduction:** Selection confirmation and dwell-time control is an interaction method that converts sustained neural control output, cursor-target contact, or independent click evidence into a single discrete selection commitment; through explicit temporal and state rules, it reduces misselections caused by unintentional contact and trades off selection speed, positioning stability, and user autonomy (McFarland & Wolpaw, 2003, Appl Psychophysiol Biofeedback; Pandarinath et al., 2017, eLife).

## Quick Understanding

In a brain-controlled spelling interface, the cursor passing over the letter A does not necessarily mean the user wants to type A. If the system commits immediately upon first touching any letter, merely passing over other letters produces errors. Dwell selection requires the cursor to remain over the target region for a certain amount of time before committing; independent click decoding instead attempts to recognize a separate confirmatory intent, making movement and commitment distinct outputs.

Dwell time is neither a neural-signal analysis window nor a classifier confidence threshold. It is a temporal condition at the interaction decision layer. Extending it may filter out brief unintended contacts, but may also increase selection time, repeated repositioning, and fatigue. Even when dwell has been satisfied, if the candidate target changes, the data have become stale, or the interface is in a non-committable state, an independent check is still required. One should distinguish first contact, stable dwell, confirmation request, actual commitment, and outcome feedback.

## Method Objectives and Applicability Conditions

### 1. Objects, Inputs, and Outputs

| Object | Meaning | Typical Issues |
| --- | --- | --- |
| Target region | A geometric or semantic object that can be selected | Size, boundaries, overlap, visibility |
| Pointing signal | Cursor position, candidate class, or gaze proxy | Bias, jitter, sampling latency |
| Confirmation evidence | Dwell, independent neural click, external confirmation, or combined evidence | False triggering, misses, conflicts |
| Selection commitment | Producing a single discrete action to the application | Duplicate submissions, object no longer valid |
| Feedback and cancellation | Progress, actual outcome, undo or return | Perceptual latency, control authority |

Inputs include timestamps, pointing state, target geometry and identity, decoding quality, confirmation signals, and application state; outputs are selection events with a unique identity, time, candidate object, evidence type, and accept/reject result. This node is not responsible for retraining the position decoder, nor for autonomous machine planning; the former belongs to nodes such as cursor trajectory mapping and gain adjustment, and the latter to shared autonomous control.

### 2. Application Scope and Design Objectives

Continuous cursor spelling, icon selection, menu control, and virtual target tasks can all adopt dwell-to-select. For purely discrete P300 or SSVEP classification, repeated evidence accumulation and dynamic stopping can also be used for selection confirmation, but the number of stimulus repetitions cannot automatically be interpreted as the cursor's actual dwell in a spatial target. For gaze+BCI hybrid systems, it should be stated which selection information comes from eye movements and which from neural signals. For actuators such as robots, FES, or exoskeletons, interface confirmation is only at the request layer; it does not mean the device has actual execution authority.

Design objectives should include correct selection, the non-selection state, target changes, cancellation, repeated input, error correction, and latency. There is no task-independent universal optimum between fast selection and fewer false triggers. High-cost or irreversible operations may require independent confirmation, rather than simply extending dwell and then considering the selection safe.

## Basic Principles

### 1. Spatial Contact Determination and Effective Target Width

Let the cursor center be $p(t)\in\mathbb R^2$, the center of circular target $k$ be $c_k$ with radius $R_k$, and the cursor radius be $r$. There are at least three contact conditions:

$$
I_k(t)=\mathbb1[\|p(t)-c_k\|\le R_{\rm eff,k}].
$$

- Cursor center enters the target: $R_{\rm eff}=R_k$;
- Cursor and target overlap geometrically: $R_{\rm eff}=R_k+r$;
- Cursor enters the target entirely: $R_{\rm eff}=R_k-r$, requiring $R_k\ge r$.

These three rules change the actual target difficulty, dwell failures, and Fitts metrics. Willett et al. defined the acquisition zone by cursor-target contact, so its effective radius includes the cursor radius (Willett et al., 2017b, J Neural Eng). Rectangular or complex objects can be determined using a specific hit-test; overlapping targets must have a defined priority or reject ambiguity. When the interface is scaled, the actual clickable region should be updated synchronously, rather than scaling only the visual graphics.

The validity indicator $V(t)$ can combine data freshness, interface focus, target enablement, and input quality. The candidate indicator is $J_k(t)=I_k(t)V(t)$. If the cursor is spatially within the target but the input is invalid, valid dwell should not continue to accumulate.

### 2. Continuous Dwell and Reset

Define the current continuous valid dwell length

$$
d_k(t)=\sup\{d\ge0:J_k(s)=1,\ \forall s\in(t-d,t]\}.
$$

With threshold $T_k$, a confirmation request is generated when $d_k(t)\ge T_k$ and the candidate is still valid. On leaving the target, candidate switching, or interruption of continuous validity, the continuous timer resets to zero. Digital implementations should not replace actual time solely with frame counts; if the fixed frame period is $\Delta t$ and no frames are dropped, the required number of consecutive samples is approximately $\lceil T_k/\Delta t\rceil$, but whether the first sample includes a full period must be specified.

A timestamp-based implementation should start from the moment entry is first observed and accumulate over the continuously observed valid intervals, avoiding incorrectly counting an entire sampling period before entry. If data are unavailable between two sampling intervals, one cannot assume the target remained in contact. Display refresh, input sampling, and application scheduling are different timelines; the actual commitment time should be recorded by the application.

### 3. Cumulative Dwell, Leaky Dwell, and Grace Time

Cumulative dwell can be defined as the contact integral since the last selection reset time $t_0$:

$$
d_k^{\rm cum}(t)=\int_{t_0}^t J_k(s)\,ds.
$$

It pauses on leaving the target rather than resetting immediately to zero. In the spelling study by Pandarinath et al., participant T7 accumulated contact time separately for each target, and a target could be selected upon reaching 1.5 s without requiring continuity; once any target was selected, all counts reset (Pandarinath et al., 2017, eLife). This rule benefits users with unstable position control, but historical contact may also persist after a change of intent, leading to unintended commitments.

Leaky accumulation is a generalized design that can use

$$
d_k(t+\Delta)=
\begin{cases}
\min(T_k,d_k(t)+\Delta),&J_k(t)=1,\\
\max(0,d_k(t)-\lambda\Delta),&J_k(t)=0.
\end{cases}
$$

$\lambda$ is the clearance rate during absence. This expression is an interaction-design illustration given in this article, not the original algorithm of the papers cited above. One may also allow brief absences without resetting, but absence itself does not add valid dwell. Leakage or grace improves tolerance at boundaries, yet may enlarge the historical memory of multiple targets; it should be recorded whether everything is reset on target switching, cancellation, or invalidation.

| Mode | Behavior on leaving the target | Typical trade-off |
| --- | --- | --- |
| Continuous dwell | Resets to zero | Semantically clear, affected by boundary jitter |
| Cumulative dwell | Pauses | Tolerates scattered contacts, historical evidence may become stale |
| Leaky dwell | Gradually clears | A compromise, but introduces new parameters |
| Grace dwell | Briefly retains the count | Needs to distinguish brief jitter from genuine intent change |
| Independent click | Does not rely on fixed spatial dwell | Requires stable click/non-click decoding |

### 4. Spatial Hysteresis and Velocity Conditions

In circular regions, a smaller entry radius $R_{\rm in}$ and a larger exit radius $R_{\rm out}$ can be used, with $R_{\rm in}\le R_{\rm out}$, forming geometric hysteresis. When not yet entered, the timer starts only within the inner circle; once entered, it is maintained until crossing outside the outer circle. This can reduce repeated timer resets near the boundary, but after enlarging the maintenance region it should be made explicit whether the final commitment is determined by the inner circle, the outer circle, or an independent target validity rule.

A velocity condition $J_k=I_k V\mathbb1[\|\hat v\|\le v_{\max}]$ can be added to distinguish passing through a target from attempting to hold on it. Velocity-estimation noise and smoothing affect this criterion; a stationary cursor may also reflect signal loss or automatic freezing rather than active holding. If the system actively slows the cursor or snaps it to the target to assist stability, successful dwell reflects the entire assistive system rather than pure neural positioning ability. The actually committed target cannot be used in reverse as the true intent at an earlier moment.

### 5. Independent Neural Click and Hybrid Confirmation

An independent click can be decoded from motor imagery, specific patterns of cortical neural activity, or other predefined signals, outputting click evidence $p_{\rm click}(t)$. Kim et al. used an intracortical neural interface to distinguish movement from click control states and conducted human point-and-click tasks; Simeral et al. showed that trajectory and click decoding remained usable approximately 1000 days after implantation (Kim et al., 2011, IEEE TNSRE; Simeral et al., 2011, J Neural Eng).

If click decoding and movement decoding share the neural input, the two forms of evidence may be correlated. Click attempts may perturb position, and movement may be misclassified as a click. Therefore one must separately examine the false-click rate in the movement state, position drift during clicking, repeated consecutive clicks, and the non-click state. One can require a click event, valid data, and application permission simultaneously within the candidate region, or provide the user with optional click and dwell channels.

In the study by Pandarinath et al., T5 and T6 had both HMM-based click selection and dwell, whereas T7 used dwell only; the study did not randomly compare the two confirmation mechanisms in exactly the same objects and under all conditions, so one cannot infer from overall typing rate that clicking is generally superior to dwell (Pandarinath et al., 2017, eLife).

### 6. HMM, Sequential Evidence, and Risk Thresholds

Abstract the confirmation state as $s_t\in\{\text{move},\text{click}\}$ and the observation as neural feature $z_t$. The HMM forward update is

$$
b_t(s)\propto p(z_t\mid s)\sum_{s'}P(s\mid s')b_{t-1}(s').
$$

The transition model describes state persistence, and the emission model describes neural evidence. Only a causal filtering posterior, rather than a Viterbi full-sequence result that relies on future frames, can be used for immediate confirmation. When classification outputs are poorly calibrated or the state model is misspecified, posterior values cannot be taken directly as true click probabilities.

In a simplified decision with calibrated probability $p$, two class costs, and an optional reject action, the cost of a wrong selection is $C_{\rm FP}$, and the cost of not selecting for now and thereby missing a true click is $C_{\rm FN}$. Ignoring the option of continuing to collect evidence in the future, the expected cost of committing is $(1-p)C_{\rm FP}$, and that of not committing is $p C_{\rm FN}$, so the static rule is

$$
p\ge\frac{C_{\rm FP}}{C_{\rm FP}+C_{\rm FN}}.
$$

This is a binary, single-step theoretical illustration. If one can continue waiting, the time cost and the value of subsequent information should be accounted for separately. A fixed continuous dwell is not equivalent to a sequential probability test: the former counts only spatial contact, whereas the latter processes probabilistic evidence and hypotheses. Predictions from highly overlapping neural windows are also not independent, so frame-wise probabilities should not be multiplied directly, which would produce overconfidence.

### 7. Probabilistic Example of Dwell and False Triggering

To understand continuous dwell, consider a simplified independent Bernoulli model in which an unintended target is erroneously in contact at each check time with probability $q$, and $m$ consecutive contacts are required; the probability that any specified window of length $m$ is entirely in contact is $q^m$. Across $N$ checks, the probability of at least one erroneous contact run of length $m$ can be bounded using the union bound

$$
P(\text{at least one run})\le\min(1,(N-m+1)q^m).
$$

A real cursor is produced by integration and low-pass filtering, so its position has significant temporal dependence and erroneous contacts tend to occur in runs; therefore the above expression only illustrates the trend under ideally independent conditions and cannot serve as a prediction of real BCI misselection rates. A mis-dwell caused by a persistent bias may exceed any reasonable dwell time. Long-duration false triggers should be measured empirically during non-control periods, during movements past distractor targets, and in free tasks, rather than computing safety from frame-wise classification accuracy.

### 8. State Machine, Idempotent Commitment, and Repeated Input

It is recommended to separate interface state logic into unselected, candidate contact, evidence accumulation, pending-confirmation commitment, committed/locked, and cancelled/invalidated. State transitions are driven by valid data and application events; once the threshold is reached, the system must not repeatedly commit on every sampling cycle.

A selection should have a unique `selection_id` and target version. Application acknowledgements are used to confirm whether input was actually produced; without an acknowledgement, one needs to handle it according to the application's idempotency semantics and should not blindly resend. For consecutive input of the same letter, an explicit way to confirm anew is needed (for example, leaving and re-entering, re-pressing after releasing a click, or a repeat-input rule enabled by the user). An excessively long post-commitment lock can suppress repeated misselections, but also slows the input of genuinely repeated characters.

Progress indicators should be consistent with the actual timing, with timely feedback when the target changes, the selection is cancelled, or data quality fails. T7 in the study by Pandarinath et al. preferred the cursor to return to the center after a selection, whereas the other two preferred continuous control; this indicates that interface reset and selection semantics should be individualized, and such differences should be reported when comparing typing efficiency (Pandarinath et al., 2017, eLife).

## Implementation Workflow and Key Parameters

### 1. Implementation and Acceptance Workflow

1. Define target geometry, effective range, target identity, and the semantics of application selection; specify cancellation and unknown states.
2. Verify the timestamps of neural input, cursor, and application; determine the allowable input interval and data freshness.
3. Choose continuous, cumulative, leaky, or independent-click mechanisms, and provide explicit feedback in an accessible interface.
4. Specify rules for candidate conflicts, boundaries, dropped frames, dynamic target changes, and post-commitment reset.
5. Tune dwell and click parameters in an independent development session, testing target sizes, spacing, and free paths.
6. In the final test, freeze or explicitly state the scope of online adaptation, and fully record errors, timeouts, cancellations, and corrections.
7. For high-cost actions, separately verify confirmation, permissions, and independent safety mechanisms, and do not treat interface selection directly as execution permission.

### 2. Key Parameters

| Parameter | Role | Check conditions |
| --- | --- | --- |
| $T_k$ | Valid dwell time | User, target size, task, and cost of false triggering |
| $R_{\rm eff}$ | Actual target acceptance region | Cursor geometry and hit-test |
| dwell mode | Continuous/cumulative/leaky | Evidence semantics of leaving and switching |
| gap tolerance | Allowable observation gap | Data freshness and continuity |
| hysteresis | Spatial or probabilistic entry/exit rules | Boundary noise and additional latency |
| click evidence | Independent click probability and state | Calibration, non-click state, and release |
| commit / reset | Conditions for committing once and re-enabling | Acknowledgements, repeated input, and cancellation |
| timeout | Maximum task time | Failure counting and fair comparison |

Parameter values should come from task-specific validation. The three-person study by Willett et al. used dwell requirements ranging from 0.15–2 s across different tasks, which only indicates the design range of that study and is not a cross-BCI recommended value (Willett et al., 2017a, J Neural Eng).

### 3. Pure Software State-Machine Simulation

The following code simulates only the continuous dwell decision for a single virtual target and is not connected to any actual input device or actuator. The time values are teaching examples.

```python
def continuous_dwell(samples, threshold=0.5, max_gap=0.12):
    start = None
    prev = None
    latched = False
    selections = []
    for t, inside, valid in samples:
        if prev is not None and (t <= prev or t-prev > max_gap):
            start = None
        if not valid or not inside:
            start = None
            # Re-enable only when it is certain that the cursor has left the target.
            if valid and not inside:
                latched = False
        elif not latched:
            if start is None:
                start = t
            if t-start >= threshold:
                selections.append(t)
                latched = True
        prev = t
    return selections

samples = [(i/10, 2 <= i <= 8, True) for i in range(12)]
print(continuous_dwell(samples))
```

The example has no multi-target arbitration, application acknowledgement, or event retry; actual time comparisons must account for timer resolution and numerical error. When data are lost, retain the committed lock to prevent duplicate commitment after reconnection. The restored target state must be re-observed. Separately store first contact, timer, valid intervals, and commitment reason for reproducibility.

## Performance Evaluation and Quality Control

### 1. Selection Accuracy, False Triggering, and Effective Coverage

Let $N$ be the number of all evaluation opportunities, $C$ correct commitments, $E$ erroneous commitments, and $M$ misses or timeouts; if the categories are mutually exclusive and collectively exhaustive, then $N=C+E+M$. The correct selection rate $C/N$ differs from the conditional correct rate $C/(C+E)$; the latter excludes non-commitments. For asynchronous operation, the number of misselections per minute $E_{\rm idle}/T_{\rm idle}$ should be reported over the valid non-control duration $T_{\rm idle}$, and the method of obtaining non-control intervals should be specified.

Also report the correction cost after a false trigger, duplicate commitments, the success rate of target changes, and the ability to exit and cancel. In free input, correctness can be obtained through explicit targets, user confirmation, or transcript evaluation; system output cannot be treated directly as ground truth.

### 2. Decomposition of Selection Time

Let target appearance/task start be $t_0$, first contact $t_1$, and actual commitment $t_2$:

$$
T_{\rm total}=t_2-t_0,\quad T_{\rm reach}=t_1-t_0,\quad
T_{\rm post}=t_2-t_1.
$$

For successful trials of continuous fixed dwell, if the valid dwell requirement is $T_d$, an additional dial-in time $T_{\rm post}-T_d$ can be defined. For cumulative dwell, independent click, post-selection locking, and different target rules, it must be explicit whether the same definition applies. The analysis of Willett et al. distinguished positioning time outside the necessary dwell from movement time and found a trade-off between the two as a function of gain (Willett et al., 2017b, J Neural Eng).

The time distribution of successful trials differs from the effective throughput of all attempts. Median, IQR, P95, timeout proportion, and correct selections per unit total task time can be reported, avoiding reporting only the fastest successful trials.

### 3. Communication Efficiency and Fitts Evaluation

For a discrete selection model with $K$ equiprobable candidates and uniform, independent errors, the information per selection is commonly

$$
B=\log_2K+P\log_2P+(1-P)\log_2\frac{1-P}{K-1}.
$$

The endpoints use $0\log 0=0$. This expression may not equal the true mutual information in language input, with non-uniform candidates and non-uniform errors, or with free pauses or error correction. When multiplying by selections per minute, the actual task time should be accounted for, and correct characters per minute, the edited error rate, and correction rules should also be reported. Fitts throughput is based on task distance and width; if a trial ends as soon as the target is touched, precise confirmation cannot truly be examined, and cross-study comparisons must specify target boundaries and dwell conditions (Thompson et al., 2014, J Neural Eng).

### 4. Validation and Coverage of Failure Conditions

Compare different dwell/click schemes under the same subject, decoder, and interface conditions, randomizing or balancing order across target sizes, distances, crowding levels, biases, and durations. Include no-selection, passing over a target, repeated selection of the same target, cancellation, target changes, and signal interruption. Data-driven thresholds must not be optimized using the ground-truth intent of the final test and then still be claimed to have independent performance. For high-cost applications, evaluate candidate misjudgment and actual execution errors separately.

## Relationship to Brain–Computer Interfaces

Selection confirmation is the interface between continuous control and discrete application actions. For EEG cursor control, dwell can reduce the need for an additional click dimension; for intracortical BCI, an independent neural click can add a degree of freedom for active confirmation. Both require explicit selection states, non-control states, and error correction. The relationship with cursor gain is that the speed mapping affects time to reach the target, overshoot, and sustainable dwell, while the confirmation mechanism in turn changes the user's control strategy. They should be evaluated jointly rather than treating a single dwell parameter in isolation as optimal.

## Representative Studies and Reproducibility Information

### 1. Interaction Between EEG Gain and Dwell

McFarland and Wolpaw (2003) set four vertical targets in one-dimensional EEG cursor control and found that high gain favored hits on the two end targets, whereas lower gain favored the central targets. The study also manipulated gain and dwell time and discussed tuning individualized gain according to position-dependent accuracy trends. This evidence indicates that dwell, movement dynamics, and target position jointly influence correct selection; complete per-subject, per-condition data were not obtained from the abstract, and no universal optimal threshold is filled in (McFarland & Wolpaw, 2003, Appl Psychophysiol Biofeedback).

### 2. Intracortical Point-and-Click

The original human work of Kim et al. (2011) validated neural motor and click control. Simeral et al. (2011) conducted five days of testing in one participant with tetraplegia; the main-text results reported mean selection times for correct trials of 8.5±3.7 s for Radial-8 and 8.7±5.0 s for mFitts1, and a correct selection rate of 5.4±1.9 selections per total task minute across tasks and days, with the effect of timeouts included. This value includes movement, positioning, clicking, and other stages, and is not the reaction time of click decoding itself (Kim et al., 2011, IEEE TNSRE; Simeral et al., 2011, J Neural Eng).

### 3. Cumulative Dwell and Communication Performance

The three-participant intracortical communication study of Pandarinath et al. (2017) used different interface preferences and confirmation methods for each participant. Accessible method excerpts show that T7 used 1.5 s cumulative dwell with post-selection reset, while T5 and T6 could use HMM clicks; Fig. 1 reports 24.4±3.3 correct characters per minute (mean±SD) for T6 in free question-and-answer. This rate cannot be attributed to the single component of dwell, nor can the different tasks of other participants be directly treated as a mechanism ablation. The full-text entry of the paper presented a browser verification this round, so the retrieved methods and figure captions were used and unverified conditions were not filled in (Pandarinath et al., 2017, eLife).

### 4. Motor Noise and Confirmation Time

Willett et al. (2017a) analyzed gain, smoothing, and feedback control in three participants; another two-person study (2017b) found that their particular iBCI movement times were more suitably modeled by the inverse squares of distance and target radius, separately, than by the Fitts model. Signal-independent noise may make stopping and sustained dwell difficult; extending dwell does not necessarily improve overall communication performance. The openly indexed main-text excerpts of the original studies support these conclusions; trajectory data were not re-analyzed (Willett et al., 2017a, J Neural Eng; Willett et al., 2017b, J Neural Eng).

### 5. New Non-Invasive Movement-Plus-Click Evidence

The formal journal study by Forenzo et al. (2025) added click output to two-dimensional MI control and tested on-screen targets and robotic pick-and-place in online tasks with healthy and stroke participants. The abstract reports performance in the robotic task of reaching an average of up to seven cups within one 5 min round. This metric belongs to the complete movement–click–mechanical execution pipeline and is not equal to pure click accuracy or everyday independent-use effectiveness. This round verified the formal journal record and abstract, distinguished from the earlier medRxiv version (Forenzo et al., 2025, IEEE TNSRE).

## Applicability Limits and Failure Conditions

- Long dwell cannot rule out persistent bias, freezing, or a wrong target; short dwell may also increase accidental commitments.
- Target geometry, cursor radius, automatic snapping, and the reset method change the actual difficulty.
- Click evidence and movement neural features may be coupled; when thresholds are uncalibrated they do not represent true probabilities.
- Dropped frames, invalidation, repeated requests, and candidate version changes need to be handled independently; reaching the time threshold is not a substitute for application acknowledgement.
- Discrete ITR, Fitts throughput, character rate, and non-control misselection rate are not unconditionally interchangeable.
- This article did not use real participant data to validate thresholds or software; parameter examples are simulated and do not constitute permission for high-risk execution.

## References

| Main-text citation | Authors/institutions, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| McFarland & Wolpaw, 2003, Appl Psychophysiol Biofeedback | McFarland DJ, Wolpaw JR. EEG-based communication and control: speed-accuracy relationships. | 28:217–231 | https://doi.org/10.1023/A:1024685214655 | Original human EEG study | PubMed abstract; four targets, gain, and dwell relationships |
| Pandarinath et al., 2017, eLife | Pandarinath C et al. High performance communication by people with paralysis using an intracortical brain-computer interface. | 6:e18554 | https://doi.org/10.7554/eLife.18554 | Human intracortical BCI study | Indexed method excerpts and Fig.1 caption; cumulative dwell and clicking |
| Kim et al., 2011, IEEE TNSRE | Kim SP et al. Point-and-click cursor control with an intracortical neural interface system by humans with tetraplegia. | 19:193–203 | https://doi.org/10.1109/TNSRE.2011.2107750 | Original human study | PubMed bibliographic identity; combined movement and click control |
| Simeral et al., 2011, J Neural Eng | Simeral JD, Kim SP, Black MJ, Donoghue JP, Hochberg LR. Neural control of cursor trajectory and click by a human with tetraplegia 1000 days after implant of an intracortical microelectrode array. | 8:025027 | https://doi.org/10.1088/1741-2560/8/2/025027 | Original human study | Main-text results index; selection time and rate |
| Willett et al., 2017a, J Neural Eng | Willett FR et al. Feedback control policies employed by people using intracortical brain–computer interfaces. | 14:016001 | https://doi.org/10.1088/1741-2560/14/1/016001 | Human closed-loop study | Abstract and main-text index; gain, smoothing, and dwell requirements |
| Willett et al., 2017b, J Neural Eng | Willett FR et al. Signal-independent noise in intracortical brain-computer interfaces causes movement time properties inconsistent with Fitts' law. | 14:026010 | https://doi.org/10.1088/1741-2560/aa5990 | Human closed-loop study | Abstract, methods, and results index; effective radius and dial-in |
| Thompson et al., 2014, J Neural Eng | Thompson DE et al. Performance measurement for brain–computer or brain–machine interfaces: a tutorial. | 11:035001 | https://doi.org/10.1088/1741-2560/11/3/035001 | Methodological consensus tutorial | Public main-text excerpts; task and selection evaluation criteria |
| Forenzo et al., 2025, IEEE TNSRE | Forenzo D, Zhang Y, Wittenberg GF, He B. Continuous Reaching and Grasping With a BCI Controlled Robotic Arm in Healthy and Stroke-Affected Individuals. | 33:3888–3899 | https://doi.org/10.1109/TNSRE.2025.3611821 | Human online study | Formal PubMed abstract; two-dimensional movement plus click, complete task |
