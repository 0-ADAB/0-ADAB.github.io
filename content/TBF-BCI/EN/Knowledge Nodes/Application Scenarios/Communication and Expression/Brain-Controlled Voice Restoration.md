---
publish: true
title: Brain-Controlled Voice Restoration
description: An assistive communication application that synthesizes audible speech by decoding speech-related brain activity, covering acoustic reconstruction, streaming synthesis, voice personalization, prosody control, human evidence, and translation limits.
created: 2026-12-19T06:26:15.589Z
---

# Brain-Controlled Voice Restoration

> **One-line introduction:** Brain-controlled voice restoration uses a brain–computer interface (BCI) to convert neural activity when a user attempts to speak into audible speech, providing an assistive spoken-communication route for people with severe anarthria or dysarthria; human studies have validated personalized streaming speech synthesis and low-latency acoustic output, and demonstrated some capacity for prosody control (Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature).

## Quick Understanding

A brain-to-voice neuroprosthesis records brain activity related to speech production, estimates articulation-related representations or acoustic features, and then generates sound that can be played through a speaker. Compared with outputting text alone, this application must also handle issues such as the timing of when sound appears, speech intelligibility, timbre, pitch, and prosody (Silva et al., 2024, Nat Rev Neurosci).

Experiments on streaming speech synthesis in participants with severe paralysis and anarthria now exist, as do experiments on low-latency speech synthesis in individuals with amyotrophic lateral sclerosis. The latter further demonstrated functions such as sentence stress, question intonation, and pitch control (Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature).

The "restoration" in this node mainly refers to device-assisted substitution of spoken-communication function; it does not mean that the vocal cords, articulatory organs, or damaged neural pathways have been repaired, nor that natural vocal ability improves after the device is removed.

## Application Needs and Applicable Scenarios

| Target population or scenario | Functional requirement | Evidence and applicability boundary |
| --- | --- | --- |
| Severe paralysis and anarthria after brainstem stroke | Output audible speech when intelligible speech cannot be produced, with minimal waiting time | Studies of speech synthesis and streaming output driven by high-density cortical surface recordings exist (Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci) |
| Amyotrophic lateral sclerosis (ALS) with dysarthria | Convert attempted speech into intelligible speech, supporting real-time auditory feedback | Single-case studies of chronic implanted word synthesis and continuous speech synthesis exist (Angrick et al., 2024, Sci Rep; Wairagkar et al., 2025, Nature) |
| Users with personal voice-expression needs | Reproduce the individual's pre-morbid voice characteristics as closely as possible, and control speaking rate, intonation, and emphasis | Human evidence of voice personalization and partial prosody control based on historical recordings exists (Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature) |
| Daily conversation, telephone, and remote communication | Reduce communication waiting, improve listener comprehension, and retain the ability to initiate and end expression autonomously | An important translation goal; this round obtained no sufficient evidence of long-term independent use of direct brain-to-voice systems in a broad patient population |

### Knowledge Boundaries

This application belongs to technologies related to augmentative and alternative communication (AAC), with audible speech as its functional output. Applicability should be judged according to etiology, residual articulatory ability, language comprehension, and available neural signals; anarthria, dysarthria, and aphasia should not be conflated.

This node focuses on speech synthesis driven directly by neural activity or via non-text intermediate representations. Decoding text first and then using text-to-speech (TTS) is also a viable route to assisted vocalization, but its primary neural decoding target remains text and should be described separately from schemes that directly predict acoustic features. Brain-controlled speech text output, digital-avatar animation, auditory sensory reconstruction, and natural articulation rehabilitation are not repeated in this node.

The population actually enrolled in studies and the intended service population must be recorded separately. For example, participants undergoing epilepsy presurgical monitoring who can speak normally can provide neural-encoding evidence, but cannot directly demonstrate clinical benefit for patients with anarthria.

## Scientific and Technical Foundations

### From Speech-Motor Representations to Sound

Speech production involves coordinated activity of articulators such as the tongue, lips, jaw, and larynx. Cortical neural recordings contain information related to articulatory movements and the acoustic structure of speech. Anumanchipalli and colleagues used a recurrent neural network to first estimate articulatory-motor representations from cortical activity, then converted them into acoustic features, and finally synthesized sound; the study also demonstrated speech reconstruction under silent mimed articulation (Anumanchipalli et al., 2019, Nature).

