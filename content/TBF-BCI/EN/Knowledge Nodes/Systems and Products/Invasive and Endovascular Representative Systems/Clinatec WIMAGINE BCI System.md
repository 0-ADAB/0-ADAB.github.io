---
publish: true
aliases:
  - WIMAGINE
  - WIMAGINE BCI
  - Clinatec BCI platform
title: Clinatec WIMAGINE BCI System
description: A fully implanted wireless epidural ECoG recording platform developed by CEA-Clinatec, together with its exoskeleton and virtual-avatar control implementations, covering wireless power delivery, online adaptive decoding, long-term human recording, failure events, and subsequent brain–spinal interface translation.
created: 2026-12-19T06:26:15.345Z
---

# Clinatec WIMAGINE BCI System

> **One-sentence introduction:** WIMAGINE is a wireless fully implanted epidural cortical electroencephalography recording device and associated BCI platform developed by CEA-Clinatec in France. It powers the implant wirelessly from outside the body, telemeters cortical activity, and decodes movement intent online to control a virtual avatar or exoskeleton; it has validated the feasibility of multidimensional motor control in human participants with tetraplegia and has been used in subsequent brain–spinal interface research. (Mestais et al., 2015, IEEE TNSRE; Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature)

## Quick understanding

WIMAGINE is characterized by placing the electrodes and recording electronics at the opening in the skull, with electrodes contacting the outer surface of the dura mater, without penetrating brain tissue. An external antenna powers the implant and receives data; a computer estimates control intent from movement-related ECoG activity and thereby operates a virtual avatar or wearable robot.

The 2019 exoskeleton experiment contained two distinct control modes: multidimensional continuous control of upper-limb position and wrist rotation, and on/off control of preset lower-limb walking actions. Robotic walking required external suspension support; it must not be understood as the user maintaining balance or controlling both legs joint-by-joint autonomously through the BCI. (Benabid et al., 2019, Lancet Neurol, Fig. 1, 5)

Wireless full implantation does not mean the entire system is inside the body; use still depends on external power, antennas, computing devices, and actuators.

## System identity and design goals

| Item | Content |
| --- | --- |
| Name | WIMAGINE (Wireless Implantable Multi-channel Acquisition system for Generic Interface with Neurons) |
| Developers | CEA, Leti, Clinatec, in collaboration with Université Grenoble Alpes, CHU Grenoble Alpes, and others |
| Interface category | Epidural ECoG (epidural electrocorticography) |
| Representative system | Bilateral WIMAGINE recorders, external base station, Adaptive Brain Signal Decoder (ABSD), and EMY exoskeleton / virtual avatar |
| Human study | BCI and Tetraplegia, NCT02550522 |
| Goal | Provide external actuator control for people with severe motor impairment and explore long-term stable, multi-degree-of-freedom assistive movement |
| Scope of this node | Recording platform, 2019 exoskeleton, and subsequent decoding and long-term recording studies on the same platform |
| Verification date | 2026-12-07 |

Source: (Costecalde et al., 2014, EMBC; Sauter-Starace et al., 2019, Front Neurosci; Benabid et al., 2019, Lancet Neurol; Moly et al., 2023, Front Hum Neurosci).

### Object and version boundaries

- WIMAGINE strictly refers to the implantable recorder; this node adopts the broader system name to cover the external modules that form a complete BCI with it.
- EMY (Enhancing MobilitY) is a four-limb exoskeleton actuator, not an implant, and not a required component of all WIMAGINE applications.
- ABSD is a research-use adaptive decoding software framework; the specific model changes with each experiment.
- NCT02550522 is a French research registration, not a commercial product number.
- The 2023 brain–spinal interface by Lorach et al. used WIMAGINE to acquire brain activity and connected to a spinal stimulation system; this node records the shared-platform relationship, while its spinal stimulation, walking results, and complications should be maintained independently in a dedicated brain–spinal interface node.
- ONWARD ARC-BCI is a subsequent integration and commercial-development direction and must not be regarded as a renaming of the 2019 exoskeleton implementation.

Source: (Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature; CEA, 2024, ONWARD licensing announcement).

### Participant identification

The 2019 paper enrolled two participants; the first had the device removed and withdrew from the study because of an implant communication technology failure. The second was a 28-year-old male with tetraplegia after C4–C5 spinal cord injury, implanted on 2017-06-21 and completing about two years of observation as described in the paper. The 2021 long-term recording paper refers to P1 (implanted June 2017) and P2 (implanted November 2019) under a different numbering convention; this P1 must not be mistaken for the first participant who withdrew in 2019 because of a technical failure. (Benabid et al., 2019, Lancet Neurol; Larzabal et al., 2021, J Neural Eng)

