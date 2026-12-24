---
publish: true
aliases:
  - BrainFlow
title: BrainFlow Neural Data Interface
description: BrainFlow is an open-source software library for biosignal acquisition, parsing, and analysis, supporting brain-computer interface application development through a unified device interface, standardized data access, and independent signal-processing and model-inference modules.
created: 2026-12-19T06:26:15.461Z
---

# BrainFlow Neural Data Interface

> **One-sentence introduction:** BrainFlow is an open-source software development toolkit (SDK) for biosignals such as electroencephalography (EEG), electromyography (EMG), and electrocardiography (ECG). Through a unified device-access interface and independently usable signal-processing and model-inference modules, it supports the development of brain-computer interface (BCI) and other biosensing applications. (BrainFlow, 5.24.0, PyPI; BrainFlow, verified 2026, User API)

## Quick Understanding

A research program using BrainFlow can select a supported acquisition device, establish a connection, read continuous data, and then determine from the metadata provided by the device which rows contain EEG channels, sampling rate, and timestamps. The program can use BrainFlow's built-in filtering, feature extraction, and model interfaces, or hand the data to a self-implemented analysis program. (BrainFlow, verified 2026, User API; BrainFlow, verified 2026, Data Format)

BrainFlow's core responsibility is software-level data access and processing, not directly measuring neural activity. Electrodes, amplifiers, and analog-to-digital converters belong to external acquisition devices; specific experimental paradigms, control decisions, and feedback devices are usually implemented by upper-layer applications. BrainFlow can also provide synthetic data or replay existing recordings when no physical acquisition device is present, for development and testing. (BrainFlow, 5.24.0, PyPI; BrainFlow, verified 2026, Supported Boards)

## System Identity and Design Goals

- **Formal name:** BrainFlow. "Neural Data Interface" is a Chinese descriptive name adopted by this knowledge node, not a verified official full product name.
- **Developer:** The BrainFlow open-source project (GitHub organization `brainflow-dev`). The official license credits Andrey Parfenov, with a copyright year of 2018; the PyPI release page also lists him as author. This copyright year does not equal a verified first public release date.
- **Design goals:** Reduce upper-layer software's dependence on specific device implementations through a common application programming interface (API), and provide reusable acquisition and analysis functions to different programming languages.
- **Intended users:** Neural engineering researchers, biosensing application developers, and software teams needing to connect to supported devices.
- **System boundary:** This node describes the named engineering system of the BrainFlow software library; it does not treat a specific EEG headset, external communication protocol, complete closed-loop BCI, or applications developed with it as fixed components of BrainFlow itself.

The above identity and design goals are based on the official project release notes, license, and API documentation. (BrainFlow, 5.24.0, PyPI; BrainFlow, 2018, MIT License; BrainFlow, verified 2026, User API)

### Version Range

The material verification date is 2026-12-07. The Python Package Index (PyPI) page obtained this round lists 5.24.0, released 2026-11-08; the visible GitHub Releases page still marks 5.23.0 as Latest, with a release record of September 26. These are visible records from different distribution channels and do not establish that all language bindings have been synchronized to 5.24.0. (BrainFlow, 5.24.0, PyPI; BrainFlow, 5.23.0, Releases)

The general API and device descriptions in the text are based on the `stable` online technical documentation accessed this round. That document is an updatable entry point; this round did not confirm that its full content corresponds to a fixed source-code snapshot of 5.24.0, so the interface descriptions below do not serve as a pointwise proof of all features of that release number. Historical applications retain the 4.9.0 actually reported by the research and the 5.23.0 used in the developer demonstration, respectively.

## System Architecture and Key Components

### Software Architecture

BrainFlow's underlying acquisition and analysis implementation is mainly in C/C++, and language bindings call the underlying implementation. The official User API divides the user interface into three independently usable modules: `BoardShim`, `DataFilter`, and `MLModel`. Users can use only one of them and need not connect the three into a fixed processing pipeline. (BrainFlow, 5.24.0, PyPI; BrainFlow, verified 2026, User API)

| Module or specification | Function / parameters and units | Corresponding versions and conditions | Source |
| --- | --- | --- | --- |
| Device-access interface `BoardShim` | Device selection, session management, data-stream reading, event marking, and metadata queries; corresponds to `BoardController` at the lower level | stable API; device capabilities differ | (BrainFlow, verified 2026, User API) |
| Data-processing interface `DataFilter` | Digital filtering, spectral estimation, band power, independent component analysis, and file read/write; corresponds to `DataHandler` at the lower level | stable API; each algorithm has independent input requirements | (BrainFlow, verified 2026, User API) |
| Model interface `MLModel` | Initialize the selected model, input features and compute metrics, release model resources; corresponds to `MLModule` at the lower level | stable API; not a complete general BCI decoding training system | (BrainFlow, verified 2026, User API) |
| Device identifier `BoardIds` | Select a specific device or virtual data source | Device list changes with version | (BrainFlow, verified 2026, Supported Boards) |
| Connection parameters `BrainFlowInputParams` | Store connection-specific conditions such as serial port and network address | Depends on the specific device and connection method | (BrainFlow, verified 2026, Supported Boards) |

