---
publish: true
aliases:
  - Covariance features
  - Riemannian geometry
  - SPD matrices
  - Riemannian covariance classification
  - MDM
  - Tangent space classification
title: Covariance Features and Riemannian Geometry
description: Represents multichannel neural time windows as symmetric positive definite covariance matrices, covering covariance estimation, affine-invariant metrics, Riemannian means, tangent-space classification, cross-domain alignment, and the applicability boundaries of practical BCI validation.
created: 2026-12-19T06:26:15.057Z
---

# Covariance Features and Riemannian Geometry

> **One-line introduction:** Covariance features and Riemannian geometry represent the second-order statistical structure of multichannel neural signals as symmetric positive definite (SPD) matrices, performing classification under metrics and means compatible with the matrix structure, or transforming to tangent space for vector learning. They are an important decoding route for EEG-BCI (Barachant et al., 2012, IEEE TBME; Congedo et al., 2017, Brain Comput Interfaces).

## Quick Understanding

An EEG trial contains several channels and multiple time points. Single-channel variance indicates the fluctuation intensity of that channel within a time window, while the covariance of two channels indicates their common fluctuation within the same window. Organizing all channel pairs into a matrix allows one object to describe the spatial second-order statistics. Motor imagery can change the power and spatial structure of sensorimotor rhythms, so the covariance matrices of different tasks may be distributed in different regions.

An SPD matrix is not an arbitrary array of real numbers: all of its eigenvalues must be positive. Riemannian methods exploit the geometric structure of the matrix to define the difference between two covariance objects, rather than merely computing element-wise Euclidean distance. The minimum distance to Riemannian means classifier (MDM) can assign a new trial to the nearest training class center; tangent-space methods convert matrices into ordinary vectors and hand them to classifiers such as LDA or logistic regression. Both rely on reliable covariance estimation and do not automatically remove artifacts or guarantee across-day generalization.

## Method Objectives and Applicability Conditions

### 1. Input, Output, and Boundaries

Let the real-valued data of a valid time window or trial be $X\in\mathbb R^{C\times T}$, where $C$ is the number of channels or predefined feature signals and $T$ is the number of time samples. Each column is the observation at one time point. All trials must share the same variable coordinates: channel meaning, order, reference, filtering, units, and spatial transforms must be consistent. The output is a $C\times C$ covariance, a matrix distance, tangent-space features, or a predicted class. If the input is complex spectral coefficients, Hermitian positive definite (HPD) matrices may be considered, but the real symmetric vectorization rules cannot be applied directly.

| Representation | Information retained | Limitations |
| --- | --- | --- |
| Diagonal variance vector | Power of each channel within the window | Loses common variation between channels |
| Covariance matrix | Variance and linear synchronous covariation | Does not preserve full temporal order, nonlinear dependence, or causal information |
| Correlation matrix | Covariation after per-channel scale normalization | Loses original variance |
| Multiband covariance | Second-order structure within different frequency bands | Increased dimensionality and computation |
| ERP-augmented covariance | Time-locked relationships between trials and training templates | Depends on event synchronization, templates, and regularization |
| Tangent-space vector | Matrix geometric coordinates near a reference point | Reference dependence, not globally isometric |

(Yger et al., 2017, IEEE TNSRE; Congedo et al., 2017, Brain Comput Interfaces)

This node focuses on the construction of covariance as a **per-trial or per-window feature** and on SPD geometry, in contrast to PCA, which uses the overall covariance of training samples to obtain a fixed low-dimensional basis. Unlike phase functional-connectivity features, zero-lag covariance does not equal direct neural connectivity. Arbitrary PLV, wPLI, or thresholded graph matrices should not be treated as SPD merely because they look symmetric.

### 2. Assumptions and Applicable Tasks

When covariance is used as a local statistical parameter, it generally requires the observed process within the window to be approximately stationary at the target scale and to have sufficient effective data. For event-related trials, the whole window can still serve as a descriptive object without claiming strict stationarity. Motor imagery (MI), P300, and SSVEP can adopt corresponding constructions, but one cannot assume that un-augmented broadband covariance alone preserves the discriminative information of all paradigms.

