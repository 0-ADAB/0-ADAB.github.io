---
publish: true
type: method
title: Electrical Stimulation Safety Testing
description: For neural electrical stimulation devices and complete closed-loop systems, this method evaluates actual output, interfacial electrochemistry, tissue injury, abnormal neural responses, cumulative exposure, and failure risks in a tiered manner to establish traceable nonclinical and clinical safety evidence.
aliases:
- Electrical stimulation safety testing
- Neurostimulation safety assessment
- Stimulation safety validation
- Neural electrical stimulation safety validation
review_status: needs_review
agent: GPT-6.2
---

# Electrical Stimulation Safety Testing

> **In a sentence:** Electrical stimulation safety testing uses actual-output measurements, electrode-interface evaluation, nonclinical histological and physiological validation, and clinical risk monitoring to establish evidence that a stimulation system is safe under a specified use, device, and exposure conditions, rather than determining safety from a single charge-density or current threshold (Cogan, 2008, Annu Rev Biomed Eng; Cogan et al., 2016, J Neural Eng; FDA, 2021, Implanted BCI Guidance).

## Quick Understanding

Electrical stimulation safety involves at least four interrelated but noninterchangeable levels: whether the device delivers electrical signals as required, whether the electrode undergoes unacceptable electrochemical changes, whether tissue and neural function are harmed, and whether the patient experiences unacceptable clinical adverse events. Passing electrical safety tests does not imply biological safety of stimulation; the absence of measurable electrode degradation does not imply that surrounding tissue is completely uninjured.

Stimulation safety is usually a combined property of **device–tissue–waveform–time–use**, not something determined solely by the set current, contact area, or net charge. Macroelectrodes, microelectrodes, peripheral nerves, cortex, deep nuclei, and spinal cord have different conditions and evidence boundaries.

This node specifically addresses evaluation methods and the organization of evidence. Any human stimulation settings, clinical stopping criteria, and permissible exposure ranges must be determined by the approved specific device, clinical protocol, and qualified professionals. This article does not provide human stimulation dose regimens, threshold-search procedures, protective bypasses, or human-trial wiring.

## Method Objectives and Applicability

This method applies to risk evaluation in research and device development for cortical surface stimulation, intracortical microstimulation (ICMS), DBS, spinal cord and peripheral nerve electrical stimulation, and similar applications; the clinical indications and test standards differ among methods, and stimulation values cannot be applied across routes. This node is distinct from "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electromagnetic Compatibility and Electrical Safety Testing|Electromagnetic Compatibility and Electrical Safety Testing]]": the latter focuses on electric shock, isolation, leakage current, EMC, and basic performance, whereas this node focuses on the effects of intended and abnormal stimulation output on neural interfaces and tissue.

| Level | Main input | Required evidence |
| --- | --- | --- |
| Output level | Commands, contact points, actual output, and nonhuman loads | Actual waveform, output error, abnormal output, and protection |
| Interface level | Electrode material, geometry, electrolyte, and use history | Polarization, electrochemical stability, impedance, and material changes |
| Tissue level | Nonclinical models and exposures with clearly established applicability | Histological, physiological, and functional changes |
| System level | Neural recording, state estimation, stimulation, and communication | Controllable output, risk control under failure, and cumulative exposure |
| Clinical level | Participants, pre-existing pathology, and follow-up | Adverse events, clinical function, and actual duration of use |

The study design should specify acute or chronic use, whether recording occurs simultaneously, output type, electrode material, actual contact location, worst-case reasonably foreseeable use conditions, and failure scenarios. There is no single safety parameter applicable across devices. This node is not a type-test report or a human-trial approval document.

## Basic Principles

### 1. Difference Between Stimulation Commands and Actual Delivery

A device can set output by current, voltage, or another control variable. Interface impedance, output compliance, connection status, and protective actions can all cause actual delivery to differ from the command. Even when digital commands are identical, abnormal loads and output switching may still produce different actual waveforms. Test evidence should include independently measured actual electrical signals, rather than relying solely on control logs.

The physical phase charge is defined as:

$$
Q_\phi=\int_\phi i(t)\,dt,\qquad
D_\phi=\frac{|Q_\phi|}{A_{\rm geo}}.
$$

