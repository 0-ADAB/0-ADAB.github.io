---
publish: true
type: question
title: "How Can Users Maintain Control Over Neural Data Collection and Use?"
description: "Organizing user control over the collection, processing, sharing, reuse, and withdrawal of brain-computer interface neural data, drawing on empirical surveys, privacy-protection experiments, Chinese and EU law, and neurotechnology ethics recommendations, distinguishing legal rights, authorization choices, and technical enforcement capability."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How Can Users Maintain Control Over Neural Data Collection and Use?

> **Core question:** Can brain–computer interface (BCI) users understand, decide, limit, and withdraw collection and use of their neural data? How can the degree of actual control be evaluated across data types, purposes, legal bases for processing, user rights, technical enforcement, and oversight and remedies?

## Why It Matters

A BCI can continuously collect neural activity and generate task-related features, decoded outputs, and individualized models. A user's consent to use a device does not necessarily mean they consent to all data storage, product development, third-party sharing, or commercial uses. A 2026 review of data protection for implantable BCIs listed limited data control, mixed consent items, and insufficient restrictions on secondary use among the issues needing attention (Sandbrink & Young, 2026, Commun Med).

Actual privacy policies may also fail to adequately provide control options. A 2024 consumer neurotechnology report reviewed policy documents from 30 companies and found that the terms and communications of 29 of them showed no substantial limits on their access to user neural data (Genser et al., 2024, [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neurorights|Neurorights]] Foundation).

Therefore, user control cannot be judged merely by whether a privacy policy was signed, whether data files exist, or whether encryption is used. It is necessary to clarify the object of control, the uses that can be changed, the actual enforcement effect, and the applicable legal limits.

## Scope and Operational Definitions

This node covers neural data and derived information that can be linked to an individual in research, clinical, and consumer BCIs, focusing on authorization, access, correction, restriction of use, withdrawal, deletion, and data transfer. Network-attack defense, authentication protocols, and security status are adjacent technical topics; this node discusses them only in relation to the implementation of user control rights.

| Term | Operational definition used in this node |
| --- | --- |
| Neural data | Data obtained by measuring activity or related states of the nervous system; the specific legal definition is determined by the applicable regime |
| Derived neural information | Features, decoded outputs, inferences, and individualized parameters extracted from raw recordings; not presumed to all share the same legal classification |
| Personal information control | An individual's ability to obtain information about, express choices on, and exercise applicable rights regarding data processing |
| Purpose limitation | Restricting processing to clearly defined, lawful, and appropriate purposes |
| Data minimization | Processing only the data necessary to achieve a specified purpose |
| Dynamic consent | A consent-management approach updated or confirmed as data uses and user wishes change |
| Pseudonymization | Processing by which data can be attributed to a specific individual only with additional information, and which usually may still constitute personal data |
| Anonymization | Processing that makes an individual non-identifiable; whether legal or technical requirements are met must be judged separately |
| Data portability | The right or ability, under applicable conditions, to obtain specific data and transfer it to another processor |
| Processor/controller | The entity bearing responsibilities for the purposes, means, or entrusted processing of data under different legal systems |

Basis: EU, 2016, GDPR; Standing Committee of the National People's Congress, 2021, Personal Information Protection Law; UNESCO, 2025, Neurotechnology Recommendation; Sandbrink & Young, 2026, Commun Med. The definitions organize evidence for this node and do not claim that all countries recognize a uniform ownership of neural data, nor do they equate neural data with the ability to accurately read all thoughts.

## Established Understanding and Main Interpretations

### 1. The object of control is not limited to raw EEG or electrode recordings

| Data layer | Examples | Questions to clarify |
| --- | --- | --- |
| Raw recordings | [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] (EEG), intracortical electrical activity | Whether stored, when collection starts, who can access |
| Preprocessing and features | Filtered data, spectra, neural activity features | Whether identifiable, whether used beyond the original purpose |
| Decoded outputs | Target actions, text, task-related classifications | Whether consistent with original intent, whether communication content is retained |
| Individualized models | User-specific calibration parameters or models | Whether they contain individually attributable information and can be removed separately |
| Associated data | Time, device identity, behavior logs, and clinical information | Whether joint use changes identification or sensitive-inference risk |

