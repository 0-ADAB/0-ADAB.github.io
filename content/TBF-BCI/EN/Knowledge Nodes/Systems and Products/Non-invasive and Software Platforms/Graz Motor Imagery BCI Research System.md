---
publish: true
type: system
title: "Graz Motor Imagery BCI Research System"
description: "A series of non-invasive brain–computer interface research prototypes developed by the Graz University of Technology team, using motor-imagery-related sensorimotor rhythms for individualized online classification, visual feedback, and assistive device control."
aliases:
  - Graz-BCI
  - Graz BCI
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# Graz Motor Imagery BCI Research System

> **One-line introduction:** Graz-BCI is a series of brain–computer interface (BCI) research prototypes developed by the team at Graz University of Technology (TU Graz). It identifies individualized oscillatory activity related to motor imagery (MI) from scalp electroencephalography (EEG), generates online control signals, and is used for visual feedback and assistive function control research. (Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng)

## Quick Understanding

The classic Graz-BCI experiment asks participants to imagine left- or right-hand movement according to on-screen prompts. The system analyzes EEG rhythm changes in the sensorimotor area and maps the classification result to the direction and length of a feedback bar on screen. After training, participants can influence the feedback result without actually completing the target limb movement. (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol; Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng)

The system recognizes predefined EEG states, not arbitrary movement intentions or natural language. The team also explored self-paced control independent of trial-by-trial prompts, and the use of motor imagery to trigger assistive devices. (Pfurtscheller et al., 2003, Neurosci Lett; Leeb et al., 2007, Comput Intell Neurosci)

## System Identity and Design Goals

- **Formal research name:** Graz Brain–Computer Interface (Graz-BCI). The Chinese title of this node is a descriptive name, not the formal model of a single commercial product.
- **Developing entity:** the medical informatics and biomedical engineering research team at Graz University of Technology, Austria; representative researchers include Gert Pfurtscheller, Christa Neuper, and others.
- **Design goals:** to establish a communication and control method based on actively modulated EEG activity, and to explore non-muscular output pathways for people with severe neuromuscular dysfunction.
- **Historical boundary:** the 2000 research summary explicitly records that multiple prototype stages existed between 1991 and 2000; 1991 cannot be directly identified as the release date of a pure motor-imagery version. (Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng, §I)
- **Node scope:** centered on the classic cued motor-imagery research prototypes, with the 2000 common spatial patterns online experiment as the main architectural example; the 1996 Graz BCI II, 1997 bilateral hand motor imagery, 2003 functional electrical stimulation, and 2007 self-paced virtual control are recorded separately. The 2008 competition data serve only as related reproduction material, not as hardware specifications of the early prototypes.

The TU Graz project archive also records an EEG brain–computer interface research project from 1995–1998, titled _EEG-basierte Gehirn-Computer-Schnittstelle_, led by Pfurtscheller; its prototype used a Windows laptop and a MATLAB/Simulink rapid-prototyping environment. (TU Graz, 1995–1998, EEG-BCI Project)

**Material boundary:** the verification date is 2026-12-07. This node records literature-supported historical systems and their related implementations; no unified product release number, complete bill of materials, or cross-era source-code snapshot was obtained. Implementations are distinguished by publication year and experimental configuration; they are not presumed to belong to the same software version or to have used the same participants.

## System Architecture and Key Components

### Signal and Processing Approach

Graz-BCI uses changes in the sensorimotor rhythm (SMR) during motor imagery. Event-related desynchronization (ERD) and event-related synchronization (ERS) describe decreases and increases, respectively, in related band power relative to baseline. The 1997 two-hand motor-imagery experiment observed contralateral central ERD and ipsilateral ERS; the most discriminative frequency components varied among individuals, lying in the 9–14 Hz and 18–26 Hz ranges. (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol)

The team evaluated band power (BP), adaptive autoregressive parameters (AAR), and common spatial patterns (CSP). Classification methods included learning vector quantization (LVQ) and linear discriminant analysis (LDA). These are alternative processing schemes, not modules necessarily executed in sequence. (Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng, §II)

### Configuration of the 2000 CSP Online Prototype

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Neural interface | 27 Ag/AgCl scalp EEG electrodes, about 2.5 cm spacing, covering the sensorimotor area; right ear reference, forehead ground | 2000 CSP experiment, Fig. 1 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| Acquisition and digitization | 128 Hz, 12 bit; 0.5–50 Hz bandpass and 50 Hz notch | Same as above, §II | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| Electrooculography | records electrooculography (EOG) to help check eye-movement effects | Same as above, §II | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| Data acquisition interface | Analog Devices RTI800a board; Simulink model takes 27 EEG channels and trigger signals as input | Same as above, Fig. 6 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| Digital processing | 8–30 Hz finite impulse response (FIR) filtering; four CSP projections; 1 s variance window, normalization, and log transform | Same as above, §III, Fig. 6 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| Decoding and output | individualized linear classification weights; continuous on-screen feedback bar | Same as above, §V, Fig. 6 | (Guger et al., 2000, IEEE Trans Rehabil Eng) |

