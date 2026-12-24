---
publish: true
title: How Much Information in Language Model Output Comes from Neural Signals?
description: Taking neural language decoding as its subject, this note distinguishes the contributions of neural input, language priors, and external context to text generation, organizes evidence from language-model ablation, neural-input permutation, and noise-control studies, and explains the applicable boundaries of error metrics and conditional mutual information.
created: 2026-12-19T06:26:15.750Z
---

# How Much Information in Language Model Output Comes from Neural Signals?

> **Core question:** When a brain–computer interface combines neural recordings with a language model to generate words, sentences, or continuous text, under a fixed task, language model, and available context, how much additional information does the current trial's neural signal provide for identifying target content? How can this information be distinguished from predictive power contributed by language priors, training-data memorization, and external cues?

## Why It Matters

A [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Communication and Expression/Speech Brain-Computer Interfaces|speech brain–computer interface]] (speech BCI) can decode neural activity during attempted speech into text and use a language model to improve output. In one implanted study, adding a language model reduced the median word error rate of real-time sentence decoding from 60.5% to 25.6% (Moses et al., 2021, N Engl J Med).

Improving communication accuracy with a language model has practical value, but the fluency and correctness of the final text alone cannot show how much current neural information the model used. For example, a methodological study of EEG-to-text found that some of the models tested achieved evaluation results similar to or even better than real EEG under random-noise input (Jo et al., 2026, Sci Rep).

Therefore, this question needs three separate answers:

- Does the current neural recording provide target-related information beyond existing language context?
- To what extent does adding a language model improve or change actual prediction?
- Does the final expression match what the user wanted to convey, rather than merely being grammatically plausible or semantically similar?

These three goals are not equivalent. Language correction that benefits user communication need not be treated as an error, but researchers should specify which inputs and models jointly produced the output, so as not to interpret whole-system performance directly as the decoding capability of the neural signal itself.

## Scope and Operational Definitions

### Subjects of Discussion

This node addresses text-generation systems in which neural recordings participate, mainly including three types of study:

- **Implanted speech neuroprostheses:** Using electrocorticography (ECoG) or intracortical recordings to convert activity related to attempted speech into words or phonemes, then generating text.
- **Non-invasive semantic reconstruction:** Using activity recorded by functional magnetic resonance imaging (fMRI) to predict perceived or imagined content and combining it with a language model to generate sentences.
- **EEG-to-text:** Using scalp electroencephalography (EEG) as input to a language-generation model, including datasets based on reading tasks.

The goals of these tasks differ. Perceived text, read text, imagined language, and speech actively intended for expression should be evaluated separately; reconstruction results from perception tasks cannot be treated directly as voluntary communication ability.

This node discusses the general role of language models and is not limited to large language models (LLM); statistical n-gram language models and neural-network language models are both in scope. It does not expand on specific decoder-training implementations, complete language-model architectures, device selection, clinical efficacy, or general mind-reading.

### Different Sources of Information in the System

| Object | Operational meaning | Example |
| --- | --- | --- |
| Current neural input $X$ | The neural observation or feature actually used for the current prediction | Cortical spiking features, ECoG, EEG, fMRI BOLD signal |
| Target content $Y$ | The reference content the study seeks to identify | Target sentence of attempted speech, perceived stimulus text |
| External context $C$ | Non-neural side information available to the current prediction | Vocabulary, task cue, known preceding text, candidate sentences, external time markers |
| Model parameters $\theta$ | Parameters determined after pretraining and task training, and fixed resources | Neural decoder, language model, pronunciation lexicon |
| Output $\widehat Y$ | Text the system generates from available inputs | Phoneme sequence, word sequence, or semantic description |

What is discussed here is the additional contribution of the current trial's neural input, not the source of all data during training. A language model may be fine-tuned on neural–text paired data, and its parameters may store task-specific regularities; therefore, removing the external language model does not mean the system has no language prior at all.

One should also distinguish genuinely provided preceding text from preceding text the system has itself already generated. The latter may contain information from earlier neural inputs and is not external context independent of neural data. The corresponding experimental protocol and information quantity definition must state what context is being conditioned on.

### Different Meanings of "How Much Information"

