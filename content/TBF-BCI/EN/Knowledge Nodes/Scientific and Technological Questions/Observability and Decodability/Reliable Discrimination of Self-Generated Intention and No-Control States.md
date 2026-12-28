---
publish: true
title: How Can Self-Generated Intention and No-Control States Be Reliably Distinguished?
description: Organizing experimental and engineering evidence for voluntary initiation and no-control-state detection in asynchronous brain–computer interfaces, clarifying the evaluation basis for intention labels, continuous detection, output rejection, false triggers and missed detections, and the inference boundaries of non-target activity and long-term use.
created: 2026-12-19T06:26:15.747Z
---

# How Can Self-Generated Intention and No-Control States Be Reliably Distinguished?

> **Core question:** When users can choose for themselves when to operate a brain–computer interface and the system continuously receives neural signals, how can one distinguish target activity in which the user wishes to initiate, maintain, or end control from other states in which the user does not want the system to produce output? What level of detection capability, false-trigger rate, and applicable scope can existing research support?

## Why It Matters

A synchronous brain–computer interface (synchronous BCI) usually recognizes commands within time windows prescribed by the system. An asynchronous brain–computer interface (asynchronous BCI) must allow users to decide the timing of operation themselves and avoid producing commands when no operation is needed. Merely being able to distinguish two kinds of motor imagery or several character targets does not mean the system can determine whether the user wishes to control the device at a given moment (Mason & Birch, 2000, IEEE Trans Biomed Eng; Nagel & Spüler, 2019, Sci Rep).

For communication systems, a false trigger can produce text the user did not express; for motor-assistance or rehabilitation systems, a false trigger can cause unintended movement or feedback at the wrong time. Overly conservative detection misses genuine control attempts. Online stroke-rehabilitation studies reported that while reducing false triggers, their systems still had low detection sensitivity (Song et al., 2022, Front Neurorobot).

Therefore, evaluating such systems requires considering not only the classification accuracy of correct commands but also:

- Whether the user can actively initiate control.
- Whether the system can remain output-free when control is not desired.
- Whether output can be correctly maintained, ended, cancelled, or corrected during control.
- Whether false triggers and missed detections meet practical requirements under prescribed usage time, environment, and task conditions.

## Scope and Operational Definitions

### Subjects of Discussion

This node focuses mainly on human scalp electroencephalography (EEG) asynchronous control systems and electrocorticography (ECoG) speech neuroprostheses. Studies of movement preparation, motor imagery, visually evoked potential spelling, and attempted speech are included.

Here "self-generated intention" is limited to target intention in which the user chooses the timing of control themselves under conditions where operation is permitted; it does not require the system to recognize arbitrary undefined mental activity. A study may constrain the control strategy, command set, or task goal, while leaving initiation timing to the user.

This node does not discuss unified theories of consciousness and free will, the neural mechanisms of all intentions, complete implementations of specific classifiers, or medical-device safety standards. Issues such as discriminability between task categories, electromyographic and ocular-movement confounds, and offline-to-online translation are discussed only insofar as they bear directly on the detection of voluntary control.

### Intentional Control and No Control

| Term | Operational definition | Possible manifestation in experiments |
| --- | --- | --- |
| Intentional control (IC) | The user wants the BCI to produce a specified operation and attempts control according to the strategy prescribed by the system | Voluntary motor imagery, actively selecting a spelling target, attempting speech |
| Non-control / no-control state (NC) | The user does not want the BCI to execute a control command at that moment | Resting, reading, listening to others speak, thinking, performing activities unrelated to the BCI |
| Self-paced control | The user determines the timing of control themselves within the range permitted by the system | Starting or ending a prescribed task at any permitted time |
| Rejection / abstention | The system has not met prescribed decision or quality conditions and temporarily does not execute a command | Insufficient confidence, abnormal recording quality, unconfirmed operation |
| Indeterminate state | Available experimental reference is insufficient to confirm whether the user truly has target control intention | Cancelling after preparation, an unconfirmed control attempt, interrupted recording |

**A no-control state is not a state of no brain activity, nor is it equivalent to a single resting EEG pattern.** A user can have rich cognitive, sensory, and motor activity while not wanting the system to produce output. In speech neuroprostheses, both listening to others speak and attempting to speak oneself can activate sensorimotor cortex, so a decoder trained only on rest and speech conditions risks false triggering (Schippers et al., 2025, J Neuroeng Rehabil).

Output rejection, in turn, belongs to system decision-making and is not a direct measurement of the user's true mental state. A system rejecting a prediction may be correctly recognizing NC, may be missing an IC, or may be unable to judge because of insufficient sensor quality.

