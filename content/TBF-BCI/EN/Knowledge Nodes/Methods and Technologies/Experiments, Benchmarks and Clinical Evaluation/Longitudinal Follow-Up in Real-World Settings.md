---
publish: true
type: method
title: Longitudinal Follow-Up in Real-World Settings
description: For long-term real-world use of brain-computer interfaces, establish longitudinal cohorts, exposure and device-version records, multi-source data quality management, clinical and patient-important outcomes, safety monitoring, and analysis of loss-to-follow-up bias, in order to evaluate functional continuity and risk-benefit under real-world conditions.
aliases:
- Longitudinal real-world follow-up
- Real-world longitudinal study
- Real-world data
- Real-world evidence
- BCI home-use follow-up
- Real-world longitudinal research
review_status: needs_review
agent: GPT-6.2
---

# Longitudinal Follow-Up in Real-World Settings

> **One-sentence introduction:** Longitudinal follow-up in real-world settings continuously records patient status, device use and changes, functional benefit, burden, and adverse events in actual use contexts, evaluating the actual performance of brain-computer interfaces over time and forming real-world evidence under clearly stated design, data-quality, and bias conditions (FDA, 2025, RWE Guidance; AHRQ, 2020, Registry Guide; Vansteensel et al., 2024, NEJM).

## Quick Understanding

In the laboratory, BCI tasks are often arranged by researchers, devices are installed by professionals, models are calibrated, and support is available at any time. In the home, community, or routine clinical work, users may change how they use the system because of fatigue, disease course, environmental changes, caregiving resources, device setup time, network status, maintenance needs, and alternative communication tools. Reduced long-term use does not necessarily mean physical device failure, and increased use does not necessarily mean improved technical performance: it may mean that other tools have become less suitable.

The core of real-world longitudinal follow-up is not simply extending experiment duration, but continuously observing the joint changes of the **patient–device–environment–support–functional outcome** chain. Distinguish implant duration, observation time, actual use time, opportunities when use was needed, effective functional time, and duration of clinical benefit.

Real-world data (RWD) are data relating to patient health status and/or the delivery of health care routinely collected from a variety of sources; real-world evidence (RWE) is clinical evidence derived from analysis of RWD fit for a given research question. Device logs alone are not already-established clinical evidence. FDA's December 2025 revised device RWE guidance updated recommendations for using such data in regulatory decisions and superseded the 2017 guidance of the same name (FDA, 2025, RWE Guidance).

## Method Objectives and Applicability

Applicable to BCI home trials, extended follow-up of clinical studies, community-use cohorts, chronic implantation studies, device registries, and postmarket studies. Can evaluate noninvasive EEG-assisted communication, implanted language and motor interfaces, rehabilitation devices, sensory-feedback systems, and therapeutic closed-loop systems. Different approaches require different clinical outcomes and risk assessments; no uniform follow-up frequency, use requirement, or treatment parameter is prescribed.

| Research objective | Main observation target | Interpretive boundary |
| --- | --- | --- |
| Actual adoption | Initiation, completion of training, continued use, discontinuation, and reasons | Does not directly prove clinical benefit |
| Independent use | Real tasks, permitted assistance, setup, and maintenance | Absence of researchers does not equal no caregiving needed |
| Functional continuity | Actual communication, movement, therapy, or activity ability | Different tasks and alternatives must be considered separately |
| Device availability | Available time, failures, calibration, repairs, and versions | Distinct from whether the patient is willing or needs to use |
| Safety | Adverse events, actual exposure, follow-up, and device deficiencies | No reports do not mean no events |
| Clinical comparison | Outcomes of a use strategy relative to existing treatment or assistive tools | Nonrandomized data require bias control |
| Lifecycle | Changes in disease, user ability, support, alternatives, and retirement | A single case cannot establish population average effects |

The AHRQ registry guide describes a registry as an organized system that uses observational methods to collect uniform data for a specified population and purpose (AHRQ, 2020, Registry Guide). Registries, prospective cohorts, and routine data analysis are not the same design. Real-world device studies may also use randomization or embedded pragmatic clinical trials, so not all RWE should be treated as single-arm observational results.

This article is a research-method node, not a specific device follow-up protocol, medical advice, or regulatory submission document. Actual decisions involving patient safety, implantation, and treatment changes must be made by professional clinical teams under approved protocols; use is not validated by deliberately causing device failure in patients.

## Basic Principles

### 1. Time Zero, Observation Windows, and Study Objects

