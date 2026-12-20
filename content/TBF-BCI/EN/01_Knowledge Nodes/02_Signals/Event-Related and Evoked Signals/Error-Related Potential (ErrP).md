---
publish: true
aliases:
  - ErrP
  - Error-related potential
  - Error-related potentials
  - Error-related ERP
title: Error-Related Potential (ErrP)
description: Distinguishes the error-related negativity, positivity, feedback, and interaction error potentials; explains error monitoring, observation and classification boundaries, and evidence for online error correction and adaptation.
created: 2026-12-18T18:02:18.704Z
---

# Error-Related Potential (ErrP)

> **One-sentence definition:** An error-related potential (error-related potential, ErrP) is an event-time-related potential change extracted from EEG when an individual performs an erroneous action, receives feedback that does not match expectations, or observes another person or a machine make an error; in BCI it usually refers to a composite ERP that can represent the user's evaluation of system output, rather than a single component of fixed polarity and fixed latency. (Gehring et al., 1993, Psychol Sci; Ferrez & Millán, 2008, IEEE Trans Biomed Eng; Chavarriaga et al., 2014, Front Neurosci)

## Quick Understanding

When users notice that they pressed the wrong key, or see the computer perform an action inconsistent with their goal, a specific transient change may appear in EEG. Single-trial recognition of these changes can enable the computer to attempt to undo an erroneous command, request confirmation, or adjust its decision strategy. ErrP is an indirect electrophysiological representation of error monitoring and outcome evaluation, not a direct sensor of objective errors; the waveform and recognition results may change when the user is unaware, system feedback is unclear, or other salient events occur. (Chavarriaga et al., 2014, Front Neurosci; Wessel, 2012, Front Hum Neurosci)

## Signal Origins and Generating Mechanisms

### Performance Monitoring and Cognitive Evaluation

Performance monitoring (performance monitoring) involves task goals, expected behavior, actual outcomes, and subsequent adjustment. In choice-reaction tasks, Gehring et al. described a post-error negative potential and its association with error-compensation behavior, and found that emphasis on accuracy versus speed affected the response. This implies that error-related activity is not determined solely by the physical properties of external events. (Gehring et al., 1993, Psychol Sci)

Structures such as the medial frontal cortex and anterior cingulate cortex (anterior cingulate cortex, ACC) are thought to participate in error monitoring. Reinforcement-learning-based theory proposes that the midbrain dopamine system conveys information about the deviation of outcomes from expectations, influencing anterior cingulate-related activity; this is a theoretical model of the error-related negativity, not a dopamine change directly measured by EEG. Actual error monitoring also involves conflict, salience, task control, outcome expectancy, and other processes; scalp negativity cannot uniquely determine neurotransmitter mechanisms or the activity of a particular nucleus. (Holroyd & Coles, 2002, Psychol Rev; Chavarriaga et al., 2014, Front Neurosci)

### Main Types of ErrP

| Type | Typical time alignment | Main meaning and distinctions |
| --- | --- | --- |
| Error-related negativity (error-related negativity, ERN/Ne) | Time of own erroneous response | A rapid negative response, commonly frontocentral; related to action monitoring. |
| Error positivity (error positivity, Pe) | Following one's own erroneous response | A later positive potential, commonly centroparietal; related to subjective error awareness and evaluation. |
| Feedback-related negativity (feedback-related negativity, FRN) | Time of outcome feedback presentation | Sensitive to outcome evaluation and expectancy violation; need not wait for actual movement to occur. |
| Observation ErrP (observation ErrP) | Error events in another person's or an agent's action | Monitors external behavior and depends on the observer's understanding of goals and outcomes. |
| Interaction ErrP (interaction ErrP) | BCI or other system output/feedback | A composite waveform appearing after the user observes the machine execute a command inconsistent with intention. |
| Execution ErrP (execution ErrP) | Anomalous onset or perceptible time during continuous control | Can be elicited by a continuous trajectory, stopping, etc. inconsistent with the operator's command; alignment may be less certain. |

(Chavarriaga et al., 2014, Front Neurosci; Spüler & Niethammer, 2015, Front Hum Neurosci; Wessel, 2012, Front Hum Neurosci)

