---
publish: true
type: method
title: Long-Term Implant Reliability Testing
description: Evaluate the functional continuity, failure risk, and uncertainty of lifespan prediction for implanted brain–computer interfaces under defined conditions of use, through device-level durability testing, long-term monitoring of neural interface performance, failure analysis, and clinical follow-up.
aliases:
- Chronic implant reliability testing
- Long-term implant reliability
- Neural interface longevity
- Chronic neural recording reliability
- Long-term implant lifespan assessment
review_status: needs_review
agent: GPT-6.2
---

# Long-Term Implant Reliability Testing

> **One-sentence introduction:** Long-term implant reliability testing, grounded in specified conditions of use and functional failure endpoints, combines nonclinical durability testing, longitudinal data from actual implants, and failure-mechanism analysis to evaluate the ability of a neural interface to maintain required functionality and the uncertainty of that ability (Sponheim et al., 2021, J Neural Eng; Hahn et al., 2026, Nat Med; FDA, 2021, Implanted BCI).

## Quick Understanding

Implanted BCIs must operate amid continuously changing tissue, materials, electronics, software, and user needs. The notion of "implant lifespan" may refer to the time the device remains in the body, the time it continues to output neural signals, the time it maintains adequate decoding performance, the time it operates without recalibration, or the time it safely achieves its intended clinical function. These endpoints are not equivalent.

For example, an intracortical array may, after several years, have only some electrodes that record clear spikes, while broadband activity still supports certain control tasks. Conversely, good-looking recorded waveforms do not prove that the electrodes, packaging, and tissue have remained safe throughout. [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] evaluation must therefore report **physical integrity, neural signal usability, task functionality, maintenance requirements, and safety** separately.

A test must not rely only on the best-performing individual cases, nor treat the time of the last successful recording as an observed failure time. The 2026 long-term BrainGate performance study provides important human multi-array, multi-session data, but the "20 years" in its title refers to the historical span covered by the research data, not to a single array operating continuously for 20 years (Hahn et al., 2026, Nat Med).

## Method Objectives and Applicable Conditions

This applies to reliability studies of long-term implanted neural recording or stimulation systems—intracortical, cortical-surface, deep, endovascular, and others—as well as to nonclinical device validation and longitudinal clinical evaluation. The specific test is determined by the implant's function, risks, device configuration, and use environment. This article does not provide parameters for human implantation, stimulation procedures, or implant device manufacturing; tests should be implemented by qualified teams under approved protocols.

| Evaluation level | Primary object | Evidence to establish |
| --- | --- | --- |
| Materials and interface | Electrodes, insulation, coatings, tissue contact | Material changes, tissue reaction, electrochemical performance |
| Packaging and connections | Housing, feedthroughs, leads, connectors | Moisture ingress, hermeticity, fatigue, and electrical continuity |
| Electronics and power | Amplification, sampling, power supply, telemetry | Noise, function, power consumption, faults, and thermal safety |
| Neural interface | Usable channels, recording or stimulation capability | Longitudinal quality and effective function |
| Decoding and control | Features, models, calibration, and actual output | Long-term task performance with fixed or adaptive models |
| Clinical and usage | Actual use, maintenance, withdrawal, adverse events | Functional benefit and risk in the intended use |

General safety requirements for active implantable devices can be found in ISO 14708-1:2014; the FDA 2021 guidance on implanted BCIs addresses nonclinical testing and clinical studies of devices for patients with paralysis or amputation. These are not a complete set of applicable standards or acceptance limits for all implanted BCIs (ISO, 14708-1:2014; FDA, 2021, Implanted BCI).

## Fundamental Principles

### 1. Reliability, Durability, Availability, and Safety

[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability|Reliability]] is usually expressed as the probability of meeting a defined function under specified conditions and over a specified time. If $T$ is a well-defined failure time, then

$$
R(t)=P(T>t),\qquad F(t)=1-R(t).
$$

Durability emphasizes the persistence of performance under use and environmental stress; availability emphasizes whether the function is obtainable when needed, allowing approved maintenance or restoration. Safety concerns harm and unacceptable risk and is not equivalent to reliability.

For implanted interfaces the following distinct time quantities should be specified:

| Time quantity | Definition |
| --- | --- |
| Implantation time | Time from implantation to explantation, termination, or last observation |
| Recording coverage time | Time span between the first and last recording |
| Actual use time | Cumulative hours or sessions that satisfy a defined use criterion |
| Functional survival time | Time continuously meeting a functional criterion under specified tasks and criteria |
| Maintenance interval | Time between successive necessary calibrations, maintenance, or device changes |
| Follow-up time | Time over which clinical outcomes and safety observations are available |

If a subject stops using the device because the study ends, because of an underlying disease, or by personal choice while the device still works, the last recording is usually not a technical failure. Censoring, competing events, or other types of withdrawal must be determined according to the defined endpoint.

### 2. Implant Failure Mechanisms and Separation of Evidence

| Potential mechanism | Possible observation | Cannot be confirmed by that observation alone |
| --- | --- | --- |
| Electrode surface changes | Changes in impedance spectrum, polarization, noise, or stimulation capability | Actual tissue damage and specific chemical reactions |
| Insulation degradation | Crosstalk, abnormally low impedance, altered spatial recording characteristics | Exact defect location |
| Package or feedthrough failure | Leak rate, moisture, corrosion, or channel failure | In vivo lifespan and local tissue reaction |
| Lead and connection failure | Intermittent disconnection, anomalies related to mechanical events | Neuronal loss |
| Local tissue reaction | Inflammatory markers, changes in neurons or tissue structure | All causes of signal degradation |
| Power or telemetry problems | Communication interruption, reduced actual use time | Failure of the electrode itself |
| Algorithm and user changes | Feature drift, calibration burden, changes in task performance | Material degradation or permanent device damage |

Multiple mechanisms may coexist. An impedance anomaly can signal a problem, but low impedance is not necessarily better than high impedance: insulation breakdown or current shunting can also lower impedance. The roles of real tissue, electrodes, and circuits must be assessed by combining materials analysis, independent electrical measurements, and longitudinal signal evidence.

Bjånes and colleagues performed a paired study of material degradation and recording/stimulation performance in long-term human implanted arrays, showing that physical degradation and function are not in a simple one-to-one correspondence (Bjånes et al., 2025, Acta Biomater).

### 3. Longitudinal Neural Recording Metrics

Let $I_i(t)$ denote whether the $i$-th contact meets a predefined recording criterion at time $t$. Using the full initial-array denominator, define

$$
Y(t)=\frac{\sum_{i=1}^{N_0}I_i(t)}{N_0}.
$$

If some contacts were not tested or their recordings are missing, they cannot simply be coded as normal or failed; the tested proportion, reasons for not testing, and necessary lower and upper bounds should be reported at the same time. The denominator may be defined by the initial physical contacts, the connected contacts, or the contacts tested at a given time, but different definitions must be labeled separately.

Spike yield is the proportion of electrodes meeting some spike-detection or quality criterion, not the number of isolated units or degrees of freedom. SNR may be based on spike peak-to-peak amplitude versus background RMS, waveform statistics, or other conventions. Calculation methods, frequency bands, thresholds, unit sorting, and acquisition gain differ across studies and cannot be pooled directly.

For recording electrodes the following should also be evaluated:

- Raw noise, saturation, artifacts, and reference status.
- Impedance and its frequency dependence, not just a single-frequency number.
- Longitudinal changes in waveforms, firing statistics, and broadband features.
- Single-session and cross-session decoding performance, with fixed and updated models.
- Usage burden, recalibration, device failures, and downtime across all sessions.

Hahn and colleagues found in 2026 that mean array yield correlated with decoding signal-to-noise ratio but could not fully explain differences in decoding performance between arrays. This supports evaluating spikes, other neural features, and actual tasks together, rather than predicting system lifespan from spike yield alone (Hahn et al., 2026, Nat Med).

### 4. Drift versus True Failure

A continuous metric $z_i(t)$ may contain long-term trends, short-term state changes, measurement error, and abrupt changes:

$$
z_i(t)=m_i(t)+d_i(t)+\epsilon_i(t).
$$

Here $m_i$ denotes a slowly varying trend, $d_i$ short-term fluctuations or anomalies, and $\epsilon_i$ measurement error. This decomposition is only illustrative; in practice the different factors may be unidentifiable. A one-day performance drop is not a permanent failure. Sustained low quality is not necessarily caused entirely by the device either: task, sleep, medication, user state, and reference changes can all affect measurements.

Functional endpoints must be predefined (for example, usability of a specific task under specified conditions), together with whether a sustained decline, repeated confirmation, or independent device evidence is required. If recovery is permitted, multistate or recurrent-event methods should be considered rather than treating every temporary unavailability as an irreversible first failure.

