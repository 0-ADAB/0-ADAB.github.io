---
publish: true
type: question
title: "How do cognitive load and fatigue affect long-term use?"
description: "Synthesizes the effects of cognitive load, task-induced fatigue, vigilance, and signal changes during BCI use on online performance and continued use, distinguishing short-term experiments, home-use evidence, and long-term causal inference."
aliases:
  - "How do cognitive workload and fatigue affect long-term BCI use?"
review_status: needs_review
agent: GPT-6.2
---

# How do cognitive load and fatigue affect long-term use?

> **Core question:** When users repeatedly or continuously use a brain–computer interface (BCI) for motor control, selection, or communication, how do cognitive task demands and fatigue states affect neural signals, online control performance, and user experience? To what extent can short-term experimental results explain day-to-day and month-to-month real-world use and abandonment behavior?

## Why Does It Matter?

Even when a BCI achieves high accuracy in short-term tests, it may require users to sustain attention, repeatedly generate specific neural activity, monitor feedback, and correct errors. Calibration itself may also increase burden. In a comparison of two non-invasive communication BCIs, Klee et al. found that the calibration phase was more likely than the online writing phase to be accompanied by increases in subjective fatigue, effort, and boredom. (Klee et al., 2026, J Neural Eng)

However, fatigue does not necessarily cause control to fail immediately. In repeated trials of an online motor imagery BCI, participants' subjective fatigue and EEG features changed, whereas control performance did not decline significantly. This indicates that accuracy alone cannot fully capture user experience. (Li et al., 2021, Front Neurosci)

For assistive BCIs, long-term value also depends on whether users can continue to obtain meaningful functional benefits in real-world settings. Home-use studies indicate that disease progression, device setup, caregiver assistance, and the availability of other assistive technologies also affect continued use; discontinuation or low frequency of use cannot be attributed directly to cognitive fatigue. (Wolpaw et al., 2018, Neurology)

## Scope and Operational Definitions

### Objects of Discussion and Time Scales

This node focuses on actively operated and selection-based BCIs. The main evidence comes from scalp electroencephalography (EEG) P300 communication interfaces and motor imagery (MI) control tasks, and also includes comparisons of assistive technologies, home use, and long-term intracortical BCI (iBCI) communication studies in people with severe motor impairment.

Different paradigms impose different cognitive demands: visual P300 tasks require selective attention to stimuli, MI tasks require generating motor imagery as instructed, and attempted-speech iBCIs use different neural signals and task structures. Fatigue effects across paradigms cannot be pooled directly.

| Time scale | Observations discussed in this node | What should not be inferred directly |
| --- | --- | --- |
| Single use | Changes in load, fatigue, neural features, and performance over tens of minutes to several hours | Adherence to or abandonment of use over many months |
| Repeated use | Recovery, learning, and performance fluctuations across training days or periods of use | That every change in a given session is caused by fatigue |
| Long-term use | Actual use over months or longer, functional benefit, willingness to continue, and reasons for discontinuation | That long-term device availability means users are not fatigued |

The above are time scales for organizing evidence in this node, not validated clinical fatigue grades or standards for BCI usage duration.

### Conceptual Distinctions

| Concept | Operational meaning | Interpretive boundary |
| --- | --- | --- |
| Cognitive load / mental workload | The demands a task places on attention, information processing, and control resources, as well as the workload perceived by the user | A harder task does not necessarily mean fatigue has occurred; definitions of cognitive load in different theories are not entirely identical. |
| Mental effort | The mental effort users invest, or consciously perceive themselves as investing, to perform the task | Increased effort may maintain performance and cannot be used directly as an indicator of decoding failure. |
| Subjective mental fatigue | Experiences such as mental tiredness and exhaustion reported by users after sustained cognitive activity or before use | Cannot be determined solely from EEG power or accuracy. |
| Objective performance change | Changes over time in accuracy, speed, success rate, or other task metrics | Declines may be caused by factors such as fatigue, learning, signal drift, task difficulty, and device failure. |
| Vigilance / sleepiness | The state of maintaining wakefulness and readiness to respond to relevant stimuli, together with the experience of sleepiness | Related to fatigue, but not the same construct. |
| Long-term use burden | The combined costs incurred by users and caregivers in setting up, calibrating, operating, and maintaining the device | Cannot be replaced by a single subjective fatigue rating. |

