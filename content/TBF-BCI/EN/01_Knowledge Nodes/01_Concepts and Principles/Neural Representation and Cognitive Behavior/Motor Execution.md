---
publish: true
aliases:
  - Motor execution
  - Movement execution
  - ME
  - actual motor execution
  - overt movement
  - action execution
title: Motor Execution
description: The distributed neuromuscular process that transforms action goals and motor commands into actual motor output, covering descending pathways, population coding and dynamics, sensory feedback, behavioral measurement, and the explanatory boundaries of BCI motor output.
created: 2026-12-18T18:02:37.765Z
---

# Motor Execution

> **One-sentence definition:** Motor execution (ME) is the process by which the nervous system regulates effectors through motor-related networks, descending pathways, and local motor circuits to transform action goals into actual movement or force output; in the BCI context, a distinction must be drawn between the human body's natural movement and the movement of external devices driven by neural decoding (Purves et al., 2001, Neuroscience; Lemon, 2008, Annu. Rev. Neurosci.; Hochberg et al., 2012, Nature).

## Quick Understanding

When a person reaches for an object, the action goal must change muscle activity, joint torques, and body state through neural control. Before the action actually occurs, motor-related brain areas may already produce preparatory activity; while the movement is underway, feedback from vision, proprioception, and touch also needs to be integrated. After reaching the target, movement termination and contact state may likewise bring new neural activity.

If a spinal cord injury limits the natural motor pathways, movement intention and some movement-related cortical activity may still persist. A BCI can decode control signals from this activity to drive the actual movement of a robotic arm. Thus in such experiments both the user's movement attempts and the robot's motor execution can occur at the same time, but the robot's completion of a grasp cannot directly be called restoration of the user's natural hand movement (Hochberg et al., 2012, Nature).

## Conceptual Definition and Boundaries

This article mainly addresses goal-directed voluntary movement execution, while also considering its connections with reflexes, local circuits, and feedback. Motor execution can include active tasks with no obvious displacement, such as isometric force output; whether displacement occurs is not the sole criterion for all motor control tasks.

| Concept | Actual object | Interpretive boundary |
| --- | --- | --- |
| Motor intention | The state of desiring to produce a certain action or outcome | A descending command may not yet have been issued. |
| Motor plan | The organization of action goals, timing, and control structure | May be formed before movement occurs. |
| Motor preparation | Neural activity and state before movement onset | Does not require that corresponding EMG has already been produced. |
| Motor attempt (attempted movement) | Attempting to actually complete an action | May have residual EMG or no visible movement at all. |
| Motor execution (ME) | Actively producing actual movement/force output | The effector, movement conditions, and actual measurement should be specified. |
| Motor imagery (MI) | Internally simulating an action, usually without requiring corresponding overt execution | Partially shares networks with ME, but is not equivalent. |
| Action observation (AO) | Watching the actions of another person or an agent | Can produce sensorimotor-related activity; does not prove that the observer executes. |
| Passive movement | The body is moved by an external force | Sensory input and voluntary motor commands may be dissociated. |
| BCI device movement | Decoded signals drive a mechanical or virtual effector through a controller | Cannot be directly equated with restoration of natural movement. |

Sources: (Hardwick et al., 2018, Neurosci. Biobehav. Rev.; Szameitat et al., 2012, NeuroImage; Kaufman et al., 2014, Nat. Neurosci.; Hochberg et al., 2012, Nature).

Motor execution is an actual neurobehavioral process; a "motor execution task", by contrast, is an experimental condition established by the researcher through movement instructions, goals, timing, and measurement conventions. This article does not elaborate on surgery, rehabilitation stimulation parameters, decoder training, or complete motor biomechanics algorithms.

## Core Principles and Key Properties

### Distributed Network from Action Goal to Motor Output

| Functional level | Representative neural structure or object | Function that must be distinguished |
| --- | --- | --- |
| Goal and selection | Premotor and other frontal–parietal related networks, basal-ganglia-related circuits | Task rules, selection, and preparation. |
| Cortical motor control | Primary motor cortex (M1) and interconnected motor areas | Population activity, descending regulation, and sensory-feedback-related responses. |
| Coordination and calibration | Connections between the cerebellum, cortex, and brainstem | Dynamics prediction, timing, and error-related adjustment. |
| Descending pathways | Corticospinal tract, corticobulbar pathways, and other brainstem descending systems | Voluntary fine movement, posture, and local-circuit regulation. |
| Local motor circuits | Local neurons and sensory afferents in the spinal cord and brainstem | Muscle-group coordination, reflexes, and rhythmic activity. |
| Final neuromuscular output | Lower motor neurons, neuromuscular junctions, and muscle fibers | Actual muscle recruitment, tension, and mechanical movement. |
| Sensory feedback | Peripheral sensory pathways and related central networks | Action consequences, state estimation, and online adjustment. |

Sources: (Purves et al., 2001, Neuroscience; Lemon, 2008, Annu. Rev. Neurosci.).

This table is a functional decomposition, not a strictly serial unidirectional command chain. M1 plays an important role in fine voluntary movement, yet it cannot be assumed that any movement is commanded independently by M1. The brainstem, spinal cord, and other central systems participate in the control of posture, rhythm, coordination, and so on. Lemon's review especially emphasizes that descending motor control comes from the operation of the whole network, not from a simple model in which the brain issues unidirectional commands to the spinal cord.

### Motor Units, Muscle Activity, and Force Output

A motor unit consists of one α motor neuron and the skeletal muscle fibers it innervates. Muscle force is influenced by the motor units involved and their firing timing, muscle length and contraction velocity, fatigue, external load, and other factors. Lower motor neurons constitute the final common pathway from multiple central motor pathways to skeletal muscle (Purves et al., 2001, Neuroscience).

