---
publish: true
aliases:
  - Layer 7 Cortical Interface
  - Layer 7
title: Precision Neuroscience Layer 7 Interface System
description: The high-density cortical-surface microelectrode interface platform of Precision Neuroscience, covering the research configuration, the Layer 7-T short-term-use device, intraoperative functional localization and neural decoding evidence, and the boundaries of long-term implant development.
created: 2026-12-19T06:26:15.369Z
---

# Precision Neuroscience Layer 7 Interface System

> **One-sentence introduction:** Layer 7 is a modular high-density cortical-surface neural interface developed by Precision Neuroscience, using flexible thin-film microelectrode arrays for microscale electrocorticography (μECoG) recording and stimulation; it has been used in human intraoperative functional localization and neural decoding research, and Layer 7-T obtained US 510(k) marketing clearance for short-term cortical electrode use. (Hettick et al., 2026, Nat Biomed Eng; FDA, 2025, K242618)

## Quick Understanding

Layer 7 places a large number of microelectrodes on a thin film conforming to the brain surface, rather than inserting needle electrodes into the brain parenchyma. The array can connect to external acquisition and stimulation equipment to obtain local cortical electrical activity and, with the aid of a computer, perform functional localization or task-related neural decoding. Its modular design allows multiple arrays to be combined in research to expand coverage. (Hettick et al., 2026, Nat Biomed Eng; FDA, 2025, K242618)

Not penetrating the brain parenchyma does not mean noninvasive: the array still requires neurosurgical placement. Understanding this system also requires distinguishing the cleared short-term electrode, the experimental system including decoding software, and the future complete implanted system intended for assistive communication.

## System Identity and Design Goals

| Item | Content |
| --- | --- |
| Developer | Precision Neuroscience Corporation |
| Research platform name | Layer 7 Cortical Interface |
| Verified regulatory model | Layer 7-T; K242618 |
| Neural interface category | high-density cortical-surface microelectrode array, μECoG |
| Validated research tasks | intraoperative sensorimotor and language functional localization; short-duration speech and movement-direction decoding |
| Long-term development goal | provide assistive device control and communication for people with severe motor or communication impairment |
| Scope of discussion | the public research platform, short-term device, and corresponding human experiments, without conflating them into one fixed configuration |
| Verification date | 2026-12-07 |

Source: (Hettick et al., 2026, Nat Biomed Eng; Konrad et al., 2025, J Neural Eng; Lehner et al., 2026, Neurosurg Focus; FDA, 2025, K242618; WVU Medicine, 2025, Extended Study).

### Knowledge-Object Boundaries

- Layer 7 Cortical Interface is the name of a neural-interface research platform; different experiments may use different electrode layouts and external processing devices.
- Layer 7-T is a cortical-electrode device model with a clear regulatory record. Its clearance does not cover arbitrary external decoding software or long-term assistive communication systems.
- A long-term fully implanted BCI is a development direction; short-term array recording, long-term animal implantation, and intraoperative decoding cannot directly prove that this goal has been achieved.

## System Architecture and Key Components

### The Cleared Layer 7-T

| Module or specification | Function/parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Electrode array | 1,024 platinum contacts | Layer 7-T | (FDA, 2025, K242618) |
| Thin-film structure | polyimide insulating layer, conductive traces, and a dorsal polyimide pocket | Layer 7-T | (FDA, 2025, K242618) |
| Positioning aids | gold radiopaque markers and a temporarily used rigid stainless-steel guide | Layer 7-T | (FDA, 2025, K242618) |
| External connection | used with recording, monitoring, and stimulation equipment; no wireless function or built-in software | Layer 7-T | (FDA, 2025, K242618) |
| Use environment | professional medical setting; single use | Layer 7-T | (FDA, 2025, K242618) |

FDA public documents describe this model as a passive device powered by the connected cleared EEG system. One cannot on this basis assign it an implanted battery, a wireless chip, or a built-in decoder. The stimulation function requires external equipment; the device having recording and stimulation uses does not mean long-term closed-loop sensory feedback has been verified.

