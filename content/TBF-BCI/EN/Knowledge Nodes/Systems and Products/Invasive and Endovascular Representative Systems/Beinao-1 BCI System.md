---
publish: true
type: system
title: "Beinao-1 Brain-Computer Interface System"
description: "A 128-channel wireless fully implanted epidural ECoG system jointly developed by the Chinese Institute for Brain Research and XinzhiDa Neurotechnology; covers motor control, Chinese speech decoding, rehabilitation exploration, multicenter registered clinical trials, and evidence limitations."
aliases:
  - "北脑一号"
  - "北脑一号智能脑机系统"
  - "Beinao-1"
  - "Beinao No. 1"
review_status: needs_review
agent: GPT-6.2
---

# Beinao-1 Brain-Computer Interface System

> **One-sentence introduction:** Beinao-1 is a 128-channel wireless fully implanted epidural electrocorticography (ECoG) system jointly developed by the Chinese Institute for Brain Research (CIBR) and Beijing XinzhiDa Neurotechnology Co., Ltd., for motor-intent decoding, assistive-device control, and Chinese-language speech communication research; in 2026 it entered the multicenter registered clinical-validation stage. (CIBR, 2025, first human implants; CIBR, 2026, first GCP implants)

## Quick Understanding

Beinao-1 uses flexible high-density electrodes to record cortical field potentials from outside the dura mater; implanted electronics process the signals and transmit them wirelessly to external devices. Decoding software estimates movement or speech intent from task-related activity, producing cursor, robotic-arm, rehabilitation-device, or communication output. The implanted side has no long-term exposed percutaneous recording leads, but use still depends on external communication, power, and computing equipment. (CIBR, 2025, first human implants; National Science and Technology Innovation Platform, 2026, live-surgery report)

This approach is usually called "semi-invasive" by its developers; anatomically it is an implanted epidural neural interface. The electrodes do not penetrate brain tissue, but neurosurgery is required. Epidural ECoG and the single-neuron firing recorded by penetrating microelectrodes are not the same kind of signal.

Understanding the system requires distinguishing immediate device assistance, rehabilitation-related changes in the user's own motor ability, biological repair of neural pathways, and the difference between a research device and an approved marketed product. Current public evidence consists mainly of disclosures by the developers and clinical participating institutions and cannot replace complete clinical endpoints and safety statistics.

## System Identity and Design Goals

| Item | Content |
| --- | --- |
| System name | Beinao-1 intelligent brain-computer system |
| English name | Beinao-1 / Beinao No. 1 |
| Developers | Chinese Institute for Brain Research (CIBR) and Beijing XinzhiDa Neurotechnology Co., Ltd. |
| Interface type | Wireless fully implanted epidural ECoG |
| Public channel scale | 128 simultaneous acquisition channels |
| Exploration targets | Spinal cord injury, stroke-related motor impairment, and ALS-related speech impairment |
| Current registered-study focus | Upper-limb motor-function assistance and rehabilitation in tetraplegia caused by chronic cervical spinal cord injury |
| Research and translation status | 2025 exploratory human implants; 2026 registered clinical study |
| Scope of this node | Public human configuration, functional evidence, and translation progress of Beinao-1 |
| Data verification date | 2026-12-08 |

Source: (CIBR, 2025, first human implants; CIBR, 2026, first GCP implants; Healtech, 2026, recruitment notice).

### Object Boundaries

- Beinao-1 and Beinao-2 are different systems: the former uses a flexible epidural surface array, the latter uses penetrating electrodes. Beinao-2's thousand-channel animal studies and subsequent wireless-prototype specifications are not included in this node.
- CIBR is one of the research and development entities; XinzhiDa undertakes system engineering and industrial translation. Clinical partner hospitals are responsible for the corresponding human studies; a company name must not be equated with a registered device model.
- NEO, Beinao-1, and WIMAGINE all use epidural recording approaches, but belong to different development teams, hardware, tasks, and regulatory pathways, and do not share performance evidence.
- The 2025 exploratory studies and the 2026 registered study are not the same evaluation stage; a complete design-change list between the registered version and early prototypes has not been obtained.
- Speech, lower-limb rehabilitation, and robotic-arm tasks do not constitute the full intended indication scope of the current upper-limb registered study.

