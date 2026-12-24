---
publish: true
type: application
title: "Sensorimotor Integration and Artificial Sensation Experiments"
description: "Taking closed-loop sensory feedback in brain-computer interfaces as the research setting, this entry introduces the induction and discrimination of artificial touch and proprioception and their use in motor tasks, and organizes functional evidence, maturity, and safety boundaries from animal and human experiments."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Sensorimotor Integration and Artificial Sensation Experiments

> **One-line introduction:** Brain–Computer Interfaces (BCI) feed task-relevant sensory information back to users to study whether artificial sensations can be perceived, discriminated, and used for motor control, and whether they can improve sensorimotor function; animal active-exploration experiments and human robotic-arm control experiments have provided direct evidence (O'Doherty et al., 2011, Nature; Flesher et al., 2021, Science).

## Quick Understanding

Motor control depends not only on motor commands but also on sensing limb position, object contact, and applied force. In tasks such as brain-controlled robotic arms, vision can provide partial state information but cannot adequately substitute for touch and proprioception. Artificial-sensation experiments study how to supplement this information and test whether feedback genuinely helps task execution (Tabot et al., 2015, Neurobiol Dis).

Artificial Sensation, as used in this entry, mainly refers to sensory experiences induced or conveyed through artificially controlled stimulation. [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]] here refers to the use of sensory information in motor planning, execution, and adjustment, not simply the simultaneous occurrence of stimulation and neural recording.

Human studies have confirmed that specific intracortical stimulation can induce tactile sensations localized to the hand; in a bidirectional BCI experiment, adding tactile feedback shortened the time for one tetraplegic participant to complete robotic-arm object manipulation. This demonstrates functional benefit under specific systems and task conditions, and does not mean comprehensive restoration of natural sensation or generally established clinical efficacy (Flesher et al., 2016, Sci Transl Med; Flesher et al., 2021, Science).

## Application Needs and Applicable Scenarios

This entry focuses on scientific research applications while also covering early human validation directly related to sensorimotor function substitution or restoration. The emphasis is on how somatosensory information enters the motor-control loop and whether such information can be used by the user.

| User or scenario | Main need | Scope supported by existing research |
| --- | --- | --- |
| Non-human primate fundamental research | Test whether artificial sensation can support active exploration and object discrimination | Two monkeys used information encoded by cortical stimulation to discriminate virtual objects (O'Doherty et al., 2011, Nature) |
| Sensory research in participants with Spinal Cord Injury (SCI) | Establish correspondence between stimulation and sensory location, type, and intensity | Human single-case studies induced hand touch and contralateral upper-limb cutaneous and proprioceptive sensations (Flesher et al., 2016, Sci Transl Med; Armenta Salas et al., 2018, eLife) |
| Brain-controlled robotic arms or virtual actuators | Obtain contact and force information to improve exploration and grasping | In specific human robotic-arm tasks, tactile feedback shortened manipulation time (Flesher et al., 2021, Science) |
| Assisted movement of the user's own hand | Provide hand sensory information while neural control drives muscle contraction | A single-case study combining neural stimulation and an assistive device reported functions such as grasping and self-feeding (Chandrasekaran et al., 2026, Nat Med) |

**Functional boundaries:**

- Functional Substitution: Using an external actuator to complete tasks that were previously difficult to perform. Improved robotic-arm task performance cannot be directly interpreted as recovery of original limb function.
- Functional Restoration: Requires further distinction between functions gained while the device is operating and functional improvements retained after assistance is stopped.
- Research use: Even when an experiment does not target clinical treatment, sensory localization, discrimination, and closed-loop behavioral performance have independent research value.

The above classification is the application-scope division of this entry. Human spinal-cord-injury studies are the main clinically relevant evidence and are not directly generalized to amputation, stroke, or other populations. Visual prostheses, auditory prostheses, ordinary motor rehabilitation training, and sensory-substitution devices not involving brain-computer interaction are not developed here.

## Scientific and Technical Foundations

### The Role of Sensory Information in Motor Control

Touch provides information about contact location, pressure, object surface properties, and slip; Proprioception provides information about the position and movement state of body parts. Both participate in reaching, grasping, and object manipulation. Individuals lacking somatic sensation may have limited fine manipulation even if some motor ability remains (Tabot et al., 2015, Neurobiol Dis).

The [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Primary Somatosensory Cortex|Primary Somatosensory Cortex]] (S1) contains multiple functional areas with somatotopic organization. Different areas respond differently to skin stimulation and limb movement information. This provides a physiological basis for selecting stimulation sites for artificial feedback, but a user's subjective sensation cannot be determined from anatomical location alone and still requires actual measurement (Tabot et al., 2015, Neurobiol Dis; Flesher et al., 2016, Sci Transl Med).

