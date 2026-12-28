---
publish: true
title: Closed-Loop Brain State Regulation in Parkinson's Disease
description: Therapeutic closed-loop neuromodulation applications targeting motor symptoms and motor fluctuations in Parkinson's disease, focusing on adaptive deep brain stimulation with local field potential feedback, individualized state markers, clinical evidence, regulatory approval, and safety boundaries.
created: 2026-12-19T06:26:15.598Z
---

# Closed-Loop Brain State Regulation in Parkinson's Disease

> **One-line introduction:** Closed-loop brain state regulation in Parkinson's disease acquires neural-activity features related to the patient's motor or medication state online and automatically adjusts therapeutic neural stimulation to maintain motor-symptom control and address state fluctuations; its representative clinical implementation is adaptive deep brain stimulation (adaptive DBS, aDBS). (Oehrn et al., 2024, Nat Med; Bronte-Stewart et al., 2025, JAMA Neurol)

## Quick Understanding

Conventional continuous deep brain stimulation (continuous DBS, cDBS) usually delivers continuous treatment at fixed stimulation parameters set by the clinician. Motor performance in patients with Parkinson's disease (PD) changes with medication effects, activity, and neural state, so a fixed stimulation intensity may not always suit the current state. aDBS records neural signals during treatment and automatically changes stimulation output according to preconfigured feedback rules, attempting to match stimulation to dynamic therapeutic needs (Bronte-Stewart et al., 2025, JAMA Neurol).

The main task of this closed loop is to modulate the patient's own nervous system, not to convert volitional motor intent into external-device commands. It shares neural-signal acquisition, online feature extraction, and feedback control with BCI, and belongs to therapeutic closed-loop neuromodulation applications closely related to BCI. This node adopts this scope distinction and does not claim that all BCI definitions either include or exclude aDBS.

Small-sample randomized crossover studies and long-term home clinical studies support the feasibility of aDBS and its therapeutic effect in specific patients. The U.S. FDA has approved an optional aDBS programming feature for specific DBS systems, but this does not mean that all patients, all feedback algorithms, or all motor symptoms achieve efficacy superior to cDBS (Oehrn et al., 2024, Nat Med; Bronte-Stewart et al., 2025, JAMA Neurol; Tanimura et al., 2026, Mov Disord Clin Pract; FDA, 2025, PMA P960009/S478).

## Application Needs and Applicable Scenarios

### Target Population and Functional Needs

This application mainly targets patients with Parkinson's disease who have indications for DBS treatment, especially those who still have motor fluctuations, unstable symptom control, or adverse reactions related to the superposition of stimulation and medication effects after drug and DBS treatment. Bradykinesia, rigidity, tremor, and dyskinesia are relevant clinical evaluation targets, but their neural-signal correlations and stimulation responses are not identical (Kühn et al., 2006, Eur J Neurosci; Oehrn et al., 2024, Nat Med; Bronte-Stewart et al., 2025, JAMA Neurol).

The actual tasks include:

- Maintaining an appropriate therapeutic effect when drug efficacy wanes or motor symptoms worsen.
- Reducing the possibility of excessive or insufficient stimulation across different motor and medication states.
- Optimizing stimulation exposure, tolerability, and daily-use experience while maintaining clinical efficacy.
- Exploring more targeted feedback indicators and modulation timing for specific movement disorders.

The above are goals of closed-loop therapy, not effects already achieved by every aDBS implementation (Oehrn et al., 2024, Nat Med; Bronte-Stewart et al., 2025, JAMA Neurol; Louie et al., 2026, Nat Med).

### Clinical Use Boundaries

The U.S. FDA approval record P960009/S478 applies to patients with Parkinson's disease who have levodopa responsiveness, a disease duration of at least 4 years, and symptoms not adequately controlled by medication, for bilateral adjunctive stimulation of the subthalamic nucleus (STN) or globus pallidus internus (GPi), including recent-onset (4 months to 3 years) or longer-standing motor complications. aDBS is an optional programming feature of that specific system, not a general treatment eligibility independent of DBS indications (FDA, 2025, PMA P960009/S478).

