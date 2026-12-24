---
publish: true
type: question
title: "How Can the Long-Term Calibration Burden Be Reduced?"
description: "Organizes explicit calibration, background adaptation, stable features, multi-day training, on-demand recalibration, and human–machine co-adaptation in long-term use of implantable BCI, clarifying burden, function, and safety evaluation based on systematic reviews and long-term human cases."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How Can the Long-Term Calibration Burden Be Reduced?

> **Core question:** During long-term use of brain–computer interfaces (BCI), how can the repeated calibration time and operational burden borne by patients, caregivers, and professionals to maintain reliable decoding be reduced? Which strategies are supported by human functional studies, and which have only animal or offline evidence? How can a reduction in control reliability be avoided when reducing calibration?

## Why It Matters?

In research settings, professionals can check signals, collect labeled training data, and refit the model before each experiment. In the home, however, frequent interruption of communication or assistive activities, waiting for technical support, and repeated training can diminish the practical accessibility of the device. A 2026 systematic review of calibration in implantable BCI found that many studies perform calibration before every session, but most do so because of study-protocol requirements, without demonstrating that every calibration is necessary to maintain function (Swanson et al., 2026, J Neural Eng).

Long-term applicability depends not only on model accuracy, but also on whether the user can start using the system within a reasonable time, recover function when abnormalities occur, and whether calibration requires professional personnel. Existing direct human studies reduce explicit tasks through background self-calibration, multi-day learning, or short retraining, but this does not equate to using no new data or requiring no human support permanently (Jarosiewicz et al., 2015, Sci Transl Med; Fan et al., 2023, NeurIPS; Natraj et al., 2025, Cell).

## Scope of the Question and Operational Definitions

This node focuses on motor-control and communication decoding for long-term implantable BCI (intracortical BCI and electrocorticographic BCI). Non-invasive BCI also faces calibration, but additionally involves independent burdens such as daily re-donning and contact; this round did not comprehensively search the long-term home-calibration literature for those devices, and does not directly extrapolate the frequencies and durations from implant studies. Device safety management, tissue injury, cross-individual transfer, and transfer of training to daily life are adjacent questions.

| Term | Operational definition used in this node |
| --- | --- |
| Initial calibration | The initial data and process needed to establish a usable individualized signal-processing and task-decoding mapping |
| Recalibration | Re-estimating or adjusting parameters related to functional performance after initial use |
| Explicit calibration | A process in which the user must pause or specifically complete prescribed tasks to obtain training data |
| Background adaptation | Updating model or preprocessing parameters during ordinary use, rest, or other stated conditions without requiring a full interruption of use |
| Open-loop calibration | The user generates neural activity according to task cues, without real-time BCI output serving as control feedback |
| Closed-loop calibration | Adjusting the decoding mapping under conditions of real-time device control and feedback |
| Pseudo-label | A training label inferred from model output, behavioral outcomes, linguistic information, or other signals; not equivalent to confirmed user intent |
| Frozen model | Specified module parameters remain unchanged during evaluation; whether other modules are updated must be stated |
| Plug-and-play (PnP) | Starting or continuing a task without additional explicit training as defined by the study; does not necessarily mean the model was not updated |
| Calibration burden | Time and other resource inputs for preparation, acquisition, training, waiting, human assistance, and failure recovery within a specified period |
| On-demand recalibration | Triggering calibration based on validated functional or quality conditions rather than a fixed schedule of full calibration |

Based on Swanson et al., 2026, J Neural Eng; Jarosiewicz et al., 2015, Sci Transl Med; Degenhart et al., 2020, Nat Biomed Eng; Pun et al., 2024, Commun Biol. These are operational definitions for this node. Terminology, actual modules, and statistical units differ across studies, so burden is not compared directly by name.

## Established Understanding and Main Explanations

### 1. Calibration Burden Is Not Synonymous with Algorithm Training Time

