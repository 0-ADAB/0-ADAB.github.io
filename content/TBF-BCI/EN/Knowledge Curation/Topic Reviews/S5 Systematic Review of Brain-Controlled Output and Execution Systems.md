---
publish: true
type: topic_review
title: "S5 Systematic Review of Brain-Controlled Output and Execution Systems"
description: "Organizes the S5 systems topic around decoded output, command confirmation, control mapping, assistive autonomy, communication and physical execution, safety boundaries, and feedback interfaces."
aliases: []
review_status: draft
agent: GPT-6.2
---

# S5 Systematic Review of Brain-Controlled Output and Execution Systems

> **Topic Guide:** This topic starts from the decoding results delivered by S4 and organizes knowledge on how to form effective commands, perform device control, and carry out actual execution, helping readers distinguish model predictions, control commands, device actions, user goals, and task outcomes, and establishing a connection to the closed-loop feedback and adaptation of S6.

> **Evidence Boundary:** This document is an in-depth structural review draft. Candidate knowledge comes from the Master Blueprint; reviewed Foundation main texts and scientific sources have not yet been obtained. It does not provide actual stimulation parameters, medical device control configurations, safety limits, device performance, or unverified clinical effects.

## Scope of the Topic and Reading Objectives

This topic focuses on the system links of brain-computer interfaces from decoded output to interactive execution, covering discrete selection, continuous control, shared control, communication presentation, digital environment operation, robotics, and assistive execution of human functions.

The reading goal is to understand which objects in actual systems carry command formation, control mapping, assistive execution, and state recording, and how these responsibilities are validated in research. R-11 explains models and prediction; R-13 explains feedback, learning, and adaptation; R-15 explains end-to-end real-time integration; this topic focuses on the process from output to execution.

Specific product design, stimulation prescriptions, robot controller parameters, and medical operating procedures are outside the scope of this draft. Actual device use and safety conditions must follow the corresponding professional sources and compliance verification.

## Foundational Knowledge Required for Understanding

The primary conceptual dependency is the F/C07 control and interaction foundations, including discrete and continuous control, state-space models, feedback control and stability, latency and closed-loop bandwidth, shared control, human-machine co-adaptation, sensory substitution and restoration, sense of control, and the speed-accuracy tradeoff.

F/M09 output mapping and assistive execution is the main methodological subject, with F/H05 neural stimulation and feedback actuators as the physical output background, and F/A01 communication and expression and F/A02 movement and functional substitution as the task entries.

Formal articles should verify the different definitions of predicted values, commands, control targets, actual device states, and user functional outcomes, and explain their relationships in actual examples.

## Organizing Framework for the Topic

This topic adopts the editorial reading order of "interpreting decoded output → command formation → control mapping → assistance and authority allocation → task execution → safety and state recording → feedback connection."

This order is not a fixed software architecture for all BCIs, and does not imply that any model prediction should trigger an action. For different systems such as direct text output, discrete selection, continuous device control, and stimulation execution, the actual links and conditions need to be verified separately according to the corresponding research.

## Core Professional Content

### 1. Distinguishing Prediction, Command, Execution, and Outcome

Four different system description objects are proposed as the reading basis:

| Description object | Information to be verified |
| --- | --- |
| Decoded output | Categories, states, sequences, or confidence information predicted by the model |
| Interaction command | Confirmed goal, control variable, or operation request |
| Device execution | Actually received command, control state, and physical or digital output |
| Task outcome | Whether the user's goal is completed, how the result is measured, and the conditions of use |

Formal articles should explain, object by object, how actual systems define and record the above objects, and verify whether the objects remain consistent with each other in abnormal situations.

For example, when reviewing brain-controlled text input, one should distinguish model candidate characters, user-confirmed selections, the final interface display, and effective communication outcomes; when reviewing robotic arm tasks, one should distinguish model output, control targets, actual movement, and grasping outcomes. These are only examples of reading questions, not measured behaviors of a specific system.

### 2. Discrete Selection, Activation, and Confirmation

Starting from C-074 discrete and continuous control and M-101 selection confirmation and dwell-time control, the plan is to organize interface selection, yes/no communication, spelling, and other discrete operations.

