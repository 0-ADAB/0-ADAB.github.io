---
publish: true
type: method
title: "Hidden Markov Model (HMM)"
description: "A method that describes neural time series through Markov transitions among discrete hidden states and state-conditional observation distributions, enabling state-probability estimation, sequence decoding, and discrete control in brain–computer interfaces."
aliases:
  - Hidden Markov model
  - HMM
review_status: needs_review
agent: GPT-6.2
---

# Hidden Markov Model (HMM)

> **One-sentence introduction:** A hidden Markov model (HMM) describes an observation sequence through discrete states that cannot be observed directly and their stochastic transition rules; it can be used to infer motor preparation, discrete control intentions, or other latent states that vary over time from neural activity. (Paninski, 2007, Columbia HMM Notes, §1; Kemere et al., 2008, J Neurophysiol)

## Quick understanding

In a motor brain–computer interface (BCI), the spiking activity in a single time window may be insufficient to distinguish whether the user is waiting, preparing to move, or executing a movement. An HMM considers not only the likelihood that each state produces the current neural activity but also the transition probabilities between previous and current states. In this way, the decoder can exploit the continuous observations and the temporal structure of the task without treating each time window as an unrelated classification problem.

For example, waiting and selection can be defined as two candidate hidden states, whose neural observation distributions and transition probabilities are obtained through calibration. When new neural data arrive, the current state is first predicted from the state probabilities at the previous instant, and the prediction is then corrected using the new observation. The system can thereby generate discrete selection commands while another continuous decoder estimates cursor velocity. (Kao et al., 2017, IEEE TBME, abstract)

Hidden states can also be the target characters in a spelling task, or neural activity patterns discovered by unsupervised learning. The semantics of states differ across applications; statistical states discovered by a model cannot be interpreted as genuine cognitive states without independent validation.

## Method objective and applicable conditions

This node mainly discusses discrete-time, finite-state, time-homogeneous first-order HMMs, together with the discrete, Gaussian, and Poisson observation models commonly used in neural decoding. It does not elaborate the complete inference algorithms for continuous-time HMMs, hidden semi-Markov models, or switching linear dynamical systems.

| Item | Content |
| --- | --- |
| Objective | Estimate hidden-state probabilities, recover state paths, identify the class of an entire observation segment, or detect state transitions |
| Raw input | EEG, cortical spike recordings, or other neural time series; some tasks may also incorporate priors such as language |
| Model input | Observation vectors or discrete symbol sequences organized on a uniform time step |
| Hidden states | A finite number of candidate states; these may have predefined task semantics or be statistical latent states |
| Parameters | Initial state distribution, state transition matrix, and observation-distribution parameters for each state |
| Training conditions | Calibration data with state labels, partially labeled data, or observation-only sequences, depending on the training approach |
| Output | Filtering probabilities, smoothing probabilities, the most probable state path, sequence likelihood, or control commands derived from these |
| Applicable conditions | The state representation, time scale, and conditional observation model can approximate the statistical structure of the task |

Sources: Paninski (2007, Columbia HMM Notes, §§1–1.5); Fraser (2008, SIAM, ch. 2); Kemere et al. (2008, J Neurophysiol).

An HMM does not require the observations themselves to be discrete, nor does it require all states to have Gaussian observation distributions. The Markov property of the standard model is a conditional-independence assumption about the hidden states, not an assumption that all neural observations are independent and identically distributed. Fixed state transition probabilities also do not imply that the marginal distribution of the sequence is stationary from the initial instant onward.

## Basic principles

### Probabilistic structure of hidden states and observations

Let $s_t\in\{1,\ldots,K\}$ be the hidden state at the $t$-th time step, $y_t$ the corresponding observation, and $T$ the sequence length. The following model parameters are used:

$$
\theta=(\pi,A,\{\eta_j\}_{j=1}^K),
$$

$$
\pi_i=P(s_1=i),\qquad
A_{ij}=P(s_{t+1}=j\mid s_t=i).
$$

Here $K$ is the number of states, $\pi$ is the initial probability vector, $A$ is a $K\times K$ row-stochastic matrix, and $\eta_j$ is the observation-distribution parameter of the $j$-th state. Define the observation likelihood $b_j(y)=p(y\mid s_t=j;\eta_j)$.

$$
\pi_i\ge0,\quad \sum_i\pi_i=1,\qquad
A_{ij}\ge0,\quad\sum_j A_{ij}=1.
$$

The first-order Markov and conditional observation assumptions of a standard HMM are:

$$
P(s_t\mid s_{1:t-1},y_{1:t-1})
=P(s_t\mid s_{t-1}),
$$

$$
p(y_{1:T}\mid s_{1:T})=\prod_{t=1}^T b_{s_t}(y_t).
$$

Therefore, the joint distribution factorizes as

$$
p(s_{1:T},y_{1:T}\mid\theta)
=\pi_{s_1}b_{s_1}(y_1)
\prod_{t=2}^T A_{s_{t-1}s_t}b_{s_t}(y_t).
$$

Sources for the formulas: Paninski (2007, Columbia HMM Notes, §1, Eqs. 1–10), reorganized with a uniform indexing that starts at $t=1$.

The probabilistic graphical structure is as follows (redrawn in text from Fig. 1a of the lecture notes):

```text
s1  --->  s2  --->  s3  ---> ... ---> sT
|         |         |                 |
v         v         v                 v
y1        y2        y3                yT
```

The arrows between states represent conditional dependencies stipulated by the model, not proven neurophysiological causal connections. Observations can be marginally correlated because they share hidden states.

### Common observation models

#### Discrete observations

If $y_t\in\{1,\ldots,M\}$ is a discrete symbol, then

$$
b_j(y_t=m)=E_{jm},\qquad
E_{jm}\ge0,\quad\sum_{m=1}^M E_{jm}=1.
$$

