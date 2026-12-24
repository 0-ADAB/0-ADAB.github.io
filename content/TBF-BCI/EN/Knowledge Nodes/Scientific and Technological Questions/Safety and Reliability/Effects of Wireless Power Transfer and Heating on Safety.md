---
publish: true
type: question
title: "How Do Wireless Power Transfer and Heating Affect Safety?"
description: "Organizes tissue electromagnetic absorption, device power dissipation, local temperature rise, thermal dose, and charging fault risks in wireless power transfer for implantable brain–computer interfaces; delimits the applicability of specific absorption rate limits, thermal safety validation, and clinical evidence."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How Do Wireless Power Transfer and Heating Affect Safety?

> **Core question:** For implantable brain–computer interfaces (BCI) using wireless power transfer or wireless charging, how do tissue absorption of external energy, dissipation within the implanted device itself, and power-supply abnormalities affect thermal safety and functional safety? Which evaluation methods and risk-control requirements are supported by existing studies and technical specifications, and what are their applicability scope and evidence limitations?

## Why It Matters?

Wireless power transfer (WPT) can reduce transcutaneous power connections or decrease reliance on implanted batteries, but its usable power, implantation depth, size, and position tolerance are jointly constrained by energy transfer and safety requirements (Singer & Robinson, 2021, Adv Healthc Mater).

Tissue heating caused by wireless power transfer and heating of the implanted electronics themselves are different heat sources. BCI simulation studies show that in configurations where the temperature rise caused by direct tissue absorption of radiofrequency energy is small, chip dissipation can still produce marked local heating of neural tissue. Therefore, energy transfer efficiency, specific absorption rate, or average power consumption alone cannot represent the thermal safety of the whole system (Ibrahim et al., 2007, Ann Biomed Eng).

## Scope of the Question and Operational Definitions

This node focuses on systems that transfer energy by electromagnetic coupling to an implantable BCI or adjacent neural prosthesis, covering both direct power delivery and battery charging. Ultrasound, optical, and magnetoelectric power transfer are used only to illustrate differences in the applicability of evaluation metrics; their full technical implementation is not developed here. This node does not cover full verification of magnetic resonance imaging (MRI) compatibility, electrochemical electrode injury, implant infection, or all failure mechanisms of packaging materials.

| Variable or term | Definition and evaluation convention |
| --- | --- |
| Input power $P_{\mathrm{in}}$ | Input power at a specified system boundary, in W; the measurement location must be stated |
| Output power $P_{\mathrm{out}}$ | Power obtained by a specified receiver or load, in W; measurement locations must not be mixed |
| Transfer efficiency $\eta$ | $P_{\mathrm{out}}/P_{\mathrm{in}}$; dimensionless or percentage |
| Power dissipation | Power converted to heat by circuits and other components, in W |
| Specific absorption rate (SAR) | Rate at which electromagnetic energy is absorbed per unit mass of tissue, in W/kg; spatial and temporal averaging methods must be stated |
| Temperature rise $\Delta T$ | Temperature change relative to a specified baseline at the same measurement location, in K or °C |
| Absolute temperature $T$ | Actual temperature at a specified location and time, in °C |
| Thermal dose | A quantity estimating thermal effect from temperature and exposure duration; commonly reported as cumulative equivalent minutes at 43°C (CEM43) |
| Thermal injury | Damage to tissue structure or function caused by thermal exposure; tissue type, observation time point, and assessment method must be stated |

The power and efficiency definitions above are engineering conventions adopted in this node; the conventions for SAR and thermal dose follow the ICNIRP guidelines and reviews of tissue thermal injury (ICNIRP, 2020, RF Guidelines; Yarmolenko et al., 2011, Int J Hyperthermia).

Device surface temperature, adjacent tissue temperature, and body-surface measurement temperature must be distinguished. They correspond to different measurement locations and cannot be substituted for one another without validation. Safety in this node is a risk assessment under specified intended use and operating conditions, not a single uniform temperature value.

## Established Understanding and Main Explanations

