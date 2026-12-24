---
publish: true
type: method
title: Multimodal Feature Fusion
description: Jointly modeling features or latent representations from different observation modalities to exploit complementary information and improve prediction in brain-computer interface tasks.
aliases:
- Multimodal feature fusion
- Feature-level multimodal fusion
- Multimodal feature-level fusion
review_status: needs_review
agent: GPT-6.2
---

# Multimodal Feature Fusion

> **One-sentence introduction:** Multimodal Feature Fusion jointly processes feature representations from different observation modalities before prediction or decision-making, in order to exploit their complementary and redundant information (Baltrušaitis et al., 2019, IEEE TPAMI; Li et al., 2017, Front Hum Neurosci).

## Quick Understanding

[[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]] (EEG) records scalp potential changes, while functional near-infrared spectroscopy (fNIRS) reflects optical measurements related to hemoglobin concentration changes. The two observations differ in temporal characteristics and error sources. A hybrid brain-computer interface can first extract features from both and then feed them into the same classifier to estimate the user's task state. For example, EEG and blood-oxygenation-related features from the same trial can be combined into a joint feature vector to distinguish left- from right-hand movement. Whether fusion outperforms single modalities must be verified under the same data splits, task, and time budget (Li et al., 2017, Front Hum Neurosci; Chiarelli et al., 2018, J Neural Eng).

## Method Objectives and Applicability Conditions

### Inputs, Outputs, and Knowledge Boundaries

- **Input:** At least two observation modalities with clearly defined sources and mutually corresponding data; for example, EEG and fNIRS. Different modalities may arise from different sensing principles, or may represent different types of information within the same task.
- **Output:** Joint features or latent representations for joint classification, regression, or other prediction tasks.
- **Objective:** Use joint modeling to exploit information not sufficiently provided by any single modality, and, where conditions allow, improve predictive power, stability, or performance under missing modalities.
- **Prerequisite:** Each modality has a definable correspondence at the task level, and acquisition timing, feature semantics, data distribution, and test conditions can be recorded.

This node focuses on feature-level fusion on the input side, not on all multimodal learning techniques. Inter-modal mapping, joint training, multimodal outputs, and final decision fusion may be used in conjunction with it, but do not necessarily constitute feature-level fusion (Baltrušaitis et al., 2019, IEEE TPAMI; Zhao et al., 2024, ACM Comput Surv).

| Adjacent concept | Difference from this node |
| --- | --- |
| Multichannel / multiband feature combination | If all features come from the same neural recording modality, this is more precisely termed multichannel or multi-feature fusion; it should not be called multisensor modal fusion merely because dimensionality increased. |
| Data-level fusion | Jointly combines raw or low-level signals before independent feature extraction; requires handling differences in units and sampling. |
| Decision-level fusion | First obtains predictions or scores from each modality, then combines them into a final judgment. |
| Cross-modal supervision | Another modality is used only to generate training labels and need not be an input at inference time. |
| Multimodal output | Neural inputs separately generate text, audio, avatar, or other results; the presence of multiple output types does not by itself establish feature fusion at the input. |

The terms early, intermediate, and late fusion may have different definitions across architectures; the actual fusion location should be stated explicitly when reporting (Zhao et al., 2024, ACM Comput Surv).

### Physical Meaning and Availability of Multimodal Inputs

| Input combination | Measurements and supported tasks | Issues requiring independent handling |
| --- | --- | --- |
| EEG + fNIRS | Potential and hemoglobin-change-related optical observations; jointly used for brain-state classification. | Electrophysiological and hemodynamic time scales are inconsistent; extracortical blood flow, movement, and systemic physiology can be confounds. |
| EEG + electromyography (EMG) | Central electrophysiological recordings and peripheral muscle electrical activity; usable for movement-intent recognition when residual muscle activation exists. | EMG can reflect peripheral actions already initiated; performance after adding EMG cannot directly prove pure brain-signal decoding ability. |
| Intracortical threshold crossings + spike-band power | Two feature types from the same recording; can jointly predict speech labels. | This is multi-feature fusion and cannot be deemed independent sensing modalities merely because input branches increased. |
| Neural recordings + reference speech/text | References can serve for alignment or supervision. | If the reference is available only during training, it is not a multimodal input at inference. |

Practical EEG–fNIRS studies are reported by Li et al. (2017, 2023); similar intracortical two-feature combinations by Willett et al. (2023). Feature-level EEG–EMG fusion appears in the lower-limb exoskeleton triggering experiment of Wang et al. (2026); it is a hybrid control architecture with peripheral EMG input and does not imply the same benefit for users who cannot produce usable EMG (Li et al., 2017, Front Hum Neurosci; Li et al., 2023, Front Neurosci; Willett et al., 2023, Nature; Wang et al., 2026, Front Neurorobot).

**Distinguishing method prerequisites from engineering goals:** The modalities are not required to be statistically independent, nor to be collected from the same physical location or at the same sampling rate. What is necessary is a clearly defined common task, data correspondence, fusion location, and inputs available at inference; whether synchronization or co-location is needed is determined by the actual model and task. Representation, alignment, fusion, and co-learning in multimodal learning are interrelated but distinct technical problems (Baltrušaitis et al., 2019, IEEE TPAMI).

## Basic Principles

### Observational Complementarity and Temporal Correspondence

