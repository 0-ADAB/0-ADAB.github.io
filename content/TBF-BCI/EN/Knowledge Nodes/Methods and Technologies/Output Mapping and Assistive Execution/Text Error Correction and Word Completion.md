---
publish: true
aliases:
  - Text error correction
  - Word completion
  - Predictive spelling
  - Language model assisted BCI
  - Autocorrect
  - Word prediction
  - Brain-controlled spelling error correction
title: Text Error Correction and Word Completion
description: Explains probabilistic language priors, noisy channels, candidate search, dynamic spelling, edit distance, word completion, user confirmation, and semantic fidelity in BCI communication, distinguishing the contributions of neural recognition and language assistance.
created: 2026-12-19T06:26:15.157Z
---

# Text Error Correction and Word Completion

> **One-sentence summary:** Text error correction and word completion use neural decoding evidence, linguistic context, and user confirmation to reduce errors and selection cost in brain–computer interface (BCI) communication; their goal is to faithfully express the user's intention, not merely to generate the text that a language model considers most fluent (Ryan et al., 2011, Int J Hum Comput Interact; Speier et al., 2012, J Neural Eng).

## Quick Understanding

When a brain-controlled keyboard is used to type "今天去医院" ("go to the hospital today"), the system may recognize "医" as another character. If the decoder's evidence for two candidates is similar, linguistic context can help choose the more likely character; if the user has typed only "今天去" ("go today"), the system can also propose word or phrase candidates to reduce subsequent selections. The two operations differ: error correction modifies existing output, whereas completion proposes content not yet expressed by the user item by item. The language model does not know the user's actual intention and may change names, negation, or rare expressions into more common but wrong words.

BCI communication needs to retain raw neural output, language-assistance candidates, whether the user accepted them, and the finally committed text. Automatic changes, suggestions, and confirmations must not be merged into the same "correct character" in logs. Language assistance can improve system communication efficiency but is not equivalent to an increase in the information carried by neural signals.

## Method Objectives and Applicable Conditions

### 1. Information Objects and Boundaries

| Level | Input and Output | Main Issues |
| --- | --- | --- |
| Neural decoding | Neural data → letter, character, phoneme, token, or sequence scores | Noise, drift, confidence |
| Language prior | Context → candidate distribution | Corpus bias, out-of-domain vocabulary |
| Joint search | Neural evidence and prior → candidate sequences | Search approximation, weights, vocabulary |
| Error correction | Existing text → substitution, insertion, deletion suggestions | Correct text being wrongly changed |
| Completion | Prefix → subsequent candidates | Unconfirmed content is not part of user-committed intention |
| Interactive commitment | Candidates and user feedback → final text | Withdrawal, repetition, irreversible output |
| Self-training | Confirmed or inferred text → training labels | Label leakage and error accumulation |

The BCI language-model review by Mora-Cortes et al. (2014) distinguished method functions by static/dynamic interfaces, error correction and predictive spelling, and classification performance, providing historical grounding for the layered organization of this node (Mora-Cortes et al., 2014, Sensors).

This node addresses the language layer and the interaction layer. Training-label acquisition and alignment address supervision sources; selection confirmation and dwell-time control address discrete selection; real-time speech synthesis addresses audio output. If language-corrected text is fed back to update the decoder, a separate validation process for semi-supervised calibration is also required.

### 2. Language Evidence Across BCI Modalities

P300, SSVEP, and MI keyboards can produce character-selection scores, usually determining only one element of a finite candidate set at a time. Handwriting BCI can produce continuous character sequences, and speech BCI can produce phoneme or subword time series. A language model can alter the prior before character selection, participate in decoding during sequence search, or perform post-processing on the final text. The information conditions at these three positions differ.

English usually uses word boundaries and letters as basic objects; Chinese involves word-segmentation ambiguity, homophones, input-method encoding, simplified/traditional conversion, proper names, and mixed languages. With pinyin input, the neural interface may actually express pinyin symbols rather than Chinese characters, and candidate selection still requires user control. English WER or letter accuracy cannot be interpreted directly as Chinese character accuracy, nor can English results be extrapolated to Chinese effectiveness.

## Basic Principles

### 1. Noisy Channel and MAP Decoding

Let the target text be $Y$, neural observation $X$, and confirmed context $C$. If the conditional model applies,

$$
P(Y\mid X,C)\propto P(X\mid Y,C)P(Y\mid C).
$$

A common approximation separates the neural likelihood and the language prior and selects

