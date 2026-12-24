---
publish: true
type: hardware
title: Percutaneous Connectors and Fully Implanted Connection Modules
description: Connection hardware that crosses the skin or package boundary in implanted neural interfaces, covering percutaneous pedestals, implant headers, hermetic feedthroughs, internal interconnects, wireless data and power interfaces, long-term reliability, and human study evidence.
aliases:
- Percutaneous connector
- Percutaneous pedestal
- Fully implanted interconnect module
- Hermetic feedthrough
- 植入式神经接口连接模块
review_status: needs_review
agent: GPT-6.2
---

# Percutaneous Connectors and Fully Implanted Connection Modules

> **One-sentence introduction:** Percutaneous connectors and fully implanted connection modules are hardware that carries signals, energy, or mechanical connections between neural electrodes, implanted electronics, and external devices. Percutaneous connections have a physical pathway through the skin, while fully implanted implementations keep long-term connection structures inside the body and can exchange information with external devices via wireless telemetry or other interfaces with no permanent transcutaneous pathway (Dalrymple et al., 2025, Bioelectron. Med.; Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Vansteensel et al., 2016, N. Engl. J. Med.).

## Quick Understanding

Implanted brain–computer interfaces need not only electrodes, but also modules that pass electrode outputs to amplification, digitization, stimulation, or communication modules. Traditional research platforms can route electrode leads out through the skin via a head-fixed percutaneous pedestal, giving external electronics the corresponding electrical connection. Fully implanted solutions can place connection, recording, and telemetry electronics below the skin, avoiding a long-term open transcutaneous connection port, but introduce constraints in internal sealing, energy, wireless communication, thermal management, and maintenance.

Percutaneous connection, hermetic feedthrough, and wireless communication are concepts at different levels: a hermetic feedthrough can exist inside a fully implanted device or be used in other packaging forms; a percutaneous pedestal with wireless transmission capability is still a percutaneous solution and cannot be called fully implanted merely because the external signal cable has been removed (Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.).

## Device Definition and Function

This node places two long-term connection architectures under the same hardware topic, focusing on connection modules and their physical boundaries. It is not a review of implantation surgery methods, all wireless communication technologies, or complete implant systems.

| Object | Function and boundary |
| --- | --- |
| Percutaneous pedestal | Has a physical structure crossing the skin, supporting connection of implanted leads to external accessories. |
| External mating connector | Mates with the pedestal and can connect to external amplifiers, headstages, or wireless transmitter modules. |
| Implant header | Provides connection between leads and implanted electronic modules inside the body; not equivalent to a transcutaneous interface. |
| Hermetic feedthrough | Provides a conductive path across an insulating and sealed package boundary. |
| Internal interconnect | Includes wire bonds, soldered connections, flexible circuits, etc., connecting electrodes, feedthroughs, and electronics. |
| Implantable wireless telemetry module | Supports transmission of data or control information across tissue; does not necessarily carry power. |
| Wireless power or charging module | Transfers energy across tissue into the implant; may share structures with telemetry or use different ones. |
| IPG | An implanted module that generates stimulation pulses, possibly including a header, feedthroughs, and telemetry components. |
| Neural recording cable | Handles conductive or digital signal transmission; need not contain transcutaneous or across-hermetic-package structures. |

Source: (Dalrymple et al., 2025, Bioelectron. Med.; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Vansteensel et al., 2016, N. Engl. J. Med.).

"Fully implanted connection module" is a descriptive collective term in this node, not a claim that a standardized commercial product category with unified technical specifications exists. Fully implanted means the long-term implanted portion lies below the skin; external receivers, power equipment, computers, programmers, or positioning accessories may still exist. This note does not include short-term percutaneous connections, all subcutaneous ports, and implantable medical device connectors under one structural definition.

## Physical Structures and Operating Principles

### Components of Percutaneous Connection

