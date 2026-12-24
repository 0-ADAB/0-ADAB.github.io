---
publish: true
aliases:
  - UCSF BRAVO
  - BRAVO speech neuroprosthesis
  - BCI Restoration of Arm and Voice
title: UCSF BRAVO Speech BCI Research System
description: The high-density subdural ECoG speech neuroprosthesis in the UCSF BRAVO clinical study, covering word-level decoding, spelling, bilingual communication, multimodal avatar, streaming speech synthesis, and simultaneous speech-and-gesture decoding.
created: 2026-12-19T06:26:15.374Z
---

# UCSF BRAVO Speech BCI Research System

> **One-sentence introduction:** UCSF BRAVO is a human brain–computer interface research platform based on high-density subdural electrocorticography (ECoG) recording; its speech neuroprosthesis decodes sensorimotor cortical activity related to attempted articulation to produce text, synthesized speech, and avatar expression, and further explores simultaneous speech and gesture control. (Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci)

## Quick Understanding

The BRAVO speech system mainly exploits the brain's neural representation of articulator movements. Even when a user cannot produce intelligible natural speech because of a brainstem stroke or similar cause, some articulation-related cortical activity can still be used for decoding. The system estimates words, phonemes, acoustic units, or facial movements from these activities and generates communication output through external computing devices.

Unlike the scanning digital switch of the Utrecht BCI, BRAVO's direct speech implementation does not require the user to select screen characters one by one. But BRAVO also includes a spelling implementation based on silently attempting letter code words, so not all experiments on this platform can be classified as one output mode. (Moses et al., 2021, N Engl J Med; Metzger et al., 2022, Nat Commun)

The system uses a percutaneous connector and external research equipment. The implanted electrodes lie on the brain surface and do not penetrate the brain parenchyma, but it is still an invasive interface; it is not a communication system that has completed translation into a wireless fully implanted product. What is decoded is task-related voluntary speech attempts, not arbitrary thoughts that the user has not actively expressed.

## System Identity and Design Goals

| Item | Content |
| --- | --- |
| Developer | University of California, San Francisco (UCSF) Chang Lab and related clinical and engineering collaborators, including UC Berkeley collaborators |
| Research name | BCI Restoration of Arm and Voice (BRAVO) |
| Clinical registry name | ECoG BMI for Motor and Speech Control |
| Registry number | NCT03698149 |
| Study type | single-center, Phase 1 early feasibility study |
| Neural interface | high-density subdural ECoG, mainly covering the left-hemisphere articulatory sensorimotor cortex |
| Target population | adults with severe motor and speech impairment due to neurological disease or injury |
| Target functions | assistive speech communication, bodily expression, and motor control |
| Scope of this node | formally published BRAVO speech and related multimodal human study implementations from 2021–2026 |
| Verification date | 2026-12-07 |

Source: (Chang Lab, n.d., Speech Neuroprosthesis; UC Health, n.d., BRAVO registry; Silva et al., 2024, Nat Biomed Eng; Brosler et al., 2026, Nat Neurosci).

### Object Boundaries and Participant Attribution

BRAVO is the collective name of a clinical research program and its corresponding research systems, not a fixed manufacturer model. Different papers used different arrays, models, and tasks under the same trial registration. The following case identifiers should be used as the basis for subsequent citations:

| Participant | Public configuration and condition | Related studies |
| --- | --- | --- |
| Bravo-1 | 128-electrode array implanted February 2019; severe spastic tetraparesis and anarthria after pontine stroke | 2021 word-level decoding, 2022 spelling, 2024 bilingual, 2025 intent validation |
| Bravo-1r | follow-up configuration implanted April 2024; a reimplantation study identifier for the same participant as Bravo-1 | 2026 speech and gesture study |
| Bravo-3 | 253-electrode array implanted September 2022; severe limb and articulation impairment after pontine stroke | 2023 multimodal, 2025 streaming synthesis and intent validation, 2026 multi-effector representation |
| Bravo-6 | implanted March 2025; ALS-related severe speech impairment | 2026 simultaneous speech and gesture decoding |

