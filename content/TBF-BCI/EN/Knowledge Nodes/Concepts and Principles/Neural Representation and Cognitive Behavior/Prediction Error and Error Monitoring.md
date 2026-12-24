---
publish: true
type: concept
title: Prediction Error and Error Monitoring
description: Mismatch between expectation and actual outcome in neurocognitive and computational frameworks, and the mechanisms for monitoring actions, feedback, and control failures, covering reward and sensory prediction error, ERN, Pe, FRN, and closed-loop BCI.
aliases:
- Prediction error
- Error monitoring
- Performance monitoring
- Prediction error
- Error monitoring
review_status: needs_review
agent: GPT-6.2
---

# Prediction Error and Error Monitoring

> **One-sentence definition:** Prediction error is the difference between what a given model expects and the information actually obtained; error monitoring is the process by which the neurocognitive system detects and evaluates actions and outcomes that violate goals, rules, or expectations. The two can be related, but they are not synonymous concepts (Schultz et al., 1997, Science; Holroyd & Coles, 2002, Psychol. Rev.; Chavarriaga et al., 2014, Front. Neurosci.).

## Quick Understanding

When using a brain–computer interface to control a cursor, a user may intend to move right but see the cursor move left. There are at least three levels here: whether the system has correctly decoded the intention, whether the user notices that the output is inconsistent with the goal, and whether the user's nervous system produces recordable error-related activity. The three levels need not hold simultaneously. If the user does not see the feedback, an algorithmic error may exist while the user's error monitoring does not occur. Conversely, even if the interface executes correctly, unexpected speed, delay, or environmental change may make the user feel that the outcome does not match expectations.

Prediction error is not limited to failure: unexpectedly receiving a reward, feeling greater resistance than expected, or a correct outcome turning out better than expected may all produce nonzero prediction error. Error monitoring is also not limited to expectancy violations; for example, competing responses, action-rule violations, and post-error control adjustments all fall within its research scope. The value of BCI lies in using partially observable neural activity to assess interaction outcomes, rather than directly reading a definite "error label" (Chavarriaga et al., 2014, Front. Neurosci.; Yeung et al., 2004, Psychol. Rev.).

## Conceptual Definitions and Boundaries

| Concept | Reference object | Key distinction |
| --- | --- | --- |
| Prediction error (PE) | Expected outcome and actual observation | May have positive or negative direction; does not require behavioral failure. |
| Sensory prediction error (SPE) | Predicted sensory consequences of an action and actual sensory feedback | Not equivalent to endpoint deviation from the task goal. |
| Reward prediction error (RPE) | Obtained reward or updated value and prior expectation | Depends on value, time, and model definition. |
| Task error | Actual task outcome and specified goal | The goal comes from the task and is not necessarily an internal prediction. |
| Response error | A made response that violates task rules | A behavioral label that may not be noticed by the subject. |
| Error monitoring / performance monitoring | Internal evaluation of actions, conflict, and outcomes | A cognitive process, not a particular waveform. |
| ErrP (error-related potential) | Error-related event-related potential | Encompasses EEG responses across many paradigms; should not be uniformly equated with ERN. |
| Neural decoding error | Difference between decoder output and an independent reference label | A system evaluation quantity; cannot directly substitute for the user's subjective judgment. |

Basis: (Schultz et al., 1997, Science; Tseng et al., 2007, J. Neurophysiol.; Chavarriaga et al., 2014, Front. Neurosci.).

This note covers cognitive and computational principles. The acquisition, component measurement, classifiers, reinforcement learning, and error-correction control strategies for specific signals such as ERN and FRN are separate related knowledge objects. Prediction error here is also not equivalent to the prediction loss of a machine-learning model on a test set; the latter can be used for external evaluation without necessarily corresponding to any biological learning signal.

## Core Principles and Key Properties

### Expectations, Actual Observations, and Reference Frames

The sign convention "actual minus predicted" is used consistently. Let $o_t$ be the actual observation at time $t$, and $\hat o_{t|t-1}$ be the prediction formed using only prior information; then:

$$
e_t=o_t-\hat o_{t|t-1}.
$$

If $o_t$ is position (cm), $e_t$ is in cm; if it is velocity (m/s), the unit is m/s; each component of a vector error should retain its corresponding physical unit. The norm, square, and sign of an error represent magnitude, cost, and direction, respectively, and cannot be substituted for one another.

If the task goal is $o_t^*$, a task error can be defined separately as $e_t^{\mathrm{task}}=o_t-o_t^*$. The two coincide only when the prediction exactly equals the goal. For example: if the cursor is expected to move 4 cm, the target distance is 5 cm, and the actual movement is 4 cm, then the prediction error is zero while the task error is −1 cm. If the expected movement is 4 cm and the actual movement is 5 cm, the task is completed while the prediction error is 1 cm. These values are only a demonstration of the definitions.