The ADAPT-PD pivotal study mainly enrolled subjects who had previously received cDBS, had stable medication and stimulation settings, and had usable neural feedback signals. Its conclusions cannot be directly extrapolated to newly diagnosed patients, all patients receiving initial DBS implantation, or patients with atypical parkinsonian syndromes (Bronte-Stewart et al., 2025, JAMA Neurol).

This node centers on therapeutic brain-state feedback and does not expand on the complete pathology of Parkinson's disease, conventional DBS surgical methods, motor-assist BCI, or non-invasive neurofeedback training. Symptom improvement is not equivalent to reversing neurodegenerative disease, and the studies below do not primarily aim to demonstrate a disease-modifying effect.

## Scientific and Technical Foundations

### Association Between Neural Activity and Clinical State

The commonly used feedback signal in aDBS is the local field potential (LFP) recorded by implanted electrodes. LFP reflects the aggregate electrical activity of neural populations near the electrode; the system uses features such as band power rather than directly measuring dopamine concentration or the complete disease state.

Beta-band activity in the STN (approximately 13–30 Hz in the ADAPT-PD literature) is associated with some motor symptoms and medication effects. Kühn and colleagues recorded STN LFP before and after levodopa intake in 9 patients and found that reduced 8–35 Hz peak activity correlated with improved contralateral-limb UPDRS motor scores (r = 0.811, p < 0.001) and with improved akinesia and rigidity subscores (r = 0.835, p < 0.001), but found no corresponding association with tremor (Kühn et al., 2006, Eur J Neurosci; Bronte-Stewart et al., 2025, JAMA Neurol).

Here one should distinguish the commonly used beta-band definition from the analysis range of a specific study. 8–35 Hz is not that study's uniform definition of the beta band; the control signal frequency actually selected in ADAPT-PD lay in the alpha–beta range (8–30 Hz). The above correlations support specific LFP features as candidate state markers, but do not prove that beta oscillations are the sole cause of all Parkinson's disease symptoms, nor that reducing their power necessarily improves all clinical manifestations (Kühn et al., 2006, Eur J Neurosci; Bronte-Stewart et al., 2025, JAMA Neurol).

### Individualized Feedback and Closed-Loop Mechanism

In this node, brain state refers to an operational representation constructed from observable neural signals and their relationship with clinical state, rather than a complete identification of all brain activity, intentions, or subjective experience of the patient.

| Level | Specific content and interpretive boundary |
| --- | --- |
| Actual observation | Local electrical activity obtained from implanted electrodes, dependent on electrode location, sensing configuration, and stimulation conditions. |
| Feature extraction | Power or other neural-activity features usable for online control calculated in a selected frequency band. |
| State representation | A proxy indicator for control constructed from the association of individualized features with symptoms, medication effects, or behavior. |
| Control output | Automatic adjustment of parameters such as stimulation amplitude within allowed ranges according to clinician-configured rules. |
| Clinical outcome | Symptom control, motor fluctuations, quality of life, tolerability, and adverse events, requiring independent clinical evaluation. |

For example, a control rule based on alpha–beta power can use activity exceeding a threshold as the basis for adjusting stimulation. Stimulation and dopaminergic medication themselves alter this signal, so the sensing indicator is not a disease readout independent of treatment (Little et al., 2013, Ann Neurol; Bronte-Stewart et al., 2025, JAMA Neurol).

Beta power is not the most suitable feedback variable for all patients. In an individualized study of 4 patients, Oehrn and colleagues found that stimulation-entrained gamma oscillations in the STN or motor cortex could distinguish high- and low-dopaminergic states and corresponding residual motor symptoms. The dopaminergic states referred to here are states studied based on medication and symptom conditions, not dopamine concentrations directly measured by the device (Oehrn et al., 2024, Nat Med).

Selection of a feedback indicator should consider its identifiability under actual stimulation, medication, and activity conditions. The correlation of a candidate biomarker, feasibility of online control, and clinical benefit from closed-loop intervention are different levels of evidence.

## Implementation Routes and Interaction Tasks

### Main Implementation Routes

