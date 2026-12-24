---
publish: true
type: method
title: Semi-Supervised and Weakly Supervised Calibration
description: Calibration methods, noise modeling, and independent evaluation in BCI using a small number of true labels, unlabeled recordings, pseudo-labels, structural constraints, error-related potentials, and language proxies.
aliases:
- Semi-supervised calibration
- Weakly supervised calibration
- Semi-supervised BCI learning
- Weak supervision
- Semi-supervised calibration
review_status: needs_review
agent: GPT-6.2
---

# Semi-Supervised and Weakly Supervised Calibration

> **One-sentence introduction:** Semi-supervised and weakly supervised calibration (Semi-supervised and weakly supervised calibration) uses limited trustworthy labels, unlabeled neural data, and incomplete or potentially erroneous task constraints, feedback, and proxy labels to estimate a decoding mapping suited to the current user, thereby reducing the burden of dedicated labeling and calibration (Gu et al., 2013, IEEE Trans Biomed Eng; Spüler et al., 2012, PLoS One).

## Quick Understanding

Conventional supervised calibration requires the user to repeatedly perform tasks with known categories or targets. During real-world unconstrained operation, the system can often continuously acquire neural recordings without knowing the user's true intent at each moment. Semi-supervised learning (Semi-supervised learning, SSL) combines a small number of labeled samples with a large number of unlabeled samples; weak supervision (Weak supervision) makes use of supervision that is not fully accurate, incomplete, or coarse-grained, such as spelling structure, error-related potentials (ErrP), user confirmation, or task goals.

These two classes of methods can be combined: first train a model with a small number of true labels, then generate pseudo-labels from unlabeled data collected during unconstrained use, and correct them with language or task feedback. One should distinguish not requiring a dedicated calibration phase, not requiring true labels in the target domain, and not requiring any target data. Gu et al.'s online P300 study and Fan et al.'s long-term handwriting communication study demonstrate different ways of reducing calibration burden, but neither implies that true intent can be unconditionally recovered in arbitrary tasks (Gu et al., 2013, IEEE Trans Biomed Eng; Fan et al., 2023, NeurIPS).

## Method Objectives and Applicability Conditions

### Objects and Definitions of Information

- Input: neural trials or time windows $x$, a small number of trustworthy task labels, unlabeled inputs, an optional source-user model, stimulus coding, language context, behavioral goals, user confirmation/correction, ErrP and its detection confidence.
- Output: a target individualized model, pseudo-label or soft-label distributions, sample quality and provenance weights, adaptation data and update logs, and independent task performance.
- Objects: the main evidence comes from EEG P300, c-VEP, motor imagery (MI), and intracortical handwriting communication. The weak supervision available differs across paradigms.
- Objective: achieve usable decoding with a limited number of true target labels while controlling bias caused by erroneous labels and unreliable priors.
- Scope: this node focuses on training information and its reliability; the online decoder updating node covers the timing of parameter updates, transfer learning and domain adaptation cover cross-domain sources, and confidence thresholding and rejection cover final decisions. Rejecting a training sample does not necessarily lead to rejection of a user command.

| Form of information | Examples | Limitation of supervision |
| --- | --- | --- |
| Complete annotation | Known target character or cue category | Cues do not necessarily reflect actual cognitive behavior |
| Unlabeled data | EEG during unconstrained operation | Only the input distribution can be observed |
| Inaccurate labels | Predictions of an old classifier, outputs of a correction model | Errors depend on the model and input state |
| Partial labels | Exclusion of one incorrect category | Multi-class tasks still have multiple candidates |
| Coarse-grained labels | Overall labels for a trial, sentence, or time block | Cannot directly specify the label of each window |
| Structural constraints | Correspondence between P300 characters and flash groups | Depends on the experimental coding and attentional strategy |
| Feedback signals | ErrP, user confirmation, task reward | Feedback delay, false detection, and difficulty of attribution |

If the source domain is labeled while the target domain has no true labels at all, this is usually unsupervised domain adaptation according to target-domain information; if the entire training process has both true-labeled and unlabeled data, it can be called semi-supervised from the perspective of algorithmic information. Nomenclature in the literature is not fully consistent, and the actual information-access rules should govern (Lu et al., 2009, IEEE Trans Neural Syst Rehabil Eng; Lotte et al., 2018, J Neural Eng).