The articulatory representations here may be kinematic variables inferred from acoustic data, not direct measurements of the patient's tongue or vocal-fold movement. Raw neural activity, model-predicted articulatory or acoustic representations, and the audio ultimately played should be distinguished.

### Neural Signals and Acoustic Representations

| Information level | Representative form | Interpretive boundary |
| --- | --- | --- |
| Neural recording | Electrocorticography (ECoG), intracortical microelectrode recordings | Observed electrical activity is not the sound waveform itself |
| Neural features | Band power, threshold-crossing events, etc. | Feature definitions and time windows depend on the specific system |
| Intermediate representation | Articulatory movement, mel-frequency-related acoustic features, discrete speech units | Representations estimated by the decoder, not equivalent to actual articulatory actions |
| Audio output | Digital waveform generated by a vocoder or speech-synthesis model | Waveform quality, content correctness, and user intent must be evaluated separately |

The above is a functional synthesis based on studies of articulatory-intermediate representations, streaming speech units, and continuous acoustic prediction (Anumanchipalli et al., 2019, Nature; Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature).

### Streaming Synthesis and Causal Decoding

Streaming speech synthesis outputs speech in segments while neural signals continuously enter the system, without waiting for a complete sentence to finish. Causal decoding means that prediction uses only information available at and before the current moment; offline acausal decoding can use data from after the target moment.

Therefore, offline intelligibility results obtained with acausal models cannot be directly taken as real-time output performance. Even if a causal model can reconstruct historical data frame by frame, actual interactive performance must still be tested through online closed-loop human experiments. Wairagkar and colleagues explicitly compared causal and acausal synthesis, showing that complete sentence information improves offline acoustic reconstruction (Wairagkar et al., 2025, Nature).

### Speech Labels and Voice Personalization

Individuals with severe anarthria cannot provide clear, time-synchronized actual speech as a training target. One research strategy is to generate a synthetic target speech from a prompt text, then temporally align it with neural activity during attempted speech. Wairagkar and colleagues used this method to train an acoustic decoder and explored building a personalized voice from pre-morbid recordings (Wairagkar et al., 2025, Nature).

Littlejohn and colleagues used speech-unit prediction and a voice conversion module to personalize the output timbre using participants' pre-morbid recordings (Littlejohn et al., 2025, Nat Neurosci).

A personalized synthesized voice does not mean that the neural interface independently read the original voiceprint; output timbre also depends on the target recording, the voice model, and the generation process. Pitch and intonation actively controlled by the user, prosody automatically supplied by the model, and preset timbre should also be recorded separately.

## Implementation Routes and Interaction Tasks

### Representative Implementation Routes

| Route | Actual input and output | Representative task and evidence boundary |
| --- | --- | --- |
| Articulatory-representation-driven speech synthesis | ECoG → articulatory-movement estimation → acoustic features → audio | Speaking clinical-monitoring participants and silent mimed-articulation experiments; mainly offline proof of principle (Anumanchipalli et al., 2019, Nature) |
| Cortical-surface-recording-driven word synthesis | Chronically implanted ECoG → neural speech-activity detection → acoustic reconstruction | ALS single-case online word task; cannot be directly extrapolated to open-ended continuous conversation (Angrick et al., 2024, Sci Rep) |
| Speech-unit and personalized synthesis | High-density ECoG → discrete speech representations → audio generation and voice conversion | Speech synthesis and streaming output in participants with severe paralysis (Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci) |
| Continuous acoustic-feature prediction | Intracortical recordings → acoustic and pitch features → vocoder | ALS single-case low-latency speech output and partial prosody control (Wairagkar et al., 2025, Nature) |
| Model fusing acoustic and phoneme prediction | Intracortical recordings → continuous and discrete acoustic representations, phonemes → speech generation | Brain2voice 2.0 evaluated by reconstructing existing data, not a new independent-patient online clinical validation (Wairagkar et al., 2026, bioRxiv) |

### Typical Usage Flow

The following flow is synthesized from representative studies and is not the complete architecture or clinical operating specification of any one system.

1. Assess the user's speech ability, auditory-feedback conditions, and target communication scenarios.
2. Acquire neural activity during prompted speech tasks; retain conditions of actual vocalization, silent articulation, and residual muscle activity.
3. Establish acoustic or language labels corresponding to the tasks, train the decoder, and reserve independent evaluation data.
4. Predict acoustic features or speech units online, and generate audible speech with a synthesis model.
5. Provide auditory feedback to the user, and display text simultaneously when necessary.
6. Evaluate speech content, latency, prosody, false vocalizations, cross-day stability, and user experience separately.

