---
publish: true
aliases:
  - Doppler effect
  - Doppler shift
  - TCD
  - transcranial Doppler ultrasound
  - fTCD
  - fUS
  - functional ultrasound imaging
  - MI/TI
  - mechanical index
  - thermal index
title: Ultrasound Doppler Effect
description: The ultrasound Doppler frequency-shift equation and CW/PW mechanisms, the physics and acoustic-window limits of transcranial Doppler (TCD/fTCD), its relationship to functional ultrasound imaging, and the evidence boundaries of MI/TI safety indices.
created: 2026-12-18T17:50:45.103Z
---

# Ultrasound Doppler Effect

> **One-sentence definition:** The ultrasound Doppler effect refers to the physical phenomenon in which the frequency of the returning echo shifts after ultrasound is scattered by moving scatterers (red blood cells in blood flow); the frequency shift is given by $f_D = 2 f_0 v \cos\theta / c$, and range-gated Doppler techniques based on it form the physical basis of transcranial Doppler (TCD) blood-flow-velocity measurement and functional transcranial Doppler (fTCD) (Babington et al., 2024, J Ultrason; Aaslid et al., 1982, J Neurosurg).

## Quick Understanding

- A transducer emits ultrasound at frequency $f_0$; after encountering red blood cells moving along the beam direction, the returning echo frequency changes: it increases when they move toward the probe and decreases when they move away.
- The beam's "round trip" (emission to the blood cells, then scattering back to the probe) makes the factor 2 appear in the equation (Babington et al., 2024, J Ultrason).
- What is measured is the velocity component along the beam direction, $v\cos\theta$: when the beam–blood-flow angle θ is unknown or too large, velocity is systematically underestimated, which is the primary error source in Doppler quantification (Babington et al., 2024, J Ultrason).
- TCD uses the temporal bone acoustic window above the zygomatic arch to measure basal artery blood-flow velocity (Aaslid et al., 1982, J Neurosurg); fTCD superimposes cognitive/sensory tasks on the same hardware and, through neurovascular coupling, reads out an indirect hemodynamic response with second-scale delay (Rosengarten et al., 2012, Ultrasound Med Biol).

## Conceptual Definition and Boundaries

- This node covers: the physics and mathematical expression of the Doppler frequency shift, continuous-wave (CW) and pulsed-wave (PW) Doppler, power Doppler imaging (PDI), the technical boundaries of TCD/fTCD and their relationship to ultrafast imaging/functional ultrasound (fUS); the safety output indices MI/TI are described only in terms of their existence and regulatory framework, and their numerical values remain unverified.
- Boundary 1 (velocity ≠ flow): Doppler output is velocity rather than volumetric flow; converting velocity to flow requires assumptions about vessel diameter, whose validity was discussed in a dedicated article long ago (Kontos, 1989, Stroke—this library verified only the title and publication information).
- Boundary 2 (blood flow ≠ neural firing): fTCD relies on neurovascular coupling, with delays on the order of seconds, and spatially reflects perfusion changes in the territory supplied by the measured large artery; it cannot be treated as a direct readout of neural electrical activity (Rosengarten et al., 2012, Ultrasound Med Biol; Knecht et al., 1998, Stroke).
- Boundary 3 (imaging ≠ modulation): transcranial focused ultrasound neuromodulation is a stimulation technique rather than a Doppler readout; see [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Focused Ultrasound Neuromodulation|Focused Ultrasound Neuromodulation]].

## Core Principles and Key Properties

### The Doppler Equation

$f_D = \dfrac{2 f_0 v \cos\theta}{c}$

- $f_D$: Doppler frequency shift (Hz, echo frequency minus transmitted frequency); $f_0$: transmitted center frequency (Hz); $v$: blood-flow velocity (m/s); $\theta$: angle between the ultrasound beam and the blood-flow direction (°); $c$: propagation speed of sound in the medium (m/s). The factor 2 comes from the two-way round-trip path (Babington et al., 2024, J Ultrason, original form $\Delta F_s = 2 V f_0 \cos\theta / C$).
- Speed-of-sound convention: transtemporal ultrasound simulation studies use $c = 1540$ m/s as the reference speed of sound in soft tissue (with the accompanying assumptions ρ=1000 kg/m³ and attenuation 0.3 dB/cm/MHz); the values come from a simulation parameter table and CT scaling mapping based on the compilation of tissue acoustic parameters in Duck (1990) (minimum 1540, maximum 3000 m/s) (Soulioti et al., 2025, Phys Med Biol, full-text level). It must be noted that this is a simulation/convention convention, not a human in vivo constant verified by this library; 1540 m/s does not appear in the verified main text of Babington (2024), and this library has not yet verified the original source of its clinical standardization.
- Angle effect (directly derived from the equation): the frequency shift is maximal at θ=0°; as θ increases, the relative velocity error caused by the same absolute angle-measurement error is amplified as $1/\cos\theta$; as θ→90° the frequency shift approaches zero and measurement becomes impossible.
- Power Doppler imaging (PDI) integrates Doppler signal energy rather than estimating the frequency shift: it has weak angle dependence, shows no direction, and produces no aliasing, but gives no velocity quantification (Babington et al., 2024, J Ultrason).

