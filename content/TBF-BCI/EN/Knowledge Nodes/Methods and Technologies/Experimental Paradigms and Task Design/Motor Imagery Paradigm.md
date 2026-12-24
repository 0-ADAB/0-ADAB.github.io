---
publish: true
type: method
title: "Motor Imagery Paradigm"
description: "A task of mental simulation of movement without an actual motor requirement, used to study and decode movement-related neural representations and to support research on voluntary control, neurofeedback, and motor rehabilitation."
aliases:
  - "Motor imagery paradigm"
  - "MI paradigm"
  - "Motor imagery paradigm"
review_status: needs_review
agent: GPT-6.2
---

# Motor Imagery Paradigm

> **One-sentence introduction:** The motor imagery paradigm (MI paradigm) asks participants to mentally simulate movement without actually performing the target action, using task-related neural activity to study motor representations or to generate control commands for brain–computer interfaces. (Pfurtscheller & Neuper, 1997, Neurosci Lett; Neuper et al., 2005, Brain Res Cogn Brain Res)

## Quick Understanding

Taking left- and right-hand motor imagery as an example, participants imagine left- or right-hand movement as instructed, while the system records scalp electroencephalography (EEG), analyzes rhythmic changes in sensorimotor areas, and learns features that discriminate the two tasks. A control system can map the classification result to a leftward or rightward cursor movement; this is only an arbitrarily defined command mapping and does not mean that the system has reconstructed a hand movement trajectory.

Motor imagery can be calibrated with external cues, but its main decoding information comes from the participant's mental motor activity rather than from the visual encoding of the cue stimulus. Cue-based motor imagery therefore should not be misclassified as a visual evoked potential selection paradigm. (Pfurtscheller et al., 1999, Neurosci Lett; Ang et al., 2012, Front Neurosci)

## Method Objectives and Applicable Conditions

### Objectives and Inputs/Outputs

This node focuses on non-invasive EEG motor imagery brain–computer interfaces (BCI) while also covering task design for physiological and clinical research; it does not prescribe a particular signal, algorithm, or device.

| Component | Content |
| --- | --- |
| Task input | Specified movement, body part, laterality, imagery mode, cue, and duration; in self-paced systems the user may determine the onset time |
| Measurement input | EEG and task events; electromyography (EMG), electrooculography (EOG), kinematics, and feedback events acquired synchronously as required by the purpose |
| Physiological output | Band power, spatial distribution, event-related modulation, single-trial features, and statistical effects |
| Decoding output | Imagined class, model score, control signal, or an explicit idle/rejection output |
| Application prerequisites | Participants understand the task and can adopt the corresponding strategy; recording quality and task features suffice for the intended use; control systems additionally require independent online validation |

The above is a framework for the task and experimental record. Motor imagery-related signals show pronounced individual differences, and being able to perform an imagery task does not imply that one can stably control a given EEG decoder. (Neuper et al., 2005, Brain Res Cogn Brain Res; Ang et al., 2012, Front Neurosci)

### Operational Distinctions from Neighboring Tasks

| Task | Instruction | Factors to distinguish |
| --- | --- | --- |
| Motor imagery (MI) | Mentally simulate movement without actually performing the target action | Imagery strategy, covert muscle activity, cue responses |
| Motor attempt (MA) | Actively attempt to produce limb movement, allowing unsuccessful attempts | Voluntary motor intention, residual EMG, and motor capacity |
| Motor execution (ME) | Actually produce the specified voluntary movement | Movement and EMG, sensory feedback, movement artifacts |
| Action observation (AO) | Watch an action without being asked to perform or imagine it | Visual input, attention, possible implicit imitation |
| Passive movement | External force moves the limb; active generation of that movement is not required | External drive, sensory input, possible active involvement |