| Evaluation target | Quantity that can be used | Cannot be interpreted directly as |
| --- | --- | --- |
| Predictive power of the neural decoder | Word-classification accuracy, raw phoneme error rate | The proportion of words in the final output coming directly from the neural signal |
| Auxiliary gain of the language model | Error-rate difference of the same neural output under different language models | The amount of Shannon information provided by the language model alone |
| Incremental value of the current neural input | Performance difference or log-loss difference between real input and permutation, noise, or no-input controls | The total amount of all neural information |
| Statistical information quantity | Conditional mutual information under a well-defined joint distribution | The unique source of each word in a single sentence |
| Expression fidelity | Word-sequence or semantic consistency with target content, user confirmation | Unique attribution of a physiological source or an unexpressed intention |

The above distinctions are organized around error evaluation in speech neuroprostheses, brain-input control experiments, and information-theoretic definitions (Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature; Tang et al., 2023, Nat Neurosci; Ye et al., 2025, Commun Biol; Cover & Thomas, 2006, Elements of Information Theory).

## Established Understanding and Main Interpretations

### 1. Language models constrain neural decoding results through language priors

A typical staged speech-decoding system first predicts words or phonemes with a neural model, then combines a language model to select a more likely word sequence. For example, Willett et al. used a recurrent neural network (RNN) to predict phonemes and combined it with a trigram language model implemented in Kaldi to generate sentences (Willett et al., 2023, Nature).

In an ideal Bayesian description, given neural observation $X$ and external context $C$, the posterior probability of target text $Y$ satisfies:

$$
p(Y\mid X,C)=
\frac{p(X\mid Y,C)p(Y\mid C)}{p(X\mid C)}
$$

where $p(Y\mid C)$ is the prior of target content given context, and $p(X\mid Y,C)$ describes the probability or probability density of neural recordings under the corresponding content. This relation holds if the denominator is nonzero and all quantities come from the same joint distribution.

This form illustrates how language priors and neural evidence jointly constrain prediction. The semantic decoder of Tang et al. used a language model to generate candidates and evaluated them by the match between brain responses predicted from candidate content and actual recordings (Tang et al., 2023, Nat Neurosci).

In a real system, the neural model may directly estimate phoneme posterior probabilities rather than neural-signal likelihood; it may also use weighted search, lexicon constraints, or end-to-end generation. Therefore, without model calibration, neural-model scores and language-model scores cannot be treated as independent probabilities, and their search weights still less can be interpreted as percentages of information contribution.

### 2. Language priors can improve correctness and can also constrain candidate content

A language model uses word order, grammar, and contextual regularities learned from training data. When neural prediction is ambiguous, it can raise the rank of candidate sequences that fit the context. The vocabulary scope of the language model also affects which outputs can be produced.

Willett et al. (2023, Nature) compared different vocabulary scopes in the same type of neural-decoding pipeline and reduced word error rate by post hoc replacement of an improved language model. This result shows that final error depends on the joint performance of the neural prediction and text-generation modules.

Therefore, a candidate word being correctly recovered does not mean the neural signal alone determined it; a candidate word being wrongly replaced does not necessarily mean the neural information for that word was entirely absent. Errors may relate to neural decoding, language priors, vocabulary limits, or the search process.

If a language model strongly prefers common expressions, recovery of low-probability expressions, names, numbers, negation words, or novel combinations needs dedicated testing. This is an evaluation requirement arising from priors and search mechanisms, not a claim that specific error rates for these categories have been observed in all systems.

### 3. Word error rate measures difference from a reference, not information source

Word error rate (WER) is a commonly used sequence-error metric in speech-decoding research:

$$
\mathrm{WER}=\frac{S+D+I}{N}
$$

where $S$, $D$, and $I$ are the numbers of substitutions, deletions, and insertions needed after a minimal edit alignment of the predicted and reference sequences; $N>0$ is the number of reference words. WER is a dimensionless proportion; multiplied by 100% it can be expressed as a percentage. With many insertions, WER can exceed 100%.

Phoneme error rate (PER) and character error rate (CER) use the corresponding phonemes or characters as comparison units.

Speech neuroprosthesis studies often evaluate the raw neural model's phoneme predictions and the word-sequence output after adding a language model separately (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med; Silva et al., 2024, Nat Rev Neurosci).

PER and WER have different comparison units and cannot be subtracted directly to compute the contribution of the language model or the neural signal. Even with the same WER metric, an error reduction after adding a language model only reflects a performance gain in a specified experiment, not an equal percentage of target information additionally acquired.

Semantic similarity metrics (such as BERTScore) must also be distinguished from word-by-word fidelity. Semantic reconstruction may obtain a good semantic score when the general content is close, but does not guarantee recovery of the original sentence (Tang et al., 2023, Nat Neurosci).

