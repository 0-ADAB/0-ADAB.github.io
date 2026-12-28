---
publish: true
aliases:
  - Template matching
  - Minimum distance classification
title: Template Matching and Minimum Distance Classification
description: Methods that use predefined or trained class templates to identify the class of a neural signal by minimizing distance or maximizing similarity, covering nearest-mean classification and evoked-potential template decoding.
created: 2026-12-18T18:06:37.588Z
---

# Template Matching and Minimum Distance Classification

> **One-sentence introduction:** Template matching identifies a target by comparing how similar a test signal or feature is to reference templates; minimum distance classification predicts the class whose prototype has the smallest distance. Both can be used for evoked-potential decoding in brain–computer interfaces. (Spüler et al., 2012, PLoS One, Methods; Nakanishi et al., 2015, PLoS One, Materials and Methods)

## Quick Understanding

Taking visual evoked potential decoding as an example, EEG signals are first recorded while the user attends to different stimuli, then aligned to stimulus onsets and averaged to obtain a reference waveform for each target. For a new recording segment, its difference from or correlation with each reference waveform can be compared to predict which target the user attended to. Templates can also be generated from known stimulation frequencies, encoding sequences, and corresponding response models, without necessarily collecting actual EEG training data class by class. (Nakanishi et al., 2015, PLoS One, Materials and Methods; Spüler et al., 2012, PLoS One, Methods)

Template matching describes a computational strategy of matching against reference templates; minimum distance classification describes a decision rule over discrete classes. Maximum-correlation matching is not necessarily equivalent to the Euclidean minimum distance on raw features, and template matching can also be used for non-classification tasks such as event detection and time-delay estimation. This node focuses primarily on discrete classification of neural signals.

## Method Objectives and Applicable Conditions

| Item | Content |
| --- | --- |
| Objective | Identify the predefined class or stimulus target to which a neural recording belongs |
| Input | Processed neural time series, fixed-dimensional feature vectors, or other data representations compatible with the chosen distance |
| Templates | Theoretical reference signals, measured response means, other central estimates, or trained reference prototypes |
| Model conditions | Inputs and templates share consistent or explicitly corresponding feature definitions, time references, and metric spaces |
| Output | Class labels, distances or similarities to each candidate template; optionally a rejection result |
| Training requirements | Empirical templates require calibration data; theoretical templates may not depend on individual labeled data, but their applicability still requires validation |

Basis: Kota et al. (2009, IEEE EMBC, abstract); Spüler et al. (2012, PLoS One, Methods); Nakanishi et al. (2015, PLoS One, Materials and Methods).

The basic nearest-prototype rule does not require features to follow a Gaussian distribution strictly, but it is equivalent to Bayes-optimal classification only under specific statistical models and loss conditions. Effective classification requires between-class differences to be sufficiently large relative to within-class variability; single-prototype methods additionally require the prototype to represent its class adequately.

This node prioritizes vector and waveform templates and does not cover image template matching, spike sorting, dynamic time warping (DTW), or the complete algorithms of Riemannian matrix geometry.

## Basic Principles

### Signal Representation and Template Construction

Let the preprocessed neural signal of the $i$-th trial be $X_i\in\mathbb R^{C\times T}$, where $C$ is the number of channels and $T$ is the number of sampling points. Define the feature map $z_i=\phi(X_i)\in\mathbb R^d$, and let $y_i$ be the class label.

Features may be single-channel waveforms within a fixed time window, concatenated multi-channel vectors, spatially filtered waveforms, or other validated spectral and statistical features. Training and inference must use the corresponding channels, sampling rate, feature order, and units.

One basic empirical template is the class arithmetic mean:

$$
m_k=\frac{1}{N_k}\sum_{i:y_i=k}z_i,
$$

where $N_k$ is the number of training trials in class $k$. For a fixed Euclidean feature representation, it satisfies

$$
m_k=\arg\min_m\sum_{i:y_i=k}\|z_i-m\|_2^2.
$$

