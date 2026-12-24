---
publish: true
type: question
title: "How can neural recovery be distinguished from assistive functional substitution?"
description: "Reviews neural recovery, behavioral compensation, and assistive functional substitution in BCIs, drawing on controlled stroke rehabilitation studies, neuroprostheses, and human brain–spine interface studies to explain device dependence, movement quality, neurophysiological evidence, and boundaries of interpretation in long-term follow-up."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How can neural recovery be distinguished from assistive functional substitution?

> **Core question:** For brain–computer interfaces (BCIs) used in motor rehabilitation or functional substitution, how can one determine whether an observed functional improvement comes from recovery of the patient's own neural function, behavioral compensation, or immediate assistance provided by a device? Can these processes coexist, and what evidence is required to distinguish them?

## Why It Matters

A patient's renewed ability to perform grasping, walking, or communication tasks does not mean that the originally damaged neural pathways have recovered. Stroke recovery research notes that activity scales can reflect changes in task capacity without necessarily distinguishing restoration of original motor control from formation of new compensatory strategies (Levin et al., 2009, Neurorehabil Neural Repair; Bernhardt et al., 2017, Int J Stroke).

On the other hand, device dependence does not negate clinical value. Regaining upper-limb activity through brain-controlled electrical stimulation, or gaining walking ability through a brain–spine interface, may each have independent functional value. Some systems provide both immediate assistance and rehabilitation training, and their effects must be evaluated separately (Ajiboye et al., 2017, Lancet; Lorach et al., 2023, Nature).

## Scope and Operational Definitions

This node focuses mainly on BCIs in adult stroke and spinal cord injury motor impairment. Assistive communication and external actuators are related functional-substitution scenarios, but the direct research evidence in this round is concentrated in the motor domain. This article does not elaborate on specific decoding algorithms, stimulation parameters, therapeutic doses, or the full range of clinical outcome instruments.

| Term | Evaluation criterion adopted in this node |
| --- | --- |
| Neurological recovery | Restoration of function in the damaged nervous system; a strict mechanistic judgment requires specifying whether previously lost neural function has returned |
| Behavioral restitution | Return of control of the impaired effector toward the premorbid behavioral pattern |
| Behavioral compensation | Use of movements or strategies different from those used before injury to accomplish a goal |
| Assistive functional substitution | Achievement of restricted activities by relying on an additional control pathway, output, or support provided by a device; an operational term of this node |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity\|Neuroplasticity]] | Functional or structural change in the nervous system; its occurrence alone cannot distinguish recovery, compensation, and device-skill learning |
| Immediate assistive effect | Functional difference between conditions with and without the corresponding device assistance, at similar times and under comparable conditions |
| Post-training maintained effect | Functional change still observable after prescribed training ends, with device status and time interval specified |

The first three terms are based mainly on the terminology framework of Levin et al. and the Stroke Recovery and Rehabilitation Roundtable. Assistive functional substitution, immediate assistive effect, and maintained effect are operational definitions used to organize evidence in this node, not unified regulatory definitions (Levin et al., 2009, Neurorehabil Neural Repair; Bernhardt et al., 2017, Int J Stroke).

Three levels should be distinguished: function of neural tissue or pathways, mode of motor control, and completion of activity goals. Improvement at one level does not automatically prove the same change at another level. The World Health Organization's International Classification of Functioning, Disability and Health (ICF) provides a background framework for distinguishing body functions, activities, and environmental factors (WHO, 2001, ICF).

## Established Understanding and Main Interpretations

### 1. Task completion is not sufficient evidence of neural recovery

Levin et al. discuss the different meanings of recovery and compensation at the neural, motor performance, and functional levels. The Stroke Recovery and Rehabilitation Roundtable further emphasizes distinguishing restitution of original behavioral patterns from accomplishing tasks with other strategies (Levin et al., 2009, Neurorehabil Neural Repair; Bernhardt et al., 2017, Int J Stroke).