This configuration does not mean Graz-BCI must use 27 electrodes. The 1997 two-hand motor-imagery experiment used bipolar central signals for online classification, while the 2007 self-paced control example required only a single bipolar EEG channel at a specific location. (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol; Leeb et al., 2007, Comput Intell Neurosci)

## Data and Control Flow

### Cued Online Feedback

The classic two-class experiment described in the 2000 system summary starts with a fixation cross, plays a cue tone at 2 s, and presents a left or right arrow at 3 s (lasting 1.25 s). Participants perform the corresponding hand motor imagery according to the direction. Training data are used to determine individualized features and the classifier; subsequent feedback experiments process signals online using the estimated parameters and can be retrained between sessions. (Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng, §III)

The main signal flow of the 2000 CSP example, drawn from its original paper Fig. 6; this diagram does not apply to all Graz-BCI implementations.

```mermaid
flowchart TD
    E["27-channel scalp EEG"] --> B["8–30 Hz filtering"]
    B --> C["Four CSP projections"]
    C --> V["1 s variance estimation"]
    V --> L["Normalization and log transform"]
    L --> D["Linear classifier"]
    D --> F["Visual feedback bar"]
    F --> U["Participant"]
    U --> E
    T["Prior labeled sessions"] --> M["Subject-specific CSP and weights"]
    M --> C
    M --> D
```

Diagram source: (Guger et al., 2000, IEEE Trans Rehabil Eng, Fig. 3, 6)

Let $X$ be a multichannel EEG time window and $W$ the spatial projection matrix estimated from training data. The linear projection of CSP can be written as $Z=WX$. This implementation selects four signals discriminative for the variance difference between the two classes from the projection result and generates classification features. The sign of the classification output determines the feedback-bar direction and its absolute value controls the length, rather than being a probability-calibrated confidence. (Guger et al., 2000, IEEE Trans Rehabil Eng, §IV–V)

The continuous feedback in this experiment was displayed during 4.25–8 s of each trial. The 1 s variance window describes the range of historical data covered by the feature, not a measurement of the full acquisition, computation, and display latency of the system. This round did not obtain an end-to-end measured latency for this configuration. (Guger et al., 2000, IEEE Trans Rehabil Eng, §VI)

### Self-Paced Control (Independent 2007 Configuration)

Leeb et al. used a bipolar montage 2.5 cm anterior and posterior of Cz with Fz ground, at a sampling rate of 250 Hz and acquisition bandpass 0.5–30 Hz. The real-time processing system rtsBCI ran in MATLAB 7.0.4, Simulink 6.2, and Real-Time Workshop 6.2 environments and used BioSig. (Leeb et al., 2007, Comput Intell Neurosci, §2.2)

The program computed one-second sliding log power of the 15–19 Hz signal and set a threshold from the mean $\mu$ and standard deviation $\sigma$ of about 120 s of resting recording:

$$
TH=\mu+3\sigma
$$

When power exceeded the threshold, the system entered the intended-control state; below the threshold it stopped the virtual movement; this experiment added no minimum trigger duration or refractory period. This threshold is an implementation parameter for that participant and cannot serve as a universal setting for other users. (Leeb et al., 2007, Comput Intell Neurosci, §2.2–2.4)

The feedback bar and virtual movement described above are artificial visual feedback. The 2003 functional electrical stimulation (FES) example included an actuator acting on peripheral muscle; this is not equivalent to writing information directly into brain tissue. (Pfurtscheller et al., 2003, Neurosci Lett)

## Actual Validation and System Performance

### 1. Graz BCI II and Early Two-Class Feedback (1996–1997)

The 1996 paper explicitly names Graz BCI II and reports three-class EEG pattern classification in four participants; after three training sessions, the best-case online accuracy was about 60%. This round verified only the abstract of that paper and did not supplement the full definition of the three-class tasks or the hardware configuration. (Kalcher et al., 1996, Med Biol Eng Comput)

The 1997 study had three participants, each completing 3–4 no-feedback training sessions and 7–8 feedback sessions, with 160 hand motor imageries per session. Recording used 128 Hz bipolar EEG; online classification was about 80% and did not improve further with additional sessions. Visual feedback was provided within the 1.5 s time frame described in the study; the abstract does not justify interpreting it as a strictly defined hardware latency. (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol)

