---
publish: true
type: system
title: "StairMed Invasive BCI System"
description: "StairMed's WRS series fully-implanted wireless intracortical BCI, covering ultraflexible neural electrodes, 64- and 256-channel configurations, real-time motor control, multi-center registration clinical studies, and a dual-target Mandarin speech neuroprosthesis study."
aliases:
  - "StairMed WRS"
  - "WRS"
  - "阶梯医疗植入式无线脑机接口系统"
review_status: needs_review
agent: GPT-6.2
---

# StairMed Invasive BCI System

> **One-sentence introduction:** The WRS series system, developed by StairMed in collaboration with the Chinese Academy of Sciences' Center for Excellence in Brain Science and Intelligence Technology and others, uses ultraflexible penetrating neural electrodes, an implanted electronics unit, and wireless communication, controlling computers and assistive devices through external decoding, and extending to Mandarin speech communication research. (Chinese Academy of Sciences, 2025, first clinical case; Shanghai Science and Technology Commission, 2026, registration clinical progress; Fudan University, 2026, dual-target Mandarin)

## Quick Understanding

The WRS obtains neural electrical activity via flexible microelectrodes implanted in brain tissue, differing from epidural ECoG, subdural ECoG, and endovascular electrodes. Its engineering goal is to obtain neural information usable for real-time decoding with a small implant and low mechanical burden on tissue, and to convert motor intention into cursor, wheelchair, or other assistive-device commands through a wireless connection to external computing systems.

Early 2025 human studies focused on digital device control, later expanding to robots and real-world environment operation. A separate 2026 dual-target Mandarin speech study used dual-stream decoding of articulation- and tone-related brain regions. Different task configurations, participants, and evaluation metrics must be recorded separately. (Chinese Academy of Sciences, 2025, first clinical case; CEBSIT, 2026, second-case motor control; Fudan University, 2026, dual-target Mandarin)

Fully-implanted means the long-term implanted components do not rely on exposed recording leads; it does not mean no external computing, communication, or power support is needed. Flexibility, minimally invasiveness, and low damage are design features or goals, not proof of complete absence of tissue reaction, scarring, or need for long-term maintenance.

## System Identity and Design Goals

| Item | Verified content |
| --- | --- |
| Development entity | Shanghai StairMed Technology Co., Ltd. (public registered name); collaborating with the Chinese Academy of Sciences' Center for Excellence in Brain Science and Intelligence Technology, Huashan Hospital Affiliated to Fudan University, and others |
| System name | Implantable wireless BCI system, WRS series |
| Neural interface | Ultraflexible penetrating intracortical microelectrodes |
| Public generations | 2025 early 64-channel configuration; 2026 256-channel registration-study configuration; plus a dual-brain-region speech configuration |
| Goals | External device control and function substitution for people with severe motor disability; independent speech study exploring Mandarin communication |
| Core registration study | NCT07603752 / STAIRSUP-001 |
| Scope of this node | Long-term implanted WRS series, directly related engineering technology, human motor and speech studies |
| Verification date | 2026-12-08 |

Source: (Chinese Academy of Sciences, 2025, first clinical case; Jiemian News, 2026, generational configuration; ICH GCP, 2026, STAIRSUP; Shanghai Science and Technology Commission, 2026, registration clinical progress; Fudan University, 2026, dual-target Mandarin).

### Name and Version Conflicts

| Time and source | Public name and configuration |
| --- | --- |
| Late 2025 release reports | WRS01 is 64-channel; WRS02 is second-generation 256-channel |
| Early 2026 implantation reports | The 256-channel system intended for registration called WRS02 |
| October–November 2026 registration-study reports | The 256-channel minimally invasive implantable system called WRS 01 |
| Clinical study registration | Device generally recorded as WRS, no model-correspondence table provided in the obtained registration content |

Source: (Cailian Press, 2025, second-generation release; Jiemian News, 2026, generational configuration; Shanghai Securities News, 2026, 256-channel implantation; Shanghai Science and Technology Commission, 2026, registration clinical progress; ICH GCP, 2026, STAIRSUP).

This node does not presume that WRS02 has been formally renamed, nor that all WRS01 in the above reports are the same hardware. Evidence is identified jointly by source date, actual channel configuration, and task; formal model correspondence, device technical requirements, and design-change records are pending. The node uses a broad title of company plus system type, avoiding fixing an unresolved model conflict into the title.

### Related Technical Boundaries

- HNE is an ultraflexible micro/nano neural electrode technology listed on the company website, a component, not the entire WRS.
- uFINE is a formally published ultraflexible human intraoperative single-neuron recording array; StairMed provided technical support, but short-term intraoperative studies are not long-term wireless WRS human trials.
- The same research team's animal study of endovascularly delivered ultraflexible electrodes is a different delivery and recording implementation and should not be classified as a conventional endovascular implantation version of WRS.
- The dual-target Mandarin system is a speech research configuration conducted with multiple institutions; the total channel count of the two brain regions cannot be directly attributed to the motor registration product.
- Neuromodulation, deep brain stimulation, and sensory restoration are other R\&D directions; there is no evidence supporting that this node's core motor system has achieved artificial tactile cortical writing.

