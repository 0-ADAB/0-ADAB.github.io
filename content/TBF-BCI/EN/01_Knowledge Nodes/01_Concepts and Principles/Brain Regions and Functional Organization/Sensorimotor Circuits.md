---
publish: true
aliases:
  - sensorimotor loop
  - sensorimotor circuit
title: Sensorimotor Circuits
description: A closed pathway from receptors through the spinal cord, brainstem, cerebellum, basal ganglia, and thalamus back to the cortex, including efference copies and forward models; it is the neural basis of closed-loop brain–computer interfaces and artificial sensory feedback.
created: 2026-12-18T17:58:51.310Z
---

# Sensorimotor Circuits

> **One-sentence definition:** The sensorimotor loop (sensorimotor loop) refers to the closed pathway formed by sensory afferents and motor efferents among the spinal cord, brainstem, cerebellum, basal ganglia, thalamus, and cortex: as a motor command is issued, its sensory consequences are sent back to the center and compared with predictions, and the comparison result rewrites the next command (Wolpert et al., 1995, Science; Crapse & Sommer, 2008, Nat Rev Neurosci).

## Quick Understanding

When reaching for a cup, hand position, fingertip pressure, and cup weight are simultaneously encoded by muscle spindles and skin receptors and sent back to the center, and grip force is adjusted within tens of milliseconds to neither slip nor crush. The closure of the loop lies here: every movement carries its own sensory measurement, and the result in turn rewrites motor parameters.

## Conceptual Definition and Boundaries

**Terminology and scope.** The sensorimotor loop (sensorimotor loop / sensorimotor circuit), also called the sensorimotor closed loop, refers to an anatomically and functionally traceable closed pathway: the complete chain from peripheral receptors to the center and back to effectors, plus the central forward pathway that predicts sensory consequences.

**Conditions for existence.** There is measurable sensory input and motor output; the two are causally coupled: movement changes input, input changes subsequent movement, and the coupling is observable on the behavioral time scale.

**Boundaries with neighboring concepts.** [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]] describes the fusion of multimodal information at a single time point, whereas this node focuses on the temporal structure after integration is embedded in a cycle; [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Learning|Motor Learning]] describes how loop parameters change with experience; [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Thalamic and Basal Ganglia Motor Loops|Thalamic and Basal Ganglia Motor Loops]] and [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Corticospinal Tract|Corticospinal Tract]] cover the subcortical anatomy and descending fiber course of long-range loops.

## Core Principles and Key Properties

### Short-Latency Loops of the Spinal Cord and Brainstem

The shortest closure point is in the spinal cord. Ia afferent fibers from muscle spindles form monosynaptic connections with α motor neurons of the same muscle; when the muscle is stretched, Ia discharge causes contraction of the same muscle within one or two synaptic delays; muscle spindles encode length and velocity, tendon organs encode muscle force, and this division of labor allows the center to estimate position and load separately (Proske & Gandevia, 2012, Physiol Rev).

The H-reflex is the electrophysiological readout of this pathway in humans: subthreshold electrical stimulation of Ia afferent fibers produces a reflex wave on the EMG that returns through a spinal monosynaptic path. Its amplitude varies with background contraction, posture, and attention, but is affected by stimulation site and afferent synchrony, so a single amplitude is difficult to convert into an absolute reflex gain (Knikou, 2008, J Neurosci Methods).

Further up is the brainstem. Vestibular nuclei feed head angular velocity and the direction of gravity into postural control, the red nucleus influences flexor tone via the rubrospinal tract, and the reticular formation provides adjustable background excitation for standing and walking, so that single-joint reflexes are subordinate to whole-body posture.

### Long Cerebellar Loops and Temporal Compensation

The cerebellum receives state copies from the spinal cord and cortex via mossy fibers, receives error signals from the inferior olivary nucleus via climbing fibers, and deep cerebellar nuclei project back via the thalamus to motor and premotor cortex. Its value lies in compensating delays: when relying only on peripheral feedback, the center always receives outdated state information during fast movements; a forward model uses the motor command itself to predict the upcoming state, allowing control to correct before feedback arrives (Wolpert et al., 1998, Trends Cogn Sci).

### Two Loops Within the Cortex

