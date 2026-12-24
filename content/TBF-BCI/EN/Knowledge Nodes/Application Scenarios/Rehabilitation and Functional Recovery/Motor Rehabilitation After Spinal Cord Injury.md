---
publish: true
type: application
title: "Motor Rehabilitation After Spinal Cord Injury"
description: "Organizing the clinical need, closed-loop training mechanisms, brain–spine interfaces, and representative human evidence for brain–computer interface support of upper- and lower-limb motor rehabilitation after spinal cord injury, distinguishing device-assisted and sustained functional improvement from controlled rehabilitation efficacy."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Motor Rehabilitation After Spinal Cord Injury

> **In one sentence:** For people with motor dysfunction after spinal cord injury, brain–computer interfaces (BCI) identify movement intention and provide task-related feedback or drive limb-assistive devices, to support active movement training and explore the use of residual neural function and sustained functional improvement (Jovanovic et al., 2021, Spinal Cord Ser Cases; Nicolelis et al., 2022, Sci Rep; Lorach et al., 2023, Nature).

## Quick Understanding

Spinal Cord Injury (SCI) may interrupt the transmission of motor control and sensory information between the brain and the spinal cord and muscles below the injury level. One approach to BCI rehabilitation detects the user's motor-imagery or attempted-movement-related brain activity and converts it into virtual movement, robot-assisted movement, electrical stimulation, or other feedback, allowing the user to actively participate in movement tasks that would otherwise be difficult to perform.

Human studies now exist of noninvasive BCI combined with gait training, upper-limb functional electrical stimulation therapy, and implanted brain–spine interfaces. Some studies observed improved voluntary movement or sensory function after training, but the strength of clinical evidence differs across technical approaches (Donati et al., 2016, Sci Rep; Jovanovic et al., 2021, Spinal Cord Ser Cases; Nicolelis et al., 2022, Sci Rep; Lorach et al., 2023, Nature).

To understand this application, three concepts need to be distinguished:

- **Functional Substitution:** using a device to complete an activity the user could not otherwise perform, such as producing walking under brain-controlled spinal stimulation.
- **Functional Restoration:** after training or intervention, the user's own movement ability or neural function improves, which must be evaluated after the corresponding experimental assistance is withdrawn.
- **Rehabilitation Efficacy:** with appropriate controls, clinical outcomes, and follow-up, determining how much additional benefit the intervention brings relative to a control.

Being able to move while the device is working does not necessarily mean damaged neural conduction has recovered; functional improvement after device withdrawal does not, on that observation alone, prove anatomical regeneration of injured tissue.

## Application Needs and Applicable Scenarios

### Target Population and Clinical Staging

SCI rehabilitation should set goals according to the neurological level and severity of injury, time since injury, residual motor and sensory ability, and actual life needs. The International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI) and the ASIA Impairment Scale (AIS) are important tools for describing injury status.

The following is a brief explanation of the AIS grades used to understand existing studies, based on the 2019 revision and not replacing the full classification rules:

| Grade | Basic meaning |
| --- | --- |
| AIS A | Complete sensory and motor injury: no sensory or motor function preserved in the lowest sacral segment S4–S5 |
| AIS B | Incomplete sensory injury that does not meet the criteria for incomplete motor injury |
| AIS C | Incomplete motor injury, with fewer than half of key muscles below the neurological level having muscle strength of grade 3 or above |
| AIS D | Incomplete motor injury, with at least half of key muscles below the neurological level having muscle strength of grade 3 or above |
| AIS E | For individuals with prior SCI neurological deficits, sensory and motor function return to normal on standard examination |

Source: 2019-version AIS classification rules (Rupp et al., 2021, Top Spinal Cord Inj Rehabil).

Clinically complete injury is not equivalent to histological confirmation that all axons in the spinal cord have been severed. AIS grading is based on standardized clinical examination and cannot directly measure each residual neural pathway.

As of 2026-12-07, ASIA has released the ninth edition of ISNCSCI (2026). New studies and clinical assessments should specify the standard version used; historical studies retain their original grading and are not reclassified under the new version without review (ASIA, 2026, ISNCSCI Resources). This node did not compare item by item the classification rule differences between the eighth and ninth editions.

### Main Functional Needs

