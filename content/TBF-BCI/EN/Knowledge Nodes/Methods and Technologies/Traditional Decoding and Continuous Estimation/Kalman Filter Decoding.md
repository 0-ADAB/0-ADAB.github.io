---
publish: true
type: method
title: "Kalman Filter Decoding"
description: "A method that uses a linear state-space model and recursive Kalman filtering to estimate the continuous motor state corresponding to neural activity, including standard filtering, steady-state implementation, and closed-loop intention recalibration."
aliases:
  - Kalman filter decoding
  - Kalman filter-based neural decoding
review_status: needs_review
agent: GPT-6.2
---

# Kalman Filter Decoding

> **One-sentence introduction:** Kalman filter decoding is a probabilistic neural decoding method that uses a state dynamics model and a neural observation model to recursively estimate continuous states such as position and velocity. (Wu et al., 2006, Neural Comput)

## Quick Understanding

In motor brain–computer interfaces, two statistical relationships can first be established from simultaneously recorded motor trajectories and neural activity: how the motor state changes over time, and how neural features are distributed given a motor state. During decoding, the Kalman filter (KF) predicts the current state from the estimate at the previous time step, then corrects the prediction with newly acquired neural observations, while also updating the error covariance estimated by the model. (Wu et al., 2006, Neural Comput; Malik et al., 2011, IEEE TNSRE, §III)

For example, two-dimensional cursor control may treat horizontal and vertical velocity as the state and the firing rates of multiple neural units within each time window as observations. The estimated velocity can then be converted into cursor displacement. Velocity estimates, the actual cursor position, and the user's true motor intention are not the same variable; in paralyzed users, the last of these usually requires training labels constructed with the aid of task conditions. (Malik et al., 2011, IEEE TNSRE, §II–III)

## Method Objectives and Applicable Conditions

This node centers on neural decoding of continuous movement under discrete-time, linear Gaussian state-space models, and introduces steady-state implementations and feedback intention recalibration methods directly relevant to BCI. It does not cover the full theory of general navigation, sensor fusion, or nonlinear filtering.

| Item | Content |
| --- | --- |
| Objective | Estimate a continuous state from time-varying neural observations |
| Input | Neural feature vectors organized by time window; the training phase additionally requires a reference state sequence or its proxy labels |
| State | For example, two-dimensional velocity; may also include position or acceleration |
| Model | State transition model, neural observation model, and their noise covariances |
| Output | State estimates and the corresponding model error covariance; may be converted into device control commands |
| Applicable conditions | Neural features and the target state have a learnable statistical relationship, and the model approximations are sufficient for the task requirements |

Basis: Wu et al. (2006, Neural Comput); Malik et al. (2011, IEEE TNSRE, §II–III).

The exact Bayesian interpretation of the standard Kalman filter requires linear state transitions, linear observations, an appropriate Gaussian initial distribution, and independent white Gaussian noise. In practice, neural spike counts are discrete nonnegative variables, and a linear Gaussian observation model is usually a statistical approximation rather than an exact description of the spike generation mechanism. The filter's optimality when the model holds does not imply its optimality on all real neural data. (Kalman, 1960, J Basic Eng; Wu et al., 2006, Neural Comput; Malik et al., 2011, IEEE TNSRE, §III)

## Basic Principles

### Linear State-Space Model

The following discrete-time state-space model is used:

$$
x_k=A x_{k-1}+w_k,\qquad
y_k=H x_k+b+v_k.
$$

$$
w_k\sim\mathcal N(0,Q),\qquad
v_k\sim\mathcal N(0,R),\qquad
x_0\sim\mathcal N(m_0,P_0).
$$

Here we use a model with no state-transition intercept and with an observation intercept; if the training data require it, a state-transition intercept may be estimated separately, or a consistent centering procedure may be applied. The formulas below follow the unified notation of Malik et al. (2011, IEEE TNSRE, §III, Eqs. 1–8), with an added observation intercept.

| Symbol | Meaning | Dimension or unit |
| --- | --- | --- |
| $k,\Delta$ | Time step and time-window length | $\Delta$ expressed in s or ms |
| $x_k$ | State to be estimated | $d\times1$; for example, velocity in cm/s |
| $y_k$ | Neural feature observation | $n\times1$; for example, firing rate in spikes/s |
| $A$ | State transition matrix | $d\times d$ |
| $H$ | Neural observation matrix | $n\times d$ |
| $b$ | Baseline observation intercept | $n\times1$, in the same units as the observations |
| $w_k,Q$ | Process noise and its covariance | $d\times1$, $d\times d$ |
| $v_k,R$ | Observation noise and its covariance | $n\times1$, $n\times n$ |
| $m_0,P_0$ | Initial state mean and covariance | $d\times1$, $d\times d$ |

