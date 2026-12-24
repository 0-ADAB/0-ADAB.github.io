---
publish: true
aliases:
  - ΔHbO
  - ΔHbR
  - ΔHbO₂
  - ΔHHb
  - Hemoglobin concentration changes
  - hemoglobin concentration changes
title: Concentration Changes in Oxyhemoglobin and Deoxyhemoglobin
description: Describes the physiological origins, optical conversion models, units, confounders, and fNIRS brain–computer interface applications of cerebral blood-oxygen-related concentration changes.
created: 2026-12-18T17:59:47.030Z
---

# Concentration Changes in Oxyhemoglobin and Deoxyhemoglobin

> **One-sentence definition:** Concentration changes in oxyhemoglobin (HbO₂/HbO) and deoxyhemoglobin (HbR/HHb) are hemodynamic representations of temporal changes in tissue blood oxygenation and blood content; functional near-infrared spectroscopy (fNIRS) typically estimates concentration changes relative to baseline from multiwavelength light attenuation changes rather than directly measuring neural firing. (Scholkmann et al., 2014, NeuroImage; Yücel et al., 2021, Neurophotonics)

## Quick Understanding

Oxyhemoglobin and deoxyhemoglobin have different absorption spectra for near-infrared light. A light source and detector on the scalp can measure light intensity after scattering and absorption in head tissue, and an optical model can be used to estimate concentration changes in the two hemoglobin species. In many task studies of healthy people, neural-activity-related increases in local blood supply are accompanied by an increase in HbO and a decrease in HbR, but this pattern is not sufficient to establish neural activation; skin blood flow, systemic blood pressure, respiration, and cerebrovascular regulation can also produce similar changes. (Scholkmann et al., 2014, NeuroImage; Tachtsidis & Scholkmann, 2016, Neurophotonics)

This node focuses on relative concentration changes in functional brain observations and also considers their physiological meaning and main measurement models; it does not bring the full methodological systems of fNIRS imaging, cerebral tissue oximetry, or BOLD MRI into the same node.

## Signal Sources and Formation Mechanisms

### Hemoglobin States and Cerebral Hemodynamics

Hemoglobin binds oxygen to form HbO₂ and releases oxygen to form HbR. Under the approximation that only these two hemoglobin species are present, total hemoglobin concentration (HbT) can be defined as:

$$
c_{\mathrm{HbT}}=c_{\mathrm{HbO_2}}+c_{\mathrm{HbR}}
$$

Thus $\Delta c_{\mathrm{HbT}}=\Delta c_{\mathrm{HbO_2}}+\Delta c_{\mathrm{HbR}}$. When blood hemoglobin concentration, hematocrit, and the observed volume are relatively stable, changes in HbT can serve as a correlate of local blood-volume changes; HbT is not an uncalibrated absolute cerebral blood volume. Tissue oxygen saturation, by contrast, involves the ratio of absolute concentrations of the two hemoglobin species, not the ratio of their relative concentration changes. (Scholkmann et al., 2014, NeuroImage)

Neural-activity-induced local vascular responses can alter cerebral blood flow (CBF), cerebral blood volume (CBV), and the cerebral metabolic rate of oxygen (CMRO₂). If the increase in oxygen supply predominates over the increase in oxygen consumption, an increase in HbO and a decrease in HbR are usually observed. However, observing this pattern cannot uniquely identify the neural activity or vascular mechanism that produced the change. (Tachtsidis & Scholkmann, 2016, Neurophotonics; Naseer & Hong, 2015, Front Hum Neurosci)

### Light Absorption and Scattering

Near-infrared light undergoes multiple scattering and absorption as it propagates through the scalp, skull, cerebrospinal fluid, and brain tissue. The light received by the detector does not follow a single geometric ray; different wavelengths, source–detector distances, and tissue structures produce different spatial sensitivities. HbO₂ and HbR have different molar extinction spectra, so multiwavelength attenuation differences can be used to estimate changes in the two. If other absorbing components and scattering changes are not accounted for by the model, they may also introduce error. (Scholkmann et al., 2014, NeuroImage; Yücel et al., 2021, Neurophotonics)

### Modified Beer–Lambert Law

Continuous-wave (CW) fNIRS commonly uses the modified Beer–Lambert law (MBLL). When conditions such as scattering and optical coupling are approximately constant, taking decadic optical density as an example:

$$
\Delta OD_\lambda(t)=-\log_{10}\frac{I_\lambda(t)}{I_{\lambda,0}}
$$

$$
\Delta OD_\lambda=L_\lambda
\left[\epsilon_{\mathrm{O},\lambda}\Delta c_{\mathrm{HbO_2}}+
\epsilon_{\mathrm{R},\lambda}\Delta c_{\mathrm{HbR}}\right],
\qquad L_\lambda=d\,DPF_\lambda
$$

$I_\lambda$ is the measured light intensity at wavelength $\lambda$, and $I_{\lambda,0}$ is the baseline light intensity; $\Delta OD$ is dimensionless; $d$ is the source–detector distance (cm), $DPF$ is the dimensionless differential pathlength factor, and $L$ is the effective path length (cm); if $\epsilon$ is expressed in $\mathrm{M}^{-1}\mathrm{cm}^{-1}$, the concentration change is expressed in M. When natural-log attenuation is used, the decadic extinction coefficient must be multiplied by $\ln 10$, or an absorption coefficient defined accordingly must be used. (Delpy et al., 1988, Phys Med Biol; Scholkmann et al., 2014, NeuroImage; Stute et al., 2025, Neurophotonics)

For $m\ge 2$ wavelengths, let $\mathbf y$ be the vector of optical density changes, $\mathbf x=(\Delta c_{\mathrm{HbO_2}},\Delta c_{\mathrm{HbR}})^\top$, and each row of $\mathbf A$ be $L_\lambda(\epsilon_{\mathrm O,\lambda},\epsilon_{\mathrm R,\lambda})$; then

$$
\mathbf y=\mathbf A\mathbf x+\boldsymbol\eta
$$

where $\boldsymbol\eta$ is the measurement and model residual. If $\mathbf A$ has full column rank, the least-squares solution $\hat{\mathbf x}=\mathbf A^+\mathbf y$ can be used, where $\mathbf A^+$ is the pseudoinverse. This is a mathematical result of the model above and does not eliminate systematic bias caused by tissue heterogeneity, wavelength-dependent differences in sensitive volumes, or changes in scattering. If the effective columns of the two extinction spectra are approximately collinear, the concentration estimates are more sensitive to noise. (Scholkmann et al., 2014, NeuroImage; Stute et al., 2025, Neurophotonics)

## Signal Characteristics and Representation

### Amplitude and Units

| Quantity | Unit and meaning |
| --- | --- |
| Light intensity $I$ | Detector counts, power, or instrument-dependent units; the actual optical observation |
| $\Delta OD$ | Dimensionless; logarithmic attenuation relative to baseline |
| $\Delta c_{\mathrm{HbO_2}}$, $\Delta c_{\mathrm{HbR}}$ | M, mM, or μM; relative concentrations estimated under a specified optical model |
| $\Delta c_{\mathrm{HbT}}$ | Same units as the concentrations above; the sum of the two |
| Concentration–pathlength product | μM·mm and similar units; a representation that may be used when the corresponding pathlength correction is not applied, and cannot be treated as concentration |
| Tissue oxygen saturation | A percentage expressed as $100c_{\mathrm{HbO_2}}/c_{\mathrm{HbT}}$ under appropriate absolute concentration estimates |

(Scholkmann et al., 2014, NeuroImage; Stute et al., 2025, Neurophotonics)

Ordinary single-distance CW readings mainly support relative changes; absolute tissue oxygen saturation cannot be obtained merely from two concentration curves normalized to zero at baseline. Frequency-domain (FD) and time-domain (TD) methods exploit additional information about light propagation and can estimate absorption, scattering, and absolute concentrations under appropriate models and calibration conditions; they also do not unconditionally yield absolute oxygenation values of true brain tissue. (Yücel et al., 2021, Neurophotonics; Stute et al., 2025, Neurophotonics)

### Temporal Characteristics

Hemodynamic responses typically have delays and durations on the order of seconds and vary with task, brain region, vascular state, and individual. The optical sampling rate can be faster than this response, but a high sampling rate does not equal millisecond-scale resolution of neural activity. Cardiac, respiratory, and low-frequency systemic hemodynamic fluctuations also enter the readout; frequency-domain filtering cannot reliably separate all confounds that overlap in frequency with the task response. (Tachtsidis & Scholkmann, 2016, Neurophotonics; Naseer & Hong, 2015, Front Hum Neurosci)