A longitudinal study must first define the target population and time zero. For BCI there may be multiple time origins: screening, consent, implantation, first successful recording, discharge, device delivery, first independent use, and product version upgrades. Different time origins answer different questions.

| Time origin | Reasonable question | Potential bias |
| --- | --- | --- |
| Consent or enrollment | Entire process from study participation to actual benefit | Must include those who never used the device and those who withdrew |
| Implantation | Post-implant technical, clinical, and safety changes | Does not cover pre-implant screening and decision process |
| First home use | Realistic adoption after entering the home phase | Excludes those who never reached the home phase |
| First achievement of functional criterion | Maintenance duration among those who acquired a specific ability | Conditional population, not representative of all users |
| Version change | Functional and risk changes under a defined configuration | May be confounded with disease course and support changes |

Example: if the final independent users are defined as the "user group" and their survival or functional duration is counted from the initial enrollment date, those individuals must first survive until the point of independent use, which can create immortal time bias. Eligibility, strategy assignment, and start of follow-up should be aligned to the same scientific question. The target-trial emulation framework explicitly emphasizes these design conditions (Hernán & Robins, 2016, Am J Epidemiol).

Actual observation time should also distinguish planned visits from the time data were truly obtained; calendar time, time since implantation, and disease-course time may all matter. Periods without logs must not be treated as completed follow-up.

### 2. Denominators for Use, Availability, and Need Opportunities

Daily device activity has at least the following states: needed and successfully used, needed but unavailable, able to use but chose not to, no need for use, and unknown status. These states cannot be determined from power-on logs alone; complementary information from interviews, diaries, tasks, and actual device state is needed.

Let $T_{\rm need}$ be the confirmed time of planned or needed use in an observation period, of which $T_{\rm avail,need}$ meets prespecified functional criteria. Availability under need can be defined as

$$
A_{\rm need}=\frac{T_{\rm avail,need}}{T_{\rm need}}.
$$

This requires a reasonable measure of needed time. Knowing only that a device was powered on cannot establish real need or independent usability. For a patient who may need only brief communication each day, not using the device all day does not mean it is unusable; if the user cannot activate it when an emergency arises, that may have important consequences even with high cumulative use hours.

The actual use proportion $U=T_{\rm used}/T_{\rm observed}$ may also be defined; its meaning changes with the denominator (full calendar time, expected opportunities, or completed visits). On a per-day basis:

- Actual hours of use per day.
- Days with use records / days with confirmable observation.
- Effective functional hours per day versus setup, calibration, and waiting time.
- Missed opportunities among needed uses (if reliably observable).
- Days with unknown or missing telemetry, reasons, and device state.

For a fictional 30-day observation with use recorded on 12 days, confirmed nonuse on 10 days, and no valid logs on 8 days, the recorded-use proportion over the whole period is 12/30 = 40%, and among days with known status it is 12/22 ≈ 54.5%. If unknown days could equally be use or nonuse days, the simple bounds for the proportion of use days over the full observation are 40%–66.7%. These numbers answer different questions, and the most favorable denominator must not be selected as the sole report. This example assumes known days are correctly classified and does not represent any actual BCI data.

### 3. Patient-Important Outcomes and Real Tasks

| Level | Observation metric | Evidence it cannot replace |
| --- | --- | --- |
| Neural and technical | Channel quality, noise, decoding, and actual execution | Patient-important benefit |
| Task | Correct characters, successful communication, target acquisition, assistance level | Long-term real-world independence |
| Activity and participation | Independent calling, communication with family, participation in activities | Causal effect of clinical treatment |
| Use experience | SUS, fatigue, sense of control, trust, accessibility | Safety-critical task validation |
| Support burden | Setup, calibration, remote support, caregiving time | Patient satisfaction |
| Safety and discontinuation | AE, deficiencies, reasons for stopping, and follow-up outcomes | All unobserved risks |

For communication BCI, tasks may be copy-spelling, free expression, initiating calls, real conversation, or continuous home use. Copy tasks have checkable targets, but free communication is closer to real-world value; their ground truth and error definitions differ. Consider error correction, waiting, task abandonment, backup tools, and communication partners, rather than reporting only the fastest speed on successful trials.

For motor or rehabilitation BCI, record actual tasks, assistance required, real training dose, other rehabilitation, and activity ability; a single neuromodulation response does not equal long-term clinical improvement. If patient-reported outcomes (PRO) are used, choose instruments suitable for the population and purpose, and record language version, self-report, assistance, and proxy reporting. Disease progression may change the ability to answer; provide appropriate alternative communication so that those unable to respond through BCI are not excluded.