The 2026 study by Pollina et al. concerned a participant with incomplete C6 spinal cord injury and residual motor function who received bilateral implants in November 2019. These data are consistent with the aforementioned subsequent implantation time, but this node does not independently confirm the anonymized identifier in the absence of an explicit cross-paper identity mapping. Participant counts across papers cannot be added directly.

## System architecture and key components

### Implant side and wireless link

| Module or specification | Function / parameter and unit | Corresponding version and condition | Source |
| --- | --- | --- | --- |
| Recording electrodes | 64 platinum–iridium (90:10) contacts per implant, plus 5 reference electrodes | 2019 public configuration | (Benabid et al., 2019, Lancet Neurol) |
| Electrode diameter | 2 mm | 2019 human exoskeleton and 2023 brain–spinal study descriptions | (Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature) |
| Electrode diameter (alternative literature description) | 2.3 mm | 2019 animal engineering paper and 2023 decoding paper | (Sauter-Starace et al., 2019, Front Neurosci; Moly et al., 2023, Front Hum Neurosci) |
| Electrode spacing | 4–4.5 mm | Published planar array layout | (Sauter-Starace et al., 2019, Front Neurosci) |
| Packaging | Titanium shell with silicone coating; approximately 50 mm diameter, thickness about 7.5–12 mm | Configuration described in the 2019 engineering paper | (Sauter-Starace et al., 2019, Front Neurosci) |
| Recording location | Epidural over bilateral upper-limb sensorimotor cortex | 2019 exoskeleton study | (Benabid et al., 2019, Lancet Neurol) |
| Wireless power | 13.56 MHz inductive power delivery | Implant recorder and external power antenna | (Benabid et al., 2019, Lancet Neurol) |
| Wireless telemetry | 402–405 MHz medical implant communications band | Published research configuration | (Sauter-Starace et al., 2019, Front Neurosci) |
| Wireless data rate | Link limit not exceeding 250 kbit/s | 2019 human configuration; not the control-information rate | (Benabid et al., 2019, Lancet Neurol) |
| Actual acquisition configuration | 32 channels per side at 586 Hz; 64 channels total bilaterally | 2019 exoskeleton and 2023 brain–spinal interface implementations | (Benabid et al., 2019, Lancet Neurol; Lorach et al., 2023, Nature) |
| Signal filtering | 0.5–300 Hz | Implant-side filtering settings described in subsequent decoding studies | (Moly et al., 2023, Front Hum Neurosci) |
| Input-referred noise | Less than 1 μV RMS (0.5–300 Hz) | Abstract of the engineering paper, 2015 issue | (Mestais et al., 2015, IEEE TNSRE) |

Electrode diameters of 2 and 2.3 mm come from different publications; this round did not obtain device engineering drawings or revision records and cannot determine whether this reflects a design difference, a definition of the contact surface, or a rounding convention. The source correspondence is retained and not synthesized into a single unified precise value.

There are 128 physical recording electrodes bilaterally, but the human tasks above transmit only 32 channels per side. Non-selected electrodes are not equivalent to failed electrodes; the selection is constrained by wireless transmission capacity and sampling settings. 586 Hz is the sampling rate and 0.5–300 Hz is the reported filtering setting; one cannot infer from these that there is a complete alias-free useful bandwidth at 300 Hz.

### External devices and actuators

| Module | Function / parameter | Applicable condition |
| --- | --- | --- |
| External head-worn antenna | Fixed to a helmet, corresponding to the implant-side power and communication antennas | 2019 human configuration |
| Base station and computer | Receives wireless data and runs external decoding | Human-study platform |
| ABSD | Adaptive model training and online decoding | 2019 exoskeleton configuration |
| Virtual avatar | Limb movements and target-task feedback on screen | Laboratory and home training |
| EMY | Four-limb powered exoskeleton, 14 actuated joints / 14 mechanical degrees of freedom, mass 65 kg | 2019 paper Fig. 1 |
| Robot controller | Receives position-increment commands every 100 ms and generates joint motion | Continuous upper-limb control |
| Lower-limb gait program | Neural switch triggers preset walking | Not continuous multi-joint neural decoding |
| Suspension system | Supports and assists balance | Necessary condition for physical exoskeleton walking experiments |

Source: (Benabid et al., 2019, Lancet Neurol, Fig. 1–3).

The approximately 2.5-hour autonomous power capability described in the paper belongs to the EMY actuator, not to the implant recorder battery life. WIMAGINE uses external power delivery; this duration cannot be attributed to the brain device.

