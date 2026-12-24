---
publish: true
type: question
title: "How Can Repeatability Be Maintained Across Repeated Donning of Non-invasive Devices?"
description: "Organizes electrode localization, contact quality, reference and acquisition configuration, task state, and cross-session decoding consistency for repeated donning of non-invasive brain–computer interfaces, clarifying validation methods based on positioning studies, multi-center wet/dry electrode comparisons, and longitudinal data."
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How Can Repeatability Be Maintained Across Repeated Donning of Non-invasive Devices?

> **Core question:** When a non-invasive brain–computer interface (Brain–Computer Interface, BCI) device is donned anew each day, fitted by different operators, or used in different environments, how can comparable electrode placement, contact quality, and task-related signals be maintained? Which methods can reduce cross-session variation, and how can one demonstrate that device repeatability truly translates into stable functional control?

## Why It Matters

Non-invasive electroencephalography ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], EEG) devices usually must be removed and reinstalled repeatedly. Even with the same electrode cap and channel names, actual scalp locations, contact pressure, impedance, and reference potential can change. Human positioning studies have measured across-donning position variation of electrode caps without scalp-distance measurement; multi-day motor imagery data show that cross-session classification performance for the same person can be substantially lower than within-session performance (Atcherson et al., 2007, Brain Topogr; Ma et al., 2022, Sci Data).

On the other hand, a multi-center dry-electrode study reported higher mean contact impedance and shorter preparation time, while detecting no significant difference from gel electrodes in the measured signal metrics (Ng et al., 2022, Sensors). Therefore, low impedance, fast donning, or cap size alone cannot determine whether an entire system is repeatable.

## Question Scope and Operational Definitions

This node focuses on scalp-EEG non-invasive BCIs, covering repeated donning of gel, wet, and dry electrodes, cross-day measurement, and functional use. Functional Near-Infrared Spectroscopy (Functional Near-Infrared Spectroscopy, fNIRS), magnetoencephalography, and other technologies have different sensing mechanisms; EEG impedance and positioning metrics are not directly generalized to them in this round.

| Term | Operational definition used in this node |
| --- | --- |
| Repeated donning (repeated donning) | Reinstalling the same device after removal; interval, operator, and environment must be stated |
| Placement consistency | Variation in actual position and orientation of corresponding electrodes in a unified head coordinate system |
| Contact quality (contact quality) | Electrical and mechanical state of the electrode–scalp interface and its effect on measurement |
| Reference (reference) | Reference configuration on which potential-difference measurement is based, affecting channel recordings and subsequent processing |
| Montage (montage) | Electrode positions, naming, reference, and channel composition; context of use must be specified |
| Within-session repeatability (within-session repeatability) | Consistency of repeated measurements under the same installation and specified conditions |
| Cross-session repeatability (cross-session repeatability) | Consistency across different measurement sessions, including reinstallation and state changes |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] (reproducibility) | Consistency of results when operator, institution, or equipment conditions are explicitly changed |
| Calibration (calibration) | Adjusting individual- or session-specific signal-processing and decoding parameters according to specified tasks and data |
| Channel availability (channel availability) | Proportion or duration of channels usable under predefined quality rules |

Based on Atcherson et al., 2007, Brain Topogr; Seeck et al., 2017, Clin Neurophysiol; Ng et al., 2022, Sensors; Ma et al., 2022, Sci Data; Pernet et al., 2019, Sci Data. These definitions are analytical conventions of this node, not verbatim text from a unified measurement standard.

One must distinguish positional repeatability, measurement repeatability, neural-feature repeatability, repeatability of a fixed model's decoding, and functional performance after recalibration. These levels are not necessarily equivalent.

## Established Understanding and Main Explanations

### 1. Identical Electrode Names Do Not Guarantee Identical Sampling Locations

The International Federation of Clinical Neurophysiology (International Federation of Clinical Neurophysiology, IFCN) standard electrode array defines positions and names through proportional measurements between anatomical landmarks of the head. Individual head localization relationships can be established using the nasion, inion, and preauricular landmarks; specific procedures should follow the corresponding array and device instructions (Seeck et al., 2017, Clin Neurophysiol).

