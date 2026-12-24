---
publish: true
aliases:
  - BrainGate
  - BrainGate2
  - BrainGate Neural Interface System
  - BrainGate2 Neural Interface System
title: BrainGate BCI Research System
description: The identity, version-by-version architecture, neural decoding and device control, functional validation, home use, and long-term safety and reliability evidence of the BrainGate and BrainGate2 human intracortical brain–computer interface research systems.
created: 2026-12-19T06:26:15.343Z
---

# BrainGate BCI Research System

> **One-sentence introduction:** BrainGate is a human brain–computer interface (BCI) research system that records neural activity with implanted intracortical microelectrode arrays and decodes movement- or speech-related information into external-device control commands or communication output; its successor, the BrainGate2 clinical research platform, evaluates the feasibility and preliminary safety of assistive device control in people with paralysis. (Hochberg et al., 2006, Nature; BrainGate, undated, Clinical Trials; Willett et al., 2023, Nature)

## Quick understanding

The basic idea of BrainGate is to bypass the damaged motor output pathway: the user attempts hand movements, writing, or speech; microelectrode arrays implanted in cortex record the associated neural activity; a computer decodes that activity and generates commands for cursor movement, selection operations, text, voice, or other actuators. For different tasks, researchers choose different cortical locations, signal features, decoders, and output devices. (Hochberg et al., 2006, Nature; Willett et al., 2021, Nature; Willett et al., 2023, Nature; Wairagkar et al., 2025, Nature)

It is not a single device with a constant configuration, but a neural interface system that has evolved through multiple rounds of human studies. When reading its performance data, you must confirm the corresponding participant, implant configuration, task, decoding method, and evaluation metric; the peak speed in an individual study cannot be treated as a uniform specification achieved by all of BrainGate.

## System identity and design goals

| Item | Verified information |
| --- | --- |
| Research system name | BrainGate Neural Interface System; later BrainGate2 Neural Interface System |
| Research entities | Early research was conducted by Brown University and other institutions in collaboration with Cyberkinetics and others; later work by the multi-institutional BrainGate research team, with clinical study participants including Massachusetts General Hospital, VA Providence, Stanford University, Emory University, UC Davis, Baylor College of Medicine, and others |
| System category | Intracortical BCI (iBCI), primarily using implanted silicon microelectrode arrays to record neural activity |
| Primary population | People with severe motor impairment or paralysis; studies included participants with spinal cord injury, brainstem stroke, and amyotrophic lateral sclerosis (ALS) |
| Design goals | Achieve assistive device control and communication when motor output is severely limited, and obtain evidence of long-term human implant safety and system feasibility |
| Scope of this node | The early human study published in 2006, plus representative movement-control, communication, wireless-recording, and long-term-use implementations within the BrainGate2 clinical research platform |
| Verification date | 2026-12-07 |

Source: (Hochberg et al., 2006, Nature; BrainGate, undated, Clinical Trials; UC Davis, 2026, BrainGate2 recruitment record; Rubin et al., 2023, Neurology).

### Boundaries of the knowledge objects

- **BrainGate research collaborative team and clinical research program**: organizes human studies and develops and evaluates multiple system configurations; not equivalent to a single piece of hardware.
- **BrainGate / BrainGate2 neural interface system**: the object of this node, including reported human implanted interfaces and the corresponding external acquisition, decoding, and execution systems.
- **Utah Array**: an intracortical recording device, not a complete BCI system. The 96-channel array is common in early movement studies, but later speech studies used different array specifications. (Hochberg et al., 2006, Nature; Card et al., 2024, N Engl J Med)
- **Blackrock Neurotech MoveAgain system**: another named medical-device development object; its technical approach is related, but BrainGate experimental configurations or clinical results cannot be used to directly assert MoveAgain product performance. A MoveAgain node was provided this round for cross-checking; its generated text was not used as independent scientific evidence.

The numeric suffix in BrainGate2 denotes the later named research system and research program, and should not be read as a single hardware revision number used by all subsequent papers. Specific software versions, hardware configurations, and experimental conditions are recorded per paper below.

## System architecture and key components

### Intracortical interface and external processing

A representative human movement-control configuration of BrainGate includes a microelectrode array implanted in motor-related cortex, a percutaneous pedestal, external neural acquisition hardware, a real-time processing and decoding computer, and task-related execution devices. The 2021 wireless study retained the percutaneous pedestal, attaching an external head-mounted transmitter to it to send broadband neural data to external receiving and processing systems. (Simeral et al., 2021, IEEE Trans Biomed Eng)

