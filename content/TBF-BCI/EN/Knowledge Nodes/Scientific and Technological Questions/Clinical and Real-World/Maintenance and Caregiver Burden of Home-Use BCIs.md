---
publish: true
type: question
title: "What are the maintenance and caregiver burden of home-use BCIs?"
description: "Reviews daily setup, cleaning, calibration, device maintenance, troubleshooting support, and caregiver input for home-use BCIs, combining home-use studies and regulatory guidance to distinguish technical availability, actual use, autonomy, and incremental caregiver burden."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# What are the maintenance and caregiver burden of home-use BCIs?

> **Core question:** When a brain–computer interface (BCI) moves from the laboratory into the home, what daily operation, maintenance, and exception-handling tasks must patients, non-professional caregivers, and professional support staff undertake? How have existing studies quantified these burdens and evaluated their impact on actual use, functional benefit, and continued use?

## Why It Matters

Even a home-use BCI with good decoding performance may fail to be used when the patient needs it because of device setup, care arrangements, or unavailable professional support. Home studies in advanced amyotrophic lateral sclerosis (ALS) have observed interruptions and withdrawal associated with the absence of a caregiving assistant (Wolpaw et al., 2018, Neurology).

On the other hand, a BCI can support communication and autonomous activities that were previously difficult, and may therefore change the nature of caregiving tasks. Long-term cases of implantable assistive communication show that patients can initiate communication requests through the BCI, yet in later disease stages it may also become difficult for caregivers to judge whether a call is intentional (Vansteensel et al., 2024, N Engl J Med).

Therefore, this question cannot be answered solely by device maintenance hours; it is also necessary to examine the functional value gained by the patient, the additional tasks for caregivers, and whether existing caregiving tasks change.

## Scope and Operational Definitions

This node focuses mainly on non-invasive and implantable home-use BCIs for adults with severe motor or communication impairment, including assistive communication, computer operation, and motor assistance. Research prototypes in home settings are not the same as devices approved for routine sale; support provided by a research team also cannot be assumed to remain available in routine service.

This node does not develop full arguments on patient selection, long-term material failure, surgical infection, cybersecurity, or payment models. Therapeutic dose, therapist guidance, and home-training adherence for home rehabilitation BCIs involve different tasks; this round did not obtain sufficient direct research and does not extrapolate assistive communication data to such interventions.

| Term | Operational definition adopted in this node |
| --- | --- |
| Home use | Device operation in a non-clinical setting such as the home; must specify whether on-site or remote research support is present |
| System assistant (SA) | A person who undertakes specific BCI preparation, operation, or maintenance tasks; may be a family member or another caregiver |
| Routine maintenance | Cleaning, component checks, power supply, connection, and other prescribed operations performed to maintain intended device function |
| Technical support | Professional or designated support for operation training, configuration, and software or hardware problems |
| Caregiver burden | Time, physical, attentional, psychological, and resource inputs related to caregiving; this node focuses on the portion added or changed by the BCI |
| Technical availability | The extent to which the device works properly under specified counting conditions |
| Actual opportunity for use | An occasion when the patient, device, necessary assistant, and environmental conditions all permit use |
| Actual use | Frequency, duration, and activities of use documented through logs or other explicit records |
| Independent use | Must specify independence from which persons or supports; does not default to the patient completing all setup and maintenance |

These are evaluation conventions of this node, not unified standard definitions. Specific research usage of SA, home use, and technical availability follows Wolpaw et al. (2018); differing caregiver roles in implantation studies follow Wohns et al. (2024).

## Established Understanding and Main Interpretations

### 1. Home maintenance tasks vary with system architecture