The latter expression is a direct algebraic property of the former, obtained by differentiating the objective with respect to $m$; it is not an additional experimental finding. For evoked-potential waveforms, averaging point by point requires the responses to be appropriately time-aligned; latency differences across trials can change the morphology of the averaged response. Other central estimates such as the median or trimmed mean may also be used, provided the specific objective and the chosen distance remain consistent. (Kota et al., 2009, IEEE EMBC, abstract; Nakanishi et al., 2015, PLoS One, IT-CCA)

If a simplified additive model $z_i=m_k+\epsilon_i$ is adopted for each response, with independent, zero-mean noise having a common covariance $\Sigma$, then the noise covariance of the mean is $\Sigma/N_k$. This is a mathematical result under the above model; with correlated noise, response drift, or label errors, this scaling law cannot be applied directly to predict actual signal-to-noise ratios.

### Euclidean Minimum Distance Classification

For a new feature $z$, the Euclidean distance is

$$
d_k(z)=\|z-m_k\|_2
=\sqrt{\sum_{j=1}^d(z_j-m_{kj})^2}.
$$

The class decision is

$$
\hat y=\arg\min_{1\leq k\leq K}d_k(z).
$$

$K$ is the number of candidate classes; if all components are expressed in $\mu\mathrm V$, the distance unit is $\mu\mathrm V$ and the squared-distance unit is $\mu\mathrm V^2$. Features with different dimensions cannot be summed directly without consideration; a scale must be defined or an appropriate weighted distance used. Minimizing distance and squared distance yields the same class; implementations can avoid unnecessary square roots. (Spüler et al., 2012, PLoS One, Methods)

When each class has only one mean template, this is also called nearest mean classification (NMC) or nearest centroid classification.

Expanding the squared distance gives

$$
\|z-m_k\|_2^2=z^\top z-2m_k^\top z+m_k^\top m_k.
$$

Removing the term irrelevant to the class is equivalent to maximizing

$$
g_k(z)=m_k^\top z-\frac12m_k^\top m_k.
$$

Hence, in a fixed Euclidean space, the pairwise decision boundaries between single-mean prototypes are hyperplanes. Only when all templates have the same norm can the maximum inner product directly replace this distance rule. This follows from the algebra of the Euclidean decision function and cannot be extended to decision boundaries in raw input space for arbitrary nonlinear feature spaces.

### Mahalanobis Distance and Probabilistic Interpretation

The Mahalanobis distance can use the pooled residual covariance $\Sigma$ of the features to adjust for scale and correlation:

$$
d_{\Sigma,k}^2(z)=(z-m_k)^\top\Sigma^{-1}(z-m_k).
$$

$\Sigma$ is a $d\times d$ symmetric positive definite matrix; the distance is dimensionless. Here the covariance describes the variability of feature vectors conditional on class, not single-trial EEG covariance taken as the classification object. In high-dimensional small-sample settings, the empirical covariance may be singular, and shrinkage, dimensionality reduction, or other regularized estimators need to be considered.

The following probabilistic relationships are mathematical derivations explicitly conditioned on a multivariate Gaussian density. If

$$
z\mid y=k\sim\mathcal N(m_k,\Sigma_k),\qquad
\Pr(y=k)=\pi_k,
$$

then under zero–one loss, the maximum a posteriori decision can be written as

$$
\hat y=\arg\min_k
\left[(z-m_k)^\top\Sigma_k^{-1}(z-m_k)
+\ln\det\Sigma_k-2\ln\pi_k\right].
$$

This expression omits constants shared by all classes. The feature coordinates and unit systems of the classes must be consistent.

- When all classes share $\Sigma$ and have equal priors, the decision is equivalent to minimum Mahalanobis distance.
- If further $\Sigma=\sigma^2 I$, it is equivalent to minimum Euclidean distance.
- If priors differ, prior terms are needed even when covariances are equal; if covariances differ, one generally cannot compare Mahalanobis distances alone while ignoring the log-determinant term.

These relationships show under what conditions basic distance classifiers have a Bayesian interpretation, not that real EEG features satisfy these assumptions. The linear discriminant rule obtained from the shared-covariance Gaussian model is related to linear discriminant analysis (LDA); this node does not cover its parameter estimation or complete implementation.

