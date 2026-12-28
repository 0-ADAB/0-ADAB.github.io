---
publish: true
aliases:
  - Motor Attempt Paradigm
  - Motor attempt paradigm
  - Attempted movement paradigm
title: Attempted Movement Paradigm
description: By asking participants to actually attempt to produce voluntary movements, recording and decoding neural activity associated with movement attempts, for use in movement intention detection, assistive control, and closed-loop motor rehabilitation.
created: 2026-12-18T18:31:33.229Z
---

# Attempted Movement Paradigm

> **In one sentence:** The attempted movement paradigm records and decodes movement-related neural activity by asking participants to actively attempt to produce a specified action, for use in movement intention detection, assistive control, and closed-loop rehabilitation research. (Ofner et al., 2019, Sci Rep; Foldes et al., 2017, J Neurophysiol)

## Quick Understanding

The attempted movement paradigm (motor attempt paradigm / attempted movement paradigm) is an experimental and brain–computer interface (BCI) task design that asks participants to actively attempt to execute a specified movement and acquires neural signals during movement preparation, attempt, and termination. For participants with motor impairments, whether a visible movement can be formed is not a necessary condition for completing the attempt task; actual movement, residual muscle activity, and their absence all need to be recorded separately. This paradigm can be used to identify attempt versus rest states, to discriminate different attempted actions, and to establish a closed-loop control relationship between neural activity and external assistive devices. (Foldes et al., 2017, J Neurophysiol; Ofner et al., 2019, Sci Rep; López-Larraz et al., 2025, J Neuroeng Rehabil)

## Method Objectives and Applicability

This node discusses task instructions, experimental design, observable signals, and decoding and validation methods; it does not treat movement attempt as a standalone EEG waveform, nor does it require the use of scalp electroencephalography (EEG) or any particular decoder. Electromyography (EMG) and kinematic recordings can be used for task verification or as hybrid-interface inputs, but EMG decoding itself must not be regarded as pure brain-signal decoding.

### Inputs, Outputs, and Task Configuration

- Inputs: time-stamped task instructions and neural signals; EMG, electrooculography (EOG), acceleration, video, or joint kinematics acquired synchronously according to research objectives.
- Outputs: attempt/rest classes, specific action categories or continuous control quantities, and model confidence; for closed-loop experiments, also device commands and actual feedback records.
- Participant information: etiology, lesion location and extent, time since onset, residual voluntary movement, sensory function, selected limb, medication, fatigue, and other information affecting task implementation. Clinical scales should state their version and scoring criteria.
- Task actions: for example, attempting to open the hand, grasp, rotate the forearm, or move the foot. Selection should consider the participant's actual motor ability, research objectives, and the range of device feedback.

### Boundaries with Adjacent Movement Tasks

| Task | Participant instruction and behavior | Experimental recording focus |
| --- | --- | --- |
| Attempted movement (MA) | Actively attempt to produce a specified action in the target limb; failure or only partial completion due to impairment is allowed | Attempt instruction, residual EMG, actual motor ability |
| Motor execution (ME) | Actually complete the specified voluntary action | Measurable movement onset, trajectory, force, or EMG |
| Motor imagery (MI) | Mental simulation of movement without actual execution | Imagery strategy, whether unintended EMG or movement occurs |
| Motor observation (MO/AO) | Observe actions performed by others or in video, without requiring voluntary execution | Visual events, attentional state, presence of imitation or concurrent imagery |
| Passive movement | Limb moved by an external device or another person, without requiring the participant to actively produce the target action | External force, kinematics, sensory feedback, and possible active participation |

MA and ME are not mutually exclusive in all populations: individuals with residual motor function may actually complete the action when attempting. Operational classification should be based on instructions, degree of impairment, and behavioral measurement, not solely on whether EEG power changes occur. The key distinction between MA and MI is whether there is an active attempt to produce the action; the two should not be merged merely because both can occur in the absence of visible movement. (Foldes et al., 2017, J Neurophysiol; Duann & Chiou, 2016, PLoS One; Ofner et al., 2019, Sci Rep)

## Basic Principles

### Sensorimotor Rhythm

