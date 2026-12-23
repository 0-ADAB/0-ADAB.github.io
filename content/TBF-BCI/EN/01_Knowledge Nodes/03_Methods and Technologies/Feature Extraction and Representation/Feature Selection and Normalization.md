---
publish: true
aliases:
  - Feature selection
  - Feature normalization
  - Feature scaling
  - Standardization
title: Feature Selection and Normalization
description: Selects features with generalization value in neural decoding and establishes reusable scale transformations, covering filter, wrapper, and embedded selection, standardization, and nested validation while controlling data leakage, negative transfer, and interpretation bias.
created: 2026-12-19T06:26:15.062Z
---

# Feature Selection and Normalization

> **One-line introduction:** Feature selection and normalization are processing stages that, after neural signal feature construction, determine which features to retain and how to transform their scale and location; both are model components that must be fitted and validated within the training protocol, not harmless preprocessing independent of data splitting (Guyon & Elisseeff, 2003, JMLR; Ang et al., 2012, Front Neurosci; scikit-learn, 1.9.1, Common pitfalls).

## Quick Understanding

EEG decoding can compute multiple band powers, time-window amplitudes, and connectivity metrics for every electrode, rapidly producing hundreds or thousands of feature columns. If some columns are irrelevant, redundant, or highly unstable, using all features may worsen overfitting under limited samples. Feature selection aims to reduce unnecessary variables; normalization handles units, numeric ranges, and baseline differences. For example, microvolt amplitudes and dimensionless connectivity coefficients should not be assumed to contribute differently merely because their numbers differ in size.

The key is that test data must not participate in forming the selection rule. Even if normalization uses no labels, using the mean and variance of the entire future test session has already changed the information condition available to the model. Cross-domain unsupervised adaptation may permit such target statistics, but it must be declared explicitly and cannot be called strict zero calibration.

## Method Objectives and Applicability Conditions

### 1. Input-Output and Knowledge Boundaries

Let training data be $\mathcal D=\{(x_i,y_i,g_i)\}_{i=1}^{n}$, where $x_i\in\mathbb R^p$ is a defined feature vector, $y_i$ is a class or continuous label, and $g_i$ is the identity of the independent raw trial, recording block, session, or subject. Outputs include the selected feature set $S$, the feature transformation parameters $\eta$, the transformed vector, and the matching downstream model.

$$
z_i=T_{\hat\eta}(x_i)_S,\qquad \hat y_i=f_{\hat\theta}(z_i).
$$

The order of selection and scale fitting can differ; in particular coefficient sparsity usually requires unifying scale first. All data-learned steps belong to the training pipeline.

| Process | Main output | Boundary with adjacent concepts |
| --- | --- | --- |
| Feature selection | Subset of original feature indices | PCA and other feature extraction create new coordinates, not simply retained columns |
| Feature normalization/standardization | Translation, scaling, or distribution transform rules | Not equivalent to artifact removal or probability calibration |
| Channel selection | Retained recording channels | Reduces electrode count only if acquisition channels are also reduced at deployment |
| Feature weighting/regularization | Nonuniform coefficients or penalties | Small nonzero weights are not strict deletion |
| Cross-domain alignment | Transform between source and target representations | Use of target-domain statistics must be declared as an adaptation protocol |

(Guyon & Elisseeff, 2003, JMLR; scikit-learn, 1.9.1, Common pitfalls)

Feature selection goals may be predictive generalization, reduced acquisition cost, shorter inference time, or a more interpretable feature subset. Different goals may yield different optimal sets. High predictive relevance does not prove a channel or variable has a causal neural function; discriminative weights are not equivalent to neural activity patterns (Haufe et al., 2014, NeuroImage).

### 2. Independent Units and Sources of Redundancy in Neural Data

Multichannel recordings have spatial mixing, adjacent bands and overlapping windows have statistical dependence, and different trials from the same subject may share device and state characteristics. Thus $n$ windows are not $n$ independent users, and the relation between feature count $p$ and effective sample size matters more than the raw matrix row count. Connectivity features can also produce $C(C-1)/2$ undirected edges; at 64 channels that is 2016 edges per band (a combinatorial calculation example), and dimensionality inflation is especially pronounced.

