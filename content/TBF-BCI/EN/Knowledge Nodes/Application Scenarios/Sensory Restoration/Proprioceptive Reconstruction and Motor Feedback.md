---
publish: true
title: Proprioceptive Reconstruction and Motor Feedback
description: Application requirements, implementation approaches, validating evidence, and translation limits of brain–computer interfaces in providing movement-state information through natural sensory afference, artificial sensory stimulation, or substitute feedback.
created: 2026-12-19T06:26:15.560Z
---

# Proprioceptive Reconstruction and Motor Feedback

> **One-sentence introduction:** This application targets people with impaired motor or sensory function, using brain–computer interfaces (BCI) to establish sensory feedback related to movement state in order to support assisted motor control or sensorimotor rehabilitation. Studies have verified the elicitation of some artificial movement sensations and task benefits under specific feedback conditions, but this does not warrant the conclusion that complete proprioception has been restored (Armenta Salas et al., 2018, eLife; Biasiucci et al., 2018, Nat Commun; Lim et al., 2026, Brain Stimul).

## Quick Understanding

Proprioception enables a person to sense the position and movement of their own limbs, as well as information related to muscle force. Kinesthesia mainly concerns the perception of limb position and movement. Even without directly observing a limb, the body can use proprioception to participate in motor control (Proske & Gandevia, 2012, Physiol Rev).

In BCI applications, motor-command decoding addresses how to control an effector, while sensory feedback addresses how the user obtains information related to actual movement. The two can form a closed-loop system. For example, a robot moves the user's own limb to generate natural sensory afference, or the somatosensory cortex is stimulated according to effector state to generate artificial sensation (Suminski et al., 2010, J Neurosci; Armenta Salas et al., 2018, eLife).

When understanding this application, one needs to judge separately: whether the system provides movement-related information, whether the user can perceive and use that information, whether the motor task improves, and whether sensory or motor function continues to improve after the system is stopped. These are distinct validation goals and cannot substitute for one another.

## Application Requirements and Applicable Scenarios

| Scenario | Main functional requirement | Evidence and applicability boundary |
| --- | --- | --- |
| Assisted movement after spinal cord injury | Obtain the movement state of an assisted limb or one's own limb, supporting actions such as reaching and grasping | Studies of artificial sensation elicitation and assisted grasping exist; tactile benefit during grasping cannot be directly regarded as proprioceptive recovery (Armenta Salas et al., 2018, eLife; Flesher et al., 2021, Science) |
| Motor rehabilitation after stroke | Establish a temporal association between the patient's movement intention and movement and sensory input of the affected limb | Evidence of motor-function improvement from BCI combined with functional electrical stimulation exists in chronic stroke populations, but this result is not equivalent to proprioceptive improvement (Biasiucci et al., 2018, Nat Commun) |
| Lower-limb movement assistance | Obtain information related to gait phase or leg movement | Early human validation of brain-controlled walking exoskeleton combined with artificial leg sensation exists, but the participants were patients undergoing clinical epilepsy monitoring, not the target spinal-cord-injury population (Lim et al., 2026, Brain Stimul) |
| Sensorimotor control research | Examine how natural or artificial feedback participates in motor control and multisensory integration | Non-human primate studies have validated some principles, which cannot yet be directly extrapolated to clinical use (Suminski et al., 2010, J Neurosci; Dadarlat et al., 2015, Nat Neurosci) |

This node centers on sensory feedback of movement-state information. Pure tactile reconstruction, pain-sensation reconstruction, general visual feedback, and conventional proprioceptive training that does not involve BCI are not developed here as independent technical topics; they are included only when they help explain the boundary between proprioception and motor feedback.

### Distinguishing Functional Goals

- **Functional substitution:** Provide movement information that was previously difficult to obtain through an artificial channel; the user need not generate a sensation identical to natural proprioception and may still complete the task.
- **Functional restoration:** Improve impaired sensory or motor function. A further distinction should be made between the assistive effect during device use and sustained functional improvement after the device is stopped.
- **Functional augmentation:** Provide additional movement-state information on the basis of existing sensory ability. This node draws no clinical conclusion about augmentation effects in healthy people.

The above is a working classification used by this node to divide application goals, not a clinical diagnosis or a unified maturity level.

## Scientific and Technical Foundations

### Formation of Natural Proprioception

