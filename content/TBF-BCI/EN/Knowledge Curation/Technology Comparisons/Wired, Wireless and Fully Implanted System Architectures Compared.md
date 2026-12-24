---
publish: true
type: technical_comparison
title: "Wired, Wireless and Fully Implanted System Architectures Compared"
description: "Organizes a technical comparison of BCI system architectures around connection modes, implantation extent, data and power paths, real-time performance, packaging, maintenance, and failure boundaries; currently a structural review draft awaiting supporting foundation knowledge and evidence."
aliases: []
review_status: draft
agent: GPT-6.2
---

# Wired, Wireless and Fully Implanted System Architectures Compared

> **Comparison objective:** On the basis of a clear specification of system composition, interface locations, data transmission, power supply, and actual usage conditions, to understand the architectural differences, engineering costs, and validation boundaries of wired, wireless, and fully implantable brain–computer interface systems.
>
> [!warning] Draft status
> This draft is organized according to D-17 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_ and the technical comparison template. Actual Foundation node text, human review records, and original scientific evidence have not yet been obtained. The architectural description dimensions, engineering metrics, and verification plan below are candidate editorial designs; they do not represent validated system performance, safety, or technology-selection conclusions.

## Comparison Scope and Objects

### Compared Objects and Classification Levels

This note focuses on the complete system architecture of brain–computer interfaces (Brain–Computer Interface, BCI), taking data, power supply, device connectivity, and implantation extent as the main organizing dimensions.

| Candidate object | Architectural features proposed for verification | Classification boundary |
| --- | --- | --- |
| Wired system (Wired System) | Physical connections actually used between devices, what is transmitted, and where connections are located | Must specify which specific connection segment uses a wired mode |
| Wireless system (Wireless System) | Location of the wireless link, transmission targets, communication configuration, and external devices | Wireless communication does not directly determine the system's implantation extent |
| Fully implantable system (Fully Implantable System) | Scope of implanted components, skin boundary, external ancillary equipment, and data and power paths | Must verify how the original study actually defines "fully implanted" |
| Hybrid architecture (as needed) | Connection, processing, and power supply modes used by different parts of the system | Do not force-classify an entire system by a single connectivity feature |

Wired and wireless mainly describe connection and communication modes; fully implantable mainly describes the deployment extent of system components. A formal draft should adopt multiple mutually distinct descriptive dimensions, rather than presuppose that the three names constitute a mutually exclusive and exhaustive scientific taxonomy.

In particular, it is necessary to distinguish the anatomical location of the neural recording interface, the signal transmission path, the extent of implanted components, and dependence on external devices. A system must not be automatically deemed "fully implanted" because it is "wireless", nor may it be inferred that a study using fully implanted components has no external equipment or maintenance requirements.

### System Boundaries and How to Record the Architecture

For each named implementation, the actual configuration is proposed to be recorded according to the following components; whether a given component exists and where it is located is to be determined by the source.

| Component or function | System boundary to be specified |
| --- | --- |
| Neural interface and recording device | Actual recording location, connection structure, and recording target |
| Analog signal chain and digitization | Amplification, reference, conversion, and the device in which they reside |
| Data processing and decoding | Actual operating location, processing steps, and inputs and outputs |
| Communication and control link | Transmission direction, content, interface, and corresponding devices |
| Power supply and energy storage | Internal and external power supply components, energy path, and operating cycle |
| Packaging and connections | Implantation extent, packaging boundary, and connection interfaces |
| Output and feedback | Actual actuation devices, feedback path, and user interaction |
| External support and maintenance | Configuration terminals, charging or power facilities, and maintenance responsibilities |

### Boundaries with Adjacent Curation Topics

- D-01: Anatomical locations and system costs of different invasive pathways.
- D-04: Intracortical, cortical-surface, and endovascular recording devices.
- D-08: Control timing, no-control states, and responses.
- D-15, D-16: Control authority and feedback modes.
- R-15: Closed-loop brain–machine environment and real-time system integration.
- R-34, P-03, P-08: Engineering validation, long-term failure, and safety issues.
- P-10: Barriers to real-world home deployment.

