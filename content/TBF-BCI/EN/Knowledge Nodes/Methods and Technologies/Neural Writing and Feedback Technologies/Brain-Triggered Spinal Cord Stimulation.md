---
publish: true
aliases:
  - Brain-triggered spinal cord stimulation
  - Brain-controlled spinal cord stimulation
  - Brain–spine interface
  - Brain–spinal interface
  - BSI
title: Brain-Triggered Spinal Cord Stimulation
description: Decoding motor intent from brain activity to trigger or continuously modulate spinal cord electrical stimulation, establishing a functional brain–spinal interface across the site of spinal cord injury to support motor assistance and neurorehabilitation research.
created: 2026-12-19T06:26:15.094Z
---

# Brain-Triggered Spinal Cord Stimulation

> **In one sentence:** Brain-triggered spinal cord stimulation uses brain-activity recording and motor-intent decoding to control electrical stimulation of spinal motor-related circuits, thereby establishing a functional brain–spinal connection outside the damaged descending pathway (Capogrosso et al., 2016, Nature; Lorach et al., 2023, Nature).

## Quick understanding

Spinal cord injury can interrupt or weaken brain control over circuits below the injury. However, spinal circuits below the lesion, sensory afferent pathways, and the peripheral neuromuscular system may retain usable function.

The basic idea of a brain–spine interface (BSI) is to record motor intent from the brain, decode it digitally, and use it to control spinal electrical stimulation, linking stimulation to the participant's attempted movement timing and movement goal. Spinal stimulation typically acts on neural circuits and related sensory afferent fibers rather than simply delivering a motor command directly to a muscle.

The technical chain can be summarized as:

**Motor intent → brain-signal acquisition → state and motor-parameter estimation → spinal stimulation control → spinal circuit and muscle response → sensory and behavioral feedback.**

This digital bridge can assist movement but is not equivalent to repaired spinal anatomy. Immediate functional improvement while using the system and neural changes after long-term training without the system must be evaluated separately.

## Method goals and applicable conditions

This node focuses on animal and human evidence in which cortical electrical activity controls epidural electrical stimulation (EES) of the spinal cord. Brain-triggered includes both initiating stimulation on discrete intent events and continuously modulating stimulation output from brain activity; the latter is not limited to a one-time on/off trigger.

| Object | Input or prerequisite | Output and boundary |
| --- | --- | --- |
| Neural recording | Cortical signals carrying movement-related information and acquisition system | Potential differences, neural population features |
| Intent decoding | Neural features, task labels, and individualized models | Estimates of movement state, direction, or relative movement intensity |
| Stimulation control | Approved stimulation programs and movement-related mappings | Constrained stimulation-program selection or output modulation |
| Spinal response | Usable sensory and motor circuits below the injury | Changes in neural excitability, muscle activity, and movement |
| Functional evaluation | Physiological recording, gait, tasks, assistance conditions | Control performance, walking ability, and safety |
| Rehabilitation evaluation | Training exposure and stimulation-off independent assessment | Possible neural changes, not direct evidence of tissue repair |

Adjacent methods to distinguish:

- **Continuous spinal electrical stimulation:** stimulation on a preset schedule, not necessarily using brain-signal feedback.
- **Behavior- or sensor-triggered EES:** plantar, inertial, or other movement sensing as control input, not necessarily decoding brain activity directly.
- **Brain-controlled functional electrical stimulation (FES):** brain signals control peripheral nerve or muscle stimulation, with targets differing from spinal neuromodulation.
- **Brain-triggered EES:** brain activity estimates motor intent and controls spinal stimulation; may combine movement sensors or other assistive feedback.
- **Long-term neurorehabilitation:** aims at neural function retained after training; cannot be automatically proven by immediate assisted-movement results.

This node does not treat conventional spinal stimulation for analgesia as the same indication, nor attribute the functional outcome of spinal stimulation alone directly to a brain-controlled interface. Human studies involve implantation, clinical assessment, training, and risk management; the following organizes only scientific methods and evaluation frameworks, and does not provide surgical, stimulation-prescription, device-programming, or personal rehabilitation instructions.

## Basic principles

### 1. Descending-pathway interruption and spinal motor networks

