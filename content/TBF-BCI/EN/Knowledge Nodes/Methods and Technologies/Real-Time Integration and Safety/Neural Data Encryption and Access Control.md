---
publish: true
type: method
title: Neural Data Encryption and Access Control
description: Establishes transport and storage encryption, key lifecycle, identity authentication, least privilege, auditing, and controlled sharing mechanisms according to the sensitivity, actual use, and threat model of neural data, and verifies their impact on brain–computer interface security and real-time function.
aliases:
- Neural data encryption
- Neural data security
- Neural data access control
- Neuroprivacy
- BCI data protection
review_status: needs_review
agent: GPT-6.2
---

# Neural Data Encryption and Access Control

> **One-sentence summary:** Neural data encryption and access control uses cryptographic protection, constrained identity authorization, and full-lifecycle data governance to reduce the risk that brain-activity recordings, derived information, and control commands are disclosed, modified, or used without authorization (NIH, BRAIN 2.0 Neuroethics; NIST, SP 800-57 Pt1 Rev5; FDA, 2026, Cybersecurity Guidance).

## Quick understanding

Neural data are not only digital waveforms such as EEG potentials, intracortical spikes, or ECoG, but also the movement intentions, clinical states, sensory responses, language output, and individual characteristics inferred from those waveforms. Removing names does not necessarily anonymize data: neural signals and their metadata may allow multiple recordings of the same individual to be re-associated.

Encryption addresses "whether someone who obtains data without authorization can read or tamper with it"; identity authentication addresses "who the requester is"; authorization addresses "what that subject may do under the current conditions"; auditing addresses "whether an operation can be traced after it occurs." Even with correct encryption, privacy risk remains if those entitled to decrypt use the data for unauthorized purposes. Even with strict access control, protection can be broken if keys, backups, or logs leak.

BCI also needs to attend to data integrity and availability: tampered neural data, models, or control messages may cause incorrect decoding, incorrect stimulation, or dangerous actions; security mechanisms that are too slow or that fail may cause real-time control timeouts. Security design must evaluate privacy, cybersecurity, clinical risk, and real-time performance simultaneously, rather than pursuing cryptographic algorithm strength alone.

## Method goals and applicable conditions

This node applies to the acquisition, transmission, storage, research analysis, model training, derived-data sharing, and medical device operation of neural data. When closed-loop systems with actual therapeutic or mechanical effects are involved, data access and device control authorization must be separated and incorporated into device risk management. This node does not provide methods for unauthorized access to others' data, extraction of secret keys, circumvention of protections, or modification of actual human control commands.

| Protection target | Data examples | Main risks |
| --- | --- | --- |
| Raw neural data | EEG, iEEG, neural event time series, raw imaging | Individual identification, exposure of clinical state, purpose expansion |
| Metadata | Session dates, device identity, location, task and labels | Linkage with other databases, re-identification |
| Derived data | Spectra, features, trajectories, sensory maps | Residual raw information, misinterpretation |
| Models and training records | Individualized weights, calibration and evaluation data | Training-information leakage, model substitution |
| Control and stimulation messages | Movement intentions, states, and actual output events | Replay, mismatch, integrity compromise, and physical risk |
| Operations and backups | Logs, key identifiers, recovery records | Privilege misuse, reduced availability, indirect leakage |

Specific legal obligations depend on data content, processing entity, purpose, and jurisdiction. Neural signals cannot necessarily decode arbitrary thoughts accurately; their sensitivity should be evaluated in light of current and reasonably foreseeable inference capabilities, without exaggerating the capabilities of neurotechnology.

## Basic principles

### 1. Threat model and trust boundaries

Protection goals typically include confidentiality, integrity, and availability, and may add authenticity, traceability, and purpose limitation. First identify where data are generated, which components they pass through, at which locations they are decrypted, who can access them, to whom they are shared, and when they are deleted.

Take an implanted BCI as an example: implant or external acquisition end → telemetry receiver → real-time processor → controlled storage → research analysis environment → data sharing. The protection scope at each boundary may differ. Network transport encryption cannot protect plaintext already decrypted at the receiver; disk encryption cannot stop an authorized application from reading files; an encrypted backup detached from the device cannot restore operations if the key is unavailable.

