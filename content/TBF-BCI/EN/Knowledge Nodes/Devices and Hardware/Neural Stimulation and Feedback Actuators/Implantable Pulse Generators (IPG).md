---
publish: true
type: hardware
title: Implantable Pulse Generators (IPG)
description: Pulse generation, power supply, output control, sealed connections, telemetry, and optional neural sensing hardware in implantable neurostimulation systems, covering device specs, closed-loop validation, and long-term reliability.
aliases:
- Implantable pulse generator
- IPG
- 植入式脉冲发生器
- 植入式神经刺激脉冲发生器
review_status: needs_review
agent: GPT-6.2
---

# Implantable Pulse Generators (IPG)

> **One-sentence introduction:** An implantable pulse generator (IPG) is the component in an implantable neurostimulation system that contains the energy source and the electronics generating voltage or current stimulation pulses; it can perform neuromodulation through associated electrodes, and some models also support neural signal sensing and closed-loop control (ISO, 2017, ISO 14708-3; Dalrymple et al., 2025, Bioelectron. Med.).

## Quick Understanding

An IPG is the stimulation electronics and energy module implanted in the body. It converts stored energy into controlled pulses and establishes a current path with tissue through implanted leads and electrodes. Conventional IPGs deliver stimulation according to pre-set programs; some IPGs with sensing capability can also acquire bioelectric information such as local field potentials, and some systems can change output under constrained control rules.

An IPG is not the whole neurostimulation system. Electrode position, lead and connector state, tissue impedance, programming, and individual neural state all affect actual output and therapeutic effect. Nominal stimulation range, number of executable programs, number of sensing channels, and approved indications must also be understood separately (ISO, 2017, ISO 14708-3; Thenaisie et al., 2021, J. Neural Eng.).

## Device Definition and Function

| Object | Function and boundary |
| --- | --- |
| IPG | Implanted energy source and pulse-generation circuitry, usually also containing control, encapsulation, and connection interfaces. |
| Implantable neurostimulator (INS) | Can refer to a single device or to a system of multiple components and accessories; broader than the definition of IPG. |
| Implanted stimulation leads and electrodes | Couple output to tissue and determine contact, spatial current distribution, and other conditions. |
| Constant-current neurostimulator | Emphasizes current-output control method; can be either implanted or external. |
| Implanted recording and telemetry module | Used to acquire or transmit signals; if it does not generate stimulation pulses, it does not become an IPG by virtue of being implanted. |
| External programmer and charger | Used for specified program management, status query, or energy replenishment, and need not be implanted. |
| External trial stimulator | An external generator for specific clinical trials or research procedures, distinct from a long-term implanted IPG. |

Source: (ISO, 2017, ISO 14708-3, 3.101–3.104; Dalrymple et al., 2025, Bioelectron. Med.). This article focuses on IPGs for central and peripheral nerve electrical stimulation, and does not group cardiac pacemakers, all neural recording implants, or external stimulation devices into the same category. Applications such as DBS, SCS, and peripheral nerve stimulation can use IPGs, but products, connections, and indications are not universally interchangeable.

## Physical Structures and Operating Principles

### Main Functional Modules and Encapsulation

| Module | Engineering responsibility |
| --- | --- |
| Implanted battery or other energy source | Powers output electronics, control, telemetry, and optional sensing. |
| Power management and internal supply | Provides required electrical conditions for each functional module, monitors remaining energy and working state. |
| Stimulation output circuit | Generates specified voltage or current pulses and manages output and abnormal states per device design. |
| Timing control and program storage | Manages stimulation events, programs, states, and allowed parameter combinations. |
| Contact selection and output connection | Distributes pulses to specified contacts and return paths of compatible leads. |
| Sensing front end (by model) | Amplifies and digitizes signals such as local field potentials, constrained by recording bandwidth and stimulation artifacts. |
| Telemetry and control interface | Supports external programming, status readback, or data transfer, with specific capabilities depending on model. |
| Charging reception and management (rechargeable models) | Receives external energy and manages battery charging and related monitoring. |
| Hermetic encapsulation and electrical feedthrough | Isolates internal electronics from body fluid and establishes insulated electrical connections across the enclosure. |
| Header | Houses connection interfaces for compatible leads or extensions; distinct from the role of hermetic feedthrough. |

Source: (Dalrymple et al., 2025, Bioelectron. Med.; Medtronic, accessed 2026, Percept RC; Thenaisie et al., 2021, J. Neural Eng.).

