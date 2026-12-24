---
publish: true
title: Benabid et al. 2019 Whole-Body Exoskeleton Brain-Control Research Implementation
description: A research system that combines bilateral wireless epidural cortical EEG recording, online neural decoding, and an EMY four-limb exoskeleton to verify multi-degree-of-freedom upper-limb control and suspension-assisted walking in a tetraplegic participant.
created: 2026-12-19T06:26:15.400Z
---

# Benabid et al. 2019 Whole-Body Exoskeleton Brain-Control Research Implementation

> **One-line introduction:** By recording movement-related brain activity bilaterally with implanted wireless epidural electrocorticography (epidural ECoG), this system controls a virtual avatar or a motorized four-limb exoskeleton in real time, demonstrating the feasibility of multidimensional upper-limb movement and suspension-assisted walking in a single participant with tetraplegia from cervical spinal cord injury (Benabid et al., 2019, Lancet Neurol).

## Quick Understanding

The system converts the participant's movement intention into exoskeleton control commands, with mechanical actuators assisting limb movement. Upper-limb tasks use continuous spatial movement control, while lower-limb walking uses a brain-controlled switch to trigger a preset gait program. The two control modes are not equivalent: the former involves multidimensional continuous decoding, while the latter is not continuous joint-by-joint decoding. This is a motor-function-compensation brain-computer interface (BCI), not a therapy that directly repairs spinal cord injury (Benabid et al., 2019, Lancet Neurol, Methods, Discussion).

## System Identity and Design Goals

- **Research implementation:** A wireless epidural BCI integrated with a four-limb exoskeleton system reported by Benabid et al. in 2019. The node title is a descriptive name, not a formal product name.
- **Developing organizations:** France's Clinatec research center; the Leti and List research teams of the French Alternative Energies and Atomic Energy Commission (CEA); Université Grenoble Alpes and CHU Grenoble Alpes, among others.
- **Key devices:** The WIMAGINE implantable recorder and the EMY (Enhancing MobiliTY) motorized exoskeleton. The former is a neural-signal acquisition device and the latter a mechanical actuation device; neither alone represents the complete brain-control system.
- **Research background:** The clinical trial described in the paper is registered as NCT02550522; goals included assessing safety, long-term tolerance, and potential motor-compensation value.
- **Version boundary:** This node is limited to the configuration and interim experimental results reported in the 2019 paper, and excludes later WIMAGINE systems or other exoskeleton versions. Data verification date: 2026-12-08.

Source: (Benabid et al., 2019, Lancet Neurol, Introduction, Methods; CEA, 2019, BCI Project).

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| WIMAGINE recorder | One implanted in each hemisphere; each contains 64 recording electrodes and 5 reference electrodes | Epidural, upper-limb sensorimotor cortex area | (Benabid et al., 2019, Lancet Neurol), Materials, Fig. 1 |
| Effective recording configuration | 32 recording contacts used per device, sampling rate 586 Hz; 64 acquisition channels bilaterally in total | Wireless-link bandwidth limit | Ibid. |
| Electrodes and packaging | Platinum-iridium alloy recording electrodes, 2 mm diameter, 4–4.5 mm spacing; titanium shell 50 mm diameter, 7–12 mm thick | Single-implant specifications | Ibid. |
| Wireless transmission and power | Data wireless band 402–405 MHz; link rate no more than 250 kb/s; 13.56 MHz inductive power supply | Head-worn external antenna operates with the implant | Ibid. |
| EMY exoskeleton | Mass 65 kg, 14 joints and 14 motorized degrees of freedom (DoF) | 2019 research prototype; mechanical DoF are not brain-control dimensions | Ibid. |
| Computing and control | Backpack computing station, exoskeleton controller, and Adaptive Brain Signal Decoder (ABSD) software | Online decoding; control command update rate 10 Hz | (Benabid et al., 2019, Lancet Neurol), Materials, Figs. 2–3 |
| Virtual avatar | Virtual movement execution and training | Home experiments with researchers participating | (Benabid et al., 2019, Lancet Neurol), Procedures, Results |
| Suspension device | Overhead suspension system provides support required for walking | Physical exoskeleton walking experiments; no autonomous balance walking | (Benabid et al., 2019, Lancet Neurol), Fig. 1, Discussion |

The electrodes are epidural and do not penetrate cortical tissue, but implantation still requires cranial surgery. Fully implanted recorder and wireless data transmission do not mean the complete system is free of external equipment. The actual configuration still requires an external antenna, computing device, and corresponding actuators. Source: same as above.

## Data and Control Flow

### Neural Interface and Online Decoding

