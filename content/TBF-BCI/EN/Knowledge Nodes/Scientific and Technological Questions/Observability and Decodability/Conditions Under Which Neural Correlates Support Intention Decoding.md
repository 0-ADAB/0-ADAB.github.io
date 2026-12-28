---
publish: true
title: Under What Conditions Do Neural Correlates Support Intention Decoding?
description: Organizing the statistical association, independent prediction, functional specificity, and voluntary-control evidence between neural activity and intention; explaining the requirements for intention labels, timing conditions, confound control, and generalization validation; and distinguishing intention decoding from causal-mechanism explanation.
created: 2026-12-19T06:26:15.740Z
---

# Under What Conditions Do Neural Correlates Support Intention Decoding?

> **Core question:** When recordable neural activity is statistically associated with a task, choice, or action, what experimental and evaluative evidence is needed to predict an individual's currently held or about-to-be-formed intention with a clearly operationalized definition, and to distinguish target-intention information from stimuli, action execution, peripheral activity, and other related processes?

## Why It Matters

A brain–computer interface (BCI) produces control or communication output by recording neural activity and estimating a target variable. However, neural activity being correlated with a task condition does not mean that the activity specifically reflects the user's intention; successfully predicting a task label is likewise not equivalent to explaining the neural mechanism of intention formation. Methodological research on multivariate decoding explicitly distinguishes the goal of prediction from the goal of neural functional interpretation (Hebart & Baker, 2018, NeuroImage).

For example, neural population activity in the human posterior parietal cortex can be used to decode the imagined movement goals, trajectories, and movement types of a paralyzed person, showing that goal-related information does not require the corresponding limb to actually complete the movement (Aflalo et al., 2015, Science). On the other hand, real-time EEG studies have found that after movement-preparation-related signals are detected, participants may still cancel the imminent action (Schultze-Kraft et al., 2016, PNAS).

Therefore, three research goals need to be clearly distinguished:

- **Engineering prediction:** Can neural recordings predict a specified intention label or control variable?
- **Functional attribution:** Does the information used for prediction correspond to the target intention rather than to other factors that co-vary with it?
- **Mechanistic explanation:** Does the recorded activity participate in the formation, maintenance, or execution of intention, and what is its causal role?

These goals have different evidence requirements. An intention prediction of practical value need not presuppose a full causal mechanism; but one cannot claim on the basis of prediction success alone that the neural mechanism determining intention has been identified.

## Scope and Operational Definitions

### Subjects of Discussion

This node focuses on voluntary task selection, movement goals, action preparation, motor imagery, and attempted speech in human BCI and cognitive neuroscience research. Evidence involves scalp electroencephalography (EEG), magnetoencephalography (MEG), functional magnetic resonance imaging (fMRI), and intracortical neural electrical recordings.

"Intention" does not mean exactly the same thing in different studies. This node does not offer a unified theoretical definition of intention in the sense of consciousness, free will, or general psychology, nor does it discuss the feasibility of recovering private thoughts from arbitrary brain activity. It evaluates only target variables that are explicitly defined in an experiment and for which appropriate references can be obtained.

### Intention, Task Labels, and Overt Behavior

The following are operational distinctions adopted in this node, not a unified psychological classification system.

| Object of study | Operational meaning in the experiment | Possible reference | Main inference limitation |
| --- | --- | --- | --- |
| Task choice | Choosing which task to perform from a limited set of options | Subsequent task report and execution result | An instruction and a genuine choice are not necessarily the same |
| Movement goal | The position, object, or control outcome one intends to reach | Chosen goal, task confirmation | A goal differs from the specific movement trajectory |
| Motor preparation | Neural processes before action execution related to the upcoming movement | Preparation period, delay task, subsequent action | Not equivalent to a subjective decision already formed |
| Motor imagery | Imagining movement under specified conditions | Experimental instruction, participant confirmation | Imagery is not the same as actually attempting movement |
| Attempted movement / speech | Attempting to produce movement or speech output, even when normal output is limited | Predefined task, participant confirmation, and obtainable behavioral reference | Not equivalent to inner thoughts one did not attempt to express |
| Overt behavior | Movement, speech, or choice action that has already occurred | Movement trajectory, EMG, keypress, speech | Can serve as an intention reference only under specific assumptions |

These distinctions can be seen in studies of covert task selection, motor imagery in paralysis, motor preparation, and attempted speech (Haynes et al., 2007, Curr Biol; Aflalo et al., 2015, Science; Schultze-Kraft et al., 2016, PNAS; Willett et al., 2023, Nature).

**Key point:** An experimental label is an observed or prescribed variable used by the researcher for evaluation and cannot automatically be treated as an error-free measure of the true psychological intention. Even in trials with unambiguous instructions, there may be cases of not performing the task, differences in task understanding, changes of intention, or erroneous responses. When an experimental instruction is used as a label, the conclusion corresponds first of all to the distinction between the instructed task conditions.

