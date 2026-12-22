---
publish: true
aliases:
  - Brain-controlled wheelchair
  - Brain-actuated wheelchair
  - BCI-controlled wheelchair
title: Brain-Controlled Wheelchairs and Mobility Assistance
description: Using brain–computer interfaces to recognize movement intentions and control powered wheelchairs, providing an alternative mobility route for people with severe motor impairment; introducing navigation paradigms, shared control, human studies, real mobility evaluation, and conditions for safe translation.
created: 2026-12-19T06:26:15.659Z
---

# Brain-Controlled Wheelchairs and Mobility Assistance

> **One-sentence introduction:** Brain-controlled wheelchairs and mobility assistance use a brain–computer interface (BCI) to convert task-related neural activity into commands such as wheelchair direction, start/stop, or destination selection, providing an alternative mobility route for people with severe motor impairment who have difficulty using conventional wheelchair controllers. (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Tonin et al., 2022, iScience)

## Quick Understanding

The goal of a brain-controlled wheelchair (BCW) is not to restore walking to the user, but to enable them to control a passenger-carrying mobility device via neural input. In existing studies, users can issue turning commands through motor imagery, or select a destination by attending to visual stimuli, with the wheelchair's navigation system executing the path. (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Tonin et al., 2022, iScience)

To understand this application, three levels should be distinguished: neural-intent recognition, actual wheelchair movement, and independent mobility in daily life. Correctly recognizing a direction command does not guarantee the vehicle can pass through a narrow passage; successfully completing a prescribed route does not mean long-term outings without caregiver assistance.

Shared control is an important implementation approach for this application: the user decides how they want to move, and the robot uses environmental sensing and motion control to assist execution. Its value lies not only in obstacle avoidance but also in reducing the continuous control burden required of limited neural input. However, a path inferred by the robot cannot automatically be regarded as a path the user has explicitly selected. Existing studies support the feasibility of physical navigation under specific conditions, but long-term autonomous use and safe translation still require further validation. (Xia et al., 2025, J Neural Eng; Ukaegbu et al., 2026, Prog Biomed Eng)

## Application Needs and Applicable Scenarios

### Target Population and Functional Positioning

| User group | Main needs | Verified evidence scope |
| --- | --- | --- |
| People with severe spinal cord injury (SCI) and tetraplegia | Obtain alternative mobility input when hand or other residual movement is insufficient to effectively control a wheelchair | P300 wheelchair experiments in people with severe SCI exist, as do studies of people with tetraplegia driving a real wheelchair after motor-imagery training. (Chen et al., 2022, IEEE Trans Neural Syst Rehabil Eng; Tonin et al., 2022, iScience) |
| People with amyotrophic lateral sclerosis (ALS) and other progressive neuromuscular diseases | Maintain the possibility of autonomous mobility as conventional operating ability declines | Some wheelchair studies list them as intended beneficiaries, but this round did not obtain direct evidence sufficient to confirm long-term real-wheelchair driving effects in ALS. (Wang et al., 2014, Cogn Neurodyn) |
| Children and adolescents with severe neuromotor disabilities | Gain opportunities for powered mobility experience, environmental exploration, and mobility-skill training | A 2026 hybrid EEG–EOG virtual-wheelchair training study exists; not validation of real passenger-carrying wheelchair driving. (Marcaccini et al., 2026, Children) |
| Healthy participants | Validate neural input, control protocols, navigation, and robot-assistance methods | Early studies included physical wheelchair experiments; cannot conclude target patients have the same operating ability. (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Wang et al., 2014, Cogn Neurodyn) |

This node focuses on **functional substitution and assisted mobility**. Applicable populations should not be classified by disease name alone; residual movement, visual perception, attentional ability, postural support, respiratory support, driving experience, and personal preference should also be considered.

Manual joysticks, head control, eye control, sip-and-puff switches, scanning selection, and caregiver control can all be comparison options in individual adaptation. Whether to add a BCI should be decided based on actual need and relative benefit, not by treating brain control as the preferred method for all users.

### Functional Tasks and Application Boundaries