| Implementation | Neural signal and stimulation output | Representative validation and boundary |
| --- | --- | --- |
| Event-/threshold-triggered stimulation | Record STN LFP, initiate stimulation when selected beta power exceeds a threshold, and stop or reduce stimulation below the condition. | Little and colleagues' early short-term postoperative human study validated feasibility; not a long-term home efficacy trial. (Little et al., 2013, Ann Neurol) |
| Embedded amplitude-adaptive stimulation | Record alpha–beta range LFP power in STN or GPi, use single- or dual-threshold rules to adjust stimulation within a set amplitude range. | ADAPT-PD validated long-term home use in a sensing-enabled implantable stimulator; the aDBS feature of a specific system has FDA approval. (Bronte-Stewart et al., 2025, JAMA Neurol; FDA, 2025, PMA P960009/S478) |
| Individualized neural-state control | Use deep or cortical neural signals to find features related to the patient's residual motor symptoms and configure stimulation adjustment accordingly. | A research system has undergone blinded randomized crossover validation, but its additional electrode configuration and gamma indicator cannot be directly regarded as features of currently approved products. (Oehrn et al., 2024, Nat Med) |

Both the single-threshold and dual-threshold modes in ADAPT-PD use neural activity as the control input. The dual-threshold approach provides separate conditions for increasing and decreasing stimulation, while the intermediate range can maintain the current stimulation amplitude. Specific update rates, stimulation limits, sensing electrodes, and mode parameters depend on device and patient configuration; this node does not write research parameters as a general clinical operating prescription (Bronte-Stewart et al., 2025, JAMA Neurol).

### Clinical Task Flow

1. **Suitability assessment:** A professional medical team evaluates diagnosis, medication response, motor fluctuations, surgical risk, and DBS indications.
2. **Electrode and stimulation-system configuration:** Select an appropriate target and a sensing-capable stimulation system; for existing implants, also confirm compatibility of the device, leads, and programming configuration.
3. **Establish clinical baseline and screen feedback signals:** Record neural activity under relevant medication and stimulation conditions, select features with sufficient signal quality suited to individual treatment, and record symptom performance under conventional stimulation.
4. **Closed-loop programming and trial:** Configure feedback thresholds, stimulation amplitude range, and control mode, evaluate efficacy and tolerability; re-adjust or revert to conventional stimulation when necessary.
5. **Daily use and follow-up:** The device automatically adjusts stimulation based on feedback signals, and the patient does not need to issue active control commands for each adjustment. The clinical team performs subsequent optimization combining symptom diaries, device information, clinical ratings, and adverse events.

This flow is synthesized from the ADAPT-PD study and manufacturer safety instructions, is not a complete programming procedure for any specific model, and does not support patients adjusting treatment parameters on their own (Bronte-Stewart et al., 2025, JAMA Neurol; Medtronic, undated, BrainSense aDBS).

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Evaluation dimension | Main metrics and interpretive requirements |
| --- | --- |
| Motor symptoms | UPDRS or MDS-UPDRS Part III motor examination; state the scale version, medication and stimulation state, assessment time point, and blinding. |
| Motor fluctuations | ON time, OFF time, and time with troublesome dyskinesia in the patient's motor diary; ON time indicates time when symptoms are relatively controlled under medication/treatment, not time when the stimulator is switched on. |
| Daily function and quality of life | Patient-reported function and symptom burden, quality-of-life scales such as PDQ-39, treatment preference, and use burden. |
| Engineering performance | Availability and stability of the feedback signal and stimulation-adjustment performance; changes in band power cannot replace clinical benefit. |
| Stimulation energy | Metrics related to total electrical energy delivered (TEED); reported in μW in studies, actually representing mean stimulation power. Must be distinguished from sensing, computation, and other battery consumption. |
| Safety | Stimulation-related adverse events, symptom worsening, device problems, tolerability, and reasons for withdrawal; distinguish risks in already implanted patients from those of new implant surgery. |

The above metrics appear in the relevant clinical trials and real-use studies (Little et al., 2013, Ann Neurol; Bronte-Stewart et al., 2025, JAMA Neurol; Gonzalez-Robles et al., 2026, Mov Disord Clin Pract).

### Representative Clinical Studies

