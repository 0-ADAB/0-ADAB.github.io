---
publish: true
type: method
title: Tactile Stimulus Selection Paradigm
description: By delivering tactile stimulation at different body locations or with different temporal structures, attention-related somatosensory evoked EEG responses are used to identify candidate targets, supporting assistive communication and discrete control.
aliases:
- Tactile stimulus selection paradigm
- Vibrotactile stimulus selection paradigm (vibrotactile implementation)
- Tactile selection paradigm
review_status: needs_review
agent: GPT-6.2
---

# Tactile Stimulus Selection Paradigm

> **One-line introduction:** The tactile stimulus selection paradigm encodes candidate commands as distinguishable tactile stimuli on the body surface and performs brain–computer interface target identification through attention-related somatosensory evoked responses. (Brouwer & van Erp, 2010, Front Neurosci; Müller-Putz et al., 2006, IEEE Trans Neural Syst Rehabil Eng)

## Quick Understanding

Vibrating stimulators (tactors) are placed at the left and right wrists or around the waist and vibrate briefly in a predetermined sequence. The user attends to the stimulator representing the desired command, and the system identifies the attended target from scalp electroencephalography (EEG) corresponding to events of that stimulator. Another implementation delivers periodic tactile stimulation at different frequencies simultaneously and identifies control states through attention-related modulation of steady-state somatosensory evoked responses.

Tactile stimulation itself can produce sensory-related potentials; only when a user task, target mapping, decoding, and independent evaluation are further established does it form a tactile stimulus selection brain–computer interface (BCI). Merely perceiving vibration or the presence of somatosensory evoked potentials cannot be taken as completion of a selection. (Brouwer & van Erp, 2010, Front Neurosci; Müller-Putz et al., 2006, IEEE Trans Neural Syst Rehabil Eng)

## Method Objectives and Applicability Conditions

### Inputs, Outputs, and Necessary Prerequisites

This node focuses on non-invasive EEG-based mechanical vibrotactile selection and discusses the sequential tactile ERP branch as well as the steady-state somatosensory evoked potential branch; it does not place all electrical stimulation, tactile feedback devices, or clinical somatosensory evoked potential examinations within the same paradigm. If cutaneous electrical stimulation or other physical stimulation is used, its sensory mechanism and device safety must be justified separately.

| Component | Content |
| --- | --- |
| Stimulus input | Stimulator location, actual mechanical output, event timing, frequency or sequence, candidate mapping |
| Participant task | Attend to a designated body location or stimulus type, count as instructed or maintain attention |
| Neural input | EEG, true stimulus onset times or modulation reference; synchronize EOG, EMG, accelerometry, and feedback as needed |
| Calibration | Independent task recordings under known targets or known answers |
| Output | Attended-target scores, candidate classes, yes/no or control commands; reject output as needed |
| Prerequisites for use | Stimuli can be perceived, targets can be distinguished, attention and task understanding are adequate; neural classification and interaction require independent validation |

For people with limited vision or eye movement, tactile stimulation is a studied alternative modality; practical use still depends on sensory function, disease site, cognitive state, and burden. The absence of visual stimulation does not imply that other sensory or peripheral functions are entirely unnecessary. (Brouwer & van Erp, 2010, Front Neurosci; Guger et al., 2017, Front Neurosci)

### Distinctions from Adjacent Methods

| Method | Basis for distinction |
| --- | --- |
| Tactile stimulus selection | Selection is inferred from tactile events or periodic responses of the attended target |
| P300 stimulus selection | Selection is made using target-related ERPs, which may include a tactile branch |
| Somatosensory evoked potential measurement (SEP) | Evaluates stimulus-related neural responses; does not necessarily require voluntary selection |
| Tactile feedback | Touch provides the user with decoding results or assistive movement information; it is not necessarily the decoded stimulus |
| Attempted movement/motor imagery | Mainly relies on movement-related task activity; even with tactile feedback it does not automatically become tactile selection |

Sensory input in tactile BCI depends on peripheral somatosensory conduction; loss of muscle strength and loss of tactile perception in patients are not the same condition. The same usability assumptions cannot be directly applied across different etiologies.

## Basic Principles

