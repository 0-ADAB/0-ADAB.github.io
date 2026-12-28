---
publish: true
aliases:
  - Cross-session feature alignment
  - Cross-session data alignment
  - Inter-session alignment
  - Across-day neural alignment
  - Cross-day feature alignment
title: Cross-Session Feature Alignment
description: Statistical and spatial drift of feature coordinates across different recording sessions of the same user, Euclidean and Riemannian covariance alignment, Procrustes, tangent space, CCA, neural manifold and latent dynamics alignment, and prospective validation.
created: 2026-12-19T06:26:15.021Z
---

# Cross-Session Feature Alignment

> **One-sentence introduction:** Cross-session feature alignment maps the neural features of a new session into a coordinate system compatible with a historical decoder by estimating statistical, spatial, or latent-representation transformations between different recording sessions, so as to reduce the impact of recording instability on decoding (Zanini et al., 2018, IEEE Trans Biomed Eng; Degenhart et al., 2020, Nat Biomed Eng).

## Quick Understanding

When the same user performs the same task on different days or after remounting the sensor, the recorded neural activity may have different baselines, power, covariance, spatial distribution, or unit tuning. When a historical decoder is reused directly, the numerical coordinates of the features may already be mismatched, even though part of the task-related neural structure remains stable. Feature alignment attempts to estimate such changes and map different recordings into a common space so that the original classifier or control mapping can continue to work.

EEG alignment often exploits channel covariance and its geometric structure, whereas intracortical recordings can exploit low-dimensional manifolds and dynamics of population activity. The mathematical assumptions of the two classes of methods differ. Successful alignment does not mean that the original neurons have been recovered, nor that genuine physiological changes have been eliminated. Only when discriminative or control information is still preserved in an independent target task can the representation be confirmed to have practical reuse value (He & Wu, 2020, IEEE Trans Biomed Eng; Gallego et al., 2020, Nat Neurosci).

## Method Objectives and Applicability

### Objects, Inputs, and Outputs

- Object: the neural representations of the same user across different recording sessions. The main evidence comes from EEG-BCI and intracortical neural population recordings (iBCI); some original methods also study cross-subject cases, and cross-individual results cannot automatically be treated as cross-session validation.
- Input: historical reference-session data or reference feature statistics, new-session neural recordings, channel and feature identity, sampling rate, and preprocessing information; as needed, synchronization events, class anchors, behavioral trajectories, stable electrodes, or a latent dynamics model.
- Output: aligned waveforms/features/latent variables of the new session, session-specific transforms and reference statistics, effective rank after alignment, a compatible decoder, real-task evaluation, and update records.
- Objective: to reduce inter-session differences in recording coordinates while preserving genuine task-related changes, with minimal refitting of the decoder and labeled acquisition.
- Boundary: this node does not define every domain-adaptation method as feature alignment; sample reweighting, end-to-end fine-tuning, and label-space transfer belong to the more general category of transfer learning. Updating only the output gain, decision boundary, or behavioral mapping does not necessarily involve feature alignment.

### 1. Levels of Session Drift

| Level | Possible change | Alignment mechanism to consider |
| --- | --- | --- |
| Sensor identity and geometry | EEG electrode position, head position, and reference change; iBCI active units change | Check geometry and identity, common channels, source space, or latent observation mapping |
| Baseline and scale | Amplification gain, neural firing rate baseline, power drift | Centering, scale, or low-dimensional mean correction |
| Spatial mixing | Electrode spatial distribution, tissue and contact changes | Covariance whitening, affine alignment, spatial transform |
| Representation rotation | Per-session independent PCA/FA produces different latent coordinates | Procrustes, CCA, common subspace |
| Dynamics and behavior distribution | Fatigue, training, different movement speeds and class proportions | Conditional alignment, temporal model, or recalibration; not all of it can be assumed to be noise |
| Hardware failure | Clipping, disconnection, severe bad channels | Quality control first; alignment cannot recover unmeasured signals |

Zanini et al. noted that physiological, environmental, and instrumental changes in EEG affect cross-session classification; Degenhart et al. studied stabilization of low-dimensional neural representations when intracortical recordings change abruptly (Zanini et al., 2018, IEEE Trans Biomed Eng; Degenhart et al., 2020, Nat Biomed Eng).

### 2. Anchors Required for Alignment

- Unlabeled statistical anchors: overall session mean, covariance, or resting baseline.
- Labeled anchors: the same movement class, ERP condition, stimulus template, paired behavioral trajectories.
- Sensor anchors: spatial geometry, electrodes or observation channels reliable across sessions.
- Dynamics anchors: a trained low-dimensional neural dynamic and its statistical constraints.

Being unlabeled does not mean being anchor-free. If two sessions have only the same marginal distribution but the classes are completely swapped, the correct rotation cannot be determined from marginal statistics alone; for a related theoretical counterexample see (Zhao et al., 2019, ICML). Alignment requires additional constraints from the task, physics, or statistical structure.

## Basic Principles

### 1. Cross-Session Observation Model and Coordinate Ambiguity

Let $X_{s,i}\in\mathbb R^{C_s\times T_i}$ be the $i$-th trial of session $s$, with $C_s$ channels and $T_i$ sample points. A simplified observation model can be written as:

$$
X_{s,i}=A_s Z_{s,i}+b_s\mathbf1^\top+E_{s,i},
$$

where $Z_{s,i}$ is the latent neural representation, $A_s$ the session-specific observation mapping, $b_s$ the baseline, and $E_{s,i}$ the noise. This equation is a general model for explaining alignment and does not imply that EEG sources or cortical neurons can always be described by a fixed linear matrix. $A_s$ depends on the definition of input and output units; if it is a normalized feature mapping it can be dimensionless.

In the simplest case of no noise, equal dimensions and full rank, and a stable latent task relationship,

$$
X_{\rm ref}-b_{\rm ref}\mathbf1^\top
=A_{\rm ref}A_s^{-1}(X_s-b_s\mathbf1^\top).
$$

If $A_s$ is not square, loses rank, signals are missing, or $Z_s$ itself changes, a unique inverse transform cannot be guaranteed. Unlabeled estimation also has a coordinate ambiguity: for an invertible matrix $M$, $A_s Z_s=(A_s M^{-1})(M Z_s)$, and the same observation cannot distinguish these parameterizations. The rotation, scale, and permutation of the latent representation need additional information to be determined.