The threat model should include lost terminals, incorrect authorization, uncontrolled data copying, changes in software components, insider misuse, and service interruption. Clinical risk also includes misleading the control algorithm after data authenticity is compromised. Trust boundaries should be identified for the specific system; do not treat every host on a laboratory intranet as automatically trusted (NIST, SP 800-207).

### 2. Symmetric encryption and authenticated encryption

AES is a symmetric block cipher; FIPS 197 defines AES-128, AES-192, and AES-256 (the number denotes key length in bits, with a block length of 128 bit). NIST's 2023 update to the textual presentation of FIPS 197 does not mean that a different, new AES algorithm was created (NIST, FIPS 197, 2023).

Choosing AES alone does not define a secure, complete data-protection protocol: an appropriate mode of operation, key management, randomness/uniqueness constraints, authentication, and implementation are still required. Authenticated encryption with associated data (AEAD) has the abstract form

$$
(C,T)=\operatorname{Enc}_K(N,P,A).
$$

$K$ is the key, $N$ is the nonce or a specified unique input, $P$ is the plaintext, $A$ is the associated data, $C$ is the ciphertext, and $T$ is the authentication tag. Only after the receiver verifies the authentication tag may valid plaintext be handed to the corresponding processing. Associated data participate in authentication but are not necessarily encrypted, so sensitive subject information should not be placed directly in visible metadata.

GCM is one of the authenticated encryption modes specified by NIST SP 800-38D (NIST, SP 800-38D). The nonce-uniqueness and key-usage requirements of a validated implementation must be followed; one must not design cryptographic algorithms oneself, nor assume that data whose encryption succeeded but whose authentication failed is still suitable for entering real-time decoding or stimulation control. This article gives only security concepts and evaluation requirements; it does not provide protocol code that could be used to modify an actual control chain.

### 3. Transport and storage protection

| Layer | Protection method and purpose | Risks still requiring attention |
| --- | --- | --- |
| Transport | Use applicable, validated secure communication protocols and endpoint authentication | Compromised endpoints, incorrect certificate validation, plaintext after decryption |
| File/object | Protect data objects and necessary metadata | Plaintext temporary files, caches, unencrypted exports |
| Storage media | Protect media that are lost or obtained offline | Legitimate reads within an already logged-in system |
| Backup | Encryption, access restrictions, and recoverability verification | Simultaneous leakage of key and backup, key loss |
| Runtime memory | Minimize the existence and exposure of plaintext | Plaintext may still be required during execution |
| Shared environment | Controlled access, purpose and export constraints | Authorized personnel using data beyond purpose, re-identification |

TLS 1.3 is a transport layer security protocol. RFC 8446 (2018) was superseded by RFC 9846 in July 2026; this node records the relationship between the new and historical versions, rather than asserting that all existing devices must immediately change an approved protocol stack (IETF, RFC 9846, 2026). TLS can protect confidentiality, integrity, and authentication on applicable connections, but does not by itself define a user's project-level permissions or retention period. When TLS terminates at a proxy, the subsequent link must be identified separately; protection of a wireless link also does not mean that application-layer command integrity and authorization have been verified.

### 4. Key lifecycle and separation of duties

NIST SP 800-57 Part 1 Rev.5 provides general principles of key management, including the protection and management processes for different key materials (NIST, SP 800-57 Pt1 Rev5). This round of queries found the initial public draft of Rev.6 (2025-12) but did not confirm its final version, so the draft is not treated as a formally published version.

Evidence of key identifiers, scope of use, state, creation/activation/rotation/revocation, and destruction should be retained, but actual secret keys should not be written into ordinary configuration, research logs, or model files. Controlled key management services, hardware protection, or approved secure storage may be used; the specific deployment depends on device resources, lifecycle, and threat model.

A common architecture for envelope encryption uses a data encryption key to protect data objects and then protects that data key with a controlled key encryption key. Data access permissions and key-usage permissions need to be linked; controlling only database queries while allowing arbitrary decryption-service calls may cause the privilege boundary to fail. During key rotation, the scope for decrypting old data, restoring backups, and revocation should be explicit; destroying keys may also make data unrecoverable, and should be managed according to retention and deletion requirements.

