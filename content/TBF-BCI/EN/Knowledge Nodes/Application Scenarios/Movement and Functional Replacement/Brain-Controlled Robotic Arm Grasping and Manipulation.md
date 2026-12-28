---
publish: true
aliases:
  - Brain-controlled robotic arm
  - BCI-controlled robotic arm
title: Brain-Controlled Robotic Arm Grasping and Manipulation
description: Using brain–computer interfaces to control external robotic arms or neuroprostheses to perform reaching, grasping, transport, and release tasks, introducing human studies, shared control, bidirectional sensory feedback, functional evaluation, and translational limitations.
created: 2026-12-19T06:26:15.644Z
---

# Brain-Controlled Robotic Arm Grasping and Manipulation

> **One-sentence introduction:** Brain-controlled robotic arm grasping and manipulation is an application that uses a brain–computer interface (BCI) to convert task-related neural activity into control commands for an external robotic arm or neuroprosthesis, helping users such as people with severe motor impairment to reach for, grasp, transport, and release objects. (Hochberg et al., 2012, Nature; Collinger et al., 2013, Lancet)

## Quick Understanding

When a user cannot perform object-retrieval tasks with their own upper limb, they can try to drive a robotic arm with movement-related brain activity, or use EEG to select a target and have the robot complete part of the action. Experiments exist in which a person with tetraplegia used an intracortical BCI to grasp objects and drink coffee, as well as studies in which healthy participants used scalp EEG to complete pick-and-place tasks in a constrained three-dimensional space. (Hochberg et al., 2012, Nature; Meng et al., 2016, Sci Rep)

Understanding this application requires distinguishing three levels:

- **Neural control:** Whether the user can generate decodable signals and make the robotic arm move toward the intended target or change hand state.
- **Physical task:** Whether the robotic arm truly grasps the correct object securely and moves it to the desired location.
- **Daily function:** Whether the user can continuously use the device in real life with acceptable preparation time, assistance needs, and risk level.

The first two levels have direct human experimental evidence, but it cannot be concluded from them that the third level has been generally achieved. Shared control lets the robot take over part of the localization and grasping actions; a bidirectional BCI can convert information about the robot's contact with an object into an artificial tactile sensation the user can perceive. The two solve different problems and may both improve object manipulation, but neither means that all actions are controlled independently by neural signals. (Downey et al., 2016, J Neuroeng Rehabil; Flesher et al., 2021, Science)

## Application Needs and Applicable Scenarios

### Target Population and Functional Positioning

| User group | Main needs | Verified direct evidence and boundaries |
| --- | --- | --- |
| People with tetraplegia after brainstem stroke | Operate external devices when unable to move the upper limbs voluntarily, to perform tasks such as retrieving objects | Two participants with tetraplegia after brainstem stroke and unable to speak completed intracortical BCI robotic-arm control experiments, one of whom completed a coffee-drinking task. (Hochberg et al., 2012, Nature) |
| People with tetraplegia from other etiologies, including cervical spinal cord injury | Gain alternative upper-limb motor ability and reduce dependence on others for some pick-and-place tasks | Human studies of multi-dimensional neuroprosthetic control, shared control, and artificial tactile feedback exist; equal applicability across all etiologies and injury levels cannot be inferred. (Collinger et al., 2013, Lancet; Downey et al., 2016, J Neuroeng Rehabil; Flesher et al., 2021, Science) |
| Other populations with motor impairment | Explore device interaction that does not rely on conventional hand manipulation | An EEG-plus-AI-assisted pick-and-place study included one participant with complete T5 spinal cord injury and paraplegia; this subject cannot serve as equivalent evidence for people with severe upper-limb paralysis. (Lee et al., 2025, Nat Mach Intell) |
| Healthy participants | Validate control paradigms, learning processes, and robot-assistance methods | Studies of scalp EEG control of robotic-arm pick-and-place, transport, and repeated training sessions exist; they are not equivalent to the same performance in the target patients. (Meng et al., 2016, Sci Rep; Lee et al., 2025, Nat Mach Intell) |