Equally important is the information set used when forming expectations. If expectations are recomputed after feedback appears and that value is then used to explain neural activity before feedback, prediction, posterior inference, and retrospective evaluation become confounded. For experimental dissociation of sensory prediction error from task performance error, see (Tseng et al., 2007, J. Neurophysiol.; Morehead et al., 2017, J. Cogn. Neurosci.).

### Reward Prediction Error and Temporal Credit Assignment

In a simplified single-step reward-learning model, let $r_t$ be the actual reward and $V_t$ the previously expected reward:

$$
\delta_t=r_t-V_t,\qquad V_{t+1}=V_t+\alpha\delta_t.
$$

$\alpha$ is a dimensionless learning rate, usually taken as $0\le\alpha\le1$ in simplified models; $r,V,\delta$ share the same reward/utility scale. If 3 units were expected and 5 units were obtained, the error is +2; it is zero when the outcome fully matches expectation. This form describes how new outcomes calibrate expectations and is not a fixed learning rate directly measurable in the human body.

In the standard formulation of temporal-difference (TD) value learning:

$$
\delta_t=r_{t+1}+\gamma V(s_{t+1})-V(s_t).
$$

$s_t$ is the task state, and $\gamma$ is the discount factor, usually $0\le\gamma<1$ (in finite horizons it can also be 1 under corresponding conditions). The predicted value of the subsequent state incorporates future reward into the current update. This is the standard TD error convention (Sutton & Barto, 2018, Reinforcement Learning). The error depends on the chosen value function and state representation; the same outcome can produce different errors under different learning histories.

(Schultz et al., 1997, Science) linked the responses of primate midbrain dopamine neurons to reward prediction and learning theory. The mathematical model here is a computational-level description, not a direct conversion of the firing of every dopamine neuron. (Schultz, 2016, Nat. Rev. Neurosci.) also discussed an early broad detection component of the response and a subsequent value-related component; not all salience responses, movement-related activity, or neurotransmitter concentration changes can be generalized into a single scalar RPE.

### Sensory Prediction Error and Action Consequences

Before receiving sensory feedback, the motor system can use motor commands and state information to predict their consequences. Let $x_t$ be the estimated body state and $u_t$ the motor command, with models $\hat f,\hat g$ representing the prediction:

$$
\hat x_{t+1}=\hat f(x_t,u_t),\qquad
\hat y_{t+1}=\hat g(\hat x_{t+1}),\qquad
e^{\mathrm{SPE}}_{t+1}=y_{t+1}-\hat y_{t+1}.
$$

Here $y$ is the actual sensory observation comparable to the prediction, such as visual position or a proprioceptive variable. Different sensory modalities cannot be subtracted directly without defining coordinates and scales. Sensory delays also require that prediction and actual feedback correspond to the same physical event, rather than simply being aligned by computer receipt time.

Sensory prediction error may drive calibration of internal models and may also participate in immediate action correction, but across-trial adaptation and online correction are distinct processes. Tseng et al. studied this dissociation using reaching-movement conditions in which online correction was or was not permitted; Morehead et al. further studied sensory deviations dissociated from task performance (Tseng et al., 2007, J. Neurophysiol.; Morehead et al., 2017, J. Cogn. Neurosci.). Related state-estimation and multisensory-integration mechanisms are covered by "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]]" in this batch.

### Prediction Error Magnitude, Surprise, and Uncertainty

The physical magnitude of an error is not equal to its probabilistic surprise. For discrete outcomes, the self-information given the predictive information $\mathcal H_t$ can be written as:

$$
\mathcal S(o_t)=-\log_2 p(o_t\mid\mathcal H_t).
$$

The unit is bit. This expression comes from Shannon's definition of self-information; for relevant background, see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Information Entropy and Mutual Information|Information Entropy and Mutual Information]]." For example, visual outcomes with the same deviation can have different probabilities under a highly stable predictive model and under a predictive model with broad uncertainty. Continuous outcomes require defining probability density, coordinate scale, or appropriate discretization; the logarithm of a density cannot be treated directly as surprise comparable across units.

In an ideal model with Gaussian prediction residuals and a positive-definite covariance $\Sigma$, the standardized squared residual is $e_t^\top\Sigma^{-1}e_t$, which is dimensionless. This is a statistical model's expression of error scale and does not prove that the brain computes all cognitive errors with this formula. For learning increments, a larger error also need not make learning grow without bound linearly; for the experimental counterexample reported by (Morehead et al., 2017, J. Cogn. Neurosci.), see below.

