---
publish: true
type: system
title: "Neuralink N1 BCI System"
description: "The publicly disclosed system architecture, neural decoding, human study performance, electrode-thread retraction, and clinical translation status of the Neuralink N1 fully implanted wireless intracortical brain–computer interface, distinguishing manufacturer disclosures, research-institution records, and formal scientific evidence."
aliases:
  - "Neuralink N1"
  - "N1 Implant"
  - "N1 System"
  - "Link (Neuralink N1 Implant)"
review_status: needs_review
agent: GPT-6.2
---

# Neuralink N1 BCI System

> **One-sentence introduction:** Neuralink N1 is a fully implanted wireless intracortical brain–computer interface (iBCI) system that records neural activity with flexible microelectrode threads and decodes it into device-control commands via external software; its human clinical studies focus mainly on assistive operation and communication needs for people with severe motor impairment. (Neuralink, 2024, PRIME progress; UCLH, 2026, GB-PRIME progress)

## Quick Understanding

N1 integrates recording electrodes, signal-processing electronics, and a battery into the implanted system, so the user does not need a percutaneous cable to connect to an external computer. Taking digital device control as an example, activity in motor-related cortex is acquired by the implant, transmitted wirelessly, and then converted by the Neuralink Application into operations such as cursor movement and selection. The user can observe on-screen feedback and adjust their control intent. (Neuralink, 2024, PRIME progress; Neuralink, 2024, First participant progress)

Here "fully implanted" describes the placement of the implant and the intracortical electrodes, not that all system components are inside the body: the charger, the device running the decoding software, and the controlled device remain outside the body. Not requiring a percutaneous connection does not mean no external equipment, charging, calibration, or clinical follow-up is needed.

## System Identity and Design Goals

| Item | Verified content |
| --- | --- |
| Developer | Neuralink Corp. |
| Implant | N1 Implant; also called Link by the manufacturer in early human progress updates |
| System category | fully implanted, wireless, intracortical-recording BCI; this node focuses on the publicly disclosed human recording and decoding implementation |
| Main companion components | N1 Charger, Neuralink Application, R1 Robot |
| Main goals | provide digital device control for people with severe motor impairment, and further study communication and assistive actuator control |
| Start of human research | first PRIME participant received an implant in January 2024 |
| Scope of discussion | the 2024 publicly disclosed N1 human research configuration and subsequent clinical and engineering progress explicitly reported up to the verification date |
| Verification date | 2026-12-07 |

Source: (Neuralink, 2024, PRIME progress; Neuralink, 2024, First participant progress; Neuralink, 2026, LINK trial announcement).

### Boundaries of the System and Related Objects

- **N1 Implant**: the implant itself, including the flexible electrode threads and the electronics inside the encapsulation.
- **N1 BCI System**: the object of this node, including the implant, external charging and decoding components, and task-related control interfaces.
- **R1 Robot**: the surgical robot that assists in implanting the electrode threads; not an online neural decoder or assistive robotic arm during everyday use.
- **Telepathy**: the manufacturer's name for digital-device-control capabilities and product direction; not directly a synonym for all N1 research indications and hardware versions.
- **PRIME, CONVOY, VOICE, LINK**: names of clinical studies investigating, respectively, device control, assistive devices, speech communication, and a pivotal clinical evaluation; they should not be regarded as hardware models.
- **Blindsight**: another development project aimed at vision restoration; its stimulation functions and regulatory determinations are not direct evidence for this node's motor/speech recording implementation.

Source: (Neuralink, 2024, PRIME progress; Neuralink, 2024, CONVOY announcement; Neuralink, n.d., Speech; Neuralink, 2026, LINK trial announcement; Neuralink, 2024, Blindsight designation).

The System A and System B reported in Neuralink's 2019 technical paper were early development recording systems, including wired transmission configurations and animal experiments, and are not a complete description of the current human N1 system. (Musk & Neuralink, 2019, J Med Internet Res) This node does not attribute that paper's chip specifications, sampling rate, or maximum channel count directly to the human N1.

## System Architecture and Key Components

### Publicly Disclosed Human N1 Configuration

