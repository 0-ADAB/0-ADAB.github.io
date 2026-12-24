---
publish: true
type: technical_comparison
title: "Functional Replacement vs. Rehabilitation-Training BCIs"
description: "Distinguishes online device assistance from post-training functional recovery around functional substitution, assistive use, and rehabilitation-training goals for brain–computer interfaces, along with tasks, clinical outcomes, comparator designs, and long-term follow-up; currently a structural review draft."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Functional Replacement vs. Rehabilitation-Training BCIs

> **Comparison objective:** With target population, intended use, system role, tasks, and evaluation time points specified, understand the organizational differences between functional-substitution and rehabilitation-training brain–computer interfaces, and distinguish assistive function while the device is in use from functional change after training ends.
>
> [!warning] Draft status
> This draft is organized according to D-18 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Actual Foundation node text, review records, and original scientific evidence have not yet been obtained. The populations, tasks, candidate metrics, and study designs below are editorial scopes awaiting verification; they do not represent confirmed therapeutic mechanisms, clinical efficacy, or rehabilitation recommendations.

## Comparison Scope and Objects

### Organized by Functional Goal, Not by Device or Algorithm

This note addresses two candidate application directions for brain–computer interfaces (Brain–Computer Interface, BCI): functional substitution (Functional Substitution) and rehabilitation-oriented training (Rehabilitation-oriented Training).

| Candidate direction | Question this note intends to answer | Core evaluation objects |
| --- | --- | --- |
| Functional substitution | While using the system, how does the user accomplish a target task that was previously difficult? | Actual function and independent use under device assistance |
| Rehabilitation-oriented training | After training, has the user's own function changed with supporting evidence? | Post-training functional outcomes, maintenance, and real-life performance |
| Mixed use (as needed) | Does the same system serve both immediate assistance and training goals? | Verify assistive effects and post-training effects separately |

The above classification is an editorial scope of the master blueprint and does not presuppose that all studies use the same terminology. The formal version must determine specific assignment on the basis of study purpose, actual intervention content, and outcome definitions.

The same device or paradigm may serve different goals in different studies. One cannot classify a study as functional substitution or rehabilitation training solely from the use of Functional Electrical Stimulation (Functional Electrical Stimulation, FES), exoskeletons, robots, or virtual feedback.

### Target Populations and Tasks

The formal version intends to organize different target populations and functional needs, such as motor impairment and communication impairment, according to actual study inclusion criteria. Stroke and spinal cord injury are candidate populations to be confirmed against real nodes and studies, not clinical indications proposed by this draft.

Disease or injury type, stage, functional level, concomitant interventions, actual study tasks, and participant differences must be retained. Different populations and different functional goals should be discussed separately; no unified efficacy ranking is constructed.

### Adjacent Curation Boundaries

- D-19: Conditional comparison of BCI with conventional augmentative communication and rehabilitation approaches.
- D-20: Comparison of technical performance metrics and clinical outcome metrics.
- R-07: Clinical target populations and rehabilitation foundations for BCI.
- R-24, R-25: Specific applications of motor assistance and functional reconstruction.
- R-26: BCI rehabilitation in stroke and spinal cord injury.
- P-09: Differences among functional improvement, assistive substitution, and clinical evidence.

This note focuses on comparing the two application goals and their evaluation logic, without duplicating disease-specific treatment guidelines, device operating procedures, or clinical intervention prescriptions.

## Comparison Conditions and Evaluation Criteria

### Study Objects and Shared Conditions

| Comparison dimension | Content to be verified in the formal text |
| --- | --- |
| Target population | Disease or injury, stage, functional level, and inclusion/exclusion criteria |
| Intended use | Functional assistance, training, recovery, or the combination actually stated in the study |
| Technical implementation | Neural recording, decoding, output execution, and feedback configuration |
| Task | Actual target movement, communication, or other functional activity |
| Usage state | Whether the device is worn or connected, and whether other personnel assist |
| Intervention schedule | Actual training content, frequency, duration, and concomitant interventions |
| Comparator conditions | Usual care, other training, alternative feedback, or the actual comparator used |
| Evaluation time points | Baseline, during training, after training, and follow-up |
| Outcomes | Technical, task-functional, clinical, life-participation, and safety metrics |
| Statistical scope | Number of participants, missing data, dropout, and analysis population |

A formal comparison should apply appropriate evaluation methods to each goal. An assistive system cannot be required to prove recovery after device removal, nor can online device assistance alone prove a rehabilitation-training effect.

### Device State and Evaluation Time Points

| Evaluation state | Question to be verified | Conclusion it cannot replace |
| --- | --- | --- |
| Pre-use baseline | Participant's original function, conventional assistance, and measurement conditions | Future long-term outcome |
| During BCI use | Actual device assistance, task, and output result | User's own function after device removal |
| Post-training evaluation | Whether the device participated in evaluation, actual functional change, and comparator | Long-term maintenance and transfer to daily life |
| Follow-up | Follow-up duration, device state, other treatments, and actual outcomes | Efficacy beyond the observation period |
| Daily use | Setting, support personnel, frequency of use, and independence | Applicability to uncovered populations |