### The Meaning of Neural Correlates

A neural correlate here refers to a statistical relationship between some neural activity, neural-signal feature, or population activity pattern and a specified intention reference; it is not limited to a Pearson correlation coefficient, nor does it specifically denote functional connectivity between brain regions.

One can distinguish:

| Type of evidence | Question it can support | What it cannot prove on its own |
| --- | --- | --- |
| Task-related activity differences | Whether activity differs statistically across label conditions | Whether individual trials can be reliably predicted |
| Independent decoding | Whether information that predicts the label exists in data not used for model fitting | Whether the information is functionally specific to the target intention |
| Functional specificity | Whether, under appropriate controls, prediction still corresponds to the target process | Whether the neural activity is a necessary or sufficient cause of intention formation |
| Volitional control | Whether the user can actively produce the desired output through a prescribed strategy | Whether the complete causal mechanism of the neural activity has been explained |
| Causal role | Whether manipulating a specific neural process changes the target function | Whether all intentions arise from that process |

These evidence types are not a formal evidence hierarchy, nor do they require all engineering applications to complete the same mechanistic studies. The distinction between prediction and explanation can be found in Hebart & Baker (2018, NeuroImage); evidence on actual control and movement cancellation can be found in Aflalo et al. (2015, Science) and Schultze-Kraft et al. (2016, PNAS).

### Prediction Timing and Evaluation Conditions

It is necessary to state whether the system predicts an already-existing task state, an imminent behavior, a future goal choice, or the timing of voluntarily initiated control. Classification after an action is not the same capability as prediction before the action.

If one claims to decode intention in advance, one must specify:

- The available time range of the neural data and the moment at which the output is produced.
- The moment of the reference event used, for example instruction onset, EMG onset, movement onset, or self-report.
- Whether filtering, feature extraction, and the model use data from after the output moment.
- Whether periods with no action, cancelled actions, or other conditions that should not trigger output are included.

For predefined discrete intention labels, one can report accuracy, confusion matrices, and per-class recall; for self-triggered control, one must additionally report false triggers, missed detections, and lead time. For continuous movement variables, one should choose trajectory error, correlation, or task-completion metrics according to the target definition. Out-of-sample cross-validation error and model-selection bias should also be evaluated separately (Varoquaux et al., 2017, NeuroImage; Schultze-Kraft et al., 2016, PNAS).

## Established Understanding and Main Interpretations

### 1. The association of neural activity with target variables can provide predictive information

Multivariate decoding uses multiple neural observation features jointly to predict a target variable. A usable decoder need not require that a single neuron or brain region respond to only one intention, nor that each intention correspond to a completely separate activity region.

One needs to distinguish:

- Encoding analysis: studying how neural activity changes given a task or behavioral variable.
- Decoding analysis: using neural observations to predict a specified task or behavioral variable.

In probabilistic notation these can be written as $p(X\mid Y)$ and $p(Y\mid X)$, respectively, where $X$ is the neural observation or its features within a specified time range and $Y$ is a predefined task or intention reference. This notation is used to illustrate the two directions of conditional probability and does not claim that all encoding and decoding models explicitly estimate probability distributions.

Under a given statistical model, the two satisfy the Bayesian relation:

$$
p(Y=y\mid X=x)=
\frac{p(X=x\mid Y=y)p(Y=y)}{p(X=x)}
$$

For continuous $X$, the probability terms involving $X$ are understood as the corresponding probability densities. The expression requires a nonzero denominator and that the terms come from the same target joint distribution.

Therefore, neural activity associations under specific conditions can provide a basis for prediction, but the prior distribution of target labels, the measurement conditions, and the association structure in new data still affect actual prediction. This is the mathematical meaning of the conditional-probability relation, not experimental proof of the neural mechanism of intention. The distinct goals of encoding, prediction, and neural functional interpretation are discussed in Hebart & Baker (2018, NeuroImage).

### 2. Intention information can be obtained before an action occurs or without a corresponding actual action

Covert task-selection studies separate the maintenance period of a self-chosen task from the actual execution period and found that prefrontal activity patterns before execution contain information about which task will be performed (Haynes et al., 2007, Curr Biol).

Human intracortical recordings show that in tetraplegic participants the posterior parietal cortex still contains neural population information that can be used to decode imagined movement goals, trajectories, and types (Aflalo et al., 2015, Science).

These two types of experiment provide evidence from temporal separation and from conditions of restricted actual movement, respectively, supporting the view that neural information need not depend on a completed target action. But they do not exclude all task-related sensory information, other cognitive processes, or residual peripheral activity, nor do they establish a general ability to recognize arbitrary spontaneous intentions.