| Functional task | Specific goals and evidence boundaries |
| --- | --- |
| Basic driving | Start, stop, forward, backward, turning, and speed adjustment; hybrid-input prototypes support several of these actions. (Wang et al., 2014, Cogn Neurodyn) |
| Destination navigation | Choose a target among predefined locations, with the system guiding the wheelchair. (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng) |
| Complex indoor routes | Passing between furniture, turning, approaching doorways or corridors. (Tonin et al., 2022, iScience) |
| Movement in narrow spaces | Study shared control's help with narrow spaces and back-and-forth navigation. (Xia et al., 2025, J Neural Eng) |
| Mobility-skill training | Evaluate neural input and usage tolerance through virtual-wheelchair simulated driving tasks, without actually moving a passenger-carrying device. (Marcaccini et al., 2026, Children) |

This node concerns active interaction with a passenger-carrying mobility device such as a wheelchair as the execution end. Gait rehabilitation, functional electrical stimulation driving one's own lower limbs, brain-controlled exoskeletons, and telepresence robots have different functional goals, and their results should not replace wheelchair-mobility evidence. Virtual-wheelchair studies can illustrate training and feasibility but are not counted as real wheelchair-driving evidence.

## Scientific and Technical Foundations

### Neural Signals and Interaction Paradigms

The direct wheelchair-navigation studies obtained this round mainly used non-invasive scalp electroencephalography (EEG). Different schemes differ in neural-signal features, command forms, and user-capability requirements.

| Paradigm | Control basis and method | Key prerequisites |
| --- | --- | --- |
| Motor imagery (MI) and sensorimotor rhythm (SMR) | Identify EEG activity changes associated with different imagined movements, e.g. mapping different motor imagery to left/right turns. | Requires formable, recognizable, repeatable neural modulation and learning control timing through feedback; classification ability is not the only determinant. (Tonin et al., 2022, iScience) |
| P300 event-related potential (ERP) | Use brain responses elicited by attending to target stimuli for discrete option recognition, e.g. destination or function selection. | Requires stimulus perception and attention conditions suitable for the user; stimulus-selection time and task burden must be evaluated. (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng) |
| Steady-state visual evoked potential (SSVEP) | Determine the target option from EEG frequency responses associated with periodic visual stimuli. | Usually requires maintained attention to the corresponding stimulus; resource allocation between visual interaction and observing the driving environment needs evaluation. A 2026 systematic review lists it alongside MI as common wheelchair BCI paradigms. (Ukaegbu et al., 2026, Prog Biomed Eng) |
| Hybrid BCI | Combine multiple neural features, or combine EEG with non-neural input such as electrooculography (EOG). | Must state what signal each function uses; e.g. blink-triggered stopping is EOG input, not independent brain-signal decoding. (Wang et al., 2014, Cogn Neurodyn) |

Neural-activity recognition produces limited commands or control quantities, not direct reading of all of the user's movement intentions, destinations, or thoughts. The performance of implanted BCIs in other external-device-control tasks cannot substitute for direct validation of safe passenger-carrying wheelchair navigation.

### Control Hierarchy and Robot Execution

Three functional levels can be distinguished by what the user controls:

| Control level | Information provided by user | Work performed by robot |
| --- | --- | --- |
| Low-level control | Actions such as forward, turn, stop, or speed | Convert commands to actuator actions; may have independent protection measures. |
| Local navigation | Desired direction of movement, local goal, or path correction | Adjust motion according to nearby obstacles and spatial constraints. |
| High-level goal control | Destination or predefined target location | Localization, path planning, trajectory tracking, and necessary obstacle avoidance. |

This is a functional summary for applications, not a hierarchy uniformly used by all papers. Shared control can span multiple levels; high-level goal selection also does not mean the robot can navigate completely autonomously in any unknown environment. Examples of destination guidance and motor-imagery shared control are found in Rebsamen's and Xia's studies respectively. (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Xia et al., 2025, J Neural Eng)

### From Neural Signals to Movement Actions

A brain-controlled wheelchair can be divided functionally into the following links:

1. Neural-signal acquisition, quality checking, and feature extraction.
2. Estimate discrete intent or continuous control quantity according to a calibration model.
3. Perform command-state management, handling confirmation, absence of valid commands, mode switching, and stop requests.
4. Combine available environmental sensing and navigation logic to determine wheelchair motion commands.
5. Execute actions through the powered wheelchair controller and feed status back to the user.

