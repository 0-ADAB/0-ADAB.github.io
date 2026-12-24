---
publish: true
type: topic_review
title: "Neuromodulation, Neurofeedback and Bidirectional BCIs"
description: "Organizes the boundaries and evidence framework of related technologies around brain information read-out, neural write-in, feedback pathways, modulation targets, sensory restoration, and neural state regulation."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Neuromodulation, Neurofeedback and Bidirectional BCIs

> **Topic introduction:** Starting from the direction of brain information interaction, this topic organizes reading relations among neural read-out, neural write-in, neurofeedback, and neuromodulation, with sensory restoration and neural state regulation as two important application directions. The focus is on clarifying what a system measures, what it outputs, where information returns, and what evidence can support claims of a closed-loop or bidirectional interface.
>
> **Evidence boundary:** This is a deepened structural review draft. Candidate concepts, technologies, actuators, and applications are organized according to the master blueprint; reviewed Foundation main text and original scientific evidence have not yet been obtained. The organizational dimensions below are not a formal scientific classification, and no treatment plans, stimulation parameters, safety limits, clinical efficacy, or regulatory approval judgments are provided.

## Topic Scope and Reading Objectives

This topic focuses on the connections and boundaries among neuromodulation, neurofeedback, and bidirectional brain–computer interfaces (BCIs). Readers should be able to distinguish, based on the information direction, feedback targets, modulation goals, and research evidence of real systems, among read-out-only interactions, closed loops with external feedback, direct neural write-in, and actual implementations combining read-out and write-in.

The blueprint retains candidate reading entries for neuromodulation and adjacent technologies related to brain information interaction. This note does not expand into a general textbook of neural stimulation or disease treatment, nor does it classify all neural stimulation, neural prostheses, neurofeedback, and closed-loop medical devices as the same kind of BCI.

R-04 covers cognitive learning and plasticity background, R-12 covers output execution, R-13 covers feedback, learning and adaptation, and R-27 covers sensory feedback and sensory neural prostheses. R-19 focuses on the connection among technical boundaries, information directions, and application goals.

## Foundational Knowledge Needed for Understanding

Conceptual dependencies are F/C01 Domain Boundaries and Classification and F/C07 Control and Interaction Foundations; method and device dependencies are F/M10 Neural Write-In and Feedback Techniques and F/H05 Neural Stimulation and Feedback Actuators; application dependencies are F/A04 Sensory Restoration and F/A05 Neural State Regulation.

Priority verification targets include C-001, C-003, C-007, C-008, and C-009 for definitions of BCI, information direction, open/closed loops, neural prostheses, and neuromodulation boundaries, plus C-076, C-079, C-080, C-081, C-082, and C-083 for background on feedback, learning, and experience.

Formal main text must separately define brain information read-out, direct neural write-in, perceptual feedback, and control and modulation targets. Scientific meanings must not be substituted merely because terms look similar:

## Topic Organization Framework

An explanatory order is adopted: "concepts and boundaries → information directions and feedback paths → write-in methods and actuators → information encoding and recording coordination → sensory restoration → neural state regulation → actual verification and long-term boundaries."

Classification perspectives include information direction, target of action, feedback mode, task purpose, and research evidence. These dimensions may overlap; it is not presupposed that all closed-loop systems have direct neural write-in, nor that all neuromodulation systems include brain-activity read-out.

## Core Professional Content

### 1. Conceptual Boundaries between BCIs and Adjacent Technologies

Necessary background is planned from the ten concepts of F/C01, focusing on the following knowledge objects:

| Concept entry | Boundary to be verified in the formal text |
| --- | --- |
| C-001 Brain–Computer Interface | Definition and scope of interaction between brain information and external systems |
| C-003 Information Interaction Direction | Actual meaning of read-out, write-in, and bidirectional interaction |
| C-007 Open Loop and Closed Loop | Feedback target, control goal, and information return relation |
| C-008 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Neural Prosthesis\|Neural Prosthesis]] | Functional goal, interface target, and relation to BCI |
| C-009 Boundary between Neuromodulation and BCI | Relation among stimulation, sensing, regulation, and brain information interaction |

