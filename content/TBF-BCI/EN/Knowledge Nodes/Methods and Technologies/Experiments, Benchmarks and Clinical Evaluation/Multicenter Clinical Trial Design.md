---
publish: true
type: method
title: Multicenter Clinical Trial Design
description: Evaluating the clinical performance, safety, and effectiveness of brain-computer interfaces through a common clinical research question, site coordination, randomization and control, estimands, sample size, site effects, and safety monitoring.
aliases:
- Multicenter clinical trial design
- Multisite clinical investigation
- BCI临床试验设计
review_status: needs_review
agent: GPT-6.2
---

# Multicenter Clinical Trial Design

> **One-sentence introduction:** A multicenter clinical trial evaluates the safety, clinical performance, or effectiveness of a medical device at multiple research institutions under a common protocol, and limits bias and clarifies the applicability of results through design, site management, and prespecified analysis (ISO, 14155:2026; FDA, 2013, Pivotal Clinical Investigations).

## Quick Understanding

A multicenter study is not a simple pooling of case reports from several hospitals. It requires a common research question, subject conditions, device configuration, intervention, outcomes, follow-up, and event definitions, while acknowledging differences among sites in patient composition, clinical experience, equipment, and execution. Design goals include both estimating an overall effect and understanding whether the effect can be supported in different use environments.

Multicenter does not equate to randomization, blinding, or independent validation, nor does it automatically guarantee population representativeness. The site with the most cases may dominate the overall result; the models used at a site, rehabilitation resources, and operator experience may be confounded with the intervention. Offline decoding scores, actual task success, sustained real-world use, patient functional benefit, and clinical safety of a BCI must be evaluated in layers.

## Method Objectives and Applicability

Applicable to early feasibility, exploratory, confirmatory, and postmarket studies, including motor rehabilitation, assistive communication, motor control, and implanted bidirectional interfaces. FDA guidance on implanted BCI addresses feasibility and pivotal studies of implanted devices in patients with paralysis or amputation; evidence requirements for noninvasive EEG rehabilitation must not be treated as fully equivalent to those for implanted devices (FDA, 2021, Implanted BCI).

| Study phase | Core question | Evidence boundary |
| --- | --- | --- |
| Early feasibility | Real use, preliminary safety, and technical feasibility | Small numbers of cases or single-arm results do not confirm population efficacy |
| Exploratory | Direction of effect, endpoints, site and patient variability | Used to form hypotheses, not to replace independent confirmation |
| Confirmatory | Safety and effectiveness for the specified use | Requires prespecified comparisons, estimands, and analysis |
| Postmarket | Broader use, rare events, and long-term function | Requires analysis of real-world bias and applicability |

This article is a method node, not a specific trial protocol or approval document. Human-subject research must undergo ethical, clinical, statistical, device, and regulatory review.

## Basic Principles

### 1. Clinical Question and Estimand

PICOT defines population, intervention, comparison, outcome, and time. It is further necessary to specify how events such as post-randomization device failure, treatment discontinuation, and additional therapy affect interpretation of the outcome. The estimand framework of ICH E9(R1), though developed mainly for drug trials, can serve as a reference for device statistical design; it is not a uniform mandatory rule for all devices (ICH, 2019, E9(R1)).

| Estimand attribute | Example in BCI rehabilitation design |
| --- | --- |
| Population | Patients meeting prespecified disease and functional-impairment conditions |
| Treatment condition | Specified BCI intervention and control |
| Variable | Change in functional rating scale from baseline to a prespecified follow-up |
| Intercurrent-event strategy | Prespecified handling of device failure, treatment discontinuation, additional therapy, etc. |
| Summary measure | Difference in mean change or difference in proportion with clinically important improvement |

Intercurrent events affecting the existence or interpretation of an outcome are not equivalent to missing data. Obtaining follow-up after treatment discontinuation can be an intercurrent event without missingness. Treatment policy, hypothetical, composite variable, treatment-utilization, and principal stratum strategies answer different questions; for example, a composite endpoint counting technical failure as functional failure differs from evaluating function among those who continue use. Each strategy must clarify its clinical meaning and identifiability.

Under the potential-outcomes framework, if $Y_i(1),Y_i(0)$ are the potential outcomes for individual $i$ under two specified treatments, the average treatment effect is

$$
\Delta=E[Y(1)-Y(0)].
$$

Generally only one condition's outcome can be observed for the same individual; appropriate randomization supports population-level comparison but cannot observe an individual counterfactual. When the estimand changes, the meaning of $\Delta$ changes as well.

### 2. Control and Randomization Designs

