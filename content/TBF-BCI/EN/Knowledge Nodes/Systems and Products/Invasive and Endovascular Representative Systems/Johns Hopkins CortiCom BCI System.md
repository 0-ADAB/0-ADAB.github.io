---
publish: true
type: system
title: "Johns Hopkins CortiCom BCI System"
description: "The Johns Hopkins University chronic subdural ECoG communication research system, covering speech commands, digital-switch spelling, synthesized speech, silent speech, cross-time decoding stability, and limitations related to ALS disease progression."
aliases:
  - "CortiCom"
  - "Cortical Communication System"
  - "Johns Hopkins CortiCom"
review_status: needs_review
agent: GPT-6.2
---

# Johns Hopkins CortiCom BCI System

> **One-sentence introduction:** CortiCom is a chronic subdural electrocorticography (ECoG) brain-computer interface research system conducted by Johns Hopkins University and collaborating institutions. It decodes speech or limb-movement intent by recording sensorimotor cortex activity, assisting people with severe dysarthria to control digital devices, spell, and generate synthesized speech, and studies long-term decoding stability under the progression of amyotrophic lateral sclerosis (ALS). (Luo et al., 2023, Adv Sci; Angrick et al., 2024, Sci Rep; Ouyang et al., 2026, J Neuroeng Rehabil)

## Quick understanding

A representative CortiCom implementation places two flexible surface electrode arrays subdurally in the left hemisphere, covering speech- and upper-limb-movement-related sensorimotor cortex respectively. Signals pass through a scalp percutaneous pedestal into an external acquisition and computing system. Different decoding software can convert active speech or hand-movement attempts into digital switches, directional commands, or acoustic output.

Its main value lies not only in short-term decoding accuracy, but also in whether the same model can be used for months without recalibration, and whether different frequency-band signals retain task information as the disease continues to progress. Signal amplitude, signal-to-noise ratio, task modulation, classification performance, daily communication ability, and clinical safety should be distinguished; these metrics do not necessarily change in synchrony.

Unlike the Utrecht fully implanted system, the representative research configuration of CortiCom uses a percutaneous pedestal and external recording equipment, and is not a wireless fully implanted system. Compared with BRAVO's large-vocabulary continuous speech decoding, CortiCom's published representative functional studies mainly involve limited commands, switch spelling, and isolated-word synthesis, and should not be evaluated as an open-vocabulary sentence-decoding system. (Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep)

## System identity and design goals

| Item | Content |
| --- | --- |
| Formal name | Cortical Communication (CortiCom) System |
| Developers | Johns Hopkins University School of Medicine, Johns Hopkins Applied Physics Laboratory, and collaborating institutions, including UMC Utrecht |
| Neural interface | Chronic subdural high-density ECoG |
| Representative recording scale | Two 64-electrode arrays, 128 recording sites in total |
| Primary goal | Assisted communication and external-device control for people with severe motor and speech impairment |
| US research registration | NCT03567213 |
| Related Dutch study | NCT06207591 |
| Scope of this node | The named CortiCom research system and its directly related human decoding, long-term recording, and safety evidence |
| Verification date | 2026-12-08 |

Source: (Johns Hopkins Medicine, undated, BCI research; Angrick et al., 2025, J Neural Eng; Starfile, 2026, NCT03567213; Now in Humans, undated, NCT06207591).

### Object boundaries

CortiCom is a research-system name, not a medical device with a unified commercial product number. Its clinical studies explore different array coverage and software-control methods; the software configuration of one paper cannot be regarded as the only implementation of the entire project.

- The Utrecht NeuroProsthesis (UNP) is another fully implanted communication system from a collaborating team; its seven-year home-communication data cannot be attributed to CortiCom.
- Blackrock NeuroPort is the connection and recording hardware used in this study; it is not equivalent to the complete Blackrock MoveAgain product.
- Short-term epilepsy monitoring and Precision Layer 7 human experiments conducted by the Johns Hopkins team do not automatically belong to CortiCom.
- The Johns Hopkins website currently also lists the INTENT study (NCT07521930) and classifies the original CortiCom project under past research; the two cannot be merged merely because both are cortical-surface interfaces.
- The Dutch NCT06207591 is a related CortiCom study, not the same participant cohort as the original US registration.

