---
publish: true
type: method
title: Medical Device Cybersecurity Threat Modeling
description: Based on the system architecture, assets, trust boundaries, and use contexts of medical devices, identify cybersecurity threats and their potential clinical consequences, and establish a traceable model for security risk control, verification, and lifecycle updates.
aliases:
- Medical device cybersecurity threat modeling
- Threat modelling
- STRIDE
- Threat Model
- BCI Cybersecurity Risk Modeling
review_status: needs_review
agent: GPT-6.2
---

# Medical Device Cybersecurity Threat Modeling

> **In one sentence:** Medical device cybersecurity threat modeling identifies threats that require control by describing system assets, data flows, trust relationships, and potential security failures, and links the corresponding security requirements, medical risks, testing, and lifecycle changes into an auditable evidence chain (FDA, 2026, Cybersecurity; MITRE & MDIC, 2021, Playbook).

## Quick Understanding

A brain-computer interface (BCI) is not merely a device that acquires neural signals and outputs decoding results; it is a system composed of implanted or external electronic components, an acquisition host, networks, decoding models, clinical configurations, external actuators, and support services. A cybersecurity incident that does not physically damage neural electrodes may still distort data, produce erroneous states, or make functions unavailable, ultimately affecting a patient's communication, motor assistance, or therapy. Cybersecurity risk and medical safety risk therefore overlap in part while remaining distinct objects of evaluation.

Threat modeling is neither scanning a list of vulnerabilities nor carrying out an attack, nor does it issue a security certification for a product. It first clarifies how the system works, what information and functions must be protected, and which security assumptions may fail, then determines controls and evidence. Scanning and security testing can help validate the model or reveal new problems, but a design with no published CVE may still have structural flaws in identity association, authorization, configuration, and state management.

The core path is: **system scope → assets and trust boundaries → threat scenarios → technical and clinical consequences → risk controls → verification evidence → residual risk and continuous updating.**

## Method Objectives and Applicability

This node applies to medical device BCIs with software, electronic communications, remote services, updates, data exchange, or other security-related interfaces; it also applies to the security design of research devices. Systems with actual therapeutic or physical actuation effects require concurrent evaluation of cybersecurity, essential performance, and clinical harm. An unnetworked device may still have risks from removable media, maintenance, supply chain, and physical interfaces, but this does not justify concluding that it necessarily falls within the statutory definition of a "cyber device" in the United States.

| Object | Focus | Evidence boundary |
| --- | --- | --- |
| Threat model | Architecture, assets, boundaries, assumptions, and threats | Cannot prove that security controls have been implemented |
| Vulnerability management | Known weaknesses, affected versions, and applicability | Does not cover all designs and use errors |
| Security risk analysis | Threat likelihood, impact, and residual risk | Not equivalent to the probability of real patient harm |
| Medical risk management | Hazardous situations, harm, and risk controls | Not equivalent to general vulnerability ratings |
| Security verification | Whether controls are actually effective and their boundaries | Does not guarantee absence of unknown vulnerabilities |
| Postmarket surveillance | New threats, components, and environmental changes | Requires continuous updating rather than a one-time pass |

This node provides defensive methods and fictional architecture examples; it contains no real-device exploit, protection bypass, key extraction, attack payload, or operation against patient devices. Security verification is performed only in authorized isolated environments, simulations, or non-human loads; hazards are not deliberately created on connected human subjects in active use.

## Basic Principles

### 1. Threats, vulnerabilities, risks, controls, and incidents

| Concept | Working definition and example |
| --- | --- |
| Asset | Data, functions, states, devices, or trust relationships requiring protection, e.g., the current patient configuration |
| Threat | A potential event or condition that could compromise a security objective |
| Vulnerability | A weakness that allows a threat to have an effect, e.g., incomplete authorization checks |
| Security incident | An actual or suspected occurrence of a security breach |
| Security control | A measure that prevents, detects, limits, or recovers from the relevant effect |
| Hazardous situation | A condition in which persons or others are exposed to a hazard; determined in light of the device's actual intended use |
| Residual risk | Risk and uncertainty remaining after risk controls have been implemented and verified |

