---
publish: true
type: method
title: Visual Gaze-Dependent and Gaze-Independent Task Design
description: By distinguishing gaze position, visual attention targets, and neural decoding inputs, construct and validate visual brain-computer interface tasks that are either gaze-dependent or require no target fixation.
aliases:
- Gaze-dependent and gaze-independent BCI task design
- Gaze-dependent and gaze-independent paradigms
- Overt and covert visual attention task design
review_status: needs_review
agent: GPT-6.2
---

# Visual Gaze-Dependent and Gaze-Independent Task Design

> **One-sentence introduction:** Visual gaze-dependent and gaze-independent task design manipulates gaze position, attention targets, and stimulus layout, and combines independent eye-movement recording with neural decoding evaluation to determine whether a visual brain-computer interface depends on the user turning the gaze toward the target (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct).

## Quick Understanding

In a visual brain-computer interface (Brain–Computer Interface, BCI), the user can look directly at a flickering symbol, or can keep the eyes oriented toward the center while allocating attention to peripheral targets. In the two cases, the retinal positions of the stimuli and the attention-modulated neural activity may differ. Even when both systems use electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG), they may depend differently on the capacity to move the eyes.

Although the conventional P300 matrix speller uses event-related potentials as its main identification signal, early visual evoked components may likewise provide discriminative information. After the gaze is fixed at the center of the matrix, its identification performance may decline. When designing tasks for users who do not fixate the target, one can use sparse layouts suited to peripheral vision, feature attention at a common location, or overlapping stimuli, so that the candidate targets need not be distinguished by an obvious shift of gaze (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct; Treder et al., 2011, J Neural Eng).

This node discusses how to design and test such dependence, rather than simply classifying P300 or SSVEP algorithms themselves as gaze-dependent or gaze-independent.

## Method Objectives and Applicable Conditions

### 1. Clarify the Terminology and the Capacity Being Tested

| Term | Operational definition in this node | What it does not imply |
| --- | --- | --- |
| Gaze fixation | The line of sight stays oriented toward one location within a certain spatial error range | Does not guarantee that attention remains focused on that location |
| Overt spatial attention | Orienting the line of sight toward the attended target, often accompanied by a shift of the eyes | Does not imply that only electro-oculographic signals are used |
| Covert spatial attention | Allocating attention to another spatial location without turning the line of sight toward the target | Does not imply that eye movements are completely still or that there is no visual input at all |
| Feature-based attention | Selecting the relevant stimulus according to features such as color, shape, or motion | Does not require candidate targets to occupy different retinal positions |
| Gaze dependence | Under explicitly defined experimental conditions, system control or effective performance depends on target fixation or on a specific eye-movement capacity | Does not require an eye tracker as a decoding input |
| Gaze independence | Under the specified condition of not having to turn the line of sight toward the selected target, the prescribed control task can still be completed | Does not necessarily extend to any gaze direction, to eyes-closed conditions, to blindness, or to persons with a complete loss of eye-movement function |

These terminological distinctions follow research on overt/covert attention in visual BCIs and on non-spatial feature attention (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct; Treder et al., 2011, J Neural Eng).

The specific claim of gaze independence needs to be stated explicitly:

1. No active rotation of the eyes among candidate targets is required, but central fixation must still be maintained.
2. Active, precise maintenance of central fixation is not required; operation remains possible within a specified range of drift and eye position.
3. The target users can actually complete the task even when they have a marked disorder of eye-movement control.
4. No dependence on visual input whatsoever.

These claims are supported by different validation conditions. The first does not establish the other three; the fourth already concerns non-visual BCIs and cannot be demonstrated by visual attention research alone. Severens et al. tested gaze-independent spelling in patients with mild to moderate dysfunction due to amyotrophic lateral sclerosis (Amyotrophic lateral sclerosis, ALS), but their results do not license inferences about users who have completely lost eye-movement and visual function (Severens et al., 2014, Clin Neurophysiol).

### 2. Separate the Three Experimental Variables

Let $G(t)$ denote the actual gaze position, $A(t)$ the target that the experiment requires attention to, and $Y$ the intended selection. The decoder input $X(t)$ may contain neural recordings, eye-movement recordings, or other auxiliary information. The design should describe separately:

- the eye-movement behavior that participants must adopt, that is, the task requirement;
- whether target-related neural activity varies with the actual eye position, that is, the signal mechanism;
- whether eye-movement coordinates enter the prediction or gating directly, that is, the system input.

A visual system that receives only EEG input may still depend on gaze direction, because genuine differences in visual responses or eye-movement artifacts are present within the EEG. Conversely, the use of an eye tracker in a study to verify that participants follow a fixation instruction does not mean that the final BCI must be controlled with an eye tracker. Brunner et al. used an eye tracker to verify the experimental conditions while the classification analysis used EEG features (Brunner et al., 2010, J Neural Eng).

### 3. Experimental Objectives and Necessary Inputs and Outputs

