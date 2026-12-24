---
publish: true
type: application
title: "Brain–Computer Interface Combined With Virtual Reality Rehabilitation"
description: "Introduces motor-rehabilitation applications combining brain–computer interface with virtual reality, organizing virtual-limb feedback, immersive training, multimodal combined interventions, and the clinical evidence and translation limits in stroke and spinal cord injury populations."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain–Computer Interface Combined With Virtual Reality Rehabilitation

> **One-sentence introduction:** For people with motor dysfunction after central nervous system injury, a brain–computer interface (BCI) is used to identify movement-related brain activity, and virtual reality (VR) is used to provide task-related interactive feedback, so as to support active motor training and explore voluntary functional improvement (Vourvopoulos et al., 2019, Front Hum Neurosci; Nicolelis et al., 2022, Sci Rep; He et al., 2025, J Neuroeng Rehabil).

## Quick Understanding

A typical implementation of BCI combined with VR rehabilitation (BCI-VR Rehabilitation) has the patient attempt to move the affected limb while EEG activity is recorded; when the system recognizes the target activity, the virtual limb produces a corresponding movement, allowing patients who lack actual movement ability to still participate in training with visual feedback (Vourvopoulos et al., 2019, Front Hum Neurosci).

Ordinary VR rehabilitation can interact with a virtual environment through actual limb movement, controllers, or preset programs. BCI-VR additionally uses brain activity as a basis for interaction control or feedback. Merely recording EEG before and after VR training does not mean the system forms a brain-computer closed loop.

Successful virtual limb movement, improved ability to control neurofeedback, and improved real-limb function are outcomes at different levels. There are currently small-sample studies of direct virtual movement feedback as well as controlled trials combining robotics, haptic feedback, and actual motor training. The functional benefit of a combined regimen cannot be attributed directly to VR or BCI alone (Vourvopoulos et al., 2019, Front Hum Neurosci; He et al., 2025, J Neuroeng Rehabil; Nicolelis et al., 2022, Sci Rep).

## Application Needs and Applicable Scenarios

| Population or setting | Main need | Scope of existing evidence |
| --- | --- | --- |
| Chronic stroke with upper-limb motor impairment | Provide movement-intent-related virtual limb feedback when actual movement is limited | REINVENT feasibility experiment and immersive VR-BCI neurophysiology study (Vourvopoulos et al., 2019, Front Hum Neurosci; Valente et al., 2026, Sci Rep) |
| Patients with ischemic stroke | Combine visual and actual movement feedback for upper- and lower-limb rehabilitation | Randomized trial combining EEG, VR, and robotics (He et al., 2025, J Neuroeng Rehabil) |
| Post-stroke lower-limb motor and cognitive impairment | Combine cycling training with attention and executive-function tasks | Single-group exploratory study screened for motor-imagery ability and walking ability (Wan et al., 2025, PM R) |
| Chronic complete paraplegia | Support assisted walking and residual-function training through virtual walking and visuotactile feedback | Randomized exploratory trial of multimodal rehabilitation (Nicolelis et al., 2022, Sci Rep) |

This node is bounded mainly by motor rehabilitation and its related cognitive training. Ordinary VR rehabilitation, independent cognitive rehabilitation, brain-controlled robotics, brain-controlled functional electrical stimulation (FES), and disease-specific comprehensive rehabilitation regimens are not expanded here.

For patients without actual limb movement ability, virtual actions can serve as a form of training feedback; their functional value should still be evaluated through unassisted real-limb movement, activity capacity, and user goals. The studied populations do not represent all stroke or spinal cord injury patients; in particular, results from cycling trial participants who could walk continuously cannot be generalized to people entirely unable to walk.

## Scientific and Technical Basis

### Movement-Related Neural Activity

Scalp electroencephalography (EEG) can record activity related to motor imagery (MI) and attempted movement (MA). MI does not require actual execution of the movement; MA requires an attempt to execute it, even if the actual movement is limited by the impairment. The experimental instructions and residual muscle activity for the two should be clearly distinguished.

