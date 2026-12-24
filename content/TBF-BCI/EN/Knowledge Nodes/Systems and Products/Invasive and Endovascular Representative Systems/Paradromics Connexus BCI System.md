---
publish: true
type: system
title: "Paradromics Connexus BCI System"
description: "The system composition, neural decoding, long-term animal recording, human speech communication, and Connect-One clinical-translation evidence of the Paradromics Connexus fully implanted intracortical microelectrode brain–computer interface."
aliases:
  - "Connexus BCI"
  - "Connexus Brain-Computer Interface"
  - "Connexus Direct Data Interface"
review_status: needs_review
agent: GPT-6.2
---

# Paradromics Connexus BCI System

> **One-sentence introduction:** Connexus is a fully implanted wireless intracortical brain–computer interface (iBCI) developed by Paradromics that records neural activity through penetrating cortical microelectrodes, with an external computing system decoding speech-related information and device-control intent; it is currently used mainly in assistive communication clinical research for people with severe motor impairment. (Paradromics, n.d., Connexus; University of Michigan Health, 2026, First long-term implant)

## Quick Understanding

The brain interface of Connexus consists of dense microelectrodes that record the electrical activity of nearby neuronal populations; the brain component connects via an internal lead to a subcutaneous chest transceiver, which then transmits data through intact skin to an external receiver and computing device. The system attempts to convert neural activity generated when the user attempts to speak into text or synthesized speech. (Paradromics, n.d., Connexus; Paradromics, n.d., Connect-One)

It uses penetrating intracortical recording rather than cortical-surface ECoG or endovascular recording. Fully implanted means the long-term-indwelling neural interface and electronic components require no percutaneous connection, not that all components for computing, power, communication, and user interaction are inside the body; the chest-worn receiver and external computing device remain part of the disclosed clinical architecture.

## System Identity and Design Goals

| Item | Verified content |
| --- | --- |
| Developer | Paradromics Inc. |
| System name | Connexus Brain-Computer Interface (Connexus BCI); the name Connexus Direct Data Interface was also used earlier |
| Neural interface category | penetrating intracortical microelectrode array |
| Clinical research goals | decoding of speech- and language-related activity, synthesized speech, text communication, and computing-device control |
| Target population | people with severely impaired voluntary motor ability and marked speech impairment |
| Corresponding human study | Connect-One Early Feasibility Study, NCT07357428 |
| Scope of this node | 2025 temporary human recordings, 2026 long-term human implant studies, and related preclinical evidence |
| Verification date | 2026-12-07 |

Source: (Paradromics, n.d., Connexus; UC Health, n.d., Connect-One registry; University of Michigan Health, 2026, First long-term implant).

### Boundaries with Related Studies and Products

- Connexus: the clinical investigational device system discussed in this node.
- Cortical Module: the recording component implanted in the brain, not the complete system.
- Argo: an earlier large-scale neural-recording platform published by the Paradromics team, using microwire arrays and CMOS electronics; its specifications and animal data cannot be attributed directly to the human Connexus. (Sahasrabuddhe et al., 2021, J Neural Eng)
- Connect-One: the name of the clinical study, not an implanted device model.
- Convey: the manufacturer's user-facing communication and computer-control system, explicitly mentioned in the 2026 protocol-expansion announcement; a future list of compatible devices should not be regarded as verified functionality. (Paradromics, 2026, Personal device expansion)
- Tempo: another pipeline product listed on the official site, not included in this node's human Connexus configuration.

This node centers on verifiable clinical configuration. The module-expansion capability, theoretical channel count, and promotional performance comparisons of early technology platforms are not established specifications of the clinical system.

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Brain interface | 421 microelectrodes | Connexus device configuration disclosed on the official site and by clinical institutions in 2026 | (Paradromics, n.d., Connexus; University of Michigan Health, 2026, First long-term implant) |
| Electrode recording depth | about 1.5 mm | current official description; preclinical studies also used this depth | (Paradromics, n.d., Connexus; Paradromics, 2025, Preclinical research) |
| Electrode diameter | about 40 μm | manufacturer-described sheep auditory cortex research module; not presumed identical for all human electrode revisions | (Paradromics, 2025, Preclinical research) |
| Electrode spacing | 300 μm | configuration of the 2025 SONIC preclinical engineering analysis | (Paradromics, n.d., SfN Part 2) |
| Brain encapsulation | hermetic-sealed design | manufacturer product description; not equivalent to proven ten-year human reliability | (Paradromics, n.d., Connexus) |
| Internal interconnect | flexible lead (Extension Lead) | between the brain interface and the chest electronics | (Paradromics, n.d., Connexus; Paradromics, 2025, Preclinical research) |
| Implanted transceiver | Internal Transceiver, placed subcutaneously in the chest | 2026 human study architecture | (University of Michigan Health, 2026, First long-term implant) |
| External receiver | chest-worn receiving component connected to an external computer | Connect-One recruitment description | (Paradromics, n.d., Connect-One) |
| Decoding and interaction | converts speech-related neural activity into text and synthesized sound; Convey provides user interaction | corresponds to 2026 human study demonstrations and software-expansion announcements | (Paradromics, 2026, Real-time speech; Paradromics, 2026, Personal device expansion) |

