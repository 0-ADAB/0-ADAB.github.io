---
publish: true
title: Brain-Controlled Speech-to-Text Output
description: An assistive communication application that generates text by decoding brain activity related to attempted speech or inner speech, covering English, bilingual, and Mandarin studies, online decoding performance, long-term home use, and expression-autonomy limitations.
created: 2026-12-19T06:26:15.587Z
---

# Brain-Controlled Speech-to-Text Output

> **In one sentence:** Brain-controlled speech-to-text output uses a brain-computer interface (BCI) to convert brain activity related to speech behaviors such as attempted speaking into text, providing assistive communication for people with severe dysarthria or anarthria. Human studies have verified large-vocabulary real-time input and, in specific cases, long-term home use (Willett et al., 2023, Nature; Card et al., 2026, Nat Med).

## Quick Understanding

Brain-to-text speech decoding does not rely on directly transcribing sound captured by a microphone. Its core input is neural activity related to speech production; the system can first estimate linguistic units such as words, phonemes, or syllables, then combine them with a language model to generate text (Moses et al., 2021, N Engl J Med; Silva et al., 2024, Nat Rev Neurosci).

The user can attempt to produce speech that cannot be clearly articulated, or perform silent articulation and inner speech in specific experimental tasks. Whether vocalization, orofacial movement, and external prompts actually occurred should be described separately according to study records.

The main goal of this application is functional substitution for text communication. Successfully displaying text on a screen does not prove that natural vocal ability has been restored, nor that the system can unconditionally read arbitrary thoughts. A 2025 human inner-speech study further showed that part of imagined speech can be decoded, so the distinction between active expression and private inner speech has practical technical and ethical significance (Kunz et al., 2025, Cell).

## Application Needs and Applicable Scenarios

| Target or scenario | Main functional need | Representative evidence and boundary |
| --- | --- | --- |
| Anarthria after brainstem stroke | Express words and sentences when intelligible speech cannot be produced | Real-time text-output studies driven by ECoG recordings exist (Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature) |
| ALS with severe dysarthria | Reduce the burden of letter-by-letter selection and support more continuous text expression | Intracortical interfaces have large-vocabulary real-time decoding, rapid calibration, and single-case home-use evidence (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med; Card et al., 2026, Nat Med) |
| Long-term anarthria, locked-in syndrome (LIS) | Establish a communication route when residual articulatory movement is limited | A 2026 ALS single case supports decodability of speech information, but sentence performance was below some cases with residual articulation (Jude et al., 2026, Cell Rep) |
| Bilingual and Mandarin communication | Support multiple languages, tones, and corresponding writing systems | Spanish–English patient studies exist; Mandarin has real-time decoding studies in participants under epilepsy clinical monitoring (Silva et al., 2024, Nat Biomed Eng; Qian et al., 2025, Sci Adv) |
| Home, work, and digital communication | Autonomously input messages, edit text, and operate a computer | Named systems have long-term single-case evidence and cannot yet be extrapolated to general clinical usability (Card et al., 2026, Nat Med) |

### Knowledge Boundaries

This application belongs to augmentative and alternative communication (AAC) technologies. Dysarthria, anarthria, and aphasia are not equivalent: the first two mainly involve speech motor output, while aphasia involves impaired language ability. Existing speech-motor decoding studies cannot directly prove that the system applies to all aphasia patients (Silva et al., 2024, Nat Rev Neurosci).

This node centers on neural-activity-driven word-and-sentence text output, and does not expand on brain-controlled handwriting input, character-selection spelling, binary yes/no communication, direct brain-controlled speech synthesis, or digital-avatar animation. Reading decoded results aloud through text-to-speech software is a downstream output, not direct reconstruction of sound from brain activity.

Patients who still have reliable eye movement, residual muscle control, or other AAC abilities should compare available input methods according to actual needs; an implanted BCI is not presupposed to be necessarily more suitable.

## Scientific and Technical Foundations

### Speech Production and Neural Recording

Speech production involves forming language content and organizing articulator movements. Speech-motor-related cortical activity can provide information about attempted speech; even when the user cannot produce clear sound, decodable activity patterns may still exist (Silva et al., 2024, Nat Rev Neurosci; Jude et al., 2026, Cell Rep).

Representative human studies use the following recording methods:

