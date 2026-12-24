---
publish: true
type: application
title: "Brain-Controlled Computer Cursors and Digital Devices"
description: "Using brain–computer interfaces to achieve cursor movement, target selection, and general digital-device operation, providing alternative digital access for people with severe motor impairment; introducing control methods, human studies, home-use evidence, and translational limitations."
aliases:
  - "Brain-computer interface cursor control"
  - "BCI-based computer access"
review_status: needs_review
agent: GPT-6.2
---

# Brain-Controlled Computer Cursors and Digital Devices

> **One-sentence introduction:** Brain-controlled computer cursors and digital devices use a brain–computer interface (BCI) to convert task-related neural activity into control commands such as cursor movement, clicking, or interface selection, helping people who have difficulty using conventional input devices to access computers, tablets, and digital applications as a functional substitution or assistance application. (Hochberg et al., 2006, Nature; Nuyujukian et al., 2018, PLoS One)

## Quick Understanding

Brain-controlled computing does not require the computer to understand all of the user's thoughts; rather, it establishes a mapping between a limited set of neural activity and interaction actions. For example, the user attempts to move a hand or perform motor imagery and the system estimates cursor velocity; another type of task-related brain activity can trigger a click. It is also possible to move no cursor and instead use brain-electrical responses to select a target from predefined options. (Wolpaw & McFarland, 2004, PNAS; McFarland et al., 2008, J Neural Eng; Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng)

This application requires distinguishing three levels:

- **Cursor control:** Whether the cursor can be moved to a specified location and held there.
- **Interaction control:** Whether a target can be correctly selected, a click triggered, or an in-application command completed.
- **Digital access and actual function:** Whether complete tasks such as browsing the web, sending and receiving messages, and using applications can be completed, and whether the system can be used continuously in daily life.

Laboratory target-reaching and real digital tasks are supported by human studies. A single-participant longitudinal study published in 2026 also provides direct evidence of long-term use of a combined voice-and-cursor BCI in a private residence; this does not mean all systems or users can achieve the same independence. (Nuyujukian et al., 2018, PLoS One; Card et al., 2026, Nat Med)

## Application Needs and Applicable Scenarios

### Target Population and Functional Positioning

| User group | Main needs | Verified research scope |
| --- | --- | --- |
| People with tetraplegia from cervical spinal cord injury (SCI) | Gain an alternative input method when unable to effectively use a mouse, keyboard, or touchscreen | Studies of intracortical BCI controlling a cursor and a commercial tablet exist. (Hochberg et al., 2006, Nature; Nuyujukian et al., 2018, PLoS One) |
| People with amyotrophic lateral sclerosis (ALS) | Maintain digital information access, communication, and daily affairs as upper-limb function declines | Digital-access studies with intracortical, endovascular, and non-invasive EEG BCIs exist. (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Oxley et al., 2021, J Neurointerv Surg; Card et al., 2026, Nat Med) |
| People with severe motor impairment after brainstem stroke | Bypass damaged motor-output pathways to gain alternative computer-operation ability | A single-participant study shows cursor positioning and clicking tasks still performable about 1,000 days after implantation. (Simeral et al., 2011, J Neural Eng) |
| Healthy participants and other users with usable neural-control ability | Explore neural input, feedback learning, and novel human–computer interaction | Non-invasive cursor and browser experiments include healthy participants; the results cannot be directly extrapolated to functional benefit in people with severe motor impairment. (Wolpaw & McFarland, 2004, PNAS; Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng) |

Functional positioning mainly substitutes or supplements input capabilities such as mouse, touch, and switches. A user completing a digital task does not mean their own hand motor function has recovered. Whether a BCI is necessary should be assessed together with the individual's residual motor and eye-movement abilities, visual accessibility, usage preferences, the effect of existing assistive technologies, and implantation risk, not based solely on disease diagnosis.

### Main Tasks