This note does not duplicate maintenance of specific electrode structures, communication protocol tutorials, implant device design details, or regulatory requirements; it centers on a conditional comparison of complete system architectures.

## Comparison Conditions and Evaluation Criteria

### Common Tasks and Engineering Constraints

| Comparison dimension | Conditions to be recorded in the formal text |
| --- | --- |
| Usage goal | Task type, recording requirements, interaction mode, and usage environment |
| Component configuration | Specific model, hardware and software versions, internal and external locations |
| Data path | Raw data, features, events, commands, or other actual transmission objects |
| Transmission capability | Actual effective channels, data volume, throughput, loss, and measurement conditions |
| Real-time performance | Timing boundaries of data acquisition, processing, communication, output, and feedback |
| Power supply | Power measurement scope, operating mode, power supply method, and operating cycle |
| Packaging | Packaging object, validation method, test conditions, and observation period |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] | Interruptions, failures, recovery, continuous operation, and definitions of failure |
| Usage burden | Configuration, connection, charging, cleaning, maintenance, and personnel support |
| Safety and governance | Actual safety validation, information protection, risk management, and scope of application |

Formal comparisons should state whether the measurement boundary is at the device, component, or complete-system level. For materials from different tasks, operating modes, and device versions, direct differences are compiled only when conditions are comparable.

### Data Transmission and Real-Time Performance

| Candidate metric | Definition that must be verified |
| --- | --- |
| Data generation rate | Sampling configuration, number of channels, quantization, and actual data organization |
| Link throughput | Nominal rate or actual effective payload, direction, and test environment |
| Data integrity | Packet loss, missing data, duplication, errors, and statistical denominator |
| Time synchronization | Time reference, timestamps, drift, and actual measurement method |
| End-to-end latency | Start point, end point, buffering, processing, communication, and output scope |
| Latency variability | Statistical method, observation period, and operating load |
| Interruption recovery | Failure conditions, reconnection or recovery time, and output state |

A nominal wireless link rate must not be substituted for actual usable data throughput, nor a standalone communication delay for end-to-end response. If a system transmits only processed results rather than complete raw recordings, this architectural condition should be made explicit in the actual evidence.

### Energy- and Heat-Related Evaluation

A formal draft proposes to verify separately component power consumption, whole-device power consumption, operating modes, power supply or charging processes, actual operating duration, and temperature evaluation conditions.

For materials such as battery capacity, operating time, and energy efficiency, the actual load, duty cycle, and test boundaries should be recorded. Nominal parameters of different components or different operating conditions must not be directly combined into a battery-life result for the complete system.

Where thermal safety of implanted systems is involved, only tests and risk assessments explicitly supported by the sources are compiled; no temperature, power, or charging safety thresholds for human use are set independently.

## Core Technical Comparison

The following matrix is intended to examine the engineering questions required for a formal comparison; at present, no original evidence supporting actual attributes and results has been obtained for any cell.

| Comparison dimension | Wired system: awaiting verification | Wireless system: awaiting verification | Fully implantable system: awaiting verification | Comparison conditions and limitations |
| --- | --- | --- | --- | --- |
| Physical boundary | Connection locations, cables, and interfaces | Wireless nodes and connection boundaries | Actual implanted components and external devices | Describe according to the real configuration |
| Data path | Content transmitted over wired links | Wireless transmission content and protocols | Internal–external data exchange and processing | Specify raw data or processed results |
| Processing location | Device in which each step resides | Local or external processing conditions | Internal and external processing responsibilities | Do not presuppose a fixed division of labor |
| Power supply | Power paths and components | Actual energy configuration | Internal power supply, energy storage, and external dependence | Correspond to the actual operating mode |
| Real-time performance | Transmission and end-to-end results | Link and processing timing | Complete-system response and feedback | Harmonize timing definitions or state them explicitly |
| Packaging and connections | Interface protection and maintenance | Device configuration and interface protection | Implant packaging, connections, and validation | Specify the test object and period |
| Continuous operation | Data and connection stability | Communication stability and recovery | Operation of implanted components and the complete system | Record interruptions and endpoints of failure |
| Use and maintenance | Cables, connections, and actual operation | Configuration, pairing, and power supply operations | External support, maintenance, and necessary interventions | Based on actual use studies |
| Safety and data governance | Actual risks and control measures | Communication and device risks | Implantation, power supply, communication, and other risks | Do not treat the existence of a design as proof of effectiveness |

