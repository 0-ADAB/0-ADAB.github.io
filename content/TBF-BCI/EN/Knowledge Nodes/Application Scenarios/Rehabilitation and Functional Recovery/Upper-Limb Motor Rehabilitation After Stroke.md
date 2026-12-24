---
publish: true
type: application
title: "Upper-Limb Motor Rehabilitation After Stroke"
description: "Introducing the clinical need, staging by illness course, closed-loop training, randomized controlled evidence, long-term functional outcomes, and conditions for translation to home-based rehabilitation for brain–computer interface support of upper-limb motor recovery after stroke."
aliases:
  - 脑卒中后上肢运动康复
review_status: needs_review
agent: GPT-6.2
---

# Upper-Limb Motor Rehabilitation After Stroke

> **In one sentence:** For people with upper-limb motor impairment after stroke, brain–computer interfaces (BCI) identify movement-related brain activity and provide task-related feedback or limb-assistive movement, to support active training and improve voluntary upper-limb motor function (Wang et al., 2024, Med; Li et al., 2025, J Neuroeng Rehabil; Tong et al., 2026, PLoS One).

## Quick Understanding

The goals of upper-limb motor rehabilitation after stroke include improving shoulder and elbow control, wrist and hand movement, grasp and release, object manipulation, and activities of daily living. Brain–computer interfaces can convert brain activity during attempted movement or motor imagery into visual feedback, robot-assisted actions, or functional electrical stimulation, allowing people with limited actual movement to participate in active training.

Their clinical value lies not only in completing brain-control tasks, but in whether upper-limb function improves after experimental assistance is withdrawn, and whether a clinically meaningful additional benefit arises relative to other rehabilitation approaches.

Multicenter randomized trials and systematic reviews support an average improvement in upper-limb motor impairment scores with BCI combined rehabilitation, but evidence for hand activity ability, muscle tone, activities of daily living, and sustained effects is inconsistent (Wang et al., 2024, Med; Li et al., 2025, J Neuroeng Rehabil; Chen & Yun, 2026, J Med Internet Res).

This node centers on disease-related clinical rehabilitation and does not systematically cover the independent technical design of decoding algorithms, robotics, functional electrical stimulation, or virtual reality. Immediate assisted movement does not equal biological functional recovery, and improved scores after training do not equal a full return to normal movement.

## Application Needs and Applicable Scenarios

### Illness Course and Clinical Staging

The Stroke Recovery and Rehabilitation Roundtable (SRRR) proposed the following temporal stages (Bernhardt et al., 2017, Int J Stroke).

| Stage | Time since stroke |
| --- | --- |
| Hyperacute | First 24 hours |
| Acute | Approximately 24 hours to 7 days |
| Early Subacute | 7 days to 3 months |
| Late Subacute | 3 to 6 months |
| Chronic | More than 6 months |

Staging is a reporting time frame, not an independent criterion for treatment applicability. Actual time since injury, lesion nature and location, baseline motor impairment, and residual sensory function should be reported together. Early studies especially need to consider natural recovery and concurrent treatment; the chronic phase also cannot be assumed to be incapable of further improvement.

| Population or scenario | Clinical need | Representative evidence |
| --- | --- | --- |
| Ischemic stroke with upper-limb impairment within one month of onset | Add active movement training to comprehensive rehabilitation | Chinese 17-center randomized trial (Wang et al., 2024, Med) |
| Patients with subacute stroke | Test the additional benefit of real brain-control feedback versus sham feedback | Training-time-matched sham-feedback randomized trial (Tong et al., 2026, PLoS One) |
| Chronic stroke with persistent upper-limb impairment | Improve residual function and real-world hand use | Chronic-population-specific meta-analysis (Chen & Yun, 2026, J Med Internet Res) |
| Chronic hemiparesis patients meeting device suitability conditions | Reduce the burden of traveling to institutions for training and support home practice | IpsiHand home randomized trial and US regulatory record (Leuthardt et al., 2026, Stroke Vasc Interv Neurol; FDA, 2021, DEN200046) |

