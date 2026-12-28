---
publish: true
aliases:
  - 癫痫响应式神经刺激
  - Responsive neurostimulation for epilepsy
  - RNS for epilepsy
title: Responsive Neurostimulation for Epilepsy (Adjacent Application)
description: An implanted closed-loop neuromodulation application for drug-resistant epilepsy that triggers electrical stimulation based on detected intracranial EEG activity to reduce clinical seizure frequency, focusing on clinical evidence, implementation workflow, safety, and indication boundaries in adults with focal epilepsy.
created: 2026-12-19T06:26:15.608Z
---

# Responsive Neurostimulation for Epilepsy (Adjacent Application)

> **In one sentence:** Responsive neurostimulation (RNS) for epilepsy detects a patient's specific abnormal brain-electrical activity through implanted electrodes and triggers electrical stimulation, serving as an adjunctive treatment to reduce seizure frequency in people with drug-resistant epilepsy; randomized controlled trials support its use in adults with drug-resistant focal-onset epilepsy. (Heck et al., 2014, Epilepsia; FDA, 2013, PMA P100026)

## Quick Understanding

The functional goal of responsive neurostimulation is to reduce epileptic seizures and their disease burden, not to replace the patient's movement, language, or external-device control. Its representative clinical implementation combines intracranial EEG recording, abnormal-activity detection, and electrical stimulation within the brain, automatically delivering an intervention based on the detected activity, with clinicians adjusting detection and stimulation settings at follow-up. (Heck et al., 2014, Epilepsia; Razavi et al., 2020, Epilepsia)

This node classifies it as an adjacent application of BCI: it shares technical links with brain-computer interfaces (BCI) such as neural-signal acquisition, online information processing, and feedback control, but its main output acts on the nervous system itself, targeting disease treatment and not requiring decoding of the patient's voluntary interactive intent. This is a scope division for this knowledge node, not a claim that all neuromodulation and BCI classification systems adopt the same definition.

A reduction in clinical seizure frequency does not mean that every seizure can be identified, predicted, or immediately terminated, nor that epilepsy has been cured. Treatment effects vary substantially between individuals, and long-term mechanisms remain under study. (Nair et al., 2020, Neurology; Rao & Rolston, 2023, Commun Med)

## Application Needs and Applicable Scenarios

### Target Population and Actual Needs

The International League Against Epilepsy (ILAE) defines drug-resistant epilepsy (DRE) as failure of adequate trials of two tolerated, appropriately chosen, and appropriately used antiepileptic drug regimens to achieve sustained seizure freedom; both monotherapy and combination regimens can be considered. (Kwan et al., 2010, Epilepsia)

For some people with focal epilepsy, the seizure-onset zone may lie in bilateral brain regions, overlap with important functional cortex, or be unsuitable for safe and complete resection or ablation for other reasons; patients may also decline resective treatment. These situations constitute clinical scenarios for considering responsive neurostimulation, but do not mean that all such patients are suitable for implantation. (Razavi et al., 2020, Epilepsia)

Taking the US NeuroPace RNS System as a representative implementation with clear regulatory approval, its original FDA-approved indications include:

- Age at least 18 years, with focal-onset seizures (FOS; the original approval document used partial onset seizures).
- Diagnostic evaluation has localized no more than two epileptogenic foci.
- Refractory to at least two antiepileptic drugs, with continued frequent, disabling seizures.
- In the population validated in the original approval document, an average of at least three disabling seizures per month over the most recent three months, with no fewer than two in any single month; the document notes that lower-frequency populations have not been evaluated.

The above are the indications and existing validation boundaries of a specific system in the United States, not universal eligibility criteria for all patients with DRE to receive RNS. (FDA, 2013, PMA P100026; NeuroPace, n.d., Brief Statement)

### Application Boundaries