For example, shorter completion time on an upper-limb task may involve improved control of the affected limb or increased trunk involvement. If the task is accomplished by a brain-controlled mechanical device or functional electrical stimulation, it may mainly reflect the device's assistive capacity. The above are interpretive scenarios organized around the terminology framework and do not represent mechanisms already observed in the same patient.

### 2. Whether the device relies on the patient's own muscles is insufficient to determine the nature of benefit

Brain-controlled functional electrical stimulation (FES) can make the patient's own muscles produce movement; however, if that movement necessarily depends on real-time decoding and stimulation, a device-assistance component remains. The upper-limb neuroprosthesis study by Ajiboye et al. demonstrates this form of functional substitution (Ajiboye et al., 2017, Lancet).

Likewise, implanted devices are not necessarily used only for functional substitution, and non-invasive devices are not necessarily used only for rehabilitation. The study by Biasiucci et al. used brain-controlled FES as a training intervention and evaluated motor changes after treatment ended; the study by Lorach et al. examined both immediate support from a brain–spine interface and performance without stimulation after training (Biasiucci et al., 2018, Nat Commun; Lorach et al., 2023, Nature).

### 3. Neuroplasticity and neural recovery are not interchangeable

Neural activity, functional connectivity, or electromyographic changes can provide evidence of a training mechanism, but it is necessary to determine which behavior the change corresponds to. Learning to control a BCI, forming compensatory strategies, and improving original function may all be accompanied by altered neural activity.

Ramos-Murguialday et al. reported that improved motor scores correlated with functional MRI lateralization indices and changes in electromyography of the affected hand; Biasiucci et al. reported that changes in EEG functional connectivity correlated with motor improvement. These associations support an interpretation of training-related plasticity, but correlation alone cannot prove that a specific neural pathway has been repaired or confirm tissue regeneration (Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun).

### 4. Movement quality helps distinguish behavioral restitution from compensation

The sensorimotor measurement consensus of the Stroke Recovery and Rehabilitation Roundtable notes that the Action Research Arm Test (ARAT) and walking speed can document change but cannot by themselves distinguish behavioral restitution from compensation. Kinematic and kinetic evaluation can add information on joint motion, trunk involvement, trajectories, and coordination patterns (Kwakkel et al., 2017, Neurorehabil Neural Repair).

That consensus did not identify a single best kinematic indicator applicable to all studies. Therefore, a particular change in trajectory smoothness or joint angle cannot be set as a universal threshold for neural recovery. Behavior approaching normal is also behavioral-level evidence, not direct proof at the neural-tissue level.

## Key Studies and Evidence

### 1. Direct human evidence of functional substitution: brain-controlled muscle stimulation

Ajiboye et al. (2017) used an intracortical BCI combined with muscle stimulation in a person with tetraplegia, demonstrating a proof of concept for voluntary control of upper-limb reaching and grasping.

The focus of the study was re-performing activities through a neuroprosthesis, not demonstrating repair of the spinal cord injury itself. Even when the effector is the patient's own arm, results must be interpreted according to stimulation and assistive-device status.

(Ajiboye et al., 2017, Lancet; verification scope: PubMed bibliographic information. The complete abstract results section of this search result was not obtained in this round, so specific task success rates and experimental parameters are not reported.)

### 2. Chronic stroke rehabilitation: correspondence between neural signals and feedback

Ramos-Murguialday et al. (2013) conducted a double-blind sham-controlled proof-of-concept study, randomizing 32 chronic stroke patients with severe hand weakness into two groups of 16. Both groups received identical behavioral physical therapy after the intervention.

In the experimental group, changes in ipsilesional sensorimotor rhythm were linked in real time to feedback from a hand orthosis; in the control group, orthosis movement occurred randomly. Training lasted 17.8 ± 1.4 days. The combined arm-and-hand modified Fugl-Meyer Motor Assessment (cFMA) showed a group-by-time interaction, with the abstract reporting a difference of 3.41 ± 0.563 points, P = 0.018. Improvement in the experimental group correlated with electromyographic and functional imaging changes.