Also verify invasiveness, active/reactive/passive interaction, hybrid interfaces, and synchronous/asynchronous modes as needed. These dimensions cannot replace one another.

For example, a formal article should separately verify whether a study read out brain signals, generated neural stimulation, varied stimulation in response to sensed results, and had a specific information-interaction purpose. A system must not be classified as a bidirectional BCI merely because it is named "closed-loop," "feedback," or "stimulation."

### 2. Information Direction, Closed-Loop Goals, and Actual Feedback Paths

Reading is planned to be organized by where information originates, how it is transformed, and where it returns in an actual system.

| Reading perspective | System relation to be verified |
| --- | --- |
| Brain information read-out | Neural recording, representation, decoding, and output |
| External feedback | How device or task results return to the user through an interface |
| Neural write-in | How external information or control goals are linked to neural stimulation |
| Bidirectional interaction | Whether read-out and write-in jointly participate in an actual task or system process |
| State regulation | Sensed variables, target state, stimulation output, and feedback verification |

These are editorial entries for examining different systems, not verified mutually exclusive technical categories. A real system's closed loop may involve different objects such as the user, device controller, model, or neural state, and these must be verified separately.

This section builds on the feedback-path discussion of R-13, avoiding describing device-internal closed loops, user behavioral feedback, model updates, and neural-stimulation feedback as the same mechanism.

### 3. Conventional Sensory Feedback and Neurofeedback

M-111 Visual Feedback, M-112 Auditory Feedback, and M-113 Vibrotactile and Tactile Feedback are candidate conventional feedback methods; C-081 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]], C-082 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Operant Conditioning|Operant Conditioning]], and M-028 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experimental Paradigms and Task Design/Neurofeedback Training Paradigm|Neurofeedback Training Paradigm]] provide training-related background.

Formal main text needs to distinguish what information is presented to the user, what the user's task is, what target variable the system measures, and how the study evaluates training or control effects.

For neurofeedback studies, verify the signals and features used, feedback rules, training targets, control conditions, and result evaluation. Displaying neural activity data alone does not establish an effective learning or therapeutic mechanism.

If a study involves both user training and decoder updates, retain information on actual changes in both, avoiding direct interpretation of task improvement caused by model changes as neural plasticity.

### 4. Candidate Technical Systems for Direct Neural Write-In

Methods directly related to neural stimulation in F/M10 are planned to be fully covered, describing their actual targets, research purposes, and relation to BCIs separately.

| Candidate method | Content to be verified in the formal text |
| --- | --- |
| M-114 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Intracortical Microstimulation (ICMS)\|Intracortical Microstimulation (ICMS)]] | Interface, research goals, perception, and functional evaluation |
| M-115 Cortical-Surface Electrical Stimulation | Actual location, stimulation purpose, and system role |
| M-116 [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Transcranial Magnetic Stimulation\|Transcranial Magnetic Stimulation]] (TMS) | Target, study design, and relation to sensing |
| M-117 [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Transcranial Direct Current Stimulation\|Transcranial Direct Current Stimulation]] (tDCS) | Intervention target, experimental conditions, and evidence boundaries |
| M-118 Transcranial Alternating Current Stimulation (tACS) | Modulation target, task, and evaluation conditions |
| M-119 Adaptive Deep Brain Stimulation (aDBS) | Sensed variables, state regulation, and closed-loop verification |
| M-120 Brain-Triggered Spinal Cord Electrical Stimulation | Actual relation between brain information and execution, and functional evaluation |
| M-121 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Focused Ultrasound Neuromodulation\|Focused Ultrasound Neuromodulation]] (extended) | Research object, action target, and verification scope |
| M-122 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Optogenetic Neural Stimulation\|Optogenetic Neural Stimulation]] (extended) | Experimental subject, mechanism, and limits of extrapolation |

The above are candidate technologies in the blueprint and do not mean all have become mature bidirectional BCIs. Verify separately whether brain-activity recording is involved, whether stimulation is preset or responsive to actual information, the research goal, and closed-loop relations.

This draft provides no operating parameters, doses, device configurations, or medical guidance that could be used to implement stimulation. Actual safety and scope of application must be verified from professional evidence.

