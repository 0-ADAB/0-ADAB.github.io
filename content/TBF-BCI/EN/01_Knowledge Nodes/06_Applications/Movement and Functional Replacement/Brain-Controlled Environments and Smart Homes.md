---
publish: true
aliases:
  - Brain-controlled home automation
  - BCI-based environmental control
title: Brain-Controlled Environments and Smart Homes
description: Using brain–computer interfaces to convert neural activity into control commands for environmental devices, providing assistive interaction for people with motor impairment; introducing implementation paradigms, real-device validation, use evaluation, and translational limitations.
created: 2026-12-19T06:26:15.651Z
---

# Brain-Controlled Environments and Smart Homes

> **One-sentence introduction:** Brain-controlled environments and smart homes use a brain–computer interface (BCI) to control environmental devices such as lighting, television, and air conditioning, providing an alternative control method for users who have difficulty using conventional operating interfaces. (Corralejo et al., 2014, Med Biol Eng Comput; Zhang et al., 2017, IEEE Trans Biomed Eng)

## Quick Understanding

The user generates recognizable changes in brain activity by attending to a designated visual target, modulating sensorimotor rhythms, or similar means; the system converts these into a device or function selection from a finite set and executes the operation through a device-control interface. Brain control here refers to the decoding of predefined task-related neural signals, and does not mean the system can arbitrarily recognize thoughts the user has not expressed. (Cincotti et al., 2008, Brain Res Bull; Kim et al., 2019, Electronics)

This application requires distinguishing three links:

- **Intent recognition:** Whether the system selected the command the user wanted.
- **Device execution:** Whether the recognized command correctly changed the actual state of the target device.
- **Functional benefit:** Whether the user can complete tasks in a daily environment with acceptable time, burden, and safety levels.

These three cannot substitute for one another. For example, environmental-control research in people with spinal cord injury has shown that an erroneous BCI command does not necessarily cause a device misoperation, because the system can also block erroneous execution through verification mechanisms. (Zhang et al., 2017, IEEE Trans Biomed Eng)

## Application Needs and Applicable Scenarios

### Target Population and Functional Positioning

Brain-controlled environmental control mainly belongs to functional substitution or supplementation, whose purpose is to provide an additional route for environmental interaction rather than directly restore limb motor ability.

| User group | Main needs | Verified evidence scope |
| --- | --- | --- |
| People with severe spinal cord injury (SCI) | Achieve autonomous selection when unable to conveniently operate household appliances or care devices | 6 people with SCI completed environmental-control experiments involving household appliances, a care bed, and a wheelchair. (Zhang et al., 2017, IEEE Trans Biomed Eng) |
| People with neurodegenerative diseases and other severe motor impairments | Gain an alternative means of device operation while retaining appropriate sensory and cognitive abilities | Prototype testing has been reported in studies of people with neurodegenerative diseases, severe impairments, and including people with amyotrophic lateral sclerosis (ALS). (Cincotti et al., 2008, Brain Res Bull; Carabalona et al., 2012, Ergonomics; Corralejo et al., 2014, Med Biol Eng Comput; Sun et al., 2020, Comput Intell Neurosci) |
| Older adult users | Improve the accessibility of household-appliance interfaces | 13 participants aged over 65 completed hybrid BCI home tasks; this is not equivalent to validation in severely paralyzed older adults. (Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng) |
| Users without motor impairment | Explore new interaction methods | Online home-appliance control experiments in healthy adults exist, but cannot establish superiority over ordinary remote controls or other conventional interaction methods. (Kim et al., 2019, Electronics) |

Applicability should be assessed based on a specific user's residual motor ability, visual function, attentional capacity, operating preferences, and assistance needs, not judged solely by disease diagnosis. Early work on multi-input assistive systems already used microswitches, head tracking, and brain–computer interfaces to accommodate different users. (Cincotti et al., 2008, Brain Res Bull)

### Task Scope

