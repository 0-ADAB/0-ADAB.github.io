---
publish: true
aliases:
  - Stentrode
  - Stentrode BCI System
  - Synchron BCI
title: Synchron Stentrode BCI System
description: The research system architecture, digital-switch decoding, SWITCH and COMMAND human studies, safety, and second-generation system translation progress of the Synchron endovascular stent-electrode brain–computer interface.
created: 2026-12-19T06:26:15.372Z
---

# Synchron Stentrode BCI System

> **One-sentence introduction:** The Synchron Stentrode BCI is an implanted endovascular neural interface system that uses a stent-style electrode placed in the superior sagittal sinus to acquire electrical activity from the adjacent motor cortex and decodes attempted-movement-related signals into digital device-control commands, for assistive communication and operation research in people with severe motor impairment. (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol)

## Quick Understanding

Unlike penetrating cortical microelectrode arrays, the Stentrode integrates recording electrodes onto an expandable vascular stent, placed via venous intervention near the motor cortex. Early human systems routed signals through an internal lead to a subcutaneous chest electronics unit and then via wireless telemetry to an external device. Decoding software recognizes attempted-movement-related activity and generates control outputs such as digital switches. (Mitchell et al., 2023, JAMA Neurol)

In early communication experiments, an eye tracker handled cursor positioning and the BCI handled selection operations. Thus being able to use a computer does not mean continuous two-dimensional neural cursor control has been achieved. Endovascular delivery avoids conventional craniotomy and penetration of the brain parenchyma, but is not noninvasive and cannot eliminate vascular and long-term implantation risks.

## System Identity and Design Goals

| Item | Content |
| --- | --- |
| Developer | Synchron |
| Neural interface | Stentrode stent-style electrode array |
| Complete system | endovascular array, internal lead, implanted transceiver unit, external telemetry and computing device, neural decoding, and assistive interaction software |
| Category | endovascular BCI; venous cortical electrocorticography (vECoG) |
| Target population | people with severe bilateral upper-limb motor impairment, including patients with ALS |
| Target tasks | communication, computer operation, and digital activities of daily living via digital switches and assistive interaction |
| Scope | 2016 development basis, early human SWITCH and COMMAND configurations, and verifiable subsequent translation progress |
| Verification date | 2026-12-07 |

Source: (Oxley et al., 2016, Nat Biotechnol; Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol; NIH, n.d., SWITCH project; Synchron, 2024, COMMAND announcement).

### Object Boundaries

Stentrode strictly refers to the stent-electrode device and is also often used to refer to the whole BCI. This node studies the complete system rather than the isolated device. SWITCH, COMMAND, and INTENT are study names, not electrode models. The second-generation system reported in 2026 and the early human configuration must be recorded separately and are not assumed to have the same electrode count, communication architecture, or reliability. (Mullin, 2026, WIRED)

## System Architecture and Key Components

### Early Human Study Configuration

| Module or specification | Function/parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Neural interface | self-expanding nitinol stent integrating 16 platinum electrodes | configuration described in the 2025 COMMAND two-person study | (Kacker et al., 2025, J Neural Eng) |
| Electrode diameter | 500 μm | same study configuration | (Kacker et al., 2025, J Neural Eng) |
| Stent size | 8 × 40 mm | stent specification of the same study, not the patient's actual vessel size | (Kacker et al., 2025, J Neural Eng) |
| Recording location | within the superior sagittal sinus, adjacent to the primary motor cortex | early human SWITCH and COMMAND studies | (Mitchell et al., 2023, JAMA Neurol; Kacker et al., 2025, J Neural Eng) |
| Internal lead | connects the array to a subcutaneous implanted transceiver unit in the chest | SWITCH configuration | (Mitchell et al., 2023, JAMA Neurol) |
| Implanted transceiver unit (IRTU) | located in a subclavicular subcutaneous pocket, connecting the neural interface and the external telemetry link | SWITCH configuration | (Mitchell et al., 2023, JAMA Neurol) |
| External equipment | external telemetry interface and computer | early human system | (NIH, n.d., SWITCH project; Oxley et al., 2021, J Neurointerv Surg) |
| Interaction device | neural digital switch and eye-tracking positioning; there is also a selection method not using eye tracking | corresponding to different SWITCH tasks | (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol) |

Sixteen physical electrodes do not guarantee that all 16 channels can be used long-term for decoding. Endovascular recording reflects population electrical activity of adjacent tissue and cannot be described as recording isolated single-neuron firing.