Surface electromyography (EMG) measures an aggregate representation of muscle electrical activity and cannot be directly equated with muscle mechanical force; mechanical force, in turn, need not produce displacement. For example, isometric contraction can exhibit detectable EMG and force output while joint position changes very little. Conversely, passive movement driven by an external force can produce obvious displacement without requiring active muscle commands.

Therefore experimental recordings should distinguish at least neural signals, EMG, mechanical force, and kinematics. In people with motor disorders, absence of visible movement does not mean there is no movement attempt or residual motor command; nor does residual EMG automatically establish that the task-specified action has been achieved.

### Kinematic and Dynamic Variables

Kinematics describes position, velocity, acceleration, and so on, without directly specifying the forces that produce movement; dynamics considers the relations among mass, inertia, force and torque, and movement.

For a continuous-time position vector $p(t)$:

$$
v(t)=\frac{dp(t)}{dt},\qquad a(t)=\frac{d^2p(t)}{dt^2}.
$$

The SI units of $p$, $v$, and $a$ are m, m/s, and m/s², respectively. If position is obtained from discrete or noisy data, numerical differentiation amplifies part of the high-frequency noise; filtering and time alignment for velocity estimation must be specified.

A simplified rigid-body multi-joint dynamics expression is:

$$
M(q)\ddot q+C(q,\dot q)\dot q+g(q)
=\tau+\tau_{\rm ext}.
$$

$q$ denotes generalized joint coordinates, $M$ is the inertia matrix, $C\dot q$ denotes the corresponding velocity-related term, $g$ is the gravity term, and $\tau$ and $\tau_{\rm ext}$ are active and external generalized forces/torques; for rotational degrees of freedom the torque unit is N·m. The above is a generic schematic of a mechanical model, not human body dynamics directly fitted in any particular neural study, and it does not include all muscle, soft-tissue, and friction properties.

The same joint movement can be produced by different combinations of muscle synergies and torques; the same EMG pattern may also yield different movement outcomes under different loads and postures. Therefore using neural features to predict position, velocity, torque, or EMG constitutes four different tasks, and the prediction accuracy of one cannot be taken as evidence that the remaining variables have been reliably decoded.

### Directional Tuning and Population Coding

Classic motor cortex studies in macaque reaching tasks found that the firing rates of some neurons vary systematically with movement direction (Georgopoulos et al., 1982, J. Neurosci.). A cosine-type model can serve as a simplified illustration:

$$
r_i(\theta)=b_i+k_i\cos(\theta-\theta_i^*).
$$

$r_i$ is the mean firing rate of neuron $i$ in a specified time window (Hz), $b_i$ is the baseline, $k_i$ is the modulation amplitude (Hz), $\theta$ is the two-dimensional movement direction, and $\theta_i^*$ is the preferred direction under this model (rad). This is an idealized representation of directional tuning; it does not guarantee that real cells follow a fixed cosine model for arbitrary speeds, postures, targets, or loads, and the parameter ranges must also ensure the physical plausibility of the predicted firing rates.

The population vector idea can be written as:

$$
\mathbf P=\sum_{i=1}^N w_i\mathbf d_i.
$$

$\mathbf d_i$ is the unit vector of the neuron's preferred direction, and $w_i$ is a weight derived from its activity change. If $\mathbf P\ne0$, its direction can be taken as a population-level prediction. The weighting and normalization scheme depend on the specific study; the equation itself does not define a physical unit for movement speed. Georgopoulos et al. (1986, Science) reported that in three-dimensional movement the population vector direction agreed with movement direction, providing a classic research basis for population coding.

Directional tuning and correlation with decoding do not automatically establish causal mechanisms. A neuron's association with movement direction may also be influenced by posture, target, muscle activity, and task state. Large-scale population activity may also contain structure that is hard to explain by a single kinematic variable.

### Neural Population Dynamics

From a dynamical-systems perspective, motor cortex population activity can be described as a state that evolves over time. Let $z(t)$ be the low-dimensional neural population state and $u(t)$ the task- and feedback-related input:

$$
\dot z(t)=F(z(t),u(t)),\qquad r(t)=G(z(t)).
$$

$r(t)$ is the measured or modeled neural activity, and $F,G$ are the chosen dynamics and observation mappings; here no unique physiological coordinates or dimensionality are presupposed for the neural state. Motor output can be generated by a readout related to this state.

Churchland et al. (2012, Nature) reported in a macaque reaching study that although single reaches are not periodic movements, population neural activity can nevertheless display brief yet pronounced oscillatory structure, whose amplitude and phase are related to movement preparation state. This finding provides a route to understanding complex single-cell responses through population dynamics; it does not mean that all motor behaviors are periodic movements, nor does it prove that oscillations at the same frequency in scalp EEG reflect the same population state.

Population coding and the dynamical-systems perspective can coexist: population activity may carry information that predicts kinematic variables while its own temporal structure reflects dynamical network computation. The fact that a decoder can predict movement direction does not warrant asserting that all neural computation is merely static coding.

### Motor Preparation and the Output Null Space

During movement preparation, motor-related areas may already be markedly active, yet muscles do not necessarily produce corresponding output immediately. Kaufman et al. (2014, Nat. Neurosci.), in macaque research, used a population readout to explain how preparatory activity cancels out at the model's output layer.

Let $\mathbf r$ be the change in population neural activity, with a linear readout approximated as $\mathbf m=W\mathbf r$. If:

$$
W\delta\mathbf r=0,
$$

then $\delta\mathbf r$ lies in the null space of this readout matrix and produces no change in the model output. Directions that have a nonzero effect on the corresponding readout belong to the output-potent directions. Here $\mathbf m$ is a defined model output and is not required to be a complete muscle state, and $W$ is not a known whole-brain anatomical connectivity matrix.

This framework shows that neural activity does not necessarily lead to movement just by being stronger; the population structure of activity and its relation to output pathways are crucial. The output null space is a concept defined relative to a chosen model and recorded data; it cannot be used to conclude that preparatory activity has no functional significance, or that all motor imagery uses the same null-space mechanism.