(CIBR, 2025, first human implants; CIBR, 2025, GCP launch; CIBR, 2026, first GCP implants)

## System Architecture and Key Components

### Implanted and External Modules

| Module or specification | Disclosed content | Applicable conditions and evidence limitations | Source |
| --- | --- | --- | --- |
| Neural interface | Flexible high-density thin-film cortical electrodes | Outside the dura mater, not entering brain tissue | (CIBR, 2025, first human implants; Kang et al., 2026, Front Hum Neurosci) |
| Acquisition channels | 128 simultaneous channels | Publicly stated acquisition scale; not equal to decoding degrees of freedom | (CIBR, 2025, first human implants) |
| Recording sites | Motor studies cover motor- and somatosensory-related cortex; speech studies target left-hemisphere speech-related areas | Individually configured by etiology and goal; not a fixed uniform brain region | (Kang et al., 2026, Front Hum Neurosci; China Science Daily, 2025, three early implants) |
| Sampling parameters | Reported as 30 kHz | Technical parameter from a 2026 surgical report; per-channel sampling, downsampling, or wireless-output definitions not obtained | (National Science and Technology Innovation Platform, 2026, live-surgery report) |
| Implanted electronics | Small internal unit for neural data acquisition, processing, and communication | Detailed packaging dimensions and electronic design not disclosed or verified | (National Science and Technology Innovation Platform, 2026, live-surgery report) |
| Internal-external connection | Wireless transmission and wireless charging | Reported wording; battery architecture, capacity, and actual charging mechanism not confirmed | ibid. |
| External decoding | Deep-learning motor-intent decoding | Reported motor-intent decoding latency below 100 ms; measurement start/end points and test denominator not obtained | ibid. |
| Actuation devices | Computer cursor, robotic arm, hand rehabilitation glove, etc. | Correspond to different research configurations; not a standard accessory list for all versions | (CIBR, 2025, GCP launch; Kang et al., 2026, Front Hum Neurosci) |
| Speech module | Chinese word/character decoding with language-model-assisted correction | Early ALS cases; complete network architecture and vocabulary not obtained | (China Science Daily, 2025, three early implants) |

Both 30 kHz and below 100 ms come from public reports, not from a complete device specification sheet or original engineering tests independently obtained in this round. The sampling rate must not be treated as effective neural-signal bandwidth, nor used to infer wireless-link throughput. Even assuming all channels sample at the same rate, the actual transmission rate still depends on quantization, feature extraction, compression, framing protocol, and other settings.

Contact-point dimensions, material composition, exact array geometry, reference and ground definitions, ADC bit depth, analog filters, wireless communication band, power consumption, energy management, device temperature rise, and electrical-safety test reports have not been obtained. Specifications from other epidural systems must not be borrowed to fill these gaps.

### Recording vs. Stimulation Boundary

A qualitative study published in 2026 by Tiantan Hospital states explicitly in Methods 2.2.1 that the Beinao-1 ECoG interface involved in its clinical study was used for recording and did not directly deliver stimulation to brain tissue. (Kang et al., 2026, Front Hum Neurosci)

Early developers mentioned a direction of controlling muscle-stimulation devices. This is not the same concept as writing sensation through cortical microstimulation; without a complete peripheral electrical-stimulation closed-loop configuration and functional data, this direction is not described as a validated bidirectional cortical BCI, nor called a brain-spinal digital bridge.

## Data and Control Flow

### Motor Control and Rehabilitation Implementation

```mermaid
flowchart TD
    A["Volitional motor intention"] --> B["Epidural ECoG electrodes"]
    B --> C["Implanted acquisition and processing"]
    C --> D["Wireless external interface"]
    D --> E["Preprocessing and neural feature extraction"]
    E --> F["Motor intention decoder"]
    F --> G["Cursor or robotic control"]
    F --> H["Hand rehabilitation device"]
    G --> I["Visual feedback"]
    H --> J["Assisted movement and available sensory feedback"]
    I --> A
    J --> A
```

