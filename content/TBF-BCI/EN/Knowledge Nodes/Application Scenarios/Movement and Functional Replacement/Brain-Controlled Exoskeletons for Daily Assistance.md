---
publish: true
aliases:
  - BCI-controlled exoskeleton for daily assistance
  - Brain-controlled assistive exoskeleton
title: Brain-Controlled Exoskeletons for Daily Assistance
description: Using brain–computer interfaces to control wearable powered exoskeletons, assisting people with motor impairments to perform tasks such as grasping, upper-limb manipulation, standing and walking; introducing the division of labor between neural and robotic control, real functional evidence, conditions of use, and safety and translational limitations.
created: 2026-12-19T06:26:15.641Z
---

# Brain-Controlled Exoskeletons for Daily Assistance

> **One-sentence introduction:** Brain-controlled exoskeletons for daily assistance is an application that uses a brain–computer interface (BCI) to convert task-related neural activity into control commands for a wearable powered exoskeleton, assisting people with motor impairments to use their own limbs to perform functional tasks such as grasping, object manipulation, or locomotion. (Soekadar et al., 2016, Sci Robot; Benabid et al., 2019, Lancet Neurol)

## Quick Understanding

An exoskeleton transmits force and motion through a mechanical structure worn on the human limbs. Brain-controlled exoskeletons add neural input on this basis, allowing the user to initiate, select, or modulate assisted movements via motor imagery, attempted movement, or attention to specified stimuli. The actual movement still depends on exoskeleton actuation, the coupling between the body and the mechanical structure, and safety control.

Unlike brain-controlled external robotic arms, this application primarily assists the user's own limb movements; unlike brain-controlled functional electrical stimulation, its main mode of execution is mechanical actuation rather than using electrical stimulation to induce contraction of target muscles. Combined systems may include several modes of execution simultaneously, and their contributions should be described separately.

The focus of this node is **the actual functional assistance when the device is switched on**, including hand opening and closing, eating-related manipulation, and locomotion. Using a device to complete a movement does not mean that the same voluntary motor ability remains after the device is switched off. Studies exist in which hand exoskeletons completed real everyday tasks in people with severe motor impairment, but multi-dimensional control of four-limb exoskeletons, lower-limb gait training, and long-term unassisted outdoor mobility belong to different levels of evidence. (Soekadar et al., 2016, Sci Robot; López-Larraz et al., 2016, Front Neurosci; Benabid et al., 2019, Lancet Neurol)

## Application Needs and Applicable Scenarios

### Target Population and Functional Needs

| User group | Main needs | Verified direct evidence and boundaries |
| --- | --- | --- |
| People with cervical spinal cord injury and severe hand paralysis | Assist hand opening and closing, steady grasping of cups or utensils, and object manipulation when residual proximal upper-limb function permits | A study exists of a hybrid EEG/EOG hand exoskeleton completing eating tasks; it cannot be assumed that the same configuration applies to those with complete loss of shoulder and elbow function. (Soekadar et al., 2016, Sci Robot) |
| People with post-stroke hemiparesis | Assist the affected hand and upper limb in drinking, grasp-and-release, and bimanual tasks | Trials of a semi-autonomous whole-arm exoskeleton in chronic stroke, and feasibility studies of bimanual activity in inpatient rehabilitation, exist. (Nann et al., 2021, IEEE Syst J; Colucci et al., 2026, Stroke) |
| People with incomplete spinal cord injury (SCI) | Assist initiation of walking when some residual support and balance ability is present | Studies of brain-controlled lower-limb exoskeletons with walkers or parallel bars and therapist involvement exist, mainly serving gait rehabilitation. (López-Larraz et al., 2016, Front Neurosci) |
| People with tetraplegia due to high SCI | Explore the possibility of neural-input control of multi-limb mechanical assistance | A single-case proof of concept of an epidural cortical-EEG-controlled four-limb exoskeleton exists; it is not equivalent to independent standing and daily walking. (Benabid et al., 2019, Lancet Neurol) |
| Healthy participants | Validate control paradigms, task switching, and device navigation | Experiments of visual-evoked EEG control of a lower-limb exoskeleton and hybrid-input control of a whole-arm exoskeleton exist; they do not directly provide evidence of functional benefit in patients. (Kwak et al., 2015, J Neural Eng; Crea et al., 2018, Sci Rep) |

Whether a person is suitable depends on the specific functional need, residual muscle strength, posture and balance ability, joint range of motion, skin and skeletal condition, availability of neural signals, and visual and oculomotor function. A clinical diagnosis alone cannot determine whether a particular exoskeleton is suitable.