$$
\hat Y=\arg\max_Y\{\log P_\theta(X\mid Y)+\lambda\log P_{\rm LM}(Y\mid C)+\gamma L(Y)\}.
$$

$\lambda$ is the language weight, $L$ can be a length or word-insertion term, and $\gamma$ should be chosen on an independent development set. This is a general form of joint scoring, not the fixed configuration of any one study. If the neural model directly outputs the posterior $P_\theta(Y\mid X)$ under its training distribution, it may already include a language prior; simply multiplying by a new language model double-counts the prior. Under ideal label-shift conditions, the trained posterior can be adjusted by $P_{\rm new}(Y)/P_{\rm train}(Y)$, but in real sequence models the prior may not be explicitly separable.

When two candidates $Y_1,Y_2$ are compared, the log-odds advantage of the language model may exceed the neural evidence. Define

$$
\Delta=\log\frac{P(X\mid Y_1)}{P(X\mid Y_2)}
+\lambda\log\frac{P_{\rm LM}(Y_1\mid C)}{P_{\rm LM}(Y_2\mid C)}.
$$

Even if neural evidence supports $Y_1$ more, a strong prior can make $\Delta<0$. For example, if the neural likelihood ratio is 4, the language prior ratio is 1/10, and $\lambda=1$, the combined ratio is 0.4, biasing the output toward $Y_2$. This arithmetic example shows that fluency does not equal true intention. For semantically sensitive content such as negation, numbers, and names, a clear user-confirmation mechanism should be provided, and the language prior should not directly replace neural evidence.

### 2. n-grams and Probability Smoothing

Sequence probability factorizes as

$$
P(w_{1:T})=\prod_{t=1}^TP(w_t\mid w_{<t}).
$$

The n-gram approximation depends only on the most recent $n-1$ symbols and is relatively easy to control in computation and storage. A simple count estimate is

$$
\hat P(w\mid h)=\frac{N(h,w)}{N(h)}.
$$

Low-frequency combinations yield zero probability. Additive smoothing is illustrated by $(N(h,w)+a)/(N(h)+a|\mathcal V|)$, where $a>0$. Practice can use backoff, interpolation, Kneser–Ney, and other methods; additive smoothing is only a basic explanation, not an optimal recommendation for BCI. Unknown tokens, character-level fallback, and out-of-vocabulary paths must be preserved so that zero priors do not prevent users from expressing new words.

Speier et al. (2012) combined language statistics with dynamic P300 classification, showing that linguistic information can participate in the evidence calculation for each character selection, not merely in final spelling correction. The results represent combined-system effects under experimental conditions and do not show that any language model improves recognition performance.

### 3. Dynamic Stimulus Evidence and Stopping

For a P300 spelling candidate $k$, let the feature after the $j$th stimulus be $z_j$ and let $a_{jk}$ indicate whether the stimulus included candidate $k$. Under a simplified conditionally independent model,

$$
\log P(k\mid z_{1:m},C)=\mathrm{const}
+\log P(k\mid C)+\sum_{j=1}^m\log p(z_j\mid a_{jk}).
$$

A language prior can make more probable characters reach the confidence threshold sooner; dynamic stopping decides whether to continue stimulation based on evidence. If the prior is wrong, early stopping may prevent new neural evidence from correcting the error. Adjacent ERPs may overlap and stimulus sequences may be correlated, so scores cannot be multiplied directly as independent likelihoods without calibration.

Results with no language prior, dynamic stopping only, language prior with a fixed number of stimuli, and joint dynamic stopping should be reported separately, or it should be stated explicitly which ablations were not performed. Time saved by dynamic stimulation and the number of selections saved by word completion are different mechanisms.

### 4. Sequence Search, Beam Search, and Particle Filtering

When each time step has multiple possible tokens, greedily choosing the locally highest score does not necessarily yield the globally best sequence. Beam search retains a finite number of high-scoring prefixes and expands them by cumulative neural and language scores. If a correct prefix is pruned early, later evidence cannot recover it; a larger beam may improve search coverage but increases inference time and memory. Search errors and model errors should be distinguished: a true label absent from the model's candidates and a candidate that exists but is pruned are different causes of failure.

For CTC models, sequence probability is

$$
P(Y\mid X)=\sum_{\pi:\mathcal B(\pi)=Y}\prod_t p(\pi_t\mid X),
$$

