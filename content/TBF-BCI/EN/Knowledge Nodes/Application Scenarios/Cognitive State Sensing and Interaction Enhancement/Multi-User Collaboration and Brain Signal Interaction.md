---
publish: true
type: application
title: "Multi-User Collaboration and Brain Signal Interaction"
description: "Multi-user brain-interface applications under the theme of cognitive state sensing and interaction enhancement, organizing evidence on multi-brain information fusion, collaborative control, inter-brain state sensing and neurofeedback, and brain-to-brain information transfer, along with their practical application boundaries."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Multi-User Collaboration and Brain Signal Interaction

> **In one sentence:** Multi-user collaboration and brain-signal interaction use the neural activity of two or more participants to provide decision information, control commands, or inter-brain state feedback for shared tasks. Human proof-of-concept studies exist for group visual judgment, multi-person brain-to-brain communication, and dyadic neurofeedback, but these do not establish that it is generally superior to conventional collaboration methods. (Valeriani et al., 2017, Sci Rep; Jiang et al., 2019, Sci Rep; Cheng et al., 2025, Ann N Y Acad Sci)

## Quick Understanding

A multi-user brain-computer interface (multi-user BCI) brings multiple users into the same information-processing or interaction system. Its functional goal is not merely to record several people's brain activity simultaneously, but to make that information participate in completing a shared task or modulating the collaborative process.

This node distinguishes four functional pathways:

| Pathway | Role of brain signals in interaction | Typical example |
| --- | --- | --- |
| Multi-brain information fusion | Combine members' neural features, judgments, or estimates of judgment reliability to form a group output | Weighted group judgment based on EEG and reaction-time estimates |
| Multi-user collaborative control | Different members operate objects in a shared task through brain or hybrid interfaces | Two-person, multi-robot collaboration |
| Inter-brain state sensing and feedback | Compute neural-activity associations between members for observation or online feedback | Classroom EEG-synchrony studies, dyadic inter-brain neurofeedback |
| Brain-to-brain information transfer | Encode a sender's predefined choice into a digital message conveyed via receiver brain stimulation | BrainNet's three-person binary-decision game |

These pathways correspond to existing human studies and are not mutually exclusive system categories. A single system can combine information fusion, shared control, and feedback functions. (Valeriani et al., 2017, Sci Rep; Dikker et al., 2017, Curr Biol; Jiang et al., 2019, Sci Rep; Cheng et al., 2025, Ann N Y Acad Sci; Douglas et al., 2026, Front Hum Neurosci)

In particular, a distinction must be made: simultaneous acquisition is not online collaboration; inter-brain statistical association is not information transmitted directly from one brain to another; and increased group-decoding accuracy is not improved social collaboration ability.

## Application Needs and Applicable Scenarios

### Target Users and Actual Needs

- **Group sensing and decision support:** When multiple observers face uncertain perceptual tasks, study how to use their EEG and behavioral information to estimate the reliability of judgments and form a group decision. (Valeriani et al., 2017, Sci Rep)
- **Shared task control:** When multiple users have different control roles or available information, explore how brain interfaces, other input channels, and machine autonomy can jointly support task execution. (Douglas et al., 2026, Front Hum Neurosci)
- **Group cognitive-state sensing:** Study how shared attention, engagement, or interaction processes relate to cross-individual neural-activity associations. (Dikker et al., 2017, Curr Biol)
- **Social-interaction feedback:** Convert inter-brain association metrics into feedback perceptible to participants, testing outcomes such as joint regulation and subjective social connectedness. (Cheng et al., 2025, Ann N Y Acad Sci; Francis et al., 2026, iScience)
- **Alternative information transfer:** In experimental tasks where ordinary communication channels are limited, explore transmitting a small number of predefined messages via neural-signal readout and brain-stimulation input. (Jiang et al., 2019, Sci Rep)

This node belongs to the "Cognitive State Sensing and Interaction Enhancement" theme and mainly discusses human multi-user interaction and its actual functional evidence. Representative study subjects have mostly been healthy volunteers; for example, a multi-robot assistance system intended for people with severe motor impairment was also validated mainly in healthy participants and cannot be regarded as having established everyday-use effectiveness in patients. (Douglas et al., 2026, Front Hum Neurosci)