| Component | Effect and engineering constraints |
| --- | --- |
| Implant-side lead or flexible interconnect | Carries neural electrode signals to the connection module; insulation and stress transfer should be considered. |
| Pedestal body | Supports electrical and mechanical connections and forms the long-term structure crossing the skin. |
| Fixation structure | Maintains the relative position of the pedestal to the corresponding tissue or bone structure; specific form depends on device design. |
| Conductive contacts and insulating spacers | Provide independent or shared electrical paths; constrained by density, contact resistance, and crosstalk. |
| External mating part | Supports connection of verified external electronic modules to the pedestal. |
| Protective and strain-relief structures | Perform protection, reduce mechanical load, or maintain connection state as designed. |
| Skin–device interface | Has unique risks related to disruption of the tissue barrier, local irritation, and long-term maintenance. |

Source: (Rubin et al., 2023, Neurology; Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Dalrymple et al., 2025, Bioelectron. Med.). The table is a functional abstraction; not all pedestals use the same mechanical structures, fixation methods, or materials.

A percutaneous architecture can keep some complex electronics outside the body, facilitating device replacement, research configuration, and higher-channel-count recording. At the same time, external module mass, connection and disconnection processes, and external loads can affect long-term fixation and skin condition. Whether features such as safe detach, capping, water resistance, or a specific connection lifespan exist should be supported by specific model documentation and cannot be inferred directly from the name "percutaneous pedestal."

### Fully Implanted Connection and Package Boundaries

In a typical fully implanted recording system, electrodes connect to implanted electronics via internal interconnects; the electronics perform amplification, digitization, or signal processing, then exchange information with external receiving devices via telemetry. Implanted circuits can be placed in a hermetic housing or suitable packaging structure; some designs use detachable implanted wire connections, while others use non-detachable permanent connections.

| Level | Engineering role |
| --- | --- |
| Electrodes and internal leads | Receive neural electrical signals or deliver stimulation output. |
| Implant header or permanent interconnect | Establishes the electrical path between external electrode leads and electronics inside the package. |
| Hermetic feedthrough assembly | Allows conductors to cross a sealed wall while maintaining required insulation and sealing. |
| Hermetic housing and sealing joints | Protects circuits from body fluid and ionic environments. |
| Electronics inside the package | Performs recording, stimulation, control, power management, and other functions. |
| Wireless window, antenna, or coil | Supports cross-tissue data or energy exchange in the corresponding designs. |
| External receiving, power, or control accessories | Establish verified functional cooperation with the implanted device. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Dalrymple et al., 2025, Bioelectron. Med.).

Housing materials, feedthrough insulation materials, conductor materials, and lead jackets perform different tasks. A titanium housing can provide rigidity and hermetic packaging; materials such as ceramics can provide electrical insulation around conductive paths; dielectric windows such as sapphire can support electromagnetic field passage in specific designs. The compatibility or sealing characteristics of one material cannot be directly equated with the biocompatibility and lifetime of the entire device (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Yang et al., 2020, Front. Bioeng. Biotechnol.).

### Hermetic Feedthroughs, Headers, and Flexible Interconnects

The core constraint of a hermetic feedthrough is to preserve conductive paths where electrical continuity is needed while limiting the passage of body fluid, gas, and moisture across the package boundary. Conductor-to-insulator joints, insulator-to-housing joints, and other sealing seams of the housing can all affect the leakage characteristics of the complete package.

A header performs connection of leads to the device and corresponding mechanical retention. Even if a header has liquid protection, it cannot automatically be considered equivalent to an independent hermetic electronics cavity. High-density feedthroughs must also handle internal and external line fan-out, bonding, stress, and electrical isolation.

| Typical material or structure | Responsibility and limitation |
| --- | --- |
| Metal housing such as titanium | Mechanical support and electronics packaging; may affect wireless electromagnetic field propagation. |
| Ceramics such as alumina | Provide insulation, feedthrough structures, and part of the package wall function. |
| Conductive materials such as platinum and platinum–iridium | Used for specific feedthroughs or interconnects; not equivalent to electrode allowable stimulation material ratings. |
| Flexible polymer circuits and insulation layers | Provide routing, flexibility, and insulation; long-term moisture permeation and interface stability require separate evaluation. |
| Brazing, soldering, and bonding interfaces | Establish mechanical or electrical connections; joint reliability must be verified for specific materials and processes. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Yang et al., 2020, Front. Bioeng. Biotechnol.; Suaning et al., 2026, J. Biomed. Mater. Res. B).

