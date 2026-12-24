---
publish: true
type: technical_comparison
title: "Visual, Auditory, Tactile and Neural Stimulation Feedback Compared"
description: "Organizes a comparison of visual, auditory, tactile, and neural stimulation feedback in brain–computer interfaces around feedback information, sensory channels, stimulation and perception conditions, feedback timing, closed-loop control effects, user experience, and long-term safety; currently a structural review draft."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Visual, Auditory, Tactile and Neural Stimulation Feedback Compared

> **Comparison objective:** On the basis of a clear specification of feedback information, the actual presentation or stimulation method, user perception conditions, and the closed-loop task, to understand the technical responsibilities of different feedback implementations, the criteria for evaluating perception and function, and the boundaries of applicability of the relevant evidence.
>
> [!warning] Draft status
> This draft is organized according to D-16 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Foundation node text, review records, and original scientific evidence have not yet been obtained. The feedback directions, perceptual metrics, and validation framework listed below are only candidate editorial organization; they do not represent validated sensory mechanisms, stimulation protocols, safety conditions, or functional effects. This note does not provide operating parameters for human neural stimulation.

## Comparison Scope and Objects

### Feedback Information and Implementation Modes

This note takes feedback in closed-loop brain–computer interface (Brain–Computer Interface, BCI) interaction as its organizing center and compares four candidate directions: visual, auditory, tactile, and neural stimulation.

| Candidate direction | Implementation and feedback object proposed for verification | Knowledge levels to be distinguished |
| --- | --- | --- |
| Visual feedback (Visual Feedback) | Screens, cursors, device status, and actual visual cues | Feedback content versus visual presentation device |
| Auditory feedback (Auditory Feedback) | Sounds, speech, and actual auditory cues | Information encoding versus sound presentation |
| Haptic feedback (Haptic Feedback) | Vibration, force feedback, or other actual tactile presentation | Mechanical presentation mode versus perceptual outcome |
| Neural stimulation feedback (Neural Stimulation Feedback) | Studies that present feedback information through an actual neural interface | Stimulation pathway, evoked perception, and functional validation |
| Multi-channel combinations (as needed) | Actual joint use or switching of the feedback above | Per-channel information, synchronization, and independent effects |

It should be noted that visual, auditory, and tactile feedback are named mainly by candidate sensory or feedback channel, whereas neural stimulation is an implementation route. It may involve different sensory outcomes. The formal version must verify the actual stimulation site, transmission pathway, perceptual quality, and study definition, and must not describe the four names as strictly mutually exclusive scientific categories.

### Boundaries Between Feedback, Stimulation Tasks, and Neural Writing

A formal comparison must specify whether the information presented in the study comes from device status, decoding results, the task environment, or another actual information source, and must distinguish task cues, stimuli used to elicit recorded signals, and feedback.

D-07 addresses the stimulation channels of visual, auditory, and tactile selection paradigms; D-16 addresses the actual pathway by which feedback information returns to the user and its closed-loop role.

Neural stimulation by itself does not automatically mean that the system forms a bidirectional BCI or a closed loop. The formal draft needs to explain, on the basis of the specific system, the actual relationships among recording, decoding, execution, and stimulation, and must not directly equate stimulation-evoked perception, neuromodulation, and restoration of sensory function.

### Boundaries with Adjacent Curation Topics

- D-12: Discrete and continuous decoding outputs and device execution.
- D-15: Control authority, shared control, and assistive autonomy.
- R-13: Closed-loop feedback, learning, and adaptation.
- R-19: Neuromodulation, neurofeedback, and bidirectional brain–computer interfaces.
- R-27: Sensory feedback and sensory neuroprostheses.
- P-06: Coexistence of neural writing, sensory encoding, and stimulation recording.
- P-07: Human–machine co-adaptation, user autonomy, and cognitive load.

This note focuses on the comparison of feedback implementation, perception, and closed-loop validation; it does not duplicate maintenance of the complete structure of stimulation devices, sensory encoding mechanisms, or clinical safety specifications.

## Comparison Conditions and Evaluation Criteria

### Common Information and Task Conditions

Comparing across feedback channels first requires specifying whether the information fed back is the same, whether the feedback has corresponding task meaning, and whether users can perceive and understand the feedback under actual conditions.

