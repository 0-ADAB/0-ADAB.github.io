---
publish: true
type: system
title: "Lorach et al. 2023 Brain–Spine Interface Research Implementation"
description: "A digital bridge composed of bilateral epidural ECoG and lumbosacral epidural electrical stimulation in the STIMO-BSI clinical study, covering motor intention decoding, proportional stimulation, assisted walking, functional changes in the stimulation-off state after rehabilitation, home use, and implant infection events."
aliases:
  - "Lorach 2023 BSI"
  - "Brain–spine interface (Lorach et al., 2023)"
review_status: needs_review
agent: GPT-6.2
---

# Lorach et al. 2023 Brain–Spine Interface Research Implementation

> **One-sentence introduction:** Lorach et al. connected the WIMAGINE epidural cortical EEG recorder with a lumbosacral spinal cord epidural electrical stimulation system, decoding lower-limb movement intent online and proportionally modulating stimulation. In one participant with chronic incomplete cervical spinal cord injury, they validated the feasibility of voluntarily initiating, modulating, and stopping assisted walking, and observed functional improvement in the stimulation-off state after rehabilitation. (Lorach et al., 2023, Nature)

## Quick Understanding

Spinal cord injury can interrupt the transmission of motor commands from the brain to spinal networks below the lesion, while some lumbosacral sensorimotor circuits may remain functional. The study established an artificial information pathway: a brain-implanted device acquires movement-related cortical activity, an external computer estimates movement intent and modulates spinal stimulation, and the user's own legs produce assisted movement.

Compared with the WIMAGINE exoskeleton implementation, the executor in this study is the user's own neuromuscular system rather than robotic joints. Compared with earlier STIMO implementations in which wearable motion sensors triggered preset stimulation, the brain–spine interface (BSI) uses cortical activity to control the stimulation program and its relative amplitude.

Establishing the digital bridge does not mean anatomical repair of the damaged spinal cord has occurred. The immediate assistive effect with the device on and the functional changes with the device off after training are two distinct types of evidence and must be evaluated separately. (Lorach et al., 2023, Nature, Fig. 1, 3, 4)

## System Identity and Design Goals

| Item | Content |
| --- | --- |
| Research implementation | Walking naturally after spinal cord injury using a brain–spine interface |
| Research institutions | EPFL, CHUV, CEA-Clinatec, and collaborating institutions |
| Publication | Nature 618, 126–133; published online 2023-05-24 |
| Study registration | STIMO-BSI, NCT04632290 |
| Interface category | bilateral epidural ECoG recording + lumbosacral epidural electrical stimulation (EES) |
| Design goals | voluntary modulation of standing and walking assistance, and exploration of neurorehabilitation effects |
| Original study sample | one male with chronic incomplete C5/C6 spinal cord injury, aged 38 at enrollment |
| Node scope | the specific system and experiments of the 2023 paper, not a general reference to all brain–spine interfaces |
| Data verification date | 2026-12-08 |

Source: (Lorach et al., 2023, Nature; Human Research Switzerland, n.d., STIMO-BSI).

### Object Boundaries

- WIMAGINE is the brain recording platform; this node studies the specific system implementation combining it with the spinal stimulator.
- STIMO (NCT02936453) was an earlier spinal cord electrical stimulation and rehabilitation study, in which this case had received the intervention.
- STIMO-BSI (NCT04632290) is a clinical feasibility study of brain-controlled spinal cord stimulation, not a hardware model. The 2023 paper reports only one case from it, which is not equivalent to the results of the entire registered trial.
- ACTIVA RC and Specify 5-6-5 are component devices and do not mean the complete BSI has received commercial marketing authorization.
- Later upgrade systems such as ARC-BSI Lumbar are not part of the fixed configuration of the 2023 paper.

The artificial information flow of this node runs from cortical readout to spinal stimulation, and the user can receive feedback through residual natural sensation and vision. It does not include the direct somatosensory cortical microstimulation write-back used by the Pittsburgh bidirectional cortical interface, so the two "closed loops" cannot be regarded as the same architecture.

