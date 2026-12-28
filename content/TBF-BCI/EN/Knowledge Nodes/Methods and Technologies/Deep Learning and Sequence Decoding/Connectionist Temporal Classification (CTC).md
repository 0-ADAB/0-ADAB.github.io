---
publish: true
aliases:
  - Connectionist Temporal Classification
  - Connectionist Temporal Classification (CTC)
  - CTC
title: Connectionist Temporal Classification (CTC)
description: A training objective and decoding framework that marginalizes over unknown alignments of monotonic discrete label sequences, applicable to neural speech decoding.
created: 2026-12-19T06:26:15.039Z
---

# Connectionist Temporal Classification (CTC)

> **One-sentence introduction:** Connectionist Temporal Classification (CTC) trains sequence-recognition models without frame-level labels by summing over all valid input–label alignment paths (Graves et al., 2006, ICML).

## Quick Understanding

In an attempted-speech brain–computer interface (BCI), researchers may know the sentence a participant attempted to say but not the precise moment each phoneme occurred. CTC uses the entire neural feature sequence and the ordered phoneme labels to train a model. The model gives probabilities for each label and a blank symbol at every time step; during training it computes the total probability of all paths that produce the target phoneme sequence, rather than designating one specific time-alignment path. At inference, the probability sequence is converted into phonemes, characters, or other discrete sequences (Graves et al., 2006, ICML; Metzger et al., 2023, Nature).

## Method Objectives and Applicability Conditions

- **Input:** Variable-length time sequences, such as windowed neural activity features, and the corresponding ordered target label sequence during training.
- **Output:** Per-time-step label distributions and a final discrete label sequence; does not directly output a continuous sound waveform.
- **Prerequisite:** The target order is compatible with the forward direction of input time; the encoder produces enough time steps; the label set is finite and does not itself contain the blank symbol.
- **Boundary:** CTC is a sequence probability model and loss function, not a specific neural network architecture, language model, or electrode-recording technique. It does not require frame-by-frame supervision but still relies on reliable sequence-level training labels (Graves et al., 2006, ICML; Hannun, 2017, Distill).

## Basic Principles

### Label Paths and the Collapse Mapping

Let the encoder output length be $T$ (time steps), the target be $y=(y_1,\ldots,y_U)$, the label set be $\mathcal A$, and add a blank symbol $\varnothing$. At step $t$, the network gives a normalized probability $q_t(k\mid X)$, where $k\in\mathcal A\cup\{\varnothing\}$. $X$ denotes the input neural feature sequence; the encoder may include temporal context.

A path $\pi$ is an extended label sequence of length $T$, with probability

$$
P(\pi\mid X)=\prod_{t=1}^{T}q_t(\pi_t\mid X).
$$

Define the collapse mapping $B$: first merge adjacent repeated symbols, then delete blank symbols. The following are rule demonstrations, not experimental data.

| Path | Collapsed output |
| --- | --- |
| A A B blank | AB |
| A blank A B | AAB |
| blank A A blank | A |

The blank symbol means the step produces no new output label and is not equivalent to true silence or absence of neural activity. A valid path must advance in the target order. If the target length is $U$ and the number of adjacent identical-label pairs is $r$, the collapse rule gives the minimum output steps $T\ge U+r$ (Graves et al., 2006, ICML, §3; Hannun, 2017, Distill).

### Sequence Probability and Training Objective

$$
P(y\mid X)=\sum_{\pi:B(\pi)=y}P(\pi\mid X),
\qquad
\mathcal L_{\mathrm{CTC}}=-\log P(y\mid X).
$$

The probability and loss here are dimensionless. Minimizing the negative log-likelihood increases the total probability of the correct sequence. The probabilities of different paths can contribute jointly to the same label sequence. The highest-probability path cannot simply be treated as the highest-probability sequence (Graves et al., 2006, ICML, Eq. 2–4).

### Forward–Backward Computation

For a nonempty target, insert blanks at the beginning, end, and between labels, forming an extended sequence $z$ of length $S=2U+1$. Let $\alpha_t(s)$ denote the cumulative valid-path probability of reaching extended-sequence position $s$ at step $t$. The recursion is:

$$
\alpha_t(s)=q_t(z_s\mid X)
\left[\alpha_{t-1}(s)+\alpha_{t-1}(s-1)+c_s\alpha_{t-1}(s-2)\right],
$$

where $c_s=1$ when $s>2$, $z_s\ne\varnothing$ and $z_s\ne z_{s-2}$, and 0 otherwise; out-of-bounds terms are 0. Initialization: $\alpha_1(1)=q_1(\varnothing\mid X)$, $\alpha_1(2)=q_1(y_1\mid X)$, others 0.