A vulnerability is not an attack that has already occurred; a security incident does not necessarily cause clinical harm; and a device failure is not necessarily caused by malicious activity. The same erroneous output may arise from random failure, misconfiguration, a software defect, use error, or a security incident. Separate evidence chains should be maintained for different causes, while linking hazardous situations that they may jointly produce.

Security generally concerns confidentiality, integrity, availability, authenticity, and traceability; medical safety concerns avoiding unacceptable risk of harm. Device risk management should incorporate the principles of ISO 14971:2019 (ISO, 14971:2019). For example, unauthorized disclosure of language-decoding content has privacy implications but may not cause physiological harm; a misconfiguration may affect actual control without leaking data. The two categories of consequence should be identified separately rather than examining only whether encryption is enabled.

### 2. Architecture modeling: data flows, control flows, and trust boundaries

A data flow diagram (DFD) describes a system using external entities, processes, data stores, and data flows; a trust boundary marks a region where identity, privilege, security assumptions, or administrative responsibility change. Its purpose is not to draw every hardware connection but to show who generates, processes, authorizes, stores, and uses each piece of information and control function. STRIDE is commonly combined with data flows and trust boundaries (Microsoft, STRIDE).

An abstract architecture may be expressed as a directed graph $G=(V,E)$. Nodes $V$ are components, entities, and stores; edges $E$ are directed interactions. Each edge can be annotated with attributes $(a,s,o,p,\tau)$: asset, source identity, target identity, permitted purpose, and temporal semantics. A trust boundary is not determined solely by network location; within a single computer, boundaries may form between processes, privilege domains, or data-use purposes.

The following is a fictional BCI logical architecture, used only for defensive requirements analysis and not corresponding to any real product:

```mermaid
flowchart TD
    U[Patients and caregivers] --> A[Acquisition and interaction terminal]
    N[Neural recording device] --> A
    A --> D[Decoding and state estimation]
    D --> C[Constrained control module]
    C --> F[Non-human simulated execution target]
    F --> A
    A --> L[Controlled audit and research data]
    O[Authorized clinical personnel] --> M[Controlled configuration management]
    M --> D
    R[Reviewed release service] --> M
```

This diagram omits actual physical links, network protocols, device models, and security implementations; a real engineering analysis must supplement them according to the deployed architecture. The execution target in the figure is a non-human simulated object. A data flow does not imply automatic authorization, and the release service does not directly have authority to control human stimulation.

| Boundary | Security assumptions to document |
| --- | --- |
| Device–acquisition end | Device identity, sample origin, sequence and time, actual connection state |
| Acquisition–decoding | Input contract, data integrity, and validity |
| Decoding–control | Decision version, semantics, timeliness, permitted functions, and independent risk control |
| Clinical–configuration | User, patient, permissions, applicable configuration, and change approval |
| Operation–research | Purpose limitation, data minimization, export, and access authorization |
| Release–device | Software and model identity, compatibility, integrity, and update risk |
| Service–external environment | Service availability, administrative responsibility, network, and recovery assumptions |

A real system must also supplement the static DFD with views of operating states, roles, updates, and failure modes. Physical inputs and the actual output of actuators require independent evidence: a log entry reading "command sent" does not prove that the physical behavior was correct. In particular for human outputs, the safety boundary cannot rest solely on decoding-model confidence.

### 3. Asset classification and security requirements

Assets include not only files and keys but also control capabilities, correct states, and necessary functions. In a BCI, the following may be distinguished:

| Asset | Key attributes | Potential consequences |
| --- | --- | --- |
| Raw neural data and labels | Confidentiality, authenticity, integrity | Privacy exposure, erroneous scientific or clinical interpretation |
| Inferred intent and generated text | Confidentiality, correct association, purpose limitation | Exposure of private information, erroneous expression |
| Model weights and feature contracts | Artifact authenticity, version, and consistency | Erroneous decoding or inapplicable control |
| User and device configurations | Permissions, patient correspondence, integrity | Wrong-patient or wrong-function state |
| Control commands and actual feedback | Authorization, integrity, timeliness, availability | Unintended actions, interruption of necessary functions |
| Time and quality markers | Authenticity, ordering, clock semantics | Stale data, incorrect synchronization, and state estimation |
| Software builds and dependencies | Provenance, integrity, compatibility | Unverified versions and new security risks |
| Logs and recovery data | Integrity, availability, confidentiality | Loss of evidence, privacy issues, and recovery failure |

