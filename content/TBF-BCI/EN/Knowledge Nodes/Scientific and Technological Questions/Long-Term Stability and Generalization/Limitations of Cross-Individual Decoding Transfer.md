---
publish: true
type: question
title: "What Are the Limits of Cross-Individual Decoding Transfer?"
description: "Organizes neurophysiological, measurement, and task-distribution differences in cross-individual BCI decoding, distinguishing zero-calibration, unsupervised adaptation, and individual fine-tuning, and discussing negative transfer, independent validation, data leakage, and clinical extrapolation through EEG and intracranial human studies."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# What Are the Limits of Cross-Individual Decoding Transfer?

> **Core question:** Can a brain–computer interface (BCI) decoder trained on neural data from other users be applied directly, or after minimal adaptation, to a new user? Which neurophysiological, acquisition-configuration, task, and statistical conditions limit transfer? How can one determine that reducing individual calibration burden still preserves reliable functional control?

## Why It Matters?

Individual calibration requires the patient to provide a sufficient amount of task-relevant neural data. For patients with severe motor impairment or fatigue, prolonged data collection can increase the burden of use. However, brain activity, spatial signal distribution, and available channels differ across individuals, so a model that performs well on existing users does not necessarily apply to a new user.

Human EEG studies show that data from other individuals can reduce calibration and can even be used for adaptation with unlabeled target data; transfer from healthy participants to patients with stroke has also been studied directly (He & Wu, 2020, IEEE TBME; Wang et al., 2025, IEEE TBME; Nagarajan et al., 2024, J Neural Eng). On the other hand, a 2026 intracortical speech and handwriting decoding preprint found that without a trainable person/dataset-specific input layer, cross-brain transfer could perform worse than training on target-individual data alone (Levin et al., 2026, bioRxiv).

Thus, the central issue of transfer is not only achieving a higher average accuracy, but also specifying target-data usage, individual differences, negative transfer, test independence, and reliability in actual deployment.

## Scope of the Question and Operational Definitions

This node focuses on cross-individual neural-signal decoding, with direct evidence covering scalp electroencephalography (EEG) motor imagery (MI), event-related potentials (ERP), steady-state visual evoked potentials (SSVEP), and intracranial speech and handwriting decoding. Cross-session and cross-device transfer are used to illustrate different sources of change, but are not synonyms for cross-individual transfer.

| Term | Operational convention |
| --- | --- |
| Source domain | Individuals, datasets, and their acquisition conditions supplying pretraining or transfer knowledge |
| Target domain | The new user for whom the model is intended and associated conditions |
| Transfer learning (TL) | Using source-domain knowledge to improve learning or performance on a target-domain task |
| Domain adaptation (DA) | Using target-domain information to reduce differences between source and target domains |
| Domain generalization (DG) | Learning a model applicable to new domains without target-domain training or adaptation data |
| Covariate shift | Statistical assumption that the input distribution changes while the label-conditional distribution given the input stays the same |
| Conditional distribution shift | Change in the output or label relationship associated with the same input |
| Unsupervised adaptation | Adaptation using target-individual data without their task labels |
| Few-shot calibration | Model adjustment using a small amount of labeled target-individual data and similar inputs |
| Negative transfer | Under explicitly matched target-data budget, testing, and evaluation conditions, a transfer method performing worse than the corresponding no-transfer baseline |
| Leave-One-Subject-Out (LOSO) | Each round treats one independent participant as the target test subject, with the others used for corresponding training; target-adaptation and tuning permissions must still be stated |
| Data leakage | Test information influencing model training, selection, or adaptation under conditions incompatible with intended deployment, biasing evaluation |

Based on Saha & Baumert, 2020, Front Comput Neurosci; He & Wu, 2020, IEEE TBME; Ahmed et al., 2026, Front Syst Neurosci; Brookshire et al., 2024, Front Neurosci.

Strict zero individual calibration in this node means that no target-individual data are used to train, select, or adapt the model before target testing begins; normal inference of course requires the target individual's current input. No task calibration does not equal no target data, and unsupervised adaptation does not equal full domain generalization.

## Established Understanding and Main Explanations

### 1. Cross-Individual Differences Arise at Multiple Levels

