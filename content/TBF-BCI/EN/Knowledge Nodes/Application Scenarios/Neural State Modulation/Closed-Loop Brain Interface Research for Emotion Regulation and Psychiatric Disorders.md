---
publish: true
type: application
title: "Closed-Loop Brain Interface Research for Emotion Regulation and Psychiatric Disorders"
description: "Closed-loop brain interface research targeting emotion state regulation and psychiatric symptom intervention, covering neural state representation, neurofeedback, and responsive neurostimulation, with human evidence for depression, obsessive-compulsive disorder, and post-traumatic stress disorder, clinical translation conditions, and ethical limits."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# Closed-Loop Brain Interface Research for Emotion Regulation and Psychiatric Disorders

> **One-line introduction:** This application uses online sensing and feedback of brain activity to support individuals in learning to regulate relevant neural activity, or automatically delivers stimulation based on patient symptom-related neural signals, to explore the possibility of emotion regulation and improvement of psychiatric symptoms; randomized non-invasive neurofeedback trials and implantable responsive-stimulation case evidence exist, but are not yet sufficient to establish general clinical efficacy. (Young et al., 2017, Am J Psychiatry; Scangos et al., 2021, Nat Med; Kabotyanski et al., 2026, Biol Psychiatry)

## Quick Understanding

When closed-loop brain interfaces are used in emotion and psychiatric disorder research, the core task is not to control an external device, but to form feedback from neural information related to emotion, symptoms, or relevant cognitive functions, thereby attempting to change the patient's own functional state. Existing studies mainly adopt two feedback paths:

- **[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]]:** The system converts measured brain-activity features into feedback the participant can understand, and the participant attempts to regulate their own brain activity through mental strategies and training.
- **Responsive neurostimulation:** The system identifies predefined neural-activity features online and automatically delivers or adjusts stimulation based on the detection result, without requiring the patient to actively issue a command for each stimulation.

For example, real-time functional magnetic resonance imaging neurofeedback studies present amygdala blood-oxygen-related activity to patients with depression while they attempt to regulate activity in that region during recall of positive personal experiences; an implantable study established a feedback relationship between an individualized neural biomarker and a stimulation target in one patient with treatment-resistant depression. (Young et al., 2017, Am J Psychiatry; Scangos et al., 2021, Nat Med)

Decoding emotion is itself state sensing and does not equal successful regulation; changes in neural activity do not equal clinical symptom improvement; and symptom improvement in a case does not equal an established therapy for a disease population. This node includes neurofeedback and therapeutic closed-loop neuromodulation within the broad scope of brain interface research, while retaining their functional difference from voluntary-intent-driven BCI. This is a scope choice of this node, not a unified disciplinary classification definition.

## Application Needs and Applicable Scenarios

### Target Population and Functional Needs

Emotion regulation research involves modulating affective experience, reactivity, and related cognitive processes. Psychiatric disorder research must be evaluated against specific diagnoses, symptom dimensions, clinical severity, and actual functional impairment; ordinary mood fluctuations must not be directly equated with psychiatric disorders.

| Application target or scenario | Actual functional goal in research | Boundary of existing evidence |
| --- | --- | --- |
| Major depressive disorder (MDD) | Improve depressive symptoms; explore regulation of positive affect processing, memory, and emotional reactivity | Randomized controlled trials of real-time fMRI neurofeedback exist; overall certainty of efficacy evidence remains limited. (Young et al., 2017, Am J Psychiatry; González Méndez et al., 2022, J Clin Med) |
| Treatment-resistant depression (TRD) | Individualized intervention for severe, long-lasting depressive symptoms with insufficient response to conventional treatments | Implantable closed-loop case and subsequent clinical trial protocol exist; a case cannot establish general indications. (Scangos et al., 2021, Nat Med; UCSF, undated, NCT04004169) |
| Obsessive-compulsive disorder (OCD) | Reduce distress associated with obsessions, compulsive behaviors, and their daily functional burden | Individualized responsive-stimulation cases and symptom-related brain-activity studies exist. (Nho et al., 2024, Neuron; Nho et al., 2026, Cell) |
| Post-traumatic stress disorder (PTSD) | Explore neural activity associated with trauma cues and symptom exacerbation and reduce disease symptom burden | Implantable responsive stimulation has a human pilot study, but with an extremely small sample. (Gill et al., 2023, Nat Commun) |
| Transdiagnostic cognitive-function research | Identify neural or behavioral states of insufficient cognitive control and explore intervention | Short-term modulation of a conflict task has been validated in participants undergoing intracranial epilepsy monitoring; this is not equivalent to having treated depression or anxiety disorders. (Basu et al., 2023, Nat Biomed Eng) |