### Degrees of Asynchrony

"Asynchronous" is not always used with a consistent definition in research. Nagel & Spüler (2019, Sci Rep) noted that some studies also call dynamic stopping methods that can end a fixed trial early asynchronous, while others require distinguishing IC from NC.

This node interprets results according to the following conditions separately:

| Experimental condition | What the user may decide autonomously | What remains constrained |
| --- | --- | --- |
| Fixed-trial classification | Performing the prescribed task within a trial | The system decides when evaluation starts and ends |
| Dynamic stopping | The system completes selection early based on sufficiency of evidence | Trial onset may still be determined by an external program |
| Voluntary detection within prescribed activity segments | The user chooses operation timing within a designated segment | The system or experiment designates operable and inoperable segments |
| Continuous voluntary control | The user can actively start or stop operation under continuous monitoring | Hardware activation status, confirmation mechanisms, and safety limits must still be specified |

A system can have a real-time continuous detection algorithm yet be evaluated in experiments only using predetermined IC/NC segments. Such a design can provide evidence of online algorithm detection but cannot directly demonstrate performance under free operation without external task cues over long periods. Song et al. (2022, Front Neurorobot) explicitly used prescribed task and rest segments to evaluate an asynchronous motor-imagery algorithm, one reason being that motor imagery lacks a directly observable execution moment.

### Detection, Command Classification, and System Output

The following three stages require separate evaluation:

1. **Control-state detection:** Determining whether current activity matches a target control attempt.
2. **Command decoding (or continuous-variable decoding):** After a valid attempt is detected, determining the specific target or estimating the control variable.
3. **Output execution:** Deciding whether to actually execute based on confirmation, state constraints, and safety conditions.

Different systems may use separate detectors and classifiers, or a joint model that includes an NC class. Speech neuroprostheses have instances of a three-stage pipeline of detection, verification, and word classification (Silva et al., 2025, J Neural Eng).

Therefore, detecting a wrong event does not necessarily mean a wrong command has been executed; conversely, even if initiation detection is correct, errors can still arise in subsequent command decoding.

## Established Understanding and Main Interpretations

### 1. Target control activity can have detectable neural features

Movement-related cortical potentials (MRCP), event-related desynchronization (ERD), and changes in sensorimotor μ and β rhythms have been used to detect voluntary movement or motor imagery.

Early asynchronous brain-switch studies used 1–4 Hz EEG features associated with motor imagery. Subsequent studies combined movement-related potentials with μ and β rhythm changes to detect control attempts through multiple classifiers jointly (Mason & Birch, 2000, IEEE Trans Biomed Eng; Fatourechi et al., 2008, J Neural Eng).

Visual BCIs can identify choices from the visual evoked potential (VEP) a user generates in response to a target stimulus. When target evidence does not reach the decision condition, the system can refrain from executing any character selection (Nagel & Spüler, 2019, Sci Rep).

These pieces of evidence support the existence of exploitable statistical differences between certain control strategies and no-control conditions, but do not prove a universal "intention-initiation signal" across tasks and populations.

### 2. No-control activity is heterogeneous

If NC in training data includes only quiet rest, it cannot adequately represent all non-target activity in actual use. For example:

- In motor-imagery systems, viewing actions, other visual stimuli, and auditory stimuli may be accompanied by EEG features similar to target rhythm changes (Song et al., 2022, Front Neurorobot).
- In speech systems, listening to others speak and one's own speech production have partially overlapping cortical responses (Schippers et al., 2025, J Neuroeng Rehabil).
- Even after a movement-preparation signal has appeared, a user may still cancel the action; not all premovement signals can be interpreted directly as commands ultimately to be executed (Schultze-Kraft et al., 2016, PNAS).

Therefore, NC is a set of states defined by operational purpose and need not have a unified physiological pattern. The more limited the non-target conditions included in a study, the more clearly the applicable scope of its specificity conclusions must be stated.

### 3. Thresholds, rejection mechanisms, and multi-stage verification

An asynchronous detector can set an operating threshold on features or model output. As an abstract description of existing threshold-detection methods, let $s(t)$ be the target-control evidence score at time $t$, and $\tau$ the decision threshold:

$$
\widehat d(t)=
\begin{cases}
1,&s(t)\geq\tau\\
0,&s(t)<\tau
\end{cases}
$$

