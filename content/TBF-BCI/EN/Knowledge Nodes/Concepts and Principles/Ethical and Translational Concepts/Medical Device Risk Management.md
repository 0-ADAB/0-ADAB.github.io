---
publish: true
type: concept
title: "Medical Device Risk Management"
description: "Medical device risk management is a systematic process of identifying hazards, estimating and evaluating risks, implementing controls, and monitoring their effectiveness throughout the device lifecycle. ISO 14971:2019 specifies the terminology, principles, and process, explicitly applies them to all stages of the medical device lifecycle, but does not specify acceptable risk levels; China has adopted it as GB/T 42062-2022. The Regulation on the Supervision and Administration of Medical Devices lists 'risk management and whole-process control' as regulatory principles and requires product risk analysis materials in registration submissions. For brain–computer interfaces, risk resides at three levels: implantation surgery, system reliability, and neural data/decoding."
aliases:
  - Risk Management
  - Medical Device Risk Management
  - Device Risk Management
  - medical device risk management
  - ISO 14971
  - GB/T 42062
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# Medical Device Risk Management

> One-sentence definition: Medical device risk management is the process of systematically identifying hazards, estimating and evaluating risks, implementing control measures, and monitoring their effectiveness throughout the device lifecycle; ISO 14971:2019 provides the terminology, principles, and process, China has adopted it as GB/T 42062-2022, and administrative regulations establish risk management as both a regulatory principle and a registration obligation.

## Quick Understanding

| Step | Question to answer | Typical output |
|---|---|---|
| Risk management plan | Evaluation scope, responsibilities, acceptability criteria, and how overall residual risk is evaluated | Risk management plan |
| Hazard identification and risk estimation | What can go wrong, what harm can it cause patients/users, and how likely and severe is it? | Hazard list, risk estimates |
| Risk evaluation | Which risks exceed the acceptability criteria established in the plan? | Risk items requiring control |
| Risk control | Which measures among design, protective measures, and information for use reduce risk, and is residual risk after control acceptable? | Control measures and residual risk evaluation |
| Overall residual risk and benefit–risk | Taken together, are all residual risks acceptable, and do benefits outweigh risks? | Risk management report |
| Production and post-production | Do new hazards or control failures appear after marketing? | Information collection and analysis, re-evaluation, recall |

Three core judgments:

1. **The object of risk management is "harm," not "failure."** ISO 14971:2019 places risk within a harm framework and requires identifying hazards, estimating and evaluating associated risks, controlling risks, and monitoring the effectiveness of control measures (S1). Device failure is only an event; it must be linked to harmful consequences for patients or users to constitute a risk requiring management.
2. **Acceptability must be specified in advance, not explained after the fact.** The standard requires manufacturers to establish objective criteria for risk acceptability, but the standard itself does not specify acceptable levels (S1); the method for evaluating overall residual risk and the acceptance criteria must be determined in the risk management plan, and before marketing the plan's implementation must be reviewed and included in the risk management report (S5).
3. **Risk management is a lifecycle-spanning closed loop, not a one-time pre-registration document.** The standard requires evaluating production and post-production information and taking action accordingly (S1, S5); the Regulation on the Supervision and Administration of Medical Devices further makes adverse event surveillance, re-evaluation, and recall obligations of registrants (S3).

## Conceptual Definitions and Boundaries

**Definition.** Risk management is the systematic process of identifying hazards, estimating and evaluating risks, implementing risk controls, and monitoring the effectiveness of controls; ISO 14971:2019 specifies the terminology, principles, and process, covers software as a medical device and in vitro diagnostic devices, and requires application at all stages of the medical device lifecycle (S1).

**Distinction from related concepts.**

| Concept | Relationship to risk management |
|---|---|
| Quality management system (QMS) | Risk management may be part of a QMS, but ISO 14971 itself does not require establishment of a QMS (S1) |
| Benefit–risk analysis | A component of the risk management process; the 2019 edition adds a definition of benefit and aligns benefit–risk terminology with the EU MDR/IVDR (S5) |
| Post-market surveillance and adverse event reporting | An input to risk management: post-production information triggers risk re-evaluation (S1, S3) |
| Usability engineering | Use error is a source of hazards, and the standard explicitly covers usability-related risks (S1) |
| Information security and data security | The 2019 edition makes clear that the process can manage data and system security risks (S5); for BCI neural data and decoding risks, see also the neural data privacy node |

**Issues outside risk management.** The standard explicitly does not apply to clinical decisions about whether to use a device in a particular clinical procedure, nor to business risk management (S1).

## Core Principles and Key Properties

