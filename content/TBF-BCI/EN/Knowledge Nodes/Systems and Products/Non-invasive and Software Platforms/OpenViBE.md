---
publish: true
type: system
title: "OpenViBE"
description: "An open-source brain-computer interface software platform developed with the participation of Inria and other institutions, using an acquisition server, graphical scenario design, and extensible processing modules to achieve neurophysiological data acquisition, online analysis, decoding, and feedback."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# OpenViBE

> **One-line introduction:** OpenViBE is an open-source brain-computer interface (Brain–Computer Interface, BCI) software platform developed with the participation of the French National Institute for Research in Computer Science and Control (Inria) and other institutions. Through device acquisition interfaces and visual module composition, it supports real-time neurophysiological data processing, BCI experiment design, and feedback control in real or virtual environments. (Renard et al., 2010, Presence; Inria, 2025, SEAMLESS Activity Report)

## Quick Understanding

In OpenViBE, researchers can first connect an electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG) device through the acquisition server, then link existing processing modules in the graphical designer. For example, data input, filtering, feature extraction, classification, and feedback modules can be composed into a runnable experimental program. The platform calls a program formed by such modules, their connections, and their configurations a Scenario. (Renard et al., 2010, Presence; NITRC, verified 2026, OpenViBE)

For motor-imagery BCIs that require individualized training, separate scenarios can be established for training-data acquisition, model calibration, and online feedback. Training parameters are saved and reused across different scenarios, without having to write all steps into a single program. (Dreyer et al., 2023, Sci Data)

OpenViBE itself is not electrodes, an EEG amplifier, or a fixed classifier. Whether a specific task runs properly depends on the external acquisition device, scenario configuration, processing algorithms, and output device.

## System Identity and Design Goals

- **Official name:** OpenViBE.
- **Developers:** The authors of the early system paper came from institutions including Inria Rennes, INSERM, and INPG Gipsa-Lab; a public introduction by the development team in 2009 stated that the software was developed by a consortium of academic and industrial partners. (Renard et al., 2010, Presence; Lécuyer & Renard, 2009, ERCIM News)
- **Official public release time:** The Inria 2025 annual research activity report records the official release as June 2009. 2010 is the publication year of the representative system paper, not the year of the software's first release. (Inria, 2025, SEAMLESS Activity Report)
- **Design goal:** To provide a modular, extensible BCI development environment, enabling researchers with signal-processing and experimental knowledge to build experiments through a graphical interface, reducing the need to rewrite low-level acquisition and processing programs for each experiment.
- **Target users:** Platform and plug-in developers, external application developers, experimental scenario designers, and experiment operators. Actual BCI users can participate in experiments through the constructed applications and do not need to operate the development interface directly. (Renard et al., 2010, Presence, §4)

**Version and license boundary:** The original 2010 paper stated that the software then used the GNU Lesser General Public License (LGPL); the Inria 2025 annual report and the NITRC project record list it as the GNU Affero General Public License (AGPL), explicitly marked v3. The specific version in which the license change occurred, and the licenses of all third-party components, have not been verified; the historical license is not automatically applied to subsequent release packages. (Renard et al., 2010, Presence, §11; Inria, 2025, SEAMLESS Activity Report; NITRC, verified 2026, OpenViBE)

**Node scope and verification date:** As of 2026-12-07, this node is based on the original 2010 system architecture, the 2020 OpenViBE 0.17.1 application research, the publicly available 2.1.0/2.2.0 experimental configurations from 2023, and the Inria 2025 annual report. Direct access to the official main site and Inria GitLab was restricted in this round, so the current latest official release number, fixed code commit, and all current interfaces could not be confirmed. Historical configurations, versions used in studies, and subsequent institutional reports are recorded separately.

## System Architecture and Key Components

### Software Architecture

The original architecture used a common Kernel and a Plug-in mechanism; applications invoked functional components through the kernel, and scenarios were composed of processing modules and their connections. The platform's graphical design capability relied on the interfaces exposed by these modules, and adding new algorithms could still require programming. (Renard et al., 2010, Presence, §8, Fig. 7)

