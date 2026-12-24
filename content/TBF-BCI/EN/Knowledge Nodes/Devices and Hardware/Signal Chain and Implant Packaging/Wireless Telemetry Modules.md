---
publish: true
type: hardware
title: Wireless Telemetry Modules
description: Wireless hardware that transmits recorded data, device status, and control information across space or tissue in neural interfaces, covering RF transceivers, modulation and coding, backscatter, throughput, timing, coexistence, and human studies.
aliases:
- Wireless telemetry module
- Neural telemetry
- Implant telemetry
- Wireless neural data link
- 神经信号无线传输模块
review_status: needs_review
agent: GPT-6.2
---

# Wireless Telemetry Modules

> **One-sentence introduction:** A wireless telemetry module is hardware that uses a wireless physical link to transmit measurement data, status, or control information between a neural interface and other devices, supporting wearable brain–computer interfaces, percutaneous wireless interfaces, and fully implanted neural interfaces (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Simeral et al., 2021, IEEE Trans. Biomed. Eng.).

## Quick Understanding

Wireless telemetry converts information formerly sent over cables into wireless signals. The neural recording side can first amplify and digitize analog signals, then the wireless module sends the samples; some low-power implanted devices can also convey measurement information via backscatter. The receiver recovers the data and passes it to a recording or decoding device.

The physical data rate of a wireless link is not the information transfer rate of a brain–computer interface. The former describes how fast the communication link carries data; the latter describes the user's performance in tasks such as selection or communication through the system. A wireless module is also not the same as a fully implanted device: a wireless transmitter mounted on a percutaneous pedestal still has a physical connection through the skin (Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Seo et al., 2016, Neuron).

## Device Definition and Function

| Object | Function and boundary |
| --- | --- |
| Wireless transmitter | Converts data or measurement information into signals transmittable over a wireless medium. |
| Wireless receiver | Detects signals and recovers the corresponding information. |
| Wireless transceiver | Has both transmit and receive capability; does not necessarily support simultaneous bidirectional communication. |
| Antenna and matching network | Achieves electromagnetic-field coupling and the corresponding interface in an RF system. |
| Baseband and protocol processing module | Manages data representation, encoding, synchronization, framing, and communication state. |
| Backscatter module | Conveys information by changing the reflection or scattering characteristics of an incident wave; need not have an active transmit power stage. |
| Implantable wireless power module | Transfers energy across tissue; does not necessarily transmit neural data. |
| Neural recording front end | Measures and conditions neural signals; may be integrated with a telemetry chip but is functionally distinct. |
| BCI decoder | Infers state or intent from neural data; is not the wireless communication physical layer. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Seo et al., 2016, Neuron; Nordic Semiconductor, accessed 2026, nRF52840 Product Specification).

This article focuses on radio frequency (RF) telemetry, while also describing research forms such as acoustic backscatter. Wireless communication, wireless charging, and near-end recording electronics can be integrated or separate; Bluetooth chips, implantable medical telemetry, and a complete neural interface are not treated as having unified structure or regulatory approval.

## Physical Structure and Working Principle

### Information Transfer Chain

| Module | Responsibility and engineering constraints |
| --- | --- |
| Data-source interface | Receives raw neural samples, features, events, or states; timestamps and channel mapping must be specified. |
| Buffering, formatting, and baseband logic | Manages frame structure, sequence numbers, encoding, checksums, and related data. |
| Modulation and RF generation | Maps information onto a carrier or other signal attributes. |
| Transmit chain | Performs frequency conversion, power amplification, and output as designed; affects power consumption, heat, and emission characteristics. |
| Antenna, matching, and packaging window | Enables energy to propagate outward; affected by tissue, enclosure, and relative position. |
| Receive chain | Acquires the signal and performs filtering, amplification, demodulation, clock recovery, and other processing. |
| Data-integrity and security logic | Checks information, handles errors, access control, and state according to the protocol. |
| External data interface | Passes received information to recording, decoding, and control devices. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Nordic Semiconductor, accessed 2026, nRF52840 Product Specification). Different designs may integrate multiple modules in one chip or use a separate receiver system; backscatter designs need not include a conventional active RF transmit chain.

