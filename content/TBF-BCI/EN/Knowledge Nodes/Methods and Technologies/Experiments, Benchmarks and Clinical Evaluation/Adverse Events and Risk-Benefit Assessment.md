---
publish: true
type: method
title: Adverse Events and Risk-Benefit Assessment
description: For clinical research on brain–computer interfaces and the medical device lifecycle, standardizes the recording and statistics of adverse events, device deficiencies, exposure, and outcomes, and conducts risk-benefit evaluation by integrating clinical benefit, harm, alternatives, patient preferences, and uncertainty of evidence.
aliases:
- Adverse event assessment
- Benefit-risk assessment
- Clinical safety evaluation
- BCI clinical risk-benefit analysis
- Adverse Event and Benefit-Risk Assessment
review_status: needs_review
agent: GPT-6.2
---

# Adverse Events and Risk-Benefit Assessment

> **In one sentence:** Adverse event and risk–benefit assessment records real clinical events and device deficiencies in a traceable manner by severity, relatedness, and exposure conditions, and evaluates the clinical value of a brain–computer interface in light of the actual benefits under the intended use, residual risks, alternatives, and uncertainty of evidence (ISO, 14155:2026; ISO, 14971:2019; FDA, 2019, Benefit-Risk Guidance).

## Quick Understanding

A brain–computer interface (BCI) achieving high accuracy, a user being able to complete a certain experimental task, or a particular implant study observing no serious adverse events cannot by itself demonstrate a favorable risk–benefit balance for the whole system. Risk–benefit judgment requires linking technical performance to outcomes meaningful to patients while assessing the harms that may arise from implantation, device operation, long-term maintenance, withdrawal, and other conditions of use.

An adverse event (AE) is an event in clinical research that must be recorded under the applicable definition; it does not require that device relatedness be established at the outset. The "serious" in serious adverse event (SAE) is based on the event's consequences and specified criteria, not on the subject's subjective sense that the symptoms are very intense. A device deficiency can occur without harm but may still reveal an important safety issue. The three must not be used interchangeably.

**Event observation → classification and determination → subject and exposure statistics → risk control and residual risk → clinical benefit → comparison and uncertainty → a documented integrated assessment.** This process should run throughout the entire device lifecycle rather than filling in a risk–benefit score only at the end of a paper.

## Method Objectives and Applicability

Applies to research and clinical evaluation of medical devices for non-invasive, minimally invasive, and invasive BCIs, especially chronic implants, brain–spinal cord interfaces, bidirectional sensory feedback, and therapeutic closed-loop neurostimulation. Different technological routes, diseases, and target populations carry different risks and benefits; safety rankings cannot be obtained by simply comparing AE counts across studies.

| Level | Input | Main evaluation output |
| --- | --- | --- |
| Risk management | Intended use, hazards, risk control, and verification | Identified risks, residual risks, and gaps |
| Clinical observation | Medical events, device status, procedures, and exposure | AEs, SAEs, device-related events, and deficiencies |
| Clinical benefit | Tasks, function, quality of life, and actual use | Magnitude, probability, and duration of benefit |
| Statistics | Study subjects, time, events, and missingness | Proportions, rates, timing, and uncertainty of events |
| Decision | Alternatives, patient preferences, evidence quality | Use-specific integrated risk–benefit judgment |

This note is a research-methods node and does not replace the professional judgment of ethics committees, clinicians, independent event adjudication committees, regulators, or device sponsors. Conditions for patient implantation, treatment, or cessation of stimulation must not be defined on the basis of this note. Actual clinical events must be handled and reported promptly in accordance with the approved protocol and applicable law.

## Basic Principles

### 1. Hazards, Hazardous Situations, Harm, and Risk

ISO 14971:2019 provides terminology, principles, and a process for medical device risk management. The basic concept of risk is the combination of the probability of occurrence of harm and the severity of that harm, not merely the probability that a failure occurs (ISO, 14971:2019).