### Feedback Regulation and Task-Related Correction

Motor execution is not a completely open-loop process that sends a command once. Sensory feedback from actual movement can contribute to estimating body state, goal error, and external perturbations. Because of sensory delays and noise, prediction and feedback can jointly influence control; related mechanisms are maintained under "Sensorimotor Integration".

Optimal feedback control theory emphasizes that the multiple degrees of freedom involved in coordinating movement should serve the task outcome. Todorov & Jordan (2002, Nat. Neurosci.) start from motor redundancy and action variability to discuss how the same behavioral goal can be achieved by different trajectories or action combinations. In the model, directions deviating from the goal and directions that do not affect task outcome carry different costs.

Thus variation among repeated actions does not automatically indicate execution failure. Comparing only moment-by-moment joint trajectories with some template may overlook that the actual goal has already been achieved. Shared control of a BCI robotic arm may also change the degrees of freedom and error costs, so it should be made explicit which outputs are directly controlled by the user and which are supplemented by automatic control.

### Interpretive Levels of EEG, MEG, ECoG, and Intracortical Recordings

| Observation | Motor-execution-related representation | Cannot be directly inferred |
| --- | --- | --- |
| EEG/MEG | Preparation- and execution-related potentials, sensorimotor rhythm ERD/ERS | Single-neuron firing or the precise magnitude of actual descending commands. |
| ECoG/LFP | Local population electrical activity and band-specific changes | Single-neuron identity or complete muscle output. |
| Intracortical spike recordings | Local neural population firing and temporal patterns | Whole-brain state or all motor degrees of freedom. |
| EMG | Muscle electrical activity and recruitment-related changes | Muscle mechanical force, intention, or a unique explanation of cortical activity. |
| Motion capture/force sensing | Actual position, velocity, contact, and force output | Source of neural commands and learning mechanisms. |

Pfurtscheller & Lopes da Silva (1999, Clin. Neurophysiol.) distinguished event phase-locked potentials from band-specific ERD/ERS. Pfurtscheller et al. (2003, Neurosci. Lett.) studied the brief beta synchronization after movement ended in self-paced finger movements and discussed its possible local-inhibition explanation. That explanation is a mechanistic hypothesis proposed by the authors; any increase in beta power should not be directly labeled as motor cortex inhibition.

For positive same-scale baseline power $P_0$, adopting the activity-minus-baseline convention:

$$
ER_{\%}(t)=100\frac{P(t)-P_0}{P_0}.
$$

Negative values represent a decrease in power and positive values an increase. The sign convention for ERD in the literature may be opposite; the calculation convention must be recorded. Sensorimotor rhythm modulation does not occur only during execution; AO, MI, passive movement, and other tasks may also induce changes. Thus ERD alone cannot independently confirm that a limb has actually moved.

### Event Timing and Actual Behavioral Labels

A motor experiment can have multiple time points: cue onset, start of preparation, movement-allowed signal, EMG onset, mechanical movement onset, contact, target arrival, and movement end. They should not be merged into a single "movement onset" event.

They can be defined separately as:

$$
RT_{\rm EMG}=t_{\rm EMG}-t_{\rm cue},\qquad
RT_{\rm kin}=t_{\rm kin}-t_{\rm cue}.
$$

$t_{\rm cue}$ is the specified cue event, and $t_{\rm EMG}$ and $t_{\rm kin}$ are EMG onset and kinematic onset defined by thresholds or other criteria. Time units are s or ms. The difference between the two RTs reflects the timing difference under the corresponding measurement definitions; it is not purely neural conduction time and may include threshold, device filtering, mechanical processes, and synchronization errors.

Supervision labels for actual execution should come from independent kinematic, EMG, force, or task-success measurements. For patients unable to execute overtly, cue labels can define the attempt condition but cannot be directly interpreted as movement that actually occurred. Pre-movement decoding evaluation must not use information generated only by post hoc movement or feedback; otherwise it cannot represent real-time prediction capability.

## Relationship to Brain-Computer Interfaces

| BCI direction | Value of motor execution | Independent object of verification |
| --- | --- | --- |
| Motor tasks in healthy people | Establish the relation between neural activity and measurable movement | Confirm that classification is not driven solely by EMG or movement artifacts. |
| Movement intention decoding | Use movement goals, action timing, etc. as supervision information | Cross-condition transfer and applicability to attempt/imagery. |
| Robotic arm control | Neural signals generate external-device commands | Commands, actual device motion, automatic assistance, and user task success. |
| FES/exoskeleton | Combine detected movement-related states with assistive actions | Stimulation or mechanical output, sensory feedback, and voluntary contribution. |
| Rehabilitation research | Evaluate unassisted movement ability and functional change after training | Distinguish natural recovery, compensation, learning, and immediate assistance. |
| Bidirectional BCI | Feed external actuator states back to the user | Feedback perception, control outcomes, and long-term benefits. |

Natural motor execution, the user's movement attempt, and the machine's actual movement can exist at different system locations. A successful invasive BCI does not need to restore the original spinal descending pathways to achieve external-device control; the value of the corresponding functional substitution should not be denied because of the different goal of natural movement restoration.

## Key Studies and Evidence

### Single-Neuron Directional Tuning and the Population Vector

Georgopoulos et al. (1982, J. Neurosci.) recorded motor cortex activity in macaques performing a two-dimensional, 8-direction reaching task (45° between adjacent directions). Of 606 cells related to proximal arm movement, 323 were active in the task and analyzed in detail, of which 241 (74.6%) had firing rates with systematic directional modulation. The denominator of this proportion is the 323 cells analyzed in detail, not all 606 recorded cells, nor a proportion of neurons across the entire motor cortex.

