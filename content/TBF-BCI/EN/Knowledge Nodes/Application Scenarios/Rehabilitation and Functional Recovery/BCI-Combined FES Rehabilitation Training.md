---
publish: true
type: application
title: "Brain-Computer Interface-Combined FES Rehabilitation Training"
description: "Introducing closed-loop motor rehabilitation applications of brain-computer interface-driven functional electrical stimulation, organizing implementation approaches in stroke and spinal cord injury populations, clinical controlled evidence, functional maintenance, evaluation conditions, and safety limitations."
aliases:
  - 脑控功能性电刺激康复
review_status: needs_review
agent: GPT-6.2
---

# Brain-Computer Interface-Combined FES Rehabilitation Training

> **In one sentence:** For people with motor impairment after central nervous system injury, a brain–computer interface (BCI) detects movement-related brain activity and controls Functional Electrical Stimulation (FES) to assist the person's own limb in completing movement training, to promote improvement in voluntary motor function (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases).

## Quick Understanding

BCI-FES rehabilitation establishes a real-time association between the user's actively generated movement-related brain activity and movements assisted by peripheral electrical stimulation. The user attempts movement or performs motor imagery; the system identifies the corresponding neural activity and, when control conditions are met, triggers electrical stimulation so that target muscle groups produce functional contractions.

Compared with FES triggered by a therapist or a timer, its main research value is that stimulation becomes conditionally associated with the user's current movement-related neural activity. Whether such training brings additional clinical functional benefit must be compared with appropriate controls, not judged merely by successful triggering of stimulation (Biasiucci et al., 2018, Nat Commun).

Existing stroke upper-limb rehabilitation studies and pooled analyses support some degree of motor function improvement; spinal cord injury studies mainly support feasibility and preliminary functional benefit. These pieces of evidence cannot be directly generalized to all diseases, all injury severities, or all training configurations (Osuagwu et al., 2016, J Neural Eng; Liang et al., 2026, Clin EEG Neurosci).

## Application Needs and Applicable Scenarios

### Target Population and Training Goals

| Population or scenario | Main need | Representative evidence and applicable boundary |
| --- | --- | --- |
| Post-stroke upper-limb hemiplegia | Improve wrist and finger extension, reaching, grasping, and voluntary upper-limb movement | Chronic stroke sham-feedback controlled study and upper-limb-specific meta-analysis (Biasiucci et al., 2018, Nat Commun; Liang et al., 2026, Clin EEG Neurosci) |
| Subacute cervical cord injury with tetraplegia | Use residual movement-related brain activity to participate in hand and upper-limb function training | Small randomized exploratory trial and clinical single-group feasibility study (Osuagwu et al., 2016, J Neural Eng; Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| Lower-limb motor impairment | Improve ankle control, gait, or other lower-limb functions | Relevant research direction exists; this round did not fully verify complete configuration and results of original lower-limb BCI-FES trials, and does not directly extrapolate upper-limb effect sizes |

The intended users of BCI-FES rehabilitation must also meet the practical system's signal acquisition, task comprehension, stimulation suitability, and movement training conditions. Severe motor impairment does not necessarily mean movement-related brain activity cannot be obtained, but neither can it be inferred that every patient can stably control the system or produce effective muscle contractions.

### Functional Boundaries

- FES Assistance: promotes functional movements while the device is on.
- Functional Electrical Stimulation Therapy (FEST): uses FES for repeated functional task training, with goals including improved voluntary movement after stimulation is withdrawn.
- BCI-triggered FEST (BCI-FEST): a therapeutic implementation using movement-related brain activity as the basis for triggering stimulation.

These terms are used differently across papers, and BCI-FES itself does not guarantee a therapeutic application. To judge whether a study validates a rehabilitation effect, one should examine its goals and the actual evaluation conditions after assistance is withdrawn, not the technical name alone.

This node focuses on the combination of peripheral neuromuscular stimulation and active closed-loop rehabilitation training. It does not expand on device principles of standalone FES, complete systems for implanted long-term neural bypasses, brain–spine interfaces, transcranial brain stimulation, or comprehensive rehabilitation plans for each disease.

## Scientific and Technical Foundations

### Peripheral Stimulation and Active Movement

FES activates the peripheral neuromuscular system with controlled electrical pulses, causing one or more muscle groups to produce functionally meaningful contractions. For example, multichannel stimulation can assist reaching, grasping, and releasing. Conventional FEST can have stimulation triggered by a therapist; BCI-FEST adds a control condition from brain activity (Jovanovic et al., 2021, Spinal Cord Ser Cases).

The terms FES and Neuromuscular Electrical Stimulation (NMES) overlap. This node uses FES to emphasize the functional movement produced by stimulation, rather than treating all electrical stimulation that causes muscle contraction as functional task training.

### Neural Signals and Movement-Related Features

Representative noninvasive systems use scalp [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]] (EEG), extracting features from spectral changes in sensorimotor areas that distinguish movement attempts from rest.