If channel units are inconsistent, scale and physical meaning must be determined in advance. For example, EEG and EMG potentials may differ by orders of magnitude even with the same units; EEG and movement velocity even more so cannot be combined into a covariance without explanation. The affine-invariant distance property does not replace data quality, feature definition, or cross-modal alignment.

## Basic Principles

### 1. Sample Covariance, Positive Definiteness, and Rank

Let $\bar x=T^{-1}X\mathbf1$, $X_c=X-\bar x\mathbf1^\top$, then

$$
S=\frac1{T-1}X_cX_c^\top,\qquad T>1.
$$

For any $u\in\mathbb R^C$,

$$
u^\top Su=\frac{\|X_c^\top u\|_2^2}{T-1}\ge0.
$$

Hence $S$ is positive semidefinite; it is strictly positive definite only when $X_c$ has full row rank $C$. Its rank is at most $\min(C,T-1)$. For example, a 64-channel, 50-time-sample mean-removed window has rank at most 49, and no matter how good the signal quality, a full-rank sample covariance cannot be obtained directly. Even when $T>C$, average referencing, linear interpolation, and spatial projection may still make the matrix singular.

For potentials in the same unit, $S_{ii}$ is in $\mu{\rm V}^2$, and $S_{ij}$ has the same squared-potential unit; their signs vary with reference, source orientation, and other factors. The denominators $T-1$ and $T$ are different estimation conventions; the unbiasedness of $T-1$ depends on i.i.d. conditions. Neural time series exhibit autocorrelation, so the number of samples is not the number of independent observations.

### 2. Shrinkage Estimation and Numerical Positive Definiteness

A common diagonal-loading/shrinkage form is

$$
S_\alpha=(1-\alpha)S+\alpha m I_C,\qquad m=\frac{\operatorname{tr}S}{C}.
$$

When $\alpha>0$ and $m>0$, $S_\alpha$ is strictly positive definite even if $S$ is rank-deficient. If the entire window is all zeros, $m=0$, and this form cannot repair an invalid record; the record must be rejected or flagged for quality first. A fixed $\epsilon I$ can raise the minimum eigenvalue, but $\epsilon$ carries covariance units and should not be shared unconditionally across devices and gain changes.

The Ledoit–Wolf shrinkage estimator determines the shrinkage intensity from a quadratic loss on covariance estimation error; the original method addresses high-dimensional asymptotics and finite-sample behavior. Applying it to highly autocorrelated EEG samples should not be assumed to preserve the original statistical optimality and must be validated on the actual task (Ledoit & Wolf, 2004, J Multivar Anal; scikit-learn, 1.9.1, LedoitWolf).

If average referencing creates a known fixed null space, one may choose an orthonormal basis $B\in\mathbb R^{C\times r}$ to represent the effective subspace, compute $B^\top SB$, and then perform geometric operations in the $r$-dimensional space. The same $B$ must be used for training and testing; estimating in different coordinates per trial and comparing directly is not allowed. Shrinkage and rank-reduced projection are different treatments: the former artificially adds variance to some directions, the latter removes directions.

### 3. Power, Correlation, and Trace Normalization

For $m=\operatorname{tr}S>0$, one may take $\tilde S=S/m$. If the unified gain is $X'=aX$, $a\ne0$, then $\tilde S'=\tilde S$. Trace normalization preserves relative spatial covariation but removes global amplitude information. For different channel scales, let $D=\operatorname{diag}(S_{11},\ldots,S_{CC})$ with all diagonal entries positive; the correlation matrix is

$$
R=D^{-1/2}SD^{-1/2}.
$$

The correlation matrix is insensitive to positive proportional scaling of each channel but discards the variance of each channel. These operations are not equivalent to the affine-invariance property of covariance geometry, nor do they guarantee insensitivity to artifacts or cross-session mixing. Trace-normalized, decorrelated, and unnormalized SPD representations should be compared independently as candidate constructions.

### 4. SPD Manifold and Matrix Functions

Let $\mathcal S_{++}^C=\{P=P^\top: u^\top Pu>0,\ \forall u\ne0\}$. Its dimension is $C(C+1)/2$. For the eigendecomposition $P=U\operatorname{diag}(\lambda_i)U^\top$, define