### 5. Identity, authentication, and authorization

A subject may be a researcher, clinician, device, backend service, or automated task; an object may be a dataset, session, model, log, or control interface; an operation may be read, analyze, write, export, publish, or execute control.

Role-based access control (RBAC) grants permissions by duty; attribute-based access control (ABAC) can additionally combine subject, resource, operation, and environmental attributes to decide whether to allow. NIST SP 800-162 provides ABAC concept definitions and deployment considerations (NIST, SP 800-162).

Authorization can be abstracted as

$$
d=\mathcal P(s,o,a,e),\qquad d\in\{\mathrm{allow},\mathrm{deny}\}.
$$

$s$, $o$, $a$, and $e$ denote the subject, object, operation, and environment respectively; $\mathcal P$ is the controlled policy. This expression illustrates authorization semantics; it is not the execution logic of an actual medical device. Successful authentication does not necessarily permit access to all data; a researcher being able to read specific data does not necessarily permit export; data-analysis permission cannot automatically expand into device-stimulation permission.

| Example role | Reasonable authorization boundary (design example) |
| --- | --- |
| Controlled acquisition service | Writes data for designated sessions; cannot arbitrarily modify historical records |
| Research analyst | Reads approved projects and necessary derived data; does not hold identity mappings by default |
| Data governance staff | Reviews purpose, sharing, and retention; duties separated from general model training |
| Clinical operator | Uses actual clinical functions according to approved duties; does not automatically hold all research data |
| Security auditor | Reads necessary audit information; does not read raw sensitive waveforms by default |
| Model training service | Accesses approved training inputs and output space; does not obtain production control privileges by default |

Actual permissions are governed by approved organizational policy and device risk; this table cannot simply be copied. Least privilege, separation of duties, session validity periods, device identity, revocation after staff departure or end of purpose, and independent verification should be considered.

### 6. Data integrity, authenticity, and real-time control

Authenticated integrity can test whether a message was modified within the protected boundary, but an old message with valid integrity may still be stale. Control systems additionally need to verify session, event identity, timing, freshness, and permissions. Binding recorded data, actual execution, and control state is important for error attribution.

BCI security mechanisms must work together with real-time requirements: encryption, authentication, permission checks, and auditing may add processing time or consume resources. Conditions such as low device power, wireless communication, and disconnection also affect the availability of security mechanisms. Authentication or integrity verification must not be arbitrarily disabled to reduce latency; nor should it be assumed by default that either continuing or stopping therapeutic output when security services are unavailable is safe. Abnormal behavior should be verified within an approved risk-control framework.

The FDA's February 2026 medical device cybersecurity guidance applies to design, labeling, and premarket submission documentation considerations for cybersecurity risks of relevant devices (FDA, 2026, Cybersecurity Guidance). Information security and medical safety are related but not substitutable: successful confidentiality does not prove stimulation output is safe, and a single correct clinical function does not prove that data will not leak.

### 7. Pseudonymization, anonymization, and inference risk

Pseudonymization typically replaces direct identity information with controlled identifiers and manages identity mappings separately. It reduces the risk of direct identification, but data that can be re-associated using additional information still carries privacy risk. Anonymization must be judged according to applicable law and actual re-identification risk; it is not simply deleting names or hashing IDs.

Neural data may contain stable features related to an individual. Human EEG studies show that individuals can be identified under specific datasets and classification conditions; this makes cross-session association and data sharing an independent risk issue (EEG Identity Protection Study, PMID 37651476). This risk does not mean that any stranger can directly identify a person from any EEG, nor that all thoughts can be decoded.

Consider providing only the derived features necessary for the research purpose, reducing unnecessary fine-grained temporal and identity-linking information, and conducting analysis in a controlled environment. For de-identification algorithms, both identity-leakage risk and primary scientific task performance should be evaluated, with explicit assumptions about the capabilities of potential inferrers and the data conditions. Using low identification accuracy as evidence of risk reduction cannot prove true anonymity or resistance to all future attacks. The NIH BRAIN 2.0 neuroethics report proposes protecting neural data privacy while balancing the needs of scientific sharing (NIH, BRAIN 2.0 Neuroethics).

