---
publish: true
title: Closed-Loop Experiments on Motor Cortex Coding
description: Using brain–computer interfaces as a tool for motor neuroscience experiments, this node organizes the experimental paradigms, evidence, and interpretive boundaries of directional tuning, population coding, intention estimation, feedback control, the output-null space, and preparatory-period representations in the motor cortex.
created: 2026-12-19T06:26:15.525Z
---

# Closed-Loop Experiments on Motor Cortex Coding

> **In one sentence:** By recording motor cortical neural activity in real time, setting a mapping from neural activity to an effector, and providing the participant with feedback about the movement outcome, one can investigate how movement-related information is represented by neural populations and how the nervous system uses this information to accomplish goal-directed control (Taylor et al., 2002, Science; Willett et al., 2017, J Neural Eng; Stavisky et al., 2017, Neuron).

## Quick Understanding

Closed-loop experiments on motor cortex coding are an application of brain–computer interfaces (BCI) in basic motor neuroscience. Researchers have animals or human participants control a cursor, virtual limb, or robotic arm through neural activity, while recording neural activity, actual output, and behavioral feedback during the task.

The value of this kind of experiment is that, beyond analyzing the statistical relationship between neural activity and variables such as movement direction and speed, researchers can control how neural activity affects device movement, alter feedback or control mappings, and test the contribution of different neural activity components to task output (Carmena et al., 2003, PLoS Biol; Stavisky et al., 2017, Neuron).

Closed-loop control involves two interrelated processes: the decoder generates device commands from neural activity; the participant adjusts subsequent neural activity on the basis of goals and feedback. Successful control of an external device demonstrates that the relevant neural information has task utility, but it does not imply that the unique neural coding scheme of natural movement has been determined, or that the physiological mechanisms generating these activities have been fully explained (Chase et al., 2009, Neural Netw; Willett et al., 2017, J Neural Eng).

## Application Needs and Applicable Scenarios

This node is positioned as a research application, serving primarily research on movement-related neural representation, decoding of movement intention, verification of feedback control mechanisms, and the scientific foundation of motor BCIs.

| Experimental subject or setting | Research need | Representative evidence |
| --- | --- | --- |
| Non-human primates capable of performing upper-limb movements | Compare neural activity during natural and brain-controlled movements; analyze direction-, speed-, position-, and grasp-related information | Multi-area neural population control of reaching and grasping experiments (Carmena et al., 2003, PLoS Biol) |
| Non-human primate cursor control | Manipulate visual feedback and movement output mappings; study the relationship between feedback responses and corrective movements | Cursor position perturbation and output-space analysis (Stavisky et al., 2017, Neuron) |
| Human participants with severe motor disability | Test what movement-related neural information is available in the absence of normal limb movement | Motor cortical recording and device control in participants with tetraplegia (Hochberg et al., 2006, Nature) |
| Implanted BCI human control studies | Study how target distance, current speed, decoder dynamics, and preparatory activity affect control | Human feedback-control strategies and preparatory-period neural representation experiments (Willett et al., 2017, J Neural Eng; Rigotti-Thompson et al., 2026, Curr Biol) |

**Knowledge scope:** The main body consists of closed-loop experiments on the primary motor cortex (M1) and movement-related cortical areas. The specific recording site must follow the anatomical localization reported by each study; recordings from the precentral gyrus are not uniformly classified as M1, nor are results from multi-area frontoparietal recordings all attributed to the motor cortex.

This node primarily explains the representation of movement information during tasks and the relationship between feedback and output. It does not systematically cover cross-day skill learning and manifold plasticity, artificial somatosensory stimulation, speech motor coding, decoding algorithm implementation details, or clinical neuroprosthetic products. A patient's control of an external device constitutes feasibility evidence for functional substitution, and does not automatically constitute evidence of recovery of the person's own limb.

## Scientific and Technical Foundations

### Directional Tuning and Population Coding

Directional tuning describes the statistical relationship between a neuron's firing and movement direction. Georgopoulos and colleagues, in primate two-dimensional upper-limb movement experiments, found that the firing rate of some neurons varied systematically with movement direction, and that their directional tuning could be described by a smooth curve (Georgopoulos et al., 1982, J Neurosci).

A common description is the cosine tuning model:

$$
\mathbb{E}[r_i\mid\theta]=b_i+a_i\cos(\theta-\phi_i)
$$

where:

- $r_i$ is the firing rate of the $i$-th neuron in a specified time window, in Hz.
- $b_i$ is a mean activity level parameter, and $a_i\geq 0$ is the amplitude of directional modulation; both are in Hz.
- $\theta$ is the movement direction in the task, and $\phi_i$ is the fitted preferred direction (PD); both use consistent angular units.
- $\mathbb{E}$ denotes conditional expectation. The model describes a statistical average relationship, not a deterministic prediction of firing in each time window.

The model applies to activity relationships that can be reasonably approximated by a cosine function; not all neurons satisfy it, and preferred directions may vary with task conditions. Modeling firing rates also requires ensuring plausible ranges for the predicted values.

The population vector uses the information jointly provided by multiple direction-tuned neurons to estimate movement direction. In a three-dimensional movement study, Georgopoulos and colleagues represented neurons' preferred directions as vectors and summed them with activity-related weights, obtaining a population direction estimate consistent with the actual movement direction (Georgopoulos et al., 1986, Science).

Simplified, this is expressed as:

$$
\mathbf{P}=\sum_{i=1}^{N}w_i\mathbf{d}_i
$$

where $N$ is the number of neurons included in the analysis, $\mathbf{d}_i$ is the unit vector of the preferred direction, and $w_i$ is a weight determined from neural activity. If the weight is the change in firing rate, the dimensions of $\mathbf{P}$ follow that weight; its direction can be used to estimate movement direction, but its length cannot be directly interpreted as physical speed without calibration. This equation is a simplified expression of the population-vector idea, not a reproduction of the complete algorithm in the paper.

### Multivariate Representation and Movement Intention

Movement-related neural activity is not related only to movement direction. Frontoparietal neural population recording experiments show that the same recorded population can provide predictive information about position, speed, grip force, and electromyographic activity; individual neurons may also be related to multiple variables (Carmena et al., 2003, PLoS Biol).

The following variables should be distinguished:

| Variable | Meaning and mode of observation |
| --- | --- |
| Movement Goal | The target position required by the task, which can be recorded by the task program |
| Actual Movement | The movement that actually occurs in the limb or external effector, describable by sensory or program data such as position and speed |
| Movement Intention | The action or control command the participant wishes to execute; usually inferred from the task, reports, or a model |
| Decoded Output | The control quantity computed by the decoder from neural features; a system-computed result |
| Sensory Feedback | Task-state information obtained by the participant, such as the visible cursor position and movement direction |

In a target-reaching task, the target direction, the actual speed direction, and the direction in which the participant wishes to correct an error may differ. Therefore, decoder output should not be defined directly as the true movement intention.

The Recalibrated Feedback Intention-Trained Kalman Filter (ReFIT-KF), designed by Gilja and colleagues, reconstructs training labels using assumptions about intention during closed-loop control to improve online control. These labels are intention estimates under task conditions, not directly measured internal motor commands (Gilja et al., 2012, Nat Neurosci).

### Closed-Loop Feedback Control

The key condition of a closed loop is that device output can influence the participant's subsequent behavior and neural activity through feedback. Ordinary visual feedback already forms a closed loop; direct stimulation of the brain is not required.

The following is a process summarized from human cursor-control experiments (Willett et al., 2017, J Neural Eng):

```text
Task goal → participant's movement preparation and control activity → neural recording and feature extraction
           ↑                                                        ↓
           └── visual feedback ← cursor movement ← real-time decoding
```

For simplified two-dimensional linear velocity control, the known device mapping can be illustrated as follows:

$$
\mathbf{v}_t=\mathbf{W}\mathbf{r}_t+\mathbf{b},
\qquad
\mathbf{p}_{t+1}=\mathbf{p}_t+\Delta t\,\mathbf{v}_t
$$

where $\mathbf{r}_t\in\mathbb{R}^N$ is the neural feature vector, $\mathbf{v}_t\in\mathbb{R}^2$ is the decoded velocity, $\mathbf{p}_t$ is the cursor position, and $\Delta t$ is the update interval. If position is in cm and time in s, then velocity is in cm/s, $\mathbf{b}$ is in cm/s, and the units of each column of $\mathbf{W}$ depend on the units of the corresponding input feature.