### Mechanical Stimulation, Somatosensory Conduction, and Spatial Attention

Mechanical vibration activates somatosensory afferents through mechanical action on the skin and deep tissues; location, contact state, and vibration frequency and amplitude jointly affect perception. Scalp EEG records potential differences of related brain activity, not mechanical vibration, skin displacement, or the discharge of any single receptor.

The actual stimulation location and the user's attended location must be labeled separately. For the same stimulator, comparing responses when it is attended versus unattended can reduce confounding between location-related sensory potentials and target labels. Different body locations have different sensory thresholds and discrimination abilities, so increasing the number of stimulators does not guarantee an increase in the effective number of commands. Brouwer and van Erp's comparison of waist conditions with 2, 4, and 6 stimulators specifically addresses the trade-off between target probability and spatial discriminability. (Brouwer & van Erp, 2010, Front Neurosci)

### Transient Somatosensory ERPs and Attention-Related P300

After a tactile event, multiple time-domain components can be measured, among which earlier sensory-related activity and later attention-related activity may both carry discriminative information. The tactile P300 is an important manifestation of target-related ERPs, but classifiers may simultaneously exploit other components.

In a sequential oddball task, participants silently count stimuli at the target location and ignore other locations. Target probability, spatial attention, stimulus interval, and discrimination difficulty may jointly influence the ERP. The P300 is not a fixed peak that necessarily appears for every target stimulus, nor must non-targets lack any evoked potential. (Brouwer & van Erp, 2010, Front Neurosci; Guger et al., 2017, Front Neurosci)

For the onset time $t_i$ of the $i$-th tactile event, a baseline-corrected segment can be defined:

$$
X_{i,c}(\tau)=x_c(t_i+\tau)-\frac1{T_b}\int_{-T_b}^0x_c(t_i+v)\,dv
$$

$x_c$ is the EEG potential at channel $c$ (μV), $\tau$ is time relative to the event (s), and $T_b$ is the baseline length (s). Discrete recordings use averaging over the corresponding samples. Averaging attended and unattended events separately yields $\bar X_{\mathrm{att}}$ and $\bar X_{\mathrm{unatt}}$; their difference describes the mean response difference for that condition and does not mean that single trials are necessarily separable. If events overlap, the contributions of preceding and following stimuli within the baseline and analysis windows should be made explicit.

### Stimulator Carrier Frequency and Event Rate Are Not the Same Parameter

Representing an ideal gated mechanical vibration:

$$
v_k(t)=A_k\,g_k(t)\cos(2\pi f_{v,k}t+\phi_k)
$$

$v_k$ may represent displacement, velocity, or acceleration at a given measured location (units must be specified), $A_k$ is the corresponding amplitude, $f_{v,k}$ is the mechanical vibration carrier frequency (Hz), and $g_k(t)$ is the on/off envelope. This expression is an ideal description; real motors may have non-sinusoidal waveforms, onset delays, and residual vibration after stopping.

For successive short pulses, the stimulus onset asynchrony (SOA) is the onset difference between adjacent stimuli; if each pulse lasts $d$ seconds with an interval of $g$ seconds and no overlap, SOA=$d+g$, and the event rate is $1/(d+g)$. For example, the original study's 160 Hz mechanical vibration, 188 ms on and 438 ms off, corresponds to a 626 ms SOA and an event rate of about 1.60 events/s, not 160 events/s. This calculation does not imply that a 160 Hz peak must appear in the EEG. (Brouwer & van Erp, 2010, Front Neurosci)

### Steady-State Somatosensory Evoked Potential (SSSEP) Branch

Steady-state somatosensory evoked potentials (SSSEP) arise from neural responses related to continuous periodic somatosensory stimulation. Bilateral stimulation can use different periodic references to test whether attentional selection can stably change frequency-related neural activity.

For a given observation channel, an approximate periodic-component model can be used:

$$
x_c(t)=\sum_{k=1}^{N}\sum_{h=1}^H A_{c,k,h}
\cos(2\pi hf_kt+\theta_{c,k,h})+\epsilon_c(t)
$$

