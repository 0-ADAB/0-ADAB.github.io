---
publish: true
type: method
title: Neural Recording Reference and Grounding Strategies
description: Distinguishes the reference electrode, common-mode control, and protective ground of neural potential-difference recording, establishes models of hardware differential measurement and digital re-referencing, and evaluates them by recording type and decoding target.
aliases:
- Neural recording referencing and grounding
- Reference electrode and ground
- EEG/iEEG re-referencing
- Neuroelectrophysiological referencing and grounding
review_status: needs_review
agent: GPT-6.2
---

# Neural Recording Reference and Grounding Strategies

> **One-sentence introduction:** Neural recording referencing and grounding strategies respectively determine the measurement baseline for potential differences, the common-mode operating conditions of the recording front end, and the electrical safety boundary, and they improve the signal representation for a specific task through appropriate digital re-referencing (Mercier et al., 2022, Neuroimage; Yao et al., 2019, Brain Topogr; Metting van Rijn et al., 1990, Med Biol Eng Comput).

## Quick Understanding

Neural electrical recording does not measure the absolute voltage of some electrode; it measures the difference between two potentials. **The reference determines the other end of the measured difference, grounding/common-mode control helps the front end keep working properly, and protective grounding carries the electrical safety function.** In some devices these roles may share a circuit node, but they cannot be judged interchangeable on the basis of port names alone.

Offline re-referencing, by contrast, recombines data that have already been digitized. It can change the proportion of shared noise, local activity, and far-field activity in the channels, but it cannot repair saturation, clipping, aliasing, or unrecorded independent potential differences that have already occurred in the front end.

This node centers on the common principles of referencing, grounding, and spatial transformation in electrophysiological recording, and does not prescribe any single reference as the best way for all EEG, ECoG, SEEG, or microelectrode BCIs (Mercier et al., 2022, Neuroimage, §§1.3.2, 3.3).

## Method Objectives and Applicable Conditions

| Object | Input and function | Boundary |
| --- | --- | --- |
| Online reference (REF) | Forms a differential input together with the signal electrode | The reference itself may contain brain activity, EMG, and interference |
| Recording ground/bias terminal | Controls the common-mode potential between the subject and the isolated front end, or provides an input bias return | Function depends on device architecture and is not equivalent to protective ground |
| Active common-mode control | Senses the common mode and reduces the input common mode through controlled feedback | Requires design verification; it is not a general passive ground |
| Protective ground (PE) | Electrical equipment enclosure and safety protection system | Should not serve as a signal terminal that may be freely connected to the subject |
| Digital re-referencing | Linear or robust combination of existing potential-difference channels | Adds no independent observation and does not restore information lost in hardware |

Applies to scalp EEG, ECoG, SEEG, intracortical extracellular potentials, and other neuroelectrophysiological recordings. The focus here is method and data quality; no human connection, circuit modification, safety-standard bypass, or invasive reference-electrode implantation procedure is provided. Front ends, stimulators, computers, and peripherals involved in clinical or human research must use applicable safety designs and approved connection schemes; animal research device configurations also cannot be transferred directly to humans (ACNS, 2016, Guideline 1; AES/ILAE, 2017, Animal EEG Standards).

## Basic Principles

### 1. Differential Potential and Reference Contamination

Let $\phi_i(t)$ be the potential of electrode $i$ relative to some theoretical baseline and $\phi_r(t)$ be the reference electrode potential; ignoring noise,

$$
x_i(t)=\phi_i(t)-\phi_r(t).
$$

If all recording channels use the same reference, this is written as

$$
\mathbf x=\boldsymbol\phi-\mathbf 1\phi_r.
$$

An actual recording also includes interface potentials at the two input terminals, conducted noise, and amplifier noise. The reference terminal is not necessarily at zero potential or at a site free of brain activity. If the reference is modulated by the task, its component enters all channels that share that reference with the opposite sign.