### Data Pathways and Processing Locations

A formal version proposes to start from actual neural recordings and verify, item by item, the locations of signal digitization, data packaging, transmission, processing, decoding, and output control.

For named systems, the information transmitted over each link segment, the actual communication direction, sampling and transmission configuration, and whether processing occurs in implanted components, wearable devices, or external computing devices should be retained.

If a study uses feature extraction, event detection, compression, or other data processing to alter the transmitted content, the corresponding methods and evidence should be specified. Signal loss, transmission efficiency, or system power-consumption improvement must not be inferred from the name of a method.

### Communication, Synchronization, and Failure Recovery

This section proposes to verify the actual communication mode, effective transmission distance, test environment, link stability, time synchronization, and interruption handling.

For communication interruptions, the failure definition actually used in the study, data status, control output status, and recovery process should be recorded. How the system handles missing data, duplication, delay, or disconnection is described only when supported by the original study.

Where wireless environments are involved, the test scope, interference conditions, device configuration, and actual validation protocol must be specified. Communication results obtained in a specific experimental environment must not be used to infer reliability in arbitrary home or mobile environments.

### Power Supply, Thermal Management, and Operating Time

A formal draft proposes to organize materials by power supply path, component power consumption, actual duty cycle, and heat-related validation. If a system has mechanisms for charging, external power supply, or operating-mode switching, the corresponding devices, actual tests, and usage restrictions should be recorded.

It is necessary to distinguish continuous operation, intermittent operation, and other modes reported in the study. The relationship between power consumption and operating time is compiled only within the same study or under clearly comparable conditions.

### Packaging, Physical Interfaces, and Long-Term Reliability

A formal version should record the packaging coverage, actual connection structures, environmental testing, long-term validation, and the failure classification adopted in the study.

Accelerated engineering tests, actual post-implantation follow-up, and daily-use records are distinct evidence objects, and each should retain its own conditions. Without support from the sources, engineering test duration must not be converted into a human implantation service life.

When a component malfunctions, its scope of impact should be explained on the basis of the specific study. A change in recording quality alone cannot establish packaging failure, nor can the passing of tests by a single component establish the long-term reliability of the complete system.

### External Support, Use, and Maintenance

A system description should record not only the implanted part but also external devices, the configuration workflow, pairing, power supply, maintenance, personnel support, and actual usage conditions.

Where a study describes a system as portable, independently usable, or home-deployed, the operational definition of these terms in the original study should be checked, as well as whether participants require support from researchers, caregivers, or specific equipment.

### Data Security and System Updates

A formal version proposes to verify the actual system's data flows, access permissions, storage locations, communication protection, and software update process (if reported by the source). The existence of security features and independent safety validation should be presented separately.

The fact that a device has a certain communication method must not be treated as already satisfying privacy, security, or regulatory requirements. The applicability of specific regulations and standards is left to the corresponding foundation nodes and source verification.

## Key Studies and Evidence Differences

