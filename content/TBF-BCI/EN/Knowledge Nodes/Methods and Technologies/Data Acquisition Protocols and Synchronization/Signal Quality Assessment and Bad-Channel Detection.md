---
publish: true
aliases:
  - Signal quality assessment
  - Signal quality control
  - Bad channel detection
  - Noisy channel detection
  - EEG quality control
  - QC
title: Signal Quality Assessment and Bad-Channel Detection
description: Establishes quality assessment methods for neural recordings spanning acquisition integrity through the validity of channels, time segments, and task features; explains amplitude, noise, spatial prediction, electrode bridging, and modality-specific metrics; and validates the reliability of bad-channel determination and the boundaries of online degradation.
created: 2026-12-19T06:26:14.977Z
---

# Signal Quality Assessment and Bad-Channel Detection

> **In one sentence:** Signal quality assessment and bad-channel detection use device status, raw signal integrity, amplitude and spectral statistics, spatial consistency, and modality-specific physical indicators to identify unusable or suspect recording channels and time intervals, providing traceable quality information for acquisition error correction, subsequent artifact handling, and reliable BCI decoding; bad-channel determination depends on recording conditions and the analysis task and does not yield an absolute physiological ground truth from any single metric (Bigdely-Shamlo et al., 2015, Front Neuroinform; Nolan et al., 2010, J Neurosci Methods).

## Quick understanding

When an EEG electrode detaches, the signal may go flat, saturate, show irregular jumps, or be dominated by mains interference. Another electrode may, because of conductive medium bridging, record almost the same waveform as a neighboring electrode—appearing perfectly clean on the surface while losing independent spatial information. Looking only at amplitude magnitude or inter-channel correlation cannot reliably identify all problems.

Quality assessment should therefore proceed at multiple levels: first, check whether the data were actually acquired completely and whether units and channel identities are correct; second, determine whether the signal in each channel and time segment is suitable for the specific purpose; finally, check whether the quality rules preserve the neural features that are genuinely needed. A quality flag is a detection result, whereas interpolation, rejection, recalibration, or online stop control are downstream decisions; the two must not be conflated.

## Method objectives and applicable conditions

### 1. Inputs, outputs, and knowledge boundaries

Inputs are raw neural data, sampling rate, physical units, device dynamic range, reference and channel locations, hardware status, timestamps, and task information, and may include impedance, electrode contact status, EOG, EMG, motion sensors, empty-room recordings, or dedicated calibration references. Outputs include channel-level status, interval-level quality masks, triggering reasons, metric values and thresholds, detector version, confidence/uncertainty, manual review, and a quality summary.

| Level | Quality object | Main checks |
| --- | --- | --- |
| Acquisition integrity | Samples, data packets, timestamps, device | Loss, duplication, clock resets, saturation, units and channel mapping |
| Channel | A given electrode, sensor, or signal path | Flatness, noise, contact failure, abnormal spatial relationships |
| Time interval | A segment of continuous data or an epoch | Transient artifacts, intermittent failure, common-mode contamination |
| Task features | Power, ERP, phase, firing rate, etc. | Statistical precision, preservation of neural information, and task confounding |
| Decoding system | Current input and control state | Effective coverage, distribution shift, rejection, recovery |

A bad electrode and a bad channel are not synonyms: one electrode can participate in multiple differential recording channels; a reference electrode or shared amplifier failure can affect all channels. Persistent channel abnormality and short-lived artifacts should also be flagged separately. The "bad-channel interpolation" and "trial rejection" nodes discuss subsequent repair and removal; this node focuses on detection evidence, quality status, and evaluation, and does not repeat the derivation of interpolation methods.

### 2. Signal quality must be defined relative to the measurement objective

EEG motor imagery focuses on the spatial/frequency-band structure of rhythms; ERP focuses on the measurement precision of specific time-locked potentials; high-frequency ECoG or EMG analysis requires preserving a bandwidth different from conventional low-frequency EEG; MEG, fNIRS, and intracortical spike recordings have different physical observations and noise mechanisms. Applying low-frequency EEG high-frequency noise rules to high-gamma ECoG may erroneously remove genuine targets. Mixing additional physiological channels into EEG spatial outlier detection can also cause misjudgment because of differences in amplitude, frequency band, and source structure.

Quality metrics describe usability under the current recording conditions; they do not diagnose a participant's neural function. A high-quality but task-indistinguishable recording and a low-quality recording are two different situations. High classification accuracy may also arise from eye movements, muscle activity, or device artifacts and cannot by itself demonstrate neural data quality.

## Basic principles

### 1. Measurement chain and fault models

A simplified continuous electrophysiological observation can be written as

$$
x_c[n]=g_c[n](s_c[n]-r[n])+b_c[n]+\eta_c[n],
$$

where $s_c$ is the target position-related potential, $r$ is the reference, $g_c$ is the effective gain or contact-related response, $b_c$ is the offset, and $\eta_c$ is instrument, physiological, or environmental contamination. Actual acquisition may also involve saturation, quantization, nonlinearity, frequency response, and spatial mixing, so this equation serves only to locate fault types.

