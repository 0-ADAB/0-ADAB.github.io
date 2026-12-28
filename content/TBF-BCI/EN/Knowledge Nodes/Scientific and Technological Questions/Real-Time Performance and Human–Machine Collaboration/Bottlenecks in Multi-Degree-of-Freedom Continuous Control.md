---
publish: true
aliases:
  - What limits continuous multi-degree-of-freedom control in BCIs?
title: What Are the Bottlenecks in Continuous Multi-Degree-of-Freedom Control?
description: Distinguishes output degrees of freedom from independent continuous control capability in brain–computer interfaces, and synthesizes the limitations and experimental evidence concerning neural representation, decoding and calibration, learning, sensory feedback, and long-term stability in multi-degree-of-freedom motor control.
created: 2026-12-19T06:26:15.796Z
---

# What Are the Bottlenecks in Continuous Multi-Degree-of-Freedom Control?

> **Core question:** When users control a cursor, robotic arm, or virtual fingers in real time and continuously through a brain–computer interface (BCI), which factors limit the simultaneous, relatively independent, and accurate control of multiple motor degrees of freedom? Why does increasing the number of decoded output dimensions not necessarily produce a corresponding gain in actual function?

## Why Does It Matter?

Multi-degree-of-freedom control requires not only that the actuator can produce more types of movement but also that the user can coordinate those movements as the task demands. For example, grasping an object with a robotic arm involves both hand position and orientation and hand shape; unintended movement in one dimension may interfere with control of other dimensions. Human intracortical BCIs have expanded from seven-dimensional to ten-dimensional robotic-arm control, but the added hand-shape control also makes object interaction and calibration conditions important issues. (Collinger et al., 2013, Lancet; Wodlinger et al., 2015, J Neural Eng)

Therefore, evaluating a multi-degree-of-freedom BCI cannot rely only on counting the decoder's outputs or the number of joints the robotic arm can move; it must also examine simultaneous movement, maintenance of non-target dimensions, target-acquisition efficiency, and completion of actual manipulation tasks. Finger-control research shows that even when task success rates remain high, increasing the number of control dimensions and task demands may increase completion time. (Willsey et al., 2025, Nat Med)

## Scope and Operational Definitions

### Objects of Discussion

This node focuses on continuous motor-control BCIs, using robotic-arm and virtual-finger control in human intracortical BCI (iBCI) as direct evidence, supplemented by non-human primate BCI learning experiments and noninvasive electroencephalography (EEG) control studies.

Here, "continuous" means that users can adjust control variables with a continuous range of values in real time during movement, rather than only choosing among several preset action categories; digital systems may still update these variables at discrete time steps. This node does not equate continuous control with continuous-time mathematical models, nor does it include discrete spelling, speech generation, closed-loop neural stimulation, or purely offline movement reconstruction in its main scope.

### Different Meanings of Degrees of Freedom

In mechanical systems, degree of freedom (DOF) usually refers to an independent coordinate needed to describe the system's configuration. In BCI literature, DOF is also often used to describe the number of position, velocity, posture, or hand-shape variables controlled by the user. The following are the operational distinctions used by this node for reading studies, not a unified industry measurement standard.

| Usage | Meaning | Matters to distinguish in evaluation |
| --- | --- | --- |
| Actuator degrees of freedom | Independent movement coordinates possessed by the robotic arm, hand, or virtual device | Multiple joints may be coordinated by the robot controller in response to fewer user commands. |
| Decoded output dimensionality | Number of control variables directly output by the decoder | Multiple outputs mathematically do not mean that users can separately and accurately adjust all outputs. |
| Simultaneous independent control capability | Whether users can simultaneously adjust the required variables and suppress unintended movement of non-target variables | It must be clear whether the task examines simultaneous change and holding; "independent" does not require all variables in natural movement to be statistically completely uncorrelated. |
| Task-level motor capability | Ability of the user, device, feedback, and assistance control to complete a task together | Success on high-dimensional actions may rely on stepwise control, preset hand shapes, inverse kinematics, or automatic assistance, and does not directly demonstrate independent neural control of the same dimensionality. |