Source: (Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature; Silva et al., 2025, J Neural Eng; Brosler et al., 2026, Nat Neurosci), related Methods and participant descriptions.

Different papers may reuse data from the same participant. Study sample counts from various years cannot be added directly, and Bravo-1r cannot be treated as another independent participant. The three participants in the 2026 paper are not the cumulative sample count of the entire BRAVO clinical study.

This node does not include intracortical speech neuroprostheses such as Card in BrainGate2, UC Davis's intracortical instant speech synthesis, or all implementations of other UCSF temporary-electrode studies in epilepsy patients. They can serve as comparative evidence but are not direct performance records of this system.

## System Architecture and Key Components

### Hardware and Recording Configuration

| Module or specification | Function/parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Early array | 128 planar disc electrodes, arranged 16 × 8 | Bravo-1, 2019 configuration | (Moses et al., 2021, N Engl J Med) |
| Early array size | 6.7 × 3.5 cm, 0.51 mm thick | ibid.; overall array size, not electrode diameter | (Moses et al., 2021, N Engl J Med) |
| Early electrode spacing | 4 mm center-to-center | ibid. | (Moses et al., 2021, N Engl J Med) |
| Later array | PMT high-density ECoG array, 253 disc electrodes | configuration described for Bravo-3 and the 2026 multi-effector study | (Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci) |
| Later electrode spacing | 3 mm center-to-center | 253-electrode array | (Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci) |
| Anatomical location | subdural, left-hemisphere articulatory sensorimotor-related cortex; the Bravo-3 array also covered part of the temporal lobe | individualized coverage | (Metzger et al., 2023, Nature; Silva et al., 2025, J Neural Eng) |
| External connection | Blackrock Microsystems percutaneous connector | 2023 and 2026 public implementations | (Metzger et al., 2023, Nature; Brosler et al., 2026, Nat Neurosci) |
| External acquisition | NeuroPort System and a custom real-time analysis computer | 2021 study configuration | (Moses et al., 2021, N Engl J Med) |
| Real-time software | custom Python rtNSR, Python 3.8 | 2026 speech and gesture study | (Brosler et al., 2026, Nat Neurosci) |
| Output end | on-screen text, audio equipment, avatar rendering | used separately per paper task | (Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci; Brosler et al., 2026, Nat Neurosci) |

The array electrode count is the scale of physical recording sites, not the number of independent neurons, control dimensions, or always-available channels. Existing evidence does not support describing the research configuration as having an implanted battery or implant-side wireless telemetry.

### Neural Feature and Decoding Modules

| Module | Public implementation and scope of application |
| --- | --- |
| High-frequency activity (HGA) | 70–150 Hz high-frequency activity used as the word-level decoding feature in 2021 |
| Low-frequency signal (LFS) | the 2025 intent-specificity study used 0.3–100 Hz low-frequency signals combined with HGA |
| Intent detection | identifies attempted speech versus non-speech states to avoid continuous output |
| Word-level classification | early identification of the attempted word within a predefined vocabulary |
| Spelling | classifies the 26 letter code words into letters and forms sentences via a language model |
| Phoneme and multimodal decoding | estimates articulation sequences, acoustic representations, and facial movements |
| Streaming decoding | a recurrent neural-network transducer (RNN-T) produces acoustic units and text encodings in 80 ms increments |
| Multi-effector classification | a convolutional recurrent neural network in 2026 recognizes discrete speech phrases and gestures in parallel |

Source: (Moses et al., 2021, N Engl J Med; Metzger et al., 2022, Nat Commun; Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci; Silva et al., 2025, J Neural Eng; Brosler et al., 2026, Nat Neurosci).

HGA and LFS are the processing features of the corresponding papers, not the complete analog bandwidth of the raw amplifier. 80 ms is the streaming model's processing increment, not the electrode sampling period or the complete latency from intent generation to hearing the sound.

This round did not uniformly verify each paper's sampling, quantization, rereferencing, filtering, computer and GPU configuration, nor obtain all system hardware revision records, so a unified clinical specification table is not constructed.

## Data and Control Flow

### Overall Functional Architecture

