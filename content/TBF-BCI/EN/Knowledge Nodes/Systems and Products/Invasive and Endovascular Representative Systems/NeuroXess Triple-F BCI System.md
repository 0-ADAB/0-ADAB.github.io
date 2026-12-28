---
publish: true
aliases:
  - Triple-F BCI
  - NeuroXess Triple-F
  - 三全脑机接口系统
  - 脑虎科技三全脑机接口
title: NeuroXess Triple-F BCI System
description: NeuroXess's fully-implanted, fully-wireless subdural ECoG system, covering chest-mounted independent power and telemetry modules, motor decoding, hand function substitution, peripheral functional electrical stimulation, intelligent environment interaction, and registered clinical evidence, with early Chinese speech decoding research configurations distinguished.
created: 2026-12-19T06:26:15.390Z
---

# NeuroXess Triple-F BCI System

> **One-sentence introduction:** Triple-F is a fully-implanted, fully-wireless subdural electrocorticography (ECoG) brain-computer interface developed by NeuroXess Technology (Shanghai) Co., Ltd., using a separate architecture of flexible brain electrodes and subcutaneous chest power and communication components, decoding motor intention to control external devices, and conducting multi-center medical device registration clinical studies targeting hand motor function substitution. (NeuroXess, 2026, registration clinical; NeuroXess, 2026, special review)

## Quick Understanding

The three Fs in Triple-F stand for Fully-implanted, Fully-wireless, and Fully-functional. Its implanted side includes recording, processing, wireless communication, a rechargeable battery, and wireless power transfer functions. The flexible recording electrodes lie on the cerebral cortex surface beneath the dura mater and do not use a microneedle recording route that penetrates brain tissue; the battery and main communication electronics are located subcutaneously in the chest. Users still require external receiving and interactive computing devices and corresponding actuators. (NeuroXess, n.d., clinical medicine; NeuroXess, 2026, FES)

The system's research uses include digital device control and assisting the user's own hand movements with a pneumatic glove or peripheral functional electrical stimulation (FES). Follow-up research also integrated eye tracking, smart glasses, artificial intelligence, and robots for environment interaction. Different external actuators and levels of assistive automation need to be evaluated separately.

"Triple-F" is the developer's naming of its system-integration capability and does not mean that all motor, speech, and sensory functions have been restored or clinically approved. Being subdural and non-penetrating of brain tissue also does not mean non-invasive or free of surgical risk.

## System Identity and Design Goals

| Item | Verified content |
| --- | --- |
| Development entity | NeuroXess Technology (Shanghai) Co., Ltd. (NeuroXess) |
| System name | Fully-implanted, fully-wireless, fully-functional BCI system (Triple-F) |
| Registered study device name | Implanted BCI hand motor function substitution system |
| Neural interface | Flexible subdural cortical surface ECoG |
| Main study population | Patients with tetraplegia due to cervical spinal cord injury |
| Main registration study | NCT07720882 |
| Clinical lead institution | Huashan Hospital Affiliated to Fudan University |
| Scope of this node | Long-term implantation studies from late 2025 to 2026, registration clinical studies, and directly related external actuator systems; early short-term ECoG studies only as technical background |
| Data verification date | 2026-12-08 |

Source: (NeuroXess, 2026, registration clinical; NeuroXess, 2026, special review; OpenTrials, 2026, NCT07720882).

### Object Boundaries

- Triple-F is a named fully-implanted wireless system; early high-throughput flexible cortical electrodes and intraoperative or epilepsy-monitoring acquisition systems do not automatically belong to this configuration.
- XessOS is the developer's external BCI interaction software; XessKey (Sui Xin Kong) is a cross-device connection accessory, not an implanted device.
- The pneumatic glove is an actuator accompanying the current registration study; FES, robotic arms, wheelchairs, smart glasses, and home robots are different exploratory combinations and cannot all be regarded as approved functions of the same registered product.
- The main subjects of the 2025 formal Chinese syllable decoding paper were epilepsy-monitoring patients capable of vocalization, using 256-channel micro-ECoG recordings. This evidence does not prove that Triple-F has completed clinical validation of long-term implanted speech substitution.
- NeuroXess also develops other flexible neural interfaces and research products; this node does not attribute all of its clinical study case counts to Triple-F implantations.

Source: (NeuroXess, 2026, Spring Festival application; NeuroXess, 2026, FES; NeuroXess, 2026, registration clinical; Real-time decoding, 2025, Sci Adv).

Unlike the epidural configurations of NEO, Beinao-1, and WIMAGINE, this system's electrodes lie beneath the dura mater. Compared with Utrecht BCI, both have a chest-implanted electronics unit and brain-surface recording, but the specific electrodes, communication modes, software, and target tasks differ. Without direct comparative studies, one cannot assert that any of these configurations has a uniform safety or performance advantage.