For example, the official example passes band features extracted by `DataFilter` to the `RESTFULNESS` metric model of `MLModel`. This example illustrates how the API is called, but is insufficient to prove that the output metric can effectively measure a real psychological state or has clinical diagnostic validity. (BrainFlow, verified 2026, Code Samples)

### Neural Interface and Device Adaptation

BrainFlow is not a fixed invasive or non-invasive neural interface. The kinds of signals it receives, recording locations, reference mode, channel layout, and sampling capability are determined by the external device and experimental configuration.

The official device documentation distinguishes physical devices from software data sources. For example, the OpenBCI Cyton Daisy is selected via `CYTON_DAISY_BOARD` and serial-port parameters; network-connected devices may require an IP address and port. The official site also provides the following three types of data source that do not require direct connection to a real acquisition device. (BrainFlow, verified 2026, Supported Boards)

| Software data source | Data source and function |
| --- | --- |
| `SYNTHETIC_BOARD` | Software-generated test signals, facilitating development without a physical device |
| `PLAYBACK_FILE_BOARD` | Replay data previously saved with BrainFlow; requires specifying the original device type and file |
| `STREAMING_BOARD` | Receive network data streams sent by a BrainFlow data provider; requires configuring the corresponding device identifier and network parameters |

The three data sources have different semantics: synthetic data is not measured human signal; playback cannot verify current hardware connectivity; network reception cannot replace testing of physical sampling accuracy. Compatibility statements in the official device list also do not mean that independent testing has been completed for every combination of hardware, operating system, and firmware. (BrainFlow, verified 2026, Supported Boards)

### Extension and Development Environment

The official development documentation requires that a new device implement the corresponding device class, register the device identifier and data layout, and be integrated into the build configuration; the project uses continuous integration (CI) and device simulators to support development and testing. The above is a description of the development process and does not mean every device implementation has passed real-hardware testing. (BrainFlow, verified 2026, BrainFlow Dev)

## Data and Control Flow

### Acquisition Process

A typical Python call sequence is as follows; specific parameters must be determined by the device and language binding:

1. Construct a `BoardShim` object using the device identifier and connection parameters.
2. Call `prepare_session()` to establish an acquisition session.
3. Call `start_stream()` to begin receiving data; the acquisition thread stores data in a ring buffer.
4. Read data, call analysis modules, or insert software event markers as needed by the application.
5. Use `stop_stream()` to end the data stream and `release_session()` to release session resources.

The read methods have different data-retention semantics:

| Method | Return content and buffer behavior |
| --- | --- |
| `get_current_board_data(N)` | Get the most recent no more than $N$ data packets; data in the buffer is retained, so consecutive calls may yield overlapping time windows |
| `get_board_data(N)` | Read at most $N$ data packets and remove the read portion; if the count is omitted, read currently available data |
| `get_board_data_count()` | Query the number of data packets in the buffer |
| `get_board_sampling_rate()` | Query the actual sampling rate used by the prepared session |

The above is based on the `BoardShim` description in the stable-version Python API Reference. The differences between read methods affect sliding-window analysis, continuous storage, and repeated data processing, and they should not be used interchangeably. (BrainFlow, verified 2026, User API)

### Data Layout, Units, and Timestamps

`BoardShim` returns a two-dimensional double-precision data array. In the Python interface this can be written as $X \in \mathbb{R}^{R\times N}$, where $R$ is the number of data rows and $N$ is the number of returned data packets. Rows can represent physiological signal channels, acceleration, timestamps, or other device metadata; columns correspond to consecutive data packets. $R$ should not be interpreted directly as the number of EEG electrodes.

| Data item | Data format and interpretation boundary |
| --- | --- |
| Physiological electrical signals | Official documentation states EXG-class channels use microvolts (µV) where feasible; the actual unit of a specific device still needs verification |
| Timestamps | Unix timestamps in seconds; documentation describes microsecond-level precision, but some devices use the time when the host computer receives the data packet |
| Channel indices | Obtain the corresponding data rows of the device via methods such as `get_eeg_channels()` and `get_timestamp_channel()` |
| Data presets | `DEFAULT_PRESET`, `AUXILIARY_PRESET`, `ANCILLARY_PRESET`; each has its own sampling rate, timestamp, and packet identifier, and availability depends on the device |

