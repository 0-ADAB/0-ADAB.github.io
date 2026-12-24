---
publish: true
type: method
title: Uncertainty Estimation and Out-of-Distribution Detection
description: Estimate the trustworthiness of neural decoding predictions, identify anomalous inputs relative to the training distribution, and evaluate reliability under uncertainty and distribution shift through independent validation.
aliases:
- Uncertainty quantification
- Uncertainty estimation
- Out-of-distribution detection
- OOD detection
- UQ
review_status: needs_review
agent: GPT-6.2
---

# Uncertainty Estimation and Out-of-Distribution Detection

> **One-sentence introduction:** Uncertainty quantification (UQ) describes the degree of uncertainty in decoding predictions, and out-of-distribution detection (OOD detection) identifies inputs that do not conform to the known training distribution; the two can provide evidence for reliable control of brain-computer interfaces (BCIs), but cannot guarantee detection of all errors or all unfamiliar brain states (Gal & Ghahramani, 2016, ICML; Mulder et al., 2026, J Neural Eng).

## Quick Understanding

Even if a motor imagery classifier has learned only left hand and right hand, it will output a left- or right-hand probability for EEG from foot motor imagery. The output space of a classification network is predefined and does not automatically add an "unknown" class just because the input is unfamiliar. [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] detection branches can be built outside the decoder: estimate whether the model disagrees substantially, whether input features are far from training samples, and whether probabilities represent true accuracy, yielding risk information separately. These quantities are not synonyms (Hendrycks & Gimpel, 2017, ICLR; Mulder et al., 2026, J Neural Eng).

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] estimation serves decision-making but is not equivalent to a rejection rule. The former produces probabilities, intervals, scores, or alarms; the latter chooses to execute, wait, remeasure, or reject according to task costs. Even if a detection score can rank anomaly degree, it cannot necessarily be interpreted as an error probability.

## Method Objectives and Applicable Conditions

### 1. Inputs, Outputs, and Problem Definition

Let the source training data be $\mathcal D_s=\{(x_i,y_i)\}_{i=1}^n$, where $x$ can be an EEG window, ECoG features, intracortical neural population counts, or a history sequence, and $y$ is the target such as class, velocity, or trajectory. The source joint distribution is $P_s(X,Y)$ and the target distribution is $P_t(X,Y)$.

| Problem | Question to answer | Output | Cannot directly imply |
| --- | --- | --- | --- |
| Predictive uncertainty | Given the current input, how uncertain is the prediction? | Predictive distribution, variance, entropy | That the input necessarily belongs to out-of-distribution |
| Probability calibration | Do predicted probabilities agree with empirical accuracy? | Calibrated probabilities, reliability curve | That an individual prediction is necessarily correct |
| OOD detection | Does the input deviate from an explicitly defined reference distribution? | Anomaly score, binary alarm | Cause of the shift or true intention |
| Error detection | Is the current decoding likely to be wrong? | Error risk score | That all errors are OOD |
| Drift monitoring | Have the distribution or performance changed over time? | Window statistics, change alarm | That the model must be updated immediately |

(Hendrycks & Gimpel, 2017, ICLR; Guo et al., 2017, ICML; Ovadia et al., 2019, NeurIPS)

### 2. Reference Distributions in BCI

- **Covariate shift:** Input statistics change, for example electrode impedance, posture, session, and recording units. In the strict covariate shift model $P_t(X)\ne P_s(X)$ while $P_t(Y\mid X)=P_s(Y\mid X)$; real recordings do not necessarily satisfy the latter.
- **Label prior change:** The proportion of instructions chosen by the user changes; even if class-conditional distributions are stable, posterior probabilities still change.
- **Concept change:** The mapping between the same features and intention changes, including mapping changes caused by learning, fatigue, or strategy change. Monitoring only marginal features cannot guarantee detection of this change.
- **Semantic OOD:** Activity outside the training label space, for example an untrained motor imagery type.
- **Quality anomaly:** Saturation, detachment, severe motion artifacts, or signal loss. These can first be identified with independent signal quality criteria, without waiting for a neural network to give an anomaly score.

The above situations need separately designed validation; one should not define every cross-session sample as OOD that needs rejection. The source distribution, target operating domain, and allowed range of variation are explicitly specified by the actual task (Ovadia et al., 2019, NeurIPS; Mulder et al., 2026, J Neural Eng).