| Task objective | Inputs and conditions | Outputs |
| --- | --- | --- |
| Test the gaze dependence of a conventional system | Direct-gaze and fixed-gaze recordings under identical stimulus, target, and decision configurations | Paired accuracy difference, target eccentricity effect, changes in neural components |
| Develop a visual task that requires no target fixation | Fixed or restricted eye position, discriminable stimuli, prescribed spatial or feature attention behavior | Target classification, character selection, or other control outcomes |
| Check for eye-movement contamination | Synchronized EEG, eye-movement or electrooculographic (EOG) recordings, independent target labels | Eye-movement prediction baseline, neural decoding, and artifact inspection results |
| Assess usability for target users | Individual visual function, eye-movement capacity, the actual control task | Independent selection success rate, time, operational burden, and failure patterns |

This node takes visual stimulation and visual attention BCIs as its primary scope. Purely eye-controlled interfaces, EMG input, and auditory/tactile BCIs are related but distinct approaches; they may serve as controls but do not directly substitute for validation of visual gaze dependence.

## Basic Principles

### 1. Retinal Position, Eccentricity, and Crowding

The angular distance between the target position and the gaze position is called retinal eccentricity (Retinal eccentricity). For the simplified geometry of a fronto-parallel display, with eye-to-screen distance $D$ and a horizontal offset $x$ of the target from the central fixation point, the target eccentricity is

$$
e=\frac{180}{\pi}\arctan\frac{|x|}{D}.
$$

Where the target has width $w$ and is located centrally, its visual angular width is

$$
\alpha=\frac{360}{\pi}\arctan\frac{w}{2D}.
$$

$x,w,D$ must use the same unit of length, and the result is expressed in degrees (°). For off-axis targets, different head positions, and binocular fusion, the three-dimensional angle between the actual gaze vector and the target vector should be computed; the formulas above are a geometric example for a fronto-parallel display.

For example, with a viewing distance of 60 cm and a target horizontally offset 6 cm from the center, the eccentricity is about 5.71°; a central symbol 2 cm wide subtends a visual angle of about 1.91°. The same number of screen pixels corresponds to different visual angles at different viewing distances, so when reporting an interface layout, pixel counts are insufficient to describe the user's actual visual input.

In peripheral vision, target recognition is affected by spatial resolution and by interference from neighboring stimuli. Visual crowding (Visual crowding) refers to neighboring elements impairing target recognition even when the target would be visible in isolation. Brunner et al. observed under central fixation that classification performance deteriorated the farther the target was from the center; Treder and Blankertz showed that optimizing the layout for peripheral vision helps improve performance under covert attention (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct).

When comparing different attention modes, therefore, differences attributable to attention mode, retinal eccentricity, visual crowding, stimulus intensity, color discriminability, and visual legibility should be distinguished. Identical font size does not guarantee that central and peripheral tasks are equally difficult.

### 2. Mechanisms and Stimulus Labeling of ERP Visual Spelling

An event-related potential (Event-related potential, ERP) is a change in neural potential relative to a defined event marker; the P300 (P3) is generally associated with the processing of task-relevant events. Matrix spelling randomly intensifies rows and columns so that target intensification events are distinguishable from non-target intensification events. The features used for classification need not be limited to the P3.

Let the target be the character in row $r^*$ and column $c^*$ of a 6×6 matrix. One complete random row–column intensification cycle contains 12 events, of which 2 include the target character, so the target event proportion is 1/6. If the target score of each stimulus event $j$ is $s_j$, the scores for each row and each column can be accumulated separately:

$$
S_R(r)=\sum_{j:\,r_j=r}s_j,\qquad
S_C(c)=\sum_{j:\,c_j=c}s_j.
$$

Selecting $(\arg\max_rS_R(r),\arg\max_cS_C(c))$ yields the predicted character. This is a simplified operational description of row–column stimulation and score accumulation; actual models may use probabilistic accumulation, dynamic stopping, or other search rules. The chance level for equally likely random selection among 36 characters is 1/36, whereas the majority-class baseline for classification of a single target stimulus is 5/6; the two cannot be interchanged (Treder & Blankertz, 2010, Behav Brain Funct; Brunner et al., 2010, J Neural Eng).

In EEG analysis, the difference between the averaged target and non-target ERP can be defined as:

$$
\Delta V_c(\tau)=\overline V_{c,\mathrm{target}}(\tau)-
\overline V_{c,\mathrm{non-target}}(\tau).
$$

$c$ is the electrode channel and $\tau$ is the post-stimulus time (ms); the potential difference is usually expressed in μV. When comparing direct gaze with central fixation, the actual stimulus onset markers should be used, and target and non-target responses should be reported separately rather than comparing classifier outputs alone.

Brunner et al. found that an early posterior response around 180 ms in the direct-gaze condition was not evident under central fixation; the P3 response under central fixation was also delayed and smaller in amplitude. Treder and Blankertz showed that the modulation patterns of P1, N1, P2, N2, and P3 differ between overt and covert attention. The evidence supports that the neural information available to a classifier differs across gaze conditions, rather than that all differences are caused by eye-movement artifacts (Brunner et al., 2010, J Neural Eng, §3.4; Treder & Blankertz, 2010, Behav Brain Funct).