Under the condition that the same reference, gain, and time base are compatible and undistorted,

$$
x_i-x_j=\phi_i-\phi_j.
$$

Thus a new bipolar difference can be computed from a common-reference recording; however, the absolute potential of each electrode relative to an unobservable theoretical zero cannot be uniquely recovered from differential recordings. The review by Yao et al. and the mathematical study by Hu et al. discuss the properties of EEG unipolar reference transformations and rank (Yao et al., 2019, Brain Topogr; Hu et al., 2019, Brain Topogr).

### 2. Differential Amplification and Common-Mode Rejection

For the two input terminal voltages $V_+,V_-$, define

$$
V_d=V_+-V_-,\qquad
V_{cm}=\frac{V_++V_-}{2}.
$$

Under small-signal linear, non-saturated conditions, a simplified front-end model can be written:

$$
V_o=A_dV_d+A_{cm}V_{cm}.
$$

$A_d$ and $A_{cm}$ are the differential-mode and common-mode gains, respectively, both dimensionless. The common-mode rejection ratio (CMRR) is

$$
CMRR_{\mathrm{dB}}=20\log_{10}\left|\frac{A_d}{A_{cm}}\right|.
$$

Common-mode leakage referred to the input is approximately $|V_{cm}|10^{-CMRR_{\mathrm{dB}}/20}$. For example, in an ideal test with a CMRR of 100 dB and an input common mode of 100 mV, the referred error is 1 μV. This value only illustrates the definition and order of magnitude; it is not a default specification for human devices, and it does not include electrode mismatch or other coupling.

CMRR is usually related to frequency, gain, and input conditions. The CMRR in a device datasheet is not the effective common-mode rejection of the electrode–lead–front-end system as a whole. In particular, when the input exceeds the common-mode operating range, the small-signal linear expression above no longer holds (Metting van Rijn et al., 1990, Med Biol Eng Comput; ACNS, 2016, Guideline 1).

### 3. Electrode Impedance Imbalance and Common-Mode-to-Differential-Mode Conversion

A simplified common-mode input equivalent circuit illustrates the error source. Let the two electrode interface impedances be $Z_1(f),Z_2(f)$, and let the impedances from the two inputs to the front-end common node be identical, both $Z_{\mathrm{in}}(f)$. An external common-mode source produces different voltage divisions through the two branches:

$$
V_{d,\mathrm{err}}=
V_{cm}
\left(\frac{Z_{\mathrm{in}}}{Z_1+Z_{\mathrm{in}}}
-\frac{Z_{\mathrm{in}}}{Z_2+Z_{\mathrm{in}}}\right).
$$

When $|Z_1|,|Z_2|\ll|Z_{\mathrm{in}}|$,

$$
V_{d,\mathrm{err}}\approx
V_{cm}\frac{Z_2-Z_1}{Z_{\mathrm{in}}}.
$$

All impedances are frequency-dependent complex impedances, and the voltage-division ratio is dimensionless. Assuming $V_{cm}=100$ mV, $|Z_2-Z_1|=10$ kΩ, and $|Z_{\mathrm{in}}|=100$ MΩ at the same frequency, the error magnitude is about 10 μV. This example illustrates the voltage-division mechanism and does not include phase cancellation, cable capacitance, or other real circuit effects. It shows that even when the amplifier itself has a very high CMRR, electrode impedance mismatch can still produce an observable error ahead of the differential input.

Electrode polarization, half-cell potentials, and input bias currents can also cause a DC offset and slow drift. For a sufficiently simple pure-resistance approximation, the thermal noise voltage RMS is

$$
v_{n,\mathrm{rms}}=\sqrt{4 k_B T R B},
$$