Long-term implanted neural interfaces can use rigid titanium housings and insulating feedthrough structures such as ceramics. Housing hermeticity, feedthrough insulation, header fluid protection, and lead insulation integrity are different reliability problems. The housing can contact tissue and may in some configurations serve as a circuit return; the housing must not be uniformly interpreted as signal ground or stimulation return (Dalrymple et al., 2025, Bioelectron. Med.).

### Output Control and Electrode Load

An IPG can use current-controlled or voltage-controlled methods. Current control maintains a specified current within the compliance range; voltage control takes output voltage as the main controlled quantity, and load changes affect actual current. Constant current does not mean the actual tissue electric field or neural recruitment remains constant.

The load includes lead resistance, connection resistance, electrode interface, and tissue impedance. The interface has frequency and time dependence, and a single small-signal impedance measurement cannot represent electrode state over the whole pulse. The current source's compliance voltage, output conversion losses, and electrode polarization jointly constrain the actual pulse.

The charge delivered over a specified interval and the electrical energy at the output are defined respectively as:

$$
Q=\int_{t_1}^{t_2} i(t)\,dt,\qquad E_{\mathrm{out}}=\int_{t_1}^{t_2}v(t)i(t)\,dt
$$

$Q$ is charge (C), $E_{\mathrm{out}}$ is signed electrical energy (J), and $v(t)$ and $i(t)$ are voltage and current measured under a unified port reference direction. Both are physical definitions, not safety-dosage formulas. Battery consumption also includes overhead from conversion, control, sensing, communication, etc.; energy actually absorbed by tissue cannot be inferred simply from battery output.

Stimulation output range is affected by device, load, program combinations, and other constraints. Monophasic charge, net charge, actual current density in tissue, and electrode polarization cannot substitute for one another. For principles of the output stage, see the established topic "constant-current neurostimulators"; this node focuses on the energy, connections, telemetry, and reliability of the implanted whole system (Dalrymple et al., 2025, Bioelectron. Med.; ISO, 2017, ISO 14708-3).

### Channel and Program Structure

The number of physical electrode contacts, stimulation output channels, independent current sources, storable programs, and simultaneously executable programs are not necessarily the same. Some systems allow changing contact selection and current paths; specific capability is determined by the associated leads, output hardware, and software.

Designs such as directional DBS electrodes can work with corresponding output control to change current distribution in tissue, but the number of IPG programs does not indicate the same number of neurally targetable sites that can be stimulated independently. Complete system compatibility and corresponding output limits should be recorded, rather than deriving clinical selectivity from contact count (Medtronic, 2024, Product Performance Report; Medtronic, accessed 2026, Percept PC).

### Energy Source and Service Life

| Type | Engineering characteristic | Main limitation |
| --- | --- | --- |
| Non-rechargeable IPG | Contains a finite-capacity energy source; generator may need replacement at end of life. | Actual life varies with program, load, usage, and device state. |
| Rechargeable IPG | Contains a rechargeable energy source, replenished with dedicated external charging equipment. | Charging coupling, user operation burden, battery aging, and thermal management. |
| Other wirelessly powered implant modules | Can support specific functions via external powering or energy coupling. | Need not have an independent energy source; cannot automatically be classed as conventional battery IPGs. |

If usable energy is denoted $E_{\mathrm{usable}}$ (J) and long-term average power consumption $\bar P$ (W), the ideal energy budget gives a time scale $T\approx E_{\mathrm{usable}}/\bar P$ (s). Real life prediction is also affected by battery chemistry, aging, static power consumption, conversion efficiency, workload, temperature, and manufacturer life criteria. This relation cannot be used to self-predict a given patient's replacement date.

Time available after one charge, expected battery life, device design service life, and warranty period are different concepts. The long service life of a rechargeable IPG is not the runtime per charge, nor does it mean charging performance remains constant (Medtronic, accessed 2026, Percept RC; Medtronic, 2024, Product Performance Report).

### Telemetry, Sensing, and Closed Loop

An IPG with wireless programming or readback capability does not necessarily have continuous neural recording. A device supporting sensing may only store features in a certain band or provide raw waveforms in specific modes. Update rate of data transmission, recording sample rate, storage time resolution, and stimulation control timing must be specified separately.

When stimulation and sensing coexist, output pulses can couple to the recording front end through tissue or circuitry, causing overload, stimulation-related spectral peaks, or aliasing. If the sampling frequency is $f_s$, a periodic component at frequency $f_0$ can, in ideal discrete sampling, produce a component folded into the Nyquist interval; actual amplitude depends on analog filtering, coupling, and the sampling process. A spectral peak cannot be judged as genuine neural activity merely because it is close in frequency to a disease biomarker.