$$
P(y\mid X)=\alpha_T(S)+\alpha_T(S-1).
$$

The recursion allows staying, advancing one position, and eligible across-blank transitions, with computation growing as the product of $T$ and $U$, without enumerating all paths. The backward variable can further be used to obtain gradients. Practical implementations usually accumulate probabilities in the log domain to avoid underflow from long products (Graves et al., 2006, ICML, §4.1; Hannun, 2017, Distill).

### Inference and the Conditional-Independence Assumption

Greedy decoding takes the maximum-probability label at each step and then applies $B$; prefix beam search keeps multiple prefixes, accumulating separately the probabilities of ending with a blank and with a nonblank. A finite beam width yields a search approximation. A language model can add sequence scores during prefix expansion but is not a necessary component of CTC (Hannun, 2017, Distill).

The CTC path factorization assumes output time steps are conditionally independent given the input. The encoder can still use past or future input context; this assumption is not that neural activity is temporally independent, nor that the model has no context (Graves et al., 2006, ICML; Hannun, 2017, Distill).

### Backward Recursion, State Posteriors, and Gradients

The following uses a backward-variable definition equivalent to the original paper but that does not recount the current time step's emission probability. Let $\mathcal D(s)$ be the set of positions state $s$ may reach at the next time step: includes $s$, the eligible $s+1$, and the eligible $s+2$ when the target position is not blank and is not the same as the current symbol. Define $b_t(s)$ as the conditional probability of completing the target from $t+1$ to $T$, given that we are already at position $s$. Then:

$$
b_T(s)=
\begin{cases}
1,&s\in\{S-1,S\}\\
0,&\text{otherwise}
\end{cases},
\qquad
b_t(s)=\sum_{j\in\mathcal D(s)}q_{t+1}(z_j\mid X)b_{t+1}(j).
$$

Thus $\alpha_t(s)b_t(s)$ already contains exactly one emission probability per time step; for any $t$, $\sum_s\alpha_t(s)b_t(s)=P(y\mid X)$. The original paper's backward variable $\beta_t(s)$ includes the step-$t$ emission probability, so its product must be divided by that probability. The two definitions are distinguished explicitly here to avoid copying the recursion and then dividing again (Graves et al., 2006, ICML, §4.1–4.2, Eq. 5–15).

When $P(y\mid X)>0$, the alignment posterior for label $k$ is:

$$
\gamma_t(k)=\frac{\sum_{s:z_s=k}\alpha_t(s)b_t(s)}
{P(y\mid X)}.
$$

This is a soft-supervision distribution conditioned on the correct target sequence and marginalized over the unknown alignment, satisfying $\sum_k\gamma_t(k)=1$. If $v_{tk}$ is the output score before softmax, applying the chain rule gives the single-sample unreduced loss gradient:

$$
\frac{\partial\mathcal L_{\mathrm{CTC}}}{\partial v_{tk}}
=q_t(k\mid X)-\gamma_t(k).
$$

This result shows CTC needs no external frame-level ground truth: the network generates soft alignment supervision from the whole-sentence label and current parameters; training continues to change these posteriors. $\gamma_t(k)$ is not independent physiological evidence that a label was produced by real neural activity at that moment. (Graves et al., 2006, ICML, §4.2; the gradient here is rewritten in posterior form from the original paper.)

### Complete Numerical Example: Why the Greedy Path Is Not the Maximum-Probability Sequence

The following is a mathematical example constructed from the formulas and verifiable by exhaustive enumeration, not human-study data. The vocabulary contains only A, the A probability at both time steps is 0.4, and the blank probability is 0.6.

| Path | Calculation | Probability | Collapsed output |
| --- | --- | ---: | --- |
| blank, blank | 0.6×0.6 | 0.36 | empty sequence |
| A, blank | 0.4×0.6 | 0.24 | A |
| blank, A | 0.6×0.4 | 0.24 | A |
| A, A | 0.4×0.4 | 0.16 | A |

The sum of all path probabilities is 1. The greedy output is empty, while the correct maximum sequence probability corresponds to A, $P(A\mid X)=0.64$, loss $-\ln(0.64)\approx0.4463$. Given target A, at either time step $\gamma_t(A)=(0.24+0.16)/0.64=0.625$, and the corresponding logit gradient for A is $0.4-0.625=-0.225$. A negative gradient means that, considering that logit alone, gradient descent will increase it.