1. **Risk is characterized jointly by probability and severity.** Risk is a combination of the probability of occurrence of harm and its severity; for each identified hazard both must be estimated, and whether the risk is acceptable must be evaluated (S1).
2. **Plan first.** The risk management plan establishes scope, responsibilities, acceptability criteria, and the method for evaluating overall residual risk; without criteria set in the plan, risk evaluation has no reference point (S1, S5).
3. **Control measures operate through design, protective measures, and information for use.** Residual risk must be evaluated after control; if it remains unacceptable, one must return to the control step to reduce it further rather than conclude with "this is noted in the instructions" (S1).
4. **Overall residual risk is evaluated separately.** The acceptability of each individual risk does not mean that all residual risks taken together are acceptable; the 2019 edition requires the method and criteria for evaluating overall residual risk to be written into the plan and consolidates disclosure of overall residual risk in the corresponding clauses (S5).
5. **Production and post-production information form a feedback loop.** The standard requires collecting and reviewing production and post-production information to identify new hazards or control failures; Chinese regulations concretize this loop as adverse event surveillance, re-evaluation, and recall (S1, S3).
6. **Documentation and traceability.** The risk management plan, risk analysis, control measures, residual risk evaluation, and risk management report must correspond to one another, with pre-market review of plan implementation (S5).

## Relationship to Brain–Computer Interfaces

1. **Risk is distributed across three levels.** Implantation and surgery level: brain injury, inflammatory response, skin erosion and abnormal bone growth, electromagnetic radiation, and attenuation or disappearance of brain signals and device failure during long-term use (S4, Guideline 5.2); system level: reliability, controllability, and safety, device identity authentication, information encryption, and system protection (S4, Guideline 4.5); data and algorithm level: neural data leakage and decoding errors (see the [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Ethical and Translational Concepts/Neural Data Privacy and Mental Privacy|Neural Data Privacy and Mental Privacy]] node).
2. **Ethical review turns risk management into process requirements.** Section 3.4 of the Ethical Guidelines for Brain–Computer Interface Research requires controlling research risks with high scientific standards and professional norms, conducting ethical and data security reviews, monitoring risk throughout the research process, and dynamically adjusting control and management measures (S4); section 4.5 requires establishing operating procedures, error-correction mechanisms, emergency plans, termination procedures, and remedial emergency guidance (S4).
3. **The registration pathway makes risk materials mandatory.** Article 14 of the Regulation on the Supervision and Administration of Medical Devices lists "product risk analysis materials" among registration/filing materials; Article 20 requires registrants to formulate post-market study and risk control plans, conduct adverse event surveillance and re-evaluation, and establish traceability and recall systems (S3).
4. **The preclinical evidence chain serves risk estimation.** Guideline 4.1 requires biocompatibility test reports, type test reports, and large-animal safety and efficacy reports; invasive research must have sufficient safety and efficacy evidence and minimize tissue damage and infection risk (S4).
5. **Classification management is organized around risk.** Article 6 of the Regulation divides devices into three classes according to risk, and assessment of risk must consider intended purpose, structural characteristics, and method of use (S3); this determines whether a BCI product follows filing, registration, or a stricter approval pathway.

## Key Studies and Evidence (as needed)

- **Standard baseline.** ISO 14971:2019 was published on 2019-12-10 and is the current international baseline; it specifies risk management terminology, principles, and process, covers software and in vitro diagnostic devices, and states that it does not specify acceptable risk levels (S1); application guidance is found in ISO/TR 24971 (S1).
- **Chinese adoption.** GB/T 42062-2022, _Medical devices — Application of risk management to medical devices_, is the national adoption of ISO 14971:2019; published 2022-10-14 and implemented 2023-11-01, it is the current national standard (S2); the earlier industry-standard version was YY/T 0316-2016 (S6).
- **Main changes in the 2019 edition (according to industry interpretation).** Three definitions were added—benefit, reasonably foreseeable misuse, and state of the art; benefit–risk analysis terminology is aligned with the EU MDR/IVDR; the method and criteria for evaluating overall residual risk must be determined in the plan; pre-market review of risk management plan implementation must be included in the report; and production and post-production information clauses were refined (S5).
- **Regulatory principles and obligations.** Article 5 of the Regulation establishes the principles of "risk management, whole-process control, scientific regulation, and social co-governance"; Article 13 requires registrants and filing entities to be responsible for safety and effectiveness throughout research and development, manufacturing, distribution, and use; Articles 61–65 address adverse event surveillance, Article 66 specifies re-evaluation circumstances, and Article 67 addresses recall (S3).
- **Evidence gap.** This search did not obtain a systematic list of empirical risk management studies specific to implantable brain–computer interfaces (such as publicly available FMEA/HAZOP cases); the full text of ISO 14971 is a paid standard, so this page relies on its official scope summary (S1) and an attributed secondary interpretation (S5), and clause-level citations require verification against the formal text.

