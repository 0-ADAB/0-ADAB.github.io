---
publish: true
type: question
title: "Can Neural Representations of Different Tasks Be Stably Distinguished?"
description: "Organizes evidence on the discriminability of neural activity during motor imagery, cognitive tasks, and movement directions, distinguishing within-session decoding, cross-session stability, cross-subject generalization, and representational-level stability, and explaining the corresponding evidence boundaries."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Can Neural Representations of Different Tasks Be Stably Distinguished?

> **Core question:** When task categories, neural signal recording methods, and evaluation conditions are specified, can patterns of neural activity associated with different tasks be reliably distinguished across independent trials, and can this discriminability be maintained under repeated measurements, cross-session, or cross-subject conditions?

## Why It Matters

A brain–computer interface (BCI) can use differences in task-related neural activity to identify the task a user is currently performing or imagining, and convert the recognition result into control commands. For example, left- and right-hand motor imagery can elicit differing electroencephalographic activity over sensorimotor areas, which can be used for online binary classification under specific experimental conditions (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol).

For real-world use, successful classification in a single experiment is insufficient to show that the user will achieve the same performance at the next use. Marked declines in decoding performance across days have been observed in cross-day motor imagery experiments, while cross-session adaptation can improve performance under specific conditions (Ma et al., 2022, Sci Data).

This question therefore involves two related but nonequivalent goals:

- **Scientific goal:** Determine whether task-related patterns of neural activity and their interrelationships are reproducible, and at which level of representation such reproducibility exists.
- **Engineering goal:** Determine whether a decoder built on these activity patterns can continuously recognize tasks under the intended conditions of use, and whether recalibration or adaptation is required.

Even if the underlying dynamics of neural population activity are relatively stable, a fixed decoder applied directly to raw recorded activity may fail over time. Neural representational stability and decoder stability should be verified separately (Gallego et al., 2020, Nat Neurosci).

## Scope and Operational Definitions

### Objects of Discussion

This node takes human motor imagery studies related to BCIs as its primary evidence, and includes human functional magnetic resonance imaging (fMRI) studies of cognitive tasks and non-human primate motor cortex studies as supplementary evidence to illustrate different measurement scales and levels of stability. Results from different recording techniques are not treated as directly interchangeable evidence.

"Different tasks" in the literature involves at least the following two levels of granularity:

- **Different task classes within the same experimental paradigm (task classes):** such as left- vs. right-hand motor imagery, or left-hand, right-hand, both-feet, and tongue motor imagery.
- **Different cognitive tasks or task conditions (cognitive tasks / task conditions):** such as different cognitive–perceptual tasks, different stimulus–response rules, or different movement targets.

A movement-target direction is a condition within the same motor task, not an independent cognitive task. The corresponding studies are used only to illustrate the stability of condition-related information, not as direct evidence that arbitrary tasks are distinguishable.

This node does not discuss full implementations of specific decoding algorithms, performance rankings across all BCI paradigms, open-set recognition of unknown tasks, or the problem of uniquely reconstructing all of an individual's thought content from neural activity.

### Neural Representation and Separability

**Neural representation** is used operationally in this node to refer to patterns of neural activity and their statistical structure associated with a specific task, task condition, or behavioral variable. What is actually obtained in an experiment is an observed signal constrained by the recording method, and cannot be equated directly with a complete neural representation.

The following levels should be distinguished:

| Level | Examples | Question that can be answered |
| --- | --- | --- |
| Neural activity | Single-neuron firing, neural population activity | Which activity is task-related? |
| Actual observed signal | [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] (EEG), magnetoencephalography (MEG), blood-oxygen-level-dependent (BOLD) signal in functional magnetic resonance imaging (fMRI) | Which task-related differences can be observed with a given recording method? |
| Analyzed representation | EEG band power, spatial features, fMRI multivoxel activity patterns, low-dimensional latent dynamics of population activity | Under a given feature set or model, what are the differences and similarities among task conditions? |
| Decoding outcome | Task-class prediction, movement-target prediction | Can these observations or features support prediction on data not used for training? |

The above levels are analytical conventions adopted in this node, not mutually equivalent physiological quantities. Existing studies have decoded tasks or behavior using EEG spatial features, fMRI multivoxel patterns, and cortical population latent dynamics, respectively (Tangermann et al., 2012, Front Neurosci; Woolgar et al., 2011, J Neurosci; Gallego et al., 2020, Nat Neurosci).

