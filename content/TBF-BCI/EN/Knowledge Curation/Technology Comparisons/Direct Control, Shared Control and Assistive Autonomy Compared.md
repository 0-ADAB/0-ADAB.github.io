---
publish: true
type: technical_comparison
title: "Direct Control, Shared Control and Assistive Autonomy Compared"
description: "Organizes a technical comparison of brain–computer interface control around control authority, user commands, device autonomy, environmental information, arbitration and takeover, task performance, user burden, and safety validation; currently a structural review draft."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Direct Control, Shared Control and Assistive Autonomy Compared

> **Comparison objective:** On the basis of a clear specification of user control intent, neural decoding output, device execution authority, and environmental conditions, to understand the actual organizational differences among direct control, shared control, and assistive autonomy control, and to distinguish the evaluation of neural decoding performance, complete-system function, and user autonomy.
>
> [!warning] Draft status
> This draft is organized according to D-15 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Actual Foundation node text, review records, and original scientific evidence have not yet been obtained. The control levels, candidate implementations, and validation frameworks below are all editorial designs; they do not represent validated system architectures, safety mechanisms, or recommendations for control strategies.

## Comparison Scope and Objects

### Control Authority and Technical Levels

This note focuses on the actual control responsibilities among the user, the decoding model, external controllers, and device autonomy modules when a brain–computer interface (Brain–Computer Interface, BCI) converts user-related neural information into device behavior.

| Candidate object | Control-organization questions proposed for verification |
| --- | --- |
| Direct control (Direct Control) | How user-related decoding outputs are mapped to device actions, and what low-level controls and constraints the system also contains |
| Shared control ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Shared Control\|Shared Control]]) | How user commands and device assistance jointly participate in control, and what arbitration or coordination mechanism is actually used |
| Assistive autonomy control (Assistive Autonomy) | How user goals connect with autonomous device execution, and whether the user can modify, stop, or take over |
| Hybrid or dynamic switching (as needed) | How control authority changes at different stages or under different conditions, and how switching and recovery rules are verified |

The names above follow the candidate organizing scope of the Master Blueprint. A formal version must verify the definitions actually used in the research and must not treat these categories as a fixed and universally applicable hierarchy of autonomy levels.

Control authority should be grounded in specific tasks, action variables, and temporal stages. A system may adopt one control mode during the goal-selection stage and another during the path-execution or manipulation stage.

### System Dimensions That Need to Be Recorded Independently

| Dimension | Question to be verified |
| --- | --- |
| User goal | Does the user select a goal, an action, a trajectory, or another actual variable? |
| Neural decoding | What does the decoder actually predict, and does the output require confirmation? |
| Environmental perception | Which sensors, maps, goals, or environmental states does the system use? |
| Control decisions | Which decisions are initiated by the user, and which are completed by other modules? |
| Device execution | Which actions does the device perform, and which actions are subject to control constraints? |
| Authority management | How does the user cancel, stop, correct, or take over? |
| Feedback | Which system states, assistance information, and execution results can the user obtain? |

These are editorial dimensions for describing actual systems; they do not presuppose that every implementation has all modules.

### Boundaries with Adjacent Curation Topics

D-08 addresses the timing differences between synchronous and asynchronous control; D-12 addresses discrete and continuous decoding variables; D-16 addresses feedback channels and neural stimulation; R-12 addresses output and execution systems; R-15 addresses real-time system integration; P-05 addresses low-latency and reliable control; and P-07 addresses human–machine co-adaptation, user autonomy, and cognitive load.

This note mainly organizes control-authority allocation, assistive decision-making, and their actual task validation; it does not duplicate maintenance of robot kinematics, complete planning algorithms, or general control theory.

## Comparison Conditions and Evaluation Criteria

### Common Tasks and Equipment Conditions

A direct comparison should first establish whether the same devices, environment, task goals, control degrees of freedom, participants, and evaluation protocol are used.