The model target must be stated: within-session classification, across days for the same person, unseen individuals, or real online control each require different grouping splits. Random splitting of correlated windows lets training and test share raw data or the same event features.

## Basic Principles

### 1. Optimization Form of Subset Selection

Feature selection can be expressed as empirical risk optimization with a complexity or resource cost:

$$
(\hat S,\hat\theta)=\arg\min_{S\subseteq\{1,\ldots,p\},\theta}
\left[\frac1n\sum_i\ell(f_\theta(x_{i,S}),y_i)+\lambda C(S)\right].
$$

$C(S)$ can be the feature count $|S|$, computational cost, sensor count, or another predefined cost. Exhaustive search over $2^p$ subsets is usually infeasible, so statistical ranking, search approximations, or embedded penalties are used. This formula is a unified problem representation, not the exact objective of a particular BCI algorithm (Guyon & Elisseeff, 2003, JMLR).

### 2. Filter: Univariate Statistical Screening

Filter methods score each column with a measure relatively independent of a specific predictor. A Fisher-type score for binary classification can be defined as

$$
J_j=\frac{(\mu_{1j}-\mu_{0j})^2}{s_{1j}^2+s_{0j}^2+\epsilon}.
$$

$\mu_{kj}$ and $s_{kj}^2$ are training class means and variances. The value is nonnegative and, ignoring the fixed $\epsilon$, invariant under same-scale affine transforms; it is not a statistical test p-value. Near-zero class variance can produce unstable rankings. For one-way ANOVA over independent groups,

$$
F_j=\frac{\sum_k n_k(\mu_{kj}-\mu_j)^2/(K-1)}
{\sum_k\sum_{i:y_i=k}(x_{ij}-\mu_{kj})^2/(n-K)}.
$$

If assumptions of independent samples, homoscedastic errors, and normality hold, the corresponding theoretical F distribution can be used for inference; for repeated EEG windows the degrees of freedom cannot be assumed to be the window count. Even as a pure predictive ranking it must be computed on training folds.

For discrete labels $Y$ and feature $X$, mutual information is defined as

$$
I(X;Y)=\sum_y\int p(x,y)\log\frac{p(x,y)}{p(x)p(y)}\,dx.
$$

Its theoretical value is nonnegative and in natural-log units is nat. Continuous-variable densities must be estimated, via discretization, kernel density, or nearest-neighbor methods; different estimators, bin counts, and sample sizes can change rankings. A positive empirical mutual information does not directly prove a generalizable relationship.

The FBCSP study used mutual-information-based best single-feature selection (MIBIF) and mutual-information rough-set reduction (MIRSR) to select candidate CSP features, a direct BCI example (Ang et al., 2012, Front Neurosci).

### 3. Redundancy, Interaction, and Multivariate Selection

A high univariate score may mean several nearly duplicate variables are all selected; a low-univariate-relevance feature may still contribute through joint relationships. An approximate objective with correlation as a cost can be

$$
J(S)=\frac1{|S|}\sum_{j\in S}I(X_j;Y)
-\frac1{|S|^2}\sum_{j,k\in S}I(X_j;X_k).
$$

This is a general form of the relevance-redundancy tradeoff and cannot guarantee finding the true optimal multivariate subset; high mutual information between variables need not imply full interchangeability. For two independent equiprobable binary variables $X_1,X_2$, if $Y=X_1\oplus X_2$, each variable alone has zero mutual information with $Y$, yet together they fully determine $Y$. This is a mathematical counterexample, not BCI experimental data.

Filter selection therefore suits building low-cost candidates and still needs verification that complementary spatial, temporal, or connectivity patterns are not lost. Multivariate scores are themselves unstable in small-sample high-dimensional settings (Guyon & Elisseeff, 2003, JMLR).

### 4. Wrapper: Performance-Guided Search

Wrapper selection hands candidate sets to a predictor and selects by inner-validation score. Typical steps include forward stepwise addition, backward stepwise elimination, and recursive feature elimination (RFE). Forward selection starts from the empty set and adds the column that most improves the validation objective; backward elimination starts from the full set; RFE repeatedly removes and refits according to current model feature importance.