## System Architecture and Key Components

### Brain Recording End

| Module or specification | Parameter | Corresponding condition |
| --- | --- | --- |
| Recorder | one WIMAGINE per side, bilaterally | epidural sensorimotor cortex recording |
| Electrodes | 64 recording contacts per set, arranged 8 × 8; plus 5 reference electrodes | physical configuration |
| Electrode material | platinum–iridium 90:10 | configuration used in this study |
| Electrode diameter | 2 mm | defined in the paper's Methods |
| Electrode spacing | 4 mm anteroposterior, 4.5 mm mediolateral | ibid. |
| Encapsulation | titanium shell, 50 mm diameter, 7–12 mm thick | ibid. |
| Input-referred noise | below 0.7 μV RMS over 0.5–300 Hz | recording electronics specification |
| Wireless power | 13.56 MHz inductive powering | individualized head-worn antenna |
| Wireless telemetry | 402–405 MHz | implant to external base station |
| Actual decoding input | 64 channels of ECoG in total, bilaterally | feature extraction configuration |

Source: (Lorach et al., 2023, Nature, Fig. 1, Extended Data Fig. 1, Methods).

There are 128 physical recording contacts bilaterally in total, whereas this study's decoding features used 64 channels of data. The number of physical electrodes is not equal to the number of simultaneously acquired channels, the number of neurons, or the number of control degrees of freedom. The input-referred noise of the electronics is likewise not equal to the signal-to-noise ratio of the human task.

### Spinal Stimulation and External Control End

| Module | Disclosed configuration and function | Scope of applicability |
| --- | --- | --- |
| Pulse generator | Medtronic ACTIVA RC, model 37612 | configuration using upgraded communication and firmware in the study |
| Stimulation electrode | Specify SureScan 5-6-5, model 977C190, 16-electrode paddle array | lumbosacral epidural, not intraspinal penetrating electrodes |
| Stimulation target | dorsal root entry zone associated with lower-limb motor neuron pools | configured according to individual anatomy and electromyographic responses |
| External programmer | SPTM, model 09103 | worn position corresponding to the implanted pulse generator |
| Communication bridge | external computing device connected to the programmer via a Bluetooth/infrared communication link | not a direct connection from the brain implant to the spinal implant |
| Decoding and control | portable computing unit and research-use medical control software | updates preconfigured stimulation programs according to intent estimates |
| Home component | individualized head-worn antenna, walker with a device storage box, touch interface | original study's home-use configuration |
| Evaluation equipment | surface electromyography, kinematics, and clinical scales | used for calibration and evaluation, not a required input for everyday neural commands |

Source: (Lorach et al., 2023, Nature, Fig. 1, Extended Data Fig. 1, 7, Methods).

Stimulation acts on lumbosacral spinal sensorimotor circuits and assists movement through the corresponding neuromuscular pathways. EMG and kinematics were used to build and evaluate an individualized stimulation library and are not equivalent to the primary neural control signal. Electrode combinations, stimulation ranges, and target muscle groups must be individualized according to clinical protocols; the study parameters are not presented as operating recommendations for patients to stimulate themselves.

Fully implanted means that neither the brain recorder nor the spinal stimulator requires a long-term percutaneous connection, not that all computing, power, and control components are inside the body. Complete firmware, wireless packet-loss rate, power consumption, thermal safety, and production specifications have not been obtained.

## Data and Control Flow

### Functional-Level Digital Bridge

```mermaid
flowchart TD
    A["Volitional lower-limb movement attempt"] --> B["Bilateral epidural ECoG"]
    B --> C["Wearable receiver and processing unit"]
    P["External inductive power"] -.-> B
    C --> D["Time-frequency features and intention decoder"]
    D --> E["State probability and proportional control"]
    E --> F["Patient-specific stimulation program library"]
    F --> G["Wireless programmer and implanted pulse generator"]
    G --> H["Lumbosacral epidural stimulation"]
    H --> I["Spinal sensorimotor circuits and leg muscles"]
    I --> J["Standing or stepping with assistive devices"]
    J --> K["Available sensory and visual feedback"]
    K --> A
```

