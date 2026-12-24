---
publish: true
aliases:
  - BCI-controlled standing and walking
  - BCI-based gait restoration
title: Brain-Controlled Lower-Limb Standing and Walking
description: Uses brain–computer interfaces to control lower-limb electrical stimulation, gait robots, or spinal cord stimulation to assist standing and walking or support gait rehabilitation; presents actual functional evidence, division of neural and mechanical control, body support, and safety conditions for translation.
created: 2026-12-19T06:26:15.638Z
---

# Brain-Controlled Lower-Limb Standing and Walking

> **One-line introduction:** Brain-controlled lower-limb standing and walking uses a brain–computer interface (BCI) to identify movement-related neural activity and control executing systems such as lower-limb functional electrical stimulation, gait robots, or spinal cord stimulation, assisting people with motor impairments to stand, take steps, and walk, or supporting intent-related gait rehabilitation. (King et al., 2015, J Neuroeng Rehabil; López-Larraz et al., 2016, Front Neurosci; Lorach et al., 2023, Nature)

## Quick Understanding

Standing and walking require generating lower-limb movements as well as weight bearing, postural stability, center-of-mass transfer, and timely gait adjustment. A brain–computer interface can provide part of the movement-control information, but does not necessarily carry out all of these functions. Existing studies have used scalp EEG to trigger lower-limb electrical stimulation or exoskeleton actions, and implantable brain–spine interfaces to modulate spinal cord stimulation by decoding cortical activity. (King et al., 2015, J Neuroeng Rehabil; López-Larraz et al., 2016, Front Neurosci; Lorach et al., 2023, Nature)

Three levels must be distinguished in this application:

| Functional level | Meaning |
| --- | --- |
| Device-dependent functional assistance | The standing or walking task can be completed while the system is running, with stimulation, mechanical support, walking aids, and human assistance retained as conditions. |
| Recovery of voluntary movement after rehabilitation | Improved motor ability remains observable after treatment without dependence on the research device or stimulation. |
| Independent mobility in real life | Mobility tasks are completed continuously in real environments with acceptable safety, setup time, and assistance requirements. |

Evidence of single-person home use of a brain–spine interface exists, but this does not mean that people with all forms of paralysis can already walk independently. Controlled rehabilitation trials also include results in which between-group differences in walking speed and endurance did not reach statistical significance. (Lorach et al., 2023, Nature; Hu et al., 2026, Ann Neurol)

## Application Needs and Applicable Scenarios

### Target Populations and Functional Positioning

| User group | Main need | Verified evidence scope |
| --- | --- | --- |
| People with paraplegia due to chronic thoracic spinal cord injury (SCI) | Gain assisted standing and stepping ability | A T6, AIS B case completed overground walking with body-weight support via EEG-FES. (King et al., 2015, J Neuroeng Rehabil) |
| People with incomplete SCI | Carry out gait training using residual motor capacity and mechanical assistance | Brain-controlled exoskeleton experiments in AIS C/D patients exist; inclusion required standing in parallel bars and upper-limb ability to use a walker. (López-Larraz et al., 2016, Front Neurosci) |
| People with chronic high incomplete SCI | Enhance active control of standing, walking, and stimulation-assisted movements | A brain–spine interface has a single-participant long-term study and home-use records; this participant had previously received spinal cord stimulation and rehabilitation. (Lorach et al., 2023, Nature) |
| People with chronic sensorimotor complete SCI | Explore post-training improvements in sensory and voluntary motor function | Multi-phase training observational studies and a small-sample randomized pilot trial exist; cannot be interpreted as general recovery of independent walking. (Donati et al., 2016, Sci Rep; Nicolelis et al., 2022, Sci Rep) |
| People with post-stroke lower-limb motor impairment | Improve lower-limb motor control, balance, and walking-related function | Pooled evidence from randomized trials of BCI combined with rehabilitation exists, but evidence sufficiency differs across outcomes. (Liu et al., 2026, Front Neurol) |

AIS refers to the ASIA Impairment Scale, the American Spinal Injury Association impairment classification. Injury level, clinical completeness, disease stage, and residual motor capacity affect the applicable scope of evidence; clinically complete SCI does not equal anatomical complete transection of the spinal cord.