| Functional task | Reported implementation examples |
| --- | --- |
| Lighting and indoor-environment adjustment | Lamp control, air-conditioner control. (Zhang et al., 2017, IEEE Trans Biomed Eng) |
| Home entertainment | Television program selection, operation of audio equipment and similar devices. (Kim et al., 2019, Electronics; Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng) |
| Entrance and exit management | Experiments on locking and unlocking a digital door lock. (Kim et al., 2019, Electronics) |
| Home care | Sending a help call via a smartphone or controlling household appliances. (Sun et al., 2020, Comput Intell Neurosci) |
| Multi-device coordination | Integrating household appliances, a care bed, and a smart wheelchair in one control system. (Zhang et al., 2017, IEEE Trans Biomed Eng) |

This node centers on the active control of environmental devices. Autonomous wheelchair navigation, robotic-arm operation, brain-controlled text communication, and neurorehabilitation each have separate functional goals and are touched on only when directly relevant to environmental control. Passive applications that merely monitor sleep or emotion via EEG and automatically adjust the environment are not the main evidence object of this node.

## Scientific and Technical Foundations

### Neural Signals and Interaction Paradigms

In brain-controlled environment research, non-invasive electroencephalography (EEG) is a signal source validated in multiple human prototypes. Different paradigms use different brain-activity features and have different operating requirements.

| Paradigm | Basis and manner of control | Key prerequisites and boundaries |
| --- | --- | --- |
| P300 / event-related potential (ERP) | Focus on the target among multiple candidate stimuli, and select based on the brain-electrical differences evoked by target versus non-target stimuli; components such as N200 may also assist discrimination. | Requires the user to perceive the stimuli and maintain task-related attention; the accessibility of typical visual schemes is limited by visual ability and stimulus presentation. (Kim et al., 2019, Electronics; Carabalona et al., 2012, Ergonomics) |
| Steady-state visual evoked potential (SSVEP) | Identify the attended option from the brain-electrical frequency response corresponding to a periodic visual stimulus. | Depends on perception of and attention to periodic visual stimuli. When combined with electro-oculographic tracking, neural input and eye-movement input should be distinguished. (Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng) |
| Sensorimotor rhythm (SMR) | The user learns to actively modulate sensorimotor-related brain-electrical rhythms to move an interface cursor or select a command. | Requires establishing a stably recognizable active-modulation ability; training performance varies across individuals. (Cincotti et al., 2008, Brain Res Bull) |
| Motor imagery (MI) | Task-related brain-electrical changes from imagined movement trigger or select environmental-control commands. | A prototype for environmental control in a rehabilitation-hospital setting combining environment sensing and voice feedback exists, but prototype results cannot be extrapolated to all patients. (Liu et al., 2020, Comput Biol Med) |

Visually evoked schemes do not necessarily maintain the same performance when eye movement is completely unavailable. Systems that assist initiation or selection with a blink switch or electrooculography (EOG) are hybrid-interaction implementations, not cases where every step is accomplished independently by brain signals. (Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng)

### From Neural Signals to Environmental Actions

Functionally, brain-controlled home systems can be divided into five links: neural-signal acquisition, signal processing and intent recognition, command management, device execution, and feedback. This is a summary of functions of reported systems and does not represent a unified hardware architecture or protocol. (Cincotti et al., 2008, Brain Res Bull; Kim et al., 2019, Electronics; Sun et al., 2020, Comput Intell Neurosci)

1. Acquire the user's brain-electrical activity and, according to the specific paradigm, handle interference and extract task-related signal features.
2. Estimate the target option via a calibrated classifier or control algorithm.
3. Map the decoding result to a concrete command according to the current device, control menu, and system state.
4. Transmit the command through a device-control interface, for example sending control information to a smartphone via Bluetooth and then operating a compatible appliance via infrared (IR).
5. Feed back the selected command or device state to the user; in systems with state readback capability, also determine whether the device actually completed the intended action.

The fact that a base signal can support a certain selection does not mean that using that signal can reliably manage a real environment. Devices such as door locks and care beds in particular still require separate consideration of action confirmation and fault handling. (Zhang et al., 2017, IEEE Trans Biomed Eng; Kim et al., 2019, Electronics)