## Implementation workflow and key parameters

### 1. Data lifecycle

1. Establish a data inventory and flow, specifying acquisition purpose, sensitivity, processing permissions, and retention conditions.
2. Select validated transport, storage, identity, and key management measures according to the threat model and clinical risk.
3. Separate research, clinical, sharing, and device-control environments; design least authorization and identity-mapping isolation.
4. Verify authorization, data integrity, performance, logging, and recovery through non-clinical testing.
5. Review the purpose of export, sharing, and model training, and record data versions and recipient conditions.
6. Periodically review permissions, keys, and software components, and handle revocation, incidents, retention expiry, and deletion according to approved plans.

This workflow is an engineering synthesis formed from official security frameworks and neuroethics evidence; it is not a clause-by-clause compliance checklist of any single standard.

### 2. Auditing and traceability

| Field | Information to record |
| --- | --- |
| Data identity | Dataset/session ID, version, and classification; do not store unnecessary identities directly in logs |
| Subject | Verified user or service identity, duty, authorization source |
| Operation | Read, write, export, delete, authorization, and configuration change |
| Result | Allow/deny, anomalies, and appropriate reason |
| Time | Timestamp semantics, clock segment, and event order |
| Linkage | Policy, model, software, approval, and corresponding event ID |

The logs themselves may reveal disease, subject activity, project, and timing information, and require independent protection, access restrictions, and reasonable retention. Secret keys, long-term access credentials, or unnecessary complete raw neural waveforms must not be recorded in ordinary logs. Audit records can support investigation but cannot replace preventive access measures; after an anomaly is detected, there should be a controlled response and an assessment of actual impact.

### 3. Jurisdictional and purpose boundaries

Article 28 of China's Personal Information Protection Law explicitly lists biometric identification and medical health among the examples of sensitive personal information; Articles 28–30 concern processing conditions and notification requirements (China, Personal Information Protection Law, 2021). Whether and how neural data constitute the relevant sensitive information should be determined by content, identifiability, purpose, and actual risk, not merely by file suffix or technical name. The legality of specific processing, separate consent and statutory exceptions, and cross-border and retention requirements need to be checked by compliance personnel in the context of the project.

The official HHS summary of the HIPAA Security Rule specifies its applicability to covered entities and electronic protected health information (ePHI), and requires administrative, physical, and technical safeguards (HHS, HIPAA Security Rule). Not all neural data collection companies or research activities are automatically subject to HIPAA, nor can it be inferred that the absence of HIPAA applicability means there are no other privacy obligations. This article does not claim to have conducted a complete legal review of state-specific neural data legislation, EU regulations, or cross-border requirements.

## Performance evaluation and quality control

### 1. Security requirement test matrix

All tests should be conducted in an authorized, isolated test environment, preferentially using synthetic data and non-human workloads.

| Test dimension | Verification objective |
| --- | --- |
| Cryptography and integrity | Validated implementation, compliant key usage, handling of authentication failure |
| Identity | Legitimate subject identity binding, post-revocation state, and service identity |
| Authorization | Legitimate requests work, unauthorized requests are blocked, export and control permissions are independent |
| Backup | Data integrity, key availability, controlled recovery |
| Logging | Complete events, traceable timing, secrets not improperly recorded |
| Runtime load | Actual latency, throughput, tail latency, energy consumption, and abnormal behavior |
| Privacy | Re-identification and out-of-purpose inference risk under controlled testing |
| Lifecycle | Coverage of changes, revocation, retirement, deletion, and residual copies |

For predefined deny cases, the false-allow ratio can be written as

$$
R_{\rm false\ allow}=\frac{N_{\rm incorrectly\ allowed}}{N_{\rm expected\ deny}}.
$$

Also evaluate the proportion of legitimate requests that are incorrectly denied. This value reflects only policy behavior on test cases, not the probability that a real attack succeeds. A large number of easy deny cases must not mask a single critical control-permission error.

### 2. Privacy–utility evaluation

Privacy tests such as identity classification must specify the number of subjects, class priors, training/test split, cross-session setting, chance level, and the information visible to the inferrer. If the identification rates before and after de-identification are $A_{\rm before}$ and $A_{\rm after}$ respectively, the difference $A_{\rm before}-A_{\rm after}$ can describe the change in identification performance of the tested model; it is not a mathematical proof of anonymity.