Before surgery, functional magnetic resonance imaging (fMRI) and magnetoencephalography (MEG) were combined to locate movement-related cortex. The implant mainly covered bilateral upper-limb sensorimotor areas, not the medial longitudinal fissure region representing the lower limbs (Benabid et al., 2019, Lancet Neurol, Fig. 4).

Wirelessly recorded signals were processed in real time by an external computing device. Initially recursive exponentially weighted n-way partial least squares (REW-NPLS) regression was used; later a Markov switching linear model (MSLM) was introduced to improve rest-state handling and multidimensional control stability. The algorithm decides whether each dimension is activated based on movement-intention probability, allowing the participant to autonomously select available movement dimensions (Benabid et al., 2019, Lancet Neurol, Materials, Fig. 5).

### Upper- and Lower-Limb Execution Paths

| Control path | Decoding output and execution method |
| --- | --- |
| Upper limb | Spatial translation and rotation increments, sent to the mechanical controller every 100 ms and converted to motor commands |
| Lower limb | Brain-controlled switch triggers gait program; physical walking depends on the suspension system |
| Virtual task | Virtual avatar movement presented on a screen, used for training and evaluation |

Source: (Benabid et al., 2019, Lancet Neurol, Materials, Procedures).

The highest eight-dimensional upper-limb task consisted of three spatial translation dimensions and one pronation/supination dimension for each hand. This task definition cannot be interpreted as direct neural control of eight independent anatomical joints, nor as eight-dimensional continuous coordinated walking of upper and lower limbs (Benabid et al., 2019, Lancet Neurol, Fig. 6G).

The participant could observe the target and the execution result. Existing experiments did not verify writing artificial sensory feedback directly into sensory cortex; a visually engaged control process should not be equated with a bidirectional implantable sensory interface.

## Actual Validation and System Performance

### Study Participants and Experimental Design

Two people were enrolled and underwent surgery. The first participant had the device removed and withdrew from the study because of an implant communication failure; the main functional results come from the second participant, a 28-year-old man with C4–C5 cervical spinal cord injury who retained limited voluntary upper-limb movement. The study began in June 2017, and the paper reports follow-up through July 2019. Training included home virtual tasks with researchers participating (95 days) and laboratory exoskeleton tasks (45 days) (Benabid et al., 2019, Lancet Neurol, Participants, Procedures, Results).

### Measured Task Results

The following values are results reported in the original paper; values in parentheses are standard deviation (SD), not confidence intervals.

| Validation task | Measured result | Corresponding conditions | Source |
| --- | --- | --- | --- |
| Virtual avatar walking switch | True-positive rate 92.1% (4.3); false triggers 4.9 (1.9) times/min | 15 tasks, same model not recalibrated for about one month | (Benabid et al., 2019, Lancet Neurol), Results, Fig. 6A |
| Physical suspended walking switch | True-positive rate 72.6% (15.3); false triggers 7.1 (5.6) times/min | 6 experiments about two months after surgery; cumulative 145 m, 480 steps, 39 walking segments | Ibid. |
| Virtual avatar eight-dimensional configuration: bimanual three-dimensional reaching | 64.0% (5.1) | 11 experiments; about 7 weeks without recalibration | (Benabid et al., 2019, Lancet Neurol), Results, Figs. 5–6G |
| Virtual avatar eight-dimensional configuration: bimanual pronation/supination | 89.7% (5.2) | Same as above; rotation subtask | Ibid. |
| EMY eight-dimensional configuration: bimanual three-dimensional reaching | 70.9% (11.6) | 5 eight-dimensional task experiments; about 7 weeks without recalibration | Ibid. |
| EMY eight-dimensional configuration: bimanual pronation/supination | 99.2% (1.8) | Same as above; rotation subtask | Ibid. |

### Metric Definitions and Evidence Boundaries

The walking true-positive rate measures the proportion of correct responses when the switch is intentionally triggered; false triggers per minute measures the frequency of unintended activation. Reaching success rate is the proportion of hits on the target. The paper also evaluates path efficiency as the ratio R of the actuator's actual trajectory length to the straight-line distance from start to target; R = 1 corresponds to an ideal straight path. Under the physical eight-dimensional configuration, the bimanual three-dimensional reaching R was 9.8 (3.5), showing that successful reaching does not equal efficient trajectory (Benabid et al., 2019, Lancet Neurol, Procedures, Fig. 5, Results).

None of these metrics equals a general neural-decoding classification accuracy. The numbers of virtual and physical task experiments differ, so one cannot conclude from them that physical control is generally superior to virtual control.