### 5. Failure Time and Censoring

Long-term studies often check function at fixed intervals rather than observing true failures continuously. The following must therefore be distinguished:

- Exact event: the time of failure is known precisely.
- Right censoring: the defined failure has not occurred by the last observation.
- Interval censoring: normal at the previous check and abnormal at the next, with the true event time in between unknown.
- Competing event: another event makes the target failure unobservable, for example device removal for nontechnical reasons.
- Left truncation: the subject was already implanted before observation began, so only those surviving to the inclusion time are observed.

Where a right-censoring model is applicable, the Kaplan–Meier estimator may be used:

$$
\widehat R(t)=\prod_{t_j\le t}\left(1-\frac{d_j}{n_j}\right),
$$

where $d_j$ is the number of target events at $t_j$ and $n_j$ is the number at risk just before that time. Applicability of the censoring mechanism is required; if censoring is related to the unobserved risk of failure, bias arises. Treating competing events as ordinary censoring may overestimate the real-world cumulative probability of the target event; competing-risk methods should be chosen according to the scientific question and the estimand stated.

Teaching example: among five independent specimens, the risk set before the first time point is 5 with one failure, and before the second time point it is 3 (one specimen was right-censored in between) with one failure, giving a survival estimate of $(1-1/5)(1-1/3)=0.533$. This value applies only to the given example and model; it is not a lifespan estimate for any implant.

Multiple arrays in the same participant, or multiple electrodes in the same array, are not independent. Confidence intervals and regression may account for the hierarchical structure of participant, array, session, and electrode—for example with mixed-effects models or resampling by participant. With very small samples, model estimates and uncertainty may remain unstable.

### 6. Accelerated Life Testing and Model Applicability

When a specific failure mechanism has been identified and use and acceleration conditions keep the mechanism unchanged, a thermally activated model may be considered:

$$
k(T)=k_0\exp[-E_a/(k_BT)].
$$

If lifespan is inversely proportional to rate and other conditions are consistent, the corresponding acceleration factor can be obtained from the ratio of rates at two temperatures. Temperature is in K, and the units of activation energy and the Boltzmann constant must match. The fixed rule "lifespan halves for every 10 °C increase" cannot be used to infer behavior for all devices. Package permeation, corrosion, material fatigue, and tissue reaction have different mechanisms; high temperature may induce failures that do not exist under normal use.

An optional Weibull model is

$$
R(t)=\exp[-(t/\eta)^\beta],\qquad
h(t)=\frac{\beta}{\eta}(t/\eta)^{\beta-1}.
$$

Here $\eta$ is the scale time and $\beta$ the shape parameter. The hazard rate $h(t)$ has units of inverse time and is conditional on survival to $t$. $\beta=1$ corresponds to a constant hazard; $\beta$ greater or less than 1 corresponds to a model hazard that increases or decreases, respectively, but the fitted shape alone cannot determine the physical mechanism. The distribution, sample size, failure endpoint, censoring, and batch differences must be checked. Specimens still working at the end of the experiment must not be fitted as if all had failed at that time.

### 7. Exposure and System Reliability

The mechanical, thermal, electrochemical, and power exposures of long-term implants do not all accumulate with calendar time. Actual duty cycles, contact environment, device status, stimulation use (recorded only in approved studies), and maintenance should be logged. Specimens with different uses may not have comparable exposure even if their implantation times are the same.

If all functions of a system depend on several independent components, the ideal series-system model is $R_{\rm sys}=\prod_iR_i$. Real BCIs, however, have redundancy, replaceable channels, software reconfiguration, and common-cause failures; a shared power supply, feedthrough, or reference can affect several channels at once. Whole-system lifespan cannot be predicted directly from single-channel reliability using the independent-series formula.

### 8. Competing Risks, Multistate Models, and Functional Recovery

For irreversible first technical failure, when events such as removal or death make future technical failure unobservable, the research question must be distinguished: the net risk after hypothetically removing competing risks, versus the cumulative probability of occurrence under real observation conditions. The latter can use an Aalen–Johansen-type estimator. Let $d_{kj}$ be the number of events of type $k$ at time $t_j$, $n_j$ the risk set just before that time, and $\widehat S(t_j^-)$ the estimated probability of surviving all event types up to just before $t_j$. Then