where $k_B$ is the Boltzmann constant, $T$ is in K, $R$ is in Ω, and $B$ is in Hz. Real electrodes have complex impedance and non-thermal noise, so substituting a single-frequency impedance into this expression does not amount to obtaining the complete neural recording noise. The circuit derivation above is a pedagogical expression compiled from bioelectric interference and input-impedance models, not a verification report for any medical front end (Metting van Rijn et al., 1990, Med Biol Eng Comput).

### 4. Recording Ground, Active Common-Mode Control, and Electrical Isolation

Recording systems may use an isolated front-end common node, a dedicated bias electrode, or common-mode sensing with drive feedback. The following should be distinguished:

- **Recording common node (analog common)**: internal reference of the front-end circuit.
- **Patient/animal recording ground or bias terminal**: provides a controlled common-mode potential or bias return for a specific front end.
- **Shielding and enclosure**: controls electromagnetic coupling; whether it is connected to the common node is determined by the complete system design.
- **Protective grounding**: safety function of the power equipment.
- **Electrical isolation**: controls conductive and capacitive coupling between the front end and other power/data devices; it cannot be replaced by an ordinary ground wire.

The driven right leg (DRL) is one class of implementation of active common-mode control. It senses the common mode and generates appropriate feedback so that the common-mode deviation between the subject and the amplifier common node is reduced. A simplified closed-loop model under stable linear conditions can be expressed as

$$
V_{cm,\mathrm{closed}}\approx
\frac{V_{cm,\mathrm{open}}}{1+L(f)},
$$

$L(f)$ is the frequency-dependent loop gain. Feedback stability, electrode impedance, subject safety, and output limits all affect actual operation, so a larger loop gain cannot be the sole objective (Winter & Webster, 1983, IEEE TBME).

For example, the BioSemi CMS/DRL scheme uses two electrodes to establish a common-mode feedback loop, with the goal of bringing the subject's average potential close to the front-end ADC reference; this is one named device architecture and is not a synonym for ordinary REF/GND jacks (BioSemi, CMS/DRL FAQ).

Additional conductive connections between multiple devices may form ground loops, and currents converted through a shared impedance become interference; isolated systems may also couple through parasitic capacitance. The solution path must be based on device topology and safety verification; one cannot simply require all ground wires to be physically shorted together or the protective ground to be removed. For an animal-experiment methods report on the distinction between the recording common node and protective ground, see (AES/ILAE, 2017, Animal EEG Standards); its specific animal wiring steps are not to be used for humans.

## Implementation Workflow and Key Parameters

### 1. Clarify Roles and Select a Reference Before Acquisition

1. Read the recording front-end documentation of the device in use, and identify the functions of the signal, reference, bias/ground, active drive, and shield terminals.
2. Select an appropriate online reference according to the recording site and task. The goal is to obtain usable dynamic range, fewer artifacts, and an interpretable raw potential difference; the potential at the reference terminal itself is not assumed to be zero.
3. Confirm the materials, interface condition, and impedance measurement frequency of the reference and signal electrodes; consider the common-mode and differential-mode ranges.
4. Verify common mode, range, noise, synchronization, and isolation only in approved bench/phantom and device connection schemes. Human connection must undergo professional safety review.
5. Save the raw data together with the reference position/name, ground or bias terminal, and recording topology, not only the derived channels after digital re-referencing.

Clinical impedance recommendations for scalp EEG should be combined with the recording technique. In the clinical context of the IFCN/ILAE minimum recording standards for routine and sleep EEG, below 5 kΩ is recommended and below 10 kΩ is acceptable; this is not a uniform threshold for microelectrodes, dry electrodes, ECoG, or all high-input-impedance front ends (Peltola et al., 2023, Clin Neurophysiol). An excessively low impedance may also be a sign of electrode bridging or a short circuit; a passing impedance does not rule out artifacts (ACNS, 2016, Guideline 1).

### 2. Unified Matrix for Digital Re-Referencing

Let the raw data be $\mathbf x\in\mathbb R^M$. For a fixed linear re-referencing:

$$
\mathbf y=A\mathbf x.
$$