**Separability** can be operationalized in engineering evaluation as: predicting predefined task labels from features derived from neural recordings and obtaining performance above an appropriate chance level on independent test data. This result indicates that task-related information usable for decoding exists under the given experimental and analytical conditions, but by itself does not prove that the information is task-specific or causal.

### Different Conditions for Evaluating Stability

The following is an operational classification adopted in this node to avoid conflating results from different studies. These levels do not constitute a hierarchy that must be satisfied sequentially.

| Evaluation condition | Operational requirement | Conclusion that can be supported |
| --- | --- | --- |
| Within-session | Same participant, same session, tested on trials or experimental segments not used for training | Task information in that session has a certain reproducible separability |
| Cross-session | Same participant, training and testing from different sessions; date intervals must be stated for cross-day evaluation | Over a specified time span, task information has a certain transferability |
| Cross-subject | Evaluated on participants not included in training; state whether target-participant data were used for adaptation | A certain amount of common task information usable across individuals exists |
| Cross-condition | Independently evaluated under different cueing modalities, task contexts, or recording conditions | Task-related information generalizes to a certain extent under the specified condition changes |
| Representational stability | Comparing task-related activity structures or dynamics across measurements, stating whether alignment was performed | The defined representational structure is reproducible under certain conditions |

Cross-session and cross-subject evaluations should further distinguish a fixed model, adaptation using unlabeled target data, and recalibration using labeled target data. These conditions provide different evidence and cannot all be termed calibration-free stable decoding (Ma et al., 2022, Sci Data; Halme & Parkkonen, 2018, Sci Rep; Gallego et al., 2020, Nat Neurosci).

### Evaluation Conventions

For predefined discrete task classification, accuracy can be expressed as:

$$
A=\\frac{1}{N}\\sum_{i=1}^{N}\\mathbf{1}(\\hat y_i=y_i)
$$

where $N$ is the number of independent test samples, $y_i$ is the true task label, $\\hat y_i$ is the predicted label, and $\\mathbf{1}$ is the indicator function. $A$ is a dimensionless proportion, expressed as a percentage after multiplying by 100%.

With balanced classes and uniform random guessing, the theoretical expected accuracy for $K$-class classification is $1/K$; this is not a direct threshold for statistical significance in finite samples. Practical judgment must also account for class proportions, sample dependencies, and the specific statistical test. Classification results should be interpreted together with a confusion matrix, balanced accuracy where appropriate, and uncertainty estimates. Cross-validation itself also has estimation error, so model parameter selection and final evaluation need to be properly separated (Varoquaux et al., 2017, Neuroimage).

Some BCI benchmarks use Cohen's kappa (Cohen's κ) to evaluate classification performance after subtracting chance agreement. BCI Competition IV dataset 2a uses κ, with κ = 0 indicating chance level; κ should not be read directly as classification accuracy (Tangermann et al., 2012, Front Neurosci).

For representational stability, the objects of comparison, similarity metrics, time spans, and alignment conditions must be specified. Reporting classification accuracy alone cannot substitute for a cross-time comparison of the representation itself (Gallego et al., 2020, Nat Neurosci).

## Established Understanding and Main Interpretations

### 1. Task-related information can appear as observable differences in neural activity

Motor imagery studies have found lateralized differences in rhythmic EEG changes over sensorimotor areas during left- vs. right-hand imagined movement.

Event-related desynchronization (ERD) and event-related synchronization (ERS) describe event-related decreases and increases, respectively, in frequency-band activity. In one left- vs. right-hand motor imagery study, researchers observed contralateral central ERD and ipsilateral central ERS, and classified central-region EEG frequency features; the most discriminative frequency varied across participants (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol).

Task separability therefore does not require identical feature parameters across participants, nor does it require all neural activity to change with the task. The above results are experimental observations in a specific sensorimotor paradigm and do not mean that ERD/ERS is a marker unique to motor imagery.

### 2. Different tasks can share neural activity components

Human fMRI studies found that although multiple cognitive–perceptual tasks can be classified across participants, these tasks can also be described by a common low-dimensional structure. On this basis, the authors discussed large-scale brain networks shared across tasks (Poldrack et al., 2009, Psychol Sci).

Shared representations do not conflict with task separability: tasks can share common activity components while retaining differences sufficient to support classification. What this study supports is the statistical structure and predictive capability within a specific set of tasks, not the existence of dedicated, mutually non-overlapping brain regions for every cognitive task.