$f_k$ is the stimulus period frequency (Hz), $h$ is the harmonic order, $A$ is the EEG amplitude (μV), and $\theta$ is the phase (rad). This model describes only analyzable periodic responses and does not imply that somatosensory activity at each location is linearly independent or has a fixed phase. If the mechanical frequency of the stimulator motor differs from the envelope modulation frequency, it must be stated which period is used to construct the reference.

Power, signal-to-noise ratio, or spatially filtered features can be extracted at preset frequencies and harmonics, and an attention-state classifier can be trained. As with SSVEP, the presence of a steady-state peak does not mean that attention is modulatory; differences must be verified using conditions with the same physical stimulation but different attended targets. Müller-Putz et al. stimulated both index fingers and trained participants to modulate SSSEP: 2 of 4 participants achieved 70%–80% BCI accuracy. This small-sample result supports feasibility, not generalizable control ability. (Müller-Putz et al., 2006, IEEE Trans Neural Syst Rehabil Eng)

## Implementation Workflow and Key Parameters

### Stimulus Organization

| Organization scheme | Operation | Specific conditions |
| --- | --- | --- |
| Multi-location sequential stimulation | Each candidate corresponds to a body location, presented in randomized order | Target probability and location discrimination, mechanical crosstalk |
| Two targets plus a distractor location | Two locations are selectable, and a third location provides frequent non-targets | The physical presentation probabilities of the two candidates can be equal, yet attended targets and non-targets still differ |
| Hierarchical tactile selection | Select a group first, then an item | Timing of each stage, error accumulation, and mapping memory |
| Parallel periodic stimulation | Each location uses an independent periodic reference; attend to the target | Frequency conflicts, strength of attentional modulation, and crosstalk |

If $N$ candidates are presented in a balanced manner, each once per round, the target event probability is $1/N$. When additional distractor stimuli are present, the target probability is not directly determined by the number of selectable candidates. The location, target eligibility, number of presentations, and sequence rules for every stimulus should be retained.

### Task Differences Between VT2 and VT3

In Guger et al.'s study, both the vibrotactile two-stimulator (VT2) and three-stimulator (VT3) setups can be used for attention-response assessment; the latter can support a binary choice mapped to the left and right wrists.

| Design | One set of eight stimuli | Key implication |
| --- | --- | --- |
| VT2 | Target wrist once, non-target wrist 7 times | Asymmetric probabilities for target and physical location; rarity and task relevance act together |
| VT3 | Left wrist once, right wrist once, third location 6 times | The two selectable locations appear equally often; the third location does not serve the yes/no choice |

Both designs have a target event proportion of 1/8, but they differ in how attention-discrimination difficulty is confounded with physical probability. The eight-event composition is also found in the Methods of a later review study. (Heilinger et al., 2018, Front Neurosci) In VT2, if the target location switches with the command, care should still be taken to ensure that the model does not exploit only the rare location or sequence labels; active selection in communication must be tested separately. In VT3, the left/right locations can be designated as yes/no (the direction follows the actual protocol), and responses to targets versus non-targets are used to infer the answer rather than directly detecting linguistic semantics. (Guger et al., 2017, Front Neurosci)

### Device and Participant Preparation

1. Choose stimulus locations based on actual tactile perception and target layout. Record body side, clothing, contact mode, fixation pressure, and stimulator type; when mechanical coupling is inconsistent, adjust and record it.
2. Check whether stimuli are discriminable and whether there is obvious cross-location propagation; control motor sound and possible visual cues, provide matched masking sound when necessary, and verify that the tactile task is not completed using auditory information.
3. Record actual stimulus onsets and offsets; accelerometers, force/displacement sensors, or equivalent mechanical measurements are recommended to verify latency and residual vibration. Software triggers are not equivalent to actual skin stimulation.
4. Record EEG reference, sampling rate, filtering, and channels; check coupling among the stimulator power supply, cables, and amplifiers; record EMG/EOG and movements as needed.
5. Calibrate with known targets and balance the attention conditions across all selectable locations; record task compliance, anomalous trials, and fatigue.
6. Segment the data to extract ERP spatiotemporal features or SSSEP frequency-domain features, and set the model and decision window within the training/validation data.
7. Independently test attention states, complete candidate selection, and the no-control state, with explicit rejection mechanisms and outcome feedback.

