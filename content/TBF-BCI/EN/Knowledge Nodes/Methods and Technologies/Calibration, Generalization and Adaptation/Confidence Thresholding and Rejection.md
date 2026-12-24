---
publish: true
aliases:
  - Confidence thresholding
  - Reject option
  - Selective classification
  - Abstention
  - BCI rejection
  - Confidence gating
title: Confidence Thresholding and Rejection
description: BCI decision confidence and probability calibration, selective classification, cost-sensitive rejection, no-control state detection, sequential evidence accumulation, dynamic stopping, and risk–coverage evaluation.
created: 2026-12-19T06:26:15.018Z
---

# Confidence Thresholding and Rejection

> **One-sentence introduction:** Confidence thresholding and rejection decide, based on the uncertainty of neural decoding results, the cost of task errors, and signal quality, whether to accept a command, wait for more evidence, or take no action, thereby making a verifiable tradeoff among effective control rate, error rate, and latency (Chow, 1970, IEEE Trans Inf Theory; Ganeshkumar et al., 2017, EMBC).

## Quick Understanding

Even when faced with low-quality brain signals or a user with no intention to control, a decoder may still return the highest-scoring one among known classes. If the system executes every prediction directly, it may produce wrong text or unintended device actions. Rejection allows the system to withhold execution when evidence is insufficient, or to collect more neural data before deciding.

Three types of problem should be distinguished: whether the prediction for a known class is sufficiently trustworthy; whether the user currently intends to control the device; and whether the input comes from a signal distribution the model can handle. The first is selective classification, the second involves no-control state detection, and the third involves signal quality and out-of-distribution detection. A large softmax score cannot guarantee all three at once. P300 dynamic stopping can reduce waiting time based on evidence accumulated at each stimulus, whereas voluntary MI-BCI is more concerned with preventing false triggers during long idle periods (Townsend et al., 2004, IEEE Trans Neural Syst Rehabil Eng; Throckmorton et al., 2013, IEEE Trans Neural Syst Rehabil Eng).

## Method Objectives and Applicability Conditions

### Objects, Inputs, and Outputs

- Objects: confidence gating for discrete-command BCIs, ERP/SSVEP/c-VEP spellers, self-paced EEG control, and continuous intracortical neural control. Direct research evidence comes mainly from EEG classification and evoked communication.
- Inputs: classifier scores, probabilities or uncertainty estimates, raw-signal QC, task state, timestamps, available classes and priors, validation labels, and control costs.
- Outputs: accepted class, wait, reject, cancel, or no-control state; with the corresponding probability, threshold version, rejection reason, time, and downstream control state.
- Objective: make output reliability meet specific application requirements while preserving adequate coverage, low latency, and operability.
- Boundary: probability calibration here means the agreement between estimated scores and actual correct frequency, and is not equivalent to individualized decoder training; thresholds for training pseudo-labels and for executing commands serve different goals; bad-channel and trial rejection belong to the signal-quality stage and must not be merged with model-decision rejection.

### Different Forms of Rejection

| Type | Trigger basis | System behavior | Main risk |
| --- | --- | --- | --- |
| Classification rejection | Class probability insufficient or competing classes close | Do not output that class | True intent rejected |
| No-control | User has no current intention to control | Maintain neutral state | False activation when idle or missed active control |
| Quality gating | Clipping, disconnection, artifact, or timestamp anomaly | Mark unusable, block output | Mistaking real brain activity as invalid |
| Out-of-distribution (OOD) rejection | Input does not fit the known training domain or class structure | Request calibration or fall back to safe mode | OOD can also be high-confidence |
| Dynamic stopping | Accumulated evidence has not met decision condition | Wait for more data | Latency, timeout, user fatigue |
| Continuous-control gating | Movement state uncertain or control unreliable | Neutral, slow down, pause, etc. | Keeping the old output may continue causing movement |

A "no-control state" may be a known classification class, or estimated by an independent detector; "rejection" is a decision action of the system and may target any class. The two are not equivalent: having genuine control intent but insufficient evidence is rejection; correctly identifying an idle state and staying neutral should not be counted as a misclassification rejection.

## Basic Principles

### 1. Selective Classification and Bayes Rejection

Let $X$ be the current neural features, $Y\in\{1,\ldots,K\}$ the true task label, and the classifier output $p_k(x)$. Let $\hat y=\arg\max_k p_k(x)$. If the probabilities truly equal the conditional posterior, the unit loss of a misclassification is 1 and of a correct classification is 0, and the fixed loss of rejection is $c_R\in[0,1]$, then the conditional risk of accepting class $a$ is

$$
R(a\mid x)=1-p_a(x),\qquad R(\bot\mid x)=c_R .
$$

The optimal decision is

$$
d(x)=
\begin{cases}
\hat y,&\max_k p_k(x)\ge1-c_R,\\
\bot,&\text{otherwise}.
\end{cases}
$$