| Level of variation | Possible differences | Limit on transfer |
| --- | --- | --- |
| Neuroanatomy and tissue structure | Cortical spatial organization, head conductivity properties, neural-population sampling | The same channel name may correspond to different effective neural sources |
| Neurophysiology and task strategy | Rhythm frequencies, task responses, motor-imagery or language strategies | Signal distributions under the same task label may differ |
| Pathology and functional state | Lesions, functional reorganization, neurodegeneration, residual abilities | Healthy training data may not represent patients |
| Electrode and measurement configuration | Position, channel count, reference, sampling, noise | Feature dimensions and spatial relations may not match |
| Task and label definitions | Left/right motor imagery, imagery/rest, words or phonemes | Transfer target may not be the same prediction problem |
| Time and use environment | Fatigue, attention, practice, device changes | A cross-individual model may still drift across days |
| Output and assistance mechanisms | Autonomous control, language models, task rules | Decoding accuracy may not correspond to the same functional outcome |

Based on Saha & Baumert, 2020, Front Comput Neurosci; Nagarajan et al., 2024, J Neural Eng; Singh et al., 2025, Nat Commun; Levin et al., 2026, bioRxiv. This table is a synthesis of research mechanisms and does not mean independent effects of each factor have been quantified in all architectures.

For EEG, identically named electrodes mainly provide an approximate correspondence of scalp spatial location; intracranial microelectrodes may directly sample different cell populations. One cannot assume that channel 10 in one patient has the same meaning as channel 10 in another. For intracranial speech decoding, population-shared representations and individual-specific input mappings may coexist.

### 2. Distribution Similarity Does Not Equal the Same Task Relationship

Let the joint distributions of neural features and labels in source and target domains be $P_s(X,Y)$ and $P_t(X,Y)$, so:

$$
P(X,Y)=P(Y\mid X)P(X)
$$

When $P_s(X)\ne P_t(X)$ and $P_s(Y\mid X)=P_t(Y\mid X)$, the ideal definition of covariate shift is satisfied. Clinical BCIs, however, may simultaneously involve changes in conditional distributions, label spaces, class proportions, and measurement spaces. For example, healthy left/right hand imagery classification and stroke imagery/rest classification are both binary, but their label meanings differ.

Therefore, reducing the overall statistical distance between source and target domains does not guarantee preservation of target-task information. If class-related genuine differences are mistakenly treated as domain features to be removed, adaptation can also impair recognition. This explanation is based on Saha & Baumert, 2020, Front Comput Neurosci and Nagarajan et al., 2024, J Neural Eng, as a node-level statistical-mechanism synthesis.

### 3. Different Transfer Methods Address Different Levels

| Method category | Main objective | Key limitation |
| --- | --- | --- |
| Direct use of source model | Requires no target-individual training data | Sensitive to individual feature differences |
| Data or covariance alignment | Harmonizes part of input statistical properties | Does not guarantee identical class-conditional distributions |
| Source-individual selection and weighting | Reduces influence of dissimilar source data | Similarity metric requires independent validation |
| Shared-feature learning | Extracts representations potentially shared across individuals | May lose individual task information |
| Individual input layer or mapping | Addresses non-correspondence between electrodes and neural sources | Usually still requires target data |
| Pretraining and fine-tuning | Lowers data needed to train a target model from scratch | Must report fine-tuning data, time, and labels |
| Unlabeled or resting-state adaptation | Lowers explicit task-calibration burden | Does not equal using no target data |

Based on He & Wu, 2020, IEEE TBME; Wang et al., 2025, IEEE TBME; Huang et al., 2023, IEEE TNSRE; Singh et al., 2025, Nat Commun; Levin et al., 2026, bioRxiv.

Euclidean Alignment (EA) is one example of statistical alignment. If the EEG trial matrix for trial $i$ is $X_i$, a reference covariance can be estimated from that domain's calibration or training samples:

$$
\bar R=\frac1N\sum_{i=1}^{N}X_iX_i^\top,\qquad
\widetilde X_i=\bar R^{-1/2}X_i
$$

Provided the matrix is invertible and the same covariance definition is used, the transformed reference covariance becomes the identity matrix. In practice, regularization may be needed, and data centering, matrix estimation, and numerical handling must be specified.