If the target is AA, two output steps cannot produce AA; at least three time steps are needed, and the shortest valid path must be A, blank, A. The probability of an empty target is the product of blank probabilities at all time steps, without visiting the nonexistent second state. This example is computed directly from the original paper's probability definitions (Graves et al., 2006, ICML, §3–4; Hannun, 2017, Distill).

### State Updates in Prefix Beam Search

Let the prefix be $\ell$, and $p_b(\ell)$, $p_n(\ell)$ be the cumulative probabilities at the previous time step that ended with a blank and with a nonblank, respectively, collapsing to that prefix. Initialize the empty prefix $p_b(\emptyset)=1$, $p_n(\emptyset)=0$. At each new time step, first clear all new states, then use accumulation rather than overwrite updates:

| Current output | New prefix | Probability added |
| --- | --- | --- |
| blank | $\ell$ (blank ending) | $(p_b+p_n)q_t(\varnothing)$ |
| $c\ne\mathrm{last}(\ell)$ | $\ell+c$ (nonblank ending) | $(p_b+p_n)q_t(c)$ |
| $c=\mathrm{last}(\ell)$ | $\ell$ (nonblank ending) | $p_nq_t(c)$ |
| $c=\mathrm{last}(\ell)$ | $\ell+c$ (nonblank ending) | $p_bq_t(c)$ |

The empty prefix has no last character, so all nonblank symbols can extend it directly. After combining all contributions for the same prefix, prune by sorting on $p_b+p_n$. When adding a language model, compute an incremental score only once when the corresponding language unit is actually extended, not repeatedly every frame for the same repeated label. This recursion is a mathematical organization of Hannun's tutorial Inference section; without pruning it gives the exact distribution, while a finite beam width is an approximation (Hannun, 2017, Distill).

### Mechanistic Differences from Other Sequence-Training Methods

| Training method | Alignment supervision | Output dependence and length |
| --- | --- | --- |
| Frame-level cross-entropy | Each valid time step needs a label | Output labels correspond directly to frames; extra methods handle variable-length sequences. |
| CTC | Given target sequence, no frame-level labels | Given input, path probability factorizes over time steps; after standard collapse, output length is constrained by input steps. |
| Recurrent neural network transducer (RNN-T) | Target sequence, marginalized over valid alignments | The prediction network uses output history; multiple labels can be emitted at one input time. |

The distinction follows Graves' original CTC and transducer papers (Graves et al., 2006, ICML; Graves, 2012, arXiv). The transducer's two-dimensional alignment grid, prediction network, or joint network must not be misattributed as necessary parts of standard CTC.

## Implementation Workflow and Key Parameters

1. Organize neural time series and target labels by trial or sentence, ensuring consistent label conventions.
2. Fit preprocessing on the training set; the encoder may use a recurrent neural network (RNN) or other structures producing step-wise distributions.
3. Map the encoder output to $|\mathcal A|+1$ classes and apply log-softmax.
4. Compute the CTC loss from the actual encoder output length and target length, and update parameters by backpropagation.
5. Select search parameters on independent validation data; at test time report results both without and with a language model (where applicable).

The above is a general workflow compiled from the original algorithm and software interfaces (Graves et al., 2006, ICML; PyTorch, 2.15, CTCLoss; Hannun, 2017, Distill).

| Parameter | Meaning and basis for setting |
| --- | --- |
| Label vocabulary and blank index | Must be consistent with training labels, output layer, and inference implementation; PyTorch's default blank index is 0 but is configurable. |
| Output step (ms) | Determined by input windowing and encoder downsampling; must not make the target impossible to align legally. |
| Input/target length (steps/labels) | True lengths must still be passed after batch padding; padded time steps must not be counted as valid paths. |
| Loss reduction | `none`, `mean`, `sum` have different scales; PyTorch's `mean` first normalizes by target length and then takes the batch mean. |
| `zero_infinity` | Can zero out infinite losses and corresponding gradients; illegal samples must be counted separately and must not be treated as fixing the alignment. |
| Beam width and language-model weight | Affect search cost, error rate, and output preference; select on a validation set. |

(PyTorch, 2.15, CTCLoss; Hannun, 2017, Distill)

### Tensor Interface, Variable-Length Batches, and Numerical Implementation

PyTorch's `CTCLoss` takes log-probabilities as input, commonly shaped `(T, N, C)`, where $N$ is the batch size and $C$ is the number of classes including the blank. Targets can be a padded matrix of shape `(N, S_max)` or a concatenated one-dimensional label array. The actual-length arrays must correspond to each sample's valid output steps and number of target symbols (PyTorch, 2.15, CTCLoss, Shape, Parameters).