Event-related desynchronization (ERD) describes a reduction in band power relative to baseline during a task. It is a statistical feature useful for identifying movement-related states, not the movement command itself. The usable frequency bands and spatial locations may differ across patients and need calibration on actual signals (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases).

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery|Motor Imagery]] (MI) and [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Attempted Movement|Attempted Movement]] are not the same task. The former does not require actual execution of the movement; the latter requires trying to produce movement and may be accompanied by residual muscle activity. Studies should report the specific instructions and control of non-target information such as electromyographic and eye movement signals.

### Closed-Loop Association and Candidate Plasticity Mechanisms

One main mechanistic hypothesis of BCI-FES research is to promote Activity-dependent Plasticity through the temporal association between movement-related central activity and the actual movement and afferent sensory feedback produced by stimulation.

```text
Movement attempt or motor imagery
        ↓
Brain activity recording → feature extraction and state recognition
        ↓
Control condition met → functional electrical stimulation
        ↓
The person's own limb movement → visual and residual somatosensory feedback
        ↓
Next movement attempt
```

This flow is a generalization of existing experiments and does not imply that all patients have intact sensory transmission. For spinal cord injury participants, whether sensory input generated by peripheral stimulation can reach the brain, and whether effective movement can be produced, both need to be assessed according to the injury state.

Stroke controlled studies observed that EEG functional connectivity changes between motor-related regions of the affected hemisphere correlated with motor function improvement (Biasiucci et al., 2018, Nat Commun). Exploratory cervical cord injury studies also reported training-related changes in ERD and somatosensory evoked potentials (Osuagwu et al., 2016, J Neural Eng).

These are neurophysiological evidence associated with functional improvement; they do not directly prove that specific synapses underwent Long-term Potentiation (LTP), nor that spinal cord tissue regenerated. The temporal association between stimulation and intention may be one effective component, but the specific optimal timing, independent contribution, and between-patient differences still need verification.

## Implementation and Interaction Tasks

### Main Implementation Conditions

| Stage | Existing implementations and research significance |
| --- | --- |
| Signal acquisition | Scalp EEG records movement-related activity, with channels and frequency bands selected according to patient characteristics |
| Intention recognition | Distinguishes attempted movement from rest, or identifies a prespecified motor-imagery state |
| Control strategy | Triggers preset stimulation based on real-time recognition results and thresholds; supervised by a therapist when necessary |
| Functional output | Single-channel stimulation assists a specific action, or multichannel coordination assists reaching and grasping |
| Feedback | The user observes their own limb movement and receives feedback their residual sensory system can transmit |
| Training management | Records actual stimulation counts, failed trials, manual assistance, device failures, and training completion |

Source: system and training descriptions from representative stroke and SCI original studies (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases).

Triggered control is not equivalent to continuously decoding muscle strength or each joint trajectory. If the BCI only determines when a preset action sequence starts, the stimulation pattern within the action is mainly determined by the program and therapist configuration, and it cannot be claimed that all movement details are controlled in real time by brain activity.

### Representative Tasks and Study Configurations

**Wrist and finger extension task:** Biasiucci et al. used 16 scalp EEG electrodes to identify extension attempts of the affected hand versus rest, and triggered stimulation related to the extensor digitorum communis when recognition was valid. Treatment comprised 10 sessions over 5 weeks, each about 60 minutes including setup. The sham-feedback group used the same devices and tasks, but stimulation was triggered based on simulated control events rather than that session's real brain activity (Biasiucci et al., 2018, Nat Commun).