For example, the ten-dimensional control described by Wodlinger et al. includes three-dimensional translation, three-dimensional orientation, and four-dimensional hand shape; the four-degree-of-freedom finger control of Willsey et al. includes three finger groups, of which the thumb group has two movement dimensions. The two are not the same movement coordinate system, and system capabilities cannot be compared solely by the numbers 10 and 4. (Wodlinger et al., 2015, J Neural Eng; Willsey et al., 2025, Nat Med)

A distinction is also needed between the statistical dimensionality of neural population activity (neural dimensionality) and decoded output dimensionality. The former depends on the recording targets, task, data, and dimensionality-estimation method, and is not directly equal to the motor degrees of freedom that users can independently control. (Sadtler et al., 2014, Nature; Willsey et al., 2025, Nat Med)

### Evaluation Definitions for Online Control

- **Target acquisition and holding:** Success rate, acquisition time, number of targets acquired per unit time, and the ability to remain within the target range after arrival.
- **Cross-dimensional interference:** Unintended displacement or velocity in other dimensions when one or more specified dimensions move; coordination and trajectory quality when multiple targets change simultaneously.
- **Functional task performance:** Completion time, success rate, and involvement of assistive control in actual operations such as grasping, transporting, and releasing objects.
- **Sustained-use performance:** Control stability across sessions, need for recalibration, and user training conditions.

The evaluation dimensions above appear respectively in finger target-acquisition, robotic-arm manipulation, shared-control, and self-calibration studies. They are complementary metrics; there is no unified DOF performance conversion formula verified in this node. (Willsey et al., 2025, Nat Med; Downey et al., 2016, J Neuroeng Rehabil; Jarosiewicz et al., 2015, Sci Transl Med)

## Existing Knowledge and Main Interpretations

### 1. Neural Information That Can Be Recorded, Distinguished, and Modulated Limits Control Capability

Motor cortex neural activity is not necessarily organized such that one neuron corresponds to one motor degree of freedom. In their ten-dimensional robotic-arm control study, Wodlinger et al. observed that the same recorded unit could be tuned to multiple movement dimensions. Multidimensional control can use population activity, but observing neural tuning for one dimension alone does not prove that all dimensions can be independently controlled. (Wodlinger et al., 2015, J Neural Eng)

Willsey et al. found in a human finger BCI that the statistical dimensionality of neural activity changed with the task and simultaneous-movement requirements. In their offline channel-count analysis, for the task requiring simultaneous movement of two finger groups, the decoding signal-to-noise ratio (dSNR) had not yet saturated within the range of channel counts examined. This supports the possibility that the amount of recorded information limits the decoding performance of that system, but it is not human interventional evidence that increasing the number of electrodes proportionally increases independent DOFs. (Willsey et al., 2025, Nat Med; Fig. 2–3)

EEG studies have also pointed out that achieving fine multidimensional robotic-arm control with scalp signals faces difficulties in signal acquisition and coordination of multiple control strategies. However, three-dimensional online EEG control experiments exist, so noninvasive signals should not be regarded as having a fixed ceiling of one- or two-dimensional control. (McFarland et al., 2010, J Neural Eng; Meng et al., 2016, Sci Rep)

### 2. Decoding Errors, Coupling of Control Dimensions, and Representativeness of Calibration Tasks

When control requirements extend to more dimensions, the decoder must both produce the intended movement and reduce unintended output in other dimensions. Willsey et al. reported longer acquisition times for the four-dimensional finger task than for the two-dimensional task, and listed higher decoding accuracy requirements and the difficulty of maintaining the position of non-moving fingers as possible explanations. When one finger group was cued to move, movement of the other fingers was markedly smaller, indicating that the system had some capacity for separate finger control rather than producing only a common hand movement. (Willsey et al., 2025, Nat Med)

Whether calibration data represent the movement intentions used in actual operation is also a limiting factor. For hand-shape control, simulated actions in the air and grasping around real objects are not completely identical conditions. Wodlinger et al. reported that introducing objects during calibration improved subsequent closing of the hand around objects. This finding supports attention to object-interaction context, but it cannot establish an optimal calibration procedure for all BCIs. (Wodlinger et al., 2015, J Neural Eng)

