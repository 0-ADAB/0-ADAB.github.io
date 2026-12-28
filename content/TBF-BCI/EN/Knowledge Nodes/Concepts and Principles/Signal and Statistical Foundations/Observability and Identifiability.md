---
publish: true
aliases:
  - Observability
  - Identifiability
  - Structural identifiability
  - Practical identifiability
title: Observability and Identifiability
description: Theoretical properties of whether internal states of a dynamical system and unknown model parameters can be determined from specified input–output information, covering linear rank conditions, structural and practical identifiability, inverse problems, and neural state estimation.
created: 2026-12-18T17:42:12.005Z
---

# Observability and Identifiability

> **One-sentence definition:** Observability describes whether, under a specified dynamical model and known inputs, the output history can distinguish the system's internal states; identifiability describes whether unknown parameters or model objects can be uniquely determined by the allowed observation distribution or input–output relationship; both depend on the model, the observations, and the experimental conditions (MathWorks, R2026b, obsv; Villaverde et al., 2016, PLoS Comput. Biol.).

## Quick Understanding

BCIs cannot directly measure "movement intention" or all neural activity; they can only acquire observables such as electric potentials, magnetic fields, spike counts, and blood-flow changes. If two different internal states of a dynamical model necessarily yield different output histories, then under ideal conditions there is a chance to recover the state from measurements; if they always produce the same output, the two cannot be distinguished from these observations alone.

Even if internal states can be estimated, it does not follow that all parameters describing neural dynamics can be determined independently. For example, if an observation depends only on the product of two unknown parameters, then no matter how precise the data, without other constraints one may be able to determine only the product and not each parameter separately. This is a different problem from insufficient computational resources or an optimization algorithm that has not converged.

EEG source imaging is an important example: different intracranial source distributions can produce the same scalp potentials, so constraints or priors must be introduced to select an estimate. Good fit or decoding accuracy does not mean that the true physiological mechanism is uniquely knowable (Michel & Brunet, 2019, Front. Neurol.).

## Conceptual Definitions and Boundaries

| Concept | Object of the question | Should not be confused with |
| --- | --- | --- |
| Observability | Internal states or initial states under a known model | Whether a single state can be measured directly. |
| Structural identifiability | Parameter uniqueness under ideal noise-free information | Whether finite-data fitting is exact. |
| Practical identifiability | Whether parameters can be determined with sufficient precision under finite, noisy observations | Structural uniqueness itself. |
| Detectability | Whether all unobservable state modes have suitable asymptotic stability | All states being recoverable. |
| Controllability | Whether inputs can drive the system state to a desired state | Whether the state can be known from the output. |
| Estimability / estimation accuracy | Actual inference quality given the model, noise, and estimator | Whether there is a unique answer in structure. |
| Static inverse problem | Inferring unknown sources or parameters from observations | Necessarily equivalent to a dynamical-system observability criterion. |

Basis: (MathWorks, R2026b, obsv; MathWorks, R2026b, gram; Villaverde et al., 2016, PLoS Comput. Biol.; Michel & Brunet, 2019, Front. Neurol.).

In this article, states are the variables a model uses to describe system evolution and do not necessarily correspond one-to-one to individual neurons or true physiological variables. Parameters are unknown quantities that the model treats as fixed or as having a specified form of evolution. Identifiability in general statistics also covers probabilistic models, latent variables, and causal targets; this article centers on state-space models and the statistical identification foundations needed for BCI, without developing the full theory of causal identification.

## Core Principles and Key Properties

### States, Inputs, Outputs, and Parameters

A general discrete-time model is written as:

$$
x_{k+1}=f_\theta(x_k,u_k)+w_k,\qquad
y_k=g_\theta(x_k,u_k)+v_k.
$$

$x_k\in\mathbb R^n$ is the state, $u_k\in\mathbb R^r$ is the input, $y_k\in\mathbb R^m$ is the observed output, $\theta\in\mathbb R^q$ are model parameters, and $w_k,v_k$ represent process and measurement noise. The units of each component depend on its physical definition; one must not assume that different state components share the same unit. Noise-free structural analysis usually sets the noise terms to zero; statistical estimation must retain their probability model.