If the new channels are differential combinations insensitive to the zero point of electrode potentials, then $A\mathbf1=0$ should hold. For a raw recording that shares a single reference, $A\mathbf x=A\boldsymbol\phi$.

A unipolar weighted reference can be written as

$$
P_w=I-\mathbf1\mathbf w^\mathsf T,\quad
\mathbf w^\mathsf T\mathbf1=1,\quad
\mathbf y=P_w\mathbf x.
$$

$P_w^2=P_w$, with rank $M-1$ when $M>1$ and the above conditions hold. Uniform weights $\mathbf w=\mathbf1/M$ give the common average reference (CAR). This shows that the average reference does not add an independent channel but removes a projection along some common direction. If the raw recording uses several different references, a nonlinear adaptive median, or different gains, this shared-reference formula cannot be used directly without verification (Hu et al., 2019, Brain Topogr).

### 3. Common Re-Referencing Choices

| Strategy | Expression or idea | Application conditions and failure cases |
| --- | --- | --- |
| Specified unipolar reference | $y_i=x_i-x_r$ (the new reference is an already-recorded channel) | Task activity or artifacts at the reference terminal enter all channels; it cannot be arbitrarily reconstructed if the reference was not saved |
| Linked mastoid/ear average | Digital weighted average of two reference positions | Not electrically silent; digital averaging must be distinguished from a physical hardware connection |
| CAR | $y_i=x_i-\frac1M\sum_jx_j$ | Shared noise may be reduced; uneven coverage or strong focal activity contaminates the average |
| Local average (LAR) | Averaging only over the same grid, axis, or local set | Incomplete local coverage and a shared reference can cause within-group correlation |
| Adjacent bipolar | $y_i=x_i-x_{i+1}$ | Suppresses part of the smooth far field; the output is determined by both ends, and cross-region combinations require caution |
| Local Laplacian | $y_i=x_i-\sum_{j\in N_i}w_{ij}x_j$, neighbor weights sum to 1 | Sensitive to spatial variation; edges, missing points, bad neighbors, and geometric error affect the estimate |
| Surface Laplacian/CSD | Estimates the spatial second derivative of potential on the scalp | Removes the common potential offset but requires appropriate spatial interpolation and geometry, and may amplify local noise |
| REST/rREST | Estimates potentials relative to an infinite reference based on an EEG forward model | A model-dependent re-referencing, not a direct measurement of infinity or of absolute potential |

Based on (Yao et al., 2019, Brain Topogr; Hu et al., 2019, Brain Topogr; Mercier et al., 2022, Neuroimage, §3.3; Kayser & Tenke, 2015, Int J Psychophysiol).

If the local differences in a one-dimensional equally spaced array are divided by the spacing, the first spatial derivative can be approximated:

$$
D_1x_i=\frac{x_{i+1}-x_i}{d},
$$

and the second difference is

$$
D_2x_i=\frac{x_{i-1}-2x_i+x_{i+1}}{d^2}.
$$

If $x$ is in V and $d$ is in m, the derivatives are in V/m and V/m², respectively. Ordinary bipolar and local mean-subtraction differences that are not divided by distance remain expressed in V; they cannot be labeled directly as current density. Scalp CSD and intracortical volume CSD are related but distinct physical estimates, and a complete conversion requires the corresponding geometry and conductivity assumptions.

### 4. Model Dependence of REST

Let the theoretical infinite-reference lead field be $G_\infty$ and the raw reference operator be $P$; then

$$
\mathbf x=P G_\infty\mathbf q+\boldsymbol\epsilon.
$$

Under a specified source model, a constrained estimate $\hat{\mathbf q}$ yields

$$
\hat{\boldsymbol\phi}_\infty=G_\infty\hat{\mathbf q}.
$$

