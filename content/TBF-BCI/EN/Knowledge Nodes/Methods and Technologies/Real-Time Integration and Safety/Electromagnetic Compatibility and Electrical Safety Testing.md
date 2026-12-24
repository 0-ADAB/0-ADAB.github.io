---
publish: true
type: method
title: Electromagnetic Compatibility and Electrical Safety Testing
description: For neural recording, stimulation, and closed-loop brain–computer interface systems, this method carries out electromagnetic emissions, immunity, electrical protection, basic performance, and system-level safety verification based on intended use and risk management, while maintaining standard versions and test evidence.
aliases:
- Electromagnetic compatibility
- EMC testing
- Electrical safety testing
- Medical electrical equipment safety
- EMC and electrical safety
review_status: needs_review
agent: GPT-6.2
---

# Electromagnetic Compatibility and Electrical Safety Testing

> **In a sentence:** Electromagnetic compatibility and electrical safety testing evaluates the electromagnetic emissions, immunity, electrical protection, and risk-relevant functions of medical electrical equipment and systems to verify whether applicable basic safety and essential performance requirements are met in the intended environment of use and under specified fault conditions (IEC, 60601-1 Ed.3.2; IEC, 60601-1-2 Ed.4.1; ISO, 14971:2019).

## Quick Understanding

A brain–computer interface (BCI) may simultaneously include weak neural-signal acquisition, electrodes in contact with the human body, stimulation output, digital decoding, wireless communication, a computer, and external actuators. Electromagnetic interference may not only reduce the EEG signal-to-noise ratio, but also alter decoding states, create false feedback, or affect actual output. Testing therefore cannot merely check whether the device powers on, whether waveforms look clean, or whether the wireless link connects.

Electromagnetic compatibility (EMC) covers two directions: the electromagnetic disturbances a device produces externally, and the device's ability to maintain required safety and function when subjected to external electromagnetic disturbances. Electrical safety covers hazards related to electric shock, insulation, leakage current, protective measures, energy, and heat. The two are related, but passing EMC does not mean passing all electrical safety tests, and vice versa.

**Logic chain of testing: intended use and environment → hazards and risks → basic safety and essential performance → applicable standards and test configurations → observable acceptance criteria → actual evidence and residual risk.**

This node is a framework for knowledge and test design, not a certification report, actual device test results, or guidance for performing high-voltage, leakage-current, or electromagnetic immunity tests while connected to a human.

## Method Objectives and Applicability

This node addresses engineering verification of neural recording devices, neural stimulation devices, and complete BCI systems, covering external medical electrical equipment, active implantable devices, charging/telemetry components, auxiliary computing platforms, and actuation devices. Product uses, methods of connection to the human body, jurisdictions, and standards systems may differ; one cannot automatically determine all applicable clauses from the label "BCI."

| Object | Main verification content | Evidence it cannot replace |
| --- | --- | --- |
| Neural recording device | Input protection, isolation, signal quality, immunity, and fault behavior | Clinical diagnosis or BCI effectiveness |
| Stimulation device | Electrical protection, actual output, abnormal-output protection, and immunity | Long-term tissue safety, clinical stimulation prescription |
| External system | System combinations of power, computing, communication, charging, and accessories | Verification that every combination has passed |
| Active implantable device | Applicable implant standards, telemetry, environmental exposure, and long-term safety | A single general IEC 60601-1 report is sufficient to cover it |
| Complete closed-loop system | Risk-relevant behavior of recording–decoding–output–feedback | Passing of individual components proves system compliance |

Prerequisites for applicability: the product configuration, intended patients and users, environment, connections to other devices, energy sources, body contact sites, functions, and risk boundaries must be clearly defined. This node does not provide universal leakage-current limits, dielectric withstand test settings, test electromagnetic field strengths, human stimulation safety values, or wiring procedures for test instruments. Specific tests must be conducted by a laboratory with the appropriate capabilities, under nonhuman test conditions, using applicable formal standards and an approved test plan.

## Basic Principles

### 1. Basic Safety, Essential Performance, and Ordinary Performance

The core of IEC 60601-1 is the basic safety and essential performance of medical electrical equipment. The former concerns unacceptable risk directly caused by physical hazards; the latter concerns whether loss or degradation of clinical function to a specified extent creates unacceptable risk. Essential performance is not the collection of every advertised product advantage, nor every performance metric of every software module (IEC, 60601-1 Ed.3.2).

For example, when brain signals are used to control equipment with a real-time mechanical load, certain data anomalies may cause unintended movement; erroneous state recognition in a stimulation BCI may produce unintended therapeutic output. Whether a function constitutes essential performance, how much degradation is permissible, and what state should be maintained after a disturbance must be determined through intended use and risk analysis. None of "no change," "maintain output," or "stop output" can be prescribed unconditionally as passing behavior for all systems.