## System Architecture and Key Components

### Implanted Module

| Module or specification | Public configuration | Applicability conditions and boundaries |
| --- | --- | --- |
| Recording electrodes | Flexible cortical surface electrodes | Subdural, non-penetrating of brain tissue |
| Recording target | Motor cortex-related areas | Hand movement and FES studies |
| Brain and chest components | Separate implantation architecture | Complete engineering diagram of internal interconnection not obtained |
| Power supply | Implanted rechargeable battery | Subcutaneous chest |
| Wireless communication | Chest-implanted communication unit | No long-term percutaneous connection port |
| Charging | Transcutaneous wireless charging | Battery capacity, charging duration, and endurance details not obtained |
| Implantation surgery | Developer says it draws on deep brain stimulation (DBS) implantation procedures | Does not mean electrodes are in deep brain regions, nor that risks are the same as DBS |
| Thermal management | Keeps main heat-generating electronics and battery away from the brain | Design strategy; lacks complete human temperature-rise and long-term thermal safety data |

Source: (NeuroXess, n.d., clinical medicine; NeuroXess, 2026, FES; NeuroXess, 2026, special review).

The value of the separate structure is arranging the main power and communication components in the chest, avoiding concentrating all electronics inside the skull; this is an engineering approach to reduce specific thermal risks and cannot directly prove that brain and chest tissues are free of temperature-rise risk. Internal interconnection also introduces potential wire and connection reliability issues, which must be evaluated by product testing and clinical follow-up.

This round did not obtain the formal device technical requirements of the Triple-F registration-study version, physical electrode count and effective channel count, contact-point material and dimensions, arrangement and spacing, reference electrode definition, sampling rate, ADC bit depth, analog front-end bandwidth, wireless protocol, throughput, or complete battery and packaging specifications. The 256-channel configuration of the 2025 early speech study cannot be directly used to fill in the above parameters. General descriptions of the manufacturer's flexible-material platform are not material evidence for the specific registered-version array.

### External Modules

| Module | Function | Corresponding study |
| --- | --- | --- |
| Reception and decoding | Obtain implanted-side data, estimate motor intention | Long-term implantation motor studies |
| XessOS | Provide digital interaction and peripheral coordination | 2026 application disclosure |
| XessKey | Plug-in cross-device connection | Disclosed February 2026 |
| Pneumatic glove | Assist user's own hand grasp | Registration study |
| FES | Stimulate peripheral motor units to assist muscle contraction | Second exploratory study in 2026 |
| Smart wheelchair and robots | Mobility and object manipulation | Early and subsequent scenario demonstrations |
| AI and visual perception | Recognize environmental objects, generate plans, and assist execution | September–November 2026 scenario studies |

Source: (NeuroXess, 2026, Spring Festival application; NeuroXess, 2026, FES; OpenTrials, 2026, NCT07720882; Xinhua Finance, 2026, home interaction; NeuroXess, 2026, SimLife).

Accessory models, external computing platform, degrees of freedom of control, actuator controllers, and safety shutdown mechanisms are not fully disclosed. The ability to trigger robot actions cannot be interpreted as independently and continuously decoding all robot joints.

## Data and Control Flow

### Motor Decoding and Functional Substitution

```mermaid
flowchart TD
    A["Volitional motor intention"] --> B["Subdural ECoG electrodes"]
    B --> C["Implanted acquisition system"]
    C --> D["Chest telemetry and power module"]
    P["External wireless charger"] -.-> D
    D --> E["External receiver and decoder"]
    E --> F["Digital interaction"]
    E --> G["Pneumatic glove controller"]
    E --> H["Peripheral FES controller"]
    G --> I["Assisted hand movement"]
    H --> I
    F --> J["Visual feedback"]
    I --> K["Available natural sensory feedback"]
    J --> A
    K --> A
```

Organized based on developer announcements and clinical registration, a functional-level schematic, not an actual circuit diagram. The pneumatic glove and FES branches correspond to different study configurations; the figure does not claim all functions are enabled simultaneously in the registration clinical study. (NeuroXess, 2026, FES; OpenTrials, 2026, NCT07720882).

The system reads movement-related ECoG activity and decodes it into device commands; in the pneumatic glove implementation, the actuator provides mechanical assistance, and in the FES implementation, it stimulates peripheral muscles or structures related to motor nerves to produce assisted movements. The latter's control target is the patient's own limb, but this does not mean the spinal cord injury has been repaired.

Peripheral FES is a closed loop from brain-activity reading to peripheral execution, distinct from the Pittsburgh bidirectional BCI's somatosensory cortex microstimulation, and also distinct from the lumbosacral epidural electrical stimulation of Lorach et al.'s brain-spine interface. The artificial assisted movements described in the original study may produce visual and residual natural sensory feedback; there is no evidence that Triple-F has direct cortical sensory writing capability.

