---
publish: true
type: application
title: "Brain–Computer Interfaces for Augmentation Tasks"
description: "For users who already have intact natural functions, brain signals assist perception and information filtering, drive cognitive-state-based interface adaptation, and add extra effector control to enhance specific human–machine joint task performance; focuses on actual validation results, incremental value, resource competition, and translation limits."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain–Computer Interfaces for Augmentation Tasks

> **One-line introduction:** Brain–computer interfaces (BCIs) for augmentation tasks use neural information to increase effective input, assist decision making, or expand action-control capacity in existing tasks; human experiments on rapid image filtering, adaptive automation, and control of an additional robotic arm support feasibility under specific conditions, but do not establish that such interfaces generally improve human cognitive or motor ability. (Gerson et al., 2006, IEEE TNSRE; Aricò et al., 2016, Front Hum Neurosci; Penaloza & Nishio, 2018, Sci Robot; Jia et al., 2026, Nat Commun)

## Quick Understanding

Augmentation tasks start from the premise that the user already has some perceptual, cognitive, or motor function and hopes to use a brain interface to complete operations that would otherwise be difficult, or to reduce errors, improve efficiency, and lower burden in a specific task. Augmentation can manifest as a change in the performance of a human–machine joint system, and does not necessarily mean that the user retains stronger ability after leaving the system.

For example, a person can use target-recognition-related activity in EEG to prioritize a large set of images awaiting review, or use a brain interface to control an additional robotic arm while using their own hands for another task. (Gerson et al., 2006, IEEE TNSRE; Penaloza & Nishio, 2018, Sci Robot)

Centered on task goals, this node distinguishes three application routes:

| Application route | Main functional goal | Typical implementation |
| --- | --- | --- |
| Augmentation of perception and information processing | Increase the efficiency with which target information enters subsequent human review | Rapid serial visual presentation combined with EEG target detection |
| Cognitive-state-driven task adaptation | Change task pacing or automation allocation according to user state | EEG workload-estimate-driven adaptive interface |
| Expansion of action and interaction capacity | Add an extra control channel so that natural limbs and artificial effectors work together on a task | Brain interface controlling a third robotic arm or two additional robotic arms |

These routes have been validated separately in existing studies and do not constitute a unified conclusion about maturity or efficacy. (Gerson et al., 2006, IEEE TNSRE; Beauchemin et al., 2024, Front Hum Neurosci; Jia et al., 2026, Nat Commun)

## Application Needs and Applicable Scenarios

### Target Users and Task Requirements

This node focuses mainly on healthy populations or users who retain the target natural function. Actual research participants and intended application populations should be described separately. For example, healthy volunteers operating a robotic arm in a laboratory does not mean that industrial operators can already use the same system to improve productivity.

| Scenario | Actual task | Augmentation goal to be tested |
| --- | --- | --- |
| Large-scale image review | Identify specific targets and arrange subsequent re-checking | Reduce manual review burden at an acceptable miss rate |
| High-workload human–machine operation | Sustained monitoring, tracking, or handling concurrent events | Improve performance or reduce burden without sacrificing safety and situational awareness |
| Adaptive digital learning | Change material presentation pacing according to cognitive load | Improve independent test performance and knowledge retention, not merely change load metrics |
| Operation of an additional effector | Manipulate an extra robotic arm while natural hands perform a task | Increase the set of joint tasks that can be completed without unacceptable loss of natural action |

These are application-evaluation goals summarized from published experimental tasks, not benefits already validated in all real settings. (Gerson et al., 2006, IEEE TNSRE; Aricò et al., 2016, Front Hum Neurosci; Beauchemin et al., 2024, Front Hum Neurosci; Jia et al., 2026, Nat Commun)

### Application Boundaries

This node defines "augmentation" as increasing task capacity or improving task performance relative to an explicit baseline; it does not presuppose an upper limit on healthy human ability, nor does it automatically classify every novel interaction method as effective augmentation.