This is a simplified expression illustrating the REST principle; actual algorithms involve conventions such as lead fields, generalized inverses, and regularization. The result depends on the head model, electrode positions, source space, and noise assumptions, and must not be understood as truly measuring a zero potential at infinity (Yao et al., 2019, Brain Topogr; Hu et al., 2019, Brain Topogr).

### 5. Basis for Choosing Among Recording Routes

| Recording type | Key considerations |
| --- | --- |
| Scalp EEG | Whole-head coverage, reference position, scalp impedance and bridging; reference dependence of ERP waveforms and power topography |
| ECoG | Grid coverage, focal high-frequency versus distributed low-frequency targets, effect of bad channels on CAR/LAR |
| SEEG | Contacts along the same axis, gray-white matter and brain-region boundaries; bipolar combinations include contributions from both ends |
| Intracortical microelectrodes | Spike waveforms, repeated observations at neighboring sites, common electronic interference, and whether the local LFP is erroneously removed |
| Intravascular recording | Geometry of the vascular electrode and the distant reference; particular attention to ECG and other systemic physiological components |

The suitable reference for each route must be determined through independent evaluation. Clinically available positions are also constrained by sterile dressings, implantation schemes, and safety limits; the clinical recording configuration should not be changed arbitrarily in pursuit of algorithmic metrics (Mercier et al., 2022, Neuroimage).

## Performance Evaluation and Quality Control

### 1. Hardware-Level Quality Control

Under applicable bench conditions, record the following metrics:

| Metric | Evaluation requirements |
| --- | --- |
| Input differential-mode and common-mode range | Confirm that DC offset, transient interference, and typical signals do not cause clipping |
| Input impedance and matching | Record the measurement frequency, common-mode/differential-mode conditions, and electrode load |
| CMRR | Specify frequency, gain, input common mode, and load conditions; distinguish the front end itself from the complete system |
| Noise | RMS, spectral density, mains frequency and harmonics; state bandwidth and termination conditions |
| Electrode interface | Impedance and drift, material, reference-terminal state, short or open circuit |
| Isolation and safety | Based on device certification, applicable standards, and professional test records; a clean signal does not substitute for safety verification |

An increase in the mains component may arise from common mode, electrode mismatch, cable induction, or differential-mode interference; the cause cannot be determined from frequency alone. If the hardware is already saturated, the distorted intervals should be marked; filtering or digital CAR cannot restore the original true signal. Protective ground, isolation barriers, and active drive terminals are not to be treated as unapproved troubleshooting variables.

### 2. How the Reference Changes Covariance, Spectra, and Connectivity

For a fixed linear transformation,

$$
C_y=AC_xA^\mathsf T,\qquad
S_y(f)=AS_x(f)A^\mathsf H,
$$

where $C$ is the covariance, $S(f)$ is the cross-spectral matrix, and $\mathsf H$ denotes the conjugate transpose. Even if the reference improves the SNR of some channels, it also changes the data rank, spectra, phase, and spatial relationships.

Taking two mutually independent true potentials $u_1,u_2$ and independent common reference noise $r$ as an example:

$$
x_1=u_1-r,\quad x_2=u_2-r,
$$

$$
\operatorname{Cov}(x_1,x_2)=\operatorname{Var}(r).
$$

Assuming all three variances are 1 μV², the correlation coefficient of the two recorded channels is $1/2$; that is, a positive correlation may appear even when the true sources are independent.

Conversely, after applying CAR to two channels,

$$
y_1=(x_1-x_2)/2,\quad y_2=-y_1,
$$

the correlation coefficient is necessarily −1 when the variance is nonzero. This is a relationship introduced by the mathematical transformation and cannot be interpreted as a physiological complete anti-correlation between two brain regions.

Frequency-domain coherence likewise depends on the reference. Zaveri et al. specifically studied the effect of a scalp reference signal on intracranial EEG coherence (Zaveri et al., 2000, Clin Neurophysiol). Therefore high coherence under a shared reference cannot by itself be used to explain functional connectivity between brain regions, nor can all synchronized activity removed by local differencing be deemed noise.

