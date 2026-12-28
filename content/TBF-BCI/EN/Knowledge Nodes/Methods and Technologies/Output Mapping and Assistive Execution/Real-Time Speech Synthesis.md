---
publish: true
aliases:
  - Real-time speech synthesis
  - Streaming speech synthesis
  - Brain-to-voice
  - Speech neuroprosthesis
  - Text-to-speech
  - TTS
  - Streaming brain-to-voice
  - Neural speech synthesis
title: Real-Time Speech Synthesis
description: Explains real-time synthesis architectures for BCI text-to-speech and direct brain-to-voice, causal acoustic decoding, streaming sequence models, vocoders, speech feedback, end-to-end latency, and semantic and acoustic evaluation.
created: 2026-12-19T06:26:15.154Z
---

# Real-Time Speech Synthesis

> **One-sentence summary:** Real-time speech synthesis converts text, phonemes, articulatory movements, or acoustic representations decoded by a BCI into audible speech, and outputs it as quickly as possible during or after expression through causal processing, streaming generation, and audio buffering; neural decoding increment, audio chunk length, and actual end-to-end vocalization latency are distinct metrics (Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature).

## Quick Understanding

One type of brain-controlled speech system first decodes neural activity into text, which is then read aloud by a TTS engine. Another predicts acoustic representations directly from neural activity related to attempted speech and generates waveforms, allowing sound to be played before the sentence has ended. The former facilitates text proofreading, language-model use, and existing speech synthesizers; the latter may preserve time-varying expression such as pitch, rhythm, and prosody, and lets the user hear their own synthesized voice immediately.

Neither can be taken to mean that the user hears sound 80 ms after speaking just because "a neural prediction is produced every 80 ms." The system may need to accumulate neural evidence, wait for acoustic units to be determined, predict duration, synthesize waveforms, and wait for the playback device. Proper evaluation requires measuring the time between actual expression onset and real sound output and stating clearly whether it is an online experiment or an offline simulation.

## Method Objectives and Applicable Conditions

### 1. Output Architectures

| Pathway | Main Input and Output | Characteristics and Limitations |
| --- | --- | --- |
| Neural → text → TTS | Text and punctuation → sound | Easy to confirm semantics; may lose original prosody |
| Neural → phonemes → acoustics → sound | Phoneme sequence and durations → sound | Amenable to layered modeling; phoneme errors propagate downstream |
| Neural → articulatory movement → acoustics → sound | Movement proxies such as tongue and lips → acoustic representation | Uses physiological structure; movement labels may be inferred values |
| Neural → acoustic features → vocoder | Mel spectra, acoustic units, or codec tokens → waveform | Can output chunk by chunk; relies on temporal alignment and acoustic training |
| Multimodal joint decoding | Neural → text, audio, facial movement | Modalities may complement and synchronize; errors may differ across modalities |

(Anumanchipalli et al., 2019, Nature; Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci)

This node focuses on generation of the output sound and real-time performance; text error correction and word completion handle text candidates and commitment; training-label acquisition and alignment handle targets and their timing sources. The high naturalness of general TTS does not prove that neural decoding is correct, and the intelligibility of brain-to-voice audio does not equal the word error rate (WER) of brain-to-text.

### 2. Training Targets and Applicable Conditions

For participants who can actually speak, neural activity and microphone signals can be recorded simultaneously; for people with severe dysarthria or loss of speech ability, natural clear audio strictly corresponding to current attempted speech is usually unavailable. Task prompt text, synthesized reference audio, independent speaker audio, articulatory proxies, or latent alignment can serve as training targets, but their sources must be stated. "Attempted speech" here differs from silent reading, imagined speech, natural vocalization, and involuntary inner activity. The task capabilities in the original studies cannot be interpreted as generally reading out unexpressed thoughts.

## Basic Principles

### 1. Layered Representations from Neural Sequences to Waveforms

Let $X=(x_1,\ldots,x_T)$ be the neural sequence, $Y$ text, $A$ an acoustic representation, and $w$ the audio waveform. The text pathway can be conceptually decomposed as

$$
P(w\mid X)=\sum_Y P_\theta(Y\mid X)P_\phi(w\mid Y,C),
$$

where $C$ may include the voice, language, and prosodic conditions selected by the user. Usually a specific $Y$ is determined or confirmed before sound is synthesized, and the sum is not actually computed over all texts. The direct acoustic pathway is