Source: (Johns Hopkins Medicine, undated, BCI research; Johns Hopkins Medicine, undated, INTENT; Now in Humans, undated, NCT06207591).

### Sample attribution

Several core papers from 2023–2026 study the first CortiCom participant, labeled CC01 in later papers — a male in his sixties at implantation, with severe ALS-related dysarthria, who received the implant in July 2022. This participant could still produce vocal sound in some experiments, so he cannot be described as completely anarthric or completely locked-in.

Different papers differ in task time windows, disease state, and training data. The same person's three-month online decoding, twelve-month signal recording, and twenty-five-month offline follow-up cannot be added up as three independent human cases. A unified mapping and clinical-outcome table for all study participants has not been obtained. (Luo et al., 2023, Adv Sci; 2024, J Neural Eng, HG stability; Angrick et al., 2025, J Neural Eng; Ouyang et al., 2026, J Neuroeng Rehabil)

## System architecture and key components

| Module or specification | Public parameters and function | Corresponding conditions and source |
| --- | --- | --- |
| Neural interface | Two 8×8 subdural high-density ECoG arrays | CC01; (Angrick et al., 2025, J Neural Eng) |
| Manufacturer | PMT Corporation | Research configuration; (2025, medRxiv, gesture longitudinal study) |
| Physical electrode count | 64 per array, 128 in total | Same as above |
| Contact-point diameter | 2 mm | (Angrick et al., 2025, J Neural Eng) |
| Electrode center spacing | 4 mm | Same as above |
| Recording location | Left sensorimotor cortex, covering speech and upper-limb representations | Same as above |
| Percutaneous connection | 128-channel NeuroPort pedestal | (2025, medRxiv, gesture longitudinal study) |
| External recording front end | NeuroPlexE, Blackrock; initial filtering 0.3–7500 Hz | Configuration described in the twelve-month signal-stability study; (2024, J Neural Eng, HG stability) |
| Reference scheme | Reference recording using a reference wire in the above study | Same as above |
| Speech-command feature | 70–170 Hz high-gamma energy (HGE) | 2023 study; (Luo et al., 2023, Adv Sci) |
| External decoding | Task-specific detection and classification, acoustic synthesis, and digital-control software | Each paper's implementation evaluated separately |
| Output | Communication board, scanning spelling, synthesized sound, and smart devices | (Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep) |

128 physical electrodes do not mean 128 channels are used in every task. For example, the 2023 six-command decoding used only the lower array covering the speech area. Electrode count, number of channels actually used, number of neurons, and control dimensions must not be conflated.

0.3–7500 Hz is the initial filtering setting described in the paper, not the frequency band actually used by the decoder, nor the sampling rate. 70–170 Hz is the high-gamma feature range used for a specific task, not the entire ECoG signal range. Sampling rates, ADC bit depth, filtering stages, reference switching, the full set of external hardware, and end-to-end latency were not uniformly verified across studies, so no unreviewed unified specification is filled in.

The system has long-term implanted electrodes, but no in-body wireless telemetry, battery, or wireless-charging configuration was verified in this round. The percutaneous interface and external recording unit are important conditions for understanding its long-term maintenance and daily-deployment limitations.

## Data and control flow

### Functional-level architecture

```mermaid
flowchart TD
    A["Volitional speech or hand movement attempt"] --> B["Subdural ECoG arrays"]
    B --> C["Percutaneous pedestal and external acquisition"]
    C --> D["Task-specific neural features"]
    D --> E["Speech activity and command decoder"]
    D --> F["Movement click detector"]
    D --> G["Acoustic feature decoder"]
    E --> H["Communication board and smart devices"]
    F --> I["Switch-scan spelling"]
    G --> J["Synthesized speech"]
    H --> K["Visual or auditory feedback"]
    I --> K
    J --> K
    K --> A
```

A functional-level schematic organized from the relevant original studies, not a fixed wiring diagram. Each output branch corresponds to an independent task and model and does not mean all functions were deployed simultaneously in a single real-time program. (Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep)

### Speech-command control

The 2023 implementation used a two-stage design of speech-activity detection and command classification. It first computed high-gamma energy and a time-updated summary feature to detect active speech events, then applied a convolutional classifier to the relevant neural time windows, outputting one of six commands. The user used these commands to browse and select items in a 4×8 communication board and could also operate smart-home devices. The paper did not use a language model to correct command-classification errors. (Luo et al., 2023, Adv Sci)