### Spatial Scale and Levels of Representation

A source–detector channel represents the weighted optical sensitivity of a volume of tissue, not the independent hemoglobin concentration at a single point. Source–detector distance, wavelength, head-tissue thickness, array coverage, and reconstruction model jointly determine sensitivity to brain regions. Conventional adult scalp fNIRS mainly observes superficial cortex with sufficient optical sensitivity; the measurability of deep nuclei cannot be inferred from the number of channels or the midpoint coordinates of channels. (Yücel et al., 2021, Neurophotonics; Scholkmann et al., 2014, NeuroImage)

Common derived representations include concentration time series relative to a specified baseline, time-window means and slopes, peaks, task regression coefficients, and spatial patterns. Functional statistical maps and classification labels are further inferential outputs and cannot be equated with raw light-intensity or concentration readings. (Naseer & Hong, 2015, Front Hum Neurosci)

## Observation Conditions and Confounders

### Acquisition Conditions

The CW/FD/TD mode, actual wavelengths, source–detector distances, sampling rate, light-intensity quality, extinction coefficients, DPF values, and concentration units should be specified. DPF varies with wavelength, age, and tissue optical properties; it cannot be assumed that a single constant applies to all populations. Concentration conversion may cease to be valid when low light intensity or detector saturation is recorded. (Scholkmann et al., 2014, NeuroImage; Yücel et al., 2021, Neurophotonics)

| Factor | Effect on the observed quantity |
| --- | --- |
| Scalp and extracranial blood flow | May produce substantial HbO/HbR changes; task correlation cannot prove a brain origin. |
| Respiration, arterial carbon dioxide, blood pressure, and autoregulation | Can alter cerebral and extracranial blood flow, producing real changes that do not originate from target neural sources. |
| Cardiac pulsation and vasomotion | Add periodic or slow fluctuating components that may overlap with the analysis band. |
| Probe motion, hair, and contact changes | Alter optical coupling and cause spikes, step changes, or slow drifts. |
| Pathlength and spectral model errors | Cause amplitude bias and crosstalk between the two hemoglobin species. |
| Denoising, filtering, baseline, and regression | May reduce confounds, but may also remove target components or alter response shape. |

(Tachtsidis & Scholkmann, 2016, Neurophotonics; Yücel et al., 2021, Neurophotonics)

Short-separation channels enhance sensitivity to superficial tissue and can serve as a reference for regressing extracranial components from longer channels; the superficial sensitive ranges of short and long channels are still not completely identical, so complete elimination of confounds cannot be guaranteed. Where necessary, auxiliary recordings such as heart rate, respiration, and blood pressure, together with appropriate experimental designs, are used. (Yücel et al., 2021, Neurophotonics)

## Relationship to Brain–Computer Interfaces

fNIRS BCI can map predefined task-evoked HbO/HbR features to discrete commands. For example, prefrontal concentration patterns during mental arithmetic and rest can encode a binary choice; motor-imagery studies also use hemodynamic features from sensorimotor areas. Existing studies have classified using means, slopes, peaks, or combinations of the two hemoglobin species. The choice of HbO or HbR and the time window must be based on the same data and independent validation; one cannot assume that a particular component always carries more information. (Naseer & Hong, 2015, Front Hum Neurosci; Naseer et al., 2014, Exp Brain Res)

Online use must account for the hemodynamic response time, feature window, and processing delay. Decoding accuracy can be affected by systemic physiological changes that accompany the task; if the research goal is brain-based control, it must be verified that classification does not mainly rely on nontarget cues such as scalp blood flow, movement, or respiration. Classification of predefined tasks is not unconstrained thought reading. (Tachtsidis & Scholkmann, 2016, Neurophotonics; Naseer & Hong, 2015, Front Hum Neurosci)

## Key Studies and Evidence

