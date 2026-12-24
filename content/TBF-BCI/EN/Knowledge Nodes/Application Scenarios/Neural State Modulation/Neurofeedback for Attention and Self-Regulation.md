---
publish: true
type: application
title: "Neurofeedback for Attention and Self-Regulation"
description: "Closed-loop brain interface applications for attention-function training and self-regulation of neural activity, covering EEG and real-time fMRI neurofeedback implementations, validation results in healthy populations and ADHD, and evidence boundaries for feedback specificity, functional transfer, and clinical translation."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Neurofeedback for Attention and Self-Regulation

> **One-line introduction:** [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] for attention and self-regulation uses online-measured brain activity to generate feedback, enabling participants to attempt to learn to regulate relevant neural activity or improve attention-task performance; positive results exist for specific experimental paradigms, but sham-feedback controls and synthesized clinical evidence are not yet sufficient to establish general attention-enhancement effects or treatment efficacy in attention-deficit/hyperactivity disorder. (Sitaram et al., 2017, Nat Rev Neurosci; Kimura et al., 2024, Imaging Neurosci; Westwood et al., 2025, JAMA Psychiatry)

## Quick Understanding

[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] (NF) is a form of biofeedback that uses brain activity as the feedback source. The system continuously or periodically measures brain signals, extracts preset features, and converts them into perceivable information such as graphics, sounds, game rewards, or changes in task difficulty. Under feedback conditions, the participant attempts to adjust their own state so that the target feature or task performance changes in the intended direction. (Sitaram et al., 2017, Nat Rev Neurosci; Ros et al., 2020, Brain)

For example, EEG neurofeedback can provide a reward when power in a specific frequency band meets a training condition; real-time functional magnetic resonance imaging neurofeedback can also change the discriminability of target stimuli in a sustained-attention task according to brain-activity patterns. (deBettencourt et al., 2015, Nat Neurosci; Dousset et al., 2025, Neuroimage)

The key to this application is feedback learning involving the participant, not one-way brain-state monitoring or automatic stimulation of brain tissue by the system. Three questions must be answered separately: can the system provide feedback genuinely related to brain activity, can the participant develop specific self-regulation ability with the help of feedback, and can that ability transfer to independent attention tasks and daily life. These three questions cannot substitute for one another.

Both attention-training studies in healthy adults and clinical studies in attention-deficit/hyperactivity disorder (ADHD) contain positive results and results finding no significant differences. In particular, studies with sham-feedback controls do not support directly attributing EEG changes during training or pre/post symptom changes to a specific effect of neurofeedback. (Kimura et al., 2024, Imaging Neurosci; Westwood et al., 2025, JAMA Psychiatry; Maaz et al., 2026, Commun Psychol)

## Application Needs and Applicable Scenarios

### Target Population and Functional Needs

| Target or scenario | Main functional goal | Scope of applicable evidence |
| --- | --- | --- |
| Attention training in healthy populations | Reduce attentional lapses in sustained-attention tasks, improve selective attention or related cognitive task performance | Laboratory randomized or controlled studies exist; real-world benefit in work, study, or driving cannot be directly inferred. (deBettencourt et al., 2015, Nat Neurosci; Kimura et al., 2024, Imaging Neurosci) |
| Children and adolescents with ADHD | Explore non-pharmacological intervention for inattention, hyperactivity/impulsivity, and related functional difficulties | Double-blind randomized trials and long-term follow-up exist, but feedback-specific efficacy is not sufficiently supported. ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Collaborative Group, 2023, J Am Acad Child Adolesc Psychiatry; Westwood et al., 2025, JAMA Psychiatry) |
| Adults with ADHD | Explore training protocols to improve core symptoms, cognitive performance, and self-management | Adult randomized studies and systematic reviews still do not provide convincing evidence of superiority over sham feedback. (Schönenberg et al., 2017, Lancet Psychiatry; Rotkiewicz et al., 2026, J Neurodev Disord) |
| Research on mechanisms of neural self-regulation | Verify whether specific brain activity can be feedback-dependently regulated and whether transferable learning forms | Requires simultaneous testing of target brain signals, behavioral outcomes, and non-specific effects. (Ros et al., 2020, Brain; Maaz et al., 2026, Commun Psychol) |

