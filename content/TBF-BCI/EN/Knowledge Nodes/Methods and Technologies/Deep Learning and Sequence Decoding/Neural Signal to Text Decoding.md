---
publish: true
type: method
title: Neural Signal to Text Decoding
description: Using neural features to infer discrete text sequences corresponding to speech or attempted speech, covering target representations, training, language search, and evaluation.
aliases:
- Neural-to-text decoding
- Brain-to-text decoding
- Brain Signal to Text Decoding
review_status: needs_review
agent: GPT-6.2
---

# Neural Signal to Text Decoding

> **One-sentence introduction:** Neural signal to text decoding uses neural activity related to speech production to estimate word, character, or phoneme sequences and outputs written text, for building an alternative communication channel (Makin et al., 2020, Nat Neurosci; Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature).

## Quick Understanding

In a speech brain–computer interface (BCI), a participant speaks or attempts to speak sentences as required by the task, and electrodes record the related neural activity. A decoding model maps neural features to text-related discrete units, such as phonemes, and then generates readable text through a dictionary or language model. Training requires reliable correspondence between neural trials and text labels; during actual use, the target answer cannot be provided directly to the decoder (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

## Method Objectives and Applicability Conditions

### Objects and Scope

This node focuses on brain-to-text methods related to speech production and attempted speech. It does not cover controlling a cursor to select letters one by one through motor imagery, nor does it expand on imagined-writing decoding or inference of arbitrary thought content. Although the above methods may share a text output format, the training tasks and behaviors corresponding to the neural signals differ.

| Item | Content |
| --- | --- |
| Input | Multi-channel neural recordings related to the language task, or preprocessed temporal neural features. |
| Supervision | Prompt sentences, actual speech transcripts, or other verifiable expected text; whether precise time marks are needed depends on the algorithm. |
| Output | Discrete sequences such as words, characters, subwords, or phonemes; ultimately text. |
| Conditions of use | Neural information matching the target speech task, identifiable training data, independent testing, and appropriate user feedback. |
| Applicability boundary | Verified primary human evidence comes from cortical-surface or intracortical recordings; this does not prove that all non-invasive recordings can perform the same task. |

(Makin et al., 2020, Nat Neurosci; Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med)

### Speech Task Conditions

Overt reading aloud yields real recordings and time-alignment information; attempted speech may lack intelligible sound but can provide sentence-level labels via prompt text; user-initiated conversation requires confirmation by the user or similar means to establish a reference. Experimental prompts do not automatically equal what the user actually attempted, and task-compliance cannot be ignored (Makin et al., 2020, Nat Neurosci; Card et al., 2024, N Engl J Med, Speech Task Designs; Evaluation).

### Neurophysiological Basis of Speech Production and Clinical Boundaries

Speech production involves language organization, articulatory motor planning, motor execution, and sensory feedback. Activity in ventral sensorimotor cortex and premotor cortex is associated with movements of articulators such as the tongue, lips, jaw, and larynx; the corticobulbar pathway carries some motor commands to muscles involved in vocalization. When brainstem or motor nerve pathways are damaged, some speech-related cortical activity may still be recordable, which is one physiological basis for attempted-speech decoding. Whether cortical activity retains sufficient information across disease stages and conditions of impaired language function requires empirical verification. Successfully decoding one participant with a motor speech disorder must not be taken to imply that patients with aphasia share the same preserved mechanism (Silva et al., 2024, Nat Rev Neurosci; Willett et al., 2023, Nature).

| Task term | Actual requirement | Label and interpretation boundary |
| --- | --- | --- |
| Overt speech | Actually producing voice | Recordings and transcripts available; movement, auditory feedback, and acoustic contamination must all be considered. |
| Attempted speech | Making the effort to produce speech even if the voice is unintelligible | Sentence-level prompts or user confirmation; true articulation timing may not be obtainable. |
| Silently attempted speech | Trying to speak but producing no voice | Should not automatically be treated as the same task as merely thinking of words. |
| Mime | Attempting articulator movements without trying to phonate | Observable movements and the source of any voiced reference should be stated during training and evaluation. |
| Inner / imagined speech | Internal speech activity under specific experimental instructions | This node does not generalize results from attempted-articulation experiments to this paradigm. |

The first four terms follow the Glossary of the review by Silva et al.; the last is a scope note for this node. Clinically, dysarthria, anarthria, and aphasia should be described separately, avoiding the mistake of treating a motor speech disorder as a total loss of language comprehension or organization ability (Silva et al., 2024, Nat Rev Neurosci).

## Basic Principles

### From Recorded Signals to Temporal Features

Let the neural feature matrix be $X\in\mathbb R^{T\times D}$, where $T$ is the number of time steps and $D$ is the number of channels and feature dimensions. Intracortical electrodes and cortical-surface electrodes can provide different observables, which are processed by time-window statistics or frequency-band processing to obtain model inputs. The output text $Y=(y_1,\ldots,y_U)$ is a model estimate of the participant's intended expression, not a directly measured physical signal (Willett et al., 2023, Nature; Metzger et al., 2023, Nature).

The unified conditional sequence recognition objective is

$$
\widehat Y=\arg\max_Y P_\theta(Y\mid X).
$$

The probability is defined by the decoding architecture and training method used; some systems actually use a combination of neural scores and a language prior rather than directly computing a calibrated text posterior probability.

### Main Modeling Paths

| Path | Computation | Applicability boundary |
| --- | --- | --- |
| Event detection + word classification | Detect the time range of each attempted word, output class probabilities over a fixed vocabulary, then search for a sentence. | Requires identifiable word-production events; classification complexity grows as the vocabulary expands. |
| Phoneme sequence + dictionary / language model | Obtain phoneme probabilities from the neural sequence, then output text via alignment and word-level search. | Depends on a phoneme set, pronunciation dictionary, and language modeling; does not require each word to be classified separately. |
| Direct sequence-to-sequence | Encode a segment of neural activity and decode it into target words or other text units. | Must verify training-corpus coverage, length generalization, and whether the model relies on repeated sentences. |

The first is seen in Moses et al.; the second in Willett et al. and Card et al.; the third in Makin et al. (Makin et al., 2020, Nat Neurosci; Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med).

### Time Alignment and Training

When word or phoneme time boundaries are lacking, event detection, [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Deep Learning and Sequence Decoding/Connectionist Temporal Classification (CTC)|Connectionist Temporal Classification (CTC)]], or other sequence-to-sequence training methods can be used. CTC sums over legal monotonic alignments; event detection with word classification requires first determining the time region used for classification. The two are not the same model and do not require the same supervision information (Graves et al., 2006, ICML; Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature).