### 3. SSVEP and Covert Attention

A steady-state visual evoked potential (Steady-state visual evoked potential, SSVEP) is a frequency-related EEG response elicited by sustained periodic stimulation. In conventional gaze-directed SSVEP interfaces, the user looks at a target flickering at a specific frequency, and the neural response carries information about the stimulation frequency and its harmonics. Covert attention tasks can exploit attention modulation of stimuli at different frequencies while the gaze position remains unchanged.

For a single-channel signal $x[n]$ with sampling rate $f_s$ and length $N$, one frequency-amplitude estimate based on the windowed Fourier transform is:

$$
A(f)=\frac{2}{\sum_n w[n]}
\left|\sum_{n=0}^{N-1}w[n]x[n]
e^{-2\pi i fn/f_s}\right|.
$$

This scaling applies to the single-sided amplitude convention for nonzero, non-Nyquist frequencies; mismatch between the frequency and the discrete frequency bins, short windows, and filtering can all affect the estimate. $w[n]$ is the window function; if $x[n]$ is in μV, then $A(f)$ is in μV. Classification can use the target frequency, harmonics, cross-channel spatial filtering, or other features. This expression is merely a computational example of frequency-tag detection and does not reproduce the complete spatial filter of any particular study.

Kelly et al. used flickering stimuli at different frequencies in the left and right visual fields and asked participants to maintain fixation while covertly attending to a letter sequence superimposed on the flicker in one hemifield, identifying the direction of left/right attention from SSVEP features. Allison et al. superimposed two frequency-tagged stimuli and tested, through selective attention to different images, whether dependence on gaze shifts could be reduced (Kelly et al., 2005, IEEE TBME; Allison et al., 2008, Clin Neurophysiol).

Under gaze-independent conditions, the actual visibility of the retinal stimulus, baseline response differences across frequencies, and the magnitude of attention modulation still need to be considered. Thresholds obtained from training with direct gaze cannot be assumed to apply to covert attention by default, nor can the mere presence of a response at the target frequency be taken to mean that the participant intentionally selected that target.

### 4. Multi-class Stimulus Tagging and Hybrid Attention Signals

Egan et al. combined SSVEP under covert spatial attention, alpha-band modulation, and target-related P3: letter sequences appeared within the left and right flickering regions, and participants fixated while counting target letters on a designated side. This allowed periodic stimulus responses, attention-lateralization-related rhythms, and transient target-event responses to be extracted within the same task (Egan et al., 2017, J Neural Eng).

For example, the SSVEP amplitude on each side, the left and right posterior alpha power, and ERP features after target stimuli can be combined into a joint feature vector. The model may exploit multiple kinds of EEG information rather than relying on a single index. This is a combination of multiple features from the same EEG recording and does not automatically constitute multimodal sensor fusion.

For bilateral alpha power, one can construct

$$
LI=\frac{P_L-P_R}{P_L+P_R},
$$

where $P_L,P_R$ are the alpha power of explicitly defined left and right posterior electrode sets; when the denominator is zero the value should be marked invalid. This index is dimensionless, and the meaning of its sign depends on the chosen electrode sets and task conditions; it is a mathematical description of the degree of lateralization and cannot, without validation, be taken to mean that a given direction equals a given attention target. Egan et al. provide experimental evidence that alpha modulation participates in BCI classification, but this expression is not a reproduction of that paper's specific feature definition.

### 5. Distinguishing Eye-Movement Artifacts from Genuine Visual Physiological Effects

Eye movements, blinks, and muscle activity can produce non-target potentials at scalp electrodes; at the same time, changes in actual eye position alter the position of the stimulus in the visual field and thereby change genuine visual cortical responses. Both can make classification performance depend on gaze, but the mechanisms differ.

If accuracy still declines with target eccentricity after removing EOG-related components, this cannot be taken as evidence that artifact removal failed; the change may also be related to genuine differences in visual processing. Conversely, even without an obvious early visual ERP difference, eye-tracker coordinates may still contain subtle eye-position offsets sufficient to distinguish targets. Eye position, EOG predictive capability, and EEG neural components should be examined separately, and no single control should be regarded as fully excluding all alternative explanations (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct).

## Implementation Workflow and Key Parameters

### 1. Choose the Task Structure

| Task scheme | User operation | Stimulus layout | Main validation points |
| --- | --- | --- | --- |
| Direct-gaze selection | Look at the target and perform the corresponding attention task | Spatially separated symbols or frequency stimuli | Baseline performance, correspondence between eye position and target |
| Spatial attention with fixed central fixation | Look at the center and select a peripheral target | Sparse periphery with adapted size and spacing | Gaze compliance, eccentricity, and attention discrimination |
| Feature attention with overlapping stimuli | Keep the gaze at a similar position and select by color, shape, or frequency | Co-located or overlapping elements | Discriminability of different features, subtle eye-position differences |
| Central sequential presentation | Present candidates in time at the same location and attend to the target item | Sequential stimulation | Target detection, waiting cost, memory load |
| Two-stage hierarchical selection | First select a target group, then select an item within the group | Few large targets or feature discrimination | Success rate of the two stages, cumulative operation time |