Attention training in healthy individuals belongs to performance enhancement or cognitive training research, while ADHD intervention belongs to clinical research; the two cannot share unverified efficacy conclusions. This node focuses on sustained attention, selective attention, and related neural self-regulation, and does not group all executive functions, emotion regulation, or broad self-control under the same clinical indication.

### Application Boundaries

Attention here includes dimensions operationalized in research tasks, such as maintaining attention, selecting target stimuli, and suppressing interference; self-regulation mainly refers to changing predefined neural activity or related behavior through feedback learning, and is not equivalent to willpower, emotional control, or personality change in the general sense.

Simply displaying an EEG-estimated attention level, automatically adjusting external tasks based on attention state without evaluating learning, biofeedback using peripheral physiological measures such as heart rate, and cognitive training that does not rely on neural signals should all be distinguished from the neurofeedback training focused on in this node. For real-time brain-state-driven task adjustment, it is counted as corresponding functional-training evidence only when a training effect is actually verified.

This node does not provide ADHD diagnostic rules or individualized treatment prescriptions, and does not treat neurofeedback as an established replacement for routine treatment. (Westwood et al., 2025, JAMA Psychiatry)

## Scientific and Technical Foundations

### Observables Used in Neurofeedback

| Signal and feature | Typical training task | Interpretive boundary |
| --- | --- | --- |
| Scalp electroencephalography (EEG) theta/beta ratio (TBR) | Reduce the ratio in some ADHD training protocols | The ratio is a relationship between power in two bands, not a direct measure of attention; a fixed ratio cannot serve as a universal disease indicator. |
| EEG sensorimotor rhythm (SMR) | Enhance 12–15 Hz activity in specific protocols | This frequency range is an operational definition in the relevant studies; increased power does not equal improved daily attention. |
| EEG alpha-band activity | Regulate alpha power at specific sites according to the training target | Alpha activity varies with task and time; enhancement or suppression cannot be uniformly interpreted as greater focus. |
| Slow cortical potentials (SCPs) | Train regulation of slow potential shifts | Different from band-power feedback; successful regulation must be judged according to the corresponding protocol. |
| Real-time functional magnetic resonance imaging (rtfMRI) brain-activity patterns | Estimate the current object of attention in a task using multivariate patterns and change feedback or stimulus presentation | The blood oxygen level dependent (BOLD) signal is a hemodynamic-related observable, not a direct measure of instantaneous neuronal firing. |

The above features come from actual studies and neurofeedback methodology literature. Band boundaries, electrode positions, referencing schemes, and regulation directions must be checked against the original studies for different protocols and cannot be interchanged on the basis of names alone. (Sitaram et al., 2017, Nat Rev Neurosci; deBettencourt et al., 2015, Nat Neurosci; Dousset et al., 2025, Neuroimage; Rotkiewicz et al., 2026, J Neurodev Disord; Maaz et al., 2026, Commun Psychol)

For example, in a TBR implementation that explicitly uses total band power, the feature can be written as:

$$
R_{\theta/\beta}(t)=\frac{P_{\theta}(t)}{P_{\beta}(t)}
$$

where $P_{\theta}(t)$ and $P_{\beta}(t)$ are theta- and beta-band powers within the same recording configuration and analysis time window; if both are expressed in the same power units, the ratio is dimensionless. This expression only illustrates the computational relationship of the ratio and does not represent the complete algorithm of any specific device. The same change in the ratio can arise from the numerator, the denominator, or both, so a specific neural mechanism cannot be determined from the ratio alone. Reporting an actual protocol also requires specifying band ranges, power-estimation methods, windows, normalization, artifact handling, and reward rules. (Ros et al., 2020, Brain)

### Feedback Closed Loop and Learning Mechanisms