Muscle spindles are important peripheral receptors for kinesthesia; cutaneous receptors can also provide information about limb state. Golgi tendon organs are associated with force and load-related sensation. The inputs of different receptors and centrally generated motor-related information jointly participate in proprioception, which cannot be reduced to a single joint-angle signal (Proske & Gandevia, 2012, Physiol Rev).

When an exoskeleton or functional electrical stimulation moves a person's own limb, the actual movement can generate feedback through sensory afferent pathways that remain available. Therefore, movement produced by an external device does not guarantee that the sensory signal reaches the central nervous system or is correctly perceived by the user (Suminski et al., 2010, J Neurosci; Biasiucci et al., 2018, Nat Commun).

### Artificial Sensation and Multisensory Integration

Intracortical microstimulation (ICMS) can stimulate the primary somatosensory cortex (S1) through implanted electrodes. A single-case study in a human with spinal cord injury reported cutaneous sensations and subjective experiences resembling limb movement, but these results did not validate complete, continuous perception of joint state (Armenta Salas et al., 2018, eLife).

Artificial signals can also establish, through learning, a correspondence with movement state without requiring the stimulation to fully reproduce natural sensory activity. Non-human primate studies show that animals can learn to use relative-position cues expressed by multichannel ICMS and integrate them with visual information (Dadarlat et al., 2015, Nat Neurosci).

Three types of information need to be distinguished here:

| Information type | Meaning | Example |
| --- | --- | --- |
| Proprioception | Sensation of one's own position, movement, or force-related state | Perceiving that one's own forearm is moving |
| Movement-state substitute cue | Using another perceivable signal to express movement state | Using a learnable stimulation pattern to indicate the relationship between a target and the hand's position |
| Tactile feedback | Information related to contact, pressure, and other cutaneous sensations | Eliciting finger tactile sensation according to a robot hand's contact or grip force |

The above classification is based on relevant physiological reviews and artificial-feedback experiments, and serves to distinguish information content from actual perceptual nature (Proske & Gandevia, 2012, Physiol Rev; Dadarlat et al., 2015, Nat Neurosci; Flesher et al., 2021, Science).

### Sensorimotor Closed Loop

The following flow is a functional structure summarized from existing BCI implementations and does not represent the complete architecture of any specific system:

1. Acquire movement-related brain activity and decode movement intention.
2. Control a robotic limb, exoskeleton, orthosis, or the user's own muscles.
3. Provide natural afference through actual limb movement, or provide artificial feedback through sensing, state estimation, and stimulation coding.
4. The user perceives the feedback and adjusts subsequent movement intention.

The exoskeleton natural-afferent approach and the direct cortical-stimulation approach differ in closed-loop form; a specific implementation needs to distinguish whether feedback comes from an actually measured movement state, a decoded command, or a preset task phase (Suminski et al., 2010, J Neurosci; Biasiucci et al., 2018, Nat Commun; Lim et al., 2026, Brain Stimul).

## Implementation Approaches and Interaction Tasks

| Implementation approach | Information input and output | Representative tasks and evidence boundaries |
| --- | --- | --- |
| BCI combined with robot or orthosis | Brain activity controls a device; the device moves the user's own limb, generating natural sensory afference | In a non-human primate cursor-reaching task, an exoskeleton made the animal's own arm follow the cursor; cannot be extrapolated to people with completely interrupted sensory afference (Suminski et al., 2010, J Neurosci) |
| BCI combined with functional electrical stimulation (FES) | After movement intention is identified, peripheral muscles are stimulated, producing movement of the affected limb and accompanying sensory input | Wrist and finger extension training in chronic stroke patients; main evidence is motor-function improvement (Biasiucci et al., 2018, Nat Commun) |
| Multichannel ICMS artificial feedback | Task-related spatial information is encoded as somatosensory cortex stimulation | Non-human primates learned to use relative-position cues; human studies have elicited partial movement-like sensations, but the two bodies of evidence cannot be combined into completed human continuous proprioceptive reconstruction (Dadarlat et al., 2015, Nat Neurosci; Armenta Salas et al., 2018, eLife) |
| Direct cortical electrical stimulation (DCES) | Gait phase is associated with somatosensory cortex stimulation, combined with electrocorticography (ECoG) decoding | Single-case proof of concept of brain-controlled walking exoskeleton combined with leg sensory feedback (Lim et al., 2026, Brain Stimul) |

Typical interaction tasks include reaching a target, controlling grasping, actively attempting hand movement, and identifying gait events. The actual flow varies by system; the signal types, stimulation methods, parameters, and experimental results of the above studies cannot be arbitrarily combined into an already-validated system.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