## Basic Principles

### 1. Predictive Distribution and Two Types of Uncertainty

For a conditional model with parameters $\theta$, the Bayesian posterior predictive is

$$
p(y\mid x,\mathcal D_s)=\int p(y\mid x,\theta)p(\theta\mid\mathcal D_s)d\theta .
$$

The posterior is determined jointly by the prior and the likelihood. Model parameter uncertainty (epistemic uncertainty) relates to finite samples, non-identifiable parameters, and insufficient model knowledge; data uncertainty (aleatoric uncertainty) describes randomness or unpredictability in the model's conditional distribution. The division of the two depends on the input condition and the chosen model; a given number cannot be interpreted as a definite proportion of physiological noise (Kendall & Gal, 2017, NeurIPS; Gal & Ghahramani, 2016, ICML).

For a scalar continuous target, let the parameter-conditional mean be $\mu_\theta(x)$ and the conditional variance be $\sigma_\theta^2(x)$. By the law of total variance:

$$
\operatorname{Var}(Y\mid x,\mathcal D_s)=
\mathbb E_{\theta}[\sigma_\theta^2(x)]
+\operatorname{Var}_{\theta}[\mu_\theta(x)].
$$

The first term is the average conditional variance within the assumed probability model, and the second is the variance of the predictive mean caused by parameter variation. If the model outputs only a mean, the dispersion of repeated predictions cannot automatically estimate all data noise. For multidimensional motor targets, variance can be replaced by a covariance matrix; uncertainty in correlated directions is sometimes more important than independent-axis variances.

Taking heteroscedastic Gaussian regression as an example, the network outputs a mean $\mu$ and log-variance $s=\log\sigma^2$; the single-sample negative log-likelihood (constants omitted) is

$$
\ell=\frac12[e^{-s}(y-\mu)^2+s].
$$

The residual term and the variance penalty jointly constrain the estimate. Too small a variance amplifies errors, while too large a variance is also penalized. This form cannot automatically describe multimodal intentions, heavy-tailed errors, or unseen behaviors; the likelihood model must be tested against data (Kendall & Gal, 2017, NeurIPS; Lakshminarayanan et al., 2017, NeurIPS).

### 2. Classification Predictive Entropy and Mutual Information

Let there be $K$ classes and $M$ parameter samples or model members, with member outputs $p_m(k\mid x)$:

$$
\bar p_k=\frac1M\sum_{m=1}^M p_m(k\mid x),\qquad
H(\bar p)=-\sum_{k=1}^K\bar p_k\log\bar p_k.
$$

High predictive entropy indicates dispersed class probabilities, with range $[0,\log K]$ (unit nat when using natural logarithm). The mean member entropy describes uncertainty within each member; predictive entropy minus mean member entropy is

$$
I_{\rm approx}=H(\bar p)-\frac1M\sum_{m=1}^M H(p_m)
$$

Under the assumption of samples from the true posterior, this is the conditional mutual information between class and model parameters; for an independent ensemble it is a disagreement proxy and does not equal the exact Bayesian posterior mutual information. When both members predict the same class with high probability, disagreement is small; when two members are each very confident but give different classes, disagreement is large. When all members make the same mistake, disagreement may still be low (Gal & Ghahramani, 2016, ICML; Lakshminarayanan et al., 2017, NeurIPS).

### 3. Approximate Implementations of Model Uncertainty

| Method | Computation mechanism | Training and inference requirements | Main boundaries |
| --- | --- | --- | --- |
| MC dropout | Keep dropout at test time and run multiple stochastic forward passes | Use corresponding dropout during training; sample at inference | Approximate posterior depends on network and regularization; samples may be highly correlated |
| Bayesian neural network | Assign distributions to weights and approximate the posterior by variational inference etc. | Prior, likelihood, approximation family, and training objective | Posterior approximation and prior mismatch |
| Deep ensemble | Independently train multiple networks and average predictive distributions | Multiple trainings, multi-model deployment | Not necessarily strict Bayesian samples; shared data bias |
| Single-model probabilistic regression | Output distribution parameters such as mean and conditional variance | Probabilistic loss | Only one conditional distribution, insufficient coverage of parameter uncertainty |

