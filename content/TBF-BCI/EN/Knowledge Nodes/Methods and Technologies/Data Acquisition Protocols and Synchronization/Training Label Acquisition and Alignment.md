---
publish: true
aliases:
  - Training label acquisition and alignment
  - Neural decoding labels
  - Intention estimation
  - Label alignment
  - Supervision acquisition
  - Training supervised labels
title: Training Label Acquisition and Alignment
description: For neural decoding training, define the evidence hierarchy of task instructions, behavioral measurements, latent intentions, feedback, and pseudo-labels, and explain clock mapping, prediction lag, weak labels and sequence alignment, closed-loop intention estimation, and leakage-prevention validation.
created: 2026-12-19T06:26:14.988Z
---

# Training Label Acquisition and Alignment

> **One-sentence introduction:** Training label acquisition and alignment is the process of establishing supervised samples with an explicit temporal relationship and provenance between verifiable task instructions, behavioral measurements, user confirmations, or model inferences and neural input, so that a decoder learns the intended prediction target; experimental goals, actual actions, assisted control outputs, and true intentions cannot be assumed equivalent by default (Gilja et al., 2012, Nat Neurosci; Brandman et al., 2018, J Neural Eng).

## Quick Understanding

When training a motor BCI, the screen shows a target to the right; the user attempts to move, yet the cursor may first drift upward. If the cursor's actual velocity is used directly as the neural label, the model may learn the old decoder's erroneous output; if all activity is labeled as rightward, it may ignore the user avoiding an obstacle, stopping, or changing intention. A reliable label does not merely need a class number; it should specify what kind of observation the number represents, when it occurred, when it can be obtained, and which assumptions make it a training target.

This node decomposes the label problem into three levels: semantic, temporal, and statistical. Semantics determines what is to be predicted; timing determines which segment of neural data corresponds to the target; statistics determines how label noise, selection bias, and information leakage affect model estimation. Unlike the trial segmentation node, the focus here is on acquiring and validating supervision targets, not on the endpoints of array slicing.

## Method Objectives and Applicable Conditions

### 1. Label Evidence Hierarchy

| Source | Facts it can directly support | Facts it cannot directly establish |
| --- | --- | --- |
| Experimental task instruction | The condition assigned to the trial, the target text or direction | That the user has followed the instruction and produced the corresponding intention |
| External sensors | Measurements of actual trajectories, EMG, key presses, speech, etc. | Unobserved internal intentions |
| User confirmation | Reports about choices, text, or outcomes | The precise intention onset in each neural time bin |
| Feedback or task outcome | Success, failure, correction events | The ideal action that should occur at every moment |
| Goal-directed intention estimation | Proxy action given the target and control model | True intention without model assumptions |
| Language model or decoder pseudo-labels | Model inference and its confidence | Independent human ground truth |
| Clinical scales | Functional performance at specified assessment time points | Sample-by-sample actions or real-time intentions |

(Gilja et al., 2012, Nat Neurosci; Fan et al., 2023, NeurIPS; Biasiucci et al., 2018, Nat Commun)

Inputs include neural signals, sampling and event times, task design, behavioral data, feedback, provenance, and versions; outputs are training instances with neural input ranges, supervision targets, timestamps, label sources, validity masks, confidence or ambiguity, and data groups. Different sources may coexist, preserving the relationship between raw evidence and derived labels.

### 2. Label Meanings Across Paradigms

MI is usually supervised by cue category; P300 target/non-target labels depend on the pre-specified target and the actually presented stimulus; SSVEP depends on the target stimulus and the actual temporal structure; continuous movement decoding can use real actions, goal-directed proxy velocity, or assisted action demonstrations; speech and handwriting BCI usually can obtain the target text but have difficulty obtaining the precise neural timing of each character or phoneme; asynchronous control needs to distinguish known rest, unobserved intention, non-control, cancellation, and invalid data. Label acquisition protocols should match the deployment purpose; instruction classification accuracy cannot substitute for the ability to recognize natural intentions.