$$
\widehat F_k(t)=\sum_{t_j\le t}\widehat S(t_j^-)\frac{d_{kj}}{n_j}.
$$

Here $\widehat S(t)=\prod_{t_j\le t}(1-\sum_k d_{kj}/n_j)$. This is an estimating expression under exact event times and right censoring; it cannot handle all interval censoring, informative loss to follow-up, and recurrent events. If withdrawal is related to declining technical function, treating it as simple independent censoring may overestimate reliability.

For recoverable systems, normal, degraded, temporarily unavailable, permanently failed, and observation-terminated states should be defined separately. Time to first unavailability, cumulative unavailable time, recovery time, and re-failure have different clinical meanings. Recording only the first fault cannot describe a system that reboots frequently but recovers. If state occupancy times are used to estimate availability, the denominator must be actual demand time rather than arbitrary total calendar time.

### 9. Statistical Design and Evidence Thresholds for Long-Term Testing

If $n$ independent, homogeneous specimens complete the planned duration with zero failures, supporting reliability of at least $R_0$ over that period at one-sided confidence $1-\alpha$ requires, in the ideal binomial model, $R_0^n\le\alpha$, i.e.

$$
n\ge\left\lceil\frac{\ln\alpha}{\ln R_0}\right\rceil.
$$

Numerical example: targeting reliability 0.90 over a specified period at 95% one-sided confidence requires at least 29 independent, homogeneous specimens with zero failures. This value does not apply to real tests with common manufacturing defects, different observation periods, censoring, or repeated electrodes; nor is it a recruitment target for human studies or a general acceptance requirement. If batches are correlated, batch and specimen levels should be retained and an appropriate statistical model designed. Passing an interim checkpoint of a long study supports only the observation conditions and time achieved so far; the endpoint must not be claimed in advance.

### 10. Failure Attribution in Real-World Records and Cross-Cohort Comparison

Longitudinal trajectories can be aligned separately by first implantation, first recording, actual function reaching a preset criterion, and failure/withdrawal. Different alignment points answer different research questions; for example, counting from first use only among those who successfully entered home use will exclude people who could not complete training. A flow diagram of all implanted recipients, device-level risk sets, the proportion of sessions tested, and the denominator of user function should be presented. The density of neural-recording follow-up may be driven by device anomalies or by user health status, so the observation process should be examined for informativeness.

Material–function association must avoid post hoc selection: explanted arrays may be removed because the study ended, because of a specific fault, or because of patient factors, not at random. The material state of explanted specimens is not automatically representative of all arrays still in the body. When comparing materials across electrodes, array, patient, brain region, implantation time, stimulation history, and device may be jointly confounded; effects should be interpreted as associations under the corresponding study conditions, and precise population inferences must not be formed from electrode counts alone.

## Implementation Workflow and Key Parameters

### 1. Establish a Validation Plan

1. Fix the device's intended use, implantation site, use environment, planned duration, and risk-relevant functions.
2. Define failure endpoints, reference conditions, recoverability, observation frequency, and the statistical analysis plan.
3. Select nonhuman materials, packaging, mechanical, electrical, and system durability tests according to failure mechanisms; justify representativeness and acceleration conditions.
4. Collect longitudinal signal, function, maintenance, and safety data in approved nonclinical and clinical studies.
5. Perform applicable root-cause analysis on failed and explanted specimens, linking implantation and device history.
6. Integrate data and uncertainty, establish traceability among requirements–risks–tests–evidence, and specify the range within which extrapolation is not allowed.

### 2. Nonclinical Test Matrix

| Test | Focus | Insufficient to demonstrate |
| --- | --- | --- |
| Material and electrochemical durability | Changes in interface, coatings, and insulation | Long-term function in humans |
| Hermeticity and moisture ingress | Package seal, moisture, and internal environment | Safety of all feedthroughs, materials, and tissue |
| Mechanical fatigue | Integrity of actual assembly, leads, and connections | Absence of damage at the electrode–tissue interface |
| Long-term powered operation and loading | Actual recording and stimulation output, power supply, and communication | Chronic biological response |
| Environmental stress and aging | Function and failure mechanisms under specified conditions | Unconditional in vivo lifespan |
| Real-world use tracking | Longitudinal signals, function, and adverse events | All unobserved risks |

It should be stated whether test specimens are the final product, representative samples, or material coupons, and manufacturing batch, sterilization, storage, and change status should be retained. This article does not specify universal temperature, stress, load, or human stimulation parameters; actual test conditions follow the specific device, applicable standards, and approved risk plan.

