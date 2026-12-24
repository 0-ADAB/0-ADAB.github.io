---
publish: true
type: question
title: "How Should Implantation Infection and Surgery-Related Risks Be Evaluated?"
description: "Organizes infection, perioperative complications, long-term indwelling, and explantation risks of implantable brain–computer interfaces, combining human feasibility studies, evidence from adjacent neural implant devices, and regulatory guidance to explain risk evaluation metrics and inference boundaries."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How Should Implantation Infection and Surgery-Related Risks Be Evaluated?

> **Core question:** For users receiving an implantable brain–computer interface (BCI), how can infection and surgery-related risks arising during implantation, long-term indwelling, maintenance, and explanation be identified based on existing clinical studies and technical specifications, and how can the effectiveness of risk-control measures and residual risk be evaluated?

## Why It Matters?

Risks of implantable BCI arise not only from the operation of electronic components and the neural interface, but also from the implantation procedure, wound healing, and long-term indwelling. Complications such as infection, hemorrhage, and seizures may require additional medical intervention, may affect existing function, or may lead to device removal. The FDA implantable BCI guidance therefore includes infection and clinically relevant hazards in device risk management and requires clinical studies to evaluate adverse events related to surgery, the implanted device, and auxiliary actuation equipment (FDA, 2021, Implanted BCI Guidance).

For people with severe motor impairment, the natural progression of the primary disease and pre-existing medical risks must also be considered. An adverse event occurring during a study is not necessarily caused by the BCI; conversely, successful implantation and effective decoding do not mean that long-term infection or surgery-related risks have been excluded (Rubin et al., 2023, Neurology).

## Scope of the Question and Operational Definitions

This node focuses on adult long-term implantable BCI, covering craniotomy for intracortical or surface cortical electrodes, endovascular implantation, and both percutaneous-connected and fully implanted configurations. Direct human evidence comes mainly from the BrainGate and SWITCH feasibility studies; data on deep brain stimulation (DBS) serve to illustrate risks and evaluation methods for adjacent neural implant devices, not to directly estimate BCI incidence rates.

This node does not provide surgical procedures, individual perioperative medication prescriptions, infection treatment regimens, or product compliance certification. Chronic material degradation, electrochemical stimulation injury, and wireless power heating belong to separate adjacent questions.

| Term or metric | Meaning and evaluation convention |
| --- | --- |
| Surgical site infection (SSI) | Infection associated with the surgical site that meets a specified surveillance or clinical case definition; the adopted definition and observation period must be stated |
| Superficial and deep infection | Distinguished by tissue layer involved and corresponding case definitions; cannot be judged from skin redness alone |
| Device-associated infection | Infection with a clinical association to the implanted device or related structure; may occur at a later time after initial surgery |
| Adverse event (AE) | An unfavorable medical event occurring during a study, without requiring proven device causality |
| Serious adverse event (SAE) | Severity evaluated according to study and regulatory definitions, such as death, life-threatening events, hospitalization, or permanent functional impairment; not the same concept as symptom intensity |
| Attribution | Assessment, based on clinical data, of the association between an event and surgery, device, primary disease, or other causes, allowing uncertainty |
| Participant implant-days | Sum of actual implant observation time across participants |
| Array implant-days | Indwelling duration accumulated separately per array; when one participant has multiple arrays, the same day may be counted more than once |

The definitions above are operational conventions of this node, drawing on FDA clinical study recommendations, BrainGate and SWITCH study endpoints, and the CDC surgical site infection surveillance framework. Actual studies must use their applicable formal definitions (FDA, 2021, Implanted BCI Guidance; Rubin et al., 2023, Neurology; Mitchell et al., 2023, JAMA Neurol; CDC, 2026, NHSN SSI).

## Established Understanding and Main Explanations

### 1. Infection Risk Is Not Limited to Initial Surgery

Implant-associated infection can involve the incision, subcutaneous device pocket, connection site, or deeper tissue. Percutaneously connected systems also pose long-term maintenance issues at the skin interface. The BrainGate study actually observed local skin infection, while DBS infection cohorts recorded both superficial and deep infections; the two correspond to different devices and clinical settings (Rubin et al., 2023, Neurology; Tabaja et al., 2023, Open Forum Infect Dis).