## Basic Principles

### 1. Latent Intention and Observable Labels

Let $z_t$ be the neural observation, $y_t^*$ the intention of interest to the task but possibly unobservable, and $\tilde y_t$ the obtainable supervision label. Training usually minimizes

$$
\hat R(\theta)=\frac{1}{N}\sum_i\ell(f_\theta(X_i),\tilde y_i).
$$

If the goal is to estimate $y^*$, the relationship between $\tilde y$ and $y^*$ must be specified. A low loss only indicates that the model fits the training target well; it does not prove that the target is unbiased. For example, EMG labels may reflect actual muscle contraction, whereas a person with severe paralysis has no corresponding peripheral movement; if "no movement" is labeled directly as no intention, the training target has already been changed.

Closed-loop control can be written as $u_t=f_\theta(z_{\le t})$, with actual execution $a_t=\pi(u_t,x_t)$ and environment state $x_{t+1}=F(x_t,a_t,\xi_t)$. In shared control or FES, actuator output is simultaneously affected by automatic assistance, constraints, and external disturbances. Therefore $a_t$ is not naturally a user intention label. Raw decoder output, automatic assistance output, actual execution, and independent goals should be recorded, not only the final trajectory.

### 2. Label Time and Availability Time

Let the neural input window $X_t$ contain available data in $[t-T_w,t]$, with the prediction target being behavior $y(t+h)$. $h>0$ denotes predicting future behavior, $h=0$ the same reference moment, and $h<0$ estimation of past behavior. Knowing future behavior at training time and using it as a supervision target is legitimate; using it as input at that time or as assistance-policy information may constitute leakage.

Labels also have an actual availability time $t_{\rm known}$. For example, motion sensors may output with delay, error feedback is obtained only after the action ends, and sentence transcription is available only after user confirmation. For online updates, only labels with $t_{\rm known}\le t_{\rm update}$ may be used for that update. Completed offline text and trajectories cannot be assumed to be visible in real time.

### 3. Multi-Clock Label Mapping

For a behavioral device clock $c_b$, the reference-time estimate is $t_b=\alpha_b c_b+\beta_b$, and likewise for the neural device. Assuming regular continuous neural sampling with first-sample reference time $t_0$, the nearest index of the label event is

$$
n_b=\operatorname{round}((t_b-t_0)f_s).
$$

The raw time and corrected instant, sampling origin, segments, and errors must be retained; irregular sampling must be searched by actual timestamps. Interpolating behavioral data should first complete clock mapping and follow the signal type. For discrete event labels, do not perform numerical linear interpolation; continuous trajectory interpolation must not cross long invalid gaps.

The BIDS event onset is relative to the first stored sample of the corresponding file; identical onsets across modalities do not guarantee physical synchronization. For events and labels, save separately the task-instruction time, actual occurrence, corrected value, and confirmation time (BIDS, 1.11.2, Events; Kothe et al., 2025, Imaging Neurosci).

### 4. Identification of Neural-Behavioral Time Lags

Neural activity may lead movement, and movement feedback may also drive subsequent neural changes. The observed correlation peak also includes the relative delay of the two recording chains. Simplified model:

$$
\tilde x(t)=x(t-d_x),\qquad
\tilde y(t)=y(t-d_y).
$$

If the physical relationship is $y(t)\approx F(x(t-\tau))$, then on the observed signals approximately $\tilde y(t)\approx F(\tilde x(t-\tau-d_y+d_x))$. Thus the observed lag mixes physiological/task lag with device time difference. Without an independent time reference the two are usually unidentifiable.

After device calibration, the prediction horizon matching the task can be selected by comparing cross-validated prediction error over candidate $h$ on training data. The final test behavior must not be used to find the optimal lag and then the same data be called an independent result. Different channels, movement phases, and individuals may have different relationships; a fixed lag is only a model assumption. If filtered velocity is used, differentiation, smoothing, and group delay should also be considered.