$E$ is a $K\times M$ observation probability matrix. If continuous neural features are quantized into symbols, the quantization rule must be consistent between training and deployment; quantization may lose information.

#### Multivariate Gaussian observations

If $y_t\in\mathbb R^d$ is a continuous feature, a state-conditional Gaussian model can be used:

$$
b_j(y)=\mathcal N(y;\mu_j,\Sigma_j)
=\frac{\exp[-\frac12(y-\mu_j)^\top
\Sigma_j^{-1}(y-\mu_j)]}
{(2\pi)^{d/2}|\Sigma_j|^{1/2}}.
$$

$\mu_j$ is the $d$-dimensional mean, and $\Sigma_j$ is a $d\times d$ positive-definite covariance. The units of the covariance elements are the product of the units of the corresponding features. $b_j$ is a probability density, not the probability of a particular continuous feature value; a density value can exceed 1.

This form is obtained by substituting the multivariate Gaussian density into the general HMM observation model. It can be used for numerical representations such as continuous frequency-band features, but real EEG features do not necessarily follow a Gaussian distribution. With high dimensionality and small samples, the covariance rank must be checked, and diagonal covariance, shared covariance, or regularization should be considered.

#### Conditionally independent Poisson observations

For $N$ neural units, let $y_{tn}$ be the spike count of the $n$-th unit in a time window of length $\Delta$ seconds, and $\lambda_{jn}$ the firing rate (spikes/s) of that unit in state $j$. If the state is assumed fixed within the window, the rate constant, and the unit counts independent given the state, then

$$
b_j(y_t)=\prod_{n=1}^N
\frac{(\Delta\lambda_{jn})^{y_{tn}}}
{y_{tn}!}\exp(-\Delta\lambda_{jn}).
$$

$\Delta\lambda_{jn}$ is the dimensionless expected spike count, and $y_{tn}$ is a nonnegative integer. If the rate is zero, the probability of a zero count is 1 and that of a positive count is 0, which must be handled correctly in the implementation.

The log-likelihood can be written as

$$
\log b_j(y_t)=\sum_n
[y_{tn}\log(\Delta\lambda_{jn})
-\Delta\lambda_{jn}-\log(y_{tn}!)].
$$

When only different candidate states are compared for the same observation, the factorial terms cancel; when reporting the full data likelihood, the corresponding normalization terms should be retained.

Sources: Paninski (2007, Columbia HMM Notes, §1.1); Kemere et al. (2008, J Neurophysiol). The conditionally independent Poisson model cannot directly capture additional spike-correlation structure given the state; Katahira et al. (2010, Neural Comput, abstract) studied a multivariate Poisson observation model with correlation terms as an extension. The use of Poisson counts alone does not justify asserting that the model exactly describes spike-history dependence.

### State duration and transition structure

For a standard time-homogeneous HMM, if, after entering state $i$, the process stays in that state at each step with probability $A_{ii}$ and $A_{ii}<1$, then the distribution of the number of consecutive steps $D_i$ is

$$
P(D_i=d)=A_{ii}^{d-1}(1-A_{ii}),\quad d=1,2,\ldots,
$$

$$
\mathbb E[D_i]=\frac{1}{1-A_{ii}}.
$$

If the time step is $\Delta$ seconds, the expected dwell time is $\Delta/(1-A_{ii})$ seconds. This expression follows directly from the Markov transition assumption; if $A_{ii}=1$, the state is an absorbing state and its dwell time is not computed by the finite-mean formula above.

For example, with a 20 ms time step, $A_{ii}=0.98$ corresponds to an average dwell of 50 steps, that is, 1 s. This is only a mathematical illustration, not a recommended BCI transition parameter.

Allowed transitions can be set according to the task, for example an ergodic structure or a left-to-right structure from preparation to execution. A zero transition means that the path is impossible within the model. An overly strong topological constraint may prevent real but infrequent state changes. Kemere et al. (2008, J Neurophysiol, Fig. 2) compared different state topologies and representations of movement phases.

If the actual states have clearly non-geometric dwell times, a hidden semi-Markov model (HSMM) can be used to model durations explicitly, or multiple sub-states can approximate the phase structure. Both approaches change the model parameters and the inference method, and neither should be regarded as an unconditionally equivalent implementation of the basic HMM.

### Forward algorithm and online filtering

The three classic computational tasks of an HMM are: computing the likelihood of an observation sequence, estimating the state sequence, and learning the model parameters. (Fraser, 2008, SIAM, ch. 2)

Define the forward vector:

$$
\alpha_t(j)=p(y_{1:t},s_t=j\mid\theta).
$$

The initialization, recursion, and termination are, respectively,

$$
\alpha_1(j)=\pi_j b_j(y_1),
$$

$$
\alpha_t(j)=b_j(y_t)\sum_i\alpha_{t-1}(i)A_{ij},
\quad t=2,\ldots,T,
$$

$$
p(y_{1:T}\mid\theta)=\sum_j\alpha_T(j).
$$

For continuous observations, the joint quantities above contain probability densities. Dynamic programming avoids enumerating $K^T$ hidden-state paths; for a dense transition matrix, ignoring the cost of evaluating observation likelihoods, the forward recursion takes $O(TK^2)$.

Online implementations often directly maintain normalized filtering probabilities $f_t(j)=P(s_t=j\mid y_{1:t})$:

$$
r_1(j)=\pi_j,\qquad
r_t(j)=\sum_i f_{t-1}(i)A_{ij},\quad t>1,
$$

$$
c_t=\sum_j r_t(j)b_j(y_t),\qquad
f_t(j)=\frac{r_t(j)b_j(y_t)}{c_t}.
$$

Here $r_t$ is the predicted distribution and $c_t$ is the conditional probability or density of the observation at the current step. As long as the likelihood at each step is positive,

$$
\log p(y_{1:T}\mid\theta)=\sum_t\log c_t.
$$