These greedy procedures do not traverse all subsets and may miss variables that must enter together; results depend on the specific model, stopping criterion, and validation randomness. Each tried subset constitutes one model selection, and repeated comparisons raise the chance of an accidental best value on the development set. Final error estimation must therefore be independent of subset search (Guyon & Elisseeff, 2003, JMLR; Varma & Simon, 2006, BMC Bioinformatics).

Stepwise LDA (SWLDA) in a P300 speller is a variable-selection route coupled with linear classification. Krusienski et al. compared SWLDA with four other classifiers and reported its good overall practical utility on the data used; it does not provide an inclusion threshold universal across all ERP paradigms (Krusienski et al., 2006, J Neural Eng).

### 5. Embedded: Sparse Penalties and Selection

The Lasso form for linear regression:

$$
\min_{w,b}\frac1{2n}\sum_i(y_i-b-x_i^\top w)^2+\lambda\sum_{j=1}^p|w_j|.
$$

The L1 penalty can drive some coefficients to exactly zero, performing fitting and selection together. Classification can replace the loss with logistic or another appropriate form. Compared with L2, L1 more readily produces sparse support; but when variables are highly correlated it may arbitrarily select among similar features. The choice of $\lambda$ changes estimation bias, variance, and subset size simultaneously (Tibshirani, 1996, JRSS B).

If $x_j'=a_jx_j$, the same linear prediction can be kept with $w'_j=w_j/a_j$, but the L1 or L2 penalty changes, so a penalized model without unified scale prefers certain numeric scales. Standardization does not change physical observations but changes the geometry of regularization and relative weights.

The general elastic net form combines L1 and L2:

$$
\ell_{\rm emp}(w,b)+\lambda[\alpha\lVert w\rVert_1+(1-\alpha)\lVert w\rVert_2^2/2].
$$

$\alpha\in[0,1]$, and actual software parameter definitions must be checked. Group sparsity can use $\lambda\sum_g\lVert w_g\rVert_2$ to promote deleting whole groups by channel, band, or time block. These are common penalty forms; no claim is made that a certain grouping has been validated in all neural decoding tasks. If multiple groups contain the same variables, a corresponding overlapping-group definition is needed; the nonoverlapping formula cannot be applied mechanically.

### 6. Standardization, Min-Max Scaling, and Robust Transforms

All statistics below are fitted on training samples and use frozen parameters at test time.

| Transform | Definition | Condition and effect |
| --- | --- | --- |
| z-score | $z=(x-\mu_{\rm tr})/\sigma_{\rm tr}$ | Training variance nonzero; outliers affect mean and scale |
| min-max | $z=(x-a_{\rm tr})/(b_{\rm tr}-a_{\rm tr})$ | Training range nonzero; test can fall outside 0–1 |
| robust scaling | $z=(x-m_{\rm tr})/{\rm IQR}_{\rm tr}$ | Median and IQR are relatively outlier-resistant; IQR may be zero |
| log transform | $z=\log((x+\epsilon)/x_0)$ | Positive values, fixed reference unit and floor; changes distances and distribution |
| sample L2 normalization | $z=x/\lVert x\rVert_2$ | Nonzero vector; removes whole-vector amplitude information |

(scikit-learn, 1.9.1, RobustScaler; scikit-learn, 1.9.1, Common pitfalls)

Standardization only guarantees that the fitting training data have the specified mean and variance under the corresponding definition; it does not guarantee test data have zero mean, unit variance, or a Gaussian distribution. If z-score means on different days shift noticeably, that may be a distribution change to detect rather than something to force away.

For positive power, $\log P$ converts multiplicative proportional changes into differences; if $P$ carries physical units, take the log relative to a fixed reference $P_0$ of the same unit. Zero or negative values should first be checked against physical definitions, not hidden with an arbitrary $\epsilon$. For ERP amplitudes with both positive and negative polarity, ordinary log is inappropriate; for phase angles, circular statistics or $\cos\phi,\sin\phi$ should be used, not treating $-\pi$ and $\pi$ as far-apart ordinary scalars.

### 7. Standardization, Whitening, and Model Properties

Let the training covariance be $\Sigma=U\Lambda U^\top$; one form of whitening is

$$
z=(\Lambda+\epsilon I)^{-1/2}U^\top(x-\mu).
$$