The units of $Q_{ij}$ are the product of the units of the $i$-th and $j$-th state variables; the units of $R_{ij}$ are the product of the units of the corresponding observation variables. The dimensions of $A_{ij}$ and $H_{ij}$ are determined by the ratio of the units of the corresponding output and input variables, respectively. If the state consists solely of two-dimensional velocity and all components share the same units, $A$ is a dimensionless matrix.

Process noise represents variations not explained by the state dynamics model; observation noise represents the residual variation of neural features given the state, including neural activity changes not described by the model. $R$ does not represent only electronic measurement noise, nor does it require the residuals of different channels to be independent of one another; off-diagonal terms allow residual correlations within the same time step to be described. The model assumes that noise at different time steps is white, that process noise and observation noise are independent of each other, and that both are independent of the initial state. Usually $Q$ and $P_0$ are required to be positive semidefinite and $R$ positive definite, so that the innovation covariance below is invertible. (Malik et al., 2011, IEEE TNSRE, §III-A–B)

### Prediction and Observation Update

Let $\hat x_{k|j}$ denote the estimate of the state at step $k$ using observations up to step $j$, and $P_{k|j}$ the corresponding error covariance.

**Prediction:**

$$
\hat x_{k|k-1}=A\hat x_{k-1|k-1},
$$

$$
P_{k|k-1}=AP_{k-1|k-1}A^\top+Q.
$$

**Innovation and Kalman gain:**

$$
r_k=y_k-H\hat x_{k|k-1}-b,
$$

$$
S_k=HP_{k|k-1}H^\top+R,
$$

$$
K_k=P_{k|k-1}H^\top S_k^{-1}.
$$

**Update:**

$$
\hat x_{k|k}=\hat x_{k|k-1}+K_kr_k,
$$

$$
P_{k|k}=(I_d-K_kH)P_{k|k-1}.
$$

Here $r_k$ is the difference between the actual observation and the predicted observation, $S_k$ is the innovation covariance, $K_k$ is the $d\times n$ gain matrix, and $I_d$ is the $d$-dimensional identity matrix. In implementations, it is advisable to obtain the gain by solving a linear system rather than explicitly computing a matrix inverse, and to check the symmetry and positive semidefiniteness of the covariance.

Basis for the formulas: Malik et al. (2011, IEEE TNSRE, §III-B, Eqs. 4–8). Notation and time indexing have been unified.

### Bayesian Interpretation and Boundaries of Optimality

When the linear Gaussian assumptions hold, both the predictive distribution and the state posterior after the observation update are Gaussian:

$$
p(x_k\mid y_{1:k})=\mathcal N(x_k;\hat x_{k|k},P_{k|k}).
$$

Therefore the posterior mean is the optimal estimate under squared-error loss (minimum mean square error, MMSE); when the posterior is non-degenerate, it also coincides with the maximum a posteriori (MAP) estimate. The classical linear minimum mean square estimator does not necessarily require all random variables to be Gaussian for its validity, but once the Gaussian condition is dropped, the output of the standard KF cannot in general be called an exact Bayesian posterior mean. (Kalman, 1960, J Basic Eng; Wu et al., 2006, Neural Comput; Malik et al., 2011, IEEE TNSRE, §III)

$P_{k|k}$ represents the state estimation error covariance under the given model; it does not automatically include parameter fitting error, day-to-day signal drift, training-label bias, or model-structure uncertainty. It is therefore not a direct measure of actual decoding accuracy.

Filtering uses only current and past observations; smoothing can use future observations to re-estimate past states. Offline smoothing results cannot be used directly as evidence of causal real-time decoding performance. (Särkkä & Svensson, 2023, Bayesian Filtering and Smoothing, chs. 6, 12; only the chapter ranges are used here for this distinction, and no specific derivations that were not obtained are cited)

### Steady-State Kalman Filter

The steady-state Kalman filter (SSKF) replaces the step-by-step updated $K_k$ with a precomputed constant gain $K_\infty$ under the conditions that the model parameters are fixed and the error-covariance recursion converges:

$$
\hat x_k=(I_d-K_\infty H)A\hat x_{k-1}
+K_\infty(y_k-b).
$$

This is the expression obtained by combining the standard prediction and update equations. Under the standard model, the gain recursion depends on the system matrices, the noise covariances, and the initial covariance, and does not directly depend on the currently measured neural features. Precomputing the gain can reduce real-time matrix operations; however, the steady-state gain cannot in general be equated with the transient optimal gain under arbitrary initial conditions, nor can one assume that every model converges. (Malik et al., 2011, IEEE TNSRE, §III-D–E)

Common steady-state convergence theory also involves conditions such as detectability and stabilizability; this document does not develop their full proofs. Before deployment, gain convergence and estimation-error dynamics should actually be checked, and the gain should be recomputed accordingly after the model is refitted.

## Implementation Workflow and Key Parameters

### Typical Implementation Workflow

1. Synchronously record neural signals, reference motor states, and task events; determine the time window, timestamps, and neural–motor alignment according to the feature type.
2. Within the training data, perform event detection, feature selection, and any necessary centering or standardization. Retain the parameters for use with subsequent data.
3. Select the state vector, fit the state transition matrix and the neural observation matrix, and estimate the noise covariances from the fitting residuals.
4. Initialize the state mean and error covariance; process new neural features using step-by-step recursion or a validated steady-state gain.
5. Output state estimates, and perform unit conversion, position integration, or device command generation as defined by the task.
6. Evaluate error, real-time performance, and stability using independent validation and test data; closed-loop applications additionally require evaluation on actual interaction tasks.

Workflow basis: Wu et al. (2006, Neural Comput); Malik et al. (2011, IEEE TNSRE, §II–III). Data partitioning and numerical checks are implementation recommendations, not a unified protocol adopted by all the literature.

### Parameter Estimation

For aligned, centered training samples with reference states, let:

$$
X_-=[x_1,\ldots,x_{T-1}],\quad
X_+=[x_2,\ldots,x_T],
$$

$$
X=[x_1,\ldots,x_T],\qquad
Y=[y_1,\ldots,y_T].
$$

When the corresponding Gram matrices are invertible, the ordinary least squares (OLS) estimates are:

$$
\hat A=X_+X_-^\top(X_-X_-^\top)^{-1},
$$

$$
\hat H=YX^\top(XX^\top)^{-1}.
$$

Define the residuals:

$$
E_x=X_+-\hat A X_-,\qquad E_y=Y-\hat H X.
$$

One covariance estimator normalized by the number of samples is:

$$
\hat Q=\frac{E_xE_x^\top}{T-1},\qquad
\hat R=\frac{E_yE_y^\top}{T}.
$$

Basis: Malik et al. (2011, IEEE TNSRE, §III-C, Eqs. 9–12). These denominators follow the original estimation conventions and should not be described as unbiased covariance estimates in all situations. If there are multiple discontinuous trials, state-transition sample pairs must not cross trial boundaries. If an intercept is retained, it should be included in the regression and residual computation; when rank is insufficient, appropriate regularization or another identifiable estimation scheme is needed, and its impact should be checked on validation data.

### Key Parameters

| Parameter | Meaning and units | Basis for setting or verification |
| --- | --- | --- |
| Time window $\Delta$ | s or ms | Affects feature statistics, update rate, and latency; choose based on task and validation results |
| Neural features and channel set | e.g., counts, spikes/s | Feature definitions and units are fixed during training and kept consistent at deployment |
| Neural–motor time offset | ms | Determined on training or validation data; check whether online use requires future information |
| State vector $x$ | Position, velocity, etc. | Should be consistent with the intended output, labels, and task dynamics |
| $A,H,b$ | Dynamics and observation coefficients | Estimated from training data; check scales, matrix rank, and residuals |
| $Q,R$ | Noise covariances | Estimated from training residuals or tuned on a validation set; record the tuning rules |
| $m_0,P_0$ | Initial state and uncertainty | Set according to initial task conditions; check startup transients |
| Gain scheme | Recursive gain or steady-state gain | Verify convergence, computational burden, and estimation differences |
| Output transformation | e.g., velocity integration, clipping | Clarify the distinction between actual control logic and the filter itself |

Model and training parameters are based on Malik et al. (2011, IEEE TNSRE, §II–III). The remaining checks in the table are engineering recommendations and do not provide universal default values detached from task conditions.