Filtering probabilities depend only on observations up to the present and can be used for causal real-time decoding. If the observation likelihoods of all candidate states are zero, normalization is undefined; the model or input anomaly should be recorded rather than arbitrarily outputting a normal control command.

Sources for the formulas: Paninski (2007, Columbia HMM Notes, §1.3); Fraser (2008, SIAM, §2.1). The normalized form is a direct algebraic rearrangement of the forward recursion.

### Backward algorithm and offline smoothing

Define the backward vector:

$$
\beta_t(i)=p(y_{t+1:T}\mid s_t=i,\theta).
$$

The recursion is

$$
\beta_T(i)=1,\qquad
\beta_t(i)=\sum_j A_{ij}b_j(y_{t+1})\beta_{t+1}(j).
$$

The smoothed posterior of the state at a single instant is

$$
\gamma_t(i)=P(s_t=i\mid y_{1:T},\theta)
=\frac{\alpha_t(i)\beta_t(i)}
{\sum_j\alpha_t(j)\beta_t(j)}.
$$

It uses the entire observation sequence, including future data relative to instant $t$. Taking $\arg\max_i\gamma_t(i)$ at each instant minimizes the expected number of errors under pointwise zero–one loss, but the resulting path need not satisfy all transitions permitted by the model.

The joint posterior of adjacent states is

$$
\xi_t(i,j)=
\frac{\alpha_t(i)A_{ij}b_j(y_{t+1})\beta_{t+1}(j)}
{p(y_{1:T}\mid\theta)},\quad t<T.
$$

We have $\sum_j\xi_t(i,j)=\gamma_t(i)$ and $\sum_i\xi_t(i,j)=\gamma_{t+1}(j)$. These quantities form the basis of the expected counts for subsequent EM parameter estimation.

Sources: Paninski (2007, Columbia HMM Notes, §§1.3–1.5); Fraser (2008, SIAM, §§2.2, 2.4). The formulas above use unscaled forward and backward variables; when a scaling algorithm is used, a consistent scaling rule must be applied. Smoothing accuracy cannot be taken directly as real-time filtering accuracy. Fixed-lag smoothing can be used in applications where some delay is allowed, but the lag length must be specified explicitly.

### Viterbi most-probable-path decoding

The Viterbi algorithm solves for the maximum a posteriori estimate of the entire state path:

$$
\hat s_{1:T}=\arg\max_{s_{1:T}}
P(s_{1:T}\mid y_{1:T},\theta).
$$

With fixed observations and parameters, this is equivalent to maximizing the joint distribution. In the log domain, define $v_t(j)$ as the joint log-probability of the optimal path up to $t$ that ends in state $j$:

$$
v_1(j)=\log\pi_j+\log b_j(y_1),
$$

$$
v_t(j)=\log b_j(y_t)+
\max_i[v_{t-1}(i)+\log A_{ij}],
$$

$$
\psi_t(j)=\arg\max_i[v_{t-1}(i)+\log A_{ij}].
$$

At the end point take $\hat s_T=\arg\max_j v_T(j)$, and then backtrack from the end to the start according to

$$
\hat s_t=\psi_{t+1}(\hat s_{t+1})
$$

Zero probability is represented by negative infinity in the log domain; ties between paths require a deterministic tie-breaking rule. If all paths are impossible, failure should be reported explicitly.

Viterbi optimizes the entire path as its objective, which differs from the optimization loss of pointwise maximum a posteriori estimation. Standard full-sequence backtracking requires future observations, so the entire offline path cannot be used directly as an immediate online command. Online forward state probabilities and online truncated Viterbi are also distinct decision rules. (Paninski, 2007, Columbia HMM Notes, §1.4; Fraser, 2008, SIAM, §2.3)

### Baum–Welch parameter estimation

When the hidden states are unknown, the Baum–Welch algorithm is an expectation-maximization (EM) implementation of maximum likelihood estimation for an HMM. Given the current parameters $\theta^{old}$, the E step obtains $\gamma_t$ and $\xi_t$ through the forward–backward recursions; the M step maximizes the conditional expectation of the complete-data log-likelihood:

$$
Q(\theta\mid\theta^{old})=
\sum_i\gamma_1(i)\log\pi_i+
\sum_{t=1}^{T-1}\sum_{ij}\xi_t(i,j)\log A_{ij}
+\sum_{t=1}^T\sum_j\gamma_t(j)\log b_j(y_t).
$$

For a single sequence, with no additional priors and nonzero denominators, the updates are

$$
\pi_i^{new}=\gamma_1(i),\qquad
A_{ij}^{new}=
\frac{\sum_{t=1}^{T-1}\xi_t(i,j)}
{\sum_{t=1}^{T-1}\gamma_t(i)}.
$$

For discrete observations, the matrix update is

$$
E_{jm}^{new}=
\frac{\sum_t\gamma_t(j)\mathbf1[y_t=m]}
{\sum_t\gamma_t(j)}.
$$

For unconstrained Gaussian observations, the state means and covariances can be updated as

$$
\mu_j^{new}=\frac{\sum_t\gamma_t(j)y_t}
{\sum_t\gamma_t(j)},
$$

$$
\Sigma_j^{new}=
\frac{\sum_t\gamma_t(j)(y_t-\mu_j^{new})
(y_t-\mu_j^{new})^\top}
{\sum_t\gamma_t(j)}.
$$

For conditionally independent Poisson observations with a fixed count-window length,

$$
\lambda_{jn}^{new}=
\frac{\sum_t\gamma_t(j)y_{tn}}
{\Delta\sum_t\gamma_t(j)}.
$$

The updates above are standard maximum likelihood expressions obtained by imposing normalization constraints or differentiating the complete-data objective shown. Sources for the formulas: Paninski (2007, Columbia HMM Notes, §§1.1, 1.5); Fraser (2008, SIAM, §2.4).

