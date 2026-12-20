---
publish: true
aliases:
  - Auditory stimulus selection paradigm
  - Auditory ERP selection paradigm (ERP implementation branch)
  - Auditory selection paradigm
title: Auditory Stimulus Selection Paradigm
description: Identifies the candidate item or sound stream selected by the user from the identity, spatial location, pitch, or temporal structure of auditory stimuli and their attention-related neural responses.
created: 2026-12-19T06:26:14.925Z
---

# Auditory Stimulus Selection Paradigm

> **One-sentence introduction:** The auditory stimulus selection paradigm (auditory stimulus selection paradigm) assigns distinguishable sounds or sound streams to candidate targets, records attention-related EEG responses, and decodes the target, for discrete selection and communication research that does not depend on visual stimuli. (Schreuder et al., 2010, PLoS One; Hill & Schölkopf, 2012, J Neural Eng)

## Quick Understanding

For example, sounds from six directions each represent one of six candidate items, and the system presents the sounds in a known order; participants focus only on the sound they wish to select and need not press a key for each sound. A brain–computer interface (brain–computer interface, BCI) aligns sound onset times with the electroencephalogram (electroencephalography, EEG), accumulates target-related responses, and outputs the candidate item. Two distinguishable sound streams can also be presented simultaneously to determine which stream the user attends to, without requiring target events to be statistically rare. (Schreuder et al., 2010, PLoS One; Hill & Schölkopf, 2012, J Neural Eng)

Audition is the sensory modality of task stimuli, not the name of a single neural signal. Auditory P300, attention-related event potentials to non-oddball stimuli, auditory steady-state evoked responses, and continuous speech attention decoding must all be distinguished by their actual stimuli and decoding mechanisms.

## Method Goals and Applicability Conditions

### Task, Input, and Output

This node focuses on non-invasive EEG auditory selection with explicit candidate items, including sequential event-related potential (event-related potential, ERP) and concurrent sound-stream selection. Identification of the attended object in continuous natural speech overlaps with this node but does not equate all auditory attention research with validated discrete BCI. Systems that use sound only as feedback for slow cortical potentials are also not part of this node's core stimulus selection mechanism.

| Item | Content |
| --- | --- |
| Task input | Candidates and their sound mapping, sound order or concurrent sound streams, task instructions, target and non-target definitions |
| Perceptual prerequisites | Discriminable stimuli, ability to maintain or shift attention; spatial coding requires validation according to the user's actual auditory ability |
| Signal input | Synchronized EEG, sound onset or modulation phase, target labels; EOG, behavioral, and device logs as needed |
| Output | Scores for the target or sound stream, candidate identity, rejection or no-selection state; the application layer may map to characters, yes/no, or commands |
| Evaluation prerequisites | Calibration and independent testing use consistent tasks; target sound identity and attention labels must not be fully confounded |

Auditory selection can reduce dependence on visual presentation but cannot guarantee that all systems are completely vision-free. Some experiments still use a visual matrix for mapping and feedback; later AMUSE implementations specifically provided auditory cues and hierarchical selection. (Schreuder et al., 2011, Front Neurosci; Simon et al., 2015, Front Hum Neurosci)

### Boundaries with Adjacent Methods

| Method | Main difference |
| --- | --- |
| Auditory stimulus selection | The sound or stream the user attends to determines the output; decoding uses neural responses |
| P300 stimulus selection | Uses the target-related ERP as the main selection information and may use visual, auditory, or tactile stimuli |
| Auditory evoked potential examination | Measures the neural response evoked by sound, not necessarily including voluntary target selection |
| Continuous speech attention decoding | Estimates the attended speaker or stream; only when combined with selection output and evaluation does it constitute a corresponding control task |
| Auditory-feedback SCP self-regulation | Sound serves as instruction and feedback; the control feature is an actively regulated slow potential, not a difference evoked by sound identity |

For people with severe motor impairment or visual impairment, auditory BCI is a candidate assistive approach that has been studied, but auditory, comprehension, alertness, and attention abilities must be examined. High accuracy in healthy people does not indicate usability for clinical users. (Simon et al., 2015, Front Hum Neurosci)

## Basic Principles

### Auditory Coding and Selective Attention