Flexible encapsulation and hermetic sealing are not synonyms. Yang et al.'s review notes that polymer packaging has advantages in flexibility and processing, but its moisture and gas permeation behavior differs from traditional metal or ceramic sealed cavities. Suaning et al.'s 2026 feedthrough study also explicitly distinguishes material interfaces that serve as hermetic barriers from polymers used for structure, insulation, or surface coating. Long-term hermetic performance cannot be presumed from a material being called "waterproof."

### Electrical Connection, Parasitic Parameters, and Signal Integrity

For a simplified, linear, low-frequency series conductive path, the sum of several path resistances can be expressed as

$$
R_{\mathrm{path}}=R_{\mathrm{lead}}+R_{\mathrm{contact}}+R_{\mathrm{feedthrough}}+R_{\mathrm{internal}}
$$

with units of Ω. Real devices also have contact nonlinearity, frequency dependence, capacitance, insulation leakage, and multi-path coupling; path resistance must not be confused with electrode–tissue impedance.

For simplified coupling through parasitic capacitance $C_m$ (F) between adjacent lines, the capacitive current is

$$
i_m=C_m\frac{d(v_1-v_2)}{dt}
$$

where $v_1-v_2$ is the potential difference between adjacent lines (V) and $i_m$ is the coupled current (A). This expression assumes a fixed capacitance and only illustrates that rapidly changing potentials may introduce interference through parasitic paths. When stimulation outputs and weak neural recording lines coexist in high-density interconnects, coupling and recording recovery capability require particular evaluation.

In a simplified ohmic insulation model, leakage current satisfies $I_{\mathrm{leak}}=V/R_{\mathrm{ins}}$; real wet-state insulation may have electrochemical and nonlinear behavior. Low contact resistance does not prove high insulation resistance, and a single normal on/off cycle does not prove long-term connection reliability. Open circuits, short circuits, intermittent connections, and electrode physiological changes in neural recording can present as similar signal abnormalities and need to be distinguished at the system level (Dalrymple et al., 2025, Bioelectron. Med.; Suaning et al., 2026, J. Biomed. Mater. Res. B).

### Hermeticity and Reliability Evaluation

Hermetic leak rate is usually expressed as a quantity corresponding to a specified gas, pressure differential, and test method, for example atm·cm³/s. When reporting a value, the gas type, detection method, object under test, and criterion must be retained together; the resolution of the test equipment must not be written as a measured device value.

For the same influx amount, a device with smaller internal free volume may undergo faster changes in its internal environment. Real lifetime is also affected by initial moisture content, gas and moisture transport mechanisms, temperature, material adsorption, aging of sealing interfaces, and failure criteria. Passing a helium leak test does not directly prove decades of in vivo reliability, and lifetime estimates for rigid hermetic cavities cannot be applied unconditionally to polymer packages.

In their high-channel-count packaging study, Suaning et al. (2026) used helium leak testing to evaluate a specific sealing structure composed of alumina, platinum, and titanium. The $2\times10^{-8}$ atm·cm³/s listed in their main text is one of the pass criteria described in that study, not a universally allowed leak rate for all neural implants. This note does not rewrite that criterion into an acceptance limit for other products.

### Relationship Between Wireless Transmission and Implant Connection

A wireless link transfers some responsibilities of electrical connection at the skin boundary to electromagnetic or other energy-coupling mechanisms. A recording system can digitize signals near the electrodes and encode, transmit, and receive the data. Wireless transmission has constraints in link distance, tissue attenuation, posture, interference, and data integrity.

If the number of recording channels is $N$, the sampling rate per channel is $f_s$ (S/s), and the number of bits per sample is $b$ (bit), the raw sample data rate excluding protocol overhead and compression is:

$$
R_{\mathrm{raw}}=N f_s b
$$

in bit/s. This is not the wireless physical-layer rate; synchronization, checksums, coding, and other data increase actual transmission overhead, while compression or feature extraction can reduce the transmitted volume. Continuous availability of raw waveforms, sampling synchronization, and wireless packet loss all need verification in the corresponding system.

