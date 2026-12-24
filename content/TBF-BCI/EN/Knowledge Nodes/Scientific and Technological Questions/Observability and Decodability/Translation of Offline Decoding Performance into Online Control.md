---
publish: true
title: Can Offline Decoding Performance Be Translated into Online Control?
description: Organizing experimental evidence between offline decoding and online closed-loop control in brain–computer interfaces, explaining the feasibility of translation, performance differences, feedback and latency mechanisms, calibration and evaluation conditions, and delimiting the predictive power of offline metrics.
created: 2026-12-19T06:26:15.744Z
---

# Can Offline Decoding Performance Be Translated into Online Control?

> **Core question:** For a brain–computer interface decoder already validated on independent offline data, can it accomplish a prescribed control task under conditions of real-time neural input, actual control output, and user feedback? To what extent can offline performance predict online control outcomes, and what conditions limit this translation?

## Why It Matters

A brain–computer interface (BCI) decoder can be trained and tested using previously recorded neural signals. But when used for communication, cursor control, or assisted movement, the system must also produce timely, executable output while the user is operating it. The degree of correctness in offline prediction and the effectiveness of online task completion are not the same object of evaluation (Thompson et al., 2014, J Neural Eng).

For example, continuous cursor control requires not only predicting movement direction, but also enabling the user to correct deviations, slow down, and stop at the target. A longer neural-signal integration window may improve offline prediction but slow online feedback correction; closed-loop experiments have found that the appropriate integration time differs between the two evaluation conditions (Cunningham et al., 2011, J Neurophysiol).

Therefore, offline decoding research can provide evidence of the usability of neural information and of algorithm development, but if the research goal is actual control, real-time processing, feedback, output mapping, and task-completion performance must also be confirmed. Online feasibility cannot directly replace validation of long-term functional benefit or clinical effectiveness.

## Scope and Operational Definitions

### Subjects of Discussion

This node focuses mainly on BCIs supported by human scalp electroencephalography (EEG) and intracortical recordings, and includes nonhuman-primate motor control and human-in-the-loop closed-loop simulation studies as supplementary evidence for feedback-control mechanisms.

Two types of output are examined:

- **Discrete commands:** Classifying neural signals into predefined commands, such as selecting a direction, target, or resting state.
- **Continuous control:** Repeatedly estimating continuous variables such as velocity and position to update the state of a cursor or other controlled object.

The two types of task have different outputs, error costs, and evaluation bases, and cannot be directly compared for actual control capability using the same classification accuracy. This node does not expand on specific decoding-algorithm implementations, complete product architectures, clinical efficacy, or regulatory status, nor does it rank the performance of all BCI paradigms.

### Offline, Online, and Closed Loop

The following are operational definitions adopted in this node. Different papers may use different names; when citing results, the specific settings of the original study govern.

| Condition | Operational definition | Question it can answer |
| --- | --- | --- |
| Offline decoding | Training or evaluation using already-recorded data, where decoding output does not affect the data-acquisition process at the time | Does the recording contain target information usable for prediction? |
| Offline replay | Feeding historical data into the processing pipeline in original temporal order, restricting use of future information, and allowing computation time to be measured | Can the pipeline meet specified causality and runtime constraints? |
| Online decoding | Processing real-time neural data and generating output while the experiment is running | Can prediction be accomplished under actual data flow and time constraints? |
| Online closed-loop control | Decoding output changes the controlled object or feedback, the user can adjust subsequent operation accordingly, and the adjusted neural activity again becomes decoding input | Can the user–system combination accomplish the prescribed control task? |

Real-time replay is still offline evaluation; online decoding does not necessarily involve actual closed-loop control. Even if the user was performing a closed-loop task while data were collected, the performance of a model recomputed from those data afterward is still offline performance and cannot be taken directly as the new model having run online.

These distinctions are consistent with the treatment of decoders, control interfaces, and user interaction in BCI performance measurement and feedback-control research (Thompson et al., 2014, J Neural Eng; Cunningham et al., 2011, J Neurophysiol).