Source: (StairMed, n.d., official website; 2026, Nat Commun, uFINE; Wang et al., 2024, Nat Commun; Fudan University, 2026, dual-target Mandarin; Shanghai Science and Technology Commission, 2026, registration clinical progress).

## System Architecture and Key Components

### Neural Recording and Implanted Electronics Module

| Module or specification | Public information | Version and evidence boundary | Source |
| --- | --- | --- | --- |
| Neural electrodes | Ultraflexible micro/nano electrodes, recording spike-related activity | Company technology platform and human study descriptions | (StairMed, n.d., official website; Chinese Academy of Sciences, 2025, first clinical case) |
| Electrode thickness | About 1 μm | Official-website HNE component description, no guarantee all clinical electrodes are the same | (StairMed, n.d., official website) |
| Electrode cross-section | Website states about 1/300 of a hair's cross-sectional area | Component description; not directly convertible to diameter ratios from other sources | (StairMed, n.d., official website) |
| Early implant dimensions | 26 mm diameter, less than 6 mm thick | 2025 early system | (Chinese Academy of Sciences, 2025, first clinical case) |
| Later displayed implant dimensions | 26 mm diameter, 6.9 mm thick | Displayed device in a November 2026 company interview; no complete model nameplate obtained | (China Securities Journal, 2026, technical interview) |
| Early channels | 64 | 2025 exploratory human configuration | (Cailian Press, 2025, second-generation release; Jiemian News, 2026, generational configuration) |
| Later motor configuration | 256 channels | 2026 registration-study reports | (Shanghai Science and Technology Commission, 2026, registration clinical progress) |
| Speech configuration | 256 channels each from two brain regions | 2026 dual-target Mandarin study; combined 512 channels is the reported sum | (Fudan University, 2026, dual-target Mandarin) |
| Internal electronics unit | Neural signal acquisition and digital processing, embedded packaging in the skull region | Early human system; specific circuitry unknown | (CEBSIT, 2026, second-case motor control) |
| Communication | Wireless internal-external connection | WRS registration and institutional descriptions | (ICH GCP, 2026, STAIRSUP; Chinese Academy of Sciences, 2025, first clinical case) |
| Implantation-assist equipment | Company-developed surgical robot participated in early 256-channel clinical implantation | Early 2026 reports, not a unified configuration for all surgeries | (Shanghai Securities News, 2026, 256-channel implantation) |

Ultraflexible electrodes still penetrate brain tissue; a smaller surgical incision must not be confused with a non-invasive interface. Hair dimensions vary between individuals, and cross-section, thickness, and diameter are not the same parameter; promotion comparisons are not used to back-calculate precise cross-sectional dimensions or material modulus.

The 64, 256, and dual-region 512 channels are public channel figures for different configurations, not counts of simultaneously separable neurons. Spike-related features may come from multiple neuronal populations; a single channel may contain multiple separable units or no reliable unit, requiring combination with raw waveforms, spike sorting, and quality evaluation.

Unified electrode geometry of the registered version, effective site count, complete material and coating description, raw sampling rate, ADC bit depth, analog front-end noise, input bandwidth, wireless protocol, data rate, power mode, battery capacity, thermal safety, and hermetic packaging tests were not obtained. Parameters from Neuralink, uFINE, or other flexible electrode platforms are not borrowed to fill gaps.

### External Modules and Actuators

| Module | Function | Applicability |
| --- | --- | --- |
| External communication interface and computing device | Receive implanted-side information, perform real-time decoding | WRS motor studies |
| Online adaptive decoder | Update motor decoding according to neural signal changes | 2025–2026 institutional disclosures |
| Digital interaction software | Control cursor, games, and computer applications | Early human tasks |
| Mobile actuators | Smart wheelchair, robot dog, etc. | Second human study demonstration |
| Robotic arm | Grasp and object transfer | Cases related to the 2026 registration study |
| Speech output | Chinese text and personalized voice-timbre synthesized speech | Independent dual-target speech study |

Source: (Chinese Academy of Sciences, 2025, first clinical case; CEBSIT, 2026, second-case motor control; Shanghai Science and Technology Commission, 2026, registration clinical progress; Fudan University, 2026, dual-target Mandarin).

Public materials do not give all accessories, robot models, mechanical degrees of freedom, shared-autonomy control ratio, or actuator safety controllers. Controlling a mobile robot or robotic arm does not automatically imply continuous neural decoding of all mechanical joints.