### 5. Discrete States, Intervals, and Continuous Labels

Let the valid interval of class state $k$ be $I_k$ and the neural window be $W_i$. One interval-label rule is

$$
r_{ik}=\frac{|W_i\cap I_k|}{|W_i|}.
$$

When states do not overlap and coverage is sufficient, the class can be assigned by maximum overlap; below a preset proportion, mark as transition or unknown. If states can hold simultaneously, use multi-label or independent attributes; one must not assume by default that all unlabeled intervals are rest. When an event cue appears, a stable execution state is not necessarily entered immediately; preparation, transition, and feedback intervals need to be separated according to the actual experimental definition.

Continuous movement labels can be position $p_t$, velocity $v_t$, angle, force, or direction relative to the target. Estimating velocity from position by the central difference $(p_{t+\Delta}-p_{t-\Delta})/(2\Delta)$ uses future position; it may serve as an offline training target but cannot masquerade as a value already provided by a real-time sensor at $t$. For online calibration, use a delayed-available central difference or an explicitly causal estimate. Angles and orientations also need to respect periodicity, coordinate systems, and reference frames.

### 6. Goal-Directed Intention Estimation: ReFIT-KF

When the user can control the cursor but has no natural limb trajectory, the cursor velocity $v_t$ produced by the old decoder may deviate from the target. In ReFIT-KF training, the target position $g$ and cursor position $p_t$ are used to infer a velocity closer to the expected intention. Its core re-targeting idea can be expressed as

$$
\tilde v_t=\|v_t\|\frac{g-p_t}{\|g-p_t\|},
$$

and inside the target, under the original method's dwell assumption, the intended velocity is set to zero. The zero-denominator case must be defined separately. This expression only illustrates the original method's label re-targeting, not the complete Kalman model; the original study also reorganized position and velocity decoding and closed-loop training. It relies on explicit goals, task strategy, and the assumption that subjects usually wish to move toward the target (Gilja et al., 2012, Nat Neurosci).

For obstacle avoidance, exploration, correction, or active cancellation, velocity directly toward the goal may not be the correct intention. The applicability conditions of the goal proxy should be set according to the task, and trajectory re-targeting should not be automatically generalized to arbitrary free movement. Assisted control changes cursor position and velocity and also affects the proxy-label generation process; the assistance policy and current model version should be recorded.

### 7. Demonstration, Observation, Attempt, and Assisted Calibration

Task-aligned data can be acquired while the user observes a system demonstration, attempts execution, performs motor imagery, or actually executes. Different states may have different neural distributions; neural activity during open-loop demonstration trajectories and autonomous closed-loop control is not guaranteed to be the same. An initial model can be built with demonstration goals and a small amount of labeled data, then new labels collected in closed loop, but how assistance strength, goal information, and label source change must be made explicit.

Brandman et al.'s rapid calibration study showed that in human intracortical BCI, relatively fast performance establishment can be achieved through different decoding algorithms and short closed-loop interaction. The results do not mean that all users, neural modalities, or free tasks need only three minutes, nor do they prove that label proxies are unbiased (Brandman et al., 2018, J Neural Eng).

### 8. Label Noise Models and Identifiability

For discrete classes, a noise transition matrix can be defined:

$$
T_{ij}=P(\tilde Y=j\mid Y^*=i).
$$

If the class-conditional noise assumption holds and $T$ is known, then $P(\tilde Y\mid X)=T^\top P(Y^*\mid X)$ (with probabilities represented as column vectors). This relationship can be used in the model to compute the likelihood of observed labels. However, label errors in real BCI often depend on task difficulty, time, neural quality, and user state and may not satisfy the fixed-matrix assumption. From a noisy training set alone, the true class distribution and the noise matrix usually cannot be uniquely identified.

Independent human confirmation, repeated annotation, sensor references, explicit task conditions, and quality information can be used to build a partially trusted label set and validate the noise model. The loss using weights $w_i$ is