For a one-dimensional convolution output length, if the valid input length is $L$, kernel width $K$, stride $s$, dilation $d$, and padding $p$ on each side, the integer length in the usual non-ceiling mode is:

$$
T=\left\lfloor\frac{L+2p-d(K-1)-1}{s}+1\right\rfloor .
$$

Multi-stage downsampling must update the valid length layer by layer. This is a length rule derived directly from convolution index ranges, not the default network of any BCI study. For every sample, check $T-U-r$; report its minimum, the number of negative samples, and its relation to speech rate / target length. When changing the time step, realignability must be re-evaluated rather than judged only from the original sampling rate.

The log-domain forward recursion turns multiplication into addition and ordinary addition into `logsumexp`:

$$
\operatorname{LSE}(a_1,\ldots,a_n)=m+
\ln\sum_i e^{a_i-m},\quad m=\max_i a_i .
$$

Unreachable states are negative infinity; when all inputs are negative infinity the result is still negative infinity. During training, check separately for NaN in model outputs, zero valid paths, wrong output lengths, and excessively high blank ratios. Do not rely on `zero_infinity` alone to mask a data–model mismatch. (Graves et al., 2006, ICML, §4.1; PyTorch, 2.15, CTCLoss)

### Recommended Independent Algorithm Verification

The two-time-step example above and the following test set can be used to validate a self-written implementation, then compared sample by sample with the official library. Fix the random seed, class indices, precision, and loss reduction; compare with the unreduced loss rather than the batch mean.

| Test input | Property to check |
| --- | --- |
| $T=2$, target A, probabilities as in the example | Forward result 0.64, loss about 0.4463, A gradients at both time steps −0.225. |
| $T=2$, target AA | No valid path; with infinite-loss zeroing off, an infinite loss or explicit rejection should be reported. |
| $T=3$, target AA | Unique valid path A, blank, A, probability the product of three terms. |
| Empty target | Only the all-blank path; verify the software's condition for supporting empty targets. |
| Padding present in a batch | When the valid length is unchanged and only padding positions change, the loss of the same valid sample should be unchanged. |
| Small vocabulary, short sequences | Exhaustive enumeration of all paths matches dynamic programming; unpruned prefix search matches exhaustive enumeration. |

This set of tests comes directly from the probability definitions and official input conventions, not from clinical validation. A real neural decoding model must additionally verify task generalization, cross-day variation, and end-to-end latency separately.

## Performance Evaluation and Quality Control

The Label Error Rate (LER) is measured by minimum edit distance:

$$
\mathrm{LER}=\frac{S_e+D_e+I_e}{N}\times100\%.
$$

$S_e,D_e,I_e$ are the numbers of substitutions, deletions, and insertions, and $N$ is the total number of reference labels; when labels are phonemes this is the Phoneme Error Rate (PER), and when words, the Word Error Rate (WER). When aggregating, state whether all reference labels are counted or the per-sentence average is used; with many insertions the error rate may exceed 100% (Graves et al., 2006, ICML, §2.1; Card et al., 2024, N Engl J Med, Evaluation).

Recommended quality checks:

- Unit-test samples with repeated labels in the target, blank dominance, very short sequences, and different padding lengths.
- Compare greedy and beam search; distinguish the pure neural sequence error rate from the word error rate after language-model processing.
- Split data by sentence, trial, or session before fitting normalization and models, to prevent adjacent overlapping time windows from entering different sets.
- For online tasks report both output latency and whether the encoder uses future time windows; the CTC loss itself cannot guarantee streaming low latency.

These are engineering-check recommendations formed from path constraints, implementation interfaces, and clinical-study evaluation conventions, and do not imply any specific study performed all of them.

## Relationship to Brain-Computer Interfaces

There may be no measurable temporal correspondence between attempted speech and actual phoneme boundaries. CTC lets researchers train a decoder using prompted sentences and their phoneme sequences. Willett et al.'s intracortical speech system used phoneme-level sequence decoding; Metzger et al. further used CTC for discrete acoustic-unit prediction and fed the result into a vocoder (Willett et al., 2023, Nature; Metzger et al., 2023, Nature).

CTC labels can also be characters or other ordered symbols, but cannot directly replace continuous acoustic regression. CTC output time points are model-alignment results and must not be taken directly as precise moments of real articulatory movement.

## Representative Studies and Reproduction Information

### Graves et al.: Original Method Validation (2006)