The sensorimotor rhythm (SMR) can manifest as power changes in specific frequency bands during active movement tasks. Event-related desynchronization (ERD) and event-related synchronization (ERS) describe changes in oscillatory power relative to a reference state; they differ from phase-locked event-related potentials (ERPs). (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

Foldes et al. used magnetoencephalography (MEG) to study attempted and imagined grasping in participants with chronic cervical spinal cord injury (SCI), analyzing the μ (8–13 Hz) and β (15–30 Hz) rhythms. Participants who could not generate voluntary EMG still showed ERD, but the modulation was reduced during attempted grasping; under the imagery condition the between-group difference did not reach significance. This finding indicates that residual motor function may be related to the manifestation of MA-related rhythms, and one cannot assume that the rhythms of all paralyzed participants are the same as those of healthy participants. (Foldes et al., 2017, J Neurophysiol)

For operational evaluation, the following signed power-change convention may be chosen (defined as the change in power relative to baseline):

$$
D(t,f)=100\frac{P(t,f)-P_{\mathrm{ref}}(f)}{P_{\mathrm{ref}}(f)}
$$

where $P(t,f)$ is the power estimate over the task time window and frequency band, and $P_{\mathrm{ref}}(f)>0$ is the power in the reference window of the same band; both must use the same estimation method and units. $D$ is expressed in percent; under this definition negative values correspond to ERD and positive values to ERS. Some literature uses the opposite sign to express ERD percentage, so definitions must be unified before cross-study comparison. This equation is the normalization convention explicitly adopted in this article; it does not represent a uniform classification threshold, nor can single-neuron firing be inferred directly from power changes. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Foldes et al., 2017, J Neurophysiol)

### Movement-Related Cortical Potentials and Low-Frequency Signals

The movement-related cortical potential (MRCP) and related low-frequency time-domain EEG features are another signal representation that can be used for MA decoding. Ofner et al. found in participants with SCI that low-frequency EEG time-domain information could discriminate several different attempted or executed actions, and conducted a single-participant closed-loop validation. Their study also noted that visual cues can produce cue-related responses that mix with the movement preparation potential. Therefore, cue-locked low-frequency changes should not be interpreted as pure movement intention without appropriate controls. (Ofner et al., 2019, Sci Rep)

SMR decoding and low-frequency time-domain decoding target different signal representations. The processing pipeline used for MRCP should not directly apply filters that retain only the μ/β bands. Frequency bands, time windows, baseline, reference electrodes, and spatial processing are all specific implementation parameters, not part of the definition of the attempted movement paradigm itself.

### Invasive Recordings

Movement attempt can also serve as a task condition for intracortical BCIs. Willett et al. fed motor cortex recordings from a participant with hand paralysis after SCI while attempting to write into a recurrent neural network (RNN), converting them to text in real time. Their online raw accuracy was 94.1% at a speed of 90 characters/minute; the offline result using general automatic error correction exceeded 99%. This result applies to that study participant, recording, and decoding configuration, and cannot be taken as expected performance for scalp EEG. (Willett et al., 2021, Nature)

## Implementation Workflow and Key Parameters

The following is an experimental design framework organized on the basis of published studies, not a fixed protocol that has undergone unified clinical validation. (Ofner et al., 2019, Sci Rep; Foldes et al., 2017, J Neurophysiol; López-Larraz et al., 2025, J Neuroeng Rehabil)

### Cued and Self-Paced Tasks

| Design | Basic procedure | Issues to control |
| --- | --- | --- |
| Cued (cue-based) | Rest/preparation → task cue → attempted action → stop/recovery → next trial | Neural responses to the visual or auditory cue itself, mixing of preparation and attempt periods, temporal prediction |
| Self-paced | Continuous recording, with the participant deciding when to attempt; set explicit idle conditions and a separate event-recording method | Uncertainty of onset ground truth when there is no visible movement; false triggers and latency in continuous detection |
| Closed-loop | Attempt → neural signal processing → decoding → external feedback/assistance → next attempt | Sensory input generated by assisted movement, device artifacts, timing of decoder output and feedback |

These design dimensions can be combined, for example cued closed-loop or self-paced closed-loop, and do not constitute mutually exclusive categories. Ofner et al. included cued offline analysis and a self-paced online proof of concept; Ramos-Murguialday et al. linked lesioned-hemisphere SMR modulation to orthosis feedback for rehabilitation research. (Ofner et al., 2019, Sci Rep; Ramos-Murguialday et al., 2013, Ann Neurol)