(Ramos-Murguialday et al., 2013, Ann Neurol)

This study supports the possibility that contingency of training feedback may help improve motor function. The cFMA uses the combined scoring convention of the original study and should not be compared directly with scores or clinically important differences of the full FMA-UE. The abstract does not sufficiently describe assistance status across all tests or long-term follow-up conditions, so this node does not assert on that basis that permanent neural repair has been demonstrated.

### 3. Brain-controlled FES rehabilitation: sustained improvement after training ends

Biasiucci et al. (2018) compared brain-controlled FES with sham FES in chronic stroke patients. The two groups comprised 14 and 13 participants, respectively. Figure 1 reports a mean improvement of 6.6 ± 5.6 points on the Fugl-Meyer Assessment for Upper Extremity (FMA-UE) after training in the brain-controlled FES group, with a group-by-time interaction of P = 0.04.

Follow-up was conducted 6–12 months after treatment ended, and the authors reported that improvement was maintained. EEG analysis also found that changes in functional connectivity among ipsilesional motor areas correlated with functional improvement.

(Biasiucci et al., 2018, Nat Commun, abstract and Figure 1)

Observing improvement after training ends supports a therapeutic effect more strongly than observing movement only while device assistance is provided. However, the absence of a significant decline between follow-up time points does not equate to a statistical equivalence test; nor can a small-sample study alone prove that all patients had sustained recovery. Functional connectivity results are mechanism-correlative evidence, not a direct measurement of neural regeneration.

### 4. Brain–spine interface: immediate assistance and post-training improvement can coexist

Lorach et al. (2023) reported a study of a patient with chronic tetraplegia using a brain–spine interface (BSI). Cortical activity was used to control epidural spinal cord stimulation. The main text reports immediate motor support and functional performance without stimulation after rehabilitation separately.

| Evaluation context | Observation in the original study |
| --- | --- |
| Immediate assistance | With the interface on, the patient could voluntarily modulate walking; in the relevant on/off comparisons, walking resumed after the interface was turned back on |
| Rehabilitation training | 40 training sessions completed, including interface-assisted movement, balance training, and conventional physical therapy |
| No-stimulation evaluation | Improved voluntary control of hip flexors after training; able to walk 10 m with two crutches, without stimulation, and without human assistance |
| Long-term use | The interface remained usable over one year of observation, including home use |

(Lorach et al., 2023, Nature, "Immediate recovery of natural walking", "Neurological recovery", Figure 4, and abstract)

These results support that the system had both an immediate assistive effect and post-training functional improvement without stimulation. It should be noted that the patient had previously participated in a spinal cord stimulation rehabilitation study, and some score changes in Figure 4 span multiple study phases and cannot all be attributed to this BSI training. Walking without stimulation still used two crutches, which is not equivalent to complete absence of assistive devices.

This was a single case without a concurrent randomized control; training included multiple activities, so the causal contribution of brain-controlled stimulation relative to conventional physical therapy or prior training cannot be isolated. Improvement without stimulation also does not directly prove regeneration of anatomical connections in the damaged spinal cord.

### 5. How should evidence distinguishing recovery from substitution be examined?

The following are evidence-review criteria organized from the stroke measurement consensus and the original studies above, not a validated diagnostic algorithm or a unified trial protocol.