MI and MA may both occur without visible movement. They are distinguished by the task instruction and the actual strategy, not merely by whether EEG desynchronization appears. Task ground truth consists of the imagery condition assigned by the researcher and the compliance record, not an independently verified subjective experience at every moment. Neuper et al. directly set conditions of kinesthetic imagery, visual-motor imagery, execution, and observation; Foldes et al. in turn distinguished imagery and attempt tasks in participants with spinal cord injury. (Neuper et al., 2005, Brain Res Cogn Brain Res; Foldes et al., 2017, J Neurophysiol)

### Kinesthetic and Visual Imagery

Kinesthetic motor imagery (KMI) emphasizes the sensation of bodily movement, such as joint displacement and the feeling of force; visual motor imagery (VMI) emphasizes mentally forming a visual representation of the action, which may involve a first- or third-person perspective. The two are not divided by eyes open versus eyes closed, nor should participants be assumed to use only one strategy.

Neuper et al. conducted a multi-condition EEG study with 14 right-handed participants and supported prioritizing kinesthetic experience rather than purely visual imagery in their movement-related rhythm BCI task. This recommendation does not mean that kinesthetic imagery is more effective for all participants, all neural signals, or all clinical tasks. (Neuper et al., 2005, Brain Res Cogn Brain Res)

## Basic Principles

### Sensorimotor Rhythms and Their Modulation

