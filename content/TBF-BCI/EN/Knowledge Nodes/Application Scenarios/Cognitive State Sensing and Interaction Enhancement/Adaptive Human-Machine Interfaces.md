---
publish: true
type: application
title: "Adaptive Human–Machine Interfaces"
description: "On neural-state-driven adaptation in human–machine interaction: how passive brain–computer interfaces participate in interface presentation, task difficulty, automation allocation, and error recovery, with a focus on closed-loop decision making, matched controls, actual task benefits, and translation limits."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Adaptive Human–Machine Interfaces

> **One-line introduction:** Adaptive human–machine interfaces use online-acquired neural information together with task context to adjust interface behavior, task demands, or assistance strategies for specific human–machine interaction tasks; closed-loop EEG- and fNIRS-driven experiments support feasibility and some task-level benefits, but neural adaptation cannot yet be considered generally superior to conventional adaptation methods. (Zander & Kothe, 2011, J Neural Eng; Afergan et al., 2014, CHI; Aricò et al., 2016, Front Hum Neurosci; Kulkarni & Kuber, 2026, Bioengineering)

## Quick Understanding

An adaptive human–machine interface (adaptive user interface) is a system that can automatically adjust interaction behavior based on information about the user, the task, or the environment. This node focuses on neuroadaptive interfaces, a class in which brain signals participate in the adjustment decision, rather than on all software capable of personalization or automatic layout changes.

In a passive brain–computer interface (pBCI), the user does not have to deliberately generate a brain-control command for each adjustment. The system obtains neural information related to workload, attentional engagement, error perception, and similar states from ongoing activity, and combines it with task rules to form machine behavior. (Zander & Kothe, 2011, J Neural Eng; Klug et al., 2025, Neural Interfaces)

For example, an air-traffic-control simulator can enable an assistive interface during high-demand phases estimated from EEG; a digital learning system can adjust the presentation speed of items and feedback according to workload estimates; a robot control system can restore control authority after detecting the user's neural response to an abnormal action. (Aricò et al., 2016, Front Hum Neurosci; Beauchemin et al., 2024, Front Hum Neurosci; Lopes-Dias et al., 2019, Sci Rep)

The core question is not whether a brain-state score can be obtained, but under which conditions the system should take which action, whether that action produces measurable real benefits, and whether the user can understand, correct, or stop an inappropriate adjustment.

## Application Needs and Applicable Scenarios

### Target Users and Task Requirements

| Scenario | Interaction problem to be solved | Scope of existing validation |
| --- | --- | --- |
| Continuous monitoring and multitask operation | Appropriately allocate manual operation and automated assistance as demands change | Human experiments in tracking tasks and air-traffic-control simulators; these do not establish a reduction in real accident risk. (Prinzel et al., 2003, Hum Factors; Aricò et al., 2016, Front Hum Neurosci) |
| Complex task management | Match the number or difficulty of tasks to the user's current state | fNIRS-based dynamic regulation in a multi-UAV path-planning simulation. (Afergan et al., 2014, CHI) |
| Digital learning | Adapt material presentation and response time to the learning process | EEG-driven real-time pacing adaptation and group-controlled experiments; independent learning benefits remain uncertain. (Beauchemin et al., 2024, Front Hum Neurosci) |
| Games and interactive experience | Adjust challenge level or pacing to maintain appropriate engagement | EEG-driven Tetris difficulty-adjustment prototype; no general experiential advantage has been demonstrated. (Ewing et al., 2016, Front Hum Neurosci) |
| Human–machine collaboration and error recovery | Use the user's neural response to machine feedback to help detect or correct abnormalities | Studies of implicit cursor control and real-time robot error-related potential detection. (Zander et al., 2016, PNAS; Lopes-Dias et al., 2019, Sci Rep) |