The study showed a gradual increase in control dimensions, but did not find that the intrinsic performance of individual tasks clearly improved with time or repetition. The study also did not observe clinical improvement of pre-existing neurological deficits. Task completion cannot be interpreted as injury recovery (Benabid et al., 2019, Lancet Neurol, Results).

## Application and Translation Status

The validated use is mechanically assisted movement for patients with severe motor disability: brain-controlled gait initiation, spatial reaching, and forearm rotation. The 2019 results are a proof of concept in humans, not a clinical efficacy trial demonstrating that the exoskeleton can independently meet daily living needs.

Home validation involved the virtual avatar, while physical exoskeleton experiments were conducted in the laboratory. Independent grasping of objects, autonomous balance walking, and home use of the physical exoskeleton without researcher participation cannot be considered achieved functions based on this study (Benabid et al., 2019, Lancet Neurol, Discussion; CEA, 2019, BCI Project).

The trial registration number is used to identify the original study. The current registration status, marketing authorization, and commercial sales status of the study have not been verified; a historical human-research authorization is not equated with product marketing approval.

## Safety, Reliability, and Applicability Limits

| Item | Study evidence and limitations |
| --- | --- |
| Device communication failure | The first participant's implant stopped communicating at the end of surgery and was subsequently removed; the team stated the problem was identified and corrected before the second implantation |
| Surgical and follow-up safety | For the second participant, no intraoperative or postoperative complications or follow-up adverse reactions were reported during the reporting period; overall safety cannot be inferred from a single case |
| Calibration burden | Periodic calibration and decoder updates were still required during the study; the about-7-week freedom from recalibration is limited to specific models and task conditions |
| Gait safety | Lacks autonomous balance; walking depends on overhead suspension; the switch has false triggers |
| Mechanical and usage conditions | The 65 kg exoskeleton and external supporting equipment form part of the research environment; long-term independent home operation has not been demonstrated |
| Long-term reliability | About 24 months of follow-up support long-term use feasibility for this participant; implant lifetime, population failure rates, or long-term risk probabilities cannot be inferred from this |

Source: (Benabid et al., 2019, Lancet Neurol, Participants, Results, Discussion).

A complete engineering failure analysis, long-term maintenance costs, information-security testing, or population risk estimates were not obtained in this round, and related values are not supplied.

## Version Evolution and Reproduction Materials

The paper's Fig. 5 records changes in decoding software during the study: at month 10 after surgery the initial REW-NPLS was combined with MSLM, and at month 16 high-dimensional control parameters were adjusted. The main task data in the paper's figures cover roughly the first 20 months; some tasks from month 20 to 24 are not included in the illustrated results. The whole follow-up period should be distinguished from the data-coverage period of specific tasks.

- Fig. 1: Implant, participant's clinical condition, and EMY exoskeleton.
- Figs. 2–3: Decoding architecture and software flow.
- Fig. 4: Preoperative functional localization and implantation sites.
- Figs. 5–6: Evolution of control dimensions, task results, and trajectories.

[Full text of the original public paper (Clinatec)](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf) can be used for item-by-item verification. The paper also has supplementary methods and video, which were not obtained and verified item by item in this round; public source code, raw record data, and complete mechanical design files were not verified, so complete reproduction of the system is not claimed.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Benabid et al., 2019, Lancet Neurol) | Benabid, A. L., Costecalde, T., Eliseyev, A., et al. (2019). An exoskeleton controlled by an epidural wireless brain–machine interface in a tetraplegic patient: a proof-of-concept demonstration. | The Lancet Neurology, 18(12), 1112–1122; published online 2019-10-03; PMID 31587955 | [DOI](https://doi.org/10.1016/S1474-4422\(19\)30321-7); [PubMed](https://pubmed.ncbi.nlm.nih.gov/31587955/); [Public full text](https://www.clinatec.fr/wp-content/uploads/The-Lancet-Neurology_PUBLI-BCI.pdf) | Original human study, proof of concept | Methods, Results, Discussion, and Figs. 1, 4–6 verified; public PDF is the online-published version, figure numbers used for location; main functional data from a single participant, not supporting population clinical efficacy |
| (CEA, 2019, BCI Project) | CEA (2019). An unprecedented neuroprosthetic allows a tetraplegic patient fitted with an exoskeleton to move. | CEA official website, 2019-10-04 | [Official technical note](https://www.cea.fr/english/Pages/News/An-unprecedented-neuroprosthetic-allows-a-tetraplegic-patient-fitted-with-an-exoskeleton-to-move.aspx) | Developer institution's public statement | Supports confirming developer, device names, external equipment, and application boundaries; not independent clinical validation, follow-up time definition differs from the paper, performance follows the paper |