| Module or specification | Function / parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Acquisition Server | Connects to external acquisition devices and provides data to clients | Original architecture; actual devices depend on drivers and versions | (Renard et al., 2010, Presence; NITRC, verified 2026, OpenViBE) |
| Designer | Edits, configures, and runs processing scenarios | Original architecture and subsequent institutional project descriptions | (Renard et al., 2010, Presence; Inria, 2025, SEAMLESS Activity Report) |
| Processing Box | A functional unit with inputs, outputs, and configuration properties | Specific functions and interfaces determined by plug-in implementation | (Renard et al., 2010, Presence, §6, 8) |
| Kernel and plug-ins | Provide runtime management and extension mechanisms | Software design described in the 2010 paper | (Renard et al., 2010, Presence, §8) |
| Data saving and event recording | E.g., saving EEG and experimental events as GDF files | 2010 virtual handball and 2023 motor-imagery studies | (Dreyer et al., 2023, Sci Data) |
| Feedback and external interfaces | 2D display, external application communication, and task control | Different versions and application scenarios | (Renard et al., 2010, Presence; OpenBCI, verified 2026, OpenViBE Guide) |

### Device Interfaces and Runtime Environment

OpenViBE supports connecting external neurophysiological acquisition devices through drivers. It has no fixed electrode positions, sampling rate, analog front end, channel count, or analog-to-digital conversion resolution of its own.

The NITRC project record lists environments such as Windows, Linux, C++, MATLAB, and Python, and data formats EDF/BDF/GDF. The Inria 2025 annual report additionally records support for Intel-architecture macOS builds (excluding Advanced Visualization). These records are not a verification list confirming that every combination of operating system and device has been tested. (NITRC, verified 2026, OpenViBE; Inria, 2025, SEAMLESS Activity Report)

The official OpenBCI technical guide gives two specific connection methods:

- Use the OpenViBE device driver to connect directly to a Cyton or Cyton + Daisy.
- Use the OpenBCI GUI to send data via the Lab Streaming Layer (LSL), received by the OpenViBE acquisition server. The guide also shows an LSL connection example for Ganglion.

The direct-driver and LSL-forwarding communication paths differ; one cannot assume they have identical timestamps, latency, and data formats. (OpenBCI, verified 2026, OpenViBE Guide)

## Data and Control Flow

### A Typical Motor-Imagery Scenario

Taking the 2010 virtual handball experiment as an example, researchers first completed training-data recording and individualized parameter estimation, then performed online classification. This implementation is not the fixed configuration of all OpenViBE motor-imagery scenarios. (Renard et al., 2010, Presence, §9.1)

| Processing stage | Configuration in the 2010 handball example |
| --- | --- |
| Acquisition | NeXus32B device; 10 sensorimotor-area EEG channels |
| Preprocessing | 3–45 Hz Butterworth filter and discrete surface Laplacian spatial filter |
| Feature extraction | Most recent 1 s data window; updated every 1/16 s; individualized band power |
| Decoding | Linear Discriminant Analysis (LDA) |
| Output | Classification results passed to an external virtual environment via the Virtual-Reality Peripheral Network (VRPN) |

Source: (Renard et al., 2010, Presence, §9.1.3–9.1.4, Fig. 9)

The following flow diagram is organized according to Fig. 1 and Fig. 9 of that paper, retaining only the main data directions of the described implementation; it is not a module-by-module reproduction of the original scenario.

```mermaid
flowchart TD
    E["EEG hardware"] --> AS["Acquisition server"]
    AS --> AC["Network acquisition box"]
    AC --> G["GDF recording"]
    AC --> P["Temporal and spatial filtering"]
    P --> W["1 s sliding window"]
    W --> B["Subject-specific band power"]
    B --> D["LDA classifier"]
    D --> V["VRPN output"]
    V --> F["Virtual ball and visual feedback"]
    F --> U["Participant"]
    U --> E
    G --> T["Offline calibration"]
    T --> B
    T --> D
    C["XML stimulation schedule"] --> F
    C --> G
```

In this experiment, feedback control was allowed only within the time periods specified by the task, making it a cued (synchronous) BCI. The visual changes produced by the classification result constitute artificial feedback; this does not involve direct brain stimulation. (Renard et al., 2010, Presence, §9.1)

### Events, Data Windows, and Time Boundaries

The 2023 motor-imagery data study used OpenViBE Stimulation events to mark trial start, motor-imagery cue, feedback start, trial end, and other events, saved into GDF recordings. It should be noted that Stimulation here refers to software experimental events, not specifically physical or electrical stimulation applied to the body. (Dreyer et al., 2023, Sci Data, Usage Notes)