This is a functional abstraction of reported systems, not a fixed hardware architecture. Sensors, navigation algorithms, and underlying drives are linked to neural decoding but can be validated independently. (Wang et al., 2014, Cogn Neurodyn; Tonin et al., 2022, iScience)

### Synchronous, Asynchronous, and No-Control States

Synchronous control usually makes selections within predetermined stimulus or trial windows; asynchronous control allows the user to issue commands at times acceptable to the system on their own. The latter requires special evaluation of system behavior when there is no operating intent.

Three states should be distinguished: the user has no intention, the decoder outputs no valid new command, and the vehicle is in a stopped state. These are not equivalent. For example, some shared-navigation systems continue moving when there is no new direction command. If the system design interprets absence of a new command as continued forward motion, a user-understandable stopping mechanism must be separately established.

### Shared Control and Environmental Sensing

Shared control uses environmental information and user commands together to determine motion. Environmental sensing can include obstacle ranging, depth images, and spatial localization; navigation software thereby adjusts paths or restricts potentially colliding actions. The artificial potential field (APF) is one method used in existing wheelchair shared-control research, constructing a field from environmental obstacles and neural input for navigation decisions. (Xia et al., 2025, J Neural Eng)

The use of laser ranging, depth cameras, or artificial-intelligence algorithms alone does not establish reliable obstacle-avoidance ability. Sensor coverage, environmental changes, dynamic obstacles, misidentification, and conflict between the user and automatic control should each be evaluated.

### User Learning and Decoder Adaptation

Long-term use depends both on the system's ability to recognize neural activity and on whether the user can learn to issue appropriate, timely commands from feedback. Tonin et al. found different learning trajectories among three participants; participants with similar decoding accuracy could still show different actual navigation abilities. The association between reported neural-activity changes and skill learning should not be directly interpreted as a demonstrated causal mechanism or as recovery of limb movement. (Tonin et al., 2022, iScience)

## Implementation Approaches and Interaction Tasks

### Representative Implementations

| Implementation | Division of operations | Conditions and limitations |
| --- | --- | --- |
| P300 destination selection and path guidance | The user selects a preset location and the robot moves along a guided path; a faster stop input is also set. | Suited to environments with clear locations and paths; results under preset-path constraints do not represent free navigation in unfamiliar environments. (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng) |
| MI, P300, and EOG hybrid driving | Motor imagery, attending to visual stimuli, and deliberate blinks share direction, speed, and start/stop functions. | Wang et al.'s prototype used blinks for stopping; validated on healthy participants, cannot assume suitability for those with insufficient eye-movement ability. (Wang et al., 2014, Cogn Neurodyn) |
| Self-paced MI with robot shared control | The user actively issues turning commands according to the environment, and the robot handles part of continuous motion and navigation. | Indoor-navigation experiments after long-term training in people with tetraplegia exist; effects differ between users. (Tonin et al., 2022, iScience) |
| Potential-field shared control | Fuses motor-imagery decoding with obstacle information to assist general-space and narrow-space navigation. | Real- and virtual-wheelchair control experiments exist; this round verified only the abstract and did not confirm all participants' clinical status or complete safety conditions. (Xia et al., 2025, J Neural Eng) |
| Hybrid EEG–EOG virtual training | Kinesthetic motor imagery for turning, deliberate blinks for discrete commands. | Can evaluate children's control feasibility, burden, and simulator tolerance; cannot yet justify approval for actual driving. (Marcaccini et al., 2026, Children) |

### Usage Workflow and Interaction Conditions

The following is a functional flow and proposed checkpoints summarized from existing implementations, not a unified clinical driving protocol:

1. **Pre-use assessment:** Select an individually suitable input method; check seating and postural support, perceptual ability, mobility goals, and care needs.
2. **Device preparation:** Check neural-signal quality, wheelchair status, power supply, communication and environmental-sensing functions, and confirm an emergency stop can be independently performed.
3. **Calibration and training:** First verify neural commands and feedback learning, then verify start/stop and turning in a constrained environment; record participants who fail to meet operating conditions.
4. **Online mobility:** Use direct action control, local shared control, or destination selection according to the task; provide understandable mode and direction feedback.
5. **Arrival and ending:** Verify stopped state and correct destination; handle signal loss, control conflict, or other anomalies through a validated safety mechanism.