For example: distortion in neural acquisition is a potential failure; distortion entering the decoder may produce an erroneous state; a malfunction of the actual actuator may expose the user to a hazardous situation; and if it causes physical injury, that constitutes harm. Multiple events need to be linked logically and with evidence; each packet loss cannot be counted directly as one clinical harm.

To express a certain event chain in pedagogical form, let $F$ be a failure, $E$ the hazardous situation arising from it, and $H$ harm. When only this specified path is considered and the events have the corresponding conditional relationships:

$$
P(F\cap E\cap H)=P(F)P(E\mid F)P(H\mid F,E).
$$

This is only the chain rule of probability and does not mean that all harm necessarily arises from a failure. Surgical trauma in normal use, stimulation side effects, user actions, and other events may also cause harm. When verifiable probabilities are lacking, uncertainty should be made explicit rather than passing off subjective scores as probabilities.

### 2. Clinical Event Classification and Device Deficiencies

The following is a conceptual organization combining terminology from clinical research on medical devices; it is not a word-for-word translation of the standard. Formal definitions, applicable subjects, levels of causality, and reporting requirements must be consulted in the approved study protocol and the applicable jurisdiction.

| Term | Working understanding | Must be distinguished from |
| --- | --- | --- |
| AE | An unfavorable medical event occurring in clinical research that meets the definition | Does not presuppose confirmed device relatedness |
| SAE | An AE meeting specified criteria for seriousness or medical importance | Different from subjective intensity (mild/moderate/severe) |
| ADE | An AE related to device use | Relatedness must be determined according to specified rules |
| SADE | A device-related AE with consequences corresponding to an SAE | Not equal to all serious events |
| Device deficiency | A nonconformity related to device identity, quality, reliability, safety, or performance | Harm or an AE may not yet have occurred |
| Unanticipated device-related event | Expectedness and seriousness judged under applicable regulations and the study protocol | Cannot be simply equated with all events of unknown cause |

The official catalog and public terminology preview of ISO 14155:2026 cover clinical investigations, serious device-related events, and urgent safety signals; the new edition also strengthens consideration of adverse event reporting, data monitoring, residual risk, and missing data (ISO, 14155:2026). UADE (unanticipated adverse device effect) in the U.S. IDE system is a specific regulatory definition and cannot be interchanged unconditionally with all ISO terms.

For each event, record at least separately: seriousness, symptom intensity, relatedness to the device and study procedures, expectedness, reversibility, treatment, and outcome. These fields may be combined differently: for example, an event with intense symptoms that does not meet SAE criteria; or an event with mild symptoms that nevertheless requires hospitalization and meets the corresponding seriousness criterion. A single "minor/serious" field must not replace formal determination.

### 3. Relatedness and Root Cause

An event occurring after implantation or stimulation does not automatically prove that it was caused by the device; conversely, the presence of an underlying disease should not automatically exclude a contribution from the device or procedure. Determination should consider temporal relationship, medical plausibility, the actual state of the device, alternative explanations, prior events, changes after cessation of the relevant exposure, and available examinations. Where humans are involved, potentially risky exposure must not be re-administered merely to confirm causality.

It is recommended to record different association targets independently:

- Implantation, explantation, or other medical procedures required by the study.
- The implant, electrodes, leads, connections, and external equipment.
- Recording, stimulation, control algorithms, and human–machine interaction.
- Underlying disease, comorbidities, other treatments, or environmental events.
- Cause unknown or insufficient information.

A single event may be associated with multiple factors. If the classification allows multiple attributions, whether the sums double-count must be made explicit; the counts of attributions in different categories must not be added up as the number of all independent events. Root-cause analysis may reveal technical causes, but medical relatedness and formal reporting categories still require the corresponding professional judgment.

### 4. BCI-Specific Risk Structure

