---
publish: true
aliases:
  - Character selection task
  - Copy spelling task
  - Free spelling task
  - BCI spelling task
  - Brain–computer interface spelling task
title: Character Selection and Free Spelling Task
description: Experimental tasks for selecting characters, editing commands, or word candidates through a brain–computer interface to complete specified text and autonomous communication, covering selection and communication layers, text reference, error-correction cost, user autonomy, and long-term home validation.
created: 2026-12-19T06:26:14.926Z
---

# Character Selection and Free Spelling Task

> **One-sentence introduction:** Character selection and free spelling tasks (Character selection and free spelling tasks) use a brain–computer interface to select text or editing commands to complete specified text entry or autonomous user expression, and evaluate the final text, error-correction cost, and actual communication ability beyond neural selection performance (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol; Nijboer et al., 2008, Clin Neurophysiol; Thompson et al., 2013, Biomed Eng Online).

## Quick Understanding

A BCI speller lets users select characters by attending to visual stimuli, actively regulating neural activity, or controlling a neural cursor. In a typical copy-spelling experiment, researchers ask participants to enter a known text and record whether each system selection matches the current target. In free-spelling experiments, participants decide what they want to express and form the final text through delete, space, word prediction, submit, and other operations.

The same character selection model may perform differently in the two task types. Copy tasks can usually provide the reference target for each selection directly; autonomous expression also includes time to read, formulate, search for characters, correct, judge predicted words, and finish communication. Reporting only EEG classification accuracy or selections per minute cannot show how long a person needs to complete real communication.

The specific definition of "free spelling" in a paper must also be checked. Nijboer et al. allowed participants to choose characters themselves, whereas Chen et al. called entering pre-specified text without character-by-character prompting free spelling. The latter tests the user's ability to locate characters and correct errors autonomously, but the communication content was still set by the researchers (Nijboer et al., 2008, Clin Neurophysiol; Chen et al., 2015, PNAS).

Since the 1988 P300 speller study, such tasks have been validated in long-term practice with non-invasive and implanted BCI, including home use by people with ALS. However, long-term use evidence also shows preparation burden, screening dropout, disease progression, and declining reliability. High laboratory speed should not be taken directly as proof of actual clinical communication ability (Sellers et al., 2010, Amyotroph Lateral Scler; Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med).

## Method Goals and Applicability Conditions

### 1. Knowledge Objects and Adjacent Nodes

| Object | Main responsibility | Relation to this node |
| --- | --- | --- |
| P300 stimulus selection paradigm | Evokes and recognizes target-related event potentials | Can serve as character selection input |
| SSVEP/c-VEP coding paradigms | Use visual evoked responses to distinguish targets | Can serve as character selection input |
| Auditory/tactile selection | Recognizes selection in the corresponding stimulus channel | Can be used for non-visual or assistive spelling |
| Active cognitive or motor tasks | Controls commands by actively producing neural patterns | Can form switches, scanning, or selection |
| Discrete movement target acquisition | Reaches targets through continuous movement | Can be used for virtual keyboard positioning but is not responsible for text semantics |
| Neural speech decoding | Generates text/sounds from speech-related neural activity | Does not require the user to select symbols one by one; supervision and task structure differ |
| This node | From selection actions to autonomous text and actual communication | Maintains tasks, editing, reference, and end-to-end evaluation |

This node does not repeat the complete implementation of stimulus frequencies, EEG features, or decoding models of each neural paradigm. Different paradigms can use the same spelling task to evaluate actual communication performance; different keyboard layouts or word-prediction modules can also be tested on the same neural controller.

### 2. Inputs, Outputs, and Necessary Prerequisites

- Input: neural recordings, selectable symbols and commands, interface state, the participant's selection targets or real expression needs.
- Output: selection results of the neural control module, edit event sequences, final text or submitted messages, timestamps, and validity markers.
- Reference: specified text, independent target labels, user confirmation of autonomous expression, and other independent communication evidence when available.
- Prerequisites: participants can understand the task and interface, have sufficient perception, reading or corresponding symbol-comprehension ability, and can select or reject output through the system.
- Main applicable population: users who need alternative or assistive communication, as well as validation of control methods in healthy participants. Usability in the target clinical population needs separate study.

Augmentative and alternative communication (Augmentative and alternative communication, AAC) does not require all users to use the same language or keyboard. Participants who cannot use a visual matrix may need auditory, tactile, scanning, or other accessible interfaces; the concrete solution must be based on the user's actual abilities, and usability should not be assumed merely because a paradigm does not theoretically depend on peripheral movement.

### 3. Layered Definition of Spelling Tasks

| Task | Who determines the target | Main reference and validation content |
| --- | --- | --- |
| Single-character selection | Researcher or program specifies one character | Single-selection labels and classification performance |
| Copy spelling with character-by-character prompts | Researcher specifies text and indicates the next target | Controlled selection accuracy; prompts may reduce search time |
| Specified-text spelling without character-by-character prompts | Researcher specifies the full text | User decides the next operation; evaluates search, entry, and error correction |
| Dictation/transcription | Researcher provides audio or other content | Combined performance of listening, memory, and text entry |
| Constrained question answering | Researcher specifies the question; user decides the answer | Independently verifiable answers or confirmation |
| Autonomous spelling/free expression | User decides the text | User confirmation, message completion, unconfirmed content, and time |
| Self-paced actual use | User decides when to start, input, pause, and end | Active control and no-control periods, actual application, and long-term burden |