Organized according to the paper's Fig. 1, Extended Data Fig. 1, and Methods; it is not a device wiring diagram. The feedback arrow indicates the visual and natural sensation available to the user, not the existence of an additional cortical stimulation pathway.

### Individual Localization and Calibration

The participant already had an MRI-incompatible spinal cord stimulation system; before brain-side surgery, CT and MEG were used to identify movement-related areas; the spinal electrodes had been implanted in the earlier STIMO study according to individualized spine imaging modeling and intraoperative electrophysiological localization. The two served respectively to detect movement intent and to select target muscle groups.

The study set a six-week system configuration period to establish the decoder and stimulation program library. Subsequent task-specific calibration lasting a few minutes does not mean that a complete system can be deployed a few minutes after initial implantation, nor that the stimulation program library does not require clinical configuration. (Lorach et al., 2023, Nature, Methods)

### Features and Decoding Model

A recursive exponentially weighted Markov switching multilinear model (REW-MSLM) was used, whose gating classification component is based on a hidden Markov model and whose expert regression component estimates movement direction and relative amplitude; recursive exponentially weighted N-way PLS (REW-NPLS) was used for incremental training.

| Parameter | Setting in the original study |
| --- | --- |
| Input | 64 channels of ECoG |
| Feature time window | 200–500 ms |
| Sliding step | 100 ms |
| Time-frequency transform | Morlet complex continuous wavelet transform |
| Frequency centers | 2 Hz; every 5 Hz from 5–100 Hz; 125, 150, 200 Hz |
| Prediction period | 100 ms |
| Model update allowed during online training | every 15 s |
| Static task classes | bilateral hip, knee, ankle, and rest, seven states in total |

Source: (Lorach et al., 2023, Nature, Methods: Iterative online decoder calibration).

During training, the model could be updated incrementally using task-labeled data; initial calibration of the model could also use progressively reduced system assistance. This training mechanism should not be interpreted as meaning that all parameters can be changed arbitrarily without supervision during everyday operation.

### Static Tasks and Dynamic Walking

Static tasks used the gate and expert models to predict joint-related movement; the walking implementation used the constraint of alternating left-right gait, with gating state probabilities modulating stimulation amplitude to avoid updating all joints simultaneously in amplitude. Therefore seven-state classification and six-joint continuous independent simultaneous control are not synonymous.

The paper's early experiments reported stimulation commands updated every 300 ms; the roughly 100 ms stimulation communication latency in the main text and the control-loop latency below 150 ms described in the Methods belong to the stimulation stage. The seven-state neural decoding latency was about 1.1 s. Different timing metrics cannot be substituted for one another or simply added together and called the measured end-to-end latency of the complete system. (Lorach et al., 2023, Nature)

## Actual Validation and System Performance

### Study Background and Conditions

A single participant with chronic incomplete C5/C6 injury, about ten years after injury at enrollment. Five months of prior STIMO rehabilitation had enabled stepping with a front-wheeled walker. The main text describes reaching a functional plateau after about three more years of continued stimulation; the Methods describes the home independent-use phase of the earlier trial as two years. These two time ranges are not the same, and precise dates are not fabricated here.

In the year before enrollment, the participant had also undergone bilateral foot tendon and joint-related surgery; because it might affect scoring, the paper excluded the long toe extensor motor score. Existing interventions and residual motor capacity are important background conditions and should not be omitted. (Lorach et al., 2023, Nature, Methods: Study design and participant)

### Initial Proportional Control

| Task | Result | Condition |
| --- | --- | --- |
| Supine hip muscle control | 97% accuracy | calibration under 2 min, specific torque task |
| Seven-state control | 74 ± 7% | bilateral hip, knee, ankle, and rest; chance level about 14% |
| Seven-state decoding latency | 1.1 ± 0.15 s (SEM) | not the latency of all walking tasks |
| Standing foot-lift model calibration | about 5 min | specific hip flexion control |
| Hip flexor activity | about five times that of no-BSI attempts | Fig. 3a, three attempts per condition |