| Risk domain | Possible observations | Evaluation boundary |
| --- | --- | --- |
| Invasive procedures | Bleeding, infection, tissue or vascular injury, anesthesia-related events | Evaluated according to the specific implant approach and procedure |
| Chronic implantation | Tissue reaction, material or connection failure, long-term maintenance burden | Technical failures and medical events recorded separately |
| Neural stimulation | Off-target sensations, abnormal neural responses, therapeutic side effects | Actual output, exposure, and clinical outcomes must be linked |
| Neural recording and decoding | Misidentification, missed detection, stale data, unavailability | Errors do not necessarily cause harm; actual consequences must be analyzed |
| External actuation | Unintended movement, control interruption, falls, etc. | Intended use, assistive conditions, and physical output verified independently |
| Information and privacy | Neural data leakage, erroneous authorization, compromised control integrity | Distinguish informational harm from its clinical consequences |
| Long-term use and withdrawal | Maintenance, dependence, reoperation, interruption of support | Actual use and reasons for withdrawal require long-term observation |

This matrix is an example of risk identification, not a complete adverse event incidence or inevitable outcome for any BCI. Endovascular, intracortical, epicortical, and non-invasive methods have different risk structures; overall benefit–risk rankings must not be inferred from the degree of invasiveness alone.

### 5. Statistical Denominators: People, Events, Time, and Exposure

At least the following quantities should be distinguished:

| Measure | Computational basis | Question answered |
| --- | --- | --- |
| Proportion of affected participants | Number of people with at least one target event / applicable number of participants | How many people experienced an event |
| Number of events | Total number of events meeting the definition | How many events were observed |
| Event rate | Number of events / sum of participants' time at risk | Frequency of events per unit follow-up time |
| Device exposure | Array-days, device-days, etc. | Scope of observation at the device level |
| Operational exposure | Hours of use, tasks, stimulation sequences, etc. | Exposure to specific activities or outputs |
| Cumulative incidence | Probability of the target outcome occurring within a specified period | A patient's risk over a specified period |

If $N_{\rm event}$ is the total number of specified events and $T_i$ the observation time at risk for participant $i$, the crude event rate can be written as

$$
IR=\frac{N_{\rm event}}{\sum_i T_i}.
$$

The unit of this quantity is events per person-time, not a percentage. The same person may experience multiple events; if a recurrent-event model is used, within-individual correlation, time dependence, and differing exposure must be considered. If first events are counted, time at risk must be calculated according to predefined rules. Device-days are not participant-days; array-days may exceed participant-days because one subject can have multiple arrays. The number of pulses is also not the number of independent patients, and population clinical risk cannot be estimated directly from the total number of pulses.

### 6. Small Samples, Zero Events, and Time-to-Event

For $n$ independent, homogeneous participants observed over the same fixed period, if the target binomial event count is zero, the one-sided 95% exact upper bound is

$$
p_U=1-0.05^{1/n}.
$$

For example, at $n=4$ the upper bound is about 52.7%; at $n=14$ it is about 19.3%. These are statistical demonstrations, not risk conclusions obtained by directly reanalyzing a specific BCI trial. Actual event definitions, differing follow-up, loss to follow-up, underlying disease, and recurrence break the simple model. If the goal is a first-event rate per unit time, an appropriate time-at-risk model is also needed.

For time to first event, right censoring, interval censoring, and competing events must be distinguished. Death or withdrawal of a study subject may prevent later occurrence of a specific device event; when death is a competing event, the complement of an ordinary Kaplan–Meier estimate usually cannot be interpreted directly as the actual cumulative incidence accounting for competing events. The analysis should state the study objective and the quantity being estimated.

If a study reports "no serious adverse events," one must check whether this means no SAEs at all, no device-related SAEs, no predefined serious safety endpoint, or simply no events during a particular observation period. Any one of these conclusions must not be used to rewrite the others.

### 7. Benefit Assessment: From Technical Efficacy to Clinical Value