Closed-loop stimulation must also distinguish signal measurement, feature estimation, state determination, control decision, and actual output. An IPG having sensing capability does not mean all models have automatic feedback enabled or provide arbitrary programmable real-time research interfaces (Thenaisie et al., 2021, J. Neural Eng.; Ansó et al., 2022, J. Neural Eng.).

## Key Technical Specifications and Performance

### Metric System

| Parameter or metric | Unit / expression | Verification conditions |
| --- | --- | --- |
| Housing dimensions, volume, and mass | mm, cm³, g | Distinguish header, lead, and whole system. |
| Energy type and capacity | type, Wh | Require specific model; avoid estimating clinical life directly from theoretical capacity. |
| Output control type and working range | current, voltage, time, etc. | Verify load, compliance conditions, and available parameter combinations. |
| Contacts, channels, and programs | count | Distinguish hardware resources from software logic configurations. |
| Output accuracy and charge management | error, C, V | Record test load, output state, and abnormal conditions. |
| Sensing bandwidth, sampling, and quantization | Hz, S/s, bit | Only for modes with corresponding sensing function. |
| Telemetry performance and data integrity | latency, packet loss, operating range | Distinguish internal storage from real-time transmission. |
| Charging and energy state | time, state, temperature | Require device, charging conditions, and life criteria. |
| Encapsulation and feedthrough reliability | leak rate, insulation resistance, etc. | Per specific encapsulation and test protocol, not directly extrapolated to life. |
| MRI applicability | labeling, conditions | A joint evaluation of the implant combination and scanning environment. |

Source: (ISO, 2017, ISO 14708-3; Dalrymple et al., 2025, Bioelectron. Med.; Thenaisie et al., 2021, J. Neural Eng.).

### Non-Rechargeable Example: Medtronic Percept PC B35200

The following table is based on Medtronic's 2024 Product Performance Report page 234 and the official US product page. It records only structure, energy source, and resource configuration, and does not provide human stimulation program settings.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Height, width, thickness | 68 × 51 × 11 mm | B35200 | Manufacturer nominal | (Medtronic, 2024, Product Performance Report) |
| Volume | 33 cm³ | B35200 | Manufacturer nominal | Ibid. |
| Battery type | non-rechargeable | B35200 | Manufacturer nominal | Ibid. |
| Number of channels | 2 | B35200 | Manufacturer nominal | Ibid. |
| Maximum electrode contacts | 16 (8 per channel) | as stated in manufacturer table | Manufacturer nominal | Ibid. |
| Program groups | 4 | as stated in manufacturer table | Manufacturer nominal | Ibid. |
| Number of programs | 16 | as stated in manufacturer table | Manufacturer nominal | Ibid. |

The report explicitly states expected battery life depends on settings and usage and does not give a unified life value in this specification table. Sixteen electrode contacts also do not equal sixteen independent current generators. Current compatible leads and programmers should follow the official instructions for the corresponding model (Medtronic, accessed 2026, Percept PC).

### Rechargeable Example: Medtronic Percept RC B35300

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Energy form | rechargeable | B35300 | Manufacturer structural description | (Medtronic, accessed 2026, Percept RC) |
| Service life | 15 years | manufacturer product page claim; not actual follow-up result | Manufacturer nominal service life | Ibid. |
| Charging characteristic | 10% to 90% in less than 60 min | manufacturer-stated normal conditions, implant depth no more than 2.0 cm | Manufacturer conditional result | Ibid. |
| Sensing function | BrainSense | depends on model and conditions of use | Manufacturer function description | Ibid. |

The 15-year service life is not written as an observed clinical mean battery life; nor is the less-than-60-min conditional charging description presented as a guarantee for any patient or any charging state. Specifications of the two Percept models must not be mixed.

## Interfaces and Conditions of Use

- Implanted electrical and mechanical interfaces: verify model compatibility of leads, extensions, header, and feedthrough, keeping contact definitions, insulation, and connection state traceable. Compatibility must not be inferred from appearance match or identical pin count.
- Energy and charging interface: distinguish internal supply state, remaining charge, charger, and device replacement conditions; use confirmed combinations and do not borrow chargers from other implanted devices.
- Programming and telemetry interface: distinguish clinical programs, accessible research data, actual execution state, and external command authority. How the device behaves after telemetry disconnection must be verified by model.
- Sensing and synchronization: distinguish raw data, feature summaries, and time markers; external recording clocks and implanted device clocks need not share a reference.
- Safety and maintenance: retain model, version, implant combination, device state, anomalies, and applicable safety labels. Any change or repair should follow applicable professional procedures.

