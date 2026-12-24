---
publish: true
type: application
title: "Brain–Computer Interfaces in Cognitive Rehabilitation"
description: "Organizes training targets, closed-loop paradigms, human evidence in stroke, traumatic brain injury and mild cognitive impairment, and the boundaries of cognitive transfer, follow-up and safety evaluation for brain–computer interfaces in cognitive rehabilitation."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Brain–Computer Interfaces in Cognitive Rehabilitation

> **One-sentence introduction:** For people with cognitive impairment after diseases or injuries such as stroke and traumatic brain injury, a brain–computer interface (BCI) is used to identify task-related brain activity and provide real-time feedback, so as to explore improvements in attention, memory, executive function, and activities of daily living (Wan et al., 2025, J Neuroeng Rehabil; Fan et al., 2026, J Neurol), and to examine the potential value of cognitive training in adjacent EEG neurofeedback studies (Chen et al., 2023, Neurorehabil Neural Repair).

## Quick Understanding

Cognitive rehabilitation aims to reduce the impact of cognitive impairment on a patient's activities and social participation. It may provide restorative training targeting cognitive function itself, or use compensatory strategies to support real-life functioning.

BCI in cognitive rehabilitation can convert brain activity into task selection, training feedback, or difficulty-adjustment information, allowing participants to receive feedback related to their own neural activity while performing cognitive tasks. A related line of research uses neurofeedback (NF) to train participants to regulate specified EEG features. The two approaches overlap, but not all neurofeedback aims at external task control.

Pooled stroke studies report potential improvements in overall cognition, attention, and executive function, but no significant pooled effect for memory outcomes; adjacent neurofeedback studies in traumatic brain injury and mild cognitive impairment provide preliminary, condition- and paradigm-specific evidence (Fan et al., 2026, J Neurol; Chen et al., 2023, Neurorehabil Neural Repair; Lavy et al., 2021, Front Aging Neurosci).

Successfully controlling a training interface, changing a target EEG feature, improving an independent cognitive test, and completing real-life tasks more autonomously are four different validation outcomes and cannot substitute for one another.

## Application Needs and Applicable Scenarios

| Cognitive domain | Main functional need | Example evaluation target |
| --- | --- | --- |
| Attention | Select, sustain, and allocate attentional resources | Sustained attention, selective attention, dual-task performance |
| Processing Speed | Identify and process information within a reasonable time | Correct response time, symbol-digit substitution performance |
| Memory | Encoding, retention, and retrieval of information | Immediate recall, delayed recall, recognition, working memory |
| Executive Function | Goal management, inhibition, planning, and task switching | Inhibitory control, task switching, organization of daily activities |

The above are operational summaries of training targets, not a diagnostic classification of cognitive impairment; different tests may involve multiple cognitive processes simultaneously.

### Study Populations and Evidence Scope

| Population | Research route | Evidence boundary |
| --- | --- | --- |
| Post-stroke Cognitive Impairment (PSCI) | P300 tasks, motor-imagery BCI, and motor–cognitive dual-task training | Cognitive-related controlled studies and pooled analyses exist; effects are inconsistent across cognitive domains (Fan et al., 2026, J Neurol; Wan et al., 2025, J Neuroeng Rehabil) |
| Cognitive impairment after Traumatic Brain Injury (TBI) | EEG neurofeedback, self-regulation training | Randomized trial in a chronic TBI population exists; belongs to adjacent neurofeedback evidence (Chen et al., 2023, Neurorehabil Neural Repair) |
| Mild Cognitive Impairment (MCI) | Individualized EEG band neurofeedback | Small-sample sham-feedback controlled study; does not prove delay of dementia progression (Lavy et al., 2021, Front Aging Neurosci) |
| Participants undergoing clinical intracranial monitoring for epilepsy | State-dependent memory stimulation | Invasive experimental validation of a memory task, not equivalent to long-term cognitive rehabilitation (Ezzyat et al., 2018, Nat Commun) |

This node centers on functional rehabilitation for people with cognitive impairment. Cognitive enhancement in healthy people, pure cognitive-state monitoring, assessment of disorders of consciousness, independent language rehabilitation, ordinary computerized cognitive training, and stimulation not dependent on neural signals are not core efficacy evidence for this node. Motor BCI studies are included in the corresponding evidence only when cognitive outcomes are actually measured, with their primary training target noted.

