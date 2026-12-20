---
publish: true
aliases:
  - Neural Data Privacy
  - Mental Privacy
  - Neural Data
  - neural data privacy
  - mental privacy
  - neurodata
  - neurorights
title: Neural Data Privacy and Mental Privacy
description: Neural data privacy governs the rules for the collection, inference, storage, and sharing of neural signals; mental privacy concerns the protection of thoughts, emotions, and intentions from unauthorized reading or inference by others. The two lie at the data layer and the psychological layer, respectively, yet are often conflated. China's Ethical Guidelines for Brain–Computer Interface Research require full-process protection of neural data and compliance with the Personal Information Protection Law and the Data Security Law; internationally, UNESCO adopted the first global ethical framework for neurotechnology in 2025, Chile amended its constitution in 2021 to protect 'brain activity and its information' and issued its first ruling on neural data in 2023, and Colorado and California in the United States successively brought neural data under privacy law.
created: 2026-12-18T17:41:13.304Z
---

# Neural Data Privacy and Mental Privacy

> One-sentence definition: Neural data privacy is the set of rules for handling nervous-system-related data collected or inferred by neurotechnology; mental privacy is the interest of individuals in their thoughts, emotions, and intentions not being accessed, inferred, or exploited by others without authorization. The former is a threshold at the data layer, and the latter is a threshold at the psychological layer.

## Quick Understanding

| Layer | Object | Typical questions | Main protection tools |
|---|---|---|---|
| Neural data | Nervous-system data measured directly or indirectly, such as EEG, cortical electrode signals, and fMRI/fNIRS | Who can collect it, how long it is retained, and whether it can be shared with manufacturers and researchers | Data protection law, ethics review, data classification and grading |
| Inferred information | Intentions, emotions, preferences, and disease risks decoded from neural data | Whether decoded results are more sensitive than raw signals and whether accuracy is exaggerated | Algorithmic transparency, purpose limitation, review of secondary use |
| Mental privacy | The individual's inner states themselves | Even if data collection is lawful, does reading the mind still require separate authorization | Neurotech rights (neurorights), constitutional and personality rights, ethical norms |

Three core judgments:

1. **The sensitivity of neural data comes from "inference," not from voltage.** Raw signals themselves are electrophysiological recordings; what is truly sensitive are the judgments of intentions, emotions, and preferences produced by decoding models \[S2]\[S6].
2. **Lawful collection does not mean mental privacy is unviolated.** "Consent" under device terms may cover data storage, but not necessarily continuous inference about one's mental states and commercial exploitation of them \[S3]\[S6].
3. **The protection paths fall into three layers, with very different force.** Extensions of data protection law (US state law), constitutional and personality rights (Chile), and international soft law (UNESCO) each address a different layer and cannot substitute for one another \[S2]\[S3]\[S4]\[S5].

## Concept Definitions and Boundaries

### Neural Data

The Recommendation on the Ethics of Neurotechnology, adopted by UNESCO in 2025, defines neural data as qualitative and quantitative data about the structure, activity, and function of the nervous system obtained through neurotechnology, including both direct measurements (such as EEG and cortical potentials) and indirect functional indications (such as blood-flow signals in fMRI and fNIRS); it separately distinguishes non-neural data that indirectly reflect neural activity through biometrics or can themselves be used to infer mental states \[S2]. The key point of this definition is that **the "neural" character of data is determined jointly by the object of measurement and the capacity for inference, not by device type alone**.

China's Ethical Guidelines for Brain–Computer Interface Research describe neural data in terms closer to application risks: they note that neural data or samples collected in research "reflect the subjects' thoughts and mental states, physiological health information, and private data such as personality traits and property information," require the scope of data and access permissions to be approved by the ethics committee, and require full-process protection of collection, storage, use, processing, transmission, and release under the Personal Information Protection Law and the Data Security Law \[S1].

### Mental Privacy

Mental privacy is a core item in discussions of "neurorights." In 2017 Ienca and Andorno proposed four neurotech rights: cognitive liberty, mental privacy, mental integrity, and psychological continuity \[S6]. Mental privacy means that individuals have control over the accessibility boundary of their own mental states, and that others may not read, infer, or disclose them without authorization \[S6].

### Boundaries: Four Easily Confused Concepts

| Concept | Relationship to this page |
|---|---|
| General personal information privacy | Deals with identifying information; neural data may contain no identifiers yet still permit inference about mental states, so stronger rules are needed |
| Biometric data | Fingerprints, faces, etc. are used for identity verification; the main risk of neural data is inference about mental states, so the two have different sources of sensitivity |
| Freedom of thought | Protects "freedom to hold and express thoughts"; mental privacy protects "thoughts from being read"; the two are often juxtaposed but have different legal bases |
| Data security | Focuses on leakage, tampering, and availability; privacy also concerns legality and purpose limitation—no matter how secure a system is, unauthorized use remains an infringement |