This classification synthesizes the scope of Sandbrink & Young, 2026, Commun Med and Meng et al., 2023, IEEE TNSRE. It is not a legal blanket classification of sensitive data. The legal nature of model parameters must be judged in light of whether identifiable individuals are involved, the model structure, and applicable rules.

Controlling access to raw files does not necessarily control derived data already generated; conversely, restricting use of a derived model does not mean raw files have been deleted.

### 2. Purposes of data processing should be explained separately

Normal operation of a clinical device may require real-time processing of neural signals, whereas storing historical raw data, uploading it, using it for model development, or providing it to external institutions are different acts of processing. Whether a certain type of data must be processed needs to be argued for the specific device and purpose.

| Purpose | Matters to clarify in evaluation |
| --- | --- |
| Real-time device control | Whether processing can be local, which signals and logs are necessary for operation |
| Individualized calibration | Whether data is stored, when updates are needed, whether the user knows |
| Safety monitoring and medical records | Actual medical or regulatory requirements, retention period, access rights |
| Current clinical research | Approved protocol, research endpoints, basis for processing, and withdrawal policy |
| Subsequent research and model development | Whether within the original purpose, whether re-notification or authorization is needed |
| Commercial promotion or third-party uses | Recipient, specific purpose, independent option, and related restrictions |

The above is a classification for purpose review, not a claim that consent is the only lawful basis for processing in all scenarios. Both China's Personal Information Protection Law and the EU GDPR provide multiple lawful bases; even when not relying on consent, corresponding legality and protection requirements must still be met (Standing Committee of the National People's Congress, 2021, Personal Information Protection Law; EU, 2016, GDPR).

### 3. Matters users can choose must be practically operable

User control should be examined across notification, authorization, permission settings, background enforcement, and remedies. A privacy policy or consent button alone cannot prove that the backend actually processes data according to the choice; access control or encryption alone cannot prove that the data use itself complies with user authorization.

Dynamic consent can be used to manage new data uses or recipients, but it should not be assumed that frequent pop-ups necessarily improve understanding. For patients relying on BCI communication, the settings interface itself should also consider accessibility and assistance permissions, otherwise rights may be difficult to exercise in practice. This is a design-review synthesis based on ethics and data-protection principles, not a validated universal interface specification from user trials (Sandbrink & Young, 2026, Commun Med; UNESCO, 2025, Neurotechnology Recommendation).

### 4. Withdrawal, deletion, and withdrawal from research are not the same action

| Request object | Effects to evaluate separately |
| --- | --- |
| Stop future collection | Whether designated sensors, apps, and cloud stop new collection |
| Withdraw a specific consent | Whether subsequent processing relying on that consent stops, and whether other lawful bases exist |
| Delete specified data | Whether raw records, derived files, backups, and recipient copies are within scope |
| Withdraw from research | Whether research intervention and future research data collection stop |
| Handle existing research records | Whether statutory retention, research integrity, or other applicable limits apply |
| Stop model use | Whether further use of a specific model or training data can be stopped and the effect verified |

Basis: EU, 2016, GDPR; Standing Committee of the National People's Congress, 2021, Personal Information Protection Law; FDA, 2008, Data Retention Guidance.

Deleting one raw record does not automatically eliminate models or external copies already formed. Whether deletion, retraining, use restriction, or verification is possible depends on data lineage, system structure, and applicable rules. This round did not obtain sufficient BCI-specific machine-unlearning verification evidence, and does not promise that a deletion command completely eliminates individual information from models.

## Key Studies and Evidence

### 1. Survey of BCI researchers' views on data control

Naufel and Klein (2020) conducted an online survey of 122 BCI researchers. 58% supported providing participants with access to raw neural data after the study ended; respondents were more restrictive about participants freely donating or selling data. Most viewed raw neural data as a form of medical data and considered existing protection of consumer neural data insufficient.