Fully implanted describes internal devices having no persistent percutaneous connection, not that all power, telemetry, and computing components are implanted. Early systems still required external equipment. The complete clinical hardware's sampling rate, quantization bit depth, power circuit, communication protocol, end-to-end latency, and software/hardware revision numbers have not been uniformly verified, and parameters from other implanted systems are not used to fill them in.

### Second-Generation Configuration

A November 12, 2026 report describes the second-generation device as having fewer electrodes and using Bluetooth connectivity; no complete manufacturer technical specifications were obtained, so electrode count, frequency band, power-supply method, and implant dimensions are not specified. The report also states that the second generation still has an internal lead connecting the electrodes to the implanted electronics unit, so wireless connectivity cannot be interpreted as no lead inside the body. (Mullin, 2026, WIRED)

## Data and Control Flow

The early SWITCH implementation can be summarized as:

```mermaid
flowchart TD
    A["Attempted movement"] --> B["Endovascular electrodes"]
    B --> C["Implanted lead and telemetry unit"]
    C --> D["External receiver and computer"]
    D --> E["Neural feature extraction and decoding"]
    E --> F["Digital selection command"]
    G["Eye tracking"] --> H["Cursor position"]
    F --> I["Computer interaction"]
    H --> I
    I --> J["Visual feedback"]
    J --> A
```

The figure is a functional-level organization based on early human experiments, not an electrical wiring diagram. The eye-tracking branch corresponds to combined-input tasks and is not a required module of every BCI-only task. (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol)

1. The user attempts a movement, generating recordable movement-related cortical electrical activity.
2. Endovascular electrodes acquire the signal and transmit it via the internal lead and telemetry components to the external computing device.
3. Attempted movement and resting states are distinguished according to task-related neural features, generating a selection command.
4. In combined-input configurations, eye movement handles pointing and the neural switch executes selection; in other tasks, the digital switch can be used for scanning selection.
5. The user observes the interaction result and adjusts subsequent control intent.

The 2025 COMMAND two-person study reported that low-gamma and high-gamma activity could distinguish attempted movement from rest. This supports the decodability of neural features but cannot prove that all early commercial software used the same feature band, classifier, or training strategy. (Kacker et al., 2025, J Neural Eng)

This round did not obtain the production decoder's complete algorithm, feature windows, model weights, automatic recalibration, and fault-handling logic. Visual feedback is not equivalent to writing sensory signals into the brain; this node does not extrapolate animal stimulation studies to human bidirectional closed-loop function.

## Actual Validation and System Performance

### 2016: Endovascular Recording Technology Basis

Oxley et al. verified through animal experiments the feasibility of long-term recording of cortical activity from within cerebral veins using passive stent electrodes. (Oxley et al., 2016, Nat Biotechnol) This work is a technical basis, not proof of the performance or safety of a complete human wireless system. This round verified the journal abstract and publication information and did not check animal experiment parameters item by item.

### 2020 Online / 2021 Volume: First Human Use

Oxley et al. reported an open-label, single-arm early feasibility study in two participants with ALS. Both received endovascular neural interface implants and performed digital device operations through a combination of a neural switch and an eye tracker.

| Indicator | Participant 1 | Participant 2 |
| --- | ---: | ---: |
| Mean click accuracy (approx.) | 92% | 93% |
| Typing speed with predictive text off (approx., characters/min) | 14 | 20 |
| Start of home use without on-site researcher supervision | day 86 after implantation | day 71 after implantation |

Source: (Oxley et al., 2021, J Neurointerv Surg; University of Melbourne, 2020, First Human Study). Accuracy and speed use rounded values from the university announcement; home-use start dates come from the original paper's abstract.

These are task results of a combined-interaction system, not pure-BCI cursor-positioning accuracy; absence of on-site supervision does not mean no caregiver assistance for deployment. The two participants were an early human study and should not be double-counted with subsequent SWITCH final reports.

### 2023: SWITCH Twelve-Month Study

Mitchell et al. published the final report of a single-center prospective first-in-human study. Five people entered the study and four implanted participants completed twelve months of follow-up; the enrollment number of five cannot be used as the denominator for all implantation outcomes.

| Indicator | Result and scope of application |
| --- | --- |
| Completed follow-up | 4 implanted participants, 12 months |
| Serious adverse events | none reported in the four during follow-up |
| Target vessel occlusion | not observed |
| Device migration | not observed |
| Effective recording bandwidth | mean 233 Hz, SD 16 Hz |
| Per-patient cross-session bandwidth variation | SD range 7–32 Hz |
| Digital interaction | study reported mean selection accuracy 93.9% (SD 1.8%), mean correct character rate 16.6 characters/min (SD 5.6) |