### 3. Impact on Source Localization and Model Training

The average reference or other spatial projections change the lead-field matrix, covariance, and effective rank. If the source model is $\mathbf x=G\mathbf q+\epsilon$, then after re-referencing one must use $AG$ and $AC_\epsilon A^\mathsf T$ that are consistent with the data. If only the data are changed and the model is not, a reference mismatch results. For the relevant mathematical basis see (Hu et al., 2019, Brain Topogr); the complete source-localization workflow is maintained by a separate node.

ICA, spatial filtering, CSP, and decoders are also affected by changes in channel rank and feature statistics. The combination order of interpolation, bad-channel set changes, and re-referencing must be saved. For online systems, if the reference set changes automatically during a task, transients, feature drift, and model adaptation should be evaluated.

### 4. Validation Principles for Reference Selection

It is recommended to compare reference schemes on the same data, task, and independent test conditions, while measuring:

- Electrical noise and effective dynamic range.
- Target response amplitude, spectrum, repeatability, and the control task.
- Shared artifacts, fidelity of focal activity, spatial spread, and rank.
- Decoding accuracy, false triggers, cross-session stability, and online latency.

Training sets or independent calibration determine the candidate references, bad-channel thresholds, and parameters; the test set is used only for final validation. Do not select a reference solely by test-set classification accuracy and then call that accuracy an independent validation result.

## Relationship to Brain–Computer Interfaces

Referencing and grounding belong to the front-end and preprocessing stages of the BCI signal chain and directly determine the obtainable data quality and feature space. The selection strategy should match the task:

- Focal broadband high-frequency, spike, or local motor features may benefit from spatial transformations that attenuate shared components.
- Distributed rhythms or large-scale ERPs may be attenuated after local differencing, and the evaluation objectives for focal activity cannot be carried over.
- Asynchronous control requires checking whether interference at the reference terminal causes false triggers; for example, when ECG, eye movements, or EMG are correlated with behavioral commands, offline classification scores may overstate the true neural control capability.
- Long-term BCIs require recording the stability of the reference and effective channels, and stating the costs of dynamic reference updates and decoder recalibration.

In a SEEG gesture study, the Laplacian reference achieved a higher average decoding score than the other compared schemes, providing task-specific selection evidence rather than a general optimal conclusion (Liu et al., 2021, Front Neurosci).

## Representative Studies and Reproducibility Information

### 1. Bioelectric Interference Models and Active Feedback

(Metting van Rijn et al., 1990, Med Biol Eng Comput) analyzes interference mechanisms and suppression methods in bioelectric recording and discusses input impedance, common mode, and electrode impedance mismatch. The voltage-division approximation in this article was compiled from that mechanism; not all component configurations and verification conditions of the original full text were reproduced item by item.

(Winter & Webster, 1983, IEEE TBME) is a classic methodological source for DRL circuit design; in this round the PubMed literature identity and DOI were verified, but a circuit and stability derivation that could be checked item by item in full was not obtained, so specific feedback component values and human connection parameters are not provided.

### 2. Mathematical Effects of the Reference on EEG Representation

(Yao et al., 2019, Brain Topogr) and (Hu et al., 2019, Brain Topogr) respectively provide a review of reference selection and a unified mathematical model of unipolar references; they discuss the relationships among the average reference, REST, bipolar, and Laplacian. This article adopts their linear-transformation and rank framework; the complete formulas and benchmark experiments of the specific rREST statistical estimator remain to be supplemented.

### 3. Reference Comparison in SEEG Gesture Decoding

(Liu et al., 2021, Front Neurosci) compared several cleaning/referencing methods in a clinical SEEG gesture study. The abstract reports an average decoding accuracy of 85.2% ± 3.8% (mean ± standard error) for the Laplacian reference. The authors also discuss the possible contribution of low-frequency feature discriminability.