High-dimensional decoding does not necessarily require more complex algorithms: Wodlinger et al. used relatively simple decoding algorithms to achieve ten-dimensional control, whereas Willsey et al. used a feedforward neural network with temporal convolution to achieve four-dimensional finger control. The subjects, tasks, and algorithm configurations differ across studies, so the number of degrees of freedom cannot be used to judge the overall superiority of linear versus nonlinear methods. (Wodlinger et al., 2015, J Neural Eng; Willsey et al., 2025, Nat Med)

### 3. Constraints from Neural Activity Structure and User Learning

By altering the mapping from neural activity to cursor velocity in macaque BCIs, Sadtler et al. found that new mappings consistent with the main covariance structure of existing population activity (the intrinsic manifold) were easier to learn within several hours than mappings requiring activity outside that structure. This indicates that users' learning of new control relationships is constrained by the existing structure of neural population activity. (Sadtler et al., 2014, Nature)

This constraint is not a permanently fixed dimensionality ceiling. In a subsequent long-term learning study, Oby et al. observed the emergence of new neural population activity patterns and linked them to behavioral learning under a new mapping. Therefore, mappings that are difficult to learn in the short term are not necessarily impossible to learn in the long term. Both studies mainly used animal cursor BCIs and cannot directly determine the maximum degrees of freedom for human finger or robotic-arm control. (Oby et al., 2019, Proc Natl Acad Sci USA)

### 4. Sensory Feedback and Object Interaction Limit Closed-Loop Operation

Robotic-arm manipulation involves not only outputting motor commands but also detecting contact, judging grasp state, and correcting actions based on feedback. In a human bidirectional BCI, Flesher et al. combined tactile feedback generated by intracortical microstimulation with visual feedback and observed a marked reduction in object-manipulation time, with the main improvement coming from the grasping phase. (Flesher et al., 2021, Science)

This indicates that even when decoder output dimensionality is not the main intervention variable, improving sensory information may improve actual manipulation performance; the experiment does not prove that tactile feedback necessarily increases the number of independent control degrees of freedom, nor does it give a uniform contribution proportion of various types of feedback to high-dimensional control. (Flesher et al., 2021, Science)

Closed-loop latency and temporal smoothing also affect feedback correction. Related issues are discussed specifically in the node _How Does Closed-Loop Latency Affect Control Performance?_; this node does not directly extrapolate latency effects obtained in low-dimensional reaching tasks into quantitative laws for high-dimensional systems.

### 5. Signal Nonstationarity and Calibration Maintenance

The decoding relationship between neural activity and movement intention may change with physiological state or recording conditions. Jarosiewicz et al. used an automatic calibration method in a human point-and-click BCI that enabled users to continue using the system despite signal nonstationarity. This indicates that control stability cannot be judged only from short-term performance after a single calibration. (Jarosiewicz et al., 2015, Sci Transl Med)

For multi-degree-of-freedom systems, it still needs to be verified separately whether each dimension remains controllable across different periods of use. The self-calibration evidence verified in this node comes from cursor point-and-click and typing tasks; it cannot directly prove that the calibration burden of a high-dimensional robotic arm necessarily increases with the number of DOFs, nor can it give a corresponding growth rate.

### 6. Stepwise Control and Shared Control Can Reduce the Burden of Direct Control

Complex actions can be achieved through sequential combinations of low-dimensional control, or through joint control by the user and the robot's autonomous module. Meng et al. used staged EEG control to accomplish robotic-arm reaching and grasping in three-dimensional space; Downey et al. combined vision-guided grasping assistance with human iBCI commands and improved performance on object-manipulation tasks. (Meng et al., 2016, Sci Rep; Downey et al., 2016, J Neuroeng Rehabil)

These results show that actual function need not depend on direct user control of all mechanical degrees of freedom. However, movements completed with assistive control cannot all be attributed to neural decoding; evaluation should also state which variables the user controls, which parts the autonomous module is responsible for, and whether the user can correct assisted actions. (Downey et al., 2016, J Neuroeng Rehabil)

## Key Studies and Evidence

### 1. Seven- and Ten-Dimensional Robotic-Arm Control in a Human: Collinger et al. (2013) and Wodlinger et al. (2015)

