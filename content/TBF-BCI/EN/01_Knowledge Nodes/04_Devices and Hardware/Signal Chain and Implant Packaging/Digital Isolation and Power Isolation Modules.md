---
publish: true
aliases:
  - Digital isolator
  - Galvanic isolation module
  - Isolated DC/DC converter
  - Power isolation module
  - 电气隔离模块
title: Digital Isolation and Power Isolation Modules
description: Electrical isolation hardware in neural recording and stimulation devices, covering digital signals across isolation barriers, isolated power supplies, insulation ratings, common-mode transients, medical electrical safety, and system verification.
created: 2026-12-19T06:26:15.225Z
---

# Digital Isolation and Power Isolation Modules

> **One-sentence introduction:** Digital isolation and power isolation modules are hardware that blocks direct conductive paths between two electrical domains while separately conveying digital information or electrical energy; they can serve the recording front end, external control, and power boundaries of brain–computer interfaces to support specific electrical-safety and interference-immunity goals (TI, accessed 2026, ISOW7841; Analog Devices, accessed 2026, ADuM4160; FDA, 2023, IEC 60601-1 Recognition).

## Quick Understanding

EEG, cortical electrophysiology, and other human-connected recording devices may be connected simultaneously to computers, displays, stimulators, and power supplies. If these devices directly share conductive paths, potential differences between devices can create additional current paths, affecting weak-signal measurement or introducing safety risks under fault conditions.

Digital isolators allow logical information to cross an isolation boundary, while isolated power supplies allow energy to cross that boundary. Isolating only the data lines while still sharing an unevaluated power return does not mean the whole system is isolated. An isolation barrier is not an absolutely current-free barrier either: parasitic capacitance can still produce AC coupling. Medical use also requires evaluation based on the intended use, patient connections, and fault states of the complete equipment, not merely the withstand-voltage number of a single chip (TI, accessed 2026, ISOW7841; RECOM, accessed 2026, REM2A-0505S/SMD; FDA, 2023, IEC 60601-1 Recognition).

## Device Definition and Function

| Object | Function and boundary |
| --- | --- |
| Digital isolator | Conveys digital states or encoded information across an isolation barrier by non-directly-conductive coupling. |
| Isolated DC/DC converter | Converts DC power into an output supply with no direct conductive connection to the input side. |
| Isolated AC/DC power supply | Provides isolated energy from AC input; differs from board-level DC/DC in system position and requirements. |
| Integrated signal-and-power isolator | Combines digital channels and isolated power in one package; peripheral circuits still require evaluation. |
| Optocoupler | Uses light emission and detection to convey information, usable for digital or other specific signals. |
| Digital level shifter | Converts logic-voltage domains; if a direct conductive connection exists, it is not an isolator. |
| Differential transceiver | Uses differential signaling; differential transmission itself does not guarantee electrical isolation. |
| Analog isolation amplifier | Conveys analog measurement information, with different error and bandwidth constraints. |
| Shield and protective earth | Serve specific EMC and safety functions; cannot replace a complete isolation barrier. |
| Patient protection in medical equipment | Includes isolation, connections, leakage, faults, and other protective measures; broader in scope than a single device. |

Source: (Analog Devices, accessed 2026, ADuM4160; TI, accessed 2026, ISOW7841; RECOM, accessed 2026, REM2A-0505S/SMD; FDA, 2023, IEC 60601-1 Recognition).

This node focuses on board-level and module-level isolation in recording and control equipment. It does not categorically treat wireless interfaces without direct conductive connection as satisfying medical isolation requirements, nor does it provide human-connected device circuit design, insulation-distance calculation, or wiring procedures. Trans-tissue energy transfer for implantable wireless power belongs to an adjacent knowledge object.

## Physical Structure and Working Principle

### Electrical Domains and Isolation Barriers

Galvanic isolation means that no direct conductive path exists for normal current transfer across a specified boundary. The two sides can have independent supply reference potentials; transfer across the barrier relies on electromagnetic fields, light, or other physical coupling. In real systems, external cables, shields, chassis, measuring instruments, and communication accessories may form other paths, so the isolation boundary must be understood in the context of the complete set of connections.