$$
P^a=U\operatorname{diag}(\lambda_i^a)U^\top,\qquad
\log P=U\operatorname{diag}(\log\lambda_i)U^\top.
$$

Matrix functions operate on the eigenvalues, not element-wise square roots, logs, or exponentials. A covariance can have negative off-diagonal elements, and taking the log element-wise has no such geometric meaning. $\log P$ is interpreted in a fixed coordinate and scale, while the relative matrix $P^{-1/2}QP^{-1/2}$ in the affine-invariant distance expresses relative scale.

The SPD set is an open convex cone in the space of symmetric matrices; ordinary weighted arithmetic means remain positive definite. Riemannian geometry is used not because the Euclidean mean necessarily loses positive definiteness, but to make distances, paths, and centers compatible with the chosen matrix metric (Congedo et al., 2017, Brain Comput Interfaces).

### 5. Affine-Invariant Riemannian Metric (AIRM)

At a point $P$, the tangent space consists of symmetric matrices. The affine-invariant inner product is

$$
g_P(U,V)=\operatorname{tr}(P^{-1}UP^{-1}V).
$$

The corresponding geodesic distance is

$$
d_R(P,Q)=\|\log(P^{-1/2}QP^{-1/2})\|_F
=\sqrt{\sum_{i=1}^{C}\log^2\lambda_i(P^{-1}Q)}.
$$

Here $P^{-1}Q$, though generally asymmetric, is similar to the SPD matrix $P^{-1/2}QP^{-1/2}$, so its eigenvalues are all positive. Numerical implementations prefer symmetric eigendecomposition or generalized symmetric eigenvalue methods to avoid asymmetric errors from explicit inversion.

For any invertible matrix $A$,

$$
d_R(APA^\top,AQA^\top)=d_R(P,Q).
$$

The reason is that generalized eigenvalues are invariant under a common invertible congruence transformation. This requires the **same** invertible transformation applied to both objects; when different subjects have different mixing matrices, the distance between source and target need not be preserved. Non-invertible references, interpolation, channel deletion, and shrinkage operations also need not satisfy strict invariance.

Purely arithmetic example: if $P=\operatorname{diag}(1,4)$, $Q=\operatorname{diag}(4,1)$, then $d_R=\sqrt2\log4\approx1.96$; the matrix Euclidean difference is $\sqrt{18}\approx4.24$, whose scale changes with common gain. Distance magnitudes cannot be compared directly across different metrics (Barachant et al., 2012, IEEE TBME; Congedo et al., 2017, Brain Comput Interfaces).

### 6. Geodesics, Riemannian Means, and Other Metrics

Under AIRM, the geodesic between two points is

$$
G(t)=P^{1/2}(P^{-1/2}QP^{-1/2})^tP^{1/2},\quad 0\le t\le1.
$$

$t=1/2$ is the geometric mean of the two points; in the scalar case it reduces to $\sqrt{pq}$. For a training SPD set $P_i$ with nonnegative normalized weights $w_i$, the Fréchet/Karcher mean is defined as

$$
M=\arg\min_{P\in\mathcal S_{++}^C}\sum_iw_id_R^2(P,P_i).
$$

For the standard AIRM SPD manifold, this finite weighted problem has a unique center (with nonzero effective weights). General noncommuting matrices have no simple element-wise closed form. A common iteration computes at the current center $M$

$$
L=\sum_iw_i\log(M^{-1/2}P_iM^{-1/2}),\qquad
M_{\rm new}=M^{1/2}\exp(\eta L)M^{1/2}.
$$

$\eta$ is the step size; one must monitor objective change, gradient norm, numerical stability, and a maximum iteration count; not any step size guarantees actual convergence. For the two-point example $P=\operatorname{diag}(1,4)$, $Q=\operatorname{diag}(4,1)$, the arithmetic mean is $2.5I$, while the AIRM midpoint is $2I$.

There is also the log-Euclidean distance $d_{LE}(P,Q)=\|\log P-\log Q\|_F$, whose mean is $\exp(\sum_iw_i\log P_i)$. When matrices commute, several computations coincide with AIRM; in the generally noncommuting case they differ, and log-Euclidean does not have invariance under arbitrary invertible congruence. Euclidean, log-Euclidean, and AIRM should be treated as clearly distinct model configurations, not all SPD distances called the same Riemannian algorithm (Congedo et al., 2017, Brain Comput Interfaces; pyRiemann, 0.13.dev, API).