In addition, the following must be reported separately:

- **Open-loop calibration:** Obtaining data with prescribed task labels or estimated movement intention under conditions where the user does not control output through the current decoder.
- **Closed-loop recalibration:** Re-estimating model parameters using data obtained while the user actually operates the BCI.
- **Fixed decoder:** Keeping model parameters fixed during a specified test period; the user may still learn to adjust the operating strategy.
- **Adaptive decoder:** Updating decoding parameters based on new data; the target session data, label source, and update rule should be stated.

Closed loop does not require continuous algorithm updating, and adaptation is not equivalent to calibration-free operation. An example of recalibration using closed-loop data can be found in Gilja et al. (2012, Nat Neurosci).

### Evaluation Basis for "Successful Translation"

Whether offline capability can be translated involves at least three distinct questions:

1. **Existence:** Can task-related information found offline actually be used for online control?
2. **Predictiveness:** Can offline scores predict a user's online performance or correctly rank candidate algorithms?
3. **Usability:** Under specified latency, error rate, usage time, and task conditions, does the system meet practical requirements?

Support for the first does not mean the second and third have been demonstrated.

| Object of evaluation | Common metrics | Interpretation requirements |
| --- | --- | --- |
| Discrete decoding | Accuracy, confusion matrix, per-class recall | State class distribution, test split, and chance level |
| Continuous decoding | Mean squared error (MSE), correlation coefficient | State target variable, units, time alignment, and reference trajectory |
| Online discrete operation | Correct commands, erroneous commands, omissions, actual command rate, information transfer rate (ITR) | Distinguish single decisions, results after repeated attempts, and commands actually executed |
| Online continuous operation | Target acquisition rate, acquisition time, dwell-success rate, trajectory error | State target size, distance, timeout, and success criteria |
| Self-triggered operation | False triggers during rest, missed detections, response time | Define rest periods, trigger opportunities, and time denominator |

Accuracy above chance only indicates some predictive information; whether online control is acceptable must be judged against the specific application goal. ITR calculation is also constrained by assumptions about classes and time bases, and an offline-estimated ITR should not be treated directly as an actual communication rate (Thompson et al., 2014, J Neural Eng).

## Established Understanding and Main Interpretations

### 1. Offline decoding provides a basis for translation but is not sufficient

Existing studies have used EEG features and classification models obtained during training to achieve four-direction online navigation, showing that offline-established classification capability can enter a real interactive control pipeline. But in the same study, some users still failed to control reliably (Chen et al., 2017, PLoS One).

Intracortical BCI studies have also applied neural-activity-based movement estimation to actual cursor control and improved performance through recalibration that considers closed-loop control requirements (Gilja et al., 2012, Nat Neurosci).

Thus, offline performance is useful development and screening evidence, but there is no universal offline accuracy threshold supported by the studies listed in this node that could guarantee online success for any user, task, or device.

### 2. User feedback changes the online operation process

Under closed-loop conditions, changes in control output affect the user's perception of error and subsequent neural activity. Historical neural signals in offline analysis do not change with output generated by a new decoder, so this interaction cannot be fully reproduced.

Human intracortical BCI studies observed that users adjust neural modulation according to cursor movement state and change control strategy for different gain (gain, the speed scaling of control output) and temporal smoothing conditions. For example, at higher gain users could reduce modulation amplitude, and under stronger smoothing they more clearly suppressed movement speed near the target (Willett et al., 2017, J Neural Eng).

This shows that online error is not entirely determined by static decoding error. Errors correctable through feedback, delays that are hard to compensate, and output dynamics the user has not yet adapted to need to be considered separately.

### 3. Temporal integration and feedback delay have conditional effects

Applying temporal integration or smoothing to neural signals can reduce some short-term fluctuations but also affects how quickly output changes. Cunningham et al. (2011, J Neurophysiol) found, in online simulations and animal experiments, that the temporal-integration setting recommended by offline analysis is not necessarily suitable for feedback control.

Actual deployment should specify at least three time quantities:

- Data window length and decision update interval;
- Time required for data transmission, preprocessing, inference, and executing output;
- Feedback time for the user to perceive output and adjust accordingly.

Window length, update interval, and end-to-end latency should not be substituted for one another. Sliding windows may overlap and processing may be parallel; therefore, in the absence of actual timing measurements, the nominal times of all stages should not simply be added as measured system latency.

When offline evaluation uses non-causal processing that depends on future samples, one must also clarify whether actual deployment needs to wait for subsequent data and what effect the wait has on the control task. The relationship between time constraints and decoder design can be found in Cunningham et al. (2011, J Neurophysiol) and Thompson et al. (2014, J Neural Eng).

### 4. Online tasks may differ from offline data in distribution and labels

Training labels are often determined by experimental cues, whereas real operation may involve self-chosen action timing, rest phases, adjustment after errors, and repeated attempts. Online neural activity is not completely consistent with offline calibration data, which can also change the predictive performance of the original model.

In an SSVEP navigation study, some users with performance decline showed different spatial distributions of EEG power during training and operation; the researchers observed that this difference was associated with online performance but did not use it to establish a single causal mechanism (Chen et al., 2017, PLoS One).

An online motor-imagery comparison also showed that allowing multiple attempts changes the decision process actually evaluated. Online final-output accuracy may therefore be higher than offline single-window classification results, and this improvement cannot be attributed entirely to increased predictive power of the model itself (Sedi Nzakuna et al., 2025, Front Syst Neurosci).

### 5. Recalibration and control-target optimization can improve some systems

Calibration of continuous-movement BCIs generally requires correspondences between neural activity and movement variables. For users unable to perform actual movement, true movement intention cannot be measured directly, so some methods estimate intention from task goals and current movement state.

The Recalibrated Feedback Intention-Trained Kalman Filter (ReFIT-KF) combines closed-loop operation data with assumptions about goal-directed movement for recalibration. In a monkey motor-cortex recording experiment, this method improved actual control performance (Gilja et al., 2012, Nat Neurosci).

Another human study used an individualized feedback-control model to predict performance under different decoding gains, smoothing parameters, and task conditions, showing that control-related models can provide auxiliary evidence for decoder parameter selection (Willett et al., 2019, Sci Rep).

These results support the value of combining closed-loop tasks for calibration and evaluation, but do not mean any adaptive method will improve online performance, nor that offline evaluation has lost its role.

## Key Studies and Evidence

### 1. SSVEP four-direction navigation: successful translation and individual-prediction limits coexist

**Study source:** Chen et al., 2017, PLoS One.

The subjects were 12 healthy participants. The study used spatially encoded steady-state visual evoked potentials (SSVEP), with a single 15 Hz flicker stimulus and four gaze directions forming control classes. After the training phase, two-dimensional game navigation was performed, using canonical correlation analysis (CCA) features and a linear discriminant analysis (LDA) classifier to generate movement commands.

| Metric reported in the original | Offline analysis of training data | Online navigation |
| --- | ---: | ---: |
| Classification accuracy or its estimate | 96.9 ± 1.64% | 87.9 ± 11.4% |
| ITR | 30.1 ± 1.8 bit/min | 23.8 ± 6.75 bit/min |

The study reported an inter-individual correlation coefficient of $r=0.28$, $p=0.39$ between offline and online accuracy metrics, which did not reach statistical significance. Each person played 16 rounds, averaging 12.7 rounds completed; one participant did not achieve reliable control.

**Important evaluation distinction:** True intention at each step was not recorded independently during online operation. The authors estimated online accuracy from the proportion of movement reducing the Euclidean distance to the target and estimated ITR accordingly. Therefore, the online metrics in the table are not direct classification accuracy against true intention labels trial by trial; nor can the correlation analysis prove that no association exists between the two true classification accuracies.

**Scope of support:** The study demonstrates both feasibility from training data to actual game operation and that high training-phase scores are not sufficient to guarantee each user's online performance. It cannot be extrapolated to gaze-independent BCIs or long-term clinical use.