| Comparison dimension | Conditions to be recorded in the formal draft |
| --- | --- |
| Functional task | Cursor, target selection, robotic-arm manipulation, mobility assistance, or a real-world task |
| Task difficulty | Number of targets, spatial constraints, environmental changes, and failure conditions |
| Device capabilities | Execution degrees of freedom, control mode, sensors, low-level control |
| User input | Neural signals, auxiliary input, decoded variables, and output timing |
| Autonomy module | Actually available environmental information, goal information, and decision-making capability |
| Authority allocation | Control object at each stage, assistance intensity, switching and takeover conditions |
| Feedback conditions | System state, goals, actual actions, prompts, and feedback timing |
| Calibration and practice | User experience, model calibration, training, and trial order |
| Validation environment | Simulation, controlled experiments, real devices, and daily-use conditions |

If a study provides the assistance module with additional goal, position, or environmental information, the role of that information in the task should be specified. Two systems with different information access must not be treated directly as a fair comparison differing only in control mode.

### Neural Decoding, Functional Performance, and User Experience

| Evaluation level | Candidate metrics | Limitations to be specified |
| --- | --- | --- |
| Neural decoding | Classification, event detection, continuous prediction error | Does not directly substitute for device task performance |
| System function | Success rate, completion time, path and action performance | Retain the assistance module and device configuration |
| Control authority | Execution of user commands, assistance intervention, and takeover records | Specify the unit of analysis and the definition of authority |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] | Unintended actions, timeouts, interruptions, recovery | Record all valid tasks and failures |
| User experience | Burden, perceived control, autonomy, trust, and satisfaction | Retain the evaluation instrument, respondents, and time points |
| Safety validation | Actual risk events, verification of stopping and constraints | Specify risk scenarios, exposure duration, and endpoints |

The metrics above are an evaluation scope awaiting verification; they do not imply that every metric has a unified definition or that they can be combined into an overall control-quality score.

### Quantifying Assistance Level and Control Authority

The formal draft needs to check whether the original study reports assistance intensity, the proportion of user control, autonomous execution phases, the number of interventions, or other authority-related metrics.

If a study uses a fusion coefficient, it should specify what variable the coefficient acts on, at which stage it takes effect, and how it is adjusted. Algorithmic coefficients must not be directly converted into a percentage of user control over the entire task.

"Autonomy" must distinguish device autonomous capability, the user's actual decision authority, and the user's subjective experience. The three are presented separately on the basis of system records, behavioral tasks, and actual user evaluations.

## Core Technical Comparison

The following comparison matrix is a technical framework awaiting verification, not a proven table of differences among control modes.

| Comparison dimension | Direct control: awaiting verification | Shared control: awaiting verification | Assistive autonomy control: awaiting verification | Comparison conditions and limitations |
| --- | --- | --- | --- | --- |
| User output | Actions, states, or actual control variables | User commands and the variables in which the user participates in control | Goals, selections, or other actual commands | Specify the true decoding target |
| External assistance | Low-level execution, constraints, and actual assistance | Coordination between the user and system assistance | Actual scope of autonomous planning and execution | Do not substitute category names for architecture |
| Environmental information | Information used by the device and controller | Environmental states on which assistance depends | Goals and perception on which autonomous decisions depend | Specify different information access |
| Decision authority | Responsibilities of the user and the low-level system | Conflict handling and authority allocation | Goal confirmation and autonomous execution authority | Correspond to specific actions and stages |
| Takeover and stopping | Command cancellation, stopping, and exception handling | Assistance intervention, exit, and takeover | Suspension of autonomous execution and restoration of authority | Subject to actual implementation and validation |
| Task performance | Actual execution and failure records | Task performance under assisted conditions | Results under autonomous execution conditions | Use a common functional task |
| User burden | Control operations, calibration, and feedback demands | Collaborative operation and understanding of assistance | Goal specification, monitoring, and takeover | Based on actual user studies |
| Safety and reliability | Execution limits and exception recovery | Conflicts, assistance errors, and recovery | Perception, planning, execution anomalies, and recovery | Do not infer safety from the existence of a design |