### 5. Neural Stimulation and Feedback Actuators

The twelve candidate devices of F/H05 are organized by physical output responsibility.

| Candidate direction | Device nodes | Responsibilities to be verified |
| --- | --- | --- |
| Implanted and electrical stimulation | H-041 IPG; H-042 Constant-Current Stimulator; H-045 FES; H-046 [[TBF-BS/EN/05_Applications and Translation/Treatment and Neuromodulation/Spinal Cord Stimulation\|Spinal Cord Stimulation]] Electrode | Target, system interface, verification, and state records |
| Non-invasive stimulation | H-043 TMS Coil; H-044 tES Stimulation Electrode | Specific stimulation mode, research role, and conditions of use |
| Ultrasound modulation | H-051 Focused Ultrasound Transducer and Driver (extended) | Actual technical object and research scope |
| Conventional feedback | H-047 Vibrotactile Actuator; H-048 Tactile Sensor and Force-Feedback Device; H-054 Visual Stimulation Display and Optical Stimulation Device | Information presentation, sensing, and execution relations |
| Motor assistance | H-049 Robotic Joint Actuator; H-050 Rehabilitation Exoskeleton Actuation Device | Physical execution and feedback target |

A device name alone does not establish its system function. For example, motor actuators, sensory presentation devices, and direct neural stimulators must be explained according to the actual study and must not all be called brain information write-in devices.

This section centers on system responsibilities; specific device principles and output commands are maintained by the corresponding foundational nodes and R-12.

### 6. Information Encoding, Sensory Calibration, and Verification

M-123 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation Parameter Encoding and Sensory Calibration|Stimulation Parameter Encoding and Sensory Calibration]] is the core, combined with C-080 [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Sensory Substitution and Sensory Restoration|Sensory Substitution and Sensory Restoration]], Q-023 "How do stimulation parameters affect the reproducibility of perception?", and Q-024 "What are the differences between artificial and natural sensation?" to organize the reading relation between written-in information and perception.

| Reading stage | Evidence the formal text should verify |
| --- | --- |
| Raw information | Actual definition of sensor, task state, or other information object |
| Encoding relation | How information enters stimulation or feedback configuration, and its source |
| Physical output | Actual actuator, site of action, and study conditions |
| Perceptual evaluation | Sensory reports, location, intensity, or other study-defined objects |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] | Repeated measurements, session conditions, and result variation |
| Functional use | Whether the user uses the information in an actual task, and verification |

Specific encoding rules, perceptual characteristics, and stimulation safety conditions must be interpreted based on reviewed studies. Emergence of a perception, discriminability, stability, and usefulness in a task are separate evaluation objects each requiring evidence.

Do not infer restoration of natural sensation from the presence of an artificial sensation, and do not provide parameter-mapping relations on your own.

### 7. Coordination of Simultaneous Recording and Stimulation

M-124 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation and Recording Timing Coordination|Stimulation and Recording Timing Coordination]], M-046 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/Stimulation Artifact Suppression|Stimulation Artifact Suppression]], G-040 Stimulation-Evoked Recorded Artifacts, and Q-025 are the core.

Formal main text needs to verify whether recording and stimulation actually occurred simultaneously, how stimulation events were marked in the data, whether recording anomalies occurred, what processing the study used, and how usability of the remaining data was validated.

Distinguish evaluation conditions for stimulation commands, actual output timing, recorded data, artifact handling, and subsequent decoding. For studies requiring real-time operation, also determine what information the processing could access and its relation to feedback latency.

This section does not propose self-designed timing-coordination schemes, artifact-processing parameters, or electrical-stimulation safety measures. Detailed signal processing and real-time integration are handled by R-10 and R-15.

### 8. Sensory Substitution and Sensory Restoration

The four candidate applications of F/A04 form the full reading scope.

| Candidate application | Core question to be verified in the formal text |
| --- | --- |
| A-021 [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Sensory Restoration/Artificial Tactile Feedback for Neural Prostheses\|Artificial Tactile Feedback for Neural Prostheses]] | Feedback information, perceptual evaluation, and actual control tasks |
| A-022 Proprioception Restoration and Movement Feedback | Sensory object, movement state, presentation, and functional evidence |
| A-023 Brain-Interface Applications of Visual Neural Prostheses (extended) | Stimulation target, visual evaluation, research scope, and limitations |
| A-024 Brain-Interface Applications of Auditory and Other Sensory Restoration (extended) | Interface location, target, perception, and domain boundaries |