This equation illustrates only a linear velocity mapping without additional dynamics. Real systems may include smoothing, gain, state-space filtering, assistive control, or output limits, and should not be regarded as the actual implementation of all experiments.

The participant's control activity can vary with target position, current cursor state, and feedback delay. Human closed-loop experiments show that the control process must also account for deceleration when approaching the target, maintaining the target position, and counteracting current velocity to reduce overshoot (Willett et al., 2017, J Neural Eng).

### Output-Potent Space and Output-Null Space

When a device uses a known linear mapping, researchers can precisely define which changes in neural activity affect the current decoded output.

For the linear mapping above, with a fixed bias:

$$
\Delta\mathbf{v}=\mathbf{W}\Delta\mathbf{r}
$$

If $\mathbf{W}\Delta\mathbf{r}=0$, then this change belongs to the output-null space of this mapping. Under the Euclidean geometric definition of a linear model, the orthogonal complement of the null space is the output-potent space. If $\mathbf{W}$ has rank $k$, the null space has dimension $N-k$.

This is a mathematical relationship defined by the mapping. It does not imply that neurons in the null space do not participate in the task, nor that the corresponding activity has no effect on other downstream areas of the brain or on future outputs. If the decoder has dynamic states, the propagation of state over time must be considered further, and the full dynamic effects cannot be summarized directly by a static null space.

In visual perturbation experiments, Stavisky and colleagues found that early feedback-related population activity was largely confined to the output-null space, while later corrective-movement-related activity entered the output-potent space. A known BCI mapping provides the experimental condition for distinguishing these two classes of activity (Stavisky et al., 2017, Neuron).

### Preparatory and Execution Periods

Movement Preparation and Movement Execution can be distinguished experimentally in delayed tasks by means of cues and go signals. Human attempted-movement studies found that preparatory-period activity contains information about future movement direction, effector type, and trajectory; the degree of modulation differs across movement variables (Rigotti-Thompson et al., 2026, Curr Biol).

Preparatory information can be used to estimate an action in advance, while execution-period information can be used to update output in real time. The two approaches answer different control problems: predicting in advance may reduce movement time, but if errors cannot continue to be corrected after initiation, accuracy may be lost. One cannot conclude that preparatory decoding is comprehensively superior to continuous decoding merely because the preparatory period contains decodable information.

## Implementation and Interaction Tasks

### Main Experimental Paradigms

| Paradigm | Input and output | Experimental operation and research question |
| --- | --- | --- |
| Natural movement directional tuning experiment (basic control) | Cortical neural activity and actual limb movement | Compare firing responses across directions to establish a reference for closed-loop research; this paradigm itself is not equivalent to BCI control (Georgopoulos et al., 1982, J Neurosci) |
| Three-dimensional brain-controlled movement | Cortical neural activity driving three-dimensional movement output in real time | Provide visual feedback and observe tuning and behavioral performance under brain control (Taylor et al., 2002, Science) |
| Reaching and grasping | Frontoparietal neural population activity mapped to robotic arm position and grasp-related output | Compare joystick control with brain control; study whether the same population activity can provide multiple types of control information (Carmena et al., 2003, PLoS Biol) |
| Center-Out Task | Neural activity controlling cursor velocity or position | From the center to peripheral targets, measure target acquisition, path, and hold performance; compare decoding conditions (Gilja et al., 2012, Nat Neurosci) |
| Cursor Jump perturbation | Online cursor control, with the experimental program changing its displayed position | Observe neural activity and corrective movements after a visual error appears; distinguish output-null from output-potent space (Stavisky et al., 2017, Neuron) |
| Decoder dynamics manipulation | Human neural activity controlling a two-dimensional cursor | Alter gain and temporal smoothing; study how participants adjust feedback-control strategies (Willett et al., 2017, J Neural Eng) |
| Delayed attempted movement and preparatory-period decoding | Human movement-related cortical multi-unit activity | Separate preparation from execution; test the value of preparatory information for fast cursor control (Rigotti-Thompson et al., 2026, Curr Biol) |

### Signal Acquisition and Control Methods

The representative closed-loop studies of this node mainly use intracortical microelectrode recording, based on single-unit or multi-unit spike-related activity. Recording units, channels, and electrode counts are not the same concept; the actual input signal and its selection method should be reported according to each specific study.