The microelectrode count is not equal to the number of successfully isolated single neurons, nor to the actual number of effective recording channels. The SONIC engineering analysis reported a channel-pruning experiment from 1 to 420 electrodes; the analysis denominator of that study and the clinically labeled 421 electrodes should be kept separate, and the specific reason for the difference of one was not verified.

Public materials are still insufficient to uniquely determine the clinical version's ADC bit depth, per-channel sampling rate, effective-channel fraction, wireless protocol and throughput, specific power-supply method and consumption, thermal management, complete model architecture, external computer model, and end-to-end latency. Therefore Argo's sampling parameters or metrics from other research systems are not cited to fill these gaps.

## Data and Control Flow

### Speech and Computer Interaction

Based on the official site and clinical demonstrations, the functional relationships can be summarized as follows:

```mermaid
flowchart TD
    A["Attempted speech"] --> B["Intracortical microelectrodes"]
    B --> C["Cortical module"]
    C --> D["Implanted extension lead"]
    D --> E["Chest transceiver"]
    E --> F["External receiver"]
    F --> G["Neural decoding on external computer"]
    G --> H["Text and synthesized speech"]
    G --> I["Computer control: study target"]
    H --> J["Visual and auditory feedback"]
    J --> A
```

The figure is a functional-level summary, not a physical circuit diagram. Text and synthesized speech have a first-in-human demonstration; computer control is a clinical research goal, and completion of all control tasks cannot be inferred from the speech demonstration. (Paradromics, n.d., Connexus; Paradromics, 2026, Real-time speech; UC Health, n.d., Connect-One registry)

Preclinical studies disclosed an example of feature extraction that filters the neural spike band and computes threshold-crossing events. Time series from multiple channels can enter subsequent model analysis; threshold crossing is not synonymous with reliable identity identification of each neuron. (Paradromics, 2025, Preclinical research) This round did not obtain the complete clinical decoding algorithm, so the preclinical feature pipeline cannot be directly identified as the sole implementation of the first speech system.

In September 2026 the manufacturer reported observing distinct neural activity patterns associated with attempted speech and imagined speech in the first participant. The distinction between the two types of activity has research value, but observing distinguishable patterns is not equivalent to having verified accurate decoding of arbitrary inner speech. The original report also did not specify the task conditions and independent statistical results for each type in the free-communication demonstration. (Paradromics, 2026, Real-time speech)

Visual text and synthesized speech constitute external feedback. There is no direct evidence obtained this round that this clinical implementation can write artificial sensation to the user through cortical stimulation, so it is not described as a verified bidirectional cortical interface.

## Actual Validation and System Performance

### 2020–2021: Related Microwire Technology and the Argo Research Platform

A study by Obaid et al. published in Science Advances demonstrated a method of integrating microwire arrays with CMOS readout chips, providing a technical basis for scalable acquisition of neural electrical activity. (Obaid et al., 2020, Sci Adv)

Sahasrabuddhe et al. reported in the original Argo study:

| Indicator | Argo research-platform result |
| --- | --- |
| Simultaneous recording channels supported by design | 65,536 |
| Sampling rate per channel | 32 kHz |
| Quantization precision | 12 bit |
| Rat cortical recording | spike activity of 791 neurons |
| Sheep cortical recording | cortical-surface local field potentials over 30,000 channels |

Source: (Sahasrabuddhe et al., 2021, J Neural Eng), Abstract, Fig. 1.

Argo used an optical data link and an external recording server, suited to a fixed-head experimental setting. Maximum designed capacity, actual animal recording channels, and neuron count are three different metrics. Rat penetrating recording and sheep cortical-surface recording are also not the same experimental conditions. The above data are not specifications or performance of the human Connexus; the paper disclosed that most authors had employment, consultancy, or similar interests with Paradromics or a collaborating circuit company.