For electrode caps, confirming only front–back orientation or using the same cap size can still leave rotation, translation, local stretching, or shape mismatch. For adjustable headbands or low-channel devices, one should also check whether each sensing point truly covers the target region.

A conceptual EEG measurement model can be written as:

$$
\mathbf{x}(t)=\mathbf{R}\mathbf{L}(\mathbf{p})\mathbf{s}(t)+\boldsymbol{\eta}(t)
$$

where $\mathbf{p}$ is the actual electrode position and related geometric conditions, $\mathbf{L}$ is the corresponding head signal transfer relation, $\mathbf{R}$ is the reference and channel transformation, $\mathbf{s}$ is the latent neural source, and $\boldsymbol{\eta}$ is noise and unmodeled components. This expression is a simplified measurement explanation for this node, not a positioning-error prediction model fitted to actual device measurements.

When position, reference, or contact conditions change, different channel signals can be obtained even from the same neural source. For decoders using covariance, spatial filtering, or fixed spatial convolution, such changes can make learned spatial features no longer match.

### 2. Electrode–Scalp Contact Quality and Impedance Should Be Evaluated Jointly

| Influencing factor | Possible change | Review focus |
| --- | --- | --- |
| Hair and contact area | Local insufficient contact, changes in impedance and noise | Per-channel contact and actual signal |
| Gel and skin state | Changed conduction environment, drying or sweat-related changes | Time course and contact stability |
| Dry-electrode pressure and fixation | Contact stability, comfort, and motion sensitivity | Do not trade excessive pressure for low impedance |
| Channel impedance imbalance | Possible reduction in common-mode interference rejection | Combined with amplifier input characteristics and noise |
| Reference and ground electrodes | Common changes across multiple channels | Reference quality and configuration consistency |
| Gel bridging between adjacent electrodes | May reduce independent spatial information | Do not use low impedance alone to prove signal reliability |

Based on Ng et al., 2022, Sensors; Peltola et al., 2023, Clin Neurophysiol. The table summarizes electrical and measurement mechanisms and does not imply that every effect has been quantified in every device.

Low impedance generally helps stabilize measurement, but not all devices must use the same value. High-input-impedance amplifiers, dry electrodes, and active electrodes have different electrical designs, requiring verification of the relationship among impedance, noise, and function for the actual device. Excessive skin cleaning, uncomfortable pressure, or violation of product wearing requirements should not be adopted solely to reach a certain impedance figure.

### 3. Consistent Acquisition Configuration and Event Timing Are Equally Important

Even when electrode positions and contact states are similar, if sampling rate, gain, filtering, reference, channel order, or task event timing changes, signals may no longer be directly comparable.

| Configuration | Information to be preserved |
| --- | --- |
| Electrodes and channels | Electrode positions, numbering, bad channels, channels actually used, and mapping |
| Acquisition system | Device model, hardware and software versions, sampling rate, and reference configuration |
| Signal processing | Filtering, re-referencing, artifact handling, and interpolation rules |
| Event timing | Actual stimulus or cue presentation time, recording timestamps, and synchronization error |
| Environment and task | Posture, screen conditions, task instructions, available assistance, and environmental interference |

The EEG extension of the Brain Imaging Data Structure (EEG Brain Imaging Data Structure, EEG-BIDS) distinguishes physical electrodes from recorded channels and records information such as channels and coordinate systems through structured metadata (Pernet et al., 2019, Sci Data). This data specification can serve as a traceability basis, but using its file format does not automatically guarantee repeatability of hardware installation or physiological measurement.

### 4. Different Paradigms Require Validation of Different Kinds of Repeatability

| BCI paradigm | Features to be examined | Interaction of donning with other factors |
| --- | --- | --- |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] ([[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]], MI) | Sensorimotor rhythm and spatial covariance | Electrode position, imagery strategy, fatigue, and practice |
| [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Event-Related Potential\|Event-Related Potential]] ([[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Event-Related Potential\|Event-Related Potential]], ERP) | Time-locked waveform, amplitude, latency | Reference, event synchronization, attention, and stimulus conditions |
| Steady-State Visual Evoked Potential (Steady-State Visual Evoked Potential, SSVEP) | Target frequency and harmonic components, phase, and SNR | Occipital contact, visual stimulation, and fixation conditions |