Without regularization and at full rank, training covariance becomes the identity; with regularization it need not be exactly identity. Whitening mixes feature coordinates, so it is not per-column normalization. Rank deficiency, bad-channel interpolation, reference constraints, or collinear features can amplify small eigenvalues. Truncation or shrinkage improves numerical conditioning but changes the representation and must be validated independently.

An ideal unregularized full-rank linear model can express the same decision function under invertible affine feature transforms; but practical regularization, numerical optimization, distances, kernel widths, tree split rules, and finite precision differ in sensitivity to transforms. In particular, in Euclidean distance

$$
\lVert z_i-z_j\rVert_2^2=\sum_k\frac{(x_{ik}-x_{jk})^2}{\sigma_k^2}
$$

shows standardization equals assigning distance weights to dimensions, not merely beautifying units.

### 8. Three Often-Confused Scale Transforms in Neural Signals

**Training feature-statistic standardization:** estimate mean/scale per column from training samples, aiming to optimize the statistical model and fix deployment coordinates.

**Event baseline normalization:** compute relative power change for the current trial or a specified reference interval. For example

$$
R(t)=100\frac{P(t)-P_0}{P_0},\qquad L(t)=10\log_{10}\frac{P(t)}{P_0}.
$$

$P_0>0$ and is reference power of the same unit; for an amplitude ratio the dB coefficient differs. Both change physiological interpretation, the baseline must be known at prediction time, and low-power baselines amplify error.

**Within-trial normalization of covariance features:** CSP-like methods use $\tilde C=XX^\top/\operatorname{tr}(XX^\top)$. This sets covariance trace to one and removes uniform amplitude scaling, but may lose global power task information. If using $\log(\operatorname{Var}(w_j^\top X)/\sum_k\operatorname{Var}(w_k^\top X))$, the denominator must be determined by a clearly defined filter set. CSP implementations cannot all be assumed to share one normalization convention. The original FBCSP paper defines its own filtering, features, and selection flow; reproduction must follow its methods section (Ang et al., 2012, Front Neurosci).

### 9. Online Running Statistics and Information Budget

Frozen source statistics underpin strict inductive deployment. If drift must be tracked, an exponential update over past valid inputs can be illustrative:

$$
\mu_t=(1-\alpha)\mu_{t-1}+\alpha x_t,
$$

$$
q_t=(1-\alpha)q_{t-1}+\alpha x_t^2,\qquad
v_t=q_t-\mu_t^2.
$$

$\alpha$ is the update rate and the time constant relates to the sampling step. One may define predicting first with old statistics then updating, or updating first then predicting; the two algorithms are not identical. Initial values, numerical error, abnormal windows, class proportion changes, and feedback delay must be controlled. Running-statistic tracking may remove genuine sustained intention changes as baseline or be contaminated by artifacts. This formula is only an engineering example, not a universally optimal online normalization or a validated clinical strategy.

If the complete unlabeled target session may be used to fit the scaler, that is transductive/unsupervised adaptation; if only past data are used to update progressively, it is causal online adaptation. Neither equals using no target data at all. If the feature subset changes over time, classifier input dimensions and versions must also be managed.

## Implementation Flow and Key Parameters

### 1. Nested Validation Pipeline

1. Fix the intended deployment protocol, independent grouping, and primary metric; determine outer training and test before any data-dependent processing.
2. Within outer training, make grouped inner splits; each inner training fold independently fits missing handling, spatial filtering, normalization, feature selection, and classifier.
3. Evaluate candidate feature counts $k$, screening methods, scale methods, and classifier parameters on inner validation folds; do not refit validation statistics.
4. Determine the configuration by a predefined metric and refit the whole pipeline on the entire outer training set.
5. Apply the frozen pipeline only to the outer test set; record outer predictions and selected features. Repeat across outer folds.
6. If a final external test set exists, after all development evaluate only by the prespecified protocol; at deployment save the input dictionary, scale parameters, selection mask, model, and version.

Pseudocode (method illustration, not reproduced running code):