| Module | Engineering role |
| --- | --- |
| Input-side encoding and driver | Converts logic states into signals suitable for transfer through the isolation medium. |
| Insulation barrier | Provides electrical insulation under specified voltage, environmental, and lifetime conditions. |
| Coupling element | Conveys information via light, capacitance, or magnetic fields. |
| Receiving and decision circuit | Restores the coupled signal to an output logic state. |
| Output-side power | Supplies power to receiving, output, or other circuits; not necessarily provided by the isolation chip itself. |
| Status monitoring and fail-safe logic | Specifies output states at power-up, power-down, or input abnormality in some products. |

Source: (TI, accessed 2026, ISOW7841; Analog Devices, accessed 2026, ADuM4160). The encoding methods, coupling structures, and default outputs of different devices cannot be inferred from the isolation type name.

### Typical Mechanisms of Digital Signal Isolation

| Type | Basic conversion process | Main evaluation issues |
| --- | --- | --- |
| Optocoupler isolation | Input-side electrical signal drives a light emitter; a detector on the other side restores information. | Emission efficiency, temperature, aging, propagation delay, and current-transfer characteristics. |
| Capacitive isolation | Uses electrodes on both sides of an insulating dielectric for varying-field coupling, with encoding and receiving circuits restoring logic information. | Barrier capacitance, transient immunity, encoding, and electromagnetic interference. |
| Magnetic isolation | Uses isolation transformers or on-chip magnetic-coupling structures to convey information in varying magnetic fields. | Coupling, receiver decision, magnetic environment, insulation, and power consumption. |
| Optical fiber transmission | Electrical signals converted via emission and reception, transmitted over a fiber path. | Optical link loss, independent power on both sides, transceiver delay; accessories may have other conductive paths. |

Analog Devices' ADuM4160 is an example of USB digital isolation using on-chip air-core transformer technology, with data-direction detection and output-buffer control. TI's ISOW7841 is an example combining digital isolation and integrated isolated power (Analog Devices, accessed 2026, ADuM4160; TI, accessed 2026, ISOW7841).

A static logic-high level is not transferred directly as DC current through the dielectric of a capacitor or transformer; devices restore digital information through encoding, refresh, or corresponding receiver-state management. How a device handles a static input, one-sided power loss, and fault states should be checked in the specific datasheet; one should not assume all isolators have the same default logic.

### Energy Conversion in Isolated Power Supplies

A typical isolated DC/DC converter includes an input source, a switching conversion stage, an isolation coupling element, secondary rectification and filtering, output regulation, and applicable protection modules. Some products use integrated micro-transformers, others use separate transformers and controllers. Feedback regulation may use an information path across the barrier depending on design, or other regulation methods.

Under ideal-transformer, linear-magnetic-circuit, and lossless approximations, the winding voltage ratio relates to the turns ratio:

$$
\frac{V_2}{V_1}=\frac{N_2}{N_1}
$$

$V_1$ and $V_2$ are the AC induced voltages of the corresponding windings (V), and $N_1$ and $N_2$ are the turn counts. This is not the complete relationship between DC input and output of an isolated DC/DC converter; switching topology, control, rectification, load, and losses all alter conversion behavior. A transformer also does not transfer constant DC directly.

Conversion efficiency is defined by the average electrical power within the same time window:

$$
\eta=\frac{P_{\mathrm{out}}}{P_{\mathrm{in}}},\qquad
P_{\mathrm{loss}}=P_{\mathrm{in}}-P_{\mathrm{out}}
$$

Power is in W. In steady-state operation, loss appears mainly as heat; during transient energy-storage changes, the power difference must also account for changes in stored energy. Efficiency must specify input voltage, output load, temperature, and measurement points. Rated power does not mean that power can be delivered continuously under any input and temperature conditions (TI, accessed 2026, ISOW7841; RECOM, accessed 2026, REM2A-0505S/SMD).

### Isolation Capacitance and Common-Mode Transients

A real isolation barrier usually has some parasitic capacitance across it. For a simplified, fixed-capacitance model:

$$
i_{\mathrm{cm}}=C_{\mathrm{iso}}\frac{d v_{\mathrm{cm}}}{dt}
$$

$C_{\mathrm{iso}}$ is the equivalent cross-barrier capacitance (F), $v_{\mathrm{cm}}$ is the potential difference between the two electrical domains (V), and $i_{\mathrm{cm}}$ is the displacement current described by this model (A). For an ideal sinusoidal voltage, the capacitive current RMS can be written as $2\pi f C_{\mathrm{iso}}V_{\mathrm{rms}}$, where $f$ is in Hz. Leakage in real human systems also includes other resistive, capacitive, and accessory paths; this equation cannot replace standardized patient leakage-current testing.