### 4. Dynamic Human–Machine Systems and Multistate Trajectories

States of long-term real use may include:

`Not started → In training → Independent / assisted use → Temporarily unavailable → Recovery or changed use pattern → Permanent discontinuation / withdrawal / death`

This sequence is illustrative, not a mandatory path for every patient. Some states can be revisited repeatedly; at the same time point a patient may have declining clinical function and a well-functioning device. Clinical, device, use, and observation states should be coded separately rather than collapsed into a single "failure" variable.

Let $X_i(t)$ be the prescribed state of participant $i$ at time $t$. The time spent in state $j$ during an observation window is

$$
T_{ij}=\int_{t_0}^{t_1}I\{X_i(t)=j\}\,dt.
$$

In practice states are usually observed only at log events or visits; the state between two observations must not be assumed constant without justification. Interval gaps, telemetry interruptions, and clinical events should be flagged separately. If only first discontinuation is studied, the applicability of survival or competing-risk methods should be assessed; if repeated unavailability and recovery are of interest, consider recurrent-event or multistate models. See [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Long-Term Implant Reliability Testing|Long-Term Implant Reliability Testing]] for specific survival estimation.

The same user may use multiple BCI modes, external inputs, and backup assistive tools. Functional change cannot be attributed to hardware alone: disease course, training, algorithms, environment, and caregiving may all change. For example, in a 2024 implanted-communication BCI follow-up case, use first increased as eye-tracking tools gradually failed, then decreased when brain-signal control was no longer reliable (Vansteensel et al., 2024, NEJM). That explanation cannot be obtained from changes in use time alone.

### 5. Data Sources and Multi-Source Cross-Verification

| Data source | Strength | Main bias or limitation |
| --- | --- | --- |
| Device logs | High temporal density; linkable to versions and operating state | Powered-off, offline, and unuploaded periods invisible; need and intention not directly observed |
| Study/clinical visits | Standardized functional and medical evaluation | Sparse in time; setting differs from daily use |
| Electronic health records | Clinical events and care processes | Cross-institution gaps; coding and practice variation |
| Patient diaries and PRO | Actual value, difficulties, experience, and needs | Recall, response burden, and missingness |
| Caregiver records | Real support, setup, and daily collaboration | Proxy view differs from self-report |
| Support/repair records | Failures, maintenance, versions, and actual recovery | Only covers reported problems or those entering support channels |
| Interviews and observation | Explanations of use changes and unforeseen needs | Do not directly estimate population rates or causal effects |

Establish a controlled identity, device identity, version, and time mapping shared across sources. For conflicting data, such as a patient reporting inability to use on a day when device logs show operation, retain the original records and check whether the device actually completed tasks; logs must not automatically override patient experience.

Real-world data quality should be judged by fitness for the specific research question, not only by field-completeness rates. FDA's 2025 formal guidance emphasizes evaluating whether RWD can produce evidence of sufficient quality to support regulatory decisions for medical devices (FDA, 2025, RWE Guidance). Relevance, reliability, measurement validity, provenance, completeness, traceability, and study design should therefore be reviewed; this node is a general methods synthesis and does not transcribe the guidance text clause by clause.

### 6. Longitudinal Trends and Hierarchical Models

For a continuous outcome with repeated measures, consider

$$
Y_{ij}=\beta_0+\beta_1t_{ij}
+\boldsymbol{\gamma}^{\mathsf T}X_{ij}
+b_{0i}+b_{1i}t_{ij}+\epsilon_{ij}.
$$

Here $Y_{ij}$ is the outcome for participant $i$ at observation $j$, $t_{ij}$ the defined time, $X_{ij}$ covariates, and $b_{0i},b_{1i}$ random effects for individual intercept and slope. Applicability depends on the outcome, number of individuals, observation distribution, residuals, and missingness assumptions. If there are staged learning phases, nonlinear disease course, or device replacement, piecewise or nonlinear models may be prespecified, but high-degree fitting must not mask the large uncertainty of sparse data.

Binary success per session, event counts, use time, and bounded scales require matched statistical models and data denominators. Multiple devices, sessions, and centers form nested or crossed hierarchies; thousands of keystrokes, sessions, and electrodes must not be treated as thousands of independent subjects. Individual longitudinal trajectories are especially important in very small-sample BCI studies, and both per-person change and the full observation range should be reported.