Normal voluntary movement depends on coordination among brain motor planning, descending neural transmission, spinal interneuron networks, motor neurons, and muscle. Spinal cord injury can disrupt information exchange among these pathways, so movement-related activity still present in the brain cannot effectively produce corresponding actions.

Circuits below the injury are not necessarily completely nonfunctional. Spinal networks integrate sensory feedback, residual descending input, and internal dynamics, participating in muscle recruitment and movement coordination. Spinal stimulation can change the excitability of these networks under specific conditions, making movement-related activity easier to generate or modulate. A brain–spine interface introduces external control related to motor intent on this basis.

Capogrosso et al.'s non-human-primate study showed that motor cortex activity can drive gait-event-related spinal stimulation, improving weight-bearing walking after injury; Lorach et al.'s human study further demonstrated the feasibility of linking cortical motor intent to spinal stimulation programs (Capogrosso et al., 2016, Nature; Lorach et al., 2023, Nature).

Clinical motor-function classification, injury morphology, and residual neural pathways are not the same concept. Clinically unobservable voluntary movement does not necessarily mean all descending fibers are anatomically interrupted; conversely, residual pathways do not guarantee stimulation will restore effective movement.

### 2. Neural recruitment mechanisms of epidural stimulation

EES acts on neural structures through an electric field in the epidural space. Representative studies of motor recovery emphasize the dorsal-root entry zone of the lumbosacral spinal cord and recruitment of sensory afferent fibers, influencing motor neurons and muscle activity through related networks.

One must distinguish:

- The actual electrode location and field distribution.
- Neural fibers or other structures directly recruited by stimulation.
- Secondary responses from synaptic transmission or network modulation.
- Finally measured EMG, joint movement, and gait.

Stimulating a spinal location is not equivalent to independent, linear direct control of a specific muscle. Responses of stimulated muscle groups also depend on electrode geometry, neural anatomy, residual pathways, body posture, and spinal network state.

Lorach et al. used individualized computational models and muscle-response calibration to build movement-related stimulation program libraries, illustrating that anatomical targeting and actual functional mapping require separate verification (Lorach et al., 2023, Nature, Fig. 1–2).

### 3. Proprioception and stimulation timing

Walking arises not only from motor commands but also depends on sensory feedback including load, joint position, muscle length, and movement speed. Proprioceptive afferent signals participate in gait-phase transitions and coordination of spinal motor networks.

Formento et al. studied how epidural spinal stimulation may interfere with proprioceptive transmission. In sensory axons, stimulus-evoked antidromic action potentials may collide with normal sensory action potentials traveling toward the spinal cord, preventing some natural sensory information from reaching target networks. The study combined animal, human observations, and computational models to discuss the importance of preserving proprioception for human walking (Formento et al., 2018, Nat Neurosci).

Therefore, stronger or longer stimulation does not necessarily produce better motor performance. Stimulation must account for natural feedback, movement phase, and network state; this study does not constitute a directly applicable stimulation prescription.

### 4. Intent representation in brain activity

Brain-triggered interfaces can use different cortical recording approaches. Capogrosso et al. used intracortical motor activity; Lorach et al. used epidural ECoG recordings. Their direct observations, spatial coverage, frequency spectra, and feature extraction differ.

Let the i-th neural recording channel be $x_i(t)$; depending on the recording method, one can extract neural event rate, band power, or multidimensional spatiotemporal representations within a time window. Taking power features as an example:

$$
P_{i,B}(t)=\int_{f_1}^{f_2} S_{ii}(f,t)\,df.
$$

$S_{ii}$ is the power spectral density of the corresponding channel; if the unit is μV²/Hz, the integrated result is μV². Features can be normalized given a defined baseline and training statistics.

Lorach et al.'s human ECoG method used time-frequency and spatial features; the Methods report four frequency bands: 0.5–10 Hz, 10–40 Hz, 40–100 Hz, and 100–200 Hz. These are the spectral analysis ranges used in that study, not a universal configuration for any brain–spine interface (Lorach et al., 2023, Nature, Methods).

One must distinguish active motor intent, actual movement, attempted movement, and motor imagery. If training uses actual movement labels, the model may simultaneously learn sensory feedback or movement-related artifacts. For severely paralyzed participants, the timing of motor intent is usually not directly observable, so the task cues, attempt reports, EMG or kinematic proxies used, and their limitations must be stated.

