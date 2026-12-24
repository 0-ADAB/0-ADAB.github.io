---
publish: true
aliases:
  - Individualized decoder calibration
  - Subject-specific decoder calibration
  - Personalized BCI calibration
  - Individual decoder calibration
title: Individualized Decoder Calibration
description: Estimation of decoding parameters specific to an individual's neural signals, task, and feedback state; open-loop and closed-loop calibration, regularization, coadaptation, self-calibration, and evaluation of calibration cost.
created: 2026-12-19T06:26:14.997Z
---

# Individualized Decoder Calibration

> **One-sentence introduction:** Individualized decoder calibration uses the current user's neural recordings together with task labels, behavioral goals, or validated proxy feedback to estimate and adjust the mapping from neural signals to control commands, so as to obtain a decoder suited to that individual and operating situation (Vidaurre et al., 2011, Neural Comput; Jarosiewicz et al., 2013, J Neural Eng).

## Quick Understanding

The same brain–computer interface (BCI) task may manifest as different neural activity strength, spatial distribution, frequency, temporal delay, or neuronal tuning relationships across users. The role of calibration is to determine the decoding rule from individual data, not to require the user to produce exactly identical neural patterns. Even within one person, the effective mapping may differ between first recordings, after receiving feedback, when re-donning the device the next day, and during long-term implanted recording.

A traditional workflow first collects labeled calibration data, trains a decoder, and then performs independent feedback operation; closed-loop calibration re-estimates the model during the actual feedback process; coadaptation considers both user skill change and algorithm update. Whether the calibration process is shortened, whether actual operation improves, and whether recalibration is still needed in the long term are different questions (Vidaurre et al., 2011, Neural Comput; Brandman et al., 2018, J Neural Eng).

## Method Objectives and Applicable Conditions

### Targets, Inputs, and Outputs

- Targets: BCIs that can support intention or state decoding, such as scalp EEG, intracranial electrocorticography, or intracortical population neural recordings. The evidence in this node comes mainly from EEG motor imagery, ERP, SSVEP, and intracortical cursor and handwriting communication; it cannot be generalized directly to all signal modalities.
- Inputs: individual raw recordings, valid channels and sampling information, preprocessing, task cues and events, actual or attempted behavior, feedback and controller logs; optionally historical data, generic models, and additional physiological sensors.
- Outputs: feature transformations and decoder parameters, control gain/offset, rejection threshold, training scope and model version, independent validation metrics, and conditions under which updating is permitted.
- Objective: obtain usable and stable individual control under a limited calibration budget and realistic operating constraints, rather than merely minimizing training-set error.
- Scope: individualized calibration focuses on "how to establish a usable mapping for this user"; transfer learning and domain adaptation focus on exploiting other data domains; cross-session feature alignment focuses on establishing compatible representations. The three can form one system but are not synonymous methods. Sensor metrological calibration, probability calibration (consistency between predicted probabilities and actual frequencies), and user training alone are not all that this node means.

### Calibration Information and Observability

| Type | Label/feedback source | Main conditions |
| --- | --- | --- |
| Initial supervised calibration | Cue category, observed trajectory, executed or attempted movement | Labels time-synchronized with neural activity, covering all expected commands |
| Closed-loop recalibration | Control target, feedback trajectory, determinable task events | Assumption of correspondence between proxy intention and actual intention must be explicit |
| Unsupervised adaptation | Unlabeled feature statistics, drift estimation | Usable only when the corresponding statistical assumptions hold |
| Self-calibration | Reliable clicks, error corrections, external semantics, or behavioral pseudo-labels | Pseudo-label quality, update gating, and rollback mechanism |
| Historical individual initialization | Previous data and models of the same person | Recording conditions, task, and feature space compatible |

Categorical cues are experimental instructions, not directly observed neural intentions. The intended trajectory of a paralyzed user is generally not directly measurable; using the cursor target direction as a proxy for intention is task-specific. In open environments, voluntary cancellation, hesitation, or target switching may conflict with that proxy. Research on closed-loop calibration needs to report both the source of inferred labels and the evaluation of actual behavior (Gilja et al., 2012, Nat Neurosci; Jarosiewicz et al., 2013, J Neural Eng).

## Basic Principles

### 1. Statistical Decision Under Individual Conditions