EEG and fNIRS provide information related to electrical activity and hemodynamics, respectively; neither is equivalent to directly observing user intent. Time courses associated with neurovascular coupling can give the two modalities different response latencies; direct concatenation at the same sampling instant may not have an appropriate task correspondence (Fazli et al., 2012, NeuroImage; Chiarelli et al., 2018, J Neural Eng).

Let the number of modalities be $M$, and the raw observations be $X^{(m)}$, $m=1,\ldots,M$. Features are extracted over corresponding task intervals:

$$
h_i^{(m)}=f_m\left(X^{(m)}_{\mathcal W_i^{(m)}}\right).
$$

Here $i$ indexes a trial or a common analysis instant, $\mathcal W_i^{(m)}$ is a modality-specific window, and $f_m$ is a feature-extraction function. Windows may have different lengths and sampling frequencies, but must correspond to a clearly defined common target. For an online system, the information contained in a window must not exceed what is actually available at the decision time.

Joint prediction can be written in general form as

$$
z_i=F(h_i^{(1)},\ldots,h_i^{(M)}),\qquad
\widehat y_i=g(z_i),
$$

where $F$ is the fusion function and $g$ is the task predictor. This is a general mathematical notation for feature-level fusion and does not correspond to the full network architecture of any single study (Baltrušaitis et al., 2019, IEEE TPAMI; Li et al., 2017, Front Hum Neurosci).

### Feature Concatenation

After modality-specific standardization $\widetilde h^{(m)}$ of $h^{(m)}\in\mathbb R^{d_m}$:

$$
z=[\widetilde h^{(1)};\ldots;\widetilde h^{(M)}]
\in\mathbb R^{\sum_m d_m}.
$$

The semicolon denotes concatenation along the feature dimension. For continuous variables with different units, training-set means and standard deviations can be chosen for standardization; zero-variance dimensions need special handling. After fusion, feature selection, dimensionality reduction, or a nonlinear classifier may be used. The experiment of Li et al. used 44-dimensional EEG features and 4-dimensional fNIRS features, forming a 48-dimensional joint feature, providing a clear instance of feature-level fusion (Li et al., 2017, Front Hum Neurosci, Classification).

### Latent Representation Fusion

A deep network can encode modality features separately and then merge intermediate hidden layers, or use a shared network to further learn cross-modal relationships. If weighted summation is used, modalities can first be mapped into a common representation space and then written as

$$
z=\sum_{m=1}^{M}a_m P_m(h^{(m)}),
\qquad a_m\ge0,\quad \sum_m a_m=1.
$$

Here $P_m$ is a modality-specific projection and $a_m$ is a fixed or learnable dimensionless weight. This equation is an example of weighted fusion, not the only form of an attention model. Weights can reflect a model's computational preference under a given input, but cannot be directly interpreted as the physiological contribution or causal importance of a modality.

Attention-based fusion can also let the representation of one modality query information from another, making prediction depend on cross-modal relationships; compared with direct concatenation, its parameters, data volume, and validation requirements may increase (Zhao et al., 2024, ACM Comput Surv). The above is an organization of computational forms based on a survey taxonomy.

### Whether Fusion Adds New Information

Adding a modality does not necessarily add useful information. Different modalities may contain complementary, redundant, or task-irrelevant information, and may also share confounds such as movement. With limited data, a model may rely on the single modality that is easier to learn. The actual contribution of joint features must be tested by single-modality and joint-modality controls under the same evaluation protocol (Baltrušaitis et al., 2019, IEEE TPAMI; Shin et al., 2017, IEEE TNSRE).

### Mathematical Interpretation of Incremental Information

For a label $Y$ and two random feature vectors $X_1,X_2$, the chain rule of mutual information is

$$
I(Y;X_1,X_2)=I(Y;X_1)+I(Y;X_2\mid X_1).
$$

The conditional mutual information is defined as

$$
I(Y;X_2\mid X_1)=
\mathbb E\left[\log\frac{p(Y\mid X_1,X_2)}{p(Y\mid X_1)}\right].
$$

The unit is nat when natural logarithms are used and bit when base-2 logarithms are used; it is nonnegative when the distributions are well defined. It formally describes the label-related information that the second modality adds relative to the first, rather than the standalone classification accuracy of the second modality. This mathematical relation shows that two modalities each predicting the target well does not imply a large incremental information between them; conversely, a modality that is weak on its own may still provide conditional information. This is only a mathematical interpretation of definitions in probability and information theory, not an estimate of mutual information on any study's data.

Under an ideal population distribution, the optimal joint predictor can ignore unhelpful modalities, so under the same loss and an unrestricted class of predictors, extending the input does not increase the theoretical optimal prediction risk; in practice, finite-sample learning may degrade test performance because of noise, dimensionality, or distribution shift. A specific algorithm must be tested on independent data; an increase in theoretical usable information does not guarantee actual classification performance (Baltrušaitis et al., 2019, IEEE TPAMI; Zhao et al., 2024, ACM Comput Surv).

### Differences in Capacity Among Concatenation, Additive Models, and Explicit Interactions

For two normalized features $u\in\mathbb R^{d_1}$ and $v\in\mathbb R^{d_2}$, the score of a linear predictor after concatenation can be written as

$$
s(u,v)=w_1^\top u+w_2^\top v+b.
$$

This model can learn the contributions of the two modalities separately, but has no multiplicative interaction term. If the task depends on the conditional effect of one modality's features on the other, a bilinear interaction can be added:

