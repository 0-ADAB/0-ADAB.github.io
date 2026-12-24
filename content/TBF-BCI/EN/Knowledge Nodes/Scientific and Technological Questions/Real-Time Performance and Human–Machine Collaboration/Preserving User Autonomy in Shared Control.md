---
publish: true
type: question
title: "How Can Shared Control Preserve User Autonomy?"
description: "Synthesizes goal-decision authority, allocation of control authority, intention inference, error-correction and withdrawal mechanisms, the sense of agency, and functional performance in brain–computer interface shared control, distinguishing the evidentiary boundaries among direct experiments, assistive robotics studies, and ethical arguments."
aliases:
  - "How can shared control preserve user autonomy in BCIs?"
review_status: needs_review
agent: GPT-6.2
---

# How Can Shared Control Preserve User Autonomy?

> **Core question:** When a brain–computer interface (BCI) and an autonomous robotic control module jointly determine the actions of an assistive device, how can the user's ability to decide the goal, influence the execution process, correct erroneous intention inferences, and reject unwanted actions be preserved while reducing operational burden and improving task success? How have existing studies evaluated these abilities and the sense of agency?

## Why Does It Matter?

Shared control relieves users of having to directly generate all motor commands for the actuator. For example, the user can decide which object to grasp while the robot assists with fine positioning. Human intracortical BCI experiments have shown that such assistance can improve performance on robotic-arm grasping tasks. (Downey et al., 2016, J Neuroeng Rehabil)

But a device completing a task does not automatically mean that the user has adequate decision authority. An automated system may misinterpret intentions, and may also complete an action the user does not wish to perform according to a preset goal. On the other hand, requiring the user to personally control all movement may make the task difficult to complete. The issue of autonomy in BCIs therefore involves both the action capability provided by the assistive device, the user's actual control authority, and the subjective experience of action. (Kellmeyer et al., 2016, Camb Q Healthc Ethics; Evans et al., 2015, PLoS One)

## Scope and Operational Definitions

### Objects of Discussion

This node discusses human–machine shared control (shared control) and shared autonomy (shared autonomy) in motor-assistance BCIs, mainly involving robotic arms, brain-controlled wheelchairs, and brain–robot interfaces (BRIs).

In the relevant research, shared control means that user input and the robot's autonomous policy jointly participate in device control; specific forms may include command fusion, switching authority across task stages, or the user being responsible for goal selection while the robot is responsible for part of execution. Different papers do not use the terminology in exactly the same way. This node interprets systems according to actual authority and action flow rather than judging the degree of automation by the name of the term. (Downey et al., 2016, J Neuroeng Rehabil; Javdani et al., 2015, Robot Sci Syst)

It does not address closed-loop neural stimulation, content-generation authority in speech BCIs, determination of legal liability, or complete informed-consent standards, nor does it discuss the complete implementation of specific shared-control algorithms.

### Distinguishing User Autonomy from Machine Autonomy

| Concept | Operational meaning in this node | Quantities that should not be directly equated |
| --- | --- | --- |
| User autonomy | The user can choose goals according to their own wishes, accept or refuse help, and exert a meaningful influence on the action process and outcomes | The proportion of tasks completed by the robot; the number of commands issued by the user per second |
| Control authority | Which actions, variables, or task stages the system allows the user and the machine to decide, respectively, and how conflicts are arbitrated | The user's subjective sense of control; the full ethical meaning of autonomy |
| Sense of agency (SoA) | The user's subjective experience of having caused or controlled the action and its outcome | The authority the user actually possesses or the true causal contribution of neural signals |
| Functional independence | The ability of the user, with the device's help, to perform activities that were originally difficult and to reduce dependence on help from others | The device being completely free of automation; task success rates in short-term experiments |
| Robot autonomy | The degree to which the device performs environmental perception, planning, decision-making, or execution on its own | User autonomy; increased machine autonomy does not necessarily mean reduced user autonomy |

The distinctions above are used to organize the evidence in this node and are not a unified scale or formal ethical taxonomy validated by any single study. For ethical discussion of autonomy and responsibility, see Kellmeyer et al.; for experimental evidence separating actual authority from subjective experience, see Downey et al. and Evans et al. (Kellmeyer et al., 2016, Camb Q Healthc Ethics; Downey et al., 2016, J Neuroeng Rehabil; Evans et al., 2015, PLoS One)

