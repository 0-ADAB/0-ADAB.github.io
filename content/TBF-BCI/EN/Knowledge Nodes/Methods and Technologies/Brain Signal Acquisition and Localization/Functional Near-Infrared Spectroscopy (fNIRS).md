---
publish: true
aliases:
  - Functional near-infrared spectroscopy
  - fNIRS
  - Functional NIRS
title: Functional Near-Infrared Spectroscopy (fNIRS)
description: Estimates brain-function-related hemodynamic changes from near-infrared light propagation in tissue and differential hemoglobin absorption, supporting non-invasive brain-function measurement and decoding.
created: 2026-12-19T06:26:15.111Z
---

# Functional Near-Infrared Spectroscopy (fNIRS)

> **One-sentence introduction:** Functional near-infrared spectroscopy estimates changes in oxygenated and deoxygenated hemoglobin through optical measurements on the scalp, providing indirect observations for brain-function research and hemodynamic brain–computer interfaces (Scholkmann et al., 2014, Neuroimage; Naseer & Hong, 2015, Front Hum Neurosci).

## Quick understanding

Functional near-infrared spectroscopy (fNIRS) exploits differences in the absorption spectra of hemoglobin oxygenation states to convert tissue light-intensity changes into estimates of hemoglobin concentration changes. Neural activity can induce hemodynamic responses through neurovascular coupling, but scalp blood flow and systemic circulation can also produce similar changes; therefore, optical signals cannot be directly equated with neural firing (Tachtsidis & Scholkmann, 2016, Neurophotonics).

The information chain is: **multi-wavelength optical observation → optical density change → hemoglobin concentration estimation → functional response inference → BCI features and control commands**. The outputs at each level have different physical meanings.

## Method goals and applicability conditions

This node focuses on non-invasive scalp reflectance recording, especially continuous-wave (CW) multichannel fNIRS, and also introduces frequency-domain, time-domain, and tomographic routes. Diffuse correlation spectroscopy (DCS), pulse oximetry, and invasive optical imaging are outside the scope of this node.

| Stage | Input or prerequisite | Output |
| --- | --- | --- |
| Optical acquisition | Multi-wavelength light sources, detectors, probe geometry, stable contact | Instrument observables such as light intensity |
| Concentration conversion | Spectral coefficients, optical path parameters, baseline | Relative concentration changes in HbO and HbR |
| Functional localization | Probe spatial coordinates, sensitivity model, anatomical information | Channel-level responses or reconstructed maps |
| BCI | Calibration task, synchronized recording, online algorithms and feedback | Classes, continuous control variables, or feedback |

Conventional channel recording does not require individual MRI; however, obtaining individual anatomical localization or three-dimensional reconstruction requires specifying the optical forward model and coordinate information. Different device routes differ in their ability to estimate optical path length and absolute concentration (Scholkmann et al., 2014, Neuroimage; Yücel et al., 2021, Neurophotonics).

## Basic principles

### 1. Neurovascular coupling and the actual measurement object

Brain activity changes metabolic demand and can trigger local blood-flow regulation. Common functional responses are an increase in oxygenated hemoglobin (HbO) and a decrease in deoxygenated hemoglobin (HbR), but response polarity and amplitude are not constant. Blood pressure, respiration, carbon dioxide, and scalp vascular responses may all affect the signal (Tachtsidis & Scholkmann, 2016, Neurophotonics).

The total hemoglobin change is:

$$
\Delta c_{\mathrm{HbT}}=\Delta c_{\mathrm{HbO}}+\Delta c_{\mathrm{HbR}}.
$$

Under appropriate assumptions, HbT can serve as a local blood-volume-related index; conventional CW relative concentrations cannot directly yield absolute tissue oxygen saturation, cerebral blood flow, or oxygen metabolic rate. HbR has a physiological relationship with fMRI BOLD, but the two are not the same physical observable.

### 2. Tissue optics and device routes

Near-infrared light undergoes absorption and scattering in the scalp, skull, cerebrospinal fluid, and brain tissue. Detectors collect photons contributed by multiple propagation paths, not a single straight line through brain tissue. Scattering makes the mean optical path length differ from the straight-line source–detector distance.

