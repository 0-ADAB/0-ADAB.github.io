---
publish: true
type: system
title: "Neuracle NEO BCI System"
description: "An epidural wireless implanted brain-computer interface platform co-developed by Tsinghua University and Neuracle, and the NEO-ONE SCI hand-motor-function substitution system registered as a Chinese medical device; distinguishes research configurations, clinical registration trials, functional substitution, and restorative evidence."
aliases:
  - "NEO"
  - "Neural Electrical Opportunity"
  - "NEO-ONE SCI"
  - "植入式脑机接口手部运动功能代偿系统"
review_status: needs_review
agent: GPT-6.2
---

# Neuracle NEO BCI System

> **One-sentence introduction:** NEO (Neural Electrical Opportunity) is an epidural wireless implanted brain-computer interface platform developed collaboratively by the Tsinghua University research team and Neuracle, recording movement-related cortical electrical activity from outside the brain surface and converting motor intent into external-device control; its hand-grasp function substitution product NEO-ONE SCI was approved for marketing in China in March 2026. (Tsinghua University, 2024, NEO human study; NMPA, 2026, NEO marketing announcement; Neuracle, 2026, prospectus)

## Quick Understanding

NEO acquires cortical field potentials from outside the dura mater and does not penetrate needle electrodes into brain tissue. External equipment wirelessly powers the implant while receiving neural signals; external decoding software determines the user's intended movement and drives a pneumatic glove to assist the user's own hand in grasping. Users who retain some upper-arm motor ability can use this grasping ability for object manipulation. (NMPA, 2026, NEO marketing announcement; Liu et al., 2024/2026, medRxiv)

This design belongs to the epidural route among invasive neural interfaces. Some materials describe it as "minimally invasive" or "semi-invasive," but these terms neither mean no surgery is needed nor that neurosurgical risk is zero.

Three levels should be distinguished: grasping function gained immediately with device assistance; changes in the user's own motor ability measured with the device off after long-term use and training; and biological repair of neural tissue or conduction pathways. The first is the approved use of the current product, the second has clinical observational evidence, and the third cannot be concluded from behavioral scale improvement alone.

## System Identity and Design Goals

| Item | Verified content |
| --- | --- |
| Research platform | NEO, Neural Electrical Opportunity |
| Development entity | Tsinghua University's Hong Bo team in collaboration with Neuracle and others, conducting human studies with clinical institutions |
| Product name | Implanted brain-computer interface hand-motor-function substitution system |
| Product series name | NEO-ONE SCI |
| Registrant | Neuracle Medical Technology (Shanghai) Co., Ltd. |
| China registration certificate number | Guo Xie Zhu Zhun 20263120537 |
| Supporting implanted EEG electrode set | Guo Xie Zhu Zhun 20263120536 |
| Interface type | Epidural cortical field-potential recording (epidural ECoG) |
| Product goal | Assist eligible patients with tetraplegia from cervical spinal cord injury to achieve hand-grasp function substitution |
| Scope of this node | NEO human research platform, the approved NEO-ONE SCI product, and related clinical translation |
| Verification date | 2026-12-07 |

Source: (Tsinghua University, 2024, NEO human study; NMPA, 2026, NEO marketing announcement; Pudong New Area, 2026, innovative drug-device catalog; Neuracle, 2026, prospectus).

### Object Boundaries

- NEO is a research platform name and is not equivalent to every subsequent product model.
- NEO-ONE SCI is a named registered product for hand-function substitution in cervical spinal cord injury.
- The implanted EEG electrode set is a supporting registered device, not a complete brain-computer interface system.
- NEO-ONE ANS (refractory epilepsy direction) and NEO-ONE Stroke (stroke direction) are other R\&D projects disclosed by the company and are outside the approved indication scope of the SCI product. (Neuracle, 2026, prospectus)
- Research implementations such as two-dimensional cursor control and other external-device interaction share the research platform with the glove substitution system but do not thereby automatically obtain the same marketing authorization.