### Induction and Encoding of Artificial Sensation

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Intracortical Microstimulation (ICMS)|Intracortical Microstimulation (ICMS)]] applies electrical stimulation through electrodes implanted in the cortex and can induce some somatosensory experiences. Human studies found that stimulating different electrodes produces sensations at different locations and that changing stimulation amplitude modulates sensation intensity; a single-case study also reported two modalities, proprioception and cutaneous sensation (Flesher et al., 2016, Sci Transl Med; Armenta Salas et al., 2018, eLife).

Artificial Sensory Encoding converts states measured by external devices into usable sensory information. For example, a stimulation channel is selected based on the contact location of a robotic hand, and stimulation intensity is adjusted according to finger force. This approach has been used in human robotic-arm control research (Flesher et al., 2021, Science).

The following properties need to be evaluated separately:

| Property | Question it answers |
| --- | --- |
| Detectability | Can the user detect the stimulation? |
| Discriminability | Can the user distinguish different locations, intensities, or encoding categories? |
| Naturalness | How close is the sensory experience to natural touch or proprioception? |
| Task Relevance | Does the conveyed information correspond to the state needed for the current action? |
| Functional Utility | Does task performance improve after adding this information? |

These dimensions are an evaluation framework recommended by this entry, not a unified scale or a validated composite score. Discriminating artificial encoding does not require the sensation to be fully identical to natural experience; conversely, inducing a natural-like sensation is not sufficient to prove motor-function improvement. Animal discrimination experiments and human sensory-report experiments separately support the distinction between these two types of evidence (O'Doherty et al., 2011, Nature; Armenta Salas et al., 2018, eLife).

### Bidirectional BCI and the Sensorimotor Loop

A [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Bidirectional Brain-Computer Interface|Bidirectional BCI]] here refers to a system that both acquires brain activity for control and conveys sensory information to the user through direct brain stimulation. A representative implementation records [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Primary Motor Cortex|Primary Motor Cortex]] (M1) neural activity to control an actuator and stimulates S1 based on the actuator's state (O'Doherty et al., 2011, Nature; Flesher et al., 2021, Science).

The following flow is a textual summary of the common structure of the two studies above and does not represent the complete hardware and software configuration of any one system:

```text
Motor intention → M1 neural recording → motor decoding → actuator action
    ↑                                      ↓
    └── user uses sensory info ← S1 stimulation ← state detection and sensory encoding
```

Visual feedback can coexist with artificial somatic sensation. What the human robotic-arm study validated was the effect of adding tactile feedback on top of vision, not the ability to complete all tasks after completely removing vision (Flesher et al., 2021, Science).