Actual use should consider existing assistive options, including ordinary orthoses, exoskeletons controlled by residual movement or electromyography, adapted utensils, wheelchairs, walkers, and caregiver assistance. The value of a brain-controlled solution lies in the additional usable control capability it provides, not in the technical feature of using brain signals itself.

### Functional Tasks and Body Regions

| Body region | Main tasks | Existing evidence boundary |
| --- | --- | --- |
| Fingers and hand | Grasp, hold, release, operate cups, utensils, and other objects | Real eating activities and bimanual activity training exist; it must be recorded whether shoulder and elbow motion was performed by the user or the device. (Soekadar et al., 2016, Sci Robot; Colucci et al., 2026, Stroke) |
| Whole arm | Reach, grasp, lift, bring to mouth, return, and release | Drinking-task experiments in healthy participants and chronic stroke patients exist; some trajectories were generated autonomously by the robot. (Crea et al., 2018, Sci Rep; Nann et al., 2021, IEEE Syst J) |
| Lower limb | Gait initiation, standing, sitting, and movement along constrained paths | Navigation experiments in healthy people and walking-assistance experiments in people with incomplete SCI exist; exoskeleton self-support, external walking aids, and balance ability must be distinguished. (Kwak et al., 2015, J Neural Eng; López-Larraz et al., 2016, Front Neurosci) |
| Multiple limbs | Bilateral, multi-joint movements and different limb control modes | Four-limb exoskeleton studies and directions of bimanual control research exist; completing multi-dimensional movements does not mean that all limb degrees of freedom can be controlled independently and simultaneously. (Benabid et al., 2019, Lancet Neurol; Colucci et al., 2026, Stroke) |

### Application Boundaries

This node includes studies in which neural activity actually participates in controlling a wearable mechanical actuator, including robotic hand orthoses used for daily tasks. Purely electromyographic control, eye-gaze control, pre-programmed exoskeletons, and manual remote control are not BCI implementations on their own; schemes that combine them with brain signals may be included as hybrid-interaction studies.

Exoskeleton training aimed at neurological rehabilitation has independent clinical evaluation requirements. This article addresses it only where it provides evidence of device-assisted function, control feasibility, or implementation conditions, and does not systematically expand on unassisted motor recovery after training. Brain-controlled wheelchairs, external robotic arms, upper-limb functional electrical stimulation, brain–spinal interfaces, and industrial load augmentation do not substitute for this application's evidence with their own results.

## Scientific and Technical Foundations

### Neural Activity and Interaction Paradigms

| Neural input | Control basis and function | Key prerequisites and limitations |
| --- | --- | --- |
| Scalp electroencephalography (EEG) and sensorimotor rhythm (SMR) | Use event-related desynchronization (ERD) related to motor imagery or attempted movement to identify control intent, for example triggering a grasp. | Individualized calibration is required; changes in neural signals cannot automatically be interpreted as precise joint trajectories. (Colucci et al., 2026, Stroke) |
| Movement-related cortical potential (MRCP) and ERD | Use EEG features related to movement preparation and attempted movement to judge gait initiation. | Actual standing and walking may produce motion, EMG, and other artifacts; decoding performance must be distinguished from real gait execution. (López-Larraz et al., 2016, Front Neurosci) |
| Steady-state visual evoked potential (SSVEP) | Select actions such as standing, walking, or turning based on the EEG frequency response associated with periodic visual stimuli. | This is stimulus-driven command selection, not continuous decoding of natural gait; the compatibility of visual attention with environmental observation must be assessed. (Kwak et al., 2015, J Neural Eng) |
| Epidural electrocorticography (ECoG) | Record electrical activity near the cortical surface, estimate movement-related control variables, and drive multi-joint devices. | Requires surgical implantation and a dedicated system; a single-person long-term study exists, from which applicability to all patients cannot be inferred. (Benabid et al., 2019, Lancet Neurol) |

Neural input can be used both for discrete action selection and to provide continuous control variables. In most functional tasks, neural signals do not directly specify the instantaneous torque of every motor. The degrees of freedom of neural decoding, the mechanical degrees of freedom of the robot, the degrees of freedom that can be controlled simultaneously, and the scope of automatic actions should be made explicit.

### Division of Labor Between Neural and Non-neural Inputs

A hybrid brain–computer interface (Hybrid BCI) can combine EEG with electrooculography (EOG). EOG reflects potential changes related to eye movement and is an input source distinct from EEG.

For example, in one portable hand-exoskeleton scheme, movement-related SMR-ERD is used to close the hand, and specific horizontal eye movements are used to initiate control, veto erroneous actions, or open the hand. This division of labor can reduce the control steps required of the user using EEG alone, but requires that appropriate eye-movement ability be retained. (Colucci et al., 2026, Stroke)