Source: (Mitchell et al., 2023, JAMA Neurol), Abstract, Results, and Fig. 3 related search text and institutional archive abstract. Per-person denominators and all test conditions of the typing statistics still await full-text review; this is not marked as performance of pure-BCI independent input for all participants.

Effective recording bandwidth is a signal-evaluation measure used in the paper, not sampling rate, wireless throughput, or neural-control information rate. The study also reported that the last participant was able to type and send messages without using an eye tracker, but this result does not represent continuous two-dimensional neural cursor control.

The sample was very small and the main purpose was safety and feasibility; rare adverse events cannot be estimated from it, nor can broad clinical efficacy be confirmed.

### 2024–2025: COMMAND Early Feasibility Study

On 2024-09-30 Synchron released twelve-month follow-up results for six US study participants and reported at the Congress of Neurological Surgeons meeting. The announcement stated all six met the prespecified primary safety endpoint: no device-related serious adverse event causing death or increased permanent disability. (Synchron, 2024, COMMAND announcement)

This endpoint cannot be abbreviated as the absence of any serious adverse event. A 2025 _Neurosurgery_ supplement included the corresponding conference abstract. This round did not obtain the complete cohort's original paper and full adverse-event table, so this result is retained as manufacturer disclosure and conference-abstract evidence rather than a complete peer-reviewed clinical efficacy study. (COMMAND study team, 2025, Neurosurgery conference abstract)

### 2025: COMMAND Two-Person Neural Signal Study

Kacker et al. performed an analysis of movement-related gamma activity in two participants with ALS in the US study. Over a three-month testing period, the two participants' attempted movement and resting activity remained distinguishable, and the paper reported state-discrimination accuracy above 90% for both. (Kacker et al., 2025, J Neural Eng)

This value describes movement-attempt/rest classification, not typing accuracy, mouse-click accuracy, or long-term home system usability. The sample came from COMMAND and should not be added as independent implant counts. This round verified the publication record, abstract, and part of the public text and did not fully recheck the train/test split and statistical model.

### Follow-Up Analysis: Preprint Recorded Separately

Released 2025-09-25, _Signal properties and stability of a chronically implanted endovascular brain computer interface_ analyzed home recordings from five COMMAND participants, observing modulation of the movement-related frequency band (30–200 Hz) over one year and changes in electrode impedance and resting-band power. The authors reported no significant time changes in impedance and resting-band power for most channels. (Chetty et al., 2025, medRxiv)

PubMed marked it as a preprint and this round did not confirm a corresponding formal journal version. It is therefore retained only as a research lead pending review and is not upgraded to peer-reviewed long-term reliability evidence; absence of significant change is not statistical proof of complete stability.

## Application and Translation Status

| Application | Evidence and boundaries |
| --- | --- |
| Digital communication | early human typing, message sending, and selection tasks exist |
| Computer operation | combined eye tracking and neural switch achieve digital operation; there are also individual BCI-only selection methods |
| Home use | records of small-sample use without on-site researchers exist |
| Long-term functional independence | no adequately controlled study verified this round proves overall quality-of-life or caregiving-burden benefit |

Source: (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol).

These functions are assistive operation and motor-output substitution and do not mean damaged neural pathways or one's own limb movement have been restored.

### Clinical Study Registration and Regulation