The main human research participants are healthy volunteers, air-traffic-control trainees, and individuals with experience in specific experimental tasks. Success in vocational training or simulated operation environments is not equivalent to stable deployment in real jobs, nor does it imply that the results apply to people with motor disorders or other clinical populations.

### Application Boundaries

This node belongs to the theme "Cognitive State Sensing and Interaction Enhancement," focusing on how brain information participates in interface decisions and on the actual interaction effects of the adjustments themselves.

| Adjacent application | How this node differs |
| --- | --- |
| Cognitive workload monitoring | That topic mainly evaluates the validity of state estimation; this node further examines how estimates trigger adaptation and produce task benefits. |
| Fatigue and alertness monitoring | That topic focuses mainly on risks of fatigue, drowsiness, and reduced alertness; this node focuses on dynamic changes in general interaction strategies. |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] for attention and self-regulation | That topic mainly examines whether the user learns to regulate neural activity; this node mainly examines whether the machine changes behavior according to state. |
| Brain–computer interfaces for augmentation tasks | That topic focuses on overall expansion of task capacity; this node focuses on neural-state-driven interface and automation decisions. |
| Brain-controlled games and immersive interaction | That topic takes gaming and immersive experience as its functional goal; this node uses games only as an example of an adaptation mechanism. |

Merely recording EEG, recognizing states offline, or having researchers select an interface before an experiment based on brain signals cannot be regarded as a running adaptive closed loop. Systems that adjust automatically using only behavioral data, eye tracking, or historical preferences serve as important controls but do not constitute independent BCI evidence. Algorithmic adaptation that updates the parameters of the BCI decoder itself also does not necessarily constitute user-facing interface adaptation.

This node does not expand on the complete neural mechanisms of the various cognitive states, specific device architectures, or safety-critical industry certification standards.

## Scientific and Technical Foundations

### Passive Brain–Computer Interfaces and Implicit Information Input

A pBCI treats brain activity naturally generated during interaction as an additional input, without requiring the user to deliberately issue each control command. Information obtained in relevant studies includes cognitive workload, attentional engagement, and error perception of machine actions. (Zander & Kothe, 2011, J Neural Eng; Klug et al., 2025, Neural Interfaces)

| Neural observable and features | Possible role in the interface | Interpretive boundary |
| --- | --- | --- |
| EEG band power and composite indices | Estimate states such as workload and task engagement to trigger assistance or difficulty changes | Band changes are influenced by multiple factors and are not a direct readout of any single psychological state. |
| fNIRS hemoglobin-related changes | Estimate sustained task demand and inform adjustments on slower time scales | Hemodynamic responses have a time delay and cannot be used directly for arbitrarily fast interaction events. |
| Error-related potential (ErrP) | Provide the user's neural response to an error or abnormal machine feedback to support error correction | A neural response is not equivalent to an objective error or an explicitly confirmed user intention. |

These features correspond to actual neuroadaptive studies and cannot be transferred directly across tasks without validation. (Afergan et al., 2014, CHI; Aricò et al., 2016, Front Hum Neurosci; Ferrez & Millán, 2008, IEEE TBME; Lopes-Dias et al., 2019, Sci Rep)

### The Human–Machine–Environment Closed Loop

Neuroadaptation can be understood through the following information chain:

Task and environment changes → changes in the human's cognitive and behavioral state → neural information acquisition and state estimation → selection of an adaptation strategy → interface or machine action → the human perceives the action and continues the task.

Ewing and colleagues used a biocybernetic loop to adjust game demands; Zander and colleagues studied how implicit neural responses can progressively accumulate the user's evaluation of machine actions. These two implementations show respectively that state feedback and event feedback can participate in adjusting machine behavior, but neither establishes a unified optimal adaptation strategy. (Ewing et al., 2016, Front Hum Neurosci; Zander et al., 2016, PNAS)

At the application level, the relationship can be abstractly expressed as:

$$
\widehat{s}_t=f_{\phi}(X_{t-W:t},c_t)
$$

