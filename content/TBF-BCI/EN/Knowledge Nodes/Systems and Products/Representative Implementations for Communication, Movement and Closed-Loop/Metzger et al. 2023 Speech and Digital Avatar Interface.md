---
publish: true
title: Metzger et al. 2023 Speech and Digital Avatar Interface
description: An implanted speech neuroprosthesis research system achieving text, synthesized speech, and digital facial avatar output based on high-density electrocorticography recording and deep-learning sequence decoding.
created: 2026-12-19T06:26:15.422Z
---

# Metzger et al. 2023 Speech and Digital Avatar Interface

> **One-line introduction:** This system uses high-density electrocorticography (ECoG) to record attempted-speech-related cortical activity and achieves three communication outputs—text, synthesized speech, and digital facial avatar animation—through deep learning (Metzger et al., 2023, Nature).

## Quick Understanding

The user attempts to utter sentences; even when intelligible actual speech cannot be produced, the system can extract articulation-related information from cortical activity. Text output is obtained through neural sequence prediction and a language model; speech output is achieved by mapping neural signals to an acoustic intermediate representation; facial animation presents articulatory movements and non-verbal communicative movements.

What this study decodes is attempted speech, and it cannot be concluded that the system can read arbitrary unexpressed thoughts. The digital avatar is an external communication output, not restoration of the user's own orofacial muscle motor function (Metzger et al., 2023, Nature, Abstract, Figs. 1–4).

## System Identity and Design Goals

- **Research identity:** a multimodal speech neuroprosthesis reported in a 2023 Nature paper; the node name is descriptive and does not represent a formal product name.
- **Developing entities:** University of California, San Francisco (UCSF), University of California, Berkeley, and Speech Graphics and other collaborating institutions.
- **Target task:** to provide fast text communication, intelligible synthesized speech, and a digital avatar with facial expressiveness for people with severe motor and speech impairments.
- **Clinical study background:** registration number NCT03698149 in the original paper.
- **Version scope:** the research implementation published online on 23 August 2023, combined with the authors' correction of 4 July 2024. Subsequent streaming speech-decoding studies are not included in this node's system performance.
- **Data verification date:** 2026-12-08.

Source: (Metzger et al., 2023, Nature; Metzger et al., 2024, Nature).

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Neural recording side | 253-channel high-density ECoG array | Left-hemisphere speech-related cortical surface; non-penetrating intracortical microelectrodes | (Metzger et al., 2023, Nature), Fig. 1 |
| Recording areas | Sensorimotor cortex (SMC) and superior temporal gyrus related areas | Anatomical localization should refer to the 2024 revised version | (Metzger et al., 2023, Nature; Metzger et al., 2024, Nature) |
| Text neural decoder | Recurrent neural network (RNN) predicting 39 speech phoneme-unit classes and a rest class | Speech sequence decoding, not letter-by-letter selection | (Metzger et al., 2023, Nature), Fig. 2 |
| Text sequence search | Connectionist temporal classification (CTC)-related beam search and n-gram language model | Converts phoneme probability sequences into candidate words and sentences | Ibid., Fig. 2 |
| Speech synthesis module | Discrete speech units obtained by self-supervised learning and an audio-generation model | Can personalize pre-injury voice timbre | Ibid., Abstract, Fig. 3 |
| Digital avatar module | Speech-driven facial animation and orofacial movements decoded directly from neural signals | Speech movements and non-verbal communicative movements | Ibid., Abstract, Fig. 4 |
| Speech-event detection | Detects onset of attempted speech from neural features | Used for free-expression demonstrations without an external start cue | Ibid., Supplementary Video 3 description |

Complete Methods and supplementary methods were not obtained directly this round, so original sampling rate, amplifier model, electrode geometric parameters, frequency-band boundaries, network layer count, specific vocoder model, rendering refresh rate, and total system latency are not added. The 253 channels are the original recording array specification and do not mean every model uses 253 valid input channels.

## Data and Control Flow

### Neural Data Acquisition and Model Training