```mermaid
flowchart TD
    A["Volitional speech or movement attempt"] --> B["Subdural high-density ECoG"]
    B --> C["Percutaneous connector and external acquisition"]
    C --> D["Neural feature extraction"]
    D --> E["Intent detection and task-specific decoder"]
    E --> F["Text decoding"]
    E --> G["Acoustic-unit decoding and speech synthesis"]
    E --> H["Facial or gesture avatar control"]
    F --> I["Visual and auditory feedback"]
    G --> I
    H --> I
    I --> A
```

The figure is a functional-relationship summary of several studies, not a fixed physical wiring diagram at any one time. The three output branches correspond to different study implementations, and no single model should be assumed to have all functions simultaneously. (Metzger et al., 2023, Nature; Littlejohn et al., 2025, Nat Neurosci; Brosler et al., 2026, Nat Neurosci)

### Early Word-Level Decoding and Spelling

The 2021 implementation first identified articulation attempts, then estimated word probabilities within a limited vocabulary, used a natural language model to provide sequence priors, and combined Viterbi decoding to form sentences. The language model can use context to reduce errors, but its contribution should not be mistaken for the accuracy of pure neural-signal classification. (Moses et al., 2021, N Engl J Med)

The 2022 implementation converted silently attempted letter code words (for example, using "alpha" for A) into letter probabilities and generated text via beam search and a language model. The user attempted to close the right hand to end spelling, and after the classifier confirmed the termination intent, the sentence was rescored. It is distinct from letter-by-letter scanning and from directly decoding every word of a natural sentence. (Metzger et al., 2022, Nat Commun)

### Multimodal and Streaming Speech

The 2023 system mapped neural features respectively to the motor outputs needed for text, speech, and a facial avatar. The personalized synthesized voice used the participant's pre-injury voice recordings as a reference; it is not direct restoration of vocal-cord movement. (Metzger et al., 2023, Nature)

The 2025 streaming implementation used an RNN-T architecture that lets the model output acoustic units and text encodings incrementally without waiting for the whole sentence to end. With 80 ms processing increments, the synthesizer continuously generated audio; personalized voice conversion used previous recordings and a voice-conversion model. Model training still relied on reference speech and corresponding text, rather than directly recording the patient's complete natural acoustic output as the sole supervision signal. (Littlejohn et al., 2025, Nat Neurosci, Fig. 1)

### Intent Control and Simultaneous Expression

A 2025 study found that reading and listening also activate parts of sensorimotor cortical populations. Adding these non-articulation tasks to training and validation helped avoid falsely triggered output. (Silva et al., 2025, J Neural Eng)

The 2026 implementation further used parallel speech and gesture models to distinguish the two types of behavior within a single array's signal. Training data included both individual and combined behaviors, reducing cases where one output modality falsely triggered the other. This implementation mainly decoded discrete phrases and gesture categories, rather than simultaneously generating arbitrary natural speech and arbitrary continuous whole-body movement trajectories. (Brosler et al., 2026, Nat Neurosci)

These systems provide feedback through external visual, auditory, and other outputs; there is no evidence that the experiments described in this node achieved direct cortical sensory writing, so BRAVO is not classified as a verified bidirectional cortical-stimulation system.

## Actual Validation and System Performance

### Interpretation of Metrics

Word error rate (WER) is defined as the total number of substitution, deletion, and insertion errors in the reference word sequence divided by the number of reference words, i.e. $WER=(S+D+I)/N$. Character error rate (CER) uses the same idea but at the character level. Neither equals the error probability of a classification task, and both can exceed 100% when insertion errors occur.

Words/min, characters/min, acoustic output latency, model increment, and classification accuracy evaluate different performance dimensions. Task vocabulary, model conditions, online versus offline nature, and participant identity should be retained together to avoid treating results from different papers as a unified leaderboard.

### 2021: Real-Time Speech Decoding with Limited Vocabulary

Moses et al. conducted an 81-week study in Bravo-1 with 50 sessions, of which the first 48 included about 22 hours and 9,800 isolated-word trials.

