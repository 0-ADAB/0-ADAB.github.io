---
publish: true
aliases:
  - Principal component analysis
  - PCA
  - Principal component analysis (PCA)
title: Principal Component Analysis (PCA)
description: Constructing low-dimensional linear neural features through orthogonal projection, covariance eigendecomposition and singular value decomposition, covering explained variance, dimensionality selection, whitening, probabilistic PCA, and the boundaries of generalization and interpretation in decoding.
created: 2026-12-19T06:26:15.050Z
---

# Principal Component Analysis (PCA)

> **In one sentence:** Principal component analysis (PCA) maps high-dimensional data into low-dimensional linear coordinates by learning a set of mutually orthogonal directions ordered by projected variance; under a specified input scale and squared reconstruction loss it has an optimal low-rank approximation property, but it cannot guarantee retention of all task-relevant information (Jolliffe & Cadima, 2016, Philos Trans A; Cunningham & Yu, 2014, Nat Neurosci).

## Quick understanding

Suppose 100 neural units are recorded simultaneously, giving a 100-dimensional firing-rate vector at each time point. If many units co-vary, neural activity may be concentrated in a lower-dimensional subspace. PCA finds the axis along which the data cloud varies most, then the next-largest orthogonal axis, and so on. Each sample is converted from original channel coordinates into projection scores on these axes.

Keeping the first few principal components reduces readout parameters, speeds up computation, and displays population trajectories, but the largest variance may come from motion artifacts, common drift, or task-irrelevant neural activity. PCA itself does not read intention labels, nor does it distinguish neural co-variation from recording noise. It is a feature extraction method, not a feature selection method that picks a subset of raw channels.

## Method objectives and applicability

### 1. Data objects and matrix orientation

Let the training matrix be $X\in\mathbb R^{n\times p}$, with rows denoting observations and columns denoting variables. Observations may be independent trials, time points, or sliding windows; variables may be EEG channels, neural unit counts, spatiotemporal ERP features, or other defined features. Time points are not naturally independent samples. The algebraic decomposition of PCA does not require independent observations, but estimation accuracy, validation and statistical inference need to account for the dependence structure.

| Application | Matrix rows | Matrix columns | Main interpretation |
| --- | --- | --- | --- |
| Neural population trajectories | Binned time points per trial | Simultaneously recorded units | Common activity directions |
| EEG spatial dimensionality reduction | Sampling time points or time points of concatenated training epochs | Channels | Common fluctuation of spatial potentials |
| ERP feature compression | Trials | Channel × time sub-windows | Inter-trial spatiotemporal variation |
| Multimodal feature fusion | Aligned observation windows | Features of each modality | Joint variation dependent on scale and synchronization rules |

Swapping the time and channel axes for ERP data changes the object that PCA fits; temporal PCA, spatial PCA, and per-trial vector PCA must not be conflated. A pseudo-population of neurons not recorded simultaneously can reveal average tuning, but cannot recover single-trial noise correlations from it (Cunningham & Yu, 2014, Nat Neurosci).

### 2. Inputs, outputs and boundaries

Outputs include the training mean, optional scale parameters, the principal-axis matrix, projection scores, eigenvalues, retained dimensionality, and optional reconstruction error. The coefficients of a principal axis and the projection scores are different objects: the axis represents a linear combination of original variables, while a score is the coordinate of each observation along that direction. In the literature "loading" can also refer to a principal axis multiplied by the square root of its eigenvalue, among other definitions; the convention must be stated explicitly.

PCA does not build a temporal evolution equation, does not estimate independent sources, and does not use class labels to directly maximize discriminability. Factor analysis, GPFA, ICA, CSP, and dPCA are related methods with different objectives or assumptions. The population low-dimensional latent representation node discusses physiological and dynamical modeling; this node focuses on PCA's algorithm, measurement conventions and independent validation.

## Basic principles

### 1. Centering and maximum variance

The training mean is $\mu=n^{-1}\sum_i x_i$, and the centered matrix is $X_c=X-\mathbf1\mu^\top$. The sample covariance is

$$
S=\frac{X_c^\top X_c}{n-1},\qquad n>1.
$$