where $\mathcal B$ merges consecutive repeats and removes blanks. A language model can score expanded symbols or word boundaries in prefix beam search. When multiple distinct paths map to the same prefix, probabilities must be summed rather than retaining only one path score; handling repeated characters and blanks is key to implementation. The above is the standard CTC definition; the original algorithm paper used TIMIT speech data, not BCI clinical validation (Graves et al., 2006, ICML); BCI examples include the text decoding and language-model-free ablation of Metzger et al. (2023).

More complex language states can use particle filtering. With particles $Y^{(i)}$ representing candidate prefixes, weights are updated according to

$$
\tilde w_t^{(i)}=w_{t-1}^{(i)}
\frac{p(z_t\mid Y_t^{(i)})p(Y_t^{(i)}\mid Y_{t-1}^{(i)})}
{q(Y_t^{(i)}\mid Y_{t-1}^{(i)},z_t)}
$$

and then normalized; $q$ is the proposal distribution and must cover the support of the target distribution. The effective particle number $N_{\rm eff}=1/\sum_i(w_t^{(i)})^2$ can diagnose weight degeneracy. Resampling loses some low-weight candidates. Speier et al. (2015) introduced a probabilistic automaton language model with sequential importance resampling and tested it on P300 data and an online pilot. The general weighting equation given here does not claim to reproduce their implementation line by line.

### 5. Edit Distance and Candidate Correction

Let the raw output be $x_{1:m}$ and the candidate text be $y_{1:n}$. The Levenshtein distance recursion is

$$
D_{ij}=\min\{D_{i-1,j}+1,D_{i,j-1}+1,D_{i-1,j-1}+\mathbb1[x_i\ne y_j]\},
$$

with $D_{i0}=i,D_{0j}=j$. The three terms correspond to deletion, insertion, and match/substitution. If different character confusions have different probabilities, weighted costs can be used, such as $-\log P(x_i\mid y_j)$ derived from independent validation; insertions and deletions require corresponding probability models. Weights need smoothing and consistent units and cannot be estimated from final test answers.

Existing output can be ranked by $\mathrm{score}(Y)=-d_w(X,Y)+\lambda\log P_{\rm LM}(Y\mid C)$. This form treats editing cost as a proxy for neural evidence; if the original model already provides full candidate probabilities, retaining them directly is usually more informative than keeping only the top-1 and then inferring confusion. Correct vocabulary may not include names, abbreviations, and dialects; the correction system should support keeping the original text and arbitrary input and must not force dictionary matches.

### 6. Word Completion and Selection Cost

Given an entered prefix $p$, a candidate $w$ should satisfy the specified prefix or be explicitly labeled as a rewrite suggestion. Prefix trees are suitable for quickly enumerating in-dictionary completions; a language model can rank candidates by contextual probability. If the input method offers homophone characters, candidates do not necessarily match the Chinese character string directly, and the mapping from encoding to candidates must be recorded.

Let direct entry of the remaining characters require $k$ selections, accepting a completion require $a$ selections, the cost of browsing candidates be $t_b$, the average time per selection be $t_s$, the probability that the candidate is correct be $p$, and the additional correction cost after a wrong selection be $t_e$. A simplified expected saving is

$$
\Delta T=(k-a)t_s-t_b-(1-p)t_e.
$$

This assumes the average selection time is the same for direct and completion operations and that error-recovery cost can be represented by an expectation; in real BCI, scanning the candidate area, attention shifts, and different target sizes change $t_s$. Thus high word-prediction accuracy does not necessarily produce higher actual throughput.

An increasing number of candidates can improve top-k coverage but also increases search burden. In the human P300 predictive-spelling study by Ryan et al. (2011), task completion time decreased, while single-selection accuracy and P300 amplitude also decreased. This indicates that interface load and language savings must be evaluated together; offline accuracy of the prediction model alone is insufficient.

### 7. Generative Language Models and Constraints

Neural language models or large language models can use longer context to propose words, phrases, or even sentences. For assistive communication, suggested candidates should be distinguished by purpose:

- Literal completion: continues the user's current prefix;
- Error correction: marks the specific characters or words changed;
- Rewrite suggestion: displayed separately, not posing as what the user has already typed;
- User-preset phrases: source is auditable and selected by the user.

Longer sentence generation may alter tone, facts, negation, tense, and subject. High semantic similarity of the text does not guarantee that these key meanings are preserved. When evidence is insufficient, it is preferable to retain the raw output or present candidates, not automatically send speculative content externally. Language models should not implicitly use unauthorized conversations, medical records, or user data; personalized vocabularies and text records involve privacy and identity expression and require explicit authorization and data-retention policies.

### 8. Risk-Sensitive Confirmation and ErrP