### 3. Longitudinal Recording Data Dictionary

| Category | Information that must be recorded |
| --- | --- |
| Study subjects | Coded identity, underlying disease, implantation and follow-up times |
| Device | Array, contacts, materials, batch, location, firmware, and connections |
| Acquisition | Reference, gain, sampling, effective band, thresholds, quality, and actually usable channels |
| Function | Tasks, models, calibration, assistance conditions, successes, failures, and actual use |
| Exposure | Real-world usage duration, device working status, applicable stimulation exposure |
| Changes | Changes in maintenance, configuration, models, and clinical status |
| Endpoints | Failure time, detection time, recovery, withdrawal, censoring, and reasons |
| Analysis | Data version, inclusion rules, statistical models, code, and reports |

### 4. Failure Analysis and Materials Evidence

For failed or explanted specimens that can be obtained, original operating and time records should be linked. Appropriate imaging, surface, and electrical examinations can help distinguish changes in electrode metal, insulation, feedthroughs, or other structures. Explantation, transport, cleaning, and sample preparation can also cause damage and must be recorded separately and controlled. Where human tissue data have not been obtained, device-surface observations cannot be used to claim directly that specific human tissue damage—or its absence—has occurred.

## Performance Evaluation and Quality Control

### 1. Primary Evaluation Metrics

| Level | Metrics and considerations |
| --- | --- |
| Channel | Initial/tested denominators, yield, noise, SNR, impedance, and missingness |
| Array | Proportion with sustained function, longitudinal trends, sudden declines, and failures |
| System | Uptime, output, communication, power, maintenance, and recovery |
| Task | Success rate, time, speed, false triggers, and failures |
| User | Actual use, burden, assistance needs, quality of life, and withdrawal |
| Safety | Adverse events, severity, relatedness, follow-up, and actual exposure |

For the ideal case in which $n$ homogeneous independent specimens have no event over the same fixed observation period, the one-sided 95% upper binomial bound on event probability is $1-0.05^{1/n}$. For example, zero events among 10 specimens still corresponds to an upper bound of about 25.9%. This example only illustrates the limitation of small samples; appropriate models should be used for differing follow-up, correlated specimens, and recurrent events.

### 2. Distinguishing Longitudinal Performance from Maintenance

Across-day performance of a fixed decoder supports joint stability of the algorithm and signals; performance after each recalibration supports usability after reconfiguration. The two are not equivalent. Reports should state calibration intervals, training-data duration, task conditions, and version. High accuracy in successful sessions should be separated from usable time across complete follow-up; if the device fails to enter the task, that session must not be removed from reliability evaluation without justification.

### 3. Reproducibility and Risk Evidence

For each primary endpoint, preserve the original denominators, timelines, and reasons for missing data. Any lifespan extrapolation must be accompanied by model assumptions, uncertainty, validation scope, and the actual observation period. Passing reliability testing does not mean all clinical risks have been controlled; likewise, few adverse events do not prove long-term signal reliability. Risk-related acceptance criteria should be determined from actual use, not by selecting the most favorable metric after the fact.

## Relationship to Brain–Computer Interfaces

The value of a chronic BCI lies not only in peak decoding performance but also in long-term usability, sustained benefit, maintainability, and acceptable risk. For invasive motor interfaces, once part of an array's signal has degraded, broadband features or recalibration may still be used to complete tasks; for sensory interfaces, attention must also be paid to sensory mapping, actual output, and long-term safety. For cortical-surface or endovascular arrays, recording mechanisms and potential failure paths differ, and Utah-array data cannot be used to predict their lifespan directly.

This node divides labor with "Implanted Device Packaging and Hermeticity Testing": the latter studies package transmission and material failure mechanisms, while this node focuses on whole-system and long-term longitudinal function; and with "Adverse Events and Risk–Benefit Assessment": reliability is an important input to risk–benefit, not a clinical conclusion.

## Representative Studies and Reproducibility Information

### 1. Large Mixed Cohort of Long-Term Utah Array Recordings

(Sponheim et al., 2021, J Neural Eng) pooled more than 6,000 recording sessions over nearly nine years, including 17 rhesus macaques, 2 human participants, and 55 Utah arrays. The authors evaluated lifespan on the basis of recording quality and usable recordings, reporting a mean usable-recording duration of 622 days, some exceeding 1,000 days, and one case reaching about nine years.