Common control methods include the population vector, linear regression, Optimal Linear Estimation (OLE), and Kalman Filtering. This node discusses only their role in experiments, without ranking algorithmic performance. Chase and colleagues showed that a decoder performing better in offline simulation may have a smaller advantage in actual closed-loop control (Chase et al., 2009, Neural Netw).

### Experimental Procedures and Controls

The following are replication and reporting recommendations synthesized from the original experiments, not a complete operating protocol for any single human experiment.

1. **Define the task:** specify target positions, degrees of freedom of movement, effector, feedback format, trial start and end, and success and failure criteria.
2. **Collect a baseline:** depending on the subject's abilities, use calibration tasks such as actual movement, observation, or attempted movement, saving neural activity and corresponding task labels.
3. **Fit and lock control conditions:** record signal features, update cycle, decoder weights, smoothing, gain, and assistive control; decide whether parameter updates are allowed according to the research objective.
4. **Run the closed-loop task:** synchronously record neural activity, decoded commands, actual effector state, feedback presentation, task events, and reward or success outcomes.
5. **Manipulate experimental variables:** for example, change cursor display, control mapping, or dynamics, using appropriate undisturbed conditions or controls.
6. **Analyze and validate:** compute online behavioral metrics, encoding relationships, and temporal changes separately; clarify whether movement intention is a direct task label or an inferred quantity; and check for possible residual limb movement and signal drift.

During Open Loop calibration or replay, the participant does not continuously control the effector on the basis of the current neural decoding result. Offline analysis is the computation of results from already collected data. The two are not synonymous: offline analysis can also use data recorded in a real closed-loop experiment.

Therefore, reports should state how data were collected, whether evaluation was performed online or computed offline, and whether participants could change the current output, rather than using "closed-loop data" alone to represent all real-time validation.

## Application Evaluation and Actual Evidence

### Evaluation Metrics

The following are evaluation recommendations for research on motor cortex coding; specific statistical rules should be determined by the experimental design.

| Evaluation dimension | Suggested metrics or controls | Interpretive boundary |
| --- | --- | --- |
| Neural coding | Directional tuning, preferred direction, modulation depth, independent-data prediction error | Do not interpret statistical selectivity as exclusive physiological coding |
| Online control | Success rate, target acquisition time, path length, path deviation, target hold | Specify target size, distance, timeout, and assistive conditions |
| Feedback correction | Time from feedback to neural response, temporal relationship between corrective commands and actual movement, overshoot | Distinguish display delay, computational delay, and neural response |
| Population activity structure | Activity components in output-null and output-potent space | Specify mapping, baseline, time window, and normalization method |
| Movement intention inference | Model-independent test error and generalization across task conditions | Distinguish command labels, actual movement, and inferred intention |
| Long-term use | Calibration frequency, cross-day performance, signal quality, user burden | Do not substitute a single experiment's performance for real-world benefit |

If $S$ denotes the number of successful trials and $N$ the number of valid trials included in the statistics by a predefined definition, then the success rate is $S/N$, with $N>0$. Target acquisition time should specify the starting event, the arrival criterion, and whether only successful trials are included. When a hold-time requirement exists, state whether it is counted in the completion time.

### Representative Original Studies

#### 1. Directional tuning and population direction estimation: Georgopoulos et al., 1982 and 1986

The 1982 study analyzed 323 motor cortical cells during two-dimensional upper-limb movements in primates, of which 241 (74.6%) showed systematic direction-dependent changes in firing rate. The 1986 study further reported that a population vector computed from neurons' preferred directions and activity weights could reflect the direction of three-dimensional upper-limb movement (Georgopoulos et al., 1982, J Neurosci; Georgopoulos et al., 1986, Science).

These two works provided foundational evidence for direction coding and population decoding, but are not direct validation of modern real-time brain-control tasks. The 74.6% is a proportion within the specific cell sample of that study, not a fixed property of the entire motor cortex.

Scope of verification: publicly available excerpts of original abstracts indexed in PubMed and publication records; not all single-cell data were re-examined.

#### 2. Three-dimensional closed-loop movement and tuning changes: Taylor et al., 2002

The study used real-time neural decoding and visual feedback for three-dimensional brain-controlled movement. Compared with a decoding approach assuming fixed neuronal tuning, the study observed that tuning changed under brain-control conditions, and that combining a control algorithm tracking such changes with daily practice could improve control performance (Taylor et al., 2002, Science).