This node follows the knowledge base's existing naming, placing the research platform and the registered product in the same node while clearly marking each item's evidence attribution; parameters of all research prototypes are not treated as unified specifications of the current registered product.

## System Architecture and Key Components

### Functional Composition of the Registered Product

The NMPA announcement confirms the product includes a brain-computer interface implant, an implanted EEG electrode set, an EEG signal transceiver, a pneumatic glove device, a disposable surgical tool kit, and software for EEG decoding, medical testing, and clinical management. (NMPA, 2026, NEO marketing announcement)

| Module | Function | Applicable scope and evidence boundary |
| --- | --- | --- |
| Implanted EEG electrode | Epidural recording of movement-related cortical field potentials | Functional-level description of the registered product |
| Brain-computer interface implant | Neural signal processing and wireless communication | Specific front-end circuitry and hardware revision number not obtained |
| Wireless power system | External power supplied to the implant | Company discloses no internal battery; this does not mean no external energy source is needed |
| EEG signal transceiver | Internal-external data connection | Complete communication protocol and measured throughput not obtained |
| Decoding software | Converts neural activity into output related to motor intent | Production-version classifier and parameters not obtained |
| Pneumatic glove device | Assists the participant's own hand in grasping | Main actuator of the registered product |
| Testing, management software, and surgical tools | Support clinical testing, system management, and implantation | Not all modules required for the daily real-time neural-decoding chain |

Source: (NMPA, 2026, NEO marketing announcement; Neuracle, 2026, prospectus).

### Human Research Configurations and Public Technical Parameters

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Electrode location | Epidural, near the hand area of unilateral sensorimotor cortex | Two-dimensional cursor study | (Yao et al., 2025, medRxiv; Yao et al., 2026, Zenodo) |
| Recording electrodes | 8 platinum-iridium (Pt-Ir) electrodes | 2025 single-case and 2026 two-case cursor-study configurations | (Yao et al., 2025, medRxiv; Yao et al., 2026, Zenodo) |
| Implanted end | Processor, internal coil, and epidural electrodes | 2025 cursor study public architecture | (Yao et al., 2025, medRxiv) |
| Packaging and materials | Company discloses Pt-Ir electrodes, titanium housing, and medical silicone | Public passages from NEO-ONE SCI prospectus documents | (Neuracle, 2026, prospectus) |
| Implanted-end power | No internal battery, uses wireless power | NEO-ONE SCI manufacturer public design description | (Neuracle, 2026, prospectus) |
| Actuator | Wearable hand exoskeleton / pneumatic glove | Early hand-assistance research and registered product; specific versions must be distinguished | (Liu et al., 2024/2026, medRxiv; NMPA, 2026, NEO marketing announcement) |
| External computing interface | Two-dimensional screen targets, grid tasks, etc. | Cursor-study implementation, not a verified approved use of the SCI product | (Yao et al., 2025, medRxiv; Yao et al., 2026, Zenodo) |

Eight physical recording electrodes do not equal eight independent motor-control degrees of freedom, nor eight separable single neurons. Epidural recording captures field potentials jointly formed by multiple neural sources; their spatial and spectral features can support motor-intent decoding but cannot be directly equated with intracortical spike recording.

At present the complete instruction manual for the registered model, clinical-version electrode spacing and dimensions, reference-electrode definition, analog front-end bandwidth, raw sampling rate and quantization bit depth, wireless power efficiency, communication band and protocol, end-to-end latency, device thermal-safety testing, and decoding-software revision records have not been obtained. Therefore parameters from other implanted systems or processing sampling rates in the authors' research code are not written directly as NEO-ONE SCI nominal specifications.

## Data and Control Flow

### Hand-Motor-Function Substitution

Based on the registration announcement and human-study materials, the functional relationship can be organized as:

```mermaid
flowchart TD
    A["Attempted hand movement"] --> B["Epidural ECoG electrodes"]
    B --> C["Implanted acquisition and telemetry"]
    C --> D["External transceiver"]
    E["External power"] -. Wireless power .-> C
    D --> F["Neural signal decoder"]
    F --> G["Grasp assistance command"]
    G --> H["Pneumatic glove"]
    H --> I["Assisted movement of the user's hand"]
    I --> J["Visual and available somatosensory feedback"]
    J --> A
```

The figure is a functional-level summary, not a product circuit diagram or the original wiring diagram in the registration technical file. Basis: (NMPA, 2026, NEO marketing announcement; Liu et al., 2024/2026, medRxiv).

1. The user generates movement-related activity such as attempted grasping.
2. The epidural electrodes record local field potentials, and the implant exchanges signals with the external transceiver.
3. The external decoding system determines the target motor intent from neural features.
4. The pneumatic glove assists the user's own hand in forming a grasp according to the control output.
5. The user can observe the movement and object-interaction result and, if residual sensory function permits, receive natural sensory feedback.

Step 5 is a functional-level feedback relationship; it does not mean all spinal cord injury participants retain complete sensation, nor that the device has achieved direct cortical stimulation. The registered product's neural recording and glove actuation cannot be equated with a brain-spinal electrical-stimulation digital bridge or a cortical recording-stimulation bidirectional system.

Early hand studies combined motor-intent detection with wearable actuators and reported short calibration and long-term use performance. The current product's complete feature window, classification model, output threshold, glove force-control strategy, false-trigger handling, and automatic recalibration logic have not been obtained; a particular algorithm in research is not assigned to all product versions. (Liu et al., 2024/2026, medRxiv)

### Two-Dimensional Cursor Control Study

Yao et al. explored unilateral sensorimotor cortex representation of ipsilateral and contralateral movement and used single and combined motor intents for fine-grained two-dimensional target control. The scheme uses spatiotemporal spectral differences among different movement-related activities rather than assuming a one-to-one correspondence between electrodes and movement directions. (Yao et al., 2025, medRxiv; Yao et al., 2026, Zenodo)

The two-dimensional cursor study and the glove-grasp detection belong to different tasks and decoding configurations. The cursor study's hit rate and Fitts information rate cannot be used as clinical endpoints for hand-function substitution, nor automatically inferred as continuous natural movement-trajectory reconstruction.

## Actual Validation and System Performance

### Evidence-Use Principles

This node has obtained the NMPA marketing announcement, public preprint abstracts from the research team, author data and video archive descriptions, registration-record reposts, and public search excerpts from the company prospectus. Formal regulatory conclusions, research data, company disclosures, and non-peer-reviewed preprints are evaluated separately. Complete research data not obtained directly are not used for independent statistical inference.

### Preclinical and Early Human Studies

Tsinghua University's public research description records that NEO underwent long-term epidural neural recording validation in a porcine model and then entered first-in-human study in 2023, with two early participants having severe hand-motor impairment from spinal cord injury. (Tsinghua University, 2024, NEO human study)

This round did not obtain the complete experimental report of that animal study, so animal numbers, recording duration, histological statistics, and electrode failure rates are not filled in. Animal stable recording and human clinical safety are evaluated separately.

The early human feasibility study registration number is NCT05920174. The registration repost covers severe motor dysfunction and lists plans to evaluate long-term safety, device use duration, and satisfaction; the etiologies and device scope explored there are broader than the approved scope of the current SCI product. (ICH GCP, 2024, early study registration)

### 2024–2025: First Long-Term Home Grasp Assistance

An early Liu et al. preprint reported a participant with complete C4 spinal cord injury, AIS A tetraplegia, driving a wearable hand-assistance device through an epidural brain-computer interface. The study was later updated multiple times.

| Metric | Early-version reported value and range |
| --- | --- |
| Study subject | Single participant with complete C4 spinal cord injury |
| Home observation | 9 months |
| Grasp-detection F1 | mean 0.91 |
| Object-transfer success rate | reported 100% |
| Calibration time | early version reported under 10 minutes |