The figure is a functional-level summary supported by developer and clinical papers, not a production circuit diagram; the cursor, robotic-arm, and glove branches correspond to different tasks and do not indicate that all actuators are enabled simultaneously in the same trial. (CIBR, 2025, first human implants; Kang et al., 2026, Front Hum Neurosci)

1. The user generates task-related motor intent, and cortical activity is acquired by the epidural electrodes.
2. The implanted side completes acquisition and necessary processing, then wirelessly sends information to the external system.
3. The decoding system performs preprocessing, feature extraction, and task-intent estimation.
4. The external device converts the decoding result into the corresponding operation.
5. The user adjusts subsequent behavior based on visual and available natural sensory feedback.

Step 5 is human-in-the-loop functional feedback and does not indicate that the neural interface has direct cortical-stimulation write capability. The physical actions, control degrees of freedom, and safety strategies of different actuators vary; a complete robotic-arm movement mapping, glove-control protocol, false-trigger detection, and training-update strategy have not been obtained.

### Chinese Speech Decoding

A 2025 study involving Xuanwu Hospital determined the implantation area based on preoperative language-function assessment, fMRI, high-density EEG, and other information; it then collected speech-task-related neural activity and conducted individualized training. The report describes language-model-assisted correction to improve the intelligibility of text output. (China Science Daily, 2025, three early implants)

```mermaid
flowchart LR
    A["Speech-related cortical activity"] --> B["ECoG acquisition"]
    B --> C["Participant-specific speech decoder"]
    C --> D["Language-model correction"]
    D --> E["Communication output"]
```

This figure only expresses the disclosed module relationships; it has not been confirmed whether the model was trained on Chinese characters, words, syllables, initials and finals, or other acoustic units, nor whether all tasks were silent speech, attempted speech, or accompanied by residual audible speech. It cannot be called arbitrary thought reading independent of an active speech task.

Language-model output contains contextual priors and may improve communication intelligibility, but neural-classification accuracy, corrected text accuracy, and true semantic consistency are different metrics. At present there are no raw stratified metrics supporting a separation of these contributions.

## Actual Validation and System Performance

### Evidence Hierarchy

This round focused on verifying CIBR's original institutional announcements, records of interviews with clinical participants, recruitment notices, and system descriptions in formal journals. No peer-reviewed original trial report that could fully review this system's post-implant clinical efficacy, signal, and long-term safety statistics has been found. Institutional announcements, media interviews, patient-interview papers, and registered-study plans are used separately, and none is automatically equated with confirmatory clinical results.

### 2025: First Exploratory Human Implants

| Date | Subjects and location | Publicly verified content |
| --- | --- | --- |
| 2025-02-27 | Peking University First Hospital, patient with tetraplegia from chronic spinal cord injury | First implant; subsequent studies including brain-controlled robotic-arm grasping |
| 2025-03-05 | Xuanwu Hospital, patient with severe ALS-related dysarthria | Implant in left-hemisphere speech-related area, followed by Chinese decoding training |
| 2025-03-20 | Beijing Tiantan Hospital, patient with post-stroke hemiplegia | Implantation study aimed at rehabilitation of motor function on the affected side |

Source: (China Science Daily, 2025, three early implants), reposted on the CIBR website, 2025-03-24.

The first human studies were implemented individually by different hospitals according to etiology and goals. The goal of restoring fine hand movement stated at the time of the stroke case's implantation does not mean that goal was achieved; the robotic-arm grasping demonstration is not a measurement of the participant's unaided grasping ability.

### Initial Recording Channels and Robotic-Arm Control

On 2025-03-21 the developer announced that the first implants had recovered well, with an effective-channel proportion above 98%. The clinical team later reported that the first patient could control an external robotic arm to grasp a water cup. (CIBR, 2025, first human implants; China Science Daily, 2025, three early implants)

The definition of an effective channel, the statistical denominator (single array, single case, or multiple cases), the effectiveness threshold, measurement time points, and raw per-channel data have not been obtained. Even if channels are effective, they do not necessarily provide mutually independent or high-quality task information. Therefore 98% is not written as decoding accuracy, nor converted into an exact number of long-term surviving electrodes.