| Stage | Factors to include in risk evaluation |
| --- | --- |
| Pre-implantation | Active infection, skin and wound status, underlying disease, surgical fitness |
| Initial implantation | Sterility of device and surgical instruments, incision and implantation-site-related risks |
| Postoperative recovery | Wound healing, local infection, deep infection, and related clinical manifestations |
| Long-term indwelling | Percutaneous interface care, subcutaneous device site, late-onset infection, and follow-up accessibility |
| Repair, replacement, and explantation | Infection and surgical injury risks from repeat procedures |

This table is summarized from FDA risk management, sterilization, and clinical study recommendations and the event types observed in human studies; it does not mean that the relative contributions of these factors have been quantified (FDA, 2021, Implanted BCI Guidance; Rubin et al., 2023, Neurology; Tabaja et al., 2023, Open Forum Infect Dis).

A fully implanted configuration has no long-term open percutaneous connection interface, but still has an incision and an internal implantation site. Existing data do not support ranking the overall infection risk of different BCI solely by the presence or absence of a percutaneous interface.

### 2. Surgical Risk Depends on Implantation Route and Population

| Risk category | Evaluation focus |
| --- | --- |
| Hemorrhage and hematoma | Location, imaging findings, presence of clinical symptoms, need for intervention, and residual functional impairment |
| Neurological complications | New-onset seizures, neurological changes, and recovery; compared with preoperative status |
| Vascular complications | Thrombosis, vessel occlusion, migration, and related clinical outcomes for endovascular devices |
| Perioperative systemic complications | [[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Anesthesia\|Anesthesia]] and cardiorespiratory events, changes in underlying disease, and postoperative recovery |
| Reoperation risk | Reasons for repair, removal, or replacement, procedure-related complications, and follow-up outcomes |

BrainGate reported postoperative seizures; SWITCH listed vascular occlusion and device migration as independent safety endpoints. Risk evaluation for the two cannot rely solely on a single overall surgical complication proportion (Rubin et al., 2023, Neurology; Mitchell et al., 2023, JAMA Neurol).

### 3. Infection Must Be Distinguished from Non-infectious Inflammation

Erythema, irritation, and other skin changes at an incision or percutaneous interface are not sufficient evidence of infection. In the BrainGate study, some local reactions were related to care practices; the authors reported resolution after re-instruction in care. Infection events and skin irritation events should be recorded separately, and all local skin abnormalities should not be pooled into a single infection rate (Rubin et al., 2023, Neurology).

Similarly, a chronic foreign-body reaction in neural tissue does not necessarily represent microbial infection. Suspected infection should be judged by qualified clinical personnel combining symptoms, examinations, microbiology, and necessary imaging. This node does not establish diagnostic rules based on a single test result.

### 4. Infection Prevention and Clinical Risk Control Belong to Different Validation Levels

Product sterilization and sterile-barrier validation reduce the risk of contamination introduced by the device; perioperative infection prophylaxis, wound care, and long-term monitoring involve the actual medical process. Both are important, but passing sterilization validation does not mean a zero clinical infection rate (FDA, 2021, Implanted BCI Guidance; Berríos-Torres et al., 2017, JAMA Surg; WHO, 2018, SSI Guidelines).

## Key Studies and Evidence

### 1. BrainGate: Direct Human Evidence for Percutaneously Connected Intracortical BCI

Rubin et al. reported a multicenter, prospective, open-label, non-randomized feasibility study (NCT00912041). From 2004 to 2021, 14 adults received implantation, with primary diseases including spinal cord injury, amyotrophic lateral sclerosis, and brainstem stroke. One or two motor cortex microelectrode arrays with a percutaneous connection structure were used.

| Metric | Original study result |
| --- | --- |
| Implant observation time | Mean 872 days; 12,203 total participant implant-days |
| Cumulative array observation time | 17,927 array implant-days |
| All adverse events | 342 |
| Adverse events classified by the study as device-related | 68, of which 6 were serious adverse events |
| Skin changes at or near incision or interface | 35, part of the 68 related events |
| Local skin infection | 1 participant, requiring no further treatment after oral antimicrobials |
| Intracranial or deep device-related infection | None observed |
| Device removal required due to safety event | None observed |