The general probability factorization of a direct autoregressive sequence model is

$$
P_\theta(Y\mid X)=\prod_{u=1}^{U}P_\theta(y_u\mid y_{<u},X).
$$

This equation describes how previous outputs depend on subsequent outputs, and is not a reconstruction of all architectural details of Makin et al. That study did use a recurrent encoder and a word-by-word output decoder (Makin et al., 2020, Nat Neurosci).

### Neural Output and Language Constraints

Phoneme or word probabilities can be jointly searched with a language model to reduce some transcription errors. A language model may make output more plausible, but may also change what the user intended to express. Final text accuracy and raw neural-unit recognition rate must be reported separately (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

### Construction of Neural Features and Time Scales

Intracortical recordings often extract threshold crossings (TC) and spike-band power (SBP) from electrode signals; cortical-surface recordings can use high-gamma activity (HGA) and low-frequency signals (LFS). These are observational features obtained from electrophysiological recording and signal processing, and are not equivalent to the precise firing sequences of individual neurons. The text system of Willett et al. combined threshold crossings and spike-band power as input to a recurrent network; the system of Metzger et al. estimated phonemes and other speech representations from ECoG (Willett et al., 2023, Nature, Fig. 2a; Metzger et al., 2023, Nature).

Let the threshold-crossing times detected for the $c$-th channel within the time window $[t,t+\Delta)$ be $\{\tau_j\}$; the count feature is

$$
n_c(t;\Delta)=\sum_j\mathbf 1[t\le\tau_j<t+\Delta].
$$

The unit of $n_c$ is counts; dividing by the window length (seconds) yields a count rate (counts/s). Detection rules, thresholds, retrigger limits, and filter bandwidth must be defined by the specific acquisition system. If the band-pass signal of a channel is $v_c[n]$, one within-window power estimate is

$$
p_c(t)=\frac1L\sum_{n\in\mathcal W_t}v_c[n]^2,
$$

where $L$ is the number of samples in the window; when the input is in microvolts, the mean squared value has units of $\mu\mathrm V^2$, and subsequent logarithm and normalization change the representation scale. These two formulas illustrate general feature definitions, not a reproduction of all signal-processing parameters of Willett et al.

The raw sampling rate, count binning, model input history window, model output step, and text submission interval must be distinguished. For example, a 20 ms bin and an 80 ms network output step can coexist; each output time step can use multiple sets of history bins. The latency of all signal filters or the time per word output cannot be inferred backward from the 80 ms value (Willett et al., 2023, Nature, Fig. 2a; Extended Data Fig. 5).

### Label Design Determines the Learning Task of Neural Decoding

| Label representation | Advantage | Cost and boundary |
| --- | --- | --- |
| Word class | Directly corresponds to text output; fixed-vocabulary tasks are easy to define labels for | The classification layer changes as the vocabulary grows; untrained words may have no class representation. |
| Phoneme | Combines speech units shared by multiple words into new words | Requires specifying a phoneme system, pronunciation variants, dictionary, and word boundaries; phoneme-to-text is not a one-to-one mapping. |
| Character | Can combine words with a smaller alphabet without fixing a complete vocabulary | Writing and pronunciation are not one-to-one; spelling and homophone ambiguity need extra handling. |
| Subword | Uses adjustable segmentation between vocabulary size and output length | Labels depend on the tokenizer and corpus; Chinese and English tokenization and word error rate definitions need separate handling. |

Moses et al. used 50 complete word classes, Makin et al. generated text word by word from an encoded representation, and Willett et al. used phoneme outputs; these are task-specific concrete routes and do not constitute a controlled experiment comparing the overall merits of label types. The character and subword rows describe optional engineering representations, and are not a claim that all the studies above used them (Moses et al., 2021, N Engl J Med; Makin et al., 2020, Nat Neurosci; Willett et al., 2023, Nature).

### Three Types of Neural Network Training Objectives

**Event classification.** If a word-production event $\mathcal W_j$ can be detected in the neural data and the label is a word class $y_j$, the cross-entropy objective can be written as

$$
\mathcal L_{\mathrm{word}}=-\sum_j\log p_\theta(y_j\mid X_{\mathcal W_j}).
$$

Real event detection and classification can be handled by different models; missed or false detections produce deletion or insertion errors downstream. The word classification of Moses et al. used neural activity from 1 s before to 3 s after the detection onset; this is the observation interval of a specific model and should not be treated as the latency of all real-time text decoding (Moses et al., 2021, N Engl J Med, Modeling).

**Monotonic sequence recognition.** The probabilities of legal alignments in the network's per-step distribution are summed, and the CTC loss is used to train phoneme or character sequences. The blank symbol is part of the alignment operation; if the system also has an inter-word silence label, the two have different meanings. Willett et al. did set both inter-word silence and CTC blank labels, which cannot be merged into one class in text preprocessing or evaluation (Graves et al., 2006, ICML; Willett et al., 2023, Nature, Fig. 2a).

**Autoregressive encoder–decoder.** The encoder produces a neural sequence representation, and the decoder predicts the next output from the target history and encoded result; training often uses negative log-likelihood:

$$
\mathcal L_{\mathrm{AR}}=-\sum_{u=1}^{U+1}
\log p_\theta(y_u\mid y_{<u},X),
$$

where the extra step can represent an end-of-sentence token. There is a conditional difference between using the true history during training and using self-predicted history during inference; sentence-level accuracy must be evaluated under actual autoregressive inference. If the encoder reads the complete sentence, an offline model cannot be directly interpreted as a real-time causal model. The study by Makin et al. used sentence-length neural sequence encoding and word-by-word decoding; the specific training objective and auxiliary tasks should be consulted in the original paper rather than replaced solely by this equation (Makin et al., 2020, Nat Neurosci, Decoding pipeline).

### Cross-Day Non-Stationarity and Calibration Strategies

When the distribution of neural features changes across sessions of the same participant, session-specific normalization or input mapping can reduce the effect of variation on a shared decoder. For the features $x_t$ on day $d$, a simplified input adaptation form is

$$
h_t^{(d)}=A_d\frac{x_t-\mu_d}{\sigma_d+\epsilon}+b_d,
$$

where $\mu_d,\sigma_d$ are dimension-wise statistics available during the adaptation phase, and $A_d,b_d$ are learnable mapping parameters. The division is performed per dimension, and $\epsilon$ is a small same-scale quantity to prevent zero variance. This equation is a conceptual expression of day-specific adaptation and does not reproduce the input-layer structure of the original paper.

The ablation results of Willett et al. showed that rolling normalization and day-specific input layers outperformed corresponding no-adaptation or shared-input-layer configurations in their cross-day data tests; using both intracortical feature types also outperformed using either alone (Willett et al., 2023, Nature, Extended Data Fig. 5). Card et al. used multi-day data for continuous calibration, demonstrating feasibility for long-term use by a single participant (Card et al., 2024, N Engl J Med).

Initial training, same-day supervised calibration, online adaptation using unlabeled historical signals, and evaluation after retraining with test answers must be distinguished. When comparing uncalibrated cross-day performance, the true labels of the test day should not be used for parameter fitting; if same-day calibration is allowed, the amount of calibration data and the temporal order of subsequent independent tests should be made explicit.

## Implementation Workflow and Key Parameters

1. **Task and label design:** Determine reading aloud, attempted speech, or free expression; record the prompt for each trial and any obtainable reference.
2. **Recording and processing:** Choose the neural recording method, channels, frequency bands, or count features; document sampling, windows, and normalization. For voiced tasks, check for contamination by non-neural signals.
3. **Training data split:** Split by trial, sentence, session, or participant, depending on the level of generalization to be validated.
4. **Model building:** Choose word classification, subword or phoneme sequence prediction, or direct text generation; define the training objective and output vocabulary.
5. **Search and online output:** Tune decoding search, dictionary, and language model; provide sentence-end detection, display, and correction mechanisms.
6. **Independent evaluation:** Report upstream and terminal error rates, speed, vocabulary conditions, data splits, and user-confirmed results of actual communication.

(Makin et al., 2020, Nat Neurosci; Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med)

| Parameter | Setting basis |
| --- | --- |
| Feature step (ms) and context window | Determined by neural features and target latency; document use of bidirectional models or future windows. |
| Label unit and vocabulary size | Affects output complexity, expressible content, and language-model interface; record words that cannot be covered. |
| Amount of training data | Record sentences, word count, actual acquisition duration, number of sessions, and number of participants; avoid treating repeated trials as independent participants. |
| Calibration / update strategy | Distinguish initial training, same-day calibration, cross-day updates, and supervised data permitted during testing. |
| Search parameters and end rules | Affect accuracy, insertion/omission tendency, and output latency; record the actual running configuration. |
| Text normalization | Fix rules for tokenization, case, punctuation, number formats, and handling of incomplete expressions. |

The above are recommendations for reproduction and evaluation records; there is no single best parameter configuration established jointly by these studies.

### Achievable Online System Boundaries

The running state of a text decoder can be explicitly decomposed into standby, attempted speech detected, provisional text generated, sentence submitted, and user correction. These are engineering state definitions for reproducing an online protocol, not the complete state machine of any study.

- The standby phase requires independent evaluation of false triggers during periods without speech. Testing only on cropped data with known sentence start and end cannot prove that unintended text will not be generated during continuous operation.
- Stepwise neural probabilities can serve as input to downstream search; changes in provisional text must be stored separately from the final submitted text.
- When sentence end is triggered by user action, a detector, or a specified task time mark, these should be recorded separately; offline performance with manually provided true sentence boundaries must not substitute for automatic end results.
- If a language model is used, the decoding system must save its vocabulary and score configuration; if speech readout is performed simultaneously, text accuracy and audio intelligibility remain different metrics.

The above recommendations are based on the event detection of Moses, the conversation and confirmation workflow of Card, and the evaluation scope for speech neuroprostheses proposed in the review by Silva et al. (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med; Silva et al., 2024, Nat Rev Neurosci).

## Performance Evaluation and Quality Control

### Discrete Sequence Error Rates

$$
\mathrm{WER}=\frac{S+D+I}{N}\times100\%.
$$

$S,D,I$ are the numbers of word substitutions, deletions, and insertions corresponding to the minimum edit distance with the reference text, and $N$ is the number of reference words. Character Error Rate (CER) and Phoneme Error Rate (PER) use characters and phonemes as units, respectively. Insertions can push the error rate above 100%; empty reference sentences need an explicit handling rule. The WER aggregated over all words and the median of per-sentence / per-block WER are not the same statistic (Graves et al., 2006, ICML; Card et al., 2024, N Engl J Med, Evaluation).

### Speed and Actual Communication

Output speed can be defined as

$$
R=\frac{60N_{\mathrm{out}}}{t_{\mathrm{s}}}\quad(\mathrm{words/min}),
$$

where $t_{\mathrm{s}}$ is the declared time span (seconds) and $N_{\mathrm{out}}$ is the number of output words in that span. If the number of correct words or target words is used as the numerator, this must be stated distinctly. Moses et al. reported speed for both all output words and correct output words, showing that the two conventions can differ (Moses et al., 2021, N Engl J Med, Fig. 2).

### Validation Levels

| Level | Question to answer |
| --- | --- |
| Independent trials of repeated sentences | Can text be predicted on trials of the same type of sentences not used in training? |
| Unseen sentences or new words | Can unseen word sequences be composed? Is the dictionary coverage sufficient? |
| Cross-session / cross-day | Can performance be maintained without test supervision or with a limited amount of calibration? |
| Cross-participant | Does it apply to different users? Is retraining needed? |
| Online free conversation | Can users express self-selected content and confirm or correct output? |

The split method must match the claimed level of generalization. The held-out repeated-sentence evaluation of Makin et al. and the free-conversation confirmation of Card et al. use different reference methods; judging overall technical merit by comparing error rates alone is invalid (Makin et al., 2020, Nat Neurosci; Card et al., 2024, N Engl J Med).

Additional implementation of a no-language-model baseline, a language-model-only baseline, a neural-feature perturbation control, and a microphone contamination check is recommended; training, tuning, and testing phases should remain isolated. In free conversation, if the reference comes only from the system output itself, it cannot be used as independent ground truth.

### Implementation and Aggregation Conventions of Edit Distance

Let the reference word sequence $r$ have length $U$, the predicted word sequence $h$ have length $V$, and let $D_{ij}$ be the minimum number of edits between two prefixes. Initialize $D_{i0}=i,D_{0j}=j$, and recurse as

$$
D_{ij}=\min\{D_{i-1,j}+1,\ D_{i,j-1}+1,\
D_{i-1,j-1}+\mathbf1[r_i\ne h_j]\}.
$$

The three terms correspond to deleting a reference word, inserting a predicted word, and matching or substituting. The final $D_{UV}$ is the total edit distance. The shortest path may not be unique; if the individual counts of insertions, deletions, and substitutions are further reported, the handling of tied optimal paths during backtracking must be specified; the total error rate is unaffected by such ties. This dynamic program is an implementable form organized from the definition of edit distance (Graves et al., 2006, ICML, §2.1).

The micro-average $\sum_i d_i/\sum_i N_i$ weights longer sentences more heavily; the sentence-level macro-average $\frac1M\sum_i d_i/N_i$ gives equal weight to each non-empty reference sentence; studies may also use the median over trial blocks. The two averages and the median are not interchangeable. As a constructed example: one sentence of 2 words with 1 error, and another of 8 words with 1 error, give a micro-average of 20% and a sentence-average of 31.25%. Any report must state which convention is used.

In free expression, trials without an obtained reference should be counted separately; content that is difficult to confirm must not be excluded first and then the error rate of the confirmable portion described as the true error rate of all conversation. Card et al. also used a user interface to obtain subjective sentence-level accuracy confirmation, representing an evaluation path different from prompted repetition (Card et al., 2024, N Engl J Med, Evaluation).

### Independent Verification of Acoustic Contamination

Roussel et al. reported that electrophysiological recordings can be contaminated by acoustic signals during voice production and sound perception tasks. For voiced neural text decoding, it is especially necessary to avoid treating signals generated by vibration or device coupling as the basis for neural decoding (Roussel et al., 2020, J Neural Eng).

It is recommended to save a synchronized microphone reference under the same recording conditions as the main task, check for abnormal spectral or temporal correspondence between neural features and sound, and combine non-vocal tasks, audio-only classification controls, and external-sound presentation controls. Microphone data can serve as a diagnostic reference in these checks, but if the system claims pure neural input, it should not be mixed into features during inference. Card et al. explicitly reported not using a microphone for decoding and checked for acoustic/vibration contamination (Card et al., 2024, N Engl J Med, Decoding Speech; Supplement S4.03). Specific contamination-check thresholds must be validated on the actual equipment; a universal value cannot be set.

### Research Protocol and Statistical Unit

It is recommended to retain per-sentence records, including participant, session, trial, task, reference source, whether used for training/adaptation, neural model version, language model version, provisional/final output, reference word count, edit distance, and time marks. Analyses with the session or participant as the statistical unit and estimates with the trial as the unit answer different questions; bootstrap confidence intervals over trials of a single case cannot be used to estimate cross-participant population differences. Card et al. pre-set independent evaluation blocks; Moses et al. reported median results over 15 sentence blocks. The study's own aggregation conventions should be preserved, without unjustified direct ranking (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

## Relationship to Brain-Computer Interfaces

This method lies in the decoding and output stages of a speech BCI, aiming to replace ineffective natural vocalization with readable text. Text can be further used for speech synthesis or computer input; these are output interfaces rather than additional neural observations. Card et al. demonstrated uses such as text display, speech readout, and computer input (Card et al., 2024, N Engl J Med, Speech Task Designs).

Task-specific speech decoding in existing studies is distinct from reading arbitrary thoughts. Evidence of prompted reading, attempted speech, or restricted free expression cannot be interpreted as universally and unsupervisedly recovering the full content of a person's thoughts.

## Representative Studies and Reproduction Information

| Study | Subjects and task | Decoding route | Main results and conventions |
| --- | --- | --- | --- |
| Makin et al., 2020 | Cortical-surface recordings, overt repeated sentences; 30–50 sentences per person, about 250 electrodes. | Recurrent encoder – word sequence decoder. | Held-out repeated-sentence set reached a mean WER as low as 3%; not equivalent to an open sentence set. |
| Moses et al., 2021 | One participant with paralysis and anarthria, 50-word vocabulary. | Attempted-word detection, word classification, language model, and Viterbi search. | Median WER of 25.6% (with LM) over 15 real-time sentence tasks; median speed of all output words 15.2 words/min. |
| Willett et al., 2023 | One participant with ALS, intracortical recordings, attempted speech. | Neural sequence to phonemes, word-level decoding. | 50-word vocabulary WER 9.1%; 125,000-word vocabulary WER 23.8%; decoding speed 62 words/min under attempted-vocalization condition; silently attempted condition reported separately. |
| Metzger et al., 2023 | One participant with severe limb paralysis and anarthria, high-density cortical-surface recordings, silently attempting to speak sentences. | Neural features to text, with additional speech and digital-avatar output. | Text branch median speed 78 words/min, median WER 25%; not the listening error rate of the audio output. |
| Card et al., 2024 | One participant with ALS and severe dysarthria, four 64-electrode arrays. | Neural phoneme prediction every 80 ms, combined with a multi-stage language model. | Day 1 accuracy 99.6% on 50-word vocabulary, day 2 accuracy 90.2% on 125,000-word vocabulary; 97.5% accuracy reported after further training, including prompted repetition and autonomous conversation. Free-conversation reference determined by multiple means, not equivalent to prompted ground truth. |

(Makin et al., 2020, Nat Neurosci, Abstract; Moses et al., 2021, N Engl J Med, Results; Willett et al., 2023, Nature, Abstract; Metzger et al., 2023, Nature, Abstract; Card et al., 2024, N Engl J Med, Speech Task Designs; Decoding Speech)

These results come from different subjects, tasks, and statistical conventions and are not suitable for direct ranking; the clinical studies in the table are mostly single cases and cannot estimate general clinical benefit.

### Verifiable Reproduction Entry Points

- Willett et al.: [public offline reproduction code](https://github.com/fwillett/speechBCI); the authors state it can reproduce the central recurrent-network decoding findings (Willett et al., 2023, Nature, Code availability).
- Metzger et al.: [main study code](https://github.com/UCSF-Chang-Lab-BRAVO/multimodal-decoding); [controlled data request](https://doi.org/10.5281/zenodo.8200782) (Metzger et al., 2023, Nature, Data/Code availability).

The code entry points were verified from the papers; the code was not executed nor subject-level data downloaded; complete reproduction still requires the corresponding versions, dependencies, and data permissions.

### Reproduction-Level Configurations of Key Studies

**Makin et al. (2020).** The study mainly analyzed 4 participants meeting the minimum requirement for repeated recordings. The picture-description dataset contained 30 sentences and MOCHA-1 contained 50; the paper evaluated on held-out repeated trials and studied transfer training sharing some network layers across participants. For the WER as low as 3%, it should be clarified that this is a result on the repeated-sentence set; the authors noted in the Discussion that model errors sometimes contained fragments of training sentences or even complete sentences, and that extension to more general language still requires further verification (Makin et al., 2020, Nat Neurosci, Results; Discussion).

**Willett et al. (2023).** The recurrent model used five gated recurrent unit (GRU) layers, output phoneme probabilities every 80 ms, and had additional inter-word silence and blank classes; upstream stages binned and smoothed threshold crossings and spike-band power. The paper's Extended Data Fig. 5 gives ablation results for rolling normalization, day-specific input layers, feature combinations, input kernel width, stride, number of layers, hidden dimensionality, and number of training days. These results show that configurations can be validated on fixed study data, rather than treating the optimal parameters as universal defaults.

The original paper published 10,850 attempted-speech-related neural recordings and additional orofacial task data available for reproduction: [Dryad data](https://doi.org/10.5061/dryad.x69p8czpq). This entry point comes from the paper's Data availability; files were not downloaded and training was not executed (Willett et al., 2023, Nature, Fig. 2a; Extended Data Fig. 5; Data availability).

**Card et al. (2024).** The published abstract reports 99.6% accuracy on the 50-word vocabulary task on day 1 after 30 min of neural training recordings; on day 2, 90.2% accuracy on the 125,000-word vocabulary after an additional 1.4 h of training. After further training, 97.5% accuracy and over 248 h of conversational use were reported, with an average speed of about 32 words/min. Raw neural recording duration, subsequent model computation, and actual usage time are distinguished here. The study is not a simple repetition of the same vocabulary condition; different disease courses, attempted-speech speed, implant locations, and language models all affect results (Card et al., 2024, N Engl J Med, Abstract; Discussion).

### Layered Interpretation of Task-Level Evidence

Principle feasibility (decoding on independent trials) is not the same as cross-sentence generalization (expressing unseen text), cross-sentence generalization is not the same as online autonomous use (being able to start, end, and correct independently), and long-term use by a single user is not the same as population clinical efficacy. The review by Silva et al. advocates standardized evaluation of accuracy, speed, and similar measures, and discusses issues still to be resolved for clinical translation of speech neuroprostheses. The original studies listed in this node serve to illustrate capabilities observed at each stage and cannot replace multi-center, appropriate-population, and long-term clinical validation (Silva et al., 2024, Nat Rev Neurosci).

## Applicability Limits and Failure Conditions

- Neural recordings may be affected by cross-day variation, channel changes, and task state, causing calibration failure.
- When label sources do not match neural activity, the model may learn prompt order or session regularities rather than the intended speech.
- Small-vocabulary and repeated-sentence tests may overestimate performance on new sentences, proper nouns, or open expression.
- A language model changes the output distribution, so fluent text does not necessarily correspond to true intent.
- Offline processing may use whole-sentence information; it is not equivalent to low-latency online communication.
- Single cases or limited samples cannot prove equal benefit across different etiologies, recording methods, languages, and clinical stages.

(Makin et al., 2020, Nat Neurosci; Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med). Some of the above are engineering risk checks arising from study tasks and validation methods, not a claim that all studies exhibited these failures.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Graves et al., 2006, ICML) | Alex Graves, Santiago Fernández, Faustino Gomez & Jürgen Schmidhuber. Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks | ICML 2006:369–376 | [DOI](https://doi.org/10.1145/1143844.1143891) | Original method paper | §2–4; sequence error rates and unknown alignment, not neural clinical data. |
| (Makin et al., 2020, Nat Neurosci) | Joseph G. Makin, David A. Moses & Edward F. Chang. Machine translation of cortical activity to text with an encoder–decoder framework | Nat Neurosci 23:575–582 | [DOI](https://doi.org/10.1038/s41593-020-0608-8); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10560395/) | Original human study | Abstract, Results, and Discussion support the encoder–decoder, 4-person repeated-sentence data, and limitations; not used as evidence of free expression. |
| (Moses et al., 2021, N Engl J Med) | David A. Moses et al. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria | N Engl J Med 385:217–227 | [DOI](https://doi.org/10.1056/NEJMoa2027540) | Original human study | Modeling, Sentence Decoding, Fig. 2; 50-word single case. |
| (Willett et al., 2023, Nature) | Francis R. Willett et al. A high-performance speech neuroprosthesis | Nature 620:1031–1036 | [DOI](https://doi.org/10.1038/s41586-023-06377-x); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/) | Original human study | Abstract, Fig. 2a, Extended Data Fig. 5, and Data/Code availability; attempted speech and specific vocabularies, single case. |
| (Metzger et al., 2023, Nature) | Sean L. Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control | Nature, 2023 | [DOI](https://doi.org/10.1038/s41586-023-06443-4); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | Original human study | Abstract, methods, data and code statements; multiple outputs require separate evaluation, single case. |
| (Card et al., 2024, N Engl J Med) | Nicholas S. Card et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | N Engl J Med 391:609–618 | [DOI](https://doi.org/10.1056/NEJMoa2314132) | Original human study | Decoding Speech, Evaluation, etc.; multi-day and conversation modes, single case. |
| (Silva et al., 2024, Nat Rev Neurosci) | Alexander B. Silva, Kaylo T. Littlejohn, Jessie R. Liu, David A. Moses & Edward F. Chang. The speech neuroprosthesis | Nat Rev Neurosci 25:473–492 | [DOI](https://doi.org/10.1038/s41583-024-00819-9); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11540306/) | Academic review | Abstract, Glossary, and evaluation framework; used for tasks, neurophysiology, and clinical boundaries, not replacing original efficacy evidence. |
| (Roussel et al., 2020, J Neural Eng) | Philémon Roussel et al. Observation and assessment of acoustic contamination of electrophysiological brain signals during speech production and sound perception | J Neural Eng 17:056028 | [DOI](https://doi.org/10.1088/1741-2552/abb25e); [Abstract entry](https://pubmed.ncbi.nlm.nih.gov/33055383/) | Original study | Research topic and abstract entry support acoustic contamination risk; specific contamination-detection algorithms not reproduced. |