Sounds can mark different candidates through carrier frequency, pitch, timbre, syllable, spatial position, temporal rhythm, and their combinations. Spatial hearing involves interaural time difference (interaural time difference, ITD), interaural level difference (interaural level difference, ILD), and spectral cues related to head-and-ear acoustic transmission. Left–right channel assignment through headphones can create lateralized cues, but it should not automatically be assumed to equal real external sound source localization.

Coding may be redundant (pitch and position of the same sound jointly identify one candidate) or may use independent dimensional combinations (for example, three pitches times three directions yield nine classes). Höhne et al. compared independent combinations of these two dimensions, whereas Schreuder et al. used spatial position as an important cue; the perceptual load and candidate organization differ between the two. (Schreuder et al., 2010, PLoS One; Höhne et al., 2011, Front Neurosci)

Selective attention changes neural processing of different sounds. Experiments need to compare responses to the same physical stimulus under different target conditions, rather than merely treating different physiological responses to high and low sounds as attentional intention. If the left sound is always the target and the right sound is always the non-target, the model may identify only the sound source or lateralized response.

### Transient Auditory ERP and Target-Related Components

Sound onset can produce auditory evoked responses; attention, rarity, task relevance, and acoustic differences may all affect the waveform. Auditory oddball designs often ask users to silently count target sounds; compared with non-targets, targets may produce a late positive P300 (P3) and earlier negative components. Actual latency and spatial distribution are not fixed.

Höhne et al. observed anterior negative discrimination information at about 230–300 ms and a later positive response in the nine-class paradigm; their specific analysis found strong discriminative information in the 400–500 ms interval. That window should not be taken as a fixed P300 peak for all users, nor should all classifier discriminative information be attributed to P300. (Höhne et al., 2011, Front Neurosci)

Let the $i$-th sound onset be $t_i$, the relative time be $	au$, and the channel be $c$. The baseline-corrected event segment can be defined as:

$$
X_{i,c}(	au)=x_c(t_i+	au)-rac{1}{T_b}int_{-T_b}^0 x_c(t_i+u),du
$$

$x_c$ is the EEG potential (for example, μV), $T_b$ is the baseline duration (seconds), and with discrete acquisition the corresponding sample mean is used. Averaging separately over target and non-target conditions yields condition ERPs and difference waves; an averaged waveform is not a single-trial observation. If short inter-stimulus intervals make the baseline or task window contain responses to preceding or following stimuli, simple averaging does not guarantee separation of all components.

### Concurrent Sound Streams and Steady-State Responses

Concurrent auditory tasks need not rely on rare targets. Hill and Schölkopf set up two sound streams separated at the two ears and performed two-class classification based on the response difference between attended and unattended streams, simultaneously examining the auditory steady-state response (auditory steady-state response, ASSR; referred to as SSAEP in the paper).

In that study, attentional modulation of SSAEP was insufficient to support reliable single-trial communication, whereas ERP information from the same task could be used for online classification. This is a comparison result for that specific stimulus configuration, not a rejection of all ASSR selection designs. (Hill & Schölkopf, 2012, J Neural Eng)

For an amplitude-modulated (amplitude modulation, AM) sound, one ideal waveform is:

$$
s_k(t)=A_k[1+m_kcos(2pi f_{m,k}t+phi_k)]cos(2pi f_{c,k}t)
$$

$f_c$ is the sound carrier frequency (Hz), $f_m$ is the envelope modulation frequency (Hz), $min[0,1]$ is the modulation depth, and $A$ is the acoustic signal amplitude. Sound pressure level must be determined by actual acoustic measurement, not inferred directly from the digital amplitude. EEG power and phase-locked structure near the modulation frequency can be analyzed; carrier frequency and the envelope frequency of the neural response must not be conflated.

### Response Overlap under Short Stimulus Intervals

If consecutive sounds are separated by less than the ERP analysis window, the same EEG time segment may contain responses to multiple events. Under approximate linear superposition:

$$
x_c(t)=sum_i h_{c,z_i}(t-t_i)+eta_c(t)
$$