### 5. Discrete triggering and continuous modulation

Brain triggering can use discrete states or modulate continuous output based on movement state.

| Control form | Concept | Evaluation focus |
| --- | --- | --- |
| Intent-event triggering | Recognize a movement-related event and associate it with a prevalidated stimulation program | Detection rate, false alarms, trigger latency, and task success |
| State-dependent control | Distinguish rest, flexion, extension, or gait-related states | State confusion, transition latency, and false triggers at rest |
| Continuous modulation | Express relative movement-intent strength within a validated allowable range | Output tracking, dynamic response, and actual muscle response |
| Hybrid control | Combine brain-state estimates with other sensory information and movement constraints | Independent contribution of each input, reliability, and failure behavior |

Let $\mathbf z_t$ be neural features available at time $t$ and $c_t$ the movement state; state estimation can be abstracted as

$$
\hat p(c_t\mid \mathbf z_{\le t}).
$$

If relative movement intensity is also estimated, write $\hat a_t=g(\mathbf z_{\le t},\hat c_t)$. The controller output has the general form

$$
u_t=\pi(\hat c_t,\hat a_t,\mathcal C).
$$

$\mathcal C$ denotes safety and functional constraints predefined clinically and by the system. These formulas only distinguish state classification, continuous regression, and constrained control mapping; they are not a complete implementation of the original paper's algorithm, nor do they provide real stimulation parameters or directly executable human control rules.

Lorach et al. used a decoding structure with state gating and a movement-specialist model, mapping model output to prevalidated joint-related stimulation programs to support expression of different movements and relative movement intensities. This is individualized control implemented in that study, not something all participants can achieve with the same model.

### 6. Muscle response and closed-loop dynamics of the motor system

Movement output is not determined by stimulation alone. A simplified state-space relation illustrates this:

$$
x_{t+1}=F(x_t,u_t,d_t),\qquad
y_t=H(x_t)+\epsilon_t.
$$

$x_t$ is the latent state of the motor system (e.g., posture, spinal excitability, muscle state), $u_t$ is stimulation control, $d_t$ is external support, load, sensory feedback, and other disturbances, and $y_t$ is the actual EMG or movement observation. The stimulation–movement relation can be hysteretic, nonlinear, and state-dependent.

Thus even correct intent recognition may fail to produce the expected movement; even stimulation that produces EMG may not achieve useful walking. Intent, output, muscle response, and behavioral outcome must be checked separately; success at one level cannot substitute for others.

### 7. Direct neural control and long-term recovery

Brain-triggered stimulation can have two types of effects:

1. **Immediate assistive effect:** while the interface runs, decoding and stimulation improve muscle activity or movement performance.
2. **Training-related retained effect:** after repeated training, neural changes remain observable with the interface off.

Bonizzato et al., in a rat spinal cord injury model, compared brain-controlled stimulation with continuous stimulation and reported that brain-controlled modulation promoted motor recovery (Bonizzato et al., 2018, Nat Commun). This provides animal evidence that linking neural intent to modulation may have rehabilitation value.

Neural improvement may involve residual pathway use, circuit plasticity, motor learning, and training conditions, among other factors. Unless there is direct anatomical and physiological evidence, behavioral improvement should not be described as complete spinal regeneration or severed fibers having restored normal connections. Before-and-after changes in human case studies also cannot by themselves exclude training, other therapies, and disease course.

## Implementation flow and key parameters

### 1. Research and data-organization workflow

The following is a high-level design and evaluation framework for approved research, not steps for implantation, stimulation programming, or self-rehabilitation.

1. Define the subject's injury condition, residual function, clinical applicability, task goals, and existing treatment baseline.
2. Acquire brain activity related to target movements, establishing channels, anatomical locations, references, and timing; retain actual tasks and movements the participant can perform.
3. Have a professional team evaluate the correspondence between spinal stimulation and target muscle responses, establishing approved functional programs and applicability boundaries.
4. Build motor-intent or state-estimation models on independent calibration data, specifying recognition of rest and non-target activity.
5. Within the approved system, verify temporal correspondence of brain state, stimulation output, EMG, kinematics, and behavioral feedback.
6. Use prespecified control tasks to test immediate assistive effects; in independent follow-up, evaluate long-term use, function retained after training, and adverse events.

