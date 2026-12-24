---
publish: true
type: question
title: "How Do Users and Decoders Co-Adapt?"
description: "Synthesizes the interaction among user skill learning, changes in neural activity, and decoder parameter updates in closed-loop brain–computer interfaces, explaining the evidence on co-adaptation, its time scales, mapping stability, and the inference boundaries of long-term automatic calibration."
aliases:
  - "How do users and decoders co-adapt in BCIs?"
  - "Human–machine co-adaptation in brain–computer interfaces"
review_status: needs_review
agent: GPT-6.2
---

# How Do Users and Decoders Co-Adapt?

> **Core question:** As users receive sensory feedback and learn to control a device through a brain–computer interface (BCI), how do their control strategies and neural activity change, and how does the decoder use closed-loop data to adjust its parameters? How do the two adaptive processes influence each other, and under what conditions can they improve control performance, promote skill retention, or compensate for signal drift?

## Why Does It Matter?

A BCI does not merely translate fixed neural signals into actions. After receiving feedback, users can change their control strategies, and the decoder can also update its mapping from new data. At the same time, electrode recording conditions and the statistical properties of neural signals may change. A decoder obtained from an initial calibration therefore does not necessarily remain applicable over the long term. (Merel et al., 2015, PLoS Comput Biol; Jarosiewicz et al., 2015, Sci Transl Med)

However, frequently changing the control mapping may also cause already acquired control skills to lose their original correspondence. Animal experiments found that a stable decoding mapping supports skill consolidation; human electrocorticography studies indicate that retaining and appropriately updating the decoder across days can support both long-term learning and control stability. (Ganguly & Carmena, 2009, PLoS Biol; Silversmith et al., 2021, Nat Biotechnol)

Thus, the key question is not whether the decoder should always be updated, but how user learning and machine updating can be coordinated, and how to determine which process accounts for an observed change in performance.

## Scope and Operational Definitions

### Objects of Discussion

This node discusses motor and sensorimotor-rhythm BCIs that provide real-time feedback and allow user learning. The main evidence comes from cursor control with intracortical BCI (iBCI), electrocorticography (ECoG) motor control, and scalp electroencephalography (EEG) motor-imagery classification tasks.

EEG classification tasks provide direct human evidence of co-adaptation, but their classification accuracy is not equivalent to trajectory accuracy or degrees of freedom in continuous motor control. Animal experiments are used to understand neural population changes and skill formation, not to directly replace clinical human evidence.

It does not elaborate on the complete implementation of specific machine-learning algorithms, shared-control authority, error-correction mechanisms of speech language models, or clinical efficacy in neurorehabilitation.

### Distinguishing Different Forms of Adaptation

| Concept | Operational meaning adopted in this node | Matters to be distinguished |
| --- | --- | --- |
| User adaptation | The user adjusts mental strategies, neural modulation, or motor-control rules because of feedback, practice, or system changes | A single feedback correction does not necessarily imply long-term skill formation; signal drift also does not necessarily come from learning. |
| Decoder adaptation | Changing decoding parameters, classification boundaries, or related preprocessing mappings according to newly observed data | A fixed decoder producing outputs that change over time is not equivalent to decoding parameters being updated. |
| Co-adaptation (co-adaptation / coadaptive learning) | User learning and decoder updating influence each other in a closed loop | The two changes occurring at the same time does not prove a synergistic gain. |
| Closed-loop decoder adaptation (CLDA) | Using data obtained while the user controls online to update the decoding model | It can be performed during training sessions or during later use; implementing CLDA itself does not prove that the user has undergone long-term learning. |
| Self-calibration and stabilization (self-calibration / stabilization) | Automatically adjusting the model or input representation to mitigate nonstationarity in neural recordings and mappings | The main goal may be to maintain existing function rather than establish new control skills. |

The distinctions above are organized according to a joint optimization framework for co-adaptation and actual closed-loop experiments, and are not a new unified terminology standard. (Merel et al., 2015, PLoS Comput Biol; Orsborn et al., 2012, IEEE Trans Neural Syst Rehabil Eng; Jarosiewicz et al., 2015, Sci Transl Med)

### Evaluation Definitions

