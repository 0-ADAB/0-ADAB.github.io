---
publish: true
type: hardware
title: Implantable Power Supply and Wireless Charging Modules
description: Energy storage, trans-tissue wireless energy coupling, rectification and regulation, charging management, and thermal-safety hardware in implanted neural interfaces, covering non-rechargeable and rechargeable architectures, engineering specifications, and clinical charging burden.
aliases:
- Implantable power supply
- Wireless charging module
- Implantable wireless power transfer
- Transcutaneous energy transfer
- WPT
- 植入式无线供能模块
review_status: needs_review
agent: GPT-6.2
---

# Implantable Power Supply and Wireless Charging Modules

> **One-sentence introduction:** Implantable power supply and wireless charging modules provide and manage energy for the recording, stimulation, control, and telemetry electronics of implanted neural interfaces, including internal energy sources, trans-tissue wireless energy reception, power conversion, and optional charging management (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors; Barbruni et al., 2020, IEEE Trans. Biomed. Circuits Syst.).

## Quick Understanding

Long-term implanted neural interfaces need continuous or intermittent access to electrical energy. Devices with a primary battery may require professional replacement once the energy is depleted; devices with a rechargeable battery can transfer energy across the skin from an external device, reducing the need for replacement due to depletion in some cases; other miniature research devices can operate directly whenever an external energy field is present, without necessarily containing a battery.

Wireless power transfer (WPT) and wireless charging are not synonyms: the former emphasizes transferring energy across space or tissue, while the latter further includes the process of replenishing a rechargeable storage element. Wireless telemetry mainly conveys information. The three can share part of a coupling structure or use separate links. Wireless charging efficiency, charging time, available time after a single charge, and implant-system service life are different metrics (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Medtronic, accessed 2026, Percept RC).

## Device Definition and Function

This node focuses on the implant-side energy source and its associated external power-supply hardware, with emphasis on application conditions for neural recording and neural stimulation; it does not place all wireless-charging products or medical power modules into one specification system.

| Object | Function and boundary |
| --- | --- |
| Primary battery | Provides limited stored energy, not intended for repeated recharging. |
| Rechargeable battery | Supports repeated charge/discharge under specified conditions. |
| Storage capacitor or other buffer element | Supports short-term power or load peaks; need not have long-term battery storage capability. |
| External power-supply device | Generates electromagnetic fields, acoustic, or other energy for trans-tissue transfer. |
| Implant energy-receiving module | Converts received physical energy into electrical energy. |
| Rectification and regulation module | Converts, regulates, and distributes received AC or other electrical output. |
| Battery charging and protection module | Manages charging, storage-element state, and related anomalies. |
| Wireless telemetry module | Conveys data or control information; does not necessarily provide power. |
| Implanted pulse generator (IPG) | Implanted hardware that generates stimulation pulses; the power module is only one part. |
| Digital and power isolation module | Provides isolation and signal or energy transfer between specified electrical domains; need not involve trans-tissue transfer. |

Source: (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors; ISO, 2017, ISO 14708-3).

The "implantable power supply module" in this article is a functionally organized device class and does not imply all devices use the same battery chemistry, coil, frequency, or charging method. A device with rechargeable capability may also suspend or alter other functions during charging; whether operation-while-charging is supported must be verified for the specific model.

## Physical Structure and Working Principle

### Implant Energy Architectures

| Architecture | Main operating characteristic | Engineering and use constraints |
| --- | --- | --- |
| Non-rechargeable battery power | Internal storage alone carries the operating load. | Energy depletion, standby power, and replacement need. |
| Rechargeable battery power | Internal energy can be replenished through a specified external charging interface. | Charging coupling, storage-element aging, temperature, and user burden. |
| Battery-free direct wireless power | Operates whenever an external energy field is present. | Coupling interruption, posture changes, and startup/continuous-power stability. |
| Wireless power plus short-term storage | Uses a storage element to buffer short-term power changes or interruptions. | Storage size, load variation, and abnormal states. |

Source: (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Barbruni et al., 2020, IEEE Trans. Biomed. Circuits Syst.; Seo et al., 2016, Neuron).

The energy demand of an implanted device depends on its operating functions. High-channel-count broadband recording, continuous telemetry, stimulation output, and long-term low-power status monitoring can have markedly different power profiles. Energy life cannot be estimated directly from implant volume or electrode count. For battery-free architectures, the presence of external power also does not automatically guarantee that startup, data communication, and all stimulation functions are simultaneously effective.