## Data and Control Flow

### Motor Control Implementation

```mermaid
flowchart TD
    A["Volitional movement intention"] --> B["Intracortical flexible electrodes"]
    B --> C["Implanted acquisition and processing"]
    C --> D["Wireless external interface"]
    D --> E["Spike-related feature extraction"]
    E --> F["Adaptive motor decoder"]
    F --> G["Cursor and digital interaction"]
    F --> H["Assistive device controller"]
    H --> I["Wheelchair or robotic device"]
    G --> J["Visual feedback"]
    I --> J
    J --> A
```

The figure is a functional relationship organized from institutional disclosures, not a production wiring diagram. The detailed division of acquisition, compression, feature extraction, and decoding between internal and external parts has not been fully disclosed; modules in the figure represent logical relationships and do not fix the physical location of each computing step.

The research team reports using an online-learning and parameter-adaptation framework to optimize the control model under time-varying neural activity. The second study further mentions mixed processing of spike-band power, inter-pulse intervals, and spike counts, as well as neural manifold alignment and online recalibration. Original algorithms, feature-calculation formulas, train-test splits, update timing, and failure conditions were not obtained; an unverified model structure cannot be specified. (Chinese Academy of Sciences, 2025, first clinical case; CEBSIT, 2026, second-case motor control)

The design significance of neural manifold alignment is to use low-dimensional structure that is relatively stable across time to reduce the impact of neural-recording changes on decoding. This is a functional interpretation of public technical descriptions, not independent verification of its long-term generalization effect.

### Mandarin Dual-Target Speech Implementation

```mermaid
flowchart LR
    A["Volitional speech attempt"] --> B["Articulatory cortical signals"]
    A --> C["Tone-related cortical signals"]
    B --> D["Articulatory decoding stream"]
    C --> E["Tone decoding stream"]
    D --> F["Dual-stream fusion"]
    E --> F
    F --> G["Language model correction"]
    G --> H["Chinese character output"]
    H --> I["Personalized speech synthesis"]
```

The research scheme published by Fudan University separately collects neural activity from articulation-movement and tone-related regions and fuses information through dual-stream decoding. A China Science Daily research interview added that a language model is used to process homophones and correct sentences by context, and that after text output, personalized speech can be generated via voice cloning. (Fudan University, 2026, dual-target Mandarin; China Science Daily, 2026, speech study)

Speech synthesis is not restoration of natural vocal-cord function, and model output does not mean all text details are already contained in pure neural signals. Vocalization and silent articulation are different task states; this cannot be called reading arbitrary thoughts without active expression. Complete brain-region anatomical labels, articulation and tone model structures, metrics before and after language-model correction, word lists, and free-expression evaluation protocols remain to be verified in a formal paper.

Current motor and speech implementations are mainly neural reading and external feedback. Complete human evidence of directly writing artificial touch into the cortex was not obtained, so it is not classified as a verified cortical bidirectional stimulation system.

## Actual Validation and System Performance

### Evidence Stratification

This round obtained formal journal indexes, public full text from research institutions, reprints of clinical registrations, and government-portal reprint reports. Long-term implanted human functional values come mainly from institutional or company disclosures; no peer-reviewed original clinical results report that could fully verify the WRS long-term implantation cohort was found. Formal intraoperative electrode studies, animal studies, human demonstrations, and registration-study primary endpoints cannot substitute for one another.

### Related Electrode Technology: 2024 Endovascular Delivery Study

Wang et al. delivered ultraflexible neural electrodes via a vascular route and obtained cortical spike activity. This is an independent preclinical technical route, not the implantation approach used by the WRS human motor registration system. Its publication record and team relationship can support understanding of the technical lineage, but are not used to fill in WRS electrode count, vascular safety, or human signal stability. (Wang et al., 2024, Nat Commun)

### 2026: uFINE Human Intraoperative Single-Neuron Recording

The paper _Large-scale single-neuron recording in the human cortex using an ultra-flexible electrode array_, published online 2026-04-13, verifies that the ultraflexible uFINE array records single-neuron activity during human surgery. The public full-text index describes:

| Item | Verifiable content |
| --- | --- |
| Research setting | Electrophysiological recording during human surgery |
| Recording target | Cortical single-unit activity |
| Array configuration | Includes a 256-channel uFINE configuration; 64 sites per electrode shank |
| Recording coverage | The literature describes 4.10 mm and, for the 256-channel, 90 μm-spacing configuration, 5.67 mm coverage distance |
| Engineering observation | The flexible array helps reduce signal disturbance from brain pulsation |

Source: (2026, Nat Commun, uFINE), formal abstract, journal, and PMC full-text search snippets. The paper discloses that StairMed provided electrode fabrication and hardware/software support and that two authors are company founders. Direct full-text access was blocked this round, and not all authors, sample denominators, unit yield, and analysis methods were independently verified, so unverified values are not filled in.