The above is a reproduction framework compiled from research configurations and is not a unified clinical protocol. (Brouwer & van Erp, 2010, Front Neurosci; Guger et al., 2017, Front Neurosci)

### ERP Decoding and Candidate Accumulation

Target relevance can be scored for each single event using methods such as stepwise linear discriminant analysis (SWLDA). Let $s_i$ be the target relevance score of the $i$-th event and $I_k$ be the set of events for candidate $k$; then, under the simplified case of equal presentation counts across candidates:

$$
S_k=\sum_{i\in I_k}s_i,\qquad \hat k=\arg\max_k S_k
$$

For VT3, compare the scores of the two selectable wrists; the third stimulus location can contribute to non-target feature estimation during training but should not be treated as a third yes/no output. If normalization, probabilities, or accumulation with different weights are used, the specific rules must be reported. The above formula is a generic illustration of equal-count accumulation, not the complete algorithm of any clinical study.

Dynamic stopping should be based on a confidence metric determined within training and on minimum and maximum event counts; the distribution of no-target periods during idling should be tested independently. Test ground truth must not be used to choose the accumulation count. Brouwer and van Erp used SWLDA; their results across different stimulus counts and timing conditions should be compared using the actual classification and bit-rate definitions. (Brouwer & van Erp, 2010, Front Neurosci)

### Representative Waist Vibration Configuration

| Parameter | Brouwer and van Erp, Experiment 1 |
| --- | --- |
| Participants | 11 healthy participants, aged 20–27 |
| Stimulus locations | Equally spaced stimulators around the waist of an adjustable vest; 2, 4, and 6 active locations compared |
| Vibrators | 160 Hz motors, contact area 1×2 cm |
| Timing | 188 ms on, 438 ms off, SOA 626 ms |
| Auditory control | Pink noise played to mask motor sound |
| EEG | Fz, Cz, Pz, Oz, P3, P4, PO7, PO8; bilateral mastoid reference |
| Recording | 256 Hz; 0.1 Hz high-pass, 60 Hz low-pass, 50 Hz notch |

Source: (Brouwer & van Erp, 2010, Front Neurosci), Experiment 1, Stimuli, EEG Recording.

Experiment 2 involved another group of 11 healthy participants and six stimulators, comparing 626 ms with several 376 ms SOA configurations; different on/off durations at the same SOA still produced performance differences. Therefore reporting only the SOA is insufficient to fully reproduce the stimulation. The findings do not support treating the above vibration parameters directly as optimal settings for clinical use or for arbitrary body sites.

### Key Parameters and Trade-offs

| Parameter | Information to report | Impact |
| --- | --- | --- |
| Stimulus locations and number | Body coordinates, spacing, contact, candidate eligibility | Spatial discrimination, probability, number of targets |
| Mechanical output | Carrier frequency, actual displacement/acceleration, contact area, envelope | Perception and mechanical propagation |
| Timing | Onset, offset, SOA, target interval, repetitions per round | Response overlap, adaptation, and selection speed |
| EEG | Channels, reference, sampling rate, filtering, synchronization | Signal quality, spatial and temporal information |
| Model | Feature window, classifier, calibration, accumulation, stopping | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] and latency |
| Interaction | Command mapping, feedback, confirmation, and idle state | Real-world usability and safety |

The rated output of a motor does not equal its output at skin contact; nominal frequency should not replace measured timing and intensity. Spatial distances between tactile locations are also not directly transferable perceptual discrimination thresholds.

## Performance Evaluation and Quality Control

### Distinguishing Perception, Attention Detection, Selection, and Communication

At the perception stage, the stimulus discrimination rate at each location and the confusion matrix can be reported; at the physiological stage, the difference wave between attended and unattended ERPs, mean amplitude in preset time windows, or SSSEP power differences can be reported. Event classification should report target sensitivity, non-target specificity, balanced accuracy, or ROC-AUC.

If counted by event and the target proportion is 1/8, outputting only non-target already achieves 87.5% accuracy. Such a model cannot accomplish target selection. Therefore, accuracy for complete-candidate, trial-level evaluation in VT2/VT3 must be distinguished from raw event-level overall accuracy; the trial-level chance level must be determined according to the true decision rule of the original study.