$$
a_t=\pi(\widehat{s}_t,c_t,a_{t-1},q_t)
$$

where $X_{t-W:t}$ is the window of neural observations up to time $t$, $c_t$ is task and environment context, $\widehat{s}_t$ is the estimated state, $q_t$ denotes signal quality or model confidence information, $a_t$ is the adaptation action, and $\pi$ is the decision policy. An action may be to maintain the current interface, not execute an adjustment, request human confirmation, or enable assistance. These formulas are an abstraction of the information relations proposed in this node and are not the algorithm of any specific study.

The validity of the state estimator and that of the adaptation controller should be distinguished: the former answers "what state is likely at present," while the latter answers "given this state and task condition, should the system change, and how."

### Adaptation Goals, Decision Making, and Stability

The state score itself should not be the sole optimization target. For example, providing assistance when workload is too high may be beneficial, but reducing operational tasks excessively can also produce under-demand and disengagement. The same low-workload estimate can have different meanings in learning, rest, and safety monitoring. (Aricò et al., 2016, Front Hum Neurosci)

The following are application-level principles for closed-loop design, not established universal clinical or engineering standards:

- Set a target state or acceptable range according to the task rather than assuming that lower workload or higher engagement is always better.
- Allow holding, non-adjustment, rejection of uncertain decisions, and handoff to a human.
- Account for the feature window, the speed of state change, and the actual timing of machine actions; windows that are too short may be unstable, and windows that are too long may lag.
- Use appropriate hysteresis, minimum dwell time, switching costs, or similar mechanisms to reduce frequent switching; parameters must be validated for the specific task.
- When automation changes the task, the data distribution seen by the state estimator may also change, so model reliability after loop closure must be tested.

A 2026 systematic review found that the included real-time cognitive-state adaptation systems mainly used fixed or threshold rules, with only one using reinforcement learning to select interventions; future predictive and multi-state adaptation remains a direction requiring further validation. (Kulkarni & Kuber, 2026, Bioengineering)

## Implementation Routes and Interaction Tasks

### Task Demands and Automation Allocation

Prinzel and colleagues switched between manual and automatic tracking modes based on an individual EEG engagement index, with paired-switch and random-switch control conditions to examine the relationship between switching timing and actual performance. (Prinzel et al., 2003, Hum Factors)

Aricò and colleagues connected an individualized EEG workload index to an air-traffic-control simulator, enabling radar-interface assistance during high-demand periods and removing it when unnecessary. The study used online brain signals to determine trigger timing; calibration classification performance, trigger counts, and final behavioral outcomes need to be evaluated separately. (Aricò et al., 2016, Front Hum Neurosci)

Afergan and colleagues used fNIRS state sensing in a multi-UAV path-planning simulation and dynamically adjusted demand by increasing or decreasing the number of UAVs involved in the task. Here the machine action is adjusting the number of simulated tasks, not continuously controlling UAVs directly from brain signals. (Afergan et al., 2014, CHI)

### Adaptation of Information Presentation and Task Pacing

Beauchemin and colleagues adjusted the display duration of constellation-memory items and feedback according to high, medium, and low EEG workload classes in a digital learning interface. The baseline display window was 5 seconds, adjusted in 1-second steps within the 3–8 second range: slower presentation under high workload, faster under low workload, and unchanged under medium workload. This rule is specific to that experiment and is not a general pacing standard for instruction. (Beauchemin et al., 2024, Front Hum Neurosci)

Ewing and colleagues mapped frontal theta- and parietal alpha-related indices to adjustments in Tetris block-fall speed and compared different trigger sensitivities and manual adjustment conditions. This task shows that adaptation involves not only detection but also adjustment frequency, magnitude, and the player's control rights. (Ewing et al., 2016, Front Hum Neurosci)

### Implicit Evaluation and Error Recovery