| Module or specification | Function/parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Neural interface | 1,024 electrodes distributed over 64 independently implantable flexible electrode threads | 2024 PRIME disclosed N1 configuration; a designed electrode count, not equal to the actual effective channel count in humans | (Neuralink, 2024, PRIME progress) |
| Implantation site | intracortical electrodes, implant body seated in a cranial opening and covered by the scalp | motor-related cortical target of the first PRIME participant; speech-study targets should not be conflated with it | (Neuralink, 2024, PRIME progress) |
| Signal electronics | custom low-power electronics on the implant side that process neural signals | functional-level description on the official site; clinical hardware revision numbers and circuit details not verified | (Neuralink, n.d., Technology) |
| Encapsulation | described by the manufacturer as a hermetic, biocompatible enclosure | official design description; no quantitative hermeticity, lifetime, or human failure-rate report obtained | (Neuralink, n.d., Technology) |
| Wireless communication | transmits neural data to external software | 2024 human system functional-level architecture; actual protocol, frequency band, and throughput not verified | (Neuralink, 2024, PRIME progress) |
| Power supply | implanted battery with an external inductive charger | N1 Charger; no charging connection through the skin | (Neuralink, 2024, PRIME progress) |
| External application | Neuralink Application, decodes neural data and generates control outputs | 2024 digital device control configuration | (Neuralink, 2024, PRIME progress) |
| Implantation robot | R1 Robot; positioning, vision and optical coherence tomography–related optics, dedicated insertion needle | official architecture description; a surgical-assist component, not an online control component | (Neuralink, n.d., Technology) |

1,024 / 64 = 16, the average number of electrodes per thread in this disclosed configuration; it does not mean all electrodes record independently distinguishable neuronal signals. The first participant did experience a reduction in effective electrodes, showing that physical electrode count and usable signal channel count must be distinguished. (Neuralink, 2024, First participant progress)

### External Interface and Conditions of Use

Early human control implementations used a personal computer and its applications as the main interaction target. Later studies expanded respectively to an assistive robotic arm and speech output; this does not mean all participants have identical functions. The VOICE recruitment page also describes wireless charging and about four hours of operation on a full charge, and notes that use can continue while charging; this is the usage instruction on that recruitment page, not an independent battery-life test uniformly applicable to all N1 hardware versions. (Neuralink, 2024, Second participant progress; Neuralink, 2024, CONVOY announcement; Neuralink, n.d., Speech)

**Clinical N1 specifications not yet verified:** electrode materials and geometric dimensions of each hardware revision, sampling rate, quantization bits, analog front-end bandwidth, detailed implementation of on-chip feature computation, wireless protocol and actual data rate, end-to-end control latency, battery capacity and long-term degradation, encryption and access-control schemes. Early development papers or other chip papers cannot automatically fill these gaps.

## Data and Control Flow

### Digital Device Control Implementation

Based on the manufacturer's public system diagram and early human reports, the functional flow is:

```mermaid
flowchart TD
    A["Attempted hand movement / control intent"] --> B["Intracortical flexible electrode recording"]
    B --> C["N1 implant-side signal processing"]
    C --> D["Wireless neural data transmission"]
    D --> E["External Neuralink Application decoding"]
    E --> F["Cursor movement, click, and other commands"]
    F --> G["Computing device and applications"]
    G --> H["Visual task feedback"]
    H --> A
    I["N1 Charger"] -. inductive charging .-> C
```

The figure is a functional-level summary, based on (Neuralink, 2024, PRIME progress, Fig. 01–02; Neuralink, 2024, First participant progress). The charging relationship is not a neural data transmission path. R1 participates only during implantation and is not in the real-time decoding loop.

The first participant's preoperative functional magnetic resonance imaging (fMRI) was used to locate the precentral gyrus region associated with attempted arm/hand movements. After implantation, decoding software mapped recordable neural activity to cursor behavior; the manufacturer reported that different click types had been achieved. Public materials do not give the training sample size, model weights, feature time window, calibration algorithm, or all online adaptation strategies needed to fully reproduce this version. (Neuralink, 2024, PRIME progress; Neuralink, 2024, First participant progress)