| Recording method | Main observations and research uses |
| --- | --- |
| Electrocorticography (ECoG) | Records cortical surface potentials and their frequency-domain features to detect speech events, words, or articulatory units (Moses et al., 2021, N Engl J Med; Metzger et al., 2023, Nature) |
| Intracortical recording | Obtains firing-related features, using neural activity within motor cortex to predict units such as phonemes (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med) |

Recorded neural features are not directly measured articulator positions, nor are they text itself. The mapping between signals and linguistic units must be established through labeled data and tested with independent tasks.

### Distinguishing Speech Paradigms

- Attempted speech: striving to perform the act of speaking, even if the output sound is unclear or absent.
- Silent articulation: no vocalization, but overt movements such as lip movements may still occur.
- Inner speech: forming language internally without overt articulation as a necessary condition; specific studies may use cued imagined-speech tasks.

These terms distinguish task conditions and do not imply that all paradigm definitions in the studies are fully consistent. Willett et al. evaluated voiced attempts and silent articulation separately; Kunz et al. studied inner speech and its privacy implications specifically (Willett et al., 2023, Nature; Kunz et al., 2025, Cell).

### Decoding Units and Language Models

| Route | Decoding content | Functional boundary |
| --- | --- | --- |
| Whole-word classification | Recognize trained word categories | Can be used for small-vocabulary sentence output; new words usually need additional validation (Moses et al., 2021, N Engl J Med) |
| Phoneme sequence decoding | Predict basic speech units, then form words and sentences via a lexicon and language model | Can compose words not trained as whole words, but remains constrained by the model and output vocabulary (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med) |
| Syllable and tone decoding | Form candidate Chinese characters and sentences from Mandarin syllable- and tone-related activity | Homophone selection still needs context; a correct syllable does not mean a correct final character (Qian et al., 2025, Sci Adv) |
| Bilingual decoding | Use shared articulatory representations combined with language-specific text models | Evidence from specific bilingual participants exists, not zero-shot transfer to arbitrary languages (Silva et al., 2024, Nat Biomed Eng) |

A language model (LM) can use context to constrain candidate text. Neural-decoding errors, lexicon limitations, and language-model bias can all affect final output. Therefore, the neural model's linguistic-unit error rate and the complete system's text error rate should be evaluated separately, and content filled in by the language model cannot all be interpreted as direct neural reading.

For example, the 2021 study compared sentence-decoding performance with and without language modeling, showing the model had an important influence on the system's text results (Moses et al., 2021, N Engl J Med).

## Implementation and Interaction Tasks

### Representative Implementations

| Implementation | Information input and processing | Validated tasks |
| --- | --- | --- |
| Small-vocabulary ECoG speech system | Speech detection, word classification, and language model | Real-time sentence output in a brainstem-stroke single case (Moses et al., 2021, N Engl J Med) |
| Large-vocabulary intracortical speech system | Neural features, phoneme probabilities, and word-sequence inference | Cued-sentence decoding and subsequent free-dialogue studies in an ALS single case (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med) |
| High-density ECoG multi-output system | Speech neural activity driving text and other communication outputs | Single-case real-time text output; speech and facial animation as adjacent functions (Metzger et al., 2023, Nature) |
| English–Spanish bilingual system | ECoG, shared articulatory model, and language-specific text inference | Sentence decoding and dialogue in a bilingual patient (Silva et al., 2024, Nat Biomed Eng) |
| Mandarin syllable–tone system | High-density ECoG, parallel syllable and tone estimation, character and sentence inference | Real-time tasks in a participant under epilepsy clinical monitoring (Qian et al., 2025, Sci Adv) |
| Home speech-and-cursor combined system | Intracortical neural recording, text decoding, and computer interaction | Autonomous use, text editing, and digital communication in an ALS single case (Card et al., 2026, Nat Med) |

### Typical Usage Flow

The following is a functional process summarized from representative studies, not a unified clinical operating standard:

1. Assess the user's language ability, residual articulatory movement, visual-auditory feedback conditions, and communication needs.
2. Collect neural activity corresponding to cued words and sentences, recording the actual speech task, signal quality, and labeling method.
3. Build speech-event detection and word-sentence decoding models, setting the vocabulary and independent test data.
4. The user attempts to speak, and the system generates text incrementally or at sentence end.
5. The user reads, confirms, or modifies the output, then sends the text or has it read aloud as needed.
6. Evaluate cross-day performance, calibration burden, unintended output, and real communication situations.