$z_i$ denotes the event type and attention condition, $h_{c,z}$ is the corresponding response kernel (μV), and $eta_c$ includes background and unmodeled activity. This equation is an ideal model for analyzing overlap and does not guarantee that real auditory responses are perfectly linear; adaptation and masking from adjacent stimuli can change the response kernels themselves.

Therefore, shortening the stimulus onset asynchrony (stimulus onset asynchrony, SOA) increases the number of stimuli per unit time but may also reduce perceptual discrimination and single-event discrimination. Adjacent stimulus relationships should be controlled, or methods such as temporal-unfolding regression used in appropriate designs to evaluate overlap, rather than converting the number of repeated stimuli directly into the number of independent effective samples. (Schreuder et al., 2010, PLoS One; Schreuder et al., 2011, Front Neurosci)

## Implementation Workflow and Key Parameters

### Stimulus Coding Structures

| Structure | Coding and task | Main validation question |
| --- | --- | --- |
| Single-stream sequential oddball | Different sounds presented in sequence; attend to one | Target probability, sound differences, order and target-to-target interval |
| Hierarchical selection | Select a character group first, then a character within the group | Two-stage accuracy, error correction, and total time |
| Multidimensional combination | Pitch × direction and other combinations identify candidates | Perceptual confusion between the two dimensions, memory and mapping load |
| Concurrent dual sound streams | Two separable streams presented simultaneously; attend to one | Stream separation, response overlap, attention switching |
| Steady-state modulation coding | Sound envelopes have different modulation frequencies | Response SNR, whether attentional modulation is sufficient |

Based on: original studies by Schreuder, Höhne, Hill, et al. (Schreuder et al., 2010, PLoS One; Höhne et al., 2011, Front Neurosci; Hill & Schölkopf, 2012, J Neural Eng)

If each round presents $N$ candidates once in a balanced manner, the event probability of a single target is $1/N$; if distractor stimuli that never serve as targets are additionally introduced, target probability must be computed from the actual number of events, not from the number of candidates alone. In hierarchical selection, if the two step accuracies are $P_1$ and the conditional accuracy $P_{2|1}$, character accuracy is $P_1P_{2|1}$ (without other error correction conditions); the accuracy of each step must not be taken as character accuracy.

### Perceptual Validation and Synchronized Acquisition

1. Determine the acoustic stimulus range, headphone or loudspeaker configuration that the user can perceive; test recognition and confusion for each candidate, and do not equate headphone volume settings with sound pressure.
2. Define target mapping, randomized order, number of rounds, start and end signals, and feedback; control the temporal relationship between sounds used for instructions and sounds used for decoding.
3. Save audio files, sampling rate, envelope, channel gains, output device, and actual trigger times. Verification by re-recording the sound output or equivalent measurement is recommended to check the deviation between software events and actual sound onset.
4. Record EEG, reference, ground, sampling rate, and hardware filtering; record EOG, EMG, or head movement according to the research purpose, and check for sound output circuit crosstalk.
5. In calibration with known targets, make each candidate equally likely to be the attended target; retain recordings of the same physical sound under attended and unattended conditions.
6. Segment, correct the baseline, and extract temporal and spatial features; parameters are determined only in calibration/validation. Training and online processing must be consistent.
7. Independently test target selection and actual communication, recording rejections, misselections, error correction, acoustic acceptability, and fatigue.

### ERP Classification and Multi-Round Accumulation

The average potential of each channel can be computed in several time intervals to form features $g_i$, and regularized linear discriminant analysis (linear discriminant analysis, LDA) or similar methods used to distinguish targets from non-targets. Höhne et al. used shrinkage-estimated Fisher discriminant analysis (FDA) to handle high-dimensional features. (Höhne et al., 2011, Front Neurosci)

Let the event set $I_k(r)$ of candidate $k$ denote the stimuli belonging to that candidate through round $r$, and let $s_i$ be the target-related score. In the simplified case of equal presentations per class, accumulate:

$$
S_k(r)=sum_{iin I_k(r)}s_i,qquad hat k_r=argmax_k S_k(r)
$$

This equation is a general form of candidate accumulation and does not equal the specific scoring method of any original study. If stimulus counts are unequal, normalization or a probability model must be specified. Linear classifier scores are not probabilities by nature.