### Wireless Physical Layer and Modulation

RF telemetry can use different modulation forms to map information onto signal amplitude, frequency, phase, or other detectable attributes. Frequency-shift keying (FSK) is a modulation class that represents information with different frequency states. The implantable recording prototype of Yin et al. (2013) used FSK with Manchester line coding, the two serving modulation and digital representation roles respectively.

| Physical layer or implementation | Engineering characteristics and boundaries |
| --- | --- |
| Active RF telemetry | The device generates a wireless transmit signal; constrained by transmit power, receiver sensitivity, and propagation environment. |
| Standard links such as Bluetooth Low Energy (BLE) | Have standardized protocols and different physical-layer modes; actual throughput depends on connection parameters and data overhead. |
| Dedicated broadband digital link | Can be optimized for high channel counts and continuous sampling; receiver, protocol, and compatibility depend on the specific system. |
| Electromagnetic backscatter | Expresses information by changing the reflection state of an incident electromagnetic wave; requires an external illuminator or interrogator. |
| Ultrasound backscatter | Modulates echoes via acoustic transduction and load changes; propagation model differs from RF antenna communication. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Seo et al., 2016, Neuron; Nordic Semiconductor, accessed 2026, nRF52840 Product Specification).

The physical-layer symbol rate, the transmission rate after line coding, the application effective data rate, and the neural sample rate should be recorded separately. Some coding increases the number of transmitted symbols to aid clock recovery; the bit/s basis may differ across papers. Data rate cannot be inferred from RF carrier frequency, nor protocol compatibility from the same frequency band.

### Data Volume, Bandwidth, and Compression

Let there be $N$ recording channels, each uniformly sampled at $f_s$ (S/s), with each sample represented by $b$ bits. The sample data rate without timestamps, protocol, or compression is:

$$
R_{\mathrm{raw}}=N f_s b
$$

in bit/s. Taking a hypothetical 32-channel, 1 kS/s, and 16-bit example, the raw sample data rate is 512 kbit/s. This is only a data-volume example, not a specific device parameter. A real link must handle overhead such as frame headers, sequence numbers, checksums, timestamps, line coding, and retransmission; compression and near-end feature extraction can reduce the content that must be transmitted.

| Transmitted content | Main advantage | Constraint |
| --- | --- | --- |
| Raw broadband waveform | Preserves the possibility of later analysis and re-extraction of features. | Higher demands on data volume, power, and continuous link. |
| Downsampled or band-limited signal | Reduces data volume. | Anti-aliasing and information loss must be considered. |
| Events, spikes, or neural features | Can significantly reduce data volume. | Affected by near-end processing definition, false detections, thresholds, and version. |
| Device status or low-speed summary | Supports status observation, energy, and operation information management. | Cannot replace complete neural data. |

The broadband recording studies of Yin et al. and Simeral et al. indicate that high-channel-count neural recording has requirements different from low-speed device-status telemetry (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Simeral et al., 2021, IEEE Trans. Biomed. Eng.). Merely widening bit depth at the receiver or interpolating to increase sample count cannot add original measurement information.

### Link Budget and Propagation

RF links often express power gain and loss in dB or dBm. For a simplified power budget:

$$
P_{\mathrm{rx}}=P_{\mathrm{tx}}+G_t+G_r-L_{\mathrm{path}}-L_{\mathrm{other}}
$$

where $P_{\mathrm{rx}}$ and $P_{\mathrm{tx}}$ are received and transmitted power (dBm), $G_t$ and $G_r$ are antenna gains consistent with the definitions adopted (dB or dBi), and $L_{\mathrm{path}}$ and $L_{\mathrm{other}}$ are propagation and other losses (dB). This relationship is only a power-balance representation; in near-field coupling or complex implant media, appropriate measurements and models should be used, avoiding direct application of free-space propagation formulas to the body.

The dielectric and conductive properties of human tissue, implant depth, antenna detuning, polarization, posture, metal packaging, and external receiver placement can all affect the link. The output power of an implanted transmitter is not the actual absorbed power at each location in tissue. Receiver sensitivity must correspond to a specified data rate, modulation, and bit-error or packet-error criterion.