Source: (Medtronic, accessed 2026, Percept PC; Medtronic, accessed 2026, Percept RC; Thenaisie et al., 2021, J. Neural Eng.; ISO, 2017, ISO 14708-3). This node is not a guide to implantation, programming, wiring, or therapy-parameter setting.

## Relationship to Brain–Computer Interfaces

An IPG can serve as the execution end of a motor, sensory, or neuromodulation closed loop. For example, brain-signal decoding can generate high-level stimulation requests while the stimulator handles the actual physical output. For adaptive DBS (aDBS), feedback such as local field potentials can be used to adjust stimulation; this is informative in the broader closed-loop neural interface context, but therapeutic automatic regulation is not fully equivalent to a BCI that drives external devices by intention decoding.

| System role | Evaluation boundary |
| --- | --- |
| Open-loop stimulation | No continuous neural feedback required; does not become a BCI by using an IPG. |
| Combined sensing and stimulation | The same implanted device can provide read and write capability, but need not automatically form a closed loop. |
| Adaptive neuromodulation | Requires validation of biomarker, control strategy, output, and clinical outcome. |
| External BCI-driven stimulation | Requires clarity on external control authority, actual stimulation events, and safety constraints. |

Source: (Thenaisie et al., 2021, J. Neural Eng.; Ansó et al., 2022, J. Neural Eng.; Oehrn et al., 2024, Nat. Med.).

## Performance Validation and Research Evidence

### Technical Evaluation of a Commercial Sensing IPG

Thenaisie et al. (2021) reported the first 20 recipients at their center and saline-bench validation for Percept PC, including 14 Parkinson's disease patients, 5 dystonia patients, and 1 chronic pain patient. Under study conditions the device could wirelessly record local field potentials at implanted locations in real time and obtain relevant oscillatory information with and without stimulation. The authors also noted key technical limitations in contact selection, artifact detection, data loss, and synchronization with external devices.

This result is not a guarantee of sensing reliability for all device versions, all recording contacts, or all diseases. This article verified the formally published abstract; it did not write additional values from the preprint indiscriminately as final-version specifications (Thenaisie et al., 2021, J. Neural Eng.).

### Coexistence of Stimulation and Sensing

Ansó et al. (2022) published multi-site translational experience with simultaneous stimulation and sensing in bidirectional brain interfaces, noting that the combined operating mode requires dedicated evaluation of signal quality and stimulation interference. Only the research topic and bibliographic information are used here to support the importance of combined sensing issues; complete itemized performance results were not obtained, so no specific error, recovery time, or general safety boundary is reported (Ansó et al., 2022, J. Neural Eng.).

### Chronic Adaptive DBS Crossover Trial

Oehrn et al. (2024) conducted a blinded randomized crossover feasibility study in which 4 male Parkinson's disease patients received adaptive DBS and clinically optimized continuous DBS. The study identified, within individuals, stimulation-associated gamma oscillation biomarkers related to dopaminergic state and motor symptoms, and reported improvement in motor symptoms and quality of life under adaptive conditions.

| Parameter or metric | Value / range and unit | Model and test conditions | Nature of value | Source |
| --- | --- | --- | --- | --- |
| Participants | 4 males | Parkinson's disease, motor fluctuations, crossover feasibility trial | Research sample | (Oehrn et al., 2024, Nat. Med.) |
| Control | adaptive vs clinically optimized continuous stimulation | within-subject randomized crossover comparison | Research design | Ibid. |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] metric | stimulation-associated gamma oscillations | subthalamic nucleus or motor cortex, individually selected | Research result | Ibid. |

The study supports the feasibility of individualized feedback control, but the sample is very small and cannot establish a universal effect for all Parkinson's patients, nor can the results of the research device be attributed to the two Percept commercial models above. This is organized from the formal abstract; effect sizes and per-patient hardware configurations were not fully verified.

### Manufacturer Post-Market Event Records

Medtronic's 2024 Product Performance Report page 234 lists for B35200 four high-impedance events, two device failures, and one unclassified event, seven events in total. These are event counts listed in that report, not seven distinct patients, nor an incidence rate; the corresponding number at risk, exposure time, and censoring conventions were not verified, so no failure risk is computed or compared with other models. Event classification also cannot prove each failure occurred in the generator body itself (Medtronic, 2024, Product Performance Report).

## Safety, Reliability, and Limitations of Use