This is not the average failure lifespan of all implanted BCIs: the study mixes species, brain regions, and different recording histories; "usable recording duration" also differs from survival time estimated from independent failure events. The formal abstract, publisher bibliographic identity, and PMC HTML full-text search were checked; lifespan endpoints and material comparisons were not recalculated figure by figure. Re-checked on 2026-12-09 for formal bibliographic identifiers: volume/issue is J Neural Eng 18 (2021) 066044; 2021 is used as the citation year.

### 2. Material–Function Correlation in Explanted Human Microelectrodes

(Bjånes et al., 2025, Acta Biomater) formal-version study analyzed three human participants, 10 implanted arrays plus 1 control array, 980 electrodes in total, implanted for 956–2,130 days. The original article classified electrodes by implantation duration, material, stimulation history, and so on, and excluded electrodes with specific damage from explantation or transport for the corresponding analyses.

The formal version differs from the 2024 preprint in the longest implantation duration (2,246 days) and in the definitions of some electrode groups; this node uses the formal version. The study is used for material–function association, is not a human-tissue safety study, and cannot directly prove causal superiority or inferiority among electrode materials. The PubMed abstract and PMC HTML full-text search were checked; correlation coefficients and all grouping models were not recalculated.

### 3. 2026 BrainGate Twenty-Year Historical Data Analysis

(Hahn et al., 2026, Nat Med) was formally published on 2026-11-26 and analyzed data from the first 14 participants of BrainGate/Braingate2 (enrollment 2004–2019, not including all later-enrolled participants).

| Reported in the paper | Correct interpretation |
| --- | --- |
| 2,289 recording sessions | Repeated observations of the same participants and arrays, not independent subjects |
| 20 arrays, 14 participants | The number of arrays and the number of people differ |
| Mean spike yield 35.6% | Under the paper's defined criterion, the proportion of electrodes that recorded neural spikes |
| Average decline of about 7 percentage points over the recording period | Not a 7% relative decline, nor a fixed annual decline |
| Longest recording period about 7.3 years | Not every array worked for the same duration, and certainly not a single implant operating continuously for 20 years |
| Marked differences in performance between arrays | Average trends cannot hide sudden declines and low-yield cases |

The paper further discusses the incomplete concordance between yield and motor decoding performance; a full-text search snippet reports a Pearson correlation coefficient of 0.70 (P=0.00532) between mean decoding SNR and mean yield. This is a correlation within that study and cannot be used to predict all arrays or to prove that yield changes cause all decoding changes.

The formal DOI, PubMed abstract, official BrainGate paper list, and Nature HTML full-text search were checked. Direct opening of the publisher full text was restricted; the exact effective-array denominator of the correlation coefficient and all methods were not re-verified figure by figure. The authors provide Dryad preprocessed neural data (Hahn et al., 2026, Dryad); the data description and DOI were checked, but the data were not downloaded and no code was run; what is public is preprocessed data, not a claim of all raw implant logs. The 2025 preprint on the same topic is not counted as an independent cohort.

### 4. Clinical Safety Follow-Up Background

(Rubin et al., 2023, Neurology) pooled BrainGate safety data through the end of 2021: 14 people, more than 12,000 participant-days, and more than 17,000 array-days. The safety report and the 2026 performance study differ in purpose, cutoff date, sample definition, and events, so their denominators cannot be combined directly. See "Adverse Events and Risk–Benefit Assessment".

### 5. Re-Verification Record of 2026-12-09

The abstract search on the formal Nature Medicine publication page, the formal PubMed record, and the Dryad data release record were checked again: the formal version is dated 2026-11-26; 2,289 recordings, 20 arrays, 14 people, 35.6% yield, a 7-percentage-point decline, and a maximum of 7.3 years were confirmed. The 2025 preprint states the maximum duration differently and cannot replace the formal version. The public data archive was located but still has not been downloaded, recalculated, or independently re-analyzed. The correlation coefficient in the main text is a value recorded in an earlier search; because the complete full text was not obtained this time, it is retained as a literature-reported value awaiting further checking. The formal Sponheim PubMed abstract again confirmed 622 days as the mean usable-recording duration, 55 arrays, 17 macaques, and 2 humans; it cannot be interpreted as a general clinical failure lifespan.

## Applicability Limits and Failure Conditions