This is a result for specific data, task, features, and decoding configuration. The publisher abstract and retrievable methods information were verified; not all reference schemes were independently rerun, nor were all statistical significance comparisons checked item by item, so the highest mean is not stated as significantly better than every alternative method.

### 4. Intravascular Reference and ECG Contamination Example

(Chetty et al., 2026, J Neural Eng) compared intravascular electrical recording and scalp EEG simultaneously in one ALS participant. The article reports that, with an implanted receiver-transmitter unit (IRTU) reference, the mean normalized similarity between the external ECG and the neural channel waveform was 0.26 ± 0.02, and 0.07 ± 0.03 with a local reference. The values are retained as stated in the retrievable Results text of the original; the similarity is not a percentage of signal energy accounted for by ECG, and the definition of dispersion was not verified item by item.

This case shows that the reference may substantially change systemic physiological contamination. The study involved only one person and two recordings, so it cannot be used to determine the reference scheme for all intravascular devices. The formal paper identity, abstract, and results excerpts were verified; the metrics were not recalculated.

### 5. Data Organization and Reproducibility Entry Points

The BIDS iEEG specification provides structures for `iEEGReference`, `iEEGGround`, and channel-specific reference descriptions, which can be used to store the raw reference and spatial mapping (BIDS, v1.4.0, iEEG Specification). For re-referenced derived data, additionally save the matrix $A$, input order, output channel labels, reference set, bad channels, algorithm version, and transformation intervals. For nonlinear or time-varying references, a single fixed matrix should not be the only thing saved.

## Applicability Limits and Failure Conditions

- There is no universally electrically silent location for the reference terminal; sites far from the target region may also contain volume conduction and other physiological potentials.
- Digital re-referencing can only process already-recorded signals; it cannot replace hardware isolation and safety, nor restore saturated/lost measurements.
- Local differencing may remove distributed activity with genuine functional significance, or introduce new correlations through shared neighbors.
- Spatial coverage, geometric irregularity, and bad channels affect average and Laplacian references; the same reference set should not be used for all recordings.
- The implementation and safety of active common-mode feedback depend on the specific device; no self-connection, modification, or cross-device grounding schemes are provided.
- Reference optimization results depend on the task and independent validation conditions; a general optimum cannot be derived from a single decoding experiment.

To be supplemented: the clauses and versions of IEC electrical safety and EEG-specific standards applicable to specific medical devices (the full text was not obtained, so leakage-current or isolation limits are not given); complete impedance/CMRR benchmarks for different microelectrode front ends; independent multi-task validation of rREST against other references, and research on chronic online reference adaptation.

## Related Nodes

10–20 and 10–10 electrode placement systems; electrocorticographic recording (ECoG); stereotactic EEG recording (SEEG); intracortical extracellular electrical recording; intravascular neural electrical recording; EEG source localization. All of the above are methods related to this node; formal archiving and wikilink targets have not yet been confirmed.

## References