$$
P(w\mid X)=\int P_\theta(A\mid X)P_\phi(w\mid A,C)\,dA.
$$

For discrete acoustic units, a sum should be used. Both equations are schematic probabilistic models; the text pathway may additionally incorporate neural prosodic features, and the direct acoustic pathway may also exploit linguistic context, so the two are not mutually exclusive.

The acoustic representation determines the information bottleneck: text retains words but does not directly record original pitch and duration; phonemes retain articulatory classes; spectrograms retain time–frequency energy structure but usually lose phase; acoustic tokens learn discrete or continuous representations through models. Even if $A$ is close to the training reference, the vocoder may introduce independent noise and timbre distortion.

### 2. TTS Text Front End, Pronunciation, and Prosody

Text-to-speech typically includes text normalization, grapheme-to-phoneme conversion, duration and prosody prediction, an acoustic model, and a vocoder. Numbers, abbreviations, punctuation, Chinese polyphonic characters, and mixed languages need to be interpreted in context. For example, the same digit string may represent a date, a numeric value, or a phone number; incorrect normalization can change the user's message even if the original text is completely correct.

Prosody includes fundamental frequency $F_0$, duration, intensity, stress, and pauses. Text can provide punctuation cues but does not uniquely determine tone. If the system uses a fixed synthetic voice, it should be stated that the prosody comes from the TTS model or user control and not claim that it comes from neural signals. If $F_0$ is predicted directly, voiced and unvoiced frames must be distinguished; unvoiced frames have no directly interpretable fundamental frequency and cannot simply be treated as a true zero Hz.

### 3. Articulatory Movement Proxies and Acoustic Modeling

Anumanchipalli et al. (2019) used articulatory movements and acoustic representations in a two-stage neural decoding scheme, exploiting the structure of the vocal motor system to improve synthesized intelligibility. Abstractly,

$$
\hat K=f_\theta(X),\qquad \hat A=g_\phi(\hat K),
$$

where $K$ represents features related to articulator movement. Articulatory trajectories in training may be inferred from acoustic signals rather than every organ being directly measured by sensors. The acoustic inverse problem is usually non-unique; movement features estimated from audio can only serve as proxies. Their early offline sentence synthesis in participants who could actually speak cannot directly prove immediate closed-loop speech capability in people with severe paralysis (Anumanchipalli et al., 2019, Nature).

### 4. Acoustic Features and Temporal Resolution

The short-time Fourier transform can be written as

$$
S(m,k)=\sum_{n=0}^{L-1}w[n]a[mH+n]e^{-2\pi i kn/N_{\rm FFT}},
$$

where $L$ is the window length, $H$ the frame shift, and $a$ the waveform. This definition is indexed by the window start, so computation must wait until all samples of the window are available; if the timestamp is defined as the window center, it includes a future half-window. Mel features apply band weights to the power spectrum:

$$
M_{mb}=\log\left(\epsilon+\sum_k W_{bk}|S(m,k)|^2\right).
$$

$W$ is the mel filter bank and $\epsilon$ prevents the logarithm of zero. Training and inference should consistently use the same sample rate, FFT length, window, frame shift, amplitude normalization, and mel definition. Different vocoders expect different feature scales.

For example, a synthesis sample rate of 24 kHz with a frame shift of 240 samples corresponds to 10 ms acoustic frames; an 80 ms audio chunk contains 1920 samples, or ideally 8 such frames. This is only a unit calculation and cannot be used to infer the equipment configuration of any particular paper. Neural input windows, acoustic frames, model output increments, and audio playback chunks can all differ.

### 5. Vocoders and Generative Models

Traditional vocoders synthesize waveforms using parameters such as spectral envelope, fundamental frequency, and aperiodicity; neural vocoders can generate waveforms from mel spectra or learned representations. Autoregressive models write the waveform probability as

$$
P(w_{1:N}\mid A)=\prod_n P(w_n\mid w_{<n},A).
$$

Sample-by-sample dependence may limit real-time generation speed. Parallel convolutions or other generative models can compute in parallel over larger blocks, but their receptive fields may use future acoustic frames. If the trained model is not causal, simple chunked inference may cause boundary distortion or require additional lookahead. Speech quality, inference throughput, first-chunk latency, and actual playable continuity need independent validation.

