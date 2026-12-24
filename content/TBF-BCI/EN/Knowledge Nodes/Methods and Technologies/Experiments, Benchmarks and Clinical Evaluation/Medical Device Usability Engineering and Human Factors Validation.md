---
publish: true
type: method
title: Medical Device Usability Engineering and Human Factors Validation
description: Centering on use-related risk, evaluate the safe-use capability of brain-computer interface medical devices in the intended use environment through use specification, task analysis, user-interface design, formative evaluation, and summative validation with representative users.
aliases:
- Medical device usability engineering
- Human factors engineering
- Human factors validation
- IEC 62366-1
- Medical device human factors engineering
review_status: needs_review
agent: GPT-6.2
---

# Medical Device Usability Engineering and Human Factors Validation

> **In one sentence:** Medical device usability engineering incorporates users, tasks, environments, and interfaces into risk management, using iterative design and use-related validation to demonstrate that intended users can safely use the device under expected conditions—rather than merely evaluating whether the interface is attractive, easy to learn, or satisfying (IEC, 62366-1:2015+A1:2020; FDA, 2026, Human Factors).

## Quick Understanding

The technical performance and use safety of a brain-computer interface (BCI) can be independent of each other. A classifier may achieve high accuracy on offline data, yet a hazardous situation can still arise if the user cannot tell whether the system is in a calibration state, selects the wrong patient configuration, misinterprets feedback, or fails to recognize device failure. Conversely, high user satisfaction does not mean that all safety-critical tasks have been validated.

Medical device human factors engineering (HFE) and usability engineering (UE) focus on the interaction between people and technical systems. The core is not to find "inexperienced" individuals, but to understand how the interface, user abilities, workflow, and environment jointly shape use behavior, and to reduce use-related risk through design. The user interface of a medical device includes use-related elements such as hardware, software, displays, alarms, physical controls, connectors, accessories, packaging, labeling, instructions for use, and training.

General usability evaluation concerns the effectiveness, efficiency, and satisfaction of specific users in specific contexts of use (ISO, 9241-11:2018). Medical device usability engineering focuses in particular on safety-related use. SUS, satisfaction, and mean task time can provide evidence for design improvement, but cannot serve as substitute metrics for safety-critical task validation.

## Method Goals and Applicable Conditions

Applies to non-invasive BCIs, implanted neural interfaces, brain-controlled assistive communication, rehabilitation robots, and closed-loop neuromodulation devices that are developed, evaluated, or used as medical devices. Non-medical consumer BCIs may draw on the same methods, but may not claim compliance with medical-device regulatory requirements merely by adopting this process.

| Method | Core goal | Cannot replace |
| --- | --- | --- |
| Use-related risk analysis | Identify links between use behavior and potential harm | Evaluation by real users |
| Formative evaluation | Find problems during development and iterate the design | Validation of the final interface |
| Summative evaluation / human factors validation | Evaluate safe use of the final interface, or one with sufficient equivalence justification, under representative conditions | Clinical efficacy and all technical safety validation |
| General usability study | Effectiveness, efficiency, satisfaction, and user experience | Safety-critical task evidence |
| Software and hardware verification | Whether specified functions are implemented and abnormal behavior meets requirements | Whether users can correctly understand and use |

The safety-related usability engineering of IEC 62366-1 and the FDA human factors validation framework correspond to each other, but terminology, scenario selection, and submission requirements are not fully interchangeable. The applicable standards, user populations, risk criteria, validation protocols, and regulatory requirements for a specific device should be determined by a qualified team.

This article provides only methodology and traceable design examples. It does not provide settings for human stimulation, implantation procedures, or emergency treatment steps. Failures, alarms, and abnormal outputs that could cause harm should be evaluated in a safe simulated environment or on non-human loads; participants should not be exposed to deliberately created hazards.

## Basic Principles

### 1. Use specification: users, environment, tasks, and device boundaries

The use specification is the basis for establishing the scope of human factors engineering. It needs to state the medical purpose, patient population, intended users, body parts or tissues involved in device interaction, use environment, and principal operating principle, along with other information relevant to the actual use. The specific required fields follow the applicable standard text; this node does not present the following examples as verbatim standard clauses.

| Dimension | Example BCI scenario |
| --- | --- |
| Patient characteristics | Motor, sensory, visual, cognitive, language, and communication abilities; condition changing over time |
| User groups | The patient themselves, family caregivers, therapists, physicians, technical maintenance staff |
| Environments | Laboratory, clinical ward, rehabilitation setting, home, and mobile environments |
| Use goals | Assistive communication, motor control, training, or clinical treatment |
| Task boundaries | Preparation, configuration, calibration, normal use, handling abnormalities, termination, and maintenance |
| Interface boundaries | Host computer, application, display feedback, accessories, alarms, labeling, instructions, and training |
| Support conditions | Presence of professionals, network conditions, assistive communication, and backup tools |