These distinctions are intended to align measurement definitions across studies; they do not constitute a new scale or diagnostic criterion. (Käthner et al., 2014, Biol Psychol; Klee et al., 2026, J Neural Eng; Wolpaw et al., 2018, Neurology)

### Evaluation Framework

| Evaluation dimension | Indicators and instruments used in research | Main limitations |
| --- | --- | --- |
| Subjective workload | NASA Task Load Index (NASA-TLX), with six dimensions: mental demand, physical demand, temporal demand, performance, effort, and frustration | The composite workload score is not equivalent to the degree of mental fatigue; weighted and unweighted scoring methods must be distinguished. |
| Fatigue and experience | Visual analogue scales for fatigue, the Multidimensional Fatigue Inventory (MFI-20), the Short Stress State Questionnaire (SSSQ), and state ratings of effort, boredom, and sleepiness | Different questionnaires measure different time windows and constructs. |
| Neurophysiology | P300 amplitude, power in bands such as alpha and beta, event-related desynchronization (ERD) | Indicators are affected by paradigm, eyes-open/eyes-closed state, attention, and recording conditions, and are not a universal ground truth for fatigue. |
| Online performance | Copying accuracy, number of correct characters, target acquisition success rate, information transfer rate (ITR), and task time | The trial denominator, handling of timeouts, task content, and speed–accuracy trade-offs must be checked. |
| Long-term use | Actual days and duration of use, reasons for discontinuation, perceived benefit and burden, need for caregiver support | Calendar span, available days, and actual usage time differ; missing data may be selective. |

(NASA, undated, NASA-TLX; Li et al., 2021, Front Neurosci; Keough et al., 2024, J Neuroeng Rehabil; Wolpaw et al., 2018, Neurology)

## Current Understanding and Main Explanations

### 1. Task demands and interface design affect mental workload

Cognitive load is related not only to decoder accuracy but also to the cognitive operations users must perform. In a P300 spelling task, Käthner et al. manipulated additional workload through a dichotic listening task, and P300 amplitude decreased under the high-load condition. This provides experimental evidence that competing cognitive tasks affect BCI-related signals. (Käthner et al., 2014, Biol Psychol)

Among users with severe motor impairment, Pasqualotto et al. compared a visual P300 BCI with eye-gaze control and found that, in the configuration studied, the BCI had a higher composite NASA-TLX workload. This comparison involved two complete interaction systems rather than manipulating a single cognitive variable, and it cannot be extrapolated to people who cannot use eye-gaze control. (Pasqualotto et al., 2015, Neurorehabil Neural Repair)

The burden of calibration may also differ from that of actual use. Klee et al. found that the calibration phase was more likely to be accompanied by increases in fatigue and boredom, suggesting that evaluation should cover the tasks required to reach a usable state, not only the formal communication phase. (Klee et al., 2026, J Neural Eng)

### 2. Fatigue-related neural changes may affect decoding, but there is no uniform physiological pathway

In repeated P300 tasks, Käthner et al. observed increased alpha-band power in later stages, accompanied by increased subjective fatigue and decreased performance. During online MI control, Li et al. observed changes in alpha and beta power and a trend toward reduced alpha-band ERD modulation, but online performance did not change significantly. (Käthner et al., 2014, Biol Psychol; Li et al., 2021, Front Neurosci)

These results indicate that neural features may change during use. If a decoder relies on affected features, such changes may constitute a model mismatch; however, whether they translate into task failure still depends on feature processing, feedback, and user strategy.

In a crossover study in children, Keough et al. found no correlation between changes in subjective fatigue and changes in resting-state alpha power, nor did either metric correlate with BCI performance. Therefore, increased alpha power cannot be taken directly as a reliable criterion that a user has reached a particular level of fatigue. (Keough et al., 2024, J Neuroeng Rehabil)

### 3. Online feedback and adaptation may dissociate subjective fatigue from control performance