| Abnormality mechanism | Possible observed manifestation | Situation prone to misjudgment |
| --- | --- | --- |
| Disconnection/packet loss | Flatness, NaN, repeated counts, gaps | Genuinely low-amplitude physiological state, device fill values |
| Saturation or clipping | Continuous extremum plateau, waveform truncation | Normal large-amplitude events reaching local extrema |
| Contact change | Baseline jumps, slow drift, broadband noise | Genuine slow potentials, movement-related activity |
| Mains/electromagnetic interference | Narrowband peaks and harmonics, globally synchronized contamination | Target high-frequency rhythm close to the mains frequency |
| Electrode bridging | Channel pair nearly identical, low differential variance | Nearby genuine common source, duplicated digital channels |
| Reference failure | Common noise across channels, abnormal correlation | Genuine global brain activity, reference transformation |
| Unit drift | Waveform, count, and sorting quality changing over time | Genuine tuning changes or resting periods |

Fault mechanisms and observed symptoms are not in one-to-one correspondence. A detector outputting a certain suspicious state cannot automatically identify all physical causes. In particular, average referencing may change the appearance of abnormalities, so quality checks under the original reference should be preserved.

### 2. Impedance, contact, and amplifier conditions

The electrode–skin interface can have a complex impedance $Z_e(f)$ and is not a pure resistance constant across all frequencies. If the potential is read with input impedance $Z_{\rm in}$ in a minimal voltage-divider model, then

$$
V_{\rm in}=V_s\frac{Z_{\rm in}}{Z_{\rm in}+Z_e}.
$$

When $|Z_{\rm in}|\gg |Z_e|$ and other conditions are appropriate, amplitude attenuation is small; this does not guarantee that noise, common-mode rejection, contact stability, or skin potentials meet requirements. Thermal noise, input current, impedance imbalance, movement, and electrode material can all affect the recording. The frequency and method of impedance measurement and the device input structure must be specified.

Kappenman and Luck compared high- and low-impedance electrodes simultaneously in an oddball task and found higher low-frequency noise at high-impedance sites, especially in warm, humid conditions, and that more trials were needed to obtain a significant P3 amplitude effect; filtering and artifact rejection only partially mitigated this (Kappenman & Luck, 2010, Psychophysiology). This result does not support applying a single kΩ threshold to all wet, dry, and active electrodes. Low impedance also cannot rule out conductive medium bridging or incorrect channel connections.

### 3. Integrity, flatness, and saturation

First check device counts and the sample time series rather than looking only at the waveform. Let the expected sample count be $N_{\rm expected}$ and the actual count of unique valid samples be $N_{\rm valid}$; then

$$
r_{\rm missing}=1-\frac{N_{\rm valid}}{N_{\rm expected}}.
$$

This is meaningful only when the expected count range is clearly defined. A device stopping recording does not mean the physiological signal is zero; if packets are lost and then zero-filled by software, the original missing mask must be preserved. Check for NaN, Inf, abnormal values, out-of-order samples, repeated sample blocks, and unit conversions.

Define the peak-to-peak amplitude within window $W$ as

$$
A_{\rm ptp}(c,W)=\max_{n\in W}x_c[n]-\min_{n\in W}x_c[n].
$$

Below a given threshold and persisting for a certain duration can indicate flatness or near-flatness; above the threshold can suggest large-amplitude abnormality. However, the flatness threshold must account for ADC quantization and normal low-amplitude signals, and the large-amplitude threshold must be determined using actual units, recording modality, and frequency band. Saturation should be further examined by checking whether raw digital counts remain at the ADC's attainable upper or lower limits over time, the clipping shape, and hardware overload flags; after filtering and unit conversion, the clipping boundary may no longer be obvious.

The adjacent difference $d[n]=x[n]-x[n-1]$ can be used to check for persistently small changes, abnormal jumps, and repeated values. Note that a point-by-point difference threshold is completely different from a windowed peak-to-peak value: a slow, large drift may have a large windowed peak-to-peak value but no large adjacent difference. MNE 1.13.2 `annotate_amplitude` is based precisely on consecutive sample differences and duration, rather than peak-to-peak detection sweeping fixed windows (MNE-Python, 1.13.2, annotate\_amplitude).

### 4. Robust amplitude scale and cross-channel outlier detection

For channels of the same type, let the amplitude scale of each channel over valid data be $a_c$, which may be the standard deviation or the interquartile range. An example of a robust cross-channel z-score is

$$
m=\operatorname{median}_c a_c,\quad
s_R=0.7413(Q_{0.75}(a)-Q_{0.25}(a)),\quad
z_c^R=\frac{a_c-m}{s_R}.
$$

0.7413 is a constant approximation for converting the IQR to a standard deviation under a Gaussian population. For $s_R=0$, very few channels, multimodal distributions, or cases in which most channels are contaminated simultaneously, the score may be unstable or fail. Degenerate handling must be documented; one must not mechanically turn all differences into extreme z-scores by using an infinitesimal denominator.

Similarly, a robust scale based on the median absolute deviation is

$$
\hat\sigma_{\rm MAD}=1.4826\operatorname{median}_n|x[n]-\operatorname{median}(x)|.
$$

Both are less sensitive to a small number of extreme values than the standard deviation, but neither guarantees that the same numerical value corresponds to the same signal-to-noise ratio across recordings. PREP uses robust amplitude outlier detection with a paper threshold of a robust z-score greater than 5; this threshold is an empirically chosen default under specific data-processing and channel-comparison conditions, not a physical constant of device failure (Bigdely-Shamlo et al., 2015, Front Neuroinform).

### 5. Spectral quality and mains noise