Common-mode transient immunity (CMTI) describes a digital isolator's ability to maintain correct logic function at a specified rate of cross-barrier potential change, usually expressed in kV/µs. It is neither an amplifier's common-mode rejection ratio (CMRR) nor an allowable rate of potential change applied to a patient. The test polarity, state, and criteria of CMTI must correspond to the product documentation (TI, accessed 2026, ISOW7841; Analog Devices, accessed 2026, ADuM4160).

### Insulation Capability and Safety Ratings

| Rating | Meaning and limitation |
| --- | --- |
| Working isolation voltage | Cross-barrier voltage rating used under specified continuous operating conditions. |
| Withstand isolation voltage | Insulation withstand capability evaluated in a test with specified time and waveform; not a continuous operating voltage. |
| Transient and surge isolation voltage | Description for a specific transient or surge test; not directly convertible to continuous operating conditions. |
| Clearance | Shortest distance through air between two conductive parts. |
| Creepage distance | Shortest distance along the surface of insulating material between two conductive parts. |
| Basic, supplementary, double, or reinforced insulation | Categories of insulation protection, judged with the applicable standard and circuit use. |
| MOOP / MOPP | Concepts of means of operator protection / means of patient protection in medical electrical equipment; not equal to a single withstand-voltage number. |
| Leakage current | Current measured under specified equipment configuration and test conditions; device-level data differ from whole-system patient leakage. |

Source: (TI, accessed 2026, ISOW7841; RECOM, accessed 2026, REM2A-0505S/SMD; FDA, 2023, IEC 60601-1 Recognition). Full standard clauses were not obtained; this node does not transcribe specific insulation-coordination tables or human leakage limits, nor infer compliance with a particular patient-protection category from enclosure dimensions or test voltage.

### Propagation Delay and Digital Timing Integrity

There is a propagation delay between the input event and output event of a digital isolation barrier. Delays may differ for high-to-low and low-to-high directions, so pulse-width distortion, channel-to-channel skew, jitter, and minimum transferable pulse must also be evaluated. Maximum data rate and propagation delay are not reciprocals of each other: pipelined encoding and receiving structures can sustain multiple events while having a fixed propagation delay.

For an event-trigger interface, a fixed propagation delay can create a marker offset, while random variation or asymmetry can alter edge relationships. For shared clocks, SPI, or other interfaces, the receiver's full timing conditions must also be met, not just the single-channel maximum bit rate. Interfaces with bidirectional bus semantics such as USB require dedicated consideration of data direction and protocol function; an ordinary unidirectional digital isolator cannot be assumed to be a USB isolator merely because its data rate is similar (Analog Devices, accessed 2026, ADuM4160; TI, accessed 2026, ISOW7841).

### Isolation and Weak-Signal Quality

Isolation can break some conductive ground loops but cannot guarantee reduction of all neural-recording noise. High-frequency switching, rectification, cross-barrier capacitance, external radiation, and return paths of the isolated power supply can still couple into the analog front end. Even if average supply voltage is normal, its ripple, spectrum, transient load response, and switching mode can affect recording.

Isolation safety and electromagnetic compatibility (EMC) therefore need separate evaluation. After isolation, input-referred noise, system common-mode rejection, whether the recording front end is overloaded, and digital data integrity still require attention. The scope of IEC 60601-1-2:2014+AMD1:2020 concerns basic safety and essential performance of medical electrical equipment and systems under electromagnetic disturbance, and electromagnetic disturbances produced by the equipment (IEC, 2014+AMD1:2020, IEC 60601-1-2).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Check condition |
| --- | --- | --- |
| Number and direction of digital channels | count | Distinguish forward, reverse, and protocol-level bidirectional. |
| Supported logic and protocols | V, protocol version | Check power supply and input/output thresholds on both sides. |
| Data rate | bit/s | Distinguish per-channel signal rate from application net throughput. |
| Propagation delay, skew, and pulse-width distortion | ns, µs | Distinguish typical, maximum, and test temperature. |
| Working, withstand, and surge voltages | V RMS, V peak | Preserve test waveform, duration, and standard basis. |
| CMTI | kV/µs | Indicate minimum or typical value and test state. |
| Isolation capacitance | pF | Indicate measured path and frequency. |
| Creepage and clearance | mm | Distinguish device and installed system distances. |
| Isolated power output capability | V, A, W | Check against input, load, temperature, and derating conditions. |
| Efficiency, ripple, and load response | %, V, time | Indicate measurement bandwidth, load, and operating mode. |
| Leakage, fault, and protection states | A, state | Distinguish device specifications from medical system tests. |
| Insulation lifetime and reliability | time, model, or test | Distinguish lifetime prediction, certification, and measured follow-up. |