### 1. Heat Sources and Their Relationship to Wireless Power Transfer

| Heat source | Relevant evaluation targets |
| --- | --- |
| Direct absorption of electromagnetic energy by tissue | Local and whole-body electromagnetic exposure, tissue material parameters, field distribution |
| Dissipation in implanted electronic circuits | Dissipation in the receiving coil, rectification and power conversion, signal acquisition and processing, and communication circuits |
| Battery and charging circuit | State of charge, charge control, and temperature changes under battery abnormality |
| External power supply unit | External components in contact with or adjacent to the skin, and their heat transfer |

This table summarizes reviews of wireless power transfer, neural interface simulations, charging experiments, and FDA risk-assessment requirements; it does not mean that the relative contribution of each heat source is established for any arbitrary device (Singer & Robinson, 2021, Adv Healthc Mater; Ibrahim et al., 2007, Ann Biomed Eng; Wright et al., 2022, Biosens Bioelectron; FDA, 2021, Implanted BCI Guidance).

Efficiency characterizes power conversion performance within a specified boundary, but cannot determine whether losses occur in the external unit, the implanted component, or the tissue. Brain tissue temperature rise therefore cannot be calculated directly from a single efficiency percentage. Device size, location, and operating configuration also affect the spatial distribution of heat sources.

### 2. Distinction Between SAR and Temperature Evaluation

In the local electromagnetic dosimetry expression using the root-mean-square electric field,

$$
\mathrm{SAR}=\frac{\sigma E_{\mathrm{rms}}^2}{\rho}
$$

where $\sigma$ is tissue conductivity (S/m), $E_{\mathrm{rms}}$ is the local root-mean-square electric field (V/m), and $\rho$ is tissue mass density (kg/m³). This expression uses effective local conductivity to describe electromagnetic dissipation; the external electric field at the transmitter must not be treated directly as the internal tissue electric field (ICNIRP, 2020, RF Guidelines, dosimetry conventions in Appendix A).

SAR characterizes the rate of electromagnetic energy absorption, whereas temperature is also affected by heat conduction, blood perfusion, initial conditions, device dissipation, and exposure duration. BCI studies combine electromagnetic field computation with bioheat models to separately analyze contributions from radiofrequency absorption and chip heating (Ibrahim et al., 2007, Ann Biomed Eng).

Thus, spatially averaged SAR is not equal to the local peak temperature; relying solely on tissue absorption cannot exclude temperature rise caused by dissipation within the implanted circuitry.

### 3. Temperature and Exposure Duration Jointly Affect Thermal Injury

Reviews of thermal injury use a unified thermal dose convention to compare different temperature–time exposure records and point out that tissue type, time point of injury assessment, and temperature measurement location are important for interpreting results. Short-term reversible changes cannot be equated directly with permanent injury; when a study lacks a complete temperature history at the site of injury, threshold inference is limited (Yarmolenko et al., 2011, Int J Hyperthermia).

CEM43 converts exposure at different temperatures into equivalent time at the reference temperature of 43°C; it does not require a device to reach 43°C before injury occurs. This round did not independently verify all parameters and applicability conditions of that model for long-term low-level repeated heating, so no universal brain tissue thermal dose acceptance threshold is provided here.

### 4. Evaluation Boundaries of Different Wireless Power Transfer Technologies

Reviews of wirelessly powered implantable bioelectronics compare inductive coupling, radiofrequency, mid-field, ultrasound, magnetoelectric, and optical power transfer, noting technology-specific constraints among size, depth, delivered power, and position tolerance (Singer & Robinson, 2021, Adv Healthc Mater).

The SAR metric for electromagnetic exposure cannot be used directly to evaluate all risks of ultrasound or optical power transfer. For those two categories, acoustic or optical dose, associated tissue effects, and dedicated standards must be verified separately. This round did not conduct a dedicated verification of safety specifications for those technologies, and does not compare which power transfer method is overall safest.

## Key Studies and Evidence

### 1. Controlled Simulation of BCI Chip Heating Versus Radiofrequency Tissue Absorption