The complete neural features, classifier, model training duration, recalibration algorithm, output thresholds, false-movement suppression, and fault-recovery strategies of the registered version were not obtained. The LSTM network of the early Chinese decoding paper is not regarded as the established decoder of the motor product.

### Intelligent Environment Interaction

```mermaid
flowchart LR
    A["BCI intention and confirmation"] --> C["XessOS coordination"]
    B["Gaze and visual object recognition"] --> C
    C --> D["AI planning or device selection"]
    D --> E["Smart-home devices or robots"]
    E --> F["Task feedback"]
    F --> A
```

The September 2026 study disclosed a combination in which smart glasses recognize environmental objects, the BCI expresses and confirms intention, and an external system coordinates devices. (Xinhua Finance, 2026, home interaction)

Here neural decoding is only one input in the complete human-machine interaction chain. Visual object recognition, AI generation, path planning, and robot execution may all provide additional capabilities. Therefore the overall task success rate cannot be interpreted as pure neural classifier accuracy. This approach does not mean the device can directly reconstruct images the user sees from brain signals, or arbitrary thoughts.

## Actual Validation and System Performance

### Evidence Hierarchy

This round obtained developer technical and human-progress announcements, reprints of registration-study records, the formal speech-decoding original paper abstract and main-text search excerpts. Long-term implanted Triple-F performance relies mainly on developer-published data; complete peer-reviewed registration clinical results and raw safety statistics were not obtained. The following marks different configurations and study stages separately.

### 2025: Early Chinese micro-ECoG decoding study (not Triple-F long-term implantation evidence)

The formal paper _Real-time decoding of full-spectrum Chinese using brain-computer interface_ was published November 5, 2025, with issue date November 7. The main subject was a 43-year-old female undergoing pre-surgical monitoring for epilepsy, able to perform vocal reading tasks, using 256-channel micro-ECoG recording. Data from another epilepsy patient was used for related method validation. (Real-time decoding, 2025, Sci Adv)

The study estimated Chinese syllables and tones separately, then used a dictionary and language model to form Chinese characters and sentences. This design reflects the structural features of a tonal language and cannot be compared with English phoneme decoding using the same task metric.

| Technical stage | Study configuration |
| --- | --- |
| Neural recording | 256-channel micro-ECoG |
| Features | 70–170 Hz high-gamma activity |
| Syllable set | Filtered from initial 418 items to 394, based on participant familiarity |
| Offline model | 1000 ms neural feature segments centered on vocal onset |
| Decoding architecture | Parallel four-layer LSTM networks estimating syllables and tones separately |
| Real-time sentence task | 2–11 character sentences, read with deliberate pauses by word or character |
| Language model | Contextual constraints and rescoring of candidate Chinese character sequences |

Source: (Real-time decoding, 2025, Sci Adv), abstract, Fig. 3, and Methods search excerpts; (Shanghai Institute of Microsystem and Information Technology, CAS, 2025, Chinese speech study).

| Metric | Result | Interpretation |
| --- | --- | --- |
| 394-syllable recognition | Median 71.2%, 99% CI 70.1–72.2% | Offline pure neural decoding of single-character reading |
| Four-tone recognition | Median 69.1%, 99% CI 66.0–71.6% | Chance level 25% |
| Real-time direct neural character accuracy | 61.5%, 99% CI 50.0–73.1% | Sentence reading task |
| Pure neural communication rate | 56.7 characters/min, 99% CI 56.5–56.8 | Real-time evaluation in same study |
| Rate after adding language model | 49.7 characters/min, 99% CI 49.5–49.7 | Original paper value |
| Robotic-arm voice-command character accuracy | 78.3% | Proof of concept |
| Robotic-arm full-command accuracy | 54.0% | 1–3 character commands had to match completely |
| Digital-avatar character accuracy | 76.9% | Proof of concept |
| Large-language-model interaction character accuracy | 65.4% | Proof of concept |

Source: (Real-time decoding, 2025, Sci Adv), abstract and main-text search excerpts.

The paper explicitly states 71.2% is a median corresponding to offline single-syllable classification, while the institutional introduction sometimes writes it as average accuracy. This node follows the original paper's statistical naming. The institution also disclosed nine days of training, 65 ms single-syllable decoding latency, and 49.6 characters/min sentence rate; the rate differs slightly from the original paper's 49.7, and this node retains the original paper's value. The 65 ms cannot be regarded as the latency from vocal-intention generation to final full-sentence output; the paper's real-time onset detection has an additional fixed 210 ms latency, belonging to a different stage. (Shanghai Institute of Microsystem and Information Technology, CAS, 2025, Chinese speech study; Real-time decoding, 2025, Sci Adv)