Function selection should be centered on user needs while considering bones, joints, muscles, skin, cardiopulmonary tolerance, balance, residual movement, and neural-signal availability. Wheelchairs, conventional exoskeletons, walkers, orthoses, and conventional rehabilitation are all comparison options in individual fitting, and brain control should not be presumed superior in advance.

### Main Functional Tasks

| Task | Functional goal and evaluation focus |
| --- | --- |
| Sit-to-stand transition and static standing | Whether the person can rise, maintain a weight-bearing posture, and sit down safely; specify mechanical, stimulation, and human support separately. |
| Dynamic balance and center-of-mass transfer | Whether postural stability can be maintained together with stepping; must be distinguished from gait initiation. |
| Gait initiation and stopping | Whether neural commands reliably trigger and stop movement, and whether false triggers, missed detections, and physical stopping delays occur. |
| Continuous overground walking | Evaluate actual step count, distance, speed, route completion, and assistance required. |
| Walking on complex terrain | Tasks such as stairs, ramps, and obstacles require separate validation; single-case brain–spine interface evidence exists. (Lorach et al., 2023, Nature) |
| Gait rehabilitation | Improve subsequent voluntary movement through repeated training, evaluating clinical outcomes with appropriate controls and follow-up. |

### Application Boundaries

This node centers on standing, gait, and actual walking as functions and is not limited to a specific actuator. Among adjacent topics, daily exoskeleton assistance by brain control emphasizes overall use of a worn device across upper- and lower-limb tasks; brain-controlled wheelchairs and mobility assistance concern occupant-carrying mobility devices; brain-controlled upper-limb functional electrical stimulation concerns own upper-limb function. This article discusses only content directly related to these technologies and lower-limb standing and walking.

Conventional exoskeletons, stand-alone spinal cord stimulation, and switch- or EMG-controlled FES are not independent brain-controlled implementations, but may serve as controls or combined components. Virtual-avatar walking belongs to training or neural-control evidence and is not counted as physical walking; pure lower-limb movement classification or joint-movement experiments also cannot directly prove standing and walking ability.

## Scientific and Technical Foundations

### Neural Activity and Lower-Limb Motor Control

Brain-controlled walking uses recordable movement-related neural activity, decoded to establish an auxiliary motor output. Gait requires coordination among central commands, spinal neural networks, peripheral neuromuscular systems, and sensory feedback. An electronic interface can bypass part of a damaged natural motor pathway, but is not equivalent to regeneration of damaged tissue or restoration of all neural function. (King et al., 2015, J Neuroeng Rehabil; Lorach et al., 2023, Nature)

| Neural signal and paradigm | Control basis and use | Key boundary |
| --- | --- | --- |
| Scalp electroencephalography (EEG) and movement attempts | Distinguish states such as attempting to walk versus rest, controlling gait start and stop. | Two-state classification does not equal continuous control of each joint. (King et al., 2015, J Neuroeng Rehabil) |
| Event-related desynchronization (ERD) and movement-related cortical potential (MRCP) | Estimate gait-initiation intent from rhythm changes and movement-preparation-related potentials. | Attend to movement and electromyographic artifacts; avoid mistaking signals occurring after movement for movement intent. (López-Larraz et al., 2016, Front Neurosci) |
| Motor imagery (MI) | Imagine lower-limb movements during training to control feedback objects such as a virtual avatar. | Should be distinguished from actual attempted movement; virtual movement is not physical walking. (Nicolelis et al., 2022, Sci Rep) |
| Epidural electrocorticography (ECoG) | Record cortical activity to estimate lower-limb motor-control information and modulate spinal cord stimulation. | Involves implanted recording and stimulation devices; the directly cited BSI evidence is a case study. (Lorach et al., 2023, Nature) |

### Main Execution Modes and Their Differences

| Execution mode | Movement-generation mechanism | Key conditions |
| --- | --- | --- |
| Functional electrical stimulation (FES) | Stimulate excitable peripheral neuromuscular tissue to produce coordinated contraction of multiple muscle groups. | Requires effective stimulation response, appropriate joint conditions, and postural support; can execute preset gait sequences. |
| Gait robot or powered exoskeleton | Mechanical actuation drives or assists lower-limb movement. | Requires mechanical fitting, joint protection, weight-bearing, and balance conditions; the neural command may only initiate movement. |
| Brain–spine interface (BSI) | Link decoded cortical activity with epidural electrical stimulation (EES) of the spinal cord to modulate spinal networks involved in lower-limb movement. | Requires implantation and corresponding spinal-network response; does not send independent control commands directly to each muscle. |