### 2. Vector-Level Centering and Scale Alignment

If feature vectors $z_{s,i}\in\mathbb R^d$ have been obtained, one can use the session reference mean $\mu_s$ and per-dimension scales $\sigma_{s,j}>0$:

$$
\tilde z_{s,i}=D_s^{-1}(z_{s,i}-\mu_s),
\quad D_s=\operatorname{diag}(\sigma_{s,1},\ldots,\sigma_{s,d}).
$$

To map back to the original feature coordinates of the reference session, use $\hat z_{s,i}=D_0\tilde z_{s,i}+\mu_0$. Robust scales can be estimated with the median and MAD/IQR, but outlier handling and zero-scale protection must be defined. Such operations only correct translation and scale of independent coordinates and do not change the correlation structure. If the baseline co-varies with the label or class proportions differ, the overall mean may no longer be a pure drift estimate.

Let the vector-feature covariances be $C_s,C_0$. Under positive definiteness and equal dimensionality, one whitening–coloring affine alignment is

$$
\hat z_{s,i}=C_0^{1/2}C_s^{-1/2}(z_{s,i}-\mu_s)+\mu_0 .
$$

The symmetric square root is computed by eigendecomposition; this linear transform satisfies $\operatorname{Cov}(\hat z)=C_0$, provided the estimated covariance matches the actually transformed data and there is no other regularization. In general an arbitrary orthogonal matrix $O$ can be inserted:

$$
W=C_0^{1/2}O C_s^{-1/2},\qquad WC_sW^\top=C_0.
$$

Therefore second-order statistic matching cannot uniquely identify the actual physical mapping. This is a general algebraic relation of covariance alignment, not the complete algorithm of a specific paper. One should test whether task structure is still preserved; marginal invariance does not guarantee that the conditional label relationship is unchanged (Zhao et al., 2019, ICML).

### 3. EEG Euclidean Alignment (EA)

#### Trials and Reference Matrix

Assuming channel identity, reference, and units are consistent, let $X_i$ be a $C\times T_i$ EEG trial from a session, with time-centering defined as

$$
X_i^c=X_i-\frac{X_i\mathbf1}{T_i}\mathbf1^\top,\qquad
C_i=\frac{X_i^c(X_i^c)^\top}{T_i-1}.
$$

The unit of $C_i$ is V² or μV² depending on the input voltage unit. The core of EA is to use the arithmetic mean of the trial second-order matrices as the reference:

$$
R_s=\frac1{n_s}\sum_{i=1}^{n_s} C_{s,i}.
$$

This article uses the centered sample covariance for illustration. Original EA is often written as the arithmetic mean of trial $X_iX_i^\top$; when trial lengths are equal and already centered, dividing by the same time length only changes a common scale, but it affects output units and parameters, and when lengths differ it can even change trial weights. Reproduction must fix the same convention (He & Wu, 2020, IEEE Trans Biomed Eng).

If $R_s$ is symmetric positive definite with eigendecomposition $U\Lambda U^\top$, then

$$
R_s^{-1/2}=U\operatorname{diag}(\lambda_j^{-1/2})U^\top,\qquad
\tilde X_{s,i}=R_s^{-1/2}X_{s,i}^c.
$$

By the covariance property of linear transforms,

$$
\tilde C_{s,i}=R_s^{-1/2}C_{s,i}R_s^{-1/2},\qquad
\frac1{n_s}\sum_i\tilde C_{s,i}=I_C .
$$

The above equality holds without regularization, with the same reference samples, and under the same covariance definition. If test trials are used while the reference statistics come from a separate calibration block, the test average covariance is generally not $I$. This is generalization rather than an error.

#### Numerical and Physical Interpretation

$R_s^{-1/2}$ has the dimension of inverse voltage; under the above covariance convention, $\tilde X$ is a normalized representation, and the aligned values cannot be labeled directly as μV. EA applies a common spatial transform to all time points and preserves the time-sampling structure, but the channels are already linear combinations of the original sensors and cannot be interpreted directly as local potentials at the original electrodes. Features such as ERP amplitude, scalp maps, and source localization require the original space or a corresponding inverse transform plus a forward model.

If there is rank loss due to average reference, bad-channel interpolation, or spatial projection, $R_s$ may be singular. One can operate in a common effective-rank subspace, or use

$$
R_{s,\alpha}=(1-\alpha)R_s+\alpha
\frac{\operatorname{tr}(R_s)}{C}I_C,\quad 0<\alpha\le1 .
$$

$\operatorname{tr}(R_s)>0$ is required. In this case $R_{s,\alpha}^{-1/2}R_sR_{s,\alpha}^{-1/2}$ is generally not equal to $I$, so one cannot still claim exact whitening. The eigenvalue floor and the numerical threshold for the inverse square root must be defined in the same unit and relative scale. Shrinkage improves invertibility but does not restore missing directions.

EA is applicable to subsequent conventional signal processing and classifiers; the original paper compared its transfer effect in offline and simulated online experiments on MI and ERP; Wu's later review specifically revisits EA applications (He & Wu, 2020, IEEE Trans Biomed Eng; Wu, 2025, J Neural Eng).

### 4. Riemannian Covariance Space and Recentering

#### SPD Representation and Distance

If each trial is represented by a symmetric positive definite (SPD) matrix $C_i\in\mathcal S_{++}^C$, the natural geometry of covariance need not be the same as treating all matrix elements Euclidean-wise. The affine-invariant Riemannian metric (AIRM) is often written as

$$
d_R(C_1,C_2)=
\|\log(C_1^{-1/2}C_2C_1^{-1/2})\|_F
=\left[\sum_j\log^2\lambda_j\right]^{1/2},
$$

where $\lambda_j$ are the positive eigenvalues of the relative matrix. The matrix logarithm is not an element-wise logarithm; positive definiteness and compatible dimensions are required. If the two matrices share the same unit, the relative matrix is dimensionless. This distance is invariant under a common invertible congruence transform:

$$
d_R(AC_1A^\top,AC_2A^\top)=d_R(C_1,C_2).
$$

AIRM is not equal to the log-Euclidean distance $\|\log C_1-\log C_2\|_F$. The latter has a different definition and mean; practical software should record which metric is used (Zanini et al., 2018, IEEE Trans Biomed Eng; Bleuzé et al., 2022, Front Hum Neurosci).