| System architecture | Home tasks supported by existing studies | Evaluation limitations |
| --- | --- | --- |
| Wet-electrode electroencephalography (EEG) BCI | Cap placement, system startup, removal after use, and cleaning | Labor hours for a specific cap do not represent all non-invasive devices |
| Fully implanted assistive communication BCI | Preparation and connection of external antenna, receiver, and user terminal | Absence of a percutaneous interface does not mean no external equipment or no assistance needed |
| Percutaneous wireless intracortical BCI | Maintenance of external wireless transmission components, battery replacement, and coordination with daily care | Wireless recording does not equal fully implanted or long-term autonomous use |
| Implanted motor-assistance BCI | Configuration of external terminal, receiver, and actuator, with calibration when needed | Setup time from a single case cannot represent all motor-assistance systems |

Basis: Wolpaw et al., 2018, Neurology; Vansteensel et al., 2016, N Engl J Med; Simeral et al., 2021, IEEE Trans Biomed Eng; Davis et al., 2022, J Neuroeng Rehabil.

The above tasks must not be treated as product-specific maintenance instructions. Actual requirements for electrode-contact checks, percutaneous interface care, charging, software updates, and component replacement should be verified against the specific device and approved conditions of use. Medical procedures requiring professionals should not be assumed to be transferable to family caregivers by default.

### 2. Caregiver burden is not entirely device operation time

Caregivers may participate in device setup, helping the patient complete research tasks, interpreting communication content, and contacting the clinical team. A scoping review of caregivers in implantable BCI research found that published studies involve multiple roles including technical maintenance, consent processes, and assisting communication (Wohns et al., 2024, Front Hum Neurosci).

Therefore, evaluation needs to record separately:

| Burden dimension | Content to distinguish |
| --- | --- |
| Time | Initial training, setup and wrap-up per use, planned maintenance, exception handling, and waiting for support |
| Physical and operational | Assistance for positioning, wearing, and connecting equipment; distinguished from existing daily care |
| Attention | Continuous monitoring, confirming output, and responding to patient requests |
| Psychological and responsibility | Judgment of anomalous output, responsibility for troubleshooting, and uncertainty when patient needs cannot be confirmed |
| Resources | Consumables, replacement parts, home equipment, and professional support inputs |

The table is a review dimension organized from home studies and FDA recommendations on caregiver-capacity assessment, not a validated BCI caregiver-burden scale. This round did not obtain sufficient direct data to quantify all psychological, economic, and physical burdens (Wolpaw et al., 2018, Neurology; Wohns et al., 2024, Front Hum Neurosci; FDA, 2021, Implanted BCI Guidance).

### 3. Proper device functioning does not mean the patient has an opportunity to use it

Wolpaw et al. separately recorded conditional availability when the device worked properly, days when use was impossible for other reasons, and days the patient actually used it. Technical device problems were relatively few, yet use was still limited by disease, hospitalization, household matters, and absence of an assistant (Wolpaw et al., 2018, Neurology).

Therefore, the counting conditions must be specified when reporting availability. If periods with an absent caregiver are excluded from the denominator, the resulting availability cannot be interpreted as meaning the patient can start the device whenever needed. Absence of researchers also does not equal complete absence of caregiving dependence.

### 4. Direct evidence for reducing calibration and setup tasks is device-dependent

In an implanted electrocorticography (ECoG) motor-assistance BCI study in one person with cervical spinal cord injury, Davis et al. reported short caregiver setup time and no classifier retraining over 14 months of observation (Davis et al., 2022, J Neuroeng Rehabil).

This result supports the feasibility of reducing daily calibration and configuration burden in a specific system, but cannot prove that all implantable BCIs need no recalibration. Directly comparing labor hours with non-invasive assistive communication studies would also confound differences in tasks, residual patient abilities, external devices, and time-measurement conventions.

### 5. Improved autonomy and changed caregiving work can occur simultaneously

Long-term follow-up of a fully implanted ALS communication BCI reported that the patient gained the ability to initiate communication, while in later stages of declining reliability caregivers gradually found it difficult to judge whether calls were intentional (Vansteensel et al., 2024, N Engl J Med).

Therefore, one should evaluate both whether the patient can initiate activities autonomously and whether caregivers must increase monitoring and confirmation work. Improvement in a single functional endpoint does not by itself prove a reduction in total caregiving time or psychological burden.

