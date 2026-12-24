---
publish: true
type: method
title: "Stereoelectroencephalography Recording (SEEG)"
description: "A hypothesis-driven, three-dimensional sparse intracranial electrophysiological sampling method based on stereotactic deep multi-contact electrodes, used for epilepsy network assessment and brain–computer interface research."
aliases:
- Stereoelectroencephalography
- Stereo-electroencephalography
- SEEG
- sEEG
- Stereotactic Electroencephalography
review_status: needs_review
agent: GPT-6.2
---

# Stereoelectroencephalography Recording (SEEG)

> **In one sentence:** Stereoelectroencephalography obtains intracranial field potentials from cortex, sulci, and deep structures through deep multi-contact electrodes placed according to clinical hypotheses; it can be used for epilepsy network assessment and also provides observations for distributed neural representation and invasive BCI research (Alomar et al., 2016, Neurosurg Clin N Am; Mercier et al., 2022, Neuroimage).

## Quick Understanding

Stereoelectroencephalography (SEEG) refers both to an intracranial electrophysiological recording technique and to a clinical assessment method grounded in hypotheses about epileptic seizure networks. Its distinguishing feature is not continuous imaging but the selective placement of multiple deep electrodes in three-dimensional brain space, with multiple contacts along each electrode sampling potential changes.

SEEG and electrocorticography (ECoG) both belong to intracranial electroencephalography (iEEG), but the spatial geometry of electrode sampling differs. SEEG can cover sulci and deep target regions; ECoG mainly samples the cortical surface. The spatial specificity of a local recording and whole-brain coverage are two different properties, and neither the number of contacts nor the size of a single electrode can substitute for spatial resolving capability (Mercier et al., 2022, Neuroimage).

## Method Objectives and Applicable Conditions

### The Boundary Between Clinical and Research Methods

Clinical SEEG is used in appropriate cases such as drug-refractory focal epilepsy, together with seizure semiology, imaging, and other examinations, to perform spatiotemporal testing of the presumed onset and propagation network (Alomar et al., 2016, Neurosurg Clin N Am). The clinical diagnostic and therapeutic purpose here differs from that of an assistive-control BCI.

This node focuses on SEEG electrophysiological recording, signal processing, and BCI utilization. It does not provide surgical implantation protocols, and it does not directly treat electrodes implanted specifically for epilepsy diagnosis and treatment as long-term BCI devices.

| Item | Content |
| --- | --- |
| Input | Clinically determined sampling regions, contacts, recording configuration, imaging, and time-synchronization information |
| Actual observation | Potential difference of a contact relative to a reference |
| Derived data | Re-referenced signals, event-related potentials, band power, time–frequency features |
| Anatomical information | Individual contact coordinates, gray/white matter classification, and region labels |
| Clinical goal | Analyze the epilepsy network by combining multi-source data |
| BCI goal | Estimate task state, movement, or other decodable neural representations and provide feedback |

Research use of existing clinical implantation data requires the corresponding ethical approval and informed consent. Pathological activity, medication, clinical monitoring duration, implantation coverage, and patient state are all conditions of the study design.

## Basic Principles

### 1. Electrodes, Contacts, Channels, and Spatial Sampling

A single deep electrode may have multiple metal contacts distributed along its axis. Electrode axis, contact, and recording channel are not synonyms: a channel is a potential-difference recording formed by a contact and a reference, and it can also be obtained offline by linear combination of multiple raw channels.

The review by Mercier et al. describes typical clinical contact dimensions of about 2–2.4 mm (specific models differ), and typical iEEG sampling rates of about 1 kHz; these are methodological background rather than mandatory hardware specifications (Mercier et al., 2022, Neuroimage, §1.3). Contact diameter, length, axial spacing, and total number must be verified against the specific model and measured data. Spatial sampling involves at least four independent concepts:

- Contact area and shape: affects the spatial averaging of interfacial potentials.
- Contact spacing: affects the density of adjacent samples.
- Spatial specificity: whether two nearby active sources can yield distinguishable signals.
- Spatial coverage: the range of brain regions actually involved in the implantation.