Let $X_i\in\mathbb R^{C\times T}$ be the multi-channel recording of the $i$-th valid time window, $C$ the number of channels, and $T$ the number of sampling points; $\phi_\eta(X_i)=z_i\in\mathbb R^d$ is a feature map parameterized by $\eta$. $y_i$ is a discrete command, or a continuous movement variable expressed in task coordinate units. Denote the joint distribution for individual $u$ and session $s$ as $P_{u,s}(X,y)$. General supervised calibration can be expressed as:

$$
(\hat\eta,\hat\theta)=\arg\min_{\eta,\theta}
\frac1n\sum_{i=1}^n\ell(f_\theta(\phi_\eta(X_i)),y_i)
+\lambda_\theta\Omega(\theta)+\lambda_\eta\Psi(\eta).
$$

This equation is a general formulation of regularized decoding training; the loss and regularization terms must be chosen according to the task and feature scale. Classification can use cross-entropy and continuous movement can use squared error; the cost of real control also includes erroneous actions, latency, and user correction cost. $n$ is the number of valid calibration windows and cannot simply be equated with the number of independent trials, because overlapping windows, the same cue, and slow-varying background create dependence.

Individualization can occur at the levels of preprocessing (reference, filtering), features (frequency bands, spatial filtering, time windows, neural channel selection), model (weights, offsets), controller (velocity gain, dwell time, click threshold), etc.; calibration at one level does not mean other levels have been validated. The small-sample, high-dimensional covariance estimation problem in EEG is a component that individual models particularly need to address (Blankertz et al., 2011, NeuroImage).

### 2. Discrete Decoding: LDA, Regularization, and Bias Adjustment

For two classes $k=0,1$, assuming features follow a conditional Gaussian model with common covariance $\Sigma$, means $\mu_k$, and class priors $\pi_k$, the log posterior ratio of linear discriminant analysis (LDA) can be written as

$$
g(z)=w^\top z+b,\qquad
w=\Sigma^{-1}(\mu_1-\mu_0),
$$

$$
b=-\frac12(\mu_1+\mu_0)^\top w+\log\frac{\pi_1}{\pi_0}.
$$

Class 1 is chosen when $g>0$ (symmetric error cost). For multiple classes, compute $\delta_k(z)=z^\top\Sigma^{-1}\mu_k-\mu_k^\top\Sigma^{-1}\mu_k/2+\log\pi_k$ for each class and choose the largest. Different error costs can be expressed separately through decision thresholds; the uniform cue proportion in the task cannot automatically be treated as the actual operating prior.

If $d$ is close to or larger than the effective number of training samples, the sample covariance may be ill-conditioned or singular. A commonly used shrinkage estimator is

$$
\hat\Sigma_\alpha=(1-\alpha)S+\alpha\tau I_d,\quad
\tau=\operatorname{tr}(S)/d,\quad 0\leq\alpha\leq1 .
$$

$S$ is the pooled within-class covariance; $I_d$ is dimensionless and $\tau$ has the same units as $S$. If feature units are inconsistent, training-time scaling should be defined first. Shrinkage reduces variance and improves the conditioning of inversion, but does not recover unobserved neural information; $\alpha$ should be determined by the applicable estimation method or by within-training validation. Blankertz et al.'s ERP tutorial demonstrates the value of shrinkage LDA for high-dimensional single-trial analysis (Blankertz et al., 2011, NeuroImage).

If class means are jointly shifted $\mu'_k=\mu_k+\Delta$ while the covariance and priors are unchanged, the original $w$ is unchanged and $b'=b-w^\top\Delta$. This algebraic result shows that under a specific drift, updating only the intercept is sufficient. The conditions under which the overall mean can be used unsupervised to estimate $\Delta$ include stable class proportions; if proportions change, the between-class direction rotates, or the covariance changes, the mean difference cannot identify the true shift. Vidaurre et al. studied unsupervised LDA adaptation to deal with non-stationarity from calibration to feedback; one cannot infer from that work that updating only the bias suffices in all situations (Vidaurre et al., 2011, IEEE Trans Biomed Eng).

### 3. Motor Imagery: Individual Spatial Filtering and Frequency Bands

Two-class motor imagery often uses common spatial patterns (CSP) combined with log-variance. Let $C_k$ be the average of centered trial covariances for class $k$ (whether trace normalization is applied must be recorded), and seek

$$
\max_{w\ne0}\frac{w^\top C_1 w}{w^\top(C_0+C_1)w},
\qquad C_1w=\lambda(C_0+C_1)w .
$$