### Functional Components of Error Monitoring

Task performance monitoring can be decomposed into several functional questions that need not be implemented by separate brain regions:

| Component | Information that needs to be distinguished |
| --- | --- |
| Pre-action monitoring | Whether there are competing responses, rule conflicts, or high error risk. |
| Post-action internal monitoring | Whether the actually executed response conforms to known rules. |
| External feedback evaluation | Whether system outcomes, rewards, and environmental states match expectations. |
| Error awareness | Whether the subject can report or become aware of the error. |
| Subsequent control adjustment | Whether speed, attentional allocation, action strategy, or value estimates change. |

(Holroyd & Coles, 2002, Psychol. Rev.) proposed a theory linking reinforcement learning signals to medial frontal error processing. (Yeung et al., 2004, Psychol. Rev.) explained ERN generation in terms of response conflict, focusing especially on competition between the correct response and the executed error response after an error. These are explanatory frameworks rather than a single established formula for potential generation.

(Steinhauser et al., 2008, J. Exp. Psychol. Hum. Percept. Perform.) compared models against error-reporting behavior in choice-reaction tasks, with results favoring a monitoring account based on internal response correction. This result constrains the specific behavioral mechanism of error reporting but is insufficient to refute all conflict-related brain activity. Explaining ERP waveforms, explaining reporting behavior, and explaining subsequent learning should be distinguished.

### Electrophysiological Correlates and Event Locking

| Correlate | Typical event and representation | Interpretive boundary |
| --- | --- | --- |
| ERN/Ne | Response-locked; frontocentral negative deflection about 50–100 ms after errors in speeded-choice tasks | Timing and distribution depend on task and measurement conditions; not an inevitable response to all errors. |
| Pe (error positivity) | Later centroparietal positive activity after errors | Related to error awareness but not a single readout of consciousness. |
| FRN (feedback-related negativity) | External feedback-locked; classic reviews describe medial frontal feedback-related negative activity around 200–300 ms | Positive–negative feedback differences and component naming depend on baseline, waveform overlap, and analytic conventions. |
| Frontal midline theta | Low-frequency oscillatory activity in frontal regions and its event-related changes | Related to control demands; can also appear in non-error conditions such as conflict and surprise. |
| Interaction ErrP | Related potential when the user notices that a machine/interface outcome is wrong | Must be verified for the specific task; not equivalent to response-locked ERN. |

Basis: (Chavarriaga et al., 2014, Front. Neurosci., Section 2; Cavanagh & Frank, 2014, Trends Cogn. Sci.). All timings in the table are typical ranges described in reviews, not detection thresholds, fixed individual latencies, or universal component definitions.

An ERP is a potential representation obtained by aligning and averaging across repeated trials; the prediction score of a single-trial classifier is a different statistic. Mistaking feedback-locked ERPs for user-button-locked ones changes the object of observation. Scalp spatial distribution is not equivalent to a single cortical source, and frontocentral potentials cannot directly prove a particular computational process in the anterior cingulate cortex. Power, phase consistency, and ERP amplitude also have different definitions.

### Probabilistic Relation from Neural Monitoring to Machine Error Correction

If $E$ denotes a true error defined independently by the system and $D$ denotes an ErrP detector alarm, then sensitivity is $s=P(D=1\mid E=1)$ and specificity is $c=P(D=0\mid E=0)$. Let the original interface's error probability be $\pi$; under a fixed two-class distribution:

$$
P(E=1\mid D=1)=
\frac{s\pi}{s\pi+(1-c)(1-\pi)}.
$$

The formula follows from Bayes' rule and holds when the denominator is nonzero. Even with high sensitivity and specificity, a low base error rate can mean that many alarms arise from correct trials. Assuming $\pi=0.05,s=c=0.90$, the probability of a true error after an alarm is about 32.1%. This is a mathematical example, not an experimental ErrP result.

If, purely as an illustration of an ideal binary command, we assume that an alarm always flips the original command and that flipping has no other failure or time cost, the residual error rate is $\pi(1-s)+(1-\pi)(1-c)$. In real multi-class interaction, detecting an error does not provide the identity of the correct target; undoing, reselecting, or confirming incurs additional costs. Detection metrics and ultimate task benefit should be evaluated separately.

## Relationship to Brain–Computer Interfaces