Sampling in different patients is determined by clinical hypotheses. Regions that were not covered must not be treated as having zero activity, and contacts scattered across multiple brain regions must not be connected into a whole-brain image with uniformly spaced spatial resolution.

### 2. Signal Sources and Physical Observation

The field potentials of clinical macroelectrode SEEG are mainly related to the extracellular electric field produced by transmembrane currents of neuronal populations; activity near the contact, volume conduction from distant sources, and activity at the reference end all affect the final signal. What is measured directly is an extracellular potential difference, not a single-neuron membrane voltage, a single action-potential train, or the independent current of a voxel (Mercier et al., 2022, Neuroimage).

A simplified model for illustrating the observation relationship:

$$
v_i(t)=\phi(\mathbf r_i,t)-\phi_{\mathrm{ref}}(t)+n_i(t).
$$

$\mathbf r_i$ is the contact position; $\phi$ is the potential under the same baseline (V or μV); $n_i$ is device noise and unmodeled error. Real contacts have finite area, so the point position in the formula is a simplification.

In a homogeneous, infinite, isotropic conductor, the ideal potential of a point current dipole $\mathbf p$ depends on orientation and distance:

$$
\phi(\mathbf r)=\frac{1}{4\pi\sigma}
\frac{\mathbf p\cdot(\mathbf r-\mathbf r_0)}
{\|\mathbf r-\mathbf r_0\|^3}.
$$

$\sigma$ is conductivity (S/m), $\mathbf p$ is the dipole moment (A·m), $\mathbf r-\mathbf r_0$ is the observation point relative to the source position (m), and the result is in V. This formula illustrates the ideal distance falloff of a dipole source; it is not a calibration formula for actual SEEG contacts. Real brain tissue has boundaries, orientation dependence, and multiple sources, so a fixed detection radius cannot be derived from this formula. Empirical results on electrode sensitivity as a function of frequency band, tissue, and referencing scheme are given in (McCarty et al., 2022, eNeuro).

### 3. Re-referencing and Spatial Filtering

The raw reference must be preserved. Let the raw channels be $v_i=\phi_i-\phi_{\mathrm{ref}}$ (ignoring noise); common offline transformations are:

$$
v_i^{CAR}=v_i-\frac{1}{N}\sum_{k=1}^{N}v_k,
$$

$$
v_i^{BP}=v_i-v_{i+1}=\phi_i-\phi_{i+1},
$$

$$
v_i^{LAP}=v_i-\frac{v_{i-1}+v_{i+1}}{2}.
$$

$N$ is the number of valid channels included in the average; BP is the adjacent bipolar; LAP is a simplified local Laplacian under the condition of equally spaced axial neighbors (not divided by the squared spacing, so it remains a potential quantity rather than the physical unit of a spatial second derivative). The re-referencing matrix is written $\mathbf v'=A\mathbf v$, and its effect on the covariance is $C'=ACA^\mathsf T$. This shows that the referencing operation also changes correlation and connectivity measures, not merely removes noise.

| Scheme | Purpose | Main limitation |
| --- | --- | --- |
| Common reference | Preserves the expression of each contact relative to the same reference | The reference's own activity enters all channels |
| Common average reference (CAR) | Suppresses the global common component | Clinical implantation is uneven, so the average is not an electrically neutral point; bad channels contaminate the reference |
| Adjacent bipolar (BP) | Reduces far-field components shared by adjacent contacts | When the two ends span brain regions, regional information is mixed, and it cannot simply be attributed to a single end |
| Local Laplacian (LAP) | Emphasizes local change relative to neighboring contacts | Depends on neighbor geometry; axial ends and abnormal neighbors limit implementation |
| White-matter / electrode-axis reference | Uses specific tissue or intra-axial contacts to estimate the common component | White matter is not electrically silent; the reference may contain physiological signal |

The practical merits of a referencing scheme depend on the task, frequency band, and anatomical conditions (Mercier et al., 2022, Neuroimage; Liu et al., 2021, Front Neurosci). Amplitude, polarity, and spatial meaning under different montages must not be directly conflated. Adjacent bipolar channels share contacts and may introduce algebraic correlation, which must be considered in connectivity analysis.