The following are evaluation suggestions proposed according to application goals and do not represent that each indicator has formed a unified BCI clinical evaluation standard.

| Evaluation goal | Suggested indicators and comparison | Interpretation boundary |
| --- | --- | --- |
| Sensation elicitation | Stimulation detection rate, location and nature of sensation, consistency across repeated stimulation, no-stimulation control | Detecting stimulation does not mean perceiving actual limb movement |
| Proprioceptive ability | Position-matching error with vision masked, movement-direction discrimination, movement-detection threshold | Available visual, auditory, and other non-target cues should be excluded |
| Online control | Reaching time, trajectory deviation, task success rate, feedback latency | Should be compared with no feedback or vision-only feedback, controlling for differences in decoding performance |
| Rehabilitation effect | Sensory-specific measures, motor-function scales, follow-up after device stoppage | Improvement on a motor scale alone cannot prove sensory-function recovery |
| Real-world use | Calibration time, training burden, cross-day stability, user reports, and adverse events | Laboratory task performance alone cannot prove independent daily-use ability |

The measurement of position and movement sensation is based on physiological research; examples of online tasks, sensory reports, and follow-up evaluations can be found in the following representative studies respectively (Proske & Gandevia, 2012, Physiol Rev; Suminski et al., 2010, J Neurosci; Armenta Salas et al., 2018, eLife; Biasiucci et al., 2018, Nat Commun).

### Representative Studies

| Study | Subjects, task, and feedback approach | Main result | Conclusion boundary |
| --- | --- | --- | --- |
| (Suminski et al., 2010, J Neurosci) | Non-human primates; motor cortex neural activity controlled a cursor, and an exoskeleton moved the animal's own arm to follow the cursor; visual, proprioception-consistent, and proprioception-inconsistent conditions were compared | When vision and proprioception were consistent, reaching time shortened and trajectories were straighter | Validates the contribution of natural motor afference to a specific BMI task, not functional recovery in patients with sensory impairment |
| (Dadarlat et al., 2015, Nat Neurosci) | Non-human primates; learned to use multichannel ICMS providing relative-position cues between the hand and an invisible target | Animals could use the cue to complete reaching and integrate it with vision under experimental conditions, consistent with a minimum-variance integration model | Supports the feasibility of learnable artificial feedback; does not prove that animals produced a subjective experience identical to natural proprioception |
| (Armenta Salas et al., 2018, eLife) | 1 participant with C5 spinal cord injury; stimulation via electrodes implanted in S1 and subjective sensory reports | In experiment 1, 46 of 96 electrodes elicited a sensation at least once; of these, 6 elicited only proprioception-like reports, 18 only cutaneous-sensation-like reports, and 22 could elicit both types | Electrode count is not participant count; results show that movement-like sensations can be elicited, not that actual limb-position discrimination or closed-loop control ability has been restored |
| (Biasiucci et al., 2018, Nat Commun) | 27 chronic stroke patients; 14 in the BCI–FES group, 13 in the sham-feedback FES group; hand extension training | The BCI–FES group improved 6.6 ± 5.6 points (mean ± standard deviation) on the Fugl-Meyer Assessment–Upper Extremity (FMA-UE), with a time-by-group interaction p = 0.04; the paper reported that improvement was maintained at 6–12 month follow-up | FMA-UE was the motor-function outcome of this study; it cannot confirm proprioceptive recovery, nor can it alone determine that sensory feedback was the only mechanism producing the improvement |
| (Lim et al., 2026, Brain Stimul) | 1 epilepsy patient with bilateral interhemispheric subdural ECoG implantation; brain-controlled walking exoskeleton combined with bilateral artificial leg sensation | Accuracy in a blinded step-counting task was 92.8%; across 10 exoskeleton runs, the correlation between cue state and decoded state was 0.92 ± 0.04, with decoding lag of 3.5 ± 0.5 seconds | Counting accuracy is not continuous joint-position perception accuracy; decoding lag is not sensory-stimulation latency; not validated in the target spinal-cord-injury population |

### Adjacent Evidence: Tactile and Motor-Function Benefits

