---
publish: true
aliases:
  - Speech decoding task and corpus design
  - Speech BCI experimental paradigm
  - Neural speech decoding task design
title: Speech Decoding Task and Corpus Design
description: Constructing interpretable speech tasks, training and evaluation corpora, and hierarchical supervision labels for speech brain–computer interfaces, covering phonological coverage, natural communication, acoustic timing, data splitting, and reproducible evaluation.
created: 2026-12-19T06:26:14.949Z
---

# Speech Decoding Task and Corpus Design

> **One-sentence introduction:** Speech decoding task and corpus design constructs the experimental data used to train and validate neural speech decoders by defining participants' speech behavior, cue timing, language materials, and independent references, and it makes explicit which speech content, modes of expression, and generalization claims a model can support (Silva et al., 2024, Nat Rev Neurosci; Willett et al., 2023, Nature; Metzger et al., 2023, Nature).

## Quick understanding

A [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Communication and Expression/Speech Brain-Computer Interfaces|speech brain–computer interface]] (Speech BCI) needs to learn the relationship between neural activity and speech output. To establish this relationship, an experiment can ask participants to repeat words, read aloud prescribed sentences, attempt to say content they cannot actually vocalize, or express communicative intent on their own. Training materials can be a limited word list, everyday phrases, sentences with sufficient phonological coverage, conversational corpora, and specific articulation tasks.

The choice of materials directly affects what information the model learns and what the evaluation conclusions mean. If training and testing use the same 30 sentences and only held-out repetitions are evaluated, the results show that the model can recognize new trials of this set of utterances; if the test sentences were never used to train the neural model, sentence-combination generalization is examined further. But even when the test sentences are new, the language model may already have seen the same text, or the lexicon may already have constrained all candidate words. Both cases need to be disclosed.

For participants who cannot actually vocalize, on-screen cues can provide the expected text, but they cannot provide the true moment at which each phoneme occurs, nor can they automatically provide true pitch, timbre, and prosody. Corpus design is therefore not merely producing a list of texts; it organizes task requirements, language coverage, neural recording, supervision information, and independent evaluation together (Makin et al., 2020, Nat Neurosci; Willett et al., 2023, Nature; Wairagkar et al., 2025, Nature).

## Method objectives and applicability conditions

### 1. Method object and maintenance boundaries

| Adjacent knowledge object | Main question | Part covered by this node |
| --- | --- | --- |
| Neural signal to text decoding | How are neural features converted into text? | Task, training labels, text corpus, and independent validation conditions |
| Neural signal to acoustic feature decoding | How are acoustic parameters or discrete speech units estimated? | Actual speech, surrogate acoustic labels, prosody and articulation task design |
| Connectionist temporal classification (CTC) | How is a sequence model trained without known alignment? | Construction of sequence labels and constraints on temporal length |
| Language-model-assisted neural speech decoding | How is the language prior used to complete the search? | Relationship between language model corpora and neural training and evaluation corpora |
| Speech neurophysiology | Which neural activity is related to speech production? | Provides the necessary basis for selecting tasks; the full brain-region mechanism is not elaborated |
| Real communication and speech neuroprostheses | Can the system help users complete communication? | Self-initiated expression, user confirmation, real-use tasks, and evaluation corpora |

This node discusses BCI tasks related to speech production and does not automatically classify character-by-character cursor selection, imagined handwriting, or recognition of arbitrary thought content as speech decoding. The main evidence comes from studies of cortical surface electrocorticography (ECoG) and intracortical neural recordings; these results cannot be used to infer directly that non-invasive EEG can achieve continuous speech decoding at the same vocabulary scale and speaking rate (Silva et al., 2024, Nat Rev Neurosci).

### 2. Inputs, outputs, and necessary conditions

- Inputs: target language, the participant's speech and communication abilities, experiment duration, and available neural recordings; texts, audio, images, or other stimuli required by the task; necessary behavioral and auxiliary measurements.
- Intermediate products: version-controlled corpus inventories, stimulus and trial protocols, pronunciation dictionaries, neural–behavioral synchronized recordings, raw and derived labels, and training/validation/test splits.
- Outputs: supervised samples usable for the specified decoding objective, independent evaluation materials, and a complete experimental definition.
- Necessary conditions: the participant can understand and perform the prescribed task, the reference text or behavior has a clear source, model training and test conditions are traceable, and supervision uncertainty is preserved.
- Limitations: when no measurable speech is available, true articulation boundaries and acoustic realization may be unobtainable; in that case only surrogate labels consistent with the evidence or sequence-level supervision can be used.

### 3. First determine which speech abilities are to be validated

| Objective | Main materials | What needs independent testing |
| --- | --- | --- |
| Fixed-word recognition | Limited word list, many repetitions | Unseen trials, class confusion |
| Limited-phrase communication | Short phrases relevant to actual communication | Full-phrase accuracy and usable semantic range |
| Continuous novel-sentence decoding | Diverse sentences, phonological coverage | Combinatorial generalization to unseen sentences, words, and contexts |
| Open-ended expression | Question answering, free conversation, user-selected content | Independent intent confirmation and out-of-lexicon expression |
| Speech synthesis | Available audio and acoustic supervision | Intelligibility, voice characteristics, natural timing |
| Prosody and paralinguistic control | Question/statement sentences, stress, pitch contrasts | Control of expression mode without changing the text |
| Self-initiated start and stop | Includes explicit non-speaking, free onset, offset, and cancellation | Erroneous output when uncontrolled, boundaries, and user authority |

These abilities require different tasks. A large open vocabulary is not direct evidence of open-ended expression; high accuracy on fixed cue sentences does not necessarily support self-initiated onset, natural conversation, or recovery of a real individual's voice timbre. Card et al. distinguish cued repetition from participant-paced conversation; Wairagkar et al. add separate prosody, pseudoword, and self-initiated answering tasks, providing original examples of this hierarchical design (Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature).

## Basic principles

### 1. Experimental definition of speech behavior

| Behavioral paradigm | Instruction to the participant | Observable reference | Main limitation |
| --- | --- | --- | --- |
| Overt speech | Actually say the prescribed content or express oneself autonomously | Synchronized audio, text transcription | Accompanied by movement, auditory feedback, and acoustic contamination |
| Quiet / whispered speech | Express in a low voice or whisper as prescribed | Partial acoustic information | Periodic fundamental frequency may be unobtainable; the vocal mechanism differs |
| Attempted speech | Make the best effort to produce speech, regardless of whether the actual sound is intelligible | Cue content, residual sound, or user confirmation | Neural activity and acoustic performance may not correspond completely |
| Silently attempted speech | Make the best effort to speak but produce no sound | Cues, independent confirmation | No true acoustic timing; acoustic ground truth cannot be measured directly |
| Mime (silent articulation) | Attempt to move the articulators without trying to vocalize | Video, measurable movement, or cues | The movement goal differs from that of attempted vocalization |
| Imagined / Inner speech | Produce speech internally per the actual protocol, without requiring overt articulation | Cues and user report | Precise onset and offset, content, and actual strategy are relatively difficult to verify independently |
| Non-speech orofacial movement | Prescribed lip, tongue, jaw, and similar movements | Movement cues or movement reference | Cannot be automatically equated with continuous speech |

The terminology is organized following the distinctions among speech tasks in the review by Silva et al.; inner speech may have different experimental definitions, and this node does not treat it as a synonym for silently attempted speech. Metzger et al. add separate orofacial movement and emotional expression tasks; Wairagkar et al. distinguish attempted vocalization from mime. Experimental reports should retain the actual instruction rather than writing only "silent speech", so that it remains possible to judge which behavior the participant actually performed (Silva et al., 2024, Nat Rev Neurosci; Metzger et al., 2023, Nature; Wairagkar et al., 2025, Nature).