ErrP is a broad term for the related representations above. ERN, Pe, and FRN are ERP components identified by paradigm and response characteristics; a negative peak after any error feedback cannot be named ERN, nor can every late positive peak automatically be regarded as Pe.

### Objective Errors, Perceived Errors, and Error Awareness

Let $E$ be the system's objective error label, $A$ the user's subjective awareness or evaluation state, and $\mathbf X$ the EEG features. An error detector actually estimates a label or perceptual state from $\mathbf X$; $E$ and $A$ may be inconsistent. For example, when the machine makes an error that the user does not notice, the objective label is erroneous yet a strong ErrP need not be produced; when there is no error but unexpected, rare, or confusing feedback occurs, an ERP resembling target features may still appear.

Wessel's review noted that the relationship between Pe amplitude and error awareness is relatively consistent, whereas findings on whether ERN is modulated by error awareness are inconsistent. Therefore, failure to detect ERN does not constitute sufficient evidence that a user is unconscious, does not understand, or lacks judgment ability; a single ErrP classification result also cannot serve as a consciousness diagnosis. (Wessel, 2012, Front Hum Neurosci)

## Signal Characteristics and Representation

### Amplitude, Time, and Space

The direct observable of ErrP is scalp potential difference, usually expressed in μV. Different experiments may report raw condition averages, difference waveforms (error minus correct), mean amplitude in a specified interval, or peaks. The reference, baseline, component definitions, and event-alignment target must be stated.

| Component or paradigm | Examples of temporal features | Limitations |
| --- | --- | --- |
| Own-error ERN | Negative peak about 50–100 ms after the response | A description in common paradigms, not a fixed timing for feedback-locked responses. |
| Pe | Positive change about 200–500 ms after an erroneous response | Early and late components and task differences may affect its relationship with error awareness. |
| Interaction ErrP | In Ferrez and Millán's study, about 200 ms positive, 250 ms negative, 320 ms positive, and 450 ms broader negative changes after feedback | Component time course under specific discrete interaction conditions; not a uniform waveform template for all ErrP. |

(Ferrez & Millán, 2008, IEEE Trans Biomed Eng; Spüler & Niethammer, 2015, Front Hum Neurosci; Wessel, 2012, Front Hum Neurosci; Xavier Fidêncio et al., 2022, Front Hum Neurosci)

Frontocentral sites such as FCz and Cz are commonly used to observe interaction ErrP, and Pe may show a more posterior topography. The locations of maximum response vary across paradigms. Scalp distribution is a sensor-space representation shaped by volume conduction and referencing; ACC or other brain regions cannot be directly identified as the sole source.

### Time-Domain Differences and Feature Extraction

Let $v_{k,i}(t)$ be the event-aligned voltage of the $i$th event at channel $k$, and $B$ a specified prestimulus reference window; then

$$
x_{k,i}(t)=v_{k,i}(t)-\frac{1}{|B|}\int_Bv_{k,i}(u)du.
$$

Average separately under error and correct conditions to obtain $\bar x_{k,E}$ and $\bar x_{k,C}$; the difference waveform is

$$
d_k(t)=\bar x_{k,E}(t)-\bar x_{k,C}(t).
$$

$d_k$ has the same units as raw voltage. This is a condition-comparison representation, not an independent physiological component actually present in every error. The difference may simultaneously contain error evaluation, stimulus appearance, rarity, and attentional changes. If error and correct feedback differ in color, shape, or movement trajectory, additional control is needed to distinguish cognitive monitoring from physical stimulus differences.

For a specified interval $W$, $A_k=|W|^{-1}\int_W x_{k,i}(t)dt$ can be computed; multichannel time-domain samples, segment means, spatial filters, and spectral features may also be used. Spüler and Niethammer found in continuous game feedback that waveforms and spectra differed between two types of error, with their analysis mainly involving δ (1–4 Hz) and θ (5–7 Hz) activity. These are spectral results in a specific task; they do not mean ErrP can be defined directly by fixed low-frequency power. (Spüler & Niethammer, 2015, Front Hum Neurosci)

### Event Alignment and Latency

Discrete feedback timestamps are relatively clear; deviations during continuous control may accumulate gradually, and the anomaly onset recorded by the system need not equal the moment the user perceives an error. If the true cognitive response has a different delay relative to system events on each trial, the averaged waveform may weaken or broaden. Therefore, a weak averaged response under continuous conditions cannot automatically be interpreted as absence of error-monitoring processes.