## Implementation Approaches and Interaction Tasks

### Representative Implementations

| Interaction method | Existing implementations | Use boundaries |
| --- | --- | --- |
| Hierarchical menu control | A P300-assisted system provides multiple menu levels, selecting a device and then a function. (Corralejo et al., 2014, Med Biol Eng Comput) | As the function set grows, the total time and error situation for completing multi-level selections should be evaluated, not just a single selection. |
| Device-related visual interface | Television images and control icons overlaid on live device images are used to evoke ERPs. (Kim et al., 2019, Electronics) | Adaptability to visual interfaces, device layouts, and attentional tasks requires validation. |
| Hybrid interaction | Augmented-reality (AR) visual stimuli, SSVEP, electro-oculographic tracking, and blink initiation are combined to select and control appliances. (Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng) | Users with insufficient eye-movement function may not be suited to the original configuration. |
| Environment-sensing-assisted control | Object detection forms candidate control objects, combined with motor-imagery intent and voice feedback to complete medical calls, services, and device control. (Liu et al., 2020, Comput Biol Med) | Outputs of environment sensing and decision algorithms cannot be regarded as commands the user has explicitly authorized. |

### Synchronous and Asynchronous Control

- **Synchronous control:** Selection is made within stimulation or trial periods specified by the system, appropriate when the user has already entered a clear operating interface.
- **Asynchronous control:** Allows the user to autonomously start or stop control under certain conditions, and requires the system to handle states in which the user temporarily has no operating intent.

Asynchronous P300 home interaction has been tested in a virtual environment with potential users related to elderly care or motor impairment. The study reported it could adjust selection speed according to user state and reduce misclassification or false triggering; the result remains limited by the specific system and experimental conditions. (Aloise et al., 2011, Clin EEG Neurosci)

In a real-device study, Zhang et al. used an asynchronous mode to start or shut down the system and select devices, then a synchronous mode to select device functions; dummy keys and verification mechanisms were also introduced to reduce misoperation risk. (Zhang et al., 2017, IEEE Trans Biomed Eng)

### Use Workflow and Conditions

Taking visual ERP appliance control as an example, the workflow includes electrode installation and signal checking, target-stimulus training or calibration, online target selection, and result feedback. Kim et al. built a classifier from training-stage data, then executed preset appliance-control tasks in a separate online test stage. (Kim et al., 2019, Electronics)

In actual deployment, device pairing, availability of network or infrared interfaces, feedback confirmation, pause and exit operations should also be incorporated into the workflow. These are implementation-check requirements proposed based on characteristics of existing systems, not features that all prototypes have implemented. Electrode installation and system startup that require caregiver assistance should also be counted in the overall use burden, rather than counting only performance after the user successfully enters the control interface. (Corralejo et al., 2014, Med Biol Eng Comput)

## Application Evaluation and Real Evidence

### Evaluation Metrics

The following metrics are recommended evaluation conventions for this application; reported values in different original studies are still interpreted by their respective definitions.

| Evaluation dimension | Metrics and conventions |
| --- | --- |
| Command recognition | Online Command Accuracy: number of correctly recognized commands divided by the total number of valid command trials with a clear target. The number of candidate commands, number of trials, and handling of rejected outputs should be recorded. |
| Non-control state | False Activation Rate: number of erroneous triggers during periods when the user has no operating intent divided by observation time, often expressed in events/min. Decoder output and actual device misoperation should be distinguished. |
| Actual task | Complete-task success rate, actual misoperation proportion, failure causes, and whether another person's intervention was needed. Multi-level menu tasks should be evaluated by the whole task rather than a single classification step. |
| Time efficiency | Time from the user starting operation to the device state reaching the expectation, plus calibration, confirmation, retry, and preparation time. Information Transfer Rate (ITR, bit/min) can be supplementary but is not actual appliance operation speed. |
| User experience | Usability, attentional burden, fatigue, learning and maintenance costs, and whether the user is willing to continue using. |
| Daily function | Frequency of autonomous task completion, assistance needs, long-term usable time, and actual benefit compared with existing assistive devices. |