Robotic-arm commands were triggered through speech decoding, and their character accuracy cannot replace continuous motor-control performance. The experiment used real vocalization and corresponding audio annotations to establish supervision signals, which differs importantly from long-term independent use by individuals with severe anarthria. The 394-item syllable coverage is also not a complete validation of all Chinese characters, tone combinations, or arbitrary open-ended expression.

This round's direct PMC access was limited by browser verification, so journal abstract and main-text search excerpts were used for checking; supplementary materials, post-language-model full accuracy, signal-quality data, and adverse-event reports were not checked item by item. The specific electrode and hardware version mapping between the paper and the subsequent long-term implanted system has not been obtained.

### Late 2025–2026: First long-term implantation and digital interaction

The developer states the first Triple-F clinical implantation was completed in late 2025. A February 12, 2026 announcement described the first participant with high-level paraplegia performing shopping, digital painting, and social operations via external tablet and phone, and introduced the XessKey cross-device connection component. (NeuroXess, 2026, Spring Festival application; NeuroXess, 2026, FES)

A July 2026 developer announcement reported a 28-year-old participant in Shanghai with C3 high cervical spinal cord injury and tetraplegia, more than six months post-operation, including web browsing, gaming, wheelchair operation, and single-finger movements with an exoskeleton glove, and reported decoding accuracy of 96.1%. (NeuroXess, 2026, special review)

The 96.1% lacks a complete task name, category definition, number of trials, whether model assistance was used, false-trigger rate, and statistical interval, so it can only be retained as a phased metric reported by the developer. It is not identified as free-cursor hit rate, success rate of all daily operations, or registration-study response rate. Digital painting also differs from the user holding a pen to complete physical drawing.

This round did not obtain long-term daily-use logs, degree of home-use assistance, power-on time, recalibration frequency, continuous-operation failures, and discontinuation records; one cannot infer from specific life demonstrations that all subjects have obtained long-term unattended independent use capability.

### April 2026: Second case and BCI-FES

An April 23, 2026 English developer announcement reported a 29-year-old participant with high cervical spinal cord injury who, about one month after implantation, performed feeding, pen-holding writing, and drawing tasks via brain-controlled peripheral stimulation and a hand-assist device. The developer states FES converts motor intention into coordinated peripheral muscle movements, and reported latency from neural acquisition, decoding, wireless command, to FES-mediated muscle activation of less than 50 ms. (NeuroXess, 2026, FES)

| Item | Evidence boundary |
| --- | --- |
| Hand function | Demonstrations of assisted feeding, grasp, and pen-holding with devices |
| FES and glove | The announcement contains descriptions of two types of assistance; the actual device combination used per task and comparisons not obtained |
| Less than 50 ms | Developer's link-latency report; measurement method, distribution, and EMG onset definition not obtained |
| Self-function recovery | Independent clinical scales with stimulation and glove off not obtained |
| Safety | Complete adverse-event table, muscle fatigue, and stimulation-tolerance statistics not obtained |

The July announcement also described a 26-year-old participant in Nanchang with C4 injury, at four-month follow-up decoding accuracy of 91.2%, and reported feeding, drawing, and writing with the glove and FES. (NeuroXess, 2026, special review)

The 29-year-old in the April announcement and the 26-year-old in the July announcement have differing case descriptions. The two tasks are similar, but there is no complete anonymous subject-ID mapping, so they are not directly identified as the same case, nor is an additional independent subject count added. The 91.2% also lacks evaluation denominator and conditions, and is not strictly performance-ranked against the Shanghai case's 96.1%.

### June 2026: Cross-city brain-controlled chess

The developer reported that two tetraplegic participants in Shanghai and Nanchang completed an approximately 800-km cross-city Chinese chess interaction. The Shanghai participant manipulated a virtual chessboard, with a remote robot placing pieces; the Nanchang participant used a brain-controlled glove to manipulate physical pieces. (NeuroXess, 2026, cross-city chess match)

This demonstration verified the collaborative feasibility of digital commands, network transmission, and external execution systems; it is not brain signals directly transmitted across cities into another person's brain, nor a brain-to-brain interface. The 800 km is the participants' geographic distance, not the implant's wireless telemetry coverage. Complete statistics on network end-to-end latency, operation failure rate, and presence of external assistance were not obtained.

### July 2026: System performance disclosed at registration-clinical launch

| Metric | Reported value | Evidence boundary |
| --- | --- | --- |
| Brain-controlled cursor decoding | 5.2 BPS | Task, calculation formula, peak or average interpretation, and sample distribution not obtained |
| Full-link latency | Less than 50 ms | Announcement did not provide complete engineering measurement protocol |
| Implantation method | Separate architecture, wireless charging | Structural description, not equal to all long-term risks validated |

Source: (NeuroXess, 2026, registration clinical).

BPS (bits/s) describes the information-transfer capability of a specific interaction task and is not equal to wireless data-link throughput. Different grids, target sizes, click-error penalties, task duration, and automation assistance affect comparison. Performance ranking against Neuralink, BrainGate, Connexus, or other systems cannot be based solely on 5.2 BPS.