At the selection stage, report $P=n_{\mathrm{correct}}/n_{\mathrm{trials}}$, the rejection rate, and actual elapsed time. The full-question accuracy of binary communication does not equal the target attention detection accuracy during calibration. Validation with known answers and communication with unknown answers are different tasks; the latter cannot use the output content itself as ground truth for correctness.

### ITR and Complete Time

Under the classic assumptions of $N$ equiprobable candidates, uniformly distributed errors, and a single candidate produced per decision:

$$
B=\log_2N+P\log_2P+(1-P)\log_2\frac{1-P}{N-1},\qquad
ITR=\frac{60B}{T_{\mathrm{sel}}}
$$

$N>1$, $P$ is accuracy (0–1), $T_{\mathrm{sel}}$ is in seconds, ITR is in bit/min, and at the boundary $0\log 0=0$. This formula is an evaluation definition, not a rate that actual information transfer must attain. For a binary choice, if each complete selection takes 38 s, even at 100% accuracy the formula's upper bound is only $60/38\approx1.58$ bit/min. This value is an ideal calculation example for the time definition, not a measured communication speed in patients.

Stimulation time cannot replace the complete selection time; it must be stated whether question reading, target cueing, inter-trial intervals, confirmation, and error correction are included. (Guger et al., 2017, Front Neurosci)

### Known-Answer Validation and Statistical Boundaries

For pre-specified, mutually independent, equiprobable binary random guessing, the one-sided tail probability of at least $k$ correct answers out of $n$ questions is:

$$
p_{\mathrm{tail}}=\sum_{j=k}^{n}\binom{n}{j}2^{-n}
$$

For example, with $n=10$, $k=7$ gives 0.171875, $k=8$ gives approximately 0.0547, and $k=9$ gives approximately 0.0107. This is an arithmetic result under independent fair random guessing and does not automatically apply to the special confidence models, rejection rules, unbalanced answers, or adaptive testing of the original studies. The fact that a protocol sets 7/10 as its operating threshold does not by itself establish that a significance test has been passed. Repeated selection of the best run, repeated questioning, or participant screening must be retained in the statistical interpretation.

When patient communication is involved, independently repeatable known-answer evidence should first be obtained, stopping and rejection should be pre-specified, and uncertain output should not be treated as a confirmed patient wish. Neither a single positive response nor a single negative response is sufficient to replace comprehensive clinical judgment.

### Data Independence and Artifacts

- Events within the same complete selection, adjacent overlapping windows, and the same continuous run must not be arbitrarily split across training and test; use independent trial, run, or session partitions appropriate to the stated claim.
- Use attended/unattended conditions at the same physical location as the primary contrast, and additionally check whether stimulator index alone, trigger sequences, EMG, or device signals can predict the label.
- Examine motor sound, mechanical propagation, electromagnetic crosstalk, and actual movements evoked by stimulation. Using sound masking does not mean acoustic confounding has already been ruled out.
- Report the number of calibration failures, those who did not proceed to communication, lost trials, and the number of repeated tests; do not present the best run as the average of the first attempts of the whole group.
- For devices with mechanical control risks, separately verify false triggering, confirmation, and emergency stop; high classification accuracy cannot serve as proof of device safety.

## Relationship to Brain–Computer Interfaces

Applications of tactile selection include binary assistive communication, hierarchical spelling, and location-related commands. Unlike a visual matrix, body locations can be mapped directly to several candidates, but whether the spatial mapping is easy to understand still requires testing. For people with limited vision or eye movement, tactile BCI can be a candidate option; sensory or attentional impairments caused by disease may cause it to fail. (Brouwer & van Erp, 2010, Front Neurosci; Guger et al., 2017, Front Neurosci)

Kaufmann et al. studied the feasibility of wheelchair control using tactile ERPs; this node only describes that use based on the original paper and does not equate experimental control with validated long-term independent driving or medical device safety. (Kaufmann et al., 2014, J Neuroeng Rehabil)

The uses of touch as feedback and as an encoding stimulus should be maintained separately. For example, in a motor imagery BCI, using vibration to inform the user of the classification result may still mainly decode movement-related rhythms and is not tactile stimulus selection as defined in this node.

## Representative Studies and Reproduction Information

