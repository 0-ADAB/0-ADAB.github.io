---
publish: true
type: topic_review
title: "Cognitive States, Learning and Plasticity in BCIs"
description: "A scientific-foundations topic in BCIs organized around cognitive states, neuroplasticity, practice and feedback, and human–machine co-adaptation."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Cognitive States, Learning and Plasticity in BCIs

> **Topic guide:** This topic proposes to start from users' cognitive states and organize knowledge related to practice, learning, neuroplasticity, and feedback, helping readers distinguish changes in the person, changes in the model, and changes in task performance during brain–computer interaction.

> **Evidence boundary:** This note is a structural review draft. The Master Blueprint provides candidate knowledge objects and editorial boundaries; reviewed Foundation text and original scientific evidence have not yet been obtained. The content below is an explanatory framework proposed for construction, not a verified conclusion about mechanisms or effects.

## Topic Scope and Reading Goals

This topic focuses on cognitive states, practice, feedback, and adaptation during the use of brain–computer interfaces (Brain–Computer Interface, BCI). The reading goal is to understand how this knowledge should be organized and how the objects of change and evaluation conditions discussed in different studies can be distinguished.

The topic builds on R-03's foundations of task-related neural representation but shifts the focus to the user's states and learning during interaction. Specific decoding-algorithm updates, feedback-system implementations, and clinical rehabilitation outcomes are left to the corresponding technology and application topics.

## Foundational Knowledge Needed for Understanding

It is proposed to introduce neuroplasticity from knowledge of neurons and electrophysiology; introduce attention, workload, arousal, motor learning, and error monitoring from knowledge of neural representation and cognitive behavior; and then introduce human–machine co-adaptation, neurofeedback, operant conditioning, and sense of control from the foundations of control and interaction.

The formal text needs to establish conceptual boundaries among state, learning, plasticity, and behavioral performance. The definitions of these concepts and their interrelationships must rely on reviewed foundation nodes and evidence, and must not be inferred from names alone.

## Organizing Framework of the Topic

An explanatory order of "cognitive state → practice and learning → neuroplasticity → feedback and human–machine co-adaptation → state sensing and interaction applications" is adopted.

This order is a way of organizing the reading; it does not imply that universally applicable causal relationships have been established among cognitive state, neuroplasticity, and system performance.

## Core Specialist Content

### 1. Cognitive States and Task Conditions

This section proposes to take attention and selective attention, workload, and arousal and vigilance as the main knowledge objects, and to explain how cognitive-state research needs to define observation targets and experimental tasks.

The formal text should explain separately the state definition adopted in the study, task requirements, recorded signals, state labels, and validation method. For example, when organizing workload research, it is necessary to explain how workload is manipulated or measured; when organizing vigilance research, it is necessary to explain the observation period, behavioral task, and basis for state judgments.

It is proposed to inherit core knowledge from C-038, C-039, and C-040. A user must not be directly assumed to be in a particular definite cognitive state solely on the basis of a frequency band or classification output.

### 2. Practice and Motor Learning

The practice section proposes to center on motor learning in C-042 and, together with related concepts such as motor imagery, attempted movement, motor execution, and sensorimotor integration, to organize the reading background on how users participate in task training.

Research materials are proposed to be organized by initial performance, practice schedule, feedback conditions, repeated measurements, and retention or transfer evaluation. The formal text needs to distinguish performance changes within the same task from evidence of learning across time or across tasks, and to explain whether model updating or task adjustment occurs simultaneously.

If a study provides only performance changes during training, these should be described according to the evaluation scope of the original study, without being interpreted in advance as stable learning outcomes.

### 3. Neuroplasticity and Evidence of Learning

It is proposed to take C-018 neuroplasticity as the core dependency and to organize the explanatory relationships among studies of neural activity, neural-function changes, and training.