### 3. Predicting future behavior is not the same as reading an already-determined intention

The readiness potential (RP) is a slow negative EEG change observable before spontaneous actions. Traditional interpretation links it to motor preparation, but different views have been proposed about what process its early component corresponds to.

Schurger et al. (2012, PNAS) proposed a leaky stochastic accumulator model, showing that in tasks where the action time is not explicitly specified, the action-onset-locked average readiness potential may partly reflect spontaneous fluctuations approaching a threshold, rather than a determined motor decision already present from the start of the average waveform.

Travers et al. (2020, NeuroImage), by template-matching readiness-potential-like events in background EEG, found that events resembling the readiness potential in only one temporal or spatial dimension may be false positives; their results did not support the purely stochastic generation explanation they tested.

The disagreement between these studies mainly concerns the generation and interpretation of the readiness potential and cannot be simply reduced to an opposition of "the readiness potential is useful" versus "the readiness potential is useless." Experiments showing that an action can still be cancelled after premovement signals are detected in real time further indicate that activity with behavioral predictive information does not necessarily correspond to an unchangeable decision (Schultze-Kraft et al., 2016, PNAS).

### 4. Genuine brain-source signals may also reflect non-target processes

Task conditions may simultaneously change visual cues, attention, eye movements, sensory input, motor preparation, action execution, and feedback. Even if a signal is confirmed to have a brain-source component, this does not mean it corresponds to the intention the researcher wishes to identify.

For example, in visual working-memory studies, using only eye position can yield results similar to the original MEG decoding. An independent functional-localization task provided different training conditions, allowing researchers to re-evaluate the functional interpretation of the original result (Mostert et al., 2018, eNeuro).

Therefore, validating intention decoding generally requires designing controls for the target process, rather than merely confirming that the neural signal originates in the brain. If external cues are already sufficient to determine the correct class, one should clarify whether the model is predicting the cue condition or has obtained additional information related to the actual choice.

The above methodological boundaries do not mean that all instructed BCI tasks are invalid; instructed training can be used to establish a user's ability to modulate signals voluntarily, but this ability cannot be called recognition of arbitrary spontaneous intentions without further evaluation.

### 5. Predictive capability and causal mechanism have different evidence requirements

Engineering systems can produce useful control output from stable statistical associations without first determining the causal role of each recorded neuron with respect to the target intention. Human motor-imagery and attempted-speech BCIs provide examples of such usability (Aflalo et al., 2015, Science; Willett et al., 2023, Nature).

Conversely, to prove that a neural process participates in generating intention, activity differences or decoding accuracy alone are insufficient. Additional mechanistic evidence is needed, and necessity, sufficiency, and indirect network effects must be distinguished according to the study design. This node has not systematically examined neural-stimulation or lesion studies, and therefore draws no conclusion about the causal necessity or sufficiency of specific brain regions.

## Key Studies and Evidence

### 1. Covert task selection: decoding a self-chosen goal before actual execution

**Study source:** Haynes et al., 2007, Curr Biol.

- Participants and task: A human experiment in which participants chose one of two tasks themselves, maintained the choice during a delay period of varying length, and then executed and reported the task they had prepared.
- Method: Predicting the task choice maintained during the delay period from prefrontal activity patterns.
- Results: Activity in medial and lateral prefrontal regions contained information distinguishing the two tasks, with medial prefrontal decoding being the most robust. The distribution of information during the execution period differed from that during the preparation period.
- Scope of support: Within a specified task set, a self-chosen goal not yet actually executed can have decodable brain-activity-related information.
- Applicability boundaries: The choice was limited to two experimental tasks, and the reference came from subsequent execution and report. The result does not prove that researchers can identify arbitrary intentions from an open set, nor that prefrontal activity determines the final choice.

Verification scope: The formal PubMed abstract and bibliographic identity; the full-text sample size, scanning parameters, per-region accuracy, and statistical tests were not fully verified, so corresponding numbers are not cited (Haynes et al., 2007, Curr Biol).

### 2. Motor imagery in paralysis: actual limb movement is not a necessary prerequisite for decoding

**Study source:** Aflalo et al., 2015, Science.

The researchers implanted microelectrode arrays in the posterior parietal cortex (PPC) of a tetraplegic participant and recorded neural population activity. The study reported that the goals, trajectories, and types of imagined movements could be decoded from this activity; the obtainable excerpt of the original text also stated that these signals could be used to control a robotic limb or a computer cursor.

**Scope of support:** When the target limb cannot execute movement normally, neural activity can still provide predictive information about goals and movement and support the feasibility of controlling specific external devices.

