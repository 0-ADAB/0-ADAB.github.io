---
publish: true
type: concept
title: Workload
description: The interrelationships among task demands, resource allocation, subjective effort, and behavioral performance in human factors engineering and cognitive neuroscience, with emphasis on mental workload, NASA-TLX, physiological proxy measures, and the interpretive boundaries of passive BCIs.
aliases:
- Workload
- Mental workload
- Cognitive workload
- Mental workload
- Cognitive workload
review_status: needs_review
agent: GPT-6.2
---

# Workload

> **One-sentence definition:** Workload is the multidimensional burden shaped jointly by task demands, available capacity, and resource allocation when a person performs a specific task; mental workload focuses on the resources required by cognitive and perceptual activity and the related experience, and cannot be determined independently by task difficulty, error rate, or a single neural index (Wickens, 2008, Hum. Factors; NASA, accessed 2026, TLX).

## Quick Understanding

For the same BCI spelling task, a first-time user may need to continuously search for targets, remember the rules, and repeatedly confirm feedback; a skilled user may complete the same number of selections with less mental effort. The task itself has not changed, yet the actual burden may differ. Conversely, when users invest more effort to maintain high accuracy, behavioral outcomes may appear unchanged, and one cannot therefore assert that workload has not increased.

BCIs can both reduce task burden—for example, by reducing complex hand operations—and introduce new burdens such as calibration, sustained attention, error correction, and waiting for feedback. Passive BCIs attempt to estimate load-related states from EEG or other observations, providing information for evaluating interfaces and studying adaptive interaction. Whether burden is truly reduced requires considering user experience, the effort invested in completing the task, and actual task performance together, rather than looking only at a classifier's load label (Brouwer et al., 2012, J. Neural Eng.; Hogervorst et al., 2014, Front. Neurosci.).

## Conceptual Definition and Boundaries

This node adopts workload in the human factors engineering context and does not discuss computer CPU load, mechanical rated loads, or managerial definitions of labor hours. Workload can encompass mental, physical, and time-pressure aspects; in BCI, mental/cognitive workload is the primary subject maintained here, without excluding physical burden and experiences of frustration.

| Concept | What it concerns | Not to be conflated with |
| --- | --- | --- |
| Task demand | The information, actions, time pressure, and rules the task requires processing | Objective demand is not equal to the load experienced by the individual. |
| Mental workload | The cognitive resources, effort, and burden involved in completing the task | Not a single reading of working memory capacity. |
| Mental effort | The effort invested to maintain or improve task performance | High effort is not necessarily accompanied by low performance. |
| Working memory load | The demand to temporarily maintain and manipulate information | One source of mental workload. |
| Cognitive load | Broadly, the burden of cognitive processing; specialized theories also exist in instructional research | Do not automatically apply specialized classifications from educational psychology to all BCI tasks. |
| Attention | Processing priority and task selection | Focused attention does not guarantee low load. |
| [[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal\|Arousal]] and vigilance | Readiness for responding and sustained monitoring capacity | Drowsiness and low vigilance can coexist with or dissociate from high load. |
| Stress, fatigue | Emotional, physiological, or long-term functional states | Interact with load but are not the same construct. |
| Behavioral performance | External outcomes such as accuracy, time, and task success | Not the load itself. |

Basis: (Wickens, 2008, Hum. Factors; NASA, accessed 2026, TLX; Hogervorst et al., 2014, Front. Neurosci.).

The statistical object of load can be the task state over the current few seconds, or the overall experience after completing an entire task. When using the label "high load", one must clarify whether it represents an experimental condition, a subjective report, a behavioral outcome, or a model output. This node maintains its conceptual and measurability boundaries; the complete administration procedure of NASA-TLX, EEG load classifiers, and human–computer interface design belong to separate method or system nodes.

## Core Principles and Key Properties

### Task demands, available resources, and compensation

Workload cannot simply be reduced to how difficult the external task is. The same task demands interacting with different skills, experience, health status, familiarity with the interface, and available attentional resources lead to different performance and effort. One person can temporarily maintain accuracy by investing more resources; another may change strategy, reduce speed, or abandon certain secondary tasks.

The following conceptual relations can be used to organize the variables, rather than assuming a unified physiological load equation:

$$
W=F(D,C,E,Z),\qquad P=G(D,C,E,Z).
$$