Six-command classification is not six-dimensional continuous cursor control, nor open-vocabulary natural-language recognition. Correctly detecting a command and remaining silent when there is no active command are different performance questions.

### Digital-switch spelling

The Candrea et al. study generated digital clicks from hand-movement-attempt-related ECoG activity, combined with an automatic scanning interface to complete character selection. The system needed both to detect clicks and to avoid false triggers when non-target options appeared. Character speed was jointly affected by scanning frequency, interface design, error correction, and selection strategy, and cannot be attributed solely to the neural classifier. (Candrea et al., 2024, Commun Med)

This implementation is functionally similar to the Utrecht digital switch, but differs in electrode array, external connection, models, and task setup. The Utrecht early result of two letters per minute should not be used directly to infer a performance advantage for CortiCom.

### Acoustic synthesis

The Angrick et al. study estimated acoustic features from speech-related ECoG and generated synthesized sound, using supervised signals obtained while the participant could still vocalize to build a mapping. The study showed the output could retain some individual voice-timbre and rhythm features. (Angrick et al., 2024, Sci Rep)

The synthesized voice comes from computer output, not a direct restoration of the patient's vocal-fold movement. The intelligibility of isolated-word synthesis cannot be extrapolated directly to arbitrary long sentences, free conversation, or the calibration ability of patients who are completely unable to vocalize.

### Unlabeled speech-activity detection

When residual speech becomes unclear, it becomes more difficult to determine the true onset and offset of pronunciation from microphone audio. A 2025 study explored estimating speech segments from neural data and building a neural speech-activity detector to reduce reliance on acoustic time annotation. (Angrick et al., 2025, J Neural Eng)

Another 2026 study further analyzed ECoG channel-correlation structure for neural speech-activity detection. It is independent algorithmic evidence for output timing and event detection, and does not mean a clinical communication system has completed reliable recognition of arbitrary silent speech. (2026, Sci Rep, neural speech-activity detection)

### Feedback boundaries

The screen and sound provide external feedback, which the user can use to adjust expression. There is no evidence that the above configuration has implemented direct somatosensory cortex stimulation or other neural write-in functions, so it is not classified as an intracortical bidirectional stimulation system.

## Actual validation and system performance

### Evidence scope

The following studies mainly consist of long-term observation of the same participant. Online self-paced tasks, offline classification, signal stability, listener intelligibility, and clinical efficacy cannot be mixed as one class of metrics. This article preferentially uses formal journal versions; the November 2026 longitudinal study is a citable version that has been peer-review accepted and published online ahead of print by the journal, not yet the final typeset version.

### 2023: three months of speech commands without recalibration

| Metric | Result and condition |
| --- | --- |
| Subject | Single ALS participant with severe dysarthria |
| Decoding input | Lower ECoG array covering the speech area |
| Command set | Six intuitive speech commands |
| Control interface | 4×8 communication board and external devices |
| Online accuracy | Median 90.59% |
| Fixed-model observation span | Three months, without retraining or recalibration |
| Language-model correction | Not used |

Source: (Luo et al., 2023, Adv Sci), abstract and body-text search excerpts.

The paper's definition of online accuracy is based on the proportion of real-time classification results consistent with the transcript when the participant actually issued a command. This number alone cannot measure the false-positive rate when no command was issued, nor is it the word accuracy of continuous natural speech. Three months is the fixed-model span across experimental sessions, not continuous device operation or fully unsupervised use for three months.

The Johns Hopkins institutional announcement confirms that the participant could use self-paced commands to operate a communication board and household devices, but this cannot be taken to mean all daily use required no researcher setup of the equipment. (Johns Hopkins Medicine, 2023, home control)

### 2024: digital clicks and scanning spelling

| Item | Result |
| --- | --- |
| Research subject | First CortiCom participant |
| Input behavior | Hand-movement attempt |
| Output | Digital clicks and scanning spelling |
| Spelling speed | Median 10.2 characters/min |

Source: (Candrea et al., 2024, Commun Med), formal abstract and institutional paper record.

This result demonstrates the feasibility of functional spelling with chronic ECoG and supports building a click detector with cross-time stability from a small training dataset. Full click sensitivity, specificity, scanning rate, misselection correction, fixed-model duration, and per-session statistics were not comprehensively verified in this round, so data that may come from earlier preprints or other systems are not filled in.