**Applicability boundaries:** This is an implant study in a single participant, and motor imagery was an explicit experimental task, not equivalent to arbitrary unexpressed intention. Paralysis alone does not guarantee that all residual muscle activity is absent; this node has not fully verified peripheral-monitoring details, decoding results, and long-term calibration settings across paradigms.

Verification scope: The CaltechAUTHORS institutional formal abstract, publication identity, and DOI; searchable text excerpts from the PMC author manuscript. Revisiting the full-text page was restricted (Aflalo et al., 2015, Science).

### 3. Competing interpretations of the readiness potential: average premovement activity cannot directly define the moment of decision

#### Stochastic accumulator interpretation

**Study source:** Schurger et al., 2012, PNAS.

The study modeled experiments in which no explicit action-time cue was given and participants were asked to initiate an action themselves after an unspecified delay, using a leaky stochastic accumulator model. The authors argue that under weak action-drive conditions, the time of threshold crossing can be significantly influenced by spontaneous neural fluctuations; when time-locked to action onset, these fluctuations can form an average slowly rising activity.

The researchers also tested a model prediction in a second EEG experiment: trials with faster reactions to a temporally unpredictable interrupt signal showed a slow negative potential change before the interrupt.

**Scope of support:** In this spontaneous-action timing paradigm, the average readiness potential has an interpretation different from "continuous preparation after an explicit decision." Its shape alone cannot determine the moment subjective intention began.

**Verification scope:** The institutional formal abstract and searchable original-text excerpts from PNAS and PMC; not all model parameters and data-fitting details were fully verified (Schurger et al., 2012, PNAS).

#### Limits on a purely stochastic interpretation

**Study source:** Travers et al., 2020, NeuroImage.

Using the measured average readiness potential as a template, the researchers searched for morphologically similar events in background EEG and compared temporal and spatial match features and the presence or absence of spontaneous-action permission. The results showed that many similar-looking events matched in only one dimension; simulated data with the $1/f$ noise characteristic common to EEG could also produce similar false detections.

The authors found no widespread occurrence of events genuinely matching the readiness potential at times other than before spontaneous actions, and concluded that the results did not support the purely stochastic generation explanation they tested.

**Scope of support:** Finding segments in background activity that resemble the readiness potential in shape is not sufficient to prove they share the same physiological mechanism.

**Applicability boundaries:** The study used a specific dataset and template-identification method and constrains the corresponding model expectations; it does not prove that all stochastic accumulator mechanisms are refuted, nor does it confirm that the onset of the readiness potential is the moment of conscious decision.

Verification scope: The formal PubMed abstract; the formal volume year is 2020 (published online in 2019) (Travers et al., 2020, NeuroImage).

### 4. Real-time prediction and action cancellation: a predictive signal is not an irrevocable intention

**Study source:** Schultze-Kraft et al., 2016, PNAS.

- Participants: 12 healthy participants, of whom 2 were excluded after initial training because classification performance was near chance level, leaving 10 for subsequent stages.
- Task: Participants decided for themselves when to press a pedal with the right foot during an allowed window and tried to cancel the action when a stop cue appeared.
- Method: A readiness-potential classifier was trained on initial experimental data; in the online phase the output was updated every 10 ms using the preceding 1,200 ms of EEG. Prediction times were recorded when the threshold was crossed, and stop cues were issued on prescribed trials. Simultaneous electromyography (EMG) was used to determine action onset.
- Control: In 40% of trials in the two subsequent stages, only the prediction time was recorded without a stop cue, to observe the relationship between uncued predictions and action times.
- Main results: In this experimental setup, the average readiness potential could appear about 1 s or more before EMG onset; if the stop cue was given more than about 200 ms before EMG onset, participants could usually still cancel the action. Later stop cues could also prevent pedal-press completion but might not prevent the onset of muscle activity.

**Scope of support:** Real-time movement prediction using only past EEG data is feasible in causal temporal order; however, after a preparatory signal is predicted, the subsequent action can still be cancelled.

**Applicability boundaries:**

- About 200 ms is a result for this pedal task and external stop-cue condition, not a uniform irreversibility time for all human intentions.
- Trials with a prediction but no action may include genuine early cancellations or false triggers; the authors discuss this ambiguity explicitly.
- The two participants with low initial performance did not enter subsequent stages, so the later results cannot be directly generalized to all users.
- The stop cue is an intervention in the behavioral process, not a direct intervention in the recorded neural source, so it cannot establish the causal necessity of the readiness potential.

Verification location: PMC full-text Results, Discussion, Experimental Procedures, Figures 2, 4, 5, and classifier methods (Schultze-Kraft et al., 2016, PNAS).

### 5. Eye-movement confounds: successful decoding may not support the intended functional interpretation

**Study source:** Mostert et al., 2018, eNeuro.