## Performance Evaluation and Quality Control

### Offline Decoding and Closed-Loop Control

| Evaluation target | Metrics and conventions |
| --- | --- |
| Continuous-state error | Root mean square error (RMSE); specify whether it is computed per axis or as a vector error |
| Trajectory consistency | Correlation coefficient; also report bias and amplitude error, as correlation alone cannot determine accuracy |
| Closed-loop control | Target acquisition time, success rate, path error, hold time; report task conditions such as target size and failure criteria |
| Computational cost | Per-step runtime and its distribution, timeout proportion; end-to-end latency should be measured separately |
| Model quality | Innovation mean, temporal correlation, and consistency between the error covariance and the actual error |

Research basis: Malik et al. (2011, IEEE TNSRE, §IV, Table III); Gilja et al. (2012, Nat Neurosci, Fig. 1 caption). Model-quality checks and complete latency measurements are recommendations based on the model assumptions.

For continuous state components $x_{k,j}$ in the same units, the RMSE for axis $j$ can be defined as:

$$
\mathrm{RMSE}_j=
\sqrt{\frac1M\sum_{k=1}^M(\hat x_{k,j}-x_{k,j})^2}.
$$

$M$ is the number of evaluation time steps. If the reference state is a system-constructed proxy for intention, it should be noted that the error is relative to the proxy labels rather than directly measured true intention.

### Data Independence and Real-Time Checks

The following are implementation quality-control recommendations:

- Partition data by trial, contiguous recording segment, or session; prohibit overlapping windows that cross training–test boundaries and prohibit using the test set to select features and parameters.
- Alignment, normalization, and covariance estimation must distinguish the training phase from the test phase. Features used for real-time decoding must not depend on signals not yet acquired at that time.
- For day-to-day use, test cross-day generalization separately; if recalibration is permitted, report the calibration duration, data volume, and update strategy.
- Highly correlated outputs of two filters on the same data and model indicate only output consistency and cannot replace error comparisons against an independent reference state.
- For closed-loop algorithms, report cursor gain, assistive control, target, and hold conditions together, to avoid attributing all effects of other system factors to the filter.

Related research background: Malik et al. (2011, IEEE TNSRE, §II-D, §IV–V); Gilja et al. (2012, Nat Neurosci, Fig. 1 caption).

## Relationship to Brain–Computer Interfaces

### Continuous Motor Control

An intracortical brain–computer interface (iBCI) can use neural activity to estimate two-dimensional movement velocity. For a cursor using velocity control, a simplified output conversion is:

$$
p_k=p_{k-1}+\Delta \hat v_k.
$$

$p_k$ is the cursor position and $\hat v_k$ is the decoded velocity; if $\Delta$ is in seconds and velocity is in cm/s, the displacement is in cm. This expression is a simple discrete integration; actual systems may additionally impose screen boundaries, gain, and control constraints. (Malik et al., 2011, IEEE TNSRE, §II-E)

In neural encoding models, firing rates are observations constructed from neural recordings; reference movement labels, estimated intention, and device output are variables at different levels. In open-loop motor imagery training, the training cursor trajectory can serve as a reference, but it is not equivalent to directly observing the participant's true intention. (Malik et al., 2011, IEEE TNSRE, §II-D)

### Closed-Loop Intention Recalibration

The recalibrated feedback intention-trained Kalman filter (ReFIT-KF) introduces assumptions about closed-loop control intention into the Kalman filter framework and changes how the decoder is trained. Gilja et al. (2012, Nat Neurosci) reported task-performance improvements in rhesus monkey cursor control relative to the velocity Kalman filter used in the study.

The performance evidence for ReFIT-KF involves training strategy and control-algorithm design and should not be interpreted as a general performance improvement arising from the mathematical recursion of the standard KF itself. Because the full methods text of that paper was not obtained in this round, its specific intention-label transformations and recalibration parameters are not listed as reproduction steps.

### Boundary with Point-Process Neural Decoding

Both point-process neural decoding and Kalman filter decoding can perform recursive estimation based on state-space models, but the standard KF discussed in this node uses a linear Gaussian neural observation model, whereas point-process neural decoding uses conditional intensities of discrete events or related event likelihoods. The distinction between the two lies mainly in the observation probability model and the posterior solution method, not in a simple division between "using spikes" and "not using spikes."