Event-related desynchronization (ERD) describes a task-related decrease in band power relative to baseline. Studies can use this activity to control virtual actions, but ERD itself is not a direct measure of a complete motor command. REINVENT and NeuRow-related human studies respectively used movement-related EEG and virtual feedback to explore the relationship between neuromodulation and motor function (Vourvopoulos et al., 2019, Front Hum Neurosci; Valente et al., 2026, Sci Rep).

### Contingent Feedback and Action Observation

Contingent feedback means feedback is produced when current neural activity satisfies a preset condition. A virtual limb lets the user observe actions related to their movement attempt, that is, patient-driven action observation.

A typical flow can be summarized as:

```text
Motor imagery / attempted movement → EEG recording → Feature extraction and state recognition
          ↑                                              ↓
          └───── Visual feedback ← Virtual environment or virtual limb update
```

This flow is summarized from the structure of the REINVENT study and does not mean all systems use the same classifier or continuous movement decoding. If EEG is used only to trigger a preset animation, it cannot be described as real-time decoding of all joint movements (Vourvopoulos et al., 2019, Front Hum Neurosci).

### Immersion Modalities and Multisensory Feedback

| Design dimension | Operational distinction used in this node |
| --- | --- |
| Immersive VR | Uses a head-mounted display (HMD) or similar to present a virtual environment with a strong sense of spatial enclosure |
| Non-immersive VR | Presents interactive virtual scenes mainly through an ordinary display screen |
| First-person perspective | Observes actions from the virtual body's own viewpoint |
| Embodiment | Subjective experience related to ownership and agency over the virtual body; requires independent measurement |
| Multisensory Feedback | Provides feedback in addition to vision, such as sound, vibrotactile stimulation, or real assisted movement |

The above are terminological distinctions for understanding system configurations, not a unified clinical efficacy grading. Valente et al.'s experiment used a head-mounted display and a vibrotactile controller; Nicolelis et al.'s walking regimen combined an immersive virtual environment, tactile feedback, and actual assisted walking (Valente et al., 2026, Sci Rep; Nicolelis et al., 2022, Sci Rep).

Visually observed virtual limb movement is not equivalent to the proprioception produced by actual joint movement. Even if vibration feedback is added, it should be described according to the actual stimulation location, information content, and residual sensory function; it is not appropriate to claim the system has restored natural body sensation.

### Candidate Plasticity Mechanisms and Evidence Boundaries

Activity-dependent plasticity is a candidate mechanism for closed-loop motor rehabilitation. By repeatedly associating movement-related neural activity with task feedback, researchers hope to support neuromodulation and motor relearning.

However, changes in neural activity with training do not necessarily imply clinical functional improvement, and vice versa. Valente et al. found a predictive relationship between baseline ERD magnitude and subsequent change in motor scores, whereas across-session ERD changes did not show a significant predictive effect. This result does not support treating sustained ERD enhancement during training as a generally valid rehabilitation mechanism (Valente et al., 2026, Sci Rep).

Functional connectivity, band power, and electromyographic changes are different measurement outcomes and cannot directly prove that specific synapses underwent plastic changes, that neural tissue regenerated, or that the disease was cured.

## Implementation and Interaction Tasks

### Representative Implementations

| Modality | Task and feedback | Representative source |
| --- | --- | --- |
| Direct virtual limb feedback | Control virtual arm movement based on EEG, providing patient-driven action observation | REINVENT (Vourvopoulos et al., 2019, Front Hum Neurosci) |
| Immersive virtual task and haptics | Provide audiovisual or vibrotactile-related feedback during a virtual rowing task; specific configuration per study | NeuRow-related study (Valente et al., 2026, Sci Rep) |
| BCI-VR cycling training | Combine movement-imagery-related brain activity with cycling and virtual task training | Wan et al.'s lower-limb exploratory study (Wan et al., 2025, PM R) |
| VR combined with robotics | Use EEG to identify movement intention, combined with virtual training modules and a rehabilitation robot | He et al. randomized trial (He et al., 2025, J Neuroeng Rehabil) |
| Virtual walking and actual assisted walking | Immersive virtual environment, tactile feedback, BCI, and assisted walking training | SCI randomized exploratory trial (Nicolelis et al., 2022, Sci Rep) |