### Research System and Acquisition Configuration

| Module or specification | Function/parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Research array | 1,024 channels per module; the paper also describes a 529-channel module | animal experiments and early research platforms, not uniformly classified as Layer 7-T | (Hettick et al., 2026, Nat Biomed Eng) |
| Electrode size | figures in the research paper include electrode examples 50 μm and 380 μm in diameter | specific research layouts, not a uniform size for all contacts | (Hettick et al., 2026, Nat Biomed Eng) |
| Coverage area | about 1.5 cm² | the single array of the 2026 intraoperative decoding study | (Lehner et al., 2026, Neurosurg Focus) |
| Neural sampling | 20 kHz | the same intraoperative decoding study | (Lehner et al., 2026, Neurosurg Focus) |
| Multi-array expansion | four arrays of 1,024 electrodes each, 4,096 channels in total | 2026 single-case central-sulcus mapping study; 400 μm electrode spacing | (2026, PMID 42735699, 4096-channel mapping) |

Physical contact count, acquired channel count, channels retained for analysis, and independently decodable information dimensions are not interchangeable. Complete external-amplifier models, quantization bit depth, transmission protocols, real-time latency, and power consumption for all clinical research configurations were not obtained, so uniform parameters are not written in.

### Implantation Method and Evidence Boundaries

The development paper describes placing the flexible array subdurally through a cranial micro-slit and demonstrates delivery feasibility avoiding conventional craniotomy in a pig model and human cadaver specimens. Early human intraoperative studies relied on existing neurosurgical exposure conditions. (Hettick et al., 2026, Nat Biomed Eng)

Therefore, micro-slit delivery verification in animals or cadaver specimens cannot be described directly as completed validation of long-term minimally invasive human implantation. The Layer 7-T regulatory documents permit open or burr-hole surgical placement, but the specific clinical method remains constrained by the device instructions and medical conditions. (FDA, 2025, K242618)

## Data and Control Flow

### Cortical Functional Localization

Taking the human study by Konrad et al. as an example, researchers simultaneously acquired high-density cortical electrical activity during standard intraoperative functional localization, analyzing spatial changes in somatosensory evoked potentials and speech-related activity to form information on cortical functional distribution. Central-sulcus localization used phase reversal of evoked potentials; the language study analyzed activity before articulation and combined standard direct cortical stimulation to confirm functional areas. (Konrad et al., 2025, J Neural Eng)

The output of this flow is localization information, not commands for the patient to control an external actuator.

### Intraoperative Neural Decoding

Lehner et al. trained speech and movement decoders using intraoperative task data. The functional relationship can be summarized as follows:

```mermaid
flowchart TD
    A["Task-related cortical activity"] --> B["Layer 7 surface microelectrode array"]
    B --> C["External neural acquisition and preprocessing"]
    C --> D["Task data and decoding model"]
    D --> E["Speech classification or synthesized speech"]
    D --> F["Two-dimensional cursor direction classification"]
```

The figure is a functional-level schematic supported by the study abstract, not an original circuit diagram. Speech and movement outputs come from different tasks and participants and do not indicate one unified model simultaneously controlling all outputs. (Lehner et al., 2026, Neurosurg Focus)

The study respectively used a Transformer-related speech-synthesis model, a convolutional neural-network speech classifier, and a convolutional recurrent neural-network movement-direction classifier. Complete feature windows, train/test splits, online-feedback details, and latency statistics were not obtained and are not filled in. In particular, direction-classification results from the joystick task cannot be viewed directly as independent cursor-control performance in paralyzed patients without residual movement.

## Actual Validation and System Performance

### Early Engineering and Animal Validation

The system paper by Hettick et al. was published online 2025-10-02, with the formal volume in June 2026. The study covered delivery in animals and cadaver specimens, cortical recording, local stimulation, and a human intraoperative pilot. The animal experiments also included histological observation after 42 days of implantation; the authors reported no systematic tissue-structure differences compared with control subdural-electrode regions; the human pilot involved five neurosurgical patients. (Hettick et al., 2026, Nat Biomed Eng, Abstract, Fig. 2)