| Burden component | Resources potentially involved | Evaluation focus |
| --- | --- | --- |
| Pre-use preparation | Checking connections, signals, device status, and patient task ability | Real waiting time until first effective operation |
| Initial data acquisition | Cued tasks, closed-loop practice, rest, and assistance | Active patient effort, number of labels, failed acquisitions |
| Computation and updating | Feature fitting, model training, loading, and validation | Whether the device becomes unavailable; whether remote or on-site support is needed |
| Routine maintenance | Automatic bias correction, statistic updates, historical data management | Whether user intervention is genuinely reduced |
| Performance-degradation handling | Cause investigation, short calibration, restoring a previous model, or full training | Recovery success rate and time |
| Long-term service | Staff training, fault diagnosis, evaluation after version changes | Independent-use capability and actual support conditions |

Based on Swanson et al., 2026, J Neural Eng and Jarosiewicz et al., 2015, Sci Transl Med. The table is an applied synthesis. Initial calibration and routine maintenance should be counted separately; reporting only neural-network update duration cannot represent the patient's total burden.

A brief quality check performed before each use in the long term is not necessarily model retraining. If a study claims no recalibration is needed but still requires a fixed task each time to estimate mean, variance, or verify performance, those processes and their duration should be recorded rather than uniformly counted as zero.

### 2. Different Strategies Address Different Sources of Drift

| Type of change | Potentially applicable technical direction | Conditions requiring validation |
| --- | --- | --- |
| Approximate baseline shift | Adaptive mean or output-bias correction | Does not erroneously remove genuine sustained intent |
| Gain and scale changes | Feature normalization under specified conditions | Does not amplify bad channels or noise |
| Recording-space or channel changes | Population features, low-dimensional alignment, channel-robust training | Task-relevant information is still preserved |
| Slow tuning changes | Multi-day historical training, fine-tuning with small amounts of new data | Does not miss genuine new changes |
| Task-related plasticity | Continued control mapping, closed-loop co-adaptation | User can learn and maintain control |
| Severe loss of task information | Reassess signals and device; reselect approach if necessary | Algorithm updates are not treated as a sufficient repair for device failure |

Based on Sussillo et al., 2016, Nat Commun; Degenhart et al., 2020, Nat Biomed Eng; Silversmith et al., 2021, Nat Biotechnol; Pun et al., 2024, Commun Biol. The table is an engineering interpretation, not a clinical trigger rule. Drift monitoring alone cannot prove a specific cause; when device abnormalities, marked neurological changes, or untrusted commands occur, evaluation should first follow the specific device's clinical and safety-management requirements.

### 3. Main Technical Strategies for Reducing Burden

#### 3.1 Use More Robust Inputs and Historical Data

Multi-day training with historical data can enable the model to learn a mapping that preserves task information under expected input changes. Simulating missing channels or feature changes may also improve robustness to some unknown perturbations. However, device failures, new pathological states, or task changes not covered during training can still cause the model to fail.

Electrocorticography (ECoG) spatial sampling scales and features such as intracortical spike-band power have different recording characteristics. Feature selection should compare task information content against long-term change, rather than deciding solely by single-channel amplitude or electrode count (Sussillo et al., 2016, Nat Commun; Swanson et al., 2026, J Neural Eng; Hahn et al., 2026, Nat Med).

#### 3.2 Preserve a Learnable Control Mapping for the User

Users learn to control the BCI from feedback. Frequently changing the output mapping may increase the burden of relearning; preserving some model parameters across days can support skill retention, but adaptation needs when performance deteriorates must still be evaluated.

Silversmith et al.'s human study supports carrying decoding parameters over across days rather than restarting from random or new parameters each time (Silversmith et al., 2021, Nat Biotechnol). This is not evidence prohibiting recalibration. A fixed model that no longer adapts to the patient can likewise impair function.

#### 3.3 Separate Upstream Stabilizers from Downstream Decoders

Let the neural feature on day $d$ be $x_d$, transformed by a stabilizer $T_d$ into a target representation, then passed through a fixed readout $g_{\theta_0}$ to produce the output:

$$
\widehat y_d=g_{\theta_0}(T_d(x_d))
$$

When the upstream mapping can compensate for input changes, the downstream decoder need not be fully retrained. This is a simplified representation of the architecture in Degenhart et al., 2020, Nat Biomed Eng, not a complete reproduction of the original algorithm.