| Citation in text | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- | --- |
| (Mercier et al., 2022, Neuroimage)|Mercier MR et al. Advances in human intracranial electroencephalography research, guidelines and good practices|2022:119438|<https://doi.org/10.1016/j.neuroimage.2022.119438>|Methodological review and recommendations|Main text §§1.3.2, 3.3, 4.2.3.8; online reference/ground and re-referencing explanations |
| (Metting van Rijn et al., 1990, Med Biol Eng Comput)|Metting van Rijn AC, Peper A, Grimbergen CA. High-quality recording of bioelectric events. Part 1. Interference reduction, theory and practice|1990|<https://pubmed.ncbi.nlm.nih.gov/2277538/>|Bioelectric engineering methods paper|Abstract and the authors' public webpage <https://www.biosemi.com/publications/artikel3.htm>; interference and impedance-mismatch model |
| (Winter & Webster, 1983, IEEE TBME)|Winter BB, Webster JG. Driven-right-leg circuit design|1983|<https://doi.org/10.1109/TBME.1983.325168>|Engineering methods paper|Literature identity and abstract entry verified; the specific circuit was not reviewed item by item |
| (BioSemi, CMS/DRL FAQ)|BioSemi. CMS and DRL electrodes FAQ|Online vendor documentation, retrieved 2026-12-08|<https://www.biosemi.com/faq/cms%26drl.htm>|Official device technical description|Supports only the common-mode feedback architecture of this named system |
| (ACNS, 2016, Guideline 1)|American Clinical Neurophysiology Society. Guideline 1: Minimum Technical Requirements for Performing Clinical [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]]|2016|<https://doi.org/10.1097/WNP.0000000000000308>|Clinical technical guideline|Formal content retrievable; impedance imbalance, common mode, technical safety |
| (AES/ILAE, 2017, Animal EEG Standards)|AES/ILAE Translational Task Force. Standards for data acquisition and software-based analysis of in vivo electroencephalography recordings from animals: A TASK1-WG5 report|2017|<https://pmc.ncbi.nlm.nih.gov/articles/PMC5683416/>|Animal research methods report|Full text retrievable; recording common node, grounding, and isolation; not human wiring guidance |
| (Peltola et al., 2023, Clin Neurophysiol)|Peltola ME et al. Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy|147:108–120|<https://doi.org/10.1016/j.clinph.2023.01.002>|Joint clinical guideline|§3.2.2 verified in the preceding node; this round re-checked the literature entry, conditional impedance recommendations |
| (Yao et al., 2019, Brain Topogr)|Yao D et al. Which Reference Should We Use for EEG and ERP practice?|2019|<https://doi.org/10.1007/s10548-019-00707-x>|Methodological review|Abstract and retrievable full text; reference types, REST |
| (Hu et al., 2019, Brain Topogr)|Hu S et al. The Statistics of EEG Unipolar References: Derivations and Properties|2019|<https://doi.org/10.1007/s10548-019-00706-y>|Mathematical methods paper|Abstract and retrievable full text; unified transformation, rank, and regularized REST |
| (Kayser & Tenke, 2015, Int J Psychophysiol)|Kayser J, Tenke CE. Issues and considerations for using the scalp surface Laplacian in EEG/ERP research: A tutorial review|2015|<https://pubmed.ncbi.nlm.nih.gov/25920962/>|Tutorial review|Abstract and publisher webpage; spatial derivatives and reference dependence |
| (Zaveri et al., 2000, Clin Neurophysiol)|Zaveri HP et al. The effect of a scalp reference signal on coherence measurements of intracranial electroencephalograms|2000|<https://pubmed.ncbi.nlm.nih.gov/10880805/>|Original methods study|Abstract; effect of a common reference on coherence |
| (Liu et al., 2021, Front Neurosci)|Liu S et al. Investigating Data Cleaning Methods to Improve Performance of Brain–Computer Interfaces Based on Stereo-[[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]]|15:725384|<https://doi.org/10.3389/fnins.2021.725384>|Original BCI study|Publisher abstract and methods excerpts; gesture decoding, mean ± standard error |
| (Chetty et al., 2026, J Neural Eng)|Chetty N et al. Measuring motor intent for BCI control–A comparative analysis of signal quality of simultaneously recorded vECoG and scalp EEG|23:056022|<https://doi.org/10.1088/1741-2552/ae9eef>|Original human study|Formal abstract, PMC Results excerpts; local/IRTU reference and ECG similarity |
| (BIDS, v1.4.0, iEEG Specification)|Brain Imaging Data Structure contributors. Intracranial [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]]|v1.4.0|<https://bids-specification.readthedocs.io/en/v1.4.0/04-modality-specific-files/04-intracranial-electroencephalography.html>|Official specification|Metadata for reference, ground, channels, and electrodes |