| Example function | Possible risk-relevant change | Requires independent justification |
| --- | --- | --- |
| EEG recording | Waveform distortion, loss, saturation, spurious events | Whether the change could lead to harmful judgment or control |
| Intention decoding | Misclassification, stale data, abnormal state | Whether it produces dangerous commands or loss of a necessary function |
| Stimulation output | Unintended output, loss of output, persistent abnormality | Hazards and risk control related to the specific therapeutic use |
| Wireless connection | Latency, disconnection, duplication, or out-of-order delivery | Whether the local system can still maintain required safety functions |
| Display and alarms | No notification, incorrect status, or inconsistent recovery | Whether the user can correctly identify the system state |

IEC 60601-1-2 explicitly incorporates basic safety and essential performance under electromagnetic disturbances and the device's electromagnetic emissions into the same collateral-standard framework, and determines immunity test conditions according to the intended environment, port types, and related factors (IEC, 60601-1-2 Ed.4.1).

### 2. Physical Framework for Electromagnetic Compatibility: Source–Path–Victim

Interference analysis can be divided into three parts:

- Interference sources: power switching, motors, radiofrequency equipment, static electricity, other medical devices, and neural stimulation circuits.
- Coupling paths: power cords, signal cables, body-contact and electrode leads, parasitic capacitance, mutual inductance, radiation, and shared impedance.
- Victims: neural recording front ends, clocks, ADCs, computing systems, communication, and stimulation or mechanical outputs.

External devices may be interference sources, and circuits within a BCI may likewise interfere with one another. IEC type testing and evaluation of internal system self-interference cannot substitute for each other: a complete device may meet specified external emission requirements while internal stimulation and acquisition still experience severe crosstalk.

For approximately linear small-signal coupling, one can write

$$
Y(f)=S(f)+H(f)X(f)+N(f).
$$

$S$ is the neural signal spectrum, $X$ is an observation of the interference source, $H$ is a transfer relationship dependent on the path and dimensions, and $N$ is other noise. Real systems may exhibit nonlinear rectification, mixing, saturation, and data-processing errors that cannot be fully explained by a fixed linear model. This equation is for conceptual analysis, not a standard test method.

A simplified current relationship for capacitive coupling is

$$
i_C(t)=C_p\frac{dv(t)}{dt}.
$$

$C_p$ is parasitic capacitance (F), $dv/dt$ is the rate of change of voltage (V/s), and $i_C$ is in A. Inductive coupling can be expressed through the induced electromotive force $\mathcal E=-d\Phi/dt$, where $\Phi$ is the magnetic flux through the loop (Wb). Voltage interference caused by shared impedance can be written as $\Delta V=ZI$. These are basic physical circuit relationships that explain how interference can occur even without a direct wire connection; they must not be used to arbitrarily modify human-body grounding, remove isolation, or design unverified protective circuits.

### 3. Common-Mode and Differential-Mode Interference

The two inputs of a differential recording front end are $v_+,v_-$. Differential-mode and common-mode signals are defined as:

$$
v_d=v_+-v_-,\qquad v_{\rm cm}=\frac{v_++v_-}{2}.
$$

Under linear, nonsaturated conditions, the output is approximately

$$
v_o=A_dv_d+A_{\rm cm}v_{\rm cm}.
$$

The common-mode rejection ratio is

$$
CMRR_{\rm dB}=20\log_{10}|A_d/A_{\rm cm}|.
$$

Actual common-mode rejection depends on frequency, electrode-impedance mismatch, the reference, cables, and the front-end operating range. The data-sheet CMRR of an amplifier alone is not the immunity of the entire recording system in use, nor does it guarantee patient electrical safety. Beyond the operating range, distortion or saturation occurs, and digital re-referencing cannot recover information that has been lost.

For BCIs, analog common-mode coupling, residual differential-mode signals, sampling aliasing, and feature contamination need to be evaluated separately. Full reference and grounding theory is found in "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Neural Recording Reference and Grounding Strategies|Neural Recording Reference and Grounding Strategies]]"; here, the recording bias terminal is not conflated with protective earth.

### 4. Electromagnetic Emissions and Immunity

Emissions testing focuses on conducted or radiated disturbances generated by the device. Immunity testing focuses on the device's safety and risk-relevant performance when subjected to specified electromagnetic disturbances. Emission limits, immunity test levels, frequency bands, ports, and detection conditions are not the same type of quantity.

| Category | Phenomenon of interest | BCI functions that may be affected |
| --- | --- | --- |
| Conducted emissions | Disturbances propagating along power and applicable ports | Mutual interference with other devices |
| Radiated emissions | Disturbances emitted into space by the device and cables | Nearby neural recording or communication devices |
| Electrostatic discharge (ESD) | Electrostatic events from operators or nearby objects | Reset, lockup, data or output anomalies |
| Radiated radiofrequency immunity | External electromagnetic fields coupled to the device or cables | Waveform rectification, erroneous features, communication |
| Conducted radiofrequency immunity | Radiofrequency coupled through applicable ports | Input signals, synchronization, and power-supply anomalies |
| Electrical fast transients, surges | Transient electromagnetic disturbances and power-supply-related events | Device state and protection, unintended output |
| Power frequency and nearby magnetic fields | Low-frequency magnetic fields and nearby magnetic equipment | Weak potentials, sensing, and other risk-relevant functions |
| Voltage dips and short interruptions | Changes in power availability | Operating state, data integrity, and recovery |