Unified clinical-device quantization bits, power-delivery efficiency, tissue temperature rise, wireless packet-loss rate, complete firmware versions, and production specification sheets were not obtained. Engineering-test noise cannot be equated to the signal-to-noise ratio or decoding accuracy of human ECoG.

## Data and control flow

### 2019 exoskeleton implementation

```mermaid
flowchart TD
    A["Motor intention or imagery"] --> B["Bilateral epidural ECoG"]
    B --> C["WIMAGINE signal acquisition"]
    P["External inductive power"] -.-> C
    C --> D["Wireless base station"]
    D --> E["Adaptive brain signal decoder"]
    E --> F["Continuous upper-limb commands"]
    E --> G["Discrete walking switch"]
    F --> H["Avatar or EMY controller"]
    G --> I["Preset gait programme"]
    I --> H
    H --> J["Visual feedback"]
    J --> A
```

The figure is a functional-level flow organized from Fig. 1–3 of the 2019 paper, not an electrical wiring diagram. The walking switch and continuous upper-limb control correspond to different task modes; they do not indicate that the study decoded all four-limb joints independently at the same time. (Benabid et al., 2019, Lancet Neurol)

1. Before surgery, fMRI, MEG, and other methods were used to locate sensorimotor-related activity and determine the recording area.
2. Bilateral implants acquire epidural ECoG and transmit it to an external base station.
3. The ABSD extracts movement-related features and trains a model using task labels and actuator state.
4. The online model estimates movement commands from neural activity, and the robot controller converts output into actual motion.
5. The user observes actuator feedback and adjusts subsequent movement intent.

In 2019 the study first used recursive exponentially weighted N-way partial least squares (REW-NPLS) regression, later combined with a Markov switching linear model (MSLM) to improve selection among task states and support of the resting state. The system control update rate was 10 Hz. The paper describes decoding within about 350 ms; model processing or decision time is not treated here as the complete end-to-end latency from intent to actual mechanical motion.

The upper-limb control task was gradually increased to eight dimensions: three-dimensional translation and one degree of wrist rotation for each of the left and right hands. The robot has 14 mechanical degrees of freedom, which does not mean the participant continuously controlled all 14 dimensions simultaneously. The model can reduce activity in control dimensions not actively selected by the user, thereby supporting task switching. (Benabid et al., 2019, Lancet Neurol)

### Subsequent features and adaptive models

The 2023 paper by Moly et al. explicitly describes the existing closed-loop data used in its analysis: 64 ECoG channels, 1 s time windows taken at 100 ms steps, features extracted with the Morlet complex continuous wavelet transform over 10–150 Hz in 10 Hz intervals, then organized into a 10 × 15 × 64 time–frequency–space tensor. Three-dimensional position increments were sent to the actuator at 10 Hz. (Moly et al., 2023, Front Hum Neurosci, Methods 2.5–2.7)

The above feature parameters correspond to this specific algorithmic study, not a fixed configuration of all subsequent WIMAGINE systems. The paper proposes a sparse-penalty model grouped by structure such as space and uses existing online recordings for pseudo-online offline comparison; offline improvements must not be interpreted as gains already deployed in participants' real-time control chain.

Visual feedback is external sensory feedback. The WIMAGINE recorder itself does not directly stimulate the somatosensory cortex in the studies above. Subsequent combination with spinal or peripheral electrical stimulators forms new execution pathways, but the original recorder cannot on that basis be called a bidirectional device with cortical sensory writing.

## Actual validation and system performance

### 2014–2015: Engineering platform and preclinical design

A 2014 conference study introduced a platform composed of a wireless recorder, decoding software, and a four-limb exoskeleton. The formal engineering paper in the 2015 issue discussed 64-electrode acquisition, selectable gain and sampling, packaging, and biocompatibility evaluation. (Costecalde et al., 2014, EMBC; Mestais et al., 2015, IEEE TNSRE)

The input-referred noise reported in the 2015 abstract is an electronic recording-system metric, not a human-task signal-to-noise ratio. The engineering paper's statement that the design met the safety and reliability requirements for clinical trials cannot replace a specific market authorization. This round verified only the abstract and DOI of the early engineering paper, not its complete test records.

### 2019: Long-term ovine model validation

Sauter-Starace et al. implanted one recording device in each of two sheep and observed them for about ten months, including resting ECoG and somatosensory evoked potentials (SSEP), and evaluated signal quality and tissue reaction.

| Metric | Result and applicable condition |
| --- | --- |
| Sample | Two sheep |
| Observation time | 10 months |
| Useful bandwidth | About 230 Hz in both animals |
| Evoked potentials | Phase reversal in sensorimotor area still observed |
| Tissue and signal observation | Authors considered tissue reaction did not significantly impair recording quality during the observation period |