### 7. Minimum Distance to Riemannian Mean (MDM)

Within training class $k$, find a center $M_k$; the prediction for a new matrix $P$ is

$$
\hat y=\arg\min_k d_R(P,M_k).
$$

This is a nearest-class-prototype rule and requires no prior learning of conventional CSP filters. For classes with different within-class dispersion, non-spherical, or multimodal distributions, the nearest single center is not necessarily optimal. Having different numbers of training classes also does not mean that adding priors still yields the original MDM.

Distances can be turned into relative scores, e.g. normalizing $\exp[-d_R(P,M_k)^2/\tau]$, but such values are not automatically calibrated posteriors; $\tau$ and the rejection threshold must be validated on independent data. MDM mainly depends on class-center estimation and a positive-definite distance; its simplicity favors small-sample baselines but cannot guarantee small outlier influence (Barachant et al., 2012, IEEE TBME).

### 8. Tangent-Space Mapping and Vectorization

The logarithmic map of AIRM at a reference matrix $G$ is

$$
\operatorname{Log}_G(P)=G^{1/2}\log(G^{-1/2}PG^{-1/2})G^{1/2}.
$$

In practice, whitened tangent-space coordinates are often used

$$
L_G(P)=G^{-1/2}\operatorname{Log}_G(P)G^{-1/2}
=\log(G^{-1/2}PG^{-1/2}).
$$

Let $\operatorname{svec}$ unfold the upper triangle in a fixed order, keeping diagonal elements as-is and multiplying off-diagonal elements by $\sqrt2$. Then

$$
z(P)=\operatorname{svec}(L_G(P))\in\mathbb R^{C(C+1)/2},\quad
\|z(P)\|_2=d_R(G,P).
$$

This scaling ensures that the vector Euclidean inner product equals the symmetric-matrix Frobenius inner product. The inverse map is $P=G^{1/2}\exp(\operatorname{svec}^{-1}z)G^{1/2}$. However, the tangent-space Euclidean distance between arbitrary two points generally does not equal the AIRM geodesic distance; the mapping preserves local geometry better near the reference point. The reference matrix is generally fitted as the training SPD mean; one cannot recompute an independent center for each test sample and then reuse the old classifier (Barachant et al., 2012, IEEE TBME; pyRiemann, 0.13.dev, API).

64 channels produce 2080 tangent-space components; even if the matrix estimate is stable, vector classification with few trials may still overfit, requiring shrunk LDA, regularized logistic regression, or other appropriate models. Tangent-space coordinates involve matrix logs, mixing, and a reference center, so their classification coefficients cannot be simply interpreted as original one-sided neural connectivity.

### 9. Feature Construction for Different BCI Paradigms

**MI:** Compute spatial covariance over a window in a specified sensorimotor frequency band. The filtering band, task timing, and reference determine the second-order structure; one may compare independent multiband SPD, concatenated tangent vectors, and block-diagonal structures. Observation matrices from several bands with inconsistent properties cannot be arbitrarily assembled into an SPD.

**ERP:** Ordinary covariance is invariant to a common permutation of time samples, so it may ignore the location and polarity of time-locked waveforms. One can estimate target/nontarget templates $A_k\in\mathbb R^{C\times T}$ from training data, concatenate the template and the current trial along the channel axis $Y=[A_1^\top,\ldots,A_K^\top,X^\top]^\top$, and compute the augmented covariance. The cross block $A_kX^\top$ contains the similarity after time alignment; fixed blocks between templates may be rank-deficient and need dimensionality reduction or shrinkage. This formula is a general illustration of the augmentation idea, not a complete reproduction of a particular xDAWN implementation. Templates are generated on training folds and do not use test labels (Congedo et al., 2017, Brain Comput Interfaces; Yger et al., 2017, IEEE TNSRE).

**SSVEP:** One can use filtered-band covariance, complex spectral-domain spectra, or augmented constructions with a stimulus reference signal. Zero-lag covariance alone may not adequately encode stimulus frequency and phase and must be fairly compared against CCA/template baselines.

### 10. Cross-Session Recentering