The patient is not necessarily the operator of all tasks; a caregiver may handle installation, clinical staff may handle prescription or configuration, and the patient may handle control, with task handoffs also possible. User roles, permissions, and task responsibilities should be established separately. If different roles have different functions, abilities, and risk-related workflows, they cannot be grouped into a single population merely because they use the same device.

BCI must also distinguish operations intentionally selected by the user from commands inferred by the neural decoding system. An actual control output produced when the user had not emitted an intention may first be a technical failure; if the user is then unable to recognize and correct that state, a use-related risk also exists. The two should be linked in the risk documentation, rather than labeling all model misclassifications as user error.

### 2. Use errors, difficulties, and hazardous situations

A use error concerns an outcome of user action or inaction that differs from what the manufacturer expected or what the user reasonably expected. It is not equivalent to device failure, subjective dissatisfaction, or deliberate misuse, nor does it imply that an individual user should be blamed. Real events may involve hardware failure, unclear interface, insufficient training, and the work environment simultaneously.

The official scope of IEC 62366-1 covers risks arising from correct use and use error during normal use; for abnormal use, the scope of the process and its linkage to risk management must be judged against the authorized text, and all foreseeable misuse cannot be automatically excluded (IEC, 62366-1:2015+A1:2020).

The following are the observation categories adopted by this node; a specific study should prespecify operational definitions:

| Category | Example | Analysis point |
| --- | --- | --- |
| Use error | The operator selects the wrong configuration and actually uses a non-corresponding model | Whether an erroneous action occurred and its consequences |
| Near miss | About to confirm an inappropriate configuration but notices and corrects it independently | Whether recovery relied on design protection or chance discovery |
| Use difficulty | Repeated attempts, lengthy information search, misinterpretation of prompts | Whether it could evolve into an error under other conditions |
| Technical failure | Data interruption, abnormal model output, interface not updated | Independently verify the true state of hardware and software |
| Unable to complete | Cannot complete a necessary task through the interface | Whether related to user ability, environment, or equipment problems |
| Completed correctly | Meets preset task requirements without unexpected assistance | Still record the use path and unusual observations |

Risk analysis cannot stop at "a misoperation occurred". It must describe the concrete chain from interface and task to harm. Following the risk-management thinking of ISO 14971, risk is evaluated by combining the probability of harm and its severity, and is not equal to the error rate (ISO, 14971:2019).

A simplified probabilistic relationship can illustrate this:

$$
P(H)=P(U)P(D\mid U)P(H\mid D,U)
$$

where $U$ denotes a particular use error, $D$ the hazardous situation caused by that error, and $H$ the harm in that situation; this expression holds only when the harm analyzed is confined to this single event chain and the events satisfy the corresponding nesting relationship. Real products may have multiple causes, correlated events, and multiple layers of protection; this formula cannot be used to assign a harm probability where data are lacking, nor can simulated task error proportions be inserted directly as clinical harm probabilities.

### 3. Critical tasks and hazard-related use scenarios

The FDA human factors guidance relates a critical task to a user task whose failed or erroneous performance could cause serious harm. The hazard-related use scenario of IEC 62366-1 is a concept at the level of safety-related use scenarios, encompassing the interaction process associated with a hazardous situation. The granularity and selection principles of the two should be checked against their respective applicable documents and should not be treated as fully synonymous (FDA, 2026, Human Factors; IEC, 62366-1:2015+A1:2020).

In BCI, the critical-task list should be built from actual use goals and harm pathways, rather than asserting in advance that all products have the same critical tasks.

| Task domain | Potential use problem | Risk to confirm further |
| --- | --- | --- |
| User and configuration identification | Wrong account, patient, signal channel, or model mapping | Erroneous control, misinterpretation, or inappropriate clinical output |
| Preparation and calibration | Not knowing the system is not yet ready | Entering use in an unverified state |
| Normal control | Misunderstanding selection, confirmation, rejection, and system feedback | Unintended output or inability to complete necessary tasks |
| State recognition | Cannot distinguish poor quality, disconnection, delay, and normal rest | Mistaken judgment of device availability |
| Abnormality and alarms | Failing to notice an abnormality or misunderstanding it | Inability to implement approved risk controls |
| Handoff and termination | Unclear current state, responsibility, or whether configuration is retained | Next operator uses an erroneous state |
| Maintenance and updates | Not understanding changes to model, firmware, or accessories | Unverified combination entering use |