## Core Principles and Key Properties

### 1. Inference Chain: Sensitivity Amplifies Along the Chain

Processing of neural data usually goes through three stages: "raw signal → features → state/intention classification." Raw signals are nearly unreadable to non-experts, but decoded results ("the subject is imagining left-hand movement," "emotional valence is negative") point directly to mental content. This means that **the same data carries different privacy risks at different processing stages, and regulation should cover the entire inference chain rather than only the collection stage** \[S2]\[S6].

### 2. Non-Resettability

A leaked password can be changed; a leaked fingerprint cannot. Neural data is even more so: it records the neural activity of a specific individual in a specific state, can neither be reissued nor stopped by "switching to another brain." Once a leak occurs, the risk is permanent, and as decoding technology advances, old data may be reinterpreted to yield new information \[S3]\[S6].

### 3. Fragility of De-identification

Neural data is often stored in pseudonymized or anonymized form, but longitudinal, small-sample datasets are easily re-identified; when linked with behavioral and genetic data, anonymity is further weakened. In Girardi v. Emotiv, the Supreme Court of Chile noted that even if a manufacturer claims data has been anonymized, neural data combined with other data may still constitute personal data, and on that basis ordered deletion of stored information \[S3].

### 4. Continuity of Consent and the Difficulty of Withdrawal

Collection by implanted devices may continue for years, and research uses may expand with technological iteration. Informed consent signed at one point in time can hardly cover subsequent new uses and new risks. China's ethical guidelines require that if new risk information is discovered during research or if anything may affect subjects' willingness, informed consent should be obtained again, and subjects should be allowed to withdraw unconditionally at any stage \[S1]. But for already-implanted devices, "withdrawal" lies in the real-world gap between stopping collection and explanting the device, and both the institutional design and engineering implementation of consent withdrawal remain immature.

### 5. Bidirectionality of the Closed Loop: Reading and Writing Are Two Categories of Risk

Brain–computer interfaces not only read neural signals; closed-loop systems also write stimulation. The reading side corresponds to neural data privacy and mental privacy; the writing side corresponds to mental integrity and autonomy and falls within the scope of adjacent nodes. Subsuming both under a single concept of "privacy" obscures independent risks such as tampered stimulation parameters or remote adjustment.

### 6. Distributed Chains of Responsibility

The lifecycle of a single piece of neural data crosses device manufacturers (firmware and cloud), decoding algorithm providers, clinical institutions, research teams, and data platforms. A permission misconfiguration at any link may lead to unauthorized access. China's guidelines therefore require a clear allocation of responsibilities among product and service providers, researchers, and subjects, and accountability at every stage of technology design, research and development, use, and deployment \[S1].

### 7. Differences in Force Among Three Categories of Protection Paths

- **Extensions of data protection law:** bring neural data into the category of sensitive personal information or sensitive data, with stricter legal bases and consumer rights (Colorado and California, United States) \[S4]\[S5];
- **Constitutional and personality rights:** bring "brain activity and its information" under constitutional protection, with courts granting remedies in specific cases (Chile) \[S3];
- **International soft law:** provides a global ethical framework and policy recommendations without direct binding force (UNESCO) \[S2].

## Relationship to Brain–Computer Interfaces

### Invasive: High Throughput, Long Duration, Dual Use

Invasive brain–computer interfaces use intracortical or epidural electrodes to collect high-throughput signals, with data precision and information content far exceeding scalp EEG, and collection continuing over years. Clinical uses (controlling external devices, rehabilitation training) and research uses (training decoding algorithms, product improvement) often share the same data, so the boundary of purpose easily slips. China's guidelines require ethics committees to approve the scope of data and access permissions and to establish management and disposal plans for the entire data process \[S1].

### Non-Invasive Consumer-Grade: Terms-Based Consent and Cloud Retention

Consumer-grade EEG devices replace individualized negotiation with terms of service; data is uploaded to the cloud by default, and users often cannot export or delete it. The core facts of the Chilean case are precisely these: users could access their own brain data only by purchasing a premium license; otherwise the data remained in the manufacturer's cloud, even after the account was deleted \[S3]. This structure turns "consent" into a conditional act of accessing the service, so the strength of mental privacy protection depends on manufacturer self-regulation and local consumer law.

### Dual Use of Decoding Capabilities

The same intent-decoding model can be used both to help paralyzed patients control a robotic arm and to infer users' preferences, emotions, and attention states. The latter has commercial value in advertising, employment, insurance, and education, and is precisely the direction most feared in discussions of neurotech rights \[S2]\[S6]. Technology itself does not distinguish purposes; rules must.