### 2025–2026: Long-Term Recording in a Sheep Model

The manufacturer disclosed preclinical research in June 2025 and again disclosed long-term recording results on October 8, 2026. Two groups of studies must be recorded separately:

| Study configuration | Sample | Reported observation |
| --- | --- | --- |
| Development testing of a representative brain electrode module | 2 sheep | over four years of follow-up; stable spike signal-to-noise ratio reported, no array migration observed, sound-stimulus-related activity still decodable |
| Complete system consisting of brain module, lead, and implanted transceiver | 6 sheep | initial prospective study 26 weeks, over 6,100 cumulative device-active hours; extended study reported nearly two years of recording stability |

Source: (Paradromics, 2025, Preclinical research; Paradromics, 2026, Four-year durability announcement).

The animal studies used auditory cortex and sound-stimulus paradigms, not human voluntary speech communication. The four-year observation corresponds to a representative electrode module and should not be described as all six sheep's complete systems having run continuously for four years. Observation durations and endpoints may differ among animals; 2025 materials explicitly stated that some animals underwent terminal recording for scheduled safety or histopathology evaluation. This round did not obtain complete individual-level data or a peer-reviewed research report.

### 2025: SONIC Information-Transfer-Rate Engineering Evaluation

In its SfN 2025 engineering research note, the manufacturer introduced the SONIC evaluation framework based on a sheep model and reported:

| Indicator | Reported value |
| --- | --- |
| Information transfer rate (ITR) | over 200 bit/s |
| A corresponding set of reported intrinsic delay | 56 ms |
| Low-latency setting | still over 100 bit/s at 6 ms |
| Electrode-pruning analysis | from 1 to 420 electrodes, ITR increased with the number of electrodes included |

Source: (Paradromics, n.d., SfN Part 2), Fig. 2–3.

These figures belong to preclinical specific sensory-stimulus decoding and engineering evaluation, and cannot be equated with wireless data-link rate, human cursor-selection task information rate, actual text communication speed, or speech-output end-to-end latency. In particular, they cannot be compared directly with Neuralink grid-click BPS or BrainGate handwriting character speed. The manufacturer also explicitly stated that these evaluation results cannot be generalized directly to other applications.

This round obtained the manufacturer's engineering note and its figures and textual information, but did not complete independent review of the corresponding preprint, conference poster, ITR estimation formula, data splits, and statistical uncertainty, and does not adopt the manufacturer's promotional conclusion of multiple-fold advantage over other systems.

### 2025: First Temporary Human Recording

On June 2, 2025 the manufacturer announced that the research team had temporarily placed Connexus in a patient undergoing epilepsy-related surgery for recording and then completely removed the device; the entire placement, recording, and removal process was reported to take less than 20 minutes. (Paradromics, 2025, First human recording)

A subsequent announcement from the University of Michigan Health also confirmed the earlier temporary implant recording. (University of Michigan Health, 2026, First long-term implant) This study verified short-duration human recording and operational feasibility, not long-term human implantation, home communication, or clinical efficacy. This round did not obtain a complete human electrophysiology research paper and adverse-event table for this event.

### 2026: Connect-One First Long-Term Human Implant and Real-Time Communication

On June 17, 2026, the University of Michigan Health and the manufacturer announced that the first Connect-One participant had received an implant. The patient had marked speech impairment due to a motor-neuron disease. The hospital report described the device as a 421-microelectrode configuration. (University of Michigan Health, 2026, First long-term implant)

On September 14, 2026, the manufacturer further reported that the first participant used the system for real-time text and synthesized-speech communication:

| Reported fact | Evidence boundary |
| --- | --- |
| Autonomously chosen expression content | distinct from a sentence-repetition task with researcher-given sentences |
| Answering open-ended questions | indicates a human demonstration of free expression |
| Calling family members | demonstrates a specific interactive use of synthesized speech |
| Correct output of example sentences | result of individual demonstration sentences, not an overall word error rate |
| Neural activity patterns for attempted and imagined speech | manufacturer reports distinguishable patterns; independent decoding performance of the two task types not verified |

Source: (Paradromics, 2026, Real-time speech).

The first participant retained limited speech ability and should not be described as completely locked-in or entirely unable to vocalize. The manufacturer did not provide in this announcement an overall word error rate (WER), vocabulary size, words/minute, total number of test sentences, training amount, end-to-end latency, or long-term home autonomous-use statistics usable for independent calculation. Therefore qualitative functional verification is retained, and 100% overall accuracy is not inferred from individual correct sentences.