Georgopoulos et al. (1986, Science) further studied population coding of three-dimensional direction and reported that the sum of weighted preferred-direction vectors could predict actual movement direction. Both findings support that population activity contains movement information; neither is proof of universal calibration-free decoding across tasks (abstracts verified).

### Population Dynamics and Preparatory Activity

Churchland et al. (2012, Nature) described brief oscillatory structure of population activity during reaching and linked it to movement preparation state, providing an experimental basis for a dynamical-systems explanation. Kaufman et al. (2014, Nat. Neurosci.) separately found, in macaques preparing to move while remaining still, that preparatory activity cancels out at the selected population-readout layer, proposed the output null space framework, and discussed communication between premotor areas and M1. Neither proves that a single recorded spike can be directly converted into muscle contraction, nor do they extend the relevant models into the sole mechanism of all movements (abstracts verified).

### Neural Evidence for Execution, Imagery, Observation, and Passive Movement

Hardwick et al. (2018, Neurosci. Biobehav. Rev.) included 142 motor execution experiments (2302 participants) in an imaging synthesis and compared them with motor imagery and observation, noting that the three task classes share parts of premotor, parietal, and somatosensory networks, but differ importantly in recruitment of motor cortex and subcortical structures.

Szameitat et al. (2012, NeuroImage) compared four wrist-movement-related conditions within the same individuals in 21 healthy participants and conducted an exploratory study in 5 people with severe hemiparesis. The results indicate differences between modalities and between activation patterns in patients and healthy participants. A model trained on actual execution by healthy people cannot be assumed usable for patients' movement attempts without independent validation.

### Post-Movement Beta Activity

Pfurtscheller et al. (2003, Neurosci. Lett.) reported in a study of human self-initiated, self-timed finger movements that brief beta synchronization appeared after movement ended, observable both in contralateral hand-related areas and in midline areas, with synchronization in midline areas arising earlier. Based on localization, the authors proposed an SMA-related explanation and discussed possible inhibitory processes. The study provides evidence for timing-related signals at movement end; it does not prove that every action shows the same beta time course or that every beta increase reflects inhibition.

### Single-Channel EEG Movement-Related Potentials and Joint Evaluation

A 2015 single-channel movement-related cortical potential study (Jochumsen et al., 2015, J. Neural Eng.) included 15 healthy participants executing and imagining palmar grasp, plus 5 stroke patients attempting the same action. The abstract reports that about 75% of movements were detected 100 ms before calibrated movement onset, and about 60% of movements were correctly classified according to the specified force and speed level; when detection and classification were evaluated jointly, about 45% of movements were correctly detected and classified.

The three percentages belong to different evaluation stages; a detection rate or conditional classification rate cannot be taken as the success rate of the complete system. For imagery and patient attempts, the specific onset event definition and data segmentation were not sufficiently given in the abstract obtained this time, so 100 ms is not interpreted as a uniform lead time for real movement occurrence in patients without movement. The study demonstrates feasibility under specific single-channel study conditions, not clinical deployment validation.

### Human Robotic Arm Movement and Tactile Feedback

Hochberg et al. (2012, Nature) studied two participants with long-standing tetraplegia, using 96-channel intracortical microelectrode arrays to record motor cortex population activity and control a robotic arm to perform three-dimensional reaching and grasping. One participant used the robotic arm to complete a coffee-drinking task about 5 years after implantation. The abstract explicitly states that speed and accuracy are not yet comparable to natural arm movements of people without motor impairment. This evidence supports that movement-related cortical activity can be used for functional substitution by external devices; it does not represent restoration of natural limb function.

Flesher et al. (2021, Science) added artificial tactile feedback in one participant with tetraplegia. The median completion time for specified upper-limb tasks decreased from 20.9 s to 10.2 s, with the improvement mainly related to reduced time spent on grasp attempts. This single-participant human study shows that execution performance can be influenced by feedback information; it cannot provide an average improvement rate for all users, nor can it serve as direct evidence of motor learning retention after feedback is withdrawn (abstract verified).

## Applicability Limits and Uncertainties

- The definition of motor execution must specify the effector, active or passive condition, task goal, and actual output measurement.
- Movement-related neural activity can appear during preparation, attempt, imagery, and observation; the presence of activity does not prove that actual movement occurred.
- Population coding, dynamics, and output null space models all depend on recorded samples and task conditions and cannot be unconditionally generalized as mechanisms of the whole motor system.
- Actual movement introduces EMG, motion, eye movements, and sensory feedback, and classifiers may exploit signals unrelated to intention.
- Cue time, EMG onset, kinematic onset, and device output time need independent synchronization and cannot be interchanged.
- Kinematics, force, EMG, control commands, and clinical function are different measurement levels; correlation does not equal causation.
- For people with motor disorders, failure to observe natural output does not prove absence of intention; completion of a task by an external device also does not prove restoration of natural pathways.
- Feasibility in small human samples should be evaluated separately from long-term, safe, independent-living effects. This article does not provide individualized stimulation or clinical operating parameters.

## Related Nodes

Motor observation and motor learning: movement-related tasks and changes in ability; sensorimotor integration: feedback and internal models; prediction error and error monitoring: evaluation of action outcomes; time-domain and frequency-domain representation: quantification of neural and EMG signals. Formal node paths for motor imagery, movement attempt, movement-related cortical potentials, neural population dynamics, and movement decoding remain to be verified.

- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]]: the concept most often contrasted with execution; partially overlapping networks, with peripheral output absent.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]]: the state in which a genuine execution intention is blocked by paralysis; the pathological contrast for execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Neural Representation of Motor Planning and Motor Intention|Neural Representation of Motor Planning and Motor Intention]]: the prior stage and intention representation of execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation|Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation]]: mechanisms of mu/beta rhythm modulation during execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Action Observation|Action Observation]]: an alternative calibration route under conditions of no peripheral output.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Directional Tuning and Population Vector|Directional Tuning and Population Vector]]: the form of cortical coding of kinematic parameters during execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Neural Population Coding|Neural Population Coding]]: the principled framework for decoding execution signals.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Learning|Motor Learning]]: execution-experience-driven cortical plasticity.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]]: coupling of sensory feedback and motor commands during execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Neural Prosthesis|Neural Prosthesis]]: a downstream control device that takes execution features as reference.
- To be built: event-related desynchronization/synchronization (ERD/ERS; this library has not yet established an independent node).

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Purves et al., 2001, Neuroscience | Purves D, Augustine GJ, Fitzpatrick D et al., eds. Neuroscience, 2nd ed. Lower Motor Neuron Circuits and Motor Control / Neural Centers Responsible for Movement | Sinauer Associates, NCBI Bookshelf | https://www.ncbi.nlm.nih.gov/books/NBK10979/ | Neuroscience textbook; chapter main text and relevant sections verified | Local motor circuits, lower motor neurons, motor units; related section https://www.ncbi.nlm.nih.gov/books/NBK10995/. |
| Lemon, 2008, Annu. Rev. Neurosci. | Lemon RN. Descending pathways in motor control | 31:195–218 | https://doi.org/10.1146/annurev.neuro.31.060407.125547 | Specialist review; abstract verified | Multiple descending pathways and the whole motor network; not a unidirectional cortex-command model. |
| Georgopoulos et al., 1982, J. Neurosci. | Georgopoulos AP, Kalaska JF, Caminiti R, Massey JT. On the relations between the direction of two-dimensional arm movements and cell discharge in primate motor cortex | 2(11):1527–1537 | https://doi.org/10.1523/JNEUROSCI.02-11-01527.1982 | Original animal study; abstract verified | 8-direction reaching, detailed analysis of 323 cells, directional tuning; not all neurons. |
| Georgopoulos et al., 1986, Science | Georgopoulos AP, Schwartz AB, Kettner RE. Neuronal population coding of movement direction | 233(4771):1416–1419 | https://doi.org/10.1126/science.3749885 | Original animal study; abstract verified | Population vector and three-dimensional movement direction; task-specific. |
| Churchland et al., 2012, Nature | Churchland MM et al. Neural population dynamics during reaching | 487:51–56 | https://doi.org/10.1038/nature11129 | Original animal study; abstract verified | Brief, strongly oscillatory population structure during reaching, linked to preparation state. |
| Kaufman et al., 2014, Nat. Neurosci. | Kaufman MT, Churchland MM, Ryu SI, Shenoy KV. Cortical activity in the null space: permitting preparation without movement | 17(3):440–448 | https://doi.org/10.1038/nn.3643 | Original animal study; abstract verified | Output null space and preparatory activity; depends on the population readout model. |
| Todorov & Jordan, 2002, Nat. Neurosci. | Todorov E, Jordan MI. Optimal feedback control as a theory of motor coordination | 5(11):1226–1235 | https://doi.org/10.1038/nn963 | Theoretical study; abstract verified | Task goals and coordination of motor degrees of freedom; not a proof of universal optimality. |
| Pfurtscheller & Lopes da Silva, 1999, Clin. Neurophysiol. | Pfurtscheller G, Lopes da Silva FH. Event-related EEG/MEG synchronization and desynchronization: basic principles | 110(11):1842–1857 | https://doi.org/10.1016/S1388-2457(99)00141-8 | Review; abstract verified | Distinction between ERD/ERS and ERP, band specificity; not an AO-exclusive signal. |
| Pfurtscheller et al., 2003, Neurosci. Lett. | Pfurtscheller G, Woertz M, Supp G, Lopes da Silva FH. Early onset of post-movement beta electroencephalogram synchronization in the supplementary motor area during self-paced finger movement in man | 339(2):111–114 | https://doi.org/10.1016/S0304-3940(02)01479-9 | Original human study; abstract verified | Spatial and temporal pattern of post-movement beta synchronization in finger movement; the inhibitory interpretation is a hypothesis. |
| Hardwick et al., 2018, Neurosci. Biobehav. Rev. | Hardwick RM, Caspers S, Eickhoff SB, Swinnen SP. Neural correlates of action: Comparing meta-analyses of imagery, observation, and execution | 94:31–44 | https://doi.org/10.1016/j.neubiorev.2018.08.003 | Imaging meta-analysis; publisher abstract and web-page conclusions verified | Network overlap and differences among the three task classes; not single-neuron evidence. |
| Szameitat et al., 2012, NeuroImage | Szameitat AJ, Shen S, Conforto A, Sterr A. Cortical activation during executed, imagined, observed, and passive wrist movements in healthy volunteers and stroke patients | 62(1):266–280 | https://doi.org/10.1016/j.neuroimage.2012.05.009 | Human fMRI controlled study and exploratory patient study; abstract verified | 21 healthy participants and 5 people with severe hemiparesis; differences among tasks. |
| Hochberg et al., 2012, Nature | Hochberg LR et al. Reach and grasp by people with tetraplegia using a neurally controlled robotic arm | 485:372–375 | https://doi.org/10.1038/nature11076 | Original human study; abstract verified | Two participants with long-standing tetraplegia, 96-channel arrays, robotic arm control; not natural limb restoration. |
| Flesher et al., 2021, Science | Flesher SN et al. A brain-computer interface that evokes tactile sensations improves robotic arm control | 372(6544):831–836 | https://doi.org/10.1126/science.abd0380 | Original human study; abstract verified | 1 participant, task-time improvement related to tactile feedback; not a population effect. |
| Jochumsen et al., 2015, J. Neural Eng. | Jochumsen M, Niazi IK, Taylor D, Farina D, Dremstrup K. Detecting and classifying movement-related cortical potentials associated with hand movements in healthy subjects and stroke patients from single-electrode, single-trial EEG | 12(5):056013; PMID 26305233 | https://doi.org/10.1088/1741-2560/12/5/056013 | Original human study; abstract verified | 15 healthy participants and 5 stroke patients; detection and classification of execution/imagery/attempt. |
| (Kornhuber & Deecke, 1965, Pflugers Arch) | Kornhuber HH, Deecke L. 1965. Hirnpotentialänderungen bei Willkürbewegungen und passiven Bewegungen des Menschen: Bereitschaftspotential und reafferente Potentiale | Pflugers Arch 284(1):1-17 | 10.1007/BF00412364 | Original observation (EEG, healthy people) | Bibliographic-level verification: the discovery paper of the readiness potential; for specific component details refer to the Shibasaki & Hallett 2006 review. |
| (Deecke et al., 1969, Exp Brain Res) | Deecke L, Scheid P, Kornhuber HH. 1969. Distribution of readiness potential, pre-motion positivity and motor potential of the human cerebral cortex preceding voluntary finger movement | Exp Brain Res 7(2):158-168 | 10.1007/BF00235441 | Original observation (EEG, healthy people) | Bibliographic-level verification: spatiotemporal distribution of the BP components; as above, details follow the review. |
| (Pfurtscheller & Aranibar, 1977, Electroenceph Clin Neurophysiol) | Pfurtscheller G, Aranibar A. 1977. Event-related cortical desynchronization detected by power measurements of scalp EEG | Electroenceph Clin Neurophysiol 42(6):817-826 | 10.1016/0013-4694(77)90235-8 | Original observation (methodological paper) | Bibliographic-level verification: original paper on the ERD detection method; supports the title-level statement that "execution is accompanied by rhythm desynchronization". |
| (Jankelowitz & Colebatch, 2002, Exp Brain Res) | Jankelowitz SK, Colebatch JG. 2002. Movement-related potentials associated with self-paced, cued and imagined arm movements | Exp Brain Res 147(2):153-161 | 10.1007/s00221-002-1220-8 | Original observation (EEG, healthy people) | Bibliographic-level verification: comparison of MRCPs across self-paced, externally cued, and imagined conditions; supports the title-level statement that "endogenous and exogenous initiation timing differ". |
| (Gerardin et al., 2000, Cereb Cortex) | Gerardin E, Sirigu A, Lehéricy S, et al. 2000. Partially overlapping neural networks for real and imagined hand movements | Cerebral Cortex 10(11):1093-1104 | 10.1093/cercor/10.11.1093 | Original observation (PET, healthy people) | Bibliographic-level verification (including Crossref record and publisher page): partial overlap between execution and imagery networks; cited 777 times; used to support the core statement "overlapping but not equivalent". |
| (Pfurtscheller & Neuper, 1997, Neurosci Lett) | Pfurtscheller G, Neuper C. 1997. Motor imagery activates primary sensorimotor area in humans | Neurosci Lett 239(2-3):65-68 | 10.1016/S0304-3940(97)00889-6 | Original observation (EEG, healthy people) | Bibliographic-level verification: EEG evidence that imagery activates the primary sensorimotor area; cited 955 times; indicates that similarities and differences between imagery and execution signals require dedicated treatment. |
| (Shibasaki & Hallett, 2006, Clin Neurophysiol) | Shibasaki H, Hallett M. 2006. What is the Bereitschaftspotential? | Clinical Neurophysiology 117(11):2341-2356 | 10.1016/j.clinph.2006.04.025 | Review | Abstract-level verification: systematic review of BP components, generators, and clinical significance; cited 1105 times; used to support core statements on the temporal structure of execution. |
| (Shoham et al., 2001, Nature) | Shoham S, Halgren E, Maynard EM, Normann RA. 2001. Motor-cortical activity in tetraplegics | Nature 413(6858):793 | 10.1038/35101651 | Original observation (intracortical recording, tetraplegia) | Bibliographic-level verification: original report that motor cortex in tetraplegia retains activity for attempted movements; supports title-level statements only. |
| (Olsson, 2012, Exp Neurol) | Olsson CJ. 2012. Complex motor representations may not be preserved after complete spinal cord injury | Exp Neurol 236(1):46-49 | 10.1016/j.expneurol.2012.03.022 | Original observation (single-case fMRI) | Abstract-level verification (reusing the verification record of the [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement\|Attempted Movement]] node): the single case suggests that complex action representations may not be preserved after injury; does not constitute a general conclusion. |
| (Collinger et al., 2014, Front Integr Neurosci) | Collinger JL, Foldes S, Bindewald CN, et al. 2014. Motor-related brain activity during action observation: a neural substrate for electrocorticographic brain-computer interfaces after spinal cord injury | Front Integr Neurosci 8:17 | 10.3389/fnint.2014.00017 | Original observation (ECoG, healthy people + 1 participant with SCI) | Abstract-level verification (reusing the verification record of the [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement\|Attempted Movement]] node): action observation induces movement-related modulation consistent with execution; the SCI part is a single participant. |
| (Wodlinger et al., 2015, J Neural Eng) | Wodlinger B, Downey JE, Tyler-Kabara EC, et al. 2015. Ten-dimensional anthropomorphic arm control in a human brain-machine interface: difficulties, solutions, and limitations | J Neural Eng 12(1):016011 | 10.1088/1741-2560/12/1/016011 | Clinical trial (single case, iBCI) | Abstract-level verification (reusing the verification record of the [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement\|Attempted Movement]] node): ten-degree-of-freedom prosthetic arm control; used to support the statement "defining natural control by execution features". |
| (Neuper & Pfurtscheller, 2001, Clin Neurophysiol) | Neuper C, Pfurtscheller G. 2001. Evidence for distinct beta resonance frequencies in human EEG related to specific sensorimotor cortical areas | Clinical Neurophysiology 112(11):2084-2091 | 10.1016/S1388-2457(01)00661-7 | Original observation (EEG, healthy people) | Bibliographic-level verification: differences in beta rhythm resonance frequencies across sensorimotor areas; supports the title-level statement on spatial specificity of rhythm modulation. |
--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