- Functional substitution mainly gives a person who cannot use a function a substitute channel; functional restoration mainly concerns improvement of an impaired function. This node primarily discusses adding task capacity on top of existing functions.
- Simply recording cognitive state is state sensing; only when it is used to adjust a task and actual outcomes are evaluated can task augmentation be discussed.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] for attention and self-regulation mainly tests whether participants can learn to regulate neural activity and transfer behavior; this node mainly tests human–machine joint performance while the device participates in the task.
- Multi-user collaboration and brain-signal interaction mainly concern information fusion, shared control, or feedback among multiple participants; this node focuses mainly on a task system formed by a single user and a device.
- Drugs, non-closed-loop brain stimulation, and ordinary wearable robots are not accepted as BCI augmentation evidence; devices controlled solely by non-brain signals such as electromyography or eye tracking are also not included on their own.

The above are scope divisions for a knowledge node, not a claim to provide a unified definition for all human augmentation research.

## Scientific and Technical Foundations

### How Neural Information Participates in Augmentation Tasks

Different tasks rely on different information.

| Neural information | Role in the task | Interpretive boundary |
| --- | --- | --- |
| Target-related event-related potential (ERP) | Detect neural responses associated with target recognition in an image sequence to inform image ranking | Detects neural features under a specific task condition, not direct reading of image semantics or complete conscious content. (Gerson et al., 2006, IEEE TNSRE) |
| [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] (EEG) workload or engagement features | Provide state input for adjustments to task pacing, assistance functions, or degree of automation | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] is a state inferred from a calibrated task and model, not a directly measured psychological quantity. (Prinzel et al., 2003, Hum Factors; Aricò et al., 2016, Front Hum Neurosci) |
| Tactile-evoked P300 | Convert selection of a specific vibration stimulus into a command for an additional effector | Selecting a predefined command differs from directly decoding continuous motor trajectories. (Jia et al., 2026, Nat Commun) |

Active BCIs can express commands using neural activity that the user deliberately produces or modulates; reactive interfaces use neural responses evoked by external stimuli; passive brain–computer interfaces (pBCIs) obtain state-related information from the user's current neural signals without requiring an additional explicit control command. This distinction is based on the role of the input information in the interaction, not on whether an EEG device is worn. (Zander & Kothe, 2011, J Neural Eng)

### Human–Machine Joint Control and Neural Resource Allocation

An additional effector (supernumerary effector, SE) can be a wearable robotic limb, an external robot, or a virtual effector. Having more mechanical degrees of freedom does not necessarily mean the user can independently control more degrees of freedom. Augmentation systems must also address competition for attention, sensory, and motor resources between natural-limb control and additional commands, as well as trade-offs among feedback, robotic autonomy, and ergonomics. (Prattichizzo et al., 2021, Prog Biomed Eng; Alsuradi et al., 2024, Front Neurorobot)

In particular, the following must be distinguished:

- The dimensionality of the command set or the number of selectable actions;
- The mechanical degrees of freedom of the robot;
- The degrees of freedom the user can control independently and simultaneously;
- The action complexity contributed by machine autonomous control.

For example, multiple tactile locations can map to different robot commands, while the algorithm only needs to determine whether the current stimulus evokes a target P300 and then identify the command from stimulus timing. This differs from independently decoding continuous movement variables for each mechanical joint at the same time. (Jia et al., 2026, Nat Commun)

### Evaluation Baseline for Augmentation

For a task metric $M$ where higher is better, a descriptive system increment can be defined as:

$$
\Delta M=M_{\mathrm{BCI}}-M_{\mathrm{baseline}}
$$

where $M_{\mathrm{BCI}}$ is the metric under the condition with brain-interface participation and $M_{\mathrm{baseline}}$ is the same metric under an explicit control condition. Both must use the same task and statistical definition; for metrics where lower is better, such as completion time, the difference is interpreted in the reverse direction.