The two studies differ in number of classes, training arrangement, and evaluation conditions; the 60% and 80% cannot be used to directly compute the performance gain from system iteration.

### 2. 2000 CSP Real-Time Feedback Experiment

Three right-handed males with prior BCI experience (17–26 years old) completed six to seven experimental sessions over three days. The study reports 13 feedback sessions of 160 trials each. The table below is taken from the original Table III, §VI–VII; the percentages are the optimal classification time-point errors for the corresponding sessions, not full-window average errors.

| Participant | Prior BCI sessions | First feedback session online error | Last feedback session online error | Last session offline cross-validation error |
| --- | ---: | ---: | ---: | ---: |
| g3 | 23 | 18.8% | 1.8% | 0% |
| g7 | 5 | 50% | 6.8% | 6.5% |
| i2 | 7 | 50% | 14% | 8.7% |

Source: (Guger et al., 2000, IEEE Trans Rehabil Eng)

In the initial online tests, the feedback bars of g7 and i2 stayed consistently on one side and were not effectively controlled; i2 reached 12.5% error in a middle session and later rose to 23%. The results therefore cannot be described as continuous improvement for all participants. The study also suggests electrode replacement and cross-day state changes may affect classification.

This work supports the engineering feasibility of CSP real-time processing and continuous feedback. The three days are the training period of this study, not learning time starting from zero experience; offline cross-validation also cannot replace independent online or cross-population validation. (Guger et al., 2000, IEEE Trans Rehabil Eng)

### 3. Functional Electrical Stimulation Control (2003)

A case study of a tetraplegic patient used scalp EEG to detect foot motor-imagery-related beta oscillations and controlled a surface-electrode FES device, enabling the patient to grasp a cylindrical object with the paralyzed hand. (Pfurtscheller et al., 2003, Neurosci Lett)

This round verified the PubMed abstract of the study and did not obtain stimulation parameters, training details, or erroneous-trigger statistics from the full text, so these data are not supplemented. The result supports single-case feasibility of assistive grasp, does not prove the patient recovered voluntary hand movement after leaving the device, and does not constitute population evidence of clinical efficacy.

### 4. Self-Paced Virtual Wheelchair Control (2007)

A 33-year-old participant with spinal cord injury performed a virtual street experiment after about four months of prior BCI training. The task was to start and stop virtual movement independently and remain within a specified range for at least one second to trigger interaction with a virtual character. Ten rounds of fifteen targets each were completed over two days; the successful interaction proportion was 90%, with four rounds achieving all targets. (Leeb et al., 2007, Comput Intell Neurosci, §2–3, Table 1)

This metric is a task-completion proportion, not a per-sample EEG classification accuracy, and cannot be used to compute a false-trigger rate. The real wheelchair remained stationary within a projected environment; the experiment validated forward and stop in a virtual scene, not wheelchair navigation or obstacle-avoidance safety on real roads.

## Application and Translation Status

Historical Graz-BCI research included two-class or multi-class selection, on-screen feedback, assistive grasp, and virtual-environment control. Early studies listed character selection and assistive communication as intended uses, but this node does not transcribe general cursor classification results into validated free-text communication ability. (Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng)

The functional-control evidence obtained for this node comes mainly from small-sample experiments and case reports, including the FES grasp and virtual movement described above. They demonstrate functional-substitution feasibility in specific configurations; they do not support general neurological recovery, long-term independent use ability, or real-road traffic safety. (Pfurtscheller et al., 2003, Neurosci Lett; Leeb et al., 2007, Comput Intell Neurosci)

**Translation boundary:** the research-prototype series is not equivalent to a single medical device on sale. This round did not verify version mapping, regulatory authorization, or post-market surveillance of any designated commercial derivative relative to the Graz-BCI prototypes, and therefore makes no judgment about commercial sale or medical-device market access.

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence-based limitations and applicability boundaries |
| --- | --- |
| Individualization and training | Responsive frequency bands and optimal classification features vary among individuals; early training results cannot be transferred directly to new users. (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol) |
| Cross-session reliability | Electrode-position changes, cross-day state changes, and classification bias may affect online performance; updating the model does not necessarily improve it continuously. (Guger et al., 2000, IEEE Trans Rehabil Eng) |
| No-intention state | Self-paced control requires distinguishing rest from active control; virtual task completion rate is insufficient to determine the real false-trigger rate. (Leeb et al., 2007, Comput Intell Neurosci) |
| Human motor output | A single successful FES grasp does not prove applicability to all injury levels or all patients. (Pfurtscheller et al., 2003, Neurosci Lett) |
| Real-environment transfer | Virtual movement does not verify mechanical safety of real actuators or reliability in complex environments. (Leeb et al., 2007, Comput Intell Neurosci) |