(Gal & Ghahramani, 2016, ICML; Lakshminarayanan et al., 2017, NeurIPS; Ma et al., 2023, IEEE TNSRE)

Variational Bayesian models are often trained by maximizing the evidence lower bound:

$$
\mathcal L_{\rm ELBO}=
\mathbb E_{q_\phi(\theta)}[\log p(\mathcal D_s\mid\theta)]
-D_{\rm KL}(q_\phi(\theta)\Vert p(\theta)).
$$

Here $q_\phi$ is a computable posterior approximation. The KL term constrains deviation from the prior; the KL value should not be used directly as an OOD sample score. At prediction time, average probabilities rather than averaging logits first and then applying softmax; the two operations are generally not equivalent.

### 4. Probability Calibration

The ideal top-label calibration relation for classification is

$$
P(Y=\hat Y\mid \hat p=c)=c.
$$

It describes the population of samples with the same confidence level, not a promise for a single neural state. Temperature scaling minimizes negative log-likelihood on an independent calibration set to find a positive temperature $T$:

$$
p_T(k\mid x)=\frac{\exp(a_k(x)/T)}{\sum_j\exp(a_j(x)/T)}.
$$

$a_k$ are logits; a shared temperature does not change the class ranking of a single sample. $T>1$ makes the distribution flatter. Improved calibration on source validation data does not imply that calibration remains valid across persons, across days, or for unknown classes (Guo et al., 2017, ICML; Ovadia et al., 2019, NeurIPS).

### 5. OOD Scores: Probability, Energy, and Features

Maximum softmax probability (MSP) baseline:

$$
s_{\rm MSP}(x)=1-\max_k p(k\mid x).
$$

Higher scores are defined as more anomalous. This method requires no additional training, but softmax only measures the relative advantage among known classes; shifting all logits together leaves probabilities unchanged, so inputs far from the training set may also be highly confident (Hendrycks & Gimpel, 2017, ICLR).

The energy score uses unnormalized logits:

$$
E(x)=-T\log\sum_{k=1}^{K}\exp(a_k(x)/T).
$$

Under Liu et al.'s convention, larger energy can serve as the anomalous direction; actual deployment still requires checking the direction and threshold. Logit scale, common bias, and temperature differ across models and alter the energy, so uncalibrated numeric thresholds cannot be shared. That study was validated mainly on generic classification tasks; its performance cannot be directly transferred to EEG (Liu et al., 2020, NeurIPS).

Representation-distance detection can fit class centers and covariances in training features $z=f_\theta(x)$, for example

$$
s_D(x)=\min_k (z-\mu_k)^\top(\Sigma_k+\epsilon I)^{-1}(z-\mu_k).
$$

This is a regularized implementation of Mahalanobis distance. When covariance dimension exceeds the effective sample size, rank deficiency must be handled; feature layer, regularization strength, center estimation, and reference classes are all determined on training/validation sets. Distance represents deviation in the feature space chosen by the model; if the encoder happens to ignore the anomalous direction, distance may fail. This is a distance definition and engineering usage condition, not a validated BCI-specific performance claim.

### 6. Time Series and Continuous Decoding

For a state-space decoder, the predictive distribution can explicitly include the motor-state posterior covariance; for example, the innovation covariance $S_t$ of a linear Gaussian Kalman model can be used to standardize the observation residual $e_t=y_t-H\hat z_{t|t-1}$. Under the correct model and non-degenerate covariance, the reference distribution of $e_t^\top S_t^{-1}e_t$ is determined by the observation dimension. Model mismatch, correlated residuals, and non-Gaussian peaks break the nominal distribution. It is an observation anomaly monitoring quantity, not a direct label of intention error. The basic premises of linear Gaussian decoding are in (Wu et al., 2006, Neural Comput).

## Implementation Workflow and Key Parameters

### 1. Establishing an Explicit Detection Task

