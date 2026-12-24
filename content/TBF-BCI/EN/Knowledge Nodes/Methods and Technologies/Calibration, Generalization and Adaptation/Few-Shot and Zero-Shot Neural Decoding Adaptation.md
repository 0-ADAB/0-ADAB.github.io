---
publish: true
aliases:
  - Few-shot neural decoding
  - Zero-shot neural decoding
  - Few-shot adaptation
  - Zero-calibration BCI
  - Low-sample calibration
title: Few-Shot and Zero-Shot Neural Decoding Adaptation
description: Neural decoding under strictly limited target-domain labels using pretraining, meta-learning, parameter-efficient adaptation, or cross-domain shared structure, evaluated by target-data availability and independent test protocols.
created: 2026-12-19T06:26:15.010Z
---

# Few-Shot and Zero-Shot Neural Decoding Adaptation

> **One-sentence introduction:** Few-shot and zero-shot neural decoding adaptation is a family of methods that achieve decoding with few or no target labels for a new user, recording session, or task by reusing transferable knowledge from existing models and data; zero labels do not automatically mean zero target data, zero model updating, or zero user training (Finn et al., 2017, ICML; Azabou et al., 2023, NeurIPS; Kim & Kim, 2025, IEEE TNSRE).

## Quick Understanding

Neural decoders usually require task-labeled data collected from a given user in order to learn a mapping from neural activity to intent or movement parameters. For a new recording session, electrodes may observe different units, and the same intent may present different EEG features. Few-shot methods do not fit all parameters from scratch; they reuse structure obtained from other recordings and complete limited individualization on a very small support set. Strict zero-shot deployment outputs results directly without fitting the model to target-individual data.

The key here is not the number of network parameters, but the relation between transferable information and target-domain differences. Frozen parameters, semantic matching of unseen classes, and unsupervised target-domain alignment may all be called zero-shot, but their information conditions differ and their performance cannot be compared directly (Ye et al., 2023, NeurIPS; Wang et al., 2025, Front Neurosci; Kim & Kim, 2025, IEEE TNSRE).

## Method Objectives and Applicability Conditions

### 1. Formal Definition and Information Budget

Let the source domain consist of several people, sessions, or tasks $\mathcal D_s^j$, with a labeled target support set $S_t$, unlabeled data $U_t$, and a final test set $Q_t$. The goal is to construct a predictor $f_t$ using the source domain and explicitly permitted target information, reducing target risk:

$$
R_t(f_t)=\mathbb E_{(x,y)\sim P_t}[\ell(f_t(x),y)].
$$

Classification outputs can be MI classes or P300 targets; continuous tasks can involve hand velocity, position, or other behavioral variables. It should be specified whether $x$ is raw signal, counts, event tokens, or already processed features, and whether $y$ is real behavior, an experimental cue, or a proxy intent label.

| Protocol | Target labels | Are target unlabeled data used for fitting? | Target adaptation |
| --- | --- | --- | --- |
| Few-shot supervised | $K$ independent trials per class or a specified duration | As specified by protocol | Allowed |
| Strict zero-calibration, inductive | 0 | No | No target data used to update parameters or statistics |
| Unsupervised target adaptation | 0 | Yes | Parameters, alignment matrices, or normalization statistics may be updated |
| Transductive zero-label | 0 | The input of the whole target test batch may be used | Results must not be described as single-sample instantaneous prediction |
| Unseen-class zero-shot | No training labels for the new class | As specified by protocol | Requires additional semantic or attribute definitions |

The table above is an operational distinction for standardizing information budgets. Different studies may use the wording "zero-shot" or "zero-calibration" differently; the specific data protocol, not the paper title, is authoritative (Finn et al., 2017, ICML; Ye et al., 2023, NeurIPS; Kim & Kim, 2025, IEEE TNSRE).

### 2. Units of Few-Shot Measurement

An $N$-way $K$-shot classification task has $N$ target classes and $K$ labeled samples per class, for $NK$ support samples in total. If one trial is split into multiple correlated EEG windows, each window cannot be counted as an independent shot. Continuous movement decoding has no natural class shot; report the true effective labeled duration, number of complete trials, movement coverage, and acquisition time.

For example, cutting one 10-second trajectory into 500 windows of 20 ms does not yield 500 mutually independent behavioral trials. When counting in trials, the duration of each trial and the overhead of device preparation, cues, and rest should also be reported.

### 3. Transfer Axes and Prior Conditions