For event counts, risk time can be used as an offset in an appropriate Poisson or negative binomial model, for example

$$
\log E[N_i\mid X_i]=\log T_i+\beta_0+\beta^\mathsf T X_i.
$$

Here $N_i$ is the specified event count and $T_i>0$ the corresponding risk time. Overdispersion, recurrent events, heterogeneity, and competing events require further checks. "Events per implant-year" without actual risk time may be unsuitable for events that can occur only during active use.

### 7. Informative Missingness, Loss to Follow-Up, and Withdrawal

Missingness in real settings is often related to use barriers and health status: logs may be absent when a device fails, patients with severe ALS may be unable to complete the original scale, and those who withdraw may be precisely those benefiting less from the device. Thus "sessions with data" and "all expected use periods" do not necessarily have the same distribution.

Distinguish:

| Situation | Appropriate record |
| --- | --- |
| Confirmed no need or unwillingness to use | Observed behavior, not missing log data |
| Need but unable to use | Functional or availability outcome, retaining the real reason |
| Device offline / logs not uploaded | Data state unknown; check actual use |
| Unable to complete assessment | Record ability, health, or technical reason |
| Voluntary withdrawal or loss to follow-up | Retain time, reason, and any information still obtainable |
| Death or irreversible termination | Handle competing events or outcome no longer defined, per outcome definition |

MCAR, MAR, and MNAR are assumptions about the missingness process, not labels that can be assigned automatically from the missingness rate. Multiple imputation, mixed models, and inverse-probability weighting all rely on specific assumptions; a method name alone cannot establish that bias has been eliminated.

If $R_i$ indicates whether an outcome was observed and $\pi_i=P(R_i=1\mid H_i)$ is the observation probability estimated from observed history $H_i$, then under suitable exchangeability, positivity, and correct-model conditions, normalized inverse-probability weighting can be illustrated as

$$
\hat\mu=\frac{\sum_i R_iY_i/\hat\pi_i}{\sum_i R_i/\hat\pi_i}.
$$

For longitudinal processes, weights must be designed from the history and retention probability at each time point; the single-time expression above must not be used directly as the whole follow-up model. If a class of patients is almost certain to be unobserved thereafter, weights can be highly unstable; truncation changes the estimate and the bias trade-off. Missingness depending on unobserved outcomes still requires sensitivity analysis and an explicit statement of nonidentifiability.

Death deserves special attention: if the study concerns communication ability while alive, a communication scale after death is not an ordinary missing value. Depending on the estimand, consider a survival–function composite outcome or survivor-centered descriptions. Different choices answer different clinical questions; zero or last-observation values must not be arbitrarily filled in.

### 8. Observational Comparisons and Causal Inference

Real-world follow-up can be descriptive or can support comparative effectiveness research. Descriptive questions include "who continues using and why people stop"; comparative questions include "under defined indications and support conditions, what is the functional outcome of one BCI use strategy versus another assistive strategy". The latter requires stronger identification conditions and an independent design.

Target trial emulation (Hernán & Robins, 2016, Am J Epidemiol) requires specifying the ideal trial first and then explaining how observational data correspond to its components. The following working matrix can be used:

| Ideal trial element | Requirement for observational data |
| --- | --- |
| Eligibility | Eligibility information confirmable at time zero |
| Comparison strategies | Clearly defined, actually available BCI or alternative strategies |
| Strategy assignment | Observational selection mechanism, baseline confounding, possible noncomparability |
| Follow-up | Same reasonable time origin and observation window |
| Outcome | Same measurement instrument, timing, and event adjudication |
| Estimand | Specified comparison, population, intercurrent events, and summary measure |
| Analysis | Adjustment method, missing data, sensitivity, and identification assumptions |

Disease severity, visual or motor function, caregiving resources, and patient preference may influence both device choice and subsequent outcomes (confounding by indication). Model updates, assistance levels, and actual use volume also change over time and may be affected by prior treatment or outcomes. Simply regressing away these variables can sometimes change the target effect or introduce additional bias. Appropriate causal diagrams and estimands are needed to distinguish confounders, mediators, and selection variables; methods suitable for time-varying confounding should be considered when necessary.

No propensity score, matching, or weighting can eliminate unmeasured confounding or compensate for lack of common support in the target population. If a device is given only to patients of a certain severity and others have no chance of receiving it, the comparison may lack positivity. Statistical adjustment must not be used to automatically claim evidence strength equivalent to a randomized trial.