The 2024 dialogue mode by Card et al. supported detecting speech from neural activity and allowing participants to confirm results via eye control. The eye control here is an auxiliary interaction method and cannot be concealed and the whole process described as pure brain control (Card et al., 2024, N Engl J Med).

### Self-Initiation and No-Intent States

A continuously available speech interface also needs to judge when the user wishes to start or end expression. Known task start and end times in cued-copying experiments cannot directly replace intent detection in natural conversation.

It is recommended to test rest, nonverbal actions, private inner speech, and active communication separately, and to evaluate rejection, pause, cancel, and editing mechanisms. Every segment of decodable neural activity cannot be directly published as text confirmed by the user.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

The following are application-review recommendations of this node, not unified clinical admission standards.

| Evaluation goal | Suggested metric or control | Interpretation boundary |
| --- | --- | --- |
| Neural decoding | Phoneme error rate (PER), syllable or tone accuracy | Not equivalent to complete-system text accuracy |
| Text output | Word error rate (WER), character error rate (CER), whole-sentence correct rate | Vocabulary, word segmentation, insertion-deletion, and error-correction conventions must be preserved |
| Communication speed | Words/minute (WPM), characters/minute (CPM), total communication time | Distinguish speaking pace, real-time decoding speed, sentence-end confirmation, and modification time |
| Real-time control | First-text latency, sentence-finalization latency, no-intent false triggers | Distinguish offline analysis from online testing |
| Free expression | Self-initiation, unseen sentences, user confirmation and correction | True labels of cued-copying tasks cannot directly replace intent verification in natural conversation |
| Long-term use | Cross-day performance, actual use duration, assistant dependence, calibration burden | Cumulative system-use time does not equal pure speech-input time |
| User benefit | Communication participation, autonomy, quality of life, fatigue, and safety | Single-case technical success cannot replace population clinical effectiveness |

### Word Error Rate and Speed

For tasks with an independent reference text, standard word error rate can be expressed as (Silva et al., 2024, Nat Rev Neurosci):

$$
\mathrm{WER}=\frac{S+D+I}{N}
$$

$S$, $D$, and $I$ are the numbers of word substitutions, deletions, and insertions in the minimum edit distance, and $N$ is the number of words in the reference text with $N>0$. WER is a dimensionless ratio expressible as a percentage; it can exceed 100% when insertion errors are numerous.

Character error rate uses characters as the edit unit. If Chinese words after segmentation are used as the counting unit, the segmentation rule should be stated and it should not be conflated with Chinese-character accuracy.

Under prespecified counting and timing conventions, input speed can be expressed as:

$$
\mathrm{WPM}=\frac{60n_{\mathrm{word}}}{t}
$$

where $n_{\mathrm{word}}$ is the number of words counted and $t$ is the corresponding elapsed time (seconds) with $t>0$. Replacing the counting unit with characters gives CPM. The above are evaluation definitions; actual papers may use different timing boundaries. English WPM and Mandarin CPM should not be directly compared.

### Representative English Human Studies

| Study | Subjects and configuration | Reported results | Evidence boundary |
| --- | --- | --- | --- |
| (Moses et al., 2021, N Engl J Med) | Anarthria single case after brainstem stroke; cortical surface recording; 50-word vocabulary | Median real-time sentence-decoding speed 15.2 WPM; median WER 25.6% with language model, 60.5% without | Small vocabulary; cannot extrapolate to open-domain expression |
| (Willett et al., 2023, Nature) | ALS single case T12; intracortical microelectrodes; attempted speech | 50-word vocabulary WER 9.1%; 125,000-word vocabulary WER 23.8%; reported speed 62 WPM | Results from the two vocabularies cannot be mixed; offline optimization not counted as raw online performance |
| (Metzger et al., 2023, Nature) | Severe paralysis and anarthria single case Bravo-3 after brainstem stroke; high-density ECoG | Median large-vocabulary text-decoding speed 78 WPM, median WER 25% | Single case; a 2024 erratum exists, full erratum content not obtained this round, review requirement retained |
| (Card et al., 2024, N Engl J Med) | ALS single case T15; four 64-electrode intracortical arrays; rapid calibration | Day-1 accuracy 99.6% in 50-word condition; day-2 accuracy 90.2% after expansion to 125,000 words; mean WER 2.5% and speed 31.6 WPM in final five copying evaluations | Day-1 and day-2 vocabularies differ; final copying results do not represent all natural dialogue |
| (Jude et al., 2026, Cell Rep) | ALS single case T17 with long-standing anarthria, LIS, and ventilator dependence; intracortical recording | Decoding of phonemes, words, and higher-order linguistic units above chance; sentence performance below some previous dysarthric cases | Formally published study; this round uses abstract-supported qualitative conclusions, not adding unverified statistical details |
| (Card et al., 2026, Nat Med) | Follow-up speech-and-cursor combined system for T15; long-term home use | Cued-copying word accuracy 99.2%, vocabulary 125,000; see usage conditions below | Same participant as the 2024 study; not an independent new case |