| Object of evaluation | Observable indicators | Limits of interpretation |
| --- | --- | --- |
| Online performance | Success rate, target acquisition time, successes per unit time, typing speed, or classification-task accuracy | Task performance is the outcome of the entire closed-loop system. |
| User learning | Improvement under a fixed mapping, retention across days, changes in neural activity patterns, changes in control strategy | Neural changes may also be affected by the task and recording conditions. |
| Machine updating | Parameter changes, dependence on initialization, performance after updates stop, cross-day calibration requirements | Parameters approaching stability is not equivalent to the user having reached optimal skill. |
| Co-adaptation effects | Comparison with a fixed decoder or other update strategies; separate tests of learning, retention, and drift resistance | Changes on both sides do not mean that they promote each other. |

These indicators correspond to different evaluation approaches in existing animal cursor, human EEG controlled, and clinical iBCI calibration experiments; they do not constitute a unified co-adaptation scale. (Ganguly & Carmena, 2009, PLoS Biol; Abu-Rmileh et al., 2019, Front Hum Neurosci; Jarosiewicz et al., 2015, Sci Transl Med)

## Existing Knowledge and Main Interpretations

### 1. Users and Decoders Form a Mutually Influencing Learning Loop

The control chain of a BCI can be summarized as:

User intention and control strategy → neural activity → neural features → decoder → movement of the controlled object → sensory feedback → subsequent user control.

In co-adaptive systems, online neural features, task goals, action outcomes, or inferred movement intentions may also enter the decoder update process. Changes in the user affect the training data available to the decoder, and updates to the decoder change the control relationship that the user faces next. (Merel et al., 2015, PLoS Comput Biol)

Here, user intention and its relationship to neural coding are objects described in research models; this does not mean that researchers can directly obtain the true intention at every moment.

Merel et al. described co-adaptation as joint optimization of a user encoding model and decoder parameters. In their model, the user encoding model describes the relationship between movement intention and neural activity, while the decoder estimates movement variables from observed neural activity. The authors used mean squared error as the objective and introduced constraints on neural-activity statistics and user learning to study the theoretical performance of encoding–decoding pairs.

An important counterexample to this theory is that, if one could preselect a globally optimal fixed decoder satisfying the model constraints and the user could achieve the corresponding optimal learning, co-adaptation could not exceed the optimal performance of this ideal combination. This is not a proof that real BCI update algorithms are ineffective; in real systems, user goals, learning capacity, signal distributions, and optimal parameters are usually not completely known. Validation in the paper also includes human-in-the-loop simulation experiments, rather than direct clinical validation of an implanted BCI. (Merel et al., 2015, PLoS Comput Biol; Results, Eq. 14)

### 2. Users Can Adjust Control Strategies and Can Also Form Relatively Persistent Skills

Human iBCI studies show that users change their neural control mode according to cursor dynamics. For example, a larger velocity gain was accompanied by weaker neural modulation, and stronger velocity smoothing by a stronger velocity-suppression control component. This result supports adaptation of user control strategies to decoding dynamics, but it is not equivalent to proven cross-day skill consolidation. (Willett et al., 2017, J Neural Eng)

On a longer time scale, Ganguly and Carmena observed in macaque experiments with stable neural recordings and a fixed decoder that improvement in control skill was accompanied by stabilization of neural population activity patterns. Changing the mapping or the neural units participating in control could temporarily disrupt proficient control, suggesting that the acquired control relationship has some specificity. (Ganguly & Carmena, 2009, PLoS Biol)

Therefore, even without updating decoding parameters, users may improve performance through practice. Immediate feedback correction, control-strategy adaptation, and persistent skill learning need to be distinguished; not every change in neural modulation can be interpreted as proven long-term neural plasticity.

### 3. Decoder Updating Depends on Task Labels, Intention Estimates, and Newly Observed Data

Different co-adaptation studies use different update information:

| Update method | Information source and examples | Main conditions or limitations |
| --- | --- | --- |
| Supervised updating | Using cued movement categories or known task goals to update the EEG classifier or motor decoder | Cued labels are not necessarily completely consistent with actual intention. |
| Intention inference based on closed-loop tasks | Estimating the intended movement from the user's current control task, then updating the model | The estimate depends on task structure and assumptions about movement intention. |
| Unsupervised statistical adaptation | Tracking changes in feature statistics when real-time true class labels are unavailable | Statistical changes may come from learning, recording drift, or other state changes. |
| Retrospective goal inference | Using an already selected goal or movement trajectory to infer the user's previous intention and recalibrate the motor decoder | Errors in goal inference may affect update quality; long-term performance needs to be tested. |