Visual feedback constitutes the human–machine control loop but is not equivalent to writing touch sensation directly through cortical stimulation. One should not label this digital control system a verified bidirectional sensorimotor BCI merely because other Neuralink projects involve stimulation.

### Extended Control

The robotic arm study connects N1 output to an assistive actuator; its joint control dimensions, shared-control strategy, and proportion of autonomous execution must be determined from materials on the specific CONVOY implementation, and BrainGate robotic-arm experiment parameters cannot be applied by analogy. The speech study targets speech-related brain activity and explores text or synthesized speech output, belonging to a different task and decoding configuration. (Neuralink, 2024, CONVOY announcement; Neuralink, n.d., Speech)

## Actual Validation and System Performance

### Evidence Hierarchy and Statistical Scope

The current N1 human results obtained this round come mainly from manufacturer clinical progress, reports from participating hospitals, and conference-material entry points. They can establish that specific tasks, observations, and disclosures occurred, but are not equivalent to a peer-reviewed complete human efficacy and safety study. Animal or engineering results from early development papers are listed separately in the version-evolution section.

### 2024: Cursor Control in the First PRIME Participant

The manufacturer reported that the first participant received an N1 implant in January 2024 at Barrow Neurological Institute and subsequently used it for computer and gaming operations. The May 8, 2024 progress report listed the following data:

| Indicator | Reported value and limiting condition |
| --- | --- |
| Grid-task performance in the first research session | 4.6 bit/s |
| Grid-task performance later achieved | 8.0 bit/s |
| Cumulative use in a specific week | 69 hours, of which 35 hours were research sessions and 34 hours personal use |
| Functions reported | cursor operation, different click types, applications such as web browsing and games |

Source: (Neuralink, 2024, First participant progress, Fig. 02–04).

Here bit/s (BPS) is a behavioral performance metric based on a grid target-selection task, not the wireless link bit rate; 69 hours is cumulative use in a single week, not the duration of a single charge. The original report did not provide trial-by-trial data sufficient to independently recompute all results. 8.0 bit/s is a reported achieved performance, not an average over all use time. During this period there was performance decline due to electrode-thread retraction; see the safety section.

### 2024: Second PRIME Participant and Complex Digital Applications

An August 21, 2024 manufacturer progress report stated that the second participant began operating a cursor less than five minutes after the first connection in that session, and afterward used CAD software to design objects; a gaming example used both N1 and a mouth-controlled Quadstick. (Neuralink, 2024, Second participant progress)

This result shows that assistive input can be combined with existing software and other input devices, but is insufficient to prove that all gaming operations were achieved by N1 alone. This timing metric also excludes surgery, rehabilitation, and all system deployment processes. The report did not provide a full controlled trial or a recomputable performance distribution.

### 2025–2026: Robotic Arm and Real-Life Applications

CONVOY was announced as launched in November 2024. Barrow's 2025 institutional review confirmed that one PRIME participant was also enrolled in CONVOY and operating an assistive robotic arm; a 2026 hospital case description further recorded the experience of its use. A January 2026 manufacturer progress update also reported another participant performing tasks such as drinking with the aid of an assistive robotic arm. (Neuralink, 2024, CONVOY announcement; Barrow, 2025, Annual review; Barrow, 2026, Robotic arm case; Neuralink, 2026, Two-year progress)

These materials are specific human functional demonstrations and hospital cases, not systematic evaluations of robotic-arm grasp success rate, collision risk, or long-term independent operation. This round did not obtain CONVOY's complete task statistics, control conditions, and control protocols, so unverified degrees of freedom, completion times, or success rates are not filled in.

### 2026: Expanded Research Sample and Decoding Performance Progress