Relevant implementations are found in (Angrick et al., 2024, Sci Rep; Littlejohn et al., 2025, Nat Neurosci; Wairagkar et al., 2025, Nature).

### Volitional Vocalization and Closed-Loop Feedback

Voice activity detection (VAD) is used to decide when to output speech. Practical systems must also distinguish active communication, rest, and speech activity the user does not wish to express externally. Angrick and colleagues used neural voice activity detection for online word synthesis; Wairagkar and colleagues provided real-time closed-loop auditory feedback (Angrick et al., 2024, Sci Rep; Wairagkar et al., 2025, Nature).

It is recommended to treat volitional initiation, pausing, ending, re-speaking, and recovery from false triggers as separate application tasks, rather than evaluating only clearly prompted sentences.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

The following are recommendations for application research and review, and do not represent an existing unified clinical-access standard.

| Evaluation target | Suggested metric | Interpretive boundary |
| --- | --- | --- |
| Speech intelligibility | Word error rate from open transcription by human listeners, sentence comprehension rate; assisted use of automatic speech recognition | Closed-set recognition rate and open-transcription error rate cannot be equated |
| Acoustic quality | Spectral distortion, pitch error, subjective naturalness rating | Acoustic similarity to the synthesis target does not necessarily represent actual language intelligibility |
| Voice personalization | Listener's and the user's ratings of voice-identity similarity | Timbre similarity alone cannot establish intent accuracy |
| Prosody | Stress position, fundamental-frequency variation, intonation and rhythm discrimination | Active control must be distinguished from automatic model generation |
| Real-time performance | Neural-data block processing time, first-vocalization latency, time to output a complete sentence | Different timing start and end points cannot be compared directly |
| Daily communication | Conversation partner's comprehension, turn-taking, communication repair, and independent-use ability | Laboratory reading of transcribed text cannot replace real conversation |
| Long-term reliability | Cross-day performance, calibration time, device availability, user burden, and adverse events | A single-case demonstration cannot prove population clinical benefit |

### Speech Intelligibility and Word Error Rate

In a speech-transcription task with an independent reference text, the word error rate (WER) can be computed as follows:

$$
\mathrm{WER}=\frac{S+D+I}{N}
$$

where $S$, $D$, and $I$ are the numbers of word substitutions, deletions, and insertions under the minimum edit distance, respectively, $N$ is the number of words in the reference text, and $N>0$. The result is a dimensionless ratio that can be converted to a percentage; it can exceed 100% when there are many insertion errors.

This formula is the evaluation definition adopted in this node. For brain-controlled voice restoration, one should specify whether the transcriber is a human listener or an automatic speech recognition (ASR) system, whether candidate words are provided, and whether the reference text comes from a prompted sentence or an independently confirmed utterance. The WER of a direct text decoder is not the transcription WER of synthesized audio. Existing studies have used different methods such as human transcription, constrained-candidate discrimination, and acoustic metrics (Anumanchipalli et al., 2019, Nature; Wairagkar et al., 2025, Nature).

### Latency Measurement Conventions

It is recommended to record separately:

- Neural decoding increment: the time interval between two consecutive updates of a continuous model.
- Single-block processing time: the processing time from acquisition of a specified data block to generation of the corresponding audio samples.
- Speech onset latency: the time from the input starting point defined by the study to the beginning of sound output.
- Conversation response time: the time from the interlocutor finishing a question to the user producing an understandable response, including thinking, initiation, decoding, and error correction.

For example, an 80 ms decoding increment is not equal to an 80 ms speech onset latency; a 10 ms system processing time does not mean that only 10 ms elapse from forming an intention to express to the listener understanding the whole sentence.

### Representative Human Studies