### 2. Neural activity, language materials, and true supervision

Let $P_i$ be the cue text of trial $i$, $U_i$ the content the participant actually expressed or attempted, $X_i$ the neural feature sequence, $S_i$ the synchronized actual speech (if present), $A_i$ the acoustic target or surrogate, and $Y_i$ the model training label.

The general relation is:

$$
X_i \longrightarrow \widehat Y_i,\qquad
Y_i=\mathcal T(P_i,U_i,S_i;\eta),
$$

where $\mathcal T$ denotes the label-generation rule adopted by the researchers, and $\eta$ includes the transcription, pronunciation dictionary, alignment, and acoustic extraction configurations. $P_i$ and $U_i$ may differ, for example when a participant misreads, restarts, omits words, or chooses to withdraw. $\widehat Y_i$ is the model output, not independent ground truth.

In overt tasks, $U_i$ can be checked against the actual sound and a transcription can be generated; in attempted-speech tasks, sequence labels may be established only from the cue and user confirmation; in free conversation, the text the user intended to express should be obtained independently, or the cases in which this cannot be confirmed should be recorded. If the model's final output is used as a training or evaluation reference, it must be marked as a model-generated pseudo-label and can no longer serve as ground truth for an independent accuracy rate.

### 3. Different levels of corpora

| Corpus level | Purpose | Does it necessarily contain neural data |
| --- | --- | --- |
| Candidate text pool | Provides selectable experimental materials | No |
| Neural training corpus | Completed by participants and paired with neural recordings | Yes |
| Neural validation corpus | Used to select the decoder and hyperparameters | Yes |
| Neural test corpus | Frozen and then evaluated independently | Yes |
| Language model training corpus | Establishes text statistical priors | No |
| Pronunciation dictionary | Mapping from text to phonemes, syllables, and so on | No |
| Acoustic reference corpus | Extracting acoustic parameters, training a vocoder, or generating supervision | Not necessarily |
| Real communication corpus | Authentic communication material selected or confirmed by the user | Depends on the task |

For example, the 1024-word general corpus of Metzger et al. contains 13,463 sentences, and not all of these sentences were collected as neural training trials; the 125,000-word decoding lexicon of Willett et al. is far larger than the number of distinct words in the text actually used to train a specific participant. The size of the candidate pool, the amount of corpus actually recorded, and the size of the search lexicon should be reported separately; the size of the language model vocabulary cannot be equated with neural training coverage (Metzger et al., 2023, Nature, Sentence sets; Willett et al., 2023, Nature).

### 4. Label granularity and linguistic structure

| Label unit | Training material requirements | Evaluation boundary |
| --- | --- | --- |
| Word | Sufficient words and contexts | A fixed classification layer may not support untrained words |
| Character | Text and transcription conventions | Characters and pronunciation are not in one-to-one correspondence |
| Subword | Fixed tokenizer, training corpus | Segmentation varies with the tokenizer |
| Phoneme | Pronunciation dictionary, phoneme distribution, context | Abstract phonological categories differ from actual acoustic realization |
| Base syllable and tone | Syllables, tones, and language variants | Tone languages such as Mandarin need to consider phonological and acoustic variation |
| Discrete speech unit | Audio, frozen unit-extraction model | Unit categories are not directly interpretable physical quantities |
| Continuous acoustic frame | Aligned reference speech and acoustic extraction parameters | Surrogate acoustic targets cannot be treated as the participant's true speech |

From limited-vocabulary classification to phoneme-sequence modeling, the emphasis of corpus design changes: the latter can exploit phonemes and articulation patterns shared by different words, but still needs sufficient coverage of how phonemes behave in different preceding and following contexts. The appearance of a phoneme in neural training does not mean that it has been adequately learned under all conditions of connected speech, stress, and speaking rate (Silva et al., 2024, Nat Rev Neurosci; Willett et al., 2023, Nature).

### 5. Quantitative definition of corpus coverage

Let the target unit set $\mathcal P$ contain the phonemes or syllable–tone combinations to be studied, and let the cumulative number of occurrences of unit $p$ in the corpus be $n_p$. A minimum-count coverage can be defined as:

$$
C_m=\frac{|\{p\in\mathcal P:n_p\ge m\}|}{|\mathcal P|}.
$$

Here $m$ is a prespecified minimum number of occurrences. $m=1$ only verifies whether a unit has ever occurred; $m>1$ further constrains low-frequency categories. The actual count distribution, the minimum count, and several quantiles should be reported rather than only the coverage rate. This is an experimental-design statistic, not a proven general sample-size standard.

For phoneme combinations, a set of binary or ternary contexts $\mathcal G$ can be defined, and coverage computed in the same way. For example, if the phoneme sequence in a sentence is $(p_1,\ldots,p_L)$, the binary combinations are $(p_j,p_{j+1})$. Whether to count across word boundaries and whether to retain silent phonemes and stress marks must be determined in advance; otherwise coverage rates of different corpora cannot be compared.

A constructed example: a language task has 40 target unit classes, the corpus contains 38 of them, and 32 of these occur at least 10 times; then $C_1=95\%$ and $C_{10}=80\%$. These two statistics support different claims, and one cannot report only 95% and then assert that the corpus is balanced for training.

External corpora used in phonological research contain reusable design ideas. TIMIT contains 630 American English speakers with 10 phonetically rich sentences each, and provides time-aligned orthographic and phonetic transcriptions; its predefined splits consider phonetic and dialectal coverage. But TIMIT is an acoustic-phonetic database, not a neural recording database; its speakers and recording duration cannot be counted as the training volume of BCI participants (LDC, LDC93S1).

### 6. Trade-off between coverage and naturalness

When selecting a corpus, simply maximizing the count of rare phonemes may lead to unnatural sentences; simply sampling high-frequency colloquial speech may leave some phonemes, tones, or low-frequency content insufficient. Corpus subsets can be assigned to different purposes, instead of requiring a single list to achieve all objectives at once.

| Subset | Priority objective | Illustrative content |
| --- | --- | --- |
| Calibration subset | Stable, short, repeated, confirmable | Words, common syllables, short sentences |
| Phonological coverage subset | Low-frequency units and diverse contexts | Sentences containing the target phoneme combinations |
| Natural speech subset | Close to the real domain of use | Natural conversation transcripts, common short phrases |
| Augmentative and alternative communication (AAC) subset | The user's actual needs | Care, location, basic needs, correction |
| Difficult challenge subset | Known ambiguities, rare content | Proper nouns, numbers, homophones, pseudowords |
| Prosody and expression subset | Acoustic variation beyond content control | The same text with different stress and intonation |
| No-target-speech subset | Verification of erroneous output and of start/stop | Silent reading, rest, other non-controlled activity |

Metzger et al. explicitly separate AAC phrases from the general-vocabulary sentence set; Moses et al. include participant-requested words and care-related words in the limited word list. These are examples of designing actual communicative value and corpus constraints together (Metzger et al., 2023, Nature; Moses et al., 2021, N Engl J Med).

### 7. Corpus selection under a time budget

If candidate sentence $s$ contains target unit $p$ a number of times $a_{sp}$, is expected to take $c_s$ (seconds), and the desired minimum count is $m_p$, the selection problem can be expressed as:

$$
\min_{\{z_s\}}\sum_s c_sz_s
\quad\text{subject to}\quad
\sum_s a_{sp}z_s\ge m_p,\quad p\in\mathcal P,
$$

where $z_s$ is the number of repetitions scheduled for that sentence and may be a non-negative integer; a design in which each sentence is selected only once can restrict $z_s\in\{0,1\}$. This is an engineering formulation as an integer program; it does not imply that corpus design has a single optimal objective, nor is it the specific algorithm of any published BCI study.