This expression is a metric definition used to illustrate comparison logic in this node, not the algorithm of a specific paper or a unified standard. To determine the incremental value of brain information itself, the baseline should match machine autonomy, other sensors, interface, training, and task conditions as closely as possible. Additional operational capability, original-task performance, and use burden should be evaluated separately, rather than claiming overall augmentation through an unverified composite score.

## Implementation Routes and Interaction Tasks

### Rapid Information Filtering

Rapid serial visual presentation (RSVP) can display a large number of images sequentially. The user attends to a task-specified target, the system detects target-related responses in stimulus-locked EEG, and reorders images according to classifier scores so that images likely to contain a target receive priority in subsequent review. (Gerson et al., 2006, IEEE TNSRE)

Here augmentation occurs within the image-review workflow: the neural classifier assists ranking, while the user still needs to perform recognition or re-checking. Ranking performance cannot directly replace evaluation of end-to-end review speed, miss risk, and task correctness.

### Cognitive-State-Driven Adaptive Interaction

A passive BCI can map EEG features into an estimated workload or engagement state and adjust task difficulty, presentation speed, or the division of work between human and machine according to rules. Existing experiments include EEG engagement triggering switches between manual and automatic tracking modes, workload adaptation in an air-traffic-management simulator, and adjusting the presentation speed of digital learning materials according to cognitive load. (Prinzel et al., 2003, Hum Factors; Aricò et al., 2016, Front Hum Neurosci; Beauchemin et al., 2024, Front Hum Neurosci)

The control output of such systems acts on the task interface or machine, not on automatic brain stimulation. A decrease in estimated workload is not necessarily favorable: the task goal, operator engagement, and appropriateness of automation allocation must also be considered.

### Parallel Operation of an Additional Robotic Arm and Natural Action

The study by Penaloza and Nishio used a non-invasive brain–computer interface enabling healthy participants to control a humanoid robotic arm performing one goal-directed task while their natural arms performed another. (Penaloza & Nishio, 2018, Sci Robot)

Jia and colleagues further investigated a tactile-coded interface that mapped four distinguishable vibration locations to additional control commands and selected commands by detecting P300s associated with the target stimulus. The study tested the brain interface both alone and while participants simultaneously performed a natural two-handed ball-balancing task, and demonstrated multi-step operations with an additional robotic arm. (Jia et al., 2026, Nat Commun)

When an additional robotic arm performs an action, the specific trajectory may still be completed by the robot's control program; therefore, it should be stated explicitly whether the user is responsible for selecting a target, initiating an action, adjusting direction, or controlling a continuous trajectory, and not all degrees of freedom automatically completed by the machine should be credited to the brain interface.

### Shared Autonomy and BCI Performance Enhancement

Shared autonomy can assist control based on the task environment and neural decoding input. The EEG–AI system of Lee and colleagues introduced an AI copilot for cursor target acquisition and robotic-arm pick-and-place. That study included healthy participants and one participant paralyzed by spinal cord injury, with the main goal of improving the control capability of assistive BCIs. (Lee et al., 2025, Nat Mach Intell)

This node cites it only as relevant engineering evidence for augmentation tasks: it shows that machine autonomy can change the actual task performance of the same BCI, but cannot by itself prove expansion of natural ability in healthy people.

### General Task Flow

1. Define the actual functional goal, the conventional operation baseline, and acceptable failure conditions.
2. Acquire task-related brain signals, calibrate the model, and record signal quality and behavioral labels.
3. Convert valid neural features into priorities, state estimates, or control commands.
4. Fuse other inputs or machine autonomy as needed by the task, and provide the user with action results and necessary opportunities for confirmation and correction.
5. Test complete task performance, interference with natural functions, operational burden, and stability over time.