## Applicability Limits and Uncertainties

1. **Standards provide a framework, not thresholds.** Acceptable risk levels are determined by regulatory requirements and by manufacturers in their plans and differ across jurisdictions; the same set of criteria cannot be directly applied to cross-regional applications (S1).
2. **Citation boundaries for paywalled texts.** The full texts of ISO 14971 and GB/T 42062 were not publicly accessible; descriptions of clause structure on this page come from the official scope summary (S1) and industry interpretation (S5), and specific clause numbers and wording should be checked against the formal versions.
3. **The timescale of long-term implantation exceeds pre-market studies.** BCI implants must function in the body for years or even decades, and the guideline requires long-term safety evaluation and verification (S4), but long-term failure modes can accumulate only through post-market surveillance (S3).
4. **Software and algorithm risks are still evolving.** The standard covers data and system security (S5), but public materials give no conclusion on whether risks such as adaptive algorithm drift and adversarial examples are adequately covered by current hazard lists (inference; specific standard clauses not verified).
5. **Risk management cannot replace ethical judgment.** Acceptable risk does not equal ethical acceptability; requirements such as informed consent and equitable access are independent of the risk management process (S4).

## Related Nodes

- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Ethical and Translational Concepts/Medical Device Lifecycle and Regulatory Pathways|Medical Device Lifecycle and Regulatory Pathways]] — The institutional framework for registration, changes, re-evaluation, and recall (this page is still a skeleton)
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Ethical and Translational Concepts/Basic Concepts of Clinical Trials and Post-Market Surveillance|Basic Concepts of Clinical Trials and Post-Market Surveillance]] — Sources of evidence on adverse events and re-evaluation
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Ethical and Translational Concepts/Neural Data Privacy and Mental Privacy|Neural Data Privacy and Mental Privacy]] — Risk boundaries for neural data and decoding outputs
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Ethical and Translational Concepts/Equity and Accessibility in Neurotechnology|Equity and Accessibility in Neurotechnology]] — Distribution of risks and burdens across populations
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Ethical and Translational Concepts/Informed Consent and Decision-Making Capacity|Informed Consent and Decision-Making Capacity]] — Risk disclosure and assessment of decision-making capacity (this page is still a skeleton)
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Ethical and Translational Concepts/Total Lifecycle Cost and Payment Accessibility|Total Lifecycle Cost and Payment Accessibility]] — Costs of failure, recall, and reimplantation

## References

| No. | Source | Type/institution | Date | Core conclusions/use | Link |
|---|---|---|---|---|---|
| S1 | ISO 14971:2019 Medical devices — Application of risk management to medical devices | International standard / ISO | 2019-12-10 | Specifies risk management terminology, principles, and process; applies throughout the lifecycle; does not specify acceptable levels; may be incorporated into a QMS | https://www.ndls.org.cn/standard/detail/0d32278dd05ca810df07337c707b7ba6 |
| S2 | GB/T 42062-2022 Medical devices — Application of risk management to medical devices | National standard / Standardization Administration | Published 2022-10-14, implemented 2023-11-01 | National adoption of ISO 14971:2019; currently effective | https://www.ndls.org.cn/standard/detail/01fef0a87427fdaa3686c695f52fd790 |
| S3 | Regulation on the Supervision and Administration of Medical Devices (State Council Order No. 739) | Administrative regulation / State Council | Issued 2021-03-18, effective 2021-06-01 | Articles 5, 6, 13, 14, 20, 61–67, 103: risk management principles, classification, registration materials, post-market obligations, adverse events, re-evaluation, recall | https://www.gov.cn/zhengce/zhengceku/2021-03/18/content\_5593739.htm |
| S4 | Ethical Guidelines for Brain–Computer Interface Research | Ethical guidance / National Science and Technology Ethics Committee | 2024-02 | 3.4 risk control, 4.5 risk prevention and control, 4.1 preclinical evidence, 5.2 long-term risks of invasive BCIs | https://irb.sjtu.edu.cn/info/1232/1941.htm |
| S5 | Standard interpretation: ISO 14971:2019 Medical devices — Application of risk management to medical devices | Industry interpretation (secondary) / AnyTesting | 2020-01-03 | Ten major changes in the 2019 edition: definitions of benefit/misuse/state of the art, benefit–risk, overall residual risk, and pre-market review | https://www.anytesting.com/news/1918356.html |
| S6 | YY/T 0316-2016 Medical devices — Application of risk management to medical devices | Industry standard / NMPA | 2016-01-26 | Previous adopted version, used to illustrate standards evolution; its replacement relationship with GB/T 42062-2022 remains to be verified | https://www.ndls.org.cn/standard/detail/c95ae82d387acc6c29650753dd68c36c |