### Continuous-Wave (CW) and Pulsed-Wave (PW) Doppler

- CW uses two crystal elements for continuous transmission and reception: it can measure very high blood-flow velocities without aliasing, but the signal is summed along the entire beam and it has no depth-localization capability (Babington et al., 2024, J Ultrason).
- PW uses a single crystal for alternating transmission and reception: it selects the sampling depth through the reception time window (range gate); however, aliasing occurs at excessive velocity or excessive depth, requiring an increase of the pulse repetition frequency (PRF) and adjustment of the wall filter (Babington et al., 2024, J Ultrason).
- Aliasing limit: PW pulse-samples the Doppler echo at the PRF, and the maximum frequency shift that can be resolved unambiguously is PRF/2 (commonly called the Nyquist limit). Convention statement: the verified main text of Babington describes "high-velocity/deep-depth aliasing and PRF adjustment" but does not use the term Nyquist; the PRF/2 relation is stated as a standard application of the sampling theorem, and this library has not yet verified a dedicated authoritative definition text for it.
- Depth–velocity trade-off (inference from the equation and the sampling relation): greater depth → longer round-trip time → lower usable PRF → lower maximum unambiguously measurable velocity.

### Spectral Broadening

- The Doppler spectrum is not a single line: the velocity profile within the sampling volume (parabolic laminar distribution), beam width, and red-blood-cell transit-time effects make multiple velocity components coexist, manifesting as spectral-window filling/broadening (Tortoli et al., 2026, IEEE Trans Ultrason, abstract level).
- Tortoli et al. (2026) multi-gate flow-phantom study: even when the F-number (a beam-width-related parameter) is held constant, spectral broadening still increases with depth, and deep velocities are underestimated, attributed to the spatial velocity gradient within the sampling volume. This is in vitro phantom evidence and cannot be extrapolated directly to humans.
- Impact: broadening reduces the reliability of peak/mean velocity estimates and makes adjacent velocity components unresolvable—one of the core mechanisms limiting the quantitative ceiling of spectral Doppler.

### Physical Limits of Transcranial TCD Measurement, Acoustic Windows, and Success-Rate Conventions

- Technical starting point: Aaslid et al. (1982) used range-gated Doppler through the temporal window above the zygomatic arch in 50 healthy adults, reporting mean velocities of MCA 62±12, ACA 51±12, PCA 44±11 cm/s (abstract level).
- Clinical application anchor: in a postoperative aneurysmal SAH cohort (n=38), MCA mean velocity rose to the order of 120–230 cm/s during vasospasm (Aaslid et al., 1984, J Neurosurg, abstract level; specific-cohort convention, not an independent validation of a diagnostic threshold).
- Skull acoustic obstacles (simulation-parameter convention, derived from the Duck 1990 compilation and calibrated by water-tank/ex vivo skull experiments, i.e., in silico evidence): cortical bone c=3000 m/s, ρ=1850 kg/m³, attenuation 2.8–13 dB/cm/MHz; acoustic-impedance mismatch with soft tissue makes the skull a strong source of phase aberration and produces reverberation clutter, with trabecular characteristic scale 50–150 μm (Soulioti et al., 2025, Phys Med Biol, full-text level).
- Michimoto et al. (2021, Sci Rep, abstract level): FDTD full-wave simulation showed that diploë trabecular structure scatters ultrasound, and the transmitted amplitude is minimal at a bone volume fraction BV/TV≈50–60% (simulation only, no human measurements).
- Acoustic-window failure rates (definitions differ and cannot be merged into a single "success rate"): in a consecutive inpatient cohort of acute ischemic stroke (n=708), MCA was unmeasurable due to insufficient temporal window in 234/708 on the right (33.05%) and 252/708 on the left (35.59%) (Yoo et al., 2022, Clin Hypertens, abstract level—patient-population convention); in a presurgical epilepsy evaluation cohort (n=19), 4 cases could not complete fTCD because of an absent temporal bone window (Knecht et al., 1998, Stroke, abstract level). Window success rates in the healthy general population and in BCI candidate populations: not yet verified by this library.