## Scientific and Technical Basis

### BCI, Neurofeedback, and Ordinary Cognitive Training

| Modality | Role of neural signals | Main research goal |
| --- | --- | --- |
| Task-based BCI | Estimate task selection or movement intention from neural activity and control an interface or feedback accordingly | Complete a cognitive or motor–cognitive task |
| EEG [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] | Convert specified EEG features into feedback so the participant attempts self-regulation | Learn to regulate neural activity and verify clinical transfer |
| Computerized Cognitive Training (CCT) | Does not require brain signals to enter a real-time control relationship | Improve performance through practice on cognitive tasks |
| Closed-loop Neural Stimulation | Estimate state from neural activity and decide stimulation timing | Directly modulate neural activity in a specific state |

This article treats task-based BCI as the main body, while separately listing neurofeedback and closed-loop stimulation evidence related to cognitive rehabilitation. Recording EEG only before and after an intervention does not constitute a closed loop; nor can evidence from ordinary cognitive training be used directly to prove BCI effectiveness.

### Neural Information and Feedback Variables

**P300 Event-related Potential (ERP):** In some target-detection tasks, a target stimulus can evoke a relatively prominent positive potential component. The name P300 reflects its typical latency of about 300 ms, but actual timing and amplitude vary with task and individual. P300 can serve as an observable of target detection and attention-related information, not a direct quantitative readout of overall attention. A 2026 stroke cognitive-rehabilitation review discussed P300 and movement-related BCI as different training paradigms (Yang et al., 2026, Front Neurol).

**Band-power neurofeedback:** Continuous or discrete feedback can be generated from an individual's EEG band power, ratios, or other features. For example, an MCI study selected individualized upper alpha band power at the centroid-parietal Pz electrode as the training target; a TBI study compared theta/beta neurofeedback with Z-score feedback from low-resolution brain electromagnetic tomography (Lavy et al., 2021, Front Aging Neurosci; Chen et al., 2023, Neurorehabil Neural Repair). These parameters are feedback variables chosen by the studies, not unique physiological representations of a specific cognitive function.

**[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] and cognitive engagement:** [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] (MI) BCI may require sustained attention, target selection, and feedback monitoring; when combined with virtual-reality cognitive tasks, allocation of motor and attentional resources can also be studied. Such regimens may influence cognition through multiple training components, and all changes cannot be attributed to movement-related EEG activity (Wan et al., 2025, J Neuroeng Rehabil).

### Closed Loop and Candidate Mechanisms

```text
Cognitive task or neuromodulation attempt → Neural activity recording
          ↑                                        ↓
          └── Task feedback ← Feature estimation and feedback rules
```

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Operant Conditioning|Operant Conditioning]], task practice, and Activity-dependent Plasticity are candidate explanations for related training. Studies should separately verify whether participants learn to regulate the target signal, whether cognitive outcomes improve, and whether there is evidence supporting a mechanistic link between the two.

The MCI study by Lavy et al. reported improved memory scores, but neither absolute nor relative power in the target upper alpha band showed significant post-training change (Lavy et al., 2021, Front Aging Neurosci). Cognitive improvement therefore cannot be interpreted directly as successful regulation of the target band, still less as proof of a causal mechanism at specific synapses or cognitive networks.

## Implementation and Interaction Tasks

| Implementation route | Input, task, and feedback | Research positioning |
| --- | --- | --- |
| P300 cognitive task | EEG target-stimulus-related potential; visual target selection and feedback | Attention and target-detection training; pooled evidence in (Yang et al., 2026, Front Neurol) |
| Band self-regulation | EEG power and individualized threshold; screen graphics and sound feedback | Adjacent neurofeedback training (Lavy et al., 2021, Front Aging Neurosci) |
| Multivariate neurofeedback | EEG source-space estimates and standardized features | Memory, attention, and life-function study in TBI (Chen et al., 2023, Neurorehabil Neural Repair) |
| Motor–cognitive dual task | MI-BCI cycling combined with upper-limb virtual-reality game | Training balance, attention, and dual-task ability (Wan et al., 2025, J Neuroeng Rehabil) |
| State-dependent closed-loop stimulation | Intracranial signals estimate memory-encoding state; direct brain stimulation | Invasive memory-task proof of concept (Ezzyat et al., 2018, Nat Commun) |