| Indicator | Result and condition |
| --- | --- |
| Vocabulary | 50 words |
| Real-time sentence decoding speed | median 15.2 words/min |
| Real-time WER, with language model | median 25.6%, 95% CI 17.1–37.1% |
| Real-time WER, without language model | median 60.5%, 95% CI 51.4–67.6% |
| Post hoc articulation-attempt detection | 98% |
| Post hoc isolated-word classification accuracy | 47.1% |
| Sentence evaluation | 15 blocks, 10 trials each |

Source: (Moses et al., 2021, N Engl J Med), Abstract, Results, Fig. 2–3.

Post hoc detection and word classification are not the same as real-time whole-sentence WER; the improvement from language priors is not a pure neural-information gain from adding electrodes. The study showed that cumulatively accumulated cross-time training data could maintain or improve performance without daily or weekly recalibration, but this does not establish that any later configuration requires no calibration. The study was conducted at or near the participant's residence, which does not establish long-term autonomous home deployment without researcher assistance.

### 2022: Spelling with Silently Attempted Code Words

Metzger et al. used the same early Bravo-1 array to implement code-word-based spelling.

| Indicator | Result and condition |
| --- | --- |
| Language-model vocabulary | 1,152 words |
| Sentence-spelling CER | median 6.13% |
| Spelling speed | median 29.4 characters/min |
| Word speed | median 6.86 words/min |
| Word speed 99% CI | 6.54–7.12 words/min |
| Conversation task | 28 trials, median CER 14.8%, median WER 16.7% |

Source: (Metzger et al., 2022, Nat Commun), Abstract, Fig. 2, Fig. 6.

The conversation evaluation excluded trials in which the participant reported attempting an error or the target word was outside the vocabulary, so this metric does not represent unconstrained everyday open-vocabulary communication. Spelling code words and direct natural articulation are different tasks; 29.4 characters/min cannot be compared directly with 15.2 words/min from 2021.

### 2023: High-Performance Text, Speech, and Facial Avatar

Metzger et al. conducted three output studies with Bravo-3's 253-electrode configuration.

| Output | Reported results and conditions |
| --- | --- |
| Text | 1,024-word evaluation vocabulary; median 78 words/min, median WER about 25% (rounded abstract value) |
| Speech | generated intelligible synthesized sound from attempted speech, personalized to the pre-injury voice |
| Facial avatar | decoded speech-related orofacial movements and expressions to drive a digital avatar |
| Acoustic distance | mean MCD of synthesized speech for 50-phrase AAC, 529-phrase AAC, and 1,024-word general sentence sets was 3.87, 5.12, and 5.57 dB respectively |

Source: (Metzger et al., 2023, Nature), Abstract, Methods, and public excerpts of Fig. 2–4.

MCD (mel-cepstral distortion) reflects the acoustic distance between reference and synthesized speech, not listener comprehension accuracy; text WER must not be used in place of speech-synthesis or avatar-movement performance. The paper also performed a simulation analysis for larger vocabulary sizes; simulated expansion does not mean the corresponding vocabularies were validated in real time clinically.

The journal issued a formal correction to the paper in 2024. This article uses values confirmable from the current journal-page abstract and body search; the full correction text was not obtained, so specific revisions are not inferred, and later precise review should consult both the original and the correction. (Metzger et al., 2024, Nature Correction)

### 2024: English–Spanish Bilingual Communication

Silva et al. validated a bilingual neuroprosthesis in Bravo-1, exploiting articulatory-movement representations shared across languages to jointly estimate English and Spanish word probabilities, with a language model inferring the output language and word sequence.

The analysis involved 128 channels of HGA and 128 channels of LFS, 256 feature sequences in total; this is two feature types from the same array, not 256 implanted electrodes. The between-word analysis involved 51 English words and 50 Spanish words after excluding shared words; real-time phrase-decoding statistics were based on 21 blocks. (Silva et al., 2024, Nat Biomed Eng, Fig. 1–2)

This round did not obtain the complete bilingual results table and the original precise values of WER, language-classification accuracy, and speed for each language, so values are not estimated from figures or secondary reports. The bilingual results support switching between specific trained languages and vocabularies, not arbitrary languages, arbitrary accents, or unconstrained code-switching within a single sentence.