Electrode installation, controller initialization, environment setup, caregiver assistance, and researcher monitoring should be counted in total usage burden, not only the time spent completing driving tasks.

### Stopping and Task Control

Wang et al.'s hybrid scheme detected deliberate blinks as a stop input while in motion. Its Table 4 two blink schemes reported reaction times of 3.0 ± 0.5 s and 4.5 ± 0.6 s respectively, and mean false-trigger frequencies of 0.3 ± 0.1 times/min and 0 times/min. These values are results under experimental conditions, not the full braking time from hazard appearance to complete vehicle rest. (Wang et al., 2014, Cogn Neurodyn)

Actual safety evaluation should consider perception, command recognition, communication, controller response, and mechanical braking separately. Even a well-performing stop command in research cannot directly replace an independent, validated emergency stop and fault-protection measures.

## Application Evaluation and Real Evidence

### Evaluation Metrics and Conventions

The following is an evaluation framework recommended for this application, not a unified industry standard or clinical admission threshold.

| Evaluation dimension | Metrics and interpretation |
| --- | --- |
| Neural decoding | Online accuracy, command-detection time, information transfer rate (ITR), proportion of rejected outputs; record classes, trial windows, and error handling. |
| Non-intentional control | Frequency of erroneous starts, turns, or stops during periods without operating intent, reporting signal outputs and actual vehicle actions separately. |
| Navigation tasks | Complete-route success rate, pass rate at each landmark or target point, timeouts, deviation, and manual takeover; clarify denominators and failure criteria. |
| Time efficiency | Total travel time, waiting for recognition, pauses, replanning, and recovery time; successful-trial time must be presented together with failure rate. |
| Movement quality | Path deviation, number of turns, trajectory smoothness, distance to obstacles; state reference path and measurement definitions. |
| Safety | Collisions, near-miss events, erroneous movement, emergency-stop success rate, stop response time, and braking distance; observation duration, distance, and hazard scenarios should be recorded simultaneously. |
| Automation contribution | Number of valid neural commands, robot-assistance time, manual takeovers, and user's ability to actively cancel or correct. |
| Usage burden | System preparation, training and recalibration time, subjective workload, fatigue, and personnel assistance. |
| Actual mobility benefit | Frequency of real-life autonomous mobility tasks, activity participation, willingness to use, care needs, and long-term device availability. |

Note in particular: when expressed in bit/min or bit/s, information transfer rate reflects information-transfer performance under a specific encoding and task, and is not equivalent to vehicle speed, navigation success rate, or emergency-stop capability.

### Representative Real-Wheelchair Studies

| Study | Subjects, task, and system | Main results | Evidence boundary |
| --- | --- | --- | --- |
| (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng) | Participants without motor impairment; P300 predefined-destination selection and virtual guided path. | Supports combining goal selection with automatic path execution in familiar environments to reduce continuous control demand. | Abstract-level verification; unverified sample size, specific timing, and stopping performance not cited. |
| (Wang et al., 2014, Cogn Neurodyn) | 4 healthy participants; indoor real wheelchair, MI, P300, EOG hybrid input. | All four could operate the prototype; seven driving actions implemented, without relying on automatic navigation. | Stopping used deliberate blinks; not evidence of pure brain-controlled driving in severely paralyzed people. |
| (Chen et al., 2022, IEEE Trans Neural Syst Rehabil Eng) | 10 participants with severe SCI; three sessions each, ten preset tasks each; P300 wheelchair. | Mean accuracy 94.8%, ITR 4.2 bit/min; NASA-TLX workload reported range 10.0–25.5. | Abstract-level verification; accuracy cannot be directly interpreted as whole-route success; complete collision records, task denominators, and follow-up not verified. |
| (Tonin et al., 2022, iScience) | 3 people with severe tetraplegia from SCI; self-paced MI, shared control, passing four landmarks in a real indoor environment set up in a rehabilitation facility. | All participants passed the first landmark, but performance diverged at later landmarks; hardest fourth-landmark pass rates were 80%, 0%, 20% respectively. | Small sample, controlled setting, research-support conditions; not interpretable as all three reliably completing the full route. |
| (Xia et al., 2025, J Neural Eng) | 12 people in virtual experiments, 5 in real-wheelchair experiments; comparing keyboard, BCI-only, and shared control. | Real-wheelchair back-and-forth navigation overall success rate rose from 23.33% with BCI-only to 66.67% with shared control; mean navigation time reduced by nearly 100 s. | Abstract-level verification; participants' disease status, statistical denominators, and all route settings not fully confirmed. |