### Correlation-Based Template Matching

For non-constant vectors $z,m_k$ of equal length, the Pearson correlation coefficient is

$$
r_k=
\frac{(z-\bar z\mathbf1)^\top(m_k-\bar m_k\mathbf1)}
{\|z-\bar z\mathbf1\|_2\,\|m_k-\bar m_k\mathbf1\|_2}.
$$

$\bar z,\bar m_k$ are the means of the elements of each vector; $r_k$ is dimensionless and ranges over $[-1,1]$. One may use $\hat y=\arg\max_k r_k$. For a constant vector the denominator is zero, so invalid inputs must be handled explicitly and undefined values must not be used directly for ranking.

Define centered, unit-norm vectors $\tilde z,\tilde m_k$; then

$$
\|\tilde z-\tilde m_k\|_2^2=2(1-r_k).
$$

Thus, in this particular normalized space, maximum positive correlation is equivalent to minimum Euclidean distance. Uncentered cosine similarity does not have the same offset invariance. Taking absolute values or squaring correlations changes how negative correlations are treated; when sign or phase carries class-discriminative information, it should not be ignored without verification. (Nakanishi et al., 2015, PLoS One, Eqs. 14–15)

Correlation matching can reduce the influence of global positive scaling and additive constant offsets, but may also discard amplitude differences of discriminative value. For concatenated multi-channel vectors, global centering is not equivalent to per-channel centering, and the implementation must be explicit about which is used.

### Time Offsets and Matched Filtering

For an unknown small time offset, one may compute over a prespecified set of candidate delays $\mathcal L$:

$$
s_k(z)=\max_{\ell\in\mathcal L}
\operatorname{corr}(z_{\ell},m_k),
$$

where $z_\ell$ denotes the signal aligned and truncated in the prescribed manner. Comparisons across different delays require comparable effective lengths and boundary rules. Enlarging the maximization range may increase the chance that noise produces high scores and may impair the ability to distinguish targets by phase or encoding time offsets. The permitted delay range should be selected on a validation set, and it should be made explicit whether the online implementation can obtain the corresponding data.

Matched filtering is related to template matching but should not be treated as a synonym for all template matching. For example, under a known signal template and an additive white Gaussian noise model, the linear matched-filter statistic can be written as the inner product of the template and the observation; multiclass discrimination may also require template-energy and prior terms. The above relationships can be obtained from the Gaussian likelihood and the Euclidean-distance expansion given earlier.

### Multiple Templates and Neighboring Methods

Each class may retain multiple templates $m_{kj}$, for example prototypes built from different response patterns in the training data, and define

$$
d_k(z)=\min_j d(z,m_{kj}).
$$

This is a direct extension of the single-prototype decision; adding templates is not guaranteed to improve generalization, and the number of templates and how they are formed must be validated. If every training sample is retained as a prototype and the nearest sample is selected directly, this corresponds to the 1-nearest neighbor (1-NN) rule; voting among multiple nearest neighbors and nearest class mean are not the same method.

Riemannian minimum distance to mean (MDM) classification uses the corresponding matrix mean and Riemannian distance in the space of symmetric positive definite matrices. It shares the nearest-prototype decision structure with this node, but the metric space and mean definition differ, and the vector Euclidean distance formulas should not be applied directly to its matrix features. (Lotte et al., 2018, J Neural Eng, paragraphs related to Riemannian-geometry classification)

## Implementation Workflow and Key Parameters

### Typical Training and Inference Workflow

1. Specify the classes, task paradigm, stimulus or event time reference, and the inputs available online.
2. Partition data into training, validation, and test sets, then fit data-dependent processing such as channel selection, spatial filtering, and normalization.
3. Extract time windows and features according to consistent rules, and construct theoretical references or training templates.
4. Choose the distance or similarity and the necessary weights, delay ranges, and rejection thresholds.
5. Apply the same processing to new data, compute matching scores against each candidate template, and make the decision.
6. Evaluate classification, calibration, and real-time performance on independent data; if templates are updated online, validate the update rule separately.