Link margin can be expressed as the difference between predicted or measured received power and receiver sensitivity in a specific mode. A better laboratory receiver sensitivity alone cannot prove a longer in-body communication distance; fading, interference, and tissue paths in real scenarios must be considered (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Nordic Semiconductor, accessed 2026, nRF52840 Product Specification; FDA, 2013, RF Wireless Guidance).

### Data Integrity and Time Synchronization

| Metric | Definition and caveats |
| --- | --- |
| Bit error rate (BER) | Ratio of erroneous bits to total bits in a clearly defined measurement. |
| Packet error rate (PER) | Proportion of incorrectly received packets; does not necessarily include all packets never received. |
| Packet loss rate | Must be defined by sequence numbers, expected packet count, and missing determination, distinguishing late arrival from permanent loss. |
| Goodput | Effective application data volume actually delivered per unit time. |
| Latency | Time difference from a specified transmit or acquisition event to a receive/application event. |
| Jitter and interruption | Variation in latency and the time distribution of consecutive data unavailability. |

Arrival time at the receiver is affected by buffering, wireless scheduling, and retransmission. The acquisition moment of a neural sample cannot be unconditionally inferred from receive time. If the device provides local sample counters or timestamps, a clock relationship must also be established, and dropped samples and ordering anomalies handled.

Reliable transmission usually requires a tradeoff among latency, retransmission, and information loss. For real-time closed loops, an expired command may lose its original control meaning even if it eventually arrives correctly; for offline raw-data recording, missing intervals must be accurately retained rather than filled without markers. Simeral et al. (2021) specifically evaluated wireless-link errors, packet loss, and neural waveform recovery, but their results cannot be treated as a guarantee for arbitrary wireless environments.

### Power, Heat, and Communication Security

Wireless transmission, reception, digital processing, standby, and data buffering consume different amounts of energy. Average power consumption depends not only on maximum transmit power but also on communication duty cycle, receiver-on time, clocks, and control activity. For implanted devices, communication power is directly related to battery capacity, thermal management, and continuous operation, but wireless telemetry is not wireless power.

Protocol security requires distinguishing data confidentiality, integrity, device identity, command authority, and communication availability. A chip providing cryptographic hardware does not mean the whole BCI has secure communication or secure updates. The FDA 2013 guidance on RF wireless medical devices particularly emphasizes wireless technology selection, quality of service, coexistence, security, and electromagnetic compatibility (FDA, 2013, RF Wireless Guidance).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Check condition |
| --- | --- | --- |
| Operating band and protocol | Hz, standard version | Check by region, device class, and operating mode. |
| Physical-layer data rate | bit/s | Distinguish post-coding link from application net data. |
| Goodput | bit/s | Data mode, connection state, protocol overhead, and packet-loss handling. |
| Transmit power and receiver sensitivity | dBm | Indicate mode, error criterion, and measurement point. |
| Link distance and availability | m, % | Tissue, posture, environment, and receiver configuration. |
| Bit, packet, and sample loss rates | ratio | Specify samples, frames, and statistical interval. |
| Latency and jitter | ms, distribution | Distinguish sampling, transmission, and application processing. |
| Channel and raw-data format | count, bit, S/s | Distinguish recording front end from receiver conversion. |
| Power consumption and energy | mW, J | Record transmit, receive, standby, and average operating modes. |
| Tissue propagation and packaging conditions | model, structure | Do not substitute air-link specifications for implant performance. |
| Coexistence, security, and fault states | test result, state | Evaluate by complete device use and risk. |

Source: (FDA, 2013, RF Wireless Guidance; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Simeral et al., 2021, IEEE Trans. Biomed. Eng.).

