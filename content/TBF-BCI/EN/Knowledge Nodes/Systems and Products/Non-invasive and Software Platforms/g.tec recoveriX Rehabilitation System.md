---
publish: true
type: system
title: "g.tec recoveriX Rehabilitation System"
description: "A non-invasive brain–computer interface rehabilitation system developed by g.tec in Austria, which conducts motor training through motor-imagery EEG decoding, visual feedback, and peripheral functional electrical stimulation."
aliases:
  - recoveriX
review_status: needs_review
agent: GPT-6.2
---

# g.tec recoveriX Rehabilitation System

> **One-sentence introduction:** recoveriX is a non-invasive brain–computer interface (BCI) rehabilitation system developed by g.tec, integrating scalp electroencephalography (EEG) motor-imagery decoding, visual feedback, and Functional Electrical Stimulation (FES) for research on post-stroke motor training and rehabilitation services. (Cho et al., 2016, Eur J Transl Myol; Brunner et al., 2024, J Neuroeng Rehabil)

## Quick Understanding

The patient imagines limb movement according to a cue; the system recognizes the associated EEG activity and, under specified conditions, provides feedback of virtual limb movement and electrical stimulation of peripheral muscles. Its design purpose is to establish a temporal association between active motor imagery and sensorimotor feedback to support rehabilitation training, rather than simply replacing the patient's everyday limb control. (Brunner et al., 2024, J Neuroeng Rehabil)

Movements induced by FES during training and improvement in the patient's voluntary motor ability after the end of therapy are two distinct outcomes. The latter must be evaluated with clinical scales and controlled studies.

## System Identity and Design Goals

- **Formal name:** recoveriX.
- **Developer:** g.tec medical engineering GmbH, Austria.
- **Design goal:** To combine [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] (MI) and sensory feedback to conduct closed-loop sensorimotor training.
- **Node scope:** The main evidence is the 2016 early prototype, the 2020 upper-limb study, the 2023 gait study, and the 2024 upper-limb randomized controlled pilot trial.

The 2016 paper already explicitly named recoveriX and used Paired Associative Stimulation (PAS) to describe its training method. In this context, the term refers to the pairing of BCI with peripheral FES and must not be conflated with other PAS protocols using transcranial magnetic stimulation. (Cho et al., 2016, Eur J Transl Myol)

The material verification date is 2026-12-07. This article identifies configurations by publication year rather than product release number. The complete original manufacturer manual, precise firmware and software revision numbers, and a full mapping of commercial versions were not obtained.

## System Architecture and Key Components

### 2024 Upper-Limb Rehabilitation Trial Configuration

| Module or specification | Function / parameters and units | Corresponding versions and conditions | Source |
| --- | --- | --- | --- |
| Neural interface | g.Nautilus PRO, 16 active scalp EEG electrodes | 2024 study | (Brunner et al., 2024, J Neuroeng Rehabil) |
| Electrode positions | FC5, FC1, FCz, FC2, FC6, C5, C3, C1, Cz, C2, C4, C6, CP5, CP1, CP2, CP6 | Same as above; right earlobe reference, FPz ground | (Brunner et al., 2024, J Neuroeng Rehabil) |
| Computation and interaction | Therapist computer and patient display | Same as above | (Brunner et al., 2024, J Neuroeng Rehabil) |
| Peripheral actuation | Two FES devices, acting on the finger extensor muscles of the left and right forearms respectively | Same as above | (Brunner et al., 2024, J Neuroeng Rehabil) |
| Decoding | Individually calibrated left- vs right-hand motor-imagery classifier | Same as above; complete internal classifier implementation not verified | (Brunner et al., 2024, J Neuroeng Rehabil) |
| Feedback | Virtual hand movement and peripheral stimulation-evoked movement | Same as above | (Brunner et al., 2024, J Neuroeng Rehabil) |

Location: Methods of the original paper, BCI system, BCI intervention, Fig. 1. The above configuration is the equipment used in the study, not fixed specifications for all commercial versions. This round did not confirm the sampling rate, analog-to-digital conversion bit depth, wireless latency, or the exact stimulator model.

## Data and Control Flow

### Calibration and Feedback