The MI experiment of Li et al. used real-time cursor feedback and adaptive normalization based on recent neural-feature statistics. The researchers proposed that user strategy adjustments and normalization might help maintain control performance, but the study did not independently manipulate these two mechanisms and therefore cannot confirm their respective compensatory effects. (Li et al., 2021, Front Neurosci)

Myrden and Chau's joint analysis of multiple psychological state variables, including fatigue, frustration, and attention, also found that better-performing states did not simply correspond to the lowest fatigue values. The authors proposed that moderate fatigue and attentional modulation may be associated with effective control. This is an association and interpretation within a specific task, not evidence that fatigue is generally beneficial. (Myrden & Chau, 2015, Front Hum Neurosci)

Thus, increased fatigue, altered neural features, and declines in online performance should be recorded as distinct observations. Preserved performance also cannot prove that use entails no additional mental cost.

### 4. The effects of rest and task organization require separate validation

Li et al. compared no additional rest, 16 min of eyes-open rest, and 16 min of eyes-closed rest. They observed different effects of rest conditions on some EEG measures but detected no significant differences between rest conditions in control performance or psychological state. The no-additional-rest condition still included 3.5 s idle periods between trials; during eyes-closed rest, participants were also required to make a pedal response to sounds. (Li et al., 2021, Front Neurosci)

Therefore, this experiment cannot establish a fixed rest schedule applicable to all BCI users, nor can it prove that continuous work does not require rest. Whether natural breaks occur in actual tasks, task intensity, and users' health status all affect interpretation of the results.

Based on higher fatigue and effort ratings during calibration tasks, Klee et al. proposed design directions for reducing calibration time and increasing user engagement. These are research recommendations derived from experimental results, not interventions already shown by long-term controlled trials to reduce abandonment rates. (Klee et al., 2026, J Neural Eng)

### 5. Long-term use depends on overall benefit, burden, and real-world conditions for use

Wolpaw et al. followed home BCI use among people with advanced amyotrophic lateral sclerosis (ALS). Some users did not progress to independent use; discontinuation also involved disease progression, absence of caregivers, and preference for other devices. Actual users generally considered benefits to outweigh burdens, and their spelling accuracy did not decline significantly over months of use. (Wolpaw et al., 2018, Neurology)

This suggests that long-term usability cannot be explained by accuracy or fatigue alone. The electrode cap setup, cleaning, personnel support, equipment availability, and psychological burden required for home use are distinct factors that may jointly influence use. The study did not specifically quantify the independent contribution of mental fatigue to discontinuation risk.

### 6. Long-term use of implanted systems cannot substitute for fatigue assessment

Card et al. reported long-term use of an iBCI combining attempted-speech decoding and cursor control by one ALS participant. The researchers observed that factors such as fatigue were associated with sentence decoding accuracy (Extended Data Fig. 4), while also reporting that useful communication and computer control were generally maintained over the long term.

The authors explicitly stated that they did not systematically evaluate user fatigue. This study supports attending to both state changes and long-term function during real-world use, but it cannot justify concluding that implanted systems do not cause fatigue or quantitatively comparing fatigue between implanted and non-implanted BCIs. (Card et al., 2026, Nat Med)

## Key Research and Evidence

### 1. Workload manipulation and repeated P300 use: Käthner et al. (2014)

- **Participants and design:** Healthy participants used a P300 spelling BCI, alternating between medium and relatively high mental workload conditions; additional load was manipulated with a dichotic listening task.
- **Results:** P300 amplitude decreased in the high-load condition; in both load conditions, alpha power increased at the final run relative to the first run, accompanied by increased subjective fatigue and decreased performance.
- **Counterevidence and boundaries:** The researchers also reported that participants could still achieve satisfactory accuracy during continued interference and prolonged operation. Experimental manipulation of high load and fatigue-related changes over time should be interpreted separately.
- **Verification scope:** The PubMed abstract supports the above findings, but full experimental data were not obtained in this round; unverified sample sizes, accuracy changes, and exact task durations are not reported.

(Käthner et al., 2014, Biol Psychol; abstract)

### 2. Increased subjective fatigue with preserved online performance: Li et al. (2021)