| Design | Question answered | Limitations |
| --- | --- | --- |
| Parallel individual randomization | Overall difference between two interventions | Blinding, adherence, sites, and missing data |
| Active control | Effect relative to existing treatment or assistive method | Comparator resources, dose, and real-world effectiveness |
| Non-contingent feedback control | Incremental effect of brain-signal contingency | Comparator credibility and ethical appropriateness |
| Usual care / waitlist | Overall added effect of the new intervention | Attention and training time may be unmatched |
| Crossover | Within-individual difference under stable, reversible conditions | Learning, sequence, carryover; rehabilitation may be irreversible |
| Cluster randomization | Reduced contamination between sites or groups | Number of independent clusters, intraclass correlation, and site differences |
| Single-arm external control | Feasibility or settings where control is difficult | Natural history, selection, and measurement bias |

BCI rehabilitation may combine motor imagery, an external device, visual feedback, training time, and therapist support. If the study aim is the mechanism linking brain activity to feedback, comparing the whole BCI package plus usual rehabilitation against usual rehabilitation alone cannot adequately isolate the mechanism. A sham intervention is not required for every study, and invasive sham procedures carry additional ethical risk.

Random sequence generation, allocation concealment, and blinding are distinct measures. Concealment prevents knowledge of assignment before enrollment; blinding reduces post-assignment behavioral and assessment bias. When device operators cannot be blinded, consider independent blinded assessment, standardized tasks, and independent statistics. Within-site stratified randomization helps avoid unequal group sizes, but too many stratification factors create sparse strata. Evidence of randomization implementation should be retained.

### 3. Site Effects and Heterogeneity

For a continuous outcome with individual randomization, two groups within each site, and appropriate model assumptions, a baseline-adjusted model may be used:

$$
Y_{ij}=\beta_0+\beta_T A_{ij}+\beta_B Y_{ij,0}
+\gamma^\mathsf T X_{ij}+u_j+\epsilon_{ij}.
$$

Here $i$ denotes a patient, $j$ a site, $A$ the assignment, and $u_j$ a site random intercept. $\beta_T$ is the treatment effect conditional on the model. With few sites or when specific sites must be controlled, fixed site effects may be considered; random site effects require distributional and site-population assumptions. When $(\beta_T+v_j)A_{ij}$ is used to describe possible between-site variation in treatment effect, random slopes are difficult to estimate reliably with few sites.

Report per-site enrollment, completion, actual device versions, primary outcomes, and necessary heterogeneity analyses. A nonsignificant interaction does not prove consistency across all sites; extreme estimates from small sites may also be random variation. Individual randomization within a site differs from cluster randomization, and the same clustering adjustment should not be applied directly.

Multiple training sessions, multiple contacts, or both limbs of the same patient are not independent patients. Longitudinal data may require levels for time, group, time×group, individual, and site. Binary, count, and time-to-event outcomes need suitable distributions and link functions and should not directly reuse continuous normal models.

### 4. Sample Size and Statistical Power

In the simple case of equal allocation, two independent parallel groups, continuous normal approximation, and common standard deviation $\sigma$, the per-group sample size is approximately

$$
n=\frac{2\sigma^2(z_{1-\alpha/2}+z_{1-\beta})^2}{\delta^2}.
$$

Here $\delta$ is the target between-group difference, $\alpha$ the two-sided error rate, and $1-\beta$ the power. For the teaching example $\sigma=10,\delta=5,\alpha=0.05$, and 80% power, about 63 per group; with 15% of primary outcomes expected unavailable, a simple inflation gives 75 per group. This example is not a sample-size recommendation for any actual BCI, nor does it address bias due to missingness. Effect sizes must come from applicable clinical importance and reasonable prior evidence, not the best result of a small sample.

For cluster randomization with similar cluster sizes, a simple model may use the design effect

$$
DE=1+(m-1)\rho.
$$

Here $m$ is cluster size and $\rho$ the intraclass correlation coefficient. If $m=15,\rho=0.05$, then $DE=1.7$. Unequal cluster sizes, few sites, repeated measures, and other complex designs require dedicated statistical calculation; the design effect cannot be mechanically applied to all individually randomized within-site trials. The number of independent clusters is also critical to power.

Rare safety events and subgroups usually require different sample-size rationale. A study powered for a functional primary endpoint is insufficient to exclude rare serious events. Adaptive modifications must be planned in advance and preserve statistical validity; they do not mean changing sample size or endpoints arbitrarily after seeing interim results (FDA, 2016, Adaptive Designs).

### 5. Endpoints and Clinical Importance

| Level | Example metric | Cannot replace |
| --- | --- | --- |
| Technical | AUC, recording validity, false triggers, latency | Clinical improvement |
| Task | Correct characters/minute, task success, level of assistance | Independent daily use |
| Functional | FMA-UE, ARAT, communication and activity ability | Quality of life for all patients |
| User | SUS, workload, actual use, and caregiving burden | Objective safety |
| Safety | AE, SAE, deficiencies, actual exposure | Overall risk-benefit |