### Evaluation Definitions

This node records the following metrics separately and does not combine them into a single "autonomy score."

| Evaluation dimension | Observable or testable content |
| --- | --- |
| Goals and execution authority | Which goals are determined by the user and which actions occur automatically; whether the user can change goals, reselect, or exit assistance |
| Error-correction capability | Whether the user can correct an erroneous target inference through the available input; at which stage the cancellation function is effective |
| Functional performance | Success rate, completion time, timeout or failure, movement trajectory, etc. |
| User experience | Sense-of-agency questionnaires, subjective task difficulty, workload, usability, and automation preference |

The subjective instruments used in the relevant studies include the Sense of Agency Rating Scale (SoARS), the NASA Task Load Index (NASA-TLX), and the System Usability Scale (SUS). They measure different constructs and cannot substitute for one another. The authority to stop an action is also different from the actual success rate of stopping an action, and needs separate verification. (Downey et al., 2016, J Neuroeng Rehabil; Douglas et al., 2026, Front Hum Neurosci)

## Existing Knowledge and Main Interpretations

### 1. Retaining Decision Authority over High-Level Goals and Key Actions

Users do not need to personally generate every joint trajectory to remain substantively engaged by choosing goals and controlling task progression. Downey et al. combined neurally decoded commands with vision-guided grasping assistance: the user decided which object to approach and triggered hand closure, the autonomous module handled part of the fine position adjustment, and outside the assistance region the user regained direct control. (Downey et al., 2016, J Neuroeng Rehabil)

This division of labor is not a fixed authority template for all tasks. Users' actual requirements may differ for variables such as goal selection, movement speed, grip force, and release timing. The proportion of an action completed with assistance cannot directly represent the scope that users can autonomously decide.

### 2. Adjusting Assistance According to Intention Inference While Preserving Ways to Change Intention

Shared control often needs to use user input and environmental state to infer the goal. Inference may be uncertain, especially when multiple candidate objects are adjacent, user input is noisy, or the user changes the goal during execution.

Downey et al. used velocity-command fusion that varied with confidence in the grasping intention; Javdani et al., in non-BCI robot teleoperation, used probabilistic information about multiple candidate goals to select assistive actions before the goal was fully determined. These studies embody different approaches to handling intention; they do not imply that the system can directly read true wishes, or that one arbitration method has been shown to be most suitable for all BCIs. (Downey et al., 2016, J Neuroeng Rehabil; Javdani et al., 2015, Robot Sci Syst)

Taking the translational command fusion of Downey et al. as an example:

$$
C=(1-\alpha)R+\alpha B
$$

Here, $C$ is the velocity command sent to the robot, $R$ is the velocity command generated by the autonomous robot, $B$ is the velocity command obtained from BMI decoding, and $\alpha$ is a dimensionless arbitration weight. The three velocity commands use the same coordinates and units; a larger $\alpha$ means a greater weight of the user command in that fusion stage. In the original study, $\alpha=1$ outside the grasping assistance region and $\alpha=0.001$ when reaching a stable grasp position. (Downey et al., 2016, J Neuroeng Rehabil; Methods, Fig. 2)

The above weights describe only mathematical fusion in a specific command channel; they do not measure ethical autonomy or represent the percentage of user contribution across the whole task. Other action constraints and trigger conditions of the system still need to be considered simultaneously.

### 3. Error Correction, Cancellation, and Withdrawal Are Control Abilities at Different Levels

Existing research provides two specific implementations: a robotic-arm user can disengage grasping-position assistance by moving away from an incorrect target; a multimodal BRI user can use electromyography (EMG) during the confirmation stage to correct an erroneous binary EEG command. (Downey et al., 2016, J Neuroeng Rehabil; Douglas et al., 2026, Front Hum Neurosci)

The former exits local assistance through the existing control channel; the latter uses residual muscle activity independent of EEG to correct the selection. Cancellation in the latter triggers another candidate action rather than a general robot emergency stop. Neither can be described as having achieved reliable veto at any time for any action.