This paper is published device and human electrophysiology evidence, but intraoperative recording stability cannot be directly extrapolated to chronic implantation, wireless whole-system control, or long-term safety, nor can its electrode spacing be used as a unified specification for the registered WRS.

### 2025: First Prospective Human Study

In March 2025, a male with four-limb amputation due to a high-voltage electrical accident received an implant. The Chinese Academy of Sciences announced interim results on June 14:

| Item | Public observation |
| --- | --- |
| Training span | About 2–3 weeks |
| Tasks | Computer cursor, chess, and racing games |
| Preoperative localization | Functional MRI combined with CT and individualized motor cortex mapping |
| Safety observation | About two months postoperatively at announcement, no infection or electrode failure reported |
| Subsequent goals | Robotic arm and complex physical actuator control |

Source: (Chinese Academy of Sciences, 2025, first clinical case).

The institution states the control experience approaches that of an ordinary person using a touchpad, but provides no raw task data under matched conditions, accuracy, speed distribution, or prespecified equivalence margins. Promotional descriptions of near-normal control are not written as a completed equivalence clinical trial. Four-limb amputation and cervical spinal cord injury have different physiological backgrounds, and efficacy for the two patient types cannot be directly merged.

The same announcement also describes monkey cursor and target-guided typing, and replacement of a device at the original site after removal. This animal replacement observation cannot be equated with proven safe repeat device replacement in humans; complete animal numbers, histology, and long-term follow-up data were not obtained.

### Late 2025: Second Human Motor Control and Environmental Interaction

The second case was a male with severe tetraplegia after a 2022 spinal cord injury, implanted in June 2025. The team announced interim progress on 2025-12-17, and CEBSIT reprinted a detailed report on 2026-01-12.

| Metric or task | Reported value and boundary |
| --- | --- |
| Initial training | After about 2–3 weeks able to control cursor and tablet |
| Physical devices | Smart wheelchair and robot dog control demonstration |
| Mixed neural feature processing | Reported overall brain-control performance improved 15–20% |
| Command-link latency | From signal acquisition to command delivery to peripheral under 100 ms |
| Cross-day adaptation | Reported use of neural manifold alignment and online recalibration |

Source: (CEBSIT, 2026, second-case motor control; CEBSIT, 2025, wheelchair and robot dog).

The 15–20% figure does not specify the baseline model, metric name, relative or absolute improvement basis, or statistical uncertainty, so it is retained only as a reported value. The under-100 ms latency explicitly ends at command delivery, not the full delay from subjective intention generation to actual machine completion of the action. Wheelchair or robot dog demonstrations also do not prove that all complex-environment navigation is achieved by continuous neural commands; autonomous obstacle avoidance and shared control were not obtained.

### 2026: 256-Channel Motor Configuration and Registration-Study-Related Demonstrations

In early 2026, the company disclosed to media that it had completed implantation of the 256-channel version with a surgical robot and verified brain-control interaction. A 2026-11-04 Shanghai Science and Technology Commission reprint described a registration-study-related case completing robotic-arm object grasping and digital-life operations.

| Item | Public disclosure | Limitation |
| --- | --- | --- |
| Motor system scale | 256 channels | Not a statistic of actually effective channels |
| Cursor link latency | Under 0.05 s | Report describes acquisition of neural signals to computer control; complete test method not obtained |
| Peak information transfer rate | 390 bit/min | Peak, not cohort mean |
| Robotic arm | Grasp, lift, transfer, and release objects | Functional demonstration, no complete success rate or degrees-of-freedom statistics |

Source: (Shanghai Securities News, 2026, 256-channel implantation; Shanghai Science and Technology Commission, 2026, registration clinical progress).

390 bit/min converts to 6.5 bit/s; this is only a unit conversion and does not change the original metric definition. Target size, task design, information-rate formula, error-selection penalty, number of trials, and participant distribution were not obtained, so direct ranking against Neuralink grid BPS or other Fitts ITR is not possible. The under-100 ms and under-50 ms figures from different sources use different timing, tasks, and measurement bases, so they cannot support the conclusion that a hardware update precisely reduced latency by 50%.

### 2026: Mandarin Dual-Target Speech Neuroprosthesis

The wireless invasive Mandarin BCI clinical study launched in September 2026 is conducted by Fudan University, Huashan Hospital, the Chinese Academy of Sciences' CEBSIT, StairMed, and ShanghaiTech University, among others. On November 26 the team released interim results for the first participant, reprinted by Fudan University on November 30. The participant has severe ALS-related dysarthria with residual articulatory activity and cannot be called fully locked-in.

