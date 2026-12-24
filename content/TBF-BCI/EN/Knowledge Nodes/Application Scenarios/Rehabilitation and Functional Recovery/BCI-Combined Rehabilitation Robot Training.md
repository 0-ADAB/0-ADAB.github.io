---
publish: true
type: application
title: "Brain-Computer Interface-Combined Rehabilitation Robot Training"
description: "Introducing closed-loop motor training applications combining brain-computer interfaces with rehabilitation robots, focusing on controlled studies in stroke upper limb and spinal cord injury lower limb, training dose, clinical functional outcomes, sustained effects, and safety and translation limitations."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain-Computer Interface-Combined Rehabilitation Robot Training

> **In one sentence:** For people with motor impairment after central nervous system injury, a brain–computer interface (BCI) detects movement-related brain activity and, through a rehabilitation robot, provides task-related assisted movement and sensory feedback, to support active training and to explore improvement in voluntary motor function (Ramos-Murguialday et al., 2013, Ann Neurol; Ang et al., 2015, Clin EEG Neurosci; Hu et al., 2026, Ann Neurol).

## Quick Understanding

Brain-computer interface-coupled robot-assisted rehabilitation links the user's movement-related brain activity with robot-assisted movement of their own limb. For example, when a patient attempts to extend the affected hand, the system recognizes the related EEG activity and then controls a hand orthosis to assist the movement.

Ordinary rehabilitation robots can also provide repetitive movement, task practice, and sensory feedback. One main research purpose of introducing BCI is to increase the conditional association between brain activity and assisted movement, so that the patient's active movement intention participates in the training process (Ramos-Murguialday et al., 2013, Ann Neurol).

Existing stroke upper-limb studies have reported potential additional motor benefit, but results are inconsistent; a 2026 specific pooled study rated the certainty of evidence for overall upper-limb motor function as low, and for hand activity ability as very low (Ang et al., 2015, Clin EEG Neurosci; Hu et al., 2026, Brain Sci).

A robot helping complete a movement is an immediate assistance effect; improving voluntary function when the corresponding assistance is withdrawn after training is the rehabilitation outcome this node focuses on. The two cannot substitute for each other.

## Application Needs and Applicable Scenarios

| Population or scenario | Main need | Existing evidence |
| --- | --- | --- |
| Chronic stroke with severe hand paralysis | Ability to participate in active training even without visible finger movement | Sham-feedback controlled study of brain-controlled arm and hand orthosis (Ramos-Murguialday et al., 2013, Ann Neurol) |
| Stroke with shoulder and elbow movement impairment | Reaching, target acquisition, and upper-limb motor control | Controlled study of brain-controlled MIT-Manus versus ordinary robot training (Ang et al., 2015, Clin EEG Neurosci) |
| Stroke with wrist and hand dysfunction | Hand opening, grasping, and upper-limb activity ability | Hand-robot-specific meta-analysis and ReHand-BCI randomized trial (Cantillo-Negrete et al., 2025, Front Hum Neurosci; Hu et al., 2026, Brain Sci) |
| Spinal Cord Injury (SCI) with lower-limb impairment | Lower-limb active training, walking, and mobility ability | Exploratory randomized trial of a BCI exoskeleton (Hu et al., 2026, Ann Neurol) |

This node is scoped to robot-assisted rehabilitation training of the person's own limb; it does not systematically expand on external robotic arm replacement control, standalone robot rehabilitation, brain-controlled functional electrical stimulation, brain–spine interfaces, or specific robot hardware design.

Clinical applicability requires individualized evaluation based on etiology, injury severity, illness course, joint range of motion, task comprehension ability, and robot suitability. Screened participants in existing trials cannot directly represent all intended patients. Rehabilitation goals should be combined with the patient's actual life needs, not based solely on whether the robot can be controlled as a selection criterion.

## Scientific and Technical Foundations

### Movement-Related Brain Activity and Closed-Loop Feedback

Representative studies use scalp [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]] (EEG) to record Sensorimotor Rhythm (SMR), using movement-related band power changes to identify movement states.

Event-related desynchronization (ERD) is a reduction in band power relative to baseline. Ramos-Murguialday et al. used desynchronization of the sensorimotor rhythm in the affected hemisphere as the control condition for robot orthosis movement (Ramos-Murguialday et al., 2013, Ann Neurol).

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] (MI) and [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]] should be distinguished according to experimental instructions. The former does not require actual execution of the movement; the latter requires attempting execution and may be accompanied by residual movement. EEG features are only observables related to the task, not directly measured muscle force or a complete movement command.