Formal articles need to verify the candidate target set, selection conditions, dwell or confirmation rules, cancellation methods, no-control state, and misoperation records. For asynchronous output, the actual activation and rejection conditions must be obtained from S4, and it must be clarified how S5 handles invalid or unconfirmed output.

The plan is to distinguish model candidate results, operation confirmation, and final interface response as evaluation objects. The specific effects and applicable boundaries of dwell time, trigger thresholds, and error correction mechanisms need to be explained according to actual research and system conditions; no unified interaction parameters are prescribed.

### 3. Continuous Control, Cursor Mapping, and Control Targets

Using M-102 cursor trajectory mapping and gain adjustment as the entry point, and combining C-074 through C-077, organize the necessary foundations for continuous output and device control.

Formal articles should separately describe the variables estimated by the decoder, the actual control target, the coordinate system, the mapping method, control update conditions, and the device state. For position, velocity, direction, or other variables, the definitions and evaluation methods of each in the specific system need to be clarified.

Around cursor and digital device tasks, the plan is to verify target acquisition, trajectory execution, misoperation handling, and actual task evaluation. Configurations such as control gain, smoothing, or constraints must correspond to the original implementation; cursor usability must not be inferred directly from offline model error.

### 4. Mechanical Control and Shared Autonomy

With M-103 inverse kinematics of robotic arms and BCI command mapping, M-104 shared autonomous control algorithms and assistance strategies, and C-078 shared control as the core, organize the control responsibilities of robot and mobility assistance tasks.

| Reading direction | Control responsibility to be verified |
| --- | --- |
| Direct control | Which control targets or degrees of freedom are determined by the decoded output? |
| Shared control | How do user input and device autonomous information jointly enter the actual decision? |
| Assistive autonomous control | What is the scope of environmental perception, task planning, or execution assistance? |

The above are candidate reading perspectives connected to D-15, not verified mutually exclusive control categories. Formal articles should explain how control authority is allocated, what environmental or task information the device uses, when the user is allowed to change or stop the task, and how actual control performance is evaluated.

Robotic arm examples are intended to verify end-effector targets, joint execution, task constraints, sensor feedback, and grasping outcomes. Mobility assistance examples are intended to verify target selection, environmental information, assistive autonomous functions, and stopping mechanisms. Task outcomes that include contributions from automatic control or environmental perception must not be attributed entirely to neural decoding.

### 5. Communication, Text Correction, and Speech Presentation

Taking the six communication applications of F/A01 as the main line, and combining M-101, M-107 text correction and word completion, and M-108 real-time speech synthesis, organize the path from candidate decoded output to communication outcomes available to the user.

| Candidate application | Execution object to be verified with emphasis in S5 |
| --- | --- |
| A-001 Brain-controlled binary selection and yes/no communication | Selection presentation, confirmation, and handling of erroneous selections |
| A-002 Brain-controlled letter spelling and text input | Character display, editing, confirmation, and effective output |
| A-003 Brain-controlled handwriting input | Actual conversion and presentation of characters or trajectories |
| A-004 Brain-controlled speech-to-text output | Sequence results, text correction, and user confirmation |
| A-005 Brain-controlled voice restoration | Acoustic or other model output and the speech presentation interface |
| A-006 Brain-controlled digital avatar and facial expression | Expressive output, presentation mode, and synchronization evaluation |

Formal articles need to distinguish language-model-assisted decoding in S4 from error correction, completion, and presentation in S5. Actual systems may implement some functions in combination, and the division needs to be made according to the real architecture.

The plan is to verify whether users can confirm, correct, or reject information presented by the system, and how research evaluates actual communication outcomes. Metrics such as character or word error rate, speed, effective communication, and user experience must be interpreted according to the original sources; the accuracy of expressed intent must not be judged directly from the fluency of automatically generated content. Detailed speech and handwriting research is organized by R-23.

### 6. Digital Devices, Environmental Interaction, and Functional Substitution

With A-007 brain-controlled computer cursor and digital devices, A-013 brain-controlled environment and smart home, and M-109 virtual environment command mapping as the main reading objects, explain how actual systems organize digital or environmental operations.