These types are an organization of task definitions, not a unified clinical grading. Free expression and self-pacing are not synonyms: users may freely decide content within an externally specified time window, or enter specified text under self-chosen start times. Both kinds of independence must be recorded explicitly.

## Basic Principles

### 1. Neural Control Layer, Selection Enhancement Layer, and Communication Layer

Thompson et al.'s 2013 framework for BCI-AAC evaluation proposed two layers: the BCI control module (BCI control module) is responsible for forming basic selections, and the selection enhancement module (Selection enhancement module) uses editing, hierarchy, or language prediction to change the final output. A communication application layer can be further retained separately in the study design to evaluate whether communication is actually completed (Thompson et al., 2013, Biomed Eng Online).

Let $x_k$ be the neural feature, $\hat a_k=f_\theta(x_k)$ the basic selection output, and $s_k$ the current interface and editing state; then

$$
s_{k+1}=F(s_k,\hat a_k),\qquad
m=G(s_{0:K}).
$$

$m$ is the final text or submitted message. $F$ may include inserting a character, deleting, selecting a word prediction, switching keyboards, canceling, and other operations. $G$ denotes forming the final submitted content according to prescribed rules. This is a state expression illustrating evaluation boundaries, not implementation code of any original system.

The model correctly recognizing a "delete" command counts as control success, yet the final text length decreases; a word-prediction selection may also add several characters. Therefore the number of selections does not equal the final number of characters. If the interface replaces text automatically, automatic generation, user acceptance, and independent user selection must be distinguished.

### 2. Character Targets, Coding Units, and Text Units

A character selection system can have several different sets:

- Stimulus set: the physical targets that actually flash, are coded, or scanned.
- Neural classification set: the neural classes the model can distinguish.
- Interface action set: characters, delete, switch, confirm, and other controls.
- Text unit set: the characters, words, punctuation, or other symbols used in the final text.

Taking a row–column P300 matrix as an example, $R$ rows and $C$ columns correspond to $RC$ interface positions, but one stimulus may be only an entire row or column; the ERP model may distinguish only two classes, target and non-target. Binary stimulus classification accuracy must not be directly understood as $RC$-class character selection accuracy.

The classic study of Farwell and Donchin placed letters and other symbols in a matrix, had participants attend to the current target, and completed character selection based on event-related potentials. This is an early practical validation of separating the character task from the neural evocation mechanism (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol).

For Unicode text, the counting unit should also be specified. For example, one displayed glyph may consist of multiple code points; Chinese characters, pinyin letters, and candidate words are different units. If reported in characters/minute, it must be stated whether the counted unit is interface options, actual output letters, Chinese characters, or something else.

### 3. Direct Selection, Hierarchical Selection, and Scanning

| Selection mechanism | Basic operation | Task cost |
| --- | --- | --- |
| Direct multi-target selection | Choose one from all candidates | Each selection may produce one character or command |
| Row–column coded selection | Combine detection evidence from rows and columns | One character may require multiple stimulus sequences |
| Group/tree selection | Select a character group first, then a symbol within the group | Multi-level errors may change subsequent available options |
| Single-switch scanning | Candidates highlight in turn; trigger when the target appears | Waiting, false triggering, and missed triggering affect time |
| Neural cursor pointing | Move to a key and click or dwell | Includes movement, positioning, and selection |
| Word prediction/phrase selection | Accept a candidate word or phrase | One correct selection may contribute several text units |

For hierarchical structures, if the conditional accuracy of each level is $p_j$ and all levels must succeed, the probability of a complete correct path for one character is

$$
P_{\rm char}=\prod_{j=1}^{L}P(C_j\mid C_1,\ldots,C_{j-1}).
$$

The conditional form does not require levels to be independent. If two levels each have 95% conditional accuracy, the complete-path accuracy is 90.25%, not 95%. If rollback and correction are allowed, the final character success rate can be higher, but additional operations must be counted.

In single-switch scanning, the same neural "click" control can select the currently highlighted item, while "not clicking" has a waiting meaning. Vansteensel et al. 2016 used brain clicks to operate automatically sequentially highlighted individual or grouped letters; this spelling depends on correct timing and inhibition rather than direct neural classification of 36 or more characters (Vansteensel et al., 2016, N Engl J Med).

### 4. From Stimulus Evidence to Character Selection

In a simplified model of row–column stimuli, let the target score for each row be $r_i$ and for each column be $c_j$; then one may choose

$$
(\hat i,\hat j)=(\arg\max_i r_i,\arg\max_j c_j).
$$

If multi-round accumulation is used, it should be specified how scores from each round are combined, when selection is made, and whether rejection is allowed. For single-target coded systems, the matching score or posterior probability of each candidate can be compared directly. The above is a simplified mathematical representation and does not mean that all P300 spellers use independent row and column scores or that all evoked response models can output calibrated posteriors.

A fixed number of repetitions can control stimulus dose and time; dynamic stopping (Dynamic stopping) can select early when evidence reaches a preset condition. An illustrative rule is

$$
\tau=\min\{n:\max_c q_n(c)\ge\theta\},
$$

with a maximum stimulus round $n_{\max}$ and a rule for reaching the limit. $q_n(c)$ must be a score with clear meaning or a calibrated probability. A very high maximum class score does not necessarily mean truly reliable confidence; thresholds must be independently validated, and misselection and actual duration reported across classes, participants, and sessions. This expression is a general decision structure, not the dynamic-stopping implementation of a specific paper.

### 5. Composition of Selection Time

For one complete selection, an operational decomposition is

