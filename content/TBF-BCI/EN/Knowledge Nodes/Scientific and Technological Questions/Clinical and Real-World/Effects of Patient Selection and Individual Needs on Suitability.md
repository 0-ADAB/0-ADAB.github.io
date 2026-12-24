---
publish: true
type: question
title: "How do patient selection and individual needs affect suitability?"
description: "Reviews how clinical BCI patient selection, individual functional needs, residual abilities, risk preferences, disease progression, and caregiving environment affect suitability, distinguishing evidence boundaries among study eligibility, technical operability, clinical benefit, and long-term actual use."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How do patient selection and individual needs affect suitability?

> **Core question:** For patients needing functional substitution, assistive communication, or functional rehabilitation, how do disease and functional status, individual goals, residual abilities, risk preferences, and actual living conditions affect the suitability of a brain–computer interface (BCI)? What bases for patient selection and needs assessment are supported by existing research, and to what extent can they predict clinical benefit?

## Why It Matters

Being able to generate decodable neural signals does not mean a patient needs the corresponding device, nor that the device can improve daily life. Patients may have different requirements for functionality, operational reliability, setup time, and invasiveness; even with a similar diagnosis, actual needs may differ (Brannigan et al., 2024, J Neural Eng).

In clinical use, disease progression, existing assistive technologies, and caregiving resources can also alter the relative value of a BCI. Home-use studies in amyotrophic lateral sclerosis (ALS) found that some patients who could operate a BCI still withdrew because of health changes, use burden, or preference for other devices (Wolpaw et al., 2018, Neurology).

Therefore, patient selection cannot be based solely on neural signal quality or laboratory operating ability; it must also combine specific functional goals, risks, alternative technologies, and long-term use conditions.

## Scope and Operational Definitions

This node discusses invasive and non-invasive BCIs targeting clinical functional impairment, focusing on adults with severe motor impairment, including ALS, spinal cord injury (SCI), and others who may need assistive communication or motor function support. Direct evidence comes mainly from patient-preference surveys in ALS and SCI, assistive-communication feature-matching frameworks, and ALS home-use studies.

Rehabilitation BCIs and functional-substitution BCIs have different goals. This node discusses only their patient-selection principles, not a full evaluation of stroke rehabilitation efficacy, specific training doses, surgical risk management, device reliability, or payment policy.

| Term | Operational definition adopted in this node |
| --- | --- |
| Patient selection | The process of judging whether a BCI is worth further evaluation based on intended use, functional status, medical risks, and use conditions |
| Individual needs | The specific activity difficulties, participation limitations, and life goals the patient wishes to address, plus requirements for mode of operation |
| Feature matching | Evaluating the correspondence between a user's abilities and needs and the required capabilities, functional features, and support conditions of an assistive technology |
| Technical operability | Achieving intended control under specified device, task, and support conditions |
| Clinical suitability | The degree of fit among a specific patient, device, use, and environment; not a single measurable universal attribute |
| Patient preference | Relative importance attached to functionality, invasiveness, risk, use burden, and other device features |
| Actual use | Device use that genuinely occurs in a specified living environment and observation period, not merely willingness to use |

The above definitions are conventions used to organize evidence in this node; feature matching follows the assistive-communication framework of Pitt and Brumberg, while patient preference and actual use follow surveys and home studies respectively (Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Brannigan et al., 2024, J Neural Eng; Wolpaw et al., 2018, Neurology).

Four evaluation levels must be distinguished: whether the person meets a given study protocol's enrollment criteria, whether they can operate a given device, whether they obtain functional improvement they value, and whether they can sustain use in a real environment. These levels cannot substitute for one another and do not constitute a validated unified patient-screening scale.

## Established Understanding and Main Interpretations

### 1. Diagnosis provides context; functional needs determine the focus of evaluation