The table is a paradigm-measurement synthesis based on Seeck et al., 2017, Clin Neurophysiol; Ma et al., 2022, Sci Data; He & Wu, 2020, IEEE TBME. Direct cross-day quantitative evidence in this round comes mainly from MI; unverified unified positioning or recalibration thresholds are not established for ERP or SSVEP.

Changes in neural state itself also need separate control. Task familiarity, attention, fatigue, medication, and disease course can co-occur with repeated donning, so a cross-day classification drop alone cannot establish that electrode movement caused the entire error.

## Key Studies and Evidence

### 1. Standardized Placement: The IFCN Electrode Array

Seeck et al. (2017) published recommendations for the IFCN standard EEG electrode array, defining electrode positions by 10% and 20% distance proportions between anatomical landmarks and proposing a 25-electrode basic array including inferior temporal electrodes for routine clinical EEG.

(Seeck et al., 2017, Clin Neurophysiol)

This source supports the importance of unified positional naming and proportional placement. The 25-electrode recommendation is proposed for routine clinical EEG and cannot be written directly as a minimum channel requirement for all BCIs. The selected regions and channel configurations should be verified separately for specific decoding tasks. Publisher and PubMed abstracts were checked; not all array diagrams were reviewed.

### 2. Actual Placement Deviation of Repeatedly Donned Electrode Caps

Atcherson et al. (2007) performed three-dimensional coordinate digitization three times in 10 young adults wearing a custom multi-channel electrode cap without scalp-distance measurement, analyzing variation of 15 selected electrodes in the preauricular–nasion (Preauricular–Nasion, PAN) coordinate system.

| Item | Result reported in original abstract |
| --- | --- |
| Participants | 10 |
| Independent donning measurements | 3 per person |
| Analyzed electrodes | 15 |
| Range of position standard deviations | 3.0–12.7 mm |
| Range of angular coordinate variation | 2.0–10.4° |

(Atcherson et al., 2007, Brain Topogr)

This result directly shows that millimeter- to centimeter-scale positional variation can remain even when the same type of cap is donned, supporting the need to verify actual placement in longitudinal studies. Here 3.0–12.7 mm is the range of position standard deviations across different selected electrodes, not the mean displacement, maximum error, or BCI tolerance for all electrodes. The study did not directly compare the effect of this deviation on specific BCI decoding, nor can it be used to judge all modern electrode caps unsuitable.

PubMed-indexed abstract and DOI were checked; direct page access encountered an access verification, and all coordinates and original measurements were not re-reviewed.

### 3. Multi-Center Comparison of Dry and Wet Electrodes

Ng et al. (2022) enrolled 115 volunteers across multiple centers and operators in six countries, comparing a dry multipin electrode cap with a gel electrode cap. Electrode–skin impedance, resting EEG, and evoked activity were measured.

| Item | Abstract report |
| --- | --- |
| Mean channel reliability of dry cap | 81% |
| Mean impedance of dry electrodes | Higher than gel electrodes |
| Preparation time | 62% less for dry cap than gel cap |
| Measured EEG signal features | No statistically significant difference detected between dry and gel electrodes |

(Ng et al., 2022, Sensors)

The authors considered operator skill and experience important factors affecting channel reliability and signal quality. The study provides multi-center, multi-operator direct engineering evidence and also shows that preparation speed and channel reliability need to be reported together. The 81% is mean channel reliability under this study's definition, not a user success rate; failure to detect a difference is not equivalent to passing an equivalence test.

In this round, the formal PubMed bibliography, abstract, and public full-text abstract were checked. Impedance distributions, task samples, and all figures were not re-reviewed center by center, so these results cannot be assumed replicable for any dry electrode or self-donning condition.

### 4. Clinical EEG Impedance Recommendations and Their Boundaries of Applicability

In the IFCN and International League Against Epilepsy (International League Against Epilepsy, ILAE) minimum recording standards for routine and sleep EEG by Peltola et al. (2023), Table 3 of the main text recommends electrode impedance below 5 kΩ and considers below 10 kΩ acceptable. Section 3.2.1 notes that routine clinical EEG may use electrode caps meeting impedance requirements and expresses reservations about motion and sweat artifacts with dry electrodes.