Short-range loops close within the cortex: [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Primary Motor Cortex|Primary Motor Cortex]] (primary motor cortex, M1) and [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Primary Somatosensory Cortex|Primary Somatosensory Cortex]] (primary somatosensory cortex, S1) are directly interconnected via association fibers deep in the central sulcus and form multilevel loops with [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Posterior Parietal Cortex|Posterior Parietal Cortex]] (posterior parietal cortex, PPC) and premotor areas. PPC neurons are simultaneously modulated by sensory stimuli, eye position, and upcoming actions; their activity is closer to an estimate of the target's spatial location and cannot easily be reduced to a mapping of a single sensory dimension (Andersen & Buneo, 2002, Annu Rev Neurosci).

Long-range loops close via subcortical structures: the cortex–basal ganglia–thalamus–cortex and cortex–cerebellum–thalamus–cortex pathways run in parallel; the former converts cortical output into inhibitory selection and action release, the latter carries error correction and temporal prediction; for parcellation details see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Thalamic and Basal Ganglia Motor Loops|Thalamic and Basal Ganglia Motor Loops]].

### Efference Copy and Forward Models

When a motor command is issued, a copy (efference copy, also called corollary discharge) is sent to sensory structures to predict the sensory consequences of that command (Crapse & Sommer, 2008, Nat Rev Neurosci). Subtracting actual feedback from the prediction yields prediction error: small errors attenuate sensory responses, while large errors are used to update the forward model.

Self-produced touch is less likely to elicit ticklishness than external touch of equal intensity. Functional imaging shows lower S1 activity under self-produced conditions, and cerebellar activity varies with whether the movement produces touch, suggesting the cerebellum provides a predictive signal that cancels self-stimulation (Blakemore et al., 1998, Nat Neurosci). Experiments estimating hand position in the dark and applying external force perturbations analyzed the temporal propagation of error within an optimal state estimation framework, providing behavioral evidence for internal central simulation of movement dynamics (Wolpert et al., 1995, Science).

### Integration Hubs and Reflex Coupling

The PPC performs state estimation, merging visual, proprioceptive, and eye-movement signals into a common reference frame for motor planning (Andersen & Buneo, 2002, Annu Rev Neurosci); the cerebellum handles timing and error learning, adjusting output using climbing fiber signals as teaching signals. The division of labor can be summarized as "where" and "how much off, how late".

During voluntary movement, the gains of spinal and cortical loops are preset by descending commands. A paired-pulse transcranial magnetic stimulation (transcranial magnetic stimulation, TMS) paradigm measured short-interval intracortical inhibition in human M1: test motor evoked potentials were suppressed 1–5 ms after the conditioning stimulus, suggesting fast inhibitory interneuron circuits in the cortex (Kujirai et al., 1993, J Physiol). The gain of long-latency stretch reflexes (about 50–100 ms) changes with task goals; the same perturbation elicits responses of different magnitude when maintaining posture versus actively striking, consistent with the prediction of optimal feedback control that reflexes are adjusted according to task cost (Pruszynski & Scott, 2012, Exp Brain Res). The reflex arc is therefore an effector parameterized by descending commands.

## Relationship to Brain–Computer Interfaces

The missing link in closed-loop BCI is precisely the return path. Most existing motor BCIs decode only motor intention from M1 or cortical EEG and present the result as cursor or prosthetic movement; proprioceptive and tactile pathways cannot provide feedback after injury. No matter how high offline decoding accuracy is, online performance remains constrained by feedback quality (Bensmaia & Miller, 2014, Nat Rev Neurosci).

Supplementing natural feedback modalities can change the decoded signal itself. When macaques passively followed a cortically controlled cursor while also receiving proprioceptive input, reaching time shortened and trajectories became straighter under visual–proprioceptive congruence, and the amount of movement-related information in M1 discharge increased (Suminski et al., 2010, J Neurosci).

Artificial feedback has been validated at two levels. In area 3b of S1, microcurrent replaced a second tactile stimulus, and monkeys could still judge whether the electrical stimulation frequency was higher or lower than the previous mechanical stimulus, with behavioral performance indistinguishable from natural stimulation (Romo et al., 1998, Nature). Intracortical microstimulation (intracortical microstimulation, ICMS) in the human S1 hand area evoked touch localized to the hand in a person with long-standing spinal cord injury, with low thresholds, stability over months, and gradable amplitude (Flesher et al., 2016, Sci Transl Med). When ICMS was incorporated into a closed loop, monkeys could use it to discriminate the textures of three visually identical virtual objects (O'Doherty et al., 2011, Nature); on the motor side, cortical neurons bypassed injury to drive electrical muscle stimulation, restoring bidirectional wrist torque control in temporarily paralyzed monkeys (Moritz et al., 2008, Nature).

Sensorimotor rhythms provide a readout of loop state. mu and beta band power decrease during motor preparation and rebound after movement, and beta increases are associated with maintaining the current state and suppressing new actions (Engel & Fries, 2010, Curr Opin Neurobiol); they can serve both as auxiliary features of motor intention and as a monitor of loop switchability; for modulation principles see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation|Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation]].