Actual human examples of the three execution modes are found in the studies by King, López-Larraz, and Lorach, respectively. EES and peripheral neuromuscular FES should not be conflated, nor are either equivalent to mechanical actuation. (King et al., 2015, J Neuroeng Rehabil; López-Larraz et al., 2016, Front Neurosci; Lorach et al., 2023, Nature)

### Gait Generation, Balance, and Shared Control

A neural command may only determine entry into a standing or walking state, with the stimulation program or mechanical controller executing alternating gait; it may also be used for continuous modulation of stimulation. The dimensionality of neural decoding, movements automatically generated by the robot, the user's residual movement, and human support should be stated separately.

In the EEG-FES experiment by King et al., EEG controlled the walking and rest states, while left- and right-leg stimulation gait was alternated according to a preset program, with the user coordinating center-of-mass transfer and walker operation. López-Larraz et al. used shared control confined to specified task windows to reduce the chance of unintended movement when the patient was not ready. Neither demonstrates that all postural and balance functions are controlled by the BCI. (King et al., 2015, J Neuroeng Rehabil; López-Larraz et al., 2016, Front Neurosci)

### Intent-Related Feedback and Rehabilitation

Rehabilitative BCIs can link lower-limb motor imagery or attempts with visual, tactile, mechanical, or electrical-stimulation feedback as part of repeated sensorimotor training. Promoting activity-dependent neuroplasticity is one scientific rationale for related research.

Actual training often simultaneously includes assisted walking, standing weight bearing, physical therapy, and multiple forms of sensory feedback; therefore, observed functional changes cannot necessarily be attributed to the BCI itself. Only with appropriate controls and follow-up can additional efficacy and persistence be assessed; EEG or functional-connectivity changes are not equivalent to proven regeneration of neural pathways. (Donati et al., 2016, Sci Rep; Nicolelis et al., 2022, Sci Rep; Hu et al., 2026, Ann Neurol)

## Implementation Routes and Interaction Tasks

### Representative Implementations

| Implementation | Control division and validation conditions |
| --- | --- |
| EEG-FES overground walking | User attempts walking or rest; the system controls a preset stimulation sequence; partial body-weight support and fall-protection devices are used in real walking. (King et al., 2015, J Neuroeng Rehabil) |
| EEG-triggered wearable gait exoskeleton | Gait-initiation intent is identified within a specified task window and the exoskeleton executes the movement; participants were incomplete SCI patients with some residual capacity. (López-Larraz et al., 2016, Front Neurosci) |
| BCI combined with virtual feedback and assisted walking training | EEG controls virtual movements and provides tactile feedback, while actual assisted gait training is arranged; not all physical movements should be regarded as directly triggered by EEG. (Nicolelis et al., 2022, Sci Rep) |
| Implantable BSI | Cortical activity is decoded to modulate spinal stimulation, assisting standing and walking; single-participant home-use records exist against a background of prior EES rehabilitation. (Lorach et al., 2023, Nature) |
| BCI combined with lower-limb rehabilitation | BCI is combined with an exoskeleton, stimulation, or other lower-limb movement training, with outcomes evaluated by clinical scales and functional tasks. (Hu et al., 2026, Ann Neurol; Liu et al., 2026, Front Neurol) |

### Usage Flow

The following is a functional summary of applications, not a directly executable clinical operating procedure or stimulation prescription.

1. **Suitability assessment:** Define the goal of assisted standing, walking, or therapy, and assess neuromuscular function, posture, bones, and necessary support conditions.
2. **Device preparation:** Complete professional fitting of neural recording, stimulation, or mechanical devices, and check signals, equipment, and fall-protection measures.
3. **Calibration and staged training:** Establish the neural-control mapping and verify decoding and movement execution under safe, controlled conditions.
4. **Online interaction:** Perform prescribed tasks of standing, center-of-mass transfer, gait initiation, walking, and stopping, recording robot and human assistance contributions.
5. **Feedback and exception handling:** Record false triggers, fatigue, unsteady movements, and device failures, handling them according to validated protection mechanisms.
6. **Outcome evaluation:** Record ability with the device on and voluntary function with it off separately, and follow up according to rehabilitation goals.