The online processing of that study used a 1 s window with 15/16 s overlap, so the update period was:

$$
\Delta t = 1-\frac{15}{16}=\frac{1}{16}\ \mathrm{s}=62.5\ \mathrm{ms}
$$

The update frequency was 16 Hz. This is the update interval derived from the experimental processing parameters, not a measured end-to-end latency from the occurrence of brain activity to the on-screen display change.

The trial-wise accuracy (TAcc) of the same study was defined as:

$$
\mathrm{TAcc}=\frac{N_{\mathrm{correct}}}{N_{\mathrm{evaluated}}}\times100\%
$$

where $N_{\mathrm{correct}}$ is the number of correctly classified trials and $N_{\mathrm{evaluated}}$ is the number of trials included in the evaluation. The paper aggregated signed classifier outputs over multiple data windows during feedback to judge the class of each trial. Therefore, this metric differs from window-wise accuracy and cannot be directly converted into the number of independent control commands per second. (Dreyer et al., 2023, Sci Data, BCI performance metrics and signal processing)

## Actual Validation and System Performance

### 1. Original Virtual Handball Online Experiment (2010)

Two male participants (aged 23 and 25) had some prior motor-imagery BCI experience but were using the virtual handball application for the first time. The experiment used the NeXus32B acquisition and individualized LDA processing flow described above, and was conducted in a virtual-reality environment with a 3 m curved projection wall. Each person completed two rounds of the game, 40 trials per round.

| Participant | Round 1 correct score | Round 2 correct score |
| --- | ---: | ---: |
| 1 | 33/40 (82.5%) | 33/40 (82.5%) |
| 2 | 28/40 (70%) | 35/40 (87.5%) |

The expected score from random selection was 20/40 (50%). The success criterion was that the ball's position at the end of the trial was closer to the target side, rather than correct classification at every sampling instant. (Renard et al., 2010, Presence, §9.1.2, 9.1.4)

This small-sample trial shows that users with prior training experience could interact with the virtual environment using the constructed OpenViBE scenario; it is insufficient to prove that untrained populations or patients with severe motor disabilities could achieve the same scores.

### 2. Voluntary Virtual Object Control (Another Implementation Described in the 2010 Paper)

The development team also tested 21 participants with no prior BCI experience in an exhibition setting. The experiment used EEG at Cz, comparing 16–24 Hz band power with a threshold to identify β-rhythm synchronization related to real or imagined foot movement and raise a virtual object. The paper reported that more than half of the participants could achieve control using real foot movement on the first try, and about a quarter could do so using imagined movement. (Renard et al., 2010, Presence, §9.2)

The control-success proportion here is not a continuous classification accuracy. The real-movement and motor-imagery conditions should be understood separately; this round did not verify the complete success criteria, false-trigger rate, or EMG-artifact control details of the original study, so the real-movement results are not interpreted as proof of pure neural-intent decoding.

### 3. Original Computational Load Test (2010)

The development team compared two scenarios on three historical Linux computer configurations. Scenario 1 was a 34-Box handball processing scenario with 11 channels (including reference), 512 Hz sampling rate, and 32 samples per block. Scenario 2 read data from a 512-channel EEG file and progressively added Butterworth bandpass filters. Each test recorded five minutes of processor load.

| Computer configuration | Scenario 1 mean processor load | Scenario 2 reported maximum number of filters | Scenario 2 mean processor load |
| --- | ---: | ---: | ---: |
| A: Xeon 3.80 GHz, 4 GB RAM, Fedora Core 6 | 7.17% | 6144 | 98.26% |
| B: Core 2 T7400 2.16 GHz, 2 GB RAM, Fedora Core 5 | 6.80% | 7680 | 88.13% |
| C: Core 2 Duo E6850 3 GHz, 4 GB RAM, Ubuntu 9.04 | 3.45% | 19896 | 97.93% |

Source: original paper §10, Table 1; the filter counts are the test results from the original table, not the number of physical EEG channels. (Renard et al., 2010, Presence)

These values demonstrate that the specified historical scenarios could execute in the test environment and provide computational-load information; they do not represent uniform performance of contemporary versions, nor do they equal hard real-time deadlines, worst-case processing latency, packet-loss rate, or physical stimulus presentation latency. The input to Scenario 2 was a file, not a 512-channel real online acquisition device.