This section needs to verify evidence at three levels: what change the study recorded; how the study explains that change; and what kind of association or causal judgment the experimental design supports. For changes in neural signals, improvements in behavioral performance, and long-term changes in neural function, the measurement and evaluation basis should be identified separately.

An increase in decoding accuracy must not automatically be taken as proof of neuroplasticity, nor may findings from a specific task be generalized as a common mechanism underlying all BCI usage modes.

### 4. Feedback, Error Monitoring, and Human–Machine Co-adaptation

The feedback section proposes to address neurofeedback, operant conditioning, prediction error and error monitoring, human–machine co-adaptation, and sense of control.

To facilitate the organization of evidence, changes in studies are proposed to be divided into the following reading objects:

| Reading object | Research information to be extracted |
| --- | --- |
| User learning and adjustment | Task goals, feedback content, practice conditions, and evaluation of behavior or neural activity |
| Updating of the decoding model | Calibration conditions, update strategy, data used, and evaluation timing |
| Joint human–machine change | Whether the person and the model adjust simultaneously, and how their respective changes are recorded |
| Interactive experience | Sense of control, task burden, operating performance, and their evaluation conditions |

The above are editorial analysis dimensions, not a validated co-adaptation model. Specific closed-loop feedback and algorithm implementations are left to R-13 and D-14 and are not expanded in detail in this topic.

### 5. From Cognitive-State Sensing to Interaction Augmentation

It is proposed to use cognitive workload monitoring, fatigue and vigilance state monitoring, adaptive human–machine interfaces, and brain-controlled games and immersive interaction in F/A06 as the main application reading entry points.

Each application should explain the goal of state sensing, the actual observed information, how the system uses the output, task conditions, and evaluation evidence. Research related to disorders of consciousness needs to retain separately the study subjects, clinical context, and assessment boundaries, and must not be mixed with general workload or fatigue monitoring as the same kind of validation result.

Specific passive BCI and consciousness assessment studies are further organized by R-29.

## Current Understanding and Boundaries of Applicability

What this topic currently establishes is a reading framework that distinguishes cognitive states, user learning, neural changes, model updating, and interactive performance. Specific neural mechanisms, feedback effects, and cross-population generalization conclusions still need to be verified through reviewed nodes and corresponding studies.

Formal curation should retain the necessary qualifications such as task type, training period, feedback mode, model-update conditions, and study subjects. This draft does not offer scientific conclusions about training effects, neuroplasticity, or state-recognition accuracy.

## Foundation Nodes and In-Depth Reading

The following dependencies come from the Master Blueprint and belong to candidate mappings; node files and human review status have not yet been confirmed.

| Candidate group | Knowledge content proposed to be covered |
| --- | --- |
| F/C02 Neurons and electrophysiology | C-018 neuroplasticity and necessary electrophysiological background |
| F/C04 Neural representation and cognitive behavior | C-034 to C-036, C-038 to C-042, and C-044: task, state, learning, and error monitoring |
| F/C07 Foundations of control and interaction | C-076, C-079, and C-081 to C-084: feedback, co-adaptation, and interactive experience |
| F/A06 Cognitive-state sensing and interaction augmentation | A-029 to A-035: related applications and validation scenarios |

Further reading directions: R-03 neural representational foundations of movement, speech, and sensation; R-13 S6 review of closed-loop feedback, learning, and adaptation; R-29 passive BCI, cognitive-state monitoring, and consciousness assessment; D-14 comparison of individual calibration, transfer learning, and online adaptation. Formal wikilinks will be established after the review status of the nodes and curation notes has been verified.

## 关键文献与资料

Editorial basis: R-04 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_, the _Three-Stage Knowledge Organization Principles v1.0_, the _Topic Review Template v0.1_, and the _Knowledge Curation Agent Prompt v1.0_. The documents above are used to determine scope and production specifications, not as scientific evidence. At present no verifiable original scientific sources have been obtained, so scientific citations and a reference list are not generated for now.
