---
publish: true
aliases:
  - NeuroPace RNS System
  - RNS System
title: NeuroPace RNS Responsive Neurostimulation System (Adjacent Case)
description: An implantable responsive neurostimulation system for adjunctive treatment of drug-resistant focal epilepsy, automatically triggering electrical stimulation based on intracranial EEG detection results, with long-term recording and clinical parameter adjustment.
created: 2026-12-19T06:26:15.432Z
---

# NeuroPace RNS Responsive Neurostimulation System (Adjacent Case)

> **One-line introduction:** The NeuroPace RNS System is an implantable responsive neurostimulation (RNS) medical device that triggers local electrical stimulation by detecting predefined intracranial EEG patterns, used to reduce seizure frequency in certain patients with drug-resistant focal epilepsy (FDA, 2013, P100026; NeuroPace, 2024, RNS-320 Physician Manual).

## Quick Understanding

Implanted electrodes perform both neural electrical activity acquisition and stimulation, and a skull-fixed neurostimulator performs signal detection and stimulation control. Physicians adjust parameters based on recording results and clinical presentation. Daily detection and responsive stimulation are completed by the implant side, with no need for continuous connection to an external decoding computer.

**Adjacent case positioning:** This system belongs to therapeutic closed-loop neuromodulation; it shares technical modules such as neural recording, feature detection, real-time control, and neural stimulation with brain-computer interfaces (BCI), but does not aim to decode the user's active communication or movement intentions. This is this knowledge base's organizational boundary, not a claim that academia has reached a unified classification of broad-sense BCI.

Electrophysiological events detected by the device are not necessarily clinical seizures. Therapeutic value should be evaluated by outcomes such as clinical seizure frequency, not directly measured by stimulation count (Heck et al., 2014, Epilepsia; NeuroPace, 2024, RNS-320 Physician Manual).

## System Identity and Design Goals

| Item | Content |
| --- | --- |
| Formal name | NeuroPace RNS System |
| Developing entity | NeuroPace, Inc. (USA) |
| Product attribute | Implantable epilepsy treatment neurostimulator |
| Design goal | Apply responsive stimulation based on individual intracranial EEG features to reduce disabling seizures |
| Original marketing approval | U.S. FDA Premarket Approval (PMA) P100026, 2013-11-14 |
| Technical configuration scope | RNS-320 described in the November 2024 physician manual DN 1019727 Rev. 3, firmware 7.101; RNS Tablet 5000 software 1.9 and W-02 telemetry wand |
| Clinical evidence scope | 2014 pivotal trial two-year results and 2020 nine-year follow-up; historical trials are not hardware-specific performance validation for RNS-320 |

Source: (FDA, 2013, P100026; NeuroPace, 2024, RNS-320 Physician Manual; Heck et al., 2014, Epilepsia; Nair et al., 2020, Neurology).

Data verification date: 2026-12-08. This node is scoped to explicitly versioned technical documents and historical approvals and does not claim the described firmware is the current latest version.

## System Architecture and Key Components

| Module or specification | Function/parameter and unit | Corresponding version and conditions | Source |
| --- | --- | --- | --- |
| Neurostimulator | Titanium shell, skull fixed; 60 × 28 × 7.7 mm, 17.2 g | RNS-320 body, excluding weight or size added by connector caps and other structures | (NeuroPace, 2024, RNS-320 Physician Manual), Table 4 |
| Implanted leads | Cortical strip leads and depth leads; up to two connected, each with 4 contacts | Connectable count does not equal maximum implantable count during surgery | Ibid., Ch. 4, Table 7 |
| Neural recording | Up to 4 amplifier channels; physician selects electrode combinations | Distinct from 8 selectable stimulation electrodes | Ibid., Ch. 4 |
| Stimulation interface | Up to 8 electrodes and stimulator case can be configured into stimulation circuits | Bipolar or multipolar paths; does not mean 8 independent parallel current sources | Ibid., Table 4 |
| Implant-side computation | Microprocessor, digital signal analysis, and storage | Automatically executes programmed detection and therapy rules | Ibid., Fig. 3 |
| Implant-side power | Internal battery, capacity 1114 mAh (battery-life estimation condition) | Battery depletion requires stimulator replacement | Ibid., Tables 1–2 |
| External telemetry | Near-field inductive coupling, 20–50 kHz, nominal operating distance 0–3 cm, half-duplex | Link between implant and telemetry wand, not an internet connection band | Ibid., Table 5 |
| Clinical programmer | RNS Tablet and telemetry wand (Wand) | Review recordings, set parameters, and check device status | Ibid., Ch. 4 |
| Patient remote monitor | Reads stored data and uploads | Does not perform implant-side real-time stimulation control | Ibid., Ch. 4 |
| Patient Data Management System (PDMS) | For clinical staff to review uploaded records and diagnostic information | External follow-up system | Ibid., Ch. 4, Glossary |