> ## Incremental Supplement (original `运动执行_已完成` file, agent: (blank, discarded))
>
> This section is an independent piece of writing from another version; where it agrees with the text above, the two corroborate each other; differences are retained side by side for cross-checking.

> **One-sentence definition:** Motor execution (movement execution) refers to the process by which an individual actually produces motor output—motor commands issued by the central nervous system descend along the corticospinal tract, are converted via spinal motor neurons and neuromuscular junctions into muscle contraction, and form observable body movement (Shibasaki & Hallett, 2006, Clin Neurophysiol).

## Quick Understanding

Motor execution is the whole process by which "a command becomes an action": from motor planning and cortical readiness potential, through spinal conduction and muscle contraction, to the return of sensory feedback from muscles, joints, and skin, forming a complete loop. Its key differences from **motor imagery** (simulating an action in the brain without producing peripheral output) and **attempted movement** (intending to execute but with the peripheral pathway blocked by paralysis) both lie in whether peripheral motor output is present (Gerardin et al., 2000, Cereb Cortex; Shoham et al., 2001, Nature).

For BCI, motor execution is the origin for understanding motor decoding: the rhythm suppression and potential changes produced in cortex when healthy subjects execute movements (Pfurtscheller & Aranibar, 1977, Electroenceph Clin Neurophysiol) constitute the signal basis shared by motor imagery BCIs, movement reconstruction, action calibration, and other methods; BCI systems for many users with paralysis also use "imagining execution of the same action" or action observation as substitute training tasks (see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]], [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Action Observation|Action Observation]]).