This table consists of hypotheses for task analysis and does not represent that such events have occurred with a real device. Criticality should be determined item by item based on design, clinical purpose, specific harm severity, and foreseeable use conditions. Low-frequency but high-consequence tasks in particular must not be removed from risk analysis merely because they rarely occur in everyday use.

### 4. Task analysis and use-related risk analysis (URRA)

Task analysis breaks the use process into observable goals, steps, information needs, and performance outcomes. It can combine hierarchical task analysis, cognitive walkthroughs, observation in real scenarios, historical issues, and expert discussion. For cognitive tasks, one should record not only whether a button was pressed, but also whether the user could find information, understand the state, form the correct decision, and execute or confirm the result.

An illustrative task record may include:

- User goals and roles.
- Preconditions, available information, and actual device state.
- Normal path, reasonable alternative paths, and handoffs.
- Possible use errors, difficulties, or recovery.
- Hazardous situations and harm that may form.
- Risk controls, associated interface requirements, and validation evidence.
- Open issues, responsible persons, and change status.

URRA (use-related risk analysis) should be linked to the device's complete risk-management file. For BCI, adaptive models may change the operational expectations users have formed; long latency may cause users to repeat commands; false triggers may alter users' trust in system reliability. Their technical causes, observable interactions, and clinical consequences should be identified separately.

One cannot list error names while ignoring conditions. For example, "failure to respond to an alarm" also requires considering whether the alarm is perceptible, whether the user has the corresponding cognitive or audiovisual ability, whether the environment masks the signal, whether the state is clearly expressed, and whether the user can carry out the risk-control measure.

### 5. Risk control and interface design

Risk control should be integrated with the overall risk management specified in ISO 14971; priority is generally given to the hierarchy of inherently safe design, protective measures, and safety information. Instructions for use and training can be part of risk control, but should not be used merely to transfer responsibility to the user when the problem could be solved through reasonable design (ISO, 14971:2019; FDA, 2026, Human Factors).

| Risk problem | Design directions to explore (not validated solutions) | What needs validation |
| --- | --- | --- |
| Mode confusion | Clearly display the current mode, available functions, and transition results | Whether users can correctly judge the actual state |
| Configuration misselection | Make identity, version, applicability, and authorization information understandable | Whether wrong association and inappropriate use are avoided |
| Invisible data failure | Distinguish insufficient signal quality from a normal no-intention state | Whether users can recognize failure without misinterpreting output |
| Repeated commands | Clarify confirmation, execution progress, and feedback status | Whether erroneous repeated operations occur under latency |
| Perceptual barriers | Visual, auditory, or alternative cues suited to the target users | Whether real target users can perceive and understand |
| Use handoff | Clearly present system state, task ownership, and limitations | Whether key information is lost during handoff between roles |

The directions above are not safety designs that can be adopted directly for clinical devices. Confirmation mechanisms, warnings, degraded behavior, or stop functions must all match the specific therapeutic purpose and risk analysis. Different neuromodulation devices may have different safe states and cannot be uniformly defined as power-off, stopping all output, or maintaining the last state.

Particular caution is warranted for confidence displayed by the model: classification probability, calibration quality, and true clinical risk are not the same quantity. Using a high-confidence icon to indicate that the system is safe may instead mislead users. It is necessary to verify that the information presented is consistent with the system's true capabilities, state, and purpose.

### 6. Formative evaluation

Formative evaluation is used to discover potential problems, determine causes, and compare design options, and can be conducted on prototypes and iterative versions. Methods include observation, interviews, walkthroughs, simulated use, and appropriate quantitative task measures. Formative studies allow design and protocols to be adjusted based on findings, but versions, modifications, and limitations must be recorded.

An iterative cycle can be expressed as:

Requirements and use specification → use-related risks → interface prototype → representative task evaluation → problems and root causes → design changes → updated risks and re-evaluation.

Formative sample size must be determined according to study goals, role diversity, interface maturity, and richness of data. There is no fixed participant count that applies to all formative studies. Expert inspection helps find obvious interface problems but cannot replace evidence of real users' abilities, experience, and environment.

### 7. Summative evaluation and human factors validation

Human factors validation aims to examine safety-related use with the final interface, intended users, and actual use conditions. The formal FDA guidance emphasizes using representative users, covering critical tasks, using the final interface or one representative of the final design, and simulating real use conditions; observed use errors and difficulties should be analyzed for root causes and potential consequences (FDA, 2026, Human Factors).

The main differences from formative evaluation are as follows:

| Item | Formative | Summative/validation |
| --- | --- | --- |
| Purpose | Discover and fix problems | Provide final evidence of safe use |
| Version | May be a prototype or intermediate version | Final version or one with sufficient equivalence justification |
| Protocol | May iterate based on stage findings | Prespecified, controlled, and auditable |
| Participants | Selected according to development goals | Representative intended users |
| Observation | Exploration may be guided under appropriate conditions | Avoid unintended prompting or completing tasks on behalf of participants |
| Outcome | Design problems and recommendations for change | Critical-task observations, risk interpretation, and necessary corrections |

Simulated use is not synonymous with reduced realism. For high-risk scenarios, non-human loads, phantoms, simulated data, and simulated environments help evaluate the interface without introducing real harm. This presupposes that the simulation preserves the key features that affect use behavior, including realistic display states, alarms, feedback latency, workflow, and use constraints. Actual clinical studies may still be independently necessary evidence.

## Implementation Process and Key Parameters

### 1. Applicable standards and guidance documents

As of December 9, 2026, the following official versions and release statuses were verified in this round. Publication, implementation, recognition, and applicability to a specific device submission are distinct questions; a newly published document must not automatically be written as an already-effective mandatory requirement.

| Document | Version or release status | Role |
| --- | --- | --- |
| IEC 62366-1 | Consolidated 2015+A1:2020 edition | Safety-related usability engineering process for medical devices |
| IEC TR 62366-2 | 2016 | Supporting technical report on the application of usability engineering |
| IEC 60601-1-6 | Consolidated 2010+A1:2013+A2:2020 edition | Collateral standard for usability of medical electrical equipment |
| ISO 14971 | 2019 | Risk management for medical devices |
| ISO 9241-11 | 2018 | Definitions and concepts of usability in human-system interaction |
| FDA human factors guidance | Original 2016; Level 2 revision 2026-08 | Human factors engineering and validation for medical devices |
| FDA human factors submission guidance | Official 2026-05 edition | Recommendations for risk-based human factors submission content |
| YY/T 1474 | 2016, effective 2017-01-01 | Domestic industry standard for medical device usability engineering |
| GB/T 48715.1 | Released 2026-11-30, effective 2027-12-01 | New recommended national standard, not yet in effect |
| CMDE guiding principle | Notice No. 13 of 2024 | Guiding principle for registration review of medical device usability engineering and application notes |

Corresponding sources: (IEC, 62366-1:2015+A1:2020; IEC, TR 62366-2:2016; IEC, 60601-1-6:2010+A1:2013+A2:2020; ISO, 14971:2019; ISO, 9241-11:2018; FDA, 2026, Human Factors; FDA, 2026, Submission Content; SAMR, YY/T 1474-2016; SAMR, GB/T 48715.1-2026; CMDE, 2024, No.13).

The FDA August 2026 document is a Level 2 revision of the 2016 guidance, addressing consistency with the submission-content guidance in definitions and Section 9 among other areas, and removing the original Appendix A; the entire 2016 methodological framework should not be described as invalidated. The official May 2026 submission guidance provides a risk-based framework for human factors information. The specific submission category and applicable materials should be read in the original texts; this article does not infer that all types of BCI necessarily require the same submission documents.

The China National Standard Information Public Service Platform states that GB/T 48715.1-2026 adopts IEC 62366-1:2020 identically, with a release date of 2026-11-30 and an effective date of 2027-12-01. This node does not treat it as a currently effective standard, nor does it infer that YY/T 1474-2016 will necessarily be abolished in some specified manner in the future. The release date and attachment title of CMDE Notice No. 13 of 2024 have been verified; the full text of the attachment and product-by-product applicability remain to be examined item by item.

### 2. Establishing the validation protocol

1. Fix the use specification, interface version, user roles, use environment, and risk-management baseline.
2. Establish the use-task list and hazard-related scenarios, and determine the critical tasks related to serious harm and the basis for their selection.
3. Address known interface issues based on formative evaluation, linking them to risk controls and design changes.
4. Prespecify representative-user recruitment, training, simulated scenarios, task-success criteria, and observation-recording methods.
5. Conduct validation in a controlled and safe environment, recording actual tasks, use errors, near misses, difficulties, and the true device state.
6. Perform root-cause analysis of observed problems, evaluate residual risk, and determine whether the design needs modification.
7. Define corresponding re-evaluation or re-validation plans for changes that affect safe use, and retain version and traceability records.

The protocol should specify the observers, task presentation, the assistance participants are permitted to receive, and the additional prompts that must not be provided. If the intended home users can access instructions for use and caregiver support, the validation may provide those resources; however, trial personnel must not perform safety-critical tasks on behalf of the user.