A systematic review of patient preferences found that people with ALS generally place greater value on communication functions, while people with SCI place greater value on limb control and sphincter-related functions; preferences also vary with severity of impairment (Brannigan et al., 2024, J Neural Eng).

| Clinical context | Matching questions that must be specified |
| --- | --- |
| Progressive diseases such as ALS | Current communication ability, residual motor capacity, disease progression, and likely future changes in assistive technology needs |
| Severe motor impairment such as SCI | Injury level, functional independence, activities the person hopes to improve, and whether existing assistive technologies meet needs |
| Brain injury such as stroke | Type of functional deficit, sensory and cognitive capacities, and rehabilitation or substitution goals; this round has insufficient stroke-specific studies to formulate screening rules |
| Amputation | Expected motor or sensory function, residual capacity, and existing prosthetic options; this round has only FDA guidance scope and no verified comparative studies |

Basis: Brannigan et al., 2024, J Neural Eng; Pitt & Brumberg, 2018, Am J Speech Lang Pathol; FDA, 2021, Implanted BCI Guidance.

The questions in the table are a synthesis for examining matching conditions and do not mean a specific diagnosis automatically corresponds to a particular BCI. For functional rehabilitation, functional change after training should be evaluated; for functional substitution, the activities supported by the device should be evaluated. The two goals cannot be replaced by a single decoding metric.

### 2. Residual abilities affect both BCI operation and the value of alternatives

The feature-matching framework for [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Clinical and Rehabilitation Foundations/Augmentative and Alternative Communication (AAC)|Augmentative and Alternative Communication (AAC)]] proposed by Pitt and Brumberg covers sensory, medical, motor, motor-imagery, cognitive, and literacy abilities. Its main value is clarifying the different demands different devices place on users, rather than assigning devices according to severity of disability (Pitt & Brumberg, 2018, Am J Speech Lang Pathol).

| Ability or condition | Impact on matching evaluation |
| --- | --- |
| Vision, hearing | Determines whether relevant stimuli and feedback can be perceived; visual and auditory paradigms cannot be assumed equivalent |
| Eye and other residual movements | Affects operation of some visual interfaces and relates to availability of existing technologies such as eye tracking and switches |
| Motor imagery | Relevant to paradigms relying on such brain activity; cannot be treated as a uniform requirement for all BCIs |
| Attention, memory, and learning | Affects task comprehension, sustained attention, and training processes; must be considered together with the specific task |
| Literacy and language ability | Affects spelling and language-interface matching; text-operation performance cannot summarize all communication capacity |
| Medical status | Requires professional evaluation together with epilepsy history, medications, and device-specific risks |

(Pitt & Brumberg, 2018, Am J Speech Lang Pathol)

This framework was constructed from existing research and interdisciplinary team interpretation; its examples are hypothetical cases, and it is not a prospectively validated clinical decision tool. Absence of any ability listed in the table must not be used as an absolute exclusion criterion for all BCIs.

In particular, limited voluntary movement must be distinguished from limited cognitive or language capacity. Lack of speech or limb output alone does not prove that a patient cannot understand tasks or express preferences; evaluation should consider available communication methods. This is a clinical-evaluation implication of the feature-matching principle, not a judgment about any individual patient's cognitive status.

### 3. Patient preferences affect risk acceptance and actual use

Early surveys in ALS showed that patients care not only about control performance but also about setup processes, unintended operations, and device invasiveness. Willingness to accept invasive surgery, actual acceptance of surgery, and medical suitability are distinct variables (Huggins et al., 2011, Amyotroph Lateral Scler).

For people with severe functional impairment, higher expected functional benefit may influence risk acceptance; however, FDA emphasizes that needs and risk tolerance differ across disease populations, and risk–benefit evaluation should be conducted for the specific device and target population (FDA, 2021, Implanted BCI Guidance, III.O(2)(a)).

Mean preferences in a survey cannot directly set the surgical risk, minimum accuracy, or training duration that an individual must accept.