During training, target sentences are presented to the participant, and ECoG activity during silent attempted articulation is recorded. The neural sequence model uses known target sentences as training ground truth and does not require the participant to actually produce intelligible speech, nor does it require pre-obtained accurate per-phoneme aligned ground-truth timing labels.

The original paper reports that text-decoding training data were collected over 13 acquisition days, 9,506 sentence trials in total, averaging about 1.6 h per day. This duration is training-data collection volume, not the total time from implantation to first operation, nor model computational training time (Metzger et al., 2023, Nature, Fig. 2).

### Text Output Path

1. Convert attempted-speech-related cortical activity into a neural feature sequence.
2. The RNN outputs per-time-step phoneme and rest-class probabilities.
3. CTC-related sequence search forms possible phoneme and word sequences.
4. An n-gram language model rescores candidate sentences and outputs the most likely text.

The language model provides lexical and contextual constraints, so the final words are not independently decided word by word by the neural network alone. The original paper separately evaluated neural decoding results without the language model and lexical constraints to distinguish the roles of the two module types (Metzger et al., 2023, Nature, Fig. 2).

### Speech Synthesis Path

The neural decoder predicts discrete acoustic units constructed by a self-supervised speech model, then converts the predicted sequence into sound. The system can incorporate the participant's pre-injury speech materials for personalized voice synthesis. This path should not be simply described as feeding text-decoding results to an ordinary text-to-speech (TTS) system.

Because the participant has long-term anarthria (inability to articulate clearly, not aphasia), the study could not directly obtain their normal voice as synchronous ground-truth acoustic targets for all attempted sentences. Synthesized-speech metrics should be interpreted according to the original study's reference audio and listening-task conventions (Metzger et al., 2023, Nature, Fig. 3, Discussion).

### Digital Avatar Output Path

The original study included facial animation paired with speech output, and a scheme predicting orofacial movements directly from neural activity. The former uses synthesized speech to drive articulation-related facial expression; the latter generates movement representations from neural signals. The study also demonstrated control of non-verbal communicative facial movements.

Evaluation of direct movement decoding included comparing digital-avatar jaw, lip, and mouth-width movement features with corresponding trajectories of healthy speakers, involving correlation after dynamic time warping (DTW). This metric is neither reconstruction accuracy of the user's real facial muscle movements nor text accuracy (Metzger et al., 2023, Nature, Fig. 4, Extended Data Fig. 8).

### Feedback and Interaction Boundaries

The system provides visible text, audible speech, and visible facial animation, and has not verified direct sensory cortex stimulation feedback. The demonstration of uncued voluntary attempted sentences supports feasibility of active initiation of expression, but cannot replace evaluation of false triggers, stop detection, and user-correction performance during continuous asynchronous operation.

## Actual Validation and System Performance

### Study Participant and Task Conditions

Main evidence comes from one clinical trial participant with severe limb and vocal impairments. The original paper reports their inability to articulate normally had lasted more than 18 years. Training and evaluation were based on English attempted-speech tasks and were not a multisubject randomized controlled study.

The original paper includes different corpus sets: 50-phrase-AAC, 529-phrase-AAC, and 1024-word-General. The first two are based on augmentative and alternative communication (AAC) phrases; the latter constructs general sentences from a 1,024-word vocabulary. Phrase count and vocabulary count are not the same metric, nor do they mean the system can only choose among an equal number of fixed candidate sentences (Metzger et al., 2023, Nature, Figs. 2–3).

### Online Text Decoding

The original study used 249 randomly selected sentences not used in model training to evaluate real-time text decoding under the 1,024-word vocabulary condition. The following results are medians with 99% confidence intervals (CI) from the original paper.

| Metric | Measured result | Source |
| --- | --- | --- |
| Word error rate (WER) | 25.5% (19.3%–34.5%) | (Metzger et al., 2023, Nature), Fig. 2c |
| Phone error rate (PER) | 18.5% (14.1%–28.5%) | Ibid., Fig. 2b |
| Character error rate (CER) | 19.9% (15.0%–30.1%) | Ibid., Fig. 2d |
| Real-time decoding speed | 78.3 words/min (75.5–79.4) | Ibid., Fig. 2f |
| Typical speed using existing assistive communication device | 14.2 words/min | Ibid., main text, citation from Supplementary Note 2 main text |