If there are multiple independent sequences, compute the posteriors separately and then accumulate the expected state-occupancy and transition counts; the initial probabilities use the average of the posteriors at the start of each sequence. The end of one trial and the start of another must not be artificially treated as a continuous transition.

Exact EM does not decrease the training observation likelihood under the relevant regularity conditions, but it does not guarantee a global optimum or improved test performance. Initialization, the number of states, and distribution constraints affect the result. When state occupancy is zero, a covariance is degenerate, or probability parameters lie on the boundary, reinitialization, priors, or constraints may be needed; adding priors can change the optimization objective to maximum a posteriori estimation rather than the original maximum likelihood.

### Supervised training and class-sequence recognition

If calibration provides state labels at each instant, the initial distribution, transition probabilities, and observation parameters can be estimated directly from state and transition counts, without using EM to infer all labels. For example, let $n_{ij}$ be the observed number of transitions from state $i$ to $j$; then, provided the denominator is nonzero,

$$
\hat A_{ij}=\frac{n_{ij}}{\sum_k n_{ik}}.
$$

Task cue times can be used to construct state labels, but the cue instant need not coincide with the actual neural state-transition instant. When some labels are known, the allowed states can be constrained in the E step; the specific label constraints must be consistent with the task design.

For whole-trial classification, one can also train an HMM $\theta_c$ for each class $c$ and perform maximum a posteriori discrimination using the class prior $P(c)$ and the sequence likelihood:

$$
\hat c=\arg\max_c
[\log p(y_{1:T}\mid\theta_c)+\log P(c)].
$$

This is a direct application of the Bayes classification rule to HMM likelihoods. All models should use a consistent observation definition and comparable probability-density conventions. When classes are compared for the same sequence, the sequence length is identical; when rejection thresholds are compared across lengths, raw log-likelihoods are often affected by length, and scoring rules such as per-step average likelihood may be validated, but the probabilistic decision rule must not be replaced arbitrarily.

Obermaier et al. (1999, Biomed Tech, abstract) and Obermaier et al. (2001, Pattern Recognit Lett, abstract) provide background on HMM classification of motor-imagery EEG; the formulas in this section do not claim to reproduce all of their model configurations.

## Implementation workflow and key parameters

### Typical workflow

1. Determine whether the output is the current state, the complete path, the class of an entire segment, or a state-transition event; clarify the state semantics and the decision loss.
2. Synchronize neural data and task events, and split training, validation, and test data by trial, segment, or session.
3. Construct features on a uniform time step, such as spike counts or continuous EEG features; fix the channel order, preprocessing, and units.
4. Choose the number of states, the transition topology, the observation distribution, and the parameter initialization method.
5. Perform supervised estimation from the available state labels, or learn with EM; inspect likelihood changes, state occupancy, and numerical stability.
6. Select the number of states, time step, regularization, and decision thresholds on validation data; validate the external semantics of unsupervised states.
7. Perform forward filtering, smoothing, or Viterbi decoding on independent observation sequences, and evaluate according to the actual task definition.
8. For online deployment, maintain normalized state probabilities and specify reset rules, command triggering, rejection, timeout, and exception handling; closed-loop evaluation should be conducted separately.

Sources: Paninski (2007, Columbia HMM Notes, §§1–1.5); Kemere et al. (2008, J Neurophysiol); Kao et al. (2017, IEEE TBME, abstract). Data splitting, exception handling, and similar items are engineering implementation recommendations.

### Key parameters

| Parameter | Unit or form | Setting and effect |
| --- | --- | --- |
| Time step $\Delta$ | ms, s | Determines the time scale to which state transition probabilities correspond and the counting statistics |
| Feature window and update stride | ms, s | Overlapping windows may introduce additional temporal dependence given the state |
| Number of states $K$ | count | Based on task semantics and independent validation, not decided by training likelihood alone |
| Initial distribution $\pi$ | dimensionless probability | Based on trial-start conditions or the continuous-operation policy |
| Transition matrix $A$ | dimensionless probability | Controls temporal continuity, allowed paths, and dwell times |
| Observation distribution | discrete, Gaussian, Poisson, etc. | Chosen according to data type, residuals, and available training data |
| Gaussian covariance structure | full matrix, diagonal, etc. | Balances within-state correlation structure, parameter count, and stability |
| Poisson rates $\lambda$ | spikes/s | Must be consistent with the count-window length and the count definition |
| Initialization and random seed | parameters, integer | Check reproducibility across multiple fits |
| Iteration limit and convergence threshold | count, change in log-likelihood | Distinguish numerical stopping from statistical generalization |
| Priors and regularization | defined by the model used | Reduce the risk of degeneracy; make any change in the optimization objective explicit |
| Trigger threshold and confirmation steps | probability, time steps | Balance false triggers, missed detections, and transition-detection latency |

There is no single number of states, set of transition probabilities, or trigger threshold that applies to all neural decoding tasks.

### Python reference implementation

The following NumPy/SciPy teaching code implements log-domain forward–backward inference for given parameters, the Viterbi path, and single-sequence Baum–Welch training of a discrete-observation HMM. It is not the original code of the cited BCI papers and does not include actual EEG or spike preprocessing.

The input `log_b` is an observation log-likelihood matrix of shape `(T,K)`, and `pi` and `A` are the initial and transition probabilities. Zero probabilities may be represented by negative infinity. The training example uses positive-probability initialization and does not support additional constraints for fixed topologies; states with zero occupancy raise an error directly rather than silently substituting parameters.