### 4. Spectral and Task Features

SEEG can analyze slow potentials, event-related potentials (ERP), narrowband rhythms, and broadband high-frequency activity. Broadband high-frequency power is often used as a correlate of local population activity, but it is not equivalent to single-neuron firing rate and should not be conflated with gamma rhythms that have a distinct oscillatory peak.

If band power is estimated from the power spectral density (PSD):

$$
P_{i,B}(t)=\int_{f_1}^{f_2}S_{ii}(f,t)\,df.
$$

If $S_{ii}$ is in μV$^2$/Hz, the band integral is in μV$^2$. A commonly used relative-to-baseline feature can be written as:

$$
b_{i,B}(t)=10\log_{10}\frac{P_{i,B}(t)}{P_{i,B,0}}.
$$

$b$ is in dB, and the baseline definition must be preserved. Log power and training-set standardization may also be used. This gives a general feature expression; it does not claim that all SEEG BCIs use the same spectral estimator.

The motor-control study by Jensen et al. used broadband power changes to select movement-related contacts and control channels; Figure 1 of their author manuscript used 65–115 Hz for approximate broadband power screening, while the individual case in Figure 4 shows control signals at 90–130 Hz. The two frequency bands correspond to different analyses and must not be merged into a single fixed band for the whole study (Jensen et al., 2025, J Neural Eng).

## Implementation Workflow and Key Parameters

### Acquisition, Coordinates, and Synchronization

1. The clinical team determines the monitoring goals and coverage hypotheses; research tasks must not replace clinical decisions.
2. Build a mapping table of electrode axes, contact indices, raw channel names, and reference relationships.
3. Perform spatial registration using post-implantation CT and preoperative individual MRI to confirm contact centers and anatomical tissue. Coordinate systems, units, transformations, and manual-edit records must be preserved; when labels are inconsistent or white/gray matter boundaries are uncertain, keep the original coordinates and the associated uncertainty.
4. Preserve raw potential recordings, device range, gain, sampling rate, online filtering, reference, and ground configuration.
5. Synchronize event, behavioral, or movement recordings; continuous signals should use a unified clock or a verifiable time conversion.

Based on (Mercier et al., 2022, Neuroimage, §§1.3, 2.1). For spatial registration techniques, see also the existing "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Electrode Localization and Image Registration|Electrode Localization and Image Registration]]" node.

### Preprocessing and Decoding

| Stage | Operation | Configuration to preserve |
| --- | --- | --- |
| Channel review | Check for broken leads, saturation, line noise, contact tissue, pathological interference | Exclusion reasons, channel list, time segments |
| Re-referencing | Choose the reference according to local/distributed tasks | Raw reference, reference set, matrix, processing order |
| Time/frequency analysis | Anti-aliasing, filtering, ERP, spectral analysis | Sampling rate, filters, boundary handling, windows and bands |
| Feature extraction | Power, change measures, temporal patterns, or task statistics | Units, baseline, training-set normalization |
| Decoder training | Channel screening, feature selection, model fitting | Train/validation/test split, model and random seed |
| Online feedback | Causal preprocessing, real-time estimation, and control | Update period, control mapping, feedback delay and timeout rules |

The specific sampling rate depends on the target frequency band and the device's anti-aliasing conditions. For example, the gesture study by Liu et al. used clinical recordings at 1000 Hz or 2000 Hz; these values must not be treated as the standard for all SEEG (Liu et al., 2021, Front Neurosci, Table 1).

Handling of pathological activity should distinguish tasks: clinical epilepsy research retains and identifies the relevant activity, whereas cognitive and BCI research must exclude or analyze the influence of pathological activity according to pre-specified principles, avoiding the selection of clean data on the basis of test performance (Mercier et al., 2022, Neuroimage, §3).

## Performance Evaluation and Quality Control

### 1. Quantitative Evidence on Signal and Spatial Specificity

McCarty et al. analyzed 71 patients and 8752 intracranial recording locations (including subdural, conventional SEEG, and high-density SEEG), using the full width at half maximum (FWHM) of the signal-correlation decay curve as a function of contact spacing to describe the spatial extent of the recording.