Source: the Units of Measure, BrainFlow Presets, and Generic Format Description sections of the official Data Format Description. (BrainFlow, verified 2026, Data Format)

**The numerical resolution of a timestamp is not the same as time-synchronization accuracy.** If a timestamp is generated when the host receives data, transmission delay and variation may enter the time record. Different presets can also have different sampling frequencies, so two signals cannot be assumed synchronized merely from array column indices. (BrainFlow, verified 2026, Data Format)

### Processing, Output, and Feedback

BrainFlow data can be sent to `DataFilter` for filtering and feature computation, or processed independently by an upper-layer program. `MLModel` is an optional model interface; the upper-layer application can use features directly, implement its own decoding model, or decide the feedback method. Software events can be inserted into the data stream via `insert_marker()`, and file and network output can be achieved through the corresponding streamer configurations. (BrainFlow, verified 2026, User API; BrainFlow, verified 2026, Supported Boards)

Writing an event marker into the data stream does not constitute measurement evidence of the moment of physical stimulus presentation. For timing-sensitive tasks such as event-related potentials (ERP), the temporal relationship among stimulus, acquisition, and event recording must be verified separately. BrainFlow itself does not specify a complete experimental task or necessarily form a physiological feedback loop; whether feedback, neural stimulation, or actuator control exists depends on the specific integrated application.

## Actual Validation and System Performance

### 1. Multi-Person EEG Synchronous Acquisition Study (2025)

Viriyopase and Narajeenron used BrainFlow 4.9.0 to receive data from OpenBCI devices in a cross-professional virtual-simulation education study. This work provides evidence of external researchers actually using the software library, not a dedicated BrainFlow benchmark performance test.

| Item | Configuration or result reported by the study |
| --- | --- |
| Study scale | Planned and completed 30 sessions of six-person simulation tasks, 90 participants, of whom 85 were included in analysis |
| Recording method | Simultaneously recorded participants' scalp EEG; each person configured with 15 wet-electrode recording positions |
| Sampling rate | 125 Hz |
| Software and transmission | BrainFlow 4.9.0 received device data; researchers developed their own C# software and forwarded via Lab Streaming Layer (LSL) 1.15.2 |
| Chunking and time recording | 125 samples per second grouped as one block; the study program assigned Unix timestamps on the participant computer side |
| Actual results | 20 sessions had complete EEG recordings for all six roles; the remaining recordings varied in completeness |

Source: the Methods (EEG Signals) and Results (Demographic) sections of the paper. (Viriyopase & Narajeenron, 2025, JMIR Med Educ)

This study shows that BrainFlow can participate in multi-person continuous EEG acquisition, but the complete system also depends on external hardware, C# software, networking, and synchronization processing. The result of 20 complete sessions cannot be interpreted as BrainFlow's packet success rate, nor can the statistical results of its brain-to-brain synchronization analysis be regarded as BrainFlow decoding accuracy. The paper's Discussion also notes room for improvement in wireless connectivity and transmission timing. This round did not obtain all acquisition-quality test details in the appendix and does not cite unverified synchronization-error or packet-loss metrics. (Viriyopase & Narajeenron, 2025, JMIR Med Educ)

### 2. Android Real-Device Run Demonstration (2026)

The public `BrainFlowAndroidTest` repository of the BrainFlow project records a real-device run on 2026-09-26: using BrainFlow 5.23.0, a Samsung Galaxy S23 Ultra running Android 15, and a Muse S Athena headset, at a recording checkpoint of about 114 seconds a cumulative 29,392 EEG samples were received; the marked sampling rates for EEG and accelerometer were 256 Hz and 52 Hz, respectively; the demonstration app also displayed changes in five band powers and reported normal acquisition termination and session release. (BrainFlow, 5.23.0, Android Demo)

This is a developer-published functional verification of a specified combination, not an independent peer-reviewed test. The document does not give acquisition start/end times and expected total sample count sufficient to calculate an exact packet-loss rate, so no packet-loss rate is inferred from 114 seconds and the sample count, nor are the band curves in the demonstration regarded as clinical-validity evidence. This round did not run the demonstration or inspect its raw acquisition files.

### Boundaries of Performance Evidence