1. Freeze signal preprocessing, target label definition, and allowed operating domain; determine the actual meaning of ID data and OOD data.
2. Split data by person, day, session, or complete trial. Group before sliding windows; overlapping windows from the same raw trial cannot be split between training and test.
3. Fit the decoding model and OOD reference features on the training set; determine temperature, distance regularization, and alarm threshold on a separate validation set.
4. If known anomalies are used for threshold fitting, declare them as a development OOD set; set up a separate independent test set with unseen anomalies.
5. Compute predictive distributions, quality flags, and anomaly scores on the test stream according to actual availability times; retain raw scores, final decisions, true labels (if obtainable), and timestamps.
6. Report fixed-threshold performance and separately evaluate model discrimination, calibration, OOD separation, and downstream control outcomes.

This is an engineering organization workflow based on probability calibration, data shift validation, and leave-one-class-out experiments (Guo et al., 2017, ICML; Ovadia et al., 2019, NeurIPS; Mulder et al., 2026, J Neural Eng).

### 2. Key Configuration and Logging

| Parameter | Practical meaning | Basis for setting |
| --- | --- | --- |
| Number of samples $M$ | Number of MC forward passes or ensemble members | Score stability and real-time compute budget; report count and random seed |
| dropout probability | Random masking proportion | Model training configuration; do not arbitrarily increase only at inference |
| Temperature $T$ | Probability scale of logits | NLL of an independent ID calibration set |
| OOD threshold $\tau$ | Mark anomaly when exceeding threshold | ID false-alarm tolerance or actual error cost; frozen on test set |
| Temporal aggregation window | Statistical range of multiple prediction scores | Independent validation of latency, missed detections, and false alarms |
| Distance regularization $\epsilon$ | Covariance stabilization strength | Training sample size, feature rank, and independent validation |
| Recovery condition | Rule for returning to normal state after an alarm | Continuous-stream validation and control-system constraints |

For MC dropout, the train/inference mode must be explicitly controlled: stochastic dropout sampling must not cause batch normalization layers to update running statistics without verification. For ensembles, save each member's weights and preprocessing version, and report total compute latency rather than single-member latency. Temporal averaging can reduce momentary fluctuation but increases anomaly detection latency, and overlapping windows have fewer effectively independent samples.

### 3. Quality Control During Continuous Operation

Record quality anomalies separately from OOD; for example, missing channels should not merely be proxied by high entropy. For continuous control, compute the current valid input, model prediction, quality, and anomaly flags; the rejection action should be defined by an independent control policy. After updating the model, old thresholds may no longer apply, and calibration and alarm behavior need re-validation. The above are engineering implementation suggestions, not safety-validation results of any closed-loop BCI.

## Performance Evaluation and Quality Control

### 1. Probability Quality

Multiclass negative log-likelihood and Brier score (convention without normalization by class count):

$$
{\rm NLL}=-\frac1n\sum_{i=1}^n\log p_{i,y_i},\qquad
{\rm BS}=\frac1n\sum_{i=1}^n\sum_{k=1}^{K}(p_{ik}-\mathbb1[y_i=k])^2.
$$

Both are probabilistic prediction scores; values under different class proportions, class counts, and task difficulties are not directly comparable. Expected calibration error (ECE) uses confidence binning:

$$
{\rm ECE}=\sum_{b=1}^{B}\frac{n_b}{n}
|\operatorname{acc}(b)-\operatorname{conf}(b)|.
$$

ECE depends on the number of bins, binning method, and sample size, and top-label ECE may mask class-specific miscalibration; it should be reported together with reliability curves and NLL/Brier (Guo et al., 2017, ICML; Ovadia et al., 2019, NeurIPS).

### 2. OOD Detection Performance

Explicitly define OOD as positive, with higher scores meaning more anomalous:

- AUROC is the probability that a random OOD sample scores higher than a random ID sample (ties count as half); it does not represent accuracy at a fixed threshold.
- AUPRC is sensitive to anomaly prevalence; report the positive proportion and which class is treated as positive.
- FPR@95TPR is the ID false-positive rate when 95% of positives are detected; different papers may use ID as positive, so the direction must be checked.
- At the actual threshold, report OOD detection rate, ID false-positive rate, known-task performance, detection latency, alarms per hour, and duration of consecutive false alarms.
- If detecting errors rather than OOD, metrics must be recomputed using prediction correct/incorrect as the independent label; do not mix results.

(Hendrycks & Gimpel, 2017, ICLR; Mulder et al., 2026, J Neural Eng)

### 3. BCI-Specific Evaluation Requirements