System command time, onset of execution anomaly, actual visible feedback time, auxiliary indicators of user awareness (if measurable), detector output, and error-correction execution time should be recorded separately. Differences among these time points determine the interpretation of physiological latency, algorithm latency, and application feedback delay.

## Observation Conditions and Interfering Factors

| Factor | Effect on the signal and recognition |
| --- | --- |
| Error probability and outcome expectancy | Alter error salience and responses; artificially high error rates during training do not necessarily represent actual use. |
| Attention, fatigue, and task engagement | Affect true error-monitoring activity; they are not merely recording noise. |
| Feedback format and stimulus differences | Visual, auditory, or movement properties of correct and incorrect feedback may differ, producing other ERPs. |
| User's actual movements and error-correction responses | Movement-related potentials, EMG, and electrooculographic signals may co-occur with error conditions. |
| Event timestamps and perceptual delays | Cause alignment jitter and waveform overlap; continuous errors require particular care. |
| Filtering, reference, and baseline | Alter low-frequency responses, polarity, and latency; noncausal preprocessing may overestimate offline performance. |
| Class proportions and changes across time periods | Error-class samples are fewer, and classification thresholds and probability calibration can fail. |
| Repeated errors and machine learning | Users may adapt to feedback and alter expectations, making the training distribution inconsistent with the closed-loop deployment distribution. |

(Chavarriaga et al., 2014, Front Neurosci; Spüler & Niethammer, 2015, Front Hum Neurosci; Lopes-Dias et al., 2019, Sci Rep)

The task, error-generation mechanism, objective labels, how subjective error judgments were obtained, stimulus proportions, sampling, reference, analysis window, trial rejection, and independent test splits should be reported. For repeated sessions, test data must be independent of calibration and threshold selection. Randomly injecting errors into the system can control objective error timing, but may also make users' expectations and error frequency differ from natural BCI operation.

## Relationship to Brain–Computer Interfaces

### As an Auxiliary Feedback Input Rather Than a Primary Command Signal

ErrP is usually used jointly with a primary BCI that generates the original command: the primary decoder selects a target, the system outputs observable feedback, and the ErrP decoder estimates whether the user considers the output erroneous. Subsequent actions may include undo, re-selection, request confirmation, rejection, or strategy updating. ErrP alone usually does not provide the identity of the correct candidate; detecting an error does not mean knowing which target the user really intended to choose. (Chavarriaga et al., 2014, Front Neurosci)

Such mechanisms may belong to passive BCI (passive BCI) or hybrid BCI. Users need not actively learn to produce a specific waveform, but still need to understand the task and invest sufficient attention. Passive describes the mode of signal acquisition and does not imply that the user is not actively engaged in the interaction.

### Binary Classification Performance and Actual Error-Correction Benefit

Define $TP,FP,TN,FN$ as the counts of true positives, false positives, true negatives, and false negatives, respectively, with the error class as positive:

$$
TPR=\frac{TP}{TP+FN},\quad TNR=\frac{TN}{TN+FP},
\quad BA=\frac{TPR+TNR}{2}.
$$

$BA$ is balanced accuracy (balanced accuracy). If the actual error prior is $\pi=P(E)$, the same TPR and TNR can correspond to different positive predictive values:

$$
PPV=\frac{\pi\,TPR}{\pi\,TPR+(1-\pi)(1-TNR)}.
$$

The above relationships follow from the definition of conditional probability, and the metrics are dimensionless proportions. Example (not experimental data): if the error rate is 10%, TPR 80%, and TNR 90%, then $PPV=0.08/(0.08+0.09)\approx47.1\%$. Even with balanced accuracy of 85%, more than half of events detected as errors may still be false positives.

Consider a simplified automatic-undo rule: the cost of undoing a correct command is $C_{\mathrm{FP}}>0$, and the benefit of successfully undoing an error relative to taking no action is $B_{\mathrm{TP}}>0$. Ignoring confirmation time, retries, and other consequences, the expected net benefit per selection is

$$
U=\pi\,TPR\,B_{\mathrm{TP}}-(1-\pi)(1-TNR)C_{\mathrm{FP}}.
$$