This table explains common test phenomena; specific test items must be selected according to applicable ports, power-supply architecture, device, and formal clauses. Not every item necessarily applies to every device, and the table is not a complete test list. In 2025, IEC 61000-4-2 published a new edition of the basic ESD test standard; however, a particular medical or collateral standard may use a dated normative reference to an older edition. An updated basic standard must not be substituted directly for the established medical-device test version (IEC, 61000-4-2:2025).

### 5. Electrical Protection and Insulation

Electrical safety of medical electrical equipment requires analysis of device structure, external connections, human contact, and energy paths. Insulation does not rely solely on a particular isolation chip; the combination of power supply, data interfaces, PCB, connectors, cables, enclosure, and accessories can all affect protection.

Common concepts in the IEC 60601 system:

| Term | Meaning and boundaries |
| --- | --- |
| MOP | Means of protection |
| MOOP | Means of operator protection |
| MOPP | Means of patient protection |
| Applied part | The part related to patient contact as determined by the product's intended use and the definitions in the standard |
| B / BF / CF | Classifications related to protection against electric shock for applied parts, determined from formal definitions and intended use |
| Class I / Class II | Classifications of medical electrical equipment by protection against electric shock; different from B/BF/CF |

Whether a particular means of protection or applied-part classification applies must be determined from the formal standard, intended use, and device structure; a grade cannot be inferred merely from the literal label of an electrode contacting the body or an intracranial implant. Battery operation does not automatically mean there are no leakage, isolation, or external-connection risks; charging, USB, computers, networks, and other accessories may all change the electrical system configuration.

Common verification items include applicable protective-earth continuity, dielectric strength, leakage current/patient auxiliary current, insulation distances, temperature rise, and abnormal conditions. The definitions, conditions, and limits of each item differ. Leakage testing is not simply measuring a resistor, nor is it synonymous with the actual output current of neural stimulation. Specific values for patient leakage current, touch current, protective-earth resistance, withstand voltage, and creepage/clearance must be determined from formal clauses, applied-part type, normal and single-fault conditions, and the measurement network. The complete standard texts were not obtained for this review, so these values are neither transcribed nor guessed.

### 6. Normal Conditions, Single-Fault Conditions, and System Combinations

Normal conditions and single-fault conditions are important conditions in safety evaluation. Single-fault evaluation considers the fault situations specified by applicable standards and risk-control analysis; it does not mean arbitrarily defeating a protection under actual patient-connected conditions.

For a complete BCI, external devices, connections, and accessory configurations should be documented. For example, the same acquisition unit may have different current paths when powered independently versus when connected to a charger, computer, or other medical device. A component report supports only its explicit configuration and conditions; the safety and essential performance of the entire medical electrical system still need evaluation. The official explanation of IEC 60601-1 also emphasizes that the general standard alone cannot be used when a particular standard exists (IEC, 60601-1 Ed.3.2).

### 7. Wireless Coexistence and the MR Environment

Wireless coexistence concerns whether multiple wireless systems in the same radiofrequency environment can maintain required functions. It is not equivalent to conventional EMC radiofrequency immunity: a device may have no hardware failure yet lose critical functions because of channel contention, communication latency, or packet loss. FDA's wireless medical devices page lists AAMI TIR69 and ANSI C63.27 as documents related to coexistence risk management and testing (FDA, Wireless Medical Devices; ANSI, C63.27-2021).

The magnetic resonance (MR) environment presents specific risks from static magnetic fields, time-varying gradients, radiofrequency energy, and so on. Active implants and long leads may involve magnetic force, heating, induction, malfunction, and image artifacts; ordinary EMC compliance does not establish MR safety or MR Conditional status. Independent evidence and appropriate labeling must be obtained for the specific device configuration and conditions (FDA, 2023, MR Safety).

## Implementation Workflow and Key Parameters

### 1. Standards System and Applicability Determination

The following are official catalogue entries or recognition records verified as of 2026-12-08. A standard number, edition, and scope do not mean that a particular product already complies with the standard; most complete texts require authorized access. This article synthesizes only verifiable scopes, official descriptions, and recognition records, and does not invent clauses.