## Basic Principles

### 1. Identifiability Conditions of Semi-Supervised Learning

Define the trusted labeled set $D_L=\{(x_i,y_i)\}_{i=1}^{n_L}$, the unlabeled set $D_U=\{u_j\}_{j=1}^{n_U}$, and classes $y\in\{1,\ldots,K\}$. Unlabeled data provide only $p(x)$ and cannot in general determine $p(y\mid x)$. Typical SSL exploits additional assumptions such as clustering, low-density separation, local smoothness, label-preserving augmentation, or shared generative models.

For example, when the feature marginal distributions of two classes are identical and their labels are interchangeable, even infinite unlabeled data cannot determine the correct mapping from the marginals alone. If the initial labels cover only easily decoded user states or categories, a semi-supervised model may continue to fail in other states. This counterexample illustrates the role of model assumptions and trusted labels; it is not a specific BCI experiment.

General objective:

$$
\mathcal L(\theta)=\frac1{n_L}\sum_i \ell(y_i,p_\theta(\cdot\mid x_i))
+\lambda_U \mathcal L_U(\theta)+\lambda_R\Omega(\theta).
$$

$\mathcal L_U$ is the unlabeled constraint; $\lambda_U,\lambda_R$ are determined by loss normalization and model scale. If $n_L=0$, the supervised averaging term in the above equation cannot be used; a source model, task constraints, or an identifiable prior must be provided separately. More unlabeled samples do not automatically mean more reliable information (Sohn et al., 2020, NeurIPS; Kindermans et al., 2012, PLoS One).

### 2. Self-Training and Confidence Filtering

Self-training first trains a teacher $p_{\theta_0}$ with trusted labels or a source model, and generates for unlabeled samples

$$
\tilde y_j=\arg\max_k p_{\theta_0}(k\mid u_j),\qquad
c_j=\max_k p_{\theta_0}(k\mid u_j).
$$

For samples satisfying $c_j\ge\tau$ and passing quality checks, form a set $A$ and train

$$
L_U=-\frac1{|A|}\sum_{j\in A}w_j\log p_\theta(\tilde y_j\mid u_j).
$$

$w_j\ge0$ can be determined from external evidence or class-balancing rules; if $A$ is empty, this term should be skipped. Normalization by the number of selected samples is used here as an example; implementations that normalize by the full unlabeled batch size or the sum of weights change the effective loss weight. The actual convention should be reported.

Soft labels can take the teacher distribution $q_j(k)$ and train with $-\sum_k q_j(k)\log p_\theta(k\mid u_j)$. Soft labels preserve the teacher's uncertainty but may still deviate systematically from the truth. The teacher may be fixed or updated periodically; an exponential moving average teacher $\bar\theta_{t+1}=\alpha\bar\theta_t+(1-\alpha)\theta_{t+1}$ is a general stabilization choice that requires consistent parameter coordinates and does not guarantee correct pseudo-labels.

P300 self-training has a stimulus–character structure, allowing target/non-target flashes to be relabeled after a selection rather than accepting each high-scoring window independently. Gu et al. used a sequentially updated LS-SVM; Gao et al. performed online self-training on top of a pretrained CNN (Gu et al., 2013, IEEE Trans Biomed Eng; Gao et al., 2023, IEEE Trans Neural Syst Rehabil Eng).

### 3. Error Propagation and Sample Selection Bias

Let $G=1$ denote passing the pseudo-label gate and $E=\mathbf1(\tilde Y\ne Y)$. The pseudo-label error rate is

$$
e_{\rm pseudo}=P(E=1\mid G=1),\quad c_{\rm pseudo}=P(G=1).
$$

The two must be evaluated jointly. Raising the threshold usually reduces coverage, but can reduce the error rate only when the confidence scores have valid ranking. If confidence is not calibrated, $c_j=0.95$ does not mean that the sample has a 95% probability of being correct.

If acceptance rates differ across classes,

$$
P(Y=k\mid G=1)=\frac{P(G=1\mid Y=k)P(Y=k)}{P(G=1)}.
$$

Even if all selected labels are correct, class proportions may change. For tasks such as P300, where positive and negative samples are highly imbalanced, preserving the event structure is especially important; for unconstrained MI, idle samples may far outnumber control samples. Confidence-based selection may chronically exclude difficult classes or low-SNR users, creating self-reinforcement.