## Key Studies and Evidence

**Microstimulation can replace peripheral input.** After electrical pulse trains in area 3b replaced a second flutter stimulus, monkeys could still judge frequency, with nearly identical results for periodic and non-periodic stimulation (Romo et al., 1998, Nature). Limitations: monkeys, a single modality, localized to area 3b.

**Artificial touch can enter the closed loop.** Two monkeys drove a virtual arm with M1 population activity and used ICMS temporal patterns encoding texture to perform a three-alternative discrimination, time-multiplexing recording and stimulation to avoid interference (O'Doherty et al., 2011, Nature). Limitations: few animals, virtual objects.

**ICMS touch in human S1 is localizable, gradable, and long-term stable.** In a person with long-standing spinal cord injury, hand-area ICMS evoked touch localized to the hand, could be evoked at low amplitude, and was stable over months (Flesher et al., 2016, Sci Transl Med). Limitations: single case, limited electrodes, reliance on verbal report.

**Self-produced sensations are predictively attenuated.** Self-produced touch received lower ticklishness ratings than externally applied touch, S1 activity was lower, and cerebellar activity varied with sensory consequences (Blakemore et al., 1998, Nat Neurosci). Limitations: group-level fMRI, subjective ratings.

**Intracortical inhibitory circuits can be measured directly.** Paired-pulse TMS detected suppression of motor evoked potentials at 1–5 ms intervals (Kujirai et al., 1993, J Physiol). Limitations: affected by coil orientation and background contraction.

## Limitations and Uncertainties

**Species differences.** The above hierarchy is broadly homologous among mammals, but direct monosynaptic connections between cortical motor neurons and spinal motor neurons are found mainly in higher primates and humans; macaque fine grasping relies more on spinal interneurons, so extrapolating macaque ICMS results to humans must take this difference into account.

**Bandwidth and physiological fidelity of artificial feedback.** ICMS activates local neuronal populations with synchronous electrical pulses and lacks the receptor diversity, frequency coding, and spatial fine-grainedness of natural touch; the number of array channels is far below the order of magnitude of hand mechanoreceptors, and stimulation artifacts and recordings interfere with each other (O'Doherty et al., 2011, Nature). "Artificial touch can discriminate textures" and "artificial touch approximates natural proprioception" differ in strength: the former has direct evidence, the latter does not yet.

**Latency is not systematically reported.** Closed-loop performance depends on end-to-end latency: stimulus perception latency, the recording blind window after artifacts, and decoding latency add up and may swallow the loop's own predictive compensation; most studies do not report a complete latency budget.

**Evidence levels vary.** Mechanistic studies mostly use macaques or very few human subjects, and BCI conclusions mostly come from feasibility studies lacking controls and cross-subject replication; quantitative comparisons of "closed loop better than open loop" remain limited.

**Items not verified in this library.** Another eight entries completed only bibliographic-level checking (Kujirai 1993, Pruszynski & Scott 2012, Wolpert 1998, Proske & Gandevia 2012, Andersen & Buneo 2002, Knikou 2008, Bensmaia & Miller 2014, Engel & Fries 2010), without checking methods and values paper by paper; wherever sample size, stimulation parameters, and effect sizes are involved, this node does not cite specific numbers.

## Key Points of Sensorimotor Loops (excerpted from Brain Science Forest)

This network is not only about movement. Different cortico–striatal–thalamic loops are relatively biased toward **sensorimotor, oculomotor, associative cognitive, and value/motivation** processes; however, regional division of labor is a statistical connection bias and does not mean "one brain region subserves only one psychological function". Primate cross-loop dopaminergic connections, human imaging, and mouse multisynaptic maps all support **the coexistence of relative parallelism and mutual integration** (Alexander et al., 1986, Annu Rev Neurosci; Haber et al., 2000, J Neurosci; Draganski et al., 2008, J Neurosci; Foster et al., 2021, Nature).

Classic functional divisions mainly describe the **connection biases** between cortical sources and striatal/thalamic targets:

| Functional dimension | Commonly studied cortical/striatal connections | Common experimental questions | Boundaries |
| --- | --- | --- | --- |
| **Sensorimotor loop** | Primary/auxiliary/premotor cortex, relatively biased toward dorsolateral striatum or human putamen-related regions | Action selection, body-part organization, skilled movement | Movement cannot be attributed entirely to a single closed loop |

(The above is excerpted from `forAccess/02_研究对象与尺度轴/神经通路与网络/皮层-基底核-丘脑环路.md`)

| Thalamic component | Common inputs/cortical connections | Main research questions and limitations |
| --- | --- | --- |
| Posterior ventral nuclear group such as VPM/VPL (somatosensory) | Somatosensory input→thalamus→S1; cortex returns to thalamus and related inhibitory circuits | Primary sensory temporal window and feedforward inhibition; different somatosensory subsystems are not completely identical. (Gabernet et al., 2005, Neuron) |

(The above is excerpted from `forAccess/02_研究对象与尺度轴/神经通路与网络/丘脑皮层环路.md`)

> Source: excerpted from the Brain Science Forest pages `forAccess/02_研究对象与尺度轴/神经通路与网络/皮层-基底核-丘脑环路.md` and `forAccess/02_研究对象与尺度轴/神经通路与网络/丘脑皮层环路.md` (merged in stage two on 2026-12-07, blueprint entry `C-027`, judgment: partially similar). This section is an excerpted merge; the remaining sections have been completed by routine construction.

## Related Nodes

- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Primary Motor Cortex|Primary Motor Cortex]] — Descending output stage.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Primary Somatosensory Cortex|Primary Somatosensory Cortex]] — Loop entry and artificial touch target.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Posterior Parietal Cortex|Posterior Parietal Cortex]] — State estimation and multisensory integration.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Premotor Cortex and Supplementary Motor Area|Premotor Cortex and Supplementary Motor Area]] — Action sequence organization.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Thalamic and Basal Ganglia Motor Loops|Thalamic and Basal Ganglia Motor Loops]] — Subcortical relay of long-range loops.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Brain Regions and Functional Organization/Corticospinal Tract|Corticospinal Tract]] — Anatomical carrier of the descending segment.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Sensorimotor Integration|Sensorimotor Integration]] — Single-time-point fusion.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Learning|Motor Learning]] — Learning laws of loop parameters.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Open-Loop and Closed-Loop Brain-Computer Interface|Open-Loop and Closed-Loop Brain-Computer Interface]] — Classification by presence of a return path.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Neural Prosthesis|Neural Prosthesis]] — Artificial loop implementation.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation|Physiological Basis of Sensorimotor Rhythms and Movement-Related Modulation]] — mu/beta mechanisms.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Neural Representation and Cognitive Behavior/Prediction Error and Error Monitoring|Prediction Error and Error Monitoring]] — Signal manifestations of prediction error.