In practice, sentence length, naturalness, word frequency, class balance, participant familiarity, sensitive or uncomfortable content, and session fatigue also need to be constrained. A greedy selection can be used: according to the current coverage deficit, first add the sentences that increase effective coverage the most per unit time; after the coverage threshold is reached, add natural expression materials. Any unreachable objective or insufficient remaining supply of low-frequency units should be recorded explicitly.

For tasks in which medical recording time is already limited, the 2025 Mandarin decoding protocol of Zhang et al. provides a dedicated construction procedure for limited syllable–tone materials, showing that corpus selection should be combined with the recording budget; its specific repetition counts are not a default requirement for other devices or language tasks (Zhang et al., 2025, STAR Protoc).

### 8. From sentence-level labels to temporal alignment

Connectionist temporal classification (CTC) can use an ordered label sequence without requiring true frame-by-frame phoneme boundaries. Let the target have $U$ labels, among which adjacent identical labels form $r$ pairs, and let the encoder output have $T$ time steps. Under the standard CTC collapse rule, a valid alignment requires

$$
T\ge U+r.
$$

Each pair of consecutive identical labels needs at least an intervening blank. This inequality follows from the CTC path constraint and is a necessary check of data usability, not a guarantee of sufficient model learning. Longer sentences, repeated phonemes, and encoder downsampling can all make alignment infeasible. Metzger et al. used CTC to handle silently attempted speech without true phoneme boundaries, supporting this form of sequence supervision (Metzger et al., 2023, Nature, Phone decoding).

Note that the CTC blank is a model alignment symbol, not a ground-truth marker of actual silence. Using the cue text to generate a phoneme sequence for training does not mean that the accurate onset and offset of each phoneme have been obtained, and the peaks in the CTC best path certainly cannot be regarded directly as independently measured articulation events.

If the task requires continuous acoustic frame prediction, an explicit temporal mapping between neural windows and acoustic reference frames is usually also needed. When true speech is unavailable, a surrogate voice can be constructed and an estimated alignment adopted, but such labels carry additional uncertainty. Wairagkar et al. used a synthetic reference and estimated alignment when a true intelligible target voice could not be obtained, and did not treat it as a measured target acoustic trajectory (Wairagkar et al., 2025, Nature).

## Implementation workflow and key parameters

### 1. Participants, target language, and actual communication needs

Before the experiment, record the information relevant to task interpretation:

- Language, dialect, literacy, and comprehension ability, and whether translation, speech cues, or reading assistance are needed.
- The nature of the speech impairment, observable residual sound, orofacial movement, and available means of confirmation.
- Actual usage scenarios and priority communication content, such as care, general conversation, or specific professional vocabulary.
- Acceptable session length, fatigue, need for eye-movement control, feedback mode, and pause rules.
- Authorization, privacy, and licensing conditions for data collection and external corpora.

A disease name alone is insufficient to determine task feasibility. Dysarthria, anarthria, and language comprehension/expression disorders need to be described separately; it cannot be assumed that everyone with a motor speech impairment can read aloud all visual texts. For those who cannot reliably use an eye tracker or button, a start, stop, and confirmation mechanism that is actually usable must be chosen (Silva et al., 2024, Nat Rev Neurosci).

Users can participate in selecting core phrases and unsuitable materials. Free conversation and historical voice recordings may contain personally sensitive content and should be stored and shared according to authorization, rather than treating arbitrary private conversations as public training material.

### 2. Choosing the experimental task structure

#### Word and syllable repetition

Using explicit words or syllables as independent targets is suitable for establishing basic category models and pronunciation-related neural representations. Record the number of actually valid repetitions per class, randomize the order, and check for differences in condition difficulty. If the task contains only a fixed set of 50 words, a word absent from the classification layer may be impossible to output; even if the language model knows the word, it cannot be treated directly as a recognizable class.

Moses et al. used a 50-word isolated task to establish word detection and classification, and a sentence task to examine combinatorial output. In their isolated-word trials, attempted speech was cued by a visual color change after a 2-second preparation period; that duration is a study-specific configuration, not a general preparation period (Moses et al., 2021, N Engl J Med).

#### Instructed-delay copy task

A typical trial:

1. Present the target text or sound.
2. Preparation period: read and prepare the utterance; the target output should not be produced early.
3. Go cue: attempted vocalization is permitted, expressed at the prescribed or self-selected rate.
4. Offset: terminated by participant confirmation, automatic detection, or a preset timeout.
5. Feedback: predicted text may be displayed, audio may be played, or no prediction provided.
6. Inter-trial rest, with recording of errors, retries, and discomfort.

This design separates reading the cue from the execution phase in time, which helps record clear trial boundaries, but it cannot directly obtain the true speech onset time. The preparation period may also contain language planning activity, and whether it enters the model input must be defined according to the research objective. Willett and Card et al. used this copy paradigm, and Wairagkar et al. also adopted a delay task that the user can end (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature).

#### Continuous sentences and natural speaking rate

Place multiple words in natural sentences for continuous production, and record true or surrogate timing. Fixed short sentences help control experiment duration; natural conversational sentences are better suited to studying cross-word coarticulation and combinatorial generalization. If active pauses between words are required to assist tokenization, this should be stated explicitly as a controlled-rate condition.

In the 1024-word general sentence set, Metzger et al. required participants to insert pauses of about 300–500 ms between words, whereas on other targets they attempted silently at a natural rate. Different pause instructions affect the timing information used by the model and the actual communication speed, and all tasks cannot be merged into an unconstrained natural speaking rate (Metzger et al., 2023, Nature, Sentence sets).

#### Self-initiated expression and conversation

Participants choose the content themselves and can answer questions, express needs, chat, or operate real applications. Task onset may be controlled by the user, by device detection, or by the experimental program; who decides the speech content and who decides that the system starts decoding should be recorded separately.

The conversation mode of Card et al. allows participants to decide the content of expression themselves, but the output is still constrained by a lexicon of about 125,000 words. This is an example of self-initiated expression coexisting with a limited lexicon (Card et al., 2024, N Engl J Med, Speech Task Designs).

Free conversation does not always have an independently observable reference text. Depending on the abilities the user retains, it is advisable to use an independent input channel for confirmation, post hoc sentence-by-sentence correction, intelligible residual speech, or another prespecified reference. If the user merely confirms that "the system output is correct", this can support a confirmation success rate but may not be sufficient to compute a precise WER over all errors. Do not provide the user's target text to the decoder before prediction in order to obtain ground truth.

#### Speech, prosody, and mode-of-expression challenges

To test whether speech decoding goes beyond text recognition, tasks should be designed that vary expression under the same or controlled linguistic content:

| Objective | Design approach | Independent evaluation |
| --- | --- | --- |
| Question/statement sentences | Same word order, intonation changed by instruction | Listener discrimination, pitch contour, instruction completion |
| Stress | Different target stressed word in the same sentence | Stressed-position identification, relative intensity or pitch |
| Speaking rate | Fast/slow attempts on the same text | Actual synthesized duration, syllable rhythm |
| Pseudowords | Words composed of legal phonology but absent from the common word list | Phoneme, syllable, or auditory discrimination accuracy |
| Letter spelling | Spell out a word rather than saying it directly | Letter-sequence accuracy |
| Non-lexical expression | Interjections, exclamations, or prescribed non-speech sounds | Target class and acoustic properties |
| Pitch control | Specified pitch change or a simple melody | Relative pitch or interval performance |