Let the probability that a candidate modification is correct be $p$, the cost of a wrong change be $C_w$, and the cost of keeping the original text and missing a correction be $C_m$. Under the simplified condition of only two actions, the modification rule is

$$
p\ge C_w/(C_w+C_m).
$$

Probabilities require independent calibration, and costs must be defined according to the specific communication task. For important information, an explicit confirmation action can be added; the costs of rejection and waiting should also enter the decision. This formula is single-step theory, not a threshold for all language assistance.

ErrP can provide indirect neural evidence of the user's feedback about errors. Ferrez and Millán (2008) studied EEG potentials following errors in simulated brain–computer interaction, supporting error recognition as an independent feedback research direction (Ferrez & Millán, 2008, IEEE TBME). ErrP occurs after the user perceives feedback and cannot be treated as a true correctness label before feedback; missed detections and false detections may cause the system to withdraw correct text. If used for automatic correction, it should be validated whether it increases correctness, introduces new errors, and what the actual feedback latency is.

### 9. Provisional and Committed Boundaries of Streaming Text

A streaming decoder may revise prefixes as new neural data arrive. `provisional` (tentative), `confirmed` (confirmed by the user or explicit commitment rules), and `sent/spoken` (already externally sent or played) should be distinguished. Speech already played cannot be automatically withdrawn by editing on-screen text; messages already sent cannot be guaranteed unread by recipients. Revision versions, actually committed content, and confirmation sources should be recorded.

Prefix stability can be used as an engineering indicator to reduce repeated changes, but stable errors may still persist. Waiting for more context increases latency, whereas early output increases revision risk. In real-time speech BCI, text decoding speed, confirmation time, and TTS first-audio latency should be measured separately.

## Implementation Workflow and Key Parameters

### 1. Construction Process

1. Define the user's expression units, raw neural evidence format, candidate semantics, and final commitment rules.
2. Prepare authorized language corpora, vocabularies, and personalized dictionaries, recording versions and data scope; retain out-of-vocabulary paths.
3. Build the interface between neural evidence and language scores, distinguishing likelihoods, posteriors, logits, and probabilities that already include priors.
4. Tune language weights, length terms, search width, candidate count, and rejection policies on training/development sets.
5. Implement visible candidates, retention of the original text, selection, undo, and re-entry; log all changes.
6. Independently evaluate neural-only, language-assisted, user-confirmed, and end-to-end communication; consider rare words, negation, and cross-language cases.
7. If corrected text is used to update the neural decoder, clarify whether it is truly confirmed or pseudo-labeled, the available time, and the rollback mechanism.

### 2. Parameters and Auditing

| Parameter | Role | Validation Focus |
| --- | --- | --- |
| Token / vocabulary | Basic units of search and scoring | Chinese word segmentation, proper names, unknown symbols |
| LM version / corpus | Language prior | Data source, personalization, and domain shift |
| $\lambda,\gamma$ | Joint scoring scale | Independent development, double-counted priors and length bias |
| Beam / particles | Search coverage | Latency, pruning, degeneracy |
| Edit weights | Character or word confusion costs | Independent confusion statistics |
| Top-k | Number of visible completion candidates | Coverage, visual search, selection cost |
| Confirmation rule | Authority over suggestions, edits, and commitment | Wrong edits, rejection, withdrawal |
| Commit policy | Streaming prefix stability and commitment | Irreversibility of played/sent content |

It is advisable to save `raw_sequence, neural_scores, candidate_list, lm_version, proposed_edit, accepted_edit, user_confirmation, final_text, commit_time, group_id`. These fields are research suggestions, not a unified specification.

### 3. Mathematical Example: Traceable Candidate Ranking

```python
import math
candidates = [
    ("Raw candidate A", 0.8, 0.1),
    ("Raw candidate B", 0.2, 0.9),
]
for weight in (0, 0.5, 1.0):
    ranked = sorted(candidates,
        key=lambda x: math.log(x[1])+weight*math.log(x[2]),
        reverse=True)
    print(weight, ranked[0][0])
```

The numbers here are only synthetic likelihood ratios and prior examples; real models' probabilities are not guaranteed calibrated, nor can they necessarily be multiplied directly. This code only outputs candidates and does not automatically rewrite or send.

## Performance Evaluation and Quality Control

### 1. Text Errors and Net Benefit

Both character error rate and word error rate can be expressed as

$$
ER=\frac{S+D+I}{N_{\rm ref}},
$$