(Peltola et al., 2023, Clin Neurophysiol)

This does not conflict with the multi-center results of Ng et al. The diagnostic needs of clinical epilepsy-related EEG differ from the task-decoding goals of BCI, and the guideline's overall evidence base includes low-quality evidence and expert consensus. Neither 5 kΩ nor 10 kΩ can be written as a uniform pass threshold for all dry-electrode BCIs, nor can the multi-center experimental results negate specific requirements for clinical diagnostic EEG.

In this round, publisher HTML Table 3 and §3.2.1 were checked, along with the PubMed bibliography. Not all guideline recommendations and device electrical specifications were reviewed item by item.

### 5. Cross-Day Decoding for the Same User: Combined Result of Donning and Physiological Change

Ma et al. (2022) released a two-class motor imagery dataset with 25 participants and 5 sessions on different days each. Adjacent sessions were about 2–3 days apart, with 100 planned left/right-hand motor imagery trials per session, totaling 12,500 planned trials.

| Evaluation condition | Mean classification accuracy reported in the original text |
| --- | ---: |
| Within-session classification (WS) | Up to 68.8% |
| Cross-session classification (CS) | 53.7% |
| Cross-session adaptation (CSA) | 78.9% |

(Ma et al., 2022, Sci Data)

The authors reported WS and CSA significantly above chance, while CS showed no significant difference from chance. These are multi-day same-user data, not cross-patient transfer. CSA adapts using target-session data and therefore cannot be called a fully calibration-free result; the three sets come from different modeling conditions listed in the original study and cannot be interpreted directly as a 15.1-percentage-point drop caused solely by electrode movement or as adaptation eliminating all installation error.

In this round, the publisher abstract and relevant Background & Summary text were checked; all model subgroups, target calibration sample sizes, and supplementary tables were not re-reviewed, and the above values are not adopted as performance acceptance thresholds for other devices.

### 6. Algorithmic Compensation for Electrode-Position-Related Variation

Xiong et al. (2025) proposed an Adaptive Channel Mixing Layer (Adaptive Channel Mixing Layer, ACML) that adjusts input signals according to channel correlation structure, aiming to improve robustness to electrode misalignment and signal noise. The study used BCI Competition IV 2a and the High Gamma dataset and compared five network architectures. The abstract reported a maximum accuracy improvement of 1.4% and a maximum Kappa improvement of 0.018.

(Xiong et al., 2025, Sci Rep)

The study involved different channel counts and motor-imagery and actual-movement-related data; the improvement cannot be read as an accuracy gain that every participant would obtain when donning a cap independently each day. Its performance evidence and direct measurement of actual spatial placement are at different levels. Because this round did not check all misalignment simulations, actual position measurements, and independent-donning experiments, one cannot claim that ACML can already replace physical placement checks.

The formal abstract and excerpts from publisher methods and discussion were checked.

### 7. Data Traceability: EEG-BIDS

Pernet et al. (2019) proposed the EEG-BIDS data structure, recording electrodes and channels separately: electrodes are physical contact points, while channels are potential-difference data obtained through the recording chain. The specification uses channels.tsv for channel information and can store coordinates and coordinate-system information through electrodes.tsv and coordsystem.json.

(Pernet et al., 2019, Sci Data)

This approach helps clarify channel mapping and recording conditions such as reference and position. It neither specifies a redonning positional tolerance for this node nor guarantees interoperability of models across devices. Practical application should check the BIDS version and field requirements in use. In this round, the original 2019 paper's text on electrodes, channels, and coordinates was checked; not all clauses of the latest specification were reviewed.

### 8. How to Establish a Repeatable Donning and Validation Workflow?

The following is an engineering review synthesis based on the above materials, not a uniformly validated operating procedure. Specific devices should follow manufacturer instructions and ethical or clinical use requirements.