This scheme still requires data to estimate $T_d$. If certain task dimensions have become unobservable, mapping alignment cannot guarantee recovery of information. If the actual output mapping changes after online updating, the whole system cannot be claimed to be completely fixed even if downstream weights are unchanged.

#### 3.4 Retrain Using Data from Actual Operation

For cursor control, part of the motor intent can be estimated retrospectively from the target the user ultimately selected; for text output, linguistic context can be used to estimate a more credible training sequence. Existing self-calibration studies use such data to reduce dedicated training interruptions (Jarosiewicz et al., 2015, Sci Transl Med; Fan et al., 2023, NeurIPS).

Feedback data may, however, contain incorrect targets, language-model miscorrections, or behavior produced by automatic control. Pseudo-labels depend on the initial system still providing sufficiently reliable output, and the distinction between the user's true intent and the system's prediction must be kept in view. Fluent text is not sufficient evidence of user authorization or output correctness.

#### 3.5 Shift from Scheduled Retraining to Evidence-Supported On-Demand Calibration

When the device is performing well, frequent explicit calibration may add unnecessary burden. Monitoring based on changes in signal statistics and functional checks may indicate a need for adaptation, but overall distribution changes alone cannot establish clinical functional failure.

Pun et al. (2024) provide evidence for statistical monitoring of neural activity without intent labels, but prospective independent validation of trigger rules is still needed (Pun et al., 2024, Commun Biol). Changes in monitoring values, actual task decline, device abnormalities, and specific situations requiring recalibration should be distinguished.

## Key Studies and Evidence

### 1. 2026 Systematic Review: How Do Studies Actually Calibrate?

Swanson et al. (2026-06-23) searched MEDLINE, EMBASE, and CINAHL and included 58 original studies of implantable BCI from 2006–2024 involving 39 distinct participants; most studies had very small samples.

| Item | Reported in the original |
| --- | --- |
| Included studies | 58 |
| Distinct subjects across studies | 39 |
| Single-subject studies | 40 (69%) |
| Recalibration before every session | 37 (63.8%) |
| Of those 37, scheduled by protocol rather than explicitly due to performance decline | 31 |
| Recalibration time not reported | 35 (60.3%) |
| Manual recalibration by researchers/technicians | 51 (87.9%) |
| Semi-automatic process that user or caregiver could initiate | 2 (3.4%) |
| Automatic recalibration | 5 (8.6%) |

(Swanson et al., 2026, J Neural Eng, §3.2, 3.6)

Thirty-nine studies used penetrating arrays and 19 used ECoG. The review observed overall that ECoG studies reported lower calibration frequency, but tasks, patients, protocols, algorithms, and reporting methods differ, so an independent causal effect of electrode type cannot be determined. Nor is 37/58 a probability that patients need daily calibration, because the denominator is study reports with overlapping subjects. The proportion of studies not reporting duration indicates that current literature is insufficient for a general time-cost estimate.

Verified against the official PubMed bibliographic record and publisher Results sections; appendices, counts for all studies, and quality ratings were not independently re-checked. This node uses the original counts without separately pooling calibration intervals or effect sizes. The review's search cutoff does not include all new 2025–2026 studies.

### 2. Human Self-Calibrating Cursor: Using Data from Normal Input Tasks

Jarosiewicz et al. (2015) combined three software measures in people with tetraplegia: tracking neural statistics from data during user pauses, correcting velocity bias in real time, and inferring motor intent from actually selected targets to update the decoder.

Participants were able to perform self-paced click typing across approximately 2-hour use periods on multiple days without repeatedly stopping for explicit calibration. When these self-calibration measures were turned off, control declined over a comparable time scale; after restoring them, the study also observed a recovery of typing ability.

(Jarosiewicz et al., 2015, Sci Transl Med)

This provides a direct human online comparison supporting the use of data from ordinary use to maintain a specific cursor control. Because multiple measures were toggled together, the individual contribution of each component cannot be estimated independently. Reduced technical assistance in a research setting also does not prove that all preparation tasks in the home were performed independently by the patient. This round verified the PubMed abstract and PMC Discussion, not item-by-item comparisons across all sessions.