| Recording condition | Frequency component | FWHM |
| --- | --- | ---: |
| Gray-matter SEEG | Broadband high gamma | 7.14 ± 1.7 mm |
| White-matter SEEG | Broadband high gamma | 11.3 ± 3.2 mm |
| Subdural electrodes | Broadband high gamma | 6.6 ± 2.5 mm |

Source: (McCarty et al., 2022, eNeuro, Abstract, Results). The numerical difference between gray and white matter shows that tissue location affects the observation range; the study also found that bipolar re-referencing can reduce the estimated FWHM. The FWHM here is a correlation-distance decay metric, not the spherical radius of a single contact, not an imaging coordinate error, and not an absolute resolution limit for neighboring neural sources; the 8752 locations are also not 8752 independent patients.

### 2. Quality Control and Independent Validation

It is advisable to check contact coordinates, tissue labels, channel names, and usable time segments one by one. Spatial error of recording and spatial specificity of the signal must be evaluated separately; contacts with coordinate uncertainty should not be forced into fine anatomical labels.

BCI evaluation should include independent trial/session testing, class distributions, calibration cost, online success rate, timeouts, actual control latency, and participant-level results. If overlapping feature windows are used, training and testing must not share the same raw trial segment; using the test set to select a referencing scheme or electrodes causes information leakage. Cross-patient analyses must explicitly handle different coverage and contact mappings rather than treating missing brain regions as zero response.

### 3. Invasiveness and Clinical Risk

Mullin et al. conducted a meta-analysis of the publicly available studies at the time and reported the following pooled estimates:

| Outcome | Pooled estimate | 95% CI |
| --- | ---: | --- |
| Overall surgical complications related to implantation and monitoring | 1.3% | 0.9%–1.7% |
| Hemorrhagic complications | 1.0% | 0.6%–1.4% |
| Infectious complications | 0.8% | 0.3%–1.2% |

(Mullin et al., 2016, Epilepsia). These entries are pooled statistics for different outcomes; they cannot be summed into an overall probability and are not individual preoperative risk predictions. This evidence comes from short-term clinical implantation in epilepsy and cannot be extrapolated to the safety of dedicated BCI implantation or multi-year use. Recent stratified risks and comparisons across implantation techniques require the latest independent clinical data; this node makes no uniform risk commitment.

## Relationship to Brain–Computer Interfaces

### 1. Motor Control and Distributed Motor Representation

SEEG can record broadband power and rhythm changes in movement-related brain regions and allows activity from different contacts to be selected as a continuous control input. Vadera et al. demonstrated the feasibility of two-dimensional cursor control using hand- and foot-movement-related activity; Jensen et al. further investigated actual movement and kinesthetic motor-imagery control in a larger clinical cohort (Vadera et al., 2013, Neurosurg Focus; Jensen et al., 2025, J Neural Eng).

Actual movement and motor imagery differ in difficulty and in the available neural signals. Tasks that healthy individuals or epilepsy patients with preserved motor function can perform should not be taken directly as evidence that paralyzed patients can control them over the long term.

### 2. Event-Related Potentials and Spelling

Beyond motor-band features, SEEG event-related potentials can also be used for character selection. Huang et al. elicited P300 with a visual single-character oddball task and achieved online spelling using features from multiple contacts (Huang et al., 2021, IEEE TBME). The task depends on visual stimulation and attentional selection; it is not free linguistic intention or inner-speech decoding.

### 3. Referencing Schemes and Clinical Constraints

The BCI input is not necessarily a single contact closest to the motor cortex. Feature selection also depends on the reference, frequency band, target task, and feedback learning. Liu et al. found that the referencing scheme changes gesture-decoding results, indicating that no standard montage can be assumed to yield the best performance directly (Liu et al., 2021, Front Neurosci).

Clinical short-term implantation studies can test the feasibility of decoding and the learning process, but long-term implantation, stable encapsulation, wireless telemetry, and assistive-function benefit are separate engineering and clinical problems.

## Representative Studies and Reproduction Information