A primary outcome must prespecify the instrument, direction, timing, analysis population, and intercurrent events. Statistical significance does not necessarily reach a clinically important difference; MCID also varies with disease course, population, scale, and definition. Multiple confirmatory endpoints, time points, or comparisons require a prespecified multiplicity strategy. Subgroup and mechanism analyses should be clearly labeled exploratory.

### 6. Missing Data, Withdrawal, and Analysis Populations

Intention-to-treat emphasizes comparison by randomized assignment but does not automatically resolve missing data. Per-protocol analysis may introduce selection bias; noninferiority and similar settings require specifically defined analysis populations and consistency. Distinguish among not randomized, not treated, device failure, nonevaluable, withdrawal, loss to follow-up, and death.

Mixed models and multiple imputation require explicit assumptions. If the outcome is missing depending on its own unobserved value, the conventional MAR assumption may not hold. Sensitivity analysis should explore the robustness of the same estimand under reasonable alternative assumptions, not select the most significant result after the fact. Deleting patients whose devices were unusable can overestimate usability and functional effect. Cases such as death, after which the outcome is no longer defined, must be considered separately.

## Implementation Process and Key Parameters

### 1. Multicenter Organization

1. Fix the clinical question, study phase, estimand, risks, and ethical conditions.
2. Clarify the coordinating center, site investigators, data management, statistics, device support, and safety-review responsibilities.
3. Develop the clinical investigation plan (CIP), statistical analysis plan (SAP), registration, data dictionary, and configuration baseline.
4. Review site qualifications, personnel training, assessment consistency, and randomization implementation.
5. Record actual interventions, protocol deviations, device changes, missing data, and all reportable events.
6. Establish site monitoring and, where appropriate, independent data monitoring based on risk; handle major risks through approved procedures.
7. After database lock, analyze and report complete sites and denominators according to the prespecified analysis and sensitivity analyses.

SPIRIT 2025 supports reporting of randomized trial protocols and CONSORT 2025 supports reporting of results; neither is a compliance certification or a substitute for GCP (SPIRIT–CONSORT, 2025). ISO 14155:2026 is a formal new edition; recognition and transition in each region must be checked separately.

### 2. Unified Data and Permitted Variation

| Category | Must retain |
| --- | --- |
| Site | Qualification, training, case counts, and staff experience |
| Subject | Baseline, disease course, other care, visits, and withdrawal |
| Device | Model, firmware, software, model, features, and actual output |
| Intervention | Planned and actual training sessions, duration, assistance, feedback, and reasons for stopping |
| Timing | Visit windows, sampling, and actual event times |
| Outcome | Instrument, score, blinding, denominator, missing data, and safety |
| Changes | Protocol, configuration, site, and model updates and approvals |

Over-standardizing hardware may reduce real-world representativeness; if configuration variation is permitted, clarify whether it falls within the intended use and record it in the analysis. Algorithm online adaptation and adaptive clinical trial design are not the same concept. The scope of model updates and the supporting evidence should be predefined.

## Performance Evaluation and Quality Control

Present screening, randomization, actual treatment, follow-up, and analysis denominators for each site; report between-group effects with confidence intervals and do not use "one group significant, the other not" in place of a direct between-group test. Risk-related events must be handled promptly without waiting for statistical completion.

| Dimension | Check |
| --- | --- |
| Internal validity | Randomization, concealment, control, blinding, contamination, and missing data |
| Execution | Site training, device versions, treatment, and real tasks |
| External validity | Patients, environments, sites, and exclusion conditions |
| Data | Source records, scoring consistency, audit, and missing data |
| Statistics | Estimand, power, sites, multiplicity, and sensitivity |
| Safety | Event classification, exposure, withdrawal, and risk control |

Inter-rater consistency across sites may use an appropriate ICC or other method, specifying the model, single/average measures, and absolute-agreement/consistency definition. Centralized monitoring can detect missing data, inconsistent device versions, and abnormal event reporting, but a site must not be excluded merely because its effect was not as expected.

## Relationship to Brain-Computer Interfaces

Rehabilitation BCI must attend to natural recovery, training dose, and clinical function; implanted communication focuses on independent communication, long-term usability, and procedure risks; stimulation closed loops further require evidence of real output, neurophysiology, and safety. Public benchmarks, SUS, clinical safety, and clinical effectiveness should be maintained separately; none may replace the others.

## Representative Studies and Reproduction Information