For post-training evaluation, one must state whether the device was switched off, removed, or still providing support. If a study does not specify device state, do not presume that what was measured is device-independent recovery.

### Candidate Evaluation for Functional Substitution

| Metric direction | Specific definitions to be recorded |
| --- | --- |
| Task success | Actual target, completion criterion, failures, and timeouts |
| Operational efficiency | Complete operation time, error correction, preparation, and waiting |
| Independence | User's actual control scope, assistance modules, and personnel support |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] | Interruptions, false triggers, failure recovery, and usable time |
| Actual use | Daily tasks, usage frequency, settings, and functional accessibility |
| User experience | Burden, comfort, preference, and actual evaluation tools |

### Candidate Evaluation for Rehabilitation Training

| Metric direction | Specific definitions to be recorded |
| --- | --- |
| Level of functional impairment | Specific scale or measurement definition, scoring, and applicable population |
| Activity ability | Actual movement or task, assistive conditions, and evaluation protocol |
| Clinical change | Baseline, post-training result, comparator, and uncertainty |
| Functional maintenance | Follow-up duration, evaluation state, and other interventions |
| Transfer to daily life | Daily activities, participation, and actual measurement methods |
| Safety and tolerability | Adverse events, dropout, fatigue, and study limitations |

The formal version may verify the Fugl-Meyer Assessment (Fugl-Meyer Assessment, FMA), Action Research Arm Test (ARAT), or other tools actually used in studies, but must not presuppose that these scales apply to all injuries, populations, and research purposes.

Scale-score change, statistical significance, and clinical significance should be verified separately. A universal Minimal Clinically Important Difference (Minimal Clinically Important Difference, MCID) for all populations must not be set by the author.

## Core Technical Comparison

The table below is a comparison matrix of application goals awaiting verification; it does not represent verified system properties, mechanisms of action, or efficacy differences.

| Comparison dimension | Functional substitution: to be verified | Rehabilitation training: to be verified | Comparison conditions and limitations |
| --- | --- | --- | --- |
| Primary goal | Functional task under device assistance | Functional change and maintenance after training | Based on the original study's goal |
| User task | Selection, operation, or actual assisted activity | Training tasks, movement practice, and feedback | Retain task conditions |
| System role | Decoding, execution, and actual assistance | Training feedback, movement synergy, and real intervention | Do not classify by device name |
| Usage cycle | Actual assisted use and maintenance | Training schedule, completion, and follow-up | Record actual scope of use |
| Primary outcome | Online function, task, and independence | Functional scales, activity, and follow-up change | Distinguish device state and time point |
| Comparator baseline | No device, conventional assistance, or other actual condition | Conventional treatment or other actual intervention | Check what support the comparator received |
| Attribution of effect | Neural decoding, device assistance, and other components | Training, natural change, and concomitant treatment | Attribute only on the basis of appropriate comparators |
| Real use | Setting, personnel support, maintenance, and usability | Post-training daily activities and functional maintenance | Do not extrapolate from a single task |
| Safety | Actual device and usage risks | Actual training and intervention risks | Retain adverse events and dropout |

### Functional Substitution and Immediate Assistance

The formal version intends to organize actual cases by specific functional need, user input, neural decoding, device execution, assistance authority, and feedback.

For brain-controlled cursors, robotic arms, mobility assistance, or other tasks, one must specify which variables the user directly controls, which steps the device completes automatically, and whether researchers provide additional help.

Evidence of task completion should correspond to actual device state. Completing an assisted task does not justify inferring that the participant's own neural or motor function has recovered.

### Rehabilitation Training and Evidence Related to Functional Recovery

The formal version intends to organize training tasks, feedback or execution methods, training cycle, co-intervention, and actual functional evaluation on the basis of actual intervention studies.

If [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity|Neuroplasticity]], sensorimotor integration, or other physiological explanations are involved, they should rely on corresponding foundational knowledge and actual research evidence. A scale improvement, EEG change, or the presence of feedback does not justify inferring that a specific neural mechanism has been confirmed.

Training-related neural signal changes, behavioral performance, and clinical functional improvement should be presented separately. Substantive relationships among these changes are organized only where corresponding sources support them.

### Online Device Effect vs. Function After Removal

The plan is to establish, for named studies, a correspondence between device state and outcome: function while the device is used, measurements before and after training under the same criteria, measurements after stopping or removing the device, and actual function during follow-up.

If a study reports both assisted tasks and post-training results, retain its participants, test conditions, and timing separately; do not merge them into one efficacy metric.

For functional evaluations that still depend on the device or personnel support, the actual support conditions must be stated explicitly to avoid describing assisted performance as fully independent own function.

### Training Content, Actual Exposure, and Concomitant Interventions

The formal version needs to verify the reported training duration, training tasks, actual completed volume, effective practice scope, rest, and assistance arrangements.