$D$ is task demand, $C$ is available capacity and resources, $E$ is invested effort, $Z$ is environmental and individual state, $W$ denotes load under the selected definition, and $P$ is behavioral outcome. The functions $F,G$ have no presupposed form, and the variables may be multidimensional vectors. This is an illustration of the separation between the workload construct and performance, not a general formula that can be fitted directly or used for clinical prediction.

For example, under fixed task conditions, accuracy can remain stable while effort rises; obvious response-time lengthening, errors, or omissions may appear only after the compensable range is exceeded. When the task becomes harder, participants may also reduce actual effort because they give up. Therefore there is no rule that necessarily holds across the whole task range that "the higher the difficulty, the larger all EEG load features" (Wickens, 2008, Hum. Factors; Hogervorst et al., 2014, Front. Neurosci.).

### Multiple resource theory and dual-task interference

Multiple resource theory emphasizes that task interference depends not only on total demand but also on whether the types of resources used by the tasks overlap. Wickens' four-dimensional model typically organizes resources along dimensions such as processing stage, sensory modality, representational code, and visual channel.

| Dimension | Conceptual example | Significance for BCI |
| --- | --- | --- |
| Processing stage | Perceptual/cognitive processing and response execution | Identifying targets and executing confirmation may compete for different or partially overlapping resources. |
| Sensory modality | Visual and auditory input | Different modalities may alleviate some competition but may still share central decision resources. |
| Representational code | Spatial and verbal information | Two tasks requiring continuous spatial localization may show specific interference. |
| Visual channel | Focused detail information and peripheral spatial information | Interface display layout can change visual search burden. |

This framework explains why two tasks that are each easy may be difficult to perform simultaneously. Wickens (2008, Hum. Factors) summarizes the predictive value of multiple-task models for some interference phenomena and also makes clear that their explanation of mental workload is incomplete, especially applicable to cases where dual-task overload leads to performance decline. It does not prove that all cognitive resources can be divided into four independent, fixed-capacity physiological containers.

Assuming the primary task performed alone has accuracy $A_{\rm single}$, and when performed simultaneously with another task has accuracy $A_{\rm dual}$, one can define a descriptive dual-task cost:

$$
DTC_A=100\frac{A_{\rm single}-A_{\rm dual}}{A_{\rm single}}\%.
$$

Here it is assumed that accuracy is expressed on the same scale and $A_{\rm single}>0$. If the metric is reaction time, the direction of the difference usually needs to be reversed so that lengthening corresponds to a positive cost. This expression is only a clearly specified mathematical comparison convention; dual-task cost also depends on task priority, baseline, and speed–accuracy trade-offs, and is not an absolute unit of workload.

### Subjective workload: NASA-TLX

The NASA Task Load Index (NASA-TLX) is a multidimensional subjective load assessment tool for task situations. NASA's official page lists six subscales (NASA, accessed 2026, TLX):

| Dimension | What is rated | Explanation |
| --- | --- | --- |
| Mental Demand | Requirements such as thinking, remembering, searching, and deciding | Cannot be inferred solely from the number of task steps. |
| Physical Demand | Physical effort required for operating and bodily activity | Especially for people with motor impairments, individual capacity must be distinguished. |
| Temporal Demand | Pace and time pressure | Not equivalent to the physical duration of the task. |
| Performance | The user's evaluation of their task-completion performance | Must be coded correctly according to the anchors of the scale used; not objective accuracy. |
| Effort | The mental and physical exertion required to achieve performance | Can be dissociated from demand and performance. |
| Frustration | Experiences such as frustration, annoyance, and stress | Not an independent emotional diagnostic tool. |

The classic weighted total score is the weighted mean of the six dimension ratings. Let $r_i$ be the dimension rating with the load direction unified, and $w_i$ the corresponding non-negative weight; then:

$$
TLX=\frac{\sum_{i=1}^{6}w_i r_i}{\sum_{i=1}^{6}w_i}.
$$

Under the traditional pairwise-comparison weighting, the six dimensions yield 15 pairwise comparisons and the weights sum to 15; the unweighted Raw TLX can take the arithmetic mean of the six ratings (Hart, 2006, Proc. HFES). Hart's retrospective notes that comparisons of sensitivity between the two scoring methods have no consistent winner, so one cannot assume that measurement properties remain unchanged when weighting is omitted. On the common 0–100 scale, both total scores also range from 0 to 100. The above is the mathematical representation of this scoring method; the items, scale direction, weights, and administration timing of different versions must be preserved, and in particular the endpoints of the performance subscale must be checked to avoid incorrectly coding good performance as high load.