The first two schemes and hierarchical selection are directly supported by studies such as Brunner and Treder; overlapping stimuli are covered by Allison et al. The row for central sequential presentation is an optional design assembled from the task requirement of a fixed spatial position and does not claim that all the cited papers validated that implementation (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct; Treder et al., 2011, J Neural Eng; Allison et al., 2008, Clin Neurophysiol).

### 2. Treat Gaze Dependence as a Testable Experimental Factor

A design suited to examining the dependence of conventional layouts is a within-participant paired experiment with direct gaze and central fixation. If a new layout is also to be evaluated, a layout factor can be added to form 2×2 conditions:

| Condition | Layout | Fixation instruction | Attention target |
| --- | --- | --- | --- |
| A | Matrix | Look at the target | Target character |
| B | Matrix | Look at the center | Peripheral target character |
| C | Peripherally optimized layout | Look at the target | Target item |
| D | Peripherally optimized layout | Look at the center | Peripheral target item |

This table is a design abstraction of the two-factor comparison by Treder and Blankertz. In practice, the command set, amount of training data, target selection probability, feedback, and allowed time should be made as comparable as possible across conditions. If the optimized layout changes the number of targets, the selection stages, or the stimulus duration, then changes in accuracy cannot be attributed entirely to the gaze condition; complete character completion time and the chance level of each stage should be reported as well.

It is advisable to counterbalance condition order and the left/right and up/down distribution of targets, and to record fatigue, training, and changes in eye-tracking calibration. Two questions need to be evaluated separately:

- Within-condition training and testing: what performance can be achieved with each gaze condition after independent calibration?
- Cross-condition training and testing: can a model trained under direct gaze transfer to fixed fixation, and vice versa?

The former measures the performance achievable by each scheme; the latter tests the signal distribution and the model's dependence. A single drop in cross-condition performance cannot by itself establish that the fixed-fixation task is infeasible.

### 3. Stimulus Layout, Display Timing, and Task Load

| Parameter | Unit or recording method | Basis for setting |
| --- | --- | --- |
| Screen distance and head position | cm, position conditions | Ensure that visual angles can be computed and reduce differences across conditions |
| Stimulus size, target eccentricity, spacing | ° | Chosen according to visual function, crowding, and layout requirements |
| Luminance, contrast, color | cd/m² or traceable display settings | Control visual response strength, discriminability, and comfort |
| Stimulus duration and onset interval | ms | Determine ERP overlap, discriminability, and selection speed |
| SSVEP frequency and phase | Hz, rad or ° | Recorded according to the actual display refresh and stimulus generation mechanism |
| Number of stimuli and repetitions per round | count | Determine accumulated evidence and the time per selection |
| Target/non-target probability | proportion | Affects the ERP task structure and the classification baseline |
| Gaze feedback rule | spatial threshold, duration | Determined by eye-tracking measurement quality and target position |
| Block duration and rest | s, min | Control sustained attention, fatigue, and visual burden |

For periodic flicker, the actual frame sequence and display refresh rate should be saved, and a photoelectric sensor should be used where necessary to measure the actual stimulus timing, so that the programmed frequency is not mistaken for the true output frequency. Taking a 60 Hz display as an example, a constructed sequence with 3 frames on and 3 frames off has a period of 6 frames, that is, 10 Hz; other frequencies may require different stimulus sequences. These values are examples of display timing, not recommended frequencies for health and safety or for BCIs.

Visual flicker tasks should also be conducted in accordance with ethical approval, participants' photosensitivity risk, comfort, and stopping criteria; the frequency used in a given paper does not establish that it is safe for all participants. This article does not prescribe general stimulus intensities, flicker exposure limits, or clinical screening standards.

### 4. Independent Verification of Eye Movements

An eye tracker (Eye tracker) primarily measures gaze estimates, whereas electrooculography (Electrooculography, EOG) primarily reflects eye-related potential changes. The two can be used together to check task adherence, but EOG changes are not equivalent to calibrated on-screen gaze coordinates.

The minimal reporting guideline for eye-tracking research by Dunn et al. requires stating the device, sampling rate, recording coordinate system, calibration, measurement uncertainty, processing, and data loss; for on-screen gaze, the viewing distance must also be described, and where eye-movement dynamics are involved, the signal latency must be described (Dunn et al., 2024, Behav Res Methods, Table 1).

Specific recommendations:

1. Perform eye-tracking calibration and independent validation for each participant, and save the actual error and drift checks.
2. Record whether both eyes or one eye were used, head-position constraints, sampling rate, missing values, coordinate origin, and units.
3. Specify the permitted radius for central fixation, the duration of out-of-range eye position, handling of missing data, and the conditions that trigger recalibration.
4. Align eye position, stimulus timing, and EEG, and save the raw data and the verification results.
5. Report results both for all planned trials and for predefined compliant trials, and disclose the reasons for exclusion separately.