$$
T_{\rm sel}=T_{\rm locate}+T_{\rm evidence}
+T_{\rm compute}+T_{\rm confirm}+T_{\rm transition}.
$$

The terms represent search and localization, obtaining neural evidence, computation, confirmation, and transition to the next selection, respectively. Actual processing may be parallel; only mutually exclusive time periods can be added directly. Saving actual timestamps is recommended.

In visual stimulus tasks, gaze shifts and searching for the next target may take significant time. Nijboer et al. added an inter-character interval in the free-expression phase, and Chen et al. added gaze-shift time for some participants; both studies show that stimulus time is not the same as complete spelling time (Nijboer et al., 2008, Clin Neurophysiol; Chen et al., 2015, PNAS).

In scanning tasks, even if the duration of each highlighted item is constant, the target's scanning position, where scanning starts after the previous selection, and whether grouped scanning is used all change the actual waiting time. The scanning order and complete cycles need to be preserved, rather than recording only brain-click detection windows.

### 6. Error-Correction States and Actual Costs

Spelling tasks need to distinguish the following events:

- Misselection: the control output does not match the action the user currently intends to choose.
- Erroneous text: the final text is inconsistent with the available reference.
- Corrected error: a misselection occurred but correct text was restored through deletion, replacement, etc.
- User editing: the user actively changes what they originally meant to express; this is not necessarily a model error.
- Predicted-word acceptance: the user explicitly selects a word or phrase provided by the system.
- Unintended submission: content is output or sent before it has been confirmed.

If the system selects one character directly each time, an error must be correctly deleted before re-selection, and all selections are independent with the same correct probability $p$, an idealized error-correction random walk can be constructed: in the stack of erroneous characters awaiting correction, one correct delete reduces the error count by 1 and one failure increases it by 1. If $p>1/2$, starting from one erroneous character, the expected number of selections to empty the error stack is $1/(2p-1)$. Therefore the expected number of selections $E$ to complete one new character from a correct prefix satisfies

$$
E=1+(1-p)\left[\frac1{2p-1}+E\right],
$$

solving gives

$$
E=\frac1{2p-1}.
$$

When each selection takes a constant time $T$ seconds, the ideal net correct character speed is $60(2p-1)/T$. For example, with $p=0.8,T=5$ s, the raw selection speed is 12 selections/min, and the net speed under the simplified model is 7.2 characters/min.

This derivation holds only under specific assumptions such as erroneous deletion not deleting the correct prefix, a failed deletion adding one character awaiting correction, immediate detection of every error, and independent selections. Actual interfaces may also have invalid keystrokes, batch deletion, word prediction, missed detection, and complex editing; this formula must not be passed off as a general written symbol rate (WSR) formula or used to directly estimate real communication. Thompson et al. noted that existing error-correction metrics have applicability boundaries for different enhancement mechanisms (Thompson et al., 2013, Biomed Eng Online).

### 7. Language Prediction, Layout, and User Intention

Language prediction can use the already-entered prefix $h$ to estimate candidate $P(c\mid h)$. If neural control provides a likelihood $P(x\mid c)$ consistent with the candidate, then under an appropriate conditional-independence assumption given the context one can construct

$$
P(c\mid x,h)\propto P(x\mid c)P(c\mid h).
$$

If the model has already used a specific prior to obtain the posterior, the same prior cannot be multiplied again, which would double count it. This expression only illustrates the source of statistical information and does not mean actual BCI spellers necessarily use joint decoding; many systems only display predicted words in the interface, and the user selects them actively.

Candidate words may change output length and reduce keystrokes, but may also increase visual search, cognitive burden, or risk of wrong acceptance. Evaluation must preserve the original candidate list, user choices, automatic replacement rules, and final text. The fact that system output fits language statistics better does not mean it is closer to the user's real expression.

## Implementation Workflow and Key Parameters

### 1. Determine the Evaluation Task and Target Population

First clarify whether the goal is to demonstrate basic selection feasibility, text entry performance, actual communication, or long-term autonomous use. It is recommended to design the tasks progressively, each with an independent outcome:

1. Known-target single-character calibration.
2. Copy spelling with character-by-character prompts, freezing the basic control module.
3. Specified text without character-by-character prompts, with or without error correction.
4. Dictation, constrained question answering, or other tasks with an available independent reference.
5. Autonomous user expression with independent confirmation.
6. Self-initiated start, pause, end, and actual application.
7. Use in delayed, home, or other target environments.

The above is not a mandatory clinical procedure; different studies may choose the necessary parts, but layers one to three cannot be used to claim completion of the last layer. When participants cannot enter later stages for perceptual, cognitive, equipment, or health reasons, screening and failure records should be kept.

### 2. Character Layout and Action Semantics

Record the character set, positions, font, color, target area, spacing, row and column counts, screen or other stimulus environment, and space, backspace, end, cancel, mode switching, and confirm operations. For vision-dependent tasks, viewing distance, visual field, and gaze ability should also be recorded; specific stimulus safety and parameters in visual-evoked paradigms are the responsibility of the corresponding nodes.

The same symbol may have different actions on different pages. For example, the same position is "A" on the letter page and "1" on the number page; the model may recognize position rather than character. It is recommended to use a stable `target_id` and the current `layout_state` to record selections, not reconstruct the target from coordinates alone.

For scanning tasks, record the scanning start point, order, item duration, restart rules after hierarchical selection, feedback after selection, and timeout. If the scanning cycle is longer than the time the user can sustain attention, misses may increase; the concrete speed should be determined by testing with actual users, with no uniform optimal value prescribed.