Patients with treatment-resistant psychiatric disorders are the actual subjects of some invasive studies, not everyone with emotion regulation needs. The UCSF-registered feasibility study of closed-loop DBS for treatment-resistant depression sets strict inclusion criteria including long depressive episodes, failure of multiple prior treatments, and symptom severity, including requirements relating to prior electroconvulsive therapy. These are selection criteria of a specific trial and should not serve as a general definition of treatment-resistant depression or as implantation eligibility. (UCSF, undated, NCT04004169)

### Scope of This Node

This node concerns research that actually obtains neural information, forms feedback, and attempts to regulate functions related to emotion or psychiatric disorders. Pure affect classification, static imaging-guided stimulation target selection, conventional continuous stimulation, and psychotherapy without neurofeedback are not counted as implemented neural-signal closed-loop interventions; where necessary they serve as evidence background or comparators.

MDD/TRD, OCD, and PTSD are the main clinical evidence targets. Other psychiatric disorders, consumer-grade emotion recognition in healthy populations, attention training, and addiction-related applications are not comprehensively covered. This node does not provide diagnostic criteria, individual treatment advice, or operating parameters for self-administered stimulation.

## Scientific and Technical Foundations

### Emotional States and Neural Signals

Emotional states, mood, and psychiatric disorder symptoms are not the same measurement object. Momentary emotional experience, mood changes over hours or days, and longer-term symptoms reflected in clinical scales can have different time scales. Closed-loop research in psychiatric disorders must first specify which state is to be detected and regulated, and how that state relates to the clinical goal. (Kabotyanski et al., 2026, Biol Psychiatry)

Sani and colleagues constructed individualized dynamic encoding and decoding models from multi-day brain activity recordings and intermittent mood self-ratings in 7 patients with epilepsy undergoing intracranial monitoring. The results support the preliminary feasibility of estimating individual mood changes from multi-site intracranial recordings, with limbic-system signals making an important contribution. This study is not a psychiatric disorder diagnostic model, nor did it validate the use of decoding results for treatment. (Sani et al., 2018, Nat Biotechnol)

Neural-activity indicators used in different studies have specific objects and recording conditions:

| Signal or feature | Corresponding research context | Interpretive limits |
| --- | --- | --- |
| Spatiotemporal and spectral features of multi-site intracranial electroencephalography (iEEG) | Individual mood-change modeling | Intermittent self-ratings serve as reference labels; electrode coverage and epilepsy-monitoring subjects limit generalization. (Sani et al., 2018, Nat Biotechnol) |
| [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Amygdala\|Amygdala]] gamma-band power | Distinguishing symptom-severity states in a case of treatment-resistant depression and use in individualized responsive-stimulation research | A case-specific biomarker, not a universal diagnostic indicator for all MDD patients. (Scangos et al., 2021, Nat Med) |
| Time-domain area-related features of low-frequency ventral striatal activity | Detection of obsessions and related distress states in an OCD case | Feedback relationship established only for a specific patient and electrode configuration. (Nho et al., 2024, Neuron) |
| [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Amygdala\|Amygdala]] theta-band power (5–9 Hz) | Negative experiences and symptom exacerbation states in the PTSD pilot study | This band is the analysis range of that study, not a universal, specific PTSD or fear detector. (Gill et al., 2023, Nat Commun) |
| Low-gamma power in the anteromedial orbitofrontal cortex | Correlated with distress during symptom provocation in a 2026 OCD intracranial recording study | Supports candidate symptom biomarkers and stimulation-response research; the correlation itself does not constitute validation of automatic closed-loop treatment. (Nho et al., 2026, Cell) |
| Blood oxygen level dependent (BOLD) signal in real-time fMRI | Positive autobiographical memory neurofeedback training targeting amygdala activity | A hemodynamic-related signal rather than a direct recording of neuronal firing; the feedback task and natural emotional state should be evaluated separately. (Young et al., 2017, Am J Psychiatry) |

### Neural Biomarkers, State Inference, and Clinical Outcomes

The different information levels in a closed loop should be separated:

| Level | Meaning |
| --- | --- |
| Actual observation | Local or multi-site electrical activity recorded by electrodes, or BOLD signal recorded by fMRI. |
| Feature | Band power, time-domain feature, or regional activity change extracted from the signal. |
| Reference label | Self-rating, symptom scale, task performance, or clinical observation obtained at a specific time point. |
| State estimate | Algorithmic output estimating a predefined state based on the relationship between features and labels. |
| Feedback decision | Decision on what feedback to present or what intervention to deliver, based on the estimate, preset rules, and safety limits. |
| Clinical outcome | Actual benefit confirmed through independent symptom, function, safety, and quality-of-life evaluation. |