The actual study populations cannot directly represent all stroke patients. Results from ischemic stroke trials should not be unconditionally generalized to hemorrhagic stroke; results from studies screened for EEG-control ability, joint range of motion, or cognitive conditions also cannot represent those who fail screening.

### Rehabilitation Needs and Application Boundaries

It is recommended to consider motor impairment, functional movements, actual affected-limb use, and independence in daily life separately according to patient goals. For patients with severe paralysis, being able to participate actively in training is itself of research value, but functional recovery still needs independent verification; for those with voluntary movement already present, whether BCI training is superior to an adequate dose of task-oriented practice must also be considered.

This node does not discuss reperfusion therapy for acute stroke, secondary stroke prevention, lower-limb walking rehabilitation, swallowing, language, or independent cognitive rehabilitation, nor does it classify external robotic arm substitute control as recovery of the person's own upper-limb movement.

## Scientific and Technical Foundations

### Movement-Related Brain Activity and Residual Motor Capacity

Representative rehabilitation systems mainly use scalp electroencephalography (EEG), extracting movement-related features from the sensorimotor rhythm (SMR). [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] (MI) refers to the mental simulation of a movement that is not required to be actually executed; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]] requires the patient to attempt to execute the action and may be accompanied by residual movement.

Event-related desynchronization (ERD) refers to a reduction in band power relative to baseline. It can serve as a task-related brain activity feature, but is not a direct measure of a complete motor command, muscle strength, or degree of recovery. Clinical systems need to establish control relationships based on the patient's actual signal quality (Tong et al., 2026, PLoS One; Chen & Yun, 2026, J Med Internet Res).

### Conditional Feedback and Candidate Recovery Mechanisms

A typical closed loop can be summarized as:

```text
Motor imagery / attempted movement → recording and recognition of brain activity
           ↑                                    ↓
           └── sensory feedback ← assisted movement of the affected limb or virtual feedback
```

Activity-dependent plasticity is an important candidate mechanism for this type of training. Temporally associating movement-related neural activity with sensory feedback may support motor relearning. Real versus sham brain-control comparisons can test the additional value of this association; ordinary rehabilitation controls mainly evaluate the entire combined intervention package.

Tong and colleagues' subacute trial altered the association between brain activity and robot feedback while matching training and sensory experience as much as possible, observing differences in motor outcomes and some changes in functional connectivity, but no significant between-group difference in gray matter volume change (Tong et al., 2026, PLoS One). Therefore, imaging or EEG changes cannot independently prove that specific synapses underwent plastic changes, nor can they automatically be determined as the cause of functional improvement.

### Recording Hemisphere and Patient Differences

The ipsilesional hemisphere and the contralesional hemisphere may provide different movement-related signals after stroke. Different systems differ in the basis for choosing recording locations, signal features, and tasks. For example, early regulatory materials for IpsiHand described an implementation using movement-related activity of the unaffected hemisphere to drive affected-hand practice (FDA, 2021, DEN200046).

One cannot conclude from a single device's study that all patients should train the contralesional hemisphere, or that all contralesional activity is unfavorable compensation. Interpretation should combine lesion, residual function, system design, and control evidence.

## Implementation and Interaction Tasks

### Main Training Approaches

| Implementation approach | Tasks and functions of interest in this node |
| --- | --- |
| BCI with Functional Electrical Stimulation (FES) | Trigger peripheral stimulation based on movement-related activity, assisting wrist and finger extension, grasp, and functional practice |
| BCI with rehabilitation robot | Assist reaching, hand opening, and other movements via an end-effector or hand orthosis |
| BCI with visual or Virtual Reality (VR) feedback | Provide movement-related feedback using a virtual limb or interactive interface |
| Home-based brain-controlled hand training | Repetitive movement practice through non-invasive EEG and a hand-assistive device |