RNS belongs to therapeutic neuromodulation, with reduction of clinical seizure burden as its core goal. Clinically, other treatment options must also be assessed: antiseizure medication (ASM), resective or ablative therapy, vagus nerve stimulation (VNS), and deep brain stimulation (DBS). This node does not rank the efficacy of different treatment approaches. (Razavi et al., 2020, Epilepsia)

The main text takes adults with drug-resistant focal epilepsy as its primary evidence population; extension studies in idiopathic generalized epilepsy, minors, and other populations are described separately and do not directly inherit the efficacy or regulatory conclusions for adult focal epilepsy.

## Scientific and Technical Foundations

### Neural Signals and Closed-Loop Control

Clinical RNS systems use intracranial electroencephalography (iEEG), recording local electrical activity through cortical strip or depth electrodes. Related clinical papers also use electrocorticography (ECoG) to describe the signals recorded by the system. The detector can identify patterns set by clinicians based on features such as waveform amplitude, frequency components, and line length, and triggers electrical stimulation when detection conditions are met. (Heck et al., 2014, Epilepsia; Razavi et al., 2020, Epilepsia)

The following distinct levels should be separated:

| Level | Meaning and interpretation boundary |
| --- | --- |
| Actual observation | Local EEG activity recorded by implanted electrodes, limited by electrode placement and recording configuration. |
| Detection result | Preset algorithm determines abnormal electrical activity meeting the criteria; it may be interictal abnormality or a seizure-related pattern. |
| Therapeutic output | The system delivers the programmed stimulation based on the detected event. |
| Clinical outcome | The patient's actual seizure frequency and other disease-burden measures, assessed through clinical follow-up. |

Detection counts, stimulation counts, electrographic seizure counts, and clinical seizure counts are not the same metric. Selected EEG segments and event counts stored by the device cannot be treated as a complete continuous EEG archive. Clinical seizure diaries and device records need to be interpreted separately. (Razavi et al., 2020, Epilepsia; Nair et al., 2020, Neurology)

### Treatment Mechanisms and Their Evidence Boundaries

Traditional mechanistic explanations emphasize delivering stimulation when abnormal activity appears, to disrupt seizure-related electrical activity; however, treatment effects can strengthen over time, and clinical observations do not support explaining the entire effect solely by immediate seizure termination. Long-term stimulation altering the activity or seizure susceptibility of epilepsy-related neural networks is a candidate mechanism discussed in the literature; its specific causal process and the relative contributions of immediate versus long-term effects are not yet well established. (Rao & Rolston, 2023, Commun Med)

Therefore, responsive triggering is an engineering mechanism already implemented, while why closed-loop response produces long-term clinical benefit is a physiological mechanism still under study. Existing active- versus sham-stimulation trials also cannot by themselves prove that event-triggered stimulation is superior to nonresponsive stimulation with the same stimulation exposure. (Heck et al., 2014, Epilepsia; Rao & Rolston, 2023, Commun Med)

## Implementation and Interaction Tasks

### Representative Implementation

Taking the NeuroPace RNS System as an example, a neurostimulator implanted in the skull connects to one or two cortical-strip or depth-electrode leads, sensing and stimulating selected brain regions; the system records detection-event counts and limited EEG segments for physician review at follow-up. Detection and stimulation parameters can be adjusted individually. (Razavi et al., 2020, Epilepsia)

### Clinical Use Workflow

1. **Preoperative assessment and localization:** Combine clinical history, EEG examination, imaging, and intracranial monitoring as needed to determine seizure type, likely seizure-onset region, and treatment suitability.
2. **Implantation and signal acquisition:** Place electrodes in the selected regions, with the implanted stimulator recording EEG activity.
3. **Individualized programming:** The clinician configures detection rules and stimulation parameters based on EEG recordings and seizure characteristics, optimizing them at subsequent follow-up.
4. **Daily automatic intervention:** When the system detects abnormal activity meeting preset conditions, it automatically delivers stimulation; the patient does not need to actively issue a control command for each stimulation.
5. **Follow-up and data management:** The patient or caregiver reads and uploads device data as required and records clinical seizures; the clinician adjusts treatment based on records, efficacy, and adverse events.