When evaluating a hybrid system, the recognition performance and actual function of each input should be reported separately. EOG control accuracy cannot serve as EEG decoding accuracy, and completion of a task by the whole hybrid system cannot be interpreted as fully independent brain control.

### Human–Mechanical Actuator Coupling

There is mechanical contact and movement constraint between the exoskeleton and the human body. The force generated by the device is transmitted to the user through the wearable structure; even if decoding is correct, the intended movement may not be achieved because of poor fitting position, restricted joint motion, load, or postural changes.

The following are links to be distinguished in functional design and evaluation; not all studies use the same structure:

- Neural interface: record signals, extract features, estimate intent.
- Task management: interpret the current mode, handle start, stop, and state transitions.
- Robotic control: generate target motions or trajectories, and regulate execution using sensor feedback.
- Human–machine coupling: transmit mechanical motion to the body and coordinate with the user's residual movement.
- Safety protection: monitor abnormal movement, mechanical load, and fault states, and implement validated protective measures.

Among these, actual joint movement is jointly determined by neural control, mechanical actuation, and the user's physical state. For gait tasks, action generation, body weight support, posture maintenance, dynamic balance, and fall protection must also be distinguished. These functions are not necessarily undertaken by the same device.

### Shared Control and Finite-State Interaction

Shared control allows the user to control the task goal or key actions, while the robot undertakes path planning, joint coordination, and part of the low-level control. In a whole-arm drinking task, complex motions can be broken into sub-tasks such as reaching, grasping, lifting, returning, and releasing. Studies exist that combined EEG, EOG, and visual guidance, computing robotic motion trajectories with the aid of target tracking. (Crea et al., 2018, Sci Rep)

A finite-state machine (FSM) can restrict which commands may be executed next according to the current action state. For example, different control logic can be used in the grasping and lifting phases. This helps reduce control complexity, but state errors and false triggers can still lead to unintended mechanical actions.

For daily assistance, it should be recorded whether the user can change or cancel automated actions, whether the system clearly feeds back the current control mode, and whether the mechanical device stops, holds, or continues when there is no new command. The robot's inference of the target cannot replace the user's authorization.

### Sensorimotor Closed Loop and Rehabilitation Boundaries

Users can learn the outcome of assisted movements through vision and retained somatosensation, and adjust subsequent motor behavior; this feedback is not entirely the same as the engineering feedback control inside the robot.

In rehabilitation applications, intent-related mechanical feedback can also be used for repetitive training, but the neuroplasticity and sustained motor recovery it may produce require independent controlled and follow-up evidence. This node does not use changes in neural signals, device operating time, or the number of completed assisted tasks to prove neurological recovery.

## Implementation Approaches and Interaction Tasks

### Representative Implementations

| Implementation approach | Division of labor between user and system | Applicable conditions and validation scope |
| --- | --- | --- |
| Hybrid EEG/EOG hand exoskeleton | Neural activity and eye-movement events jointly control mechanical hand movements, and the user uses available upper-limb ability to perform subsequent manipulation. | Real daily-activity validation exists; the contributions of non-neural control and residual movement should be stated. (Soekadar et al., 2016, Sci Robot; Colucci et al., 2026, Stroke) |
| Vision-guided whole-arm exoskeleton | The user issues phased commands, and the robot assists in identifying the target and coordinating reaching, grasping, and lifting. | Drinking-task experiments in healthy people and stroke patients exist; not evidence that the user independently controls all joints. (Crea et al., 2018, Sci Rep; Nann et al., 2021, IEEE Syst J) |
| EEG discrete gait initiation | The user attempts lower-limb movement, the BCI identifies the initiation intent, and the exoskeleton executes the gait. | Supervised experiments in patients with incomplete SCI exist, requiring the user to use a walker or parallel bars. (López-Larraz et al., 2016, Front Neurosci) |
| SSVEP movement-command selection | The user attends to visual stimuli corresponding to the action, and the system issues discrete movement commands. | Route-task experiments in healthy participants exist; stimulus recognition and independence of outdoor travel safety should be evaluated separately. (Kwak et al., 2015, J Neural Eng) |
| Implanted multi-limb exoskeleton | Multi-dimensional movement-related control variables are continuously decoded via epidural ECoG and connected to a four-limb exoskeleton. | A single-person laboratory proof of concept and home avatar training exist; home virtual training cannot be counted as real exoskeleton use at home. (Benabid et al., 2019, Lancet Neurol) |

### Typical Use Workflow