Source: (TI, accessed 2026, ISOW7841; Analog Devices, accessed 2026, ADuM4160; RECOM, accessed 2026, REM2A-0505S/SMD).

### Example of Integrated Digital and Power Isolation: TI ISOW7841

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Digital channels | 4, 3 forward / 1 reverse | ISOW7841, non A-Q1 | Manufacturer claim | (TI, accessed 2026, ISOW7841) |
| Maximum data rate | 100 Mbit/s | Official product page | Manufacturer claim | Same as above |
| Propagation delay | 13 ns typical | 5 V supply, product page | Manufacturer claim | Same as above |
| Working isolation voltage | 1000 V RMS | VIOWM field | Manufacturer claim | Same as above |
| Isolation withstand voltage | 5000 V RMS | 1 min per UL 1577 | Manufacturer claim / test rating | Same as above |
| Surge isolation voltage | 10000 V peak | VIOSM field | Manufacturer claim | Same as above |
| Minimum CMTI | 100 kV/µs | Product page minimum | Manufacturer claim | Same as above |
| Isolated power input range | 3–5.5 V | Integrated DC/DC | Manufacturer claim | Same as above |
| Regulated output options | 3.3 V or 5 V | Integrated DC/DC | Manufacturer claim | Same as above |
| Maximum output power | 0.65 W | Depends on specific input/output combination | Manufacturer claim | Same as above |

This table is not a human-system design configuration. The 1000 V RMS working voltage and the 5000 V RMS one-minute withstand voltage are not interchangeable. 0.65 W is the manufacturer's published maximum capability and cannot be applied to all input/output combinations. Device certification stated on the official page also does not mean that a research board or complete equipment using the device obtains medical approval.

### USB Isolation Example: Analog Devices ADuM4160

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Supported USB speeds | 1.5 and 12 Mbit/s | Low-speed and full-speed USB | Manufacturer claim | (Analog Devices, accessed 2026, ADuM4160) |
| Communication | Bidirectional | Direction determined by USB packets | Manufacturer feature | Same as above |
| Isolation withstand voltage | 5000 V RMS, 1 min | UL 1577; corresponding package | Manufacturer claim | Same as above |
| CMTI | greater than 25 kV/µs | Official features table | Manufacturer claim | Same as above |
| VBUS supply | 4.5–5.5 V | Official features table | Manufacturer claim | Same as above |

Although official materials use the phrase USB 2.0 compatible, this model supports only the listed low-speed and full-speed modes; support for the 480 Mbit/s high-speed mode should not be assumed. It is a digital isolation chip, and its signal-isolation function does not imply it can provide complete isolated power to the other side.

### Standalone Isolated Power Example: RECOM REM2A-0505S/SMD

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Input range | 4.5–12 V DC | REM2A-0505S/SMD | Manufacturer claim | (RECOM, accessed 2026, REM2A-0505S/SMD) |
| Output | 5 V, 400 mA | Single regulated output | Manufacturer claim | Same as above |
| Rated power | 2 W | Same model | Manufacturer claim | Same as above |
| Continuous operating isolation | 250 V AC, 2 MOPP | Manufacturer series claim | Manufacturer claim | Same as above |
| Creepage / clearance | both at least 8 mm | Manufacturer series claim | Manufacturer claim | Same as above |
| Withstand voltage | 5 kV AC, 1 min | Manufacturer series claim | Manufacturer claim | Same as above |
| Low leakage current | 2 µA | Manufacturer series description; webpage does not fully list test conditions | Manufacturer reported value | Same as above |
| Dimensions | 24.3 × 14.4 × 10.2 mm | SMD version | Manufacturer claim | Same as above |

Only the official model webpage is used here; efficiency or current specifications of other voltage models in the series are not merged. The 2 µA device description is not a measured patient leakage value for a complete medical system. Full certification conditions, leakage test networks, and installation restrictions were not obtained, so no self-built medical device is evaluated here.

## Interface and Conditions of Use