Source: (Liu et al., 2024/2026, medRxiv), v1, v3, and v6 abstract search records.

F1 is the harmonic mean of precision and recall, i.e. $F_1=2PR/(P+R)$, and is not equal to classification accuracy. The object-transfer success rate corresponds only to the reported test task; this round did not obtain per-trial denominators, complete statistics of object types, and full home-use logs, so it cannot be interpreted as success in all daily grasping. Calibration time excludes implantation surgery, preoperative assessment, and device deployment.

### 2026: Two-Case Update and Long-Term Use

The v8 update of the same preprint DOI retitled the work _Reclaiming Hand Functions for Chronic Spinal Cord Injury with Epidural Brain-Computer Interface_ and reported two participants.

| Metric | v8 abstract report |
| --- | --- |
| P01 home use | 24 months |
| P02 home use | 12 months |
| Mean decoding accuracy | 0.88, using a 500 ms time window |
| Object-transfer success rate | 98% |

Source: (Liu et al., 2024/2026, medRxiv), v8 abstract search record, verified 2026-12-07.

The 0.88 is the accuracy reported by the updated version; it cannot be compared directly with the early F1=0.91, nor can a decline in the same patient's performance be inferred from the two numbers. The complete denominator for 98%, the aggregation method, and independent statistics for the different participants have not been obtained. The 24 and 12 months are home-use observation spans, not continuous operating durations.

The v8 and early reports share the same study and DOI and should be treated as a longitudinal update rather than additive independent cohorts. In this round's verifiable sources the study remains a preprint, and a corresponding formal peer-reviewed version was not confirmed.

### 2025–2026: Two-Dimensional Cursor and Bilateral Motor Representation

A 2025 preprint reported an eight-electrode epidural implementation in a participant with tetraplegia; in September 2026 the authors released an updated two-case study video and abstract.

| Version / subject | Task | Information transfer rate | Hit rate |
| --- | --- | --- | --- |
| 2025 preprint, single case | 2D center-out task | mean 36.7 bit/min (Fitts ITR) | over 91% |
| Same study | 2D web-grid task | mean 30.0 bit/min (Fitts ITR) | over 91% |
| 2026 author archive, P01 | 2D web-grid | mean 53.1 bit/min | over 90% |
| Same archive, P02 | 2D web-grid | mean 64.2 bit/min | over 98% |

Source: (Yao et al., 2025, medRxiv; Yao et al., 2026, Zenodo).

The 2026 author archive also reports signal-recording stability over 18 months and decoding performance without recalibration over 6 months. This information comes from the author archive abstract, not a verified formal complete research report. ITR across different tasks, participants, and algorithm versions cannot be compared directly; bit/min is not bit/s, still less a wireless data-transmission rate. The complete ITR calculation formula and test details of the 2026 abstract have not been verified, so it is not forcibly merged with the earlier Fitts metrics.

Such experiments provide research clues that a limited number of electrodes can support multi-direction control and cannot replace the functional-substitution clinical results of the registered product.

### 2025–2026: NEO-ONE SCI Registration Clinical Trial

The registration study NCT06990412 is a prospective, multicenter, open-label single-arm study with 32 actual enrollees. Company filing documents show the study was completed in January 2026; the registration repost records study dates 2025-05-28 to 2026-01-10 and primary-endpoint completion date 2025-11-06. (ICH GCP, 2026, registration study record; Neuracle, 2026, prospectus)

| Item | Study design and evaluation basis |
| --- | --- |
| Study population | Patients with tetraplegia from cervical spinal cord injury |
| Design | Single-arm, no blinding; a secondary review summary describes a single-arm target-value design |
| Sample | 32 actual enrollees |
| Primary efficacy endpoint | 3-month postoperative device-assisted ARAT grasp response rate relative to preoperative unassisted baseline |
| Primary safety evaluation | Adverse events immediately after implantation, at 3 months, and at 6 months |
| Secondary efficacy endpoints | BCI-assisted grasp ability, ARAT with device off, ISNCSCI, etc. |
| Follow-up | 6 months |

