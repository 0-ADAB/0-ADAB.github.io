---
publish: true
type: question
title: "How Do Sample Size and Study Design Limit Evidence Generalization?"
description: "Reviewing independent sample size, repeated measures, study design, statistical precision, selection bias, and external validity in clinical BCI research, and clarifying conditions for generalization with reference to implant feasibility studies, rehabilitation randomized trials, and reporting guidelines."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How Do Sample Size and Study Design Limit Evidence Generalization?

> **Core question:** How do sample size, study population, comparison conditions, follow-up, and statistical design in brain–computer interface (BCI) research limit inferences about other patients, devices, settings, and time ranges? How can one distinguish feasibility evidence from confirmatory clinical evidence?

## Why It Matters

BCI studies may record thousands of trials, multiple electrodes, or months of usage data from the same participant, but these repeated observations cannot substitute for independent participants. A 2025 review of implantable BCIs found that 112 included papers corresponded to 57 published independent participants, with another 23 identified from unpublished sources (Dohle et al., 2025, Adv Sci).

Small-sample studies are valuable for the initial functionality and safety of new devices; however, observing that one patient successfully used a system cannot directly determine the success probability for other patients. The U.S. FDA defines an Early Feasibility Study (EFS) as a study that typically uses a small number of subjects to evaluate initial safety and functionality and to support subsequent design improvements (FDA, EFS Program). Evidence should be matched to the study's purpose, rather than judging a study's value solely by sample size.

## Scope and Operational Definitions

This node discusses statistical and design limitations of adult clinical BCI evidence, using implantable functional substitution, assistive communication, and stroke rehabilitation as primary examples. It does not expand on specific algorithm training, sample-size software procedures, or all causal inference methods, nor does it establish uniform sample-size requirements for product marketing.

| Term | Evaluation criterion used in this node |
| --- | --- |
| Sample size | Number of observation units corresponding to the research question and the unit of statistical analysis |
| Independent participants | Subjects not counted more than once because of repeated measurements, multiple electrodes, or multiple papers |
| Pseudoreplication | Improperly treating correlated observations as independent samples for inference |
| Internal validity | The degree to which result interpretation within the study population and conditions is free from major systematic error |
| External validity | The degree to which results apply to a clearly defined target population and other usage conditions |
| Precision | Degree of uncertainty in an estimate, expressible through appropriate interval estimation |
| Selection bias | Systematic bias in study estimates arising from the selection or enrollment process |
| Confounding | Other factors influencing the interpretation of the relationship between exposure or intervention and outcome |
| Loss to follow-up and missing data | Required observations not obtained; may be related to condition or outcome |
| Prediction interval (PI) | An interval estimate of the plausible range of the true effect in a new study, under model assumptions |

The above are operational criteria for this node, based on CONSORT Group, 2025, BMJ; FDA, 2013, Pivotal Study Guidance; Chen & Yun, 2026, J Med Internet Res. The unit of analysis must be determined according to the specific research question—e.g., patient, surgery, implanted array, or trial. Different units can each be useful but cannot substitute for one another.

## Established Understanding and Main Interpretations

### 1. Repeated measurements cannot substitute for the number of independent patients

Multiple decoding tasks from the same patient can provide information about within-patient performance and stability, but shared anatomy, disease state, device, and training history make observations correlated. Treating all trials as independent patients may overstate the precision of conclusions across patients.

| Data unit | Questions it can appropriately answer | What it cannot directly substitute for |
| --- | --- | --- |
| Decoding trials, words, or sentences | Error and performance on a specified task | Number of independent patients |
| Electrodes or channels | Local recording and device performance | Patient-level functional outcomes |
| Observation days, implant-person-days | Exposure time and time-related events | Risk of events in patients during a fixed observation period |
| Subjects | Patient-level functional and safety outcomes | Representativeness across devices, populations, or institutions |
| Papers | Publication and research-reporting status | Non-duplicated subjects or trials |