This is a simplified expression following the idea of EA (He & Wu, 2020, IEEE TBME), not a complete algorithm reproduction. If the target-domain reference covariance is estimated from target recordings, target data have already been used; if it is computed over the entire target test set, the evaluation must be labeled transductive—allowed to access a test batch—rather than online deployment without access to future recordings. Being unlabeled does not automatically mean being free of evaluation bias.

### 4. Transfer Conditions Across BCI Paradigms Cannot Be Mixed Directly

SSVEP stimulus frequencies provide an explicit external reference that may help build cross-individual templates; MI relies mainly on individual sensorimotor rhythm changes, so spatial features may differ substantially across people. ERP also requires matching stimulus-event timing and task structure. Intracranial speech decoding may share some phonological or motor representations, but actual electrode locations, language tasks, and output vocabularies may still differ.

Based on Saha & Baumert, 2020, Front Comput Neurosci; He & Wu, 2020, IEEE TBME; Huang et al., 2023, IEEE TNSRE; Singh et al., 2025, Nat Commun.

These differences cannot be used to establish a single transfer-difficulty ranking for all paradigms. Class counts, observation-window lengths, labels, task difficulty, and metrics differ across studies, so binary MI accuracy cannot be compared directly with 40-class SSVEP accuracy or phoneme error rate.

## Key Studies and Evidence

### 1. Early Evidence for Unlabeled EEG Data Alignment

He and Wu (2020) proposed Euclidean Alignment (EA), aligning EEG trials across individuals in Euclidean space before applying conventional signal processing and a classifier. Their offline and simulated-online MI and ERP experiments showed better performance than various no-alignment approaches and the Riemannian-space alignment methods compared.

(He & Wu, 2020, IEEE TBME)

This supports the feasibility of data alignment reducing part of the cross-domain difference. Not requiring target labels does not mean no target data; simulated online experiments are not real closed-loop patient deployment. This round verified the PubMed abstract and formal bibliographic record and does not report performance per dataset or target-adaptation sample counts that were not re-checked.

### 2. Transfer from Healthy Participants to Patients with Stroke: Label and Pathology Differences

Nagarajan et al. (2024) pretrained a model on healthy OpenBMI binary motor-imagery data and adapted it to an MI/rest detection task in patients with stroke.

| Item | Result reported in original abstract |
| --- | --- |
| Patients with stroke | 71 |
| Mean accuracy after domain adaptation | 71.15% ± 12.46% |
| Improvement over the pretrained model | 18.15% (P < 0.001) |
| Improvement over individual-specific Deep ConvNet | 7.64% (P < 0.001) |
| Improvement over individual-specific FBCSP | 5.55% (P < 0.001) |
| Healthy-to-stroke vs. stroke-to-stroke transfer | No statistically significant difference detected |

(Nagarajan et al., 2024, J Neural Eng)

Improvement values retain the percentage convention of the original abstract; because the full results table was not re-checked, they are not rewritten here as relative gains or percentage points. The results show that healthy data with adaptation can support a specific clinical task, while inter-individual dispersion remains marked. Failure to detect a difference does not prove statistical equivalence of the two source domains. The study evaluated MI detection, not rehabilitation outcomes or everyday device control.

Verified formal PubMed abstract and bibliographic record; patient disease course, target-calibration budget, model parameters, and subgroups were not checked item by item.

### 3. No Task Calibration Does Not Equal No Target Data

Wang et al. (2025) proposed Task-Free Transfer Learning (TFTL), combining data alignment, shared feature extraction, and classification, to build an individual model using the target user's resting-state EEG.

The study was validated on 5 public datasets and 3 network baselines. The abstract reports a maximum performance improvement of 15.67% with an associated P value of 2.4×10⁻⁵; the number of MI task-calibration trials required for each dataset was 0.

(Wang et al., 2025, IEEE TBME)

This is a maximum improvement, not an average across all datasets or users; the original abstract's percentage convention is retained and not reclassified as percentage points. Zero MI calibration trials do not mean zero EEG collection, because target-individual resting recordings were still used. The study cannot prove that all patients can use the system without any individual adaptation. Verified PubMed and IEEE abstracts; resting-recording duration and independent test splits for all datasets were not re-checked.

### 4. SSVEP: Research Direction Without Target Calibration