### Application Boundaries

Single-user attention-state monitoring, individual neurofeedback, and single-user shared control with a machine do not automatically become multi-user brain interfaces merely because an artificial-intelligence module is present. Merely using different subjects' data to train one classifier also does not mean multi-user collaboration exists at run time.

Hyperscanning is a research method that simultaneously records multiple participants' brain activity; it can provide data for group-state sensing, but only when the relevant information is used for a defined interaction output or feedback can one further discuss whether the system implements an online brain-interface function. (Hakim et al., 2023, Neuroimage)

This node does not expand on the complete algorithmic system of hyperscanning methods, detailed hardware design of brain-to-brain interfaces, or psychiatric treatment applications; it does not use animal experiments to directly replace human application evidence.

## Scientific and Technical Foundations

### Individual Information and Group Decision-Making

In multi-user decision systems, neural signals can carry explicit choices or be used to estimate judgment reliability. The latter does not require the neural signal alone to bear the final choice. For example, Valeriani et al. combined event-related EEG features with reaction time to estimate the likelihood that an observer's judgment was correct, then weighted their explicit behavioral judgments. (Valeriani et al., 2017, Sci Rep)

The following is an abstract expression of such binary weighted voting, not the complete algorithm of a specific device:

$$
\hat{d}=\operatorname{sign}\left(\sum_{i=1}^{N}w_i d_i\right)
$$

where $N$ is the number of participants, $d_i\in\{-1,+1\}$ is the binary judgment of the $i$-th participant, $w_i\geq0$ is that person's judgment weight (which may be given by a reliability model), and $\hat d$ is the fused group choice. When the two scores are equal, a separate tie-handling or rejection rule must be specified. The above applies only to binary-judgment tasks using this weighting scheme.

The incremental value of neural information should be determined by comparison with simple majority voting, behavioral-information-only weighting, or other matched baselines. Increasing the number of members does not guarantee benefit: correlated errors from common stimuli, low-quality inputs, and erroneous weight estimation can all affect the fusion result.

### Inter-Brain Association and Group-State Sensing

Hyperscanning can record multiple people's activity using electroencephalography (EEG), functional near-infrared spectroscopy (fNIRS), or functional magnetic resonance imaging (fMRI). Inter-brain coupling or inter-brain synchrony (IBS) is a set of terms describing specific statistical relationships between cross-individual signals, not a single unique measurable physical quantity.

Hakim et al. reviewed methods from 2000–2022, identifying 215 studies computing inter-brain coupling and 27 computation methods, indicating marked differences in specific metrics and analysis conditions. (Hakim et al., 2023, Neuroimage)

| Information level | Interpretation conditions to preserve |
| --- | --- |
| Raw observation | EEG is an observation related to electrical activity; fNIRS and the like reflect hemodynamic-related changes. Different participants must have time-aligned recordings. |
| Inter-brain features | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]], phase relationships, or other cross-individual statistics, depending on the specific method, time window, frequency band, and region selection. |
| Group-state inference | Shared attention, engagement, or cooperative state are interpretations built on task labels and behavioral data, not the direct meaning of a synchrony metric. |
| Feedback and functional outcomes | Once a metric is used in interaction, task performance, social experience, or other predefined goals must still be evaluated independently. |

Even without direct interaction, commonly heard sounds, commonly viewed stimuli, and similar actions can produce cross-person signal associations. Inter-brain synchrony should not be interpreted directly as psychological agreement, mutual trust, mind reading, or neural-level causal communication. (Hamilton, 2021, Neuron; Holroyd, 2022, Trends Neurosci)

In an EEG methodology study, Zimmermann et al. found that overly short analysis segments (1 second or less) could inflate certain synchrony estimates in the absence of strong interaction, and that signal-to-noise differences and temporal factors also introduce confounds. This is a finding for the phase-based metrics and conditions examined, not a uniform window threshold for all hyperscanning methods. (Zimmermann et al., 2024, Imaging Neurosci)