| Standard or document | Verified version | Applicability notes |
| --- | --- | --- |
| IEC 60601-1 | 2005+A1:2012+A2:2020, Ed.3.2 | General requirements for basic safety and essential performance of medical electrical equipment; must be used together with particular standards where they exist |
| IEC 60601-1-2 | 2014+A1:2020, Ed.4.1 | Electromagnetic disturbances, emissions, and immunity of medical electrical equipment/systems |
| IEC 80601-2-26 | 2019+A1:2024, consolidated 2024-03 | Particular requirements for basic safety and essential performance of electroencephalographs; not a unified particular standard for all BCIs |
| ISO 14708-1 | 2014 | General safety and manufacturer's information for active implantable medical devices |
| ISO 14708-3 | 2017 | Particular requirements for applicable active implantable neurostimulators |
| ISO 14971 | 2019 | Risk management process for medical devices |
| IEC 62304 | 2006+A1:2015 | Medical device software lifecycle processes |
| IEC 60601-1-10 | 2007+A1:2013+A2:2020 | Development of physiologic closed-loop controllers; scope determined by factors such as whether physiological variables are automatically controlled |
| ANSI C63.27 | 2021 | Wireless coexistence evaluation; cannot replace medical EMC or risk management |

Sources: (IEC, 60601-1 Ed.3.2; IEC, 60601-1-2 Ed.4.1; IEC, 80601-2-26:2019+A1:2024; ISO, 14708-1:2014; ISO, 14708-3:2017; ISO, 14971:2019; IEC, 62304:2006+A1:2015; IEC, 60601-1-10; ANSI, C63.27-2021).

**Distinction between active implants and external systems.** The official scope of ISO 14708-3 refers to active implantable medical devices used for electrical stimulation of the central or peripheral nervous system. The applicable framework for external neurostimulators and other nonimplantable devices must be confirmed separately. An implantable BCI that only records without stimulating cannot automatically be covered by the neurostimulator particular standard; when a system contains both implanted and external parts, an applicability matrix should be established separately for each part and for system interfaces. FDA's 2021 guidance on implanted BCIs specifically addresses nonclinical and clinical study considerations for implanted BCIs in patients with paralysis or amputation and provides regulatory recommendations for this class of products, not a mandatory test checklist for all laboratory EEG projects (FDA, 2021, Implanted BCI Guidance).

### 2. Chinese Standards and Jurisdictional Differences

| Document | Verified status |
| --- | --- |
| GB 9706.1-2020 | Listed as current in the official catalogue of Chinese national standards; medical electrical equipment — Part 1: General requirements for basic safety and essential performance |
| YY 9706.102-2021 | Mandatory Chinese pharmaceutical industry standard, issued 2021-03-09, implemented 2023-05-01, replacing YY 0505-2012; electromagnetic compatibility requirements and tests for medical electrical equipment |

Sources: (SAMR, GB 9706.1-2020; SAMR, YY 9706.102-2021). These are verified entries for Chinese medical electrical standards and do not imply that all BCIs share the same registration classification, implementation transition periods, or particular standards. Their clause-by-clause differences from the IEC 2020 amendment edition were not compared, and the two are not treated as fully interchangeable.

FDA recognized-standard records include partial recognitions and national differences. Specific examples:

- The official record for IEC 60601-1-2 Ed.4.1 (FDA Recognition No. 19-36) is a partial recognition, with exceptions concerning a certain example of the nursing-home environment classification and an exemption from radiofrequency conducted immunity for certain short signal input/output cables (FDA, Recognition 19-36).
- The record for the IEC 80601-2-26 2024 consolidated edition (Recognition No. 17-23, incorporated 2026-05-25) is likewise a partial recognition, listing exceptions concerning the wording of the electromagnetic transient classification and the immunity-level clause in 202.8.9 (FDA, Recognition 17-23).

The above is a summary of FDA recognition scope, not a transcription of limits in the standard texts. An IEC certificate must not be used to directly presume that FDA accepts all clauses or that Chinese requirements are met. Verification should consider the submission date, product type, target market, and formal regulatory documents.

### 3. Determining Test Scope from Risk Management

It is recommended to start with a risk and requirements matrix rather than working backward toward compliance from a list of instruments. The specific steps are:

1. Define the intended use, users, patients, environment of use, and possible device combinations.
2. Identify hazards, foreseeable sequences of events, hazardous situations, and possible harm.
3. Determine basic safety and essential performance, and document risk controls and acceptance criteria.
4. Determine the applicable standards and versions according to configuration, ports, power supply, applied parts, and implanted/external structures.
5. Define representative and reasonably worst-case test configurations, and establish monitoring plans and nonhuman loads.
6. Have a laboratory with appropriate qualifications and capabilities perform formal testing, preserving raw records, uncertainty, and deviations.
7. Evaluate failures and residual risks, carry out design changes, retesting, and regression verification, and maintain the evidence chain.

The official scope of ISO 14971 is the medical device risk management process; FDA's EMC guidance provides recommendations on electromagnetic compatibility testing and labeling. The steps above are an engineering synthesis for BCIs, not a clause-by-clause restatement of the sole standard process (ISO, 14971:2019; FDA, 2022, EMC Guidance).

### 4. Test Samples and Configuration Matrix