### 4. Disease progression and environmental change make suitability time-dependent

Long-term ALS home-use studies show that disease progression can impede device learning, operation, and continued participation, and can gradually render previously effective technologies such as eye control unusable. Implantable BCI cases also show that as disease advances further, a BCI that once had practical value may itself lose reliable control (Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med).

Therefore, suitability determined at initial evaluation should not be regarded as permanently fixed. Changes in disease status, technical performance, and patient goals should be distinguished; the material in this round is insufficient to set a unified re-evaluation interval.

### 5. Home environment and caregiving support are part of actual suitability

In the Wolpaw et al. home study, users and system assistants were trained together; some participants withdrew because of changes in caregiving support, while others stopped BCI use because other communication technologies were more suitable (Wolpaw et al., 2018, Neurology).

FDA's implantable BCI guidance also emphasizes evaluating the device under real home conditions and attending to the time, attention, and physical ability required of caregivers, as well as training effectiveness (FDA, 2021, Implanted BCI Guidance, III.O(2)(b)).

Independent use must specify whether the person still relies on others for wearing, startup, charging, or maintenance. Being able to operate without researchers present does not necessarily mean no caregiving assistance is needed.

## Key Studies and Evidence

### 1. Systematic review of cross-disease patient preferences

Brannigan et al. (2024) searched MEDLINE, Embase, and CINAHL through April 18, 2023, with two reviewers independently screening and extracting patient-preference data. A total of 28 studies covering 1701 patients were included.

Main findings:

- ALS and SCI were the most frequent study populations, covered by 15 and 13 studies, respectively.
- In the four studies requiring patients to rank device performance characteristics, accuracy ranked first in all of them.
- Patients' functional priorities varied with etiology and severity of impairment.
- The authors noted that speed and accuracy of some recent devices have exceeded expectations in earlier surveys, but training and setup burdens may still limit acceptability.

(Brannigan et al., 2024, J Neural Eng)

This round verified the publisher abstract and institutional bibliography records, without re-reviewing all included studies, bias assessments, or specific device comparisons. The review synthesizes patient preferences, not randomized comparisons of whether different selection strategies improve clinical outcomes. The search cutoff also precedes formal publication, so it should not be treated as all patient-preference evidence to date.

### 2. Survey of ALS patient needs

| Study | Population and design | Results and interpretation |
| --- | --- | --- |
| Huggins et al. (2011) | 61 ALS patients, single-center telephone survey | 90% command-recognition accuracy would meet the expectations of 84% of respondents; a rate of 15–19 letters/min would meet the expectations of 72%. Indicates that both reliability and communication speed are valued |

(Huggins et al., 2011, Amyotroph Lateral Scler)

This was an opinion survey; expressed interest or acceptance of a hypothetical performance level cannot be interpreted as actual adoption. The survey was conducted early, and device technology and patient options may have changed. This round verified the abstract and does not infer causal differences between diseases from it.

### 3. Screening and withdrawal in non-invasive ALS BCI home use

Wolpaw et al. (2018) evaluated the reliability and utility of the EEG-based Wadsworth BCI in home environments of patients with advanced ALS, with planned observation of up to 18 months.

| Stage | Number of participants |
| --- | ---: |
| Signed consent | 42 |
| Met enrollment criteria | 39 |
| Underwent BCI operation assessment | 37 |
| Passed operation assessment and enrolled | 28 |
| Device placed in the home | 27 |
| Completed training and became home users | 14 |
| Completed the study | 8 |
| Retained the device after study end | 7 |

(Wolpaw et al., 2018, Neurology, Figure 2 and Results)

Actual use duration among the 14 home users was 2–17 months. The study found technical problems were relatively uncommon, but disease progression, use burden, assistant changes, and preference for existing eye-control technology were all associated with withdrawal. Independent use in the study meant no researchers present, while still possibly relying on a system assistant.

