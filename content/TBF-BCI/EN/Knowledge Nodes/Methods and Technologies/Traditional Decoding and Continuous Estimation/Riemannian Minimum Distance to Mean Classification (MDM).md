---
publish: true
aliases:
  - Riemannian mean minimum distance classification
  - Minimum Distance to Mean
  - Minimum Distance to Riemannian Mean
  - MDM
  - MDRM
title: Riemannian Minimum Distance to Mean Classification (MDM)
description: A supervised classification method that represents neural signals as symmetric positive-definite matrices, uses class Riemannian means as prototypes, and classifies by affine-invariant Riemannian distance.
created: 2026-12-18T18:06:35.246Z
---

# Riemannian Minimum Distance to Mean Classification (MDM)

> **One-sentence introduction:** Riemannian minimum distance to mean classification is a supervised learning method that compares the symmetric positive-definite matrix to be classified with the Riemannian mean of each class and selects the nearest class; it can be used for single-trial decoding in tasks such as EEG motor imagery. (Barachant et al., 2012, IEEE TBME, §IV-A)

## Quick understanding

In a typical motor-imagery brain–computer interface, each segment of multichannel electroencephalography (EEG) is converted into a spatial covariance matrix. During training, the Riemannian mean of each group of matrices is computed separately according to the known class; during prediction, one only needs to compute the distance between the new matrix and these class means and choose the smallest distance. The basic implementation requires neither training common spatial pattern filters nor mapping the matrices to the tangent space before training a linear classifier. (Barachant et al., 2012, IEEE TBME, Algorithm 1)

MDM (Minimum Distance to Mean) is itself a general minimum-distance-to-mean classification rule and does not restrict the distance metric. The original BCI paper calls the implementation that uses both Riemannian distance and Riemannian means MDRM (Minimum Distance to Riemannian Mean). Following common usage in BCI, this node uses MDM to refer specifically to this Riemannian implementation; MDM with other metrics belongs to its extended configurations rather than being exactly the same algorithm. (Barachant et al., 2012, IEEE TBME, §IV-A; pyRiemann Contributors, v0.8, MDM)

## Method objective and applicable conditions

| Item | Content |
| --- | --- |
| Objective | Predict a discrete class from matrix features |
| Raw input | Multichannel neural time series, such as trial-segmented EEG |
| Classifier input | Symmetric positive-definite matrices (SPD matrices) of the same dimension with consistent channel meanings |
| Training conditions | Labeled training matrices for each target class |
| Model parameters | The Riemannian mean of each class and the chosen metric |
| Output | Predicted class, distances to each class prototype; optional distance scores |
| Applicability preconditions | The chosen matrix features retain information relevant to the task classes, and the training prototypes are representative of the target data |

Sources: Barachant et al. (2012, IEEE TBME, §§II–IV); pyRiemann Contributors (v0.8, MDM).

This node adopts the affine-invariant Riemannian metric (AIRM) on real SPD matrices. EEG time series are not required to strictly follow a Gaussian distribution, nor are the classes required to share the same covariance; here the covariance is a feature of each trial, not a statistical covariance estimated by the classifier across all classes jointly. Whether the algorithm classifies effectively depends on the features and class distributions, not on matrix positive definiteness alone.

Basic MDM estimates only one prototype per class and does not directly model the shape of within-class distributions, the prior probabilities of different classes, or misclassification costs; it also does not provide state estimation for continuous movement trajectories.

## Basic principles

### Covariance representation of multichannel signals

Let the data matrix of a trial be $X=[x_1,\ldots,x_T]\in\mathbb R^{n\times T}$, where $n$ is the number of channels, $T$ is the number of time samples, and $x_t$ is the channel vector at a sampling point. Let

$$
\bar x=\frac{1}{T}\sum_{t=1}^T x_t,\qquad
X_c=X-\bar x\mathbf 1_T^\top.
$$

Use the centered sample covariance matrix (SCM) with denominator $T-1$:

$$
C=\frac{1}{T-1}X_cX_c^\top,\qquad T>1.
$$