```python
import numpy as np
from scipy.special import logsumexp

def log_prob(p):
    with np.errstate(divide="ignore"):
        return np.log(p)

def validate(pi, A, log_b):
    pi, A, log_b = map(
        lambda x: np.asarray(x, dtype=float), (pi, A, log_b))
    if pi.ndim != 1 or len(pi) == 0:
        raise ValueError("Invalid initial distribution")
    k = len(pi)
    if (A.shape != (k, k) or log_b.ndim != 2
            or log_b.shape[1] != k or len(log_b) == 0
            or not np.isfinite(pi).all()
            or not np.isfinite(A).all()
            or np.any(pi < 0) or np.any(A < 0)
            or not np.isclose(pi.sum(), 1)
            or not np.allclose(A.sum(axis=1), 1)
            or np.isnan(log_b).any()
            or np.isposinf(log_b).any()):
        raise ValueError("Invalid HMM parameters or emissions")
    return pi, A, log_b

def forward_backward(pi, A, log_b):
    pi, A, log_b = validate(pi, A, log_b)
    T, k = log_b.shape
    la = log_prob(A)
    f = np.empty((T, k))
    f[0] = log_prob(pi) + log_b[0]
    for t in range(1, T):
        f[t] = log_b[t] + logsumexp(
            f[t-1, :, None] + la, axis=0)
    ll = logsumexp(f[-1])
    if not np.isfinite(ll):
        raise ValueError("Observation sequence is impossible")
    g = np.zeros((T, k))
    for t in range(T-2, -1, -1):
        g[t] = logsumexp(
            la + log_b[t+1][None, :] + g[t+1][None, :],
            axis=1)
    filtered = np.exp(f - logsumexp(f, axis=1, keepdims=True))
    gamma = np.exp(f + g - ll)
    xi_sum = np.zeros_like(A)
    for t in range(T-1):
        xi_sum += np.exp(
            f[t, :, None] + la + log_b[t+1][None, :]
            + g[t+1][None, :] - ll)
    return ll, filtered, gamma, xi_sum

def viterbi(pi, A, log_b):
    pi, A, log_b = validate(pi, A, log_b)
    T, k = log_b.shape
    la = log_prob(A)
    score = log_prob(pi) + log_b[0]
    back = np.zeros((T, k), dtype=int)
    for t in range(1, T):
        candidates = score[:, None] + la
        back[t] = np.argmax(candidates, axis=0)
        score = log_b[t] + candidates.max(axis=0)
    if not np.isfinite(score.max()):
        raise ValueError("No feasible state path")
    path = np.empty(T, dtype=int)
    path[-1] = np.argmax(score)
    for t in range(T-2, -1, -1):
        path[t] = back[t+1, path[t+1]]
    return path

def fit_discrete(obs, k, m, max_iter=100, tol=1e-6, seed=0):
    obs = np.asarray(obs)
    if (obs.ndim != 1 or len(obs) < 2
            or not np.issubdtype(obs.dtype, np.integer)
            or k < 1 or m < 1 or np.any(obs < 0)
            or np.any(obs >= m) or max_iter < 1 or tol < 0):
        raise ValueError("Invalid categorical observations")
    rng = np.random.default_rng(seed)
    pi = rng.dirichlet(np.ones(k))
    A = rng.dirichlet(np.ones(k), size=k)
    E = rng.dirichlet(np.ones(m), size=k)
    history = []
    for _ in range(max_iter):
        ll, _, gamma, xi = forward_backward(
            pi, A, log_prob(E[:, obs].T))
        history.append(ll)
        if len(history) > 1:
            gain = history[-1] - history[-2]
            if gain < -1e-7:
                raise ArithmeticError("Unexpected likelihood decrease")
            if gain <= tol:
                break
        if np.any(xi.sum(axis=1) <= 0) or np.any(gamma.sum(axis=0) <= 0):
            raise ValueError("Unoccupied state")
        pi = gamma[0] / gamma[0].sum()
        A = xi / xi.sum(axis=1, keepdims=True)
        counts = np.stack([
            gamma[obs == symbol].sum(axis=0)
            for symbol in range(m)], axis=1)
        E = counts / counts.sum(axis=1, keepdims=True)
    # Record likelihood of returned parameters, including final M-step.
    ll = forward_backward(pi, A, log_prob(E[:, obs].T))[0]
    if ll != history[-1]:
        history.append(ll)
    return pi, A, E, np.asarray(history)
```

In the code, `filtered` is the causal filtering probability and `gamma` is the offline smoothing probability; `viterbi` returns a hidden-state path numbered from 0. Although the batch functions accept an entire sequence at once, the mathematical computation of `filtered[t]` depends only on observations up to that step. A practical online implementation can maintain only the latest log forward vector and does not need to run the backward algorithm.

The discrete training function supports only a single continuous sequence; multi-trial applications must compute the expected statistics separately. Poisson and Gaussian models can construct the corresponding `log_b` and call the inference functions, but this example does not implement their parameter training. `max_iter`, `tol`, and the seed are all demonstration settings.

In this round, exhaustive enumeration of short sequences was used to verify the observation likelihood, filtering posteriors, smoothing posteriors, expected transition counts, and Viterbi paths; synthetic discrete sequences were used to verify that the EM training likelihood is non-decreasing and that probabilities remain normalized, and to test exception handling for impossible observations. The original BCI experiments were not reproduced.

## Performance evaluation and quality control

### State and event recognition

If independent reference state labels $s_t^{ref}$ exist, the stepwise accuracy is

$$
\mathrm{Acc}=\frac1T\sum_{t=1}^T
\mathbf1[\hat s_t=s_t^{ref}].
$$

The state indices of an unsupervised HMM can be permuted arbitrarily; if they are to be compared with labeled states, the mapping should be determined during training or validation rather than repeatedly searching for the most favorable mapping on the test set. Without reliable reference states, high posterior probabilities or training likelihood cannot be called true state-recognition accuracy.