### Module Composition and Energy Path

| Component | Role and engineering constraint |
| --- | --- |
| External energy source and driver | Supplies energy to the power-transmitting components and manages state. |
| Transmit coil, transducer, or light source | Forms the physical field used for trans-tissue energy transfer. |
| Implant receiving component | Acquires magnetic, electrical, acoustic, or optical energy and converts it to electrical energy, depending on architecture. |
| Matching and compensation network (as designed) | Alters energy-coupling and conversion conditions, constrained by frequency, load, and structure. |
| Rectification and filtering | Converts received varying voltage or current into suitable DC power. |
| Regulation and power management | Provides the required power states to recording, stimulation, and communication modules. |
| Storage and charge management | Manages energy replenishment and use in systems containing rechargeable storage elements. |
| Temperature, voltage, and status monitoring | Provides safety and fault-management information as designed. |
| Packaging and feedthrough | Protects internal circuits while constraining receiving structure, heat dissipation, and electrical connections. |
| External status feedback | Displays charging, coupling, or device status to the user or professional; functions depend on model. |

Source: (Khan et al., 2020, Sensors; Barbruni et al., 2020, IEEE Trans. Biomed. Circuits Syst.; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.).

After electrical energy enters the implant receiving component it may still pass through multiple conversion stages, each with loss. The electrical output power of the receiving coil, the DC power after rectification, the charging power actually obtained by the battery, and the load power are different quantities. When the implant is operating, received energy may also be consumed by the operating load, so charging speed cannot be estimated from external-device power alone.

### Inductive Coupling and Magnetic Resonance

Inductive power uses a varying magnetic field generated on the transmit side coupled to the receive side. For an ideal fixed linear two-coil model, the change of flux linkage at the receiver produced by the transmitter current is characterized by the mutual inductance $M$:

$$
v_2(t)=-M\frac{di_1(t)}{dt}
$$

$v_2(t)$ is the induced electromotive force (V) from this flux linkage, $i_1(t)$ is the transmitter current (A), and $M$ is the mutual inductance (H). The sign depends on the winding-direction convention; this equation assumes mutual inductance does not vary with time and does not represent the port voltage of a complete receiving circuit.

For a linearly coupled inductor, the dimensionless coupling coefficient

$$
k=\frac{M}{\sqrt{L_1L_2}}
$$

describes the mutual inductance relative to the two self-inductances, where $L_1$ and $L_2$ are self-inductances (H); when expressing coupling magnitude via absolute mutual inductance, $|k|$ is usually taken. Coil dimensions, distance, relative orientation, surrounding medium, and metal packaging all affect actual coupling.

Resonant coupling uses frequency-dependent energy-storage and impedance characteristics in the corresponding circuits to improve energy transfer under specified conditions. Real systems also have conductor losses, parasitic parameters, load variation, detuning, and control-loop limits. Power-transfer efficiency or safety in real tissue cannot be inferred directly from coil resonance state or open-circuit voltage (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors).

The above equations serve to understand physical quantities and coupling characteristics; they do not provide implant power-coil design, drive power, matching parameters, or human charging configurations.

### Other Trans-Tissue Powering Methods

| Method | Main physical path | Typical constraints |
| --- | --- | --- |
| Inductive / magnetic resonant coupling | Varying magnetic field produces induced EMF. | Distance, orientation, coil size, metal, and tissue environment. |
| Capacitive coupling | Varying electric field transfers energy through dielectric and electrode structures. | Electrical coupling, tissue load, and safety boundaries. |
| Midfield or radiative RF power | Uses specific electromagnetic-field structures and receivers to acquire energy. | Propagation loss, tissue absorption, receiver size, and environment. |
| Ultrasound power | External acoustic transducer forms a sound field; implant transducer converts mechanical action to electrical energy. | Acoustic coupling, tissue interface, propagation path, transduction efficiency, and biophysical risk. |
| Optical power | Photosensitive devices convert light reaching the receiver into electrical energy. | Optical attenuation, occlusion, depth, and thermal/photobiological safety. |

Source: (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors; Barbruni et al., 2020, IEEE Trans. Biomed. Circuits Syst.).