The specific output controlled by brain activity, the display modality of the virtual environment, and whether actual movement or stimulation is triggered by the same control event should be reported separately. One must not assume that all device actions are continuously controlled by brain signals merely because a device contains EEG, VR, and robotics together.

### Experimental and Clinical Procedures

The following are suggestions for reproduction and clinical evaluation based on the studies above, not a unified treatment protocol:

1. **Baseline assessment:** Clarify etiology, disease duration, residual motor and sensory abilities, cognitive and visual conditions, and patient goals.
2. **Interface adaptation:** Select virtual tasks, display modality, viewpoint, and feedback form that the patient can understand and tolerate.
3. **Neural signal calibration:** Collect task and resting EEG, evaluate recognition ability; record the number of people who failed calibration or could not complete the task.
4. **Closed-loop training:** Save time records of neural features, decision outcomes, virtual feedback events, and real assisted actions.
5. **Functional evaluation:** Evaluate real limb movement and actual activity capacity after removing experimental assistance.
6. **Follow-up and risk monitoring:** Record subsequent rehabilitation, training maintenance, adverse events, reasons for withdrawal, and user burden.

Signal processing should consider eye movements, facial EMG, residual limb movement, and electrode movement caused by the head-mounted device. Virtual scene update delay may also affect the temporal association between neural activity and feedback. The above are engineering conditions that should be verified; this node has not obtained unified evidence on clinically optimal delay or training dose.

## Application Evaluation and Actual Evidence

### Metrics and Control Conditions

| Evaluation target | Suggested metrics to report | Interpretation limits |
| --- | --- | --- |
| BCI technical usability | Classification accuracy, false triggers, calibration time, proportion of effective feedback | Offline classification is not equivalent to online task control |
| Virtual task performance | Success rate, completion time, level of assistance, number of repetitions | Virtual task learning is not equivalent to real motor recovery |
| User experience | Immersion, embodiment, fatigue, simulator sickness, withdrawal rate | Subjective experience cannot replace clinical outcomes |
| Upper-limb movement | Fugl-Meyer Assessment for Upper Extremity (FMA-UE), Action Research Arm Test (ARAT) | Motor impairment and actual activity capacity should be evaluated separately |
| Lower-limb and cognitive function | Muscle strength, walking, balance, attention and executive-function tests | Improvement in different outcomes cannot substitute for one another |
| SCI neurological function | Lower Extremity Motor Score (LEMS), sensory score, injury grade | A change in grade is not equivalent to independent walking |
| Sustained and real-world benefit | Function without experimental assistance, follow-up, independence in daily living, safety events | Retain subsequent treatment and loss-to-follow-up information |

The above are evaluation suggestions; actual use of representative metrics can be found in the original studies by Vourvopoulos, Wan, He, and Nicolelis et al. The formal scoring rules and minimal clinically important differences of each scale were not verified item by item in this round.

| Control condition | Main question it can answer |
| --- | --- |
| Conventional rehabilitation | Whether adding the whole BCI-VR regimen produces additional benefit |
| Same VR, no real brain control | Whether the contingent association between neural activity and feedback has added value |
| Same BCI, different display modality | Whether immersion modality or specific virtual feedback design has added value |
| Same robotic or haptic training | Whether adding the BCI-VR combination improves outcomes; differences in other interventions still need to be controlled |

Within-group before–after improvement cannot replace between-group effects; equal training duration does not mean actual number of movements, cognitive load, or therapist contact time is equal. Studies should prespecify the primary clinical outcome and specify follow-up conditions.

### Representative Original Studies

#### 1. Direct Virtual Arm Feedback: Vourvopoulos et al., 2019

Four chronic stroke participants received REINVENT training. The system controlled a virtual arm based on attempted-movement-related EEG, providing head-mounted VR action-observation feedback.

Before and after the eight-week intervention, no significant group-level changes were observed in FMA-UE, the Modified Ashworth Scale, or the Stroke Impact Scale; three participants improved in FMA-UE, one of them by 6 points. Nausea and eye-movement-related discomfort subscales before and after the first and last training sessions also showed no significant change (Vourvopoulos et al., 2019, Front Hum Neurosci).