where $\widehat d(t)=1$ means the detector accepts a control event, and $\widehat d(t)=0$ means it does not accept one for now. The score and threshold use the same scale; if the score is a calibrated probability, both are dimensionless and lie between 0 and 1. A classification score is not necessarily a calibrated probability, and the output of an arbitrary classifier cannot be treated directly as the probability of true intention.

This is a simplified illustration of threshold decision-making and does not correspond to the complete implementation of all asynchronous BCIs. Nagel & Spüler (2019, Sci Rep) actually implemented dynamic selection based on stimulus-sequence matching and a threshold, and analyzed the effect of different thresholds on no-control misclassification and spelling performance.

At a fixed detection score, raising the acceptance threshold reduces or preserves the set of accepted events, but actual event counts are also affected by duration rules and system state. Changing the threshold or adding extra verification requires joint evaluation of false triggers, missed detections, and response time.

Multi-stage detection can first identify a possible control event and then confirm its origin using a longer time window or different features. The speech system of Silva et al. (2025, J Neural Eng) combined early event detection with a verification module distinguishing attempted speech, reading, and auditory activity, providing a corresponding experimental example.

### 4. The evaluation unit for continuous monitoring cannot rely only on short windows

A sliding-window model may produce multiple consecutive positive scores within a single genuine control event. If every window is counted as one output, repeated detection becomes confused with independent control events. Conversely, if the system enters a temporarily unresponsive state after output, its duration and the recording denominator must also be specified.

Therefore, the processing from raw classification results to actual output should be recorded, for example:

- Confirming an event only after multiple consecutive windows satisfy the condition.
- Merging repeated detections belonging to the same control attempt.
- Setting a refractory period or cool-down period after execution.
- Distinguishing initiation, maintenance, and stopping when output is permitted.

These are evaluation requirements for continuous event detection, not a new optimal control algorithm proposed by this node. The experimental setup of Song et al. (2022, Front Neurorobot) included a cool-down period during which detection was temporarily switched off; Nagel & Spüler (2019, Sci Rep) explicitly distinguished fixed-trial misclassification from erroneous output per unit time.

### 5. Intention labels and true event moments carry uncertainty

Actual movement can be time-referenced using motion sensors or electromyography (EMG), but the moment movement begins is not the moment intention arises. Motor imagery or attempted speech, lacking observable motor output, may require task instructions, user confirmation, and other appropriate references.

Schultze-Kraft et al. (2016, PNAS) used real-time EEG prediction and stop cues to show that action cancellation can still occur after premovement neural activity has appeared. This also means that some detections without subsequent action are difficult to distinguish, on behavioral absence alone, between genuine preparation that was cancelled and false detection.

Evaluation should pre-specify acceptable time windows, event-matching rules, and the handling of indeterminate trials. One cannot interpret all detections without action as absence of intention, nor all premovement positive detections as already-established control authorization.

## Key Studies and Evidence

### 1. Early asynchronous brain switch: target-control features can provide a basis for voluntary detection

**Study source:** Mason & Birch, 2000, IEEE Trans Biomed Eng.

The study proposed a low-frequency asynchronous switch design (LF-ASD) using 1–4 Hz EEG features associated with motor imagery. In an offline evaluation of a prototype system, the reported true-positive rate ranged from 38% to 81%, with corresponding false-positive rates ranging from 0.3% to 11.6%.

**Evidential significance:** Specific low-frequency EEG features can be used to detect voluntary control attempts, while missed detections and misclassifications still occur.

**Applicability boundaries:** These are offline results from a prototype system. The abstract does not fully provide evaluation denominators, event-merging rules, or the correspondence between different operating points, so false-positive percentages are not converted into false triggers per minute, nor are the endpoints of the two ranges arbitrarily paired.

Verification scope: Formal PubMed abstract and bibliographic information (Mason & Birch, 2000, IEEE Trans Biomed Eng).

### 2. Multiple neural activity features can be combined for control-attempt detection

**Study source:** Fatourechi et al., 2008, J Neural Eng.

The study combined movement-related potentials and μ and β rhythm power changes, extracted and classified relevant features using stationary wavelet transform, matched filtering, and support vector machine (SVM), then combined the outputs of multiple classifiers.

The authors observed improved detection performance relative to earlier systems in recordings from 4 participants without motor impairment.

**Evidential significance:** Combining multiple target-related signal features is a detection method that has been experimentally compared.

**Applicability boundaries:** This round verified only the abstract; the corresponding thresholds, false triggers per minute, evaluation duration, and independent online deployment details were not fully obtained, so unverified specific improvement values are not reported, nor is it judged that any multi-feature method is superior to a single-feature method.