If the SPD center of domain $d$ is $G_d$, each matrix in the domain can be transformed as

$$
\tilde P=G_d^{-1/2}PG_d^{-1/2}.
$$

Under AIRM, a common congruence maps the center to $I$. If source and target are each recentered, some between-domain center differences can be reduced, but conditional distributions, class geometry, and label priors need not match; rotation and scale distributions may still differ across domains. Zanini et al. studied Riemannian transfer across sessions/subjects, providing direct BCI evidence for this route rather than proof that arbitrary cross-domain use requires no calibration (Zanini et al., 2018, IEEE TBME).

If the target center uses the input of the complete target test batch, that is transductive/unsupervised target adaptation; only progressively estimating from past target windows can be causal online adaptation. A strictly inductive protocol that uses no target data cannot use an after-the-fact target center.

## Implementation Flow and Key Parameters

### 1. Standard Processing Chain

1. Define the task, effective channel coordinates, reference, frequency band, window, labels, and independent data partition.
2. Fit necessary spatial filters or ERP templates on training folds; apply the same transform to all trials.
3. Center each window and estimate covariance, checking quality, rank, eigenvalues, condition number, and necessary shrinkage.
4. Decide explicitly whether to trace-normalize, decorrelate, or augment with frequency bands; do not treat all-zero records that failed QC as valid SPD.
5. Estimate class means (MDM) or a global reference mean (tangent space) on training folds; select the metric and downstream model.
6. Use only inner grouped validation to select window width, frequency band, shrinkage, spatial dimensionality, regularization, etc.; freeze all statistics for the outer test.
7. Online, record each window's time, matrix quality, and model version, and measure actual computation latency; when adapting, specify available target data and update order.

### 2. Parameters and Software Implementation

| Parameter | Main effect | Check |
| --- | --- | --- |
| $C,T$, effective rank | Estimation stability and dimensionality | Reference, interpolation, time dependence, channel order |
| Frequency band and window width | Power and spatial covariation | Development data, task timing and causality |
| covariance estimator | Bias, variance, positive definiteness | SCM/LW/others; denominator and shrinkage target |
| trace/correlation | Global scale information | Ablation and comparison across hardware |
| metric | Distance and mean | AIRM, log-Euclidean, Euclidean, etc. |
| reference $G$ | Tangent-space coordinates | Training fit, update and coordinate consistency |
| mean tolerance | Iteration accuracy and time | Convergence log and numerical degradation |
| regularization | Tangent-vector overfitting | Inner validation and reported dimensionality |

```python
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from pyriemann.estimation import Covariances
from pyriemann.tangentspace import TangentSpace
from pyriemann.classification import MDM

mdm = Pipeline([
    ("cov", Covariances(estimator="lwf")),
    ("classifier", MDM(metric="riemann"))
])
ts = Pipeline([
    ("cov", Covariances(estimator="lwf")),
    ("tangent", TangentSpace(metric="riemann", tsupdate=False)),
    ("classifier", LogisticRegression())
])
# X: (n_epochs, n_channels, n_times)
# Split by complete trial/session/subject first, then fit on training folds.
```

The interfaces follow pyRiemann's public development API; the demonstration has not been executed, and deployment must verify the installed stable version, estimator names, and parameters. `tsupdate=False` explicitly freezes the training reference; enabling target-batch statistic updates changes the test information condition (pyRiemann, 0.13.dev, API).

### 3. Online Complexity

Sample covariance generally requires about $O(C^2T)$ operations and matrix eigendecomposition generally about $O(C^3)$; specific implementations, hardware, the number of repeated distances, and caching change the actual time. Class-center decompositions can be pre-cached, sliding windows and/or sums of squares maintained, or a low-dimensional space chosen. Asymptotic complexity alone cannot claim satisfaction of a control cycle. Very small matrix eigenvalues, shrinkage, and quality anomalies affect both numerical time and prediction reliability.

## Performance Evaluation and Quality Control

### 1. Matrix and Geometry Verification

Check symmetry error $\|P-P^\top\|_F$, minimum eigenvalue, condition number $\lambda_{\max}/\lambda_{\min}$, Cholesky success rate, shrinkage ratio, and abnormal windows. If the matrix is only slightly asymmetric from floating-point error, it may be symmetrized within a preset tolerance; if there are seriously negative eigenvalues, check estimation and missing-data handling, and do not clip without explanation.

