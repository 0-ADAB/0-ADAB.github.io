---
publish: true
aliases:
  - Bad channel interpolation and epoch rejection
  - Bad channel repair
  - Epoch rejection
  - Bad channel repair and epoch rejection
title: Bad-Channel Interpolation and Epoch Rejection
description: Identification of persistent and epoch-level bad channels in EEG, the mathematical principles of spatial interpolation, cross-validation-based epoch rejection, and bias and rank control in downstream analysis.
created: 2026-12-19T06:26:15.191Z
---

# Bad-Channel Interpolation and Epoch Rejection

> **One-sentence introduction:** Bad-channel interpolation and epoch rejection (Bad channel interpolation and epoch rejection) identify unreliable channels or time segments, use valid sensors to estimate repairable missing channels, and exclude epochs that cannot be reliably repaired, so as to limit the influence of contamination on EEG analysis (Bigdely-Shamlo et al., 2015, Front Neuroinform; Jas et al., 2017, NeuroImage).

## Quick understanding

A bad channel is a channel that cannot meet the measurement quality required by the current analysis. A bad channel may persist throughout the recording, or may appear only within a particular epoch or time segment. Epoch rejection excludes an entire analysis segment of insufficient quality; for localized contamination, the bad-channel potential can instead be estimated when spatial coverage is sufficient, so that the epoch is retained.

The two operations carry different costs: interpolation preserves the shape of the data but cannot restore independent measurement information; rejection preserves the original information of the unrepaired epoch but reduces the effective sample and may change the sample distribution. Quality control must therefore judge not only whether contamination was detected, but also whether the repair result is suitable for the downstream task.

PREP provides multi-criterion bad-channel detection and a robust referencing pipeline at the continuous-recording level; Autoreject provides cross-validation-based threshold selection, local channel repair, and epoch exclusion in segmented data. The two address related but not identical problems (Bigdely-Shamlo et al., 2015, Front Neuroinform; Jas et al., 2017, NeuroImage).

## Method objectives and applicable conditions

### Object, inputs, and outputs

This node takes scalp electroencephalography (EEG) as its main object. Bad-sensor handling in magnetoencephalography (MEG) can also use the epoch-level framework, but its spatial interpolation should follow the corresponding physical measurement model; the spherical spline for scalp EEG cannot be used directly.

- Inputs: continuous or segmented EEG, true electrode coordinates, channel types, referencing scheme, sampling rate, events and epoch indices, as well as known hardware faults and manual quality labels.
- Outputs: the list of persistent bad channels, the time- or epoch-level bad-channel mask, the repair status of each channel, the indices of retained and rejected epochs, thresholds, interpolation configuration, and the effective data fraction.
- Objective: to reduce the influence of failed sensors, poor contact, electrode motion, saturation, or short-duration anomalous amplitude on the analysis of the target neural signal.
- Applicability premises: the valid channels provide sufficient spatial coverage, the coordinates and channel identities are accurate, and the remaining epochs still represent the research task; any model estimate should not be marked as new independent measured data.

### Anomalies that must be distinguished

| Type | Data manifestation or possible cause | Processing scope and cautions |
| --- | --- | --- |
| Persistent bad channel | Long disconnection, flatness, persistent high noise, distortion | Continuous-recording-level detection; exclude from referencing and fitting, then decide on interpolation |
| Local bad channel | Brief electrode movement, contact transient, clipping within an epoch | Build a time/epoch-level channel mask and repair locally when spatial conditions permit |
| Electrode bridging | Adjacent electrode potentials are excessively similar and the differential signal is anomalously small | Requires dedicated checks of spatial correlation and potential difference; a low-correlation criterion alone is insufficient |
| Global contamination | Most channels are simultaneously affected by movement, non-target physiological activity, or reference contamination | Consider rejection or other methods when the information available for spatial interpolation is insufficient |
| Non-target physiological activity | Electrooculogram, electromyogram, electrocardiogram | Does not necessarily indicate sensor failure; methods such as ICA may be considered, and whether to reject depends on the task |
| Physiological anomaly or task-related high-amplitude activity | Genuine slow waves, evoked responses, local activity | Cannot be judged a bad channel merely because the amplitude is high or differs from neighbors |

A bad channel is not defined by a fixed voltage value. The recording device, reference, frequency band, scalp location, participant state, and analysis purpose jointly determine how the anomaly criterion is interpreted. Low impedance alone does not guarantee a valid measurement, and interpolation cannot substitute for correction at the acquisition stage.

### Epochs and time windows

A trial is one event, task, or condition presentation in the experimental design; an epoch is data segmented around an event or by a fixed time window. The two may correspond one-to-one, or one trial may produce several overlapping epochs. During rejection the original trial identity must be preserved, so that different epochs of the same trial are not assigned separately to the training and test sets.

Bad-segment labeling in the continuous recording, epoch rejection after segmentation, and single-channel local repair are operations at different levels and should be counted separately.

## Basic principles

### 1. Bad-channel detection: single-channel metrics and spatial consistency

Let the continuous data be $X\in\mathbb R^{C\times T}$, where $C$ is the number of channels and $T$ the number of samples, and let $x_c(t)$ be the voltage of the $c$-th channel. Bad-channel detection can exploit the amplitude and spectral properties of individual channels, the relations among channels, and the hardware state.

Commonly used robust statistics:

$$
\operatorname{MAD}(x)=\operatorname{median}(|x-\operatorname{median}(x)|),
$$

$$
s_{\rm IQR}=0.7413(Q_{0.75}-Q_{0.25}).
$$

Here $Q_p$ denotes a quantile; $s_{\rm IQR}$ approximates the standard deviation under a normal distribution. The robust z score can be written as

$$
z_c^{\rm rob}=\frac{u_c-\operatorname{median}_{j}(u_j)}
{0.7413\operatorname{IQR}_{j}(u_j)},
$$

where $u_c$ is the selected channel quality metric. Compared with the ordinary mean and standard deviation, quantile statistics are more robust to a small number of extreme values. If the denominator is zero or there are too few valid channels, the case should be handled separately rather than applying this formula unconditionally.

The PREP criteria model different anomaly patterns separately, as follows. The default values in the table correspond to the 2015 paper and are not a specification for all devices and implementations (Bigdely-Shamlo et al., 2015, Front Neuroinform, "Noisy channel detection").

| Criterion | Statistic and implementation principle | Paper configuration |
| --- | --- | --- |
| No data or flat | NaN, constant, or extremely small variation | Marked as unusable |
| Deviation | Robust z score of the channel's robust standard deviation across all channels | Greater than 5 |
| Correlation | After a 50 Hz low-pass filter, the 98th percentile of the absolute correlation coefficients with other channels, computed window by window | 1 s windows; more than 1% of windows below 0.4 |
| Spatial predictability (RANSAC) | Randomly select other candidate good channels for spherical spline prediction and compare the correlation between predicted and actual waveforms | 25% of channels predicted; more than 0.4 of windows with correlation below 0.75 |
| HF noise | Cross-channel robust z score of the ratio of high-frequency to low-frequency MAD | 50 Hz boundary; greater than 5 |
| Low SNR | Simultaneously failing the correlation and HF noise criteria | Joint condition |

The PREP original text describes the RANSAC window length inconsistently in two places, as 5 s and 4 s; during reproduction the actual code version and passed values should be recorded, rather than choosing either one and calling it a uniform default.

The post-low-pass correlation can be written as

$$
r_{cj,w}=\frac{\sum_{t\in w}(x_c(t)-\bar x_{c,w})(x_j(t)-\bar x_{j,w})}
{\sqrt{\sum_{t\in w}(x_c(t)-\bar x_{c,w})^2
\sum_{t\in w}(x_j(t)-\bar x_{j,w})^2}},
$$

$$
u_{c,w}=Q_{0.98}\left(\{|r_{cj,w}|:j\ne c\}\right),\qquad
f_c=\frac{1}{N_w}\sum_w\mathbf1(u_{c,w}<r_{\min}).
$$

Here $N_w$ is the number of valid windows and $r_{\min}$ the correlation threshold; $f_c$ is the fraction of low-correlation windows. A flat channel makes the denominator of the correlation coefficient zero and should be marked before the correlation computation. Genuine local activity can likewise reduce correlation; conversely, contamination shared by several channels can also produce high correlation, so correlation is not a sufficient criterion.

The point of RANSAC (Random sample consensus) spatial prediction is to use several different subsets of valid channels, reducing the risk that a few contaminated channels jointly influence the prediction. The prediction target must exclude itself, and reliability is not guaranteed when the channel count is insufficient, the coordinates are inaccurate, or valid spatial coverage is lacking.

Both numerator and denominator of the HF noise metric are in voltage units, and the ratio is dimensionless. For low sampling rates, recordings already low-pass filtered, target high-frequency neural activity, or widespread electromyographic contamination, the original paper's 50 Hz boundary and cross-channel anomaly detection may not be applicable.

### 2. Bad channels and referencing: why order matters

If the $C$ raw channels use a common reference, the ordinary average reference can be expressed as

$$
\bar x(t)=\frac1C\sum_{c=1}^{C}x_c(t),\qquad
x'_c(t)=x_c(t)-\bar x(t).
$$

If a channel $b$ contains an additive anomaly $a_b(t)$, the error of the average reference is $a_b(t)/C$. All other channels receive the negative of that error by subtracting the reference. Therefore, performing an average reference that includes a bad channel and then deleting the bad channel does not necessarily eliminate the contamination that has already propagated.

PREP adopts an iterative robust referencing strategy: estimate the reference for the initial recording, detect bad channels, use valid channels to interpolate a reference estimate, and re-evaluate channel quality after updating the reference. This is intended to reduce the bias caused by the mutual dependence between the reference estimate and bad-channel determination. The specific iterations and final bad-channel handling are given in the original text under "Robust referencing" and in the flowchart (Bigdely-Shamlo et al., 2015, Front Neuroinform).

Computing the average reference from valid channels only is also a possible implementation, but it is not fully equivalent to completing scalp coverage through spatial estimation before computing the reference, especially when the bad channels are concentrated in one region. The reference and spatial coverage across participants, sessions, or epochs must be recorded. An average reference generally introduces one linear constraint rather than adding independent observations.

### 3. Spatial interpolation: general linear estimation

Let the set of valid channels be $G$ and the set of bad channels be $B$, with $g=|G|$ valid channels and $b=|B|$ bad channels. Linear spatial interpolation with fixed coordinates and parameters can be written as

$$
\hat X_B=WX_G,\qquad W\in\mathbb R^{b\times g}.
$$