```text
for outer_train, outer_test in group_outer_split(raw_trials):
    for config in candidate_configs:
        scores = []
        for train, valid in group_inner_split(outer_train):
            pipeline = fit_all_steps(train, config)
            scores.append(metric(valid.labels, pipeline.predict(valid)))
        record(config, scores)
    best = choose_using_inner_scores_only()
    pipeline = fit_all_steps(outer_train, best)
    store(pipeline.predict(outer_test), pipeline.selected_features)
```

Here fit\_all\_steps includes all data-estimated preprocessing and selection. Fixed filtering that is given in advance, data-independent, and strictly causal can be implemented over the actual continuous stream; if cross-boundary filtering lets test influence training, boundaries must still be handled. Basis references: (Ambroise & McLachlan, 2002, PNAS; Varma & Simon, 2006, BMC Bioinformatics; scikit-learn, 1.9.1, Common pitfalls).

### 2. Key Parameter Records

| Parameter | Role | Recording and selection |
| --- | --- | --- |
| Candidate feature dictionary | Determines search space | Channels, bands, windows, units, generation version |
| $k$ / threshold | Determines subset size | Inner validation; cannot be chosen by outer scores |
| Regularization $\lambda,\alpha$ | Selection strength | Report together with feature scale and loss definition |
| Scaler axis | Per-feature, per-trial, or per-channel | Distinguish training statistics from sample-wise transforms |
| $\epsilon$, zero-scale rules | Prevent division by zero and log failure | Check constant columns, low scale, abnormal proportion |
| Grouping and fold count | Target generalization condition | Raw trials/sessions/people; fixed seed and split |
| Running update strategy | Drift tracking | Update timing, rate, quality gating, rollback |
| Resource budget | Sensors, computation, latency | Measure real acquisition and inference cost |

### 3. Typical Forms of Data Leakage

- Compute supervised feature ranking over all people and sessions first, then cross-validate the classifier.
- Perform CSP, PCA, whitening, missing imputation, or scaler on all data, then claim test did not participate in training.
- Create overlapping windows on raw trials, then split windows randomly.
- Use ERP difference waves of all test conditions to pick best electrodes and time windows.
- Choose the best method among multiple outer test results, then report that result as unbiased external performance.
- Update running normalization statistics with future target-domain data while reporting as zero-latency online.

Different leakage forms involve labels, distribution statistics, time, or subject identity; even without direct label leakage the task protocol is changed.

## Performance Evaluation and Quality Control

### 1. Predictive Gain, Resources, and Fair Baselines

At minimum compare an appropriately regularized model on the full feature set, simple filter selection, the proposed selection method, and a control with no scaling or reasonable standardization. Keep the same training data, independent splits, candidate tuning budget, and prediction-time constraints. Report balanced accuracy, macro F1, AUROC, continuous-task RMSE/$R^2$, or BCI task success rate. A reduced feature count after selection does not mean reduced computational cost: if all candidate features must still be computed in real time to perform selection, feature-extraction cost may be unchanged. Channel reduction also requires verifying actual hardware configuration changes.

For generalization differences, report distributions, confidence intervals, and failing-subject results with person, day, or independent recording as the statistical unit. Thousands of windows from one person cannot serve as an independent population sample.

### 2. Stability of Feature Sets

For sets $S_a,S_b$ from multiple independent resamples, Jaccard similarity is

$$
J=\frac{|S_a\cap S_b|}{|S_a\cup S_b|}.
$$

When both sets are empty, handling must be defined. It depends on selected-set size; two large random sets may also have high overlap. One can record inclusion frequency $\hat p_j$ per column and refer to Nogueira et al.'s corrected stability statistic. If there are $M$ selections and $p$ candidates, let $\bar k=\sum_j\hat p_j$, $s_j^2=M\hat p_j(1-\hat p_j)/(M-1)$, giving

$$
\hat\Phi=1-\frac{p^{-1}\sum_js_j^2}{(\bar k/p)(1-\bar k/p)}.
$$

This requires $M>1$ and $0<\bar k<p$; extreme full/empty sets need explicit separate conventions. The statistic compares observed selection variation with a random-selection baseline at the given mean selection size; negative values can occur and do not necessarily indicate a computational error. Statistical inference should follow the original paper's resampling and estimation conditions; repeatedly resampling dependent windows must not be treated as independent external experiments (Nogueira et al., 2018, JMLR).