Wairagkar et al. used several of the above tasks to test continuous voice synthesis and noted that the precise timing of prosodic modulation lacks true supervision. Their intonation training used cue-based grouping, time warping, and manual annotation to obtain surrogate intervals. Thus, being able to change the generated voice on instruction does not equal having measured the precise neural onset of the participant's actual prosody (Wairagkar et al., 2025, Nature, Experimental paradigm, Decoding paralinguistic voice features).

### 3. Candidate corpus compilation and review

When establishing a corpus version, the text sources, licenses, applicable languages, sampling and filtering rules should be retained. External texts may contain unsuitable, outdated, duplicated, or fragmentary sentences, which need to be reviewed according to the research objective, with deletion reasons and versions recorded.

Metzger et al. first selected vocabulary-constrained material from social media and movie dialogue corpora, then filtered out unsuitable texts and retained sentences of 4–8 words; some punctuation or pause structure within sentences was further removed during training. This workflow shows that the suitability, length, and speech timing of a corpus can all affect the experiment, and versions should be retained when the corpus is subsequently changed (Metzger et al., 2023, Nature, Sentence sets).

The following fields are recommended for retention:

| Field | Meaning |
| --- | --- |
| `utterance_id` | Stable identifier of the language material |
| `raw_text` | Original text, preserving the source format |
| `display_text` | Content actually presented to the participant |
| `normalized_text` | Normalized text used for evaluation and training |
| `language/dialect` | Language and dialect |
| `pronunciation` | Phoneme, pinyin, syllable, or other pronunciation labels |
| `source/license` | Source and license |
| `purpose` | Calibration, phonological coverage, AAC, natural sentences, and so on |
| `word_count/unit_count` | Length under the prescribed tokenization and label definitions |
| `speaker/reference` | Source of actual or reference speech |
| `split/group_id` | Prespecified split and grouping of repetitions/variants |
| `version` | Version of the corpus, dictionary, and normalization configuration |

This is an auditable engineering data structure, not the fixed format of any existing BCI dataset.

### 4. Pronunciation dictionaries and text normalization

For languages such as English, phoneme labels can be generated from a pronunciation dictionary or by grapheme-to-phoneme (G2P) conversion. However, the same written form may have several pronunciations, and homophones may correspond to the same phoneme sequence. The dictionary version, pronunciation variants, stress, syllable boundaries, and out-of-vocabulary handling should be retained.

For any language, the following must be determined in advance:

- Handling of case, punctuation, numbers, abbreviations, dates, proper nouns, and spoken fillers.
- Transcription rules for repetitions, restarts, hesitations, incomplete words, and unclear articulation.
- Whether phoneme or syllable labels are the dictionary citation form or the phonetic realization after actual auditory discrimination.
- Whether text tokenization and sentence boundaries are consistent with the decoding lexicon, the language model, and the final evaluation.

For example, the number "2026" can be read as digit-by-digit numbers, as a year, or in another language-conventional form; if the displayed form differs from the actual pronunciation, the original text, the pronunciation, and the evaluation convention must be stored. Rules cannot be modified ad hoc only when a certain form appears in the test output.

When phoneme substitutions occur or the actual speech is inconsistent with the cue, and a reliable actual sound can be obtained, both the cue and the true transcription should be retained according to the research objective. If training still uses the cue as supervision, the mismatch of that trial needs to be registered, and the true observation must not be overwritten by the expected behavior.

### 5. Dedicated design for Mandarin and tone languages

Mandarin word recognition depends not only on initials, finals, or base syllables but also on lexical tone and linguistic context. The same base syllable with different tones may correspond to different characters and words; the same toned syllable may also correspond to several Chinese characters. Therefore, syllable coverage, tone coverage, syllable–tone combinations, and homophone ambiguity in context need to be considered separately.

Let $\mathcal S$ be the set of base syllables and $\mathcal T$ the set of tones; the combinations permitted in the actual language are $\mathcal C\subseteq\mathcal S\times\mathcal T$. Define the count matrix

$$
N_{s,t}=\#\{\text{labels in the corpus whose base syllable is }s\text{ and whose tone is }t\}.
$$

Check the minimum counts in each row, each column, and the permitted combinations. It cannot be mechanically assumed that all theoretical syllable–tone combinations are valid in the target language. Dictionary tones, contextual tone sandhi, and actual acoustic realization need to be retained separately; if the participant whispers or has no identifiable pitch, using canonical tone annotation can only demonstrate the intended tone category, not a measured fundamental-frequency trajectory.

The 2025 protocol of Zhang et al. designed the following materials for a specific intraoperative ECoG experiment: 10 high-frequency monophthong open syllables and 4 tones, forming 40 toned characters, used to construct 29 words/phrases and 10 sentences. The protocol proposes repetition requirements based on a recording budget of about 30 minutes and uses Praat to annotate the actual audio, syllable boundaries, and tones. For whispered speech with unidentifiable pitch, the protocol adopts the canonical pronunciation tone. This annotation approach is a necessary surrogate choice, not an actual acoustic measurement.

This configuration covers only a limited phonological space; the 10×4 study word list should not be taken directly as a complete design for Mandarin speech BCI, nor should the repetition recommendation of the original study be taken as a minimum sample-size standard across individuals, devices, and tasks (Zhang et al., 2025, STAR Protoc, Experimental material preparation, Phonetic and phonological annotation).

### 6. Recording time budget, repetition counts, and actual coverage

Let the average preparation time for task class $s$ be $d_s$, the execution duration $v_s$, the inter-trial interval $i_s$, and the planned number of trials $N_s$; then the basic duration can be estimated as

$$
T_{\mathrm{planned}}=\sum_s N_s(d_s+v_s+i_s)+T_{\mathrm{break}}+T_{\mathrm{calibration}}.
$$

The actual recording duration also includes incomplete trials, equipment pauses, recalibration, and anomalous trials. Total time on site alone cannot represent the duration of valid speech neural supervision.

A constructed example: 240 trials with 2 s preparation, 4 s average execution, and 1 s interval give an average of 7 s per trial, totaling 28 min; if there are additionally 12 min of rest and calibration, the total session time is about 40 min. The expected valid execution period is then 16 min, not 40 min. The above is a time-budget calculation example, not the actual protocol of any study or a clinical dosing recommendation.

Corpus quality checks should be based on the trials the participant actually completed. If most trials of a low-frequency phoneme planned to occur 10 times are excluded because of fatigue or annotation problems, the actual training coverage may be insufficient. It is advisable to update the valid counts per session, but the frozen test sentence list must not be changed because test results are poor.

### 7. Synchronization of acquisition and labels

It is advisable to store a common timeline for the neural recording, on-screen cues, actual acoustic input, video or available orofacial movement, auxiliary sensors, and user confirmation. At minimum, distinguish the following events:

| Event | Available source |
| --- | --- |
| `prompt_onset` | Actual display or sound cue |
| `go_cue` | Permission to start, not the true speech onset |
| `speech_onset` | Actual measurable speech onset |
| `attempt_onset_estimate` | Estimate derived from a surrogate or report |
| `word/phone_boundary` | Manual, forced-alignment, or estimated boundary |
| `speech_offset` | End of actual sound, if present |
| `user_done` | User ends or confirms |
| `decoder_commit` | System commits a prediction |
| `audio_playback` | Actual appearance of device-generated sound |

Using a user's eye-movement selection of "Done" can make the trial-end permission explicit, but it does not mean that the true end of the user's last vocalization coincides exactly with the button press or fixation. An automatic termination detector is also not independent ground truth; if the end is decided by a model, its output and separately obtained reference evidence should be retained.

The mapping between neural and acoustic time axes can be described by

$$
t_{\mathrm{neural}}=a\,t_{\mathrm{audio}}+b
$$