The following is a functional workflow summarized from research tasks, not a clinical donning, driving, or mechanical-control operating procedure.

1. **Fitting and preparation:** Determine the daily task, device size, body-support needs, and environmental constraints, with conditions assessed by professionals.
2. **Donning and calibration:** Complete EEG or implanted-interface external connection, install the exoskeleton, check body–structure fit, and establish the neural-input mapping.
3. **Task selection:** The user initiates an action or enters a specific task state through an appropriate paradigm.
4. **Mechanical assistance:** The exoskeleton executes or assists the specified action; depending on the configuration, the user, robot, or other support devices each undertake part of the movement.
5. **Feedback and correction:** Revise intent or cancel the action based on the movement outcome and state feedback; anomalies are handled by a validated independent protection mechanism.
6. **Termination and maintenance:** Check body contact areas, device state, remaining charge, and fault records, and complete safe exit and removal.

Total use time also includes installation, calibration, donning and doffing, maintenance, and assistance time. Being able to control the exoskeleton on one's own after the researcher has set up the system is not the same as being able to complete the entire use workflow independently.

### Control Allocation in Daily Tasks

The whole-arm scheme of Crea et al. controlled hand movements via motor-imagery-related EEG and controlled phases such as reaching, lifting, or returning via specific eye movements; a vision-guidance module assisted in computing trajectories. Therefore, success in drinking was the joint result of neural input, EOG input, and robotic automation. (Crea et al., 2018, Sci Rep)

Control allocation in lower-limb exoskeletons especially requires distinguishing the user's "start walking" command from the system's step-by-step postural control during walking. If a walker, parallel bars, therapist supervision, or mechanical stabilization support was used in the study, it should be reported as a constituent condition of task success and cannot be deleted from the description of the evidence.

## Application Evaluation and Real Evidence

### Recommended Evaluation Metrics

The following table is an evaluation framework for this application, not a uniform industry access threshold.

| Evaluation dimension | Recommended metrics and definitions |
| --- | --- |
| Neural control | Online correct recognition rate, false-trigger rate, miss rate, command-detection time, mode-switch reliability; state the respective denominators of neural and non-neural inputs. |
| Object manipulation | Success rates of correct grasp, stable hold, transport, and release; tasks such as drinking should record the complete action, spills, dropped objects, and manual aborts. |
| Locomotion tasks | Proportion of prescribed routes completed, walking distance, total time, turning and sit-to-stand task completion; state weight-bearing, balance, and walking-aid conditions. |
| Movement quality | Joint excursion, trajectory error, grasp stability, human–machine interaction load, and degree of mechanical assistance; distinguish actual human movement from nominal device motion. |
| Automation contribution | Number of direct user inputs, automatically completed phases, manual assistance, and error correction. |
| Function and independence | Ability to complete activities of daily living (ADL), assistance required, task types, and actual user preference; state whether the device was switched on. |
| Use burden | Donning/doffing and calibration time, training cost, fatigue, comfort, device weight, caregiver involvement, and cross-day availability. |
| Safety | Unintended actions, pinching, falls, near-miss events, skin injury, mechanical failure, and failure to stop; state exposure time, walking distance, subjects, and assistance conditions. |
| Sustained use | Real home and community use frequency, task independence, maintenance needs, reasons for withdrawal, and continued acceptance. |

Neural classification accuracy, exoskeleton action success rate, and completion rate of a whole ADL are different endpoints. Response time is also not the time to complete the action, still less the time required for the mechanical device to stop safely after a hazard appears.

### Representative Human Studies