HiFi-GAN is adjacent evidence for efficient neural vocoders. The formal conference abstract by Kong et al. (2020) reports generating 22.05 kHz audio at 167.9 times real time on a specific V100 GPU configuration, and 13.4 times real time for a small CPU model; this is the throughput of a general speech synthesizer, not BCI vocalization latency, and does not show that the model has no future context or can directly replace the vocoder of a specific neural speech system (Kong et al., 2020, NeurIPS).

Acoustic-unit systems may first predict discrete units and their durations and then generate audio through a synthesizer. The number of repetitions of a unit corresponds to acoustic time steps and is not equivalent to repeating a complete word. Littlejohn et al. (2025) used HuBERT-related acoustic units and an independent text encoder; in the online setting, predictions and a vocoder convert incremental acoustic outputs into audio chunks. That study's architecture is not a unified design for all streaming synthesizers.

### 6. Streaming Sequence Models: CTC and RNN-T

CTC allows a shorter symbol sequence to be obtained from a long neural sequence:

$$
P(Y\mid X)=\sum_{\pi:\mathcal B(\pi)=Y}\prod_t p(\pi_t\mid X).
$$

Blanks and merging of repeats represent unknown alignment paths (Graves et al., 2006, ICML). If the encoder uses future neural information, then even with a CTC loss the system cannot be called strictly causal. Online use requires bounded context and an explicit statement of when symbols are committed.

The RNN transducer (RNN-T) jointly indexes input time $t$ and output index $u$ and can generally be expressed as

$$
h_t=E(X_{\le t}),\quad
g_u=P(Y_{<u}),\quad
p(k\mid t,u)=\operatorname{softmax}(J(h_t,g_u))_k.
$$

Here $E$ is the neural encoder, $P$ the prediction network, and $J$ the joint network. Emitting a blank usually advances input time, whereas emitting a regular symbol advances the output sequence position. Dynamic programming sums over allowed paths to train targets without frame-by-frame alignment (Graves, 2012, arXiv). This abstract expression shows how RNN-T can emit zero or more symbols at one input step; it does not guarantee that every input block necessarily produces an equal-length, immediately playable audio chunk.

The joint streaming system of Littlejohn et al. (2025) processes neural features every 80 ms and separately predicts text and acoustic units, with acoustic duration prediction and a vocoder responsible for audio output. Stronger linguistic priors in their system may produce later, segmented emissions (Extended Data Fig. 6). While a language prior strengthens linguistic constraints, it may increase latency, so model update time alone cannot be used.

### 7. Absence of True Reference Audio and Latent Alignment

For users unable to vocalize clearly, if synthesized audio $A^*$ is used as the target, the synthetic speaking rate and the timing of actual attempted speech usually differ. Sequence targets, latent alignment, or independent timing proxies can be constructed, and their errors analyzed. Forced interpolation to the same length may map one phoneme to the wrong neural activity; post hoc time warping can help training but cannot serve as input available at the time of immediate output.

Let the actual intended expression duration be $T_{\rm attempt}$ and the reference synthesized speech duration be $T_{\rm ref}$. The two need not be equal. The starting point for latency in evaluation should be an actually defined reference for expression onset, not the reference-audio start time passed off as the true moment of neural intention. Without clear sound, the starting point can be obtained from a prompt, an independent measurement, or model detection, with its error declared. The study by Wairagkar et al. (2025) explicitly confronts the problem of having no clear real speech as training labels and demonstrates closed-loop speech synthesis; the specific patient and model cannot be generalized.

### 8. Streaming Commitment, Causality, and Audio Boundaries

Let the last sampling time of the $j$th neural data chunk be $t_j$ and its actual arrival be $a_j$. If the model allows $L$ future context, the earliest time at which the complete input is available is at least the actual arrival time of the corresponding future data. If the decoder also needs to accumulate symbol evidence, output time is delayed further. For real-time claims, the input cutoff time actually used by the model should be stored; latency cannot be reported only relative to the chunk's start time.

Text TTS can use incremental output: text not yet stable is provisional, and is read aloud only after commitment; a direct acoustic stream may not pass through complete text confirmation. Audio already played cannot be withdrawn; subsequent correction can only append clarification or stop the remaining output. Therefore understandable confirmation and stopping mechanisms should be designed for both pathways, especially for important or sensitive expressions. Causal streaming does not mean all words are immediately correct; there is a trade-off between waiting for context and speaking earlier.