Ethical arguments, by contrast, emphasize the importance of informed consent and refusal, involving the scope of system intervention the user accepts and questions of responsibility. (Kellmeyer et al., 2016, Camb Q Healthc Ethics)

Therefore, intention correction, action abort, exiting assistance, and refusing to use the system should be interpreted separately in the literature. Machine intervention in commands under safety constraints also needs to be distinguished from autonomous decisions that replace the user's goal. This node did not obtain direct BCI evidence comparing the reliability of different emergency-stop schemes.

### 4. Feedback and Sense of Agency Do Not Guarantee Actual Control Authority

Users' experience of device actions is influenced by feedback and its consistency with expected outcomes. In an online EEG cursor experiment, Evans et al. found that even when visual output deviated from neurally decoded results, participants could still report a high sense of agency as long as it corrected their originally poor control; subjective control was also reported under an experimental condition in which output was not contingent on brain activity. (Evans et al., 2015, PLoS One)

Therefore, a high sense of agency cannot independently prove that the user actually controlled the action, nor can good task performance replace verification of authority. Sense-of-agency assessment and objective tests of erroneous targets, control conflicts, and whether users can correct actions need to be reported separately.

The multimodal interface of Douglas et al. uses different colors and a confirmation stage to represent selection states. This is an implemented form of interaction feedback, but the study did not independently manipulate feedback transparency, so it cannot be concluded that a particular prompting method necessarily increases autonomy. (Douglas et al., 2026, Front Hum Neurosci)

### 5. There Is No Single Optimal Relationship Between Degree of Assistance and User Burden

In a non-BCI teleoperation experiment, the method of Javdani et al. reduced operator input and sped task completion, but users' evaluations of the system were not uniform: some valued efficiency, while others valued direct control authority more. (Javdani et al., 2015, Robot Sci Syst)

In a direct comparison within a BRI, Douglas et al. found that higher automation was associated with lower subjective workload and better usability; under shared control, mean values of some sense-of-agency indicators were higher, but pairwise comparisons did not reach corrected significance. (Douglas et al., 2026, Front Hum Neurosci)

These findings support evaluating automation preference, control needs, and task efficiency separately, rather than assuming that less assistance always means more autonomy or that more assistance always serves the user's interests.

### 6. Assisted Control Cannot Replace Long-Term Evaluation of User Control Ability

The brain-controlled wheelchair training of Tonin et al. with three participants with severe tetraplegia showed that users could acquire noninvasive BMI control skills and use shared control to navigate real environments. However, individual levels of control proficiency differed. (Tonin et al., 2022, iScience)

This study suggests that shared control and user skill need to be examined together, but it did not establish an independent dose–effect relationship between the degree of machine assistance and long-term autonomy, nor can it prove that higher automation necessarily impedes or promotes skill learning.

## Key Studies and Evidence

### 1. Grasping Assistance and Exit Mechanisms in a Human Intracortical BCI: Downey et al. (2016)

- **Participants and design:** Two participants with tetraplegia completed robotic-arm manipulation tasks with and without shared control; the order of test blocks was randomized.
- **Main results:** In the Action Research Arm Test (ARAT) tasks used in the study, the proportion of successful trials increased from 22% to 78% for participant 1 and from 0% to 46% for participant 2. Both participants' subjective task difficulty also decreased.
- **Evidence of authority:** The study documented instances in which participants moved away from an erroneous target and disengaged assistance (Supplementary Video S4; this round verified the main-text description of that video and did not watch the video itself).
- **Limitations:** The sample consisted of only two people. During the assistance phase, some hand commands that did not meet the preset grasp conditions were ignored, so it cannot be described as always providing unconditional full-degree-of-freedom control authority. The experiment mainly measured task performance and difficulty and did not establish independent autonomy-scale results.

(Downey et al., 2016, J Neuroeng Rehabil; Methods, Results, Discussion, Fig. 2, Fig. 4)

### 2. Comparison of Multimodal BRIs at Different Automation Levels: Douglas et al. (2026)

The study recruited 30 healthy adults in a simulated kitchen, forming 15 participant pairs that completed three automation conditions in randomized order. The system combined EEG, eye tracking, and EMG; the input modalities and task procedures were not entirely identical across conditions.