| Disclosure date | Result | Source and limitation |
| --- | --- | --- |
| 2026-01-28 | Manufacturer reported that global research had enrolled 21 participants | (Neuralink, 2026, Two-year progress); cross-study count, not a single PRIME cohort |
| 2026-01-29 | UK GB-PRIME had seven participants | (UCLH, 2026, GB-PRIME progress); clinical-institution record, not seven additional participants independent of the global count |
| 2026-01-28 | Manufacturer reported one participant's first-week grid task exceeding 10 bit/s; a finger-input study reporting a peak of 40 words/minute | (Neuralink, 2026, Two-year progress); achieved values on specific tasks, complete statistics and error rates not obtained |
| 2026-10-01 | Official engineering update index reported self-supervised pretraining and a 11.32 bit/s record | (Neuralink, 2026, Engineering update index); the target article body was not successfully obtained, only the index disclosure is retained, participant, model, and test conditions not verified |
| 2026-11-25 | Manufacturer reported over 30 implanted participants cumulatively across early feasibility studies in the US, Canada, and the UK | (Neuralink, 2026, LINK trial announcement); not the current precise global count, number completing follow-up, or an independent efficacy-analysis sample size |

Cumulative counts from different dates cannot be added together, nor can peak BPS replace average ability, stability, or clinical benefit. Word/character rates, error rates, and grid-task information rates used in different study tasks cannot be compared directly. The complete text corresponding to 11.32 bit/s was not obtained, so this value is retained only as a pending-review manufacturer engineering announcement, not as an independently verified quantitative conclusion.

### 2026: Speech Neuroprosthesis Research

Neuralink's VOICE study investigates N1 for text and synthesized speech output in people with severe speech impairment. The official research index listed on 2026-10-23 a study titled _Real-Time Communication Restoration in ALS with a Fully Implanted [[TBF-BS/EN/05_Applications and Translation/Neuroengineering/Speech Brain-Computer Interface|Speech Brain-Computer Interface]]_; the NEALS annual meeting program confirmed a same-titled report as poster 220, and the journal _Muscle & Nerve_ has proceedings for that meeting. (Neuralink, n.d., Speech; Neuralink, 2026, Research update index; NEALS, 2026, Poster catalog; Muscle & Nerve, 2026, NEALS meeting proceedings)

This round did not obtain the single abstract body or the complete research report, so its speed, error rate, sample, and evaluation conditions cannot be verified; specific speech rates from secondary reports are not adopted. The existence of a conference presentation cannot replace a complete peer-reviewed human study, nor prove that real-time speech function has been widely deployed.

## Application and Translation Status

### Demonstrated Functions and Research Goals

| Application | Current evidence and boundaries |
| --- | --- |
| Digital device control | human use records exist, mainly cursor, click, software, and web operations; complete cohort clinical efficacy report not obtained. (Neuralink, 2024, First participant progress) |
| Complex software and gaming | CAD and gaming cases exist, some tasks combined with other assistive input devices. (Neuralink, 2024, Second participant progress) |
| Assistive robotic arm | CONVOY has specific human demonstrations and hospital reports; systematic quantitative results not obtained. (Barrow, 2025, Annual review; Barrow, 2026, Robotic arm case) |
| Speech output | VOICE is in the clinical research stage, with a conference report entry; complete performance results not verified this round. (Neuralink, n.d., Speech; NEALS, 2026, Poster catalog) |
| Wheelchair and more device control | belong to extended research/development directions; no specific clinical evidence sufficient to confirm safe, effective, and generally available use has been obtained. |

Digital control and assistive actuation are mainly functional substitution; they should not be interpreted as repair of damaged neural pathways or restoration of natural limb movement. Real-life cases support the functional performance of specific users and cannot directly prove population-wide quality-of-life improvement or reduced caregiving burden.

### Clinical Research and Registry Entry Points

The table below is based mainly on manufacturer and hospital research materials obtained; registry links are for further checking and do not represent that the current complete text of each record has been obtained.