For small known matrices, verify distance nonnegativity, symmetry, $d(P,P)=0$, invariance under common invertible congruence, two-point means, and tangent-space inverse transforms. Numerical checks verify only the implementation, not that covariance is real neural connectivity or that decoding is effective.

### 2. Task Evaluation and Fair Comparison

Compare against band power, CSP+LDA, vector-regularized models, and task-appropriate deep models at the same frequency band, window length, and training budget. At minimum, check ablations of covariance estimation, metric, normalization, MDM/tangent space, and target-domain adaptation. For classification report accuracy, balanced accuracy, kappa, macro F1, or AUROC according to a fixed task metric; online, measure task completion, latency, false triggers, and recovery, not just offline accuracy.

Group cross-subject and cross-session results separately; report the distribution of subject results and unsuccessful cases. Tasks and metrics from different papers cannot be spliced into an overall win rate. Eder et al.'s cross-paradigm benchmark found no significant difference between CNNs and Riemannian methods in their three evaluation settings, indicating that actual task conditions must be retained, and finding no significant difference does not mean equivalence has been proven (Eder et al., 2024, J Neural Eng).

### 3. Distribution Shift and Robustness

Check train–test distance distributions, class-center drift, within-class dispersion, bad channels, and reference changes. Synthetic SPD can be subjected to common gain, non-invertible projection, covariance contamination, and different mixing transforms to test the applicability conditions of theoretical properties. Large covariance spikes change all edges; outlier center distances can be used for signal-quality screening, but the threshold cannot be treated as independent neural-intent ground truth.

## Relationship to Brain-Computer Interfaces

Riemannian covariance methods suit trial classification of multichannel EEG and low-complexity decoder development, and provide an alternative route for handling spatial second-order information and reducing explicit filter design. Across-day recentering, tangent-space linear classification, and a small amount of calibration can serve BCI individualization, but still depend on signal quality and independent validation. They are not absolutely mutually exclusive with traditional CSP, band power, and deep networks; they can be compared, combined, or selected under the same task. Extension to ECoG/MEG requires re-verifying observation scale, rank, and task adaptation (Yger et al., 2017, IEEE TNSRE; Congedo et al., 2017, Brain Comput Interfaces).

## Representative Studies and Reproduction Information

### 1. Barachant et al.'s Multiclass MI Classification

The original 2012 IEEE TBME study compared minimum distance to Riemannian mean (MDRM), tangent-space LDA (TSLDA), and multiclass CSP+LDA on BCI Competition IV dataset IIa. The abstract reports MDRM close to the reference method, while TSLDA with variable selection raised mean accuracy from the reference 65.1% to 70.2%, a difference of 5.1 percentage points. This result applies to the complete pipeline and cannot be attributed to the geometry component alone; this round verified the abstract and author page but did not obtain the full per-subject table or independent run results (Barachant et al., 2012, IEEE TBME).

### 2. Cross-Session and Cross-Subject Transfer

Zanini et al.'s 2018 study used a Riemannian framework for cross-session and cross-subject EEG-BCI classification, aiming to use historical or other subjects' records to aid calibration. Here the PubMed abstract and bibliographic identity were verified; the data budget for reference-matrix estimation and per-task performance tables have not been fully rechecked, and the paper's "calibration-less" wording is not taken as a strict zero-target-data protocol (Zanini et al., 2018, IEEE TBME).

### 3. Counter-Evidence from Cross-Paradigm Comparison

Eder, Xu, and Grosse-Wentrup in 2024 used MOABB to compare EEGNet, shallow and deep ConvNets with Riemannian decoding pipelines, covering MI, P300, SSVEP and within-session, cross-session, and cross-subject evaluation. The abstract reports no significant decoding difference between the two method families across the three evaluation settings. The finding supports considering cost and implementation under specific tasks, not that all networks or Riemannian models are equivalent; full-text statistics and equivalence bounds were not verified, so no unconfirmed effect sizes are filled in (Eder et al., 2024, J Neural Eng). The MOABB project entry allows subsequent reproduction under a unified protocol (MOABB, 2026, project documentation).