The study by Brunner et al. used 60 Hz eye tracking; in the central fixation condition, visual feedback was given when the gaze deviated from the center by more than 2.8° for longer than 300 ms, but the trial was not terminated, and offline checks confirmed the eye-position distributions of the two conditions. This set of parameters is the operational rule of that study, not a general criterion for establishing gaze independence (Brunner et al., 2010, J Neural Eng, §2.6).

### 5. Quantifying Gaze Compliance

Let $g_t$ be the actual gaze coordinate and $g_0$ the position at which fixation is required; let $e_t$ be the angle between the two gaze directions, and let $v_t=1$ indicate that the time sample is valid. If $r$ is the predefined permitted fixation deviation, then:

$$
C_{\mathrm{valid}}=\frac{\sum_t v_t\mathbf1[e_t\le r]}{\sum_t v_t},
\qquad
Coverage=\frac{\sum_t v_t}{N}.
$$

These are the compliance proportion and the valid-data coverage under equally spaced sampling; if sampling is irregular, the values should be weighted by the actual time intervals. When there are no valid samples, the compliance proportion is undefined and must not be filled in as 100%. Reporting the number, duration, and direction of out-of-range events and their correspondence to target positions is more helpful for judging whether classification exploits residual eye movements than reporting only a global average compliance.

For example, construct a fixed-fixation experiment in which 90% of eye-tracking samples are valid, and 95% of those lie within the permitted range. Then only 85.5% of all sampling instants have both valid eye-tracking data and evidence of compliance. The 95% must not be written directly as verified compliance at all times. This example is computed from the definitions above and is not a result from a human study.

The permitted radius must take into account the measurement error of the device and the spacing between targets; if the possible subtle eye offsets associated with different targets fall below the resolution of the eye tracker, then the absence of a "significant excursion" does not establish that eye position carries no target information.

### 6. Neural Data Processing and Independent Labels

ERP tasks must at minimum save the stimulus event identifiers, actual presentation times, whether the target was included, the selection stage, complete trials, and participant identifiers. SSVEP tasks must save the frequency mapping, phase or complete frame sequence, stimulus onset and offset, and the actually attended target. Eye-movement tasks must save the required fixation point, the actual eye position, and the compliance status; the symbol chosen by the decoder must not be used as the true attention label.

When EOG regression, independent component analysis, or other artifact processing is used, the range of data used for fitting, the component selection rule, and whether it can be implemented online should be stated. It is advisable to fit preprocessing parameters that require training after dividing trials or sessions, and to avoid randomly assigning adjacent stimulus events within the same character selection to both the training and test sides. When ERP stimulus intervals are short, adjacent analysis windows may overlap, making grouped splitting especially important (Treder & Blankertz, 2010, Behav Brain Funct, ERP and Classification analyses).

## Performance Evaluation and Quality Control

### 1. Paired Effects of Direct Gaze and Fixed Fixation

Let the complete-selection accuracy of participant $i$ under the two conditions be $A_{i,\mathrm{overt}}$ and $A_{i,\mathrm{covert}}$; when the same evaluation criterion is used:

$$
\Delta_i=A_{i,\mathrm{overt}}-A_{i,\mathrm{covert}}.
$$

If accuracy is expressed as a percentage, $\Delta_i$ is in percentage points. Report individual paired differences, group summaries, and uncertainty, stratified by target eccentricity where necessary. For a 2×2 layout design, the difference in gaze effects between the two layouts can be compared, for example

$$
\Delta_{\mathrm{layout}}
=(A_{\mathrm{matrix,overt}}-A_{\mathrm{matrix,covert}})
-(A_{\mathrm{optimized,overt}}-A_{\mathrm{optimized,covert}}).
$$

This quantity describes whether the layout changes the degree of gaze dependence; it is not a direct causal estimate of the physiological mechanism, and it requires that accuracy, task difficulty, and the compared conditions be reasonably comparable. Actual statistical analysis can use participant-level paired tests or mixed-effects models that account for repeated trials. The above is a computational definition assembled from the two-factor experimental design (Treder & Blankertz, 2010, Behav Brain Funct).

If the goal is to demonstrate that a gaze-independent scheme reaches a prescribed level of usability, merely finding no significant difference from the direct-gaze condition is insufficient. It is advisable to prespecify an absolute performance threshold, or a non-inferiority margin $\delta$ with an application-based justification, and to report the effect interval; for example, wishing $A_{\mathrm{covert}}-A_{\mathrm{overt}}>-\delta$ requires support from a corresponding statistical design. A non-significant difference without sufficient statistical power cannot be interpreted as equivalence.

### 2. Selection-Level, Stimulus-Level, and Character-Level Evaluation

| Metric | Statistical object | Caution |
| --- | --- | --- |
| Target-event AUC | Single ERP event | Not equivalent to whether the final character is correct |
| Binary attention accuracy | Left/right attention trials or two feature targets | The chance level varies with the class proportions of the task |
| Row/column selection accuracy | Two intermediate decisions | The final character requires both to be correct |
| Hierarchical per-step accuracy | Group selection or within-group selection | Should not be treated directly as complete-character accuracy |
| Complete character or command accuracy | One final selection | Accounts for earlier-stage failures, repetitions, and timeouts |
| Selection time, actual speed | s, characters/min | Accounts for prompting, waiting, feedback, stage transitions, and error correction |