| Functional task | Specific examples and boundaries |
| --- | --- |
| Pointer movement and target selection | One- or two-dimensional cursor positioning, clicking a specified target; a foundational task for general digital access. (Wolpaw & McFarland, 2004, PNAS; Simeral et al., 2011, J Neural Eng) |
| Web access | Browsing the web using brain-electrical target selection, or navigating webpages with a general pointer. (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Card et al., 2026, Nat Med) |
| General application operation | Using applications on a commercial tablet for messaging, media access, and other activities. (Nuyujukian et al., 2018, PLoS One) |
| Instrumental activities of daily living (IADL) | Completing shopping, financial affairs, and remote communication via a digital terminal; some implementations require eye-movement assistance. (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol) |
| Learning, work, and sustained digital access | Combining speech decoding and cursor control to write, browse the web, and make video calls; long-term individual use has been reported. (Card et al., 2026, Nat Med) |

The core of this node is **accessing and operating digital interfaces**, not any particular method of content generation. Entering text via an on-screen keyboard is one task of digital access; directly decoding attempted speech or handwriting trajectories to restore communication should be addressed in the corresponding communication-application node. Brain-controlled appliances, robotic arms, wheelchairs, and games, which have separate functional goals, are touched on only when illustrating general digital-access capability. Pure eye-movement, electromyographic, or voice input is not a BCI; in hybrid systems the specific contribution of each must be stated.

## Scientific and Technical Foundations

### Neural Information and Control Paradigms

| Neural signal and paradigm | Relation to digital operation | Main prerequisites and interpretation boundaries |
| --- | --- | --- |
| Scalp electroencephalography (EEG) and sensorimotor rhythm (SMR) | Uses modulable changes in μ- or β-band activity over sensorimotor areas to control one or more movement dimensions of the cursor. | Requires stably measurable rhythm-modulation ability and feedback training; not all brain-electrical changes should be interpreted as natural hand-movement trajectories. (Wolpaw & McFarland, 2004, PNAS; McFarland et al., 2008, J Neural Eng) |
| EEG and P300 event-related potentials | Identifies options via the event-related-potential differences from attending to a target stimulus, and maps these to browser-navigation commands. | Requires suitable stimulus presentation, perception, and attentional ability; discrete target selection is not continuous cursor movement. (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng) |
| Intracortical neural activity | Records neural activity with implanted microelectrodes to estimate continuous pointer velocity and discrete click states. | Requires implantation, neural recording, decoder training, and online feedback; one participant's success does not prove all can obtain equivalent control. (Hochberg et al., 2006, Nature; Simeral et al., 2011, J Neural Eng) |
| Endovascular electrode recording | Implants an electrode array via cerebral vessels to record movement-related cortical activity and converts recognizable states into switch commands. | The validated early general computer operation used brain-control clicking combined with eye-movement positioning and should not be called pure brain-controlled two-dimensional continuous cursor. (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol) |

Attempted movement and motor imagery are different task requirements, and which is used depends on user instructions and decoder configuration in the study. Decodability of neural activity is not limited to the hand motor cortex: the long-term study in 2026 implanted an array in the ventral precentral gyrus and used the same recording interface to support both attempted-speech decoding and cursor control. This is validation in a specific participant and cannot imply all brain regions have equivalent digital-control capability. (Card et al., 2026, Nat Med)

### From Neural Activity to Digital Operation

Functionally, a system can be summarized in five links: neural-signal acquisition, feature extraction, control-variable estimation, device-event mapping, and interaction feedback. This is an abstraction of existing implementations and does not represent one fixed hardware-software architecture. (Simeral et al., 2011, J Neural Eng; Nuyujukian et al., 2018, PLoS One)

Taking two-dimensional velocity control as an example, if the decoder outputs an estimated velocity $\hat{\mathbf{v}}_k=(\hat{v}_{x,k},\hat{v}_{y,k})$ at the $k$-th update instant, the cursor position can be updated as follows:

$$
\mathbf{p}_{k+1}=\mathbf{p}_k+\Delta t\,\hat{\mathbf{v}}_k
$$

where $\mathbf{p}_k$ is the two-dimensional cursor position and $\Delta t$ is the interval between adjacent updates. If position is in pixels and time in seconds, velocity is in pixels/second. This is a simplified kinematic expression of velocity-based control, not a reproduction of any paper's complete decoder; real systems may also apply gain, boundary constraints, smoothing, and state management.

In this configuration, continuous velocity and discrete selection must be estimated or defined separately. If there is cursor movement but no usable target-selection mechanism, the user still cannot complete general graphical-interface interaction. If only clicking is decoded and an eye-tracking system handles positioning, then the neural input provides the selection function rather than the entire pointer-movement process. (Simeral et al., 2011, J Neural Eng; Mitchell et al., 2023, JAMA Neurol)