The paper had developer funding and employment, consultancy, or equity relationships between several authors and the company. Animal histological results cannot be extrapolated directly to human multi-year implantation safety, and the five-person intraoperative pilot cannot prove long-term assistive function.

### 2025: First Human High-Resolution Functional Localization

Konrad et al. reported eight patients undergoing resection of brain tumors near functional areas who participated in brief microelectrode recording during standard intraoperative localization. Four underwent somatosensory evoked-potential localization under general anesthesia, and another four underwent awake language localization. The study observed phase reversal in the expected central-sulcus region and delineated its profile at a spatial scale of about 0.4 mm; pre-articulation β-band activity was observed in Broca's area confirmed by direct stimulation. (Konrad et al., 2025, J Neural Eng)

0.4 mm is the spatial localization scale of this study, not an upper bound on localization error for all brain functions. Complete methods and per-patient statistics were not obtained this round, so diagnostic sensitivity, specificity, or improvement in surgical outcomes is not inferred.

### 2026: Intraoperative Real-Time Neural Decoding

Lehner et al. enrolled four awake tumor-resection patients aged 23–43; three participated in a joystick center-out movement task and one in an auditory-cued speech-repetition task.

| Indicator | Result and condition |
| --- | --- |
| Number of arrays and recording channels | six arrays, 6,144 channels in total |
| Mean electrode impedance | array mean values ranged 1.21–1.99 MΩ |
| Channels retained for analysis | 954–990 per array |
| Speech classification | four-word classification accuracy 77.5% |
| Real-time speech synthesis | able to distinguish voicing from silence during about 20 minutes of intraoperative recording |
| Movement classification | four-direction classification accuracy 78%–84% |
| Brief safety observation | no device-related adverse events reported in the four |

Source: (Lehner et al., 2026, Neurosurg Focus, Abstract).

The six arrays here are a cumulative configuration across four participants and should not be read as one patient simultaneously recording 6,144 channels. Four-word classification accuracy is not open-vocabulary speech-recognition rate; four-direction classification accuracy is not continuous two-dimensional cursor-trajectory control precision. The above results are limited to what the paper abstract supports; the full-text train/test definitions and statistical uncertainty have not been rechecked.

### 2026: 4,096-Channel Central-Sulcus Localization

A single-case study published 2026-10-21 deployed four Layer 7 μECoG arrays during resection of a right parasagittal meningioma in a 56-year-old man, examining high-density two-dimensional sensorimotor response sampling and functional localization. (2026, PMID 42735699, 4096-channel mapping)

This configuration confirms that a multi-module human intraoperative study has been formally published. 4,096 is the configuration channel count of that single case and does not mean all channels had usable signals, that 4,096 independent control dimensions were achieved, or that a long-term implanted device already has this capacity. This round obtained only the abstract search excerpt and did not verify the complete author list, DOI, localization statistics, and per-channel results, so the PMID is used as a stable entry point and unconfirmed values are not filled in.

### Extended Postoperative Monitoring

On 2025-11-21 WVU Medicine reported its first extended human study; the participants had originally been scheduled for craniotomy for other diseases. Compared with earlier brief intraoperative recordings, the study can acquire neural activity over a longer period during postoperative recovery. (WVU Medicine, 2025, Extended Study)

The maximum approved use duration in the hospital announcement is not the actual implantation duration of that participant. This round did not obtain the complete recording durations, effective channels, and adverse-event reports for the corresponding cohort.

Different papers may involve overlapping patients or earlier study data; this node does not add the five, eight, four, and single-case counts directly into a total number of independent human samples.

## Application and Translation Status