$C$ has dimension $n\times n$. The diagonal elements are the sample variances of the channels, and the off-diagonal elements are the sample covariances between channels. If all EEG channels are expressed in $\mu\mathrm V$, the covariance elements have units of $\mu\mathrm V^2$. This expression is one explicit convention for the centered covariance; other implementations may use $T$ as the denominator or different centering and normalization rules, which must be recorded for reproduction.

A covariance matrix can represent second-order spatial statistical relationships within a given time window and frequency band, but it does not directly represent anatomical connectivity, causal connectivity, or neural source localization results. Band-power and spatial-distribution changes during motor imagery are one basis for this feature choice. (Barachant et al., 2012, IEEE TBME, §II)

The ordinary sample covariance is only guaranteed to be positive semidefinite:

$$
u^\top C u=\frac{\|X_c^\top u\|_2^2}{T-1}\geq 0.
$$

Its rank is at most $\min(n,T-1)$. Only when $X_c$ has full row rank is $C$ strictly positive definite. Therefore $T>n$ is a necessary but not sufficient condition for a centered SCM to have full rank. Average reference, linearly dependent channels, interpolation, or rank-reducing spatial processing may also produce singular matrices; one must not skip the positive-definiteness check merely because there are more samples than channels.

For ill-conditioned covariance matrices, shrinkage estimation can be used. One common form is:

$$
C_\alpha=(1-\alpha)C+\alpha\frac{\operatorname{tr}(C)}{n}I_n,\qquad 0\leq\alpha\leq1.
$$

If $\operatorname{tr}(C)>0$ and $\alpha>0$, this form can turn a positive semidefinite $C$ into a strictly positive-definite matrix. If all signal energy is zero, the target matrix is still zero, and input quality should be checked first. Shrinkage alters the eigenspectrum of the matrix and may also change classification results; it cannot be regarded as a completely innocuous numerical repair. pyRiemann v0.8 provides shrinkage estimators such as Ledoit–Wolf (`lwf`) and Oracle Approximating Shrinkage (`oas`). (pyRiemann Contributors, v0.8, covariances)

### The space of symmetric positive-definite matrices

Define

$$
\mathcal S_{++}^{n}=
\{C\in\mathbb R^{n\times n}: C=C^\top,\ 
u^\top Cu>0\ \forall u\ne0\}.
$$

The dimension of this space is $n(n+1)/2$. Every matrix has positive real eigenvalues, so the matrix logarithm, square root, and inverse square root can be defined via eigendecomposition:

$$
C=U\operatorname{diag}(\lambda_i)U^\top,
\qquad
f(C)=U\operatorname{diag}(f(\lambda_i))U^\top.
$$

Here $U$ is an orthogonal matrix. The matrix logarithm here is not the elementwise logarithm of the matrix entries; off-diagonal covariance elements may be negative, which does not affect the definition of the matrix logarithm for SPD matrices. (Barachant et al., 2012, IEEE TBME, §III-A)

### Affine-invariant Riemannian distance

Given two SPD matrices $A,B$ of the same dimension, AIRM defines an inner product on tangent vectors $U,V$ at the base point $P$:

$$
g_P(U,V)=\operatorname{tr}(P^{-1}UP^{-1}V).
$$

The corresponding geodesic distance can be written as

$$
d_R(A,B)=
\left\|\log(A^{-1/2}BA^{-1/2})\right\|_F
=\sqrt{\sum_{i=1}^n(\ln\lambda_i)^2}.
$$

$\|\cdot\|_F$ is the Frobenius norm, and $\lambda_i>0$ are the generalized eigenvalues of the matrix pair $(B,A)$, that is, they satisfy $Bv_i=\lambda_i Av_i$. If the matrices use the same feature definitions and unit system, the eigenvalues are relative scales and the distance is dimensionless. The formulas are based on Barachant et al. (2012, IEEE TBME, §III-B–C, Eq. 4) and pyRiemann Contributors (v0.8, distance\_riemann).

Important properties include symmetry, nonnegativity, the triangle inequality, and invariance under a common invertible congruence transformation:

$$
d_R(WAW^\top,WBW^\top)=d_R(A,B),
\qquad W\in\mathrm{GL}(n).
$$