### Free Dialogue and Long-Term Use

In the 2024 T15 dialogue mode, 925 sentences with known ground-truth labels had a mean WER of 3.7% (95% CI: 3.3%–4.3%), with additional dialogue data based on the participant's own evaluation. These two types of results must be interpreted separately (Card et al., 2024, N Engl J Med); see original Figure 4.

The 2026 follow-up reported that in an observation about 22.6 months after implantation, T15 used the BCI on 444 of 653 days, with cumulative system use exceeding 3,800 hours. The study allowed a care partner to help connect or remove the device without the research team present; the system supported both speech and cursor control (Card et al., 2026, Nat Med).

Independent home use here means not relying on researchers on site, not completely without caregiving assistance. Cumulative time is not all time spent speaking. The 99.2% word accuracy in cued copying cannot be directly transferred to all real dialogue accuracy, because natural expression usually lacks an independently known reference text.

### Bilingual and Mandarin Evidence

Silva et al. verified ECoG-driven sentence output in two languages in an English–Spanish bilingual participant with severe anarthria and limb paralysis, using shared articulatory representations and language-specific language models. This supports functional feasibility for specific bilingual users, not arbitrary addition of languages (Silva et al., 2024, Nat Biomed Eng).

Qian et al. studied real-time decoding of Mandarin acoustic and linguistic units in a participant under epilepsy clinical monitoring, covering 394 syllable-related categories and evaluating joint syllable and tone processing. In a limited sentence task, the reported speed was 49.7 characters/minute with the language model, and 56.7 characters/minute without it (Qian et al., 2025, Sci Adv).

The subject was not a long-term implanted patient unable to speak due to ALS or brainstem stroke. This round did not fully review speech-onset detection and label sources in all online stages, so it is not recognized that fully autonomous silent Chinese input independent of acoustic assistance has been achieved. The speed, vocabulary, and tasks of the Mandarin experiment cannot be directly ranked against English patient studies.

### Recent Disclosure: Wireless Chinese Speech Interface

Fudan University issued an institutional announcement on 27 November 2026 describing a wireless invasive Chinese speech BCI clinical study conducted in September of the same year. The announcement described an ALS patient using dual-target electrodes and a joint decoding system to generate Chinese text, reporting about 80 characters/minute with over 95% character accuracy for attempted speech and about 110 characters/minute with over 90% accuracy for imagined speech (Fudan University, 2026, Chinese Speech BCI Research Announcement).

These are only values disclosed by the research institution. This round obtained no complete peer-reviewed original paper, independent test data, character-accuracy definition, or complete adverse-event record corresponding to these results, so the announcement is not included as independently confirmed clinical-effectiveness evidence. Theoretical vocabulary coverage does not mean all Chinese characters were actually tested.

### Inner Speech and Evidence Synthesis

Kunz et al., through intracortical multi-unit recordings in four participants, studied motor-cortex representations of inner speech and reported that cued imagined sentences could be decoded in real time (Kunz et al., 2025, Cell). This supports inner-speech decoding research under specific conditions, not evidence that arbitrary private thoughts can be accurately read.

Overall, real-time word-and-sentence output, larger vocabularies, free dialogue, and long-term single-case use have varying degrees of human validation. For people who have long completely lost overt articulatory ability, multilingual generalization, and general independent-use capability, independent evaluation is still needed. Subjects across studies may overlap, and the number of papers cannot be treated as the number of independent successful cases.

## Current Maturity and Translation Conditions

As of 7 December 2026, materials verified this round include:

- Implanted real-time text-decoding studies for severe speech impairment related to brainstem stroke and ALS.
- Single-case large-vocabulary rapid calibration and long-term home use.
- Further human validation for long-term anarthria and locked-in syndrome.
- Research implementations of bilingual and Mandarin, with a recent institutional disclosure of a Chinese clinical study.

Further translation should focus on performance across different etiologies and disease courses, uncued self-initiation, long-term stability, connection and maintenance burden, user-confirmation mechanisms, and real communication outcomes. For disease progression or changes in residual articulatory ability, ongoing evaluation of model adaptation is also needed.

This round did not complete verification of the latest regulatory records, clinical-trial registration history, and commercial deployment of different devices, so research use is not described as approved routine treatment, and no unified maturity level is set for the whole application.

## Safety, Ethics, and Practical Limitations

### Implantation and Device Risks

The interim safety report of the BrainGate feasibility study involved 14 participants implanted between 2004 and 2021, with the most common device-related adverse event being skin irritation around the percutaneous connection site (Rubin et al., 2023, Neurology). This study covers multiple BCI tasks and is not safety statistics specific to speech decoding.

Surgery, infection, hemorrhage, seizure, connector failure, and long-term tissue reaction should be evaluated for the specific device. This round did not fully review adverse-event tables of each system and provides no general risk probabilities or implantation operating standards.

### Expression Errors and Content Attribution

Text output can be affected simultaneously by neural decoding, the lexicon, and the language model. It is recommended to preserve the correspondence among raw candidate output, automatic modifications, and the user's final confirmed text, checking specifically for misdecoding of negation words, names, numbers, and important medical information.

For important decisions, medical consent, or legal expressions, personal wishes cannot be established solely from insufficiently verified automatically generated sentences; appropriate confirmation procedures should be used separately.

### Inner-Speech Privacy

Inner-speech research shows that speech-related neural activity beyond active speech decoding is potentially decodable (Kunz et al., 2025, Cell). Therefore, it is recommended to make explicit when data are collected, when decoding is started, whether data from non-communication states are saved, and who can access raw neural records and output text.

Active enable, pause, withdraw, privacy mode, and auditable data-management mechanisms are recommended. Intent-recognition measures verified in specific studies cannot be regarded as a privacy guarantee for all situations.

### Practical Use Limitations

The vocabulary, language, articulatory ability, task prompts, and training data in studies can all affect performance. Cross-day usability, user fatigue, assistant burden, language accessibility, and long-term device support should be evaluated separately.