| Risk or limitation | Mechanism and boundary |
| --- | --- |
| Battery depletion or charging anomaly | Can interrupt stimulation or sensing; requires evaluation per device state and professional management procedures. |
| Lead, connection, and insulation failure | Can cause open circuits, intermittent output, or unintended current paths; cannot be located by a single impedance reading. |
| Encapsulation and feedthrough failure | Fluid ingress or changed electrical insulation can affect circuit reliability and safety. |
| Tissue reaction and infection | Are risks of the implanted system, not excludable by housing material name or nominal life. |
| Unintended stimulation | Can arise from output, program, control, or connection anomalies; requires control per specific system. |
| Sensing errors | Artifacts, data loss, or model changes can alter adaptive control state. |
| Charging and electromagnetic environment | Need evaluation of thermal effects, electromagnetic compatibility, and accessories; wireless capability is not safety proof. |
| MRI | MR Conditional means evidence exists under defined conditions only; applicability of the whole implant combination cannot be inferred from the generator name. |

Source: (ISO, 2017, ISO 14708-3; Dalrymple et al., 2025, Bioelectron. Med.; Thenaisie et al., 2021, J. Neural Eng.; Medtronic, accessed 2026, Percept RC).

ISO 14708-3:2017 addresses active implantable medical devices for electrical stimulation of the central or peripheral nervous system; the tests described are type tests. The ISO catalog shows this edition was confirmed on review in 2026. This article verified the standard's public scope and some term definitions, and did not obtain complete test clauses or compliance test reports for the products above. It cannot be claimed from this that a specific product passed all tests or is suitable for a given individual. Regulatory labeling and actual application must be checked separately by country or region, product version, and complete implant combination.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (ISO, 2017, ISO 14708-3) | ISO 14708-3:2017 Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators | 2nd edition; confirmed on review 2026 | [standard catalog](https://www.iso.org/standard/60539.html) · [terminology preview](https://www.iso.org/obp/ui/#iso:std:iso:14708:-3:ed-2:v1:en) | Standard public summary and terminology preview | IPG/INS definitions, scope, and type tests; full text not obtained. |
| (Dalrymple et al., 2025, Bioelectron. Med.) | Ashley N. Dalrymple et al. Overcoming failure: improving acceptance and success of implanted neural interfaces | Bioelectronic Medicine 11, 6 | [DOI](https://doi.org/10.1186/s42234-025-00168-7) | Review; body-text snippets and abstract | Implanted neural interface composition, encapsulation, connections, and failure. |
| (Medtronic, 2024, Product Performance Report) | Medtronic. 2024 Product Performance Report: Summary of Data from the Medtronic Post-Market Registry | 2024, page 234 | [report](https://www.medtronic.com/content/dam/medtronic-wide/public/united-states/products/neurological/2024-product-performance-report-neuromodulation.pdf#page=234) | Manufacturer post-market report; spec-page image verification | B35200 specs and event counts, not independent incidence. |
| (Medtronic, accessed 2026, Percept PC) | Medtronic. Percept PC neurostimulator | Official US model page, accessed 2026-12-08 | [official site](https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/deep-brain-stimulation/electrical-stimulation-systems/percept-pc-neurostimulator.html) | Manufacturer material | B35200 identity and compatible components; not complete current labeling. |
| (Medtronic, accessed 2026, Percept RC) | Medtronic. Percept RC neurostimulator with BrainSense technology | Official US model page, accessed 2026-12-08 | [official site](https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/deep-brain-stimulation/electrical-stimulation-systems/percept-rc-neurostimulator.html) | Manufacturer material | B35300, service life, and charging conditions; not long-term follow-up. |
| (Thenaisie et al., 2021, J. Neural Eng.) | Yohann Thenaisie et al. Towards adaptive deep brain stimulation: clinical and technical notes on a novel commercial device for chronic brain sensing | Journal of Neural Engineering 18, 042002 | [DOI](https://doi.org/10.1088/1741-2552/ac1d5b) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/34388744/) | Human and bench study; formal abstract | 20 people, sensing feasibility, and artifact, data, and synchronization limitations. |
| (Ansó et al., 2022, J. Neural Eng.) | Juan Ansó et al. Concurrent stimulation and sensing in bi-directional brain interfaces: a multi-site translational experience | Journal of Neural Engineering 19, 026025 | [DOI](https://doi.org/10.1088/1741-2552/ac59a3) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/35234664/) | Translational study; bibliographic and search information | Combined stimulation and sensing topic; quantitative results not fully verified. |
| (Oehrn et al., 2024, Nat. Med.) | Carina R. Oehrn et al. Chronic adaptive deep brain stimulation versus conventional stimulation in Parkinson's disease: a blinded randomized feasibility trial | Nature Medicine 30, 3345–3356 | [DOI](https://doi.org/10.1038/s41591-024-03196-z) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/39160351/) | Blinded randomized crossover feasibility study; abstract | 4 people and individualized adaptive stimulation results, not universal clinical efficacy. |