Here the same invertible matrix $W$ is required to act on both matrices simultaneously. This does not guarantee invariance when training and test undergo different unknown transformations, nor invariance under channel removal, rank-reducing reference transformations, or nonlinear transformations. Therefore affine invariance cannot be interpreted directly as a guarantee of generalization across subjects, devices, or days. (Barachant et al., 2012, IEEE TBME, §III-C)

In addition, the distance is not the elementwise Euclidean distance $\|A-B\|_F$, nor the log-Euclidean distance $\|\log A-\log B\|_F$. The latter two correspond to different metrics and generally should not be mixed with it.

### Riemannian mean

Let the set of training matrices of class $k$ be $\{C_i:y_i=k\}$, where $y_i$ is the trial label. Its Riemannian mean, also called the Fréchet mean, is defined as

$$
M_k=\arg\min_{M\in\mathcal S_{++}^{n}}
\sum_{i:y_i=k}w_i d_R(M,C_i)^2,
$$

where $w_i>0$ and $\sum_{i:y_i=k}w_i=1$ within each class. For equal-weight training, $w_i=1/N_k$, where $N_k$ is the number of training trials in that class.

Under AIRM, the above mean of a finite set of SPD matrices exists and is unique. Two equally weighted matrices have an explicit expression:

$$
A\#B=A^{1/2}
(A^{-1/2}BA^{-1/2})^{1/2}A^{1/2}.
$$

In general, the mean of multiple matrices requires numerical solution. For positive scalars, the Riemannian mean reduces to the geometric mean. Unlike the arithmetic mean, it minimizes the sum of squared Riemannian distances rather than the sum of squared Euclidean distances. (Barachant et al., 2012, IEEE TBME, §III-D–E; pyRiemann Contributors, v0.8, mean\_riemann)

One iterative form corresponding to the above objective is given below as an illustration of the algorithm's principle:

$$
J_j=\sum_i w_i
\log(M_j^{-1/2}C_iM_j^{-1/2}),
$$

$$
M_{j+1}=M_j^{1/2}
\exp(\eta_j J_j)M_j^{1/2}.
$$

$j$ is the iteration index and $\eta_j>0$ is the step size; the weighted arithmetic mean can be used as the initial value. Stopping can be determined by combining $\|J_j\|_F$, the change in the objective function, and the iteration limit. This expression is organized from the exponential map, logarithmic map, and mean objective in the original paper (Eqs. 5, 6, 10); it does not mean that any fixed step size guarantees convergence. The specific step-size rule should follow the numerical implementation used.

### Minimum-distance decision

For a new trial covariance $C_*$, compute

$$
d_k=d_R(C_*,M_k),\qquad
\hat y=\arg\min_{k\in\{1,\ldots,K\}}d_k.
$$

$K$ is the number of classes. Since the distances are nonnegative, minimizing distance and minimizing squared distance yield the same class. Prototypes can be cached after training is complete, so the online stage does not need to recompute the class means of the training set. If distances are exactly tied, the implementation must specify a tie-breaking rule. (Barachant et al., 2012, IEEE TBME, Algorithm 1; pyRiemann Contributors, v0.8, MDM)

In pyRiemann v0.8, `predict_proba` applies a softmax transform to the negative squared distances, namely

$$
s_k=\frac{\exp(-d_k^2)}
{\sum_{\ell=1}^K\exp(-d_\ell^2)}.
$$

Such normalized scores do not automatically possess the calibration properties of true class posterior probabilities. If score thresholds are to be used for rejection or risk control, probability calibration and rejection performance should be validated independently. (pyRiemann Contributors, v0.8, MDM, predict\_proba)

## Implementation workflow and key parameters

### Training and inference workflow

1. Organize neural recordings by task events or sliding time windows; determine channels, referencing scheme, filter bands, artifact-handling rules, and labels.
2. Compute the covariance trial by trial; check matrix symmetry, finiteness, minimum eigenvalue, and rank, using shrinkage estimation or justified dimensionality reduction when necessary.
3. Group by training labels and estimate each class mean under the chosen metric; check iterative convergence.
4. Apply consistent signal preprocessing and matrix estimation to unseen trials.
5. Compute the distances from the matrix to each class mean and output the class corresponding to the minimum distance.
6. Evaluate classification, generalization, and runtime on independent data; closed-loop applications also require validating command generation and the feedback loop.

