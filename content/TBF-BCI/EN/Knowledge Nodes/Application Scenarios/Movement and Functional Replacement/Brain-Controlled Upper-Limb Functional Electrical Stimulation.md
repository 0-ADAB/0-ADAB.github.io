---
publish: true
type: application
title: "Brain-Controlled Upper-Limb Functional Electrical Stimulation"
description: "Uses brain–computer interfaces to link movement-related neural activity with upper-limb functional electrical stimulation, assisting the user's own limb in grasping, reaching, and other movements or supporting motor rehabilitation; distinguishes device-dependent functional substitution, post-training motor recovery and its human evidence, safety, and translation conditions."
aliases:
  - "BCI-controlled upper-limb functional electrical stimulation"
  - "Upper-limb BCI-FES"
review_status: needs_review
agent: GPT-6.2
---

# Brain-Controlled Upper-Limb Functional Electrical Stimulation

> **One-line introduction:** Brain-controlled upper-limb functional electrical stimulation uses a brain–computer interface (BCI) to identify movement-related neural activity and control functional electrical stimulation (FES) applied to upper-limb muscles or peripheral nerves, assisting people with motor impairments to use their own limbs to perform movements, or supporting motor rehabilitation through intent-related stimulation feedback. (Pfurtscheller et al., 2003, Neurosci Lett; Ajiboye et al., 2017, Lancet; Biasiucci et al., 2018, Nat Commun)

## Quick Understanding

When the normal motor output pathway between the brain and the upper limb is damaged, if decodable neural activity can still be recorded and the target muscles and associated peripheral nerves show an appropriate stimulation response, the system may establish an auxiliary motor pathway through an electronic interface. Unlike a brain-controlled external robotic arm, the main executing object here is the user's own hand, wrist, elbow, and other upper-limb structures.

The same BCI-FES technology combination can serve two different functional goals:

| Functional positioning | Intended effect | How to judge the effect |
| --- | --- | --- |
| Functional substitution or assistance | While the system is running, the user uses electrical stimulation to complete movements otherwise difficult to perform. | Evaluate range of motion, object manipulation, task success rate, and autonomy with the device on, and also record performance with the device off. |
| Functional recovery and rehabilitation | Through repeated intent-related movement training, improve voluntary motor ability after training ends. | Evaluate motor function, activity capacity, and follow-up outcomes without assistance, with an appropriate control. |

There are case studies of people with tetraplegia drinking and eating through brain-controlled stimulation, as well as controlled studies of BCI-FES rehabilitation training in stroke patients. These two types of study cannot be summarized by a single "recovery rate." Being able to grasp an object with the device on does not mean the damaged neural pathway has been repaired; an improved scale score after training does not mean normal hand function has been restored. (Ajiboye et al., 2017, Lancet; Biasiucci et al., 2018, Nat Commun)

## Application Needs and Applicable Scenarios

### Target Populations