(Frolov et al., 2017, Front Neurosci) reported a multicenter exoskeleton rehabilitation trial with 74 stroke participants (BCI 55, control 19), 10 training sessions of at most 40 min each; in the intervention group movement was coupled to motor-imagery EEG, while in the control group movement was independent of EEG. Both groups improved, and the abstract reported significant within-group changes in grasping and pinching subscales for the BCI group. Figure 3 shows the proportion reaching a clinically important difference. Within-group significance alone cannot prove a between-group effect; the full-text between-group estimate, losses to follow-up, and randomization method await verification. Registration NCT02325947. The complete PubMed abstract and figure caption were verified; no recomputation was performed.

(Med trial, 2024, PMID 38642555) used randomization, open label, blank control, and blinded outcome assessment across 17 centers in China. The primary endpoint was the between-group difference in FMA-UE improvement at month 1 after randomization. The design uses a clinical rating scale rather than algorithmic accuracy as the primary outcome. Journal index, abstract search, and DOI were verified; direct full-text access failed, so unconfirmed sample size, effect size, and adverse events are not filled in. Author fields await verification; the unique PMID is used for identification.

Standards and guidelines were verified only against official release pages and accessible public content; no claim is made to have read authorized standards or guideline texts page by page. Formulas and design matrices synthesize general statistical principles and BCI scenarios.

## Applicability Limits and Failure Conditions

- Multicenter does not automatically eliminate site and patient differences.
- Individual and cluster randomization must not mix sample-size methods and models.
- Open-label designs must distinguish actual operational bias from outcome-assessment bias.
- Clinical function, technical performance, subjective use, and safety evidence are independent.
- Technical failures, withdrawals, and missing data must not be silently deleted.
- Within-group significance, exploratory subgroups, and clinically important differences cannot replace confirmatory between-group effects.

To be supplemented: indication-specific CIP/SAP, site and individual variance, full text and raw results of the 2024 trial, formal standard clauses and jurisdictional recognition, and independent safety-monitoring plans. No clinical trial was conducted and no raw data were recomputed.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Adverse Events and Risk-Benefit Assessment|Adverse Events and Risk-Benefit Assessment]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Long-Term Implant Reliability Testing|Long-Term Implant Reliability Testing]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Public BCI Dataset Selection and Evaluation Protocols|Public BCI Dataset Selection and Evaluation Protocols]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/System Usability Scale (SUS) and User Interviews|System Usability Scale (SUS) and User Interviews]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Medical Device Usability Engineering and Human Factors Validation|Medical Device Usability Engineering and Human Factors Validation]]. Actual archiving and backlink targets await verification.

## References

| In-text citation | Author/body, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| (ISO, 14155:2026) | ISO. Clinical investigation of medical devices for human subjects — Good clinical practice | 2026 | <https://www.iso.org/standard/14155> | International standard | Official catalog; full clauses not obtained |
| (FDA, 2013, Pivotal Clinical Investigations) | FDA. Design Considerations for Pivotal Clinical Investigations for Medical Devices | 2013-11 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/design-considerations-pivotal-clinical-investigations-medical-devices> | Regulatory guidance | Official release page; not read page by page |
| (FDA, 2021, Implanted BCI) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation — Non-clinical Testing and Clinical Considerations | 2021-05 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing> | Regulatory guidance | Official release page; applicable to implanted BCI |
| (ICH, 2019, E9(R1)) | ICH. Addendum on Estimands and Sensitivity Analysis in Clinical Trials | 2019 | <https://ich.org/guidelines/e9-r1/> | Statistical guidance | Release page; estimands and sensitivity analysis |
| (FDA, 2016, Adaptive Designs) | FDA. Adaptive Designs for Medical Device Clinical Studies | 2016 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/adaptive-designs-medical-device-clinical-studies> | Regulatory guidance | Release page; prespecified adaptive modifications |
| (SPIRIT–CONSORT, 2025) | SPIRIT–CONSORT Group. SPIRIT 2025 and CONSORT 2025 Statements | 2025 | <https://www.consort-spirit.org/published-statements> | Reporting guidance | Formal publication entry |
| (Frolov et al., 2017, Front Neurosci) | Frolov AA et al. Post-stroke Rehabilitation Training with a Motor-Imagery-Based [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]]-Controlled Hand Exoskeleton: A Randomized Controlled Multicenter Trial | 11:400 | <https://doi.org/10.3389/fnins.2017.00400> | Original human study | Complete PubMed abstract and figure caption; no recomputation |
| (Med trial, 2024, PMID 38642555) | Rehabilitation with brain-computer interface and upper limb motor function in ischemic stroke: A randomized controlled trial | Med, 2024-06-14 | <https://pubmed.ncbi.nlm.nih.gov/38642555/>；<https://doi.org/10.1016/j.medj.2024.02.014> | Original human study | Indexed abstract; 17 centers, design, primary endpoint; full text restricted |