Neural activity related to individual mood and symptoms can be influenced by many factors, and a single feature cannot automatically be interpreted as a specific psychological content. That a biomarker predicts symptoms in training data does not mean it will maintain the same performance in other patients, different environments, or during sustained stimulation. Biomarkers used to trigger treatment and those used to track long-term treatment response may also differ. Relevant reviews specifically emphasize considering the time constants of neural-signal–behavior relationships across different psychiatric disorders, rather than directly copying control time scales from movement disorders or epilepsy. (Sani et al., 2018, Nat Biotechnol; Kabotyanski et al., 2026, Biol Psychiatry)

### Mechanisms of the Two Main Closed Loops

**[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback|Neurofeedback]] closed loop:** Feedback serves as external information from which the participant learns to regulate brain activity. Whether neural activity can be changed toward the target, whether regulation can be maintained after feedback is withdrawn, and whether symptoms improve are questions requiring separate verification. Factors such as positive memory practice and participant expectations also require appropriate controls to evaluate the contribution of neurofeedback itself. (Young et al., 2017, Am J Psychiatry; González Méndez et al., 2022, J Clin Med)

**Automatic-stimulation closed loop:** Neural-activity features are used to estimate symptom-related states and deliver stimulation when conditions are met. Existing cases show that an individualized detection–stimulation system can be built; however, a feedback marker being correlated with symptoms does not mean that marker is the sole causal mechanism of the disease, and symptom improvement from stimulation cannot be attributed solely to direct suppression of that signal on the basis of correlation. (Scangos et al., 2021, Nat Med; Nho et al., 2024, Neuron; Kabotyanski et al., 2026, Biol Psychiatry)

## Implementation Routes and Interaction Tasks

### Non-Invasive Neurofeedback

Taking the real-time fMRI amygdala neurofeedback (rtfMRI-nf) of Young and colleagues as an example, the main task is to provide participants with feedback on target-region activity while they recall positive autobiographical memories, so they attempt to increase the task-related hemodynamic response in that region. The study included a parietal control-region feedback group to distinguish the effects of target-region feedback from general training processes. (Young et al., 2017, Am J Psychiatry)

The study flow can be summarized as:

1. Conduct clinical symptom and baseline brain-activity assessment to determine the task and feedback region.
2. Acquire and process fMRI signals online during scanning.
3. Provide the participant with feedback on regional activity and implement the agreed mental task.
4. Compare pre- and post-training brain activity, behavioral performance, and clinical symptoms; assess transfer of regulation under no-feedback conditions and follow-up outcomes according to the study design.

In this type of closed loop, active learning by the participant is the key link; displaying feedback must not be equated with automatic stimulation therapy. The scanning environment and training resources of real-time fMRI also limit direct transfer to daily life. (Young et al., 2017, Am J Psychiatry; González Méndez et al., 2022, J Clin Med)

### Implantable Responsive Stimulation

Taking the case of treatment-resistant depression reported by Scangos and colleagues as an example, the study first identified an individualized symptom biomarker and a location likely to produce therapeutic effects through multi-day intracranial recording and focal stimulation, then implanted a device capable of both sensing and stimulation, establishing a neural-signal-driven closed-loop treatment. The workflow emphasizes within-individual mapping before configuring long-term feedback control. (Scangos et al., 2021, Nat Med)

The corresponding UCSF study NCT04004169 divides the work into staged intracranial mapping, implantation and individualized programming of a sensing-and-stimulation device, and subsequent evaluation containing stimulation-on and stimulation-off periods. Only subjects meeting the corresponding conditions proceed to the next stage. A registered trial procedure does not mean all stages have been completed or that prespecified results were obtained. (UCSF, undated, NCT04004169)

The general task chain is:

Neural activity acquisition → feature extraction → individualized symptom-state determination → stimulation delivery under preset limits → recording of device and clinical status → review and optimization by the research and clinical team.

This chain is a summary of implementations in the relevant studies, not the control algorithm or implantation programming guide of a specific product. Clinical personnel still need to manage state labels, stimulation responses, abnormal events, and long-term follow-up. An automatic closed loop does not mean eliminating physician supervision.

### Transdiagnostic Cognitive-Control Research

Basu and colleagues studied cognitive conflict tasks in participants undergoing intracranial epilepsy monitoring, comparing closed-loop stimulation during states of insufficient cognitive control with open-loop stimulation, and exploring estimation of single-trial performance from neural activity at a small number of electrodes. After stimulating internal capsule or striatal-related sites, improved cognitive control during the task was observed. (Basu et al., 2023, Nat Biomed Eng)

This type of task takes cognitive-function dimensions involved in psychiatric disorders as its object of study. It helps explore new closed-loop intervention targets, but task-response improvement must not be written directly as clinical efficacy in depression, anxiety disorders, or addiction.

### Other Research Routes