For a unit direction $v$, the projected variance is $v^\top Sv$. The first principal axis solves

$$
\max_{v^\top v=1}v^\top Sv.
$$

The Lagrange stationary point satisfies $Sv=\lambda v$. Since $S$ is real symmetric positive semidefinite, an orthogonal eigendecomposition $S=V\Lambda V^\top$ exists, with eigenvalues $\lambda_1\ge\cdots\ge\lambda_p\ge0$. The first axis selects the direction of the largest eigenvalue; subsequent directions maximize the remaining variance subject to orthogonality to earlier axes.

Let $V_k=[v_1,\ldots,v_k]$; then

$$
Z=X_cV_k,\qquad \frac{Z^\top Z}{n-1}=\Lambda_k.
$$

Training scores have zero mean and diagonalized covariance, but uncorrelated does not mean statistically independent; independence follows only under additional conditions such as joint Gaussianity. Test data are not guaranteed to have the same zero mean or diagonal covariance, especially under cross-session shifts (Jolliffe & Cadima, 2016, Philos Trans A).

### 2. Singular value decomposition and numerical rank

The thin SVD is written as $X_c=U D V^\top$, where $D$ is the diagonal matrix of singular values $d_i$. From the algebraic relation

$$
\lambda_i=\frac{d_i^2}{n-1},\quad Z_k=U_kD_k.
$$

Centering makes the rank at most $\min(n-1,p)$. When $p>n$, when an average reference introduces a linear constraint, or when channel interpolation or SSP projection reduces dimensionality, many zero or very small eigenvalues can appear. A zero eigenvalue is not evidence that a corresponding electrode is missing; it means that a direction has no independent variation in the current matrix.

Performing SVD directly on $X_c$ avoids explicitly forming the $p\times p$ covariance; within the nonzero spectral subspace, the condition number of the covariance is the square of that of the data matrix, which can amplify numerical problems. The concrete algorithm may be full SVD, truncated iteration, or randomized approximation; the solver, tolerance, random seed, and actual rank should be recorded. scikit-learn's PCA centers by default without per-column scaling, and the solver changes with data shape and configuration (scikit-learn, 1.9.1, PCA).

### 3. Least-squares reconstruction and explained variance

Back-project the retained scores:

$$
\hat X=\mathbf1\mu^\top+ZV_k^\top.
$$

Under fixed input coordinates, orthogonal projection and a squared Frobenius loss, the first $k$ axes minimize the reconstruction error:

$$
\|X-\hat X\|_F^2=(n-1)\sum_{j>k}\lambda_j.
$$

Derivation: the orthogonal projection $P_k=V_kV_k^\top$ gives a loss equal to total sum of squares minus projected sum of squares; the latter equals $(n-1)\operatorname{tr}(V_k^\top SV_k)$, whose upper bound is reached by the sum of the largest eigenvalues. The low-rank optimality does not extend to arbitrary nonlinear losses, Poisson likelihood, decoding accuracy, or an unknown data population.

The cumulative explained variance is

$$
E_k=\frac{\sum_{j=1}^k\lambda_j}{\sum_{j=1}^p\lambda_j}.
$$

When total variance is zero the ratio is undefined. $E_k=0.95$ means that 95% of the variance in the specified coordinates of the training data is retained; it does not mean that 95% of neural information, class information, or behavioral predictability is retained.

Pure mathematical counterexample: let $X_1$ be noise independent of the binary classification $Y\in\{-1,1\}$ with variance 100, let $X_2=0.1Y$, with balanced classes. The population covariance is $\operatorname{diag}(100,0.01)$; the first principal component explains about 99.99% of the variance yet contains no class information, while the second direction separates the classes perfectly. This example illustrates the difference between ranking by variance and ranking by task information; it is not a measured EEG result.

### 4. Covariance PCA and correlation-matrix PCA

Even when raw units are consistent, one must decide whether the physiological importance of each variable should be proportional to its amplitude. If the training scale matrix is $D_s=\operatorname{diag}(s_1,\ldots,s_p)$, let