Source: (Sauter-Starace et al., 2019, Front Neurosci), Abstract, Methods, Discussion.

Skull curvature and array contact conditions in animal models differ from humans; the study used a single device rather than the human bilateral configuration. Ten months of stable recording does not equal years of human implantation safety or long-term motor decoding performance.

### 2019: Human proof of concept of the four-limb exoskeleton

#### Study design and participants

Two people underwent surgery; the first withdrew because of implant communication failure, and the second participated in subsequent functional studies. The second was followed for about two years from June 2017 to July 2019. Detailed task progression is presented mainly for the first 20 months; the 24-month follow-up must not be interpreted as all eight-dimensional tasks being conducted continuously for two years. (Benabid et al., 2019, Lancet Neurol, Methods, Results, Fig. 5)

The participant retained some biceps and wrist movement and cannot be described as someone completely without any residual upper-limb movement. The study aimed at functional compensation, and the authors explicitly stated that no improvement in the participant's own neurological deficit was observed.

#### Lower-limb walking switch

| Task | Number of trials | True-positive rate (mean±SD) | False-positive metric (mean±SD) | AUC (mean±SD) |
| --- | ---: | --- | --- | --- |
| Walking video game | 18 | 82.5 ± 8.6% | 12.5 ± 5.9% | 0.78 ± 0.14 |
| Avatar walking | 15 | 92.1 ± 4.3% | 4.9 ± 1.9 events/min | 0.84 ± 0.05 |
| Suspended exoskeleton walking | 6 | 72.6 ± 15.3% | 7.1 ± 5.6 events/min | 0.84 ± 0.06 |

Source: (Benabid et al., 2019, Lancet Neurol), Results, Fig. 5–6.

The true-positive rate evaluates switch detection, not gait correctness. False-positive proportions and false triggers per minute have different denominators and cannot be compared directly. AUC is the area under the ROC curve, not a percentage task-success rate.

The paper reports a total walking distance of 145 m, 480 steps, and 39 walking bouts. This is not a single continuous independent-walking record, nor a distance walked without suspension. The original text explicitly states the exoskeleton could not maintain balance independently and required ceiling suspension.

#### Upper-limb target tasks: progressively increasing control dimensions

| Actuator / task | Control dimensions | Number of trials | Hit rate (mean±SD, %) | Path ratio (mean±SD) |
| --- | ---: | ---: | --- | --- |
| Two-dimensional target, left hand | 2 | 17 | 80.0 ± 15.5 | 2.8 ± 1.4 |
| Two-dimensional target, right hand | 2 | 19 | 82.2 ± 12.0 | 3.3 ± 1.5 |
| Avatar, left hand three-dimensional | 3 | 7 | 56.9 ± 15.3 | 6.8 ± 4.1 |
| Avatar, right hand three-dimensional | 3 | 11 | 52.5 ± 11.0 | 6.6 ± 3.6 |
| Avatar, both hands two-dimensional | 4 | 7 | 69.6 ± 6.1 | 3.8 ± 1.5 |
| Avatar, both hands three-dimensional | 6 | 6 | 57.2 ± 9.5 | 6.3 ± 3.2 |
| EMY, left hand three-dimensional | 3 | 2 | 68.9 ± 1.1 | 5.7 ± 2.4 |
| EMY, right hand three-dimensional | 3 | 1 | 61.5 | 6.1 ± 2.5 |
| EMY, both hands two-dimensional | 4 | 1 | 83.8 | 8.4 ± 4.7 |
| EMY, both hands three-dimensional | 6 | 1 | 71.4 | 5.3 ± 1.4 |

Source: (Benabid et al., 2019, Lancet Neurol), Fig. 5 (image verification against institutional archive PDF p. 7). For single-trial results, no nonexistent cross-trial standard deviation was added; where the original table still reported a dispersion measure for some single trials, it is not interpreted as cross-trial statistics.

Path ratio is defined as actual movement distance divided by the straight-line distance from start to target, with an ideal value of 1. Larger values indicate extra path; movement efficiency cannot be judged from hit rate alone. Task complexity, practice amount, and number of trials differed across stages, so this does not constitute a strict comparison of dimensional effects or actuator superiority.

#### Eight-dimensional task