where $S,D,I$ are substitutions, deletions, and insertions, and the denominator is the number of reference characters or words. ER can exceed 100% when there are many insertions. Punctuation, case, spaces, Chinese word segmentation, and simplified/traditional conversion must be specified. Empty references should be evaluated separately, not forced to divide by zero. Micro pooled and per-sentence macro summaries can be reported, but the two must not be mixed.

For the same set of texts before and after correction, record:

- The number of original errors corrected;
- The number of originally correct items changed to errors;
- The number of original errors unchanged or changed to another error;
- The proportions of user acceptance, rejection, withdrawal, and unknown intention.

Reporting only the final CER may conceal erroneous changes. For genuinely free expression without independent reference text, evaluate through user confirmation, task outcomes, or an explicit proxy, rather than inventing "intention ground truth."

### 2. Selection and Communication Efficiency

Correct characters per minute must use the actual total task time as denominator, including search, waiting, completion, error correction, and confirmation. Raw selections per minute, completion usage rate, keystroke saving rate, and word-candidate top-k recall can also be reported. The selection saving rate can be written $1-N_{\rm used}/N_{\rm baseline}$, stating whether both conditions completed the same text and whether error correction is included. Single-selection accuracy and final text accuracy are not the same quantity.

When comparing different language models, the neural model, vocabulary, confirmation, and time budget should be fixed or changes explicitly stated. Training the language model on test text, taking candidates directly from true target sentences, or tuning $\lambda$ on the final test causes information leakage. General language-model pretraining text may overlap with evaluation corpora and should be detected and declared where possible.

### 3. User Intention and Rare-Content Testing

Design tests such as free input, common phrases, rare names, numbers, negation, dialects, technical terms, and mixed languages; check whether the model systematically favors common expressions. For high-cost semantics such as numbers and medication names, exact matching and user confirmation can be reported separately, but this document does not provide strategies for automatically handling clinical messages. Importantly, language fluency should not be the sole evaluation criterion.

Record online latency distributions, candidate revision frequency, post-commit corrections, and user burden, to evaluate whether assistance actually reduces time and fatigue. Reducing CER with offline autocorrect does not equal an equivalent real-time gain.

## Relationship to Brain–Computer Interfaces

Language assistance combines the low-bandwidth or noisy output of neural interfaces with natural language structure, which can reduce repeated stimulation and character selections, improve sequence search, and provide word completion. However, the system's information sources include neural signals, language corpora, and user feedback. Neural readout and assisted outcomes must be reported separately, and users' right to express rare, atypical, and negated content must be protected. For real-time speech synthesis, confirmed text can serve as one output pathway; direct brain-to-voice does not necessarily pass through complete text, and the two are evaluated differently.

## Representative Studies and Reproduction Information

### 1. A Speed–Accuracy Counterexample in Predictive Spelling

Ryan et al. (2011) used a counterbalanced 58-character transcription task with 24 participants to compare predictive spelling with non-predictive spelling. Completion times were 12 min 43 s and 20 min 20 s, respectively, a time reduction of about 37.5% (calculated from the times in the original paper); the predictive condition showed lower single-selection accuracy and lower P300 amplitude. The study highlights the joint action of interface task load and language selection savings; faster final completion cannot be used to infer improved single-trial neural classification. The journal and PubMed abstract were verified; raw per-person data were not obtained (Ryan et al., 2011, Int J Hum Comput Interact).

### 2. Combining Neural Evidence with Language Models

Speier et al. (2012) used natural language statistics with dynamic classification in P300 spelling. A 2015 follow-up used particle filtering to incorporate a more complex probabilistic automaton into decoding: on offline data from 15 healthy participants, speed and accuracy were better than the compared standard classification and HMM methods, and an online pilot also reported higher speed and accuracy. The abstracts did not provide all effect sizes, so unverified percentages or online sample sizes are not added here (Speier et al., 2012, J Neural Eng; Speier et al., 2015, J Neural Eng).

### 3. Raw Output of Handwriting BCI and Offline Correction

Willett et al. (2021) reported real-time handwriting decoding at 90 characters/min with raw online accuracy of 94.1% in one participant with SCI; offline accuracy with a generic autocorrect exceeded 99%. The online and offline qualifications must be retained; >99% cannot be presented as the online neural decoding accuracy achieved in that experiment. The formal PubMed abstract was verified (Willett et al., 2021, Nature).

### 4. Language-Model Ablation on Speech Sequences