### General-Purpose Wireless Chip Example: Nordic nRF52840

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| RF band | 2.4 GHz | nRF52840 | Manufacturer claim | (Nordic Semiconductor, accessed 2026, nRF52840 Product Specification) |
| BLE physical-layer data rate | 2 M, 1 M, 500 k, 125 kbit/s | Different modes | Manufacturer claim | Same as above |
| 1 Mbit/s BLE sensitivity | −95 dBm typical | Ideal transmitter, packet length ≤ 37 byte, BER 10⁻³ | Manufacturer claim | Same as above |
| 125 kbit/s BLE sensitivity | −103 dBm typical | LE125k mode | Manufacturer claim | Same as above |
| Configurable transmit power | −20 to +8 dBm | Official features table | Manufacturer claim | Same as above |
| Cryptography-related hardware | 128-bit AES and other coprocessors | Chip function | Manufacturer description | Same as above |

This chip is a general-purpose wireless device, not a verified implantable medical module. Physical-layer rate cannot be treated as net throughput of continuous neural data; the two receiver sensitivities belong to different modes and cannot be assumed to occur simultaneously at the same data rate. The official webpage does not prove that any BCI based on this chip has medical safety, a human body link, or implant compatibility.

### Fully Implanted Broadband Recording Prototype: Yin et al. (2013)

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Recording channels | 100 | Same implantable research prototype | Study configuration | (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.) |
| Analog recording band | 0.1 Hz–7.8 kHz | Neural recording chain | Study specification | Same as above |
| Wireless physical link | 3.2–3.8 GHz FSK | Paper prototype | Study configuration | Same as above |
| Reported data rate | 48 Mbit/s | Manchester-coded data, original basis retained | Study specification | Same as above |
| Receiver sensitivity | −77.7 dBm | Custom receiver, 48 Mbit/s, BER 10⁻⁸ | Study measurement | Same as above |

The device used a titanium package with a sapphire window and underwent more than one year of chronic animal validation. The receiver sensitivity here is a communication-receiver metric, not neural-amplifier noise. The 48 Mbit/s corresponds to the coded data link described in the paper and cannot be taken directly as the raw net sample rate; full power consumption and in-body transmission distance of each link mode were not verified.

### Percutaneous Wireless Recording Example: Brown Wireless Device (BWD)

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Recording channels per transmitter | 96 | BWD connected to a single array | Study configuration | (Simeral et al., 2021, IEEE Trans. Biomed. Eng.) |
| Raw sampling | 20 kS/s, 12 bit | BWD per channel | Study configuration | Same as above |
| Recording filter | 1 Hz–7.8 kHz | Wireless recording side | Study configuration | Same as above |
| Transmission frequency | 3.3 or 3.5 GHz | Configured at manufacture | Study configuration | Same as above |
| Control wired sampling | 30 kS/s, 16 bit | NeuroPort wired front end | Study configuration | Same as above |
| Receiver-side format conversion | 30 kS/s, 16 bit | Converted from wireless raw data for downstream compatibility | Study processing | Same as above |

Based on the raw sampling configuration, the per-transmitter data rate without overhead is $96\times20000\times12=23.04$ Mbit/s (calculated). The two arrays' raw samples total 46.08 Mbit/s, not equal to the total physical-layer rate of the wireless link. Receiver-side format conversion does not improve the original ADC resolution. The device is still mounted on a percutaneous pedestal and is not a fully implanted wireless recorder.

## Interface and Conditions of Use

- Neural data interface: Record raw sampling frequency, bit width, channel mapping, data type, timestamps, and signal processing performed on the device.
- RF and propagation interface: Preserve actual device model, protocol version, antenna and receiver configuration, use environment, and posture conditions; implanted devices should preserve packaging and tissue conditions.
- Data-integrity interface: Mark sequence numbers, errors, missing data, retransmissions, and format conversions, avoiding unmarked data completion being mistaken for measured values.
- Clock interface: Distinguish acquisition-side clock, receiver-side clock, and application time; record clock correction and data age.
- Energy interface: Check battery, power-supply mode, average power consumption, status reporting, and communication-interruption conditions.
- Control interface: Distinguish data uplink from command downlink, specifying control authority, message validity, status confirmation, and fault handling.
- Security and compatibility: Check actual regional wireless rules, medical-device intended use, EMC and coexistence evaluation; chip wireless certification does not equal final equipment approval.