| Evaluation target | Metrics and conventions |
| --- | --- |
| Stepwise recognition | Accuracy, per-state recall, balanced accuracy, confusion matrix |
| State transitions | Event-detection sensitivity, false triggers per minute, miss rate, detection latency |
| Probability estimation | Log loss on independent data, Brier score, and calibration curves (reference labels required) |
| Sequence model | Test log-likelihood, average log-likelihood per step; specify the probability density and observation conventions |
| State structure | State occupancy, dwell-time distribution, transition frequency, and cross-session stability |
| Closed-loop control | Selection success rate, task completion time, communication bit rate, and stopping behavior |
| Resources and timeliness | Per-step computation time, end-to-end latency, memory, and timeout proportion |

If the matched reference transition instant is $\tau_r$ and the detection instant is $\hat\tau_r$, the timing error can be defined as

$$
d_r=(\hat\tau_r-\tau_r)\Delta_s,
$$

where $\tau$ is expressed in time steps and $\Delta_s$ is the actual update period (s). Negative values indicate early detection and positive values indicate delay. The event-matching tolerance window, repeated detections, and counting rules for unmatched events should be specified in advance; reporting only the average latency of successfully matched events may conceal misses.

Research background: Kemere et al. (2008, J Neurophysiol); Kao et al. (2017, IEEE TBME, abstract); Speier et al. (2014, IEEE TNSRE, abstract). The remaining items in the table are quality-control recommendations.

### Probability quality and model selection

For test sequences with independent state labels, one definition of the multiclass Brier score is

$$
\mathrm{BS}=\frac1T\sum_t\sum_{j=1}^K
(f_t(j)-\mathbf1[s_t^{ref}=j])^2.
$$

This definition is not further divided by the number of states; the convention must be confirmed when comparing values. A lower score indicates better probabilistic prediction under this squared loss, but it should still be interpreted together with calibration curves, class imbalance, and event-detection performance.

Increasing the number of model states generally improves the fit achievable on the training set, but it does not guarantee better test likelihood or functional performance. Independent validation likelihood, task metrics, and model complexity can be used jointly for selection. Criteria such as AIC and BIC can serve as aids in some HMM settings, but latent-state models may suffer from non-identifiability and boundary problems, so conventional asymptotic interpretations cannot be taken as strictly valid without checking.

### Data independence and real-time behavior

- Split data at genuine independent-recording boundaries; avoid overlapping feature windows across training and test, and avoid fitting feature transformations on the full dataset.
- Initialize independent trials separately; for continuous control tasks, the genuine continuation of the online state should be simulated, and future trials must not be used to reset the current state.
- Report causal filtering, fixed-lag smoothing, and full-sequence smoothing/Viterbi separately; make explicit any future information used and the delay it introduces.
- Comparing decoders with and without a transition model under the same inputs, observation distributions, and training data helps distinguish the contribution of the temporal prior from that of the observation classifier.
- Check state occupancy, task-phase distribution, channel changes, and outliers in training and test; probability thresholds should be selected only on training or validation data.
- Report results separately for different participants; many time windows from the same participant should not be treated as independent evidence about individuals.
- Closed-loop evaluation requires explicit specification of assistive control, target layout, selection rules, the communication-rate formula, and failure criteria.

### Computational complexity

For $K$ states and a sequence of length $T$, the forward, backward, and Viterbi recursions with a dense transition matrix each require $O(TK^2)$ operations, excluding observation-probability evaluation. Real-time forward filtering can retain only an $O(K)$ state vector and a fixed $O(K^2)$ transition matrix. Full-sequence smoothing or Viterbi backtracking typically requires $O(TK)$ intermediate storage; accumulating expected transition counts step by step avoids storing the full $T\times K\times K$ array.

Conditionally independent Poisson observations typically require $O(KN)$ operations per step; for a full-covariance Gaussian model with pre-factorized covariances, density evaluation typically costs $O(d^2)$ per state. These are orders of magnitude derived from direct implementations and do not represent actual device end-to-end runtimes.

## Relationship to brain–computer interfaces

### Motor-phase detection and discrete control

An HMM can represent task phases such as waiting, preparation, and movement execution as discrete hidden states, using state-conditional neural activity models and transition probabilities to estimate phase boundaries. Kemere et al. (2008, J Neurophysiol) used a state-dependent Poisson observation model to detect the emergence of the preparation phase and, after detection, estimated the target direction.

For discrete control such as selection and clicking, commands can be triggered from the filtering posterior, for example when the probability of the selection state exceeds a threshold $\rho$ under predetermined conditions. Here the threshold is part of the control decision, not a required parameter of the mathematical HMM definition. Designs such as confirmation steps, post-trigger locking, and return to the waiting state should be validated in the actual task to avoid repeated triggers.

Kao et al. (2017, IEEE TBME) combined HMM discrete selection with continuous movement decoding for a closed-loop communication neuroprosthesis in non-human primates. Such hybrid systems show that discrete state estimation can complement continuous motor control, but they do not mean that a basic discrete HMM can directly generate arbitrary continuous trajectories.

### EEG motor-imagery classification

Obermaier et al. (1999, Biomed Tech) used Hjorth parameters computed from bipolar EEG during left- and right-hand motor imagery for single-trial offline HMM classification; their follow-up study reported online classification application (Obermaier et al., 2001, Pattern Recognit Lett). An HMM can exploit the temporal structure within a trial rather than comparing features only at fixed time points. The available abstracts are not sufficient to establish the overall advantage of this method across different datasets or against modern EEG classifiers.

### P300 spelling and language priors

Speier et al. (2014, IEEE TNSRE) represented target characters as hidden states and EEG as observations, combining language information with the Viterbi algorithm to infer character sequences. Here the transition structure reflects relations in language sequences, not the neural dynamics of movement phases.

Later evidence in a character sequence may change the estimate of earlier characters, so the system should distinguish tentative characters, confirmed characters, and outputs that allow backtracking error correction. Language priors may help with common character sequences but may also make rare words, personal names, or atypical text harder to select correctly; they must be tested on genuine communication tasks, and language priors should not be treated as neural evidence itself.