### 4. Humanoid Robot Motor-Imagery Feedback Study (2020)

Daeglau et al. used OpenViBE 0.17.1 with a wireless SMARTING EEG system to conduct a foot motor-imagery neurofeedback ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]], NF) study with 25 healthy young participants, comparing single-person feedback with a competitive dual-robot task.

| Item | Experimental configuration or result |
| --- | --- |
| Acquisition | 24 scalp recording positions; 500 Hz; 24 bit |
| Processing | Individualized channel selection; 8–30 Hz bandpass; 1 s log-power features; LDA |
| Output | Control of humanoid robot walking distance based on individualized classification threshold |
| Mean classification accuracy | training 62%; single-person feedback 63%; competitive feedback 64% |
| Statistical reference | 40 trials per condition; the paper used 62.5% as the statistical chance threshold; online results did not significantly exceed it |

Source: (Daeglau et al., 2020, Sensors, §2.3–2.4, Results)

The system also used MATLAB/EEGLAB for earlier channel analysis, so not all analysis functions should be attributed to OpenViBE. The negative result suggests that even if the feedback-control chain can run, this does not mean the classification effect is statistically reliable. 62.5% is a statistical reference under the study's limited number of trials, not the theoretical expectation of uniform random guessing between two classes. This article does not use this to evaluate the merits of OpenViBE relative to other platforms.

### 5. Multi-Participant Motor-Imagery Data Study (2023)

Dreyer et al. released a motor-imagery EEG database with 87 participants, aggregating three recording groups A, B, and C. The paper reported more than 20,800 trials and about 70 hours of recordings, and publicly released the OpenViBE scenarios, individual configurations, and performance files used in the online experiments.

| Item | Study configuration |
| --- | --- |
| Software version | Group A used 2.1.0; Group B used 2.2.0; Group C included both versions |
| Task | left- and right-hand motor imagery |
| Standard session | 6 runs, 40 trials each; first two runs calibration, last four online feedback |
| Processing | individualized frequency-band selection; 3 pairs of Common Spatial Patterns (CSP) spatial filters; log power and LDA |
| Online evaluation | TAcc; results of each run saved in performance files |

Source: (Dreyer et al., 2023, Sci Data, Methods, Data Records, Usage Notes)

The paper recorded some missing data and band-selection failures: for example, A59 lacked the last two runs, and the band selection for A9 and A11 used only the first calibration run. Therefore, the number of trials planned for a standard session cannot simply be multiplied by the number of participants to obtain the total amount of complete valid recordings. This round did not download the performance tables to recompute overall accuracy, so no unverified group means or individual distributions are provided.

This material supports that OpenViBE can run in larger-scale studies and reproduce specific experimental flows, but it is not a uniform software-performance benchmark for all scenarios.

## Application and Translation Status

The applications verified in this round include virtual-reality interaction, humanoid-robot neurofeedback, and multi-participant motor-imagery experiments. The NITRC project record additionally lists demonstration scenarios for P300, [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Event-Related and Evoked Signals/Steady-State Visual Evoked Potential (SSVEP)|Steady-State Visual Evoked Potential (SSVEP)]], and motor imagery; the existence of demonstration scenarios does not mean the corresponding applications have obtained evidence of clinical efficacy. (NITRC, verified 2026, OpenViBE; Daeglau et al., 2020, Sensors; Dreyer et al., 2023, Sci Data)

The main translation value of OpenViBE lies in providing a development environment for research and application prototypes. The Inria 2025 annual report still records software-maintenance matters for the project. Its open access and laboratory-use evidence do not prove that a specified medical-device product has obtained regulatory approval. (Inria, 2025, SEAMLESS Activity Report)

This node has not conducted a specific verification of any medical device integrating OpenViBE, its indications, or regulatory region, and makes no judgment on FDA, EU, or other market-access status. Virtual-object control or robot-feedback research is likewise not evidence of patient neural-function recovery.

## Safety, Reliability, and Applicability Limits