The robotic-arm task has not disclosed complete control dimensions, target hit rate, grasping success rate, completion time, path efficiency, or whether preset actions or control assistance were present. Only a functional demonstration can be retained; no quantitative comparison with BrainGate's continuous control or the University of Pittsburgh's artificial-tactile closed-loop task is made.

### Chinese Speech Decoding: The First ALS Study

A 2025 clinical-team interview provided early values for a limited word/character task:

| Item | Reported value | Evidence boundary |
| --- | --- | --- |
| Training start | 2025-03-10 | Decoding training began after implantation |
| Initial task word set | 62 common words/characters | Not equal to 62 individual Chinese characters or open vocabulary |
| After ~3 hours of training | 34% real-time decoding accuracy | Metric stated in the interview; complete formula and trial denominator not obtained |
| Latest performance at interview | 52% real-time decoding accuracy | Total cumulative training time, test conditions, and language-model contribution not obtained |
| Communication example | Simple needs and life-related expressions | Qualitative demonstration, not overall accuracy or communication speed |

Source: (China Science Daily, 2025, three early implants).

The 34% to 52% figures are interim results as reported; the same word lists, splits, and statistical confidence intervals for the two tests were not obtained, so they cannot be regarded as a strictly paired training effect. The 62 common words/characters do not necessarily constitute a uniform multiclass problem, so an unconfirmed chance level is not computed. Accuracy is also not character error rate (CER), word error rate (WER), or sentence semantic correctness.

The research team set expanding to tens of thousands of Chinese characters as a future goal, not a capability already achieved at the time. Verifiable open-vocabulary Chinese real-time decoding speed, overall error rate, free-expression tests, and long-term home-communication data have not been obtained, and cannot be filled in from individual output examples.

### Second Half of 2025 to 2026: Rehabilitation and Free-Trajectory Control Disclosures

On 2025-10-23 CIBR announced that five implants had been performed by that stage, disclosing free-trajectory cursor operation in a patient with tetraplegia, standing-and-walking progress in a patient with paraplegia, and changes in affected-side motor function in a stroke patient. (CIBR, 2025, GCP launch)

Materials reposted by the Beijing Municipal Science and Technology Commission on 2026-01-29 further described one patient with long-standing spinal cord injury regaining partial walking with support devices and a walker, and another patient with high cervical spinal cord injury able to control a cursor, play games, and report partial upper-limb rehabilitation. (Beijing Science and Technology Commission, 2026, industry progress report)

These are institutional disclosures about different cases and cannot be combined into the full function of a single patient. The cursor's bits per second (BPS), Fitts information rate, hit rate, and test duration have not been obtained, nor have standard scales before and after lower-limb rehabilitation, stimulation and assistance conditions, concurrent conventional rehabilitation, or measurements after device deactivation. Walking with support devices is not independent walking without devices. Reported motor improvements do not prove anatomical repair of spinal neural pathways or a causal efficacy independent of other rehabilitation measures.

### 2026 Registered Clinical Study

A multicenter GCP study launch event was held on 2025-10-18. On 2026-03-31 Tiantan Hospital and Xuanwu Hospital completed the first two spinal cord injury implants of the study. On 04-02 the developer disclosed seven previous exploratory cases and proposed a first registered-study plan to enroll 36 people. (CIBR, 2025, GCP launch; CIBR, 2026, first GCP implants)

| Study item | Verifiable public information |
| --- | --- |
| Main research direction | Safety and efficacy of motor-function reconstruction in tetraplegia caused by cervical spinal cord injury |
| First planned enrollment | 36 people |
| First formal implants | 2026-03-31, two people |
| Publicly recruited age range | 18–65 years |
| Injury duration | Tetraplegia for more than 12 months, having received inpatient rehabilitation with no further upper-limb functional improvement |
| Motor-ability requirement | Able to touch the mouth with the hand in sitting position, but unable to grasp a water cup |
| Public study period | About 26 weeks, with five on-site follow-ups |
| Geography | Recruitment information lists Beijing, Guangzhou, Xi'an, Tianjin, Wuhu, Zhengzhou, and other places |
| Latest disclosed enrollment status | 2026-10-24, developer stated enrollment in the registered study was complete |