Actual use burden includes device setup, calibration, assistive devices, donning and doffing, caregiving, and professional support; walking time after the system has already been started should not be the only count.

### Neural Stop Commands versus Actual Stopping

A neural state switching to rest does not guarantee that the body stops immediately. Figure 6 of the paper by King et al. shows that even after the decoder has entered the rest state, the preset swing of the current leg may still continue to completion; there is a temporal difference among neural commands, leg movement, and body-position change. Stop evaluation should cover the complete physical movement process rather than reporting only command-recognition latency. (King et al., 2015, J Neuroeng Rehabil)

## Application Evaluation and Actual Evidence

### Recommended Evaluation Dimensions

The following is a functional evaluation framework, not a unified clinical access threshold.

| Evaluation dimension | Metrics and interpretation |
| --- | --- |
| Neural control | Online accuracy, sensitivity, false triggers, missed detections, rejected outputs, command latency; state the task and denominator. |
| Standing and weight bearing | Sit-to-stand success rate, standing duration, body-weight-support proportion, assistive devices, and human assistance. |
| Balance | Postural stability, center-of-mass transfer, instability events, and protective interventions. |
| Gait | Step count, step length, cadence, symmetry, joint movement, and movement interruptions. |
| Actual walking | Distance, speed, route success rate, rest periods, start/stop, and complex-terrain performance; state device and support status. |
| Safety | Falls, near misses, abnormal loading, unintended movements, pain, fatigue, device- and implant-related events; state exposure duration and conditions. |
| Clinical benefit | Unassisted voluntary motor ability, sensation, balance, life independence, and follow-up outcomes. |
| User experience | Setup, calibration, donning/doffing, human assistance, training burden, maintenance, and long-term acceptance. |

### Representative Clinical Scales

| Metric | Evaluation object |
| --- | --- |
| Lower Extremity Motor Score (LEMS) | Motor function of key lower-limb muscle groups in SCI; not equal to independent walking. |
| Walking Index for Spinal Cord Injury II (WISCI II) | Degree of assistive devices, braces, and human assistance required for prescribed walking tasks in SCI. |
| 10-Meter Walk Test (10MWT) | Time or speed over a prescribed distance; assistive conditions must be retained. |
| 6-Minute Walk Test (6MWT) | Distance walked in six minutes, reflecting walking capacity and endurance. |
| Timed Up and Go (TUG) | Composite functional mobility performance of rising, walking, turning, and sitting down. |
| Berg Balance Scale (BBS) | Functional balance. |
| Fugl-Meyer Assessment for Lower Extremity (FMA-LE) | Post-stroke lower-limb motor impairment. |
| Spinal Cord Independence Measure (SCIM) and Modified Barthel Index (MBI) | Daily activities and independence, including multiple non-walking functions. |

Actual applications of the above metrics are seen in the brain–spine interface study, the randomized exoskeleton rehabilitation trial in SCI, and the stroke systematic review. (Lorach et al., 2023, Nature; Hu et al., 2026, Ann Neurol; Liu et al., 2026, Front Neurol)

Within-group improvement, between-group effects, clinically important improvement, and long-term maintenance should be distinguished. When reporting device-assisted or off-stimulation outcomes, state whether walkers and human support remain in use.

### Representative Human Studies