As of the verification date, this round did not obtain complete peer-reviewed human results and cohort safety reports for Connect-One.

## Application and Translation Status

| Application direction | Current evidence |
| --- | --- |
| Text and speech communication | the first human participant has a real-time output demonstration, based mainly on manufacturer announcements |
| Telephone and other digital communication | an instance of calling family members has been disclosed |
| Personal computing-device control | a Connect-One research goal; the 2026 protocol expanded the evaluation scope for compatible personal devices |
| Mechanical prostheses, sensory feedback, and other neural functions | development directions; no human Connexus functional verification for these obtained this round |

Source: (Paradromics, 2026, Real-time speech; Paradromics, 2026, Personal device expansion; UC Health, n.d., Connect-One registry).

Speech restoration here means an assistive device generating communication output, not that vocal muscles or damaged neural pathways have been repaired.

### Connect-One Clinical Study

| Item | Verified information |
| --- | --- |
| Registration number | NCT07357428 |
| Study type | Early Feasibility Study (EFS) |
| Study purpose | preliminary safety, speech-assistive communication, and computer control |
| Study region | United States |
| Clinical centers | UC Davis Health, Mass General Brigham, University of Michigan Health |
| Initial recruitment plan | a November 2025 announcement planned to first enroll two participants, not the final sample size or completion count |
| Follow-up | the study page describes six years of study support; the registry search abstract lists up to six years of device-related adverse-event evaluation |
| Study period | the UC Health registry page shows a March 2026 start and an estimated January 2032 end; these are registry times, not actual implantation times |

Source: (Paradromics, 2025, IDE announcement; UC Health, n.d., Connect-One registry; ClinicalTrials.gov, 2026, Connect-One search record; Paradromics, n.d., Connect-One).

Browser verification was encountered when directly accessing the complete ClinicalTrials.gov record; this round used the registry search abstract and UC Health's study page for cross-checking and does not claim to have reviewed the current complete registration, protocol history, all inclusion/exclusion criteria, or endpoints. Specific actual participant numbers and follow-up results still await direct verification.

### US Regulatory and Latest Research Progress

| Date | Event and boundary |
| --- | --- |
| 2025-11-20 | manufacturer announced FDA Investigational Device Exemption (IDE) permission for the Connect-One study; a hospital 2026 announcement cross-confirmed approval in November 2025 |
| 2026-08-26 | manufacturer reported permission for a protocol expansion to include compatible personal computing devices under agreed testing and deployment procedures |
| 2026-10-26 | manufacturer reported approval to remove the original four-hour residential-distance restriction and expand US recruitment geography; research evaluation and follow-up conditions still apply |
| 2026-11-23 | manufacturer announced a collaboration with NVIDIA to include Holoscan and edge computing in the subsequent development technology stack; not a verified clinical configuration or human performance improvement |

Source: (Paradromics, 2025, IDE announcement; University of Michigan Health, 2026, First long-term implant; Paradromics, 2026, Personal device expansion; Paradromics, 2026, Nationwide recruitment expansion; Paradromics, 2026, NVIDIA collaboration).

At verification the manufacturer's recruitment webpage still listed the four-hour distance requirement, while the dated October 26, 2026 press release disclosed that the restriction had been approved for removal. The two pieces of information are out of sync; this node retains the discrepancy, describes the protocol change using the newer announcement, and does not presume that individual clinical centers have completed actual recruitment-process adjustments.

IDE permission and protocol-amendment permission are both distinct from commercial marketing authorization. The manufacturer's recruitment page and hospital announcements state the device is research-use only in the United States; no marketing authorization document for the complete Connexus system was obtained this round. Planned applications, company collaborations, and research approvals are not described as routine clinical deployment.

## Safety, Reliability, and Applicability Limits

### Observations Currently Confirmable

The less-than-20-minute operation and complete removal in the temporary human recording is a short-duration feasibility observation; animal studies provide preliminary evidence of long-term recording of representative electrodes and extended testing of the complete system. Neither type of result can replace systematic safety evaluation after long-term human implantation. (Paradromics, 2025, First human recording; Paradromics, 2025, Preclinical research; Paradromics, 2026, Four-year durability announcement)

The manufacturer sets stable neural recording over ten years as a product design goal. (Paradromics, n.d., Connexus) That goal is not a measured ten-year human service life, nor a guarantee proven to require no replacement or repair.

