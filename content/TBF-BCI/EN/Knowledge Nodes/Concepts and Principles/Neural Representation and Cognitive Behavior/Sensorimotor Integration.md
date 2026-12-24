---
publish: true
type: concept
title: Sensorimotor Integration
description: The process by which the nervous system combines sensory feedback, motor commands, and internal state predictions to estimate body and environmental states, organize goal-directed action, and adapt; covers reliability weighting, internal models, feedback control, and bidirectional BCI.
aliases:
- Sensorimotor integration
- Sensory-motor integration
- Sensorimotor integration
- Perceptual-motor integration
review_status: needs_review
agent: GPT-6.2
---

# Sensorimotor Integration

> **One-sentence definition:** Sensorimotor integration is the process by which the nervous system combines external and self-generated sensory information, motor commands, and their predicted consequences to form task-relevant state estimates, regulate movement, and support subsequent adaptation (Wolpert et al., 1995, Science; Shadmehr et al., 2010, Annu. Rev. Neurosci.).

## Quick Understanding

Reaching out to pick up a cup is not a one-way motor output. Vision provides the positions of the cup and hand, senses related to muscles, joints, and skin provide limb state information, and touch upon contact helps determine whether the object has been grasped. The nervous system also needs to estimate the consequences of action before feedback arrives, so that it can keep adjusting under changing conditions.

For a BCI user controlling a robotic arm, decoded motor neural signals can drive an external actuator, but information about the actuator's contact, slip, or force may not return through the original bodily sensory pathways. Visual feedback can support control in some tasks, yet it is not necessarily sufficient to replace touch and other state information. Restoring certain sensorimotor relationships through artificial feedback is an important research goal of bidirectional BCIs (Flesher et al., 2021, Science). That artificial feedback improves a task does not mean that all functions of the natural sensory system have been restored.

## Conceptual Definition and Boundaries

| Concept | Primary object | Distinction |
| --- | --- | --- |
| Sensorimotor integration | Interaction among sensation, state prediction, and motor commands | Not only sensory fusion, but also the action–feedback loop. |
| Multisensory integration | Combination of information from multiple sensory modalities or cues | Can occur in perceptual tasks that produce no movement. |
| Proprioception | Senses of body position, movement, force, effort, etc. | One source of information for sensorimotor integration. |
| Motor control | Organizing action according to goals and states | Includes but is not limited to sensory feedback and state estimation. |
| Sensory prediction error (SPE) | Difference between actual and predicted sensory consequences | Potential learning and updating information; not equivalent to the integration process. |
| Motor adaptation | Adjustment of motor output and predictive relationships after repeated experience | Not equivalent to real-time correction within a single movement. |
| Bidirectional BCI | Interface architecture that includes both neural information reading and feedback writing | A class of engineered systems that realize artificial sensorimotor loops. |