The first session of the 2024 trial was used to establish the individual model; FES was delivered according to auditory cues rather than depending on classification results, and was repeated if calibration was unsuccessful. Only subsequent sessions delivered stimulation based on the left/right motor-imagery classification result and the classification-confidence condition exceeding 50% described in the paper. That threshold is not a clinically calibrated success probability. (Brunner et al., 2024, J Neuroeng Rehabil, BCI intervention)

```mermaid
flowchart TD
    C["Auditory movement cue"] --> U["Motor imagery"]
    U --> E["Scalp EEG"]
    E --> D["Subject-specific decoder"]
    D --> G["Feedback decision"]
    G --> V["Virtual hand feedback"]
    G --> F["Peripheral FES"]
    F --> M["Evoked movement and sensory input"]
    M --> U
    V --> U
    C --> K["Initial calibration"]
    K --> D
```

The diagram is based on the functional-level description of the study above; the calibration phase has an additional cue-driven stimulation path, and that phase must not be mistaken for being EEG-triggered throughout.

Each trial in the study lasted 8 s; a left/right-hand instruction was given 2 s after the cue tone, feedback began after a further 1.5 s and lasted 4.5 s. Each session involved 80 motor-imagery trials. The FES settings in the study were 50 Hz, 300 µs pulse width, with stimulation intensity adjusted by the therapist according to patient response. These are historical clinical-experimental parameters, not operating recommendations for self-administering stimulation. The feedback-phase length is also not a measured decoding or physical-stimulation latency. (Brunner et al., 2024, J Neuroeng Rehabil)

### Closed-Loop and Mechanism Boundaries

The system provides visual feedback and peripheral sensory input; it does not apply electrical stimulation directly to brain tissue. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity|Neuroplasticity]] is its hypothesized design mechanism; improvement in behavioral scales or changes in EEG rhythms cannot by themselves prove that a specific new neural connection has formed, nor that a particular feedback component independently produces the therapeutic effect.

## Actual Validation and System Performance

### 1. Early Prototype Case (2016)

The development team reported that one stroke patient partially recovered affected-side wrist extension control after 10 training sessions. That version used a feedback bar, and the paper listed virtual human-body feedback and a new FES device as future designs. This round verified the formal abstract and figure captions and does not supplement case scale values. A single-case observation cannot confirm a causal effect of the intervention. (Cho et al., 2016, Eur J Transl Myol)

### 2. Upper-Limb Single-Group Feasibility Study (2020)

The study reported changes in upper-limb function in 51 patients who completed training. The main results are as follows; all change values are as reported by the study.

| Metric | Pre- to post-treatment change | Statistical result |
| --- | ---: | --- |
| Fugl-Meyer Assessment for Upper Extremity (FMA-UE) | +4.68 points | p < 0.001 |
| Modified Ashworth Scale (MAS) of the wrist | −0.72 points, SD 0.83 | p < 0.001 |
| MAS of the fingers | −0.63 points, SD 0.82 | p < 0.001 |

Source: (Sebastián-Romagosa et al., 2020, Front Neurosci).

The authors reported that improvements persisted to the six-month follow-up and found that motor-imagery recognition performance was associated with functional improvement. This round verified the formal abstract and the manufacturer's statement of the number of completers, and did not fully re-check the valid follow-up sample or the multiple-comparison corrections for all scales. The study had no contemporaneous randomized control and cannot exclude other rehabilitation interventions, natural recovery, repeated measurement, or selection factors. The developer participated in the study. (recoveriX, verified 2026, Stroke Study Results)

### 3. Lower-Limb Gait Study (2023)

The study enrolled 25 patients with post-stroke gait impairment and scheduled 25 training sessions; 22 completed and entered the primary analysis, and 15 completed the six-month follow-up. The three dropouts withdrew due to reduced interest and transportation difficulties, respectively. (Sebastián-Romagosa et al., 2023, Front Neurosci, Results)

| Metric | Study-reported result |
| --- | --- |
| Change in walking speed | +0.19 m/s |
| 95% confidence interval | 0.13–0.25 m/s |
| Statistical significance | p < 0.001 |
| Mean MI accuracy reported by the system | 82.68%, SD 10.05 |
| Adverse events | None reported by the study |