Verification location: Publisher full text, Methods "Calculating ITR", Results, Tables 1–2, Figure 4 (Chen et al., 2017, PLoS One).

### 2. Offline and closed-loop optimization may select different temporal-integration parameters

**Study source:** Cunningham et al., 2011, J Neurophysiol.

The study built a human-in-the-loop online prosthetic simulator (OPS) and combined it with monkey BCI experiments to examine temporal-integration settings of a Kalman-filter decoder.

The authors reported that offline analysis and existing literature favored integration windows of 100–300 ms, whereas OPS analysis including feedback control showed better performance with shorter windows of 25–50 ms.

**Scope of support:** For the control tasks and simulation conditions examined in this study, offline-optimal parameters are not the same as closed-loop-optimal parameters.

**Applicability boundaries:** OPS contains simulated neural activity and is not equivalent to real human implant recordings. The above values are not recommended window lengths for all BCIs, and especially cannot be directly applied to EEG spectral or evoked-response classification that requires longer data windows.

Verification scope: Formal PubMed abstract and searchable text excerpts from the journal and PMC; not all subject counts, error curves, and statistics under each experimental condition were fully verified (Cunningham et al., 2011, J Neurophysiol).

### 3. A 2025 EEG motor-imagery comparison: online performance can also exceed offline

**Study source:** Sedi Nzakuna et al., 2025, Front Syst Neurosci.

- Participants: 4 healthy males, 20–28 years old.
- Setup: 32-channel EEG at 256 Hz sampling; classification included left-hand motor imagery, right-hand motor imagery, and rest state.
- Method: Comparing offline and online performance of 10 deep-learning decoders. Online used a 2 s data window and required subsequent processing and prediction to complete within 1 s.
- Online conditions: Experimenters indicated the operating task; the system could output a visual direction cue; up to three decoding attempts were allowed within about 10 s per task.

Some results from the original Table 2 (mean ± standard deviation across 4 people):

| Model | Offline accuracy | Reported online accuracy |
| --- | ---: | ---: |
| FBLight ConvNet | 70.23 ± 3.92% | 71.67 ± 2.13% |
| FBCNet | 67.57 ± 1.07% | 65.55 ± 5.88% |
| EEG-TCNet | 59.45 ± 3.33% | 70.00 ± 5.29% |

**Scope of support:** Within the same study, online metrics can be observed to increase or decrease, and the average performance ranking of candidate models can also change.

**Applicability boundaries:** The sample is small and online trials involve repeated decisions and feedback. The authors state explicitly in section 4.1 that online final outcomes are not always single-window decisions. Therefore, these differences cannot be interpreted directly as an increase or decrease in static model generalization, nor are they sufficient to determine that a certain network architecture has a general advantage. The original text describes asynchronous operation, but experimenters still specified tasks, so it is not validation of long-term autonomous control without external cues.

Verification location: Publisher full text, sections 2.1, 3.2.2, 4.1, and Table 2 (Sedi Nzakuna et al., 2025, Front Syst Neurosci).

### 4. Decoder improvements considering closed-loop intention and human translation

**Animal study:** Gilja et al., 2012, Nat Neurosci.

The study tested ReFIT-KF in rhesus monkeys implanted with motor-cortex electrode arrays. Compared with the existing decoding methods in that study, the new method roughly halved target-acquisition time.

This provides experimental support for incorporating closed-loop control assumptions into decoder design. The result is an online comparison in a specific animal cursor task and cannot serve as a universal improvement ratio for all BCI algorithms.

**Subsequent human study:** Gilja et al., 2015, Nat Med.

The study applied a neuroprosthetic system developed from prior animal research to two participants with amyotrophic lateral sclerosis (ALS), using microelectrode arrays implanted in motor cortex to achieve cursor control. The paper reported that high-performance cursor operation was still obtainable more than one year after implantation.