Machines can use EEG information related to the user's error perception to help decide whether their behavior needs to change. Ferrez and Millán studied ErrPs occurring after participants observed recognition errors of an interface in simulated brain–computer interaction, providing human experimental evidence for feedback validation, but the study does not directly demonstrate general real-time automatic error-correction performance. (Ferrez & Millán, 2008, IEEE TBME)

Zander and colleagues demonstrated cursor interaction without requiring the user to explicitly issue a movement command for each step: the machine probes through a series of actions and feedback, accumulating implicit evaluation information obtained from EEG to adjust subsequent behavior. This is a proof of concept for neuroadaptation in a constrained task, not decoding of arbitrary thoughts or complete preferences. (Zander et al., 2016, PNAS)

In the real-time robot task of Lopes-Dias and colleagues, participants used their right hand to move a robotic arm toward a target. Control was artificially interrupted in a subset of trials to induce error perception, and authority was restored after online ErrP detection. This system embodies event-driven restoration of control, not automatic recognition of all real robot failures. (Lopes-Dias et al., 2019, Sci Rep)

### General Implementation Flow

1. Define the task goal, permitted adaptation actions, user authority, and consequences of potential misclassification.
2. Acquire brain signals, task context, and necessary behavioral data, and check quality and time synchronization.
3. Calibrate and validate the state estimator, determining valid outputs, low-confidence conditions, and rejection rules.
4. Feed estimates into the decision policy to change the interface, task, or assistance functions, and provide corresponding feedback.
5. Record the reason for each trigger, the adaptation action, human takeover, and subsequent performance, evaluating the closed loop rather than only the classification model.

This flow is summarized from representative studies and is not a programming specification, device operating procedure, or industry safety code for any specific system.

## Application Evaluation and Actual Evidence

### Evaluation Metrics and Control Designs

| Dimension | Metrics to be reported independently |
| --- | --- |
| State estimation | Online and offline classification metrics, target labels, cross-session generalization, proportion of rejections and valid data |
| Adaptation decisions | Trigger appropriateness, missed triggers, false triggers, switching frequency, action duration |
| End-to-end timing | Complete latency from acquisition and window accumulation, preprocessing, model inference, transmission, interface execution, to actual feedback |
| Task functionality | Completion time, error rate, accuracy, work output, abnormal recovery, and takeover performance |
| User experience | Subjective workload, sense of control, comprehensibility, satisfaction, wearing and calibration burden |
| Long-term performance | Cross-day stability, user retention, signal drift, repeated calibration costs, and outcomes in real settings |

Closed-loop benefits can be progressively separated using three types of controls: a fixed interface to test the overall benefit of adaptation; rule- or behavior-based adaptation to test the incremental value of brain signals; and matched random or paired triggers to test whether choosing adjustment timing according to the current individual state is beneficial. Assistance capability, available actions, timing, and interface conditions should also be matched as far as possible. These are evaluation design requirements proposed in this node; it cannot be assumed that every existing study includes all of them.

If $M$ is a same-task metric for which higher is better, $M_{\mathrm{neuroadaptive}}-M_{\mathrm{matched}}$ can be used as a descriptive increment; for metrics where lower is better, the interpretation is reversed. Comparisons should use an explicit matched baseline and uncertainty estimates.

### Representative Task-Adaptation Studies