This flow is an application-level summary, not a training or operating standard for any specific system.

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Dimension | Metrics and conditions to report |
| --- | --- |
| Validity of neural information | Online classification accuracy, sensitivity, false-trigger rate, calibration and signal-unavailability proportions; distinguish offline validation from real operation. |
| Perception and filtering | Target recall, false alarms, priority-queue length, complete review time, and miss cost; state target prevalence. |
| Adaptive interaction | Task accuracy, completion time, subjective workload, switching frequency, timing of automation intervention, and user takeover performance. |
| Parallel actions | Success rates, time, and errors for the original and additional tasks separately; joint-task success rate and dual-task cost. |
| Shared autonomy | Performance of the same brain interface with and without assistance, machine contribution, and cost of erroneous intent inference and correction. |
| Actual use | Equipment setup and calibration time, comfort, sense of operational autonomy, training cost, cross-day performance, and maintenance requirements. |
| Sustained capability | If durable user augmentation is claimed, test transfer after device removal through independent tasks and follow-up. |

These dimensions are organized in this node according to different research tasks and do not imply that every study measured all of them.

### Perceptual Filtering and Cognitive Adaptation: Representative Studies

| Study | Subjects, design, and task | Actual results | Interpretive boundary |
| --- | --- | --- | --- |
| Rapid image filtering (Gerson et al., 2006, IEEE TNSRE) | 5 subjects; real-time EEG with RSVP; reorder 2500 images based on classifier output | On average 92% of target images were ranked within the top 250 images (top 10% of the queue) | Here 92% is target recall at a specified ranking cutoff, not binary classification accuracy across all images; it cannot be used to infer a 90% reduction in review time. |
| EEG-adaptive automation (Prinzel et al., 2003, Hum Factors) | Tracking task; switch between manual and automatic modes based on individual EEG engagement, compared with paired-switch and random-switch controls | Reported improved tracking performance and reduced workload, with analysis of secondary-task P300 in relation to task demand | Only qualitative conclusions from the verified abstract are used; not extrapolated to real industrial safety events. |
| Air-traffic-management simulation (Aricò et al., 2016, Front Hum Neurosci) | 12 air-traffic-control trainees; simulated task with and without EEG-triggered adaptive automation assistance | Assistance was mainly enabled during high task demand; the study reported reduced workload | Validated within a simulator; cannot serve as evidence of reduced real air-traffic accident rates or actual deployment. |
| Adaptive digital learning (Beauchemin et al., 2024, Front Hum Neurosci) | 55 adults randomized: 17 fixed pacing, 22 EEG-adaptive, 16 adaptive plus extrinsic motivation; constellation memory task | Between first and last learning blocks, mean learning gain was 51.01 for fixed pacing and 48.79 for adaptive (0–100 scale, p = 0.273); 60.45 for adaptive plus motivation, p = 0.001 versus adaptive alone | Adaptation alone showed no significant learning advantage; no fixed-pacing-plus-motivation group exists, so the interaction between brain interface and motivation cannot be estimated separately; outcome is in-experiment learning performance. |

### Action and Interaction Expansion: Representative Studies

| Study | Subjects, design, and task | Actual results | Interpretive boundary |
| --- | --- | --- | --- |
| Third robotic arm multitasking (Penaloza & Nishio, 2018, Sci Robot) | Healthy participants; non-invasive BMI controlling a robotic arm while natural arms performed another task | Authors report ability to perform the robotic-arm task via BMI while simultaneously using natural limbs | Only the original paper abstract was verified in this round; success rates, training dose, and individual grouping data unsupported by full text are not cited. |
| Tactile-coded additional effector (Jia et al., 2026, Nat Commun) | 10 healthy participants; three-day single- and dual-task experiments plus robotic-arm functional demonstration; 4 participants in continuous-detection subexperiment | Mean online target-recognition accuracy 74.79% in single task and 59.69% in dual task; dual-task day 1 to day 3 success rate increased by 16.56 percentage points (adjusted p = 0.028); day 3 difference between single and dual task was not significant (p = 0.058) | Cross-day mean accuracy and day-3 comparison use different statistical definitions; failure to detect a difference is not strict equivalence. Four selectable commands do not equal four independent continuous control variables. |
| AI-copilot-assisted BCI (Lee et al., 2025, Nat Mach Intell) | 3 healthy participants and 1 participant paralyzed by spinal cord injury completed the full protocol; compared cursor target acquisition with and without AI copilot, plus robotic-arm pick-and-place | In the cursor task, the copilot increased mean target-acquisition rate to 2.1 times in the healthy group and 3.9 times in the paralyzed participant | Healthy participants performed actual limb movements that produced control-related EEG; participants were screened for decodability; this is an assistance benefit of AI to BCI, not capability enhancement relative to a conventional mouse or natural limbs. |