### fTCD: Indirect Measurement via Neurovascular Coupling (Not an Electrical Neural Readout)

- Mechanism: task-evoked neuronal activity, through neurovascular coupling, causes changes in the measured arterial flow velocity; methodological requirements include the stimulation paradigm, event-related flow (ERF) averaging, and the lateralization index (Rosengarten et al., 2012, Ultrasound Med Biol, abstract level).
- Delay magnitude: in a control-system analysis of PCA velocity responses to visual stimulation in 20 healthy volunteers (24.7±0.4 years), the time-delay parameters were 1.2±1 and 2.2±1.3 (two-condition comparison p<0.05; model time parameters, in seconds) (Rosengarten et al., 2002, Cerebrovasc Dis, abstract level).
- Validity anchor: compared with the Wada gold standard (n=19 surgical candidates, word-fluency paradigm, bilateral MCA continuous monitoring), language lateralization judgments in the 15 measurable cases all agreed with Wada, with a lateralization-index correlation of r=0.92 (p<0.0001) (Knecht et al., 1998, Stroke, abstract level). This evidence supports the validity of fTCD for hemispheric lateralization screening; the sample is a surgical cohort and does not constitute evidence of online BCI decoding performance.
- Localization limitation (principled inference): the probe is fixed over a single intracranial artery, and the signal comes from perfusion changes in that artery's supply territory, with no cortical topography; fTCD answers "which hemisphere/vascular territory is activated," not "which brain region/neuronal population is firing."

### Relationship to Ultrafast Imaging and Functional Ultrasound (fUS) (Brief)

- Lineage: plane-wave ultrafast imaging raises frame rates by orders of magnitude, giving rise to ultrafast Doppler and ultrasound localization microscopy (ULM) (Tanter & Fink, 2014, IEEE T UFFC review—this library verified only the title and publication information and could not obtain the abstract text).
- fUS magnitudes (paraphrased from a review abstract, not an independent measurement verified by this library): spatial resolution about 100 μm, frame interval 200–500 ms; limited by hemodynamics, the effective temporal resolution of functional imaging is about 1–2 s (Zhang et al., 2026, Front Neurosci, abstract level).
- Human transcranial ultrafast blood-flow imaging has peer-reviewed clinical papers (Demené et al., 2021, Nat Biomed Eng—this library verified only the title and publication information).
- Example of sub-diffraction-limit evidence: ULM through an intact skull in anesthetized squirrel monkeys reported a system resolution of 9.5 μm (FRC convention) and a smallest visible vessel of 23 μm (Orset et al., 2025, bioRxiv—preprint, non-human primate, not peer-reviewed).
- Relationship to conventional Doppler flow imaging: fUS/ultrafast Doppler replaces PW range-gate scanning with coherent plane-wave transmission and clutter filtering, yet it is still essentially Doppler/energy detection of moving scatterers; its space–time trade-off is discussed under the conventions of [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Spatial Resolution and Temporal Resolution|Spatial Resolution and Temporal Resolution]] (the functional ultrasound methods node is yet to be built).
- Boundary restatement: focused ultrasound neuromodulation (tFUS) stimulates tissue with ultrasound and is not a Doppler imaging readout; see [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Focused Ultrasound Neuromodulation|Focused Ultrasound Neuromodulation]].

### Safety Output Indices MI and TI (Framework Verified, Numerical Values Unverified)

- FDA final guidance "Marketing Clearance of Diagnostic Ultrasound Systems and Transducers" (February 2023, Docket FDA-2017-D-5372, CDRH; official page verified, page content as of 2023-02-21, containing detailed recommendations for 510(k) submissions for diagnostic ultrasound systems and transducers). This library could not extract and verify the specific definitions, limits, and disclosure requirements of MI (mechanical index)/TI (thermal index) in the PDF main text—numerical values and provision details: not yet verified by this library, and this node gives no acoustic-power or index limits.
- U.S. regulatory classification: 21 CFR §892.1560 "Ultrasonic pulsed echo imaging system" is a Class II device (special controls) \[48 FR 53047, 1983-11-23; amended 84 FR 71818, 2019-12-30] (verified against the original eCFR API text, official-text level).
- AIUM "2023 AIUM Practice Parameter for the Performance of Transcranial Doppler Ultrasound" (J Ultrasound Med 42(9):E36–E44) (this library verified only the title and publication information; the PubMed record has no abstract to check).
- IEC 60601-2-37 (safety standard for obstetric and medical ultrasound) provisions: not yet verified by this library (official text not obtained).