### 4. Information theory can define the additional information in the current neural recording

If target content $Y$ is a discrete random variable (for example, text of finite length under a fixed tokenization rule), the neural observation is $X$, and the actually available external context is $C$, then under a specified task distribution and fixed model-training conditions, the conditional mutual information (CMI) can be written as:

$$
I(Y;X\mid C)=H(Y\mid C)-H(Y\mid X,C)
$$

Equivalently:

$$
I(Y;X\mid C)=
\mathbb E_{Y,X,C}
\left[\log_2
\frac{p(Y\mid X,C)}{p(Y\mid C)}
\right]
$$

where $H$ is Shannon conditional entropy; using base-2 logarithms gives units of bits. This quantity describes, on average, how much uncertainty about target content the current neural observation can still reduce after context is known. The neural observation may be a continuous variable; the object of conditional entropy here is the discrete text variable. Related definitions and non-negativity are given in Cover & Thomas (2006, Elements of Information Theory).

When $0<H(Y\mid C)<\infty$, the ratio $I(Y;X\mid C)/H(Y\mid C)$ can be interpreted as the proportion of remaining target uncertainty eliminated by the neural observation under this statistical distribution. It is not the proportion of words originating from a source, nor the complementarity percentage between the language model and the neural signal. If the context already uniquely determines the target, the denominator is zero and this ratio is undefined.

For a fixed generation system, if after given $X,C$ the randomness of the output does not additionally depend on the true target, then by the conditional data-processing inequality:

$$
I(Y;\widehat Y\mid C)\le I(Y;X\mid C)
$$

Here training parameters are treated as fixed, and any dependence between test targets and training data must be controlled separately. This result is an information-theoretic property, not an estimate of measured transfer efficiency for a particular BCI. A language model can make a limited-performance decoder use existing signals and context more effectively, but producing fluent text alone cannot prove that statistical information about the current target was generated that was absent from prior inputs.

#### Practical model evaluation: log-loss difference is not an unconditional mutual-information estimate

On independent test data, if two models providing normalized target probabilities can be compared:

- $q_1(Y\mid X,C)$: a model with current neural input;
- $q_0(Y\mid C)$: a context baseline without current neural input;

then the following descriptive metric can compare the log loss of target-sequence prediction:

$$
\Delta_{\log}=
\frac{1}{N}\sum_{i=1}^{N}
\log_2
\frac{q_1(y_i\mid x_i,c_i)}{q_0(y_i\mid c_i)}
$$

where $N$ is the number of test sequences and the reference sequences used for computation are required to have nonzero probability; as written above the unit is bits/sequence. One may also normalize by the total number of tokens under fixed tokenization according to research purpose, but the denominator must be stated and bits/sequence, bits/token, and bits/s must not be mixed.

Only when both models' probabilities sufficiently approximate the true corresponding conditional distributions and the test samples represent the target distribution can their expectation be interpreted as an estimate of the corresponding conditional mutual information. In general, this difference contains both model approximation error and baseline-quality effects, and may even be negative; it is not an automatically valid lower bound or unbiased estimate of mutual information.

Comparing likelihoods of a fixed neural-input permutation model is one kind of practical evidence for testing the value of brain input (Ye et al., 2025, Commun Biol). The likelihood win rate reported in that study is not the same metric as the log-loss difference above. This node did not back-calculate conditional mutual information from its published results.

### 5. Neural-input dependence must be tested with appropriate controls

Merely observing generated text under real neural input is insufficient to judge whether the current brain signal played a role. Existing studies have used language-model-only candidate generation, matched-permutation brain recordings, or random-noise input as references (Tang et al., 2023, Nat Neurosci; Ye et al., 2025, Commun Biol; Jo et al., 2026, Sci Rep).

These controls have different goals:

- Removing the external language model: testing the performance change brought by the language model given neural predictions and other fixed components.
- Not inputting current neural signals: testing the prediction level achievable by context and language priors alone.
- Permuting or temporally misaligning neural input: preserving some distributional properties of the input while breaking its correct correspondence with target content.
- Noise input: checking whether the model still produces similar evaluation scores in the absence of target-related neural information.

For a fixed model, replacing inputs tests that model's sensitivity to change; retraining models without neural or with noise input evaluates the level of non-neural prediction allowed by the dataset and training pipeline itself. The two results cannot substitute for each other.

### 6. Teacher-forcing evaluation may introduce true-target preceding text