$$
s(u,v)=w_1^\top u+w_2^\top v+u^\top Wv+b.
$$

Here $W\in\mathbb R^{d_1\times d_2}$; the augmented outer product $[u;1]\otimes[v;1]$ may also be used, retaining both unimodal and cross-modal terms. The augmented feature dimension for two modalities is $(d_1+1)(d_2+1)$, which can grow rapidly as the number of modalities increases; a low-rank matrix $W=AB^\top$ can reduce the number of free parameters, with $A\in\mathbb R^{d_1\times r},B\in\mathbb R^{d_2\times r}$. The above are examples of mathematical structures for explicit interactions, consistent with the tensor or cross-product class of fusion (Zhao et al., 2024, ACM Comput Surv, §2). Tensor fusion has original studies in non-BCI affective computing, but its application results cannot directly prove a gain for brain signals (Zadeh et al., 2017, EMNLP).

Constructed example: if $u,v$ are scalars taking values $\{-1,+1\}$ and the label is determined by whether they share the same sign, a simple additive linear classifier cannot correctly separate all four equally weighted combinations, whereas the interaction term $uv$ can express this rule. This example serves only to demonstrate model expressive power and does not correspond to human data or assume that all BCIs contain multiplicative relationships.

### Canonical Correlation Analysis and Shared Representation

Canonical Correlation Analysis (CCA) seeks projections of two observation spaces that maximize the correlation of matched projected samples. Withafter-centering covariances $\Sigma_{uu},\Sigma_{vv}$ and cross-covariance $\Sigma_{uv}$, the first pair of projections can be defined as

$$
\max_{a,b}
\frac{a^\top\Sigma_{uv}b}
{\sqrt{a^\top\Sigma_{uu}a}\sqrt{b^\top\Sigma_{vv}b}} .
$$

It can be solved under a unit-variance constraint on the denominator, or with a regularization term added to the covariance to handle small-sample, high-dimensional, or collinear cases. Deep CCA (DCCA) learns nonlinear transformations before optimizing the correlation, and is an example of shared representation learning (Andrew et al., 2013, ICML).

Note that CCA aligns statistical correlation, not necessarily task-label correlation. If EEG and fNIRS are both affected by head motion, a common artifact can also produce high correlation. Shared representations can be provided to the task predictor together with modality-private representations; keeping only highly correlated components may discard information that exists in only one modality but is important for the task. This is a note on the applicability of the correlation optimization objective, not a treatment of validation results of CCA/DCCA on other datasets as BCI clinical evidence.

### Tensor Definition of Cross-Modal Attention

For modality sequences with different numbers of time steps, $U\in\mathbb R^{T_1\times d_1}$ and $V\in\mathbb R^{T_2\times d_2}$, construct

$$
Q=UW_Q,\qquad K=VW_K,\qquad R=VW_V,
$$

where $W_Q\in\mathbb R^{d_1\times d_k}$, $W_K\in\mathbb R^{d_2\times d_k}$, and $W_V\in\mathbb R^{d_2\times d_v}$. One cross-modal attention head is then

$$
A=\operatorname{softmax}_{\mathrm{row}}
\left(\frac{QK^\top}{\sqrt{d_k}}+M\right),\qquad H=AR.
$$

Here $A\in\mathbb R^{T_1\times T_2}$ is computation weight normalized per query, and $H\in\mathbb R^{T_1\times d_v}$ is the representation of modality 2 conditioned on modality 1 queries. $M$ is a mask: add 0 at allowed positions and negative infinity at disallowed positions; when an entire row is unavailable, a fallback must be defined rather than directly computing an invalid softmax. The mask can be determined from modality timestamps, availability, and causal conditions. Bidirectional interaction can use a separate attention in the reverse direction and combine at the task level. This follows the definitions of scaled dot-product and cross-modal attention (Zhao et al., 2024, ACM Comput Surv, §3.2).

The score-matrix size of attention grows with $T_1T_2$. Upsampling low-frequency hemodynamic data to the same array length as EEG creates no new independent observations and can increase computational burden. Using separate time axes and time masks is an optional implementation strategy; not all tasks should adopt a complex attention network.

### Missing Modalities and Quality-Aware Gating

Define $m_j\in\{0,1\}$ to indicate whether modality $j$ is currently present and meets usability conditions, and $a_j$ as the score from a gating network. One masked normalized weight is

$$
w_j=\frac{m_je^{a_j}}{\sum_k m_ke^{a_k}},\qquad
z=\sum_jw_jP_j(h^{(j)}).
$$

This requires at least one modality to be available; when all modalities are invalid, rejection or a safe fallback should be triggered. Quality metrics, device failure, expired timestamps, and abnormal physical signal amplitude can be used to define the mask, but their thresholds require device-specific calibration.

During training, entire modalities can be randomly masked and the model learns prediction under different availability conditions; this is called modality dropout. The ModDrop method of Neverova et al. randomly drops input channels in a multimodal gesture-recognition task; this provides a methodological basis but does not prove the strategy is effective under all BCI recording conditions (Neverova et al., 2016, IEEE TPAMI). In practice, non-random missingness related to disease state or device conditions must also be covered, not only uniform random masking.

### Joint-Training Loss and Validation Objectives

For classification labels $y_i$, a task loss can be defined as $\mathcal L_{\mathrm{task}}=-\sum_i\log p_\theta(y_i\mid z_i)$; in a shared-representation scheme, an alignment loss and regularization can be added:

$$
\mathcal L=\mathcal L_{\mathrm{task}}
+\lambda_{\mathrm{align}}\mathcal L_{\mathrm{align}}
+\lambda_{\mathrm{reg}}\|\theta\|_2^2.
$$

The specific meaning of each loss must match the chosen structure: for example, a correlation objective is not a class loss, and cross-modal reconstruction is not correct brain-state prediction. The $\lambda$ coefficients must be selected on an independent validation set. If audio, text, or EMG labels unavailable at deployment are introduced during training, they can serve as supervision or teacher signals; but it must be clearly stated whether the inference graph includes these inputs. This equation is a general representation of constraint-based joint training described in surveys and does not correspond to the loss configuration of a specific BCI study (Zhao et al., 2024, ACM Comput Surv).

## Implementation Procedure and Key Parameters

1. **Define the task and available modalities:** Determine whether the output is movement classification, continuous control, or another prediction, and clarify whether each input remains continuously available in actual operation.
2. **Establish temporal correspondence:** Save clocks, triggers, and timestamps; select common trials or causal time windows, and record cross-device offsets and physiological delays.
3. **Preprocess independently:** Apply filtering, artifact handling, feature computation, and quality labeling according to the noise and observation characteristics of each modality.
4. **Split the data:** Complete the training/validation/test split before learning standardization, feature selection, projection, or fusion parameters.
5. **Build the fusion model:** Establish a simple concatenation baseline, then choose a joint representation, gating, or cross-modal interaction network according to the task.
6. **Train and validate:** Optimize the model with a unified task objective, and select fusion location, parameters, and missing-data handling strategies on the validation set.
7. **Evaluate independently and deploy:** Compare against single-modality and joint-modality cases, latency, and missing conditions; specify the actual range of data available in real time.

This procedure is organized on the basis of public fusion studies and surveys and is not a step-by-step reproduction protocol for a specific paper (Baltrušaitis et al., 2019, IEEE TPAMI; Li et al., 2017, Front Hum Neurosci; Zhao et al., 2024, ACM Comput Surv).

| Parameter / configuration | Meaning and documentation requirement |
| --- | --- |
| Raw sampling rate (Hz) and timestamps | Record separately for each device; evaluate synchronization error and dropped frames where necessary. |
| Feature window length and relative offset (s or ms) | Choose according to observation dynamics, task cues, and allowed delay; a slow-modality response must not be treated directly as instantaneous neural activity. |
| Feature dimensionality and units | Record the feature definition, units, and normalization for each modality; the number of features does not represent information contribution. |
| Fusion location and projection dimension | Specify whether combination occurs at raw input, intermediate layers of independent encoders, or prediction scores. |
| Classifier / regressor and regularization | State model capacity, hyperparameter selection, and training sample size. |
| Missing-modality strategy | Record whether trials are dropped, imputed, masked, reweighted, or degraded to a single-modality model; must be measured. |
| Online latency budget | Include the slowest necessary data window, transmission, and computation time, not just classifier inference speed. |

### Practical Handling of Unequal Sampling Rates and Synchronization Error

If a device's local clock has an offset and an approximately constant drift relative to a common time axis, synchronization events can be used to estimate

$$
t_{\mathrm{common}}=a_m t_m+b_m ,
$$

where $a_m$ is a dimensionless clock scale and $b_m$ is in seconds. Fit multiple synchronization triggers and report residuals; if drift varies over time, segmented calibration or another clock model is needed. This equation is only an engineering model of clock calibration, not a physiological delay model. The response delay of cerebral hemodynamics relative to neural electrical activity cannot be removed by clock calibration alone.

For EEG downsampling, check anti-aliasing filtering; for fNIRS upsampling, interpolated points do not represent new measurements. Li et al. (2023) downsampled EEG from 200 Hz to 128 Hz and interpolated fNIRS from 10 Hz to 128 Hz to construct the same array time dimension, while retaining different filter settings for the two modalities. This method demonstrates one synchronized-array implementation, but the physiological temporal resolution of fNIRS cannot be described as 128 Hz (Li et al., 2023, Front Neurosci, Pre-processing).

For a cutoff time $t_d$, record for each modality the latest valid data time used for prediction, the actual available time, and the data age. Offline analysis that allows future observations and online analysis that uses only data obtained by the cutoff time should be labeled separately; operations such as zero-phase filtering, centered sliding windows, and whole-segment normalization must be checked for use of future samples.

### Quality Control Should Be Completed Before Fusion

fNIRS signal quality, source-detector positions, wavelengths, channel distances, preprocessing, motion artifacts, and systematic physiological interference need to be described according to recording conditions. The best-practice document organized by the Society for functional Near-Infrared Spectroscopy provides a checklist for reporting and reproducibility (Yücel et al., 2021, Neurophotonics). For combined EEG and fNIRS recording, the mounting compatibility of electrodes and optodes, as well as valid channels and missing windows within the same trial, must also be recorded.

The following auditable data structures are recommended:

| Data layer | Minimum information to record |
| --- | --- |
| Raw trial | participant, session, trial, condition label, task start/end, timestamps of each device |
| Modality processing | channel names, physical units, sampling rate, filtering, window start/end, quality flags |
| Training features | feature definitions, dataset on which standardization was fitted, feature dimensionality, modality availability |
| Fusion configuration | encoder architecture, concatenation axis or interaction location, input mask, training and validation parameters |
| Prediction results | model version, single-modality and joint-model probabilities, output label, actual decision time |