| Study | Participants, design, and comparison | Main results | Interpretive boundary |
| --- | --- | --- | --- |
| Early proof of concept (Little et al., 2013, Ann Neurol) | 8 PD patients; STN LFP feedback control; short-term postoperative comparison of aDBS, cDBS, no stimulation, and random intermittent stimulation | Blinded motor scores improved about 50% under aDBS versus no stimulation, with a score-improvement advantage over cDBS of 27% per the original paper's convention (p = 0.005); stimulation time decreased 56% versus cDBS. | Small sample, short-term postoperative experiment; cannot be directly extrapolated to long-term bilateral implant therapy or actual battery life. |
| Chronic individualized aDBS randomized feasibility study (Oehrn et al., 2024, Nat Med) | 4 male PD patients; individualized STN or motor-cortex gamma indicator targeting residual motor symptoms; blinded randomized crossover comparing aDBS and clinically optimized cDBS | The study reported that aDBS improved motor symptoms and quality of life. | Research system, extremely small sample; supports feasibility of individualized feedback and further trials, cannot estimate general clinical advantage. |
| ADAPT-PD pivotal clinical study (Bronte-Stewart et al., 2025, JAMA Neurol) | International multicenter prospective study; 68 enrolled, stable prior cDBS and medication; aDBS versus cDBS baseline was open-label; those tolerating both aDBS modes were randomized single-blind crossover between the two modes, about 30 days each | 52 entered the titration phase and 45 tolerated at least one mode. The prespecified primary endpoint using a −1 SD boundary was met by 87% (n = 35) in single-threshold mode and 95% (n = 40) in dual-threshold mode for the ON-time performance target relative to cDBS; a post hoc −2 hours/day boundary corresponded to 79% and 91%. | The primary endpoint was maintaining efficacy close to conventional stimulation, not proving aDBS superiority. The two mode-analysis populations overlap; already stable on cDBS and screened for signal and tolerability, so selection effects exist. |
| Double-blind randomized crossover pilot study (Tanimura et al., 2026, Mov Disord Clin Pract) | 9 patients with bilateral STN DBS; 4 months postoperatively, under optimized medication, compared 1 month each of cDBS and dual-threshold beta-band aDBS | No statistically significant difference was found between the two treatments on the outcomes examined; the direction of ON-time change favored cDBS, while changes in troublesome dyskinesia and UPDRS scores favored aDBS; inter-individual heterogeneity in response. | Published online 2026-09-21; small sample and only the abstract was verified. Failure to detect a difference does not establish strict equivalence or exclude clinically meaningful individual differences. |
| Consecutive-enrollment real-world cohort (Gonzalez-Robles et al., 2026, Mov Disord Clin Pract) | Single-center, non-blinded observation; 18 patients switched from cDBS to STN aDBS; 17 and 15 still using aDBS at 8–9 and 10–13 months postoperatively, respectively | Most outcomes were similar to LFP-guided cDBS; reported change in MDS-UPDRS IV score −1.5 points (p = 0.02) and change in PDQ-39 summary index −1.4 points (p = 0.01). | Published online 2026-11-24; only the abstract was verified, single-center with no concurrent randomized control, so follow-up changes cannot be attributed entirely to closed-loop control. |

### Interpretation of the ADAPT-PD Primary Endpoint and Long-Term Use

The prespecified success condition in ADAPT-PD was that at least half of subjects achieve the ON-time performance target relative to cDBS, with the individual threshold set at a decrease of no more than 1 standard deviation. The study also used a post hoc defined threshold of at most about 2 hours less daily ON time. Neither percentage can be interpreted as a percentage of motor-symptom improvement, and the two sets of thresholds should not be mixed (Bronte-Stewart et al., 2025, JAMA Neurol).

Mean TEED in single-threshold mode decreased 15% versus cDBS (nominal p = 0.01). This supports that a specific mode may reduce stimulation power, but sensing and algorithm operation also consume energy, so a proportional extension of battery life cannot be directly inferred. The study's estimate of battery life is not a long-term actual measurement of replacement cycles (Bronte-Stewart et al., 2025, JAMA Neurol).

Among the 45 who completed evaluation, 44 chose to enter approximately 10 months of long-term follow-up, and 40 continued into the extension-use phase. Subject preference and continued use provide evidence of acceptability, but these denominators are not the full 68 enrolled, and the clinical comparison of aDBS with cDBS was not blinded throughout. Additional benefits observed in exploratory outcomes cannot replace independent superiority validation (Bronte-Stewart et al., 2025, JAMA Neurol).