for a fixed offset and approximate linear clock drift. $a$ is dimensionless and $b$ is in seconds. Actual measurements should use synchronized events to verify the offset, drift, and residuals; identical file start times do not prove that the two devices have no latency.

### 8. Audio labels and differing supervision reliability

| Type | Actual basis | Conclusions it can support |
| --- | --- | --- |
| Measured synchronized speech | Record of the participant's actual vocalization | Comparison against true acoustic variation and transcription |
| Canonical text label | Prescribed cue and task confirmation | Decoding of the prescribed target sequence |
| Manual audio annotation | Actual audio, auditory discrimination, or spectrogram | Syllable/phoneme boundaries within annotation precision |
| Forced alignment | Audio, transcription, and alignment model | Model-estimated boundaries, requiring manual or independent verification |
| Surrogate reference audio | Other speakers or text-to-speech | Reference acoustic representation of the target language content |
| Estimated time warping | Matching reference audio based on available signals | Supervision under the estimated correspondence |
| Free-conversation confirmation | User report, available communication channel | Confirmed content and reference uncertainty |
| Model pseudo-label | Output of another neural model | For semi-supervised or adaptation use, not independent test ground truth |

When there is no actual vocalization, true phoneme boundaries that do not exist should not be filled in. Intervals, degrees of uncertainty, and sources can be stored; for sequence models, unknown boundaries need not prevent the use of reliable sentence-level labels.

When actual audio is used as the reference, acoustic contamination must also be checked. A high correlation between the neural signal and the microphone is not necessarily evidence of neural coding; it may be caused by device or mechanical coupling. The Mandarin protocol of Zhang et al. explicitly requires checking for anomalous correlations and waveforms between audio and ECoG during data acquisition, excluding irrelevant vocalizations, and using training data for electrode selection. It is advisable to set up non-vocalization and acoustic controls, and to record whether audio enters the inference model (Zhang et al., 2025, STAR Protoc, Neural data recording, Phonetic and phonological annotation).

### 9. Multi-level splitting of training, validation, and test

Independence at different levels requires different groupings. Overlapping neural windows cannot be randomly assigned to different sets, nor can generalization to new sentences be claimed from results on independent trials of repeated sentences.

| Split level | Objects not used for training in the test | Claims it can support |
| --- | --- | --- |
| Window | Some time windows | If they overlap training windows, independence is insufficient |
| Trial | Fully recorded repeated trials | New neural trials of the same material |
| Sentence | Normalized text and all its repetitions | Unseen sentences composed of known linguistic units |
| Word | All neural training instances of the specified words | Combinatorial decoding of words unseen in neural training |
| Context | Phoneme combinations, sentence patterns, or topic groups | Generalization to the held-out linguistic structure |
| Session | A complete recording day or block | Cross-day transfer or performance after the specified calibration |
| Participant | Data of all target participants | Performance across individuals or under the specified adaptation conditions |
| Task | Switching from copying to self-initiated expression, and so on | Applicability to a change in task distribution |

It is recommended to freeze the test corpus before trial acquisition and model training, and to use stable IDs to group all repetitions and case and punctuation variants. If the research objective is to preserve unseen phoneme combinations, check whether the same sequence was formed through different words during training; if the objective is unknown sentences but all words appeared in training, this is a reasonable combinatorial generalization setting and does not require holding out all words as well.

The study by Makin et al. used held-out trials of 30–50 repeated sentences; Willett et al. emphasized that the test sentences were not repeated in the neural training set. The two evaluate task abilities at different levels (Makin et al., 2020, Nat Neurosci; Willett et al., 2023, Nature).

### 10. Independence of language models and external corpora

Four questions must be registered separately:

1. Do the test sentences appear in the neural training corpus?
2. Do the test words appear in the neural training corpus?
3. Do the test sentences appear in language model training, fine-tuning, task lexicons, or candidate templates?
4. Can the test words be expressed in the final search lexicon and output tokenizer?

For the third item, if the source of the language model is opaque, the absence of test sentences cannot be guaranteed, and the inability to verify this should be recorded truthfully. If the language model was built from a sentence bank known to the experimental task, this is not necessarily an error, but the object being evaluated is then a system with a sentence-bank prior, not fully unknown text decoding.

It is advisable to perform exact duplicate checks on normalized text, and at the same time to check near-duplicates, shared templates, contiguous n-gram overlap, and topical relatedness according to the research objective. For example, set Jaccard similarity can be used as an auxiliary quantity for near-duplicate screening:

$$
J(A,B)=\frac{|A\cap B|}{|A\cup B|}.
$$

$A,B$ can be taken as the sets of word or character n-grams of two sentences. This metric is affected by length, tokenization, and the handling of repeated items, and does not represent semantic similarity; no universal threshold can be set to decide data leakage automatically. The check results should be stored and reviewed against the predefined research objective.

The Mandarin protocol of Zhang et al. explicitly uses the transition probabilities of both the general corpus and the task corpus in the language model, and discusses the effect of task-specific probabilities. Its output results must therefore be understood under the conditions of limited materials and a task language prior (Zhang et al., 2025, STAR Protoc, Language model training and integration).

### 11. Feedback conditions, real operation, and user control

The same cue materials may produce different neural activity and user behavior with no feedback, online text feedback, or synthetic voice feedback. It needs to be registered separately when feedback is visible or audible, whether it can be corrected, whether the screen must be watched, and when the final sentence is committed.

It is advisable to store intermediate training output and the finally committed text separately. For attempted-speech BCI, users may adjust their speaking rate and articulation strategy after hearing the synthesized voice; such real closed-loop data differ from training without feedback. When evaluating a new decoder, data collected under feedback from an old model should not be interpreted directly as the new model's actual online behavior.

If a system claims to enable self-initiated communication, it also needs to cover conditions such as not speaking, reading cues, listening, preparing but not starting, cancelling, and resting between conversations, and to record false starts and unintended text or sound during uncontrolled periods. Computing WER only on trimmed speech trials cannot validate this kind of control authority.

### 12. Checklist of reproducible parameters

| Parameter | Unit/form | Recording requirement |
| --- | --- | --- |
| Task and language | Operating instructions, language variant | Actual behavior and target scope |
| Word list, phonemes, and syllables | Count, version | Candidate, recorded, and search word lists counted separately |
| Corpus length distribution | Characters, words, phonemes, s | Mean, quantiles, maximum length, and task grouping |
| Repetition and coverage | Times, % | Planned and actually valid data counted separately |
| Cue mode, preparation period | ms, s | Text/audio/other, actual onset timestamp |
| Start and termination | Trigger mechanism | Distinguish permission time from true behavioral boundary |
| Supervision source and quality | Raw, surrogate, estimated, unknown | Uncertainty, transcription, and alignment rules |
| Neural, audio, and synchronization | Hz, ms, clock | Actual configuration and error |
| Feedback and correction | Display, audio, user confirmation | Actual presentation and commit mechanism |
| Data split | Stable IDs, seeds, groups | Repetition, session, sentence, word, and external corpus checks |
| Normalization and lexicon | Version, rules | Fixed training and test text conventions |
| Recording budget | min, sessions, trials | Actual valid supervision separated from rest and calibration |

## Performance evaluation and quality control

### 1. Corpus quality should precede model evaluation

For each corpus subset, it is advisable to generate a separate audit table:

- The actual number of distinct sentences, distinct words, and phonemes/syllables/tones.
- The occurrence count of each label and long-tail coverage.
- The number of valid trials, sessions, and recording duration for each task.
- The proportion of mismatches between cue and actual expression, unknown references, invalid audio, and annotation failures.
- Overlap statistics for training and test sentences, words, and contexts.
- Test lexicon coverage, external corpora used by the language model, and unverified items.