| Level | Example | Cannot be directly inferred |
| --- | --- | --- |
| Technical performance | Decoding AUC, accuracy, signal stability | Improvement in patient function |
| Task capability | Cursor control, spelling, object manipulation | Independent use in daily life |
| Functional benefit | Communication ability, mobility, activities of daily living | Quality-of-life improvement for all patients |
| User experience | Usability, fatigue, sense of control, burden | Physiological safety or long-term benefit |
| Clinical benefit | Meaningful change in effective function or health status for the patient | Risks are necessarily acceptable |

Within the same task, completion rate, completion time, errors, error correction, and assistance can be evaluated together. Computing the median time over successful trials alone cannot reflect the overall burden caused by failures; communication outcomes with language-model assistance should also be distinguished from raw decoding and actual error-correction conditions. For chronic implanted BCIs, actual availability, recalibration, maintenance, reliance on personnel, home environment, and continued use should all be reported.

The FDA 2019 benefit–risk guidance applies to the corresponding PMA and De Novo decision contexts; its framework attends to the type, magnitude, probability of occurrence, and duration of benefit, as well as to risks and uncertainties. This framework is not a scoring device that guarantees approval (FDA, 2019, Benefit-Risk Guidance).

### 8. Structured Integration of Risk and Benefit

Risk–benefit assessment is not the subtraction of a percentage of all harms from all benefits. Different dimensions, severities, reversibilities, time courses, and patient values need independent evaluation. Where there is sufficient basis, trade-offs may also be explored through multi-criteria decision analysis, for example:

$$
V=\sum_j w_jv_j.
$$

Here $v_j$ is a comparable value scale constructed by explicit rules, and $w_j$ are weights reasonably obtained on that scale. This form is used only to illustrate quantitative trade-offs pedagogically; uncalibrated 1–5 scores must not be multiplied by arbitrary weights to form a safety conclusion about a medical device. Certain severe or unacceptable risks may require separate constraints and must not be simply offset by high values on other metrics.

A practical assessment should state at least:

- Current condition, unmet needs, and available alternatives.
- For which patients, which target functions, and over what time horizon how much benefit can be obtained.
- Probability, severity, reversibility, persistence, and need for intervention for each type of harm.
- The actual effect of risk control and the residual risk.
- Quality, representativeness, sample, and follow-up uncertainty of the clinical evidence.
- Patient preferences, acceptable burden, and attitude toward uncertainty.
- Reasons for further research, monitoring, or restricted use.

The separate FDA 2019 guidance on uncertainty emphasizes uncertainty of evidence in benefit–risk decisions; absence of data must not be automatically interpreted as low risk (FDA, 2019, Uncertainty Guidance).

### 9. Patient Preferences and Ethical Boundaries

Patient preference information (PPI) can help understand how patients trade off benefits, risks, and burdens under specific conditions. In March 2026, FDA formally issued guidance on voluntary patient preference information over the total product life cycle (FDA, 2026, Patient Preference Guidance). It does not mean that a patient's expressed willingness to accept a risk is sufficient to demonstrate device safety or to waive ethical and regulatory requirements.

BCI requires particular attention to communication barriers, the influence of assisting personnel, patients' expectations of experimental technology, and commitments to ongoing support. Informed consent and opinion-collection processes appropriate to the subjects' abilities, language, and means of communication should be used. Patient-reported experience and preferences differ from objective clinical safety outcomes and must be retained alongside them. For users highly dependent on the device, the effects of withdrawal, study end, and interruption of support are also risk–benefit factors that should be carefully evaluated.

## Implementation Workflow and Key Parameters

### 1. Applicable Basis and Versions

| Document | Verified version and scope |
| --- | --- |
| ISO 14971 | 2019; risk-management process for medical devices |
| ISO 14155 | 2026, 4th edition; GCP for clinical investigations of medical devices in human subjects |
| ISO/TS 24971-2 | 2026; specific risk-management guidance for machine-learning medical devices |
| FDA implanted BCI guidance | 2021-05; non-clinical testing and clinical considerations for implanted BCIs in patients with paralysis or amputation |
| FDA benefit–risk guidance | 2019-08; scenarios such as PMA and De Novo |
| FDA patient preference guidance | 2026-03; voluntary PPI over the total product life cycle |