Wireless power and data transmission can use different frequency bands and coupling structures. Package electromagnetic windows, antenna positions, and the tissue environment alter link performance; power transfer, internal heating, and data reliability should be evaluated separately. Fully implanted does not mean no external equipment is needed, nor unlimited communication distance or no maintenance (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Vansteensel et al., 2016, N. Engl. J. Med.).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions and significance |
| --- | --- | --- |
| Number of connection contacts and feedthroughs | count | Distinguish signal, reference, energy, and other paths. |
| Contact density and pitch | contacts/cm², mm | Specify measured area and array definition. |
| Contact and path resistance | Ω | Indicate measurement points, excitation, temperature, and connection state. |
| Insulation resistance and leakage | Ω, A | State wet-state, aging, and abnormal conditions. |
| Parasitic capacitance and crosstalk | F, dB, etc. | Indicate measurement frequency, paths, and adjacent configuration. |
| Mechanical retention and fatigue | N, cycle count | Distinguish detachable connections, permanent interconnects, and fixtures. |
| Hermetic leak rate | atm·cm³/s, etc. | Specify gas, test method, cavity, and criterion. |
| Package volume and mass | cm³, g | Distinguish the connection module from the whole implanted device. |
| Wireless data rate, bit error rate, packet loss rate | bit/s, ratio | Indicate link configuration and test environment. |
| Skin and tissue interface state | clinical observations, event counts | Specify sample, time, severity, and event definition. |
| Functional continuity and maintenance | time, events | Distinguish connection life, device life, and clinical use time. |

Source: (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Suaning et al., 2026, J. Biomed. Mater. Res. B; Rubin et al., 2023, Neurology; FDA, 2021, Implanted BCI Guidance).

### Fully Implanted Research Prototype: 100-Channel Hermetic Neural Recording Device

Yin et al. (2013) reported a long-term wireless neural recording device whose internal electronics were located in a titanium housing with a sapphire electromagnetic window, connected to an intracortical microelectrode array through a high-density hermetic feedthrough.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Parallel recording channels | 100 | Research device | Research structure | (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.) |
| Recording band | 0.1 Hz–7.8 kHz | Recording chain reported in the paper | Research specification | Ibid. |
| Hermetic feedthrough pins | 100 | Custom high-density feedthrough | Research structure | Ibid. |
| Wireless data rate | 48 Mbit/s | Manchester-encoded data link reported in the paper | Research specification | Ibid. |
| Receiver sensitivity | −77.7 dBm | Custom receiver, 48 Mbit/s, BER 10⁻⁸ | Research measurement | Ibid. |
| Chronic validation | over 1 year | Porcine and primate animal tests at time of publication | Research observation | Ibid. |

Receiver sensitivity is not the input sensitivity of an implanted neural electrode. In this prototype, the number of recording channels and feedthroughs were both 100 and cannot be generalized as a one-to-one correspondence for all implant systems. Chronic animal testing supports technical feasibility and is not evidence of long-term human safety or clinical approval.

### High-Density Feedthrough and Packaging Research: The Phoenix99 Example

Suaning et al. (2026) studied high-density packaging and interconnects for active implantable medical devices, using a 99-channel visual neuroprosthesis as an example.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Feedthrough density | approx. 250 contacts/cm² | Packaging and interconnect method proposed in the paper | Research-reported value | (Suaning et al., 2026, J. Biomed. Mater. Res. B) |
| Interconnect impedance | less than 5 mΩ | Path from electronics connection pad to electrode, per abstract definition | Research result | Ibid. |
| Bond strength | approx. 10 MPa | Interconnect described in the paper | Research result | Ibid. |
| Example stimulation channels | 99 | Phoenix99 visual neuroprosthesis | Research design | Ibid. |

This impedance is not electrode–tissue impedance, and bond strength is not the allowable pull load of the entire device. This note verified the formal abstract and main text related to materials and hermeticity testing, and did not copy all sample statistics, process tolerances, or inspection procedures from that study as universal specifications.

### Percutaneous Wireless Research Architecture