Ibrahim et al. (2007) used a human head model containing 18 tissue types to perform electromagnetic and bioheat computations for single-chip and eight-chip configurations located on the brain surface.

| Simulation condition | Single-chip configuration | Eight-chip configuration |
| --- | ---: | ---: |
| 5.8 GHz, head tissue absorbed power set at 10 mW per chip, temperature rise from SAR only | approx. 0.018°C | approx. 0.06°C |
| 10 mW dissipated per chip, maximum temperature rise in neural tissue | 3.34°C | 7.72°C |
| Inferred allowable dissipation per chip under the model's 1°C temperature-rise limit | 2.92 mW | 1.25 mW |

(Ibrahim et al., 2007, Ann Biomed Eng; verification scope: PubMed abstract)

These results indicate that chip dissipation can be more important than direct radiofrequency absorption, and that thermal effects in multi-chip configurations cannot be judged simply by single-device limits. The 1°C in the table is an evaluation condition adopted in that study, not a currently verified unified regulatory limit for this node. The values are predictions under specific geometry and model assumptions, not human measurements or directly transferable power budgets.

### 2. Charging State Changes and Temperature Rise: A Mouse Neuromodulation System

Wright et al. (2022) developed a fully implantable bidirectional neuromodulation system for mice and performed thermal tests on tissue samples and device charging.

- Tissue samples were exposed in a charging cage with transmit power limited to 8 W; the authors reported no detected temperature rise exceeding 1.5°C after 90 min.
- The device charging experiment showed marked temperature rise during the constant-current to constant-voltage transition; during animal experiments, battery voltage was monitored to avoid entering that transition phase, and stimulation and recording were performed while not charging.

(Wright et al., 2022, Biosens Bioelectron, Thermal considerations, Supplementary Figure 7)

The study directly suggests that thermal behavior can differ across operating stages of the full charging process. Its tissue samples, bench tests of packaged devices, and in vivo mouse procedures belong to different levels of validation; these data cannot be interpreted as evidence of long-term charging safety in the human brain, nor extrapolated to other charge-management circuits. This round verified relevant passages returned by public full-text search and PubMed bibliographic information; direct opening of the full text encountered an access verification, and Supplementary Figure 7 was not independently examined in the original.

### 3. Wireless Power Transfer for Endovascular Electrocorticography

Xu et al. (2026) proposed a wireless transfer system supplying power to a stent structure associated with endovascular electrocorticography (endoECoG), and computed head tissue SAR and temperature distributions.

Under a simulation condition with 600 mW input power, Figure 8 of the paper reports a SAR color-scale maximum of 1.7 W/kg; locally higher absorption concentrated near the scalp, and the authors note that the local skin peak differs from the 10 g mass-averaged result. A 4 h continuous-operation simulation showed temperature rise mainly at and above the relay structure, with no temperature rise observed on the implanted side (Xu et al., 2026, Commun Eng, Figure 8).

This study supports spatial dosimetry and temperature-distribution evaluation along the entire energy transfer path. The authors' safety judgment depends on their model and configuration; this node treats these results only as computational evidence, not as long-term human follow-up or proof of safety for all endovascular BCI. This round did not recheck all boundary conditions and model validation errors in the supplementary materials.

### 4. Limitations of Human Tissue Thermal Injury Evidence

Yarmolenko et al. (2011) compiled tissue thermal injury studies from 2002–2009, with particular attention to brain and other tissues. The authors note that a considerable proportion of studies could not be included in the analysis because they lacked temperature–time records at the injury site; data on chronic consequences and repeated thermal exposure are also limited (Yarmolenko et al., 2011, Int J Hyperthermia; abstract and public full-text entry).

This review supports recording complete thermal exposure histories and delayed injury endpoints, but does not directly provide clinical safety thresholds for long-term low-level temperature rise in modern wireless BCI. Its literature coverage years should be retained, and the evidence gaps at that time should not be described as research gaps up to the present.

### 5. Electromagnetic Exposure Guidelines and Implantable Device Standards