### 2024: online isolated-word speech synthesis from chronic ECoG

Angrick et al. verified online generation of intelligible synthesized isolated-word speech.

| Metric | Result and boundary |
| --- | --- |
| Research subject | One ALS-related dysarthric participant |
| Output form | Synthesized isolated words retaining some individual voice features |
| Human-listener recognition | About 80% of words correctly identified |
| Test nature | Listeners played samples and selected the closest word, not unconstrained open transcription |

Source: (Angrick et al., 2024, Sci Rep), abstract and body-text search excerpts.

80% is the intelligibility in a specific listener-evaluation task, not open-vocabulary WER, nor pure neural-classification accuracy. The option set and test context may affect listener performance. The full sample size, listener and word-set statistics, and acoustic-model training details have not been fully reviewed, and formal-paper numbers are not back-filled from earlier preprints.

This study provides human proof of concept for personalized synthesized voice, but does not mean the participant could already generate arbitrary sentences at natural speaking rate.

### 2024: one-year high-gamma signal stability

The study analyzed speech-related high-gamma activity over twelve months after implantation, including syllable responses involving different articulators and event-related power changes at each electrode. The authors reported that speech-related ECoG responses were generally stable over the first year. (2024, J Neural Eng, HG stability)

This study evaluates task-related signal responses; it is not equivalent to an online speech system always maintaining a fixed communication speed or accuracy. Recording noise, baseline power, and task responses can change separately; first-year stability also cannot be automatically extrapolated to late-stage ALS or a completely locked-in state.

### 2025: unlabeled speech detection and gesture study

The Angrick et al. study used neural activity to estimate speech segments and further trained an ECoG-only speech-activity detection model, evaluated on held-out open-loop data from the same ALS participant. The study aimed to address the difficulty of obtaining speech labels, not to prove that an open-vocabulary language model can be trained without supervised data. (Angrick et al., 2025, J Neural Eng)

There is also a 2025 gesture longitudinal preprint studying 16 upper-limb, lower-limb, and facial movement attempts. The data were divided into two segments: five weeks beginning about two years after implantation, and six weeks about five months later; evaluation was mainly offline decoding. (2025, medRxiv, gesture longitudinal study)

The latter was not confirmed to have a formal journal version in this round, so it is not regarded as having demonstrated real-time multi-limb control or continuous robotic-arm operation. Because full methods and results have not been independently verified, accuracy and degrees-of-freedom data are not filled in.

### 2026: self-paced silent-speech commands

On 2026-11-11, the journal published _Self-paced silent speech brain-computer interface for device control_.

| Metric | Original report |
| --- | --- |
| Experimental sessions | 18 |
| Task | Self-paced, silent mimed articulation for device commands |
| Real-time decoding accuracy | Median 97.1% |
| Chance level | 7.14% |
| Correct-decoding speed | Median 11.86 per min |

Source: (Luo et al., 2026, Commun Biol), formal journal search abstract.

Silent mimed articulation refers to active silent articulatory behavior, not necessarily inner speech or imagined speech with no muscle movement at all. 11.86 per min is the correct-command output rate, not natural-language words/min or characters/min; nor can 97.1% be regarded as a direct improvement magnitude over the 90.59% of 2023 under the same test conditions. Full false-trigger statistics, class configuration, training protocol, and cross-session model-update details await full-text review.

### 2026: twenty-five months of ALS progression and speech decoding

Ouyang et al. released a peer-review-accepted version on 2026-11-14, examining ECoG features and offline decoding over 25 months in a participant with slowly progressing bulbar ALS. The task was vocal repetition of 12 consonant–vowel syllables, accompanied by neural and audio recording.

| Metric | Result and scope |
| --- | --- |
| Observation span | 25 months |
| Feature | 70–170 Hz high gamma |
| Signal-trend turning point | About 180 days after implantation |
| Post-turn high-gamma activation ratio | −0.003 dB/100 days, p=0.736 |
| Post-turn activity signal-to-noise ratio | −0.473 dB/100 days, p<10⁻⁶⁰ |
| Post-turn normalized high-gamma peak | +0.067/100 days, p<10⁻²⁰ |
| Offline evaluation | 11 time-rolling train/validation/test splits |
| Retained train–test evaluations | 726 |
| Mean 12-syllable classification accuracy | 74.6%, chance level 8.33% |
| Post-turn train–test interval effect | −0.28 percentage points/100 days, p=0.454 |

