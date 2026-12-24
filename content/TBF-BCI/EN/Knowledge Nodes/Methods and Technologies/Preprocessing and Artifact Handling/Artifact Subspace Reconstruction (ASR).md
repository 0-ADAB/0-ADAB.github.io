---
publish: true
aliases:
  - Artifact subspace reconstruction
  - ASR
  - Artifact subspace reconstruction (Chinese alias)
title: Artifact Subspace Reconstruction (ASR)
description: An EEG transient artifact correction method based on robust calibration, directional thresholds, sliding-window principal component decomposition, and covariance-constrained reconstruction.
created: 2026-12-19T06:26:15.186Z
---

# Artifact Subspace Reconstruction (ASR)

> **One-sentence introduction:** Artifact subspace reconstruction (ASR) is a method that, on the basis of robust spatial statistics from a reference EEG, detects anomalous principal components window by window and estimates a reconstruction of the contaminated data; it can be used for offline EEG processing or for online EEG processing with a corresponding buffering mechanism (Mullen et al., 2015, IEEE Trans Biomed Eng; Miyakoshi, 2023, Sleep).

## Quick understanding

ASR first builds a reference spatial statistical model from relatively clean multichannel EEG. It then computes the local covariance in the continuous recording, identifies the spatial directions whose variance is anomalously increased relative to the reference model, and reconstructs the channel signals using the retained directions and their relation to the reference space. Its core is not deleting high-amplitude samples with a fixed threshold, nor removing one ICA component from an entire recording.

Unlike simple principal component deletion, ASR uses the covariance structure of the calibration data during reconstruction; unlike bad-channel spherical interpolation, it does not use electrode geometry as the core basis for interpolation. It outputs a constrained estimated signal, not a direct measurement of the neural waveform before contamination (Miyakoshi, 2023, Sleep).

## Method objectives and applicable conditions

### Inputs and outputs

- Inputs: continuous multichannel EEG, sampling rate, channel identity and order, referencing scheme, and representative calibration data; online processing additionally requires the initialized state and the temporal continuity of adjacent data blocks.
- Outputs: the estimated reconstructed data, the algorithm state, and the corrected intervals or window metrics used for quality control. If additional channel or window rejection is performed through `clean_rawdata`, the rejection mask and the original time mapping must also be saved.
- Objective: to reduce short-duration, high-amplitude contamination that is anomalous relative to the reference statistical model, such as some eye blinks, electromyographic activity, or electrode motion, while preserving activity meaningful for the current task.
- ASR does not directly output a physiological classification of the artifact; an anomalous direction may arise from contamination, genuine neural activity, or a mixture of both. Detecting anomalous variance is not sufficient to determine its source.

### Core assumptions

| Premise | Specific meaning | Consequence when unmet |
| --- | --- | --- |
| The reference is representative | The channel space and target physiological state of the calibration data are compatible with those of the data to be processed | Normal state changes are misjudged, or contamination enters the reference undetected |
| Usable spatial information exists | Relatively reliable observation directions remain during contamination | When most dimensions are contaminated, reconstruction is unstable or distorted |
| Local statistics are estimable | The window contains enough data to support covariance estimation | Windows that are too short, or high-dimensional low-rank data, make the eigenvector directions unstable |
| Calibration and processing are consistent | Channel count, order, reference, sampling rate, and necessary prefiltering match | The threshold matrix and mixing matrix cannot be applied correctly to new data |

The SCCN reference calibration function recommends relatively clean data from the same participant, the same session, and the same electrode layout, typically about 1 min or longer. That duration is implementation guidance, not a universal theoretical minimum; the code comments also state that excessive contamination in the calibration data affects the robust estimate (SCCN, online code, ASR Calibration).

### Differences from adjacent methods

- ICA: learns one or more approximately fixed statistical unmixing models and then identifies and excludes components; ASR's anomalous directions change window by window and are based mainly on reference variance statistics.
- PCA deletion: projects anomalous principal components to zero; ASR further uses the reference mixing matrix to estimate the full channel space.
- Bad-channel interpolation: repairs a specified sensor on the basis of spatial position and the remaining channels; ASR identifies anomalies in the local principal component space and does not require electrode coordinates.
- Trial rejection: deletes unreliable data. ASR core reconstruction and the additional window rejection performed by the software should be recorded separately.
- Single-channel data: the spatial redundancy assumption of standard multichannel ASR cannot be applied directly; single-channel temporal embedding is an extended method, not the core algorithm of this node.