### 3. Copy Text and Challenge Corpora

Copy-spelling materials should serve control evaluation rather than sentence memorization. It is recommended to set them up by purpose:

| Subset | Main purpose | Design focus |
| --- | --- | --- |
| Single-character balanced set | Classification and confusion analysis | Occurrence count of each selectable character |
| Common sentences | Actual language entry | Character frequency, word length, and naturalness |
| Low-frequency symbols and digits | Test long-tail ability | Digits, punctuation, mode switching |
| Repeated characters | Test consecutive identical selections | Adjacent repeated letters, same position |
| Editing challenges | Measure recovery ability | Preset error-correction tasks and natural misselections counted separately |
| Unseen text | Test material independence | Relation to calibration and prediction-model corpora |
| User-related text | Actual communication fit | User selection, privacy, and authorization |

Corpora should not contain only easy high-frequency words. Repeated entry of fixed short sentences may reduce key search and formulation time but is useful for same-condition cross-day comparison; unseen material can be set aside for generalization validation. If word prediction is enabled, it must be explicit whether the test text is included in the task lexicon or fixed phrase list.

### 4. Chinese Spelling and Input Method Design

Chinese entry requires clarifying whether the neural control layer selects pinyin letters, tones, strokes, radicals, Chinese characters, candidate words, or phrases. Chinese input methods may include:

- Unit-by-unit entry of pinyin or other codes;
- Selection from homophone candidate lists and page turning;
- Phrase prediction, association, and confirmation;
- Less common characters, digits, proper names, and Chinese–English switching;
- Backspace, undo, and candidate modification.

The above is an experimental design organization based on the selection enhancement layer and Chinese input needs; this node did not separately verify the complete methods of original papers on specific Chinese spelling systems, and these choices are not regarded as proven optimal BCI Chinese solutions.

Save separately the pinyin input string, candidate-list version, candidate order, selected word, and final Chinese characters. Even if all pinyin letters are correct, a wrong homophone character may be selected; one word-prediction acceptance can output several Chinese characters. It is recommended to report neural action accuracy, coded input speed, final Chinese character error rate, and complete text time together. Different input methods have different candidate counts and language priors; actual Chinese communication speed cannot be compared only by the ITR per neural selection.

### 5. Task Timing and Independent Reference

An auditable character-by-character selection trial may include:

```text
任务文本／目标显示
  → 用户定位目标
  → 刺激或神经控制许可
  → 获得选择证据
  → 输出候选或拒识
  → 显示结果
  → 接受、纠正或继续
  → 下一选择或完成提交
```

For character-by-character prompt tasks, it must be explicit whether after a misselection the system automatically moves to the next prescribed character or the user must correct it. The former is convenient for measuring neural control layer accuracy; the latter is more suitable for measuring final text entry.

For autonomous spelling, characters just output on the screen should not be treated as the user's prior intention. Reference sources may include previously and independently recorded planned text, available residual communication channels, user post hoc segment-by-segment confirmation, or verifiable question-answer results. If action-by-action intention ground truth cannot be obtained, the final confirmed message and actual use can be measured, but one cannot claim that per-selection autonomous accuracy has been measured.

Specify in the study plan how final submission is confirmed, especially when output may trigger external messages, important requests, or environmental control. The system should retain mechanisms for the user to reject, undo, or stop. Predicted content must not be automatically equated with user-endorsed content.

### 6. Error-Correction Protocol and Error-Type Records

| Protocol | Operation | Evaluation meaning |
| --- | --- | --- |
| Ignore error and continue | No deletion needed; continue the prescribed sequence | Neural selection ability; does not measure complete correct entry cost |
| Automatic correction | System replaces the wrong character | Relies on additional known reference; not applicable to genuinely unknown expression |
| User correction | User uses delete or replace operations | Actual editing cost and recovery ability |
| User allows error to remain | User decides whether to continue | Actual communication choice; reference and residual errors must be recorded |
| System rejects after error | Does not modify text and asks for retry | Time cost of rejection and retry |

In copy tasks, the system knows the target text and can judge errors automatically; real use does not have the same ground truth. If automatic error correction uses the experiment's preset answer, this should be stated explicitly; such results must not be described as error-correction performance in real free expression.

It is recommended to record the text buffer before and after each action, the user's target at that time (if known), neural output, automatic processing, and user confirmation. Count separately deletion of wrong characters, deletion of correct characters, insertion of wrong characters, and mode-switch errors. High final text accuracy does not mean high initial selection accuracy.

### 7. Calibration, Model Freezing, and Comparison Design

Calibration should use a traceable interface and stimulus configuration consistent with testing. Trial or session splits should precede extraction of overlapping EEG windows. Feature selection, spatial filtering, thresholds, stopping rounds, word-prediction parameters, and text normalization must all have their fitting scope recorded.

Recommended independent comparisons:

- Same neural control module with different interfaces or error-correction strategies.
- Same interface and same task with different neural control algorithms.
- Fixed repetition count versus dynamic stopping.
- Word prediction on versus off.
- Same specified text versus unseen text.
- Same session, cross-session fixed model, recalibration allowed.
- Laboratory supervised use versus actual home use.

If visual, auditory, or other paradigms are to be compared, the actual communication task and permitted control authority should be matched, rather than forcing identical stimulus timing. Adaptation training and user preference should be recorded, and changes in model configuration should not be conflated with participant learning.

### 8. Self-Pacing and Idle States