Source: (CIBR, 2026, first GCP implants; Healtech, 2026, recruitment notice; CIBR, 2026, major application scenario).

The 36 people are a planned value and cannot be treated as the exact analysis-set size without a final participant flow diagram. Completing enrollment does not mean implantation, follow-up, or reaching the primary endpoint has been completed for all. Public recruitment conditions are not a complete protocol or approved marketed indication.

The original registration number, formal protocol, randomization or controlled design, prespecified primary endpoint, effect-size assumptions, statistical analysis plan, endpoint results, dropout rate, and complete AE/SAE statistics of the registered study have not been obtained. NCT registrations, ARAT response rates, scale scores, or regulatory indication scopes of other domestic implanted systems must not be transferred to Beinao-1.

### 2026 Formal Paper: A Qualitative Study at the Patient-Screening Stage

On 2026-11-18 Kang et al. published a single-center qualitative study at Tiantan Hospital, interviewing 12 applicants awaiting eligibility assessment for an implantable BCI. Methods 2.2.1 directly states the epidural ECoG recording method and external-device control use of the clinical study involving Beinao-1. Interviews discussed expectations, concerns about invasiveness, uncertainty of outcomes, and needs for information support. (Kang et al., 2026, Front Hum Neurosci)

These 12 interviewees are not 12 patients who had been implanted and completed the clinical trial. This is a cross-sectional patient-experience study and does not measure post-implant neural-signal performance, motor efficacy, or device adverse-event rates. Its ethics approval number QX2026-002-02 belongs to the interview study, not the complete registered-trial number of Beinao-1.

The paper also states that the relevant medical-device study registration number had not yet been issued at the time. This statement describes the research background in the paper; it does not prove that no number existed as of the verification date, nor can the announcement that the registered study had completed enrollment be directly judged as conflicting with it: study initiation, registration disclosure, paper data collection, and publication dates may differ.

### Long-Term Implant and Cumulative-Operation Disclosures

| Disclosure date | Cumulative implants or exploration scale | Cumulative operation and other observations |
| --- | --- | --- |
| 2025-10-23 | 5 cases | Motor and speech-task demonstrations already shown |
| 2026-04-02 | 7 exploratory applications | More than 45,000 hours |
| 2026-06-02 | 16 implants, 16 research centers | More than 55,000 hours; longest implant over 1 year |
| 2026-07-23 | 31 implants | More than 70,000 hours; longest implant over 1 year |
| 2026-08-13 | More than 40 implants | Plan to apply for a registration certificate in early 2027 |
| 2026-10-24 | Stated in the original as more than 44 human implants | More than 170,000 hours; longest implant over 20 months |
| 2026-11-22 | More than 40 human implants | More than 170,000 hours; registered study completed enrollment |