The basis for separately measuring erroneous commands and actual misoperations is found in Zhang et al.'s environmental-control experiment; the evaluation of interface attentional burden and subjective experience is found in Carabalona et al.; examples of information transfer rate and operation accuracy are found in Corralejo et al. (Zhang et al., 2017, IEEE Trans Biomed Eng; Carabalona et al., 2012, Ergonomics; Corralejo et al., 2014, Med Biol Eng Comput)

### Representative Studies and Results

| Study | Subjects and validation conditions | Main results | Evidence boundary |
| --- | --- | --- | --- |
| (Cincotti et al., 2008, Brain Res Bull) | 14 patients with severe motor impairment due to progressive neurodegenerative disease; simulated home environment, multiple assistive input methods. | 4 of them learned to operate the system with non-invasive EEG-BCI. | Not all 14 succeeded in using brain control; 4/14 cannot be taken as the BCI success rate for all patients. |
| (Aloise et al., 2011, Clin EEG Neurosci) | Potential users whose autonomy was limited by age or motor impairment; virtual home environment. | The asynchronous P300 scheme adapted better to changes in user state than a fixed synchronous mode. | Abstract-only verification; virtual-task results are not interpreted as real-device or long-term home-use effects. |
| (Carabalona et al., 2012, Ergonomics) | 9 patients with neurodegenerative disease and no BCI experience; real smart-home environment, comparing character interface and home-icon interface. | The icon interface had lower classification accuracy and higher attentional demand; real operation feedback partially offset usage difficulty in subjective evaluation. | Small-sample interface comparison; does not prove the icon interface is universally unsuitable, nor long-term quality-of-life improvement. |
| (Corralejo et al., 2014, Med Biol Eng Comput) | 15 severely impaired people; real electronic devices, 10 menus, up to 113 commands, involving 8 devices. | 10/15 achieved operation accuracy above 77%, of whom 8 exceeded 95%; highest information transfer rate was 20.1 bit/min. | Values from abstract; the highest value is not an average. System preparation may still require assistance from others. |
| (Zhang et al., 2017, IEEE Trans Biomed Eng) | 6 patients with SCI, experiments in care-bed and wheelchair scenarios respectively; controlling appliances and assistive devices. | Mean proportion of erroneous BCI commands in the control state was 10.4%, mean actual misoperation proportion was 4.9%; a mean of 0.97 false positives/min occurred in the idle state, but no actual misoperation occurred in that experiment. | Abstract-only verification; no misoperation in the idle period does not mean zero risk in long-term use. |
| (Kim et al., 2019, Electronics) | 60 healthy adults: 30 in TV group, 15 in door-lock group, 15 in lighting group; online testing in an unshielded environment. | Accuracy for TV, door lock, and lighting was 83.0% ± 17.9%, 78.7% ± 16.2%, and 80.0% ± 15.6% respectively (mean ± SD). | Each device was tested by a different group; results cannot be directly generalized to people with severe motor impairment, nor are they proof of door-lock safety. |
| (Sun et al., 2020, Comput Intell Neurosci) | 15 healthy participants and 7 participants with motor impairment (including 1 with ALS); single O1 EEG recording channel, smartphone-assisted control. | With N2P3 features for online recognition, mean accuracy was 81.8% and 78.1% in the two groups respectively; the impaired group included lower-performing individuals. | Prototype experiment; does not prove a help call can reliably replace an independent emergency-call device. |
| (Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng) | 13 users aged over 65; AR, SSVEP, and EOG hybrid home interaction. | All participants completed 5 preset appliance-control tasks; the paper reported a System Usability Scale score above 70. | Abstract-level verification; includes non-neural inputs such as blink initiation, not evidence of fully independent brain control. |

These studies differ in subjects, number of tasks, stimulus conditions, control flow, and metric conventions. The results in the table serve to illustrate what each study supports functionally and do not constitute a performance ranking of different technical approaches.

### Data Resources and Recent Technical Research