This study supports the feasibility of repeated training in a small sample and did not demonstrate group-level clinical efficacy. Individual score improvements cannot replace controlled evidence. Verification scope: the publisher's HTML full-text Results sections on Clinical Outcomes and ERD Power, the simulator-discomfort-related passages, and the Discussion.

#### 2. Multimodal Spinal Cord Injury Rehabilitation: Nicolelis et al., 2022

A randomized exploratory trial enrolled eight participants with chronic complete paraplegia and compared intensive assisted walking with a regimen adding noninvasive BMI, immersive virtual feedback, and tactile feedback. The paper reported classification accuracies of 72.89%–78.63% per participant during the calibration phase in the intervention group; both groups showed neurological improvement, with some changes larger in the combined group (Nicolelis et al., 2022, Sci Rep).

Classification accuracy is a calibration-phase technical metric, not the success rate of independent walking. With only four people per group and several training components added at once, the independent therapeutic effects of VR, BCI, or tactile feedback cannot be separated. Detailed disease stratification and functional recovery questions fall within the scope of the spinal cord injury motor rehabilitation node.

Verification scope: study objectives, combined-intervention description, and Fig. 2 classification results in the publisher and PMC public full text; complete individual data and follow-up were not reviewed item by item.

#### 3. BCI-VR Cycling Training: Wan et al., 2025

A single-group before–after study enrolled 12 stroke participants with some motor-imagery ability who could walk continuously for 10 meters. Training was scheduled for four weeks, five days per week, 30 minutes per session.

| Metric | Original abstract report |
| --- | --- |
| Completed the study | 9/12 people |
| Retention rate | 75% |
| Recruitment rate | 34% |
| Training adherence | 97.7% |
| Adverse events and device problems | None reported |

The authors reported significant within-group improvements in lower-limb strength, balance, walking stability, attention, and overall cognitive function, and reported a correlation coefficient of 0.677 between changes in the Berg Balance Scale and the Symbol Digit Modalities Test (Wan et al., 2025, PM R).

This study had feasibility and safety as its primary goals. Even with a two-week stable baseline, the influence of other treatments, test practice, and natural recovery cannot be excluded without a concurrent control. Results from nine completers cannot be generalized to people unable to walk.

Verification scope: original PubMed abstract, publication record, and trial registration ChiCTR2300071522. Reasons for withdrawal, specific scale-change values, and long-term follow-up were not fully verified. Follow-up studies with the same registration number must be checked for cohort overlap before being counted independently.

#### 4. Randomized Trial Combining EEG, VR, and Robotics: He et al., 2025

The study used a randomized double-blind controlled design; 48 ischemic stroke patients completed the trial, 25 in the BCI group and 23 in the control group. The BCI group used eight-electrode EEG, a virtual reality module, and a rehabilitation robot to provide real-time movement-intent-related feedback; the control group used the same equipment but was not shown real-time time-locked data and feedback. The intervention lasted two weeks and included upper- and lower-limb training.

The change in upper-limb Fugl-Meyer score was 4.0 points in the BCI group and 2.0 points in the control group, with a between-group comparison of p = 0.046. The authors also reported within-group changes in some EEG spectral metrics and shoulder- and elbow-movement-related EMG activity in the BCI group (He et al., 2025, J Neuroeng Rehabil).

This result supports a short-term upper-limb functional benefit for a specific multimodal regimen, but is not direct evidence of a VR-only effect or of immersive VR versus screen-based feedback. This round did not verify the complete statistical distribution of this score change, long-term follow-up, and detailed safety, nor does it infer from the abstract that all lower-limb outcomes were superior.

Verification scope: publisher's original abstract and author and publication information.

#### 5. Immersive VR-BCI Neurophysiological Prediction: Valente et al., 2026

The study analyzed 14 chronic stroke participants (9 in the intervention group, 5 in a conventional-treatment control group), with a four-week intervention period; 35 non-stroke participants from a previous study were additionally used as neurophysiological references. The experiment used 32-electrode EEG, a head-mounted display, a vibrotactile controller, and the NeuRow virtual task.

The study reported no significant across-session ERD change; baseline ERD magnitude predicted the change in Fugl-Meyer motor score, but the training progression of ERD did not have the same predictive result (Valente et al., 2026, Sci Rep).