**ICNIRP 2020 electromagnetic field exposure guidelines.** The guidelines of the International Commission on Non-Ionizing Radiation Protection (ICNIRP) cover 100 kHz–300 GHz. Its Table 2 specifies the following partial basic restrictions for general public exposure:

| Evaluation quantity | Applicable frequency | Limit and averaging conditions |
| --- | --- | --- |
| Whole-body average SAR | 100 kHz–300 GHz | 0.08 W/kg, averaged over 30 min |
| Local SAR in head and trunk | 100 kHz–6 GHz | 2 W/kg, averaged over 10 g of cubic tissue mass and 6 min |
| Local SAR in limbs | 100 kHz–6 GHz | 4 W/kg, same as above |
| Local absorbed power density | >6–300 GHz | 20 W/m², averaged over 6 min and a 4 cm² square area; additional small-area restrictions above 30 GHz |

(ICNIRP, 2020, RF Guidelines, Table 2, printed p. 491)

The above is only a partial excerpt of the relevant basic restrictions; short-term exposure and induced electric fields at the low-frequency end involve additional restrictions, so checking a single value from the table is insufficient. The guidelines explicitly exclude specific medical exposures managed by qualified medical personnel and the use of conductive materials for medical purposes from their scope, and do not address electromagnetic compatibility. General public limits cannot serve directly as complete acceptance criteria for implantable devices.

**FDA implantable BCI-specific guidance.** In 2021-05-20, the US FDA issued guidance on non-clinical testing and clinical considerations for implantable BCI devices for patients with paralysis or amputation.

- III.L(3)(d): Recommends evaluating reliability of implanted batteries under normal and clinically relevant worst-case operating conditions, including overcharge and over-discharge protection and battery and device surface temperatures during a short circuit.
- III.L(7): Recommends evaluating radiofrequency transmitting and receiving apparatus, including transmission distance, relative orientation, and thermal hazards, with reference to the FDA's currently recognized version of ISO 14708-3.
- III.L(8): Emphasizes verification of the complete system and interactions among components.

(FDA, 2021, Implanted BCI Guidance, printed pp. 21–23)

This guidance consists of non-binding recommendations from a US regulatory agency. FDA reference to an ISO standard does not imply that any BCI using wireless power transfer already conforms to that standard.

**ISO standards.** The official scope of ISO 14708-3:2017 is active implantable medical devices for electrical stimulation of the central or peripheral nervous system, and its tests are type tests. The official introduction also explains its supplementary relationship to ISO 14708-1:2014 and the exclusion of certain radiofrequency-coupled devices. Whether a specific BCI is directly applicable should be judged according to device classification, function, and regulatory recognition. ISO 14971:2019 provides a lifecycle risk management framework for medical devices (ISO, 2017, ISO 14708-3; ISO, 2019, ISO 14971).

This round verified only the official ISO scope, introduction, and version information; the paid standard full texts were not obtained. Therefore, common figures such as 1°C, 2°C, or 39°C are not presented as unified mandatory temperature limits for all implanted BCI, and the FDA's specific recognized scope of standard versions was not verified.

### 6. How Should the Safety of a Specific System Be Evaluated?

The table below is organized from the studies and risk-management materials above for reviewing existing test evidence; it is not a newly established standard or a complete test protocol.

| Evaluation dimension | Evidence that must be specified |
| --- | --- |
| Power budget | Measurement boundaries and operating states for power consumption of transmitter, receiver, load, and each component |
| Electromagnetic dose | Actual supply frequency, spatial field distribution, tissue parameters, averaged mass and time, and applicable specifications |
| Local thermal behavior | Baseline, absolute temperature, maximum temperature rise, measurement point locations, entire exposure process, and post-stop cooling process |
| Coupling variation | Distance, orientation, and position changes within intended use; verify both power delivery performance and thermal behavior |
| Operating states | Stages of startup, continuous recording, stimulation, communication, and charging, and permitted combinations of simultaneous operation |
| Fault states | Battery abnormality, power interruption, and failure of related control functions; evaluate whether the established risk controls meet acceptance criteria |
| Model and experiment | Geometry and tissue thermal parameters, boundary conditions, measurement error, and consistency between model and bench or in vivo results |
| Biological endpoints | Where necessary and applicable, specify histological, functional, and delayed observation endpoints |