The research record should retain instances of no valid decoding, no expected stimulation response, gait failure, assistance needs, and withdrawal reasons, not only successful walking segments.

### 2. Brain-signal and movement data

| Parameter category | Must record |
| --- | --- |
| Subject | Injury level, clinical grade, injury chronicity, residual motor and sensory function, prior rehabilitation |
| Neural signal | Recording method, actual channels, spatial locations, reference, sampling, and effective bandwidth |
| Decoding features | Neural events or bands, time windows, spatial features, normalization, and training data |
| State | Definitions and label sources for intent, action, rest, and gait events |
| Decoder | Model version, train/test split, fixed or adaptive configuration, recalibration records |
| Stimulation | Approved program ID, device, contact configuration, actual output, and source of constraints |
| Physiological response | EMG, joint movement, posture, movement assistance, and synchronization |
| Functional tasks | Ground, treadmill, supported, assistive devices, body-weight support, and personnel assistance |
| Follow-up | Actual use, failures, adverse events, withdrawal, training dose, and independent assessment |

All physical stimulation parameters must be tied to a specific subject, device, program, and approved research condition; do not extract universal human stimulation settings from particular literature cases. This node lists no parameter combinations directly usable for patient programming.

### 3. Acquisition, output, and movement timing

Brain intent, actual stimulation output, and muscle activity have different time bases. Record:

- True sampling time of brain signals.
- Time when intent estimation completed and state updated.
- Time when stimulation command issued and device actually executed.
- EMG response, joint changes, and gait events.
- External assistive sensors, support, and other behavioral events.

True intent timing is usually not directly obtainable. If cues, attempted movement, or EMG are used as proxies, note their relation to neural intent; the two cannot be unconditionally treated as the same instant.

For the time difference between two defined events $\Delta t=t_{\rm output}-t_{\rm event}$, report start/end definitions, clock-alignment error, and failed events. Processing latency in real-time control and neuromuscular response latency are different metrics. When stimulation and recording coexist, also assess stimulation artifacts, dropouts, and reference effects; see "Stimulation–Recording Timing Coordination."

### 4. Calibration and generalization

A calibration model that recognizes intent in one posture, task, or assistance condition does not transfer directly to standing, level walking, stairs, or uneven ground. Body loading, gait speed, movement difficulty, and sensory feedback changes can all alter brain features and muscle responses.

Evaluate separately:

- Across trials: independent attempts within one session.
- Across sessions: re-donning external equipment or different days.
- Across tasks: from isolated joint movements to complex movements.
- Across environments: treadmill, ground, and other real-use conditions.
- Long-term: performance under fixed decoder, recalibration, or adaptation.

Record the time cost of learning and adaptation. Do not claim a fixed decoder is unchanged long-term based on success after continuous updating.

## Performance evaluation and quality control

### 1. Layered evaluation of the control chain

| Level | Metric | Conclusion it cannot replace |
| --- | --- | --- |
| Brain recording | Valid channels, noise, task features, drift | Usable signal does not equal reliable motor intent |
| Decoding | State accuracy, confusion matrix, rejection, false triggers, latency | Correct state does not necessarily produce movement |
| Stimulation execution | Actual output, command response, abnormal states, dropouts | Correct output does not equal target muscle response |
| Neuromuscular | EMG, muscle selectivity, joint torque, abnormal movement | Increased EMG does not equal functional walking |
| Gait | Step length, speed, step height, symmetry, successful and failed steps | Treadmill performance does not directly represent independent living |
| Rehabilitation | Movement function, walking ability, and retention with system off | Behavioral improvement does not prove anatomical repair |
| Safety and usability | Adverse events, fall risk, assistance needs, actual use | Single-case feasibility does not equal population safety and efficacy |

In Lorach et al., movement-state decoding accuracy and target-muscle stimulation accuracy are different-level metrics. The original Fig. 2 reports 74% ± 7% SEM and 83% ± 6% SEM respectively; the two cannot be multiplied to estimate general walking success, nor are they rehabilitation rates for two patient groups (Lorach et al., 2023, Nature, Fig. 2).

### 2. Intent recognition and timing metrics

Classification accuracy can be defined as

$$
Acc=\frac{\sum_{k=1}^{N}\mathbf 1(\hat c_k=c_k)}{N},
$$