Formal main text should start from the functional needs of the study population and explain separately what information the system obtains, through what pathway it is presented, what the user actually perceives, and whether tasks can be completed on that basis.

For bidirectional sensory-feedback studies, Q-026 is planned to be combined to verify functional-control evidence with versus without feedback or under different feedback conditions, retaining comparison design, tasks, and assistive control. If a source reports only sensory experience, do not extend it into functional improvement.

Detailed sensory mechanisms and neural-prosthesis instances are handled by R-27. This note mainly explains the role of sensory restoration within read-out, write-in, and closed-loop systems.

### 9. Neural State Regulation and Adjacent Clinical Applications

The four candidate applications of F/A05 organize a second main line, discussed separately from sensory information feedback.

| Candidate application | Target and evidence to be verified |
| --- | --- |
| A-025 [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Neural State Modulation/Closed-Loop Brain State Regulation in Parkinson's Disease\|Closed-Loop Brain State Regulation in Parkinson's Disease]] (extended) | Sensed variables, actual regulation targets, clinical evaluation, and safety |
| A-026 Responsive Neurostimulation for Epilepsy (adjacent application, extended) | Detection object, responsive system responsibilities, and applicable boundaries |
| A-027 [[TBF-BCI/EN/Knowledge Nodes/Application Scenarios/Neural State Modulation/Neurofeedback for Attention and Self-Regulation\|Neurofeedback for Attention and Self-Regulation]] | State or training target, feedback conditions, controls, and evaluation |
| A-028 Closed-Loop Brain Interface Research for Mood Regulation and Psychiatric Disorders (extended) | Study population, state definition, intervention, and actual evidence |

The table retains the blueprint's extended and adjacent tags and is not a list of clinical indications. Formal main text must separately verify disease background, whether the system reads brain activity, whether stimulation or feedback is state-driven, and the actual clinical outcomes used.

For responsive stimulation or closed-loop state regulation, the mere feature of automatic stimulation does not establish bidirectional information interaction or sensory restoration. Actual system definitions and domain boundaries govern.

### 10. Distinguishing User Learning, Model Adaptation, and Modulation Effects

Feedback control, co-adaptation, operant conditioning, and sense of agency in F/C07 are planned to be combined to connect with R-04 and R-13.

| Change or outcome | Objects requiring separate verification |
| --- | --- |
| Change in neural activity | Signal definition, task, measurement, and interpretation conditions |
| User learning | Practice conditions, behavioral change, retention, and transfer evidence |
| Model adaptation | Update information, rules, versions, and evaluation |
| Perceptual change | Actual reports, test conditions, and repeated measurements |
| Functional and clinical change | Task performance, clinical scales, controls, and follow-up |

Formal curation needs to verify the ability of the study design to explain different objects of change. Changes in model predictions, neural activity, and clinical improvement cannot substitute for one another as evidence, nor can a modulation mechanism be inferred from temporal sequence alone.

For differing results across studies, retain tasks, study populations, stimulation or feedback conditions, and evaluation conventions; do not adjudicate technical superiority when evidence is insufficient.

### 11. Actual System Verification of Bidirectional Interaction

Actual system studies with evidence related to both read-out and write-in are planned to be selected and organized along the following reading structure:

| System stage | Content to be verified |
| --- | --- |
| Read-out | Neural recording, task or state, and actual decoding target |
| Output execution | Device commands, real actions, and state information |
| Feedback information | Source, encoded object, and control target |
| Write-in or presentation | Stimulation or feedback carrier, timing, and target |
| User or state response | Perception, behavior, or study-defined neural state |
| Verification | Control conditions, system results, function, and safety evaluation |

This structure is not a design specification for a general bidirectional interface. Formal instances should keep the objects, parameters, versions, and results of the same study aligned, without sourcing evidence from multiple systems to assemble a nonexistent bidirectional BCI.