Non-invasive stimulation can also be combined with neural information such as EEG to form automatic feedback control. In 2026, a 12-week open-label clinical study of closed-loop transcranial alternating current stimulation (CL-tACS) for depression was published. This round verified only its publication information, study type, and conflict-of-interest disclosures, and did not obtain full text or a complete abstract sufficient to verify specific control rules and clinical results; therefore it is not included in the efficacy evidence comparison below. (Schwippel et al., 2026, Eur Arch Psychiatry Clin Neurosci)

A clear distinction must be drawn among using neural information for individualized pre-treatment selection, physician adjustment of parameters during treatment, and a genuine closed loop that automatically updates stimulation based on real-time neural signals. All these routes may have research value, but they cannot be conflated as the same class of automatic-control evidence.

## Application Evaluation and Actual Evidence

### Evaluation Dimensions

| Evaluation dimension | Main indicators and precautions |
| --- | --- |
| State-estimation performance | Classification accuracy, sensitivity, specificity, AUC, or continuous state-prediction error; state the reference label, validation method, time window, and whether it ran online. |
| Target modulation and learning | Change in target-region activity or features, and whether regulation can be maintained after feedback withdrawal; cannot alone replace symptom evaluation. |
| Clinical symptoms | Montgomery–Åsberg Depression Rating Scale (MADRS) may be used for depression; Yale–Brown Obsessive Compulsive Scale (Y-BOCS) for OCD; PTSD requires corresponding standardized symptom assessment. |
| Clinical response and remission | Report scales, thresholds, time points, analysis denominators, and handling of missing data separately; relative symptom reduction differs from meeting remission criteria. |
| Real-world function and sustained benefit | Daily activities, social and occupational function, quality of life, and symptom change during follow-up; distinguish improvement during intervention from sustained improvement after stopping intervention. |
| Safety and acceptability | Surgery-, device-, and stimulation-related events, psychiatric symptom worsening, withdrawal, psychological-task and follow-up burden, and participant experience of feedback or automatic treatment. |

These evaluation dimensions correspond respectively to the goals of neural decoding, neurofeedback, and psychiatric stimulation research. Scales for different disorders and response definitions in different studies are not directly interchangeable. (Sani et al., 2018, Nat Biotechnol; Young et al., 2017, Am J Psychiatry; Nho et al., 2024, Neuron; Gill et al., 2023, Nat Commun; Kabotyanski et al., 2026, Biol Psychiatry)

### Representative Human Studies

| Study | Subjects, design, and task | Main results | Interpretive boundary |
| --- | --- | --- | --- |
| Mood decoding (Sani et al., 2018, Nat Biotechnol) | 7 patients with epilepsy undergoing intracranial monitoring; multi-day neural recordings and intermittent mood self-ratings; individualized dynamic models | Estimated mood variation over time from multi-site intracranial activity, with limbic-system signals making an important contribution. | State-sensing proof of concept; no treatment closed loop implemented, cannot claim psychiatric diagnosis or symptom improvement. |
| Real-time fMRI neurofeedback for depression (Young et al., 2017, Am J Psychiatry) | 36 unmedicated adults with depression; double-blind randomized controlled trial; 19 in amygdala feedback and 17 in parietal control-region feedback, two training sessions each; assessed one week after the last session | More than 50% MADRS reduction from baseline in 12 and 2 participants respectively; meeting the remission criterion used in the study in 6 and 1 respectively. The experimental group also reported improved recall of positive autobiographical memories. | Short-term small-sample trial; cannot be generalized to all depression subgroups, long-term efficacy, or other feedback protocols. |
| Implantable closed-loop case in treatment-resistant depression (Scangos et al., 2021, Nat Med) | 1 TRD patient; multi-day intracranial recording and stimulation mapping followed by implantation of a long-term sensing-and-stimulation device | Successfully established closed-loop treatment driven by a symptom-related neural biomarker; reported rapid and sustained improvement in depressive symptoms. | Single case without adequate population control; cannot estimate population response rate, compare superiority, or determine a universally applicable biomarker. |
| Closed-loop cognitive-control study (Basu et al., 2023, Nat Biomed Eng) | Participants undergoing intracranial epilepsy monitoring; conflict task; internal capsule or striatal stimulation; included open-loop and closed-loop conditions | Closed-loop stimulation delivered when insufficient cognitive control was detected; the study reported greater task-behavior change than open-loop stimulation; explored single-trial performance decoding from a small number of electrodes. | Short-term task and cognitive-dimension study, not a clinical efficacy trial in psychiatric disorder patients. |
| Responsive-stimulation pilot study in PTSD (Gill et al., 2023, Nat Commun) | 2 male participants with treatment-resistant PTSD; over one year of amygdala intracranial recording; negative pictures, individual traumatic memories, and home symptom-exacerbation scenarios | Increased amygdala theta power (5–9 Hz) observed across all three types of negative experience; stimulation triggered by elevated low-frequency activity; after one year of treatment, reduced PTSD symptoms and aversive-experience-related theta activity were reported. | Primary endpoint was identification of an electrophysiological feature, with clinical symptoms as a secondary endpoint; a two-person study cannot establish general efficacy or adequate safety. |
| Responsive DBS case in OCD (Nho et al., 2024, Neuron) | 1 patient with treatment-resistant OCD and comorbid epilepsy; ventral striatal activity linked to obsession-related distress, using a time-domain area-related low-frequency activity feature to trigger stimulation | Achieved responsive stimulation driven by symptom-related activity and reported sustained improvement in obsessions and compulsions. | The case includes epileptic comorbidity and a special device configuration; cannot extrapolate efficacy to ordinary OCD patients or independently rule out concomitant-treatment effects. |
| OCD neural-biomarker study (Nho et al., 2026, Cell) | Human intracranial monitoring and individualized symptom-provocation tasks; orbitofrontal cortex activity recorded and stimulation responses studied | Anteromedial orbitofrontal low-gamma power increased in high-symptom states; ventral basal ganglia stimulation that alleviated symptoms was also accompanied by reduction of this feature. | Supports neural-biomarker and target-modulation research, not a randomized trial proving efficacy of chronic automatic closed-loop stimulation. |