| Metric | Vocalized state | Silent-articulation state |
| --- | --- | --- |
| Task | Open-set free-expression test | Open-set free-expression test |
| Real-time Chinese-character decoding accuracy | Above 95% | Above 90% |
| Decoding speed | About 80 characters/min | About 110 characters/min |
| Training | More than one month | Same participant and study stage |

Source: (Fudan University, 2026, dual-target Mandarin; Huashan Hospital, 2026, dual-target Mandarin).

Each brain region collects 256 channels, mainly for articulation and tone information. The institution states the open set theoretically covers all Chinese characters; a theoretical output character space does not mean every character has appeared in testing and been verified. Chinese-character accuracy lacks insertions, deletions, substitutions, and a scoring formula, so it cannot be directly converted to standard CER nor compared horizontally with English WER or words/min.

The complete number of test sentences, actual character coverage, performance before and after language-model assistance, the method for establishing real free-expression reference text, confidence intervals, and cross-day and home independent-use data were not obtained. Above 95% and above 90% are not overall clinical response rates nor expected effects for all ALS patients. The Fudan and hospital articles are disclosures of the same study, not two independent replications.

### Long-Term Implantation and Exposure Scale

As of 2026-10-28, the company disclosed 42 cumulative long-term implants; the 2026-11-04 Shanghai Science and Technology Commission reprint further records:

| Item | Disclosed value |
| --- | --- |
| Cumulative long-term implants | 42 cases |
| Cumulative in-body time | Over 5000 days |
| Cumulative brain-control use time | Over 10,000 hours |
| Registration-study status | Enrollment completed, follow-up and safety/efficacy evaluation underway |

Source: (Shanghai Securities News, 2026, 42-case disclosure; Shanghai Science and Technology Commission, 2026, registration clinical progress).

Cumulative in-body time is the sum of exposure time across multiple subjects, not a single person's implant lifespan; brain-control use time is not equal to cumulative in-body time or full-day powered-on time. The 42 cases are a company cumulative figure, not the number of completed registration-study analysis sets. Device versions, implantation and removal dates, loss to follow-up, and definitions of effective work for each case were not obtained, so device survival curves, annual failure rates, or zero-event probabilities cannot be estimated from this.

## Application and Translation Status

### Clinical Registration and Research Boundaries