### RNS-320 Stimulation Output Specifications

| Parameter | Physician-manual nominal range |
| --- | --- |
| Waveform | Biphasic, rectangular, constant current |
| Monophasic pulse width | 40–1000 μs |
| Frequency | 1–333 Hz |
| Burst duration | 10 ms–5 s |
| Output current upper limit | Programmer limits to 12 mA; at battery end-of-service voltage, nominal max 12 mA into 500 or 800 Ω load, 10 mA into 1200 Ω, tolerance ±10% |
| Maximum charge density | 25 μC/cm², limited by programmable options |

Source: (NeuroPace, 2024, RNS-320 Physician Manual), Table 4, printed pp. 57–58.

The above are engineering specifications of the specified version, not clinical recommended parameters, and do not mean all extreme values can be selected simultaneously. Specific sampling rate, analog-to-digital conversion precision, detector internal implementation, and end-to-end response latency have not been fully verified, so no speculative values are filled in.

## Data and Control Flow

### Implant-Side Detection and Response

1. Select leads and recording combinations based on diagnostically localized epileptogenic foci.
2. The implanted stimulator continuously monitors intracranial EEG and identifies target electrical activity patterns according to preset rules.
3. When response conditions are met, the device generates the configured stimulation burst and continues monitoring electrical activity.
4. Save some event-related EEG segments and device statistics as configured.
5. The patient uses external monitoring equipment to read and upload records; physicians modify parameters at follow-up based on electrophysiological recordings, seizure diaries, and efficacy.

Source: (NeuroPace, 2024, RNS-320 Physician Manual), Chs. 4–5; (Heck et al., 2014, Epilepsia), Methods.

### Detection Tools

| Tool | Function |
| --- | --- |
| Line length / power change detection | Estimates indicators related to signal change and complexity, can identify changes in amplitude and frequency characteristics |
| Bandpass detection | Identifies electrical activity with specific frequency characteristics |
| Area detection | Uses EEG amplitude-related area indicators for detection |

Source: (NeuroPace, 2024, RNS-320 Physician Manual), printed p. 22 and Glossary.

Physicians can use stored EEG to simulate detection settings before deciding whether to write new parameters. The complete mathematical expressions, threshold logic, and firmware differences of proprietary detectors were not verified, so generic algorithms are not treated as device source code.

### Closed-Loop and Data Boundaries

The system includes control processes on two time scales: implant-side real-time response and clinical follow-up adjustment. The former triggers stimulation from EEG without requiring the physician to trigger manually each time; the latter modifies parameters based on clinical outcomes and does not mean the system self-learns optimal therapy strategies.

Detection targets can include interictal epileptiform activity, so the system need not wait for a clinical seizure to occur. Therefore RNS cannot be simplified as a validated seizure predictor, nor can it be assumed that each stimulation prevents one seizure (Heck et al., 2014, Epilepsia).

The implant side senses continuously but stores only selected EEG segments and statistics; limited storage may cause old records to be overwritten. Event counts, long episodes, actually stored EEG segments, and clinical seizure diaries have different definitions and should not be directly interchanged. A magnet can serve as a patient event-marking tool, with specific function depending on clinical programming (NeuroPace, 2024, RNS-320 Physician Manual), Ch. 8 and Glossary.