The study recruited 12 healthy participants who completed one training session and three MI cursor-control sessions with different rest conditions. Each formal session comprised 400 trials divided into two blocks of 200 trials; the three formal sessions were conducted on different days, with condition order arranged using a block design.

| Observation dimension | Main results |
| --- | --- |
| Subjective state | Under some conditions, overall fatigue, mental fatigue, and distress during stress increased, while engagement decreased. |
| Online control | Percent valid correct (PVC) and ITR showed no significant change across the 400 trials. |
| Neural features | Alpha- and beta-band power changed as the task progressed, with a trend toward weakened alpha ERD modulation. |
| Rest comparison | Some EEG measures were affected by the rest condition, but no significant differences between rest conditions were detected in behavioral performance or psychological state. |

PVC is defined in the original paper as the ratio of hit trials to the sum of hit and error trials, excluding aborted trials; ITR calculation additionally considers the completion rate. Therefore, PVC cannot be understood directly as the success rate over all trials.

**Support and limitations:** This study provides direct evidence of a dissociation between subjective fatigue and online performance. The sample was small, and the task involved basic left–right cursor control with real-time feedback and normalization; the absence of a significant decline does not statistically prove that performance was entirely equivalent. The design cannot separately estimate the contributions of motor imagery, screen viewing, and feedback monitoring to fatigue.

(Li et al., 2021, Front Neurosci; Materials and Methods, Discussion, Conclusion, Fig. 1, 3–4)

### 3. Crossover comparison of MI, P300, and non-BCI tasks in children: Keough et al. (2024)

37 typically developing children were enrolled, and 32 completed the protocol (aged 7–16 years). Each participant underwent three conditions—an MI BCI, a visual P300 BCI, and a video-watching control—and subjective fatigue and resting-state EEG alpha power were compared before and after the tasks.

After pooling across conditions, subjective fatigue increased (p < 0.001) and alpha power also increased (p = 0.027); no significant differences in fatigue change were detected among conditions. No correlation was detected between changes in subjective fatigue and alpha power, and BCI performance was not correlated with either fatigue metric.

**Support and limitations:** This finding suggests that task duration and non-BCI activities may also induce fatigue; not all observed changes can be attributed to BCI-specific mechanisms. The participants were typically developing children and do not represent children with cerebral palsy or other motor disorders. The authors reported that some researchers had founder relationships with a children's BCI technology startup, which should be retained in evidence appraisal.

(Keough et al., 2024, J Neuroeng Rehabil; abstract, conflict-of-interest statement)

### 4. Workload comparison of clinical assistive technologies: Pasqualotto et al. (2015)

12 participants with severe motor impairment (11 with ALS and 1 with Duchenne muscular dystrophy) used a visual P300 BCI and an eye-tracking interface to perform a copying task and rated workload after the experimental session.

| Composite NASA-TLX workload | Median (0–100) |
| --- | ---: |
| Visual P300 BCI | 49.75 |
| Eye tracking | 33.53 |

The paper reported that the difference was statistically significant (p = 0.003). A higher composite score indicates greater overall workload experienced and is not equivalent to a separate fatigue rating.

**Support and limitations:** The study provides evidence from a direct comparison of actual interfaces in the target user population, but input mechanisms, task efficiency, and user experience across devices may all influence ratings. It cannot be inferred from this that all BCIs are more fatiguing than eye-gaze control, nor can the findings be extrapolated to users who have lost effective eye control. In this round, only the methods and results paragraphs in the journal index were verified.

(Pasqualotto et al., 2015, Neurorehabil Neural Repair; main text of the journal index)

### 5. Differences in fatigue between calibration and communication phases: Klee et al. (2026)

23 healthy adults successfully operated two communication BCIs—rapid serial visual presentation (RSVP) and a single-character presentation matrix (SCP-matrix)—in a single experiment. Each interface included calibration and three online copying tasks.

The study reported that subjective mental fatigue, effort, boredom, and sleepiness increased during the experiment and showed more pronounced increases during the calibration phase than during the copying phase; autonomic indicators were consistent with some subjective results. EEG features also differed between the two interfaces. In the SCP-matrix condition, on average 1.5 more correct characters were entered per copying phase than in the RSVP condition.