The samples, control mechanisms, and task conventions differ across studies; the 94.8% command-related accuracy is not directly compared with real-route success rates, nor is it used to rank technical approaches.

### Key Study: Navigation Performance in Severe Tetraplegia

Participants P1, P2, P3 in the Tonin et al. study underwent 29, 11, and 11 experimental days respectively, spanning 5, 3, and 2 months (original Table 1). Navigation tasks were conducted in a roughly 15 m × 7 m room in a rehabilitation facility, furnished with four designated landmarks. Figure 4B reports the proportion of repeated attempts meeting requirements at each landmark:

| Landmark | P1 | P2 | P3 |
| --- | ---: | ---: | ---: |
| WP1 | 100% | 100% | 100% |
| WP2 | 100% | 20.0% | 66.6% |
| WP3 | 100% | 75.0% | 100% |
| WP4 | 80.0% | 0% | 20.0% |

Data location: original Results section "Driving the wheelchair in an ecological environment", Figure 4B, and Methods. Numbers of attempts at different landmarks should not be assumed equal, and full-route success rates should not be back-calculated from the above percentages. (Tonin et al., 2022, iScience)

The study also reported that P2 still had actual driving difficulties at roughly 70% decoding accuracy. This suggests application evaluation cannot rely solely on EEG classification level. The study used simulated controls to estimate the effect of removing shared control and did not have all participants repeat the no-robot-assistance condition on a real wheelchair, so that part cannot be treated as a randomized crossover comparison of real driving. (Tonin et al., 2022, iScience)

### Recent Shared-Control and Simulation-Training Evidence

Xia et al. reported two validation environments in the same study: overall success rate in a complex virtual scene rose from 8.33% to 83.33%, and the real-wheelchair back-and-forth task rose from 23.33% to 66.67%. This indicates virtual and physical tasks must each be reported separately. The paper's abstract also reported the success-rate difference between shared control and keyboard control did not reach statistical significance (p > 0.05); this is not a formal equivalence or non-inferiority proof. (Xia et al., 2025, J Neural Eng)

A pediatric exploratory study published November 2026 enrolled 6 people with severe neuromotor disabilities, mean age 13.00 ± 3.52 years; 4 completed the virtual-wheelchair training protocol, and 2 stopped after T3 because sufficiently stable BCI control was not obtained. Mean online classification accuracy at the selected sessions was 67%, and 77% when only successful evaluations were counted. Both calculation conditions and non-completers should be retained, to avoid citing only the higher value. The study's actual execution end was a virtual-wheelchair simulator, not a passenger-carrying wheelchair. (Marcaccini et al., 2026, Children)

### Systematic Review and Overall Evidence Distribution

Ukaegbu et al. published a systematic review in 2026, searching 2000 through April 2025, focusing on non-invasive BCIs and actual wheelchair navigation. Of 149 documents reviewed in full, 47 studies met inclusion criteria:

| Items reported in review | Number |
| --- | ---: |
| Included studies | 47 |
| Studies involving participants with motor disabilities | 6 |
| Studies using little or no obstacle avoidance | 31 |
| Studies including proportional control | 5 |

This review used narrative synthesis and reported variation in study quality. The above numbers should be understood according to the review's inclusion criteria, not as real-time statistics for the whole field through end of 2026, nor as patient success rates. Original studies from late 2025 and 2026, published after the search cutoff, should not be mistakenly described as included in the review. (Ukaegbu et al., 2026, Prog Biomed Eng)