### Task Instructions and Ground-Truth Annotation

It is recommended to use a reproducible instruction that specifies the concrete action, start and stop conditions, whether residual activity is allowed, and whether maximal effort is required. If healthy controls actually execute the action, it should be labeled ME or recorded faithfully as a successfully executed attempt, and must not be treated as MA fully equivalent to that of individuals without residual function.

For individuals with EMG or movement, independent recordings can help locate the movement moment; for those with no detectable activity, the cue time can only represent the moment at which the attempt was requested to begin, not a confirmed moment of internal intention. Subjective reports in self-paced tasks can aid annotation, but the delay between the report and the event should be preserved, and activity from the report itself should be kept out of the target decoding window.

### Acquisition, Preprocessing, and Decoding

1. Configure synchronized recording and event markers, save raw signals, device feedback, and experimental conditions; check for bad channels, motion artifacts, clock skew, and abnormal trials.
2. Determine preprocessing by signal type: the SMR branch retains the target oscillatory band; the low-frequency time-domain branch retains the slow changes under study and attends to drift. If non-causal processing is used offline, online feasibility should be evaluated separately.
3. Extract power, spatial features, or multichannel time-domain features; state clearly whether neural signals, muscle signals, or a combination of both are used.
4. Fit a classifier on training data and evaluate it on independent data. Binary and multi-action classification require their own labels, class proportions, and baselines.
5. Online systems should additionally define the idle state, output threshold, minimum duration, repeated-trigger limits, and device stop mechanism; save every model decision, actual device action, and failure event.

López-Larraz et al. used EEG spectral power and EMG waveform length as features, employing a linear classifier to discriminate attempt from rest. That study provided an example of evaluating brain, muscle, and combined information separately, but did not establish a uniform feature configuration applicable to all patients. (López-Larraz et al., 2025, J Neuroeng Rehabil)

### Parameter Configuration and Reproducibility Information

| Parameter | What to report | Methodological significance |
| --- | --- | --- |
| Action and baseline | Target limb, attempt method, baseline instruction, number of repetitions | Define the comparison target |
| Event timing | Cue, requested attempt, actual activity, feedback times | Separate stimulus responses, attempts, and sensory feedback |
| Signal acquisition | Modality, channels/electrode positions, reference, sampling rate, units, synchronization | Determine the actual observables |
| Signal processing | Filter range and phase characteristics, artifact handling, feature time window, spatial processing | Interpret model inputs and potential leakage |
| Calibration and testing | Unit of data partitioning, classifier, hyperparameters, whether recalibration was performed | Confirm the applicable scope of performance |
| Control and safety | Decision update cycle, idle threshold, assistive device limits, stop conditions | Determine online behavior and risk |

The table is a recording recommendation for reproducing experiments, not a general numerical standard prescribed by the literature.

## Performance Evaluation and Quality Control

### Performance Metrics

For attempt/rest binary classification, one may report sensitivity $TP/(TP+FN)$, specificity $TN/(TN+FP)$, and balanced accuracy (BA):

$$
BA=\frac{1}{2}\left(\frac{TP}{TP+FN}+\frac{TN}{TN+FP}\right)
$$

where TP is a correctly detected attempt, FN a missed attempt, TN a correctly identified rest, and FP a false trigger during rest; the result is a dimensionless proportion, which becomes a percentage when multiplied by 100. Here the computational definitions of the metrics are given. Continuous self-paced control should additionally report the number of false triggers per unit idle time (e.g., per minute), the latency from an independently annotated event to a valid output (seconds), and the success rate of valid control. When no reliable ground-truth onset is available, latency can only be computed relative to the proxy event actually adopted.

For a balanced and independent $K$-class task, the expected accuracy of uniform random guessing is $1/K$, which is not equal to the statistical significance threshold under finite samples. Permutation tests or appropriate interval estimates should be used according to the actual data structure. If models are trained on adjacent overlapping windows, it is recommended to group by trial, run, or session before partitioning the data, and to determine all data-driven parameters within the training set only, avoiding the placement of near-duplicate segments of the same event into both training and test sets.