Let the set of reference words in the test be $V_{\mathrm{test}}$ and the outputtable lexicon be $V_D$; then the type coverage is

$$
C_{\mathrm{type}}=\frac{|V_{\mathrm{test}}\cap V_D|}{|V_{\mathrm{test}}|}.
$$

If the number of occurrences of all words in the test is denoted $n(w)$, the token coverage is

$$
C_{\mathrm{token}}=
\frac{\sum_{w\in V_D}n(w)}{\sum_w n(w)}.
$$

Type coverage reflects how many distinct words can be output, whereas token coverage reflects the coverage of actual reference word occurrences. For rare words with high communicative value, even a very high token coverage may still fail to meet the user's needs. Lexicon coverage also does not prove successful neural recognition of a word; it only indicates that an outputtable candidate exists.

If a hard lexicon constraint forbids output of any out-of-lexicon reference word, and the final evaluation uses the same word-level tokenization rule, then every out-of-lexicon reference word cannot participate in a zero-cost match, and the token OOV proportion constitutes a lower bound on WER under that condition. Character or open-vocabulary subword output does not necessarily satisfy the same lexicon constraint; this lower bound cannot be applied mechanically to it.

### 2. Text and phonological error rates

With the reference unit sequence $r$ and the prediction $h$, the minimum edit distance consists of substitutions, deletions, and insertions. The word error rate (WER) is

$$
WER=\frac{S+D+I}{N_{\mathrm{ref}}}\times100\%.
$$

Character error rate (CER), phoneme error rate (PER), and syllable error rate are computed on the corresponding units. Report the unit and the normalization method, and distinguish cases in which insertions cause the value to exceed 100%. Pure silent trials with an empty reference have no usable WER denominator; the number of unintended outputs, the number of characters or words, and the duration should be reported separately.

For Chinese, whether the computation is by Chinese character, by word, or by another unit changes the denominator. The 2025 protocol of Zhang et al. states explicitly that the WER reported in their paper was computed at the character level over 40 Chinese characters, not at the word-tokenization level over 29 words. The authors' metric name should therefore be retained with a note on the actual unit, and it should not be compared directly with English word-level WER (Zhang et al., 2025, STAR Protoc, Quantification and statistical analysis).

A constructed example: a reference sentence has 5 words, and the output contains 1 substitution, 1 deletion, and 1 insertion; the WER is then 60%. If the edit-error counts and reference word counts of several sentences are summed before computing, the result is a micro-averaged WER; if per-sentence WER values are averaged, long and short sentences receive equal weight, and the two results are not interchangeable.

### 3. Hierarchical evaluation of syllables, tones, and text

Mandarin decoding can report base-syllable accuracy, tone accuracy, joint accuracy of toned syllables, and the final Chinese character/word error rate separately. Let $B_i$ be the event that the base syllable is correct and $T_i$ the event that the tone is correct; then the joint success rate is

$$
P(B\cap T)=P(B)P(T\mid B).
$$

This equals the product of the two marginal accuracies only when the two are independent. In practice, syllable and tone errors may be correlated; joint performance cannot be inferred from two separately reported accuracies alone.

A distinction should also be made between classification scores obtained with manual syllable boundaries and full-sequence scores obtained after the model detects boundaries. The former tests the capability of the phonological category model; the latter additionally includes the effects of missed detections, repetitions, and erroneous boundaries. The protocol of Zhang et al. recommends evaluating speech-detection AUC, tone, base-syllable, and joint-syllable confusion matrices separately, then evaluating the final character sequence and comparing it with a shuffled-label baseline (Zhang et al., 2025, STAR Protoc).

### 4. Evaluation of articulation and speech synthesis

Different metrics should be used for acoustic targets and for the final audio:

| Evaluation objective | Reference requirement | Caveat |
| --- | --- | --- |
| Acoustic feature error | True or declared surrogate acoustic reference | The alignment and scale must be stated |
| Speech intelligibility | Blind listening transcription or a prescribed identification task | Text-model WER cannot replace auditory discrimination of audio |
| Pitch, prosody, and stress | Measured speech or an independent control instruction | A synthetic reference is not the true acoustic ground truth of the individual |
| Naturalness and speaker similarity | Appropriate listeners, reference audio, and scoring rules | Vocoder training and neural contribution should be separated |
| Self-initiated expression | Independent user confirmation and task success | The proportion of confirmable references must be reported |

For patients without true speech, acoustic distortion can be computed against a surrogate reference, but its meaning should be made explicit; for user-initiated pitch control, blind listening of different target intonations or measurement of generated voice properties can be used. The question, stress, and pseudoword tasks of Wairagkar et al. provide the actual design basis for these distinctions, but they do not automatically prove that all details of the output voice originate from independently measurable neural coding (Wairagkar et al., 2025, Nature).

### 5. Communication speed and trial timing

If the final output is $N$ words over a declared time period of $T$ seconds:

$$
R_{\mathrm{out}}=\frac{60N}{T}\quad(\text{words/min}).
$$

The number of correctly output words or the number of reference words can be defined separately as the numerator, but the two must not be mixed. The time denominator may be from the true speech onset to offset, from the go cue to commit, from the start of preparation to final confirmation, or the valid time of the entire session. The convention must be stated explicitly.

Controlled inter-word pauses, external start cues, user end confirmation, language model re-ranking, and error correction all affect speed. It is advisable to report both the full communication time and the speed of the pure speech-output stage; the computational throughput of a model generating text is not the participant's actual communication speed.

In online systems, the latency of the first word, the first audible segment of output, changes in the tentative text, and the final commit should also be recorded. If the neural data come from complete sentences that are then output offline, the per-frame network computation time cannot be treated as the actual online response time. Silva et al. proposed standardizing metrics such as speed and accuracy to enable comparison of speech neuroprostheses; the actual study conditions must nonetheless be retained (Silva et al., 2024, Nat Rev Neurosci).

### 6. Reference coverage and confirmation in free expression

Let the total number of self-initiated expression events be $N_{\mathrm{all}}$, of which $N_{\mathrm{confirmed}}$ have an independently confirmable reference text; then one can report

$$
Coverage_{\mathrm{ref}}=\frac{N_{\mathrm{confirmed}}}{N_{\mathrm{all}}}.
$$

If WER can be computed only on the subset with confirmed references, it must be stated explicitly that this is a conditional result, and the number and reasons of unconfirmed events must be provided. Unconfirmed content cannot be treated directly as correct, nor should it be uniformly treated as incorrect. The user's subjective confirmation of sentence success and the edit error rate against independent reference text are also different metrics.

For actual assistive communication, it is advisable to record the successfully conveyed intent, the number of corrections, withdrawals, whether the user can express out-of-lexicon needs, whether the system is used by free choice, and the full communication time. A user confirmation mechanism should be provided for important information; grammatically plausible predicted text cannot replace the user's own final intent.

### 7. Ablations, baselines, and statistical independence

| Control | What is being tested |
| --- | --- |
| Language model only or prediction from a known sentence bank | The performance achievable by the language prior alone |
| Neural unit output without a language model | The degree to which the raw neural sequence is identifiable |
| With/without a lexicon, different lexicon ranges | The contribution of the search constraint to output |
| New trials vs. new sentences within the same corpus | Memory for repeated material vs. sentence combinatorial generalization |
| New words, rare phonological combinations | Generalization to unseen words and low-frequency material |
| Overt vs. attempted/silent tasks | Transfer across behavioral paradigms and potential acoustic contamination |
| True labels vs. surrogate reference | The effect of the supervision source on interpretation and performance |
| Fixed model vs. adaptation to the target session | The contribution of target-domain data |
| Cued copying vs. free conversation | The difference between confirmable material and autonomous use |