### Robot Assistance and Contingent Feedback

The core relationship of closed-loop training can be summarized as:

```text
Movement intention or motor imagery → EEG recording and state recognition
           ↑                    ↓
 Sensory and visual feedback ← robot-assisted movement of the person's own limb
```

This flow is a generalization of representative experiments and does not represent a unified control architecture. Contingent Feedback means that assisted movement is associated with the current neural activity satisfying a control condition. Sham Feedback can use similar robot output but is not controlled by that session's real neural activity, in order to study whether the association itself has an additional effect (Ramos-Murguialday et al., 2013, Ann Neurol).

A robot can provide mechanical displacement, support, or force feedback. Unlike Functional Electrical Stimulation (FES), a robot does not necessarily produce assisted movement by activating the peripheral neuromuscular system. The two may be used in combination, but the clinical effect sizes of research on each should not be directly interchanged.

### Candidate Rehabilitation Mechanisms and Evidence Hierarchy

Activity-dependent Plasticity is an important candidate mechanism for this type of training. Brain activity related to movement intention is repeatedly associated with subsequent sensory feedback, which may influence movement-related neural networks. A 2013 controlled study found that changes in functional scores correlated with functional magnetic resonance imaging laterality indices and changes in electromyography of the affected hand; a 2026 SCI trial reported changes in EEG desynchronization and network indices, but observed no MRI structural changes (Ramos-Murguialday et al., 2013, Ann Neurol; Hu et al., 2026, Ann Neurol).

The above results cannot independently prove that specific synapses changed, nor determine whether neural activity changes are the cause rather than an accompanying phenomenon of functional improvement. Repetitive practice provided by the robot, therapist guidance, attention, and other rehabilitation activities may also contribute to outcomes.

## Implementation and Interaction Tasks

### Representative Implementations

| Approach | Task and control relationship | Actual research |
| --- | --- | --- |
| Upper-limb end-effector | Assists shoulder and elbow related movement through the end contact part; BCI recognizes motor imagery states | MIT-Manus controlled trial (Ang et al., 2015, Clin EEG Neurosci) |
| Hand or upper-limb robotic orthosis | Assists hand opening or arm movement; neural activity triggers or modulates assistance | Chronic stroke sham-feedback control (Ramos-Murguialday et al., 2013, Ann Neurol) |
| Hand robot feedback system | Associates BCI state recognition results with hand robot actions | ReHand-BCI sham-feedback trial (Cantillo-Negrete et al., 2025, Front Hum Neurosci) |
| Lower-limb exoskeleton | Supports and assists lower-limb movement; studies the effect of brain-controlled conditions versus ordinary exoskeleton training | SCI randomized exploratory trial (Hu et al., 2026, Ann Neurol) |

An end-effector mainly transmits movement or force through a component in contact with the limb endpoint; an exoskeleton generally arranges mechanical structures along the limb and joints. The degrees of freedom, drive method, and control mode of specific devices should be described by the corresponding system nodes; this node does not judge overall superiority or inferiority based on these categories.

### Control and Training Procedures

The following are recommendations for research replication and evaluation, not standard operating procedures commonly executed across studies.

1. **Clinical and device assessment:** determine residual motor ability, joint range of motion, target tasks, and device suitability conditions.
2. **Signal calibration:** record motor imagery or attempted movement and rest data, determine usable neural features; record the number of patients who cannot meet calibration requirements.
3. **Establish control relationship:** clarify whether brain activity is used for movement initiation, stopping, direction selection, or assistance modulation. If only preset actions are triggered, it should not be described as continuously decoding all joint movements.
4. **Implement closed-loop training:** synchronously record neural states, control events, actual robot actions, assistance level, feedback, and therapist intervention.
5. **Independent functional evaluation:** compare movement performance with experimental assistance withdrawn before and after training, and retain use of ordinary assistive devices.
6. **Follow-up and safety monitoring:** record maintenance time, concurrent rehabilitation, withdrawal reasons, and device failures.

Movement artifacts, electromyographic confounding, and electrode displacement caused by robot movement need to be controlled. Studies should report feedback delay, false triggers and missed detections, movement repetitions, and actual assistance time, rather than only reporting scheduled treatment duration.

### Distinguishing Training Dose