Different powering methods have no unified ranking of "maximum distance" or "highest efficiency." Implant receiving-component size, propagation conditions, available load power, measurement boundaries, and safety assumptions must be preserved together. Data from air, water baths, tissue phantoms, ex vivo tissue, and in vivo environments cannot be merged directly. The review by Barbruni et al. focuses on comparing ultrasound, inductive, and capacitive coupling for micro-neurostimulators; Khan et al. also cover optical and magnetic-resonance techniques. They provide evidence of technical classification and tradeoffs, not a safety proof for any actual design.

### Rectification, Regulation, and Energy Management

Receiver output can vary with relative position, external power state, and load. Rectification and regulation modules provide electrical conditions suitable for internal electronics. Different functional modules can use different power rails, especially because weak neural-recording front ends, stimulation outputs, and digital communication have different load characteristics. Converter ripple, switching interference, and transient response can affect recording quality or control stability.

Rechargeable battery systems must also manage storage state and aging. State of charge (SOC) and state of health (SOH) concern current remaining energy and performance change relative to a specified initial state, respectively; they usually require a combination of measurement and estimation models and cannot be determined accurately from instantaneous terminal voltage alone. Specific battery chemistry, charging rules, temperature protection, and life criteria are model-level knowledge and cannot be extrapolated from ordinary consumer-electronics charging experience to implanted devices.

### Measurement Boundaries of Power, Energy, and Efficiency

Under a unified port-reference direction, the electrical energy over a specified time interval is:

$$
E=\int_{t_1}^{t_2}v(t)i(t)\,dt
$$

$E$ is in J, $v$ and $i$ are in V and A, respectively. Average power is this energy divided by the length of the time interval. If the same steady-state operating window is specified and efficiency is defined at two explicit input/output measurement points:

$$
\eta_{A\rightarrow B}=\frac{\bar P_B}{\bar P_A}
$$

$\bar P_A$ and $\bar P_B$ are the average powers (W) at the corresponding measurement points. For wireless power, efficiency may refer to inter-coil coupling, received load, post-rectification output, or the total efficiency from external source to implant load. Comparison is valid only when measurement points and operating conditions match.

With internal storage denoted by $E_{\mathrm{store}}$, its change can be described by an energy balance:

$$
\frac{dE_{\mathrm{store}}}{dt}=P_{\mathrm{charge}}-P_{\mathrm{draw}}-P_{\mathrm{loss}}
$$

Each power term is in W and describes, respectively, power entering the storage system, power used by the load, and loss within that boundary; the same conversion loss must not be counted twice. This conceptual model does not represent the electrochemical behavior of a specific implant battery.

mAh is a unit of charge capacity and Wh is a unit of energy; without an appropriate discharge voltage and operating conditions, battery capacity in mAh cannot be converted directly into usable energy or used to predict runtime. Even when usable energy is known, average load, usable-capacity criteria, storage aging, and conversion efficiency all affect actual operating time (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Khan et al., 2020, Sensors).

### Tissue Absorption, Temperature Rise, and Packaging Constraints

Electromagnetic fields interacting with biological tissue can produce energy absorption; related evaluation includes specific absorption rate (SAR). Under appropriate RMS definitions and a linear ohmic-conduction approximation, local SAR can be expressed as:

$$
\mathrm{SAR}=\frac{\sigma|\mathbf E_{\mathrm{rms}}|^2}{\rho}
$$

$\sigma$ is tissue conductivity (S/m), $\mathbf E_{\mathrm{rms}}$ is the RMS electric field (V/m), $\rho$ is tissue density (kg/m³), and SAR is in W/kg. This expression describes only the local power-absorption rate under a specific model; actual evaluation must specify frequency, spatial-averaging range, tissue parameters, and exposure conditions, and cannot yield safe human charging settings directly.

Tissue temperature rise also depends on heat conduction, perfusion, initial temperature, energy distribution, and time. Implanted electronics, receiving structures, and external charging accessories can also generate heat. For ultrasound power, acoustic propagation and mechanical effects pose risks different from electromagnetic powering. RF SAR cannot be used as a general evaluation quantity for ultrasound exposure.