Protection priorities depend on intended use. For example, availability and autonomous expression may be paramount for assistive communication, while a stimulation closed loop must additionally consider the safety of real therapeutic output; a single asset weighting cannot cover all products.

### 4. STRIDE: systematic threat enumeration

STRIDE is a security threat classification method, not a quantitative medical risk tool. Microsoft's official description lists six categories (Microsoft, STRIDE). Defensive examples applied to BCI are as follows:

| Category | Security failure to prevent | Design and verification questions |
| --- | --- | --- |
| S — Spoofing | Untrusted source identity or patient correspondence | Can identity and session association be reliably verified |
| T — Tampering | Loss of integrity of data, models, configurations, or states | Can artifacts and messages be confirmed intact and states applicable |
| R — Repudiation | Key changes and uses cannot be reliably traced | Is protected and linkable audit evidence available |
| I — Information disclosure | Unauthorized access to neural recordings, inferred content, or identity mappings | Is protection based on least privilege and actual intended use |
| D — Denial of service | Necessary acquisition, decoding, update, or support functions unavailable | Are resources, deadlines, abnormal states, and recovery verified |
| E — Elevation of privilege | Ordinary data privileges improperly extended to configuration or control | Are roles, services, and control privileges separated |

A single issue may belong to multiple categories and may also produce effects jointly through different components. A STRIDE checklist cannot automatically discover all logical weaknesses; it must be combined with real use contexts, software supply chain, clinical states, privacy, and abnormal-pattern analysis. Filling in all six categories does not mean threat coverage is complete. The category examples in this article are abstract risk requirements, not vulnerability findings or exploitation instructions for any real product.

### 5. Security consequences and medical harm pathways

The FDA 2026 cybersecurity guidance incorporates threat modeling into medical device cybersecurity risk management; the MITRE/MDIC 2021 playbook promotes threat-modeling practice in the medical device domain (FDA, 2026, Cybersecurity; MITRE & MDIC, 2021, Playbook).

The following levels should be recorded:

1. Which asset and security objective are affected.
2. Under what operating conditions the system deviates in function or state.
3. Whether the deviation affects clinical intended use, essential performance, or the judgment of patients and operators.
4. Whether a mechanism exists for forming a hazardous situation and harm.
5. Which risk controls can prevent, detect, or limit the effect.
6. How residual risk and uncertainty are verified, reported, and updated.

Event trees or causal chains may be used to describe these relationships. In a teaching model restricted to a single nested path, let $A$ be a security event, $D$ the subsequently formed hazardous situation, and $H$ the harm along that path:

$$
P(A\cap D\cap H)=P(A)P(D\mid A)P(H\mid A,D).
$$

This expression is merely an identity of conditional probability. Real threat probabilities may vary with exposure, deployment, adversary behavior, and protection, and are not stable random hardware failure rates; independent data sufficient to estimate each term are usually lacking. A CVSS score must not replace any conditional probability, and a product of subjective 1–5 ratings must not be claimed as a probability of patient harm.

Security controls and medical protections may share software, identity services, time sources, and communications, so common-cause failure must be considered; multiple same-source checks cannot be assumed independent. If physical output is constrained by an independent risk control, verification must confirm that the actual control chain is subject to that constraint, not merely check the design documents.

### 6. Boundaries of CVSS, exploitability, and prioritization

FIRST's CVSS v4.0 defines four metric groups: Base, Threat, Environmental, and Supplemental. Base scores mainly reflect intrinsic vulnerability properties; threat and environmental metrics provide contextual information, while Supplemental metrics add characteristics without directly changing the final score. v4.0 also provides Safety-related environmental and supplemental metrics; the two serve different roles (FIRST, CVSS v4.0).

CVSS helps organize vulnerability severity, but:

- CVSS is not actual device deployment risk, not medical harm severity, and not probability of occurrence.
- Absence of a CVE/CVSS entry does not mean safety; design-level authorization or clinical-state issues may have no published identifier.
- A single component score cannot fully describe its role in the actual device architecture.
- A component defect with low security impact may still have significant clinical consequences through system dependencies.
- The CVSS version, vector, environmental assumptions, assessment date, and source should be recorded; bare numbers from different versions must not be compared directly.