| Metric | Virtual avatar | Physical EMY |
| --- | --- | --- |
| Number of trials | 11 | 5 |
| Bimanual three-dimensional target hit rate (mean±SD) | 64.0 ± 5.1% | 70.9 ± 11.6% |
| Wrist pronation/supination target hit rate (mean±SD) | 89.7 ± 5.2% | 99.2 ± 1.8% |
| Bimanual three-dimensional path ratio (mean±SD) | 5.2 ± 1.4 | 9.8 ± 3.5 |
| Wrist rotation path ratio (mean±SD) | 5.0 ± 1.5 | 4.0 ± 1.0 |
| BCI-controlled duration (mean±SD per session) | 29.2 ± 5.2 min | 22.3 ± 7.7 min |

Source: (Benabid et al., 2019, Lancet Neurol), Fig. 5.

The 64.0% and 70.9% in the abstract correspond to the bimanual three-dimensional target hit metric in the eight-dimensional configuration, not the overall success rate after merging all wrist and translation targets. The virtual avatar can be used at home; the physical exoskeleton was used in the laboratory. The two must not be conflated as long-term independent home exoskeleton walking.

#### Decoder reuse

In 2019 the walking-avatar model was reported to work for about four weeks without recalibration and the later eight-dimensional model for about seven weeks; model upgrades and training were still performed during the study. No recalibration means reuse of a model within a specific test interval, not that initial training or lifetime adaptation is unnecessary. (Benabid et al., 2019, Lancet Neurol)

### 2021: Long-term human recording stability

Larzabal et al. performed a longitudinal analysis of resting ECoG in two bilateral-implanted participants with tetraplegia, observing them for 32 and 14 months respectively. The authors also compared movement-imagery time–frequency activity and reported good task-discrimination capability at about one month and two years after implantation. (Larzabal et al., 2021, J Neural Eng)

This study provides evidence of long-term neural signal quality but cannot be regarded as both participants completing 32 months of observation, nor directly converted into long-term online control accuracy. Because this round mainly obtained the formal abstract and CEA publication records, per-frequency-band changes, per-electrode impedance, confidence intervals, and unverified statistical values were not added.

### 2022: Long-cycle fixed-model control

Moly et al. established a decoder reusable across time through REW-MSLM adaptive training, studying alternating bimanual three-dimensional reaching and wrist rotation control.

| Metric | Reported result |
| --- | --- |
| Task dimensions | Bimanual three-dimensional reaching, six dimensions; plus both wrists' rotation, eight dimensions |
| Control mode | Asynchronous, alternating bimanual tasks, including resting state |
| Physical exoskeleton fixed-model observation span | 167 days |
| Virtual avatar fixed-model observation span | 203 days |
| Study nature | Single case, online closed-loop control across experimental sessions |

Source: (Moly et al., 2022, J Neural Eng), abstract and body search excerpts.

The 167 and 203 days are calendar spans of model reuse, not continuous uninterrupted control duration. This study and the 2019 one are subsequent model-stability studies on the same platform and cannot be added as independent participants. This round did not fully obtain all formal paper tables, so unverified per-state success rates are not filled in.

### 2023: Structured sparse decoding study

Moly et al. used data from 43 sessions obtained between days 468–666 after implantation, with the first six sessions for training and the last 37 for evaluation; the original closed-loop model training took about 3 hours 37 minutes in total. The study performed pseudo-online analysis on existing recordings and compared sparse with non-sparse decoders. (Moly et al., 2023, Front Hum Neurosci, Methods 2.5–2.7)

Its value lies in exploring ways to reduce model input size and improve generalization and computational efficiency. The 43 sessions are not 43 participants; offline algorithm results are influenced by the original online model and feedback behavior and cannot be directly generalized to real-time closed-loop deployment.

### 2026: Separation of neural representations of movement execution and motor imagery

Pollina et al. published on 2026-03-31 a study of one participant with incomplete C6 spinal cord injury. Through ECoG features and neural subspace analysis, they distinguished shared and relatively independent neural-activity dimensions in actual execution and motor imagery and examined decoding when both behaviors occurred simultaneously. (Pollina et al., 2026, Nat Commun)

This work is relevant to WIMAGINE's potential multitask control and residual-movement interference problems, but it is not a direct performance update of the 2019 exoskeleton, nor a clinical efficacy study validating simultaneous independent control of multiple real actuators. This round confirmed the formal publication record, abstract, partial body index, and data archive, but did not fully re-check classification-result denominators and model details, so no specific accuracy values are filled in.

## Application and translation status

| Application | Available evidence and scope |
| --- | --- |
| Virtual avatar and games | Human target control, home training, and long-term model-reuse studies |
| Four-limb exoskeleton | Single-case human proof of concept; walking depends on preset actions and external support |
| Brain–spinal interface | The 2023 Nature human study used WIMAGINE combined with a spinal stimulator; independent system implementation |
| Peripheral functional electrical stimulation | A preprint on bimanual object manipulation was found; formal publication status and complete results not verified |
| Stroke rehabilitation | Registration leads such as BCI4STROKE-Arm in 2026 were found; this does not mean efficacy has been confirmed |