| User group | Main need | Verified evidence scope |
| --- | --- | --- |
| People with tetraplegia due to chronic high cervical spinal cord injury (SCI) | Bypass the damaged central motor output pathway and regain assisted grasping and reaching when stimulation responses are suitable. | Case studies using scalp EEG and intracortical BCIs to perform movements with the user's own paralyzed upper limb exist. (Pfurtscheller et al., 2003, Neurosci Lett; Bouton et al., 2016, Nature; Ajiboye et al., 2017, Lancet) |
| People with subacute cervical SCI | Use active movement attempts and stimulation-evoked movements for upper-limb functional training. | Small-sample controlled pilot studies and single-arm feasibility studies exist; insufficient to determine long-term treatment benefits across injury types. (Osuagwu et al., 2016, J Neural Eng; Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| People with chronic post-stroke hemiparesis | Improve active movement of the wrist, fingers, and upper limb. | Studies comparing against non-intent-related stimulation and telerehabilitation home-training feasibility studies exist. (Biasiucci et al., 2018, Nat Commun; Mansour et al., 2025, J Neuroeng Rehabil) |
| People with subacute post-stroke upper-limb motor impairment | Add intent-linked feedback training opportunities to conventional rehabilitation. | Randomized controlled pilot studies and systematic reviews exist, but results in the severely paralyzed subgroup are not consistently positive. (Brunner et al., 2024, J Neuroeng Rehabil; Liang et al., 2026, Clin EEG Neurosci) |

SCI and stroke differ in lesion location, motor-pathway state, natural recovery course, and rehabilitation conditions. Effect sizes from stroke meta-analyses cannot be extrapolated directly to chronic complete SCI, and single-case implant-based functional substitution in SCI cannot be interpreted as evidence of efficacy for stroke treatment.

### Main Functional Tasks

- **Hand opening/closing and grasping:** Assist finger flexion and extension, hand opening, and secure grasping of objects.
- **Wrist and forearm manipulation:** Achieve wrist movements and object manipulation under suitable muscle stimulation and task configuration.
- **Multi-joint reaching and grasp-and-place:** Move the hand to a target location, grasp, transport, and release an object; an additional gravity-compensation device may be required.
- **Upper-limb rehabilitation training:** Repeat tasks under the condition that movement attempts or motor imagery are linked to stimulation feedback, and evaluate changes in voluntary movement after training.

Hand grasping, six categories of wrist–hand movements, and multi-joint functional tasks are shown respectively in an early EEG case study, an intracortical high-resolution stimulation study, and an intracortical BCI combined with transcutaneous stimulation study. (Pfurtscheller et al., 2003, Neurosci Lett; Bouton et al., 2016, Nature; Ajiboye et al., 2017, Lancet)

### Application Boundaries

The necessary condition for this node is that brain activity participates in the control or feedback-triggering process of upper-limb electrical stimulation. Standalone FES, stimulation manually initiated by a therapist, stimulation executed automatically on a fixed schedule, or stimulation relying solely on electromyography or contralateral movement does not constitute an independent BCI-FES implementation, though it may serve as a control or hybrid control component.

Neuromuscular electrical stimulation (NMES) emphasizes the use of electrical stimulation to induce muscle contraction; FES emphasizes organizing evoked contractions into movements with a functional goal. Functional electrical stimulation therapy (FEST) emphasizes the therapeutic use of electrical stimulation to assist training and improve subsequent voluntary function. Terminology overlaps across papers; this node judges the nature of an implementation by its actual task and evaluation endpoint.

Brain-controlled exoskeletons, external robotic arms, lower-limb stimulation, and spinal cord stimulation have different executing objects or functional goals, and their standalone results should not replace direct evidence for this node. Combined devices may be included, but the respective movements performed by stimulation and mechanical assistance must be specified.

## Scientific and Technical Foundations

### Neural Input and Movement Intention

| Signal and paradigm | Relationship to upper-limb stimulation | Prerequisites and boundaries |
| --- | --- | --- |
| Scalp electroencephalography (EEG) and sensorimotor rhythm (SMR) | Estimate from rhythm changes associated with motor imagery or movement attempts whether the user has issued a specified movement intention. | Requires individualized calibration and discriminable signals; the detected class does not necessarily include continuous movement trajectories of specific fingers. |
| Intracortical recording | Use movement-related neural activity to estimate wrist–hand movement classes or multi-joint motor control variables. | Requires an implanted interface, stable recording, dedicated decoding, and clinical research support; cannot be extrapolated directly to all causes of paralysis. |

The early EEG case used β-rhythm changes generated by imagined foot movement to control grasping in a paralyzed hand, so the EEG control task and the actually executed movement need not involve the same limb. By contrast, rehabilitation applications focus more on feedback linked to attempted or imagined movement of the target upper limb. Whether different designs facilitate subsequent recovery requires clinical comparison and cannot be inferred from the signal name alone. (Pfurtscheller et al., 2003, Neurosci Lett; Milosevic et al., 2020, Biomed Eng Online)

### Peripheral Neuromuscular Execution Mechanism

FES uses controlled electrical pulses to excite excitable neuromuscular tissue and induce muscle contraction; by coordinating multiple stimulation channels, movements with a functional purpose can be produced. Actual movement also depends on joint range of motion, muscle strength, spasticity, gravitational load, and limb-support conditions. (Milosevic et al., 2020, Biomed Eng Online)

Conventional neuromuscular FES is not a technology that directly repairs damaged spinal cord or brain tissue. For muscles with severe lower-motor-neuron injury in which peripheral motor nerves no longer provide effective innervation, a conventional stimulation configuration may not produce the required functional movement. Specific stimulation responses, skin, and musculoskeletal conditions should be evaluated by professionals, rather than inferring applicability directly from a "complete" or "incomplete" SCI label.

### Intent-Related Feedback and Neuroplasticity

In rehabilitative BCI-FES, the user attempts or imagines movement, and the decoder identifies the related activity and triggers electrical stimulation. The evoked movement and sensory input provide feedback for the next training round. This creates a task-related temporal association between central motor activity and peripheral stimulation.

Using this association to promote activity-dependent neuroplasticity is an important scientific rationale for the technique. Related mechanistic research involves motor-network activity, sensory afference, and corticospinal excitability; however, the specific recovery effect need not be explained by a single mechanism. Correlations between EEG or functional-connectivity changes and clinical improvement also cannot independently prove that neural pathways have regenerated or been reconstructed. (Milosevic et al., 2020, Biomed Eng Online; Biasiucci et al., 2018, Nat Commun)

### Different Meanings of "Closed Loop"

In the literature, "closed-loop BCI-FES" may refer to different levels of feedback:

| Level | Feedback and control relationship |
| --- | --- |
| Neural-intent-related triggering | Decide when to initiate a preset stimulation pattern based on movement-related brain activity. |
| User sensorimotor feedback | The user observes the movement outcome visually or through preserved somatosensation and adjusts the next movement intention. |
| Engineering movement feedback | Measure actual movement with joint, position, or other sensors and adjust subsequent stimulation control. |

These three levels cannot substitute for one another. EEG-triggered preset stimulation sequences can constitute intent-related feedback training, but do not necessarily include real-time joint feedback control, nor do they necessarily constitute a bidirectional BCI capable of directly stimulating the brain to restore sensation.

## Implementation Routes and Interaction Tasks

### Typical Implementations and Task Division

| Implementation | Division of neural control and stimulation | Usage conditions and limitations |
| --- | --- | --- |
| EEG switch-like triggering | Decode a specified neural state and initiate a predesigned grasp or hand-opening pattern. | Few control variables; does not represent independent control of each joint. A real grasping case exists. (Pfurtscheller et al., 2003, Neurosci Lett) |
| Intracortical BCI with surface high-resolution stimulation | Identify wrist–hand movement from intracortical activity and drive forearm muscle groups. | Recording side requires implantation; stimulation side may use a surface electrode sleeve; the whole system cannot be classified as non-invasive merely because the stimulation side is non-invasive. (Bouton et al., 2016, Nature) |
| Intracortical BCI with percutaneous implanted stimulation | Decode multi-joint movement control variables, coordinate multiple muscle-stimulation channels, and combine with upper-limb support. | Involves intracranial recording and limb stimulation electrodes; single-participant multi-joint task evidence exists. (Ajiboye et al., 2017, Lancet) |
| EEG-triggered FEST | Identify movement attempts during therapist-specified tasks and trigger preset functional movement training. | The therapist may open the detection window or supply a trigger on missed detection; not an entirely unattended operation. (Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| Telerehabilitation home BCI-FES | Use portable neural recording and stimulation systems for home training with remote supervision. | Short-term single-arm feasibility evidence exists; caregivers and the research team still participate in support. (Mansour et al., 2025, J Neuroeng Rehabil) |

### Typical Task Flow

The following is a functional summary of existing implementations, not a directly executable medical stimulation prescription.

1. **Suitability assessment:** Define the functional substitution or rehabilitation goal, and check neural-input availability, peripheral neuromuscular stimulation response, and joint movement conditions.
2. **System preparation:** Under professional guidance, configure neural recording, stimulation electrodes, and necessary limb support, and confirm device function and stop mechanisms.
3. **Calibration:** Establish a mapping from task-related brain activity to control variables, and assess whether preset stimulation patterns can produce the required safe movement.
4. **Task interaction:** The user attempts or imagines the specified movement; the system identifies the related signal and triggers or modulates stimulation to complete the prescribed reaching, grasping, or training movement.
5. **Feedback and adjustment:** Record movement outcome, missed detections, false triggers, fatigue, and discomfort, and adjust the plan by professionals when necessary.
6. **Outcome evaluation:** For assistive applications, evaluate task performance with the device on; for rehabilitative applications, additionally evaluate unassisted voluntary movement and follow-up outcomes.

### Stimulation Configuration and Decoding Evaluation

Electrode locations, stimulation channels, pulse widths, frequencies, amplitudes, stimulation timing, and training cycles differ across studies. Parameters must be interpreted together with the device, stimulation site, tissue response, task, and supervision conditions. This node provides no universal stimulation dose, nor does it treat exploratory parameter-subgroup results from systematic reviews as individual prescriptions.

In therapeutic tasks, detection sensitivity and the completion rate of all training movements especially need to be reported separately. In the system of Jovanovic et al., the therapist could supply a supplementary stimulation trigger when intent was missed; this allowed therapy to continue, but movements completed via manual supplementary triggering should not be counted as independent brain-controlled successes. (Jovanovic et al., 2021, Spinal Cord Ser Cases)

## Application Evaluation and Actual Evidence

### Recommended Evaluation Dimensions

The following table clarifies evaluation objects at different levels and is not a unified clinical acceptance standard.

| Evaluation dimension | Metrics and interpretation |
| --- | --- |
| Neural control | Online detection sensitivity, false-trigger rate, control classes or dimensions, trigger latency, rejected outputs, and proportion of manually supplemented triggers. |
| Evoked movement | Joint range of motion with stimulation on, grip force, target reaching, movement stability, and muscle fatigue. |
| Actual assistive function | Success rate, time, and assistance required for grasping securely, transporting, releasing the correct object, or completing drinking/eating-related movements; state device status. |
| Recovery of voluntary movement | Evaluate voluntary muscle strength, motor control, and joint range without stimulation assistance; the Fugl-Meyer Assessment for Upper Extremity is commonly used in stroke. |
| Activity and life participation | Action Research Arm Test, activities of daily living, Spinal Cord Independence Measure, etc.; record whether assistance was permitted for the task. |
| Clinical persistence | Follow up at predetermined times after treatment ends, distinguishing within-group change, between-group difference, and natural recovery. |
| User experience and implementation burden | Setup time, training adherence, stimulation tolerance, fatigue, caregiver and therapist assistance, and reasons for withdrawal. |
| Safety | Record stimulation-related skin problems, pain, abnormal movements, device failures, implant-related events, severity, and observation duration. |

Commonly used scales and their interpretive boundaries are as follows:

| Scale | Main evaluation object |
| --- | --- |
| Fugl-Meyer Assessment for Upper Extremity (FMA-UE) | Post-stroke upper-limb motor impairment; motor subscale usually scored 0–66. |
| Action Research Arm Test (ARAT) | Task ability for upper-limb grasp, pinch, and gross movements; standard total score 0–57. |
| Wolf Motor Function Test (WMFT) | Upper-limb functional task performance, potentially including time and functional-ability ratings. |
| Functional Independence Measure (FIM) and Spinal Cord Independence Measure (SCIM) | Independence in daily activities; not performance metrics for upper-limb neural decoding. |

The meaning of scale-score improvement also depends on baseline severity, disease stage, measurement error, and the population to which the minimal clinically important difference (MCID) applies. MCID thresholds used in different studies should not be treated as a uniform success criterion for all patients. (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases; Brunner et al., 2024, J Neuroeng Rehabil; Liang et al., 2026, Clin EEG Neurosci)

### Functional Substitution: Completing Tasks with the User's Own Limb

| Study | Subjects and system | Main verified results | Evidence boundary |
| --- | --- | --- | --- |
| (Pfurtscheller et al., 2003, Neurosci Lett) | 1 person with tetraplegia; non-invasive EEG and surface FES. | EEG-controlled stimulation enabled the paralyzed hand to grasp a cylinder. | Single-case feasibility; cannot be interpreted as functional recovery without stimulation. |
| (Bouton et al., 2016, Nature) | 1 person with tetraplegia due to chronic SCI; intracortical recording and high-resolution forearm stimulation. | Achieved six actively controlled wrist–hand movements and performed object grasping, manipulation, and release. | Abstract and publisher-related text verified; assistive functional change is not described as a permanent change in neurological injury level. |
| (Ajiboye et al., 2017, Lancet) | 1 person with chronic C4, AIS A tetraplegia; two intracortical microelectrode arrays, 36 percutaneous stimulation-related electrodes, and a powered upper-limb support. | In one session on post-implantation day 463, 11 of 12 coffee-drinking tasks succeeded; on day 717, self-controlled eating-related tasks were performed. | Single-person proof of concept; included gravity compensation and mechanical shoulder assistance, not pure FES independent control of all joints. Time since implantation does not equal duration of continuous home use. |

These studies directly support the feasibility of device-assisted functional object manipulation, but do not provide large-sample evidence for estimating the success proportion among general patients. Devices, movement degrees of freedom, and participants across studies cannot be directly ranked by accuracy.

### Rehabilitative Human Studies

| Study | Subjects, intervention, and control | Verified results | Main limitations |
| --- | --- | --- | --- |
| (Osuagwu et al., 2016, J Neural Eng) | 12 people with subacute tetraplegia; 7 BCI-FES, 5 passive FES, both with 20 training sessions. | Authors reported better outcomes in the brain-controlled group on some neurological and muscle-strength measures. | Small pilot study; this round verified only the abstract and institutional repository abstract; allocation method and complete between-group effects remain unverified. |
| (Biasiucci et al., 2018, Nat Commun) | 27 chronic stroke patients; 14 BCI-FES, 13 non-intent-related FES control, 10 training sessions. | BCI group improved by a mean of 6.6 ± 5.6 points on FMA-UE; group × time interaction p = 0.04; study reported improvement maintained 6–12 months after treatment. | Small controlled study; within-group improvement is not treated as a between-group difference, and non-significant decline at follow-up is not treated as formal equivalence evidence. |
| (Jovanovic et al., 2021, Spinal Cord Ser Cases) | 5 people with subacute incomplete SCI; single-arm BCI-FEST, 12–40 one-hour sessions each. | 149 therapy sessions completed; detection sensitivity 69.5%–80.2%, mean system setup about 11 min; 3 of 5 reached changes exceeding MCID on the primary outcome. | No control; natural recovery, concurrent rehabilitation, and therapist assistance cannot be excluded. |
| (Brunner et al., 2024, J Neuroeng Rehabil) | 40 people with severe subacute post-stroke upper-limb impairment randomized; BCI group received 12 sessions of MI, visual feedback, and FES, control received conventional upper-limb rehabilitation; 35 included in 3-month analysis. | Patients reaching the ARAT clinically important improvement threshold: 5/15 in BCI group, 5/20 in control; between-group test p = 0.382. | Did not demonstrate superiority of BCI over conventional rehabilitation; missing follow-up and small-sample limits. |
| (Mansour et al., 2025, J Neuroeng Rehabil) | Chronic stroke patients and caregivers; single-arm telerehabilitation home BCI-FES, feasibility as primary objective. | 8 enrolled, 7 met the study-defined completion condition; retention 87.5%. Mean FMA-UE improvement 3.83 points in 6 with complete pre/post scale data (p = 0.032). | No control, small sample, short training period; cannot confirm superiority over other home rehabilitation or sustained clinical benefit. |

### Interpretation of Positive-Control Evidence and Negative Results

In the study by Biasiucci et al., the key contrast was not electrical stimulation versus no electrical stimulation, but different ways of linking stimulation to the user's movement-related neural activity. It therefore provides grounds for a possible incremental role of intent-related feedback; still, that study alone cannot establish the sole mechanism of neuroplasticity or the optimal training protocol. (Biasiucci et al., 2018, Nat Commun)

The pilot trial by Brunner et al. in people with severe subacute upper-limb paralysis found no significant between-group difference; a corticospinal-tract integrity measure was associated with motor improvement in their model. This suggests that recovery potential and population selection merit study, but a uniform threshold for excluding patients cannot be established from a single study. (Brunner et al., 2024, J Neuroeng Rehabil)

The two studies differ in population, baseline severity, control method, endpoints, and observation time. They do not simply negate each other, and comparing p values cannot determine which training protocol is superior.

### Recent Systematic Review: Upper-Limb Stroke Rehabilitation

The systematic review by Liang et al. was published online on 2026-04-15 and appeared in the November issue of the same year; the search ran through September 2025. It included randomized controlled trials of BCI-FES reporting FMA-UE and used a random-effects meta-analysis. Its abstract reports:

| Metric | Result |
| --- | --- |
| Included randomized controlled trials | 12 |
| Total sample size | 619 |
| FMA-UE pooled mean difference (MD) | 5.82 points |
| 95% confidence interval | 3.04–8.59 points |
| Between-study heterogeneity I² | 39% |
| GRADE certainty of evidence | Moderate |

(Liang et al., 2026, Clin EEG Neurosci)

This result supports an average motor-scale benefit of BCI-FES relative to controls in the included trials, but does not mean every patient improves by 5.82 points, nor that 5.82 points translates into a long-term independence gain in daily life. Different controls, disease stages, and stimulation and training configurations all affect interpretation. Parameter subgroup analyses in the review are exploratory under limited evidence and insufficient to establish an optimal stimulation frequency or universal clinical dose.

This round verified only the review abstract and publication information, and did not check the risk of bias, effect-size extraction, or pooled long-term follow-up results of each included trial. The review may overlap with some studies in the table above; the review's total sample should not simply be added to individual trial samples.

## Current Maturity and Translation Conditions

Material verification date for this node: 2026-12-07. The judgments below are limited to representative sources for this round and are not a systematic review or a survey of all clinical products.

### Verified Scope

| Application level | Current evidence and boundaries |
| --- | --- |
| Assistive neuroprosthesis | Participants with severe SCI have controlled movements of their own upper limb via EEG or intracortical neural input; feasibility for complex functional tasks comes mainly from a small number of case studies. |
| Clinical rehabilitation | Randomized controlled and meta-analytic evidence exists for stroke, supporting average improvement on some motor scales, but negative trials, protocol differences, and clinical-adaptation issues remain. |
| SCI rehabilitation | Small-sample controlled pilot and single-arm studies exist; long-term unassisted functional benefit and effects across injury types still require fuller verification. |
| Home training | A 2025 telerehabilitation home study demonstrated feasibility of short-term training with caregiver and remote-team support. |
| Long-term independent assistive use | This round obtained insufficient evidence to confirm reliability of long-term unattended donning, initiation, maintenance, and daily-life use of BCI-FES by people with severe paralysis. |

Short-term home rehabilitation and long-term daily neuroprosthesis use are not the same application. Feasibility of home training cannot be interpreted directly as maturity of round-the-clock assisted grasping.

### Regulatory and Clinical Implementation Boundaries

The U.S. Food and Drug Administration (FDA) issued guidance in 2021 on non-clinical testing and clinical considerations for implanted BCIs in patients with paralysis or amputation, providing trial-design recommendations for investigational medical devices. (FDA, 2021, Implanted BCI Guidance)

That guidance is not a disease-specific treatment guideline for BCI-FES, and does not indicate that a specific neural interface, stimulator, or combined system has received marketing authorization. Compliance status of existing conventional FES devices cannot automatically extend to a newly added neural-decoding control chain.

This round did not verify item by item the marketing authorization, indications, or reimbursement policies of specific combined products in different countries or regions, so no definitive judgment is made about current commercial availability.

### Recommended Translation Evaluation Conditions

The following are implementation-check suggestions organized around functional goals, not a uniform clinical operating procedure or established entry thresholds.

1. Design device-assisted or recovery-oriented trials separately according to patient goals, assessing incremental value compared with conventional rehabilitation, conventional FES, and residual motor control.
2. Where applicable, verify neural input, peripheral neuromuscular response, joint status, stimulation tolerance, and required mechanical support.
3. Record all neural triggers, missed detections, false triggers, and manually supplemented triggers, avoiding analysis of successful movements only.
4. In rehabilitation studies, control disease stage, baseline severity, training dose, and concurrent therapies, using appropriate controls, blinded outcome assessment, and sustained follow-up where possible.
5. Include system setup, caregiver support, cross-day stability, failed sessions, and maintenance costs in overall use evaluation.
6. Conduct independent risk, usability, and functional validation for home or long-term use, retaining stop and backup assistance pathways.

## Safety, Ethics, and Practical Limits

### Reported Safety Information

In Jovanovic et al.'s 5-person single-arm SCI rehabilitation study, no adverse events were reported across 149 training sessions, with one session affected by a technical problem. This observation has limited scope and cannot support a judgment that different patients, stimulation configurations, or long-term use are all safe. (Jovanovic et al., 2021, Spinal Cord Ser Cases)

The abstract of Liang et al.'s 2026 review states that included studies reported no serious adverse events. This round did not fully verify adverse-event definitions, reporting completeness, observation duration, and distribution of mild events across trials, so non-reporting of serious events cannot be interpreted as zero risk. (Liang et al., 2026, Clin EEG Neurosci)

### Main Potential Risks and Limitations

The risks in the table below are risk-check items identified from device mechanisms and do not mean that all harms listed were reported in the trials above.

| Risk or limitation | What needs attention |
| --- | --- |
| Stimulation and skin tolerance | Surface stimulation can cause discomfort or skin problems; people with impaired sensation may have difficulty detecting abnormalities at the stimulation site in time. Evaluation by professionals is required. |
| Muscle fatigue | Repeated evoked contractions can change movement strength, stability, and completion capacity, and must be distinguished from brain-control recognition failure. |
| Joint and object-manipulation risks | Unintended muscle contraction, abnormal joint loading, grasp failure, and object dropping should all be included in task risk assessment. |
| Neural-input failure | Missed detections, false triggers, signal drift, and stimulation-related electrophysiological artifacts can affect interaction; reliability of detection and execution stages should be verified. |
| Implant and long-term interface management | Intracortical arrays and percutaneous stimulation electrodes involve additional medical procedures, interface management, and long-term support risks, which cannot be substituted by safety data from non-invasive EEG studies. |
| Special-population risks | Patients with high SCI need consideration of individual medical risks such as autonomic dysreflexia; those with comorbidities, implanted electronic devices, or sensory impairment require professional assessment. |
| Rehabilitation burden and accessibility | Therapist support, caregiver involvement, training time, device cost, and maintenance conditions may limit practical usability. |

This round did not obtain sufficient BCI-FES-specific long-term adverse-event data or complete product instructions, so no unified contraindication list or risk incidence rates are provided. Potential risks must be confirmed in light of the applicable device, clinical population, and professional assessment.

### Recommended Safety and Ethical Requirements

- **Professional supervision:** Stimulation-electrode configuration, stimulation parameters, implantation, and handling of abnormalities should be the responsibility of qualified professionals. This node is not an operating guide for self-assembling or adjusting human electrical-stimulation devices.
- **Execution protection:** Verify stop control, false-trigger protection, movement limits, and failure handling according to the individual and the task; assess the risk of object drop upon sudden loss of grasp.
- **Autonomy and informed consent:** Explain the distinction between device-assisted movement and sustained recovery of voluntary function, the possibilities of success and failure, alternative treatments, and withdrawal arrangements.
- **Data governance:** Specify conditions for collecting, accessing, and storing neural activity, clinical scales, and home-training data, protecting patient privacy.
- **Equitable access:** Do not use a single EEG performance threshold as grounds to exclude other assistive methods, and evaluate the actual training burden on patients and caregivers.

The Organisation for Economic Co-operation and Development (OECD) recommendation on responsible innovation in neurotechnology can serve as a reference for safety, privacy, and inclusive governance; it is not a specification for electrical-stimulation parameters or a medical-device safety certification. (OECD, 2019, OECD/LEGAL/0457)

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Pfurtscheller et al., 2003, Neurosci Lett) | Pfurtscheller G, Müller GR, Pfurtscheller J, Gerner HJ, Rupp R. (2003). 'Thought'--control of functional electrical stimulation to restore hand grasp in a patient with tetraplegia. | Neuroscience Letters, 351(1), 33–36. | [DOI](https://doi.org/10.1016/S0304-3940\(03\)00947-9) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/14550907/) | Original human case study; abstract | EEG β rhythm, foot motor imagery, surface stimulation, and cylinder grasp; not a treatment-efficacy trial. |
| (Bouton et al., 2016, Nature) | Bouton CE, Shaikhouni A, Annetta NV, et al. (2016). Restoring cortical control of functional movement in a human with quadriplegia. | Nature, 533, 247–250. | [DOI](https://doi.org/10.1038/nature17435) | Original human case study; publisher abstract and related text | Intracortical recording, high-resolution neuromuscular stimulation, and wrist–hand movements; assistive performance is not described as a permanent change in neurological injury level. |
| (Osuagwu et al., 2016, J Neural Eng) | Osuagwu BCA, Wallace L, Fraser M, Vuckovic A. (2016). Rehabilitation of hand in subacute tetraplegic patients based on brain computer interface and functional electrical stimulation: a randomised pilot study. | Journal of Neural Engineering, 13(6), 065002. | [DOI](https://doi.org/10.1088/1741-2560/13/6/065002) · [Institutional archive](https://eprints.gla.ac.uk/128112/) | Controlled pilot study; abstract | Subacute SCI, two training groups, and author-reported outcomes; allocation method and effect statistics not fully verified. |
| (Ajiboye et al., 2017, Lancet) | Ajiboye AB, Willett FR, Young DR, et al. (2017). Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration. | The Lancet, 389(10081), 1821–1830. | [DOI](https://doi.org/10.1016/S0140-6736\(17\)30601-3) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/28363483/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5516547/) | Original human proof of concept; abstract and accessible full-text passages | Participant injury level, stimulation electrodes, powered support, drinking and eating tasks; direct full-text access restricted, not all safety events verified. |
| (Biasiucci et al., 2018, Nat Commun) | Biasiucci A, Leeb R, Iturrate I, et al. (2018). Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke. | Nature Communications, 9, 2421. | [DOI/full text](https://doi.org/10.1038/s41467-018-04673-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6010454/) | Human controlled study; abstract and accessible publisher result passages | 27 participants, group × time interaction, FMA-UE improvement, and follow-up; complete supplementary material and all statistics not reviewed. |
| (Milosevic et al., 2020, Biomed Eng Online) | Milosevic M, Marquez-Chin C, Masani K, et al. (2020). Why brain-controlled neuroprosthetics matter: mechanisms underlying electrical stimulation of muscles and nerves in rehabilitation. | BioMedical Engineering OnLine, 19, 81. | [DOI/full text](https://doi.org/10.1186/s12938-020-00824-w) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7641791/) | Mechanistic review; abstract and accessible main-text passages | Stimulation-induced muscle contraction, neural-feedback association, and candidate plasticity mechanisms; not an individual clinical trial or individual stimulation prescription. |
| (Jovanovic et al., 2021, Spinal Cord Ser Cases) | Jovanovic LI, Kapadia N, Zivanovic V, et al. (2021). Brain–computer interface-triggered functional electrical stimulation therapy for rehabilitation of reaching and grasping after spinal cord injury: a feasibility study. | Spinal Cord Series and Cases, 7, 24. | [DOI](https://doi.org/10.1038/s41394-020-00380-4) · [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7979732/) | Single-arm human feasibility study; abstract and relevant Introduction and Methods text | Subacute incomplete SCI, session counts, setup burden, manually supplemented triggers, and adverse events; no concurrent control. |
| (Brunner et al., 2024, J Neuroeng Rehabil) | Brunner I, Lundquist CB, et al. (2024). Brain computer interface training with motor imagery and functional electrical stimulation for patients with severe upper limb paresis after stroke: a randomized controlled pilot trial. | Journal of NeuroEngineering and Rehabilitation, 2024. | [DOI](https://doi.org/10.1186/s12984-024-01304-1) · [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10799379/) | Randomized controlled pilot study; relevant abstract, Methods, Results, and Discussion text | Severe subacute upper-limb paralysis, 40 randomized, 35 analyzed, ARAT, and negative between-group result; small sample and loss to follow-up. |
| (Mansour et al., 2025, J Neuroeng Rehabil) | Mansour S, Giles J, Nair KPS, et al. (2025). A clinical trial evaluating feasibility and acceptability of a brain-computer interface for telerehabilitation in patients with stroke. | Journal of NeuroEngineering and Rehabilitation, 22, 91. | [DOI](https://doi.org/10.1186/s12984-025-01607-x) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/40269846/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12020174/) | Single-arm telerehabilitation home feasibility study; abstract and publisher result passages | 8 enrolled, 7 completed, caregiver and remote support, scale data from 6; no control, cannot confirm relative treatment benefit. |
| (Liang et al., 2026, Clin EEG Neurosci) | Liang F, Chen X, Li B, Yang B. (2026). Brain-Computer Interface Combined with Functional Electrical Stimulation for Post-Stroke Upper Limb Motor Recovery: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]]. | Clinical EEG and Neuroscience, 57(6), 529–541; published online 2026-04-15, issue November 2026. | [DOI](https://doi.org/10.1177/15500594261441055) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41983993/) | Systematic review and meta-analysis; abstract | Search through 2025-09, 12 RCTs, 619 participants, pooled FMA-UE effect, GRADE; full texts and supplementary materials not reviewed item by item. |
| (FDA, 2021, Implanted BCI Guidance) | FDA. (2021). Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | FDA final guidance, May 2021. | [FDA official page](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Regulatory guidance document; official webpage description | Non-clinical and clinical study design for implanted BCIs; not a specific product approval or BCI-FES-specific treatment guideline. |
| (OECD, 2019, OECD/LEGAL/0457) | OECD. (2019). Recommendation of the Council on Responsible Innovation in Neurotechnology. | OECD/LEGAL/0457, adopted 2019-12-11. | [Official document](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457) | Official governance recommendation; related webpage description | Responsible innovation and neurotechnology governance; not a medical-device performance certification. |