Huang et al. (2023) proposed a domain-generalization cross-individual SSVEP method that learns spatial filters and templates from source individuals without using target-individual EEG for training or calibration. The authors reported improved recognition performance over compared methods on three SSVEP datasets.

(Huang et al., 2023, IEEE TNSRE)

A study by Yu et al., formally published online 7 December 2026, further combines template transfer with a Transformer model. The abstract describes leave-one-participant-out evaluation, with target individuals participating neither in model training, transfer-prior construction, nor individual calibration.

| Data condition | Result reported in original abstract |
| --- | --- |
| Evaluation datasets | Two public datasets and one self-collected dataset |
| Signal-window length range | 0.2–1.2 s |
| Accuracy at 1.2 s across the three datasets | 91.56%, 86.30%, 92.69% |

(Yu et al., 2026, J Neural Eng)

This is algorithmic evidence for strict zero individual calibration; new devices, tasks, user groups, and online use still require verification. The 1.2 s value is a neural-signal window length, not total interaction time including stimulus switching, system computation, user selection, and error correction. The evaluation convention of the original abstract is used here; all test data, individual results, independent replication, and clinical samples were not verified, so universal plug-and-play performance is not claimed.

The Huang study was verified through PubMed and institutional-repository abstracts; the Yu study was verified through the formal PubMed bibliographic record and abstract of 7 December 2026, without full text. Recency alone is not treated as sufficient grounds for higher evidence quality.

### 5. Target Data Participating in Parameter Selection: LOSO Can Still Be Biased

Ahmed et al. (2026) compared Riemannian Procrustes Analysis (RPA), EA, and Correlation Alignment (CORAL) on EEG data from 18 participants performing covert spatial attention.

The authors used a LOSO framework and reported an average improvement of 3.4% (standard deviation 5.88) for optimized EA over a no-alignment baseline. In their limitations section, however, they explicitly state that part of the parameter sweep and fixed-EA parameter results were selected based on accuracy of the held-out target individual, meaning test information entered parameter optimization; an independent nested-LOSO estimate was not completed.

(Ahmed et al., 2026, Front Syst Neurosci, §4.6 and Discussion)

This improvement should therefore be treated as an upper bound under favorable parameter selection, not as an expected improvement in real deployment. The value of this source is that it concretely shows noting "LOSO" alone is insufficient to prove absence of data leakage. Verified publisher text limitations and the Discussion excerpt returned by PMC.

### 6. Intracranial Speech Decoding: Shared Cross-Individual Representations and Sampling Differences

Singh et al. (2025) studied 25 participants with drug-resistant epilepsy undergoing stereoelectroencephalography (sEEG) monitoring, using distributed recordings from 3641 depth electrodes in a tongue-twister task involving actual speech.

They found that a speech-phoneme decoding model initialized from population data improved on results trained on individual data alone, and some patients with limited cortical coverage also benefited from transfer. Increasing the number of source individuals improved different targets to different degrees, with some individuals showing no further significant improvement beyond three source individuals.

(Singh et al., 2025, Nat Commun, Results and Fig. 5)

This supports the possibility that some articulation-related representations are shared across individuals, but the participants were patients undergoing epilepsy diagnostic monitoring and the task included overt speech, which differs from conditions in people with long-standing paralysis attempting to speak. Population-model initialization plus individual adaptation also cannot be called strict zero calibration. 3641 electrodes are not 3641 independent patients, and phoneme decoding is not directly equivalent to word error rate in free conversation.

This round verified publisher abstract, Methods, Results, and related Discussion text; complete data and computational costs for all individual transfer models were not re-checked.

### 7. Evidence of Negative Transfer in Intracortical Clinical BCIs: Preprint

Levin et al. (2026) used data from 5 participants in the BrainGate2 clinical study to evaluate cross-brain transfer of intracortical speech and handwriting decoding. The abstract reports:

- Cross-brain transfer could improve performance when target-individual data were scarce (fewer than 200 sentences).
- A trainable dataset-specific input layer was important for combining data across individuals.
- Without the trainable input layer, cross-brain transfer failed and performed worse than training from scratch on target-individual data alone.
- Gains from source data differed across individuals and tasks.

(Levin et al., 2026, bioRxiv)

These results help explain non-correspondence in cross-individual neural-population sampling and show that shared representations cannot replace every individualized input mapping. Fewer than 200 sentences is an analysis condition of that study, not a universal clinical minimum dataset.