### Closed-Loop Feedback and Calibration

The user sees the cursor move or the operation result and then adjusts subsequent neural control behavior, forming a closed-loop interaction. Offline decoder performance and online control performance cannot substitute for each other, because online behavior is also affected by feedback, speed-accuracy trade-offs, erroneous clicks, and user adaptation.

Brandman et al. conducted a rapid intracortical BCI calibration study in three people with tetraplegia and reported reaching stable decoder performance about three minutes after starting calibration. This result shows a specific online-calibration procedure can reduce one link in control preparation, but it is not equivalent to completing implant-device connection, computer startup, and all daily preparation within three minutes. (Brandman et al., 2018, J Neural Eng)

## Implementation Approaches and Interaction Tasks

### Representative Implementations

| Implementation approach | Division of tasks between user and system | Verified conditions |
| --- | --- | --- |
| EEG continuous or dimension-wise cursor control | The user modulates SMR and the system maps the corresponding signals to cursor movement and target selection. | Two-dimensional control and mouse-emulation tasks involving participants with SCI exist; no inference that all common software can be operated directly. (Wolpaw & McFarland, 2004, PNAS; McFarland et al., 2008, J Neural Eng) |
| EEG discrete target selection | The user attends to preset stimulus options and the system identifies the target and executes a browser command. | Dedicated browser tests with late-stage ALS participants exist; usually depends on application adaptation and a visual-stimulus interface. (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng) |
| Intracortical continuous movement and clicking | The same neural-recording interface provides pointer movement and selection commands. | Evidence of two-dimensional pointer and commercial-tablet operation in severely paralyzed people exists. (Simeral et al., 2011, J Neural Eng; Nuyujukian et al., 2018, PLoS One) |
| Endovascular BCI and eye-movement hybrid control | Eye movement positions the cursor and a brain-controlled switch selects; an automatic scanning interface may also be connected. | Evidence from real digital affairs and home training exists; not all participants are required to use the same input division. (Mitchell et al., 2023, JAMA Neurol) |
| Combined speech-and-cursor BCI | Neural signals are decoded separately into text and pointer operations, and the user switches or combines the two abilities by task. | Long-term use records from an ALS participant exist; text-generation ability and cursor metrics should be evaluated separately. (Card et al., 2026, Nat Med) |

### General Input versus Dedicated Interfaces

A dedicated BCI interface can reorganize web links, commands, and targets to reduce the number of steps or provide stimuli suited to brain-electrical recognition. A general pointer scheme can access original applications through the mouse interface supported by the device, but does not guarantee all complex gestures or software functions are available.

Nuyujukian et al. connected an intracortical BCI to an unmodified commercial tablet, transmitting pointer operations via a Bluetooth mouse interface. This shows that under specific configurations a BCI can serve as an alternative input device for a digital terminal without reimplementing neural decoding for every application. (Nuyujukian et al., 2018, PLoS One)

Mechanisms such as clicking, dwell selection, and automatic scanning have different false-trigger and time costs. Double-click, right-click, scrolling, drag-and-drop, and multi-touch should be verified separately; success with only left-click or simple target selection does not justify claiming all mouse, keyboard, and touchscreen capabilities have been achieved.

### Use Workflow

The following is a task flow summarized from representative studies, not a unified clinical operating procedure:

1. **Preparation:** Complete EEG electrode installation or external connection of the implanted interface, power supply, device pairing, and signal checking.
2. **Calibration:** Obtain decoder-training data with preset targets, movement tasks, or stimuli and check online control ability.
3. **Interaction:** Depending on configuration, move the cursor continuously, make discrete selections or trigger switches, and complete software commands.
4. **Feedback and error correction:** Check target highlighting, click results, and application state, and undo or retry when necessary.
5. **Maintenance and ending:** Pause and recalibrate when signal drift, connection anomaly, or user fatigue occurs; exit the session safely.

The preparation links, caregiver assistance, and researcher support in real use must be recorded separately. Wireless transmission is only a technical condition that reduces some connection constraints and does not necessarily mean no external components are needed or that the user can don and start the system independently. (Simeral et al., 2021, IEEE Trans Biomed Eng; Card et al., 2026, Nat Med)