This is the standard expression of the classical Chow rejection rule under symmetric errors and constant rejection cost; ties can be handled by a preset policy (Chow, 1970, IEEE Trans Inf Theory). The threshold is not an arbitrary empirical confidence level but corresponds to this simplified cost model. If the rejection cost is zero, there is no reason to accept except for fully certain predictions; if the rejection cost is too high, one may always accept. In a real BCI the rejection cost often varies with task progress, for example waiting one second, respelling, and blocking a robotic arm have different costs.

### 2. Asymmetric Cost-Sensitive Decision

Define the set of executable actions $\mathcal A$, containing all classes, rejection, and necessary no-control actions; let $C(a,k)$ be the loss of choosing action $a$ when the true class is $k$:

$$
R(a\mid x)=\sum_{k=1}^K C(a,k)p_k(x),\qquad
a^*=\arg\min_{a\in\mathcal A}R(a\mid x).
$$

Losses must share a common scale (for example normalized task cost); probabilities, milliseconds, and risk cannot be added directly. In general, different classes or task states may have different acceptance thresholds.

Example of binary active-control detection: $p=P(Y=1\mid x)$, with $Y=1$ a genuine control intention and $Y=0$ idle. Assume zero loss for a correct decision, false-trigger loss $c_{\rm FP}>0$, and missed detection $c_{\rm FN}>0$. The risk of executing control is $c_{\rm FP}(1-p)$ and of not executing is $c_{\rm FN}p$, so under this simplified condition the threshold for executing is

$$
p\ge\frac{c_{\rm FP}}{c_{\rm FP}+c_{\rm FN}}.
$$

The higher the false-trigger cost, the higher the theoretical threshold; but if probabilities are miscalibrated, priors change, or control-action risk varies with the environment, the actual risk is not directly guaranteed by this expression. This derivation illustrates the cost structure and is not a prescribed safety threshold for assistive devices. Ahmadi et al. incorporated different error costs into a Bayesian dynamic-stopping model for evoked-response BCIs (Ahmadi et al., 2024, Front Hum Neurosci).

### 3. Common Confidence Scores and Their Limitations

| Score | Definition or idea | Limitation |
| --- | --- | --- |
| Maximum posterior probability (MSP) | $s(x)=\max_k p_k(x)$ | Model may be overconfident or miscalibrated out of the training distribution |
| Class margin | Difference between the largest and second-largest class scores | Scales differ across models |
| Negative entropy | $-\left[-\sum_k p_k\log p_k\right]$ | Reflects concentration of the distribution, not equivalent to probability of being correct |
| Template correlation | Maximum correlation coefficient or correlation difference | Correlation coefficient is not a probability; affected by window length and noise |
| Discriminative distance | Distance to the SVM hyperplane, class prototype, or SPD mean | Must be calibrated in the training space and units |
| Ensemble disagreement | Multi-model prediction variance or class-vote disagreement | Models may share bias and be consistently wrong |
| Quality score | Signal validity, channel status | Not equivalent to classification trustworthiness of intent |

For softmax logits $\ell_k$, $p_k=\exp(\ell_k)/\sum_j\exp(\ell_j)$. The numeric value of a logit is not a probability comparable across models. Adding the same constant to all logits leaves the softmax unchanged; multiplying by different positive scales changes confidence without changing the top class. This shows that high confidence alone cannot prove greater accuracy. Guo et al. found confidence-calibration problems in modern neural networks on image/document classification and proposed temperature scaling as a simple post-processing method (Guo et al., 2017, ICML). This is general machine-learning evidence, not proof that BCI models are already calibrated.

### 4. Probability Calibration

For top-label confidence $c(X)=\max_k p_k(X)$, ideal population calibration is defined as

$$
P(Y=\hat Y\mid c(X)=q)=q
$$

(with the definition at continuous probabilities understood as a conditional expectation). For example, under trustworthy test conditions, a group of outputs with confidence near 0.8 should be about 80% correct; it does not mean each specific sample has a fixed probability that can be measured independently.

#### Temperature Scaling

Fit $T>0$ on an independent probability-calibration set:

$$
p_k^{(T)}(x)=\frac{\exp(\ell_k(x)/T)}{\sum_j\exp(\ell_j(x)/T)},
\qquad
T^*=\arg\min_{T>0}-\sum_{i}\log p_{y_i}^{(T)}(x_i).
$$

$T$ is dimensionless; $T>1$ makes the distribution flatter, $T<1$ more concentrated. Since $T>0$, the argmax of a given sample is unchanged (except ties), so classification accuracy does not automatically improve, but rejection decisions change. Temperature scaling cannot repair an incorrect class ranking, nor guarantee calibration is preserved after cross-session distribution shifts (Guo et al., 2017, ICML).

Binary scores can also use logistic/Platt calibration $p=1/(1+\exp[-(as+b)])$; monotone nonparametric calibration can estimate the relation between score and true frequency with a piecewise function. With small samples, complex calibration may overfit; sample sizes per class and per session and the model-selection method should be stated. Listed here are general post-processing types, not unverified BCI default configurations.