For human connection, electrical stimulation, mechanical actuators, and neural data storage, electrical safety, consequences of malfunction, stopping mechanisms, data permissions, and privacy should be assessed for the actual integrated system. The above are application-engineering and safety-assessment requirements, not observed Graz-BCI-specific adverse events.

This round did not verify complete long-term adverse-event records, clinical-grade fail-safe testing, cybersecurity audits, or system certification. The absence of records cannot serve as evidence that the system is risk-free.

## Version Evolution and Reproduction Materials

### Relationship of Public Competition Data to the Historical System

The Graz team provided data sets 2a and 2b for the fourth BCI Competition (BCI Competition IV) in 2008. These data support offline algorithm reproduction and comparison. Part of 2b was recorded during online feedback, but classifying the data afterward is still offline evaluation. The competition organizers also explicitly noted that a competition cannot validate all performance of a complete BCI system. (BCI Competition IV, 2008, Competition Website)

| Item | Data set 2a (Graz data set A) | Data set 2b (Graz data set B) |
| --- | --- | --- |
| Participants | 9 | 9 |
| Task | left hand, right hand, feet, tongue motor imagery | left hand, right hand motor imagery |
| EEG | 22 channels | 3 bipolar channels |
| EOG | 3 channels | 3 channels |
| Sampling rate | 250 Hz | 250 Hz |
| Sessions | two sessions on different dates | five sessions |
| Feedback | no feedback | first two without feedback, last three smiley-face feedback |
| Original competition split | one training, one evaluation | first three training, last two evaluation |
| Source | (Brunner et al., 2008, Graz Data Set A) | (Leeb et al., 2008, Graz Data Set B) |

2a has 288 trials per session, with the cue arrow appearing at trial 2 s and motor imagery lasting until 6 s. The original competition specified EOG for artifact processing rather than classification. The original documentation notes that the EOG calibration record of A04T was shortened due to a technical problem. (Brunner et al., 2008, Graz Data Set A, pp. 1–3)

The original 2b documentation lists that B0102T and B0504E lack separate calibration records for estimating eye-movement effects. The smiley-face feedback in the last three sessions updates position and expression according to the classification output. These features should be preserved in reproduction; 2a and 2b cannot be treated as the same acquisition protocol. (Leeb et al., 2008, Graz Data Set B, pp. 1–4)

### Reproduction Entry Points