### Multi-Stimulator and Stimulus-Interval Experiments

(Brouwer & van Erp, 2010, Front Neurosci) compared ERP selection with 2, 4, and 6 waist stimulators and varied on and off durations in subsequent experiments. The experiments found no significant differences in SWLDA classification performance between different stimulator counts; this should not be taken to claim that the conditions are equivalent. Experiment 2 reduced the SOA from 626 ms to 376 ms, which maintained classification performance under suitable on/off combinations with potentially higher bit rates; two settings both at 376 ms still differed. Parameters are given in the previous section and Table 1 of the paper.

### SSSEP Feasibility

(Müller-Putz et al., 2006, IEEE Trans Neural Syst Rehabil Eng) applied periodic stimulation at frequencies relevant to the somatosensory system to both index fingers and trained 4 participants to modulate SSSEP. Of these, 2 achieved 70%–80% accuracy. This note verified the abstract and did not obtain the full stimulation frequencies, training duration, or data-splitting details; parameters from later studies are not added to this experiment.

### Vibrotactile Communication in LIS/CLIS

(Guger et al., 2017, Front Neurosci) recruited 12 ALS patients (9 with locked-in syndrome, LIS, and 3 with complete locked-in syndrome, CLIS) and studied VT2, VT3, and motor imagery. The mean training/evaluation accuracies reported were 76.6%, 63.1%, and 58.2%, respectively; 9/12 completed a known-answer communication test via tactile methods. The abstract reports that 2/3 CLIS participants could use VT3, with results of 90% and 70% (corresponding to P1's 9/10 and P4's 7/10 in the original Table 2 and Table 4). These are small-sample feasibility results reported by the authors; they do not represent independent replication, reliable long-term communication, or applicability to all CLIS patients.

In this study, the tactile evaluation run lasted about 2.5 min, and communication took about 38 s per question. Not all patients completed the same communication task, and the study took fatigue and clinical condition into account; this note does not combine training accuracy, participant screening, and known-answer results into a single metric. Details can be checked in Methods, Results, and the original patient tables. The evaluation chance level in the original Figure 2 was 12.5%, not the 50% of binary question answering; the two must not be mixed.

### Tactile Selection Performance Across Etiologies and Unsuccessful Communication

(Heilinger et al., 2018, Front Neurosci) retrospectively compared 6 stroke patients with LIS and 9 ALS patients with LIS; data sources included previously published cohorts, so this is not a fully independent replication of Guger 2017. The Results section reports median VT2 classification accuracies of 98% and 32.8% in the ALS and stroke groups, respectively, and VT3 accuracies of 82% and 22%. The study also reports that the stroke group did not achieve reliable communication, with some outputs being uncertain rather than incorrect answers. Etiology, age, sensory, and other sample differences may jointly affect the results and cannot be attributed to a causal effect of a single etiology.