| Comparison dimension | Conditions to be recorded in the formal draft |
| --- | --- |
| Feedback source | Device status, contact, movement, decoding results, or other actual variables |
| Information encoding | Discrete cues, continuous changes, spatial locations, or actual encoding forms |
| Feedback pathway | Presentation device, actual stimulation site, sensory channel, and interface |
| Sensory conditions | Participants' sensory function, perceptual ability, assistance conditions, and inclusion criteria |
| Feedback timing | Temporal definitions of data acquisition, encoding, presentation, perception, and task events |
| Interactive task | Control goal, device, stage at which feedback acts, and actual evaluation method |
| Comparison baseline | No feedback, existing feedback, or other actual settings in the study |
| Multi-channel relationships | Information redundancy, complementarity or conflict, and presentation synchronization conditions |
| Safety and burden | Actual usage conditions, risks, comfort, and duration |

If different channels convey different information, use different devices, or assume different task responsibilities, task results must not be attributed directly to the feedback channel itself.

### Candidate Evaluation of Perceptual Quality

| Candidate metric | Definition and limitations to be checked |
| --- | --- |
| Detectability | Whether the stimulus or cue is noticed, the experimental task, and the statistical method |
| Discriminability | Actual classes, positions, intensities, or other discrimination targets |
| Perceived location or extent | Reporting method, reference location, repeatability, and study conditions |
| Sensory quality | User descriptions, evaluation methods, and actual perceptual outcomes |
| Perceptual stability | Repeated measurements, sessions, observation periods, and definition of change |
| Comfort and acceptability | Scales, duration of use, participants, and dropout |

For neural stimulation studies, perceptual thresholds, sensory intensity, and other stimulation-related data are described in the literature only after the original evidence, actual ethical and safety scope of application have been verified; study parameters are not turned into stimulation operating protocols that can be self-administered.

### Timing and Closed-Loop Control Effects

Different time boundaries should be distinguished: occurrence of a device state, availability of feedback data, presentation of a cue or stimulus, user perception, and subsequent control actions. The time points actually measurable are subject to the study records; unobservable moments of user sensation must not be estimated independently.

| Evaluation level | Candidate metrics | Boundary to be specified |
| --- | --- | --- |
| Engineering feedback | Update frequency, presentation latency, and synchronization error | Not directly equivalent to user perception |
| Perceptual task | Detection, discrimination, and actual report | Does not automatically prove control benefit |
| Closed-loop function | Success rate, completion time, errors, and operating performance | Retain the task and other assistance conditions |
| User experience | Burden, comfort, usability, and preference | Not to be replaced by task scores |
| Long-term use | Perceptual stability, maintenance, risks, and usage outcomes | Requires a corresponding observation period |

Perceptual metrics, functional metrics, and clinical outcomes are not combined into a self-designed composite feedback-effect score.

## Core Technical Comparison

The table below is the verification matrix for the formal technical comparison; each cell describes a matter awaiting verification, not a validated technical attribute.

| Comparison dimension | Visual feedback | Auditory feedback | Haptic feedback | Neural stimulation feedback | Comparison conditions and limitations |
| --- | --- | --- | --- | --- | --- |
| Actual information | Visual presentation content to be verified | Sound encoding to be verified | Mechanical feedback information to be verified | Actual stimulation encoding to be verified | State whether the information is the same |
| Implementation configuration | Display device and interaction layout to be verified | Sound device and presentation conditions to be verified | Feedback device and contact conditions to be verified | Neural interface and stimulation pathway to be verified | Correspond to the real system version |
| User perception | Visual function and discrimination to be verified | Auditory function and discrimination to be verified | Tactile function and discrimination to be verified | Actually evoked perception to be verified | Based on participants' actual conditions |
| Timing | Presentation and updating to be verified | Playback and updating to be verified | Device response and updating to be verified | Stimulation recording and perception timing to be verified | Harmonize timing boundaries or state them explicitly |
| Closed-loop role | Task results to be verified | Task results to be verified | Task results to be verified | Task results to be verified | Retain the common task and baseline |
| Usage burden | Visual demands and experience to be verified | Auditory demands and experience to be verified | Wearing, contact, and experience to be verified | Interface, maintenance, and experience to be verified | Correspond to real user studies |
| Risks and limitations | Actual usage limitations to be verified | Actual usage limitations to be verified | Actual usage limitations to be verified | Stimulation safety, risks, and follow-up to be verified | Do not mix different risk definitions |