| Study | Subjects and task | Main results | Evidence boundary |
| --- | --- | --- | --- |
| (King et al., 2015, J Neuroeng Rehabil) | 1 person with T6, AIS B paraplegia, EEG-FES; 30 overground walking tests over 19 weeks. | All 30 tests met the paper's statistical criterion for purposeful control. | Used body-weight support, walker, and supervision; false triggers still occurred, so this cannot be viewed as 30 error-free independent walks. |
| (López-Larraz et al., 2016, Front Neurosci) | 3 healthy participants and 4 people with incomplete SCI, cue-based EEG control of a gait exoskeleton. | Supports feasibility of brain-controlled real gait assistance in selected patients. | Inclusion required certain balance and upper-limb support ability; individual trial data not fully reviewed this round. |
| (Donati et al., 2016, Sci Rep) | 8 people with chronic SCI paraplegia 3–13 years post-injury, 12 months of multi-component training. | Authors reported partial recovery of sensory and voluntary motor function. | No concurrent control; contributions of BMI and other training cannot be separated; not proof of general independent walking. |
| (Nicolelis et al., 2022, Sci Rep) | 8 chronic AIS A adult men; 4 in assisted walking group, 4 in combined BMI, virtual reality, and tactile feedback group; two phases of 14 weeks each, 8-week follow-up. | Mean LEMS changes were +2.5 and +3.5 points, respectively. | Small randomized pilot trial; within-group change is not definitive between-group efficacy, nor an independent-walking proportion. |
| (Lorach et al., 2023, Nature) | Single participant with chronic incomplete SCI; implantable BSI, prior EES rehabilitation. | Completed standing, walking, stairs, and complex-terrain tasks; study reported one-year stability and home use; after training, could walk with crutches with stimulation off. | Single-person study with prior treatment history; cannot infer benefit across all SCI populations or absence of assistive devices. |
| (Hu et al., 2026, Ann Neurol) | 21 SCI patients randomized; 10 combined BCI-exoskeleton, 11 conventional exoskeleton, both receiving conventional rehabilitation and 4 weeks of training. | Combined group showed significant within-group improvement in 10MWT and 6MWT; between-group differences did not reach statistical significance for either measure. | Short-term pilot trial; within-group results cannot confirm superior walking benefit over a conventional exoskeleton. |

Studies differ in etiology, tasks, automation, and assistance conditions, so accuracy or walking performance should not be directly compared to produce a technology ranking.

### Key Evidence 1: Overground Walking with Non-Invasive EEG-FES

The overground experiment by King et al. required the participant to walk along a 3.66 m straight path and stand or continue walking at three designated locations upon verbal cues. The original Methods, Results, caption of Figure 6, and related Table 3 text report:

| Observed item | Result |
| --- | --- |
| Study duration | 19 weeks |
| Overground walking tests | 30 |
| Body-weight support | Approximately 60% of body weight |
| Mean information transfer rate | 2.298 bit/s (SD 0.889) |
| Maximum information transfer rate | 3.676 bit/s |
| Mean false triggers | 2.333 per test (SD 2.039) |
| Missed detections | None reported in overground walking tests |
| Adverse events | None observed in the overground walking experiment |

(King et al., 2015, J Neuroeng Rehabil)

This information transfer rate was computed from experimental cues and system movement responses and cannot be interpreted as actual walking speed. The recorded false triggers show that purposeful control is not error-free control; the absence of adverse events must retain the conditions of body-weight support, fall protection, and human supervision.

### Key Evidence 2: Brain–Spine Interface and Home Use

The 2023 study by Lorach et al. linked an implanted cortical recording system with spinal epidural stimulation programs so that neural activity participated in modulating lower-limb-movement-related stimulation. Its abstract and accessible main text and figure captions report:

| Observed item | Result and conditions |
| --- | --- |
| Participant and prior treatment | Single participant with chronic SCI who had completed a previous STIMO spinal stimulation and rehabilitation program. |
| Assisted functions | Standing, walking, stairs, and complex-terrain tasks. |
| BSI rehabilitation | 40 sessions, including walking, single-joint movements, balance, and conventional physical therapy. |
| System setup | Approximately 5 min for locating and configuring external hardware. |
| Home evidence | Figure 3 provides a 181-day usage log after returning home; the abstract reports reliability maintained for one year, including independent home use. |
| Off-stimulation performance | Figure 4 reports that after BSI rehabilitation the participant could use crutches and walk more than 10 m without another person's assistance and without stimulation. |

(Lorach et al., 2023, Nature)

One-year system reliability is not one year of continuous active walking. Independent home use also does not mean no external hardware, no walking aid, or safety on unrestricted terrain. Prior EES treatment and concurrent training limit separate attribution of the recovery mechanism. The study has real-use significance but remains single-person evidence. This round did not fully verify all extended data, supplementary materials, and adverse-event records.

