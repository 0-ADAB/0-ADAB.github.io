---
publish: true
aliases:
  - Lorach et al. 2023 brain–spine interface
title: Lorach et al. 2023 Brain-Spine Interface
description: Through bilateral epidural electrocorticography recording, adaptive movement decoding, and targeted spinal cord epidural electrical stimulation, voluntary lower-limb control, assisted walking, and rehabilitation-related functional improvements were validated in one participant with chronic incomplete cervical spinal cord injury.
created: 2026-12-19T06:26:15.419Z
---

# Lorach et al. 2023 Brain-Spine Interface

> **One-line introduction:** This brain–spine interface (BSI) decodes movement-related cortical activity into epidural electrical stimulation (EES) commands for the spinal cord, enabling one participant with chronic incomplete cervical spinal cord injury to actively modulate lower-limb movement and to stand and walk with assisted devices (Lorach et al., 2023, Nature).

## Quick Understanding

The system records cortical electroencephalographic activity while the participant attempts lower-limb movement, identifies the target movement and its intensity, and adjusts lumbosacral spinal cord stimulation in real time. Movement is executed by the participant's own neuromuscular system, not by an exoskeleton. The study evaluated both the immediate assistive effect with the system on and the functional improvement retained with stimulation off after rehabilitation training. These two outcomes cannot substitute for each other, nor do they prove that the damaged spinal cord's anatomy has been repaired (Lorach et al., 2023, Nature, Figs. 1–4).

## System Identity and Design Goals

- **Research entities:** EPFL, Lausanne University Hospital (CHUV), University of Lausanne, and NeuroRestore in Switzerland, in collaboration with CEA/Clinatec and other institutions in France.
- **System identity:** a brain-controlled spinal cord stimulation implementation in the STIMO-BSI clinical feasibility study; registration number NCT04632290 in the original paper.
- **Design goal:** to make the timing and intensity of spinal cord stimulation vary with the participant's movement intention, thereby improving voluntary lower-limb control and exploring functional benefit combined with neurorehabilitation.
- **Relationship to prior research:** the participant had previously taken part in the STIMO study (NCT02936453) and had already received spinal cord stimulation and rehabilitation training. He cannot be treated as a patient who never received relevant interventions.
- **Version scope:** limited to the original Nature study published online on 24 May 2023; does not merge performance of other participants, later systems, or commercial products. Verification date: 2026-12-08.

Source: (Lorach et al., 2023, Nature), author affiliations, Neurosurgical implantation of the BSI, Methods.

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Cortical recording side | Two WIMAGINE epidural recorders, each with 64 recording contacts | Covering sensorimotor cortex areas related to lower-limb movement | (Lorach et al., 2023, Nature), Fig. 1, Methods |
| Actual acquisition configuration | 32 channels selected per recorder, 586 Hz sampling; 64 acquisition channels bilaterally in total | Channels selected by movement-related information | Ibid., Methods, Extended Data Fig. 2 |
| External computation and communication | External antenna, base station, and processing unit receive cortical signals and run decoding and stimulation-control software | Implant side connects wirelessly; not equivalent to a fully external-device-free system | Ibid., Fig. 1, Discussion |
| Online decoding | Recursive exponentially weighted Markov-switching multilinear model (REW-MSLM) | Estimates movement state and continuous movement variables simultaneously | Ibid., Methods |
| Spinal cord stimulation pulse generator | ACTIVA RC implantable pulse generator, modified via a research-use wireless communication module | Receives real-time stimulation-control commands; not equivalent to an unmodified commercial configuration | Ibid., Fig. 1, Extended Data Fig. 1 |
| Spinal cord stimulation electrodes | Specify 5-6-5 implantable paddle electrode array, 16 contacts | Lumbosacral spinal cord epidural stimulation, targeting dorsal root entry zones | Ibid., Fig. 1, Extended Data Fig. 2 |
| Stimulation control | Stimulation programs configured per target muscle group and amplitude adjusted | Commands updated every 300 ms during experiments | Ibid., Adaptive online calibration of the BSI |
| Gait measurement | Wireless electromyography recording 1259 Hz; three-dimensional motion capture 100 Hz | Used for gait evaluation; cannot be directly considered necessary input for BSI online decoding | Ibid., Methods, Quantitative gait analysis |

The complete device design of WIMAGINE is not repeated in this node. Implantable recording and implantable stimulation are connected through an external computation and communication system; the two implants do not directly exchange all data. The original study did not provide, in materials obtained this round, the full system's battery life, communication packet-loss rate, or precise total power consumption, so no speculative values are filled in.

## Data and Control Flow

### Preoperative Localization and Stimulation Program Configuration

The study determined cortical recorder placement areas through preoperative functional localization and determined stimulation configurations suitable for each target muscle group through electromyographic responses evoked by spinal cord stimulation. Different electrode combinations can recruit different dorsal root afferent fibers, thereby modulating related spinal motor neuron pools. Stimulation programs include electrode polarity combinations, frequency, and amplitude corresponding to target muscle groups; control targets include bilateral hip, knee, and ankle movement (Lorach et al., 2023, Nature, Fig. 2, Extended Data Fig. 2).