Let $P_c(f)$ be the one-sided power spectral density estimated with appropriate windowing, segmentation, and normalization. For continuous potentials in the same physical unit, its unit is typically amplitude squared/Hz. The band power is

$$
E_c(B)=\int_B P_c(f)df.
$$

An engineering narrowband noise index is

$$
R_{\rm line}=\frac{E_c(B_{\rm line})}{E_c(B_{\rm ref})},
$$

where $B_{\rm line}$ contains the actual mains frequency and allowable deviation, and $B_{\rm ref}$ is an explicitly defined reference band (which may be an adjacent background band or a wider band). The denominator should be positive, and band width, harmonic handling, window function, and FFT resolution all affect the value. If an adjacent narrowband background is used, bandwidth normalization should be considered to avoid meaningless ratios arising from differing band widths. This equation is a generic spectral-ratio illustration, not a dedicated fixed threshold of any particular software.

Three cases deserve attention: insufficient frequency resolution spreads narrowband energy; when all channels are equally contaminated by mains noise, relative channel outlier detection may appear entirely normal; and when the target neural band overlaps the interference, simply reducing line-noise power cannot demonstrate that neural components were preserved. For real high-frequency tasks, EMG references, the noise floor, and bandwidth requirements should also be considered.

### 6. PREP's multi-criterion bad-channel detection

The original PREP study organizes line-noise handling, robust referencing, and bad-channel detection, using multiple criteria for amplitude, correlation, spatial predictability, high-frequency noise, and unusable data (Bigdely-Shamlo et al., 2015, Front Neuroinform, Detecting noisy or outlier channels).

| Criterion | Operating conditions reported in the original paper | Interpretive limitations |
| --- | --- | --- |
| invalid/flat | Checks for NaN, long constant runs, or extremely small amplitude | Must be combined with acquisition and quantization |
| deviation | Robust z-score of a channel's robust amplitude >5 | May fail when most channels are abnormal simultaneously |
| correlation | Low-pass 50 Hz, default 1 s window; more than 1% of windows with the 98th percentile of absolute correlation with other channels below 0.4 | Low density, local activity, and reference differences can produce false positives |
| HF noise | Ratio of the MAD of the high-frequency residual to the low-frequency portion, then a cross-channel robust z-score, >5 | Not suitable for unconditional use on target high-frequency signals |
| RANSAC | Default ~25% candidate good channels; more than 40% of windows with prediction correlation <0.75 | Depends on locations, coverage, good channels, and randomness |
| low SNR | Fails both the correlation and high-frequency noise checks | Distinguishes noise from reference-induced abnormalities |

The original text mentions 5 s early in the RANSAC section but then explicitly states a default RANSAC window of 4 s, and the results figure caption also uses 4 s; this node preserves that discrepancy in the original wording and does not infer that all implementations share the same default. The examined PyPREP 0.10.0 and its development documentation have version-specific implementations and parameters; actual reproduction must fix the version and check the source code/API, and must not treat the MATLAB PREP paper configuration directly as Python defaults.

For the correlation criterion, one can use

$$
r_{cj}(W)=\frac{\sum_{n\in W}(x_c[n]-\bar x_c)(x_j[n]-\bar x_j)}
{\sqrt{\sum_{n\in W}(x_c[n]-\bar x_c)^2\sum_{n\in W}(x_j[n]-\bar x_j)^2}},
$$

and compute $q_c(W)=Q_{0.98}(\{|r_{cj}(W)|:j\ne c\})$. If the variance is zero, correlation is undefined; NaN must not be uniformly interpreted as no correlation. Quantifying the proportion of failing windows per channel helps distinguish local from persistent abnormalities.

Excessively high correlation can also be problematic. Common sources in adjacent EEG and average referencing mean that correlation is not evidence of independent neural connectivity; some local sources or edge electrodes may lack high correlation without being faulty. The original paper also notes that interpolation predictions at edge electrodes are less accurate and may be more likely to trigger borderline bad-channel determinations. One should examine topography and other evidence rather than automatically deleting based on a single item.

### 7. RANSAC spatial prediction and robustness

For each candidate channel $c$, a spatial prediction is constructed from a subset of good channels $\mathcal S_b$ that excludes that channel, which can be written abstractly as

$$
\hat x_c^{(b)}[n]=\sum_{j\in\mathcal S_b}w_{cj}^{(b)}x_j[n].
$$

$w$ depends on sensor geometry and the interpolation model. PREP uses spherical-spline-based prediction combined with random channel subsets to obtain a robust prediction, then compares the correlation between the predicted and actual waveforms. If multiple bad channels jointly produce similar contamination, correlation alone may mistake them for mutually supporting normal channels; first excluding obviously abnormal channels from the prediction subset helps reduce this risk.

Prediction residuals or correlations are spatial-model consistency, not an independent measurement of the channel's true neural signal. If scalp coverage is insufficient, genuine local activity is strong, channel coordinates are wrong, or multiple candidate channels are contaminated, the prediction will be unreliable. The official PyPREP `NoisyChannels` documentation explicitly restricts use to EEG channels and notes RANSAC randomness and montage dependence; obviously bad channels must be identified before application (PyPREP, 0.10.0, NoisyChannels).

### 8. Electrode bridging: detection of abnormally high similarity

When conductive medium forms a bridge between adjacent electrodes, the two may show nearly identical waveforms, causing the scalp map to be artificially smoothed. Alschuler et al. proposed detecting this phenomenon using the temporal variance of the difference waveform of a channel pair (electrical distance, ED):