Select several spatial filters from the eigenvalues at both ends. For $w_j^\top X_i$, $\log(v_{ij}/\sum_jv_{ij})$ can be computed, where $v_{ij}$ is the temporal variance; if direct log power is used, the power units or relative reference must be explicit. The denominator must be nonzero. This is an exposition of the classic two-class form and does not represent all filter-bank CSP or multi-class implementations. Spatial filters, frequency bands, and classifiers should all be fitted on the individual's training data or historically compatible data. Choosing the optimal frequency band based on all test labels overestimates the individual calibration result.

Krauledat et al. extracted CSP prototype filters from the same individual's historical sessions, reducing single-day model fluctuation and repeated acquisition burden (Krauledat et al., 2008, PLoS One). Discriminative weights of spatial filters cannot be taken directly as source locations; if EMG or eye movements are class-related, they may also produce high classification scores.

### 4. Evoked Responses: Specificity of ERP and SSVEP

ERP target and non-target responses have different spatiotemporal distributions; individual calibration can estimate time windows, spatial weights, within-class covariance, and selection thresholds. A single character may accumulate evidence over multiple flashing trials, so flashing-level AUC and character-selection-level accuracy must be distinguished.

Steady-state visual evoked potentials (SSVEP) can use analytic references corresponding to the stimulus frequency and its harmonics, or the individual's actual response template. Task-related component analysis (TRCA) exploits repeatable components across multiple trials of the same stimulus class. Let $X_i$ be the aligned and centered EEG of the same class and define the simplified matrices:

$$
S=\sum_{i\ne j}X_iX_j^\top,\qquad Q=\sum_i X_iX_i^\top,
\quad \max_w\frac{w^\top S w}{w^\top Qw}.
$$

Under the condition that $Q$ is positive definite or appropriately regularized, solve the generalized eigenvector problem, then match the test response to the corresponding individual template. This expression is the time-domain covariance form of TRCA; actual filter banks, combined TRCA, correlation scores, and delay compensation vary by implementation (Nakanishi et al., 2018, IEEE Trans Biomed Eng). Templates are sensitive to stimulus timing, refresh rate, gaze state, and response delay; the result that individual templates outperform a certain analytic reference in an experiment does not imply that all SSVEP systems must have supervised calibration.

### 5. Continuous Movement: State-Space Models and Calibration

Intracortical BCIs can use binned spike counts or threshold-crossing counts as the observation vector $r_t\in\mathbb R^m$. Let $x_t$ be the motor state such as position/velocity (e.g., cm, cm/s, or system-defined normalized coordinates); a typical linear Gaussian state-space model is

$$
x_t=Ax_{t-1}+q_t,\quad q_t\sim\mathcal N(0,Q),
$$

$$
r_t=Hx_t+b+e_t,\quad e_t\sim\mathcal N(0,R).
$$

$A$ is the state transition, $H$ the neural tuning coefficient, $b$ the baseline, and $Q,R$ the process and observation noise covariances, respectively; the units of $H$ are neural observations divided by the corresponding state units. If $r_t$ is counts rather than firing rate, the bin duration should be recorded and Hz should not be mixed in directly. Linear Gaussian is only an approximation to count observations. Training can estimate $H,b$ by regression with an intercept, estimate $R$ from residuals, and determine $A,Q$ from task trajectories or control design.

Standard Kalman prediction and update are

$$
\hat x_t^-=A\hat x_{t-1},\quad P_t^-=AP_{t-1}A^\top+Q,
$$

$$
K_t=P_t^-H^\top(HP_t^-H^\top+R)^{-1},
$$

$$
\hat x_t=\hat x_t^-+K_t(r_t-H\hat x_t^--b),
\qquad P_t=(I-K_tH)P_t^- .
$$

This is the general linear Kalman form; a steady-state filter uses a fixed gain when conditions allow, without computing all covariances at every sample. Numerical implementations can use the Joseph form to preserve symmetry and positive semi-definiteness. Velocity integration, position observation, stopping logic, and constraints differ substantially across systems. The general state model above cannot be taken as the full implementation of ReFIT-KF or GP-DKF (Gilja et al., 2012, Nat Neurosci; Brandman et al., 2018, J Neural Eng).

### 6. Open-Loop–Closed-Loop Calibration and Intention Relabeling

During open-loop recording the user observes, imagines, or attempts preset movements; in closed loop the neural decoding directly affects feedback. Motor preparation, visual feedback, error correction, and strategies may differ between the two. Jarosiewicz et al. compared two tetraplegic users while controlling other factors and observed that closed-loop calibration improved control and tuning model quality (Jarosiewicz et al., 2013, J Neural Eng).