### Research Extension: Gait-Synchronized Modulation

In 2026, Louie and colleagues published a randomized crossover feasibility study of gait-phase-based aDBS. All 5 PD patients with pallidal DBS and subdural electrode implants found individualized cortical or pallidal neural-signal features usable for closed-loop control; short in-hospital tests showed improvements in gait variability and symmetry, and 3 patients further completed multi-day double-blind crossover testing, reporting fewer falls and individualized gait improvement. The primary endpoint was whether gait feedback biomarkers could be identified and closed-loop implemented, not an adequately powered fall-prevention trial (Louie et al., 2026, Nat Med).

This study belongs to the exploration of behavior-dependent stimulation related to dynamic brain-state regulation. Its goals, control timing, and electrode configuration differ from approved alpha–beta power amplitude regulation, and its results cannot be taken as confirmation that approved systems treat freezing of gait or prevent falls.

### Evidence Summary

The currently more robust conclusion is that among clinically selected DBS patients with usable feedback signals, aDBS can maintain symptom control in daily environments similar to previous cDBS and may bring additional benefits in individual symptoms, motor fluctuations, use experience, or stimulation energy. Positive results from early and individualized randomized studies, the 2026 small-sample randomized study finding no significant difference, and the limitations of open-label studies must all be retained. These data cannot yet establish general superiority of aDBS for all patients, an optimal feedback indicator, or long-term disease modification (Oehrn et al., 2024, Nat Med; Bronte-Stewart et al., 2025, JAMA Neurol; Tanimura et al., 2026, Mov Disord Clin Pract).

## Current Maturity and Translation Conditions

### Specifically Approved Clinical Features

On February 20, 2025, the U.S. FDA approved PMA supplement P960009/S478 for the Medtronic Activa, Percept, and SenSight DBS Therapy System, adding an optional programming feature named aDBS. The corresponding indication is bilateral adjunctive therapy of the STN or GPi in the aforementioned eligible patients with levodopa-responsive Parkinson's disease. The sensing-enabled implantable stimulator used in ADAPT-PD was the Percept PC (FDA, 2025, PMA P960009/S478; Bronte-Stewart et al., 2025, JAMA Neurol).

This approval record cannot be interpreted as meaning all listed historical hardware models can directly use the feature; actual compatibility and feature configuration must be checked against the corresponding model, software version, and effective instructions. The manufacturer's current professional web page provides BrainSense aDBS technical and safety instructions, and a clinical cohort published in 2026 provides observational evidence of actual use (Medtronic, undated, BrainSense aDBS; Gonzalez-Robles et al., 2026, Mov Disord Clin Pract).

Regulatory-material verification date: 2026-12-07. This round verified the U.S. FDA's formal approval record for this feature and the manufacturer's web page, and did not verify item by item all subsequent supplemental approvals, the complete model-compatibility table, regulatory approvals in China or other regions, commercial coverage, or reimbursement status.

### Conditions for Further Translation

- Matching of DBS indications with implant hardware, sensing configuration, and programming software.
- Obtaining neural signals usable for feedback control under actual medication, stimulation, and daily-activity conditions.
- Professional teams capable of individualized programming, tolerability assessment, follow-up, and troubleshooting.
- Long-term clinical evaluation with adequate sample size, appropriate blinding, and controls for novel feedback indicators, different symptom subtypes, and patients receiving initial implantation.

These are translation requirements synthesized from the inclusion conditions, clinical implementation processes, and limitations of existing studies, not a unified rating of the technological maturity of any one system (Bronte-Stewart et al., 2025, JAMA Neurol; Oehrn et al., 2024, Nat Med; Florin & Kühn, 2026, Nat Rev Neurol).

## Safety, Ethics, and Practical Limits

### Reported Adverse Events and Known Risks