#### Riemannian Mean and Session Alignment

Under AIRM, define the session reference $G_s$ as the Fréchet mean:

$$
G_s=\arg\min_{G\in\mathcal S_{++}^C}
\frac1{n_s}\sum_i d_R^2(G,C_{s,i}).
$$

A common iterative idea is

$$
L_k=\frac1n\sum_i\log(G_k^{-1/2}C_iG_k^{-1/2}),
$$

$$
G_{k+1}=G_k^{1/2}\exp(\eta_k L_k)G_k^{1/2}.
$$

$\eta_k>0$ is a numerical step size; the convergence criterion and initialization depend on the implementation; the matrix exponential keeps the iterate SPD. This equation is a general expression of the AIRM geometric-mean iteration, not the exact code of a particular software. If the optimality condition for $G_s$ is satisfied, then $L=0$ (in the corresponding coordinates). For each session use

$$
\tilde C_{s,i}=G_s^{-1/2}C_{s,i}G_s^{-1/2},
$$

whose AIRM Fréchet mean becomes $I$, while the arithmetic mean need not be $I$. One can also map to a common target reference $G_0$:

$$
C'_{s,i}=G_0^{1/2}\tilde C_{s,i}G_0^{1/2}.
$$

Zanini et al. addressed cross-session and cross-subject problems with EEG spatial covariance and affine transforms, using a minimum-distance mean and a Riemannian probabilistic classifier, and verified improvements on two BCI datasets (Zanini et al., 2018, IEEE Trans Biomed Eng).

#### Difference Between EA and Riemannian Alignment

| Aspect | EA | AIRM-based Riemannian recentering |
| --- | --- | --- |
| Main object of operation | EEG trial matrices | SPD covariance matrices |
| Session reference | Arithmetic mean second-order matrix | AIRM Fréchet mean or specified reference |
| Target center | Arithmetic mean is $I$ (same fitted samples) | Riemannian mean is $I$ (same fitted samples) |
| Subsequent processing | Time-domain features, CSP, neural networks, etc. | MDM, tangent-space classification, etc., and derived waveform transforms |
| Computation | One reference inverse square root | Geometric mean usually requires iteration |
| Common limitation | Common sensor space, rank, reference representativeness, marginal alignment ambiguity | Same as left; single-trial SPD must also be guaranteed |

When all covariances are identical, the two references coincide; in general they are not equivalent. Both methods can be unsupervised, but the amount of target data used may differ; one cannot judge whether zero target data is needed solely from the algorithm name.

### 5. Riemannian Procrustes Analysis (RPA)

RPA extends covariance cross-domain alignment to recentering, dispersion matching, and rotation, so that class structure becomes more consistent (Rodrigues et al., 2019, IEEE Trans Biomed Eng; Bleuzé et al., 2022, Front Hum Neurosci).

#### Step One: Center

First obtain $\tilde C_{s,i}$ for each session so that the chosen reference center is $I$. The center reference can be based on task or other anchor statistics according to the actual protocol, and the specific implementation should be saved.

#### Step Two: Scale (dispersion)

Define the centered mean squared Riemannian distance:

$$
D_s=\frac1{n_s}\sum_i d_R^2(I,\tilde C_{s,i}).
$$

If $D_s>0$, to make the new mean squared dispersion equal to $D_*$, one matrix-power form is

$$
\bar C_{s,i}=\tilde C_{s,i}^{a_s}
=\exp(a_s\log\tilde C_{s,i}),
\quad a_s=\sqrt{D_*/D_s}.
$$

Thus $d_R(I,\bar C)=a_s d_R(I,\tilde C)$. $a_s$ is dimensionless. If the mean distance is used instead of the mean squared distance, the formula for the scale factor differs; the two conventions must not be mixed. $D_s=0$ means all samples are at the center and class structure cannot be recovered by scaling. The matrix power can change inter-sample distances; matching dispersion is not a strictly isometric transform.

#### Step Three: Rotation

Let $M_{s,k}$ and $M_{0,k}$ be the SPD prototypes of the corresponding classes (after the above processing), and use an orthogonal congruence transform

$$
O^*=\arg\min_{O^\top O=I}
\sum_k\omega_k d_R^2(OM_{s,k}O^\top,M_{0,k}),
$$

$$
C'_{s,i}=O^*\bar C_{s,i}(O^*)^\top .
$$

The weights $\omega_k\ge0$; the example here maps session $s$ to reference $0$, while some software uses the convention of mapping the source domain to the target domain, so the direction must be stated. Rotation optimization is a matrix problem under an orthogonality constraint; variants using Euclidean or other distances have different objectives and solutions. Rotation preserves within-domain distances under AIRM, but if class prototypes repeat, are symmetric, or are missing classes, the rotation may not be unique. Supervised rotation requires target class labels; variants using pseudo-labels need separate evaluation of label error.

Therefore not all RPA steps can be described uniformly as "requiring no target labels." pyRiemann provides `TLCenter`, `TLScale`, and `TLRotate`; the 0.13.dev development documentation also notes corrections to the rotation loss, gradient, and tangent-space rotation estimation. Reproduction must fix the actually installed version and metric, and cannot assume stable-release behavior from continuously updated development documentation (pyRiemann, 0.13.dev, API/TLRotate).

### 6. Tangent Space Mapping and Alignment (TSA)

At an SPD reference point $G$, construct whitened logarithmic coordinates

$$
L_i=\log(G^{-1/2}C_iG^{-1/2}).
$$

This matrix is real symmetric. Define $\operatorname{svec}$ to keep the upper-triangular diagonal entries directly and multiply off-diagonal entries by $\sqrt2$, giving

$$
z_i=\operatorname{svec}(L_i)\in\mathbb R^{C(C+1)/2}.
$$

This scaling makes $\|\operatorname{svec}(L)\|_2=\|L\|_F$; one can usually train LDA, SVM, or other vector classifiers in the tangent space. The inverse mapping is $C=G^{1/2}\exp(\operatorname{svec}^{-1}(z))G^{1/2}$. The fitting range of $G$ and the vectorization order must be recorded.

When the tangent spaces of different sessions refer to their own $G_s$, although vectors of the same dimension are obtained, the coordinates can still be mismatched. TSA can perform centering, dispersion normalization, and Euclidean Procrustes alignment in the tangent space. Let $A=[a_1,\ldots,a_K]$ and $B=[b_1,\ldots,b_K]$ be the same-class prototype columns for target and reference; in the equal-dimensional case,