One key idea of ReFIT-KF is to re-estimate the user's motor intention from the closed-loop task goal and current cursor state, rather than treating the movement output already distorted by the old decoder as ground truth. To illustrate the goal-direction proxy, given current position $p_t$ and target $p^*$, a direction can be constructed as

$$
d_t=\frac{p^*-p_t}{\|p^*-p_t\|_2},
\qquad \tilde v_t=a_t d_t ,
$$

where $a_t\geq0$ is the specified speed magnitude, and a stopping rule should exist inside the target to avoid a zero denominator. This is only a simplified mathematical illustration of goal-directed relabeling, not the complete original training algorithm of ReFIT-KF. The proxy relies on the goal being known and the user actually moving toward that goal; obstacle avoidance, deliberately curved paths, or non-goal-directed control may violate the assumption. The closed-loop results of Gilja et al. in non-human primates support this design, but cannot be extrapolated automatically to language, free movement, or all human tasks (Gilja et al., 2012, Nat Neurosci).

### 7. Small-Sample Individualization: Priors and Parameter Update Scope

Given an existing population model or personal historical model $\theta_0$, one can estimate from target data:

$$
\hat\theta=\arg\min_\theta
\frac1n\sum_i\ell(f_\theta(z_i),y_i)+
\frac\lambda2\|\theta-\theta_0\|_2^2.
$$

This is a general form with historical parameters as the shrinkage center; under a Gaussian prior the quadratic penalty can be interpreted as maximum a posteriori estimation. The effect of $\lambda$ depends on loss normalization and parameter scale. One may calibrate only the output layer, bias, channel mapping, or part of the network, or update in full when enough samples are available. When the source model and target structure mismatch, a strong prior can cause negative transfer. This objective is a general modeling formulation, not parameters of a specific human study.

If continuous regression uses matrix $Z\in\mathbb R^{n\times d}$ and output $Y\in\mathbb R^{n\times p}$, under centered data and uniform scaling the ridge-type update is

$$
\hat B=(Z^\top Z+n\lambda I)^{-1}(Z^\top Y+n\lambda B_0).
$$

It requires $\lambda>0$ or sufficient rank; the intercept can be estimated separately. A stable linear solve can be used instead of explicit inversion. Historical CSP prototypes and studies of individual optimization from subject-independent classifiers provide different initialization routes (Krauledat et al., 2008, PLoS One; Vidaurre et al., 2011, Neural Comput).

### 8. Coadaptation and Self-Calibration

Coadaptive learning means the human forms a more decodable strategy through feedback while the algorithm learns from new data. Consequently, the training-sample distribution is no longer produced by an independent fixed process; replacing the decoder also changes the feedback the user receives. Vidaurre et al. started from a subject-independent model, updated with supervision first and then without supervision; the results indicate that some users can avoid separate offline training but still obtain individual data during feedback (Vidaurre et al., 2011, Neural Comput).

The general form of online updating is

$$
\theta_{t+1}=\theta_t-\eta_t g_t\nabla_\theta
\ell(f_{\theta_t}(z_t),\tilde y_t).
$$

$\eta_t$ is the learning rate, $g_t\in[0,1]$ the update gate; $\tilde y_t$ may be a true label or a validated proxy. If the label is not yet available, only an estimate that does not depend on it can be performed; future error corrections cannot be used for the prediction at that time. A real deployment can freeze the model, atomically switch versions in the background once the buffer conditions are met, and retain the previous usable model. This is an engineering recommendation based on online learning and closed-loop risk, not a uniform clinical standard.

CORP uses a language model to correct the decoded handwriting iBCI output as pseudo-labels and continuously update the model. The language prior provides structural constraints independent of the neural data, but cannot guarantee that the corrected result equals what the user actually intended to express; names, technical terms, rare expressions, and erroneous model corrections need particular evaluation (Fan et al., 2023, NeurIPS).

### 9. Trade-off Between Calibration Amount and Stability

Calibration time includes valid acquisition, trial intervals, device preparation, model training, and necessary user confirmation. If only the bias is updated, the data required usually differ from retraining high-dimensional spatial filters or neural networks; this should be measured through calibration learning curves rather than inferred as a fixed trial count from the number of parameters.

Let $U(n)$ be the target validation performance and $U_{\rm ref}$ a predefined reference; one can use the calibration time at which the threshold is first reached and the quality requirement is continuously satisfied:

$$
T_{\rm ready}=\inf\{t: U(t)\ge U_{\min},\ \text{QC}(t)=1\}.
$$