$X_G$ is the voltage matrix of the valid channels and $W$ is a dimensionless weight matrix; the output has the same units as the input. If a constant potential field is required to remain unchanged, the corresponding interpolation weights should satisfy $W\mathbf1_g=\mathbf1_b$.

Simple neighbor averaging can be regarded as selecting weights according to position:

$$
w_{ij}=\frac{d_{ij}^{-p}}{\sum_{k\in G_i}d_{ik}^{-p}},\quad
\hat x_i(t)=\sum_{j\in G_i}w_{ij}x_j(t),
$$

where $G_i$ is the selected set of neighboring good channels, $d_{ij}$ is distance, and $p>0$ is the decay exponent; distinct valid coordinates and a nonzero denominator are required. This is the general form of distance-weighted interpolation, not the spherical spline formula. Its advantage is direct implementation; its limitation is that the local spatial distribution and the neighbor selection may cause substantial bias.

### 4. Spherical spline interpolation (SSI)

The classic method of Perrin et al. estimates scalp potential through a smooth function on the sphere, and the MNE-Python EEG interpolation documentation gives the corresponding kernel matrix and linear solve (Perrin et al., 1989, Electroencephalogr Clin Neurophysiol; MNE-Python, 1.8, Implementation).

#### Coordinates and kernel function

Normalize the electrode positions to the unit sphere relative to the chosen head-sphere center:

$$
\boldsymbol u_j=\frac{\boldsymbol r_j-\boldsymbol r_0}
{\|\boldsymbol r_j-\boldsymbol r_0\|_2},
\qquad
z_{ij}=\boldsymbol u_i^\top\boldsymbol u_j=\cos\theta_{ij}.
$$

$\boldsymbol r_j$ and $\boldsymbol r_0$ must use the same coordinate system and length unit; $\theta_{ij}$ is the angle between two normalized directions. The spherical kernel is

$$
g_m(z)=\frac1{4\pi}\sum_{n=1}^{N_L}
\frac{2n+1}{[n(n+1)]^m}P_n(z),
$$

where $P_n$ is the Legendre polynomial of order $n$, $m$ is the spline order, and $N_L$ is the truncation order in finite numerical computation. The infinite series is the theoretical form; actual computation uses truncation. As $m$ increases, the weight of high-order spatial components generally decreases; $N_L$ affects the spatial detail and numerical approximation of the kernel.

At each sampling instant the potential field is represented as

$$
\hat V(\boldsymbol u,t)=a_0(t)+\sum_{j=1}^{g}a_j(t)
g_m(\boldsymbol u^\top\boldsymbol u_j).
$$

$a_0,a_j$ have the same units as voltage. The model coefficients are obtained from the valid channel observations and the constraint $\sum_j a_j(t)=0$.

#### Matrix solution

Define the kernel matrix $G_{GG}$ among valid positions, with elements $g_m(z_{ij})$, and the kernel matrix $G_{BG}$ between the target bad channels and the valid positions. The augmented equation without regularization is

$$
\begin{bmatrix}
G_{GG}&\mathbf1_g\\
\mathbf1_g^\top&0
\end{bmatrix}
\begin{bmatrix}\boldsymbol a(t)\\a_0(t)\end{bmatrix}
=
\begin{bmatrix}\boldsymbol x_G(t)\\0\end{bmatrix}.
$$

In a regularized implementation the upper-left block can be replaced by $G_{GG}+\lambda I_g$, where $\lambda\ge0$ is the regularization parameter at the scale of the kernel matrix. Then

$$
W=
\begin{bmatrix}G_{BG}&\mathbf1_b\end{bmatrix}
\begin{bmatrix}
G_{GG}+\lambda I_g&\mathbf1_g\\
\mathbf1_g^\top&0
\end{bmatrix}^{+}
\begin{bmatrix}I_g\\\boldsymbol0^\top\end{bmatrix},
$$

$$
\hat X_B=WX_G.
$$

$+$ denotes the generalized inverse. This is the matrix representation derived from the spherical spline equations; the regularization, truncation order, sphere-center estimation, inverse-matrix algorithm, and numerical tolerance of a specific implementation should follow the software version. For the same set of bad channels and the same layout, $W$ can be precomputed and used at all time points, without repeating the inversion at every sample.

Regularization reduces numerical ill-conditioning and sensitivity to noise, but it may also smooth genuine local spatial variation. The effects of $m$, $N_L$, and $\lambda$ are interrelated; signal fidelity cannot be judged from a single parameter. Kang et al. demonstrated this parameter interaction in an evaluation of resting EEG phase synchrony (Kang et al., 2015, Neuropsychiatr Electrophysiol).

#### Scope of application

The spherical spline is better suited to recordings that are relatively densely distributed, whose positions are known, and whose scalp potential spatial variation can be approximated by a smooth function. Real head shape, tissue conductivity, local neural activity, and electrode layout do not fully conform to the spherical model. Edge positions, large contiguous gaps, spatial undersampling, and coordinate errors all increase the error. A smooth interpolated scalp map does not establish that the original waveform has been recovered.

### 5. Rank, covariance, and connectivity of interpolated data

If the valid channels are ordered first and the bad channels after them, the complete output is

$$
\tilde X=
\begin{bmatrix}I_g\\W\end{bmatrix}X_G
=AX_G .
$$

Therefore