Teacher forcing uses true previous tokens as conditions for the current prediction during sequence-model training. With $y_{<t}$ denoting the true prefix, training or conditional-likelihood evaluation can use $q(y_t\mid X,C,y_{<t})$.

If true previous tokens cannot be obtained in actual communication but are continuously provided to the model during generation evaluation, the language model gains information unavailable in real deployment. Results under such conditions cannot be interpreted as autonomous full-sentence generation ability.

Free autoregressive generation instead uses the model's own previous outputs as conditions for subsequent prediction. It answers a different question from probability evaluation under true-prefix conditions: the latter can serve as a model-analysis method but must be clearly labeled and cannot replace real generation evaluation (Jo et al., 2026, Sci Rep).

## Key Studies and Evidence

### 1. Direct language-model comparison in an implanted speech BCI

**Study source:** Moses et al., 2021, N Engl J Med.

The participant was a person with anarthria and spastic tetraplegia after a brainstem stroke. The study used cortical surface activity, trained speech-detection and word-classification models, and incorporated a natural language model into real-time sentence decoding.

Results reported in Figure 2A and related text:

| Condition | Median WER | 95% confidence interval |
| --- | ---: | --- |
| Without language model | 60.5% | 51.4%–67.6% |
| With language model | 25.6% | 17.1%–37.1% |

The evaluation involved 15 sentence blocks of 10 trials each. The paper also reported that in an offline isolated-word analysis excluding the natural language model, the speech-detection and word-classification pipeline reached a mean classification accuracy of 47.1%, based on data from 9,000 attempted word productions.

**Evidential significance:** The word-prediction result without a language model provides neural-decoding evidence independent of an external sentence-language model; in the corresponding sentence task, the language model clearly improved text output.

**Applicability boundaries:** The median WERs of the two sentence conditions differ by 34.9 percentage points (by subtracting reported values), but this is not the number of words or percentage of neural information provided by the language model. Isolated-word classification and sentence WER also differ in task and metric and cannot be combined to compute contributions. The study is an attempted-speech experiment in a single participant with a limited vocabulary.

Verification scope: Formal NEJM abstract, searchable Figure 2A-related results in the full text, and corresponding PMC excerpts; full-text page revisit restricted (Moses et al., 2021, N Engl J Med).

### 2. Phoneme decoding and language-model output should be evaluated separately

**Study source:** Willett et al., 2023, Nature.

A participant unable to speak clearly because of amyotrophic lateral sclerosis (ALS) used an intracortical microelectrode array. The system first predicted phonemes from neural activity, then searched word sequences with a language model.

Some results corresponding to Table 1:

| Evaluation condition | Raw RNN PER | Final WER |
| --- | ---: | ---: |
| 125,000-word vocabulary, attempted voiced speech | 19.7% | 23.8% |
| 125,000-word vocabulary, attempted silent speech (mouth movements) | 20.9% | 24.7% |

In a separate post hoc analysis, an improved language model reduced the corresponding WER from 23.8% to 17.4%. This shows that changing the text-generation component can improve output even without new neural observations for the corresponding test trials.

**Evidential significance:** Before generating the final word sequence, the neural model already provided predictive information with phonetic structure; the choice of language model further affects text errors.

**Applicability boundaries:** The raw phoneme model itself was trained under language-label supervision and cannot be called entirely free of language regularities. PER and WER cannot be compared directly as a source proportion. The post hoc replacement result is not equivalent to prospective online validation of the new model.

Verification scope: Formal abstract, searchable publisher text, PMC Table 1 and excerpts on raw phoneme output, and results on the improved language model (Willett et al., 2023, Nature).

### 3. The language-model baseline of fMRI semantic reconstruction retained word-timing information

**Study source:** Tang et al., 2023, Nat Neurosci.

The study trained semantic decoders separately for 3 participants and evaluated them on single-trial fMRI responses to new stories not used in training. The system used a language model to propose candidate text and an encoding model to evaluate the match between brain responses predicted by candidate text and actual recordings.

To test decoding scores, the authors generated 200 null sequences sampled from the language model. The key condition was that these control sequences were generated without using neural data to select semantic content, but retained word timing predicted from brain recordings. The paper reported that real decoding could outperform this control on corresponding evaluations such as WER and BERTScore.

**Evidential significance:** With word-timing conditions held, real brain responses can provide additional predictive value for selecting candidate semantic content.

**Applicability boundaries:**