Basis: Spüler et al. (2012, PLoS One, Methods); Nakanishi et al. (2015, PLoS One, Materials and Methods). Data partitioning, thresholds, and online validation are implementation recommendations, not a fixed experimental protocol shared by the two studies.

### Key Parameters

| Parameter | Unit or form | Basis for setting and impact |
| --- | --- | --- |
| Channels and reference scheme | Channel names, order | Determines the correspondence between waveforms and spatial features |
| Sampling rate | Hz | Ensures the template and test signal share the same time axis |
| Filter band | Hz | Set according to the target response spectrum and training/validation results |
| Window onset and length | s, ms, samples | Affects response alignment, signal information, and decision latency |
| Source of class templates | Theoretical, mean, other prototypes | Determines the need for individual calibration and representativeness |
| Training samples per class | Trials or independent blocks | Affects template estimation stability; overlapping windows cannot directly represent the number of independent samples |
| Feature scaling | Raw units, standardization, etc. | Determines the contribution of each component to Euclidean distance |
| Distance or similarity | Euclidean, Mahalanobis, correlation, etc. | Validated according to amplitude, sign, temporal structure, and noise characteristics |
| Delay search range | ms, samples | Handles time offsets; note phase encoding and search bias |
| Number of templates per class | count/class | Balances class representation, storage, and computational cost |
| Rejection threshold | Consistent with the score definition | Validated against target false-trigger rate and miss rate |
| Update weight | Dimensionless | Applies only to adaptive templates; check error accumulation |

Parameter basis: Spüler et al. (2012, PLoS One, Methods); Nakanishi et al. (2015, PLoS One, Materials and Methods). This table provides method configuration and checking recommendations and does not give universal default values independent of the specific paradigm.

### Basic Algorithm Implementation Reference

The following NumPy example is a teaching implementation written according to the mathematical formulas of this node, not the original code of any paper. The inputs are an already extracted two-dimensional feature array `(n_trials, n_features)` and a one-dimensional class label array. Templates are training arithmetic means, supporting squared Euclidean distance or centered correlation scores; EEG preprocessing, parameter search, rejection, and closed-loop control are not included.

```python
import numpy as np

# Adjustable parameter
METRIC = "euclidean"  # "euclidean" or "correlation"

def fit_templates(X_train, y_train):
    X = np.asarray(X_train, dtype=float)
    y = np.asarray(y_train)
    if (X.ndim != 2 or y.ndim != 1 or len(X) != len(y)
            or len(X) == 0 or X.shape[1] == 0
            or not np.isfinite(X).all()):
        raise ValueError("Invalid training features or labels")
    classes = np.unique(y)
    if len(classes) < 2:
        raise ValueError("At least two classes are required")
    means = np.stack([X[y == k].mean(axis=0) for k in classes])
    return classes, means

def predict_templates(X_test, classes, means, metric=METRIC):
    X = np.asarray(X_test, dtype=float)
    means = np.asarray(means, dtype=float)
    classes = np.asarray(classes)
    if (X.ndim != 2 or means.ndim != 2
            or X.shape[1] != means.shape[1]
            or classes.ndim != 1 or len(classes) != len(means)
            or not np.isfinite(X).all()
            or not np.isfinite(means).all()):
        raise ValueError("Invalid test features or templates")

    if metric == "euclidean":
        scores = -np.sum(
            (X[:, None, :] - means[None, :, :])**2, axis=2
        )
    elif metric == "correlation":
        def normalize(A):
            centered = A - A.mean(axis=1, keepdims=True)
            norm = np.linalg.norm(centered, axis=1, keepdims=True)
            if np.any(norm == 0):
                raise ValueError("Constant waveform: correlation undefined")
            return centered / norm
        scores = normalize(X) @ normalize(means).T
    else:
        raise ValueError("Unsupported metric")

    # On ties, select the first class in the classes order
    return classes[np.argmax(scores, axis=1)], scores
```