### 3. Participant representativeness and sample size

The FDA guidance recommends including at least 15 representative participants for each distinct user group in validation studies; the division of user groups depends on relevant differences in abilities, experience, tasks, and interface, not merely on demographic labels. For US-market validation, the guidance generally recommends participation by US residents, with reasonable justification required for other locations (FDA, 2026, Human Factors, Section 8.1.1, text page 22).

This is a human factors validation recommendation within a specific regulatory framework, not a uniform participant count for all BCI usability studies, and still less a sample size for clinical efficacy trials. Where rare diseases, severe impairments, or different jurisdictions pose specific difficulties, the protocol should be argued with relevant specialists and regulators, rather than substituting healthy volunteers for all patients outright.

A simple statistical illustration helps convey the limitation of sample size: if a given error has a fixed probability $p$ of occurring in each independent, homogeneous participant, then the probability of observing that error at least once among $n$ people is

$$
P(\geq1)=1-(1-p)^n.
$$

Assuming $p=0.1,n=15$, the result is approximately 79.4%. If none of the 15 people exhibits the error, the one-sided 95% upper probability bound under a homogeneous independent binomial model is

$$
p_U=1-0.05^{1/15}\approx0.181.
$$

This is an illustrative calculation only; it is neither the original statistical basis for the FDA-recommended sample size nor an estimate of actual device harm rates. Tasks, populations, and conditions are heterogeneous, and repeated performance may introduce correlation; observing zero errors cannot prove that risk is zero.

### 4. Training and use environment

The content of real-use training, available materials, mode of delivery, and the interval between training and testing should be simulated as closely as possible. Completing a task immediately after step-by-step instruction from researchers may overestimate long-term safe-use capability. Formal validation should not specifically teach participants how to pass the test; any additional prompts or help provided by trial personnel must be explicitly recorded.

BCI training may involve both learning to control the system and learning to use the interface. The following should be distinguished:

- Clinical suitability screening completed in advance and necessary abilities.
- Instructions for use, role training, and learning to operate the device.
- Model calibration, user adaptation, and task practice.
- Actual independent operation during the test phase and the assistance available.

If the intended use permits assistive communication or caregiver help, it should be included as part of the real context; if the validation aims to demonstrate that the patient performs tasks independently, unintended help must not be counted as independent success.

### 5. Observation and knowledge tasks

The FDA guidance's discussion of validation data includes observed errors, near misses, difficulties, and post-task interviews. For information in the instructions for use or information the user must understand, appropriate open-ended knowledge tasks may be designed; leading questions must not be used to hint at the correct answer. Actual task behavior and knowledge statements should be recorded separately (FDA, 2026, Human Factors, near Section 8.1.5, text page 25).

| Data category | What to record |
| --- | --- |
| Actual behavior | Start, operation sequence, selections, execution, and completion conditions |
| Device state | Actual configuration, model state, alarms, and actual output |
| Errors and difficulties | Behavior, time point, conditions, recovery, and whether help was needed |
| Task time | Interpreted by prespecified definitions only when relevant to clinical or use needs |
| Knowledge tasks | Verbatim answers, scope of understanding, and uncertain information |
| Interviews | Explanations of reasons for actions, difficulties, and abnormalities |
| Technical anomalies | Device problems determined by independent measurement or logs |

For BCI, synchronized logs can align interface display, model confidence, actual commands, execution results, and user behavior. If a participant claims the system "did not respond", check whether this was a real output failure, imperceptible feedback, latency, or inconsistent understanding. The device root cause must not be determined solely from the participant's post-hoc explanation.

### 6. Root-cause analysis and design changes

After a safety-related problem is observed, analyze it in terms of task, environment, interface, training, individual ability, and system state. Offering a new explanation in the instructions after the fact cannot demonstrate that the use problem has been resolved; a newly added warning must also be checked for whether target users can understand and act on it.

A use-error analysis table should include observed facts, evidence IDs, potential harm, root-cause hypotheses, supporting and countervailing evidence, design improvements, residual risk, and the scope of re-validation. If multiple root causes are possible, do not force them into a single category when evidence is insufficient.

When changes are made to the model, software, display, accessories, or use process of a safety-related function, an impact analysis should determine whether existing human factors evidence can still be reused. A change cannot be exempted from evaluation merely because the version number changed only slightly, nor does it mean that every unrelated modification requires a full study to be repeated.

## Performance Evaluation and Quality Control

### 1. Metrics and denominators