- The control does not remove all brain-derived information; word-timing estimation still uses brain recordings. Therefore, the comparison focuses on the contribution of semantic content, not the total amount of all neural information.
- The study relied mainly on perceived-story training, with additional evaluation of imagined speech and silent video; semantic similarity cannot be interpreted as word-accurate transcription.
- Individualized training and fMRI measurement conditions for 3 participants limit generalization, and the results cannot be interpreted directly as autonomous real-time communication achievable with portable equipment.

Verification scope: Formal journal abstract, searchable PMC text excerpts on training subjects, null distribution, and evaluation metrics; per-subject data for each metric and all experiments were not fully verified (Tang et al., 2023, Nat Neurosci).

### 4. Clinical communication results cannot by themselves decompose neural and language-model contributions

**Study source:** Card et al., 2024, N Engl J Med.

The study used intracortical recordings in one participant with ALS and severe dysarthria. The system predicted phonemes from neural activity and used a language model to generate more likely English sentences.

The formally published paper reported an early-session WER of 0.44% (95% confidence interval 0.0%–1.4%) with a 50-word vocabulary. After expanding the vocabulary and further training, in a copy task over the final 5 evaluation sessions, the mean WER was 2.5% (95% confidence interval 2.0%–3.1%), with a self-paced attempted-speech rate of 31.6 words/min.

**Evidential significance:** The combination of neural decoding and a language model can achieve fairly accurate text communication in a specified human study. The original text described raw phoneme error and final word error separately for different processing stages.

**Applicability boundaries:** The above WERs are joint-system performance. Different vocabularies, training stages, and tasks cannot serve as controls that change only the language model. This node did not obtain results that uniquely decompose the final WER into neural and language-model contributions, nor did it fully verify ablation analyses in all supplementary materials. Copy-task performance is not equivalent to accuracy in arbitrary voluntary expression.

Verification scope: Formal NEJM abstract and searchable text excerpts on the copy task, model stages, and error definitions; the formally published version rather than a preprint was used (Card et al., 2024, N Engl J Med).

### 5. Correctly paired brain input can increase generation likelihood of the target text

**Study source:** Ye et al., 2025, Commun Biol.

The study proposed BrainLLM, converting fMRI features through an adapter into embeddings a language model can accept and feeding them into a generation model together with a text prompt. The control PerBrainLLM permuted brain recordings across prediction tasks, breaking the correspondence between stimuli and brain responses.

The caption of Figure 2 reported evaluation over 5 participants in the Pereira dataset, 8 in the Huth dataset, and 28 in the Narratives dataset; the real-brain-input model had a likelihood win rate above 0.5 for target continuations relative to the permuted-input control, reaching significance after corresponding multiple-comparison correction. For content less predictable by the language model, the reported advantage of real brain input over the control was generally more pronounced.

**Evidential significance:** In addition to existing text prompts, correctly corresponding brain recordings can provide incremental predictive information for target continuations. Using the same type of language model and permuted-input controls tests the validity of brain data more directly than merely displaying fluent text.

**Applicability boundaries:** The win rate measures the relative likelihood performance of the true target continuation under two model conditions, not the proportion of correct words, free-generation accuracy, or mutual information in bits. The study mainly used perceived language and cannot be generalized directly to arbitrary spontaneous speech; how true preceding text was provided and autonomous-generation conditions should be stated separately. Not all per-dataset training splits and permutation implementations were fully verified, and probability differences were not recomputed.

Verification location: Formal PubMed abstract and captions of Figures 1–3, and searchable publisher text excerpts on PerBrainLLM (Ye et al., 2025, Commun Biol).

### 6. A counterexample in which random noise achieves similar scores

**Study source:** Jo et al., 2026, Sci Rep (published online 2025-12-01).

The study used ZuCo reading-related EEG data to evaluate the EEG-to-text capability of language-model frameworks such as BART, Pegasus, and T5, and introduced random-noise input and comparisons between teacher-forced and non-teacher-forced evaluation.

The study reported that several tested EEG-to-text configurations performed similarly under noise conditions to real EEG conditions, with some results even better. The authors argued that the existing evaluation process cannot adequately prove these models actually used neural language information, and recommended noise baselines and generation evaluation that does not rely on true target prefixes.

**Evidential significance:** High text scores may be explained by language regularities, repeated structures in training data, or true preceding text obtained during evaluation. The actual contribution of current neural input must be tested independently of these factors.