| Study | Subjects, task, and system | Key verified results | Evidence boundary |
| --- | --- | --- | --- |
| (Kwak et al., 2015, J Neural Eng) | 11 healthy participants; SSVEP lower-limb exoskeleton control, prescribed route task. | Online accuracy 91.3 ± 5.73%, response time 3.28 ± 1.82 s, information transfer rate 32.9 ± 9.13 bit/min, route completion time 1100 ± 154.92 s. | Abstract-reported values; not evidence of independent walking in paralyzed people; classification accuracy is not treated as route success rate. |
| (Soekadar et al., 2016, Sci Robot) | 6 participants with severe hand paralysis; hybrid EEG/EOG hand exoskeleton, daily-activity setting. | Completion of functional activities such as eating and drinking with assistance was reported. | The subject description in the abstract differs from the title: the title and conclusion say quadriplegia, while the abstract sample sentence uses paraplegic. This article does not itself determine the injury level of all participants; long-term independent home use was not verified. |
| (López-Larraz et al., 2016, Front Neurosci) | 4 patients with incomplete SCI; EEG-controlled gait initiation, actual wearable lower-limb exoskeleton. | 3/4 completed at least one successful BMI experimental session; the mean performance of successful sessions in these three patients was 77.61 ± 14.72% (original definition). | One patient failed to control successfully; a walker or parallel bars and therapist support were required. This metric is not an independent walking success rate. |
| (Crea et al., 2018, Sci Rep) | 7 healthy men; EEG/EOG and vision-guided whole-arm exoskeleton, phased drinking task. | All participants were able to control the system; mean action-initiation time across input types was 2.12 ± 0.78 s. | Hybrid control, autonomous trajectories, and healthy sample; not representative of patients' actual drinking ability or long-term safety. |
| (Benabid et al., 2019, Lancet Neurol) | 1 tetraplegic participant completed an epidural wireless ECoG exoskeleton study; another participant was excluded for technical problems with the implanted device. | Multi-joint control was achieved over an approximately 24-month study period; in an eight-dimensional task of both upper limbs, reported success rates for home avatar and laboratory exoskeleton were 64.0% (SD 5.1) and 70.9% (SD 11.6), respectively. | Abstract-level verification; these values are not walking or whole-ADL success rates; the home validation executor was an avatar. |
| (Nann et al., 2021, IEEE Syst J) | 5 hemiplegic stroke patients; semi-autonomous mobile whole-arm exoskeleton, drinking and related sub-tasks. | The study reported that patients could use the hybrid EEG/EOG control system to complete daily-activity-related tasks. | Publisher abstract and institutional bibliography verified; unverified individual time and adverse-event data are not cited, and long-term unassisted use is not inferred. |
| (Colucci et al., 2026, Stroke) | 5 inpatient stroke patients; portable hybrid EEG/EOG hand exoskeleton, single one-hour session. | All were able to use the device for a set of 10 bimanual ADLs; mean EEG control accuracy in the final calibration round was 83% (SD 15.36), EOG mean 100%; preparation and calibration under 20 min. | Feasibility pilot study; accuracy came from the calibration phase, ADL performance was assessed by direct observation. No long-term controlled or independent home-use evaluation. |

Different body regions, etiologies, trial designs, degrees of automation, and operation targets make these numbers not directly rankable. In particular, one successful session, one correct command, and one complete task do not have the same denominator. Repeated testing of a single person cannot replace validation in multiple independent participants.

### Key Evidence 1: Daily Object Manipulation and Bimanual Activities

The 2016 hand-exoskeleton study included actual eating activities in functional validation, giving more direct relevance to everyday tasks than simple hand open/close tests. However, the sample terminology in that paper's abstract has the inconsistency noted above, and full text was not obtained in this round, so injury level, success proportion for each activity, donning/doffing assistance, and long-term use are not supplemented. (Soekadar et al., 2016, Sci Robot)

The portable hand-exoskeleton study published in _Stroke_ in 2026 provides further clinical-setting feasibility evidence. Of 7 screened individuals, 5 stroke patients were enrolled, 3 subacute and 2 chronic. Original Figures 1 and 2 and the Results section report:

| Item | Reported result |
| --- | --- |
| EEG control accuracy | Mean 83%, SD 15.36 percentage points |
| EOG control accuracy | Mean 100% |
| Time to initiate ERD after cue | Mean 1.65 s, SD 0.68 s |
| Time to initiate horizontal eye movement after cue | Mean 0.74 s, SD 0.11 s |
| Preparation and calibration | Under 20 min |
| Bimanual activities | All 5 were able to use the exoskeleton to perform the prescribed 10 bimanual ADLs |

The above accuracy and initiation times were measured in calibration tasks; self-paced ADL performance without preset cues was assessed by observation. The study validated only a single clinical training session and cannot determine reliability of continuous home use, the degree to which a caregiver is unnecessary, or therapeutic effect after training ends. (Colucci et al., 2026, Stroke)

### Key Evidence 2: Gait Initiation and Real Walking Conditions

The study by López-Larraz et al. differs from stationary gait robots: the exoskeleton itself does not provide independent body-weight and balance support, subjects still needed a walker or parallel bars to remain stable, and a therapist participated in the experiment. The system used movement-attempt-related features to identify gait initiation. The study explicitly reported differences in decoding ability among patients, with one failing to control the BMI correctly. (López-Larraz et al., 2016, Front Neurosci)

This supports the technical feasibility of using brain activity to trigger mechanical gait under constrained conditions, rather than proving that completely paralyzed people can walk without any support. Independent locomotion requires additional evidence on balance, start/stop, terrain adaptation, and fail-safe operation.