### Boundaries with neighboring methods

| Method | Relationship and differences |
| --- | --- |
| Kalman-filter decoding | The standard linear-Gaussian KF estimates a continuous state; the discrete HMM maintains probabilities over a finite set of states, and both can use a predict–update structure |
| Point-process neural decoding | A Poisson HMM can model spike counts in discrete states; point-process methods can also directly use event times and history-dependent conditional intensity |
| Linear regression and Wiener filtering | Usually predict a continuous target directly; the basic HMM explicitly describes latent state transitions and probabilistic observations |
| Template matching and minimum-distance classification | Usually compare current features with prototypes; the HMM can combine temporal transitions with a state observation model |
| Hidden semi-Markov model (HSMM) | Explicitly describes state durations, whereas the single-state dwell time of the basic homogeneous HMM is geometrically distributed |
| Switching linear dynamical system | Can jointly represent discrete modes and continuous latent states; inference is usually more complex and is not equivalent to a standalone discrete HMM |

The first four items are based on the formulas in this node and the definitions of the relevant Foundation nodes already provided; the state-duration relationship is a mathematical corollary of the Markov model above. The table is intended to clarify knowledge boundaries, not to rank performance.

## Representative studies and reproducibility information

### Kemere et al. (2008, J Neurophysiol): motor-cortex state-transition detection

- Task: identify baseline, preparation, and movement-related phases during center-out reaching.
- Method: treat the phases as latent states and use a state-conditional Poisson firing model; detect preparatory activity through state posteriors, then use the detected preparatory-period activity for maximum likelihood target estimation.
- Model structure: Fig. 2 of the original paper includes a simpler two-state-per-target structure and a multi-sub-state left-to-right extension.
- Results: the authors report that, without providing the preparation-phase boundary in advance, target identification still achieved performance close to maximum likelihood estimation with a known preparation window; they also reported detection of phase transitions for targets not included in training.
- Boundaries: detecting a new target-related phase is not the same as accurately identifying any target outside training. This study mainly supports the feasibility of automatic phase detection followed by target decoding; this result alone does not establish human closed-loop clinical efficacy.

Verification scope: abstract, searchable full text, and the Fig. 2 caption. Exact sample sizes, experimental parameters, and complete result tables have not been verified item by item and are therefore not included in the quantitative reproducibility record.

### Kao et al. (2017, IEEE TBME): closed-loop combination of continuous movement and discrete selection

- Subjects: non-human primates implanted with multielectrode arrays.
- Method: add HMM discrete state selection alongside the continuous control pathway and study the effect of the transition model on system performance.
- Evaluation: a closed-loop communication neuroprosthesis task, with performance evaluated by communication bit rate.
- Results: the abstract reports that the achieved bit rates in two monkeys increased by 13.9% and 4.2%, respectively; the peak values for three monkeys J, R, and L were 6.5, 5.7, and 4.7 bit/s, respectively.
- Limitations: the improvement percentages and the peak bit rates are different statistics, so one cannot derive each monkey's baseline or mean bit rate from them; peaks do not represent cross-session average performance either.

Verification scope: PubMed abstract and publication information. The paper was published online in 2016 and in its 2017 volume/issue; this node uniformly uses 2017. The complete task configuration, statistical tests, state distributions, and code have not been obtained and verified. This evidence does not represent long-term human communication performance.

### Speier et al. (2014, IEEE TNSRE): P300 speller with language information

- Subjects: the offline data involved 15 healthy participants, and the online pilot study involved 5 healthy participants.
- Method: an HMM combines character sequences with EEG evidence and uses the Viterbi algorithm for sequence inference and error correction.
- Comparators: standard classification with dynamic stopping, and a previous naive Bayes method.
- Results: the abstract reports an average offline bit-rate increase of 32% relative to standard dynamic-stopping classification; in the online pilot study, the average HMM bit rate was significantly higher than both comparators.
- Limitations: 32% is a relative improvement, not a 32-percentage-point increase in accuracy, and should not be attributed directly to the online study results. The improvement involves a combination of language priors and sequence inference and cannot be attributed to improved neural observation modeling alone.

Source locations: PubMed and the UCLA institutional repository abstract. The full text, specific online bit rates, and reproduction code were not further verified. Studies in healthy participants cannot directly establish clinical effectiveness in the target patient population.

### Obermaier et al. (1999, 2001): motor-imagery EEG classification

The 1999 study used Hjorth parameters of bipolar EEG for single-trial offline classification of left- and right-hand motor imagery and compared the method with linear discriminant approaches. The 2001 study reported an online application of HMMs and improvements in the temporal localization of classification errors.

The verification scope covers the abstracts and publication information of both papers. Sufficient evidence was not obtained to verify the specific number of participants, number of states, classification accuracy, or trial-by-trial training protocol, so unconfirmed numbers are not listed. The two studies show that HMMs have been applied to non-invasive BCI classification, but they do not establish superiority over all linear or nonlinear classification methods.

## Applicability limits and failure conditions

| Condition | Possible impact and boundary |
| --- | --- |
| Too few or too many hidden states | May merge distinct patterns or artificially split a single pattern, affecting interpretability and generalization |
| Non-identifiable state semantics | Unsupervised indices can be permuted; statistical states do not necessarily correspond one-to-one to cognitive states |
| Overlapping observation distributions | States cannot be reliably distinguished from observations alone, and the model may rely excessively on the prior |
| First-order Markov assumption mismatched | Long-range dependence, phase history, or external inputs cannot be adequately described by a simple transition matrix |
| Geometric dwell-time assumption mismatched | May produce unrealistically brief switches or biased dwell-time estimates |
| Overly strong transition priors | Suppress brief genuine states and increase transition-detection latency |
| Conditional observation independence mismatched | Overlapping windows, neural correlations, and history dependence may make likelihoods and posteriors overconfident |
| Degenerate Gaussian covariance | Small samples, high dimensionality, and insufficient state occupancy may make density evaluation unstable |
| Sensitivity to EM initialization | Different initial values may converge to different local solutions or degenerate parameters |
| Neural-signal drift across time | Fixed observation and transition parameters may cease to be valid |
| Use of future information | Offline smoothing or full-sequence paths cannot be taken directly as causal online performance |
| Incomplete device control policy | Correct state estimates may still be accompanied by repeated triggers, delay, or unusable device output |