Dynamic stopping may use the difference between the highest and second-highest candidate scores, $D_r=S_{(1)}(r)-S_{(2)}(r)$, and after a preset minimum number of rounds stop when $D_r$ reaches a threshold determined during training; if the threshold is still not met at the maximum number of rounds, the system may reject or force an output according to the protocol. This is a reproducible design illustration, not the original confidence index of Schreuder et al. Their actual method used individual- and round-dependent thresholds, allowing 4–15 rounds in the second session, and still forced a selection after the maximum number of rounds. (Schreuder et al., 2011, Front Neurosci)

### Concurrent Sound-Stream Decoding

For left and right sound streams, features $g_L$ and $g_R$ can be constructed separately from the event responses of the two streams. Under the same stimulus condition, compare training trials attending left versus attending right to learn a two-class decision; or estimate attention scores for the two streams separately and then compare them. The temporal organization of stimuli should allow extraction of stream-specific responses and avoid both streams' events being perfectly synchronized in all trials, which would make them indistinguishable. If the steady-state response branch is used, features at the target modulation frequency and attentional modulation effects should be examined, rather than merely demonstrating that sound evokes a steady-state response. (Hill & Schölkopf, 2012, J Neural Eng)

### Key Parameters and Examples

| Parameter | Content to record | Role |
| --- | --- | --- |
| Audio and spatial coding | Waveform, channel, pitch/timbre, sound source position, actual sound level | Perceptual discrimination, load, and safety |
| Sound duration and SOA | Milliseconds; specify SOA as the interval between adjacent onsets | Auditory discrimination, masking, ERP overlap |
| Target probability and interval | Number of each class per round, number of distractors, target-to-target interval | Attentional task and response changes |
| EEG parameters | Channels, reference, sampling rate, filtering, baseline, segment length | Signal quality and temporal structure |
| Classification model | Features, regularization, scores, calibration and test split | Generalization and interpretability |
| Stopping rule | Minimum/maximum rounds, threshold, timeout/rejection | Speed, accuracy, and false triggering |
| Interface | Hierarchy, mapping cues, feedback, and error correction | Actual character speed, accessibility |

Later AMUSE studies used a 175 ms SOA, six-class spatial selection, and two-stage character input; the nine-class PASS2D study combined three pitches and three directions through headphones, used segments from −150 to 800 ms with baseline correction over the first 150 ms, and downsampled to 100 Hz after low-pass filtering at 40 Hz. The candidate structures and timing of the two examples differ, and parameters from one study cannot be transferred into performance conclusions for another. (Schreuder et al., 2011, Front Neurosci; Höhne et al., 2011, Front Neurosci)

## Performance Evaluation and Quality Control

### Evaluation Levels

- Perceptual level: recognition rate for each sound, confusion matrix, target counting, or compliance with the attention task. Correct auditory discrimination does not guarantee that EEG can be decoded, nor can inaccurate counting alone explain all BCI failures.
- Signal level: target versus non-target ERP differences, spatial distribution, signal-to-noise ratio of steady-state components, and attentional effects; retain independent labels for physical sound identity and attention state.
- Event level: two-class sensitivity, specificity, balanced accuracy, or area under the ROC curve. In a balanced six-class sequence, non-target events make up 5/6 of all events; labeling all events as non-target yields 83.3% event accuracy yet cannot accomplish selection.
- Selection level: complete candidate selection accuracy, rejection rate, actual time per selection, confusion classes; hierarchical tasks also need to report full character accuracy.
- Application level: correct characters/minute, success rate in actual communication tasks, error-correction cost, cue and feedback dependence, and user burden.

Höhne et al. found that behavioral counting and online performance were not completely consistent, and some participants with low calibration performance did not enter the online phase. Therefore, reporting overall applicability should retain the number recruited, the number entering testing, and reasons for failure. (Höhne et al., 2011, Front Neurosci)

### Information Transfer Rate and Time Conventions

Under the classical assumptions of equiprobable candidates, uniformly distributed errors, and one output candidate per selection:

$$
B=log_2N+Plog_2P+(1-P)log_2rac{1-P}{N-1},qquad ITR=rac{60B}{T_{m sel}}
$$