For a two-stage task, the complete correct probability satisfies

$$
P(C)=P(C_1)P(C_2\mid C_1).
$$

Assuming a first-step accuracy of 90% and a second-step accuracy of 95% given a correct first step, the complete accuracy is 85.5%. The conditional probability relation can be used without assuming that the two steps are statistically independent. For papers reporting the average accuracy of each step, the final character success rate cannot be derived directly from the averages without the joint conditional distribution.

The conventional information transfer rate (Information transfer rate, ITR) is applicable under the simplified conditions of $K$ equiprobable classes, uniformly distributed errors, independent selections, and fixed time:

$$
B=\log_2K+P\log_2P+(1-P)\log_2\frac{1-P}{K-1},
\quad ITR=\frac{60B}{T}.
$$

$P$ is the accuracy as a proportion, $T$ is seconds per selection, and the result is in bit/min. If hierarchical selection involves error correction, dynamic stopping, non-uniform priors, or unequal selection times, it should be stated whether this expression still applies, and the actual characters/min should be reported as well. Complete spelling capability cannot be judged by comparing the ITR of each stage alone.

### 3. Control Matrix for Eye-Position Leakage, EOG, and Retinal Effects

| Control | Held constant | Interpretation |
| --- | --- | --- |
| Eye-movement coordinates only | Same targets and trial split | Test whether eye position already contains target identity |
| EOG only | Same training and test trials | Test whether eye-movement-related electrical signals are classifiable |
| EEG before and after artifact removal | Same data and evaluation rules | Determine the effect of processing on prediction and usable samples |
| Early ERP only vs. late ERP only | Same stimuli and classification task | Compare the contributions of different time periods |
| Compliant trials vs. all trials | Fixed compliance threshold | Determine whether results depend on violations or extensive exclusion |
| Different target eccentricities | Fixed gaze position | Assess the influence of peripheral vision |
| Cross-gaze-condition transfer | Same commands and label definitions | Assess distribution differences caused by condition changes |

Brunner et al. analyzed gaze effects through early-component removal and comparison of electrode configurations; Treder and Blankertz examined eye movements, counting accuracy, ERP, and classification together (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct). The remaining combinations in the table are auditable experimental recommendations proposed on this basis and do not imply that every paper performed all of these controls.

Eye-movement-only classification results should use the same independent trial splits as the main model. If the eye-movement baseline can accurately identify the target, this indicates that residual eye-position information is present in the task; it does not mean that the EEG results are entirely caused by artifacts. If the eye-movement baseline shows no significant classification, this likewise does not automatically prove the absence of residual information, since it still depends on eye-tracking measurement quality, model capacity, and statistical power.

### 4. Stimulus Discriminability and Task Adherence

Beyond neural decoding, target counting errors, stimulus discrimination, behavioral accuracy, and subjective burden can be recorded to determine whether low BCI accuracy is related to difficulty in maintaining attention or in visual recognition. Counting tasks are not necessarily suitable for users with cognitive or motor impairments; if keyboard responses are required, it should be confirmed that this behavioral measure serves only experimental validation and not as a control prerequisite for actual deployment.

Treder and Blankertz checked task adherence by counting the number of target intensifications; their results showed that overt attention had an advantage over covert attention in both counting and classification. For the intended patients, the independent verification method should be chosen according to the behavioral outputs that can be preserved, and trials that cannot be confirmed should be noted (Treder & Blankertz, 2010, Behav Brain Funct).

## Relation to Brain-Computer Interfaces

The gaze requirement of a visual BCI directly affects its applicable population and system design. For users who still have stable eye-movement function, direct gaze may provide a stronger visual signal; for users whose eye-movement capacity is limited but who can still perform visual attention, peripherally optimized or feature-attention paradigms may be more suitable. Existing studies support the use of gaze-independent designs by some healthy participants and patients with mild to moderate ALS, but do not thereby establish universal effectiveness for persons with complete eye-movement impairment or severe visual damage (Kelly et al., 2005, IEEE TBME; Treder et al., 2011, J Neural Eng; Severens et al., 2014, Clin Neurophysiol).

Visual gaze independence must also be distinguished from asynchronous control capability. A P300 speller with fixed central fixation may depend on externally prescribed selection periods; a continuously running SSVEP system may likewise require the user to look at the target. If it is necessary to verify when the user wishes to operate, non-selection stimuli, no-control states, and false-activation evaluation should be added. Sustained usability cannot be inferred from forced-choice accuracy under fixed-fixation conditions.

## Representative Studies and Reproduction Information

### Brunner et al. (2010): Directly Testing the Gaze Dependence of the Conventional P300 Matrix