## Conceptual Definition and Boundaries

**Working definition.** This library defines motor execution as: the process initiated by the central motor system, conducted through neural pathways, and ultimately producing peripheral muscle activity and real body displacement or deformation. Judgment relies on three elements holding simultaneously: a genuine execution intention exists; central commands descend completely; and observable peripheral motor output (EMG activity or actual movement) is produced. Execution includes both self-paced (endogenously initiated) movements and movements triggered by external stimuli (exogenous); the cortical preparation processes of the two differ systematically in timing and amplitude (Jankelowitz & Colebatch, 2002, Exp Brain Res).

**Distinctions from adjacent concepts.** The boundary with [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] lies in the peripheral outcome: imagery deliberately simulates an action but does not produce significant EMG-level output (Pfurtscheller & Neuper, 1997, Neurosci Lett); execution produces real movement. The boundary with [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]] lies in the integrity of the conduction chain: an attempt has genuine execution intention but the peripheral pathway is cut off by injury (Shoham et al., 2001, Nature); in execution the central–spinal–muscular chain is intact. The relation to [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Neural Representation of Motor Planning and Motor Intention|Neural Representation of Motor Planning and Motor Intention]] is that of a stage versus the whole: planning is the preceding stage of execution, and execution is the continuation of planning into peripheral output (Shibasaki & Hallett, 2006, Clin Neurophysiol). The three overlap considerably in central activation networks—imagery and execution share part of the cortical network but are not completely identical (Gerardin et al., 2000, Cereb Cortex)—but the dimension of peripheral output separates them.

**Applicable participants.** Motor execution as a control task appears in cortical mechanism research with healthy participants, motor decoding algorithm development, and the calibration and evaluation of BCI users with residual motor function; for completely paralyzed users it is usually replaced by imagery or attempt (see the next section).

## Core Principles and Key Properties

### 1. Temporal Structure of Execution: From Preparation to Feedback

Self-paced motor execution exhibits a clear temporal sequence in cortical electrical activity: starting about 2 seconds before movement, the supplementary motor area and primary motor area show a negative-going readiness potential (readiness potential, Bereitschaftspotential; Kornhuber & Deecke, 1965, Pflugers Arch); after movement initiation, potential components evolve rapidly, followed by movement-impulse and sensory-feedback-related components (Deecke et al., 1969, Exp Brain Res; Shibasaki & Hallett, 2006, Clin Neurophysiol). Externally triggered movements have a shorter and lower-amplitude readiness potential, differing in timing from endogenous initiation (Jankelowitz & Colebatch, 2002, Exp Brain Res). This temporal structure shows that "execution" is not an isolated event at the moment of movement but a continuous process spanning preparation—initiation—control—feedback.

### 2. Rhythm Modulation During Execution

Motor execution is accompanied by clear modulation of spontaneous rhythms in sensorimotor areas: during movement, mu (8–12 Hz) and beta (13–30 Hz) rhythms show event-related desynchronization (ERD), and after movement ends the beta rhythm briefly rebounds (event-related synchronization, ERS; Pfurtscheller & Aranibar, 1977, Electroenceph Clin Neurophysiol; Neuper & Pfurtscheller, 2001, Clin Neurophysiol). The spatial distribution of rhythm modulation corresponds to the body part moved, forming features readable by EEG, ECoG, and other channels.

### 3. Network Structure of Execution

Functional imaging shows that execution is accomplished by a distributed network: primary motor cortex, supplementary motor area, dorsal premotor area, basal ganglia, and cerebellum are core nodes, and network activation adjusts with task complexity and volition (Gerardin et al., 2000, Cereb Cortex; Shibasaki & Hallett, 2006, Clin Neurophysiol). The networks for execution and imagery overlap partially but are not equivalent: during execution, activation of primary motor cortex and primary sensory cortex is stronger and there is more peripheral-feedback-related activity, whereas imagery relies more on premotor and parietal components (Gerardin et al., 2000, Cereb Cortex). This "overlapping but not equivalent" pattern is the neural basis for why imagery or attempt can serve as substitute tasks for execution yet still require dedicated calibration.