### 1. Early Two-Dimensional Cursor Control

(Vadera et al., 2013, Neurosurg Focus): two patients undergoing SEEG monitoring for refractory epilepsy participated; hand- and foot-movement-related power modulation was used to achieve two-dimensional continuous control. Verified against the PubMed abstract; the study sample is small, and the target hit rate, training time, and per-band parameters were not reported or have not been verified. It demonstrates that multiple control degrees of freedom can be constructed under specific clinical sampling conditions, not large-scale generalization.

### 2. Effect of Re-referencing on Gesture Decoding

(Liu et al., 2021, Front Neurosci): eight patients with refractory epilepsy, recorded at 1000 or 2000 Hz; CAR, gray/white matter reference, electrode-axis reference, bipolar, and Laplacian schemes were compared. Their feature analysis used 500 ms windows, 250 ms overlap, and autoregressive spectral estimation (order 40). The Laplacian-referenced decoding accuracy in the study was 85.2% ± 3.8% (mean ± standard error), with bipolar close behind. The point estimate for Laplacian must not be treated as a general significant advantage over all schemes.

Verified against the original Methods, Table 1, Results, and Fig. 4; the analysis code was not run. Reproduction requires checking trial-level splitting, channel screening, baseline, and classifier configuration, and overlapping windows must not be treated as independent samples.

### 3. SEEG P300 Online Spelling

(Huang et al., 2021, IEEE TBME): 13 epilepsy patients with SEEG implantation; in a single-character oddball paradigm, signal features from 5 contacts were fed into Bayesian linear discriminant analysis (BLDA), yielding a mean online character-spelling accuracy of 93.85%. The authors further reported single-contact and simulated online analyses; the latter must not be taken as real closed-loop evidence from a single channel.

Verified against the official paper abstract; per-trial stimulus duration, repetition count, information transfer rate, and train/test settings were not verified item by item. This accuracy is the character-selection result of that experiment and does not equal everyday free-communication speed or clinical efficacy.

### 4. Adult and Pediatric Motor BCI Cohort: Official Published Version

(Jensen et al., 2025, J Neural Eng): officially published on 30 December 2025. A screening task identified movement-related broadband power changes, and the selected control signal was then coupled to one-dimensional on-screen cursor movement; actual movement was compared with kinesthetic motor imagery.

**The statistical denominators must be reported separately:**

| Source location | Statement about actual movement | Statement about motor imagery |
| --- | --- | --- |
| Official PubMed abstract | 26 participants achieved control; 29/31 feedback conditions succeeded | 12 of the same 31 conditions achieved control |
| PMC author manuscript, Results §3.3 | 25/26 achieved successful control | 20 attempted, 4 with two conditions each; 12/20 achieved successful control |

The author manuscript §3.3 defines a successful run as at least 80% of trials reaching the correct target within 5 s; the official abstract uses a description of more than 80%. The condition denominators in the abstract and the participant denominators in the manuscript cannot be directly interchanged, nor can the numbers of successful actual-movement participants in the two places be pooled. The discrepancy in the original text is retained here and remains to be reconciled with the final publisher-typeset body text, Table 1, and the per-task inclusion rules.

The safe conclusion supported by the paper: real-movement control is feasible in a clinical cohort, and the learning and control performance of motor imagery shows clear individual differences. This evidence does not mean that all patients can reach the same accuracy, nor does it constitute evidence of long-term motor-assistance efficacy.

The paper's data-availability statement lists OSF <https://osf.io/kxqvw/> (planned to open after embargo) and a code entry point <https://github.com/michaeljensen42/Feasibility_stereo_EEG_BCI>. This round verified the links given in the paper; it does not claim that the files are fully public or reproducible in one step. The actual committed code version, data availability, and complete configuration remain to be verified.

## Applicable Limits and Failure Conditions