Basis: Wu et al. (2006, Neural Comput); Deng et al. (2015, Neural Comput). For the latter, only the abstract scope verified by retrieval in this round is used. Related node: [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Traditional Decoding and Continuous Estimation/Point-Process Neural Decoding|Point-Process Neural Decoding]] (already constructed; actual vault filename to be confirmed).

## Representative Studies and Reproduction Information

### Wu et al. (2006, Neural Comput): Population Decoding of Motor Cortex

- Subjects and data: Awake monkeys performing tasks, with chronic multielectrode arrays recording activity in the arm representation area of the primary motor cortex.
- Implementation: The relationship between multi-neuron firing rates and hand kinematics was approximated as a linear Gaussian model, combined with a linear Gaussian movement dynamics prior.
- Results: In the abstract, the authors report that offline hand-trajectory reconstruction outperformed previously reported results, and note that the algorithm can recursively compute the state and its uncertainty.
- Boundaries: This round verified the PubMed abstract and publication information but did not verify the paper's complete experimental tables, so animal numbers, time windows, error-improvement magnitudes, or specific control parameters are not listed; performance across all closed-loop tasks cannot be inferred from the abstract.
- Reproduction: The DOI and the authors' institutional archive link are provided at the end; data, code, and runtime environment have not been verified.

### Malik et al. (2011, IEEE TNSRE): Steady-State Filtering Efficiency on Human Data

- Subjects: Two participants with tetraplegia in the BrainGate pilot clinical trial.
- Data: Six sessions, of which four were open-loop motor imagery and two were closed-loop cursor control; the closed-loop data came from one of the participants.
- Implementation: Two-dimensional velocity state; 100 ms non-overlapping time windows; 20–29 units included per session.
- Evaluation: On the same neural data, the gain, velocity estimates, and algorithm runtime of the standard KF and the SSKF were compared offline.

| Metric | Reported in the study |
| --- | --- |
| Gain convergence to the authors' defined 95% steady-state level | $1.5\pm0.5$ s (mean ± standard deviation) |
| Correlation coefficient between the two velocity estimates | 0.98–0.99 (six sessions) |
| Velocity-estimate difference reduced below 0.5°/s | Within 5 s |
| Algorithm runtime ratio (KF time / SSKF time) | $7.0\pm0.9$ |

Source: original abstract, §II, §IV, Tables II–III. Velocity units are visual degrees per second. The above correlation coefficient compares the outputs of the two filters, not their correlation with true intention. The reported runtime efficiency does not equal an improvement in overall device latency; the offline output comparison of the two methods is also not equivalent to an independent randomized controlled closed-loop trial.

Reproduction basis: original Eqs. 1–12, §III-E, and Table II. The original analysis code was not obtained or run, and the numerical values were not independently reproduced.

### Gilja et al. (2012, Nat Neurosci): Closed-Loop Animal Validation of ReFIT-KF

- Subjects: Two rhesus monkeys implanted with motor-cortex electrode arrays.
- Task and controls: Center-out and return cursor movements; natural arm control, velocity Kalman filter control, and ReFIT-KF control were compared.
- Evaluation conditions: The Fig. 1 caption reports that the three control modes for each monkey were tested on four common experimental days; each monkey and each control mode included 545–659 movements, and the task required holding at the target for 500 ms.
- Results: The abstract reports that ReFIT-KF approximately halved target acquisition time and that repeatable high performance was observed across multi-year implantation periods in both monkeys.
- Boundaries: The results correspond to a specific closed-loop design and comparison protocol; each movement is not an independent animal sample. The Fig. 2 caption notes that decoders in the multi-year data were trained on the corresponding experimental day, which cannot be interpreted as a single fixed-parameter decoder operating for years without calibration.
- Reproduction: Verified the abstract and Fig. 1–2 captions; the full methods, raw data, and code have not been verified.

## Applicability Limits and Failure Conditions