| Study | Subjects and conditions | Results and boundaries |
| --- | --- | --- |
| (Delpy et al., 1988, Phys Med Biol) | Studies of tissue optical pathlength through light time-of-flight measurements | Provided the methodological basis for estimating pathlength in scattering tissue; not a BCI performance study. |
| (Scholkmann et al., 2014, NeuroImage) | Review of CW fNIRS instrumentation and methods | Summarizes concentration conversion, optical assumptions, and measurement limitations. |
| (Naseer et al., 2014, Exp Brain Res) | Online binary decision making with a prefrontal mental-task/rest paradigm | Demonstrated encoding of yes/no via task-related fNIRS features; does not establish efficacy for free semantics or patient communication. |
| (Tachtsidis & Scholkmann, 2016, Neurophotonics) | Review of studies on physiological confounds and false positives/false negatives | Pointed out that task-evoked systemic physiological changes may mimic or mask neurovascular responses. |
| (Yücel et al., 2021, Neurophotonics) | Reporting guidelines for fNIRS studies | Provides reporting requirements for devices, concentration conversion, superficial interference control, and so on; not a performance validation of a particular classifier. |

## Applicability Limits and Interpretive Boundaries

- HbO/HbR are concentration representations related to blood oxygenation and content; they cannot alone be used to infer action potential rate, excitation/inhibition, or absolute CBF or CMRO₂.
- Concentration changes depend on optical pathlength, baseline, and the sensitive tissue range. μM values from different devices or populations may not be directly comparable.
- An increase in HbO accompanied by a decrease in HbR is not sufficient for neural activation; the absence of this pattern cannot exclude local neural activity either.
- Absolute oxygen saturation, HbT, cerebral blood volume, and BOLD MR signals each have different measurement definitions and cannot substitute for one another.
- Task classification, online control, and actual functional benefit to patients in BCI must be validated separately.

(Scholkmann et al., 2014, NeuroImage; Tachtsidis & Scholkmann, 2016, Neurophotonics; Yücel et al., 2021, Neurophotonics; Naseer & Hong, 2015, Front Hum Neurosci)

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Scholkmann et al., 2014, NeuroImage | Scholkmann et al. (2014). A review on continuous wave functional near-infrared spectroscopy and imaging instrumentation and methodology. | NeuroImage 85:6–27 | https://pubmed.ncbi.nlm.nih.gov/23684868/ | Review | Optical models, units, and conditions; abstract and relevant excerpts from the published main text. |
| Delpy et al., 1988, Phys Med Biol | Delpy et al. (1988). Estimation of optical pathlength through tissue from direct time of flight measurement. | Phys Med Biol 33:1433–1442 | https://doi.org/10.1088/0031-9155/33/12/008 | Original methodological research | Optical pathlength in scattering tissue; bibliographic information and abstract entry. |
| Stute et al., 2025, Neurophotonics | Stute et al. (2025). The fNIRS glossary project: a consensus-based resource for functional near-infrared spectroscopy terminology. | Neurophotonics 12:027801 | https://pmc.ncbi.nlm.nih.gov/articles/PMC12007957/ | Terminology consensus | MBLL, DPF, and absorption-coefficient conventions; relevant main-text excerpts. |
| Tachtsidis & Scholkmann, 2016, Neurophotonics | Tachtsidis & Scholkmann (2016). False positives and false negatives in functional near-infrared spectroscopy: issues, challenges, and the way forward. | Neurophotonics 3:031405 | https://pmc.ncbi.nlm.nih.gov/articles/PMC4791590/ | Review | Systemic and extracranial physiological confounds; abstract and relevant main-text excerpts. |
| Yücel et al., 2021, Neurophotonics | Yücel et al. (2021). Best practices for fNIRS publications. | Neurophotonics 8:012101 | https://pmc.ncbi.nlm.nih.gov/articles/PMC7793571/ | Professional guideline | Instrument parameters, concentration conversion, short-channel regression; relevant main-text excerpts. |
| Naseer & Hong, 2015, Front Hum Neurosci | Naseer & Hong (2015). fNIRS-based brain-computer interfaces: a review. | Front Hum Neurosci 9:3 | https://doi.org/10.3389/fnhum.2015.00003 | Review | BCI features and task/hemodynamic limitations; relevant excerpts from the open-access main text. |
| Naseer et al., 2014, Exp Brain Res | Naseer, Hong, Hong (2014). Online binary decision decoding using functional near-infrared spectroscopy for the development of brain-computer interface. | Exp Brain Res 232:555–564 | https://doi.org/10.1007/s00221-013-3764-1 | Original research | Online binary task mapping; abstract, without filling in unverified performance values. |