Source: (ICH GCP, 2026, registration study record; PharmCube, 2026, review-report summary).

ARAT (Action Research Arm Test) is an upper-limb activity scale; this trial involves specific scoring bases for grasp and improved hand, bimanual, and other items. ISNCSCI is the International Standards for Neurological Classification of Spinal Cord Injury. Because the complete review report and scoring tables were not obtained directly, specific grasp scores are not mixed with the full ARAT total score.

Company document public excerpts report changes in unassisted scores with the device off relative to baseline:

| Evaluation time | Improved-hand ARAT score change (mean ± SD, points) | Bimanual ARAT score change (mean ± SD, points) |
| --- | ---: | ---: |
| 3 months post-op | +5.72 ± 4.67 | +10.72 ± 8.10 |
| 6 months post-op | +6.53 ± 4.38 | +12.56 ± 8.82 |

Source: (Neuracle, 2026, prospectus), public search excerpt, PDF page 138.

Media reports based on company documents additionally state that at 3 months post-op all 32 participants met the primary response criterion and that no device-related adverse events or device deficiencies occurred. This round did not obtain the complete original review tables and statistical analysis set corresponding to that result, so the 100% response rate or zero device-related events is not treated as an independently verified quantitative conclusion and is retained only as a lead pending review. (Tech Corner, 2026, registration trial disclosure)

The NMPA formal announcement confirms the registration clinical results supported improved grasp ability. (NMPA, 2026, NEO marketing announcement) However, a single-arm design cannot adequately separate training, other rehabilitation interventions, natural individual change, and device effects; score changes with the device off also do not prove spinal tissue repair. The device-assisted response rate is still less the proportion of restored normal hand function.

The registration repost lists two main study sites and multiple collaborating institutions, while a secondary review summary states 11 institutions actually participated; this round does not confuse the number of registered locations with the actual number of executing centers. The original registration results table, handling of loss to follow-up and missing data, prespecified response threshold, confidence intervals, complete safety denominator, and individual-level data are pending review.

## Applications and Translation Status

### Approved Indication Scope

On 2026-03-13 the NMPA issued a marketing announcement, reposted by the Shanghai Municipal Medical Products Administration. The registered product is positioned for hand-grasp function substitution in patients with tetraplegia from cervical spinal cord injury, achieving auxiliary function through a pneumatic glove. Public conditions of application include:

- Age 18–60 years;
- C2–C6 cervical spinal cord injury, injury grade A–C;
- Diagnosed more than one year ago, with condition stable for at least six months after standardized treatment;
- Unable to grasp with the hand, while retaining some upper-arm motor ability.

Source: (NMPA, 2026, NEO marketing announcement).

The above is a summary from the regulatory announcement, not an individual patient indication determination. The clinical study registration lists an age range of 18–65, differing from the 18–60 in the marketing announcement; the actual approved use should be judged by the applicable registration instructions rather than writing trial inclusion conditions directly as indications. (ICH GCP, 2026, registration study record)

### Clinical Study and Regulatory Record

| Date / number | Event | Evidence boundary |
| --- | --- | --- |
| NCT05920174 | Early human study | Study objective is not the same as marketed indication scope |
| 2024-08 | Company states the SCI product entered special review for innovative medical devices | Special review is not marketing approval |
| NCT06990412 | 32-person registration clinical study | Registration repost marked completed |
| CQZ2600324 / CQZ2600325 | Registration review acceptance numbers for the system and electrode set | Not certificate numbers; original review text not obtained |
| 2026-03-13 | NEO-ONE SCI approved for marketing in China | Guo Xie Zhu Zhun 20263120537 |
| Same registration batch | Supporting implanted EEG electrode set | Guo Xie Zhu Zhun 20263120536 |
| 2026-03-22 | National Healthcare Security Administration announces completion of medical-insurance code assignment | Coding does not mean nationwide unified reimbursement or full payment |