Higher scores indicate a better match; the Euclidean configuration returns the negative squared distance and the correlation configuration returns the correlation coefficient, neither of which is a calibrated posterior probability. The example handles tied scores using a fixed order; an actual BCI may add rejection. In this round, four synthetic samples were used to check the basic classification behavior of both metrics and the constant-waveform rejection logic; the tests passed, but this does not constitute validation on real EEG data. This implementation is suitable only for feature data of limited size with normal numerical scales; large batches of high-dimensional input should be computed in chunks.

## Performance Evaluation and Quality Control

### Classification and Rejection Evaluation

Let the independent test set contain $N$ samples:

$$
\mathrm{Acc}=\frac1N\sum_{i=1}^N
\mathbf1(\hat y_i=y_i).
$$

Here $\mathbf1$ is the indicator function. When classes are imbalanced, per-class recall and balanced accuracy may be added; if the system allows rejection, it must be made explicit whether rejections count as errors, and both coverage (the proportion of accepted samples) and accuracy on accepted samples should be reported.

| Metric | Evaluation purpose |
| --- | --- |
| Classification accuracy, confusion matrix | Judge overall performance and easily confused targets |
| Per-class recall, balanced accuracy | Check the impact of class imbalance |
| Target and non-target score distributions | Check the separability of matching scores |
| Coverage, false-trigger rate, miss rate | Evaluate rejection and asynchronous control |
| Decision time and end-to-end latency | Check actual control timeliness |
| Calibration trials and calibration time | Evaluate the usage cost of empirical templates |

For accuracy and target/non-target feature separability evaluation, see Nakanishi et al. (2015, PLoS One, Performance Evaluation). The remaining metrics are supplementary evaluation recommendations proposed according to deployment purpose.

### Information Transfer Rate

For the conventional BCI evaluation setting of $K$ fixed equiprobable targets, an approximately symmetric error distribution, and an average time $\tau$ seconds per selection:

$$
B=\log_2 K+P\log_2 P+
(1-P)\log_2\frac{1-P}{K-1},
$$

$$
\mathrm{ITR}=\frac{60B}{\tau}.
$$

$P$ is the classification accuracy (0 to 1), $B$ is the number of bits per selection, and the ITR unit is bit/min; the endpoint is handled by the limit $0\log 0=0$, and $K\geq2$. When conditions such as equal priors and symmetric errors do not hold, this conventional calculation does not equal the mutual information obtained from the actual joint distribution. It should be stated whether $\tau$ includes gaze shifts, cues, feedback, and other intervals; offline simulated ITR cannot be taken directly as actual online communication speed. (Nakanishi et al., 2015, PLoS One, Eq. 16; Spüler et al., 2012, PLoS One, Results)

### Independence and Template Quality

The following are implementation checks:

- All empirical templates, feature standardization parameters, spatial filters, and feature-selection rules are estimated only on the corresponding training data; tunable parameters of theoretical templates likewise must not be selected using test labels.
- Retain group identifiers for the same stimulus cycle, consecutive trials, or overlapping windows to prevent highly correlated segments from being split across training and test sets.
- Report within-session, cross-session, and cross-subject performance separately; verify whether individual templates need recalibration.
- Check the correspondence among event timestamps, display refresh, and sampling clocks; evaluate matching failures caused by alignment bias, artifacts, and low signal quality.
- If online pseudo-label updates are used, evaluate in true chronological order, ensure that future samples do not enter historical templates, and document error propagation and recovery mechanisms.
- After converting scores to probabilities, if they are to be used for confidence decisions, calibration should be tested on independent data; softmax normalization alone does not justify calling them true posterior probabilities.

Research background: Spüler et al. (2012, PLoS One, Methods, Results); Nakanishi et al. (2015, PLoS One, Performance Evaluation, Discussion).

The prediction cost of basic single-prototype Euclidean classification is approximately $O(Kd)$ per input, with template storage $O(Kd)$; training empirical means costs approximately $O(Nd)$, where $N$ is the number of training samples. These are operation-count estimates from the formulas and do not include preprocessing, covariance estimation, spatial filtering, or dynamic delay search, nor are they actual hardware runtime.