### 3. Task-related activity patterns are condition-dependent

Task-related coding in frontoparietal cortex changes with perceptual difficulty and practice. Human fMRI studies observed that as perceptual discrimination becomes harder, frontoparietal coding of relevant stimulus differences strengthens, whereas representation of task rules weakens as familiarity with the rules increases. The authors interpreted this as the ability of frontoparietal control systems to adjust information coding according to task demands (Woolgar et al., 2011, J Neurosci).

This result shows that an identical task name does not imply that all task-related activity features remain unchanged. Task execution mode, difficulty, and proficiency are conditions that must be retained when interpreting representational changes.

In EEG engineering studies, classification performance also varies markedly across recording sessions. Improvement after cross-session adaptation shows that some variation can be compensated by adjusting the decoding pipeline; however, performance variation alone cannot uniquely determine whether it stems from changes in neural activity, changes in recording conditions, or both (Ma et al., 2022, Sci Data).

### 4. Neural representational stability depends on the chosen level of analysis

Neural population studies propose that the activity of individual recorded neurons or the recorded neuronal ensemble may change, while the low-dimensional population latent dynamics associated with repeated behavior can remain relatively stable.

In a non-human primate reaching study, researchers used principal component analysis (PCA) and canonical correlation analysis (CCA) to estimate and align latent population dynamics across days, observing that aligned dynamics were stable over long periods and could support cross-day decoding of movement variables (Gallego et al., 2020, Nat Neurosci).

This is experimental support for a specific cortical region, behavior, and analytical framework. It does not warrant the inference that representations of all tasks possess invariant low-dimensional structure, nor should stability observable only after alignment be equated with invariance of raw recorded signals.

## Key Studies and Evidence

### 1. Online discrimination of left- vs. right-hand motor imagery and repeated observation

**Study source:** Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol.

- Participants and conditions: 3 participants performed left- or right-hand motor imagery following visual cues; each took part in 3–4 feedback-free training sessions and 7–8 feedback sessions, each containing 160 imagined movements.
- Recording and methods: Bipolar EEG at 128 Hz sampling rate; during the feedback phase, frequency components of central-region EEG were classified online with a neural network classifier.
- Main results: Online classification accuracy was approximately 80% for all 3 participants; session-averaged ERD/ERS patterns showed relatively small within-subject variability. Classification accuracy did not continue to improve with increasing session count.
- Evidentiary significance: Supports online task discrimination within repeated motor imagery sessions for specific participants, and also shows that repeated training does not necessarily yield sustained improvement in classification.
- Applicability boundary: Small sample size; the verified abstract does not state inter-session intervals or the complete setup for cross-day testing of a fixed model, so approximately 80% cannot be interpreted as long-term cross-day accuracy without recalibration.

The above information comes from the original paper's abstract (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol).

### 2. Cross-day benchmark evaluation of four-class motor imagery

**Study source:** Tangermann et al., 2012, Front Neurosci, BCI Competition IV dataset 2a.

- Participants and tasks: 9 participants, four motor imagery classes (left hand, right hand, both feet, tongue); two sessions on different dates per participant, 288 trials per session.
- Recording and methods: 22 EEG channels and 3 electrooculography (EOG) channels at 250 Hz; one session provided training labels and the other was used for testing. The competition required that EOG not be used as classification input and that evaluation be computed on trials not flagged as containing artifacts.
- Main results: Mean κ values of the five competition submissions were 0.57, 0.52, 0.31, 0.30, and 0.29. The best submission used methods such as filter bank common spatial pattern (FBCSP), achieving a mean κ of 0.57; it used 2 s of EEG data and incurred a 2 s output delay.
- Evidentiary significance: Under the specified data and evaluation protocol, more than two motor imagery classes contain cross-day decodable information.
- Applicability boundary: This is an offline evaluation of competition data using the continuous-classification κ metric, not single-trial accuracy or actual online control success rate; it cannot be used to conclude that any four tasks are stably distinguishable.

Verification location: original paper Sections 5.2–5.6 and Table 3 (Tangermann et al., 2012, Front Neurosci).

### 3. Cross-day performance decline and improvement after adaptation

**Study source:** Ma et al., 2022, Sci Data.