The engineering relationship of neurofeedback can be summarized as: brain-signal acquisition → online feature computation → feedback generation according to training rules → participant adjusts state or behavior based on feedback → brain signals acquired again.

The correspondence between feedback and the target neural feature is a verifiable engineering property. Reinforcement learning, operant conditioning, strategy exploration, and neuroplasticity are relevant theories explaining neurofeedback learning; expectation, motivation, task practice, and interaction with training personnel may also influence outcomes. Observing only pre/post changes cannot determine the independent contribution of each mechanism. (Sitaram et al., 2017, Nat Rev Neurosci; Ros et al., 2020, Brain)

| Level | Question to verify |
| --- | --- |
| Signal validity | Does the feedback come from the target brain activity rather than eye movements, electromyography, or other artifacts? |
| Feedback-dependent learning | Compared with an appropriate control, does real feedback promote changes in the target feature in the trained direction? |
| Transfer of neural modulation | After feedback is withdrawn, can the participant continue regulating the target feature under specified conditions? |
| Behavioral transfer | Are reproducible improvements obtained on independent attention tasks? |
| Clinical or daily function | Do symptoms decrease and real-life function improve, and is the improvement maintained for a sufficient time? |

The above levels are organized according to the CRED-nf consensus on neurofeedback study design and reporting. Changes in brain signals and behavioral or clinical outcomes must be evaluated separately. (Ros et al., 2020, Brain)

### Specific and Non-Specific Changes

A preregistered 2026 study by Maaz and colleagues found that in a single alpha-enhancement session, alpha power increased over time in the real-feedback, sham-feedback, and independent passive-viewing groups alike, with a similar trend also present in the no-feedback transfer phase. The passive group came from a separate prior experiment and was not randomly assigned concurrently with the two randomized feedback groups. This result indicates that under this protocol, even when the neural metric moves toward the target direction, it is insufficient to prove that participants learned feedback-dependent voluntary control. (Maaz et al., 2026, Commun Psychol)

This does not mean that all neurofeedback protocols are incapable of producing learning; rather, it requires studies to distinguish time effects, fatigue, repeated measurement, and feedback-specific effects.

## Implementation Routes and Interaction Tasks

### Main Implementation Routes

| Implementation | Actual interaction and task | Existing validation or limits |
| --- | --- | --- |
| EEG band-power or power-ratio feedback | Record EEG via electrodes, generate audiovisual feedback or rewards based on feature and threshold, participant attempts to change the target feature | TBR and SMR have been used in controlled studies; clinical benefit and brain-activity changes must be evaluated separately. ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Collaborative Group, 2023, J Am Acad Child Adolesc Psychiatry; Dousset et al., 2025, Neuroimage) |
| EEG slow cortical potential feedback | Provide feedback based on slow potential shifts and train regulation in a specified direction | A training protocol distinct from band-power feedback; this round relies on methodological information in reviews and does not quantify efficacy independently. (Rotkiewicz et al., 2026, J Neurodev Disord) |
| rtfMRI multivariate-pattern feedback | Estimate the object of attention online and provide feedback by altering task-stimulus composition or difficulty | Short-term controlled validation in sustained-attention tasks in healthy participants; depends on scanner equipment and real-time analysis conditions. (deBettencourt et al., 2015, Nat Neurosci) |

A representative task: deBettencourt and colleagues superimposed face and scene images and asked participants to attend to a designated category while performing a sustained-attention task. The online brain-activity pattern was used to estimate the object of attention; when the neural indicator suggested attention had drifted, the relative visibility of target information was reduced, making the task harder; control participants received feedback generated from another participant's brain activity. This task embeds brain-state feedback into the task itself and does not require participants to directly read EEG power values. (deBettencourt et al., 2015, Nat Neurosci)

### Training and Evaluation Flow