This work supports the feasibility of controlling the corresponding technology in humans, but it is not a trial of simply deploying an offline model unchanged, nor does it prove that no recalibration was needed throughout the year after implantation. The paper's comparison with previous participants' performance is not a randomized controlled clinical-efficacy trial.

Verification scope: Formal publisher or PubMed abstracts and searchable text excerpts of both papers; values from different species were not combined, and calibration and clinical-effect data not fully verified were not cited (Gilja et al., 2012, Nat Neurosci; Gilja et al., 2015, Nat Med).

### 5. Human closed-loop feedback strategies and control-model validation

**Study sources:** Willett et al., 2017, J Neural Eng; Willett et al., 2019, Sci Rep.

The 2017 study analyzed feedback strategies during human intracortical BCI cursor control, finding that users can dynamically adjust operation to the decoder's gain and smoothing, supporting the view that user behavior and decoding output interact.

The 2019 study further varied the gain and smoothing parameters of a linear velocity decoder and the cursor target distance and size in 3 participants in a BrainGate2 exploratory clinical trial, and used an individualized feedback-control model to predict performance changes in data not used for model fitting.

**Scope of support:** These two studies support that feedback processes are an important factor in online control evaluation and that closed-loop-data-based control models can assist parameter evaluation.

**Applicability boundaries:** Their evidence comes from specific implanted cursor-control conditions and cannot be directly extrapolated to discrete EEG classification or all clinical tasks. Model predictions are also not equivalent to a new decoder having been validated through prospective real use.

Verification scope: Formal abstracts and searchable text excerpts of both papers (Willett et al., 2017, J Neural Eng; Willett et al., 2019, Sci Rep).

## Current More Defensible Answers

**Offline decoding capability can be translated into online control, but translation is conditional. Offline decoding can provide predictive evidence for candidate features and models, yet is insufficient on its own to guarantee online task success, determine the online-optimal model, or predict each user's actual performance.**

Existing studies support the following:

- **Feasibility has direct experimental support:** SSVEP classifiers can be used for online four-direction navigation, and intracortical movement decoding has been used for human cursor operation (Chen et al., 2017, PLoS One; Gilja et al., 2015, Nat Med).
- **There is no unified offline-to-online conversion relationship supported by this node's evidence:** Individual-performance correlations may be weak, model rankings may change, and online metrics may rise because of repeated attempts and feedback (Chen et al., 2017, PLoS One; Sedi Nzakuna et al., 2025, Front Syst Neurosci).
- **Control performance depends on decoder–user interaction:** Integration time, output gain, smoothing, and feedback strategy all need to be evaluated against the target task (Cunningham et al., 2011, J Neurophysiol; Willett et al., 2017, J Neural Eng).
- **Task-related calibration and control modeling can provide improvement evidence:** but whether a specific system improves still requires corresponding closed-loop experiments (Gilja et al., 2012, Nat Neurosci; Willett et al., 2019, Sci Rep).

For a specific BCI study, the following validation conditions are recommended as a checklist for reporting and interpreting offline-to-online translation, not as a development pipeline proven optimal:

| Validation stage | What to confirm |
| --- | --- |
| Independent offline evaluation | Data split, target labels, feature and model selection, prediction metrics |
| Real-time implementation check | Online-available inputs, causal processing, window length, update frequency, measured processing time |
| Prospective online decoding | Newly collected data, fixed or adaptive model, command accuracy and error types |
| Online closed-loop task | User's actual output, feedback conditions, task completion rate, completion time, and operation errors |
| Target-application evaluation | Prescribed usage duration, target users, recalibration cost, actual functional performance; where safety is involved, corresponding risk control |

The checklist is organized from the above experiments and BCI performance-evaluation methods (Thompson et al., 2014, J Neural Eng). Passing any single item does not mean the others are automatically satisfied.

## Evidence Quality and Inference Boundaries

### 1. Independent offline testing must be distinguished from training and model selection

If test labels are used to select the best features, model, or parameters, and performance is then reported on the same dataset, it cannot be interpreted as independent generalization. Before deployment, one must also check whether information unavailable online was used, such as labels obtainable only after a full trial ends, future samples, or post hoc manual screening results.