Source: (Lorach et al., 2023, Nature, Fig. 2–3).

97% does not represent whole-system walking success rate; fivefold is a comparison of muscle activity in a specific experiment, not permanent fivefold recovery of muscle strength. Three attempts are not three participants.

### Immediate Walking Assistance

In early testing, the participant walked with crutches; with the BSI off, cortical stepping attempts could still be detected but stepping could not be completed, and assisted walking resumed when it was turned back on. The off and on conditions in Fig. 3d had 3 and 8 attempts respectively; iliopsoas activity, step height, hip angle, and knee angle all differed significantly. The unit of statistics is repeated attempts by a single person, from which clinical population effect sizes cannot be estimated.

The study also demonstrated the user actively initiating, stopping, and pausing standing, and traversing ramps, stairs, and uneven ground with assistive devices. A specific pause test observed no false step detection that disrupted standing, but this does not mean the false-trigger probability is zero under all use conditions. Walking assistance does not mean crutches or a walker are unnecessary. (Lorach et al., 2023, Nature, Fig. 3, Extended Data Fig. 3)

### Stability Across Time

| Observation time | Steps n | Right hip flexion detection accuracy (mean ± SD) | Figure-caption width w (mean ± SD, s) |
| --- | ---: | --- | --- |
| First activation | 13 | 0.92 ± 0.1 | 2.66 ± 0.6 |
| 2 months | 46 | 0.93 ± 0.1 | 2.64 ± 0.6 |
| 6 months | 41 | 0.97 ± 0.1 | 2.56 ± 0.9 |
| 11 months | 29 | 0.97 ± 0.1 | 1.71 ± 0.4 |

Source: (Lorach et al., 2023, Nature, Fig. 3f). w is the correlation-width metric in the original figure, not neural decoding latency. The table uses updated models; it cannot be claimed that the same fixed model required no training for eleven consecutive months. Extended Data Fig. 6 separately reports the same six-joint model used in sessions two months apart, which is different stability evidence.

The paper reported that the amplitude ranges of the stimulation program library and the stimulation thresholds were stable over about one year of observation. This is not a device lifetime guarantee, nor can it be inferred that every patient has the same stability.

### Functional Changes with Stimulation Off After Rehabilitation

The study included six weeks of configuration and fifteen weeks of rehabilitation, 40 sessions in total, each 1–3 hours, covering BSI walking, single-joint training, balance, and standard physical therapy, targeting mainly the more severely impaired hip flexors.

| Indicator | Observation |
| --- | --- |
| Hip flexion control | improved voluntary hip flexion and muscle activity without stimulation |
| Light-touch sensation score | increased by 4 points |
| WISCI II | from 6 before STIMO to 16 after STIMO-BSI |
| Walking without stimulation | after rehabilitation, able to walk more than 10 m with crutches, without physical assistance from another person |
| Other scales | improvements in six-minute walk, load bearing, Timed Up and Go, Berg balance, and observational gait assessment |

Source: (Lorach et al., 2023, Nature, Fig. 4, Extended Data Table 3).

WISCI II reflects the level of assistive devices and assistance required for walking, not a percentage. The change from 6 to 16 spans the two intervention phases of STIMO and STIMO-BSI and cannot be attributed entirely to the latter. The paper's gait assessment involved six physical therapists, not six participants. Item-by-item values of the other clinical scales were not independently verified and are not filled in by estimation from images.

The early inability to step when the device was off and the ability after rehabilitation to walk with crutches when stimulation was off occurred at different stages and are not necessarily contradictory. The authors proposed that synergy between residual neural pathways and the artificial pathway may promote plasticity; this is a mechanistic explanation rather than direct confirmation of spinal axon regeneration. The single case had no randomized control and had concurrent standard physical therapy, which cannot adequately separate the contributions of the various interventions.