**Applicability boundaries:** The results apply to the tested EEG reading data and model configurations and cannot be generalized to claim all EEG language decoding is invalid, still less to negate independent experimental results from implanted speech BCIs or other modalities. Not detecting performance above the noise baseline is not a statistical proof that real neural information is zero; distributional differences between noise and real input may also affect interpretation.

Verification scope: Formal PubMed abstract and searchable journal and PMC text on methods and main findings; publisher full-text page revisit restricted, so unverified per-model values are not cited. The journal's formal volume is 2026 volume 16, article 350, so the text cites it as 2026 (Jo et al., 2026, Sci Rep).

### 7. Methodological and evaluation principles

The speech neuroprosthesis review by Silva et al. proposed using explicit computational definitions for metrics such as decoding accuracy and speed to improve comparability across studies (Silva et al., 2024, Nat Rev Neurosci). An information-theory textbook provides mathematical definitions of conditional entropy, conditional mutual information, and the data-processing inequality (Cover & Thomas, 2006, Elements of Information Theory).

The former supports standardized evaluation of system performance; the latter provides a theoretical framework for measuring incremental information. Neither can replace brain-input control experiments for a specific system, nor provide a source-proportion ratio applicable to all language decoders.

## Current More Defensible Answers

**For a specified system, the incremental value of neural input can be quantified through the prediction difference between real neural input and appropriate controls; information quantity can also be estimated after specifying probability distributions and statistical assumptions. But the studies verified in this node cannot provide a unified answer, applicable to all systems, to "what percentage of output information comes from neural signals."**

Existing evidence supports the following respectively:

- Neural models can predict words or phonemes without an external sentence-language model, indicating that part of the target-related information can be obtained from recordings (Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature).
- Language models can markedly reduce text errors in a joint system, but the reduced error rate is not the proportion of information contributed by the language model alone (Moses et al., 2021, N Engl J Med; Willett et al., 2023, Nature).
- After controlling for language priors, word timing, or permuted brain input, some fMRI systems still show additional predictive ability for target content (Tang et al., 2023, Nat Neurosci; Ye et al., 2025, Commun Biol).
- Some EEG-to-text configurations do not reliably outperform noise input, indicating that final output scores alone cannot confirm neural information use (Jo et al., 2026, Sci Rep).

### Recommended Validation Combination

The following are evaluation conditions organized from the above studies, not a standard protocol already validated as a whole. Appropriate controls should be chosen according to the actual model structure, and test tasks, samples, and available context should be kept as consistent as possible.

| Evaluation condition | Operational requirement | Conclusion that can be supported |
| --- | --- | --- |
| Full system | Using real neural input and the language context allowed in actual deployment | Text-prediction ability of the joint system |
| Raw neural prediction | Evaluating phoneme, character, or word prediction before external language-model fusion | Predictive ability of the upstream neural-decoding stage |
| No-current-neural-input baseline | Retaining allowed non-neural context and comparable generation conditions | Performance achievable by language and other non-neural information |
| Neural-input permutation | Misaligning recordings with targets across comparable segments, sessions, or samples | Predictive value of correct neural–target correspondence |
| Noise or empty input | Specifying noise generation, amplitude, missing masks, and distributional differences | Model sensitivity to non-informative input and potential evaluation flaws |
| Language-model ablation | Fixing upstream prediction and comparing removal, replacement, or alteration of the language model | Language-model auxiliary gain for given neural predictions |
| Free generation | Not using future content of the true target or unavailable prefixes | Generation performance close to actual use conditions |
| Content-fidelity control | Testing new sentences, low-prior-probability content, key semantic changes, and user confirmation (where applicable) | Expression fidelity within specified content ranges |
| Probability evaluation (as needed) | Reporting normalized likelihood, log loss, and controls, stating tokenization and normalization | Quantifying model prediction information gain; estimating conditional mutual information under extra assumptions |

When implementing controls, training-stage input removal must be distinguished from test-stage input replacement. Removing a single component can simultaneously change input distribution, model capacity, or search space; results should be interpreted together with the specific implementation.

## Evidence Quality and Inference Boundaries

### 1. Performance gain is not a source proportion

For example, the 34.9-percentage-point WER reduction in the study by Moses et al. shows that the language model improved sentence decoding, but this difference cannot be called "the language model provided 34.9% of linguistic information." WER edit counts are not entropy, and errors need not be mutually independent.