The study supports including actual use conditions in patient selection; 14/42 describes the entire process from recruitment to home use, while 14/28 describes further conversion after passing the operation assessment, with different denominators. Neither ratio should be interpreted as the probability that all ALS patients are suitable for a BCI. The study did not randomly compare other assistive technologies, nor could it determine independent causal effects of each withdrawal factor.

### 4. Long-term changes in needs with an implantable ALS BCI

Vansteensel et al. (2024) reported approximately seven years of home use of an implantable communication BCI in one patient with advanced ALS. Initially it was used mainly outdoors where eye-control devices did not work adequately; as eye-movement control deteriorated, the patient gradually increased indoor use. For more than three years thereafter, the BCI became the only communication technology used and the means of actively calling caregivers.

About six years after implantation, use declined due to reduced control reliability and finally stopped 7.5 years after implantation. No clear technical failure was identified, while reduced neural signal amplitude and progressive atrophy on imaging were observed. The authors considered disease-related neurodegenerative changes a possible contributor to functional loss while retaining other explanations (Vansteensel et al., 2024, N Engl J Med).

This case provides direct evidence that needs and relative benefit change over time, and also shows that initial effectiveness does not guarantee long-term effectiveness. A single case cannot establish a universal optimal implantation time or device service life for ALS patients. This article is a long-term follow-up of a previously reported case and must not be counted as an independent patient alongside its initial report.

### 5. Professional framework for assistive communication feature matching

Pitt and Brumberg (2018) proposed a person-centered feature-matching procedure for AAC based on BCI literature and interdisciplinary team experience. Its considerations extend beyond neural signals to include sensory, motor, cognitive, medical, and literacy conditions.

The study discussed device selection through hypothetical cases, and the authors explicitly stated that further research is needed on how different individual factors affect various BCIs (Pitt & Brumberg, 2018, Am J Speech Lang Pathol).

This source supports a structured assessment approach but provides no cross-device predictive score, diagnostic sensitivity or specificity, and no proof that using the framework yields better clinical outcomes than routine assessment.

### 6. Patient-selection basis in FDA's implantable BCI guidance

FDA issued non-clinical testing and clinical study guidance for implantable BCIs in patients with paralysis or amputation on May 20, 2021. Relevant sections are listed below.

| Original location | Main recommendation |
| --- | --- |
| III.O(2)(a), printed page 30 | Define the study population according to the needs and risk acceptance of the target disease population |
| III.O(2)(b), printed pages 30–31 | Evaluate use in an actual home environment, including caregiving support and training effectiveness |
| III.O(2)(c)(ii–iii), printed pages 31–32 | Specify study design, success criteria, basis for pooled analysis across disease populations, and follow-up duration |
| III.O(2)(c)(iv), printed pages 32–34 | State inclusion and exclusion criteria, including diagnosis, injury severity, pre-surgical function, existing treatments, informed consent, and follow-up conditions |
| III.O(2)(c)(v), printed page 34 | Describe demographic and disease characteristics that may influence study results |
| III.O(2)(c)(vii), printed pages 34–35 | Specify safety and effectiveness endpoints and consider validation of effectiveness metrics in the target population |

(FDA, 2021, Implanted BCI Guidance)

The guidance lists clinical-study exclusion factors to consider, including surgical contraindications, certain neuropsychiatric states, comorbid conditions, infection, and other implanted devices, and allows investigators to provide clinical justification for different inclusion and exclusion conditions.

Study enrollment criteria must be distinguished from clinical indications: early implantation studies may restrict populations for risk control, follow-up, or result interpretation, and such conditions are not permanent contraindications for all BCIs. For example, the guidance raises the question of enrolling individuals dependent on respiratory support or unable to communicate by conventional means; it does not follow that these patients are forever unsuitable for other BCIs.

This round verified the relevant main text of the official FDA document and the printed page 33 original page figure. The document is non-binding U.S. regulatory advice and does not represent approval of a specific product or its actual indications.