Basis: (Wolpert et al., 1995, Science; Proske & Gandevia, 2012, Physiol. Rev.; Shadmehr et al., 2010, Annu. Rev. Neurosci.; O'Doherty et al., 2011, Nature).

This note maintains the basic principles of normal and artificial sensorimotor loops and does not merge all sensory integration, motor learning, motor imagery, or neuromodulation into a single concept. Device design, stimulation parameters, rehabilitation protocols, and complete closed-loop decoding algorithms are maintained by their respective independent nodes.

## Core Principles and Key Properties

### Information sources and their functional division of labor

| Information source | Task-relevant content | Main limitations |
| --- | --- | --- |
| Vision | External goals, positions, movement, and contact cues of limbs or actuators | Occlusion, coordinate transformations, and feedback delay. |
| Proprioception | Information related to limb position, movement, force, effort, etc. | Multiple receptors and central information jointly participate; not equivalent to joint-angle encoding. |
| Cutaneous touch | Sensations related to contact, pressure, and object surfaces | Depends on location, contact conditions, and sensory pathways. |
| Vestibular information | Cues related to body balance and head motion | Does not directly provide all limb-end states. |
| Motor-command-related information | Possible state and sensory changes after a movement is issued | Prediction depends on internal models; external forces, fatigue, etc. can make predictions inaccurate. |
| Task goals and experience | Behavioral outcomes and expectations that need to be maintained | Goals, actual states, and priors are different quantities. |

Proprioception is not a single sense of position. Proske & Gandevia (2012, Physiol. Rev.) include body position, movement, force, effort, and weight sensations in their discussion and note that receptors in skin, muscle, and joints can all participate in the relevant information. Its function cannot be summarized by a single receptor type or a single afferent pathway.

### Distributed loops from afferent information to action

Sensory and motor pathways do not have only a two-stage "sensory cortex—motor cortex" relationship. Functionally, the integration loop can be understood as follows: peripheral and external information enters sensory pathways, state information and task requirements are combined in distributed neural networks, and motor commands act on the body via descending pathways; body–environment interactions produce new feedback. The brainstem, spinal cord, cortex, and cerebellum can all participate in regulation at different scales.

In particular, one needs to distinguish sensory encoding, state estimation, action selection, control commands, and learning. A neural region may participate in multiple computations, and one computation may be distributed across multiple regions. Tseng et al. (2007, J. Neurophysiol.) studied people with cerebellar dysfunction, providing evidence for the cerebellum's dependence of reaching adaptation, but one cannot infer from this that all sensorimotor integration is completed only in the cerebellum.

### Internal models: forward prediction and inverse mapping

An internal model is a concept in motor control theory used to describe the nervous system's internal representation of the dynamic relationships of the body and environment.

- Forward model: predicts the subsequent state or sensory outcome from the current state and motor command.
- Inverse model: estimates the motor command that can achieve a desired state change or motor outcome.
- State estimation: forms an estimate of the current state, which cannot be fully observed directly, using predictions and feedback.
- Feedback policy: converts information such as the estimated state and the goal into the current control output.

Wolpert et al. (1995, Science) provided evidence for internal models through hand-position estimation experiments; Shadmehr et al. (2010, Annu. Rev. Neurosci.) emphasize the significance for forward models of feedback noise, delay, and changes in body dynamics. Forward and inverse models are different functional mappings; they do not require that the actual nervous system contain two computation modules with clear boundaries that are independently localizable.

Representing body or actuator dynamics as a discrete-time state space gives:

$$
x_{k+1}=f(x_k,u_k,d_k)+w_k,\qquad
y_k=g(x_k)+v_k.
$$

$x_k$ denotes the actual state vector, which may include position (m), velocity (m/s), etc.; $u_k$ is the control input, $d_k$ is an external influence, and $w_k,v_k$ are process and observation errors. Sensory feedback delay can be described by the simplified discrete form $y_k=g(x_{k-\ell})+v_k$, where $\ell$ is the number of delayed samples. Real biological pathways have multiple conduction delays and state dependencies and need not conform to a fixed-step assumption.

The forward estimate uses $\hat x_{k+1|k}=\hat f(\hat x_{k|k},u_k)$, and the corresponding sensory prediction is $\hat y_{k+1|k}=\hat g(\hat x_{k+1|k})$. Once feedback is obtained, the difference between actual sensation and the corresponding prediction can be used for updating. The concept of an efference copy of a motor command refers to command-related information available for computations such as central prediction; it is not a measurement of actual limb movement.

### Reliability weighting of prediction and feedback

For the same scalar state $s$, suppose two sensory cues $y_1=s+\epsilon_1,y_2=s+\epsilon_2$ are both unbiased, with independent noise of known variances $\sigma_1^2,\sigma_2^2>0$. Use a linear estimate with weights summing to 1:

$$
\hat s=w_1y_1+w_2y_2,\qquad w_1+w_2=1.
$$

If the goal is to minimize estimation variance, the weights are normalized by precision (the inverse of variance):

$$
w_i=\frac{\sigma_i^{-2}}{\sigma_1^{-2}+\sigma_2^{-2}},\qquad
\operatorname{Var}(\hat s)=(\sigma_1^{-2}+\sigma_2^{-2})^{-1}.
$$

Under conditions of independent Gaussian observation noise, known variances, and the same latent quantity, this is also the corresponding maximum-likelihood estimate. Weights are dimensionless, and variance has units of the square of the state unit. The visual–haptic study of Ernst & Banks (2002, Nature) used cue variances to explain sensory weights under different conditions.

Mathematical example: if the variance of visual position estimation is 4 cm² and that of another independent sensory cue is 1 cm², the ideal weights are 0.2 and 0.8, and the fused estimate variance is 0.8 cm². These values are not fixed human visual or proprioceptive weights.

If observation errors are correlated, inverse-variance weighting for independent noise is no longer generally optimal; if the two cues actually belong to different objects or events, combining them into one state estimate may also produce errors. If cues have systematic bias, minimum variance is not equivalent to minimum mean squared error. The cross-modal study of Hillis et al. (2002, Science) also shows that information combination and complete loss of single-cue information need not coincide.

### Dynamic state estimation and temporal alignment

An example of linear Gaussian state estimation is:

$$
x_{k+1}=Ax_k+Bu_k+w_k,\qquad y_k=Cx_k+v_k.
$$

$A,B,C$ are defined matrices, and the process and measurement noise covariances are $Q,R$, respectively. Let $\hat x_k^-$ be the prediction before feedback and $P_k^-$ the prediction error covariance; the measurement innovation is:

$$
\nu_k=y_k-C\hat x_k^-.
$$

Under the conditions of standard independent noise, a correct model, and invertible innovation covariance, the Kalman state update is:

$$
K_k=P_k^-C^\top(CP_k^-C^\top+R)^{-1},\qquad
\hat x_k^+=\hat x_k^-+K_k\nu_k.
$$

This expression shows how the relative reliability of prediction and observation affects the update: when measurement noise increases, the update usually relies more on prediction; when prediction uncertainty increases, measurements may play a greater role. In the multidimensional case the gain is a matrix and cannot simply be interpreted as a single uniform percentage for each sensory modality.

The above is a standard engineering framework related to the optimal state estimation ideas used by Wolpert et al. (1995, Science); it does not mean that the experiment directly recorded the nervous system computing the above matrices item by item, nor that all neural integration uses linear Gaussian algorithms. For related concepts see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Observability and Identifiability|Observability and Identifiability]]": whether a state can be determined from a measurement history and how an estimator updates are two different questions.