This node mainly discusses **functional replacement or assistance**: the robotic arm performs object manipulation originally done by the human upper limb. Successfully driving an external robotic arm does not prove that the user's own joint movement, muscle strength, or sensation has recovered.

For applications centered on functional electrical stimulation of one's own limbs, exoskeleton-assisted training, or stroke rehabilitation, neuromuscular functional recovery and sustained rehabilitation outcomes should be evaluated separately. A 2026 study of a tactile-encoded BCI driving an additional robotic arm belongs to the direction of functional augmentation, and its validation in healthy participants cannot directly serve as evidence of assisted grasping efficacy in people with severe paralysis. (Jia et al., 2026, Nat Commun)

### Main Tasks and Application Boundaries

| Task | Functional goal and reported examples |
| --- | --- |
| Reaching | Control the robotic arm's end effector toward a spatial target; target contact does not mean the object has been securely grasped. (Hochberg et al., 2012, Nature) |
| Grasping | Adjust hand opening/closing or posture so the object can be stably lifted. (Hochberg et al., 2012, Nature; Wodlinger et al., 2015, J Neural Eng) |
| Pick-and-place | Grasp a specified object, move it to a specified location, and release it, such as block transport or table-to-shelf transfer. (Meng et al., 2016, Sci Rep; Lee et al., 2025, Nat Mach Intell) |
| Activities related to daily living | Use the robotic arm to bring a drink to the mouth, or perform object transfer related to upper-limb function tests. (Hochberg et al., 2012, Nature; Flesher et al., 2021, Science) |

This node focuses on the interaction between real objects and the external actuator. Studies that only control a screen cursor, a virtual robotic arm, or classify gestures alone can provide technical foundations but cannot be directly counted as evidence of physical pick-and-place tasks. Brain-controlled environmental devices, wheelchair navigation, limb rehabilitation, and remote operation of industrial robots are not the main evidence objects of this node.

## Scientific and Technical Foundations

### Movement-Related Neural Activity and Its Decoding

Intracortical BCI studies show that even when severe central nervous system injury prevents voluntary limb movement, some participants' motor cortex can still generate neural activity related to intended movement that can drive external devices. Hochberg et al. recorded neural activity with microelectrode arrays implanted in the hand motor cortex area, achieving three-dimensional reaching and grasping control. This supports the feasibility of bypassing damaged motor output pathways, but does not indicate that all people with paralysis retain the same decodable signals. (Hochberg et al., 2012, Nature)

Non-invasive electroencephalography (EEG) can use changes in sensorimotor rhythm (SMR) accompanying motor imagery (MI) to generate control variables. For example, Meng et al. mapped the power of the μ rhythm corresponding to specific motor imagery to robotic-arm speed, and split the grasping task into low-dimensional control stages to reduce the number of control dimensions decoded simultaneously. (Meng et al., 2016, Sci Rep)

The two routes measure different signals: the former records intracortical neural activity, while the latter records population electrical activity from the scalp. The decoder estimates task-related control variables from calibration data; it does not directly read unrestricted thoughts or complete motor plans.

### Control Dimensions and Robotic-Arm Movement

Robotic-arm control can involve end-effector position or velocity, spatial posture, and hand grasp state. **The number of decoded dimensions is not equal to the number of physical joints of the robot**: the robot can use kinematic solutions to convert end-effector control targets into joint commands, and multiple mechanical joints can respond jointly to one grasping variable through preset coordinated actions.

| Reported control configuration | Meaning and limitations |
| --- | --- |
| Three-dimensional reaching and grasping state | Three spatial translation dimensions and grasping-related state can be jointly used for real robotic-arm operation; the coffee-drinking task additionally used a constrained plane and action-stage logic. (Hochberg et al., 2012, Nature) |
| Seven-dimensional continuous control | Three-dimensional translation, three-dimensional posture, and one-dimensional grasping; enables more hand-orientation tasks than reaching alone. (Collinger et al., 2013, Lancet) |
| Ten-dimensional control | Extends hand-shape control on the basis of the earlier seven-dimensional scheme, supported by a single-person study; cannot be interpreted as ten finger joints each being independently controllable. (Wodlinger et al., 2015, J Neural Eng) |
| Staged low-dimensional control | Combines two-dimensional positioning with subsequent one-dimensional approach stages, enabling tasks in a constrained three-dimensional space, but not simultaneous continuous control of all three spatial dimensions. (Meng et al., 2016, Sci Rep) |