The following are evaluation and reproduction suggestions synthesized from the studies, not clinical treatment protocols:

1. Baseline assessment: clarify the etiology, duration, cognitive domains, limitations in daily activities, and sensory, motor, language, and emotional conditions of the cognitive impairment.
2. Determine training targets and independent outcomes: prespecify distinction between training-task performance and untrained cognitive tests.
3. Signal calibration: record target and control states, check eye movements, EMG, fatigue, and signal quality; record participants who fail calibration.
4. Real-time feedback: save actual input, feedback rules, number of feedback events, threshold updates, task difficulty, and manual intervention information.
5. Independent evaluation: use blinded outcome assessment where possible, and check whether cognitive ability transfers to untrained tasks and real activities.
6. Follow-up: specify assessment time points after training stops, other treatments, adverse events, and functional maintenance.

Target selection, attention estimation, and cognitive difficulty adjustment are different control tasks. When using an automatically computed EEG "attention index," its definition, calibration, and validation should be reported; it must not be assumed to be a clinically validated attention scale.

## Application Evaluation and Actual Evidence

### Metrics and Evaluation Design

| Evaluation dimension | Example metrics | Interpretation limits |
| --- | --- | --- |
| BCI technical performance | Classification accuracy, false triggers, proportion of effective feedback, preparation time | Cannot replace cognitive outcomes |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] learning | Target feature change, across-session trend, ability to regulate without feedback | Need to rule out artifacts and natural fluctuation |
| Overall cognition | Montreal Cognitive Assessment (MoCA), Mini-Mental State Examination (MMSE) | Screening total scores cannot fully describe specific cognitive domains |
| Attention and processing speed | Symbol Digit Modalities Test (SDMT), selective attention tasks | SDMT is influenced by processing speed and other functions |
| Memory | Immediate and delayed recall, recognition, working memory tests | Distinguish different memory processes and practice effects |
| Executive function | Stroop interference, Go/No-go tasks | May be influenced by language, movement, and response speed |
| Real-life | Modified Barthel Index (MBI), community integration, and quality of life | Daily activities may also be affected by improved motor ability |
| Maintenance and safety | Follow-up, withdrawal, adverse events, and burden | Immediate effects cannot replace long-term outcomes |

Scale and task examples come from the included clinical studies and reviews (Wan et al., 2025, J Neuroeng Rehabil; Lavy et al., 2021, Front Aging Neurosci; Chen et al., 2023, Neurorehabil Neural Repair; Fan et al., 2026, J Neurol). This table is not a scale-use manual; this round did not verify diagnostic cutoffs or minimal clinically important differences for each version.

Controls that distinguish the following factors are recommended: a conventional-rehabilitation control evaluates the effect of adding the whole regimen; an active control with the same cognitive task evaluates the effect of adding neurofeedback; a sham-feedback control evaluates the specific association between neural activity and feedback. Sham feedback itself may also produce learning or other effects, so feedback frequency, credibility, and blinding implementation need to be checked.

Near Transfer means improvement extends to untrained tasks similar to training; Far Transfer means improvement extends to quite different cognitive tasks or functional activities. The two should be defined by actual task similarity, evaluated separately, and not used to claim broad cognitive rehabilitation by repeatedly performing the same training task.

### Representative Human Studies

#### 1. Stroke motor–cognitive dual task: Wan et al., 2025

A single-blind randomized exploratory trial randomized 38 stroke patients to an MI-BCI cycling plus virtual-reality task group or an ordinary cycling group. Both groups received conventional rehabilitation and the corresponding training, 20 minutes per session, five days per week, for four weeks. Thirty people completed the study, 14 in the BCI group and 16 in the control group.

The primary outcome was the Berg Balance Scale (BBS), and SDMT was a secondary outcome. The paper reported greater improvements in BBS, Timed Up and Go test, and SDMT in the BCI group than in the control group (p < 0.05). Retention rates were 73.68% and 84.21% in the two groups respectively, and the study reported no adverse events or participant complaints of discomfort (Wan et al., 2025, J Neuroeng Rehabil).

This result supports the potential value of combined dual-task training for short-term attention-related performance, but cognition was not the only or primary clinical outcome. The authors noted no correction for multiple comparisons and a small sample; the contributions of BCI, the virtual-reality game, and dual-task training could not be separated independently, and long-term maintenance was not verified. Registration number ChiCTR2300071522; other reports with the same registration number must first be checked for cohort overlap.