Training Dose can be described by total training time, actual movement time, number of movement repetitions, degree of active participation, and amount of mechanical assistance. These cannot substitute for one another.

In the trial by Ang et al., although both groups received 4 weeks of training totaling 18 hours, the paper's abstract reported that the brain-controlled group performed about 136 movements per session while the ordinary robot group performed about 1040 (Ang et al., 2015, Clin EEG Neurosci). This shows that time matching does not equal matching of movement repetition counts, and rehabilitation efficiency per unit movement cannot be inferred solely from differences in movement counts.

## Application Evaluation and Actual Evidence

### Evaluation Metrics and Control Conditions

| Level | Metric or reported content | Interpretive limitation |
| --- | --- | --- |
| BCI technical performance | Detection sensitivity, false triggers, latency, calibration success rate | Does not substitute for clinical functional outcomes |
| Robot task performance | Movement counts, trajectories, degree of active participation, assistance level | Device-assisted movement does not equal improvement in voluntary movement |
| Upper-limb motor impairment | Fugl-Meyer Assessment for Upper Extremity (FMA-UE), commonly used full motor subscale 0–66 points | Modified versions and full versions cannot be directly pooled |
| Upper-limb activity ability | Action Research Arm Test (ARAT) | Different meaning from pure muscle strength or motor impairment scores |
| SCI function | Lower Extremity Motor Score (LEMS), Walking Index for Spinal Cord Injury II (WISCI II), 10-Meter Walk Test (10MWT), 6-Minute Walk Test (6MWT) | Clarify assistive device, stimulation, and robot status |
| Sustained effect | Function, daily activities, and follow-up after training ends without experimental assistance | Simultaneously record subsequent treatment and loss to follow-up |
| Safety and burden | Adverse events, withdrawal, setup time, therapist requirement | Unreported events do not equal proven safety |

Different versions of upper-limb scores and outcome usage can be seen in Ramos-Murguialday et al. and the hand-robot specific review; SCI outcomes come from the corresponding randomized trial (Ramos-Murguialday et al., 2013, Ann Neurol; Hu et al., 2026, Brain Sci; Hu et al., 2026, Ann Neurol). This round did not verify item by item the original scoring manuals and Minimal Clinically Important Difference (MCID) of each scale.

| Control approach | Question it can answer |
| --- | --- |
| Conventional rehabilitation | Whether the combined package as a whole has additional benefit; cannot directly separate BCI and robot contributions |
| Ordinary robot training | With other training conditions matched as closely as possible, whether adding BCI has additional benefit |
| Sham brain-controlled robot training | With devices and feedback as consistent as possible, whether the association of real neural activity with feedback has an additional effect |

Controls should match training time, number of movements, assistance level, other rehabilitation, and personnel contact as closely as possible. Within-group before-after changes, between-group effect sizes, and clinical importance should be reported separately; a nonsignificant between-group difference also does not equal proving the two treatments equivalent through an equivalence test.

### Representative Original Studies

#### 1. Chronic stroke sham-feedback control: Ramos-Murguialday et al., 2013

Thirty-two chronic stroke patients with severe hand motor impairment were randomly assigned to a real BMI group and a sham-feedback group, 16 each. The real group drove hand and arm orthoses based on desynchronization of the sensorimotor rhythm in the affected hemisphere; the control group's orthosis moved randomly. Average training was 17.8 ± 1.4 days, after which both groups received the same behavior-oriented physical therapy.

The authors reported a significant group-by-time interaction for a modified combined arm and hand Fugl-Meyer motor score (cFMA), with an abstract-reported difference of 3.41 ± 0.563 points, p = 0.018. Functional score improvement also correlated with fMRI laterality and changes in electromyography of the affected hand (Ramos-Murguialday et al., 2013, Ann Neurol).

A modified cFMA was used here, not the full 66-point FMA-UE; the abstract did not specify the statistical type of the ± value above, so it is not labeled as a standard deviation on our own. The study supports the potential additional value of a specific contingent feedback protocol, but the sample was small and cannot be directly generalized to all robots or illness courses.

Scope of verification: PubMed original abstract, Figure 1 caption; randomization details, all outcomes, and adverse events not fully reviewed.

#### 2. Long-term follow-up of the same cohort: Ramos-Murguialday et al., 2019