## Current Maturity and Translation Conditions

### Verified Application Scope

Data verification date for this node: 2026-12-07. The following judgments are limited to the representative studies included and are not exhaustive investigations of global trials, products, or regulatory databases.

- **Engineering prototypes and healthy-participant testing:** Destination control of real wheelchairs, hybrid input and other approaches have direct human experiments.
- **Target-population validation:** Prescribed tasks and indoor routes have been validated in people with severe SCI; research scale and evaluation conditions are limited, and individual control ability differs.
- **Recent technical research:** New evidence exists for shared control in narrow spaces and virtual mobility training in children with severe neuromotor disabilities, but at different validation levels.
- **Sustained real use:** This round did not obtain sufficient direct evidence to confirm long-term autonomous driving without researcher monitoring, safety in complex public environments, reduced caregiving burden, or sustained improvement in activity participation.

Training spanning months cannot substitute for evidence of months of independent home driving. Real indoor-venue experiments also cannot be directly extrapolated to outdoor roads, slopes, crowded crowds, elevators, or public transport.

### Standards and Regulatory Boundaries

The International Organization for Standardization (ISO) ISO 7176-14:2022 specifies safety and performance requirements and related test methods for power and control systems of electrically powered wheelchairs and scooters within its scope, covering normal use and certain abnormal and fault conditions. The ISO official catalogue also lists a 2025 amendment, Amd 1, containing corrections to the referenced standard. (ISO, 2022, ISO 7176-14; ISO, 2025, ISO 7176-14/Amd 1)

This round verified only the standards' official catalogue and public scope descriptions, not all clauses, test conditions, or conformity criteria of the paid standards. No conformity conclusion for a specific system can therefore be provided, and the compliance status of a basic powered wheelchair cannot be automatically extended to an added BCI control chain and robot-assistance software.

This round did not verify item by item the registration, marketing authorization, commercial deployment, and indications of brain-controlled wheelchair products in various regions. Terms such as "clinically validated" and "safe and reliable" used in papers are not directly interpreted as regulatory approval or demonstrated long-term clinical safety.

### Recommended Translation Checkpoints

The following are evaluation recommendations based on application needs and observed evidence limitations, not established uniform clinical admission thresholds:

1. Evaluate input suitability for the target user, comparing the relative benefits of conventional joystick, head control, eye control, switches, and BCI; preserve the user's right to choose an assistive method.
2. Verify the complete preparation and exit process, including electrode donning/doffing, recalibration, power supply, caregiver assistance, and fault recovery.
3. Evaluate stopping, turning, passing through doorways, and obstacle avoidance in stages, recording complete successes and failures under different obstacle layouts, floor surfaces, and lighting conditions.
4. Conduct independent risk verification for dynamic obstacles, slopes, step edges, communication interruption, low battery, and localization failure; unverified scenarios must not be assumed applicable.
5. Record real-use frequency, independent tasks, assistance needs, maintenance burden, user satisfaction, and activity participation over a sufficient observation period.
6. Evaluate whether shared-control interventions are understandable and cancelable, avoiding automation adding new operational barriers or causing the user to lose control over destination and stopping.

## Safety, Ethics, and Real-World Limitations

### Reported Human Safety and Tolerance Information

In Chen et al.'s experiments with participants with severe SCI, mean systolic blood pressure changed from 113 ± 13.7 mmHg before the experiment to 114 ± 11.9 mmHg after (p = 0.122), and mean heart rate was 79 beats/min both before and after (respective dispersion values 8.4 and 8.2 beats/min, p = 0.147). The abstract did not show statistically significant changes in these measures, but they cannot replace full mechanical safety, collision, adverse-event, and long-term follow-up evaluation. (Chen et al., 2022, IEEE Trans Neural Syst Rehabil Eng)

The pediatric virtual-training study reported no participant withdrew due to virtual-reality-related discomfort or side effects, but some stopped training because of unstable control. Tolerance of virtual training is not real passenger-carrying wheelchair safety evidence. (Marcaccini et al., 2026, Children)

This round did not obtain sufficient long-term incident monitoring, serious adverse-event, and standardized safety-exposure data for real wheelchairs, and gives no accident probability or overall safety conclusion.