Hermetic packaging protects internal circuits, but metal packaging can alter electromagnetic coupling, eddy-current losses, or thermal behavior. The device of Yin et al. (2013) used a titanium shell with a sapphire window, an example of balancing packaging and electromagnetic transmission in a specific system. This material combination is not a fixed requirement for all implant powering devices (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Check condition and significance |
| --- | --- | --- |
| Energy architecture and storage type | type | Primary battery, rechargeable battery, battery-free, or hybrid. |
| Battery capacity and usable energy | mAh, Wh, J | Preserve discharge conditions and capacity criteria. |
| Energy-receiving component size | mm, mm³ | Distinguish receiving element from complete implant. |
| Coupling method and operating frequency | type, Hz | Clarify the difference between power and data-communication frequencies. |
| Available load power | W, mW | Indicate output measurement point, operating state, and actual load. |
| Power-transfer efficiency | % | Specify input/output measurement points and medium. |
| Coupling distance and posture tolerance | mm, angle | Consider tissue, packaging, and receiving structure. |
| Charging time | min, h | Specify SOC start/end, temperature, load, and coupling conditions. |
| Runtime per charge | h, d | By device configuration, duty cycle, and actual load. |
| Power ripple and dynamic response | V, time | Note differing requirements of analog recording and stimulation loads. |
| Temperature rise and tissue exposure | °C, related exposure quantities | Preserve measurement points, time, model, and relevant safety standards. |
| Energy life and service life | time, cycle count | Distinguish prediction, nominal value, and real follow-up. |
| Charging failure and therapy interruption | event, ratio | Record sample, event definition, and use conditions. |

Source: (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors; Jakobs et al., 2020, J. Neurosurg.).

### Research Prototype: 100-Channel Fully Implanted Neural Recorder

Yin et al. (2013) report an implantable device for chronic neural recording that integrated a rechargeable battery, inductive powering, and independent RF data transmission in one hermetically sealed system.

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Internal energy source | 200 mAh lithium-ion battery | Paper describes a medical-grade battery | Study configuration | (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.) |
| Wireless charging method | Inductive coupling | Same research prototype | Study configuration | Same as above |
| Charging link frequency | 150 kHz | Inductive charging frequency reported in paper | Study configuration | Same as above |
| Recording channel count | 100 | Broadband neural recording system | Study configuration | Same as above |
| Data transmission method | 3.2–3.8 GHz FSK | Different from charging link | Study configuration | Same as above |
| Packaging | Titanium shell and sapphire window | Same prototype | Study structure | Same as above |
| Chronic validation | More than 1 year | Pig and monkey animal tests, at time of publication | Study observation | Same as above |

These values illustrate the research device identity and the architecture separating power from communication; they are not charging parameters usable in humans. An abstract and search excerpts of the circuit body text were obtained, but the prototype's temperature-rise curve during charging, measurement boundaries of charging efficiency, runtime per charge, and complete long-term battery data were not fully reviewed and are therefore not added. More than a year of animal observation is not equivalent to a one-year no-failure test of that battery alone.

### Commercial Example: Percept RC B35300

The Medtronic U.S. website lists the model and charging capability of the rechargeable DBS neurostimulator Percept RC. This node cites only fields related to energy management; IPG stimulation functions and neural sensing belong to adjacent nodes.

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Model | B35300 | Percept RC | Manufacturer product identity | (Medtronic, accessed 2026, Percept RC) |
| Energy type | Rechargeable | Same model | Manufacturer description | Same as above |
| Nominal charging time | Less than 60 min | Normal conditions, implant depth to 2.0 cm, SOC from 10% to 90% | Manufacturer conditional metric | Same as above |
| Nominal service life | 15 years | Manufacturer's stated service life, no preset shutoff date | Manufacturer claim | Same as above |

The conditional result of less than 60 min cannot be rewritten as a fixed charging time for all users. The 15-year service life is neither runtime per charge nor an observed average battery life in clinical follow-up. The website does not provide this model's complete battery capacity, wireless power-transfer efficiency, or temperature-rise test data, and this node does not infer these quantities from charging time.

## Interface and Conditions of Use

- Energy interface: Clarify internal battery or storage element, each power rail, loads, and operating modes; record peak and average power separately. Energy requirements of different stimulation and recording configurations cannot be mixed.
- External power interface: Check model compatibility between external accessories and the implant, specified use conditions, status indications, and anomaly handling. Compatibility cannot be assumed from appearance, coil frequency, or general wireless-charging standards.
- Trans-tissue interface: Preserve implant packaging, receiving components, and related propagation conditions. Position and tissue changes can affect coupling, but specific operating conditions must be determined by device documentation and professional teams.
- Charging and storage interface: Record charging status, SOC estimate, charging failures, available runtime, and long-term changes, distinguishing storage problems from wireless-power-link problems.
- Thermal-management interface: Heat-related evidence for external accessories, implanted electronics, and tissue must be considered separately; a single temperature-sensor reading does not represent all tissue temperatures.
- Data and control interface: Powering and telemetry can affect each other. Record device operating state, neural-data quality, and availability of control functions during powering.
- Fault and maintenance interface: Clarify risks of power interruption, energy depletion, monitoring anomalies, and state failure. Charging, repair, and replacement involving an implant must follow professional requirements; unverified charger substitution is not performed.

Source: (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors; Medtronic, accessed 2026, Percept RC; FDA, 2021, Implanted BCI Guidance).

## Relationship to Brain–Computer Interfaces

### Energy Demands of Recording, Stimulation, and Telemetry

The energy-management module of an implanted brain–computer interface (BCI) does not decode neural activity directly but determines whether each function can operate continuously. High-bandwidth recording may require continuous sampling, digital processing, and communication; closed-loop stimulation additionally requires stimulation output and necessary sensing-control loads. Because actual power consumption can vary with tasks and device states, the nominal power of a single component is insufficient to describe long-term system use.

| BCI function | Power-module responsibility | Separately evaluated content |
| --- | --- | --- |
| Neural recording | Maintains power required by recording front end and data processing. | Noise, ripple, runtime, and data quality. |
| Wireless telemetry | Powers the corresponding transmit, receive, and processing functions. | Average load, communication interruption, and data integrity. |
| Neural stimulation | Provides required energy for stimulation output and related monitoring. | Output capability, control state, and fault risk. |
| Closed-loop control | Supports joint operation of sensing, computation, and actuation. | Concurrent loads, real-time performance, and abnormal states. |
| Long-term home use | Supports runtime or energy replenishment and status management. | Use burden, availability, and real interruption events. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Barbruni et al., 2020, IEEE Trans. Biomed. Circuits Syst.; Jakobs et al., 2020, J. Neurosurg.).