Sensorimotor rhythm (SMR) includes oscillations related to sensorimotor activity. Motor imagery research often examines the central μ rhythm (approximately 8–13 Hz) and the β rhythm (commonly analyzed at approximately 13–30 Hz, with the specific range varying across studies). Event-related desynchronization (ERD) denotes a decrease in the power of a relevant frequency band relative to a reference state, whereas event-related synchronization (ERS) denotes a relative increase. These are modulations of ongoing oscillatory activity and are not equivalent to stimulus phase-locked event-related potentials (ERP). (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

In some experiments, unilateral imagery can produce localized sensorimotor EEG changes associated with the side contralateral to the imagined limb; contralateral central ERD together with relative ipsilateral change can constitute discrimination information for left- and right-hand imagery. The actual spatial distribution, latency, frequency band, and presence of ipsilateral ERS vary with the individual, task, and analysis method, so a fixed reciprocal change at C3/C4 cannot be treated as a necessary condition for every MI trial. (Pfurtscheller & Neuper, 1997, Neurosci Lett; Pfurtscheller et al., 1999, Neurosci Lett)

C3, Cz, C4, and neighboring central channels are common starting points for investigation; scalp measurements are affected by volume conduction and reference choice, and electrode positions do not equal unique cortical sources. Visual cues may simultaneously produce occipital α changes, eye movements, and cue-locked potentials. Classifiers exploiting these differences does not automatically prove that specific motor imagery information has been decoded.

### Computation of Event-Related Power Changes

Let $x_c(t)$ denote the EEG (e.g., in μV) of channel $c$; apply frequency-band selection and estimate task-window power $P_c(t,f)$ and reference-window power $P_{c,\mathrm{ref}}(f)$ by the same method. One can define:

$$
D_c(t,f)=100\frac{P_c(t,f)-P_{c,\mathrm{ref}}(f)}{P_{c,\mathrm{ref}}(f)}
$$

where $P_{c,\mathrm{ref}}(f)>0$; both terms must use the same power unit and estimation method, and $D$ is expressed as a percentage. Under this convention, $D<0$ indicates ERD; some studies report ERD strength as a positive value. Another reporting method is $10\log_{10}(P/P_{\mathrm{ref}})$, in dB.

Total band power and power spectral density (PSD, e.g., μV²/Hz) are not the same quantity; the band integration, window, estimation method, and order of trial averaging should be specified. If preparation, eye movements, or other task-related activity are already present in the baseline, normalized results may change. The above is an explicit computational definition of relative power change, not an independent measurement of neuronal firing. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

### Common Spatial Pattern and Spectrotemporal-Spatial Decoding

The common spatial pattern (CSP) method uses linear spatial projections to emphasize variance differences between two classes of EEG. Let $X_i\in\mathbb R^{C\times T}$ be band-pass filtered, mean-centered trial data, where $C$ is the number of channels and $T$ is the number of sample points. A commonly used trace-normalized covariance is:

$$
R_i=\frac{X_i X_i^\top}{\operatorname{tr}(X_iX_i^\top)},\qquad
\Sigma_k=\frac{1}{n_k}\sum_{i:y_i=k}R_i
$$

where $n_k$ is the number of training trials in class $k$, and the denominator is required to be nonzero. For the two-class training covariances, maximize the relative variance:

$$
J(w)=\frac{w^\top\Sigma_1 w}{w^\top(\Sigma_1+\Sigma_2)w}
$$

Setting the denominator to 1 and constructing a Lagrangian yields the generalized eigenvalue problem:

$$
\Sigma_1w=\lambda(\Sigma_1+\Sigma_2)w
$$

When the denominator matrix is positive definite, $\lambda\in[0,1]$; the projections corresponding to the largest and smallest eigenvalues emphasize the relative variance of the two classes, respectively. If the covariance is rank-deficient, regularization or solving in an effective subspace can be used. Selecting $m$ projections (here $m$ denotes the total number) and letting $z_j=w_j^\top X$, one can construct log-normalized variance:

$$
q_j=\log\frac{\operatorname{var}(z_j)}{\sum_{l=1}^m\operatorname{var}(z_l)}
$$

The above is one formalization of the common two-class CSP; variance normalization and spatial filtering conventions can vary across implementations. The features are dimensionless log ratios. CSP weights are decoding filters, not directly cortical activation maps; if artifacts happen to correlate with labels, CSP will also emphasize the artifacts.

Filter bank CSP (FBCSP) first computes CSP features in multiple frequency bands, then selects discriminative features and classifies; multiclass settings can use one-vs-rest, one-vs-one, or hierarchical partitioning. Ang et al. provided implementations and cross-session tests for four-class and two-class competition tasks. (Ang et al., 2012, Front Neurosci)

### Other Signal Representations and Algorithms

| Branch | Input and main information | Validation focus |
| --- | --- | --- |
| Band power/lateralization features | Power in selected central bands and spatial differences | Individualized bands, references, and artifacts |
| CSP/FBCSP | Class covariance differences of multi-channel band-pass EEG | Covariance stability, within-training feature selection |
| Riemannian geometry | Trial spatial covariance matrices | Positive definiteness, cross-session covariance shift |
| Other time-domain or learning-based models | Model-defined waveform, time-frequency, or spatial inputs | Label-related cues, data volume, generalization, and online causality |

Barachant et al. proposed classification in the space of symmetric positive definite (SPD) covariance matrices. For SPD matrices $A,B$, one affine-invariant distance is $\|\log(A^{-1/2}BA^{-1/2})\|_F$; class means can be estimated in this geometry or tangent-space classification performed. This is used here to illustrate representational differences and does not mean that it is superior to CSP for arbitrary data. (Barachant et al., 2012, IEEE Trans Biomed Eng)

## Implementation Workflow and Key Parameters

### Task Design

- Specify the limb, action, repetition rhythm, posture, and imagery mode; use repeatable instructions to distinguish MI, attempt, and execution.
- Cue-based tasks predefine start/end times, which facilitates label construction; self-paced tasks allow voluntary initiation and additionally require handling of the idle state, onset-event ground truth, and continuous false triggers.
- Set a matched rest or non-motor control task. Visual cues such as left/right arrows may carry the label; if the aim is to demonstrate motor representations, an equal-visual-information control design or a change in the cue–class correspondence can be added.
- Avoid complete confounding of target class with a fixed trial order, a particular session, feedback color, or a specific eye-movement direction. Randomize or balance the order, and record the actual execution order.

### Reproducible Cue-Based Example: BCI Competition IV 2a

| Parameter | Dataset configuration |
| --- | --- |
| Participants | 9 participants |
| Classes | Left hand, right hand, both feet, and tongue motor imagery |
| Sessions | Two sessions on different dates per person; 6 runs per session |
| Trials | 48 per run, 12 per class; 288 per session (before artifact exclusion) |
| Recording | 22 EEG and 3 EOG channels; 250 Hz |
| Acquisition filtering | 0.5–100 Hz, 50 Hz notch |
| Time reference | Cues, imagery windows, and intervals recorded according to the original trial events; competition evaluation rules are given in the official description |
| Validation | A training session and a separate evaluation session are used; not to be conflated with random same-session splits |

(BCI Competition IV Organizers, 2008, Data Set 2a; Tangermann et al., 2012, Front Neurosci; Ang et al., 2012, Front Neurosci)

This configuration serves as a verifiable example, not a universal protocol. Specific event codes, cue onsets, and annotation files should be obtained from the [official competition page](https://www.bbci.de/competition/iv/); the original files were not downloaded here to re-examine the point-by-point event positions.

### From Acquisition to Online Output

1. **Experimental preparation:** Choose an understandable task, conduct practice, and determine whether motor rehearsal is permitted; keep formal MI trials separate from rehearsal. For clinical participants, record motor capacity, sensory, and cognitive conditions.
2. **Synchronous acquisition:** Save raw EEG, task cues, EOG/EMG, feedback, and behavioral records; save the reference, sampling rate, bad channels, and exclusion criteria.
3. **Preprocessing:** Select task-relevant frequency bands and control bad channels and artifacts; if offline zero-phase filtering is used for research, it should be distinguished from online causal filtering performance.
4. **Epoching:** Determine fixed or sliding windows from events; the optimal post-cue window, baseline, frequency band, and spatial filter are all determined only from training/validation data.
5. **Calibration modeling:** Choose CSP, FBCSP, or another representation, fit a classifier, and determine confidence, rejection output, and operating parameters.
6. **Independent testing:** Group by trial, run, session, or participant; save every output, non-recognition, and timeout event.
7. **Closed-loop training:** Map decoding results to task feedback or device commands; distinguish pre-feedback features from post-feedback neural activity, and record user strategy changes and model updates.

(Ang et al., 2012, Front Neurosci; Tangermann et al., 2012, Front Neurosci)

### Parameter Recording and Rationale for Selection

| Parameter | Details to report | Impact |
| --- | --- | --- |
| Imagery task | Body part, action type, strategy, rhythm, practice, whether the task is self-paced | Meaning of labels and distribution of brain activity |
| Electrodes and reference | Central coverage, units, reference, sampling rate, bad channels, synchronization method | Visible spatial information and noise |
| Baseline and time windows | Start and end relative to the cue or other events, duration (s), update interval | Stability of power estimation, control latency |
| Filtering | Passband (Hz), stopband, order, phase characteristics, and edge handling | Target rhythm, latency, and leakage |
| Spatial model | Number of CSP components, covariance estimation and regularization, feature selection | Model complexity and robustness |
| Test design | Independence of trials/runs/dates/participants, amount of calibration | Scope of inferable generalization |
| Online feedback | Mapping, thresholds, idle detection, persistence determination, stopping mechanism | Actual user control and safety |

For example, FBCSP studies use multiple Chebyshev type II band-pass subbands, learn features from class data, and use validation data for cross-session evaluation. Frequency ranges, filter numbers, and training windows are implementation choices and cannot be transferred to another population without validation. (Ang et al., 2012, Front Neurosci)

## Performance Evaluation and Quality Control

### Task Effects, Classification, and Control Are Distinct Evaluation Targets

Physiological studies can assess ERD/ERS time-frequency distributions, spatial differences between classes, and within-participant consistency. A significant group-level power change is not proof of single-trial decodability; conversely, high single-trial classification accuracy does not exclude contributions from cues and artifacts.

For a $K$-class choice, let the confusion matrix $M_{ij}$ be the number of times true class $i$ is predicted as $j$. Accuracy is $\sum_iM_{ii}/\sum_{ij}M_{ij}$; balanced accuracy is:

$$
BA=\frac1K\sum_{i=1}^K\frac{M_{ii}}{\sum_j M_{ij}}
$$

If all true classes have samples, BA gives equal weight to each class's recall. Cohen's $\kappa$ is defined as:

$$
\kappa=\frac{p_o-p_e}{1-p_e},\quad
p_e=\sum_{i=1}^K \frac{\sum_j M_{ij}}{n}\frac{\sum_j M_{ji}}{n}
$$

$p_o$ is the observed agreement rate (here the accuracy), $n$ is the total number of samples, and $p_e$ is the chance agreement rate calculated from the true and predicted class marginal distributions; it is defined only when $p_e<1$. For a balanced four-class task with balanced empirical marginals, the uniform chance agreement rate is 0.25. The competition uses $\kappa$, which is not an accuracy percentage. (Tangermann et al., 2012, Front Neurosci; Ang et al., 2012, Front Neurosci)

Self-paced control should also report false triggers per unit of idle time, missed detections, onset latency, and sustained control stability; closed-loop cursor tasks can record task metrics such as hit rate, time taken, and trajectory. The accuracy of forced classification alone cannot answer whether the system acts erroneously when the user is idle.

### Statistics and Independent Validation

| Validation approach | Supported inference | Unsupported automatic inference |
| --- | --- | --- |
| Same-session trial-independent validation | Decoding under the current recording conditions | Across days, across users |
| Leave-one-run-out validation | Stability across runs | Stability across different dates |
| Leave-one-session-out validation | Transfer across recording sessions | Populations not involved in training |
| Leave-one-participant-out validation | Generalization to unseen participants | All patients and online usability |
| Online closed-loop testing | Control effectiveness under specific feedback and usage conditions | Long-term clinical functional recovery |

All data-driven processing (including normalization, ICA/CSP, band selection, and model selection) should be fit within training folds, or the adaptation setting using unlabeled test data should be reported explicitly. Adjacent overlapping windows must not be randomly split into training and testing; the same trial must be grouped. With finite samples, $1/K$ is only the uniform-guessing expectation, not a significance threshold; permutation tests and participant-level uncertainty estimates are recommended according to the actual trial structure. Testing multiple time windows and multiple frequency bands requires control of multiple comparisons.

### Quality Control and Diagnostics

- Check the relationship of EOG, EMG, and head movement with task labels; absence of visible movement alone is insufficient to exclude residual activity.
- Compare classification before the cue, within the task window, and after feedback to check whether the model mainly uses cue or feedback signals.
- Save the number, class, and reason of rejected trials, to avoid claiming overall effectiveness after selectively removing low-performing users.
- Report the distributions of initial calibration, recalibration time, and performance; when classification is below expectation, separately examine instruction comprehension, signal quality, strategy, and cross-day shift, rather than attaching a fixed ability label to the user.

## Relationship to Brain–Computer Interfaces

### Voluntary Control and Neurofeedback

MI can map different mental motor tasks to discrete control, and can also generate control signals from continuous rhythmic features. Motor classes do not inherently correspond to application commands; for example, left-hand imagery can be mapped to any trained command. BCI feedback both influences user learning and may alter EEG distributions, so offline model performance and long-term closed-loop performance need to be validated separately. (Pfurtscheller & Neuper, 1997, Neurosci Lett; Ang et al., 2012, Front Neurosci)

### Motor Rehabilitation

MI-BCI can associate imagery-related neural features with mechanical assistance or other feedback. Motor intention detection, correct feedback triggering, and clinical functional improvement are outcomes at different levels. Ang et al. conducted a randomized controlled trial in stroke of MI-BCI combined with robotic feedback; the paradigm and feasibility of that study alone cannot establish the clinical superiority of all training protocols. (Ang et al., 2015, Clin EEG Neurosci)

This node does not directly classify rehabilitation studies using motor attempt as pure MI evidence. If an actual study mixes MI, attempt, observation, or active execution, the conditions should be recorded separately according to the original task instructions.

## Representative Studies and Reproducibility Information

### Motor Imagery-Related EEG Changes

(Pfurtscheller & Neuper, 1997, Neurosci Lett) examined localized sensorimotor EEG changes under unilateral motor imagery conditions, supporting that mental motor activity produces observable neural modulation. This article verified the journal abstract and did not obtain complete trial-by-trial records, so the full acquisition configuration or classification accuracy is not supplied.

(Neuper et al., 2005, Brain Res Cogn Brain Res) compared KMI, VMI, ME, and action observation in 14 right-handed participants, using discriminant-sensitive learning vector quantization to identify relevant frequency bands and electrode positions; the study recommended emphasizing kinesthetic experience in the context of its BCI training. That conclusion has a specific task context and cannot be directly extrapolated to arbitrary patients and algorithms.

### BCI Competition IV and FBCSP

(Tangermann et al., 2012, Front Neurosci) summarizes the competition data, evaluation, and participating algorithms. Dataset 2a has 4 classes; 2b has 2 classes (left and right hand; 9 people, 3 bipolar EEG channels). The two differ in task count and recording configuration.

(Ang et al., 2012, Front Neurosci) applied FBCSP to these two competition datasets and compared multiclass extensions, feature selection, and cross-session performance. The published evaluation-set mean $\kappa$ was 0.569 for 2a and 0.600 for 2b; these are not accuracies of 56.9% or 60.0%, nor are they closed-loop measured speeds. The paper's tables also show inter-individual differences, and some filter-bank comparisons did not reach statistical significance, so it cannot be concluded that FBCSP is superior to single-band CSP for any MI data.

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]] entry points: [official competition data](https://www.bbci.de/competition/iv/), [FBCSP method paper](https://doi.org/10.3389/fnins.2012.00039). This node verified the description and relevant paper sections without independently re-running the results.

### Covariance Geometry and Clinical Research

(Barachant et al., 2012, IEEE Trans Biomed Eng) proposed MI multiclass classification based on SPD covariance matrices, compared with CSP/LDA on competition IIa data. This article verified the abstract and the authors' paper description and does not cite specific performance figures that could not be fully verified.

(Ang et al., 2015, Clin EEG Neurosci) conducted a randomized controlled trial of EEG MI-BCI combined with robotics for stroke rehabilitation. This article verified the title, abstract, and publication information but did not fully verify between-group effects on clinical outcomes and long-term follow-up data, so no efficacy values or prescription recommendations are given on that basis.

## Application Limitations and Failure Conditions

- The imagery experience is an internal state; there is no basis for independently verifying the true mental process of each trial merely from EEG classification; cue labels carry compliance error.
- Central μ/β modulation is not unique to MI. Execution, attempt, and sensory input can all produce related changes. Lesions, residual function, and signal modality can affect observations. (Foldes et al., 2017, J Neurophysiol)
- Individual characteristics, cross-day drift, task familiarity, and fatigue can affect model performance. The frequency band and spatial filter suited to one user need not suit another. (Ang et al., 2012, Front Neurosci)
- For an unvalidated idle state, a forced classifier always outputs some class; when used for mechanical assistance, an independent rejection output and safe stopping must be provided.
- EMG and movement artifacts from real movement and label information in cues/feedback can produce apparently high accuracy. Without matched controls, a pure neural-mechanism interpretation should not be made.
- This node has not verified a single optimal task or training dose for all diseases, ages, and residual motor-capacity subgroups, nor does it equate the feasibility of assistive control with clinical recovery.

## Related Nodes

Related topics (existing knowledge-base file names and links to be verified): motor imagery, sensorimotor rhythm, event-related desynchronization and synchronization, common spatial pattern, filter bank common spatial pattern, motor attempt paradigm, motor execution and observation paradigm.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Pfurtscheller & Neuper, 1997, Neurosci Lett) | G. Pfurtscheller; C. Neuper. 1997. Motor imagery activates primary sensorimotor area in humans | Neuroscience Letters, 239(2–3), 65–68 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/9469657/) | Original study; abstract | Local EEG changes related to unilateral MI; does not represent universal decoding performance |
| (Pfurtscheller et al., 1999, Neurosci Lett) | G. Pfurtscheller et al. 1999. Visually guided motor imagery activates sensorimotor areas in humans | Neuroscience Letters | [PubMed](https://pubmed.ncbi.nlm.nih.gov/10454155/) | Original study; abstract | Sensorimotor-area EEG modulation during visually cued MI |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | G. Pfurtscheller; F. H. Lopes da Silva. 1999. Event-related EEG/MEG synchronization and desynchronization: basic principles | Clinical Neurophysiology, 110(11), 1842–1857 | [DOI](https://doi.org/10.1016/S1388-2457\(99\)00141-8) | Review; abstract and publisher excerpts | Distinction between ERD/ERS, ERP, and oscillatory activity |
| (Neuper et al., 2005, Brain Res Cogn Brain Res) | C. Neuper; R. Scherer; M. Reiner; G. Pfurtscheller. 2005. Imagery of motor actions: differential effects of kinesthetic and visual-motor mode of imagery in single-trial EEG | Cognitive Brain Research, 25(3), 668–677 | [DOI](https://doi.org/10.1016/j.cogbrainres.2005.08.014) | Original study; abstract and publisher excerpts | Comparison of kinesthetic/visual imagery and execution/observation, 14 people |
| (Foldes et al., 2017, J Neurophysiol) | S. T. Foldes; D. J. Weber; J. L. Collinger. 2017. Altered modulation of sensorimotor rhythms with chronic paralysis | Journal of Neurophysiology, 118(4), 2412–2420 | [DOI](https://doi.org/10.1152/jn.00878.2016) | Original study; relevant full-text passages verified previously | Separation of attempt and imagery, SCI residual function; not equivalent to MI in healthy people |
| (BCI Competition IV Organizers, 2008, Data Set 2a) | C. Brunner; R. Leeb; G. Müller-Putz; A. Schlögl; G. Pfurtscheller. 2008. BCI Competition IV, data set 2a | Graz University of Technology / BCI Competition IV | [Official entry](https://www.bbci.de/competition/iv/) | Official dataset description; page and accompanying paper | Four-class task, channels, sampling; not re-run |
| (Tangermann et al., 2012, Front Neurosci) | M. Tangermann et al. 2012. Review of the BCI Competition IV | Frontiers in Neuroscience, 6, 55 | [DOI](https://doi.org/10.3389/fnins.2012.00055) | Competition review; relevant body passages | Tasks, competition splits, and evaluation rules |
| (Ang et al., 2012, Front Neurosci) | K. K. Ang; Z. Y. Chin; C. Wang; C. Guan; H. Zhang. 2012. Filter Bank Common Spatial Pattern Algorithm on BCI Competition IV Datasets 2a and 2b | Frontiers in Neuroscience, 6, 39 | [DOI](https://doi.org/10.3389/fnins.2012.00039) | Original method study; relevant full-text sections | Sections 2–4, FBCSP, multiclass, cross-session and evaluation results |
| (Barachant et al., 2012, IEEE Trans Biomed Eng) | A. Barachant et al. 2012. Multiclass brain-computer interface classification by Riemannian geometry | IEEE Transactions on Biomedical Engineering | [PubMed](https://pubmed.ncbi.nlm.nih.gov/22010143/) | Original method study; abstract and authors' description | SPD covariance representation and classification; unverified performance not cited |
| (Ang et al., 2015, Clin EEG Neurosci) | K. K. Ang et al. 2015. A Randomized Controlled Trial of EEG-Based [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] Brain-Computer Interface Robotic Rehabilitation for Stroke | Clinical EEG and Neuroscience, October 2015 issue | [DOI](https://doi.org/10.1177/1550059414522229) | Randomized controlled study; abstract and publication information | MI-BCI robotic rehabilitation study; clinical effects not comprehensively verified |