$$
L=\frac{\sum_i w_i \ell(f_\theta(X_i),\tilde y_i)}
{\sum_i w_i},
$$

and the denominator should be nonzero. Weights can be defined by validated label reliability or quality, but low weights may systematically exclude difficult states and specific populations. Model confidence is not equal to label correctness; uncalibrated scores cannot be interpreted directly as probabilities.

### 9. Imperfect Temporal Alignment and Sequence Learning

Speech/handwriting tasks may have a known complete string $Y=(y_1,\dots,y_U)$ but not know which neural time bins each element corresponds to. Connectionist temporal classification (CTC) marginalizes over unknown alignments by allowing a blank symbol and multiple monotonic paths:

$$
P(Y\mid X)=\sum_{\pi:\mathcal B(\pi)=Y}\prod_{t=1}^{T}p_\theta(\pi_t\mid X),
\qquad L_{\rm CTC}=-\log P(Y\mid X).
$$

$\mathcal B$ is the mapping that merges consecutive repeated symbols and then removes blanks; adjacent identical target symbols require enough path time steps to express the separator. Practical computation uses dynamic programming to avoid enumerating all paths. The product factorization is a model assumption of CTC; the encoder can exploit context, and if a bidirectional network is used it does not necessarily satisfy immediate online causality. The path probabilities obtained by CTC are latent alignment estimates, not directly measured phoneme onset times (Graves et al., 2006, ICML).

Willett et al.'s speech BCI study demonstrated large-vocabulary decoding from attempted-speech neural signals to text. Target sentences can provide sequence-level supervision without requiring actual clear articulation as the ground truth at every moment; the decoding word error rate reported in the paper should be understood as text-target evaluation, not phoneme-by-phoneme temporal localization accuracy (Willett et al., 2023, Nature).

For two similar observed sequences with different rates, offline alignment such as dynamic time warping (DTW) can also be used. A simplified cost is $D(i,j)=d(x_i,y_j)+\min\{D(i-1,j),D(i,j-1),D(i-1,j-1)\}$. Allowable paths, stretching, and gaps need to be constrained; if the true signal difference is not only time warping, forced alignment may produce spurious structure. DTW paths usually use the entire sequence and cannot directly claim online real-time alignment.

### 10. Pseudo-Labels, Confirmation, and Error Accumulation

Model output $\hat y$ can be revised by an external language model, task constraints, or user feedback to form $\tilde y_{\rm pseudo}$. The CORP study used a language model to correct handwriting BCI text and used the results for continuous online updates. Its prerequisites include an already trained seed decoder, sufficiently reliable text predictions, and task structure; it does not operate without initial annotation (Fan et al., 2023, NeurIPS).

The model's own errors can be repeatedly reinforced in self-training. The language model may also preferentially generate common expressions and correct away the user's genuine rare expressions. Raw decoding, language revisions, user confirmations, target text, and model versions should be saved separately; language fluency must not be treated as independent evidence of neural label correctness. For confidence gating, pseudo-label accuracy and coverage need to be evaluated on independently confirmable data, with distribution-shift monitoring and rollback. When labels are insufficient, retaining unknown is more traceable than unfounded filling.

### 11. Feedback Signals and Credit Assignment

Task success $r_{t+1}$ or error feedback indicates the result of previous behavior, not the correct action directly. For trajectories where multiple actions jointly determine the outcome, the last feedback cannot simply be copied as the intention ground truth for each time bin. Error-related potentials or user corrections can serve as weak supervision, reward, or candidate rejection information; the action corresponding to the feedback, feedback delay, and misjudgment cases still need to be specified.

In BCI–FES rehabilitation, stimulation triggering can be determined by a detected motor-attempt proxy; actual muscle movement is in turn the result of stimulation and the user acting together. If post-stimulation movement is used as an independent intention label, the model may only learn stimulation-induced artifacts or sensory feedback. Before training, it should be clear whether the prediction target is the pre-stimulation motor attempt, actual movement, feedback response, or controller state (Biasiucci et al., 2018, Nat Commun).