Source: (ICH GCP, 2024, early study registration; ICH GCP, 2026, registration study record; Neuracle, 2026, prospectus; NMPA, 2026, NEO marketing announcement; Pudong New Area, 2026, innovative drug-device catalog; CMDE, 2026, review-report entry; NHSA, 2026, insurance coding).

The marketing announcement describes it as the world's first marketed invasive BCI medical device. This node retains that regulator's phrasing and the specific medical-device context; it does not claim on that basis that no implantable neural prosthesis had ever been used in humans before, nor does it place existing deep-brain stimulators, cochlear implants, and short-term cortical recording devices directly into the same product category for ranking.

### Commercial Deployment and Other Directions

A November 2026 Shanghai municipal government public report confirms it has entered the clinical application stage. (Shanghai Municipal Government, 2026, clinical application progress) This round did not directly obtain a complete commercial implantation ledger, real-world follow-up at each center, procurement contracts, and medical-insurance payment details, so unverified sales volumes, surgery counts, or actual individual costs are not filled in.

Cursor-control research, the refractory epilepsy direction, and the stroke direction are not among the uses listed in this hand-substitution product's marketing announcement. Company disclosures of related R\&D and review progress prove only corresponding research or filing activity, not that these indications have been approved for marketing.

## Safety, Reliability, and Applicability Limits

### Design Features and Actual Evidence

Epidural placement does not penetrate brain tissue; the design of wireless power with no implanted battery avoids the need for battery replacement specifically due to implanted-battery depletion. These are structural design features and do not mean there is no infection, bleeding, packaging failure, or other secondary-surgery risk. (NMPA, 2026, NEO marketing announcement; Neuracle, 2026, prospectus)

Prospectus excerpts from 2026 report the first patient's implant has exceeded 31 months, and the preprint update reports relatively long-term home use by two participants. These observations provide preliminary long-term usability information and cannot be used to infer the whole system's human lifespan, annual failure rate, or long-term decoding stability for all patients. (Neuracle, 2026, prospectus; Liu et al., 2024/2026, medRxiv)

### Risks and Evidence Gaps

| Item | Known and pending-verification boundaries |
| --- | --- |
| Surgical invasiveness | Requires surgical implantation; not penetrating the cortex does not mean no perioperative complications |
| Long-term electrode reliability | A few cases have long-term recording and functional observation; large-sample multi-year follow-up not obtained |
| Wireless power | Designed with no implanted battery but still depends on external equipment; alignment tolerance, thermal effects, and power-interruption handling unverified |
| Decoding reliability | Studies report F1, accuracy, and target hit rate; real-world false-action and missed-action rates cannot be inferred directly |
| Pneumatic actuation safety | Acts on the user's own hand; actuator fit and control failure need attention; complete pressure, force limits, emergency stop, and skin-safety tests not obtained |
| Safety clinical statistics | Regulatory approval obtained, but complete AE/SAE tables, attribution, and loss-to-follow-up handling not directly obtained |
| Long-term maintenance | Implant and lead failure, device removal and replacement, and external-accessory maintenance statistics not yet obtained |
| User conditions | Current product requires some residual upper-arm function and cannot be generalized to all tetraplegic patients |
| Neurological function recovery | Unassisted score improvement disclosed; single-arm clinical study insufficient to determine a biological repair mechanism |
| Data and privacy | Production-software permissions, data storage, communication encryption, and network-security testing not obtained |

Unreported or unobtained risk events do not mean risks do not exist. Specific safety conclusions must combine the formal product instructions, registration review report, and post-marketing surveillance; the pending items above should not be misread as product failures that have occurred.

## Version Evolution and Reproduction Materials (As Needed)