Source: (CIBR, 2025, GCP launch; CIBR, 2026, first GCP implants; Beijing Municipal Government, 2026, June progress; Healtech, 2026, recruitment notice; Beijing Municipal Government, 2026, August progress; CIBR, 2026, major application scenario; People's Daily Online, 2026, conference progress).

These are cumulative disclosures at different dates and must not be added together. The more precise "more than 44" in October and the rougher "more than 40" in November can both hold; a decline in implant count cannot be inferred. Per-person implant dates, device power-on logs, explantation and loss-to-follow-up records have not been obtained, so it cannot be confirmed whether the so-called safe operating hours mean device power-on hours, time implanted in the body, or another metric. The longest implant span cannot be treated as the follow-up duration for all cases.

Cumulative operating hours are an exposure description disclosed by the institution, not equivalent to clinical availability, trouble-free round-the-clock operation, or zero adverse events. Real-world annual failure rates, infection risk, or survival curves cannot be calculated from them.

## Applications and Translation Status

| Application direction | Evidence and applicable boundaries |
| --- | --- |
| Cursor and computer operation | Early functional demonstration; standardized information rate not obtained |
| Robotic-arm operation | Qualitative demonstrations such as grasping; complete continuous-control performance not obtained |
| Hand motor rehabilitation | Entered multicenter registered study; formal primary-endpoint results not obtained |
| Lower-limb walking assistance / rehabilitation | Early case disclosures; assistive devices and concurrent training conditions must be retained |
| Post-stroke hemiplegia | Exploratory application; population-level efficacy not demonstrated |
| Chinese speech-assisted communication | Limited early word/character training data; open vocabulary pending verification |

### Regulatory and Translation Timeline

| Date | Event | Interpretation |
| --- | --- | --- |
| 2025-02 | First human implant | Research use |
| 2025-10-18 | Multicenter GCP launch event | Not equal to marketing approval |
| 2026-03-31 | First two implants in the registered study | Entered standardized clinical-validation stage |
| 2026-10-20 | Selected into the first batch of national major application-scenario projects | Application-scenario support, not a medical-device registration certificate |
| 2026-10-24 | Developer stated all enrollment in the registered study was complete | Not equal to end of follow-up or clinical success |
| 2026-11-28 | CIBR signed a clinical-translation cooperation agreement with Nanfang Hospital of Southern Medical University | Subsequent cooperation, not new efficacy evidence |
| 2027 (planned) | Apply for a medical-device registration certificate and advance pilots | Future plan, not an accomplished fact |

Source: (CIBR, 2025, GCP launch; CIBR, 2026, first GCP implants; CIBR, 2026, major application scenario; CIBR, 2026, Southern Hospital collaboration; Beijing Municipal Government, 2026, June progress).

As of 2026-12-08, this round has not obtained an NMPA marketing-approval announcement, registration certificate, or product insert naming the complete Beinao-1 system. Based on available developer announcements it is recorded as being at the registered-clinical-study stage; no speculative registration number or claim of approved commercial sale is written.

The number of other BCI products approved in Beijing, issuance of related standards, industrial policy, or approvals of other manufacturers cannot serve as marketing authorization for Beinao-1. Public study enrollment conditions should not be used by patients as a formal indication to judge whether they can receive treatment.

## Safety, Reliability, and Applicability Limits

### Existing Safety Observations

In March 2025 the developer reported that the first participants recovered well after surgery; on 2026-04-15 a government-platform repost quoted the clinical team as saying no serious complications had occurred in the previous nine implants. (CIBR, 2025, first human implants; National Science and Technology Innovation Platform, 2026, live-surgery report)

This observation applies only to the cases reported at the time and an unknown follow-up span. Complete AE/SAE definitions, event-level data, device and surgical attribution, independent adjudication, explantation records, and long-term denominators have not been obtained, so it cannot be written that all of the subsequent forty-plus cases had no adverse events. The absence of a retrieved specific failure report does not mean no failure occurred.

### Engineering and Clinical Limitations

| Item | Known and pending-verification boundaries |
| --- | --- |
| Surgical invasiveness | Epidural electrodes avoid direct penetration of brain tissue, but surgical and long-term implant risks remain |
| Tissue compatibility | Flexible design has potential structural advantages; independently verifiable long-term human comparative data are lacking |
| Signal reliability | Effective-channel proportions were disclosed early; long-term per-channel SNR, impedance, and failure statistics not obtained |
| Wireless communication | Wireless connection is known to be used; protocol, packet loss, reconnection, and failure recovery not obtained |
| Energy management | Wireless charging is reported; actual endurance, charging-related temperature rise, and battery-maintenance data insufficient |
| Decoding reliability | Public latency and speech accuracy lack complete test definitions and cannot be directly compared across systems |
| Daily rehabilitation | Requires device fitting and training; independent home setup, actual hours of use, and caregiver burden not fully verified |
| Actuator risks | Cursor, robotic arm, and glove each have different mis-control consequences; safety strategies need separate verification |
| Speech privacy | Language models may alter output content; intent confirmation, false-trigger protection, and privacy-control data not obtained |
| Imaging and maintenance | MRI compatibility, device replacement, explantation, reimplantation, and long-term follow-up requirements pending formal insert |
| Clinical extrapolation | Spinal cord injury, stroke, and ALS differ in mechanism, natural course, and goals; a single efficacy conclusion cannot be shared |

The listed risks are evaluation items raised from system composition and evidence gaps, not a list of events that have occurred.

The interview study at the patient-screening stage suggests that expected benefits, uncertainty, surgical risks, long-term follow-up, and information-access channels should be fully explained. Because that study was single-center, involved 12 people, and required the ability to speak, its results cannot be generalized to all patients completely unable to vocalize. (Kang et al., 2026, Front Hum Neurosci)

## Version Evolution and Reproduction Materials (As Needed)

| Time | Research or translation event |
| --- | --- |
| 2023 | CIBR led the establishment of XinzhiDa to undertake system-engineering translation |
| 2025 | First 128-channel wireless human implants and motor and speech exploration |
| 2025-10 | Multicenter GCP launch |
| 2026-03 | First two implants in the registered study |
| 2026-10 | Major application-scenario selection and disclosure of completed enrollment in the registered study |
| 2026-11 | Formal publication of the qualitative screening-patient study; expanded clinical-translation cooperation |
| 2027 | Registration certificate application planned; results pending verification |

This table is a research-translation history, not a complete hardware-version or production-firmware revision record.

This round has not confirmed a dedicated public human raw ECoG dataset, complete decoder code, production hardware design files, independent engineering test reports, or original result tables of the registered trial for Beinao-1. Disclosed facts can be traced through the institutional announcements and journal articles at the end of the document; the data-availability statement of the qualitative study is not an entry point for obtaining post-implant neural recordings. No independent reproduction was performed.

## Related Nodes (As Needed)

- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/Neuracle NEO BCI System|Neuracle NEO BCI System]]: also an epidural implant approach; channel scale, actuators, and registration status must be evaluated separately.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System|Clinatec WIMAGINE BCI System]]: a comparative object for a wireless epidural recording platform and external decoding.
- [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/UCSF BRAVO Speech BCI Research System|UCSF BRAVO Speech BCI Research System]]: a comparative object for direct speech-decoding tasks and metrics; interface location and connection differ.
- Beinao-2: an independent penetrating platform in the same development system; not included in this node's parameters.