| Population or scenario | Main rehabilitation goal | BCI-related human evidence |
| --- | --- | --- |
| Cervical injury with upper-limb dysfunction | Reaching, grasping, object manipulation, and activities of daily living | Feasibility study of brain-controlled functional electrical stimulation therapy in subacute SCI (Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| Chronic motor-complete paraplegia | Active participation in lower-limb training, improvement in residual sensory and motor function | Combined training with noninvasive BCI, tactile feedback, and assisted walking (Donati et al., 2016, Sci Rep; Nicolelis et al., 2022, Sci Rep) |
| SCI population with gait impairment | Lower-limb strength, standing, walking ability, and independence | Exploratory randomized trial of BCI-controlled exoskeleton (Hu et al., 2026, Ann Neurol) |
| Chronic severe SCI with lower-limb paralysis | Intention-driven standing and walking, and functional improvement after stimulation withdrawal | Implanted brain–spine interface studies (Lorach et al., 2023, Nature; Jiang et al., 2026, Med) |
| Chronic complete tetraplegia | The person's own hand movement and sensory function | Single-case study combining neuroprosthesis and neuromodulation (Chandrasekaran et al., 2026, Nat Med) |

This node takes motor rehabilitation as its knowledge boundary, focusing on the person's own limb function, and does not systematically cover external robotic arm substitute control, neurogenic bladder and bowel management, pain treatment, cell transplantation, standalone spinal cord stimulation, or complete neuroprosthesis hardware design.

Rehabilitation goals should not be uniformly limited to restoring walking. Upper-limb function, transfer ability, and independence in daily life have equal practical value. BCI is a candidate assistive technology within a comprehensive rehabilitation system and should not replace conventional rehabilitation and individualized clinical assessment based on the results presented in this node.

## Scientific and Technical Foundations

### Residual Neural Information and Motor Control

SCI may prevent cortical motor commands from effectively reaching the corresponding spinal motor networks, yet movement-related brain activity may still be recorded. Human brain–spine interface studies use cortical electroencephalographic activity during attempted lower-limb movement to drive spinal stimulation below the injury level, producing intention-related limb movement (Lorach et al., 2023, Nature; Jiang et al., 2026, Med).

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] (MI) refers to the mental simulation of a movement without requiring actual execution; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]] requires the user to try to execute the action even when actual movement is limited. The experimental instructions and actual residual movement should be recorded separately for each, and detected brain activity cannot be directly interpreted as normal muscle control ability.

Noninvasive studies typically use scalp [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]] (EEG) and its movement-related features to identify task states. Implanted studies can use Electrocorticography (ECoG) or intracortical recordings to obtain movement-related information. Different recording methods yield different features, spatial scales, and clinical risks (Nicolelis et al., 2022, Sci Rep; Lorach et al., 2023, Nature; Chandrasekaran et al., 2026, Nat Med).

### Active Movement Training and Activity-Dependent Plasticity

One basic hypothesis of BCI rehabilitation research is that associating the user's actively generated movement-related brain activity with task-consistent visual, tactile, or actual movement feedback can support Activity-dependent Plasticity and sensorimotor training.

A typical process can be summarized as:

```text
Motor imagery / attempted movement → neural signal recording and intention recognition
          ↑                                         ↓
          └── task feedback ← virtual movement / assisted movement / stimulation
```

This flow is a generalization of existing closed-loop training approaches, not a specific device or clinical operating protocol (Donati et al., 2016, Sci Rep; Jovanovic et al., 2021, Spinal Cord Ser Cases).

Detecting EEG desynchronization or functional network index changes during training can provide training-related evidence of neural activity, but is insufficient to independently prove restoration of spinal conduction or the validity of a specific synaptic mechanism. Hu et al.'s randomized exploratory trial reported changes in EEG activity and network indices but did not observe MRI structural changes (Hu et al., 2026, Ann Neurol).

### Distinguishing Functional Electrical Stimulation from Spinal Cord Stimulation

| Technique | Main target | Function in this application |
| --- | --- | --- |
| Functional Electrical Stimulation (FES) | Peripheral neuromuscular system | Produces functionally meaningful contractions in target muscle groups, assisting reaching, grasping, and other movements |
| Functional Electrical Stimulation Therapy (FEST) | Combines electrical stimulation with repeated active movement training | Aims at improved voluntary function after training, not only immediate movement assistance |
| Epidural Electrical Stimulation (EES) | Spinal cord-related neural structures | Modulates spinal motor networks to support standing, walking, and intention-related movement |
| Transcutaneous [[TBF-BS/EN/05_Applications and Translation/Treatment and Neuromodulation/Spinal Cord Stimulation\|Spinal Cord Stimulation]] (tSCS) | Spinal cord-related neural structures stimulated through the skin | Can be part of a neuromodulation combination; specific effects depend on study configuration |