| Registration | Goal | Public registration information |
| --- | --- | --- |
| [NCT06829212](https://clinicaltrials.gov/study/NCT06829212) | General external device control | WRS early feasibility direction; paralysis and amputation populations |
| [NCT06944834](https://clinicaltrials.gov/study/NCT06944834) | Motor rehabilitation-related safety and function | STAIR-related study; registration name cannot replace actual implantation results |
| [NCT07603752](https://clinicaltrials.gov/study/NCT07603752) | Motor control safety and efficacy in spinal cord injury population | STAIRSUP-001; estimated 34 people |
| [NCT07647315](https://clinicaltrials.gov/study/NCT07647315) | Wireless implantable Mandarin speech neuroprosthesis | WISE; estimated 4 people, expected 12-month follow-up |

Source: (CenterWatch, n.d., general-control registration; Starfile, n.d., sponsor registration summary; ICH GCP, 2026, STAIRSUP; ICH GCP, 2026, WISE).

Registration records serve to identify goals and designs, not as evidence of clinical success. Direct access to the original NCT07603752 page this round yielded only the page framework, so dated registration reprints were mainly used; the other registrations were not fully verified item by item. Planned participant numbers across different registrations should not be added to the company cumulative implant count. Existing materials are also insufficient to precisely map each public case to a specific registration number.

### STAIRSUP-001 Registration Study Design

| Item | Reprinted registration information |
| --- | --- |
| Sponsor | Shanghai StairMed Technology Co., Ltd. |
| Design | Prospective, multicenter, open-label, single-arm |
| Estimated sample | 34 people |
| Start date (actual registration) | 2026-04-28 |
| Estimated primary endpoint completion | 2027-01-31 |
| Estimated study completion | 2027-06-30 |
| Population | Complete or incomplete tetraplegia due to C2–C6 cervical spinal cord injury, AIS A–C, duration at least 12 months |
| Primary endpoint | Proportion of participants successfully completing brain-control tasks at 3 months postoperatively |
| Secondary evaluations | Task success proportion at 6 months, brain-control fluency, task accuracy, device reliability, use duration, etc. |
| Function and life evaluation | Wheelchair control, WHOQOL-BREF, dIADL, HADS-A, PHQ-9 |
| Other registration identifiers | 2026-825 (Huashan Hospital ethics committee identifier) |

Source: (ICH GCP, 2026, STAIRSUP), reprint submitted 2026-05-16, published 05-22.

The primary endpoint is the proportion of participants completing brain-control tasks at the participant level, not each subject's cursor hit rate or average single-task success rate. The registration does not provide enough detail to verify complete task-judgment rules, prespecified thresholds, missing-data handling, and statistical analysis plans. A single-arm open-label design lacks the attribution capability of randomized blinded controls.

November 2026 disclosures state the registration study completed enrollment, while the May registration reprint still showed recruiting; the information-date difference should be recorded, and the old status should not be treated as the instant status at the verification date. 34 is the estimated enrollment number and cannot be written as 34 people actually completing follow-up without a final participant flow diagram. Estimated completion times are plans, not accomplished results.

### WISE Speech Study

A September 2026 registration reprint describes WISE as a prospective single-arm feasibility study planning 4 people with an expected 12-month follow-up, collecting assistive communication function, AE, SAE, and device defects. The research institution includes Huashan Hospital Affiliated to Fudan University. (ICH GCP, 2026, WISE)

Its research direction matches the dual-target Mandarin results announced in late November, but this round did not obtain a clear original mapping between the first participant and the registration number, so it is not written directly as the entire published WISE result. The 3-month primary endpoint of the motor study cannot be transferred to the speech study.

### Regulatory Status

In November 2025, the Shanghai municipal government English portal reported that the StairMed implantable wireless BCI system entered the National Medical Products Administration's special review procedure for innovative medical devices. Registration clinical research continued in 2026, and November public reports confirmed entry into follow-up evaluation. (Shanghai Municipal Government, 2025, special review; Shanghai Science and Technology Commission, 2026, registration clinical progress)

Special innovative review, registration type testing, ethics approval, completion of clinical-study enrollment, and formal medical-device marketing approval are different matters. This round found no directly verifiable named WRS complete-system marketing registration certificate, and did not obtain the original CMDE special-review announcement or complete technical review documents, so the current stage is recorded as registration clinical research, with no unverified registration number filled in.

Neuromodulation and speech products are subsequent R\&D or independent research directions; marketing approval for other indications cannot be automatically inferred from the special review of the motor system. Corporate capital-market listing counseling is also entirely different from medical-device marketing registration.

## Safety, Reliability, and Applicability Limits

### Existing Observations and Missing Negative Evidence

No infection or electrode failure was reported about two months postoperatively in the first case, a limited observation from the Chinese Academy of Sciences' June 2025 announcement; subsequent disclosures of 42 cumulative cases and over 5000 days do not provide a complete event-level safety table. (Chinese Academy of Sciences, 2025, first clinical case; Shanghai Science and Technology Commission, 2026, registration clinical progress)

This round did not obtain whole-cohort AE/SAE, device defects, brain tissue reaction, removal or reimplantation records. Absence of obtained negative reports must not be written as absence of negative events. Animal reimplantation feasibility also cannot replace human device-replacement safety.

### Risks and Engineering Limits

| Item | Known and to-be-verified boundaries |
| --- | --- |
| Penetrating surgical risk | Even with flexible microelectrodes, implantation into brain tissue is required; actual incidence of infection, hemorrhage, epilepsy, etc. awaits complete statistics |
| Tissue compatibility | Ultraflexible design may reduce mechanical mismatch; long-term human histology and controlled evidence not obtained |
| Electrode reliability | Intraoperative single-unit evidence and early chronic recording disclosures cannot extrapolate to whole-cohort multi-year effective-channel proportions |
| Packaging and communication | Complete hermeticity, lead fatigue, wireless packet loss, reconnection, temperature rise, and failure-recovery data not obtained |
| Power and maintenance | Clinical-version battery life, charging, device replacement and removal conditions not verified |
| Decoding adaptation | Online recalibration and neural manifold alignment disclosed; long-term model-update failure and miscontrol statistics not obtained |
| Actuator safety | Wheelchairs, robotic arms, and mobile robots have different safety constraints; autonomy boundaries, stopping mechanisms, and risk-verification materials insufficient |
| Speech misoutput | Language models may alter semantics; false activation, user confirmation, privacy, and correction mechanisms not fully verified |
| Independent use | Real-life operation examples exist, but do not mean all subjects can use long-term without care or device-setup assistance |
| Imaging compatibility | MRI conditions and other device compatibility must follow the named device manual |
| Clinical applicability | Amputation, spinal cord injury, and ALS have different functional needs and disease courses, and cannot share efficacy conclusions |
| Information security | Neural data storage, transmission encryption, access control, updates, and cybersecurity verification not obtained |

The above are risk-evaluation dimensions proposed from system composition and evidence gaps, not a list of occurred events. Promotional phrases such as "no scarring" are not used as histological clinical conclusions. Without complete material verification, no absolute ranking is made of electrode flexibility, volume, or tissue damage across manufacturers.

## Version Evolution and Reproduction Materials (As Needed)

| Time | Event |
| --- | --- |
| 2024 | Independent animal study of endovascular delivery of ultraflexible electrodes by the same team |
| 2025-03 | First long-term human implantation |
| 2025-06 | Disclosure of first interim digital-device operation results; second implantation |
| 2025-11 | Reports related to special review of innovative medical devices |
| 2025-12 | Second-case physical-device control progress and disclosure of second-generation 256-channel product |
| Early 2026 | Disclosure of human implantation of the 256-channel version |
| 2026-04 | Formal publication of the uFINE human intraoperative recording paper; STAIRSUP registration study begins |
| 2026-09 | WISE speech study registration and dual-target Mandarin human study |
| 2026-10—11 | Disclosure of 42 cumulative long-term implants and completion of registration-study enrollment |
| 2026-11—12 | Publication of first-case interim free-expression study of dual-target Mandarin |

This table lists research and translation events, not a confirmed complete product-generation table.

Verifiable technical materials include the [uFINE paper](https://doi.org/10.1038/s41467-026-71443-7) and the [endovascular delivery study](https://doi.org/10.1038/s41467-024-53720-5). Neither can serve as a complete WRS reproduction protocol. WRS long-term human raw neural recordings, complete production-grade decoder code, clinical registration analysis set, design files, and all test protocols were not obtained; no experiment was run or reproduced. Clinical demonstration videos are not treated as complete random-sampled task statistics.

## Related Nodes (As Needed)

- Neuralink N1 Brain-Computer Interface System: a comparison object for the flexible penetrating fully-implanted route, with hardware and performance verified separately.
- Paradromics Connexus Brain-Computer Interface System: another engineering implementation of intracortical wireless communication and speech assistance.
- Beinao-1 Brain-Computer Interface System: an epidural recording route with a different signal type.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System|UCSF BRAVO Speech BCI Research System]]: a comparison object for Mandarin and English speech-decoding tasks, error rates, and language-model boundaries.

Only known delivered node titles are listed; no unverified actual storage paths or double links are generated.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (StairMed, n.d., official website) | Shanghai StairMed Technology Co., Ltd. | Official website technical introduction; verified 2026-12-08 | [Official website](https://www.stairmed.com/en/) | Developer's public technical description; retrieved text | HNE electrode thickness, cross-section, and recording design; not complete clinical specifications |
| (Chinese Academy of Sciences, 2025, first clinical case) | Chinese Academy of Sciences Center for Excellence in Brain Science and Intelligence Technology. China's invasive BCI enters clinical trial stage. | 2025-06-14 | [CAS full text](https://www.cas.cn/syky/202506/t20250614_5073157.shtml) | Formal research-institution announcement; full text | First human case, animal replacement, dimensions, and early functional safety observation; not a complete clinical report |
| (Cailian Press, 2025, second-generation release) | Brain-computer interface industry accelerates as clinical breakthroughs and talent gaps co-occur. | 2025 conference report | [Original](https://www.cls.cn/detail/2222048) | Media conference report; retrieved abstract | WRS01 64-channel and WRS02 256-channel naming |
| (Jiemian News, 2026, generational configuration) | StairMed completes 500-million-yuan financing (report title abbreviated). | March 2026 report | [Original](https://www.jiemian.com/article/14106162.html) | Company interview report; retrieved abstract | Three 64-channel and 256-channel WRS02 configurations; not original specifications |
| (Shanghai Securities News, 2026, 256-channel implantation) | StairMed's BCI product plans large-scale multicenter registration clinical trials within the year. | 2026 report | [Original](https://www.cnstock.com/commonDetail/649623) | Company-information report; retrieved abstract | Surgical robot, 256 channels, and early WRS02 designation |
| (CEBSIT, 2025, wheelchair and robot dog) | Science and Technology Daily. China's invasive BCI clinical research achieves new breakthrough. | 2025-12-19, institution reprint | [Original](https://cebsit.cas.cn/xwen/mtsm/2019n/202512/t20251219_8030522.html) | Research-institution reprint report; retrieved abstract | Second case and physical actuator demonstration |
| (CEBSIT, 2026, second-case motor control) | Shanghai Science and Technology. China's invasive BCI clinical trial achieves new breakthrough. | 2026-01-12, institution reprint of CCTV News | [Full text](https://cebsit.cas.cn/xwen/mtsm/2019n/202601/t20260112_8102893.html) | Research-institution reprint interview; full text | Second case, feature processing, 15–20%, and latency; no original statistics |
| (Wang et al., 2024, Nat Commun) | Wang X et al. Intravascular delivery of an ultraflexible neural electrode array for recordings of cortical spiking activity. | Nat Commun, 2024-11-01 | [10.1038/s41467-024-53720-5](https://doi.org/10.1038/s41467-024-53720-5) | Preclinical original study; abstract and retrieved snippets | Independent endovascular delivery route; not a WRS long-term human trial |
| (2026, Nat Commun, uFINE) | Large-scale single-neuron recording in the human cortex using an ultra-flexible electrode array. | Nat Commun, online 2026-04-13 | [10.1038/s41467-026-71443-7](https://doi.org/10.1038/s41467-026-71443-7); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41974677/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13249945/) | Human intraoperative original study; formal abstract and index snippets | uFINE and single-unit recording; direct full-text access blocked, complete authors and quantitative denominators pending verification |
| (Shanghai Municipal Government, 2025, special review) | Shanghai's BCI pioneers forge distinct paths to decode the brain. | 2025-11-14 | [Government portal](https://english.shanghai.gov.cn/en-Latest-WhatsNew/20251114/578e27c020f74f9ab5a50b8659391a91.html) | Government-portal report; retrieved abstract | Innovative-device special-review clue; not a formal approval document |
| (Shanghai Securities News, 2026, 42-case disclosure) | StairMed has completed 42 long-term invasive BCI implants, cumulative financing reaches 2.6 billion yuan. | Event 2026-10-28 | [Original](https://www.cnstock.com/commonDetail/816600) | Company-disclosure report; retrieved abstract | Cumulative implants and 256-channel registration product |
| (Shanghai Science and Technology Commission, 2026, registration clinical progress) | Shanghai Observer. StairMed completes 42 fully invasive long-term BCI implants, leading globally. | 2026-11-04, Shanghai Science and Technology Commission reprint | [Full text](https://stcsm.sh.gov.cn/xwzx/mtjj/20261104/039ee94ddac646b394b299698200da46.html) | Government-portal reprint of company-related report; full text | 42 cases, 5000 days, 10,000 hours, 390 bit/min, and registration enrollment; lacks independent original data |
| (China Securities Journal, 2026, technical interview) | Consolidating BCI clinical deployment with an inverted-pyramid architecture. | 2026-11-11 | [Original](https://epaper.cs.com.cn/zgzqb/html/2026-11/11/nw.D110000zgzqb_20261111_4-A07.htm) | Company interview; retrieved abstract | Displayed device 26 mm, 6.9 mm; model pending verification |
| (CenterWatch, n.d., general-control registration) | Research on Wireless Brain Implant System for General Control of External Devices. | NCT06829212 | [Reprint](https://www.centerwatch.com/clinical-trials/listings/NCT06829212/research-on-wireless-brain-implant-system-for-general-control-of-external-devices) | Registration reprint; retrieved abstract | General-control study goal; not results |
| (Starfile, n.d., sponsor registration summary) | Shanghai StairMed Technology Co., Ltd.: clinical trials. | Verified 2026-12-08 | [Summary](https://starfile.org/trials/sponsor/shanghai-stairmed-technology-co-ltd) | Third-party registration index | Identification of four registrations; not the latest recruitment status or results |
| (ICH GCP, 2026, STAIRSUP) | Implantable Wireless Brain-Machine Interface System for Spinal Cord Injury: Efficacy and Safety Study. | NCT07603752; record published 2026-05-22 | [Registration reprint](https://ichgcp.net/clinical-trials-registry/NCT07603752); [Original registration](https://clinicaltrials.gov/study/NCT07603752) | Registration reprint; full text | 34-person plan, design, endpoints, timing; original page yielded only framework, not a results table |
| (ICH GCP, 2026, WISE) | Wireless Implantable Mandarin Chinese Speech Neuroprosthesis Evaluation. | NCT07647315; reprint updated 2026-09-08 | [Registration reprint](https://ichgcp.net/clinical-trials-registry/NCT07647315); [Original registration](https://clinicaltrials.gov/study/NCT07647315) | Registration reprint; full text | 4-person plan, single-arm, 12-month follow-up; not results |
| (Fudan University, 2026, dual-target Mandarin) | Han Xiaorong. China's first wireless invasive Mandarin BCI clinical trial completed, letting ALS patients "speak". | Event 2026-11-26; Fudan website reprint 2026-11-30 | [Full text](https://news.fudan.edu.cn/2026/1130/c31a151333/page.htm) | Research-institution portal reprint of team results; full text | Dual target 256 channels each, vocalized and silent accuracy and speed; single-case disclosure |
| (Huashan Hospital, 2026, dual-target Mandarin) | National Center for Neurological Disorders. Report on dual-target Mandarin BCI system results (content abbreviated). | Late November 2026 | [Hospital research portal](https://ncnd.huashan.org.cn/cv/news/detail/4098.html) | Clinical research institution description; retrieved text | Cross-check of first-case values for two tasks; same study as Fudan |
| (China Science Daily, 2026, speech study) | Jiang Qingling. "My life has a purpose"—Chinese scholars let ALS patients "speak". | 2026-12-02 | [Original](https://news.sciencenet.cn/htmlnews/2026/12/575708.shtm) | Science media interview with research team; retrieved text | Language-model correction, open expression; speed follows research-institution state-specific values |