The original study also reported postoperative seizures in two participants and new-onset refractory status epilepticus after long-term implantation in one participant, whose cause was undetermined. The primary safety endpoint focused on related serious events causing device removal, death, or increased permanent disability within one year after implantation; 12 of 14 participants completed evaluation at that time point, and the other 2 died from progression of the primary disease.

(Rubin et al., 2023, Neurology, Methods, Results, Discussion)

The study provides Level IV evidence under the authors' evidence classification. These results support a preliminary safety judgment for the specific study system and care conditions, but cannot prove that percutaneous BCI has no infection or neurological complications, nor determine the probability of rare events in a larger future population. Event counts and numbers of participants must not be interchanged.

### 2. SWITCH: Direct Human Evidence for a Fully Implanted Endovascular BCI

Mitchell et al. reported a single-center, prospective first-in-human study (NCT03834857). Five participants met initial inclusion criteria, 4 were actually implanted and entered analysis, and all completed 12-month follow-up; the remaining 1 was not implanted due to venous drainage anatomy.

The study used an endovascular recording device and a subcutaneous electronics unit; imaging evaluated target vessel and device position preoperatively and at specified postoperative times.

| Evaluation endpoint | Result |
| --- | --- |
| Serious adverse events | 0 |
| Target vessel occlusion at 12 months | 0 cases |
| Device migration at 12 months | 0 cases |
| Device-related mild adverse effects | 8, involving all 4 implanted participants |
| Of which incision ecchymosis | 4 cases |
| Of which local hematoma | 1 case |
| Of which anemia, postoperative fatigue | 2 cases and 1 case, respectively |

(Mitchell et al., 2023, JAMA Neurol, Table 2 and Discussion)

The results support preliminary clinical feasibility of this endovascular system in screened patients. The sample is very small and the study used specific antiplatelet management and imaging follow-up conditions, so it cannot prove the same risk for other endovascular devices or when that management regimen is not used. No randomized comparison with craniotomy BCI was performed, so this cannot be used to judge endovascular implantation as overall safer.

### 3. Adjacent Neural Implant Devices: Systematic Review of DBS Infection

Spindler et al. (2023) included 58 studies, 11,289 patients, and 15,956 implantable pulse generator-related procedures. The pooled SSI proportion for DBS procedures was 4.9% (95% CI: 4.1%–6.1%), of which 61.2% (95% CI: 53.4%–68.5%) of infections were localized to the pulse generator pocket.

For analysis of local vancomycin powder, the odds ratio was 0.46 (95% CI: 0.21–1.02); the interval crossed 1, and the authors considered further research necessary.

(Spindler et al., 2023, Neuromodulation; verification scope: PubMed abstract)

This study indicates that fully implanted devices can still develop subcutaneous site infection, and that evidence for the effect of certain preventive measures remains uncertain. DBS device layout, indications, and surgical procedures differ from BCI; 4.9% cannot be used directly as a BCI infection rate, nor can this analysis be used to formulate a BCI local antimicrobial regimen.

### 4. DBS Infection Cohort: Consequences of Infection and Repeat Intervention

Tabaja et al. (2023) retrospectively reviewed adult DBS-related procedures at Mayo Clinic Rochester from 2000 to 2020, covering 1,087 patients and 1,896 procedures.

| Metric | Original study result |
| --- | --- |
| Initial implantation infection | 57/1,112 procedures (reported approx. 5%) |
| Revision surgery infection | 16/784 procedures (reported approx. 2%) |
| Time to infection | Median 2.1 months, IQR 0.9–6.9 months |
| Superficial infection | 17/73 infection cases |
| Deep infection | 56/73 infection cases |
| Failure after infection management | 16/73 infection cases |

The study reported statistical associations between infection and longer operative time, higher body mass index, and diabetes; commonly isolated pathogens included Staphylococcus aureus, coagulase-negative staphylococci, and Propionibacterium acnes (now Cutibacterium acnes).

(Tabaja et al., 2023, Open Forum Infect Dis; verification scope: abstract and public body result excerpts)

This retrospective cohort shows that infection may require long-term management, and suggests that reoperation and functional interruption should be included in risk evaluation. Different management approaches were determined by clinical circumstances and subject to selection bias; observational associations must not be interpreted causally or used to directly compare treatment strategies, nor should the lower observed proportion in revision surgery be interpreted as a protective effect of revision surgery.