### Feedback Information and Encoding

The formal version needs to specify whether the feedback carries task-success cues, device position, contact events, force, or other actual state variables, and to record the true conversion process of information from measurement to presentation.

For continuous feedback, discrete event cues, and multi-level encoding, the actual variables, encoding definitions, updates, and user discrimination results should be checked. The fact that a device can present some kind of information does not imply that users can already understand or exploit that information reliably.

### Visual and Auditory Feedback

It is proposed to explain, separately on the basis of actual studies, the feedback content, presentation device, user attention and perception requirements, task timing, and real evaluation.

For visual feedback, the visual information of the task itself should be distinguished from additional feedback cues; for auditory feedback, sound cues, speech information, and other encodings used in the study should be distinguished. The formal comparison needs to check whether the feedback mode was changed within a common task, or whether information content or task difficulty were also changed.

Judgments about users' sensory function, environmental constraints, and long-term burden must be supported by corresponding evidence; the applicable population must not be inferred directly from the channel name.

### Mechanical Tactile and Force Feedback

The formal draft proposes to organize vibrotactile feedback (Vibrotactile Feedback), force feedback (Force Feedback), and other named implementations, checking the feedback device, actual contact location, feedback content, perceptual results, and task validation.

A distinction should be made among the mechanical variables output by the feedback device, the user's subjective perception, and actual functional performance. If a study uses external device states to generate tactile cues, the true source of that state and the encoding method should be stated.

Perceiving a certain external cue must not be directly equated with restoring natural touch or proprioception. The corresponding scientific relationship requires evidence from sensory representation and actual studies.

### Neural Stimulation Feedback and Sensory Neuroprostheses

It is proposed to organize original studies according to the actual stimulation interface location, stimulation target, information encoding, evoked perception, and closed-loop task.

The formal version should distinguish central or peripheral neural interfaces, specific stimulation implementations, and the sensations actually reported by users. Only when supported by the original study should the correspondence between evoked perception and contact, position, or other task variables be stated.

Evidence that stimulation produces perception, evidence of perceptual discrimination and repeatability, and evidence of actual task performance after adding feedback need to be presented separately. Short-term perceptual results cannot substitute for long-term safety or clinical functional benefit.

Research descriptions involving stimulation must retain ethical approval, applicable subjects, device conditions, and source limitations; stimulation thresholds, safety ranges, or human-use parameters must not be set independently, and stimulation configurations that can be directly executed must not be provided.

### Coexistence of Stimulation and Recording and Temporal Coordination

When a specific system performs neural recording and stimulation simultaneously, it is proposed to verify the actual recording and stimulation timing, interference or artifacts reported in the study, processing methods, effective recording range, and complete task results.

This part retains only the context needed for the feedback comparison. The mechanisms of stimulation–recording coexistence, artifact handling, and related open questions are maintained in detail by P-06 and the corresponding foundation nodes.

Without real systems and evidence, it must not be assumed that a certain processing method can eliminate all stimulation artifacts, nor that recording and stimulation can operate simultaneously under arbitrary conditions.

### Multi-Channel Feedback and User Adaptation

If a study uses vision plus touch, hearing plus other feedback, or an actual multi-channel combination, it should record separately each channel's information source, presentation timing, whether information is duplicated or supplemented, and whether corresponding ablation controls exist.

If user learning, feedback adjustment, and decoder updating occur simultaneously, the actual process should be retained. Only when the study can distinguish each factor may independent contributions concerning a single feedback channel or adaptation process be compiled.

## Key Studies and Evidence Differences

| Evidence type | Content to be extracted | Conclusion boundary |
| --- | --- | --- |
| Sensory and feedback method studies | Implementation, information encoding, actual perception, and conditions | Does not directly prove functional benefit |
| Perceptual evaluation studies | Participants, detection, discrimination, and repeatability | Does not represent complete closed-loop capability |
| Feedback comparisons on a common task | Same task, devices, information, baseline, and results | Limited to the actual comparison conditions |
| Multi-channel or ablation studies | Information in each channel, altered components, and results | Does not automatically determine the contributions in other combinations |
| Neural stimulation and recording studies | Actual interface, perception, recording, and study limitations | Does not automatically prove long-term safety |
| Human-factors and long-term use studies | Burden, preferences, maintenance, risks, and functional outcomes | Limited to actual subjects and observation periods |