$$
\operatorname{rank}(\tilde X)\le\operatorname{rank}(X_G)\le g.
$$

This is a direct algebraic consequence of fixed linear interpolation: although the output has $g+b$ channels, it does not add independent measurement dimensions. Subsequent average referencing, projection, and ICA component removal may further change the rank; the actual loss cannot simply be summed from the number of operations.

For centered data, the covariance satisfies

$$
\tilde C=A C_G A^\top.
$$

When $g<g+b$, the full covariance matrix may be singular. Algorithms that depend on covariance inversion, whitening, common spatial patterns (CSP), or Riemannian geometry must handle the effective rank explicitly. Regularization can improve numerical invertibility but does not create additional measurement information.

Because estimated channels share data from other sensors, interpolation may also change spatial correlation, spectral coherence, and the phase locking value (PLV). Kang et al. used hold-out validation on 64- and 128-channel resting EEG and found that spherical spline interpolation can cause PLV overestimation, especially for neighboring electrodes, and that the effect depends on the interpolation parameters and frequency band (Kang et al., 2015, Neuropsychiatr Electrophysiol). Measured and interpolated channels therefore cannot be assumed by default to carry equal evidential value in connectivity analysis.

If each epoch uses a different $W_i$, the spatial transformation differs across epochs; even if the concatenated overall matrix superficially has a higher numerical rank, this does not mean that an individual epoch has recovered independent spatial information.

### 6. Epoch rejection: peak-to-peak and multi-metric criteria

Define the segmented data $X_i\in\mathbb R^{C\times L}$, where $i$ is the epoch index and $L$ the number of samples per segment. The peak-to-peak amplitude (PTP) of the $c$-th channel in the $i$-th epoch is

$$
p_{ic}=\max_{1\le t\le L}X_{ict}-\min_{1\le t\le L}X_{ict}.
$$

The unit is the same as the raw voltage. With a channel threshold $\tau_c$, the bad-channel mask is

$$
M_{ic}=\mathbf1(p_{ic}>\tau_c).
$$

A fixed global threshold is equivalent to setting all $\tau_c$ to the same value. Beyond this, flat thresholds, spectral anomalies, gradients, clipping fraction, auxiliary sensors, behavioral errors, and predefined time windows can also be used as metrics. Behaviorally invalid epochs and electrophysiologically contaminated epochs should retain separate rejection reasons.

PTP is unaffected by a constant baseline offset within the epoch but is affected by the time-window length, filtering, sampling rate, and noise structure. It cannot by itself detect persistent flatness, bridging, low-amplitude anomalies, or all non-target physiological activity. Longer epochs have more opportunity to contain extremes, so the same threshold cannot be applied across durations without validation.

### 7. Autoreject: data-driven thresholds and local repair

Autoreject uses robust cross-validation to estimate PTP thresholds suited to the current data and, on the basis of the number of bad sensors, decides between local repair and epoch rejection (Jas et al., 2017, NeuroImage).

#### Global threshold

Let $p_i=\max_c p_{ic}$, and let $\mathcal T_k,\mathcal V_k$ be the training and validation epochs of the $k$-th fold, respectively. The valid training set under candidate threshold $\tau$ is

$$
\mathcal G_k(\tau)=\{i\in\mathcal T_k:p_i\le\tau\}.
$$

Compute the pointwise mean of the retained training epochs and the pointwise median of all validation epochs:

$$
\bar X_k(\tau)=\frac1{|\mathcal G_k(\tau)|}
\sum_{i\in\mathcal G_k(\tau)}X_i,\qquad
\tilde X_k=\operatorname{median}_{i\in\mathcal V_k}X_i.
$$

The optimization objective is

$$
\tau^*=\arg\min_{\tau\in\Phi}
\frac1K\sum_{k=1}^K\|\bar X_k(\tau)-\tilde X_k\|_F.
$$

$\Phi$ is the set of candidate thresholds; $\|\cdot\|_F$ is the Frobenius norm. If a fold has no valid training epochs, the mean is undefined and that configuration should be treated as unusable. For data whose candidate shapes are all consistent, normalizing by the same constant to a root-mean-square error (RMSE) does not change the optimal threshold selection.

The validation median is relatively robust to a small number of extreme waveforms; however, if most validation epochs are contaminated in the same channel and at the same instants, or if genuine activity cannot be distinguished from the anomaly pattern, the median still deviates from the target neural signal. The optimization yields a threshold that is better relative to this statistical objective; it does not directly yield artifact-free physiological ground truth.

#### Local thresholds, consensus, and the number of repairs

The local method estimates a separate $\tau_c$ for each sensor, builds $M_{ic}$, and then computes the number of bad channels per epoch:

$$
q_i=\sum_{c=1}^C M_{ic}.
$$

Let $\kappa$ be the bad-channel-count threshold for epoch rejection and $\rho$ the maximum number of channels that may be interpolated in a single retained epoch. The basic logic is:

1. When $q_i\ge\kappa$, exclude the entire epoch.
2. When $q_i<\kappa$, repair up to $\min(q_i,\rho)$ bad channels in order of anomaly severity.
3. When $\rho<q_i<\kappa$, unrepaired anomalous channels may remain; the actual rejection log should be inspected, and the retained epoch should not be called fully clean.