$Q_\phi$ is in C; $i(t)$ is the actual current; $A_{\rm geo}$ is the exposed geometric area; and $D_\phi$ is the geometric mean phase charge density. The geometric mean does not represent the true density at electrode edges or at each point on the microscopic surface; the effective electrochemical area is also not necessarily equal to the exposed geometric area. This equation is used to archive measurement results, not as a rule for calculating a safe dose.

The net charge of biphasic stimulation is the sum of signed charges over the complete specified waveform. Charge balance constrains only net charge; individual phases may still produce substantial electrode polarization or irreversible reactions, and phase mismatch, transients, and residual direct current may also occur under actual loading conditions. Cogan discussed the strengths and limitations of charge balance and electrode potential excursion as criteria for reversible charge injection (Cogan, 2008, Annu Rev Biomed Eng).

### 2. Electrode Interface and Polarization

Stimulation current is transferred across the electrode–electrolyte interface and may involve double-layer charging and discharging as well as Faradaic reactions. Different materials, surface structures, electrolytes, and stimulation histories affect the interfacial response. Diffusion in tissue, protein adsorption, encapsulation, and electrode aging may also alter actual conditions.

A simplified Randles-type model used only to explain small-signal impedance is:

$$
Z(\omega)=R_s+\left(R_{ct}^{-1}+j\omega C_{dl}\right)^{-1}.
$$

$R_s$ is the series resistance (Ω), $R_{ct}$ is the equivalent charge-transfer resistance, and $C_{dl}$ is the equivalent double-layer capacitance (F). Real microelectrodes often exhibit nonideal capacitance, distributed parameters, and nonlinear electrochemical processes; large-signal stimulation cannot be assumed to satisfy this small-signal model. A single-frequency impedance measurement is insufficient to infer interfacial potential changes during stimulation, reversible charge-injection capability, or material lifetime.

| Observation | Question it actually addresses | Limits of interpretation |
| --- | --- | --- |
| Electrochemical impedance spectroscopy (EIS) | Interfacial frequency response under specified conditions | Small-signal measurement does not equal large-signal safety |
| Cyclic voltammetry (CV) | Reaction characteristics and charge-storage-related quantities under specified electrochemical conditions | Charge-storage capacity does not equal actual stimulation charge-injection capacity |
| Potential transient | Change in electrode potential over time during actual stimulation | Requires a clearly defined measurement reference and consideration of the series-resistance contribution |
| Surface and material inspections | Corrosion, coating changes, cracks, delamination, etc. | No visible change does not mean no microscopic or biological effects |
| Long-term repeated measurements | Interfacial changes and failure trends | In vitro results cannot fully represent chronic in vivo conditions |

In electrochemical evaluation, potential should be interpreted relative to a clearly identified electrochemical reference, rather than directly treating the device terminal voltage as the electrode surface potential. The allowable interfacial electrochemical range depends on material, environment, waveform, and method; this article does not provide specific potential windows or safety limits that can be applied to humans.

### 3. Mechanisms of Tissue Injury and Applicability of Empirical Models

Stimulation-related tissue injury may involve excessive neural activity, irreversible interfacial reactions, changes in the local chemical environment, thermal effects, and long-term interfacial reactions. Mechanical injury and inflammation caused by implantation itself must also be distinguished from additional effects of stimulation.

McCreery et al. studied the joint influence of phase charge and charge density on neural injury using stimulation electrodes of different sizes (McCreery et al., 1990, IEEE TBME). Shannon subsequently proposed an empirical model to organize existing stimulation-injury data (Shannon, 1992, IEEE TBME). Such models are **empirical tissue-injury relationships under specific study conditions**; they are not first-principles safety laws and cannot replace device and clinical validation.

The 2016 review by Cogan et al. explicitly notes that pulse frequency, duty cycle, current density, electrode size, and other factors are not adequately captured by the classic Shannon relationship, and that microelectrodes in particular do not follow its joint dependence on phase charge and charge density (Cogan et al., 2016, J Neural Eng). This node therefore does not reproduce empirical injury-boundary coefficients or turn them into a safety calculator for ICMS or other human stimulation.

### 4. Energy, Heat, and Cumulative Exposure

For a specified measurement port, electrical energy delivered can be defined as

$$
E=\int_{\mathcal T}v(t)i(t)\,dt.
$$