## Key Studies and Evidence

### 1. Longitudinal home study of a non-invasive BCI: maintenance hours and support needs

Wolpaw et al. (2018) evaluated the Wadsworth EEG BCI for home assistive communication and other applications in patients with advanced ALS, with planned follow-up of up to 18 months. Of 42 individuals who signed consent, 27 received home equipment and training, and 14 became actual home users. Training was attended jointly by the patient and the SA, typically arranged as 2–6 home visits of 1–2 h each.

| Measured metric | Result in the original study |
| --- | --- |
| Cap placement and startup before each use | 13 ± 6 min |
| Removal and cleanup after use | 15 ± 9 min |
| Other related tasks | 4 ± 6 min |
| Mean daily use duration on use days | 1.3 ± 0.6 h |
| Mean proportion of actual use among days when use was possible | 26% ± 8% |

Times and proportions are means and standard deviations as reported in the original text. The first three means sum to about 32 min, representing only the per-session related task time aggregated from reported means; covariance between tasks was not obtained, so a standard deviation for total time cannot be calculated from this, nor can it be interpreted directly as 32 additional minutes of caregiver burden per day.

Support records included 134 requests: 38% training, 29% personal-preference-related configuration, 20% software, and 13% hardware. Twenty-one requests involved problems that temporarily made the device unusable, with median downtime of 3 h, mean 62 h, and range 0.1–288 h. The authors reported 98% technical availability, conditional on both user and device being available.

The 14 home users were observed cumulatively over 3904 days, of which 1664 days were unusable due to hospitalization, acute illness, household matters, travel, or absence of an assistant. Four patients' withdrawal during the study was related to losing their SA; other users may also have reduced use because of limited SA availability.

Most home users and their assistants felt benefit exceeded burden; among the 8 who continued to the end of the study, 7 chose to keep the device. This is a choice among completers, not a satisfaction rate among all participants.

(Wolpaw et al., 2018, Neurology, "Study design", "BCI use", "User QoL and perception of BCI value", "BCI technical support", "Discussion")

Verification scope: relevant passages of the PMC open-access main text. This is an observational evaluation of a specific historical device and research-support system, with no randomized control and no measurement of net change in total home caregiving hours. Withdrawers may differ from continuing users, so completer benefit cannot be extrapolated directly to all patients.

### 2. Fully implanted assistive communication: external equipment setup still required

Vansteensel et al. (2016) reported a patient with locked-in ALS using a fully implanted BCI for assistive communication. Home use required another person's help to set up external components including the antenna, receiver, and tablet. During an observation period after receiving home equipment, the patient used the system for communication on 32 days, with a reported mean daily use of 86 min; in outdoor environments where eye control did not work adequately, the BCI provided an additional communication method.

(Vansteensel et al., 2016, N Engl J Med)

This study shows that full implantation and home autonomous control can coexist, but not that all setup steps were completed independently by the patient. The article does not provide setup and cleanup labor hours comparable in convention to the EEG home study. This round verified relevant passages of the journal's open-access main text and does not generalize individual satisfaction to the performance of all implanted systems.

### 3. Percutaneous wireless BCI: practical impact of home care on communication

Simeral et al. (2021) studied home use of a percutaneous wireless intracortical BCI in two participants with tetraplegia, including a 24-hour recording in one participant. The study and a subsequent scoping review report that some wireless recording interruptions were related to turning in bed, nursing care, caregivers moving near the wireless transmission path, and battery replacement.

(Simeral et al., 2021, IEEE Trans Biomed Eng; Wohns et al., 2024, Front Hum Neurosci)

This indicates that devices should be evaluated in environments where real caregiving activities occur. The 24-hour recording demonstrates feasibility of continuous data acquisition and cannot be interpreted as the patient continuously performing control tasks autonomously for 24 h, still less as proof that no technical staff are needed. This round verified the original study bibliography and public main-text entry, plus the scoping review's specific description of care-related interruptions; all original interruption logs were not independently re-reviewed, and specific interruption minutes are not reported.