In a 192-electrode intracortical BCI, Simeral et al. (2021) replaced the external signal cable with a wireless transmitter mounted on the percutaneous interface. The paper compared communication performance in wired and wireless states and examined bit errors, packet loss, and neural signal recovery. Because the study retained the percutaneous pedestal, it is a percutaneous wireless solution rather than fully implanted.

This note did not obtain complete mechanical drawings, contact ratings, retention forces, or independent fatigue test reports for the pedestal as a single component, so connector pin counts or specific contact pitches are not inferred from the electrode count (Simeral et al., 2021, IEEE Trans. Biomed. Eng.).

## Interfaces and Conditions of Use

- Electrode-side interface: Record the connection path, channel mapping, reference, insulation state, and corresponding device version; electrode contacts and pedestal pins are not always one-to-one.
- External connection interface: Mating accessories for a percutaneous pedestal must be checked for compatibility against approved research or device instructions; laboratory general-purpose connectors must not be treated as directly usable on humans.
- Package interface: Retain separate material, reliability, and electrical inspection information for implant headers, feedthroughs, and package joints.
- Mechanical and tissue interfaces: Long-term loads, relative motion, and tissue state affect connection reliability; external module weight and forces on implanted leads require system-level evaluation.
- Data and power interfaces: Verify wireless mode, available data types, external devices, power state, and data-interruption handling; normal wireless communication does not mean all electrode channels are normal.
- Maintenance interface: Long-term tissue interfaces of percutaneous structures and energy and fault management of fully implanted structures have different requirements and should be handled by professional teams under approved protocols.
- Record traceability: Preserve actual hardware versions, channel continuity, event times, signal quality, device anomalies, and follow-up information, distinguishing discovered faults from presumed causes.

Source: (FDA, 2021, Implanted BCI Guidance; Dalrymple et al., 2025, Bioelectron. Med.; Rubin et al., 2023, Neurology; Simeral et al., 2021, IEEE Trans. Biomed. Eng.). This note does not provide procedures for self-treating percutaneous wounds, manufacturing connectors, or implanting, removing, or repairing devices.

## Relationship to Brain–Computer Interfaces

Connection modules establish usable paths between neural electrodes and acquisition or stimulation electronics. BCI signal quality, number of usable channels, and continuous operating capability can be affected by connections and packaging, but connection modules cannot perform neural decoding on their own.

| Architecture | Main role in BCI | Must be verified separately |
| --- | --- | --- |
| Percutaneous wired | Connects external neural recording and processing equipment. | Connection reliability, external mechanical constraints, recording quality, and skin condition. |
| Percutaneous wireless | Reduces external signal cables connected to remote equipment. | Percutaneous risks remain; wireless data quality and energy verified separately. |
| Fully implanted with internal interconnects and wireless telemetry | Maintains long-term hardware connections below the skin, exchanging data non-physically across the skin. | Hermeticity, energy, heat, wireless, and long-term use conditions. |

Source: (Simeral et al., 2021, IEEE Trans. Biomed. Eng.; Vansteensel et al., 2016, N. Engl. J. Med.; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.).

Reducing external cables can improve operability in some use scenarios but cannot by itself predict communication rate or neural decoding accuracy. Fully implanted also cannot by itself guarantee autonomous use: external antenna positioning, computing devices, caregiving support, and disease progression can all affect real usability.

## Performance Validation and Research Evidence

### Safety Record of the BrainGate Percutaneous Interface

Rubin et al. (2023) reported interim safety results from the prospective, open-label, non-randomized feasibility study of the BrainGate neural interface system.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Implanted participants | 14 | Enrolled 2004–2021 | Research sample | (Rubin et al., 2023, Neurology) |
| Mean implantation time | 872 d | This cohort | Research-reported value | Ibid. |
| Cumulative safety observation | 12,203 d | Safety experience described in the paper | Research-reported value | Ibid. |
| Device-related adverse events | 68 | Including differing severity | Event count | Ibid. |
| Device-related serious adverse events | 6 | Subset of the 68 above | Event count | Ibid. |