Feedback delay causes temporal correspondence errors. If the state prediction at time $k$ is subtracted from physical feedback at time $k-\ell$, the resulting difference may be merely a temporal offset during normal movement. Closed-loop BCIs also contain delays from sensors, data acquisition, decoding, actuators, and feedback presentation, which must be recorded separately.

### Feedback control, task goals, and redundancy

Closed-loop control requires not only estimating the current state but also deciding, based on the goal, which deviations should be corrected. For example, the goal of grasping a cup usually concerns outcomes such as whether contact is stable and whether the object drops, and does not require every joint trajectory to be identical every time.

A stochastic optimal feedback control framework can formulate the problem as:

$$
J(\pi)=E\left[\sum_{k=0}^{T-1}
\ell(x_k,u_k,x_k^*)+\ell_T(x_T,x_T^*)\right],
\qquad u_k=\pi_k(\hat x_k).
$$

$\pi_k$ is the control policy, $\ell,\ell_T$ are stage and terminal costs, and $x_k^*$ denotes the goal; the expectation is over state and control uncertainty. Cost is a chosen objective measure whose units and weights depend on the model definition. If a state deviation does not affect the task goal, strictly correcting it may bring no benefit; important deviations require effective feedback.

Todorov & Jordan (2002, Nat. Neurosci.) proposed explaining task-relevant corrections and variability in redundant dimensions through stochastic optimal feedback control. It is a theoretical framework linking behavior and computation; it does not prove that all human movements are globally optimal, nor does it require BCIs to restore all physiological degrees of freedom to achieve effective control.

### Sensory prediction error, online correction, and adaptation

For the same movement, one can distinguish:

- Within-movement correction: changing the control output before the current movement is complete.
- Cross-trial adaptation: adjusting subsequent movements or predictions based on prior experience.
- Explicit strategy: the user actively changes goals, aiming direction, or control method.
- Implicit adaptation: a motor-learning component that need not be explained by reportable strategy changes.

A scalar model used only to illustrate finite-step updating is:

$$
a_{n+1}=A_ra_n+B_re_n.
$$