The original paper ranks channels marked as bad by PTP score and handles the most anomalous channels first. The local method performs a grid search over candidate $(\rho,\kappa)$ and selects parameters by the error between the training mean and the validation median after repair and rejection; $\rho$ should not independently be set beyond what the available spatial coverage permits. Software interfaces usually express `consensus` as a proportion, corresponding to the integer $\kappa$ of the original paper; the exact rounding and comparison logic follow the version (Jas et al., 2017, NeuroImage, Equation 8 and "Data augmentation").

#### Persistent bad channels and data augmentation

If a channel is contaminated in all epochs, the raw validation median may also be contaminated, and cross-validation may tend to retain too many bad epochs. The original Autoreject paper introduces leave-one-sensor-out spatial interpolation to construct augmented data for per-sensor threshold estimation, increasing the proportion of relatively reliable observations.

This augmentation still depends on the other channels and on the reliability of spatial prediction; it is not guaranteed to help when most channels are contaminated, when the missing locations are concentrated, or when neighbors are likewise invalid. Independent persistent-bad-channel labeling and hardware quality checks remain valuable.

## Implementation workflow and key parameters

### 1. Continuous-recording-level processing

1. Save the raw data and metadata, and verify channel types, electrode coordinates, reference, event times, acquisition-device state, and recording units.
2. Mark missing, flat, clipped, hardware-fault, and long-unusable intervals. Add spatial and differential checks for bridging or shared anomalies.
3. Compute amplitude, spectral, correlation, and spatial-predictability metrics with the predetermined frequency band and windows; the provisional filtering used in the fitting stage need not be identical to the final analysis filtering.
4. Exclude clearly failed channels, choose a robust reference or build the reference only from trusted channels, and check quality after updating the reference.
5. Decide when to repair persistent bad channels according to downstream requirements. If ICA or a covariance model is subsequently fitted, it may be fitted on the actually valid channels first and the layout then completed through an explicit spatial reconstruction strategy; if interpolation must be performed in advance, configure the downstream model according to the actual rank.

The default order differs across tools; follow the objective and the actual implementation, and avoid repeated interpolation and repeated referencing.

### 2. Segmented-data-level processing

1. Specify events, baseline, trial/epoch length, and permitted boundaries. Check the overlap between contiguous bad segments and events.
2. Select detection thresholds on training data or predefined independent calibration data, or fix task-based rules in advance.
3. Build a trial × channel quality matrix and distinguish persistent bad channels, local bad channels, and globally bad epochs.
4. Interpolate repairable local bad channels; reject the entire epoch when there are too many bad channels, the spatial distribution is unfavorable, the target channel cannot be reliably estimated, or the anomaly cannot be separated.
5. Save the original epoch indices, the status of each channel, and the rejection reasons; compare the data retention rate and key features across conditions.
6. Carry the corresponding masks, spatial rank, and missing-data handling strategy into subsequent model fitting and final evaluation.

If tools such as Autoreject or PREP are used, the output of each layer should still be recorded separately, not only the final cleaned result.

### 3. Parameter recording

| Parameter | Unit/type | Basis for setting |
| --- | --- | --- |
| Bad-channel detection window length and step | s, samples | Anomaly duration, sampling rate, target frequency band |
| Amplitude, flatness, and clipping thresholds | V, μV, ratio | Device dynamic range and target physiological activity |
| Correlation and predictability thresholds | Dimensionless | Spatial coverage, reference, frequency band, and task |
| RANSAC subset size, random seed | Count/ratio, integer | Number of valid channels and repeatability |
| Electrode coordinates, sphere center | Coordinate system, length unit | Actual measurement and layout |
| Spline order $m$ | Integer | Spatial smoothness and reconstruction fidelity |
| Legendre truncation order $N_L$ | Integer | Kernel approximation and spatial detail |
| Regularization $\lambda$ | Dimensionless (normalized kernel) | Numerical stability, cross-validation |
| PTP threshold $\tau_c$ | V or μV | Specify the computation band, time window, and channel type |
| Repair cap $\rho$ and rejection threshold $\kappa$ | Integer or corresponding ratio | Bad-channel distribution and repair error |
| Number and grouping of parameter-learning folds | Integer, trial/session group | Sample size and evaluation independence |

There is no maximum bad-channel proportion that applies universally across channel densities, tasks, participants, and preprocessing states. Even with the same number of bad channels, a loss concentrated in the target brain region and an evenly dispersed loss may have completely different effects on decoding.

### 4. Software implementation entry points