The FDA official FAQ likewise states that vulnerabilities should be considered in the context of the overall medical device system and alongside other risk assessments (FDA, Cybersecurity FAQ). Therefore, it is recommended to keep "technical security severity", "actual device applicability", "clinical consequence and severity", "risk controls", and "residual risk" as separate fields. Qualitative ratings need explicit definitions, assessors, and evidence. Where probability data are absent, express uncertainty and risk judgments rather than false-precision scores.

### 7. Security design, real-time performance, and clinical continuity

Defense in depth means mutually complementary layers of controls: authentication, authorization, integrity, isolation, logging, monitoring, controlled release, and recovery each address different problems. Keys and cryptographic mechanisms themselves are maintained in "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Neural Data Encryption and Access Control|Neural Data Encryption and Access Control]]"; this node focuses on which threats generate security requirements, whether they are actually effective, and their effect on risk.

For real-time BCI, security processing may add latency, power consumption, and resource demands; unavailability of security services may also affect clinical function. End-to-end latency, tail latency, data age, and deadline violations should be measured with security measures actually enabled, taking abnormal states and recovery into account. Authentication must not be removed merely to pursue low latency, nor can a uniform rule be prescribed that all therapeutic devices must immediately stop or continue output on any anomaly. The actual safety state is determined by the product's intended use and approved risk controls.

Updates and rollbacks especially require joint evaluation of authenticity, compatibility, and medical risk. Correctly signed artifacts may still be inapplicable to the current channel mapping, device, or patient; older versions may also carry identified security risks. After an update, verify version combinations, functions, real-time performance, and affected risk controls. Safety must not be declared merely because signature verification succeeded, the version number is higher, or a rollback can be executed.

## Implementation Process and Key Parameters

### 1. Applicable bases and versions

| Document | Verification status and scope in this round |
| --- | --- |
| FDA medical device cybersecurity guidance | Officially released 2026-02; design, labeling, and premarket submission content for cyber devices |
| FD\&C Act Section 524B related information | FDA official FAQ; obligations for devices meeting the cyber device definition |
| IEC 81001-5-1 | Official 2021 edition; official page notes a corrected version dated 2025-12, with a 2025 interpretation document listed separately |
| ISO 14971 | 2019; medical device risk management |
| MITRE/MDIC medical device threat modeling playbook | 2021; practice-support material, not a regulation |
| NIST SSDF | SP 800-218 v1.1, official 2022 edition; the v1.2 initial public draft listed separately |
| CMDE medical device cybersecurity registration review guiding principle | 2022 revised edition, Notice No. 7 |

Sources: (FDA, 2026, Cybersecurity; FDA, Cybersecurity FAQ; IEC, 81001-5-1:2021; IEC, 81001-5-1 ISH1:2025; ISO, 14971:2019; MITRE & MDIC, 2021, Playbook; NIST, 2022, SSDF; NIST, 2025, SSDF Draft; CMDE, 2022, No.7).

Applicability of Section 524B in the United States depends on whether a product meets the statutory definition of a cyber device; the FDA FAQ states that the relevant requirements include a postmarket vulnerability management plan and a software bill of materials (SBOM). Research devices, devices in other jurisdictions, and all software-containing products cannot automatically be equated with a statutory cyber device. A follow-up revision project in an official IEC catalog does not mean that the next official edition has been published. This round did not obtain authorized full texts of standards, nor did it fully verify each regulatory clause, recognition status, or the attachments to the Chinese guiding principle.

### 2. Modeling implementation

1. Fix the product's intended use, patients and operators, real-world environment, system configuration, and lifecycle boundaries.
2. Establish architecture and data/control flow diagrams, annotating assets, external dependencies, trust boundaries, and security assumptions item by item.
3. Enumerate threats using STRIDE and related methods, recording assets, contexts, possible consequences, and unconfirmed items.
4. Map security risks to the medical risk file, distinguishing privacy, functional, clinical harm, and other effects.
5. Define security requirements and controls, specifying responsible components, dependencies, residual risk, and verification requirements.
6. Verify controls in an authorized non-human environment and evaluate the effect of security measures on necessary functions and real-time performance.
7. Establish change mechanisms for release, monitoring, vulnerability management, incident response, updates, recovery, and end of support.
8. Update the threat model as the model, software, hardware, network, use environment, or external dependencies change, retaining history and review conclusions.