Formal examples need to describe user goals, available commands, control objects, device states, operation confirmation, and exception handling. For example, for operations in a digital environment, one needs to distinguish whether an interface request is received by the system, whether the corresponding device completes the action, and whether the user's task succeeds.

For interactions involving different devices and environments, do not infer home, community, or long-term independent use capability from a single laboratory task. Actual functions and user evaluations are left to R-14, R-24, and R-33.

### 7. Physical Execution: Robotic Arms, FES, Exoskeletons, and Walking

Around the movement and functional substitution applications A-008 through A-012, organize candidate execution methods such as M-103, M-105 functional electrical stimulation (FES) command mapping, and M-106 brain-controlled exoskeleton gait state machine.

| Candidate execution direction | Command-device relationship to be verified | Candidate hardware |
| --- | --- | --- |
| Robotic arm grasping and manipulation | Target definition, control mapping, actual movement, and task feedback | H-049 robot joint actuator |
| Mobility assistance | Target selection, device control, and assistance strategies | Specific device configuration to be verified against foundational materials |
| Upper-limb FES | Correspondence and monitoring between decoded commands and actual stimulation execution | H-045 FES stimulation electrodes and stimulator |
| Standing, walking, and exoskeletons | Task stages, state machine, device execution, and abnormal conditions | H-050 rehabilitation exoskeleton actuation device; related stimulation devices determined according to the actual study |

Formal articles need to distinguish, according to real examples, task completion with device assistance, changes in the person's own function, and rehabilitation evaluation. For electrical stimulation, the conditions of use, safety verification, and clinical context specified by professional sources should be retained; this draft does not provide stimulation parameters, wiring methods, usage prescriptions, or actual operating steps.

Detailed motor systems and applications are left to R-24 and R-25; rehabilitation training and functional recovery are left to R-26; specific implementations involving spinal cord stimulation or feedback must be coordinated with S6 and the corresponding topics.

### 8. Organizational Boundaries of Neural Stimulation and Feedback Actuators

F/H05 contains twelve candidate hardware items in total. This topic plans to establish a reading mapping centered on hardware output responsibilities:

| Candidate direction | Candidate nodes | Responsibilities to be verified |
| --- | --- | --- |
| Electrical stimulation and implantable execution | H-041 IPG; H-042 constant-current neurostimulator; H-045 FES; H-046 spinal cord stimulation electrode | Output object, control interface, operating state, and safety verification |
| Non-invasive stimulation | H-043 TMS coil; H-044 tES electrode; H-051 focused ultrasound transducer and driving device (extended) | Actual system responsibilities, stimulation modality, and applicable conditions |
| Sensory and interface feedback | H-047 vibrotactile actuator; H-048 tactile sensor and force feedback device; H-054 visual stimulation display and optical stimulation device | Output form, feedback object, and relationship between sensing and actuation |
| Robotics and exoskeletons | H-049 robot joint actuator; H-050 rehabilitation exoskeleton actuation device | Device control, actual state, and verification conditions |

The classification in the table is only a knowledge organization perspective, and does not mean that all devices belong to a particular BCI output architecture or have the same stimulation use. The encoding, perception, and adaptation mechanisms of hardware as feedback carriers and of neural writing should be deepened separately in R-13, R-19, and R-27.

### 9. Command Constraints, Exception Handling, and Execution Safety

With M-110 safety limiting and emergency stop for brain-controlled commands as the core, additionally verify M-128 hardware-in-the-loop testing, M-129 fault detection and degraded control, and M-133 electrical stimulation safety testing in F/M11.

To review the execution boundaries of real systems, the following questions are proposed for recording:

| Review scenario | Actual design and verification to be examined |
| --- | --- |
| Model output invalid or rejected | Is an actual command generated, and how is it identified and recorded? |
| Command timeout or data interruption | How does the system handle invalid information, and what state is defined as the safe state? |
| Command inconsistent with device capability | How are control authority, boundary checks, and limits implemented and tested? |
| User requests stop | How are stop or emergency-stop mechanisms verified, and who has the corresponding operating authority? |
| Abnormal execution state | What are the device monitoring, fault determination, degradation, and recovery conditions? |
| Stimulation execution | What are the safety evaluation objects, professional constraints, and verification records? |