- **Coverage bias:** Sampling is driven by clinical hypotheses and is unsuitable for whole-brain region ranking without coverage correction.
- **Reference and far field:** A local recording does not imply a single local source; white-matter signals and common components affect anatomical interpretation (Mercier et al., 2022, Neuroimage; McCarty et al., 2022, eNeuro).
- **Patient state:** Seizure-related activity, medication, sleep, task engagement, and clinical workflow may affect signals and generalization.
- **Research bias:** Many trials from the same patient do not equal many independent individuals; channel selection and missing coverage must be included in validation.
- **Risk and translation:** Surgical risks exist; short-term monitoring cannot replace clinical trials of long-term implantation safety, signal stability, and the target population.

To be supplemented: the statistical discrepancy between Jensen's official full text and the author manuscript, clinical evidence for long-term BCI-dedicated deep recording systems, recent surgical-risk studies, and independent validation stratified by patient condition.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Electrode Localization and Image Registration|Electrode Localization and Image Registration]] (anatomical localization of contacts); [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/EEG Source Localization|EEG Source Localization]] (source estimation differs from direct SEEG potential sampling, and the latter is still not the ground truth of whole-brain sources); [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Magnetoencephalography Recording (MEG)|Magnetoencephalography Recording (MEG)]] (another electromagnetic observation). Knowledge-base archive paths have not yet been verified, so plain text is used for now.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Alomar et al., 2016, Neurosurg Clin N Am)|Alomar S, Jones J, Maldonado A, Gonzalez-Martinez J. The Stereo-[[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] Methodology|27:83–95|<https://doi.org/10.1016/j.nec.2015.08.003>|Clinical method review|PubMed abstract; three-dimensional epilepsy network methodology and boundaries |
| (Mercier et al., 2022, Neuroimage)|Mercier MR et al. Advances in human intracranial electroencephalography research, guidelines and good practices|2022:119438|<https://doi.org/10.1016/j.neuroimage.2022.119438>|Research method review and recommendations|Body text §§1.3, 2.1, 3 accessible; acquisition, spatial sampling, re-referencing, and pathological quality control |
| (McCarty et al., 2022, eNeuro)|McCarty MJ, Woolnough O, Mosher JC, Seymour J, Tandon N. The Listening Zone of Human Electrocorticographic Field Potential Recordings|9(2)|<https://doi.org/10.1523/ENEURO.0492-21.2022>|Original research|Abstract and accessible Results content; frequency, tissue, reference, and FWHM |
| (Mullin et al., 2016, Epilepsia)|Mullin JP et al. Is SEEG safe? A systematic review and meta-analysis of stereo-electroencephalography-related complications|57:386–401|<https://doi.org/10.1111/epi.13298>|Systematic review and meta-analysis|Abstract; pooled estimates of historical clinical complications, not long-term BCI risk |
| (Vadera et al., 2013, Neurosurg Focus)|Vadera S, Marathe AR, Gonzalez-Martinez J, Taylor DM. Stereoelectroencephalography for continuous two-dimensional cursor control in a brain-machine interface|34:E3|<https://doi.org/10.3171/2013.3.FOCUS1373>|Original research|PubMed abstract; continuous control in two clinical patients |
| (Liu et al., 2021, Front Neurosci)|Liu S et al. Investigating Data Cleaning Methods to Improve Performance of Brain–Computer Interfaces Based on Stereo-electroencephalography|15:725384|<https://doi.org/10.3389/fnins.2021.725384>|Original research|Methods, Table 1, Results, Fig. 4; 8 participants, re-referencing comparison, mean and standard error |
| (Huang et al., 2021, IEEE TBME)|Huang W et al. A P300-Based BCI System Using Stereoelectroencephalography and Its Application in a Brain Mechanistic Study|2021 Aug|<https://doi.org/10.1109/TBME.2020.3047812>|Online original research|Official abstract; 13 participants, 5 contacts, BLDA and online character accuracy |
| (Jensen et al., 2025, J Neural Eng)|Jensen MA et al. sEEG-based brain-computer interfacing in a large adult and pediatric cohort|22(6), 2025-12-30|<https://doi.org/10.1088/1741-2552/ae2955>|Online original research|Official abstract and PMC author manuscript Results §3.3, Fig. 1/4, Data availability; statistical discrepancy unresolved, manuscript <https://pmc.ncbi.nlm.nih.gov/articles/PMC13127260/> |