This approach applies to both new architectures and existing products, but existing products may lack design documents or historical evidence; portions that cannot be confirmed should be marked as unknown, not assumed safe merely because of existing clinical use. The method should be reviewed jointly by systems, security, clinical, quality, and human-factors roles.

### 3. Threat records and risk traceability

| Field | Content to retain |
| --- | --- |
| threat\_id | Stable identifier for the threat scenario |
| architecture\_revision | Applicable architecture and device/software/model versions |
| asset\_and\_boundary | Asset, security objective, relevant components, and trust boundary |
| assumption | Applicable operating state, deployment, and evidence assumptions |
| category | STRIDE or another explained classification |
| effect | Technical deviation, privacy, functional, and clinical consequences |
| linked\_hazard | Associated medical risk and harm pathway; note explicitly if there is no direct link |
| controls | Approved or planned controls and responsible owners |
| verification | Test conditions, acceptance criteria, actual results, and evidence |
| residual\_risk | Residual risk, uncertainty, treatment, and review |
| change\_trigger | Re-evaluation conditions, dependencies, dates, and status |

Distinguish among states such as issue found, control planned, control implemented, control verified, and risk assessed. A control that has not been tested must not be marked as verified. Closing a risk requires evidence and approval, not deletion from a list.

Fictional research-prototype example: a mismatch between the model and channel contracts may distort decoding output; the security requirement is that only approved and compatible artifact combinations may enter the specified use state; verification should independently observe actual states and outputs at a simulated execution end, recording configuration and failure evidence. No authorization implementation or abnormal-output rule for any real human device is defined here.

### 4. Supply chain and postmarket management

An SBOM supports identification of software components and versions and helps locate affected dependencies, but a list cannot prove that components are free of vulnerabilities. Consistency is also required among actual build artifacts, dependency provenance, software and model versions, and the deployment inventory. Secure development processes may reference the official NIST SSDF v1.1 framework; the v1.2 initial public draft released in 2025 must not be treated as a confirmed official version for this node.

For newly discovered weaknesses, retain affected versions, applicability, clinical and operational impact, existing controls, fixes and verification, notifications, and follow-up status. Coordinated vulnerability disclosure should go through formal channels and authorized procedures; sensitive configurations or reproducible attack details of real patient devices must not be disclosed publicly. Device retirement, end of support, and retention of historical data likewise require risk assessment; implanted devices still in use cannot be ignored simply because sales have stopped.

## Performance Evaluation and Quality Control

### 1. Defensive verification matrix

Testing is limited to authorized isolated environments, synthetic data, phantoms, and non-human loads. The following are verification objectives, not attack steps.

| Verification domain | Outcome to observe |
| --- | --- |
| Identity and authorization | Controlled legitimate access, rejection of inapplicable requests, separation of roles and device identities |
| Data and artifact integrity | Data and artifacts failing validity or compatibility conditions are identified and handled as approved |
| Timing and state | Correct distinction of fresh data, stale states, reconnection, and session inconsistency |
| Audit | Key events, changes, actual outputs, and versions are linkable; logs are protected |
| Resources and continuity | Deadlines, availability, and approved abnormal behavior under actual load |
| Update and recovery | Provenance, compatibility, affected functions, and regression of security controls |
| Privacy | Purpose, access, export, and retention boundaries of data and derived information |
| Independent medical protection | Relationship between technical security state and actual simulated output; whether necessary risk controls are effective |

Applicable tests may include static and dynamic analysis, component and dependency review, interface and security-control testing, independent assessment, and risk-related system verification. Different tests answer different questions; zero findings in one scan cannot replace review of system architecture and clinical risk.

### 2. Coverage and evidence status

For $N$ identified threats, the proportion with approved controls and verification evidence may be calculated as

$$
C_{\rm verified}=N_{\rm verified}/N.
$$

The numerator must meet predefined evidence conditions. This proportion describes coverage of registered threats, not the probability of resisting all attacks. Unidentified threats are not in the denominator, and serious unresolved items cannot be offset by many low-risk completed items. Report separately by risk level, component, operating state, and actual version, and state reasons for items that cannot be verified or are not applicable.