### 2025: Streaming Natural Speech Synthesis

Littlejohn et al. implemented continuous incremental speech synthesis in the earlier Bravo-3 configuration and compared it with a delayed-output approach within the study.

| Indicator | Result and applicable condition |
| --- | --- |
| Model output increment | 80 ms |
| Decoding speed on the 1,024-word general sentence set | median 47.5 words/min |
| Cue-to-synthesized-speech latency on the 1,024-word set | median 1.67 s, 99% CI 1.57–1.81 s |
| Text output latency on the same set | median 1.56 s, 99% CI 1.40–1.56 s |
| Proportion of single-step inference completed within 80 ms | 99.3%, 99% CI 97.60–99.73% |
| Within-study streaming synthesis speed comparison | 46.5 words/min (99% CI 41.6–54.9) versus delayed synthesis 24.8 words/min (99% CI 21.6–27.1); 200 trials each |

Source: (Littlejohn et al., 2025, Nat Neurosci), Fig. 3, Fig. 7 and related text excerpts; (NIH, 2025, Streaming Speech).

The above latency is measured from the paper's defined go-cue to output evaluation, not a direct measurement of when subjective intent occurs. The 80 ms single-step processing increment cannot be advertised as a whole-sentence output latency of only 80 ms. 47.5 and 46.5 words/min belong to different evaluation definitions and cannot be combined. The 78 words/min text decoding of 2023 and the 2025 streaming speech study also do not form a same-condition speed ranking.

The paper also explored isolated code-word generation outside the training vocabulary and offline decoding of long continuous neural recordings. Offline long-data replay cannot be treated as verification of autonomous real-time home conversation without researchers present.

### 2025: Intent Specificity Under Reading and Listening Interference

Silva et al. studied the sharing and distinction of neural activity across attempted articulation, reading, and listening tasks in Bravo-1 and Bravo-3. The online validation model was trained with corresponding non-articulation data added.

| Evaluation | Result |
| --- | --- |
| Participants | 2, existing BRAVO cases |
| Experimental observation duration | 63.2 min total of speech-attempt and perception tasks |
| False starts | no false-positive starts observed during this evaluation |

Source: (Silva et al., 2025, J Neural Eng), formal journal abstract and public text excerpts.

This result supports the effectiveness of task-specific training but does not mean the false-trigger probability is zero during indefinite use, nor exclude interference from all untested body movements, environments, and cognitive activities. The study also notes that models trained only on articulation tasks may be affected by reading- or listening-related activation. This result has engineering implications for user-autonomous expression, communication privacy, and protection against false output.

### 2026: Simultaneous Speech and Gesture Decoding

Brosler et al. published online on 2026-09-14 a study using data from September 2022 to November 2025. All three participants undertook multi-effector neural-representation research, but Bravo-3 withdrew from the trial before the whole-body avatar experiment, so the relevant real-time output evaluations targeted Bravo-1r and Bravo-6. (Brosler et al., 2026, Nat Neurosci)

| Indicator | Participants, conditions, and results |
| --- | --- |
| Offline simultaneous gesture classification | Bravo-6, 10 gestures plus rest, mean 68.8%, 95% CI 66.4–71.1% |
| Offline simultaneous speech classification | Bravo-6, 10 phrases plus rest, mean 77.5%, 95% CI 75.1–79.8% |
| Chance level of the above two | 9.1% |
| Online individual gesture imitation | Bravo-6: 81.8% (95% CI 74.5–89.1%); Bravo-1r: 61.7% (95% CI 55.3–68.2%) |
| Online conversation paradigm | Bravo-6, 5 blocks; gesture mean 85.0% (95% CI 70–100%), speech mean 75.0% (95% CI 55–90%) |
| Online conversation paradigm | Bravo-1r, 3 blocks; both decoders had median accuracy 100%, for smaller phrase and gesture sets |

Source: (Brosler et al., 2026, Nat Neurosci), Fig. 3–5, Methods: Real-time evaluation.