### September–November 2026: AI and multi-device continuous tasks

On September 30, the developer disclosed that participants collaborated with AI and tools such as 3D printing through BCI to design personalized objects. On October 1, Xinhua Finance further explained that eye tracking and smart glasses participated in object recognition, BCI was used to express and confirm control intention, and XessOS handled peripheral coordination. (NeuroXess, 2026, AI interaction; Xinhua Finance, 2026, home interaction)

On November 16, the developer disclosed the SimLife simulated-life training ground, covering travel, home, social, and work scenarios:

| Metric | Developer report | Limitation |
| --- | --- | --- |
| Intention recognition during multi-device switching | Near 100% | No clear trial denominator, task categories, or false-trigger statistics |
| Glove grasping small objects | Success rate over 95% | Object distribution, number of trials, and assistance conditions not obtained |
| Continuous multi-step tasks | 84% success rate for a single complete flow | Involves leaving room, obstacle avoidance, and movement; not neural accuracy per action |
| New-task learning | Average training time reduced from 10.5 hours to 2 hours | Sample size, randomized control, and comparison protocol not obtained |

Source: (NeuroXess, 2026, SimLife).

The training ground includes eye-tracking recognition, environmental sensing, robots, and AI coordination, and is not a pure BCI single-input system. Scenario simulation also differs from long-term natural home or community use. The claims of accommodating 20 people simultaneously and an expected ~18,000 hours of data collected per year are capacity and planning figures, not completed clinical data volumes.

The official website also lists real-time Chinese accuracy of 94.7% and 112 characters/min, but this round did not obtain the corresponding original paper, subject identity, hardware version, and scoring definition, so they are not included in Triple-F's validated clinical performance table. (NeuroXess, n.d., official website)

## Applications and Translation Status

| Application direction | Current evidence |
| --- | --- |
| Computer, phone, and tablet operation | Functional disclosure from long-term implanted cases |
| Hand grasp function substitution | Multi-center registration study in progress; formal results not yet obtained |
| Peripheral stimulation assistance of the user's own limb | BCI-FES exploratory case disclosure |
| Wheelchair and mobility devices | Specific task demonstrations; shared control and safety pending verification |
| AI, smart home, and robots | Multi-module joint scenario exploration |
| Chinese communication | Early micro-ECoG formal study; not equal to Triple-F registered indication scope |
| Own neural function recovery | No sufficient controls and post-device-off clinical results verified this round |

### NCT07720882 Registration Study

| Item | Public registration information |
| --- | --- |
| Registration number | NCT07720882 |
| Sponsor | NeuroXess Technology (Shanghai) Co., Ltd. |
| Study design | Prospective, multi-center, single-group target-value clinical study |
| Estimated enrollment | 32 participants |
| Enrollment age | 18–65 years |
| Injury range | C2–C6 cervical spinal cord injury, AIS A–C |
| Injury duration | At least 12 months, stable for at least 6 months after standardized treatment |
| Residual function | Target hand severely impaired, while preserving specified partial upper-limb activity |
| Study intervention | System implantation and standardized brain-control training, including pneumatic glove |
| Follow-up | 1, 2, 3, and 6 months post-operation |
| First registration published | 2026-07-22 |
| Estimated primary endpoint and study completion | 2027 |

Source: (OpenTrials, 2026, NCT07720882; Eichor, 2026, NCT07720882).

32 is a registration estimate, not the actual number of implants or follow-ups completed. Direct access to ClinicalTrials.gov encountered browser verification, so a reprint noting the original registration date was used to verify the design. The recruiting status in the reprint cannot be identified as the instant status on the verification date.

#### Primary and Secondary Endpoints

The primary endpoint is the BCI-assisted ARAT (Action Research Arm Test) response rate at 3 months post-operation. The evaluation object is the proportion of participants reaching the preset minimal clinically important difference (MCID), calculated as the assisted-state ARAT score at 3 months post-operation minus the no-assistance baseline score at screening.

| Secondary evaluation | Interpretation |
| --- | --- |
| Assisted ARAT | 2, 3, and 6 months post-operation, 19 items for one arm, 0–57 points |
| Unassisted ARAT | Baseline and 3 and 6 months post-operation |
| Five hand-task completion rates | Baseline and 2, 3, and 6 months post-operation |
| Six-direction target-selection success rate | 3 and 6 months post-operation |
| Barthel Index | Activities of daily living, 0–100 points |
| ISNCSCI | Neurological motor and sensory assessment of spinal cord injury |
| Device reliability | Effective channel count and impedance changes; registration defines impedance not exceeding 1 MΩ as the effective-channel condition |
| Operational performance | Investigator ratings of signal, response speed, glove output, and ease of use |
| Subjective evaluation | Use satisfaction at 3 and 6 months post-operation |