$$
X_s=X_cD_s^{-1},\quad S_s=D_s^{-1}SD_s^{-1}.
$$

Using training-sample standard deviations as the scale, all nonzero, $S_s$ is the correlation matrix. Doing PCA on it gives each variable the same initial variance, which differs from the least-squares reconstruction objective in the original coordinates. When the inputs mix Hz, microvolts, phase codes or behavioral quantities, the raw covariance is usually affected by arbitrary units; standardization may improve scale fairness but can also amplify low-variance noisy channels.

If $s_j=0$, the constant variable should be removed or handled by an explicit rule. When a lower bound is placed on near-zero scales, record the affected fraction. Deployment applies the training $\mu,D_s,V_k$ uniformly; directions must not be re-estimated arbitrarily on each unknown test trial. scikit-learn's PCA does not do this automatically (Jolliffe & Cadima, 2016, Philos Trans A; scikit-learn, 1.9.1, PCA).

### 5. Whitening and inverse transform

Define whitening based on the nonzero eigenvalues:

$$
Z_w=X_cV_k\Lambda_k^{-1/2}.
$$

Under the $n-1$ covariance convention above, the training-score covariance is $I_k$. Some implementations use $n$ or a different singular-value scaling; for actual reproduction one should check the software convention rather than mixing formulas. Regularized whitening may replace this with $(\Lambda_k+\epsilon I)^{-1/2}$, in which case the covariance is no longer strictly the identity. The inverse transform must multiply back the scale and the square roots of the eigenvalues; information in truncated directions still cannot be recovered.

Whitening removes the relative variance scale of the retained components and may amplify estimation error associated with small eigenvalues. It is often used for scale-sensitive models or as preprocessing for ICA, but whitening itself is not equivalent to independent-component separation (scikit-learn, 1.9.1, PCA).

### 6. Component signs, repeated roots and cross-session comparability

If $v$ is a principal axis, so is $-v$; the scores flip sign while the reconstruction is unchanged. If two eigenvalues are equal, any orthogonal rotation within the corresponding subspace is a valid eigenbasis. Near a repeated root, small covariance perturbations can rotate an individual axis substantially. Therefore one cannot judge cross-day neural change solely from the sign of PC1 or from component-by-component correlations in order.

For two orthonormal bases $V_A,V_B$ in the same variable coordinates, the principal angles satisfy

$$
\cos\theta_j=\sigma_j(V_A^\top V_B).
$$

The difference of projection matrices can serve as a measure of subspace change; for equal dimensions,

$$
\|V_AV_A^\top-V_BV_B^\top\|_F^2=2\sum_j\sin^2\theta_j.
$$

Both relations follow from the definitions of orthonormal bases and singular values. If the recorded units are no longer the same across sessions, the channel reference changes, or the preprocessing scale differs, a common coordinate system must be established first and direct multiplication is not allowed. Aligning scores by Procrustes or similar methods is a separate adaptation step that must declare its target-data budget.

### 7. Probabilistic PCA (PPCA)

Tipping and Bishop give a latent-variable model with isotropic Gaussian noise:

$$
z\sim\mathcal N(0,I_k),\quad x=\mu+Wz+\epsilon,\quad
\epsilon\sim\mathcal N(0,\sigma^2I_p).
$$

The marginal covariance is $WW^\top+\sigma^2I_p$. Under the model's maximum-likelihood covariance convention (denominator $n$), with eigenvalues denoted $\ell_j$, a typical nondegenerate solution is

$$
\hat\sigma^2=\frac1{p-k}\sum_{j>k}\ell_j,\quad
\hat W=V_k(\operatorname{diag}(\ell_1,\ldots,\ell_k)-\hat\sigma^2 I)^{1/2}R,
$$

where $R$ is an arbitrary orthogonal rotation and the eigenvalues of the retained directions must be no smaller than the noise variance. Let $M=W^\top W+\sigma^2I$; the conditional mean and covariance of the latent variables are

$$
E[z\mid x]=M^{-1}W^\top(x-\mu),\qquad
\operatorname{Cov}(z\mid x)=\sigma^2 M^{-1}.
$$