- Electrical domain definition: Clarify the actual isolation boundaries among the patient-connected side, host side, power side, and other equipment, including paths formed by shields and accessories.
- Digital interface: Check channel direction, logic levels, communication protocol, power-up default states, and abnormal outputs; record the propagation delay and skew introduced by isolation.
- Power interface: Check input/output capability, load variation, ripple, protection, and temperature; both signal isolation and power isolation must satisfy their respective conditions.
- System mechanical and insulation interface: Device-package insulation ratings cannot replace evaluation of installed clearance, creepage, connectors, and enclosure.
- Recording-quality interface: Characterize noise, common-mode interference, dynamic load, and digital data integrity of the complete chain.
- Medical safety interface: Check applicable standards according to equipment intended use and patient-connection classification; any added stimulator, computer, USB accessory, or other connection may change the risk.
- Maintenance and data: Preserve model suffix, revision, certification conditions, system topology, and fault records to avoid applying specifications across product variants.

Source: (TI, accessed 2026, ISOW7841; Analog Devices, accessed 2026, ADuM4160; RECOM, accessed 2026, REM2A-0505S/SMD; FDA, 2023, IEC 60601-1 Recognition). This section lists engineering conditions to check, not a tutorial for installation or modification of human-connected equipment.

## Relationship to Brain–Computer Interfaces

| Location | Role of isolation module | Capability not to be confused |
| --- | --- | --- |
| Acquisition front end and host | Supports exchange of data and energy across a specified isolation boundary. | Does not independently increase neural signal amplitude or decoding accuracy. |
| External event-trigger interface | Conveys events or states across electrical domains. | Does not guarantee zero delay or that real stimulation occurred. |
| Combined stimulation and recording system | Supports specific electrical-domain separation and risk management. | Does not eliminate stimulation coupling in tissue or front-end overload. |
| Wearable charging and data interface | Maintains specified safety boundaries when connecting to external devices. | Battery power alone does not prove all connection states are safe. |
| Multi-device experimental system | Supports control of some ground loops and common-mode interference. | Does not replace synchronization, shielding, and full EMC verification. |

The official Intan RHS controller page explicitly describes ground isolation for each headstage port to reduce ground-loop noise, while its external analog and digital interfaces are synchronized with amplifier recording. This is a practical isolation application in a research recording system, but the webpage does not provide complete human patient-protection classification, leakage tests, or safety evidence for all accessory combinations. Therefore the manufacturer's feature description cannot be treated as permission for human use (Intan Technologies, accessed 2026, RHS Controller).

## Performance Verification and Research Evidence

### Device-Level Tests and Official Performance Data

Model materials from TI, Analog Devices, and RECOM provide engineering information such as withstand voltage, working voltage, interface functions, propagation delay, or power output. These data support capability descriptions of specific models but are not independent measurements performed by this node. They must be interpreted by their original test types; in particular, there is no simple equivalence among withstand voltage, CMTI, insulation lifetime prediction, and real-system patient protection (TI, accessed 2026, ISOW7841; Analog Devices, accessed 2026, ADuM4160; RECOM, accessed 2026, REM2A-0505S/SMD).

TI's ISOW7841EVM evaluation board page lists features such as 50% conversion efficiency and 11 ns typical propagation delay at 5 V supply, while the ISOW7841 device page lists 13 ns. The evaluation-board overview does not fully explain the version and measurement method behind the difference, so 11 ns is not substituted for the device page's 13 ns, nor is the board's 50% efficiency treated as a measured curve across all loads (TI, accessed 2026, ISOW7841EVM).

### Verification Framework for a Complete Recording System

| Level | Object to evaluate | Not a substitute for |
| --- | --- | --- |
| Isolator electrical bench | Logic errors, propagation delay, pulse-width distortion, and CMTI | Medical equipment insulation and leakage. |
| Power bench | Output stability, ripple, efficiency, and heat | Real signal quality of neural recording. |
| Insulation and safety type test | Insulation and protection under applicable standards | Clinical efficacy. |
| System EMC | Emissions, immunity, and essential performance | Absolute freedom from interference in all environments. |
| Recording-chain evaluation | Input-referred noise, crosstalk, and data loss | Clinical effect of neural decoding. |
| Fault-state evaluation | One-sided power loss, connection abnormality, and output state | All long-term reliability evidence. |

Source: (IEC, 2014+AMD1:2020, IEC 60601-1-2; FDA, 2023, IEC 60601-1 Recognition; Intan Technologies, accessed 2026, RHS Controller). This table is a framework organized by function and standard scope, not standard clauses or an actual test report.