Source: (Ouyang et al., 2026, J Neuroeng Rehabil), journal-accepted version abstract.

The authors also observed a slight nonlinear shrinkage of the acoustic vowel-triangle space area, and that higher neural class separability correlated with better held-out accuracy. The study suggests that a decline in activity signal-to-noise ratio does not necessarily accompany a synchronous loss of task-related population information.

726 is the number of train–test evaluations, not independent subjects, nor 726 online communication tasks. 74.6% is 12-syllable offline classification performance, not actual speech-communication accuracy. A non-significant time-interval effect cannot prove the absence of any performance decline, still less prove that the same fixed model could run unsupervised for 25 months.

This result corresponds to a single case of slowly progressing ALS; it does not necessarily conflict with the Utrecht BCI single-case result of late functional loss. Disease course, recording area, task, model, and observation stage all differ.

### 2026: low-frequency features and long-term decoding robustness

Wallner et al. published a study on 2026-11-25 using longitudinal data from one participant with dual 64-channel ECoG implants, comparing different frequency-band features for speech and hand-grasp detection, as well as the local motor potential (LMP). The model was logistic regression, with 21 months of speech observation and 13 months of grasp observation.

| Metric | Speech detection | Grasp detection |
| --- | --- | --- |
| LMP single-feature overall accuracy | 93.8% | 99.4% |
| Single high-gamma model long-term accuracy slope | −4.3 percentage points/100 days | −3.4 percentage points/100 days |
| Multi-band configuration | high gamma + beta | high gamma + beta + delta |
| Multi-band overall accuracy | 95.6% | 98.2% |
| Multi-band advantage in last 100 days | +20.6 percentage points | +10.2 percentage points |

Source: (Wallner et al., 2026, J Neural Eng), formal PubMed abstract.

In grasp detection, delta alone also showed fairly good stability. The PubMed abstract rendered the error symbol after multi-band accuracy incompletely; this node retains only the confirmable central values and does not guess the error type or value.

The detection task here is not the same as the Ouyang et al. 12-syllable multiclass task. The decline of the high-gamma model in speech-event detection does not negate observations in other studies that high-gamma task-related modulation is still retained. Low-frequency and multi-band features can serve as an engineering research direction to reduce recalibration burden, but offline results alone cannot claim a validated long-term independent home system requiring no calibration.

### Cross-system disease-progression research clues

A 2026 preprint _Association between motor cortex grey matter loss and inability to control an ECoG-based implanted Brain-Computer Interface in ALS_ involved six ALS participants, three with CortiCom (two registration projects) and three with UNP. The study examined the association between motor-cortex grey-matter changes and ECoG-BCI control ability. (2026, medRxiv, grey-matter change study)

This round confirmed only the study scope and preprint identity; effect sizes and causal conclusions that were not fully verified are not filled in. This study suggests that disease progression, cortical changes, and device reliability should be analyzed separately; a decline in decoding ability alone cannot establish electronic hardware failure, nor can a single structural indicator predict the service life of all patients.

## Application and translation status

| Application | Current evidence and limitations |
| --- | --- |
| Speech commands and smart devices | Six-command online control and follow-up silent-command studies available |
| Scanning text communication | Digital-click and spelling validation available |
| Personalized synthesized speech | Online isolated-word synthesis and listener evaluation available |
| Multiple movement gestures | Offline longitudinal studies available; continuous multi-degree-of-freedom execution not demonstrated |
| Long-term stability | Fixed-model cross-month reuse, twelve- and twenty-five-month signal and offline analyses available |
| Open-vocabulary natural conversation | No corresponding complete online human evidence obtained in this round |
| Independent home use | Household-device operation demonstrated; systematic unattended long-term-use records lacking |
| Own motor-function recovery | Mainly external assisted communication and control; does not prove disease reversal or neural repair |

Source: (Luo et al., 2023, Adv Sci; Candrea et al., 2024, Commun Med; Angrick et al., 2024, Sci Rep; Luo et al., 2026, Commun Biol; Ouyang et al., 2026, J Neuroeng Rehabil).

### Clinical studies