This result supports the influence of closed-loop conditions on neural activity and control performance. Because both the algorithm and the biological activity may change, performance improvement is not attributed solely to any local plasticity mechanism. Scope of verification: original PubMed abstract and formal publication record.

#### 3. Multiple movement variables and reaching and grasping: Carmena et al., 2003

The study involved two monkeys, using frontoparietal multi-area neural population recording, a linear prediction model, and visual feedback to conduct joystick-controlled and brain-controlled reaching and grasping experiments.

In results related to Fig. 2 of the paper, for the trained animals under joystick control, the highest explained variance of the linear model for different variables was as follows:

| Predicted target | Upper limit of explained variance reported in the paper |
| --- | ---: |
| Hand position | 85% |
| Hand velocity | 80% |
| Grip force | 95% |
| EMG activity of multiple muscles | 61% |

The animals were also able to perform reaching and grasping of virtual objects through the brain-control system without moving their own arms (Carmena et al., 2003, PLoS Biol).

The values in the table are model prediction results under joystick control, not closed-loop grasping success rates, averages across independent animals, or performance of M1 alone. The input of this study included multiple brain areas; this node does not interpret it as exclusive coding of a single movement variable or a single brain area.

Scope of verification: publisher's full-text Results, Fig. 2, Fig. 6, and abstract.

#### 4. Movement-related activity in humans with paralysis: Hochberg et al., 2006

This human study reported that in a participant with tetraplegia after spinal cord injury, using a 96-microelectrode array implanted in M1, spike activity changes related to intended hand movement could still be observed. The participant could use neural control to operate a computer cursor and demonstrated preliminary operation of an artificial hand's open/close and a multi-joint robotic arm (Hochberg et al., 2006, Nature).

This shows that usable movement-related cortical information may persist after the normal motor output pathway is damaged. The approximately three years post-injury described in the paper is the time since spinal cord injury and cannot be interpreted as three years of continuous brain-control operation.

Scope of verification: publicly available excerpts of the original abstracts from Nature and PubMed and publication records; success rates for each task that were not fully verified are not filled in.

#### 5. Differences between offline simulation and online control: Chase et al., 2009

The study combined simulation and closed-loop experiments to compare spike-decoding algorithms, finding that the offline performance advantage of some algorithms diminished in actual closed-loop control, that participants could compensate for part of the decoding bias, and that parameter estimation errors could affect the performance of theoretically optimal decoders (Chase et al., 2009, Neural Netw).

This study shows that offline comparisons using historical neural data that do not change with the algorithm under test may fail to predict how participants will adjust their activity under new feedback conditions. Scope of verification: publicly available excerpts of the original abstract; specific unverified performance differences are not reported.

#### 6. Feedback intention estimation and online control: Gilja et al., 2012

Two rhesus monkeys received motor cortical array recordings and performed center-out and return cursor movements. The study compared native arm control, a velocity Kalman filter, and ReFIT-KF. The paper's abstract reported that ReFIT-KF roughly halved target acquisition time and supported control lasting several hours (Gilja et al., 2012, Nat Neurosci).

Most summary plots in the paper's Fig. 1 are based on four experimental days in which each monkey was tested in all three conditions; each monkey and each condition included 545–659 center-out or return movements; the target arrival time plot counted successful trials, and additionally analyzed the time required to stabilize a hold after arrival.

This result supports the engineering value of designing decoders that incorporate closed-loop intention assumptions, and does not by itself prove that the intention labels in the model are the control variables actually used by the nervous system. Trial counts are also not equivalent to animal sample size.

Scope of verification: original PubMed abstract, Fig. 1 caption, and publication information; supplementary materials were not comprehensively verified.

#### 7. Human feedback control strategies: Willett et al., 2017

The study conducted two-dimensional target-reaching tasks in three BrainGate2 participants, driving a cursor with a velocity decoder and manipulating velocity gain and exponential smoothing parameters. The authors performed offline model fitting based on closed-loop recordings and found that control activity was related to target distance and current velocity; participants could adjust their control strategy as device dynamics changed (Willett et al., 2017, J Neural Eng).