Vidaurre et al. used supervised followed by unsupervised EEG co-calibration; Jarosiewicz et al. used actual target selections on a virtual keyboard for retrospective calibration; Wilson et al. further used a hidden Markov model for probabilistic goal inference. These are different concrete implementations, and not every system uses all of them. (Vidaurre et al., 2011, Neural Comput; Jarosiewicz et al., 2015, Sci Transl Med; Wilson et al., 2026, Nat Biomed Eng)

### 4. Update Speed and Data Time Scales Affect Co-Adaptation

The SmoothBatch method proposed by Orsborn et al. uses exponentially weighted sliding statistics to update decoding parameters on a time scale of about 1–2 min and achieved rapid initial performance improvement in non-human primate cursor-control experiments. (Orsborn et al., 2012, IEEE Trans Neural Syst Rehabil Eng)

Abu-Rmileh et al., in four-day EEG training, retrained the classifier with data from the two most recent blocks after each training block. Compared with the group that kept a fixed classifier after the first day, the updating group showed a more pronounced average performance improvement. (Abu-Rmileh et al., 2019, Front Hum Neurosci)

The two studies differ in what they update, signal modality, and task. The decoding command generation cycle, the parameter update time scale, and the skill-learning time scale are different concepts; the number of minutes in one study cannot be taken as a general optimal update frequency.

On a longer time scale, Silversmith et al. found that a cross-day adaptation approach that carried decoder weights forward supported consolidation of human ECoG control skill, whereas daily reinitialization produced more unstable relearning. This suggests that machine updating can be compatible with continuity of the mapping. (Silversmith et al., 2021, Nat Biotechnol)

### 5. Co-Adaptation and Stable Mapping Are Not Mutually Exclusive

The advantage of a fixed decoder lies in maintaining a consistent control relationship, but it may fail to compensate for changes in the recorded signals. Updating the decoder can reduce this mismatch, but it may also alter a control relationship with which the user is already familiar.

Orsborn et al. found in non-human primate research that, while decoder adaptation was used to compensate for recording changes, skill retention and learning-related reductions in interference with natural movement networks could still occur. The human ECoG study of Silversmith et al. observed skill consolidation when parameters were retained across days and adaptation continued. (Orsborn et al., 2014, Neuron; Silversmith et al., 2021, Nat Biotechnol)

These results support distinguishing training from scratch, updates that inherit an existing model, and stabilization that preserves an effective control mapping as far as possible. They cannot prove that any incremental update method promotes learning, nor are they sufficient to determine the optimal freezing time or learning rate across devices.

### 6. Nonstationarity Compensation Is Not the Same as Co-Learning

Changes in neural recordings may be related to learning, or may arise from electrode recording conditions, changes in neural-signal statistics, or user state. Abu-Rmileh et al. discussed that declines in cross-day EEG performance may involve factors such as electrode position, impedance, and physical and mental state; therefore, a decline in classification accuracy or recovery after updating alone cannot determine that the user has changed neural coding. (Abu-Rmileh et al., 2019, Front Hum Neurosci)

Jarosiewicz et al. combined retrospective goal inference, velocity bias correction, and feature-statistics tracking in a human iBCI to reduce interruptions in use and maintain cursor point-and-click ability. A subsequent study by Wilson et al. further compared long-term goal-inference calibration with data-distribution alignment methods and suggested that the latter may accumulate error under the conditions tested. (Jarosiewicz et al., 2015, Sci Transl Med; Wilson et al., 2026, Nat Biomed Eng)

These studies directly support the role of automatic calibration in control stability, but do not attribute all improvement to user neural plasticity. Maintaining function, adapting to a new task, and acquiring a new skill need separate verification.

## Key Studies and Evidence

### 1. Fixed Mapping and Neural Skill Consolidation: Ganguly and Carmena (2009)

The study used stable primary motor cortex neural population recordings and a fixed decoder in two macaques to observe cursor-control learning over up to about 19 days. Proficient control was accompanied by the formation of relatively stable population activity patterns; perturbations to the mapping or the neural population reversibly affected control, and after consolidating one mapping the animals could still learn another.

**Support and limitations:** Shows that user learning itself can support skill formation under a stable mapping; in this experiment a substantially changing decoding mapping hindered the formation of stable patterns. The researchers' estimates of neural representation depend on the task and tuning analyses and should not be understood as directly localizing memory traces, much less as refuting other forms of adaptive decoding.