These are replication checks organized from existing speech study designs; they do not imply that every study completed all controls. Statistical analysis should preserve participant, session, trial, and sentence identity. A thousand sentences from a single case can support a stability estimate for the specified user but cannot replace clinical statistical evidence from a thousand participants. Evaluation should also record the difficulty and length of different corpora, to avoid ranking technologies across studies on WER alone.

## Relationship to brain–computer interfaces

Speech task and corpus design directly determine which training signals a neural speech decoder can obtain, whether it has reliable supervision, and which usage situation the study results correspond to. A limited vocabulary or AAC corpus can serve specific communication needs; rich phonological and natural-sentence materials can support broader sequence learning; prosody, pseudowords, and self-initiated conversation are used to test expressive capability beyond text recognition.

In populations such as those with paralysis and severe dysarthria, the experiment must be adapted to the behaviors and confirmation methods the participant retains. A neural interface may bypass the damaged articulatory motor pathway, but this physiological rationale does not equal restoration of all language expression or voice control. Actual clinical benefit, daily use, autonomous communication, and long-term maintenance still require independent evaluation (Silva et al., 2024, Nat Rev Neurosci).

This node does not provide a single best word list, training duration, or language model scheme. Different tasks correspond to different objectives and evidence requirements; corpus selection should be based on the specific participant, decoding objective, language characteristics, and recording conditions.

## Representative studies and replication information

### Makin et al. (2020): repeated-sentence corpus and new-trial validation

An encoder–decoder was trained on overt repetition material of 30–50 sentences per participant and signals from about 250 cortical surface electrodes. The paper abstract reports a minimum average WER of 3% on the held-out set of repeated trials. This result supports neural-to-text decoding within a prescribed sentence set and demonstrates partial cross-participant transfer training; it does not equal a 3% WER on sentences that never occurred or on open conversation.

Verification scope: the formal published abstract and PubMed. This note does not treat the full data splits, model parameters, or cross-subject results that were not fully verified as replicated facts (Makin et al., 2020, Nat Neurosci).

### Moses et al. (2021): limited vocabulary and actual communication needs

A participant with anarthria and accompanying paralysis completed both isolated-word and sentence tasks. The 50-word list included both common English words and care-related words and words proposed by the participant. The 50 study sessions were distributed over 81 weeks, with an average of about 27 minutes of task-related neural activity collected per session. Isolated words were cued with on-screen text, and attempted vocalization began after a 2-second delay.

This corpus design separates limited-word classification from sentence combinatorial expression and emphasizes actual communicative relevance. Fifty words are not fifty sentences, nor do they mean only 50 training records. The study does not constitute validation of an open vocabulary or unrestricted free conversation. Verification location: Word and Sentence Task Design and Discussion; the complete supplementary trial list was not obtained (Moses et al., 2021, N Engl J Med).

### Willett et al. (2023): separation of neural training sentences and a large lexicon

Intracortical neural recordings were used in one participant with ALS. On each formal evaluation day, 260–480 sentences of attempted-speech training data were first collected, averaging 41±3.7 minutes; the sentences were drawn from the Switchboard spoken corpus. The study trained cumulatively on data from successive sessions, and the final training data were reported as 10,850 sentences. Real-time testing used sentences that did not recur in the neural training set; the participant attempted to speak after preparation and a go cue, and confirmed the end with a button.

The large lexicon contained about 125,000 words and the small lexicon 50 words; the two test materials and search constraints differ, so the difference in their error rates cannot be attributed solely to neural classification performance. The training scale, lexicon size, and evaluation on new sentences of this study should be recorded separately, and "125,000 words" should not be understood as the participant having trained on every word individually.