### Technical Feasibility and Long-Term Use

Full implantation does not mean no external device or user involvement is needed. Some systems still require an external charger, receiver, or continuous-power component. The benefit of reducing battery-replacement need may come with charging operations and care burden; battery-free designs can reduce the size and lifetime constraints of internal storage elements but may increase dependence on stable external power.

The technical performance and long-term real-world usability of neural recording and stimulation systems need separate evaluation. Whether users can complete charging, whether caregiver assistance is needed, and whether charging failure can cause therapy interruption are all meaningful system metrics, not substitutes for pure circuit efficiency (Jakobs et al., 2020, J. Neurosurg.).

## Performance Verification and Research Evidence

### Engineering and Animal Validation of a Fully Implanted Broadband Recording Prototype

Yin et al. (2013) integrated 100-channel recording, a rechargeable battery, and inductive powering in a hermetic device, performed bench tests, and reported more than one year of chronic study observation in freely moving animals. This result supports the technical feasibility of integrating energy management and telemetry in a complex wireless neural-recording system, but provides no evidence of long-term human powering or clinical use, nor an independent performance guarantee for inductive charging under all implant conditions. Complete charging thermal data and long-term failure statistics per device were not obtained (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.).

### Battery-Free Ultrasound Powering and Neural Recording

Seo et al. (2016) developed millimeter-scale neural-dust devices powered by ultrasound and communicating via backscatter, obtaining EMG and peripheral nerve electrical signals in anesthetized rats. This study shows that direct wireless powering combined with passive backscatter can constitute a specific neural interface without an implanted battery.

This evidence differs from validation of transcutaneous wireless charging of a rechargeable battery. Animal peripheral nerve recording cannot be directly generalized to safe, continuous powering or high-channel data rates for human deep-brain interfaces. This article verifies the formal abstract and journal research summary; detailed acoustic-pressure, sound-field, and output-power tests were not reviewed, and no specific human operating parameters are given (Seo et al., 2016, Neuron).

### Multicenter Real-Use Study of a Rechargeable Neurostimulator