This workflow is supported by pivotal clinical trials, real-world use studies, and device safety instructions, and is not a fixed programming protocol applicable to all patients. (Heck et al., 2014, Epilepsia; Razavi et al., 2020, Epilepsia; NeuroPace, n.d., Brief Statement)

## Application Evaluation and Actual Evidence

### Evaluation Metrics

| Metric | Evaluation content and considerations |
| --- | --- |
| Change in clinical seizure frequency | Change relative to pre-implantation baseline, preserving seizure type, baseline, and follow-up time window. |
| Responder rate | Usually the proportion of subjects with at least a 50% reduction in seizure frequency; the analysis population and evaluation window must be stated. |
| Seizure freedom | Duration and denominator must be stated; seizure freedom at a given stage is not permanent remission. |
| Quality of life, cognition, and mood | The Quality of Life in Epilepsy Inventory (QOLIE-89) and standardized assessments may be used. |
| Safety | Record surgery-, device-, stimulation-, and disease-related adverse events, distinguishing cumulative patient proportions from per-procedure risk. |

These metrics have been used in related RNS clinical studies to evaluate treatment efficacy and safety. Device detection performance is an engineering evaluation metric and should not replace the above clinical outcomes. (Heck et al., 2014, Epilepsia; Nair et al., 2020, Neurology)

### Adults with Drug-Resistant Focal Epilepsy: Representative Studies

| Study | Subjects, design, and control | Main results | Interpretation boundary |
| --- | --- | --- | --- |
| Pivotal randomized controlled trial (Heck et al., 2014, Epilepsia) | 31 US centers; 191 adults implanted and randomized to active stimulation (n = 97) or sham stimulation (n = 94); 12-week double-blind evaluation | Relative to pre-implantation baseline, generalized estimating equation models estimated seizure-frequency reductions of 37.9% and 17.3%, respectively, with between-group difference p = 0.012. All subjects subsequently received open-label stimulation; median seizure-frequency reductions at years 1 and 2 post-implant were 44% and 53%, with responder rates of 44% and 55%. | Randomization supports short-term efficacy of active stimulation; year-1 and year-2 results no longer had a concurrent sham control. |
| Nine-year prospective long-term follow-up (Nair et al., 2020, Neurology) | 256 people from initial feasibility and pivotal trials, 230 joined the long-term extension, 162 completed it | Median seizure-frequency reduction 75% at year 9, responder rate 73%, and 35% of analyzed subjects with at least 90% reduction. Of the initial 256, 47 (18.4%) had at least one year seizure-free. | Open-label, with withdrawal and medication changes; year-9 results do not represent all initially implanted patients. Classified as Class IV evidence. |
| Multicenter real-world retrospective study (Razavi et al., 2020, Epilepsia) | 8 US centers, 150 patients, mean follow-up 2.3 years, no concurrent control | Median reduction 67% at year 1 (n = 149), 75% at year 2 (n = 93), 82% at ≥3 years (n = 38), and 74% at last follow-up (n = 150). | Retrospective records, varying follow-up samples, and self-reported seizure error limit causal interpretation; cannot directly judge earlier trials' regimens as inferior. |
| FDA-required postapproval prospective study (Eliashiv et al., 2026, Neurology) | 32 US centers; 324 implanted, 271 completed 3-year follow-up; open-label observation | Median seizure reduction 62% at month 6 and 82% at year 3; 41% of analyzed subjects had ≥90% reduction at year 3. 22.0% of participants had at least 12 months seizure-free. | No concurrent sham control; the 2026 paper reports 3-year efficacy and interim safety, with the prespecified primary safety assessment at year 5. Classified as Class IV evidence. |

Note: The double-blind period's model-estimated group-level changes and the open-label period's median individual changes are not identical statistics; follow-up populations and time windows also differ across studies, so these values cannot be combined or interpreted as the expected efficacy for the same patient.

### Quality of Life and Individual Differences