Verification scope: Formal PubMed abstract (Fatourechi et al., 2008, J Neural Eng).

### 3. Visual speller: short no-control tests can achieve low false triggering

**Study source:** Nagel & Spüler, 2019, Sci Rep.

The study used the EEG2Code speller based on random visual stimulus patterns in 10 healthy participants, judging target selection and NC state by threshold. Each participant completed one experimental session.

Results from the 32-target matrix keyboard in the original Table 1:

| Metric | Result |
| --- | ---: |
| Mean target-selection accuracy | 99.3% |
| Mean information transfer rate (ITR) | 122.7 bit/min |
| Mean misclassifications during NC | 0.075 /min |
| NC test duration per participant | 4 min |

The study evaluated under four NC conditions and tested transitions between IC and NC. Eight of the 10 people had no misclassifications in the NC test above; the other two had 1 and 2 errors respectively.

**Evidential significance:** Under prescribed visual stimuli and short test conditions, high target-selection performance and low NC false triggering can be obtained simultaneously.

**Applicability boundaries:** 0.075 /min is an observation over a limited NC period, not a guarantee of long-term risk. Target-selection accuracy and ITR use different evaluation conditions from the NC metrics, so full-day communication efficiency cannot be computed directly from them. The results come from healthy participants with normal or corrected vision and cannot be generalized directly to motor-imagery or eye-movement-limited users.

Verification location: PMC full text Table 1, Online non-control detection performance, Participants, and Data acquisition (Nagel & Spüler, 2019, Sci Rep).

### 4. Motor-imagery rehabilitation: false-trigger suppression and missed detections must be evaluated together

**Study source:** Song et al., 2022, Front Neurorobot.

The study used a detection algorithm for motor-imagery ERD and used channels related to non-target brain regions (non-region-of-interest channels, non-ROI channels) to provide a basis for rejecting false triggers. The online experiment set prescribed task segments, rest segments, and a cool-down period; when motor imagery was detected, the system provided feedback through a hand exoskeleton.

The online data in the original Table 2 actually included 5 healthy participants and 9 stroke patients. The original conclusion also mentions 8 healthy participants; the numbers differ between the calibration and online phases, so the following results are reported according to the actual online sample in Table 2.

| Online group | Mean sensitivity | Author-defined FPR | Author-reported FPM |
| --- | ---: | ---: | ---: |
| Healthy, n=5 | 34.67% | 10.00% | 1.00 /min |
| Stroke, n=9 | 34.81% | 13.70% | 1.03 /min |

The original Table 3 performed a post hoc comparison on the same online-session data, showing that after adding non-ROI rejection processing, false-positive counts dropped from 217 to 52, with the authors reporting a rejection proportion of 76.04%.

**Evidential significance:** Additional rejection information can improve a specific algorithm's handling of non-target activity, but overall sensitivity remains low. A practical system must consider missed detections as well.

**Applicability boundaries:** Table 3 is a comparison of component-removal simulation and online results based on the same session data, not a clinical trial with two independently randomized groups. The author-defined FPR uses the evaluation basis of prescribed rest trials and is not equivalent to the false-positive proportion in arbitrary continuous time windows; FPM should be understood according to the original time basis. The study did not verify long-term rehabilitation efficacy.

Verification location: Publisher full text MI-BCI session, Tables 2–3, Discussion, and Conclusion (Song et al., 2022, Front Neurorobot).

### 5. Action cancellation: preparatory activity does not necessarily correspond to a final control event

**Study source:** Schultze-Kraft et al., 2016, PNAS.

The study detected preparatory activity via real-time EEG and provided stop cues while participants initiated actions voluntarily. The paper found that when a stop cue occurred earlier than about 200 ms before movement onset, participants could still cancel the action.

**Evidential significance:** Early action-related predictive signals cannot automatically serve as irrevocable control intention. If the system uses actual action as reference, some cancelled events increase the uncertainty of label interpretation.

**Applicability boundaries:** About 200 ms is a result in a specific experimental task, not a universal cancellation deadline for all BCIs or all actions. The study is not a false-trigger-rate trial in long-term voluntary operation.

Verification scope: Formal PubMed abstract and searchable results and discussion excerpts from the PNAS full text (Schultze-Kraft et al., 2016, PNAS).

### 6. Speech perception can be a source of non-target activation

**Study source:** Schippers et al., 2025, J Neuroeng Rehabil.

The study recorded high-density ECoG in 5 participants capable of speech, conducting speech-production and speech-perception tasks separately. An SVM trained on produced syllables and rest data could misclassify heard syllables as self-produced ones in auditory-perception data.