| Route | English and abbreviation | Actual observation | Parameter identification and limitations |
| --- | --- | --- | --- |
| Continuous-wave | Continuous-wave, CW | Light intensity | Conventional single-distance measurement cannot independently identify absolute absorption and scattering; path length is usually estimated externally |
| Frequency-domain | Frequency-domain, FD | Modulated light amplitude and phase | Can estimate absorption, scattering, and optical path length under an appropriate model |
| Time-domain | Time-domain, TD | Distribution of photon arrival times from pulses | Uses propagation-time information; time gating and fitting affect depth sensitivity and noise |
| High-density diffuse optical tomography | High-density diffuse optical tomography, HD-DOT | Overlapping multi-distance optical channels | Reconstructs through a spatially sensitive forward model and inverse solution; channel count alone does not guarantee spatial accuracy |

Based on the instrumentation-methods review of (Scholkmann et al., 2014, Neuroimage) and the technical reporting requirements of (Yücel et al., 2021, Neurophotonics, §3.3). HD-DOT is a sampling and reconstruction strategy, not a light-source modulation type mutually exclusive with CW/FD/TD.

### 3. Modified Beer–Lambert law (mBLL)

Use the natural logarithm to define the optical density change:

$$
\Delta A_\lambda(t)=-\ln\frac{I_\lambda(t)}{I_{\lambda,0}}.
$$

$I_\lambda$ is the detected light intensity and $I_{\lambda,0}$ an explicitly specified baseline; $\Delta A_\lambda$ is dimensionless. When scattering is approximately stable and the absorption perturbation is suitable for a linear approximation:

$$
\Delta A_\lambda=d\,DPF_\lambda
(\varepsilon_{\lambda,O}\Delta c_O+
\varepsilon_{\lambda,R}\Delta c_R).
$$

$d$ is the source–detector distance (cm); $DPF_\lambda$ is the differential pathlength factor (dimensionless); $\varepsilon$ is the molar absorption coefficient consistent with the logarithmic definition (L·mol$^{-1}$·cm$^{-1}$); $\Delta c$ is the concentration change (mol/L, convertible to μM). When using decimal molar extinction coefficients, use decadic absorbance or multiply by $\ln10$ for coefficient conversion; do not mix conventions.

With $k$ wavelengths, define

$$
\mathbf a=[\Delta A_{\lambda_1},\ldots,\Delta A_{\lambda_k}]^\mathsf T,\quad
\mathbf c=[\Delta c_O,\Delta c_R]^\mathsf T
$$

and let row $\lambda$ of matrix $H$ be $d\,DPF_\lambda[\varepsilon_{\lambda,O},\varepsilon_{\lambda,R}]$; then

$$
\mathbf a=H\mathbf c,\qquad
\hat{\mathbf c}=H^\dagger\mathbf a.
$$

This is the matrix form of mBLL and requires at least two wavelengths with linearly independent spectral responses; with more than two wavelengths, weighted least squares may be used according to noise. Poor matrix conditioning, incorrect spectral or optical path parameters can cause component crosstalk or amplitude bias.

DPF represents an effective optical path correction, not an optical path exclusive to brain tissue. Without optical path-length correction, the product of concentration and path length (for example μM·mm) cannot be treated directly as μM. Assuming a path length of $30\times6=180$ mm, 40 μM·mm corresponds to about 0.222 μM. This example illustrates unit conversion and does not represent a normal brain response amplitude. The formula and parameter conventions follow (Yücel et al., 2021, Neurophotonics, §3.4.3).

### 4. Depth sensitivity and spatial sampling

A source–detector pair has a distributed three-dimensional sensitivity; the channel midpoint is only a commonly used geometric representative position, not a precise brain source. Strangman et al. performed 3555 Monte Carlo light-propagation simulations in the Colin27 adult template and found that NIRS observations are markedly biased toward the outermost 10–15 mm inside the cranium; this distance is referenced to intracranial depth, not an absolute penetration limit measured from the scalp (Strangman et al., 2013, PLoS One).

Increasing separation generally increases relative sensitivity to deeper tissue but reduces the number of photons reaching the detector. The commonly used long-channel separation of about 30–40 mm in adults is a design heuristic and cannot serve as a fixed depth or a standard applicable to all ages.

Brigadoi and Cooper used multilayer head optical simulations and, under the setting that short-channel brain sensitivity relative to standard channels does not exceed 5%, estimated optimal short separations of 8.4 mm for typical adults and 2.15 mm for term neonates, with differences across head regions (Brigadoi & Cooper, 2015, Neurophotonics). These are model-conditional results, not universal settings for all real individuals.