| Condition in the original study | Overall task success | Timeout | Mean completion time (s) |
| --- | --- | --- | --- |
| Assisted teleoperation (AT) | 2/15 (13.3%) | 10/15 | 482.5 ± 50.5 |
| Shared autonomy (SA) | 12/15 (80.0%) | 1/15 | 424.8 ± 104.8 |
| Full automation (FA) | 10/15 (66.7%) | 0/15 | 151.1 ± 14.6 |

Data are task-level results from Table 3 of the original paper; the statistical unit is the participant-pair trial, and they cannot be interpreted as independent success rates of 30 individuals. Times and ± values in the table are retained as in the original.

- Task success rates for both SA and FA were significantly higher than for AT; the difference between SA and FA was not significant (corrected $p=1.00$).
- Subjective workload for FA was significantly lower than in the other two groups, and its SUS usability score was also higher.
- For the sense of positive agency (SoPA), the overall repeated-measures analysis of variance reached significance ($p=0.046$), but the pairwise comparison between SA and FA did not reach significance after Bonferroni correction ($p=0.065$); for the sense of negative agency (SoNA), the overall difference was not significant ($p=0.60$).

**Support and limitations:** The study directly compared performance, workload, and sense of agency, but cannot support the conclusion that the sense of agency under SA is significantly better than under FA or that SA's overall task success rate is significantly higher than FA's. FA still included the user's EEG goal selection and EMG error correction; it did not completely remove human participation. Healthy participants, the virtual environment, multimodal input, and the preset tasks limit extrapolation to the target clinical population.