The most common device-related adverse event in the study was skin irritation around the percutaneous pedestal; the study reported no observed intracranial infection, device removal due to safety events, device-related death, or permanently increased disability as described outcomes. This cannot be interpreted as all percutaneous devices being free of infection risk; event counts are not the number of affected patients. The authors classified the evidence as Class IV, and a non-randomized study cannot be used to establish the relative safety of percutaneous versus fully implanted architectures.

### External Cable Replacement and Wireless Data Quality

Simeral et al. (2021) evaluated a percutaneous wireless intracortical BCI in two participants with tetraplegia, comparing screen-based target selection tasks under wired and wireless conditions and reporting comparable task communication bit rates in the two configurations. The study also reported a case of continuous 24 h dual-array recording at home for one participant.

The task communication bit rate here is BCI behavioral performance, not the physical data rate of the wireless link. "24 h continuous recording" is the research time window in that case and cannot be extrapolated to mean that all use periods were free of packet loss, human assistance, or power management.

### Home Use of a Fully Implanted BCI

Vansteensel et al. (2016) used a fully implanted BCI in one participant with advanced amyotrophic lateral sclerosis (ALS), configured with subdural electrodes over the motor cortex and a subcutaneous transmitter device. The participant could communicate using automated decoding and spelling software. In 44 spelling tests during research visits, accuracy was reported as 89 ± 6%; with word prediction, the paper reported approximately 33 s per letter. Home use still required the cooperation of an external antenna and receiving equipment.

In 2024, the same team published a seven-year longitudinal report on this participant: nearly six years after implantation, home use began to decline, accompanied by reduced accuracy of click commands; use of the BCI was finally stopped in March 2023. This follow-up illustrates the possibility of long-term support of autonomous communication by a fully implanted system, and also shows that neurological disease progression, signal changes, caregiving communication, and overall system usability can affect the endpoint of use. The final discontinuation cannot be directly attributed to connection module failure, nor can the seven-year observation be called independent proof that every implanted component functioned without failure for seven years (Vansteensel et al., 2016, N. Engl. J. Med.; Vansteensel et al., 2024, N. Engl. J. Med.).

### Validation Hierarchy

| Level | Evaluations it can support | Cannot directly replace |
| --- | --- | --- |
| Material and seal testing | Material, leakage, insulation, and joint characteristics. | Long-term clinical reliability of the whole device. |
| Connection and mechanical bench | Electrical paths, contact stability, mechanical durability. | Long-term tissue-interface reaction. |
| Wireless link testing | Data rate, bit errors, distance, and performance in specific environments. | BCI task capability. |
| Chronic animal studies | Sustained performance for specific animals and device configurations. | Human clinical safety. |
| Human feasibility and follow-up | Actual use, events, and functional changes. | Randomized controlled comparisons between architectures. |

Source: (FDA, 2021, Implanted BCI Guidance; Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.; Rubin et al., 2023, Neurology; Vansteensel et al., 2024, N. Engl. J. Med.).

## Safety, Reliability, and Limitations

| Risk or limitation | Engineering and clinical boundary |
| --- | --- |
| Percutaneous interface irritation and infection | Unique risk of long-term transcutaneous pathways; event definitions and follow-up conditions must be retained. |
| Fixation or connection failure | Can change mechanical loads, signal stability, or tissue state. |
| Lead fracture or intermittent connection | Can cause channel abnormalities or signal loss; cannot be localized from decoding performance alone. |
| Fluid ingress and corrosion | Affects electronics inside and outside the package, insulation, and interconnects. |
| Electrical crosstalk and leakage | High-density paths or degraded insulation can affect recording and stimulation. |
| Wireless interruption or energy failure | Can alter data availability and device function, requiring system-specific risk analysis. |
| Thermal and electromagnetic environments | Wireless power, communication, and other device combinations require corresponding safety evaluation. |
| Maintenance and replacement | Fully implanted reduces persistent transcutaneous openings but does not mean no professional intervention is needed at failure. |
| Extrapolation of long-term evidence | Animals, single human cases, and non-randomized cohorts all have clear evidence boundaries. |