The study was a single-group before–after comparison with manufacturer researchers involved; missing follow-up data limit interpretation of long-term results. MI accuracy is a decoding metric reported by the system, not a probability of walking recovery. The lower-limb stimulation-electrode layout and specific hardware revision were not fully verified, so upper-limb trial parameters are not applied here.

### 4. Randomized Controlled Pilot Trial in Subacute Severe Upper-Limb Impairment (2024)

Brunner et al. randomized 40 patients with severe post-stroke upper-limb impairment to BCI rehabilitation or conventional rehabilitation. Entry required an Action Research Arm Test (ARAT) score below 13. BCI training was part of, not additional to, conventional upper-limb rehabilitation. Twelve sessions were planned and a mean of 10.6 were actually delivered; the control group received conventional physical and occupational therapy.

| Metric | BCI group | Conventional rehabilitation group |
| --- | ---: | ---: |
| Included in three-month follow-up analysis | 15 | 20 |
| Patients with ARAT improvement greater than 6 points | 5 | 5 |
| Proportion of the above among each analyzed group (calculated from headcounts) | 33.3% | 25.0% |

Source: (Brunner et al., 2024, J Neuroeng Rehabil).

The between-group difference in the primary outcome was not statistically significant (p = 0.382). In the regression analysis, [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Corticospinal Tract|Corticospinal Tract]] (CST) integrity was a significant predictor (p = 0.007); the sample was small and estimation uncertainty was substantial. The study reported that changes in electroencephalographic Event-Related Desynchronization (ERD) occurred mainly in the non-affected-limb motor-imagery conditions, not significant changes in all conditions.

This pilot trial cannot demonstrate that recoveriX is superior to conventional therapy, nor is it an equivalence trial with a prespecified equivalence margin. The study notes that endurance in subacute severe patients limited the training dose, and the results should not be directly extrapolated to chronic stroke patients or other training schedules.

### Overall Evidence Judgment

The product-specific studies obtained show feasibility of rehabilitation training, single-group functional improvement, and one randomized controlled pilot trial that did not show a significant between-group advantage. Different disease stages, baseline impairment levels, doses, and outcome measures should not be combined into a single efficacy figure. No systematic review or meta-analysis was performed in this article.

## Application and Translation Status

recoveriX has been used in research on post-stroke upper-limb training and lower-limb gait rehabilitation, and the manufacturer also publicly offers related rehabilitation services and research introductions. (recoveriX, verified 2026, Stroke Study Results)

As of the verification date, this round obtained no regulatory approval documents that could be independently matched to specific product versions, regions, and indications; therefore FDA approval, 510(k) clearance, EU certification, or market access in other regions is not judged. The existence of commercial services, the conduct of human studies, and clinical superiority are distinct matters. Indications for other diseases and their clinical evidence are outside this round, and no efficacy conclusions are drawn.

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence-based limitation |
| --- | --- |
| Patient endurance | Training dose in subacute severe patients is limited by physical condition and length of hospital stay; the study reported good tolerance when limited to 160 trials. (Brunner et al., 2024, J Neuroeng Rehabil) |
| Individual calibration | Calibration may need to be repeated; classification conditions during training cannot serve as an indicator of voluntary motor recovery. (Brunner et al., 2024, J Neuroeng Rehabil) |
| Clinical generalizability | CST integrity may influence recovery potential; estimates from the pilot study have substantial uncertainty. (Brunner et al., 2024, J Neuroeng Rehabil) |
| Follow-up and adherence | The lower-limb study had training dropouts and missing long-term follow-up. (Sebastián-Romagosa et al., 2023, Front Neurosci) |
| Adverse-event evidence | The 2023 study reported no adverse events; a small-sample observation cannot prove safety for all populations or versions. (Sebastián-Romagosa et al., 2023, Front Neurosci) |

Human use should be evaluated by appropriately qualified professionals, based on the actual device manual and the patient's condition, for electrical-stimulation contraindications, skin contact, pain, fatigue, and the risk of abnormal movements. The above are risk-assessment requirements, not a verified list of product adverse events from this round. Complete manufacturer contraindications, post-market surveillance, long-term safety statistics, and independent cybersecurity audits were not obtained, and unverified applicable populations and contraindication lists are not supplemented.