| Observation metric | Recommended definition | Interpretive limitation |
| --- | --- | --- |
| Task success | Tasks successfully completed under preset conditions / actually evaluable tasks | Success on routine tasks cannot offset a critical-task error |
| Independent success | Success achieved without unintended help | Real permitted assistance must be defined in advance |
| Use error | Number of participants, number of occurrences, and types of error per task | Report participant counts and event counts separately |
| Near miss | Cases where an error was discovered and recovered in time | Recovery capability does not mean the potential risk has disappeared |
| Use difficulty | Retries, hesitation, information search, and need for help | Must be judged in context |
| Time | Task completion or risk-related response time | Means can mask tail latency and non-completion |
| Subjective evaluation | SUS, interviews, workload, and similar | Not equivalent to a human factors validation pass rate |

For example, for task $j$, the participant-level error proportion may be reported as

$$
\hat p_j=\frac{\sum_{i=1}^{n_j}I(E_{ij})}{n_j},
$$

where $I(E_{ij})$ indicates whether a predefined error was observed for participant $i$ in the specified task. If a participant has multiple opportunities, prespecify whether counting is by at least one error or by performance opportunity; different definitions must not be mixed. Participants who cannot perform the task should be retained under prespecified rules with reasons stated.

For critical tasks, safety cannot be judged using the overall task-success rate alone. For example, if 100 routine tasks all succeed but the single critical task fails, an overall success rate of roughly 99% cannot by itself justify declaring validation successful.

### 2. Validation conclusions and residual risk

The goal of human factors validation is to provide evidence of safe use, with particular attention to use errors and difficulties that could cause serious harm and could be further reduced through reasonable interface design. There is no universal rule under which merely reaching some mean SUS, overall correctness rate, or error-count threshold automatically constitutes a pass.

For each abnormality in a critical task, evaluate:

- Whether it is related to the interface or the use process.
- The potential harm and its relationship to existing risk records.
- Whether the root cause is supported by sufficient evidence.
- Whether further risk control can be reasonably implemented.
- Whether design changes and re-evaluation are needed.
- The final residual-risk conclusion and its basis.

A design that has not actually been validated cannot be written as "risk closed". Likewise, a participant completing a simulated task correctly cannot prove that all home environments, changes in disease course, or clinical treatment conditions have been covered.

### 3. Traceability evidence matrix

| Evidence field | Example record content |
| --- | --- |
| Use requirement ID | Target role, intended scenario, and necessary abilities |
| Task ID | Normal and abnormal use tasks, success criteria |
| Risk ID | Hazardous situation, potential harm, and associated severity |
| Risk-control ID | Interface design, protection, or use information |
| Version ID | Software, model, hardware, accessories, and instructions for use |
| Evaluation ID | Formative issue or final validation scenario |
| Result ID | Raw records, observations, logs, and participant-level denominators |
| Residual risk | Root cause, modification, re-evaluation, and review basis |

This matrix is a suggested data structure and is not taken directly from a standard table. Design changes should be traceable to the relevant use tasks and risks, rather than retaining only the conclusions of a final human factors report.

### 4. BCI-specific validation matrix (example)

The table below is intended only to identify interaction conditions that should be studied; actual tasks, performance methods, and acceptance requirements must be determined by the risk file of the specific device.

| Validation domain | Observation question | Independent technical evidence |
| --- | --- | --- |
| Configuration and calibration | Whether the applicable user and readiness state are correctly identified | Configuration mapping, model version, signal validity |
| Commands and feedback | Whether requests, confirmation, actual completion, and failure can be distinguished | Synchronized command and physical execution logs |
| Model adaptation | Whether the permitted scope of use and behavior changes can be understood | Adaptation records, versions, and performance verification |
| Connectivity and latency | Whether abnormalities are noticed and device state correctly understood | Communications, clock, and data age |
| Alarms and handoff | Whether approved procedures can be followed or handed over | State machine and real alarm-trigger evidence |
| Accessible use | Whether information can be obtained and tasks completed under expected impairments | Independent alternative input and feedback verification |
| Home setting | Ability to use under real caregiving and environmental conditions | Actual support conditions and maintainability |

High-risk failures can be staged using simulation, hardware-in-the-loop (HIL), and isolated-output methods. HIL demonstrates consistency between the system's execution behavior and the expected model or requirements; it does not automatically demonstrate user understanding or actual use capability; nor does human factors validation replace HIL, software verification, electrical safety, or stimulation safety testing.

## Relationship to Brain-Computer Interfaces

BCI interaction has significant uncertainty: signal quality varies across people and over time, user intention is inferred by an algorithm rather than directly observed, and latency may exist between control and feedback. Medical device human factors engineering should translate these technical facts into an interface that users can correctly understand, judge, and use, while clearly stating the system's limitations.