The same total score may arise from different combinations of dimensions. For example, a BCI with high time pressure and low physical burden, and a BCI with low time pressure but high effort and frustration, can have the same total score. If the research aim is to identify the sources of load, the six subscales and actual task behavior have more explanatory value than a single total score. Scores have no universal medical threshold and are not physical quantities; one should not interpret a score of 60 as 1.5 times the physiological burden of 40.

### Objective behavioral measures and the speed–accuracy trade-off

| Metric | Comparison it can support | Main limitations |
| --- | --- | --- |
| Accuracy and error types | Quality of target selection and execution for specified targets | Class imbalance, task difficulty, and strategy can all influence it. |
| Reaction time/selection time | Speed of task completion and processing latency | Motor ability, system wait time, and device response can be confounded. |
| Omissions and timeouts | Uncompleted responses in continuous tasks | May arise from attention, drowsiness, device failure, or task comprehension. |
| Secondary-task performance | Residual capacity after the primary task occupies resources | The secondary task itself alters the load of the original task. |
| Actual completion amount | Functional tasks successfully executed within a given time | Does not indicate the effort users invested to achieve the result. |
| Number of error corrections and interaction steps | External cost of error recovery | Automatic error correction may change the user's monitoring burden. |

For accuracy and speed, the direction of change in both should be reported. Adding confirmation steps to a system may reduce error rates while increasing time and cognitive cost; removing confirmation may increase speed while causing more erroneous operations. Load evaluation cannot conclude from improvement in a single metric alone.

### Neural and peripheral physiological proxy measures

EEG is an observation of neural electrical activity, not a direct meter of mental workload. Different load conditions often involve multiple processes such as working memory, attention, decision-making, emotion, and motor preparation, leading to changes in spectral and event-related activity.

| Metric | Relationship of interest in research | Needs independent control |
| --- | --- | --- |
| Frontal theta power | Associated with increased load in certain cognitive tasks | Task type, control demands, drowsiness, and referencing method. |
| Alpha power | Can vary with attentional and working-memory processing conditions | Brain region, eyes open/closed, visual input, and aperiodic background. |
| Beta power | Statistically associated with load conditions in some tasks | EMG, movement, and sensorimotor activity. |
| ERP/P300 | Condition differences related to stimulus processing and resource allocation | Target probability, stimulus timing, repetition, and attention. |
| Pupil and blinks | Related to effort, visual processing, arousal, etc. | Illumination, fixation, and visual events. |
| ECG, heart rate variability, electrodermal activity, and respiration | Peripheral regulation and arousal-related changes | Emotion, movement, posture, and breathing conditions. |

Basis: (Brouwer et al., 2012, J. Neural Eng.; Hogervorst et al., 2014, Front. Neurosci.; Chikhi et al., 2022, Psychophysiology).

Band power can be obtained by integrating the corresponding one-sided power spectral density:

$$
P_B=\int_{f_1}^{f_2}S_{xx}^{(1)}(f)\,df.
$$

If the signal unit is µV and the PSD unit is µV²/Hz, then $P_B$ has units of µV². Power ratios, baseline changes, and log power must all have their definitions stated. A dimensionless ratio such as $P_\theta/P_\alpha$ cannot serve as a unified workload scale simply because of its simple form. Band effects aggregated across studies also do not mean that load can be reliably predicted in any single time window of any subject.

### Load manipulation, construct validity, and labels

The n-back task manipulates memory-updating demands by requiring judgments of the relationship between the current stimulus and the stimulus $n$ positions earlier. Experimental conditions such as 0-back, 1-back, and 2-back can form a relative difficulty gradient, but $n$ is an integer in the task rule, not a dimension of actual mental load. Participants may adopt different strategies, and performance and subjective effort will also differ.

If a classifier is trained on the highest and lowest n-back conditions, its target is first of all to identify condition labels. Formally this can be expressed as $P(Y_{\rm condition}\mid X_{\rm EEG})$; this does not automatically equal a measurement of latent mental workload $W$. To support broader interpretation, one needs to test the model's relationship with other tasks, subjective ratings, and independent behavioral changes, and rule out confounds such as the number of stimuli, response probability, and muscle activity.

For continuous state estimation, the length of the observation window is also part of the target definition. Average-load classification in a two-minute window cannot directly speak to millisecond-scale load changes. Shortening the window may increase response speed but reduce statistical precision; over-long smoothing conceals state transitions. This is a fundamental trade-off between statistical estimation and real-time interaction, not a single universal recommendation for the best window.