Sources: Paninski (2007, Columbia HMM Notes, §§1–2); Fraser (2008, SIAM, ch. 2); Katahira et al. (2010, Neural Comput, abstract); Kemere et al. (2008, J Neurophysiol). Some entries in the table are mathematical properties of the model and corresponding engineering risks; they have not all been directly verified experimentally in each cited work.

An HMM posterior is only a conditional probability under the chosen model and fitted parameters; it cannot automatically account for all effects of model misspecification, parameter uncertainty, or signal drift. For practical control systems, probability calibration, anomaly rejection, and closed-loop performance should be evaluated independently. This node does not establish conclusions about long-term clinical effectiveness in humans.

## Related nodes

For the following topics, related node texts have been provided, but the formal knowledge-base file paths have not been verified, so plain-text associations are used for now:

- Kalman-filter decoding: recursive estimation of a continuous state.
- Point-process neural decoding: observation models for spike events and Bayesian inference.
- Linear regression and Wiener filtering: direct continuous prediction with a finite history window.
- Template matching and minimum-distance classification: discrete class discrimination.

## References

| Cited in text | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Paninski, 2007, Columbia HMM Notes) | Paninski L. 2007. Statistical analysis of neural data: Hidden Markov models and applications to multi-state neural models | Columbia University, May 21, 2007, §§1–1.5, 2 | [Course notes](https://sites.stat.columbia.edu/liam/teaching/neurostat-spr07/hmm-notes.pdf) | University course notes | Verified the model definitions, conditional dependencies, Poisson model, and algorithm sections in the extractable PDF text; screenshot access failed, so page-by-page visual verification was not completed |
| (Fraser, 2008, SIAM, ch. 2) | Fraser AM. 2008. Hidden Markov Models and Dynamical Systems, Chapter 2: Basic Algorithms | SIAM, pp. 19–46 | [Chapter DOI](https://doi.org/10.1137/1.9780898717747.ch2) | Specialized academic book | Verified the chapter abstract, which supports the three classic problems and the forward, Viterbi, and Baum–Welch algorithms; detailed formulas are mainly based on the lecture notes and standard algebraic derivations |
| (Kemere et al., 2008, J Neurophysiol) | Kemere C, Santhanam G, Yu BM, Afshar A, Ryu SI, Meng TH, Shenoy KV. 2008. Detecting Neural-State Transitions Using Hidden Markov Models for Motor Cortical Prostheses | J Neurophysiol, 100(4), 2441–2452 | [DOI](https://doi.org/10.1152/jn.00924.2007); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2576226/) | Original methods study | Verified the abstract, searchable full text, and Fig. 2 caption; complete experimental parameters and results were not verified item by item |
| (Kao et al., 2017, IEEE TBME) | Kao JC, Nuyujukian P, Ryu SI, Shenoy KV. 2017. A High-Performance [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Neural Prosthesis\|Neural Prosthesis]] Incorporating Discrete State Selection With Hidden Markov Models | IEEE Trans Biomed Eng, 64(4), 935–945 | [DOI](https://doi.org/10.1109/TBME.2016.2582691); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27337709/) | Original closed-loop study | Verified the abstract and publication information; supports closed-loop discrete selection in non-human primates and the reported bit rates; full text not obtained |
| (Speier et al., 2014, IEEE TNSRE) | Speier W, Arnold C, Lu J, Deshpande A, Pouratian N. 2014. Integrating language information with a hidden Markov model to improve communication rate in the P300 speller | IEEE Trans Neural Syst Rehabil Eng, 22(3), 678–684 | [DOI](https://doi.org/10.1109/TNSRE.2014.2300091); [UCLA archive](https://escholarship.org/uc/item/1gb7953c) | Original BCI study | Verified the institutional-repository abstract and PubMed publication information; supports the offline and online pilot results; full-text details were not verified |
| (Obermaier et al., 1999, Biomed Tech) | Obermaier B, Guger C, Pfurtscheller G. 1999. Hidden Markov models used for the offline classification of EEG data | Biomed Tech (Berl), 44(6), 158–162 | [DOI](https://doi.org/10.1515/bmte.1999.44.6.158); [PubMed](https://pubmed.ncbi.nlm.nih.gov/10427911/) | Original methods study | Verified the abstract; supports Hjorth parameters and offline classification of left- and right-hand motor imagery |
| (Obermaier et al., 2001, Pattern Recognit Lett) | Obermaier B, Guger C, Neuper C, Pfurtscheller G. 2001. Hidden Markov models for online classification of single trial EEG data | Pattern Recognit Lett, 22(12), 1299–1309 | [DOI](https://doi.org/10.1016/S0167-8655\(01\)00075-7) | Original online study | Verified the publisher abstract and publication information; specific classification accuracies and model parameters were not verified |
| (Katahira et al., 2010, Neural Comput) | Katahira K, Nishikawa J, Okanoya K, Okada M. 2010. Extracting state transition dynamics from multiple spike trains using hidden Markov models with correlated poisson distribution | Neural Comput, 22(9), 2369–2389 | [DOI](https://doi.org/10.1162/neco.2010.08-08-838); [PubMed](https://pubmed.ncbi.nlm.nih.gov/20337539/) | Original methods study | Verified the abstract; supports the limitation of independent Poisson observations regarding correlation structure and the multivariate Poisson extension; not evidence of closed-loop BCI performance |