| Application stage | Value of error monitoring | Object of independent validation |
| --- | --- | --- |
| Active BCI command output | Provides additional feedback from the user about an anomalous selection | Whether neural detection identifies events the user genuinely considers erroneous. |
| Passive BCI | Estimates the operator's evaluation of machine behavior | Task context and label validity when no active command occurs. |
| Adaptive decoding | Uses feedback as possible weak supervision | Label noise, drift, and long-term stability after updates. |
| Robotic control | Evaluates deviations in actions such as reaching and grasping | Whether sensory feedback and action-task error are dissociated. |
| Closed-loop cognitive control | Studies control demands and post-error adjustments | Neural activity, behavioral change, and causal mechanisms require independent confirmation. |

ErrP is a candidate observation in the user–machine feedback chain, not an absolute ground truth of decoder error. For high-risk outputs, absence of a detected ErrP cannot be taken to mean the command is correct; auxiliary confirmation and independent safety mechanisms are systems-engineering issues (Chavarriaga et al., 2014, Front. Neurosci.).

## Key Studies and Evidence

### Different Theories of Reward and Error Monitoring

(Schultz et al., 1997, Science) brought together neurophysiological and computational-learning evidence showing that dopamine activity can have response properties related to expectation differences. (Holroyd & Coles, 2002, Psychol. Rev.) explained ERN via reinforcement learning and medial frontal processing. (Yeung et al., 2004, Psychol. Rev.) supported the conflict account through computational modeling and experimental studies. The three operate at different levels: dopamine neuronal value responses, scalp ERPs, and internal model variables cannot be directly equated. This verification was at the abstract level, and no specific neuron counts or unverified experimental parameters are supplied.

### Dissociation of Sensory Prediction Error from Task Error

(Tseng et al., 2007, J. Neurophysiol.) compared healthy controls and individuals with hereditary cerebellar ataxia on reaching tasks under visuomotor perturbations. Both the no-online-correction and online-correction-permitted conditions contained visual error information. Adaptation in healthy controls did not increase when online correction was allowed, and cerebellar patients were impaired in both adaptation conditions; abnormalities in correction ability cannot fully explain the adaptation deficit. This supports that cerebellar-dependent adaptation in this task is related to sensory prediction error rather than necessarily depending on online correction.

(Morehead et al., 2017, J. Cogn. Neurosci.) used a clamped visual feedback paradigm in which feedback was task-irrelevant and its direction was independent of actual movement; implicit motor adaptation was still observed even when participants were instructed to ignore the feedback. Its adaptation rate and magnitude did not grow correspondingly with deviation magnitude across the fairly wide error range examined. This result does not support the view that all adaptation is simple linear error updating. Only the abstract was verified here, and the result is not extrapolated to reward learning or all sensory modalities.

### Error-Related Potentials in Simulated Brain–Machine Interaction

(Ferrez & Millán, 2008, IEEE Trans. Biomed. Eng.) studied ErrPs after interface feedback errors in simulated brain–computer/human–machine interaction experiments with 5 healthy volunteers; single-trial average recognition rates were 83.5% for correct trials and 79.2% for error trials, and the classifier was trained on data recorded as early as 3 months before. These two percentages are category-specific recognition rates, not the raw command accuracy of the interface or overall performance after error correction.

The study shows that machine feedback errors can be an object of neural detection and provides some evidence of usability across time. The sample is small and a simulated BCI was used, so this does not establish long-term benefit in clinical home settings, for arbitrary feedback modalities, or for all patients. The complete PubMed abstract was verified.

## Applicability Limits and Uncertainties

- For prediction error, the reference model, timing, variables, signs, and physical units must first be specified; poor observed outcomes alone cannot establish an internal prediction.
- The same error rate can correspond to different subjective expectations, and external feedback errors and action execution errors may involve different neural processes.
- Error awareness, conflict monitoring, reward evaluation, and cognitive control have related but not fully identical electrophysiological representations; the above evidence does not support a universal single neural marker of error.
- A significant difference in an event-related average does not automatically equal a real-time identifiable single-trial feature; stimuli, movement, eye movements, and feedback timing can all confound the signal.
- BCI error-detection performance is affected by class priors, feedback comprehensibility, labels, task, and cross-session shift. Detector false alarms may instead disrupt correct commands.
- A theoretical error signal does not prove that some reinforcement-learning update mechanism has been validated in the brain or in a particular system.
- Interpretation of the reported studies should retain experimental conditions and sample limitations; error monitoring cannot serve as an independent criterion for clinical consciousness or safety status.

## Related Nodes

Sensorimotor integration: prediction of action consequences and sensory error; attention and selective attention: conflict and control demands; information entropy and mutual information: probabilistic surprise; covariate shift and concept drift: transfer of error-detection models. ErrP, ERN, feedback-related potentials, and reinforcement learning are separate related topics whose formal node paths remain to be verified.