### Items Awaiting Verification

| Item | Evidence boundary |
| --- | --- |
| Neurosurgery and tissue risk | involves cortical penetration, internal wiring, and chest implantation; human surgery-related infection, bleeding, and other event rates not yet obtained |
| Long-term recording | stability of animal spike signal-to-noise ratio cannot be extrapolated directly to human disease progression and long-term decoding performance |
| Encapsulation and interconnect reliability | manufacturer describes hermetic design and long-term animal experiments; human lead failure, encapsulation degradation, and replacement rates not obtained |
| Clinical adverse events | complete AE/SAE classification, denominator, observation person-time, device attribution, and explantation records not yet obtained |
| Decoding and conditions of use | recalibration frequency, false-output rate, failure recovery, daily-setup assistance, and long-term home usability statistics not obtained |
| Wireless and power | clinical system's detailed power supply, wireless failure rate, and thermal-safety test data not yet verified |
| Privacy and data security | neural data access control, encryption, and cybersecurity testing details not obtained |
| User population | the first participant retained residual speech ability; the result cannot be generalized to all ALS, brainstem stroke, or completely locked-in patients |

Not obtaining an adverse-event report does not mean no adverse events occurred. Among the above risks, surgical invasiveness is a fact of the system design; the remaining specific event rates and failure modes not confirmed by complete data are retained as items awaiting verification.

## Version Evolution and Reproduction Materials (As Needed)

| Year | Event or research implementation |
| --- | --- |
| 2020 | formal study integrating microwire arrays with CMOS chips |
| 2021 | Argo large-scale animal neural-recording study |
| 2025 | disclosure of long-term preclinical research, first temporary human recording, Connect-One IDE permission |
| 2026 | first long-term human implant, real-time speech demonstration, protocol expansion, and animal long-term durability disclosure |

These events are not a complete hardware-revision record. Verifiable entry points include:

- [Microwire technology research](https://doi.org/10.1126/sciadv.aay2789)
- [Argo public full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8607496/)
- [Connexus official architecture](https://paradromics.com/connexus/)
- [Preclinical research illustrated note](https://paradromics.com/blog/preclinical-research/)
- [SONIC engineering evaluation note](https://paradromics.com/blog/paradromics-sfn-part-2/)
- [Connect-One clinical registry](https://clinicaltrials.gov/study/NCT07357428)

This round did not obtain production-grade device design files, raw human neural recordings, complete decoder code, or clinical performance-evaluation data, and did not independently reproduce experiments. The Argo and microwire papers are not complete reproduction protocols for the current clinical Connexus.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Obaid et al., 2020, Sci Adv) | Obaid A et al. Massively parallel microwire arrays integrated with CMOS chips for neural recording. | Sci Adv 6(12), eaay2789 | [10.1126/sciadv.aay2789](https://doi.org/10.1126/sciadv.aay2789) | original technology research; public full-text search excerpt | microwire and CMOS integration; not clinical Connexus performance |
| (Sahasrabuddhe et al., 2021, J Neural Eng) | Sahasrabuddhe K et al. The Argo: a high channel count recording system for neural recording in vivo. | J Neural Eng 18(1), 015002 | [10.1088/1741-2552/abd0ce](https://doi.org/10.1088/1741-2552/abd0ce); [PubMed](https://pubmed.ncbi.nlm.nih.gov/33624614/) | original engineering and animal study; abstract, figure captions | Argo capacity, sampling rate, and animal recordings; interest disclosure |
| (Paradromics, n.d., Connexus) | Paradromics. Connexus Brain-Computer Interface. | official site; verified 2026-12-07 | [product page](https://paradromics.com/connexus/) | developer's technical description; main text | 421 electrodes, depth, implant components, and design goals; not a complete specification sheet |
| (Paradromics, n.d., Connect-One) | Paradromics. Connect-One Clinical Study. | official site; verified 2026-12-07 | [study page](https://paradromics.com/clinical-study/) | manufacturer recruitment description; main text | external receiver, research use, follow-up; geographic requirement differs from newer announcements |
| (Paradromics, 2025, Preclinical research) | Paradromics. Preclinical Research. | official research note, 2025-06-05 | [research original](https://paradromics.com/blog/preclinical-research/) | manufacturer animal-study illustrated report | two groups of animal studies, features, and recordings; original statistics not fully rechecked |
| (Paradromics, n.d., SfN Part 2) | Paradromics. Paradromics at SfN 2025 – Part 2. | official engineering report; corresponding to SfN 2025 | [engineering note](https://paradromics.com/blog/paradromics-sfn-part-2/) | manufacturer conference research note; main text and figure captions | SONIC, ITR, intrinsic delay, 420-electrode analysis; not human performance |
| (Paradromics, 2025, First human recording) | Paradromics Completes First-In-Human Recording with the Connexus Brain-Computer Interface. | 2025-06-02 | [announcement](https://paradromics.com/news/paradromics-completes-first-in-human-recording-with-the-connexus-brain-computer-interface/) | manufacturer human-study announcement; main text | temporary recording and removal; not a long-term human study |
| (Paradromics, 2025, IDE announcement) | Paradromics Receives FDA Approval for the Connect-One Clinical Study with the Connexus Brain-Computer Interface. | 2025-11-20 | [announcement](https://paradromics.com/news/paradromics-receives-fda-approval-for-the-connect-one-clinical-study-with-the-connexus-brain-computer-interface/) | manufacturer regulatory announcement; main text | IDE, initial two-person plan, clinical centers; not the original permission letter |
| (UC Health, n.d., Connect-One registry) | University of California Health. Paradromics – Connexus Brain-Computer Interface. | NCT07357428; verified 2026-12-07 | [clinical study page](https://clinicaltrials.ucbraid.org/trial/NCT07357428) | clinical-institution registry page; main text | study purpose, planned times, and population; not results |
| (ClinicalTrials.gov, 2026, Connect-One search record) | Connect-One: Early Feasibility Study of Connexus [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] to Provide Human Connection Through Communication. | NCT07357428; search record marked updated 2026-04-14 | [registry](https://clinicaltrials.gov/study/NCT07357428) | official registry search abstract; direct access verification-limited | long-term safety evaluation period and study purpose; complete registration not obtained |
| (University of Michigan Health, 2026, First long-term implant) | Fromson N. University of Michigan implants first-in-human Paradromics wireless brain-computer interface, designed to restore communication. | hospital official site, 2026-06-17 | [hospital announcement](https://www.uofmhealth.org/news-release/university-michigan-implants-first-human-paradromics-wireless-brain-computer-interface-designed) | clinical institution's formal description; main text | first long-term implant, 421 electrodes, chest transceiver, IDE; not complete study results |
| (Paradromics, 2026, Personal device expansion) | Paradromics Receives FDA Approval to Expand BCI Access to Personal Computing Devices in Connect-One Clinical Study. | 2026-08-26 | [announcement](https://paradromics.com/news/paradromics-receives-fda-approval-to-expand-bci-access-to-personal-computing-devices-in-connect-one-clinical-study/) | manufacturer protocol-change announcement; main text | Convey, compatible-device testing, and deployment path |
| (Paradromics, 2026, Real-time speech) | Paradromics Achieves Real-Time Speech with Connexus Brain-Computer Interface. | 2026-09-14 | [announcement](https://paradromics.com/news/paradromics-achieves-real-time-speech-connexus-brain-computer-interface/) | manufacturer first-in-human functional report; main text | free expression, synthesized speech, and distinct neural activity patterns; lacks overall quantitative metrics |
| (Paradromics, 2026, Four-year durability announcement) | Paradromics Demonstrates Four Years of Stable Neural Recording in Major Brain-Computer Interface Durability Milestone. | 2026-10-08 | [announcement](https://paradromics.com/news/paradromics-demonstrates-four-years-of-stable-neural-recording-in-major-brain-computer-interface-durability-milestone/) | manufacturer animal-study progress; main text | observations of two sheep's representative modules and six sheep's complete system; not human durability |
| (Paradromics, 2026, Nationwide recruitment expansion) | Paradromics Receives FDA Approval to Expand Connexus Brain-Computer Interface Clinical Study Recruitment Nationwide. | 2026-10-26 | [announcement](https://paradromics.com/news/paradromics-receives-fda-approval-to-expand-connexus-brain-computer-interface-clinical-study-recruitment-nationwide/) | manufacturer protocol-change announcement; main text | geographic restriction removal; original FDA document not obtained |
| (Paradromics, 2026, NVIDIA collaboration) | Paradromics Advances High-Performance AI Computing for Brain-Computer Interfaces with NVIDIA. | 2026-11-23 | [announcement](https://paradromics.com/news/paradromics-advances-high-performance-ai-computing-for-brain-computer-interfaces-with-nvidia/) | manufacturer collaboration announcement; public description | subsequent computing technology-stack plan; not verified clinical performance |