### Multimodal fusion and independent information

Multiple sensors can provide complementary information, but may also share the same confounding factors. For example, pupil, electrodermal activity, and EEG can all change with task difficulty, but may simultaneously reflect arousal or emotion. Only when the observations, target, and evaluation conditions are clearly specified can the contribution of an added sensor be determined.

For a fixed joint distribution, the additional information about label $Y$ provided by a new observation $Z$ is the conditional mutual information $I(Y;Z\mid X)$. If the new signal only repeats the relevant information in the existing observation, the theoretical gain may be small; even with additional overall information, adding features under limited training samples may increase estimation variance. For the relevant mathematical foundations, see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Information Entropy and Mutual Information|Information Entropy and Mutual Information]]" and "Bias–Variance Trade-off".

Hogervorst et al. (2014, Front. Neurosci.) provide a direct negative result: although fusion of different modalities had numerically higher values in some comparisons, it achieved no significant improvement over the best single modality. Thus more sensors does not equal more accurate load estimation.

## Relation to Brain–Computer Interfaces

| Direction | Role of workload | Should be evaluated independently |
| --- | --- | --- |
| Active communication BCI | Burden of user search, selection, confirmation, and error correction | Actual communication speed, success rate, subjective experience. |
| Passive BCI | Estimating task-related states from neural observations | Construct validity, cross-task generalization, false alarms, and latency. |
| Adaptive automation | Studying prompts, interfaces, or assistance allocation based on estimates | Whether adaptation improves independent task outcomes, rather than only changing model labels. |
| Rehabilitation BCI | Cognitive and physical requirements of motor attempt and feedback tasks | Engagement, fatigue, immediate control, and long-term functional outcomes. |
| Dual tasks and real-world environments | Resources needed to monitor the environment while controlling the BCI | Primary/secondary task performance, environmental interference, and safety. |

In closed-loop systems, once the interface changes task difficulty according to load estimates, it in turn changes the subsequent input distribution and user effort. If evaluation is performed offline only at fixed difficulty, it cannot directly prove that user performance after adaptation improves. Accurate prediction, effective control strategies, and genuine user benefit belong to different levels of evidence.

## Key Studies and Evidence

### Controlled-task experiments on EEG load estimation

Brouwer et al. (2012, J. Neural Eng.) manipulated load with a visual letter n-back task and compared ERPs, band power, and fused classification. In simulated online estimation distinguishing the highest and lowest load conditions, model accuracy with 2-minute data was 80%–90%; with 2.5 seconds (one letter) of data, the fused model's classification performance was significantly above chance in 32 of 35 participants. The study reports an advantage of fusion in short windows, but overall model differences were small. The 2.5-second result represents the number of people reaching statistical significance, not a 32/35 classification accuracy, and cannot replace independent real-deployment validation (publisher abstract verified).

### Multimodal analysis of the same experiment and negative results

Hogervorst et al. (2014, Front. Neurosci.) analyzed 14 of the original 35 participants with complete data (aged 23–40) from the same experiment, using 0-, 1-, and 2-back tasks. The main-text results report:

| Metric | 0-back | 1-back | 2-back |
| --- | --- | --- | --- |
| Proportion correct | 0.96 | 0.94 | 0.90 |
| Reaction time (ms) | 560 | 616 | 730 |
| RSME subjective effort rating | 31 | 39 | 55 |

In a simulated online analysis distinguishing high and low conditions, the fusion of 2-minute EEG and eye-related features reached about 91%, while EEG alone reached about 86%, a difference that did not reach statistical significance. The best single ERP variable (Pz, elastic net) is reported in the main-text discussion with 88% accuracy; different variable combinations must not be mixed as the same model. This study also reports RSME as a 0–150 subjective effort scale; the above scores must not be treated as NASA-TLX.

This study and the 2012 paper share the original experiment and are not two completely independent participant samples. The study controlled visual input and the number of key presses, but real-world environments, across-day stability, and other tasks still require validation. Sources are the paper's Materials and methods, Results, Conclusion and discussion, and footnote 2.

### Cross-study quantification of EEG bands

Chikhi et al. (2022, Psychophysiology) included 24 studies and 723 participants and computed 45 effect sizes. Below we use the standardized high–low load differences from the publisher's main-text discussion:

| Band | Effect size g | 95% confidence interval |
| --- | --- | --- |
| theta (4–8 Hz) | 0.68 | 0.41 to 0.95 |
| alpha (8–12 Hz) | −0.25 | −0.45 to −0.04 |
| beta (12–30 Hz) | 0.50 | 0.21 to 0.79 |