Flesher et al., in one participant with tetraplegia, used contact and grip-force information from a robotic hand to drive somatosensory cortex stimulation. Compared with vision-only feedback, adding artificial tactile feedback reduced the median time to successfully complete upper-limb functional tasks from 20.9 seconds to 10.2 seconds (Flesher et al., 2021, Science). This experiment supports tactile feedback improving a specific robotic grasping task but did not establish joint-position sense or kinesthetic reconstruction as a validated conclusion.

A single-case study of a double neural bypass (DNB) published in 2026 combined an intracortical BCI with cortical and spinal neuromodulation and reported assisted grasping, together with sustained improvements in elbow flexion and wrist tactile sensation, in a participant with complete tetraplegia (Chandrasekaran et al., 2026, Nat Med). This result indicates the need to evaluate device-assist effects and sustained functional changes separately; tactile improvement cannot automatically be classified as proprioceptive recovery.

### Evidence Synthesis

Existing representative studies respectively support the participation of natural feedback in motor control, learnable artificial sensory cues, elicitation of movement-like sensations in humans, and partial closed-loop rehabilitation applications. The above studies differ in subjects, feedback content, and evaluation indicators, and do not support direct technical ranking.

This round did not verify clinical evidence sufficient to confirm that continuous, multi-joint proprioception can be reliably reconstructed and used independently over the long term in a broad target population. This is the evidence boundary of this round's search, not an assertion that all published research on the subject does not exist.

## Current Maturity and Translation Conditions

As of December 7, 2026, the representative evidence verified by this node covers the following scope:

- **Principles and animal validation:** Natural movement feedback and multichannel artificial sensory cues can participate in specific motor tasks (Suminski et al., 2010, J Neurosci; Dadarlat et al., 2015, Nat Neurosci).
- **Human sensation elicitation and assisted-task validation:** Reports of partial movement-like sensations exist, as does proof of concept of gait-related artificial sensation combined with a brain-controlled exoskeleton (Armenta Salas et al., 2018, eLife; Lim et al., 2026, Brain Stimul).
- **Rehabilitation function validation:** BCI–FES has controlled studies and follow-up evidence in a specific chronic-stroke sample, but independent sensory outcomes are needed to evaluate proprioceptive recovery (Biasiucci et al., 2018, Nat Commun).

Further translation should evaluate the residual sensory pathways of target patients, discriminable feedback information, cross-day calibration stability, and real-task requirements, and should distinguish the application value of continuous feedback from that of discrete-event feedback.

This round did not independently verify the regulatory approval, indications, or home-deployment status of any specific commercial product; therefore no unified clinical or commercial maturity level is assigned to this application.

## Safety, Ethics, and Real-World Limitations

### Safety and Long-Term Stability

The safety of cortical implantation and stimulation needs to be evaluated according to the specific device, stimulation site, conditions of use, and observation period. A 2026 early feasibility trial of long-term ICMS reported 5 participants with spinal cord injury, with stimulation sites in the hand representation area of S1 (Brodmann area 1); this study provides system-specific human evidence for long-term artificial sensory stimulation but cannot replace safety validation for other cortical sites, devices, and proprioceptive-coding schemes (Greenspon et al., 2026, Sci Transl Med).

The single-case stimulation study by Armenta Salas et al. reported no painful sensations or adverse events during the experiment; the single-case walking study by Lim et al. also reported no adverse events. These observations apply only to the corresponding study conditions and cannot be extrapolated to long-term or general safety (Armenta Salas et al., 2018, eLife; Lim et al., 2026, Brain Stimul).

For exoskeleton and FES approaches, it is recommended that specific protocol reviews check joint range of motion, abnormal movements, stimulation tolerance, stopping control, and handling of device failure. This round did not verify adverse-event rates of these approaches in the target population and does not provide general stimulation parameters or clinical operating procedures.

### Use Limitations

- Natural motor-afferent approaches depend on available sensory pathways, while artificial stimulation approaches require verification of sensory quality and information-discrimination ability.
- Inconsistency between feedback and movement state may reduce control performance; such an effect has been directly observed in animal tasks (Suminski et al., 2010, J Neurosci).
- Visual cues, training procedures, and decoding performance may affect task results, requiring corresponding controls in evaluation.
- Current representative human sensory studies have limited samples and cannot be used to estimate the general probability of benefit, long-term independent-use ability, or real-world use cost.

### Ethics and Research-Design Requirements