The above cases can support data-acquisition and processing functions for specified device and software combinations. BrainFlow has no unified end-to-end latency ceiling, all-device synchronization error, maximum processable channel count, or general decoding accuracy supported by the materials verified this round. Performance under different hardware, buffer configurations, and task algorithms needs to be measured separately. Here "not yet verified" does not mean the relevant research does not exist.

## Application and Translation Status

BrainFlow currently has publicly obtainable software release packages, an open-source code project, and developer-oriented technical documentation. Python package metadata and the official license position its core project as an open-source SDK under the MIT license. (BrainFlow, 5.24.0, PyPI; BrainFlow, 2018, MIT License)

Verified actual uses include the above multi-person EEG study and the mobile biosignal display demonstration. The official synthetic, playback, and network data sources also support hardware-free development and recording-data processing; these are publicly available interface functions and do not mean a specific clinical application has been validated. (Viriyopase & Narajeenron, 2025, JMIR Med Educ; BrainFlow, 5.23.0, Android Demo; BrainFlow, verified 2026, Supported Boards)

This node does not equate downloadable open-source software, device connectivity, or human experiments with medical-device regulatory approval, clinical efficacy, or commercial deployment. No regulatory verification was conducted for specific medical products, indications, or regions using BrainFlow, and no judgment on related status is made.

## Safety, Reliability, and Applicability Limits

| Aspect | Known conditions and usage limitations |
| --- | --- |
| Device portability | A unified API does not eliminate differences in sampling rate, channel layout, connection method, and firmware; after changing devices, the relevant configurations must still be rechecked. (BrainFlow, verified 2026, Supported Boards; BrainFlow, verified 2026, Data Format) |
| Recording time and synchronization | Host-side timestamps may include the influence of data transmission time; synchronization of multiple devices or presets requires independent verification. (BrainFlow, verified 2026, Data Format) |
| Data reading and exceptions | Buffer-read semantics differ; the API defines errors such as port-open failure, device not ready, and acquisition-thread exceptions. Applications need to handle abnormal exit, acquisition stop, and resource release. (BrainFlow, verified 2026, User API) |
| Device configuration | Interfaces such as `config_board()` can send commands to a specific device; the official documentation requires cautious use and distinguishes device configuration from acquisition-session control. (BrainFlow, verified 2026, User API) |
| Experimental validity | Synthetic signals can be used for development but cannot replace validation under real physiological signals, artifacts, and subject differences. (BrainFlow, verified 2026, Supported Boards) |
| Model output | Official metric examples can support understanding of interface usability but are insufficient on their own to support the accuracy, generalization, or medical significance of psychological-state inference. (BrainFlow, verified 2026, Code Samples) |

Safety assessment should be conducted for the final integrated system, including electrical safety of human-connected devices, possible actuator failure, data storage and access permissions, and communication confidentiality. The above are usage requirements based on software functional boundaries, not adverse events observed or confirmed security vulnerabilities in this round.

The MIT license contains a no-warranty clause; this round did not verify independent cybersecurity audits, medical-software safety certification, unified long-term stability trials, or systematic human adverse-event reports. A license, public source code, and normal software operation cannot on their own prove safety for human use. (BrainFlow, 2018, MIT License)

## Version Evolution and Reproduction Materials

### Verifiable Version Records

| Version or time | Content | Evidence boundary |
| --- | --- | --- |
| 4.9.0 | The 2025 published multi-person EEG study explicitly reports this version | The paper publication year is not the software version release date. (Viriyopase & Narajeenron, 2025, JMIR Med Educ) |
| 5.23.0 | Visible GitHub release records list updates related to iOS SDK integration documentation; the Android demonstration explicitly uses this version | Documentation updates are not equated with real-device verification completed for all devices. (BrainFlow, 5.23.0, Releases; BrainFlow, 5.23.0, Android Demo) |
| 5.24.0 | The PyPI page records the Python package release on 2026-11-08 | No complete fixed GitHub source snapshot for this version was obtained; all language bindings are not presumed synchronized. (BrainFlow, 5.24.0, PyPI) |

### Reproduction Entry Points