Source: (OpenTrials, 2026, NCT07720882), public registration endpoint fields.

The specific MCID value, preset target response rate, hypothesis testing and confidence-interval calculation, missing-data handling, and complete safety endpoints were not obtained. Meeting the impedance criterion only indicates the electrical validity defined by the study, not that every channel has sufficient decodable neural information. Assisted ARAT and unassisted ARAT must be interpreted separately: the former measures device-provided functional substitution, the latter can be used to explore changes in own function.

A single-group target-value design can evaluate clinical performance against a preset target, but it is not a randomized controlled trial and cannot fully separate concurrent training and other factors. Actual primary-endpoint response rate, overall efficacy, or complete AE/SAE results were not obtained.

### Regulation and Industrial Translation

| Time | Event | Boundary |
| --- | --- | --- |
| Late 2025 | First long-term implantation disclosed | Investigational use |
| 2026-07-07 | Huashan Hospital launched GCP registration clinical | Not marketing approval |
| July 2026 | Developer disclosed passing public notice and entering innovative medical device special review procedure | Special review is not a medical device registration certificate |
| 2026-10-28 | Developer disclosed financing and registration-clinical progress | Commercial financing is not marketing authorization |
| November 2026 | SimLife scenario-validation announcement | Exploratory functional study |

Source: (NeuroXess, 2026, registration clinical; NeuroXess, 2026, special review; NeuroXess, 2026, October progress; NeuroXess, 2026, SimLife).

The July announcement mentioned 15 tertiary Grade-A hospitals jointly conducting the registration study; the October announcement said collaborating hospitals were close to 20. The registration reprint lists only one site, Huashan Hospital. The three may refer respectively to the research collaboration network and the public registration site, and cannot be directly added or regarded as all hospitals having completed implantations.

The July developer announcement said the company had conducted over 60 clinical trials, and an October media interview disclosed 65 cases. (NeuroXess, 2026, special review; 36Kr, 2026, clinical scale) This number is not broken down by temporary vs. long-term, different devices, or research projects, and does not equal 65 Triple-F long-term implanted patients. Nor does it equal completion of enrollment in the 32-person registration study.

This round did not obtain the original public-notice text of CMDE special review or a formal marketing registration certificate naming the system. The system is recorded at the registration-clinical and special-review stage; no registration certificate number, approved indication scope, or commercial implantation count is fabricated. The manufacturer's planned ten-thousand-unit production capacity is not actual output or clinical sales volume.

## Safety, Reliability, and Applicability Limits

### Current Safety Evidence

The developer describes several early participants' months-long signal stability and use feasibility, but has not published complete subject flow, all adverse events, device deficiencies, post-operative complications, discontinuation or explantation statistics. (NeuroXess, 2026, special review; NeuroXess, 2026, FES)

The developer's claimed safety design or absence of publicly reported serious events cannot be interpreted as zero adverse events. Nor can functional demonstrations from two cases infer that surgery has been verified equally safe, long-term reliable, or clinically consistent across different institutions.

### Risks and Evidence Gaps

| Item | Known and pending-verification boundaries |
| --- | --- |
| Implant invasiveness | Both subdural electrodes and subcutaneous chest components require surgical procedures; non-penetration of brain tissue still carries surgical risk |
| Tissue reaction | Flexible attached design is engineering-reasonable; long-term human tissue reaction and control data not obtained |
| Thermal safety | The design purpose of reducing concentrated brain heat sources by separate layout is clear; actual temperature rise, charging thermal risk, and chest safety still need testing |
| Internal interconnection | Wire and connector fatigue and migration risks need long-term data; complete failure statistics not obtained |
| Power maintenance | Implanted battery and wireless charging disclosed; cycle life, capacity degradation, power-loss recovery, and replacement conditions pending verification |
| Signal stability | Months-long stability is developer case disclosure; per-channel impedance, SNR, and long-term effective-recording ratio missing |
| Wireless communication | Packet loss, reconnection, interference, and secure-communication verification not obtained |
| FES safety | Muscle fatigue, stimulation discomfort, skin risk, and erroneous stimulation need clinical evaluation; no complete dedicated results yet |
| Pneumatic glove | Mechanical assistance, fit, false movements, and emergency stop need evaluation; complete safety-control protocol not obtained |
| Mobile actuators | Error consequences of wheelchair and robot control differ from screen clicks; obstacle avoidance and shared control need separate evaluation |
| AI assistance | Intention confirmation, environmental-recognition errors, and automatic-execution failures may affect safety; overall task metrics insufficient to cover all risks |
| Clinical applicability | Registration study limited to spinal cord injury and residual-motor conditions; must not be generalized to all ALS, stroke, and completely locked-in patients |
| Data security | Access, storage, and encryption policies for neural data and visual, eye-tracking, and life-scenario information not fully verified |
| Imaging and maintenance | MRI compatibility, device explantation, reimplantation, and long-term follow-up requirements pending formal instructions |