### Main Risks and Real-World Limitations

| Risk or limitation | Description and evidence boundary |
| --- | --- |
| Unintended start, erroneous turns, missed stop detection | Neural-control risks requiring validation; discrete-classification performance does not indicate reliability of all actions. |
| Stop delay and braking distance | The full intent-recognition-to-physical-stop process should be evaluated; command-detection time alone cannot demonstrate effective emergency stopping. |
| Collision, overturning, and falls | Potential mechanical hazards of passenger-carrying mobility devices, especially on slopes, curbs, and narrow areas. This round does not describe these hazards as reported injury events. |
| Environmental-sensing failure | The robot may fail to adequately recognize obstacles, edges, or moving people; adopting obstacle-avoidance algorithms is not equivalent to passing safety tests. |
| User learning and individual differences | Some users may need lengthy training or fail to form stable control; patient studies report diverging navigation abilities and virtual-training non-completers. (Tonin et al., 2022, iScience; Marcaccini et al., 2026, Children) |
| Visual and EOG-input limitations | Some hybrid schemes depend on executable blinks or attention to visual stimuli and cannot be extrapolated to users lacking those abilities. |
| Long-term support and accessibility | Donning/doffing, setup, maintenance, postural support, and personnel assistance can all affect real use. Reliable long-term cost and caregiving-burden quantification is lacking this round. |

### Recommended Safety Design and Ethical Requirements

The following are implementation-level risk-management recommendations, not a claim that existing research prototypes have all implemented them, nor a substitute for applicable regulations and professional wheelchair-fitting assessment.

- **Independent stop and backup control:** A single neural-classification result should not be the sole safety protection. Provide validated stop, manual-takeover, and backup-control routes matched to individual ability and on-site risk.
- **Fail-safe:** Define safe states for communication loss, signal anomaly, control conflict, or environmental-sensing failure; verify deceleration, braking, and stopping stability on slopes.
- **Control-rights allocation:** The user should be able to understand which control mode the system is in, know when automatic control intervenes, and be able to cancel or change the goal under appropriate conditions.
- **Scenario limits:** Passenger-carrying prototypes without dedicated validation should not be treated as routine tools for independent driving on public roads or other high-risk environments.
- **Informed consent and autonomy:** Explain neural-control success rates, failure modes, training burden, automatic-navigation authority, and exit conditions; respect the user's choice to decline BCI.
- **Privacy and data security:** Clarify the collection purposes, access permissions, and retention periods for EEG, spatial maps, environmental video, and mobility logs; protect information of the user and other people in the environment.
- **Equity and accessibility:** Consider varying input abilities, wheelchair fitting, cost, and long-term maintenance resources among people with disabilities; do not exclude other assistive options by a single experimental success criterion.

The OECD Recommendation on Responsible Innovation in Neurotechnology provides governance bases such as safety assessment, personal brain-data protection, and inclusiveness; it is not a wheelchair-technology performance standard or a safety certification for a specific medical device. (OECD, 2019, OECD/LEGAL/0457)