When comparing systems, one should report the dimensions directly controlled by neural signals, the dimensions controllable simultaneously, the degrees of freedom completed automatically by the robot, and how control modes are switched. The fact that a physical robotic arm can reach into three-dimensional space is insufficient to prove that the decoder provides full three-dimensional or high-dimensional continuous control.

### Feedback and the Sensorimotor Closed Loop

Visual feedback allows the user to observe the robotic arm's position, orientation, and interaction with objects, and adjust subsequent commands accordingly. However, hand contact state and grip information cannot necessarily be judged promptly and accurately through vision.

Flesher et al. constructed a bidirectional BCI: motor cortex recordings controlled the robotic arm, sensors on the robotic hand collected contact and grip-related information, and intracortical microstimulation (ICMS) in the somatosensory cortex then evoked hand-related tactile experiences. In that participant, adding tactile feedback mainly reduced the time required to complete a grasp after object contact. (Flesher et al., 2021, Science)

This kind of feedback provides artificial touch under specific stimulation conditions, not full restoration of natural touch, pain, temperature, or proprioception. Whether tactile evoked feedback can remain stable long-term and cover enough sensory locations and types still requires separate evaluation.

### Shared Control and Task Constraints

Shared control reduces the user's burden of continuous fine motor control through robot sensing and action planning. Intracortical BCIs have been used to assist grasping-pose alignment based on visually identified object locations; a recent EEG implementation assisted pick-and-place actions using computer vision. (Downey et al., 2016, J Neuroeng Rehabil; Lee et al., 2025, Nat Mach Intell)

Therefore, a successful pick-and-place may result from more effective neural decoding, or from robot assistance, a preset workspace, and task simplification. Evaluation should distinguish the brain-control contribution from the robot's autonomous contribution, avoiding treating the whole system's task success rate as neural decoding accuracy.

## Implementation Approaches and Interaction Tasks

### Representative Implementations

| Implementation approach | Neural input and task division | Conditions of use and evidence boundary |
| --- | --- | --- |
| Intracortical continuous control | Implanted microelectrode arrays record neural activity and decode robotic-arm end-effector motion, hand posture, or grasping variables | Requires neurosurgical implantation, signal calibration, a dedicated robotic arm, and experimental support; human multi-dimensional control validation exists. (Hochberg et al., 2012, Nature; Collinger et al., 2013, Lancet) |
| EEG staged control | Motor imagery modulates sensorimotor rhythms, first localizing in a plane, then approaching and assisted grasping | No brain implantation required, but needs EEG setup, user training, and a constrained workspace. (Meng et al., 2016, Sci Rep) |
| Vision-assisted shared control | The user provides movement- or task-related control variables, and the robot uses environmental vision to assist alignment, grasping, or release | Degree of assistance depends on system design; validated separately in implanted BCI and EEG BCI studies. (Downey et al., 2016, J Neuroeng Rehabil; Lee et al., 2025, Nat Mach Intell) |
| Bidirectional sensory feedback | Movement-related neural activity drives the robotic arm, and hand-sensor information is converted into somatosensory cortex stimulation | Requires an additional stimulation interface and sensory mapping; a single-person controlled study supports time benefits in specific tasks. (Flesher et al., 2021, Science) |

The above approaches can be combined; they are not mutually exclusive technical categories. Control forms can also include discrete target selection, continuous velocity control, state switching, and automated action sequences; this node does not rank specific algorithms or hardware by performance.

### Typical Task Workflow

The following is a functional summary of reported human study workflows and does not represent a unified clinical operating procedure. (Hochberg et al., 2012, Nature; Meng et al., 2016, Sci Rep; Lee et al., 2025, Nat Mach Intell)