**Support and limitations:** The study suggests that the calibration procedure is a distinct object of evaluation for usage burden; however, it was a single exploratory study in healthy adults and cannot prove higher long-term retention for a given interface. The difference in correct character counts also cannot be attributed solely to fatigue.

(Klee et al., 2026, J Neural Eng; PubMed abstract, published 2026-04-30)

### 6. Benefits, burden, and discontinuation in home use among people with ALS: Wolpaw et al. (2018)

The study examined home use of an EEG communication BCI among people with advanced ALS. Of 42 participants who consented, 39 met eligibility criteria, 37 underwent BCI capability assessment, and 28 were able to use the system; ultimately, 14 completed training and entered independent home use.

| Long-term use metric | Result in the original paper |
| --- | --- |
| Actual study use span for the 14 home users | 2–17 months; mean 9 ± 5 months |
| Mean operating duration per day of use | 1.3 ± 0.6 h |
| Proportion of available days with actual use | mean 26% ± 8% |
| Home copying accuracy | mean 73% ± 11% |
| Comparison of copying accuracy between the first 4 and last 4 independent-use sessions | p = 0.44 |
| Number of users retaining the device among 8 still using it at study end | 7/8 |

The ± values in the table are standard deviations from the original paper. The study also reported that users and caregivers generally considered benefits to outweigh burdens, and burden ratings did not change significantly during follow-up. Infrequent use and discontinuation had multiple causes, including disease, visual limitations, changes in interest, and caregiver support conditions.

**Support and limitations:** The study provides evidence from actual home use, but the composite burden questionnaire is not a mental fatigue scale; the fatigue incidence rate cannot be calculated from the 26% proportion of available days used, nor can all discontinuation be attributed to fatigue. Home users were a group selected for capability and training, and all were male. Independent use means no researcher needs to be present, not that device setup requires no caregiver at all.

(Wolpaw et al., 2018, Neurology; Methods, Results, Fig. 2–3, Discussion)

### 7. Long-term iBCI communication and state-related performance: Card et al. (2026)

The study reported long-term independent use of an iBCI for attempted speech and cursor control by one ALS participant, which was usable for personal communication and computer operation. In the speech decoding results, the authors analyzed the relationship between fatigue-related states and decoding performance and explicitly listed fatigue among multiple contributing factors.

**Support and limitations:** The presence of state-related performance variation during long-term real-world use is not inconsistent with overall function being maintained. The authors noted that user fatigue was not systematically assessed; in this round, neither the full original text nor verifiable numerical values from the Extended Data figure were obtained, so fatigue effect sizes are not reported, nor is the study's observation span interpreted as uninterrupted control time. Single-person observations cannot establish population risk or causal relationships.

(Card et al., 2026, Nat Med; journal index Results, Discussion, Extended Data Fig. 4 legend; published online 2026-06-15)

## Current Best-Supported Answer

1. **Cognitive load and task-induced fatigue may alter BCI-related neural signals and online performance, but their effects are condition-dependent.** Studies manipulating P300 workload and repeated-use studies support links among load, fatigue, and some signal changes; online MI experiments, however, show that control performance may be maintained while fatigue increases. (Käthner et al., 2014, Biol Psychol; Li et al., 2021, Front Neurosci)
2. **Decoding accuracy alone cannot be used to judge whether a user is fatigued.** Subjective fatigue, neurophysiological indicators, and online control performance can dissociate, and current evidence does not support using a single alpha-power metric as a cross-task, cross-population fatigue criterion. (Li et al., 2021, Front Neurosci; Keough et al., 2024, J Neuroeng Rehabil)
3. **Burden arises not only from the formal control task but also from calibration and the specific interface.** Comparisons of workload between a visual P300 BCI and eye-gaze assistive technology, and between calibration and copying tasks in communication BCIs, provide a basis for optimizing the entire interaction process, but cannot directly determine a universally optimal paradigm. (Pasqualotto et al., 2015, Neurorehabil Neural Repair; Klee et al., 2026, J Neural Eng)
4. **The specific benefits of rest, feedback, and adaptation require task-specific validation.** Different rest conditions can affect EEG features, but existing MI experiments did not detect behavioral benefits; whether adaptive processing independently mitigates fatigue still requires appropriate controls. Current evidence is insufficient to establish a uniform maximum usage duration or rest schedule. (Li et al., 2021, Front Neurosci)
5. **Long-term continued use is jointly determined by functional benefit, operational burden, and real-world conditions.** Home-use studies show that devices can maintain useful performance for months, but this does not prove that users are not fatigued; nor can low frequency of use and discontinuation be attributed directly to fatigue. (Wolpaw et al., 2018, Neurology; Card et al., 2026, Nat Med)