Bravo-1r's conversation used five phrases, four gestures, and corresponding rest classes, with chance levels of 16.7% and 20%; Bravo-6's conversation used ten phrases, ten gestures, and rest classes, so the two participants' percentages cannot be treated as a strictly comparable ability ranking. Bravo-6 also had 12 blocks totaling 200 simultaneous-imitation trials; Bravo-1r's simultaneous-imitation accuracy was analyzed offline only and is not mixed into the real-time evaluation.

The training strategy included both isolated and simultaneous behaviors, reducing cross-modal false positives and false negatives. The paper notes that performance above chance persisted from day to day and month to month, but stability varied with individual and output modality, and updating recent training data generally helped performance. The gestures here are avatar expression, not restoration of the patient's own hand movement, nor continuous-trajectory control of a real robotic arm.

## Application and Translation Status

| Application direction | Evidence and applicability boundaries |
| --- | --- |
| Direct speech text communication | real-time human tasks with limited and larger vocabularies exist |
| Spelling assistance | code-word letter-by-letter decoding and conversation paradigms exist |
| Multilingual communication | English–Spanish bilingual studies exist |
| Synthesized speech | human demonstrations of personalized voice and streaming output exist |
| Facial and bodily expression | avatar facial control and discrete speech–gesture simultaneous control exist |
| Long-term independent home assistive communication | in-residence studies and cross-time records exist; complete data sufficient to prove routine unattended use not obtained |
| Upper-limb motor control | BRAVO's overall research purpose includes motor control; this node does not treat speech and avatar results as robotic-arm clinical validation |

Source: (Chang Lab, n.d., Speech Neuroprosthesis; Moses et al., 2021, N Engl J Med; Metzger et al., 2022, Nat Commun; Metzger et al., 2023, Nature; Silva et al., 2024, Nat Biomed Eng; Littlejohn et al., 2025, Nat Neurosci; Brosler et al., 2026, Nat Neurosci).

### Clinical Research and Regulatory Boundaries