The 2021 erratum of that paper adds funding information, and the authors state that the scientific conclusions are unchanged ([formal erratum](https://doi.org/10.3389/fnins.2020.637905)). The sample description of 9 ALS patients in the original paper and the 8/10 denominator in the communication results section are not completely consistent; this node does not cite the latter as the cohort communication success rate. The original paper's account of the 2017 CLIS question-answering results is also inconsistent with that study's original patient table; therefore the previous section uses the 2017 original tables and abstract and does not mix secondhand figures.

### Tactile Control Applications

(Kaufmann et al., 2014, J Neuroeng Rehabil) used target tactile ERPs for wheelchair control research. Their study indicates that this signal can be incorporated into the experimental design of a navigation interaction system; this note verified the public full-text entry and the study description but did not fully check the complete route performance, hardware safety configuration, and exact values for all conditions, so unverified parameters are not provided.

Reproduction entry points: the full-text links and Methods sections of the above papers; this node did not obtain a unified open raw EEG dataset or stimulator firmware corresponding to all the above studies, nor did it rerun the classifiers. Not having obtained data is not interpreted as the data never having been made public.

## Applicability Limits and Failure Conditions

- **Sensory limitations:** Changes in peripheral or central sensory function may affect stimulus detection and location discrimination; tactile usability cannot be inferred solely from the degree of motor impairment.
- **Attention and burden:** Target probability, stimulus density, prolonged counting, and cognitive state affect responses. Increasing the number of candidates may increase spatial confusion.
- **Mechanical and acoustic crosstalk:** Motor sound, residual vibration, and tissue propagation can affect labels and timing; physical output and EEG must be verified simultaneously.
- **Signal non-specificity:** Evoked responses are not equivalent to voluntary intention; attention detection and communication must be independently validated separately.
- **Clinical interpretation:** Small-sample reports in LIS/CLIS are not proof of routine clinical efficacy; the absence of usable classification cannot be used to rule out consciousness or comprehension.
- **Safety and acceptability:** Skin tolerance, pressure, stimulation discomfort, and patient fatigue must be checked; particularly in people with sensory loss, the absence of pain alone cannot serve as a basis for safety. This note does not establish unverified clinical intensity or exposure prescriptions.
- **Practical control:** Forced choice outputs some candidate even when there is no command; mechanical control must additionally be designed with rejection, confirmation, and safe stopping.

## Related Nodes

Related topics (existing file names and bidirectional links to be checked): P300 stimulus selection paradigm, auditory stimulus selection paradigm, somatosensory evoked potentials, steady-state somatosensory evoked potentials, tactile stimulator, selective attention, stepwise linear discriminant analysis, assistive communication.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Brouwer & van Erp, 2010, Front Neurosci) | A.-M. Brouwer; J. B. F. van Erp. 2010. A tactile P300 brain-computer interface | Frontiers in Neuroscience 4, 19 | [DOI](https://doi.org/10.3389/fnins.2010.00019) | Original research; relevant full-text sections | Experiments 1–3, Table 1; number of locations, stimulators, SOA, SWLDA; does not provide universally optimal parameters |
| (Müller-Putz et al., 2006, IEEE Trans Neural Syst Rehabil Eng) | G. R. Müller-Putz; R. Scherer; C. Neuper; G. Pfurtscheller. 2006. Steady-state somatosensory evoked potentials: suitable brain signals for brain-computer interfaces? | IEEE Transactions on Neural Systems and Rehabilitation Engineering 14(1), 30–37 | [DOI](https://doi.org/10.1109/TNSRE.2005.863842) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/16562629/) | Original research; abstract | SSSEP with both index fingers; 2 of 4 participants reached 70–80%; complete parameters not verified |
| (Guger et al., 2017, Front Neurosci) | C. Guger; R. Spataro; B. Z. Allison; A. Heilinger; R. Ortner; W. Cho; V. La Bella. 2017. Complete Locked-in and Locked-in Patients: Command Following Assessment and Communication with Vibro-Tactile P300 and [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] Brain-Computer Interface Tools | Frontiers in Neuroscience 11, 251 | [DOI](https://doi.org/10.3389/fnins.2017.00251) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5418541/) | Original clinical feasibility study; abstract and relevant full-text passages | VT2/VT3, 12 ALS patients, communication duration and selection testing; small sample rather than long-term efficacy |
| (Kaufmann et al., 2014, J Neuroeng Rehabil) | T. Kaufmann et al. 2014. Toward brain-computer interface based wheelchair control utilizing tactually-evoked event-related potentials | Journal of NeuroEngineering and Rehabilitation 11, 7 | [DOI](https://doi.org/10.1186/1743-0003-11-7) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3898245/) | Original system study; relevant descriptions in the main text | Experimental wheelchair-control use; draws no conclusions on safety or long-term independent use |
| (Heilinger et al., 2018, Front Neurosci) | A. Heilinger; R. Ortner; V. La Bella; Z. R. Lugo; C. Chatelle; S. Laureys; R. Spataro; C. Guger. 2018. Performance Differences Using a Vibro-Tactile P300 BCI in LIS-Patients Diagnosed With Stroke and ALS | Frontiers in Neuroscience 12, 514 | [DOI](https://doi.org/10.3389/fnins.2018.00514) · [2021 erratum](https://doi.org/10.3389/fnins.2020.637905) | Retrospective original study; relevant full-text sections and erratum | Methods, Results; classification differences by etiology and communication failure in the stroke group; sample overlap and inconsistent denominators, avoid extrapolation |