| Aspect | Evidence-based limitation and usage implication |
| --- | --- |
| Device compatibility and data timing | The OpenBCI connection guide notes that virtual-machine environments may have difficulty with real-time stream transmission and gives drift-tolerance settings for specific drivers; verification should target the actual connection method, and tutorial parameters should not be treated as general timing metrics. (OpenBCI, verified 2026, OpenViBE Guide) |
| Individualized calibration | Band selection may fail; researchers need to inspect signals, training data, and model configurations, and should keep records of failures. (Dreyer et al., 2023, Sci Data) |
| Classification and feedback reliability | The 2020 robot study reported that online classification did not significantly exceed the statistical chance threshold used in the study; the operation of an output device does not prove control commands are reliable. (Daeglau et al., 2020, Sensors) |
| Computational and real-time constraints | The original computational-load test corresponds only to specific scenarios, machines, and historical implementations, and cannot serve as a complete system latency guarantee. (Renard et al., 2010, Presence) |
| Version compatibility | Public data studies require obtaining the corresponding historical software version to reuse experimental scenarios; subsequent dependencies and plug-in updates may affect reproduction. (Dreyer et al., 2023, Sci Data; Inria, 2025, SEAMLESS Activity Report) |

For real mechanical actuators, electrical stimulation, or body-connected devices, the stop and recovery mechanisms, consequences of erroneous output, electrical safety, acquisition quality, and physical-event synchronization should be verified against the final integrated system. Real-time display refresh, software event markers, and actual stimulus occurrence times should be measured separately. The above are engineering-assessment requirements, not already-observed OpenViBE-specific safety incidents.

Public EEG files may contain physiological and participant-related information; data storage and network output must comply with applicable ethical, authorization, and access-control requirements. This round did not verify platform-specific long-term adverse-event monitoring, cybersecurity audits, medical-software safety certification, or a unified end-to-end timing test. Failing to obtain these materials is not equivalent to the system having been proven safe or having a definite defect.

## Version Evolution and Reproduction Materials

### Evidence-Based Version Records

| Time or version | Verified record | Evidence boundary |
| --- | --- | --- |
| June 2009 | Official release | Historical time recorded in a subsequent Inria institutional report |
| 2010 | Original architecture and online-application validation paper | Historical interfaces and license |
| 0.17.1 | Used in the 2020 robot study | The paper year is not the release date of that version |
| 2.1.0/2.2.0 | Used in the 2023 public data study | Two different experimental versions; the paper notes differences in file size |
| 2025 annual report | Records changes related to conda build dependency management, Intel macOS support, classification modules, and continuous integration | The annual report does not specify a unified release number in the examined passages; not presumed to be the current latest version |

Source: (Inria, 2025, SEAMLESS Activity Report; Renard et al., 2010, Presence; Daeglau et al., 2020, Sensors; Dreyer et al., 2023, Sci Data)

### Public Reproduction Entry Points