1. **Baseline and task definition:** Specify the training target, population, attention task, and evaluation endpoints; record baseline performance and relevant medication, sleep, or training conditions.
2. **Acquisition and calibration:** Configure brain-signal acquisition equipment, check data quality, and define feedback features, initial thresholds, and artifact handling.
3. **Feedback training:** Deliver genuine neural-activity-related feedback according to the protocol; record the number of sessions, duration of each, reward ratio, and participant strategies as required by the experimental design.
4. **Learning test:** Record the target feature within sessions, across training days, and after feedback withdrawal; set matched sham-feedback or other control conditions where necessary.
5. **Functional and follow-up evaluation:** Test transfer and maintenance through independent attention tasks, clinical scales, and daily-function evaluation, while recording dropout, adverse experiences, and training burden.

This flow is summarized from the CRED-nf consensus and representative human studies; it is a research and evaluation framework, not a uniform clinical prescription. No universally optimal training frequency, session count, or threshold is established by the evidence in this node. (Ros et al., 2020, Brain; deBettencourt et al., 2015, Nat Neurosci)

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Dimension | Metrics and interpretive requirements |
| --- | --- |
| Online feedback performance | Proportion of valid signal, correspondence between feedback and target feature, feature update cycle, and actual latency; feedback refresh rate is not equal to sampling rate or end-to-end latency. |
| Neural learning | Change in target band power, power ratio, or brain-activity pattern relative to a preset baseline; report within-session, between-session, and no-feedback transfer results separately. |
| Attention-task performance | Accuracy, omissions, false alarms, reaction time and its variability, discriminability, etc.; specify task structure and account for speed–accuracy trade-offs. |
| Neurophysiological auxiliary metrics | Such as the P3b component of event-related potentials (ERPs); not a substitute for actual attentive behavior or clinical efficacy. |
| Clinical symptoms | ADHD inattention, hyperactivity/impulsivity, and total symptom scales; specify rater identity (parent, teacher, self, clinician) and blinding. |
| Maintenance and real-world function | Maintenance after feedback withdrawal, transfer to untrained tasks, academic or occupational function, quality of life, and follow-up duration. |
| Use burden and safety | Training time, completion rate, reasons for dropout, training-related discomfort, and changes in clinical symptoms. |

These dimensions form an evaluation framework proposed on the basis of relevant studies and reporting consensus; they do not imply that every metric has been collected or validated in all studies. (Ros et al., 2020, Brain; Dousset et al., 2025, Neuroimage; Westwood et al., 2025, JAMA Psychiatry)

### Healthy Populations and Neural Learning: Representative Evidence

| Study | Subjects, design, and task | Results | Interpretive boundary |
| --- | --- | --- | --- |
| (deBettencourt et al., 2015, Nat Neurosci) | Healthy participants; 16 each in real rtfMRI feedback and feedback derived from other participants; pre-training test, one scanning training session, and post-training test on different days | Sustained-attention task performance improved in the real-feedback group relative to the control group; the study also reported changes in the neural representation of attentional state. | All experiments completed within 5 days; experimenters were not blinded to group assignment, so long-term daily attention enhancement cannot be established. |
| (Kimura et al., 2024, Imaging Neurosci) | Systematic review of attention-training systems in healthy adults; 41 randomized trials entered the qualitative review and 15 (569 participants) entered the meta-analysis | Pooled standardized mean difference (SMD) for overall attention performance was 0.27 (95% CI 0.10–0.44); when restricted to 8 sham-feedback-controlled trials, the pooled effect was not significant. | Search through June 2022; the small overall effect does not demonstrate a specific effect of real feedback and does not include all subsequent trials. |
| (Dousset et al., 2025, Neuroimage) | 50 healthy participants randomly assigned to real SMR (12–15 Hz) or sham-feedback training; bimodal Oddball task and ERP measurement before and after 10 sessions | The abstract reports higher absolute SMR power (p = 0.040, d = 0.58), beta power (p = 0.036, d = 0.58), and larger P3b amplitude (p = 0.044, partial η² = 0.08) in the real-feedback group. | The neurophysiological results from the verified abstract are used here and must not be rewritten as significant improvements in behavioral accuracy or daily function. |
| (Maaz et al., 2026, Commun Psychol) | Healthy young adults, single alpha-enhancement session; double-blind randomized 30 real feedback, 30 sham feedback, plus comparison with 32 participants from an independent prior passive-viewing group | Alpha power increased over time, but the trend did not depend on feedback authenticity, engagement in active regulation, or feedback-update frequency; similar increases appeared in the no-feedback phase. | Single training session and a specific alpha-enhancement task; the passive group was not a concurrent randomized control, and results should not be generalized to all bands or multi-session protocols. |