Assistive-communication BCI needs attention to autonomous expression, error correction, privacy, and accessibility; motor-rehabilitation BCI needs attention to patient state, therapist workflow, and abnormal feedback; implanted and stimulation closed-loop BCI further needs to address long-term use, support responsibility, configuration changes, and risk-related state recognition. Different uses require independent use specifications and risk validation; a single cursor experiment or a general satisfaction survey cannot substitute for them.

The division of labor between this node and "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/System Usability Scale (SUS) and User Interviews|System Usability Scale (SUS) and User Interviews]]" is as follows: SUS and interviews mainly explain perceived experience and needs, whereas this node focuses on risk-related design and representative-use validation. The division of labor with "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Multicenter Clinical Trial Design|Multicenter Clinical Trial Design]]" is: human factors validation provides evidence of safe use of a specific interface, while clinical trials answer clinical questions such as patient safety, clinical performance, and effectiveness; the two support each other but cannot replace each other.

## Representative Studies and Reproduction Information

### 1. Home BCI use study

(Wolpaw et al., 2018, Neurology) evaluated independent home use of an EEG BCI by people with amyotrophic lateral sclerosis; home use was observed for up to 18 months, and patients and caregivers reported benefits exceeding burdens. This is important evidence of long-term real-world use and patient/caregiver experience, but its conclusion is not a device human factors pass/fail determination made under IEC 62366-1 or an FDA critical-task validation process. This round verified the journal index abstract and DOI; withdrawals, assistance time, all tasks, and risk observations were not checked case by case.

### 2. Research methodology for implanted communication BCI

(Methodological recommendations, 2022, PMID 36124975) presents methodological recommendations for research on implanted communication BCI for people with locked-in syndrome, addressing communication channels, vision, fatigue, and other factors affecting research and evaluation. Its significance lies in showing that the functional abilities of representative users and the communication means available to them cannot be replaced by results from healthy-volunteer tasks. The article is a methodological recommendation rather than a formal medical device human factors validation report; the indexed abstract and DOI were verified, while the full author list and specific recommendation clauses await full-text review.

### 3. Review of BCI practical evaluation studies

(BCI practical evaluation review, 2024, PMID 38903409) discusses BCI practical evaluation methods from the perspectives of usability, user satisfaction, and online system use. A review can help construct the scope of general use evaluation, but does not constitute direct validation evidence for a particular device's critical tasks, actual risk controls, or final interface. This round verified the title and abstract index; an independent re-check of the studies included in the review was not performed.

### 4. Standards and human factors guidance verification

The official catalogs and versions from IEC and ISO, the release status of the two 2026 FDA official guidance documents, the Chinese standards information platform, and the 2024 CMDE notice were verified. Key pages of the FDA human factors guidance PDF were cross-checked as images, including validation design (text page 20), representative users and sample-size recommendations (text page 22), and observation and interview records (text page 25). The document's note on the 2026 Level 2 revision was also consulted. This round did not obtain the authorized full texts of IEC/ISO standards, nor did it read every page of all regulatory documents; the attachments to the 2024 Chinese notice and the list of applicable products await further verification.

The BCI tasks and matrices in this article are original methodological design examples and contain no actual participant validation data. The statistical formulas are illustrative derivations and cannot be used as proof of regulatory compliance for a device.

## Applicability Limits and Failure Conditions

- General satisfaction, a high SUS, fast task completion, or high decoding performance cannot replace safety-critical task validation.
- Different intended users, functional impairments, and use environments cannot be merged without justification.
- Formative evaluation, final validation, technical verification, and clinical trials have different evidence boundaries.
- Observing zero errors in human factors validation does not mean zero risk; rare and high-consequence scenarios and uncovered conditions should be analyzed.
- Training cannot replace reasonable safety interface design; unintended assistance from researchers may overestimate real-world usability.
- Standard publication, implementation, regulatory recognition, and product applicability must be verified separately.
- After the final interface or key model behavior changes, the applicability of existing human factors evidence must be re-evaluated.
- Hazardous outputs must not be deliberately created on human subjects to validate use behavior.