### 4. Software and Statistical Foundations

The original Ledoit–Wolf paper provides the basis for high-dimensional covariance shrinkage; the scikit-learn official interface gives the estimation form. The public pyRiemann API provides MDM, TangentSpace, Covariances, and geometric operations, which can be combined with grouped cross-validation pipelines. This round has not independently run public programs, and specific stable software versions must be fixed in a reproduction environment.

## Applicability Limits and Failure Conditions

- Insufficient samples, average referencing, linear interpolation, and artifacts may make the matrix singular or ill-conditioned; shrinkage cannot repair missing neural information.
- AIRM's common invertible congruence invariance does not apply to arbitrary different domains, non-invertible references, or heterogeneous channels.
- Second-order statistics cannot preserve arbitrary temporal order, nonlinear relationships, or causal connectivity; ERP and stimulus-phase tasks require appropriate augmentation.
- Tangent space provides only a local geometric representation near the chosen reference; distant classification and high-dimensional small-sample cases may still fail.
- Target-domain centers, templates, or frequency-band selection fitted improperly from test data cause information leakage.
- Current quantitative evidence comes mainly from original paper abstracts and public documentation; it has not been independently reproduced or systematically reviewed, and no claim is made that Riemannian methods are generally superior to other routes.

## References

| In-text citation | Author/institution, year, title | Journal/release info | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Barachant et al., 2012, IEEE TBME | Barachant A, Bonnet S, Congedo M, Jutten C. Multiclass brain-computer interface classification by Riemannian geometry. | 59:920–928 | https://doi.org/10.1109/TBME.2011.2172210 | Original BCI study | Abstract and author page; MDM, TSLDA, 65.1% and 70.2% |
| Congedo et al., 2017, Brain Comput Interfaces | Congedo M, Barachant A, Bhatia R. Riemannian geometry for EEG-based brain-computer interfaces; a primer and a review. | 4:155–174 | https://doi.org/10.1080/2326263X.2017.1297192 | Methods tutorial and review | Publisher abstract; geometry and BCI representation framework |
| Yger et al., 2017, IEEE TNSRE | Yger F, Berar M, Lotte F. Riemannian Approaches in Brain-Computer Interfaces: A Review. | 25:1753–1762 | https://doi.org/10.1109/TNSRE.2016.2627016 | Review | Abstract; representation, classification, and calibration issues |
| Ledoit & Wolf, 2004, J Multivar Anal | Ledoit O, Wolf M. A well-conditioned estimator for large-dimensional covariance matrices. | 88:365–411 | https://doi.org/10.1016/S0047-259X(03)00096-4 | Original statistical method | Publisher abstract; shrinkage estimation target |
| scikit-learn, 1.9.1, LedoitWolf | scikit-learn. LedoitWolf API reference. | 1.9.1; verified 2026-12-08 | https://scikit-learn.org/stable/modules/generated/sklearn.covariance.LedoitWolf.html | Official documentation | Shrinkage form and interface |
| Zanini et al., 2018, IEEE TBME | Zanini P, Congedo M, Jutten C, Said S, Berthoumieu Y. Transfer Learning: A Riemannian Geometry Framework With Applications to Brain-Computer Interfaces. | 65:1107–1116 | https://doi.org/10.1109/TBME.2017.2742541 | Original study | Abstract; cross-session and cross-subject transfer |
| Eder et al., 2024, J Neural Eng | Eder M, Xu J, Grosse-Wentrup M. Benchmarking brain-computer interface algorithms: Riemannian approaches vs convolutional neural networks. | 21(4) | https://doi.org/10.1088/1741-2552/ad6793 | Comparative study | Abstract; across three paradigms, three evaluation protocols; full-text effect sizes not verified |
| pyRiemann, 0.13.dev, API | pyRiemann. API reference; TangentSpace. | Dev docs 0.13.dev; verified 2026-12-08 | https://pyriemann.readthedocs.io/en/latest/api.html | Official software documentation | Interfaces and reference matrix; dev version not stable version |
| MOABB, 2026, project documentation | MOABB. Mother of all BCI Benchmarks. | Project website; verified 2026-12-08 | https://moabb.neurotechx.com/ | Official benchmark documentation | Entry for cross-dataset and evaluation protocols |