In real communication, users may go without input for long periods, read content, listen, think, or wait for a caregiver. Fixed trials that always require selection cannot measure whether unwanted output occurs during idle periods.

For systems supporting autonomous initiation, independent no-control intervals should be added, including rest, reading, interaction with others, and other scenarios that may actually occur. Record false starts, false selections, false submissions, user cancellations, and system unavailable time. For scanning systems, it is also necessary to distinguish whether not clicking means the target has not yet appeared, the user is actively not controlling, or detection missed.

Actual home use should clarify when the user, caregiver, or system initiates. Independent communication may rely on a caregiver helping with donning and power-on; this cannot negate the autonomy of the user's expression, nor can such a system be described as requiring no assistance at all. Wolpaw et al.'s home study recorded system-assistant preparation, cleaning, and other work time, providing concrete evaluation evidence (Wolpaw et al., 2018, Neurology).

### 9. Data Logging and Parameter Registration

| Field/parameter | Meaning |
| --- | --- |
| `participant/session/run/trial` | Data independence hierarchy |
| `task_mode/prompt_id/reference_text` | Task, target, and reference source |
| `layout_version/state/target_id` | Options available at the time and target identity |
| `cue/display_time` | Actual appearance of cue and feedback |
| `decision_time/score` | Neural decision and score |
| `stimulus_count/window` | Actual evidence amount and time used |
| `raw_selection` | Action before edit enhancement |
| `candidate_list/lm_version` | Predicted candidates and their version |
| `text_before/text_after` | Text before and after each edit |
| `user_confirm/reject/undo` | Accept, reject, or undo |
| `reference_status` | Known, independently confirmed, unknown, or not applicable |
| `commit_time/final_message` | Final submission and text |
| `idle/availability/assist` | No-control, unavailable, staff assistance |
| `quality/abort_reason` | Signal quality and reason for aborting |

The above fields are a suggested data structure, not an existing data standard. Real user communication may contain medical, family, or work privacy; research logs should be handled under informed consent and data minimization, and personal messages must not be published merely for reproducibility.

## Performance Evaluation and Quality Control

### 1. Neural Selection Accuracy and Chance Level

If each selection has an independent known target, let the number of correct selections be $N_C$ and all evaluated selections be $N$:

$$
P_{\rm sel}=N_C/N.
$$

It must be explicit which selections are included in the denominator: characters, delete, space, mode switching, rejections, and timeouts. It is recommended to also report the confusion matrix of each action and failure categories.

Under $M$ equiprobable targets and uniform random guessing, the chance correct rate is $1/M$. When targets are non-uniformly distributed, the majority class, task priors, or a suitable random baseline should be reported; in scanning tasks, "no click" is usually more frequent than clicks, and overall accuracy is especially susceptible to the number of negatives.

### 2. Information Transfer Rate and Empirical Mutual Information

The traditional BCI information transfer rate (Information transfer rate, ITR) commonly adopts

$$
B=\log_2M+P\log_2P+
(1-P)\log_2\frac{1-P}{M-1}.
$$

$B$ is bit/selection; if the mean complete selection time is $T$ seconds, then $ITR=60B/T$ is bit/min. Endpoints use the continuous extension $0\log_2 0=0$. This simplified formula relies on assumptions such as equiprobable targets, equal accuracy across classes, and uniformly distributed errors, and does not include language prediction or error-correction costs. Stimulus count or internal classification update rate must not be taken directly as character selection frequency (Thompson et al., 2013, Biomed Eng Online).

For non-uniform targets and errors, mutual information (Mutual information, MI) can be estimated from the actual joint distribution:

$$
I(A;\widehat A)=\sum_{a,\hat a}p(a,\hat a)
\log_2\frac{p(a,\hat a)}{p(a)p(\hat a)}.
$$

Zero-probability terms are treated as zero. Sufficient independent trials are needed, otherwise finite-sample estimates may be biased. If selections have temporal dependence or language-prediction state, single-step mutual information is not the information rate of the complete communication process. Retaining the confusion matrix and actual durations is recommended, rather than giving only a maximum ITR.

### 3. Speed: Raw Selection, Final Text, and Complete Communication

| Metric | Numerator | Denominator |
| --- | --- | --- |
| Raw selection speed | All basic selection actions | Complete selection time |
| Raw character output speed | Output characters of uncorrected text | Prescribed entry time |
| Final correct character speed | Final characters consistent with the reference, or confirmed text length (must be stated) | Complete time including error correction |
| Message completion speed | Messages completed and confirmed | Actual communication time |
| Session-level efficiency | Actual valid output | Total exposure time including preparation, pauses, or unavailability |

If final text error rate is used, characters with residual errors cannot all be called correct characters. For a successfully completed copy task with final text length $L$ and complete time $T$ seconds, the output speed is $60L/T$ characters/min. For tasks with residual errors, report the actual character speed and the error rate together, rather than combining them into a correct character count with an undefined multiplication.

Constructed example: for a target text of 20 characters, 3 errors occurred and each was corrected by one delete then re-selection; if completed entirely correctly, there were 26 basic selections. With 120 s elapsed, the selection speed is 13 selections/min while correct text output is 10 characters/min; using only the effective stimulus time of 80 s as the denominator would give a different value of 15 characters/min. Both time conventions and the complete error-correction log should be retained.

### 4. Character Error Rate, Sentence Success, and Error-Correction Burden

The character error rate (Character error rate, CER) is defined as

$$
CER=\frac{S+D+I}{N_{\rm ref}}\times100\%.
$$