The study invited 30 patients from the earlier trial for follow-up, 28 completed assessment. At about 6 months, some motor function improvement was still observable in the real BMI group; the authors reported that follow-up cFMA was significantly improved over baseline, while no significant difference was seen between post-treatment and follow-up (Ramos-Murguialday et al., 2019, Neurorehabil Neural Repair).

This is a follow-up to the 2013 study, not a new independent randomized trial. Not finding a significant decline does not equal proving complete maintenance or long-term equivalence. This round obtained the original abstract and a public paper excerpt, and did not fully verify reasons for loss to follow-up, subsequent home practice, or all between-group effects.

#### 3. Shoulder and elbow robot active control: Ang et al., 2015

A single-blind randomized trial enrolled 26 chronic stroke hemiplegic patients, screened before enrollment for their ability to use motor imagery BCI. The BCI-Manus group had 11 people, the ordinary Manus group 15, with 1 withdrawal in the ordinary group. Both groups received 4 weeks of training totaling 18 hours.

The paper's abstract reported upper-limb Fugl-Meyer scores as follows (mean ± standard deviation):

| Time | BCI-Manus | Manus |
| --- | ---: | ---: |
| Baseline | 26.3 ± 10.3 | 26.6 ± 18.9 |
| Week 2 | 27.4 ± 12.0 | 29.9 ± 20.6 |
| Week 4 | 30.8 ± 13.8 | 32.9 ± 21.4 |
| Week 12 | 31.5 ± 13.5 | 33.9 ± 20.2 |

Both groups improved, and the between-group difference did not reach significance (p = 0.51). Brain-controlled treatment was reported as well tolerated, with no related adverse events (Ang et al., 2015, Clin EEG Neurosci).

This trial cannot prove brain-controlled robots superior to ordinary robots, nor is it a formal equivalence or noninferiority verification. The two groups differed in number of movements, and participants were prescreened for BCI ability, limiting extrapolation.

Scope of verification: PubMed original abstract and publication record; cited by 2015 volume and issue, published online in 2014.

#### 4. Hand ReHand-BCI randomized trial: Cantillo-Negrete et al., 2025

The study compared a real BCI-controlled robotic hand orthosis with a sham BCI condition. After treatment, both groups showed significant within-group changes in FMA-UE; the real BCI group also showed significant within-group change in ARAT (Cantillo-Negrete et al., 2025, Front Hum Neurosci).

This result cannot, solely on the basis of one group reaching significance and the other not, establish a significant difference in treatment effect between the two groups. This round obtained only a public excerpt of the original abstract; participant flow, between-group statistics, follow-up, and safety were not fully verified, so these unverified data are not filled in.

#### 5. SCI lower-limb exoskeleton: Hu et al., 2026

A single-center, prospective, randomized, single-blind exploratory trial (ChiCTR2300074503) enrolled 21 SCI patients: 10 in the BCI exoskeleton group, 11 in the ordinary exoskeleton group. Both groups received conventional rehabilitation and corresponding training 6 days per week, 30 minutes per day, for 4 weeks.

| Metric | Abstract-reported result |
| --- | --- |
| LEMS | Within-group improvement in the BCI exoskeleton group, p = 0.003 |
| 10MWT | Within-group improvement in the BCI exoskeleton group, p < 0.001; between-group difference not significant |
| 6MWT | Within-group improvement in the BCI exoskeleton group, p = 0.031; between-group difference not significant |
| Hospital Anxiety and Depression Scale (HADS) | Greater decrease in the BCI exoskeleton group, between-group comparison p = 0.003 |
| EEG and MRI | Changes in EEG desynchronization and network indices; no structural change on MRI |

Source: (Hu et al., 2026, Ann Neurol).

The primary outcome was WISCI II, but the obtained publisher abstract did not list the complete between-group effect size and confidence interval for the primary outcome. The authors' overall interpretation cannot be used to conclude the primary outcome was proven superior, nor can within-group LEMS change substitute for a between-group effect. Detailed safety events, injury stratification, assistance status at assessment, and follow-up await full-text verification.

### Specific Systematic Review and Meta-Analysis

Hu et al.'s hand-robot-specific review published in May 2026 searched through 2026-03-13, including 11 randomized controlled trials, 380 people. Its inclusion criteria required total training time to be matched between intervention and control groups, comparing ordinary hand robots and conventional rehabilitation separately.