### 5. Indirect Evidence on DBS Surgical Hemorrhage Risk

Tiefenbach et al. (2023) included 151 studies and reported pooled intracranial hemorrhage proportions for DBS surgery:

- By patient: 2.5% (95% CI: 2.2%–2.8%).
- By implanted lead: 1.4% (95% CI: 1.2%–1.6%).

In that analysis, the association between hypertension and hemorrhage risk did not reach statistical significance and cannot be treated as an established independent causal factor (Tiefenbach et al., 2023, Stereotact Funct Neurosurg).

### 6. Infection Prevention and Regulatory Basis

**FDA implantable BCI-specific guidance.** The final guidance issued in May 2021 applies to non-clinical testing and clinical studies of implantable BCI for patients with paralysis or amputation. Relevant content includes:

| Original location | Evaluation recommendation |
| --- | --- |
| III.B, printed p. 7 | Device-specific hazard identification, risk estimation, risk control, and residual risk evaluation |
| III.F, printed p. 12 | Sterilization methods, validation data, relevant standards, and evaluation of chemical sterilization residuals |
| IV clinical study section, printed pp. 32–34 | Set inclusion and exclusion criteria in light of the primary disease, considering wound status, active infection, surgical fitness, and caregiving capacity |
| IV clinical study section, printed pp. 34–35 | Record adverse events for all study subjects, specify event management and conditions requiring device removal or study discontinuation |

III.F recommends a Sterility Assurance Level (SAL) of $10^{-6}$ for implantable devices labeled sterile; devices contacting only intact skin follow a separate convention. SAL is the assurance level of the sterilization process, not the postoperative infection probability in patients.

(FDA, 2021, Implanted BCI Guidance)

This document is non-binding regulatory guidance and does not prove that any particular device has completed validation or been approved for marketing. Clinical study exclusion criteria also cannot be treated directly as permanent absolute contraindications for all BCI.

**CDC and WHO general surgical infection prevention.** The CDC 2017 guideline supports indication-based perioperative antimicrobial prophylaxis, appropriate skin preparation, and intraoperative physiological management, and restricts continued prophylactic medication after closure of clean and clean-contaminated incisions. The WHO 2018 second edition contains 29 recommendations across 23 topics covering preoperative, intraoperative, and postoperative stages (Berríos-Torres et al., 2017, JAMA Surg; WHO, 2018, SSI Guidelines).

The above documents are not BCI-specific antimicrobial regimens. Specific agents and duration of management must be determined by professional clinical judgment, device type, and local standards.

**CDC infection surveillance framework.** The NHSN 2026 official SSI entry provides case surveillance protocols, infection event forms, and surgical denominator tables, supporting recording of infection events with explicit case definitions and denominators (CDC, 2026, NHSN SSI). This round verified only the official protocol entry, not the full 2026 manual item by item, and therefore does not assign an NHSN surgical category or mandatory surveillance duration to BCI. Routine SSI surveillance windows cannot replace long-term implanted device follow-up.

### 7. How Should Infection Rates and Surgical Risk Be Evaluated?

The following metrics summarize reporting practices in original studies and regulatory recommendations; they are not a new unified clinical trial standard.

| Evaluation dimension | Evidence that must be specified |
| --- | --- |
| Population and baseline | Primary disease, disease duration, preoperative function, pre-existing infection, and other comorbidities |
| Device and surgery | Implantation route, device version, percutaneous or fully implanted structure, initial or revision procedure |
| Infection case definition | Definitions of superficial, deep, and device-associated infection, diagnostic basis, pathogens, and time of onset |
| Neurological and vascular events | Imaging, neurological changes, seizure events, vessel patency, and clinical outcomes |
| Observation window | Perioperative period, specified follow-up time points, actual indwelling time, and post-explantation follow-up |
| Event counts | Report number of affected individuals, total events, number of procedures, and implant observation time separately |
| Event severity and attribution | Hospitalization, additional interventions, functional impairment, death, and degree of device or surgical relatedness |
| Risk control and consequences | Sterilization validation, care, follow-up, and event management records; removal, reimplantation, and functional recovery |

Basis: Rubin et al., 2023, Neurology; Mitchell et al., 2023, JAMA Neurol; Tabaja et al., 2023, Open Forum Infect Dis; FDA, 2021, Implanted BCI Guidance; CDC, 2026, NHSN SSI.