## Implementation Workflow and Key Parameters

### 1. Label Data Contract

It is recommended that each training instance retain at least fields such as `participant_id, session_id, trial_id, window_id, input_start, input_end, decision_time, target_time, label_value, label_type, label_source, available_time, valid_mask, alignment_version, model_version`. This list is an engineering recommendation, not a uniformly required BIDS item. Raw measurements, inferred labels, and post-processed labels should be in separate tables or have explicit types, supporting regeneration.

1. Define the prediction target, units, coordinate system, target time, and information available at deployment.
2. Design tasks or sensors to acquire labels, preserving raw instructions, feedback, and independent behavioral records.
3. Complete physical device time calibration and clock mapping, noting errors and missing data.
4. Determine trial and group identities; assign training, validation, and test ranges before generating overlapping windows.
5. Construct labels and masks according to semantic and temporal rules; record unknown, transition, and mismatch reasons.
6. Estimate lag, noise model, thresholds, and alignment parameters on training/development sets; freeze them before evaluation.
7. Online updates use only already obtained labels; record the prediction before each update, the update data, and the model version.
8. Evaluate by independent task outcomes and label audits, not using pseudo-labels themselves as the sole test ground truth.

### 2. Key Parameters

| Parameter | What it determines | Basis |
| --- | --- | --- |
| target definition | Classification, continuous value, sequence, or feedback | Explicit scientific and control goals |
| label source | Instruction, measurement, confirmation, or model inference | Independence, reliability, and limitations |
| $T_w,h$ | Neural history and prediction horizon | Physiology, hardware, and training validation |
| interval / rounding | Label boundaries and sampling mapping | Raw time, clock, and endpoints |
| interpolation / max gap | Continuous label estimation | Signal type, valid coverage |
| unknown policy | Unknown, rejection, and transition | Do not forcibly assign rest |
| $w_i,T$ | Label weights and noise assumptions | Independent annotation validation |
| update time | Actual time a label becomes available | Online causal order |
| group split | Independent data unit | Person, session, trial, text |

### 3. Pseudo-Code for Causal Training Samples

```text
for each decision_time in original timeline:
    X = neural samples captured and available by decision_time
    target_time = decision_time + prediction_horizon
    label = lookup verified label source at target_time
    if X or label invalid:
        record rejected sample and reason
    else:
        save X, label, source, target_time, available_time, group_id
for each online update:
    use only labels with available_time <= update_time
    record model version before and after update
```

This pseudo-code does not use real data. `target_time` may be later than the decision time, and training labels may be obtained later; offline construction and online availability should be distinguished. Real-time windows also need to retain device packet loss and synchronization errors.

## Performance Evaluation and Quality Control

### 1. Label Correctness and Coverage

For class labels with an independent reference, report the confusion matrix, per-class error rate, macro-averaged metrics, valid coverage, and unmatched-event rate. For continuous labels, report RMSE with explicit units, bias, P95 absolute error, and actual availability latency. For sequence labels, use edit distance decomposed into substitutions, deletions, and insertions:

$$
{\rm CER}=(S+D+I)/N_{\rm reference}.
$$

Word error rate WER is analogous, in units of words. When there are many insertions, the error rate can exceed 100%; one cannot simply assume that accuracy always has the ordinary classification meaning of $1-{\rm CER}$. Text correctness does not imply temporal path correctness.

For human or user confirmation, record inconsistency and uncertainty. For samples without a true intention reference, the evaluation should state explicitly whether it is task-instruction consistency, actual behavior prediction, or task success, rather than claiming to have validated true intention.

### 2. Timing Error and Sensitivity

Validate clocks at independent synchronization anchors; validate event times against behavioral label references. Check the effects of different lags, window widths, label smoothing, and unknown policies on neural decoding. Device offset, annotation-boundary error, and true physiological lag should be separated; the offset giving the highest prediction score must not replace physical calibration.