| Study | Subjects, task, and controls | Main results | Interpretive boundary |
| --- | --- | --- | --- |
| (Prinzel et al., 2003, Hum Factors) | EEG engagement-driven switching between manual and automatic tracking modes, comparing paired and random switching | Authors report improved tracking performance and reduced workload | Abstract verified in this round; sample size and specific effect sizes unavailable; not extrapolated to real driving or industrial safety benefits. |
| (Afergan et al., 2014, CHI) | fNIRS monitoring in multi-UAV path-planning simulation, increasing or decreasing task count according to state | Authors report 35% fewer errors relative to baseline | Relative error reduction in the conference abstract, not classification accuracy or a 35-percentage-point reduction; verifiable sample, baseline details, and full statistical analyses unavailable in this round. |
| (Aricò et al., 2016, Front Hum Neurosci) | 12 air-traffic-control trainees; simulated task with and without EEG-triggered automated assistance | Offline calibration classification 75% ± 10%; more triggers in high-demand periods (p = 0.04); improved weighted reaction-time performance (p = 0.045); non-significant NASA-TLX difference (p = 0.068) | Calibration accuracy is not interpreted as online accuracy; the assisted versus unassisted comparison does not isolate the independent value of EEG triggering relative to conventional triggering. |
| (Ewing et al., 2016, Front Hum Neurosci) | 10 participants in online Tetris adaptation phase, comparing three trigger sensitivities and manual adjustment | Immersion questionnaire means 64.7, 65.5, and 66.1, versus 73.9 for manual; overall difference not significant | Different automatic control settings changed system behavior but did not demonstrate an immersion advantage; manual and automatic conditions differ in control rights. |
| (Beauchemin et al., 2024, Front Hum Neurosci) | 55 participants: 17 fixed pacing, 22 EEG-adaptive, 16 adaptive plus motivation; constellation memory | Learning gain from first to last block (0–100): fixed 51.01, adaptive 48.79 (p = 0.273); adaptive plus motivation 60.45, p = 0.001 versus adaptive | EEG adaptation alone showed no learning advantage; no fixed-pacing-plus-motivation group exists, so interaction effects cannot be separated; in-experiment memory results are not long-term knowledge retention. |

### Evidence on Error Perception and Implicit Interaction

| Study | Design and task | Main results | Interpretive boundary |
| --- | --- | --- | --- |
| (Ferrez & Millán, 2008, IEEE TBME) | 5 healthy volunteers; human–machine/robot interaction with simulated interface errors; classifier trained on previously recorded data | Mean single-trial recognition rates 83.5% for correct and 79.2% for error trials; training data dating back as far as about three months | Event-locked recognition experiment; does not establish asynchronous real-time error-correction performance or long-term everyday stability. |
| (Zander et al., 2016, PNAS) | Controlled cursor interaction accumulating implicit neural evaluations associated with machine actions | Demonstrates adaptive cursor interaction without an explicit command for each step | Based on public research summaries and bibliographic records in this round; insufficiently verified sample and numerical values were not used; does not support reading arbitrary intentions. |
| (Lopes-Dias et al., 2019, Sci Rep) | 15 participants; natural right-hand control of a robotic arm; control aborted in 30% of trials; authority restored after ErrP detection | Online asynchronous detection mean true positive rate 70%, true negative rate 86.8% | Event-detection result in a preset abnormal task, not a detection rate for all robot failures or an actual safety guarantee; should not be treated as an overall task success rate. |

### Key Counterexamples and Interpretation of Functional Benefits

In the air-traffic-control experiment, the study's EEG workload index decreased when assistance was provided during difficult tasks, while the overall difference in subjective NASA-TLX did not reach significance. Because this index was also the system's trigger input, application value must be verified with independent behavioral or subjective outcomes; the reported improvement in weighted reaction time is a separate line of evidence, not a direct confirmation of workload-estimation accuracy. (Aricò et al., 2016, Front Hum Neurosci)

The digital learning study also found that, relative to fixed pacing, EEG adaptation alone produced a lower time-pressure subscale score (p = 0.012), but the overall subjective workload difference was not significant (p = 0.055), overall cognitive engagement showed no significant difference, and the enjoyableness subscale score was lower (p = 0.002). Therefore, relieving one aspect of burden, improving overall experience, and improving learning outcomes cannot substitute for one another. (Beauchemin et al., 2024, Front Hum Neurosci)

### Synthesized Evidence and Current Boundaries