(Ganguly & Carmena, 2009, PLoS Biol; Results, Discussion, and Fig. S4)

### 2. Rapid Closed-Loop Calibration Coexists with Neural Learning: Orsborn et al. (2012, 2014)

The 2012 study compared four sources of initial decoders in a center-out reaching task in one non-human primate: observed cursor, ipsilateral arm movement, baseline neural activity, and arbitrary weights. A total of 56 experimental condition recordings were made. The abstract reports that after applying SmoothBatch, performance improved from about 0.018 ± 0.133 successes/min to more than 8 successes/min, and the time to reach this performance was 13.1 ± 5.5 min; relatively high performance was maintained after parameter updates stopped. Values and ± notation follow the original abstract and are not interpreted as statistics across independent animals.

The 2014 study further examined adaptation in non-human primates under control conditions with and without simultaneous arm movement. The study improved initial control and compensated for recording changes through decoder updating, while also reporting skill retention and beneficial neural plasticity.

**Support and limitations:** The performance improvement and parameter convergence of the first study suggest co-adaptation, but these two phenomena alone cannot separate the contributions of the user and the algorithm. The second study further provides neural and behavioral evidence that the two types of adaptation can coexist. Animal results cannot be directly translated into the time required for human calibration or clinical training standards.

(Orsborn et al., 2012, IEEE Trans Neural Syst Rehabil Eng; abstract; Orsborn et al., 2014, Neuron; abstract and journal Highlights)

### 3. Human EEG Co-Calibration: Vidaurre et al. (2011) and Faller et al. (2014)

Vidaurre et al. studied a sensorimotor-rhythm BCI in 11 volunteers, starting with a non-individualized classifier and gradually switching to an individualized classifier during feedback. Supervised updating was used initially and unsupervised adaptation later. The abstract reports that six participants achieved good control performance after 3–6 min; some participants who initially had difficulty controlling the system achieved significant control within 60 min. One participant also developed a sensorimotor-rhythm feature usable for control during training.

Faller et al. applied co-calibration to 22 participants with severe motor impairment. The system calibrated automatically from cued motor-imagery and no-control-state data, and was subsequently updated periodically.

| Task stage in Faller et al. | Number of individuals above chance level | Statistical criterion in the original paper |
| --- | --- | --- |
| Cued co-adaptive training (24 min) | 18/22 | Significance criterion of p = 0.01 |
| Self-paced training | 11/20 | Significance criterion of p = 0.01 |

**Support and limitations:** Indicates that rapid co-calibration is feasible in some healthy and motor-impaired users, but not all participants achieved significant control. The denominators differ for the self-paced stage, so the difference in participant counts between the two groups cannot be interpreted as a performance decline under identical conditions. These studies also did not independently quantify synergistic gains from co-learning through an adequate fixed-decoder control.

(Vidaurre et al., 2011, Neural Comput; abstract; Faller et al., 2014, PLoS One; abstract, Methods, Discussion)

### 4. Direct Comparison of Fixed and Adaptive Classifiers: Abu-Rmileh et al. (2019)

The study initially recruited 21 people. After excluding three whose final task accuracy on the first day was not above 70%, the remaining 18 were randomly assigned to a fixed-classifier group and an updating group, 9 each. Both groups underwent four days of motor-imagery EEG game training, with different update strategies starting on the second day.

| Metrics from the second to the fourth day | Fixed-classifier group | Updating group |
| --- | --- | --- |
| Overall accuracy change, mean ± SD | −2.3 ± 5.8 percentage points | +11.3 ± 16.8 percentage points |
| Mean change between adjacent blocks within a day | +0.03 percentage points | +2.5 percentage points |

Between-group comparison of the overall change used a one-sided t test, p = 0.023; the overall improvement in the updating group was p = 0.04, and the overall change in the fixed group was p = 0.136. Mean cross-day performance declined in both groups, and the between-group difference in cross-day change was not significant (p = 0.38).

**Support and limitations:** The study provides a relatively clear comparison of update strategies, but some participants in the updating group still did not improve; those with lower initial performance were excluded, the sample was small, and observation lasted only four days. The results support the update strategy in this experiment, not the general conclusion that all users must continuously update the classifier in order to learn.

(Abu-Rmileh et al., 2019, Front Hum Neurosci; Methods 2.5, Results 3.1–3.2, Discussion, Fig. 2–4)

### 5. Cross-Day Mapping Stability in Humans: Silversmith et al. (2021)