Sources: Barachant et al. (2012, IEEE TBME, Algorithm 1); pyRiemann Contributors (v0.8, Covariances; MDM). Data-quality checks and validation design are engineering implementation recommendations, not the entire experimental protocol of the original paper.

### Key parameters and configurations

| Parameter | Unit or type | Basis for setting and impact |
| --- | --- | --- |
| Number of channels $n$ | count | Determines matrix dimension; channel order and referencing scheme must be consistent |
| Sampling rate $f_s$ | Hz | Consistent with the window, frequency band, and filter implementation |
| Window length and position | s, samples | Affects covariance estimation stability, task information, and online latency |
| Sliding stride | s, samples | Online update frequency; overlapping windows are not independent trials |
| Filter band | Hz | Chosen based on paradigm, training data, and validation results |
| Covariance estimator | SCM, LWF, OAS, etc. | Check rank, eigenspectrum, and classification generalization |
| Normalization | none, trace normalization, etc. | May attenuate overall amplitude information; not a required step of AIRM |
| Mean and distance metric | e.g. `riemann` | The core of this node uses AIRM for both |
| Sample weights | nonnegative, dimensionless | Change within-class prototype estimation; not equivalent to a classification prior |
| Iteration tolerance and limit | numerical threshold, count | Balance mean-solving accuracy against training cost |

In pyRiemann v0.8, `MDM` defaults to `metric='riemann'` and allows the mean and distance metrics to be specified separately; the `mean_riemann` function signature gives `tol=1e-8` and `maxiter=50`. These are defaults of a specific software version, not recommended parameters for all data. (pyRiemann Contributors, v0.8, MDM; mean\_riemann)

### Software implementation reference

The following example shows how to call the verified pyRiemann v0.8 interfaces. The inputs `X_train` and `X_test` are three-dimensional arrays already split into independent trials and using the same channels and preprocessing rules, with shape `(n_trials, n_channels, n_times)`; `y_train` and `y_test` are the corresponding one-dimensional label arrays. The shrinkage estimator is an example configuration, not an original-study parameter. The example was not actually executed in this round's environment and is not a result of experimental reproduction.

```python
from pyriemann.estimation import Covariances
from pyriemann.classification import MDM
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, balanced_accuracy_score

# Adjustable configuration: pyRiemann 0.8 API
COV_ESTIMATOR = "lwf"
METRIC = "riemann"
N_JOBS = 1

def fit_and_evaluate(X_train, y_train, X_test, y_test):
    model = Pipeline([
        ("cov", Covariances(estimator=COV_ESTIMATOR)),
        ("mdm", MDM(metric=METRIC, n_jobs=N_JOBS)),
    ])
    model.fit(X_train, y_train)
    pred = model.predict(X_test)
    return model, {
        "accuracy": accuracy_score(y_test, pred),
        "balanced_accuracy": balanced_accuracy_score(y_test, pred),
    }
```

Interface sources: pyRiemann Contributors (v0.8, Covariances; covariances; MDM). For reproduction, the versions of Python, NumPy, SciPy, scikit-learn, and other dependencies should also be pinned, and the data version and preprocessing parameters recorded; this example does not include complete EEG preprocessing or a cross-validation protocol.

## Performance evaluation and quality control

### Classification performance

Let an independent test set contain $N$ trials with true labels $y_i$ and predictions $\hat y_i$. The classification accuracy is

$$
\mathrm{Acc}=\frac{1}{N}\sum_{i=1}^N
\mathbf 1(\hat y_i=y_i).
$$

For imbalanced tasks, balanced accuracy can also be computed:

$$
\mathrm{BA}=\frac1K\sum_{k=1}^K
\frac{\sum_{i:y_i=k}\mathbf 1(\hat y_i=k)}{N_k^{test}}.
$$