For legitimate and illegitimate inputs in security testing, numbers of false rejections, false acceptances, and indeterminate cases may be reported separately; the proportion of test cases must not be taken directly as a real-world attack rate. Reports related to real-time functions should include the complete denominator, tail latency, incomplete cases, actual outputs, and test-bench boundaries. Detection, confirmation, containment, and recovery times in security incident response also require defined start and end events; the time from discovery to ticket creation must not be treated as actual recovery time.

### 3. Review and reproducibility

Threat model review should be performed by personnel with appropriate systems knowledge, medical-risk knowledge, and security capability; for important controls, retain independent verification and evidence of match with actual deployment wherever possible. The review record should include at least the architecture version, participant roles, data and software provenance, assumptions, open items, and conditions for the next update. Even if the architecture is unchanged, changes in external services, dependency vulnerabilities, use environment, or threat intelligence may trigger re-evaluation.

## Relationship to Brain-Computer Interfaces

BCI security consequences involve not only neural data privacy but also the authenticity of neural signals, intent inference, actual execution, and long-term necessary functions. For assistive communication, focus on autonomous expression and communication reliability; for motor control, focus on actual execution and risk-related states; for therapeutic closed loops, combine cybersecurity with physiological feedback, real output, and independent risk control. High offline accuracy cannot prove these security objectives.

Division of labor with "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Neural Data Encryption and Access Control|Neural Data Encryption and Access Control]]": the latter studies specific protection mechanisms and data governance; this node studies how to derive risks and verification requirements from the real architecture. Together with "Fault Detection and Degraded Control", "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Hardware-in-the-Loop Testing|Hardware-in-the-Loop Testing]]", and "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Real-Time Processing and Buffer Scheduling|Real-Time Processing and Buffer Scheduling]]", it forms evidence for abnormal states and actual functions, and shares build, model, and configuration identity with "Software Version and Model Traceability".

## Representative Studies and Reproduction Information

### 1. Medical device threat modeling practice

(MITRE & MDIC, 2021, Playbook) was developed with participation by MITRE and the Medical Device Innovation Consortium, originating from FDA-supported threat-modeling training and work. This round verified the official MITRE and MDIC release pages; the playbook is practice material, not a study of the security effectiveness of a specific BCI product. This node did not read the playbook PDF page by page or run its examples.

### 2. Current FDA cybersecurity guidance and statutory obligations

(FDA, 2026, Cybersecurity) — the official release page confirms the formal February 2026 guidance, covering secure device design, labeling, and submission documentation; (FDA, Cybersecurity FAQ) explicitly lists threat modeling as related to security risk management and explains SBOM and Section 524B. This article cites verified HTML pages and the FAQ, and does not claim to have fully read the guidance PDF or to have determined the statutory category of any product.

### 3. Standards and general methods

(IEC, 81001-5-1:2021) — the official page notes a corrected version dated December 2025; (IEC, 81001-5-1 ISH1:2025) is an interpretation document and is not treated as a wholly new standard edition. The official CVSS v4.0 specification and user guide, Microsoft's official STRIDE description, and the release records for the NIST SSDF official edition and initial draft have been verified. The release page and title of the Chinese 2022 notice were verified; the attachments and subsequent applicability require further examination.

The architecture diagram, threat register, and verification matrix in this article are original teaching examples; no security testing was performed against a real product, and no real BCI vulnerability list, architecture documents, clinical outputs, or risk-acceptance conclusions were obtained.

## Applicability Limits and Failure Conditions

- Threat modeling depends on architecture, intended use, and trust assumptions; it cannot prove the absence of unknown vulnerabilities.
- CVSS, security severity, and patient harm risk must not be conflated.
- An architecture diagram, encryption, an SBOM, and a passed scan cannot by themselves prove that a device is safe.
- Security controls may affect real-time performance and clinical continuity; actual function must be verified independently.
- Third-party dependencies, updates, and changes in the use environment can invalidate an existing threat model.
- Without authorized clauses, actual device configuration, and verification reports, no product security certification or regulatory compliance conclusion may be made.