- Task: Phoneme recognition on TIMIT voiced English speech, not brain-signal decoding.
- Method: Train a recurrent neural network with CTC and compare with hidden Markov models and hybrid models.
- Evidence: Original paper §3–4 gives probabilities, search, and training algorithms; the original speech experiments show the method is usable but do not constitute clinical BCI validation.
- Implementation entry: [PyTorch CTCLoss](https://docs.pytorch.org/docs/2.15/generated/torch.nn.CTCLoss.html). (Graves et al., 2006, ICML; PyTorch, 2.15, CTCLoss)

### Metzger et al.: Discrete Acoustic-Unit Sequences (2023)

- Subjects: One clinical-trial participant with severe speech and limb paralysis, high-density cortical-surface recordings.
- Method: A recurrent network predicted, with CTC, discrete units extracted by HuBERT from reference speech, then synthesized a waveform; reference units were sampled at 50 Hz and model output-unit probabilities were emitted at 5-ms intervals.
- Limitation: Reference audio came from other speakers or text-to-speech, not the participant's actual voice; the output-probability interval must not be treated as end-to-end speech latency.
- [Study code](https://github.com/UCSF-Chang-Lab-BRAVO/multimodal-decoding); subject-level data require a protocol application. (Metzger et al., 2023, Nature, Methods: Training and inference procedure; Data/Code availability)

## Applicability Limits and Failure Conditions

- Alignment infeasibility: when the target is too long or has too many adjacent repeated labels, no valid path exists and the loss may be infinite.
- Limited output dependence: complex inter-label dependencies cannot be modeled explicitly by CTC path probabilities; an external language model may improve the error rate but also changes the output.
- Non-monotonic tasks: input and output requiring large-scale reordering are generally unsuitable for standard CTC alignment rules.
- Physiological interpretation limit: high-probability label spikes are not precise neural-event time markers; wrong supervision or cross-day signal variation still causes errors.
- Real-time limit: bidirectional encoders, long input windows, and search can all increase latency.

(Graves et al., 2006, ICML; Hannun, 2017, Distill; PyTorch, 2.15, CTCLoss)

## References

| In-text citation | Authors / institution, year and title | Journal / publication information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Graves et al., 2006, ICML) | Alex Graves, Santiago Fernández, Faustino Gomez & Jürgen Schmidhuber. Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks | ICML 2006:369–376 | [DOI](https://doi.org/10.1145/1143844.1143891); [Author's public copy](https://www.cs.toronto.edu/~graves/icml_2006.pdf) | Original method paper | §2–4 and abstract verified; original validation was speech recognition, not BCI. |
| (Hannun, 2017, Distill) | Awni Hannun. Sequence Modeling With CTC | Distill, 2017 | [DOI](https://doi.org/10.23915/distill.00008) | Technical tutorial | Alignment, search, language model, and independence; not clinical evidence. |
| (PyTorch, 2.15, CTCLoss) | PyTorch. CTCLoss | 2.15 documentation, verified 2026-12-09 | [Official documentation](https://docs.pytorch.org/docs/2.15/generated/torch.nn.CTCLoss.html) | Official technical documentation | Tensor shapes, lengths, blank, loss reduction; fixed-version entry. |
| (Willett et al., 2023, Nature) | Francis R. Willett et al. A high-performance speech neuroprosthesis | Nature 620:1031–1036 | [DOI](https://doi.org/10.1038/s41586-023-06377-x) | Original human study | Abstract and decoding / code notes; single case, cannot prove performance for all participants. |
| (Metzger et al., 2023, Nature) | Sean L. Metzger et al. A high-performance neuroprosthesis for speech decoding and avatar control | Nature, 2023 | [DOI](https://doi.org/10.1038/s41586-023-06443-4); [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | Original human study | Abstract, speech-synthesis training and inference methods, data and code availability; single case. |
| (Card et al., 2024, N Engl J Med) | Nicholas S. Card et al. An Accurate and Rapidly Calibrating Speech Neuroprosthesis | N Engl J Med 391:609–618 | [DOI](https://doi.org/10.1056/NEJMoa2314132) | Original human study | Evaluation section supports PER/WER conventions; not an original CTC method paper. |
| (Graves, 2012, arXiv) | Alex Graves. Sequence Transduction with Recurrent Neural Networks | arXiv:1211.3711, 2012 | [Author's copy](https://www.cs.toronto.edu/~graves/icml_2012.pdf); [arXiv](https://arxiv.org/abs/1211.3711) | Original method preprint | Abstract and §2; used to distinguish CTC from the transducer, not human BCI validation. |