This is an engineering reproducibility recommendation organized from multimodal correspondence and fNIRS reporting guidelines, not a description of existing dataset file formats.

### Gains and Statistical Differences Within the Same Study

Li et al. (2017) used 44-dimensional EEG features and 4-dimensional fNIRS features to form a 48-dimensional vector. Computed directly from the reported group means, the descriptive gain of fusion over EEG is $91.02-85.64=5.38$ percentage points, and 5.47 points over fNIRS. Individual pairing must also be considered: in Table 2 of the original paper, participant 9 had 95.0% fNIRS accuracy and 92.5% fusion accuracy; participant 10 had 88.6% for both single modalities and 88.2% for fusion. Therefore, a group-average improvement and an improvement for every user are not the same conclusion. The original paper used paired tests, with $p=0.0123$ for fusion versus EEG and $p=0.0457$ versus fNIRS (Li et al., 2017, Front Hum Neurosci, Table 2; Classification). The group-average difference is not interpreted here as a benefit over the individually optimal single modality for each participant.

## Performance Evaluation and Quality Control

### Task Metrics and Fusion Gain

For single-label classification, accuracy (Accuracy) is defined as

$$
\mathrm{Acc}=\frac{N_{\mathrm{correct}}}{N_{\mathrm{test}}}\times100\%.
$$

If class proportions are imbalanced, per-class recall, balanced accuracy, or other task-appropriate metrics should be combined. Let $A_{\mathrm{fusion}}$ and $A_m$ be the accuracy percentages of the fusion model and each single-modality model under the same evaluation protocol; a descriptive gain relative to the best single modality can be defined as

$$
\Delta A=A_{\mathrm{fusion}}-\max_m A_m.
$$

The unit of $\Delta A$ is percentage points. This definition serves only to organize experimental results under the same conditions; it does not represent cross-study comparison and cannot replace paired statistical analysis. Li et al. compared classification results for EEG, fNIRS, and fusion features on the same motor task (Li et al., 2017, Front Hum Neurosci).

### Controls and Data-Leakage Checks

| Check item | Recommended practice |
| --- | --- |
| Single-modality baseline | Train a model separately for each input; fix training and test samples and task conditions. |
| Feature fusion versus other levels | To demonstrate the effect of fusion location, compare configurations with comparable capacity and the same training budget. |
| Ablation analysis | Distinguish withholding a modality from the start of training from abruptly masking it at inference; they answer different questions. |
| Confounders | Control movement, external cues, and other non-target information that may enter multiple sensors simultaneously. |
| Data leakage | Multiple modalities of the same trial must be assigned to the same set; feature selection, standardization, and hyperparameter optimization must use only the corresponding training and validation data. |
| Statistical analysis | Prefer participant-level paired differences, uncertainty, and individual results; repeated time windows cannot be treated as independent participants. |
| Speed and reliability | Compare performance under equal response deadlines, missing inputs, sensor failures, and long-term changes. |

The above are engineering evaluation recommendations formed from existing public data and fusion methods (Shin et al., 2017, IEEE TNSRE; Li et al., 2017, Front Hum Neurosci; Li et al., 2023, Front Neurosci; Fazli et al., 2012, NeuroImage).

### Constraint Between Real-Time Performance and Accuracy

The combined EEG and near-infrared study of Fazli et al. notes that hemodynamic response delay may limit improvements in actual information transfer rate. An increase in fusion accuracy does not guarantee more valid commands per unit time. Therefore, the observation window and feedback delay required for the system to make a decision should be reported, not only offline accuracy (Fazli et al., 2012, NeuroImage).

### Three Types of Contribution to Evaluate Fusion

| Objective | Independent validation design |
| --- | --- |
| Increase task-relevant information | Fix the trial set and compare the best single modality, the joint model, and a shuffled-second-modality control. |
| Improve stability | Compare cross-session performance and joint performance when a single modality degrades, and report the cost when no degradation occurs. |
| Handle cross-modal interaction | Under approximately matched model capacity and training budget, compare linear concatenation, nonlinear joint models, and explicit interaction models. |

When shuffling a modality to break pairing, it is best to construct the shuffle within reasonable task/session conditions so that the control is not dominated by irrelevant distribution differences. If cross-modal alignment information is being tested, shuffle trials within the same class while keeping labels unchanged; if label-related information of an added modality is being tested, a label-independent shuffle can be used instead. The two experiments ask different questions and their results cannot substitute for each other. The above are engineering ablation recommendations designed from multimodal representation and fusion mechanisms (Baltrušaitis et al., 2019, IEEE TPAMI; Zhao et al., 2024, ACM Comput Surv).

### Joint Evaluation of Decision Rate and Accuracy

Under the simplified conditions of $K$ equiprobable classes, symmetric errors, independent decisions, and fixed decision duration, the information per decision of the common Information Transfer Rate (ITR) is written as

$$
B=\log_2K+P\log_2P+(1-P)
\log_2\frac{1-P}{K-1},
$$

where $P$ is accuracy expressed as a fraction, $K\ge2$, and the convention $0\log 0=0$ is used. If each decision takes $\tau$ seconds, then $R=60B/\tau$ bit/min. This expression is derived from the mutual information of a symmetric classification channel; if classes have unequal priors, error structure is asymmetric, rejection exists, or decisions overlap continuously, a metric appropriate to the actual task should be used rather than mechanically applying this formula.