Note: The studies above differ in subjects, tasks, feedback methods, observation periods, and clinical outcomes; results in the table cannot be used to directly rank technical superiority. The Basu et al. paper was published online in 2021 and in its formal volume issue in 2023; the Nho et al. OCD responsive-stimulation paper was published in its formal volume issue in 2024; this article consistently uses volume-issue years.

### Comparator Evidence and Negative Results

In 2022, González Méndez and colleagues conducted a systematic review of randomized trials of real-time fMRI neurofeedback for depression, including 11 reports corresponding to 4 randomized controlled trials. At end of treatment, the pooled effect on depressive symptoms was a standardized mean difference (SMD) of −0.32, 95% confidence interval −0.73 to 0.10, not statistically significant. The review noted that the certainty of evidence relevant to clinical decision-making remains low. Although BOLD activity changes were observed in some studies, evidence confirming successful regulation after feedback withdrawal remains limited. (González Méndez et al., 2022, J Clin Med)

This review does not contradict a single positive randomized trial: results of a single study are limited by its specific protocol and subjects, while the pooled analysis evaluates the overall effect of the included trials. The review's search predates subsequently published studies, so it is not a complete up-to-date meta-analysis as of this round's verification date.

Randomized trials of conventional DBS also indicate the need for rigorous comparison. Holtzheimer and colleagues conducted a multicenter randomized sham-controlled trial of continuous bilateral subcallosal cingulate white-matter stimulation in patients with treatment-resistant depression; 90 participants were assigned to active stimulation (60) or sham stimulation (30). Using a double-blind response criterion of at least 40% symptom-severity reduction from baseline, 12 (20%) in the active group and 5 (17%) in the sham group responded, with no statistically significant between-group difference. (Holtzheimer et al., 2017, Lancet Psychiatry)

That trial examined continuous DBS, not a negative result for closed-loop DBS. Its significance lies in showing that open-label improvement and case observations cannot replace randomized controlled evidence; at the same time, it does not prove that a closed-loop approach is necessarily superior to continuous stimulation.

### Conclusions Supported by Current Evidence

Existing research supports the technical feasibility of representing mood- and symptom-related neural activity under specific conditions, active neurofeedback learning, and individualized responsive stimulation, with clinical symptom improvement observed in some study subjects. The maturity of clinical evidence differs across routes.

Implantable closed-loop treatment for psychiatric disorders still relies mainly on small-sample or case studies. A 2026 systematic review of neural biomarkers notes that extending from in-hospital recordings to long-term natural-environment recordings helps clarify relationships between neural activity and behavior, but constructing reliable therapeutic control from these associations still requires accounting for disorder- and symptom-specific time scales. (Kabotyanski et al., 2026, Biol Psychiatry)

The material verified in this round is insufficient to support the following conclusions: closed-loop stimulation is generally superior to optimized continuous stimulation; a single brain signal can reliably diagnose psychiatric disorders; neurofeedback or automatic stimulation can fully replace conventional treatment; or symptom improvement represents permanent cure of the disease.

## Current Maturity and Translation Conditions

### Clinical Research Stage

Implantable responsive stimulation cases exist for treatment-resistant depression and OCD, and a small-sample long-term pilot study exists for PTSD. These studies support the feasibility of implementing closed-loop intervention in specific patients and with specialized research teams, rather than establishing routine clinical treatment standards. (Scangos et al., 2021, Nat Med; Nho et al., 2024, Neuron; Gill et al., 2023, Nat Commun)

The UCSF study NCT04004169 registers a three-phase feasibility protocol of individualized closed-loop DBS for TRD and describes a subsequent evaluation design with stimulation-on and stimulation-off periods. This round verified the protocol and inclusion conditions on the research institution's public page, and did not independently verify real-time recruitment status, full completion, or undisclosed trial results; trial registration is not treated as efficacy evidence. (UCSF, undated, NCT04004169)