- Participants and task: 17 healthy participants, 6×6 matrix; two conditions, direct gaze at the target and fixed central fixation.
- Adherence: synchronized recording with a 60 Hz eye tracker; the central condition used a feedback rule of more than 2.8° for longer than 300 ms; eye-position distributions were saved.
- Recording configuration: 10 participants used an 8-channel configuration and 7 used a 64-channel configuration, and two electrode sets were compared in the latter.
- Results: after 15 stimulus repetitions, direct-gaze selection accuracy was 80%–100% and central fixation 2.8%–90%; under the central condition only 47% of participants reached at least 50%. The improvement of the 64-channel over the 8-channel configuration was more evident in the central condition.
- Mechanism: an early posterior component around 180 ms was more evident under target gaze; performance under the central condition declined as target eccentricity increased.
- Boundaries: the classification results are offline analyses and cannot serve as online communication success rates for target patients; the raw data and code were not obtained and rerun.

(Brunner et al., 2010, J Neural Eng, §2.6, §3.1–3.4, Fig. 4–8)

### Treder and Blankertz (2010): Attention Mode and Speller Layout

13 healthy participants completed copy-spelling and counting tasks, comparing the matrix and the ERP version of Hex-o-Spell under target-gaze and central-fixation conditions. Hex-o-Spell uses two selection levels and a six-disc layout. Stimulus intensification lasted 100 ms with a stimulus onset interval of 166 ms; ERP analysis used the −170 to 670 ms window relative to the stimulus, and classification analysis trained on the first block and tested on the last two. The results showed that the peripherally optimized layout had an advantage over the matrix, especially when target gaze was not permitted; overt and covert attention also relied on different ERP temporal components. This study provides offline classification and paradigm-design evidence, not a validation of actual free-spelling speed.

(Treder & Blankertz, 2010, Behav Brain Funct, Methods, Results, Classification)

### Treder, Schmidt, and Blankertz (2011): Two-Stage Spelling with Feature Attention

13 healthy participants online-tested three two-stage visual speller schemes, selecting among 30 symbols (chance level 3.3%). The average complete-symbol selection accuracy of the different schemes was 88%–97%, and the scheme relying solely on non-spatial feature attention performed best. This supports the feasibility of feature-attention designs based on color, shape, and similar features. The publication page and the PubMed abstract were verified; full-text methodological details sufficient to fully reproduce the stimulus timing, eye-movement verification rules, and speed were not obtained, so those parameters are not supplied here.

(Treder et al., 2011, J Neural Eng)

### Kelly et al. (2005): SSVEP Control with Covert Spatial Attention

11 healthy participants covertly attended to two stimuli of different frequencies in the left and right visual fields, achieving real-time binary selection feedback based on SSVEP. Six participants reached 75% correct selection in at least one session, with each session lasting about 12 minutes over five sessions in total; the best performer exceeded 90% in four sessions. The 75% here is a condition on the number of participants reaching the threshold, not the average accuracy of all participants. This result comes from the abstract and cannot establish that all participants could control reliably, nor can it be extrapolated to populations with no eye-movement control at all.

(Kelly et al., 2005, IEEE TBME)

### Allison et al. (2008): Overlapping Frequency-Tagged Stimuli

Two images flickering at different frequencies were compared under overlapping and non-overlapping conditions, with participants asked to attend to a designated image. The study supports that SSVEP differences related to selective attention can be obtained even when stimuli overlap and the images need not be distinguished by looking at different positions. The experimental approach and conclusions stated in the abstract were obtained; accuracy values, frequency parameters, and the online operating point that were not verified are not supplied. Their clinical significance still needs to be validated in target users and in practical environments.

(Allison et al., 2008, Clin Neurophysiol)

### Egan et al. (2017): Combined SSVEP, Alpha, and P3 Features

Letter streams within flickering boxes on both sides and a target-counting task were used to elicit covert spatial attention; adding P3 features to SSVEP and alpha features alone was reported in the abstract to improve accuracy by 9%. The original wording is retained here; the unverified relative percentage is not interpreted as percentage points, nor is an absolute accuracy inferred from it. This study provides a basis for combining multiple classes of attention-related EEG features within a single task.

(Egan et al., 2017, J Neural Eng)

### Severens et al. (2014): Visual Versus Tactile Spelling in Target Patients

Five ALS patients and six healthy participants tested a visual Hex-o-Spell and a tactile speller. The chance level for each selection step in both was about 17%; the mean per-step accuracy of the patient group was 85% for visual and 53% for tactile, and that of the healthy group was 88% and 56%, respectively. These are per-step selections, not complete-character success rates. The conclusions of the original paper are limited to patients with mild to moderate dysfunction; the results cannot be equated with validation in patients who have completely lost eye-movement capacity. The above data come from the abstract.

(Severens et al., 2014, Clin Neurophysiol)

## Applicable Limits and Failure Conditions