Stability and predictiveness differ: stably selecting a common artifact may have no physiological meaning; substitution among highly redundant neural features can cause low set stability but similar predictive performance. Report both jointly.

### 3. Prediction Weights and Neural Interpretation

For a linear readout $s=w^\top x$, under training covariance $\Sigma_x$

$$
\operatorname{Cov}(x,s)=\Sigma_xw.
$$

Normalizing by readout variance gives a forward pattern $a=\Sigma_xw/\operatorname{Var}(s)$. This is the single-output form; multiple outputs require the corresponding output covariance. Haufe et al. explain that weights of a backward predictive model cannot be directly interpreted as the spatial distribution of a brain process. Even a channel with small weight may contain information shared with other channels; a large weight may serve to cancel correlated noise. Forward-pattern transformation also does not automatically prove causality or remove source mixing (Haufe et al., 2014, NeuroImage).

### 4. Negative Controls

Perform label permutation at the original independent-group level with allowed exchanges and repeat the entire selection and tuning pipeline; if permuted results remain far above a reasonable chance baseline, check leakage or exchangeability assumptions. For time-dependent tasks preserve a reasonable time-block structure. Examine artifact references, stimulus timing, and device state to avoid the model selecting a non-neural task proxy. This is a quality-control recommendation; a single permutation cannot automatically prove unbiasedness.

## Relationship to Brain-Computer Interfaces

In MI-BCI, selecting electrodes, individual bands, and CSP outputs reduces irrelevant dimensions; in P300, stepwise selection of spatiotemporal amplitudes forms a more compact discriminator; connectivity and large-scale intracortical features can use regularization and group selection to control dimensionality. Normalization helps keep training and deployment numeric conventions consistent but can also weaken genuine amplitude information. Cross-day adaptation and online updates need separate verification that target statistics are obtainable and that changes are beneficial (Ang et al., 2012, Front Neurosci; Krusienski et al., 2006, J Neural Eng).

## Representative Studies and Reproduction Information

### 1. Direct BCI Evidence from FBCSP

Ang et al. studied BCI Competition IV 2a and 2b: 2a had 9 people, 22 EEG channels, and four motor-imagery classes (left hand, right hand, foot, tongue); 2b had 9 people, 3 bipolar channels, and two classes. The study used filter banks, CSP, mutual-information-based feature selection, and classification, comparing training-data cross-validation with independent-session evaluation. The paper reports competition-evaluation mean kappa of 0.569 and 0.600 respectively; in the 2a Table 2, CSP 0.503, and FBCSP DC 0.520, PW 0.572, OVR 0.569. These values belong to different multiclass implementations and that data protocol, not the ablation effect of the feature-selection step alone. The original paper requires causal prediction and uses maximum kappa on evaluation data as the competition metric; it cannot be directly treated as fixed-online-timepoint performance (Ang et al., 2012, Front Neurosci, §3.1.3, Table 2).

### 2. P300 Stepwise Selection

Krusienski et al. used offline P300 speller data from 8 people to compare Pearson correlation, FLD, SWLDA, linear SVM, and Gaussian SVM; SWLDA and FLD had good overall practical performance in that experiment. The abstract was verified here; unverified stepwise entry/removal thresholds or character accuracies are not filled in (Krusienski et al., 2006, J Neural Eng).

### 3. Counter-Evidence on Selection Bias

Ambroise and McLachlan noted in high-dimensional gene-expression classification that variable extraction and error evaluation must be independent. Varma and Simon optimized classifier parameters in simulations with no class-distribution difference and found that ordinary CV estimates of the optimal configuration had error below 30% in some proportion, 18.5% for shrunken centroid and 38% for SVM; independent testing was still no better than chance, while nested CV greatly reduced bias. This simulation is not an EEG experiment and the numbers cannot estimate BCI leakage magnitude; its design reveals the general risk of using the same validation data for both optimization and final evaluation (Ambroise & McLachlan, 2002, PNAS; Varma & Simon, 2006, BMC Bioinformatics).

### 4. Software Implementation