- Cross-session: the same participant and task, with recording statistics or unit identity changed.
- Cross-subject: physiological differences, motor strategies, anatomical locations, and measurement conditions changed.
- Cross-task: target behavior, cueing format, output definition, or class space may change.
- Cross-device, cross-institution: channel layouts, sampling, filtering, and labeling protocols differ.
- Cross-modality: EEG, ECoG, spikes, and calcium imaging have different data-generating mechanisms; sharing a Transformer architecture alone does not justify assuming interchangeable weights or representations.

Generally, task-related shared structure, interpretable input mappings, and consistent output semantics are required. If the training set contains only the same two movement classes and the new task requires identifying an undefined third intent, the existing classification head cannot automatically generate valid semantics for the new class (Ye et al., 2023, NeurIPS; Azabou et al., 2023, NeurIPS).

## Basic Principles

### 1. Shared Parameters and Target Conditioning

Decompose the decoder as

$$
\hat y=g_\psi(f_\theta(x,e_t)),
$$

where $f_\theta$ is a shared encoder, $g_\psi$ a prediction head, and $e_t$ a conditional representation of the target user, session, or recording units. If the target domain requires only low-dimensional corrections such as baseline, amplitude, or channel mixing, fitting only $e_t$ or the prediction head reduces overfitting under few-shot conditions. If the source encoder has already discarded information needed by the target, updating only the output layer cannot recover those features.

After source-domain pretraining, a target loss with parameter anchoring can be used:

$$
\hat\phi_t=\arg\min_\phi
\left[
\frac1{|S_t|}\sum_{(x,y)\in S_t}\ell(g_\phi(f_{\theta_0}(x)),y)
+\lambda\Vert\phi-\phi_0\Vert_2^2
\right].
$$

Here $\theta_0$ is frozen, $\phi_0$ the pretrained readout parameters, and $\lambda$ the prior strength. This expression is a general form of parameter-constrained fine-tuning, not the complete implementation of a specific BCI paper. If a shared model is mismatched to the target domain, strong constraints can cause persistent bias; if constraints are too weak, a small amount of data may dominate the model.

### 2. Meta-Learning: Learning an Initialization That Adapts Quickly

Model-Agnostic Meta-Learning (MAML) uses a set of meta-tasks. Each task $j$ is split into a support set $S_j$ and a query set $Q_j$. The inner loop performs one or more updates on the initial parameters:

$$
\theta'_j=\theta-\alpha\nabla_\theta\mathcal L_{S_j}(\theta).
$$

The outer loop minimizes risk on an independent query set after adaptation:

$$
\min_\theta\ \mathbb E_j\mathcal L_{Q_j}(\theta'_j).
$$

Here $\alpha$ is the inner-loop step size. In full second-order MAML, the outer gradient passes through the inner update mapping; a first-order approximation drops the corresponding higher derivatives to reduce computation. The core is to optimize the outcome after adaptation with little data, not merely the average classification accuracy on source data (Finn et al., 2017, ICML).

In cross-subject EEG, a meta-task can be defined as the same set of MI classes for one subject, with support and query trials separated; the meaning of "task" in meta-learning must not be conflated with physiological movement classes. The TCPL of Wang et al. belongs to a related line of efficient adaptation via task-conditioned representations, not a simple extrapolation of MAML image-benchmark results to EEG (Wang et al., 2025, Front Neurosci).

### 3. Metric-Based Few-Shot Decoding

For the support samples $S_k$ of each class, a class prototype can be computed by the shared encoder:

$$
c_k=\frac1{|S_k|}\sum_{x_i\in S_k}f_\theta(x_i),\qquad
p(y=k\mid x,S)\propto \exp[-d(f_\theta(x),c_k)/T].
$$

This expression represents the common prototype-distance classification approach; with squared Euclidean distance it can be viewed as a classifier under an equal-variance cluster assumption. $T$ is temperature and $d$ a specified distance. Prototype estimation depends on the representativeness of support samples, and with $K=1$ it is sensitive to single-trial artifacts. It applies when class labels are known and every class has support samples; unknown classes cannot be identified without a prototype or semantic prior. The foundational prototype-network study used a learned metric space for few-shot classification and unseen-class matching; only the general method mechanism is cited here, and image-benchmark results are not treated as BCI evidence (Snell et al., 2017, NeurIPS).

### 4. Pretraining and Target Adaptation

Taking masked reconstruction as an example, part of the positions $\mathcal M$ of a neural sequence $X$ is masked and pretraining predicts their content; for counts $n_{it}$ one can use Poisson negative log-likelihood:

$$
\mathcal L_{\rm mask}=
\sum_{(i,t)\in\mathcal M}
\left[\mu_{it}-n_{it}\log\mu_{it}+\log(n_{it}!)\right].
$$

$\mu_{it}>0$ is the predicted mean count in the bin, not a Hz firing rate unmultiplied by bin width. Self-supervised pretraining does not require behavioral labels for every source window, but the downstream readout usually still needs behavioral supervision or other usable target constraints. Better reconstruction of neural statistics is not equivalent to better motor-intent accuracy; neural likelihood and behavioral decoding should be evaluated separately (Ye et al., 2023, NeurIPS).

### 5. Identity of Different Recording Units: NDT2 and POYO

Different intracortical recording sessions may observe different neurons; "channel 17" cannot be directly assumed to be the same biological neuron. Common approaches handle this difference with session/subject context, input mappings, or unit embeddings.

NDT2 organizes multi-context neural counts as input to a spatiotemporal Transformer and improves data efficiency through context conditioning, cross-recording pretraining, and target fine-tuning. Its study examined cross-session, cross-subject, and cross-task transfer separately; it is not a universal decoder for arbitrary neural modalities (Ye et al., 2023, NeurIPS).

POYO builds tokens from individual spikes and unit identities, compresses variable-length event sequences into latent tokens via cross-attention, and queries outputs at behavioral times after shared processing. Unseen units in a new session can first learn new unit embeddings while the shared model stays fixed. The project page also gives full fine-tuning as an alternative. Learning new unit embeddings requires target data and optimization, so a "frozen shared model" does not equal strict zero calibration (Azabou et al., 2023, NeurIPS; POYO team, 2023, project documentation).

### 6. Zero-Shot Classes and Zero-Calibration Individuals Are Different Problems

Zero calibration with fixed known classes can directly run a classifier learned from a source population. Unseen-class zero-shot recognition requires class attributes, text, or other semantic representations. For example, when neural features are aligned with candidate class vectors $v_k$, prediction can be expressed as

$$
\hat y=\arg\max_{k\in\mathcal C_{\rm candidate}}
\operatorname{sim}(h(x),v_k).
$$

Even if target classes are held out from neural training samples, semantic representations of candidate classes and external information from the pretrained model may be used. This is an illustrative definition of a candidate-matching mechanism; image reconstruction or candidate-image retrieval cannot be equated with open-world motor-intent recognition. The EEG visual-category decoding of Li and Wei used class-reconstruction training and CLIP representations for cross-modal matching, an instance of unseen-class zero-shot (Li & Wei, 2025, J Neural Eng). Specific studies must still check the number of candidates, stimulus splits, and training data of the semantic encoder.

## Implementation Workflow and Key Parameters

### 1. Data Protocol Before Model Training

1. Define the target-domain axes and label space, signal processing, target-data budget, and permitted target unlabeled information.
2. First split the source training population, source development population, and target test population. Split cross-session tasks by session and cross-category tasks by held-out class.
3. Fit all preprocessing statistics and the model on source training data, or state explicitly whether target statistics may enter adaptation. Use the source development domain to simulate few-shot hyperparameter selection.
4. Draw a support set in the target domain and retain an independent query set. The raw trial and all derived windows of each shot belong to the same set.
5. Choose between a frozen encoder, readout fine-tuning, embedding adaptation, or full fine-tuning; record initialization, training steps, and the number of times target labels are used.
6. Test the same query set under all budgets, repeat support-set sampling, and report randomness. Zero-shot settings do not permit post hoc model selection using target query results.
7. For online deployment, additionally measure data-acquisition duration, computation time, user familiarization training, and continuous interaction outcomes.

(Finn et al., 2017, ICML; Wang et al., 2025, Front Neurosci; Ye et al., 2023, NeurIPS)

### 2. Parameter Selection and Reproducibility Records

| Parameter or resource | Meaning | Quality control |
| --- | --- | --- |
| $K$, trial duration | Labeled information budget | Count per class, total duration, and effective samples |
| Source-domain size | People, sessions, recording duration, signal units | Report training coverage and overlap with target domain |
| Frozen layers and trainable parameters | Target-domain degrees of freedom | Compare linear head, partial layers, and full parameters |
| Inner-loop steps and learning rate | Target update strength | Select on source development domain; target query frozen |
| Regularization and weight anchoring | Limit target overfitting | Check negative transfer |
| Mask ratio and spatiotemporal tokens | Self-supervised task | Record sampling, count units, and masking method |
| New unit/session embeddings | Representation of differing recording identities | State whether target labels participate in training |
| Computational cost | Source pretraining, target update, and inference | Report separately; fine-tuning time alone is insufficient |

There is no globally optimal $K$, number of frozen layers, or step size. A specific original paper's hyperparameters can serve as a reproduction configuration only with the same data and implementation, not as defaults.

### 3. Strong Baselines

Few-shot comparisons should include at least: running the source model directly, a simple model fitted from scratch on the same support set, frozen source features with only a linear head updated, and the proposed adaptation method. For EEG one can add covariance or spatial-feature models with independent tuning; for continuous intracortical decoding one can add linear readout, Wiener, or Kalman-type baselines. If the source model is heavily tuned while the few-shot baseline uses default parameters, the advantage does not come purely from the adaptation mechanism.

If pretraining uses early recordings from the target session, evaluate it as cross-time adaptation; if it uses unlabeled neural data from the same target recording, state the transductive or unsupervised setting. For multicenter public data, track whether derived datasets contain the same original animals, sessions, or EEG populations.

## Performance Evaluation and Quality Control

### 1. Budget–Performance Curves

Report $K=0$ and several prespecified support budgets, computing accuracy, balanced accuracy, macro F1, or task-relevant $R^2$ and RMSE under the same splits. For continuous targets:

$$
R^2=1-\frac{\sum_t(y_t-\hat y_t)^2}{\sum_t(y_t-\bar y)^2}.
$$

The aggregation convention for multi-axis $R^2$, time alignment, and mean baseline must be explicit. Negative $R^2$ is not a computational error; it means worse than the corresponding baseline. For models fitted with target data, also report the actual labeled duration required to reach a preset performance and the total time spent on target fitting. An $R^2$ on one dataset cannot be compared directly with accuracy on a different EEG task.

### 2. Generalization and Statistics

- Use independent target users or sessions as the statistical unit, repeatedly draw support sets, and distinguish sampling variance from training-seed variance.
- Report the mean and distribution, worst-user results, failure rate, and degradation relative to the source model. An aggregate mean may hide the fact that some people need extensive calibration.
- Compare multiple methods on the same target domain and support set with a paired design, avoiding treating multiple windows of the same person as independent samples.
- Do not label a result as strictly unseen-individual when pretraining data overlap the final test domain.
- For unseen-class classification, report the number of candidate classes, chance baseline, performance on known and unseen classes, and out-of-candidate inputs; selecting one among only unseen classes is different from broad zero-shot classification.

### 3. Online Validation

Behavioral labels in offline neural data usually come from actual movements or experimental cues; for participants with severe motor impairment, true intent may not be directly measurable independently. Online calibration should state what supervision is provided, when labels become available, and how feedback changes the user's strategy.

If an online system requires no individual model training but still requires the user to familiarize themselves with stimuli, attention, or control, call it zero-model calibration rather than zero user learning. Online evaluation should also record task-completion success rate, time per selection, error recovery, and dropout. The P300 experiment of Kim and Kim provides one piece of evidence for such direct deployment, but does not mean all BCI paradigms can be calibration-free (Kim & Kim, 2025, IEEE TNSRE).

## Relationship to Brain–Computer Interfaces

Few-shot adaptation bears directly on first-use cost, cross-day recovery of control, and deployment of large neural decoding models. For scalp EEG, the focus is transferable spatiotemporal features, subject conditioning, and few-trial calibration; for intracortical BCIs, it additionally includes new-unit matching, dynamic representations, and continuous behavioral mappings; for P300, the standardized task structure enables pretrained spatial filtering and direct classification. Technical feasibility must be determined per task, rather than assuming different neural signals can be merged directly for training (Azabou et al., 2023, NeurIPS; Ye et al., 2023, NeurIPS; Kim & Kim, 2025, IEEE TNSRE).

## Representative Studies and Reproduction Information

### 1. POYO: Unified Modeling of Heterogeneous Intracortical Recordings

Azabou et al. (NeurIPS 2023) report a multi-session model built from more than 158 recording sessions, more than 27,373 neural units, and over 100 hours of recordings in seven nonhuman primates. Their event tokens, PerceiverIO backbone, and new-unit embedding mechanism allow transfer to unseen sessions. The study provides evidence for few-label adaptation and cannot be read as zero-shot decoding of arbitrary objects without target-unit identification.

The project page shows both learning unit embeddings with a fixed backbone and full fine-tuning; the specific use of 256 latent tokens in their model is a configuration of that system, not an estimate of the intrinsic dimension of neural populations. The formal conference abstract and project documentation were obtained; the public implementation was not independently run, and exact few-shot budget curves need checking against the formal paper's figures (Azabou et al., 2023, NeurIPS; POYO team, 2023, project documentation).

### 2. NDT2: Positive and Negative Evidence for Cross-Domain Pretraining

Ye et al. used a spatiotemporal Transformer to study multi-context unsupervised pretraining and behavioral decoding. In the RTT experiment of their Fig. 4, a large cross-session model adapted with 100 target trials reached neural-prediction NLL similar to a model trained on about 1,000 same-session trials; this is not a tenfold behavioral accuracy gain, nor a tenfold reduction in calibration for human closed loops.

In the same Fig. 4, cross-subject and cross-task pretraining gave weaker scaling gains in neural NLL than cross-session; as target data increased to about 3,000 trials, the relevant model results converged. In Table 2, offline decoding of reach intent for two human participants showed no benefit from macaque-data pretraining. Therefore, gains from large-data pretraining depend on how close the data are to the target task and cannot be predicted from cumulative duration alone (Ye et al., 2023, NeurIPS).

Official code entry: https://github.com/joel99/contextgeneralbci . This round checked the conference page and PMC preprint full text; the repository commit and reproduction environment were not locked.

### 3. TCPL: Cross-Subject Few-Shot EEG Adaptation

The TCPL of Wang et al. generates subject-conditioned prompts from a small number of target trials and combines TCN with Transformer for EEG. In the paper's table, 1-shot and 20-shot accuracies on PhysioNet MMIDB are 65.3% ± 2.4 and 83.1% ± 1.5; EEGNet in the same table gives 51.7% ± 3.2 and 74.8% ± 1.8. The table reports mean and standard deviation. Results are limited to that paper's cross-person few-shot split and implementation; they are not clinical real-time efficacy. The abstract lists three datasets while the table involves only PhysioNet and BCI2a, so the table's results must not be attributed to the third dataset (Wang et al., 2025, Front Neurosci).

### 4. P300: Real-Time Experiment with Zero Individual Training

Kim and Kim applied pretrained xDAWN spatial filters and a CNN to single-trial P300 BCI. A real-time IoT control experiment without subject-specific adaptation reported 85.2% decoding accuracy, with an offline benchmark of 87.8%. The authors also analyzed the effects of stimulus timing and attentional state on errors. This result shows that strict zero-individual-model training is feasible in real time for a specific task; it cannot be extended to zero calibration with no device preparation, no cues, and arbitrary EEG tasks (Kim & Kim, 2025, IEEE TNSRE).

This round obtained the PubMed abstract; the complete number of objects, instruction set, statistical tests, and online error distribution still require full-text verification.

### 5. Zero-Shot EEG Classification of Unseen Visual Categories

Li and Wei used two-stage training with class reconstruction and CLIP features on the ImageStimulus-EEG dataset for unseen visual-category classification. The 50-way task reported top-1, top-3, and top-5 accuracies of 17.77%, 38.76%, and 54.75%. If candidate classes are equally probable and uniform guessing without replacement is used, the corresponding theoretical chance levels are 2%, 6%, and 10%. This is decoding of visual stimuli from a fixed candidate set and cannot be interpreted as free-thought recognition without candidate restrictions or as zero-individual calibration. The PubMed abstract was obtained; the full cross-subject split and stimulus repetition conditions were not verified (Li & Wei, 2025, J Neural Eng).

### 6. Subject-Independent Meta-Learning

Ng and Guan extended the organization of meta-tasks from conventional task classification to subject adaptation in EEG, testing few-/zero-calibration models for multiclass inner speech and two-class motor imagery. The study supports the method line of constructing meta-tasks by subject; this round verified only the abstract and institutional bibliographic information, did not obtain complete result tables for each budget, and therefore does not write specific numbers or infer clinical efficacy from it (Ng & Guan, 2024, Neural Netw).

## Applicability Limits and Failure Conditions

1. **Negative transfer:** When source data mismatch target behavior, neural representation, or recording conditions, strong shared priors can reduce target performance. The NDT2 human offline result shows cross-species gains are not automatic (Ye et al., 2023, NeurIPS).
2. **Confusion of source-model capacity and label budget:** A large model using more source labels does not mean the total data cost has been reduced.
3. **Insufficient support set:** When a few trials do not cover task states, movement directions, or attentional fluctuations, estimates have high uncertainty.
4. **Identity and semantic mismatch:** If new units cannot be mapped to a shared representation, or new commands lack their training-time meaning, a fixed readout may fail.
5. **Target-information leakage:** Normalizing over the whole target session, selecting hyperparameters with query labels, overlapping windows, and duplicated raw records can all inflate generalization.
6. **Mismatch of behavioral and neural prediction metrics:** Better reconstruction likelihood does not guarantee better control; NDT2's results across transfer axes require separate evaluation of both metrics.
7. **Insufficient online evidence:** Offline few-shot curves cannot replace prospective real-time studies in new users; this round has not verified enough long-term closed-loop evidence across devices and populations, nor independently reproduced all controls.

Related topics (pending full-vault confirmation): individualized decoder calibration, transfer learning and domain adaptation, cross-session feature alignment, semi-supervised and weakly supervised calibration, uncertainty estimation and out-of-distribution detection.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Finn et al., 2017, ICML | Finn C; Abbeel P; Levine S (2017). Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks | PMLR 70:1126–1135 | https://proceedings.mlr.press/v70/finn17a.html | Original method | Conference abstract and full-text index; support/query two-level adaptation, not BCI original validation |
| Azabou et al., 2023, NeurIPS | Azabou M et al. (2023). A Unified, Scalable Framework for Neural Population Decoding | NeurIPS 36 | https://papers.nips.cc/paper\_files/paper/2023/hash/8ca113d122584f12a6727341aaf58887-Abstract-Conference.html | Original research | Formal conference abstract; multi-session scale, event tokens, few-label adaptation |
| POYO team, 2023, project documentation | POYO team (corresponding to the 2023 paper). POYO-1 | Research team project page | https://poyo-brain.github.io/ | Technical documentation | Project page architecture and Finetuning section; unit embeddings and shared weights, code not run |
| Ye et al., 2023, NeurIPS | Ye J; Collinger J; Wehbe L; Gaunt R (2023). Neural Data Transformer 2: Multi-context Pretraining for Neural Spiking Activity | NeurIPS 36; PMC preprint | https://pmc.ncbi.nlm.nih.gov/articles/PMC10541112/；https://papers.nips.cc/paper\_files/paper/2023/hash/fe51de4e7baf52e743b679e3bdba7905-Abstract-Conference.html | Original research | Formal abstract and open full text Fig. 4, Table 2; results by transfer axis and limitations |
| Wang et al., 2025, Front Neurosci | Wang P; Xie T; Zhou Y; Gong P; Chan RHM (2025). TCPL: task-conditioned prompt learning for few-shot cross-subject motor imagery EEG decoding | Front Neurosci | https://doi.org/10.3389/fnins.2025.1689286 | Original research | Open full text, methods and few-shot performance table; offline EEG |
| Kim & Kim, 2025, IEEE TNSRE | Kim J; Kim SP (2025). A Plug-and-Play P300-Based BCI With Zero-Training Application | IEEE Trans Neural Syst Rehabil Eng 33:3443–3454 | https://doi.org/10.1109/TNSRE.2025.3603979 | Original online BCI study | PubMed abstract; real-time single-trial zero-individual adaptation, full-text details pending |
| Snell et al., 2017, NeurIPS | Snell J; Swersky K; Zemel RS (2017). Prototypical Networks for Few-shot Learning | NeurIPS 30 | https://proceedings.neurips.cc/paper\_files/paper/2017/hash/cb8da6767461f2812ae4290eac7cbc42-Abstract.html | Original method | Conference abstract; metric space and class prototypes, not BCI empirical validation |
| Li & Wei, 2025, J Neural Eng | Li L; Wei B (2025). A two-stage EEG zero-shot classification algorithm guided by class reconstruction | J Neural Eng 22(4):046037 | https://doi.org/10.1088/1741-2552/adeaea | Original research | PubMed abstract; 50-way unseen visual classes, not cross-person zero calibration |
| Ng & Guan, 2024, Neural Netw | Ng HW; Guan C (2024). Subject-independent meta-learning framework towards optimal training of EEG-based classifiers | Neural Networks | https://doi.org/10.1016/j.neunet.2024.106108 | Original research | Indexed abstract and institutional bibliography; cross-person inner speech and motor imagery, full-text numbers pending |