$S,D,I$ are the numbers of substitutions, deletions, and insertions in the minimum edit distance, respectively; $N_{\rm ref}$ is the number of reference characters. CER is undefined when the reference is empty; unexpected text output should be reported. Chinese counting rules, spaces, punctuation, and case should all be fixed in advance.

The proportion of completely correct sentences, error-correction counts per message, the proportion of time spent on error correction, and the proportion that could not be submitted can also be reported. Since sentence length differs, the completely correct rate is also affected by length, so stratify by material length or difficulty.

Taking total basic selections $N_{\rm act}$ and the number of correctly completed final text characters $L$, $N_{\rm act}/L$ can describe the action burden per character, but word prediction may make this quantity less than 1, and the same denominator does not apply to incomplete tasks. It should be reported jointly with prediction usage, misselections, and time.

### 5. Selection Enhancement Evaluation and BCI Utility

Thompson et al. recommended reporting the neural control layer and the actual utility after selection enhancement separately, discussing metrics such as the written symbol rate (Written symbol rate, WSR), practical bit rate (Practical bit rate), output characters per minute (Output characters per minute, OCM), and BCI utility (BCI-Utility). Different metrics treat residual errors, hierarchical selection, and word prediction differently; no single simple formula can cover all tasks unconditionally (Thompson et al., 2013, Biomed Eng Online).

An abstract expression based on their utility framework is

$$
U=\frac{E[b]}{E[t]},
$$

where $b$ is the task benefit brought by one selection and $t$ is the actual time consumed by that selection and related processing. The definition of benefit must match the target application, for example adding one correct character, restoring an erroneous prefix, or completing a word prediction. When different systems use different benefit units, the numerical values themselves are not comparable.

To avoid confusion introduced by language prediction, it is recommended to retain control-layer accuracy, complete operation logs, and final text results. If the average benefit of selecting a correct predicted word is several characters, this must not be equated with the neural signal independently distinguishing all the characters in that word in one selection.

### 6. Reference Coverage and Evaluation of Autonomous Expression

Autonomous content cannot always obtain independent text ground truth. Let $N_{\rm all}$ be all autonomous message attempts, $N_{\rm conf}$ the messages that obtained independent confirmation, and $N_{\rm success}$ the messages among those that reached the preset task endpoint:

$$
C_{\rm ref}=N_{\rm conf}/N_{\rm all},\qquad
P_{\rm success|conf}=N_{\rm success}/N_{\rm conf}.
$$

The second term requires a non-zero denominator. These two metrics need to be interpreted together; especially when harder-to-express messages are more likely to lack confirmation, the conditional success rate cannot directly represent the success rate of all communication.

For user-autonomous content, a single edit may reflect a change of mind rather than a misselection; only when system output is inconsistent with confirmed intention is it an error in the corresponding evaluation. Messages that cannot be confirmed should be marked unknown rather than assumed all correct or all wrong. It should also be reported whether users can reject predictions, express low-frequency content, complete important requests, and initiate communication when needed.

### 7. Idle False Activation and System Availability

For continuous self-paced use, define the effective no-control exposure time $T_{\rm NC}$ (min) and the number of unintended selection or start events $N_{\rm FP}$:

$$
FAR_{\rm NC}=N_{\rm FP}/T_{\rm NC}.
$$

It must be stated whether adjacent repeated outputs count as one event, whether unknown states are excluded, and whether device downtime is included in the denominator. It is recommended to report false starts, false characters, false submissions, and withdrawal ability separately.

Long-term evaluation should at least distinguish:

- Total observation days from system installation to the end;
- Theoretically available and actually available days;
- Actual days of use and effective operating hours;
- Time for calibration, preparation, cleaning, and human assistance;
- Dropout, disease progression, device failure, and switching to other communication methods;
- Users' subjective benefits, burden, and preference relative to existing AAC.

For example, Wolpaw et al. counted hospitalization, acute illness, travel, and absence of the system assistant separately from usable time, and observed that home performance was lower than the initial experimental evaluation. This is important evidence of the difference between experimental feasibility and actual use (Wolpaw et al., 2018, Neurology).

### 8. Statistical Independence and Reproducibility Checks

Results should be reported by participant, session, and complete text; multiple character selections are not independent patient samples. For a participant's records across months, stability and actual time of dropout can be reported, but a single case's long-term performance must not be treated as average population lifespan.

If one study compares multiple keyboards, dynamic-stopping thresholds, and language-prediction settings, the primary comparison should be pre-specified, use order balanced, and hyperparameters determined independently. For home systems, devices and software versions, remote recalibration, and the time points when tasks were changed because of disease changes should be recorded. Automatic correction and human assistance must be recorded transparently.

## Relation to Brain–Computer Interfaces

The character selection task is a long-standing functional validation method in BCI-assisted communication and can be implemented by reaction-based visual selection, active neural control, a neural cursor, or single switch, among other mechanisms. Its independent value lies in converting neural classification results into text that users can operate, correct, and confirm, and in evaluating its use significance in real life.

Compared with speech decoding, spelling does not necessarily need to decode pronounced content. Users express intentions step by step through symbol selection and may use any permitted characters, symbols, or combinations; however, they may be limited by interface speed, perception, scanning wait, and editing burden. The two can serve as different AAC methods, and overall value cannot be judged directly by words/min or characters/min alone.