The Multi Recharge Trial by Jakobs et al. was published online in 2019 and included in the Journal of Neurosurgery in 2020. The study analyzed survey data returned by 195 patients with movement disorders, focusing on charging convenience, user confidence, charging burden, and related events.

| Parameter or metric | Value / range and unit | Model and test conditions | Value type | Source |
| --- | --- | --- | --- | --- |
| Data included in analysis | 195 patients | Returned questionnaires were 66.1% of those sent | Study sample | (Jakobs et al., 2020, J. Neurosurg.) |
| Mean implant time | 40.3 months | At survey time | Study reported value | Same as above |
| Mean weekly charging time | 122 min/wk | Study-defined charge burden | Study result | Same as above |
| Confident about charging | 93.8% | User reported | Study result | Same as above |
| Had experienced charging failure | 8.7% | Patient reported | Study result | Same as above |
| Therapy interruption due to charging failure | 3.6% | Patient reported | Study result | Same as above |
| Charging assisted by caregiver | 12.3% | Situation described in abstract | Study result | Same as above |

This study is an evaluation of rechargeable DBS use in patients with different movement disorders, not a laboratory efficiency test of a single charging hardware, nor a dedicated study of Percept RC B35300. Questionnaire return was incomplete, and results may be affected by response and population selection; the average charging time cannot be used to infer normal charging needs for any individual patient or any model.

The authors also reported that Parkinson's disease patients had lower charging-convenience scores than dystonia patients. This indicates that patient functional status and use burden can affect the real-world usability of a rechargeable system, and user experience cannot be assessed using device nominal life alone (Jakobs et al., 2020, J. Neurosurg.).

### Layered Verification and Metric Correspondence

| Evidence level | Object evaluated | Insufficient alone to prove |
| --- | --- | --- |
| Storage and power bench | Capacity, output, ripple, conversion, and protection states. | Actual trans-tissue charging capability. |
| Energy-coupling bench | Input/output power, distance, posture, and efficiency. | Real tissue exposure and clinical safety. |
| Tissue phantom and thermal study | Propagation, absorption, and temperature rise under specific conditions. | Individual long-term human safety. |
| Complete implant system | Concurrent powering with recording, telemetry, and stimulation. | Long-term human compliance or clinical efficacy. |
| Chronic animal and human studies | Continuous operation, events, and actual use in specific configurations. | Universal performance of all architectures and products. |
| Human use survey | Charging convenience, use burden, and interruptions. | Efficiency and failure mechanisms of a single circuit or coil. |

Source: (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Jakobs et al., 2020, J. Neurosurg.). The table is a verification framework organized from available material, not a report of tests actually performed.

## Safety, Reliability, and Limits of Applicability

| Risk or limitation | Mechanism and applicable boundary |
| --- | --- |
| Tissue and device temperature rise | Can arise from tissue absorption, receiver loss, packaging, or external accessories; consider actual time and measurement points. |
| Battery aging and capacity decline | Affects charging frequency, runtime, and service life; specific behavior depends on device. |
| Storage or charging anomaly | Overcharge, internal faults, and other risks require evaluation per specific energy system. |
| Power interruption | Can affect normal function in directly powered systems and implants with insufficient energy. |
| Position and coupling changes | Can alter available power, conversion losses, and charging time. |
| Powering and recording interference | Power ripple, electromagnetic, or acoustic coupling can affect weak-signal measurement. |
| Packaging and material degradation | Can affect insulation, hermeticity, energy management, and long-term reliability. |
| Use burden and charging failure | Human studies have reported charging failure and therapy interruption; distinguish product from patient situations. |
| External accessory compatibility | General wireless-charging devices are not automatically suitable for implantable medical devices. |
| MRI and other electromagnetic environments | Must be checked against the complete implant combination and specified conditions; compatibility cannot be inferred from charging method. |

Source: (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.; Khan et al., 2020, Sensors; Jakobs et al., 2020, J. Neurosurg.; ISO, 2017, ISO 14708-3; FDA, 2021, Implanted BCI Guidance).

ISO 14708-3:2017 applies to active implantable medical devices intended for electrical stimulation of the central or peripheral nervous system; the catalog shows reaffirmation in 2026. Its public scope states that the described tests are type tests. This standard is not a standalone safety proof for all research battery-free recorders or arbitrary wireless-charging modules. The FDA 2021 implanted-BCI guidance addresses non-clinical and clinical study considerations for implanted BCI related to patients with paralysis or amputation; the applicable scope of the two must be judged by device use.