The first three approaches are intervention types appearing in comprehensive studies of upper-limb rehabilitation (Li et al., 2025, J Neuroeng Rehabil; Chen & Yun, 2026, J Med Internet Res); home-based hand training already has device-specific randomized trial and regulatory evidence (Leuthardt et al., 2026, Stroke Vasc Interv Neurol; FDA, 2021, DEN200046).

Action triggering, direction selection, and continuous movement decoding have different control implications. If the BCI only determines when a preset action begins, it cannot be described as all joint trajectories being controlled in real time by brain activity.

### Clinical Training Procedures

The following are clinical evaluation and replication recommendations organized from representative studies, not individual treatment prescriptions.

1. **Baseline assessment:** record stroke type, actual time since illness, affected side, residual muscle strength, hand function, sensation, pain, muscle tone, and life goals.
2. **Determine training goals:** distinguish goals such as shoulder-elbow movement, wrist-hand control, and object manipulation, and preselect corresponding non-assisted clinical outcomes.
3. **Neural signal calibration:** specify attempted-movement or motor-imagery instructions, collect task and resting EEG, record signal quality and screening failures.
4. **Closed-loop training:** record actual training time, movement repetitions, neural control events, level of assistance, feedback, and therapist intervention.
5. **Independent outcome evaluation:** evaluate upper-limb movement and activity ability after experimental assistance is withdrawn, using blinded assessment where possible.
6. **Follow-up:** record functional maintenance after training stops, actual affected-limb use, concurrent other rehabilitation, and adverse events.

Total scheduled time, actual movement time, and number of repetitions are not the same training dose. Even if a control group receives the same amount of training time, it may differ in active participation, sensory feedback, personnel contact, and other respects.

## Application Evaluation and Actual Evidence

### Evaluation Metrics and Definitions

| Metric | Main use | Interpretive boundary |
| --- | --- | --- |
| Fugl-Meyer Assessment for Upper Extremity (FMA-UE) | Evaluate upper-limb motor impairment, full motor subscale 0–66 | Not equal to actual affected-limb use in daily life |
| Action Research Arm Test (ARAT) | Evaluate activities such as grasping, holding, pinching, and gross movement | Different from a pure motor impairment score |
| Wolf Motor Function Test (WMFT) | Evaluate task completion time and functional performance | Different scoring methods should be clearly distinguished |
| Modified Ashworth Scale (MAS) | Evaluate resistance during passive movement | Not equal to direct measurement of all spasticity mechanisms |
| Modified Barthel Index (MBI) | Evaluate independence in activities of daily living | Also influenced by lower-limb, cognitive, and other functions |
| Motor Activity Log (MAL) | Understand actual affected-limb use in daily life | Subscale, interview method, and statistical definition must be specified |
| BCI technical and experience metrics | Calibration success rate, false triggers, effective feedback counts, training burden | Do not replace clinical functional outcomes |

Metric use is based on representative trials and reviews (Wang et al., 2024, Med; Li et al., 2025, J Neuroeng Rehabil; Chen & Yun, 2026, J Med Internet Res). This round did not verify all manual scales item by item. Note that the MAS used in Tong and colleagues' paper is the Motor Assessment Scale, not the Modified Ashworth Scale in this table.

The Minimal Clinically Important Difference (MCID) must be defined in relation to the scale, illness course, baseline severity, and the specific study. A threshold used in one study cannot be treated as a unified standard for all populations, nor can an individual improvement threshold be directly equated with a between-group mean difference.

### Control Conditions and Functional Maintenance

It is recommended to report within-group changes, between-group treatment effects, and confidence intervals (CI) separately, and to distinguish movements with the device on, voluntary ability after the device is turned off, and follow-up results after intervention stops.

Ordinary rehabilitation controls answer whether adding the whole BCI package provides additional benefit; dose-matched robot or FES controls are closer to testing the contribution of adding brain control; sham-feedback controls using the same device can further test the role of the association between real neural activity and feedback. A non-significant between-group difference does not mean equivalence has been demonstrated.

### Representative Human Studies

#### 1. Ischemic stroke multicenter randomized trial: Wang et al., 2024