A human visual working-memory and imagery experiment used MEG recording and also analyzed fixation position. Twenty-four volunteers entered the MEG experiment; 3 were excluded from the MEG analysis due to data quality, and another 4 had eye-tracking data excluded from the relevant analysis because tracking was unreliable.

The authors found that fixation position changed subtly and systematically with the remembered stimulus, and decoding using only fixation position yielded results similar to the original MEG analysis. This limited the original interpretation about memory representation.

The study then trained the decoder using a separately designed functional-localization task to detect neural activity patterns corresponding to external visual stimulus processing, thereby obtaining functional evidence different from within-task decoding.

**Scope of support:** When the target cognitive variable co-varies with other behavioral variables, even if predictive information exists in the neural recording, independent controls are needed to confirm its functional meaning. Changing training conditions can help test the dependence of the result on a specific confound pathway.

**Applicability boundaries:** The study concerned visual working memory rather than movement intention. It provides a generalizable methodological caution but does not directly quantify eye-movement contributions in motor BCI, nor does it indicate that an independent localization task can detect all target neural representations.

Verification location: PMC full-text Abstract, Materials and Methods (Subjects), Discussion (Mostert et al., 2018, eNeuro).

### 6. Attempted-speech decoding: useful output differs from open-ended thought reading

**Study source:** Willett et al., 2023, Nature.

The study recorded neural firing activity during attempted speech, via intracortical microelectrode arrays, from a participant unable to speak clearly because of amyotrophic lateral sclerosis (ALS), and decoded it into text.

The original abstract reported:

| Evaluation condition | Result |
| --- | ---: |
| 50-word vocabulary | Word error rate 9.1% |
| 125,000-word vocabulary | Word error rate 23.8% |
| Attempted-speech decoding rate | 62 words/min |

The word error rate (WER) is an error metric based on a reference word sequence and has a different basis from single-intent classification accuracy. The table reports the original metrics and does not convert them into accuracy for recognizing all mental intentions.

**Scope of support:** When speech output is limited, neural activity related to attempted speech can provide information of practical communicative value. The target is the speech the participant attempted to express, not all thoughts they did not attempt to express.

**Applicability boundaries:** A single clinical participant, specific implanted recordings, and model conditions; different vocabulary sets change evaluation difficulty. The final text may also be influenced by language constraints in the decoding pipeline. This node has not fully verified language-model ablations, no-attempt conditions, or self-triggered false-trigger data, so it cannot determine the system's intention specificity in all everyday situations.

Verification scope: The formal PubMed abstract, Figure 1 caption, and publication information; revisiting the publisher full-text page was restricted (Willett et al., 2023, Nature).

### 7. Methodological evidence: independent prediction and functional interpretation should be validated separately

**Study sources:** Hebart & Baker, 2018, NeuroImage; Varoquaux et al., 2017, NeuroImage.

The former discusses the distinct goals of prediction, brain-function interpretation, and traditional activation analysis when multivariate decoding is applied in neuroscience, explaining that obtaining predictive information does not automatically yield a neural mechanism explanation.

The latter reviews cross-validation methods in neuroimaging decoding and compares them across different datasets and simulations. It notes that some cross-validation strategies may give unstable performance estimates; nested cross-validation can separate model parameter selection from evaluation, avoiding corresponding circular-analysis bias.

**Scope of support:** Whether a neural correlate has real predictive capability needs independent evaluation; explaining what brain function the predicted variable corresponds to additionally requires experimental controls matched to the research question.

**Applicability boundaries:** Both are methodological works, not direct clinical-efficacy trials of intention decoding; the specific data split should match the intended unit of generalization, and no single cross-validation method should be treated as universally optimal for all BCI data.

Verification scope: The formal PubMed abstracts of both papers; Figure 1 caption of Hebart & Baker and the methodological comparisons reported in the abstract of Varoquaux et al. (Hebart & Baker, 2018, NeuroImage; Varoquaux et al., 2017, NeuroImage).

## Current More Defensible Answers

**Neural correlates can support intention decoding, but the strength of the evidence depends on whether the target intention has a clear operational definition, whether the neural signal can predict the corresponding reference in independent data, whether alternative explanations are adequately controlled, and whether prediction timing and application conditions are consistent with the research claim.**

The existing evidence supports the following:

- Within a limited task set, the maintenance period of self-chosen tasks and motor imagery in paralyzed individuals can both contain decodable information, without requiring the target action to have been completed (Haynes et al., 2007, Curr Biol; Aflalo et al., 2015, Science).
- Premovement neural activity can be used for real-time prediction, but prediction success does not mean the intention is already unchangeable; the average readiness potential itself also has different mechanistic interpretations (Schultze-Kraft et al., 2016, PNAS; Schurger et al., 2012, PNAS; Travers et al., 2020, NeuroImage).
- Decoding success alone cannot establish the functional specificity of the target intention. Task-related eye movements, sensory and other processes require corresponding controls (Mostert et al., 2018, eNeuro; Hebart & Baker, 2018, NeuroImage).
- Specific movement- or speech-related decoding can support actual control and communication, but these results cannot be generalized to arbitrary thought reading or proof of a complete intention-formation mechanism (Aflalo et al., 2015, Science; Willett et al., 2023, Nature).