Constructed example: binary accuracy of 85% at 1 s per decision gives about 23.41 bit/min by the formula; fusion accuracy of 90% at 2 s per decision gives about 15.93 bit/min. Higher accuracy with slower decisions can lower the transfer rate. This is not a human-subject result. Fazli et al. have already pointed out the limitation that hemodynamic delay imposes on the practical transfer rate of hybrid BCIs (Fazli et al., 2012, NeuroImage).

### Grouped Validation and Prevention of Sub-Trial Leakage

It is recommended to use `(participant, session, trial)` as the minimal data grouping identifier, first choose between-group splits according to the goal, and then generate windows and any data augmentation. If cross-subject generalization is claimed, all trials from held-out participants must not enter training or tuning; if generalization to new trials of the same participant is claimed, at least complete trials must not cross sets. Feature selection, scale fitting, and hyperparameter search during training should be completed within the training fold.

The original paper of Li et al. (2023) distinguishes strategy A, which randomly splits non-overlapping sub-trials, from strategy B, which leaves out complete trials per participant. In the former, even non-overlapping time windows can place data from the same original trial into both training and test; the latter requires that overlapping windows of the same trial not cross sets, and obtains a trial-level result by voting over multiple window predictions. This shows the need to treat data augmentation and the unit of statistical independence separately (Li et al., 2023, Front Neurosci, Training strategy; Voting mechanism).

## Relationship to Brain-Computer Interfaces

- Hybrid BCIs can improve performance in specific motor execution, motor imagery, or other brain-state recognition tasks through joint modeling of EEG and fNIRS. Original studies have reported advantages under specific experimental conditions, but validation for the individual user and under real-time conditions is required (Li et al., 2017, Front Hum Neurosci; Chiarelli et al., 2018, J Neural Eng).
- In speech BCIs, multimodal inputs available synchronously must be distinguished from audio, articulatory, or text data used as supervision. Using audio labels only during training is cross-modal supervision, not audio–neural input fusion at inference.
- The neuroprosthesis of Metzger et al. generates three outputs—text, speech, and avatar—from cortical surface recordings, an instance of multimodal output; its results alone cannot prove that feature fusion across sensing modalities improved accuracy (Metzger et al., 2023, Nature).

This node takes EEG–fNIRS studies with direct controlled evidence as its primary BCI validation object; performance gains in these motor tasks are not extrapolated to neural speech decoding.

## Representative Studies and Reproduction Information

### Li et al. (2017): Explicit Concatenation of EEG and fNIRS Features

- Subjects and task: 11 healthy volunteers performing actual left- and right-hand movements.
- Method: EEG features from 0–1 s after task onset and early fNIRS hemodynamic features from 0–2 s after task onset were used separately, normalized, and combined into 44+4 dimensions; classification used a Support Vector Machine (SVM).
- Results: The paper reported classification accuracies of 91.02 ± 4.08% for fusion, 85.64 ± 7.40% for EEG alone, and 85.55 ± 10.72% for fNIRS alone.
- Boundaries: The study concerned actual movement rather than motor imagery; observation-window length must not be interpreted directly as end-to-end feedback delay, nor extrapolated to paralyzed populations.
- Location in the original: Classification, Abstract; no original data or code reproduction was run here.

(Li et al., 2017, Front Hum Neurosci)

### Chiarelli et al. (2018): Deep-Network Hybrid Motor-Imagery Classification

- Subjects: 15 participants performing cued left- and right-hand motor imagery, with a specified classification response time of 1 s and a total experiment duration of 10 min.
- Method: EEG and fNIRS were used jointly with a deep neural network for classification, compared against single modalities and other classifiers.
- Results: The abstract reports significant performance gains from the joint-modality and deep-network configuration at the group level.
- Limitations: This node states conclusions only on the basis of the available abstract; unverified absolute accuracies, network architectures, or statistics are not added.

(Chiarelli et al., 2018, J Neural Eng, Abstract)

### Li, Zhang and Ming (2023): Evaluation of Fusion Stages

- Method: Different fusion stages of a Y-shaped bimodal network were evaluated on an open dataset.
- Results: The abstract reports a mean accuracy of 76.21% for 29 participants in a left/right-hand motor-imagery task under leave-one-out cross-validation, and reports that the early-fusion configuration outperformed the middle- and late-fusion configurations in that study.
- Limitations: This result depends on a specific network, data, and validation conditions and does not prove that all bimodal tasks should use early fusion; strategy B in the original leaves out complete trials within each participant and votes over sub-trials, not leave-one-participant-out validation; strategy A randomly splits sub-trials, so the risk of the same original trial crossing sets should be checked separately.
- Reproduction: The original contains Materials and methods and a Data availability statement; no code was executed.

(Li et al., 2023, Front Neurosci)

### Open EEG–NIRS Data Resources