$$
O^*=\arg\min_{O^\top O=I}\|OA-B\|_F^2.
$$

If $BA^\top=U\Sigma V^\top$, then one optimal solution is $O=UV^\top$. When reflections are allowed, this solution belongs to the orthogonal group; if determinant $+1$ is required, a corresponding sign correction is needed. If the anchor matrix is rank-deficient, the optimal solution may not be unique, and rotations in unconstrained directions can be unstable. After aligning the vectors, apply a fixed reference classifier. The classical equal-dimensional Procrustes form is given here; the method of Bleuzé et al. also handles different feature dimensions and discusses supervised and other anchor strategies, and the equal-dimensional formula cannot replace their complete implementation.

TSA applies a general orthogonal transform in the vector tangent space, whose degrees of freedom differ from congruence rotations on the raw SPD matrices; not every tangent-space orthogonal transform corresponds to some sensor-space rotation. Bleuzé et al. compared 18 datasets and 349 subjects across ERP, MI, and SSVEP, and the results show different gains across paradigms (Bleuzé et al., 2022, Front Hum Neurosci).

### 7. Riemannian Classification and Forward Use

The general form of minimum distance to mean (MDM) is: in a common reference coordinate, estimate the class mean $G_k$ from labeled training covariances and predict

$$
\hat y=\arg\min_k d_R(C',G_k).
$$

Training samples and target samples must undergo compatible alignment, and the metric and mean definitions must be the same. If target data are transformed into the source space, the source classification prototypes remain in the source reference space; if source data are transformed into the target space, the classifier must be built there. Mapping the target to $I$ while the source model still uses unaligned raw coordinates is an implementation error.

Tangent-space classifiers also need to save the reference, vectorization, and standardization parameters. Taking each test trial as its own reference maps its covariance to $I$, thereby removing all trial-covariance discriminative information. This boundary follows directly from the algebra above.

### 8. Intracortical Neural Population Manifold Alignment

#### Low-Dimensional Factor Model

Intracortical recordings can drift in raw features because of electrode state and recorded-unit changes. If task-related population activity can be represented in a stable low-dimensional space, it may be possible to re-estimate the observation mapping and maintain a fixed latent decoder. Let $r_{s,t}\in\mathbb R^{m_s}$ be binned neural observations and $z_{s,t}\in\mathbb R^q$ the latent variables; the general form of factor analysis (FA) is

$$
r_{s,t}=\mu_s+\Lambda_s z_{s,t}+\epsilon_{s,t},
\quad z_{s,t}\sim\mathcal N(0,I_q),\quad
\epsilon_{s,t}\sim\mathcal N(0,\Psi_s),
$$

where $\Psi_s$ is usually a diagonal positive-definite noise covariance and $\Lambda_s$ the loading matrix. The observation covariance is $\Lambda_s\Lambda_s^\top+\Psi_s$. The Gaussian model is an approximation to actual binned neural activity; counts and firing rate cannot be mixed, and bin width and smoothing must be recorded.

Under the linear Gaussian condition, the posterior latent mean is

$$
\hat z_{s,t}=\Lambda_s^\top(\Lambda_s\Lambda_s^\top+\Psi_s)^{-1}(r_{s,t}-\mu_s).
$$

If the loading $\Lambda_sO^\top$ is rotated by an orthogonal matrix $O$, the corresponding latent coordinates are $O z_s$. Feeding the new session's $\hat z_s$ into the historical decoder without alignment can cause output mismatch due to an arbitrary rotation.

#### Stable-Electrode Anchors and Orthogonal Procrustes

Let $J$ be the set of electrodes shared by reference and new sessions that are relatively stable. Using the loading rows as anchors:

$$
O^*=\arg\min_{OO^\top=I}
\|\Lambda_0[J,:]-\Lambda_s[J,:]O^\top\|_F^2.
$$

Degenhart et al. used this type of Procrustes alignment; the new loading coordinates are aligned to the reference with $\Lambda_s(O^*)^\top$, so the latent variables transform accordingly to $O^*\hat z_s$. Sufficient and reliable stable electrodes are needed so that the anchor matrix provides full latent-dimensional constraints; having the number of electrodes at least $q$ is not sufficient, and if the loading rows are nearly collinear or the effective rank is insufficient, unique alignment may still fail. The selection of stable electrodes itself needs estimation, and not all cross-day electrodes with the same index are necessarily stable.

Degenhart et al. verified low-dimensional stabilization in online cursor control in non-human primates; the abstract reports recovery of control under a variety of severe abrupt recording instabilities and across-day conditions, without knowing the true user intent (Degenhart et al., 2020, Nat Biomed Eng). The method-comparison section of the 2025 paper by Karpowicz et al. further describes their iterative selection of stable loading rows, FA random initialization, and orthogonal alignment procedure (Karpowicz et al., 2025, Nat Commun).

The fixed decoder $f_0$ is used as $\hat y_t=f_0(O^*\hat z_{s,t})$. If the decoder is updated at the same time, the gains from "alignment only" and "refitting the output" need to be compared independently.

### 9. CCA-Based Across-Day Dynamic Representation Alignment

Canonical correlation analysis (CCA) finds maximally correlated linear combinations between two representations with paired observations. Let $Z_0\in\mathbb R^{q_0\times N}$ and $Z_s\in\mathbb R^{q_s\times N}$ be latent activity samples corresponding in task condition and time, with covariances $C_{00},C_{ss},C_{0s}$. A single canonical direction pair is

$$
\max_{u,v}
\frac{u^\top C_{0s}v}
{\sqrt{u^\top C_{00}u}\sqrt{v^\top C_{ss}v}}.
$$

Regularization can be added to the covariances, and multiple canonical directions can be estimated by SVD. The numerator of CCA requires paired observations; arbitrarily concatenating time points of different sessions in their original order does not guarantee valid pairing. Pairing can come from mean trajectories of the same movement condition and time normalization, so task information is usually used and must not be conflated with fully unsupervised marginal alignment.

Gallego et al. studied across-day low-dimensional dynamics in monkey premotor, primary motor, and somatosensory cortex recordings, and observed that task-related latent dynamics can remain stable even as recorded units change, supporting long-term behavioral decoding (Gallego et al., 2020, Nat Neurosci). Their results support the hypothesis of a stable latent structure but do not prove that latent variables are fixed for every user, all tasks, and arbitrary time spans.

### 10. Nonlinear Latent Dynamics Alignment: NoMAD

Static FA/covariance alignment mainly uses statistical structure within the same time point or time window. Neural population activity is also subject to dynamics that evolve over time. A general dynamic modeling form is

$$
h_t=F_\phi(h_{t-1},u_t),\qquad
r_{s,t}\sim p_{\eta_s}(r\mid h_t),
\qquad \hat y_t=f_0(h_t).
$$

Here $h_t$ is the latent dynamic state, $u_t$ an optional input, $F_\phi$ the trained dynamic mapping, and $\eta_s$ the session-specific observation or encoding parameters. Nonlinear dynamics alignment can preserve the reference dynamics and decoder while adjusting the mapping into the common dynamic space using unlabeled new-session recordings. This model equation is a general framework for explaining the mechanism, not the complete loss and network architecture of the original NoMAD paper.

Karpowicz et al. proposed Nonlinear Manifold Alignment with Dynamics (NoMAD), which uses a recurrent neural network to represent dynamics and maps nonstationary neural recordings into compatible dynamic representations through unsupervised distribution alignment. Long-term stability was compared on isometric wrist-force and center-out reaching data in monkey motor cortex; the study reports improved decoding performance over corresponding task time spans of 95 days and 38 days (Karpowicz et al., 2025, Nat Commun).

One must distinguish training of the latent dynamic model, updating of alignment parameters, use of real labels for building the initial behavioral decoder, and the purpose of later evaluation labels. Not needing later behavioral labels does not mean no neural data or no initial supervised training is needed. Dynamic similarity is not proof of new skills or genuine learning changes; forcing new dynamics into a historical representation may delete useful new states.

### 11. Online Reference-Statistic Updating

In EEG or vector-feature systems, a new reference covariance can be estimated by exponential weighting:

$$
R_t=(1-\beta)R_{t-1}+\beta C_t,\quad 0<\beta\le1.
$$

This is a general causal statistic-update example; if the initial value is positive definite and $\beta<1$, and $C_t$ is positive semidefinite, then $R_t$ remains positive definite (ideal exact computation). If $\beta=1$ and the current covariance is singular, invertibility is not guaranteed. With update interval $\Delta t$ (s), the weight half-life is

$$
T_{1/2}=\Delta t\frac{\log(1/2)}{\log(1-\beta)},\quad 0<\beta<1 .
$$

When trial intervals are unequal, a fixed $\Delta t$ cannot directly explain second-scale memory. Faster updates track statistical changes better but also more easily absorb classes, short artifacts, and real response changes into the alignment operator. Using $R_{t-1}$ at prediction time or including the current unlabeled input in $R_t$ are different protocols; both can be implemented causally, but the evaluation convention should be stated. If $R_s$ is computed from all trials of a whole day and early trials are then replayed, future information is used.

## Implementation Workflow and Key Parameters

### 1. Recording Compatibility and Reference Determination

1. Identify the reference session, real dates, original signal identity, and task labels; check the device, sampling rate, event timestamps, filters, and reference scheme.
2. Determine common channels, an effective subspace, or a cross-session observation mapping; do not manufacture equal dimensionality by unconfirmed channel reordering or arbitrary zero-padding.
3. Check bad channels, interpolation, projection, sampling-window length, and covariance effective rank; generate features for the reference and target sessions with the same rules.
4. Select reference information: historical task statistics, an independent resting baseline, a target calibration block, stable electrodes, class prototypes, or a dynamic model. Pre-partition the target-adaptation data and test data that are allowed to be used.
5. Establish a fixed historical decoder, an unaligned baseline, and necessary target recalibration references. Record alignment, output-model updates, and controller adjustments separately.

### 2. Typical Implementation Pseudocode (EA, fixed reference then test)

The following pseudocode is a reproducible workflow organized from the core EA formulas, not the original paper's code. It applies when two sessions share the same effective channels and preprocessing and there is an independent unlabeled target calibration block.

```python
# X: list of C x T arrays, channel space already harmonized
def covariance(X):
    X = X - X.mean(axis=1, keepdims=True)
    return X @ X.T / (X.shape[1] - 1)

def fit_reference(trials, alpha):
    R = mean([covariance(X) for X in trials], axis=0)
    R = (1-alpha)*R + alpha*trace(R)/R.shape[0]*eye(R.shape[0])
    eig, U = eigh(R)
    # check positivity / condition; if invalid, reject or use common rank
    assert min(eig) > 0
    return (U * eig**(-0.5)) @ U.T

def transform(X, W):
    X = X - X.mean(axis=1, keepdims=True)
    return W @ X

W_source = fit_reference(source_train, alpha)
W_target = fit_reference(target_adapt_unlabeled, alpha)
model.fit([transform(X, W_source) for X in source_train], source_labels)
pred = model.predict([transform(X, W_target) for X in target_test])
```

Assume `mean`, `eigh`, `trace`, `eye` are functions of the corresponding numerical library; `model` can include subsequent features and a classifier, whose fitting must use only allowed data. The input has at least 2 time samples, the reference block is non-empty, and non-finite values and ill-conditioned covariances must actually be checked. The pseudocode does not perform any real software installation or dataset reproduction. Multiple historical sessions can each fit their own reference and then enter a common feature space, rather than estimating one reference indiscriminately over all historical trials. With no target samples at all, the target-specific $W_{\rm target}$ cannot be computed.

### 3. Parameter Table

| Parameter | Unit/form | Selection basis and record |
| --- | --- | --- |
| Reference session and target-adaptation range | ID, date, trial count, seconds | Strictly distinguish historical, calibration, test, and future data |
| Channel identity / effective dimension | Channel names, coordinates, rank | Physical layout and effective-space compatibility |
| Covariance definition | Centering, divisor, trace normalization | Units, trial length, amplitude information |
| Regularization and eigenvalue threshold | Dimensionless ratio or covariance unit | Numerical stability and rank handling; avoid fixed cross-device voltage thresholds |
| Geometric metric and mean | AIRM, log-Euclidean, etc. | Keep fitting, transform, and classification interfaces consistent |
| Geometric-mean solver | Tolerance, step size, iteration limit | Convergence and computation time |
| RPA/TSA scale | Dispersion definition, reference target | Check mean-squared vs. mean convention |
| Rotation anchors / class weights | Classes, prototypes, weights | Label availability, missing classes, and anchor effective rank |
| Latent dimension and stable electrodes | Integer, index set | Train-validation, loading matching, and residual information |
| Neural binning / smoothing | ms | Compatibility with online latency and dynamic model |
| Reference update rate | Count, seconds, forgetting factor | Drift timescale, anomaly freezing, and rollback |
| Software and model state | Version, random seed, checkpoint | Save algorithm configuration and specific application direction |

### 4. Software and Reproduction

pyRiemann's public API includes SPD and tangent-space operations, `TLCenter`, `TLScale`, `TLRotate`, and transfer tools such as `MDWM`. Across versions, the `fit` input labels, domain encoding, rotation optimization, and target direction may change, and the development version explicitly records related corrections; the version should be fixed and unit tests should verify the transform direction and output geometric properties (pyRiemann, 0.13.dev, API/TLRotate).

MOABB's cross-session evaluation can establish an EEG benchmark, but the default leave-one-session-out may not be a date-forward design. Adaptation data should be provided from the allowed target calibration block, and the reference should not be fitted covertly during whole-dataset preprocessing. Its API and version notes provide the corresponding partitioning interfaces (Jayaram & Barachant, 2018, J Neural Eng; MOABB, 1.8.0, API/Release notes).

The NoMAD publication page provides Source Data and an entry to supplementary material; this round verified the existence of public paper methods/discussion excerpts and data attachments, and does not claim to have downloaded, run its training program, or recomputed its results (Karpowicz et al., 2025, Nat Commun).

## Performance Evaluation and Quality Control

### 1. Numerical Correctness

- Check reference covariance symmetry, minimum eigenvalue, effective rank, and condition number; whether the inverse-square-root matrix contains non-finite values.
- For the unregularized EA reference samples, verify that $\|\operatorname{mean}(\tilde C_i)-I\|_F$ is close to numerical error; for regularized versions check against the actual theoretical residual, and do not use an incorrect invariance.
- For Riemannian recentering verify that the geometric mean of the reference samples is close to $I$, and check that the matrices remain SPD.
- For Procrustes check \$|O^\top O-I|\_F\`, anchor fitting residual, and effective rank; if the dimensions or transform type differ, use the corresponding semiorthogonality constraint check.
- For latent variables check rotation direction, posterior coordinates, and the fixed-decoder interface; save the old model to check whether switching causes output jumps.

These checks only verify numerical and implementation properties, and cannot prove that target neural information has been preserved.

### 2. Alignment Quality and Task Fidelity

One can compute inter-session covariance distance, class-prototype distance, inter-class separation, and intra-class stability before and after alignment. For a latent subspace, if $U_0,U_s$ are bases with orthonormal columns in a common observation space,

$$
\sigma_j(U_0^\top U_s)=\cos\vartheta_j
$$

gives the principal angles $\vartheta_j$ (rad or deg); its definition requires appropriate corresponding spaces and dimensions. Principal angles describe subspace geometry and do not directly reflect the output-label mapping. For example, an arbitrary internal rotation of a complete space can make all principal angles zero, while the old classifier may still fail.

For EEG one should report independent class predictions after alignment, whether ERP/SSVEP timing or task features are preserved, bad-channel and rank information; if used for physiological amplitude or spatial source analysis, one must return to the corresponding physical space. Intracortical alignment should evaluate real task behavior prediction or closed-loop success rate, not just report latent-activity correlation coefficients.

### 3. Cross-Session Generalization Protocol

| Validation setting | Reference fitting information | Conclusion boundary |
| --- | --- | --- |
| Fixed historical model | Historical data only | Direct generalization without adapting to target |
| Unlabeled calibration block | Historical plus independent unlabeled data of the new session | No label requirement, but target acquisition still exists |
| Small labeled calibration | Target labeled trials used for class anchors or fine-tuning | Supervised adaptation, report quantity per class |
| Full-batch transduction | All target inputs visible, labels hidden | Legitimate offline setting, not strictly prospective |
| Online causal updating | Neural data that have arrived and allowed feedback | Evaluate real update timing and computation latency |
| Target retraining reference | Independent complete target training block | Task-relevant comparison of alignment vs. recalibration |

A study reporting across-day performance should record separately by time span, date order, and user. Mixing different trials within the same session into random cross-validation cannot replace cross-session validation. If the data contain overlapping windows of the same behavioral trajectory, all related windows should be in the same partition. If class-mean anchors are used, final test labels must not enter the alignment fitting.

### 4. Key Baselines and Long-Term Metrics

- Unaligned fixed historical model, mean/scale-only adjustment, recentering only, recentering combined with scale/rotation, and fully supervised target recalibration.
- For latent manifolds: fixed original-neural-feature decoder, fixed latent mapping, aligned fixed decoder, and updated decoder, keeping behavioral reference, channels, and budget consistent.
- For discrete tasks report balanced accuracy, per-class accuracy, and error matrix; for continuous tasks report independent-trajectory RMSE/$R^2$, real closed-loop success rate, and target-acquisition time.
- For long-term use report daily performance, failed sessions, recovery time after drift jumps, number of recalibrations, total target labels/acquisition time, and model computation cost.
- Compute paired differences and uncertainty per participant and session, rather than treating all consecutive samples as independent replicates. Tasks, recording methods, and evaluation conventions across studies cannot be directly assembled into a unified ranking of superiority.

## Relationship to Brain-Computer Interfaces

In EEG-BCI, electrode remounting, reference, and state changes can degrade the performance of historical spatial filters or classifiers. Through EA or SPD geometric alignment, part of the inter-session difference can be reduced in a shared sensor space; when using ERP templates, CSP, or neural networks, the usability of the aligned target representation still needs to be verified. Intracortical BCI can exploit stable population activity structure to reconstruct latent coordinates, thereby reducing the burden of daily supervised training.

An important distinction among these methods is which link is updated: EEG second-order statistic alignment changes recording or covariance coordinates; manifold stabilization changes the mapping from neural observations to latent space; individualized decoder calibration can change the output prediction model at the same time. Alignment and calibration can be combined, but if the user learns a new control strategy, the original latent space and decoder may no longer be optimal.

For real assistive-device control, signal-quality gating, output constraints, manual stop, and rollback mechanisms are needed before online adaptation. Animal online cursor studies, offline decoding of animal behavioral data, and long-term human communication trials are different evidence levels and cannot substitute for one another.

## Representative Studies and Reproduction Information

### Zanini et al.: Riemannian Affine Recentering (Zanini et al., 2018, IEEE Trans Biomed Eng)

- Object: EEG-BCI cross-session and cross-individual classification.
- Method: represent data with SPD covariance and adjust reference centers of different domains via affine transforms.
- Comparison and results: MDM and a Riemannian-Gaussian-distribution-based probabilistic classifier; improved classification performance reported on two BCI datasets.
- Limitation: only the abstract was verified this round; not all numerical values, reference intervals, and model hyperparameters of each dataset were rechecked.

### He and Wu: EA (He & Wu, 2020, IEEE Trans Biomed Eng)

The original study validated offline and simulated online on MI and ERP data, proposed aligning trial signals directly in Euclidean space to reduce inter-subject differences at low computational cost and without target labels. The authors report superiority over selected Riemannian alignment and no-alignment methods under their comparison conditions. Its core reference statistics require target samples, so it is not domain generalization from never-accessed target data. The formal volume year of the literature is 2020, with a preprint entry in 2018. Wu's 2025 review further reviews the use of EA; the specific trial partitioning and all implementation details suggested by the new review remain to be checked in full text (Wu, 2025, J Neural Eng).

### Rodrigues et al.: RPA (Rodrigues et al., 2019, IEEE Trans Biomed Eng)

The study addresses EEG cross-session and cross-subject statistical differences, using center, dispersion, and class-structure rotation alignment; the method section of the later TSA paper confirms these three steps. The original publication volume year is 2019. This round obtained the PubMed abstract and the later paper's method description, and did not verify item by item the original optimizer, data volume, and experimental values; the general formulas in this article cannot be equated with the full configuration of the original implementation.

### Bleuzé et al.: TSA (Bleuzé et al., 2022, Front Hum Neurosci)

- Data: 18 BCI databases, 349 subjects; three paradigms: ERP, MI, SSVEP.
- Method: center/scale processing and Procrustes alignment in the SPD tangent space, evaluated with a support-vector classifier.
- Results: compared with the classical train-test pipeline, ERP classification accuracy improved significantly; no performance drop was observed for MI and SSVEP. Compared with the RPA control selected by the paper, the abstract reports an overall accuracy improvement of 2.7%.
- Limitation: the 2.7% is retained in the original abstract's reporting convention and is not interpreted here as relative improvement or percentage points; cross-database, cross-paradigm, and adaptation protocols differ, so it cannot serve as an expected gain for every session. Observing no drop is not a proof of non-inferiority for all data.
- Reproduction: open text §2.3 Alignment, formulas related to supervised class-mean anchors, and supplementary material; no code was run this round.

### Gallego et al.: Long-Term Latent Dynamics (Gallego et al., 2020, Nat Neurosci)

The study recorded population activity in monkey premotor, primary motor, and somatosensory cortex while the animal performed a reaching task, with a maximum time span of 2 years. It observed that raw recorded units changed while low-dimensional latent dynamics remained stable, and behavior decoding based on latent structure outperformed fixed raw neural-activity decoding that degraded over time. The study mainly supports the stable-representation hypothesis and behavior decoding, and does not equal a two-year no-calibration clinical validation in human BCI. The current results are mainly based on the abstract; not all session-level performance magnitudes were verified.

### Degenhart et al.: Online Manifold Stabilization (Degenhart et al., 2020, Nat Biomed Eng)

- Object: non-human primates, intracortical BCI online cursor control.
- Method: FA estimates a low-dimensional manifold, and recording coordinates are aligned by stable-electrode loadings and orthogonal Procrustes so that the old decoder can continue to be used.
- Results: relatively skilled control was recovered under severe abrupt recording instability and across-day conditions; the abstract reports no need for user-intent labels, and superiority over supervised recalibration under some conditions.
- Limitation: does not mean a stable manifold can still be identified when all electrodes fail, the task is completely different, or in all individuals; the exact numerical values for each condition were not rechecked figure by figure this round.
- Reproduction: the DOI points to the original paper, and the Aligned FA method comparison in the later NoMAD paper can be examined for implementation principles.

### Karpowicz et al.: NoMAD (Karpowicz et al., 2025, Nat Commun)

- Method: a recurrent neural network learns latent dynamics, and in subsequent recordings unsupervised distribution alignment maps nonstationary neural activity into compatible dynamic representations.
- Data and results: the published paper's Discussion explicitly reports comparisons of 95 days for the isometric wrist-force task and 38 days for the reaching task; NoMAD improved decoding accuracy and stability over these task time spans, with less degradation than selected static-manifold methods.
- Limitation: the specific long-term values come from monkey motor-task data; it is not described as a human 95-day real-time closed-loop stability trial. If used to predict behavioral labels, it only states that subsequent alignment needs no supervised recalibration, not that the initial behavioral decoder needs no labels.
- Reproduction: formally published 2025-05-19; the open article includes Source Data and an entry to supplementary material, and no data or model reproduction was executed this round.

### Gemborn Nilsson and Heskebeck: Recent Comparison of RPA/TSA (Gemborn Nilsson & Heskebeck, 2026, J Neural Eng)

The study compared RPA, TSA, and Hermitian positive-definite covariance produced from real SPD and analytic signals on 6 public MI-EEG datasets, examining settings with sufficient and limited target-domain knowledge. The abstract reports that TSA outperformed RPA when target-domain knowledge was sufficient, and analytic covariance representation performed better; with limited target information the result depended on the amount of target data and highlighted the importance of source selection. This directly suggests that alignment advantages under sufficient target knowledge cannot be extrapolated to low-calibration settings. This round verified the PubMed record and abstract formally published on 2026-12-02, and has not yet verified the full text and per-dataset effect sizes.

## Applicability Limits and Failure Conditions

| Failure condition | Mechanism and response |
| --- | --- |
| Channel reordering, layout, or reference differs | Equal-dimensional matrices do not necessarily share coordinates; first establish a physical or statistically compatible mapping |
| Reference covariance singular/ill-conditioned | Average reference, interpolation, short windows, and insufficient samples; common effective subspace or appropriate shrinkage |
| Target-adaptation data unrepresentative | Resting, task, fatigue, and class proportions differ; validate reference selection |
| Marginal alignment masks conditional change | Class rotation or swapping; use reliable task anchors and check for negative transfer |
| Target missing classes or new classes | Missing prototypes and closed-set assumption fails; do not force rotation matching |
| Overfit rotation and high-dimensional features | Insufficient class prototypes or stable electrodes / effective rank; constrain, reduce dimension, validate independently |
| Genuine loss of neural information | Sensor failure, too many lost units; alignment cannot generate missing observations |
| Genuine change in neural strategy | Forced mapping to the old manifold may delete useful new states; re-estimate model and task |
| Statistical update contaminated by anomalies | Quality gating, freezing, or rollback; solve hardware/artifact problems first |
| Use of future target data | Transduction performance passed off as prospective; audit all fitting and model states by time |

Alignment can support model reuse only when the chosen model is identifiable, shared structure exists, and validation succeeds. The general formulas and algebraic derivations in this article are distinguished from the specific implementations of the original papers; some method papers only yielded abstracts or open-text excerpts, and full hyperparameters, comparisons, and reproduction code remain to be verified item by item. No independent algorithm reproduction was performed, and the `draft` review status is retained.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| Zanini et al., 2018, IEEE Trans Biomed Eng | Zanini P, Congedo M, Jutten C, Said S, Berthoumieu Y. Transfer Learning: A Riemannian Geometry Framework With Applications to Brain-Computer Interfaces. | 65(5):1107–1116 | https://doi.org/10.1109/TBME.2017.2742541 | Original method | PubMed abstract: SPD affine alignment, cross-session and cross-subject, validation on two datasets. |
| Degenhart et al., 2020, Nat Biomed Eng | Degenhart AD et al. Stabilization of a brain–computer interface via the alignment of low-dimensional spaces of neural activity. | 4:672–685 | https://doi.org/10.1038/s41551-020-0542-9 | Animal online original study | Publisher abstract and later method description: stable manifold, alignment without intent labels. |
| He & Wu, 2020, IEEE Trans Biomed Eng | He H, Wu D. Transfer Learning for Brain-Computer Interfaces: A Euclidean Space Data Alignment Approach. | 67(2):399–410 | https://doi.org/10.1109/TBME.2019.2913914 ; https://arxiv.org/abs/1808.05464 | Original method | PubMed and preprint abstracts: EA and offline/simulated-online MI and ERP validation. |
| Gallego et al., 2020, Nat Neurosci | Gallego JA, Perich MG, Chowdhury RH, Solla SA, Miller LE. Long-term stability of cortical population dynamics underlying consistent behavior. | 23:260–270 | https://doi.org/10.1038/s41593-019-0555-4 | Animal original study | PubMed abstract: up to two years of recording and latent dynamic stability; not human clinical. |
| Zhao et al., 2019, ICML | Zhao H, Tachet des Combes R, Zhang K, Gordon G. On Learning Invariant Representations for Domain Adaptation. | PMLR 97:7523–7532 | https://proceedings.mlr.press/v97/zhao19a.html | Theory and experiments | Abstract: limits of invariant representations under conditional/label distribution shift; not BCI-specific experiments. |
| Wu, 2025, J Neural Eng | Wu D. Revisiting Euclidean alignment for transfer learning in EEG-based brain-computer interfaces. | 22(3), 2025 | https://doi.org/10.1088/1741-2552/addd49 | Review | PubMed abstract: EA and individualized-calibration context; not all specific recommendations verified. |
| Bleuzé et al., 2022, Front Hum Neurosci | Bleuzé A, Mattout J, Congedo M. Tangent space alignment: Transfer learning for Brain-Computer Interface. | 16:1049985 | https://doi.org/10.3389/fnhum.2022.1049985 | Original method | Abstract and §2.3 text excerpt: RPA three steps, TSA anchors, 18-database validation. |
| Rodrigues et al., 2019, IEEE Trans Biomed Eng | Rodrigues PLC, Jutten C, Congedo M. Riemannian Procrustes Analysis: Transfer Learning for Brain-Computer Interfaces. | 66(8):2390–2401 | https://doi.org/10.1109/TBME.2018.2889705 | Original method | PubMed abstract; three steps checked against TSA text, original experimental values pending verification. |
| pyRiemann, 0.13.dev, API/TLRotate | pyRiemann contributors. API reference; TLRotate. | Official development documentation 0.13.dev; verified 2026-12-08 | https://pyriemann.readthedocs.io/en/latest/api.html ; https://pyriemann.readthedocs.io/en/latest/generated/pyriemann.transfer.TLRotate.html | Technical documentation | Interfaces, rotation version corrections, and direction; development version is not the stable release. |
| Karpowicz et al., 2025, Nat Commun | Karpowicz BM et al. Stabilizing brain-computer interfaces through alignment of latent dynamics. | 16:4662; 2025-05-19 | https://doi.org/10.1038/s41467-025-59652-y | Original method and validation | Abstract, method comparison, and Discussion excerpt: NoMAD, Aligned FA, 95 and 38 days; not reproduced. |
| Jayaram & Barachant, 2018, J Neural Eng | Jayaram V, Barachant A. MOABB: trustworthy algorithm benchmarking for BCIs. | 15(6):066011 | https://doi.org/10.1088/1741-2552/aadea0 | Benchmark method | Abstract: unified data and reproducible evaluation. |
| MOABB, 1.8.0, API/Release notes | MOABB contributors. API and Main Concepts; Version 1.8.0 release notes. | Official documentation; 2026-10-06 version notes; verified 2026-12-08 | https://moabb.neurotechx.com/docs/api.html ; https://moabb.neurotechx.com/docs/whats\_new.html | Technical documentation | Cross-session evaluation interface and default leave-one-session-out; software not run. |
| Gemborn Nilsson & Heskebeck, 2026, J Neural Eng | Gemborn Nilsson M, Heskebeck F. Comparison and extension of the Riemannian Procrustes analysis and tangent space alignment transfer learning methods. | 23(6); 2026-12-02 | https://doi.org/10.1088/1741-2552/aec2aa | Comparative study | PubMed abstract: 6 MI datasets, different target-knowledge budgets and analytic covariance; full text pending verification. |