The unit is J; the sign convention, integration interval, and measurement port must be explicit. Net electrical energy does not mean that all energy is deposited in the target tissue; device output energy, electrode interfacial reactions, local tissue heating, and battery consumption are distinct quantities. For circuits with energy storage and energy recovery, unidirectional energy and net energy should also be distinguished.

Under a pure-resistance approximation, instantaneous dissipation is $p=i^2R$, but real tissue and interfaces cannot necessarily be described by a fixed resistance. Temperature rise is jointly determined by the spatiotemporal distribution of power, thermal properties of tissue, blood flow, device, and environment; local tissue temperature rise cannot be obtained directly from energy at the stimulation port.

Chronic safety requires recording the exposure history, not merely checking the peak of a single output. Pulses, stimulation trains, cumulative active stimulation duration, total exposure, and implantation duration should be recorded separately. Implantation time is not stimulation duration; cumulative pulses are not independent participant samples. Simultaneous or sequential output across multiple channels may also introduce different combined risks.

### 5. Neural Responses and Clinical Adverse Events

Cortical stimulation can elicit unintended sensations, persistent sensations, afterdischarges, or stimulation-evoked abnormal activity; other targets can produce unintended motor effects or treatment-related side effects. Abnormal electrophysiological manifestations, subjective reports, objective functional changes, and clinical events each require evaluation. The absence of subjective discomfort does not imply the absence of tissue injury; abnormal sensations do not necessarily imply irreversible tissue injury either.

Safety trials should predefine event severity, relatedness, observation windows, adjudicators, and actual management, and should retain conditions that were not completed or could not be evaluated because of safety restrictions. This node does not define universal stimulation stopping thresholds for human use. Clinical functional mapping or seizure induction and long-term sensory feedback have different risk objectives and must be reviewed according to actual use.

### 6. Stimulation Risk in Closed-Loop Systems

A closed-loop device may issue an incorrect command because of an erroneous neural feature. Stimulation itself may also affect observations, producing electrical artifacts or genuine evoked responses that lead the controller into nonphysiological feedback. Therefore, demonstrating that a single pulse is acceptable does not establish the safety of the closed loop as a whole.

An example of a risk chain is: input distortion → state-estimation error → unintended output command → actual device delivery → potential physiological or clinical consequences. Each link has different evidence, and risk analysis together with independent nonclinical testing should determine whether protection is sufficient. See (ISO, 14971:2019; FDA, 2023, Physiologic Closed-Loop Control). Not all user-involved brain–computer feedback constitutes a physiological closed-loop controller.

## Implementation Workflow and Key Parameters

### 1. Applicable Standards and Evidence Matrix

| Document | Verified version and scope |
| --- | --- |
| ISO 14708-3 | 2017; active implantable central or peripheral neural electrical stimulators |
| IEC 60601-2-10 | 2012+A1:2016+A2:2023, Ed.2.2; nerve and muscle stimulators for physical medicine, including TENS and EMS |
| ISO 14971 | 2019; risk management process for medical devices |
| FDA implanted BCI guidance | 2021-05; nonclinical and clinical study considerations for implanted BCIs for patients with paralysis or amputation |
| FDA physiological closed-loop control guidance | 2023-09; design, nonclinical, animal-study, and labeling considerations for relevant medical devices |

Sources: (ISO, 14708-3:2017; IEC, 60601-2-10 Ed.2.2; ISO, 14971:2019; FDA, 2021, Implanted BCI Guidance; FDA, 2023, Physiologic Closed-Loop Control). The physical-medicine scope of IEC 60601-2-10 cannot be applied unconditionally to implantable cortical ICMS or DBS. Full texts of standards and specific clauses were not obtained; applicable product categories, jurisdictions, recognition scope, and formal test limits must be verified separately.

### 2. Nonclinical Trial Design and Documentation

The following is a risk-driven evidence-organization workflow, not an operating procedure for human stimulation experiments.

1. Define the intended use, stimulation device version, electrodes and accessories, planned environment of use, and risk analysis.
2. Establish risk-relevant output requirements and approved acceptance criteria, and set up independent measurements and suitable nonhuman loads.
3. Verify actual output, timing, interfacial electrochemistry, and reasonably foreseeable operating states, and document any evidence outside the device's design envelope.
4. Verify abnormal states and protective behavior on a bench, phantom, or approved nonclinical model isolated from human outputs.
5. Design necessary validation of tissue, function, long-term exposure, biocompatibility, and other aspects according to risk and regulatory requirements; determine controls separately for each study.
6. A qualified clinical team evaluates participant adverse events, function, and follow-up within the approved protocol. Archive nonclinical evidence, clinical observations, and areas that cannot be evaluated separately.