The study used chronic 128-channel ECoG recordings from one participant with paralysis to examine cross-day decoder continuation and skill learning. When weights were inherited across days and closed-loop adaptation was performed, the study reported consolidation of the neural control mapping and control performance without routine daily recalibration; daily reinitialization produced more unstable relearning. The study also reported the feasibility of adding control dimensions on top of an established skill.

**Support and limitations:** This is direct human evidence that mapping continuity and decoder adaptation can be combined. A single participant and a specific ECoG system limit extrapolation; the conclusions cannot be directly generalized to scalp EEG, all intracortical electrodes, or arbitrary tasks.

(Silversmith et al., 2021, Nat Biotechnol; journal abstract)

### 6. Long-Term Automatic Calibration and Error Accumulation: Jarosiewicz et al. (2015) and Wilson et al. (2026)

Jarosiewicz et al. calibrated a velocity decoder in a human iBCI virtual keyboard using retrospective target inference (RTI). Four participants with tetraplegia compared two classes of decoders: across 19 experimental sessions, the RTI decoder averaged 12.0 correct characters/min and the standard-calibration decoder averaged 11.4 correct characters/min. The study also combined RTI with bias correction and feature-statistics updating, supporting self-paced use lasting from several hours to several days.

Wilson et al. further used a hidden Markov model to estimate the user's movement goal and retrain the decoder. The authors reported that the method outperformed the compared data-distribution alignment methods in two months of closed-loop simulation and in about one month (28 days) of closed-loop testing with one human iBCI user. The study also analyzed long-term calibration error using offline recordings covering five years; five years of offline data are not equivalent to five years of continuous online use.

**Support and limitations:** The two studies mainly verified automatic machine adaptation and functional maintenance under recording changes. They cannot independently prove that users formed new neural control skills, nor can they guarantee that long-term home use without structured task constraints would have the same stability.

(Jarosiewicz et al., 2015, Sci Transl Med; abstract and PMC-indexed Results; Wilson et al., 2026, Nat Biomed Eng; abstract and journal-indexed main text)

## Current Best-Supported Answers

1. **Co-adaptation is a closed-loop process in which user learning and decoder updating influence each other, not merely an adaptive algorithm.** When users change their neural control strategies, they generate new training data; when the machine changes the control mapping, it affects subsequent learning. But observing simultaneous changes on both sides is not sufficient to confirm a synergistic gain. (Merel et al., 2015, PLoS Comput Biol)
2. **Users can form skills with a fixed decoder, and can also form skills during appropriate decoder updating.** The two lines of evidence come from stable-mapping animal experiments, adaptive-decoding animal experiments, and cross-day human ECoG studies, respectively. (Ganguly & Carmena, 2009, PLoS Biol; Orsborn et al., 2014, Neuron; Silversmith et al., 2021, Nat Biotechnol)
3. **Co-calibration can improve initial control and short-term training performance in some systems, but is not universally effective.** Human EEG controlled results support benefits of specific update strategies while also showing non-responders, cross-day decline, and sample-selection limitations. (Vidaurre et al., 2011, Neural Comput; Faller et al., 2014, PLoS One; Abu-Rmileh et al., 2019, Front Hum Neurosci)
4. **Adaptation processes need to distinguish learning from drift compensation.** Using online task data to infer intention and update the model can reduce calibration interruptions, but restored control does not necessarily mean that the user has undergone lasting neural plasticity. (Jarosiewicz et al., 2015, Sci Transl Med; Wilson et al., 2026, Nat Biomed Eng)
5. **Existing evidence is insufficient to determine an optimal update speed, freezing conditions, or co-adaptation gains that generalize to all BCIs.** The theoretical counterexample of an optimal fixed decoder and the cross-day mapping-stability experiments both indicate that increasing the number of updates is not inherently a performance guarantee. Evaluation should distinguish initial acquisition, long-term retention, drift resistance, and user learning. (Merel et al., 2015, PLoS Comput Biol; Silversmith et al., 2021, Nat Biotechnol)

## Evidence Quality and Inference Boundaries