This provides a model basis for likelihood, missing-value modeling and uncertainty estimation, but it is not a confidence interval for ordinary PCA scores themselves. Isotropic noise may not fit the noise structure of different electrodes or units; factor analysis allows each variable a different specific variance. PPCA also does not explicitly model the count likelihood or temporal correlation of neural spikes (Tipping & Bishop, 1999, JRSS B; Cunningham & Yu, 2014, Nat Neurosci).

### 8. Temporal dependence, conditional averaging and dPCA

Doing PCA after concatenating time points uses only the marginal covariance; reordering the sample rows leaves the covariance unchanged. Pre-smoothed neural rates change the variance spectrum, which may enhance common slow dynamics or remove fast information. If one averages by condition first and then estimates PCA, the result is the variation structure of the condition-averaged activity, not the full single-trial variation. The averaging, centering and condition-weighting methods should be reported.

dPCA takes the marginal average activity of different task factors as reconstruction targets, using different encoding/decoding directions to reduce the impact of mixed selectivity on interpretability. Its idea can be written as

$$
\min_{F_\alpha,D_\alpha}\|X_\alpha-F_\alpha D_\alpha X\|_F^2
$$

with rank and regularization constraints added in the actual method. $X_\alpha$ is defined by task labels and marginalization, so it is neither fully unsupervised PCA nor merely a reordering of PCA components. Kobak et al. demonstrated this decomposition across a range of neural population tasks; the effect of condition-average reconstruction must not be taken directly as unknown single-trial decoding performance (Kobak et al., 2016, eLife).

### 9. Dimensionality selection

| Objective | Candidate basis | Main limitation |
| --- | --- | --- |
| Compressive reconstruction | Cumulative explained variance, independent reconstruction error | Training variance is not task information |
| Noise model | PPCA validation likelihood, model selection | Depends on noise and sample assumptions |
| Describing population complexity | Variance spectrum, participation ratio, resampling stability | Not a strict intrinsic manifold dimension |
| Neural decoding | Task metrics from inner independent validation | Final test must not be used to select $k$ |
| Real-time engineering | Compute, memory and allowable latency | The entire pipeline must be measured |

The participation ratio $(\sum_j\lambda_j)^2/\sum_j\lambda_j^2$ measures spectral spread and cannot be treated as an exact integer neural dimension. The elbow of a scree plot may be unclear, and fixed 80% or 95% are not universally valid scientific thresholds. For low-dimensional readouts after centering and whitening, take particular care not to amplify noise dimensions.

## Implementation workflow and key parameters

### 1. Training and deployment

1. Confirm channel/unit identity, input units, effective rank, window length and feature order; distinguish raw continuous data from already-extracted features.
2. Split by whole trials, recording blocks, sessions or subjects first; no test fold may influence the mean, scale, principal axes or dimensionality.
3. Fit preprocessing, the mean, optional standardization and PCA on the training fold; compare different $k$, whitened and non-whitened configurations.
4. Use inner grouped validation to select the configuration and downstream decoder, then refit on the outer training set; the final test performs only transform and predict.
5. Save the channel dictionary, preprocessing and model versions, mean, scale, principal axes, eigenvalues, rank and selected $k$.
6. Real-time prediction uses only features that have arrived, with a fixed projection or re-validation under an explicit online-update protocol; save the version and update time.

(scikit-learn, 1.9.1, PCA; Cunningham & Yu, 2014, Nat Neurosci)

### 2. Software implementation sketch

```python
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression

model = Pipeline([
    ("scale", StandardScaler()),
    ("pca", PCA(n_components=10, whiten=False, svd_solver="full")),
    ("readout", LogisticRegression())
])
# Perform grouped inner validation inside the outer training data and select the configuration;
# execute only predict on the independent outer test data.
```

Ten dimensions are for demonstration only and must be no greater than the dimensionality allowed by the training fold; it is not a recommended configuration. If raw variables share the same units and amplitude weighting should be preserved, compare a version without StandardScaler. The API follows official documentation; the example was not run on real BCI data.

### 3. Block-wise updating and online adaptation