This round did not systematically verify the noninvasive scalp-EEG speech-to-text route, long-term population quality of life, cost-effectiveness, or comparative effectiveness across etiologies, and makes no general clinical conclusions from them. The above application-review recommendations are understood separately from published observations.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Moses et al., 2021, N Engl J Med) | Moses DA et al. 2021. Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. | New England Journal of Medicine, 385, 217–227 | [DOI](https://doi.org/10.1056/NEJMoa2027540) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/34260835/) | Original human single-case study | Verification scope: PubMed abstract and journal full-text search excerpts; supports ECoG small-vocabulary real-time sentence decoding and language-model comparison. Full text not fully reviewed. |
| (Willett et al., 2023, Nature) | Willett FR et al. 2023. A high-performance speech neuroprosthesis. | Nature, 620 | [DOI](https://doi.org/10.1038/s41586-023-06377-x) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/37612500/) | Original human single-case study | Verification scope: abstract, publisher full-text search excerpts; supports vocabulary, WER, speed, phonemes, and different speech tasks. Not all trials reviewed. |
| (Metzger et al., 2023, Nature) | Metzger SL et al. 2023. A high-performance neuroprosthesis for speech decoding and avatar control. | Nature, 620, 1037–1046 | [DOI](https://doi.org/10.1038/s41586-023-06443-4) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/37612505/) · [2024 erratum](https://doi.org/10.1038/s41586-024-07735-z) | Original human single-case study | Verification scope: original-study abstract and publisher search excerpts; supports text speed and WER. Author erratum confirmed to exist, but erratum full-text access restricted and related numbers await full review. |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. 2023. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology, 100 | [DOI](https://doi.org/10.1212/WNL.0000000000201707) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Interim safety report from a human feasibility trial | Verification scope: abstract, publisher full-text search excerpts; supports participant count, time range, and device-related skin events. Not speech-application-specific or safety of all devices. |
| (Silva et al., 2024, Nat Rev Neurosci) | Silva AB et al. 2024. The speech neuroprosthesis. | Nature Reviews Neuroscience, 25, 473–492 | [DOI](https://doi.org/10.1038/s41583-024-00819-9) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/38745103/) | Professional review | Verification scope: bibliography, abstract, and full-text search excerpts; used for basic principles, research routes, and evaluation background of speech neuroprostheses, not an independent clinical-effectiveness study. |
| (Silva et al., 2024, Nat Biomed Eng) | Silva AB et al. 2024. A bilingual speech neuroprosthesis driven by cortical articulatory representations shared between languages. | Nature Biomedical Engineering, 8, 977–991 | [DOI](https://doi.org/10.1038/s41551-024-01207-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11554235/) | Original human single-case study | Verification scope: abstract, journal and PMC full-text search excerpts; supports bilingual, shared articulatory representations, and language models. Per-language statistics and overlap with prior patient studies not fully reviewed. |
| (Card et al., 2024, N Engl J Med) | Card NS et al. 2024. An Accurate and Rapidly Calibrating Speech Neuroprosthesis. | New England Journal of Medicine, 391, 609–618 | [DOI](https://doi.org/10.1056/NEJMoa2314132) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/39141853/) | Original human single-case study | Verification scope: formal PubMed page, abstract, captions of Figures 1, 3, 4, and journal full-text search excerpts; supports rapid calibration, copying, and dialogue evaluation. Appendix not fully reviewed; early preprint not used to replace the formal version. |
| (Kunz et al., 2025, Cell) | Kunz EM et al. 2025. Inner speech in motor cortex and implications for speech neuroprostheses. | Cell, 188, 4658–4673.e17 | [DOI](https://doi.org/10.1016/j.cell.2025.06.015) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/40816265/) | Human neural-encoding and decoding study | Verification scope: PubMed abstract, PMC and publisher full-text search excerpts; supports four-participant inner-speech study and privacy issues. Direct full-text access restricted, not extrapolated to arbitrary thought reading. |
| (Qian et al., 2025, Sci Adv) | Qian Y et al. 2025. Real-time decoding of full-spectrum Chinese using brain-computer interface. | Science Advances, 11, eadz9968 | [DOI](https://doi.org/10.1126/sciadv.adz9968) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41191764/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12588286/) | Original human study | Verification scope: abstract and journal, PMC webpage full-text search excerpts; supports Mandarin syllable and tone decoding, limited sentence tasks, and speed. Onset detection, methods appendix, and all online controls not fully reviewed. |
| (Jude et al., 2026, Cell Rep) | Jude JJ et al. 2026. Decoding intended speech with an intracortical brain-computer interface in a person with long-standing anarthria and locked-in syndrome. | Cell Reports, 45(4), 117162; published online 2026-03-30 | [DOI](https://doi.org/10.1016/j.celrep.2026.117162) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41920737/) | Original human single-case study | Verification scope: opened formal PubMed bibliography and abstract; supports long-term anarthria, LIS, ventilator dependence, and relatively low sentence performance. Specific online statistics not fully verified. |
| (Card et al., 2026, Nat Med) | Card NS et al. 2026. Long-term independent use of an intracortical brain–computer interface for speech and cursor control. | Nature Medicine, 32, 2504–2510; published online 2026-06-15 | [DOI](https://doi.org/10.1038/s41591-026-04414-6) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42297978/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375540/) | Human single-case long-term-use study | Verification scope: publisher abstract and full-text search excerpts, Crossmark publication information; supports copying accuracy, cumulative use, and care-partner assistance. Direct full-text access restricted; same person as 2024, not population efficacy. |
| (Fudan University, 2026, Chinese Speech BCI Research Announcement) | Fudan University. 2026. Fudan-led team helps ALS patient "speak" again. | Institutional news announcement, 2026-11-27 | [Official announcement](https://fudan.edu.cn/en/2026/1127/c344a151275/page.htm) | Research-institution disclosure, not a peer-reviewed paper | Announcement body opened; supports institution-reported study time, dual-target scheme, and published metrics. Complete original study, evaluation definitions, safety, and independent verification await review; not used as independent clinical-effectiveness evidence. |