### 3. Human Click Decoding: Carrying Over the Previous Model and Automatically Forming Labels

A later Jarosiewicz et al. study extended retrospective supervision to click decoding. One participant with ALS typed freely on a virtual keyboard across 11 research sessions spanning 29 days. Prescribed-target initial training was performed on the first day; later models were recalibrated using the preceding 20–60 minutes of typing data without further prescribed-target tasks.

(Jarosiewicz et al., 2016, J Physiol Paris)

This result shows that "no daily explicit calibration" can coexist with "model updated each day using new data from ordinary use." The paper did not complete a full multi-session comparison with click self-calibration turned off for this subject; the relevant mechanism also relies on offline reconstruction analysis. The volume/issue is dated November 2016 and the official online date is 2017-03-08; this node follows the volume/issue year. Verified PubMed bibliographic record and PMC Results and Discussion.

### 4. Training on Historical Data: Preparing for Recording Changes That Have Not Yet Occurred

Sussillo et al. (2016) trained a recurrent neural network on diverse neural data from months of prior recordings plus simulated perturbations. In an online BCI model for non-human primates, this decoder withstood certain changes that caused the compared Kalman filter to lose control capability.

(Sussillo et al., 2016, Nat Commun)

The study supports the engineering value of accumulating historical data: avoiding training only on the most recent small data set may improve robustness to specific future perturbations. It is, however, an animal study, and the perturbations used in training do not necessarily match real long-term changes; patient daily calibration time and independent use were not directly evaluated. Verified publisher bibliographic record, PubMed, and PMC abstracts.

### 5. Latent-Space Alignment: No Target-Intent Labels Does Not Mean No Updating

Degenhart et al. (2020) tested a low-dimensional neural-space stabilizer in two rhesus monkeys. During online control tasks simulating several severe recording changes, the system automatically updated the stabilizer while keeping the downstream velocity decoder fixed; cursor control was recovered and maintained across multi-day conditions.

(Degenhart et al., 2020, Nat Biomed Eng)

This is direct animal evidence for reducing explicit intent labeling. New recording data are still required to compute the stabilizing mapping, so the scheme cannot be described as requiring no adaptation at all. The original study targeted a specific cursor task and induced perturbations, and did not demonstrate operation in complex clinical tasks or under severe loss of neural information. Verified publisher and PMC abstracts, methods, and discussion excerpts.

### 6. Human ECoG: Preserving Closed-Loop Learning Outcomes

Silversmith et al. (2021) carried over closed-loop adaptation parameters across days in a 128-channel chronic ECoG system in one participant with paralysis, producing a more stable control-learning process than daily re-initialization.

(Silversmith et al., 2021, Nat Biotechnol)

This result suggests that, under certain conditions, reducing repeated relearning of the task mapping may matter as much as reducing machine retraining. However, the study cannot prove that all users and recording systems should retain the original model. Model updating, patient learning, and actual task performance need to be evaluated separately. Verified official abstract and bibliographic record.

### 7. Human Handwriting BCI: 403-Day Span of Background Pseudo-Label Updating

Fan et al. (2023) used Continual Online Recalibration with Pseudo-labels (CORP) in an intracortical handwriting BCI in one clinical-trial participant. A language model inferred corrected text, and these sequences were used to update the neural decoder.

| Observation | Reported in the original |
| --- | --- |
| Observation span | 403 days |
| Usage frequency | Approximately one research session per month |
| Average sentences per session | 58.3 |
| Decoding accuracy (author-reported mean ± SD) | 93.84% ± 2.28 |

(Fan et al., 2023, NeurIPS)

This is direct human evidence that continuous model updating reduces explicit training, but 403 days does not mean daily continuous use, and monthly sessions cannot represent all-day home communication. It is a single case, and text produced by language-model correction is not ground truth for user intent; evaluation of miscorrections and user confirmation is especially important for names, rare words, technical terms, and major decisions.

This round verified the official conference-version PubMed abstract and Discussion excerpts returned by PMC; direct PMC access was verification-restricted, so complete accuracy-calculation details, all comparison baselines, and supplementary materials were not re-checked. The 93.84% figure is therefore not written as free-conversation word accuracy or clinical intent-confirmation success rate. The peer-reviewed conference paper is used rather than counting the 2023 preprint as a separate study.