- **Existing DBS risks:** Manufacturer safety instructions list intracranial hemorrhage, infection, lead fracture or migration, device malfunction, and possible emergence or worsening of speech, swallowing, coordination, balance, cognitive, and psychiatric symptoms. Some device problems require reoperation; these are risks of this class of therapy, device, or surgery, not adverse-event rates unique to aDBS (Medtronic, undated, BrainSense aDBS).
- **Tolerability related to closed-loop programming:** Not all participants entering titration in ADAPT-PD could tolerate all aDBS modes. The paper reports that all but 1 stimulation-related adverse event resolved during the titration phase and reports no serious device-related adverse events during the evaluation phase and long-term follow-up. This does not equal absence of serious adverse events or absence of risk in new implant surgery (Bronte-Stewart et al., 2025, JAMA Neurol).
- **Risk of insufficient or excessive stimulation:** The manufacturer explicitly warns that stimulation-related side effects such as symptom worsening or dyskinesia may occur during initial aDBS titration, requiring follow-up and reprogramming. These should be evaluated separately from reported clinical events, theoretical control risks, and changes in the individual's underlying disease (Medtronic, undated, BrainSense aDBS).

### Feedback Reliability and Maintenance Limits

Closed-loop feedback depends on usable neural signals and appropriate individualized thresholds. Medication, movement, and stimulation can all affect neural signals, and a single frequency band may not reflect tremor, gait, or all other clinical problems. ADAPT-PD's signal-screening and titration process, inter-individual differences in efficacy, and Oehrn and colleagues' study of alternative feedback variables all indicate that one biomarker cannot be treated as a complete state readout universal to all patients (Kühn et al., 2006, Eur J Neurosci; Oehrn et al., 2024, Nat Med; Bronte-Stewart et al., 2025, JAMA Neurol).

Long-term therapy also involves follow-up, programming adjustments, charging or battery replacement, and other device maintenance. Reduced stimulation power does not necessarily reduce overall maintenance burden. This round did not obtain evidence sufficient to quantify long-term failure rates, cost-effectiveness, or whole-lifecycle maintenance advantages over cDBS (Bronte-Stewart et al., 2025, JAMA Neurol; Medtronic, undated, BrainSense aDBS).

### Ethics, Privacy, and Accessibility

For long-term implanted therapies with neural-data sensing capability, informed consent should explain the capabilities and limitations of feedback control, possible stimulation side effects, alternatives such as conventional DBS, and requirements for long-term follow-up and device maintenance. The clinical team should clarify with the patient the pathways for handling abnormal symptoms, permitted device operations, and access and usage permissions for neural data.