### Key Evidence 3: Four-Limb Exoskeletons and Long Study Duration

The proof-of-concept study conducted by Benabid et al. in 2017–2019 provides human evidence for long-term implanted recording and multi-dimensional motor control, but the home tasks in the paper used an avatar, while the physical exoskeleton tasks were performed in the laboratory. The two execution ends must be categorized separately. The reported 24 months is the overall study course and cannot be interpreted as 24 consecutive months of autonomous exoskeleton wear for outdoor travel. (Benabid et al., 2019, Lancet Neurol)

This round did not fully verify the laboratory suspension, mechanical fall-protection devices, actual walking distance, and denominators of sub-tasks in that study, so unverified walking data are not cited and no conclusion is drawn about independent balance ability.

## Current Maturity and Translation Conditions

The search and verification date for this node is 2026-12-07. The following are tiered judgments supported by the included material, not a systematic review or a full survey of global product and regulatory databases.

### Scope Supported by Current Evidence

| Validation level | Existing evidence and boundaries |
| --- | --- |
| Basic neural control and robotic execution | Experiments of brain-controlled lower-limb navigation and upper-limb manipulation in healthy people exist, supporting the engineering feasibility of specific configurations. |
| Real daily tasks in the target population | Severe hand paralysis and stroke patients have task validation for actual grasping and drinking, mainly small-sample studies. |
| Assisted training in clinical settings | Portable hand exoskeletons have clinical-setting feasibility evidence for bimanual daily-activity training; not equivalent to a routine treatment standard or long-term efficacy. |
| Lower-limb and multi-limb assistance | Human gait initiation and multi-dimensional exoskeleton control validation in SCI exist; on-site support, subject selection, and control-task restrictions must be retained. |
| Long-term independent home and community use | This round did not obtain sufficient direct evidence to determine long-term independent donning/doffing, initiation, operation, maintenance, and real-life independence benefits, especially sustained safe walking on complex terrain. |

The relevant judgments are based on the representative studies above. (Soekadar et al., 2016, Sci Robot; López-Larraz et al., 2016, Front Neurosci; Benabid et al., 2019, Lancet Neurol; Colucci et al., 2026, Stroke)

### Regulatory and Product Boundaries

The U.S. Code of Federal Regulations, 21 CFR § 890.3480, classifies powered lower-extremity exoskeletons within its definition intended for medical purposes as prescription devices under special controls for Class II. The provision addresses device safety, performance, and applicable conditions of use. This round verified the official 2025 U.S. regulatory text and the FDA product-classification catalog; it did not assess the compliance of any specific brain-controlled exoskeleton. (FDA, 2025, 21 CFR 890.3480)

Marketing authorization of a conventional exoskeleton does not mean that an added brain–computer interface, autonomous navigation software, or combined mode of use has also been approved. Research implantation permits, clinical feasibility trials, medical-device marketing, and routine service provision should also be confirmed separately. This round did not exhaustively search registration, indications, and reimbursement status of specific brain-controlled products in various regions, so no definitive conclusion about commercial availability is made.

### Recommended Translation Verification Conditions

The following are verification suggestions based on research conditions and real needs, not established uniform access rules:

1. **Individual fitting:** Clarify the function the user most needs assistance with, and compare the incremental benefit of brain control over other available inputs and ordinary assistive devices.
2. **Full-process use:** Evaluate the assistance required for donning/doffing, signal preparation, calibration, power supply, cleaning, and maintenance, rather than counting only the performance of an already-started device.
3. **Task generalization:** Evaluate different objects, hand postures, desktop layouts, living spaces, and locomotion conditions separately, recording failures and human intervention.
4. **Control safety:** Clarify the responsibilities of neural input, the user's residual movement, robotic automation, and support personnel; verify protection against unintended actions and independent stopping mechanisms.
5. **Long-term benefit:** Evaluate real home-use frequency, assistance time, personal activity participation, comfort, and reasons for withdrawal, and compare with appropriate existing assistive methods.
6. **Service sustainability:** Verify professional fitting, repair, replacement, data management, and long-term support conditions, avoiding reliance on short-term demonstrations alone as a basis for deployment.

## Safety, Ethics, and Real-World Limitations

### Reported Safety Information and Its Scope

The 5-person single-session study by Colucci et al. reported no harm or unexpected consequences to participants; the observation period and sample size were limited, so long-term safety cannot be confirmed from it. (Colucci et al., 2026, Stroke)

The whole-arm exoskeleton study explicitly noted false positives in asynchronous EEG control, indicating that the ability to prevent and veto erroneous actions should be evaluated separately rather than judging control safety solely by final task success. (Crea et al., 2018, Sci Rep)