- **Participants and conditions:** The two papers studied the same participant with tetraplegia; the later study used two 96-channel electrode arrays implanted in the left motor cortex to expand the control variables.
- **Seven-dimensional stage:** After 13 weeks of training, the participant could coordinately control three-dimensional translation, three-dimensional orientation, and one-dimensional grasping of the robotic arm.
- **Ten-dimensional stage:** The original one-dimensional grasp was replaced with four-dimensional hand-shape control; the study reported that ten-dimensional task performance exceeded chance level and found that object-interaction conditions during calibration influenced actual grasping.
- **Support and limitations:** Directly demonstrates the technical feasibility of high-dimensional continuous human iBCI and highlights calibration issues for hand-shape control and object manipulation. The two papers are not replications in two independent participants; tasks and training conditions differed across stages, so they cannot determine the performance cost of adding each additional degree of freedom.

(Collinger et al., 2013, Lancet; abstract; Wodlinger et al., 2015, J Neural Eng; structured abstract)

### 2. Two- and Four-Dimensional Continuous Finger Control in a Human: Willsey et al. (2025)

A participant with tetraplegia due to spinal cord injury controlled the fingers of a virtual hand through an intracortical BCI. The two-dimensional task involved thumb flexion–extension and flexion–extension of the index–middle finger group; the four-dimensional task added thumb abduction/adduction and flexion–extension of the ring–little finger group. In the four-dimensional task, the targets of two finger groups changed randomly each time while the third group's target remained unchanged, but all dimensions maintained continuous decoding and control.

| Comparison condition in the original paper | Two-dimensional decoding and task | Four-dimensional decoding and task |
| --- | --- | --- |
| Trials/test days | 529/3 | 524/6 |
| Mean acquisition time (s) | 1.33 ± 0.03 | 1.98 ± 0.05 |
| Target acquisition rate (targets/min) | 88 ± 6 | 64 ± 4 |
| Proportion of completed trials | 98.1% | 98.7% |

Although the four-dimensional condition took longer, in the last four blocks of the late training period the mean acquisition time decreased to 1.58 ± 0.06 s, the acquisition rate reached 76 ± 2 targets/min, and all trials were completed. This late-phase result is not the overall mean.

In another comparison in which the four-dimensional decoder was held constant, the mean acquisition times when one finger group versus two finger groups were cued to move were 1.37 ± 0.06 s and 1.66 ± 0.07 s, respectively; the latter actually had a higher number of targets acquired per unit time because each trial required acquiring more targets. Thus, task duration and target acquisition rate may reflect different aspects of performance.

**Support and limitations:** This is important human evidence directly comparing different dimensionalities and simultaneous-movement requirements in this question. The main two- versus four-dimensional comparison changed decoding configuration, task requirements, and testing period simultaneously, so the difference in duration cannot be attributed entirely to output dimensionality. Multiple trials in one person are not equivalent to replication across people, and virtual-finger target tasks are not equivalent to the full dexterous manipulation capability of a physical hand.

(Willsey et al., 2025, Nat Med; the subsection Closed-loop real-time control of a two- and four-DOF finger task in Results, Fig. 1, Table 1; ± values in the table are retained as in the original)

### 3. Neural Population Activity Constraints and Their Plasticity: Sadtler et al. (2014) and Oby et al. (2019)

In cursor BCIs in two macaques, Sadtler et al. manipulated the decoding mapping and compared learning performance for perturbations inside versus outside the intrinsic manifold. Within-manifold perturbations were more easily adapted under the short-term learning conditions examined in the study. The authors also noted that estimated neural dimensionality depends on experimental conditions and that richer tasks may reveal more activity patterns.

Oby et al. further observed the emergence of new neural population activity patterns during longer-term BCI learning, indicating that the constraint of existing activity structure on short-term learning cannot be interpreted as a permanently insurmountable ceiling.

**Support and limitations:** The two studies provide experimental evidence on the relationship between control mappings and learning; they did not directly manipulate the dimensionality of human control output, nor can the maximum number of independent human control degrees of freedom be inferred from estimates of neural manifolds.

(Sadtler et al., 2014, Nature; abstract, Fig. 2, Fig. 4, and extended data figure captions; Oby et al., 2019, Proc Natl Acad Sci USA; abstract and accessible main-text paragraphs)