This is exploratory evidence about a candidate predictor, not an externally validated patient-screening tool. The 35 non-stroke participants were used only as neurophysiological references and cannot serve as a randomized clinical efficacy control group. The paper's Fig. 5 also notes that one patient lacked a follow-up value. The study registration number is NCT04376138.

Verification scope: original PubMed abstract, Fig. 1–2 and Fig. 5 captions, and ethics registration statement; the prediction-model coefficients, external validation, and all clinical between-group results were not fully re-checked.

### Pooled Evidence and Interpretation

A network meta-analysis (NMA) published by Wang et al. in October 2026 included 22 randomized trials and 956 stroke patients, with a search through April 2026, comparing different BCI feedback modalities.

The authors reported that although the visual-feedback-only category had a ranking metric of 77.6% in the surface under the cumulative ranking curve (SUCRA), its comparison with conventional rehabilitation for FMA-UE did not reach statistical significance, with very low certainty of evidence. No statistical superiority was demonstrated among different BCI feedback modalities either (Wang et al., 2026, Front Neurosci).

The visual-feedback category here is not synonymous with immersive VR and may include other forms of visual feedback. Ranking probability cannot replace between-group effects and certainty of evidence. Therefore, this node does not regard this analysis as a BCI-VR-specific efficacy pooling and does not use it to rank devices.

Verification scope: original abstract and publication record; included studies, network indirect-comparison assumptions, and evidence-grading process were not independently re-checked.

### Evidence Synthesis

Direct virtual limb feedback studies have provided human feasibility evidence, but with results of no significant clinical improvement in small samples. Multimodal randomized trials provide evidence of some short-term functional benefit yet cannot independently determine VR's own contribution. Existing data are also insufficient to determine the clinical advantage of immersive VR over non-immersive feedback, the optimal training dose, and long-term real-life benefit.

This round was a targeted literature verification for a knowledge node, not a systematic review; the above gaps describe the boundaries of the material verified and do not mean the relevant research necessarily does not exist.

## Current Maturity and Translation Conditions

As of 2026-12-07, the verified studies cover the feasibility of direct virtual limb feedback, stroke cycling training, multimodal randomized controlled trials, combined spinal cord injury training, and neurophysiological prediction studies. As a research rehabilitation technology it has real human validation, but independent BCI-VR efficacy and long-term translation evidence still need to be evaluated separately by regimen and target population.

Further validation is recommended for:

- Comparison of real versus sham brain control under the same VR conditions, and comparison of immersion modalities under the same BCI conditions.
- Whether control groups are matched in actual training dose, feedback, other treatments, and therapist contact.
- Real function, duration, and activities of daily living after removing experimental assistance.
- Accessibility for people who fail calibration, cannot tolerate head-mounted devices, or have severe cognitive or motor impairment.
- Device setup time, operational complexity, training burden, cost, and real-use environments.

This round did not verify specific product regulatory approvals, commercial deployment, home-use eligibility, or insurance coverage, nor did it complete targeted verification of all relevant clinical guidelines. Study publication or trial registration cannot replace proof of clinical admission.

## Safety, Ethics, and Real-World Limits

### Reported Safety Information

| Study | Verified information | Evidence limitation |
| --- | --- | --- |
| Vourvopoulos 2019 | No significant change in nausea and eye-movement-related discomfort between the first and last sessions in four participants | Small-sample feasibility observation, does not exclude individual discomfort (Vourvopoulos et al., 2019, Front Hum Neurosci) |
| Wan 2025 | Original abstract reported no adverse events or device problems, nine people completed the study | Single-group, screened sample, cannot exclude rare risks (Wan et al., 2025, PM R) |

Complete safety-event lists, severity, reasons for withdrawal, and long-term monitoring in the other included studies were not comprehensively verified this round. Lack of obtained data must not be interpreted as no adverse events occurring.

### Clinical and Engineering Risks

It is recommended to evaluate visual fatigue, simulator sickness, dizziness, attentional load, head-mounted device tolerance, and task comprehension for patients and devices. If robotics, cycling, or other physical actuators are used at the same time, postural stability, joint and skin condition, fall risk, fatigue, and output failure should also be evaluated independently.