- [2000 Graz-BCI system summary](https://doi.org/10.1109/86.847821): historical prototypes, features, and feedback schemes.
- [2000 CSP online experiment](https://doi.org/10.1109/86.895947): electrode layout, real-time processing model, and classification results.
- [2007 self-paced control full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2272302/): a specific single-channel implementation and virtual control task.
- [BCI Competition IV official entry](https://bbci.de/competition/iv/): data descriptions, download conditions, and competition results.
- [Graz 2a original description](https://bbci.de/competition/iv/desc_2a.pdf); [Graz 2b original description](https://bbci.de/competition/iv/desc_2b.pdf): acquisition layout, timing, GDF files, and event coding.

For reproduction, it is recommended to record electrode layout, reference scheme, sampling rate, frequency band, filter, feature window, source of classification-weight training, session split, feedback conditions, and evaluation metrics separately for each selected study. This round did not actually download competition raw data, run legacy real-time software, or reproduce experiments; complete software source code of the historical systems and participant-specific classification weights were not obtained.

## References

Material verification date: 2026-12-07. The support scope is described below according to the abstracts, full-text papers, or original technical material actually obtained. Different experiments are not automatically treated as independent repeated validation; whether participants overlapped across studies was not confirmed.

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Pfurtscheller et al., 2000, IEEE Trans Rehabil Eng) | Pfurtscheller G, Neuper C, Guger C, Harkam W, Ramoser H, Schlögl A, Obermaier B, Pregenzer M. Current Trends in Graz [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Research | IEEE Transactions on Rehabilitation Engineering, 8(2), 216–219, 2000 | [DOI](https://doi.org/10.1109/86.847821); [full-text copy](https://www.cs.hmc.edu/~keller/eeg/Pfurtscheller.pdf) | Developer team research summary; full text and first-figure page verified | §I–III; historical identity, algorithms, and cued flow; not equivalent to an independent performance trial |
| (TU Graz, 1995–1998, EEG-BCI Project) | Graz University of Technology. EEG-basierte Gehirn-Computer-Schnittstelle | Official project archive, project period 1995–1998; page does not mark an exact publication date | [Project archive](https://online.tugraz.at/tug_online/pl/ui/%24ctx%3Blang%3Den/fdb_detail.ansicht?cvfanr=F201\&cvorgnr=14250\&sprache=1) | Original institutional project record | Project identity, leader, operating environment; project period is not a software release number |
| (Kalcher et al., 1996, Med Biol Eng Comput) | Kalcher J, Flotzinger D, Neuper C, Gölly S, Pfurtscheller G. Graz brain-computer interface II: towards communication between humans and computers based on online classification of three different EEG patterns | Medical & Biological Engineering & Computing, 34(5), 382–388, 1996 | [DOI](https://doi.org/10.1007/BF02520010); [PubMed](https://pubmed.ncbi.nlm.nih.gov/8945865/) | Original system paper; abstract | Graz BCI II name and early three-class online results; full-text configuration not verified |
| (Pfurtscheller et al., 1997, Electroencephalogr Clin Neurophysiol) | Pfurtscheller G, Neuper C, Flotzinger D, Pregenzer M. EEG-based discrimination between imagination of right and left hand movement | [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] and Clinical Neurophysiology, 103(6), 642–651, 1997 | [DOI](https://doi.org/10.1016/S0013-4694\(97\)00080-1); [PubMed](https://pubmed.ncbi.nlm.nih.gov/9546492/) | Original human study; abstract | Two-hand MI, frequency bands, sessions, ERD/ERS, and online accuracy; parameters not verified in full text are not supplemented |
| (Guger et al., 2000, IEEE Trans Rehabil Eng) | Guger C, Ramoser H, Pfurtscheller G. Real-Time EEG Analysis with Subject-Specific Spatial Patterns for a [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] | IEEE Transactions on Rehabilitation Engineering, 8(4), 447–456, 2000 | [DOI](https://doi.org/10.1109/86.895947); [full-text copy](https://www.cs.hmc.edu/~keller/eeg/GugerRamoser.pdf) | Original online human experiment; full text and key figures/tables verified | §II–VII, Fig. 1, 3, 6, Table III; specific configuration, initial failure, and final error rates; small sample, prior training |
| (Pfurtscheller et al., 2003, Neurosci Lett) | Pfurtscheller G, Müller GR, Pfurtscheller J, Gerner HJ, Rupp R. 'Thought'—control of functional electrical stimulation to restore hand grasp in a patient with tetraplegia | Neuroscience Letters, 351(1), 33–36, 2003 | [DOI](https://doi.org/10.1016/S0304-3940\(03\)00947-9); [PubMed](https://pubmed.ncbi.nlm.nih.gov/14550907/) | Original case report; abstract | Foot MI, surface FES, and actual grasp; specific stimulation parameters not verified, does not prove long-term efficacy |
| (Leeb et al., 2007, Comput Intell Neurosci) | Leeb R, Friedman D, Müller-Putz GR, Scherer R, Slater M, Pfurtscheller G. Self-Paced (Asynchronous) BCI Control of a Wheelchair in Virtual Environments: A Case Study with a Tetraplegic | Computational Intelligence and Neuroscience, 2007, 79642 | [DOI](https://doi.org/10.1155/2007/79642); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2272302/) | Original case study; relevant sections of public full text | §2–3, Fig. 3, Table 1; self-paced control parameters and task results; not a real-road test |
| (BCI Competition IV, 2008, Competition Website) | BCI Competition IV organizers. BCI Competition IV | Official 2008 competition web page | [Official site](https://bbci.de/competition/iv/) | Original competition description | Competition goals, data providers, and full-system validation limits |
| (Brunner et al., 2008, Graz Data Set A) | Brunner C, Leeb R, Müller-Putz GR, Schlögl A, Pfurtscheller G. BCI Competition 2008 – Graz data set A | Official competition data description, 2008 | [Original PDF](https://bbci.de/competition/iv/desc_2a.pdf) | Data-provider technical documentation; pp. 1–3 and first-page figure verified | 2a acquisition, task, sessions, and data limitations; not an online-control performance report |
| (Leeb et al., 2008, Graz Data Set B) | Leeb R, Brunner C, Müller-Putz GR, Schlögl A, Pfurtscheller G. BCI Competition 2008 – Graz data set B | Official competition data description, 2008 | [Original PDF](https://bbci.de/competition/iv/desc_2b.pdf) | Data-provider technical documentation; pp. 1–4 and first-page figure verified | 2b feedback, acquisition configuration, and missing records; offline competition scores are not treated as online system performance |