Use different tests such as leave-one-session-out, leave-one-subject-out, leave-one-class-out, and untrained artifacts. Report the distribution of per-person metrics, performance of difficult users, and source-domain performance separately. Confidence intervals use the subject/session as the resampling unit, rather than treating correlated EEG windows as independent observations.

For continuous movement prediction, report empirical coverage of prediction intervals, interval width, and task error; merely widening intervals can raise coverage while losing practical utility. Outcomes after rejection should report the risk of accepted samples and coverage over all samples, while monitoring pauses caused by rejection. Offline per-window AUROC cannot replace continuous closed-loop stability experiments.

## Relation to Brain-Computer Interfaces

- P300 spelling or selection: uncertainty may reflect insufficient evidence for a classification, but weak P300, attention decline, and unfamiliar signals are not the same event.
- Asynchronous motor imagery: untrained intentions, rest, and artifacts need to be defined as different evaluation scenarios; in particular, when rest is a known non-control state it need not be called OOD.
- Intracortical continuous control: parameter posteriors, state covariance, and anomalous residuals can serve reliability monitoring, but end-to-end control consequences must be measured.
- Individualization and online adaptation: alarms may trigger a candidate recalibration workflow; model predictions for unknown intentions cannot be used directly as reliable training labels.

(Ma et al., 2023, IEEE TNSRE; Mulder et al., 2026, J Neural Eng; Wu et al., 2006, Neural Comput)

## Representative Studies and Reproducibility Information

### 1. Bayesian P300 Decoding

In P300 detection, Ma et al. represented CNN weights as probability distributions, formed predictive sets via Monte Carlo sampling, and separately used weight uncertainty to support pruning and predictive uncertainty to reject unreliable decisions. The PubMed abstract reports improvements in detection and overfitting resistance relative to point-estimate networks. The abstract does not provide the complete number of trials, rejection curves, and model hyperparameters verifiable for this node, so no numbers are filled in, and the classification experiment is not treated as long-term closed-loop validation (Ma et al., 2023, IEEE TNSRE).

### 2. Novel-Class Detection in Motor Imagery: Direct Evidence from 2026

Mulder et al. held out one MI class from the training classes and tested whether the model could discover unknown classes via uncertainty. The paper compares seven OOD methods and one enhancement strategy. The study found that high intrinsic variability of known classes can make their scores higher than those of unknown classes; under easier-to-decode subject/model conditions, the known-task AUROC of MC dropout and ensemble can exceed 0.9, while OOD separation performance reaches at most about 0.7. The two metrics measure different goals and are not the same classification accuracy. The full text of the original preprint (March 4, 2026) was available; PubMed also has a journal index, and the journal webpage was inaccessible this round. This conclusion should not be extrapolated as an upper limit on OOD detection for all brain states (Mulder et al., 2026, J Neural Eng).

### 3. General Model Calibration and Shift Benchmarks

Guo et al. examined probability calibration of modern networks and gave single-parameter temperature scaling; Ovadia et al. further evaluated predictive reliability under data shift. The latter found that source-domain calibration does not guarantee preservation under shift, and that ensembles of multiple models showed strong robustness in their tasks. This is methodological evidence, not a BCI performance experiment (Guo et al., 2017, ICML; Ovadia et al., 2019, NeurIPS).

## Applicability Limits and Failure Conditions

1. **Unknown distributions cannot be exhausted:** A detector only has validated performance on the specified reference and test anomalies.
2. **Model errors and anomalies are not equivalent:** In known tasks, weak signals or class overlap can produce high uncertainty, while unfamiliar samples may have low uncertainty. The MI leave-class-out experiment directly illustrates this limitation (Mulder et al., 2026, J Neural Eng).
3. **Shared bias:** Sampling models and ensemble models may be jointly overconfident on the same unfamiliar input.
4. **Threshold transfer:** Both probability calibration and anomaly thresholds depend on the data distribution; promises based on source-domain false-alarm rates do not automatically hold in the target domain (Ovadia et al., 2019, NeurIPS).
5. **Identifiability of uncertainty decomposition:** Predictive noise, omitted conditions, and model errors may jointly change the estimate, so a definite neurophysiological cause cannot be inferred from it.
6. **Limits of label-free performance monitoring:** There is no universal one-to-one correspondence between changes in input distribution statistics and target error rates; periodic true-task validation is needed.
7. **Evidence gaps:** There is a lack of long-term online OOD safety benefits, unified benchmarks, and end-to-end latency measurements across populations that this node independently verified. This cannot be used to claim that such evidence does not exist in the current research field.