**Bimanual and multi-action functional training:** Jovanovic et al. implemented BCI-FEST in patients with incomplete cervical cord injury, targeting actual reaching- and grasping-related action training. Their calibration phase selected individual features from multiple EEG locations, and actual therapy could select corresponding parameters for different hands (Jovanovic et al., 2021, Spinal Cord Ser Cases).

The above training arrangements are for understanding study configurations and do not constitute a universal clinical course or stimulation parameter prescription.

### Research and Use Procedures

The following are reporting and evaluation recommendations based on existing experiments, not human treatment operating procedures:

1. **Clinical assessment:** clarify etiology, illness course, severity of motor impairment, residual sensation, target muscle response, and stimulation suitability.
2. **Functional goals:** determine target movements and unassisted functional outcomes according to patient needs.
3. **BCI calibration:** collect task and rest data, select usable signal features, and test recognition ability.
4. **Closed-loop training:** complete task-related stimulation and movement practice under professional supervision, recording real triggers and manual assistance.
5. **Staged evaluation:** measure performance with stimulation assistance and with assistance withdrawn separately, recording concurrent interventions.
6. **Follow-up:** record maintenance time after training ends, subsequent treatment, and adverse events.

Studies should also consider stimulation artifacts, residual electromyographic activity, electrode movement caused by motion, and system delay. If post-stimulation artifacts are mistakenly recognized by the model as new movement intentions, control reliability may be affected; therefore the true source and temporal relationship of control events need verification.

## Application Evaluation and Actual Evidence

### Evaluation Metrics and Control Designs

| Level | Recommended metrics | Interpretive boundary |
| --- | --- | --- |
| BCI technical performance | Intention detection sensitivity, specificity, number of false triggers, detection latency | Distinguish trial success from time-window classification results |
| Stimulation and movement output | Effective movement counts, range of motion, completion rate, actual assistance level | Performance while the device is on does not equal improved voluntary function |
| Stroke motor impairment | Fugl-Meyer Assessment for Upper Extremity (FMA-UE, 0–66) | Score change does not directly equal independence in daily life |
| Stroke activity ability | Action Research Arm Test (ARAT), Wolf Motor Function Test (WMFT) | Retain test tasks and scoring conventions |
| SCI function | Spinal Cord Independence Measure (SCIM), Functional Independence Measure (FIM), Graded Redefined Assessment of Strength Sensibility and Prehension (GRASSP) | Retain injury grade, illness course, and actual assessed subdomains |
| Long-term effect and safety | Unassisted follow-up results, actual life use, adverse events, withdrawal, and training burden | Do not interpret unreported events as absence of risk |

Metric uses and the FMA-UE range can be seen in representative original trials (Biasiucci et al., 2018, Nat Commun; Jovanovic et al., 2021, Spinal Cord Ser Cases). Other scales have also been used as functional outcomes in pooled studies (Liang et al., 2026, Clin EEG Neurosci). This round did not audit item by item the complete manuals of each scale and the clinically important difference thresholds for applicable populations.

Appropriate control conditions are recommended:

| Control condition | Main question it can answer |
| --- | --- |
| Conventional rehabilitation | Whether adding the whole BCI-FES package brings additional benefit; if total training volume differs, the training-dose contribution cannot be isolated |
| Ordinary FES or FEST at similar dose | Whether brain-controlled triggering adds functional benefit over ordinary stimulation training |
| Sham brain-controlled FES | With devices, tasks, and stimulation dose matched as closely as possible, whether the association of real neural activity with stimulation has additional value |

Minimal Clinically Important Difference (MCID) and statistical significance should be interpreted separately. Reaching MCID before versus after treatment in one group does not automatically prove an additional benefit of the same size relative to a control.

### Representative Human Studies

#### 1. Hand training in subacute tetraplegia: Osuagwu et al., 2016

A randomized exploratory study enrolled 12 hospitalized subacute tetraplegic patients; 7 received brain-controlled FES and 5 received passive FES; both groups completed 20 bimanual-related therapy sessions.

After treatment, both groups improved in wrist range of motion; the brain-controlled group showed significant improvement in strength of both hands, whereas the passive stimulation group showed significant improvement only in right-hand flexors. Three additional participants in the brain-controlled group regained Somatosensory Evoked Potentials (SSEP), a change not observed in the passive group (Osuagwu et al., 2016, J Neural Eng).