The pivotal trial reported improvement in overall quality-of-life scale scores at years 1 and 2 post-implantation relative to baseline, with no systematic group-level deterioration in neuropsychological or mood assessments. Overall quality-of-life improvement remained statistically significant in the nine-year follow-up. These results support group-level quality-of-life benefit but cannot guarantee improvement for every patient, nor can open-label results be attributed directly to the independent effect of stimulation. (Heck et al., 2014, Epilepsia; Nair et al., 2020, Neurology)

Among the 183 evaluable people in the pivotal trial's final three months, 13 (7%) had at least a 50% increase in seizure frequency relative to baseline. Group mean or median efficacy therefore cannot replace individual risk-benefit assessment. (Heck et al., 2014, Epilepsia)

### Evidence Summary

Randomized controlled studies support RNS as an adjunctive treatment reducing seizure frequency in adults with drug-resistant focal epilepsy; long-term follow-up and real-world studies support the possibility of sustained benefit. Selection bias, withdrawal, changes in concomitant treatment, and clinical seizure-count error in long-term studies limit estimation of the magnitude of long-term causal effects. Seizure reduction does not mean medication can be stopped on one's own, that permanent seizure freedom has been achieved, or that all daily functions have been restored. (Heck et al., 2014, Epilepsia; Nair et al., 2020, Neurology; Razavi et al., 2020, Epilepsia; Eliashiv et al., 2026, Neurology)

## Current Maturity and Translation Conditions

### Approved Clinical Use

The US FDA approved the NeuroPace RNS System's premarket approval application (PMA; P100026) on 14 November 2013 for adults with focal epilepsy meeting the above indications. In addition to the pivotal trial, postapproval clinical use and prospective observational data exist. (FDA, 2013, PMA P100026; Razavi et al., 2020, Epilepsia; Eliashiv et al., 2026, Neurology)

Thus this specific system has entered clinical practice within its corresponding indications and is not merely at a laboratory-prototype stage. Actual use still requires a specialist medical team capable of epilepsy diagnosis and localization, implantation surgery, device programming, and long-term follow-up. Regulatory approval in other regions cannot be extrapolated from US approval. (NeuroPace, n.d., Brief Statement)

### Expanded Indications: Research and Regulation Described Separately

The NAUTILUS trial published in 2026 studied responsive stimulation of the bilateral centromedian nucleus (CM) for drug-resistant idiopathic generalized epilepsy (IGE) with generalized tonic-clonic seizures (GTCS). Across 23 US centers, 87 people were implanted in a randomized, sham-controlled design. The primary safety endpoint met its prespecified requirement, but the prespecified primary efficacy endpoint (time to second GTCS during the evaluation period) did not reach statistical significance (p = 0.675). Post hoc model analysis showed GTCS frequency reductions of 61% and 49% in the initial active-stimulation and initial sham-stimulation groups, respectively (p = 0.030); this analysis cannot replace the prespecified primary endpoint that was not met. (Uysal et al., 2026, Epilepsia)

Based on the FDA's original approval record, the manufacturer's current safety statement, and SEC disclosures through the quarter ending 30 September 2026, the manufacturer submitted an IGE indication-expansion application in December 2025 and received an FDA notice in July 2026 that the application could not be approved in its then-current form, with additional data being supplied; expansion to an adolescent focal-epilepsy indication is also under study. As of 7 December 2026, this round found no formal record that the above expansions had been FDA-approved, and research results should not be described as currently approved indications. (FDA, 2013, PMA P100026; NeuroPace, n.d., Brief Statement; NeuroPace, 2026, Form 10-Q)

Regulatory-material verification date: 2026-12-07. The FDA original approval page was updated through 2026-11-30; not all supplemental approval documents were checked item by item. Regulatory approval and insurance-reimbursement status outside the United States were not verified in this node.

## Safety, Ethics, and Practical Limitations

### Reported Risks