The above are governance requirements based on the characteristics of implanted sensing and automatic stimulation, not statements that a verified privacy breach or loss-of-control incident has occurred in a specific system. Device costs, surgical resources, specialized programming capacity, and payment systems in different regions may affect accessibility; this round did not verify prices, payment coverage, or equity indicators for specific regions and makes no quantitative judgment.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kühn et al., 2006, Eur J Neurosci) | Kühn AA, Kupsch A, Schneider GH, Brown P (2006). Reduction in subthalamic 8-35 Hz oscillatory activity correlates with clinical improvement in Parkinson's disease. | European Journal of Neuroscience, 23(7), 1956–1960. | [10.1111/j.1460-9568.2006.04717.x](https://doi.org/10.1111/j.1460-9568.2006.04717.x) | Human neurophysiological correlation study | Verified participants, frequency band, and correlation coefficients in PubMed and journal abstracts; does not constitute causal-mechanism confirmation. |
| (Little et al., 2013, Ann Neurol) | Little S, et al. (2013). Adaptive deep brain stimulation in advanced Parkinson disease. | Annals of Neurology, 74(3), 449–457. | [10.1002/ana.23951](https://doi.org/10.1002/ana.23951) | Short-term human proof of concept | Verified journal original abstract and relevant passages of Results and Discussion; short-term postoperative study cannot replace chronic efficacy evidence. |
| (Oehrn et al., 2024, Nat Med) | Oehrn CR, et al. (2024). Chronic adaptive deep brain stimulation versus conventional stimulation in Parkinson’s disease: a blinded randomized feasibility trial. | Nature Medicine, 30, 3345–3356. | [10.1038/s41591-024-03196-z](https://doi.org/10.1038/s41591-024-03196-z) | Blinded randomized crossover feasibility study | Verified journal abstract and PMC data-availability section; the text uses only verified participants, gamma indicator, and qualitative clinical results. |
| (Bronte-Stewart et al., 2025, JAMA Neurol) | Bronte-Stewart HM, et al. (2025). Long-Term Personalized Adaptive Deep Brain Stimulation in Parkinson Disease: A Nonrandomized Clinical Trial. | JAMA Neurology, 82(11), 1171–1180; published online 2025-09-22. | [10.1001/jamaneurol.2025.2781](https://doi.org/10.1001/jamaneurol.2025.2781); [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12455485/) | Multicenter prospective pivotal clinical study; includes randomized single-blind crossover between two aDBS modes | Verified accessible Methods, Results, Discussion, and Tables 1–2 in the journal and PMC. The aDBS versus cDBS comparison was nonrandomized open-label; the study was funded by Medtronic. Prespecified and post hoc thresholds are distinguished. |
| (Tanimura et al., 2026, Mov Disord Clin Pract) | Tanimura J, Yako T, Hashimoto T (2026). Clinical Outcomes with Chronic Adaptive Versus Conventional DBS in Parkinson's Disease: A Pilot Randomized Crossover Trial. | Movement Disorders Clinical Practice; published online 2026-09-21 (Early View). | [10.1002/mdc3.70824](https://doi.org/10.1002/mdc3.70824) | Double-blind randomized crossover pilot study | Verified journal abstract and disclosures; full text not obtained. Supports no significant between-group difference and individual heterogeneity, not equivalence. |
| (Gonzalez-Robles et al., 2026, Mov Disord Clin Pract) | Gonzalez-Robles C, et al. (2026). Adaptive Subthalamic Nucleus Deep Brain Stimulation in Parkinson's Disease: Results and Learnings from a Consecutive, Real-World Cohort. | Movement Disorders Clinical Practice; published online 2026-11-24. | [10.1002/mdc3.70918](https://doi.org/10.1002/mdc3.70918); [PubMed](https://pubmed.ncbi.nlm.nih.gov/43078576/) | Consecutive-enrollment single-center non-blinded observational cohort | Verified PubMed abstract and bibliographic information; full text not verified, limited to results explicitly stated in the abstract. |
| (Louie et al., 2026, Nat Med) | Louie KH, et al. (2026). Adaptive deep brain stimulation for dynamic gait control in Parkinson’s disease: a randomized feasibility trial. | Nature Medicine, 32, 2803–2814; published online 2026-06-15. | [10.1038/s41591-026-04434-2](https://doi.org/10.1038/s41591-026-04434-2) | Single-center blinded randomized crossover feasibility study | Verified journal and PubMed abstracts and visible passages of the journal Discussion; gait-feature identification is the primary endpoint and cannot confirm a general fall-prevention effect. |
| (Florin & Kühn, 2026, Nat Rev Neurol) | Florin E & Kühn AA (2026). Adaptive deep brain stimulation in Parkinson disease: clinical implementation and outlook. | Nature Reviews Neurology, 22, 477–479; published online 2026-06-29. | [10.1038/s41582-026-01239-2](https://doi.org/10.1038/s41582-026-01239-2) | Clinical perspective article | Verified journal public introduction and bibliographic information; used only for clinical-implementation and translation background, not as an independent efficacy trial. |
| (FDA, 2025, PMA P960009/S478) | U.S. Food and Drug Administration (2025). Activa®, Percept™ and SenSight™ Deep Brain Stimulation Therapy System — PMA Supplement P960009/S478. | Devices@FDA; approval date 2025-02-20. | [FDA approval record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P960009S478) | Official regulatory record | Verified approval date, Approval Order Statement, and indications; did not verify item by item the complete labeling and all subsequent supplemental approvals. Verification date 2026-12-07. |
| (Medtronic, undated, BrainSense aDBS) | Medtronic. BrainSense™ Adaptive DBS technology. | U.S. professional web page; the PD brief safety note therein is marked Rev 10/24. | [BrainSense aDBS technology and safety instructions](https://www.medtronic.com/en-us/healthcare-professionals/products/neurological/deep-brain-stimulation/dbs-technologies/brainsense-technology/brainsense-adbs.html) | Manufacturer technical and safety instructions | Verified indications, safety warnings, and titration-related side effects; the web page is not independent clinical evidence, and actual operation follows the effective instructions of the specific device. Verification date 2026-12-07. |