This is an operational evaluation definition; the threshold is predetermined by the task. The final test set must not be repeatedly used as the stopping criterion during the evaluation of threshold attainment. Users who do not reach the threshold should be reported as failures with the observed upper limit, not only successful users counted. Brandman et al. used calibration time–control performance relationships to study the possibility of rapidly reaching a plateau, but the results from their three users cannot serve as a general upper bound (Brandman et al., 2018, J Neural Eng).

## Implementation Workflow and Key Parameters

### 1. Before Calibration: Define the Task and Labels

1. Clarify the target function, control degrees of freedom, available sensors, final operating mode, and error costs. For continuous control, set a neutral output and abnormal exit conditions.
2. Verify channels, references, timestamps, sampling rate, impedance/valid signal, and event latency. Initial calibration and actual use should use consistent signal processing and feedback hardware as far as possible.
3. Determine labels: cues, observed trajectories, actual behavior, attempted direction, clicks, or language proxies; record item by item their differences from true intention and segments that cannot be determined.
4. Arrange independent acquisition blocks by task, class, and state; splits for training/validation should use trials, blocks, or sessions as units, reserving a complete independent test set. Do not separately train and validate on overlapping segments derived from the same raw trial.

### 2. Model Building and Phase Transitions

- Initial model: prioritize a simple baseline using only target data (LDA, ridge regression, KF, etc.), optionally initialized from historical or population models. A weaker untuned baseline must not be used to exaggerate the benefit of individualization.
- Training: fit reference statistics, normalization, spatial filters, feature selection, parameters, and regularization within each training fold; select candidates on validation data and evaluate after freezing.
- Open-loop pre-calibration: when necessary, build a minimally operational model and confirm initial control through independent calibration checks.
- Closed-loop data: collect logs including corrections, stopping, feedback, and task goals; label assistive control and true decoding output separately, avoiding attributing success of control assistance to neural decoding.
- Updating: choose the minimal necessary update scope, train with labels already obtained; record the version and time range of updated data at each switch. Retain independent evaluation blocks and a safe fallback plan.
- Termination: predefine the stable operating level, maximum calibration budget, and alternative strategy after failure; do not force unlimited additional trials.

### 3. Key Parameters and Recording Requirements

| Parameter | Unit/form | Basis and validation |
| --- | --- | --- |
| Effective calibration amount | Trials, blocks, s/min | Class coverage, learning curve; failures and retries all counted |
| Feature time window/step | ms/s | Compatible with the target neural process and system latency |
| Frequency band, spatial filter dimensionality | Hz, integer | Selected within training; avoid using test labels |
| Model structure, regularization strength | Algorithm, real number | Matched to effective sample size and scale |
| Neural binning and smoothing | ms, filter parameters | Record causality and control update rate |
| Intention labels, targets, and assistance | Events, trajectories, units | Distinguish measurement, inference, and assistive action |
| Parameter update frequency, step size | s/trial, real number | Trade-off between drift speed and stability |
| Pseudo-label screening | Rules, thresholds | Independently check accuracy; record rejections and error propagation |
| Control gain, dead zone, rejection | Task-related units | Independently evaluate erroneous actions and latency |
| Version and rollback | Hash, timestamp | Fully save model, preprocessing, and update logs |

### 4. Reproducible Experimental Design

Split calibration data into an initial set, a time-arriving update set, and reserved validation/test sets. When simulating online operation by offline replay, first predict with the current model, then update after feedback that is permitted to be obtained. State resets, model parameters, and filter caches must follow the real temporal order. If tuning spans multiple sessions, it should be completed within historical sessions and thresholds not selected on the reserved new session.

MOABB provides unified BCI data loading and within-session, cross-session, and cross-subject evaluation frameworks; its default leave-one-session-out design does not necessarily equal forward deployment by real dates, and a separate split should be set according to the goal (Jayaram & Barachant, 2018, J Neural Eng; MOABB, 1.8.0, API/Release notes). Intracortical online experiments must record display latency, command dispatch, assistive control, and definitions of success and timeout.

## Performance Evaluation and Quality Control

### 1. Decoding and Control Are Different Evaluation Layers

Discrete class accuracy $Acc=n_{\rm correct}/n$; with class imbalance report balanced accuracy, confusion matrix, and per-class recall. ERP can report AUC; character-level accuracy must be listed separately. For continuous quantities report per dimension $RMSE=\sqrt{n^{-1}\sum_t(\hat y_t-y_t)^2}$ and $R^2=1-\sum_t(y_t-\hat y_t)^2/\sum_t(y_t-\bar y)^2$ (denominator nonzero). A continuous behavioral proxy is not the true hidden intention, so the error is only relative to the defined reference.