### 4. Cortical Coding of Movement Parameters

During execution, motor cortex population activity continuously encodes kinematic parameters such as direction, amplitude, and speed (Georgopoulos et al., 1982, J Neurosci; see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Directional Tuning and Population Vector|Directional Tuning and Population Vector]], [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Neural Population Coding|Neural Population Coding]]). This type of coding retains structural similarity across execution, imagery, and attempt, which is why the same decoding method can transfer across tasks.

## Relationship to Brain-Computer Interfaces

Motor execution plays three roles in BCI. First, as a signal prototype: the ERD/ERS and movement-related potentials produced when healthy people execute movements are the signal source and algorithm-development baseline for motor imagery BCI and movement-reconstruction BCI (Pfurtscheller & Aranibar, 1977, Electroenceph Clin Neurophysiol; Pfurtscheller & Neuper, 1997, Neurosci Lett). Second, as a reference task for calibration and training: for users with residual motor function, actual execution can be used to synchronously label neural data and establish a decoding mapping, which is then transferred to imagery or attempt conditions; for some users with paralysis the system replaces the nonexecutable calibration with "observing execution of the same action" (Collinger et al., 2014, Front Integr Neurosci; see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Action Observation|Action Observation]]). Third, as an evaluation benchmark: the control performance of motor prostheses often takes the features of real movement (trajectory, time scale, degrees of freedom) as a reference for defining "natural" control (Wodlinger et al., 2015, J Neural Eng).

At the same time, the execution state itself can be used in reverse by BCI: execution-induced rhythm changes can serve as switch, classification, and continuous control signals, an application directly relevant to training scenarios for healthy people and users with residual function (see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation|Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation]]).

## Key Studies and Evidence (as needed)

**Foundations and reviews of execution electrophysiology.** Kornhuber and Deecke (1965, Pflugers Arch) first reported the readiness potential before self-paced movements, establishing the electrophysiological fact that "the cortex has already initiated preparatory processes before execution"; Shibasaki and Hallett (2006, Clin Neurophysiol) systematically reviewed the components, generators, and clinical applications of the BP. Both provide original and review evidence on the temporal structure of execution.

**Contrast between execution and imagery.** Gerardin et al. (2000, Cereb Cortex) used PET to directly compare execution and imagery of the same action, reporting partial network overlap and stronger primary motor and sensory cortex activation during execution; this is widely cited as key evidence for the boundary between the two concepts. Pfurtscheller and Neuper (1997, Neurosci Lett) reported at the EEG level that imagining hand movement likewise activates rhythm modulation in the primary sensorimotor area, supporting imagery as a substitute signal source for execution while also indicating that signal differences between the two require dedicated handling. Jankelowitz and Colebatch (2002, Exp Brain Res) compared movement-related potentials across self-paced, externally triggered, and imagined conditions, providing electrophysiological evidence that "execution has both endogenous and exogenous modes of initiation".

**Transfer of execution to paralyzed scenarios.** Studies of cortical activity in people with tetraplegia show that although peripheral output is absent, motor cortex still retains execution-type modulation for attempted movements (Shoham et al., 2001, Nature; see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]]); action-observation-induced movement-related modulation consistent with execution can support ECoG mapping in paralyzed users (Collinger et al., 2014, Front Integr Neurosci). These results indicate that the signal phenomena defined as execution are partially preserved without peripheral output, forming a premise for related BCI applications; however, the degree of preservation is affected by action complexity and post-injury experience and cannot be viewed as all-or-none (Olsson, 2012, Exp Neurol).

## Applicability Limits and Uncertainties

First, "execution" manifests differently across channels: EEG has relatively coarse spatial localization of rhythm modulation because of volume conduction, while ECoG and intracortical recordings have higher resolution; channel and recording method must be noted in cross-study comparisons. Second, the cortical overlap between execution and imagery is "partial" rather than "complete"; the two show systematic differences in primary motor cortex activation strength, peripheral feedback components, and rhythm time course (Gerardin et al., 2000, Cereb Cortex; Pfurtscheller & Neuper, 1997, Neurosci Lett), so treating imagery data as equivalent to execution data introduces systematic error. Third, endogenous and exogenous execution differ in readiness-potential timing and amplitude (Jankelowitz & Colebatch, 2002, Exp Brain Res); when interpreting "volition" or "intention timing", the two condition classes must not be conflated. Fourth, the execution–imagery comparison studies cited in this library mostly come from healthy participants; extrapolating conclusions directly to paralyzed populations requires considering post-injury cortical reorganization and action experience (Olsson, 2012, Exp Neurol). Fifth, some early classic papers (such as Kornhuber & Deecke, 1965) underwent bibliographic-level verification only; their specific numerical values and component details follow the review (Shibasaki & Hallett, 2006, Clin Neurophysiol).

## Related Nodes (as needed)

- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]]: the concept most often contrasted with execution; partially overlapping networks, with peripheral output absent.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]]: the state in which a genuine execution intention is blocked by paralysis; the pathological contrast for execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Neural Representation of Motor Planning and Motor Intention|Neural Representation of Motor Planning and Motor Intention]]: the preceding stage and intention representation of execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation|Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation]]: mechanisms of mu/beta rhythm modulation during execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Action Observation|Action Observation]]: an alternative calibration route under conditions of no peripheral output.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Directional Tuning and Population Vector|Directional Tuning and Population Vector]]: the form of cortical coding of kinematic parameters during execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Neural Population Coding|Neural Population Coding]]: the principled framework for decoding execution signals.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Learning|Motor Learning]]: execution-experience-driven cortical plasticity.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]]: coupling of sensory feedback and motor commands during execution.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Neural Prosthesis|Neural Prosthesis]]: a downstream control device that takes execution features as reference.
- To be built: event-related desynchronization/synchronization (ERD/ERS; this library has not yet established an independent node).