## Application Evaluation and Real Evidence

### Evaluation Metrics

The following are recommended evaluation conventions for this application; values in specific studies are interpreted by their original definitions, and metrics from different tasks are not directly combined.

| Evaluation dimension | Recommended metrics and conventions |
| --- | --- |
| Cursor reaching | Proportion of trials entering the correct target area within a specified time; record target size, distance, layout, timeouts, and failure handling. |
| Target selection | Number of correct clicks or selected targets divided by all valid selection trials; record unselected, wrongly selected, and repeated selections separately. |
| Non-control state | Number of erroneous movements or clicks and observation duration when there is no operating intent; distinguish decoder output from actual application events. |
| Operation efficiency | Time to complete target selection, correct selections per unit time, and task throughput; report whether calibration, retries, and error penalties are included. |
| Trajectory quality | Path length, directional deviation, overshoot, and number of corrections; interpreted together with reaching success rate. |
| Complete digital task | Proportion and time of completing specified web access, application operations, or other digital affairs; record non-neural inputs and human assistance. |
| Use burden | Electrode installation time, recalibration frequency, fatigue, acceptability, sense of control, and reasons for discontinuation. |
| Long-term real use | Number of days of use, cumulative hours, system-available time, actual uses, and assistance needs; distinguish continuous signal recording from active interaction time. |

Simeral et al.'s cursor study reported target-acquisition and trajectory performance, while the commercial-tablet study used metrics such as selections per minute. These reflect different task levels and trial success rates cannot be directly interpreted as digital-affair completion rates. (Simeral et al., 2011, J Neural Eng; Nuyujukian et al., 2018, PLoS One)

### Comparability of Throughput

Information Transfer Rate (ITR) and cursor-task throughput are usually expressed in bit/s or bit/min, but different calculation methods and experimental setups are not equivalent. For two-dimensional grid tasks, reported values should retain target layout, selection rules, and error handling; for real applications, screen waiting, error recovery, and software response time should also be counted. This node does not recompute throughput reported in original studies or make cross-system rankings. (Simeral et al., 2011, J Neural Eng; Card et al., 2026, Nat Med)

### Representative Human Studies

| Study | Subjects, task, and system | Main verified results | Evidence boundary |
| --- | --- | --- | --- |
| (Wolpaw & McFarland, 2004, PNAS) | Human scalp EEG, adaptive algorithm, including participants with SCI; two-dimensional point-to-point control. | Humans can achieve two-dimensional cursor control with non-invasive EEG. | Foundational control task, not validation of a general operating system or long-term home benefit. |
| (Hochberg et al., 2006, Nature) | Person with tetraplegia, intracortical neural recording and external-device control. | Neural cursor used to open simulated email and operate external devices. | Simulated email is not verified independent real communication; early human feasibility study. |
| (McFarland et al., 2008, J Neural Eng) | Scalp EEG, adaptive control, including participants with SCI. | Achieved two-dimensional movement and target selection, emulating mouse movement and selection functions. | Does not prove long-term replacement of full mouse functionality. |
| (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng) | 10 healthy participants and 3 late-stage ALS participants; P300 dedicated browser. | Actual web-operation tasks were validated. | Abstract-level verification; no unverified individual accuracy or timing cited, no extrapolation to all ALS users. |
| (Simeral et al., 2011, J Neural Eng) | 1 person with tetraplegia, about 1,000 days after implantation, point-and-click tested over 5 consecutive days. | 41 of 96 electrodes yielded spike signals usable for decoding; mean correct target-acquisition rate was 91.3% (SD 0.1%). | A five-day experiment at a specific time point, not 1,000 days of continuous autonomous use; values follow the paper's abstract convention. |
| (Brandman et al., 2018, J Neural Eng) | 3 people with tetraplegia, rapid closed-loop intracortical BCI calibration. | Stable performance about 3 minutes after initialization; one first-time user obtained closed-loop two-dimensional control within 2 minutes. | Calibration performance does not represent total device installation and preparation time. |
| (Nuyujukian et al., 2018, PLoS One) | 3 people with tetraplegia (2 ALS, 1 cervical SCI), intracortical BCI, unmodified commercial tablet and Bluetooth mouse input. | Across 3 study days per person, mean selection rates for T6, T9, T5 were 14.3, 12.0, and 22.8 per min respectively; able to operate multiple applications. | Researchers ensured the system was already in a controllable state; not evidence of full-flow unassisted use. |
| (Oxley et al., 2021, J Neurointerv Surg) | 2 ALS participants, endovascular electrodes combined with eye-movement input; single-group open early feasibility study. | Actually completed messaging, online shopping, and financial affairs. | Eye movement participated in pointer positioning; task completion is not attributed to pure brain-controlled continuous movement. |
| (Simeral et al., 2021, IEEE Trans Biomed Eng) | 2 people with tetraplegia, comparing percutaneous wireless versus wired intracortical BCI in target-selection tasks. | Verified wireless recording supports cursor control; one person also performed 24-hour continuous neural-signal recording at home. | 24 hours is recording duration, not 24 hours of continuous active control; wireless transmitter still connected to a percutaneous base. |
| (Mitchell et al., 2023, JAMA Neurol) | SWITCH prospective study, 4 participants with severe upper-limb paralysis who completed observation, endovascular BCI. | All achieved digital-device operation; one participant could later select items and enter text via brain-controlled automatic scanning without eye-movement input. | Primarily safety and feasibility; single-person scanning selection is not pure brain-controlled two-dimensional continuous movement. |
| (Card et al., 2026, Nat Med) | 1 ALS participant; intracortical multimodal BCI, long-term home use and structured cursor-grid test. | Cumulative BCI use exceeded 3,800 hours; structured grid task reported cursor throughput 2.90 ± 0.16 bit/s (mean ± SD). | Total hours include voice- and cursor-system use; single-participant study, caregivers could assist with donning and removing external components. |