### Regular Home Use

The external equipment was integrated into a walker storage box; the user selected activities, confirmed headset status, and made adjustments within clinically set limits through a touch interface. Daily system configuration took under five minutes; the paper recorded seven months of regular home use with stable decoding performance. The PIADS scale also recorded positive self-ratings of sense of safety, skills, and social participation. (Lorach et al., 2023, Nature, Extended Data Fig. 7, Table 4)

Seven months is the span of regular home use; the one-year stability in the abstract covers a broader observation phase. The two should not be interpreted as continuous around-the-clock operation for a year, nor as a guarantee that regular clinical follow-up is unnecessary.

## Application and Translation Status

| Application | Available evidence and boundaries |
| --- | --- |
| Lower-limb single-joint assisted movement | single-case multi-state proportional control |
| Standing and walking initiation/stopping | immediate human experiments |
| Crutch-assisted walking on uneven ground | specific human demonstration, not equivalent to walking without devices |
| Neurorehabilitation | functional improvement in the stimulation-off state after single-case training |
| Home use | seven-month report of regular independent use |
| Complete injuries and other etiologies | universal efficacy not established by this study |
| Upper-limb functional recovery | outside the specific validation scope of this paper |

Source: (Lorach et al., 2023, Nature).

### Clinical Research and Regulatory Boundaries