## Relationship to Brain–Computer Interfaces

- Functional replacement: attempted actions can be used to generate commands for assistive devices and also for text entry by attempted writing; specific performance should be attributed to the corresponding system. (Ofner et al., 2019, Sci Rep; Willett et al., 2021, Nature)
- Functional restoration: establishing a temporal relationship between attempt-related neural activity and assisted movement or sensory feedback is the design strategy of existing rehabilitation studies. Clinical benefit must be evaluated with controlled studies and independent functional outcomes, not inferred from decoding accuracy alone. (Ramos-Murguialday et al., 2013, Ann Neurol)

## Representative Studies and Reproducibility Information

| Study | Subjects and task | Methods and results | Interpretive boundary |
| --- | --- | --- | --- |
| (Foldes et al., 2017, J Neurophysiol) | 12 individuals with cervical SCI, of whom 7 could produce residual EMG when attempting to grasp and 5 could not; 13 healthy controls recruited | MEG source-space analysis; the no-voluntary-EMG group showed reduced ERD during MA, and the MI between-group difference was not significant | The actual control analysis in Figs. 3/4 used 12 individuals; a mechanistic study, not an online EEG classification trial |
| (Ofner et al., 2019, Sci Rep) | 10 individuals with cervical SCI; hand opening, palmar grasp, lateral grasp, pronation, supination, attempted or executed according to ability | Low-frequency EEG time-domain decoding, peak mean five-class accuracy about 45% versus 20% for uniform guessing; single-participant online hand-opening/palmar-grasp proof of concept 68.4% versus a 50% chance baseline | Five-class and two-class performance are not directly compared; the online result is from a single participant and the offline group included residual movement |
| (López-Larraz et al., 2025, J Neuroeng Rehabil) | 35 participants with severe upper-limb paralysis after chronic stroke, attempt versus rest | Linear classifier evaluating EEG, EMG, and fusion; with lesioned-hemisphere EEG alone about half exceeded the chance level used in that study; combining the two information types improved overall decoding | Offline analysis, not representative of online success; the combined result is not pure EEG performance |
| (Ramos-Murguialday et al., 2013, Ann Neurol) | 32 patients with severe hand weakness after chronic stroke, randomized to real or random feedback, 16 per group | About 17.8±1.4 days of training; real feedback linked lesioned-hemisphere SMR desynchronization to hand/arm orthosis movement, with both groups receiving behavioral physical therapy; reported between-group improvement difference 3.41±0.563 points, p=0.018 (cFMA) | A proof of concept with double-blind sham-feedback control; results correspond to a combined rehabilitation regimen and a specific population, and cannot be attributed to the MA instruction itself |

### Open Data and Reproducibility Access