In the text-output task, one clinical-trial participant of Metzger et al. (2023) reached a median of about 78 WPM and 25% WER. In an offline ablation removing the language model and restricted vocabulary and directly using stepwise RNN phoneme predictions, PER was 29.4% (99% CI 26.2–32.8), 10.9 percentage points higher than the complete model. This result only shows that the tested neural model itself carries phoneme information and that the language model also contributes; PER should not be directly subtracted from WER for comparison. The PMC main text and formal journal record were verified (Metzger et al., 2023, Nature).

Willett et al. (2023) reported that one ALS participant achieved WER 9.1% on a 50-word vocabulary and WER 23.8% on a 125,000-word vocabulary, with decoding speed 62 WPM. The information conditions of the two vocabularies differ; results on the small vocabulary should not be treated as open-vocabulary performance. The formal abstract was verified (Willett et al., 2023, Nature).

### 5. Error Feedback and Research Boundaries

Ferrez and Millán (2008) studied ErrP validation procedures in simulated BCI; this provides a neural-feedback route for error detection, not proof that any text error can be automatically withdrawn. This round verified the abstract and does not add unverified cross-task ErrP performance.

## Limitations and Failure Conditions

- Language priors may change the user's true content, especially rare words, negation, and proper names.
- Language models and neural posteriors may double-count priors, and forced dictionaries may block out-of-vocabulary expression.
- Search pruning, particle degeneracy, and dynamic early stopping may discard correct candidates.
- Word completion reduces character selections, but candidate browsing and erroneous edits can increase load; offline metrics do not equal real communication benefit.
- When language-assistance outputs are used as training labels, self-reinforcing bias may develop and requires independent confirmation and online causal validation.
- This round did not run real BCI corpora, user tests, or language-model reproduction; there is no direct quantitative validation for Chinese-specific paradigms, and the relevant parts are methodological derivations and engineering boundaries.

## References

| In-text Citation | Authors/Institutions, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Nature | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| Ryan et al., 2011, Int J Hum Comput Interact | Ryan DB et al. Predictive spelling with a P300-based brain-computer interface: Increasing the rate of communication. | 27:69–84 | https://doi.org/10.1080/10447318.2011.535754 | Human controlled study | Abstract; 24 participants, completion time, and selection accuracy |
| Speier et al., 2012, J Neural Eng | Speier W et al. Natural language processing with dynamic classification improves P300 speller accuracy and bit rate. | 9:016004 | https://doi.org/10.1088/1741-2560/9/1/016004 | Original method study | Journal and PubMed records; language and dynamic classification |
| Speier et al., 2015, J Neural Eng | Speier W et al. Incorporating advanced language models into the P300 speller using particle filtering. | 12:046018 | https://doi.org/10.1088/1741-2560/12/4/046018 | Original method and online pilot | Abstract; offline data from 15 participants and online validation |
| Willett et al., 2021, Nature | Willett FR et al. High-performance brain-to-text communication via handwriting. | 593:249–254 | https://pubmed.ncbi.nlm.nih.gov/33981047/ | Human closed-loop study | Formal abstract; online raw and offline correction separated |
| Metzger et al., 2023, Nature | Metzger SL et al. A high-performance neuroprosthesis for speech decoding and avatar control. | 620:1037–1046 | https://doi.org/10.1038/s41586-023-06443-4 | Human neural communication study | Formal abstract and PMC main text; language-model-free ablation |
| Willett et al., 2023, Nature | Willett FR et al. A high-performance speech neuroprosthesis. | 620:1031–1036 | https://doi.org/10.1038/s41586-023-06377-x | Human closed-loop study | Formal abstract; different vocabularies and speeds |
| Ferrez & Millán, 2008, IEEE TBME | Ferrez PW, Millán JDR. Error-related EEG potentials generated during simulated brain-computer interaction. | 55:923–929 | https://doi.org/10.1109/TBME.2007.908083 | Original ErrP study | Abstract; simulated interaction, not direct clinical validation of text correction |
| Mora-Cortes et al., 2014, Sensors | Mora-Cortes A, Manyakov NV, Chumerin N, Van Hulle MM. Language model applications to spelling with Brain-Computer Interfaces. | 14:5967–5993 | https://doi.org/10.3390/s140405967 | Thematic BCI review | Abstract and official main-text access; classification of language-assistance functions |
| Graves et al., 2006, ICML | Graves A, Fernández S, Gomez F, Schmidhuber J. Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks. | ICML:369–376 | https://doi.org/10.1145/1143844.1143891 | Original algorithm | Publisher abstract; sequence training, not a human BCI experiment |