Fig. 2 reported a total of 114 experimental blocks, from T6 (50), T7 (20), and T8 (44), respectively. These blocks are repeated observations from three participants. The control strategy proposed in the paper is an explanatory model built from behavioral and neural data, not a direct measurement of an internal brain controller.

Scope of verification: original PubMed abstract, Fig. 1–3 captions; volume/issue year is 2017, published online in 2016.

#### 8. Temporal organization of visual feedback in output space: Stavisky et al., 2017

The study compared cursor-jump tasks under arm control and BCI control in macaques. For the BCI condition, the linear relationship from neural population activity to device output was known, so the researchers could directly compute the output-related spatial components.

The early neural response after visual perturbation lay mainly in the null space, which would not immediately change the current output, followed by output-potent activity related to the corrective movement (Stavisky et al., 2017, Neuron).

For natural arm movements, the paper used an estimated mapping for analysis, which cannot achieve the same determinism as an artificially set device mapping. This methodological difference is an important condition for interpreting the results. The study does not prove that all sensory feedback or all brain areas use the same process.

Scope of verification: original PubMed abstract and Fig. 1 caption; unverified millisecond-level response times are not filled in.

#### 9. Human preparatory-period coding and fast control: Rigotti-Thompson et al., 2026

The study recorded multi-unit activity in the hand-knob area of the precentral gyrus in three BrainGate2 participants, using delayed cues and attempted-movement tasks to analyze preparatory information. Two of the participants (T16, T11) further performed preparatory-prediction control experiments.

The authors reported that preparatory activity was clearly tuned to future movement direction and also contained information about the effector and curved trajectories; modulation by distance or speed was weaker and showed individual differences. The following are the results corresponding to Fig. 5:

| Metric | T16 | T11 |
| --- | ---: | ---: |
| Preparatory-prediction control success rate | 45% | 56% |
| Median predicted direction error | 19° | 16° |
| Mean target acquisition time on successful trials: preparatory prediction | 0.90 s | 0.97 s |
| Mean target acquisition time on successful trials: continuous OLE | 1.28 s | 1.38 s |
| Arrival-time comparison, Mann–Whitney U test | $p=9.9\times10^{-9}$ | $p=3.3\times10^{-7}$ |

The success criterion was that the distance from the endpoint to the target was no more than 30% of the distance from the start point to the target. The preparatory scheme cannot continue to adjust the trajectory on the basis of error after movement initiation, and the paper reports its success rate as lower than the nearly 100% performance of the standard continuous decoder (Rigotti-Thompson et al., 2026, Curr Biol).

Therefore, a shorter target acquisition time on successful trials does not mean an overall improvement in control efficiency or accuracy. This experiment should be understood as a validation of online predictive control using preparatory neural information, not as a complete closed-loop scheme with continuous movement-error correction capability.

In addition, the paper discusses the localization of the human hand-knob area as a possible area 6d of the dorsal precentral gyrus, and cautions that there are limits to the correspondence between human and non-human primate motor areas, so the recorded area cannot be directly designated as M1.

Scope of verification: PMC author manuscript Summary, Results, Discussion, and text corresponding to Fig. 5; formal publication record is online publication 2026-08-11 and volume/issue 2026-09-07.

### Evidence Synthesis and Interpretive Boundaries

Existing studies support, respectively, the population predictability of movement variables, the feasibility of real-time neural control, the influence of feedback on neural activity and control strategies, and the experimental value of using known mappings to analyze neural output spaces.

Three levels should be kept distinct: the existence of a statistical relationship between neural signals and movement variables; the definite effect of neural activity, under a specified mapping, on device output; and whether a particular component of activity in natural neural circuits has the same physiological function or causal necessity. Evidence at the first two levels cannot automatically substitute for the third.

## Current Maturity and Translation Conditions

As of 2026-12-07, the studies verified for this node already cover primate movement-related population recording, real-time brain control in animals, device control in humans with paralysis, feedback perturbation, human control strategies, and online predictive validation of movement preparation information.

As a research tool, motor cortical closed-loop BCI already offers a variety of experimental paradigms that can be studied. As an assistive control application, however, its effectiveness still needs to be evaluated separately for the user population, recording site, task requirements, and control mode (Gilja et al., 2012, Nat Neurosci; Willett et al., 2017, J Neural Eng; Rigotti-Thompson et al., 2026, Curr Biol).