When the observation window is defined and follow-up is complete, the proportion of individuals with at least one specified event among observed individuals can be reported. Infection proportions for repeat procedures should use the corresponding number of procedures as the denominator. For long-term studies with unequal follow-up durations, event rates may also be reported per clearly defined person-time at risk, with clarification of whether repeat events are included and how withdrawal, death, or removal are handled. Values with different denominators must not be compared directly.

Zero observed events does not mean true risk is zero. For example, zero serious events among the 4 implanted participants in SWITCH describes only that sample and observation period; inferring low-probability events requires larger samples and appropriate statistical designs. This note is a statistical interpretation, not a new clinical study result.

## Current Best-Supported Answer

1. **Infection evaluation must cover initial implantation, long-term indwelling, and repeat procedures.** Superficial, deep, and device-associated infections should be recorded separately and distinguished from non-infectious skin irritation. Full implantation alone cannot prove that infection risk has been eliminated (Rubin et al., 2023, Neurology; Spindler et al., 2023, Neuromodulation).
2. **Surgical risk should be evaluated separately by implantation route and population.** Intracortical implantation focuses on neurological complications, while endovascular implantation also requires independent evaluation of vessel patency and device position; existing small-sample studies are insufficient to establish an overall safety ranking across architectures (Rubin et al., 2023, Neurology; Mitchell et al., 2023, JAMA Neurol).
3. **Direct BCI evidence supports conditional preliminary safety judgments, not a general low-risk conclusion.** Zero intracranial infection or zero serious events in a study must retain its population, observation duration, and endpoint definitions; large-sample DBS data serve only as indirect reference (Rubin et al., 2023, Neurology; Mitchell et al., 2023, JAMA Neurol; Tiefenbach et al., 2023, Stereotact Funct Neurosurg).
4. **Risk reduction requires evidence at both device and clinical levels.** Sterilization validation, appropriate patient selection, perioperative infection prophylaxis, care, and follow-up are all supported by existing norms as evaluation content, but no single control measure can prove complete system safety (FDA, 2021, Implanted BCI Guidance; Berríos-Torres et al., 2017, JAMA Surg; WHO, 2018, SSI Guidelines).
5. **Clinical safety endpoints should record the actual consequences of events.** Infection depth, additional surgery, functional impairment, long-term recovery, and attribution to the primary disease need to be reported separately, avoiding reliance on a single overall adverse event proportion (Tabaja et al., 2023, Open Forum Infect Dis; FDA, 2021, Implanted BCI Guidance).

The evidence in this round is insufficient to determine a unified infection rate, surgical risk acceptance threshold, antimicrobial regimen, or follow-up duration applicable to all implantable BCI.

## Evidence Quality and Inference Boundaries

- BrainGate and SWITCH are direct human feasibility studies with limited samples, non-randomized designs, and specific patient selection and study care conditions. This round verified relevant methods, results, and discussion in the public body text; they are not representative estimates of long-term real-world population risk.
- BrainGate spanned system and management changes over multiple years; its participant-days, array-days, and one-year primary safety endpoint have different denominators. Individual risk must not be inferred directly from cumulative array-days.
- The SWITCH public body text and Table 2 support the listed event data; not all supplementary imaging, raw data, and errata were independently rechecked. PubMed records indicate a 2023 erratum, which should be checked when citing fine-grained data.
- The DBS systematic review was verified mainly from its abstract, without rechecking all included studies, heterogeneity, and bias assessments; the DBS infection cohort is retrospective. Indirect evidence should not replace BCI-specific clinical data.
- The FDA guidance was verified against the official PDF body text and original pages related to III.B and III.F; the CDC 2017 guideline was verified from its abstract, the WHO 2018 guideline from its official introduction, and NHSN 2026 from its official protocol entry. Supporting standards and full surveillance manuals were neither obtained nor verified item by item.
- Search date for this round: 2026-12-08. This is not a systematic review and did not exhaust all ongoing or newly published implantable BCI clinical trials, especially long-term infection and surgical safety outcomes across different products.
- This node does not constitute an individual surgical risk assessment or clinical diagnosis and treatment advice.

## Unresolved Questions

The following are questions that the evidence of this round cannot yet adequately answer; they do not represent research gaps confirmed by a systematic search:

- How do infection and serious surgical event risks differ across implantation routes and packaging structures under the same population and observation conventions?
- What is the quantitative impact of long-term home use, percutaneous interface care, and repeat procedures on late-onset infection risk?
- How can the contributions of primary disease progression, implantation procedure, and device-related factors to long-term neurological functional change be distinguished?
- What are the outcomes of infection retention, explantation, and reimplantation for different devices, and how should functional recovery and caregiving burden be evaluated?
- Which preventive measures have direct, independent, and reproducible clinical validation in BCI-specific populations?

## References

| In-text citation | Author/organization, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Rubin et al., 2023, Neurology) | Rubin DB, Ajiboye AB, Barefoot L, et al. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System | Neurology 100(11), e1177–e1192 | https://doi.org/10.1212/WNL.0000000000201707 | Original human feasibility study | [Public full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC10074470/), Methods, Results, Discussion; 14 participants, not representative of all BCI |
| (Mitchell et al., 2023, JAMA Neurol) | Mitchell P, et al. Assessment of Safety of a Fully Implanted Endovascular Brain-Computer Interface for Severe Paralysis in 4 Patients: The Stentrode With Thought-Controlled Digital Switch (SWITCH) Study | JAMA Neurology, 2023; PMID 36622685 | https://jamanetwork.com/journals/jamaneurology/fullarticle/2799839 | Original human feasibility study | Body text and Table 2; 4 implanted participants with 12-month follow-up, no cross-architecture comparison; erratum PMID 36972039 pending recheck |
| (Spindler et al., 2023, Neuromodulation) | Spindler P, Braun F, Truckenmüller P, et al. Surgical Site Infections Associated With Implanted Pulse Generators for Deep Brain Stimulation: [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] | Neuromodulation 26(2), 280–291 | https://doi.org/10.1016/j.neurom.2022.03.014 | Systematic review and meta-analysis | PubMed abstract; DBS infection and pocket location, indirect evidence |
| (Tabaja et al., 2023, Open Forum Infect Dis) | Tabaja H, et al. Deep Brain Stimulator Device Infection: The Mayo Clinic Rochester Experience | Open Forum Infectious Diseases, 2023; PMID 36632420 | https://pmc.ncbi.nlm.nih.gov/articles/PMC9830487/ | Original retrospective cohort | Abstract and result excerpts; infection classification, timing, and management outcomes, not a randomized treatment comparison |
| (Tiefenbach et al., 2023, Stereotact Funct Neurosurg) | Tiefenbach J, Favi Bocca L, Hogue O, et al. Intracranial Bleeding in Deep Brain Stimulation Surgery: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] | Stereotactic and Functional Neurosurgery 101(3), 207–216 | https://doi.org/10.1159/000530398 | Systematic review and meta-analysis | PubMed abstract; DBS hemorrhage denominators and risk factors, cannot be directly extrapolated to BCI |
| (FDA, 2021, Implanted BCI Guidance) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, 2021-05-20, FDA-2014-N-1130 | https://www.fda.gov/media/120362/download | Regulatory guidance | III.B, III.F, and IV clinical study section; non-binding recommendations, not product-specific safety certification |
| (Berríos-Torres et al., 2017, JAMA Surg) | Berríos-Torres SI, et al. Centers for Disease Control and Prevention Guideline for the Prevention of Surgical Site Infection, 2017 | JAMA Surgery, 2017; PMID 28467526 | https://pubmed.ncbi.nlm.nih.gov/28467526/ | Clinical guideline | Abstract; general surgical infection prevention, not a BCI-specific prescription |
| (WHO, 2018, SSI Guidelines) | World Health Organization. Global guidelines for the prevention of surgical site infection | 2nd edition, 2018-12-01, ISBN 9789241550475 | https://www.who.int/publications/i/item/9789241550475 | Clinical guideline | Official introduction; perioperative prevention framework, full text not verified item by item |
| (CDC, 2026, NHSN SSI) | CDC. Surgical Site Infection (SSI) Events | NHSN Patient Safety Component, 2026 protocol entry | https://www.cdc.gov/nhsn/psc/ssi/ | Official infection surveillance material | Official webpage; entry to protocols, event forms, and denominator tables; specific surgical categories and surveillance durations not verified |