For follow-up studies involving humans, it is recommended that participants be clearly informed of the distinction between assistive effects and sustained recovery, avoiding presentation of experimental feedback as complete sensory restoration; informed consent, the user's right to stop control, rules for access to and storage of neural data, and support arrangements after device withdrawal should also be reviewed. What is listed here are review recommendations for this application, not observed ethical incidents.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Proske & Gandevia, 2012, Physiol Rev) | Proske U, Gandevia SC. 2012. The proprioceptive senses: their roles in signaling body shape, body position and movement, and muscle force. | Physiological Reviews, 92(4), 1651–1697 | [DOI](https://doi.org/10.1152/physrev.00048.2011) | Physiology review | Verification scope: journal full-text search excerpts and abstract. Supports definitions, peripheral receptors, and kinesthesia; not clinical BCI efficacy evidence. |
| (Suminski et al., 2010, J Neurosci) | Suminski AJ, Tkach DC, Fagg AH, Hatsopoulos NG. 2010. Incorporating feedback from multiple sensory modalities enhances brain-machine interface control. | Journal of Neuroscience, 30(50), 16777–16787 | [DOI](https://doi.org/10.1523/JNEUROSCI.3967-10.2010) | Original animal study | Verification scope: PubMed abstract and Figure 1–2 captions. Supports the relationship between exoskeleton movement feedback and task performance; animal study. |
| (Dadarlat et al., 2015, Nat Neurosci) | Dadarlat MC, O'Doherty JE, Sabes PN. 2015. A learning-based approach to artificial sensory feedback leads to optimal integration. | Nature Neuroscience, 18, 138–144 | [DOI](https://doi.org/10.1038/nn.3883) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4282864/) | Original animal study | Verification scope: abstract and introduction of full-text page. Supports learning of relative-position artificial cues and visual integration; does not support conclusions of human subjective sensory recovery. |
| (Armenta Salas et al., 2018, eLife) | Armenta Salas M et al. 2018. Proprioceptive and cutaneous sensations in humans elicited by intracortical microstimulation. | eLife, 7, e32904 | [DOI](https://doi.org/10.7554/eLife.32904) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5896877/) | Original human study | Verification scope: introduction, Results and discussion, Figure 2, Table 1 of full-text page. Supports human sensation types, electrode counts, and in-study safety observations; single case, subjective reports. |
| (Biasiucci et al., 2018, Nat Commun) | Biasiucci A et al. 2018. Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke. | Nature Communications, 9, 2421 | [DOI](https://doi.org/10.1038/s41467-018-04673-z) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6010454/) | Controlled human study | Verification scope: introduction, Results, Figure 1 of full-text page. Supports group, FMA-UE, and follow-up results; cannot alone support sensory recovery or causal attribution of the feedback mechanism. |
| (Flesher et al., 2021, Science) | Flesher SN et al. 2021. A brain-computer interface that evokes tactile sensations improves robotic arm control. | Science, 372(6544), 831–836 | [DOI](https://doi.org/10.1126/science.abd0380) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/) | Original human study | Verification scope: abstract, Figure 1, Table 1, and results discussion of full-text page. Supports tactile feedback and grasping-task time; single case, not a proprioceptive-reconstruction experiment. |
| (Lim et al., 2026, Brain Stimul) | Lim J et al. 2026. Real-time brain-computer interface control of walking exoskeleton with bilateral sensory feedback. | Brain Stimulation, 19(3), 103065 | [DOI](https://doi.org/10.1016/j.brs.2026.103065) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41771420/) | Human proof of concept | Verification scope: Methods and Results of PubMed abstract; formally published version. Supports single-case walking exoskeleton, decoding, and counting data; full-text details not yet verified. |
| (Chandrasekaran et al., 2026, Nat Med) | Chandrasekaran S et al. 2026. A neuroprosthesis for restoring hand movement and sensation in a person with complete tetraplegia. | Nature Medicine, 32, 2591–2601 | [DOI](https://doi.org/10.1038/s41591-026-04498-0) | Original human study | Verification scope: abstract, Main, Overview of the DNB of journal full-text page. Supports single-case assisted function and sustained tactile and motor changes; does not extrapolate tactile outcomes to proprioceptive recovery. |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM et al. 2026. Long-term safety and efficacy of intracortical microstimulation in humans. | Science Translational Medicine, 18(858), eaec3728 | [DOI](https://doi.org/10.1126/scitranslmed.aec3728) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42455900/) | Long-term observation of human early feasibility trial | Verification scope: PubMed abstract search excerpts of formally published version. Supports the scope of long-term human observation for a specific S1 stimulation system; full-text safety-event details not yet verified. |