### 7. How should evidence on individual suitability be examined?

The following table is organized from the frameworks, surveys, home-use studies, and regulatory guidance above; it is a criterion for reading and examining evidence, not a validated clinical screening algorithm or a new scoring scale.

| Evaluation dimension | Information that must be specified |
| --- | --- |
| Patient goals | Communication, activity, participation, or rehabilitation goals valued by the patient; distinguish the patient's own wishes from caregiver opinions |
| Clinical baseline | Diagnosis, disease duration, functional impairment, residual abilities, medical risks, and expected changes |
| Existing options | Existing assistive technologies, treatments, and their shortcomings; whether the same goals can be achieved with lower burden |
| Device matching | Required sensory, motor-imagery, cognitive, language, and operational abilities, plus the specific device version |
| Technical operability | Success rate, unintended operations, failures, and measurement conditions under specified training and support |
| Functional benefit | Whether activities genuinely valued by the patient improve, rather than reporting classification accuracy alone |
| Use burden | Setup, training, maintenance, fatigue, and dependence on caregiving support |
| Risk and preference | Medical risks, invasiveness, patient understanding of uncertainty, and informed choice |
| Sustained use | Use frequency, withdrawal reasons, disease changes, and changes in alternatives; retain observation denominators |

Basis: Pitt & Brumberg, 2018, Am J Speech Lang Pathol; Brannigan et al., 2024, J Neural Eng; Wolpaw et al., 2018, Neurology; Vansteensel et al., 2024, N Engl J Med; FDA, 2021, Implanted BCI Guidance.

Evaluation should retain the specific device use and comparison conditions. If a patient already communicates reliably through eye control, the incremental benefit of a BCI must be compared with the existing option; if the existing option gradually becomes unusable, the relative value of the same BCI may change. These comparison principles are not proof that any one technology is generally superior to another.

## Current Defensible Answer

1. **Disease diagnosis alone is not a sufficient basis for patient selection.** Patient needs and preferences vary with etiology, severity, and individual goals; the function the patient hopes to improve should be identified first, then judged against what the device offers (Brannigan et al., 2024, J Neural Eng).
2. **Residual abilities must be matched to a specific paradigm.** Sensory, motor, motor-imagery, cognitive, and literacy abilities can affect operation, but different paradigms impose different requirements; no single ability can serve as a screening threshold for all BCIs (Pitt & Brumberg, 2018, Am J Speech Lang Pathol).
3. **Actual benefit must be evaluated together with alternatives and use burden.** Home studies show that patients who can operate a BCI may still stop using it because of disease changes, setup burden, or preference for other devices (Wolpaw et al., 2018, Neurology).
4. **Suitability can change over the course of disease.** A long-term ALS case shows that a BCI can gain higher use value after existing communication methods fail, and can also lose reliability with further disease progression (Vansteensel et al., 2024, N Engl J Med).
5. **Patient selection should include risk, informed choice, and actual support conditions.** FDA recommends defining clinical study conditions by target population and evaluating the home environment and caregiver support; study enrollment eligibility cannot be equated directly with general clinical indications (FDA, 2021, Implanted BCI Guidance).

The evidence in this round is insufficient to establish a unified suitability score, optimal implantation time, or patient-selection threshold across diseases and devices.

## Evidence Quality and Inference Boundaries