### Neural Commands and Low-Level Execution

The formal version needs to start from the neural decoding output of a specific system and record its actual units, dimensions, update timing, and mapping to device actions.

Direct control should not be described as completely devoid of automation in the absence of a specific implementation. The responsibilities in the task of low-level device control, necessary action constraints, signal conversion, and user-related output should be explained separately.

If a study uses continuous-variable control or discrete commands, it should remain consistent with the evaluation criteria of D-12 and must not directly equate the output form with the mode of control-authority allocation.

### Shared Control and Arbitration Modes

| Candidate implementation direction | Questions proposed for verification |
| --- | --- |
| Command blending (Command Blending) | Fusion targets, sources of weights, update conditions, and constraints |
| Intent or goal inference (Intent Inference) | Available user information, environmental information, candidate goals, and validation |
| Constraint and assistance correction | Actual corrected variables, constraint conditions, and user visibility |
| Division-of-labor collaboration | Which task stages the user and the assistance module respectively undertake |
| Dynamic authority allocation | Triggers for authority adjustment, exit conditions, and actual records |

The formal draft explains the implementations actually adopted only on the basis of specific studies, and does not describe these candidate directions as a unified classification of shared control. The specific definitions of mathematical fusion, control arbitration, and inference methods remain to be verified through reviewed nodes and sources.

In particular, it is necessary to distinguish the system's inference of user commands from independent validation of the user's true goal. If the system uses pre-known goals to complete the task, this condition should be retained, and the system must not be credited with unverified intent-recognition capability in an open environment.

### Assistive Autonomy Control and Task Decomposition

It is proposed to organize named systems by goal specification, goal confirmation, environmental state acquisition, plan or action generation, device execution, task completion, and exception recovery.

For path planning, obstacle avoidance, grasping, or other actual functions undertaken by the autonomy module, the real tasks and environmental conditions in the study must be recorded. Possessing a certain planning component does not mean that all corresponding capabilities have been validated.

When the user provides only high-level goals, the successful execution of the goal should be distinguished from evidence that the neural decoder independently controls each action degree of freedom.

### Control Conflicts, User Override, and Safety Recovery

The formal draft proposes to check the actual handling mechanisms when user commands and the assistance module disagree, whether the user can override or cancel assistance, how a stop command is issued, and whether the system can return to a safe state.

| Verification scenario | Evidence to be obtained |
| --- | --- |
| Error in recognizing the user's goal | Definition of the error, actual output, and correction records |
| Conflict between assistance decisions and user commands | Arbitration rules, authority, and actual testing |
| Anomaly in environmental perception or planning | Anomaly type, system response, and validation scope |
| Interruption of neural input | Device state, stop or recovery rules, and testing |
| User cancellation or takeover | Available input, response timing, and actual success records |

The scenarios above are used to check evidence coverage; they do not imply that any specific system necessarily experiences the corresponding anomalies, nor are they validated safety design specifications.

### User Autonomy and Cognitive Burden

The formal version should verify objective control authority, subjective sense of control, task burden, and actual behavioral performance separately. For cognitive load scales, interviews, preferences, and usage experience, the participant background, evaluation instruments, and task conditions should be recorded.

If a study reports that assistance improves task success rate, it must still be checked whether the user can autonomously select goals, correct errors, and control assistance intervention. User autonomy or satisfaction must not be derived directly from task efficiency.

## Key Studies and Evidence Differences