### 8. Human ECoG: Low-Frequency Calibration Still Needs to Target Precision Requirements

Natraj et al. (2025) built a movement-decoding mapping that generalizes across days using multi-day data sampling in two participants with post-pontine-stroke motor impairment. Their results for precise control of a robotic arm showed that performance of a fixed model could still decline after approximately 35 days of stable performance; after collecting approximately 8 minutes of retraining data, success rate in a specific manipulation experiment returned to 100%.

(Natraj et al., 2025, Cell, Fig. 7 and Discussion)

Here, 8 minutes is the duration of data used for the model update, not a complete recalibration workflow or an upper limit for every patient. The 100% is an observation in specific participants and that task, not all daily fine-motor operations. The study indicates that low burden does not mean never recalibrating, and that high-precision activities require more direct functional validation than simple action classification. Participant B1 overlaps with the Silversmith study and cannot be counted as an independent validating patient. Verified official 2025 PMC Fig. 7 and Discussion.

### 9. Reducing Unnecessary Retraining via Unlabeled Signal Monitoring

Pun et al. (2024) analyzed fixed-decoder control data from two BrainGate2 participants over spans of 142 days and 28 days. Correlation coefficients between the MINDFUL statistical distance and changes in closed-loop control were 0.93 and 0.72, respectively.

(Pun et al., 2024, Commun Biol)

This supports inferring functional instability from unlabeled neural data. It is not a validated trigger that can automatically decide all recalibration time points. The original system already applied mean correction, and the monitoring index targeted residual statistical changes; correlation alone cannot determine false positives, false negatives, or thresholds across different tasks. This round verified the official abstract, Introduction, and Discussion.

### 10. Signal Feature Changes and Long-Term Information Retention: Context for Calibration Design

Hahn et al. (2026) performed a uniform offline decoding comparison on BrainGate multi-year data from 9 participants, 14 arrays, and 729 control sessions, finding that spike-band power on average had better decoding information performance than threshold-crossing rates; some arrays with low spike-detection rates still contained usable task information.

(Hahn et al., 2026, Nat Med)

This supports choosing features by task-relevant information rather than deciding whether to recalibrate solely by the count of clean spikes. However, uniform offline fitting is not a trial of a fixed decoder used independently over many years, and provides no clinical calibration duration or actual personnel burden. Verified official abstract and publisher-indexed Results text; direct full-text opening was restricted.

## Current Best-Supported Answer

1. **Distinguish actual calibration need from research convention.** The systematic review shows daily calibration is sometimes required by trial protocol and cannot be assumed necessary for patient use.
2. **Reducing explicit data collection, model update frequency, and human support are distinct goals.** Background adaptation can reduce explicit tasks but still requires data; a fixed model may also require quality checks.
3. **Prioritize validating robust features, multi-day historical training, and learnable stable mappings.** Where information is available, alignment, moderate updating, and user learning can jointly reduce burden.
4. **Using normal-operation data and pseudo-labels can support self-calibration.** Erroneous labels and unintended outputs must be prevented from being repeatedly reinforced, and model predictions must not be treated as ground truth for user intent.
5. **On-demand short calibration is a reasonable research direction, but trigger rules require prospective validation.** Functional reliability, safety, and actual user independence should be evaluated alongside calibration time.

Based on Swanson et al., 2026, J Neural Eng; Jarosiewicz et al., 2015, Sci Transl Med; Fan et al., 2023, NeurIPS; Natraj et al., 2025, Cell; Pun et al., 2024, Commun Biol.

### How Should Long-Term Calibration Burden Be Quantified?

The table below is a review framework proposed by this node based on the above studies, not a validated unified acceptance criterion.