### Suggested Validation Conditions

The following table is a synthesis of the above studies and methodological evidence, not a newly proposed and already validated unified standard protocol. A specific study should claim only the capabilities for which it has obtained the corresponding evidence.

| Condition | Suggested evaluation method | Understanding it can support |
| --- | --- | --- |
| Target operationalization | Specify target classes, choice range, task periods, and label source | The predicted variable has a reproducible definition |
| Labels correspond to actual choices | Appropriately use subsequent reports, self-chosen goals, behavioral confirmation; explain cases that cannot be directly confirmed | The correspondence between labels and research goals has some basis |
| Independent prediction | Separate fitting, model selection, and final testing; use appropriate baselines and uncertainty estimates | Neural observations contain predictive information in independent tests |
| Functional specificity | Control task cues, sensory conditions, and peripheral activity; compare competing explanations | The result cannot be fully explained by the tested alternative explanations |
| Temporal validity | If claiming advance prediction, use only data available at the prediction moment and report reference timing | There is prospective-prediction evidence within the specified time range |
| Generalization across target conditions | Evaluate unseen trials, sessions, task conditions, or participants according to actual use | Predictive capability generalizes to the corresponding test range |
| Volitional control (as needed) | Test active initiation, maintenance, stopping, and performance when no output is required | There is active-control value in the specified scenario |
| Causal mechanism (as needed) | If a causal neural-mechanism claim is made, obtain appropriate causal-study evidence separately | The causal role of a specific process can be evaluated, not merely correlation |

Basis: Haynes et al. (2007, Curr Biol), Schultze-Kraft et al. (2016, PNAS), Mostert et al. (2018, eNeuro), Hebart & Baker (2018, NeuroImage), and Varoquaux et al. (2017, NeuroImage).

### Constraining Research Conclusions According to Evidence

| Evidence obtained | More appropriate conclusion wording |
| --- | --- |
| Independent classification of cued labels succeeds | The recording contains information distinguishing task conditions under the tested conditions |
| Prediction of self-chosen goals remains after controlling cues | The result supports predictive information related to the specified goal choice |
| Actions predicted using only data available before the action | The result supports action prediction within the specified time window |
| A paralyzed person controls a device using neural recordings | The result supports control feasibility for that participant and system configuration |
| Activity in a brain region merely correlates with choice | The result supports a statistical association and cannot yet determine that brain region's causal role in intention |

The above wording is used to limit extrapolation and does not deny that stronger functional or mechanistic conclusions may be supported after more experimental validation.

## Evidence Quality and Inference Boundaries

### 1. A label is not the underlying intention itself

If participants perform a specified task according to a cue, the cue label may accurately describe the experimental condition but not necessarily the participant's actual subjective state at every moment.

For self-chosen tasks, subsequent reports can provide an important reference, but intention may change during the maintenance period. For participants who cannot produce normal motor or speech output, one must explain how task execution and goal selection are confirmed; an unknown true state cannot be treated as an error-free label.

Haynes et al. (2007, Curr Biol) used subsequent execution and report as the task-choice reference; Aflalo et al. (2015, Science) and Willett et al. (2023, Nature) conducted neural decoding with prescribed motor-imagery and attempted-speech tasks, respectively. Their goals differ, and label validity should be understood in light of each experiment.

### 2. Association, prediction, and causal role cannot substitute for one another

Significant task-related activity differences do not guarantee prediction accuracy in independent samples. Successful independent decoding also does not prove that the activity generating the predictive information is a necessary or sufficient cause of the target function.

For example, a sensory process that co-varies with the target task may also provide predictive information. Only by combining controls targeting the process with the experimental design can the scope of functional interpretation be narrowed (Hebart & Baker, 2018, NeuroImage; Mostert et al., 2018, eNeuro).

Model weight magnitudes likewise cannot be used, without corresponding interpretation, as a quantitative measure of a brain region's causal importance. This node does not expand on model-interpretation methods, nor does it analyze the weights of any particular decoding model.

### 3. Temporal precedence is only one necessary design condition for prospective prediction

Neural signals appearing before action onset may relate to action preparation, attention, stochastic fluctuations, or other antecedent processes. Temporal lead alone is insufficient to uniquely confirm that the signal corresponds to an already-formed intention.