A randomized, open-label, blank-controlled trial with blinded outcome assessment was conducted across 17 centers in China, enrolling 296 ischemic stroke patients, 150 in the BCI group and 146 in the control group. The primary outcome was FMA-UE improvement at one month after randomization.

| Primary outcome | Mean change or between-group difference (95% CI), points |
| --- | --- |
| BCI group | 13.17 (11.56–14.79) |
| Control group | 9.83 (8.19–11.47) |
| Between-group mean difference | 3.35 (1.05–5.65) |

Between-group comparison p = 0.0045 (Wang et al., 2024, Med).

The study has a large sample and multicenter design, but both groups improved markedly, and the control was not a high-fidelity sham brain-control training. Therefore, the between-group difference better describes additional benefit than the total improvement in the intervention group; the contribution of nonspecific factors in the combined training cannot be excluded.

Scope of verification: original PubMed abstract index and publicly available study-design excerpts from the publisher; full-text access was limited, and detailed training dose, three-month outcomes, and adverse event details were not fully re-examined.

#### 2. Subacute stroke sham-feedback randomized trial: Tong et al., 2026

The study published on 2026-11-20 enrolled 32 subacute stroke patients, 16 each in the real MI-BCI group and the high-fidelity sham-feedback group. Both groups received conventional rehabilitation and matched training of 30 minutes per session, 5 times per week, for 4 weeks. The sham-feedback condition matched device, task, and sensory experience as much as possible, but removed the real-time association between brain activity and robot movement.

Both groups improved; the real brain-control group had greater improvements in FMA-UE, WMFT, and the Motor Assessment Scale, but the between-group difference in MBI was not significant. Imaging results showed within-group changes in some gray matter volumes in the real group, with no significant between-group difference in gray matter volume; changes in resting-state functional connectivity in movement-related areas were also observed (Tong et al., 2026, PLoS One).

This result supports the short-term motor rehabilitation value of a specific conditional feedback scheme, but cannot establish that independence in daily life has additionally improved, nor prove that structural change is the treatment mechanism. Larger samples and long-term follow-up are still needed. Registration number ChiCTR2100052452.

Scope of verification: PLOS publisher abstract, introduction, publication record, and data availability statement; its open individual data were not independently recalculated.

#### 3. Chronic stroke home-based randomized trial: Leuthardt et al., 2026

BCI-REHAB compared IpsiHand home-based BCI rehabilitation with a Home Exercise Program (HEP). The study screened participants aged 18–85, at least 6 months post-injury, with unilateral upper-limb motor impairment; the BCI group used EEG and a range-of-motion-assisted hand device. The primary outcome was 12-week FMA-UE change.

| Metric | BCI group | Home exercise control group |
| --- | --- | --- |
| Mean FMA-UE improvement (95% CI) | 6.0 (3.9–8.1) points | 1.5 (−0.1–3.1) points |
| Estimated proportion reaching a prespecified clinically important improvement | 55.5% | 9.6% |

The paper reported a between-group treatment difference of 4.5 points (95% CI 1.9–7.1, p = 0.0007), and an estimated difference of about 45.8 percentage points in the proportion reaching the prespecified importance threshold. The authors reported no serious adverse events (Leuthardt et al., 2026, Stroke Vasc Interv Neurol).

The proportions here are statistical estimates, not unadjusted simple headcounts. The study screened before enrollment, and the authors' conflict-of-interest statement involves employment or shareholding in the device company. This round did not fully verify randomized numbers, full sample flow, nonserious events, and maintenance results after long-term cessation of use, does not fill in unverified denominators, and cannot directly infer that all home-based patients have equal benefit. This study is a comparison of a specific device with a home exercise program, not a comparison of all BCI systems with all rehabilitation schemes.

Scope of verification: original PubMed and PMC abstract and publicly available full-text index excerpts, trial registration NCT05965713; full-text access was limited by browser verification.

### Systematic Reviews and Pooled Evidence

#### 1. Overall evidence across illness courses: Li et al., 2025