| Dimension | To be specified in the report |
| --- | --- |
| Equipment under test (EUT) | Sample serial number, hardware/firmware/software versions, actual configuration |
| Functional modes | Recording, computing, communication, charging, stimulation/actuation states, and corresponding limitations |
| Accessories and connections | Electrode simulation loads, allowed cables, peripherals, power supply, and communication topology |
| Environment of use | Professional healthcare, home, or special environments and their applicability boundaries |
| Ports | Enclosure, power, signal input/output, patient coupling, and other applicable ports |
| Loads and models | Suitable nonhuman loads, signal sources, actual system interfaces, and simulation conditions |
| Monitoring | Neural recording, clock, state, actual output, communication, and risk-control behavior |
| Versions | Standard editions, recognition status, national differences, and test-method versions |
| Acceptance | Predefined measurable criteria, uncertainty, anomalies, and recovery requirements |

"Worst case" does not mean setting every parameter to its maximum without justification; it means determining, from risk, physical configuration, output, operating modes, and so on, a reasonable combination most likely to expose relevant problems. The worst-case configuration may differ among test items; the report should document why the selected configuration is representative and the basis for coverage of untested combinations.

It is not permitted to perform the EMC immunity, high-voltage, fault-injection, or leakage tests described in this node while patients or volunteers are connected to actual recording or stimulation outputs. Laboratories use validated phantoms, loads, and monitoring systems; cables and measurement devices of the simulated system itself must not introduce unrecognized additional coupling or alter the state of the system under test.

### 5. Physical Quantities Required in Test Reports

| Quantity | Common units | Documentation boundaries |
| --- | --- | --- |
| Electric field strength | V/m | Frequency, modulation, field uniformity, and arrangement are determined by the formal test method |
| Magnetic field strength | A/m | Frequency and spatial conditions; magnetic flux density B is in T and must not be conflated |
| Conducted disturbance voltage | μV or dBμV | Detector, bandwidth, port, and measurement conditions |
| Radiated field strength | μV/m or dBμV/m | Measurement distance, direction, detector, and bandwidth |
| Leakage/auxiliary current | μA or mA | Applicable measurement network, states, and criteria |
| Insulation test voltage | V or kV | Test object, equipment class, and standard clauses; no settings are given here |
| Neural signal quality | μV, μV²/Hz, SNR, valid proportion | Independent signal reference, effective bandwidth, and raw/derived quantities |
| System timing | ms or s | Independent actual events and time reference |

Decibels are relative quantities. The voltage amplitude ratio is $20\log_{10}(V_2/V_1)$; the power ratio is $10\log_{10}(P_2/P_1)$. dBμV is defined as $20\log_{10}(V/(1\ \mu{\rm V}))$; dBμV/m uses $1\ \mu{\rm V/m}$ as its reference. Different units, detection methods, and frequency bands cannot be compared directly. These unit relationships are listed here without providing formal test levels.

## Performance Evaluation and Quality Control

### 1. Before, During, and After Testing

EMC immunity evaluation should not consist only of a power-on check after the disturbance ends. During transients, brief erroneous outputs, loss of critical recordings, or dangerous commands may occur; automatic recovery afterward still does not necessarily satisfy risk-relevant criteria.

| Phase | Points of attention |
| --- | --- |
| Before testing | Baseline functions, actual configuration, instrument calibration, system clock, known inputs and outputs |
| During testing | Real functions, outputs and alarms, data quality, transient anomalies, actual event times |
| After testing | Recovery state, hidden data corruption, configuration changes, persistent failures, and functional regression |

Use independent time information for test equipment and monitoring equipment to distinguish external disturbance events, recording anomalies, control commands, and actual output. If test instrumentation or the monitoring path is affected by interference, evidence uncertainty should be flagged; monitoring failure must not automatically be interpreted as the EUT functioning normally.

### 2. BCI-Specific Framework for Observing Essential Performance

The following are observable indicators suggested by this node, not universal limits specified by IEC. Specific acceptance conditions should be approved in advance based on product risk, clinical use, and applicable standards.

| Risk-relevant function | Measurable observation | Possible evidence of failure |
| --- | --- | --- |
| Neural input integrity | Error for known simulated inputs, proportion of valid samples, saturation, and bad channels | Persistent spurious signals, wrong channels, unmarked distortion |
| Decoding validity | State consistency under known inputs, false triggering, rejection | Interference misidentified as neural commands |
| Output correctness | Commands and actual simulated-load responses, number of abnormal events | Unintended output, inconsistency between output state and logs |
| Real-time performance | End-to-end latency, deadline violations, stale data | Old data driving new commands or output timing out |
| Communication | Packet loss, out-of-order delivery, duplication, disconnection, and recovery | Abnormal output or incorrect state after loss of connection |
| Risk control | Predetermined fault states and indications, recovery, and regression | Inability to enter the specified state or unverified automatic recovery |

For recording systems with synthetic inputs or other independent references, normalized error, signal-to-noise ratio, and event-detection performance can be calculated. If $N_{\rm valid}$ of $N_{\rm expected}$ expected samples meet predefined validity criteria, the valid proportion is

$$
p_{\rm valid}=\frac{N_{\rm valid}}{N_{\rm expected}}.
$$

Counting of lost, invalid, duplicate, and timed-out samples must be specified. One cannot claim that recording over the entire period passed because the remaining waveform looks normal after invalid data have been deleted.