Upper-limb BCI-FEST and Brain–Spine Interfaces (BSI) are different implementation routes. The former can trigger peripheral electrical stimulation from brain activity; the latter can modulate spinal stimulation from cortical activity to make use of neural networks below the injury level (Jovanovic et al., 2021, Spinal Cord Ser Cases; Lorach et al., 2023, Nature).

These approaches do not require the damaged spinal cord tissue to have regenerated in order to produce assisted movement. Whether sustained functional improvement after training arises from strengthening of residual pathways, circuit reorganization, or other mechanisms still requires independent mechanistic verification.

## Implementation and Interaction Tasks

### Representative Implementation Routes

| Implementation approach | Signal and output | Typical task | Application positioning |
| --- | --- | --- | --- |
| EEG-BCI with virtual reality, tactile feedback, and robot training | Motor-imagery-related EEG → virtual avatar or robot movement, providing visual and tactile feedback | Lower-limb imagery, assisted standing and walking | Multimodal active rehabilitation training (Donati et al., 2016, Sci Rep; Nicolelis et al., 2022, Sci Rep) |
| EEG-triggered functional electrical stimulation therapy | Attempted-movement-related EEG → FES-assisted muscle contraction | Reaching, grasping | Upper-limb voluntary movement retraining (Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| BCI-controlled lower-limb exoskeleton | Brain activity recognition → exoskeleton-assisted movement | Gait and lower-limb training | Testing additional rehabilitation effect compared with ordinary exoskeleton training (Hu et al., 2026, Ann Neurol) |
| Implanted brain–spine interface | Cortical motor information → lumbosacral EES | Standing, walking, and voluntary lower-limb control | Exploring both device assistance and neural rehabilitation (Lorach et al., 2023, Nature; Jiang et al., 2026, Med) |
| Double Neural Bypass (DNB) | Intracortical recording, neuromuscular stimulation, cortical sensory feedback, and other neuromodulation | The person's own hand grasping and sensorimotor training | Hybrid assistive–therapeutic study (Chandrasekaran et al., 2026, Nat Med) |

### Rehabilitation Process and Clinical Conditions

The following are evaluation and use conditions summarized from existing studies, not treatment prescriptions applicable directly to humans.

1. **Baseline assessment:** record injury level, AIS grade, time since injury, residual muscle strength and sensory function, life activity limitations, and comorbidities.
2. **Set rehabilitation goals:** clarify whether the goal is hand function, walking, transfer ability, participation in active movement, or improved voluntary function after training.
3. **Task and signal calibration:** select motor imagery or attempted movement according to residual ability, and assess whether neural signals can support the required control task.
4. **Closed-loop training:** combine task feedback and assistive devices, recording training dose, completion, failed trials, assistance level, and co-interventions.
5. **Staged functional evaluation:** retain both device-on and device-off conditions; use standard clinical scales and functional tasks related to life needs.
6. **Follow-up and safety monitoring:** evaluate maintenance after intervention stops, adverse events, user burden, and need for continued training.

Conventional rehabilitation, FES, body-weight-supported gait training, and robotics each have independent rehabilitation applications. The UK NICE guideline for rehabilitation after traumatic injury considers these technologies as adjuncts to be used according to individual needs, but its recommendations for ordinary rehabilitation technologies cannot be used to derive that BCI combined approaches have obtained clinical evidence to the same degree (NICE, 2022, NG211).

## Application Evaluation and Actual Evidence

### Clinical Metrics and Evaluation Conventions

| Metric | Main use | Interpretive boundary |
| --- | --- | --- |
| AIS grade | Classification of neurological injury severity | Grade conversion is not equivalent to recovery of independence in daily life |
| Upper / Lower Extremity Motor Score (UEMS / LEMS) | Standard key muscle function assessment | Each key muscle is graded 0–5; bilateral UEMS and LEMS each have a maximum of 50 points, scored per actual examination conventions |
| Walking Index for Spinal Cord Injury II (WISCI II) | Evaluates personal, assistive-device, and brace support required for walking | Grade changes are not equivalent to gait speed changes and it is not an interval scale |
| 10-Meter Walk Test (10MWT) | Short-distance gait speed or completion time | Report assistive devices, stimulation state, and test conditions |
| 6-Minute Walk Test (6MWT) | Walking distance and endurance-related performance | Those unable to complete must be handled per prespecified statistical rules |
| Spinal Cord Independence Measure III (SCIM III) | SCI-related independence in self-care, respiration and sphincter management, and mobility | Distinguish total score from subdomains relevant to the intervention goal |
| BCI technical metrics | Intention detection sensitivity, false-trigger rate, calibration time, and device reliability | Technical metrics cannot replace clinical functional outcomes |

ISNCSCI scoring is based on the 2019 revision (Rupp et al., 2021, Top Spinal Cord Inj Rehabil). WISCI II, LEMS, SCIM III, and gait tests are outcomes used by representative clinical studies (Lorach et al., 2023, Nature; Hu et al., 2026, Ann Neurol). This table summarizes metric uses; formal scoring should follow the original manual of each scale; versions and Minimal Clinically Important Difference thresholds were not reviewed item by item.

Three evaluation conditions should be recorded separately:

- **Assisted state:** ability to complete tasks with the experimental BCI, stimulation, or robot turned on.
- **Experimental-assistance-withdrawn state:** tasks the user can still perform voluntarily after the relevant system is turned off; if canes, braces, or other conventional aids are still used, this should be noted.
- **Follow-up state:** specify time since the last training session, whether rehabilitation continued in between, and whether functional improvement is maintained.

Minimal Clinically Important Difference (MCID) and statistical significance are different concepts. Reaching MCID or showing a significant change within a group does not automatically imply a clinically important difference between groups.

Natural recovery after injury is a key confounder. A review of natural recovery after traumatic SCI notes that most AIS conversions and motor recovery occur 6–9 months after injury, with the most rapid phase usually in the first 3 months (Kirshblum et al., 2021, J Neurotrauma). Therefore, subacute studies especially need appropriate controls; chronic studies also cannot exclude other causes merely because time since injury is longer.

### Representative Human Studies

#### 1. Long-term combined noninvasive training: Donati et al., 2016

Eight chronic paraplegic participants (3–13 years post-injury) underwent a 12-month multistage training program combining EEG-BCI, immersive virtual reality, visuotactile feedback, and robot-assisted walking.

The study reported that all eight showed some sensory improvement, and observed improved voluntary motor control of key muscles below the injury level; four participants' injury classification converted from the original motor-complete state to incomplete paraplegia (Donati et al., 2016, Sci Rep).

**Evidence boundary:** This was a multimodal intervention without a parallel randomized control; it cannot separate the respective contributions of BCI, feedback, gait practice, and other rehabilitation activities, nor can the grade improvement in four people be interpreted as a proportion achieving independent walking.

Scope of verification: publicly available original abstract content and publication record; detailed training parameters and all individual assessment tables were not reviewed.

#### 2. Upper-limb BCI-FEST feasibility: Jovanovic et al., 2021

Five subacute SCI participants received a single-group intervention at a specialized rehabilitation facility. Each session lasted about 1 hour, and each person completed 12–40 sessions, averaging 29.8.

| Evaluation metric | Original study report |
| --- | --- |
| Total sessions completed | 149 |
| BCI detection sensitivity range | 69.5%–80.2% |
| Mean BCI setup time | about 11 minutes |
| Primary functional outcomes reaching improvement exceeding MCID | 3/5 people |
| Secondary upper-limb functional outcomes reaching MCID | 4/5 people |
| Adverse events | none reported during the study |

Primary outcomes included the Functional Independence Measure (FIM) and SCIM; two upper-limb function tests were also used (Jovanovic et al., 2021, Spinal Cord Ser Cases).

**Evidence boundary:** Supports technical feasibility and potential functional benefit in a clinical setting. Because the participants were subacute and there was no control group, natural recovery and other treatment contributions cannot be excluded, and universal safety cannot be confirmed from a five-person sample.

Scope of verification: PMC original abstract, introduction, and publication record; individual data and MCID determination details were not fully reviewed.

#### 3. Randomized exploratory trial with combined noninvasive BCI: Nicolelis et al., 2022

Eight chronic traumatic, sensorimotor complete (AIS A) male SCI participants were randomized into two groups of four each, with blinded outcome assessment. Training comprised two 14-week phases with an 8-week follow-up. The control group received intensive assisted locomotion training (LOC); the intervention group added BMI, virtual reality, and tactile feedback to locomotion training (L+B).

The paper's Fig. 3 and Results section reported the following mean changes during the training phases:

| Metric | LOC (n=4) | L+B (n=4) |
| --- | ---: | ---: |
| LEMS | +2.5 points | +3.5 points |
| Pin-prick sensory score | +3.75 points | +4.75 points |
| Tactile score | +4.75 points | +9.5 points |
| Conversion from AIS A to AIS C after training | 1 person | 3 people |

Source: (Nicolelis et al., 2022, Sci Rep).

**Evidence boundary:** The control group also showed functional improvement. The intervention group's mean changes were larger, but with only four per group, the numerical differences or number of AIS conversions cannot be directly interpreted as an established between-group efficacy. The experiment added multiple training components simultaneously, so the BCI's own contribution cannot be estimated independently. The paper reported no withdrawals or adverse events in either group, but rare risks cannot be excluded on that basis.

Scope of verification: publisher abstract, Results, and Fig. 3 caption; complete individual follow-up data and supplementary materials were not reviewed. The study is explicitly a second cohort recruited after the 2016 report.

#### 4. Brain–spine interface-assisted walking and sustained improvement: Lorach et al., 2023

The participant was one chronic tetraplegic individual. He had previously participated in the STIMO spinal stimulation rehabilitation study and used spinal stimulation to assist walking; he was therefore not a first-time treatment participant without prior stimulation rehabilitation.

The STIMO-BSI study (NCT04632290) combined implanted ECoG recordings over the sensorimotor cortex with lumbosacral epidural stimulation, modulating stimulation programs according to lower-limb movement intention.

**Device-assisted effect:** With the system, the participant could stand, walk, climb stairs, and adapt to some complex terrain; the study also reported feasibility of long-term home use.

**Functional change after training:** The participant completed 40 neurorehabilitation sessions, including brain–spine-interface-supported walking, single-joint movement, balance training, and conventional physical therapy. The study recorded improved voluntary control of hip flexors in the no-stimulation condition and the ability to walk overground with a cane after the BSI was turned off. WISCI II increased from grade 6 before the first STIMO to grade 16 after STIMO-BSI (Lorach et al., 2023, Nature).

The WISCI II change here spans two stages of research, so all 10 grades of change cannot be attributed to the BSI. This result is important individual functional evidence, but without randomized control it cannot determine the probability of benefit for other SCI populations.

**Safety:** The study reported a subcutaneous Staphylococcus aureus infection at the right cortical implant site, with the device removed on post-implantation day 167. The device on the other side was retained and continued to function; training resumed after treatment, followed by reimplantation (Lorach et al., 2023, Nature).

Scope of verification: PMC original abstract, main-text system design, neurorehabilitation and home-use sections, and Methods on device explantation and ethics.

#### 5. Lower-limb BCI exoskeleton randomized exploratory clinical trial: Hu et al., 2026

This single-center, prospective, randomized, single-blind trial (ChiCTR2300074503) enrolled 21 SCI patients, divided into a BCI exoskeleton group (B+E, 10 people) and an ordinary exoskeleton group (E, 11 people). Both groups received conventional rehabilitation and corresponding training for 4 weeks, 6 days per week, 30 minutes per day.

The primary outcome was WISCI II; secondary outcomes included LEMS, SCIM III, 10MWT, 6MWT, other functional scales, and the Hospital Anxiety and Depression Scale (HADS).

The publisher's abstract reported:

| Metric | Reported result and statistical nature |
| --- | --- |
| LEMS | Within-group improvement in B+E, p = 0.003 |
| 10MWT | Within-group improvement in B+E, p < 0.001; between-group difference not significant |
| 6MWT | Within-group improvement in B+E, p = 0.031; between-group difference not significant |
| HADS | Greater decrease in B+E than E, p = 0.003 |
| Neural measures | Enhanced EEG μ/β desynchronization and network efficiency changes; no MRI structural changes observed |

Source: (Hu et al., 2026, Ann Neurol).

**Evidence boundary:** The original abstract obtained does not give the primary outcome WISCI II's specific between-group effect size, confidence interval, and test result; the overall conclusion of the abstract cannot be used to infer that the primary outcome was proven superior. Within-group improvement in LEMS likewise cannot replace between-group comparison. The trial supports further validation of the rehabilitation value of BCI exoskeletons, but is insufficient to determine a sustained walking advantage.

Scope of verification: Wiley publisher original abstract, trial design, publication information, and data availability statement; full text, stratified sample, adverse events, and follow-up details remain to be reviewed. The formal online publication date was 2026-01-02.

#### 6. The person's own hand assistance and therapeutic functional improvement: Chandrasekaran et al., 2026

The study used a DNB hybrid assistive–therapeutic system in one chronic complete tetraplegic participant, combining intracortical BCI, neuromuscular electrical stimulation, a hand assistive device, and cortical and spinal neuromodulation.

The study reported the person's own hand movement and sensory function with device assistance and observed some sustained functional improvement, including elbow-flexion-related strength and wrist tactile sensation. The authors also described functionally meaningful sensory improvement persisting after DNB assistance was withdrawn (Chandrasekaran et al., 2026, Nat Med).

**Evidence boundary:** Single case, multiple intervention combination; sustained improvement cannot be attributed independently to BCI, electrical stimulation, or any specific training component, nor can this determine the general rehabilitation effect in patients with complete cervical cord injury.

Scope of verification: publicly available publisher original text passages, original abstract, and formal publication record; treatment course, all scales, follow-up, and adverse events were not fully reviewed. The formal online publication date was 2026-07-16.

#### 7. Early validation of brain–spine interface in motor-complete injury: Jiang et al., 2026

A study published online on 2026-10-22 reported three motor-complete SCI participants (registration ChiCTR2500095359), controlling spinal EES by decoding cortical movement intention and conducting 2–3 weeks of closed-loop training.

The study reported that all three achieved brain-controlled voluntary lower-limb movement on the first postoperative day, and subsequently achieved assisted walking with body-weight support within two weeks (Jiang et al., 2026, Med).

**Evidence boundary:** The movement and walking here are functional results under artificial interface and body-weight-support conditions, and cannot be directly called independent walking after device removal or long-term neural functional recovery. The study expands early feasibility evidence for the motor-complete population, but the sample is only three and the observation period short; long-term function in the no-stimulation state, controlled efficacy, and detailed safety remain to be verified.

Scope of verification: publicly available excerpts of the PubMed original abstract and publisher main-text passages; a fully reviewable full text and supplementary materials were not obtained. The study was not counted as a randomized controlled trial proving clinical rehabilitation efficacy.

### Evidence Synthesis

The above studies answer different questions:

- Noninvasive training and BCI-FEST already have feasibility evidence and preliminary functional improvement in actual patients.
- Small randomized trials have begun to evaluate the additional effect of BCI combined training relative to other rehabilitation approaches, but some between-group outcomes remain nonsignificant, or public abstracts do not provide complete results for the primary outcome.
- Implanted BSI and hybrid neuroprostheses have demonstrated intention-related limb movement in specific patients and, in individual studies, functional improvement after the corresponding assistance was withdrawn.

The evidence obtained in this node is currently insufficient to determine a unified clinical response rate, optimal training dose, probability of benefit across injury strata, or the overall superiority of different technical routes. No systematic review or meta-analysis was performed, and numerical values from heterogeneous studies were not pooled.

## Current Maturity and Translation Conditions

As of 2026-12-07, representative human studies verified in this node include single-group feasibility studies, small randomized exploratory trials, implanted single-case studies, and small-sample early validation in motor-complete injury.

Noninvasive BCI rehabilitation already has specialized-institution training and preliminary randomized controlled data; implanted brain–spine interfaces have evidence of complex movement and individual home use. The two types of studies differ in risk, intervention targets, and validation conditions, and a single maturity description cannot cover the whole application field (Jovanovic et al., 2021, Spinal Cord Ser Cases; Nicolelis et al., 2022, Sci Rep; Lorach et al., 2023, Nature; Hu et al., 2026, Ann Neurol; Jiang et al., 2026, Med).

Further translation recommendations focus on validating:

- Stratified studies by injury level, AIS grade, illness course, and residual function.
- Controls matched to conventional rehabilitation, ordinary FES, or robot training, controlling training volume and co-interventions as much as possible.
- Prespecified clinical primary outcomes, between-group effect sizes, and follow-up times, reporting assisted and unassisted function separately.
- Evaluation of real-life independence, user goal attainment, caregiving and device maintenance burden, risks, and costs.
- For invasive approaches, explicit long-term safety monitoring, device failure handling, and responsibility for continuing support after the study ends.

This round verified only the public trial numbers and some institutional approval information of the listed studies; this is not equivalent to a comprehensive review of current registration platform status, nor did it verify commercial sales, regulatory authorization, insurance coverage, or regional clinical access for specific products.

## Safety, Ethics, and Practical Limitations

### Reported Safety Events and Observation Scope

| Study | Verified safety information | Interpretive limitation |
| --- | --- | --- |
| Jovanovic 2021 | No adverse events reported during 149 sessions in five participants | Short-term single-group feasibility data (Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| Nicolelis 2022 | Eight people across two groups, no withdrawals or adverse events reported | Small sample, cannot exclude low-incidence risks (Nicolelis et al., 2022, Sci Rep) |
| Lorach 2023 | Infection at cortical implant site with removal of one device, later reimplanted | Device-specific real risk in a single case, not a general infection incidence (Lorach et al., 2023, Nature) |

Detailed adverse event lists and long-term follow-up from the 2026 studies by Hu, Jiang, and Chandrasekaran et al. have not been fully verified; information not obtained cannot be written as "no adverse events."

### Clinical Risks and Applicability

SCI itself may be accompanied by Autonomic Dysreflexia (AD), orthostatic hypotension, skin pressure injury, respiratory and circulatory problems, and other conditions affecting rehabilitation participation. The NICE guideline for rehabilitation after traumatic injury emphasizes identifying the risk of autonomic dysreflexia and treating it as a medical emergency, while attending to posture-related hypotension and skin complications (NICE, 2022, NG211).

For specific devices and training approaches, the clinical team is advised to assess weight-bearing and bone-joint tolerance, skin condition, suitability of electrical stimulation, fall risk, abnormal muscle contractions, fatigue, and cardiopulmonary status. Invasive approaches additionally require separate assessment of surgery, infection, implant maintenance, and subsequent treatment burden.

These are risk-assessment items, not measured incidence rates of each risk in BCI rehabilitation studies or a complete contraindication list. This node does not provide stimulation parameters, training-intensity prescriptions, or instructions for patients to self-administer.

### Ethics and Practical Use Limitations

Studies should ensure participants understand the difference between device assistance and sustained recovery, and make explicit the uncertainty of evidence for investigational interventions. Severe functional impairment does not mean informed-consent standards can be lowered. It is recommended to specify stopping and withdrawal mechanisms, privacy and neural data use permissions, handling of research-related harm, long-term maintenance of implanted devices, and clinical support after withdrawal.

Rehabilitation research should not evaluate user benefit solely by whether the person can walk, but also in light of their own needs, living environment, upper-limb function, and autonomy. For users who already have reliable wheelchairs or other assistive means, a new BCI approach should be evaluated on actual function and risk burden together, rather than presupposing a necessarily higher life value.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Rupp et al., 2021, Top Spinal Cord Inj Rehabil) | Ruediger Rupp et al. (2021). International Standards for Neurological Classification of Spinal Cord Injury: Revised 2019. | Topics in Spinal Cord Injury Rehabilitation, formally published 2019 revision | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8152171/) | International clinical classification standard | Verified relevant original content and version information; supports interpretation of historical study grading, not a full description of the new-version classification. |
| (ASIA, 2026, ISNCSCI Resources) | American Spinal Injury Association (2026). ISNCSCI Resources / New 2026 ISNCSCI. | ASIA official resources page; ninth edition | [Resources page](https://asia-spinalinjury.org/isncsci-resources/)；[New-edition publication DOI](https://doi.org/10.46292/sci26-00067) | Standards organization official material | Verified ninth-edition release and publication record, 2026-12-07; new-version full text not reviewed item by item. |
| (Kirshblum et al., 2021, J Neurotrauma) | Steven Kirshblum, Brittany Snider, Fatma Eren, James Guest (2021). Characterizing Natural Recovery after Traumatic Spinal Cord Injury. | Journal of Neurotrauma 38(9), 1267–1284 | [DOI](https://doi.org/10.1089/neu.2020.7473)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/33339474/) | Academic review | Verified original abstract and publisher-related conclusions; supports natural recovery timing and confounders, not a BCI efficacy study. |
| (NICE, 2022, NG211) | National Institute for Health and Care Excellence (2022). Rehabilitation after traumatic injury. | NICE guideline NG211, UK | [Recommendations](https://www.nice.org.uk/guidance/NG211/chapter/recommendations) | Clinical guideline | Verified SCI rehabilitation, assistive device, and complication recommendations, 2026-12-07; not equivalent to a BCI-specific treatment guideline. |
| (Donati et al., 2016, Sci Rep) | Ana R. C. Donati et al. (2016). Long-Term Training with a Brain-Machine Interface-Based Gait Protocol Induces Partial Neurological Recovery in Paraplegic Patients. | Scientific Reports 6, 30383 | [DOI](https://doi.org/10.1038/srep30383)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/27513629/) | Human single-group original study | Verified publicly available original abstract; eight chronic paraplegic participants, multimodal long-term training, sensory and motor improvement; no parallel randomized control. |
| (Jovanovic et al., 2021, Spinal Cord Ser Cases) | Lazar I. Jovanovic et al. (2021). Brain–computer interface-triggered functional electrical stimulation therapy for rehabilitation of reaching and grasping after spinal cord injury: a feasibility study. | Spinal Cord Series and Cases 7, 24 | [DOI](https://doi.org/10.1038/s41394-020-00380-4)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7979732/) | Human single-group feasibility study | Verified abstract and introduction; five subacute participants, session counts, technical metrics, MCID, and safety observations; natural recovery confounder. |
| (Nicolelis et al., 2022, Sci Rep) | Miguel A. L. Nicolelis et al. (2022). Training with noninvasive brain–machine interface, tactile feedback, and locomotion to enhance neurological recovery in individuals with complete paraplegia: a randomized pilot study. | Scientific Reports 12, 20545 | [DOI](https://doi.org/10.1038/s41598-022-24864-5)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9709065/) | Human randomized exploratory trial | Verified abstract, Results, Fig. 3 caption; four per group, both groups improved, combined intervention cannot isolate BCI independent effect. |
| (Lorach et al., 2023, Nature) | Henri Lorach et al. (2023). Walking naturally after spinal cord injury using a brain–spine interface. | Nature 618, 126–133 | [DOI](https://doi.org/10.1038/s41586-023-06094-5)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10232367/) | Human single-case original study | Verified abstract, system and rehabilitation main text, Fig. 4-related results, Methods Device explantation; retains prior STIMO intervention, cane assistance, and infection risk. |
| (Hu et al., 2026, Ann Neurol) | Xuantao Hu et al. (2026). Brain-Computer Interface-Controlled Exoskeleton Training for Lower-Limb Rehabilitation in Spinal Cord Injury: A Pilot Randomized Clinical Trial. | Annals of Neurology 99, 1124–1138 | [DOI](https://doi.org/10.1002/ana.78144)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/41480666/) | Human randomized exploratory clinical trial | Verified publisher abstract; 21 people, 4-week training, distinguishing within- and between-group results; primary outcome complete data and follow-up pending review. |
| (Chandrasekaran et al., 2026, Nat Med) | Santosh Chandrasekaran et al. (2026). A neuroprosthesis for restoring hand movement and sensation in a person with complete tetraplegia. | Nature Medicine 32, 2591–2601 | [DOI](https://doi.org/10.1038/s41591-026-04498-0)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375563/) | Human single-case original study | Verified public original text passages, abstract, and publication record; hybrid assistive–therapeutic system and sustained functional improvement, not independently attributable to BCI. |
| (Jiang et al., 2026, Med) | Xinyu Jiang et al. (2026). Restoration of volitional lower-limb movement after motor-complete spinal cord injury with brain-spine interface. | Med, 101334；published online 2026-10-22 | [DOI](https://doi.org/10.1016/j.medj.2026.101334)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/42913645/) | Human small-sample early original study | Verified publicly available excerpts of original abstract and publisher-related main-text passages; three motor-complete SCI participants, early assisted movement and body-weight-supported walking; long-term unassisted function and safety pending verification. |