| Application | Available evidence and scope |
| --- | --- |
| Intraoperative functional localization | human sensorimotor and language localization studies exist, but improved surgical outcomes cannot be inferred from them |
| Short-term cortical recording, monitoring, and stimulation | Layer 7-T has clear US device clearance |
| Neural decoding | there are brief intraoperative movement-direction, limited-vocabulary speech-classification, and synthesis studies |
| Long-term assistive communication and device control | a further development direction; complete clinical results of long-term independent use by the target paralyzed population were not obtained this round |

Source: (Konrad et al., 2025, J Neural Eng; Lehner et al., 2026, Neurosurg Focus; FDA, 2025, K242618; WVU Medicine, 2025, Extended Study).

### US Regulatory Clearance

On 2025-03-30 FDA made a substantial-equivalence decision for Layer 7-T, number K242618, classified as a Class II cortical electrode, product code GYC, regulation number 21 CFR 882.1310. The predicate device used in the submission was an Ad-Tech subdural electrode (K191186). The cleared scope is short-term (less than 30 days) recording, monitoring, and stimulation of brain-surface electrical signals with appropriate equipment. (FDA, 2025, K242618)

The manufacturer published the clearance news on 2025-04-17; the announcement date differs from the FDA decision date. (Precision Neuroscience, 2025, Clearance Announcement)

The 510(k) clearance of a short-term electrode cannot be regarded as overall marketing authorization for chronic implantation, a fully implanted wireless system, speech-restoration software, or long-term home assistive control. This round did not obtain a dedicated marketing-authorization document for the complete BCI described above.

### Research Network Progress

On 2026-10-29 the manufacturer announced the expansion of its first clinical research site outside the United States in Abu Dhabi. The announcement describes expanded research collaboration and does not prove overseas commercial clearance or verified efficacy. (Precision Neuroscience, 2026, International Site)

This round did not complete verification of ClinicalTrials.gov registration numbers, current recruitment status, primary endpoints, and planned sample sizes for the studies, and does not write them in. Dynamic materials are current as of 2026-12-07.

## Safety, Reliability, and Applicability Limits

- **Surgery and tissue contact:** the nonpenetrating array avoids inserting needle electrodes into the brain parenchyma but still involves surgical placement and removal; animal reversibility and short-term histology cannot exclude human infection, bleeding, or other long-term risks. (Hettick et al., 2026, Nat Biomed Eng)
- **Short-term observation:** no device-related adverse events were reported in Lehner et al.'s four patients; this applies only to that intraoperative sample and observation conditions, not an overall risk rate. (Lehner et al., 2026, Neurosurg Focus)
- **Device-use constraints:** Layer 7-T is a single-use device for professional medical settings, and the FDA public summary explicitly states it is MRI incompatible; actual operations must follow the applicable instructions. (FDA, 2025, K242618)
- **Long-term reliability:** signal stability, material degradation, removal difficulty, infection rate, failure, and maintenance statistics after years of human implantation have not been obtained.
- **System performance:** brief intraoperative model performance cannot be extrapolated to long-term unsupervised use; long-term calibration burden, communication latency, power supply, failure recovery, and data-protection schemes have not been verified.

FDA 510(k) documents provide a basis for device evaluation under the specified intended use, not a report of long-term neuroprosthesis clinical efficacy. Unknown risks and observed events must be recorded separately; unreported events do not prove absence of risk.

## Version Evolution and Reproduction Materials (As Needed)

| Time | Public evidence |
| --- | --- |
| 2022 | development-platform preprint first released; later formally published papers take precedence as evidence |
| 2025-03 | human high-density localization paper; Layer 7-T received 510(k) clearance |
| 2025-10 | systems-engineering study published online, formal volume in 2026 |
| 2025-11 | WVU reported an extended human monitoring study |
| 2026-02 | intraoperative neural-decoding paper |
| 2026-10 | 4,096-channel human localization study published; manufacturer announced expanded overseas research collaboration |