## Relationship to Brain–Computer Interfaces

### Event-Related Potentials (ERP)

Event-related potential (ERP) classification can construct reference prototypes for classes such as target and non-target from waveforms or spatiotemporal features within stimulus-locked time windows, and then judge using distance or similarity. Kota et al. (2009, IEEE EMBC) studied central-tendency estimation of evoked potentials and minimum distance classification, and compared the fusion of multiclass classification results across channels. The abstract of that study is not sufficient to support online performance figures for a specific P300 speller.

For a P300 BCI, whether a single stimulus is the target and which character is finally selected are decision levels at different scales; the system may need to fuse classification evidence across multiple stimuli. Single-trial binary classification accuracy cannot be interpreted directly as character-selection accuracy. This node did not verify the online performance of a P300 system specifically using basic Euclidean mean classification, and therefore lists no specific measured metrics.

### Steady-State Visual Evoked Potentials (SSVEP)

Steady-state visual evoked potential (SSVEP) decoding can construct theoretical reference matrices for candidate stimulation frequencies:

$$
Y_k=
\begin{bmatrix}
\sin(2\pi f_kt)\\
\cos(2\pi f_kt)\\
\vdots\\
\sin(2\pi Hf_kt)\\
\cos(2\pi Hf_kt)
\end{bmatrix}.
$$

$f_k$ is the $k$-th stimulation frequency (Hz), $H$ is the number of harmonics, $t$ is the vector of sampling times in seconds, and $Y_k\in\mathbb R^{2H\times T}$.

Standard canonical correlation analysis (CCA) finds the maximum canonical correlation between the EEG and each reference matrix:

$$
\rho_k=\max_{a,b}\operatorname{corr}(a^\top X,b^\top Y_k),
\qquad \hat y=\arg\max_k\rho_k.
$$

$a,b$ are the corresponding linear projection weights. Here the matching score is obtained by optimizing the projections, rather than being a direct Euclidean distance to a fixed template. Individual-template-based CCA (IT-CCA) replaces the theoretical reference with the average waveform of training EEG from the same class. The subspace of the standard sine–cosine reference is invariant to initial-phase changes at the same frequency; therefore, if the task relies on phase for discrimination, a design that preserves the relevant discriminative information is needed. (Nakanishi et al., 2015, PLoS One, Eqs. 3–5, 13–15)

### Code-Modulated Visual Evoked Potentials (c-VEP)

Code-modulated visual evoked potentials (c-VEP) use different visual codes to produce comparable evoked responses. Empirical templates can come from measured waveforms, or under a specific circular-shift coding design, templates for other targets can be generated from a reference response.

The system of Spüler et al. (2012, PLoS One) compared spatially filtered EEG with training-derived templates using Euclidean distance. Its template generation involved a one-class support vector machine (OCSVM), and was not a simple class-wise arithmetic mean. The circular-shift construction relies on that system's coding design and should not be applied directly to arbitrary stimulus sequences.

### Boundaries of Output Interpretation

The above methods identify a preset candidate task or stimulus target; their results are affected by signal representation, training labels, stimulus presentation, and matching rules. Classification labels are model inferences, not direct measurements of the user's intention. Basic closed-set classification will usually choose a known class even for no-task input; asynchronous BCIs need separate idle detection, rejection, and command-trigger mechanisms.

## Representative Studies and Reproduction Information

### Kota et al. (2009, IEEE EMBC): Nearest-Center-Estimate Classification of Multi-Channel Evoked Potentials