This table is an applied synthesis from Dohle et al., 2025, Adv Sci and Rubin et al., 2023, Neurology. When using repeated-measures analysis, the handling of within-patient correlation should be described; for cross-patient prediction, patient-level data splits matching the target should be used. Randomly splitting a single patient's trials cannot independently demonstrate generalization to unseen patients. This is a principle of statistical interpretation, not a specific algorithm-comparison result verified in this round.

### 2. Study design limits the questions that can be answered

| Study design | Main value | Main limitations |
| --- | --- | --- |
| Single-case proof of concept | Demonstrates technical or functional feasibility under a given condition | Cannot reliably estimate overall response rate or rare risks |
| Small-sample early feasibility study | Initial safety, functionality, and design refinement | Not a confirmatory study of overall efficacy |
| Single-group before–after comparison | Observing change, exploring effects | Natural recovery, training familiarization, co-intervention, etc. may affect attribution |
| Randomized controlled trial (RCT) | Supports estimation of causal intervention effects under appropriate design and conduct | Still limited by population selection, blinding, missing data, and precision |
| Home longitudinal observation | Real use, burden, withdrawal, and long-term change | Without a control, difficult to estimate the independent effect of the intervention |
| Systematic review and meta-analysis | Synthesizing comparable studies and analyzing uncertainty | Affected by bias in included studies, heterogeneity, and duplicate data |

Basis: FDA, EFS Program; FDA, 2013, Pivotal Study Guidance; CONSORT Group, 2025, BMJ; Wolpaw et al., 2018, Neurology; Chen & Yun, 2026, J Med Internet Res.

Randomization improves comparability between groups but cannot automatically guarantee that subjects represent all target patients. Blinding may also be limited by perceptible features of device interventions; whether participants, operators, and outcome assessors can remain blinded should be judged separately.

### 3. Generalization must specify a target

When extending from a specific study to another population, at least disease, disease stage, functional impairment, age, and medical screening should be addressed for comparability; when extending from one device to another, implantation site, signal type, decoder, assistive output, and support conditions need consideration.

Home versus clinical settings, training time, and device iterations also change the applicable scope of results. FDA guidance on pivotal medical device studies emphasizes establishing relevant clinical evidence for a clearly defined intended use; conclusions should not be merged merely because two devices are both called BCIs (FDA, 2013, Pivotal Study Guidance).

### 4. Sample size, precision, and bias are different issues

Increasing the independent sample generally helps reduce random estimation error but cannot automatically correct incorrect outcome definitions, systematic selection bias, or inappropriate controls. Sample size cannot be judged sufficient by a fixed number alone; it needs to be considered together with target effect, outcome variability, analysis design, loss to follow-up, and statistical power.

The CONSORT 2025 explanation requires reporting the primary outcome, anticipated difference, statistical assumptions, power, and adjustments for loss to follow-up in the sample size calculation (CONSORT Group, 2025, BMJ, Explanation). This guideline primarily addresses randomized trials and should not be used to discount feasibility studies with other purposes.

## Key Studies and Evidence

### 1. Repeated subjects in the implantable BCI literature

The systematic review by Dohle et al. (2025) included 112 studies published 2000–2024. Section 3.2 of the publisher's full text explicitly distinguishes published subjects from those from other sources:

| Metric | Number |
| --- | ---: |
| Included research papers | 112 |
| Non-duplicated subjects in published sources | 57 |
| Subjects additionally identified from unpublished sources | 23 |
| Total individuals identified from both source types | 80 |

Of the 57 published subjects, 45 were male (78.9%); 23 had spinal cord injury (40.4%), 18 had ALS (31.6%), and 8 had stroke (14%). The other 23 came from conference reports, press releases, investigator communications, etc., and were not included in subsequent analysis.

(Dohle et al., 2025, Adv Sci, §3.2 and Table 3)

This is direct evidence that paper counts, independent patient counts, and data sources should not be conflated. The 80 individuals are the total identified by that review within its source scope and time conditions—not the analyzed sample of all included studies, nor the global number of implantations to date.