- PREP: bad-channel detection and robust referencing for continuous data. The original paper provides data and implementation entry points; [PREP MATLAB project](https://github.com/VisLab/EEG-Clean-Tools).
- MNE-Python 1.8: `info['bads']` stores the global bad-channel labels; `interpolate_bads()` repairs the channels of the corresponding object. Note that bad-channel labels may be reset after repair, so the original list should be saved separately. `Epochs.drop_bad()` performs epoch rejection; retain `selection`, `drop_log`, and the original event indices (MNE-Python, 1.8, Bad Channels; MNE-Python, 1.8, Epochs).
- Autoreject: [official explanation documentation](https://autoreject.github.io/stable/explanation.html); `AutoReject.fit()` learns the configuration and `transform()` processes compatible epoch data. `n_interpolate`, `consensus`, `threshes_`, and the rejection log are used to record the local repair configuration. The dynamic documentation currently shows 0.5.2 on that page; actual execution should pin the release version and code commit (Autoreject, 0.5.2, Explanation).

Note that the internal voltage unit of EEG in MNE is V. If reporting in μV, convert explicitly; threshold values cannot be copied directly across units.

## Performance evaluation and quality control

### 1. Bad-channel detection performance

When labeled ground truth is available, true positives (TP), false positives (FP), true negatives (TN), and false negatives (FN) can be counted:

$$
\mathrm{Sensitivity}=\frac{TP}{TP+FN},\qquad
\mathrm{Specificity}=\frac{TN}{TN+FP},
$$

$$
\mathrm{Precision}=\frac{TP}{TP+FP}.
$$

Each denominator must be nonzero. The unit of evaluation must be stated explicitly: channels, channel × epoch, or time windows. Expert manual labels may be inconsistent, and the type and degree of true bad channels are also difficult to obtain as complete ground truth. Artificial contamination injection can provide controlled labels but does not necessarily represent natural contamination and its dependence on neural activity.

The empirical detection rates of PREP and FASTER come from their respective contamination types, data, and evaluation designs; a ranking of algorithms should not be derived directly from the percentages.

### 2. Interpolation fidelity

Choose uncontaminated measured channels as held-out ground truth and interpolate using only the other channels. For multiple held-out positions, test isolated, adjacent-cluster, edge, and target-brain-region gaps separately. The interpolation weights must not be estimated using the signal of the held-out channel.

Let $x_b$ be the true held-out waveform and $\hat x_b$ the estimated waveform:

$$
\mathrm{RMSE}_b=\sqrt{\frac1L\sum_{t=1}^{L}
(\hat x_b(t)-x_b(t))^2},
$$

$$
\mathrm{NRMSE}_b=\frac{\|\hat x_b-x_b\|_2}{\|x_b\|_2}.
$$

RMSE is in voltage units; NRMSE is dimensionless and requires a nonzero norm of the true waveform. In addition, report waveform correlation, amplitude deviation, band-power error, event-related potential peak and latency, target spatial map, and changes in connectivity metrics.

A high correlation coefficient does not mean the amplitude is accurate; a small RMSE does not guarantee fidelity of phase or target spatial features. For PLV:

$$
\mathrm{PLV}_{ab}=\left|\frac1L\sum_{t=1}^L
e^{\mathrm i(\phi_a(t)-\phi_b(t))}\right|,
$$

where $\phi$ is the phase angle obtained from the predefined frequency band and phase-estimation method. Measured and estimated waveforms must be compared using exactly the same analysis. Interpolation that shares data may increase PLV without indicating genuinely stronger coupling between brain regions (Kang et al., 2015, Neuropsychiatr Electrophysiol).

### 3. Epoch retention rate and selection bias

Let $N_0$ be the original evaluable epochs and $N_{\rm keep}$ the finally retained epochs:

$$
r_{\rm keep}=N_{\rm keep}/N_0,\qquad
r_{\rm reject}=1-r_{\rm keep}.
$$

The retention rate should be reported by task condition $y$, participant, session, and epoch stage. The denominator should state explicitly whether behaviorally erroneous, event-missing, or unsegmentable epochs have already been excluded.

Let $S=1$ denote retention. After rejection the label distribution satisfies

$$
P(Y=y\mid S=1)=
\frac{P(S=1\mid Y=y)P(Y=y)}{P(S=1)}.
$$

This is a conditional probability relation. When the retention probability differs across conditions, the cleaned sample distribution may differ from that of the original experiment. Even if the retention proportions are the same, the target distribution may change if high-amplitude genuine responses or more difficult behavioral epochs within a class are selectively deleted.

For the event-related average (ERP) of a condition, under the ideal conditions of independent identically distributed epochs with finite variance, the standard error of the mean is approximately $\sigma/\sqrt{N}$. Reducing the number of epochs usually lowers estimation precision; but rejecting high-noise epochs may also reduce the residual variance. Practical comparisons should report the effective sample size, signal amplitude, and noise together, rather than pursuing only the maximum retention rate or the smoothest averaged waveform.

### 4. BCI validation and data leakage

- If bad channels, thresholds, interpolation parameters, or data standardization are learned across epochs, they should be fitted within the training fold and then applied to the validation and test folds; fixed, prespecified hardware quality rules are recorded separately.
- The internal cross-validation of Autoreject is used to select cleaning parameters and does not replace external validation of the final decoding model.
- Overlapping windows cut from the same event, or adjacent strongly correlated segments, should be grouped by original trial/session to avoid shared information between training and test.
- If an online system encounters a window it cannot process, it should report the rejection/abstention rate, the effective prediction coverage, and its condition dependence; accuracy cannot be computed only on successfully output samples.
- When separate label-free calibration per session is permitted, that deployment assumption should be stated explicitly and distinguished from fully independent testing.
- For models that depend on spatial covariance and connectivity features, compare the actual effective rank, the way interpolated channels participate, and sensitivity after excluding interpolated channels.

These are quality-control recommendations derived from linear algebra, selection mechanisms, and the principle of independent validation, not uniform experimental acceptance thresholds.

## Relationship to brain-computer interfaces

Bad-channel handling directly affects spatial filtering, ERP classification, band power, connectivity features, and multi-session channel alignment in EEG BCIs.

In motor imagery BCIs, the loss of central or adjacent channels may affect event-related desynchronization (ERD) and CSP spatial filtering; local interpolation keeps the model input size consistent but cannot guarantee preservation of the original motor-related information. In P300 BCIs, epoch rejection may change the ratio of target to non-target trials and reduce the number of averaged or training samples.

The original PREP paper further examined the relation between processing and classification on 64-channel visual oddball data from 18 participants; the tests included LDA, HDCA, and dimensionality-reduced versions, and specifically considered the linear dependence introduced by interpolation. This supports evaluating bad channels, referencing, rank, and downstream classification jointly; it does not mean that any interpolation configuration improves BCI accuracy (Bigdely-Shamlo et al., 2015, Front Neuroinform, "Effect of pipeline on downstream calculations").

An online BCI can use precomputed spatial matrices and quality criteria to handle local anomalies, but if the set of bad channels changes dynamically, matrix updating, feature-distribution drift, and computational latency must be validated. In severe anomaly cases, retain an explicit invalid-output state and do not treat estimated waveforms as actually valid observations to keep controlling an external device unconditionally.

## Representative studies and reproduction information

### Perrin et al. (1989): the classic spherical spline method

Proposed a spherical spline method for spatial mapping of scalp potential and current density. Its spherical kernel and linear coefficient solution were later used by several EEG software packages for bad-channel repair.

Source verification: journal bibliographic information and the mathematical formulas in the versioned MNE-Python implementation documentation. The specific experimental values of the classic paper were not verified item by item from the full text in this round and are therefore not supplied.

### PREP: Bigdely-Shamlo et al. (2015)

The study constructed a standardized preprocessing pipeline for continuous EEG, including line-noise handling, robust referencing, and multiple bad-channel criteria. The controlled validation of bad-channel detection used five 32-channel recordings, 160 channels in total, of which 42 channels were given different types of artificial contamination.

The totals in Table 3 of the original paper are TP=34, FP=3, TN=115, FN=8, giving a sensitivity of about 81% and a specificity of about 97%. These results pertain to the specified artificial contamination and default detection pipeline; they are not a general detection rate for all types of bad channels in natural data. The original paper also compared spherical interpolation with other interpolation choices and reported lower estimated correlation at the edges of the electrode cap.

Reproduction pointers: the open full text sections "Noisy channel detection", "Interpolation of bad channels", and "Evaluation of noisy channel detection", Tables 2–4; bad-channel detection parameters are in the corresponding methods sections. [Open full text](https://doi.org/10.3389/fninf.2015.00016).

### FASTER: Nolan et al. (2010)

FASTER (Fully Automated Statistical Thresholding for EEG artifact Rejection) uses several classes of statistical metrics to automatically identify EEG anomalies; validation included 47 simulated and 47 real datasets covering 32-, 64-, and 128-electrode arrays. The abstract reports that, in its evaluation of contaminated-channel, eye-movement, electromyographic, linear-trend, and white-noise detection, sensitivity and specificity exceeded 90%; contaminated-epoch detection typically exceeded 60%.

This difference shows that channel detection and epoch detection differ in difficulty and evaluation object (Nolan et al., 2010, J Neurosci Methods). Its bad-channel detection rate cannot substitute for epoch-identification ability, nor can it be ranked directly against PREP percentages obtained under different injection conditions.

Reproduction pointers: PubMed abstract of the original paper; the detailed thresholds, full experimental tables, and data versions await full-text verification.

### Autoreject: Jas et al. (2017)

The study proposed global and local rejection strategies, using robust cross-validation error to determine thresholds and, in the local version, jointly selecting the number of repairs and the epoch rejection condition. The original paper evaluated the method on several public EEG/MEG datasets and also discussed the problem that persistent bad sensors contaminate the validation median, along with the leave-one-sensor-out interpolation augmentation strategy.

Its main contribution is to make thresholds and local repair rules data-learned, so that a single fixed amplitude value need not be applied to all participants. The cross-validation metrics and control comparisons have a specific data and neural-response evaluation context; the algorithm cannot guarantee that retained epochs are completely contamination-free.

Reproduction pointers: the open archived body text sections "Autoreject (global)", "Autoreject (local)", and "Data augmentation", Equation 8, and Figure 1; [original archive](https://pmc.ncbi.nlm.nih.gov/articles/PMC7243972/); official explanation documentation. This round did not run the public data and numerical comparisons of the complete original paper and therefore does not supply unverified per-dataset performance.

### Kang et al. (2015): negative evidence on phase synchrony

The study used hold-out cross-validation on 64- and 128-channel resting EEG and systematically varied the spherical spline order, Legendre truncation order, and regularization parameter. It found that interpolation can overestimate inter-channel PLV, especially for neighboring channels, and that the effect depends on the frequency band and parameter combination.

Under the conditions of that study, the combination $m=3$, $N_L=50$, $\lambda=10^{-8}$ outperformed some commonly used settings it compared and yielded phase-synchrony estimates close to the original waveforms. This is an experimental result for that data and target metric, not a uniformly optimal combination for ERP, CSP, or any scalp layout.

Reproduction pointers: results and discussion of the open full text, especially the interaction of the three spline parameters and the near/far electrode PLV error. [Open full text](https://doi.org/10.1186/s40810-015-0009-5).

## Applicability limits and failure conditions

1. A statistical outlier in bad-channel detection is not equivalent to hardware failure; genuine neural signals may be mislabeled, especially with low channel counts, prominent local activity, and task-related high-amplitude signals.
2. A shared reference, bridged electrodes, and multiple simultaneously anomalous channels can invalidate the correlation criterion; high correlation does not necessarily indicate good recording quality.
3. Interpolation cannot restore independent measurements that have been lost. Contiguous adjacent bad channels, missing target regions, edge electrodes, coordinate errors, and sparse layouts reduce identifiability.
4. Spline smoothing and regularization can change amplitude, spatial gradient, covariance, effective rank, and phase synchrony. Additional validation is required when used for brain connectivity, source estimation, and spatial filtering.
5. Epoch rejection may cause condition-dependent sample selection bias. Reporting only post-cleaning accuracy or the number of retained epochs is insufficient to judge quality.
6. The PTP criterion cannot identify all low-amplitude, flat, or persistent contamination; a fixed threshold also cannot distinguish high-amplitude genuine physiological activity. Internal cross-validation is not neural-signal ground truth.
7. The Autoreject validation median may be unreliable when most epochs are systematically contaminated; spatial augmentation likewise depends on valid neighboring observations.
8. Different spatial repairs per epoch produce different statistical transformations; the shape or numerical rank of the final concatenated data alone does not establish that the original spatial information has been recovered.
9. Different software implementations, sampling rates, filtering, time windows, and units affect thresholds; versions and parameters must be pinned, and the original labels of bad channels and epochs retained.

This round verified the detection criteria and experimental tables of the open PREP full text, the algorithm and objective function of the open Autoreject archive, the versioned formulas and usage documentation of MNE 1.8, and the validation study of spherical spline effects on phase synchrony. The full-text experimental details of the classic Perrin and FASTER papers were not fully verified; no independent data-reproduction experiments were run, and the dynamic code entry points were not pinned to commits.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Perrin et al., 1989, Electroencephalogr Clin Neurophysiol) | Perrin F, Pernier J, Bertrand O, Echallier JF. 1989. Spherical splines for scalp potential and current density mapping | 72(2):184–187 | [10.1016/0013-4694(89)90180-6](https://doi.org/10.1016/0013-4694\(89\)90180-6) | Original method | Classic bibliographic information; mathematical principles combined with versioned MNE documentation; full-text experiments not fully verified |
| (Bigdely-Shamlo et al., 2015, Front Neuroinform) | Bigdely-Shamlo N, Mullen T, Kothe C, Su KM, Robbins KA. 2015. The PREP pipeline: standardized preprocessing for large-scale EEG analysis | 9:16 | [10.3389/fninf.2015.00016](https://doi.org/10.3389/fninf.2015.00016) | Open original study | Noisy channel detection, robust referencing, interpolation, Tables 2–4, and downstream classification; inconsistent RANSAC window-length description |
| (Nolan et al., 2010, J Neurosci Methods) | Nolan H, Whelan R, Reilly RB. 2010. FASTER: Fully Automated Statistical Thresholding for EEG artifact Rejection | 192(1):152–162 | [PMID 20654646](https://pubmed.ncbi.nlm.nih.gov/20654646/) | Original method and validation | Complete abstract; simulated and real data, channel and epoch detection metrics; individual full-text values not verified |
| (Jas et al., 2017, NeuroImage) | Jas M, Engemann DA, Bekhti Y, Raimondo F, Gramfort A. 2017. Autoreject: Automated artifact rejection for MEG and EEG data | 159:417–429 | [10.1016/j.neuroimage.2017.06.030](https://doi.org/10.1016/j.neuroimage.2017.06.030); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7243972/) | Open original study | Global and local methods, Frobenius norm, Equation 8, data augmentation, and repair limits |
| (Kang et al., 2015, Neuropsychiatr Electrophysiol) | Kang SS, Lano TJ, Sponheim SR. 2015. Distortions in EEG interregional phase synchrony by spherical spline interpolation: causes and remedies | 1:9 | [10.1186/s40810-015-0009-5](https://doi.org/10.1186/s40810-015-0009-5) | Open original validation | Relevant methods, results, and discussion of the full text; 64/128-channel resting EEG, PLV overestimation, and dependence on spline parameters |
| (MNE-Python, 1.8, Implementation) | MNE-Python. Algorithms and other implementation details: Spherical spline interpolation (EEG) | 1.8.0 versioned documentation | [Implementation](https://mne.tools/1.8/documentation/implementation.html) | Official technical documentation | Unit-sphere coordinates, kernel function, and coefficient matrix; not run |
| (MNE-Python, 1.8, Bad Channels) | MNE-Python. Handling bad channels | 1.8.0 versioned documentation | [Bad channels](https://mne.tools/1.8/auto_tutorials/preprocessing/15_handling_bad_channels.html) | Official technical documentation | Bad-channel labeling, interpolation, and label retention; not run |
| (MNE-Python, 1.8, Epochs) | MNE-Python. mne.Epochs API | 1.8.0 versioned documentation | [Epochs](https://mne.tools/1.8/generated/mne.Epochs.html) | Official technical documentation | Epoch rejection, selection indices, and logs; not run |
| (Autoreject, 0.5.2, Explanation) | Autoreject developers. Explanation | Dynamic documentation, page shows 0.5.2; verified 2026-12-08 | [Explanation](https://autoreject.github.io/stable/explanation.html) | Official technical documentation | Global-threshold cross-validation; local method combined with the original paper; code commit not pinned |