### Specific Interpretation of Dual-Task Results

The 2026 tactile-coding study separately evaluated effective rotation time for natural two-handed ball balancing (total task time divided by successful rotations) and mean rotation time including failed attempts. No significant differences in these metrics were found across baseline, dual-task calibration, and online conditions over the three days. The authors also demonstrated sequentially commanding an additional robotic arm to manipulate a cup and a straw while natural hands were engaged in another task. (Jia et al., 2026, Nat Commun)

These results support expansion of parallel-action capability under specific tasks, but the robotic-arm functional demonstration is not a success-rate trial in which all participants completed a uniform task. Study size, complexity of the natural task, number of training days, and command format limit generalization; it cannot be concluded that arbitrary additional actions do not draw on natural motor or attentional resources.

### Synthesized Evidence and Negative Results

The 2026 systematic review by Kulkarni and Kuber included 27 studies with physiological sensing, state classification, decision making, and automated intervention components, with about 70% using EEG. Only about one third reported latency information, and included systems reacted to states that had already appeared rather than predicting states in advance. Its search ended in March 2026 and included non-brain-signal physiological sensing systems, so neither all included studies nor their classification performance can be treated as evidence of BCI augmentation efficacy. (Kulkarni & Kuber, 2026, Bioengineering)

Existing evidence can support prototypes of task augmentation under specific conditions; some studies used matched controls, while others provided only functional demonstrations. Non-significant results in the digital learning trial, early performance differences in the dual-task study, and mixed contributions of neural information and machine autonomy all show that augmentation is not an automatic result of adding a brain interface.

The studies verified in this round cannot support the following general conclusions: BCIs outperform conventional keyboard, mouse, eye-tracking, or EMG input; all users can learn interference-free additional limb control; training yields durable intellectual or motor enhancement after device removal; or laboratory performance translates directly into productivity or safety benefits.

## Current Maturity and Translation Conditions

The systems covered by this node already have real-time human experiments and validation in some controlled target tasks, such as image ranking, simulated air-traffic control, digital learning, and robotic-arm operation. The tactile-coding study published on 2026-07-02 further provides evidence of multi-day training and additional robotic-arm functional demonstration. (Gerson et al., 2006, IEEE TNSRE; Aricò et al., 2016, Front Hum Neurosci; Beauchemin et al., 2024, Front Hum Neurosci; Jia et al., 2026, Nat Commun)

The search and verification date for this round was 2026-12-07. The search was used to construct a representative knowledge node, not as a preregistered systematic review; it did not confirm large-scale commercial deployment or long-term field benefits for healthy users of the specific research prototypes above, nor did it exhaustively survey global consumer devices, medical-device regulation, and commercial markets. This node is not centered on medical treatment and does not set general medical indications or regulatory classes.

Further translation should focus on:

- Whether brain signals provide incremental value sufficient to offset equipment costs relative to ordinary input, pure automation, or other assistance methods.
- Online signal stability, response speed, and false-trigger control under actual movement, muscle activity, and cross-day variation.
- Effects of additional control on natural action, attention allocation, and situational awareness, and reasonable allocation of machine autonomy.
- Device ergonomics, feedback channels, maintenance, training time, and actual user acceptance.
- Long-term independent evaluation and failure handling in target work settings.

These requirements are summarized from existing application results and design challenges described in reviews, not unified certification standards. (Prattichizzo et al., 2021, Prog Biomed Eng; Alsuradi et al., 2024, Front Neurorobot; Kulkarni & Kuber, 2026, Bioengineering)