This round verified the publisher's full text and the PubMed abstract; it did not independently re-check the entire subject deduplication process or supplementary materials.

### 2. BrainGate safety: exposure time is not the number of independent patients

Rubin et al. (2023) reported an implantable BrainGate feasibility study in 14 adults from 2004–2021, with a mean implantation of 872 days and a cumulative 12,203 implant-person-days. Sixty-eight device-related adverse events were recorded, including 6 serious adverse events; no safety event requiring explantation, intracranial infection, or device-related death or worsening of permanent disability was observed. The authors classified the study as Level IV evidence.

(Rubin et al., 2023, Neurology)

Longer exposure increases the opportunity to observe certain events, but 12,203 person-days cannot be treated as 12,203 independent patients. Observation times and risk conditions may differ among participants; repeated events, death, and explantation require handling according to the study design.

This round verified the abstract. The result supports a preliminary safety judgment for the specific system and screened population but is insufficient to give precise risks for all implantable BCIs or a safety ranking of different implantation approaches.

### 3. How to interpret zero events: a statistical example

Hanley and Lippman-Hand (1983) discuss the statistical interpretation of observing zero events. Assuming n independent patients, the same specified observation period, the same event probability p, event status obtained for all patients, and a binomial model, the probability of observing zero events is:

$$
P(X=0)=(1-p)^n
$$

Setting this probability equal to 0.05 gives the one-sided 95% exact upper confidence limit:

$$
p_U=1-0.05^{1/n}
$$

| Assumed independent number | Observed events | One-sided 95% upper limit (calculated) |
| ---: | ---: | ---: |
| 4 | 0 | 52.7% |
| 14 | 0 | 19.3% |
| 30 | 0 | 9.5% |
| 100 | 0 | 3.0% |

(Hanley & Lippman-Hand, 1983, JAMA; table is a hypothetical example calculated in this node using the binomial formula)

This upper limit is not a point estimate of event rate, nor does it mean the true risk has a 95% probability of being below it. The example applies only to the listed assumptions and cannot be directly applied to BrainGate's unequal follow-up, repeated events, or competing events. For large samples the formula approximates to 3/n, but for small samples the exact expression should be retained.

### 4. Home-use studies: screening, loss to follow-up, and completer bias

Wolpaw et al. (2018) studied non-invasive BCI home use in people with advanced ALS. Of 42 who signed consent, 39 met study conditions, 37 received operational assessment, 27 obtained home devices, and 14 completed training and actually used them at home. Twelve withdrew due to death or rapid disease progression; 6 withdrew due to declining interest.

(Wolpaw et al., 2018, Neurology)

Home users' experiences are important direct evidence, but analyzing only continuing users cannot describe all initial participants. When reasons for withdrawal are related to disease and user experience, missing data may be informative. Recruitment, assessment, use, and follow-up denominators should be reported separately, and the goal should be clarified: evaluating performance in selected users, or feasibility of the entire clinical pathway.

This round verified PubMed and PMC abstracts. The 14/42 figure is not an applicability probability for all ALS patients and cannot be used to infer about people who did not participate.

### 5. Meta-analysis: mean effects differ from prediction in new settings

Chen and Yun (2026) included 21 RCTs of upper-limb BCI rehabilitation in chronic stroke, with 650 participants. The formally published version reported a pooled mean difference of 2.50 (95% CI 0.60–4.40; 95% prediction interval −2.52–7.22) on the Fugl-Meyer Assessment upper extremity (FMA-UE). For the modified Barthel Index (MBI), the pooled mean difference was 8.38 (95% CI 2.23–14.53; prediction interval −3.92–20.53).

(Chen & Yun, 2026, J Med Internet Res)

Both mean effects were statistically significant, but the prediction intervals crossed zero. Uncertainty in the mean effect estimate and differences in effects between new studies need to be considered separately. The authors rated the certainty of evidence as low to moderate and noted that follow-up benefits were not sustained.