Shin et al. released hybrid recordings for left/right-hand motor imagery and mental arithmetic/rest classification, with baseline validation for single-modality and joint analysis. The data also contain motion artifacts and physiological signals for additional confounder checks. Obtain the formal data description and entry point via the [Data paper DOI](https://doi.org/10.1109/TNSRE.2016.2628057); this node has not independently verified downloaded file contents or versions (Shin et al., 2017, IEEE TNSRE).

### Li, Zhang and Ming (2023): Temporal Dimension, Fusion Structure, and Training Unit

This study used a Y-shaped network based on EEGNet to compare different fusion stages. Its original applied 8–25 Hz band-pass processing to EEG and selected 8 electrodes near the sensorimotor area; for fNIRS it used 8 adjacent optical channels, interpolating raw 10 Hz data to 128 Hz with 0.01–0.1 Hz band-pass. Both modalities were selected over task segments and amplitude-scaled. Such configurations must be understood together with the original task and equipment and cannot be regarded as optimal filters for arbitrary BCIs.

In strategy B, each 10 s original trial was formed into 8 sub-trials with 3 s windows and 1 s steps, using leave-one-complete-trial-out within participant and voting; therefore the 76.21% mean accuracy over 29 participants corresponds to within-subject new-trial validation. The paper also compared fusion stages and reported an advantage for the early-fusion configuration, but network parameter count, temporal convolutions, and data augmentation all affect this result; it cannot be concluded that any early-fusion model is generally superior to middle fusion.

(Li et al., 2023, Front Neurosci, Materials and methods: Pre-processing, Training strategy, Voting mechanism; Results)

### Fazli et al. (2012): Do Not Misrecord Decision Fusion as Feature Concatenation

This study used EEG and NIRS synchronously in a sensorimotor-rhythm BCI paradigm and combined classification information with a Meta-classifier; it reported about a 5% mean improvement in motor imagery while noting that the slower hemodynamic response may hinder an increase in transfer rate. It supports the practical task value of joint observation, but in this node it serves as a boundary example of adjacent decision fusion, not as direct validation of an early feature-concatenation architecture (Fazli et al., 2012, NeuroImage, Abstract; Highlights).

### Specific Boundaries in Speech BCIs

In the original study of Willett et al. (2023), Extended Data Fig. 5 compares spike-band power alone, threshold crossings alone, and both inputs together; the combined-feature configuration performed better on that study's data. Both feature types come from intracortical electrode recordings, so this ablation is valid evidence for multi-feature combination, not validation of EEG–fNIRS or neural–audio multisensor fusion. For systems that introduce auditory, EMG, lip-motion, or other inputs into neural speech decoding, a claim of improvement requires corresponding common-task, actual inference-input, and same-condition ablation evidence; this node has not obtained sufficient original controlled studies of speech multisensor inputs and therefore does not quantify their benefit (Willett et al., 2023, Nature, Extended Data Fig. 5).

### Wang et al. (2026): EEG–EMG Feature Concatenation for Exoskeleton Triggering

This study developed its model on data from 50 healthy volunteers (45 for training, 5 for independent testing), collecting 16-channel EEG, 12-channel bilateral surface EMG, and hip/knee kinematics; 7 additional users who did not participate in training performed walking experiments under three control modes. The hybrid mode concatenated EEG band power and EMG envelopes and fed them into a Bidirectional Long Short-Term Memory (BiLSTM) network. The paper reported left/right classification accuracies of 91.3% and 86.6% for the hybrid model, with mean trigger latencies of 0.29 s and 0.28 s. Trigger latency is defined as the time from the start of a gait-transition event to activation of the assistance command, including the data window and communication stages.

This study provides an instance of feature fusion different from EEG–fNIRS, but it is a proof of concept on an exoskeleton in healthy people. EMG information depends on peripheral muscle activity; the actual causality of the bidirectional model must be understood together with online window availability; the authors discussed limitations in sample size and artifact validation. It cannot be inferred that patients with complete loss of peripheral EMG can achieve the same control performance.

(Wang et al., 2026, Front Neurorobot, Abstract; Method; Table 2)

## Applicability Limits and Failure Conditions

- **Temporal mismatch:** Device desynchronization, physiological response delay, or unreasonable window length can reduce the effectiveness of joint features.
- **Noise and confounders:** Multiple observations may be jointly affected by task-irrelevant movement; fusion cannot automatically remove common artifacts.
- **Scale and dimensionality imbalance:** High-dimensional or high-amplitude modalities may exert excessive influence on optimization and must be controlled through preprocessing and independent testing.
- **Limited data:** As joint-model parameters increase, overfitting risk may increase; improved offline accuracy cannot replace independent validation.
- **Missing inputs:** If training covers only complete modalities, the model should not be assumed to handle sensor disconnection or degraded input quality.
- **Latency and availability:** The necessary observation time of a slow modality, additional equipment, and synchronization requirements may offset part of the benefit.
- **Evidence extrapolation:** The effectiveness of EEG–fNIRS in motor-classification tasks does not prove the same gain in speech BCIs or in long-term clinical use.

(Baltrušaitis et al., 2019, IEEE TPAMI; Zhao et al., 2024, ACM Comput Surv; Fazli et al., 2012, NeuroImage; Shin et al., 2017, IEEE TNSRE)

## References

| In-text citation | Authors / institution, year and title | Journal / publication information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Baltrušaitis et al., 2019, IEEE TPAMI) | Tadas Baltrušaitis, Chaitanya Ahuja & Louis-Philippe Morency. Multimodal Machine Learning: A Survey and Taxonomy | IEEE Trans Pattern Anal Mach Intell 41:423–443 | [DOI](https://doi.org/10.1109/TPAMI.2018.2798607); [author manuscript](https://arxiv.org/abs/1705.09406) | Academic survey | Abstract and taxonomy support fusion, alignment, complementarity and redundancy; not BCI clinical validation. |
| (Zhao et al., 2024, ACM Comput Surv) | Fei Zhao, Chengcui Zhang & Baocheng Geng. Deep Multimodal Data Fusion | ACM Comput Surv 56(9):216 | [DOI](https://doi.org/10.1145/3649447) | Academic survey | Abstract and §§1–3 support fusion levels, interaction operators and cross-modal attention; not BCI-specific efficacy evidence. |
| (Fazli et al., 2012, NeuroImage) | Siamac Fazli et al. Enhanced performance by a hybrid NIRS–EEG brain computer interface | NeuroImage 59:519–529 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.07.084) | Original human study | Abstract supports joint recording, motor imagery and hemodynamic-delay limits; the study includes a meta-classifier and is not evidence of direct feature concatenation. |
| (Li et al., 2017, Front Hum Neurosci) | Rihui Li, Thomas Potter, Weitian Huang & Yingchun Zhang. Enhancing Performance of a Hybrid EEG-fNIRS System Using Channel Selection and Early Temporal Features | Front Hum Neurosci 11:462 | [DOI](https://doi.org/10.3389/fnhum.2017.00462) | Original human study | Abstract and Classification section support windows, 48-dimensional features and single-modality controls; actual movement in healthy people. |
| (Chiarelli et al., 2018, J Neural Eng) | Antonio Maria Chiarelli, Pierpaolo Croce, Arcangelo Merla & Filippo Zappasodi. Deep learning for hybrid EEG-fNIRS brain-computer interface: application to motor imagery classification | J Neural Eng 15:036028 | [DOI](https://doi.org/10.1088/1741-2552/aaaf82); [Abstract](https://pubmed.ncbi.nlm.nih.gov/29446352/) | Original human study | Abstract supports 15-participant motor imagery and comparison with deep models; specific network and absolute accuracy not verified. |
| (Li et al., 2023, Front Neurosci) | Yang Li, Xin Zhang & Dong Ming. Early-stage fusion of EEG and fNIRS improves classification of motor imagery | Front Neurosci 16:1062889; published 2023-01-09, volume year 2022 | [DOI](https://doi.org/10.3389/fnins.2022.1062889) | Original data analysis | Abstract, preprocessing, training strategy, voting and results support stage comparison and within-subject validation; citation year follows the journal's recommended format. |
| (Shin et al., 2017, IEEE TNSRE) | Jaeyoung Shin et al. Open Access Dataset for EEG+NIRS Single-Trial Classification | IEEE Trans Neural Syst Rehabil Eng 25:1735–1745 | [DOI](https://doi.org/10.1109/TNSRE.2016.2628057); [Abstract](https://pubmed.ncbi.nlm.nih.gov/27849545/) | Original data paper | Abstract supports tasks, joint-analysis baseline and open data resource; data not downloaded or verified. |
| (Metzger et al., 2023, Nature) | Sean L. Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control | Nature, 2023 | [DOI](https://doi.org/10.1038/s41586-023-06443-4) | Original human study | Abstract supports an instance of multimodal output; not an EEG–fNIRS feature-fusion study. |
| (Andrew et al., 2013, ICML) | Galen Andrew, Raman Arora, Jeff Bilmes & Karen Livescu. Deep Canonical Correlation Analysis | ICML, PMLR 28(3):1247–1255 | [Official paper](https://proceedings.mlr.press/v28/andrew13.html) | Original algorithm study | Abstract supports DCCA and its relation to CCA; not BCI validation. |
| (Zadeh et al., 2017, EMNLP) | Amir Zadeh, Minghai Chen, Soujanya Poria, Erik Cambria & Louis-Philippe Morency. Tensor Fusion Network for Multimodal Sentiment Analysis | EMNLP 2017:1103–1114 | [DOI](https://doi.org/10.18653/v1/D17-1115) | Original algorithm study | Abstract supports intra-modal and cross-modal modeling by tensor fusion; task is sentiment analysis. |
| (Neverova et al., 2016, IEEE TPAMI) | Natalia Neverova et al. ModDrop: Adaptive Multi-Modal Gesture Recognition | IEEE TPAMI 38:1692–1706 | [DOI](https://doi.org/10.1109/TPAMI.2015.2461544) | Original algorithm study | Abstract supports randomly dropping modalities and validation with missing inputs; not a BCI task. |
| (Yücel et al., 2021, Neurophotonics) | Meryem A. Yücel et al. Best practices for fNIRS publications | Neurophotonics 8:012101 | [DOI](https://doi.org/10.1117/1.NPh.8.1.012101); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7793571/) | Professional best-practice guideline | Framework for fNIRS method reporting and quality control; not a fusion-accuracy standard. |
| (Willett et al., 2023, Nature) | Francis R. Willett et al. A high-performance speech neuroprosthesis | Nature 620:1031–1036 | [DOI](https://doi.org/10.1038/s41586-023-06377-x); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/) | Original human study | Extended Data Fig. 5c: multi-feature ablation within the same intracortical recording; not a multisensor-modality study. |
| (Wang et al., 2026, Front Neurorobot) | Ke Wang et al. Hybrid EEG–EMG intention decoding for real-time triggering of a lower-limb exoskeleton | Front Neurorobot 20:1914651, 2026-09-03 | [DOI](https://doi.org/10.3389/fnbot.2026.1914651); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13581620/) | Original human study | Abstract, Method and Table 2; EEG–EMG feature concatenation and online control, proof of concept in healthy people. |