## Basic principles

### 1. Mathematical scope of the reference implementation

The following takes the Euclidean ASR `asr_calibrate.m` and `asr_process.m` in the SCCN `clean_rawdata` repository as the main implementation basis, and uses the description of the reconstruction matrix by Miyakoshi (2023) as an aid to interpretation. The formulas are a mathematical transcription of the source code; they do not require all ASR ports to be identical.

Definitions:

- $C$: number of channels; $N_0$: number of calibration samples; $f_s$: sampling rate (Hz).
- $X_0\in\mathbb R^{C\times N_0}$: calibration EEG, approximated as zero-mean; $X$: the recording to be processed; both use the same voltage unit.
- $X'_0$, $X'$: frequency-weighted data used to estimate the statistics.
- $M$: reference mixing matrix; $T$: directional threshold matrix; both are $C\times C$ matrices.
- $V=[\boldsymbol v_1,\ldots,\boldsymbol v_C]$: orthonormal eigenvectors of the local covariance; $\lambda_i$ are the corresponding eigenvalues.

For ease of exposition, the reference second-order matrix is assumed below to be real symmetric positive semidefinite and numerically stable to process. When it is rank-deficient, the effective subspace and numerical tolerance should be handled separately.

### 2. Calibration: robust reference spatial structure

The reference implementation uses an infinite impulse response (IIR) filter to frequency-weight the data used for statistical computation, thereby adjusting the detection sensitivity to contamination at different frequencies. This frequency-weighting step is not necessarily the same filter applied directly to the final output.

Divide $X'_0$ into several sample blocks and compute the second moment of each block:

$$
U_b=\frac1{n_b}X'_{0,b}X_{0,b}^{\prime\top}.
$$

The reference code vectorizes the block matrices and takes their geometric median. Expressed in idealized form:

$$
C_{\rm ref}=\arg\min_{Q}\sum_b\|Q-U_b\|_F,\qquad
M=C_{\rm ref}^{1/2}.
$$

$C_{\rm ref}$ is the robust reference second-order matrix, with units of V² (when data are recorded in V); $M$ has units of V. The geometric median differs from an element-wise median and from the mean covariance computed directly over all data. The block partitioning, boundaries, and memory parameters of the actual code affect the specific computation (SCCN, online code, ASR Calibration; source file section `get the mixing matrix M`).

### 3. Calibration: fitting the component thresholds

Perform an eigendecomposition of $M$ and denote its eigenvectors by $V_0$. Compute the root-mean-square (RMS) amplitude of several overlapping windows in the reference component space:

$$
r_{i,w}=\sqrt{\frac1{n_w}\sum_{t\in w}
(\boldsymbol v_{0,i}^{\top}\boldsymbol x'_0(t))^2}.
$$

The reference implementation uses a robust distribution fit to estimate the mean $\mu_i$ and scale $\sigma_i$ of the relatively clean amplitude distribution. Define the cutoff parameter $k$:

$$
\tau_i=\mu_i+k\sigma_i,\qquad
T=\operatorname{diag}(\tau_1,\ldots,\tau_C)V_0^\top.
$$

$\tau_i$ has the same units as the reference data, and $k$ is dimensionless. The standard deviation here is the estimated scale of the distribution of window RMS values of the calibration components; **it is not the ordinary z score of individual raw EEG samples, nor a simple multiple of the covariance eigenvalues**. Therefore $k=20$ cannot be interpreted as deleting only raw voltages exceeding the mean by 20 standard deviations.

The reference code handles mixed contaminated windows through `fit_eeg_distribution`; the calibration window length, overlap, allowed dropout fraction, and clean-data fraction affect the fit. The details of the distribution fit should follow the code version actually used (SCCN, online code, ASR Calibration; section `get the threshold matrix T`).

### 4. Processing: local covariance and the directional criterion

For the statistically weighted copy $X'$ of the data to be processed, compute the sliding-window second moment $C_w$ and perform an eigendecomposition:

$$
C_w=V\Lambda V^\top,\quad
\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_C).
$$

The permissible variance of the local principal component direction $\boldsymbol v_i$ is given by the calibration threshold matrix:

$$
d_i=\|T\boldsymbol v_i\|_2^2.
$$

Without considering the constraint that forces dimensions to be retained, the reference code keeps the directions satisfying $\lambda_i<d_i$ and marks the others as candidate contamination directions. Both quantities have units of V². The code also constrains the number of discardable dimensions according to the eigenvalue ordering and `maxdims`, so as not to unconditionally delete all spatial information (SCCN, online code, ASR Processing; section `determine which components to keep`).

This criterion uses a different threshold for each direction and therefore differs from detection based only on the largest eigenvalue of each window. An anomalous direction is a local statistical result and does not have a fixed physiological identity across windows.

### 5. Processing: reconstruction using the calibration mixing matrix

Let $V_G$ be the eigenvector matrix of the retained local principal components, with $q$ columns. For a raw unweighted sample $\boldsymbol x$, the projection onto the retained directions is $\boldsymbol y_G=V_G^\top\boldsymbol x$.

Assume the reference model can represent $\boldsymbol x\approx M\boldsymbol z$, where $\boldsymbol z$ is the latent reference coordinate; we then wish to find an estimate compatible with the retained observations:

$$
\hat{\boldsymbol z}=(V_G^\top M)^+\boldsymbol y_G,\qquad
\hat{\boldsymbol x}=M\hat{\boldsymbol z}.
$$

The window reconstruction matrix is therefore

$$
R=M(V_G^\top M)^+V_G^\top,\qquad
\hat X=RX.
$$

$+$ denotes the Moore–Penrose pseudoinverse. If $M$ has units of V, then $R$ is dimensionless and $\hat X$ has the same voltage units as the input. This expression corresponds to the currently available reference code, which takes the pseudoinverse only over the retained directions. When all directions are retained, the code uses the identity matrix directly. If too few directions are retained, the matrix is ill-conditioned, or the reference does not represent the current neural activity, reconstruction may produce large errors.

Compared with the direct PCA projection $V_GV_G^\top$, $R$ additionally uses the reference mixing matrix $M$ and can therefore recover, along contaminated directions, the part of the signal that is inferable from the reference relations; it cannot recover true details that are incompatible with the available observations (Miyakoshi, 2023, Sleep; SCCN, online code, ASR Processing).

### 6. Temporal updating, transition smoothing, and state

The reference processing function does not have to compute an eigendecomposition at every sample; it computes the reconstruction matrix at the update step and smooths the transition between the old and new matrices with a cosine-shaped weight. This can be expressed as

$$
\hat{\boldsymbol x}(t)=
[(1-\alpha_t)R_{\rm prev}+\alpha_tR_{\rm new}]\boldsymbol x(t),
\quad
\alpha_t=\tfrac12[1-\cos(\pi u_t)],
$$

where $u_t$ is the normalized time progress within the update interval. The actual endpoint and window relations follow the reference implementation. Smooth transition reduces jumps caused by abrupt matrix changes, but it also means that the effect of processing is not confined to a single detection instant.

`asr_process` saves the previous data segment, the filter state, the covariance, and the previous reconstruction matrix; its `lookahead` setting implements the corresponding output delay by buffering future samples. Block continuity, state initialization, and timestamp alignment are necessary for online reproduction (SCCN, online code, ASR Processing).

### 7. Riemannian ASR (rASR)

rASR (Riemannian artifact subspace reconstruction) introduces Riemannian geometry to handle covariance matrices. Symmetric positive-definite covariance matrices form a non-flat space, and the Euclidean mean is not fully identical to a mean or decomposition that accounts for matrix geometry. Blum et al. improved ASR with Riemannian processing and compared contamination attenuation, visual evoked potentials, and computational efficiency under mobile EEG conditions (Blum et al., 2019, Front Hum Neurosci).

rASR is a related improved algorithm, not merely a change of the cutoff parameter of the original ASR. Its different computational path, parameters, and applicability must be validated separately; the $k$ values of the two versions cannot be treated directly as the same processing strength.

## Implementation workflow and key parameters

### 1. Practical workflow

1. Save the raw data and the channel, sampling-rate, reference, and event information. Identify severely bad channels, persistent disconnections, flat segments, and saturated intervals.
2. Select calibration data according to the task. An independent resting segment may be used, or a representative relatively clean segment may be selected from the continuous recording; for tasks with pronounced state changes, test whether the calibration distribution matches.
3. Record the prefiltering scheme, which must be consistent between the calibration and processing data. Estimate the robust reference mixing matrix, the threshold matrix, and the initial state.
4. Update the local statistics window by window, detect anomalous directions, and perform the constrained reconstruction.
5. Save the corrected data and the reconstruction metrics. If channel rejection or window rejection is additionally applied, save each mask separately.
6. Check waveform and target-feature fidelity, parameter sensitivity, processing latency, and anomalous cases. When using online mode, pass the data-block state correctly.

### 2. Distinguishing core functions, plugins, and study parameters

The core function values in the table below come from the SCCN `master` source files consulted in this round; they do not represent the default settings of all historical releases or third-party ports.

| Parameter | Meaning and unit | Value shown by the core reference function / basis |
| --- | --- | --- |
| Calibration data length | s | Comments typically state about 60 s or longer; not to be treated as a minimum mathematical guarantee |
| `cutoff` | Multiple of the RMS distribution scale, dimensionless | Default 5 in `asr_calibrate`; not equal to the plugin's recommended configuration |
| `blocksize` | Number of samples per second-moment statistical block | Default 10; the implementation may adjust it according to memory |
| `window_len` (calibration) | s | Default 0.5 |
| `window_overlap` (calibration) | Ratio | Default 0.66 |
| `max_dropout_fraction` | Fraction of dropout windows allowed in the calibration distribution fit | Default 0.1 |
| `min_clean_fraction` | Minimum clean fraction assumed in the calibration distribution fit | Default 0.25 |
| `windowlen` (processing) | s | Default 0.5; the code lower bound is $1.5C/f_s$ |
| `lookahead` | s | Default is 1/2 of the actual processing window length; corresponds to the buffering delay |
| `stepsize` | Samples | Default 32 |
| `maxdims` | Count or ratio | Default 0.66; constrains the number of removable spatial dimensions |
| `maxmem` | MB | Affects blocking and memory consumption; recommended to fix and record |

Basis: the original code comments and default-parameter branches of SCCN's ASR Calibration and ASR Processing (verification date 2026-12-08). That repository is a dynamic `master`, and no pinnable commit hash was obtained in this round; actual reproduction requires saving the commit used.

The burst criterion in the `clean_rawdata` GUI documentation uses a more conservative setting (20), while the original core function still shows a default of 5. The two are not contradictory: core function defaults, values passed by the upper-level plugin, and experimental parameters are configurations at different levels. Callers should check the actual call chain and software version rather than recording only that "default ASR was used" (EEGLAB, online documentation, clean\_rawdata).

### 3. Matching the cutoff parameter to the task

When $k$ is small, the permissible thresholds are generally lowered and more windows or directions enter reconstruction; but target neural activity may also be affected. When $k$ is large, the processing is more conservative and may leave contamination.

The simulated-driving data of Chang et al. support a compromise range of 20–30; the study by Anders et al. on tasks with different motor intensities shows that the $k$ matching the manual rejection ratio can change with the task. Sleep slow waves also require different window and calibration handling (Chang et al., 2020, IEEE Trans Biomed Eng; Anders et al., 2020, Med Biol Eng Comput; Somervail et al., 2023, Sleep).

Parameter-selection recommendations:

- First set candidate windows and calibration intervals according to the time scale of the target physiological signal.
- Compare contamination residue, waveform fidelity, corrected fraction, and task performance across several $k$ values; do not rely solely on the cleanest visual result or the lowest variance.
- Revalidate for different populations, devices, tasks, and ASR versions. Do not treat the optimum from any single paper as a universal default.
- If used for a prediction task, include threshold selection and calibration rules in the training/validation design; the final test set must not be used to select the best parameters.

## Performance evaluation and quality control

### 1. Contamination reduction and neural fidelity should be separated

| Level | Suggested metrics | Limitations |
| --- | --- | --- |
| Reference calibration | Reference duration, covered states, channel consistency, covariance rank | Relatively clean does not mean truly contamination-free |
| Artifact residue | Controlled blink/movement events, auxiliary EOG/EMG, anomalous amplitude, spectrum | Reduced anomaly may also come from loss of neural signal |
| Waveform fidelity | Target ERP, VEP, slow-wave amplitude, band power, ERD | The target waveform differs across tasks |
| Amount of data change | Fraction of corrected windows, distribution of corrected dimensions, normalized change | A large change cannot be interpreted directly as removal of an equal amount of contamination |
| Spatial structure | Covariance change, effective rank, ICA split-half stability, and near-dipolarity | Proxy metrics do not provide true source ground truth |
| BCI performance | Accuracy or regression metrics on an independent test set, effective output rate | Must prevent test-information leakage and artifact dependence |
| Online operation | Latency, computational time, peak memory, anomalous states | Offline processing time is not end-to-end real-time latency |

If $X$ and $\hat X$ share the same channels, reference, samples, and units, the relative modification over the whole recording can be defined as

$$
d_{\rm change}=\frac{\|\hat X-X\|_F}{\|X\|_F}.
$$

If an external known reference $X_{\rm true}$ is available, then

$$
d_{\rm err}=\frac{\|\hat X-X_{\rm true}\|_F}{\|X_{\rm true}\|_F}.
$$

The two have different meanings, and the denominators must be nonzero. $d_{\rm change}$ describes only the degree of change and cannot be regarded as the true recovery error. When windows are rejected, first determine the common valid time points and report coverage separately; reduced variance after shortening the data cannot prove recovery.

### 2. Distinguishing reconstruction, rejection, and residue

The following should be saved:

- The original channels and original time indices; the usable intervals of the continuous data.
- The calibration source, thresholds, and frequency-weighting parameters.
- The raw algorithm output, the reconstruction locations, and the number of corrected dimensions.
- The bad-channel rejection, window rejection, and subsequent interpolation performed by the upper-level plugin.
- ERP/spectrum/task performance for the same target conditions before and after processing.

For workflows that run ICA after ASR, improved ICA quality can serve as an intermediate metric but cannot replace validation of the target waveform. Chang et al. and Anders et al. evaluated ASR using independent component classification, stability, and near-dipolarity; these metrics depend on the subsequent decomposition and classification model.

### 3. Validation design

Controlled artificial contamination injection can provide reference ground truth, but it may not reproduce the statistical dependence between actual movement-related contamination and neural activity. Real task data should be validated using independent sensors, task events, and a predefined target signal. Sleep, movement, and resting data require different fidelity metrics.

Parameter-sensitivity evaluation should consider $k$, window duration, and calibration state together, rather than tuning $k$ alone. For online systems, the calibration startup time, buffering delay, timestamp offset, and consistency of the state across consecutive blocks should be measured empirically.

## Relationship to brain-computer interfaces

ASR originated from the need for preprocessing that can be used for real-time EEG. The 2015 study by Mullen et al. on a high-density wearable dry-electrode EEG system demonstrated the feasibility of real-time source-space connectivity and cognitive-state classification, and ASR is one technical element of its processing chain. The feasibility or classification performance of the whole system cannot be attributed entirely to ASR here.

In motor imagery, mobile EEG, and cognitive-state BCIs, ASR can be used for preprocessing anomalous transients; if downstream processing depends on spatial covariance (such as common spatial patterns or Riemannian classification), the change in covariance structure caused by the reconstruction matrix and the consistency of calibration must be checked specifically. ASR can be implemented online, but it involves look-ahead buffering, computational cost, and state-update constraints; the actual decoder must be validated in terms of reconstruction, rejection, and control behavior under anomalous states.

## Representative studies and reproduction information

### Mullen et al. (2015): real-time wearable EEG

A study of a real-time neuroimaging and cognitive monitoring system using high-density dry-electrode EEG. ASR corrects short-duration high-amplitude contamination through reference data and sliding-window spatial statistics as part of real-time processing. The paper supports the feasibility of technical integration and does not provide a universally optimal threshold across tasks. Verification scope: PubMed abstract, open-paper body index, and institutional repository.

### Chang et al. (2020): systematic evaluation of the cutoff parameter

Twenty simulated-driving EEG recordings, using ICA and an independent component classifier to evaluate different ASR parameters. The results showed that eye-movement and electromyographic components were removed more than brain-related components; the power of the retained artifact components also decreased, and the quality of the subsequent ICA decomposition improved. In this evaluation the authors proposed a compromise range of 20–30. Verification scope: complete PubMed abstract. The conclusion depends on the driving task and on component-classification proxy metrics, not on known sample-by-sample neural ground truth.

### Blum et al. (2019): Riemannian ASR

Twenty-seven participants, 24-channel mobile EEG, recorded indoors and outdoors while standing and walking; each data block began with about 1 min of resting calibration. The comparison metrics were blink attenuation, visual evoked potentials, and computational efficiency. Under the configuration chosen in the paper, rASR is reported to be advantageous in all three respects.

Original Section 3 and Figure 5: processing 158 data blocks with MATLAB 2016a, an Intel i7 quad-core, and 16 GB of memory took about 5.6 s on average for the full pipeline (rASR) and 10 s (ASR); the core functions took about 1.4 s and 7.7 s on average. These computation times are processing times for specific offline data blocks and hardware configurations and are not equal to real-time output latency; the parameters of the two algorithms were also set separately. Verification scope: relevant sections of the open Frontiers full text.

### Anders et al. (2020): task dependence

The study compared n-back, single-leg stance, and fast-walking tasks, used 10 values of $k$, and compared with manual cleaning. Original Figure 1 and Results Section 3.1 report that, after excluding one anomalous n-back recording, the range of $k$ intersecting the manual removal ratio was: fast walking 7–14, single-leg stance 5–40, and n-back 10–45. This is **a match in the amount of data change**, not an optimal range in terms of neural ground truth.

The RELICA component-quality index reached a plateau at about $k\ge10$; at very low parameter values, near-dipolar but unstable components could appear. The authors therefore considered that a uniform parameter recommendation may not exist across different motor tasks. Verification scope: Springer open full-text abstract, Figures 1 and 2, and the discussion.

### Somervail et al. (2023): a counterexample for sleep slow waves and its improvement

The study points out that applying ASR settings recommended for wakeful EEG directly to whole-night sleep recordings can severely attenuate slow waves; it provides a processing pipeline adjusted for sleep and the Dusk2Dawn plugin. Its significance is that normal high-amplitude, long-time-scale physiological activity can be mishandled by anomaly detection. The commentary by Miyakoshi (2023) further discusses the need to adjust the window to the time scale of the target slow wave. Verification scope: paper abstract, publisher body index, and open commentary text; the detailed effects in each sleep stage and the final parameters require the original supplementary materials.

### Reproduction entry points

- [EEGLAB clean\_rawdata documentation](https://eeglab.org/plugins/clean_rawdata/) and [detailed description](https://eeglab.org/plugins/clean_rawdata/Documentation.html).
- [asr\_calibrate.m](https://github.com/sccn/clean_rawdata/blob/master/asr_calibrate.m): calibration and thresholds.
- [asr\_process.m](https://github.com/sccn/clean_rawdata/blob/master/asr_process.m): anomaly criterion, reconstruction, and state.
- [Dusk2Dawn plugin](https://github.com/rsomervail/dusk2dawn): a pipeline dedicated to sleep EEG; the entry point comes from the original paper.

During reproduction, pin the EEGLAB, plugin, MATLAB/port version, commit hash, and runtime parameters, and retain the reference data and masks. SCCN documentation states that the core source code is subject to commercial-use license restrictions; commercial deployment should verify the license separately. This round examined only the original code and the literature and did not run MATLAB experiments.

## Applicability limits and failure conditions

1. Severe contamination in the calibration data or a mismatch across physiological states may bias the reference estimate, causing contamination to be missed or normal activity to be wrongly corrected.
2. Anomalously high variance is not a criterion of physiological source. Genuine sleep slow waves, movement-related activity, and task-specific transients may be suppressed.
3. When many spatial dimensions are contaminated simultaneously, too few observations remain; the pseudoinverse may be numerically unstable. Limiting the number of corrected dimensions may also leave some contamination.
4. Persistent bad channels, front-end saturation, or genuinely missing measurements cannot be regarded as successfully recovered merely because a reconstructed output exists.
5. Window length, sampling rate, channel count, statistical filtering, processing blocks, and the reference implementation jointly affect the result; parameter names and defaults are not fully equivalent across versions.
6. rASR, standard ASR, and sleep-specific pipelines were studied under different conditions and cannot be ranked overall on the basis of one cutoff multiple or one computation time.
7. The change in covariance after ASR may affect subsequent spatial filtering, source localization, and connectivity estimation; task-specific validation is required.
8. Existing studies support task-related parameter selection, but the literature verified here cannot yet establish a uniformly optimal configuration across all devices, populations, and tasks.

This round checked the public calibration, detection, and reconstruction code of the core Euclidean ASR; for some classic studies and the sleep-improvement paper only abstracts or body indices were obtained, and no reproduction experiments were run and no dynamic-repository commit was pinned.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Mullen et al., 2015, IEEE Trans Biomed Eng) | Mullen TR et al. 2015. Real-Time Neuroimaging and Cognitive Monitoring Using Wearable Dry EEG | IEEE Trans Biomed Eng 62(11) | [10.1109/TBME.2015.2481482](https://doi.org/10.1109/TBME.2015.2481482); [open repository](https://escholarship.org/uc/item/24h701z6) | Original system study | Abstract and body index; real-time processing chain and system feasibility |
| (Chang et al., 2020, IEEE Trans Biomed Eng) | Chang CY, Hsu SH, Pion-Tonachini L, Jung TP. 2020. Evaluation of Artifact Subspace Reconstruction for Automatic Artifact Components Removal in Multi-Channel EEG Recordings | 67(4):1114–1121 | [10.1109/TBME.2019.2930186](https://doi.org/10.1109/TBME.2019.2930186) | Original evaluation study | Complete abstract; 20 driving EEG recordings, component metrics, and the 20–30 parameter range |
| (Miyakoshi, 2023, Sleep) | Miyakoshi M. 2023. Artifact subspace reconstruction: a candidate for a dream solution for EEG studies, sleep or awake | 46(12):zsad241 | [10.1093/sleep/zsad241](https://doi.org/10.1093/sleep/zsad241) | Method commentary | Open body text; matrix reconstruction principle, thresholds, and target time scale |
| (Blum et al., 2019, Front Hum Neurosci) | Blum S et al. 2019. A Riemannian Modification of Artifact Subspace Reconstruction for EEG Artifact Handling | 13:141 | [10.3389/fnhum.2019.00141](https://doi.org/10.3389/fnhum.2019.00141) | Open original study | Relevant sections of the full text and Figure 5; rASR, 27 participants with mobile EEG, runtime |
| (Anders et al., 2020, Med Biol Eng Comput) | Anders P, Müller H, Skjæret-Maroni N, Vereijken B, Baumeister J. 2020. The influence of motor tasks and cut-off parameter selection on artifact subspace reconstruction in EEG recordings | Medical & Biological Engineering & Computing | [10.1007/s11517-020-02252-3](https://doi.org/10.1007/s11517-020-02252-3) | Open original study | Relevant sections of the full text, Figures 1–3; motor-task dependence and component stability |
| (Somervail et al., 2023, Sleep) | Somervail R et al. 2023. Dusk2Dawn: an EEGLAB plugin for automatic cleaning of whole-night sleep electroencephalogram using Artifact Subspace Reconstruction | 46(12):zsad208 | [10.1093/sleep/zsad208](https://doi.org/10.1093/sleep/zsad208); [PubMed](https://pubmed.ncbi.nlm.nih.gov/37542730/) | Original method study | Abstract and publisher body index; default wakeful parameters attenuate slow waves, sleep-specific improvement |
| (EEGLAB, online documentation, clean\_rawdata) | EEGLAB. Clean\_rawdata EEGLAB plug-in | Official online documentation; verified 2026-12-08 | [plugin description](https://eeglab.org/plugins/clean_rawdata/); [detailed description](https://eeglab.org/plugins/clean_rawdata/Documentation.html) | Official documentation | Upper-level configuration, preprocessing, and version differences; dynamic documentation |
| (SCCN, online code, ASR Calibration) | SCCN / Christian Kothe. asr\_calibrate.m | clean\_rawdata master; verified 2026-12-08 | [source code](https://raw.githubusercontent.com/sccn/clean_rawdata/master/asr_calibrate.m) | Original implementation | Code parameter branches and the reference matrix/threshold estimation section; no commit pinned, not run |
| (SCCN, online code, ASR Processing) | SCCN / Christian Kothe. asr\_process.m | clean\_rawdata master; verified 2026-12-08 | [source code](https://raw.githubusercontent.com/sccn/clean_rawdata/master/asr_process.m) | Original implementation | Code parameter branches, keep criterion, pseudoinverse, smooth transition, and state; no commit pinned, not run |