$N>1$ is the number of candidates, $P$ is selection accuracy (0–1), $T_{m sel}$ is the mean complete selection time (seconds), and ITR is in bit/min. At the boundary, $0log 0=0$ is used. This is the traditional computational convention, not the true mutual information of arbitrary language models, non-uniform priors, or multi-level interfaces.

If each round contains $L$ stimuli and SOA is constant, $rLcdot SOA$ approximates the stimulus-sequence time; complete time also includes sound cues, attention switching, the final classification window, feedback, and error correction. Dynamic stopping should report the actual number of rounds and the distribution of elapsed times. Character acceleration from text prediction should not be attributed to the EEG decoder itself. (Schreuder et al., 2011, Front Neurosci; Höhne et al., 2011, Front Neurosci)

### Independence, Controls, and Failure Diagnosis

- Group by complete selection, continuous run, or session; overlapping ERP segments and repeated stimuli of the same character must not cross training and test sets.
- Balance attention states for each sound; compare control models using only stimulus identity, channel, EOG, or device output, to prevent label leakage.
- Treat acoustic stimulus onset error, audio buffering, clock drift, and response overlap as separate quality-control items.
- Report actual sound and attention mapping; test order effects, auditory fatigue, and missing trials; do not select the best time window or stopping threshold based on test ground truth.
- Evaluate no-selection periods; forced selection does not mean the user has a genuine command. Yes/no communication should first be evaluated with independent known-answer questions, with preset rules for rejection, confirmation, and uncertain output.

## Relation to Brain–Computer Interfaces

Auditory ERP selection is applicable to spelling, menus, binary communication, and experimental assistive control. Audio can simultaneously serve as candidate cues and result feedback, but whether vision is truly unnecessary must be verified for the whole interface. Later work on AMUSE removed the requirement to view a static matrix; another experiment using animal sounds still displayed a character matrix. Thus "auditory decoding" and "fully auditory interaction" are not synonyms. (Schreuder et al., 2011, Front Neurosci; Simon et al., 2015, Front Hum Neurosci)

Practical application to patients also involves language comprehension, auditory function, alertness, fatigue, and accessible confirmation methods. A patient's ability to produce ERPs does not mean they can accomplish independent communication; neither can a negative decoding result be used to exclude comprehension or consciousness.

## Representative Studies and Reproduction Information

### Spatial Sound Coding: AMUSE

(Schreuder et al., 2010, PLoS One) proposed a multi-class spatial auditory ERP task, comparing sound source directions and shorter event intervals. Offline evaluation of the 175 ms condition showed that short intervals still had selection value in some participants; the best offline ITR reported in the paper cannot be taken as real continuous spelling speed.

(Schreuder et al., 2011, Front Neurosci) extended the design to online auditory spelling. Twenty-one healthy participants attended up to two sessions; the second session continued only with those successful in the first, using dynamic stopping. The second session averaged 0.94 characters/min and 5.26 bit/min, with the best individual reaching 1.41 characters/min and 7.55 bit/min. The selective-entry condition of the second session should be retained, and the results should not be interpreted as the average performance of all recruited participants.