The above are requirements for evaluation design and do not imply that the studies listed in this node had data leakage. Better fitting on historical data does not necessarily mean better operation under feedback conditions (Cunningham et al., 2011, J Neurophysiol).

### 2. Online–offline comparisons must specify metric denominators and task conditions

The SSVEP navigation study's online accuracy was estimated from target-distance changes; the 2025 motor-imagery study's online results allowed multiple attempts. Both settings differ from single-window independent-test prediction accuracy.

Therefore, the percentage difference between offline and online should not be interpreted directly as loss of neural information, nor should a unified offline-to-online performance-decay rate be computed across studies (Chen et al., 2017, PLoS One; Sedi Nzakuna et al., 2025, Front Syst Neurosci).

### 3. Online performance improvement cannot be uniquely attributed to the decoding algorithm

Closed-loop recalibration, user practice, output mapping, target size, feedback, and error-correction mechanisms can all affect results. When comparing models, one should state whether these factors were controlled. If the system also uses shared control or other assistance strategies, the accuracy of neural commands should be distinguished from the final assisted task score.

The latter is an inference requirement for system evaluation; this round did not conduct a dedicated comparison of shared-control algorithms. The basis for evaluating decoding components and control interfaces separately can be found in Thompson et al. (2014, J Neural Eng).

### 4. Sample and experiment scope limit extrapolation

The direct-comparison studies adopted in this node involved 12 people and 4 people respectively, and the human implant studies also used small-sample exploratory designs. The tasks and recording methods of different experiments differ markedly.

The results can demonstrate feasibility under specific conditions or provide counterexamples that limit universal conclusions, but cannot estimate the online success probability for all BCI users. Simulation studies can analyze feedback effects but cannot replace actual-use experiments in the target population.

### 5. Online feasibility is not clinical effectiveness

| Evidence obtained | Conclusion that cannot be directly drawn |
| --- | --- |
| High scores on independent offline data | Reliable online closed-loop control |
| Correct commands output in real time online | Users can effectively complete complex control tasks |
| Success in laboratory cursor or game control | Stable, sustained use in everyday environments |
| Performance improvement after recalibration | A fixed model needs no calibration long term |
| Success in small-sample human implant control | The target clinical population has proven overall functional benefit |

These boundaries arise from the objects, designs, and output metrics of different studies (Chen et al., 2017, PLoS One; Gilja et al., 2015, Nat Med; Thompson et al., 2014, J Neural Eng).

This node has not performed raw-data reanalysis, systematic review, or independent replication, and does not interpret researcher-reported technical feasibility as medical-device approval or clinical effectiveness.

## Unresolved Questions

The following cannot be given general answers by the evidence verified in this node:

- For a specified task, recording method, and user group, which offline metrics best predict online control outcomes? Existing direct comparisons suggest predictive power is limited by task and evaluation conditions.
- How can the contributions of neural-signal distribution, feedback strategy, calibration method, and output dynamics to online performance changes be distinguished? Controlled comparisons in specific experiments are needed.
- For actual use environments, what error rates, latencies, and recalibration costs are acceptable to target users? This node has not verified application-specific usage standards or clinical endpoints.

These are the answer boundaries of the included evidence, not a statement that the field lacks research.

## References