Clinical users with ALS have achieved actual autonomous communication under various recording modalities, including non-invasive systems for long-term home use and implanted switch systems. At the same time, system screening, caregiver dependence, and disease changes may all affect actual sustained usability (Sellers et al., 2010, Amyotroph Lateral Scler; Wolpaw et al., 2018, Neurology; Vansteensel et al., 2016, N Engl J Med; Vansteensel et al., 2024, N Engl J Med).

## Representative Studies and Reproduction Information

### Farwell and Donchin (1988): The Foundational P300 Character Selection Study

The study used a virtual keyboard of letters, other symbols, and commands on a screen; participants attended to the character to be entered, and the system completed selection using target-related ERPs. This study is the historical basis of BCI spelling tasks, not sufficient validation of all clinical populations, stimulus interfaces, and free-expression ability. The formal journal abstract and institutional archive bibliographic information were verified; complete data and all stimulus configurations were not obtained, so speed or sample details not verified in the original were not supplied (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol).

### Nijboer et al. (2008): Copy Spelling and True Free Spelling in ALS

The study used a row–column P300 matrix in participants with ALS. Phase I evaluated 6 people in 10 feedback copy-spelling sessions, with a mean actual online accuracy of 61.98%; offline accuracy re-analyzed with an extended feature space was 81.51%. This difference shows that offline re-optimized performance cannot be taken as the performance users actually achieved at the time.

In Phase II, free spelling was conducted in 4 people; after 10–20 copy characters were used to check the system and supplement calibration, users were allowed to choose content themselves, with space, backspace, and end commands added. Some users changed from a 6×6 to a 7×7 matrix, the inter-character interval was extended from 5 s in the copy task to 8.75 s, and the number of sequences per selection was reduced. The accuracy in original Table 2 is the copy-task accuracy before free spelling, not character-by-character ground-truth accuracy on unknown autonomous content.

Verification locations: Methods Phase II, Table 2, Results, and Fig. 2–4. Data were not recomputed and the classifier was not reproduced. The study supports the practical value of users autonomously generating messages, and also preserves the differences in stage parameters and online/offline evaluation (Nijboer et al., 2008, Clin Neurophysiol).

### Chen et al. (2015): High-Speed SSVEP Spelling and Task Terminology

Twelve participants tested a 40-target SSVEP speller. The paper's free-spelling experiment required entering a specified 14-character sequence three times without character-by-character visual prompts (42 characters in total), with backspace allowed. Eleven people completed without error; one had 7 errors and corrected them. Original Table 2 reported a mean spelling speed of 50.83±11.64 characters/min and an ITR of 4.50±1.03 bit/s (mean±SD). Some people used a 1 s rather than 0.5 s stimulus duration, and some needed 1 s gaze-shift time.

Here "free spelling" is actually specified text entry without character-by-character prompts, not participants freely generating messages. The results are also not the long-term actual communication speed of the target clinical population. Verification locations: Results, Table 2, and the Free-spelling task method; the authors' code was not run and individual ITRs were not recomputed (Chen et al., 2015, PNAS).

### Sellers et al. (2010): A Home-Use Case over More Than Two and a Half Years

A 51-year-old man with ALS used an EEG-BCI for home communication after conventional assistive devices became unusable. A caregiver donned the electrode cap, applied conductive gel, and powered on the system; the research team could recalibrate remotely. Accuracy in periodic testing was about 83% over more than 2.5 years, and the user and family reported social and work communication benefits.

This result supports the long-term practical feasibility for one user under specific service conditions; it cannot be interpreted as requiring no caregiver, no recalibration, or as character-by-character accuracy on all autonomous messages. The formal PubMed abstract was verified; complete daily logs were not obtained (Sellers et al., 2010, Amyotroph Lateral Scler).

### Wolpaw et al. (2018): Selection, Dropout, and Actual Burden in Home Use

42 people gave informed consent, 39 met study conditions, and 37 underwent BCI usability assessment, of whom 9 could not use it; 14 eventually completed training and achieved independent home use. Home users continued for 2–17 months, with a mean of 9 months. The original home-use logs gave:

| Metric | Original result |
| --- | --- |
| Home copy accuracy | 73%±11% (SD) |
| Initial evaluation accuracy of the same users | 86%±10% (SD) |
| Application selection speed | 2.9±1.3 selections/min (SD) |
| Communication use as a proportion of use time | 62%±20% (SD) |
| Donning and start-up per use | 13±6 min (SD) |
| Removal and cleaning per use | 15±9 min (SD) |

The study recorded a total of 3904 observation days for the 14 home users, of which 1664 days were unusable for other reasons; technical problems were few, but disease progression, interest, assistant availability, and choice of other assistive devices all affected sustained use. 14/42 should not be simply defined as a neural classification success rate, but as the proportion achieving home use in the complete study process. The original abstract, Fig. 2, and the BCI use paragraph were verified; original home logs were not obtained (Wolpaw et al., 2018, Neurology).

### Vansteensel et al. (2016, 2024): Long-Term Practice and Termination of Implanted Scanning Spelling

The 2016 study recorded subdural electrodes over motor cortex and used attempted hand movements to produce brain clicks; the user selected automatically highlighted letter groups or single letters. Spelling was evaluated using dictated words; about 28 weeks after implantation the participant could autonomously control the spelling program, reaching a speed equivalent to 2 letters/min. The original reported initially about 52 s/letter and about 33 s/letter when word prediction was enabled. Home device setup still needed some assistance.

The 2024 follow-up reported about 7 years of home autonomous communication use by the same participant with ALS. As eye-tracking assistance was lost, BCI use increased; about 6 years after implantation reliability and use gradually declined, and use stopped 7.5 years after implantation. No device technical failure was found; a decline in neural signal amplitude and brain atrophy suggested disease-related neural degeneration as a possible cause, but other explanations remain.