Basis: Ibrahim et al., 2007, Ann Biomed Eng; Wright et al., 2022, Biosens Bioelectron; Xu et al., 2026, Commun Eng; Yarmolenko et al., 2011, Int J Hyperthermia; FDA, 2021, Implanted BCI Guidance; ISO, 2019, ISO 14971.

Power-supply abnormalities can also interrupt the intended function of a device. Therefore, whether thermal protection triggering stops charging, limits functionality, or enters another safe state must be judged together with the specific device's risk assessment and validation results. The mere presence of a protection mechanism or power shutdown cannot establish that all hazards have been controlled.

## Current Best-Supported Answer

1. **Wireless power transfer safety must consider both tissue absorption and heating of the device itself.** BCI simulations and charging studies respectively demonstrate the importance of chip dissipation and variations across charging stages; examining only wireless transfer efficiency or SAR is insufficient (Ibrahim et al., 2007, Ann Biomed Eng; Wright et al., 2022, Biosens Bioelectron).
2. **Electromagnetic exposure limits must retain their frequency, spatial averaging, and time averaging conditions.** ICNIRP general public limits can be used to evaluate corresponding exposure scenarios, but do not replace device-specific medical risk argumentation (ICNIRP, 2020, RF Guidelines).
3. **Thermal risk should be judged by combining local temperature with exposure duration.** Temperature rise values, absolute temperatures, and thermal dose have different meanings; tissue type and injury assessment timing affect the conclusion, and no single fixed temperature rise can serve as safety proof for all BCI (Yarmolenko et al., 2011, Int J Hyperthermia).
4. **Both normal operation and clinically relevant worst-case conditions should be evaluated.** FDA-specific guidance supports distance and orientation testing, implanted battery protection, short-circuit temperature testing, and whole-system risk assessment (FDA, 2021, Implanted BCI Guidance).
5. **Existing numerical results should be confined to their original study configurations.** Simulations, tissue samples, animal experiments, and human clinical evidence cannot substitute for one another; this round obtained no evidence sufficient to give universal power, temperature-rise, or charging-duration limits for all wireless implantable BCI (Ibrahim et al., 2007, Ann Biomed Eng; Wright et al., 2022, Biosens Bioelectron; Xu et al., 2026, Commun Eng).

## Evidence Quality and Inference Boundaries

- Ibrahim et al.'s results come from a specific 2007 head model and chip configuration, with only the abstract verified. They cannot be extrapolated to different sizes, packaging, implantation depths, or modern chip power consumption conditions.
- Wright et al.'s results include bench thermal tests and a mouse study. Relevant body-text search excerpts were obtained this round, but direct full-text access was blocked and the supplementary figures were not independently verified; no human clinical inference is made.
- Xu et al.'s 2026 study was verified against the description related to Figure 8 in the public body text; the cited SAR and temperature rise are simulation results, not human measurements; not all supplementary materials were rechecked.
- The literature search of Yarmolenko et al.'s review ends in 2009. Its conclusion about insufficient long-term evidence reflects the state of data at that time; this round is not an updated systematic search of that review.
- The official ICNIRP 2020 PDF was used to verify the scope and Table 2, and the table page image was checked; the listed values are not all applicable restrictions.
- The FDA guidance was verified against the body text and page images related to III.L(3)(d) and III.L(7)–(8); for ISO, only the official public scope and introduction were verified. The paid ISO full texts were not obtained, nor were regional adoptions and FDA-recognized versions confirmed.
- The verification date for standards and regulatory webpages in this round is 2026-12-08. The official ISO pages show ISO 14708-3:2017 was reviewed and confirmed in 2026, and ISO 14971:2019 was reviewed and confirmed in 2025.
- No systematic review was conducted this round, and no sufficient long-term human implanted wireless charging thermal exposure and injury outcome data were obtained; this does not assert that no such research exists in the field.