Speech neuroprosthesis studies changed the cortical target, array configuration, and software output: neural activity from attempted articulation can be decoded into phoneme sequences and text, or mapped to synthesized speech. The language-model and speech-synthesis modules belong to the external processing pipeline of the respective studies, not to the implanted array itself. (Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature)

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Intracortical recording interface | 96-microelectrode array recording activity of motor-related neuronal populations | 2006 early human study, primary motor cortex | (Hochberg et al., 2006, Nature) |
| Movement-control array | 96 channels; single array 4 mm × 4 mm; single- and dual-array configurations used in studies | 2018 tablet operation, specific configurations in the 2021 wireless movement study | (Nuyujukian et al., 2018, PLoS One; Simeral et al., 2021, IEEE Trans Biomed Eng) |
| Percutaneous pedestal | Connects implanted array to external recording device or external wireless transmitter | 2021 wireless study; not a fully implanted design | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| Wired acquisition | 30 kS/s per channel, 16 bit/sample | Wired acquisition configuration of the 2021 wireless control study | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| Wireless acquisition (BWD) | 20 kS/s per channel, 12 bit/sample; hardware filtering 1 Hz–7.8 kHz | Raw acquisition parameters of the 2021 external wireless transmitter | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| Wireless reception and data format | Receiver converts data to a downstream-compatible 30 kS/s, 16 bit format; uses sample-and-hold and shifting | 2021 study; conversion adds no raw sampling information | (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| Handwriting decoding interface | Two arrays of 96 electrodes each, in hand motor-related cortex | 2021 handwriting study, single participant; array configuration supported by accompanying data record | (Willett et al., 2021, Nature; Willett et al., 2021, Dryad) |
| Speech recording interface | Four microelectrode arrays: two in ventral premotor area 6v, two in area 44 | 2023 speech study; the study reported differences in decodable information between areas | (Willett et al., 2023, Nature) |
| Alternative speech recording configuration | Four 64-electrode arrays, 256 electrodes total; each 3.2 mm × 3.2 mm, 8 × 8 layout, insertion depth described as 1.5 mm | 2024 T15 speech neuroprosthesis study, left speech-motor-related cortex and area 55b | (Card et al., 2024, N Engl J Med) |
| Real-time decoding and execution | Movement features mapped to cursor or click; speech features mapped to phonemes/text; task outputs can drive tablets, robotic arms, and other devices | 2012, 2018, 2023, 2024 experimental implementations respectively | (Hochberg et al., 2012, Nature; Nuyujukian et al., 2018, PLoS One; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med) |

**Parameter boundary:** electrode count, number of recording channels, and number of usable neural features are not the same metric. A 96-channel or 256-electrode configuration does not guarantee decodable signals on all channels; longer-term data also show inter-individual and inter-array differences in array recording yield. (Hahn et al., 2026, Nat Med)

The complete front-end models, external computer configurations, software revision numbers, end-to-end latency, power consumption, and communication protocols at each study site have not been uniformly verified. This node does not extrapolate one paper's specifications into a standard configuration for all BrainGate systems.

## Data and control flow

### Cursor and device operation

Taking the 2018 commercial tablet control experiment and the 2021 wireless movement-control study as examples:

1. The user attempts to generate neural activity associated with hand movement.
2. Implanted microelectrodes record signals, which pass through the pedestal to wired or external wireless acquisition equipment and on to the external processing system.
3. The processing module extracts neural features related to movement intent and decodes continuous cursor movement and discrete selection operations in real time.
4. Output control can enter an on-screen task or, in the tablet study, emulate Bluetooth mouse events to operate ordinary commercial applications.
5. The user observes the action result on screen and adjusts subsequent intent, forming a human–machine control loop with visual feedback.

Source: (Nuyujukian et al., 2018, PLoS One; Simeral et al., 2021, IEEE Trans Biomed Eng).

A distinction must be drawn between the wireless neural-signal acquisition link and the Bluetooth link that sends mouse commands to the tablet; a tablet being wirelessly controllable does not mean the implanted electrodes themselves have wireless transmission capability.

### Handwriting and speech decoding

The 2021 handwriting study mapped time-series neural activity during attempted writing of different characters to character output. The 2023 speech study used components such as a recurrent neural network (RNN) to decode phonemes from cortical activity during attempted speech and generate text; a 2024 implementation used a new implant configuration and rapid-calibration procedure to support speech communication with a larger vocabulary. (Willett et al., 2021, Nature; Willett et al., 2023, Nature; Card et al., 2024, N Engl J Med)

A 2025 study further mapped neural activity to continuous sound representations and synthesized speech; a 2026 long-term home study integrated text communication and cursor control, adding an interface switchable with eye-gaze assistance and multiple decoding modes. (Wairagkar et al., 2025, Nature; Card et al., 2026, Nat Med)

These implementations decode task-related neural activity, not arbitrary thoughts unconstrained by task and training conditions. Training data, language constraints, calibration procedures, and evaluation metrics of different models are not interchangeable.

### Boundary of feedback and execution

Robotic arms, screens, or voice output can provide external task feedback; such feedback is not equivalent to writing sensory information directly into the brain. A 2017 combined study used a BCI to drive functional electrical stimulation (FES) to produce movement of the participant's own limb, with stimulation acting on the peripheral motor system. (Ajiboye et al., 2017, Lancet)

On this basis this node does not describe all BrainGate implementations as bidirectional cortex-recording–cortex-stimulation interfaces, nor conflate external robotic-arm movement with the participant's own muscle contraction.

## Actual validation and system performance

The following distinguishes experimental configurations and validation objects by original study. The listed studies may share participants or prior data; sample sizes must not be added across papers to yield a total of independent participants.

### 2006: Early motor-intent decoding and assistive device control

Hochberg et al. conducted a human neuro-motor prosthesis experiment in a participant with tetraplegia due to spinal cord injury. The 96-microelectrode array implanted in primary motor cortex could still record population neuronal activity that changed with attempted hand movement about 3 years after injury. The study demonstrated computer cursor operation, opening and closing of a prosthetic hand, and simple robotic-arm operation. (Hochberg et al., 2006, Nature)

This study supports that cortical activity usable for motor-intent decoding persists after long-term paralysis; a single-participant experiment cannot demonstrate clinical effectiveness in a broad population. Verification scope: journal abstract and PubMed record.

### 2012: Three-dimensional robotic-arm reach and grasp

Two participants with chronic tetraplegia controlled a robotic arm for three-dimensional reaching and grasping via neural activity recorded from motor cortex. A 96-channel microelectrode array was used; one participant, about 5 years after implant, used the system to pick up a beverage bottle and drink. (Hochberg et al., 2012, Nature)

This result demonstrates task feasibility under specific experimental settings and functional performance after long-term implantation; it does not mean participants recovered their own upper-limb movement, nor that the robotic-arm system was ready for unsupervised daily use. Verification scope: paper abstract and journal public description.

### 2017: Cursor-based character selection and functional electrical stimulation

**Cursor communication:** Pandarinath et al. validated an improved intracortical communication decoder in three participants with paralysis in BrainGate2. By the comparison metric adopted in the study, typing speed rose about 1.4–4.2 times and information throughput about 2.2–4.0 times relative to previously reported systems. (Pandarinath et al., 2017, eLife) This is a performance gain under the paper's specific comparison conditions, not a universal advantage over all BCI systems. Verification scope: PubMed abstract.

**Own-limb control:** Ajiboye et al. combined an intracortical BCI with implanted FES in one participant with chronic cervical spinal cord injury, producing neural-activity-controlled reaching and grasping of the participant's own upper limb. (Ajiboye et al., 2017, Lancet) This is a single-case proof of concept; the movement depended on the combined device and stimulation system and cannot be interpreted as repair of the damaged neural pathway. Verification scope: original paper abstract.

### 2018: Operation of an ordinary commercial tablet

Nuyujukian et al. enrolled three participants with tetraplegia in BrainGate2, feeding system output as Bluetooth mouse input into an unmodified commercial tablet through real-time cursor and click decoding. Participants performed tasks such as browsing the web, email, and chat, with two using the system for real-time communication. (Nuyujukian et al., 2018, PLoS One)

The experiment shows BCI output can be compatible with existing input interfaces of ordinary computing devices. Participants' residual motor ability and experimental conditions were not fully consistent; the study cannot prove all people with severe paralysis can achieve the same performance. Verification scope: full-text Abstract, Materials and methods, Fig. 1, and related results.

### 2021: External wireless acquisition and home operation

Simeral et al. compared wired and external wireless recording configurations in two participants with tetraplegia. Each participant used two 96-channel arrays; the study reported comparable communication performance in a screen cursor task for wireless and wired configurations, and demonstrated tablet operation. (Simeral et al., 2021, IEEE Trans Biomed Eng)

| Metric or condition | Study result |
| --- | --- |
| Raw wireless sampling | 20 kS/s per channel, 12 bit/sample |
| Wired control sampling | 30 kS/s per channel, 16 bit/sample |
| Extended home recording | T10 dual-array 24-hour recording experiment |
| Recording interruption / noise | Of 288 five-minute analysis intervals, 35 had anomalies such as missing recording or noise, involving 175 minutes of analysis intervals in total |
| Anomaly-related factors | Obstruction or interference with the wireless link during caregiving, transmitter removal, battery replacement, real-time storage problems, etc. |

Source: (Simeral et al., 2021, IEEE Trans Biomed Eng), Methods, Results section Wireless Acquisition During 24 Hours in the Home, Fig. 4, Table I.

The 175 minutes is the aggregate of five-minute analysis intervals affected by anomalies, not a claim that every second in that period lacked valid data. The 24 hours refers to the duration of the extended neural recording study, not single-charge battery life, uninterrupted recording, or continuous independent BCI control time. Cursor-task communication bit rate is also not the data rate of the radio-frequency physical link.

The study retained the percutaneous pedestal and cannot serve as validation of a fully implanted human wireless BCI. Verification scope: relevant full-text methods and results.

### 2021: Attempted handwriting to text

Willett et al. decoded characters in real time from neural activity generated by attempted handwriting in a participant with hand paralysis after spinal cord injury.

| Metric | Paper result and metric basis |
| --- | --- |
| Online typing speed | 90 characters/minute |
| Online raw accuracy | 94.1%, excluding gains from offline general automatic correction |
| Offline automatic-correction accuracy | Over 99% |

Source: (Willett et al., 2021, Nature).

The study used two microelectrode arrays in hand motor-related cortex (96 electrodes each). (Willett et al., 2021, Dryad) Online raw character accuracy and offline correction results must be kept separate; character speed also cannot be equated directly with the word speed of later speech studies. Verification scope: journal abstract, authors' accompanying data description.

### 2023: Attempted speech to text

Willett et al. used four microelectrode arrays implanted in speech-related cortex in a BrainGate2 participant unable to articulate clearly due to ALS, decoding neural activity during attempted speech.

| Metric | Study result |
| --- | --- |
| Speech decoding speed | 62 words/minute |
| 50-word vocabulary | Word error rate (WER) 9.1% |
| 125,000-word vocabulary | WER 23.8% |

Source: (Willett et al., 2023, Nature), abstract, Fig. 1 related public content, and formal paper record.

WER (word error rate) is normalized by the number of words in the reference text and includes substitution, deletion, and insertion errors. The two error rates come from different vocabulary-constraint conditions and cannot be compared apart from vocabulary size. This result belongs to a specific participant and study decoder, not a speed all ALS patients can reach. Nor can it be interpreted as accurately reading arbitrary inner speech without attempting articulation.

### 2024: Rapid calibration and high-accuracy speech communication

Card et al. used four 64-electrode arrays to build a speech neuroprosthesis in a participant (T15) with ALS and severe dysarthria. The study generated text from neural activity during attempted articulation and supported voice output. (Card et al., 2024, N Engl J Med)

| Metric | Study result and condition |
| --- | --- |
| First-day calibration data | About 30 minutes of attempted speech data |
| First-day limited-vocabulary task | 50-word vocabulary, 99.6% accuracy |
| Early result after vocabulary expansion | After additional training, 9.8% WER reported on a large-vocabulary copying task, i.e. 90.2% accuracy |
| Subsequent performance | With further training data, 97.5% accuracy maintained over 8.4 months post-implant |
| Self-paced conversational speed | About 32 words/minute |
| Personal conversational use | 248.3 cumulative hours across 72 study sessions, 22,679 sentences |

Source: (Card et al., 2024, N Engl J Med), abstract, Fig. 2 and Fig. 4 related public text.

First-day accuracy on a limited vocabulary and accuracy after vocabulary expansion are not the same condition; conversational speed and copying-task performance also should not be merged into a single metric. The cumulative personal conversational use in this paper occurred within its reported study sessions and cannot be equated directly with long-term home use without a research team present. The latter is addressed in the 2026 study.

### 2025: Real-time synthesized speech

Wairagkar et al. published an instantaneous voice-synthesis neuroprosthesis study, decoding speech-related cortical activity in an ALS participant into sound and producing speech output through a real-time synthesis pipeline. (Wairagkar et al., 2025, Nature)

The output target of the study was sound, not just text; speech quality, intelligibility, and latency must be evaluated by their dedicated metrics. This round verified the publication record and original-study public description, but did not fully re-check the statistical conditions of each latency and speech-quality experiment, so no values that were not verified item by item are entered.

### 2026: Long-term independent home use and multimodal control

Card et al. published online on 2026-06-15 a single-participant long-term use study of BrainGate2, reporting T15 communicating and operating a computer at home through improved speech and cursor decoders.

| Metric or fact | Study result |
| --- | --- |
| Population and sample | Single participant T15 with ALS, paralysis, and severe dysarthria |
| Cumulative use | Over 3,800 hours; abstract describes about 19 months of home-use period |
| Time post-implant | Fig. 1 related text reports up to 22.6 months post-implant |
| Usage frequency | Used on 444 days within a 653-day observation window |
| Applications | Family and social communication, operating a personal computer, maintaining full-time employment |
| Operating conditions | Home use without researchers present reported; after initialization, control via neural decoding and eye-tracking-assisted interface |

Source: (Card et al., 2026, Nat Med), abstract, Fig. 1 related public text, and PubMed record.

The 19-month usage period, 22.6-month time post-implant, and cumulative usage hours are different time metrics and must not be written as continuous operating duration. This implementation supports the feasibility of long-term autonomous home operation, but does not mean no caregiving, connection, initialization, or maintenance is needed, nor does it prove general benefit across the clinical population. The 2024 study and this one are a longitudinal continuation in the same participant and must not be counted as independent samples.

## Application and translation status

| Application direction | Evidence and boundaries |
| --- | --- |
| Computer and mobile-device operation | Human experiments have demonstrated cursor, click, and commercial-tablet use, plus single-case long-term independent home computer use. (Nuyujukian et al., 2018, PLoS One; Card et al., 2026, Nat Med) |
| Assistive robotic arm | Three-dimensional reaching, grasping, and drinking tasks demonstrated; not evidence of natural upper-limb motor recovery. (Hochberg et al., 2012, Nature) |
| Own-limb movement assistance | BCI combined with implanted FES can produce own upper-limb movement; the evidence described is a single-case proof of concept. (Ajiboye et al., 2017, Lancet) |
| Text communication | Cursor character selection, attempted handwriting, and attempted speech decoding have been validated in different human study configurations. (Pandarinath et al., 2017, eLife; Willett et al., 2021, Nature; Willett et al., 2023, Nature) |
| Voice communication | Text and voice output of speech neuroprostheses demonstrated, plus a direct real-time voice-synthesis study. (Card et al., 2024, N Engl J Med; Wairagkar et al., 2025, Nature) |
| Independent living and digital access | Records of long-term home communication and work use in a single participant; not yet sufficient to determine quality of life, caregiving-burden improvement, or cost-effectiveness in a general population. (Card et al., 2026, Nat Med) |

### Clinical research and regulatory boundaries

The BrainGate2 clinical trial is titled _BrainGate2: Feasibility Study of an Intracortical Neural Interface System for Persons With Tetraplegia_, registration number NCT00912041. Its goals are to obtain preliminary device safety information, verify the feasibility of assisting device control via a neural interface in people with tetraplegia, and explore speech-related function. (BrainGate, undated, Clinical Trials; UC Davis, 2026, BrainGate2 recruitment record)

As of 2026-12-07, the UC Davis recruitment page verified this round (page marked updated May 2026) shows it accepting new participants, listing study start May 2009, planned enrollment 27, and planned completion December 2038. The latter two are planned values, not actual completed counts or dates; recruitment status may change. (UC Davis, 2026, BrainGate2 recruitment record)

The Methods of the 2018 tablet study explicitly states the human study had US FDA Investigational Device Exemption (IDE) approval and related institutional ethics approval. (Nuyujukian et al., 2018, PLoS One) IDE is a research-use context and cannot be treated as marketing authorization. The BrainGate team's official pages call it an investigational system. No marketing-authorization document for a named complete BrainGate system was obtained this round, so it is not listed as an approved commercially sold product. (BrainGate, undated, Clinical Trials)

Complete historical versions of the clinical registry's original platform, real-time status of each study site, and specific regulatory documents were not obtained item by item; the dynamic statuses above are limited to the cited sources and verification dates.

## Safety, reliability, and applicability limitations

### 2023 interim human safety analysis

Rubin et al. performed an interim safety analysis of the prospective, open-label, non-randomized BrainGate feasibility study, including 14 adult participants implanted between 2004 and 2021. (Rubin et al., 2023, Neurology)

| Metric | Study result |
| --- | --- |
| Sample | 14 adults |
| Mean implant duration | 872 days |
| Cumulative safety observation | 12,203 person-days |
| Device-related adverse events (AE) | 68 events, including 6 device-related serious adverse events (SAE) |
| Most common device-related AE | Skin irritation around the percutaneous pedestal |
| Primary safety outcome | No event requiring device removal for safety reported; no intracranial infection, unexpected device adverse event, or device-related death or worsening permanent disability reported |

Source: (Rubin et al., 2023, Neurology), abstract Methods, Results, Classification of Evidence.

The pre-specified primary safety outcome focused on device-related SAEs causing device removal, death, or worsening permanent disability within the first post-implant year. The presence of 6 device-related SAEs cannot be described as no serious adverse events. Cumulative observation time also does not mean all participants were followed for the same duration. The authors classified this as Class IV evidence; a smaller, non-randomized participant group cannot adequately exclude rare or longer-term risks. These are results as of the analysis inclusion period, not adverse-event statistics for all study participants as of 2026.

### 2026 review of long-term electrode recording and motor decoding

Hahn et al. published online on 2026-11-26 an analysis of long-term microelectrode array performance in BrainGate clinical studies, covering 14 participants, 20 arrays, and 2,289 recording sessions over a 20-year research period. (Hahn et al., 2026, Nat Med)

| Metric | Analysis result |
| --- | --- |
| Mean array recording yield | 35.6% of electrodes recorded neural spiking waveforms |
| Longest recording timescale | Up to 7.3 years |
| Change in recording yield | Abstract reports a decline of about 7 percentage points over the recording period |
| Motor decoding performance | Of 14 arrays evaluated for decoding, 11 maintained meaningful motor decoding performance during participation (median dSNR > 1) |

Source: (Hahn et al., 2026, Nat Med), formal published abstract; accompanying dataset description at (Hahn et al., 2026, Dryad).

Array yield is defined as the proportion of electrodes recording spiking waveforms; it is not implanted-electrode survival, nor complete BCI system availability. dSNR is the decoding signal-to-noise ratio used in that study; this node cites only the authors' defined comparison threshold and does not convert it into a general communication accuracy. The 20 years is a cross-participant research observation span, not one array operating continuously for 20 years. The 14 arrays used for decoding evaluation have a different denominator from the 20 total arrays.

The study analyzes array recording and motor decoding in a specific historical cohort and cannot be directly extrapolated to all later speech arrays, other implant designs, or products. Verification scope is primarily the formal abstract and accompanying data description; the full statistical model, subgroups, and failure reasons await manual full-text review. It is a different analysis from the safety report by Rubin et al.; sample sizes must not be merged, nor electrode-signal performance substituted for clinical safety outcomes.

### Actual operating limitations and evidence gaps

| Issue | Available evidence and limitations |
| --- | --- |
| Percutaneous interface maintenance and infection risk | Skin irritation common in the safety analysis, no intracranial infection reported; this does not exclude later infection risk or remove the need for percutaneous interface maintenance. (Rubin et al., 2023, Neurology) |
| Signal quality and long-term change | Long-term analysis shows array recording yield and decoding performance are not consistent across all arrays. (Hahn et al., 2026, Nat Med) |
| Wireless communication and power | 24-hour home recording observed anomalies related to caregiving, obstruction, transmitter removal, battery replacement, and storage. (Simeral et al., 2021, IEEE Trans Biomed Eng) |
| Calibration and individual adaptation | Speech and movement-control studies used different data-acquisition and decoding-training schemes; single-case results from rapid calibration and long-term operation do not mean all users need no retraining. (Card et al., 2024, N Engl J Med; Card et al., 2026, Nat Med) |
| Independent-use conditions | The 2026 study supports single-case daily operation without researchers present, but systematic evidence is still lacking on full installation and maintenance needs, cross-population generalizability, and adaptation to different home environments. (Card et al., 2026, Nat Med) |
| Data protection | The tablet study's data-availability statement notes human neural data are sensitive and potentially identifiable, so not all source data can be published directly. Implementation details such as system encryption, access control, and security assessment were not uniformly verified this round. (Nuyujukian et al., 2018, PLoS One) |

These limitations include both observed problems and matters not yet verified; unreported failures should not be written as risk events that have occurred, nor treated as evidence that no risk exists.

## Version evolution and reproduction resources (as needed)

### Evolution of representative research implementations

BrainGate has no unified product-version release table verifiable this round. The following identifies different research implementations by published papers rather than creating undisclosed model numbers:

| Publication year | Implementation or evidence |
| --- | --- |
| 2006 | Early 96-electrode motor-intent decoding and device control |
| 2012 | Three-dimensional robotic-arm reaching and grasping |
| 2017 | High-performance cursor communication, combined iBCI and FES study |
| 2018 | Commercial tablet input interface |
| 2021 | External wireless recording; attempted handwriting to text (two different studies) |
| 2023 | Large-vocabulary speech decoding; independently published interim safety analysis |
| 2024 | Rapid calibration and personal conversational communication |
| 2025 | Real-time voice synthesis |
| 2026 | Long-term independent home multimodal operation; separate long-term array performance analysis of a historical cohort |

Each entry corresponds to an original study described earlier in this node; the publication year is not the device's first-use date and does not imply older configurations were uniformly replaced.

### Verifiable public reproduction entry points

| Resource | Link | Applicability boundary |
| --- | --- | --- |
| 2021 handwriting decoding data | [Dryad dataset](https://doi.org/10.5061/dryad.wh70rxwmv) | Task-specific data made public by the authors; not equivalent to all BrainGate clinical data |
| 2021 handwriting decoding code | [handwritingBCI](https://github.com/fwillett/handwritingBCI) | Offline reproduction implementation listed in the paper |
| 2023 speech decoding code | [speechBCI](https://github.com/fwillett/speechBCI) | Offline reproduction of the paper's core RNN results |
| 2025 voice-synthesis code | [brain-to-voice-2025](https://github.com/Neuroprosthetics-Lab/brain-to-voice-2025) | Neural voice-synthesis implementation listed in the paper |
| 2026 long-term array analysis data | [Dryad dataset](https://doi.org/10.5061/dryad.x0k6djj1h) | Preprocessed neural recordings and task data of a historical cohort |
| 2026 long-term array analysis code | [array-paper](https://github.com/nptl-stanford/array-paper) | Corresponds to the long-term array performance analysis, not clinical operating software |

Source: (Willett et al., 2021, Nature; Willett et al., 2021, Dryad; Willett et al., 2023, Nature; Wairagkar et al., 2025, Nature; Hahn et al., 2026, Dryad). Code and data entry points were checked via original-study public descriptions, repository records, or author-repository search results; code was not downloaded or executed, nor were results independently reproduced. Offline reproduction resources cannot directly replace the operating protocols, surgical procedures, or regulatory requirements of a human implant system.

This node prioritizes published representative evidence and does not seek to exhaust all BrainGate papers, algorithm iterations, or preprints. Preprints such as Brain2voice 2.0 in 2026 were not included as evidence of completed clinical functionality.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (BrainGate, undated, Clinical Trials) | BrainGate. Clinical Trials. | Research team official website; verified 2026-12-07 | [Official research page](https://www.braingate.org/clinical-trials/) | Formal research-institution description; web text | BrainGate2 system identity, feasibility goals, and participating institutions; not marketing authorization or an effectiveness report |
| (UC Davis, 2026, BrainGate2 recruitment record) | University of California, Davis. BrainGate2: Feasibility Study of an Intracortical Neural Interface System for Persons With Tetraplegia. | NCT00912041; page marked updated May 2026 | [UC Davis recruitment record](https://clinicaltrials.ucdavis.edu/trial/NCT00912041); [registry entry](https://clinicaltrials.gov/study/NCT00912041) | Institutional clinical recruitment record; web text | Summary, Eligibility, Details: purpose, plan, and recruitment status; complete historical versions of registry platform not verified |
| (Hochberg et al., 2006, Nature) | Hochberg LR et al. 2006. Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature 442, 164–171 | [10.1038/nature04970](https://doi.org/10.1038/nature04970); [PubMed](https://pubmed.ncbi.nlm.nih.gov/16838014/) | Original human study; abstract and journal description | Early 96 electrodes, motor cortex signals, and device control; single case |
| (Hochberg et al., 2012, Nature) | Hochberg LR et al. 2012. Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. | Nature 485, 372–375 | [10.1038/nature11076](https://doi.org/10.1038/nature11076); [PubMed](https://pubmed.ncbi.nlm.nih.gov/22596161/) | Original human study; abstract and public description | Robotic-arm control in two participants; not restoration of own-limb function |
| (Pandarinath et al., 2017, eLife) | Pandarinath C et al. 2017. High performance communication by people with paralysis using an intracortical brain-computer interface. | eLife 6, e18554 | [10.7554/eLife.18554](https://doi.org/10.7554/eLife.18554); [PubMed](https://pubmed.ncbi.nlm.nih.gov/28220753/) | Original human study; abstract | Communication performance in three participants and the paper's stated relative gains; limited comparison conditions |
| (Ajiboye et al., 2017, Lancet) | Ajiboye AB et al. 2017. Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration. | Lancet 389, 1821–1830 | [10.1016/S0140-6736(17)30601-3](https://doi.org/10.1016/S0140-6736\(17\)30601-3); [PubMed](https://pubmed.ncbi.nlm.nih.gov/28363483/) | Original human study; abstract | Single-case functional validation of combined iBCI and FES |
| (Nuyujukian et al., 2018, PLoS One) | Nuyujukian P et al. 2018. Cortical control of a tablet computer by people with paralysis. | PLoS One 13(11), e0204566 | [10.1371/journal.pone.0204566](https://doi.org/10.1371/journal.pone.0204566) | Original human study; relevant full-text sections | Abstract, Methods, Fig. 1, Data Availability: commercial tablet control, IDE, study configuration, and data limitations |
| (Simeral et al., 2021, IEEE Trans Biomed Eng) | Simeral JD et al. 2021. Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia. | IEEE Trans Biomed Eng 68(7), 2313–2325 | [10.1109/TBME.2021.3069119](https://doi.org/10.1109/TBME.2021.3069119); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | Original human study; relevant full-text sections | Methods, Results, Fig. 4, Table I: wired vs wireless acquisition, extended home recording, and anomalies |
| (Willett et al., 2021, Nature) | Willett FR et al. 2021. High-performance brain-to-text communication via handwriting. | Nature 593, 249–254 | [10.1038/s41586-021-03506-2](https://doi.org/10.1038/s41586-021-03506-2); [PubMed](https://pubmed.ncbi.nlm.nih.gov/33981047/) | Original human study; abstract and code public description | Single-case handwriting speed, online and offline accuracy |
| (Willett et al., 2021, Dryad) | Willett FR et al. 2021. Data from: High-performance brain-to-text communication via handwriting. | Dryad repository | [10.5061/dryad.wh70rxwmv](https://doi.org/10.5061/dryad.wh70rxwmv) | Authors' accompanying dataset; public description | Dual arrays, data and task description; no reproduction performed |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. 2023. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology 100(11), e1177–e1192 | [10.1212/WNL.0000000000201707](https://doi.org/10.1212/WNL.0000000000201707); [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Interim safety analysis of a prospective open-label non-randomized study; abstract | 14 participants, observation duration, AE/SAE, and Class IV evidence; not all safety data as of 2026 |
| (Willett et al., 2023, Nature) | Willett FR et al. 2023. A high-performance speech neuroprosthesis. | Nature 620, 1031–1036 | [10.1038/s41586-023-06377-x](https://doi.org/10.1038/s41586-023-06377-x); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/) | Original human study; abstract, public text excerpts, and code description | Speech cortex recording configuration, WER at different vocabularies, and speed; single case |
| (Card et al., 2024, N Engl J Med) | Card NS et al. 2024. An Accurate and Rapidly Calibrating Speech Neuroprosthesis. | N Engl J Med 391(7), 609–618 | [10.1056/NEJMoa2314132](https://doi.org/10.1056/NEJMoa2314132); [PubMed](https://pubmed.ncbi.nlm.nih.gov/39141853/); [institutional archive](https://escholarship.org/uc/item/9gw4j91v) | Original human study; abstract and journal public text excerpts | 256 electrodes, rapid calibration, accuracy at different vocabulary conditions, conversational use; single case |
| (Wairagkar et al., 2025, Nature) | Wairagkar M et al. 2025. An instantaneous voice-synthesis neuroprosthesis. | Nature 644, 145–152; published online 2025-06-12 | [10.1038/s41586-025-09127-3](https://doi.org/10.1038/s41586-025-09127-3); [PubMed](https://pubmed.ncbi.nlm.nih.gov/40506548/) | Original human study; publication record and public description | Real-time voice synthesis and code entry; latency and other metrics not fully verified |
| (Card et al., 2026, Nat Med) | Card NS et al. 2026. Long-term independent use of an intracortical brain–computer interface for speech and cursor control. | Nat Med 32(7), 2504–2510; published online 2026-06-15 | [10.1038/s41591-026-04414-6](https://doi.org/10.1038/s41591-026-04414-6); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42297978/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375540/) | Original human study; abstract and Fig. 1 related public text excerpts | T15 long-term independent home use, cumulative hours, usage days, and interface conditions; single-case longitudinal continuation |
| (Hahn et al., 2026, Nat Med) | Hahn NV, Stein E; BrainGate Consortium; Donoghue JP, Simeral JD, Hochberg LR, Willett FR. 2026. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period. | Nat Med; published online 2026-11-26, PubMed marked online ahead of print | [10.1038/s41591-026-04530-3](https://doi.org/10.1038/s41591-026-04530-3); [PubMed](https://pubmed.ncbi.nlm.nih.gov/43099185/) | Long-term retrospective analysis of clinical research data; formal abstract | 14 people, 20 arrays, 2,289 recording sessions, yield and dSNR; not an independent prospective clinical effectiveness validation |
| (Hahn et al., 2026, Dryad) | Hahn NV et al. 2026. Data from: Performance of intracortical microelectrode arrays in people with implanted brain-computer interfaces over a 20-year period. | Dryad repository | [10.5061/dryad.x0k6djj1h](https://doi.org/10.5061/dryad.x0k6djj1h); [accompanying code](https://github.com/nptl-stanford/array-paper) | Authors' accompanying data and code; public repository description | Scope of long-term array data and reproduction entry; not independently executed |