| Data object | Documentation requirements |
| --- | --- |
| Electrode | Model, material, exposed area, contact points, production lot, interface measurement history |
| Waveform | Measured current/voltage, sampling and measurement bandwidth, definition of each phase and the complete cycle |
| Load | Suitability, impedance properties, representativeness, and uncertainty of the nonhuman load |
| Exposure | Single events, trains, channel combinations, cumulative exposure, and observation period |
| Environment | Temperature, medium, measurement reference, and device state |
| Output protection | Requirements, test conditions, actual behavior, failure records, and retesting |
| Biological evaluation | Model, controls, histology, function, blinding, time points, and denominator |
| Clinical | Event definition, severity, relatedness, actual exposure, and follow-up |

Formal testing should be conducted with validated instruments and a test environment. Unlike bench testing, animal and human studies require independent ethics approval and professional oversight; the text of this research node cannot be used as an operating procedure.

### 3. Coverage of Output and Electrode Validation

It is recommended that test cases be developed in risk tiers: normal output accuracy; representative loads and configurations; startup and state transitions; mismatch between actual delivery and command; connection and communication abnormalities; output limiting or protective states; and consistency of cumulative-output records. Each case should have a requirement and risk source, independent observations, and predefined decision criteria. Whether output protection functions effectively under actual load conditions requires measured evidence; software displaying "normal" does not prove that actual stimulation is normal.

For chronic electrodes, initial material characterization, electrochemical changes during use, records of explanted or failed electrodes, and endpoint material testing should be distinguished. Analyzing only electrodes that remain usable introduces survivor bias.

### 4. Biological Controls

Histological evaluation should be based on approved nonclinical studies and should distinguish, as far as possible, mechanical effects of implantation from additional effects of stimulation—for example, by comparing an appropriately implanted but unstimulated control with the tested condition—while specifying model applicability, sampling location, timing, and evaluation methods. Different animals, contact points, and sections form hierarchically correlated data; each histological section cannot be treated as an independent experimental animal.

Functional and physiological evaluation is complementary to histology: the absence of histological abnormalities does not necessarily rule out altered neural function, and usable short-term neural activity cannot prove the absence of long-term tissue injury. Material damage, tissue inflammation, neuronal changes, and clinical adverse events should be reported as distinct outcomes.

## Performance Evaluation and Quality Control

### 1. Measurement and Adjudication

| Evaluation | Metrics to report | Evidence it cannot replace |
| --- | --- | --- |
| Actual output | Waveform error, timing, measurement uncertainty, abnormal output | Tissue and clinical safety |
| Interface | Potential transients, EIS, material changes | Absence of neural tissue injury |
| Thermal | Measured or validated temperature-rise model, conditions | Electrochemistry and neural function |
| Tissue | Histology, function, and appropriate controls | Long-term human safety |
| System | Unintended commands, actual output, failure protection and recovery | Clinical risk acceptability |
| Clinical | Adverse events, severity, actual exposure, follow-up, and withdrawals | No observed events does not mean overall risk is zero |

Output error can be expressed as the difference $e_k=m_k-r_k$ between an independently measured value $m_k$ and the specified test reference $r_k$. Dimensions, time matching, and reference uncertainty should be stated; insufficient measurement bandwidth may cause transient peaks to be underestimated. Relative error is unstable when the reference is near zero, and percentages must not be used alone to obscure absolute error. Specific acceptance criteria are determined by the approved design and formal standards.

### 2. Adverse-Event Statistics and Small-Sample Limitations

Clinical safety reporting should distinguish at least the participant denominator, the actual-exposure denominator, and the event denominator. A single participant may experience multiple events; cumulative stimulation pulses are not mutually independent, and the number of pulses cannot be used to directly infer the probability of serious adverse events per patient.

Teaching example: if five independent observational units have the same fixed-period event probability $p$, all are completely followed up, and zero events are observed, then the one-sided 95% exact binomial upper bound is

$$
p_{\rm upper}=1-0.05^{1/5}\approx0.451.
$$

