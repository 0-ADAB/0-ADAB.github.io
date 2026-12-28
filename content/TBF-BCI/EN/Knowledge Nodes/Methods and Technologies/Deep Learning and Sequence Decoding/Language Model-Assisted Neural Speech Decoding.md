---
publish: true
aliases:
  - Language model-assisted neural speech decoding
  - Language Model-Assisted Speech Decoding
title: Language Model-Assisted Neural Speech Decoding
description: Using language sequence priors and search constraints to assist the recognition, ranking, and text output of neural speech candidates.
created: 2026-12-19T06:26:15.037Z
---

# Language Model-Assisted Neural Speech Decoding

> **One-sentence introduction:** Language model-assisted neural speech decoding improves the inference of words and sentences by combining neural decoding candidates with their language sequence scores (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

> **Reading chain:** Continue with [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Representative Implementations for Communication, Movement and Closed-Loop/Metzger et al. 2023 Speech and Digital Avatar Interface|Metzger et al.'s Speech and Digital Avatar Interface]] and [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Communication and Expression/Speech Brain-Computer Interfaces|Speech Brain-Computer Interfaces]]; the four-step path is summarized in [[TBF-BCI/EN/Knowledge Navigation/Application Scenarios/Index#How Can What You Want to Say Become Text or Speech?|How Can What You Want to Say Become Text or Speech?]].

## Quick Understanding

A neural decoder can estimate the phonemes or words a user is attempting to produce from cortical activity, but its output contains substitution, omission, and insertion errors. A language model (LM) judges the plausibility of different candidate sequences according to statistical regularities of language, and combines this with neural evidence to determine the text. The resulting sentence is not the product of a pure neural-signal readout; accuracy depends simultaneously on neural decoding, the lexicon, search, and the language model (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

## Method Objectives and Applicability Conditions

| Item | Content |
| --- | --- |
| Input | Probability sequences of phonemes, characters, or words produced by the neural decoder, candidate prefixes, or candidate sentences; optional lexicon and context. |
| Output | A word sequence, text, or candidate list selected by joint scoring. |
| Prerequisite | The neural output units and the LM vocabulary have a definable mapping, the scoring and search interfaces are compatible, and the test context is obtainable in actual use. |
| Objective | Reduce transcription errors and improve usable communication efficiency in the presence of uncertainty in neural observations. |
| Non-objective | Language-model predictions alone cannot prove the user's true intent, nor can they prove that a corresponding language probability distribution exists in the brain. |

This node discusses language priors and search at the decoding stage, and does not expand on general language-model pretraining or brain-signal acquisition. Text-to-speech (TTS) occurs after text and is not equivalent to language-model-assisted decoding (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

## Basic Principles

### Language Sequence Probability

Let the word sequence be $W=(w_1,\ldots,w_U)$. By the chain rule of probability:

$$
P_{\mathrm{LM}}(W)=\prod_{i=1}^{U}P_{\mathrm{LM}}(w_i\mid w_{<i}).
$$

An $n$-gram language model (n-gram LM) approximates the history condition using at most the preceding $n-1$ words; other sequence models can exploit longer text histories. The statistical preferences given by the language model and the candidate evidence provided by the neural data are of different origins (Moses et al., 2021, N Engl J Med, Modeling; Hannun, 2017, Distill).

### Neural Scoring and Language Scoring

Taking CTC character output with a word-level language model as an example, let $X$ be the neural feature sequence and $a(W)$ the character-label sequence corresponding to a candidate text. A common joint score in the log domain can be written as:

$$
\widehat W=\arg\max_{W\in\mathcal H(X)}
\left[\log P_{\mathrm{CTC}}(a(W)\mid X)
+\lambda\log P_{\mathrm{LM}}(W)+\gamma |W|\right].
$$

$\mathcal H(X)$ is the set of searchable candidates, $\lambda$ is the language-model weight, $\gamma$ is an additive per-word length reward or penalty, $|W|$ is the word count, and all scores are dimensionless. This expression adopts one engineering convention of a linear per-word bonus (as opposed to other length terms such as multiplying the log of the word count by a weight); it is an engineering score with adjustable weights and does not necessarily equal a calibrated true posterior probability. Phoneme-level implementations additionally require a lexicon to handle pronunciation variants and the phoneme-to-word mapping (Hannun, 2017, Distill). The above is a general form and does not claim to correspond to all the scoring details of any clinical system.

### Search and Reranking

- **Word-level sequence search:** Consider the word probabilities of the neural classifier together with the language probability of the next word; Moses et al. used a Viterbi decoder to find higher-probability word sequences.
- **Prefix beam search:** Progressively expand multiple candidate label prefixes, using language scores to help retain candidates; a finite beam width makes the search approximate.
- **Multi-stage reranking:** First generate several candidates from neural evidence and a primary language model, then use another model to handle sentence-level dependencies. Later-stage models are limited by the degree of candidate coverage from earlier stages.

(Moses et al., 2021, N Engl J Med; Hannun, 2017, Distill; Card et al., 2024, N Engl J Med)

### Why a Language Model Can Change the Optimal Solution of Neural Decoding

From the perspective of probabilistic modeling, if the generative likelihood $P(X\mid W)$ of the neural observation $X$ is known, Bayes' formula gives

$$
P(W\mid X)=\frac{P(X\mid W)P(W)}{P(X)}.
$$

Since the denominator does not vary with the candidate for a given $X$, the maximum a posteriori solution is equivalent to maximizing $\log P(X\mid W)+\log P(W)$. However, modern neural sequence classifiers often output a conditional probability $P_{\theta}(a(W)\mid X)$, not the generative likelihood $P(X\mid W)$. Their training corpora may already contain language-statistical information. Therefore one cannot simply multiply an arbitrary neural posterior by a language probability and call the result a strict Bayesian posterior. In the absence of an estimated training prior and calibration, a log-linear joint score optimized on a validation set is more accurate. This distinction follows from the probability formula and the definition of CTC probability (Hannun, 2017, Distill).

If the pronunciation lexicon allows multiple pronunciations, let $\mathcal A(W)$ be the set of pronunciation paths for a candidate word sequence. Taking a neural score marginalized over pronunciation paths as an example:

$$
S_N(W;X)=\log\sum_{a\in\mathcal A(W)}
P_{\theta}(a\mid X).
$$

The above assumes that the pronunciation label sequences are mutually distinct and the mapping is determined; if one pronunciation can correspond to multiple words (homophones), this score may be identical, and the word-level language model provides additional discrimination. If pronunciation probabilities, word-boundary constraints, phoneme-insertion penalties, or a maximum-over-paths score are added, the different scoring definitions must be written out explicitly. This expression is a formal illustration of CTC sequence probability and lexicon mapping, not a reproduction of a specific paper's implementation (Hannun, 2017, Distill; Metzger et al., 2023, Nature).

### Estimation, Smoothing, and Sentence Boundaries of n-gram Models

Working at the word level and including a beginning-of-sentence marker and an end-of-sentence marker, the maximum-likelihood estimate of a bigram model is

$$
\widehat P(w\mid h)=\frac{C(h,w)}{\sum_v C(h,v)} .
$$

$h$ is the preceding word and $C(h,w)$ is the count of adjacent word pairs in the training corpus. If the unsmoothed estimate is used directly, unseen word pairs receive zero probability and the whole-sentence score may become negative infinity. Therefore practical n-gram models usually use lower-order distributions to allocate probability mass to unseen events. Discounting, backoff, and interpolation are all mechanisms introduced to address sparse counts. An important feature of Kneser–Ney-style smoothing is that the lower-order probability considers how many different histories a word appears in, not only its overall frequency. Its empirical merits depend on corpus size, order, and counting conditions, and the benefit for BCI participants cannot be inferred directly from language-model corpus experiments (Chen & Goodman, 1999, Comput Speech Lang).

Metzger et al. used a five-gram model with Kneser–Ney smoothing, adding a sentence-level language score within the phoneme-decoding beam search (Metzger et al., 2023, Nature, Methods: Beam-search algorithm). When evaluating, one should disclose whether the language-model corpus contains the test text, the prompt set, or the same sentence patterns. For a known sentence-set task, allowing prior use of the sentence set can be a reasonable task design, but the result cannot be labeled as generalization to completely unseen text.

### Word-Level Dynamic Programming and Finite-State Search

In a simplified word-level model, suppose the detection module has produced $J$ attempted-word events, $q_j(w)$ is the neural word probability of the $j$-th event, and a bigram language model $P(w\mid v)$ is used. Let $V_j(w)$ denote the best cumulative log score ending with word $w$:

$$
V_1(w)=\log q_1(w)+\lambda\log P(w\mid\langle s\rangle),
$$

$$
V_j(w)=\log q_j(w)+\max_v
\left[V_{j-1}(v)+\lambda\log P(w\mid v)\right].
$$

At termination, the end-of-sentence probability is added, and the word sequence is obtained by backtracking from the optimal terminal state along the recorded predecessors. If the vocabulary size is $K$, direct enumeration of predecessors has complexity $O(JK^2)$; higher-order models need to retain more history and usually require pruning or a finite-state representation. This is a simplified mathematical example of Viterbi maximum-path recursion; Moses et al. used a custom Viterbi decoder with word-level language probabilities, but their specific language-model order is not inferred from this (Moses et al., 2021, N Engl J Med, Modeling).

In a phoneme-level CTC system, another implementation is a weighted finite-state transducer (WFST): let the token conversion, pronunciation lexicon, and word-language constraints be $T,L,G$ respectively, and construct the composition $T\circ L\circ G$, so that the search follows paths satisfying phoneme folding, lexicon, and language constraints simultaneously. It must be made explicit whether arc weights are log scores or negative log costs, whether the symbol tables of the graphs are compatible, and how homophones, word boundaries, and blanks are handled. This form applies to constructions that use CTC-token mapping as an upstream stage; the $H\circ C\circ L\circ G$ of the traditional Kaldi hidden Markov model is a different graph and should not be equated with it directly. (Kaldi, verified 2026-12-09, Graph construction; Hannun, 2017, Distill)

### Score Replacement and Candidate Ceiling in Two-Stage Reranking

The first stage outputs a candidate set $\mathcal H_K(X)$, retaining the neural score $S_N$ and the original language-model score $S_1$. If a new language model is used to replace the old one rather than to add an extra prior, the score can be designed as

$$
S_{\mathrm{final}}(W)=S_{\mathrm{first}}(W)
-\lambda_1 S_1(W)+\lambda_2 S_2(W),
$$

where the first stage must have a separable old-model score term. If the design goal is to fuse both models simultaneously, the old term is retained and the new term added; the two approaches must not be conflated. End-of-sentence reranking can exploit full-sentence context, but when the candidate set lacks the true sentence, strict reranking cannot add the true answer. If a later stage uses open-ended text generation rather than candidate reranking, one must separately check whether the added text is supported by neural evidence.

The official Kaldi documentation describes a design that first builds a candidate graph with a smaller model and then rescores with a larger model; the human study by Card et al. reports multi-stage language-model processing of neural phoneme predictions. The former is a speech-recognition tool design, the latter is BCI application evidence, and the internal weights of all models in the Card system must not be inferred from the former (Kaldi, verified 2026-12-09, Decoders; Card et al., 2024, N Engl J Med).

### Numerical Example of Joint Scoring

The following are constructed values, not human-study data. Two candidates have neural sequence probabilities of 0.40 and 0.30, language-model probabilities of 0.01 and 0.08, and equal length. Using only the neural score selects the first candidate. After adding the weight $\lambda$, the condition for the second candidate to win is

$$
\ln(0.30/0.40)+\lambda\ln(0.08/0.01)>0,
$$

that is, $\lambda>\ln(4/3)/\ln 8\approx0.1383$. At $\lambda=0.5$ the second candidate wins. This example only shows that the language prior is sufficient to change the ranking; it does not tell which candidate better matches the user's true intent, so such a change cannot be universally called a correction. The actual weight must be selected on an independent validation set (Hannun, 2017, Distill).

## Implementation Workflow and Key Parameters

1. Clarify the units, probability format, time steps, and decoding constraints of the neural output layer.
2. Determine the target language, vocabulary scope, pronunciation lexicon, and text conventions. Record the source, domain, and model version of the text corpus.
3. Establish a neural-evidence-only baseline and retain the raw decoding results.
4. Add language-model scores at the search or reranking stage; tune the weight and length reward on a validation set.
5. Compare outputs with and without the language model on an independent test set; record neural errors and errors newly introduced by the language model.
6. For an online system, record the times of first-word display, sentence submission, user confirmation, and correction, distinguishing automatic rewrites from the user-approved final text.

This workflow is an implementation recommendation compiled from public methods and trial evaluations (Hannun, 2017, Distill; Card et al., 2024, N Engl J Med).

| Parameter / Configuration | Meaning and quality requirement |
| --- | --- |
| Vocabulary size and coverage | The lexicon size and the proportion of test reference words that can be covered must be reported together; small-vocabulary results cannot be directly extrapolated to open vocabulary. |
| $\lambda$ | Language-score weight. If too large, language preference may override neural evidence; select on a validation set. |
| $\gamma$ | Length reward or penalty, used to adjust the insertion/deletion tendency; the sign and implementation must be explicit. |
| Beam width, number of candidate sentences | Search budget and degree of candidate coverage; record the runtime latency. |
| Context and reranking trigger conditions | E.g., preceding text, end of sentence; true test answers or prompts unavailable at deployment must not be used. |
| Model, lexicon, and text-convention versions | Fix model weights, lexicon, case, and tokenization rules to enable experiment reproduction. |

(Hannun, 2017, Distill; Willett et al., 2023, Nature, Fig. 4a; Card et al., 2024, N Engl J Med)

### Reproduction Conventions for Parameter Selection and Output Recording

It is recommended to save the language-model configuration of each evaluation as a serializable record: corpus version and license, text conventions, tokenizer, lexicon, language units, logarithm base of probabilities, neural score type, beam width/pruning threshold, language-model weight, length term, maximum candidate count, sentence-end determination, and later-stage model version. If the neural score uses natural logarithms while the language model returns base-10 logarithms, convert to a consistent scale before fusion; otherwise the same numerical weight does not carry the same meaning.

For a streaming system, record the times of first display, subsequent updates, and final submission separately. An already-displayed prefix may be modified by later neural evidence and language reranking. Provisional text should be distinguished from submitted text, user cancellation or confirmation operations recorded, and submission rules held constant when comparing models. These are engineering recording recommendations for multi-stage decoding, drawn from the human-experiment workflows of Moses, Card et al. and public search methods, not an established mandatory clinical standard.

## Performance Evaluation and Quality Control

Word Error Rate (WER):

$$
\mathrm{WER}=\frac{S+D+I}{N_{\mathrm{ref}}}\times100\%,
$$

$S,D,I$ are the numbers of word substitutions, deletions, and insertions, and $N_{\mathrm{ref}}$ is the number of reference words. Phoneme Error Rate (PER) uses the same edit-distance convention but counts phonemes. A phoneme-level system can use the raw PER without the language model as an upstream metric; this metric differs from the final WER and cannot be subtracted directly to explain the language-model benefit (Card et al., 2024, N Engl J Med, Evaluation).

### Recommended Evaluation Design

| Comparison / Metric | Explanation |
| --- | --- |
| No LM vs. with LM | Fix the neural output and test trials, compare WER on the same reference; keep search conditions as fixed as possible. |
| LM-only baseline | Evaluate the contribution of the language prior without providing neural evidence; state the generation constraints to avoid mistaking language regularities for neural decoding. |
| New words, low-frequency words, and rare sentences | Stratified tests of domain bias, lexicon limitations, and the direction of error correction. |
| Perfect-sentence accuracy, user correction rate | Complement word-level edit errors; record the user-confirmation rules. |
| Latency and speed | Report the time start/end points, the word-count denominator, and whether reranking and correction are included. |

This is a recommendation compiled by reference to Moses et al.'s comparison of language-model presence/absence and chance level, and Card et al.'s evaluation of prompted versus free conversation. In particular, data isolation must be maintained between training the neural model, tuning the language weight, and final testing (Moses et al., 2021, N Engl J Med, Fig. 2; Card et al., 2024, N Engl J Med, Evaluation).

### Distinguishing Neural Recognition Errors, Search Errors, and Language-Model Errors

For fixed test data, keep the same neural probability output and run the following configurations step by step:

| Configuration | Question to answer |
| --- | --- |
| A: phoneme/character output without language model | How intelligible is the raw label sequence? |
| B: lexicon constraints but no word language model | How much change do the lexicon and tokenization themselves introduce? |
| C: first-stage language model | Compared with B, how much gain or degradation does the language probability cause? |
| D: end-of-sentence reranking | On the same candidate set, how much additional change does the new score bring? |
| E: language model only | Without neural input, are the prompt set or corpus regularities sufficient to produce high scores? |

For a candidate set one can define the oracle candidate error rate (oracle WER):

$$
\mathrm{WER}_{\mathrm{oracle}}
=\frac{\sum_i\min_{W\in\mathcal H_K(X_i)}d(W,W_i^{\mathrm{ref}})}
{\sum_i |W_i^{\mathrm{ref}}|}\times100\%.
$$

$d$ is the word-level edit distance. It is not a deployable performance but a lower bound achievable by picking candidates with the reference answer; the WER of actual candidate reranking will not fall below this value (under the same candidate set, tokenization, and aggregation conditions). If the oracle candidate is also poor, the neural model, lexicon, or candidate search needs improvement; if the oracle candidate is good but the actual output is poor, the ranking score should be examined further. This is a diagnostic method derived from the definitions of edit distance and candidate sets, compatible with Moses's with/without-language-model comparison and the Kaldi candidate-rescoring principle (Moses et al., 2021, N Engl J Med; Kaldi, verified 2026-12-09, Decoders).

One should also count the number of trials that were "originally correct but made wrong by the language model," not only the net error-rate reduction. For example, on the same reference record $E_{\mathrm{before}}$ and $E_{\mathrm{after}}$, and report the absolute percentage-point change and the relative error-reduction rate $(E_{\mathrm{before}}-E_{\mathrm{after}})/E_{\mathrm{before}}$ (when the former is nonzero). It is recommended to report uncertainty by participant, session, and sentence condition, rather than treating correlated time frames as independent statistical samples.

## Relationship to Brain-Computer Interfaces

In an attempted-speech BCI, a language model can be used to turn phonemes or words inferred from cortical activity into readable sentences. It can supply language-sequence dependencies that the upstream model fails to express fully, but it does not increase the neural information directly observed by implanted electrodes. For user-initiated communication, retaining neural candidates and allowing undo and confirmation are reasonable design recommendations, especially when the output may convey important meaning (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

## Representative Studies and Reproduction Information

### Moses et al. (2021): Language-Model Ablation under a Fixed Vocabulary

- Subjects: one participant with anarthria and paralysis, cortical-surface neural recordings, attempting to produce sentences within a 50-word vocabulary.
- Method: detect attempted-word events, classify word probabilities, language model, and Viterbi search.
- Results: across 15 sentence blocks (10 trials each), the between-block median WER was 60.5% (95% CI 51.4–67.6) without the language model and 25.6% (17.1–37.1) with it. The chance-level median WER for sentences randomly generated by the language model alone was 92.1% (95% CI 85.7–97.2).
- Boundary: a restricted 50-word task, a single case; the result cannot be interpreted as a general improvement magnitude for open vocabularies.

(Moses et al., 2021, N Engl J Med, Modeling; Results: Sentence Decoding; Fig. 2)

### Willett et al. (2023): Vocabulary-Size Effect

A reanalysis of vocabulary size in the same study: the recurrent-network output from the 50-word task was reused with vocabularies of different sizes; smaller vocabularies (about 50–100 words) retained a clear error-rate advantage, and WER plateaued after about 1,000 words. This result comes from an offline reanalysis of specified data, not a universal law for all language models or languages. [Offline reproduction code](https://github.com/fwillett/speechBCI) (Willett et al., 2023, Nature, Fig. 4a; Code availability).

### Card et al. (2024): Staged Language Decoding

One participant with amyotrophic lateral sclerosis (ALS) used four 64-electrode arrays. The study made neural phoneme predictions at 80-ms intervals, then used a public language model to compose word sequences, and two more open-source language models to process sentences. The reference intent in free-conversation mode was determined by multiple means, including questioning the participant afterward; this differs from the known reference text of prompted-repetition tasks (Card et al., 2024, N Engl J Med, Decoding Speech; Evaluation).

### Metzger et al. (2023): Phoneme-Level Beam Search and Study-Specific Corpus

The study used cortical-surface neural activity to predict phoneme probabilities and combined a word-level language model with torchaudio's CTC decoding implementation for search. The language model was a five-gram model trained with KenLM using Kneser–Ney smoothing; the training corpus was the 18,284 sentences that qualified before the general sentence set was constructed. It must be made clear that this is a study-specific corpus setting, not a general-purpose language model for arbitrary domains. From this configuration alone, the sentence-by-sentence overlap between the test sentences and the language-model corpus cannot be determined; therefore sentences unseen by the neural network are not equated directly with sentences unseen by the language model. (Metzger et al., 2023, Nature, Methods: Beam-search algorithm)

Moses et al.'s word-level classification scheme and this phoneme-sequence scheme use the language model at different positions: the former exploits word probabilities on already-detected word events, while the latter searches for text from time-step-wise phoneme distributions. The two cannot share unverified input lengths, lexicon constraints, and language-model parameters.

## Applicability Limits and Failure Conditions

- Hard lexicon constraints may exclude words the user wants to say; content that does not enter the candidate set is difficult to recover at a later stage that only performs reranking.
- When neural probabilities are unreliable, the language prior may output a grammatically plausible but intent-wrong sentence. A drop in word error rate does not guarantee that the meaning of every sentence improves.
- Proper nouns, rare expressions, cross-language expressions, and atypical grammar should be validated separately in the target scenario.
- Free conversation does not always have an independently obtainable reference text; the confirmation mechanism and the handling rule for unconfirmed output must be disclosed.
- More complex search and reranking may increase latency; offline evaluation is not equivalent to real-time deployment performance.

The first two items follow from joint scoring and lexicon constraints; the last three are quality-control recommendations arising from the task conditions of clinical studies (Hannun, 2017, Distill; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med). The existing representative single cases cannot establish general effectiveness across different diseases, languages, or user groups.

## References

| In-text citation | Authors / institution, year and title | Journal / publication information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Moses et al., 2021, N Engl J Med) | David A. Moses et al. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria | N Engl J Med 385:217–227 | [DOI](https://doi.org/10.1056/NEJMoa2027540) | Original human study | Modeling, Sentence Decoding, Fig. 2; with/without-LM comparison, 50-word single case. |
| (Hannun, 2017, Distill) | Awni Hannun. Sequence Modeling With CTC | Distill, 2017 | [DOI](https://doi.org/10.23915/distill.00008) | Technical tutorial | Prefix search, LM weight, length reward; not evidence of BCI efficacy. |
| (Willett et al., 2023, Nature) | Francis R. Willett et al. A high-performance speech neuroprosthesis | Nature 620:1031–1036 | [DOI](https://doi.org/10.1038/s41586-023-06377-x) | Original human study | Fig. 4a, Code availability; specified-vocabulary reanalysis, single case. |
| (Card et al., 2024, N Engl J Med) | Nicholas S. Card et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | N Engl J Med 391:609–618 | [DOI](https://doi.org/10.1056/NEJMoa2314132) | Original human study | Decoding Speech, Speech Task Designs, Evaluation; multi-stage decoding, single case. |
| (Chen & Goodman, 1999, Comput Speech Lang) | Stanley F. Chen & Joshua Goodman. An empirical study of smoothing techniques for language modeling | Computer Speech & Language 13:359–394 | [DOI](https://doi.org/10.1006/csla.1999.0128) | Original method and comparative study | Abstract supports the effect of smoothing algorithms, corpora, and order on performance; provides no BCI efficacy evidence. |
| (Kaldi, verified 2026-12-09, Graph construction) | Kaldi. Decoding graph construction in Kaldi | Official online documentation, verified 2026-12-09 | [Documentation](https://kaldi-asr.org/doc/graph.html) | Technical documentation | Composition of lexicon and language-model graphs and symbol meanings; traditional HMM graphs are not CTC graphs. |
| (Kaldi, verified 2026-12-09, Decoders) | Kaldi. Decoders used in the Kaldi toolkit | Official online documentation, verified 2026-12-09 | [Documentation](https://www.kaldi-asr.org/doc/decoders.html) | Technical documentation | Multi-stage candidates and language-model rescoring; not clinical evidence from a neural system. |
| (Metzger et al., 2023, Nature) | Sean L. Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control | Nature 620:1037–1046 | [DOI](https://doi.org/10.1038/s41586-023-06443-4); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | Original human study | Methods: Beam-search algorithm; study-specific vocabulary and corpus conditions, single case. |