BRAVO is an early-feasibility human study conducted in the United States, with registry entry [NCT03698149](https://clinicaltrials.gov/study/NCT03698149). The study began in November 2018; formal papers record that it was conducted under FDA and UCSF ethical-review permissions. (Silva et al., 2024, Nat Biomed Eng; Brosler et al., 2026, Nat Neurosci)

The UC Health study-registry page confirms its goals include ECoG motor and speech control; a third-party registry reprint marks the status as recruiting, updated 2026-05-05. This round did not directly review the latest complete original ClinicalTrials.gov record and history, so that reprint status is not treated as the immediate recruitment status on the verification date, nor are unconfirmed full-trial sample size and completion date filled in. (UC Health, n.d., BRAVO registry; ClinicalTrials.gg, 2026, BRAVO registry reprint)

No US commercial marketing-authorization document for the complete BRAVO system was obtained. Research approval, existing medical uses of components, and publication of research papers do not mean this communication system is approved for routine commercial deployment. Later commercialization activities of the developers should not be conflated with the published BRAVO experimental configuration.

## Safety, Reliability, and Applicability Limits

### Observed Items

The 2022 paper describes Bravo-1 as having no surgical complications at implantation in 2019; the 2026 study also reports no surgical complications for its three described implantation surgeries. These descriptions apply to the corresponding surgical events and do not mean no device- or study-related adverse events occurred throughout follow-up. (Metzger et al., 2022, Nat Commun; Brosler et al., 2026, Nat Neurosci)

The 2026 paper explicitly states Bravo-3 withdrew from the study before the whole-body avatar experiment. This round did not obtain the complete reason for withdrawal, explantation records, and the full adverse-event table, so the withdrawal is not interpreted directly as hardware failure, infection, or insufficient efficacy. The later implantation configuration of Bravo-1r likewise cannot be attributed to a particular fault without verified complete maintenance records.

### Technical and Use Limits

| Item | Evidence and boundaries |
| --- | --- |
| Surgical invasiveness | subdural electrodes require surgical implantation; the array not penetrating the brain parenchyma does not mean no surgical risk |
| Percutaneous connection | a long-term percutaneous interface and external acquisition equipment exist, requiring consideration of infection, connection maintenance, and setup burden; complete rates not obtained this round |
| Cross-time stability | a 81-week cross-time signal study exists from 2021; the 2026 multi-effector study notes differences in day-to-day or month-to-month stability |
| Calibration and training | each model relies on task data, individualized training, and validation; the lack of daily recalibration in early work cannot be generalized to all implementations |
| False triggering | reading, listening, and other movements can produce related activity; task-specific training and output control help reduce false triggering |
| Language-model bias | language priors can affect output, requiring distinction between user intent and model-generated content; within-study WER is not a complete evaluation of free-expression reliability |
| Expression privacy | unintended output should be limited and communication control kept with the user; existing experiments cannot guarantee error-free output in all scenarios |
| Device independence | in-residence experiments are not automatically equivalent to unsupervised daily use; complete external-equipment setup and long-term maintenance data are insufficient |
| Long-term safety | complete trial-level AE/SAE tables, attribution, cumulative observation person-time, explantation and reimplantation statistics not obtained |
| Data security | raw clinical neural data are access-restricted by trial protocol; complete communication encryption, access control, and security testing not verified |

Source: (Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature; Silva et al., 2025, J Neural Eng; Brosler et al., 2026, Nat Neurosci).

Research papers disclose that some authors hold related patents or patent-application interests. Clinical feasibility and algorithm research results should be understood together with small samples, task restrictions, and interest disclosures. Existing results cannot be extrapolated to universal efficacy in completely locked-in states, all ALS stages, all brain-injury locations, or patients with aphasia.

## Version Evolution and Reproduction Materials (As Needed)

| Time | Published research implementation |
| --- | --- |
| 2018–2019 | BRAVO trial began; first 128-electrode implant |
| 2021 | real-time limited-vocabulary word-level decoding |
| 2022 | code-word-based spelling; 253-electrode follow-up configuration implanted |
| 2023 | large-vocabulary text, synthesized speech, and facial avatar |
| 2024 | bilingual communication; formal correction of the 2023 paper; Bravo-1 follow-up implant |
| 2025 | streaming speech synthesis; reading and listening interference study; Bravo-6 implant |
| 2026 | simultaneous speech and gesture decoding and whole-body avatar expression |

Public reproduction entry points (listed in the code or data availability statements of the corresponding papers):

| Study | Entry point and scope |
| --- | --- |
| 2023 multimodal | [analysis code](https://github.com/UCSF-Chang-Lab-BRAVO/multimodal-decoding); [data request entry](https://doi.org/10.5281/zenodo.8200782) |
| 2024 bilingual | [research code](https://github.com/asilvaalex4/bilingual_speech_bci) |
| 2025 streaming speech | [research code](https://github.com/cheoljun95/streaming.braindecoder) |
| 2025 intent specificity | [summary data](https://doi.org/10.5281/zenodo.14011043); [research code](https://github.com/ChangLabUcsf/SilvaLiu2025_Distractors) |
| 2026 simultaneous decoding | [research code and figure-data entry](https://github.com/ChangLabUcsf/Brosler2026_simultaneous_decoding) |

These entry points come from public statements in the papers and were not downloaded or run individually; raw human neural recordings are restricted by clinical protocols, and public code and figure data do not mean all raw data can be downloaded unconditionally. Experiments were not actually reproduced, code environments verified, or complete system design files obtained.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Chang Lab, n.d., Speech Neuroprosthesis) | UCSF Chang Lab. Speech Neuroprosthesis. | lab website; verified 2026-12-07 | [website](https://changlab.ucsf.edu/speech-neuroprosthesis) | research-institution formal description | BRAVO program identity and goals, not complete trial results |
| (UC Health, n.d., BRAVO registry) | University of California Health. ECoG BMI for Motor and Speech Control. | NCT03698149 | [institutional study page](https://clinicaltrials.ucbraid.org/trial/NCT03698149); [original registry](https://clinicaltrials.gov/study/NCT03698149) | research-institution registry page; search abstract | study purpose; latest complete original record not reviewed |
| (ClinicalTrials.gg, 2026, BRAVO registry reprint) | ECoG BMI for Motor and Speech Control. | NCT03698149; marked updated 2026-05-05 | [reprint](https://clinicaltrials.gg/study/NCT03698149) | third-party registry reprint | recruitment-status lead, not immediate original record on the verification date |
| (Moses et al., 2021, N Engl J Med) | Moses DA et al. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. | N Engl J Med 385, 217–227 (2021) | [10.1056/NEJMoa2027540](https://doi.org/10.1056/NEJMoa2027540); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) | original human study; abstract and Methods/Results search excerpts | 128 electrodes, word-level decoding, language model, 81-week observation |
| (Metzger et al., 2022, Nat Commun) | Metzger SL et al. Generalizable spelling using a speech neuroprosthesis in an individual with severe limb and vocal paralysis. | Nat Commun, 2022-11-08 | [10.1038/s41467-022-33611-3](https://doi.org/10.1038/s41467-022-33611-3) | original human study; abstract and text excerpts | spelling and conversation metrics, termination command, and exclusion conditions |
| (Metzger et al., 2023, Nature) | Metzger SL et al. A high-performance neuroprosthesis for speech decoding and avatar control. | Nature 620, 1037–1046 (2023) | [10.1038/s41586-023-06443-4](https://doi.org/10.1038/s41586-023-06443-4); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10826467/) | original human study; abstract and text excerpts | 253 electrodes, text, speech, and avatar; direct full-text access limited |
| (Metzger et al., 2024, Nature Correction) | Metzger SL et al. Author Correction: A high-performance neuroprosthesis for speech decoding and avatar control. | Nature 631, E13 (2024) | [10.1038/s41586-024-07735-z](https://doi.org/10.1038/s41586-024-07735-z) | formal correction; publication record | confirms the correction exists; specific revision text not fully verified |
| (Silva et al., 2024, Nat Biomed Eng) | Silva AB et al. A bilingual speech neuroprosthesis driven by cortical articulatory representations shared between languages. | Nat Biomed Eng, published online 2024-05-20 | [10.1038/s41551-024-01207-5](https://doi.org/10.1038/s41551-024-01207-5); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11554235/) | original human study; abstract, figure captions, and text search excerpts | bilingual architecture, trial identity; complete quantitative results not obtained |
| (Littlejohn et al., 2025, Nat Neurosci) | Littlejohn KT, Cho CJ, Liu JR et al. A streaming brain-to-voice neuroprosthesis to restore naturalistic communication. | Nat Neurosci 28, 902–912 (2025) | [10.1038/s41593-025-01905-6](https://doi.org/10.1038/s41593-025-01905-6) | original human study; abstract and text/figure-caption excerpts | streaming model, latency, and speed evaluation; supplementary materials not fully rechecked |
| (NIH, 2025, Streaming Speech) | NIH. Brain-computer interface restores natural speech after paralysis. | NIH Research Matters, 2025 | [official research note](https://www.nih.gov/news-events/nih-research-matters/brain-computer-interface-restores-natural-speech-after-paralysis) | research-funding agency research summary | cross-check of 47.5 words/min; not an independent validation study |
| (Silva et al., 2025, J Neural Eng) | Silva AB, Liu JR et al. Implications of shared motor and perceptual activations on the sensorimotor cortex for neuroprosthetic decoding. | J Neural Eng, 2025-07-28 | [10.1088/1741-2552/adf50e](https://doi.org/10.1088/1741-2552/adf50e); [PubMed](https://pubmed.ncbi.nlm.nih.gov/40720979/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12337102/) | original human study; formal abstract and text excerpts | two-case intent specificity, 63.2 min false-start observation; not long-term zero risk |
| (Brosler et al., 2026, Nat Neurosci) | Brosler SC, Liu JR, Silva AB et al. Simultaneous speech and gesture decoding for multimodal communication in paralysis. | Nat Neurosci 29, 2445–2455 (2026); published online 2026-09-14 | [10.1038/s41593-026-02446-2](https://doi.org/10.1038/s41593-026-02446-2); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13633112/) | original human study; abstract, Methods, Results search excerpts | three-person representation and two-person real-time evaluation, cross-modal training; full text and supplementary tables not fully obtained |