Virtual feedback delay, erroneous feedback, and signal interruption may affect training effectiveness and user experience. For systems with real movement output, manual stop, assistance limits, and fail-safe states should be specified. The above are risk-management suggestions, not measured incidence rates or a universal contraindication list.

### Ethics and Actual Use

The evidentiary uncertainty of research treatment, conventional rehabilitation options, informed consent, pause and withdrawal mechanisms, and the storage and access permissions for neural data and virtual-interaction records should be made explicit. Failure of virtual task control should not be directly interpreted as the patient lacking willingness to recover.

This node does not provide individual training prescriptions or device control parameters and does not recommend replacing clinical rehabilitation with unverified home virtual training.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Vourvopoulos et al., 2019, Front Hum Neurosci) | Athanasios Vourvopoulos et al. (2019). Effects of a Brain-Computer Interface With Virtual Reality (VR) [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]]: A Pilot Study in Chronic Stroke Patients. | Frontiers in Human Neuroscience 13, 210 | [DOI](https://doi.org/10.3389/fnhum.2019.00210); [Publisher full text](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2019.00210/full) | Human single-group exploratory study | Verified Results, Discussion, and related content in full text; four patients, direct virtual arm feedback, no significant group clinical outcome. |
| (Nicolelis et al., 2022, Sci Rep) | Miguel A. L. Nicolelis et al. (2022). Training with noninvasive brain–machine interface, tactile feedback, and locomotion to enhance neurological recovery in individuals with complete paraplegia: a randomized pilot study. | Scientific Reports, 2022-11-29 | [DOI](https://doi.org/10.1038/s41598-022-24864-5); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9709065/) | Human randomized exploratory trial | Verified intervention description and Fig. 2 classification results in public full text; multicomponent intervention, cannot separate VR's independent contribution. |
| (Wan et al., 2025, PM R) | Chunli Wan et al. (2025). Impact of motor imagery-based brain-computer interface combined with virtual reality on enhancing attention, executive function, and lower-limb function in stroke: A pilot study. | PM\&R 17(7), 811–821; published online 2025-02-24 | [DOI](https://doi.org/10.1002/pmrj.13324); [PubMed](https://pubmed.ncbi.nlm.nih.gov/39992067/) | Human single-group feasibility study | Verified original abstract; 12 enrolled, 9 completed, four-week cycling training, no concurrent control. |
| (He et al., 2025, J Neuroeng Rehabil) | Juan He et al. (2025). Multimodal assessment of a BCI system for stroke rehabilitation integrating motor imagery and motor attempts: a randomized controlled trial. | Journal of NeuroEngineering and Rehabilitation, 2025 | [DOI](https://doi.org/10.1186/s12984-025-01723-8); [Publisher full text](https://link.springer.com/article/10.1186/s12984-025-01723-8) | Human randomized double-blind controlled trial | Verified abstract and author information; 48 completed, two-week combined intervention, short-term between-group FMA-UE difference; long-term results pending verification. |
| (Valente et al., 2026, Sci Rep) | Madalena Valente et al. (2026). EEG-based predictors of motor recovery during immersive VR-BCI rehabilitation. | Scientific Reports 16, 7870; 2026-02-09 | [DOI](https://doi.org/10.1038/s41598-026-39106-1); [PubMed](https://pubmed.ncbi.nlm.nih.gov/41663680/) | Human exploratory clinical and neurophysiological study | Verified abstract, Fig. 1–2 and Fig. 5 captions; 14 stroke patients, 35 non-stroke references used only for neurophysiological comparison; prediction model not fully re-checked. |
| (Wang et al., 2026, Front Neurosci) | Fuqiang Wang et al. (2026). Comparative efficacy of brain-computer interface training with different feedback modalities for post-stroke upper-limb motor recovery: a systematic review and network meta-analysis of randomized controlled trials. | Frontiers in Neuroscience 20, 1925602; 2026-10-16 | [DOI](https://doi.org/10.3389/fnins.2026.1925602); [PubMed](https://pubmed.ncbi.nlm.nih.gov/42964381/) | Systematic review and network meta-analysis | Verified original abstract; 22 trials, 956 people, visual-feedback comparison not significant and very low certainty; visual-feedback category not equivalent to VR-specific analysis. |