| Comparison or evaluation | Question it helps answer | Main limitations |
| --- | --- | --- |
| Comparable tests with assistance on and off within a similar time window | Whether an immediate device-assistance effect exists | Fatigue, order effects, residual stimulation effects, and test safety should be considered |
| Testing under the same no-assistance condition before and after training | Whether a functional change exists that does not depend on current assistance | Behavioral compensation, natural recovery, or other treatment effects may still be present |
| Follow-up after treatment ends | Whether the change is maintained | Subsequent treatment, device use, and loss to follow-up must be recorded |
| Joint motion, movement trajectories, and coordination patterns | Whether original movement patterns partially return and whether new strategies are used | Behavioral-level evidence cannot independently prove neural tissue repair |
| Electromyography, EEG, imaging, or other neurophysiological measures | Whether neural functional changes consonant with behavioral change exist | Correlation, measurement specificity, and alternative explanations must be considered |
| Sham intervention or appropriate control | Whether training-related change can be attributed to the studied intervention | Conditions such as therapeutic dose, randomization, and blinding must be preserved |
| Daily activities and patient experience | Whether the functional change has practical value | Does not directly answer the neural mechanism |

Basis: Bernhardt et al., 2017, Int J Stroke; Kwakkel et al., 2017, Neurorehabil Neural Repair; Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun; Lorach et al., 2023, Nature.

Turning off the device for comparison is only a way of interpreting research evidence and does not mean patients should turn off clinically necessary devices themselves. Whether suspension is permitted, its duration, and the conditions of assistive support must be determined by the research or clinical team. This round found no evidence supporting a uniform assistance-withholding wait time for all devices.

## Current Defensible Answer

1. **First specify at which level the improvement occurs.** Neural function, behavioral patterns, and activity completion are distinct objects of evaluation. Improved activity alone cannot adequately prove neural repair (Levin et al., 2009, Neurorehabil Neural Repair; Bernhardt et al., 2017, Int J Stroke).
2. **Specify whether current device assistance is a necessary condition for achieving the function.** Real-time dependence on brain-controlled stimulation or an actuator to perform an activity supports the presence of a device-assistance effect; this does not negate the possibility that the patient is also undergoing neural functional changes (Ajiboye et al., 2017, Lancet; Lorach et al., 2023, Nature).
3. **Improvement that persists after training under comparable no-assistance conditions is important evidence of therapeutic functional benefit, but is not sufficient proof of neural repair.** It should be combined with controls, movement quality, and neurophysiological data to distinguish behavioral compensation and other explanations (Biasiucci et al., 2018, Nat Commun; Kwakkel et al., 2017, Neurorehabil Neural Repair).
4. **[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neuroplasticity|Neuroplasticity]] indicators must be interpreted together with behavior and study design.** Changes in functional connectivity or neural activity cannot alone prove that original neural pathways have been repaired (Ramos-Murguialday et al., 2013, Ann Neurol; Biasiucci et al., 2018, Nat Commun).
5. **The same system can have both assistive and rehabilitative roles.** The brain–spine interface case provides observational evidence that the two effects coexist, but does not establish their general incidence in populations or their independent causal effects (Lorach et al., 2023, Nature).

In judging clinical value, assistive functional substitution should not be treated as an outcome inferior to neural recovery. The two serve different goals, and both can be evaluated through activities and life performance valued by the patient. This round did not obtain sufficient evidence to establish thresholds for judging neural recovery across diseases and devices.

## Evidence Quality and Inference Boundaries

- Levin's terminology paper was verified against PubMed and publisher abstracts; the Bernhardt and Kwakkel consensus documents were verified against relevant publisher main text. They apply mainly to stroke recovery research, and limitations should be retained when extrapolating to spinal cord injury, communication, and other BCI uses.
- The Ramos-Murguialday study was verified against PubMed and PMC abstracts, without re-reviewing all statistical analyses and testing conditions; its combined score is not directly comparable with other Fugl-Meyer versions.
- The Biasiucci study was verified against the publisher abstract, intervention description, and Figure 1 caption, without re-reviewing all follow-up attrition, statistical models, and electrophysiological analyses.
- The Lorach study was verified against the publisher abstract, main text sections on neurological recovery, and Figure 4 caption; it is a single-case study with multiple training components implemented together. Improvement without stimulation does not constitute proof of anatomical repair.
- For Ajiboye, this round obtained sufficient bibliographic information only and did not verify detailed results, so no specific effect sizes or mechanistic inferences are cited from it.
- This round was not a systematic review; the search date was 2026-12-08. Psychometric evidence for language rehabilitation, sensory recovery, natural recovery in acute stroke, and neurophysiological indicators across different diseases was not comprehensively verified.