### 4. Implanted motor-assistance BCI: setup and calibration burden

Davis et al. (2022) deployed a home modular BCI in one participant with complete C5 cervical spinal cord injury. The system included an implanted ECoG acquisition device, an external receiver, a small computer on a wheelchair, a phone interface, and a robotic glove.

| Evaluation item | Result in the original study |
| --- | --- |
| Mean caregiver setup time | 5.6 ± 0.83 min |
| Classifier observation period | 14 months |
| Classification accuracy during observation | Median 87.5 ± 4.71% as reported in the original abstract |
| Retraining | None during the observation period |

(Davis et al., 2022, J Neuroeng Rehabil, Abstract, Methods)

The study supports the feasibility of no daily calibration or on-site technician setup for a specific system. The additional dispersion figure for accuracy was not clearly labeled as a statistical type in the abstract obtained this round, so the original reporting form is retained rather than calling it a confidence interval or standard deviation. This result comes from a single case, binary motor imagery, and a specific actuator; it does not represent continuous daily movement completion rates and cannot prove a net reduction in caregiver burden.

### 5. Long-term follow-up of an implantable communication BCI: maintenance and changing communication needs

Vansteensel et al. (2024) followed the same participant reported in 2016, describing about seven years of home use. As the disease progressed, the patient relied on the BCI to initiate communication; nearly six years after implantation, control accuracy and usage declined, and caregivers gradually could not reliably confirm the intent of some calls. Nighttime use stopped in October 2022, and use stopped altogether in March 2023.

(Vansteensel et al., 2024, N Engl J Med)

This round verified the journal abstract and relevant main-text passages. The case illustrates that long-term caregiving tasks involve not only keeping hardware working but also changes in communication reliability. The study is not a controlled trial of maintenance strategies and provides no total caregiving time or cost changes attributable to the BCI. The 2016 and 2024 papers concern the same patient at different stages and must not be counted as independent subjects.

### 6. Scoping review of caregiver roles

Wohns et al. (2024) searched PubMed and Web of Science in June 2024, screening 315 unique records and finally including 78 implantable BCI-related studies.

Among them, 34 (43.6%) mentioned caregivers; 12 discussed technical maintenance or caregiving tasks during the research process, representing 35.3% of the 34 studies mentioning caregivers. This proportion is not an individual incidence rate of caregivers undertaking maintenance tasks. Categories also included consent, acknowledgments, and assisting communication, and were not mutually exclusive.

(Wohns et al., 2024, Front Hum Neurosci)

Verification scope: PubMed abstract and relevant discussion in the publisher main text. The review quantifies how literature reports caregivers, not the magnitude of caregiver burden. Studies not mentioning caregivers cannot on that basis be taken as showing no caregiver involvement.

### 7. FDA recommendations on home use and caregiver evaluation

FDA's 2021 implantable BCI guidance, Section III.O(2)(b) (printed pages 30–31), emphasizes studying the device in a real home environment and considering whether an assistant can undertake tasks such as device preparation, observing patient status, and contacting medical personnel when necessary. The guidance also recommends including caregiver safety, time, attention, and physical demands among clinical study metrics, and describing how patients and caregivers are trained and how training effectiveness is evaluated.

(FDA, 2021, Implanted BCI Guidance)

FDA's 2014 home-use medical device design guidance discusses risks from the interaction among non-professional users, devices, and the home environment (FDA, 2014, Home Use Guidance).

This round checked the official main text of the 2021 guidance and the printed page 31 figure; for the 2014 guidance only the official release page was verified, and unverified detailed technical clauses are not cited. Both documents are U.S. regulatory guidance, not unified maintenance standards for all BCIs, and do not specify universally applicable caregiver hours, response times, or training qualification thresholds.

### 8. How should maintenance and caregiver burden of home-use BCIs be evaluated?

The following are evidence-review criteria organized from the studies and guidance above, not a newly established test protocol or a validated scoring scale.