- Participants and tasks: 25 participants performing left- vs. right-hand motor imagery; each completed 5 sessions on 5 different dates, with 2–3 days between adjacent dates, and 100 motor imagery trials per session.
- Evaluation: Subject-specific models were used to perform within-session (WS) classification, cross-session (CS) classification, and cross-session adaptation (CSA).

| Original evaluation condition | Mean classification accuracy reported in the abstract |
| --- | ---: |
| WS: within-session | Up to 68.8% |
| CS: cross-session | 53.7% |
| CSA: cross-session adaptation | 78.9% |

- Evidentiary significance: Cross-day classification performance can be markedly lower than the value corresponding to within-session performance, while adaptation improved decoding performance in this study's setting. This result limits the inference from within-session success to cross-day stability.
- Applicability boundary: The above are baseline results for each evaluation condition reported by the authors in the abstract, not recomputed in this node. Because the full-text algorithm settings, amount of target-session data used for adaptation, and statistical comparisons were not fully verified, the three values cannot be read as strictly paired results of one identical fixed classifier, nor is any claimed statistical significance of the differences verified. In particular, the CSA result cannot be regarded as performance requiring no target-session data.

The above data follow the paper's formal abstract (Ma et al., 2022, Sci Data).

### 4. Cross-subject motor imagery decoding and a negative result for task substitution

**Study source:** Halme & Parkkonen, 2018, Sci Rep.

- Participants and tasks: Healthy participants' left- and right-hand motor imagery, analyzed separately for MEG and EEG; six cross-subject decoding methods were compared, and motor imagery was compared with passive movement training data.
- Training condition: Cross-subject decoders were trained on data from other participants with good within-subject classification performance, and evaluated on participants including low performers.
- Main results: When trained on other participants' motor imagery data, multi-task learning (MTL) and logistic regression with $\\ell_{2,1}$-norm regularization achieved the best mean cross-subject accuracy among the methods compared in this study: 70.6% for MEG and 67.7% for EEG.
- Negative result: When trained on other participants' passive movement data, none of the compared cross-subject methods achieved accuracy above the authors' specified 58.7% chance level.
- Evidentiary significance: Supports the existence of common, usable motor imagery information across individuals; simultaneously limits the notion that passive movement data can directly substitute for motor imagery data in cross-subject training.
- Applicability boundary: The study concerns offline decoding, specific selection of the training population, and a specific task setup; it is not proof of calibration-free online use for all new users, all recording devices, or clinical populations.

This section relies primarily on the formally archived abstract from the authors' institution; the publisher subsequently issued an erratum correcting the spelling of an author's name, and the corrected name is used here (Halme & Parkkonen, 2018, Sci Rep).

### 5. Cross-individual discrimination of multiple cognitive–perceptual tasks

**Study source:** Poldrack et al., 2009, Psychol Sci.

The researchers trained statistical classifiers on brain functional imaging data from other individuals to predict the task state of an individual not included in that training. The paper's abstract reports cross-individual cross-validated classification accuracy of 80%, with a reported chance level of 13%. The authors also obtained a shared low-dimensional structure for these cognitive–perceptual tasks using a neural network classifier (Poldrack et al., 2009, Psychol Sci).

This study provides evidence of human cognitive task discriminability beyond a single motor imagery paradigm, while also showing that distinguishable tasks can share an activity structure.

**Applicability boundary:** This section uses only results explicitly supported by the publisher's abstract; the specific composition of the task set, sample size, cross-experiment batch controls, and per-class confusion were not fully verified. It supports cross-individual classification within a specific task set, not cross-day stability, real-time BCI control, or recognition of pure cognitive intention after excluding all perceptual and motor differences.

### 6. Task coding changes with difficulty and practice

**Study source:** Woolgar et al., 2011, J Neurosci.

The study used human fMRI multivoxel pattern analysis (MVPA) to examine coding of stimulus location, stimulus–response rules, and responses under different perceptual difficulties. The authors observed:

- As perceptual discrimination became harder, frontoparietal coding of task-relevant stimulus differences strengthened, while corresponding coding in visual cortex weakened.
- With task practice and rule familiarity, frontoparietal representation of task rules weakened.

The authors interpret these findings as supporting flexible adjustment of relevant information coding by frontoparietal control systems according to task demands (Woolgar et al., 2011, J Neurosci).

**Applicability boundary:** This result shows that specific coding features can change with experimental conditions and practice; it is not evidence that tasks are completely indistinguishable, nor direct evidence of long-term BCI decoding failure. Verification covered the formal abstract and the captions of Figures 1 and 3–5.