The study also found that perceptual activity could be distinguished from speech-production and rest activity, providing a basis for including perception in negative-class training.

**Evidential significance:** No-control states contain genuine neural activity similar to target control tasks; the problem is not necessarily caused by peripheral artifacts.

**Applicability boundaries:** The study analyzed syllable segments aligned to behavioral events and did not directly validate a continuous neural-initiation detector; the participants were also not all target users without speech. Therefore its false-positive results are not extrapolated directly to erroneous output per hour in a real speech BCI.

Verification location: Publisher full text Abstract, Methods, and limitations in Discussion (Schippers et al., 2025, J Neuroeng Rehabil).

### 7. Speech detection and verification: suppressing false triggering under reading and auditory conditions

**Study source:** Silva et al., 2025, J Neural Eng.

Two participants with vocal-fold paralysis and anarthria (Bravo-1, Bravo-3) used long-term implanted ECoG arrays. The online system included three stages: speech-attempt detection, speech-event verification, and word classification, using a predefined 10-word target set.

Results related to Figure 1 in the original:

| Metric | Bravo-1 | Bravo-3 |
| --- | ---: | ---: |
| Overall true-positive rate (TPR) | 95.6% | 98.0% |
| Author-defined overall FPR | 1.15% | 0.0% |
| Combined time with no false detection during reading and auditory activity | 41.1 min | 22.1 min |

Here the authors define FPR as the proportion of all detection events that do not correspond to genuine speech attempts, i.e. closer to a false discovery proportion, not the usual $FP/(FP+TN)$ of binary classification. The one false positive for Bravo-1 was associated with laughter.

A post hoc removal of the verification module and use of a detection model that had not included reading or auditory negative classes showed increased false detections under some conditions. This provides direct experimental evidence for including non-target activity samples and additional confirmation.

**Applicability boundaries:** The sample is two people, with a limited vocabulary and specific experimental duration. The verification module used an event-related window of about 4 s, so early detection latency cannot be taken directly as final output latency. Observing no false triggering in a short time does not mean arbitrary daily activities can be correctly rejected; post hoc ablation is not independent prospective validation either.

Verification location: PMC formal paper Methods, Results text related to Figure 1B–G and K (Silva et al., 2025, J Neural Eng).

## Current More Defensible Answers

**After specifying the target control strategy and non-target conditions, self-generated control attempts and no-control states can be reliably distinguished to a certain degree. But reliability must be based on continuous detection, actual output, and explicit evaluation time, and cannot be judged only by task-classification accuracy or rest-discrimination results.**

Existing evidence supports the following:

- Motor imagery, movement-related potentials, and visually evoked responses can provide voluntary-detection information (Mason & Birch, 2000, IEEE Trans Biomed Eng; Fatourechi et al., 2008, J Neural Eng; Nagel & Spüler, 2019, Sci Rep).
- Threshold rejection and extra verification can suppress false triggering in specific settings, but detection sensitivity and time cost must be evaluated together (Song et al., 2022, Front Neurorobot; Silva et al., 2025, J Neural Eng).
- Non-control behaviors easily confused with target activity should be included in training or verification, not only quiet rest (Schippers et al., 2025, J Neuroeng Rehabil; Silva et al., 2025, J Neural Eng).
- Preparation, execution, and cancellation are not equivalent; premovement detection alone cannot prove the user has already authorized execution (Schultze-Kraft et al., 2016, PNAS).

### How to Quantify Reliability

The following formulas are statistical definitions of detection events and classification results. Same-named metrics in different papers may use different denominators; original definitions must be preserved when citing.

Let:

- $TP$: the number of true target-control events correctly detected.
- $FN$: the number of true target-control events not correctly detected.
- $FP$: the number of false detections not corresponding to real control attempts.
- $TN$: the number of negative evaluation units correctly rejected.

When all four are based on predefined units of the same type, one can compute:

$$
\mathrm{TPR}=\frac{TP}{TP+FN}
$$

$$
\mathrm{FPR}_{\mathrm{binary}}=\frac{FP}{FP+TN}
$$

$$
\mathrm{Precision}=\frac{TP}{TP+FP}
$$

where the true positive rate (TPR) is also called sensitivity or recall; the binary false positive rate (FPR) is the proportion of negatives misclassified as positive; precision is the proportion of detected positives that are true positives. Denominators must be greater than zero, and all the above are dimensionless proportions.

For continuous event detection, it is generally inappropriate to treat an arbitrary number of sliding windows as independent $TN$. In that case one can separately report the number of false triggers per minute during NC periods:

$$
\mathrm{FPM}_{NC}=\frac{FP_{NC}}{T_{NC}}
$$

where $FP_{NC}$ is the number of independent false detections or false-output events in a specified NC period, and $T_{NC}$ is the corresponding time in min, so the FPM unit is per min. One should state whether the count is detector events or finally executed commands, and whether the denominator includes cool-down, disabled, or invalid-signal periods.

The same data can also be reported as a false discovery proportion:

$$
\mathrm{FDP}=\frac{FP}{TP+FP}=1-\mathrm{Precision}
$$

This proportion differs from $\mathrm{FPR}_{\mathrm{binary}}$. The FPR used by Silva et al. (2025, J Neural Eng) is of this type. Nagel & Spüler (2019, Sci Rep) and Song et al. (2022, Front Neurorobot) both noted the necessity of evaluating erroneous events by time or prescribed experimental segments.

### When Control Attempts Are Rare, Overall Accuracy Can Lose Explanatory Power

The following is a mathematical illustration derived from binary-classification statistical definitions, not measured data from any BCI paper.

Assume every evaluation unit has a clear IC/NC label and the target-control proportion is $\pi=P(IC)$, then:

$$
P(IC\mid\widehat d=1)=
\frac{\mathrm{TPR}\,\pi}
{\mathrm{TPR}\,\pi+\mathrm{FPR}_{\mathrm{binary}}(1-\pi)}
$$

This follows from the Bayes relation, requires a nonzero denominator, and assumes the TPR, FPR, and $\pi$ used come from the same evaluation distribution.

For example, if among 1,000 predefined evaluation units there are 10 IC and 990 NC, and the detector has an expected TPR of 90% and FPR of 1%, there are expected to be about 9 true positives and 9.9 false positives, giving a positive precision of about 47.6%.

If the system never outputs at all, the overall classification accuracy in this example is still 99%, but the IC detection rate is 0%.

This example only illustrates the effect of class proportion on evaluation metrics; it cannot be converted into a false-trigger frequency for an actual BCI. Results from continuous overlapping windows must also consider temporal correlation and event-merging rules.

### Recommended Validation Combination

The following is a summary of existing experiments and evaluation methods, not a claim of a unified standard protocol that has been validated as a whole.

| Validation stage | What should be specified or tested | Main purpose |
| --- | --- | --- |
| Control target | Define initiation, valid control, pause, ending, cancellation, and non-target activity | Clarify outputs the user needs and outputs that are prohibited |
| Label reference | Instructions, user confirmation, movement/EMG, independent recording; mark indeterminate cases | Determine real events and their time ranges |
| NC data coverage | Rest plus reading, auditory activity, other movements relevant to the target scenario | Test confounding by non-target activity |
| Threshold and confirmation | Pre-determine thresholds, time windows, event merging, and confirmation rules | Avoid adjusting operating conditions based on final test results |
| Continuous online evaluation | IC↔NC transitions in both directions, different waiting durations, active initiation and ending | Test actual monitoring and control timing |
| Performance reporting | TPR, missed detections, FPM, erroneous commands, response time, exposure duration | Evaluate the joint cost of detection and false triggering |
| Long-term and cross-day validation | Individual differences, between-session changes, adaptation, and signal-quality degradation | Limit the temporal and environmental scope of performance |
| Application safety (as needed) | Output confirmation, stopping methods, abnormal fallback, and actual consequences | Distinguish algorithm detection errors from device execution risk |

Acceptable false-trigger levels should be determined according to the actual application, the consequences of errors, and user needs. The lowest FPM from a paper on a different task cannot be set directly as a pass threshold for all systems.

## Evidence Quality and Inference Boundaries

### 1. Same-named FPR metrics are not necessarily comparable

This node includes three different evaluation bases:

- The proportion of negatives misclassified as positive in binary classification.
- The proportion of erroneous detections in prescribed rest trials or experimental segments.
- The proportion of all detection events that do not correspond to control attempts.

In particular, the FPR of Silva et al. (2025, J Neural Eng) uses the third basis. Table 2 of Song et al. (2022, Front Neurorobot) uses a specific task-and-rest segment design. Therefore these percentages cannot be ranked directly as universal false-trigger performance of algorithms.

### 2. Zero false triggers does not mean the true false-trigger probability is zero

The NC evaluation of Nagel & Spüler (2019, Sci Rep) lasted 4 min per person; the reading and auditory evaluation of Silva et al. (2025, J Neural Eng) also covered only limited time. Zero errors only means no corresponding events were observed under the conditions and time already tested.