- **Co-adaptation and synergistic gain:** Overall system performance improvement, parameter updating, and changes in neural activity are different observables. Appropriate controls and retention tests are needed to further separate the contributions of user and machine; bidirectional change itself does not prove that co-adaptation is superior to learning by one side alone.
- **Causal interpretation:** Changes in EEG features may arise from mental strategies, recording state, or other nonstationary factors; changes in neural population statistics also do not directly mean that a specific synaptic mechanism has been proven.
- **Tasks and modalities:** Motor-imagery classification, continuous cursor control, and ECoG motor control use different evaluation metrics; accuracy, number of successes, or typing speed cannot directly establish cross-system rankings.
- **Samples and independence:** Animal experiments, single-person implant studies, and short-term EEG experiments with small numbers of participants all have extrapolation limits; repeated training blocks or trials cannot be treated as independent participants.
- **Model assumptions:** The theoretical optimality conclusions of joint optimization depend on conditions such as the objective function, neural-coding constraints, and the ability of users to achieve optimal learning. They do not guarantee convergence of practical update algorithms, nor do they negate the value of adaptation in nonstationary systems.
- **Long-term validation:** Actual online-use duration, study span, and offline historical data span need to be distinguished. Maintaining device performance is not the same as proven long-term clinical functional benefit.
- **Source coverage:** This round was a targeted search rather than a systematic review. Direct access to some publisher, PubMed, and PMC pages was restricted; the verification scope is stated item by item in the references, and experimental details not obtained are not filled in.

## Open Questions

The following questions cannot yet be answered by the evidence verified in this node; their presence does not mean that no related research exists in the field:

- How can the contributions of user strategy learning, recording drift, and machine updating be estimated separately in real human BCIs, and how can their interactions be tested?
- How can the relationship between update magnitude and frequency and long-term skill retention be evaluated across populations, signal modalities, and tasks?
- When errors occur in intention inference, over what time scales does continuous automatic calibration accumulate error, and under what conditions can stable control be restored?
- With initial control level and use task matched, how do the long-term performance and training burden of a fixed decoder, periodic updating, and continuous updating differ?

## Related Nodes

- _How Does Closed-Loop Latency Affect Control Performance?_: Discusses feedback latency and adjustment of user control strategies.
- _How Do Decoding Errors Propagate to Actuators?_: Discusses signal changes, decoding bias, and user error correction.
- _What Are the Bottlenecks in Continuous Multi-Degree-of-Freedom Control?_: Discusses neural activity structure, user learning, and multidimensional control capability.

All of the above nodes have been delivered in earlier tasks, so plain-text citations are used for now.

## References