This is a small-sample statistical illustration under explicit assumptions, not an actual risk estimate from any ICMS study. When actual follow-up durations, exposures, and event correlations differ, suitable statistical models and complete data are needed. The absence of serious events among a large cumulative number of pulses cannot be used to claim zero long-term risk for every individual.

### 3. Predefined Criteria, Anomalies, and Retesting

Observable pass/fail criteria, configurations, and applicable evidence must be specified before testing; after a failure, criteria must not be revised post hoc merely to obtain a pass. If the design or requirements change, the rationale, impact analysis, and retesting should be documented; untested conditions should be labeled as insufficient evidence or as not applicable with justification.

All anomalies, clinical withdrawals, tests that could not be completed, and data censored for safety reasons must be retained. Formal reports should provide the measurement equipment, calibration, sample version, raw waveforms, environment, and applicable standard clauses. No device may be reported as passing without actual test records.

## Relationship to Brain–Computer Interfaces

ICMS and artificial sensation via cortical surface stimulation require safety validation and sensory calibration to be maintained independently; the presence of sensation does not mean the output is safe. aDBS and brain-triggered spinal cord stimulation also need validation of risk controls for state-estimation errors, stale data, communication abnormalities, or erroneous output feedback. Devices that stimulate and record simultaneously should demonstrate that the target neural signals remain observable and distinguish genuine evoked activity from electrical artifacts.

The validation objectives of closed-loop control include not only normal function but also actual output conforming to approved risk controls under abnormal states. Safe states may differ across devices; shutting off, maintaining, or restoring stimulation cannot be prescribed uniformly. Related nodes separately address timing coordination, fault detection, and degraded control.

## Representative Studies and Reproduction Information

### 1. Historical Evidence on Charge and Tissue Injury

(McCreery et al., 1990, IEEE TBME) studied the joint influence of phase charge and charge density on neural injury across different electrode sizes; (Shannon, 1992, IEEE TBME) proposed an empirical model of existing safety and injury data. The official PubMed/IEEE bibliographic identities and abstracts were verified; condition-by-condition histological data were not obtained, and specific unverified injury boundaries are not cited.

(Cogan et al., 2016, J Neural Eng) synthesized mechanisms and limitations from existing studies, making clear that empirical macroelectrode models do not adequately describe microelectrode injury risk. The source is a review, not an independent large clinical trial, and it cannot be counted together with the historical studies above as mutually independent human evidence.

### 2. Electrochemical Evaluation

(Cogan, 2008, Annu Rev Biomed Eng) summarizes the electrochemical mechanisms of chronically implanted stimulation and recording electrodes and discusses the limitations of charge balance and potential excursion as criteria for reversible injection. The abstract was verified; material-test conditions that could be checked table by table were not obtained, so no cross-material ranking of charge-injection capacity or safety values are given.

### 3. 2026 Long-Term Human ICMS Safety Study

(Greenspon et al., 2026, Sci Transl Med) was formally published on 2026-07-15. Five participants with spinal cord injury received S1 ICMS, with a cumulative implantation duration of 27 years and more than 168 million pulses delivered cumulatively; the official abstract reports no observed serious adverse events or direct negative effects on electrode health. A searchable passage of the full text associated with Table 2 reports 53 ICMS-related adverse events (3–25 per person), all of which were sensations that persisted after the stimulation train ended.

The evidence must be framed precisely: 27 years is cumulative implantation time; the pulse count is cumulative exposure; and the absence of serious adverse events is not the absence of any adverse events. This differs from the 24 cumulative years reported in the 2025 preprint; this node uses only the values from the formally published version. Early feasibility data from five people cannot prove that rare risks do not exist, nor can the absence of observed electrode degradation establish that tissue remains uninjured in the long term under all stimulation conditions.

The official PubMed abstract search result and searchable PMC full-text passages were verified; direct access to the full text encountered an access-verification barrier, and all event definitions, exposure denominators, histological evidence, and censoring analyses were not rechecked item by item. Entries for the original publication and public manuscript are given in the references; no data were downloaded and no analysis was independently performed.

### 4. Boundaries for Reproducing Standards and Regulatory Materials

The official ISO and IEC catalogues and FDA guidance release pages were verified; the authorized complete texts of the standards were not obtained, and the full guidance texts were not verified page by page. The applicability matrix and test-record fields are an engineering synthesis by this node based on risk principles; they are not a clause-by-clause transcription of standards or a test report for any device.

## Applicability Limits and Failure Conditions