The review included 21 randomized trials and 886 patients, synthesizing different feedback modalities and controls. The authors reported:

| Outcome | Mean Difference (MD) | 95% CI | Evidence quality reported by the authors |
| --- | ---: | --- | --- |
| FMA-UE | +3.69 | 2.41–4.96 | Moderate |
| ARAT | +2.04 | 0.25–3.82 | High |
| WMFT | +5.00 | 2.14–7.86 | Low |

Among these, the pooled difference for FMA-UE versus sham BCI was 2.92 points (95% CI 1.51–4.33); versus conventional rehabilitation it was 5.03 points (95% CI 3.12–6.94) (Li et al., 2025, J Neuroeng Rehabil).

The control subgroup differences suggest estimates are influenced by control design, but subgroup comparisons across different studies cannot independently prove that the difference is caused entirely by a specific factor. The evidence quality here is as reported by the review authors, not a GRADE assessment independently completed by this node.

Scope of verification: original abstract, publisher and PMC publicly available inclusion criteria and control subgroup results; not independently recalculated.

#### 2. Chronic stroke-specific evidence: Chen and Yun, 2026

The review published on 2026-01-28 was limited to people more than 6 months post-injury, searched through October 2025, and included 21 randomized trials with 650 people. A random-effects model was used and 95% prediction intervals (PI) were reported.

| Outcome | MD | 95% CI | 95% PI |
| --- | ---: | --- | --- |
| FMA-UE | +2.50 | 0.60–4.40 | −2.52–7.22 |
| ARAT | +0.18 | −0.27–0.62 | −3.64–3.99 |
| MBI | +8.38 | 2.23–14.53 | −3.92–20.53 |
| MAL | +2.09 | 0.42–3.76 | −0.69–4.54 |
| Modified Ashworth Scale | −0.48 | −1.00–0.03 | −1.27–0.35 |

Source: (Chen & Yun, 2026, J Med Internet Res).

Mean effects for FMA-UE, MBI, and MAL were significant; ARAT and muscle tone outcomes did not reach significance. Prediction intervals crossing zero mean that, under the model assumptions, the true effect corresponding to a new similar study may be small or show no clear advantage; a prediction interval is not the range of improvement values for individual patients. The authors reported that pooled follow-up did not confirm maintenance of benefit, and rated the overall evidence as low-to-moderate certainty.

The authors' optimization results for training frequency, duration, and feedback modality came mainly from small-sample subgroup analyses and do not constitute a definite clinical optimal course. This review predates the 2026 home-based trial and the November sham-feedback study described above, and cannot be used to summarize the results of these later studies.

Scope of verification: JMIR publisher abstract, methods, and publication record; not all included trials and bias assessments were independently re-examined.

### Synthesis

Overall evidence supports an additional average upper-limb motor improvement for some stroke populations after BCI combined training. Fine hand activity, independence in daily living, and long-term maintenance still show inconsistent results. Different reviews may share original studies, so their participant numbers should not be added directly. Current data are insufficient to determine a unified clinical response rate, an optimal training route, or a magnitude of recovery applicable to everyone.

## Current Maturity and Translation Conditions

### Clinical Rehabilitation and Guidelines

The UK NICE 2023 guideline NG236 recommends providing repetitive task training including reaching, grasping, and object manipulation for people with upper-limb weakness after stroke; for suitable patients, electrical stimulation may be considered within comprehensive rehabilitation. The Canadian 2025 upper-extremity function guideline also supports task-oriented rehabilitation and motor imagery practice as an adjunct (NICE, 2023, NG236; Canadian Stroke Best Practices, 2025, Upper Extremity Function).

General guideline recommendations for motor imagery, FES, or repetitive task training are not equivalent to a specific recommendation for a BCI combined scheme. Conventional rehabilitation should be maintained, and this node should not replace clinical assessment.

### Product-Specific Regulation and Home-Based Validation