Some papers come from the same research project and may contain overlapping participants. In particular, the early endovascular study and the later SWITCH study cannot have their per-paper participant counts simply added as an independent validation sample size. The speeds, accuracies, dimensions, and use conditions of different tasks in the table do not constitute a ranking of technical approaches.

### From Laboratory Targets to Real Digital Tasks

Early simulated email operation and later commercial-tablet validation show research tasks can extend from pointer positioning to actual software operation. All three participants in the tablet study conducted digital activities through a mouse-input interface; these results support application feasibility in a specific research configuration, but must be evaluated together with long-term system startup, maintenance, and assistance needs. (Hochberg et al., 2006, Nature; Nuyujukian et al., 2018, PLoS One)

Endovascular BCI studies incorporated actual shopping, finance, and remote communication into IADL validation. When assessing independence, one should distinguish autonomous task operation after system preparation, eye-movement input, and whether another person is needed for installation or maintenance. The functional benefit of hybrid control is real, but one cannot claim from it that people lacking eye-movement function can use the same configuration. (Oxley et al., 2021, J Neurointerv Surg; Mitchell et al., 2023, JAMA Neurol)

### Long-Term Home Evidence: 2026 Multimodal BCI

The study by Card et al. was published online 2026-06-15 and appeared in the July 2026 issue of Nature Medicine. The participant T15 was a male with paralysis and severe dysarthria from ALS, enrolled in the BrainGate2 study in 2023. The following information comes from relevant passages of the full text provided by the publisher and PubMed Central:

| Observation item | Reported result or condition |
| --- | --- |
| Autonomous-start condition | On post-implant day 281, study permission was adjusted to allow care partners to don and remove the system without a research team present. |
| Duration of use | At the reporting point 22.6 months post-surgery, cumulative use exceeded 3,800 hours; the BCI was used on 444 of 653 days. |
| Cursor test | Structured grid-task throughput was 2.90 ± 0.16 bit/s (mean ± SD). |
| Calibration improvement | After switching to a recurrent neural network (RNN) cursor decoder on day 654, the reported calibration time needed to obtain cursor control was 0.8 ± 0.6 min. |

Data are from Figures 1 and 3 and related results passages of the original text. (Card et al., 2026, Nat Med)

The observation time points for long-term real use and later decoder improvement differ and should not be merged into a single performance condition. The study provides direct single-case evidence for the practical translation of digital access, while having limitations such as a single-participant sample, assistance with donning and removing external components, and difficulty separating multimodal use hours. Its results cannot be extrapolated as expected performance for all implanted BCIs, nor can long-term use itself be equated with proven overall quality-of-life benefit.