Source: (ISO, 14971:2019; ISO, 14155:2026; ISO, TS 24971-2:2026; FDA, 2021, Implanted BCI; FDA, 2019, Benefit-Risk Guidance; FDA, 2026, Patient Preference Guidance).

The official ISO catalog marks ISO 14155:2020 as withdrawn and lists the 2026 formal edition. The publication status of the 2026 edition and its recognition, implementation, and transition policies in different jurisdictions are separate matters; this pass did not verify item by item the specific recognition status of the new edition by FDA or other regions, nor obtain the full authorized standard clauses. ISO/TS 24971-2 is a technical specification for machine-learning risk management and does not replace ISO 14971 or real clinical validation.

### 2. Study Design and Event Management

1. Fix the intended use, target population, device and software configuration, clinical procedures, and comparator conditions.
2. Define event classification, expectedness, relatedness, seriousness, observation period, and predefined clinical endpoints based on risk management.
3. Establish mechanisms for active and passive event collection, device deficiency records, clinical management, and independent review.
4. Carry out actual reporting and follow-up in accordance with the approved protocol and applicable regulations; do not wait for statistical analysis to be completed before handling safety events.
5. Predefine the analysis population, observation and exposure time, recurrent and competing events, and handling of missingness and withdrawal.
6. Summarize technical, clinical, and patient-relevant benefits in a stratified manner while integrating residual risk and uncertainty.
7. Update risk records, corrective actions, retesting, follow-up, and subsequent study plans; re-evaluate when the design or indication changes.

### 3. Event Data Dictionary

| Field | What to record |
| --- | --- |
| Identity | Controlled participant, event ID, device and component versions |
| Time | Onset, first awareness, recording, management, outcome, and observation period |
| Classification | Raw medical description, coding, and classification version |
| Seriousness | Applicable SAE criteria and basis for judgment |
| Intensity | Symptom intensity as specified by the protocol |
| Relatedness | Device, procedure, underlying disease, and other factors |
| Expectedness | Correspondence to the risk information and protocol in effect at the time |
| Exposure | Implant status, actual use, stimulation, or other relevant exposure |
| Device evidence | Status, actual output, logs, deficiencies, and investigations |
| Outcome | Recovery, persistence, sequelae, death, or unknown |
| Review | Adjudicator, date, reasons for changes, and retained history |
| Follow-up | Management, risk control, reporting status, and retesting |

A change in the status of the same medical event does not necessarily constitute a new event; rules for merging, recurrence, and duplicate records should be established. Different events must not be arbitrarily merged to lower the event count, nor must the same event be accumulated repeatedly from multiple reporting sources. Personal health data requires appropriate access control and controlled identity management.

### 4. Example of Regulatory Reporting: U.S. IDE

The official FDA IDE Reports page states that under the corresponding requirements of 21 CFR 812.150, investigators should report a UADE to the sponsor and the reviewing IRB as soon as possible and no later than 10 working days after first becoming aware of it; the sponsor must report the results of its evaluation to FDA, the relevant reviewing IRB, and the investigators within 10 working days of first receiving notification (FDA, IDE Reports).

The above is only an example of specific U.S. IDE obligations, not a universal deadline for all AEs, nor does it mean that urgent clinical management may be delayed until the tenth day. Other safety-reporting, stopping, informed-consent, and post-market obligations may differ. The specific protocol, regulations, and reporting recipients must be confirmed by the responsible team; this note has not conducted a complete regulatory review of China, the EU, or other jurisdictions.

## Performance Evaluation and Quality Control

### 1. Quality of Event Recording and Determination