This round verified only the PubMed abstract and PMC bibliographic record of the 14 January 2026 preprint; no peer-reviewed formal version confirmable in this round was found. It is therefore treated as exploratory direct clinical-data evidence, not graded equally with published journal studies, and unreviewed sentence-level or word error rates are not reported.

### 8. Subject-Level Data Leakage: An Empirical Warning from Adjacent Clinical EEG

Brookshire et al. (2024) compared segment-level versus subject-level train/test splits on two EEG datasets: Alzheimer's disease recognition and seizure recognition.

In the Alzheimer's example, segment-level splitting produced accuracy above 99%, while performance on new subjects was not detected as differing from chance. Reviewing 63 related papers, the authors found that only 17 (27.0%) explicitly avoided the subject-information leakage in question.

(Brookshire et al., 2024, Front Neurosci, §3.2 and Discussion)

This is clinical EEG recognition rather than BCI intent decoding, so the 99% gap or 27% proportion cannot be extrapolated directly to BCI literature. It does show concretely that when the goal is unseen individuals, performance can be substantially overestimated if segments from the same person enter both training and test sets.

In cross-individual BCIs, one should also check overlapping windows from the same trials, different datasets from the same participant, fitted preprocessing parameters, feature selection, source-individual selection, and hyperparameter tuning. Verified publisher text and PubMed bibliographic record.

### 9. How Can One Tell Whether a Transfer Method Truly Reduces Calibration?

The following is an evidence-review convention, not a unified testing specification.

| Comparison scheme | Target data permitted | Question it can answer |
| --- | --- | --- |
| Direct generalization | No target training or adaptation data | Performance on first connection to a new user |
| Resting-state adaptation | Separate target resting-state recording | Performance without explicit task calibration |
| Unlabeled task adaptation | Separate target task recording without labels | Collection burden and unsupervised adaptation ability |
| Few-shot individual training | Specified amount of labeled target task data | Performance after individual calibration |
| Cross-individual pretraining plus fine-tuning | Equal target-data budget and fine-tuning | Whether source knowledge adds gain |
| Individual-specific sufficient training | More extensive target data | Performance reference and marginal calibration benefit |

Based on He & Wu, 2020, IEEE TBME; Wang et al., 2025, IEEE TBME; Nagarajan et al., 2024, J Neural Eng; Levin et al., 2026, bioRxiv.

Evaluation should compare transfer and no-transfer baselines on the same test set, task, and target-data budget, reporting actual collection, setup, computation, and user practice time. Reporting only "zero training" or "fewer than N calibrations" is insufficient to assess total use burden.

For target user $j$, transfer gain can be defined as:

$$
\Delta_j=M_j^{\mathrm{transfer}}-M_j^{\mathrm{baseline}}
$$

where $M$ is a directionally consistent performance metric (for example, accuracy where higher is better; for error rate, reverse the sign accordingly). Subject-level mean, median, distribution, and the proportion with $\Delta_j<0$ can then be reported. The latter is the observed proportion with negative gain and does not mean each negative value is statistically significant or clinically important.

This definition is a node-level analytical recommendation, not a validated safety threshold. Beyond average improvement, worst-case performance, individual failures, and uncertainty should be reported. When cross-individual data come from repeated measurements of the same person, repeated trials must not be treated as independent users.

### 10. How Can Target-User Independence Be Verified?

| Review step | Materials that must be specified |
| --- | --- |
| Unit of independence | Individual identities, repeated participants across datasets, train/validation/test splits |
| Inner tuning | Model selection on training sources or an allowed target calibration set |
| Outer validation | Held-out independent test set for target individuals, with test labels unused for selection |
| Preprocessing | Scope over which normalization, covariance, and feature-selection parameters are fitted |
| Target adaptation | Amount, timing, and test-batch involvement of resting, unlabeled, or labeled data |
| Baselines | No-transfer methods, conventional methods, and necessary sufficient-training reference under equal target-data budgets |
| Results | Individual distributions, errors, uncertainty, negative transfer, failed adaptation, and computational burden |
| External validation | Independent data from new centers, devices, diseases, use environments, and future sessions |
| Online validation | Closed-loop tasks, rejection, false triggers, error correction, usability, and safety |