| Evaluation dimension | Information that must be specified |
| --- | --- |
| Conditions of use | Home environment, patient residual abilities, device architecture, and whether professional support is present |
| Task division | Which tasks are undertaken by the patient, family caregivers, paid care staff, and clinical and technical teams, respectively |
| Training | Initial and follow-up training hours, mastery, and support needs after personnel changes |
| Per-session operational burden | Duration of setup, actual use, and wrap-up, including whether waiting or continuous supervision is included |
| Routine maintenance | Frequency and labor hours of cleaning, power supply, consumables, calibration, and other device-prescribed tasks |
| Exception support | Problem categories, number of requests, support mode, recovery time, and whether actual functional interruption occurred |
| Actual use | At-risk observation time, opportunities for use, actual use time, and reasons for non-use |
| Patient and caregiver experience | Functional value, subjective burden, fatigue, attention, and other possible changes |
| Long-term sustainability | Personnel changes, disease changes, withdrawal reasons, device retention, and sustainability of professional support |
| Net burden and resources | New BCI tasks and changes in existing caregiving tasks recorded separately; specify whether actual cost data were obtained |

Basis: Wolpaw et al., 2018, Neurology; Davis et al., 2022, J Neuroeng Rehabil; Wohns et al., 2024, Front Hum Neurosci; FDA, 2021, Implanted BCI Guidance.

If a study aims to argue that a BCI reduces caregiver burden, it should provide caregiving time or experience data with explicit comparison conditions, rather than concluding from shorter setup time, better decoding performance, or patient satisfaction alone. This is a limitation on the scope of evidence interpretation, not a validated effect prediction.

## Current Defensible Answer

1. **Maintenance burden includes initial training, setup and cleanup per use, and long-term maintenance and exception support.** The EEG home study provides direct data on relevant labor hours and support requests, but its values apply only to the original study system (Wolpaw et al., 2018, Neurology).
2. **Independent home use does not necessarily eliminate caregiving dependence.** Fully implanted communication systems may still require external equipment setup; percutaneous wireless intracortical systems may also be affected by daily care activities (Vansteensel et al., 2016, N Engl J Med; Simeral et al., 2021, IEEE Trans Biomed Eng).
3. **Device design can reduce specific operational tasks, but evidence depends on system and patient conditions.** An implanted motor-assistance case demonstrated shorter setup time and no need for daily calibration; this cannot be extrapolated to maintenance requirements of all BCIs (Davis et al., 2022, J Neuroeng Rehabil).
4. **Technical availability, actual opportunity for use, and patient benefit should be evaluated separately.** Insufficient caregiving support and disease changes can limit use even while the device functions properly (Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med).
5. **Caregivers are themselves an important object of home clinical evaluation.** Existing reviews and regulatory guidance support including their actual tasks, capacities, safety, training, and attentional demands in research, but the material in this round is insufficient to determine the general net effect of BCIs on total caregiver burden (Wohns et al., 2024, Front Hum Neurosci; FDA, 2021, Implanted BCI Guidance).

## Evidence Quality and Inference Boundaries

- The Wolpaw et al. longitudinal study is the most direct quantitative home-maintenance material in this node, but its subjects, device era, and professional support environment are limited, with withdrawal and completer-selection bias.
- Both Vansteensel papers concern the same case, and the Davis study is also a single case; repeated measurements or numbers of follow-up papers must not be treated as independent patient sample sizes.
- Simeral's wireless home study is not a long-term fully independent use trial. All original communication logs were not checked in this round.
- The Wohns scoping review searched through June 2024; the proportion of literature mentioning caregivers cannot be used to estimate real caregiver burden or the current total state of research.
- FDA guidance provides normative evaluation recommendations and does not directly prove that a given maintenance approach reduces caregiver hours or improves clinical outcomes.
- Direct evidence in this round is concentrated in ALS assistive communication and severe spinal cord injury populations and cannot be extrapolated directly to home stroke rehabilitation, children, or consumer-grade BCIs.
- This round was not a systematic review; search verification date was 2026-12-08. Adequate long-term cost, unpaid caregiving hours, psychological burden, and technical support data in routine medical service environments were not obtained; this is not a claim that no such research exists.