Reproduction entry points: [author audio and hardware description](https://www.bbci.de/supplementary/AEP/), [BNCI 2015-003 archive](https://www.nemar.org/dataset/nm000189). The official supplementary material provides short sounds for spatial coding and playback configurations; this article did not download the audio to verify its waveform or rerun the data.

### Multidimensional Nine-Class Coding: PASS2D

(Höhne et al., 2011, Front Neurosci) recruited 12 healthy participants with normal hearing, using three pitches × three directions along with predictive text; two did not enter the online phase because of low calibration-estimate performance. The remaining participants averaged 0.89 characters/min and 3.4 bit/min online (nine-class decisions, including pauses). Calibration event classification and online character speed are different metrics; predictive word selection and error-correction time also affect speed. See the paper's Methods and Tables 1–2.

### Concurrent Stream Attention versus SSAEP

(Hill & Schölkopf, 2012, J Neural Eng) designed a dual-stream task that simultaneously evoked event-related responses and steady-state auditory responses. The experiment supported online classification based on attended versus unattended events, but its steady-state response branch did not reach the requirements for single-trial communication. This article verified the abstract and the description of the relevant stimulus design in the full text, and did not supply individual online accuracies that were not fully verified.

### Low-Performance Evidence in Clinical Users

(Simon et al., 2015, Front Hum Neurosci) used animal sounds with directional cues for character row–column selection. Eleven healthy people achieved mean spelling accuracies of 76% and 90% on the two days; one ALS user achieved only 20% and 47% on the two occasions, not reaching satisfactory communication. The study's character matrix was still displayed to the user. A single low-performance case cannot prove that auditory BCI is ineffective for all people with ALS, nor can improvements in healthy people directly predict training benefits for patients.

## Applicability Limits and Failure Conditions

- Acoustic discriminability, hearing, spatial localization ability, and attention state may all limit performance; more candidates do not mean higher effective communication speed.
- Short SOAs may produce masking, response overlap, and target-interval effects; speed and accuracy must be compared empirically rather than adopting a literature value fixedly.
- Auditory ERP target differences are not a direct readout of consciousness or intention; physical sound, position, cues, eye movements, and device crosstalk should be ruled out.
- Language and mapping memory demands may make fully auditory interfaces difficult to use; whether the user understands the hierarchy and can confirm independently must be verified.
- Prolonged auditory stimulation may cause discomfort, fatigue, or interfere with communication. Actual acoustic exposure and auditory safety must be assessed according to the device and participant conditions; this node gives no unsupported volume threshold.
- Negative or unstable classification results should be described as failure to obtain reliable control evidence under that condition, not as evidence against cognitive ability. For important communication decisions, reliable confirmation mechanisms that have been independently validated should be used.

## Related Nodes

Associated topics (in-database file names and wikilinks to be verified): P300 stimulus selection paradigm, tactile stimulus selection paradigm, auditory evoked potentials, auditory steady-state response, selective attention, dynamic stopping, linear discriminant analysis, information transfer rate.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Schreuder et al., 2010, PLoS One) | M. Schreuder; B. Blankertz; M. Tangermann. 2010. A New Auditory Multi-Class Brain-Computer Interface Paradigm: Spatial Hearing as an Informative Cue | PLOS ONE 5(4), e9813 | [DOI](https://doi.org/10.1371/journal.pone.0009813) | Original study; relevant passages of the full text | Spatial sound coding, short intervals, and offline results; not online spelling speed |
| (Schreuder et al., 2011, Front Neurosci) | M. Schreuder; T. Rost; M. Tangermann. 2011. Listen, You are Writing! Speeding up Online Spelling with a Dynamic Auditory BCI | Frontiers in Neuroscience 5, 112 | [DOI](https://doi.org/10.3389/fnins.2011.00112) | Original study; relevant sections of the full text | AMUSE, dynamic stopping, second-session online speed and participation conditions |
| (Höhne et al., 2011, Front Neurosci) | J. Höhne; M. Schreuder; B. Blankertz; M. Tangermann. 2011. A Novel 9-Class Auditory ERP Paradigm Driving a Predictive Text Entry System | Frontiers in Neuroscience 5, 99 | [DOI](https://doi.org/10.3389/fnins.2011.00099) | Original study; Methods, Results, Tables 1–2 | Nine-class independent combinations, ERP segments, shrinkage discriminant analysis, exclusions, and online speed |
| (Hill & Schölkopf, 2012, J Neural Eng) | N. J. Hill; B. Schölkopf. 2012. An online brain–computer interface based on shifting attention to concurrent streams of auditory stimuli | Journal of Neural Engineering 9(2), 026011 | [DOI](https://doi.org/10.1088/1741-2560/9/2/026011) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3366495/) | Original study; abstract and body excerpts | Non-oddball concurrent-stream ERP and SSAEP comparison; not generalized to all steady-state designs |
| (Simon et al., 2015, Front Hum Neurosci) | N. Simon et al. 2015. An auditory multiclass brain-computer interface with natural stimuli: Usability evaluation with healthy participants and a motor impaired end user | Frontiers in Human Neuroscience 8, 1039; published 2015-01-09, volume year 2014 | [DOI](https://doi.org/10.3389/fnhum.2014.01039) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25620924/) | Original study; abstract and Figure 1 caption | Two-day results in healthy participants and low performance in one ALS case; a visual matrix was still used |