As a purely statistical example, if false-trigger events follow a homogeneous Poisson process with fixed event rate $\lambda$, and zero events are observed over $T>0$ continuously monitorable minutes, then:

$$
P(N=0\mid\lambda,T)=e^{-\lambda T}
$$

This gives a one-sided 95% upper confidence limit:

$$
\lambda_{95}=\frac{-\ln(0.05)}{T}\approx\frac{3}{T}
$$

where $\lambda$ has unit per min. The above derivation relies on a constant event rate and Poisson counting assumptions, and does not apply to unverified clustered or non-stationary events or data containing unknown disabled periods. This node did not recompute confidence intervals for any included study from this; the formula only illustrates the effect of observation duration on interpreting zero-event results.

### 3. Low false triggering may come with low sensitivity or increased latency

In the online results of Song et al. (2022, Front Neurorobot), sensitivity was about 35%, indicating that a more conservative rejection rule does not necessarily bring adequate control-detection capability.

The extra verification of Silva et al. (2025, J Neural Eng) used a longer time window. Therefore evaluation should report the moments of first detection, final confirmation, and actual output separately. The complete system response cannot be described only by first-detection latency.

### 4. Prescribed task segments differ from long-term real use

Even if an online algorithm runs continuously, an experiment may artificially set target-activity segments, rest periods, and cool-down periods. The resulting IC/NC labels are convenient for evaluation but insufficient to represent voluntary control under arbitrary natural activity.

For long-term evaluation, one should specify the time the system was actually on and able to accept commands, the time the user did not attempt operation, disabled periods, and invalid-signal periods. If the denominator includes times when the system could not trigger, the false-trigger rate may be lowered; if only brief task segments are reported, NC risk in real use may be missed.

### 5. Neural features and control authorization are not the same concept

Even if a model uses genuine brain-source activity, it may detect non-target processes. The study of misclassification caused by speech perception shows that a correct physiological source does not mean a correct functional goal (Schippers et al., 2025, J Neuroeng Rehabil).

Similarly, detecting movement preparation is not equivalent to the user having irrevocably decided to execute; cancellation and false detection require appropriate references (Schultze-Kraft et al., 2016, PNAS).

For devices requiring high safety, algorithm detection and actual execution should be evaluated separately. This round did not verify safety certification and standards for specific medical devices, robots, or other equipment, and does not conclude that any system has met the corresponding safety requirements.

### 6. Performance across different studies should not be combined directly

| Evidence obtained | Cannot be directly concluded |
| --- | --- |
| High fixed-trial task-classification accuracy | The system can detect voluntary initiation in continuous data |
| Few false triggers during quiet rest | Equally reliable during NC activities such as reading, listening, or moving |
| No false triggering in a short no-control test | The long-term real false-trigger rate is zero |
| Fewer false triggers after a stricter threshold | Sensitivity and response time already meet requirements |
| One speech attempt correctly detected | The final text necessarily matches the user's goal |
| The user can initiate control voluntarily | Active stopping and cancellation are equally reliable |
| Feasible online control in the laboratory | Proven long-term clinical benefit or everyday-use safety |

The evidence included in this node comprises offline prototype studies, single-session visual spelling, controlled-segment online rehabilitation, real-time action-cancellation experiments, and small-sample implanted speech studies. They provide detection and evaluation evidence under different tasks and are not independent repeated validation of the same system.

## Unresolved Questions

Based on the evidence verified in this node, the following questions cannot yet receive general answers:

- **Coverage of no-control states:** For a specified system, which real everyday activities are easily misclassified as control attempts? Limited rest, reading, or auditory tests cannot cover all non-target behavior.
- **Long-term continuous reliability:** For target users, over hours or days of real operation, do false-trigger rate, missed detections, and response time meet usage needs? Longer effective monitoring and event confirmation are required.
- **Confirmation of cancellation and stopping:** When a user changes intention, cancels after preparation, or cannot provide observable action, how can genuine cancellation, missed detection, and false detection be distinguished? Existing action-cancellation studies cannot directly answer all BCI scenarios.
- **Individual and cross-day adaptation:** When signals change, fatigue sets in, or recording quality degrades, how does a specific system maintain sensitivity and rejection ability? This node did not conduct a dedicated cross-day model comparison.
- **Usage cost and safety requirements:** For different communication, rehabilitation, and assistive-control tasks, what combination of false triggering, missed detection, and confirmation delay is acceptable to users? Corresponding evidence must be obtained for the target application.