With an independent ground truth for simulated states, the false-trigger rate of an asynchronous BCI can be calculated over the time without control or over a predefined number of events:

$$
R_{\rm false}=\frac{N_{\rm false}}{T_{\rm no\ control}}.
$$

The time unit determines the unit of the result, for example events/min. The definition of a false trigger, counting of repeated triggers, and abnormal recovery conditions should be fixed in advance. For therapeutic or safety-critical output, it is inadvisable to report only average classification accuracy and thereby obscure rare but high-consequence events.

### 3. Acceptance Criteria and Measurement Uncertainty

Before testing, requirements should be linked to observable pass/fail criteria, with the test configuration, applicable clauses, and risk basis stated. For quantitative measurements, uncertainty and decision rules should be determined in accordance with the laboratory's quality system and applicable standards. For example, given a measured value $m$, expanded uncertainty $U$, and upper limit $L$, $m+U\le L$ can serve as an example decision rule under a conservative one-sided guard-band rule; however, this is not a universal rule mandatorily adopted by all standards or laboratories. Different tests may have other decision rules; the rule used and risk allocation must be documented.

For results near limits, uncertainty, measurement conditions, or the selection of the most favorable value by repeated measurement must not be omitted. Qualitative functional criteria also require clear observation records, device states, and reviewable evidence. Changing acceptance criteria after a failure requires a risk basis, change approval, and revalidation; one cannot retrospectively judge the device acceptable because "it still seems to run."

### 4. System-Level Risk and Test Evidence Matrix

Each test record is recommended to include:

| Field | Content |
| --- | --- |
| Requirement ID / Risk ID | Traceable to design inputs and hazardous situations |
| Standards and clauses | Applicable version, clause, jurisdiction, basis for deviations |
| Sample configuration | Hardware, software, accessories, modes, and simulated loads |
| Experimental conditions | Instruments, calibration, test levels, and actual environmental records |
| Acceptance criteria | Predefined, quantitative, or observable |
| Actual results | Raw data, anomalies, failures, and recovery |
| Determination | Pass/fail/not applicable/insufficient evidence, and rationale |
| Changes and retesting | Corrections, affected scope, and regression |
| Review | Independent review, date, records, and unresolved items |

"Not applicable" requires an explanation of the standard scope and product configuration; it cannot be replaced by "not tested." "Insufficient evidence" cannot be counted as a pass. For external laboratory reports, verify whether the report's coverage and sample configuration match the final product. Type testing, R\&D precompliance testing, production testing, and maintenance inspections serve different purposes; type approval of one sample cannot automatically establish that all subsequently modified devices are compliant.

### 5. Fault Correction, Regression, and Evidence Maintenance

When an anomaly is found, priority should be given to locating the interference path, risk-relevant functions, triggering conditions, and the first module to fail. Evaluate design changes in an approved nonclinical environment. After modifying references, filtering, buffering, firmware, enclosures, cables, power, or communication, in addition to retesting the specific problem, evaluate the impact on other safety and functional requirements.

Filtering may reduce interference line spectra while impairing genuine neural features; stronger shielding may alter parasitic coupling, thermal behavior, or wireless performance; software recovery strategies may eliminate crashes while introducing risks such as stale commands. Optimization should focus on risk and essential performance, not merely on improving some noise or communication metric.

IEC 62304 and ISO 14971 provide frameworks for the software lifecycle and risk management, respectively; electrical safety, EMC, and software verification of a specific device still require applicable clauses and independent testing (IEC, 62304:2006+A1:2015; ISO, 14971:2019).

## Relationship to Brain–Computer Interfaces

### 1. Recording BCIs

Weak EEG signals may be affected by external electromagnetic disturbances and common-mode/differential-mode mismatch at the front end. Beyond conventional recording performance, evaluate whether erroneous events, spurious rhythms, and artifacts enter the decoder. Observing reduced noise only after bandpass filtering is insufficient to establish end-to-end reliability. The scope of the particular electroencephalograph standard IEC 80601-2-26 is tied to the product's intended use and cannot automatically cover all neural recording and control applications.

### 2. Bidirectional and Therapeutic BCIs

In bidirectional sensory feedback, aDBS, or brain–spinal cord interfaces, stimulation may affect both recordings and actual physiological states. Internal artifact management and external EMC verification should proceed in parallel; genuine evoked neural responses must not be treated as external EMI, nor should erroneous states caused by external electromagnetic disturbances be treated as physiological feedback.

If a product is a physiological closed-loop system controlling physiological variables, IEC 60601-1-10 and FDA's 2023 guidance on physiologic closed-loop control technology can serve as references for further applicability assessment. That guidance addresses recommendations on design, nonclinical studies, animal studies, and labeling; it does not mean that every research BCI with human-in-the-loop visual feedback automatically falls within the scope of physiologic closed-loop controllers (IEC, 60601-1-10; FDA, 2023, Physiologic Closed-Loop Control).

### 3. Implantation, Telemetry, Charging, and System Combinations