| QC item | Verification target |
| --- | --- |
| Completeness | Retain all events, deficiencies, withdrawals, and unresolved outcomes that should be recorded |
| Consistency of determination | Similar events judged by consistent criteria for seriousness, relatedness, and expectedness |
| Time sequence | Event and reporting times are authentic and device logs can be linked |
| Denominator | Analysis population, follow-up, device-days, and use exposure are explicit |
| Independence | Event review separated from raw evidence, with appropriate independent adjudication |
| Risk closure | Events correspond to risk items, corrections, and retesting |
| Privacy | Controlled access, necessary fields, and auditable traceability |

Unfavorable or uncertain conclusions must be retained. If independent adjudicators disagree, the original determinations, resolution of differences, and final basis should be recorded without overwriting history. One must not display only the proportion of events unrelated to the device or results from successful tasks.

### 2. Comparison and Bias

Single-arm early feasibility studies help detect safety signals but cannot directly estimate the causal risk difference relative to another device. Participants may differ in underlying disease, exposure environment, care, implantation approach, reporting sensitivity, and length of follow-up. Controlled studies should match these conditions as far as possible, prespecify endpoints and the target of estimation, and report effect sizes and intervals.

For the same time frame, the same outcome, and comparable study populations, the risk difference can be written as $RD=p_1-p_0$ and the risk ratio as $RR=p_1/p_0$ (with a nonzero denominator). These quantities cannot be computed arbitrarily across non-equivalent denominators from different studies. If the comparison involves recurrent events, censoring, or competing risks, an appropriate estimator should be chosen. Pooling multiple small-sample studies does not necessarily remove bias.

### 3. Risk–Benefit Evidence Matrix

For each benefit or risk, it is recommended to record: intended use, outcome definition, evaluation time course, actual population and denominator, point estimate and uncertainty, evidence design, applicability, bias, risk control, and items still to be supplemented. Severe harms should be reviewed separately; a lack of evidence must not be counted as zero risk. For patient preferences, the collection method, sample selection, question framing, and heterogeneity should be recorded; a simple agreement rate must not replace a genuine trade-off.

## Relationship to Brain–Computer Interfaces

Invasive BCIs may have value in long-term functional improvement, independent communication, sensory restoration, or therapeutic benefit, but must be evaluated according to the specific indication and alternatives. Non-invasive methods also carry skin, fatigue, privacy, and miscontrol risks; implantation status must not be the sole criterion. Algorithm benchmarks, long-term device reliability, HIL, stimulation safety, and biocompatibility evidence jointly support risk assessment, but no single node independently demonstrates a favorable clinical risk–benefit balance.

This node is the convergence point of clinical and risk evidence and should be bound to the actual device version, raw adverse event data, real functional outcomes, and continued-use records; it should not merely aggregate the most prominent peak-performance and zero-event results from papers.

## Representative Studies and Reproduction Information

### 1. The BrainGate Prospective Safety and Feasibility Study

(Rubin et al., 2023, Neurology) is an interim safety report of a prospective, open-label, non-randomized BrainGate feasibility study (NCT00912041), covering 14 implanted participants from 2004 through the end of 2021.

| Reported in the source | Statistical meaning |
| --- | --- |
| 14 participants | Human study sample size |
| Mean implant duration 872 days | Not the same follow-up for every participant |
| 12,203 participant-days of safety observation | Participant-time denominator |
| More than 17,000 array-days | Some participants had two arrays; different from participant-days |
| 342 AEs | Number of all recorded events, not number of people |
| 68 device-related AEs | Event count under the authors' classification |
| 6 device-related SAEs | Cannot be written as "no SAEs" |
| 35/68 related AEs were skin-incision or percutaneous-connection-site-related changes | About half of device-related events, not about half of participants experiencing the event |

The authors report no safety event requiring device explantation, no unanticipated adverse device effect, no intracranial infection, no device-related death, and no event causing permanently increased disability. These are predefined serious outcomes and actual follow-up observations, not equivalent to no serious adverse events at all in the study. The source's comparisons with other devices belong to the study discussion and are not randomized matched comparisons with other BCIs.