## Current Maturity and Translation Conditions

Search and verification date for this node: 2026-12-07. The following judgments are based on the representative sources included and are not systematic reviews or exhaustive investigations of global regulatory databases.

### Application Scope Supported by Evidence

- **Foundational control validation:** Both non-invasive EEG and intracortical recording have real-human two-dimensional cursor-control studies, though their task constraints and learning requirements differ. (Wolpaw & McFarland, 2004, PNAS; Simeral et al., 2011, J Neural Eng)
- **Real digital devices and application validation:** Commercial tablets, webpages, and actual digital affairs have been tested in the target population, with a functional scope beyond pure cursor experiments. (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Nuyujukian et al., 2018, PLoS One; Mitchell et al., 2023, JAMA Neurol)
- **Home and long-term use:** Wireless home validation, endovascular hybrid interaction, and individual long-term-use records exist. The direct long-term-use evidence from the 2026 multimodal BCI study should be distinguished from early short-term tasks and continuous signal recording. (Simeral et al., 2021, IEEE Trans Biomed Eng; Card et al., 2026, Nat Med)
- **General clinical effectiveness:** Evidence obtained this round is still insufficient to determine long-term success proportions across populations of different etiologies and severities, the overall comparative benefit versus existing assistive input methods, and the cost of providing services at scale.

### Regulatory and Research Status

BrainGate2 is a U.S. human clinical research program, registration number NCT00912041. The study-permission adjustment reported in the 2026 long-term-use paper was a specific change to the research protocol and operating conditions, not commercial marketing approval. (Card et al., 2026, Nat Med)

The U.S. Food and Drug Administration (FDA) issued guidance in May 2021 on non-clinical testing and clinical-study considerations for implanted BCIs in patients with paralysis or amputation. Its role is to provide trial-design and evaluation recommendations, not to mean a particular device has received marketing approval. (FDA, 2021, Implanted BCI Guidance)

This round did not verify item by item the current marketing status, indications, and reimbursement policies of specific commercial systems in various jurisdictions, so no conclusion is made about whether any product is routinely marketed, purchasable, or reimbursable by medical insurance.

### Recommended Translation Verification Conditions

The following are evaluation recommendations based on research limitations, not established uniform industry access standards:

1. **Applicability and incremental value:** Make appropriate comparisons with eye movement, head control, switches, voice, and other assistive technologies available to the user, and assess the actual benefit of adding a BCI.
2. **Full-flow accessibility:** Evaluate autonomous startup, installation, connection, charging or power supply, calibration, exit, fault recovery, and caregiver support.
3. **Software compatibility:** Verify the usability of target operating systems, webpages, applications, input methods, accessibility features, and after software upgrades.
4. **Cross-day stability:** Record performance fluctuation, failed sessions, recalibration time, periods of device unavailability, and changes from disease progression.
5. **Actual function and life impact:** Evaluate the frequency of independent task completion, assistance needs, personal preferences, and quality of life over a sufficient observation period, rather than pursuing only experimental throughput.

## Safety, Ethics, and Real-World Limitations

### Reported Safety Evidence

The interim report of the BrainGate implanted neural-interface feasibility study included 14 adults from 2004 to 2021, with cumulative safety observation of 12,203 participant-days. The report recorded 68 device-related adverse events, of which 6 were serious adverse events. Skin irritation around the percutaneous connection base was common; the study reported no device-related serious outcome meeting its primary safety-endpoint definition, namely device removal required due to a related serious adverse event, death, or increased permanent disability. (Rubin et al., 2023, Neurology)

The SWITCH study reported endovascular BCI safety in four participants who completed follow-up over about 12 months of observation, with no device-related serious adverse events or persistent neurological deficits. Its design and implantation route differ from BrainGate, and the event counts of the two small samples cannot directly determine which route is safer. (Mitchell et al., 2023, JAMA Neurol)

### Main Limitations and Potential Risks