## Actual Validation and System Performance

### 2014 Pivotal Clinical Trial

Heck et al. reported a multicenter randomized, double-blind, sham-stimulation-controlled pivotal trial (NCT00264810) with 191 participants. Enrollment was patients aged 18–70 whose seizures were inadequately controlled by at least two antiseizure medications and who had one to two localized epileptogenic foci.

A 12-week baseline was set before implantation; after implantation a 4-week no-stimulation stabilization period, then 1:1 randomization to active stimulation or sham stimulation. After 4 weeks of parameter optimization, a 12-week blinded evaluation followed. Both groups then received active stimulation with open-label follow-up to two years post-implant. The blinded evaluation period required a stable medication regimen; adjustment was allowed in the open period.

| Metric | Active stimulation group | Sham stimulation group | Conditions |
| --- | ---: | ---: | --- |
| Relative reduction in disabling seizure frequency from baseline | 37.9% | 17.3% | Blinded evaluation period, between-group p = 0.012 |
| Reduction in seizure frequency in final blinded month | 41.5% | 9.4% | Specific-month result |

| Open follow-up metric | Year 1 | Year 2 |
| --- | ---: | ---: |
| Median reduction in seizure frequency | 44% | 53% |
| Responder proportion (at least 50% seizure-frequency reduction) | 44% | 55% |

Source: (Heck et al., 2014, Epilepsia), Methods, Results—Seizure reduction, Fig. 4.

The blinded primary endpoint estimated relative change from baseline via generalized estimating equation (GEE) and cannot be conflated with the median individual reduction ratios in open follow-up. The long-term open period had no concurrent sham-stimulation control.

The original paper also reported that among 183 participants with end-of-study three-month data, 13 (7%) had seizure frequency increase by at least 50% from baseline, and 16 (9%) were seizure-free during those three months. Overall efficacy cannot replace individual treatment outcomes.

### 2020 Nine-Year Long-Term Follow-Up

Nair et al. reported a prospective open-label long-term treatment study (NCT00572195) of participants from the earlier feasibility trial and pivotal trial. The two initial trials had 256 people total; 230 entered the long-term study and 162 completed it—not all initially enrolled had complete nine-year data.

| Metric | Original result | Statistical convention |
| --- | --- | --- |
| Year 9 seizure-frequency reduction | Median 75% | Relative to baseline, p < 0.0001 |
| Year 9 responder proportion | 73% | At least 50% seizure-frequency reduction |
| Year 9 high-responder proportion | 35% | At least 90% seizure-frequency reduction |
| Experienced at least one consecutive year seizure-free | 47/256 (18.4%) | Initial-trial overall; not a year-9 cross-sectional seizure-free rate |
| Of those 47, still seizure-free at last follow-up | 29/47 (62%) | Conditional subgroup proportion |
| Quality of Life in Epilepsy Inventory (QOLIE-89) | Overall, epilepsy-related, and cognitive domains still improved from baseline at year 9 | p < 0.05; non-blinded control |

Source: (Nair et al., 2020, Neurology), Abstract, Fig. 2 and public author-manuscript index content.

The original paper classifies the nine-year study as Class IV evidence. Open label, loss to follow-up, treatment adjustments, and population selection limit causal interpretation. Part of this cohort came from the aforementioned pivotal trial, so the sample sizes of the two papers cannot be added as independent validation counts.

### Metric and Mechanism Interpretation

For individuals with nonzero baseline seizure frequency, relative seizure-frequency reduction can be expressed as:

$$
R=100\times\frac{F_0-F_t}{F_0}
$$

where $F_0$ and $F_t$ are baseline and follow-up seizure frequencies counted with consistent time units. Negative values indicate increased seizure frequency. A 75% median reduction in seizure frequency does not mean 75% of patients are seizure-free.