Here $N_k^{test}>0$ is the number of test-set samples of class $k$. The confusion matrix records the counts for each true class versus predicted class; the row/column meanings and the normalization direction should be stated when reporting.

The original MDRM study reported multiclass motor-imagery results using classification accuracy and confusion matrices (Barachant et al., 2012, IEEE TBME, §V-C, Tables I–V). Balanced accuracy is an additional evaluation convention recommended by this node, not a metric reported by that study.

### Validation design and data leakage

- Split data by trial, recording segment, session, or subject, choosing the evaluation level according to the target application; overlapping windows from the same trial should not enter both training and test.
- Filter-parameter selection, channel selection, parameters depending on all samples in normalization, class prototypes, and ERP templates should all be fitted within the corresponding training fold.
- Use inner validation to select parameters such as frequency band, window, and estimator, and outer testing to evaluate the fixed selection procedure; do not repeatedly modify the model based on test-set accuracy.
- Within-subject same-session validation, cross-session validation, and cross-subject validation should be reported separately. If unlabeled data from the target domain are used for alignment, data availability and the evaluation protocol should be stated, and this should not be mislabeled as a completely independent zero-calibration test.
- When comparing algorithms, keep data, labels, preprocessing, and data splits as consistent as possible; report per-subject results and the aggregation method.

The above are quality-control recommendations. For the specific cross-validation design of the original study, see Barachant et al. (2012, IEEE TBME, §V-A, §V-C).

### Numerical and real-time quality

The following quantities are recommended for recording:

| Check item | Interpretation |
| --- | --- |
| Minimum eigenvalue, condition number | Detect singular or ill-conditioned matrices; thresholds should be set according to scale and floating-point precision |
| Symmetry error | Check whether covariance construction or numerical operations break symmetry |
| Mean-iteration status | Check the stopping reason, objective function, and convergence |
| Within-class dispersion and between-class distance | Help diagnose whether a single prototype is sufficient; cannot replace independent classification evaluation |
| Difference between nearest and second-nearest distances | Can serve as a diagnostic of classification uncertainty; cannot be taken directly as a calibrated probability |
| Processing time | Measure window waiting, preprocessing, matrix computation, classification, and device feedback time separately |

Standard dense-matrix eigendecomposition becomes computationally expensive as matrix dimension grows. With fixed class prototypes, a typical prediction requires $K$ generalized eigenvalue computations; estimated as $O(Kn^3)$ with conventional dense algorithms, plus the cost of covariance construction. This is a complexity estimate based on the algorithm steps, not measured latency on any device. (Barachant et al., 2012, IEEE TBME, §IV-A)

## Relationship to brain–computer interfaces

### Motor-imagery decoding

Motor imagery (MI) may be accompanied by changes in the band power and spatial distribution of sensorimotor rhythms. MDM exploits these second-order statistical features through covariance matrices and outputs the class label corresponding to the preset imagery task. The original study validated this method on four-class motor-imagery EEG data. (Barachant et al., 2012, IEEE TBME, §§II, V)

Unlike common spatial pattern (CSP) methods, basic MDRM does not require learning a set of discriminative spatial filters; unlike tangent space linear discriminant analysis (TSLDA), it compares matrix distances directly and does not train a discriminative hyperplane in the tangent space. Both can be combined with different signal preprocessing or feature-enhancement approaches, but their performance should not be attributed directly to basic MDM.

### Event-related potential decoding

Discriminative information in event-related potential (ERP) tasks may depend on stimulus-locked average waveforms and temporal relationships. Using only trial-wise spatial covariance discards some of the relevant temporal information, so it cannot be assumed directly to suit all ERP classification tasks.

One extended feature-construction method computes a class ERP template $P$ from the training data, concatenates it with each trial $X_i$ along the channel dimension, and then estimates the covariance:

$$
\widetilde X_i=
\begin{bmatrix}P\\X_i\end{bmatrix}.
$$