| Stage | Evidence recommended for retention |
| --- | --- |
| Initial individual fitting | Cap size, head landmarks, main sensor positions, reference configuration, and recording environment |
| Reinstallation | Orientation, placement landmarks, actual contact, operator, and preparation time |
| Acquisition quality confirmation | Per-channel impedance or device-appropriate contact metrics, resting noise, bad channels, and artifacts |
| Task check | Prescribed evoked or motor task, stimulus synchronization, features, and actual control |
| Model use | Version, whether frozen, whether re-referencing or calibration was performed, and target data volume |
| Result recording | Installation failures, repeated adjustments, missing channels, actual success rate, and usage burden |
| Long-term management | Cap aging, contact-part wear, cleaning, replacement, service, and training changes |

Basis: Seeck et al., 2017, Clin Neurophysiol; Atcherson et al., 2007, Brain Topogr; Ng et al., 2022, Sensors; Ma et al., 2022, Sci Data; Pernet et al., 2019, Sci Data.

To separate donning error from natural state variation as far as possible, studies can arrange repeated measurements within the same session without removing the device, same-day removal and redonning, cross-day redonning, and comparisons across operators. The specific order should account for fatigue and learning and retain actual position or contact state where possible. Comparing only classification accuracy on two different days is insufficient to independently estimate the error caused by redonning.

### 9. How to Quantify Repeatability Rather Than Reporting Only Means?

| Level | Evaluation measures that can be used | Conditions to be stated |
| --- | --- | --- |
| Placement | Distance between corresponding points, displacement direction, rotation, and distribution | Coordinate system, registration, and measurement error |
| Contact | Proportion of usable channels, impedance distribution, and contact-failure counts | Quality criteria and device configuration |
| Signal | Noise, spectrum, task response, and signal loss | Same processing and task conditions |
| Consistency | Appropriate Intraclass Correlation Coefficient (Intraclass Correlation Coefficient, ICC), difference distribution, or repeated-measurement error | Model type, absolute vs. relative agreement, and independent units |
| Decoding | Frozen-model performance, post-adaptation performance, and calibration burden | Train–test split and target-data usage |
| Use value | Donning success rate, repeated adjustment time, misoperations, and dropout | Patient ability, caregiving, and setting |

For example, for two three-dimensional measurements $\mathbf{p}_{j,1}$ and $\mathbf{p}_{j,2}$ of the same electrode, one can compute:

$$
d_j=\lVert \mathbf{p}_{j,2}-\mathbf{p}_{j,1}\rVert_2
$$

This is a geometric distance definition in the same coordinate system, not a universal acceptance standard. If the two coordinate sets are not properly registered, the distance also mixes in head posture and coordinate-transformation error. A high correlation coefficient can coexist with a fixed bias and therefore cannot alone represent absolute agreement.

Results of the initial installation and results after adjustment should be reported separately; otherwise reporting only sessions that finally passed quality checks may underestimate real preparation burden. Statistics should be based on the structure of subjects and sessions, not on substituting a large number of trials for independent users.

## Current Relatively Well-Supported Answer

1. **First ensure traceable physical placement.** The same electrode name and cap size do not guarantee the same position; individual dimensions, head references, and necessary actual position checks are required.
2. **Contact, reference, and acquisition configuration jointly determine signal comparability.** Impedance is not the only metric; dry and gel electrodes should be evaluated under specific systems and task conditions.
3. **Distinguish changes at different time scales.** Same-day redonning, cross-day state, and operator changes should be tested separately, avoiding attribution of all cross-day decline to donning.
4. **Algorithmic adaptation can improve some cross-session performance but cannot replace physical quality control.** Report both frozen-model and adapted-model performance, along with target data and recalibration burden.
5. **Ultimately evaluate the device by real-use signal and functional consistency.** This includes failed installations, misoperations, required assistance, and preparation time, not just mean accuracy in successful sessions.

Based on Atcherson et al., 2007, Brain Topogr; Ng et al., 2022, Sensors; Peltola et al., 2023, Clin Neurophysiol; Ma et al., 2022, Sci Data; Xiong et al., 2025, Sci Rep.

## Evidence Quality and Inference Boundaries