### Distinction Between Regulatory Authorization and Research Use

| Region and system | Verified regulatory fact | Relation to this node |
| --- | --- | --- |
| United States, NeuroPace RNS System, PMA P100026 | FDA originally approved it on 2013-11-14 as adjunctive therapy for eligible adults with focal epilepsy. | An approved hardware platform used in psychiatric research does not imply approval of a psychiatric indication or corresponding closed-loop algorithm. (FDA, 2013, PMA P100026; UCSF, undated, NCT04004169) |
| United States, Medtronic Reclaim DBS, HDE H050003 | The original FDA HDE record has a decision date of 2009-02-10 and applies to adults with chronic, severe, treatment-resistant OCD who have failed at least three selective serotonin reuptake inhibitor trials, as adjunctive pharmacotherapy and an alternative to anterior capsulotomy, with bilateral stimulation of the anterior limb of the internal capsule. | This is a specific DBS authorization under the humanitarian device exemption (HDE) pathway, not general approval of biomarker-driven automatic closed-loop OCD stimulation. (FDA, 2009, HDE H050003) |

Regulatory verification date: 2026-12-07. What was verified here is the original approval record of specific systems and research-institution descriptions; all subsequent supplemental approvals were not checked item by item, nor were authorizations in China, the EU, and other regions comprehensively searched. This round did not verify formal U.S. approval of the corresponding psychiatric indication for the individualized automatic closed-loop protocols for depression, OCD, or PTSD described above; therefore the main text treats them as research applications rather than asserting that no approved product exists globally.

### Conditions for Translation

Based on the inclusion conditions and evidence gaps of existing studies, further translation requires focusing on:

- Establishing state labels corresponding to clinical problems and confirming that neural indicators remain usable within individuals across time, environments, and concomitant treatments.
- Prospective validation of detection rules under actual operating conditions, avoiding treating offline fitting performance directly as long-term closed-loop performance.
- Appropriate controls capable of distinguishing feedback-specific effects, general training effects, stimulation effects, and timing-of-stimulation effects.
- Evaluation of symptoms, function, quality of life, safety, and actual patient use burden through adequate sample sizes and long-term follow-up.
- Collaborative mechanisms spanning psychiatry, neurosurgery, neural engineering, and ethical oversight, clarifying responsibilities for device discontinuation, abnormal-event handling, and long-term care.

These are research and translation requirements summarized from existing evidence, not published uniform clinical technical standards. (González Méndez et al., 2022, J Clin Med; UCSF, undated, NCT04004169; Kabotyanski et al., 2026, Biol Psychiatry)

## Safety, Ethics, and Practical Limits

### Existing Risk Evidence and Its Scope of Application

Invasive research involves intracranial electrodes, implanted devices, surgery, and long-term programming. As related safety background, in Holtzheimer and colleagues' randomized continuous DBS trial, 28 of 90 subjects reported a total of 40 serious adverse events, of which 8 events in 7 participants were judged related to the device or surgery. This result belongs to a specific continuous DBS study and cannot serve as a serious-adverse-event rate exclusive to psychiatric closed-loop stimulation. (Holtzheimer et al., 2017, Lancet Psychiatry)

The sample sizes of the implantable closed-loop cases and pilot studies verified in this round are insufficient to estimate the incidence of low-frequency serious adverse events, or to prove that long-term stimulation carries no risk at all to cognition, psychiatric symptoms, and daily function. For neurofeedback, the systematic review of randomized trials still indicates a need for further evaluation of adverse reactions, quality of life, and acceptability. (Scangos et al., 2021, Nat Med; Gill et al., 2023, Nat Commun; González Méndez et al., 2022, J Clin Med)

### Feedback Reliability and Potential Risks

The following are risk-assessment dimensions derived from the closed-loop structure, not observed incidents of a particular device:

- **False detection and misses:** Inaccurate symptom labels, feature drift, or changed recording conditions may cause unnecessary stimulation or failure to deliver stimulation when needed.
- **Wrong optimization target:** Treating reduction of a single neural feature as the sole goal may overlook the patient's subjective experience, function, and other symptoms.
- **Changes in mental state:** Clinical studies should independently monitor mood abnormalities, worsening psychiatric symptoms, cognitive or behavioral changes, and suicide risk; neural-signal output cannot substitute for professional assessment.
- **Long-term treatment interruption:** Follow-up and care plans should be established for device failure, discontinuation, trial end, and other treatment changes.

Existing material suggests that neural biomarkers and symptoms in psychiatric disorders may have different time scales, so feedback reliability must be evaluated in light of the specific disorder and control task. (Kabotyanski et al., 2026, Biol Psychiatry)