| Dimension | Information to report |
| --- | --- |
| Initial investment | Initial training duration, valid labels, patient practice, support staff |
| Routine preparation | Time from power-on to usability, quality checks, failed preparation, manual steps |
| Explicit recalibration | Trigger reason, frequency, duration per instance, actual acquisition and waiting |
| Background adaptation | Data used, update frequency, algorithm execution, failure and rollback records |
| Functional continuity | Calibration interruptions, unavailability time, recovery success, independent tasks after retraining |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] | Misoperations, rejections, accuracy, task time, abnormalities and safety events |
| User and caregiver | Subjective burden, active assistance, whether on-site technicians are required |
| Long-term observation | Actual days and hours of use, intervals, device and patient status, reasons for withdrawal |

For example, within a defined observation period, if the unavailability intervals caused by each dedicated calibration are $C_k$ and actual normal use time is $U$, one may report:

$$
B_{\mathrm{explicit}}=\sum_k C_k,\qquad
R_{\mathrm{interrupt}}=\frac{\sum_k C_k}{U+\sum_k C_k}
$$

Overlapping unavailability intervals should be merged, and it should be stated whether initial calibration, failure recovery, and other waiting are included. $R_{\mathrm{interrupt}}$ represents only the interruption fraction within the defined use and explicit-calibration time, not the total medical or caregiving burden. If the device is unused for long periods or valid use duration is unrecorded, the ratio should not be compared directly. User active time, caregiver time, and technician time should be measured separately; parallel inputs from different personnel must not be interpreted directly as patient waiting time.

First-use success rate, proportion reaching functional goals, and reasons for actual non-use should also be reported. For adaptation algorithms, independent evaluation data and versions should be specified in advance so that future labels do not participate in model selection. Comparisons may use frozen models, automatic adaptation, and explicit retraining under an equal data budget; control error increases must not be ignored in order to demonstrate calibration-free operation.

For continual-learning systems, at a minimum the basis for updating, model versions, and post-update task performance must be logged, and it must be verified whether acceptable function or a justified safe state can be maintained under insufficient data quality, erroneous labels, or anomalous changes. This is a risk-management and engineering-review recommendation, not an existing generally validated clinical automatic-update procedure. Necessary clinical device adjustments should be performed by a professional team, with alternative communication and assistive capabilities preserved for the patient.

## Evidence Quality and Inference Boundaries

- The Swanson systematic review reports study-level calibration practices, with few independent patients and overlapping papers; many studies did not state calibration duration. Appendices and all bias assessments were not re-checked, so a unified adaptation cycle or independent effect of electrode type cannot be established.
- The two Jarosiewicz studies provide human online self-calibration evidence, but multiple measures were used together, and specific cases, tasks, and research support settings are limited.
- Sussillo and Degenhart are animal online studies; induced perturbations are not equivalent to real disease, device, and neural-information loss.
- Silversmith and Natraj have overlapping patients; precise-manipulation results cannot serve as calibration-free proof for all tasks.
- Fan is a peer-reviewed conference paper and a single case with intermittent use over a 403-day span; only the abstract and related discussion excerpts were obtained, without re-checking complete metric definitions or code.
- Pun is a correlational observation and Hahn a retrospective offline decoding analysis; neither directly establishes prospective calibration decision criteria.
- This round used targeted searching, verified 2026-12-08; it did not systematically evaluate non-invasive devices, all speech-decoding architectures, regulatory clauses on software changes, or long-term home personnel costs. Raw data or algorithm code were not independently re-analyzed.

## Unresolved Questions