### Coding Boundaries of Brain-to-Brain Interfaces

Taking BrainNet as an example, the sender selects a predefined option through a steady-state visually evoked potential (SSVEP) interface. The selection is transmitted over a computer network and, through transcranial magnetic stimulation (TMS) of the receiver, either induces or does not induce phosphenes to convey the agreed binary message. (Jiang et al., 2019, Sci Rep)

Therefore, the sender's EEG is not written verbatim into the receiver's brain, nor does the receiver directly experience the sender's thoughts. "Direct" here refers specifically to the use of brain interfaces for information readout and input, while the complete chain still relies on digital encoding, computer networks, the receiver's perceptual interpretation, and task rules.

## Implementation and Interaction Tasks

### Group Judgment and Collaborative Control

Group judgment usually requires specifying each member's observation task, response time, and shared decision rule. In a visual-search experiment, members separately report whether a target is present, and the system estimates reliability from EEG and behavioral data and combines the judgments. (Valeriani et al., 2017, Sci Rep)

Collaborative control may require role assignment, control transfer, and action feedback. Douglas et al., in a simulated kitchen task, combined EEG, electromyography (EMG), and eye-tracking inputs to support two participants operating two mobile manipulator robots, comparing assisted teleoperation, shared autonomy, and full automation. This system is a hybrid multi-user brain-robot interface, not one in which all operations are controlled by brain signals alone. (Douglas et al., 2026, Front Hum Neurosci)

### Inter-Brain State Feedback

Interbrain neurofeedback maps cross-participant brain-activity associations into shared feedback. For example, Cheng et al. displayed information related to dyadic EEG coherence as the distance between two shapes; Francis et al. used a real-time fNIRS platform to feedback inter-brain synchrony metrics of the inferior frontal gyrus (IFG) across several training sessions. (Cheng et al., 2025, Ann N Y Acad Sci; Francis et al., 2026, iScience)

Such tasks need real feedback and appropriately matched sham feedback or other control conditions to separate the effects of the joint task, expectation, feedback itself, and genuine neural signals. Changes in feedback metrics and improvements in subjective social connectedness cannot substitute for each other.

### Multi-Person Brain-to-Brain Communication

In BrainNet's experiment, two senders could see the game information needed for judgment while one receiver lacked part of the information. The senders transmitted binary advice to the receiver, who integrated the advice and made an operation through an EEG interface. A second round of information exchange allowed senders to correct earlier decisions based on game updates. This configuration is a low-dimensional information-exchange task with role division and repeated feedback, not bidirectional thought communication of arbitrary content. (Jiang et al., 2019, Sci Rep)

### General Implementation Flow and Engineering Conditions

The following is an application-task checking framework summarized by this node from representative studies, not a standardized operating procedure:

1. Define the shared goal, information available to each member, task roles, and conventional interaction controls.
2. Acquire and calibrate each participant's signal separately, managing participant identifiers, event markers, time synchronization, and signal quality.
3. Perform individual decoding, cross-person feature estimation, or information fusion as required by the task.
4. Translate results into group choices, control commands, shared feedback, or predefined stimulation messages, preserving necessary rejection, pause, and error-correction mechanisms.
5. Record individual and group performance, latency, task completion, control authority, and participant experience, distinguishing online operation from offline replay analysis.

Among these, cross-device time alignment especially affects inter-brain association analysis; for multi-person control systems, network latency, dropped connections, and command conflicts must also be considered.

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Evaluation dimension | Metrics and interpretation requirements |
| --- | --- |
| Individual decoding | Classification accuracy, sensitivity, specificity, confidence calibration, and failure proportion; independent test conditions must be stated. |
| Group decision | Group error or correct rate, incremental benefit relative to a behavioral-voting baseline; report group size and correlation of member errors. |
| Collaborative execution | Task success rate, completion time, error recovery, control conflicts, and participant workload. |
| Information transfer | Message accuracy, mutual information, end-to-end latency, and effective information per unit time; distinguish single-message accuracy from complete-task success. |
| Inter-brain feedback | Change in metrics relative to sham feedback, no-feedback transfer, independent behavioral outcomes, and social experience; inter-brain synchrony alone cannot serve as collaboration quality. |
| Use experience | Subjective sense of control, usability, training and setup cost, and withdrawal reasons. |