## Unresolved Questions

The following are questions that the materials of this round cannot yet adequately answer; they do not represent confirmed research gaps in the field:

- What are the tissue functional outcomes under long-term repeated low-level thermal exposure for different implantation sites, packaging, and device configurations?
- How can the influence of individual tissue perfusion, anatomical differences, and long-term implantation interface changes on temperature prediction be validated?
- What is the actual local thermal behavior of multi-component systems under different coupling states and abnormal charging stages, and is functional risk after protection triggering controlled?
- Which device-specific temperature–time evidence can support charging restrictions and long-term use conditions for specific populations?

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Singer & Robinson, 2021, Adv Healthc Mater) | Singer A, Robinson JT. Wireless Power Delivery Techniques for Miniature Implantable Bioelectronics | Advanced Healthcare Materials 10(17), e2100664 | https://doi.org/10.1002/adhm.202100664 | Review | PubMed abstract and searchable excerpts from publisher Section 3; power delivery techniques and safety constraints |
| (Ibrahim et al., 2007, Ann Biomed Eng) | Ibrahim TS, Abraham D, Rennaker RL. Electromagnetic power absorption and temperature changes due to brain machine interface operation | Annals of Biomedical Engineering 35(5), 825–834 | https://doi.org/10.1007/s10439-007-9264-3 | Original computational study | PubMed abstract; temperature rise from direct radiofrequency absorption and chip dissipation, not human measurement |
| (Wright et al., 2022, Biosens Bioelectron) | Wright JP, Mughrabi IT, Wong J, et al. A fully implantable wireless bidirectional neuromodulation system for mice | Biosensors and Bioelectronics 200, 113886 | https://doi.org/10.1016/j.bios.2021.113886 | Original system study | PubMed bibliography and searchable PMC Thermal considerations excerpts; charging thermal tests, supplementary figures not rechecked |
| (Xu et al., 2026, Commun Eng) | Xu Z, Truong ND, Ahnood A, Nikpour A, Kavehei O. A wireless power transfer system for leadless endovascular electrocorticography | Communications Engineering 5, 73, 2026-03-06 | https://doi.org/10.1038/s44172-026-00617-4 | Original system study | Description related to Figure 8 in public body text; SAR and temperature rise simulations, not long-term human validation |
| (Yarmolenko et al., 2011, Int J Hyperthermia) | Yarmolenko PS, Moon EJ, Landon C, et al. Thresholds for thermal damage to normal tissues: an update | International Journal of Hyperthermia 27(4), 320–343 | https://doi.org/10.3109/02656736.2010.534527 | Review | Abstract and public full-text entry; thermal exposure records, tissue injury, and long-term evidence limitations |
| (ICNIRP, 2020, RF Guidelines) | ICNIRP. Guidelines for Limiting Exposure to Electromagnetic Fields (100 kHz to 300 GHz) | Health Physics 118(5), 483–524 | https://doi.org/10.1097/HP.0000000000001210；[Official PDF](https://www.icnirp.org/cms/upload/publications/ICNIRPrfgdl2020.pdf) | Exposure guideline | Scope, Table 2, and related dosimetry conventions; not an implant-device-specific thermal safety standard |
| (FDA, 2021, Implanted BCI Guidance) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, 2021-05-20, FDA-2014-N-1130 | https://www.fda.gov/media/120362/download | Regulatory guidance | III.L(3)(d), III.L(7)–(8), printed pp. 21–23; non-binding recommendations |
| (ISO, 2017, ISO 14708-3) | ISO. Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators | ISO 14708-3:2017, 2nd edition | https://www.iso.org/standard/60539.html | International standard | Official scope and introduction; requirements for the neurostimulator category, full text not obtained |
| (ISO, 2019, ISO 14971) | ISO. Medical devices — Application of risk management to medical devices | ISO 14971:2019, 3rd edition | https://www.iso.org/standard/14971 | International standard | Official scope and version; lifecycle risk management, full text not obtained |