but actual studies may use normalized metrics aligned to target-state time series, not necessarily ordinary per-trial accuracy. Reproduction must follow each paper's metric definition, especially time-offset handling, rest-versus-movement denominators, sample weighting, and continuous-state evaluation.

For movement triggering, attend to:

- Proportion of correctly triggered target movements.
- Missed or too-late triggers.
- False triggers during rest, conversation, and non-target movements.
- Stability of continuous output and reliability of state switching.

For data with many rest samples, overall accuracy can be inflated by correctly classifying long rest periods; report per state. One step, one full gait cycle, and one movement attempt are not the same statistical unit.

### 3. Functional movement evaluation

Depending on the task, use the 10 m walk test, 6 min walk test, Timed Up and Go (TUG), Berg Balance Scale, Walking Index for Spinal Cord Injury II (WISCI II), and lower-limb motor scores.

These reflect speed, endurance, functional mobility, balance, assistance needs, and neuromuscular function respectively. Record assistive devices, body-weight support, personnel assistance, stimulation state, and test environment.

For kinematic outcomes, walking speed can be defined as actual displacement divided by task time; continuous gait can additionally report step length and gait-cycle distributions. Counting only successful steps underestimates failed movements; retain all predefined valid attempts and failure rules.

EMG RMS or integrated amplitude increasing with stimulation cannot be equated with restored voluntary strength. EMG can also be affected by stimulation-related electrical artifacts, requiring independent timing coordination and physiological signal-fidelity evaluation.

### 4. Control conditions and causal interpretation

| Comparison | Question answered |
| --- | --- |
| Interface on vs off | Whether the running interface has an immediate assistive effect |
| Brain-triggered vs continuous stimulation | Whether brain-related timing or modulation adds an effect |
| Brain-triggered vs behavior-sensor control | Whether brain-signal input has an independent functional contribution |
| Before vs after training, both without stimulation | Whether a training-related retained functional change exists |
| Different tasks and long-term follow-up | Whether function transfers, persists, and is safe |

Controls should match stimulation hardware, assistance, medication, training exposure, task difficulty, and assessment conditions. Repeated gait records from the same participant in a human case study help understand within-individual change, but dozens of gait cycles are not dozens of independent participants. Avoid interpreting trial-level significance as population clinical efficacy.

### 5. Safety, long-term stability, and actual use

A brain–spine interface involves multiple implanted and external systems; risks can arise from implantation complications, stimulation-related adverse reactions, device or communication failures, and falls during assisted movement. Distinguish neural-recording stability, actual stimulation-function stability, and overall system usability.

Long-term reports should include actual use time, recalibration frequency, external hardware setup, assistive devices and personnel dependence, failures, missing follow-up, and adverse events. One participant remaining functional for a year cannot directly estimate overall failure rates or prove general long-term safety.

## Relationship to brain-computer interfaces

The brain–spine interface is a function-restoring BCI combining neural decoding with an internal body effector. Unlike a brain-controlled robotic arm, it uses the body's own spinal networks and neuromuscular system to produce movement rather than an external robot directly performing it. Compared with aDBS that modulates therapeutic output from pathological signals, the representative task of brain-triggered spinal stimulation is to express voluntary motor intent and help generate related movement.

By closed-loop definition, one must further distinguish brain-signal control of stimulation, behavioral and sensory feedback returning to the user, and automatic control feedback formed by additional sensors. Not all brain-controlled stimulation systems directly use real-time EMG or movement sensors to closed-loop modulate stimulation; the name "brain–spine interface" does not imply all feedback layers.

In rehabilitation research, the interface can re-associate intent with body movement in time, providing conditions to study motor learning and plasticity; whether it is superior to other matched training regimens requires independent comparison. Its scientific value lies not only in adding neural control degrees of freedom but also in exploring coordination among brain intent, spinal excitability, and proprioception.

## Representative studies and reproduction information

### 1. Non-human-primate brain–spine interface

(Capogrosso et al., 2016, Nature): leg motor cortex activity controlled lumbosacral epidural stimulation to examine walking recovery in non-human-primate spinal cord injury models. The authors reported restoration of weight-bearing walking on the affected side as early as day 6 post-injury without prior task training, including treadmill and ground performance. Original figures describe results for two injured animals Q2 and Q3 at different post-injury times.