Translation research is encouraged to further examine:

- Online control performance, error-correction ability, and user autonomy in real tasks, rather than comparing only offline decoding accuracy.
- Cross-session neural signal quality, calibration burden, and generalization across targets and environments.
- Interactions among device delay, output limits, assistive control, and participants' feedback strategies.
- Long-term use risks, daily maintenance needs, and functional benefits.

This node is not a systematic review of all clinical systems, and has not comprehensively verified specific products' regulatory approvals, commercial deployment, and home-use evidence; it therefore does not set a unified maturity level for the entire technology field.

## Safety, Ethics, and Practical Limitations

### Experimental Interpretation and Measurement Limitations

- **Recording coverage:** a limited sample of neurons cannot represent the entire motor cortex; recording areas, neural features, and sampling scale should be retained for each study.
- **Variable confounding:** direction, speed, muscle activity, sensory feedback, and movement goals in natural movement may be correlated. Appropriate task manipulations are needed to distinguish their contributions.
- **Closed-loop dependence:** decoder parameters and feedback conditions influence neural activity, and offline performance does not necessarily reflect actual closed-loop effectiveness (Chase et al., 2009, Neural Netw).
- **Intention-label limitation:** attempted movement lacks a complete reference of actual limb movement; both task-specified directions and model-inferred labels are not equivalent to direct measurement of internal intention.
- **Output-space limitation:** the mathematical null space of a device mapping is not equivalent to the null space of all physiological downstream pathways (Stavisky et al., 2017, Neuron).
- **Cross-person and cross-species generalization:** there are conditional differences between animal studies, populations with severe motor disability, and different human recording sites; performance expectations and physiological mechanism conclusions cannot be shared directly.

### Human Safety Evidence

The interim safety report of the BrainGate neural interface system's early feasibility study included 14 adults implanted between 2004 and 2021. The most common device-related adverse event was skin irritation around the percutaneous connector. The report observed no device removals required for safety events, no intracranial infections, no unexpected device adverse events, and no device-related deaths or worsening of permanent disability (Rubin et al., 2023, Neurology).

This is safety information for a specific research system and within its observation scope; it does not indicate that no other adverse events exist, nor is it sufficient to exclude rare risks or prove that all implanted BCIs are safe. This node has not systematically verified complication rates for other devices.

### Ethics and Risk Management

Animal studies must follow applicable ethical approval and welfare requirements. Human studies should attend to informed consent, mechanisms for stopping tasks and withdrawing, neural data permissions, long-term device maintenance responsibilities, and transparency of assistive control.

For actual mechanical effectors, it is recommended that research designs specify movement output limits, emergency stopping, device-failure handling, and experimental supervision conditions. Decoded output should be regarded as the system's estimate of control intention, and actions that could cause harm to the participant or people nearby should not be executed without validation.