Conventional powered exoskeletons also have mechanical risks that warrant attention. A 2016 systematic review by Miller et al. of powered exoskeleton-assisted walking in the SCI population reported falls and fractures during training; the falls described occurred with first-generation devices and tethered protection. That review was not specific to brain-controlled exoskeletons, and its safety data are used only to illustrate the background of mechanical risk, not to estimate the accident rate of BCI exoskeletons. (Miller et al., 2016, Med Devices)

This round did not obtain sufficient BCI-exoskeleton-specific long-term adverse-event statistics, complete implant-related follow-up, or real-use exposure data, so an overall safety rate cannot be given.

### Main Potential Risks and Limitations

The following table lists risk-check items; except where a study is explicitly noted, it does not indicate that these events occurred in the relevant studies.

| Risk or limitation | Description and evaluation requirement |
| --- | --- |
| Poor human–machine mechanical coupling | Misaligned joint axes, loose fitting, or pressure concentration may cause discomfort, skin injury, or abnormal joint load. Fitting and monitoring should be performed by professionals. |
| Unintended movement | Errors in neural decoding or automation judgment may trigger unintended grasping, limb movement, and mode switching; safe stopping and error correction should be evaluated. |
| Grasping and proximity to the face | Dropped objects, excessive grip, collision with the body, and proximity to hot liquids are risks requiring independent verification; a drinking demonstration is not general eating-safety certification. |
| Lower-limb loading and balance | Falls, fractures, postural instability, and mechanical overload must be considered. Conventional exoskeletons have reported falls and fractures, but their event rates must not be extrapolated to brain-controlled systems. (Miller et al., 2016, Med Devices) |
| Signal artifacts and attentional burden | Standing, movement, muscle contraction, and visual tasks may affect signal quality or the user's control ability. (López-Larraz et al., 2016, Front Neurosci) |
| Implant-related risks | Schemes such as epidural recording add surgical procedures, device failure, and long-term medical management requirements; a complete implant safety-event table was not verified in this round. |
| Dependence on control pathway | Hybrid systems may require specific eye movements or residual limb ability and cannot be directly adapted to all people with paralysis. |
| Device and support burden | Donning/doffing, power supply, calibration, maintenance, individual fitting, and personnel assistance affect actual use; sufficient long-term cost data are lacking. |

### Recommended Safety and Ethical Requirements

- **Professional fitting and supervision:** Assess mechanical load, skin, joints, and skeletal state according to the applicable device, target user, and environment; this node is not an operating guide for self-donning or tuning powered body devices.
- **Independent protection:** Do not use a single EEG or EOG classification result as the only safety measure; verify emergency stop, limits on force and range of motion, fault handling, and backup assistance.
- **Safe state and control authority:** Clarify behavior upon loss of neural signal, communication anomaly, power failure, or mechanical fault; avoid the stopping action itself causing loss of support or dropping an object.
- **User autonomy:** State the extent of robotic automation involvement and preserve the right to cancel, pause, and switch control modes.
- **Informed consent:** Clearly distinguish experimental assistive capability, clinical treatment evidence, and long-term independent use, and explain the personnel support and risks that may be required.
- **Privacy and equity:** Protect neural signals, environmental visual data, and operation records, respect the user's choice of other assistive technologies, and consider accessibility of fitting and long-term maintenance.

The Recommendation of the Council on Responsible Innovation in Neurotechnology of the Organisation for Economic Co-operation and Development (OECD) can be used for neural-data protection, safety assessment, and inclusive governance, but is not a specific technical safety standard for exoskeletons. (OECD, 2019, OECD/LEGAL/0457)