| Risk or limitation | Basis and interpretation boundary |
| --- | --- |
| Neural-interface and medical risks | Implanted routes carry surgical, infection, interface, and long-term maintenance risks; endovascular routes also require evaluation of endpoints such as vessel patency and device migration. (Rubin et al., 2023, Neurology; Mitchell et al., 2023, JAMA Neurol) |
| Decoding errors and performance fluctuation | Digital target selection may involve positioning or clicking errors; calibration and actual control performance need separate evaluation. (Simeral et al., 2011, J Neural Eng; Brandman et al., 2018, J Neural Eng) |
| User adaptation and input dependence | Visual-stimulus schemes depend on suitable stimulus perception and attention; eye-movement hybrid schemes must consider whether eye-movement input can be used continuously. (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng; Mitchell et al., 2023, JAMA Neurol) |
| External hardware and personnel dependence | Wireless recording may still require external receivers and connection components; absence of researchers does not mean no caregiver support is needed. (Simeral et al., 2021, IEEE Trans Biomed Eng; Card et al., 2026, Nat Med) |
| High-consequence digital commands | Erroneously sending messages, deleting files, submitting transactions, or modifying account permissions may have real consequences. This is a potential risk identified from task functions, not a harm event reported in the papers above. |

### Recommended Safety and Ethical Requirements

The following requirements are for system design and use evaluation and do not indicate the cited systems have all implemented or met certification requirements:

- **Operation authorization:** Users should retain the right to start, pause, cancel, and exit control; appropriate confirmation mechanisms should be used for transactions, privacy disclosure, and irreversible operations.
- **Error recovery:** Set corresponding pause, undo, and backup input paths for erroneous clicks, continuous movement, disconnection, or insufficient decoding confidence.
- **Informed consent:** Explain actually available functions, implantation or long-term recording risks, the difference between research and commercial services, and support arrangements after withdrawing from a study.
- **Data and network security:** Clarify the collection purposes, access permissions, and retention periods for neural data, account operations, interaction logs, and information that may involve third parties; inferred neural intent must not be directly equated with user authorization.
- **Accessibility and autonomy:** Respect users' choice of conventional assistive technologies and hybrid control, and avoid presenting brain control as the only valuable digital-access method.

The OECD Recommendation on Responsible Innovation in Neurotechnology supports governance principles such as safety assessment, inclusiveness, and protection of personal brain data. It provides no uniform acceptance thresholds for cursor accuracy or throughput, nor is it a safety certification for specific products. (OECD, 2019, OECD/LEGAL/0457)