If label boundaries may have $\pm\delta$ error, boundary-perturbation sensitivity analysis can be performed on the development set; report task-level performance changes, class retention, and uncertain samples. For brief states, boundary error can be large relative to duration. Do not use hindsight data to adjust the timing of actual online output.

### 3. Independent Validation and Online Updates

Overlapping windows of the same trial, stimuli for the same target choice, and data from the same person are dependent. Choose independent-person, session, task, or contiguous-block splits according to the deployment goal, preserving all derived relationships. All data-driven alignment, label cleaning, pseudo-label selection, and threshold fitting should stay within the permitted data range. Cross-person evaluation should not determine individual time lags using the test person's ground truth and still call it zero calibration.

Continuous updates are evaluated in the order of prediction first, label acquisition and update later (prequential idea), compared with a frozen seed model and equal-budget supervised calibration. All sessions and update failures should be recorded; one must not report only periods with higher pseudo-label confidence. For language-model-assisted tasks, report the raw neural model output and the language-revised result separately to avoid masking neural decoding degradation.

## Relation to Brain-Computer Interfaces

Label acquisition determines what the decoder learns; temporal alignment determines the causal interpretation of neural activity and targets. Motor BCI needs to choose supervision between goal proxies and true actions; speech BCI can rely on sequence-level labels and latent alignment; asynchronous control needs non-control and unknown states; FES and shared autonomy need separate recording of user intention proxies, machine commands, and actual movement. Label cost, quality, latency, and independence are as important as decoding model complexity. True closed-loop performance still must be independently validated under autonomous user control and explicit task conditions.

## Representative Studies and Reproducibility Information

### 1. Closed-Loop Intention Re-Targeting in ReFIT-KF

Gilja et al. (2012) re-estimated training velocity using task goals in motor-cortex array cursor experiments in two rhesus macaques and improved Kalman control. The paper abstract reports roughly halved target acquisition time and demonstrates sustained use and generalization to more complex tasks. This result pertains to the complete control algorithm, not a general gain from label re-targeting alone. The publisher abstract and method illustration were checked; animal data were not reanalyzed and complete per-task numbers were not rewritten (Gilja et al., 2012, Nat Neurosci).

### 2. Rapid Human Calibration

Brandman et al. (2018) compared a steady-state Kalman filter with GP-DKF in three participants with tetraplegia, reporting in the abstract that stable peak performance was reached within 3 min after initial calibration; the first closed-loop BCI user T5 acquired a target 37 s after starting calibration. The result pertains to a short cursor task and a specific calibration system and does not represent the needs of arbitrary training labels. The PubMed abstract was checked; the complete calibration sequence was not reproduced (Brandman et al., 2018, J Neural Eng).

### 3. Sequence Labels and Speech Decoding

Graves et al. (2006) proposed CTC for direct training on unsegmented sequences; the original validation used TIMIT speech data, not neural experiments. Willett et al. (2023), in a human attempted-speech study, reported 62 words/min, with 9.1% WER on a 50-word vocabulary and 23.8% WER on a 125,000-word vocabulary. The two establish the algorithmic basis of sequence supervision and neural text decoding task results; in this round, the complete temporal-alignment training details of the speech study were not obtained, so per-phoneme boundary accuracy is not inferred from these performance numbers (Graves et al., 2006, ICML; Willett et al., 2023, Nature).

### 4. Long-Term Pseudo-Label Updates with CORP

Fan et al. (2023) conducted an online trial with one intracortical handwriting BCI clinical-trial participant over 403 days and 15 evaluation sessions. The public main text reports a mean accuracy of 93.84% ± 2.28 when using CORP, and compared recalibration and a frozen seed model; the task was copying sentences according to screen prompts, and the original seed model came from prior data. This study supports the value of language-model pseudo-labels in a specific long-term communication system, but cannot prove that all pseudo-labels are reliable in natural free expression, nor claim initial unsupervised operation. The formal NeurIPS paper and the PubMed record were cross-checked; all CER/WER values were not recomputed (Fan et al., 2023, NeurIPS).