$a_n$ is the adaptation state on trial $n$, $e_n$ is the defined error signal, $A_r$ is the retention coefficient, and $B_r$ is the error sensitivity coefficient. If $a,e$ are both angles, the coefficients are dimensionless. The sign of the error must match the state definition; this single-state form is used to illustrate retention and error sensitivity. The two-state study of Smith et al. (2006, PLoS Biol.) distinguished a fast-learning but weakly retaining process from a slow-learning but strongly retaining process, and verified spontaneous recovery under zero-error feedback after washout (Smith et al., 2006, PLoS Biol.). This is model and behavioral evidence, not evidence that two neural systems have been uniquely localized. The model does not require that error magnitude and learning amount be linearly related over an arbitrary range.

Tseng et al. (2007, J. Neurophysiol.) provided evidence that sensory prediction error and online correction can be dissociated in reaching movements. Morehead et al. (2017, J. Cogn. Neurosci.) further found that task-irrelevant clamped feedback can also induce implicit adaptation, and that its error–learning relationship is not linear growth over an arbitrary range. Prediction error and its cognitive meaning are maintained by "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Prediction Error and Error Monitoring|Prediction Error and Error Monitoring]]".

### Encoding and closed-loop mapping of artificial sensory feedback

In a bidirectional BCI there are at least four distinct variables:

$$
s_{\rm neural}\longrightarrow u_{\rm device}
\longrightarrow x_{\rm device}
\longrightarrow y_{\rm feedback}.
$$

$s_{\rm neural}$ is the actually recorded signal, $u_{\rm device}$ is the decoded control command, $x_{\rm device}$ is the true actuator state, and $y_{\rm feedback}$ is the feedback representation returned to the user. Feedback may be delivered visually, auditorily, by cutaneous vibration, through other non-invasive pathways, or via neural stimulation in specific clinical research. Actual user experience still requires distinguishing discriminable sensation, interpretable encoding, state estimation, and task-control benefit.