## Safety, Ethics, and Practical Limits

### Signal Reliability and Task Risks

Brain signals are affected by recording conditions; erroneous state estimation or misclassification of control commands can cause unnecessary task switching, missed detections, or unintended robot movements. For an additional robotic arm, mechanical motion risks and risks of EEG recording itself should be evaluated separately. Independent safety constraints, reversible actions, human takeover, and failure-degradation mechanisms should be set according to the task, rather than treating a neural classifier as the sole safety barrier.

These are risk assessments and design requirements proposed on the basis of the described system structures, not verified statements that an accident occurred in a given study. This round did not obtain data sufficient to estimate long-term adverse events, mechanical injury, or actual accident rates, and does not equate non-invasiveness with a risk-free overall system.

### Attentional Resources and Long-Term Burden

An additional effector may introduce extra attentional and feedback-processing tasks; robotic mechanical design, wearing comfort, and control burden are also important constraints in real applications. (Prattichizzo et al., 2021, Prog Biomed Eng; Alsuradi et al., 2024, Front Neurorobot)

Performance should be evaluated separately at initial calibration, during sustained use, after device removal, and at task interruption. Short dual-task experiments or performance improvements during training cannot replace evaluation of long-term fatigue, operational errors, and maintenance burden. This round did not adequately verify quantitative data on these long-term outcomes or cost-effectiveness.

### Autonomy, Privacy, and Fairness

Augmentation applications for healthy users should make clear whether participation is voluntary, the purposes and accuracy limits of neural-state estimation, and rules for data access, storage, and withdrawal. Educational and workplace settings in particular should prevent mandatory monitoring, unauthorized ability ranking, or excessive inference in the name of augmentation.