### 5. Intention Proxies in Rehabilitation

Biasiucci et al. (2018) used EEG to distinguish hand extension attempts from rest, triggering FES in the BCI group based on decoded activity and delivering stimulation in the sham group non-neurally. Their design makes the temporal association between intention proxy and feedback an intervention factor. Clinical motor improvement is a therapeutic outcome, not label precision. This paper is used here to illustrate the distinction between task supervision and actual execution; specific human stimulation settings are not restated (Biasiucci et al., 2018, Nat Commun).

## Applicability Limits and Failure Conditions

- Experimental instructions, external actions, machine assistance, and true intentions may differ; without direct observation, intention cannot be uniquely recovered from labels.
- Clock misalignment, boundary error, filter delay, and future label information can cause spurious correlations and overestimation of online performance.
- Goal re-targeting may be wrong during obstacle avoidance, goal changes, and non-control states.
- Temporal paths inferred by CTC or DTW are not measured neural event times.
- Pseudo-labels may reinforce systematic bias and language priors; high confidence does not guarantee label truth.
- Data-driven label screening may reduce coverage of difficult conditions; unknown, excluded, and failed cases must be reported.
- In this round, no real neural data, independent label review, or algorithm reproduction was run; no general label noise rate or fixed optimal lag is provided.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Gilja et al., 2012, Nat Neurosci | Gilja V et al. A high-performance neural prosthesis enabled by control algorithm design. | 15:1752–1757 | https://doi.org/10.1038/nn.3265 | Original animal closed-loop study | Abstract, training illustration; goal-directed proxy labels and complete algorithm |
| Brandman et al., 2018, J Neural Eng | Brandman DM et al. Rapid calibration of an intracortical brain-computer interface for people with tetraplegia. | 15:026007 | https://doi.org/10.1088/1741-2552/aa9ee7 | Human closed-loop study | Abstract; short calibration in three participants |
| BIDS, 1.11.2, Events | BIDS Specification. Events. | 1.11.2; specification verified in the previous round | https://bids-specification.readthedocs.io/en/stable/modality-agnostic-files/events.html | Formal specification | Event time origin and label tables |
| Kothe et al., 2025, Imaging Neurosci | Kothe C et al. The lab streaming layer for synchronized multimodal recording. | 3 | https://doi.org/10.1162/IMAG.a.136 | Original system study | Device time and time-correction limitations |
| Graves et al., 2006, ICML | Graves A, Fernández S, Gomez F, Schmidhuber J. Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks. | ICML:369–376 | https://doi.org/10.1145/1143844.1143891 | Original algorithm | Publisher abstract; unsegmented sequences; formulas are method definitions |
| Willett et al., 2023, Nature | Willett FR et al. A high-performance speech neuroprosthesis. | 620:1031–1036 | https://doi.org/10.1038/s41586-023-06377-x | Human BCI study | PubMed abstract; text speed and WER, complete alignment details not verified |
| Fan et al., 2023, NeurIPS | Fan C et al. Plug-and-Play Stability for Intracortical Brain-Computer Interfaces: A One-Year Demonstration of Seamless Brain-to-Text Communication. | Adv Neural Inf Process Syst 36:42258–42270 | https://papers.nips.cc/paper\_files/paper/2023/hash/83a14a36de4502bac5b580db36e81858-Abstract-Conference.html | Human long-term online study | Formal conference abstract, PMC main-text Results; pseudo-labels, seed model, and 403 days |
| Biasiucci et al., 2018, Nat Commun | Biasiucci A et al. Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke. | 9:2421 | https://doi.org/10.1038/s41467-018-04673-z | Human controlled study | Main-text Methods; attempt/rest labels, neural-dependent feedback |