## Evidence Quality and Limits of Inference

- **Constructs and measurement:** Subjective workload, effort, sleepiness, fatigue, physiological changes, and task performance measure different aspects. Fatigue-related EEG features lack a unified decision threshold verified in this node.
- **Causal identification:** Additional load via dichotic listening can be experimentally manipulated, but fatigue developing over time may still be confounded by learning, boredom, attention, and recording conditions. Associations and reasons for discontinuation in home use are not equivalent to causal effects of fatigue.
- **Negative results:** Failure to detect performance declines or rest effects does not prove that the two conditions are entirely equivalent; sample size, statistical power, task sensitivity, and possible compensation should be considered.
- **Populations and modalities:** Healthy adults, typically developing children, and people with severe motor impairment differ in baseline fatigue and task demands; EEG and iBCI studies cannot be compared directly as a unified fatigue ranking.
- **Long-term extrapolation:** A single-session experiment cannot determine long-term risk of abandonment; available days, actual days of use, and active task duration in long-term studies are also not equivalent. Selection, attrition, and caregiver support may limit the representativeness of results.
- **Source coverage:** This node is a targeted search, not a systematic review. Some publisher pages could not be opened directly; statements are based on abstracts, journal index sections, or accessible full texts actually obtained, and statistical details not obtained are not filled in.

## Open Questions

The following questions cannot yet be adequately answered by the evidence verified for this node; this does not imply that no research exists in the relevant field:

- After controlling for disease severity, task difficulty, sleep state, device configuration, and training level, what is the independent contribution of mental fatigue to long-term frequency of use and risk of discontinuation?
- How can fatigue-monitoring indicators for day-to-day use be validated so that they distinguish mental fatigue, sleepiness, recording drift, and cognitive effort?
- While preserving user autonomy and functional performance, what are the effects of reducing calibration, scheduling rest, changing feedback, and adaptive assistance on long-term use in target populations?
- Across different BCI modalities and real-world usage scenarios, does the relationship between subjective load and functional benefit change with skill learning, disease progression, and usage needs?

## Related Nodes

- "How Do Humans and Decoders Adapt Together?": Discusses skill learning, decoder updating, and signal drift, to avoid attributing day-to-day performance changes directly to fatigue.
- "How Does [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Shared Control|Shared Control]] Preserve User Autonomy?": Discusses the degree of assistance, workload, control authority, and user preferences.
- "How Are Decoding Errors Transmitted to the Effector?": Discusses neural feature changes, command errors, and online feedback compensation.
- "How Does Closed-Loop Latency Affect Control Performance?": Discusses time constraints on feedback correction and control dynamics.