This article obtained only the public scope of the standards, research abstracts and portions of the body text, and vendor model webpages. Complete charging-protection tests, product-specific tissue thermal-safety data, or certification reports were not obtained. It cannot claim the listed devices satisfy all implant-safety requirements, nor does it provide human power levels, coil design, charging-control parameters, or implantation/modification schemes. Actual device charging and maintenance follow the official instructions and professional guidance for the corresponding model.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Agarwal et al., 2017, IEEE Rev. Biomed. Eng.) | Kush Agarwal, Rangarajan Jegadeesan, Yong-Xin Guo, Nitish V. Thakor. Wireless Power Transfer Strategies for Implantable Bioelectronics | IEEE Reviews in Biomedical Engineering 10, 136–161 | [DOI](https://doi.org/10.1109/RBME.2017.2683520) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/28328511/) | Academic review; abstract | Inductive, capacitive, ultrasound, midfield and far-field powering, and safety tradeoffs. |
| (Khan et al., 2020, Sensors) | Sadeque Reza Khan, Sumanth Kumar Pavuluri, Gerard Cummins, Marc P. Y. Desmulliez. Wireless Power Transfer Techniques for Implantable Medical Devices: A Review | Sensors 20(12), 3487 | [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC7349694/) | Academic review; abstract and bibliographic information | Implant receiver size, distance, efficiency, tissue safety, and multiple powering architectures. |
| (Barbruni et al., 2020, IEEE Trans. Biomed. Circuits Syst.) | Gian Luca Barbruni, Paolo Motto Ros, Danilo Demarchi, Sandro Carrara, Diego Ghezzi. Miniaturised Wireless Power Transfer Systems for Neurostimulation: A Review | IEEE Transactions on Biomedical Circuits and Systems 14(6), 1160–1178 | [DOI](https://doi.org/10.1109/TBCAS.2020.3038599) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/33201828/) | Academic review; abstract | Inductive, ultrasound, and capacitive coupling for micro-neurostimulators and miniaturization constraints. |
| (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.) | Ming Yin et al. A 100-Channel Hermetically Sealed Implantable Device for Chronic Wireless Neurosensing Applications | IEEE Transactions on Biomedical Circuits and Systems 7(2), 115–128 | [DOI](https://doi.org/10.1109/TBCAS.2013.2255874) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/23853294/) | Research prototype; abstract and parts of body | 200 mAh battery, inductive charging, separate telemetry, packaging, and chronic animal observation. |
| (Seo et al., 2016, Neuron) | Dongjin Seo et al. Wireless Recording in the Peripheral Nervous System with Ultrasonic Neural Dust | Neuron 91(3), 529–539 | [DOI](https://doi.org/10.1016/j.neuron.2016.06.034) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/27497221/) | Original animal study; abstract | Battery-free ultrasound powering and backscatter; anesthetized rats, not human. |
| (Medtronic, accessed 2026, Percept RC) | Medtronic. Percept RC neurostimulator | U.S. official model webpage, accessed 2026-12-08 | [Website](https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/deep-brain-stimulation/electrical-stimulation-systems/percept-rc-neurostimulator.html) | Manufacturer material | B35300, conditional charging time, and nominal service life. |
| (Jakobs et al., 2020, J. Neurosurg.) | Martin Jakobs et al. A multicenter, open-label, controlled trial on acceptance, convenience, and complications of rechargeable internal pulse generators for deep brain stimulation: the Multi Recharge Trial | Journal of Neurosurgery 133(3), 821–829; online 2019, volume 2020 | [DOI](https://doi.org/10.3171/2019.5.JNS19360) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/31419794/) | Multicenter human survey study; abstract | 195 people, charging burden, failure, and therapy interruption; not a model-specific independent charging test. |
| (ISO, 2017, ISO 14708-3) | ISO 14708-3:2017 Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators | 2nd edition; reaffirmed 2026 | [Official catalog](https://www.iso.org/standard/60539.html) | Public standard scope | Applicable scope of implantable neurostimulators and type-test nature; full text not obtained. |
| (FDA, 2021, Implanted BCI Guidance) | U.S. FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, May 2021 | [Official guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Public scope of regulatory guidance | Background on non-clinical and clinical validation of implanted BCI; not device approval. |