Verification scope: PMC full-text abstract, introduction, and final discussion paragraphs.

#### 2. TBI cognitive neurofeedback: Chen et al., 2023

Eighty-seven TBI patients with cognitive impairment were randomized to low-resolution brain electromagnetic tomography Z-score neurofeedback (Low-resolution Tomography Z-score [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]], LZNFB), theta/beta neurofeedback, or standard care. The two feedback groups received training once per week, 60 minutes per session, for 10 weeks; the control group received standard care and telephone interviews. Participants were chronic patients at least 6 months after injury.

The paper reported that, relative to standard care, the LZNFB group had significant improvements in immediate recall, delayed recall, recognition, and selective attention, while the theta/beta group had significant improvements in immediate memory and selective attention. The LZNFB group also showed a significant between-group advantage in total score on the Community Integration Questionnaire-Revised (CIQ-R) (Chen et al., 2023, Neurorehabil Neural Repair).

The study used independent cognitive tasks and life-function measures and is clinically relevant; however, contact formats were not fully matched between standard care and feedback training, so nonspecific training factors cannot be excluded on their own. The primary assessment point was after the last intervention, so long-term maintenance cannot be determined, and no clear superiority between the two neurofeedback types is inferred. Registration number NCT03515317.

Verification scope: original PubMed abstract and publisher full-text inclusion and exclusion criteria; group flow, detailed effect sizes, and safety records were not fully verified. This study is neurofeedback rather than external motor-control BCI and is explained separately.

#### 3. MCI upper-alpha neurofeedback: Lavy et al., 2021

A single-blind randomized sham-feedback controlled study enrolled 30 MCI patients. Three withdrew before training began; 27 completed training, and one additional participant's cognitive data were excluded. The real group trained individualized upper alpha band power at the Pz electrode; the sham-feedback group used transformed electrodes and bands, matching feedback frequency as closely as possible.

| NeuroTrax Composite Memory standardized score | Real group | Sham-feedback group |
| --- | ---: | ---: |
| Baseline mean | 89.76 | 98.50 |
| Post-training mean | 101.25 | 103.39 |
| Within-group before–after test p value | 0.003 | 0.071 |

The real group's 30-day follow-up mean was 106.35, with no significant difference between post-training and follow-up (p = 0.13). After correction for multiple comparisons, composite memory was the only cognitive outcome still significantly improved; upper alpha band power showed no significant post-training change (Lavy et al., 2021, Front Aging Neurosci).

Although the abstract used wording of improvement relative to sham feedback, the tests described above in the full text are within-group comparisons, and baseline memory scores differed. A between-group treatment effect cannot be concluded simply because one p value is significant and the other is not. Small sample, post-training data exclusion, baseline differences, and no significant change in the target EEG measure all limit interpretation; a 30-day observation also cannot prove delay of MCI progression or prevention of dementia.

Verification scope: publisher full-text Methods and selected Results sections on cognitive and EEG outcomes.

#### 4. Invasive memory-state feedback: Ezzyat et al., 2018

The study used human intracranial recordings to estimate memory-encoding state and applied closed-loop stimulation to the lateral temporal cortex when predicted encoding was poor; the authors reported that this state-dependent stimulation improved performance on an experimental episodic-memory task (Ezzyat et al., 2018, Nat Commun).

This study supports the concept that neural-state estimation is related to stimulation timing for memory modulation, but the population was in a clinical intracranial-monitoring setting for epilepsy, not a clinical trial validating long-term rehabilitation in people with cognitive impairment. Improved memory-task performance during stimulation is not equivalent to restored memory ability after stimulation is withdrawn, and does not support recommending implantation for MCI, dementia, or traumatic brain injury patients on this basis.

Verification scope: publisher full-text study objectives and selected original PubMed abstract; stratified sample, all stimulation controls, and safety data were not fully verified.

### Systematic Reviews and Pooled Evidence

#### Stroke cognitive-domain pooling: Fan et al., 2026

A systematic review formally published 2026-06-08 included 12 studies with a search through 2026-03-26, registration number CRD420261350282. The authors reported a pooled standardized mean difference (SMD) for overall cognition of 0.62 (p < 0.00001). Analysis by outcome type is as follows:

| Outcome | SMD | 95% confidence interval | I² | p value |
| --- | ---: | --- | ---: | --- |
| MoCA/MMSE | 0.56 | 0.24 to 0.89 | 49% | 0.0006 |
| Attention | 1.52 | 0.17 to 2.88 | 89% | 0.03 |
| Executive function | 0.90 | 0.08 to 1.71 | 86% | 0.03 |
| Memory | −0.37 | −1.29 to 0.54 | 82% | 0.43 |
| Activities of daily living (MBI) | 1.39 | 0.30 to 2.48 | 92% | 0.01 |

Source: (Fan et al., 2026, J Neurol), abstract and Results outcome-measures subgroup analysis, corresponding to Fig. 4 full text.

SMD is a dimensionless effect size, not a raw MoCA or MMSE score. The overall cognition pooling and the MoCA/MMSE subgroup are different statistical scopes and must not be mixed. The memory confidence interval includes zero and cannot be interpreted as proven ineffective or harmful. High heterogeneity indicates substantial differences in effects across pooled studies, from which individual benefit, optimal parameters, or causal superiority of different paradigms cannot be inferred.

#### Supplementary pooling of recent trials: Yang et al., 2026

This review explicitly limited itself to recent studies from 2021–2026. The authors reported a pooled Hedges' g of 0.86 for attention outcomes across 3 trials (217 people), 95% confidence interval 0.58–1.14; after retaining only task-performance-based attention measures, g was 0.86, 95% confidence interval 0.43–1.29. Positive results for working memory and processing speed each came from a single small trial (Yang et al., 2026, Front Neurol).

This result supports further validation of attention function, but a single working-memory trial cannot be interpreted as stable overall efficacy for the memory domain. The time restriction, inclusion criteria, and effect-size computation of this review are not fully identical to Fan et al., and the same primary trials may be included; this node neither adds the sample sizes of the two reviews together nor treats them as independent replication.

Verification scope: publisher abstract and methods time range, registration information, and paradigm descriptions. Neither review was independently recomputed by this node; complete included studies, bias assessment, and certainty-of-evidence grading remain to be reviewed.

### Evidence Synthesis

BCI research in stroke cognitive rehabilitation has produced randomized controlled and pooled evidence, with positive results for attention-related outcomes, but inconsistent and highly heterogeneous outcomes such as memory. TBI and MCI neurofeedback studies provide supplementary clues and should not be used directly to prove the efficacy of all BCI rehabilitation regimens. Invasive memory stimulation mainly supports experimental task modulation rather than long-term functional recovery.

This round did not complete a systematic review by disease, cognitive domain, and intervention type; unified response rates, optimal course, clinically important differences, or long-term life-independence benefit are uncertain.

## Current Maturity and Translation Conditions

As of 2026-12-07, the material verified for this node covers stroke task-based BCI randomized exploratory trials and pooled evidence, TBI neurofeedback randomized trials, MCI sham-feedback controls, and invasive memory-modulation experiments.

Clinical translation should set targets according to the nature of the impairment and real-life needs, not directly determine treatment from a single EEG feature. Priority validation is recommended for:

- Clear inclusion criteria for cognitive impairment, prespecified primary cognitive outcomes, and independent evaluation tasks.
- Controls matched for training time, cognitive tasks, feedback frequency, and staff contact.
- Control of retest effects, natural recovery, motor ability, fatigue, sleep, medication, and mood.
- Verification of maintenance after training stops, transfer to untrained tasks, and real-life benefit.
- Reporting of discomfort, withdrawal, people with no usable EEG features, calibration time, and caregiving burden.

This round did not systematically verify BCI-specific recommendations in cognitive-rehabilitation guidelines across regions, nor specific device regulatory approvals, commercial deployment, home-use eligibility, or insurance coverage; publication of clinical research cannot replace product approval or guideline recommendation.

## Safety, Ethics, and Real-World Limits

### Reported Observations and Evidence Gaps

The dual-task randomized trial by Wan et al. reported no adverse events or participant complaints of discomfort, but 8 randomized enrollees did not complete the study and the sample was small (Wan et al., 2025, J Neuroeng Rehabil). Other included trials did not have all safety and withdrawal reasons reviewed in this round, and unverified material is not interpreted as no adverse events.

### Risk Evaluation and Use Limits