### 5. Physiological confounds and task statistical models

A simplified general linear model (GLM):

$$
y(t)=\sum_k\beta_k x_k(t)+\sum_m\gamma_m s_m(t)+D(t)\alpha+e(t).
$$

$y$ is the channel hemoglobin time series; $x_k$ are task regressors (for example, event timing convolved with an assumed hemodynamic response function, HRF); $s_m$ are short-separation or synchronized physiological covariates; $D$ is a drift term; $e$ is the residual. Task effects are expressed by the model coefficients $\beta_k$.

Short-separation regression aims to reduce superficial components rather than precisely separate all brain and non-brain signals. Spatial mismatch between short and long channels can leave residual interference, and regressors may also contain task-related brain signals. Statistical inference must address temporal correlation and multiple comparisons (Yücel et al., 2021, Neurophotonics, §§3.4–3.5; Tachtsidis & Scholkmann, 2016, Neurophotonics).

## Implementation workflow and key parameters

### Acquisition design

1. Define the target brain regions, task/rest timing, control conditions, confound monitoring, and whether online feedback is used.
2. Configure light sources, detectors, and multi-distance channels; record each probe position, geometry, and wavelength; perform individual coordinate registration when spatial interpretation is needed.
3. Check optical contact, light shielding, hair interference, instrument saturation, and dynamic range.
4. Synchronize task, behavior, and applicable physiological information such as heart rate and respiration; save raw optical data.

### Data processing and parameter recording

| Stage | Operations and parameters |
| --- | --- |
| Optical configuration | Device model, operating mode, source wavelengths (nm), power or irradiance, channel geometry (mm), sampling rate (Hz) |
| Quality check | Low light, saturation, missing wavelengths, coupling stability; save actual thresholds, rejection reasons, and proportion of valid channels |
| Motion handling | Distinguish transient spikes from baseline shifts; state detection thresholds, correction algorithms, or trial-exclusion criteria |
| Optical conversion | Baseline, logarithmic definition, extinction coefficients and DPF, units |
| Physiological deconfounding | Superficial regressors, synchronized physiological variables, filter bands, and temporal-correlation handling |
| Functional analysis | HRF model, GLM contrasts, block-averaging time windows, and multiple-comparison methods |
| Single-trial BCI | Window length, update rate, normalization, feature selection, training/test split, decision and feedback rules |

The workflow follows (Yücel et al., 2021, Neurophotonics) and (Naseer & Hong, 2015, Front Hum Neurosci). Selection of filtering and motion-correction methods must verify that the target response is not excessively suppressed. There is no uniform frequency band, sampling rate, or decision window applicable to all tasks.

### Data exchange and maintenance

SNIRF (Shared Near Infrared Spectroscopy Format) is a data format defined by the fNIRS community and supports multiple NIRS instrument routes. Measurement lists, time, probe positions, wavelengths, and events should be saved, along with the actual format version, rather than storing only processed concentrations or classification features (SfNIRS, SNIRF Specification).

## Performance evaluation and quality control

Instrumentation, spatial sensitivity, physiological interpretation, and control effectiveness should be evaluated separately; performance at one level should not substitute for another.

| Level | Suggested evaluation | Not sufficient to prove |
| --- | --- | --- |
| Optical acquisition | Noise, saturation rate, proportion of valid channels, contact stability | That the optical signal comes from brain tissue |
| Spatial sensitivity | Light-propagation model, probe registration error, superficial and deep contributions | That channel spacing is spatial resolution |
| Physiological response | Control tasks, short-distance and systemic covariates, response repeatability | That a significant response necessarily originates from neural activity |
| BCI | Independent testing, confusion matrix, rejection, false triggers, latency | Clinical functional improvement in patients |

Systemic physiological changes can make absent brain responses appear as activation or mask genuine responses. Guard against both false positives and false negatives rather than only seeking statistically significant HbO increases (Tachtsidis & Scholkmann, 2016, Neurophotonics).

Channel/feature selection, regression fitting, normalization, and model selection for BCI should all be performed in the calibration or training set. During cross-validation, data-driven steps belong inside the training folds; adjacent overlapping windows should be split with their parent trials or sessions, and online processing cannot use future samples (Yücel et al., 2021, Neurophotonics, BCI reporting).