For $N$-class selection with equal probabilities and equal error distribution, the commonly used theoretical information transfer can be computed:

$$
B=\log_2N+p\log_2p+(1-p)\log_2\frac{1-p}{N-1},
\qquad ITR=\frac{60B}{T_{\rm sel}}.
$$

$T_{\rm sel}$ is the actual selection duration (s), $p$ the selection accuracy, with the limit convention $0\log 0=0$, $N>1$. It should be interpreted as bits/min only when the assumptions hold; cue, waiting, correction, and rejection time should be included. For unequal priors, asymmetric errors, or continuous spelling, prefer reporting the measured effective output rate and error rate. High-speed SSVEP spelling studies show the joint importance of selection time and accuracy (Nakanishi et al., 2018, IEEE Trans Biomed Eng).

Online cursor evaluation includes success rate, target acquisition time, path efficiency, timeout proportion, click errors, and unintended movement when no movement is required. Whether assistive control is enabled, target size/distance, dwell time, and handling of failed trials must be consistent for closed-loop model differences to be interpretable.

### 2. Individual Calibration Curves and Independent Controls

- Evaluate zero target labels, different target-label budgets, and full supervised calibration separately; report independently whether unlabeled target data are available.
- Controls include a fixed population model, a historical personal model, same-day target-only training, and the updated model; all methods use the same effective time and label budget.
- Individual differences in calibration performance require reporting the median, distribution, and proportion not reaching the operating standard; do not provide only pooled cross-trial means.
- For repeated sessions use paired differences and subject-level interval estimates, avoiding treating repeated time windows from the same person as independent samples.
- Preprocessing, feature selection, and label correction used for calibration data should all be included in the data leakage audit; model selection must not access outer test labels.
- Record long-term recalibration frequency, failed days, recovery duration, and actual usage time, distinguishing sustained control within one experiment from a long-term system requiring no maintenance.

### 3. Quality Control Specific to Self-Calibration

For pseudo-label models retain validation samples for which a true reference can be obtained, and report the raw neural output, the corrected output, and the updated neural model's performance separately. If confidence is low or corrections conflict, stop updating rather than learning unconditionally. For external device control, verify worst-case control errors, version-switch stability, and manual stopping; these are risk-control recommendations, not universal safety thresholds proven by this literature.

## Relation to Brain-Computer Interfaces

Calibration of EEG motor imagery BCIs often jointly optimizes frequency bands, spatial filters, and classification boundaries; ERP/SSVEP can learn individual response templates, spatiotemporal discrimination, and selection strategies. Intracortical systems map neural population activity to cursor, text, or other control quantities, where the design of closed-loop feedback and intention proxies is crucial.

Calibration cannot replace signal quality control: channel drop-out, severe artifacts, front-end saturation, or unknown time delays should be handled first. Absorbing distribution changes caused by device failure into decoding weights masks the cause. Algorithm updates also change the user's feedback environment; for BCIs with rehabilitation goals, decoding accuracy does not automatically equal long-term rehabilitation benefit. Representative human trials mainly support technical feasibility for specific control tasks, not proof of effectiveness for all people with disabilities.

## Representative Studies and Reproducibility Information

### Vidaurre et al.: Coadaptation Replacing Separate Offline Calibration (Vidaurre et al., 2011, Neural Comput)

- Subjects: 11 volunteers, sensorimotor-rhythm-based EEG BCI.
- Method: initialization from a subject-independent classifier, individualized with supervised methods during feedback, followed by unsupervised drift tracking.
- Results: 6 users (including 1 novice) achieved good performance after 3–6 min adaptation; the study also reported that participants who previously had difficulty using BCI achieved significant control within less than 60 min.
- Limitations: the times here are the adaptation phase in this experiment, not preparation time for all users; the absence of separate offline calibration does not mean there is no individual learning data. For the detailed threshold of "good performance" and operating parameters, this round verified only the abstract and does not extrapolate numbers.

### Krauledat et al.: Using Personal Historical Spatial Filters (Krauledat et al., 2008, PLoS One)

- Method: determine prototypes from the CSP filters of each user's previous sessions, pre-build individual classifiers; online tests no longer collect same-day calibration data separately.
- Results: in this series of online experiments, no classification performance decrease due to omitting calibration was observed.
- Limitations: users had historical recordings, not zero data for entirely new users; absence of observed decrease does not equal a completed general equivalence test.
- Reproduction: open original text Methods section "Zero-Training Filters and Classifier"; the original code was not run this round.