(Douglas et al., 2026, Front Hum Neurosci; Sections 3.6, 4–5, Tables 1, 3, A2; Fig. 9–11. Formally published on January 15, 2026; volume year 2025; cited as 2026 according to the publisher's recommended citation.)

### 3. Separation of Subjective Sense of Agency from True Neural Control: Evans et al. (2015)

The study used motor-imagery EEG for online cursor control and measured participants' sense of agency by altering the temporal and directional relationship between visual feedback and decoded commands. Under the randomized visual feedback condition, cursor movement was independent of participants' brain activity, yet some participants still reported a sense of control; this experience correlated with the extent to which the cursor moved toward the intended target direction.

The result directly supports distinguishing subjective sense of agency from objective neural control contribution, but the experiment was not a clinical study of a shared robotic arm or wheelchair, so it cannot determine the incidence of misattribution in actual assistive devices.

(Evans et al., 2015, PLoS One; abstract and figure captions for Figs. 2, 4–6)

### 4. Intention Uncertainty and Control Preferences: Javdani et al. (2015)

The study modeled shared robot teleoperation as a decision process with goal uncertainty and compared it with a method that first predicts the goal and then fuses commands. Experiments showed that the proposed method improved task efficiency and reduced user input, but participants differed in preference, reflecting a trade-off between speed and control authority.

The study used ordinary robot teleoperation rather than brain-signal decoding. It provides auxiliary evidence on shared-control methods and user preferences, but cannot directly determine optimal assistance weights for BCI users.

(Javdani et al., 2015, Robot Sci Syst; abstract and conference publication information)

### 5. User Skill and Assistance in a Real Brain-Controlled Wheelchair: Tonin et al. (2022)

Three participants with severe tetraplegia after spinal cord injury received self-paced sensorimotor-rhythm BMI training and used the learned skills in real-world navigation tasks with a smart wheelchair. The study observed individual differences in proficiency and navigation ability supported by shared control.

The study supports the feasibility of combining low-dimensional, uncertain neural control channels with robotic assistance, but the sample was small and it was not a randomized intervention specifically comparing cancellation rights, sense of agency, or long-term autonomy.

(Tonin et al., 2022, iScience; abstract, institutional repository bibliographic information, and PMC-indexed full text)

## Current Best-Supported Answers

1. **Preserving user autonomy is not equivalent to requiring the user to control all actuator degrees of freedom.** Existing direct human BCI evidence supports the user holding authority over goals and task progression while the machine assists with fine movements that are difficult to complete. This division of labor can improve the attainability of specific tasks, but the actual boundaries of authority must be specified. (Downey et al., 2016, J Neuroeng Rehabil)
2. **Intention inference should be treated as an error-prone estimate, not as the user's will itself.** Existing systems exit assistance by changing movement direction or correct a selection through another input channel, demonstrating error-correctable designs; these local mechanisms are not equivalent to a validated right to stop at any time. (Downey et al., 2016, J Neuroeng Rehabil; Douglas et al., 2026, Front Hum Neurosci)
3. **Subjective sense of agency, objective authority, and functional independence need separate evaluation.** When visual feedback is consistent with the goal, the sense of agency may be higher than actual neural control can explain. High success rates, a high sense of agency, or low workload cannot individually prove that users have adequate autonomy. (Evans et al., 2015, PLoS One; Kellmeyer et al., 2016, Camb Q Healthc Ethics)
4. **The degree of assistance needs to be understood in conjunction with the task and user preferences.** Existing robot and BRI experiments suggest possible trade-offs among efficiency, workload, and the experience of direct control, but do not support a fixed optimal assistance proportion or the claim that shared control is superior to full automation on all metrics. (Javdani et al., 2015, Robot Sci Syst; Douglas et al., 2026, Front Hum Neurosci)
5. **Beyond technical design, there are ethical requirements for autonomy.** Informed consent, refusal of intervention, and boundaries of responsibility are requirements raised by existing ethical research; their actual implementation and effectiveness need separate evaluation and cannot be inferred from engineering task success rates. (Kellmeyer et al., 2016, Camb Q Healthc Ethics)

## Evidence Quality and Inference Boundaries

- **Direct versus auxiliary evidence:** Downey, Douglas, Evans, and Tonin provide human BCI or multimodal experimental evidence including BCIs; Javdani et al. is a non-BCI teleoperation study. The argument of Kellmeyer et al. is a neuroethics study, not an intervention-effectiveness trial.
- **Samples and tasks:** Clinical robotic-arm and wheelchair studies have limited samples; the 30 healthy participants in the simulated-kitchen study do not represent target users such as those with ALS. Multiple trials cannot be treated as an equivalent number of independent participants.
- **Confounding variables:** Different automation conditions may simultaneously change input modality, selectable goals, interaction steps, and robot execution strategies. Between-group differences in the study cannot all be attributed to a single automation weight.
- **Interpretation of metrics:** Success rate, workload, sense of agency, and user preference are not the same construct. A significant overall effect does not mean that every pairwise comparison is significant; failure to detect a significant difference also does not prove that two schemes are equivalent.
- **Mechanism and validation:** Having a cancellation or exit function does not mean that its reliability, response latency, accessibility, and success rate under abnormal conditions have been measured. In particular, one cannot assume that all users with severe motor impairment can produce EMG error-correction commands.
- **Translation boundaries:** This node did not verify sufficient controlled evidence on long-term home use, different emergency-stop implementations, or individualized assistance strategies. Short-term task performance cannot replace long-term clinical functional benefit or ethical compliance evaluation.
- **Source coverage:** This round was a targeted search, not a systematic review. The actual verification scope of each reference is given at the end; details from full texts that were not obtained are not filled in.

## Open Questions

The following are questions that the current evidence in this node cannot yet adequately answer; their presence does not mean that related research is absent:

- Under matched input modality, task requirements, and device capabilities, how do different control-authority configurations affect autonomy and long-term preferences in the target population?
- When decoding errors occur, users change intention, or device plans conflict, how reliable are different error-correction, cancellation, and exit mechanisms?
- For users with limited residual motor capacity, how can the trade-offs among accessible veto channels, operational burden, and safety constraints be evaluated?
- As long-term use and user skill change, how does adjustment of assistance strategies affect independent operation ability, control experience, and actual participation in life?

## Related Nodes

- _What Are the [[TBF-BCI/EN/Knowledge Nodes/Scientific and Technological Questions/Real-Time Performance and Human–Machine Collaboration/Bottlenecks in Multi-Degree-of-Freedom Continuous Control|Bottlenecks in Multi-Degree-of-Freedom Continuous Control]]?_: Discusses the dimensionality of direct motor control, decoded information, and the impact of shared control on task performance.
- _How Does Closed-Loop Latency Affect Control Performance?_: Discusses feedback correction, system latency, and adaptation of control strategies, helping to understand the temporal constraints on error-correction channels.

The related nodes above have been delivered in earlier construction tasks, so plain-text citations are used for now.

## References

| Main-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Downey et al., 2016, J Neuroeng Rehabil) | Downey JE, Weiss JM, Muelling K, et al. 2016. Blending of brain-machine interface and vision-guided autonomous robotics improves neuroprosthetic arm performance during grasping. | Journal of NeuroEngineering and Rehabilitation, 13:28. | [DOI](https://doi.org/10.1186/s12984-016-0134-9) · [Journal full text](https://link.springer.com/article/10.1186/s12984-016-0134-9) | Original human iBCI study | Verified Methods, Results, Discussion, and related figure/table legends in the journal full text; supports grasping assistance, arbitration, and error-correction examples; did not watch the supplementary videos themselves. |
| (Douglas et al., 2026, Front Hum Neurosci) | Douglas H, Di Vincenzo M, Dossa RFJ, Nunziante L, Sujit S, Arulkumaran K. 2026. Levels of shared autonomy in brain-robot interfaces: enabling multi-robot multi-human collaboration for activities of daily living. | Frontiers in Human Neuroscience, 19:1718713; published 2026-01-15. | [DOI](https://doi.org/10.3389/fnhum.2025.1718713) · [Journal full text](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2025.1718713/full) | Original human multimodal BRI study | Verified Sections 3.6, 4–5, Tables 1, 3, A2 in the journal full text; note the paired statistical unit, nonsignificant pairwise comparisons, simulated environment, and multimodal limitations. |
| (Evans et al., 2015, PLoS One) | Evans N, Gale S, Schurger A, Blanke O. 2015. Visual Feedback Dominates the Sense of Agency for Brain-Machine Actions. | PLoS ONE, 10(6):e0130019. | [DOI](https://doi.org/10.1371/journal.pone.0130019) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/26066840/) | Original human EEG BCI experiment | Verified PubMed abstract and figure captions for Figs. 2–7; supports separation of sense of agency from actual control contribution; not a clinical shared-robot task. |
| (Javdani et al., 2015, Robot Sci Syst) | Javdani S, Srinivasa SS, Bagnell JA. 2015. Shared Autonomy via Hindsight Optimization. | Robotics: Science and Systems XI. | [Conference paper entry](https://www.roboticsproceedings.org/rss11/p32.html) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/30637295/) | Original robot teleoperation study | Verified conference bibliographic information and PubMed abstract; supports assistance under goal uncertainty and trade-offs between efficiency and authority preferences; not BCI. |
| (Tonin et al., 2022, iScience) | Tonin L, Perdikis S, Kuzu TD, et al. 2022. Learning to control a BMI-driven wheelchair for people with severe tetraplegia. | iScience, 25(12):105418. | [DOI](https://doi.org/10.1016/j.isci.2022.105418) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/36590466/) · [Institutional repository](https://repository.essex.ac.uk/33492/) | Original human noninvasive BMI study | Verified bibliographic information, abstract, and PMC-indexed paragraphs; supports feasibility of training and shared-control navigation; did not obtain the complete full text and does not directly measure autonomy. |
| (Kellmeyer et al., 2016, Camb Q Healthc Ethics) | Kellmeyer P, et al. 2016. The Effects of Closed-Loop Medical Devices on the Autonomy and Accountability of Persons and Systems. | Cambridge Quarterly of Healthcare Ethics, 25(4):623–633. | [PubMed](https://pubmed.ncbi.nlm.nih.gov/27634714/) · [Publisher page](https://www.cambridge.org/core/journals/cambridge-quarterly-of-healthcare-ethics/article/abs/the-effects-of-closedloop-medical-devices-on-the-autonomy-and-accountability-of-persons-and-systems/7B98702DC65194F54EA80FD4103C810E) · [Erratum](https://pubmed.ncbi.nlm.nih.gov/27934577/) | Neuroethics argument | Verified abstract, publisher bibliographic information, and erratum note (adding omitted acknowledgments); supports ethical discussion of autonomy, informed consent, and refusal; provides no engineering effect sizes. |