In their 2026 systematic review, Kulkarni and Kuber examined 27 studies with physiological sensing, cognitive-state classification, decision making, and automatic adjustment components, 19 of which (about 70%) used EEG. The final search was conducted in March 2026, and the inclusion scope covered non-brain-signal physiological systems and neurofeedback training, so not all included studies are strictly interface adaptation in the sense of this node.

The review reports that about 33% of studies provided latency information, and all included systems performed reactive adjustments after a state appeared, without demonstrating predictive intervention before implementation; the review found no sufficient demonstration of cross-session stability or included studies that had reached field-validation stage. The authors also noted problems such as circular label validation and insufficient controls. These statements describe the studies included in that review and cannot imply that no field systems exist globally or that no cross-session decoding evidence exists in other studies. The review did not perform a formal certainty-of-evidence rating, nor a pooled effect size for unified functional benefits. (Kulkarni & Kuber, 2026, Bioengineering)

Existing data support the technical feasibility of brain-state-driven interface adjustments, task-difficulty changes, and error recovery, with functional benefits observed in some tasks. They are not sufficient to conclude that neural adaptation is superior to conventional adaptation for arbitrary interfaces, necessarily reduces workload, improves all user experiences, or produces long-term real safety benefits.

## Current Maturity and Translation Conditions

Neuroadaptive interfaces have been operated online in controlled tasks, including tracking tasks, complex path-planning simulations, air-traffic-control simulations, games, digital learning, and robot control. They differ considerably in state labels, decision mechanisms, control authority, sensors, and evaluation outcomes, so the maturity of one system cannot represent the entire field. (Afergan et al., 2014, CHI; Aricò et al., 2016, Front Hum Neurosci; Lopes-Dias et al., 2019, Sci Rep; Beauchemin et al., 2024, Front Hum Neurosci)

The literature verification date for this round was 2026-12-07, and the most recent synthesized study included was a systematic review published on 2026-06-24. That review notes that most included systems remain at an early validation stage and lack cross-session stability and field-evaluation data. (Kulkarni & Kuber, 2026, Bioengineering)

Further translation requires:

- Clarifying the incremental value of brain signals relative to task logs, behavior, and other sensors, rather than treating neural input itself as a justification.
- Validating state recognition, signal availability, end-to-end latency, and control-policy stability in the target environment.
- Conducting matched non-neural adaptation controls and separately evaluating the contributions of state detection, strategy selection, and assistance capability.
- Defining the scope of machine autonomy, human control authority, comprehensibility of adaptive behavior, and abnormal fallback mechanisms.
- Evaluating long-term use burden, cross-day performance, maintenance costs, and actual task outcomes, with particular attention to initial calibration failures and non-eligible users.
- Applying independent risk controls and verification procedures that meet applicable industry requirements in safety-critical settings.

These are translation conditions summarized from existing research gaps, not uniform technical standards. This node focuses mainly on non-clinical human–machine interaction and has not comprehensively surveyed commercial products, industry certifications, regulatory approvals, or actual deployment scale; it does not claim that broad commercialization has been achieved or that no related products exist globally.

## Safety, Ethics, and Practical Limits

### Maladaptive Responses and Automation Risks

Inaccurate neural-state estimation, feedback delays, or poorly designed policies can cause unnecessary interface switching, information hiding, task interruption, or automated intervention. ErrP detection has both false positives and false negatives; real tasks must also consider whether the user notices the error, whether feedback is comprehensible, and whether the machine action is reversible. (Lopes-Dias et al., 2019, Sci Rep)

In safety-critical operations, brain signals should be treated as auxiliary input, with independent safety boundaries, human takeover, and fail-safe degradation retained. Low EEG workload or absence of detected error cannot by itself confirm operational safety. The possibility of frequent switching, automation surprises, and degraded situational awareness should be evaluated in the complete interaction. The above are potential risk assessments based on system structure, not reports of incidents in specific systems.

### Signal Quality, Long-Term Stability, and Use Burden