### Signal Processing and Adaptive Decoding

| Processing stage | Original study configuration |
| --- | --- |
| Input | Bilateral epidural electrocorticography (ECoG) |
| Feature computation | 200–500 ms signal segments, 100 ms sliding step; complex continuous wavelet transform (CCWT) |
| Frequency settings | 2 Hz, 5–100 Hz (5 Hz intervals), 125, 150, 200 Hz |
| Temporal features | Wavelet output absolute values, downsampled to 2–5 time points per segment |
| Gating model | Estimates probability of each target movement state; hidden Markov model (HMM) used to stabilize state prediction |
| Expert model | Multilinear model predicts amplitude and direction of corresponding movements |
| Parameter estimation | Recursive exponentially weighted N-way partial least squares (REW-NPLS) |
| Update cycle | Prediction computed every 100 ms; model parameters updated every 15 s during calibration |

Source: (Lorach et al., 2023, Nature), Methods, Iterative online decoder calibration.

The calibration phase uses task cues to obtain labels for target states and movement variables, allowing initial system assistance to be progressively reduced. The walking model typically uses 30 repetitions each of left and right hip flexion, plus about 3 min of resting-state recording; rest training includes non-target hand and trunk movements and speech, to enhance discrimination of non-walking activities. Recalibration is performed later as needed, rather than continuously updating with unlabeled data.

### Stimulation Execution and Feedback Boundaries

After the decoder outputs movement state and continuous movement estimates, control software selects the corresponding stimulation program and adjusts stimulation amplitude. The seven-state experiment includes six movement-state categories for bilateral hip, knee, and ankle plus a resting state; it cannot be interpreted as a measured degrees of freedom of six joints simultaneously controlled independently and continuously.

Three time metrics need to be distinguished: prediction update interval 100 ms, stimulation command update interval 300 ms, and wireless stimulation adjustment link latency about 100 ms. Seven-state decoding latency is about 1.1 s; none of these metrics equals the whole system's end-to-end movement response time.

The participant uses actual movement and available sensory information to adjust subsequent actions. The system does not include a channel for writing artificial touch to sensory cortex. The study's adaptive decoding closed loop is also not the same concept as automatic joint-position feedback control (Lorach et al., 2023, Nature, Figs. 1–2, Methods).

## Actual Validation and System Performance

### Study Participant and Baseline

The main participant was a 38-year-old male with incomplete C5/C6 cervical spinal cord injury about ten years earlier. After five months of spinal cord stimulation-assisted rehabilitation, he could already take steps with a front-wheeled walker, and used stimulation at home for about three years afterward, with neurological recovery at a plateau. The 2023 study is not a validation in a complete spinal cord injury population, nor a single-intervention study from no walking ability to first steps (Lorach et al., 2023, Nature), Neurosurgical implantation of the BSI.

### Online Decoding and Immediate Function

| Metric | Original result | Applicable conditions |
| --- | --- | --- |
| Initial hip control | 97 ± 0.4% after about 90 s calibration | Specific task in Fig. 2c, not general decoding accuracy |
| Seven-state decoding accuracy | 74 ± 7% | Bilateral hip, knee, ankle, and rest; random baseline about 14%; standard error of mean (SEM) |
| Target muscle-group stimulation accuracy | 83 ± 6% | Stimulation evaluation in Fig. 2e, SEM; distinct from decoding accuracy |
| Seven-state decoding latency | about 1.1 ± 0.15 s | SEM; not equal to wireless stimulation link latency |
| Actual movement tasks | Standing, walking, and adapting to complex terrain | Single participant, with corresponding assistive devices; not representing unassisted normal gait |

Source: (Lorach et al., 2023, Nature), Figs. 2–3, Adaptive online calibration of the BSI, Abstract.

The original gait evaluation used both kinematic and electromyographic indicators and compared with foot-sensor-based stimulation control and healthy-person recordings. Gait analysis included 26 kinematic and electromyographic parameters, and principal component analysis (PCA) was used to describe overall gait differences. Steps shorter than 10 cm were counted as failures. Complete per-condition chart values were not obtained, so gait recovery percentages or overall walking success rates are not added.

### Long-Term Stability and Home Use

The original study reported some changes in cortical signal spectra in the first month, then overall stabilization, with mean spectral power decreasing about 0.03 dB/day. The same decoder still supported six-joint movement control in sessions two months apart. Walking decoding performance and effective amplitude ranges of stimulation programs were generally stable over nearly one year of observation, with recalibration still performed as needed.

The abstract and Discussion report feasibility of independent home use. This does not mean complete independence from external hardware, assisted walking devices, or any maintenance support, nor daily continuous use for a year (Lorach et al., 2023, Nature), Fig. 3, Extended Data Figs. 5–6.

### Rehabilitation Training and Function with Stimulation Off

The study set a decoding and stimulation-configuration phase of about six weeks, followed by 15 weeks of 40 rehabilitation sessions, each about 1–3 h. Contents included BSI-assisted walking, single-joint movement, balance training, and conventional physical therapy.