## Unresolved Questions

The following are questions that the material in this round cannot adequately answer; they do not represent confirmed research gaps in the field:

- What is the net effect of home-use BCIs on total caregiving time, psychological burden, and patient autonomy compared with the patient's existing assistive technologies?
- How can maintenance tasks across different systems be reported using consistent time, event, and support-level conventions?
- How is long-term use affected when caregivers change, the home environment changes, or the research team stops providing ongoing support?
- Which device simplifications or support approaches can reduce caregiver burden while preserving function and safety, and can be independently validated?
- How should home training, therapist guidance, and maintenance burden be evaluated for different home rehabilitation BCIs?

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR, Bedlack RS, Reda DJ, et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | Neurology 91(3), e258–e267 | [DOI](https://doi.org/10.1212/WNL.0000000000005812); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/) | Original longitudinal home study | Relevant main-text methods, use, and technical support results; maintenance hours, use opportunities, withdrawal, and subjective burden |
| (Vansteensel et al., 2016, N Engl J Med) | Vansteensel MJ, et al. Fully Implanted Brain–Computer Interface in a Locked-In Patient with ALS | New England Journal of Medicine, 2016 | https://doi.org/10.1056/NEJMoa1608085 | Original case study | Publisher main-text home-use passages; external equipment assistance and actual communication |
| (Simeral et al., 2021, IEEE Trans Biomed Eng) | Simeral JD, Hosman T, Saab J, et al. Home Use of a Percutaneous Wireless Intracortical Brain-Computer Interface by Individuals With Tetraplegia | IEEE Transactions on Biomedical Engineering 68(7), 2313–2325 | [DOI](https://doi.org/10.1109/TBME.2021.3069119); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218873/) | Original human study | PubMed bibliography, main-text entry, and Wohns review account; wireless home recording and care interruptions, not long-term independent-use validation |
| (Davis et al., 2022, J Neuroeng Rehabil) | Davis KC, Meschede-Krasa B, Cajigas I, et al. Design-development of an at-home modular brain-computer interface (BCI) platform in a case study of cervical spinal cord injury | Journal of NeuroEngineering and Rehabilitation 19, 53 | https://doi.org/10.1186/s12984-022-01026-2 | Original system case study | Abstract and main-text methods; setup time, calibration, and classification performance, single case |
| (Vansteensel et al., 2024, N Engl J Med) | Vansteensel MJ, Leinders S, Branco MP, et al. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis | New England Journal of Medicine 391, 619–626 | https://doi.org/10.1056/NEJMoa2314598 | Long-term case report | Publisher abstract and relevant main-text passages; long-term communication and caregiving need changes in the same patient |
| (Wohns et al., 2024, Front Hum Neurosci) | Wohns N, Dorfman N, Klein E. Caregivers in implantable brain-computer interface research: a scoping review | Frontiers in Human Neuroscience 18, 1490066 | https://doi.org/10.3389/fnhum.2024.1490066 | Scoping review | PubMed abstract and publisher discussion; caregiver roles and literature reporting proportions, not burden effect sizes |
| (FDA, 2021, Implanted BCI Guidance) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, 2021-05-20, FDA-2014-N-1130 | https://www.hhs.gov/guidance/sites/default/files/hhs-guidance-documents/FDA/Brain-Computer-Interface-Guidance.pdf | Regulatory guidance | III.O(2)(b), printed pages 30–31, page 31 original page figure checked; home evaluation and caregiver training recommendations |
| (FDA, 2014, Home Use Guidance) | FDA. Design Considerations for Devices Intended for Home Use | Final guidance, November 2014, FDA-2012-D-1161 | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/design-considerations-devices-intended-home-use | Regulatory guidance | Official release page; home device, environment, and non-professional user risks, PDF full text not verified |