Source: (FDA, 2013, RF Wireless Guidance; FDA, 2021, Implanted BCI Guidance; Simeral et al., 2021, IEEE Trans. Biomed. Eng.).

## Relationship to Brain–Computer Interfaces

Wireless telemetry can transmit broadband recording from the neural-signal readout side, and in closed-loop systems can also convey features, control commands, and actual execution status. Reducing cabling can lower mechanical constraints in specific situations and support home use, but neural control capability cannot be inferred directly from wireless capability.

| BCI architecture | Telemetry role | Evaluation boundary |
| --- | --- | --- |
| Wireless headband EEG | Sends EEG and auxiliary data. | Recording quality, continuous data, and event synchronization. |
| Percutaneous wireless intracortical BCI | Replaces some external signal cables. | Retains a percutaneous tissue interface. |
| Fully implanted BCI | Transmits information across intact skin. | Power supply, packaging, and in-body link require separate evaluation. |
| Bidirectional neural interface | Supports readout and constrained write control. | Bidirectional communication does not equal a verified neural-feedback closed loop. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Seo et al., 2016, Neuron).

## Performance Verification and Research Evidence

### Human Percutaneous Wireless BCI

Simeral et al. (2021) evaluated a wireless intracortical interface containing 192 electrodes in 2 participants with tetraplegia. The study obtained task communication bit rates comparable to the wired configuration in a screen-selection task and compared recording metrics such as bit errors, packet loss, spike rates, and waveform recovery. One participant completed a 24 h dual-array recording case at home.

The study provides evidence that wireless transmission can be used for broadband human neural recording and practical BCI control, but wired and wireless front ends differed in sampling and filtering, and the sample size was only 2. The 24 h recording case does not mean zero packet loss at all times, no external receiver, or full implantation. This article verifies the formal abstract and the body text on wired versus wireless configurations; per-interval packet-loss statistics were not reviewed item by item (Simeral et al., 2021, IEEE Trans. Biomed. Eng.).

### Animal Validation of a Fully Implanted Link

Yin et al. (2013) conducted bench and chronic animal studies on a titanium-packaged 100-channel prototype, reporting custom receiver sensitivity at a specified data rate and bit-error criterion, with more than one year of observation in freely moving pigs and monkeys. This evidence supports the engineering feasibility of a specific prototype, not that the same in-body propagation, energy, and clinical-safety characteristics apply to humans. Only parameters confirmable from the original abstract and parts of the circuit body text are used (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.).

### Battery-Free Acoustic Backscatter

Seo et al. (2016), using millimeter-scale ultrasonic neural dust devices, recorded EMG and peripheral nerve electrical signals in anesthetized rats and transmitted measurement information back via ultrasonic backscatter. This result demonstrates that wireless telemetry is not limited to active RF transmission and can be combined with wireless power. It is not human cortical BCI validation, nor does it prove direct replacement of high-channel-count broadband digital telemetry; this article relies on the formal abstract and does not add unconfirmed throughput or transmission distance (Seo et al., 2016, Neuron).

### Verification Levels

| Level | Object evaluated | Insufficient alone to prove |
| --- | --- | --- |
| Chip and RF bench | Sensitivity, transmission, bit errors, and power consumption | In-body link and human safety. |
| Tissue phantom and packaging test | Specific propagation, posture, sealing, and antenna conditions | Long-term human use. |
| Complete data chain | Throughput, latency, packet loss, and data fidelity | Effectiveness of neural decoding. |
| Human BCI task | Actual control, communication, and user experience | Universal superiority of a single wireless module. |
| Long-term and fault evaluation | Interruption, coexistence, energy, and anomaly handling | Safety of different models or all environments. |

Source: (FDA, 2013, RF Wireless Guidance; FDA, 2021, Implanted BCI Guidance; Simeral et al., 2021, IEEE Trans. Biomed. Eng.).

## Safety, Reliability, and Limits of Applicability