## References

| Section referred to | Citation in text | Authors/institutions, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- | --- |
| One-sentence definition; Core Principles (efference copy and forward models) | Wolpert et al., 1995, Science | Wolpert DM, Ghahramani Z, Jordan MI. An internal model for sensorimotor integration | Science, 1995, 269(5232):1880–1882 | https://doi.org/10.1126/science.7569931 | Original research (behavioral experiments + optimal state estimation modeling) | Supports internal central simulation of movement dynamics; behavioral inference, conclusions depend on model assumptions; abstract only verified |
| Core Principles (efference copy); Key Studies and Evidence | Blakemore et al., 1998, Nat Neurosci | Blakemore SJ, Wolpert DM, Frith CD. Central cancellation of self-produced tickle sensation | Nat Neurosci, 1998, 1(7):635–640 | https://doi.org/10.1038/2870 | Original research (fMRI) | Supports S1 attenuation for self-produced touch and cerebellar predictive signals; group-level correlational evidence; abstract only verified |
| One-sentence definition; Core Principles (efference copy) | Crapse & Sommer, 2008, Nat Rev Neurosci | Crapse TB, Sommer MA. Corollary discharge across the animal kingdom | Nat Rev Neurosci, 2008, 9(8):587–600 | https://doi.org/10.1038/nrn2457 | Review | Supports cross-species ubiquity and functional classification of efference copy; mainly electrophysiological literature; abstract only verified |
| Relationship to BCI; Key Studies and Evidence | Romo et al., 1998, Nature | Romo R, Hernández A, Zainos A, Salinas E. Somatosensory discrimination based on cortical microstimulation | Nature, 1998, 392(6674):387–390 | https://doi.org/10.1038/32891 | Original research (macaque electrophysiology + psychophysics) | Supports microstimulation in area 3b replacing flutter input; macaque, single modality; abstract only verified |
| Relationship to BCI; Key Studies and Evidence | Flesher et al., 2016, Sci Transl Med | Flesher SN, Collinger JL, Foldes ST, et al. Intracortical microstimulation of human somatosensory cortex | Sci Transl Med, 2016, 8(361):361ra141 | https://doi.org/10.1126/scitranslmed.aaf8083 | Original research (human ICMS) | Supports localization, gradability, and long-term stability of human S1 ICMS; single case, perception via verbal report; abstract only verified |
| Relationship to BCI; Key Studies and Evidence; Applicable Limitations | O'Doherty et al., 2011, Nature | O'Doherty JE, Lebedev MA, Ifft PJ, et al. Active tactile exploration using a brain–machine–brain interface | Nature, 2011, 479(7372):228–231 | https://doi.org/10.1038/nature10489 | Original research (macaque BMBI) | Supports ICMS feedback entering the closed loop and being used for discrimination; 2 macaques, virtual task; abstract only verified |
| Relationship to BCI | Suminski et al., 2010, J Neurosci | Suminski AJ, Tkach DC, Fagg AH, Hatsopoulos NG. Incorporating feedback from multiple sensory modalities enhances brain–machine interface control | J Neurosci, 2010, 30(50):16777–16787 | https://doi.org/10.1523/JNEUROSCI.3967-10.2010 | Original research (macaque BMI) | Supports proprioceptive feedback improving closed-loop control and M1 information; macaque, passive exoskeleton-driven movement; abstract only verified |
| Relationship to BCI | Moritz et al., 2008, Nature | Moritz CT, Perlmutter SI, Fetz EE. Direct control of paralysed muscles by cortical neurons | Nature, 2008, 456(7222):639–642 | https://doi.org/10.1038/nature07418 | Original research (macaque FES closed loop) | Supports cortical–muscle artificial connection restoring goal-directed movement; temporary paralysis model; abstract only verified |
| Core Principles (reflex coupling); Key Studies and Evidence | Kujirai et al., 1993, J Physiol | Kujirai T, Caramia MD, Rothwell JC, et al. Corticocortical inhibition in human motor cortex | J Physiol, 1993, 471:501–519 | https://doi.org/10.1113/jphysiol.1993.sp019912 | Original research (paired-pulse TMS) | Supports short-interval intracortical inhibition in human M1; inhibition magnitude affected by coil orientation and intensity; bibliographic record only verified |
| Core Principles (reflex coupling) | Pruszynski & Scott, 2012, Exp Brain Res | Pruszynski JA, Scott SH. Optimal feedback control and the long-latency stretch response | Exp Brain Res, 2012, 218(3):341–359 | https://doi.org/10.1007/s00221-012-3041-8 | Review | Supports task-goal-dependent modulation of long-latency stretch reflexes; mainly human and macaque upper-limb experiments; bibliographic record only verified |
| Core Principles (long cerebellar loops) | Wolpert et al., 1998, Trends Cogn Sci | Wolpert DM, Miall RC, Kawato M. Internal models in the cerebellum | Trends Cogn Sci, 1998, 2(9):338–347 | https://doi.org/10.1016/S1364-6613(98)01221-2 | Review | Supports cerebellum as a candidate site for forward models; localization claim still debated; bibliographic record only verified |
| Core Principles (short spinal loops) | Proske & Gandevia, 2012, Physiol Rev | Proske U, Gandevia SC. The proprioceptive senses: their roles in signaling body shape, body position and movement, and muscle force | Physiol Rev, 2012, 92(4):1651–1697 | https://doi.org/10.1152/physrev.00048.2011 | Review | Supports division of labor between muscle spindles and tendon organs in encoding position, movement, and force; mainly human psychophysics and animal electrophysiology; bibliographic record only verified |
| Core Principles (cortical loops; integration hubs) | Andersen & Buneo, 2002, Annu Rev Neurosci | Andersen RA, Buneo CA. Intentional maps in posterior parietal cortex | Annu Rev Neurosci, 2002, 25:189–220 | https://doi.org/10.1146/annurev.neuro.25.112701.142922 | Review | Supports PPC organizing spatial information by intention and reference frame; mainly macaque electrophysiology; bibliographic record only verified |
| Core Principles (short spinal loops) | Knikou, 2008, J Neurosci Methods | Knikou M. The H-reflex as a probe: pathways and pitfalls | J Neurosci Methods, 2008, 171(1):1–12 | https://doi.org/10.1016/j.jneumeth.2008.02.012 | Methodological review | Supports H-reflex pathways and interpretive pitfalls; single amplitude cannot be converted to absolute gain; bibliographic record only verified |
| Relationship to BCI; Applicable Limitations | Bensmaia & Miller, 2014, Nat Rev Neurosci | Bensmaia SJ, Miller LE. Restoring sensorimotor function through intracortical interfaces: progress and looming challenges | Nat Rev Neurosci, 2014, 15(5):313–325 | https://doi.org/10.1038/nrn3724 | Review | Supports current status and challenges of sensorimotor integration with intracortical interfaces; the challenge list partly reflects authors' judgment; bibliographic record only verified |
| Relationship to BCI (rhythm readout) | Engel & Fries, 2010, Curr Opin Neurobiol | Engel AK, Fries P. Beta-band oscillations—signalling the status quo? | Curr Opin Neurobiol, 2010, 20(2):156–165 | https://doi.org/10.1016/j.conb.2010.02.015 | Review (hypothesis-driven) | Supports association of beta oscillations with maintaining the status quo; "status quo" is an interpretive hypothesis; bibliographic record only verified |
| Core Principles and Key Properties (Forest excerpt) | (Alexander et al., 1986, Annu Rev Neurosci) | Alexander GE, DeLong MR, Strick PL. Parallel organization of functionally segregated circuits linking basal ganglia and cortex | Annu Rev Neurosci, 1986, 9:357–381 | https://doi.org/10.1146/annurev.ne.09.030186.002041 | Classic review (anatomical and electrophysiological synthesis) | Supports relatively parallel sensorimotor, oculomotor, associative, and motivational loops in the cortico–striatal–thalamic–cortical system; based on 1986 macaque data, loop boundaries have since been revised; bibliographic record only verified |
| Core Principles and Key Properties (Forest excerpt) | (Haber et al., 2000, J Neurosci) | Haber SN, Fudge JL, McFarland NR. Striatonigrostriatal pathways in primates form an ascending spiral from the shell to the dorsolateral striatum | J Neurosci, 2000, 20(6):2369–2382 | https://doi.org/10.1523/jneurosci.20-06-02369.2000 | Original research (macaque tracing) | Supports an ascending spiral pathway from medial to lateral in the striato–nigro–striatal system, indicating cross-loop integration among parallel loops; bibliographic record only verified |
| Core Principles and Key Properties (Forest excerpt) | (Draganski et al., 2008, J Neurosci) | Draganski B, Kherif F, Klöppel S, Cook PA, Alexander DC, Parker GJM, et al. Evidence for segregated and integrative connectivity patterns in the human basal ganglia | J Neurosci, 2008, 28(28):7143–7152 | https://doi.org/10.1523/jneurosci.1486-08.2008 | Original research (human diffusion imaging + probabilistic tractography) | Supports both segregated and integrative connectivity patterns in the human basal ganglia; imaging-inferred connectivity is not synapse-level evidence; bibliographic record only verified |
| Core Principles and Key Properties (Forest excerpt) | (Foster et al., 2021, Nature) | Foster NN, Barry J, Korobkova L, Garcia L, Gao L, Becerra M, et al. The mouse cortico–basal ganglia–thalamic network | Nature, 2021, 598(7879):188–194 | https://doi.org/10.1038/s41586-021-03993-3 | Original research (mouse whole-brain mesoscale connectome) | Supports multisynaptic organization and coexisting parallel/integrative architecture of the mouse cortico–basal ganglia–thalamic network; species is mouse, cannot be directly extrapolated to primate functional division; bibliographic record only verified |
| Core Principles and Key Properties (Forest excerpt) | (Gabernet et al., 2005, Neuron) | Gabernet L, Jadhav SP, Feldman DE, Carandini M, Scanziani M. Somatosensory integration controlled by dynamic thalamocortical feed-forward inhibition | Neuron, 2005, 48(2):315–327 | https://doi.org/10.1016/j.neuron.2005.09.022 | Original research (in vivo recordings of the rat thalamocortical somatosensory pathway) | Supports dynamic adjustment of thalamocortical feedforward inhibition with stimulus intensity, compressing the cortical integration window; limited to somatosensory pathway and rodents; bibliographic record only verified |