The above dimensions are organized from verified studies to clarify the functional endpoints of different pathways and do not imply that each has been evaluated in all studies. (Valeriani et al., 2017, Sci Rep; Jiang et al., 2019, Sci Rep; Cheng et al., 2025, Ann N Y Acad Sci; Douglas et al., 2026, Front Hum Neurosci)

### Representative Studies on Group Judgment, Sensing, and Control

| Study | Subjects, design, and task | Main results | Interpretation boundary |
| --- | --- | --- | --- |
| Group visual search (Valeriani et al., 2017, Sci Rep) | Three experiments; experiments 1a and 1b with 10 people each, experiment 2 recruited 8 pairs and analyzed 7; judging whether a target appeared in an image | Hybrid EEG/reaction-time weighted judgment outperformed the compared conventional group-decision methods in this study; a specific computer-mediated communication condition instead increased individual error rates by nearly 50% relative. | In experiments 1a and 1b, groups were combined offline from individual recordings; experiment 2 actually involved two-person communication. Offline combination results cannot be written as large-scale real-time collaboration, nor can ordinary interpersonal communication be judged harmful. |
| Natural classroom state sensing (Dikker et al., 2017, Curr Biol) | 12 high-school students, portable EEG synchronized recordings across 11 classroom sessions over one semester | Degree of inter-student brain-activity synchronization correlated with classroom engagement and social interaction. | Observational study in a natural setting; brain signals were not used in a closed loop to change classroom teaching, and increased synchrony was not shown to improve learning outcomes. |
| BrainNet (Jiang et al., 2019, Sci Rep) | 15 healthy participants in 5 three-person groups, 16 trials each; SSVEP readout, network transmission, TMS input; two rounds of simplified block-rotation decisions | Group mean accuracy 81.25% (mean 13/16 trials per group), above the 50% theoretical chance level (authors report p = 0.002). Receivers also showed use of sender reliability differences. | Low-dimensional binary messages, restricted roles, and small-scale experiment; comparison with chance does not mean superiority over language, screen prompts, or other conventional communication. |
| Multi-person multi-robot interaction (Douglas et al., 2026, Front Hum Neurosci) | 30 healthy adults, 15 pairs; simulated kitchen shared task; three autonomy levels presented in randomized order | Full-automation condition had lower workload, higher usability, and shorter completion time; shared-autonomy mode had reliability advantages in the configuration used. | Autonomy level and input method changed simultaneously, so differences cannot be attributed entirely to machine autonomy level or EEG itself; not validated in the target motor-impaired patients. |

### Inter-Brain Synchrony Feedback and Social-Function Evidence

| Study | Subjects, design, and control | Main results | Interpretation boundary |
| --- | --- | --- | --- |
| (Cheng et al., 2025, Ann N Y Acad Sci) | 57 pairs, 12-minute dyadic EEG neurofeedback; real feedback versus sham feedback generated from random signals in randomized control | Real-feedback group had higher inter-brain coupling, and coupling changes correlated with social connectedness; mediation analyses were conducted for joint sense of control and shared intention. | Short feedback and subjective outcomes; mediation models do not independently prove that neural synchrony causes long-term social-capability change. |
| (Francis et al., 2026, iScience) | Mutually unacquainted dyads; 3 fNIRS neurofeedback training sessions comparing real and sham feedback | The real-feedback group showed significant enhancement of IFG inter-brain synchrony only at the third training session, accompanied by changes in social connectedness. | Feasibility study; regulation strategies and long-term learning trajectories remain unclear; does not represent stable improvement in cooperation efficiency. |
| (Francis & Shamay-Tsoory, 2026, Neuroimage) | 186 participants in dyads, 3 sessions over one week; real IFG inter-brain feedback versus prerecorded-signal sham feedback | Real-feedback group's IFG synchrony increased significantly with training; primary raw-data analysis of empathy-for-pain scores showed a decrease in the sham group and relative stability in the real group. In a secondary analysis correcting for the trend of decreasing repeated-measure scores, the real group's scores increased. | The secondary analysis cannot be written directly as primary-analysis proof of enhanced empathy; score changes are not objective cooperation performance, and long-term transfer awaits verification. |