This shows brain-related control coordinated with stimulation at movement phases can improve animal gait. Day 6 is an observation time point for specific animals, not the time required for human spinal cord injury rehabilitation. Treatment effects for chronic human injury cannot be inferred from an acute animal model.

Verified the Nature abstract, public author manuscript <https://pmc.ncbi.nlm.nih.gov/articles/PMC5108412/>, and searchable figure captions; did not check item by item all animal enrollment numbers, per-condition statistics, complete decoding latency, and stimulation settings, and do not treat gait-event counts in figures as independent animal counts.

### 2. Animal evidence for brain-controlled modulation and rehabilitation training

(Bonizzato et al., 2018, Nat Commun): in a rat spinal cord injury model, linked cortical activity to lumbosacral stimulation modulation and compared brain-controlled modulation with continuous stimulation in gait rehabilitation. The authors reported brain-controlled stimulation accelerated and enhanced long-term motor recovery, suggesting intent-related neuromodulation may have value beyond immediate assistance.

Verified the formal abstract and searchable Nature Communications text; this round did not fully recheck animal grouping, training dose, blinding, and statistical tables for long-term outcomes, and gives no universal recovery percentage across animals or humans.

### 3. Related human spinal stimulation evidence not relying on brain decoding

(Wagner et al., 2018, Nature) reported targeted spatiotemporal spinal stimulation with rehabilitation training on motor function in chronic spinal cord injury patients. This is background human evidence for spinal motor-network modulation and function retained after training, but cannot serve as direct validation of implanted brain-signal triggering.

(Rowald et al., 2022, Nat Med) reported activity-specific stimulation programs in three completely paralyzed participants, enabling standing, walking, cycling, swimming, and trunk control under research support. The abstract describes these activities as supported within one day by corresponding programs; this is functional assistance under specific conditions, not spinal repair within one day or all patients independently completing all activities.

These sources illustrate the research basis of execution-side spinal modulation mechanisms and functional programs, and are not simply combined with participant counts of brain-controlled systems. Verified formal abstracts and publisher searchable figure information; did not fully compare assistive devices, training duration, and actual independence across studies.

### 4. Chronic human spinal cord injury brain–spine interface

(Lorach et al., 2023, Nature): established an interface of cortical ECoG recording and lumbosacral epidural stimulation in one chronic tetraplegic participant. The study recorded motor intent from bilateral sensorimotor cortex, linked it to movement-related stimulation programs through individually calibrated models, and validated standing, walking, and complex-terrain tasks.

The following are verifiable study configuration and results from the original abstract, figure captions, and Methods; they do not constitute clinical setting recommendations.

| Item | Study report |
| --- | --- |
| Subject | One chronic tetraplegic participant |
| Brain recording | Two epidural cortical implants with 64 electrodes each |
| Actual channel selection | Extended Data Fig. 2 describes firmware selecting 32 of 64 electrodes per implant |
| Stimulation execution | 16-electrode spinal array connected to an implanted pulse generator |
| Single-joint calibration example | Fig. 2c reports example convergence at 97% ± 0.4% after 90 s |
| Multi-joint decoding | Fig. 2e reports 74% ± 7% SEM |
| Target-muscle stimulation response | Fig. 2e reports 83% ± 6% SEM |
| Long-term use | Authors report reliable system operation over about one year, including independent home use |
| Function retained after training | Authors report ground walking with a cane with the interface off; Fig. 4 involves 10 m no-stimulation walking and other rehabilitation assessments |

The 97% single-joint example does not represent overall multi-joint decoding; multi-joint decoding and muscle response also do not represent free-walking success. The physical electrode count does not mean all electrodes simultaneously serve as real-time decoding inputs.

Figure captions also report right-hip-flexion-related decoding metrics across sessions: about 0.92 ± 0.1 SD (13 steps) at the first session and about 0.97 ± 0.1 SD (29 steps) at 11 months. The original figure notes an updated model was used, so this cannot be interpreted as one fixed model unchanged over eleven months. Step counts are repeated movement data from the same participant, not independent human samples.

Verified the PubMed full abstract and accessible captions of Fig. 1–4 and Extended Data Fig. 1–7 plus publisher method excerpts. Author open full text <https://pmc.ncbi.nlm.nih.gov/articles/PMC10232367/>. This round did not recompute models, gait results, all adverse events, and supplementary tables, nor run author code. The study is an important human proof of concept but remains a single case with prior spinal stimulation and rehabilitation experience, insufficient to prove applicability to all injury types or superiority over all rehabilitation controls.