| Evidence type | Content to be extracted | Conclusion boundary |
| --- | --- | --- |
| System architecture and control methods | Inputs, control authority, assistance mechanisms, environmental information | Not equivalent to actual functional benefit |
| Functional comparison under identical conditions | Shared devices, tasks, users, and assistance conditions | Limited to the actual task and comparison configuration |
| Component ablation studies | Independently varied modules, fixed conditions, actual results | Not automatically generalizable to other combinations |
| Anomaly and safety testing | Actual risk scenarios, stopping, takeover, and recovery | Does not represent safety in all environments |
| User experience studies | Evaluation instruments, participants, tasks, and results | Not to be replaced by technical metrics |
| Real-world deployment and follow-up | Usage environment, maintenance, function, and long-term limitations | Do not extrapolate from short-term experiments |

### Candidate Validation Design

When compiling studies, it is proposed to check whether they:

1. Compare the control modes under the same functional goals and device conditions.
2. Specify the goals, environmental information, and user information accessible to the assistance module.
3. Record both neural decoding results and actual device task results, rather than only one of them.
4. Evaluate assistance intervention, user takeover, failure, timeout, and recovery separately.
5. Report task practice, trial order, user differences, and statistical uncertainty.
6. State safety constraints and validation scope for studies with real devices.

The above is an editorial checklist for comparing existing studies; it does not constitute a new conclusion about control design or a clinical safety standard.

### Attribution of System Contributions

If the decoder, sensors, goal inference, assistance strategy, or device controller are changed simultaneously, the formal text should record this as a complete-system difference. Only when the source provides appropriate controls can the contribution of a single component be summarized.

This round has no study texts, actual system configurations, or user evaluation data, so it is not possible to confirm direct comparative evidence, assistance benefits, takeover reliability, or human-factors results.

## Technical Trade-offs and Application Scenarios

The formal version proposes to organize conditional evidence according to tasks with actual research support, such as digital device selection, cursor operation, robotic-arm reaching and grasping, and mobility assistance.

Comparisons should present simultaneously the user's control goal, environmental information required for device assistance, actual task performance, error recovery, and usage burden. In tasks with risk constraints, genuine evidence from safety testing and user stop authority must also be retained.

Different users' communication needs, residual abilities, preferences, and task environments may correspond to different study conditions; no unified control strategy or automation-level recommendation is given in the absence of sources.

At present, no fusion weights, goal-inference methods, takeover thresholds, or autonomy levels are recommended, and no overall performance or safety ranking of the three control modes is made.

## Conditional Conclusions and Evidence Gaps

This round has clarified the candidate scope of direct control, shared control, and assistive autonomy control, as well as the comparison framework for control authority, environmental information, arbitration, functional validation, and user autonomy.

The formal draft needs to obtain reviewed nodes on control and interaction, output mapping, actual systems, applications, real-time performance, and human–machine collaboration, and to verify the actual implementations and evaluation of named systems.

At present it is impossible to determine which control mode performs better in a specific task, nor to confirm the independent contribution of the assistance module to task success, safety, or user autonomy. Insufficient knowledge input in this round does not mean the field lacks related research.

## Foundation Nodes and In-Depth Reading

Candidate foundation dependencies designated by Master Blueprint D-15:

- F/C07: Control and interaction foundations.
- F/M09: Output mapping and assistive execution.
- F/A02: Motor and functional substitution.
- F/Q03: Real-time performance and human–machine collaboration.

Further verification may cover C-074 discrete and continuous control, M-101 selection confirmation and dwell-time control, A-007 brain-controlled computer cursor and digital devices, as well as actually existing nodes on shared control, assistive autonomy, device execution, and user evaluation.

Related navigation topics are N/S5, N/S6, and N/Q05; related curation notes are D-08, D-12, D-16, R-12, R-15, R-24, P-05, and P-07. Actual files and review status have not yet been confirmed, and no formal wikilinks are generated.

## References

This round has not obtained original scientific materials actually supporting control architecture, arbitration methods, task effects, user experience, or safety validation, so no table of scientific references is listed for now.

The editorial scope is based on D-15 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; the organization and evidence requirements are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_. The project documents above do not constitute scientific evidence for the effectiveness of control strategies.