One must distinguish known inputs to the system, unknown external disturbances, and decoder outputs. In BCI, visual cues, movement goals, and actuator feedback may be known inputs or experimental conditions; unmeasured muscle activity, attentional state, and the like may enter the model as unknown factors. Mistaking an unknown input for a known one changes the observability problem itself.

### Observability Matrix of Linear Time-Invariant Systems

Consider a real-valued discrete-time LTI system (noise-free, matrices known):

$$
x_{k+1}=Ax_k+Bu_k,\qquad y_k=Cx_k+Du_k.
$$

$A$ is the $n\times n$ state transition matrix, $B$ is the $n\times r$ input matrix, $C$ is the $m\times n$ observation matrix, and $D$ is the $m\times r$ direct feedthrough matrix. The response produced by the known input can be subtracted from the output sequence. Let $\tilde y_k$ be the output after subtracting this response; then:

$$
\tilde y_k=CA^kx_0.
$$

Stacking the outputs for $k=0,\ldots,N-1$ into $Y_N$:

$$
Y_N=\mathcal O_Nx_0,\qquad
\mathcal O_N=
\begin{bmatrix}
C\\CA\\CA^2\\\vdots\\CA^{N-1}
\end{bmatrix}.
$$

$\mathcal O_N$ is the $mN\times n$ finite-horizon observability matrix. For a known finite-dimensional LTI model, when

$$
\operatorname{rank}(\mathcal O_n)=n
$$

holds, any initial state of the system can be uniquely determined from a finite output history; conversely, there exists a nonzero state difference $\delta x$ that gives the same output history. The Cayley–Hamilton theorem guarantees that for a fixed LTI system one does not need arbitrarily higher matrix powers to add new independent directions. For a continuous-time LTI system $\dot x=Ax+Bu,\ y=Cx+Du$, the same matrix rank condition applies, but $A$ is the continuous-time generator matrix and has different dimensions from the discrete-time $A$ (MathWorks, R2026b, obsv).

### Ideal Example: Number of Sensors Need Not Equal State Dimension

Consider a discrete position–velocity model with no input:

$$
A=\begin{bmatrix}1&T_s\\0&1\end{bmatrix},\quad
C=\begin{bmatrix}1&0\end{bmatrix}.
$$

$T_s>0$ is the sampling interval (s); the state is position and velocity, and the output measures only position. Then:

$$
\mathcal O_2=\begin{bmatrix}1&0\\1&T_s\end{bmatrix},
\quad\det\mathcal O_2=T_s\ne0.
$$

With only one output measured, position and constant velocity can still be inferred from two noise-free position observations. If $A$ is changed to the identity matrix while $C$ is unchanged, the second state does not affect any position observation, the rank drops to 1, and the system is no longer completely observable. This example is a mathematical substitution into the rank criterion, not a measured result from a human movement model.

If the two position measurements each have noise of independent variance $\sigma^2$, the noise variance of the differenced velocity estimate is $2\sigma^2/T_s^2$. This further shows that theoretical observability does not equal high practical estimation accuracy: even if the rank is always 2, the time interval and noise can still substantially change estimation uncertainty.

### Gramians and Weakly Observable Directions

For a discrete-time LTI system, the finite-horizon observability Gramian is:

$$
W_o(N)=\sum_{k=0}^{N-1}(A^k)^\top C^\top C A^k
=\mathcal O_N^\top\mathcal O_N.
$$

For any initial state difference $\delta x$:

$$
\delta x^\top W_o(N)\delta x
=\sum_{k=0}^{N-1}\|CA^k\delta x\|_2^2.
$$

This quadratic form quantifies the squared output over the observation history due to an input-free state difference. $W_o(N)$ is positive definite if and only if $\mathcal O_N$ has full column rank. The continuous-time finite-interval counterpart is:

$$
W_o(T)=\int_0^T e^{A^\top t}C^\top Ce^{At}dt.
$$

The common finite definition of the infinite-horizon Gramian requires corresponding stability conditions; one cannot unconditionally replace the upper limit of the finite-horizon integral with infinity (MathWorks, R2026b, gram).