(Naufel & Klein, 2020, J Neural Eng)

This survey shows that different forms of data control may be evaluated differently. But the survey reflects researchers' views, not the proportion of users actually exercising rights, nor does it constitute legal rules. Respondents' familiarity with current rules was limited; this round verified the PubMed abstract and bibliography and did not recheck the full sampling and questionnaire.

### 2. Consumer neurotechnology policy review

The [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neurorights|Neurorights]] Foundation's 2024 report analyzed privacy policies and user agreements of 30 consumer neurotechnology companies offering products online, using several data-protection frameworks as reference.

The report's executive summary states that, based on policy review and communications with companies, 29/30 (about 96.7%) companies appeared to be able to access consumers' neural data without substantial restrictions.

(Genser et al., 2024, [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neurorights|Neurorights]] Foundation)

This round verified the institution's release page and indexed excerpts of the executive summary; it did not re-audit each company's data flows, nor verify all changes to these terms as of 2026. The report is a policy-document analysis by a nonprofit, not network-traffic measurement, an enforcement finding, or a representative sample of all BCI vendors. 29/30 cannot be interpreted as the proportion of cases in which unauthorized disclosure actually occurred.

### 3. Technical research on user-identity privacy

Meng et al. (2023) studied identity identifiability in EEG data and proposed two methods to reduce identity learnability. Their abstract reports that across 7 datasets covering 5 BCI paradigms, average user identity recognition accuracy dropped from 70.01% to at most 21.36%, while maintaining primary task performance.

(Meng et al., 2023, IEEE TNSRE)

This provides experimental evidence for removing or reducing non-essential identity information, and also shows that removing names alone does not mean EEG no longer carries identification risk. However, the value depends on the original data, identity-classification task, and attack model, and is not a real-world identity-leakage probability. Reducing recognition accuracy does not prove the data meets legal anonymization requirements, nor that all other privacy attributes are protected. This round verified only the PubMed abstract and did not recheck the specific algorithms, baseline class counts, or independent attack validation.

### 4. Dedicated data-protection review of implantable BCIs

Sandbrink and Young (2026) analyze five categories of issues in data protection for clinical implantable BCIs: limits of traditional de-identification methods, insufficient individual control, mixed consent items, insufficient constraints on secondary use, and unclear ownership. Their recommendations involve strengthening data rights, separating device use from data consent, constraining harmful uses, and clarifying conditions for commercial exploitation.

(Sandbrink & Young, 2026, Commun Med)

This round verified the abstract, introduction, and relevant retrieved text of the consent section of the formally published 2026-07-27 version. The article is explicitly prospective analysis; large clinical implantable BCI datasets are still being formed, so the anticipated risks cannot be interpreted as observed clinical leaks or infringement events. The source provides no uniform data-ownership ruling, nor proof that the recommended measures have been implemented or are effective.

### 5. Control basis in China's Personal Information Protection Law

This round verified the relevant text of China's 2021 Personal Information Protection Law as published by the government.

| Article | Main significance for data control |
| --- | --- |
| Article 6 | Purposes must be clear and reasonable; processing must be related to the purpose and minimally necessary in scope |
| Articles 13–15 | Clear lawful bases for processing; when based on consent, changing purpose, means, or type requires renewed consent, and a withdrawal method must be provided |
| Articles 16–17 | Refusal or withdrawal of non-essential processing must not directly become grounds for refusing service; purposes, means, types, retention periods, and rights-exercise methods must be disclosed |
| Articles 28–30 | Specific purposes, sufficient necessity, strict protection, and separate consent for sensitive personal information |
| Articles 44–46 | Rights to know, decide, restrict or refuse processing, access, copy, and correct; transfer implemented under prescribed conditions |
| Article 47 | Deletion circumstances; when statutory retention has not expired or deletion is technically difficult, other processing is restricted |
| Articles 48–50 | Explanation of processing rules, rights regarding certain deceased persons' information, and mechanisms for handling rights requests |