Wearing, calibration, movement restrictions, and signal artifacts of EEG and fNIRS can affect real-world use. Systems must also handle missing recordings, device dropouts, cross-day changes, and overlapping physiological features between states. The 2026 review suggests particular need to strengthen cross-session validation, latency reporting, and independent label evaluation. (Kulkarni & Kuber, 2026, Bioengineering)

This round did not obtain unified data sufficient to quantify long-term adverse events, user retention, field incident rates, or cost-effectiveness of adaptive interfaces. Non-invasive acquisition or short-term task success is not treated as evidence that the overall system is risk-free.

### Autonomy, Privacy, and Fairness

Users should be clearly informed about which brain signals are collected, which adaptation decisions they are used for, when automatic adjustments occur, and who has access to the data. Automatic adjustments should retain reasonable mechanisms for explanation, pausing, correction, exit, and alternative input.

Implicit neural input does not represent authorization for every machine decision, nor should ErrPs or cognitive scores be interpreted directly as stable preferences, genuine intentions, or ability levels. In educational and workplace settings, insufficiently validated neural-state inferences must not be used for mandatory behavioral regulation, discriminatory screening, or automated punishment. Storage, sharing, and secondary use of neural data should be restricted, and users should be able to contest erroneous inferences.

The above are application-design and ethical-governance requirements, not verified infringement incidents or legal-compliance conclusions about specific systems.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Prinzel et al., 2003, Hum Factors) | Prinzel LJ III, Freeman FG, Scerbo MW, Mikulka PJ & Pope AT (2003). Effects of a psychophysiological system for adaptive automation on performance, workload, and the event-related potential P300 component. | Human Factors, 45(4), 601–613 (PubMed bibliography). | [10.1518/hfes.45.4.601.27092](https://doi.org/10.1518/hfes.45.4.601.27092) | Human controlled experiment on adaptive automation | Verified PubMed, SAGE abstract, and NASA NTRS record; supports paired/random switching and qualitative performance results; full sample and effect sizes unavailable; publisher's last page shows 614, slightly differing from the PubMed bibliography. |
| (Ferrez & Millán, 2008, IEEE TBME) | Ferrez PW & Millán JDR (2008). Error-related EEG potentials generated during simulated brain-computer interaction. | IEEE Transactions on Biomedical Engineering, 55(3), 923–929. | [10.1109/TBME.2007.908083](https://doi.org/10.1109/TBME.2007.908083) | Human error-related potential experiment | Verified PubMed and Idiap institutional repository full abstract; supports five volunteers and correct/error single-trial recognition rates; not general asynchronous error-correction or field safety evidence. |
| (Zander & Kothe, 2011, J Neural Eng) | Zander TO & Kothe C (2011). Towards passive brain-computer interfaces: applying brain-computer interface technology to human-machine systems in general. | Journal of Neural Engineering, 8(2), 025005. | [10.1088/1741-2560/8/2/025005](https://doi.org/10.1088/1741-2560/8/2/025005) | Conceptual and methodological review | Verified PubMed abstract and bibliography; used for the pBCI concept, not as functional-benefit evidence. |
| (Afergan et al., 2014, CHI) | Afergan D, Peck EM, Solovey ET, Jenkins A, Hincks SW, Brown ET, Chang R & Jacob RJK (2014). Dynamic difficulty using brain metrics of workload. | Proceedings of the SIGCHI Conference on Human Factors in Computing Systems, 3797–3806. | [10.1145/2556288.2557230](https://doi.org/10.1145/2556288.2557230) | Peer-reviewed conference paper, simulated-task experiment | Verified ACM abstract and bibliography; 35% is relative error reduction versus baseline; sample and detailed statistical conditions not extracted from full text. |
| (Aricò et al., 2016, Front Hum Neurosci) | Aricò P, et al. (2016). Adaptive Automation Triggered by EEG-Based Mental [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] Index: A Passive Brain-Computer Interface Application in Realistic Air Traffic Control Environment. | Frontiers in Human Neuroscience, 10, 539. | [10.3389/fnhum.2016.00539](https://doi.org/10.3389/fnhum.2016.00539) | Online closed-loop experiment in an air-traffic-control simulator | Verified PubMed abstract and journal Results, Fig. 4–5, Discussion; preserves distinctions among calibration, triggering, behavior, and subjective scales. |
| (Ewing et al., 2016, Front Hum Neurosci) | Ewing KC, Fairclough SH & Gilleade K (2016). Evaluation of an Adaptive Game that Uses EEG Measures Validated during the Design Process as Inputs to a Biocybernetic Loop. | Frontiers in Human Neuroscience, 10, 223. | [10.3389/fnhum.2016.00223](https://doi.org/10.3389/fnhum.2016.00223) | Index validation and adaptive game experiment | Verified journal abstract, Study Two, and visible passages of Table 6; preserves non-significant immersion difference and descriptive manual-condition means. |
| (Zander et al., 2016, PNAS) | Zander TO, Krol LR, Birbaumer NP & Gramann K (2016). Neuroadaptive technology enables implicit cursor control based on medial prefrontal cortex activity. | Proceedings of the National Academy of Sciences, 113(52), 14898–14903. | [10.1073/pnas.1605155114](https://doi.org/10.1073/pnas.1605155114) | Original study of implicit cursor interaction | Verified PubMed bibliography and PMC searchable Significance; direct full-text access restricted, so a functional overview is used without citing unverified performance values. |
| (Lopes-Dias et al., 2019, Sci Rep) | Lopes-Dias C, Sburlea AI & Müller-Putz GR (2019). Online asynchronous decoding of error-related potentials during the continuous control of a robot. | Scientific Reports, 9, 17596. | [10.1038/s41598-019-54109-x](https://doi.org/10.1038/s41598-019-54109-x) | Human online asynchronous ErrP experiment | Verified Nature journal full abstract; 15 participants, preset control interruption, online TPR/TNR; not comprehensive detection of real failures; unverified full-text metrics not cited. |
| (Beauchemin et al., 2024, Front Hum Neurosci) | Beauchemin N, et al. (2024). Enhancing learning experiences: EEG-based passive BCI system adapts learning speed to cognitive load in real-time, with motivation as catalyst. | Frontiers in Human Neuroscience, 18, 1416683. | [10.3389/fnhum.2024.1416683](https://doi.org/10.3389/fnhum.2024.1416683) | Group-controlled digital learning study | Verified PubMed abstract, journal Participants, Tables 4–6, and PMC adaptation rules; preserves overall and subscale results; lacks a fixed-pacing-plus-motivation group. |
| (Klug et al., 2025, Neural Interfaces) | Klug M, Gherman DE, Krol LR & Zander TO (2025). Passive brain–computer interfaces: tracking mental states for neuroadaptive technology. | Neural Interfaces, Academic Press, Chapter 12, 161–176. | [10.1016/B978-0-443-24824-5.00010-7](https://doi.org/10.1016/B978-0-443-24824-5.00010-7) | Academic book chapter | Verified publisher bibliography and abstract; used for neuroadaptation concepts and information types, not as independent application efficacy evidence. |
| (Kulkarni & Kuber, 2026, Bioengineering) | Kulkarni AR & Kuber PM (2026). Detecting and Improving Human Cognitive State in Real-Time Using Data-Driven Adaptive Systems: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]]. | Bioengineering, 13(7), 734; published 2026-06-24. | [10.3390/bioengineering13070734](https://doi.org/10.3390/bioengineering13070734) | Systematic review | Verified PubMed abstract and PMC searchable §2, §3, §6; 27 studies include non-EEG systems, final search March 2026; no unified functional effect size or formal certainty-of-evidence rating; conclusions apply only to the included scope. |