$$
d_{ij}[n]=x_i[n]-x_j[n],\qquad
{\rm ED}_{ij}=\frac1T\sum_n(d_{ij}[n]-\bar d_{ij})^2.
$$

Equivalently, under the same denominator convention,

$$
{\rm ED}_{ij}=\operatorname{Var}(x_i)+\operatorname{Var}(x_j)-2\operatorname{Cov}(x_i,x_j).
$$

The unit of ED is signal amplitude squared. Pure subtraction with the same reference cancels in the difference waveform; but differing gains, reference processing, and channel mixing change the result. Compared with the correlation coefficient, ED also depends on amplitude matching: when $x_j=2x_i$, the correlation can be 1 while ED need not be close to zero.

Low ED suggests that a channel pair is nearly identical but does not guarantee electrolyte bridging; duplicated channels, hardware crosstalk, and flat channels can produce similar appearances. Verification should combine the near-zero ED distribution, spatial adjacency, raw signals, and acquisition status. The original method used the shape of the ED distribution to establish bridging screening; its normalization and threshold belong to that study's implementation, and a fixed $\mu V^2$ value must not be taken directly as a bridging threshold for all recordings (Alschuler et al., 2014, Clin Neurophysiol).

### 9. Reference contamination and iterative quality assessment

If a simple average reference $\bar x=C^{-1}\sum_c x_c$ is subtracted from all channels, the extra noise $a[n]$ of one channel enters every other channel in the form $-a[n]/C$. Multiple strong-noise channels can further contaminate the reference. Conversely, a channel with almost no valid neural signal may, after re-referencing, contain common components that appear normal.

PREP uses robust referencing and iterative bad-channel identification to reduce such coupling. A practical system should store metrics under the original reference, each exclusion set, and the reference version; one must not compute QC only once after interpolation or re-referencing and declare all recordings inherently good. Interpolated signals are estimates, and their normal spatial similarity cannot be used to prove that the original electrode was not faulty (Bigdely-Shamlo et al., 2015, Front Neuroinform).

### 10. Differences in responsibility between FASTER and Autoreject

FASTER extracts statistical metrics at levels such as EEG and ICA and searches for outlier objects, covering quality screening of channels, trials, and components. Its common approach is standardized outlier determination on cross-object statistics. The original study's validation included simulated and real EEG and compared manual and SCADS-type methods; thresholds from subsequent adaptations must not be attributed directly to the original algorithm (Nolan et al., 2010, J Neurosci Methods).

Autoreject focuses on trial- and sensor-local artifacts. Using the peak-to-peak matrix $A_{ic}$ for the $i$-th trial and the $c$-th sensor, one can use

$$
B_{ic}=\mathbb1[A_{ic}>\tau_c]
$$

to mark locally bad sensors. Its thresholds are selected by cross-validation and robust error rather than a fixed amplitude shared by all; the decision to repair or reject a trial is then made according to the number of bad sensors and the configuration. This equation is used to illustrate the detection matrix; this node does not restate the full interpolation and parameter-search algorithms. Autoreject's locally bad sensors are not equivalent to persistently bad channels across the whole recording, and the two should be stored separately (Jas et al., 2017, NeuroImage).

If thresholds, references, templates, or data-driven interpolation rules are learned on the full test set, the test distribution has already participated in processing. Offline scientific cleaning and strictly inductive online BCI differ in what information is permitted. For decoding validation, the step of learning thresholds should be placed within training folds or within an explicitly declared target-domain adaptation budget.

### 11. MEG: physical-model residuals and sensor quality

MEG magnetometers and gradiometers have different units and noise scales and cannot directly share EEG amplitude or correlation thresholds. MNE `find_bad_channels_maxwell` uses Maxwell/SSS spatial reconstruction residuals in supported MEG configurations. For each data block, flat sensors are first identified, then the signal is reconstructed with an SSS model containing internal and external components, the peak-to-peak reconstruction error $d_c$ is computed for each sensor, and outlier detection is performed after scaling to the appropriate sensor scale:

$$
z_c=\frac{d_c-\mu_d}{\sigma_d}.
$$

The examined MNE 1.13.2 API defaults are noisy limit=7, block length 5 s, and at least 5 bad blocks; the flatness criterion is defined separately in the documentation Notes. The algorithm depends on sensor geometry, calibration, crosstalk compensation, reference, and SSS model conditions; the MNE documentation explicitly states that its results are similar to but not identical to the vendor's MaxFilter. When a short recording is insufficient to reach the given `min_count`, detection capability must be stated explicitly. This parameter table must not be extrapolated to arbitrary OPMs, other vendors' devices, or unverified environments (MNE-Python, 1.13.2, find\_bad\_channels\_maxwell).

### 12. fNIRS: optical coupling, intensity, and cardiac correlation

For fNIRS, quality should be assessed primarily by examining raw light intensity, detector saturation, dynamic range, dark noise, source–detector relationships, wavelengths, and movement changes, rather than treating a smooth-looking final concentration curve as good quality. The optical density transform is often written as

$$
\Delta{\rm OD}(t)=-\log(I(t)/I_0),
$$

which requires the raw intensity and reference to be positive and physically meaningful. Extremely low or invalid intensity amplifies relative error and must not be filled with arbitrary positive numbers and then treated as genuine HbO/HbR information.