Under measured noise, a smallest singular value close to zero means that some state directions, though structurally observable, have very little effect on the output and may therefore be hard to recover. For additive measurement noise that is independent and identically distributed with positive definite covariance $R$, one may consider the noise-weighted matrix $\sum_k(A^k)^\top C^\top R^{-1}CA^k$. If there is process noise or cross-time correlation, weights consistent with the overall observation-error model must be used.

Singular values and condition numbers depend on state coordinates, units, output scaling, and time range. Before directly comparing these quantities across systems, the normalization scheme should be made explicit. Adding channels does not necessarily add independent observation directions; channels that repeat the same information may add redundancy but cannot remove a structural null space.

### Sampling, Unknown Inputs, and Detectability

Under ideal zero-order-hold sampling, the discrete state transition of a continuous system is $A_d=e^{A_cT_s}$. Observability of the continuous system does not guarantee that discrete observability is preserved for every sampling interval. For example, if an ideal two-dimensional rotating system is sampled once per full period, the discrete transition is the identity matrix; if only one projection is measured, the other state direction may be unobservable. This is a mathematical counterexample relating sampling to matrix rank.

Detectability is weaker than complete observability: for a discrete-time LTI system, the model is detectable if all unobservable modes are asymptotically stable; in continuous time the corresponding unobservable modes have strictly negative real parts. It allows states that cannot be recovered from the output, but those modes decay under suitable model assumptions. One cannot conclude from this that all physiological states have been accurately estimated.

If inputs are unknown, parameters vary, or the observation function is not fixed, the rank condition for fixed $A,C$ alone is insufficient to prove that these newly added unknown objects are recoverable; the problem definition must be changed or an appropriate extended analysis used (MathWorks, R2026b, obsv; Villaverde et al., 2016, PLoS Comput. Biol.).

### Identifiability of Statistical Models

Let $\{P_\theta:\theta\in\Theta\}$ be a probability model for the observed data. If:

$$
P_{\theta_1}=P_{\theta_2}\Rightarrow\theta_1=\theta_2,
$$

then the parameterized model is globally identifiable. Here equality means the full observation distributions are the same, not that some data-fitting error happens to coincide. For deterministic dynamics, one can correspondingly compare output functions under given allowed inputs and initial conditions.

Local identifiability requires that near a given parameter there be no other indistinguishable parameter; global identifiability must also rule out distant equivalent solutions. Ordinary discrete symmetries may give a parameter several isolated equivalent values. For example, when the parameter space is the real line and the output depends only on $\theta^2$, parameters can be distinguished locally near a nonzero parameter, but $\theta$ and $-\theta$ cannot be distinguished globally.

Some models can identify only parameter combinations. If $y=\theta_1\theta_2u$, then even with known input $u$ and noise-free measurements, the two unknown parameters still cannot in general be recovered separately; the transformation $(\theta_1,\theta_2)\mapsto(a\theta_1,\theta_2/a)$ ($a\ne0$) leaves the output unchanged. Reparameterizing as $\beta=\theta_1\theta_2$ may yield an identifiable object, but does not mean that the original parameters are individually determined (Villaverde et al., 2016, PLoS Comput. Biol.).

### Nonlinear Models and Augmented States

For a smooth continuous-time system with no external input:

$$
\dot x=f(x,\theta),\qquad y=g(x,\theta),
$$

the Lie derivative of the output function along the state flow is:

$$
L_f g=\frac{\partial g}{\partial x}f(x,\theta).
$$

Higher-order Lie derivatives are generated by recursive differentiation. By examining the Jacobians of $g,L_fg,L_f^2g,\ldots$ with respect to the state, one can form a nonlinear local-observability rank analysis. Under suitable smoothness, analysis point, and model conditions, sufficient full rank provides a sufficient condition for local observability, but does not in general guarantee global uniqueness.

If the unknown parameters are constant, one may introduce the augmented state $z=(x^\top,\theta^\top)^\top$ and set $\dot\theta=0$, then perform a joint observability/identifiability analysis on the augmented output and dynamics. Villaverde et al. (2016, PLoS Comput. Biol.) use such a Lie-derivative rank framework to handle nonlinear systems-biology models. Parameter variation, unknown inputs, special initial conditions, or computational truncation may all change the scope of validity of the conclusions.

### Practical Identifiability and Local Sensitivity

