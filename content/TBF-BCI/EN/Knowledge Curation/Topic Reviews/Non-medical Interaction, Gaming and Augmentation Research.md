---
publish: true
type: topic_review
title: "Non-medical Interaction, Gaming and Augmentation Research"
description: "Organizes the topic around actual non-medical BCI tasks, interaction modes, gaming and immersive environments, multi-user collaboration, augmentation claims, and ethics and accessibility."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Non-medical Interaction, Gaming and Augmentation Research

> **Topic introduction:** Centered on actual non-medical interaction tasks, this topic organizes brain-controlled games, immersive experiences, adaptive interfaces, multi-user collaboration, and augmentation research. The emphasis is not on listing novel concepts, but on judging what role brain signals actually play in a system and whether real studies support claims of interaction value, improved experience, or enhanced ability.
>
> **Evidence boundary:** This is an in-depth structural review draft. Candidate applications, control methods, and governance issues are organized according to the master blueprint; reviewed Foundation main text and original scientific evidence have not yet been obtained. Verified enhancement effects, product performance, market conditions, or legal conclusions are not provided below.

## Topic Scope and Reading Objectives

The main objects are A-032 adaptive human–machine interfaces, A-033 brain-controlled games and immersive interaction, A-034 multi-user collaboration and brain-signal interaction (extended), and A-035 BCIs for augmentation tasks (extended), with A-029 and A-030 state monitoring as necessary background.

R-29 covers cognitive-state estimation and consciousness assessment; R-20 covers multimodal fusion; R-24 covers external device control; R-13 covers feedback and adaptation. This article centers on actual non-medical tasks and their evidence, without conflating consumer products, research prototypes, functional demonstrations, and verified ability enhancement.

## Foundational Knowledge Needed for Understanding

Core dependencies are F/C01 Domain Boundaries and Classification, F/C07 Control and Interaction Foundations, F/M09 Output Mapping and Assistive Execution, F/A06 Cognitive State Sensing and Interaction Enhancement, and F/Q07 Ethics, Industry and Accessibility.

Key items to verify are active, reactive, and passive interaction in C-004; hybrid BCIs in C-005; synchronous and asynchronous control in C-006; open-loop and closed-loop in C-007; and control, shared autonomy, adaptation, feedback, sense of control, and the speed–accuracy tradeoff in C-074 to C-084. Supplementary verification covers cognitive, evaluation, and governance concepts in F/C04, F/C09, and F/C10.

The formal main text must distinguish brain-signal input, conventional control input, device assistance, task performance, experience evaluation, and genuine changes in ability.

## Topic Organization Framework

A reading order is adopted: "purpose and setting → interaction mode → tasks and commands → games and immersive environments → adaptation and collaboration → augmentation claims → comparative evaluation → governance and deployment."

This order is not a product-maturity scale, nor does it assume that non-medical applications are inherently safer than medical ones. Different tasks and actual systems must be verified separately.

## Core Professional Content

### 1. Scope and Tasks of Non-medical Settings

| Candidate application | Reading responsibility of this topic |
| --- | --- |
| A-029 workload monitoring | Connects to R-29; verify state input |
| A-030 fatigue and alertness monitoring | Connects to R-29; does not undertake safety determinations |
| A-031 communication and assessment in disorders of consciousness | Medical-adjacent topic, left to R-29 |
| A-032 adaptive human–machine interfaces | State information and interface adjustment |
| A-033 brain-controlled games and immersive interaction | Actual operation and experience evaluation |
| A-034 multi-user collaboration (extended) | Individual input, joint decision-making, and tasks |
| A-035 augmentation tasks (extended) | Definition of augmentation, comparison, and evidence limits |

Non-medical uses should be described according to actual goals, users, environments, and outputs. A device being called consumer-grade, entertainment, or augmentation does not confirm its actual functions, risks, or applicable scope.

### 2. Interaction Modes and User Participation

Relevant definitions in F/C01 will be used to verify whether the system uses active commands, stimulus selection, state sensing, or a hybrid approach.

Formal articles must explain whether the user issues commands intentionally, whether sustained attention to stimuli is required, whether the system estimates state automatically, and how it responds. For synchronous and asynchronous control, actual task conditions, no-control states, and definitions of erroneous operation must be retained.

The same game or interface may contain several interaction mechanisms; describe them according to the actual data flow rather than inferring interaction type from the application's name.

### 3. Task Goals, Control Commands, and Actual Operation

Background is intended from discrete and continuous control in C-074, selection confirmation and dwell-time control in M-101, cursor trajectory mapping and gain adjustment in M-102, and virtual-environment command mapping in M-109.

| Reading stage | Actual conditions to be verified |
| --- | --- |
| User goal | Game rules, operation, or interaction task |
| Neural model | Actual predicted object, input, and output |
| Command | Target selection, action, or state |
| Assistive control | Conventional input, automation, and environmental information |
| Execution | Actual changes in the game or interface |
| Feedback | Information received by the user and error handling |