| Control and outcome | Mean Difference (MD) | 95% confidence interval |
| --- | ---: | ---: |
| Ordinary robot: FMA-UE | +4.87 | 1.04 to 8.69 |
| Ordinary robot: FMA-UE proximal subscale | +4.44 | 0.15 to 8.74 |
| Ordinary robot: Modified Ashworth Scale for finger flexors | −0.44 | −0.68 to −0.21 |
| Conventional rehabilitation: FMA-UE | +6.55 | 3.49 to 9.61 |

Compared with ordinary hand robots, no significant additional improvement was found in distal FMA-UE and ARAT. The review authors used the Grading of Recommendations Assessment, Development and Evaluation (GRADE) certainty-of-evidence method, rating overall and proximal-distal FMA-UE evidence as low, and ARAT and finger muscle tone score evidence as very low (Hu et al., 2026, Brain Sci).

The above pooled results are estimates under different control conditions and cannot be taken as improvement values achievable by every patient. Matching total training time cannot exclude differences in movement repetitions, feedback design, therapist components, and robot assistance level. The authors also noted limited evidence for long-term effects and distal hand function. This node did not independently recompute the meta-analysis, did not audit all included studies and supplementary GRADE tables item by item, and does not assign a higher evidence grade on its own.

Scope of verification: publisher HTML full-text abstract, Methods §2.2–2.5, Results §3.7, and relevant Discussion paragraphs.

### Evidence Synthesis

Existing stroke randomized trials support the potential rehabilitation value of contingent feedback of neural activity in some tasks, but results with ordinary robot controls differ; specific reviews support potential additional benefit in overall motor scores, with low certainty of evidence. Hand activity ability and long-term effects should not be directly inferred from overall motor scores.

SCI lower-limb research still needs more adequate primary outcomes, between-group statistics, and long-term unassisted functional data. Effect sizes cannot be directly shared across different diseases and limb tasks. This round did not complete adequate verification of stroke lower-limb robot studies, nor conduct a systematic review, and does not claim the above studies exhaust existing evidence.

## Current Maturity and Translation Conditions

As of 2026-12-07, verified materials support that stroke upper-limb BCI robotics has entered the phase of human controlled trials and pooled evaluation, and SCI lower limb has small-sample randomized exploratory studies. Existing clinical outcomes and long-term use data are insufficient to make a unified efficacy judgment for all devices or patients.

UK NICE 2023 adult stroke rehabilitation guideline NG236 item 1.13.18 does not recommend ordinary robot-assisted upper-limb training as a component of upper-limb rehabilitation programs. Its reasons include considerations regarding evidence for patient activity outcomes and resource costs. This recommendation is not an independent evaluation of all BCI robot systems, and predates some of the newer studies included here (NICE, 2023, NG236).

Therefore, one cannot conclude based solely on the fact that ordinary robots can provide repetitive movement that BCI robots have been endorsed by clinical guidelines; likewise, this ordinary-robot recommendation cannot be interpreted as a prohibition on all BCI research trials.

Further translation recommendations focus on:

- Prespecifying clinical primary outcomes, appropriate dose-matched controls, and blinded evaluation.
- Recording patients who do not pass BCI screening, to evaluate accessibility in real populations.
- Separately verifying voluntary function after robot withdrawal, long-term maintenance, and independence in daily life.
- Comparing setup time, therapist input, equipment maintenance, and cost against actual benefit.
- Stratifying verification by etiology, illness course, and residual function.

This round did not verify specific products' regulatory authorization, clinical access, home use, or insurance payment, and does not treat research registration and publication as product approval.

## Safety, Ethics, and Practical Limitations

### Reported Safety and Evidence Gaps

Ang et al. reported brain-controlled robot training was well tolerated with no related adverse events; one person withdrew from the ordinary robot group. This observation comes from specific screening conditions and a small sample and cannot exclude rare risks (Ang et al., 2015, Clin EEG Neurosci).

Complete adverse event lists, severity, withdrawal reasons, and long-term safety data from other included studies were not comprehensively verified this round. Therefore a general adverse event incidence rate cannot be given, nor can absence of mention in abstracts be interpreted as absence of events.

### Clinical and Engineering Risk Management

A professional team is advised to evaluate for each patient, device, and task:

- Mechanical fit, joint range limitations, pain, skin pressure, and abnormal muscle tone.
- Fall risk, weight-bearing tolerance, fatigue, and circulatory status in lower-limb training.
- BCI false triggers, signal interruption, and abnormal robot movement.
- Mechanical output limits, manual stop, fail-safe states, and necessary personnel supervision.