Lee et al. published an online ERP-BCI dataset related to appliance control involving 84 participants, covering television, door locks, lighting, Bluetooth speakers, and air conditioning, and analyzed inter-subject transfer learning. This resource can support research on algorithm generalization, but the sample counts for television, door locks, and lighting are the same as in Kim et al. 2019; this node neither simply adds the two studies' samples nor treats them as independent clinical replication. (Lee et al., 2024, Front Hum Neurosci)

In 2026, Xu et al. reported a P300 smart-home system with an environmental-control interface and a classification model, including interfaces for television, air conditioning, and telephone functions. Their abstract reported algorithm recognition results on self-collected and public datasets. Since data partitioning, real-device execution, and daily-use conditions have not been verified in the full text, this node does not treat the algorithm recognition rate as a home-task success rate, nor judge clinical maturity from it. (Xu et al., 2026, Biomed Signal Process Control)

## Current Maturity and Translation Conditions

### Scope Supported by Existing Evidence

Search and verification date for this node: 2026-12-07. The following judgments are limited to verified sources and do not constitute an exhaustive investigation of all market products, clinical trials, or regulatory statuses.

- **Prototypes and online validation:** Multiple EEG-based appliance-control prototypes exist that can perform specific environmental tasks under experimental conditions. (Kim et al., 2019, Electronics; Sun et al., 2020, Comput Intell Neurosci)
- **Target-population and real-device validation:** Studies exist of people with severe motor impairment and patients with SCI operating real devices, as well as hybrid-interaction tests in older adult users. (Corralejo et al., 2014, Med Biol Eng Comput; Zhang et al., 2017, IEEE Trans Biomed Eng; Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng)
- **Long-term home use and functional benefit:** The direct environmental-control studies above are insufficient to determine the reliability of long-term autonomous home operation, changes in caregiving needs, and sustained quality-of-life benefit. This round obtained no sufficient direct evidence supporting these conclusions.

Short-term testing of real devices, long-term autonomous use in a private residence, commercial sale, and regulatory approval are facts at different levels. This node does not assign a uniform maturity level to the whole application, nor infer from prototype papers that a specific product has been approved or is available for purchase.

### Recommended Translation Verification Conditions

The following are engineering and use-evaluation requirements proposed based on limitations of existing evidence, and do not represent established uniform access thresholds:

1. Verify signal quality, operable paradigms, and relative benefit versus existing assistive methods such as eye movement, voice, and switches for the specific user.
2. Verify cross-day use, recalibration, preparation time, caregiver-assistance needs, and false triggering in the idle state.
3. Evaluate complete tasks on target devices and in real living environments, including network anomalies, unreachable devices, operation failures, and state feedback.
4. Separately verify authorization, confirmation, stopping, and fail-safe mechanisms for devices involving personal safety.
5. Evaluate willingness to continue use, independence, maintenance cost, and accessibility over an observation period with practical significance.

The above requirements are especially supported by preparation dependence, interface burden, and erroneous-command problems in existing studies. (Corralejo et al., 2014, Med Biol Eng Comput; Carabalona et al., 2012, Ergonomics; Zhang et al., 2017, IEEE Trans Biomed Eng)

## Safety, Ethics, and Real-World Limitations

### Main Limitations and Risks

| Limitation or potential risk | Existing evidence and boundary |
| --- | --- |
| Signal and individual differences | Mean accuracy of a motor-impaired group cannot represent each user; experiments have reported difficulty for some individuals in reaching acceptable performance. (Sun et al., 2020, Comput Intell Neurosci) |
| Attentional burden and interface adaptation | Real home icon interaction may require more attentional resources than character selection; a single interface study cannot infer the burden of all stimulus modalities. (Carabalona et al., 2012, Ergonomics) |
| Preparation and maintenance burden | Even when a user can operate an already-started system, they may still need help from others for installation or preparation. (Corralejo et al., 2014, Med Biol Eng Comput) |
| Erroneous commands and unintended triggering | Environmental-control experiments have actually reported erroneous commands and misoperations, so decoding and execution risks must be examined separately. (Zhang et al., 2017, IEEE Trans Biomed Eng) |
| High-consequence devices | Door locks, heating devices, and care beds, if misoperated, may pose security or personal-safety risks. This is a potential risk identified from device functions, not a harm event reported in the cited studies. |