Artificial touch can convey contact or object information, but sensory location, spatial resolution, naturalness, dynamic range, and latency may not match natural touch. More feedback channels may also increase information competition or learning burden. If neural stimulation is used to provide feedback in research, one must also independently separate stimulation artifacts from genuine recordings and demonstrate the correspondence between feedback content and control effects (O'Doherty et al., 2011, Nature; Flesher et al., 2021, Science).

## Relation to Brain–Computer Interfaces

| Scenario | Significance of sensorimotor integration | Validation boundary |
| --- | --- | --- |
| Invasive continuous-movement BCI | Uses neural population information to drive an external actuator and continuously adjust based on feedback | Accurate output trajectories do not prove that all neural states have been restored. |
| Bidirectional tactile BCI | Supplements actuator state cues such as contact and object information | Being able to produce sensation is not the same as being able to complete the task. |
| Motor imagery and rehabilitation BCI | Links active attempt with visual, mechanical, or sensory feedback | Activity related to immediate feedback is not the same as long-term motor function improvement. |
| Adaptive interface | The user learns the mapping while the decoder may also update | Human–machine co-adaptation is not the same as pure neural drift. |
| Neural motor learning research | Manipulates the neural activity–actuator mapping to study learnable relationships | A specific experimental mapping does not represent all everyday motor control. |

Sadtler et al. (2014, Nature) used a closed-loop BCI that manipulated the mapping from neural activity to cursor velocity to study learning constraints, showing that artificial interfaces can serve as experimental tools for studying neural population activity and adaptation. For rehabilitation and functional recovery, within-task control performance and independent clinical functional outcomes must be recorded separately.

## Key Studies and Evidence

### Internal models and multisensory reliability

Wolpert et al. (1995, Science) had participants perform arm movements in a dark environment with applied external forces, studying hand-position estimation after movement ended and how errors changed over time. The results support an explanation based on internal state estimation from movement-related and sensory information. The abstract has been verified; experimental participant counts and model parameters not checked item by item are not added here.

Ernst & Banks (2002, Nature) separately measured variability in visual and haptic height estimation, built a maximum-likelihood fusion model, and found that the model resembled human behavior in visual–haptic tasks. This experiment supports the computational explanation of reliability weighting, not that it is necessarily optimal in all multisensory tasks. Hillis et al. (2002, Science) further compared two within-vision cues with visual–haptic cross-modal combination and found that the former showed loss of single-cue information, whereas the latter did not show the same mandatory fusion. This indicates that one must distinguish whether fusion occurs, optimality, and single-cue accessibility. All abstracts verified.

### Experimental dissociation of motor correction and adaptation

Tseng et al. (2007, J. Neurophysiol.) compared reaching movements with and without opportunities for online correction in healthy individuals and participants with cerebellar ataxia, finding that correction opportunity did not fully explain the adaptation difference between the two groups, supporting a role for sensory prediction error in this adaptation. The clamped-feedback study of Morehead et al. (2017, J. Cogn. Neurosci.) provides another kind of experimental evidence for dissociating task error from implicit adaptation. These results are limited to the respective tasks, study conditions, and participants and cannot prove that any type of motor learning is driven by a single error signal (abstracts verified).

### Animal brain–machine–brain tactile exploration

In a closed-loop study of two monkeys, O'Doherty et al. (2011, Nature) controlled a virtual actuator through primary motor cortex activity and delivered artificial tactile information via microstimulation of somatosensory cortex. The animals could use artificial texture differences to identify among three visually identical virtual objects; recording and stimulation were time-multiplexed to handle mutual interference. This study demonstrates that under specific animal conditions artificial sensory information can be incorporated into active exploration; it is not evidence of natural touch restoration in humans.

### Functional performance of human bidirectional BCI

Flesher et al. (2021, Science) added tactile sensations evoked by cortical stimulation to an existing visual-feedback baseline in one tetraplegic participant. In upper-limb function assessment, the median time per task decreased from 20.9 s to 10.2 s, with the main change coming from reduced time spent in grasp attempts.

This result provides direct human evidence that artificial touch has task-functional value; the sample is only 1 person and cannot be extrapolated to all users or to all feedback methods halving task time. Task time is also not the same as long-term independent-living outcomes at home. The abstract is verified here; no stimulation protocol is given.

### Learning constraints of closed-loop mappings

Sadtler et al. (2014, Nature) manipulated the mapping between neural population activity and cursor velocity in rhesus monkey cursor BCIs. Animals more easily learned mapping changes within the existing low-dimensional activity structure (intrinsic manifold), whereas they had more difficulty adapting to changes requiring activity outside the manifold. The authors linked this difference to constraints of existing neural network structure; the conclusions mainly concern learning on a timescale of hours and cannot be extended to claim that long-term training can never produce new activity patterns (abstracts verified).

## Applicable Limitations and Uncertainties

- Sensorimotor integration is a distributed function and should not be directly determined as an overall state from a single cortical activity, power change, or single behavioral performance.
- Internal models, optimal feedback control, and reliability weighting are computational frameworks supported by experimental evidence, but they do not constitute the only neural implementation.
- Different cues may correspond to different objects, positions, times, and coordinates; one must first confirm comparable state variables before discussing fusion.
- Ideal minimum-variance formulas rely on assumptions such as unbiasedness, independence, and known noise. Conflicting cues, bias, and correlated noise require separate analysis.
- Online correction, cross-trial learning, explicit strategy, and long-term rehabilitation are not the same outcome.
- The effects of artificial sensory feedback are limited by encoding interpretability, feedback latency, individual neural state, decoding quality, and task demands.
- Animal exploration, single-case human functional assessment, and long-term clinical validation are different levels of evidence; sample details that have not been obtained are not fabricated.
- This node does not provide stimulation parameters or professional clinical operating protocols.

## Related Nodes

Prediction error and error monitoring: sensory error and task error; observability and identifiability: structural boundaries of state estimation; covariate shift and concept drift: human–machine co-adaptation; attention and selective attention: selection of task-relevant information. The formal node paths for motor control, motor adaptation, sensory feedback, and bidirectional BCI are pending verification.

## References

| Citation in text | Authors/institution, year, and title | Journal/publication information | DOI/permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Wolpert et al., 1995, Science | Wolpert DM, Ghahramani Z, Jordan MI. An internal model for sensorimotor integration | 269(5232):1880–1882 | https://doi.org/10.1126/science.7569931 | Original human study; abstract verified | Hand-position estimation after movement in a dark environment and external force manipulation; supports the internal model framework. |
| Shadmehr et al., 2010, Annu. Rev. Neurosci. | Shadmehr R, Smith MA, Krakauer JW. Error Correction, Sensory Prediction, and Adaptation in Motor Control | 33:89–108 | https://doi.org/10.1146/annurev-neuro-060909-153135 | Review; publisher abstract verified | Feedback delay and noise, forward models, and adaptation; does not represent all motor control mechanisms. |
| Proske & Gandevia, 2012, Physiol. Rev. | Proske U, Gandevia SC. The proprioceptive senses: their roles in signaling body shape, body position and movement, and muscle force | 92(4):1651–1697 | https://doi.org/10.1152/physrev.00048.2011 | Review; abstract verified | Multiple types of proprioceptive information and peripheral receptors. |
| Ernst & Banks, 2002, Nature | Ernst MO, Banks MS. Humans integrate visual and haptic information in a statistically optimal fashion | 415(6870):429–433 | https://doi.org/10.1038/415429a | Original human study; abstract verified | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] weighting in visual and haptic height estimation; the mathematical model applies under specific conditions. |
| Hillis et al., 2002, Science | Hillis JM, Ernst MO, Banks MS, Landy MS. Combining sensory information: mandatory fusion within, but not between, senses | 298(5598):1627–1630 | https://doi.org/10.1126/science.1075396 | Original human study; abstract verified | Differences in single-cue information retention for within-modality and cross-modal fusion. |
| Todorov & Jordan, 2002, Nat. Neurosci. | Todorov E, Jordan MI. Optimal feedback control as a theory of motor coordination | 5(11):1226–1235 | https://doi.org/10.1038/nn963 | Theoretical and behavioral experiment; abstract verified | Task-relevant corrections, variability in redundant directions, and stochastic optimal feedback control. |
| Tseng et al., 2007, J. Neurophysiol. | Tseng YW, Diedrichsen J, Krakauer JW, Shadmehr R, Bastian AJ. Sensory prediction errors drive cerebellum-dependent adaptation of reaching | 98(1):54–62 | https://doi.org/10.1152/jn.00266.2007 | Original human study; abstract verified | Dissociating online motor correction from sensory prediction error; reaching movements and cerebellar ataxia conditions. |
| Morehead et al., 2017, J. Cogn. Neurosci. | Morehead JR, Taylor JA, Parvin DE, Ivry RB. Characteristics of Implicit Sensorimotor Adaptation Revealed by Task-irrelevant Clamped Feedback | 29(6):1061–1074 | https://doi.org/10.1162/jocn\_a\_01108 | Original human study; abstract verified | Task-irrelevant clamped feedback induces implicit adaptation; adaptation and error magnitude need not be linear. |
| O'Doherty et al., 2011, Nature | O'Doherty JE et al. Active tactile exploration using a brain-machine-brain interface | 479(7372):228–231 | https://doi.org/10.1038/nature10489 | Original animal study; abstract verified | 2 monkeys, three visually identical virtual objects, artificial touch, and the motor closed loop. |
| Flesher et al., 2021, Science | Flesher SN et al. A brain-computer interface that evokes tactile sensations improves robotic arm control | 372(6544):831–836 | https://doi.org/10.1126/science.abd0380 | Original human study; abstract verified | Effect of tactile feedback on task time in 1 tetraplegic participant. |
| Sadtler et al., 2014, Nature | Sadtler PT et al. Neural constraints on learning | 512(7515):423–426 | https://doi.org/10.1038/nature13665 | Original animal study; abstract verified | Learning differences inside versus outside the intrinsic manifold in closed-loop BCI; hour-scale experiments. |
| Smith et al., 2006, PLoS Biol. | Smith MA, Ghazizadeh A, Shadmehr R. Interacting adaptive processes with different timescales underlie short-term motor learning | 4(6):e179 | https://doi.org/10.1371/journal.pbio.0040179 | Original human study and model; abstract verified | Two processes with different error sensitivity and retention rates, and spontaneous recovery after washout; not the only neural mechanism. |