### 9. Safety and Lifecycle Evaluation

Risks of real use include actual device failure, clinical events, false triggers, maintenance burden, data-security problems, and the consequences of losing a necessary assistive tool. Events should be linked to the patient, device, version, actual exposure, and risk controls; a device deficiency is not the same as a clinical AE, and seriousness, relatedness, and expectedness should be recorded separately.

Long-term device support and exit are special issues. Patients may become increasingly dependent on a BCI; withdrawal of research support, discontinuation of external hardware maintenance, termination of network services, or disease progression may all affect actual use. Approved research and product lifecycle plans should specify applicable maintenance, follow-on clinical support, exit arrangements, alternative tools, and data-retention arrangements. Actual clinical management is decided by professional teams; follow-up methodology cannot replace clinical safety decisions.

## Implementation Process and Key Parameters

### 1. Follow-up design

1. Clarify the research objective, target population, device indication, time zero, primary outcome, estimand, and scope of evaluation.
2. Specify the study design: prospective cohort, retrospective analysis of existing data, registry, clinical-trial extension, or a suitable real-world comparison.
3. Define metrics and corresponding denominators for use, independence, function, maintenance, risk, and discontinuation.
4. Develop the visit and data-collection plan, considering disease progression, setting, participation burden, and accessibility.
5. Establish a common data dictionary and time linkage across device logs, clinical assessments, user reports, and support records.
6. Collect data during actually authorized use, recording device changes, support, abnormalities, and unknown periods; clinical events are handled promptly.
7. Evaluate longitudinal trends, missingness, heterogeneity, and sensitivity according to the prespecified statistical plan; retain failures and withdrawals.
8. Produce a traceable report and update risks, device design, and follow-on studies based on actual evidence and applicable procedures.

The AHRQ registry guide helps define registry objectives, outcomes, operations, and analysis. STROBE provides a reporting checklist for observational studies such as cohorts, covering setting, enrollment, follow-up, bias, and statistics (STROBE, Cohort Checklist). Report completeness does not mean an observational study is automatically unbiased.

### 2. Follow-up schedule (illustrative)

The following is a project-planning structure, not a clinically required visit frequency; actual dates are determined by the approved protocol, disease course, risks, and device indication.

| Phase | Recommended assessment content |
| --- | --- |
| Baseline | Patient function, existing assistive methods, real needs, support environment, device and model configuration |
| Initial use/training | Ability to start using, setup and training, independent ability, technical failures, and reasons for not advancing |
| Home/daily use | Actual use, need, tasks, burden, logs, failures, support, and versions |
| Periodic reassessment | Standardized function, PRO, clinical status, long-term trends, and changes in actual use |
| Event-triggered visit | Approved evidence of failures, clinical events, changes, and recovery |
| Stopped or terminated observation | Reasons for stopping, actual function, medical outcome, support, and follow-on plan |

Fixed-time reassessment and event-triggered reassessment can have different selection mechanisms; for example, visit frequency may increase when a device develops problems, so visit means cannot directly represent the whole period of actual use. Differences between planned and actual visits should be retained.

### 3. Data structure and time linkage

| Data entity | Key fields |
| --- | --- |
| participant | Controlled identity, site, enrollment, baseline, disease course, and target use |
| device\_epoch | Device, implant/delivery time, hardware/firmware/model, configuration, end, and reason |
| session | Use start/end, task, state, independence, permitted and additional help |
| opportunity | Needed or planned opportunity, availability, actual use, completion, and unknown |
| assessment | Instrument, version, visit, score, administrator, self/proxy report, and missingness |
| support\_event | Setup, failure, maintenance, remote assistance, actual recovery, and responsible role |
| adverse\_event | Event ID, medical description, seriousness, relatedness, exposure, outcome, and adjudication |
| followup\_status | Alive, withdrawal, unreachable, lost to follow-up, stopped use, observation period, and reason |
| provenance | Source, original time, version, quality flag, revision, and review record |

A participant may be linked to multiple device epochs and a large number of sessions; records for different versions must state their validity periods. Log timestamps must specify whether they represent physical sampling, device recording, or upload time; actual use duration must not be computed directly from network upload times. When patient reports and device times are uncertain, match at an appropriate granularity and retain information that cannot be matched.

### 4. Data governance and burden