Let the deterministic predicted outputs under a particular experimental condition be stacked as $\mu(\theta)$, and let the measurement model be $Y=\mu(\theta)+\epsilon$, where $\epsilon$ is Gaussian noise with zero mean, parameter-independent positive definite covariance $\Sigma$. Define the sensitivity matrix:

$$
J(\theta)=\frac{\partial\mu(\theta)}{\partial\theta^\top}.
$$

Under this model, the Fisher information matrix is:

$$
\mathcal I(\theta)=J(\theta)^\top\Sigma^{-1}J(\theta).
$$

When the sensitivity columns are linearly dependent or nearly dependent, the observations carry insufficient information about some parameter combinations. Under regularity conditions, the covariance of unbiased estimators is bounded below by the Cramér–Rao bound; however, this conclusion requires the corresponding regularity and an invertible information matrix and does not apply to arbitrary biased estimators, boundary parameters, or structurally unidentifiable models.

Increasing the experiment duration, varying known inputs, or adding different observation types may improve the practical information content; structural symmetries that leave the output unchanged under all allowed experiments cannot be eliminated by merely repeating the same kind of data. Full rank of the local Fisher information also cannot rule out globally equivalent parameters far away. For the distinction between structural and practical identifiability see Villaverde et al. (2016, PLoS Comput. Biol.).

### Neural Inverse Problems and Latent Coordinate Equivalence

The scalp EEG linear forward model can be summarized as:

$$
y=L s+\epsilon,
$$

where $s$ are parameters of the chosen source space and $L$ is the lead-field matrix. If $\ker L$ is nontrivial, then for any $\delta s\in\ker L$, $s$ and $s+\delta s$ produce identical ideal observations. Regularization, source sparsity, anatomical constraints, and temporal dynamics can shrink the set of admissible solutions, but obtaining a unique regularized solution does not mean that the original observations have eliminated all equivalent sources (Michel & Brunet, 2019, Front. Neurol.).

In addition, if a linear latent-state model undergoes the invertible coordinate transformation $z=Tx$, the matrices become $A'=TAT^{-1}$, $B'=TB$, and $C'=CT^{-1}$, and the same input–output behavior can be preserved. Axis orientations, coordinate scales, or rotations in latent space are not necessarily uniquely determined by the data. A decoder may accurately predict task variables, but its internal representation cannot be directly named a specific neural mechanism without additional physiological evidence.

## Relationship to Brain–Computer Interfaces

| BCI scenario | Significance of observability/identifiability | Necessary boundaries |
| --- | --- | --- |
| Continuous movement decoding | Estimating model states such as position and velocity from neural recordings | Kinematic states are different from all neural states. |
| EEG/MEG source imaging | Clarifying the constraints the sensors impose on source space and the null space | Estimates depend on head models, reference, and priors. |
| Latent neural dynamics | Constructing low-dimensional dynamical states from multichannel time series | Equivalent transformations of latent coordinates usually exist. |
| Closed-loop neuromodulation | Determining whether a chosen pathological state can be supported for estimation by the feedback signal | Sensing a biomarker does not mean all disease mechanisms are identifiable. |
| Decoder calibration | Determining whether finite data support independent estimation of multiple parameters | High fitting accuracy does not guarantee cross-session validity. |

BCI system design does not require recovering all brain states; it requires specifying task-relevant targets, measured information, dynamical assumptions, and permissible uncertainty. Even if the full state is unobservable, some state function or task class may still be estimable. Conversely, when complex models are used to infer unmeasured states, one should examine which conclusions are supported by the data and which come from strong priors or model constraints.

## Key Studies and Evidence

### Structural Identifiability of Dynamical Systems

Villaverde, Barreiro, and Papachristodoulou (2016, PLoS Comput. Biol.) augment the parameters as constant dynamic states, construct a generalized observability–identifiability matrix, and discuss local rank, parameter combinations, computational complexity, and some analyses in systems-biology models. The original explicitly distinguishes structural identifiability from practical unidentifiability caused by noise and data volume (relevant sections and Equation 7). This is a theoretical and computational study supporting an analytical framework, not evidence of human BCI decoding performance.

### Motor Decoding from Cortical Neural Populations