## References

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Rebsamen et al., 2010, IEEE Trans Neural Syst Rehabil Eng) | Rebsamen B, Guan C, Zhang H, et al. (2010). A brain controlled wheelchair to navigate in familiar environments. | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 18(6), 590–598. | [DOI](https://doi.org/10.1109/TNSRE.2010.2049862) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/20460212/) | Original human study; abstract | P300 destination selection, guided path and stop input; healthy participants, full text not fully verified. |
| (Wang et al., 2014, Cogn Neurodyn) | Wang H, Li Y, Long J, Yu T, Gu Z. (2014). An asynchronous wheelchair control by hybrid EEG–EOG brain–computer interface. | Cognitive Neurodynamics, 2014. | [DOI](https://doi.org/10.1007/s11571-014-9296-y) · [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4155067/) | Original human study; relevant full-text sections | Control paradigm, 4 healthy participants, seven actions, Table 4 stop reaction time and false triggers; not long-term driving validation in patients. |
| (Chen et al., 2022, IEEE Trans Neural Syst Rehabil Eng) | Chen X, Yu Y, Tang J, et al. (2022). Clinical Validation of BCI-Controlled Wheelchairs in Subjects With Severe Spinal Cord Injury. | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 30, 579–589. | [DOI](https://doi.org/10.1109/TNSRE.2022.3156661) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/35259107/) | Original human study; abstract | 10 participants with severe SCI, task setup, accuracy, ITR, NASA-TLX and vital signs; full safety events and follow-up not verified. |
| (Tonin et al., 2022, iScience) | Tonin L, Perdikis S, Kuzu TD, et al. (2022). Learning to control a BMI-driven wheelchair for people with severe tetraplegia. | iScience, 25(12), 105418. | [DOI](https://doi.org/10.1016/j.isci.2022.105418) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9801246/) · [Institutional archive](https://repository.essex.ac.uk/33492/) | Original human longitudinal study; text of relevant sections from author-institution archive full text | Table 1, text adjacent to Results Figure 4, Discussion, Methods; three-person navigation, training duration, and shared-control simulation. Web-PDF image verification unsuccessful; numbers adopt explicitly reported text; not all supplementary material verified. |
| (Xia et al., 2025, J Neural Eng) | Xia Y, Wei Y, Li S, Mai X, Luo R, Zhu X, Meng J. (2025). A potential field shared control approach for wheelchair navigation via brain-computer interface. | Journal of Neural Engineering, 22(6), 2025-12-29. | [DOI](https://doi.org/10.1088/1741-2552/ae2ccc) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41397350/) | Original human study; abstract | Virtual and real wheelchairs, BCI-only/shared-control/keyboard conditions; clinical status and full statistical denominators pending verification. |
| (Ukaegbu et al., 2026, Prog Biomed Eng) | Ukaegbu UF, Houshmand S, Hammond L, Adams K, Andersen J, Rouhani H. (2026). Navigation paradigms for non-invasive BCI-controlled wheelchairs: a systematic review. | Progress in Biomedical Engineering, 8(2), 022008; published 2026-04-15. | [DOI](https://doi.org/10.1088/2516-1091/ae5563) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41861408/) | Systematic review; abstract and publisher-available excerpts | Search range 2000 to April 2025, 47 included studies, real-wheelchair paradigms, and target-population evidence distribution; not a full statistic through end of 2026. |
| (Marcaccini et al., 2026, Children) | Marcaccini K, Pulvirenti F, Pierotti F, et al. (2026). Hybrid EEG–EOG Brain–Computer Interface for Virtual-Reality Powered Mobility Training in Children with Severe Neuromotor Disabilities: A Multiple-Case Feasibility Study. | Children, 13(11), 1531; published 2026-11-05. | [DOI/publisher full text](https://doi.org/10.3390/children13111531) | Exploratory multiple-case feasibility study; abstract and method-related text | 6 children and adolescents, 4 completed, evaluation selection criteria, burden and VR tolerance; virtual wheelchair only, no proof of real driving. |
| (ISO, 2022, ISO 7176-14) | ISO (2022). Wheelchairs — Part 14: Power and control systems for electrically powered wheelchairs and scooters — Requirements and test methods. | ISO 7176-14:2022, 3rd edition. | [ISO official catalogue](https://www.iso.org/standard/72408.html) | International standard; official public scope description | Safety and performance requirements for power and control systems; full standard clauses not obtained, no conformity assessment performed. |
| (ISO, 2025, ISO 7176-14/Amd 1) | ISO (2025). Wheelchairs — Part 14: Power and control systems for electrically powered wheelchairs and scooters — Requirements and test methods — Amendment 1: Correction of referred standard. | ISO 7176-14:2022/Amd 1:2025. | [ISO official catalogue](https://www.iso.org/standard/88739.html) | International standard amendment; official catalogue | Verified existence and title of amendment; full amendment clauses not verified. |
| (OECD, 2019, OECD/LEGAL/0457) | OECD (2019). Recommendation of the Council on Responsible Innovation in Neurotechnology. | OECD/LEGAL/0457. | [Official document](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457) | Formal governance recommendation; relevant official document content | Neurotechnology safety, privacy, and inclusiveness; not a wheelchair-product safety certification. |