Based on Ahmed et al., 2026, Front Syst Neurosci; Brookshire et al., 2024, Front Neurosci; Nagarajan et al., 2024, J Neural Eng.

LOSO can still evaluate few-shot transfer if adaptation from an independent target-individual calibration set is permitted, but the calibration set must be separated from the test set and the adaptation budget specified in advance. If a method claims strict zero calibration, target data must not be used for training, hyperparameter selection, or pre-adaptation. Methods computing unlabeled statistics over the entire test batch should be explicitly labeled transductive evaluations and not treated as online results with the same real-time information conditions.

For function- or safety-related applications, one must also test false triggers in non-task states, the relation between model confidence and actual errors, anomalous inputs, and usable states after adaptation failure, according to intended use. Model output probabilities cannot be treated unvalidated as probabilities of correct intent. This node does not prescribe universal confidence thresholds or clinical device adjustment procedures.

## Current Best-Supported Answer

1. Cross-individual transfer can reduce part of the task-calibration burden, but is jointly limited by neurophysiology, actual measurements, task labels, and disease differences.
2. Zero individual calibration, unsupervised adaptation, resting-data adaptation, and few-shot fine-tuning must be described separately; absence of target task labels alone does not justify claiming no individual data are needed.
3. Shared features are not identical neural representations. Intracranial studies especially point to the importance of individual input mappings; inappropriate transfer can lower performance.
4. Average accuracy improvement is insufficient to show every user benefits. Matched data-budget baselines, subject-level distributions, and negative-transfer evaluation are required.
5. Leave-One-Subject-Out validation still requires checking tuning, preprocessing, target-data access, and test leakage. Clinical use additionally requires independent patients and real closed-loop functional validation.

Based on He & Wu, 2020, IEEE TBME; Nagarajan et al., 2024, J Neural Eng; Wang et al., 2025, IEEE TBME; Ahmed et al., 2026, Front Syst Neurosci; Singh et al., 2025, Nat Commun; Levin et al., 2026, bioRxiv.

The evidence in this round does not support a unified cross-individual decoding accuracy, minimum calibration time, or general cross-patient model. The more defensible judgment is that transfer effects depend on a specified task, device, target population, and permitted individual information, and must be verified under deployment conditions.

## Evidence Quality and Inference Boundaries

- Saha and Baumert is a small review providing a mechanistic framework rather than a unified effect size. Its volume label is 2019 and formal online publication was 21 January 2020; in-text citations use 2020.
- EEG alignment, resting-state adaptation, and SSVEP studies are mostly dataset evaluations; this round verified only abstracts for some, without independently reproducing code, complete experimental splits, or external clinical tests.
- The Nagarajan study includes 71 patients with stroke and provides direct patient evidence, but model recognition results are not rehabilitation clinical outcomes; calibration budget and subgroups still require full-text review.
- The Ahmed study explicitly discloses that part of the hyperparameter selection involved test information, so the associated improvement must not be treated as a leak-free deployment estimate.
- The Singh study involves overt speech by patients undergoing epilepsy monitoring and cannot be generalized directly to people with aphasia, complete loss of motor output, or long-term intracortical implantation.
- The Levin study is treated as a preprint, with no peer-reviewed version verified; it is not used to establish clinical-effectiveness conclusions.
- Brookshire is an empirical warning from an adjacent EEG diagnostic field and cannot be used to calculate the leakage rate in BCI studies.
- Verification date 2026-12-08; targeted search rather than systematic review. Not systematically verified: all foundation models, cross-language, cross-device, and cross-modal transfer; raw data were not re-analyzed; no universal deployment criteria are provided.

## Unresolved Questions