## Relationship to Brain–Computer Interfaces

- Modality positioning: TCD/fTCD belongs to the hemodynamic (indirect) channel in [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Classification of BCI by Signal Modality|Classification of BCI by Signal Modality]]; its signal chain (neural activity → vascular response → velocity change) shares the neurovascular-coupling assumption with [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Magnetic Hemodynamic and Optical Signals/BOLD fMRI Signal|BOLD fMRI Signal]], and differences in spatial and temporal conventions are discussed in [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Functional Magnetic Resonance Imaging (fMRI)|Functional Magnetic Resonance Imaging (fMRI)]] and [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Spatial Resolution and Temporal Resolution|Spatial Resolution and Temporal Resolution]].
- Joint recording: simultaneous EEG+fTCD recording can align millisecond-scale neural electrical events with second-scale hemodynamic responses for coupling phenotyping (Rosengarten et al., 2012, abstract level); in hybrid BCI, the Doppler channel is better suited as a slow state/intent auxiliary input; see [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)|G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)]] and [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Scalp EEG Recording Technology (EEG)|Scalp EEG Recording Technology (EEG)]].
- Frontier direction: fUS is positioned by reviews as an invasive candidate that may alleviate the spatiotemporal-resolution/portability/real-time constraints of existing BCI, but the biological safety of long-term ultrasound exposure is unknown (Zhang et al., 2026, abstract level); online decoding evidence for human transcranial fUS-BCI: not yet verified by this library.
- Positioning statement: the primary clinical use of TCD is cerebrovascular function assessment (e.g., SAH vasospasm monitoring, Aaslid et al., 1984); this node does not frame it as a mature BCI readout modality and does not claim unverified BCI performance.

## Key Studies and Evidence (as needed)

- Original technology: Aaslid et al. 1982 established range-gated transcranial velocity measurement and the temporal-window paradigm (abstract level).
- Methodological reviews: Babington et al. 2024 (full-text level, open access) sets out CW/PW/PDI design principles, range gating, PRF, and aliasing; Rosengarten et al. 2012 sets out fTCD methodology and combined EEG use.
- Physical-limit modeling: Soulioti et al. 2025 (full-text level, simulation) quantified skull phase aberration and reverberation clutter; Michimoto et al. 2021 (simulation) showed the bone-density dependence of diploë scattering.
- Validity and feasibility anchors: Knecht et al. 1998 (n=19, 15/15 agreement with Wada, r=0.92, 4 cases with no window); Yoo et al. 2022 (n=708 stroke cohort, acoustic-window failure 33.05%/35.59%); Rosengarten et al. 2002 (delay parameters 1.2±1/2.2±1.3).
- Spectral-broadening limits: Tortoli et al. 2026 (phantom: broadening increases with depth, deep velocities underestimated).
- Evidence-structure note: human fTCD evidence is mostly small-cohort; key numerical values for skull and beam effects come from simulation/phantoms—each convention must be retained when interpreting.

## Limitations and Uncertainties

- Angle and assumption sensitivity: the $\cos\theta$ correction assumes the angle is known and the velocity direction is constant; when this assumption fails in curved vessel segments or small vessels, the error is uncontrolled (direct inference from the equation).
- Evidence-level mismatch: simulations (Soulioti 2025, Michimoto 2021), phantoms (Tortoli 2026), and specific clinical cohorts (Yoo 2022, Knecht 1998) cannot be transferred without qualification to the general population or BCI scenarios; animal/ex vivo evidence (Orset 2025 preprint) must not be written as human conclusions.
- Indirectness ceiling: individual differences in neurovascular-coupling gain (age, CO₂, drugs, pathology) confound the decoding interpretation of fTCD (Rosengarten et al., 2012, background statement; specific quantified effects: not yet verified by this library).
- Unverified list: MI/TI numerical definitions and limits; IEC 60601-2-37 provisions; the clinical standardization source of "1540 m/s"; an authoritative definition text for the Nyquist limit; original measurements from primary technical literature on fUS/ULM; TCD acoustic-window success rates in the general population; online BCI performance of human transcranial fUS.

## Related Nodes (as needed)

- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Classification of BCI by Signal Modality|Classification of BCI by Signal Modality]]: the position of the Doppler blood-flow channel in the modality system
- [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Magnetic Hemodynamic and Optical Signals/BOLD fMRI Signal|BOLD fMRI Signal]]: likewise an indirect neurovascular-coupling readout, with different spatial conventions
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Functional Magnetic Resonance Imaging (fMRI)|Functional Magnetic Resonance Imaging (fMRI)]]: a comparison modality for hemodynamic readout
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Scalp EEG Recording Technology (EEG)|Scalp EEG Recording Technology (EEG)]]: a millisecond-scale direct electrical-activity channel and the object of combined fTCD use
- [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Focused Ultrasound Neuromodulation|Focused Ultrasound Neuromodulation]]: the boundary between ultrasound stimulation and ultrasound readout
- [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)|G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)]]: the role of slow physiological channels in BCI
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)|Brain-Computer Interface (BCI)]]
- Functional ultrasound imaging methods node: yet to be built (this library currently has no corresponding node; related magnitudes are given in the fUS subsection above)

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Babington et al., 2024, J Ultrason | Babington EA, Amedu C, Anyasor E, Reeve R. Non-contrast ultrasound assessment of blood flow in clinical practice | J Ultrason, 2024, 24(98) | 10.15557/jou.2024.0029 | Review (PMC open access) | Full-text level: Doppler equation, CW/PW/range gating/PRF/aliasing, PDI angle independence; does not contain 1540 m/s, the term Nyquist, or spectral-broadening details |
| Aaslid et al., 1982, J Neurosurg | Aaslid R, Lindegaard KF, Markus H, Nornes H. Noninvasive transcranial Doppler ultrasound recording of flow velocity in basal cerebral arteries | J Neurosurg, 1982, 57(6):769–774 | 10.3171/jns.1982.57.6.0769 | Original research | Abstract level: range-gate technique, temporal window above the zygomatic arch, MCA/ACA/PCA mean velocities in 50 healthy adults; no general-population window success rate |
| Aaslid et al., 1984, J Neurosurg | Aaslid R, Huber P, Nornes H, et al. Transcranial Doppler ultrasonic monitoring of subarachnoid hemorrhage: postoperative changes in cerebral blood flow velocity. Report of 38 cases | J Neurosurg, 1984, 60(1):37–41 | 10.3171/jns.1984.60.1.0037 | Original research (cohort) | Abstract level: MCA mean velocity 120–230 cm/s during post-SAH vasospasm; n=38 specific cohort, not independent validation of a diagnostic threshold |
| Soulioti et al., 2025, Phys Med Biol | Soulioti DE, Jones J, Pinton G. Quantification of the relative contribution of phase aberration and reverberation in transcranial ultrasound imaging | Phys Med Biol, 2025, 70(16):165010 | 10.1088/1361-6560/adf2f3 | Simulation study (PMC open access) | Full-text level: 1540/3000 m/s and attenuation parameter table (based on Duck 1990), skull phase aberration + reverberation mechanisms; in silico convention, not in vivo human measurement |
| Rosengarten et al., 2012, Ultrasound Med Biol | Rosengarten B, Deppe M, Kaps M, Klingelhöfer J. Methodological aspects of functional transcranial Doppler sonography and recommendations for simultaneous EEG recording | Ultrasound Med Biol, 2012, 38(6):989–996 | 10.1016/j.ultrasmedbio.2012.02.027 | Methodological review | Abstract level: fTCD based on neurovascular coupling, methodology and combined EEG use; does not contain specific effect sizes |
| Rosengarten et al., 2002, Cerebrovasc Dis | Rosengarten B, Osthaus S, Kaps M. Overshoot and undershoot: control system analysis of haemodynamics in a functional transcranial Doppler test | Cerebrovasc Dis, 2002, 14(3-4):148–152 | 10.1159/000065672 | Original research | Abstract level: n=20 healthy volunteers under a visual task, PCA velocity response time-delay parameters 1.2±1 and 2.2±1.3; small sample, specific paradigm |
| Knecht et al., 1998, Stroke | Knecht S, et al. Noninvasive determination of language lateralization by functional transcranial Doppler sonography: a comparison with the Wada test | Stroke, 1998, 29(1):82–86 | 10.1161/01.STR.29.1.82 | Original research (surgical cohort) | Abstract level: 4 of n=19 had no temporal window and were unmeasurable; 15/15 agreement with Wada, r=0.92; presurgical epilepsy population, not generalizable |
| Yoo et al., 2022, Clin Hypertens | Yoo IH, Kim JM, Han SH, et al. Increased pulsatility index of the basilar artery is a risk factor for neurological deterioration after stroke | Clin Hypertens, 2022, 28(1):27 | 10.1186/s40885-022-00210-9 | Original research (case-control) | Abstract level: n=708 acute stroke, MCA unmeasurable due to insufficient temporal window right 33.05%/left 35.59%; patient-population convention |
| Michimoto et al., 2021, Sci Rep | Michimoto H, et al. Simulation study on the effects of cancellous bone structure on ultrasonic wave propagation through the skull bone in the transcranial Doppler method | Sci Rep, 2021, 11:17592 | 10.1038/s41598-021-96502-5 | Simulation study | Abstract level: FDTD simulation, transmitted amplitude minimal at BV/TV 50–60%; explicitly simulation, not human evidence |
| Tortoli et al., 2026, IEEE Trans Ultrason | Tortoli P, et al. Design of a Multiangle Multidepth Flow Phantom for Ultrasound Flow Calibration | IEEE Trans Ultrason Ferroelectr Freq Control (per DOI registry), 2026, 73(6):658–668 | 10.1109/TUSON.2026.3689951 | Phantom study | Abstract level: spectral broadening still increases with depth at constant F-number, deep velocities underestimated; in vitro phantom convention |
| Tanter & Fink, 2014, IEEE T UFFC | Tanter M, Fink M. Ultrafast imaging in biomedical ultrasound | IEEE Trans Ultrason Ferroelectr Freq Control, 2014, 61(1):102–119 | 10.1109/TUFFC.2014.2882 | Review | Title and publication information only (verified via Crossref; abstract not obtainable): the existence of the ultrafast imaging methodological lineage |
| Zhang et al., 2026, Front Neurosci | Zhang X, et al. Applications of functional ultrasound brain-computer interfaces in neurological diseases: research progress based on neurovascular coupling | Front Neurosci, 2026, 20:1946753 | 10.3389/fnins.2026.1946753 | Review | Abstract level: fUS about 100 μm, frame interval 200–500 ms, effective temporal resolution 1–2 s; paraphrased values, not independently verified by this library |
| Demené et al., 2021, Nat Biomed Eng | Demené C, Robin J, Dizeux A, et al. Transcranial ultrafast ultrasound localization microscopy of brain vasculature in patients | Nat Biomed Eng, 2021, 5(3):219–228 | 10.1038/s41551-021-00697-x | Original research (human) | Title and publication information only: the existence of human transcranial ULM; no specific resolution values extracted |
| Orset et al., 2025, bioRxiv | Orset T, Royo J, Tanter M, et al. Transcranial in-depth ultrafast ultrasound brain imaging in non-human primates | bioRxiv preprint, 2025-08-07 | 10.1101/2025.08.05.667956 | Preprint | Preprint level: squirrel monkey transcranial ULM 9.5 μm (FRC); not peer-reviewed, non-human primate |
| Kontos, 1989, Stroke | Kontos HA. Validity of cerebral arterial blood flow calculations from velocity measurements | Stroke, 1989, 20(1) | 10.1161/01.STR.20.1.1 | Original research (verified via citation record) | Title and publication information only: discussion of the validity of converting velocity to flow; main text not obtained |
| FDA, 2023, guidance page | U.S. FDA. Marketing Clearance of Diagnostic Ultrasound Systems and Transducers (final version) | FDA CDRH, 2023-02, Docket FDA-2017-D-5372 | https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-clearance-diagnostic-ultrasound-systems-and-transducers | Official guidance page | Official-page level: document identity, date, and scope; specific MI/TI numerical values were not extracted from the PDF main text—not yet verified |
| eCFR, current edition, 21 CFR 892.1560 | U.S. GPO/eCFR. Ultrasonic pulsed echo imaging system (Class II, special controls) | 21 CFR 892.1560; 48 FR 53047; amended 84 FR 71818 | https://www.ecfr.gov/api/versioner/v1/full/2025-06-01/title-21.xml?part=892\&section=892.1560 | Official regulatory text | Official-text level: the original classification and special-control provisions; no acoustic-power numerical values |
| AIUM, 2023, J Ultrasound Med | AIUM. 2023 AIUM Practice Parameter for the Performance of Transcranial Doppler Ultrasound | J Ultrasound Med, 2023, 42(9):E36–E44 | 10.1002/jum.16234 | Professional practice parameter | Title and publication information only (PubMed has no abstract): the existence of TCD practice standards; content provisions not verified |