## Applicability limits and failure conditions

- **Physiological applicability:** injury type, residual circuits, muscle and skeletal function, and sensory state affect stimulation usability. An injury classification cannot be assumed to satisfy all applicability conditions.
- **Decoding limits:** rest and attempted movement can be confused; actual-movement signals may arise from feedback or artifacts; model transfer requires independent validation.
- **Execution limits:** correct decoding does not guarantee target muscle response; EMG response does not guarantee weight bearing, balance, or independent walking.
- **Proprioception and network state:** inappropriate stimulation can interfere with natural sensory transmission; movement timing and stimulation effects are individual-dependent.
- **Long-term system risks:** implants and devices are not risk-free; actual output, communication, and safety states must be verified and long-term clinical adverse events reported.
- **Evidence extrapolation:** animal recovery, related human EES studies, human brain–spine interface cases, and large-scale clinical efficacy are different evidence levels.
- **Rehabilitation interpretation:** function improved with stimulation off does not automatically prove spinal regeneration, nor can a single-case design separate all training and prior interventions.

To be supplemented: independent long-term clinical results of multicenter and larger-sample human brain–spine interfaces; applicability across injury levels and completeness; independent comparison with matched behavior-sensor control and continuous stimulation; complete human safety data, decoding-latency distributions, and real-use duration; version-level verification of model code and raw-data availability. This round does not fill incomplete clinical information with deterministic claims and provides no human stimulation parameter prescriptions.

## Related nodes

Electrocorticography (ECoG); intracortical extracellular recording; stimulation parameter encoding and sensory calibration; stimulation–recording timing coordination; closed-loop deep brain stimulation (aDBS). Neuromodulation, motor decoding, and actual rehabilitation applications correspond to different node responsibilities. Formal archive and double-link targets await verification.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| (Capogrosso et al., 2016, Nature) | Capogrosso M et al. A brain–spine interface alleviating gait deficits after spinal cord injury in primates | 539:284–288 | <https://doi.org/10.1038/nature20118> | Non-human-primate primary study | Abstract, public manuscript, and figure-caption excerpts; brain-controlled EES and post-injury weight-bearing walking |
| (Bonizzato et al., 2018, Nat Commun) | Bonizzato M et al. Brain-controlled modulation of spinal circuits improves recovery from spinal cord injury | 9:3015 | <https://doi.org/10.1038/s41467-018-05282-6> | Animal rehabilitation primary study | Abstract and searchable text; brain-controlled vs continuous stimulation; not recomputed |
| (Formento et al., 2018, Nat Neurosci) | Formento E et al. Electrical spinal cord stimulation must preserve proprioception to enable locomotion in humans with spinal cord injury | 21:1728–1741 | <https://doi.org/10.1038/s41593-018-0262-6> | Mechanism and translational primary study | Abstract and public text <https://pmc.ncbi.nlm.nih.gov/articles/PMC6268129/> excerpts; antidromic collision, proprioception, and movement |
| (Wagner et al., 2018, Nature) | Wagner FB et al. Targeted neurotechnology restores walking in humans with spinal cord injury | 563:65–71 | <https://doi.org/10.1038/s41586-018-0649-2> | Human spinal stimulation primary study | Abstract and figure excerpts; spatiotemporal stimulation, motor training; not brain-triggered BCI |
| (Rowald et al., 2022, Nat Med) | Rowald A et al. Activity-dependent spinal cord neuromodulation rapidly restores trunk and leg motor functions after complete paralysis | 28:260–271 | <https://doi.org/10.1038/s41591-021-01663-5> | Human spinal stimulation primary study | Abstract and figure excerpts; three-person activity-related functional assistance, not brain-triggered BCI |
| (Lorach et al., 2023, Nature) | Lorach H et al. Walking naturally after spinal cord injury using a brain–spine interface | 618:126–133 | <https://doi.org/10.1038/s41586-023-06094-5> | Human brain–spine interface primary study | PubMed full abstract and figure captions, publisher searchable Methods; single-case configuration, layered metrics, long-term and retained function; not independently reproduced |