Follow-up should collect only information relevant to research objectives, medical safety, and lawful use; continuous neural data, generated text, or life logs must not be indiscriminately included in the research database. Identity mapping should be independently controlled, and research exports should retain necessary version and anonymized/pseudonymized information. Neural data and rare-disease information that could be reidentified require applicable data-protection and ethical arrangements. Revocation of permission, withdrawal, retention, and deletion should follow the approved protocol and applicable law.

Collection methods may themselves change real behavior (for example, frequent reminders to use the device or requests to complete extra tasks each day). Record reminders, help from trial staff, compensation, study arrangements, and actual participation burden, distinguishing natural use from use under study requirements.

## Performance Evaluation and Quality Control

### 1. Follow-up completeness and usable data

If $N_{\rm due}$ visits are due per protocol and $N_{\rm complete}$ have obtained the required primary data, completeness is $N_{\rm complete}/N_{\rm due}$. Visits no longer applicable after death, early withdrawal, and unobtainable outcomes must be defined by prespecified analysis rules; the denominator must not be arbitrarily reduced to improve completeness. Report the number of subjects, number at risk, number observed, missing data, and reasons at each time point.

Also report device telemetry coverage, expected versus actual data, log status, cross-source consistency, time matching, and unknown intervals. A high upload rate cannot prove no missed clinical events, and a high visit rate cannot prove complete data on daily device use.

### 2. Matrix of real functional and safety metrics

| Dimension | Suggested metrics |
| --- | --- |
| Adoption and retention | Enrollment-to-use flow, continued use at each time point, reasons for stopping |
| Actual use | Use days, duration, need opportunities, tasks, and unknown states |
| Function | Real task success, clinical and patient-important outcomes, change and interval |
| Independence | Setup and use assistance, caregiving time, dependence on support personnel |
| Device reliability | Temporary/persistent unavailability, calibration, failure, repair, and recovery |
| Clinical safety | AE, SAE, deficiencies, actual exposure, and follow-up |
| Experience and burden | SUS, suitable PRO, interview themes, and use barriers |
| Evidence quality | Denominator, missingness, versions, data sources, and bias |

Individual trajectories and clinical context should be preserved so that averages do not conceal those who stopped using. For task results reported only among completers, the numbers of all enrolled and unable-to-use individuals must also be shown. Metrics from different sources cannot be converted directly: SUS is not the probability of continued real use, and use time is not improvement in quality of life.

### 3. Analysis and reporting review

- Is the scientific question consistent with the cohort and time zero?
- Do denominators include prespecified failures, nonuse, and missingness?
- Is data quality sufficient to support the defined clinical outcome?
- Are actual configurations and changes traceable?
- Are users, devices, sessions, and times analyzed at the correct statistical level?
- Have informative loss to follow-up, competing events, confounding, and selection been reviewed?
- Are clinical and functional meaning, events, and uncertainty reported together?
- Is the evidence boundary between descriptive observation and causal inference explicit?

For multicenter registries, also evaluate differences in site reporting sensitivity, personnel, actual device configuration, and support conditions. When data-source conflicts or large unknown intervals occur, retain review records and present the range over which conclusions can vary through reasonable sensitivity analyses. Fictional real-world statistical results must not be generated when actual data are unavailable.

## Relationship to Brain-Computer Interfaces

Longitudinal follow-up in real-world settings links offline algorithms, online tasks, long-term device performance, and patient-important benefit. It can reveal preparation burden, dependence on support, disease changes, failure of alternative tools, interruptions in use, and lifecycle problems that are hard to observe in the laboratory. Especially for progressive neurological disease, whether the device itself keeps working and whether the user can still generate reliable control signals are different questions.

Division of labor with [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Long-Term Implant Reliability Testing|Long-Term Implant Reliability Testing]]: the latter mainly studies survival of the device and neural interface function, while this node emphasizes patients, devices, support, and real function in real-world settings. Division of labor with [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Multicenter Clinical Trial Design|Multicenter Clinical Trial Design]]: the latter focuses on assignment, control, and confirmatory design, while this node focuses on longitudinal observation, real use, and observational bias; randomized trials can also be conducted in real-world settings, so the two are not mutually exclusive. Together with [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/System Usability Scale (SUS) and User Interviews|System Usability Scale (SUS) and User Interviews]] and [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Adverse Events and Risk-Benefit Assessment|Adverse Events and Risk-Benefit Assessment]], it maintains evidence on patient experience, clinical safety, and real value.

## Representative Studies and Reproduction Information

### 1. 2018 noninvasive EEG BCI home-use cohort