| Main-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Merel et al., 2015, PLoS Comput Biol) | Merel J, Pianto DM, Cunningham JP, Paninski L. 2015. Encoder-Decoder Optimization for Brain-Computer Interfaces. | PLOS Computational Biology, 11(6):e1004288. | [DOI](https://doi.org/10.1371/journal.pcbi.1004288) · [Journal full text](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1004288) | Theoretical research, computation, and human-in-the-loop simulation | Verified journal abstract, joint optimization framework in Results, and text around Eq. 14; the theoretical optimality conclusions have explicit model conditions and are not clinical validation. |
| (Ganguly & Carmena, 2009, PLoS Biol) | Ganguly K, Carmena JM. 2009. Emergence of a Stable Cortical Map for [[TBF-BS/EN/05_Applications and Translation/Neuroengineering/Neuroprosthetic Control\|Neuroprosthetic Control]]. | PLOS Biology, 7(7):e1000153. | [DOI](https://doi.org/10.1371/journal.pbio.1000153) · [Journal full text](https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1000153) | Original animal BCI study | Verified abstract, Results, Discussion, and text corresponding to Fig. S4; supports skills and consolidation of neural activity patterns under a fixed mapping. |
| (Willett et al., 2017, J Neural Eng) | Willett FR, Pandarinath C, Jarosiewicz B, et al. 2017. Feedback control policies employed by people using intracortical brain-computer interfaces. | Journal of Neural Engineering, 14(1):016001. | [DOI](https://doi.org/10.1088/1741-2560/14/1/016001) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27900953/) | Original human iBCI study | Verified PubMed-indexed abstract; supports variation of control strategies with gain and smoothing; does not directly test cross-day co-learning. |
| (Orsborn et al., 2012, IEEE Trans Neural Syst Rehabil Eng) | Orsborn AL, Dangi S, Moorman HG, Carmena JM. 2012. Closed-loop decoder adaptation on intermediate time-scales facilitates rapid BMI performance improvements independent of decoder initialization conditions. | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 20(4):468–477. | [DOI](https://doi.org/10.1109/TNSRE.2012.2185066) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/22772374/) | Original animal BCI study | Verified PubMed bibliographic information and abstract; supports the update time scale of SmoothBatch and initial performance improvement in a single animal. |
| (Orsborn et al., 2014, Neuron) | Orsborn AL, Moorman HG, Overduin SA, Shanechi MM, Dimitrov DF, Carmena JM. 2014. Closed-loop decoder adaptation shapes neural plasticity for skillful neuroprosthetic control. | Neuron, 82(6):1380–1393. | [DOI](https://doi.org/10.1016/j.neuron.2014.04.048) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/24945777/) | Original animal BCI study | Verified complete PubMed-indexed abstract and journal Highlights; direct full-text access was restricted, so specific sample sizes and parameters are not added. |
| (Vidaurre et al., 2011, Neural Comput) | Vidaurre C, Sannelli C, Müller KR, Blankertz B. 2011. Machine-learning-based coadaptive calibration for brain-computer interfaces. | Neural Computation, 23(3):791–816; published online in 2010. | [DOI](https://doi.org/10.1162/NECO_a_00089) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/21162666/) | Original human EEG BCI study | Verified PubMed bibliographic information and abstract; supports co-calibration in supervised and unsupervised stages and rapid control acquisition by some users. |
| (Faller et al., 2014, PLoS One) | Faller J, Scherer R, Costa U, Opisso E, Medina J, Müller-Putz GR. 2014. A Co-Adaptive Brain-Computer Interface for End Users with Severe Motor Impairment. | PLOS ONE, 9(7):e101168. | [DOI](https://doi.org/10.1371/journal.pone.0101168) · [Journal full text](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0101168) | Original human EEG BCI study | Verified abstract and accessible paragraphs of Methods and Discussion; supports co-calibration and self-paced tasks in users with severe motor impairment; note the different denominators across stages. |
| (Abu-Rmileh et al., 2019, Front Hum Neurosci) | Abu-Rmileh A, Zakkay E, Shmuelof L, Shriki O. 2019. [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Calibration, Generalization and Adaptation/Co-adaptive Training\|Co-adaptive Training]] Improves Efficacy of a Multi-Day EEG-Based [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] BCI Training. | Frontiers in Human Neuroscience, 13:362. | [DOI](https://doi.org/10.3389/fnhum.2019.00362) · [Journal full text](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2019.00362/full) | Original human EEG BCI controlled study | Verified full-text Methods 2.5, Results 3.1–3.2, and Discussion; supports the four-day controlled results while retaining the exclusion criteria, one-sided test, and nonsignificant cross-day difference. |
| (Silversmith et al., 2021, Nat Biotechnol) | Silversmith DB, Abiri R, Hardy NF, Natraj N, Tu-Chan A, Chang EF, Ganguly K. 2021. Plug-and-play control of a brain–computer interface through neural map stabilization. | Nature Biotechnology, 39:326–335; published online 2020-09-07, cited as 2021 per the formal volume/issue. | [DOI](https://doi.org/10.1038/s41587-020-0662-5) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/32895549/) | Original human ECoG BCI study | Verified journal and PubMed indexed abstracts and bibliographic information; supports cross-day model continuation and skill consolidation; did not obtain the complete full text. |
| (Jarosiewicz et al., 2015, Sci Transl Med) | Jarosiewicz B, et al. 2015. Virtual typing by people with tetraplegia using a self-calibrating intracortical brain-computer interface. | Science Translational Medicine, 7(313):313ra179. | [DOI](https://doi.org/10.1126/scitranslmed.aac7328) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4765319/) | Original human iBCI study | Verified PubMed abstract and relevant PMC-indexed Results paragraphs; direct PMC page access was restricted; supports RTI and automatic stabilization; does not directly verify synergistic effects of co-learning. |
| (Wilson et al., 2026, Nat Biomed Eng) | Wilson GH, Stein EA, Kamdar F, et al. 2026. Long-term unsupervised recalibration of cursor-based intracortical brain–computer interfaces using a hidden Markov model. | Nature Biomedical Engineering, 10:1466–1484; published online 2025-12-08, formal issue July 2026. | [DOI](https://doi.org/10.1038/s41551-025-01536-z) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41361599/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375652/) | Original human iBCI study, simulation, and offline analysis | Verified journal and PubMed indexed abstracts, the 28-day online results in the journal-indexed main text, and bibliographic information; direct page access was restricted; explicitly distinguishes simulation, online, and five-year historical data. |