This table is not a game-design specification. Formal cases must verify whether the user can truly control the corresponding action through neural input, and record the contributions of non-brain signals, automation, and conventional inputs.

### 4. Candidate Research Settings for Brain-Controlled Games

With A-033 as the core, actual research entry points are intended to be organized separately for selection-based games, continuous-control games, and state-driven games.

It must be verified how task rules, user participation, training arrangements, actual commands, and completion conditions relate to model predictions. If a game also uses a keyboard, controller, eye tracking, or other inputs, their specific roles must be retained.

In-game scores, task completion, sense of control, and subjective enjoyment are distinct evaluation objects. An improvement in one game metric alone must not be taken as evidence of enhanced neural control ability or overall cognitive ability.

### 5. Immersive Interaction and Virtual Environments

Virtual tasks, environment presentation, control, and feedback are intended to be organized around A-033, M-109, and candidate feedback methods in M-111 to M-113.

Formal instances must verify the environment actually seen or perceived by the user, the role of neural input, actual device actions, task completion, and subjective experience. Visual, auditory, haptic, and other immersive feedback devices should each retain their actual purpose.

Control capability within a virtual scene must not be directly extrapolated to real-world device operation. Burden, comfort, and safety issues are described only when actual research evidence is obtained; no uniform usage duration or stimulation configuration is provided.

### 6. Adaptive Human–Machine Interfaces

With A-032 as the core, this section is intended to take over workload, alertness, and other candidate state estimates from R-29.

| Reading direction | Evidence to be verified |
| --- | --- |
| State input | Specific signals, labels, and model evaluation |
| Interface adjustment | What actually changed, when, and under what conditions |
| User control | Ability to confirm, override, or cancel adjustments |
| Task outcome | Correctness, time, errors, and actual goals |
| Subjective experience | Actual burden, usability, and user feedback |

Monitoring-model performance and adaptive-interface effectiveness must be evaluated independently. Verify whether the study includes a fixed interface or other comparable condition; state-prediction results do not directly prove an adaptive interface is better.

### 7. Hybrid Input and Assisted Autonomy

Supplementary entry points are intended from C-005, C-078, shared-autonomy control algorithms and assistance strategies in M-104, and multimodal feature fusion in M-091.

Formal articles should distinguish the roles of brain signals, eye movement, motor activity, conventional input, environmental information, and automation rules in the actual task, and verify for each whether it participates in prediction, selection confirmation, or execution.

When a system uses multiple inputs, overall interaction effectiveness cannot be attributed directly to neural information. If a study claims added value from brain signals, the corresponding baseline or ablation must be verified. Specific fusion methods are handled by R-20; comparisons of control methods by D-15.

### 8. Multi-User Collaboration and Brain-Signal Interaction (Extended)

An exploratory research entry is retained under A-034.

The formal main text must record each participant's task, individual signals, model output, joint rules, information presentation, and actual collaborative results. Multiple users controlling the same environment separately, joint decision-making, and other actual brain-signal interaction modes must be distinguished.

The mere simultaneous presence of multiple users' signals does not establish direct thought transfer between participants. Any claim about information-exchange capability must specify transmitted content, channel, task, and independent verification.

If an actual study involves one party receiving information and another outputting information, explain it according to the real interface and presentation method, without expanding terminology into unverified brain-to-brain communication capability.

### 9. Definition and Comparison Conditions of Augmentation BCIs (Extended)

A-035 serves as the candidate entry, combined with Q-045 Fairness and Social Risks of Augmentation BCIs to organize research boundaries.

| Candidate claim | Conditions requiring verification |
| --- | --- |
| Adds an interaction modality | Actually added function and user operation |
| Improves specific task performance | Baseline, comparison conditions, results, and uncertainty |
| Improves user experience | User evaluation, task, and assistance conditions |
| Produces lasting ability change | Independent evaluation, retention, and transfer |
| Has broad augmentation value | Applicable scope, long-term evidence, and limitations |

This table is not a formal augmentation classification or maturity scale. Formal articles must specify the comparison baseline, claimed ability, and measured object, distinguishing task completion with a device from a change in the user's own ability.

Short-term experiments or novel interaction modes must not be used to infer general improvements in memory, attention, or intelligence.

### 10. Learning, Feedback, and Long-Term Interaction Burden

Core background is intended from human–machine co-adaptation in C-079, neurofeedback in C-081, operant conditioning in C-082, and sense of control and body ownership in C-083, with F/M08 included as needed.

Formal studies should record user learning, model calibration, interface or task changes, and feedback rules. Improved experience, task familiarity, and ability change with independent evidence must be distinguished.

For repeated wearing, training burden, fatigue, and interruptions, retain actual study conditions; a single short session cannot establish long-term usage value. Detailed adaptation issues are handled by R-13 and P-07.