Non-invasive EEG feedback still requires consideration of training fatigue, frustration, visual discomfort, skin-contact discomfort, and cognitive load; when combined with robotics, cycling, or immersive equipment, physical-assist and display-device risks should be evaluated separately. Invasive recording and stimulation carry independent surgical, infectious, and stimulation-related risks, whose general incidence rates and cognitive-rehabilitation indications were not verified in this node.

Cognitive impairment may also affect task comprehension, feedback use, and the informed-consent process. Appropriate explanation and support should be provided according to participants' actual ability, and a diagnosis should not automatically be taken to mean a lack of decision-making capacity. Pause, withdrawal, permissions for neural-data use, and uncertainty of algorithm-inferred results should be made explicit.

An EEG index cannot serve directly as a basis for judgment about intelligence, personality, or willingness to recover. Insufficiently validated predictive tools should be avoided if they restrict patients' access to conventional rehabilitation. This node provides no individual treatment prescription, brain-stimulation parameters, or instructions for self-administered invasive intervention.

## References

| In-text citation | Author / institution, year, and title | Journal / release information | DOI / stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wan et al., 2025, J Neuroeng Rehabil) | Chunli Wan et al. (2025). Effects of dual-task mode brain-computer interface based on motor imagery and virtual reality on balance and attention in patients with stroke: a randomized controlled pilot trial. | Journal of NeuroEngineering and Rehabilitation, 2025 | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12395916/) | Human randomized exploratory trial | Verified abstract, introduction, and selected discussion; 38 randomized, 30 completed, SDMT secondary outcome; no multiple-comparison correction, combined regimen. |
| (Chen et al., 2023, Neurorehabil Neural Repair) | Pin-Yuan Chen et al. (2023). Effects of [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] on Cognitive Function, Productive Activity, and Quality of Life in Patients With Traumatic Brain Injury: A Randomized Controlled Trial. | Neurorehabilitation and Neural Repair 37(5), 277–287 | [DOI](https://doi.org/10.1177/15459683231170539); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37125901/) | Human neurofeedback randomized trial | Verified abstract and publisher inclusion criteria; 87 randomized, short-term cognitive and community-integration outcomes; complete safety and effect sizes pending verification. |
| (Lavy et al., 2021, Front Aging Neurosci) | Y. Lavy, T. Dwolatzky, Z. Kaplan, J. Guez, D. Todder (2021). Mild Cognitive Impairment and [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]]: A Randomized Controlled Trial. | Frontiers in Aging Neuroscience, 2021 | [DOI](https://doi.org/10.3389/fnagi.2021.657646); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8236892/) | Human single-blind sham-feedback controlled study | Verified Methods and selected Results; retained within-group statistics, baseline differences, cognitive data exclusion, and no significant target-band change. |
| (Ezzyat et al., 2018, Nat Commun) | Youssef Ezzyat et al. (2018). Closed-loop stimulation of temporal cortex rescues functional networks and improves memory. | Nature Communications, 2018-02-06 | [DOI](https://doi.org/10.1038/s41467-017-02753-0); [PubMed](https://pubmed.ncbi.nlm.nih.gov/29410414/) | Human invasive memory-task primary study | Verified publisher full-text study objectives and selected original abstract; state-dependent stimulation proof of concept, not long-term cognitive-rehabilitation efficacy. |
| (Fan et al., 2026, J Neurol) | Yuwen Fan et al. (2026). The effect of brain–computer interface training on cognitive function in stroke patients: a systematic review and meta-analysis. | Journal of Neurology 273, 378; 2026-06-08 | [DOI](https://doi.org/10.1007/s00415-026-13915-w); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13246830/) | Systematic review and meta-analysis | Verified abstract, methods, and outcome-subgroup full text; 12 studies, high heterogeneity and non-significant memory result; not independently recomputed. |
| (Yang et al., 2026, Front Neurol) | L. Yang, L.-L. Chen, L. Chen, S.-J. Deng (2026). Efficacy of BCI-based interventions for post-stroke cognitive impairment: a systematic review with quantitative synthesis of recent randomized controlled trials (2021–2026). | Frontiers in Neurology, 2026 | [DOI](https://doi.org/10.3389/fneur.2026.1919047); [Publisher full text](https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2026.1919047/full) | Time-limited systematic review and quantitative synthesis | Verified abstract and selected methods; attention-outcome pooling and sensitivity analysis; working memory and processing speed each from a single trial, not all included studies independently checked. |