- The 2024 systematic review's search ended in April 2023; this round verified only the abstract and institutional bibliography records, without re-reviewing all included studies and bias analyses.
- The ALS surveys are subjective preference data under specific period, sample, and questionnaire conditions; they do not represent real-world adoption rates and cannot set universal passing criteria for modern devices.
- The assistive-communication feature-matching framework includes professional interpretation and hypothetical cases and is not yet a sufficiently validated clinical prediction model.
- The non-invasive home study had a high withdrawal proportion. Completers' experiences do not represent all assessed individuals; withdrawal may be jointly related to disease progression and other factors.
- The implantable long-term study is a single case, and alternative explanations remain for the mechanism linking disease progression and signal decline.
- The scope of FDA's 2021 guidance is specific implantable BCI clinical studies, not a unified clinical standard for all non-invasive BCIs or all regions. Relevant clauses were verified on 2026-12-08.
- Direct material in this round mainly covers severe motor impairment and assistive communication; dedicated patient-selection evidence for stroke rehabilitation, children, amputation, and other clinical populations has not been adequately verified, and the above conclusions are not extrapolated directly.
- This round was not a systematic review; absence of a category of research cannot be used to claim no corresponding evidence exists. This node also does not constitute a medical-indication judgment for any individual patient.

## Unresolved Questions

The following are questions that the evidence in this round cannot adequately answer; they do not represent confirmed research gaps in the field:

- Which pre-surgical or pre-training indicators independently predict long-term functional benefit of a specific BCI, beyond initial operating performance?
- How do incremental benefit and use burden compare between BCI use and existing assistive technologies for patients with different degrees of impairment?
- For progressive diseases, how should changes in suitability and needs for re-matching be evaluated, and which re-evaluation time points have empirical support?
- How can representational bias caused by communication barriers or insufficient caregiving resources be reduced in clinical studies while preserving necessary risk controls?
- For rehabilitation BCIs, which clinical phenotypes have reliable interactions with treatment response? Further verification is needed for specific diseases, interventions, and control conditions.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Brannigan et al., 2024, J Neural Eng) | Brannigan JFM, Liyanage K, Horsfall HL, Bashford L, Muirhead W, Fry A. Brain-computer interfaces patient preferences: a systematic review | Journal of Neural Engineering 21(6), 061005 | https://doi.org/10.1088/1741-2552/ad94a6 | Systematic review | Publisher abstract and institutional bibliography; patient preferences and disease differences, not validation of clinical selection strategies |
| (Huggins et al., 2011, Amyotroph Lateral Scler) | Huggins JE, Wren PA, Gruis KL. What would brain-computer interface users want? Opinions and priorities of potential users with amyotrophic lateral sclerosis | Amyotrophic Lateral Sclerosis 12(5), 318–324 | https://doi.org/10.3109/17482968.2011.572978 | Original survey | Publisher and PubMed abstracts; preferences of 61 ALS patients |
| (Pitt & Brumberg, 2018, Am J Speech Lang Pathol) | Pitt KM, Brumberg JS. Guidelines for Feature Matching Assessment of Brain–Computer Interfaces for Augmentative and Alternative Communication | American Journal of Speech-Language Pathology 27(3), 950–964 | https://doi.org/10.1044/2018\_AJSLP-17-0135 | Clinical feature-matching framework | Publisher abstract and relevant PMC main-text passages; hypothetical cases, not predictive-model validation |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR, Bedlack RS, Reda DJ, et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | Neurology 91(3), e258–e267 | https://doi.org/10.1212/WNL.0000000000005812 | Original home-use study | Abstract, Results, and Discussion of the [open-access main text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/); screening, withdrawal, and actual use |
| (Vansteensel et al., 2024, N Engl J Med) | Vansteensel MJ, Leinders S, Branco MP, et al. Longevity of a Brain–Computer Interface for Amyotrophic Lateral Sclerosis | New England Journal of Medicine 391, 619–626 | https://doi.org/10.1056/NEJMoa2314598 | Original long-term case report | Publisher main text Results and Discussion, and PubMed abstract; changes in needs and function over disease course, single case |
| (FDA, 2021, Implanted BCI Guidance) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, 2021-05-20, FDA-2014-N-1130 | https://www.fda.gov/media/120362/download | Regulatory guidance | III.O(2), printed pages 30–35, page 33 original page figure checked; clinical study design recommendations, not general clinical indications |