This makes it possible to exploit cross-covariance features between the template and the trial, which are then passed to MDM for classification. The template must be estimated from training data and held fixed for independent testing; the increased feature dimension also affects matrix rank and computational cost. The `ERPCovariances` interface of pyRiemann v0.8 provides an implementation of this construction; the interface documentation supports the method description but is not evidence of clinical efficacy. (pyRiemann Contributors, v0.8, ERPCovariances)

### System output boundaries

MDM outputs a statistical prediction over predefined classes and can be used in BCI to select discrete control commands. It does not directly recognize arbitrary untrained thoughts, nor does it directly measure true intention. The basic algorithm has no temporal state-transition model or idle-state rejection mechanism; asynchronous continuous control requires additional handling of task-free periods, decision thresholds, and command timing. The related system policies should be validated separately.

## Representative studies and reproducibility information

### Barachant et al. (2012, IEEE TBME): MDRM validation on four-class motor imagery

- Data: BCI Competition IV Data Set IIa (officially also called 2a), 9 subjects, 22 EEG channels, sampling rate 250 Hz, with left-hand, right-hand, both-feet, and tongue motor-imagery tasks. The official data also include 3 EOG channels.
- Samples and split: the paper merged each subject's original training and test sets, giving 576 trials in total with 144 per class, and used 30-fold cross-validation; this is not an evaluation that directly retains the original competition training–test split.
- Preprocessing: fifth-order Butterworth band-pass filtering at 8–30 Hz, analyzing the 0.5–2.5 s interval after cue onset.
- Comparators: multiclass CSP + LDA (8 spatial filters); CSP\* + LDA (with a weighted false discovery rate criterion to select the number of filters); TSLDA.
- Evaluation: classification accuracy.

| Method | Mean accuracy (mean ± standard deviation, %) |
| --- | ---: |
| CSP + LDA | 64.6 ± 16.6 |
| CSP\* + LDA | 65.1 ± 17.9 |
| MDRM | 63.2 ± 15.2 |
| TSLDA | 70.2 ± 17.1 |

Sources: Barachant et al. (2012, IEEE TBME, §V-A, §V-C, Table I); BCI Competition IV Organizers (2008, Data sets 2a).

In this experiment, the mean accuracy of basic MDRM was slightly lower than both CSP comparators, while TSLDA had the highest mean. TSLDA's 70.2% must not be written as MDM's accuracy, nor can one assert on the basis of this single study that Riemannian classification outperforms CSP in all EEG tasks. The standard deviations in the table reflect between-subject variability, not confidence intervals of the mean. Because the cross-validation merged the original datasets, this table cannot serve as proof of strictly independent cross-session performance.

Reproduction entry points:

- [Original paper DOI](https://doi.org/10.1109/TBME.2011.2172210)
- [HAL author archive v1](https://hal.science/hal-00681328v1)
- [BCI Competition IV official data entry](https://www.bbci.de/competition/iv/index.html)
- [pyRiemann v0.8 MDM documentation](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.classification.MDM.html)

The algorithm, data description, and Table I in the HAL archive text have been verified; screenshot access to the PDF pages was restricted, so the table layout was not visually rechecked. The specific fold indices, complete original code, and runtime environment of the original study have not been verified. This node did not download the data or rerun the research experiments.

## Applicability limits and failure conditions

| Condition | Possible impact and countermeasures |
| --- | --- |
| Covariance not positive definite or near-singular | Matrix logarithm, inverse square root, or generalized eigenvalue computation may fail; check rank, referencing, bad channels, and estimator |
| Time window too short or too few effective samples | Covariance estimation is unstable; validate the window and shrinkage strategy according to temporal correlation, channel count, and task requirements |
| Artifacts or anomalous trials | Eye movements, EMG, etc. can alter covariance and affect prototypes; inspect artifacts, within-class outlier matrices, and preprocessing |
| Multimodal class distributions or differing dispersion | A single class mean may not adequately represent all samples; use independent validation to decide whether to adopt multiple prototypes or another classifier |
| Distribution shift across sessions or subjects | Mismatch between training prototypes and the target domain; cannot rely solely on the mathematical invariance of AIRM to guarantee generalization |
| Omitted features | Ordinary spatial covariance does not retain full temporal order, phase, or spectral information; choose an appropriate matrix representation for the paradigm |
| Biased training labels or evaluation protocol | Classification results may reflect task cues, artifacts, or data leakage rather than the intended neural activity |
| Unknown classes or idle states | Basic minimum-distance decisions usually still return a trained class; a rejection mechanism must be built and validated separately |
| Larger number of classes or matrix dimension | Increases storage, mean-estimation, and distance-computation costs; measure actual latency |

Sources: Barachant et al. (2012, IEEE TBME, §§II–VI); pyRiemann Contributors (v0.8, MDM; covariances; ERPCovariances). The failure conditions derived in the table from rank conditions and the nearest-prototype rule are mathematical or engineering applicability statements, not conclusions individually validated clinically in that paper.

The evidence included in this node supports the technical feasibility of specific EEG classification tasks; it is insufficient on its own to prove long-term independent use, clinical functional improvement, or stable performance in arbitrary cross-domain scenarios.

## References

| Cited in text | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Barachant et al., 2012, IEEE TBME) | Barachant A, Bonnet S, Congedo M, Jutten C. 2012. Multiclass Brain-Computer Interface Classification by Riemannian Geometry | IEEE Trans Biomed Eng, 59(4), 920–928; published online in 2011 | [DOI](https://doi.org/10.1109/TBME.2011.2172210); [PubMed](https://pubmed.ncbi.nlm.nih.gov/22010143/); [HAL v1](https://hal.science/hal-00681328v1/document#page=2) | Original method and experimental study | Verified the abstract and the text of §§II–VI, Algorithm 1, and Table I in the archive; PDF screenshots were restricted; supports the MDRM principle and the specific motor-imagery experiments |
| (BCI Competition IV Organizers, 2008, Data sets 2a) | BCI Competition IV Organizers. 2008. BCI Competition IV: Data sets 2a | Official competition webpage; Data sets section | [Official entry](https://www.bbci.de/competition/iv/index.html) | Official dataset materials | Verified channels, sampling rate, tasks, number of subjects, and data provider; does not support measured classification performance |
| (pyRiemann Contributors, v0.8, MDM) | pyRiemann Contributors. v0.8. pyriemann.classification.MDM | Versioned API documentation | [MDM](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.classification.MDM.html) | Official software documentation | Verified training, prediction, metric configuration, weights, and distance-scoring interfaces; code not executed |
| (pyRiemann Contributors, v0.8, distance\_riemann) | pyRiemann Contributors. v0.8. pyriemann.utils.distance.distance\_riemann | Versioned API documentation | [distance\_riemann](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.utils.distance.distance_riemann.html) | Official software documentation | Verified the AIRM generalized-eigenvalue distance formula; not a BCI performance study |
| (pyRiemann Contributors, v0.8, mean\_riemann) | pyRiemann Contributors. v0.8. pyriemann.utils.mean.mean\_riemann | Versioned API documentation | [mean\_riemann](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.utils.mean.mean_riemann.html) | Official software documentation | Verified the weighted-mean objective, initialization, and function-signature defaults |
| (pyRiemann Contributors, v0.8, Covariances) | pyRiemann Contributors. v0.8. pyriemann.estimation.Covariances | Versioned API documentation | [Covariances](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.estimation.Covariances.html) | Official software documentation | Verified input/output dimensions and the covariance transformation interface |
| (pyRiemann Contributors, v0.8, covariances) | pyRiemann Contributors. v0.8. pyriemann.utils.covariance.covariances | Versioned API documentation | [covariances](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.utils.covariance.covariances.html) | Official software documentation | Verified estimator configurations such as SCM, LWF, and OAS; does not prove that any estimator is universally optimal |
| (pyRiemann Contributors, v0.8, ERPCovariances) | pyRiemann Contributors. v0.8. pyriemann.estimation.ERPCovariances | Versioned API documentation | [ERPCovariances](https://pyriemann.readthedocs.io/en/v0.8/generated/pyriemann.estimation.ERPCovariances.html) | Official software documentation | Verified ERP-template augmented covariance construction and fitting interfaces; not a source of clinical efficacy |