- Open data: [Ofner et al.'s Zenodo dataset v1](https://doi.org/10.5281/zenodo.2222268), containing recordings from participants with SCI and some online experiment files. The repository release date was 12 December 2018, and the corresponding journal article was published in 2019; the two should be cited separately. This article verified the data-description access point but did not download or run the raw data. (Ofner et al., 2018, Zenodo)

## Applicability Limits and Failure Conditions

- **Uncertain intention ground truth:** When there is no visible movement or detectable EMG, each attempt cannot be confirmed independently from the cue or the decoding result; record subjective compliance and clarify the meaning of labels.
- **Residual muscle activity and compensation:** Residual EMG can have independent decoding value. If the research goal is brain-signal control, EMG/EOG monitoring and control analyses should be reported; if the goal is a hybrid interface, the performance of each signal branch should be reported separately. (López-Larraz et al., 2025, J Neuroeng Rehabil)
- **Heterogeneity of neural representation:** Sensorimotor modulation may vary with injury and residual function; a model trained on healthy individuals cannot be assumed to apply to the target patients without validation. (Foldes et al., 2017, J Neurophysiol)
- **Cue and feedback confounds:** Cue-evoked ERPs, externally assisted movement, and device activity can all alter model inputs; it is recommended to include cue-similar non-attempt conditions and to analyze signals before and after feedback separately. (Ofner et al., 2019, Sci Rep)
- **Online and clinical extrapolation:** Offline accuracy, actual control usability, and rehabilitation outcomes belong to different levels of evidence. Closed-loop rehabilitation and motorized assistive devices require safeguards set by the corresponding research or clinical team.

The existing citations have not established optimal MA parameters that apply uniformly across etiologies, devices, or tasks; this node does not provide unvalidated default clinical thresholds.

## Related Nodes

Related topics (existing knowledge-base filenames and backlinks to be verified): motor imagery paradigm, motor execution and observation paradigm, sensorimotor rhythm, movement-related cortical potential, hybrid brain–computer interface.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | G. Pfurtscheller; F. H. Lopes da Silva. 1999. Event-related EEG/MEG synchronization and desynchronization: basic principles | Clinical Neurophysiology, 110(11), 1842–1857 | [DOI](https://doi.org/10.1016/S1388-2457\(99\)00141-8) | Review; abstract verified | Distinction between ERP and ERD/ERS; does not provide MA clinical performance |
| (Foldes et al., 2017, J Neurophysiol) | S. T. Foldes; D. J. Weber; J. L. Collinger. 2017. Altered modulation of sensorimotor rhythms with chronic paralysis | Journal of Neurophysiology, 118(4), 2412–2420 | [DOI](https://doi.org/10.1152/jn.00878.2016) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5646191/) | Original research; relevant full-text passages verified | Abstract, results Figs. 3–5, discussion; MEG stratified by residual EMG |
| (Ofner et al., 2019, Sci Rep) | P. Ofner et al. 2019. Attempted Arm and Hand Movements can be Decoded from Low-Frequency EEG from Persons with Spinal Cord Injury | Scientific Reports, 9, 7134 | [DOI](https://doi.org/10.1038/s41598-019-43594-9) | Original research; abstract, available original-text excerpts, and author data statement verified | Low-frequency decoding and online proof of concept; full-text access was restricted, so complete filtering and partitioning parameters were not supplemented from it |
| (Ofner et al., 2018, Zenodo) | P. Ofner; A. Schwarz; J. Pereira; D. Wyss; R. Wildburger; G. R. Müller-Putz. 2018. Attempted Arm and Hand Movements can be Decoded from Low-Frequency EEG from Persons with Spinal Cord Injury | Zenodo, v1, 2018-12-12 | [DOI](https://doi.org/10.5281/zenodo.2222268) | Author dataset; repository description verified | Data, online files, and article DOI correspond; not independently reviewed; the journal-year field associated with the page is inconsistent with the actual article year |
| (López-Larraz et al., 2025, J Neuroeng Rehabil) | E. López-Larraz et al. 2025. Uncovering attempted movements of the paralyzed upper limb after stroke through EEG and EMG | Journal of NeuroEngineering and Rehabilitation, 22, 221 | [DOI](https://doi.org/10.1186/s12984-025-01687-9) | Original research; full-text abstract and relevant methods/results passages verified | 35 individuals, attempt/rest, unimodal and fusion decoding |
| (Ramos-Murguialday et al., 2013, Ann Neurol) | A. Ramos-Murguialday et al. 2013. Brain-machine interface in chronic stroke rehabilitation: a controlled study | Annals of Neurology, 74(1), 100–108 | [DOI](https://doi.org/10.1002/ana.23879) · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3700597/) | Randomized sham-feedback controlled original research; relevant full-text passages verified | Abstract, intervention, and discussion; specific clinical outcomes with combined physical therapy |
| (Willett et al., 2021, Nature) | F. R. Willett et al. 2021. High-performance brain-to-text communication via handwriting | Nature, 593, 249–254 | [DOI](https://doi.org/10.1038/s41586-021-03506-2) | Original research; article abstract verified | Single-participant intracortical attempted writing; online and offline error-correction results reported separately |
| (Duann & Chiou, 2016, PLoS One) | J.-R. Duann; J.-C. Chiou. 2016. A Comparison of Independent Event-Related Desynchronization Responses in Motor-Related Brain Areas to Movement Execution, Movement Imagery, and Movement Observation | PLOS ONE, 11(9), e0162546 | [DOI](https://doi.org/10.1371/journal.pone.0162546) | Original research; relevant full-text passages verified | Operational distinction of adjacent tasks; not a patient MA study |