To be supplemented: real-device system architecture, trust boundaries and risk files, controlled vulnerability management and actual security-testing evidence, full authorized standards and regulatory clauses, and long-term security monitoring and update records. This round performed no attack or test against any real device.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Neural Data Encryption and Access Control|Neural Data Encryption and Access Control]]; Software Version and Model Traceability; Fault Detection and Degraded Control; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Hardware-in-the-Loop Testing|Hardware-in-the-Loop Testing]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Real-Time Processing and Buffer Scheduling|Real-Time Processing and Buffer Scheduling]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electrical Stimulation Safety Testing|Electrical Stimulation Safety Testing]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Medical Device Usability Engineering and Human Factors Validation|Medical Device Usability Engineering and Human Factors Validation]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Adverse Events and Risk-Benefit Assessment|Adverse Events and Risk-Benefit Assessment]]. Actual archiving and backlink targets await whole-vault verification.

## References

| In-text citation | Author/body, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| (FDA, 2026, Cybersecurity) | FDA. Cybersecurity in Medical Devices: Quality Management System Considerations and Content of Premarket Submissions | Official 2026-02 guidance | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cybersecurity-medical-devices-quality-management-system-considerations-and-content-premarket> | Regulatory guidance | Official release page; PDF not read page by page |
| (FDA, Cybersecurity FAQ) | FDA. Cybersecurity Resources for Medical Device Manufacturers: Guidance, Resources, and FAQs | Official web page, retrieved 2026-12-09 | <https://www.fda.gov/medical-devices/medical-device-cybersecurity/cybersecurity-resources-medical-device-manufacturers-guidance-resources-and-faqs> | Regulatory information | Threat modeling, 524B and SBOM, system context |
| (MITRE & MDIC, 2021, Playbook) | MITRE and MDIC. Playbook for Threat Modeling Medical Devices | 2021 | <https://www.mitre.org/news-insights/publication/playbook-threat-modeling-medical-devices>; <https://mdic.org/resources/playbook-for-threat-modeling-medical-devices/> | Medical device practice playbook | Official release pages; complete PDF not reviewed |
| (IEC, 81001-5-1:2021) | IEC. Health software and health IT systems safety, effectiveness and security — Part 5-1: Security — Activities in the product life cycle | 2021; 2025-12 corrected version | <https://webstore.iec.ch/en/publication/63293> | International standard | Official scope and correction status; full text not obtained |
| (IEC, 81001-5-1 ISH1:2025) | IEC. Interpretation Sheet 1 — IEC 81001-5-1:2021 | 2025 | <https://webstore.iec.ch/en/publication/108664> | Standard interpretation document | Official catalog; not an independent new edition |
| (ISO, 14971:2019) | ISO. Medical devices — Application of risk management to medical devices | 2019 | <https://www.iso.org/standard/14971> | International standard | Official scope; full clauses not obtained |
| (Microsoft, STRIDE) | Microsoft. Threats — Microsoft Threat Modeling Tool | Official technical documentation | <https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats> | Methodology documentation | Six threat categories; not a medical risk-assessment standard |
| (FIRST, CVSS v4.0) | FIRST. Common Vulnerability Scoring System v4.0 Specification and User Guide | v4.0 | <https://www.first.org/cvss/v4.0/specification-document>; <https://www.first.org/cvss/v4.0/user-guide> | Security scoring specification | Four metric groups, Safety supplemental metrics; not a probability of clinical harm |
| (NIST, 2022, SSDF) | NIST. Secure Software Development Framework (SSDF) Version 1.1 | SP 800-218, 2022 | <https://csrc.nist.gov/pubs/sp/800/218/final> | Secure development framework | Official release page; lifecycle practices |
| (NIST, 2025, SSDF Draft) | NIST. Secure Software Development Framework Version 1.2 is Available for Public Comment | 2025-12 initial public draft | <https://www.nist.gov/news-events/news/2025/12/secure-software-development-framework-ssdf-version-12-available-public> | Draft release record | Must not be treated as an official version; follow-up status to be checked |
| (CMDE, 2022, No.7) | Notice of the Center for Medical Device Evaluation of the National Medical Products Administration on Issuing the Guiding Principles for Registration Review of Medical Device Cybersecurity (2022 Revised Edition) | 2022 No. 7 | <https://www.ccfdie.org/zryyxxw/zxdt/webinfo/2022/03/1648289422683666.htm> | Regulatory release notice | Release record; full attachment and subsequent applicability to be checked |