- Atcherson is a placement study of a specific electrode cap in 10 young adults and cannot be directly extrapolated to all models or patients.
- The Ng multi-center study provides cross-site and cross-operator evidence, but failure to detect a difference is not an equivalence proof, nor does it represent long-term independent home donning.
- Placement and impedance recommendations in clinical EEG guidelines apply to their diagnostic purpose and cannot be treated directly as standards for all BCI hardware.
- Ma's data include installation, state, and time variation together and cannot identify the causal contribution of electrode movement alone.
- Xiong's algorithmic performance evidence was not independently reproduced in this round; sufficient real-home redonning controlled evidence was not verified.
- The formulas and review tables are node syntheses; universal position, impedance, ICC, or decoding acceptance boundaries have not been validated.
- Verification date: 2026-12-08; targeted search rather than systematic review. This round insufficiently covers dedicated validation of fNIRS, hybrid BCIs, children, and independent donning by people with severe motor impairments.

## Unresolved Questions

- How can actual placement and contact changes after redonning be quantified across different head shapes, hair volumes, and activity conditions?
- Which low-burden placement-verification method can reliably predict actual BCI task performance?
- How can the contributions of redonning, neural state, and learning to cross-session decoding change be separated?
- How do fixed and adaptive models compare in long-term performance, failure rate, and calibration burden?
- Under conditions of independent patient donning versus caregiver donning, can device-specific repeatability standards tied to actual function be established?

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Atcherson et al., 2007, Brain Topogr) | Atcherson SR, Gould HJ, Pousson MA, Prout TM. Variability of electrode positions using electrode caps | Brain Topography 20(2), 105–111 | https://doi.org/10.1007/s10548-007-0036-z | Human positioning study | PubMed-indexed abstract; 10 people, 3 measurements, and position variation |
| (Seeck et al., 2017, Clin Neurophysiol) | Seeck M, Koessler L, Bast T, et al. The standardized EEG electrode array of the IFCN | Clinical Neurophysiology 128(10), 2070–2077 | https://doi.org/10.1016/j.clinph.2017.06.254 | Professional positioning guideline | Publisher and PubMed abstract; proportional placement and clinical array |
| (Ng et al., 2022, Sensors) | Ng CR, Fiedler P, Kuhlmann L, et al. Multi-Center Evaluation of Gel-Based and Dry Multipin EEG Caps | Sensors 22(20), 8079 | https://doi.org/10.3390/s22208079 | Multi-center human engineering study | Formal PubMed abstract and PMC abstract; 115 people, channel reliability, and preparation time |
| (Peltola et al., 2023, Clin Neurophysiol) | Peltola ME, Leitinger M, Halford JJ, et al. Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy | Clinical Neurophysiology 147, 108–120 | https://doi.org/10.1016/j.clinph.2023.01.002 | Clinical recording guideline | Publisher HTML Table 3 and §3.2.1; clinical diagnostic scope |
| (Ma et al., 2022, Sci Data) | Ma J, Yang B, Qiu W, Li Y, Gao S, Xia X. A large EEG dataset for studying cross-session variability in motor imagery brain-computer interface | Scientific Data 9, 531 | https://doi.org/10.1038/s41597-022-01647-1 | Longitudinal public dataset and benchmark experiment | Publisher abstract, Background & Summary; 25 people, 5 sessions |
| (Xiong et al., 2025, Sci Rep) | Xiong W, Ma L, Li H. Adaptive EEG preprocessing to mitigate electrode shift variability for robust motor imagery classification | Scientific Reports 15, 40808 | https://doi.org/10.1038/s41598-025-24466-x | Algorithm and dataset validation | Publisher abstract and methods/discussion excerpts; channel mixing and robustness |
| (Pernet et al., 2019, Sci Data) | Pernet CR, et al. EEG-BIDS, an extension to the brain imaging data structure for electroencephalography | Scientific Data, 2019 | https://doi.org/10.1038/s41597-019-0104-8 | Data organization specification paper | Publisher main text; electrode, channel, and coordinate recording |
| (He & Wu, 2020, IEEE TBME) | He H, Wu D. Transfer Learning for Brain-Computer Interfaces: A Euclidean Space Data Alignment Approach | IEEE Transactions on Biomedical Engineering 67(2), 399–410 | https://doi.org/10.1109/TBME.2019.2913914 | Algorithm study | PubMed abstract; data-alignment evidence for MI and ERP |