Competing interpretations of the readiness potential and the real-time cancellation experiment respectively limit over-inference about its generation mechanism and predictive meaning (Schurger et al., 2012, PNAS; Travers et al., 2020, NeuroImage; Schultze-Kraft et al., 2016, PNAS).

In addition, average waveforms aligned to the final action moment are computed post hoc and are not something an online system can identify the onset of in real time. Prospective prediction should evaluate false triggers and missed detections in continuous data, not rely only on trials whose final action is known to have occurred.

### 4. Independent evaluation and baseline selection affect prediction conclusions

The following are operational requirements organized from cross-validation and confound studies, not a claim that all included studies have undergone a comprehensive process audit:

- Preprocessing, feature selection, and model fitting that learn parameters should state clearly the data range used.
- Final test labels should not participate in model selection; nested cross-validation can, under appropriate conditions, separate parameter selection from outer evaluation.
- Data with shared time windows, repeated trials, or session structure should be split according to the intended unit of generalization.
- When comparing against task cues, peripheral activity, or label priors, one should use baselines matched to the target question, not report only uniform random guessing.
- Report uncertainty on independent samples; a statistically nonsignificant control result cannot directly prove the absence of a confound.

Methodological basis: Varoquaux et al. (2017, NeuroImage) and Mostert et al. (2018, eNeuro).

### 5. Controllable output does not prove a unique neural intention code

A user may learn to voluntarily modulate existing neural activity so that the system produces a prescribed output. This can have practical BCI value but need not mean the signal is already the unique natural code for the corresponding intention in the absence of a device.

Likewise, using motor imagery to generate robotic-limb control commands is not the same research conclusion as restoring the original muscle-motor control mechanism (Aflalo et al., 2015, Science).

This node does not use whether a task is closer to natural behavior as a general criterion of technical merit.

### 6. Limits of sample, modality, and task scope

| Evidence object | Extrapolation limit |
| --- | --- |
| fMRI study of two self-chosen tasks | Does not prove arbitrary spontaneous intentions can be recognized in real time |
| Single-person intracortical motor-imagery study | Does not prove all users or non-invasive devices have equivalent capability |
| Healthy-person pedal-stop task | Does not prove other actions or complex decisions have the same cancellation time |
| Visual working-memory MEG study | Does not directly quantify peripheral contamination in movement intention |
| Single-person attempted-speech study | Does not prove unexpressed thoughts can be read, nor long-term clinical benefit for all patients |

Corresponding sources and verification boundaries are found in the key-studies sections. This node has not performed a systematic review, meta-analysis, reanalysis of raw data, or independent experimental replication, and therefore does not estimate a unified intention-recognition accuracy across tasks and modalities.

## Unresolved Questions

Based on the evidence included in this node, the following specific questions cannot yet receive general answers:

- **Confirmation of true labels:** When a user cannot produce confirmable behavioral output, or when task intention changes across trials, how can their target state at each moment be independently confirmed?
- **Functional specificity:** After changing cues, perceptual conditions, attention, and peripheral activity within a prescribed task, how much independent predictive information corresponding to the target intention can neural recordings still provide?
- **Self-initiation and cancellation:** In long-term continuous use, can a specific system reliably distinguish active initiation, maintenance, cancellation, and states requiring no control? Laboratory pedal-prediction results cannot directly answer all self-control scenarios.
- **Mechanistic explanation:** For a specific neural correlate signal, which components are causally linked to intention formation, maintenance, or execution? Readiness-potential studies suggest the need for further evaluation combining specific paradigms and competing models.

The above are the answer boundaries of the evidence included in this node, not an assertion that the research field lacks relevant studies. This round did not specifically verify neural-stimulation causal studies, open-set intention recognition, long-term self-triggering, or the full body of inner-speech decoding research, and does not on that basis deny the evidence they may have obtained.

## References