For a purely descriptive calculation, 68/12,203×1,000≈5.57 device-related AEs per 1,000 participant-days. This is a crude-rate demonstration by this node using the abstract's denominator, not an adjusted incidence rate or per-person probability of an event reported by the authors; event recurrence and heterogeneity are not modeled, so no cross-product safety ranking can be based on it.

The formal PubMed abstract, journal DOI, and searched PMC HTML passages were verified; per-participant tables, adverse event timing, and relatedness were not recomputed table by table. The data cutoff is the end of 2021, not a complete safety picture for all BrainGate users through 2026.

### 2. The Endovascular SWITCH Safety Study

(Mitchell et al., 2023, JAMA Neurol) is a single-center prospective first-in-human endovascular BCI study. The abstract states that the study assessed five patients with severe bilateral upper-limb paralysis; the formal title and the reporting basis for completed implantation and follow-up refer to four patients. Four completed 12-month follow-up, and the authors reported no SAEs, no vascular occlusion, and no device migration.

"Assessed five people" and "four followed" have different denominators and cannot both be treated as the number observed after implantation. The study is a small-scale feasibility trial; absence of serious events cannot prove that endovascular interfaces are generally safe, nor can it be compared directly with the device-related SAE count of BrainGate. The formal PubMed abstract and title were verified; the full process from enrollment to implantation, reasons for non-implantation, all non-serious events, and actual-use data remain to be checked item by item against the full text.

### 3. Proper Use of the 2026 Long-Term Performance Evidence

(Hahn et al., 2026, Nat Med) analyzed long-term recording and motor decoding in 14 BrainGate participants, 20 arrays, and 2,289 recording sessions. The longest recording duration in the study was about 7.3 years. This evidence helps understand the sustainability of long-term neural recording and function, but it is not a newly added independent safety cohort of 14 people, nor a tally of clinical benefit or device adverse events for all participants. The study overlaps in study population with the Rubin 2023 report, so the numbers of people cannot simply be added.

This pass verified the formal abstract and DOI; direct access to the full text was restricted, so no recomputation was done. It is cross-maintained with the "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Long-Term Implant Reliability Testing|Long-Term Implant Reliability Testing]]" node to avoid treating long-term technical performance as independent clinical safety evidence.

### 4. Standards and Regulatory Materials

The official catalogs and some public previews of ISO 14155:2026, ISO 14971:2019, and ISO/TS 24971-2:2026 have been verified; the FDA 2019 benefit–risk and uncertainty guidances, the 2021 implanted BCI guidance, the 2026 formal PPI guidance, and the official IDE Reports HTML page have been verified. The PDF bodies of all standards and guidances were not obtained and read page by page; the matrices, statistical formulas, and workflows in this note are methodological organization and do not constitute any conclusion about device compliance or risk acceptance.

## Applicability Limits and Failure Conditions

- Adverse events, serious adverse events, device deficiencies, and clinical harm are not the same statistical object.
- Seriousness, symptom intensity, relatedness, and expectedness must be determined separately.
- Event counts, numbers of affected people, participant-days, array-days, and stimulation exposure must not be mixed.
- Zero events does not mean zero risk; small samples, censoring, reporting, and competing events affect conclusions.
- High decoding accuracy, individual-case function, and clinically important benefit to patients require different evidence.
- Patient preferences and unmet needs cannot replace safety validation and ethical oversight.
- Event proportions from different populations, devices, and follow-up across studies do not support simple safety rankings.
- International standard publication, regulatory recognition, and specific study approval conditions differ and require independent verification.

To be supplemented: complete risk-management documents for the target device, formal standard clauses and applicable jurisdictions, participant-by-participant adverse event and timing data, independent adjudication and long-term clinical benefit, withdrawal and support plans, patient preferences, and matched-control evidence. This pass performs no real clinical determination, regulatory submission, or clinical trial recomputation.

## Related Nodes