### Current Institutional Status in China

The Ethical Guidelines for Brain–Computer Interface Research are currently China's most direct specialized document, but they were drafted by an expert committee and are "for the reference of relevant research institutions and researchers"; they are referential ethical guidelines rather than departmental regulations \[S1]. Their legal effect derives from the superior norms they invoke, such as the Personal Information Protection Law, the Data Security Law, and the Measures for Ethical Review of Life Science and Medical Research Involving Human Subjects. Whether neural data falls under the sensitive personal information enumerated in Article 28 of the Personal Information Protection Law (biometric identification, medical health, etc.) requires judgment in light of the specific scenario, and no specialized classification standard for neural data has yet been made public.

### International Institutional Developments

On 11 November 2025, at its 43rd General Conference, UNESCO adopted the Recommendation on the Ethics of Neurotechnology, the first global normative framework in the neurotechnology field, covering the full lifecycle of neurotechnology (including full-lifecycle data processing) and prioritizing risks such as surveillance, manipulation, and addiction \[S2]. In April 2024, the US state of Colorado signed HB24-1058, bringing neural data within the protection of its privacy law \[S4]; in September 2024, California signed SB 1223, listing neural data as sensitive personal information, effective 1 January 2025 \[S5]. In 2021, Chile amended its constitution through Law 21.383, protecting "brain activity and the information it produces" in the final sentence of Article 19(1); on 9 August 2023, its Supreme Court ruled on the nation's first neural data case \[S3].

## Key Studies and Evidence

| Citation in body | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
|---|---|---|---|---|---|
| \[S1] | AI Ethics Subcommittee of the National Science and Technology Ethics Committee, 2023, _Ethical Guidelines for Brain–Computer Interface Research_ | Published on the MOST official website 2024-02-02 (full text also available via Shanghai Jiao Tong University IRB reprint) | https://most.gov.cn/kjbgz/202402/t20240202\_189582.html | National ethics guidance (advisory) | Supports full-process protection of neural data, ethics review, re-consent, and unconditional withdrawal; not binding regulation |
| \[S2] | UNESCO, 2025, _Recommendation on the Ethics of Neurotechnology_ | Adopted at the 43rd General Conference, 2025-11-11 | https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology | International soft law | Supports the definition of neural data (direct measurements and indirect indications) and full-lifecycle governance; not binding |
| \[S3] | Cornejo-Plaza MI, Cippitani R, Pasquino V, 2024, "Chilean Supreme Court ruling on the protection of brain activity: neurorights, personal data protection, and neurodata" | Front Psychol, 2024;15:1330439 | 10.3389/fpsyg.2024.1330439 | Peer-reviewed/case analysis | Supports the 2021 constitutional amendment (Law 21.383) and the key points of the Chilean Supreme Court's 2023-08-09 Girardi v. Emotiv ruling; single jurisdiction |
| \[S4] | Colorado General Assembly, 2024, HB24-1058, "Protect Privacy of Biological Data" | Colorado General Assembly bill page | https://leg.colorado.gov/bills/hb24-1058 | State legislation | Supports bringing neural data into sensitive data under privacy law; signing date based on a Reuters report of 2024-04-18, bill text not successfully retrieved this time |
| \[S5] | Office of California Senator Becker, 2024, SB 1223 signing press release | California Senate official website, 2024-09-27 | https://sd13.senate.ca.gov/news/press-release/september-27-2024/governor-signs-senator-beckers-first-in-the-nation-legislation | Legislator press release | Supports neural data listed as sensitive personal information, effective 2025-01-01; a press release rather than the statutory text |
| \[S6] | Ienca M, Andorno R, 2017, "Towards new human rights in the age of neuroscience and neurotechnology" | Life Sci Soc Policy, 2017;13:5 | 10.1186/s40504-017-0050-1 | Peer-reviewed/theoretical | Proposes four neurotech rights—cognitive liberty, mental privacy, mental integrity, and psychological continuity; normative claims rather than empirical findings |
| \[S7] | Yuste R et al., 2017, "Four ethical priorities for neurotechnologies and AI" | Nature, 2017;551:159 | 10.1038/551159a | Peer-reviewed/comment | Lists privacy as one of four ethical priorities for neurotechnology; a commentary, not a systematic review |

## Applicability Limits and Uncertainties