### 4. Sensory Feedback and Shared Control: Flesher et al. (2021) and Downey et al. (2016)

In one participant with tetraplegia, Flesher et al. compared robotic-arm manipulation performance with conventional feedback only versus with added tactile feedback generated by intracortical microstimulation. The median trial duration for a clinical upper-limb function assessment task decreased from 20.9 s to 10.2 s, with the improvement mainly during grasping. This comparison supports the functional value of sensory feedback; it is not an experiment increasing the number of output dimensions.

Downey et al. compared object-transport tasks with and without shared control in two participants with tetraplegia. The autonomous module used visual information to locate objects and generate grasp positions and combined these with BCI commands, improving object-manipulation performance. This result shows that robotic assistance can compensate for some operational difficulties, but it cannot serve as evidence that the number of control dimensions directly decoded by the user increased.

(Flesher et al., 2021, Science; abstract and relevant PMC full-text paragraphs; Downey et al., 2016, J Neuroeng Rehabil; abstract and paragraphs on the shared-control method)

### 5. Different Implementations of Noninvasive Control: McFarland et al. (2010) and Meng et al. (2016)

McFarland et al. reported that participants could learn to simultaneously modulate three EEG control signals and acquire targets in a virtual three-dimensional space; the study also examined relationships between control signals and target positions for each dimension and with movement time to test whether multidimensional control occurred simultaneously. This provides direct evidence of noninvasive three-dimensional continuous control.

In the study by Meng et al., 13 human participants completed a robotic-arm task requiring multiple degrees of freedom through two sequentially executed low-dimensional control stages. The study used motor imagery for control and introduced a computer-assisted grasping procedure between task stages.

**Support and limitations:** The former is evidence of simultaneous three-dimensional virtual control; the latter is evidence of stepwise realization of a physical robotic-arm multidimensional task. The two are not contradictory and cannot be used to determine a universal maximum degree of freedom achievable with EEG. The paper by Meng et al. published a correction to author name spelling in 2020, which does not affect the experimental results cited in this node. (McFarland et al., 2010, J Neural Eng; Meng et al., 2016, Sci Rep)

## Current Best-Supported Answers

1. **There is no general dimensionality ceiling for multi-degree-of-freedom continuous control established by existing research.** Human iBCIs have achieved seven- and ten-dimensional robotic-arm control and four-dimensional finger control, but tasks, coordinate definitions, and feedback conditions differ, so they cannot form a unified capability ranking. (Collinger et al., 2013, Lancet; Wodlinger et al., 2015, J Neural Eng; Willsey et al., 2025, Nat Med)
2. **Increasing output dimensionality does not guarantee synchronous growth in independent control capability or task efficiency.** Multidimensional movement requires the decoder to produce target commands correctly while reducing erroneous movement in non-target dimensions. Finger experiments directly show that increases in task dimensionality and simultaneous-movement requirements can be accompanied by longer completion times, while training can partially improve performance. (Willsey et al., 2025, Nat Med)
3. **Available neural information, mapping learning, and calibration representativeness are all limiting factors with experimental support.** Population activity structure affects short-term learning, but new activity patterns can emerge with long-term training; including object interaction during calibration improved grasping in a specific human robotic-arm experiment. Evidence is not yet sufficient to determine the relative contributions of these factors across systems. (Sadtler et al., 2014, Nature; Oby et al., 2019, Proc Natl Acad Sci USA; Wodlinger et al., 2015, J Neural Eng)
4. **Practical control bottlenecks also involve feedback and system maintenance, not just the decoder.** Tactile feedback can improve grasping, and self-calibration can mitigate signal nonstationarity in human cursor control; the specific effects of the latter on high-dimensional control still require direct evidence. (Flesher et al., 2021, Science; Jarosiewicz et al., 2015, Sci Transl Med)
5. **Task function and direct neural control dimensionality need to be evaluated separately.** Stepwise control and shared control can realize complex operations, but this does not mean that the same number of degrees of freedom are all simultaneously and independently modulated by the user. (Meng et al., 2016, Sci Rep; Downey et al., 2016, J Neuroeng Rehabil)