- Which brain-activity features and anatomical mappings can stably predict how transferable a source individual is to a new user?
- How can negative transfer be identified under low-burden target-data conditions, and how can reliable handling of failed individual adaptation be verified?
- Can actual transfer effects across healthy participants, different diseases, and different functional states be reproduced under unified independent validation?
- How can the contributions of shared neural representations, task and language priors, and individual calibration to speech decoding be separated?
- Can zero-calibration or short-calibration methods sustain safe, reliable functional performance in real closed-loop, cross-day, and home environments?

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Saha & Baumert, 2020, Front Comput Neurosci) | Saha S, Baumert M. Intra- and Inter-subject Variability in EEG-Based Sensorimotor Brain Computer Interface: A Review | Frontiers in Computational Neuroscience 13, 87; published 2020-01-21 | https://doi.org/10.3389/fncom.2019.00087 | Small review | Publisher and PMC text; individual differences and covariate shift |
| (He & Wu, 2020, IEEE TBME) | He H, Wu D. Transfer Learning for Brain-Computer Interfaces: A Euclidean Space Data Alignment Approach | IEEE Transactions on Biomedical Engineering 67(2), 399–410 | https://doi.org/10.1109/TBME.2019.2913914 | Algorithm study | PubMed abstract; MI and ERP, offline and simulated online |
| (Nagarajan et al., 2024, J Neural Eng) | Nagarajan A, Robinson N, Ang KK, Chua KSG, Chew E, Guan C. Transferring a deep learning model from healthy subjects to stroke patients in a motor imagery brain-computer interface | Journal of Neural Engineering 21(1), 016007 | https://doi.org/10.1088/1741-2552/ad152f | Algorithm study with human clinical data | PubMed abstract; 71 patients with stroke, target-domain adaptation |
| (Wang et al., 2025, IEEE TBME) | Wang Y, Wang J, Wang W, et al. TFTL: A Task-Free Transfer Learning Strategy for EEG-Based Cross-Subject and Cross-Dataset [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] BCI | IEEE Transactions on Biomedical Engineering 72(2), 810–821 | https://doi.org/10.1109/TBME.2024.3474049 | Algorithm study | PubMed and IEEE abstracts; 5 datasets, uses target resting data |
| (Huang et al., 2023, IEEE TNSRE) | Huang J, Zhang ZQ, Xiong B, et al. Cross-Subject Transfer Method Based on Domain Generalization for Facilitating Calibration of SSVEP-Based BCIs | IEEE Transactions on Neural Systems and Rehabilitation Engineering 31, 3307–3319 | https://doi.org/10.1109/TNSRE.2023.3305202 | Algorithm study | PubMed and institutional-repository abstracts; 3 SSVEP datasets |
| (Yu et al., 2026, J Neural Eng) | Yu H, Dong C, Chen X, et al. Calibration-free cross-subject SSVEP recognition by fusing template-based transfer learning with Transformer-based deep learning | Journal of Neural Engineering 23(6), 2026-12-07 | https://doi.org/10.1088/1741-2552/aec593 | Algorithm study | Formal PubMed abstract; three datasets and strict leave-one-participant-out evaluation, full text not verified |
| (Ahmed et al., 2026, Front Syst Neurosci) | Ahmed SG, Ambali Parambil MM, Damseh R, Bouktif S, Alnajjar F, Belkacem AN. Transfer learning for EEG-based BCIs: a comparative evaluation and optimization of data alignment methods | Frontiers in Systems Neuroscience 20, 1840121 | https://doi.org/10.3389/fnsys.2026.1840121 | Comparative method evaluation | Publisher §4.6 and Discussion; 18 participants, target-test tuning limitation |
| (Singh et al., 2025, Nat Commun) | Singh A, Thomas T, Li J, Hickok G, Pitkow X, Tandon N. Transfer learning via distributed brain recordings enables reliable speech decoding | Nature Communications 16, 8749 | https://doi.org/10.1038/s41467-025-63825-0 | Human intracranial recording study | Publisher Methods, Results, and Discussion; 25 patients with epilepsy |
| (Levin et al., 2026, bioRxiv) | Levin AD, Avansino DT, Kamdar FB, et al. Cross-brain transfer of high-performance intracortical speech and handwriting BCIs | bioRxiv, preprint 2026-01-14 | https://doi.org/10.64898/2026.01.12.699110 | Preprint with human clinical data | PubMed abstract and PMC bibliographic record; 5 BrainGate2 participants, input layer and negative transfer |
| (Brookshire et al., 2024, Front Neurosci) | Brookshire G, Kasper J, Blauch NM, et al. Data leakage in deep learning studies of translational EEG | Frontiers in Neuroscience 18, 1373515 | https://doi.org/10.3389/fnins.2024.1373515 | Methodological study and literature review | Publisher §3.2 and Discussion; adjacent EEG diagnostic field, subject-level leakage |