1. **Preparation and check:** Connect the EEG or implanted recording interface, and check signals, robot workspace, target objects, and feedback devices.
2. **Calibration and training:** Perform prescribed motor imagery, attempted movement, or other specified neural-control tasks according to cues, to establish or adjust the control mapping.
3. **Selection and reaching:** Identify the target object and bring the end effector near the target via continuous commands or shared control.
4. **Alignment and grasping:** Adjust robotic-hand orientation and opening/closing, with automatic control completing part of the grasp where the system allows.
5. **Transport and release:** Move the object to the specified location and perform release or return actions.
6. **Feedback and anomaly handling:** Revise control based on visual, sensor, or artificial tactile feedback; stop or retry when grasp failure, collision risk, or signal anomaly occurs.

### Degree of Autonomous Control

Several automatic actions may lie between reaching the target and a complete pick-and-place. In the coffee-drinking experiment of Hochberg et al., the user controlled movement in a constrained plane, the decoded grasping state triggered action-stage-related movements, and stable grip of the robotic hand was achieved by automatic joint impedance control; experimenters monitored alongside and terminated failed trials when the bottle might be knocked over. (Hochberg et al., 2012, Nature)

In the EEG experiment of Lee et al., the conventional condition used dwell time to select pick-and-place commands, while the assisted condition used computer vision and decoded position to execute pick-and-place. This controlled comparison was of the overall interaction configuration, not of the neural classifier alone. (Lee et al., 2025, Nat Mach Intell)

Actual evaluation should record who selects the target, when the robot intervenes, whether the user can cancel assistance, and how erroneous targets are corrected. Studies that do not report this information should not be described as fully autonomous, unassisted brain-controlled operation.

## Application Evaluation and Real Evidence

### Evaluation Metrics and Definitions

The following table is an evaluation framework recommended for this application, not an industry standard with established uniform thresholds; data from specific papers must retain their original definitions.

| Evaluation dimension | Metrics and interpretation |
| --- | --- |
| Neural control | Online decoding performance, control dimensions, command latency, and unintended initiation; offline classification accuracy cannot substitute for real-time physical task performance. |
| Reaching and grasping | Proportion of trials reaching the target, proportion of successful grasps after contact, proportion of grasps across all trials; the three may have different denominators. |
| Complete task | Success proportion of grasping the correct object, moving and releasing it to the target location; report rules for handling timeouts, drops, wrong grasps, retries, and manual termination. |
| Operational efficiency | Time to complete successful tasks, object transfers per unit time, time spent in reaching and grasping phases; failure rates should be presented together with successful-trial times. |
| Movement quality | Trajectory efficiency, end-effector position error, contact stability, grip force, and collisions; interpreted according to specific sensors and task definitions. |
| Functional assessment | Applicable object-manipulation tasks from the Action Research Arm Test (ARAT) may be used; if modified, report the items, maximum total score, and scoring rules. |
| User experience | Subjective difficulty, fatigue, sense of control, training and calibration time, degree of assistance, and willingness to continue using. |
| Daily function | Cross-day availability, frequency of daily-task completion, actual caregiver assistance time, system uptime, and maintenance needs. |

For the denominator difference between all trials and post-contact grasping see Table 1 of Hochberg et al.; for assisted grasping success rate and subjective difficulty see Table 2 of Downey et al.; for modified ARAT scoring and successful-trial times see Table 1 and Figure 2 of Flesher et al. (Hochberg et al., 2012, Nature; Downey et al., 2016, J Neuroeng Rehabil; Flesher et al., 2021, Science)

### Representative Human Studies