Source: (Benabid et al., 2019, Lancet Neurol; Moly et al., 2022, J Neural Eng; Lorach et al., 2023, Nature; 2025, Research Square, FES preprint; ICH GCP, 2026, BCI4STROKE-Arm).

### Clinical research and regulation

The French BCI and Tetraplegia study is registered as [NCT02550522](https://clinicaltrials.gov/study/NCT02550522) and was approved by the French ANSM (2015-A00650-49) and the ethics committee CPP (15-CHUG-19). (Moly et al., 2023, Front Hum Neurosci)

The 2019 original paper reported initial results among five planned participants, not the current final enrollment or implantation count. The complete original registry status, results table, and all safety endpoints at the verification date were not obtained, so the latest precise total sample or completion status is not filled in.

Subsequent cross-system study entry points:

| Study | Registration or source | Boundary |
| --- | --- | --- |
| STIMO-BSI | [NCT04632290](https://clinicaltrials.gov/study/NCT04632290) | Lower-limb brain–spinal interface, with a named human paper in 2023 |
| Upper-limb brain–spinal interface | [NCT05665998](https://clinicaltrials.gov/study/NCT05665998) | WIMAGINE combined with cervical epidural spinal stimulation; registry repost |
| BCI4STROKE-Arm | [NCT07477613](https://clinicaltrials.gov/study/NCT07477613) | Chronic stroke upper-limb rehabilitation study; plans to combine FES, robotic orthoses, and video-observation training |

Source: (Lorach et al., 2023, Nature; Now in Humans, undated, NCT05665998; ICH GCP, 2026, BCI4STROKE-Arm).

Registry reposts are used only to confirm subsequent study leads; the latest protocol versions, enrollment numbers, and results of all original registrations were not directly checked. Planned rehabilitation scale endpoints must not be written as already-achieved improvements.

### Technology licensing and commercial development

In October 2024, CEA and ONWARD Medical announced an exclusive licensing agreement under which ONWARD would further develop and commercialize WIMAGINE technology in its ARC-BCI system. ONWARD's website still describes ARC-BCI as an investigational system and discloses its receipt of US FDA breakthrough device designation. (CEA, 2024, ONWARD licensing announcement; ONWARD, undated, BCI)

A commercial-development license is an intellectual-property and collaboration arrangement, not medical-device marketing authorization; breakthrough device designation is also not marketing authorization. No marketing-authorization document for a named complete WIMAGINE exoskeleton BCI or ARC-BCI system was obtained. Regulatory approvals of other independent spinal stimulation products must not be transferred to this system.

## Safety, reliability, and applicability limitations

### Observed negative evidence

The 2019 original paper records that the first participant's device briefly activated during skin closure and then stopped communicating; the recorder was subsequently removed and the participant withdrew. The team reported finding and correcting the technical problem before the second participant's implantation. This round did not obtain the complete root-cause analysis in the supplement and does not infer whether the failure lay in the antenna, power supply, packaging, or other electronic modules. (Benabid et al., 2019, Lancet Neurol, Methods)

During the second participant's roughly two-year follow-up, the authors reported no adverse effects or surgical complications, but the body text describes an increase in signal amplitude after resorption of postoperative epidural serosanguineous fluid: 13.7 ± 4.47 μV RMS before postoperative day 15 and 18.7 ± 6.54 μV RMS on days 30–379. This clinical observation is retained without independently reclassifying the adverse-event grade or broadly claiming that all implantations were problem-free. (Benabid et al., 2019, Lancet Neurol, Results)

The 2023 brain–spinal interface study has additional relevant implantation-complication and maintenance evidence, which should be interpreted according to that study's configuration rather than merged directly into the 2019 exoskeleton case denominator. This node did not perform a systematic review of all WIMAGINE implantation safety events.

### Engineering risks and limitations

| Item | Known conditions and evidence boundaries |
| --- | --- |
| Surgical invasiveness | Epidural placement avoids penetrating brain tissue but still requires skull surgery and long-term implantation |
| Device reliability | First communication failure and removal occurred; subsequent correction does not prove all failure modes were eliminated |
| Signal stability | Up to 32 months of resting ECoG follow-up in two people and animal data support feasibility; not proof of population-wide lifetime stability |
| Wireless link | Limited data rate, only 32 channels per side in the representative human configuration; complete packet-loss and failure-recovery statistics not obtained |
| Wireless power | Depends on head-worn antenna and external power delivery; long-term thermal safety, alignment, and interruption management need independent validation |
| Imaging compatibility | The 2019 paper states the recorder at that time was incompatible with MRI and MEG; CT could be used for imaging follow-up. Conditions for later versions cannot be assumed automatically |
| Decoder misoperation | False positives were observed in the walking switch; the true-positive rate should not be reported alone |
| Robotic balance | 2019 EMY walking had to rely on external suspension; fall protection and independent balance were not validated |
| Own-movement recovery | The 2019 study observed no improvement in the participant's own clinical function; exoskeleton movement is not neural repair |
| Maintenance and home independence | Evidence of home avatar training and model reuse exists; evidence of long-term unattended physical-exoskeleton operation is lacking |
| Data protection | Complete wireless security, access permissions, software updates, and cybersecurity validation were not obtained |

Source: (Benabid et al., 2019, Lancet Neurol; Larzabal et al., 2021, J Neural Eng; Moly et al., 2022, J Neural Eng).

Early studies focused on small case numbers and repeated tasks, insufficient to exclude rare complications, long-term material degradation, or failures in all environments. Missing safety data must not be treated as zero events; trial approval does not mean all potential uses have been proven safe.

## Version evolution and reproduction resources

| Time | Verifiable event |
| --- | --- |
| 2014–2015 | Engineering studies of wireless recorder and exoskeleton platform |
| 2017 | Implantation of the representative exoskeleton participant |
| 2019 | Ten-month ovine study and human exoskeleton proof of concept |
| 2021 | Long-term human ECoG recording stability study in two people |
| 2022 | About six-month fixed-model reuse study |
| 2023 | Structured sparse decoding study; formal publication of brain–spinal interface |
| 2024 | CEA signed exclusive license with ONWARD |
| 2026 | Formal publication of motor-imagery vs execution separation study; stroke rehabilitation registration lead |

This table lists research and translation events, not a complete hardware-generation or firmware-version table.

Verifiable resources:

- 2019 exoskeleton paper: [institutional archive PDF](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf), Fig. 1–6.
- 2019 engineering animal study: [open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6712079/).
- 2022 fixed model: [formal DOI](https://doi.org/10.1088/1741-2552/ac59a0), [preprint](https://arxiv.org/abs/2201.10449); the formal paper takes precedence.
- 2023 sparse decoding: [public full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10025377/).
- 2026 motor representations: [data archive NEMAR nm000408](https://www.nemar.org/dataset/nm000408), [analysis code Zenodo](https://doi.org/10.5281/zenodo.18317718), listed by the authors' research-data entry.

This round did not download or run data or code, did not obtain complete clinical-device design, production firmware, original exoskeleton control software, or all human data, and did not actually reproduce results. Public data and algorithms do not constitute a medical-device implementation directly applicable to patients.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Mestais et al., 2015, IEEE TNSRE) | Mestais CS et al. WIMAGINE: Wireless 64-Channel ECoG Recording Implant for Long Term Clinical Applications. | IEEE Trans Neural Syst Rehabil Eng, online 2014, 2015 issue | [10.1109/TNSRE.2014.2333541](https://doi.org/10.1109/TNSRE.2014.2333541); [PubMed](https://pubmed.ncbi.nlm.nih.gov/25014960/) | Original engineering study; abstract | Recorder design, noise, biocompatibility; full text not fully re-checked |
| (Costecalde et al., 2014, EMBC) | Costecalde T et al. CLINATEC BCI platform based on the ECoG-recording implant WIMAGINE and the innovative signal-processing: preclinical results. | IEEE EMBC 2014 | [10.1109/EMBC.2014.6943817](https://doi.org/10.1109/EMBC.2014.6943817) | Engineering conference paper; abstract | Platform and exoskeleton architecture; not human results |
| (Sauter-Starace et al., 2019, Front Neurosci) | Sauter-Starace F et al. Long-Term Sheep Implantation of WIMAGINE, a Wireless 64-Channel Electrocorticogram Recorder. | Front Neurosci 13:847, 2019-08-21 | [10.3389/fnins.2019.00847](https://doi.org/10.3389/fnins.2019.00847); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6712079/) | Original animal study; body text | Two sheep, device structure, ten-month useful bandwidth; not human safety |
| (Benabid et al., 2019, Lancet Neurol) | Benabid AL, Costecalde T, Eliseyev A et al. An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. | Lancet Neurol 18, 1112–1122; online 2019-10-03 | [10.1016/S1474-4422(19)30321-7](https://doi.org/10.1016/S1474-4422\(19\)30321-7); [institutional full-text PDF](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf) | Original human study; body text, image verification of Fig. 1, 4, 5 | Core system architecture, per-task results, first failure; supplementary material not fully verified |
| (Larzabal et al., 2021, J Neural Eng) | Larzabal C, Bonnet S, Costecalde T et al. Long-term stability of the chronic epidural wireless recorder WIMAGINE in tetraplegic patients. | J Neural Eng, 2021 | [10.1088/1741-2552/ac2003](https://doi.org/10.1088/1741-2552/ac2003); [PubMed](https://pubmed.ncbi.nlm.nih.gov/34425566/) | Original human longitudinal study; abstract and institutional record | Two people at 32 and 14 months; full text not fully verified |
| (Moly et al., 2022, J Neural Eng) | Moly A, Costecalde T, Martel F et al. An adaptive closed-loop ECoG decoder for long-term and stable bimanual control of an exoskeleton by a tetraplegic. | J Neural Eng 19:026021, 2022 | [10.1088/1741-2552/ac59a0](https://doi.org/10.1088/1741-2552/ac59a0); [PubMed](https://pubmed.ncbi.nlm.nih.gov/35234665/) | Original human study; abstract and body search excerpts | 167- and 203-day model reuse, asynchronous control; full paper tables not fully checked |
| (Moly et al., 2023, Front Hum Neurosci) | Moly A, Aksenov A, Martel F, Aksenova T. Online adaptive group-wise sparse Penalized Recursive Exponentially Weighted N-way Partial Least Square for epidural intracranial BCI. | Front Hum Neurosci, 2023 | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10025377/); [PubMed](https://pubmed.ncbi.nlm.nih.gov/36950147/) | Original algorithm study; body text | Methods 2.5–2.7, sampling, features, pseudo-online evaluation; not new human online validation |
| (Lorach et al., 2023, Nature) | Lorach H et al. Walking naturally after spinal cord injury using a brain–spine interface. | Nature 618, 126–133, 2023 | [10.1038/s41586-023-06094-5](https://doi.org/10.1038/s41586-023-06094-5) | Original human study; Methods-related public content | WIMAGINE reuse and brain–spinal interface relationship; detailed efficacy evidence left to a dedicated node |
| (Pollina et al., 2026, Nat Commun) | Pollina L, Struber L, De Seta V et al. Decoupling simultaneous motor imagination and execution via orthogonal ECoG neural representations. | Nat Commun, 2026-03-31 | [10.1038/s41467-026-71234-0](https://doi.org/10.1038/s41467-026-71234-0); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41917049/) | Original human study; abstract and body index | Single-case motor-representation separation; direct full-text access unsuccessful |
| (2025, Research Square, FES preprint) | Brain-controlled functional electrical stimulation restores bimanual object manipulation in chronic tetraplegia. | Research Square, 2025, v1 | [10.21203/rs.3.rs-7598810/v1](https://doi.org/10.21203/rs.3.rs-7598810/v1) | Preprint; index and abstract | Peripheral-stimulation combination study lead; author list and formal publication status to be re-checked |
| (Now in Humans, undated, NCT05665998) | Brain-controlled spinal stimulation for neck-level spinal cord injury. | NCT05665998, registry repost | [repost](https://www.nowinhumans.org/trials/NCT05665998); [original registry](https://clinicaltrials.gov/study/NCT05665998) | Registry repost | Cervical stimulation study design; not complete results |
| (ICH GCP, 2026, BCI4STROKE-Arm) | Implantable brain-computer interface for upper-limb rehabilitation after stroke. | NCT07477613, 2026 registry repost | [repost](https://ichgcp.net/clinical-trials-registry/NCT07477613); [original registry](https://clinicaltrials.gov/study/NCT07477613) | Registry repost; search abstract | Stroke study goals and proposed endpoints; original registry full status not verified |
| (CEA, 2024, ONWARD licensing announcement) | CEA / ONWARD Medical. ONWARD Medical Signs Agreement with CEA for Exclusive Rights to Clinatec's WIMAGINE Brain-Computer Interface Technology. | 2024-10 | [CEA official site](https://www.cea.fr/english/Pages/News/onward-medical-signs-agreement-with-cea-to-Clinatec-wimagine-brain-computer-interface.aspx) | Formal announcement by research institution and company; searched content | Exclusive development and commercialization license; not marketing approval |
| (ONWARD, undated, BCI) | ONWARD Medical. Brain-Computer Interface. | Official website, verified 2026-12-07 | [official page](https://www.onwd.com/brain-computer-interface/) | Developer description; searched content | ARC-BCI investigational positioning and breakthrough device designation; original FDA designation letter not obtained |