## Version Evolution and Reproduction Materials

| Time | Record | Boundary |
| --- | --- | --- |
| 2016 | Early feedback-bar and FES prototype | Virtual human-body feedback was only planned at that time |
| 2020 | Upper-limb single-group feasibility study | No contemporaneous control |
| 2023 | Lower-limb gait study | Single-group study with dropouts and missing follow-up |
| 2024 | Subacute severe upper-limb randomized controlled pilot trial | Primary between-group outcome not significant |

Source: (Cho et al., 2016, Eur J Transl Myol; Sebastián-Romagosa et al., 2020, Front Neurosci; Sebastián-Romagosa et al., 2023, Front Neurosci; Brunner et al., 2024, J Neuroeng Rehabil).

Reproduction entry points:

- [2016 prototype paper](https://doi.org/10.4081/ejtm.2016.6132)
- [2020 upper-limb study](https://pubmed.ncbi.nlm.nih.gov/33192277/)
- [2023 gait study](https://doi.org/10.3389/fnins.2023.1256077)
- [2024 controlled trial full text](https://doi.org/10.1186/s12984-024-01304-1)

Research reproduction should record software and hardware versions, electrode layout, training and calibration protocols, stimulator configuration, feedback conditions, actual completed dose, concurrent rehabilitation programs, blinding, primary outcomes, dropouts, and follow-up. Complete source code and raw patient data were not obtained, and the system was not actually run nor the experiment independently reproduced.

## References

Verification date: 2026-12-07. The following distinguishes developer studies, controlled trials, and manufacturer materials; manufacturer promotion is not used in place of clinical comparative evidence.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cho et al., 2016, Eur J Transl Myol) | Cho W, Sabathiel N, Ortner R, Lechner A, Irimia DC, Allison BZ, Edlinger G, Guger C. Paired Associative Stimulation Using Brain-Computer Interfaces for Stroke Rehabilitation: A Pilot Study | European Journal of Translational Myology, 26(3), 6132 | [DOI](https://doi.org/10.4081/ejtm.2016.6132) | Developer-team original case; abstract and figure captions | Early system identity, feedback bar, and ten training sessions; not a controlled trial |
| (Sebastián-Romagosa et al., 2020, Front Neurosci) | Sebastián-Romagosa M, Cho W, Ortner R, Murovec N, Von Oertzen TJ, Kamada K, Allison BZ, Guger C. Brain Computer Interface Treatment for Motor Rehabilitation of Upper Extremity of Stroke Patients—A Feasibility Study | Frontiers in Neuroscience, 2020 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/33192277/) | Original single-group study; formal abstract | FMA-UE, MAS, follow-up, and association with recognition performance; full text not fully re-checked |
| (Sebastián-Romagosa et al., 2023, Front Neurosci) | Sebastián-Romagosa M, Cho W, Ortner R, Sieghartsleitner S, Von Oertzen TJ, Kamada K, Laureys S, Allison BZ, Guger C. Brain–computer interface treatment for gait rehabilitation in stroke patients | Frontiers in Neuroscience, 17, 1256077 | [DOI](https://doi.org/10.3389/fnins.2023.1256077) | Original single-group study; abstract and results passages | Walking speed, dropouts, follow-up, MI accuracy, adverse events; manufacturer involvement |
| (Brunner et al., 2024, J Neuroeng Rehabil) | Brunner I, Lundquist CB, Pedersen AR, Spaich EG, Dosen S, Savic A. Brain computer interface training with motor imagery and functional electrical stimulation for patients with severe upper limb paresis after stroke: a randomized controlled pilot trial | Journal of NeuroEngineering and Rehabilitation, 21, 10 | [DOI](https://doi.org/10.1186/s12984-024-01304-1); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10799379/) | Original randomized controlled pilot trial; abstract, methods, and discussion | Device, training, primary outcome, and limitations; small sample, superiority not demonstrated |
| (recoveriX, verified 2026, Stroke Study Results) | recoveriX. Stroke Study Results | Manufacturer dynamic web page | [Official website](https://recoverix.com/stroke-study-results/) | Manufacturer material | Commercial service introduction and 2020 number of completers; not independent efficacy or regulatory evidence |