The above are evaluation items derived from system structure and evidence gaps, not a list of adverse events that have occurred. Developer expressions such as "does not harm the brain" or "does not burn the brain" are not accepted as independently clinically validated zero-risk conclusions.

## Version Evolution and Reproduction Materials (as needed)

| Time | Traceable research event |
| --- | --- |
| 2025 | Early 256-channel micro-ECoG Chinese decoding paper published |
| Late 2025 | Developer disclosed Triple-F first long-term implantation |
| 2026-02 | XessKey and digital-life applications |
| 2026-04 | Second case and BCI-FES functional demonstration |
| 2026-06 | Two participants' cross-city chess match |
| 2026-07 | Registration clinical launch, registration publication, and special-review disclosure |
| 2026-09—10 | AI and smart-environment interaction exploration |
| 2026-11 | SimLife multi-task scenario validation |

This table is a research-event timeline, not a verified complete hardware-revision list.

The early Chinese study can be traced via the [original paper DOI](https://doi.org/10.1126/sciadv.adz9968), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12588286/), and [ScienceDB figure source data](https://doi.org/10.57760/sciencedb.28353). ScienceDB describes data used to reconstruct the paper's figures and cannot be taken as evidence that all raw human neural signals and complete system code are open. (ScienceDB, 2025, Chinese speech study data)

This round did not download or run data, independently reproduce experiments, or check clinical demonstration videos frame by frame. Triple-F production design, registration-clinical raw analysis set, motor-decoder source code, and complete firmware were not obtained; early study data cannot serve as a complete reproduction scheme for the current medical-grade system.

## Related Nodes (as needed)

- Utrecht fully-implanted BCI (Utrecht BCI): comparison object for subdural ECoG and chest-implanted electronics.
- Neuracle NEO BCI system: comparison object for hand-grasp function substitution and registration-endpoint evaluation, with a different epidural interface.
- UCSF BRAVO speech BCI research system: comparison object for micro-ECoG speech decoding and language-model evaluation.
- University of Pittsburgh bidirectional BCI research system: distinguishes direct cortical sensory writing from peripheral FES execution.
- Lorach et al. 2023 brain-spine interface research implementation: distinguishes spinal cord stimulation from peripheral muscle stimulation.

The above are delivered node titles; actual repository paths were not verified, and no unverified double links are generated.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (NeuroXess, n.d., clinical medicine) | Shanghai NeuroXess Technology Co., Ltd. Clinical Medicine | Official website; verified 2026-12-08 | [Official website](https://www.neuroxess.com/clinical-medicine/) | Developer description; search excerpt | Three-F definition, recording and power architecture, not complete specifications |
| (NeuroXess, n.d., official website) | NeuroXess | Official website; verified 2026-12-08 | [Official website](https://www.neuroxess.com/) | Developer promotion; search excerpt | Official-website Chinese metrics; specific configuration and conditions undetermined |
| (NeuroXess, 2026, Spring Festival application) | NeuroXess. From "lab success" to "life success" | 2026-02-12 | [Main text](https://www.neuroxess.com/news/congshiyanshi/) | Developer human-application announcement; main text | First digital interaction, XessOS and XessKey; no complete quantitative statistics |
| (NeuroXess, 2026, FES) | NeuroXess Achieves Second in-Human "Triple-F" BCI-FES Closed-Loop Control, Enabling Direct Limb Movement in Paralyzed Patient | 2026-04-23 | [Main text](https://en.neuroxess.com/news/neuroxess-achieves-second-in-human-triple-f-bci-fes-closed-loop-control-enabling-direct-limb-movement-in-paralyzed-patient/) | Developer clinical announcement; main text | Separate architecture, battery, FES, latency, and second case; no control and complete safety table |
| (NeuroXess, 2026, cross-city chess match) | Shanghai-Jiangxi Collaboration, "Move" Toward the Future: Tetraplegic Participants Complete an 800-km Chinese Chess Match via NeuroXess "Triple-F" BCI | June 2026 event | [Announcement](https://en.neuroxess.com/news/shanghai-jiangxi-collaboration-move-toward-the-future-tetraplegic-participants-complete-an-800-km-chinese-chess-match-via-neuroxess-triple-f-bci/) | Developer function report; search excerpt | Two people cross-city interaction; not direct brain-to-brain communication |
| (NeuroXess, 2026, registration clinical) | NeuroXess "Triple-F" BCI system officially launches GCP registration clinical trial | July 2026; event July 7 | [Main text](https://www.neuroxess.com/news/naohukejisanquannaojijiekouxitongzhengshiqidonggcpzhucelinchuangshiyan/) | Developer announcement; main text | 15 hospitals, architecture, 5.2 BPS and latency; not trial results |
| (NeuroXess, 2026, special review) | NeuroXess's "Triple-F" BCI System Enters NMPA Special Review Procedure for Innovative Medical Devices | July 2026 | [Main text](https://en.neuroxess.com/news/neuroxesss-triple-f-bci-system-enters-nmpa-special-review-procedure-for-innovative-medical-devices/) | Developer regulatory and clinical announcement; main text | Special review, 96.1% and 91.2%, separate architecture; not regulatory original or complete case report |
| (OpenTrials, 2026, NCT07720882) | A Clinical Study of a Fully Implanted, Wireless and Functional BCI for Upper-Limb Functional Replacement in Tetraplegia Due to Spinal Cord Injury: Efficacy and Safety | 2026-07-22 registration reprint | [Reprint main text](https://opentrials.com/clinical-trials/NCT07720882/a-clinical-study-of-a-fully-implanted-wireless-and-functional-bci-for); [Original registration](https://clinicaltrials.gov/study/NCT07720882) | Registration reprint; main text | Study design, inclusion conditions, ARAT and reliability endpoints; original-registration access limited |
| (Eichor, 2026, NCT07720882) | Same clinical study registration | 2026-07-22 record, reprint marked 2026-12-03 check | [Reprint](https://eichor.com/study/NCT07720882) | Registration reprint; search excerpt | 32-person estimate, inclusion conditions; not actual completion results |
| (NeuroXess, 2026, AI interaction) | NeuroXess discloses latest progress of "Triple-F" BCI: from "what you think is what you get" to "what you see is what you get" | 2026-09-30 event | [Announcement](https://www.neuroxess.com/news/naohukejipilusanquannaojijiekouzuixinjinzhancongsuoxiangjisuodedaosuojianjisuoa/) | Developer function report; search excerpt | AI, digital design, and 3D-printing exploration |
| (Xinhua Finance, 2026, home interaction) | Du Kang. From assistive creation to home control: NeuroXess discloses new BCI clinical progress | 2026-10-01 | [Report](https://www.cnfin.com/gs-lb/detail/20261001/4477109_1.html) | Media restatement of company description; search excerpt | Visual recognition, intention confirmation, and system coordination |
| (NeuroXess, 2026, October progress) | NeuroXess Completes RMB 700 Million Series B Financing, Co-Led by SDIC Unity Capital, SCGC, and Triwise Capital | 2026-10-28 event | [Announcement](https://en.neuroxess.com/news/neuroxess-completes-rmb-700-million-series-b-financing-co-led-by-sdic-unity-capital-scgc-and-triwise-capital/) | Developer announcement; search excerpt | Nearly 20 collaborating hospitals and industrialization plans; not clinical results |
| (36Kr, 2026, clinical scale) | NeuroXess completes RMB 700 million Series B financing; Triple-F BCI enters registration clinical | October 2026 related report | [Report](https://eu.36kr.com/zh/p/4043628160685189) | Company interview; search excerpt | 65-case cumulative company figure; lacks specific system breakdown |
| (NeuroXess, 2026, SimLife) | NeuroXess Builds "SimLife" Future Testbed to Advance Real-World Physical Model Strategy Powered by Neural Big Data | 2026-11-16 | [Main text](https://en.neuroxess.com/news/neuroxess-builds-simlife-future-testbed-to-advance-real-world-physical-model-strategy-powered-by-neural-big-data/) | Developer scenario-validation announcement; main text | Multi-step tasks, grasp, and training duration; no independent statistical protocol |
| (Real-time decoding, 2025, Sci Adv) | Real-time decoding of full-spectrum Chinese using brain-computer interface | Sci Adv 11, eadz9968; 2025-11-05 online, 11-07 issue | [10.1126/sciadv.adz9968](https://doi.org/10.1126/sciadv.adz9968); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41191764/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12588286/) | Original human study; formal abstract and main-text search excerpts | Early 256-channel micro-ECoG, syllable and tone, characters and rate; not Triple-F long-term implantation, complete authors and supplementary materials pending review |
| (Shanghai Institute of Microsystem and Information Technology, CAS, 2025, Chinese speech study) | Sensing Technology Laboratory. The laboratory makes progress in BCI Chinese decoding | 2025-11-06 | [Institution announcement](https://www.sim.cas.cn/kybm2016/cgjslhgjzdsys2016/kyjz2016/202511/t20251106_8008109.html) | Research-institution abstract; search content | Nine days, 65 ms and 49.6 characters/min; statistical interpretation follows original paper |
| (ScienceDB, 2025, Chinese speech study data) | Real-time decoding of full spectrum Chinese using brain-computer interface | ScienceDB data record | [10.57760/sciencedb.28353](https://doi.org/10.57760/sciencedb.28353) | Figure source-data archive; search excerpt | Review entry, not downloaded or run; not a complete clinical system |