## References

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kwak et al., 2015, J Neural Eng) | Kwak NS, Müller KR, Lee SW. (2015). A lower limb exoskeleton control system based on steady state visual evoked potentials. | Journal of Neural Engineering, 12(5), 056009. | [DOI](https://doi.org/10.1088/1741-2560/12/5/056009) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/26291321/) | Original human study; abstract and institutional bibliography | 11 healthy participants, SSVEP control, and online performance; route and statistical details not fully verified. |
| (Soekadar et al., 2016, Sci Robot) | Soekadar SR, Witkowski M, Gómez C, et al. (2016). Hybrid EEG/EOG-based brain/neural hand exoskeleton restores fully independent daily living activities after quadriplegia. | Science Robotics, 1(1), eaag3296. | [DOI](https://doi.org/10.1126/scirobotics.aag3296) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33157855/) | Original human study; abstract | Six participants, hand exoskeleton, and eating tasks; subject terminology in abstract inconsistent with title; full injury level and long-term use to be verified. |
| (López-Larraz et al., 2016, Front Neurosci) | López-Larraz E, Trincado-Alonso F, Rajasekaran V, et al. (2016). Control of an Ambulatory Exoskeleton with a Brain–Machine Interface for Spinal Cord Injury Gait Rehabilitation. | Frontiers in Neuroscience, 10, 359. | [DOI/publisher full text](https://doi.org/10.3389/fnins.2016.00359) | Original human proof of concept; abstract and relevant Methods, Results, and Discussion text | Incomplete SCI, gait initiation, walker and therapist support, a participant who failed control, and artifacts; not an independent daily walking study. |
| (Miller et al., 2016, Med Devices) | Miller LE, Zimmermann AK, Herbert WG. (2016). Clinical effectiveness and safety of powered exoskeleton-assisted walking in patients with spinal cord injury: systematic review with meta-analysis. | Medical Devices: Evidence and Research, 2016. | [DOI](https://doi.org/10.2147/MDER.S103102) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27042146/) | Systematic review and meta-analysis; abstract and publisher-available excerpts | Fall and fracture risk background of conventional powered exoskeleton training; not a BCI-specific review, its event rates are not cited as brain-control risk. |
| (Crea et al., 2018, Sci Rep) | Crea S, Nann M, Trigili E, et al. (2018). Feasibility and safety of shared EEG/EOG and vision-guided autonomous whole-arm exoskeleton control to perform activities of daily living. | Scientific Reports, 8, 2018. | [DOI](https://doi.org/10.1038/s41598-018-29091-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6050229/) | Original human study; abstract and available text excerpts | 7 healthy men, drinking task, hybrid input, visual guidance, and false triggers; not long-term patient application. |
| (Benabid et al., 2019, Lancet Neurol) | Benabid AL, Costecalde T, Eliseyev A, et al. (2019). An exoskeleton controlled by an epidural wireless brain-machine interface in a tetraplegic patient: a proof-of-concept demonstration. | The Lancet Neurology, 18(12), 1112–1122. | [DOI](https://doi.org/10.1016/S1474-4422\(19\)30321-7) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/31587955/) | Original human proof of concept; publisher and PubMed abstracts | Four-limb exoskeleton, approximately 24-month study course, eight-dimensional upper-limb task, home virtual and laboratory physical conditions; full mechanical support and safety details not verified. |
| (Nann et al., 2021, IEEE Syst J) | Nann M, Cordella F, Trigili E, et al. (2021). Restoring Activities of Daily Living Using an EEG/EOG-Controlled Semiautonomous and Mobile Whole-Arm Exoskeleton in Chronic Stroke. | IEEE Systems Journal, 2021; published online 2020. | [DOI](https://doi.org/10.1109/JSYST.2020.3021485) · [institutional bibliography](https://ub01.uni-tuebingen.de/xmlui/handle/10900/120760) | Original human study; publisher abstract and institutional bibliography | Five stroke patients, hybrid input, and drinking task; full experimental statistics and long-term use data not obtained. |
| (Colucci et al., 2026, Stroke) | Colucci A, Vermehren M, Angerhöfer C, et al. (2026). Hybrid Brain/Neural Exoskeleton Enables Bimanual ADL Training in Routine Stroke Rehabilitation. | Stroke, 57(2), 505–510; published online 2025-11-17, issue February 2026. | [DOI](https://doi.org/10.1161/STROKEAHA.125.052008) · [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12829497/) | Human feasibility pilot; abstract, Methods, Results, text of Figures 1 and 2 | Five inpatient stroke patients, bimanual ADL, EEG/EOG division of labor, calibration accuracy, preparation time, and single-session safety report; not a long-term clinical efficacy study. |
| (FDA, 2025, 21 CFR 890.3480) | U.S. Food and Drug Administration relevant regulation: Powered lower extremity exoskeleton. | 21 CFR § 890.3480, 2025-04-01 edition. | [GovInfo official regulation](https://www.govinfo.gov/app/details/CFR-2025-title21-vol8/CFR-2025-title21-vol8-sec890-3480) · [FDA product classification](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpcd/classification.cfm?ID=PHL) | U.S. official regulatory text and product classification | Powered lower-extremity exoskeleton definition and Class II special controls; not marketing authorization of a specific BCI combination product. |
| (OECD, 2019, OECD/LEGAL/0457) | OECD. (2019). Recommendation of the Council on Responsible Innovation in Neurotechnology. | OECD/LEGAL/0457. | [Official document](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457) | Official governance recommendation | Neurotechnology safety, privacy, and inclusiveness; not exoskeleton technical certification. |