- **Surgery- and device-related risks:** Over 1,895 cumulative patient-implant years in the nine-year follow-up, 12.1% of participants reported serious device-related implant-site infection, and 7 (2.7%) reported non-seizure-related hemorrhage; these are cumulative patient proportions during follow-up, not per-procedure rates. Lead damage, migration, or device problems may also require reoperation. (Nair et al., 2020, Neurology; NeuroPace, n.d., Brief Statement)
- **Stimulation- and disease-related risks:** The nine-year follow-up reported no stimulation-related serious adverse events, but this does not mean there is no stimulation risk, nor that the risks of epileptic seizures and sudden unexpected death in epilepsy (SUDEP) have been eliminated. Existing long-term studies compare SUDEP against external references and cannot establish a preventive effect in the randomized-controlled sense. (Nair et al., 2020, Neurology)
- **Device compatibility:** The manufacturer's safety statement lists the RNS-300M model as MR Unsafe; the RNS-320 permits magnetic resonance imaging (MRI) only under specified conditions. Transcranial magnetic stimulation, diathermy, and the like are listed as contraindications in the system's safety statement. Clinical implementation must follow the actual model and the current official instructions for use, not this node's summary. (NeuroPace, n.d., Brief Statement)

### Maintenance and Use Limitations

The device monitors only the brain regions covered by the implanted electrodes and detects activity according to preset rules; abnormal-activity detection does not provide whole-brain monitoring or perfect seizure recognition. Clinicians need to continually adjust treatment settings, patients or caregivers need to cooperate with device-data management and seizure records, and the device may require surgical maintenance due to battery or hardware issues. (Razavi et al., 2020, Epilepsia; NeuroPace, n.d., Brief Statement)

In clinical trials and real-world studies, primary efficacy metrics rely on patient-reported seizure counts, with particular attention to underreporting and inconsistent seizure-severity assessment across centers. (Razavi et al., 2020, Epilepsia)

### Ethics and Accessibility

For an implanted treatment that records neural data long term, informed consent should cover surgical and device risks, efficacy uncertainty, alternatives, follow-up, and the possibility of reoperation. Data management should specify access permissions, purposes of use, and rules for data retention and sharing; this is a governance requirement arising from the fact that this application records and uploads neural data, not a statement that a privacy incident has been verified for any device. (Razavi et al., 2020, Epilepsia; NeuroPace, n.d., Brief Statement)