### Key Evidence 3: Controlled Studies in SCI Rehabilitation

The randomized pilot trial by Nicolelis et al. combined BMI, virtual reality, and tactile feedback, so the mean LEMS change in the combined group alone cannot determine BMI's independent contribution. Neither group reported withdrawals or adverse events; the trial was retrospectively registered, and larger prospective registered studies are needed. (Nicolelis et al., 2022, Sci Rep)

The 2026 trial by Hu et al. trained 6 days per week, 30 min per day, for 4 weeks, with both groups receiving conventional rehabilitation. The publisher abstract reports within-group improvement in the combined group of p < 0.001 for 10MWT and p = 0.031 for 6MWT, but between-group differences were not significant for either walking measure. WISCI II was the primary outcome, and its complete effect estimate was not obtained this round, so no specific difference is supplied. Failure to detect a significant between-group difference does not mean the two groups have been proven equivalent. (Hu et al., 2026, Ann Neurol)

### 2026 Systematic Review of Lower-Limb Stroke Rehabilitation

Liu et al. published a systematic review in February 2026, with a search through 2025-09-11, including 13 randomized controlled trials with 582 stroke patients in total. The reported pooled results are as follows:

| Outcome | Studies / sample | Pooled mean difference (MD) and 95% CI | I² |
| --- | --- | --- | --- |
| FMA-LE | 13 studies / 582 participants | +2.67 points (2.31–3.03) | 0% |
| BBS | 6 studies / 234 participants | +7.04 points (3.14–10.94) | 68% |
| MBI | 5 studies / 246 participants | +6.72 points (1.74–11.69) | 96% |

(Liu et al., 2026, Front Neurol)

Six-minute walking distance, the Fugl-Meyer balance subscale, and TUG were each reported by only one study and therefore were not pooled. The single study on six-minute walking distance showed no significant between-group difference (p = 0.333). Some motor-scale gains cannot be converted directly into definitive conclusions about long-term walking endurance or independent travel, and pooled results for balance and daily-living ability show substantial heterogeneity. (Liu et al., 2026, Front Neurol)

The review includes different forms of BCI combined training, so pooled results cannot be attributed specifically to a particular exoskeleton, FES, or BSI. This round verified the methods, results, and related pooled data, but did not review all original trials item by item; the review's search cutoff also does not represent the complete evidence base at the end of 2026.

## Current Maturity and Translation Conditions

Material verification date for this node: 2026-12-07. The judgments below are limited to the representative materials included and are not an exhaustive survey of global products or clinical trials.

### Verified Scope

| Level | Current evidence and boundaries |
| --- | --- |
| Engineering and human feasibility | EEG can trigger gait assistance, and implanted cortical recording can participate in stimulation modulation; different systems operate at different control levels. |
| Physical standing and walking | Human experiments exist for lower-limb FES, exoskeletons, and brain–spine interfaces; support, residual movement, and supervision conditions must be retained. |
| Home use | BSI has single-person home application and long-term stability records, but cannot be extrapolated to general independent use. |
| Rehabilitation treatment | Randomized pilot trials exist for SCI and pooled evidence from randomized trials for stroke; walking speed, endurance, and independent walking should still be evaluated separately. |
| Long-term population benefit | This round obtained insufficient evidence to determine long-term success proportions, community safety, caregiving burden, and quality-of-life gains across injury populations. |

(King et al., 2015, J Neuroeng Rehabil; López-Larraz et al., 2016, Front Neurosci; Lorach et al., 2023, Nature; Hu et al., 2026, Ann Neurol; Liu et al., 2026, Front Neurol)

### Clinical Research and Regulatory Boundaries

The study by Lorach et al. belongs to the STIMO-BSI human-research context, with the prior STIMO trial registered as NCT02936453; the pilot randomized trial by Hu et al. is registered as ChiCTR2300074503. Trial registration, human research, and commercial marketing authorization cannot substitute for one another. (Lorach et al., 2023, Nature; Hu et al., 2026, Ann Neurol)

This round did not verify item by item the marketing authorization, indications, commercial deployment, or reimbursement status of specific brain-controlled combined systems across jurisdictions. The compliance status of conventional stimulators or exoskeletons also cannot automatically extend to a newly added BCI control chain. This node makes no conclusion about current purchasability or routine clinical availability of specific products.