| Study | Subjects, task, and system | Verified results | Evidence boundary |
| --- | --- | --- | --- |
| (Hochberg et al., 2012, Nature) | 2 people with tetraplegia after brainstem stroke; 96-channel intracortical array, real robotic arm three-dimensional reaching and grasping. | Counting all trials, S3's grasp success rates using the DLR and DEKA arms were 21.3% and 46.2%, respectively; T2 using DEKA was 62.2%. | Different participants and robotic-arm conditions are not directly rankable; touching an object is not the same as a successful grasp. |
| (Collinger et al., 2013, Lancet) | 1 person with tetraplegia; implanted BCI, anthropomorphic neuroprosthesis, 13 weeks of training. | Achieved seven-dimensional control; mean success rate on the target-reaching task was 91.6% (SD 4.4%). | Abstract-level verification; 91.6% is the target-reaching metric of that study, not the success rate of all daily pick-and-place tasks. |
| (Wodlinger et al., 2015, J Neural Eng) | Continuation of the earlier single-person seven-dimensional control study, extending control dimensions such as hand shape. | Ten-dimensional control task performance was above chance level. | Abstract-level verification; not a new independent subject sample, and not used to judge long-term home-use outcomes. |
| (Downey et al., 2016, J Neuroeng Rehabil) | 2 people with tetraplegia participated in intracortical BCI and vision-assisted robotics; of these, S2 completed assisted/unassisted comparisons of multiple target-object selection and grasping tasks. | S2's multi-object task success rate rose from 46% unassisted to 92% assisted; median successful-trial time fell from 26.3 s to 8.3 s. | Table 2 data belong to S2, not a combined average of the two; assistance included functions such as robot alignment. |
| (Meng et al., 2016, Sci Rep) | 13 healthy participants, 8–15 training and testing sessions; EEG motor imagery, real robotic arm, and staged control. | Completed grasping and transport tasks in a constrained three-dimensional space; experiments spanned 2–3 months, with complex tasks taking about 20–60 s depending on task and individual. | Not simultaneous continuous three-dimensional free control; participants were not severely upper-limb impaired, so this cannot be viewed as clinical benefit. |
| (Flesher et al., 2021, Science) | 1 person with tetraplegia, intracortical bidirectional BCI; compared vision plus ICMS touch versus vision-only feedback, using a modified ARAT and object-transfer task. | Median time for successful ARAT trials fell from 20.9 s to 10.2 s; the grasping phase fell from 13.3 s to 4.6 s. | Within-person comparison; cannot assume all users achieve the same benefit, nor that natural hand function recovered. |
| (Lee et al., 2025, Nat Mach Intell) | 3 healthy participants and 1 participant with complete T5 SCI paraplegia; EEG with computer-vision AI-assisted pick-and-place, comparing dwell selection and assisted conditions. | In paired pick-and-place tasks, all four improved their success proportion with assistance; paraplegic participant S2 completed no successful trials unassisted, completed successful trials with assistance, and performed a four-block sequence pick-and-place. | S2 was not tetraplegic; the sequence task excluded some trials failing due to gripper drops or poor calibration, so the analysis result cannot be treated as an unconditional end-to-end success rate. |

These studies differ in task difficulty, sample, assistance method, and endpoints; success rates or times should not be directly ranked as technical superiority. The Collinger and Wodlinger studies have a clear participant-continuation relationship; this node does not treat different papers on the same participant as independent clinical samples.

### Daily-Living-Related Action: Drinking Coffee

In the coffee-drinking experiment of S3 reported by Hochberg et al., the participant could still use the recorded signal for control more than five years after implantation. After about 14 minutes of task familiarization and system adjustment, 4 of the next 6 attempts completed the sequence of grasping the bottle, bringing it to the mouth, drinking through a straw, and placing it back on the table. The other 2 were terminated because of poor alignment and the possibility of pushing the bottle off the table. See Figure 2 and adjacent text. (Hochberg et al., 2012, Nature)

This is direct feasibility evidence combining a real object with a daily action. Its constrained workspace, automatic grasping, monitoring, and failed-trial conditions must be retained together; a drinking task in a single experiment cannot prove that long-term unassisted eating or drinking has reached a safe and reliable level.

### Controlled Evidence for Artificial Tactile Feedback

Flesher et al. set up conditions with and without ICMS tactile feedback in the same participant. The modified ARAT used 9 objects, each attempted 3 times per session, with a maximum score of 27; four experimental sessions were conducted under each feedback condition. Original Table 1 shows:

| Metric | No ICMS | With ICMS |
| --- | --- | --- |
| Median ARAT score per session (max 27) | 17 | 21 |
| Median number of ARAT trials completed per session (max 27) | 21 | 20 |
| Median time of pooled successful trials | 20.9 s | 10.2 s |
| Median time of grasping phase | 13.3 s | 4.6 s |

The data show improved speed and scale performance, but cannot be simply stated as an across-the-board increase in the number of successful trials. Comparison of successful-trial times should be read together with task completion; the study had only one subject, so a population-level independent sample size cannot be derived from the number of trials. See Table 1 and Figure 2. (Flesher et al., 2021, Science)

## Current Maturity and Translation Conditions

### Verified Scope

The search and verification date for this node is 2026-12-07. The following scope is limited to the representative sources verified in this round, and is not a systematic review, a full survey of regulatory databases, or a product list.

- **Laboratory physical tasks:** Both invasive and non-invasive BCIs have human evidence of real robotic-arm object manipulation, but the autonomy, task scope, and target populations of different control schemes vary. (Hochberg et al., 2012, Nature; Meng et al., 2016, Sci Rep)
- **Target-population validation:** Experiments of multi-dimensional manipulation, vision-based shared control, and artificial tactile feedback in people with tetraplegia support the feasibility of functional replacement under specific configurations. (Collinger et al., 2013, Lancet; Downey et al., 2016, J Neuroeng Rehabil; Flesher et al., 2021, Science)
- **Recent methodological progress:** A 2025 EEG-and-AI shared-autonomy study supports the feasibility of robot-assisted pick-and-place; a 2026 study combining tactile-evoked P300 with control of an additional robotic arm concerns motor augmentation in healthy people, and the two cannot substitute for each other's population and application evidence. (Lee et al., 2025, Nat Mach Intell; Jia et al., 2026, Nat Commun)
- **Long-term use evidence:** Usable signals more than five years after implantation and training spanning months do not mean the robotic arm has been used independently at home for years on end. This round did not obtain sufficient direct evidence to confirm long-term home pick-and-place reliability, reduced caregiving burden, and sustained quality-of-life improvement. (Hochberg et al., 2012, Nature; Meng et al., 2016, Sci Rep)

### Clinical Research and Regulatory Boundaries

The study by Hochberg et al. was human research within the U.S. BrainGate2 trial. The interim safety report of the BrainGate neural interface system documented a multicenter, open-label, non-randomized feasibility study in the United States (registration NCT00912041), but that report is not commercial marketing authorization or grasping-efficacy evidence for any particular robotic arm. (Rubin et al., 2023, Neurology)

This round did not verify one by one the latest marketing authorization and indications of specific products in various countries or regions, so no definitive judgment is made about commercial availability, routine clinical availability, or approved status.

### Recommended Translation Verification Conditions

The following are engineering and clinical evaluation requirements summarized from study designs and real task boundaries, not yet unified access standards:

1. **User adaptation:** Compare available control modalities such as residual limb, eye movement, speech, and switches; confirm whether the incremental benefit of BCI justifies the additional burden.
2. **Long-term stability:** Evaluate cross-day decoding, recalibration, signal failure, device setup, and training burden, rather than recording only successful sessions.
3. **Object and environment generalization:** Use everyday items of different sizes, materials, weights, and placements, and record occlusion, misrecognition, drops, and failure recovery.
4. **Autonomy and safety:** Clarify the allocation of control authority between user and robot, and verify stopping, undo, speed limits, collision, and grip-force protection.
5. **Real functional benefit:** Record use frequency, task independence, assistance time, maintenance needs, and quality of life in the target population and real environments, and compare with existing assistive methods suitable for the user.

These requirements relate directly to alignment failures, shared-control contributions, and sensory-feedback limitations in existing studies. (Hochberg et al., 2012, Nature; Downey et al., 2016, J Neuroeng Rehabil; Flesher et al., 2021, Science; Lee et al., 2025, Nat Mach Intell)

## Safety, Ethics, and Real-World Limitations

### Reported Safety Information