(Wolpaw et al., 2018, Neurology) studied home use of an EEG BCI in patients with advanced ALS, with observation up to 18 months. The original study showed clear screening and withdrawal between recruitment and actual home use; successful users must not be the only ones observed.

| Verified information from the original study | Correct interpretation |
| --- | --- |
| 42 people consented | Denominator of the initial study flow |
| 39 met criteria, 37 underwent BCI use assessment | Does not mean all 37 entered home use |
| 14 completed the corresponding training and entered a phase without researchers present | A conditional group of home users |
| 12 left because of death or rapid disease progression, 6 because of reduced interest | The authors used the initial 42 as the denominator for related percentages; not all can be attributed to device failure |
| Mean 73% accuracy (SD 11%) on copy-spelling during home-use days | Performance on a specific observed use task, not the communication success proportion for all enrolled |
| Paired comparison p=0.44 for accuracy on four independent sessions each at start and end | No significant change found; does not prove no decline or statistical equivalence |

The original paper notes the presence of home-use training and support and does not provide evidence that BCI clearly improved quality of life. Here "independent" means no researcher on site and does not exclude caregiver support. Journal abstract search and PMC HTML search of relevant body text were verified; direct PubMed/PMC full-text access was restricted. Per-patient use trajectories, withdrawal times, actual assistance, and all quality-of-life data were not recomputed.

### 2. Nearly seven-year home-use lifecycle of a 2024 implanted communication BCI

(Vansteensel et al., 2024, NEJM) reports long-term home use of an implanted communication BCI in one participant with advanced ALS; earlier results of this case were published in 2016. This round used the abstract, figure captions, and searchable body text of the 2024 long-term study:

- As eye-movement control gradually deteriorated, home BCI use increased and took on a more important communication role.
- About six years after implantation, use gradually decreased and eventually stopped when control was no longer reliable.
- The study found no clear sign of technical failure; reduced neural signal amplitude and progressive atrophy on imaging were observed.
- The authors considered disease-related neurodegeneration a possible explanation for loss of function, while explicitly acknowledging other possible explanations.

This is a single-person longitudinal case, not the average lifespan of all implanted BCI, confirmation of a disease mechanism, or an independent clinical control. Its Fig. 1 separately shows other communication methods, average daily home-use time per month, and click-task accuracy at study visits; the three cannot be interchanged. Fig. 2 also records electrode and configuration changes, showing that follow-up cannot assume a constant technical state throughout the period.

Formal publication date 2024-08-15, DOI 10.1056/NEJMoa2314598, registration NCT02224469. The complete PubMed abstract and figure captions and searchable NEJM/PMC body text were verified; direct journal full-text access was restricted. Unverified specific monthly use durations were not read from images, and no independent recomputation was performed. The 2016 initial report and 2024 long-term report concern the same case and must not be counted as two independent human samples.

### 3. Long-term implant recording evidence versus real use

(Hahn et al., 2026, Nat Med) performed a retrospective neural-recording and motor-decoding analysis of the first 14 BrainGate participants, 20 arrays, and 2,289 recording sessions, with a maximum recording period of about 7.3 years. It provides important long-term technical evidence, but recording sessions are not daily home-use time per patient, nor equivalent follow-up of quality of life or clinical benefit.

The formal paper was published 2026-11-26; the formal abstract and data-repository record were verified. This node does not count these participants together with related BrainGate safety reports as independent cohorts, nor infer real independent-use probability from technical recording duration.

### 4. Real-world research methods and regulation

(FDA, 2025, RWE Guidance) — the official release page confirms that the formal December 2025 version supersedes the 2017 guidance of the same name. The HTML release record was verified; the formal PDF was not read page by page, and regulatory acceptability for a specific device was not evaluated. (AHRQ, 2020, Registry Guide) — the official NCBI Bookshelf provides chapters on registry design, operation, and outcome analysis; this node is organized from the catalog and selected public content and does not claim a full-book review. (Hernán & Robins, 2016, Am J Epidemiol) — the formal bibliographic record and public abstract support the target-trial emulation framework; the statistical expressions are a general methods synthesis, and no actual causal analysis was performed. STROBE is a reporting framework and cannot replace study-specific quality or causal-identification arguments.

## Applicability Limits and Failure Conditions