[STIMO-BSI: NCT04632290](https://clinicaltrials.gov/study/NCT04632290). The paper lists Swiss ethical approval CER-VD2020-01814, Swissmedic 10000766, and EUDAMED CIV-20-07-034126. The prior STIMO study was registered as [NCT02936453](https://clinicaltrials.gov/study/NCT02936453).

The Swiss official human research portal confirmed the trial identity. A subsequent registry reprint shows an optional extension phase and an ARC-BSI Lumbar System upgrade plan, including pulse generator replacement and upgrades to WIMAGINE and external wearable devices. This is a subsequent research plan and does not mean the paper's original configuration has been upgraded or that its clinical efficacy has been verified. (Human Research Switzerland, n.d., STIMO-BSI; ICH GCP, n.d., STIMO-BSI registry reprint)

This round did not obtain the complete, latest original ClinicalTrials.gov registration history and results table, so the precise recruitment status, actual total sample size, and efficacy of the updated system on the verification date are not filled in. Trial permission, certification of other uses of existing components, and marketing authorization of the complete BSI are distinct matters. No commercial marketing authorization document for this named system was obtained in this round.

## Safety, Reliability, and Applicability Limits

### Infection, Explantation, and Reimplantation That Occurred

The Adverse events section of the paper's Methods reports a subcutaneous Staphylococcus aureus infection at the right brain implant site. The device was explanted on day 167 after implantation; the implant on the other side showed no signs of infection and continued to work. After postoperative recovery and oral antibiotic treatment, rehabilitation and daily use continued. A new brain recorder was implanted on 2023-03-09. (Lorach et al., 2023, Nature)

This event was not a mere communication failure, nor a permanent cessation of all system use. A fully implanted wireless design cannot be used to infer no infection risk. A single case is insufficient to estimate the overall infection rate and the long-term risk after reimplantation.

### Engineering and Methodological Limitations

| Item | Evidence boundary |
| --- | --- |
| Surgical invasiveness | both the brain side and the spinal side involve implantation; epidural is not equivalent to noninvasive |
| Implant maintenance | there were explicit infection, explantation, and reimplantation events; the complete overall failure rate is unknown |
| Imaging compatibility | the patient's original spinal system was MRI-incompatible; this cannot be generalized to all versions |
| Communication and power | relies on an external antenna, power supply, and multi-stage communication; packet loss, temperature rise, and failure recovery were not fully verified |
| Selective stimulation | relies on an individualized program library, not completely independent control of arbitrary muscle groups |
| False triggering and falls | a specific pause test was stable, but zero risk in all environments cannot be guaranteed |
| Movement assistance | requires crutches or a walker; residual neural function affects performance |
| Efficacy extrapolation | a single participant with chronic incomplete cervical injury; complete injuries cannot be assumed equally effective |
| Rehabilitation attribution | prior stimulation, surgery, and concurrent physical therapy limit independent causal judgment |
| Data and control security | production-grade permissions, cybersecurity, and fail-safes were not fully verified |

The paper disclosed several authors' related patents or patent applications, ONWARD consultancy, employment, and equity relationships, as well as corporate research funding. Disclosure of interests does not invalidate the study, but it should be evaluated together with the single-case design, statistical denominator, and need for independent verification.

## Version Evolution and Reproduction Materials (As Needed)

| Stage | Verifiable event |
| --- | --- |
| Earlier STIMO | stimulation and rehabilitation training, acquiring partial assisted walking ability |
| Early STIMO-BSI | bilateral recorder implantation, establishing the stimulation library and model |
| During the study | right recorder infected and explanted, the other side continued to be used |
| Rehabilitation phase | 40 training sessions and functional assessment |
| Home phase | regular autonomous use and follow-up |
| 2023-03-09 | reimplantation of a new brain recorder |
| 2023-05-24 | Nature paper published online |
| Later | registry reprint describes an optional system upgrade phase; actual results pending verification |

The paper's data and code availability statements both point to [Zenodo 7680471](https://doi.org/10.5281/zenodo.7680471), providing research data and supporting MATLAB scripts. Four videos accompanied the paper, describing system design, implementation, rehabilitation, and independent use respectively.

This round verified the paper's main text, Methods, figure captions, code, and data availability statement. The archive was not downloaded or run, the videos were not reviewed frame by frame, not all supplementary tables were independently read, and the experiments were not actually reproduced. The supporting analysis code is not a complete medical-grade control program and cannot prove that the complete system can be directly reconstructed from the public data.

## Related Nodes (As Needed)

[[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Invasive and Endovascular Representative Systems/Clinatec WIMAGINE BCI System|Clinatec WIMAGINE BCI System]]: the brain recording platform reused in this study, already delivered separately; a bidirectional link will be established after verifying the actual archived file name and path.

Spinal epidural electrical stimulation, REW-MSLM, sensorimotor neuroplasticity: related topics; corresponding knowledge-base nodes have not been confirmed, so no unverified bidirectional links are generated.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Lorach et al., 2023, Nature) | Lorach H, Galvez A, Spagnolo V et al. Walking naturally after spinal cord injury using a brain–spine interface. | Nature 618, 126–133 (2023) | [10.1038/s41586-023-06094-5](https://doi.org/10.1038/s41586-023-06094-5); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10232367/) | original human study; open main text, Methods, figure captions | core system evidence, Fig. 1–4, Extended Data Fig. 1, 3, 6, 7, Adverse events; single case, not independently reproduced |
| (Human Research Switzerland, n.d., STIMO-BSI) | Human Research Switzerland. Brain-controlled spinal cord stimulation in patients with spinal cord injury. | Swiss official research portal | [Research portal](https://www.humanforschung-schweiz.ch/en/trial-search/study-detail/55288/translate/en/?cHash=512b0cc0d502502270dabe2d1103a88f); [NCT04632290](https://clinicaltrials.gov/study/NCT04632290) | official registry portal; search abstract | trial registration identity; latest complete original record not rechecked |
| (ICH GCP, n.d., STIMO-BSI registry reprint) | Brain-controlled [[TBF-BS/EN/05_Applications and Translation/Treatment and Neuromodulation/Spinal Cord Stimulation\|Spinal Cord Stimulation]] in Patients With Spinal Cord Injury. | NCT04632290 reprint | [Registry reprint](https://ichgcp.net/clinical-trials-registry/NCT04632290) | third-party registry reprint; search abstract | subsequent optional ARC-BSI Lumbar upgrade; does not support verified efficacy |