### 7. Long-term stability of movement-direction-related neural population dynamics

**Study source:** Gallego et al., 2020, Nat Neurosci.

- Participants and tasks: 6 monkeys performed reaching movements from a center to peripheral targets; recordings involved dorsal premotor cortex (PMd), primary motor cortex (M1), and primary somatosensory cortex (S1), with a total recording span of up to approximately two years.
- Methods: Chronic implanted microelectrode arrays recorded neural population activity; PCA extracted low-dimensional dynamics, CCA aligned latent dynamics across days, and decoding performance was compared before and after alignment.
- Main results: Neural activity recorded on different days could change substantially, but aligned low-dimensional population dynamics showed high long-term similarity. In the analysis of PMd movement-preparation activity in 3 monkeys, aligned cross-day movement-target classification approached within-session classification, whereas a fixed classifier applied directly to unaligned recorded activity declined over time.
- Specific example: In one set of confusion matrices shown in Figure 7b, within-session classification accuracy was 73%, aligned cross-day classification was 54%, and cross-day classification directly on recorded activity was 23%. This is a single illustrative comparison, not an average across all animals or sessions.
- Evidentiary significance: Stability of neural activity can exist at the level of population dynamics without requiring raw recorded activity or a fixed decoder to remain unchanged.
- Applicability boundary: The subjects were non-human primates performing repeated reaching movements, not human multi-cognitive tasks; cross-day analysis included an explicit alignment step and cannot be interpreted as long-term fixed decoding requiring no target-date information. The approximately two-year maximum refers to the recording span of the study and does not mean that the PMd classification example above spanned two years.

Verification location: PMC author manuscript full text, "Hypothesis and approach" and "Dorsal premotor cortex during movement planning" in Results, Figures 1 and 7, Extended Data Figure 9 (Gallego et al., 2020, Nat Neurosci).

## Current Defensible Answer

**Given a specified task set, recording method, individual, and evaluation conditions, some task-related neural representations can be reliably distinguished and can maintain discriminability across sessions or across subjects under certain conditions. However, existing evidence does not support generalizing this to neural representations that are long-term invariant across arbitrary tasks, universal across individuals, and calibration-free.**

Specifically:

1. **Within-subject task discrimination has direct experimental support.** Left- vs. right-hand motor imagery has yielded online classification results across repeated sessions; four-class motor imagery also has benchmark evidence tested on independent dates (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol; Tangermann et al., 2012, Front Neurosci).

2. **Cross-session stability is conditional.** Some studies observed marked cross-day performance declines, while also observing improvement after adaptation. Within-session accuracy alone cannot determine the usability of a long-term fixed model (Ma et al., 2022, Sci Data).

3. **Common decodable information can exist across individuals, but generalization has boundaries.** Cross-subject motor imagery studies and brain imaging studies of multiple cognitive–perceptual tasks both support a certain degree of cross-individual discrimination; the negative result for passive movement training indicates that task conditions cannot be substituted arbitrarily (Halme & Parkkonen, 2018, Sci Rep; Poldrack et al., 2009, Psychol Sci).

4. **Task-related representations need not be entirely fixed, nor mutually independent.** Cognitive task coding can adjust with practice and demands, while low-dimensional dynamics of motor population activity can maintain long-term similarity after appropriate alignment. These two classes of results concern different analytical levels and experimental conditions and should not be regarded as mutually contradictory (Woolgar et al., 2011, J Neurosci; Gallego et al., 2020, Nat Neurosci).

For a specific BCI system, "stable discrimination" should be defined as an independently testable target, specifying the number of tasks, time intervals, target population, whether recalibration is allowed, evaluation metrics, and minimum acceptable performance. A uniform accuracy threshold cannot substitute for task and application conditions, and statistical significance above chance should not be equated directly with meeting practical use requirements.

## Evidence Quality and Inference Boundaries

### 1. Decodable information is not equivalent to task specificity

Task labels may co-vary with visual cues, stimulus features, actual movements, or other experimental conditions. A classifier that exploits any available information correlated with the label can achieve good classification performance.

For example, in BCI Competition IV dataset 2a, the four task classes were cued by arrows of different directions, and the competition specifically required EOG recording and artifact-handling procedures (Tangermann et al., 2012, Front Neurosci). Even when effective classification is obtained in that setting, accuracy alone does not establish that all discriminative information arises from endogenous motor intention.