The above speeds are decoding rates as defined by the original study and do not equal long-term net communication speed after deducting error correction, conversational pauses, and output waiting time. The 14.2 words/min is a comparison value for the participant using an existing device, not a result from an independent randomized crossover trial.

The common definition of WER is:

$$
\mathrm{WER}=\frac{S+D+I}{N}\times 100\%
$$

where $S$, $D$, and $I$ are the numbers of word substitutions, deletions, and insertions when aligning to reference text, and $N$ is the number of words in the reference text. PER and CER use corresponding edit-distance conventions with phonemes and characters as units, respectively. With insertion errors, WER can exceed 100%, so $100\%-\mathrm{WER}$ should not be directly used as classification accuracy in all senses.

### Offline Analysis and Vocabulary Expansion

RNN-only prediction without the language model and constrained vocabulary gave a median PER of 29.4% (99% CI: 26.2%–32.8%). This is 10.9 percentage points higher than the full model. This comparison is an offline analysis supporting that the neural sequence model itself has phoneme-recognition capability.

The result of expanding the vocabulary to 39,378 words comes from offline simulation, not an independent online validation once with that vocabulary. Therefore this node does not describe the simulated vocabulary capacity of about 39,000 words as a real-time validated vocabulary size (Metzger et al., 2023, Nature, Fig. 2, Extended Data Fig. 2).

### Synthesized Speech Evaluation

The original study evaluated acoustic differences and listening intelligibility of synthesized speech. Mel-cepstral distortion (MCD) measures spectral-envelope difference between reference audio and synthesized audio, expressed in dB. Under the conditions corresponding to Fig. 3c of the original paper:

| Corpus set | Mean MCD | 99% CI |
| --- | ---: | --- |
| 50-phrase-AAC | 3.45 dB | 3.25–3.82 |
| 529-phrase-AAC | 4.49 dB | 4.07–4.67 |
| 1024-word-General | 5.21 dB | 4.74–5.51 |

Source: (Metzger et al., 2023, Nature), Fig. 3c. Lower MCD generally indicates acoustic features closer to the reference under the same evaluation setting, but cannot be directly converted to listening accuracy. The original paper has other evaluation conditions and listening experiments; their statistical protocols and specific listening values were not fully obtained this round, so other MCD values or text WER are not mixed into this table.

### Digital Avatar Evaluation

The original study demonstrated facial movements varying with speech and non-verbal communicative facial movements, and used healthy speakers' reference movement trajectories to evaluate the direct-decoding scheme. The main-text fragments and figure captions obtained support these functions but are insufficient to fully verify per-movement accuracy, participant or rater sample sizes, all correlation coefficients, and significance tests. Therefore no values are added, nor is it claimed that arbitrary emotional expression or complete natural facial movement has been validated.

Source: (Metzger et al., 2023, Nature), Abstract, Fig. 4 and revised Extended Data figure descriptions.

## Application and Translation Status

Validated scenarios include text communication, synthesized speech, and digital facial avatar interaction for English sentences. The system provides human proof-of-concept evidence for assisted communication in people with severe speech motor impairment, but recognition errors, lexical constraints, external devices, and training requirements remain.

The original study also reported a demonstration of free expression in which the participant actively decided to attempt sentences without an external start cue. This demonstration does not mean round-the-clock unsupervised open conversation has been achieved.

This node records only the historical translation status of the 2023 study. The registration number NCT03698149 serves research-identity tracing; current registration status, regulatory authorization, commercial availability, and long-term home deployment were not independently verified this round, and it is not concluded that the system is marketed or has population clinical efficacy (Metzger et al., 2023, Nature, Abstract, Discussion, Supplementary Video 3 description).

## Safety, Reliability, and Applicability Limits