Therefore, the more defensible interpretation is that continuous multi-degree-of-freedom control is jointly constrained by neural information acquisition, decoding mappings, user learning, feedback, and actuator control strategies. Existing evidence supports the existence of these limiting factors but does not support identifying any one of them as the sole or necessarily dominant bottleneck for all BCI systems.

## Evidence Quality and Inference Boundaries

- **Direct comparisons and confounders:** The main two-/four-dimensional comparison of Willsey et al. involves simultaneous changes in task and decoding configuration; their fixed four-dimensional decoder comparison of one-group versus two-group tasks helps separate simultaneous-movement requirements, but is still not a factorial experiment independently manipulating all factors.
- **Samples and independent replication:** Collinger and Wodlinger studied the same participant over time; the core human results of Willsey and Flesher each come from a single participant. Repeated trials, across-day testing, and technical feasibility results from different teams cannot be treated as large-sample replication under identical conditions.
- **Neural statistics and control capability:** Intrinsic manifolds and statistical dimensionality depend on the task, recording, and estimation method. Channel count, neural dimensionality, and controllable movement dimensionality cannot be directly equated; offline channel-subset analysis also cannot replace online intervention experiments adding implanted channels.
- **Populations and devices:** Animal cursor-learning experiments, EEG virtual tasks, human iBCI finger tasks, and physical robotic-arm operation each have distinct evidentiary boundaries. Results from one modality cannot be directly extrapolated to other modalities or to all people with paralysis.
- **Evaluation and clinical translation:** High success rates may occur under permissive targets or sufficient assistance; target acquisition rate also depends on the number of targets per trial. Laboratory technical feasibility and short-term functional task improvement are not equivalent to independent long-term daily-life use or clinical effectiveness.
- **Source coverage:** This node used a targeted search rather than a systematic review. The actual verification scope of each source is given in the references; access to some full-text sources was restricted, and full-text details not obtained are not reported, nor is any other explanation excluded or any current highest-DOF record claimed on that basis.

## Open Questions

The following questions cannot yet be adequately answered by the evidence verified in this node; their presence does not mean that the entire research field lacks related studies:

- With neural recording, decoder type, feedback, training amount, and task difficulty held fixed, how does adding direct control dimensions change erroneous movement in non-target dimensions, acquisition time, and user burden?
- Across recording modalities and populations, how does neural information that can be stably used for simultaneous independent control change with task, recording scope, and training?
- How do cross-day stability, calibration burden, and sensory-feedback requirements of multidimensional control change quantitatively during long-term practical use?
- Under matched task conditions, how do functional benefits, user autonomy, and control burden trade off among direct high-dimensional control, stepwise control, and shared control?

## Related Nodes

- _How Does Closed-Loop Latency Affect Control Performance?_: Further discusses the relationships among time delay, decoding error, gain, and feedback correction. A draft pending review of that node has been obtained; the official in-library filename and backlink target remain to be confirmed, so a plain-text citation is used for now.

## References