## Unresolved Questions

The following are questions that the evidence in this round cannot adequately answer; they do not represent research gaps confirmed by a systematic search:

- Which combinations of neurophysiological and kinematic indicators can reliably distinguish neural functional recovery, compensation, and BCI skill learning?
- Under different disease durations and injury severities, what is the independent contribution of device-assisted training to long-term unassisted function?
- For systems used for both assistance and rehabilitation, how can appropriate no-assistance evaluation time points be determined and residual effects controlled safely?
- How does the relative contribution of behavioral restitution and behavioral compensation affect patients' long-term daily function and quality of life?

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Levin et al., 2009, Neurorehabil Neural Repair) | Levin MF, Kleim JA, Wolf SL. What do motor "recovery" and "compensation" mean in patients following stroke? | Neurorehabilitation and Neural Repair 23(4), 313–319 | https://doi.org/10.1177/1545968308328727 | Perspective and terminology paper | Abstract; distinction among neural, motor performance, and functional levels |
| (Bernhardt et al., 2017, Int J Stroke) | Bernhardt J, et al. Agreed definitions and a shared vision for new standards in stroke recovery research: The Stroke Recovery and Rehabilitation Roundtable taskforce | International Journal of Stroke, 2017 | https://doi.org/10.1177/1747493017711816 | Expert consensus | Publisher sections on Recovery, Behavioral restitution, Compensation |
| (Kwakkel et al., 2017, Neurorehabil Neural Repair) | Kwakkel G, et al. Standardized Measurement of Sensorimotor Recovery in Stroke Trials: Consensus-Based Core Recommendations from the Stroke Recovery and Rehabilitation Roundtable | Neurorehabilitation and Neural Repair, 2017 | https://doi.org/10.1177/1545968317732662 | Expert consensus | Main text on movement quality measurement; activity scales cannot independently distinguish restitution from compensation |
| (WHO, 2001, ICF) | WHO. International Classification of Functioning, Disability and Health | 2001, WHA54.21 | https://www.who.int/classifications/international-classification-of-functioning-disability-and-health | Classification framework | Official introduction; functioning and environmental factors |
| (Ajiboye et al., 2017, Lancet) | Ajiboye AB, Willett FR, Young DR, et al. Restoration of reaching and grasping movements through brain-controlled muscle stimulation in a person with tetraplegia: a proof-of-concept demonstration | Lancet 389(10081), 1821–1830 | https://doi.org/10.1016/S0140-6736(17)30601-3 | Human proof of concept | PubMed bibliography; functional-substitution research object, detailed results not verified |
| (Ramos-Murguialday et al., 2013, Ann Neurol) | Ramos-Murguialday A, Broetz D, Rea M, et al. Brain-machine interface in chronic stroke rehabilitation: a controlled study | Annals of Neurology 74(1), 100–108 | https://doi.org/10.1002/ana.23879 | Randomized sham-controlled study | PubMed and PMC abstracts; motor scores, EMG, and imaging associations |
| (Biasiucci et al., 2018, Nat Commun) | Biasiucci A, et al. Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke | Nature Communications 9, 2421 | https://doi.org/10.1038/s41467-018-04673-z | Controlled intervention study | Publisher abstract, intervention description, Figure 1 caption; post-treatment improvement and follow-up |
| (Lorach et al., 2023, Nature) | Lorach H, Galvez A, Spagnolo V, et al. Walking naturally after spinal cord injury using a brain–spine interface | Nature 618, 126–133 | https://doi.org/10.1038/s41586-023-06094-5 | Human case study | Abstract and relevant main text sections, Figure 4 caption; immediate assistance and no-stimulation improvement |