Verification date: 2026-12-07. The following entries are cited by formal publication year. Sources for which only an abstract, figure caption, or searchable text excerpt was obtained are not considered to have been fully verified in full text.

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Haynes et al., 2007, Curr Biol) | Haynes JD, Sakai K, Rees G, Gilbert S, Frith C, Passingham RE. (2007). Reading hidden intentions in the human brain. | Current Biology, 17(4), 323–328. | [DOI](https://doi.org/10.1016/j.cub.2006.11.072); [PubMed](https://pubmed.ncbi.nlm.nih.gov/17291759/) | Original human study | Formal abstract verified: self-chosen two tasks, delayed maintenance, and pre-execution decoding; sample size, scanning parameters, and accuracy not fully verified. |
| (Aflalo et al., 2015, Science) | Aflalo T, Kellis S, Klaes C, Lee B, Shi Y, Pejsa K, Shanfield K, Hayes-Jackson S, Aisen M, Heck C, Liu C, Andersen RA. (2015). Decoding motor imagery from the posterior parietal cortex of a tetraplegic human. | Science, 348(6237), 906–910. | [DOI](https://doi.org/10.1126/science.aaa5417); [CaltechAUTHORS](https://authors.library.caltech.edu/records/ww312-r5r29); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4896830/) | Original human implant study | Institutional formal abstract, bibliographic information, and PMC text excerpts verified: single-person PPC motor imagery, goal and trajectory decoding, external device control; full-text revisit restricted. |
| (Schurger et al., 2012, PNAS) | Schurger A, Sitt JD, Dehaene S. (2012). An accumulator model for spontaneous neural activity prior to self-initiated movement. | Proceedings of the National Academy of Sciences, 109(42), E2904–E2913. | [DOI](https://doi.org/10.1073/pnas.1210467109); [Institutional abstract](https://digitalcommons.chapman.edu/psychology_articles/175/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3479453/) | Human experiment and computational modeling study | Institutional formal abstract and searchable original-text excerpts verified: stochastic accumulator interpretation, action-onset locking, and interruption experiment; model parameters not fully verified. |
| (Schultze-Kraft et al., 2016, PNAS) | Schultze-Kraft M, Birman D, Rusconi M, Allefeld C, Görgen K, Dähne S, Blankertz B, Haynes JD. (2016). The point of no return in vetoing self-initiated movements. | Proceedings of the National Academy of Sciences, 113(4), 1080–1085. | [DOI](https://doi.org/10.1073/pnas.1513569112); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4743787/) | Original human real-time BCI and behavioral-intervention study | Full-text Results, Discussion, Experimental Procedures, and text on Figures 2, 4, 5 verified: 12 people, 2 excluded, online window, stop cues, and action cancellation; about 200 ms applies only to the study conditions. |
| (Varoquaux et al., 2017, NeuroImage) | Varoquaux G, Raamana PR, Engemann DA, Hoyos-Idrobo A, Schwartz Y, Thirion B. (2017). Assessing and tuning brain decoders: Cross-validation, caveats, and guidelines. | NeuroImage, 145(Pt B), 166–179. | [DOI](https://doi.org/10.1016/j.neuroimage.2016.10.038); [PubMed](https://pubmed.ncbi.nlm.nih.gov/27989847/) | Methodological review and empirical comparison | Formal abstract verified: independent evaluation, cross-validation estimation error, and nested validation; not a specific intention-decoding performance trial. |
| (Hebart & Baker, 2018, NeuroImage) | Hebart MN, Baker CI. (2018). Deconstructing multivariate decoding for the study of brain function. | NeuroImage, 180(Pt A), 4–18. | [DOI](https://doi.org/10.1016/j.neuroimage.2017.08.005); [PubMed](https://pubmed.ncbi.nlm.nih.gov/28782682/) | Methodological review | Formal abstract and Figure 1 caption verified: the distinction between prediction and functional interpretation; does not provide specific intention-BCI performance results. |
| (Mostert et al., 2018, eNeuro) | Mostert P, Albers AM, Brinkman L, Todorova L, Kok P, de Lange FP. (2018). Eye Movement-Related Confounds in Neural Decoding of Visual Working Memory Representations. | eNeuro, 5(4), ENEURO.0401-17.2018. | [DOI](https://doi.org/10.1523/ENEURO.0401-17.2018); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6179574/) | Original human MEG and eye-movement control study | Full-text abstract, Subjects, Discussion verified: fixation confound and independent functional localization; task was visual working memory, not direct evaluation of movement intention. |
| (Travers et al., 2020, NeuroImage) | Travers E, Khalighinejad N, Schurger A, Haggard P. (2020). Do readiness potentials happen all the time? | NeuroImage, 206, 116286. | [DOI](https://doi.org/10.1016/j.neuroimage.2019.116286); [PubMed](https://pubmed.ncbi.nlm.nih.gov/31629833/) | EEG data analysis and model-testing study | Formal abstract verified: background-EEG template matching, simulated noise, limits on the purely stochastic explanation; cannot determine the onset of subjective intention. |
| (Willett et al., 2023, Nature) | Willett FR, Kunz EM, Fan C, Avansino DT, Wilson GH, Choi EY, Kamdar F, Glasser MF, Hochberg LR, Druckmann S, Shenoy KV, Henderson JM. (2023). A high-performance speech neuroprosthesis. | Nature, 620(7976), 1031–1036. | [DOI](https://doi.org/10.1038/s41586-023-06377-x); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37612500/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10468393/) | Original human implant speech-decoding study | Formal abstract and Figure 1 caption verified: single-person ALS, attempted speech, word error rate and rate; language-model ablations, resting false triggers, and long-term generalization not fully verified. |