The 650 participants were distributed across different trials and cannot be regarded as 650 patients under a single device and identical intervention. The prediction interval is not the distribution of individual patient treatment responses. All subgroups and scale criteria were not independently re-verified, so this result is not used to set universal treatment doses or rank devices.

### 6. Research stages and reporting standards

The FDA's official description of Early Feasibility Studies emphasizes initial safety, functionality, and design modification; the 2013 guidance on pivotal medical device investigations addresses study designs supporting premarket clinical evidence. The two serve different purposes, and early studies should not be treated as evidence that pivotal validation has been completed (FDA, EFS Program; FDA, 2013, Pivotal Study Guidance).

CONSORT 2025 updated reporting requirements for randomized trials regarding sample size, analysis population, missing data, actual intervention delivery, and applicability of results. The explanation also requires stating the basis for sample size assumptions and missing-data handling (CONSORT Group, 2025, BMJ; CONSORT Group, 2025, BMJ, Explanation).

This round verified FDA's official release page and relevant CONSORT full-text items. The full FDA guidance PDF was not verified, so no specific mandatory sample sizes are cited from it; CONSORT is a reporting standard, not a regulatory approval criterion or a bias-scoring tool.

### 7. How to review evidence generalization?

| Evaluation dimension | Information to clarify |
| --- | --- |
| Study purpose | Feasibility, safety, mechanism, efficacy, or real-world use |
| Independent sample | Non-duplicated patient count, study centers, repeated observations and handling of their correlation |
| Sample formation | Recruitment source, inclusion/exclusion conditions, reasons for non-enrollment |
| Comparison design | Randomization, control, blinding, co-intervention, and measurement conditions |
| Statistical precision | Effect size, confidence interval, sample size basis, and handling of multiple comparisons |
| Device configuration | Version, implantation site, signal, assistive output, and algorithm updates |
| Observation time | Actual exposure time, specified endpoints, withdrawal, and death |
| Generalization target | Intended population, setting, device, and time range |
| Independent validation | Whether new patients, new centers, other research teams, or independent data have verified it |
| Data completeness | [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Preregistration\|Preregistration]], result reporting, missing data, and duplicate publication |

Basis: Dohle et al., 2025, Adv Sci; CONSORT Group, 2025, BMJ; CONSORT Group, 2025, BMJ, Explanation; FDA, 2013, Pivotal Study Guidance.

This table is a synthesis for evidence review in this node, not a unified quantitative score. Different targets require corresponding units of statistical analysis and comparison conditions.

## Current More Defensible Answers

1. Independent patient counts should be reported separately from trials, electrodes, observation time, and paper counts. Repeated observations can increase within-patient information but cannot directly increase cross-patient independent samples.
2. Small-sample proof-of-concept and early studies can support feasibility and preliminary safety under specific conditions and should not be used to confirm universal response rates or rare risks.
3. Study design determines the capacity for causal attribution; randomization, appropriate controls, and missing-data handling are all important, but none alone guarantees external validity.
4. Generalization should specify the target population, device, use, support conditions, and observation time. Results from completers cannot be unconditionally extended to all assessed individuals.
5. Precision of effect estimates, bias, and between-study differences should be examined together. Mean statistical significance, zero events, and large cumulative data are each insufficient evidence of universal efficacy or safety.

Basis: Dohle et al., 2025, Adv Sci; Rubin et al., 2023, Neurology; Wolpaw et al., 2018, Neurology; Chen & Yun, 2026, J Med Internet Res; CONSORT Group, 2025, BMJ.

## Evidence Quality and Inference Boundaries