- Large volumes of real-world data do not imply a representative study population or data sufficient to support clinical causal inference.
- Implantation, device activation, actual use, functional success, and patient benefit are different times and outcomes.
- Unuploaded logs or unobtainable patient responses cannot be defaulted to no event, no use, or normal.
- Completers who reach home use may be subject to selection bias; withdrawal, death, and disease progression require separate analysis.
- Changes in software, models, assistive tools, and caregiving may affect long-term trajectories and comparisons.
- Observational associations, single-person cases, device reliability, and confirmatory clinical evidence are not interchangeable.
- Without specific device information, real patient data, complete standards, and professional evaluation, no regulatory compliance or clinical risk-benefit conclusion may be made.

To be supplemented: real-project follow-up protocols, definitions of target use opportunities and actual assistance, verification of device versions and log completeness, raw clinical outcome and event data, missingness and competing-risk analyses, comparison strategies and confounding evaluation, and support arrangements after study end. No actual patient data were collected and no independent replication of studies was performed this round.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Long-Term Implant Reliability Testing|Long-Term Implant Reliability Testing]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Multicenter Clinical Trial Design|Multicenter Clinical Trial Design]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Adverse Events and Risk-Benefit Assessment|Adverse Events and Risk-Benefit Assessment]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/System Usability Scale (SUS) and User Interviews|System Usability Scale (SUS) and User Interviews]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/Medical Device Usability Engineering and Human Factors Validation|Medical Device Usability Engineering and Human Factors Validation]]; Software Version and Model Traceability; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Neural Data Encryption and Access Control|Neural Data Encryption and Access Control]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Real-Time Processing and Buffer Scheduling|Real-Time Processing and Buffer Scheduling]]. Actual archiving and backlink targets await whole-vault verification.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (FDA, 2025, RWE Guidance) | FDA. Use of Real-World Evidence to Support Regulatory Decision-Making for Medical Devices | Official guidance, 2025-12-18 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/use-real-world-evidence-support-regulatory-decision-making-medical-devices> | Regulatory guidance | Official HTML; supersedes 2017 version; PDF not read page by page |
| (AHRQ, 2020, Registry Guide) | Agency for Healthcare Research and Quality. Registries for Evaluating Patient Outcomes: A User's Guide | 4th ed., 2020 | <https://www.ncbi.nlm.nih.gov/books/NBK562575/>；<https://www.ncbi.nlm.nih.gov/books/NBK562581/> | Registry methods guide | Official catalog and registry definition; not read chapter by chapter |
| (Hernán & Robins, 2016, Am J Epidemiol) | Hernán MA, Robins JM. Using Big Data to Emulate a Target Trial When a Randomized Trial Is Not Available | 183(8):758–764 | <https://doi.org/10.1093/aje/kwv254>；<https://pmc.ncbi.nlm.nih.gov/articles/PMC4832051/> | Observational causal-inference methods paper | Formal abstract and HTML search; target trial and time alignment; no analysis performed |
| (STROBE, Cohort Checklist) | STROBE Initiative. Strengthening the Reporting of Observational Studies in Epidemiology — checklists | Official reporting checklist | <https://www.strobe-statement.org/?id=checklist>；<https://www.static.strobe-statement.org/checklists/> | Observational-study reporting guidance | Official release page; not a clinical or regulatory compliance certification |
| (Wolpaw et al., 2018, Neurology) | Wolpaw JR et al. Independent home use of a brain-computer interface by people with amyotrophic lateral sclerosis | 91(3):e258–e267 | <https://doi.org/10.1212/WNL.0000000000005812>；<https://pmc.ncbi.nlm.nih.gov/articles/PMC6059033/> | Original human home-use study | Journal abstract and HTML full-text search; 42-person flow, 14 in home phase, withdrawals, and copy-spelling metrics; no recomputation |
| (Vansteensel et al., 2024, NEJM) | Vansteensel MJ et al. Longevity of a Brain-Computer Interface for Amyotrophic Lateral Sclerosis | 391(7):619–626 | <https://doi.org/10.1056/NEJMoa2314598>；<https://pubmed.ncbi.nlm.nih.gov/39141854/> | Original single-case longitudinal human study | Complete PubMed abstract, figure captions, and HTML full-text search; nearly 7 years of home use, disease course, and use changes; no recomputation |
| (Hahn et al., 2026, Nat Med) | Hahn NV et al. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period | 2026-11-26 | <https://doi.org/10.1038/s41591-026-04530-3>；<https://pubmed.ncbi.nlm.nih.gov/43099185/> | Retrospective human long-term recording study | Formal abstract; technical recording longevity rather than actual home use or clinical benefit |