The implant, external transceiver, charger, external control computing, and other accessories together constitute the actual system. An individual implant functioning stably in one environment does not mean that all telemetry/charging configurations, external electromagnetic environments, or MR environments are safe. Evidence on wireless coexistence and MR risk should be maintained separately from ordinary EMC. FDA's guidance on implanted BCIs is an important regulatory reference for nonclinical and clinical study design but cannot replace product-specific applicability review (FDA, 2021, Implanted BCI Guidance).

## Representative Research and Reproducibility Information

### 1. Official IEC 60601-1 / 60601-1-2 Standards

Verified IEC official product catalogue:

- General standard: <https://webstore.iec.ch/en/publication/67497>.
- EMC collateral standard: <https://webstore.iec.ch/en/publication/67554>.

The official abstract of IEC 60601-1-2 explicitly includes guidance on determining immunity conditions according to the environment of use and ports, risk management, and pass/fail criteria. The complete formal texts require authorized access; this node does not reproduce their test-level or limit tables, and does not mark unread clauses as verified.

### 2. FDA Regulatory and Recognition Scope

The official publication page for (FDA, 2022, EMC Guidance) is a June 2022 guidance providing recommendations on EMC testing and labeling of medical devices. Entries 19-36 and 17-23 in the FDA recognition database provide the partial-recognition exceptions verifiable as of this review. FDA's 2021 implanted BCI guidance and 2023 physiologic closed-loop control guidance provide further use-related verification considerations.

This review verified official HTML pages, recognition scope, and some accessible abstracts; it does not claim to have read all PDF texts clause by clause. For a specific product submission, obtain the formal guidance and applicable standards and reconfirm the recognition status at that time.

### 3. Chinese Standards Catalogue

The names and catalogue status of GB 9706.1-2020 and YY 9706.102-2021 were verified on the National Public Service Platform for Standards Information. The implementation date, replacement relationship, and scope of YY 9706.102-2021 were verified. Product-specific Chinese BCI classification, registration transition periods, and relevant particular-standard clauses were not checked.

### 4. Suggested Reproducibility Materials

This node is a synthesis of testing-method knowledge. No actual BCI device or original laboratory test records were obtained, and no qualification, leakage, immunity level, or performance value is reported for any actual device. Materials needed for actual reproducibility should include authorized standard versions, the risk matrix, product configuration, nonhuman load models, test plans, instrument calibration and uncertainty, raw waveforms and logs, decision criteria, test reports, and correction and regression records. In the absence of these materials, this document should not be used as a certification or type-test conclusion.

## Limitations and Failure Conditions

- Applicable standards depend on intended use, jurisdiction, applied parts, external connections, implant status, and actual system configuration.
- Standard catalogues and abstracts cannot replace formal clauses, test levels, test procedures, and limits.
- New editions of IEC basic standards cannot unconditionally replace older editions referenced by medical standards; recognition scope and national differences require independent verification.
- EMC immunity, wireless coexistence, MR safety, tissue electrical stimulation safety, and clinical effectiveness answer different questions.
- Passing of a component, a single mode, or a particular test sample cannot cover all system combinations and future changes.
- Checking only after testing ends, deleting distorted samples, or averaging performance statistically may hide dangerous transients.
- No high-voltage, leakage-current, EMC stress, or fault-injection testing should be conducted with a person connected; protective measures must not be disabled for troubleshooting.

To be supplemented: full texts of applicable formal standards and a clause-by-clause matrix, complete regulatory classification for target devices and jurisdictions, product-specific acceptance criteria, actual laboratory test reports, and uncertainty records. No physical testing has been conducted and no registration/certification determination has been completed. The engineering recommendations in this article are not a substitute for applicable standards.

## Related Nodes