Changes in performance on the primary BCI task, cross-person generalization, latency, and possible group differences should also be reported. Removing too much signal may destroy valuable scientific information; removing too little may retain identity or sensitive features. Sharing policy should be based on scientific goals, ethics, and residual risk, not merely on the pursuit of a single identification-rate number.

### 3. Real-time behavior and recovery

Record actual end-to-end latency and deadline violations with security processing enabled, avoiding measurement of only the single-run cost of an encryption function. Testing should cover representative data rates, connections, and long-running operation. For cases in which authorization or key services are unavailable, verify the approved behavior in a non-clinical environment; it is not permitted to validate by disabling protection or by exposing real patients to deliberately abnormal conditions.

Successful backup recovery means that the necessary data, versions, configuration, access policies, and corresponding integrity can be reconstructed in an approved environment, not merely that files can be decrypted. Legitimate controlled access needed for research reproducibility and public data release are different goals.

## Relationship to brain–computer interfaces

Neural data security concerns not only databases but also real-time decoding and device actuation. Motor BCIs need to protect intentions and movement trajectories; language BCIs need to protect neural recordings and text output; sensory feedback and stimulation closed loops need to distinguish data access from actual control authority. Models and calibration data also need to be protected and traceable, to prevent model mismatch and leakage of sensitive information.

This node shares artifact identity, logs, and change records with "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Software Versioning and Model Traceability|Software Versioning and Model Traceability]]", but version traceability cannot replace confidentiality and authorization. Together with "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Fault Detection and Degraded-Mode Control|Fault Detection and Degraded-Mode Control]]" and "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Latency Measurement and Clock Synchronization Verification|Latency Measurement and Clock Synchronization Verification]]", it evaluates how security-mechanism failure and processing overhead affect closed-loop risk.

## Representative studies and reproduction information

### 1. EEG individual identity inference and protection

(EEG Identity Protection Study, PMID 37651476) The official abstract describes individual identity protection experiments on seven EEG datasets and five BCI paradigms. The authors report that the proposed data transformation reduced average identification accuracy from 70.01% to at most 21.36%, with maintaining primary BCI task performance as the research goal. These values are results under a specific algorithm, dataset, and evaluation protocol; they are not an upper bound for all identity attacks, a probability of privacy leakage, or a proof of anonymity. The number of classes, chance level, per-dataset performance, and utility metrics need to be checked in the full text.

Verified the PubMed abstract and the official IEEE record; direct opening of PubMed was restricted by verification, and not all authors, volume/issue, and experimental splits were fully checked, so a unique PMID citation is used; the original code was not obtained or run.

### 2. Cryptographic and access-control references

The official publication pages of FIPS 197 (2023 update), NIST SP 800-38D, SP 800-57 Part 1 Rev.5, SP 800-162, SP 800-207, and IETF RFC 9846 were retrieved and verified. The system architecture and authorization matrix in this article are an engineering synthesis, not a complete implementation of these specifications. Keys and cryptographic implementations need to be verified against the applicable versions, organizational security requirements, and specific devices.

### 3. Medical device and ethics scope

Verified the official release page of the FDA February 2026 cybersecurity guidance, the NIH neuroethics report, the HHS HIPAA Security Rule summary, and the public text of China's Personal Information Protection Law. Did not check the FDA guidance PDF page by page, nor conduct project legal and product-classification review. It therefore cannot be claimed on this basis that a specific data platform complies with all regulations.

## Applicable limitations and failure conditions

- Encryption cannot prevent authorized users from using data beyond the intended purpose, nor can it resolve all endpoint and metadata risks.
- Removing names, replacing IDs, or lowering the accuracy of one identity classifier does not prove anonymity.
- Key management, identity authorization, integrity, auditing, and recovery must be maintained as independent evidence.
- The performance and failure of protection mechanisms may affect real-time behavior and clinical risk; troubleshooting must not be performed by disabling protection.
- Legal applicability depends on data purpose, subject, and jurisdiction; there is no single compliance checklist applicable to all BCIs.
- Unauthorized security testing, actual data access, and abnormal-condition validation on real human devices are outside the scope of this method.