Shared-autonomy systems should enable users to distinguish their own intentions from actions automatically completed by the machine, and retain reasonable authority to reject, correct, and stop. The above are governance and design principles, not observations that specific research systems infringed privacy or caused discrimination.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Gerson et al., 2006, IEEE TNSRE) | Gerson AD, Parra LC & Sajda P (2006). Cortically coupled computer vision for rapid image search. | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 14(2), 174–179. | [10.1109/TNSRE.2006.875550](https://doi.org/10.1109/TNSRE.2006.875550) | Real-time human image-filtering experiment | Verified PubMed full abstract; 92% is target recall within the top 10% image queue; full-text workflow timing unavailable. |
| (Prinzel et al., 2003, Hum Factors) | Prinzel LJ III, Freeman FG, Scerbo MW, Mikulka PJ & Pope AT (2003). Effects of a psychophysiological system for adaptive automation on performance, workload, and the event-related potential P300 component. | Human Factors, 45(4), 601–613. | [10.1518/hfes.45.4.601.27092](https://doi.org/10.1518/hfes.45.4.601.27092) | Human controlled experiment on adaptive automation | Verified PubMed abstract; qualitative task results used, unverified sample size and effect sizes not extracted. |
| (Zander & Kothe, 2011, J Neural Eng) | Zander TO & Kothe C (2011). Towards passive brain-computer interfaces: applying brain-computer interface technology to human-machine systems in general. | Journal of Neural Engineering, 8(2), 025005. | [10.1088/1741-2560/8/2/025005](https://doi.org/10.1088/1741-2560/8/2/025005) | Conceptual and methodological review | Verified PubMed and publisher public bibliography and abstract; used for the passive BCI concept, not as task-benefit evidence. |
| (Aricò et al., 2016, Front Hum Neurosci) | Aricò P, et al. (2016). Adaptive Automation Triggered by EEG-Based Mental [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] Index: A Passive Brain-Computer Interface Application in Realistic Air Traffic Control Environment. | Frontiers in Human Neuroscience, 10, 539. | [10.3389/fnhum.2016.00539](https://doi.org/10.3389/fnhum.2016.00539) | Human experiment in an air-traffic-control simulator | Verified PubMed abstract and PMC searchable Discussion; direct full-text access restricted. Supports load adaptation in simulated tasks, not actual accident-rate conclusions. |
| (Penaloza & Nishio, 2018, Sci Robot) | Penaloza CI & Nishio S (2018). BMI control of a third arm for multitasking. | Science Robotics, 3(20), eaat1228. | [10.1126/scirobotics.aat1228](https://doi.org/10.1126/scirobotics.aat1228) | Human additional-robotic-arm control experiment | Verified original PubMed abstract and bibliography; numerical values unsupported by full text not used. |
| (Prattichizzo et al., 2021, Prog Biomed Eng) | Prattichizzo D, et al. (2021). Human augmentation by wearable supernumerary robotic limbs: review and perspectives. | Progress in Biomedical Engineering, 3(4). | [10.1088/2516-1091/ac2294](https://doi.org/10.1088/2516-1091/ac2294) | Academic review | Verified PubMed abstract; supports trade-offs among additional limbs, ergonomics, control degrees of freedom, and autonomy; not limited to brain-signal control. |
| (Alsuradi et al., 2024, Front Neurorobot) | Alsuradi H, Hong J, Mazi H & Eid M (2024). Neuro-motor controlled wearable augmentations: current research and emerging trends. | Frontiers in Neurorobotics, 18, 1443010. | [10.3389/fnbot.2024.1443010](https://doi.org/10.3389/fnbot.2024.1443010) | Review of wearable augmentation | Verified PubMed abstract and searchable PMC body scope and design themes; covers both EEG and EMG, so cannot be treated as evidence of overall BCI efficacy. |
| (Beauchemin et al., 2024, Front Hum Neurosci) | Beauchemin N, et al. (2024). Enhancing learning experiences: EEG-based passive BCI system adapts learning speed to cognitive load in real-time, with motivation as catalyst. | Frontiers in Human Neuroscience, 18, 1416683. | [10.3389/fnhum.2024.1416683](https://doi.org/10.3389/fnhum.2024.1416683) | Randomized-group digital learning experiment | Verified journal abstract, Materials and methods 3.1–3.2, and Table 4; distinguishes adaptation alone from added extrinsic motivation; no fixed-pacing-plus-motivation group. |
| (Lee et al., 2025, Nat Mach Intell) | Lee JY, et al. (2025). Brain–computer interface control with artificial intelligence copilots. | Nature Machine Intelligence, 7(9), 1510–1523; published 2025-09-01. | [10.1038/s42256-025-01090-y](https://doi.org/10.1038/s42256-025-01090-y); [PMC author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC12599856/) | Human EEG–AI shared-autonomy experiment | Verified PMC author manuscript Results (Fig. 4–5 passages) and Methods participant and action configuration; used for BCI control assistance, not confirmation of natural-function enhancement in healthy people. |
| (Jia et al., 2026, Nat Commun) | Jia T, et al. (2026). Concurrent control of natural and robotic limbs through a tactile-encoded brain-computer interface. | Nature Communications, 17, 8229; published 2026-07-02. | [10.1038/s41467-026-75213-3](https://doi.org/10.1038/s41467-026-75213-3) | Multi-day human single-/dual-task experiment and robotic-arm functional demonstration | Verified journal abstract, Results Fig. 3–5, Discussion, and Methods Participants; distinguishes recognition success rate, natural-task metrics, functional demonstration, and independent continuous control. |
| (Kulkarni & Kuber, 2026, Bioengineering) | Kulkarni AR & Kuber PM (2026). Detecting and Improving Human Cognitive State in Real-Time Using Data-Driven Adaptive Systems: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]]. | Bioengineering, 13(7), 734; published 2026-06-24. | [10.3390/bioengineering13070734](https://doi.org/10.3390/bioengineering13070734) | Review of physiological-state adaptive systems | Verified PubMed abstract, publisher bibliography, and searchable PMC Methods; search through March 2026, includes other physiological signals, not a meta-analysis of BCI task benefits. |