Actual system nodes and original papers have not been obtained, so no completed representative-studies section is established.

### 12. Long-Term Safety, Ethics, and Evaluation Boundaries

Q-027 "How are the safety boundaries of long-term neural stimulation determined?", M-133 [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electrical Stimulation Safety Testing|Electrical Stimulation Safety Testing]], M-153 Adverse Event and Risk–Benefit Assessment, and M-154 Longitudinal Follow-Up in Real-World Environments are supplementary candidate dependencies.

Formal main text should separately verify professional safety evaluation of stimulation or feedback devices, system verification when recording and stimulation coexist, adverse events in clinical studies, and long-term use records. Specific safety conditions must be supported by applicable device and professional research materials; no uniform stimulation limits are given.

Informed consent, user autonomy, and related data-protection issues in F/C10 Ethics and Translation Concepts are verified as needed. For actual medical applications, specify research stage, applicable population, region, and date; regulatory issues are handled by R-35.

Do not infer long-term clinical benefit and safety from immediate neural responses, short-term training performance, a single case, or a research prototype.

### 13. Connections with Other Technical Routes and Topics

This topic uses information-interaction direction and technical target of action as its main reading threads. R-17's implanted and endovascular technology systems focus on recording locations and devices; R-18's non-electrophysiological measurement technologies focus on brain-activity read-out; R-19 focuses on write-in, feedback, and regulation; R-20 focuses on multimodal inputs and fusion.

One real system may involve several topics, but each has a distinct knowledge-organization responsibility. Formal curation should preferentially link reviewed independent knowledge objects rather than repeatedly maintaining stimulation-device definitions, research data, and specific methods across articles.

D-16 handles conditioned comparison of feedback modalities; questions such as sensory-feedback effectiveness, neural-stimulation safety, and recording interference are further addressed by corresponding question nodes and subsequent synthesis curation.

## Current Understanding and Applicability Boundaries

This draft establishes a reading framework covering the main boundary and interaction concepts of F/C01 and F/C07, the fourteen candidate feedback and write-in techniques of F/M10, the twelve actuators of F/H05, and eight applications of F/A04 and F/A05, retaining extended and adjacent application tags.

Scientific evidence is not yet available to confirm specific write-in mechanisms, perceptual encoding relations, links between feedback and functional improvement, state-regulation effects, or long-term safety. Formal curation must not equate neural stimulation itself with a bidirectional BCI, nor treat any candidate clinical application as a validated indication.

## Foundation Nodes and Further Reading

| Candidate group | Content it is intended to cover |
| --- | --- |
| F/C01 Domain Boundaries and Classification | C-001 to C-009, C-120: knowledge related to technical boundaries |
| F/C07 Control and Interaction Foundations | C-074 to C-084: control, feedback, and co-adaptation |
| F/M10 Neural Write-In and Feedback Techniques | M-111 to M-124: fourteen candidate methods |
| F/H05 Neural Stimulation and Feedback Actuators | H-041 to H-051, H-054: twelve devices |
| F/A04 Sensory Restoration | A-021 to A-024: four applications |
| F/A05 Neural State Regulation | A-025 to A-028: four applications |
| F/Q04 (supplementary candidate) | Q-023 to Q-027: perception, interference, function, and safety questions |
| F/C05, F/C10, F/G05, F/M04, F/M11, F/M12 (supplementary candidates) | Write-in interface, ethics, artifact handling, professional safety, and clinical evaluation |

The above are candidate mappings; node files and review records have not been verified. Further reading directions: R-01, R-04, R-12, R-13, R-14, R-15, R-17, R-18, R-20, R-25, R-27, R-29, R-35; D-16. Candidate navigation entries N/T04, N/A05, N/A04.

## References

Editorial basis: R-19 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and corresponding candidate nodes; _Three-Stage Knowledge Organization Principles v1.0_; Topic Review Template v0.1; _BCI Knowledge Curation Construction Agent Prompt v1.0_. The above materials serve only to determine scope, classification, and production conventions and are not scientific or clinical safety evidence. Reviewed Foundation main text and original materials have not been obtained, so no scientific citations or reference table are generated for now.