To be supplemented: specific data assets and threat models, project ethics and jurisdictional compliance review, full texts of formal guidance and cryptographic implementation validation reports, independent re-identification benchmarks for different neural modalities, and latency tests on real systems. This article did not access actual subject data, keys, or devices, and does not report that any actual system has passed security testing.

## Related nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Software Versioning and Model Traceability|Software Versioning and Model Traceability]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Fault Detection and Degraded-Mode Control|Fault Detection and Degraded-Mode Control]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Closed-Loop Online Debugging|Closed-Loop Online Debugging]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Latency Measurement and Clock Synchronization Verification|Latency Measurement and Clock Synchronization Verification]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Hardware-in-the-Loop Testing|Hardware-in-the-Loop Testing]]. Formal archiving and bidirectional-link targets were not verified.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (NIH, BRAIN 2.0 Neuroethics)|NIH. BRAIN 2.0 Neuroethics: Enabling and Enhancing Neuroscience Advances for Society|Official report webpage|<https://www.nih.gov/brain/about/vision/brain-20-neuroethics-enabling-enhancing-neuroscience-advances-society>|Neuroethics report|Neural data privacy and scientific sharing; not a specific encryption specification |
| (NIST, FIPS 197, 2023)|NIST. Advanced Encryption Standard (AES)|2001; updated 2023-05-09|<https://csrc.nist.gov/pubs/fips/197/final>|Cryptographic standard|Official publication page; algorithm and version, full implementation not checked |
| (NIST, SP 800-38D)|NIST. Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC|2007|<https://csrc.nist.gov/pubs/sp/800/38/d/final>|Cryptographic technical specification|Official scope; GCM authenticated encryption, body not verified clause by clause |
| (NIST, SP 800-57 Pt1 Rev5)|NIST. Recommendation for Key Management: Part 1 – General|2020; Rev.5|<https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final>|Key management specification|Official publication page; Rev.6 initial draft also retrieved, formal version not confirmed |
| (NIST, SP 800-162)|NIST. Guide to Attribute Based Access Control (ABAC) Definition and Considerations|2014 and updates|<https://csrc.nist.gov/pubs/sp/800/162/upd2/final>|Access control technical guide|Official scope; subject, resource, and attribute authorization |
| (NIST, SP 800-207)|NIST. Zero Trust Architecture|2020|<https://csrc.nist.gov/pubs/sp/800/207/final>|Security architecture guide|Official scope; network location does not automatically establish trust |
| (IETF, RFC 9846, 2026)|IETF. The Transport Layer Security (TLS) Protocol Version 1.3|2026-07, Proposed Standard|<https://datatracker.ietf.org/doc/rfc9846/>|Internet protocol specification|Official catalog and HTML text; supersedes RFC 8446, specific device implementations not verified |
| (EEG Identity Protection Study, PMID 37651476)|User Identity Protection in EEG-Based Brain–Computer Interfaces|Official IEEE literature, 2023 online record|<https://pubmed.ncbi.nlm.nih.gov/37651476/>|Primary BCI privacy research|Official abstract and <https://ieeexplore.ieee.org/document/10236508/>; 7 datasets, 5 paradigms; authors and volume/issue to be verified |
| (FDA, 2026, Cybersecurity Guidance)|FDA. Cybersecurity in Medical Devices: Quality Management System Considerations and Content of Premarket Submissions|2026-02|<https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cybersecurity-medical-devices-quality-management-system-considerations-and-content-premarket>|Regulatory guidance|Official publication page; design and submission scope, not verified page by page |
| (China, Personal Information Protection Law, 2021)|Personal Information Protection Law of the People's Republic of China|2021; Articles 28–30|<https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm>|Law|Official public text; sensitive information and processing conditions, applicability to specific projects to be verified |
| (HHS, HIPAA Security Rule)|HHS. Summary of the HIPAA Security Rule|Official webpage, retrieved 2026-12-08|<https://www.hhs.gov/hipaa/for-professionals/security/laws-regulations/index.html>|Regulatory explanation|Covered entities, ePHI, and safeguards; not all neural data are covered |