Joining audio chunks requires maintaining sample continuity, model state, and boundary handling. Independently generated chunks with phase or amplitude jumps may produce clicks; overlap-add windowing can reduce some discontinuities but changes actual timing and effective output length. This should be validated according to the model's training and inference definitions, rather than claiming seamless generation after arbitrarily cutting audio into chunks.

### 9. Latency Budget, Throughput, and Buffering

Let the actual start of attempted speech be $t_0$ and the first audible output time be $t_{\rm audio}$:

$$
L_{\rm onset}=t_{\rm audio}-t_0.
$$

It decomposes into neural acquisition and buffering, features and decoding, symbol determination, acoustic synthesis, audio queue, and device playback. Because stages may run in parallel, mean durations from different experiments cannot simply be added. If the sound card's internal write time is used instead of actual sound appearance, audio driver and physical output latency are omitted. Independent acoustic references or a validated audio loopback are needed to distinguish electronic from actual sound.

The real-time factor (RTF) is defined as

$$
RTF=T_{\rm compute}/T_{\rm generated\ audio}.
$$

For continuous processing, a sustained $RTF>1$ generally makes real-time playback unsustainable unless other parallelism or pre-generation is used; $RTF<1$ does not guarantee low first-audio latency or an absence of long pauses at the end. Larger audio chunks and greater queue depth can reduce underruns but increase latency. Buffering can be measured in seconds or audio samples, with the sample rate and actual consumption time stated.

For any chunk $j$, if the generated audio length is $d_j$ and completion time is $c_j$, a simple continuous-playback schedule can be expressed as $p_j=\max(c_j,p_{j-1}+d_{j-1})$. When generation finishes later than the scheduled continuous playback point, a gap occurs. This model ignores driver buffering and other tasks and is only for understanding throughput–queue relationships.

### 10. Speech Feedback, Voice Identity, and User Control

Direct brain-to-voice lets users hear synthesized speech while attempting to speak, which may produce auditory-feedback-related neural changes. It must be examined whether the decoder relies on speech-related activity, auditory activity evoked by played sound, or a mixture of both. Littlejohn et al. analyzed the relationship between model-output auditory feedback and articulatory decoding in the Extended Data and main figures; that evidence comes from their single-person system and is not a guarantee that auditory feedback never interferes.

Personalized timbre can use voice clips previously authorized by the user. It is a synthesis-model condition, not automatic reconstruction of the original voice by neural decoding. It should be clear which speech attributes come from neural input and which come from voice conversion or the synthesis model; use, storage, and sharing of voice must comply with user authorization. Users should be able to turn off speech, correct text, withdraw unplayed content, and choose the synthesized voice; erroneous content read aloud automatically cannot be attributed directly to the user.

## Implementation Workflow and Key Parameters

### 1. From Offline Training to Online Output

1. Determine whether the task requires text reading, direct speech, or joint output, and define active expression and non-expression states.
2. Record neural features, text, actual audio, or proxy references; make timing sources, train/test splits, and user permissions explicit.
3. Select a causal or limited-lookahead neural model, sequence targets, and acoustic representation, and verify the interface with the vocoder.
4. Test acoustic quality, emission latency, model load, and out-of-vocabulary expression on independent development data, recording all parameters.
5. Process in actual arrival order during pure software playback, verifying first chunk, continuous playback, pause, cancellation, and stream interruption.
6. Record online neural input, audio chunks, playback times, provisional/committed text, actual auditory feedback, and failure events.
7. Evaluate neural decoding, synthesis intelligibility, semantic fidelity, prosody, and real communication outcomes by layer.

### 2. Key Parameters

| Parameter | Meaning | Validation Points |
| --- | --- | --- |
| Neural window / hop | Neural input and update time | Causality, actual arrival |
| Lookahead | Future context requirement | Actual algorithmic latency |
| Acoustic representation | Phoneme, mel, or acoustic token | Training labels and vocoder compatibility |
| Frame hop / audio sample rate | Acoustic and waveform timing | Units, playback device |
| Emission / duration model | Symbol emission and duration | Pauses, repetitions, truncation |
| Chunk / queue | Output chunks and buffering | Underrun, P99 latency |
| Language prior | Text/speech sequence prior | Semantic change and latency |
| Speaker conditioning | Personalized voice | Authorization, true source |
| Commit / stop | Commitment, cancellation, non-expression state | Played audio is irreversible |