1. **The legal characterization of neural data is not unified.** It may be classed as sensitive personal information, biometric data, or general personal data, and conclusions differ across jurisdictions; China has not yet made public a dedicated classification standard for neural data.
2. **US state laws cover only consumer contexts.** The rules of Colorado and California address commercial consumer data processing; medical and research contexts remain governed by HIPAA, the Common Rule, and institutional ethics review, and the state rules cannot simply be transplanted.
3. **The UNESCO recommendation is soft law.** It offers principles and policy recommendations and creates no directly enforceable obligations; the degree of translation into domestic systems varies widely.
4. **China's guidelines are not binding regulations.** Their binding force rests on superior law and institutional ethics review, lacking dedicated penalty provisions and a division of regulatory responsibilities.
5. **Decoding accuracy is widely exaggerated.** The existing evidence supports limited decoding in specific tasks, not general "mind reading"; privacy risk assessments based on commercial advertising overestimate current capabilities and underestimate long-term risks.
6. **Rights-based framing of mental privacy remains jurisprudentially contested.** One camp advocates creating new rights, while another holds that they can be realized through interpretation of existing privacy rights, freedom of thought, and personality rights; the two approaches have different implications for adjudication and legislation \[S6].
7. **There is little empirical research on the validity of consent.** Dynamic consent, withdrawal of consent, and handling conflicts between withdrawal and device functions in long-term implanted devices are currently mainly subjects of normative discussion.
8. **The problem of children and proxy consent is unresolved.** The guidelines require stricter review of research involving children and adolescents \[S1], but there are no operational rules for conflicts between parental proxy consent and children's future autonomy.

## Related Nodes

- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Ethical and Translational Concepts/Informed Consent and Decision-Making Capacity|Informed Consent and Decision-Making Capacity]] — whether consent is valid and when re-consent is required
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Ethical and Translational Concepts/Cognitive Liberty and Mental Autonomy|Cognitive Liberty and Mental Autonomy]] — risks of writing, manipulation, and autonomy beyond reading
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Ethical and Translational Concepts/Equity and Accessibility in Neurotechnology|Equity and Accessibility in Neurotechnology]] — how the costs of privacy protection are distributed across populations
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Ethical and Translational Concepts/Basic Concepts of Clinical Trials and Post-Market Surveillance|Basic Concepts of Clinical Trials and Post-Market Surveillance]] — the boundary between research data and real-world post-market data
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Ethical and Translational Concepts/Total Lifecycle Cost and Payment Accessibility|Total Lifecycle Cost and Payment Accessibility]] — how privacy compliance costs enter total lifecycle costs

## References

| Citation in body | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
|---|---|---|---|---|---|
| \[S1] | AI Ethics Subcommittee of the National Science and Technology Ethics Committee, 2023, _Ethical Guidelines for Brain–Computer Interface Research_ | Published on the MOST official website 2024-02-02 (full text also available via Shanghai Jiao Tong University IRB reprint) | https://most.gov.cn/kjbgz/202402/t20240202\_189582.html | National ethics guidance (advisory) | Supports full-process protection of neural data and ethics review requirements; not binding regulation |
| \[S2] | UNESCO, 2025, _Recommendation on the Ethics of Neurotechnology_ | Adopted at the 43rd General Conference, 2025-11-11 | https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology | International soft law | Supports the definition of neural data and full-lifecycle governance; not binding |
| \[S3] | Cornejo-Plaza MI, Cippitani R, Pasquino V, 2024, "Chilean Supreme Court ruling on the protection of brain activity" | Front Psychol, 2024;15:1330439 | 10.3389/fpsyg.2024.1330439 | Peer-reviewed/case analysis | Supports key points of the Chilean constitutional amendment and the 2023 ruling; single jurisdiction |
| \[S4] | Colorado General Assembly, 2024, HB24-1058, "Protect Privacy of Biological Data" | Colorado General Assembly bill page | https://leg.colorado.gov/bills/hb24-1058 | State legislation | Supports bringing neural data under privacy law; signing date based on a Reuters report, bill text not retrieved |
| \[S5] | Office of California Senator Becker, 2024, SB 1223 signing press release | California Senate official website, 2024-09-27 | https://sd13.senate.ca.gov/news/press-release/september-27-2024/governor-signs-senator-beckers-first-in-the-nation-legislation | Legislator press release | Supports neural data listed as sensitive personal information and its effective date; not the text of the statute |
| \[S6] | Ienca M, Andorno R, 2017, "Towards new human rights in the age of neuroscience and neurotechnology" | Life Sci Soc Policy, 2017;13:5 | 10.1186/s40504-017-0050-1 | Peer-reviewed/theoretical | Proposes four neurotech rights; normative claims |
| \[S7] | Yuste R et al., 2017, "Four ethical priorities for neurotechnologies and AI" | Nature, 2017;551:159 | 10.1038/551159a | Peer-reviewed/comment | Privacy as one of four ethical priorities; a commentary |