This is not repeated evidence from two independent participants. Long-term practice supports that the system once had real communication value, and also shows that implanted device function can fail with a progressive disease; only the successful period cannot be reported. The 2016 Communication and Home Use, the 2024 formal abstract, and Discussion excerpts were verified; longitudinal data were not recomputed and all hardware diagnoses were not verified (Vansteensel et al., 2016, N Engl J Med; Vansteensel et al., 2024, N Engl J Med).

## Applicability Limits and Failure Conditions

- **Inconsistent task terminology:** free spelling may only mean absence of character-by-character prompts; the content source cannot be assumed autonomous without checking it.
- **Confusing selection with communication:** stimulus classification accuracy, basic selection accuracy, final CER, and user-confirmed messages are different levels.
- **Insufficient text reference:** autonomous intention is not always independently observable; unknown reference must not be filled in from model output.
- **Influence of error correction and language priors:** automatic correction, word prediction, and known sentence banks may improve final text performance, but their contributions and user permissions must be explicit.
- **Distorted time denominator:** keeping only stimulus time or successful selections may overestimate actual speed.
- **Input method and layout differences:** character sets, candidate hierarchies, scanning, gaze, and switching costs affect task comparability.
- **Idle false activation:** fixed-cue tasks cannot independently show that the system stays silent during natural pauses.
- **Limited long-term application:** disease course, perceivable feedback, device preparation, assistants, calibration, and personal needs change sustained use.
- **Clinical extrapolation:** single-case long-term success, high speed in healthy people, or a specific study cohort do not represent general usability.

The above is organized from BCI-AAC evaluation methods and actual spelling and home-use studies. The state machine, logs, mathematical examples, and Chinese input method design suggestions in this article are explicitly marked engineering expressions, not a validated unified standard. Detailed protocols of studies specifically on Chinese BCI spelling and all original study data were not obtained, so the corresponding evidence gaps are retained.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | Lawrence A. Farwell & Emanuel Donchin. Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials | Electroencephalogr Clin Neurophysiol 70:510–523 | [DOI](https://doi.org/10.1016/0013-4694\(88\)90149-6) | Foundational human study | Formal abstract: P300 matrix and character selection; complete configuration not verified. |
| (Nijboer et al., 2008, Clin Neurophysiol) | Femke Nijboer et al. A P300-based brain-computer interface for people with amyotrophic lateral sclerosis | Clin Neurophysiol 119:1909–1916 | [DOI](https://doi.org/10.1016/j.clinph.2008.03.034); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2853977/) | Original human study | Methods, Table 2, Results: copy and autonomous expression, different settings and online/offline differences; not recomputed. |
| (Sellers et al., 2010, Amyotroph Lateral Scler) | Eric W. Sellers, Theresa M. Vaughan & Jonathan R. Wolpaw. A brain-computer interface for long-term independent home use | Amyotroph Lateral Scler 11:449–455 | [DOI](https://doi.org/10.3109/17482961003777470) | Long-term home-use single case | Formal abstract: more than 2.5 years, periodic accuracy, and caregiving and remote calibration; not population evidence. |
| (Thompson et al., 2013, Biomed Eng Online) | David E. Thompson, Stefanie Blain-Moraes & Jane E. Huggins. Performance assessment in brain-computer interface-based augmentative and alternative communication | Biomed Eng Online 12:43 | [DOI](https://doi.org/10.1186/1475-925X-12-43); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3662584/) | Professional evaluation methods review | Level 1/2, BCI-Utility, and Recommendations: selection and enhancement layers and metric limitations; not a mandatory standard. |
| (Chen et al., 2015, PNAS) | Xiaogang Chen, Yijun Wang, Masaki Nakanishi, Xiaorong Gao, Tzyy-Ping Jung & Shangkai Gao. High-speed spelling with a noninvasive brain-computer interface | PNAS 112:E6058–E6067 | [DOI](https://doi.org/10.1073/pnas.1508080112); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4640776/) | Original human study | Results, Table 2, and Free-spelling task: specified text, error correction, and timing; not open autonomous content. |
| (Vansteensel et al., 2016, N Engl J Med) | Mariska J. Vansteensel et al. Fully Implanted Brain-Computer Interface in a Locked-In Patient with ALS | N Engl J Med 375:2060–2066 | [DOI](https://doi.org/10.1056/NEJMoa1608085); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC5326682/) | Original clinical single-case study | Communication and Home Use, Fig. 3: scanning spelling, word prediction, and home use; some setup assistance. |
| (Wolpaw et al., 2018, Neurology) | Jonathan R. Wolpaw et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | Neurology 91:e258–e267 | [DOI](https://doi.org/10.1212/WNL.0000000000005812); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/) | Original home-use cohort study | Abstract, Fig. 2, BCI use: dropout, actual copy performance, use, and assistant burden; complete logs not obtained. |
| (Vansteensel et al., 2024, N Engl J Med) | Mariska J. Vansteensel et al. Longevity of a Brain-Computer Interface for Amyotrophic Lateral Sclerosis | N Engl J Med 391:619–626 | [DOI](https://doi.org/10.1056/NEJMoa2314598); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11395392/) | Longitudinal clinical single-case follow-up | Abstract and Discussion excerpts: about 7 years of real use, performance decline, and termination; same user as 2016, mechanism not uniquely determined. |