Evidence boundary: different significance within each group is not equivalent to a proven between-group difference. The sample was small; this round obtained the original abstract from a university institutional repository and did not review the complete statistical model, randomization implementation, long-term follow-up, or safety events. The SSEP result also cannot prove anatomical regeneration of spinal cord structures.

#### 2. Double-blind sham-feedback control in chronic stroke: Biasiucci et al., 2018

The study enrolled 27 participants at least 10 months post-injury with upper-limb impairment, 14 in the BCI-FES group and 13 in the sham brain-controlled FES group. Both groups also received conventional upper-limb physical therapy.

The paper's Results reported:

| Metric | BCI-FES | Sham brain-controlled FES |
| --- | ---: | ---: |
| FMA-UE improvement (mean ± SD) | 6.6 ± 5.6 points | 2.1 ± 3.0 points |
| Number reaching at least 5-point improvement | 8/14 | 2/13 |

The time-by-group interaction test reported p = 0.04. Improvement was maintained in the BCI group at 6–12 month follow-up after treatment ended; the comparison of post-treatment versus follow-up FMA-UE in that group did not reach significance (p = 0.56). Wrist spasticity scores and the European Stroke Scale showed no significant between-group advantage (Biasiucci et al., 2018, Nat Commun).

**Important methodological limitation:** Although PubMed indexes the paper as a randomized controlled trial, the original Methods explicitly states that 4 BCI-group patients were first enrolled to establish the sham-feedback condition, after which allocation was balanced based on baseline covariates. Therefore, this node classifies it as a double-blind sham-feedback controlled study and does not treat it as a strictly randomized allocation trial based on the database indexing. The study was retrospectively registered (EudraCT 2017-000755-97), and the authors did not control practice of the affected limb outside treatment.

No obvious decline at follow-up is not equivalent to proving complete maintenance of function through an equivalence test. The above results support functional benefit under this study's conditions, but the sample size and allocation method limit causal inference.

Scope of verification: PMC original text Results, Discussion, and Methods sections on participants, allocation, treatment, outcomes, and adverse events; supplementary materials were not fully reviewed.

#### 3. Clinical feasibility in subacute SCI: Jovanovic et al., 2021

A single-group study enrolled 5 participants with incomplete cervical cord injury, actual injury level C4–C5, AIS B–D, averaging 71.4 days post-injury at enrollment.

| Metric | Study report |
| --- | --- |
| Sessions completed per person | 12–40, averaging 29.8 |
| Total therapy sessions | 149 |
| Sessions in which BCI was successfully used to trigger stimulation | 148; one other session used conventional FEST due to connection failure |
| BCI detection sensitivity range | 69.5%–80.2% |
| Mean device setup time | 11 minutes 5 seconds |
| Primary functional outcome improvement exceeding MCID | 3/5 people |
| Secondary functional outcomes reaching MCID | 4/5 people |

Functional assessment was conducted without FES assistance, indicating that the observed improvement was not limited to assistance at the time. However only 3 people completed the discharge assessment, and none attended the planned 6-month follow-up. Because the participants were in the subacute recovery phase and there was no concurrent control, natural recovery or other treatment effects cannot be excluded (Jovanovic et al., 2021, Spinal Cord Ser Cases).

Scope of verification: PMC original text Abstract, Participants, Results, Tables 2–3, and follow-up statement. The study mainly supports clinical process feasibility and is insufficient to determine long-term efficacy.

#### 4. Pooled evidence specific to stroke upper-limb rehabilitation: Liang et al., 2026

A systematic review searched randomized trials through September 2025, including 12 studies with 619 participants, with FMA-UE as the main pooled outcome.

| Metric | Original abstract report |
| --- | --- |
| FMA-UE Mean Difference (MD) | +5.82 points |
| 95% confidence interval | 3.04–8.59 points |
| Heterogeneity I² | 39% |
| Certainty of evidence | Authors rated as moderate per GRADE |

The authors reported a mean difference of 8.45 points in the subacute subgroup and noted that certain training features were associated with larger effect sizes, but existing evidence is insufficient to formulate definitive parameter recommendations (Liang et al., 2026, Clin EEG Neurosci).