A simplified noise model: in binary classification, labels are flipped with probability $\epsilon$ independent of the input and true class; then

$$
P(\tilde Y=1\mid x)=\epsilon+(1-2\epsilon)P(Y=1\mid x).
$$

When $\epsilon<1/2$, the 0.5 decision boundary in the ideal population still corresponds to the 0.5 boundary of the true labels, but the probabilities have changed; when $\epsilon=1/2$ the labels contain no information about it. Real pseudo-label noise usually varies with input, class, and time, and is far from satisfying the symmetric independence condition, so this cannot guarantee that self-training will work. Lotte et al.'s review notes successful studies of semi-supervised adaptation for ERP, as well as cases where offline LDA adaptation for MI failed because of erroneous labels (Lotte et al., 2018, J Neural Eng).

### 4. Consistency Regularization and Graph Propagation

Consistency regularization requires that label-preserving input transformations $a(x)$ do not substantially change predictions. General form:

$$
L_{\rm con}=\mathbb E_{u\in D_U} D(q(\cdot\mid a_w(u)),p_\theta(\cdot\mid a_s(u))).
$$

$D$ can be cross-entropy or KL divergence, and $a_w,a_s$ are perturbations of different strengths. FixMatch generates high-confidence hard pseudo-labels from weakly augmented inputs and then supervises strongly augmented inputs (Sohn et al., 2020, NeurIPS). Its canonical experiments are in image classification, and image augmentation cannot be transferred to EEG by default. Arbitrary time shifts of ERP may alter stimulus-locked components; frequency shifts of SSVEP may alter categories; swapping left and right electrodes in MI may alter label correspondence. Augmentations must preserve task semantics and be verified in independent experiments.

Graph-based semi-supervised learning constructs a graph from sample similarity, with $W_{ij}=W_{ji}\ge0$ as edge weights, $F_i$ as the class-score vector, and $L=D-W$ as the graph Laplacian, where $D_{ii}=\sum_jW_{ij}$. A typical smoothness term is

$$
\frac12\sum_{i,j} W_{ij}\|F_i-F_j\|^2
=\operatorname{tr}(F^\top LF).
$$

Combined with trusted-label constraints, labels can be propagated along the similarity graph. This expression is general graph-regularization algebra, not a specific BCI graph algorithm verified at this node. If similarity is determined mainly by session, eye movements, or device rather than true intent, propagation reinforces confounding. Constructing the graph over the entire target batch is transductive; real-time prospective systems should restrict graph nodes to data that have already arrived.

### 5. Structural Constraints and EM for P300

In P300 spelling, one character selection comprises multiple stimulus presentations. Let the character set be $\mathcal C$ and the set of characters contained in stimulus $j$ be $S_j$. If the true target is $c$, the flash-level label is

$$
y_j(c)=\mathbf1(c\in S_j).
$$

Given the target character and a conditional-independence approximation, with neural response features $x_j$ and a class-conditional model $p_\theta(x_j\mid y_j)$, the character posterior can be written as