Related topics (to be confirmed across the whole base): confidence thresholds and rejection, online decoder updating, semi-supervised and weakly supervised calibration, cross-session feature alignment.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Gal & Ghahramani, 2016, ICML | Gal Y; Ghahramani Z (2016). Dropout as a Bayesian Approximation: Representing Model Uncertainty in Deep Learning | PMLR 48:1050–1059 | https://proceedings.mlr.press/v48/gal16.html | Original method | Conference abstract and bibliographic information; approximate Bayesian interpretation of dropout, not a BCI validation |
| Kendall & Gal, 2017, NeurIPS | Kendall A; Gal Y (2017). What Uncertainties Do We Need in Bayesian Deep Learning for Computer Vision? | NeurIPS 30 | https://proceedings.neurips.cc/paper\_files/paper/2017/file/2650d6089a6d640c5e85b2b88265dc2b-Paper.pdf | Original method | Retrieved body snippets; two types of uncertainty and probabilistic loss, vision tasks |
| Lakshminarayanan et al., 2017, NeurIPS | Lakshminarayanan B; Pritzel A; Blundell C (2017). Simple and Scalable Predictive Uncertainty Estimation using Deep Ensembles | NeurIPS 30 | https://proceedings.neurips.cc/paper/2017/hash/9ef2ed4b7fd2c810847ffa5fa85bce38-Abstract.html | Original method | Conference record and preprint abstract; ensemble prediction, not BCI |
| Hendrycks & Gimpel, 2017, ICLR | Hendrycks D; Gimpel K (2017). A Baseline for Detecting Misclassified and Out-of-Distribution Examples in Neural Networks | ICLR 2017; preprint 2016 | https://arxiv.org/abs/1610.02136 | Original method | Abstract; maximum-probability baseline and two detection goals |
| Guo et al., 2017, ICML | Guo C; Pleiss G; Sun Y; Weinberger KQ (2017). On Calibration of Modern Neural Networks | ICML 2017 | https://arxiv.org/abs/1706.04599 | Original study | Abstract; temperature scaling and calibration, does not prove cross-domain validity |
| Ovadia et al., 2019, NeurIPS | Ovadia Y et al. (2019). Can You Trust Your Model's Uncertainty? Evaluating Predictive Uncertainty Under Dataset Shift | NeurIPS 32 | https://arxiv.org/abs/1906.02530 | Benchmark study | Abstract and authors' research description; calibration and ensemble comparison under data shift |
| Liu et al., 2020, NeurIPS | Liu W; Wang X; Owens JD; Li Y (2020). Energy-based Out-of-distribution Detection | NeurIPS 33 | https://arxiv.org/abs/2010.03759 | Original method | Conference record and body index snippets; energy score, not BCI |
| Ma et al., 2023, IEEE TNSRE | Ma R et al. (2023). Bayesian Uncertainty Modeling for P300-Based Brain-Computer Interface | IEEE Trans Neural Syst Rehabil Eng 31:2789–2799 | https://doi.org/10.1109/TNSRE.2023.3286688 | Original BCI study | PubMed abstract; Bayesian CNN, pruning, rejection |
| Mulder et al., 2026, J Neural Eng | Mulder MQ; Valdenegro-Toro M; Sburlea AI; de Jong IP (2026). The Challenge of Out-of-Distribution Detection in [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] BCIs | J Neural Eng; preprint arXiv:2603.13324 | https://pubmed.ncbi.nlm.nih.gov/42790484/；https://arxiv.org/abs/2603.13324 | Original BCI study | Preprint body, journal index abstract; leave-one-class-out, cannot be equated with arbitrary unknown states |
| Wu et al., 2006, Neural Comput | Wu W et al. (2006). Bayesian Population Decoding of Motor Cortical Activity Using a Kalman Filter | Neural Comput 18:80–118 | https://pubmed.ncbi.nlm.nih.gov/16354382/ | Original study | Abstract and body index; linear Gaussian state decoding, OOD detection not validated |