It is recommended to report the numbers of enrolled participants, actual acquisitions, recordings after quality control, and final decoded samples; also give results including all recordings and under prespecified exclusion criteria to detect selection bias caused by signal quality. The rapid motor-imagery study by Kothe et al. provides a direct example of this issue (Kothe et al., 2024, Front Neuroergon).

## Relationship to brain–computer interfaces

### Unimodal and hybrid decoding

fNIRS can use tasks such as mental arithmetic and motor imagery to modulate hemodynamic features. Common inputs include time-window means, slopes, and multichannel spatial patterns. Hemodynamic responses have physiological delays; instrument sampling rate is not equivalent to effective control speed (Naseer & Hong, 2015, Front Hum Neurosci).

EEG-fNIRS hybrid BCI can fuse the two types of observations at the feature or decision level, but must handle different time scales, synchronization, and covarying physiological confounds; EEG, fNIRS, and fusion baselines should be compared separately on the same tasks and test data (Shin et al., 2017, IEEE TNSRE).

### Control metrics

End-to-end latency includes physiological response, feature accumulation, processing, decision, and feedback. For asynchronous BCI, the false-trigger frequency in the no-control state should be reported; balanced binary classification accuracy alone cannot reflect continuous-control usability.

Task-specific single-trial accuracy can be defined as $N_{\mathrm{correct}}/N_{\mathrm{test}}$, with the handling of rejection/timeouts reported. If information transfer rate is computed, the total time per decision and assumptions about class/error probabilities must be specified; optical sampling interval should not be used as the decision interval.

## Representative studies and reproduction information

### 1. Online mental-arithmetic control with prefrontal fNIRS

(Schudlo & Chau, 2014, J Neural Eng): 10 participants without motor impairment, dual-wavelength FD-NIRS, nine prefrontal measurement positions, using mental arithmetic and rest to control letter selection on a scanning on-screen keyboard. Overall online classification accuracy was 77.4% ± 10.5% (original abstract convention). This is state-classification performance, not letter-selection accuracy or clinical benefit in patients.

Verification scope: publisher and PubMed abstracts; full text that could be verified item by item was not obtained; decision window, model hyperparameters, dispersion definition, and code remain to be added.

### 2. Open EEG-NIRS hybrid BCI data

(Shin et al., 2017, IEEE TNSRE) provides left/right hand motor-imagery, mental-arithmetic/rest data, as well as motion interference and physiological recordings. Research-group data portal: <https://doc.ml.tu-berlin.de/hBCI/>.

The NEMAR data catalog for Experiment A records 29 participants, a NIRScout device, 14 sources and 16 detectors forming 36 NIRS channels, sampling rate 12.5 Hz (catalog v1.0.1). The Experiment B catalog also records 29 participants; the two experiments should not be simply merged as 58 independent individuals. Data catalogs:

- A: <https://nemar.org/dataset/nm000267?v=v1.0.1>
- B: <https://nemar.org/dataset/nm000268?v=v1.0.1>

Reproduction requires checking event definitions, modality synchronization, session splits, and data versions; first validate each modality independently, then compare fusion. Abstracts, official research-group documentation, and data catalogs were verified; no actual download and rerun was performed, and no classification results without item-by-item verification are reported.

### 3. Limiting evidence from high-density fNIRS rapid motor imagery

(Kothe et al., 2024, Front Neuroergon) used a device with more than 3000 channels to study 2 s left/right hand motor imagery and evaluated multiple decoding methods. After excluding participants whose motor-cortex probes had almost no contact, the best method reached 59.1% ± 6.7%; including all recorded sessions, it was 54.7% ± 7.6% (statistical expression as in the original abstract).

The two results have different inclusion conditions and are not a comparison between devices. The study shows that a high channel count does not guarantee reliable rapid decoding; hair and probe fitting and sample exclusion may affect overall performance. The 2 s is task duration and cannot be treated directly as end-to-end control latency. Publisher abstracts and accessible results/discussion excerpts were verified; dispersion definitions and all hyperparameters were not verified table by table.

## Applicability limits and failure conditions