### 3. Synthesis Timeline Example

```python
# No audio or device connection; only simulates chunk completion and playback times
ready = [0.12, 0.19, 0.31, 0.35]
duration = 0.08
end = 0.0
for i, t in enumerate(ready):
    start = max(t, end)
    gap = max(0, t-end) if i else None
    print(i, round(start, 3), gap)
    end = start + duration
```

The synthetic numbers do not represent the latency of any real BCI study. This example distinguishes waiting for the first chunk from subsequent playback gaps and does not simulate real sound cards, networks, model state, or user behavior.

## Performance Evaluation and Quality Control

### 1. Semantics and Intelligibility

Text WER/CER is the sum of substitutions, deletions, and insertions divided by the number of reference words or characters. For audio, WER can be computed from transcriptions by blinded listeners or by a specified version of ASR; the two are not equivalent. ASR has its own language priors, accent biases, and sensitivity to audio quality and cannot be treated as an error-free human reference. The number of listeners, languages, whether the candidate set was known in advance, number of presentations, scoring protocol, and confidence intervals should be reported. Accuracy in a restricted word-choice task cannot be compared directly with open-transcription WER.

PER measures phoneme errors; audio WER, direct text WER, and neural phoneme PER differ in denominators and processing pipelines. Module ablations can be conducted under the same input conditions, but differences between different metrics cannot be attributed directly to the error rate of one vocoder.

### 2. Acoustic and Prosodic Metrics

If trustworthy reference audio with the same content exists, duration, $F_0$, spectral distance, loudness, pauses, and so on can be compared. A common form of mel cepstral distortion is

$$
MCD=\frac{10}{\ln10}\sqrt{2\sum_{k=1}^K(c_k-\hat c_k)^2}.
$$

The cepstral coefficient definition, whether $c_0$ is included, frame alignment, and aggregation method must be stated. Alignment by DTW changes the interpretation of timing error, and synthesized references may differ from the true intended voice. Low MCD does not necessarily correspond to high intelligibility. Subjective naturalness, voice similarity, and expressiveness can use a predefined listening protocol; a single synthesis-quality metric cannot replace user intention.

### 3. Streaming Real-Time Performance

Report separately the latency from expression onset to first audible sound, from the end of expression to synthesis completion, per-chunk generation interval, RTF, buffer-underrun rate, silent gaps, queue backlog, and text revisions. Provide median, P95/P99, maximum, and failure counts, distinguishing physical output from software events. The denominator of WPM must state whether it is expression duration, synthesized audio duration, or total communication time; offline free expression and online prompted sentences cannot be ranked directly against each other.

### 4. Interaction and Generalization

Validate separately across sessions, unseen sentences, unseen words, speaking rates, and non-speech states. For free expression without reference text, evaluation should use user confirmation or another explicit proxy, not ASR output as intention ground truth. Record unintended audio output, repeated sounds, and stop requests separately, verifying that the user can control when to speak externally.

## Relationship to Brain–Computer Interfaces

Real-time speech synthesis turns neural decoding into output closer to natural communication. The text pathway can be combined with error correction, completion, and confirmation modules; direct brain-to-voice enables study of temporal detail, prosody, and closed-loop auditory feedback. Neural interface, synthesizer, and voice personalization are distinct information sources. Research should report the evidence provided by neural signals, the part generated by the model, and final user confirmation, avoiding mistaking fluent sound for accurate word-by-word recovery of intention.

## Representative Studies and Reproduction Information

### 1. Articulatory Movement Intermediate Representation

Anumanchipalli et al. (2019) synthesized neural speech from articulatory movements and voice representations in clinical participants who could actually vocalize, demonstrating a route from cortical activity to audible sound. The public abstract and supplementary demonstrations support the architecture and the research direction of silent simulated speech; all listening-test conditions were not verified from the sources in this round, so unconfirmed accuracy or real-time numbers are not entered (Anumanchipalli et al., 2019, Nature).

### 2. Multimodal Speech Neuroprosthesis