$$
q(c)=\frac{\pi(c)\prod_j p_\theta(x_j\mid y_j(c))}
{\sum_{c'\in\mathcal C}\pi(c')\prod_j p_\theta(x_j\mid y_j(c'))}.
$$

$\pi(c)$ can be a uniform prior or a contextual language prior. This expression is a simplified formulation of a structured generative model; the actual stimulus sequence, P300 classifier, and response correlations determine the specific likelihood. Overlapping ERP time windows or adjacent flashes are not independent, and direct multiplication may produce overconfidence; numerical computation should use log-sum-exp in the log domain.

For a set of selections $i$ with unknown target characters, EM (expectation maximization) can alternate between:

- E step: compute the posterior $q_i(c)$ for each candidate character with the current model.
- M step: maximize the complete-data log-likelihood with expected weights $q_i(c)$:

$$
\theta^{new}=\arg\max_\theta\sum_i\sum_c q_i(c)
\sum_j\log p_\theta(x_{ij}\mid y_{ij}(c))+\log p(\theta).
$$

If there is no parameter prior, the last term is omitted. EM optimizes the marginal likelihood or posterior objective of the defined model; it may stop at a local optimum, and high likelihood does not equal correct spelling. Kindermans et al. used P300 application constraints to build a Bayesian/EM model that requires no supervised calibration and validated it on public datasets (Kindermans et al., 2012, PLoS One). This expression explains their family of methods and does not reproduce all priors and parameterizations of the original model.

For unconstrained spelling, if the user actively abandons a selection, gazes at no target, or scans the interface, the traditional structure in which "every selection has one true target" may not hold. An idle or cancel mechanism should be added, and every stimulus must not be forced to receive a valid character label.

### 6. Noise-Transition Models for Weak Supervision

Assume the true label $Y$ is unobserved and the weak label $\tilde Y$ comes from a labeling mechanism; define a row-stochastic matrix

$$
T_{ab}=P(\tilde Y=b\mid Y=a),\qquad
\sum_bT_{ab}=1.
$$

Under the class-conditional noise assumption, the likelihood of observing a weak label is

$$
P_\theta(\tilde Y=b\mid x)=\sum_a T_{ab}p_\theta(Y=a\mid x).
$$

This likelihood can be maximized instead of treating weak labels as ground truth. $T$ should be estimated from independent trusted labels or jointly estimated under sufficient identifiability conditions. If the rows of $T$ are identical, weak labels cannot distinguish classes; if $T$ is ill-conditioned, inversion amplifies errors. When errors depend on input or time, more complex models such as $T(x,t)$ are needed, but parameter identifiability becomes harder.

Many forms of weak supervision can be formalized as labeling functions $\lambda_j(x)\in\{1,\ldots,K,\bot\}$, where $\bot$ denotes abstention; soft labels are produced by modeling reliability and dependence structure. Ratner et al.'s data programming approach learns a label model from noisy and potentially conflicting labeling functions (Ratner et al., 2016, NeurIPS). Their original experiments were not on BCI; this node uses it as a general framework for weak supervision and does not claim verified performance for multisensor BCI. If multiple models share the same neural input and training data, their errors tend to be correlated and cannot simply be multiplied as independent evidence.

### 7. Error-Related Potentials and Partial Labels

ErrP is an EEG event-related response that a user may generate after observing erroneous feedback; it is not the raw motor intent itself. Ferrez and Millán studied ErrP elicited by system errors in simulated brain–computer interaction, providing experimental evidence for using brain-based feedback (Ferrez & Millán, 2008, IEEE Trans Biomed Eng).

Let the system execute action $a$, the actual intended class be $Y$, and the ideal error variable be $E=\mathbf1(a\ne Y)$. If the ErrP detector outputs $r\in\{0,1\}$, with sensitivity $\alpha=P(r=1\mid E=1)$ and specificity $\beta=P(r=0\mid E=0)$, we can write

$$
P(r=1\mid Y=k,a)=
\begin{cases}
1-\beta,&k=a,\\
\alpha,&k\ne a .
\end{cases}
$$

Combine this feedback likelihood with the original neural model:

$$
q(k\mid x,r,a)\propto p_\theta(k\mid x)P(r\mid Y=k,a).
$$

This expression illustrates weak labels under conditional independence and fixed detection characteristics. Real ErrP may be correlated with attention, feedback format, expectation, error severity, and raw EEG features, so conditional independence and stable detection rates must be verified.

In binary classification with perfect error feedback, the other class can be inferred from an erroneous action; in the multi-class case, error feedback can only exclude the selected class and cannot determine the true class. If the user is assumed to actually be attempting a valid class, a partial-label loss $-\log\sum_{k\in S}p_\theta(k\mid x)$ can be used, where the candidate set $S$ is non-empty. This formula applies only under the assumption that the true class lies in $S$; ErrP false detection may exclude the true class.

Spüler et al. compared unsupervised and ErrP-based online adaptation in a c-VEP BCI and demonstrated the possibility of calibration through error detection in the absence of true class labels (Spüler et al., 2012, PLoS One). Chavarriaga and Millán studied ErrP when users monitor an external agent, which can be used for feedback-based interaction (Chavarriaga & Millán, 2010, IEEE Trans Neural Syst Rehabil Eng). ErrP that appears only after feedback must not be used for the prospective decoding evaluation of the same action; it can be used for error correction or subsequent learning.

### 8. Language Models, Behavioral Proxies, and Continuous Output

Communication BCIs can integrate language priors with neural likelihoods. Given neural data $X$ and context $h$, one generative factorization is

$$
p(y\mid X,h)\propto p(X\mid y,h)p_{\rm LM}(y\mid h).
$$

If the neural likelihood and context are independent given $y$, $p(X\mid y)$ can be used as an approximation. If a neural network output is already a posterior incorporating a prior, the same prior should not be multiplied in again and counted twice; practice should specify score fusion and weights. A language posterior can serve as soft supervision or for selecting pseudo-labels, but text completed by the language model must not be treated as a direct neural measurement. Chen et al. compared language-guided self-training in simulations with multi-session P300 EEG; CORP used language-corrected output to update the decoder during online operation of a human handwriting iBCI (Chen et al., 2022, IEEE SMC; Fan et al., 2023, NeurIPS).

For continuous control, knowing the target position is not the same as knowing the expected velocity at each sample. Target direction, success/failure, actual actions, or user corrections can be used as weak supervision; the temporal attribution of weak supervisory signals must be explicit. With only a single terminal reward, one generally cannot assign a correct action to every time window without assumptions. If policy gradient, imitation learning, or reinforcement learning is used, one should specify whether the optimization target is task reward, an expert proxy, or intent reconstruction, and not conflate the three.

## Implementation Workflow and Key Parameters

### 1. Audit of Supervision Sources

1. Fix the target task and label granularity (flash, character, trial, time window, or sequence), and record the legitimate access scope of source and target data.
2. Partition the data by participant, session, and trial identity into trusted training, unlabeled adaptation, label validation, and final test sets; multiple stimulus responses from the same selection must not be split across sets.
3. Record the source, time of generation, credibility, assumed correspondence to original intent, and whether user confirmation was obtained for each training label.
4. Establish a trusted-label training baseline, a fixed source model, and adaptation candidates; also save the fitting scope for unlabeled preprocessing.
5. Verify the reliability of pseudo-labels/ErrP/language corrections in independent data, especially for minority classes and difficult states.

### 2. Pseudocode for Joint Self-Training and Weak Labels

```python
teacher = fit(trusted_train)
student = copy_model(teacher)
for completed_choice in incoming_stream:
    x = completed_choice.neural_data
    q_neural = teacher.predict_proba(x)
    weak = available_feedback(completed_choice.id)
    q = fuse_if_valid(q_neural, weak)  # only arrived information
    if quality_ok(x) and eligible(q, weak):
        buffer.add(x, q, provenance=weak)
    if update_due(buffer):
        candidate = fit_with_anchor(trusted_train, buffer, student)
        if validation_passes(candidate):
            student = candidate
            teacher = update_teacher(student)
```

The pseudocode is a generic engineering example. `fuse_if_valid` requires a validated probabilistic or decision-fusion model; it must not imply that arbitrary feedback increases correctness. Actual online predictions must be recorded before the corresponding feedback appears, and independent validation must not use final test labels. If no trusted labels are available, a historically pretrained model and justified structural priors can be used instead; an undefined empty-set fit cannot be invoked.

### 3. Key Parameters

| Parameter | Unit/type | Basis for setting |
| --- | --- | --- |
| Trusted target-label budget | trials, characters, s/min | State per-class coverage and user confirmation cost |
| Unlabeled budget | trials, s/min | List actively acquired and normal-use data separately |
| Pseudo-label confidence threshold | 0–1 or score units | Independently validate error rate and coverage |
| Weak-label source weight | Non-negative weight or probabilistic model | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]], dependence, and conflict |
| Unlabeled loss weight | Dimensionless or loss ratio | Ablation and stability |
| Teacher update strategy | Fixed, moving average, periodic | Prevent self-reinforcement of errors |
| Augmentation parameters | Hz, ms, channels, and transformations | Verify label-preserving conditions |
| P300 structural/language prior | Stimulus mapping, vocabulary, model version | Prevent language information leakage |
| ErrP time window and detection model | ms, classification threshold | Check feedback delay and false detection |
| Historical replay and stopping | Samples, update interval | Label quality, drift, and rollback |

## Performance Evaluation and Quality Control

### 1. Evaluation of the Learned Supervision Itself

On independent samples where a true reference can be obtained, report pseudo-label accuracy, acceptance coverage, class distribution, noise-matrix estimates, and uncertainty. For ErrP detection, report sensitivity, specificity, and feedback error rate rather than only final spelling accuracy after using ErrP. Language correction should report correct edits, incorrect edits, and uncorrected errors; distinguish rare words, proper names, free expression, and copied text.

For weak-label candidate sets $S_i$, one can report set coverage $P(Y\in S)$ and average set size; if the candidate set contains all classes, coverage is high but almost no supervisory information is provided.

### 2. Same-Budget Comparisons

- Training with only a small number of trusted labels.
- A fixed population or historical model.
- Trusted labels plus self-training with an equal amount of unlabeled data.
- The same self-training plus structural/language/ErrP constraints.
- True-label updating at the same budget (if available) and a fully supervised target reference.
- Negative controls such as random label flipping or permutation of weak feedback, to test the algorithm's sensitivity to erroneous information.

For the final test, report accuracy, balanced accuracy, character error rate, true communication throughput, or continuous-control metrics. Plot learning curves across label budgets; report users who fail to meet requirements, misoperations during adaptation, and cumulative time cost. Higher final performance must not conceal a long initial operating period with frequent errors.

### 3. Prospectiveness, Statistics, and Leakage

Use temporal order to validate the current model's predictions, then receive feedback and update subsequent models. One cannot use full true sentences as a language prior and then claim free spelling; in copy tasks, whether the prompt text is visible to the algorithm should be stated explicitly. Final test classes must not be used to select the pseudo-label threshold, source model, or stopping round.

In online closed-loop studies, real task behavior changes with the model; offline simulations based only on original recordings cannot demonstrate real human–machine performance. When comparing supervised and semi-supervised approaches, a non-significant difference is not equivalent to equivalence or non-inferiority; predefined margins and adequate statistical power are required. Schwarz et al.'s direct comparison found that the difference between the two groups was not statistically significant, and this conclusion should be interpreted according to the original statistical framework (Schwarz et al., 2019, Med Biol Eng Comput).

## Relationship to Brain–Computer Interfaces

Semi-supervised and weakly supervised methods can exploit neural data generated during everyday BCI use, reducing frequent cue-based calibration. Different paradigms offer different supervisory resources: P300 has character and stimulus-group structure; c-VEP may use post-selection ErrP; handwriting iBCI can use language models to generate pseudo-labels; unconstrained MI often lacks the explicit structures above and is therefore more susceptible to erroneous self-training.

The feedback used for weak supervision may also guide users to change their behavior, which is part of closed-loop human–machine learning. Assistive device control cannot rely on weak-label self-training alone for safety; independent stop, rejection, and quality-control mechanisms must be retained. For communication tasks, language corrections by the model should remain correctable, so that automatically generated text is not mistaken for intent already confirmed by the user.

## Representative Studies and Reproduction Information

### Lu et al.: Cross-Subject Initialization and Online P300 Adaptation (Lu et al., 2009, IEEE Trans Neural Syst Rehabil Eng)

Ten healthy participants; a generic model was trained on other subjects, and predictions from the generic or individual model were selected as labels according to confidence scores to build an individual model online. The abstract reports that after 2–4 min of adaptation with about 10–20 characters, accuracy approached that of a fully supervised individual model. The absence of target labels does not mean the absence of target EEG; the complete sample partition and effect sizes were not rechecked in this round.

### Gu et al.: Online Semi-Supervised P300 (Gu et al., 2013, IEEE Trans Biomed Eng)

- Method: after a brief initial training phase, a sequentially updated LS-SVM was used, with self-training on new unlabeled data after each character input.
- Data: offline analysis of BCI Competition III Dataset II and online validation with eight healthy participants.
- Results: initial training took about 1 min or less; all eight participants reached at least 85% spelling accuracy after an average of about 3 min of online semi-supervised learning.
- Limitations: these times apply to the specific spelling protocol of the paper and cannot be guaranteed for all users/tasks; per-participant distributions and all LS-SVM update details were not rechecked.

### Kindermans et al.: Structured Bayesian/EM P300 (Kindermans et al., 2012, PLoS One)

Task application constraints were used for unsupervised P300 classifier training and compared with supervised methods on public datasets. The study shows that label structure can replace part of the manual annotation; this note has not rechecked all EM initializations and data protocols and does not add accuracy figures. The evidence is offline validation on public data.

### Spüler et al.: c-VEP and ErrP (Spüler et al., 2012, PLoS One)

The original study compared unsupervised and ErrP-based online adaptation; the abstract reports a mean accuracy of 96% and a mean ITR of 144 bit/min for ErrP adaptation, and 21.3 error-free letters/min on average in free spelling. Different metrics correspond to the paper's experimental conditions, and ITR must not be taken directly as an actual letter count. The study also demonstrated the feasibility of calibration relying only on error detection rather than true class labels. Original values were not recomputed figure by figure.

### Schwarz et al.: Comparison of Supervised and Semi-Supervised Co-Training (Schwarz et al., 2019, Med Biol Eng Comput)

Two groups of ten participants each compared supervised and self-labeling schemes after a small number of true labels in MI co-adaptation. The abstract reports that the difference between the groups was not significant (p > 0.05). This result does not prove equivalence; sample size, individual differences, and training conditions limit generalization.

### Gao et al.: Pretrained CNN and Online Self-Training (Gao et al., 2023, IEEE Trans Neural Syst Rehabil Eng)

- Source model: EEG from 150 participants.
- Online validation: 20 participants.
- Comparisons: a subject-independent CNN, an online unlabeled self-training CNN, and a CNN fine-tuned with a small number of target labels.
- The abstract reports mean accuracies of 89.38%, 94.00%, and 93.50% for the three methods, respectively.
- Limitations: not all participants necessarily benefit; the methods access target information in different ways, and specific label budgets, statistical significance, and individual results were not rechecked.

### Chen et al. and Fan et al.: Two Levels of Evidence for Language Guidance (Chen et al., 2022, IEEE SMC; Fan et al., 2023, NeurIPS)

Chen et al. used multi-session P300 EEG in simulations and reported that language-correction-guided semi-supervised learning outperformed conventional calibration and threshold-only self-training. Fan et al. provides an online evaluation of handwriting iBCI in a single human participant, with CORP reporting 93.84% decoding accuracy over a 403-day span. The former is record-and-replay evidence and the latter is actual long-term online evidence; neither implies that a language model can recover free intent without error.

## Applicability Limits and Failure Conditions

| Condition | Impact and control |
| --- | --- |
| Initial model near random or systematically wrong | Self-training lacks a reliable anchor; obtain trusted supervision first |
| Class imbalance, miscalibrated confidence | Minority classes filtered out; stratified evaluation, probability calibration |
| Pseudo-label noise correlated with input | Simple fixed-noise model mismatches; independent validation |
| Multiple weak-label sources sharing errors | Overconfident fusion; estimate dependence |
| Language prior conflicts with user expression | True intent incorrectly edited; record original output and user corrections |
| ErrP absent, falsely detected, or misattributed | Classes cannot be reliably excluded; align delays and use trusted gating |
| Structural assumptions do not hold | Idle, cancel, or task switches forced into classes |
| Future feedback used for current prediction | Optimistic bias; audit by temporal order |
| Unlabeled augmentation destroys class semantics | Consistency training learns wrong invariances |

This node uses verified public abstracts, journal and conference original-research entry points, and partially accessible full-text excerpts. General SSL, label-noise, and consistency formulas are marked as model principles and are not equivalent to measured effects for a specific BCI. Access to some full texts is restricted; source code has not been run, study statistics have not been recomputed, and TBF-specific admission review has not been completed, so `draft` is retained.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Gu et al., 2013, IEEE Trans Biomed Eng | Gu Z, Yu Z, Shen Z, Li Y. An online semi-supervised brain-computer interface. | 60(9):2614–2623 | https://doi.org/10.1109/TBME.2013.2261994 | Original research | PubMed abstract: LS-SVM, eight online participants, calibration duration, and accuracy. |
| Spüler et al., 2012, PLoS One | Spüler M, Rosenstiel W, Bogdan M. Online Adaptation of a c-VEP Brain-Computer Interface(BCI) Based on Error-Related Potentials and Unsupervised Learning. | 7(12):e51077 | https://doi.org/10.1371/journal.pone.0051077 | Original online study | Publisher abstract: ErrP, online accuracy, and free spelling. |
| Fan et al., 2023, NeurIPS | Fan C et al. Plug-and-Play Stability for Intracortical Brain-Computer Interfaces: A One-Year Demonstration of Seamless Brain-to-Text Communication. | Adv Neural Inf Process Syst 36 | https://papers.nips.cc/paper\_files/paper/2023/hash/83a14a36de4502bac5b580db36e81858-Abstract-Conference.html | Original human study | Formal conference abstract: CORP, 403 days, 93.84%, single participant. |
| Lu et al., 2009, IEEE Trans Neural Syst Rehabil Eng | Lu S, Guan C, Zhang H. Unsupervised brain computer interface based on intersubject information and online adaptation. | 17(2):135–145 | https://doi.org/10.1109/TNSRE.2009.2015197 | Original research | PubMed abstract: generic model, confidence-based selection, 10 participants, and adaptation time. |
| Lotte et al., 2018, J Neural Eng | Lotte F et al. A review of classification algorithms for EEG-based brain–computer interfaces: a 10 year update. | 15(3):031005 | https://doi.org/10.1088/1741-2552/aab2f2 | Review | Full-text excerpts on adaptation: successful ERP studies and negative semi-supervised MI cases. |
| Sohn et al., 2020, NeurIPS | Sohn K et al. FixMatch: Simplifying Semi-Supervised Learning with Consistency and Confidence. | Adv Neural Inf Process Syst 33 | https://proceedings.neurips.cc/paper/2020/hash/06964dce9addb1c5cb5d6e3d9838f733-Abstract.html | General original method | Conference abstract: confident pseudo-labels and consistency; original experiments not on BCI. |
| Kindermans et al., 2012, PLoS One | Kindermans PJ, Verstraeten D, Schrauwen B. A bayesian model for exploiting application constraints to enable unsupervised training of a P300-based BCI. | 7(4):e33758 | https://doi.org/10.1371/journal.pone.0033758 | Original method | PubMed abstract: application constraints, EM, public-data validation. |
| Gao et al., 2023, IEEE Trans Neural Syst Rehabil Eng | Gao W et al. Eliminating or Shortening the Calibration for a P300 Brain-Computer Interface Based on a Convolutional Neural Network and Big [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] Data: An Online Study. | 31:1754–1763 | https://doi.org/10.1109/TNSRE.2023.3259991 | Original online study | PubMed abstract: 150-participant source, 20 online participants, three sets of results. |
| Ratner et al., 2016, NeurIPS | Ratner A, De Sa C, Wu S, Selsam D, Ré C. Data Programming: Creating Large Training Sets, Quickly. | Adv Neural Inf Process Syst 29:3567–3575 | https://proceedings.neurips.cc/paper/2016/hash/6709e8d64a5f47269ed5cea9f625f7ab-Abstract.html | General original method | Conference abstract: noisy labeling functions; original experiments not on BCI. |
| Ferrez & Millán, 2008, IEEE Trans Biomed Eng | Ferrez PW, Millán JDR. Error-related EEG potentials generated during simulated brain-computer interaction. | 55(3):923–929 | https://doi.org/10.1109/TBME.2007.908083 | Original research | PubMed abstract: ErrP elicited by system errors. |
| Chavarriaga & Millán, 2010, IEEE Trans Neural Syst Rehabil Eng | Chavarriaga R, Millán JDR. Learning from EEG error-related potentials in noninvasive brain-computer interfaces. | 18(4):381–388 | https://doi.org/10.1109/TNSRE.2010.2053387 | Original research | Abstract: ErrP while monitoring an external agent and interactive learning. |
| Chen et al., 2022, IEEE SMC | Chen XJ, Collins LM, Mainsah BO. Language Model-Guided Classifier Adaptation for Brain-Computer Interfaces for Communication. | 2022:1642–1647 | https://doi.org/10.1109/SMC53654.2022.9945561 | Simulation study | PubMed abstract: multi-session P300 simulation, language-guided adaptation. |
| Schwarz et al., 2019, Med Biol Eng Comput | Schwarz A, Brandstetter J, Pereira J, Müller-Putz GR. Direct comparison of supervised and semi-supervised retraining approaches for co-adaptive BCIs. | 57(11):2347–2357 | https://doi.org/10.1007/s11517-019-02047-1 | Comparative study | PubMed abstract: two groups of ten each, no significant difference, not a proof of equivalence. |