The above nodes have been delivered in previous tasks and are currently cited as plain text.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (NASA, undated, NASA-TLX) | National Aeronautics and Space Administration. NASA Task Load Index (TLX). | NASA Human Systems Integration Division official page. | [NASA official description](https://www.nasa.gov/human-systems-integration-division/nasa-task-load-index-tlx/) | Official measurement tool description | Verified the official index's description of subjective workload and six-dimension scoring; not a fatigue diagnostic criterion. |
| (Käthner et al., 2014, Biol Psychol) | Käthner I, Wriessnegger SC, Müller-Putz GR, Kübler A, Halder S. 2014. Effects of mental workload and fatigue on the P300, alpha and theta band power during operation of an ERP (P300) brain-computer interface. | Biological Psychology, 102:118–129. | [DOI](https://doi.org/10.1016/j.biopsycho.2014.07.014) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25088378/) | Original human experiment | Verified bibliographic details and full abstract; supports load manipulation and repeated-use-related changes; full text not obtained. |
| (Li et al., 2021, Front Neurosci) | Li S, Duan J, Sun Y, Sheng X, Zhu X, Meng J. 2021. Exploring Fatigue Effects on Performance Variation of Intensive Brain–Computer Interface Practice. | Frontiers in Neuroscience, 15:773790. | [DOI](https://doi.org/10.3389/fnins.2021.773790) · [journal full text](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2021.773790/full) | Original human online MI BCI experiment | Verified the journal full-text abstract, experimental methods, discussion, and conclusions; supports the dissociation between subjective fatigue and control performance and the negative results of the rest comparison. |
| (Keough et al., 2024, J Neuroeng Rehabil) | Keough JRG, Irvine B, Kelly D, Wrightson J, Comaduran Marquez D, Kinney-Lang E, Kirton A. 2024. Fatigue in children using motor imagery and P300 brain-computer interfaces. | Journal of NeuroEngineering and Rehabilitation, 21:61. | [DOI](https://doi.org/10.1186/s12984-024-01349-2) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/38658998/) | Original human crossover study | Verified bibliographic details, abstract, figure legends, and conflict-of-interest statement; supports the non-BCI control, the lack of correlation between subjective and objective measures, and the boundary of typically developing children. |
| (Pasqualotto et al., 2015, Neurorehabil Neural Repair) | Pasqualotto E, Matuz T, Federici S, Ruf CA, Bartl M, Olivetti M, Birbaumer N, Halder S. 2015. Usability and [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Workload\|Workload]] of Access Technology for People With Severe Motor Impairment: A Comparison of Brain-Computer Interfacing and Eye Tracking. | Neurorehabilitation and Neural Repair, 29(10). | [DOI](https://doi.org/10.1177/1545968315575611) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25753951/) | Original human comparison study in severe motor impairment | Verified bibliographic details and the methods and NASA-TLX results paragraphs in the journal index; direct page access was restricted, and the complete full text was not obtained. |
| (Klee et al., 2026, J Neural Eng) | Klee D, Memmott T, Oken BS. 2026. Measures of fatigue and performance are related to user interface and task in a communication BCI. | Journal of Neural Engineering, 23(2), 2026-04-30. | [DOI](https://doi.org/10.1088/1741-2552/ae60d2) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41990822/) | Original human exploratory study | Verified bibliographic details and structured abstract; supports the difference in burden between calibration and copying; single-session experiment in healthy adults. |
| (Myrden & Chau, 2015, Front Hum Neurosci) | Myrden A, Chau T. 2015. Effects of user mental state on EEG-BCI performance. | Frontiers in Human Neuroscience, 9:308. | [DOI](https://doi.org/10.3389/fnhum.2015.00308) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4451337/) | Original human EEG BCI study | Verified journal bibliographic details and the PMC abstract and introduction; supports the multivariable association of psychological states, but does not prove a causal benefit of moderate fatigue. |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR, Bedlack RS, Reda DJ, et al. 2018. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis. | Neurology, 91(3):e258–e267. | [DOI](https://doi.org/10.1212/WNL.0000000000005812) · [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/) | Original long-term home-use study | Verified Methods, Results, Discussion, and the legends for Fig. 2–3; supports data on use and composite burden, but does not provide the independent effect of mental fatigue on discontinuation. |
| (Card et al., 2026, Nat Med) | Card NS, Singer-Clark T, Peracha H, et al. 2026. Long-term independent use of an intracortical brain–computer interface for speech and cursor control. | Nature Medicine, 32:2504–2510; published online 2026-06-15. | [DOI](https://doi.org/10.1038/s41591-026-04414-6) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42297978/) | Original human long-term iBCI use study | Verified bibliographic details, the publisher index main text, and the description of fatigue in the Extended Data Fig. 4 legend; direct access to the full text was restricted, the authors did not systematically assess fatigue, and unverified effect sizes are not reported. |