Public reproduction entry: [nbme2025 analysis code](https://github.com/precision-neuroscience/nbme2025), listed in the code-availability statement of the formal paper by Hettick et al., covering neural data processing, visualization, and model training. This round did not run the code or independently reproduce results, nor did it obtain complete design files for the commercial device, all raw human recordings, or clinical operating protocols.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (FDA, 2025, K242618) | FDA. Layer 7-T — 510(k) K242618. | 2025-03-30 decision; 510(k) summary | [database](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPMN/pmn.cfm?ID=K242618); [original document](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242618.pdf) | formal regulatory document; decision letter and summary relevant pages | cleared scope, device classification, structure, use constraints; verified text on PDF pages 1, 5, 6, 9 and some page images |
| (Hettick et al., 2026, Nat Biomed Eng) | Hettick M, Ho E et al. Minimally invasive implantation of scalable high-density cortical microelectrode arrays for multimodal neural decoding and stimulation. | Nat Biomed Eng 10, 1206–1221 (2026); published online 2025-10-02 | [10.1038/s41551-025-01501-w](https://doi.org/10.1038/s41551-025-01501-w); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13278958/) | original engineering, animal, and human-pilot study; abstract, figure captions, and public text excerpts | array architecture, delivery, histology, five-person pilot, and code statement; developer interests, full text not fully verified |
| (Konrad et al., 2025, J Neural Eng) | Konrad P et al. First-in-human experience performing high-resolution cortical mapping using a novel microelectrode array containing 1024 electrodes. | J Neural Eng 22(2), 2025-03-07 | [10.1088/1741-2552/adaeed](https://doi.org/10.1088/1741-2552/adaeed) | original human study; abstract | eight-person functional localization, phase reversal, and speech activity; full text not rechecked |
| (Lehner et al., 2026, Neurosurg Focus) | Lehner KR et al. Initial experience with the precision neuroscience Layer 7 micro-electrocorticography interface for real-time intraoperative neural decoding. | Neurosurg Focus 60(2):E3, 2026-02-01 | [10.3171/2025.11.FOCUS25908](https://doi.org/10.3171/2025.11.FOCUS25908); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41621103/) | original human study; abstract | four-person intraoperative tasks, recording configuration, classification results, and short-term adverse events; full text not rechecked |
| (2026, PMID 42735699, 4096-channel mapping) | Ultra high-density, 4096-channel intraoperative neurophysiological brain mapping for functional localization of the human central sulcus. | 2026-10-21; PMID 42735699 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/42735699/) | original human single-case study; abstract search excerpt | four-array configuration and study subject; direct access browser-verification limited, authors and DOI pending verification |
| (WVU Medicine, 2025, Extended Study) | WVU Rockefeller Neuroscience Institute, Precision Neuroscience expand partnership on next generation brain-computer interface technology. | 2025-11-21 | [hospital announcement](https://wvumedicine.org/news/article/wvu-medicine/rockefeller-neuroscience-institute/wvu-rockefeller-neuroscience-institute-precision-neuroscience-expand-partnership-on-next-generation-brain-computer-interface-technology) | participating-hospital announcement; main text | extended human monitoring study and subjects; not a complete results report |
| (Precision Neuroscience, 2025, Clearance Announcement) | Precision Neuroscience Receives FDA Clearance for High-Resolution Cortical Electrode Array. | 2025-04-17 | [manufacturer press release](https://www.globenewswire.com/news-release/2025/04/17/3063418/0/en/Precision-Neuroscience-Receives-FDA-Clearance-for-High-Resolution-Cortical-Electrode-Array.html) | manufacturer announcement; public abstract | announcement date; cleared scope governed by FDA documents |
| (Precision Neuroscience, 2026, International Site) | Precision Neuroscience Expands Clinical Network Beyond the U.S. with First International Site in Abu Dhabi. | 2026-10-29 | [manufacturer press release](https://www.globenewswire.com/news-release/2026/10/29/3391322/0/en/precision-neuroscience-expands-clinical-network-beyond-the-u-s-with-first-international-site-in-abu-dhabi.html) | manufacturer announcement; public abstract | expanded research collaboration; not marketing clearance or human results |