## References

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wolpaw & McFarland, 2004, PNAS) | Wolpaw JR, McFarland DJ. (2004). Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans. | Proceedings of the National Academy of Sciences, 101(51), 17849–17854. | [DOI](https://doi.org/10.1073/pnas.0403504101) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC535103/) | Original human study; abstract and accessible full-text passages | EEG two-dimensional control, participants with SCI, and closed-loop tasks; not real long-term digital-access validation. |
| (Hochberg et al., 2006, Nature) | Hochberg LR, et al. (2006). Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature, 442, 164–171. | [DOI](https://doi.org/10.1038/nature04970) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/16838014/) | Original human study; abstract | Neural cursor, simulated email, and external-device control; not all experimental parameters fully verified. |
| (McFarland et al., 2008, J Neural Eng) | McFarland DJ, Krusienski DJ, Sarnacki WA, Wolpaw JR. (2008). Emulation of computer mouse control with a noninvasive brain-computer interface. | Journal of Neural Engineering, 5(2), 101–110. | [DOI](https://doi.org/10.1088/1741-2560/5/2/001) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC2757111/) | Original human study; abstract and accessible full-text passages | EEG two-dimensional movement and target selection; unverified individual performance values not cited. |
| (Mugler et al., 2010, IEEE Trans Neural Syst Rehabil Eng) | Mugler EM, et al. (2010). Design and implementation of a P300-based brain-computer interface for controlling an internet browser. | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 2010. | [PubMed](https://pubmed.ncbi.nlm.nih.gov/20805058/) | Original human study; abstract | Browser tasks with 10 healthy and 3 late-stage ALS participants; unverified performance details not expanded. |
| (Simeral et al., 2011, J Neural Eng) | Simeral JD, et al. (2011). Neural control of cursor trajectory and click by a human with tetraplegia 1000 days after implant of an intracortical microelectrode array. | Journal of Neural Engineering, 8(2), 025027. | [DOI](https://doi.org/10.1088/1741-2560/8/2/025027) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3715131/) | Original human study; abstract and accessible full-text passages | Five-day point-and-click task, implant duration, target acquisition and trajectory evaluation; not continuous home use. |
| (Brandman et al., 2018, J Neural Eng) | Brandman DM, Hosman T, Saab J, et al. (2018). Rapid calibration of an intracortical brain-computer interface for people with tetraplegia. | Journal of Neural Engineering, 15(2), 026007. | [DOI](https://doi.org/10.1088/1741-2552/aa9ee7) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC5823702/) | Original human study; abstract and accessible full-text passages | Rapid closed-loop calibration in three participants; does not represent total device-preparation time. |
| (Nuyujukian et al., 2018, PLoS One) | Nuyujukian P, Albites Sanabria J, Saab J, et al. (2018). Cortical control of a tablet computer by people with paralysis. | PLoS One, 13(11), e0204566. | [DOI / publisher full text](https://doi.org/10.1371/journal.pone.0204566) | Original human study; accessible relevant full-text passages | Participants, Bluetooth mouse interface, application operation, and selection counts; not long-term autonomous-installation validation. |
| (Oxley et al., 2021, J Neurointerv Surg) | Oxley TJ, Yoo PE, Rind GS, et al. (2021). Motor neuroprosthesis implanted with neurointerventional surgery improves capacity for activities of daily living tasks in severe paralysis: first in-human experience. | Journal of NeuroInterventional Surgery, 13(2), 102–108; published online 2020. | [DOI](https://doi.org/10.1136/neurintsurg-2020-016862) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7848062/) | Original human study; abstract and accessible full-text passages | Two ALS participants, eye-movement hybrid control, actual IADL; early feasibility study. |
| (Simeral et al., 2021, IEEE Trans Biomed Eng) | Simeral JD, et al. (2021). Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia. | IEEE Transactions on Biomedical Engineering, 68(7), 2313–2325. | [DOI](https://doi.org/10.1109/TBME.2021.3069119) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | Original human study; abstract and accessible full-text passages | Two-person wired/wireless comparison, percutaneous components, and one person's 24-hour recording; not equivalent to full-day active control. |
| (Mitchell et al., 2023, JAMA Neurol) | Mitchell P, et al. (2023). Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) Study. | JAMA Neurology, 80(3), 270–278. | [DOI](https://doi.org/10.1001/jamaneurol.2022.4847) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9857731/) | Prospective early feasibility study; abstract and relevant publisher full-text passages | Safety endpoints, home training, division of eye-movement and automatic scanning, actual digital tasks; small sample. |
| (Rubin et al., 2023, Neurology) | Rubin DB, et al. (2023). Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System. | Neurology, 100, e1177–e1192. | [DOI](https://doi.org/10.1212/WNL.0000000000201707) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10074470/) | Prospective feasibility-study interim safety report; abstract and accessible full-text passages | Safety follow-up and adverse events in 14 people; not extrapolatable to all implanted routes. |
| (Card et al., 2026, Nat Med) | Card NS, Singer-Clark T, Peracha H, et al. (2026). Long-term independent use of an intracortical brain–computer interface for speech and cursor control. | Nature Medicine, 32, 2504–2510; published online 2026-06-15. | [DOI](https://doi.org/10.1038/s41591-026-04414-6) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42297978/) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375540/) | Original human longitudinal study; abstract, relevant Figure 1 and Figure 3 text passages accessible via publisher and PMC; identity verified via Crossmark | Long-term multimodal-system use, cursor throughput, calibration and care-partner assistance conditions; not all supplementary material fully verified, single-participant sample. |
| (FDA, 2021, Implanted BCI Guidance) | FDA. (2021). Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations. | FDA final guidance, May 2021. | [Official guidance page](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Official regulatory guidance; official webpage description | U.S. non-clinical testing and clinical-trial design guidance; not marketing approval for a specific device. |
| (OECD, 2019, OECD/LEGAL/0457) | OECD. (2019). Recommendation of the Council on Responsible Innovation in Neurotechnology. | OECD/LEGAL/0457. | [Official document](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457) | Formal governance recommendation; official webpage content | Safety, inclusiveness, and personal brain-data protection; not a digital-device performance standard. |