| Time | Existing research or translation event |
| --- | --- |
| 2023 | Began early human implantation research |
| 2024 | First hand-assistance research preprint made public; multiple subsequent updates |
| 2025 | Registration clinical study conducted; single-case two-dimensional cursor preprint made public |
| 2026-01 | Registration clinical study completed |
| 2026-03 | NEO-ONE SCI and supporting electrodes registered in China; medical-insurance coding |
| 2026-09 | Authors released two-case two-dimensional control study video and abstract |
| End of 2026 | Hand-assistance preprint updated to two-case long-term home data; clinical application continues |

Verifiable research materials:

- Hand-function study: [preprint DOI](https://doi.org/10.1101/2024.09.05.24313041), [early v3](https://www.medrxiv.org/content/10.1101/2024.09.05.24313041v3), [updated v8](https://www.medrxiv.org/content/10.1101/2024.09.05.24313041v8).
- Two-dimensional cursor study: [2025 preprint](https://doi.org/10.1101/2025.10.06.25337264), [2025 video archive](https://zenodo.org/records/17394520), [2026 two-case video and abstract](https://zenodo.org/records/22928720).
- Author research code: [HongLabTHU/NEO-cursor8D](https://github.com/HongLabTHU/NEO-cursor8D); the repository description involves power-spectrum feature data from two participants and two-dimensional control analysis.

Code entries and research archives were checked via public page searches; they were not downloaded and executed, videos were not reviewed frame by frame, and independent reproduction was not completed. Research code is not the production software of the registered product and cannot be used to infer the product's full functionality or medical safety. Complete hardware design files, production firmware, and raw clinical data were not obtained.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (NMPA, 2026, NEO marketing announcement) | National Medical Products Administration. First invasive brain-computer interface medical device approved for marketing. | 2026-03-13 | [Original](https://www.nmpa.gov.cn/zhuanti/cxylqx/cxylqxlm/20260313134742156.html); [Shanghai MPA official repost](https://yjj.sh.gov.cn/zjyw/20260313/04985a5fbe284e9c806ff5f370cb00b2.html) | Formal regulatory announcement; official full-text repost | Product composition, indication scope, registration decision; not a complete technical review report |
| (Pudong New Area, 2026, innovative drug-device catalog) | Pudong New Area government departments. Innovative drug and device recommended catalog attachment. | 2026 government public document | [Government document page 3 search entry](https://www.pudong.gov.cn/zwgk/wjw_zdgz_tjxm/2026/133/355097/5f9c2ad7d2864d09933ed50e250b99bc.pdf#page=3) | Government public document; search excerpt | Certificate number and registrant; complete PDF or original certificate not obtained |
| (Tsinghua University, 2024, NEO human study) | Tsinghua University. Minimally Invasive Brain Computer Interface helps tetraplegia restore hand functions. | University website, early human study description | [Official site](https://www.tsinghua.edu.cn/en/info/1399/12721.htm) | Research-institution public description; searched main text | Team, animal study, and early human trial; not complete raw data |
| (Liu et al., 2024/2026, medRxiv) | Liu D et al. Reclaiming Hand Functions after Complete Spinal Cord Injury with Epidural Brain-Computer Interface; updated title Reclaiming Hand Functions for Chronic Spinal Cord Injury with Epidural Brain-Computer Interface. | medRxiv, from 2024, v8 in 2026 | [10.1101/2024.09.05.24313041](https://doi.org/10.1101/2024.09.05.24313041); [v8](https://www.medrxiv.org/content/10.1101/2024.09.05.24313041v8) | Human preprint; abstracts of each version from searches | Single- and two-case long-term use, F1, accuracy, and object transfer; full-text direct access limited, formal publication not confirmed |
| (Yao et al., 2025, medRxiv) | Yao R et al. Fine grained two-dimensional cursor control with epidural minimally invasive brain-computer interface. | medRxiv, 2025 | [10.1101/2025.10.06.25337264](https://doi.org/10.1101/2025.10.06.25337264); [video archive](https://zenodo.org/records/17394520) | Human preprint; abstract and research-material search | Eight electrodes, single-case 2D task, and Fitts ITR; full text not obtained |
| (Yao et al., 2026, Zenodo) | Yao R, Zhou W, Zhang C et al. Bilateral Motor Representation in Unilateral Epidural BCI enables Fine-grained Two-dimensional Control. | Zenodo, 2026-09-24, v1 | [Author archive](https://zenodo.org/records/22928720) | Author video archive and abstract; web main text | Two-case electrode configuration, 2D task, ITR, and long-term recording; not a formal journal paper |
| (ICH GCP, 2024, early study registration) | Clinical Trial to Evaluate the Safety and Efficacy of an Implantable Neural Acquisitor & Stimulator System in Patients With Motor Disability. | NCT05920174; repost marked updated 2024-12-03 | [Original registration entry](https://clinicaltrials.gov/study/NCT05920174); [repost](https://ichgcp.net/clinical-trials-registry/NCT05920174) | Registration repost; search record | Early study purpose and evaluation plan; current original registration not reviewed |
| (ICH GCP, 2026, registration study record) | A Prospective, Multi-Center Clinical Trial to Evaluate the Safety and Efficacy of an Implantable Wireless [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] System NEO in Patients With Tetraplegia. | NCT06990412; 2026-08-25 update record | [Original registration entry](https://clinicaltrials.gov/study/NCT06990412); [repost](https://ichgcp.net/clinical-trials-registry/NCT06990412) | Registration repost; web main text | 32 people, study timing, single-arm design, endpoints, and inclusion conditions; not a results table |
| (Neuracle, 2026, prospectus) | Neuracle Technology (Shanghai) Co., Ltd. Prospectus for Initial Public Offering and Listing on the STAR Market (filing draft). | 2026-06-11, SSE public document | [Filing-draft PDF](https://static.sse.com.cn/stock/disclosure/announcement/c/202606/002198_20260611_0RN0.pdf) | Company statutory disclosure; search excerpts from pages 134, 138, 140, etc. | Product model, design, registration clinical, and unassisted scores; complete PDF not opened successfully, not an independent paper |
| (CMDE, 2026, review-report entry) | Center for Medical Device Evaluation, NMPA. Technical review reports: implanted BCI hand-motor-function substitution system (CQZ2600324), implanted EEG electrode set (CQZ2600325). | Public in 2026 | [Official entry](https://www.cmde.org.cn/xwdt/shpbg/20260401161629107.html) | Official review entry; main text not successfully obtained | Report existence and acceptance numbers confirmed via public catalog; does not claim the complete review conclusion was verified |
| (PharmCube, 2026, review-report summary) | PharmCube ByDrug. CMDE publishes: review report of the first invasive BCI medical device. | 2026-04-02 | [Summary](https://bydrug.pharmcube.com/news/detail/caaaf3291f6a44e829ebdcebd672022f) | Secondary review summary; web main text | Single-arm target value, 11 institutions, and 6-month follow-up; pending original report confirmation |
| (Tech Corner, 2026, registration trial disclosure) | Neuracle races toward IPO: first invasive product sold 13 units, where will the 2.5 billion yuan fundraising go? | 2026 public report | [Report](https://www.x-techcon.com/article/193560.html) | Secondary company disclosure; search excerpt | Primary-endpoint response and device-event leads; not independently verified quantitative results |
| (NHSA, 2026, insurance coding) | National Healthcare Security Administration. Medical-insurance "code" in full swing! World's first innovative BCI product obtains a medical-insurance code. | 2026-03-22 | [Official site](https://www.nhsa.gov.cn/art/2026/3/22/art_14_19989.html) | Official announcement; searched main text | Product coding; not equivalent to unified reimbursement |
| (Shanghai Municipal Government, 2026, clinical application progress) | Shanghai Municipal People's Government portal. BCI enters the year of clinical application; Shanghai accelerates building an industry highland. | 2026-11-16 | [Government portal](https://www.shanghai.gov.cn/nw15343/20261116/febec4f9f3f84a328ac4712cb08e6288.html) | Government portal report; searched main text | Clinical-translation background, not a complete real-world study |