Public replication entry points: [paper](https://doi.org/10.1038/s41586-023-06377-x); there is also the data description of the subsequent Brain-to-Text Benchmark '24. The official competition page lists an overall resource of 12,100 sentences and an independent competition hold-out of 1,200 sentences; the data include development and competition hold-out sets. This release convention is not exactly the same as the cumulative training sentence count stated in the paper, and it should be interpreted according to the data version used; the two cannot be added together as independent training samples. This node did not download the competition data, verify all duplicate texts, or run the baseline (Willett et al., 2023, Nature; EvalAI, Brain-to-Text Benchmark '24).

### Metzger et al. (2023): purpose-specific phrase sets and a 1024-word general sentence set

| Material | Definition in the original |
| --- | --- |
| 50-phrase-AAC | 50 sentences, 119 distinct words |
| 529-phrase-AAC | 529 sentences, 372 distinct words, including the preceding phrase set |
| 1024-word-General | 13,463 candidate sentences, 1,024 distinct words |
| Text and digital avatar training material | 9,406 distinct sentences, 100 sentences collected repeatedly, 9,506 trials in total; 95% training, 5% development |
| Text final evaluation | Another 249 sentences selected from the general sentence set, not used for neural training |
| Audio/avatar evaluation | Another 200 sentences, not overlapping the 249-sentence text evaluation set |

The general sentence material came from vocabulary-constrained social media and movie dialogue corpora, filtered by content and by a length of 4–8 words. During training and testing, pauses of about 300–500 ms were required between words, whereas other speech targets required a natural rate. The speech synthesis model used less training material than the text model, and the amount of text training cannot be taken directly as the amount of acoustic-branch training.

The study addressed silently attempted speech in one participant with severe paralysis, and its purpose-specific corpus design and independent test sets are reusable evidence. Verification location: Sentence sets and Phone decoding in Methods. The original code was not executed, and external language model text overlap was not checked sentence by sentence; it is therefore not claimed that the language model never saw the test material (Metzger et al., 2023, Nature).

### Card et al. (2024): from cued copying to autonomous communication

In one participant with ALS and severe dysarthria, the study used two task types: instructed-delay copying and participant-paced conversation. The copying task was guided by visual or auditory cues; the conversation mode allowed the user to choose what to express, but the computer output remained constrained by a large lexicon. The paper documents that real-time predicted text could be displayed, completed sentences read aloud, and the text used for actual computer interaction.

After an initial 50-word experiment, a second session expanded the lexicon to more than 125,000 words and added 260 sentences of training material, about 1.4 hours. This design emphasizes the gradual change from a small amount of calibration material to more material for actual use; early limited-vocabulary results cannot be understood directly as covering the whole language without additional data.

This note verified the Speech Task Designs, lexicon expansion, and training-time content of the formal journal article; the complete construction of autonomous-conversation references and the statistics of unconfirmed events were not obtained. Free-conversation WER is therefore not recomputed in this node, and no speculation is made about unconfirmed corpora (Card et al., 2024, N Engl J Med).

### Zhang et al. (2024, 2025): Mandarin syllable–tone corpus and a detailed protocol

The 2024 original study used invasive neural recordings to decode speech onset, base syllables, and lexical tones separately, then combined them with a language model to obtain Chinese character sequences. The abstract reports offline decoding of 10 sentences in 5 participants; under a constraint of 40 high-frequency Chinese characters, the WER stated in the original was 21% on average (chance level 95.3%), and tone classification accuracy was 93% (chance level 25%).

The accompanying 2025 protocol describes material construction, audio annotation, syllable and tone supervision, the model, and evaluation methods. It states explicitly that the reported WER was computed by character rather than by tokenized word; the corpus design formed limited materials from 10 base syllables and 4 tones, and electrode selection used data from an independent training block. The protocol's original purpose was ECoG recording in patients with brain tumors during awake surgery, and equivalent performance cannot be assumed for silent attempts, natural free conversation, or long-term implanted use.

Replication entry points: [original study](https://doi.org/10.1016/j.celrep.2024.114924), [detailed experimental protocol](https://doi.org/10.1016/j.xpro.2025.103650), [code archive](https://doi.org/10.5281/zenodo.13893640). The protocol states that the original patient data are not publicly archived and that anonymized data can be reasonably requested; this node did not download or execute the replication.

(Zhang et al., 2024, Cell Rep; Zhang et al., 2025, STAR Protoc)

### Wairagkar et al. (2025): continuous acoustic generation and paralinguistic tasks

One participant with ALS used a real-time brain-to-voice system; the study tasks included cued-sentence vocalization attempts, silent articulation, self-initiated answering, letter-by-letter spelling, pseudowords, interjections, speaking-rate variation, question intonation, word stress, and pitch-related melody tasks. A standard trial consisted of a 1.5–4 second preparation period, a go phase permitting attempted vocalization, eye-movement confirmation of the end, and a 1–1.5 second interval.

The intonation and stress tasks lack ground truth for the exact onset of accurate modulation, so the study used aligned neural data and manual annotation to generate the corresponding training labels. This work supports splitting language content, timing, and mode of expression into different experimental tasks, and shows that each task can use different supervision and evaluation. Not all tasks used the same corpus, reference acoustic features, or primary evaluation metric.

Verification location: Experimental paradigm and Decoding paralinguistic voice features in Methods; the individual prosodic accuracies were not recomputed and vocoder training was not performed (Wairagkar et al., 2025, Nature).

## Applicability limitations and failure conditions

- **Ambiguous task definition:** Merging inner speech, silent attempts, and silent articulation may produce supervision that cannot be interpreted.
- **Insufficient corpus coverage:** A large lexicon or a large number of sentences does not guarantee sufficient training instances for low-frequency phonology, proper nouns, and actual communication content.
- **Excessive repetition and label leakage:** Repeated sentences, near-duplicate sentences, cue timing, or a language model that has seen the answer may yield higher scores than actual open expression.
- **Supervision mismatch:** The cue and the actual attempt may differ, a surrogate voice is not a true acoustic measurement, and time warping cannot recover an unverified true onset.
- **Language differences:** Tone, tokenization, pronunciation variants, coarticulation, and text–pronunciation mapping require language-specific design.
- **Unnatural task constraints:** Inter-word pauses, fixed sentence length, external start cues, or manual termination change the speed and the practical difficulty of use.
- **Insufficient free-conversation ground truth:** Confirmable events may have selection bias; model output cannot fill in missing references.
- **Acoustic and movement confounds:** Audio, orofacial movement, and auxiliary sensors may provide additional predictive information, and the role of each data source must be stated.
- **Insufficient clinical and device extrapolation:** Evidence from single cases, a small number of participants, healthy speakers, or intraoperative recordings cannot be generalized directly to all disease types, non-invasive devices, and long-term use.
- **Corpus rights and privacy:** The source and sharing permission of external texts, reference voices, and private communication recordings must be confirmed separately.

The above boundaries are summarized from the original speech paradigm, corpus, and protocol studies (Silva et al., 2024, Nat Rev Neurosci; Makin et al., 2020, Nat Neurosci; Willett et al., 2023, Nature; Metzger et al., 2023, Nature; Zhang et al., 2025, STAR Protoc; Wairagkar et al., 2025, Nature). The coverage formulas, time budgets, data fields, and checking rules in the text are explicitly labeled engineering definitions and design examples, not universal corpus-sufficiency standards or clinical training prescriptions.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Silva et al., 2024, Nat Rev Neurosci) | Alexander B. Silva, Kaylo T. Littlejohn, Jessie R. Liu, David A. Moses & Edward F. Chang. The speech neuroprosthesis | Nat Rev Neurosci 25:473–492 | [DOI](https://doi.org/10.1038/s41583-024-00819-9) | Professional review | Abstract and glossary: task distinctions, clinical and evaluation frameworks; does not provide unified training parameters. |
| (Makin et al., 2020, Nat Neurosci) | Joseph G. Makin, David A. Moses & Edward F. Chang. Machine translation of cortical activity to text with an encoder–decoder framework | Nat Neurosci 23:575–582 | [DOI](https://doi.org/10.1038/s41593-020-0608-8); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC10560395/) | Original human study | Formal abstract: 30–50 repeated sentences, held-out repeated trials, and results; not an open-sentence evaluation. |
| (Moses et al., 2021, N Engl J Med) | David A. Moses et al. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria | N Engl J Med 385:217–227 | [DOI](https://doi.org/10.1056/NEJMoa2027540); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) | Original human study | Excerpts from Word and Sentence Task Design and Discussion: 50 words, trials, and sessions; single case. |
| (Willett et al., 2023, Nature) | Francis R. Willett et al. A high-performance speech neuroprosthesis | Nature 620:1031–1036 | [DOI](https://doi.org/10.1038/s41586-023-06377-x); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/) | Original human study | Excerpts from Decoding attempted speech and related main text: Switchboard, training scale, new sentences, and the two lexicons; single case. |
| (Metzger et al., 2023, Nature) | Sean L. Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control | Nature 620:1037–1046 | [DOI](https://doi.org/10.1038/s41586-023-06443-4); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | Original human study | Sentence sets, Phone decoding: different corpora, independent testing, and the pause task; single case, external language model overlap not audited. |
| (Card et al., 2024, N Engl J Med) | Nicholas S. Card et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | N Engl J Med 391:609–618 | [DOI](https://doi.org/10.1056/NEJMoa2314132) | Original human study | Excerpts from Speech Task Designs and the lexicon expansion main text; copying and autonomous conversation, single case; not all reference-confirmation details obtained. |
| (Zhang et al., 2024, Cell Rep) | Daohan Zhang et al. A brain-to-text framework for decoding natural tonal sentences | Cell Reports 43:114924 | [DOI](https://doi.org/10.1016/j.celrep.2024.114924); [abstract](https://pubmed.ncbi.nlm.nih.gov/39485790/) | Original human study | Abstract: Mandarin toned syllables, 40 Chinese characters, 5 participants, and offline results; the character-level convention is clarified by the subsequent protocol. |
| (Zhang et al., 2025, STAR Protoc) | Daohan Zhang et al. Protocol to perform offline ECoG brain-to-text decoding for natural tonal sentences | STAR Protocols 6:103650 | [DOI](https://doi.org/10.1016/j.xpro.2025.103650); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11904493/) | Experimental protocol accompanying original research | Experimental material preparation, Phonetic and phonological annotation, Quantification, and Limitations: limited corpus, true and surrogate tones, character-level evaluation; not an independent efficacy replication. |
| (Wairagkar et al., 2025, Nature) | Maitreyee Wairagkar et al. An instantaneous voice-synthesis neuroprosthesis | Nature 644:145–152 | [DOI](https://doi.org/10.1038/s41586-025-09127-3); [full-text entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC12369848/) | Original human study | Experimental paradigm and Decoding paralinguistic voice features: multiple speech tasks and estimated prosodic supervision; single case. |
| (LDC, LDC93S1) | Linguistic Data Consortium. TIMIT Acoustic-Phonetic Continuous Speech Corpus | LDC93S1, released 1993 | [official catalog](https://catalog.ldc.upenn.edu/products/LDC93S1) | Acoustic corpus resource | Phonetic coverage, time alignment, and split description; contains no neural data. |
| (EvalAI, Brain-to-Text Benchmark '24) | Brain-to-Text Benchmark '24. Competition Overview | Official competition page, verified 2026-12-09 | [competition entry](https://eval.ai/web/challenges/challenge-page/2099) | Public benchmark description | 12,100 sentences and the 1,200-sentence competition hold-out, development, and evaluation partitions; verification files not downloaded, not evidence from new participants. |