The scikit-learn official Common pitfalls document shows placing preprocessing, feature selection, and predictor in a training pipeline, using a random-label example to demonstrate inflated scores from leakage. The RobustScaler document defines use of training-sample median and quantile range with saved transform parameters. Reproduction should fix local library versions, confirm Pipeline and grouped CV parameter passing, and not assume default splits match BCI independent units. The document version verified was 1.9.1 as shown on the page; original examples were not run (scikit-learn, 1.9.1, Common pitfalls; scikit-learn, 1.9.1, RobustScaler).

## Applicability Limits and Failure Conditions

- High dimensionality with few samples, strong feature correlation, class imbalance, and distribution shift make selection unstable.
- Univariate filters may miss joint discriminative information; wrapper repeated search may overfit the validation set; sparse penalties may arbitrarily choose among correlated variables.
- Different scaling axes, baseline definitions, and log floors change physiological and statistical meaning; normalization is not artifact removal.
- Use of target unlabeled statistics must match the deployment protocol; transductive evaluation cannot be presented as strict unseen-subject or real-time results.
- Feature weights, selection frequencies, and causal neural localization are not the same concept.
- Representative sources were verified to public full text, abstracts, and official documentation; FBCSP, SWLDA, and nested evaluation programs were not independently reproduced, and no single universally optimal selection and normalization scheme exists across all tasks.

## References

| In-text citation | Author/institution, year, title | Journal/release info | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Guyon & Elisseeff, 2003, JMLR | Guyon I, Elisseeff A (2003). An Introduction to Variable and Feature Selection. | 3:1157–1182 | https://jmlr.org/papers/v3/guyon03a.html | Methods review | Variable-selection goals, filter/wrapper/embedded methods; general theory |
| Ang et al., 2012, Front Neurosci | Ang KK, Chin ZY, Wang C, Guan C, Zhang H (2012). Filter Bank Common Spatial Pattern Algorithm on BCI Competition IV Datasets 2a and 2b. | 6:39 | https://doi.org/10.3389/fnins.2012.00039 | Original BCI study | Abstract, results and Table 2; specific competition protocol |
| Krusienski et al., 2006, J Neural Eng | Krusienski DJ et al. (2006). A comparison of classification techniques for the P300 Speller. | 3:299–305 | https://doi.org/10.1088/1741-2560/3/4/007 | Original BCI study | Abstract; SWLDA, FLD and other algorithms |
| Tibshirani, 1996, JRSS B | Tibshirani R (1996). Regression Shrinkage and Selection Via the Lasso. | 58:267–288 | https://doi.org/10.1111/j.2517-6161.1996.tb02080.x | Original method | Abstract; L1 sparse estimation |
| Ambroise & McLachlan, 2002, PNAS | Ambroise C, McLachlan GJ (2002). Selection bias in gene extraction on the basis of microarray gene-expression data. | 99:6562–6566 | https://doi.org/10.1073/pnas.102102699 | Methods study | Abstract; variable-selection bias; non-EEG data |
| Varma & Simon, 2006, BMC Bioinformatics | Varma S, Simon R (2006). Bias in error estimation when using cross-validation for model selection. | 7:91 | https://doi.org/10.1186/1471-2105-7-91 | Simulation validation | Abstract and Results; nested CV and null-model counterexample |
| Nogueira et al., 2018, JMLR | Nogueira S, Sechidis K, Brown G (2018). On the Stability of Feature Selection Algorithms. | 18(174):1–54 | https://www.jmlr.org/papers/v18/17-514.html | Methods study | Abstract and stability statistics; specific inference per original |
| Haufe et al., 2014, NeuroImage | Haufe S et al. (2014). On the interpretation of weight vectors of linear models in multivariate neuroimaging. | 87:96–110 | https://doi.org/10.1016/j.neuroimage.2013.10.067 | Original method | Abstract and highlights; forward/backward model interpretation |
| scikit-learn, 1.9.1, Common pitfalls | scikit-learn (1.9.1). Common pitfalls and recommended practices. | §12.2; verified 2026-12-08 | https://scikit-learn.org/stable/common\_pitfalls.html | Official documentation | Preprocessing and selection leakage, Pipeline |
| scikit-learn, 1.9.1, RobustScaler | scikit-learn (1.9.1). RobustScaler. | API; verified 2026-12-08 | https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.RobustScaler.html | Official documentation | Training median and IQR, transform rules |