## References

| In-text citation | Authors/institutions, year, and title | Journal/publication information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Schultz et al., 1997, Science | Schultz W, Dayan P, Montague PR. A neural substrate of prediction and reward | 275(5306):1593–1599 | https://doi.org/10.1126/science.275.5306.1593 | Review of theoretical and physiological research; verified PubMed abstract | Theoretical link between primate dopamine activity and reward prediction error; does not prove all dopamine activity encodes reward error. |
| Schultz, 2016, Nat. Rev. Neurosci. | Schultz W. [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Dopamine\|Dopamine]] reward prediction-error signalling: a two-component response | 17(3):183–195 | https://doi.org/10.1038/nrn.2015.26 | Review; verified abstract | Early nonselective detection and subsequent value-related components of the dopamine response. |
| Holroyd & Coles, 2002, Psychol. Rev. | Holroyd CB, Coles MGH. The neural basis of human error processing: reinforcement learning, dopamine, and the error-related negativity | 109(4):679–709 | https://doi.org/10.1037/0033-295X.109.4.679 | Theoretical and experimental research; verified abstract | Reinforcement-learning account of error monitoring; not the only ERN mechanism. |
| Yeung et al., 2004, Psychol. Rev. | Yeung N, Botvinick MM, Cohen JD. The neural basis of error detection: conflict monitoring and the error-related negativity | 111(4):931–959 | https://doi.org/10.1037/0033-295X.111.4.931 | Computational model and human studies; verified abstract | Conflict-monitoring model and its relation to ERN and N2; does not exclude other mechanisms. |
| Steinhauser et al., 2008, J. Exp. Psychol. Hum. Percept. Perform. | Steinhauser M, Maier M, Hübner R. Modeling behavioral measures of error detection in choice tasks: response monitoring versus conflict monitoring | 34(1):158–176 | https://doi.org/10.1037/0096-1523.34.1.158 | Model comparison and human studies; verified abstract | Under specific flanker conditions, behavioral error reports favor the response-monitoring account. |
| Chavarriaga et al., 2014, Front. Neurosci. | Chavarriaga R, Sobolewski A, Millán JDR. Errare machinale est: the use of error-related potentials in brain-machine interfaces | 8:208 | https://doi.org/10.3389/fnins.2014.00208 | Review; verified Section 2 of the PMC full text | Scope of ERN, Pe, FRN, observed errors, and BCI research; time windows are not universal thresholds. |
| Ferrez & Millán, 2008, IEEE Trans. Biomed. Eng. | Ferrez PW, Millán JDR. Error-related EEG potentials generated during simulated brain-computer interaction | 55(3):923–929 | https://doi.org/10.1109/TBME.2007.908083 | Original human study; verified full abstract | 5 healthy volunteers, simulated interface, single-trial correct and error recognition rates; not a real clinical application trial. |
| Tseng et al., 2007, J. Neurophysiol. | Tseng YW, Diedrichsen J, Krakauer JW, Shadmehr R, Bastian AJ. Sensory prediction errors drive cerebellum-dependent adaptation of reaching | 98(1):54–62 | https://doi.org/10.1152/jn.00266.2007 | Original human study; verified abstract | Distinguishes online motor correction from sensory prediction error; reaching task and cerebellar ataxia conditions. |
| Morehead et al., 2017, J. Cogn. Neurosci. | Morehead JR, Taylor JA, Parvin DE, Ivry RB. Characteristics of Implicit Sensorimotor Adaptation Revealed by Task-irrelevant Clamped Feedback | 29(6):1061–1074 | https://doi.org/10.1162/jocn\_a\_01108 | Original human study; verified abstract | Task-irrelevant clamped feedback induces implicit adaptation; adaptation need not be linear in error magnitude. |
| Cavanagh & Frank, 2014, Trends Cogn. Sci. | Cavanagh JF, Frank MJ. Frontal theta as a mechanism for cognitive control | 18(8):414–421 | https://doi.org/10.1016/j.tics.2014.04.012 | Review; verified abstract and publication identity | Candidate mechanism linking frontal midline theta to cognitive control demands; not an error-exclusive marker. |
| Sutton & Barto, 2018, Reinforcement Learning | Sutton RS, Barto AG. Reinforcement Learning: An Introduction, 2nd ed. | MIT Press; ISBN 9780262039246; Chapter 6 | https://mitpress.mit.edu/9780262039246/reinforcement-learning/ | Textbook; verified publisher edition and relevant course formulas | Temporal-difference learning; the text uses the convention of indexing reward after transition as r\_{t+1}; not physiological model validation. |