For two independently processed batches with sample counts $n_a,n_b$, means $\mu_a,\mu_b$, and centered sum-of-squares matrices $Q_a,Q_b$, the combined result is

$$
Q=Q_a+Q_b+\frac{n_an_b}{n_a+n_b}(\mu_b-\mu_a)(\mu_b-\mu_a)^\top.
$$

This algebraic identity can be used to compute covariance incrementally without storing all data; however, maintaining the full $p\times p$ matrix still consumes memory. Incremental truncated SVD, randomized approximation, or tracking with forgetting weights have different numerical behaviors. If the basis changes, a fixed old readout may become mismatched; only when the subspace is the same and the orthogonal transform is known can the corresponding linear readout weights be transformed exactly. Online updating requires versioning, abnormal-quality gating, rollback and independent closed-loop validation; arbitrary recomputation of PCA must not be described as risk-free maintenance.

| Configuration | Records and checks |
| --- | --- |
| Matrix shape | Sample axis, feature axis, concatenation order, effective rank |
| Scaling and centering | Training statistics, units, zero-scale rule |
| Retained dimensionality $k$ | Selection objective, candidate range, independent validation |
| Solver | full, truncated or randomized, random seed and error |
| Whitening | Variance denominator convention, spectral floor, reconstruction rule |
| Time window and smoothing | Causality, actual latency, effective independent samples |
| Update strategy | frozen/incremental, update data range and readout consistency |

## Performance evaluation and quality control

### 1. Numerical verification

Check that $V_k^\top V_k\approx I$, that the training-score covariance agrees with the eigenvalues, and that the reconstruction residual and tail-spectrum sum agree within tolerance. Test with synthetic matrices of known rank, constant columns, duplicated columns, unit transformations and outliers. If two implementations give principal axes with different signs, compare the projection subspace, singular values and reconstruction rather than declaring element-wise errors.

Independent-test reconstruction error is computed with the frozen mean and principal axes. If test data deviate from the training subspace, the error may rise markedly; re-estimating principal axes on the test set itself only answers its internal compressibility and cannot serve as a generalization score for the training representation.

### 2. Decoding evaluation

Use baselines of a directly regularized readout with no dimensionality reduction, PCA plus the same readout, and spatial filtering appropriate to the task, keeping the information budget, parameter selection and window identical. For classification report balanced accuracy, macro F1 or AUROC; for continuous decoding report RMSE, $R^2$, controlled latency and closed-loop task success rate. The dimensionality–performance curve should be observed, not just the best dimensionality reported. For cross-subject/cross-day tasks, compute statistics by subject or session and report results for failing subjects.

### 3. Neural interpretation and reproducibility

Check scalp maps, unit loadings, trial-condition effects and their relationship to EOG, EMG and device state. Large variance may arise from non-neural contamination; removing the largest principal component may also remove genuine neural signal. For data with unequal numbers of units or trials, match sampling sizes before comparing spectra, and when necessary resample by independent trials to compute spectral and subspace stability. Dimensionality and trajectory visualizations alone cannot prove the physiological reality of latent variables (Cunningham & Yu, 2014, Nat Neurosci).

## Relationship to brain–computer interfaces

PCA can reduce readout dimensionality in ERP spatiotemporal features, continuous intracortical motor decoding and multichannel EEG, and serves as a low-complexity baseline. The per-use matrix multiplication cost of a fixed projection is about $O(pk)$; this excludes feature acquisition, filtering and window waiting. With few training samples, dimensionality reduction may alleviate readout overfitting; if high variance is task-irrelevant it may degrade performance. For neural population studies, PCA helps display common activity and structural change after training, but latent dynamics and decoding reliability require additional validation.

## Representative studies and reproduction information

### 1. Basic PCA theory and neural population studies

The 2016 review by Jolliffe and Cadima discusses covariance/correlation-matrix PCA, explained variance and several extensions, supporting the basic definitions of maximum variance and data-dependent coordinates. The neural population dimensionality-reduction review by Cunningham and Yu places PCA in the context of single-trial analysis, population structure and exploratory analysis, and compares other dimensionality-reduction objectives. Both are methodological reviews, not performance trials for a particular BCI task.