### Gilja et al.: ReFIT-KF (Gilja et al., 2012, Nat Neurosci)

- Subjects: rhesus monkeys implanted with motor cortex arrays, neural cursor control.
- Method: retrain the Kalman decoder based on intention estimates from the closed-loop control process.
- Results: the abstract reports target acquisition time roughly halved, and generalization in more complex tasks without retraining, with continuous use lasting several hours.
- Limitations: comparisons relate to the study's existing neuroprosthetic algorithm; not all calibration time is halved, and this is not a human clinical efficacy conclusion.

### Jarosiewicz et al.: Direct Comparison of Open- and Closed-Loop Conditions (Jarosiewicz et al., 2013, J Neural Eng)

Two BrainGate2 tetraplegic participants performed center–out–back cursor tasks. The study controlled the amount of calibration data and the interval from calibration to testing, comparing models trained on open-loop observation/imagery versus closed-loop data; closed-loop data improved control and increased the accuracy and strength of the tuning model, and further updating with recent data provided additional improvement. Given the small number of participants and the explicit task goals, this cannot be generalized directly to goal-free movement. The full-text entry is available via DOI; this round relied on the abstract and did not add unverified effect sizes.

### Brandman et al.: Rapid Onboarding (Brandman et al., 2018, J Neural Eng)

- Subjects: 3 tetraplegic participants.
- Control methods: steady-state Kalman filter and the Gaussian-process-regression-related GP-DKF.
- Results: in their protocol, a plateau in closed-loop cursor control performance was reached within 3 min after calibration onset; the novice T5 using GP-DKF in closed loop acquired one target 37 s after onset.
- Limitations: first target acquisition time and stable usable level are different metrics; hardware preparation costs of all kinds are not included, and this is not a general calibration duration. Data details and algorithm implementation follow the paper.

### Jarosiewicz et al.: Self-Calibrating Point-and-Click Typing (Jarosiewicz et al., 2015, Sci Transl Med)

The study performed self-paced point-and-click input on an intracortical BCI in people with tetraplegia, using software to automatically mitigate signal non-stationarity; the abstract reports control without dedicated interruption for calibration over spans of hours to days. This evidence supports using feedback during normal use to maintain decoding, but does not mean implanted recordings are permanently stable. The PMC full text is locatable; this round did not recompute character rates or update hyperparameters item by item.

### Fan et al.: Long-Term Individualized Updating of CORP (Fan et al., 2023, NeurIPS)

- Subject: 1 clinical trial participant, online handwriting intracortical BCI.
- Method: language-model error correction generates pseudo-labels and continuously updates the neural decoder online (Continual Online Recalibration with Pseudo-labels, CORP).
- Results: the study reported a stable decoding accuracy of 93.84% over a 403-day span, outperforming its comparison methods.
- Limitations: single person, specific handwriting communication task; 403 days does not mean continuous uninterrupted use every day. The accuracy follows the paper's reported definition and cannot replace character-level error rate without a language prior or other task performance; this round did not reproduce the language model or parameter updates.

## Applicability Limits and Failure Conditions

| Failure situation | Cause and direction of handling |
| --- | --- |
| Calibration task differs from use task | Conditional distribution changes; collect representative data during actual feedback |
| Cues/targets cannot represent intention | Proxy label bias; flag trials with uncertain or voluntarily changed goals |
| Small sample, high dimension | Unstable parameters; reduce update scope, use shrinkage or historical priors |
| Target labels missing | Unsupervised statistics do not necessarily identify the label mapping; need anchors or independent validation |
| Strong artifacts covary with class | Learning non-neural cues; independent physiological monitoring and cross-condition testing |
| Persistent self-training errors | Pseudo-labels reinforce old errors; gating, human feedback, version rollback |
| User state and strategy change | Rapid model updates may hinder skill formation; compare fixed versus updated strategies |
| Device failure or abrupt valid-channel change | First determine hardware validity; model calibration cannot recover missing observations |
| Offline advantage does not translate into control | Closed-loop feedback, latency, and control errors alter behavior; actual closed-loop evaluation is required |