No independent comparative test of the three commercial components in the same BCI system and the same patient-connection architecture was obtained, so no claim is made that any one solution achieves lower EEG noise or higher decoding accuracy. Research evidence is currently based mainly on official device characterization, standard scope, and records of real research-equipment functionality.

## Safety, Reliability, and Limits of Applicability

| Risk or limitation | Engineering boundary |
| --- | --- |
| Insulation breakdown and aging | Must be evaluated by working voltage, transients, material, temperature, and lifetime conditions. |
| Isolation bypass | Additional connectors, shields, measuring equipment, and power supplies may form unevaluated paths. |
| Leakage and common-mode coupling | Non-directly-conductive isolation still has parasitic capacitance and other current paths. |
| Converter ripple and radiation | Isolated power can affect weak analog signals and other equipment. |
| Digital errors and power-loss output | Can cause missed triggers or unintended control states. |
| Temperature rise and overload | Related to power loss, load, and installation environment. |
| Certification extrapolation | One device meeting a test condition does not mean a complete medical system is compliant. |

IEC 60601-1 Edition 3.2 (2020 consolidated version) was included by the U.S. FDA as a recognized consensus standard in 2023, with the record noting applicable U.S. national deviations. IEC 60601-1-2 Edition 4.1 (2020 consolidated version) addresses electromagnetic-disturbance requirements and tests. The standards apply to basic safety and essential performance of medical electrical equipment and systems, not to arbitrary circuits using high-withstand-voltage chips (FDA, 2023, IEC 60601-1 Recognition; IEC, 2014+AMD1:2020, IEC 60601-1-2).

This article verifies only the public scope of the standards and the vendor webpages above. Full standard text, complete type-test reports, or specific system certification were not obtained; it provides no isolation circuit ready for direct human connection, safety-dimension calculation, leakage-limit configuration, or wiring scheme.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (TI, accessed 2026, ISOW7841) | Texas Instruments. ISOW7841: Quad-Channel Digital Isolator with Integrated Power | Official product page, lists datasheet Rev. G, accessed 2026-12-08 | [Website](https://www.ti.com.cn/product/zh-cn/ISOW7841) | Manufacturer material | Digital and power isolation functions, model specs, withstand voltage, and operating conditions. |
| (TI, accessed 2026, ISOW7841EVM) | Texas Instruments. ISOW7841EVM Evaluation Module | Official evaluation-board webpage, accessed 2026-12-08 | [Website](https://www.ti.com/tool/ISOW7841EVM) | Manufacturer material | Evaluation-board feature summary; propagation delay differs from device page. |
| (Analog Devices, accessed 2026, ADuM4160) | Analog Devices. ADuM4160 Full/Low Speed USB Digital Isolator | Official product page, lists Rev. E datasheet, accessed 2026-12-08 | [Website](https://www.analog.com/en/products/ADuM4160.html) | Manufacturer material | Low/full-speed USB, magnetic isolation, withstand voltage, and CMTI. |
| (RECOM, accessed 2026, REM2A-0505S/SMD) | RECOM Power. REM2A-0505S/SMD | Official model page, accessed 2026-12-08 | [Website](https://recom-power.com/zh/products/dc-dc-converters/rec-p-REM2A-0505S%21sSMD.html) | Manufacturer material | Isolated DC/DC, model specs, and 2 MOPP claim; not whole-system test. |
| (FDA, 2023, IEC 60601-1 Recognition) | U.S. FDA. Recognized Consensus Standards: IEC 60601-1 Edition 3.2 2020-08 | Recognition No. 19-49, 2023-04-03 | [FDA record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfstandards/detail.cfm?standard__identification_no=44029) | Regulatory standard recognition and scope | Basic safety and essential performance of medical electrical equipment and systems; full text not obtained. |
| (IEC, 2014+AMD1:2020, IEC 60601-1-2) | IEC 60601-1-2:2014+AMD1:2020 Medical electrical equipment — Part 1-2: Electromagnetic disturbances — Requirements and tests | Consolidated Edition 4.1, 2020 | [IEC catalog](https://webstore.iec.ch/en/publication/67554) | Public standard scope | Applicability of medical equipment EMC; not a specific certification. |
| (Intan Technologies, accessed 2026, RHS Controller) | Intan Technologies. RHS Stim/Recording Controller | Official product page, accessed 2026-12-08 | [Website](https://www.intantech.com/stim_record_controller.html) | Research-equipment manufacturer material | Headstage port ground isolation and synchronized interface functions; no human safety test obtained. |