### Recommended Translation Check Conditions

1. Set goals separately according to user needs for safe standing, assisted walking, rehabilitation, and real-life independence, comparing with suitable existing assistive methods.
2. Record actual body-weight support, walking aids, mechanical support, caregiving, and degree of robot automation.
3. Validate rising, static balance, stepping, turning, stopping, and safe exit separately; complex terrain requires separate validation.
4. In rehabilitation studies, use appropriate controls, predetermined outcomes, blinded evaluation, and sustained follow-up, specifying device-on and device-off conditions.
5. Evaluate cross-day signal stability, system configuration, donning and doffing, assistance, maintenance, real-task usage frequency, and reasons for withdrawal.
6. For implantable solutions, evaluate long-term recording and stimulation support, failure handling, and medical-service arrangements after the study ends.
7. Retain a safe backup mobility route, avoiding substitution of experimental walking ability for necessary daily mobility support.

The above are proposed evaluation requirements, not established general clinical access standards.

## Safety, Ethics, and Practical Limits

### Reported Safety Information

The single-person study by King et al. observed no study-related adverse events; real overground tasks used body-weight support and a fall-protection system, while false triggers still occurred. The eight-person randomized pilot trial by Nicolelis et al. reported no withdrawals or adverse events in either group. These observations describe only the safety scope of the corresponding studies. (King et al., 2015, J Neuroeng Rehabil; Nicolelis et al., 2022, Sci Rep)

This round did not fully review BSI implantation-related adverse events, reoperations, and long-term maintenance records, nor are there comparable long-term safety exposure data across routes. Non-reporting of events, unobtained data, and proven safety are different facts.

### Main Potential Risks

The following are application risk-check items and do not mean that all corresponding harms were reported in the trials above.

| Risk or limitation | Evaluation focus |
| --- | --- |
| Falls and abnormal loading | Standing, stepping, stopping, and turning involve balance and musculoskeletal loading, requiring professional assessment and protection. |
| Neural false triggers and missed detections | Erroneous stepping or failure to stop in time can affect stability; EEG-FES experiments reported false triggers and temporal differences in actual stopping. (King et al., 2015, J Neuroeng Rehabil) |
| Stimulation-related discomfort and fatigue | Repeated muscle contractions can change movement quality; skin and stimulation tolerance in people with impaired sensation require professional monitoring. |
| Mechanical fitting and failure | Joint coupling, strap pressure, support devices, and failure modes can affect physical safety. |
| Implantation and long-term medical risks | Implanted brain recording and spinal stimulation devices require additional surgical procedures and long-term medical support; risks should be checked against the actual protocol. |
| Postural and systemic tolerance | People with high SCI and others need consideration of individual risks such as orthostatic hypotension, autonomic dysreflexia, and cardiopulmonary tolerance. |
| Movement artifacts and environmental limits | Signal quality, device state, fatigue, and environmental complexity can affect control. |
| Long-term burden | Configuration, training, caregiving, maintenance, and cost may constrain sustained use; sufficient quantitative data are lacking. |

### Recommended Safety and Ethical Requirements