- Method: Evoked potentials were modeled as random vectors, and central estimators such as the arithmetic mean, median, and trimmed mean were studied, together with minimum distance classification based on these estimators.
- Evaluation: Waveforms obtained from different central estimators were compared, and the fusion of classification decisions across channels was examined.
- Results: The abstract reports that multiple estimators were similar in overall waveform and latency, and reports significant accuracy improvements from cross-channel fusion relative to single-channel classification.
- Limitations: In this round only the abstract and publication information were obtained; the complete experimental subjects, sample sizes, specific parameters, and accuracy values were not verified, and this result is not interpreted as validated online BCI control performance.
- Reproduction entry: [DOI](https://doi.org/10.1109/IEMBS.2009.5335281). The raw data, code, and complete experimental protocol have not been obtained.

### Spüler et al. (2012, PLoS One): Online Template Classification for a 32-Target c-VEP

- Paradigm: 32 visual targets, 63-bit binary maximum-length sequences (m-sequences) with different circular shifts; display refresh rate 60 Hz.
- Method: CCA spatial filtering and OCSVM template training were used, and the template with the smallest Euclidean distance was selected for prediction; the study further added online adaptation driven by unsupervised learning or error-related potentials (ErrP).
- Online results and offline simulation results must be interpreted separately.

| Evaluation condition | Mean accuracy | Mean ITR (bit/min) |
| --- | ---: | ---: |
| Session 1, online unsupervised adaptation | 92.53% | 135.62 |
| Session 2, online ErrP adaptation | 96.18% | 143.95 |
| Session 2, offline simulation on the same data without adaptation | 95.00% | 140.46 |
| Session 2, offline simulation on the same data with unsupervised adaptation | 96.05% | 143.56 |

Source: original Methods, Results, Tables 2–3.

The study reported improvements from unsupervised and ErrP adaptation relative to no adaptation, but found no significant difference between the two adaptation approaches. The above results belong to a complete system including stimulus coding, spatial filtering, OCSVM templates, and adaptation strategies and cannot serve as the performance of an arithmetic-mean Euclidean classifier alone. Comparisons across different online sessions are also not equivalent to comparisons that independently manipulate a single factor on the same data.

Reproduction entry: [journal full text](https://doi.org/10.1371/journal.pone.0051077). The Methods and Results main text were verified; complete participant inclusion, raw data, the full program, and the runtime environment were not independently verified in this round, and corresponding details are not supplied.

### Nakanishi et al. (2015, PLoS One): Individual-Template SSVEP Detection

- Subjects and recording: 10 healthy participants, 8 occipital-region EEG electrodes; raw sampling rate 2048 Hz.
- Paradigm: 12 joint frequency–phase-coded stimuli, with frequencies from 9.25 to 14.75 Hz at 0.5 Hz intervals.
- Validation: Data were collected in a simulated online paradigm and analyzed offline; 15 blocks, with 14 blocks for training and 1 block for testing per round, using leave-one-block-out cross-validation.
- Comparisons: Standard CCA, IT-CCA, and other CCA extensions; analysis windows covered 0.5–4 s.
- Results: Among the analysis windows examined in the study, the highest mean simulated ITR achieved by each method was as follows.

| Method | Corresponding analysis window | Highest mean simulated ITR (bit/min, mean ± standard deviation) |
| --- | ---: | ---: |
| Standard CCA | 2 s | 50.40 ± 21.03 |
| IT-CCA | 1 s | 71.37 ± 28.72 |
| Combined CCA and IT-CCA method | 1 s | 91.68 ± 20.32 |

Source: original Materials and Methods, Performance Evaluation, the ITR paragraph of Results, and Fig. 2B. The optimal window differs across the methods in the table, and these results must not be misreported as comparisons at one fixed window length. The combined method also includes additional spatial filtering and correlation features, so its ITR cannot be attributed to IT-CCA alone or to Euclidean template matching.

Reproduction entry: [journal full text](https://doi.org/10.1371/journal.pone.0140703). The paper's Data Availability section lists the raw-data address; data documentation is also available through the [NEMAR dataset nm000118](https://nemar.org/dataset/nm000118?v=v1.0.1). The data were not downloaded, file checksums were not verified, and results were not reproduced; actual data availability and software dependencies remain to be checked.

## Applicability Limits and Failure Conditions

| Condition | Possible impact and checks |
| --- | --- |
| Template and observation misaligned | Temporal or phase offsets reduce match scores; check event synchronization and delay strategies |
| Low signal-to-noise ratio, artifacts, or outlier trials | Contaminate templates and test features; check signal quality and outliers |
| Differences in feature scales | Euclidean distance may be dominated by large-scale components; validate scale transformations on the training set |
| Insensitivity of correlation scores to amplitude | Discriminative amplitude information may be ignored; choose a metric consistent with the task |
| Template nearly constant | Correlation coefficient is undefined; reject invalid input |
| Within-class multimodality or between-class overlap | A single mean may lack representativeness; validate multiple prototypes or other classifiers |
| Ill-conditioned high-dimensional residual covariance | Mahalanobis distance computation becomes unstable; check regularization and effective dimensionality |
| Individual, session, or device differences | Fixed empirical templates may mismatch; evaluate transfer and recalibration separately |
| Incorrect online update labels | Erroneous prototypes may accumulate; validate update constraints and recovery rules |
| Idle states and unknown classes | Closed-set rules may force a target output; validate rejection and false triggering |

Basis: Kota et al. (2009, IEEE EMBC, abstract); Spüler et al. (2012, PLoS One, Methods, Results, Discussion); Nakanishi et al. (2015, PLoS One, Discussion). Among these, scale, zero variance, and ill-conditioned covariance are mathematical boundaries directly implied by the formulas; the remaining checks are engineering recommendations and were not individually clinically validated in the cited papers.

The evidence in this article mainly concerns specific evoked-potential classification and visual BCI control tasks and cannot by itself demonstrate long-term clinical benefit, nor that a particular template metric is universally optimal across all neural signals or tasks.

## Related Nodes

- Riemannian minimum distance to mean (MDM) classification: shares the nearest-prototype decision rule but uses matrix geometry.
- Canonical correlation analysis (CCA), linear discriminant analysis (LDA), matched filtering: related methods; actual node construction status to be confirmed.

The above are plain-text associations only; actual knowledge-base filenames were not verified, and no links are created.

## References

| Cited in text | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kota et al., 2009, IEEE EMBC) | Kota S, Yarlagadda P, Gupta L, Molfese DL. 2009. Central-tendency estimation and nearest-estimate classification of multi-channel evoked potentials | Annu Int Conf IEEE Eng Med Biol Soc, 2009, 2575–2578 | [DOI](https://doi.org/10.1109/IEMBS.2009.5335281); [PubMed](https://pubmed.ncbi.nlm.nih.gov/19965215/) | Original method study | Verified PubMed abstract and bibliographic information; supports evoked-potential central estimation, minimum distance classification, and multi-channel fusion, but not unverified specific experimental parameters |
| (Spüler et al., 2012, PLoS One) | Spüler M, Rosenstiel W, Bogdan M. 2012. Online Adaptation of a c-VEP Brain-Computer Interface(BCI) Based on Error-Related Potentials and Unsupervised Learning | PLoS One, 7(12), e51077 | [DOI/full text](https://doi.org/10.1371/journal.pone.0051077) | Original online BCI study | Verified the journal Methods, Results, and the main text corresponding to Tables 2–3; supports Euclidean template decisions, adaptation, and actual system evaluation, not independent verification of the basic classifier |
| (Nakanishi et al., 2015, PLoS One) | Nakanishi M, Wang Y, Wang Y-T, Jung T-P. 2015. A Comparison Study of Canonical Correlation Analysis Based Methods for Detecting Steady-State Visual Evoked Potentials | PLoS One, 10(10), e0140703 | [DOI/full text](https://doi.org/10.1371/journal.pone.0140703) | Original comparative study | Verified IT-CCA, the combined method, the validation scheme, and ITR results in the journal main text; offline simulation evaluation, not validation of Euclidean classification alone |
| (Lotte et al., 2018, J Neural Eng) | Lotte F et al. 2018. A review of classification algorithms for EEG-based brain–computer interfaces: a 10 year update | J Neural Eng | [DOI](https://doi.org/10.1088/1741-2552/aab2f2) | Professional review | Verified the publisher-retrievable paragraphs on Riemannian nearest-mean classification; used only for boundaries with neighboring methods, full text not verified |