The interim report of the BrainGate feasibility study covered 14 adults implanted with devices from 2004 to 2021, with a cumulative safety observation experience of 12,203 days; a total of 68 device-related adverse events were recorded, of which 6 were device-related serious adverse events. Skin irritation around the percutaneous connection base was the most common device-related adverse event. The report found no case requiring device removal due to a safety event, no intracranial infection, and no death or worsening permanent disability related to the study device. (Rubin et al., 2023, Neurology)

That report concerned a feasibility study of a specific implanted neural interface, whose primary endpoints have specific definitions and observation periods; it cannot be directly converted into a risk estimate for all implanted BCIs, nor can it prove mechanical safety when a robot contacts the human body.

### Main Limitations and Potential Risks

| Risk or limitation | Basis and interpretation boundary |
| --- | --- |
| Neural interface and surgical risks | Implanted devices involve surgery and long-term interface management; device-related adverse events have been reported. (Rubin et al., 2023, Neurology) |
| Decoding stability and calibration | Neural recording quality and movement context may affect control performance, especially fine alignment near objects. (Downey et al., 2016, J Neuroeng Rehabil) |
| Mechanical execution errors | Experiments have terminated trials due to poor robotic-hand alignment; collision, pinching, and dropping heavy objects are potential hazards requiring separate verification and cannot be called harms reported in the studies above. (Hochberg et al., 2012, Nature) |
| Robot automation errors | Object recognition, automatic grasping, and calibration may fail; a pick-and-place sequence study explicitly excluded some trials related to gripper drops or incorrect placement. (Lee et al., 2025, Nat Mach Intell) |
| Non-invasive use burden | EEG operation requires training and signal preparation, and complex tasks may take a long time; performance in a healthy sample cannot represent people with severe motor impairment. (Meng et al., 2016, Sci Rep) |
| Incomplete sensory feedback | Artificial touch can provide specific contact information but is not equivalent to complete natural sensation; this result cannot be used to infer that the robot can safely contact all objects or body parts. (Flesher et al., 2021, Science) |

This round did not obtain sufficient direct quantitative data on long-term maintenance costs, overall caregiver burden, and economic accessibility for different users, so no unified estimate is given.

### Recommended Safety and Ethical Requirements

The following are risk-management and ethics-check recommendations, not claims that the cited prototypes have all implemented them or passed certification:

- **Mechanical safety:** Set workspace, speed and force constraints, collision protection, and independent emergency stop according to the task; tasks near the face, body, hot liquids, or sharp objects should undergo separate safety verification.
- **Failure handling:** Define a clear safe state for signal loss, low decoding confidence, communication anomaly, or robot sensing failure; consider whether suddenly releasing an object itself creates risk.
- **User autonomy:** Provide clear feedback on the scope of shared-control involvement, target selection, cancellation, and error correction, avoiding automatic equivalence of robot-inferred intent with user authorization.
- **Informed consent and ongoing support:** Explain surgery, stimulation, long-term maintenance, study withdrawal, and device failure; a single functional demonstration cannot replace risk-benefit assessment.
- **Neural data and environmental privacy:** Specify the purpose, permissions, and retention arrangements for recording neural signals, video, and operation logs, with particular attention to third-party information that home visual sensing may involve.
- **Equitable access:** Respect users' choice of different assistive technologies and assess whether training, maintenance, and professional support are sustainable.

The OECD Recommendation on Responsible Innovation in Neurotechnology provides a governance basis for safety assessment, protection of personal brain data, and inclusiveness, but does not constitute specific performance thresholds for robotic arms or medical-device safety certification. (OECD, 2019, OECD/LEGAL/0457)