This round obtained insufficient long-term adverse-event monitoring data, so one cannot conclude from short-term experiments that this application has been proven safe.

### Safety Design and Ethical Requirements

The following are implementation-level recommendations and cannot replace regulatory requirements in applicable regions or safety testing for a specific system:

- **User autonomy:** Users should be able to decide to start, stop, and switch control methods, and retain explicit authorization rights over high-consequence operations.
- **Protection against erroneous execution:** Separate intent decoding from device execution, set confirmation, permission management, and device-level protection commensurate with the risk for dangerous actions; retain an independently usable backup control method. Dummy keys and verification mechanisms in experiments are existing implementation examples, not general safety certification. (Zhang et al., 2017, IEEE Trans Biomed Eng)
- **Help and emergency response:** Until dedicated reliability and risk validation is completed, research prototypes should not be used as the sole means of emergency calling or life-safety control.
- **Neural data and home privacy:** Clarify the purposes of collecting EEG, operation records, and information that may involve the living environment, and implement appropriate access control, data minimization, and security protection.
- **Informed consent and equitable access:** Explain system capabilities and limitations, respect users' choice of other assistive technologies, and evaluate long-term use costs and support conditions.

For governance basis on safety assessment, inclusiveness, protection of personal brain data, and prevention of technology misuse, see the OECD Recommendation on Responsible Innovation in Neurotechnology. That document is a governance recommendation, not a specific performance standard or safety certification for brain-controlled home products. (OECD, 2019, OECD/LEGAL/0457)