- Using net charge, peak current, or single-frequency impedance as the sole safety criterion misses important interface and tissue risks.
- Empirical relationships for macroelectrodes cannot be directly applied to microelectrodes, other tissues, or long-term exposure.
- Simulated loads, in vitro materials, animal tissue, and human clinical evidence cannot substitute for one another.
- Logged commands do not represent actual delivery; abnormal states and actual output require independent verification.
- The absence of serious events in a small sample cannot establish rare risks or a universal safety ceiling.
- Without formal clauses, applicable product configurations, and actual test data, no conclusions about compliance or clinical safety may be made.

To be supplemented: formal standard clauses and acceptance requirements for specific devices, chronic histological studies matched to electrode materials, the formal 2026 ICMS full text and verification of raw data, and test reports on abnormal system output and long-term exposure. This review does not provide unverified stimulation-parameter settings or conduct physical testing.

## Related Nodes

Cortical surface electrical stimulation; intracortical microstimulation (ICMS); closed-loop deep brain stimulation (aDBS); stimulation parameter encoding and sensory calibration; timing coordination between stimulation and recording; electromagnetic compatibility and electrical safety testing; fault detection and degraded control. Filing paths and wikilinks were not verified, so plain text is used for now.

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cogan, 2008, Annu Rev Biomed Eng) | Cogan SF. Neural stimulation and recording electrodes | 10:275–309 | <https://pubmed.ncbi.nlm.nih.gov/18429704/> | Electrochemistry review | Official abstract; limitations of interface and reversible-injection criteria |
| (McCreery et al., 1990, IEEE TBME) | McCreery DB et al. Charge density and charge per phase as cofactors in neural injury induced by electrical stimulation | 37(10):996–1001 | <https://pubmed.ncbi.nlm.nih.gov/2249872/> | Primary nonclinical study | Abstract and IEEE record; joint effect of phase charge and density, complete histological data not checked |
| (Shannon, 1992, IEEE TBME) | Shannon RV. A model of safe levels for electrical stimulation | 39(4):424–426 | <https://pubmed.ncbi.nlm.nih.gov/1592409/> | Empirical model paper | Abstract; empirical injury model, not a universal safety threshold |
| (Cogan et al., 2016, J Neural Eng) | Cogan SF et al. Tissue damage thresholds during therapeutic electrical stimulation | 13:021001 | <https://doi.org/10.1088/1741-2560/13/2/021001> | Safety review | PubMed abstract; macroelectrode/microelectrode differences and omitted variables |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM et al. Long-term safety and efficacy of intracortical microstimulation in humans | 18(858):eaec3728, 2026-07-15 | <https://doi.org/10.1126/scitranslmed.aec3728> | Early human feasibility study | Official abstract and searchable PMC passages at <https://pmc.ncbi.nlm.nih.gov/articles/PMC13633572/>; 27 cumulative years, more than 168 million pulses, 53 related AEs; direct full-text access restricted |
| (ISO, 14708-3:2017) | ISO. Implants for surgery — Active implantable medical devices — Part 3: Implantable neurostimulators | 2017 | <https://www.iso.org/standard/60539.html> | International standard | Official catalogue; applies to implantable neurostimulators, full text not obtained |
| (IEC, 60601-2-10 Ed.2.2) | IEC. Medical electrical equipment — Part 2-10: Particular requirements for the basic safety and essential performance of nerve and muscle stimulators | 2012+A1:2016+A2:2023 | <https://webstore.iec.ch/en/publication/81814> | International particular standard | Official catalogue; physical-medicine scope includes TENS/EMS, full text not obtained |
| (ISO, 14971:2019) | ISO. Medical devices — Application of risk management to medical devices | 2019 | <https://www.iso.org/standard/14971> | International standard | Official scope, not specific test limits |
| (FDA, 2021, Implanted BCI Guidance) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation — Non-clinical Testing and Clinical Considerations | 2021-05 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing> | Regulatory guidance | Official release page and scope of application; full text not verified page by page |
| (FDA, 2023, Physiologic Closed-Loop Control) | FDA. Technical Considerations for Medical Devices with Physiologic Closed-Loop Control Technology | 2023-09 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/technical-considerations-medical-devices-physiologic-closed-loop-control-technology> | Regulatory guidance | Official release page; design, nonclinical, animal, and labeling scope |