| Risk or limitation | Mechanism and boundary |
| --- | --- |
| Wireless coexistence and interference | Same-band or other devices can affect link quality of service. |
| Posture, tissue, and packaging effects | Changes in propagation and antenna state can cause intermittent disconnection. |
| Energy depletion and temperature rise | Transmit and processing power are limited by implant energy and heat dissipation. |
| Erroneous or lost data | Can distort brain signals or deprive closed-loop control of valid input. |
| Expired commands | Even if correctly received, may be unsuitable for the current neural state. |
| Security vulnerabilities and unauthorized control | The complete device's identity, authority, data protection, and update mechanisms require evaluation. |
| Regulatory extrapolation | A specific band, chip function, or research prototype does not equal market approval for medical use. |

The FDA 2013 wireless-technology guidance explicitly raises considerations of wireless quality of service, coexistence, security, and EMC. United States 47 CFR §95.2563 specifies MedRadio frequency bands and conditions for different device classes, with specific restrictions on 401–406 MHz related use. This node uses the 2024 U.S. CFR version as a historical regulatory source and does not claim the band is universally available to all neural interfaces or all countries, nor has it verified all current 2026 spectrum provisions or research-prototype wireless licenses (FCC, 2024, 47 CFR 95.2563; FDA, 2013, RF Wireless Guidance).

Complete RF exposure, coexistence, cybersecurity, and long-term reliability reports for the devices above were not obtained; this article provides no procedures for manufacturing implanted transmitters, configuring power for human wireless trials, or bypassing safety controls.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.) | Ming Yin et al. A 100-Channel Hermetically Sealed Implantable Device for Chronic Wireless Neurosensing Applications | IEEE Transactions on Biomedical Circuits and Systems 7(2), 115–128 | [DOI](https://doi.org/10.1109/TBCAS.2013.2255874) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23853294/) | Research prototype; abstract and body excerpts | Broadband channels, FSK, coded data rate, receiver sensitivity, and chronic animal validation. |
| (Simeral et al., 2021, IEEE Trans. Biomed. Eng.) | John D. Simeral et al. Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia | IEEE Transactions on Biomedical Engineering 68(7), 2313–2325 | [DOI](https://doi.org/10.1109/TBME.2021.3069119) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | Human feasibility study; abstract and configuration body | BWD and wired configuration, data conversion, 2-person task, and 24 h case. |
| (Seo et al., 2016, Neuron) | Dongjin Seo et al. Wireless Recording in the Peripheral Nervous System with Ultrasonic Neural Dust | Neuron 91(3), 529–539 | [DOI](https://doi.org/10.1016/j.neuron.2016.06.034) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27497221/) | Original animal study; abstract | Battery-free ultrasonic power and backscatter, anesthetized rat ENG/EMG. |
| (Nordic Semiconductor, accessed 2026, nRF52840 Product Specification) | Nordic Semiconductor. nRF52840 Product Specification: Key features; RADIO | Official online specification, accessed 2026-12-08 | [Features](https://docs.nordicsemi.com/r/bundle/ps_nrf52840/page/keyfeatures_html5.html) · [Radio specs](https://docs.nordicsemi.com/r/bundle/ps_nrf52840/page/radio.html) | General chip manufacturer material | Data rate, sensitivity, transmission, and cryptographic hardware; not implant module validation. |
| (FDA, 2013, RF Wireless Guidance) | U.S. FDA. Radio Frequency Wireless Technology in Medical Devices | Final guidance, August 2013 | [Official guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/radio-frequency-wireless-technology-medical-devices-guidance-industry-and-fda-staff) | Public description of regulatory guidance | Evaluation dimensions: quality of service, coexistence, security, and EMC. |
| (FDA, 2021, Implanted BCI Guidance) | U.S. FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, May 2021 | [Official guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Public scope of regulatory guidance | Background on non-clinical and clinical studies of implanted BCI. |
| (FCC, 2024, 47 CFR 95.2563) | United States. 47 CFR §95.2563, MedRadio frequency bands | 2024 CFR edition, Part 95 | [GovInfo](https://www.govinfo.gov/content/pkg/CFR-2024-title47-vol5/xhtml/CFR-2024-title47-vol5-part95.html) | Historical official regulation | Band and device-class conditions; not all current provisions verified. |