- How can explicit calibration time, background updates, and user/caregiver effort be reported uniformly in real home environments?
- Which tasks and neural features support relatively long-term fixed decoding, and which require continuous updating?
- How can erroneous pseudo-labels be identified so that automatic updating does not gradually impair the user's autonomous control?
- Can monitoring indicators prospectively identify genuine functional decline requiring recalibration while reducing unnecessary interruptions?
- How can functional continuity and appropriate handoff be verified when recalibration fails, a device malfunctions, or the disease course changes?

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Swanson et al., 2026, J Neural Eng) | Swanson E, Dohle E, Bashford L, et al. Recalibration of implantable brain–computer interfaces to enable long-term independent use–a systematic review | Journal of Neural Engineering 23(3), 031004; 2026-06-23 | https://doi.org/10.1088/1741-2552/ae7694 | Systematic review | Official PubMed record, publisher §3.2, 3.4–3.8, 4.4; study-level denominators and reporting gaps |
| (Jarosiewicz et al., 2015, Sci Transl Med) | Jarosiewicz B, Sarma AA, Bacher D, et al. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface | Science Translational Medicine 7(313), 313ra179 | https://doi.org/10.1126/scitranslmed.aac7328 | Human online BCI study | PubMed abstract and PMC Discussion; self-paced typing and self-calibration on/off comparison |
| (Jarosiewicz et al., 2016, J Physiol Paris) | Jarosiewicz B, Sarma AA, Saab J, et al. Retrospectively supervised click decoder calibration for self-calibrating point-and-click brain-computer interfaces | Journal of Physiology-Paris 110(4 Pt A), 382–391; online 2017-03-08 | https://doi.org/10.1016/j.jphysparis.2017.03.001 | Human single-case longitudinal study | PubMed abstract, PMC Results and Discussion; 11 sessions over 29 days, updating from prior typing data after initial explicit training |
| (Sussillo et al., 2016, Nat Commun) | Sussillo D, Stavisky SD, Kao JC, Ryu SI, Shenoy KV. Making brain–machine interfaces robust to future neural variability | Nature Communications 7, 13749 | https://doi.org/10.1038/ncomms13749 | Non-human primate online BCI study | Publisher bibliographic record and PubMed/PMC abstracts; historical data and simulated-perturbation training |
| (Degenhart et al., 2020, Nat Biomed Eng) | Degenhart AD, et al. Stabilization of a brain–computer interface via the alignment of low-dimensional spaces of neural activity | Nature Biomedical Engineering 4, 672–685 | https://doi.org/10.1038/s41551-020-0542-9 | Non-human primate online BCI experiment | Publisher and PMC abstracts, methods, and discussion excerpts; induced recording changes and latent-space adaptation |
| (Silversmith et al., 2021, Nat Biotechnol) | Silversmith DB, Abiri R, Hardy NF, et al. Plug-and-play control of a brain–computer interface through neural map stabilization | Nature Biotechnology 39, 326–335; online 2020-09-07 | https://doi.org/10.1038/s41587-020-0662-5 | Human single-case closed-loop study | Official version abstract; carrying decoding weights across days vs daily re-initialization |
| (Fan et al., 2023, NeurIPS) | Fan C, Hahn N, Kamdar F, et al. Plug-and-Play Stability for Intracortical Brain-Computer Interfaces: A One-Year Demonstration of Seamless Brain-to-Text Communication | Advances in Neural Information Processing Systems 36, 42258–42270; official 2023 conference paper | https://pubmed.ncbi.nlm.nih.gov/38738213/ | Peer-reviewed conference paper; human single case | Official conference-version PubMed abstract and Discussion excerpts returned by PMC search; direct PMC access verification-restricted, not all metric definitions re-checked |
| (Natraj et al., 2025, Cell) | Natraj N, Seko S, Abiri R, et al. Sampling representational plasticity of simple imagined movements across days enables long-term neuroprosthetic control | Cell 188(5), 1208–1225.e32 | https://doi.org/10.1016/j.cell.2025.02.001 | Human ECoG longitudinal and closed-loop study | Official PubMed abstract, PMC main text Fig. 4–5, 7, STAR Methods and Limitations; two participants |
| (Pun et al., 2024, Commun Biol) | Pun TK, Khoshnevis M, Hosman T, et al. Measuring instability in chronic human intracortical neural recordings towards stable, long-term brain-computer interfaces | Communications Biology 7, 1363 | https://doi.org/10.1038/s42003-024-06784-4 | Human longitudinal fixed-decoder analysis | Official abstract, Introduction and Discussion; two participants, correlation rather than prospective threshold validation |
| (Hahn et al., 2026, Nat Med) | Hahn NV, Stein E, BrainGate Consortium, et al. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period | Nature Medicine; officially online 2026-11-26, PMID 43099185 | https://doi.org/10.1038/s41591-026-04530-3 | Human multi-year retrospective analysis | PubMed abstract and publisher-indexed Results, Fig. 1–5 and Discussion; direct publisher page access restricted, supplementary methods not re-checked |