Neural recording reference and grounding strategies; stimulation and recording timing coordination; closed-loop online debugging; cortical surface electrical stimulation; intracortical microstimulation (ICMS); closed-loop deep brain stimulation (aDBS). Actual archive paths and wikilink targets were not verified, so plain text is retained for now.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (IEC, 60601-1 Ed.3.2)|IEC. Medical electrical equipment — Part 1: General requirements for basic safety and essential performance|2005+A1:2012+A2:2020 consolidated edition|<https://webstore.iec.ch/en/publication/67497>|International standard|Official catalogue, scope, and relationship to particular standards; complete clauses not obtained |
| (IEC, 60601-1-2 Ed.4.1)|IEC. Medical electrical equipment — Part 1-2: Electromagnetic disturbances — Requirements and tests|2014+A1:2020 consolidated edition|<https://webstore.iec.ch/en/publication/67554>|International standard|Official catalogue and main changes; environment, ports, risk, and criteria; complete level tables not obtained |
| (IEC, 80601-2-26:2019+A1:2024)|IEC. Particular requirements for the basic safety and essential performance of electroencephalographs|2019+A1:2024|<https://www.iso.org/standard/77773.html>|International particular standard|Official scope and amendments; not applicable to all BCIs |
| (IEC, 61000-4-2:2025)|IEC. Electromagnetic compatibility — Testing and measurement techniques — Electrostatic discharge immunity test|2025|<https://webstore.iec.ch/en/publication/68954>|International basic test standard|Official catalogue and scope; cannot automatically replace the edition normatively referenced by medical standards |
| (ISO, 14708-1:2014)|ISO. Implants for surgery — Active implantable medical devices — Part 1: General requirements for safety, marking and information|2014|<https://www.iso.org/standard/52804.html>|International standard|Official scope; general requirements and type tests for implantable devices |
| (ISO, 14708-3:2017)|ISO. Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators|2017|<https://www.iso.org/standard/60539.html>|International particular standard|Official catalogue; implanted central/peripheral neurostimulation; not all BCIs |
| (ISO, 14971:2019)|ISO. Medical devices — Application of risk management to medical devices|2019|<https://www.iso.org/standard/14971>|International standard|Official scope; risk management, not unified EMC test levels |
| (IEC, 62304:2006+A1:2015)|IEC. Medical device software — Software life cycle processes|2006+A1:2015|<https://webstore.iec.ch/en/publication/22794>|International standard|Official scope; software lifecycle; complete clauses not obtained |
| (IEC, 60601-1-10)|IEC. Requirements for the development of physiologic closed-loop controllers|2007+A1:2013+A2:2020|<https://www.iso.org/standard/44104.html>|International collateral standard|Official scope and amended catalogue; applicability to specific controllers must be determined |
| (FDA, Recognition 19-36)|FDA. Recognized Consensus Standards: IEC 60601-1-2 Ed.4.1|Record verified 2026-12-08|<https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfStandards/detail.cfm?standard__identification_no=41539>|Regulatory recognition database|Official HTML; exceptions to partial recognition and rationale |
| (FDA, Recognition 17-23)|FDA. Recognized Consensus Standards: IEC 80601-2-26 2024 consolidated|Incorporated 2026-05-25, verified 2026-12-08|<https://www.accessdata.fda.gov/SCRIPTs/cdrh/cfdocs/cfstandards/detail.cfm?standard__identification_no=47162>|Regulatory recognition database|Official HTML; scope and exceptions to partial recognition |
| (FDA, 2022, EMC Guidance)|FDA. Electromagnetic Compatibility (EMC) of Medical Devices|2022-06|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/electromagnetic-compatibility-emc-medical-devices>|U.S. regulatory guidance|Official publication page; testing and labeling recommendations; PDF text not checked clause by clause |
| (FDA, 2021, Implanted BCI Guidance)|FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation — Non-clinical Testing and Clinical Considerations|2021-05|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing>|U.S. regulatory guidance|Official publication page; nonclinical and clinical scope for specific implanted BCIs |
| (FDA, 2023, Physiologic Closed-Loop Control)|FDA. Technical Considerations for Medical Devices with Physiologic Closed-Loop Control Technology|2023-09|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/technical-considerations-medical-devices-physiologic-closed-loop-control-technology>|U.S. regulatory guidance|Official publication page; physiological closed-loop design and verification scope |
| (FDA, Wireless Medical Devices)|FDA. Wireless Medical Devices|Online page, verified 2026-12-08|<https://www.fda.gov/medical-devices/digital-health-center-excellence/wireless-medical-devices>|Regulatory technical information|Wireless coexistence, AAMI TIR69, and ANSI C63.27 |
| (ANSI, C63.27-2021)|ANSI. American National Standard for Evaluation of Wireless Coexistence|2021, FDA recognition record|<https://www.accessdata.fda.gov/scrIpts/cdrh/cfdocs/cfStandards/detail.cfm?standard__identification_no=43691>|Wireless coexistence standard|Official FDA scope and record; complete clauses not obtained |
| (FDA, 2023, MR Safety)|FDA. Testing and Labeling Medical Devices for Safety in the Magnetic Resonance (MR) Environment|2023-10|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/testing-and-labeling-medical-devices-safety-magnetic-resonance-mr-environment>|U.S. regulatory guidance|Official publication page; MR safety and labeling scope, not ordinary EMC |
| (SAMR, GB 9706.1-2020)|State Administration for Market Regulation et al. Medical electrical equipment — Part 1: General requirements for basic safety and essential performance|GB 9706.1-2020, catalogue status current|<https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=74E8A9884B75808BF9369E2E25196F53>|Chinese national standard|Official catalogue; name and status not compared clause by clause |
| (SAMR, YY 9706.102-2021)|National Medical Products Administration. Medical electrical equipment — Part 1-2: General requirements for basic safety and essential performance — Collateral standard: Electromagnetic compatibility — Requirements and tests|YY 9706.102-2021; implemented 2023-05-01|<https://std.samr.gov.cn/hb/search/stdHBDetailed?id=BFEAFC933D025285E05397BE0A0A7BFB>|Chinese mandatory pharmaceutical industry standard|Official catalogue HTML; scope, implementation, and replacement relationship; complete limits not obtained |