### Synthesized Evidence and Methodological Limitations

A 2026 systematic review of EEG hyperscanning by Jiang et al. included 54 independent studies (search through 2026-05-14). Its core condition-comparison analysis included 14 studies reporting stronger inter-brain synchrony under social-interaction-related conditions (Hedges' g = 0.887, 95% CI 0.533–1.241); its core external-outcome association analysis included 6 studies reporting a positive correlation (r = 0.426). These two pooled analyses are not the same effect estimate formed jointly by all 54 studies, nor a meta-analysis of the efficacy of online feedback interventions. (Jiang et al., 2026, Biol Psychol)

The scientific meaning of inter-brain synchrony remains subject to methodological and theoretical discussion, particularly regarding definition differences, analytical choices, behavioral information, and common-input effects. (Hamilton, 2021, Neuron; Holroyd, 2022, Trends Neurosci; Zimmermann et al., 2024, Imaging Neurosci)

Overall, evidence supports the technical feasibility of multi-person neural information participating in shared judgment, low-dimensional message transfer, and shared feedback, with functional or experiential benefits observed in some controlled tasks. It is insufficient to confirm that these benefits transfer broadly to natural team collaboration, educational performance, or long-term social function. The most meaningful non-brain-interface baseline should be compared separately for each task, rather than substituting inter-brain synchrony or classification accuracy for the whole application value.

## Current Maturity and Translation Conditions

### Validated Scope

The empirical scope currently included in this node comprises offline group-judgment analysis, controlled online multi-user brain-interface tasks, observational recordings in natural settings, and short-term or repeated inter-brain neurofeedback training. The multi-robot research has involved real task structure and control-experience evaluation, but its validated subjects and settings remain clearly limited. (Valeriani et al., 2017, Sci Rep; Dikker et al., 2017, Curr Biol; Jiang et al., 2019, Sci Rep; Douglas et al., 2026, Front Hum Neurosci)

The most recently included study is the dyadic neurofeedback and empathy-for-pain study formally published in the December 2026 issue (online 2026-11-03). It provides material for further exploration of transfer across interaction partners and cannot be regarded as completed long-term deployment validation in real work or educational settings. (Francis & Shamay-Tsoory, 2026, Neuroimage)

This round obtained no evidence confirming that such applications have formed large-scale deployment, stable everyday benefit, or unified product standards. This node does not center on clinical treatment and did not conduct a systematic investigation of medical-device regulation and market access; it makes no assertion that no approved products exist anywhere.

### Conditions for Further Translation

- Establish goals consistent with actual collaboration needs, avoiding optimization only of easily measured neural metrics.
- Validate signal quality, decoding performance, and synchronization error across users, across time, and in target environments.
- Compare with appropriate baselines such as language, keystrokes, eye tracking, behavioral voting, or conventional shared control, testing the incremental value of brain signals separately.
- Evaluate degradation mechanisms when group size grows, members withdraw, or inputs are low-quality, and clarify control authority and responsibility.
- Test long-term task performance, usage burden, and acceptability in representative target users.

These are engineering and research requirements summarized from the boundaries of existing studies, not an established unified maturity standard.

## Safety, Ethics, and Practical Limitations

### Recording, Feedback, and Stimulation Safety

EEG and fNIRS feedback and brain-to-brain interfaces containing TMS have different risks and conditions of use. BrainNet's magnetic stimulation was implemented under controlled experiments, ethical approval, and individualized settings and does not mean a general consumer device can replicate this protocol on its own. (Jiang et al., 2019, Sci Rep)

Implementations involving brain stimulation should undergo safety screening, monitoring, and anomaly handling by qualified professional teams. This round did not complete a full verification of brain-stimulation safety guidelines, nor obtain data sufficient to quantify adverse-event rates for various multi-user brain interfaces, so it provides no specific stimulation-safety parameters or risk-free assurances.

For long-term device wear, visual feedback, fatigue, and training burden, evaluation should be performed independently based on the actual device and task; noninvasiveness cannot be equated with completely risk-free.

### Reliability and Collaboration Risks

The following are risk-assessment dimensions summarized from application structure, not statements of observed incident rates:

- Common stimuli, actions, or device crosstalk can bias inter-brain association estimates.
- Individual decoding errors and error correlations can affect final output through group fusion.
- Latency, data drops, control conflicts, or low-quality signals can affect shared tasks.
- If inter-brain synchrony or reliability estimates are wrongly used as member capability ratings, they may lead to unreasonable evaluation or exclusion of members.

Methodological studies support caution regarding signal quality, time segmentation, and analytical choices; real multi-robot studies also show that system reliability is closely tied to control design. (Zimmermann et al., 2024, Imaging Neurosci; Douglas et al., 2026, Front Hum Neurosci)

### Autonomy, Privacy, and Equity

Multi-user systems involve both individual neural data and cross-member inference. Informed consent should specify what is collected, the purpose of processing, who can see individual and group results, and how existing records are handled after withdrawal. For children, education, and workplace settings, voluntary participation must also be prevented from becoming implicit coercion.

Brain-signal weights, inter-brain synchrony scores, and state inferences derived from them should not be used directly for personality judgment, trust rating, employment screening, or punishment. For shared-control systems, individual intent, algorithm-fusion decisions, and machine-autonomous actions should be distinguished, with rejection, correction, and withdrawal mechanisms designed in.

The above are data-governance and design requirements for this application, not evidence that a specific system has been observed violating privacy, causing discrimination, or manipulating thoughts.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Valeriani et al., 2017, Sci Rep) | Valeriani D, Cinel C & Poli R (2017). Group Augmentation in Realistic Visual-Search Decisions via a [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Hybrid Brain-Computer Interface\|Hybrid Brain-Computer Interface]]. | Scientific Reports, 7, 7772. | [10.1038/s41598-017-08265-7](https://doi.org/10.1038/s41598-017-08265-7) | Human visual-search experiment | Journal abstract, PMC searchable Methods, Group Decisions, Discussion verified; confirms the distinction between offline assembly and actual two-person communication. |
| (Dikker et al., 2017, Curr Biol) | Dikker S, et al. (2017). Brain-to-Brain Synchrony Tracks Real-World Dynamic Group Interactions in the Classroom. | Current Biology, 27(9), 1375–1380. | [10.1016/j.cub.2017.04.002](https://doi.org/10.1016/j.cub.2017.04.002) | Natural-setting observational study | PubMed abstract and bibliography verified; does not support causal conclusions of feedback intervention or learning-outcome improvement. |
| (Jiang et al., 2019, Sci Rep) | Jiang L, et al. (2019). BrainNet: A Multi-Person Brain-to-Brain Interface for Direct Collaboration Between Brains. | Scientific Reports, 9, 6115. | [10.1038/s41598-019-41895-7](https://doi.org/10.1038/s41598-019-41895-7) | Online multi-person brain-to-brain interface human experiment | Journal abstract, Fig. 1, Results, Methods, and visible Discussion verified; applies to this binary game and three-person groups. |
| (Hamilton, 2021, Neuron) | Hamilton AF de C (2021). Hyperscanning: Beyond the Hype. | Neuron, 109(3), 404–407. | [10.1016/j.neuron.2020.11.008](https://doi.org/10.1016/j.neuron.2020.11.008) | Methodological perspective article | PubMed abstract verified; supports interpreting hyperscanning results with behavioral data and interaction models, not intervention evidence. |
| (Holroyd, 2022, Trends Neurosci) | Holroyd CB (2022). Interbrain synchrony: on wavy ground. | Trends in Neurosciences, 45(5), 346–357. | [10.1016/j.tins.2022.02.002](https://doi.org/10.1016/j.tins.2022.02.002) | Theoretical and methodological review | PubMed abstract verified; supports controversies over definitions, theory, and analytical flexibility. |
| (Hakim et al., 2023, Neuroimage) | Hakim U, et al. (2023). Quantification of inter-brain coupling: A review of current methods used in haemodynamic and electrophysiological hyperscanning studies. | NeuroImage, 120354. | [10.1016/j.neuroimage.2023.120354](https://doi.org/10.1016/j.neuroimage.2023.120354) | Methods review | Journal abstract and Highlights verified; supports heterogeneity of hyperscanning methods and metrics. |
| (Zimmermann et al., 2024, Imaging Neurosci) | Zimmermann M, Schultz-Nielsen K, Dumas G & Konvalinka I (2024). Arbitrary methodological decisions skew inter-brain synchronization estimates in hyperscanning-EEG studies. | Imaging Neuroscience, 2. | [10.1162/imag\_a\_00350](https://doi.org/10.1162/imag_a_00350) | Method study with empirical and simulated data | PubMed abstract and PMC searchable abstract verified; supports confounds of segment length, signal-to-noise ratio, and temporal factors. |
| (Cheng et al., 2025, Ann N Y Acad Sci) | Cheng X, et al. (2025). Promoting Social Connectedness Through Interbrain [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]]. | Annals of the New York Academy of Sciences, 1554(1), 267–279. | [10.1111/nyas.70135](https://doi.org/10.1111/nyas.70135) | Dyadic randomized sham-feedback controlled study | PubMed abstract and journal, PMC searchable task and grouping paragraphs verified; subjective outcomes and mediation analysis cannot confirm long-term social function. |
| (Douglas et al., 2026, Front Hum Neurosci) | Douglas H, et al. (2026). Levels of shared autonomy in brain-robot interfaces: enabling multi-robot multi-human collaboration for activities of daily living. | Frontiers in Human Neuroscience, 19 (2025 volume), 1718713; published 2026-01-15. | [10.3389/fnhum.2025.1718713](https://doi.org/10.3389/fnhum.2025.1718713) | Multi-user brain-robot controlled-task experiment | Journal full-text Sections 4–6 verified; cites the actual publication year, distinguishing autonomy levels, input configurations, and healthy-subject limitations. |
| (Francis et al., 2026, iScience) | Francis M, Markus A, Stuhr-Wulff F & Shamay-Tsoory S (2026). Shaping inter-brain plasticity: A feasibility study of enhancing inter-brain synchrony with dyadic neurofeedback. | iScience, 29(3), 114894; published online 2026-02-04. | [10.1016/j.isci.2026.114894](https://doi.org/10.1016/j.isci.2026.114894) | Dyadic neurofeedback feasibility study | PubMed abstract and journal Summary verified; only actually visible training and result information used. |
| (Jiang et al., 2026, Biol Psychol) | Jiang L, Zou Q & Yu S (2026). EEG inter-brain synchrony in social interaction: A systematic review and meta-analysis of condition effects and outcome associations. | Biological Psychology, 210, 109367; published online 2026-08-09. | [10.1016/j.biopsycho.2026.109367](https://doi.org/10.1016/j.biopsycho.2026.109367) | Systematic review and meta-analysis | PubMed abstract verified; preserves the number of studies and statistical conventions of core analyses, not a pooled efficacy estimate for neurofeedback. |
| (Francis & Shamay-Tsoory, 2026, Neuroimage) | Francis M & Shamay-Tsoory S (2026). Training interbrain synchrony through dyadic neurofeedback modulates empathy-for-pain. | NeuroImage, 343, 122326; published online 2026-11-03, issue published 2026-12-01. | [10.1016/j.neuroimage.2026.122326](https://doi.org/10.1016/j.neuroimage.2026.122326) | Randomized sham-feedback controlled study | Complete PubMed abstract and journal abstract verified; distinguishes primary raw-data analysis from secondary analysis correcting for repeated-measure effects; full text not obtained. |