Likewise, a final WER of 2.5% for a system does not mean the neural signal independently provided 97.5% of target content. That value belongs to the joint system's text performance (Moses et al., 2021, N Engl J Med; Card et al., 2024, N Engl J Med).

### 2. Neural and linguistic information may be redundant or complementary

The same correct output may be supported by both neural observation and language context; some content requires both to be determined reliably. Performance changes from separate ablations of different modules are not required to sum to 100%.

Conditional mutual information clarifies the additional statistical information after context is given, but its value depends on context definition and the task's joint distribution. Estimates obtained with different candidate sets, vocabulary scopes, or text prefixes cannot be compared as proportions of the same total (Cover & Thomas, 2006, Elements of Information Theory).

### 3. Baseline design determines which alternative explanations can be excluded

Permutation should adequately break target correspondence while preserving the session, participant, and other non-target structure of the recording as much as possible. If real input and random noise differ greatly in distribution, performance decline may partly come from model sensitivity to out-of-distribution input rather than loss of target information.

Tang et al. retained brain-derived word timing, Ye et al. used permuted recordings, and Jo et al. used noise baselines. These designs test different factors and cannot all be called the same control of completely absent neural information.

### 4. True preceding text, task cues, and training data may affect scores

If target sentences contain text seen in training, or are highly constrained by non-neural information such as cues, candidate ranges, or sequence length, the model may predict correctly without using much current neural data.

Therefore, studies should state the relationship between test and training sentences, the context available to the language model, and whether segmentation, prefixes, or timing determined by the true target were used. Likelihood evaluation under true-prefix conditions can be a reasonable auxiliary metric, but cannot replace autonomous-generation evaluation that does not rely on that information (Jo et al., 2026, Sci Rep; Ye et al., 2025, Commun Biol).

### 5. Statistical contribution of neural input is not physiological specificity of target intention

A model being able to use real EEG, MEG, or fMRI input better than noise or permutation controls only shows that these observations contain exploitable target-related information under specified experimental conditions. If recordings also contain peripheral activity, stimulus timing, or other related information, confounding still needs dedicated control; this node did not perform a comprehensive process audit of peripheral artifacts in each study.

For perception tasks, what is recovered is activity information related to stimulus content and should not be interpreted, without independent experiments, as content the user wished to express. For attempted-speech tasks, the source of reference sentences, actual execution, and confirmation mechanisms should also be stated.

### 6. Different modalities and evaluation results cannot be combined directly

| Evidence obtained | Cannot be directly concluded |
| --- | --- |
| Accurate raw phoneme prediction | Every final word is independently determined by the neural signal |
| WER decrease after adding a language model | The same percentage of target information came from the language model |
| Real brain input better than permuted input | Every output content has independent neural evidence |
| Real input and noise perform similarly | Real recordings contain absolutely no language-related neural information |
| High semantic score | Word-accurate reconstruction or user acceptance of all expression |
| High-accuracy communication in a single patient | All patients and everyday contexts have the same ability |

The evidence included in this node comprises single-participant implanted studies, individualized fMRI studies, model re-evaluation on public EEG data, and methodological material. They answer different tasks and information-attribution questions and do not constitute independent repeated measurements of the same model. This round did not conduct a systematic review, data reanalysis, probability-calibration experiment, or independent replication, and therefore does not compute a unified cross-study neural-information proportion.

## Unresolved Questions

The evidence included in this node cannot yet adequately answer the following specific questions:

- For an actually deployed speech BCI, under autonomous expression with limited context, what is the conditional mutual information of the current neural input in bits/token or bits/s? Reproducible probability models, independent test distributions, and time bases are needed.
- When neural evidence is weak and language priors are strong, what fidelity can the model maintain for content the user rarely expresses? Content controls and user confirmation specific to the model are needed.
- Can redundancy and complementarity among neural input, historical neural predictions, external cues, and the language model be reliably quantified in a specified task? A single WER or ablation difference cannot give a unique allocation.
- How can misgeneration without intention, intention changes, and users' ability to correct erroneous text be tested in long-term autonomous communication? This round did not specifically verify corresponding long-term trials or user-autonomy metrics.

These are the answer boundaries of the included evidence, not a statement that the field lacks research. Different languages, end-to-end models, direct speech-synthesis systems, and the latest preprints were not specifically systematically verified.

## References