Currently, studies differ in their definitions of calibration time origin, task difficulty, user experience, and success conditions; a unified optimal calibration duration across methods cannot be computed directly from the above studies. The formulas listed here are standard forms of the corresponding models or explicitly labeled engineering expressions; the original algorithms and data were not independently reproduced. Some sources were available only as abstracts and indexed body snippets and await item-by-item manual full-text verification; `draft` is retained.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Vidaurre et al., 2011, Neural Comput | Vidaurre C, Sannelli C, Müller KR, Blankertz B. Machine-learning-based coadaptive calibration for brain-computer interfaces. | 23(3):791–816 | https://doi.org/10.1162/NECO\_a\_00089 | Original study | PubMed abstract: 11 people, adaptation procedure and timing; full-text hyperparameters not re-verified. |
| Jarosiewicz et al., 2013, J Neural Eng | Jarosiewicz B et al. Advantages of closed-loop calibration in intracortical brain-computer interfaces for people with tetraplegia. | 10(4):046012 | https://doi.org/10.1088/1741-2560/10/4/046012 | Original human study | Publisher and PubMed abstracts: open- versus closed-loop comparison. |
| Brandman et al., 2018, J Neural Eng | Brandman DM et al. Rapid calibration of an intracortical brain-computer interface for people with tetraplegia. | J Neural Eng, 2018 | https://doi.org/10.1088/1741-2552/aa9ee7 | Original human study | PubMed and institutional repository abstracts: 3 people, specific definitions of 3 min and 37 s. |
| Gilja et al., 2012, Nat Neurosci | Gilja V et al. A high-performance neural prosthesis enabled by control algorithm design. | 15:1752–1757 | https://doi.org/10.1038/nn.3265 | Original animal study | PubMed abstract: ReFIT-KF and control results; the full intention-relabeling implementation awaits verification. |
| Blankertz et al., 2011, NeuroImage | Blankertz B, Lemm S, Treder M, Haufe S, Müller KR. Single-trial analysis and classification of ERP components—a tutorial. | 56(2):814–825 | https://doi.org/10.1016/j.neuroimage.2010.06.048 | Method tutorial | Abstract: high-dimensional covariance and shrinkage LDA. |
| Vidaurre et al., 2011, IEEE Trans Biomed Eng | Vidaurre C, Kawanabe M, von Bünau P, Blankertz B, Müller KR. Toward unsupervised adaptation of LDA for brain-computer interfaces. | 58(3):587–597 | https://doi.org/10.1109/TBME.2010.2093133 | Original method | PubMed abstract: unsupervised adaptation of LDA; body text is general LDA derivation. |
| Krauledat et al., 2008, PLoS One | Krauledat M, Tangermann M, Blankertz B, Müller KR. Towards Zero Training for Brain-Computer Interfacing. | 3(8):e2967 | https://doi.org/10.1371/journal.pone.0002967 | Original method and online validation | Open abstract and Methods snippets: historical CSP prototypes, omitting same-day calibration. |
| Nakanishi et al., 2018, IEEE Trans Biomed Eng | Nakanishi M, Wang Y, Chen X, Wang YT, Gao X, Jung TP. Enhancing Detection of SSVEPs for a High-Speed Brain Speller Using Task-Related Component Analysis. | 65(1):104–112 | https://doi.org/10.1109/TBME.2017.2694818 | Original method | PubMed abstract: TRCA repeatability and SSVEP; formulas are simplified general expressions. |
| Jarosiewicz et al., 2015, Sci Transl Med | Jarosiewicz B et al. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface. | 7(313):313ra179 | https://doi.org/10.1126/scitranslmed.aac7328 | Original human study | PMC abstract: self-calibrating point-and-click over hours to days. |
| Fan et al., 2023, NeurIPS | Fan C et al. Plug-and-Play Stability for Intracortical Brain-Computer Interfaces: A One-Year Demonstration of Seamless Brain-to-Text Communication. | Adv Neural Inf Process Syst 36:42258–42270 | https://pubmed.ncbi.nlm.nih.gov/38738213/ | Original human study | Formal conference paper PubMed abstract: 403 days, 93.84%, single participant. |
| Jayaram & Barachant, 2018, J Neural Eng | Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs. | 15(6):066011 | https://doi.org/10.1088/1741-2552/aadea0 | Benchmark method | Abstract: consistent evaluation interface and reproducibility issues. |
| MOABB, 1.8.0, API/Release notes | MOABB contributors. API and Main Concepts; Version 1.8.0 release notes. | Official documentation; 2026-10-06 version notes; verified 2026-12-08 | https://moabb.neurotechx.com/docs/api.html ; https://moabb.neurotechx.com/docs/whats\_new.html | Technical documentation | Evaluation classes and default cross-session leave-one semantics; software not run. |