| Study | Participants and task | Reported results | Evidence limitations |
| --- | --- | --- | --- |
| (Anumanchipalli et al., 2019, Nature) | Participants undergoing intracranial clinical monitoring; ECoG recordings and sentence speech reconstruction | Synthesized distinguishable speech using articulatory intermediate representations, and also demonstrated reconstruction of silent mimed articulation | Mainly offline analysis; human-listener transcription used a limited word pool and cannot serve as evidence of open conversation in patients with anarthria |
| (Metzger et al., 2023, Nature) | Single case with severe limb and speech motor impairment; high-density ECoG | Demonstrated speech synthesis and pre-morbid voice personalization | Text and avatar results should be evaluated separately; a 2024 author correction exists, detailed updates await re-verification, and this node does not adopt unverified specific intelligibility values |
| (Angrick et al., 2024, Sci Rep) | ALS single case with dysarthria; chronic subdural electrodes; online word synthesis | Synthesized distinguishable words and reported voice- and speaking-rate-related features | Word task, not open-ended continuous speech validation |
| (Littlejohn et al., 2025, Nat Neurosci) | Single case with severe paralysis and anarthria; high-density ECoG; streaming speech-unit synthesis | 80 ms neural decoding increment; achieved personalized online speech synthesis | Decoding increment is not speech onset latency; offline continuous-decoding experiments cannot be rewritten as long-term volitional online use |
| (Wairagkar et al., 2025, Nature) | ALS single case T15 with severe dysarthria; 256 microelectrodes in ventral precentral gyrus; real-time acoustic synthesis | Paper reports the process from signal acquisition to speech-sample synthesis completed within 10 ms; median WER of 43.75% for open human-listener transcription | Single case with still-obvious intelligibility limits; 10 ms does not indicate overall conversation time |

### Streaming Output and Speech Onset Latency

Littlejohn and colleagues compared streaming and delayed synthesis. In the evaluation of 200 trials per condition reported in the paper, streaming synthesis had a speech onset latency of 1.17 seconds (99% CI: 0.94–1.57 s) and a synthesis rate of 46.5 words/minute (99% CI: 41.6–54.9); delayed synthesis had a rate of 24.8 words/minute (99% CI: 21.6–27.1) (Littlejohn et al., 2025, Nat Neurosci); see the original streaming-synthesis comparison figure and its caption.

The above are specific comparison results under the definitions of the paper; this round did not obtain the full text to re-verify item by item all timing starting points and experimental details. The rate cannot be directly interpreted as the number of words per minute a user can express in uncued daily communication. The study also examined continuous speech detection and uncued expression in offline analysis, which must be distinguished from online validation.

### Low-Latency Acoustic Output and Prosody

Wairagkar and colleagues recorded neural activity from the ventral precentral gyrus of an ALS participant and generated audio using 10 ms sound frames. In the reported human open-transcription evaluation, the median phoneme error rate (PER) was 34.00% and the median WER was 43.75% (Wairagkar et al., 2025, Nature); see the original Figure 2l and related results.

The study also set up a peripheral physiological-signal control. In another 30-trial comparison, speech generated from neural recordings had a median WER of 43.60%, while speech generated from stethoscope signals had a WER of 100%. This is an independent control analysis and should not be combined with the 43.75% from the main transcription evaluation (Wairagkar et al., 2025, Nature); see the original Extended Data Figure 5 related results.

The study further demonstrated control abilities such as in-sentence stress, question intonation, and pitch variation. Some functions used dedicated decoders and preset acoustic adjustment, so it cannot be concluded that all natural prosodic features were reconstructed continuously and independently from neural signals.

### 2026 Recent Advance: Brain2voice 2.0

Wairagkar and colleagues released the Brain2voice 2.0 study in 2026, combining continuous acoustic features, discrete acoustic units, and phoneme prediction for speech synthesis. The preprint reports a WER of 5.24% when transcribing synthesized speech with human listeners without special training, compared with a baseline of 43.75% from the previous study (Wairagkar et al., 2026, bioRxiv).

The research abstract and public demonstration description obtained this round support the following qualifications:

- The evaluation used previously published intracortical brain-to-voice data, not newly added independent patients.
- The model supports causal frame-by-frame prediction, but the public demonstration states that its audio came from offline reconstruction.
- This value does not mean the new system has completed long-term online closed-loop human use, nor is it a population clinical-efficacy result.

The study is also listed in the NeurIPS 2026 official download directory. This round did not verify the complete formal conference paper version, review records, or statistical changes between different preprint versions; therefore the actually obtained bioRxiv content is used as the citation object, the preprint evidence status is retained, and the result is not regarded as completed online clinical validation.

### Reproduction Resources