The above are recommendations for research design and risk management; they do not indicate that each cited study has satisfied them item by item, nor do they constitute a regulatory compliance conclusion for any particular region.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Georgopoulos et al., 1982, J Neurosci) | A. P. Georgopoulos, J. F. Kalaska, R. Caminiti, J. T. Massey (1982). On the relations between the direction of two-dimensional arm movements and cell discharge in primate motor cortex. | J Neurosci 2(11), 1527–1537 | [DOI](https://doi.org/10.1523/JNEUROSCI.02-11-01527.1982); [PubMed](https://pubmed.ncbi.nlm.nih.gov/7143039/) | Original animal study | Public excerpts of the original abstract support direction-related changes in 241/323 cells; a basic natural-movement study, not a real-time brain-control result. |
| (Georgopoulos et al., 1986, Science) | A. P. Georgopoulos et al. (1986). Neuronal population coding of movement direction. | Science, 1986-09-26 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/3749885/) | Original animal study | Public excerpts of the original abstract support population-vector estimation of three-dimensional movement direction; complete original algorithm details were not fully verified. |
| (Taylor et al., 2002, Science) | Dawn M. Taylor, Stephen I. Helms Tillery, Andrew B. Schwartz (2002). Direct cortical control of 3D neuroprosthetic devices. | Science 296(5574), 1829–1832 | [DOI](https://doi.org/10.1126/science.1070291); [PubMed](https://pubmed.ncbi.nlm.nih.gov/12052948/) | Original experimental study | Original abstract read, supporting three-dimensional real-time control, visual feedback, tuning changes, and practice effects; not all experimental parameters were verified. |
| (Carmena et al., 2003, PLoS Biol) | Jose M. Carmena et al. (2003). Learning to control a brain-machine interface for reaching and grasping by primates. | PLoS Biology 1(2), e42 | [DOI](https://doi.org/10.1371/journal.pbio.0000042); [Publisher full text](https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.0000042) | Original animal study | Read abstract, Results, and material related to Fig. 2 and Fig. 6; supports multivariate prediction and brain-controlled reaching and grasping; joystick-mode explained variance is not online success rate. |
| (Hochberg et al., 2006, Nature) | Leigh R. Hochberg et al. (2006). Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature 442, 164–171 | [DOI](https://doi.org/10.1038/nature04970); [PubMed](https://pubmed.ncbi.nlm.nih.gov/16838014/) | Original human study | Verified publisher and public excerpts of the original PubMed abstract; supports movement-related signals and device control in a human with paralysis, not general clinical efficacy. |
| (Chase et al., 2009, Neural Netw) | Steven M. Chase, Andrew B. Schwartz, Robert E. Kass (2009). Bias, optimal linear estimation, and the differences between open-loop simulation and closed-loop performance of spiking-based brain-computer interface algorithms. | Neural Networks, November 2009 issue | [PubMed](https://pubmed.ncbi.nlm.nih.gov/19502004/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2783655/) | Original experimental and simulation study | Verified public excerpts of the original abstract, supporting differences between offline and closed-loop evaluation and partial compensation for decoding bias; not all experimental statistics were re-examined. |
| (Gilja et al., 2012, Nat Neurosci) | Vikash Gilja et al. (2012). A high-performance neural prosthesis enabled by control algorithm design. | Nature Neuroscience 15(12), 1752–1757 | [DOI](https://doi.org/10.1038/nn.3265); [PubMed](https://pubmed.ncbi.nlm.nih.gov/23160043/) | Original animal study | Read abstract and Fig. 1 caption; supports ReFIT-KF online control performance and same-condition comparisons, not proof that intention labels are directly observed. |
| (Willett et al., 2017, J Neural Eng) | Francis R. Willett et al. (2017). Feedback control policies employed by people using intracortical brain-computer interfaces. | J Neural Eng 14(1), 016001; published online 2016 | [DOI](https://doi.org/10.1088/1741-2560/14/1/016001); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27900953/) | Original human study | Read original abstract and Fig. 1–3 captions; three participants, 114 blocks; control strategy is a model-based explanation. |
| (Stavisky et al., 2017, Neuron) | Sergey D. Stavisky, Jonathan C. Kao, Stephen I. Ryu, Krishna V. Shenoy (2017). Motor cortical visuomotor feedback activity is initially isolated from downstream targets in output-null neural state space dimensions. | Neuron 95(1), 195–208.e9 | [DOI](https://doi.org/10.1016/j.neuron.2017.05.023); [PubMed](https://pubmed.ncbi.nlm.nih.gov/28625485/) | Original animal study | Read original abstract and Fig. 1 caption; supports output-space activity organization after visual perturbation, distinguishing known device mapping from estimated natural-movement mapping. |
| (Rubin et al., 2023, Neurology) | Daniel B. Rubin et al. (2023). Interim safety profile from the feasibility study of the BrainGate neural interface system. | Neurology 100(11), e1177–e1192 | [DOI](https://doi.org/10.1212/WNL.0000000000201707); [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Early human feasibility-study safety report | Verified public excerpts of the original abstract and publication record; 14 participants, providing safety information for a specific system and not excluding rare risks. |
| (Rigotti-Thompson et al., 2026, Curr Biol) | Mattia Rigotti-Thompson et al. (2026). Preparatory encoding of intended movement in the human motor cortex and implications for brain-computer interfaces. | Current Biology 36(17), 4283–4296.e7; published online 2026-08-11, volume/issue 2026-09-07 | [DOI](https://doi.org/10.1016/j.cub.2026.07.040); [PMC author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC13660358/); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42580347/) | Original human study | Read Summary, Results, Discussion, and text corresponding to Fig. 5; three participants, two in online predictive control, retaining the limitations of reduced success rate and inability to correct trajectories online. |