| Study | Region and verified fact | Registry entry |
| --- | --- | --- |
| SWITCH | Australia; first-in-human feasibility study, with a formal four-person twelve-month report | [NCT03834857](https://clinicaltrials.gov/study/NCT03834857) |
| COMMAND | United States; six-person early feasibility study, with a primary safety endpoint announcement and partial signal studies | [NCT05035823](https://clinicaltrials.gov/study/NCT05035823) |
| INTENT | 2026 registry reprint shows a subsequent early feasibility study; precise current status pending verification | [NCT07543367](https://clinicaltrials.gov/study/NCT07543367) |

Source: (Mitchell et al., 2023, JAMA Neurol; Synchron, 2024, COMMAND announcement; Kacker et al., 2025, J Neural Eng; ICH GCP, 2026, INTENT registry reprint; Yoo et al., 2025, medRxiv).

The US COMMAND study was conducted under an Investigational Device Exemption (IDE), not marketing authorization. The research-permission background of the Australian SWITCH study is found in NIH project records. No FDA marketing-authorization document for the named complete system has been obtained, so it is not listed as an approved commercial product. (NIH, n.d., SWITCH project; Synchron, 2024, COMMAND announcement)

This round encountered browser verification when directly accessing the original COMMAND and INTENT registry pages, so the latest registration history, recruitment status of each center, complete primary-endpoint definitions, and planned sample sizes were not confirmed.

### November 2026: Second-Generation System Recruitment Pause

According to a November 12, 2026 _WIRED_ report and Synchron's direct response published in it, the second-generation system had a performance problem with the lead connecting the stent electrode to the implanted electronics unit; the company voluntarily paused recruitment of new participants, planning to resume after a hardware upgrade. The company stated the decision was not an FDA directive and said no device-related safety problem had been found at the time. (Mullin, 2026, WIRED)

The above are manufacturer statements in media reporting, not original regulatory documents or clinical failure-analysis reports. Pausing recruitment does not mean all existing participants stopped using the device, the problem cannot be attributed to the stent itself, and a specific failure mechanism cannot be presumed identified. No formal announcement of resumed recruitment was confirmed by the verification date; nor is the company's statement of no safety problem used to prove absence of risk.

## Safety, Reliability, and Applicability Limits

### Vessel-Related Safety

The four implanted SWITCH participants showed no vessel occlusion or device migration during the twelve-month observation period. The study used a regimen of dual antiplatelet therapy for three months and aspirin for at least one year. (Mitchell et al., 2023, JAMA Neurol)

What is recorded here is the study condition, not individualized medication advice. Vessel-patency results must be interpreted in the context of this management condition and the limited sample. It cannot prove antiplatelet therapy is unnecessary, nor exclude thrombosis, bleeding, or long-term vascular changes.

### Risks and Limitations of the Complete System

| Item | Evidence and limitations |
| --- | --- |
| Surgical invasiveness | endovascular intervention avoids conventional craniotomy but still requires implantation procedures and follow-up |
| Vessel patency and migration | SWITCH has four people observed for one year; rare long-term risks cannot yet be fully determined |
| Signal stability | SWITCH bandwidth and two-person short-term signal analyses in COMMAND provide preliminary evidence; longer-term analyses have preprint limitations |
| Lead and connection reliability | 2026 reports describe second-generation lead performance problems; failure rates, root causes, and remediation-verification reports not obtained |
| Interaction limits | early cursor positioning relied on eye tracking; disease progression may change applicability conditions |
| Power and communication | complete battery life, communication-interruption rate, and failure-recovery metrics not yet verified |
| Data protection | details of encryption, access control, and cybersecurity verification not obtained |
| Long-term maintenance | complete replacement, explantation, long-term failure, and follow-up data still pending |

Source: (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol; Kacker et al., 2025, J Neural Eng; Mullin, 2026, WIRED).

One-year safety observations of the first-generation cohort cannot be automatically extrapolated to the second-generation system, nor can second-generation lead problems be used in reverse to infer the first-generation study results are invalid. Existing studies are mostly small-sample feasibility studies, some authors have developer employment, equity, or patent interests, and must be evaluated together with study design and disclosure scope.

## Version Evolution and Reproduction Materials (As Needed)

| Time | Verifiable event |
| --- | --- |
| 2016 | animal endovascular cortical-recording technology paper |
| 2019–2020 | early human implantation and first two-person study |
| 2023 | formal SWITCH twelve-month report |
| 2024 | disclosure of COMMAND six-person primary safety endpoint |
| 2025 | formal publication of COMMAND two-person signal study; plus a long-term-recording preprint |
| 2026 | registration of a subsequent early feasibility study and reports of second-generation lead problems and recruitment pause |

The above are research events, not a complete commercial hardware-version table. Verification is possible through the DOIs, PMC, and clinical-registry entry points at the end of the article. Complete raw neural data, production decoding code, complete system design files, and implantation protocols were not obtained, and the research was not actually reproduced.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Oxley et al., 2016, Nat Biotechnol) | Oxley TJ et al. Minimally invasive endovascular stent-electrode array for high-fidelity, chronic recordings of cortical neural activity. | Nat Biotechnol 34, 320–327 | [10.1038/nbt.3428](https://doi.org/10.1038/nbt.3428) | original animal study; abstract | basis of endovascular recording, not human system verification |
| (Oxley et al., 2021, J Neurointerv Surg) | Oxley TJ et al. Motor neuroprosthesis implanted with neurointerventional surgery improves capacity for activities of daily living tasks in severe paralysis: first in-human experience. | J Neurointerv Surg 13, 102–108; published online 2020 | [10.1136/neurintsurg-2020-016862](https://doi.org/10.1136/neurintsurg-2020-016862); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7848062/) | original human study; abstract and search-text excerpts | two-person combined input and home use; full text not fully obtained |
| (University of Melbourne, 2020, First Human Study) | University of Melbourne. Small brain device proves big game changer for severely paralysed patients. | October 2020 | [university announcement](https://www.unimelb.edu.au/newsroom/news/2020/october/small-brain-device-proves-big-game-changer-for-severely-paralysed-patients) | research-institution announcement; search text | rounded click and typing data for two people; not an independent trial |
| (Mitchell et al., 2023, JAMA Neurol) | Mitchell P, Lee SCM, Yoo PE et al. Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) Study. | JAMA Neurol 80(3), 270–278; published online 2023-01-09 | [10.1001/jamaneurol.2022.4847](https://doi.org/10.1001/jamaneurol.2022.4847); [Oxford archive](https://ora.ox.ac.uk/bookmarks/uuid%3A64aa8604-2f4a-48f1-add2-328883b165ea) | original human study; abstract and search-text excerpts | architecture, four-person follow-up, bandwidth, interaction, and antiplatelet management; direct full-text access limited |
| (NIH, n.d., SWITCH project) | NIH RePORTER. SWITCH Trial: Early Feasibility Study of Stentrode BCI for Augmentative Communication. | project record; verified 2026-12-07 | [NIH project](https://reporter.nih.gov/project-details/10619030) | official research-funding record; project abstract | system goals, 16 channels, research-permission background; not trial results |
| (Synchron, 2024, COMMAND announcement) | Synchron. Synchron Announces Positive Results from U.S. COMMAND Study of Endovascular Brain-Computer Interface. | 2024-09-30 | [Business Wire entry](https://www.businesswire.com/news/home/20240930433219/en/); [announcement reprint](https://www.tmcnet.com/usubmit/-synchron-announces-positive-results-from-us-command-study-/2024/09/30/10080925.htm) | manufacturer press release; reprint content verified | six-person twelve-month primary safety endpoint; not a complete adverse-event table |
| (COMMAND study team, 2025, Neurosurgery conference abstract) | Results of the Command Trial: An Early Feasibility Study of the Synchron Endovascular Brain-Computer Interface. | Neurosurgery 71(Suppl 1), 281; April 2025 | [10.1227/neu.0000000000003360\_47238](https://doi.org/10.1227/neu.0000000000003360_47238) | conference abstract; search record | six-person study and primary endpoint; author list and complete abstract pending verification |
| (Kacker et al., 2025, J Neural Eng) | Kacker K et al. Motor activity in gamma and high gamma bands recorded with a Stentrode from the human motor cortex in two people with ALS. | J Neural Eng 22, 026036; published online 2025-03-31 | [10.1088/1741-2552/adbd78](https://doi.org/10.1088/1741-2552/adbd78); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11956166/) | original human study; abstract and search text | two-person motor signals, array specifications, and classification; not complete system efficacy |
| (Chetty et al., 2025, medRxiv) | Chetty N et al. Signal properties and stability of a chronically implanted endovascular brain computer interface. | 2025-09-25 preprint | [10.1101/2025.09.19.25335897](https://doi.org/10.1101/2025.09.19.25335897); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41040697/) | preprint; abstract and figure captions | COMMAND five-person signal analysis; formal publication version not confirmed |
| (ICH GCP, 2026, INTENT registry reprint) | INdependence Through Endovascular Neuroprosthetic Technology (INTENT): an Early Feasibility Study. | NCT07543367; reprint marked updated 2026-11-03 | [registry reprint](https://ichgcp.net/clinical-trials-registry/NCT07543367) | third-party registry reprint | existence and purpose of subsequent study; original registry access limited |
| (Mullin, 2026, WIRED) | Mullin E. Synchron Pauses Trials of Its Brain Implant Due to Performance Issues. | WIRED, 2026-11-12 | [full report](https://www.wired.com/story/synchron-pauses-trials-of-its-brain-implant-due-to-performance-issues/) | media report, including direct company statement; full text | second-generation lead performance problem, voluntary recruitment pause, and upgrade plan; not a regulatory document or failure technical report |