- **Professional supervision:** Standing, walking, human electrical stimulation, and implantation involve medical and mechanical risks; this node is not an operating guide for self-adjusting stimulation or weight-bearing devices.
- **Independent protection:** Neural classification results should not be the sole safeguard. Stopping, support, fall protection, communication-failure handling, and backup mobility plans need separate validation.
- **Control authority and autonomy:** Clarify the scope of automated intervention and respect the user's right to pause, refuse, or adopt another mobility method.
- **Informed consent:** Explain the difference between assisted function and voluntary recovery, sample limitations, potential risks, training burden, and long-term support arrangements.
- **Privacy and equity:** Protect neural recordings, clinical assessments, and home-use data, respect differing individual mobility needs, and do not make recovery of walking the sole success criterion for all disabled people.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (King et al., 2015, J Neuroeng Rehabil) | King CE, Wang PT, McCrimmon CM, Chou CCY, Do AH, Nenadic Z. (2015). The feasibility of a brain-computer interface functional electrical stimulation system for the restoration of overground walking after paraplegia. | Journal of NeuroEngineering and Rehabilitation, 12, 80; 2015-09-24. | [DOI/full text](https://doi.org/10.1186/s12984-015-0068-7) | Original human proof of concept; Methods, Results, caption of Figure 6, and related main text | Single T6 AIS B participant, overground walking, body-weight support, false triggers, ITR, safety conditions; all supplementary files not reviewed. |
| (López-Larraz et al., 2016, Front Neurosci) | López-Larraz E, Trincado-Alonso F, Rajasekaran V, et al. (2016). Control of an Ambulatory Exoskeleton with a Brain–Machine Interface for Spinal Cord Injury Gait Rehabilitation. | Frontiers in Neuroscience, 10, 359; 2016-08-03. | [DOI/full text](https://doi.org/10.3389/fnins.2016.00359) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4971110/) | Original human feasibility study; abstract, inclusion criteria, and relevant Methods text | EEG gait intent, 3 healthy participants and 4 SCI patients, balance support, and shared control; individual trial results not fully checked. |
| (Donati et al., 2016, Sci Rep) | Donati ARC, Shokur S, Morya E, et al. (2016). Long-Term Training with a Brain-Machine Interface-Based Gait Protocol Induces Partial Neurological Recovery in Paraplegic Patients. | Scientific Reports, 6, 30383; 2016-08-11. | [DOI](https://doi.org/10.1038/srep30383) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27513629/) | Human longitudinal observational study; abstract and accessible main-text passages | 8 chronic SCI participants, 12 months of multi-component training; no concurrent control, BMI contribution cannot be separated. |
| (Nicolelis et al., 2022, Sci Rep) | Nicolelis MAL, Alho EJL, Donati ARC, et al. (2022). Training with noninvasive brain–machine interface, tactile feedback, and locomotion to enhance neurological recovery in individuals with complete paraplegia: a randomized pilot study. | Scientific Reports, 12, 20545; 2022-11-29. | [DOI](https://doi.org/10.1038/s41598-022-24864-5) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9709065/) · [Duke University archive](https://scholars.duke.edu/publication/1558825) | Randomized pilot study; institutional archive abstract and accessible Methods passages | 8 AIS A adults, two training groups, LEMS, and safety reporting; small sample, retrospective registration, combined intervention. |
| (Lorach et al., 2023, Nature) | Lorach H, Galvez A, Spagnolo V, et al. (2023). Walking naturally after spinal cord injury using a brain–spine interface. | Nature, 618, 126–133; published online 2023-05-24. | [DOI](https://doi.org/10.1038/s41586-023-06094-5) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/37225984/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10232367/) | Original human longitudinal study; abstract and accessible main text plus captions of Figures 3 and 4 | BSI, 40 rehabilitation sessions, 181-day home log, one-year stability, walking without stimulation; single participant and prior EES treatment; direct full-text access restricted, complete safety events not verified. |
| (Hu et al., 2026, Ann Neurol) | Hu X, Li N, Pang M, et al. (2026). Brain-Computer Interface-Controlled Exoskeleton Training for Lower-Limb Rehabilitation in Spinal Cord Injury: A Pilot Randomized Clinical Trial. | Annals of Neurology, 99, 1124–1138; 2026. | [DOI](https://doi.org/10.1002/ana.78144) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41480666/) | Single-center randomized pilot trial; publisher abstract and bibliography | 21 participants, 4 weeks of training, within-group improvement in 10MWT/6MWT and non-significant between-group differences; complete primary-outcome effect and safety records await full-text verification. |
| (Liu et al., 2026, Front Neurol) | Liu C, Han J, Wang Y, Liang X, Meng X. (2026). Effects of brain-computer interface-based rehabilitation on lower limb function and activities of daily living after stroke: a systematic review and meta-analysis. | Frontiers in Neurology, 17, 1746958; 2026-02-25. | [DOI](https://doi.org/10.3389/fneur.2026.1746958) · [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12975493/) | Systematic review and meta-analysis; relevant Methods and Results text | 13 RCTs, 582 participants, pooled FMA-LE/BBS/MBI effects and heterogeneity, single-study walking outcomes; search through 2025-09-11, original trials not all reviewed. |