| Evidence type | Content to be extracted | Conclusion boundary |
| --- | --- | --- |
| System architecture and technical documentation | Components, versions, interfaces, data and power paths | Does not automatically represent functional and safety validation |
| Engineering bench testing | Configuration, load, transmission, power consumption, latency, and environmental conditions | Limited to the test scope |
| System comparison under the same task | Common task, device differences, evaluation, and statistics | Not generalizable to the entire architecture category |
| Actual implantation and long-term observation | Population, components, follow-up, failures, and adverse events | Do not extrapolate service life from short-term results |
| Real-world use studies | Deployment environment, personnel support, maintenance, and functional outcomes | Limited to actual deployment conditions |
| Safety and risk validation | Specific risks, test protocols, anomalies, and recovery results | Does not mean all risks have been ruled out |

### Extraction of Study Results and Comparability

When compiling each named system, the system version, component configuration, actual interface locations, transmitted content, processing and power paths, test conditions, operating state, evaluation metrics, actual results, failure records, and limitations should be retained.

If a study simultaneously changes communication mode, recording device, data processing, and power configuration, it should be recorded as a complete-system difference. Only where the source includes appropriate controls may the role of an individual component be summarized.

It is proposed to check whether a direct comparison of wired and wireless configurations of the same system exists, and whether actual long-term validation is available; if direct evidence is lacking, independent study results are presented separately only.

Actual studies and system materials have not yet been obtained, so the scope of direct comparisons, engineering performance, or long-term reliability results cannot be confirmed.

## Technical Trade-offs and Application Scenarios

A formal draft proposes to compile architecture trade-offs explicitly supported by existing evidence according to actual scenarios such as controlled experiments, mobile interaction, long-term implantation studies, and home use.

Each scenario is verified separately for required recording capability, data links, response time, device dependence, maintenance, usage environment, and safety requirements. Overall system superiority must not be derived from the absence of external cables, the extent of implantation, or a single power-consumption metric.

For system improvements, it should be made clear whether the evidence supports the performance of a specific component, the performance of the complete system, user burden, or actual functional outcomes; conclusions at different levels must not be conflated.

This round makes no recommendations for communication solutions, power-supply designs, packaging approaches, or implantation architectures, and provides no overall ranking of wired, wireless, and fully implantable systems.

## Conditional Conclusions and Evidence Gaps

This round has clarified the distinct classification levels of connection mode and implantation extent, and established a comparison framework for data paths, power supply, real-time performance, packaging, continuous operation, and actual maintenance.

A formal draft needs to obtain reviewed signal-chain, implant-packaging, real-time integration, safety and reliability, and named-system nodes, and to verify actual architecture descriptions, engineering tests, and long-term use evidence.

At present it is not yet possible to judge the actual throughput, power consumption, response, long-term reliability, or maintenance burden of different architectures. That evidence was not obtained in this round does not mean the related research does not exist.

## Foundation Nodes and In-Depth Reading

Candidate foundation dependencies designated by Master Blueprint D-17:

- F/H04: Signal chain and implant packaging.
- F/M11: Real-time integration and safety.
- F/Y01: Representative invasive and endovascular systems.
- F/Q05: Safety and reliability.

Related navigation topics are N/SX, N/T06, and N/E03; related curation notes include D-01, D-04, R-15, R-34, R-36, P-03, P-08, and P-10.

A formal version should further verify actually existing signal transmission, power supply, packaging, synchronization, system safety, and named-system nodes. The candidate dependencies above have not been verified against actual files or review status, and no formal Obsidian wikilinks are established.

## References

This round did not obtain scientific materials or technical documentation supporting system architecture, communication performance, power consumption, packaging, long-term reliability, or safety, so no table of scientific references is provided for now.

The editorial scope is based on D-17 of the _BCI Knowledge Base Content Construction Master Blueprint v1.0_; the organization and evidence constraints are based on the _Three-Stage Knowledge Organization Principles v1.0_, the _BCI Technical Comparison Template v0.1_, and the _BCI Knowledge Curation Construction Agent Prompt v1.0_. These project documents do not constitute scientific evidence of engineering performance or safety.