Therefore, if the research goal is to distinguish endogenous intention rather than the complete experimental condition, potential confounds such as cues, sensory input, peripheral activity, and electrooculography or electromyography (EMG) must be evaluated, and conclusions must match the actual control conditions. This is an inferential requirement and does not imply that the classification results of the studies listed above have been shown to result from artifacts.

### 2. Data partitioning and model adaptation affect conclusions

Recordings from different sessions or different participants should not be mixed into training or model selection when cross-session or cross-subject generalization is claimed; if adaptation is used, the manner in which target data were used must be stated.

Cross-validation estimates can carry considerable uncertainty; nested cross-validation can separate hyperparameter selection from performance evaluation and reduce circularity bias (Varoquaux et al., 2017, Neuroimage).

When judging stability, one should especially avoid:

- Placing correlated time windows sliced from the same trial into both training and test sets while interpreting the result as independent-trial generalization.
- Using final test labels to select features, tune parameters, or choose the best model, and then claiming independent test performance on the same data.
- Describing results obtained after adaptation with target-session information as fixed-model performance requiring no recalibration.
- Relying solely on overall mean accuracy while ignoring differences across individuals, task classes, and sessions.

The above are interpretive requirements based on independent-evaluation principles, not a determination that the studies listed in this node contain these errors.

### 3. Different evidence levels cannot substitute for one another

| Evidence obtained | Conclusion that cannot be drawn directly |
| --- | --- |
| Successful classification of independent trials within a session | A fixed decoder maintains performance across days |
| Successful classification after cross-day adaptation | The underlying representation is unchanged, or calibration is entirely unnecessary |
| Successful mean cross-subject classification | All new participants reach a usable level |
| Similarity of aligned population latent dynamics | Stability of raw neural activity without alignment |
| Offline classification above chance | Reliable online closed-loop control or clinical functional benefit |
| Results from fMRI or animal implanted recordings | Equivalent separability and long-term stability in human scalp EEG |

These inference boundaries arise from differences in study conditions, not from a performance ranking of different technologies (Tangermann et al., 2012, Front Neurosci; Ma et al., 2022, Sci Data; Halme & Parkkonen, 2018, Sci Rep; Poldrack et al., 2009, Psychol Sci; Gallego et al., 2020, Nat Neurosci).

### 4. Samples, task scope, and independent replication

The early online motor imagery study had only 3 participants; multi-day datasets and competition benchmarks expanded sample or session counts but used different tasks, classifiers, and evaluation conventions. Animal population activity studies and human fMRI studies provide supplementary evidence at different measurement scales, not independent repetitions of the same BCI experiment.

The studies listed in this node jointly support the existence of task separability and the condition-dependence of stability, but do not permit pooling accuracies or estimating a unified stability effect size. This article has not conducted a systematic review, meta-analysis, reanalysis of raw data, or independent experimental replication.

## Unresolved Questions

Based on the verified studies in this node, the following questions cannot yet receive general answers:

- **Scope of long-term fixed decoding:** For a specific human task set, can performance meeting practical application requirements be maintained over weeks, months, or longer without using target-session data? The five-day EEG study and long-term animal population study provide evidence at different time scales and cannot answer all human BCI scenarios (Ma et al., 2022, Sci Data; Gallego et al., 2020, Nat Neurosci).
- **Distinguishing sources of change:** For a specific cross-session performance decline, how much is attributable to changes in neural activity and how much to changes in recording or experimental conditions? Performance variation alone is insufficient for this attribution.
- **Condition independence of task-related information:** After changing task cues, feedback, or execution conditions, how much specific task information is retained? The negative result for passive movement training indicates that at least some condition changes limit transfer (Halme & Parkkonen, 2018, Sci Rep).

The above are specific questions that the selected evidence cannot adequately answer, not assertions that no relevant research exists in the field as a whole. Specific clinical populations, non-motor EEG paradigms, and cross-device long-term validation were not comprehensively verified in this node, and their conclusions should be evaluated together with the corresponding studies.

## References