Cost, distribution of medical teams, insurance coverage, and actual accessibility for patients in different regions are location-dependent. This round obtained no data sufficient to support specific costs or payment-coverage rates and makes no quantitative judgment.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kwan et al., 2010, Epilepsia) | Kwan P, et al. (2010). Definition of drug resistant epilepsy: Consensus proposal by the ad hoc Task Force of the ILAE Commission on Therapeutic Strategies. | Epilepsia, 51(6), 1069–1077. | [10.1111/j.1528-1167.2009.02397.x](https://doi.org/10.1111/j.1528-1167.2009.02397.x) | ILAE expert consensus | Core DRE definition verified in the abstract; not a basis for specific implant indications. |
| (Heck et al., 2014, Epilepsia) | Heck CN, et al. (2014). Two-year seizure reduction in adults with medically intractable partial onset epilepsy treated with responsive neurostimulation: Final results of the RNS System Pivotal trial. | Epilepsia, 55(3), 432–441. | [10.1111/epi.12534](https://doi.org/10.1111/epi.12534) | Multicenter randomized double-blind sham-controlled trial with open-label follow-up | Journal full-text Methods, Results, Tables 1–2, Figures 2–5 verified; distinguishes double-blind evaluation from subsequent open-label. |
| (Nair et al., 2020, Neurology) | Nair DR, et al. (2020). Nine-year prospective efficacy and safety of brain-responsive neurostimulation for focal epilepsy. | Neurology, 95(9), e1244–e1256. | [10.1212/WNL.0000000000010154](https://doi.org/10.1212/WNL.0000000000010154) | Prospective open-label extension study | PubMed abstract, Figure 2–3 captions, and searchable journal Results safety section verified; full text not successfully opened, limited to actually visible content. Long-term study lacks concurrent control. |
| (Razavi et al., 2020, Epilepsia) | Razavi B, et al. (2020). Real-world experience with direct brain-responsive neurostimulation for focal onset seizures. | Epilepsia. | [10.1111/epi.16593](https://doi.org/10.1111/epi.16593) | Multicenter retrospective observational study | Journal full-text Materials and Methods, Results, Discussion verified; supports real-world workflow, seizure changes, and observational-study limitations. |
| (Rao & Rolston, 2023, Commun Med) | Rao VR & Rolston JD (2023). Unearthing the mechanisms of responsive neurostimulation for epilepsy. | Communications Medicine, 3, 166. | [10.1038/s43856-023-00401-x](https://doi.org/10.1038/s43856-023-00401-x) | Mechanistic perspective article | Searchable abstract and body paragraphs on journal and PMC verified; full-text page not successfully opened. Supports limits of the immediate-interruption model and candidate long-term network-modulation explanation, not mechanistic causal confirmation. |
| (Eliashiv et al., 2026, Neurology) | Eliashiv D, et al. (2026). Postapproval Study for Brain-Responsive Neurostimulation for Drug-Resistant Focal Epilepsy: Three-Year Efficacy and Interim Safety Results. | Neurology, 106(9), e214875; volume issue published 2026-05-12. | [10.1212/WNL.0000000000214875](https://doi.org/10.1212/WNL.0000000000214875); [university repository abstract](https://digitalcommons.library.tmc.edu/uthmed_docs/3864/) | FDA-required prospective postapproval open-label study | Paper abstract in university repository verified; supports 3-year efficacy and interim-safety assessment arrangement, not used to replace randomized controlled evidence. |
| (Uysal et al., 2026, Epilepsia) | Uysal U, et al. (2026). Responsive stimulation of the thalamus for idiopathic generalized epilepsy: Results of the randomized controlled NAUTILUS trial through 18 months. | Epilepsia; August 2026 issue. | [10.1002/epi.70321](https://doi.org/10.1002/epi.70321) | Multicenter randomized sham-controlled trial with open-label follow-up | Journal full-text Endpoints, Results 3.3, Discussion verified; primary efficacy endpoint did not reach significance, post hoc analysis interpreted separately. |
| (FDA, 2013, PMA P100026) | U.S. Food and Drug Administration (2013). NeuroPace RNS System — Premarket Approval P100026. | Devices@FDA; approval date 2013-11-14. | [FDA original approval record](https://www.accessdata.fda.gov/SCRIPTS/cdrh/devicesatfda/index.cfm?db=pma\&id=320449) | Formal regulatory record | Approval Order Statement and supplemental-approval index verified, page updated 2026-11-30, verified 2026-12-07; original approval label does not guarantee coverage of all later versions. |
| (NeuroPace, n.d., Brief Statement) | NeuroPace, Inc. NeuroPace RNS System — Brief Statement. | Manufacturer's official safety-statement webpage; no document version stated. | [Safety — NeuroPace](https://neuropace.com/safety/) | Manufacturer safety and indication statement | Indications, contraindications, MRI Safety Information, Clinical Use, Warnings and Precautions verified; verified 2026-12-07. Not independent clinical-efficacy evidence; model-specific operation follows the current official instructions. |
| (NeuroPace, 2026, Form 10-Q) | NeuroPace, Inc. (2026). Quarterly Report on Form 10-Q for the quarterly period ended September 30, 2026. | U.S. Securities and Exchange Commission (SEC), EDGAR. | [Form 10-Q](https://www.sec.gov/Archives/edgar/data/1528287/000152828726000039/npce-20260930.htm) | Corporate statutory disclosure | Item 2 clinical-research and indication-expansion application progress verified; verified 2026-12-07. Corporate disclosure rather than FDA approval decision; future plans not used as approval evidence. |