The above are the answer boundaries of the materials included in this node, not a statement that the field lacks research on these topics. Unsupervised long-term deployment, all mixed-control strategies, dedicated stop-intention decoding, and medical-device risk-management standards were not specifically verified, and no judgment is made here about the feasibility of these research directions.

## References

Verification date: 2026-12-07. The table below records the sources and scope actually verified in this round; formal abstracts and text excerpts are not considered complete full-text review.

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Mason & Birch, 2000, IEEE Trans Biomed Eng) | Mason SG, Birch GE. (2000). A brain-controlled switch for asynchronous control applications. | IEEE Transactions on Biomedical Engineering, 47(10), 1297–1307. | [DOI](https://doi.org/10.1109/10.871402); [PubMed](https://pubmed.ncbi.nlm.nih.gov/11059164/) | Original asynchronous brain-switch study | Formal abstract verified: 1–4 Hz features, offline detection and false-positive ranges; evaluation denominators and event rules not fully verified. |
| (Fatourechi et al., 2008, J Neural Eng) | Fatourechi M, Ward RK, Birch GE. (2008). A self-paced brain-computer interface system with a low false positive rate. | Journal of Neural Engineering, 5(1), 9–23. | [DOI](https://doi.org/10.1088/1741-2560/5/1/002); [PubMed](https://pubmed.ncbi.nlm.nih.gov/18310807/) | Original multi-feature asynchronous detection study | Formal abstract verified: movement-related potentials, μ/β rhythms, multiple classifiers, 4 participants; detailed online parameters and false-trigger values not verified. |
| (Nagel & Spüler, 2019, Sci Rep) | Nagel S, Spüler M. (2019). Asynchronous non-invasive high-speed BCI speller with robust non-control state detection. | Scientific Reports, 9, 8269. | [DOI](https://doi.org/10.1038/s41598-019-44645-x); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6547849/) | Original human visual BCI online study | Full text Table 1, NC evaluation, participants, and acquisition verified: 10 people, 0.075 /min, 4 min NC test per person; not long-term everyday use. |
| (Song et al., 2022, Front Neurorobot) | Song M, Jeong H, Kim J, Jang SH, Kim J. (2022). An EEG-based asynchronous MI-BCI system to reduce false positives with a small number of channels for neurorehabilitation: A pilot study. | Frontiers in Neurorobotics, 16, 971547. | [DOI/full text](https://doi.org/10.3389/fnbot.2022.971547); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9510756/) | Exploratory motor-imagery online rehabilitation study | Methods, Tables 2–3, discussion, and conclusion verified: online actual sample 5 healthy, 9 patients, false-trigger rejection and low sensitivity; controlled segments, not a clinical-efficacy trial. |
| (Schultze-Kraft et al., 2016, PNAS) | Schultze-Kraft M et al. (2016). The point of no return in vetoing self-initiated movements. | Proceedings of the National Academy of Sciences, 113(4), 1080–1085. | [DOI](https://doi.org/10.1073/pnas.1513569112); [PubMed](https://pubmed.ncbi.nlm.nih.gov/26668390/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4743787/) | Human real-time BCI and action-cancellation experiment | Formal abstract and searchable PNAS text excerpts verified: movement preparation and cancellation; about 200 ms limited to the original experiment, not a universal intention threshold. |
| (Schippers et al., 2025, J Neuroeng Rehabil) | Schippers A, Vansteensel MJ, Freudenburg ZV, Luo S, Crone NE, Ramsey NF. (2025). Don't put words in my mouth: speech perception can falsely activate a brain-computer interface. | Journal of NeuroEngineering and Rehabilitation, 22, 181; 2025-08-19. | [DOI/full text](https://doi.org/10.1186/s12984-025-01689-7); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12362870/) | Human ECoG perception-versus-production controlled study | Abstract, Methods, and Discussion verified: 5 people, speech perception causing misclassification; event-aligned syllable analysis, not continuous online initiation detection. |
| (Silva et al., 2025, J Neural Eng) | Silva AB et al. (2025). Implications of shared motor and perceptual activations on the sensorimotor cortex for neuroprosthetic decoding. | Journal of Neural Engineering, 22(4), 046039; 2025-08-07. | [DOI](https://doi.org/10.1088/1741-2552/adf50e); [PMC formal paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12337102/) | Human implanted speech detection and verification study | Methods and Results text related to Figure 1 verified: 2 people, 10 words, detection and verification, non-target activity control, special FPR denominator; limited time and vocabulary, not long-term validation of all activities. |