The following sources are all used in the main text; verification date: 2026-12-07. The verification scope is stated in the last column; statements supported by formal abstracts have not been expanded into conclusions verified against the full text.

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol) | Pfurtscheller G, Neuper C, Flotzinger D, Pregenzer M. (1997). EEG-based discrimination between imagination of right and left hand movement. | [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] and Clinical Neurophysiology, 103(6), 642–651. | [DOI](https://doi.org/10.1016/S0013-4694\(97\)00080-1)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/9546492/) | Original experimental study | Verified PubMed abstract: left/right-hand imagery, online accuracy, repeated-session ERD/ERS; 3-participant sample, does not support long-term fixed-model performance. |
| (Tangermann et al., 2012, Front Neurosci) | Tangermann M et al. (2012). Review of the BCI Competition IV. | Frontiers in Neuroscience, 6, 55. | [DOI / full text](https://doi.org/10.3389/fnins.2012.00055) | Review of competition organizers' data and benchmark results | Verified publisher full text Sections 5.2–5.6 and Table 3: four-class motor imagery, cross-day testing, κ, delay, and EOG restrictions; not an online control validation. |
| (Ma et al., 2022, Sci Data) | Ma J, Yang B, Qiu W, Li Y, Gao S, Xia X. (2022). A large EEG dataset for studying cross-session variability in motor imagery brain-computer interface. | Scientific Data, 9, 531. | [DOI](https://doi.org/10.1038/s41597-022-01647-1)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/36050394/) | Original data paper and benchmark analysis | Verified PubMed abstract: 25 participants, 5 days, WS/CS/CSA results; full-text adaptation parameters, target data volume, and detailed statistical comparisons not fully verified. |
| (Halme & Parkkonen, 2018, Sci Rep) | Halme H-L, Parkkonen L. (2018). Across-subject offline decoding of motor imagery from MEG and EEG. | Scientific Reports, 8, 10087. | [DOI](https://doi.org/10.1038/s41598-018-28295-z)；[author institution archive](https://research.aalto.fi/en/publications/across-subject-offline-decoding-of-motor-imagery-from-meg-and-eeg/)；[name erratum](https://doi.org/10.1038/s41598-018-30241-y) | Original experimental and offline decoding study | Verified formal abstract from the authors' institution and publisher erratum: cross-subject MI classification, negative result for passive movement training; full-text sample and training details not fully verified. |
| (Poldrack et al., 2009, Psychol Sci) | Poldrack RA, Halchenko YO, Hanson SJ. (2009). Decoding the Large-Scale Structure of Brain Function by Classifying Mental States Across Individuals. | Psychological Science, 20(11), 1364–1372. | [DOI / abstract](https://doi.org/10.1111/j.1467-9280.2009.02460.x)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/19883493/) | Original study | Verified publisher abstract: cross-individual classification, shared low-dimensional structure; full-text task set and data partitioning details not fully verified. |
| (Woolgar et al., 2011, J Neurosci) | Woolgar A, Hampshire A, Thompson R, Duncan J. (2011). Adaptive coding of task-relevant information in human frontoparietal cortex. | Journal of Neuroscience, 31(41), 14592–14599. | [DOI](https://doi.org/10.1523/JNEUROSCI.2616-11.2011)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/21994375/) | Original experimental study | Verified formal abstract and captions of Figures 1, 3–5: difficulty- and practice-related coding changes; does not directly evaluate long-term BCI performance. |
| (Gallego et al., 2020, Nat Neurosci) | Gallego JA, Perich MG, Chowdhury RH, Solla SA, Miller LE. (2020). Long-term stability of cortical population dynamics underlying consistent behavior. | Nature Neuroscience, 23(2), 260–270. | [DOI](https://doi.org/10.1038/s41593-019-0555-4)；[PMC author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC7007364/) | Original experimental and modeling analysis study | Verified PMC author manuscript abstract, methods-related descriptions, Results, Figures 1 and 7, Extended Data Figure 9: low-dimensional dynamic alignment and long-term stability; non-human primate motor task, cannot be extrapolated to arbitrary human cognitive tasks. |
| (Varoquaux et al., 2017, Neuroimage) | Varoquaux G, Raamana PR, Engemann DA, Hoyos-Idrobo A, Schwartz Y, Thirion B. (2017). Assessing and tuning brain decoders: Cross-validation, caveats, and guidelines. | NeuroImage, 145(Pt B), 166–179. | [DOI](https://doi.org/10.1016/j.neuroimage.2016.10.038)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/27989847/) | Methodological review and empirical analysis | Verified PubMed abstract: independent predictive performance, cross-validation uncertainty, nested validation; does not provide direct experimental results for this node's tasks. |