The scalp coupling index (SCI) uses cardiac-correlated fluctuations at different wavelengths from the same source–detector pair to evaluate the coupling between optodes and scalp. For the dual-wavelength optical density signals $u_{\lambda_1},u_{\lambda_2}$ processed in the cardiac-related frequency band, the basic correlation form is

$$
{\rm SCI}=\operatorname{Corr}(u_{\lambda_1},u_{\lambda_2}).
$$

The examined MNE 1.13.2 SCI interface defaults to a 0.7–1.5 Hz frequency band, derived from the method of Pollonini et al.; the actual sampling rate, participant heart rate, and filter response must be checked. A high SCI indicates stronger common fluctuations in the specified signals but does not guarantee a high signal-to-noise ratio of cortical blood flow, and common movement or other physiological components can still produce high correlation. A low SCI may also be related to the cardiac frequency lying outside the selected range, short windows, and noise. It should be combined with light-intensity range, motion detection, and other quality metrics; a single threshold for all populations cannot be given (MNE-Python, 1.13.2, scalp\_coupling\_index).

### 13. Intracortical recordings: channel quality and unit quality

Channel checks for intracortical microelectrode recordings include saturation, noise floor, effective bandwidth, stimulation artifacts, continuous data integrity, and recording stability. After sorting, unit quality must also be distinguished: a usable electrode may contain multiple units that are difficult to separate; conversely, a low firing rate does not necessarily indicate electrode failure.

Unit quality metrics can be classified by contamination, miss, and drift. Common ones include refractory-period/ISI violations, waveform signal-to-noise ratio, presence ratio, amplitude cutoff, and waveform-location drift. Taking an observation period divided into $B$ equal bins as an example, a simple form of the presence ratio is

$$
R_{\rm presence}=\frac1B\sum_{b=1}^B\mathbb1[n_b>0].
$$

Specific software may have additional rules for the minimum activity count, bin width, or expected rate, and these must not be mixed. Genuine sparse firing or task tuning can also lower this ratio. Refractory violations may suggest the admixture of multiple neurons or spurious events, but the violation rate alone cannot precisely estimate the total contamination rate without a generative model. Hill et al.'s methods paper and the SpikeInterface 0.102.2 documentation provide the basis for unit quality evaluation (Hill et al., 2011, J Neurosci; SpikeInterface, 0.102.2, Quality Metrics).

Channel threshold-crossing features can be used in some BCIs when stable sorting is not possible, but they should be validated against their channel event statistics, and spike-sorting unit-isolation metrics must not be applied directly to unsorted events. In long-term BCIs, genuine changes in unit activity, contact changes, and hardware drift can occur simultaneously and must be judged in combination with independent recording evidence.

### 14. Multi-metric fusion and temporal state

Let the metric vector of channel $c$ in window $j$ be $q_{cj}=(q_{cj1},\ldots,q_{cjm})$. A single-item abnormality can be defined as $B_{cjk}=\mathbb1[q_{cjk}\notin\mathcal A_k]$ and then combined by an explicit policy. For example, hard faults are marked invalid directly; soft statistical outliers require multiple metrics, a persistence proportion, or manual review. The following is an engineering illustration:

$$
p_c=\frac{\sum_j v_{cj} B_{cj}}{\sum_j v_{cj}},
$$

where $v_{cj}$ is the window validity or valid-time weight and $B_{cj}$ is the composite abnormality state. A zero denominator means there are no data available for evaluation, not 0% bad segments. For overlapping windows, simply computing the proportion of failed windows does not equal the true proportion of abnormal time; if a time proportion is needed, the length of the union of abnormal intervals should be computed with double counting avoided.

Online systems can use different entry and recovery thresholds and durations to form a hysteretic state, avoiding repeated switching under borderline noise. The onset of abnormality, detection time, recovery evidence, and changes in model input should be retained. When quality declines across all channels, relying on relative ranking is inappropriate; absolute device status and independent references are needed. This rule is a generic quality-gating design, not a clinical safety certification or a fixed optimal strategy for BCI.

## Implementation workflow and key parameters

### 1. Three stages: before acquisition, during acquisition, and offline

1. Before acquisition: confirm hardware, self-tests, sensor identity, location, units, reference, gain, sampling rate, dynamic range, and impedance or optical contact; test the recording chain with a reference permitted by the device.
2. During acquisition: check in real time for dropouts, missing counts, clipping, flatness, persistent noise, and device status; record the start and end of abnormalities and recheck contact when permitted.
3. Offline: preserve raw data, run amplitude, spectral, spatial-prediction, and bridging detection on valid continuous blocks; select criteria by modality.
4. Review: compare raw waveforms, spectra, topographies, auxiliary physiological signals, and device logs; flag borderline results as suspect and document them.
5. Output: retain global bad channels, local bad segments, all metrics and thresholds, detector version, manual modifications, and reasons.
6. Downstream processing: choose interpolation, exclusion, re-acquisition, model degradation, or abstention according to independently validated rules; retain the original mask before repair.
7. Process training, validation, and test stages according to the permitted information scope; for online use, check actual available time, feedback, and recovery state.

### 2. Parameters and metadata