Long-term implant reliability testing; biocompatibility evaluation methods; electrical stimulation safety testing; electromagnetic compatibility and electrical safety testing; fault detection and degradation control; neural data encryption and access control; hardware-in-the-loop testing; MOABB benchmark evaluation. Actual archiving and wikilink targets have not been verified.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (ISO, 14971:2019)|ISO. Medical devices — Application of risk management to medical devices|2019|<https://www.iso.org/standard/14971>|International standard|Official scope; risk-management process, full text not obtained |
| (ISO, 14155:2026)|ISO. Clinical investigation of medical devices for human subjects — Good clinical practice|2026, 4th edition|<https://www.iso.org/standard/14155>; <https://www.iso.org/obp/ui?_escaped_fragment_=iso%3Astd%3Aiso%3A14155%3Aed-4%3Av1%3Aen>|International standard|Official catalog and public terminology preview; events, risks, and clinical investigations; full clauses not obtained |
| (ISO, TS 24971-2:2026)|ISO. Medical devices — Guidance on the application of ISO 14971 — Part 2: Machine learning in artificial intelligence|2026|<https://www.iso.org/standard/24971-2>|International technical specification|Official scope; machine-learning-specific risks, full text not obtained |
| (FDA, 2019, Benefit-Risk Guidance)|FDA. Factors to Consider When Making Benefit-Risk Determinations in Medical Device Premarket Approval and De Novo Classifications|2019-08|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/factors-consider-when-making-benefit-risk-determinations-medical-device-premarket-approval-and-de>|Regulatory guidance|Official publication page; use-specific benefit–risk, PDF not verified page by page |
| (FDA, 2019, Uncertainty Guidance)|FDA. Consideration of Uncertainty in Making Benefit-Risk Determinations in Medical Device Premarket Approvals, De Novo Classifications, and Humanitarian Device Exemptions|2019-08|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/consideration-uncertainty-making-benefit-risk-determinations-medical-device-premarket-approvals-de>|Regulatory guidance|Official publication page; uncertainty of evidence |
| (FDA, 2021, Implanted BCI)|FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation — Non-clinical Testing and Clinical Considerations|2021-05|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing>|Regulatory guidance|Official publication page; scope of implanted BCI studies |
| (FDA, 2026, Patient Preference Guidance)|FDA. Incorporating Voluntary Patient Preference Information over the Total Product Life Cycle|2026-03, formal guidance|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/incorporating-voluntary-patient-preference-information-over-total-product-life-cycle>|Regulatory guidance|Official publication page and scope; voluntary PPI, not verified page by page |
| (FDA, IDE Reports)|FDA. IDE Reports|Official HTML page, retrieved 2026-12-08|<https://www.fda.gov/medical-devices/investigational-device-exemption-ide/ide-reports>|Regulatory note|UADE reporting example under 21 CFR 812.150; not a requirement in all jurisdictions |
| (Rubin et al., 2023, Neurology)|Rubin DB et al. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System|100(11):e1177–e1192|<https://doi.org/10.1212/WNL.0000000000201707>; <https://pmc.ncbi.nlm.nih.gov/articles/PMC10074470/>|Prospective human feasibility safety study|Abstract and searched HTML body; 14 people, 12,203 participant-days, 68 related AEs, and 6 related SAEs |
| (Mitchell et al., 2023, JAMA Neurol)|Mitchell P et al. Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) Study|2023|<https://pubmed.ncbi.nlm.nih.gov/36622685/>|Prospective human feasibility study|Formal abstract; 5 assessed, 4 completed 12-month follow-up; full process to be verified |
| (Hahn et al., 2026, Nat Med)|Hahn NV, Stein E, BrainGate Consortium et al. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period|2026-11-26|<https://doi.org/10.1038/s41591-026-04530-3>; <https://pubmed.ncbi.nlm.nih.gov/43099185/>|Retrospective human long-term performance study|Formal abstract and searched body-text passages; not an independent safety cohort |