## References

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Hochberg et al., 2012, Nature) | Hochberg LR, Bacher D, Jarosiewicz B, et al. (2012). Reach and grasp by people with tetraplegia using a neurally controlled robotic arm. | Nature, 485, 372–375. | [DOI](https://doi.org/10.1038/nature11076) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3640850/) | Original human study; relevant sections of author-manuscript full text | Participants, Table 1, Figure 2, and text; three-dimensional reaching, grasping, coffee drinking, assistance, and failure conditions. |
| (Collinger et al., 2013, Lancet) | Collinger JL, Wodlinger B, Downey JE, et al. (2013). High-performance neuroprosthetic control by an individual with tetraplegia. | The Lancet, 381(9866), 557–564. | [DOI](https://doi.org/10.1016/S0140-6736\(12\)61816-9) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23253623/) | Original human study; abstract | 13 weeks of training, seven-dimensional control, target-reaching success rate; full-text training and statistical details not fully verified. |
| (Wodlinger et al., 2015, J Neural Eng) | Wodlinger B, Downey JE, Tyler-Kabara EC, Schwartz AB, Boninger ML, Collinger JL. (2015). Ten-dimensional anthropomorphic arm control in a human brain-machine interface: difficulties, solutions, and limitations. | Journal of Neural Engineering, 12(1), 016011; published online 2014-12-16. | [DOI](https://doi.org/10.1088/1741-2560/12/1/016011) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25514320/) | Original human study; abstract and publication information | Continues the seven-dimensional study and extends hand-shape control; not evidence of new independent subjects or long-term daily use. |
| (Downey et al., 2016, J Neuroeng Rehabil) | Downey JE, Weiss JM, Muelling K, et al. (2016). Blending of brain-machine interface and vision-guided autonomous robotics improves neuroprosthetic arm performance during grasping. | Journal of NeuroEngineering and Rehabilitation, 2016. | [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4797113/) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/26987662/) | Original human study; relevant full-text sections | Methods, Results, Table 2; shared-control experiment in 2 participants, S2 multi-object assisted/unassisted comparison. |
| (Meng et al., 2016, Sci Rep) | Meng J, Zhang S, Bekyo A, Olsoe J, Baxter B, He B. (2016). Noninvasive Electroencephalogram Based Control of a Robotic Arm for Reach and Grasp Tasks. | Scientific Reports, 6, 38565. | [DOI/full text](https://doi.org/10.1038/srep38565) | Original human study; relevant publisher full-text sections | Abstract, Results, Discussion; 13 healthy participants, staged control, and cross-month training. |
| (Flesher et al., 2021, Science) | Flesher SN, Downey JE, Weiss JM, et al. (2021). A brain-computer interface that evokes tactile sensations improves robotic arm control. | Science, 372(6544), 831–836. | [DOI](https://doi.org/10.1126/science.abd0380) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/) | Original human study; relevant sections of author-manuscript full text | Figures 1 and 2, Table 1; artificial touch, modified ARAT, within-participant with/without ICMS comparison. |
| (Rubin et al., 2023, Neurology) | Rubin DB, et al. (2023). Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology, 2023-03-14. | [DOI](https://doi.org/10.1212/WNL.0000000000201707) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Prospective feasibility-study interim safety report; abstract | Safety endpoints of a specific implanted interface, 14 participants, adverse events; not robotic-arm safety certification. |
| (Lee et al., 2025, Nat Mach Intell) | Lee JY, Lee S, Mishra A, et al. (2025). Brain–computer interface control with artificial intelligence copilots. | Nature Machine Intelligence, 2025-09-01. | [DOI](https://doi.org/10.1038/s42256-025-01090-y) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12599856/) | Original human study; relevant sections of author-manuscript full text | Figure 5, Methods tasks and participant selection; EEG, AI shared autonomy, T5 paraplegic participant, pick-and-place failure-exclusion rules. |
| (Jia et al., 2026, Nat Commun) | Jia T, Yang X, McGeady C, et al. (2026). Concurrent control of natural and robotic limbs through a tactile-encoded brain-computer interface. | Nature Communications, 17, 8229; published 2026-07-02. | [DOI/full text](https://doi.org/10.1038/s41467-026-75213-3) | Original human study; abstract and object-related text | Tactile-evoked P300, healthy participants, additional robotic-arm control; used only to distinguish motor augmentation from functional replacement. |
| (OECD, 2019, OECD/LEGAL/0457) | OECD (2019). Recommendation of the Council on Responsible Innovation in Neurotechnology. | OECD/LEGAL/0457; adopted 2019-12-11. | [Official document](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457) | Official governance recommendation; formal document | Safety, inclusiveness, and personal brain-data protection; not a robotic product technical standard. |