### Direct Comparison and Functional Attribution

When compiling existing studies, it is proposed to verify the following questions:

1. Whether the objects of comparison undertake a common feedback task and have consistent or clearly describable information content.
2. Whether existing feedback, additional feedback, and completely different task conditions are distinguished.
3. Whether users' sensory abilities, practice, experimental order, and actual device configuration are recorded.
4. Whether perception, real closed-loop tasks, failures, and user experience are evaluated separately.
5. Whether feedback timing, system assistance conditions, and statistical uncertainty are retained.
6. Where neural stimulation is involved, whether the study conditions, ethical scope, and safety-evidence scope are clearly specified.

This is a candidate editorial evaluation framework for compiling studies; it does not constitute an actual human-subject study design, safety standard, or stimulation operation guide.

### Consistency Between Study Results and Sources

Participants, recording interfaces, feedback devices, encoding, tasks, comparison conditions, and results within the same study must come from the corresponding source. If a study contains multiple experiments or feedback configurations, the corresponding relationships should be retained separately.

Perceptual discrimination results from one study and task-improvement results from another must not be spliced into a single causal explanation. If there is no direct comparison or source support, condition differences should be presented truthfully.

Relevant original studies, actual system records, and safety materials have not yet been obtained, so the relative performance of feedback channels, perceptual stability, or functional benefit cannot be confirmed.

## Technical Trade-offs and Application Scenarios

The formal draft proposes to compile conditional feedback evidence around tasks with actual research grounding, such as screen interaction, augmentative communication, device operation, robotic-arm control, and sensory neuroprostheses.

For each context, verify separately the information users need, the available sensory conditions, feedback presentation constraints, closed-loop task effects, burden, and long-term use conditions. Multi-channel feedback should be described as having combined effects only when supported by corresponding studies.

For neural stimulation feedback, the actual implanted or stimulation interface, study subjects, clinical and ethical conditions, risks, and follow-up boundaries must be retained in particular. The ability to evoke perception does not allow inferring that overall feedback quality, functional value, or safety is superior to external presentation.

At present, no specific feedback channel combinations, encoding parameters, stimulation settings, or human-use protocols are recommended, nor is an overall ranking of the four feedback types made.

## Conditional Conclusions and Evidence Gaps

This round has clarified the distinct comparison levels of feedback information, sensory channels, and stimulation implementation routes, and established an evaluation framework for perceptual quality, temporal coordination, closed-loop function, human factors, and long-term safety.

The formal draft needs to obtain reviewed nodes on control and interaction, neural writing, feedback devices, sensory restoration, and related scientific questions, and to verify actual perception studies, common-task comparisons, and safety materials.

At present it is impossible to judge differences in perceptual quality, task effects, usage burden, or long-term safety among feedback modes. Insufficient materials reflect limitations in the knowledge input and evidence verification of this round, and do not equal a research gap in the field.

## Foundation Nodes and In-Depth Reading

Candidate foundation dependencies designated by Master Blueprint D-16:

- F/C07: Control and interaction foundations.
- F/M10: Neural writing and feedback technologies.
- F/H05: Neural stimulation and feedback actuators.
- F/A04: Sensory restoration.
- F/Q04: Neural writing and sensation.

Further verification may cover M-111 visual feedback design, C-023 primary somatosensory cortex, C-041 sensorimotor integration, Q-016 How does closed-loop latency affect control performance?, and actually existing nodes on auditory feedback, mechanical tactile feedback, neural stimulation, and sensory evaluation.

Related navigation topics are N/S6, N/T04, and N/A04; related curation notes are D-07, D-12, D-15, R-13, R-19, R-27, P-06, and P-07. The above is only a candidate sourcing scope; actual files and review status have not been confirmed, and no formal wikilinks are established.

## 关键文献与资料

This round has not obtained scientific materials capable of supporting conclusions about feedback mechanisms, perceptual performance, stimulation implementation, safety, or closed-loop function, so no table of scientific references is listed for now.

The editorial scope is based on D-16 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; the organization and evidence requirements are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_. The project documents above do not constitute scientific evidence for the effectiveness or safety of feedback or neural stimulation.