- [Official source code and release packages](https://github.com/brainflow-dev/brainflow/releases): obtain version records and public software resources.
- [Python 5.24.0 release page](https://pypi.org/project/brainflow/5.24.0/): check the Python package version and distribution files.
- [Official API documentation](https://brainflow.readthedocs.io/en/stable/UserAPI.html): query interfaces, parameters, return values, and error states.
- [Official device documentation](https://brainflow.readthedocs.io/en/stable/SupportedBoards.html): check device identifiers, connection parameters, and virtual data sources.
- [Official examples](https://brainflow.readthedocs.io/en/stable/Examples.html): includes demonstration of synthetic data acquisition and signal-processing calls.
- [Android demonstration project](https://github.com/brainflow-dev/BrainFlowAndroidTest): view build and real-device verification instructions for the specified mobile combination.

When reproducing the research, it is advisable to retain the BrainFlow version and source revision number, programming language and runtime environment, device model and firmware, connection parameters, channel and reference settings, actual sampling rate, preset, buffer capacity, data-read method, time-synchronization scheme, and subsequent processing parameters. The above records serve to distinguish configuration differences and do not constitute a reproduction experiment already performed.

## References

All online materials were verified on 2026-12-07. The `stable` documentation is dynamically updated; the verification year in a citation is the access year, not the first publication time. Developer descriptions are used to support software capabilities and configurations, independent research is used to support actual application facts, and the two do not substitute for each other.

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (BrainFlow, 5.24.0, PyPI) | BrainFlow / Andrey Parfenov. brainflow 5.24.0 | PyPI, 2026-11-08 | [Fixed version page](https://pypi.org/project/brainflow/5.24.0/) | Official package release metadata and project description | Software positioning, C/C++ implementation, version and license description; does not prove all bindings or device performance |
| (BrainFlow, 2018, MIT License) | Andrey Parfenov / BrainFlow. MIT License | Official license; copyright year 2018 | [License](https://brainflow.readthedocs.io/en/stable/License.html) | Formal license text | Open-source license and no-warranty clause; copyright year does not equal first release date |
| (BrainFlow, verified 2026, User API) | BrainFlow. User API | Official stable online technical documentation | [API documentation](https://brainflow.readthedocs.io/en/stable/UserAPI.html) | Developer's formal technical documentation | Three modules, Python API Reference, session management, buffer reading, and error codes; full source version not locked |
| (BrainFlow, verified 2026, Data Format) | BrainFlow. Data Format Description | Official stable online technical documentation | [Data format](https://brainflow.readthedocs.io/en/stable/DataFormatDesc.html) | Developer's formal technical documentation | Units of Measure, BrainFlow Presets, Generic Format Description; timestamp precision is not synchronization accuracy |
| (BrainFlow, verified 2026, Supported Boards) | BrainFlow. Supported Boards | Official stable online device documentation | [Device documentation](https://brainflow.readthedocs.io/en/stable/SupportedBoards.html) | Developer's formal technical documentation | BrainFlow Dummy Boards, Cyton Daisy, and other sections; device compatibility changes with platform and version |
| (BrainFlow, verified 2026, Code Samples) | BrainFlow. Code Samples | Official stable online examples | [Examples](https://brainflow.readthedocs.io/en/stable/Examples.html) | Developer code examples | Typescript EEG Metrics and other examples; calling method is not equivalent to model validity |
| (BrainFlow, verified 2026, BrainFlow Dev) | BrainFlow. BrainFlow Dev | Official stable development documentation | [Development documentation](https://brainflow.readthedocs.io/en/stable/BrainFlowDev.html) | Developer's formal technical documentation | CI and tests, Instructions to add new boards; does not prove all real-hardware tests passed |
| (BrainFlow, 5.23.0, Releases) | BrainFlow. 5.23.0 release | GitHub Releases; visible release record with short commit `7994b54` | [Release record](https://github.com/brainflow-dev/brainflow/releases) | Official version release record | 5.23.0 documentation and release information; differs from the PyPI visible version this round |
| (Viriyopase & Narajeenron, 2025, JMIR Med Educ) | Viriyopase A, Narajeenron K. 2025. Correlation Between Electroencephalogram Brain-to-Brain Synchronization and Team Strategies and Tools to Enhance Performance and Patient Safety Scores During Online Hexad Virtual Simulation-Based Interprofessional Education: Cross-Sectional Correlational Study | JMIR Medical Education, 11, e69725; 2025-10-20 | [DOI](https://doi.org/10.2196/69725); [Full text](https://mededu.jmir.org/2025/1/e69725/) | Peer-reviewed original human study; verified abstract and relevant Methods, Results, Discussion sections | Actual use of BrainFlow 4.9.0, acquisition configuration, and complete-recording status; not a software performance benchmark, not all appendices verified |
| (BrainFlow, 5.23.0, Android Demo) | BrainFlow. BrainFlowAndroidTest, README | GitHub; records 2026-09-26 real-device test; contains BrainFlow 5.23.0, commit `7994b54b4ee23898456d96446dc7e51ebfa18840` | [Project README](https://github.com/brainflow-dev/BrainFlowAndroidTest/blob/master/README.md) | Developer demonstration and self-reported run verification | Current state, App data flow; specified phone and headset, not an independent performance test |