### ADHD Clinical Research and Synthesized Evidence

| Study | Subjects, design, and comparator | Results | Interpretive boundary |
| --- | --- | --- | --- |
| (Schönenberg et al., 2017, Lancet Psychiatry) | Adults with ADHD; randomized to 30 sessions of real theta/beta feedback, 15 sham sessions followed by 15 real sessions, or 12 sessions of metacognitive group therapy | Symptoms improved in all three groups; real feedback was not shown superior to comparators; no treatment- or study-related serious adverse events were reported. | The sham group received real feedback in its second half, and the psychotherapy group knew which intervention it received; the three groups cannot be interpreted as fully blinded comparisons throughout or as strictly equivalent. |
| ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Collaborative Group, 2023, J Am Acad Child Adolesc Psychiatry) | 142 children aged 7–10 with ADHD randomized to 38 sessions of real TBR feedback (84) or matched control based on pre-recorded EEG from other children (58); 120 completed 25-month follow-up after baseline | On the parent-rated inattention primary endpoint, both groups improved from baseline (within-group d = 1.63 and 1.42 respectively), with no significant between-group difference (p = 0.47); follow-up was about 21 months after training ended. | Long-term follow-up of the same randomized trial, not an additional independent trial; large within-group effects do not prove a specific efficacy of TBR regulation. |
| (Westwood et al., 2025, JAMA Psychiatry) | 38 randomized trials, 2472 participants aged 5–40; primary analysis emphasized raters likely to be blinded | Total-symptom primary analysis: 20 trials, 1214 participants, SMD = 0.04 (95% CI −0.10 to 0.18); restricted to standard protocols: 9 trials, 681 participants, SMD = 0.21 (95% CI 0.02–0.40). | The overall primary endpoint was not significant; the limited positive result for standard protocols cannot replace the overall conclusion. |
| (Rotkiewicz et al., 2026, J Neurodev Disord) | Systematic review of EEG neurofeedback in adults with ADHD; 7 studies, 390 participants, including 3 randomized trials and 4 non-randomized studies; search through October 2025 | Non-randomized and individualized studies reported larger symptom changes, while effects of randomized studies relative to comparators were smaller and generally non-significant; cognitive and electrophysiological results were inconsistent. | Methods and comparators differed considerably; no reliable conclusion was established that individualized protocols outperform standard protocols or placebo controls. |

### How to Interpret These Results

Westwood and colleagues observed only a small significant effect on processing speed among neuropsychological outcomes (15 studies, 909 participants, SMD = 0.35, 95% CI 0.01–0.69), with no significant improvements in attention, inhibition, or verbal or visual working memory. In their long-term analysis (mean about 6 months, range 6–12 months), no significant overall benefit appeared on outcomes other than processing speed, and the processing-speed result showed heterogeneity. (Westwood et al., 2025, JAMA Psychiatry)

Therefore, brain-activity changes in attention training, improvements on specific tasks, within-group symptom improvements in ADHD, and clinically specific effects under blinded controlled conditions must be described separately. Positive results from healthy-adult studies also cannot be directly extrapolated to clinical treatment of children or adults with ADHD.

Failure to detect significant differences in sham-feedback trials does not mean all protocols have been proven ineffective, nor does it establish strict equivalence; however, current synthesized evidence is insufficient to support neurofeedback as an independently effective treatment for ADHD, or to promise stable, broad attention enhancement in healthy individuals. Subsequent studies may still validate specific feedback protocols, learner characteristics, and specific functional endpoints. (Kimura et al., 2024, Imaging Neurosci; Westwood et al., 2025, JAMA Psychiatry; Rotkiewicz et al., 2026, J Neurodev Disord)