## References

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cincotti et al., 2008, Brain Res Bull) | Cincotti F, Mattia D, Aloise F, et al. (2008). Non-invasive brain–computer interface system: Towards its application as assistive technology. | Brain Research Bulletin, 75(6), 796–803. | [DOI](https://doi.org/10.1016/j.brainresbull.2008.01.007) · [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2896271/) | Original research; relevant sections of author-manuscript full text | Abstract and prototype-implementation parts of Methods and Results; multi-input assistive system, SMR control, and training. Not a long-term home study. |
| (Aloise et al., 2011, Clin EEG Neurosci) | Aloise F, Schettini F, Aricò P, et al. (2011). Asynchronous P300-based brain-computer interface to control a virtual environment: initial tests on end users. | Clinical EEG and Neuroscience, 42(4), 219–224. | [DOI](https://doi.org/10.1177/155005941104200406) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/22208118/) | Original research; abstract | Potential users, asynchronous P300, and virtual home control; full-text parameters not verified. |
| (Carabalona et al., 2012, Ergonomics) | Carabalona R, Grossi F, Tessadri A, Castiglioni P, Caracciolo A, de Munari I. (2012). Light on! Real world evaluation of a P300-based brain-computer interface (BCI) for environment control in a smart home. | Ergonomics, 55(5), 552–563. | [DOI](https://doi.org/10.1080/00140139.2012.661083) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/22455346/) | Original research; abstract | Real smart-home testing, interface accuracy and attentional burden; qualitative comparison supported only by abstract. |
| (Corralejo et al., 2014, Med Biol Eng Comput) | Corralejo R, Nicolás-Alonso LF, Alvarez D, Hornero R. (2014). A P300-based brain-computer interface aimed at operating electronic devices at home for severely disabled people. | Medical & Biological Engineering & Computing, 52(10), 861–872. | [DOI](https://doi.org/10.1007/s11517-014-1191-5) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/25163823/) | Original research; abstract | 15 severely impaired people, real-device operation and preparation-assistance limitations; detailed trials and metric calculations not verified. |
| (Zhang et al., 2017, IEEE Trans Biomed Eng) | Zhang R, Wang Q, Li K, et al. (2017). A BCI-Based Environmental Control System for Patients With Severe Spinal Cord Injuries. | IEEE Transactions on Biomedical Engineering, 64(8), 1959–1971. | [DOI](https://doi.org/10.1109/TBME.2016.2628861) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/28092509/) | Original research; abstract | 6 patients with SCI, synchronous and asynchronous modes, verification mechanisms, erroneous-command and misoperation data; full test duration and denominators not verified. |
| (Kim et al., 2019, Electronics) | Kim M, Kim MK, Hwang M, Kim HY, Cho J, Kim SP. (2019). Online Home Appliance Control Using EEG-Based Brain–Computer Interfaces. | Electronics, 8(10), 1101. | [DOI / full text](https://doi.org/10.3390/electronics8101101) | Original research; relevant sections of publisher full text | Abstract, §2.1–2.5 and results; online appliance experiments in healthy people, no clinical-benefit evidence. |
| (Sun et al., 2020, Comput Intell Neurosci) | Sun KT, Hsieh KL, Syu SR. (2020). Towards an Accessible Use of a Brain-Computer Interfaces-Based Home Care System through a Smartphone. | Computational Intelligence and Neuroscience, 2020, 1843269. | [DOI / full text](https://doi.org/10.1155/2020/1843269) | Original research; relevant sections of publisher full text | Abstract, §3.3–3.4; O1 channel, smartphone-assisted control, online accuracy of two groups and individual differences; not emergency-safety validation. |
| (Liu et al., 2020, Comput Biol Med) | Liu Y, Liu Y, Tang J, Yin E, Hu D, Zhou Z. (2020). A self-paced BCI prototype system based on the incorporation of an intelligent environment-understanding approach for rehabilitation hospital environmental control. | Computers in Biology and Medicine, 118, 103618. | [DOI](https://doi.org/10.1016/j.compbiomed.2020.103618) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/32174331/) | Original research; abstract | Motor imagery, environment sensing, voice feedback and service-control prototype; performance figures for unverified population configurations are not cited. |
| (Park et al., 2023, IEEE Trans Neural Syst Rehabil Eng) | Park S, Ha J, Park J, Lee K, Im CH. (2023). Brain-Controlled, AR-Based Home Automation System Using SSVEP-Based Brain-Computer Interface and EOG-Based Eye Tracker: A Feasibility Study for the Elderly End User. | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 31, 544–553. | [DOI](https://doi.org/10.1109/TNSRE.2022.3228124) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/37015471/) | Original research; abstract | Older adults, hybrid interaction, five appliance tasks and usability; not extrapolated to those with no eye-movement ability. |
| (Lee et al., 2024, Front Hum Neurosci) | Lee J, Kim M, Heo D, et al. (2024). A comprehensive dataset for home appliance control using ERP-based BCIs with the application of inter-subject transfer learning. | Frontiers in Human Neuroscience, 18, 1320457. | [DOI](https://doi.org/10.3389/fnhum.2024.1320457) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/38361913/) | Data resource and methods research; abstract | Appliance-control data from 84 participants and transfer learning; data files and sample-overlap details not verified. |
| (Xu et al., 2026, Biomed Signal Process Control) | Xu Q, Li S, Chen Z, Jia X, Thakor N, Wang H. (2026). PyraConvTNet: A pyramid-enhanced DeepConvNet with transformer for novel P300-smart home system. | Biomedical Signal Processing and Control, 120, Part C, 110221. | [DOI](https://doi.org/10.1016/j.bspc.2026.110221) | Original research; publisher abstract and contribution statement | Recent P300 home interface and model research; full-text task-validation conditions not obtained, algorithm accuracy not cited as an application result. |
| (OECD, 2019, OECD/LEGAL/0457) | OECD. (2019). Recommendation of the Council on Responsible Innovation in Neurotechnology. | OECD/LEGAL/0457, adopted 2019-12-11. | [Official document](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457/) | Policy recommendation; official document | Principles on safety assessment, inclusiveness, personal brain-data protection, and misuse prevention; not a specific device safety certification. Verification date: 2026-12-07. |