- The Dohle review verified Section 3.2 of the full text; not all deduplication materials were re-checked; the headcounts cannot serve as current global statistics.
- The BrainGate safety and ALS home-use studies were verified via abstracts; both have specific screening and research-setting limitations.
- The zero-event upper limit is a calculation example under explicit models, not a re-estimated clinical risk for any of the above studies.
- The Chen and Yun review verified the formal version's abstract and discussion; not all study-level data and heterogeneity analyses were re-checked.
- FDA materials were verified only on the release page; CONSORT was verified against relevant full-text and explanation content; the full checklist was not reviewed item by item.
- This round's targeted search date was 2026-12-08; it is not a complete systematic review and does not exhaust regional regulatory requirements, algorithmic external validation, or clinical statistical methods.

## Unresolved Questions

The following are questions this round's evidence cannot fully answer; they do not represent confirmed research gaps in the field:

- What size of independent sample is needed for different BCI uses to reasonably estimate predefined clinical endpoints and rare risks?
- How can repeated subjects and overlapping datasets be reliably identified when synthesizing across studies?
- How can applicability across patients, centers, device versions, and real-life environments be validated?
- How should withdrawal, death, and functional change related to progressive disease be handled to obtain long-term estimates matching clinical goals?

## References

| In-text citation | Author/body, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Dohle et al., 2025, Adv Sci) | Dohle E, Swanson E, Jovanovic L, et al. Toward the Clinical Translation of Implantable Brain–Computer Interfaces for Motor Impairment: Research Trends and Outcome Measures | Advanced Science, 2025 | https://doi.org/10.1002/advs.202501912 | Systematic review | Full text §3.2, Table 3; 112 papers, 57 published subjects, 23 subjects from other sources |
| (Rubin et al., 2023, Neurology) | Rubin DB, et al. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System | Neurology, 2023, PMID 36639237 | https://pubmed.ncbi.nlm.nih.gov/36639237/ | Human feasibility study | Abstract; 14 patients, implant-person-days, and safety events |
| (Hanley & Lippman-Hand, 1983, JAMA) | Hanley JA, Lippman-Hand A. If Nothing Goes Wrong, Is Everything All Right? Interpreting Zero Numerators | JAMA 249(13), 1743–1745 | https://doi.org/10.1001/jama.1983.03330370053031 | Statistical methodology paper | Abstract and bibliography; zero-event interpretation; formulas and table derived independently in this node |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR, Bedlack RS, Reda DJ, et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | Neurology 91(3), e258–e267 | https://doi.org/10.1212/WNL.0000000000005812 | Home observation study | Abstract; recruitment, screening, and withdrawal |
| (Chen & Yun, 2026, J Med Internet Res) | Chen H, Yun G. Efficacy of Brain-Computer Interface Therapy for Upper Limb Rehabilitation in Chronic Stroke: [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] of Randomized Controlled Trials | Journal of Medical Internet Research 28, e79132 | https://doi.org/10.2196/79132 | Systematic review and meta-analysis | Formal version abstract and discussion; confidence intervals, prediction intervals, and follow-up |
| (FDA, EFS Program) | FDA. Early Feasibility Studies (EFS) Program | Official webpage, verified 2026-12-08 | https://www.fda.gov/medical-devices/investigational-device-exemption-ide/early-feasibility-studies-efs-program | Regulatory explanation | Early feasibility purpose and small samples |
| (FDA, 2013, Pivotal Study Guidance) | FDA. Design Considerations for Pivotal Clinical Investigations for Medical Devices | Final guidance, November 2013 | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/design-considerations-pivotal-clinical-investigations-medical-devices | Regulatory guidance | Official release page; scope of pivotal study design |
| (CONSORT Group, 2025, BMJ) | CONSORT 2025 statement: updated guideline for reporting randomised trials | BMJ 389, e081123 | https://doi.org/10.1136/bmj-2024-081123 | Reporting guideline | Full text; analysis population, missing data, intervention delivery, and limitations |
| (CONSORT Group, 2025, BMJ, Explanation) | CONSORT 2025 explanation and elaboration: updated guideline for reporting randomised trials | BMJ 389, e081124 | https://doi.org/10.1136/bmj-2024-081124 | Reporting guideline explanation | Sample size and missing-data related full text |