| Parameter | Main role | Documentation and basis for selection |
| --- | --- | --- |
| Units, gain, ADC range | Absolute amplitude and saturation | Device specifications and raw counts |
| Modality and channel type | Applicable frequency band and reference | Handle EEG, EOG, EMG, MEG, optical, etc. separately |
| Quality window/step | Abnormality time scale and detection latency | Task, valid samples, and online budget |
| flat/peak/derivative | Flatness, large amplitude, or jumps | Quantization, modality, sampling rate, duration |
| Spectral estimation | Line noise and noise floor | Frequency band, window, sampling, and units |
| robust z-score | Cross-channel outliers | Reference set, scale estimation, degenerate handling |
| correlation/RANSAC | Spatial consistency | montage, number of prediction channels, random seed |
| bridge detection | Abnormal channel-pair similarity | ED distribution, gain, and raw waveforms |
| global/local policy | Persistent bad channels and short bad segments | Abnormality proportion, recovery, and audit |
| task QC | Usability of actual neural features | Independent measurement precision and model performance |

### 3. PyPREP and MNE interface illustration

```python
from pyprep import NoisyChannels

detector = NoisyChannels(
    raw, random_state=42, ransac=True
)
detector.find_all_bads()
candidate_bads = detector.get_bads()
# Save the results of each criterion and review them; do not directly overwrite existing bad channels and raw data.
```

This interface is compiled from the official PyPREP 0.10.0 documentation and has not been run on actual data. Use it only on EEG channels; RANSAC requires valid electrode positions, and pre-marked bad channels should not participate in prediction. Record detrending, reference, random seed, and current implementation defaults.

MNE `annotate_amplitude` can output lists of bad intervals and bad channels but does not automatically write them into `Raw`. Its `peak`/`flat` are adjacent-difference thresholds, `min_duration` controls the duration over which the condition is continuously met, and `bad_percent` is used to distinguish global bad channels from local bad segments. The documentation defaults of 5% and 5 ms are interface defaults, not cross-device recommendations. Before application, examine raw units, task bandwidth, and existing annotations; when merging new annotations with original event/quality annotations, original labels must not be inadvertently overwritten (MNE-Python, 1.13.2, annotate\_amplitude).

### 4. Traceability of quality records

It is recommended to record fields such as `channel_id, modality, interval_start, interval_end, quality_metric, value, threshold, status, reason, detector_version, reviewer, review_time` and to store the source of the status (device report, automatic detection, or manual). These are engineering recommendations, not the full set of required BIDS fields. A channel can have multiple failure reasons simultaneously; quality flags should explicitly distinguish missing observations, undefined detector results, suspect, and definitely unusable, without forcing all problems into binary values.

## Performance evaluation and quality control

### 1. Detector performance and reference ground truth

If there are independently known faults or reference labels reviewed by explicit rules, bad channels can be defined as positive and one can compute

$$
{\rm Sensitivity}=\frac{TP}{TP+FN},\quad
{\rm Specificity}=\frac{TN}{TN+FP},\quad
{\rm PPV}=\frac{TP}{TP+FP}.
$$

The positive proportion, PR curve, or false positives and false negatives at a fixed threshold should be reported as well. The three evaluation levels—channel, channel × time window, and whole trial—must not be mixed in reporting. Expert consensus is not an error-free physiological ground truth; independent reviews, disagreements, and adjudications should be recorded. With an imbalanced bad-channel proportion, accuracy may appear high because everything is predicted normal.

Validation can inject flatness, clipping, missing packets, line noise, bridging proxies, or contact jumps into known-good or calibration recordings to examine detection sensitivity. Simulations must preserve actual amplitude, noise, spatial mixing, and temporal dependence conditions; digital injection cannot replace verification with real hardware faults. Negative controls are also needed for real data, such as strong local neural signals, normal short-term low amplitude, and different references, to avoid validating only the detection of abnormalities.

### 2. Data retention and error

Report abnormality proportions, valid recording duration, detection failures, and manual corrections by channel, trial, participant, session, and task condition. Record reasons for rejected data and examine whether they are related to target state, task difficulty, participant population, or equipment. A high rejection rate must not automatically be interpreted as better cleaning, nor a low bad-channel rate directly interpreted as higher physiological quality.

Use each participant's valid time or number of trials as the denominator and additionally report the overall participant attrition rate. Recordings with different channel counts yield different percentages even with a single bad channel: 6.25% for 16 channels and 1.5625% for 64 channels. This is a combinatorial proportion calculation; across systems, both the number of bad channels and the proportion should be reported.

### 3. Feature fidelity and downstream tasks

For ERP, baseline fluctuations and scoring-specific SME can be used to evaluate data quality; SME reflects the uncertainty of amplitude or latency estimates, not a generic bad-channel label (Luck et al., 2021, Psychophysiology). For MI or continuous decoding, one can evaluate spectral structure, spatial rank, independent task performance, and fidelity to known neural signals. Before/after-cleaning comparisons should control trials, time budgets, and model training protocols; if difficult trials are removed at the same time, an accuracy increase may reflect only a change in the evaluation sample.

For online BCI, in addition to detector sensitivity, one should report the latency from abnormality onset to detection, false positives per hour, control output during failures, degradation modes, and recovery success rate. Offline post hoc whole-session QC cannot replace online quality-gating validation. For safety-critical systems, the necessary stop and degradation strategies must be validated separately; a quality score alone does not constitute a safety proof.

### 4. Cross-dataset and version validation