## Current Maturity and Translation Conditions

### Research Validation and Clinical Guidelines

EEG and rtfMRI neurofeedback have been implemented as online human training, and some EEG protocols have been evaluated in multiple training sessions, randomized controlled trials, and long-term follow-up. Engineering feasibility does not imply that clinical benefit has been adequately established. Especially for ADHD, the neurofeedback section of the Australian ADHD clinical practice guideline notes that evidence at that time was insufficient to form a recommendation on neurofeedback, and therefore made no specific recommendation. This is consistent with the efficacy uncertainty indicated by newer syntheses of randomized studies, though the search scopes and conclusion dates of the guideline and reviews differ. (AADPA, 2022, ADHD Guideline—[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]]; Westwood et al., 2025, JAMA Psychiatry)

### Regulatory Boundaries of Specific Systems

On March 13, 2026, the U.S. FDA issued a substantial-equivalence decision for the IASIS i2 Relaxation [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] System (510(k) K252923). Its formal intended use is relaxation and stress reduction via EEG biofeedback, labeled for prescription use. This case shows that some neurofeedback devices already have marketing authorization for specific purposes, but that authorization does not include an indication for ADHD treatment or attention enhancement and cannot be used to prove clinical efficacy for those functions. (FDA, 2026, 510(k) K252923)

Regulatory verification date: 2026-12-07. This round verified the FDA decision record and formal intended-use page for that specific U.S. device, and did not exhaustively check all related U.S. devices, subsequent changes, or regulatory status in other countries and regions. It cannot be asserted on this basis that no products with other intended uses exist globally.

### Conditions for Further Application

- Establish a reproducible correspondence between the neural feature to be trained and specific tasks and target populations.
- Demonstrate feedback-signal quality, genuine feedback dependence, and regulation capability after feedback withdrawal.
- Use credible controls and blinded evaluation, prespecify primary outcomes, and adequately document training burden and adverse events.
- Verify long-term functional improvement in target settings rather than reporting only laboratory-task or EEG changes.
- Clinical application requires clarifying the relationship with existing treatments, patient selection, professional qualifications, and follow-up requirements; availability of consumer products cannot substitute for this evidence.

The above are translation requirements summarized from neurofeedback research consensus and existing evidence, not promulgated uniform equipment standards or clinical operating procedures. (Ros et al., 2020, Brain; Westwood et al., 2025, JAMA Psychiatry)

## Safety, Ethics, and Practical Limits

### Safety and Training Burden

This node primarily discusses non-invasive neural recording and perceptual feedback, and does not include transcranial electrical stimulation or implant surgery. Non-invasiveness itself does not prove that all training protocols are risk-free. Training discomfort, symptom changes, reasons for dropout, and other adverse events should be recorded and evaluated by professionals when needed. Randomized studies in adults with ADHD reported no treatment- or study-related serious adverse events, and a 2026 review of adult EEG neurofeedback also observed no treatment-related adverse events; these conclusions are limited by the size and reporting quality of included studies and cannot be used to estimate adverse-event rates across all devices or protocols. (Schönenberg et al., 2017, Lancet Psychiatry; Rotkiewicz et al., 2026, J Neurodev Disord)

This round did not verify sufficient unified safety data to quantify the incidence of headache, fatigue, or other specific adverse experiences, and makes no quantitative conclusion.

Multiple training sessions require participants to invest time and attentional effort, and may incur transportation, equipment, professional-service, and opportunity costs. Studies using rtfMRI additionally depend on scanner facilities and corresponding safety management. The verified representative studies are insufficient to determine cost-effectiveness or optimal training dose across different settings. (deBettencourt et al., 2015, Nat Neurosci; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] Collaborative Group, 2023, J Am Acad Child Adolesc Psychiatry)

### Signal Reliability and Interpretation Risks