These are risk-assessment recommendations, not proven incidence rates or contraindications applicable to all devices. Specific operations should follow device instructions, professional clinical evaluation, and approved research protocols.

### Ethics and Practical Limitations

The evidence uncertainty of investigational interventions, alternative rehabilitation options, informed consent, the right to pause and withdraw, neural data access permissions, and subsequent support responsibility should be made explicit. Failure of EEG recognition should not be interpreted as the patient lacking willingness to rehabilitate, nor should robot completion of a movement substitute for their actual life needs.

This node does not provide individualized training prescriptions or robot control parameters.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Ramos-Murguialday et al., 2013, Ann Neurol) | Ander Ramos-Murguialday et al. (2013). Brain-machine interface in chronic stroke rehabilitation: a controlled study. | Annals of Neurology 74(1), 100–108 | [DOI](https://doi.org/10.1002/ana.23879)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/23494615/) | Human randomized double-blind sham-feedback controlled study | Original abstract and Figure 1 caption; contingent feedback and modified cFMA results, full text not fully verified. |
| (Ramos-Murguialday et al., 2019, Neurorehabil Neural Repair) | Ander Ramos-Murguialday et al. (2019). Brain-Machine Interface in Chronic Stroke: Randomized Trial Long-Term Follow-up. | Neurorehabilitation and Neural Repair, 2019 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/30722727/)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6420378/) | Follow-up of original randomized trial | Original abstract public excerpt; 28 people completed follow-up, overlapping with the 2013 cohort, not an independent randomized trial. |
| (Ang et al., 2015, Clin EEG Neurosci) | Kai Keng Ang et al. (2015). A Randomized Controlled Trial of EEG-Based [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] Brain-Computer Interface Robotic Rehabilitation for Stroke. | Clinical EEG and Neuroscience 46(4), 310–320；published online 2014 | [DOI](https://doi.org/10.1177/1550059414522229)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/24756025/) | Human single-blind randomized controlled trial | Original abstract; 26 people, 4-week training, 12-week evaluation, nonsignificant between-group difference and movement count differences. |
| (Cantillo-Negrete et al., 2025, Front Hum Neurosci) | Jessica Cantillo-Negrete et al. (2025). The ReHand-BCI trial: a randomized controlled trial of a brain-computer interface for upper extremity stroke neurorehabilitation. | Frontiers in Human Neuroscience, 2025 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/40606836/) | Human randomized sham-feedback controlled trial | Original abstract public excerpt; within-group functional changes, between-group superiority not inferred from them; full text pending review. |
| (Hu et al., 2026, Ann Neurol) | Xuantao Hu et al. (2026). Brain-Computer Interface-Controlled Exoskeleton Training for Lower-Limb Rehabilitation in Spinal Cord Injury: A Pilot Randomized Clinical Trial. | Annals of Neurology 99(5), 1124–1138 | [DOI](https://doi.org/10.1002/ana.78144)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/41480666/) | Human randomized exploratory trial | Publisher abstract; 21 people, 4-week training, walking between-group nonsignificant; primary outcome complete data and safety follow-up pending verification. |
| (Hu et al., 2026, Brain Sci) | Song Hu, Fengjiao Wang, Xiaoxue Gao, Yong Zhi, Daehee Kim (2026). Effects of Brain-Computer Interface-Controlled Hand Robot Training on Post-Stroke Recovery of Upper Limb Motor Functions: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] of Dose-Matched Randomized Controlled Trials. | Brain Sciences 16(6), 552；2026-05-22 | [DOI](https://doi.org/10.3390/brainsci16060552)；[Publisher full text](https://www.mdpi.com/2076-3425/16/6/552) | Systematic review and meta-analysis | Verified abstract, methods, GRADE and relevant Discussion paragraphs; 11 trials, 380 people, total time matched; evidence low to very low, not independently recomputed. |
| (NICE, 2023, NG236) | National Institute for Health and Care Excellence (2023). Stroke rehabilitation in adults. | NICE guideline NG236, UK | [Recommendation item](https://www.nice.org.uk/guidance/ng236/chapter/Recommendations)；[Rationale](https://www.nice.org.uk/guidance/NG236/chapter/rationale-and-impact) | Clinical guideline | Official public item and rationale excerpt, verification date 2026-12-07; ordinary robot upper-limb training recommendation, not a specific BCI robot guideline. |