Distinguish prescribed arrangements from actual completion, while retaining conventional rehabilitation, other treatments, and personnel support. If the intervention and control groups differ in training dose, attention, or device assistance, state this truthfully and do not attribute all results to the BCI component by default.

This section only organizes completed research arrangements and does not formulate individual rehabilitation frequency, training intensity, or treatment plans.

### Mixed Goals and Contribution of the Complete System

For named systems with both assistive and training goals, verify functional effect during use, post-training outcome, and subsequent maintenance separately.

Where FES, robotics, sensory feedback, or shared control is combined, clarify the actual role of each component and the comparator design. When there is no independent component evidence, describe the entire intervention or system as the object of the result.

## Key Studies and Evidence Differences

### Evidence Types and Conclusion Levels

| Evidence type | Content to be extracted | Conclusion boundary |
| --- | --- | --- |
| Engineering and feasibility study | System, task, actual completion, and technical limitations | Does not directly prove clinical efficacy |
| Functional assistance study | Device state, task performance, independence, and failures | Does not prove post-training functional recovery |
| Single-group pre/post training study | Baseline, intervention, outcome change, and concomitant factors | Does not automatically establish causal efficacy |
| Controlled intervention study | Grouping, actual comparator, intervention dose, outcomes, and statistics | Limited to the studied objects and protocol |
| Mechanism study | Neural or physiological indicators, corresponding hypotheses, and verification | Does not replace clinical functional outcomes |
| Follow-up and real-use study | Maintenance, daily activities, usage burden, and safety | Do not extrapolate beyond the observation scope |

### Comparability Verification for Intervention Studies

The formal version should check whether the actual study design states allocation method, baseline differences, comparator intervention, evaluator blinding, sample size, follow-up, dropout, and missing data.

For rehabilitation studies, it is especially necessary to distinguish technical performance during training from the primary clinical outcome after training, and to record whether the study prespecified evaluation times and endpoints. If such information is absent, retain the limitation truthfully.

For studies reporting within-group improvement, do not interpret improvement on its own as superior to a comparator; for studies reporting between-group differences, still check the actual comparator content, estimate, and uncertainty.

### Study Result Extraction

Each actual study intends to retain the following information: study identity, target population, functional goal, system configuration, training or assistance schedule, co-intervention, comparator, device state, primary and secondary outcomes, evaluation time points, actual results, adverse events, dropout, and limitations.

When a paper contains multiple time points or multiple scales, record the corresponding results separately, avoiding retention of only the most favorable metric or merging different results into an unverified composite efficacy.

Study full texts were not obtained in this round, so actual clinical evidence, direct comparison results, maintenance duration, and effect mechanisms for the two application types cannot be confirmed.

## Technical Trade-offs and Applicability Scenarios

The formal version intends to organize applicability conditions for both application types separately, starting from actual functional needs, user goals, assistive-device dependence, training burden, and available research evidence.

Evaluation priorities for functional substitution are intended to focus on actual function under device use, control authority, reliability, and usage burden; those for rehabilitation training are intended to focus on functional change with explicit comparators and evaluation time points, maintenance, safety, and training completion.

These are editorial evaluation priorities, not conclusions proving that one application type is more suitable for a given population.

For mixed use, verify immediate assistance and post-training results separately; neither may be used to prove that the other goal has been achieved.

This round offers no specific clinical selection, training dose, device prescription, or efficacy promise.

## Conditional Conclusions and Evidence Gaps

This round has clarified the candidate organizational scope for functional substitution, rehabilitation training, and mixed use, and established a comparison framework for device state, evaluation time points, functional metrics, intervention comparators, and long-term follow-up.

The formal version needs to obtain reviewed foundational nodes on clinical and rehabilitation foundations, motor and functional substitution, rehabilitation and functional recovery, experimental and clinical evaluation, and relevant named studies, and to verify the functional goals and evidence of actual studies.

At present, the actual efficacy, relative functional value, long-term maintenance, and population applicability of the two application types cannot be determined. Insufficient knowledge and evidence input in this round does not mean that corresponding research is absent from the field.

## Foundation Nodes and Further Reading

Candidate foundational dependencies designated by D-18 of the master blueprint:

- F/C08: Clinical and rehabilitation foundations.
- F/A02: Motor function and functional substitution.
- F/A03: Rehabilitation and functional recovery.
- F/M12: Experiments, benchmarks, and clinical evaluation.
- F/Q06: Clinical and real-world settings.

Related navigation entries are N/A02, N/A03, N/E05; related curation entries are D-19, D-20, R-07, R-24, R-25, R-26, R-32, and P-09.

One may further verify actually existing nodes on clinical functional impairment, motor assistance, rehabilitation training, clinical scales, intervention studies, and long-term follow-up. Actual files, review status, and sources have not been confirmed, and no formal Obsidian wikilinks are created.

## References

No original scientific materials supporting functional-substitution effects, rehabilitation mechanisms, clinical outcomes, or long-term maintenance were obtained in this round, so no scientific reference table is listed.

Editorial scope is based on D-18 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; organizational and evidence constraints are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above project documents do not constitute scientific evidence of clinical effectiveness or safety.