Threshold performance depends on channel density, reference, device, task, environment, and preprocessing. When comparing PREP, FASTER, or other methods, signal bandwidth, independent datasets, and reference determinations should be fixed; original and adapted algorithms should be distinguished. Report software and parameters, and retain original bad-channel counts, overlapping sets, and disagreements between methods. Only with a measured independent reference can false detections/misses be compared; the mere fact that algorithm A flags more channels than B cannot establish which is more accurate.

## Relationship to brain–computer interfaces

Bad channels contaminate the reference and spatial filtering, affecting CSP, PCA, covariance matrix rank, and connectivity features; intermittent loss can cause jumps in real-time predictions. Quality assessment helps distinguish acquisition faults, normal physiological variation, and decoding distribution changes. In a practical BCI, task-appropriate integrity and quality checks should be placed before the model input, and input masks, fallback models, or abstention strategies for missing channels should be validated in advance. Channel order, reference, or interpolation must not be changed arbitrarily after model training without re-validation.

For fNIRS, MEG, and intracortical BCIs, quality metrics must be determined according to their respective measurement principles. Quality gating can help reduce unreliable control but does not guarantee correct decoding and does not replace confidence or out-of-distribution detection. Device faults, signal quality, model uncertainty, and control safety state should be recorded separately.

## Representative studies and reproduction information

### 1. PREP: multiple criteria and reference coupling

Bigdely-Shamlo et al. published the PREP pipeline in 2015, integrating multiple channel-quality criteria and robust referencing. The original methods and examples show commonly abnormal channels, difficulties in predicting edge channels, and changes in the appearance of abnormalities after referencing. This round verified the public full text `Detecting noisy or outlier channels` and the explanations around Figures 5–6; the original MATLAB PREP and PyPREP 0.10.0 do not guarantee identical defaults and results, and have not been run independently (Bigdely-Shamlo et al., 2015, Front Neuroinform; PyPREP, 0.10.0, NoisyChannels).

### 2. FASTER: original validation with simulated and real EEG

The FASTER study by Nolan et al. included 47 simulated and 47 real EEG datasets, covering 128-, 64-, and 32-electrode configurations. The abstract reports sensitivity and specificity above 90% for the tested contaminated channels and for several eye-movement, muscle, linear-trend, and white-noise detections; contaminated-epoch detection was mostly above 60% overall. These numbers are specific validation results of the original paper and do not equal the performance of all datasets and individual bad-channel metrics. This round verified the abstract; the complete confusion matrices for each contamination type were not obtained and no independent reproduction was performed (Nolan et al., 2010, J Neurosci Methods).

### 3. Public-data survey of electrode bridging

Alschuler et al. validated ED-distribution screening on five public EEG datasets (22–64 channels). Their abstract reports that 54% of 203 recordings had bridging; in 9 of these recordings more than 40% of channels were affected, and the results were further checked by visual inspection. This proportion represents only the public recordings selected by the study, not the prevalence of bridging across all EEG devices or users. The study supports adding low-differential-variance detection rather than treating only low correlation as abnormal (Alschuler et al., 2014, Clin Neurophysiol).

### 4. Method differences in large-scale field quality assessment

In a 2025 field EEG project in India and Tanzania, Vianney et al. evaluated the quality of 5,831 recordings, comparing PREP with FASTER and contrasting them with three controlled laboratory datasets. The field device had 16 channels and the reference had 64 channels; the study applied a 0.5 Hz high-pass filter before quality analysis and used 2 s segments for bad epochs. The PREP criteria for bad epochs were adapted by the researchers and were not the full functionality of the original PREP.

Under the eyes-closed condition, the two methods yielded different bad-channel proportions: PREP determined about 1.87% for Tanzania and about 3.93% for India; FASTER gave about 5.19% and 6.02%, respectively. These are detection proportions aggregated by the research group, not independent fault ground truth. Their Figures 3–4 and Discussion show that method and threshold choices affect data-quality statistics and emphasize the importance of channel-count differences. This round verified the formal full text; inconsistent details across different paragraphs regarding a certain reference value were not filled into the node (Vianney et al., 2025, eNeuro).

### 5. Autoreject: local sensor and trial quality

In 2017, Jas et al. used cross-validation and robust error to estimate peak-to-peak thresholds and extended this to per-sensor and per-trial bad-point identification, repair, or rejection. The study was validated on four public M/EEG datasets with more than 200 participants and compared with manual and semi-automatic pipelines. It provides a basis for data-driven thresholds and scalable quality processing; it is not a universal ranking that directly compares all metrics of persistent bad-channel detectors. The abstract and publication information were verified; the code was not run (Jas et al., 2017, NeuroImage).

### 6. Other modalities and measurement precision

The ERP impedance comparison by Kappenman and Luck shows that contact state affects noise and statistical power; the MEG Maxwell bad-channel method, fNIRS SCI, and SpikeInterface metrics provide evaluation paths for physical-model residuals, optical coupling, and unit contamination/miss/drift, respectively. The SME method of Luck et al. can assess the precision of specific ERP scoring. The methods use different quality objects and units, so their scores or thresholds must not be used directly for cross-modality performance ranking. Here the paper abstracts, public methods, and official documentation were verified; independent instrument measurements for each modality were not completed.

## Applicability limitations and failure conditions