Metzger et al. (2023) enabled three outputs—text, synthesized speech, and a facial avatar—in one participant with severe paralysis of the limbs and vocal tract. The median text rate was about 78 WPM with median WER 25%; these two numbers are **text decoding** results and cannot be taken as audio WER or speech playback rate. The paper demonstrated personalized voice and facial movement; this round verified the formal abstract and relevant paragraphs of the public main text and did not redo audio listening tests (Metzger et al., 2023, Nature).

### 3. Continuous Streaming Brain-to-Voice in 2025

The formal study by Littlejohn et al. (2025-03-31) involved one participant with severe paralysis and no speech ability; neural decoding processed 80 ms increments and simultaneously produced personalized audio and text. In **offline** free-expression playback, Extended Data Fig. 7 compared streaming and delayed synthesis across four blocks: median streaming onset latency was 1.17 s (99% CI 0.94–1.57), and median end latency was 0.14 s (99% CI 0.063–0.362); streaming and delayed schemes achieved 46.5 and 24.8 WPM, respectively. The statistical unit is 200 trials per condition as shown in the caption and cannot be interpreted as 200 participants.

The unseen-word test in Extended Data Fig. 5 was 26-class recognition by a random forest on spectrograms of offline synthesized audio; median accuracy across 744 trials was 46.0% (99% CI 37.0–55.4), with a chance level of 3.85%. This supports some out-of-vocabulary acoustic discriminability and is not human-listener word-recognition accuracy for free speech. The public Nature Neuroscience abstract and Extended Data figure captions were verified; complete training source data were not obtained and models were not run independently (Littlejohn et al., 2025, Nat Neurosci).

### 4. Instantaneous Closed-Loop Speech in 2025

Wairagkar et al. (2025-06-12) implemented brain-to-speech and closed-loop auditory feedback in one participant with ALS and severe dysarthria using 256 microelectrodes implanted in the ventral precentral gyrus. The study emphasized the difficulty of training without clear ground-truth vocalization and the value of speech prosody and immediate feedback. Later, specific latency details were obtained from the Methods and Extended Data Fig. 1c in the PMC author-manuscript index: 36-dimensional acoustic features drove a pretrained LPCNet, synthesizing one 16 kHz waveform frame every 10 ms; generating the speech samples of that frame from neural signal acquisition took less than 10 ms, but playback driving was a larger source of latency. The authors used screen-prompted text to synthesize reference audio and aligned it with neural activity, addressing the absence of clear real speech. The authors also reported controllable intonation and emphasized words and production of out-of-dictionary pseudowords; synthesized speech was not always intelligible. This is a single-person study, and <10 ms is a frame-level measurement from acquisition to sample reconstruction, not the total latency from attempted speech to actual speaker output. The relevant main text and figure captions in the Nature and PubMed abstracts and the public PMC index were verified this round; direct access to the full text remains limited, and complete listening-test statistics not independently obtained were not added (Wairagkar et al., 2025, Nature).

### 5. The 2026 Brain2voice 2.0 Benchmark and Research Status

Wairagkar et al. (2026) proposed a multitask method jointly using continuous acoustic features, discrete acoustic units, and phoneme supervision, with self-supervised and adversarial training to improve acoustic prediction. An abstract multitask objective can be written as $L=L_{\rm acoustic}+\lambda_1L_{\rm token}+\lambda_2L_{\rm phoneme}+\lambda_3L_{\rm aux}$; the terms here express only the idea of joint training, not the original paper's specific loss function, hyperparameters, or reproduction implementation. The public abstract reports causal acoustic-feature and phoneme prediction every 10 ms, raw PER of about 7% on an existing 2025 intracranial-recording benchmark, and WER of 5.24% for listener transcription of synthesized audio without prior knowledge, compared with a baseline of 43.75%. These are the reported benchmark results and cannot be understood as new multi-person clinical experiments, online WER under natural conversation conditions, or performance that has received regulatory recognition.

As of 2026-12-08, this round verified the bioRxiv preprint, the PubMed record dated 2026-11-13, and the official NeurIPS 2026 paper list; the final conference proceedings version and complete online trial results were not verified. The authors' demonstration site explicitly labels its examples as offline reconstructions, and the public code repository README states that code will be released with the peer-reviewed paper; code was not run in this round. It is retained as frontier benchmark evidence and is not assigned the same evidence grade as the actual 2025 closed-loop study (Wairagkar et al., 2026, bioRxiv; NeurIPS, 2026, Paper list; Neuroprosthetics Lab, 2026, Brain2voice demos).