- **Physiological non-uniqueness:** Changes in HbO/HbR may arise from physiological processes other than neural activity.
- **Spatial coverage:** Sensitivity to deep brain tissue is limited; individual geometry and optical properties affect localization, and no fixed probing depth can be promised (Strangman et al., 2013, PLoS One).
- **Temporal scale:** Not suitable for directly measuring action potentials or rapid electrophysiological oscillations; decision speed is limited by the physiological response.
- **Recording accessibility:** Hair, probe pressure, head motion, and poor contact can cause non-random missing data.
- **Safety and translation:** Light-source irradiance must be checked against device and applicable standards; classification experiments in healthy people do not replace clinical effectiveness.

To be supplemented: independent validation of age- and wavelength-related empirical DPF models, complete numerical methods for FD/TD inversion, evidence for long-term closed-loop use in target patients, and specific optical safety standards. Unverified details are not filled in as default parameters.

## Related nodes

Electrode localization and image registration (conceptually related to spatial registration, but optical probes and electrodes have different geometries); EEG source localization (fusion of optical and electrophysiological data requires separate observation models for each). Archive names are unconfirmed, so no wikilinks are generated.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Scholkmann et al., 2014, Neuroimage) | Scholkmann F et al. A review on continuous wave functional near-infrared spectroscopy and imaging instrumentation and methodology | 85 Pt 1:6–27 | <https://pubmed.ncbi.nlm.nih.gov/23684868/> | Methodological review | Abstract and publisher-accessible content; instrumentation and CW measurement framework; full text not verified formula by formula |
| (Yücel et al., 2021, Neurophotonics) | Yücel MA et al. Best practices for fNIRS publications | 8:012101 | <https://doi.org/10.1117/1.NPh.8.1.012101> | Society reporting recommendations | Full text §§3.3–3.5, BCI analysis recommendations; not a mandatory standard, errata not checked item by item |
| (Tachtsidis & Scholkmann, 2016, Neurophotonics) | Tachtsidis I, Scholkmann F. False positives and false negatives in functional near-infrared spectroscopy: issues, challenges, and the way forward | 2016 | <https://pmc.ncbi.nlm.nih.gov/articles/PMC4791590/> | Methodological review | Abstract and accessible full text; systemic physiological confounds, false positives and false negatives |
| (Strangman et al., 2013, PLoS One) | Strangman GE, Li Z, Zhang Q. Depth Sensitivity and Source-Detector Separations for Near Infrared Spectroscopy Based on the Colin27 Brain Template | 2013:e66319 | <https://doi.org/10.1371/journal.pone.0066319> | Original simulation study | Abstract and accessible full-text excerpts; depth sensitivity in a single adult template |
| (Brigadoi & Cooper, 2015, Neurophotonics) | Brigadoi S, Cooper RJ. How short is short? Optimum source–detector distance for short-separation channels in functional near-infrared spectroscopy | 2015 | <https://pmc.ncbi.nlm.nih.gov/articles/PMC4478880/> | Original simulation study | Abstract and model excerpts; 5% condition and age differences |
| (Naseer & Hong, 2015, Front Hum Neurosci) | Naseer N, Hong KS. fNIRS-based brain-computer interfaces: a review | 9:3 | <https://doi.org/10.3389/fnhum.2015.00003> | Review | Abstract and accessible full text; tasks, features, and latency |
| (Schudlo & Chau, 2014, J Neural Eng) | Schudlo LC, Chau T. Dynamic topographical pattern classification of multichannel prefrontal NIRS signals: II. Online differentiation of mental arithmetic and rest | 11:016003 | <https://doi.org/10.1088/1741-2560/11/1/016003> | Original online study | Abstract; task, participant count, online classification |
| (Shin et al., 2017, IEEE TNSRE) | Shin J et al. Open Access Dataset for EEG+NIRS Single-Trial Classification | 2017 | <https://doi.org/10.1109/TNSRE.2016.2628057> | Original research and dataset | Abstract, project homepage, and NEMAR catalog v1.0.1; not run |
| (Kothe et al., 2024, Front Neuroergon) | Kothe C, Hanada G, Mullen S, Mullen T. On decoding of rapid motor imagery in a diverse population using a high-density NIRS device | 5:1355534 | <https://doi.org/10.3389/fnrgo.2024.1355534> | Original research | Abstract and results/discussion excerpts; full-sample and post-quality-control performance |
| (SfNIRS, SNIRF Specification) | Society for functional Near Infrared Spectroscopy / community. Shared Near Infrared Spectroscopy Format Specification | Online specification, verified 2026-12-08 | <https://fnirs.github.io/snirf/> | Official technical specification | Format purpose and supported types; specific version not locked |