- A bad channel is a quality determination relative to the task and measurement conditions; there is no single threshold applicable to all neural modalities and devices.
- When most channels are contaminated simultaneously, methods based on relative outlier statistics may fail; shared-reference contamination can make abnormalities hard to discern.
- High correlation may arise from electrode bridging or common artifacts, and low correlation may likewise arise from genuine local activity or a sparse electrode layout.
- Flatness, low firing rate, or low amplitude must not automatically be treated as a bad channel without a device reference; filtering after saturation can hide the original fault.
- RANSAC, SSS, and optical-coupling metrics rely on their respective physical and statistical assumptions; model consistency does not equal genuine neural information.
- Automatic detection and rejection can change trial classes, populations, and temporal distributions and affect effective spatial rank and control performance.
- The listed parameters must be re-verified according to software, device, task, and independent validation protocols; without performing actual hardware calibration, original-algorithm reproduction, or user-data quality checks, one cannot claim that QC of real recordings has been completed.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Bigdely-Shamlo et al., 2015, Front Neuroinform | Bigdely-Shamlo N, Mullen T, Kothe C, Su KM, Robbins KA. The PREP pipeline: standardized preprocessing for large-scale EEG analysis. | 9:16 | https://doi.org/10.3389/fninf.2015.00016 | Original methods study | Public full text: bad-channel detection, referencing, and Figures 5–6; default parameters are subject to version conditions |
| Nolan et al., 2010, J Neurosci Methods | Nolan H, Whelan R, Reilly RB. FASTER: Fully Automated Statistical Thresholding for EEG artifact Rejection. | 192:152–162 | https://doi.org/10.1016/j.jneumeth.2010.07.015 | Original study | PubMed abstract; simulated and real data, sensitivity/specificity |
| Kappenman & Luck, 2010, Psychophysiology | Kappenman ES, Luck SJ. The effects of electrode impedance on data quality and statistical significance in ERP recordings. | 47:888–904 | https://doi.org/10.1111/j.1469-8986.2010.01009.x | Original human study | Public abstract; high/low impedance, low-frequency noise, and P3 |
| Alschuler et al., 2014, Clin Neurophysiol | Alschuler DM, Tenke CE, Bruder GE, Kayser J. Identifying electrode bridging from electrical distance distributions: a survey of publicly-available EEG data using a new method. | 125:484–490 | https://doi.org/10.1016/j.clinph.2013.08.024 | Original methods and data survey | Abstract, Methods ED equation; bridging proportions in specific datasets |
| Jas et al., 2017, NeuroImage | Jas M, Engemann DA, Bekhti Y, Raimondo F, Gramfort A. Autoreject: Automated artifact rejection for MEG and EEG data. | 159:417–429 | https://doi.org/10.1016/j.neuroimage.2017.06.030 | Original algorithm validation | Abstract; threshold learning, four datasets with more than 200 participants |
| Vianney et al., 2025, eNeuro | Vianney JM Sr et al. EEG Data Quality in Large-Scale Field Studies in India and Tanzania. | 12(7):ENEURO.0006-25.2025 | https://doi.org/10.1523/ENEURO.0006-25.2025 | Original field study | Methods, Results, Discussion; detection proportions are not reference ground truth |
| PyPREP, 0.10.0, NoisyChannels | PyPREP. pyprep.NoisyChannels. | 0.10.0 stable; verified 2026-12-08 | https://pyprep.readthedocs.io/en/stable/generated/pyprep.NoisyChannels.html | Official software documentation | EEG support, candidate bad channels, and RANSAC; not executed |
| MNE-Python, 1.13.2, annotate\_amplitude | MNE-Python. mne.preprocessing.annotate\_amplitude. | 1.13.2; verified 2026-12-08 | https://mne.tools/stable/generated/mne.preprocessing.annotate\_amplitude.html | Official API | Consecutive adjacent-difference thresholds, duration, and bad-channel distinction |
| MNE-Python, 1.13.2, find\_bad\_channels\_maxwell | MNE-Python. mne.preprocessing.find\_bad\_channels\_maxwell. | 1.13.2; verified 2026-12-08 | https://mne.tools/stable/generated/mne.preprocessing.find\_bad\_channels\_maxwell.html | Official API | Notes; SSS residuals, block segmentation, and parameters |
| MNE-Python, 1.13.2, scalp\_coupling\_index | MNE-Python. mne.preprocessing.nirs.scalp\_coupling\_index. | 1.13.2; verified 2026-12-08 | https://mne.tools/stable/generated/mne.preprocessing.nirs.scalp\_coupling\_index.html | Official API | SCI, cardiac frequency band, entry point to Pollonini's original study; not all experiments of the original study independently verified |
| Hill et al., 2011, J Neurosci | Hill DN, Mehta SB, Kleinfeld D. Quality metrics to accompany spike sorting of extracellular signals. | 31:8699–8705 | https://doi.org/10.1523/JNEUROSCI.0971-11.2011 | Methods study | Public full-text entry and metadata; sorting quality issues |
| SpikeInterface, 0.102.2, Quality Metrics | SpikeInterface. Quality Metrics module. | 0.102.2; verified 2026-12-08 | https://spikeinterface.readthedocs.io/en/0.102.2/modules/qualitymetrics.html | Official software documentation | Classification of unit contamination, miss, and drift metrics |
| Luck et al., 2021, Psychophysiology | Luck SJ, Stewart AX, Simmons AM, Rhemtulla M. Standardized measurement error: A universal metric of data quality for averaged event-related potentials. | 58:e13793 | https://doi.org/10.1111/psyp.13793 | Methods study | Public abstract and definition; scoring-specific precision |