| Study | Region/research goal | Status or verified fact |
| --- | --- | --- |
| PRIME ([NCT06429735](https://clinicaltrials.gov/study/NCT06429735)) | US; first-in-human early feasibility study evaluating preliminary safety of N1 and R1 and device-control function | recruitment announced 2023; human implantation began 2024. (Neuralink, 2024, PRIME progress) |
| CAN-PRIME | Canada; human early feasibility study | manufacturer announced Health Canada research permission in November 2024; the 2026 LINK announcement mentions Canadian research. (Neuralink, 2024, CAN-PRIME announcement; Neuralink, 2026, LINK trial announcement) |
| GB-PRIME | UK; preliminary safety and functional evaluation of N1 | 2026-01-29 UCLH reported seven participants and research regulatory permission. (UCLH, 2026, GB-PRIME progress) |
| CONVOY ([NCT06710626](https://clinicaltrials.gov/study/NCT06710626)) | US; N1 control of assistive devices (including investigational robotic arms) | launch announced 2024-11-24, allowing PRIME participants to cross over; subsequent human cases exist. (Neuralink, 2024, CONVOY announcement; Barrow, 2025, Annual review; Registry reprint, 2026, CONVOY) |
| VOICE ([NCT07224256](https://clinicaltrials.gov/study/NCT07224256)) | US; communication function and safety research for severe speech impairment | manufacturer recruitment page showed recruiting on the verification date; listed center is UT Southwestern Medical Center. (Neuralink, n.d., Speech) |
| LINK Pivotal Study | US; digital-control safety, efficacy, and daily functional outcomes in people with severe ALS paralysis | 2026-11-25 manufacturer announced FDA permission to launch a pivotal trial with recruitment open; no independent original FDA permission letter, complete protocol, or registry number obtained. (Neuralink, 2026, LINK trial announcement) |

Browser verification was encountered when accessing PRIME and other ClinicalTrials.gov records this round. Third-party registry reprints were not treated as independent original results, nor was a unified confirmation made of each study's precise recruitment status, planned sample size, primary endpoints, and estimated completion time as of 2026-12-07. Other registries such as UAE-PRIME (NCT06992596) were found in searches but their complete records were not successfully verified, so they are not expanded here.

### US Regulatory Boundaries

- May 2023: manufacturer reported FDA permission to conduct the first-in-human study; recruitment began September 2023. (Neuralink, 2024, PRIME progress)
- May 1, 2025: manufacturer announced FDA Breakthrough Device designation for the speech-restoration direction. (Neuralink, 2025, Speech designation)
- November 25, 2026: manufacturer announced FDA permission to launch the LINK pivotal clinical trial evaluating safety and efficacy in people with severe paralysis from ALS. (Neuralink, 2026, LINK trial announcement)

Breakthrough Device designation is intended to accelerate development and review and does not replace marketing authorization; being allowed to conduct a pivotal trial is not the same as having passed it. (FDA, 2026, Breakthrough Devices Program) No marketing authorization document for the named N1 system was obtained this round, and the manufacturer's VOICE page still explicitly marked the device as investigational on the verification date. Therefore this node records it as a clinical research system and does not list it as a product approved for commercial sale. (Neuralink, n.d., Speech)

The designation announced in September 2024 for the Blindsight direction should not be merged into the regulatory evidence for N1 digital control or speech restoration. (Neuralink, 2024, Blindsight designation)

## Safety, Reliability, and Applicability Limits

### Electrode-Thread Retraction Observed

In May 2024 the manufacturer confirmed that, after surgery, some electrode threads of the first participant retracted from brain tissue, accompanied by a reduction in effective electrode count and a decline in cursor-control performance. Signal processing, decoding, and interaction software were then adjusted, and behavioral control performance was reported to recover and exceed earlier levels. (Neuralink, 2024, First participant progress, Fig. 04)

An August 2024 report stated that the second participant used mitigation measures such as reducing intraoperative brain movement and decreasing the gap between the implant and the brain surface; as of that report, no electrode-thread retraction had been observed in the second participant. (Neuralink, 2024, Second participant progress)

What recovered above was task performance; it is not equivalent to reimplanting the retracted electrodes or restoring all signals. Complete technical reports on the exact number of retracted threads, the time course of effective electrodes, and the root cause for the first participant were not obtained; system specifications cannot be filled in from media estimates, nor can the early observation in the second case be interpreted as a permanent solution to retraction.

### Safety Disclosures as of Specific Dates

In January 2026 the manufacturer stated that its records at that time contained no device-related serious adverse events, and reported that after implementing mitigation measures, 18 of the subsequent 20 participants achieved higher signal quality. (Neuralink, 2026, Two-year progress)

This is the manufacturer's aggregate statement as of that update; this round did not obtain the complete AE (adverse event)/SAE (serious adverse event) table, attribution and severity determination methods, observation person-time, loss to follow-up, and implant explantation records. Therefore a rigorous incidence rate cannot be calculated, risk cannot be proven absent, and the statement cannot be extended to all participants through December 2026. Improved signal quality is also not equivalent to verified long-term clinical safety.

### Main Limitations

| Item | Evidence boundary |
| --- | --- |
| Surgery and long-term implantation | requires neurosurgical implantation; participating institutions confirm the device is in a research-use context. Complete surgery-related complications and long-term safety statistics not yet obtained. (UCLH, 2026, GB-PRIME progress) |
| Electrode stability | retraction and reduced usable recordings have occurred, and individual decoding performance also varies; long-term stability requires continued evaluation. (Neuralink, 2024, First participant progress; Neuralink, 2026, Two-year progress) |
| Charging and conditions of use | an external charging requirement exists; VOICE instructions give about four hours of operation on a full charge, and battery life cannot be presumed for all versions. (Neuralink, n.d., Speech) |
| Individual adaptation | the manufacturer reported inconsistent performance between participants; different anatomical conditions and disease stages may be related, but a general predictive relationship is not yet established. (Neuralink, 2026, Two-year progress) |
| Failure and maintenance | complete failure modes, communication-interruption rate, failure-recovery strategies, and long-term outcomes of implant replacement/explantation not obtained. |
| Data security | detailed protection of neural data transmission, access permissions, software-update security, and cybersecurity testing materials not verified. |
| Population generalization | existing cases cannot establish overall efficacy across etiologies, disease stages, and use environments. LINK's research goals include further evaluating such outcomes. (Neuralink, 2026, LINK trial announcement) |

Unobtained risk information does not mean risk is absent; nor should potential risks be written as specific N1 adverse events that have already been observed.

## Version Evolution and Reproduction Materials (As Needed)

### Early Development Systems and Human Configuration

The formally published 2019 technical paper describes two wired development recording systems: System A was a 1,536-channel design of which 1,344 channels could be recorded simultaneously; System B could record all 3,072 channels simultaneously. The paper's electrophysiological validation was performed in rats. (Musk & Neuralink, 2019, J Med Internet Res, Table 2, Electrophysiology)

This is not the specification of the 2024 human N1 configuration, nor can it serve as evidence of long-term human efficacy. The 2024 PRIME announcement stated that N1 at that time was a fully implanted wireless design with 1,024 electrodes / 64 threads. (Neuralink, 2024, PRIME progress)

A January 2026 announcement described a future development direction of increasing the electrode count to about 3,000; a June 30, 2026 official update index reported the first performance in a human clinical study of preserving the dura mater and implanting electrode threads through it. The former was a plan at that time, the latter a surgical progress reported by the manufacturer; a complete technical report on the latter was not obtained, so it cannot be determined that all N1 units have been upgraded or that the new procedure has been verified to have lower long-term risk. (Neuralink, 2026, Two-year progress; Neuralink, 2026, Company update index)

### Public Verification Entry Points

- Original paper on the 2019 development system: [journal full text](https://www.jmir.org/2019/10/e16194), including early hardware and animal experiments.
- 2024 clinical system architecture: [PRIME Study Progress Update](https://neuralink.com/updates/prime-study-progress-update/), Fig. 01–02.
- Human tasks and retraction report: [First participant progress](https://neuralink.com/updates/prime-study-progress-update-user-experience/) and [Second participant progress](https://neuralink.com/updates/prime-study-progress-update-second-participant/).
- Clinical research updates: [Neuralink Clinical Trials](https://neuralink.com/trials/) and the registry entry points for each study.

This round did not obtain the current complete N1 device design files, raw clinical neural recordings, complete decoding software, and training data, and did not actually reproduce experiments. The 2019 paper and manufacturer demonstration materials are insufficient to independently reconstruct the human N1. Subsequent hardware serial numbers and software revisions were not fully verified, so a unified version table is not constructed here.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Musk & Neuralink, 2019, J Med Internet Res) | Musk E, Neuralink. An Integrated Brain-Machine Interface Platform With Thousands of Channels. | J Med Internet Res 2019;21(10):e16194 | [10.2196/16194](https://doi.org/10.2196/16194) | early original technical paper; relevant sections of the main text | Table 2, Electrophysiology: development system and animal experiments; not clinical N1 specifications. Note e16321 is a commentary record, not this paper's DOI |
| (Neuralink, 2024, PRIME progress) | Neuralink. PRIME Study Progress Update. | official clinical progress | [original](https://neuralink.com/updates/prime-study-progress-update/) | formal manufacturer disclosure; main text | 1,024 electrodes, 64 threads, N1/R1/charger/software, human research launch and first implant; not a complete clinical report |
| (Neuralink, n.d., Technology) | Neuralink. Technology. | official technology introduction; verified 2026-12-07 | [original](https://neuralink.com/technology/) | manufacturer technical description; main text | encapsulation, power, electronics, and robot modules; not a complete specification sheet |
| (Neuralink, 2024, First participant progress) | Neuralink. PRIME Study Progress Update — User Experience. | 2024-05-08 | [original](https://neuralink.com/updates/prime-study-progress-update-user-experience/) | manufacturer human-observation report; main text | BCI Use, Fig. 02–04: task BPS, use duration, retraction, and software mitigation; single case |
| (Neuralink, 2024, Second participant progress) | Neuralink. PRIME Study Progress Update — Second Participant. | 2024-08-21 | [original](https://neuralink.com/updates/prime-study-progress-update-second-participant/?trk=article-ssr-frontend-pulse_little-text-block) | manufacturer human-observation report; main text | CAD, combined gaming input, retraction mitigation, and short-term observation; single case |
| (Neuralink, 2024, CONVOY announcement) | Neuralink. CONVOY Study Launch. | 2024-11-24 | [original](https://neuralink.com/updates/convoy-study-launch/) | manufacturer clinical study announcement; main text | assistive robotic-arm study and crossover enrollment; not complete results |
| (Neuralink, 2024, CAN-PRIME announcement) | Neuralink. CAN-PRIME Study Launch. | November 2024 | [original](https://neuralink.com/updates/can-prime-study-launch/) | manufacturer clinical study announcement; public abstract | manufacturer disclosure of Canadian research permission; original permission document not obtained |
| (Neuralink, 2024, Blindsight designation) | Neuralink. Neuralink Receives Breakthrough Device Designation for Blindsight. | 2024-09-17 | [original](https://neuralink.com/updates/neuralink-receives-breakthrough-device-designation-for-blindsight/) | manufacturer regulatory announcement; title and public record | used to distinguish the vision-restoration project; not direct clinical evidence for this node |
| (Neuralink, 2025, Speech designation) | Neuralink. Neuralink Receives Breakthrough Device Designation for Speech. | 2025-05-01 | [original](https://neuralink.com/updates/neuralink-receives-breakthrough-device-designation-for-speech/) | manufacturer regulatory announcement; main text | speech-restoration designation; not marketing authorization |
| (Barrow, 2025, Annual review) | Barrow Neurological Institute. 2025 Wrapped: Our Year in Review. | hospital official annual review | [original](https://www.barrowneuro.org/about/news-and-articles/in-the-news/2025-wrapped-our-year-in-review/) | participating-institution description; public abstract | CONVOY participant operating an assistive robotic arm; no overall trial results |
| (Barrow, 2026, Robotic arm case) | Barrow Neurological Institute. Barrow Patient Begins to Reclaim Independence With Neuralink Robotic Arm. | hospital official case story; 2026 | [original](https://www.barrowneuro.org/about/news-and-articles/patient-stories/barrow-patient-begins-to-reclaim-independence-with-neuralink-robotic-arm-after-spinal-cord-injury/) | hospital case; public abstract | human robotic-arm use experience, not an independent clinical efficacy trial |
| (Neuralink, 2026, Two-year progress) | Neuralink. Two Years of Telepathy. | 2026-01-28 | [original](https://neuralink.com/updates/two-years-of-telepathy/) | manufacturer human-research progress; main text | 21 participants, individual tasks, signal and safety disclosures, development plans; no complete statistics or adverse-event table |
| (UCLH, 2026, GB-PRIME progress) | NIHR UCLH Biomedical Research Centre. Seven patients now participating in Neuralink trial. | 2026-01-29 | [original](https://www.uclhospitals.brc.nihr.ac.uk/news/seven-patients-now-participating-neuralink-trial) | participating clinical institution; main text | UK research participant count, research purpose, research permission; not marketing authorization or complete results |
| (Neuralink, n.d., Speech) | Neuralink. Speech. | official recruitment page; verified 2026-12-07 | [original](https://neuralink.com/trials/speech-restoration/) | manufacturer clinical recruitment description; main text | VOICE goals, registry number, research status, charging and investigational-device description |
| (Neuralink, 2026, Engineering update index) | Neuralink. Engineering Updates — Pretraining on 50,000 Hours of Unlabeled Brain Data. | entry dated 2026-10-01 | [index](https://neuralink.com/updates/engineering/); [article entry](https://neuralink.com/updates/pretraining-on-50000-hours/) | manufacturer engineering index; article body not obtained | only confirms the 11.32 BPS disclosure; complete research conditions not verified |
| (Neuralink, 2026, Research update index) | Neuralink. Research Updates — Real-Time Communication Restoration in ALS with a Fully Implanted [[TBF-BS/EN/05_Applications and Translation/Neuroengineering/Speech Brain-Computer Interface\|Speech Brain-Computer Interface]]. | entry dated 2026-10-23 | [index](https://neuralink.com/updates/research/) | manufacturer research index | conference research entry; does not support specific performance data |
| (NEALS, 2026, Poster catalog) | Northeast ALS Consortium. 2026 Annual Meeting Poster Abstracts, poster 220. | annual meeting poster catalog | [meeting catalog](https://meeting.neals.org/2026-poster-abstracts-2) | official conference-organizer catalog | confirms a same-titled speech research report was listed in the meeting; poster body not obtained |
| (Muscle & Nerve, 2026, NEALS meeting proceedings) | Proceedings of the 25th Annual Meeting of the Northeast ALS Consortium. | Muscle & Nerve, 2026 | [10.1002/mus.70436](https://doi.org/10.1002/mus.70436) | conference proceedings; publication record | confirms the proceedings entry; corresponding single abstract body not obtained |
| (Neuralink, 2026, Company update index) | Neuralink. Company Updates — Our First Transdural Procedure. | entry dated 2026-06-30 | [index](https://neuralink.com/updates/company/) | manufacturer company index | disclosure of the first transdural procedure; not a complete safety study |
| (Neuralink, 2026, LINK trial announcement) | Neuralink. Neuralink Receives FDA Approval to Launch LINK Pivotal Study. | 2026-11-25 | [original](https://neuralink.com/updates/neuralink-receives-fda-approval-to-launch-link-pivotal-study/) | manufacturer clinical and regulatory announcement; main text | disclosure of pivotal-trial launch permission, goals, and cumulative count; no original FDA letter or trial results obtained |
| (Registry reprint, 2026, CONVOY) | CenterWatch. Control of Assistive Devices Via Brain-Computer Interface Technology. | NCT06710626; page marked updated 2026-11-09 | [reprint record](https://www.centerwatch.com/clinical-trials/listings/NCT06710626/control-of-assistive-devices-via-brain-computer-interface-technology?activelyRecruiting=false\&id=160\&page=81\&slug=amyotrophic-lateral-sclerosis-als) | registry reprint; public abstract | supplementarily checks CONVOY registry number and research purpose; not the original registry or results |
| (FDA, 2026, Breakthrough Devices Program) | U.S. Food and Drug Administration. Breakthrough Devices Program. | FDA official site; verified 2026-12-07 | [official description](https://www.fda.gov/medical-devices/how-study-and-market-your-device/breakthrough-devices-program) | regulator's official description | distinction between Breakthrough Device designation and marketing authorization; not an N1-specific permission document |