Interpretive boundaries:

- Mean differences and confidence intervals describe the group effect of pooled studies, not a guarantee of individual benefit.
- Different control methods, illness courses, and training configurations may affect pooled results. A larger subgroup point estimate does not automatically prove a significant between-subgroup difference.
- Exploratory associations of training parameters are not randomized dose comparisons and cannot be used to formulate an optimal stimulation prescription.
- This round verified only the formal published abstract and publication record, and has not yet checked item by item the allocation methods, duplicate cohorts, bias assessment, and GRADE downgrading rationale of included trials. Therefore the authors' reported certainty of evidence is not treated as a grading result independently completed by this node.

### Evidence Synthesis

Stroke upper-limb BCI-FES has controlled studies and pooled evidence supporting further evaluation as a candidate adjunct for motor rehabilitation. SCI hand rehabilitation has small controlled samples and feasibility evidence from actual rehabilitation facilities, but sustained effects and independent therapeutic effects relative to dose-matched FEST still need further confirmation.

Existing evidence is insufficient to determine a unified response rate applicable across diseases, injury severities, and limb tasks, nor can improved upper-limb scores be directly interpreted as restored independent walking, restored full hand function, or reduced caregiving burden. This node does not pool study data on its own, nor does it conduct technical-route rankings.

## Current Maturity and Translation Conditions

As of 2026-12-07, verified materials support the following scope:

- Stroke upper limb: human sham-feedback controlled and specific meta-analysis evidence exists.
- Spinal cord injury upper limb: randomized exploratory studies and single-group training evidence from specialized rehabilitation facilities exist.
- Lower limb and other diseases: this round's verification did not cover sufficiently complete original studies, so no maturity extrapolation is made.

The 2025 updated Canadian Stroke Best Practices support combining FES with task-oriented upper-limb training (strong recommendation, moderate-quality evidence); the UK NICE NG236 does not recommend routine upper-limb electrical stimulation for all stroke patients, but suggests considering a trial within comprehensive rehabilitation for suitable patients who have muscle contraction but cannot yet move against resistance (Canadian Stroke Best Practices, 2025, Upper Extremity Function; NICE, 2023, NG236).

Both recommendations target general electrical stimulation or FES rehabilitation, not BCI-FES-specific efficacy recommendations, and their applicability conditions and differences in wording across guidelines should not be ignored.

Further translation should focus on dose-matched clinical controls, blinded outcome assessment, cross-institution replication, long-term maintenance after assistance is withdrawn, therapist time and device setup burden, and usability across different severities of motor impairment.

This round did not verify regulatory authorization, commercial deployment, insurance payment, or home-use eligibility for specific BCI-FES products, and does not interpret academic trial results as a product having obtained clinical market access.

## Safety, Ethics, and Practical Limitations

### Reported Safety and Gaps

| Source | Verified information | Limitations |
| --- | --- | --- |
| Biasiucci 2018 | Study reported no study-related adverse events | 27 people, specific screening conditions and supervised setting (Biasiucci et al., 2018, Nat Commun) |
| Jovanovic 2021 | No adverse events reported across 149 sessions; one connection failure switched to conventional therapy | Only 5 people, rare risks cannot be excluded; no planned long-term follow-up (Jovanovic et al., 2021, Spinal Cord Ser Cases) |
| Liang 2026 | Abstract reported no serious adverse events in included studies | Safety-monitoring methods, reporting completeness, and nonserious events of all studies not verified (Liang et al., 2026, Clin EEG Neurosci) |

Detailed safety data from the Osuagwu et al. study were not obtained this round, so it is not used to judge absence of adverse events.

### Clinical and Engineering Risk Management

A professional clinical team is advised to assess skin condition, sensory impairment, peripheral neuromuscular response, fatigue, pain, abnormal contractions, and joint range limitations for each patient and device. For patients with implanted electronic devices, cardiac disease, or other comorbidities, suitability should be judged per specific device instructions and clinical norms, not by a uniform exclusion rule. The Biasiucci et al. trial did set exclusion conditions such as cardiac disease and active implanted devices, but that study's exclusion criteria do not constitute universal contraindications for all FES products (Biasiucci et al., 2018, Nat Commun).