The pivotal trial paper states the treatment mechanism is not fully determined; one cannot conclude from responsive control logic alone that all efficacy comes from immediately terminating seizures (Heck et al., 2014, Epilepsia), Discussion.

## Application and Translation Status

The 2013 original FDA approval (P100026) and the November 2024 RNS-320 physician manual describe indications as adjunctive reduction of seizure frequency in patients meeting:

- age at least 18 years;
- focal-onset seizures, with no more than two epileptogenic foci localized diagnostically;
- inadequately controlled by at least two antiseizure medications;
- frequent, disabling seizures.

The original approval evidence applied to patients averaging at least 3 disabling seizures per month over the recent three months, and no fewer than 2 per month; the original approval statement did not evaluate populations with fewer seizures. This is a historical label convention, not a diagnostic standard established by this node.

Source: (FDA, 2013, P100026; NeuroPace, 2024, RNS-320 Physician Manual), Ch. 2.

This round's FDA search records could locate subsequent supplemental approvals, including a 2026 S104 manufacturing-process change, but did not review all supplemental approvals and the latest label item by item. Therefore only the verified original indications and 2024 manual scope are stated, with no claim to exhaust all 2026 approval changes. Other epilepsy types, psychiatric disorders, investigational stimulation locations, and regulatory status in other countries and regions are not included in approved uses.

## Safety, Reliability, and Applicability Limits

### Clinical Observations

| Item | Study results and boundaries |
| --- | --- |
| Serious stimulation-related adverse events | Nine-year study abstract reported no serious stimulation-related adverse events observed; does not mean absence of other serious device or surgical events |
| Infection | 4.1% infection risk per surgical procedure, including initial implant, replacement, and revision; 16 of 35 infections led to device removal |
| Non-seizure-related intracranial hemorrhage | 7 people (2.7%); not directly comparable to per-procedure infection risk |
| Mental-health events | 9.8% of participants had adverse events related to suicidal ideation; most had prior depression history, cannot alone establish device causality |
| Sudden unexpected death in epilepsy (SUDEP) | Incidence below a preset external comparison value; not a concurrent randomized control, so cannot assert the device prevents SUDEP |

Source: (Nair et al., 2020, Neurology), Abstract and public author-manuscript Safety-related index passages. Complete event tables and case-by-case attribution were not verified.

### Device Reliability and Maintenance

| Usage-load reference quantile | RNS-320 predicted battery life to end of service |
| --- | ---: |
| Low (5th percentile) | 12.4 years |
| Medium (50th percentile) | 10.8 years |
| High (95th percentile) | 6.0 years |

Source: (NeuroPace, 2024, RNS-320 Physician Manual), Tables 1–2, printed pp. 17–18.

The above are theoretical estimates using historical clinical usage-load distributions, 12-month shelf storage, and manual-specified MRI-mode usage assumptions; they are not three fixed operating modes or measured guaranteed lifetimes. Battery depletion requires surgical replacement; unrecoverable internal device failure or reaching end of service can cause a reset and stop detection and therapy.

### Usage Limitations and Contraindications

- Implantation and replacement involve risks of infection, hemorrhage, tissue injury, skin erosion, lead migration, and device malfunction.
- The physician manual lists contraindications including serious surgical risk, existing implanted devices delivering electrical energy to the brain, and inability to obtain necessary assistance operating monitoring equipment.
- Diathermy, electroconvulsive therapy (ECT), and transcranial magnetic stimulation (TMS) are contraindicated procedures in the described manual.
- Magnetic resonance imaging (MRI) must distinguish models: the 2024 manual lists RNS-320 as MR Conditional and RNS-300M as MR Unsafe. RNS-320 stops detection and therapy while in MRI mode. Specific scanning conditions must be verified with the corresponding version's MRI guidelines.
- Electromagnetic interference may affect detection or stimulation; data upload and patient cooperation remain components of long-term follow-up.

Source: (NeuroPace, 2024, RNS-320 Physician Manual), Chs. 2–4, 9.