$g$ is a cross-study standardized difference, dimensionless, and is not a power percentage or classification accuracy. The theta analysis shows marked heterogeneity (main text 3.3.1: $I^2=64.3\%$). The PubMed abstract gives the upper bound of the alpha interval as positive 0.04, whereas the publisher's main-text discussion gives negative 0.04; this node preserves that source discrepancy and adopts the main-text version in the table, but does not draw strong conclusions about the significance of the alpha effect on this basis. The review provides evidence for population effects across the included cognitive tasks and does not represent clinical populations, all tasks, or individual real-time measurement validity.

## Applicable Limitations and Uncertainties

- Load is a multidimensional, context-dependent construct; task demand, effort, and actual performance cannot be substituted for one another.
- Experimental difficulty conditions, subjective scales, and physiological prediction models answer different questions.
- EEG spectral features are mutually confounded with attention, arousal, eye movements, EMG, and aperiodic activity; there is no unified EEG load threshold supported by the above studies.
- Subjective ratings must retain task timing, scale version, endpoint direction, and subscales, and should not be used to infer a unique mechanism from the total score.
- Binary classification of high versus low load cannot prove that a continuous load scale has been calibrated; short-window and cross-task estimation must be validated separately.
- Improvements from modality fusion should use matched data splits, statistical tests, and independent evaluation; shared experimental data do not count as independent replication.
- Load estimation in passive BCIs cannot replace safety controls, professional clinical assessment, or a comprehensive judgment of the user's work capacity.

## Related Nodes

Attention and selective attention: resource selection and task control; arousal and vigilance: basic readiness and sustained monitoring; bias–variance trade-off: short-window estimation and multi-feature models; covariate shift and concept drift: cross-task and cross-session transfer. The formal independent node paths for NASA-TLX, n-back, and passive BCI are pending verification.

## References

| Citation in text | Authors/institution, year, and title | Journal/publication information | DOI/permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| NASA, accessed 2026, TLX | NASA. NASA Task Load Index (TLX) | Official webpage of the Human Systems Integration Division; accessed 2026-12-08 | https://www.nasa.gov/human-systems-integration-division/nasa-task-load-index-tlx/ | Official tool documentation; webpage verified | Six dimensions and weighted average; the page notes its historical reference nature and does not represent a new version specification. |
| Wickens, 2008, Hum. Factors | Wickens CD. Multiple resources and mental workload | 50(3):449–455 | https://doi.org/10.1518/001872008X288394 | Theoretical review; abstract verified | Multiple resource model, dual-task interference; provides only a partial explanation of workload. |
| Brouwer et al., 2012, J. Neural Eng. | Brouwer AM, Hogervorst MA, van Erp JBF, Heffelaar T, Zimmerman PH, Oostenveld R. Estimating workload using EEG spectral power and ERPs in the n-back task | 9(4):045008 | https://doi.org/10.1088/1741-2560/9/4/045008 | Original human study; publisher abstract verified | 35 participants, highest and lowest load conditions, 2-minute and 2.5-second estimation; simulated online. |
| Hogervorst et al., 2014, Front. Neurosci. | Hogervorst MA, Brouwer AM, van Erp JBF. Combining and comparing EEG, peripheral physiology and eye-related measures for the assessment of mental workload | 8:322 | https://doi.org/10.3389/fnins.2014.00322 | Original human study; main-text methods, results, and discussion verified | 14 participants with complete data; shares the original experiment with the 2012 study; fusion shows no significant advantage. |
| Chikhi et al., 2022, Psychophysiology | Chikhi S, Matton N, Blanchet S. EEG power spectral measures of cognitive workload: A meta-analysis | 59(6):e14009 | https://doi.org/10.1111/psyp.14009 | Meta-analysis; main text sections 3.2, 3.3.1, and discussion excerpts verified | 24 studies, 723 participants; theta heterogeneity, discrepancy between the abstract and main text in the alpha confidence interval statement. |
| Hart, 2006, Proc. HFES | Hart SG. NASA-Task Load Index (NASA-TLX); 20 Years Later | Proc. Hum. Factors Ergon. Soc. Annu. Meet. 50(9):904–908 | https://doi.org/10.1177/154193120605000909 | Methodological review; publication information and search excerpts of the NASA-hosted original text verified | Differences between Raw TLX and the weighted version; sensitivity comparisons across studies. |