Verification date: 2026-12-07. The table below notes formal abstracts, searchable text excerpts, and full-text sections accessed, respectively. Some PMC or publisher full-text pages were access-restricted; such sources were not marked as fully verified in full text.

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Thompson et al., 2014, J Neural Eng) | Thompson DE et al. (2014). Performance measurement for brain–computer or brain–machine interfaces: a tutorial. | Journal of Neural Engineering, 11(3), 035001. | [DOI](https://doi.org/10.1088/1741-2560/11/3/035001); [PubMed](https://pubmed.ncbi.nlm.nih.gov/24838070/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4185283/) | Methodological tutorial | Formal abstract and searchable text excerpts: offline and online evaluation, communication and control-interface metrics; PMC full-text page revisit restricted. |
| (Chen et al., 2017, PLoS One) | Chen J, Zhang D, Engel AK, Gong Q, Maye A. (2017). Application of a single-flicker online SSVEP BCI for spatial navigation. | PLOS ONE, 12(5), e0178385. | [DOI/full text](https://doi.org/10.1371/journal.pone.0178385) | Original human experimental study | Methods, Results, descriptions related to Tables 1–2, and Figure 4 verified: offline and online navigation performance, correlation, and failure case; online accuracy estimated by target-distance method. |
| (Cunningham et al., 2011, J Neurophysiol) | Cunningham JP et al. (2011). A closed-loop human simulator for investigating the role of feedback control in brain-machine interfaces. | Journal of Neurophysiology, 105(4), 1932–1949. | [DOI](https://doi.org/10.1152/jn.00503.2010); [PubMed](https://pubmed.ncbi.nlm.nih.gov/20943945/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3075301/) | Human closed-loop simulation and original animal experimental study | Formal abstract and text excerpts verified: appropriate integration windows differ offline and under feedback; simulated neural data are not real human implant recordings, full-text page revisit restricted. |
| (Sedi Nzakuna et al., 2025, Front Syst Neurosci) | Sedi Nzakuna P, D'Auria E, Paciello V, Gallo V, Kamavuako EN, Lay-Ekuakille A, Kyamakya K. (2025). Real-world evaluation of deep learning decoders for motor imagery EEG-based BCIs. | Frontiers in Systems Neuroscience, 19, 1718390; 2025-12-15. | [DOI/full text](https://doi.org/10.3389/fnsys.2025.1718390); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41472918/) | Original human experimental study | Sections 2.1, 3.2.2, 4.1, and Table 2 verified: 4 people, online time constraints, and model-ranking changes; repeated attempts make online metrics differ from single-trial decoding. |
| (Gilja et al., 2012, Nat Neurosci) | Gilja V et al. (2012). A high-performance neural prosthesis enabled by control algorithm design. | Nature Neuroscience, 15(12), 1752–1757. | [DOI](https://doi.org/10.1038/nn.3265); [PubMed](https://pubmed.ncbi.nlm.nih.gov/23160043/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3638087/) | Original animal experimental study | Publisher and PubMed formal abstracts and searchable PMC excerpts verified: ReFIT-KF, target-acquisition time improvement; not extrapolated to humans or all control tasks. |
| (Gilja et al., 2015, Nat Med) | Gilja V et al. (2015). Clinical translation of a high-performance neural prosthesis. | Nature Medicine, 21, 1142–1145. | [DOI](https://doi.org/10.1038/nm.3953); [PubMed](https://pubmed.ncbi.nlm.nih.gov/26413781/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4805425/) | Human exploratory study | Formal abstract and text excerpts verified: intracortical cursor control in two ALS patients, testing one year after implantation; does not prove no long-term recalibration or overall clinical efficacy. |
| (Willett et al., 2017, J Neural Eng) | Willett FR et al. (2017). Feedback control policies employed by people using intracortical brain-computer interfaces. | Journal of Neural Engineering, 14(1), 016001. | [DOI](https://doi.org/10.1088/1741-2560/14/1/016001); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27900953/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5239755/) | Original human experimental and control-model study | Formal abstract and text excerpts verified: users dynamically adjust feedback strategy to the decoder; not a universal control model for all BCIs. |
| (Willett et al., 2019, Sci Rep) | Willett FR et al. (2019). Principled BCI Decoder Design and Parameter Selection Using a Feedback Control Model. | Scientific Reports, 9, 8881. | [DOI](https://doi.org/10.1038/s41598-019-44166-7); [PubMed](https://pubmed.ncbi.nlm.nih.gov/31222030/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6586941/) | Original human experimental and feedback-control modeling study | Formal abstract and text excerpts verified: 3 people, model predictions under gain, smoothing, and target conditions; publisher and PMC full-text pages revisit restricted. |