The above are known node names or related topics; actual knowledge-base paths have not been verified, so no unverified bidirectional links are created.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (CIBR, 2025, first human implants) | Chinese Institute for Brain Research. Major breakthrough! "Beinao-1" completed the first human implants of a flexible, high-throughput, semi-invasive wireless fully implanted brain-computer system in the world. | 2025-03-21 | [Original](https://cibr.ac.cn/detail/researchAchievementpaper/502920626c2840769036d322c8aefab4) | Developer institution announcement; main text | System identity, 128 channels, effective channels, and early tasks; not a formal journal paper |
| (China Science Daily, 2025, three early implants) | Shen Chunlei. The third surgery in one month! This technology may let paralyzed patients play the piano again. | Reposted on the CIBR website, 2025-03-24 | [Full repost](https://cibr.ac.cn/detail/cibrNewsnews/d155012d8e014a349b1c4bd6564f272f) | Media interview with direct statements from clinical and development teams; main text | Timing of three implants, early Chinese-decoding values, robotic-arm demonstration; original statistics lacking |
| (CIBR, 2025, GCP launch) | Chinese Institute for Brain Research. "Beinao-1" multicenter GCP clinical trial launched. | 2025-10-23, event 2025-10-18 | [Original](https://cibr.ac.cn/detail/cibrNewsnews/bebf5653a469485484b6f5e814858188) | Developer institution announcement; main text | Five exploratory implants, task progress, and trial launch |
| (CIBR, 2026, first GCP implants) | Chinese Institute for Brain Research. Another step for BCI! "Beinao-1" enters the GCP clinical-validation stage. | 2026-04-02, event 2026-03-31 | [Original](https://www.cibr.ac.cn/detail/cibrNewsnews/22a141927f6847699393d8a611dc0ffa) | Developer institution announcement; main text | First two registered-study implants, seven exploratory cases, and a 36-person plan |
| (National Science and Technology Innovation Platform, 2026, live-surgery report) | National Science and Technology Innovation Center Platform reposting the Future Science City WeChat account. First nationwide public live broadcast! "Beinao-1" implantable BCI surgery completed successfully. | 2026-04-15 | [Original](https://www.ncsti.gov.cn/kjdt/scyq/wlkxc/wldt/202604/t20260415_243942.html) | Government science-and-technology platform reposted report | Epidural structure, 30 kHz, below 100 ms, and nine-case safety observation; not an original specification sheet |
| (Beijing Science and Technology Commission, 2026, industry progress report) | Beijing Municipal Science and Technology Commission and Zhongguancun Science Park Administrative Committee reposting Economic Daily. Beijing Changping's brain science and BCI industry accelerates innovation. | 2026-01-29 | [Original](https://kw.beijing.gov.cn/xwdt/kcyx/xwdtcyfz/202601/t20260129_4474503.html) | Government portal reposted report | Walking with support devices and upper-limb cursor examples; scales and controls not obtained |
| (Beijing Municipal Government, 2026, June progress) | Beijing Municipal Government portal. "Beinao-1" to be piloted nationwide next year. | 2026-06-02 | [Original](https://www.beijing.gov.cn/fuwu/lqfw/gggs/202606/t20260602_4681785.html) | Government portal report | 16 cases, 16 centers, and cumulative hours; promotion is a plan |
| (Healtech, 2026, recruitment notice) | Patient recruitment for the registered clinical trial of the "Beinao-1" intelligent brain-computer system. | Healtech company news, 2026-07-23 | [Original](https://healtech.com.cn/news/info.html?id=491) | Clinical recruitment repost; main text | 31 cases, public enrollment conditions, 26 weeks, and five follow-ups; not a complete registered protocol |
| (Beijing Municipal Government, 2026, August progress) | Beijing Municipal Government portal. "Beinao-1" has completed more than 40 human implants; aims to apply for a certificate in early 2027; Changping continues building a BCI industry highland. | 2026-08-13 | [Original](https://www.beijing.gov.cn/fuwu/lqfw/gggs/202608/t20260813_4821042.html) | Government portal report | Cumulative scale and application plan; not regulatory approval |
| (CIBR, 2026, major application scenario) | Chinese Institute for Brain Research. "Beinao-1" selected into the first national batch of major application-scenario project list. | 2026-10-24, event 2026-10-20 | [Original](https://www.cibr.ac.cn/detail/cibrNewsnews/7242523b4fca4549b9443e6b7dc56fa8) | Developer institution announcement; main text | More than 44 cases, over 20 months and 170,000 hours, completed enrollment; raw denominators and endpoints lacking |
| (People's Daily Online, 2026, conference progress) | Dong Zhaorui. 15 landmark achievements in BCI released in 2026; "Beinao-1" has completed more than 40 human implants. | 2026-11-22 | [Original](https://bj.people.com.cn/n2/2026/1122/c349239-41757495.html) | Conference report | Cross-check of cumulative scale, hours, and registration plan; not an independent clinical report |
| (CIBR, 2026, Southern Hospital collaboration) | Chinese Institute for Brain Research. Announcement of clinical-translation cooperation with Nanfang Hospital of Southern Medical University. | 2026-11-28 | [Original](https://cibr.ac.cn/detail/cibrNewsnews/acfec24811a148bc93f935fb868c73ec) | R\&D institution announcement; retrieved main text | Cooperation and research plan; not actual clinical results, title is a content summary |
| (Kang et al., 2026, Front Hum Neurosci) | Kang X, Zhang H, Zhang T, Qin Y, Li H. Psychological experiences and information needs of patients awaiting eligibility assessment for an implantable brain-computer interface in a clinical trial: a qualitative study. | Front Hum Neurosci 20, 2026-11-18 | [10.3389/fnhum.2026.1965618](https://doi.org/10.3389/fnhum.2026.1965618); [Full text](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2026.1965618/full) | Peer-reviewed qualitative study; Methods 2.2.1 and relevant main text | Epidural recording, no direct brain stimulation, screening-stage experiences; not an implant-efficacy paper |