### 11. Evaluation of Non-medical Interaction and Conventional-Input Baselines

Relevant metrics and validation methods from F/C09 and F/M12 are intended to be supplemented.

| Evaluation direction | Actual conditions to be retained |
| --- | --- |
| Decoding | Labels, model, independent testing, and evaluation |
| Control | Command correctness, time, false triggers, and rejections |
| Task | Success, failure, assistance, and actual rules |
| Experience | Usability, sense of control, burden, and evaluation tools |
| Augmentation | Comparison baseline, measured object, retention, and transfer |
| Continued use | Device setup, maintenance, calibration, and actual environment |

If a study compares a BCI with conventional input, retain the specific devices, users, tasks, and assistance conditions. Game enjoyment, interaction novelty, and performance improvement must not substitute for one another. No product rankings or purchasing advice are provided here.

### 12. Privacy, Consent, Responsibility, and User Autonomy

The seven candidate issues in F/Q07 are organized according to actual non-medical uses:

| Candidate issue | Governance scope to be verified in this article |
| --- | --- |
| Q-042 neural data control | Collection, authorization, uses, and user control |
| Q-043 valid informed consent | Actual participation conditions and applicable ethical requirements |
| Q-044 responsibility for errors and autonomy | Automated decisions, control authority, and error handling |
| Q-045 fairness and social risks of augmentation | Accessibility, usage conditions, and actual evidence |
| Q-046 lifecycle cost | Equipment, maintenance, and usage burden |
| Q-047 payment and regional accessibility | Service conditions related to real applications |
| Q-048 prototypes, products, and indications | Distinguishing actual research and product identity |

Candidate governance concepts in C-112 to C-119 are intended to be combined. For workplace, educational, or other non-medical settings, verify whether participation is voluntary and how state information and decision authority are used; neural-data inferences must not be treated as objective personality or ability assessments.

No specific legal conclusions are provided here. Actual responsibility, permissions, and data-processing rules must be verified against region, date, official documents, and research conditions.

### 13. Boundaries Between Real Deployment and Research Prototypes

Formal articles must separately verify laboratory demonstrations, research systems, actual products, and long-term user-use evidence. Identify the specific device version, functions, task limitations, support conditions, and original validation materials.

Possessing a certain interface or software module does not prove that a product can implement all applications in the blueprint. No product specifications, evaluations, or original studies have been obtained, so current market status, prices, performance, or commercial deployment are not reported.

### 14. Subsequent Organization of Representative Studies

Reviewed real studies are intended to be selected separately for adaptive interfaces, games and immersive interaction, multi-user collaboration, and augmentation tasks. Each case should record actual objects, tasks, neural input, auxiliary information, system output, comparison conditions, evaluation, and limitations.

The master blueprint does not directly provide complete original studies sufficient to verify the above applications for this topic. No completed representative-study section is established for now. If new technical objects need to be added, report them to Foundation rather than adding them unilaterally here.

## Current Understanding and Applicability Boundaries

This draft establishes a candidate organizational framework covering non-medical interaction, games, immersive environments, adaptive interfaces, multi-user collaboration, and augmentation research, addressing tasks, interaction modes, assistive contributions, evaluation, and governance.

The capability, performance, augmentation effects, commercial status, and long-term use value of specific systems cannot yet be verified. Formal curation must retain actual tasks, comparison conditions, assistive contributions, and evidence limits, and keep the extended markers for multi-user and augmentation directions.

## Foundation Nodes and Further Reading

| Candidate group | Knowledge it is intended to cover |
| --- | --- |
| F/C01 Domain Boundaries and Classification | Relevant interaction definitions in C-001 to C-009 |
| F/C07 Control and Interaction Foundations | C-074 to C-084 |
| F/M09 Output Mapping and Assistive Execution | M-101, M-102, M-104, M-109, M-110, etc. |
| F/A06 Cognitive State Sensing and Interaction Enhancement | A-032 to A-035 as the focus |
| F/Q07 Ethics, Industry and Accessibility | Q-042 to Q-048, selected by actual relevance |
| F/C04, F/C09, F/C10 (supplementary candidates) | Cognition, evaluation, and governance |
| F/M07, F/M08, F/M10, F/M12 (supplementary candidates) | Fusion, adaptation, feedback, and validation |

All of the above are candidate dependencies awaiting verification. Subsequent reading directions: R-04, R-12, R-13, R-15, R-16, R-20, R-24, R-29, R-33; D-08, D-15, D-16; P-04, P-07, P-10, P-11, P-12. Candidate navigation entry N/A07.

## 关键文献与资料

Editorial basis: R-30 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; Knowledge Curation Agent Prompt v1.0. The above materials serve only to determine scope and production norms and do not constitute evidence of scientific effects, product capability, or legal basis. Reviewed Foundation main text and original materials are still lacking; no fabricated citations or reference table are generated.