This is a decision-analysis example based on explicit assumptions, not measured performance of any published system. Actual deployment must account for whether undo is reversible, error-correction success rate, task safety, and time costs. High detector accuracy alone does not guarantee positive system benefit.

### Synchronous and Asynchronous Online Detection

Synchronous mode can extract a fixed time window after known feedback; asynchronous mode analyzes EEG continuously in a sliding manner and must handle the no-error state. Asynchronous evaluation should specify the detection window, event-matching rules, permitted lead/lag time, merging of repeated detections, and false-trigger statistics. The false-positive rate per analysis window is not equal to false alarms per minute, because adjacent windows often overlap and detection results are correlated.

The simulated BCI study by Ferrez and Millán in 2008 reported single-trial recognition rates of 83.5% for correct feedback and 79.2% for error feedback, with classifiers built using data from at most three months before testing. This result supports cross-time recognition in their discrete-feedback task, not continuous asynchronous false-trigger performance. (Ferrez & Millán, 2008, IEEE Trans Biomed Eng)

In the 2019 study by Lopes-Dias et al., 15 participants used the right hand to continuously control a robotic arm; online asynchronous detection achieved mean TPR of 70% and TNR of 86.8%, and control of the robotic arm could be restored to the user after error detection. This is a real online error-correction component, but primary control came from manual hand operation, not entirely from neural signals, and it was not a rehabilitation efficacy study in paralyzed patients. (Lopes-Dias et al., 2019, Sci Rep)

### Adaptation and Reinforcement Learning

ErrP can also serve as a noisy evaluation signal for agent actions, providing feedback for adaptive control or reinforcement learning (reinforcement learning, RL). If detected ErrP is taken to mean negative feedback, one must consider that user evaluation does not necessarily equal objective reward, detection noise may cause incorrect updates, and the probability of evaluation may differ across actions. Neural-feedback classification, behavioral improvement of the learning algorithm, and gains relative to a no-ErrP control should be tested separately; theoretical reward-prediction-error mechanisms cannot be equated with directly obtaining a true RL reward variable. (Holroyd & Coles, 2002, Psychol Rev; Xavier Fidêncio et al., 2022, Front Hum Neurosci)

Spüler et al. studied online ErrP error correction in a P300 BCI with healthy participants and people with severe motor impairment, supporting the possibility of performance improvement in specific applications. This does not guarantee that all ErrP systems can increase net speed, much less prove that error detection has become a universally applicable autonomous safety mechanism. (Spüler et al., 2012, Clin Neurophysiol)

## Key Studies and Evidence

| Study | Participants and conditions | Main results and boundaries |
| --- | --- | --- |
| (Gehring et al., 1993, Psychol Sci) | Human choice reactions and varying speed–accuracy requirements | Classic evidence on ERN and behavioral monitoring, not a machine-interaction experiment. |
| (Holroyd & Coles, 2002, Psychol Rev) | Theoretical synthesis of error monitoring and reinforcement learning | Proposed the dopamine–anterior cingulate model; not direct measurement of neurotransmitters. |
| (Ferrez & Millán, 2008, IEEE Trans Biomed Eng) | Simulated BCI, discrete correct/error feedback, cross-time classification | Recognition rates of 83.5% and 79.2% for the two classes; not continuous asynchronous control. |
| (Wessel, 2012, Front Hum Neurosci) | Review of ERN, Pe, and error awareness | Relationship of ERN with awareness is inconsistent, whereas that of Pe is relatively consistent; cannot be used for individual consciousness diagnosis. |
| (Spüler et al., 2012, Clin Neurophysiol) | P300 BCI in healthy people and people with severe motor impairment | Online error feedback used to improve performance; specific gains depend on system and task. |
| (Spüler & Niethammer, 2015, Front Hum Neurosci) | Continuous video-game feedback, two error conditions | Error type can alter waveform, time course, and spectrum. |
| (Lopes-Dias et al., 2019, Sci Rep) | 15 people manually controlling a robot, online asynchronous ErrP | Mean TPR 70%, TNR 86.8%; not full neural control or validation of clinical efficacy. |

## Applicability Limits and Boundaries of Interpretation