Verification date: 2026-12-07. The table below distinguishes formal abstracts, figure captions, searchable publisher or PMC full-text excerpts, and textbook definitions. Some full-text pages had restricted access; retrieved abstracts and text fragments are not called full-text verification.

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Moses et al., 2021, N Engl J Med) | Moses DA et al. (2021). Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. | New England Journal of Medicine, 385(3), 217–227. | [DOI](https://doi.org/10.1056/NEJMoa2027540); [PubMed](https://pubmed.ncbi.nlm.nih.gov/34260835/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) | Original human implanted study | Formal abstract and publisher/PMC excerpts of Figure 2A-related results verified: language-model comparison, isolated-word classification; single-participant limited-vocabulary study, full-text revisit restricted. |
| (Willett et al., 2023, Nature) | Willett FR et al. (2023). A high-performance speech neuroprosthesis. | Nature, 620, 1031–1036. | [DOI](https://doi.org/10.1038/s41586-023-06377-x); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37612500/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/) | Original human implanted study | Formal abstract, Table 1, and text excerpts on language model and RNN verified: PER, WER, post hoc language-model improvement; information proportions of the two components cannot be computed. |
| (Tang et al., 2023, Nat Neurosci) | Tang J, LeBel A, Jain S, Huth AG. (2023). Semantic reconstruction of continuous language from non-invasive brain recordings. | Nature Neuroscience, 26, 858–866. | [DOI](https://doi.org/10.1038/s41593-023-01304-9); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37127759/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11304553/) | Original human fMRI semantic-reconstruction study | Formal abstract and text excerpts on null distribution and test conditions verified: 3 people, 200 null sequences, retained brain-derived word timing; semantic contribution is not all neural information. |
| (Card et al., 2024, N Engl J Med) | Card NS et al. (2024). An Accurate and Rapidly Calibrating Speech Neuroprosthesis. | New England Journal of Medicine, 391, 609–618. | [DOI](https://doi.org/10.1056/NEJMoa2314132); [PubMed](https://pubmed.ncbi.nlm.nih.gov/39141853/) | Original human implanted study | Formal abstract and publisher text excerpts verified: early limited-vocabulary and final copy-task WERs, distinction of raw PER and final WER; language-model ablations not fully verified. |
| (Ye et al., 2025, Commun Biol) | Ye Z, Ai Q, Liu Y, de Rijke M, Zhang M, Lioma C, Ruotsalo T. (2025). Generative language reconstruction from brain recordings. | Communications Biology, 8, 346. | [DOI](https://doi.org/10.1038/s42003-025-07731-7); [PubMed](https://pubmed.ncbi.nlm.nih.gov/40025160/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11873242/) | Generative fMRI decoding and dataset-analysis study | Formal PubMed abstract, captions of Figures 1–3, and publisher permutation-control excerpts verified: real vs permuted brain input, target-likelihood win rate; not free-generation accuracy or mutual information. |
| (Jo et al., 2026, Sci Rep) | Jo H, Yang Y, Han J, Duan Y, Xiong H, Lee WH. (2026). Evaluating EEG-to-text models through noise-based performance analysis. | Scientific Reports, 16, 350; published online 2025-12-01. | [DOI](https://doi.org/10.1038/s41598-025-29587-x); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41326639/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12770527/) | Original EEG-to-text evaluation and methodological study | Formal abstract and searchable journal and PMC text verified: ZuCo, noise baseline, teacher-forcing evaluation limits; applies to tested configurations, not all EEG or implanted systems. |
| (Silva et al., 2024, Nat Rev Neurosci) | Silva AB et al. (2024). The speech neuroprosthesis. | Nature Reviews Neuroscience, 25, 473–492. | [DOI](https://doi.org/10.1038/s41583-024-00819-9); [PubMed](https://pubmed.ncbi.nlm.nih.gov/38745103/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11540306/) | Academic review and evaluation recommendations | Formal abstract and text excerpts on evaluation metrics verified: speed and error evaluation in speech neuroprostheses; no direct experimental data on source proportions. |
| (Cover & Thomas, 2006, Elements of Information Theory) | Cover TM, Thomas JA. (2006). Elements of Information Theory, 2nd ed. | Wiley, 2nd ed., Chapter 2 (conditional entropy, conditional mutual information, data-processing inequality). | [DOI](https://doi.org/10.1002/047174882X); [publisher catalog](https://onlinelibrary.wiley.com/book/10.1002/047174882X) | Information-theory textbook | Publisher version and bibliographic information verified, with searchable Chapter 2 definition of conditional mutual information; the text provides mathematical definitions and applications under explicit assumptions, not measured BCI information quantities. |