| Item | Verified information |
| --- | --- |
| Product | Neurolutions IpsiHand Upper Extremity Rehabilitation System |
| Region | United States |
| Regulatory pathway | FDA De Novo, DEN200046 |
| Decision date | 2021-04-23 |
| Classification | Class II, product code QOL, 21 CFR 890.5420 |
| Indications | Patients aged 18 and over, at least 6 months after stroke, and receiving rehabilitation; used to promote muscle re-education and maintain or increase upper-limb joint range of motion |
| Use attributes | Prescription medical device |
| Verification date | 2026-12-07 |

Based on the FDA official database, marketing authorization announcement, and original review information (FDA, 2021, DEN200046). The 2026 BCI-REHAB trial provides further controlled evidence for home use of this system (Leuthardt et al., 2026, Stroke Vasc Interv Neurol).

The above authorization is not general recognition of all BCI rehabilitation technologies, nor a claim that independent grasp or all activities of daily living are guaranteed to recover. Market access, actual sales, insurance reimbursement, the latest model, and all post-marketing surveillance for this product in China or other regions were not verified.

Further translation should focus on accessibility for unscreened real patients, device fitting, training burden, maintenance of effect, cost and integration with conventional rehabilitation, and home-based troubleshooting and professional support. For recent guidelines, this round did not complete item-by-item specific review of all regions and the 2026 US guidelines.

## Safety, Ethics, and Practical Limitations

### Safety Data and Applicability Limits

The home-based BCI-REHAB trial reported no serious adverse events, but this round did not obtain a complete list of nonserious events (Leuthardt et al., 2026, Stroke Vasc Interv Neurol).

The original FDA review materials for IpsiHand recorded risks such as fatigue, headache or discomfort, and skin reactions at mechanical contact sites, and explicitly stated that severe spasticity or fixed contracture preventing correct fitting of the hand device, and certain skull defect conditions, are contraindications for this system. Some populations with severe cognitive impairment, receptive aphasia, or visual neglect lack corresponding evaluation data; those with sensory impairment need additional attention to pressure-related injury (FDA, 2021, DEN200046).

The above are device-specific data and do not constitute unified contraindications for all BCIs. This round did not comprehensively review event severity, withdrawal reasons, and long-term safety data from other studies, and cannot calculate a general risk incidence rate.

### Clinical and Engineering Risk Management

A professional team is advised to assess shoulder pain and subluxation, joint range limitations, abnormal muscle tone, sensory impairment, skin condition, fatigue, task comprehension, and device fitting. When combining FES, robotics, or head-mounted display devices, their associated risks should be evaluated independently; the system needs false-trigger handling, manual stop, and fail-safe measures.

Home-based training requires defining operating ability, handling of abnormal situations, caregiver involvement, and professional support according to the specific device instructions and clinical plan. Non-invasiveness of a device cannot be taken to imply absence of risk.

### Ethics and Practical Limitations

Informed consent, the right to withdraw, access permissions for neural data and training logs, uncertainty of therapeutic evidence, and alternatives should be made explicit. Failure to identify brain signals should not be attributed directly to insufficient patient willingness. When evaluating benefit, personal life goals should be considered rather than deciding whether to continue training solely on the basis of motor scales or EEG features.