| Registration | Scope and evidence |
| --- | --- |
| [NCT03567213](https://clinicaltrials.gov/study/NCT03567213) | US CortiCom study evaluating the safety and preliminary efficacy of implanted ECoG-assisted communication; up to two arrays and 128 channels; early registration described six-month implantation observation |
| [NCT06207591](https://clinicaltrials.gov/study/NCT06207591) | UMC Utrecht-related study for people with severe motor and speech impairment who are locked-in or may become locked-in |
| [NCT07521930](https://clinicaltrials.gov/study/NCT07521930) | Johns Hopkins INTENT study, a later independent system; the institutional website describes a twelve-month study and a scalp connector |

Source: (Starfile, 2026, NCT03567213; Now in Humans, undated, NCT06207591; Johns Hopkins Medicine, undated, BCI research; Johns Hopkins Medicine, undated, INTENT).

A registration repost recorded recruiting status on 2026-08-21, while the hospital website currently lists the study under past research and separately lists the currently recruiting INTENT. The two may reflect an update lag or different recruitment arrangements; the complete latest status and history of the original registration were not obtained, so no as-of-verification-date recruiting conclusion is made. Six months is the study stage described in the registration and does not negate already published extended-observation data.

### Regulatory boundaries

The original studies confirm that CortiCom was conducted under an FDA Investigational Device Exemption (IDE) and the Johns Hopkins ethics-review framework; the 2026 longitudinal study lists ethics number IRB00167247. (Angrick et al., 2025, J Neural Eng; Ouyang et al., 2026, J Neuroeng Rehabil)

Complete FDA marketing-authorization documents for the full system were not obtained in this round. Even if the array, pedestal, or external acquisition device has clearance for other applicable uses, that cannot be converted into commercial marketing authorization for the entire CortiCom communication system. It is recorded as a research system at this stage.

## Safety, reliability, and applicability limitations

### Observed facts

The twelve-month stability study states that the July 2022 implantation had no surgical complications. This description supports only the corresponding case and surgical event; it cannot prove that the whole trial had no long-term infection, device failure, or other adverse events. (2024, J Neural Eng, HG stability)

Long-term follow-up observed declines in some signal metrics and performance decay over time in the single-band high-gamma detection model, while some other task-related features and multi-band models remained relatively stable. These are actual negative or heterogeneous evidence and should be retained alongside positive functional results. (Ouyang et al., 2026, J Neuroeng Rehabil; Wallner et al., 2026, J Neural Eng)

### Risks and evidence gaps

| Item | Evaluation and boundary |
| --- | --- |
| Surgical invasiveness | Subdural arrays require surgical implantation; not penetrating brain parenchyma does not mean non-invasive |
| Percutaneous connection | Requires skin-interface maintenance, with potential infection and mechanical-connection risks; complete event rates not obtained |
| Long-term tissue reaction | Complete histology, impedance, and per-electrode long-term failure statistics not obtained |
| Disease progression | ALS may affect motor representations and residual vocalization; slow-progression single-case results cannot be generalized to late-stage patients |
| Feature stability | Different frequency bands, tasks, and statistical metrics show different trends; high-gamma amplitude alone cannot judge all decodable information |
| Model maintenance | Three months without recalibration is evidence for a specific command model; it does not mean all models are permanently fixed |
| False triggers | Active-command recognition and erroneous output at rest need to be evaluated together; accuracy alone is insufficient to describe all risks |
| Acoustic annotation | With severe dysarthria or loss of vocalization, traditional audio labels may be difficult to obtain |
| User independence | External acquisition and scalp connection still require setup; complete caregiving-burden and natural-environment use data lacking |
| Privacy and information security | Neural recordings, audio, and device control involve sensitive data; complete permission and network-security verification not obtained |
| Clinical extrapolation | Single-case studies and repeated trials cannot prove the same efficacy in other patients, languages, or etiologies |

This round did not obtain complete statistics for cohort-wide AE/SAE, cumulative observation person-time, infection, explantation, reimplantation, and withdrawal reasons. The above potential risks and events that have occurred are recorded separately; zero risk is not claimed merely because negative reports are lacking.

## Version evolution and reproduction resources (as needed)

| Time | Research progress |
| --- | --- |
| 2022-07 | Representative ALS participant implanted with dual 64-electrode arrays |
| 2023 | Six-command online control and fixed-model cross-month reuse |
| 2024 | Scanning spelling, isolated-word synthesis, and first-year high-gamma stability |
| 2025 | Unlabeled speech-activity detection, offline gesture longitudinal preprint |
| 2026-08 | ECoG correlation structure for neural speech-activity detection |
| 2026-11-11 | Self-paced silent-speech control paper published |
| 2026-11-14 | 25-month longitudinal study accepted version published |
| 2026-11-25 | Low-frequency-feature and multi-band long-term stability study published |

Verifiable reproduction entries:

- Six-command study: [DOI](https://doi.org/10.1002/advs.202304853).
- Digital clicks: [formal paper](https://doi.org/10.1038/s43856-024-00635-3).
- Online speech synthesis: [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11053081/).
- Speech-activity detection: [author code entry](https://github.com/crenolab/corticom-neural-vad), confirmed from the publicly retrieved content of the 2025 study.
- Twenty-five-month study: [journal-accepted version](https://doi.org/10.1186/s12984-026-02119-y).
- 2026 correlation-structure detection: [paper](https://doi.org/10.1038/s41598-026-65477-6).

The research code and raw data were not downloaded or run, and the algorithms were not actually reproduced. Public papers and code do not equal complete clinical hardware, research protocols, or directly deployable medical-grade software. The public-release scope of all human raw records was not confirmed.

## Related nodes (as needed)

- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/Utrecht Fully Implanted BCI (Utrecht BCI)|Utrecht Fully Implanted BCI (Utrecht BCI)]]: related collaborative research, focusing on long-term use and ALS disease progression.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System|UCSF BRAVO Speech BCI Research System]]: high-density cortical-surface speech decoding, with different tasks and output vocabulary.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System|Clinatec WIMAGINE BCI System]]: chronic ECoG, cross-time stability, and wireless vs percutaneous architecture comparison.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/Precision Neuroscience Layer 7 Interface System|Precision Neuroscience Layer 7 Interface System]]: high-density cortical-surface array; clinical validation evidence cannot be shared.