Source: (Dalrymple et al., 2025, Bioelectron. Med.; Rubin et al., 2023, Neurology; Vansteensel et al., 2024, N. Engl. J. Med.; FDA, 2021, Implanted BCI Guidance).

The FDA 2021 implanted BCI guidance addresses non-clinical testing and clinical study considerations for devices related to patients with paralysis or amputation. This note verified the official guidance page and its scope and does not claim that all connection modules meet the guidance recommendations or have marketing authorization. Compatibility, sealing tests, complete biocompatibility evaluation, and regulatory status must be verified for actual models and versions.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Dalrymple et al., 2025, Bioelectron. Med.) | Ashley N. Dalrymple et al. Overcoming failure: improving acceptance and success of implanted neural interfaces | Bioelectronic Medicine 11, 6 | [DOI](https://doi.org/10.1186/s42234-025-00168-7) | Review; abstract and body text excerpts | Connections, packaging, leads, and failure mechanisms. |
| (Yang et al., 2020, Front. Bioeng. Biotechnol.) | Weiyang Yang, Yan Gong, Wen Li. A Review: Electrode and Packaging Materials for Neurophysiology Recording Implants | Frontiers in Bioengineering and Biotechnology 8, 622923; online January 2021 | [DOI](https://doi.org/10.3389/fbioe.2020.622923) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7873964/) | Review; abstract and body text excerpts | Packaging materials and polymer permeation constraints; cited by journal volume year. |
| (Yin et al., 2013, IEEE Trans. Biomed. Circuits Syst.) | Ming Yin et al. A 100-Channel Hermetically Sealed Implantable Device for Chronic Wireless Neurosensing Applications | IEEE Transactions on Biomedical Circuits and Systems 7(2), 115–128 | [DOI](https://doi.org/10.1109/TBCAS.2013.2255874) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC3904295/) | Research prototype; abstract and body text excerpts | 100 feedthroughs, recording and telemetry specifications, animal validation. |
| (Suaning et al., 2026, J. Biomed. Mater. Res. B) | Gregg Suaning et al. Establishment of High Channel-Count Packaging in Active Implantable Medical Devices for Neuroprosthesis | Journal of Biomedical Materials Research Part B: Applied Biomaterials 114(3), e70040 | [DOI](https://doi.org/10.1002/jbm.b.70040) | Original hardware study; abstract and main text | High-density feedthroughs, interconnect impedance, bonding, and specific hermeticity test conditions. |
| (Rubin et al., 2023, Neurology) | Daniel B. Rubin et al. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System | Neurology 100(11), e1177–e1192 | [DOI](https://doi.org/10.1212/WNL.0000000000201707) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/36639237/) | Non-randomized human study; abstract | 14 people, cumulative safety observation, and event counts; not a direct comparison between architectures. |
| (Simeral et al., 2021, IEEE Trans. Biomed. Eng.) | John D. Simeral et al. Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia | IEEE Transactions on Biomedical Engineering 68(7), 2313–2325 | [DOI](https://doi.org/10.1109/TBME.2021.3069119) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | Human feasibility study; abstract and body text excerpts | Percutaneous wireless rather than fully implanted; 192 electrodes, 24 h case. |
| (Vansteensel et al., 2016, N. Engl. J. Med.) | Mariska J. Vansteensel et al. Fully Implanted Brain–Computer Interface in a Locked-In Patient with ALS | New England Journal of Medicine 375, 2060–2066 | [DOI](https://doi.org/10.1056/NEJMoa1608085) | Single-case original human study; body text excerpts | Fully implanted composition, home use, spelling; not independent device testing. |
| (Vansteensel et al., 2024, N. Engl. J. Med.) | Mariska J. Vansteensel et al. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis | New England Journal of Medicine 391, 619–626 | [DOI](https://doi.org/10.1056/NEJMoa2314598) | Single-case longitudinal follow-up; abstract and body text excerpts | Seven-year use and discontinuation in the same participant. |
| (FDA, 2021, Implanted BCI Guidance) | U.S. FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, May 2021; consulted 2026-12-08 | [FDA official entry](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing) | Regulatory guidance public description | Scope of non-clinical testing and clinical study considerations; not product authorization. |