The 2025 study by Wairagkar and colleagues provides [Dryad neural data and models](https://doi.org/10.5061/dryad.2280gb64f) and [brain-to-voice synthesis code](https://github.com/Neuroprosthetics-Lab/brain-to-voice-2025). The Dryad record shows the data were updated in May 2026, adding previously unreleased speech-synthesis session data (Wairagkar et al., 2025, Dryad).

This round only verified public resource pages and the papers' public statements; it did not download all data, run the code, or reproduce the statistical results.

## Current Maturity and Translation Conditions

As of December 7, 2026, the evidence obtained this round covers human offline acoustic reconstruction, chronic-implant online word synthesis, personalized streaming speech output, partial volitional prosody control, and reconstruction evaluation of existing data by a new model.

The published human results support the technical feasibility of direct brain-to-voice synthesis, but language-content accuracy, real-time conversation ability, and the user's own acceptance of the voice must still be tested separately. In particular, low latency and high intelligibility are different performance goals: the 2025 low-latency study still reported a high open-transcription WER; the improvement of the 2026 model needs further validation with online human studies (Wairagkar et al., 2025, Nature; Wairagkar et al., 2026, bioRxiv).

Translation-evaluation recommendations include:

- Whether patients with different target etiologies, disease courses, and residual articulatory abilities can use the system stably.
- Whether intelligibility and low latency are maintained after expanding language, vocabulary, and expression modes.
- Vocalization initiation, rest control, error repair, and turn-taking in uncued communication.
- Cross-day neural-signal changes, recalibration needs, device maintenance, and caregiver assistance.
- Real communication outcomes, user autonomy, voice-identity acceptance, and quality of life.

This round mainly included implanted English speech-synthesis studies. It did not systematically verify the latest human evidence for Chinese, other tone languages, and non-invasive direct speech-synthesis routes, nor did it fully verify the regulatory approvals, current status of clinical trials, and commercial deployment of specific systems. Research implants and paper publication cannot replace regulatory approval.

## Safety, Ethics, and Practical Limits

### Implant Safety

Interim safety reports of the BrainGate neural interface system provide human observation data on specific intracortical implant devices (Rubin et al., 2023, Neurology). The study covers multiple BCI uses and is not a safety trial dedicated to brain-to-voice synthesis.

Risks such as surgery, infection, hemorrhage, seizures, long-term connections, and device failure should be reviewed independently according to the specific implant location, device, study protocol, and observation duration. This round did not fully re-check all adverse-event tables of the relevant systems, does not give a general risk probability, and does not infer safety from unreported events.

### False Vocalization and Attribution of Expression

Compared with on-screen text, erroneous sounds played in real time may be heard by others before the user can correct them. It is recommended to verify pause, mute, undo, and re-expression functions, and to use text feedback to check content when necessary.

Vocoders, language or phoneme prediction models, voice conversion, and preset prosody can all affect the final voice. It should be made clear which content is determined by neural decoding, which is supplemented by the generative model, and which has been confirmed by the user. In matters involving medical consent, treatment choices, and other major decisions, unverified speech output should not be treated as reliable confirmation of intent.

### Personalized Voice and Privacy

It is recommended to obtain explicit authorization from the user for the use of historical recordings, voice models, and personal timbre, and to control access, copying, and offline reuse of the model. The user should be able to choose whether to adopt their own pre-morbid timbre and to stop unwanted voice generation.

For speech activity not volitionally expressed, appropriate permissions for acquisition, decoding, storage, and playback should be established. The authenticity of a personalized voice cannot by itself prove that speech came from the user's real-time control.

### Practical Use Limits

It is recommended to evaluate intelligibility in noisy environments, ability to perceive auditory feedback, fatigue over long conversations, hardware-connection burden, caregiver assistance, and listeners' comprehension of synthesized speech. For those who still have usable eye control, text input, or other assistive communication abilities, alternative methods suited to their needs should be retained.

This round has not sufficiently verified outcomes such as population-level long-term clinical effects, cost-effectiveness, support after device withdrawal, and sustained improvement of natural vocalization. The above recommendations are application-review requirements, not observed risk-occurrence rates or ethical incidents.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Anumanchipalli et al., 2019, Nature) | Anumanchipalli GK, Chartier J, Chang EF. 2019. Speech synthesis from neural decoding of spoken sentences. | Nature, 568, 493–498 | [DOI](https://doi.org/10.1038/s41586-019-1119-1) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/31019317/) | Human proof-of-principle study | Full PubMed abstract and related figure captions for Figures 1–3 and Extended Data were read; supports articulatory intermediate representations, limited-word-pool listener evaluation, and silent mimed articulation. Full text and supplementary materials were not fully re-verified. |
| (Metzger et al., 2023, Nature) | Metzger SL et al. 2023. A high-performance neuroprosthesis for speech decoding and avatar control. | Nature, 620, 1037–1046 | [DOI](https://doi.org/10.1038/s41586-023-06443-4) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/37612505/) · [2024 author correction](https://doi.org/10.1038/s41586-024-07735-z) | Human single-case original study | Verification scope: search excerpts of the original abstract, publisher bibliography, and correction record. Supports speech synthesis and voice personalization; the correction's detailed update file was not re-verified, so specific intelligibility values are not cited. |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. 2023. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology, 100, e1177–e1192 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Interim safety report of a human feasibility study | Verification scope: database bibliography and abstract search excerpts. Supports the existence of safety observation data for a named implant system; the complete event table was not re-verified and cannot represent voice-restoration-specific safety. |
| (Silva et al., 2024, Nat Rev Neurosci) | Silva AB et al. 2024. The speech neuroprosthesis. | Nature Reviews Neuroscience, 25, 473–492 | [DOI](https://doi.org/10.1038/s41583-024-00819-9) | Professional review | Verification scope: publisher bibliography and abstract search excerpts. Supports the basic positioning of speech neuroprostheses; not used as independent clinical-efficacy evidence. |
| (Angrick et al., 2024, Sci Rep) | Angrick M et al. 2024. Online speech synthesis using a chronically implanted brain–computer interface in an individual with ALS. | Scientific Reports, 14, 9617 | [DOI](https://doi.org/10.1038/s41598-024-60277-2) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/38671062/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11053081/) | Human single-case original study | Verification scope: search excerpts of the abstract and text of the formally published version. Direct full-text access was limited. Supports chronic implantation, online word synthesis, and neural voice activity detection; not extrapolated to open conversation. |
| (Littlejohn et al., 2025, Nat Neurosci) | Littlejohn KT et al. 2025. A streaming brain-to-voice neuroprosthesis to restore naturalistic communication. | Nature Neuroscience, 28, 902–912; published online 2025-03-31 | [DOI](https://doi.org/10.1038/s41593-025-01905-6) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/40164740/) | Human single-case original study | Full PubMed abstract was read; publisher caption of the streaming-synthesis comparison figure and text search excerpts on voice conversion were also verified. Supports the 80 ms increment, 1.17 s speech onset latency, and rate comparison. Direct full-text access was limited; not all timing definitions and supplementary materials were re-verified. |
| (Wairagkar et al., 2025, Nature) | Wairagkar M et al. 2025. An instantaneous voice-synthesis neuroprosthesis. | Nature, 644, 145–152; published online 2025-06-12 | [DOI](https://doi.org/10.1038/s41586-025-09127-3) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/40506548/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12369848/) | Human single-case original study | Verification scope: publisher and PMC text search excerpts, including results related to Figure 2l, Extended Data Figures 1c and 5, and voice-personalization description. Supports 256 electrodes, 10 ms processing, open-transcription WER/PER, peripheral control, and prosody control; direct full-text access was limited, and statistics and appendices were not fully re-verified. |
| (Wairagkar et al., 2025, Dryad) | Wairagkar M et al. Data for an instantaneous voice synthesis neuroprosthesis. | Dryad; released 2025-05-14, updated 2026-05-08 | [Data DOI](https://doi.org/10.5061/dryad.2280gb64f) · [Code](https://github.com/Neuroprosthetics-Lab/brain-to-voice-2025) | Public data and reproduction resource | Verification scope: Dryad data-record search excerpts and the formal paper's code-availability statement. Supports the data entry and update record; reproduction was not run. |
| (Wairagkar et al., 2026, bioRxiv) | Wairagkar M et al. 2026. Brain2voice 2.0: High-performance voice synthesis brain-computer interface. | bioRxiv; 2026 preprint, PubMed record dated 2026-11-13 | [Preprint DOI](https://doi.org/10.64898/2026.06.30.735633) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/43059673/) · [Public demo](https://neuroprosthetics-lab.github.io/brain2voice2.0/) · [NeurIPS 2026 official directory](https://neurips.cc/Downloads/2026) | Existing-data model-reconstruction study; verified version is a preprint | Verification scope: bioRxiv, PMC abstract and text search excerpts, the public demo's offline-reconstruction description, and the conference directory search excerpt. Supports the reported 5.24% WER and 43.75% comparison baseline; version differences, formal conference paper, all statistics, and newly added online human experiments were not fully re-verified. |