| Evaluation | Original report | Interpretation limits |
| --- | --- | --- |
| Voluntary hip flexion | Improved voluntary control with stimulation off | Not anatomical repair |
| Light-touch sensation score | Increased by 4 points | Sensory score change reported in original paper |
| Walking Index for Spinal Cord Injury II (WISCI II) | 6 before STIMO, 16 after STIMO-BSI | Spans two studies before and after; not all 10-point gain attributed to BSI |
| Walking with stimulation off | Able to walk more than 10 m with crutches, without another person's physical assistance | Still using assistive devices, not unassisted walking |
| Other clinical evaluations | Improvements in six-minute walk, weight-bearing capacity, timed up-and-go, and Berg Balance Scale | Specific scores not verified item by item this round, not added |

Source: (Lorach et al., 2023, Nature), Fig. 4, Methods.

Post-rehabilitation improvements come from single-participant longitudinal observation; training included both BSI and conventional physical therapy, and spinal cord stimulation interventions had been given previously. The independent therapeutic effect of BSI, population average efficacy, or permanent recovery cannot be determined from this.

## Application and Translation Status

The study supports technical feasibility of assisted standing, walking, and individualized neurorehabilitation for patients with chronic incomplete cervical spinal cord injury. An important feature is that the actual actuator is the participant's own lower limbs, with movement control via spinal neuromodulation rather than direct peripheral muscle stimulation.

The study recorded use in laboratory and community environments and reported a degree of independent home operation. This result should not be extrapolated to all injury severities, complete spinal cord injury, or upper-limb functional restoration.

The STIMO-BSI registration number NCT04632290 was verified against the original paper and serves only to identify the historical clinical feasibility study. Current registration status and regulatory authorization were not independently verified this round, and research use is not conflated with marketing authorization (Lorach et al., 2023, Nature), Abstract, Discussion, Methods.

## Safety, Reliability, and Applicability Limits

| Item | Evidence and limits |
| --- | --- |
| Implantation risks | Requires cranial recorder and spinal cord stimulator implantation; complete adverse-event table and surgical complication records not obtained this round, so absence of adverse events cannot be concluded |
| Intention misrecognition | Extended Data Fig. 3 shows detection experiments for stopping and resuming walking; no false trigger in a specific sequence cannot prove long-term false-trigger rate is zero |
| Calibration and drift | Spectral changes in first month, overall stable afterward; calibration still needed as required |
| Walking safety | Study relies on corresponding assistive devices and individualized stimulation configurations; independent balance and fall risk in all environments not verified |
| External devices | Base station, computing unit, and antennas still require external configuration; original Discussion lists device miniaturization as a future need |
| Evidence applicability | One participant with incomplete injury and prior stimulation and rehabilitation experience; insufficient to determine risk-benefit ratio for other patients |

Source: (Lorach et al., 2023, Nature), Methods, Extended Data Figs. 3, 5–6, Discussion.

Stimulation configurations are historical research records and do not constitute clinical procedure recommendations. Complete failure-recovery mechanisms, stimulation limits, long-term infection rates, cumulative adverse events, and information-security indicators require verification with the full original paper and supplementary materials.

## Version Evolution and Reproduction Materials

The original paper clearly distinguishes the prior STIMO spinal cord stimulation study from the STIMO-BSI brain-controlled stimulation implementation. The 2023 implementation adds cortical recording and real-time intention decoding and modifies the pulse generator's wireless control link; it cannot be regarded as merely renaming the prior stimulation protocol.

- Fig. 1: System composition and signal-control paths.
- Fig. 2: Stimulation configuration, online calibration, and multi-state control.
- Fig. 3: Walking function and long-term use performance.
- Fig. 4: Rehabilitation-related functional changes.
- Extended Data Fig. 1–2: Communication link and implant localization, feature selection, and stimulation configuration.
- Extended Data Fig. 5–6: Long-term stability and cross-session control.

The original paper's Data availability and Code availability both provide a [Zenodo data and MATLAB auxiliary script entry](https://doi.org/10.5281/zenodo.7680471). This round verified the link statement in the original text, but direct access to the repository page failed; actual files were not downloaded, run, or verified, and it is not claimed that the repository contains complete online control software and hardware manufacturing materials.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Lorach et al., 2023, Nature) | Lorach, H., Galvez, A., Spagnolo, V., et al. (2023). Walking naturally after spinal cord injury using a brain–spine interface. | Nature, 618, 126–133; published online 2023-05-24; PMID 37225984 | [DOI](https://doi.org/10.1038/s41586-023-06094-5); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37225984/); [PMC10232367](https://pmc.ncbi.nlm.nih.gov/articles/PMC10232367/) | Original human study, single-participant clinical feasibility study | Verified PubMed document identity and publisher-retrieved abstract, main text, Methods, related figure captions, and data statement; direct opening of publisher and PMC full text was restricted, and full text, supplementary materials, and adverse events were not verified item by item. Supports specific configuration and functional performance, not population efficacy. |