| Condition | Possible impact and how to check |
| --- | --- |
| Insufficient linear Gaussian approximation | State-dependent variance, nonlinear tuning, or non-Gaussian observations may cause model mismatch; check residuals and independent test error |
| Dynamics model mismatch | Abrupt movement changes or stopping may produce inappropriate smoothing or prediction; analyze error by task phase |
| Nonstationary neural features | Channel loss, changes in firing statistics or encoding relationships may cause fixed-parameter mismatch; perform cross-session testing and recalibrate if needed |
| Mismatch between training labels and intention | Reference cursor velocity does not necessarily equal actual motor intention; clarify proxy-label construction and verify in closed loop |
| Ill-conditioned covariance estimates | Highly correlated features or insufficient training samples may cause numerical problems; check matrix rank, condition number, and regularization |
| Steady-state approximation not applicable | When the model changes, initialization is frequent, or the gain does not converge, the fixed gain may deviate from the recursive result |
| Computational or feedback latency | Filter update time is only part of total system latency; measure actual end-to-end time |

Basis: Wu et al. (2006, Neural Comput); Malik et al. (2011, IEEE TNSRE, §III–V); Gilja et al. (2012, Nat Neurosci). The matrix diagnostics, phase-wise analyses, and latency measurements in the table are engineering check recommendations. The studies included here support the technical feasibility of specific neural decoding and control tasks and are insufficient on their own to demonstrate long-term clinical functional benefit or general superiority over other algorithms.

## References

| Cited in text | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kalman, 1960, J Basic Eng) | Kalman RE. 1960. A New Approach to Linear Filtering and Prediction Problems | J Basic Eng, 82(1), 35–45 | [DOI](https://doi.org/10.1115/1.3662552) | Foundational theoretical paper | Verified publication information and abstract; supports the theoretical origin of linear optimal filtering; full text not verified page by page |
| (Wu et al., 2006, Neural Comput) | Wu W, Gao Y, Bienenstock E, Donoghue JP, Black MJ. 2006. Bayesian Population Decoding of Motor Cortical Activity Using a Kalman Filter | Neural Comput, 18(1), 80–118 | [DOI](https://doi.org/10.1162/089976606774841585); [PubMed](https://pubmed.ncbi.nlm.nih.gov/16354382/); [Author institutional archive](https://www.dam.brown.edu/people/elie/papers/Wu%20et%20al%20Neural%20Comp%202006.pdf) | Original neural decoding study | Verified PubMed abstract and publication information; the institutional archive link was retrieved, but the full text was not verified page by page |
| (Malik et al., 2011, IEEE TNSRE) | Malik WQ, Truccolo W, Brown EN, Hochberg LR. 2011. Efficient Decoding With Steady-State Kalman Filter in Neural Interface Systems | IEEE Trans Neural Syst Rehabil Eng, 19(1), 25–34; published online in 2010, volume/issue 2011 | [DOI](https://doi.org/10.1109/TNSRE.2010.2092443); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3044609/) | Original method and human-data study | Verified abstract, relevant main text in §II–V, and Tables I–III; supports the model, parameter fitting, and efficiency comparison on the specific data |
| (Gilja et al., 2012, Nat Neurosci) | Gilja V, Nuyujukian P, Chestek CA, et al. 2012. A High-Performance [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Neural Prosthesis\|Neural Prosthesis]] Enabled by Control Algorithm Design | Nat Neurosci, 15(12), 1752–1757 | [DOI](https://doi.org/10.1038/nn.3265); [PubMed](https://pubmed.ncbi.nlm.nih.gov/23160043/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638087/) | Original closed-loop animal study | Verified abstract and Fig. 1–2 captions; full-text access was restricted, and specific training formulas were not verified |
| (Särkkä & Svensson, 2023, Bayesian Filtering and Smoothing) | Särkkä S, Svensson L. 2023. Bayesian Filtering and Smoothing, 2nd ed. | Cambridge University Press, chs. 6, 12 | [Chapter 6](https://doi.org/10.1017/9781108917407.007); [Chapter 12 publication page](https://www.cambridge.org/core/books/abs/bayesian-filtering-and-smoothing/bayesian-smoothing-equations-and-exact-solutions/FD3F5FD058527CC5F102C2EE4455F841) | Professional textbook | Verified publisher chapter listing and Chapter 6 publication information; used only to distinguish the scope of filtering and smoothing, not as verification of specific formulas |
| (Deng et al., 2015, Neural Comput) | Deng X, Liu DF, Kay K, Frank LM, Eden UT. 2015. Clusterless Decoding of Position from Multiunit Activity Using a Marked Point Process Filter | Neural Comput | [PubMed](https://pubmed.ncbi.nlm.nih.gov/25973549/) | Original method study | Used to distinguish marked point-process observations from linear Gaussian observations; only the abstract was used to support this scope |