Simultaneously recording neural activity and applying electrical stimulation also requires handling the Stimulation Artifact. Early animal bidirectional-interface studies used time multiplexing between recording and stimulation to reduce mutual interference (O'Doherty et al., 2011, Nature).

## Implementation and Interaction Tasks

### Existing Implementations

| Implementation | Information acquisition and feedback | Typical tasks | Evidence boundary |
| --- | --- | --- | --- |
| Direct intracortical sensory feedback | Contact or force information from an external actuator converted to S1 microstimulation | Virtual-object exploration, robotic-arm grasping and transfer | Existing animal and limited human functional validation (O'Doherty et al., 2011, Nature; Flesher et al., 2021, Science) |
| Decoding and feedback of residual somatosensory signals | Separating residual touch-related signals below conscious perception and motor intention from M1 activity for closed-loop sensory feedback | Object-contact detection, sensorimotor tasks | Depends on detectable residual signals, not equivalent to directly stimulating S1 (Ganzer et al., 2020, Cell) |
| Assisted movement of the user's own hand with cortical sensory feedback | M1 decoding drives Neuromuscular Electrical Stimulation (NMES); hand sensors drive S1 microstimulation | Grasping and object manipulation with the user's own hand | Single-case system validation combining multiple interventions; all improvement cannot be attributed to S1 stimulation alone (Chandrasekaran et al., 2026, Nat Med) |

Ordinary visual cues and indirect skin vibration feedback should not be directly equated with cortical sensory writing. They can be experimental comparison conditions or independent sensory-delivery methods. Whether something is a direct bidirectional neural interface should be judged by the actual recording and stimulation pathways, not merely by the presence of feedback in the system.

### Typical Experimental Tasks and Workflow

The following are task structures summarized from existing experiments, for understanding and evaluating research; they are not human-stimulation operating procedures.

1. **Perceptual Mapping:** Record the sensory location, category, and intensity corresponding to different stimulation channels, and judge whether perception is consistent across repeated stimulation. Human studies typically rely on participants' subjective reports; animal studies rely on controlled behavioral discrimination tasks (Flesher et al., 2016, Sci Transl Med; Armenta Salas et al., 2018, eLife).
2. **Sensory discrimination:** Have subjects distinguish objects or encoding categories based on artificial feedback, reducing the influence of other cues on judgment, e.g., choosing between virtual objects with identical visual appearance (O'Doherty et al., 2011, Nature).
3. **Closed-loop motor tasks:** Establish motor decoding and actuator control, convert contact or force states into feedback, and compare manipulation performance before and after adding feedback (Flesher et al., 2021, Science).
4. **Functional and durability evaluation:** For interventions targeting the user's own limb, distinguish the assistive effect while the device is running from sensory or motor changes retained after the intervention (Chandrasekaran et al., 2026, Nat Med).

Human experiments with direct cortical stimulation require specialized implant devices, neural recording and stimulation systems, controlled experimental environments, and corresponding human-research approval. This entry does not provide stimulation doses, implantation methods, or parameters that could be directly used in human operations.

## Application Evaluation and Actual Evidence

### Evaluation Metrics and Control Conditions

Research should report sensory, behavioral, and usage effects separately according to functional goals, rather than merging different dimensions into a single "sensory restoration rate." The following are evaluation suggestions based on the experimental designs described above, not an established field-wide standard.

| Evaluation level | Recommended metrics or conditions to report | Interpretation requirements |
| --- | --- | --- |
| Sensory induction | Detection thresholds, sensory location, intensity, type, repeat consistency | Distinguish subject reports from objective behavioral measurement |
| Sensory discrimination | Accuracy, random-guessing baseline, confusion | Control vision, sound, and other non-target cues |
| Motor tasks | Success rate, completion time, time from contact to lifting an object, grip-force error | Report whether only successful trials are counted and describe task and feedback conditions |
| System performance | Feedback latency, recording-stimulation interference, cross-session stability | Specify measurement points, device configuration, and recording conditions |
| Usage and clinically relevant effects | Training burden, assistance needs, autonomy, function after stopping the intervention, follow-up, and adverse events | Do not replace quality of life or long-term clinical outcomes with a single experimental task score |

When assessing feedback gain, it is advisable to prioritize the same participant, the same motor task, and as consistent as possible decoding and device conditions, with feedback vs. no-feedback controls; if the research goal is to test non-visual perception, corresponding visual masking or cue control should also be designed. Whether specific studies implemented these controls should be determined from their original texts.

### Representative Original Studies

#### 1. Animal active tactile exploration: O'Doherty et al., 2011

- **Subjects and configuration:** Two monkeys, using motor-cortex neural activity recording and S1 intracortical microstimulation.
- **Task:** Explore three visually identical virtual objects via a brain-controlled actuator and make choices based on different stimulation-timing codes appearing at contact.
- **Results:** Both animals were able to use artificial encoding to complete active search and target discrimination.
- **Evidence boundary:** Demonstrates that artificial sensory information can participate in closed-loop exploratory behavior; it cannot determine the naturalness of the animals' subjective experience, nor directly prove clinical efficacy in human robotic hands.

Source: (O'Doherty et al., 2011, Nature); verification scope was the original abstract and public captions of Figs. 1–4.

#### 2. Human tactile and proprioceptive induction: Flesher et al., 2016; Armenta Salas et al., 2018

Two independent human studies reported the following findings respectively and cannot be merged into a single experiment:

| Study | Actual subjects and task | Results | Limitations |
| --- | --- | --- | --- |
| Flesher, 2016 | One participant with long-standing spinal cord injury; stimulated the S1 hand representation and recorded sensory reports | Sensations localized to the hand, some experiences had natural tactile features such as pressure; stimulation amplitude modulated perceived intensity, and some sensations remained consistent over months | Single-case sensory-induction study; cannot alone prove motor-task gain (Flesher et al., 2016, Sci Transl Med) |
| Armenta Salas, 2018 | One tetraplegic participant; two sets of S1 microelectrode arrays for stimulation and sensory-report experiments | Reproducibly induced contralateral upper-limb cutaneous and proprioceptive sensations; perceived modality related to stimulation parameters | Single case; inducing movement sensation is not equivalent to having achieved continuous, precise closed-loop limb-position feedback (Armenta Salas et al., 2018, eLife) |

Verification scope: abstracts of the two original papers; the 2018 study additionally had its public captions verified.

#### 3. Use of residual sensory information: Ganzer et al., 2020

The study separated residual touch-related signals and motor intention from M1 activity and used closed-loop feedback to make tactile information usable by participants. The authors reported markedly improved object-contact detection and improvements in several sensorimotor functions (Ganzer et al., 2020, Cell).

The study supports the feasibility of using residual neural information to build sensory feedback, but its pathway differs from directly stimulating S1. This entry states results only on the basis of the publisher's abstract obtained, and does not fill in unverified specific feedback parameters, statistics, or long-term effects.

#### 4. Direct functional evidence in human robotic-arm control: Flesher et al., 2021

**Subjects and system:** One tetraplegic participant. The system recorded motor-cortex activity to control a robotic arm and converted force-related information from the robotic hand into tactile sensations induced by S1 microstimulation. The experiment compared a visual-feedback condition with a condition adding artificial tactile feedback (Flesher et al., 2021, Science).

**Task and results:** The study used tasks related to the Action Research Arm Test (ARAT) to evaluate object grasping and transfer. The following are median times for successfully completed trials from the same study:

| Metric | No ICMS tactile feedback | With ICMS tactile feedback |
| --- | ---: | ---: |
| Time to complete a trial | 20.9 s | 10.2 s |
| Grasp time from contacting to lifting the object | 13.3 s | 4.6 s |

Both comparisons reported statistical tests of Wilcoxon rank-sum test, $p < 0.0001$. Source: the paper's Table 1 and results passages related to Fig. 2 (Flesher et al., 2021, Science).

**Interpretation:** The results support the practical functional utility of tactile feedback in this participant and robotic-arm task. Statistical significance applies to the study trials and cannot be interpreted as proven overall efficacy across participants; nor can shortened completion time be extrapolated to a proportional increase in task success rate, recovery of the user's own hand function, or equivalent performance without vision.

Verification scope: original paper abstract, selected public main-text result passages, and figure captions; not all supplementary materials were obtained.

#### 5. Assisted movement of the user's own hand with sensory feedback: Chandrasekaran et al., 2026

The study reported a Double Neural Bypass (DNB) system that combined motor-cortex decoding, neuromuscular electrical stimulation, a hand-assist device, cortical sensory feedback, and other neuromodulation methods in one participant with chronic complete tetraplegia (sensory level C4, motor level C5).

The authors reported functions such as self-feeding and fine object manipulation, and observed sustained elbow-flexion function and improved wrist touch (Chandrasekaran et al., 2026, Nat Med).

The study involves both assistive function and therapeutic intervention, which should be understood separately. Because it used multiple interventions in a single case, sustained improvement cannot be attributed solely to artificial tactile feedback, nor can the case result be regarded as generally proven clinical efficacy. Verification scope was the original abstract and selected public main-text passages (including content on closed-loop grasping); supplementary materials and all follow-up data were not fully reviewed.

### Evidence Synthesis and Applicability Boundaries

The above studies support conclusions at three distinct levels: artificial somatic sensation can be induced; specific encoding can be used for behavioral discrimination; and in specific human closed-loop tasks, artificial tactile feedback can produce measurable motor-task gains.

The evidence objects of these conclusions differ, and results from animal experiments, sensory-induction studies, robotic-arm control, and multi-intervention rehabilitation studies cannot be directly merged into a unified efficacy rate. In particular, the induction of proprioception and the functional utility of proprioception in continuous motor control should still be evaluated separately.

## Current Maturity and Translation Conditions

As of 2026-12-07, the public materials verified for this entry cover non-human-primate closed-loop experiments, human sensory induction, human robotic-arm functional validation, assisted movement of the user's own hand, and long-term stimulation safety studies (O'Doherty et al., 2011, Nature; Flesher et al., 2016, Sci Transl Med; Flesher et al., 2021, Science; Chandrasekaran et al., 2026, Nat Med; Greenspon et al., 2026, Sci Transl Med).

Based on this, this entry describes the direct cortical sensory feedback technology discussed as a research application with early human functional validation and accumulating long-term evidence, without assigning a unified maturity level.

To move from laboratory functional validation to everyday assistive use, the following should be further examined:

- Whether functional benefits are repeatable across different participants, objects, and task environments.
- Long-term stability of sensory mapping and motor decoding, recalibration frequency, and device-maintenance burden.
- Users' autonomous operating time in real life, need for assistants, and training cost.
- Risks of implantation and long-term stimulation, safety under real-use conditions, and whether functional benefits are sufficient to justify the risks and burden.

The above are conditions required for translation evaluation and do not mean existing studies have satisfied them item by item. Long-term stimulation studies cannot replace long-term everyday functional validation. This entry has not verified the regulatory approval or deployment of specific commercial products and does not make judgments about product market status.

## Safety, Ethics, and Real-World Limits

### Reported Long-Term Safety Evidence

In an early feasibility clinical study formally published in 2026 (NCT01894802), Greenspon et al. reported long-term intracortical microstimulation use in five participants with spinal cord injury. Cumulative implant duration was 27 person-years, with more than 168 million cumulative stimulation pulses; the paper reported no serious adverse events and no observed direct negative impact on electrode health (Greenspon et al., 2026, Sci Transl Med).

These data are observations under specific research devices, participants, and stimulation conditions. Cumulative implant duration is not continuous stimulation duration, and cumulative pulse count cannot serve as an individual safe stimulation dose. The study also reported persistent sensory phenomena after stimulation, and the relationship between multi-electrode stimulation and this phenomenon varied among individuals (Greenspon et al., 2026, Sci Transl Med).

The study supports further long-term human application validation, but a five-person sample is insufficient to exclude rare events and cannot prove that all electrodes, stimulation configurations, or long-term home-use scenarios are safe. This entry uses data from the formally published 2026 version rather than the cumulative implant statistics of the 2025 preprint.

### Technical and Functional Limitations

- **Sensory coverage and naturalness:** Sensations induced in existing studies are not equivalent to the full range of natural somatic sensation. Sensory localization, modality, and intensity need to be measured for each user (Armenta Salas et al., 2018, eLife).
- **Recording-stimulation compatibility:** Simultaneous stimulation and recording may interfere with each other and require system-level handling; early animal studies used time multiplexing to address this (O'Doherty et al., 2011, Nature).
- **Generalization limits:** Human task results are mainly based on small numbers of participants and controlled environments and cannot be directly extrapolated to other disease populations, unattended long-term use, or complete natural sensory restoration.
- **Invasiveness and risk:** Intracortical arrays require surgical implantation. The risks of invasive procedures and long-term post-implant maintenance needs should be evaluated together with expected functional benefits (Tabot et al., 2015, Neurobiol Dis; Greenspon et al., 2026, Sci Transl Med). This entry has not verified general complication rates or safe stimulation limits applicable to all device types.

### Ethics and Real-World Use Requirements

For research involving human neural recording and stimulation, it is recommended that formal protocols and ethics reviews specify informed consent, exit and stop-stimulation mechanisms, handling of abnormal perception or device failure, neural-data access rights, long-term maintenance responsibility, and arrangements after the study ends.

These are risk-management concerns raised by this entry and do not mean any study has completed them item by item, nor are they a regulatory-compliance conclusion for a specific jurisdiction. Specific human experiments and clinical applications must follow approved research protocols and applicable norms.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (O'Doherty et al., 2011, Nature) | Joseph E. O'Doherty et al. (2011). Active tactile exploration using a brain-machine-brain interface. | Nature, 479(7372), 228–231 | [DOI](https://doi.org/10.1038/nature10489); [PubMed](https://pubmed.ncbi.nlm.nih.gov/21976021/) | Original animal study | Abstract and captions of Figs. 1–4: two monkeys, virtual-object discrimination, recording-stimulation time multiplexing; does not support human efficacy or subjective sensory properties. |
| (Tabot et al., 2015, Neurobiol Dis) | Gregg A. Tabot et al. (2015). Restoring tactile and proprioceptive sensation through a brain interface. | Neurobiology of Disease, November 2015 issue; published online 2014 | [DOI](https://doi.org/10.1016/j.nbd.2014.08.029); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4362964/) | Academic review | Read relevant main-text sections and descriptions of Figs. 1–2: somatosensory function, S1 somatotopy, sensory encoding, and translation issues; not standalone clinical efficacy evidence. |
| (Flesher et al., 2016, Sci Transl Med) | Sharlene N. Flesher et al. (2016). Intracortical microstimulation of human somatosensory cortex. | Science Translational Medicine, 8(361), 361ra141 | [DOI](https://doi.org/10.1126/scitranslmed.aaf8083); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27738096/) | Original human study | Abstract verified: sensory localization, naturalness, amplitude vs. perceived intensity, months-long stability; single case, does not prove motor-task improvement. |
| (Armenta Salas et al., 2018, eLife) | Michelle Armenta Salas et al. (2018). Proprioceptive and cutaneous sensations in humans elicited by intracortical microstimulation. | eLife, 7, e32904 | [DOI](https://doi.org/10.7554/eLife.32904); [PubMed](https://pubmed.ncbi.nlm.nih.gov/29633714/) | Original human study | Abstract and captions verified: induction of cutaneous and proprioceptive sensations, modality vs. stimulation parameters; single case, does not prove continuous motor-control benefit. |
| (Ganzer et al., 2020, Cell) | Patrick D. Ganzer et al. (2020). Restoring the Sense of Touch Using a Sensorimotor Demultiplexing Neural Interface. | Cell, 181(4), May 14 2020 issue | [DOI](https://doi.org/10.1016/j.cell.2020.03.054); [PubMed](https://pubmed.ncbi.nlm.nih.gov/32330415/) | Original human study | Publisher and PubMed abstracts verified: separation of residual sensory signals and motor intention from M1, contact detection, and sensorimotor-task improvement; full experimental parameters and statistical results not verified. |
| (Flesher et al., 2021, Science) | Sharlene N. Flesher et al. (2021). A brain-computer interface that evokes tactile sensations improves robotic arm control. | Science, 372(6544), 831–836 | [DOI](https://doi.org/10.1126/science.abd0380); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/); [PubMed](https://pubmed.ncbi.nlm.nih.gov/34016775/) | Original human study | Abstract, selected main-text passages, and results related to Table 1 and Fig. 2 verified: robotic-arm task time and grasp time; single case, supplementary materials not fully verified. |
| (Chandrasekaran et al., 2026, Nat Med) | Santosh Chandrasekaran et al. (2026). A neuroprosthesis for restoring hand movement and sensation in a person with complete tetraplegia. | Nature Medicine, 32(7), 2591–2601; published 2026-07-16 | [DOI](https://doi.org/10.1038/s41591-026-04498-0); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42463883/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375563/) | Original human study | Abstract and selected public main-text passages verified: DNB system, user-hand manipulation, and sustained sensorimotor improvement; multi-intervention single case, cannot be independently attributed to ICMS; follow-up details not fully verified. |
| (Greenspon et al., 2026, Sci Transl Med) | Charles M. Greenspon et al. (2026). Long-term safety and efficacy of intracortical microstimulation in humans. | Science Translational Medicine, 18(858), eaec3728; published 2026-07-15 | [DOI](https://doi.org/10.1126/scitranslmed.aec3728); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42455900/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13633572/) | Original early-feasibility clinical study, formally published version | Abstract and selected main-text passages verified: five-person long-term use, cumulative implant duration, stimulation pulse count, serious adverse events, and persistent sensory phenomena; limited sample, not general safe-dose evidence. |