- [OpenViBE official project homepage](http://openvibe.inria.fr/): the project entry listed in the Inria report. Direct access was restricted in this round.
- [Inria GitLab meta-project](https://gitlab.inria.fr/openvibe/meta): the source-code entry listed in the Code availability of the 2023 paper. Direct access returned access denied in this round; the latest tag was not verified.
- [Original platform paper](https://doi.org/10.1162/pres.19.1.35): system architecture, virtual-environment implementation, and load testing.
- [2023 data-description paper](https://doi.org/10.1038/s41597-023-02445-z): study design, scenarios, and evaluation metrics.
- [Research data and scenario archive](https://doi.org/10.5281/zenodo.8089820): the Zenodo resource listed in Data Records of the 2023 paper; this round verified the archive statement in the paper but did not download the archive.
- [OpenBCI connection guide](https://docs.openbci.com/Software/CompatibleThirdPartySoftware/OpenVibe/): direct-driver and LSL data-stream connection examples.

The 2023 paper explicitly lists eight experimental scenario files, which can be used to understand the complete experimental process from acquisition to online feedback:

| File | Purpose |
| --- | --- |
| `0-monitoring.xml` | Signal-quality monitoring |
| `1-baseline.xml` | Baseline recording |
| `2-acquisition.xml` | Calibration-data acquisition |
| `3-file-concatenation.xml` | Merging calibration recordings |
| `4-frequency-band-selection.xml` | Individualized frequency-band selection |
| `5-train-CSP.xml` | CSP spatial-filter training |
| `6-classifier-trainer.xml` | Classifier calibration |
| `7-online.xml` | Online cues, feedback, and recording |

Source: (Dreyer et al., 2023, Sci Data, OV-Scenarios)

For reproduction, it is advisable to record the OpenViBE release number, source commit, operating system and dependencies, actual devices and drivers, scenario XML, plug-in configurations, sampling rate, data-block size, event codes, training data, model parameters, and feedback device. Time-sensitive experiments in particular should additionally measure physical stimulus and output latency. This round did not install the software, execute scenarios, or independently reproduce experiments.

## References

Verification date: 2026-12-07. Institutional reports, project registrations, and device-manufacturer documents are used to support public functions and historical records; original studies are used to support specific experimental configurations and results. The verification year of a dynamic page is not its first publication time. Restricted access to the official project website and source repository is noted in the main text.

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Renard et al., 2010, Presence) | Renard Y, Lotte F, Gibert G, Congedo M, Maby E, Delannoy V, Bertrand O, Lécuyer A. OpenViBE: An Open-Source Software Platform to Design, Test, and Use Brain–Computer Interfaces in Real and Virtual Environments | Presence: Teleoperators and Virtual Environments, 19(1), 35–53, 2010 | [DOI](https://doi.org/10.1162/pres.19.1.35); [full text hosted by a university course](https://www.cs.ucf.edu/courses/cap6121/spr16/readings/OpenViBEPaper.pdf) | Original system paper; verified relevant full-text passages and key pages | §4–11, Fig. 1, 7, 9, Table 1; historical architecture, license, online experiments, and computational load; validated by the development team, not a performance guarantee for all current versions |
| (Lécuyer & Renard, 2009, ERCIM News) | Lécuyer A, Renard Y. OpenViBE: Open-Source Software for Brain-Computer Interfaces | ERCIM News, No. 78, 2009-07-07 | [original team introduction](https://ercim-news.ercim.eu/en78/rd/openvibe-open-source-software-for-brain-computer-interfaces) | Contemporary project introduction by the developers | Joint development and design positioning; not an independent performance study |
| (Inria, 2025, SEAMLESS Activity Report) | Inria. SEAMLESS — Rapport annuel d'activité 2025 | Official annual research activity report, §7.1.1 OpenVIBE | [institutional report](https://radar.inria.fr/report/2025/seamless/index.html) | Formal report of the developing institution | 2009 official release time, AGPL, maintenance matters; no unified release number specified for the examined changes |
| (NITRC, verified 2026, OpenViBE) | Neuroimaging Informatics Tools and Resources Clearinghouse. OpenViBE | Project registration page, RRID: SCR\_014156 | [project registration](https://www.nitrc.org/projects/openvibe) | Research-software resource registration | Core components, AGPL v3, environments, and demonstration scenarios; not clinical certification or proof of the latest version |
| (OpenBCI, verified 2026, OpenViBE Guide) | OpenBCI. OpenViBE | OpenBCI Documentation, Compatible Third Party Software | [device connection documentation](https://docs.openbci.com/Software/CompatibleThirdPartySoftware/OpenVibe/) | Technical documentation from an external device manufacturer | Cyton direct driver, LSL forwarding, and compatibility limits; not independently measured |
| (Daeglau et al., 2020, Sensors) | Daeglau M, Wallhoff F, Debener S, Condro IS, Kranczioch C, Zich C. Challenge Accepted? Individual Performance Gains for [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] Practice with Humanoid Robotic EEG [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] | Sensors, 20(6), 1620, 2020-03-14 | [DOI](https://doi.org/10.3390/s20061620); [PMC text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7146190/) | Original human experiment; verified abstract and public methods and results passages | §2.3–2.4, Results; 0.17.1, robot feedback, and classification not significantly exceeding the statistical chance threshold; not a medical efficacy study |
| (Dreyer et al., 2023, Sci Data) | Dreyer P, Roc A, Pillette L, Rimbert S, Lotte F. A large EEG database with users' profile information for motor imagery brain-computer interface research | Scientific Data, 10, 580, 2023-09-05 | [DOI](https://doi.org/10.1038/s41597-023-02445-z); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10480224/); [data archive](https://doi.org/10.5281/zenodo.8089820) | Original data-description study; verified public text | Methods, Data Records, Technical Validation, Usage Notes, Code availability; 87 people, versions, configurations, evaluation metrics, and missing records; database results not recomputed |