#### Prior Shift

If only the class prior changes between training and target, class-conditional distributions are identical, and the source posterior is reliable, then

$$
p_T(k\mid x)=\frac{p_S(k\mid x)\,\pi_T(k)/\pi_S(k)}
{\sum_j p_S(j\mid x)\,\pi_T(j)/\pi_S(j)}.
$$

This requires the source prior to be positive for all valid target classes. The true frequency of control intention in voluntary BCI may be far below the balanced prior in cued experiments, so trained probabilities cannot necessarily be applied directly to gating during idle periods. If the class-conditional distribution also changes, adjusting the prior alone is insufficient.

### 5. Multilevel Gating of Signal Quality, No-Control, and OOD

A general hierarchical rule:

$$
g(x)=g_{\rm QC}(x)\,g_{\rm domain}(x)\,g_{\rm intent}(x)\,g_{\rm conf}(x),
$$

where each $g$ is a Boolean gate indicating respectively valid signal, trustworthy in-domain input, presence of control intention, and decision confidence meeting requirements. Execution is allowed only when the product is 1; this is a logical combination and does not assume the gates' probabilities are independent. Multiple gates all produce rejection, so the specific reason and hierarchical coverage must be recorded.

In asynchronous BCI, a two-stage detection can be used: first distinguish control from no-control, then select a command within the control state. If a consistent conditional probability model has been established, one can write

$$
P(Y=k,\ I=1\mid x)=P(I=1\mid x)P(Y=k\mid I=1,x).
$$

$I=1$ denotes control intention. This decomposition does not require the two events to be independent, but the two probabilities must correspond to compatible conditional models. If the classification head is trained only on cued tasks, its output does not represent conditional confidence in the idle state.

OOD detection can use the distance of training features or reconstruction error. For example, under a Gaussian approximation:

$$
d_M^2(z)=(z-\mu)^\top\Sigma^{-1}(z-\mu).
$$

Feature dimensionality and covariance must be compatible, and $\Sigma$ positive definite or explicitly regularized. This distance is a general Mahalanobis diagnostic, not a distribution that arbitrary EEG features follow. Normal between-class differences can also produce large distances; being close to the mean does not prove the input belongs to the real task domain. Thresholds should be validated with independent known-domain, expected-anomaly, and failure records.

### 6. Dwell Time, Hysteresis, and Refractory Period

Self-paced tasks usually make continuous predictions with overlapping windows. If each window triggers independently, a brief anomaly can produce multiple repeated commands. One can introduce:

- Dwell time: a same valid candidate must satisfy the threshold continuously for a specified duration before execution.
- Hysteresis: a higher threshold $\tau_{\rm on}$ to enter the control state and a lower threshold $\tau_{\rm off}$ to exit, with $\tau_{\rm on}>\tau_{\rm off}$.
- Refractory period: after one event is executed, re-triggering is limited for a short time.

If the update interval is fixed at $\Delta t$ seconds and $m$ consecutive windows are required, the interval from the first to the $m$-th pass is $(m-1)\Delta t$, not the sum of the lengths of the $m$ overlapping windows. Actual end-to-end latency also includes the first feature window, filtering, computation, and device execution.

Townsend et al. introduced dwell time and a refractory period in asynchronous simulation of EEG motor imagery to trade off intention detection against idle false triggers (Townsend et al., 2004, IEEE Trans Neural Syst Rehabil Eng). Their study is a simulation, not evidence of long-term fully autonomous device deployment. Dwell-time rules cannot treat multiple highly correlated windows as independent evidence; a refractory period can also mask a genuine command immediately following. An emergency-stop channel should not be unconditionally blocked by the ordinary repeated-command refractory period.

### 7. Sequential Evidence Accumulation and Dynamic Stopping

Dynamic stopping (DS) is not merely rejection; after each new observation it decides whether to continue sampling. Taking P300 character selection as an example, let the prior of candidate character $c$ be $\pi_0(c)$, and the score at the $j$-th flash be $s_j$. Let $y_j(c)=1$ if character $c$ belongs to that flash group, otherwise 0. Given the character and appropriate independence assumptions:

$$
\pi_j(c)=
\frac{p(s_j\mid y_j(c))\pi_{j-1}(c)}
{\sum_{c'}p(s_j\mid y_j(c'))\pi_{j-1}(c')}.
$$

Here $p(s\mid y)$ is the class-conditional probability density or mass of the score; a class posterior that already contains the prior must not be used directly as a likelihood. Define the stopping time:

$$
\tau=\inf\{j:\max_c\pi_j(c)\ge\gamma\},
$$

with a minimum acquisition $j_{\min}$ and maximum acquisition $j_{\max}$; after the maximum time limit, perform a predefined rejection, retry, or top-class output. If a forced output occurs at timeout, the error rate of the final output does not necessarily satisfy the risk corresponding to the acceptance threshold.

Throckmorton et al. updated character probabilities by Bayesian inference and used a probability threshold to decide when to stop, comparing dynamic and static acquisition online (Throckmorton et al., 2013, IEEE Trans Neural Syst Rehabil Eng); Mainsah et al. further validated dynamic stopping with and without a language model in ALS users (Mainsah et al., 2015, J Neural Eng).

The independence assumption deserves particular attention: consecutive EEG windows may overlap, ERPs are temporally correlated, and repeated flash responses may vary with attention and fatigue. Repeatedly weighting the likelihood concentrates the posterior too quickly. The final error rate of the sequential process should be tested in the real time stream, not only by calibrating single-window scores.

### 8. Sequential Probability Ratio Test and Waiting Cost

For binary hypotheses $H_1,H_0$, with known conditional likelihoods, the log-likelihood ratio can be accumulated over data $s_j$ arriving step by step:

$$
L_t=\sum_{j=1}^t\log\frac{p(s_j\mid H_1)}{p(s_j\mid H_0)}.
$$

The classical sequential probability ratio test (SPRT), under standard assumptions such as independent and identically distributed data, accepts $H_1$ or $H_0$ at approximate boundaries $\log[(1-\beta)/\alpha]$ and $\log[\beta/(1-\alpha)]$ respectively, continuing acquisition in between; $\alpha$ is the type-I error target and $\beta$ the type-II error target, and the exact actual error rates of the boundaries are also affected by discrete overshoot. This expression is a general sequential-detection principle; error bounds under independence cannot be applied directly to correlated EEG windows or multiclass dynamic spelling.

A more general finite-horizon decision can be described in Bellman form:

$$
V_t(b)=\min\left\{
R_{\rm accept}(b),R_{\rm reject}(b),
c_{\rm wait}+\mathbb E[V_{t+1}(b')\mid b]
\right\}.
$$

$b$ is the current task belief (posterior distribution), $b'$ the belief after the next observation update, and $c_{\rm wait}$ the cost of acquisition delay; the maximum time limit allows only terminal actions. This is a general sequential-decision model, not the complete algorithm of Ahmadi et al.'s BDS. Continuing acquisition has potential information gain, but may not be worth waiting when the user is fatigued, the signal fails, or class ambiguity cannot be resolved.

### 9. Risk-Sensitive Dynamic Stopping for c-VEP

Ahmadi et al. proposed Bayesian dynamic stopping (BDS), deriving decision boundaries that vary with stimulus duration from an observation model of target template and noise. Its basic assumption can be written as

$$
x=\alpha t_y+\epsilon,\qquad
\epsilon\sim\mathcal N(0,\sigma^2 I).
$$

$x,t_y\in\mathbb R^T$ are equal-length measurement and template, $\alpha$ the amplitude scale, and $\sigma$ the noise standard deviation in signal units. For a candidate similarity score $f_i=x^\top t_i$, under the model its conditional mean and variance are

$$
\mathbb E[f_i\mid y]=\alpha t_y^\top t_i,\quad
\operatorname{Var}(f_i\mid y)=\sigma^2\|t_i\|_2^2.
$$

Different candidate scores also share the same observation noise, with covariance $\sigma^2t_i^\top t_j$; they must not be assumed fully independent. Correlation and template energy determine the evidence distribution. BDS original paper §2.2 considers decision conditions with different error costs on the basis of such signal models; scores are checked against the boundary at each time step, and output or retry occurs when the time limit is reached. The paper reports a controllable accuracy–speed tradeoff in reanalysis of public c-VEP data; although the model can account for unequal priors, its study comparison mainly used an equal-prior setting (Ahmadi et al., 2024, Front Hum Neurosci). The equations above are the observation model and direct algebra, not the complete original algorithm's threshold formula.

### 10. Uncertainty Gating in Continuous Decoding

For continuous position, velocity, or force decoding, class MSP should not be used directly as control confidence. If the model outputs a predicted mean $\hat y$ and covariance $P$, one can use $\operatorname{tr}(P)$, the largest eigenvalue, or task-direction variance $u^\top Pu$ as a model-uncertainty indicator, provided $P$ corresponds to a trustworthy error model of the predicted quantity.

For example, the internal state covariance of a linear-Gaussian Kalman filter has its error interpretation only under correct observation and dynamic-model assumptions. If electrodes suddenly fail, the process model is mismatched, or systematic error is unmodeled, the internal $P$ may still be small. Innovation residuals, signal state, and true behavioral error should be checked at the same time. If dimensions have different units (position and velocity), taking the trace directly mixes units; standardize first or use a task-weighted risk.

Actions after rejection must be defined according to the physical characteristics of the external device: zeroing velocity, holding position, slowing down, stopping execution, and requiring manual confirmation are not equivalent actions. Keeping the last velocity command may let motion continue; zeroing the control variable does not necessarily stop the device immediately. This node discusses only decoding gating and provides no safety certification or general mechanical control strategy.

### 11. Conformal Prediction and Set-Valued Outputs

Conformal prediction produces prediction sets for a model, offering finite-sample marginal coverage guarantees under conditions such as exchangeability (Angelopoulos & Bates, 2023, Found Trends Mach Learn).

Taking split conformal classification as an example, on a fixed trained classifier and an independent calibration set compute the nonconformity score

$$
s_i=1-p_{y_i}(x_i),\qquad i=1,\ldots,n.
$$

Given a target miscoverage $\alpha\in(0,1)$, let $k=\lceil(n+1)(1-\alpha)\rceil$ and take the $k$-th smallest calibration score $q$; if $k>n$ use the conservative convention $+\infty$. The prediction set is

$$
\Gamma(x)=\{j:1-p_j(x)\le q\}.
$$

Under the corresponding conditions that calibration and new samples are exchangeable and the model was not trained on calibration labels, $P(Y\in\Gamma(X))\ge1-\alpha$. One may accept only when the set contains exactly one class, and otherwise wait or reject. But marginal set coverage is not a guarantee that "all accepted single-label predictions have error rate below $\alpha$"; the latter requires separate selective risk control. Cross-session EEG drift, temporal dependence, and online model updating can break exchangeability; coverage cannot be promised unconditionally. This node cites a general statistical method and does not claim verified clinical efficacy of a specific BCI conformal algorithm.

## Implementation Workflow and Key Parameters

### 1. Define the Decision First, Not Just the Threshold

1. Determine the action set of the real task, including idle, cancel, wait, reject, and timeout handling.
2. Specify the distinct semantics of signal-quality failure and no-control state; clarify the actual device action after rejection.
3. Establish independent datasets for training, probability calibration, threshold selection, and final testing; with insufficient data, use nested splits or strict within-fold calibration.
4. Collect real idle, active-control, attention-change, task-switch, and signal-failure data consistent with deployment; do not use only cued balanced trials.
5. Select thresholds on a validation set according to concrete error costs, acceptable coverage, and latency; save limits for each class and each state.
6. After freezing the configuration, perform independent prospective validation; when updating the model online, recheck probability and threshold suitability.

### 2. Hierarchical Gating Pseudocode

```python
for window in stream:
    qc = check_signal(window)
    if not qc.valid:
        apply_defined_safe_state(reason="signal")
        reset_pending_evidence()
        continue
    z = causal_features(window)
    if outside_valid_domain(z):
        abstain(reason="domain")
        continue
    if not intention_detected(z):
        neutral(reason="no_control")
        reset_pending_evidence()
        continue
    p = calibrated_model.predict_proba(z)
    update_evidence(p)  # appropriate temporal model, not naive multiplication
    if ready_to_accept() and dwell_met():
        execute_with_independent_constraints(best_action())
    elif deadline_reached():
        abstain_or_retry()
    else:
        wait_for_more_data()
```

This is a general decision-logic example, not a certified device program. Each function must be designed for the application and independently validated; synchronous tasks can omit intention detection. `apply_defined_safe_state` must comply with device physical constraints; do not assume all systems achieve safety by holding the previous action. Dynamic stopping, idle control, emergency stop, and training gating should keep mutually independent event logs.

### 3. Key Parameter Table

| Parameter | Unit/type | Basis and validation |
| --- | --- | --- |
| Confidence score definition | Probability, distance, or model raw scale | Clarify relation to true correct frequency |
| Probability-calibration model | Temperature, logistic parameters, etc. | Independent calibration and cross-day retesting |
| Acceptance/rejection threshold | 0–1 or score scale | Risk–coverage curve, error cost |
| No-control threshold | Probability or score | Real idle exposure time and false triggers |
| OOD/QC threshold | Feature distance, signal units | Validation with known domain and anomaly records |
| Class and state costs | Normalized loss or consistent units | Task error severity and retry cost |
| Dwell/refractory period | ms/s | Latency vs repeated false-trigger tradeoff |
| Hysteresis thresholds | Two score values | Control-state chatter and exit reliability |
| Dynamic acquisition bounds | Number of flashes, samples, seconds | Balance minimum evidence and maximum waiting |
| Timeout action | Reject, retry, output | Must be included in final risk and throughput |
| Model/threshold version | Hash, timestamp | Record whether suitability holds after update |

## Performance Evaluation and Quality Control

### 1. Risk–Coverage

Let the test set have $N$ legitimate evaluation units, $g_i\in\{0,1\}$ indicate acceptance, and $e_i=\mathbf1(\hat y_i\ne y_i)$. Define

$$
C=\frac1N\sum_i g_i,\quad
R_{\rm sel}=\frac{\sum_i g_i e_i}{\sum_i g_i},\quad
R_{\rm all}=\frac1N\sum_i g_i e_i .
$$

$C$ is coverage, $1-C$ the rejection rate; $R_{\rm sel}$ the conditional error rate of accepted samples (requires at least one acceptance); $R_{\rm all}$ the erroneous-acceptance rate over all evaluation units. They satisfy $R_{\rm all}=C R_{\rm sel}$ (with nonzero denominator). The accepted-correct rate is $1-R_{\rm sel}$. Under full rejection $R_{\rm sel}$ is undefined and cannot be recorded as 0% risk or 100% accuracy.

For example, of 100 true-intent trials, 60 are accepted, of which 6 are wrong and 54 correct: coverage 60%, conditional error rate 10%, erroneous-acceptance rate over all trials 6%, and correct-execution rate 54%. This is a constructed example to illustrate denominators, not experimental data. When reporting, state which denominator "error rate" uses. Geifman and El-Yaniv discuss selective risk control in general deep classification (Geifman & El-Yaniv, 2017, NeurIPS); their image results cannot be extrapolated into a BCI risk guarantee.

Plot risk–coverage curves for different thresholds and optionally compute the area AURC (discrete computation and interpolation convention must be stated). Lower coverage usually reduces executable commands, but whether conditional risk decreases monotonically depends on score-ranking quality and cannot be assumed from the threshold direction alone.

### 2. Probability-Calibration Evaluation

Use independent data to compute multiclass Brier score, negative log-likelihood, and reliability diagram:

$$
BS=\frac1N\sum_{i=1}^N\sum_{k=1}^K(p_{ik}-\mathbf1(y_i=k))^2,
\quad
NLL=-\frac1N\sum_i\log p_{iy_i}.
$$

Here Brier is the multiclass version without dividing by the number of classes; NLL tends to infinity as the true-class probability approaches zero, and numerical clipping must be recorded. The reliability diagram bins by confidence $B_m$, defining

$$
ECE=\sum_{m=1}^M\frac{|B_m|}{N}
\left|\operatorname{acc}(B_m)-\operatorname{conf}(B_m)\right|.
$$

Empty bins have zero weight. ECE depends on the number of bins, sample size, and binning method; low ECE does not guarantee good calibration for every class, user, or confidence interval. Report also actual errors in the high-confidence acceptance region and in the idle state. Guo et al.'s calibration study provides general temperature scaling and calibration-evaluation grounds (Guo et al., 2017, ICML).

### 3. Asynchronous BCI: False Triggers and Exposure Time

For idle time windows one can compute $FPR=FP/(FP+TN)$, and detection and miss rates for true-intent events; but window-level FPR is not the number of unintended actions per hour. Use explicit event merging, refractory periods, and output logs, and report:

$$
FAR_{\rm event}=\frac{N_{\rm false\ activation}}{T_{\rm idle}},
$$

if $T_{\rm idle}$ is in hours, the unit is activations/hour. True control-event matching must specify the allowed time error, how one command matched to multiple outputs is handled, and how repeated actions are counted. Evaluation should include total idle duration, number of intention events, false triggers, missed detections, correct commands, wrong classes, rejections, and latency distribution.

If no false trigger occurs during idle exposure, this cannot be used to claim the true risk is zero. For example, under an independent homogeneous Poisson event model, with zero events the one-sided 95% upper bound is approximately $-\log(0.05)/T_{\rm idle}$, i.e. about $3/T_{\rm idle}$; when events cluster, differ across individuals, or are nonstationary, an appropriate model is required. This is a general statistical note, not a guarantee of device safety.

### 4. Dynamic Stopping and Actual Communication Rate

Report selection accuracy, acquisition amount per selection, end-to-end selection time, timeout rate, rejections, reselections, and correction time. A common theoretical ITR is

$$
B=\log_2K+p\log_2p+(1-p)\log_2\frac{1-p}{K-1},
\qquad ITR=60B/T_{\rm sel}.
$$

$K>1$, $p$ is selection accuracy, $T_{\rm sel}$ is in seconds, and $0\log0=0$ by limit convention. This formula assumes equal class probabilities, uniformly distributed errors, and similar conditions. Computing ITR only from accepted-sample accuracy while excluding rejection and waiting time overestimates actual throughput. For free spelling, report correct characters or valid text per unit real time, correction cost, and user choice. Lotte et al. emphasize that classifier performance cannot replace overall closed-loop BCI evaluation (Lotte et al., 2018, J Neural Eng).

### 5. Validation and Negative Controls

- Compare a no-rejection fixed model, threshold rejection, explicit no-control detection, multilevel gating, and dynamic stopping; evaluate under the same data budget and task conditions.
- Select thresholds, temperature, and timing parameters only on training/validation data; the final test set must not be re-searched for the best point. Report the selection rule and the statistical bias caused by multi-threshold exploration.
- Check risk, coverage, and error causes separately across sessions, individuals, and continuous use; high average coverage may hide some users being persistently unable to output.
- Perform tests of signal anomaly, idle, active cancel, OOD, sudden drift, and delay; keep offline simulation and actual closed-loop results separate.
- Record physical state before and after rejection and shutdown outcomes for continuous devices. Safety constraints should be independent of the decoder being learned.
- For high-risk low-error tasks, require sufficient independent events and exposure time, and give uncertainty; do not treat all overlapping EEG windows as independent samples.

## Relationship to Brain–Computer Interfaces

Rejection links decoding algorithms to practical control strategies. P300/SSVEP/c-VEP communication can improve speed and reliability by waiting for more observations; voluntary MI-BCI needs to distinguish active intention from no-control states; continuous movement decoding must consider output uncertainty and physical device state.

Confidence gating is also commonly used for semi-supervised pseudo-label selection, but the cost of training gating is erroneous learning and sample loss, whereas the cost of execution gating is user misoperation and delay. The same threshold should therefore not be shared unconditionally. After online updating or cross-session alignment, the confidence distribution may change and the original threshold must be revalidated. A rejection system may improve the accuracy of accepted outputs while reducing operability; the ultimate goal should be the user's real control ability and risk.

## Representative Studies and Reproduction Information

### Chow: Error–Rejection Theory (Chow, 1970, IEEE Trans Inf Theory)

The foundational statistical recognition study proposed an optimal rejection rule and discussed the tradeoff between error and rejection probabilities. The Bayes cost formula in this node is the standard mathematical expression under the corresponding symmetric conditions. The original study is not a BCI and cannot directly determine the cost or threshold of a real neural device.

### Townsend et al.: Asynchronous MI-BCI Simulation (Townsend et al., 2004, IEEE Trans Neural Syst Rehabil Eng)

Using continuous classification of left/right motor-imagery EEG to simulate asynchronous BCI, they introduced dwell time and a refractory period to optimize active-intention detection versus idle false classification. Verification is currently limited to the abstract; sample size, all thresholds, and false-trigger values in the original were not rechecked. Conclusions are limited to the corresponding simulation protocol.

### Ganeshkumar et al.: Quantitative Rejection Tradeoff for MI (Ganeshkumar et al., 2017, EMBC)

- Data: BCI Competition IV Dataset IIa.
- Method: FBCSP, one-versus-rest classification, rejection threshold based on Naïve Bayesian posterior-probability difference.
- Results: as the threshold varied from 0.1 to 0.9, the abstract reports false detection rates falling from 34.6% to 6.9% and mean decoded trials from 93.2% to 34.2%. With the threshold selected by maximum F0.5, mean false detection rate was 19.1% and mean 67.5% of trials were decoded.
- Limitations: original metric names from the paper's abstract are retained; this round did not verify the exact denominator of false detection rate and does not recompute the above values as conditional risk or false triggers per hour. This is an offline study on public data and cannot directly claim improved real-device safety.

### Throckmorton et al.: Bayesian P300 Dynamic Stopping (Throckmorton et al., 2013, IEEE Trans Neural Syst Rehabil Eng)

Twenty-six users took part in a comparison of dynamic and fixed acquisition. Character probabilities were updated after each measurement and acquisition ended at a probability threshold; the abstract reports significant improvements in accuracy and communication rate. The open paper entry provides the method; this round did not recompute the threshold or the specific effect size for each participant.

### Mainsah et al.: Online Dynamic Stopping in ALS Users (Mainsah et al., 2015, J Neural Eng)

Fixed acquisition and dynamic stopping were compared online in an ALS target population, and the addition of language priors was studied. The abstract reports that communication rate (bits/min) increased 100–300% and theoretical bit rate 100–550% while maintaining selection accuracy. These two metrics must retain their respective original definitions; not all users or all tasks obtain the same improvement. The study also reports participants' preference for dynamic stopping; this round did not verify per-person data or all duration definitions.

### Ahmadi et al.: Risk-Based c-VEP BDS (Ahmadi et al., 2024, Front Hum Neurosci)

On existing public c-VEP data, Bayesian dynamic stopping derived from signal and noise models was compared with other dynamic methods and fixed acquisition. Accuracy–speed tradeoff was controlled by error cost, and the abstract reports higher precision than selected baselines. Open full text §2.2, Algorithm 1, Discussion, and Data availability provide reproduction entry points; code is in the authors' declared PyntBCI: https://github.com/thijor/pyntbci . This study is reanalysis of existing data, not a new human online trial; this round did not run the code or recompute per-dataset effects.

### Guo, Geifman, and Conformal Prediction: General Theoretical Grounds (Guo et al., 2017, ICML; Geifman & El-Yaniv, 2017, NeurIPS; Angelopoulos & Bates, 2023, Found Trends Mach Learn)

The three sources support respectively probability calibration, selective risk–coverage, and prediction sets with conditional guarantees. Their original experiments or tutorials are not clinical validation for specific BCIs; before use they must be independently validated under neural-signal nonstationarity, target-domain change, and temporal dependence.

## Applicability Limits and Failure Conditions

| Situation | Mechanism and response |
| --- | --- |
| Miscalibrated probability or high-confidence OOD | Threshold may accept errors; independent calibration, domain monitoring, and failure verification |
| Reporting only accepted accuracy | High rejection hides low usability; report coverage and overall correct-execution rate as well |
| Cued prior inconsistent with voluntary idle | False-trigger rate rises; evaluate under real idle exposure |
| Repeated accumulation over overlapping windows | Spurious high confidence; account for temporal dependence, validate sequential error rate |
| Dwell or waiting too long | Missed detections, latency, fatigue; record retries and effective throughput |
| Confusion of no-control and rejection | Cannot explain source of failures; log states and rejection reasons hierarchically |
| Repeated threshold optimization on test set | Optimistic bias; independent probability calibration, threshold validation, and final test |
| Threshold not updated after online model update | Confidence-distribution mismatch; revalidate or freeze output |
| Continuing old action after rejection | Risk of unintended control; independently define device safe state |
| Statistical-guarantee conditions fail | Insufficient exchangeability/stationarity; do not treat general theoretical guarantees as real BCI safety evidence |

This node has verified public abstracts of the original papers, formal publication information, and part of open method full texts. Where original metric denominators or complete experimental details were not obtained, the text retains the original definitions and states the limitations. General statistical formulas are separated from BCI empirical studies; the original algorithms have not been run, data recomputed, or real-device control safety verified, so `draft` is retained.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Chow, 1970, IEEE Trans Inf Theory | Chow CK. On optimum recognition error and reject tradeoff. | 16(1):41–46 | https://doi.org/10.1109/TIT.1970.1054406 | Theory | Publisher abstract: error–rejection tradeoff and optimal rule; standard Bayes form is a mathematical interpretation. |
| Ganeshkumar et al., 2017, EMBC | Ganeshkumar M, Ang KK, So RQ. Reject option to reduce false prediction rates for EEG-motor imagery based BCI. | 2017:2964–2967 | https://doi.org/10.1109/EMBC.2017.8037479 | Original method | PubMed abstract: FBCSP, rejection and trial-coverage numbers, false-detection denominator pending verification. |
| Townsend et al., 2004, IEEE Trans Neural Syst Rehabil Eng | Townsend G, Graimann B, Pfurtscheller G. Continuous EEG classification during motor imagery—simulation of an asynchronous BCI. | 12(2):258–265 | https://doi.org/10.1109/TNSRE.2004.827220 | Simulation study | Abstract: dwell time, refractory period, and idle false-trigger issues. |
| Throckmorton et al., 2013, IEEE Trans Neural Syst Rehabil Eng | Throckmorton CS, Colwell KA, Ryan DB, Sellers EW, Collins LM. Bayesian approach to dynamically controlling data collection in P300 spellers. | 21(3):508–517 | https://doi.org/10.1109/TNSRE.2013.2253125 | Original research | Open abstract: probability threshold, 26-person comparison. |
| Ahmadi et al., 2024, Front Hum Neurosci | Ahmadi S, Desain P, Thielen J. A Bayesian dynamic stopping method for evoked response brain-computer interfacing. | 18:1437965 | https://doi.org/10.3389/fnhum.2024.1437965 | Original method | Open §2.2, Algorithm 1, Discussion, Data availability: cost, model, and public-data reanalysis. |
| Guo et al., 2017, ICML | Guo C, Pleiss G, Sun Y, Weinberger KQ. On Calibration of Modern Neural Networks. | PMLR 70:1321–1330 | https://proceedings.mlr.press/v70/guo17a.html | General method | Conference abstract: probability calibration and temperature scaling; not BCI original experiments. |
| Mainsah et al., 2015, J Neural Eng | Mainsah BO et al. Increasing BCI communication rates with dynamic stopping towards more practical use: an ALS study. | 12(1):016013 | https://doi.org/10.1088/1741-2560/12/1/016013 | Human online study | Journal abstract and open full-text excerpt: ALS dynamic stopping and communication rate; metrics not recomputed. |
| Angelopoulos & Bates, 2023, Found Trends Mach Learn | Angelopoulos AN, Bates S. Conformal Prediction: A Gentle Introduction. | 16(4):494–591 | https://doi.org/10.1561/2200000101 | Statistics tutorial | Publication bibliography and abstract: finite-sample prediction sets; standard split-conformal formula and conditions, not BCI clinical evidence. |
| Geifman & El-Yaniv, 2017, NeurIPS | Geifman Y, El-Yaniv R. Selective Classification for Deep Neural Networks. | Adv Neural Inf Process Syst 30 | https://papers.neurips.cc/paper/2017/hash/4a8423d5e91fda00bb7e46540e2b0cf1-Abstract.html | General original method | Conference abstract: selective risk and coverage tradeoff, original experiments on images. |
| Lotte et al., 2018, J Neural Eng | Lotte F et al. A review of classification algorithms for EEG-based brain–computer interfaces: a 10 year update. | 15(3):031005 | https://doi.org/10.1088/1741-2552/aab2f2 | Review | Full text §2.3: distinction between classifier evaluation and overall BCI performance. |