This node does not provide individual training prescriptions, stimulation parameters, or advice to replace acute stroke treatment.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bernhardt et al., 2017, Int J Stroke) | Julie Bernhardt et al. (2017). Agreed definitions and a shared vision for new standards in stroke recovery research: The Stroke Recovery and Rehabilitation Roundtable taskforce. | International Journal of Stroke, 2017 | [DOI](https://doi.org/10.1177/1747493017711816) | Expert consensus | Verified publisher and staging-related index; temporal staging does not represent individual recovery limits. |
| (Wang et al., 2024, Med) | Anxin Wang et al. (2024). Rehabilitation with brain-computer interface and upper limb motor function in ischemic stroke: A randomized controlled trial. | Med 5(6), 559–569.e4 | [DOI](https://doi.org/10.1016/j.medj.2024.02.014); [PubMed](https://pubmed.ncbi.nlm.nih.gov/38642555/) | Multicenter human randomized controlled trial | Verified original abstract index and publicly available publisher design; 296 people, one-month primary outcome, open-label; full text and safety details pending verification. |
| (Li et al., 2025, J Neuroeng Rehabil) | Dan Li et al. (2025). Effects of brain-computer interface based training on post-stroke upper-limb rehabilitation: a meta-analysis. | Journal of NeuroEngineering and Rehabilitation 22, 44 | [DOI](https://doi.org/10.1186/s12984-025-01588-x); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11874405/) | Systematic review and meta-analysis | Verified original abstract, inclusion criteria, and publicly available control subgroup excerpts; 21 trials, 886 people, not independently recalculated. |
| (Chen & Yun, 2026, J Med Internet Res) | HongJie Chen, GuoJun Yun (2026). Efficacy of Brain-Computer Interface Therapy for Upper Limb Rehabilitation in Chronic Stroke: [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]] of Randomized Controlled Trials. | Journal of Medical Internet Research 28, e79132; 2026-01-28 | [DOI](https://doi.org/10.2196/79132); [Publisher full text](https://www.jmir.org/2026/1/e79132) | Chronic stroke-specific systematic review and meta-analysis | Verified abstract and methods; 21 trials, 650 people, retaining prediction intervals, nonsignificant outcomes, and follow-up limitations. |
| (Tong et al., 2026, PLoS One) | Qifeng Tong et al. (2026). Motor imagery-based brain-computer interface training for upper-limb rehabilitation after subacute stroke: A randomized sham-controlled trial. | PLOS One 21(11), e0363060; 2026-11-20 | [DOI](https://doi.org/10.1371/journal.pone.0363060) | Human sham-feedback randomized controlled trial | Verified publisher abstract, introduction, and registration information; 32 people, 4-week training, MBI and gray matter volume nonsignificant between groups; data not recalculated. |
| (Leuthardt et al., 2026, Stroke Vasc Interv Neurol) | Eric C. Leuthardt et al. (2026). At-Home BCI Rehabilitation Therapy for Chronic Upper Extremity Deficit After Stroke (BCI-REHAB): A Randomized Trial. | Stroke: Vascular and Interventional Neurology 6, e002345 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/42708130/); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13549587/); [Trial registration](https://clinicaltrials.gov/study/NCT05965713) | Human home-based randomized controlled trial | Verified original abstract index and publicly available full-text excerpts; 12-week results and conflict-of-interest statement; full sample flow, long-term outcomes, and safety details pending verification. |
| (FDA, 2021, DEN200046) | U.S. Food and Drug Administration (2021). Neurolutions Upper Extremity Rehabilitation System, De Novo DEN200046. | US FDA, decision date 2021-04-23 | [Official regulatory database and review entry](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN200046); [Official announcement](https://content.govdelivery.com/accounts/USFDA/bulletins/2cfa7cb) | Regulatory agency original material | Verified official database, announcement, and publicly available review index; product-specific indications and risks, not a field-wide efficacy guideline. |
| (NICE, 2023, NG236) | National Institute for Health and Care Excellence (2023). Stroke rehabilitation in adults. | UK clinical guideline NG236 | [Official recommendations](https://www.nice.org.uk/guidance/ng236/chapter/Recommendations) | Clinical practice guideline | Verified repetitive task training and electrical stimulation recommendation excerpts; not a BCI-specific recommendation. |
| (Canadian Stroke Best Practices, 2025, Upper Extremity Function) | Canadian Stroke Best Practices (2025). Upper Extremity Function – General Principles and Therapies. | Canadian Stroke Best Practices Recommendations, 7th edition update | [Official recommendations](https://www.strokebestpractices.ca/recommendations/stroke-rehabilitation-delivery/1-initial-stroke-rehabilitation-screening-and-assessment) | Clinical practice guideline | Verified official upper-limb training and motor imagery recommendations; not equivalent to a BCI-specific recommendation. |