### 2. PPCA and task-factor separation

Tipping and Bishop's 1999 methods paper places principal-subspace estimation in a Gaussian latent-variable likelihood and gives an EM route. The original dPCA paper by Kobak et al. notes that the objective function of ordinary PCA does not contain task parameters, and further takes task-marginalized activity as the reconstruction target. The two studies respectively illustrate the role of a probabilistic noise model and of task-factor organization; dPCA results cannot be used to claim that ordinary PCA automatically extracts intention.

### 3. P300 headset classification

In a 2014 IEEE EMBC paper, Elsawy et al. used an Emotiv headset EEG and a classic oddball P300 speller paradigm, reporting a mean cross-validation accuracy of 86.29% for a PCA ensemble classifier and a mean offline test accuracy of 73.3%, the latter outperforming the traditional methods they compared. This result applies to the whole ensemble system rather than a single-step PCA ablation; the two scores correspond to different validation conditions and cannot be treated as repeated results on the same test set. The abstract does not provide enough information to verify the exact number of subjects, the unit of each selection or the full partition, so character accuracy or true online performance is not inferred (Elsawy et al., 2014, IEEE EMBC).

### 4. Software reproduction

The official scikit-learn 1.9.1 PCA documentation provides centering, SVD solvers, explained variance and whitening interfaces. Engineering reproduction should pin specific dependency versions and check the row orientation of `components_`, `mean_`, `explained_variance_` and the inverse transform; the default non-centering behavior of `TruncatedSVD` must not be equated with PCA. The above references are based on publisher abstracts, public method excerpts and official documentation, and the original studies have not been independently rerun.

## Applicability limits and failure conditions

- Large variance does not equal task relevance; low-variance intention signals may be removed.
- A linear model cannot be guaranteed to capture curved manifolds or nonlinear temporal relationships; PCA itself does not model time.
- Channel units, reference, outliers, baseline and pre-smoothing change the principal axes and spectrum.
- Insufficient sample rank, near-repeated roots and excessive whitening cause instability; signs and subspace rotations are not unique.
- Fitting PCA before testing, or selecting dimensionality on the final test, constitutes information leakage.
- Full performance tables, cross-day and online validation not obtained from the original studies must not be filled in from theoretical optimality properties. At this stage no independent algorithm reproduction or in-library duplicate-node check has been completed.

## References

| Citation in text | Author/institution, year and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Jolliffe & Cadima, 2016, Philos Trans A | Jolliffe IT, Cadima J. Principal component analysis: a review and recent developments. | 374:20150202 | https://doi.org/10.1098/rsta.2015.0202 | Method review | Publisher abstract and principles; PCA objectives and extensions |
| Cunningham & Yu, 2014, Nat Neurosci | Cunningham JP, Yu BM. Dimensionality reduction for large-scale neural recordings. | 17:1500–1509 | https://doi.org/10.1038/nn.3776 | Neuroscience methods review | Abstract and figure notes; population dimensionality-reduction objectives and interpretation |
| Tipping & Bishop, 1999, JRSS B | Tipping ME, Bishop CM. Probabilistic Principal Component Analysis. | 61:611–622 | https://doi.org/10.1111/1467-9868.00196 | Original method | Journal abstract; probabilistic model and EM; formulas are standard model algebra |
| Kobak et al., 2016, eLife | Kobak D et al. Demixed principal component analysis of neural population data. | 5:e10989 | https://doi.org/10.7554/eLife.10989 | Original research | Public full-text methods; task-marginalization objective |
| Elsawy et al., 2014, IEEE EMBC | Elsawy AS, Eldawlatly S, Taher M, Aly GM. Performance analysis of a Principal Component Analysis ensemble classifier for Emotiv headset P300 spellers. | 2014:5032–5035 | https://doi.org/10.1109/EMBC.2014.6944755 | Original BCI research | PubMed abstract; two accuracies, full partition to be verified |
| scikit-learn, 1.9.1, PCA | scikit-learn. PCA API reference. | 1.9.1; verified 2026-12-08 | https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html | Official technical documentation | Centering, solvers, whitening and interfaces; examples not run |