| Item | Known situation and evidence boundary |
| --- | --- |
| Implantation risks | Although cortical surface recording does not use penetrating microelectrodes, it still involves cranial surgery; complete adverse-event data not obtained |
| Signal stability | Original paper reports cross-day and cross-week recordings supporting training and testing, with some test days needing no same-day retraining; cannot guarantee indefinite calibration-free operation |
| Misdecoding | The 1,024-word online task still has a 25.5% median WER; with negation words, names, and important communication content, errors may change meaning |
| Voluntary expression | Neural event-detection initiation has been demonstrated; false-start rate, rejection rate, and end-to-end latency in continuous use not fully verified |
| Voice and animation | Personalized synthesized voice and facial expression do not mean restoration of the user's own vocal organs or complete natural facial movement |
| Generalization limits | Main data from one participant; same performance for other etiologies, languages, and injury severities not demonstrated |
| Data and localization reliability | The 2024 correction reported that acquisition software configuration caused about half of neural channels to be misordered in data files; authors stated real-time decoding results were unaffected, but anatomical localization and related analyses required revision |

Source: (Metzger et al., 2023, Nature; Metzger et al., 2024, Nature). Verification mechanisms for important communications and neural-data privacy protection are issues to validate in real translation and do not mean this system has implemented specific security policies.

## Version Evolution and Reproduction Materials

### 2024 Author Correction

The formal correction published on 4 July 2024 pointed out that a configuration error in proprietary acquisition software caused about half of neural channels to be in incorrect order in data files. Affected were electrode-to-anatomical-location correspondence, cortical spatial visualization, and analyses relying on anatomical assignment. The authors explicitly stated that main study conclusions and real-time decoding performance were unaffected.

The revision involves one sentence in the main text, Figs. 1 and 5, Extended Data Figs. 7 and 8, and supplementary materials. Statements about somatotopy of speech motor cortex should rely on the revised article, not the un-updated author manuscript. The authors state that corrected results strengthen evidence for persistent somatotopy (Metzger et al., 2024, Nature).

### Reproduction Entrances and Material Boundaries

- [Nature original paper and revised version entry](https://doi.org/10.1038/s41586-023-06443-4)
- [PMC author manuscript entry](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/)
- [University of California scholarly repository paper record](https://escholarship.org/uc/item/5829g475)
- [2024 formal author correction](https://doi.org/10.1038/s41586-024-07735-z)
- [Clinical trial registration entry](https://clinicaltrials.gov/study/NCT03698149) (registration number verified against original paper, current registration details not verified)

This round obtained the original study abstract, main-text fragments and figure captions returned by publisher and PMC searches, and the author correction main text. Direct opening of publisher and PMC full text was restricted; complete supplementary methods, correction supplementary notes, source code, and raw data were not obtained item by item, and the experiment was not actually reproduced. Reproduction work needs particular verification of channel-order correction and data versions and cannot rely only on anatomical mapping in early author manuscripts.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Metzger et al., 2023, Nature) | Metzger, S. L., Littlejohn, K. T., Silva, A. B., et al. (2023). A high-performance neuroprosthesis for speech decoding and avatar control. | Nature, 620(7976), 1037–1046; published online 2023-08-23; PMID 37612505 | [DOI](https://doi.org/10.1038/s41586-023-06443-4); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37612505/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | Original human study, single-participant multimodal communication validation | Verified document identity, abstract, retrieved main text and figure captions, including text performance, some speech-synthesis metrics, and digital-avatar functions; complete methods and supplementary materials not obtained, anatomical analyses must be combined with 2024 correction |
| (Metzger et al., 2024, Nature) | Metzger, S. L., Littlejohn, K. T., Silva, A. B., et al. (2024). Author Correction: A high-performance neuroprosthesis for speech decoding and avatar control. | Nature, 631, E13; 2024-07-04; PMID 38965438 | [DOI](https://doi.org/10.1038/s41586-024-07735-z); [PubMed](https://pubmed.ncbi.nlm.nih.gov/38965438/) | Formal author correction | Verified publisher-returned correction main text; supports channel-order error and its scope, does not provide new independent human functional validation; correction supplementary PDF not verified |