- **Definitions exceeding the validated conditions:** Success with fixed central fixation does not mean that the system remains usable at any gaze position, when eye position cannot be stabilized, or in blindness.
- **Insufficient eye-movement verification:** Merely instructing participants verbally to maintain fixation, or eye-tracking coverage that is too low, cannot adequately verify adherence.
- **Subtle eye-position information:** Even when eye position does not exceed the set threshold, subtle deviations related to the target class may still be present.
- **Insufficient visual discriminability:** Peripheral crowding, eccentricity, contrast, and display layout can alter task difficulty and the genuine evoked responses.
- **Confounded neural components:** Early visual responses, P3, attention rhythms, and EOG artifacts can influence classification simultaneously, and the result from one time window must not be treated as the sole mechanism.
- **Confounded evaluation units:** Single-stimulus AUC, per-step selection accuracy, and complete-character accuracy need to be kept separate.
- **Selection bias:** Excluding large numbers of gaze-violation, eye-tracking-loss, or low-quality trials may cause results to overestimate actual usability.
- **Insufficient clinical extrapolation:** Results from healthy people and from patients with mild to moderate ALS do not represent effectiveness in populations with severe eye-movement impairment; fixed fixation itself may also constitute an operational burden.

These boundaries are assembled from visual attention controls, patient validation, and eye-tracking reporting guidelines (Brunner et al., 2010, J Neural Eng; Treder & Blankertz, 2010, Behav Brain Funct; Severens et al., 2014, Clin Neurophysiol; Dunn et al., 2024, Behav Res Methods). This node did not obtain sufficient evidence to determine gaze-permission thresholds, clinical inclusion criteria, or optimal layouts that generalize across diseases, stimulus interfaces, and eye trackers; these parameters should be determined by the specific task and user validation.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Brunner et al., 2010, J Neural Eng) | Peter Brunner et al. Does the 'P300' speller depend on eye gaze? | J Neural Eng 7:056013 | [DOI](https://doi.org/10.1088/1741-2560/7/5/056013); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2992970/) | Original research | §2.6, §3.1–3.4 and Fig. 4–8: eye-position verification, performance, and ERP differences; offline evaluation in healthy people. |
| (Treder & Blankertz, 2010, Behav Brain Funct) | Matthias S. Treder & Benjamin Blankertz. (C)overt attention and visual speller design in an ERP-based brain-computer interface | Behav Brain Funct 6:28 | [DOI](https://doi.org/10.1186/1744-9081-6-28); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2904265/) | Original research | Methods, Results, Classification: attention mode, layout, stimulus timing, and classification design; not clinical validation. |
| (Treder et al., 2011, J Neural Eng) | Matthias S. Treder, Nico M. Schmidt & Benjamin Blankertz. Gaze-independent brain-computer interfaces based on covert attention and feature attention | J Neural Eng 8:066003 | [DOI](https://doi.org/10.1088/1741-2560/8/6/066003) | Original research | Abstract: three two-stage online spellers, 30 symbols, and feature attention; full methods not verified. |
| (Kelly et al., 2005, IEEE TBME) | Simon P. Kelly, Edmund C. Lalor, Ciarán Finucane, Gary McDarby & Richard B. Reilly. Visual spatial attention control in an independent brain-computer interface | IEEE Trans Biomed Eng 52:1588–1596 | [DOI](https://doi.org/10.1109/TBME.2005.851510) | Original research | Abstract: left/right spatial attention, SSVEP, and real-time binary selection; healthy volunteers. |
| (Allison et al., 2008, Clin Neurophysiol) | Brendan Z. Allison et al. Towards an independent brain-computer interface using steady state visual evoked potentials | Clin Neurophysiol 119:399–408 | [DOI](https://doi.org/10.1016/j.clinph.2007.09.121) | Original research | Abstract: overlapping/non-overlapping frequency stimuli and selective attention; full parameters not verified. |
| (Egan et al., 2017, J Neural Eng) | John M. Egan, Gerard M. Loughnane, Helen Fletcher, Emma Meade & Edmund C. Lalor. A gaze independent hybrid-BCI based on visual spatial attention | J Neural Eng 14:046006 | [DOI](https://doi.org/10.1088/1741-2552/aa6bb2) | Original research | Abstract: combination of SSVEP, alpha, and P3 features and the task; the specific computation behind the 9% was not verified. |
| (Severens et al., 2014, Clin Neurophysiol) | M. Severens, M. Van der Waal, J. Farquhar & P. Desain. Comparing tactile and visual gaze-independent brain-computer interfaces in patients with amyotrophic lateral sclerosis and healthy users | Clin Neurophysiol 125:2297–2304 | [DOI](https://doi.org/10.1016/j.clinph.2014.03.005) | Original human study | Abstract: ALS patients and healthy people, per-step selection accuracy; does not support extrapolation to populations with severe loss of eye movement. |
| (Dunn et al., 2024, Behav Res Methods) | Matt J. Dunn et al. Minimal reporting guideline for research involving eye tracking (2023 edition) | Behav Res Methods 56:4351–4357; published online 2023, volume year 2024 | [DOI](https://doi.org/10.3758/s13428-023-02187-1); [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11225961/); [2024 correction](https://doi.org/10.3758/s13428-024-02438-9) | Professional consensus reporting guideline | Table 1 and the individual statements: calibration, measurement uncertainty, data loss, and reporting requirements; not a BCI performance standard. |