(Standing Committee of the National People's Congress, 2021, Personal Information Protection Law)

Article 28 lists biometric, medical-health, and other sensitive information and uses a judgment criterion of possible serious impact on personal dignity or personal/property safety; this node does not categorically classify all neural data into a specific legal subcategory. The specific conditions of application for clinical records, research data, and ordinary consumer apps still need checking. The transfer right in Article 45 also has prescribed conditions and does not mean all models and all inference results must be unconditionally transferred.

China's Ethical Guidelines for BCI Research, section 4.4, also requires ethical management of the scope of research data, access permissions, and disposal plans, covering the entire processing chain (Subcommittee on AI Ethics of the National Science and Technology Ethics Committee, 2024, Ethical Guidelines for BCI Research). This round checked the body text and page images on pages 5–6 of the attachment; the file is a research reference guideline and does not replace the Personal Information Protection Law.

### 6. Control basis in the EU GDPR

| Article | Main significance for data control |
| --- | --- |
| Articles 5–6 | Lawful, fair, transparent processing; purpose and minimization limits; multiple lawful bases exist |
| Article 7 | Ability to withdraw consent when processing is based on consent; withdrawal does not invalidate prior lawful processing |
| Article 9 | Additional conditions for special categories such as health data and biometric data used for unique identification |
| Articles 15–16 | Access, obtain a copy, and correction |
| Articles 17–18 | Deletion or restriction of processing under applicable conditions |
| Articles 20–21 | Data portability under prescribed conditions and the right to object to processing |

(EU, 2016, GDPR)

GDPR Article 17 has exceptions such as legal obligations, public health, specific research, and legal claims; Article 20 applies mainly to automated processing based on consent or contract and is limited by the scope of data provided and the rights of others. It cannot be interpreted as allowing all neural models, any clinical record, or already anonymized data to be unconditionally deleted and transferred.

This round verified the relevant articles of the official EUR-Lex online text; it did not verify all member-state implementation rules or regulators' decisions on specific BCIs.

### 7. U.S. research-record retention policy and a state-level example

The FDA's 2008 guidance official release page states that participants who withdraw from an FDA-regulated clinical trial should have data already obtained before withdrawal retained in the research materials, protected by privacy and confidentiality (FDA, 2008, Data Retention Guidance). This policy maintains research-material integrity and does not mean unlimited new data collection or any secondary commercial use is permitted. This round verified only the release page and does not restate specific follow-up provisions whose full text was not checked.

Colorado HB24-1058 was signed on 2024-04-17 and took effect on 2024-08-07. The state legislature's official summary shows that it expands the scope of sensitive data in state privacy law to include qualifying biological and neural data. The biological-data definition in the summary concerns conditions used or intended to be used for individual identification (Colorado General Assembly, 2024, HB24-1058).

This round verified the official summary of the enacted bill and did not check article by article the latest consolidated code and exemption provisions, so it does not assert that all U.S. neural data receives the same protection, nor determine whether specific companies fall within the law.

### 8. International neurotechnology ethics recommendations

UNESCO adopted the formal Recommendation on the Ethics of Neurotechnology on 2025-11-11. Paragraphs 48–50 and 85–92 concern neural data and other information that can yield inferences about mental states, proposing protections such as transparent authorization, data control, and purpose limitation, and discussing cross-border data and AI-model uses.

(UNESCO, 2025, Neurotechnology Recommendation)

The file is an international recommendation to member states and does not automatically create uniform domestic enforceable rights. OECD's 2019 recommendation on responsible innovation in neurotechnology, item 7, likewise concerns protection of personal brain data, and item 9 concerns misuse and involuntary-assessment risks (OECD, 2019, Responsible Innovation).

Both documents provide normative bases for evaluating mechanisms, but cannot prove that a product has implemented the related protections.

### 9. How to review actual user-control mechanisms?

The following are evidence-review suggestions, not validated BCI product compliance-test standards.

| Stage | Evidence needed |
| --- | --- |
| Pre-collection notice | Data types, purposes, whether necessary, processing location, and recipients |
| Authorization management | Whether each consent is distinguishable, whether refusal affects basic functions, when re-notification occurs |
| Operating status | Whether collection and upload status can be identified, whether turning off optional collection actually works |
| Access and explanation | Whether users can obtain applicable data, information, and processing rules |
| Correction and restriction | Whether requests reach the actual processing stage and whether processing feedback is retained |
| Withdrawal and deletion | Distinguishing new collection, historical materials, backups, derived data, and statutory retention |
| Permissions and security | Least privilege, authorization records, recipient management, and necessary audit evidence |
| Data reuse | Basis and constraints for new purposes, model training, sharing, and cross-border processing |
| Accessibility and remedies | Communication assistance, limits of authorized proxies, appeal mechanisms, and reasons for refusal |

Basis: Sandbrink & Young, 2026, Commun Med; EU, 2016, GDPR; Standing Committee of the National People's Congress, 2021, Personal Information Protection Law; UNESCO, 2025, Neurotechnology Recommendation.

For systems claiming the ability to turn off cloud sync, restrict research use, or delete data, it is necessary to verify in the actual product environment that the corresponding operation works. The verification conclusion applies only to the device, service version, account permissions, and data range tested; one successful operation cannot be used to infer that all downstream copies and models have been updated.

## Current More Defensible Answers

1. **Users should be able to understand what data is collected and its different uses.** Raw records, derived inferences, models, and associated information should be reviewed according to actual risk and legal basis for processing.
2. **Device use, research participation, and non-essential data uses should be separated as far as possible.** Real, usable choices should be provided under applicable rules, rather than one acceptance covering all future processing.
3. **User control requires technical and organizational enforcement evidence.** Access, restriction, withdrawal, and deletion require not only accessible entry points, but also backend permissions, records, and processing feedback.
4. **Withdrawing consent does not equal deleting all existing materials.** Research records, medical records, and other statutory retention conditions must be judged separately; stopping raw-data storage does not automatically eliminate existing influence in models.
5. **Legal rights and international ethics recommendations should be clearly distinguished.** China's, the EU's, and the U.S. systems each have their scope of application; this round verified no cross-regional uniform neural-data ownership or absolute deletion right.

Basis: Naufel & Klein, 2020, J Neural Eng; Sandbrink & Young, 2026, Commun Med; Standing Committee of the National People's Congress, 2021, Personal Information Protection Law; EU, 2016, GDPR; FDA, 2008, Data Retention Guidance.

## Evidence Quality and Inference Boundaries

- Researcher surveys and consumer policy reports reflect views or document content and cannot directly prove actual user-control effects.
- The Meng et al. experiment provides identity-protection evidence for specific datasets; this round verified only the abstract and cannot infer comprehensive anonymization or privacy safety for all uses.
- The Sandbrink and Young review is prospective, not a controlled trial of governance measures.
- Chinese and EU laws had relevant formal online texts verified; the FDA release page and state-law summary had narrower verification scope. Full review of all supporting rules, exemptions, enforcement, or case law within each jurisdiction was not completed.
- China's specialized guidelines and international recommendations provide normative bases and do not mean products already comply.
- This round was a targeted search, verified 2026-12-08; it did not audit any specific BCI product's data flows, nor verify the actual effect of machine-unlearning or deletion functions.

## Unresolved Questions

The following are gaps in this round's evidence and do not represent confirmed research gaps in the field:

- How can long-term neural-data storage and upload be reduced without lowering necessary device function?
- How can it be verified that, after a user withdraws authorization, further use by external recipients and in models is actually restricted?
- How can people with severe motor or communication disabilities actually use permission and rights-request mechanisms?
- Which independent audits and continuous-consent measures can reduce unintended reuse while avoiding unnecessary operational burden?
- How do different data types and inference capabilities affect legal classification and the strength of actual protection?

## References

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Naufel & Klein, 2020, J Neural Eng) | Naufel S, Klein E. Brain-computer interface (BCI) researcher perspectives on neural data ownership and privacy | Journal of Neural Engineering 17(1), 016039 | https://doi.org/10.1088/1741-2552/ab5b7f | Researcher survey | PubMed abstract and bibliography; 122 people, not user-rights implementation statistics |
| (Genser et al., 2024, [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neurorights\|Neurorights]] Foundation) | Genser J, Damianos S, Yuste R. Safeguarding Brain Data: Assessing the Privacy Practices of Consumer Neurotechnology Companies | [[TBF-BS/EN/05_Applications and Translation/Law and Policy/Neurorights\|Neurorights]] Foundation, 2024-04-01 | https://www.neurorightsfoundation.org/research/reports | Nonprofit policy-review report | Release page and executive-summary index; 30-company policy review, not backend technical audit |
| (Meng et al., 2023, IEEE TNSRE) | Meng L, Jiang X, Huang J, et al. User Identity Protection in EEG-Based Brain-Computer Interfaces | IEEE Transactions on Neural Systems and Rehabilitation Engineering 31, 3576–3586 | https://doi.org/10.1109/TNSRE.2023.3310883 | Original technical study | PubMed abstract; identity recognition and privacy protection, not general anonymization validation |
| (Sandbrink & Young, 2026, Commun Med) | Sandbrink JD, Young MJ. Advancing data protections for implantable brain-computer interfaces | Communications Medicine 6, 413, 2026-07-27 | https://doi.org/10.1038/s43856-026-01797-y | Review and governance analysis | Publisher abstract, introduction, and retrieved consent text; prospective recommendations |
| (Standing Committee of the National People's Congress, 2021, Personal Information Protection Law) | Standing Committee of the National People's Congress: Personal Information Protection Law of the People's Republic of China | Adopted 2021-08-20, effective 2021-11-01 | https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art\_f374e8245320413181742e6d1baf4366.html | Chinese law | Government public text; personal-information processing, rights, and limits |
| (EU, 2016, GDPR) | European Parliament and Council. Regulation (EU) 2016/679 (General Data Protection Regulation) | 2016-04-27 | https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng | EU regulation | EUR-Lex relevant articles; rights have applicable conditions and exceptions |
| (FDA, 2008, Data Retention Guidance) | FDA. Data Retention When Subjects Withdraw from FDA-Regulated Clinical Trials | Final guidance, October 2008, FDA-2008-D-0576 | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/data-retention-when-subjects-withdraw-fda-regulated-clinical-trials | U.S. regulatory guidance | Official release page; retention of existing research data, not a license for unrestricted reuse |
| (Colorado General Assembly, 2024, HB24-1058) | Colorado General Assembly. HB24-1058 Protect Privacy of Biological Data | Signed 2024-04-17, effective 2024-08-07 | https://leg.colorado.gov/bills/hb24-1058 | U.S. state legal material | Official summary of the enacted bill; latest consolidated code not verified |
| (Subcommittee on AI Ethics of the National Science and Technology Ethics Committee, 2024, Ethical Guidelines for BCI Research) | Subcommittee on AI Ethics of the National Science and Technology Ethics Committee: Ethical Guidelines for Brain-Computer Interface Research | Ministry of Science and Technology, released 2024-02-02, for reference by research institutions and personnel | [Release page](https://www.most.gov.cn/kjbgz/202402/t20240202_189582.html); [Full attachment](https://www.most.gov.cn/kjbgz/202402/P020250729548085721952.pdf) | Specialized ethics guideline | Verified body text and related page images; not product marketing authorization or universal legal-liability judgment |
| (UNESCO, 2025, Neurotechnology Recommendation) | UNESCO. Recommendation on the Ethics of Neurotechnology | 2025-11-11, Samarkand, adopted at the 43rd General Conference | https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology | International ethical policy recommendation | Formal text; for member-state implementation, not directly enforceable domestic law |
| (OECD, 2019, Responsible Innovation) | OECD. Recommendation of the Council on Responsible Innovation in Neurotechnology | 2019-12-11, OECD/LEGAL/0457 | https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0457 | International policy recommendation | Items 7 and 9; data protection and misuse prevention |