This node is knowledge material, not guidance for individual implant selection, stimulation programming, or medical procedures. Complete firmware safety limits, cybersecurity validation, current recall records, and real-world failure rates have not been systematically verified.

## Version Evolution and Reproduction Materials

The system received original FDA approval in 2013. The 2024 manual distinguishes MRI safety attributes of RNS-320 and RNS-300M and specifies RNS-320 firmware and programmer versions. RNS-320 nominal battery life cannot be retroactively treated as early-trial hardware specifications.

- [FDA P100026 original approval and supplemental approvals entry](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P100026)
- [RNS-320 Physician Manual](https://neuropace.com/wp-content/uploads/2021/02/neuropace-rns-system-manual-320.pdf): Ch. 4 Fig. 3 is system structure, Ch. 5 detection and response configuration flow, Ch. 10 engineering specifications.
- [Manufacturer technical documentation directory](https://www.neuropace.com/hcp/resources/): corresponding-version programming manuals and MRI guideline entrances.
- [Pivotal trial NCT00264810](https://clinicaltrials.gov/study/NCT00264810) and [long-term study NCT00572195](https://clinicaltrials.gov/study/NCT00572195): registration numbers verified against papers, current registration fields not checked item by item.

Proprietary firmware, complete detector code, raw patient data, or manufacturing documents were not obtained, and complete reproduction of the commercial system is not claimed.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (FDA, 2013, P100026) | U.S. Food and Drug Administration. NeuroPace RNS System: Premarket Approval P100026. | 2013-11-14, U.S. FDA | [PMA record](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P100026); [approval letter](https://www.accessdata.fda.gov/cdrh_docs/pdf10/P100026A.pdf); [safety and effectiveness summary](https://www.accessdata.fda.gov/cdrh_docs/pdf10/P100026B.pdf) | Regulatory document | Verified official search record and indications in approval-document index; original database page direct access failed, all supplemental approvals not checked item by item |
| (NeuroPace, 2024, RNS-320 Physician Manual) | NeuroPace, Inc. RNS System Physician Manual for the RNS Neurostimulator Model RNS-320. | DN 1019727 Rev. 3, 2024-11; firmware 7.101 | [Official PDF](https://neuropace.com/wp-content/uploads/2021/02/neuropace-rns-system-manual-320.pdf) | Manufacturer's formal technical description | Verified relevant chapter PDF text and Fig. 3 page image, Tables 1, 4, 5, 7; supports specified-version configuration, specifications, and warnings, not independent efficacy evidence |
| (Heck et al., 2014, Epilepsia) | Heck, C. N., King-Stephens, D., Massey, A. D., et al. Two-year seizure reduction in adults with medically intractable partial onset epilepsy treated with responsive neurostimulation: Final results of the RNS System Pivotal trial. | Epilepsia, 55(3), 432–441 | [DOI and publisher full text](https://doi.org/10.1111/epi.12534); [PMC4233950](https://pmc.ncbi.nlm.nih.gov/articles/PMC4233950/) | Original human study, randomized double-blind controlled then open follow-up | Verified publisher Methods, Results, Discussion; supports short-term controlled efficacy and two-year observation, not RNS-320-specific specification validation |
| (Nair et al., 2020, Neurology) | Nair, D. R., Laxer, K. D., Weber, P. B., et al. Nine-year prospective efficacy and safety of brain-responsive neurostimulation for focal epilepsy. | Neurology, 95(9), e1244–e1256 | [DOI](https://doi.org/10.1212/WNL.0000000000010154); [PubMed 32690786](https://pubmed.ncbi.nlm.nih.gov/32690786/); [PMC7538230](https://pmc.ncbi.nlm.nih.gov/articles/PMC7538230/); [university public author manuscript](https://www.augusta.edu/mcg/neurology/subspecialties/pedneuro/documents/rns-9-yr-neuro-2020.pdf) | Original human study, prospective open-label long-term observation | Verified PubMed abstract, figure captions, and author-manuscript index passages; PMC and journal full text direct access restricted; supports nine-year outcomes and some safety events, not long-term randomized controlled causal conclusions |