Eye movements, facial muscle activity, movements, and other artifacts can affect EEG or imaging features, so online artifact handling and differences in artifacts across experimental conditions must be described. Spontaneous EEG fluctuations, strategy changes, and fatigue may also be misjudged as learning effects. Training rewards should have a transparent, verifiable neural-signal basis, and unverified composite scores should not be described directly as objective measurements of an individual's attentional capacity or mental health. (Ros et al., 2020, Brain; Maaz et al., 2026, Commun Psychol)

### Informed Consent, Child Protection, and Data Governance

When using neurofeedback, the purpose of training, limits of evidence, uses of collected data, and conditions under which participants may withdraw should be made explicit. For children or clinical patients, guardian consent and age-appropriate participant informed-assent arrangements must follow applicable ethical requirements, and unproven efficacy claims must not delay existing treatment.

When attention-related feedback is used in schools or workplaces, single brain-signal scores must be prevented from being used directly for ability ranking, punishment, recruitment screening, or medical diagnosis; collection, storage, sharing, and secondary use of neural data require clear authorization. The above are application-governance requirements proposed in this node, not factual statements that existing products have committed infringements or incidents.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Sitaram et al., 2017, Nat Rev Neurosci) | Sitaram R, et al. (2017). Closed-loop brain training: the science of neurofeedback. | Nature Reviews Neuroscience, 18, 86–100. | [10.1038/nrn.2016.164](https://doi.org/10.1038/nrn.2016.164) | Academic review | Verified PubMed abstract and journal Key Points and glossary; a 2019 [author correction](https://doi.org/10.1038/s41583-019-0161-1) concerned author affiliations and funding and does not change the core content cited here. |
| (Ros et al., 2020, Brain) | Ros T, et al. (2020). Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist). | Brain, 143(6), 1674–1685. | [10.1093/brain/awaa009](https://doi.org/10.1093/brain/awaa009) | Expert consensus on study design and reporting | Verified items on controls, blinding, artifacts, feedback configuration, and learning assessment in the journal body; not efficacy evidence or a mandatory regulatory standard. |
| (deBettencourt et al., 2015, Nat Neurosci) | deBettencourt MT, Cohen JD, Lee RF, Norman KA & Turk-Browne NB (2015). Closed-loop training of attention with real-time brain imaging. | Nature Neuroscience, 18, 470–475. | [10.1038/nn.3940](https://doi.org/10.1038/nn.3940) | Human attention-training controlled experiment | Verified journal abstract and stimulus, training flow, and grouping information in PMC Methods; unverified specific effect sizes not cited. |
| (Kimura et al., 2024, Imaging Neurosci) | Kimura I, et al. (2024). Efficacy of neurofeedback training for improving attentional performance in healthy adults: A systematic review and meta-analysis. | Imaging Neuroscience, 2; published 2024-01-05. | [10.1162/imag\_a\_00053](https://doi.org/10.1162/imag_a_00053) | Systematic review and meta-analysis of randomized trials | Verified PubMed and PMC abstracts; distinguishes overall effect from sham-feedback subgroup; search through June 2022. |
| (Dousset et al., 2025, Neuroimage) | Dousset C, et al. (2025). Enhancing attentional processing through sensorimotor neurofeedback training: evidence from a placebo-controlled, double-blind, event-related potentials study. | NeuroImage, 324, 121608; published online 2025-11-21. | [10.1016/j.neuroimage.2025.121608](https://doi.org/10.1016/j.neuroimage.2025.121608) | Double-blind sham-feedback randomized trial | Verified full PubMed abstract, limited to training and EEG/ERP results reported in the abstract; full-text behavioral results not verified. |
| (Maaz et al., 2026, Commun Psychol) | Maaz J, Waroquier L, Dia A, Paban V & Rey A (2026). Alpha power increases spontaneously during a neurofeedback session. | Communications Psychology, 4, 75; 2026-03-12. | [10.1038/s44271-026-00431-w](https://doi.org/10.1038/s44271-026-00431-w) | Preregistered double-blind sham-feedback randomized experiment with independent passive-group comparison | Verified PMC body introduction, Figure 1, passages related to Results Figures 3–4, and Discussion; the passive group came from a previous study; not generalizable to all protocols. |
| (Schönenberg et al., 2017, Lancet Psychiatry) | Schönenberg M, et al. (2017). [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]], sham neurofeedback, and cognitive-behavioural group therapy in adults with attention-deficit hyperactivity disorder: a triple-blind, randomised, controlled trial. | The Lancet Psychiatry, 4(9), 673–684. | [10.1016/S2215-0366(17)30291-2](https://doi.org/10.1016/S2215-0366\(17\)30291-2) | Randomized controlled trial in adults with ADHD | Verified PubMed abstract information on interventions, blinding, interpretation, and serious adverse events; note mid-study switch in the sham group. |
| ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Collaborative Group, 2023, J Am Acad Child Adolesc Psychiatry) | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Collaborative Group (2023). [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] for Attention-Deficit/Hyperactivity Disorder: 25-Month Follow-up of Double-Blind Randomized Controlled Trial. | Journal of the American Academy of Child & Adolescent Psychiatry, 62(4), 435–446; published online 2022-12-12. | [10.1016/j.jaac.2022.07.862](https://doi.org/10.1016/j.jaac.2022.07.862) | Long-term follow-up of a double-blind randomized trial | Verified PubMed abstract and PMC Results; primary endpoint, denominator, and within-group effect sizes come from the same follow-up, not an additional independent trial. |
| (Westwood et al., 2025, JAMA Psychiatry) | Westwood SJ, et al. (2025). [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] for Attention-Deficit/Hyperactivity Disorder: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] and [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Meta-Analysis\|Meta-Analysis]]. | JAMA Psychiatry, 82(2), 118–129; published online 2024-12-11. | [10.1001/jamapsychiatry.2024.3702](https://doi.org/10.1001/jamapsychiatry.2024.3702) | Systematic review and meta-analysis of randomized trials | Verified journal abstract, primary and secondary outcomes, and long-term follow-up results; distinguishes overall analysis from standard-protocol sensitivity analysis. |
| (Rotkiewicz et al., 2026, J Neurodev Disord) | Rotkiewicz M, Yachou Y, Charef S, Bouaziz N & Januel D (2026). Effects of EEG neurofeedback in adults with attention-deficit/hyperactivity disorder: a systematic review of randomised and non-randomised studies. | Journal of Neurodevelopmental Disorders, 18, 59; published 2026-07-22. | [10.1186/s11689-026-09720-1](https://doi.org/10.1186/s11689-026-09720-1) | Systematic review of randomized and non-randomized studies | Verified journal and PubMed abstracts; organized study counts, protocols, and overall conclusions only from actually visible content; search through October 2025. |
| (AADPA, 2022, ADHD Guideline—[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]]) | Australasian ADHD Professionals Association (2022). Australian Evidence-Based Clinical Practice Guideline for ADHD — [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] and ADHD. | Australian ADHD clinical guideline online chapter. | [Neurofeedback and ADHD](https://adhdguideline.aadpa.com.au/non-pharmacological/neurofeedback/) | Clinical guideline and evidence-to-recommendation statement | Verified the Evidence-to-recommendation statement; the guideline made no recommendation on neurofeedback, verified 2026-12-07; not claimed to be a globally uniform guideline. |
| (FDA, 2026, 510(k) K252923) | U.S. Food and Drug Administration (2026). IASIS i2 Relaxation [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] System — 510(k) K252923. | Devices@FDA; decision date 2026-03-13. | [FDA decision record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K252923); [formal intended use, p. 4](https://www.accessdata.fda.gov/cdrh_docs/pdf25/K252923.pdf#page=4) | Formal regulatory material | Verified substantial-equivalence decision, intended-use page image, and prescription-use labeling; verified 2026-12-07; relaxation and stress-reduction intended use cannot be extrapolated to ADHD treatment or attention-enhancement authorization. |