| Main-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Collinger et al., 2013, Lancet) | Collinger JL, Wodlinger B, Downey JE, et al. 2013. High-performance neuroprosthetic control by an individual with tetraplegia. | Lancet, 381(9866), 557–564. | [DOI](https://doi.org/10.1016/S0140-6736\(12\)61816-9) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23253623/) | Original human iBCI study | Verified bibliographic information, abstract, and PMC-indexed full text; supports seven-dimensional robotic-arm control and training conditions; single-person study. |
| (Wodlinger et al., 2015, J Neural Eng) | Wodlinger B, Downey JE, Tyler-Kabara EC, Schwartz AB, Boninger ML, Collinger JL. 2015. Ten-dimensional anthropomorphic arm control in a human brain-machine interface: difficulties, solutions, and limitations. | Journal of Neural Engineering, 12(1), 016011; published online in 2014, cited as 2015 per the formal volume/issue. | [DOI](https://doi.org/10.1088/1741-2560/12/1/016011) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25514320/) | Original human iBCI study | Verified structured abstract indexed by PubMed and the journal; supports ten-dimensional output, population tuning, and object calibration; did not obtain a full text that could be completely verified. |
| (Willsey et al., 2025, Nat Med) | Willsey MS, et al. 2025. A high-performance brain–computer interface for finger decoding and quadcopter game control in an individual with paralysis. | Nature Medicine, 31, 96–104. | [DOI](https://doi.org/10.1038/s41591-024-03341-8) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/39833405/) | Original human iBCI study | Verified bibliographic information, abstract, and journal-indexed Results text (two-/four-dimensional comparison, neural dimensionality, channel analysis); directly supports multidimensional finger control and condition-dependent performance differences; single-person study. |
| (Sadtler et al., 2014, Nature) | Sadtler PT, Quick KM, Golub MD, et al. 2014. Neural constraints on learning. | Nature, 512, 423–426. | [DOI](https://doi.org/10.1038/nature13665) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25164754/) | Original animal BCI study | Verified PubMed abstract, Figs. 1–4, and extended data figure captions; supports short-term mapping-learning constraints and dimensionality-estimation boundaries; does not provide a human DOF ceiling. |
| (Oby et al., 2019, Proc Natl Acad Sci USA) | Oby ER, et al. 2019. New neural activity patterns emerge with long-term learning. | Proceedings of the National Academy of Sciences, 116(30), 15210–15215. | [DOI](https://doi.org/10.1073/pnas.1820296116) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/31182595/) | Original animal BCI study | Verified bibliographic information, abstract, and journal- and PMC-indexed full text; supports the emergence of new activity patterns during long-term learning; does not directly measure human multidimensional control capability. |
| (Flesher et al., 2021, Science) | Flesher SN, Downey JE, Weiss JM, et al. 2021. A brain-computer interface that evokes tactile sensations improves robotic arm control. | Science, 372(6544), 831–836. | [DOI](https://doi.org/10.1126/science.abd0380) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/34016775/) | Original human bidirectional iBCI study | Verified bibliographic information, abstract, and PMC-indexed paragraphs on grasping and sensory feedback; supports improved operation time with tactile feedback; does not prove an increase in DOF. |
| (Jarosiewicz et al., 2015, Sci Transl Med) | Jarosiewicz B, et al. 2015. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface. | Science Translational Medicine, 7(313), 313ra179. | [DOI](https://doi.org/10.1126/scitranslmed.aac7328) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/26560357/) | Original human iBCI study | Verified bibliographic information, abstract, and PMC-indexed full text; supports signal nonstationarity and automatic calibration; tasks were cursor point-and-click rather than high-dimensional robotic-arm control. |
| (Downey et al., 2016, J Neuroeng Rehabil) | Downey JE, Weiss JM, Muelling K, et al. 2016. Blending of brain-machine interface and vision-guided autonomous robotics improves neuroprosthetic arm performance during grasping. | Journal of NeuroEngineering and Rehabilitation, 13, 28. | [DOI](https://doi.org/10.1186/s12984-016-0134-9) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/26987662/) | Original human iBCI shared-control study | Verified abstract and relevant paragraphs indexed by the journal and PMC; supports improved object manipulation with shared control; two participants, not equivalent to an increase in independent DOF. |
| (McFarland et al., 2010, J Neural Eng) | McFarland DJ, Sarnacki WA, Wolpaw JR. 2010. Electroencephalographic (EEG) control of three-dimensional movement. | Journal of Neural Engineering, 7(3), 036007. | [DOI](https://doi.org/10.1088/1741-2560/7/3/036007) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/20460690/) | Original human EEG BCI study | Verified abstract and PMC-indexed paragraphs analyzing multidimensional control relationships; supports simultaneous three-dimensional virtual control; does not provide an upper limit for fine robotic-arm control. |
| (Meng et al., 2016, Sci Rep) | Meng J, Zhang S, Beyko A, Olsoe J, Baxter B, He B. 2016. Noninvasive Electroencephalogram Based Control of a Robotic Arm for Reach and Grasp Tasks. | Scientific Reports, 6, 38565. | [DOI](https://doi.org/10.1038/srep38565) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27966546/) · [2020 author-name erratum](https://doi.org/10.1038/s41598-020-63070-z) | Original human EEG BCI study | Verified PubMed abstract, Fig. 1 caption, and journal erratum; supports sequential low-dimensional control to accomplish robotic-arm tasks; does not prove simultaneous independent three-dimensional grasping. |