- ErrP is a multicomponent, task-related potential, not a universal objective error sensor, nor can it alone measure error awareness.
- ERN, FRN, Pe, and interaction ErrP differ in time reference and physiological interpretation and cannot directly share a fixed template.
- Error differences may arise from outcome salience, physical feedback, or accompanying movements; the target brain source requires independent verification.
- Error-class recognition rate is not positive predictive value, offline window classification is not continuous false-alarm rate, and classification accuracy is not net error-correction benefit.
- BCI-assisted error correction, agent learning, and patient functional benefit are different levels of validation; failure to detect an error-related potential also cannot be used to infer that a patient lacks intention or understanding.

(Chavarriaga et al., 2014, Front Neurosci; Wessel, 2012, Front Hum Neurosci; Lopes-Dias et al., 2019, Sci Rep)

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/permanent link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Gehring et al., 1993, Psychol Sci | Gehring, Goss, Coles, Meyer, and Donchin (1993). A Neural System for Error Detection and Compensation. | Psychol Sci 4:385–390 | https://doi.org/10.1111/j.1467-9280.1993.tb00586.x | Original research | Publisher and society abstracts; error monitoring and speed–accuracy requirements. |
| Holroyd & Coles, 2002, Psychol Rev | Holroyd & Coles (2002). The neural basis of human error processing: reinforcement learning, dopamine, and the error-related negativity. | Psychol Rev 109:679–709 | https://pubmed.ncbi.nlm.nih.gov/12374324/ | Theoretical research | PubMed abstract; dopamine and ACC error-monitoring model, not evidence of a confirmed mechanism. |
| Ferrez & Millán, 2008, IEEE Trans Biomed Eng | Ferrez & Millán (2008). Error-related EEG potentials generated during simulated brain-computer interaction. | IEEE Trans Biomed Eng 55:923–929 | https://doi.org/10.1109/TBME.2007.908083 | Original research | PubMed abstract actually accessed; classification rates and time span; waveform time courses checked against excerpts from the full text of subsequent research. |
| Chavarriaga et al., 2014, Front Neurosci | Chavarriaga, Sobolewski, and Millán (2014). Errare machinale est: the use of error-related potentials in brain-machine interfaces. | Front Neurosci 8:208 | https://doi.org/10.3389/fnins.2014.00208 | Review | Journal full-text sections on neural mechanisms, hybrid BCIs, and error-correction applications actually accessed. |
| Wessel, 2012, Front Hum Neurosci | Wessel (2012). Error awareness and the error-related negativity: evaluating the first decade of evidence. | Front Hum Neurosci 6:88 | https://doi.org/10.3389/fnhum.2012.00088 | Review | PubMed abstract and journal full-text indexed excerpts; differing evidence on error awareness for ERN and Pe. |
| Spüler & Niethammer, 2015, Front Hum Neurosci | Spüler & Niethammer (2015). Error-related potentials during continuous feedback: using EEG to detect errors of different type and severity. | Front Hum Neurosci 9:155 | https://doi.org/10.3389/fnhum.2015.00155 | Original research | Journal full-text indexed excerpts; continuous feedback, two error types, spectra, and time courses of ERN and interaction ErrP. |
| Xavier Fidêncio et al., 2022, Front Hum Neurosci | Xavier Fidêncio et al. (2022). Error-Related Potentials in Reinforcement Learning-Based Brain-Machine Interfaces. | Front Hum Neurosci 16:806517 | https://doi.org/10.3389/fnhum.2022.806517 | Review | Journal full text and paradigm comparison table actually accessed; Pe timing, ErrP types, and reinforcement-learning applications. |
| Lopes-Dias et al., 2019, Sci Rep | Lopes-Dias, Sburlea, and Müller-Putz (2019). Online asynchronous decoding of error-related potentials during the continuous control of a robot. | Sci Rep 9 | https://doi.org/10.1038/s41598-019-54109-x | Original research | Complete abstract from the institutional publication record, PubMed and journal indexes; 15 people, TPR/TNR, and restoration of control; full-text entry was restricted. |
| Spüler et al., 2012, Clin Neurophysiol | Spüler et al. (2012). Online use of error-related potentials in healthy users and people with severe motor impairment increases performance of a P300-BCI. | Clin Neurophysiol | https://pubmed.ncbi.nlm.nih.gov/22244309/ | Original research | PubMed bibliographic record and results discussion in Chavarriaga's review; original full text was not obtained, and performance data were not added. |