To be supplemented: verification of authorized full-text clauses of IEC 62366-1 and related standards, the complete attachments to Chinese registration guiding principles, the use specification and URRA of specific BCIs, the real final interface, representative-user validation protocols, and raw results. No physical device or real human factors validation was conducted, and no product compliance conclusion is made.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/System Usability Scale (SUS) and User Interviews|System Usability Scale (SUS) and User Interviews]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Multicenter Clinical Trial Design|Multicenter Clinical Trial Design]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Adverse Events and Risk-Benefit Assessment|Adverse Events and Risk-Benefit Assessment]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Hardware-in-the-Loop Testing|Hardware-in-the-Loop Testing]]; Fault Detection and Degraded Control; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electrical Stimulation Safety Testing|Electrical Stimulation Safety Testing]]; Software Version and Model Traceability. Actual archiving and backlink targets await whole-vault verification.

## References

| In-text citation | Author/body, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| (IEC, 62366-1:2015+A1:2020) | IEC. Medical devices — Part 1: Application of usability engineering to medical devices | Consolidated 2015 and 2020 amendment edition | <https://webstore.iec.ch/en/publication/67220> | International standard | Official catalog and scope; authorized full text not obtained |
| (IEC, TR 62366-2:2016) | IEC. Medical devices — Part 2: Guidance on the application of usability engineering to medical devices | 2016 | <https://webstore.iec.ch/en/publication/24664> | Technical report | Official catalog; supporting guidance, not an independent normative requirement |
| (IEC, 60601-1-6:2010+A1:2013+A2:2020) | IEC. Medical electrical equipment — Part 1-6: General requirements for basic safety and essential performance — Collateral standard: Usability | Consolidated 2010 and amendment edition | <https://webstore.iec.ch/en/publication/67381> | International collateral standard | Official catalog; full text not obtained |
| (ISO, 14971:2019) | ISO. Medical devices — Application of risk management to medical devices | 2019 | <https://www.iso.org/standard/14971> | International standard | Official catalog; risk-management principles, not checked clause by clause |
| (ISO, 9241-11:2018) | ISO. Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts | 2018 | <https://www.iso.org/standard/63500.html> | International standard | Official abstract; usability for specified users and contexts |
| (FDA, 2026, Human Factors) | FDA. Applying Human Factors and Usability Engineering to Medical Devices | Official 2016-02 guidance; 2026-08 Level 2 revision | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/applying-human-factors-and-usability-engineering-medical-devices>; <https://www.fda.gov/media/80481/download> | Regulatory guidance | Official release page, PDF text, and key-page image verification; not a clause-by-clause review of the whole document |
| (FDA, 2026, Submission Content) | FDA. Content of Human Factors Information in Medical Device Marketing Submissions | Official 2026-05 guidance | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/content-human-factors-information-medical-device-marketing-submissions> | Regulatory guidance | Official release page; risk-based submission framework, specific categories to be verified |
| (SAMR, YY/T 1474-2016) | Medical devices — Application of usability engineering to medical devices | Released 2016; effective 2017-01-01 | <https://std.samr.gov.cn/hb/search/stdHBDetailed?id=8B1827F24094BB19E05397BE0A0AB44A> | Industry standard catalog | Official standard information; full text not obtained |
| (SAMR, GB/T 48715.1-2026) | Medical devices — Usability engineering — Part 1: Application of usability engineering to medical devices | Released 2026-11-30; effective 2027-12-01 | <https://std.samr.gov.cn/gb/search/gbDetailed?id=61B74BF6F33E3800E06397BE0A0A8F4E> | Recommended national standard catalog | Official dates, adoption status, and imminent implementation; full text not obtained |
| (CMDE, 2024, No.13) | Notice of the Center for Medical Device Evaluation of the National Medical Products Administration on Issuing the Guiding Principles for Registration Review of Usability Engineering of Medical Devices | 2024-03-19, No. 13 | <https://www.ydcmdei.org.cn/article/401> | Regulatory guiding-principle release notice | Official reprint by the Yangtze River Delta Branch Center; attachment content and specific applicability to be verified |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | 2018 | <https://doi.org/10.1212/WNL.0000000000005812>; <https://pubmed.ncbi.nlm.nih.gov/29950436/> | Original home-use study | Abstract; real long-term use, not formal human factors validation |
| (Methodological recommendations, 2022, PMID 36124975) | Methodological recommendations for studies on implantable brain-computer interfaces for communication in people with locked-in syndrome | 2022 online record | <https://pubmed.ncbi.nlm.nih.gov/36124975/>; <https://doi.org/10.1177/15459683221125788> | Methodological recommendation | Indexed abstract; representative patient research conditions, not device validation |
| (BCI practical evaluation review, 2024, PMID 38903409) | Comprehensive evaluation methods for translating BCI into practical applications: usability, user satisfaction and usage of online BCI systems | 2024 | <https://pubmed.ncbi.nlm.nih.gov/38903409/> | Methods review | Title and abstract index; all included studies not independently checked |