### Informed Consent, Autonomy, and Neural-Data Governance

Brain interfaces related to emotion and mental states involve sensitive neural data and clinical information. Study designs need to clearly inform participants of what is measured, the purpose of feedback, which psychological states the device can and cannot infer, intervention risks, uncertain efficacy, and available alternatives. Automatic stimulation should operate within agreed treatment-authority and supervision frameworks, and patients should be able to obtain arrangements for stopping or withdrawing from a study.

A statistical relationship between neural recordings and symptom self-ratings is not equivalent to reading complete thoughts. Data access, changes of purpose, long-term storage, sharing, and secondary analysis require clear governance rules, and research decoding models should not be directly used for non-consensual psychological profiling, employment screening, or behavioral manipulation. The above are ethical governance requirements for this application, not statements that a specific system has committed an infringement.

### Practical Limits of Use

Real-time fMRI neurofeedback depends on scanning conditions and professional support; implantable closed-loop research additionally involves invasive procedures, individualized biomarker discovery, programming, and long-term maintenance. Feasibility within a particular study cannot be directly generalized to routine outpatient or home self-use. Treatment burden, cost, insurance coverage, distribution of medical resources, and patient preferences all require independent real-world evaluation; this round did not obtain material sufficient for quantitative judgment. (Young et al., 2017, Am J Psychiatry; UCSF, undated, NCT04004169; González Méndez et al., 2022, J Clin Med)

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Sani et al., 2018, Nat Biotechnol) | Sani OG, et al. (2018). Mood variations decoded from multi-site intracranial human brain activity. | Nature Biotechnology, 36(10), 954–961. | [10.1038/nbt.4200](https://doi.org/10.1038/nbt.4200) | Human neural decoding study | Verified PubMed abstract and journal bibliographic information; supports 7 epilepsy-monitoring subjects, mood self-ratings, and individualized models; unverified performance numbers not used. |
| (Young et al., 2017, Am J Psychiatry) | Young KD, et al. (2017). Randomized Clinical Trial of Real-Time fMRI [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Amygdala\|Amygdala]] [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] for Major Depressive Disorder: Effects on Symptoms and Autobiographical Memory Recall. | American Journal of Psychiatry, 174(8), 748–755. | [10.1176/appi.ajp.2017.16060637](https://doi.org/10.1176/appi.ajp.2017.16060637) | Double-blind randomized controlled trial | Verified PubMed abstract and visible abstract and bibliographic information in PMC; supports grouping, two training sessions, and one-week outcome; not used to establish long-term efficacy. |
| (González Méndez et al., 2022, J Clin Med) | González Méndez PP, Rodino Climent J, Stanley JA & Sitaram R (2022). Real-Time fMRI [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] Training as a Neurorehabilitation Approach on Depressive Disorders: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]] of Randomized Control Trials. | Journal of Clinical Medicine, 11(23), 6909. | [10.3390/jcm11236909](https://doi.org/10.3390/jcm11236909) | Systematic review and meta-analysis of randomized trials | Verified full PubMed abstract and Figure 4 caption; supports non-significant overall effect, low certainty of evidence, and transfer-evaluation gap; not an updated review covering all research through 2026. |
| (Scangos et al., 2021, Nat Med) | Scangos KW, et al. (2021). Closed-loop neuromodulation in an individual with treatment-resistant depression. | Nature Medicine, 27, 1696–1700. | [10.1038/s41591-021-01480-w](https://doi.org/10.1038/s41591-021-01480-w) | Implantable closed-loop treatment case | Verified journal abstract, Extended Data Fig. 1 caption, and searchable body passages in PMC; direct full-text opening of PMC was restricted, so the verified case design and qualitative efficacy are used and specific programming parameters not fully cross-checked are omitted. |
| (Basu et al., 2023, Nat Biomed Eng) | Basu I, et al. (2023). Closed-loop enhancement and neural decoding of cognitive control in humans. | Nature Biomedical Engineering, 7(4), 576–588; published online 2021-11-01. | [10.1038/s41551-021-00804-y](https://doi.org/10.1038/s41551-021-00804-y) | Human cognitive-control proof of concept | Verified journal and PubMed abstracts; supports closed-loop task performance versus open-loop, not clinical efficacy in psychiatric disorders. |
| (Gill et al., 2023, Nat Commun) | Gill JL, et al. (2023). A pilot study of closed-loop neuromodulation for treatment-resistant post-traumatic stress disorder. | Nature Communications, 14, 2997. | [10.1038/s41467-023-38712-1](https://doi.org/10.1038/s41467-023-38712-1) | Human pilot study in PTSD | Verified journal and PubMed abstracts; supports 2 patients, three scenarios, 5–9 Hz theta feature, and one-year clinical secondary endpoint; extremely small sample. |
| (Nho et al., 2024, Neuron) | Nho YH, et al. (2024). Responsive deep brain stimulation guided by ventral striatal electrophysiology of obsession durably ameliorates compulsion. | Neuron, 112(1), 73–83.e4. | [10.1016/j.neuron.2023.09.034](https://doi.org/10.1016/j.neuron.2023.09.034) | Case of OCD with comorbid epilepsy | Verified PubMed, PMC abstract, and journal bibliographic information; supports low-frequency-activity-related feature-triggered stimulation and case symptom improvement, not population efficacy estimation. |
| (Nho et al., 2026, Cell) | Nho YH, et al. (2026). Human orbitofrontal neural activity is linked to obsessive-compulsive behavioral dynamics. | Cell, 189(3), 739–747.e8; published online 2026-01-29. | [10.1016/j.cell.2025.12.037](https://doi.org/10.1016/j.cell.2025.12.037) | Human intracranial neural-biomarker and stimulation study | Verified journal Summary, Highlights, PubMed bibliographic information, and visible PMC body passages; supports association of anteromedial orbitofrontal low-gamma activity with symptoms and stimulation response, not a chronic automatic closed-loop clinical trial. |
| (Holtzheimer et al., 2017, Lancet Psychiatry) | Holtzheimer PE, et al. (2017). Subcallosal cingulate deep brain stimulation for treatment-resistant depression: a multisite, randomised, sham-controlled trial. | The Lancet Psychiatry, 4(11), 839–849. | [10.1016/S2215-0366(17)30371-1](https://doi.org/10.1016/S2215-0366\(17\)30371-1) | Multicenter randomized sham-controlled trial | Verified PubMed abstract; supports double-blind response rate, non-significance, and serious-adverse-event data; the study examines continuous DBS and cannot be considered a closed-loop treatment trial. |
| (Kabotyanski et al., 2026, Biol Psychiatry) | Kabotyanski KE, Provenza NR & Sheth SA (2026). Intracranial Neural Biomarkers of Psychiatric Symptoms and Their Utility for Guiding Neuromodulation Therapy: A [[TBF-BS/EN/04_Evidence and Reasoning/Research Design/Systematic Review\|Systematic Review]]. | Biological Psychiatry, 99(10), 909–922; published online 2025-10-13, volume issue 2026-05-15. | [10.1016/j.biopsych.2025.10.005](https://doi.org/10.1016/j.biopsych.2025.10.005) | Systematic review | Verified PubMed abstract and bibliographic information; supports discussion of natural-environment recording, neural-behavioral associations, and disorder-specific time scales; not used for unverified quantitative efficacy conclusions. |
| (Schwippel et al., 2026, Eur Arch Psychiatry Clin Neurosci) | Schwippel T, et al. (2026). Sustained benefits of closed-loop transcranial alternating current stimulation (CL-tACS) on depression: a 12-week open-label clinical trial. | European Archives of Psychiatry and Clinical Neuroscience, 276(5), 2601–2610; published online 2026-04-24. | [10.1007/s00406-026-02240-y](https://doi.org/10.1007/s00406-026-02240-y) | Open-label clinical study | Verified only PubMed title, bibliographic information, study type, and conflict-of-interest statement; full abstract or body not obtained, so its clinical results and specific control implementation are not cited. |
| (UCSF, undated, NCT04004169) | University of California, San Francisco. Closed-Loop Deep Brain Stimulation for Treatment-Resistant Depression. | UCSF public clinical-trials page; NCT04004169. | [Institution trial description](https://clinicaltrials.ucsf.edu/trial/NCT04004169); [ClinicalTrials.gov registry entry](https://clinicaltrials.gov/study/NCT04004169) | Public trial-protocol description | Verified UCSF page Details and Eligibility; verified 2026-12-07. Does not represent completion, approval, or proven efficacy; registry status and all results not independently verified. |
| (FDA, 2013, PMA P100026) | U.S. Food and Drug Administration (2013). NeuroPace RNS System — PMA P100026. | Devices@FDA; original approval 2013-11-14. | [FDA original approval record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P100026) | Formal regulatory record | Verified Approval Order Statement; verified 2026-12-07. Supports original adult focal epilepsy indication, not a psychiatric indication. Subsequent supplemental approvals not checked item by item. |
| (FDA, 2009, HDE H050003) | U.S. Food and Drug Administration (2009). Medtronic Reclaim DBS Therapy for Obsessive Compulsive Disorder — HDE H050003. | Devices@FDA; original record Decision Date 2009-02-10. | [FDA original HDE record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfhde/hde.cfm?id=H050003) | Formal regulatory record | Verified Approval Order Statement; verified 2026-12-07. Supports DBS HDE authorization for specific adult treatment-resistant OCD, not approval of automatic responsive OCD stimulation. Subsequent supplemental approvals not checked item by item. |