Only delivered node titles are listed; actual ingestion paths and wikilinks have not been verified.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Johns Hopkins Medicine, undated, BCI research) | Brain-Computer Interface Clinical Trials | Hospital website, verified 2026-12-08 | [website](https://www.hopkinsmedicine.org/neurology-neurosurgery/clinical-trials/brain-computer-interface) | Formal research-institution statement; body text | CortiCom identity, 128 electrodes, past research and INTENT boundary |
| (Johns Hopkins Medicine, undated, INTENT) | Interfacing with NeuroTechnology to Expand Neural Throughput (INTENT) | Hospital clinical-research page | [institutional registration](https://www.hopkinsmedicine.org/clinical-trials/results/irb00516445) | Institutional research record; search abstract | NCT07521930; not the original CortiCom |
| (Starfile, 2026, NCT03567213) | Investigation on the Cortical Communication (CortiCom) System | Registration repost, recorded 2026-08-21 | [repost](https://starfile.org/trials/trial/NCT03567213); [original registration](https://clinicaltrials.gov/study/NCT03567213) | Third-party registration repost | Original study design, not the latest directly verified status |
| (Now in Humans, undated, NCT06207591) | Brain implant for communication in locked-in syndrome | Registration repost | [repost](https://www.nowinhumans.org/trials/NCT06207591); [original registration](https://clinicaltrials.gov/study/NCT06207591) | Third-party registration repost | Dutch related study, not results |
| (Luo et al., 2023, Adv Sci) | Luo S, Angrick M, Coogan C et al. Stable Decoding from a Speech BCI Enables Control for an Individual with ALS without Recalibration for 3 Months | Adv Sci 10:e2304853 | [10.1002/advs.202304853](https://doi.org/10.1002/advs.202304853) | Original human study; abstract and body-text search excerpts | Six commands, 90.59%, fixed model, and communication board |
| (Johns Hopkins Medicine, 2023, home control) | Brain-Computer Interface Restores Control of Home Devices for Johns Hopkins Patient with ALS | November 2023 | [website](https://www.hopkinsmedicine.org/news/newsroom/news-releases/2023/11/brain-computer-interface-restores-control-of-home-devices-for-johns-hopkins-patient-with-als) | Institutional research statement | Application background of the same 2023 study, not an independent cohort |
| (Candrea et al., 2024, Commun Med) | Candrea DN et al. A click-based electrocorticographic brain-computer interface enables long-term high-performance switch scan spelling | Commun Med, 2024 | [10.1038/s43856-024-00635-3](https://doi.org/10.1038/s43856-024-00635-3); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11494178/) | Original human study; abstract and institutional record | 10.2 characters/min; full text awaits review |
| (Angrick et al., 2024, Sci Rep) | Angrick M et al. Online speech synthesis using a chronically implanted brain–computer interface in an individual with ALS | Sci Rep 14:9617, 2024-04-26 | [10.1038/s41598-024-60277-2](https://doi.org/10.1038/s41598-024-60277-2) | Original human study; abstract and body-text search excerpts | Isolated-word synthesis and listener evaluation; not open vocabulary |
| (2024, J Neural Eng, HG stability) | Stability of ECoG high gamma signals during speech and implications for a speech BCI system in an individual with ALS: a year-long longitudinal study | J Neural Eng, 2024-07-12 | [10.1088/1741-2552/ad5c02](https://doi.org/10.1088/1741-2552/ad5c02); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11245360/) | Original human longitudinal study; abstract and body-text excerpts | First-year signal stability and recording configuration; full author fields and supplementary tables await verification |
| (Angrick et al., 2025, J Neural Eng) | Angrick M et al. Real-time detection of spoken speech from unlabeled ECoG signals: a pilot study with an ALS participant | J Neural Eng 22:056023, 2025-10-06 | [PubMed 40972658](https://pubmed.ncbi.nlm.nih.gov/40972658/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12498269/) | Original human algorithm study; abstract and body-text excerpts | Electrode specifications, IDE, unlabeled detection; full quantitative results await verification |
| (2025, medRxiv, gesture longitudinal study) | Longitudinal study of gesture decoding in a clinical trial participant with ALS | September 2025 preprint | [10.1101/2025.09.26.25335804](https://doi.org/10.1101/2025.09.26.25335804) | Human-research preprint; search excerpts | Array and gesture observation windows; formal publication status, full authors, and data await verification |
| (2026, Sci Rep, neural speech-activity detection) | Neural voice activity detection with ECoG correlation structure using a chronically implanted BCI in an individual with ALS | Sci Rep, 2026-08-07 | [10.1038/s41598-026-65477-6](https://doi.org/10.1038/s41598-026-65477-6) | Original algorithm study; journal search record | Neural-activity-detection research clue; full text and full authors await verification |
| (Luo et al., 2026, Commun Biol) | Luo S, Angrick M, Coogan C et al. Self-paced silent speech brain-computer interface for device control | Commun Biol, 2026-11-11 | [10.1038/s42003-026-10477-5](https://doi.org/10.1038/s42003-026-10477-5) | Original human study; journal search abstract | 18 sessions, 97.1%, 11.86 per min; direct full-text access unsuccessful |
| (Ouyang et al., 2026, J Neuroeng Rehabil) | Ouyang Z, Walmsley K, Luo S et al. Stable speech BCI performance during slow progression of ALS: a longitudinal ECoG study | J Neuroeng Rehabil, 2026-11-14 | [10.1186/s12984-026-02119-y](https://doi.org/10.1186/s12984-026-02119-y) | Peer-review-accepted version; journal abstract and publication information | 25 months, signal trends, and offline decoding; not yet the final typeset version |
| (Wallner et al., 2026, J Neural Eng) | Wallner JJ, Angrick M, Luo S et al. Lower frequency ECoG features improve longitudinal stability of speech and hand-grasp detection in a patient with progressive ALS | J Neural Eng 23(6), 2026-11-25 | [10.1088/1741-2552/aec049](https://doi.org/10.1088/1741-2552/aec049); [PubMed](https://pubmed.ncbi.nlm.nih.gov/43008331/) | Human longitudinal algorithm study; formal abstract | Low-frequency, multi-band, and high-gamma detection trends; error symbol rendered incompletely |
| (2026, medRxiv, grey-matter change study) | Association between motor cortex grey matter loss and inability to control an ECoG-based implanted Brain-Computer Interface in ALS | 2026 preprint | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13345477/) | Cross-study preprint; search excerpts | Three CortiCom and three UNP participants; full authors, formal publication, and effect sizes await verification |