The above are not general control logic or safety schemes, and must not be used to design, operate, or verify medical devices. The actual safe state and risk control of each type of device must be confirmed according to professional engineering, clinical, and applicable standards. Formal articles need to record specific conditions supported by evidence, rather than inferring from a method name that a system is already safe.

### 10. Execution Timing and Interaction Evaluation

Combining C-077 latency and closed-loop bandwidth, C-084 speed-accuracy tradeoff, and the task evaluation concepts of F/C09, organize the timing from command formation to device execution and the actual task outcomes.

Formal examples need to verify separately the decoding output time, command confirmation time, control transmission time, actual execution time, and feedback records. Which time points can be measured, how latency start and end are defined, and whether queues and assistive control exist should be based on actual system materials.

The plan is to distinguish decoding performance, command-layer performance, device control performance, task completion, and user experience, without making unverified conversions between different evaluation levels. The measurement methods and system integration for end-to-end latency are organized by R-15; low latency, reliability, and natural continuous control are synthesized in depth by P-05.

### 11. Feedback and State Delivery from S5 to S6

This section plans to record the information available after output execution for the feedback and adaptation topic, as an editorial connection rather than a formal interface standard.

| Candidate information item | Actual content to be verified |
| --- | --- |
| Accepted command | User confirmation, control target, and execution conditions |
| Actual device state | Action, position, output, fault, and how they are measured |
| Task evaluation | Completion, failure, cancellation, error, or other study-defined outcomes |
| Feedback carrier | Visual, auditory, tactile, or other actual feedback forms |
| Time and version | Execution and feedback time points, device and model identity |
| Assistance contribution | Records of shared control, error correction, external information, or autonomous functions |

Formal articles should explain, together with R-13, how specific feedback information is presented and used for learning or adaptation, rather than assuming that device states automatically constitute effective feedback.

## Current Understanding and Applicable Boundaries

This draft establishes a systems reading framework covering discrete selection, continuous control, shared autonomy, communication and digital interaction, physical execution, hardware responsibilities, safety, and feedback interfaces.

There is not yet reviewed node or original evidence support for specific control mappings, device performance, stimulation conditions, task success rates, safety verification, and clinical benefits. Formal curation needs to clarify the actual responsibilities and verification conditions of neural decoding, external information, assistive control, and device execution in each system outcome, and must not conflate research prototypes and task success with functional recovery in real life.

## Foundation Nodes and Further Reading

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/C07 control and interaction foundations | C-074 through C-084: control, feedback, co-adaptation, and interaction evaluation |
| F/M09 output mapping and assistive execution | M-101 through M-110: ten output execution methods |
| F/H05 neural stimulation and feedback actuators | H-041 through H-051, H-054: twelve devices |
| F/A01 communication and expression | A-001 through A-006: six communication applications |
| F/A02 movement and functional substitution | A-007 through A-013: seven movement assistance and interaction applications |
| F/M11 real-time integration and safety (supplementary candidate) | M-128, M-129, M-133 and verification required by actual systems |
| F/C09 evaluation metrics and evidence concepts (supplementary candidate) | Concepts related to task performance, errors, latency, user and functional evaluation |

The above are candidate mappings; file existence and review status have not yet been verified. Directions for further reading: R-11 neural decoding and models; R-13 closed-loop feedback, learning, and adaptation; R-15 closed-loop brain-environment interaction and real-time system integration; R-23 handwriting, speech and voice neuroprostheses; R-24 brain-controlled computers, robotic arms, and mobility assistance; R-25 brain-controlled electrical stimulation, exoskeletons, and walking restoration; D-12, D-13, D-15; P-05 low latency, reliability, and natural continuous control. Candidate navigation entries N/S5 and N/A02.

## 关键文献与资料

Editorial basis: BCI Knowledge Base Content Development Master Blueprint v1.0, R-12, N/S5, and corresponding candidate foundation nodes; Three-Stage Knowledge Organization Principles v1.0; Topic Review Template v0.1; Knowledge Curation Agent Prompt v1.0. The above materials are used to determine scope and structure, and do not serve as scientific or device safety evidence. Reviewed foundation nodes and related original materials have not yet been obtained; no scientific citations or reference list are established for now.