Training in SCI patients should also account for injury-related autonomic and other complication risks. Systems are advised to provide false-trigger handling, manual stop, output limits, and safe states after failure. The above are risk-assessment recommendations, not measured risk incidence rates.

### Ethics and Practical Use

Study participants should be informed of the uncertainty of possible benefit, alternative rehabilitation options, and the difference between device-assisted performance and real voluntary function. Informed consent, the right to pause training and withdraw, and access permissions for storage and use of neural data should be made explicit.

For participants with low BCI detection ability or marked fatigue, inability to control the device stably should not be interpreted as insufficient willingness to train. Clinical value should be evaluated by combining actual functional benefit, patient goals, training burden, and resource cost.

This node does not provide individual treatment prescriptions for electrode placement, stimulation amplitude, pulse width, or frequency, nor does it support self-administering human stimulation without professional assessment.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Osuagwu et al., 2016, J Neural Eng) | Bethel C. A. Osuagwu, Leslie Wallace, Matthew Fraser, Aleksandra Vuckovic (2016). Rehabilitation of hand in subacute tetraplegic patients based on brain computer interface and functional electrical stimulation: a randomised pilot study. | Journal of Neural Engineering 13(6), 065002 | [DOI](https://doi.org/10.1088/1741-2560/13/6/065002)；[University of Glasgow repository](https://eprints.gla.ac.uk/128112/) | Human randomized exploratory trial | Verified institutional repository original abstract and publication record; 12 people, 20 sessions, neurophysiological and strength results; complete between-group statistics and follow-up not verified. |
| (Biasiucci et al., 2018, Nat Commun) | Andrea Biasiucci et al. (2018). Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke. | Nature Communications 9, 2421 | [DOI](https://doi.org/10.1038/s41467-018-04673-z)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6010454/) | Human double-blind sham-feedback controlled original study | Verified Results, Discussion, Methods, and related figures/tables text; 27 people, primary functional outcome, follow-up, and safety; retains the original sequential and balanced-allocation limitations. |
| (Jovanovic et al., 2021, Spinal Cord Ser Cases) | Lazar I. Jovanovic et al. (2021). Brain–computer interface-triggered functional electrical stimulation therapy for rehabilitation of reaching and grasping after spinal cord injury: a feasibility study. | Spinal Cord Series and Cases, 2021 | [DOI](https://doi.org/10.1038/s41394-020-00380-4)；[PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7979732/) | Human single-group feasibility study | Verified abstract, participants, Tables 2–3, results, and follow-up statement; 5 people, 149 sessions; no concurrent control, missing 6-month follow-up. |
| (Liang et al., 2026, Clin EEG Neurosci) | Fengjiao Liang, Xiang Chen, Baoying Li, Banghua Yang (2026). Brain-Computer Interface Combined with Functional Electrical Stimulation for Post-Stroke Upper Limb Motor Recovery: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]]. | Clinical EEG and Neuroscience 57(6), 529–541；published online 2026-04-15 | [DOI](https://doi.org/10.1177/15500594261441055)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/41983993/) | Systematic review and meta-analysis | Verified formal abstract; 12 trials, 619 people and pooled effect, authors' reported GRADE results; full-text included studies and parameter subgroups not independently verified. |
| (Canadian Stroke Best Practices, 2025, Upper Extremity Function) | Canadian Stroke Best Practices (2025). Upper Extremity Function – General Principles and Therapies. | Rehabilitation, Recovery and Community Participation Following Stroke, Part Two, 7th edition update, §1.2 | [Official recommendations page](https://www.strokebestpractices.ca/recommendations/stroke-rehabilitation-delivery/1-initial-stroke-rehabilitation-screening-and-assessment) | Clinical practice guideline | Verified official item 1.2 FES and task training recommendations, verification date 2026-12-07; not a BCI-FES-specific guideline. |
| (NICE, 2023, NG236) | National Institute for Health and Care Excellence (2023). Stroke rehabilitation in adults. | NICE guideline NG236, UK, 2023 | [Official recommendations page](https://www.nice.org.uk/guidance/ng236/chapter/Recommendations) | Clinical practice guideline | Verified upper-limb electrical stimulation recommendation content, verification date 2026-12-07; general electrical-stimulation applicability conditions, does not support direct inference of BCI combined approach efficacy. |