Wu et al. (Wu et al., 2006, Neural Comput.) used chronic microelectrode arrays in awake monkey primary motor cortex, taking firing rates of multiple neurons as observations and hand kinematics as the inferred object, to study Kalman decoding that combines a linear Gaussian likelihood with a dynamic prior. The abstract reports improved offline trajectory reconstruction and notes that the probabilistic model can provide real-time estimates and uncertainty.

This study demonstrates the value of using output history and dynamical priors to estimate movement states; it does not thereby prove whole-brain observability, nor does it extend offline comparison results to human clinical benefit. Only the abstract was verified here; no sample counts or error values are supplied.

### Non-uniqueness of EEG Source Imaging

Michel and Brunet (2019, Front. Neurol.), in a review of source imaging, state explicitly that different source distributions can produce the same scalp potentials, so inverse solutions depend on mathematical, anatomical, and physiological priors. The review discusses estimators such as minimum norm and the basis for external validation. It supports observational non-uniqueness as a boundary on interpretation, rather than implying that all EEG targets are inestimable.

## Applicability Limits and Uncertainties

- Observability and identifiability are properties of a specified model and experimental condition, not fixed labels of a sensor or biological system apart from a model.
- Full-rank criteria do not imply low estimation error; model error, condition number, noise, sampling, and unmeasured disturbances still affect practical performance.
- Nonlinear local rank conditions cannot in general prove global uniqueness; special parameter values and initial states can also change the conclusion.
- Regularization or priors can produce stable estimates, but do not automatically provide independent identification evidence from the observed data.
- Stable parameter fitting, accurate prediction, correct mechanistic explanation, and effective intervention are distinct claims that require separate validation.
- High values of ordinary correlation, coherence, or mutual information cannot directly prove state observability, parameter identifiability, or causal identifiability.
- The model structure, state dimension, and input availability of real neural systems can often only be approximately determined; one cannot directly generalize the rank of a simplified model to the entire brain.

Basis: (Villaverde et al., 2016, PLoS Comput. Biol.; MathWorks, R2026b, obsv; Michel & Brunet, 2019, Front. Neurol.).

## Related Nodes

Information entropy and mutual information: statistical dependence and information constraints; bias–variance trade-off: finite-sample estimation and regularization; covariate shift and concept drift: changes in models and observation distributions. Formal node paths for independent topics such as state-space models, Kalman filtering, neural source imaging, and controllability await verification across the whole vault.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| MathWorks, R2026b, obsv | MathWorks. Observability of state-space model | Control System Toolbox, R2026b | https://www.mathworks.com/help/control/ref/statespacemodel.obsv.html | Official technical documentation; text verified | Observability matrix and full-rank criterion for linear time-invariant state-space models; not human evidence. |
| MathWorks, R2026b, gram | MathWorks. Controllability and observability Gramians | Control System Toolbox, R2026b | https://www.mathworks.com/help/control/ref/statespacemodel.gram.html | Official technical documentation; text verified | Continuous/discrete Gramians and positive definiteness; stability conditions for infinite-horizon definitions. |
| Villaverde et al., 2016, PLoS Comput. Biol. | Villaverde AF, Barreiro A, Papachristodoulou A. Structural Identifiability of Dynamic Systems Biology Models | 12(10):e1005153 | https://doi.org/10.1371/journal.pcbi.1005153 | Original theoretical and computational study; text verified | Structural versus practical identifiability, augmented states, local rank conditions; not a BCI clinical study. |
| Michel & Brunet, 2019, Front. Neurol. | Michel CM, Brunet D. EEG Source Imaging: A Practical Review of the Analysis Steps | 10:325 | https://doi.org/10.3389/fneur.2019.00325 | Professional review; text verified | Non-uniqueness of the EEG inverse problem, priors, and regularization; estimates depend on assumptions. |
| Wu et al., 2006, Neural Comput. | Wu W, Gao Y, Bienenstock E, Donoghue JP, Black MJ. Bayesian population decoding of motor cortical activity using a Kalman filter | 18(1):80–118 | https://doi.org/10.1162/089976606774841585 | Original methodological study with animal data; abstract verified | Kinematic state-space decoding, offline trajectory reconstruction, and uncertainty; no proof of whole-brain state observability. |