## Limitations and Failure Conditions

- Neural decoding increment, acoustic frame length, audio chunk length, and real vocalization latency must not be conflated.
- Without clear real audio, synthesized references and latent alignment may introduce target bias.
- High naturalness, similar timbre, or correct ASR transcription does not prove that full intention and prosody are faithful.
- Non-causal encoders and post hoc time warping cannot serve as evidence of immediate online performance.
- Language priors, buffering, and symbol commitment affect semantics and latency; played audio cannot be withdrawn.
- Current human evidence is mostly single-person clinical proof of concept and cannot support inferences about general clinical performance; this round did not reproduce speech models, audio playback chains, or user experiments.

## References

| In-text Citation | Authors/Institutions, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Nature | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| Anumanchipalli et al., 2019, Nature | Anumanchipalli GK, Chartier J, Chang EF. Speech synthesis from neural decoding of spoken sentences. | 568:493–498 | https://doi.org/10.1038/s41586-019-1119-1 | Original human study | Public abstract and demonstrations; articulatory proxy and acoustic pathway |
| Metzger et al., 2023, Nature | Metzger SL et al. A high-performance neuroprosthesis for speech decoding and avatar control. | 620:1037–1046 | https://doi.org/10.1038/s41586-023-06443-4 | Human neuroprosthesis study | Abstract and main-text index; three-modal output, text metrics |
| Littlejohn et al., 2025, Nat Neurosci | Littlejohn KT et al. A streaming brain-to-voice neuroprosthesis to restore naturalistic communication. | 28:902–912 | https://doi.org/10.1038/s41593-025-01905-6 | Human streaming study | Abstract and Extended Data Figs. 1, 5, 6, 7; online increments separated from offline latency |
| Wairagkar et al., 2025, Nature | Wairagkar M et al. An instantaneous voice-synthesis neuroprosthesis. | 644:145–152 | https://doi.org/10.1038/s41586-025-09127-3 | Human closed-loop study | Nature and PubMed abstracts; training difficulties, immediate feedback, full-text access limited |
| Graves et al., 2006, ICML | Graves A, Fernández S, Gomez F, Schmidhuber J. Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks. | ICML:369–376 | https://doi.org/10.1145/1143844.1143891 | Original algorithm | Publisher abstract; training on unaligned sequences |
| Graves, 2012, arXiv | Graves A. Sequence Transduction with Recurrent Neural Networks. | arXiv:1211.3711 | https://arxiv.org/abs/1211.3711 | Original algorithm preprint | Abstract; sequence transduction and alignment idea of RNN-T |
| Kong et al., 2020, NeurIPS | Kong J, Kim J, Bae J. HiFi-GAN: Generative Adversarial Networks for Efficient and High Fidelity Speech Synthesis. | Adv Neural Inf Process Syst 33 | https://papers.neurips.cc/paper\_files/paper/2020/hash/c5d736809766d46260d816d8dbc9eb44-Abstract.html | Original general speech synthesis study | Formal abstract; vocoder throughput, not end-to-end brain-to-voice latency |
| Wairagkar et al., 2026, bioRxiv | Wairagkar M et al. Brain2voice 2.0: High-performance voice synthesis brain-computer interface. | bioRxiv; PubMed record 2026-11-13 | https://doi.org/10.64898/2026.06.30.735633 | Preprint and benchmark study | Abstract; existing dataset, causal 10 ms output, and listener WER |
| NeurIPS, 2026, Paper list | NeurIPS. Downloads: 2026 paper list. | Official 2026 conference list | https://neurips.cc/Downloads/2026 | Official conference record | Confirms listing; not full text or clinical validation |
| Neuroprosthetics Lab, 2026, Brain2voice demos | Neuroprosthetics Lab. Brain2voice 2.0 voice synthesis demo. | Research team demonstration site and associated code repository | https://neuroprosthetics-lab.github.io/brain2voice2.0/ | Research team resource | Offline reconstruction examples; README of associated repository https://github.com/Neuroprosthetics-Lab/brain2voice2.0; not run |