- Implantation duration, recording time, sustained function, and actual use time are not the same lifespan endpoint.
- Subjects, arrays, contacts, and session data are correlated; a large number of electrodes must not be treated as independent human samples.
- Withdrawal, untested data, failures, and competing events must be handled separately; the last recording is not necessarily a failure.
- Accelerated testing supports lifespan extrapolation only when the failure mechanism and model applicability have been justified.
- Changes in recording quality are not unique evidence of specific tissue damage or material failure.
- Findings from existing arrays cannot be generalized unconditionally to other packages, electrodes, brain regions, or implant systems.

To be supplemented: the actual configuration and risk-relevant endpoints of the target device, full text of authorized standards, long-term multi-batch nonclinical data, recalculation of the 2026 BrainGate primary analysis, complete checking of failure and censoring definitions, and independent long-term human safety and function evidence. No physical testing or data reproduction was performed in this round.

## Related Nodes

Implanted Device Packaging and Hermeticity Testing; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Biocompatibility Evaluation Methods|Biocompatibility Evaluation Methods]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Intracortical Extracellular Electrical Recording|Intracortical Extracellular Electrical Recording]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Intracortical Microstimulation (ICMS)|Intracortical Microstimulation (ICMS)]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Real-Time Integration and Safety/Electrical Stimulation Safety Testing|Electrical Stimulation Safety Testing]]; Fault Detection and Degraded Control; Adverse Events and Risk–Benefit Assessment. Archives and backlinks have not been checked.

## References

| In-text citation | Authors/institution, year and title | Journal / release information | DOI / stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Sponheim et al., 2021, J Neural Eng) | Sponheim C et al. Longevity and reliability of chronic unit recordings using the Utah, intracortical multi-electrode arrays | 18 (2021):066044 | <https://doi.org/10.1088/1741-2552/ac3eaf>；<https://pubmed.ncbi.nlm.nih.gov/34847547/> | Longitudinal animal and human primary study | Abstract and PMC full-text search; 55 arrays, 19 subjects, 622 days; not recalculated |
| (Bjånes et al., 2025, Acta Biomater) | Bjånes DA et al. Quantifying physical degradation alongside recording and stimulation performance of 980 intracortical microelectrodes chronically implanted in three humans for 956-2130 days | 198:188–206 | <https://doi.org/10.1016/j.actbio.2025.02.030>；<https://pmc.ncbi.nlm.nih.gov/articles/PMC12282554/> | Human materials and function primary study | Formal abstract and HTML full-text search; 2024 preprint not mixed in |
| (Hahn et al., 2026, Nat Med) | Hahn NV, Stein E, BrainGate Consortium et al. Performance of intracortical microelectrode arrays in people with implanted brain–computer interfaces over a 20-year period | 2026-11-26 formal publication | <https://doi.org/10.1038/s41591-026-04530-3>；<https://pubmed.ncbi.nlm.nih.gov/43099185/> | Human longitudinal retrospective study | Formal abstract, author affiliation records, and full-text search snippets; direct full-text access restricted |
| (Hahn et al., 2026, Dryad) | Hahn N et al. Data from: Performance of intracortical microelectrode arrays in people with implanted brain-computer interfaces over a 20-year period | 2026-09-09 | <https://doi.org/10.5061/dryad.x0k6djj1h> | Public preprocessed dataset | Official data description; not downloaded or executed |
| (Rubin et al., 2023, Neurology) | Rubin DB et al. Interim Safety Profile From the Feasibility Study of the BrainGate Neural Interface System | 2023-03-14 | <https://doi.org/10.1212/WNL.0000000000201707>；<https://pmc.ncbi.nlm.nih.gov/articles/PMC10074470/> | Human prospective feasibility safety study | Abstract and HTML full-text search; not the same endpoint as the 2026 performance study |
| (ISO, 14708-1:2014) | ISO. Implants for surgery — Active implantable medical devices — Part 1: General requirements for safety, marking and for information to be provided by the manufacturer | 2014 | <https://www.iso.org/standard/52804.html> | International standard | Official scope; full clauses not obtained |
| (FDA, 2021, Implanted BCI) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation — Non-clinical Testing and Clinical Considerations | 2021-05 | <https://www.fda.gov/regulatory-information/search-fda-guidance-documents/implanted-brain-computer-interface-bci-devices-patients-paralysis-or-amputation-non-clinical-testing> | Regulatory guidance | Official release page; applicable device and study scope; PDF not read page by page |
