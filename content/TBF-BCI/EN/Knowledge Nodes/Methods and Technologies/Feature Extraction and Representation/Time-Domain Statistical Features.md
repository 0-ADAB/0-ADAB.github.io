---
publish: true
aliases:
  - Time-domain statistical features
  - Time-domain parameters
  - Hjorth parameters
  - Time-domain features
title: Time-Domain Statistical Features
description: Computes amplitude, dispersion, distribution shape, rate of change, and temporal-dependence statistics from continuous neural signals within finite time windows, clarifying their units, sampling dependence, noise bias, and neural-decoding validation conditions.
created: 2026-12-19T06:26:15.060Z
---

# Time-Domain Statistical Features

> **One-line introduction:** Time-domain statistical features compute statistics of amplitude distribution, energy, waveform change, and temporal dependence within a well-defined time window of neural signals, supporting neural-state recognition and continuous decoding with low-dimensional representations; some of these statistics have strict correspondences to spectral moments (Hjorth, 1970, Electroencephalogr Clin Neurophysiol; Vidaurre et al., 2009, Neural Netw).

## Quick Understanding

An EEG time window contains hundreds of voltage samples. If the goal is to detect changes in rhythmic amplitude, variance or mean square can compress the whole segment; if the goal is to describe the direction of local potential, a signed mean can be used; if one needs to distinguish how fast the waveform changes, difference variance, Hjorth mobility, or autocorrelation can be used. Different statistics retain different information: two waveforms with the same mean can have different energy, and waveforms with the same energy can have different temporal structure.

These features do not require explicitly computing a Fourier transform, but that does not mean they are independent of frequency. Actual classification performance is jointly determined by frequency band, spatial filtering, time window, task, and training data (Vidaurre et al., 2009, Neural Netw).

## Method Objectives and Applicability Conditions

### 1. Objects and Boundaries

The input is a continuous signal with a defined reference, sampling rate, units, timestamps, and validity flags. Let one window of channel $c$ be $x_c[n]$, $n=0,\ldots,N-1$, with sampling rate $f_s$ (Hz) and sampling interval $\Delta t=1/f_s$ (s). The output can be a per-channel feature vector and its cross-channel concatenation; the same features can also be computed on virtual channels after explicit spatial filtering.

| Object | Available features | Should not be confused with |
| --- | --- | --- |
| EEG, ECoG, LFP | mean, variance, RMS, difference statistics, autocorrelation | potential variance is not neuronal firing rate |
| MEG | analogous continuous-signal statistics | potential units cannot be applied to magnetic fields |
| Low-frequency neural potentials | local mean, slope, area | baseline drift is not necessarily a task effect |
| fNIRS concentration changes | window mean, slope, etc. | do not represent millisecond neural electrical activity |
| Spike events | counts, firing rate, and interval statistics | belong to a different observation model from continuous waveform statistics |

This node focuses on finite-window statistics of continuous waveforms. Specialized measurement of event-locked components is covered by ERP amplitude and latency features; construction of spike events into counts is handled by the neural firing rate and temporal binning node. Autocorrelation and autoregressive features are included here as temporal-dependence extensions, without developing full time-frequency analysis or population latent-variable models.

### 2. Features Are Measurement Conventions, Not Unique Correspondences to Physiological Quantities

The same neural source can produce different variances and peaks under different references, gains, frequency bands, or spatial mixing. Let $x'=ax+b$ with constants $a,b$; then the mean becomes $a\bar x+b$ and the variance becomes $a^2v$. Therefore units, gain, and reference should be unified before cross-device comparison; across sessions, baseline and noise changes must also be checked.

The population parameters corresponding to a statistic generally depend on local stationarity. For nonstationary events, window statistics can still serve as descriptive quantities but should not be directly interpreted as parameters of a constant stochastic process. When a window contains missing, saturated, or bad-channel data, the effective sample count should be reported at the same time, rather than filling with zeros and assuming the signal is valid.

## Basic Principles

### 1. Location, Amplitude, and Energy

Using descriptive moments with denominator $N$:

$$
\bar x=\frac1N\sum_nx[n],\quad
m_q=\frac1N\sum_n(x[n]-\bar x)^q,\quad
v=m_2.
$$

If $x$ is in $\mu{\rm V}$, the mean, standard deviation $\sqrt v$, and RMS are in $\mu{\rm V}$, and the variance is in $\mu{\rm V}^2$. Under i.i.d. samples, the unbiased form for estimating population variance is $Nv/(N-1)$, but neural time series usually exhibit autocorrelation; the $N-1$ correction cannot automatically remove correlated-sampling bias.

$$
{\rm RMS}=\sqrt{\frac1N\sum_nx[n]^2},\qquad
{\rm RMS}^2=v+\bar x^2,\qquad
{\rm MAV}=\frac1N\sum_n|x[n]|.
$$

RMS contains both DC and fluctuation components; only after mean removal does the square of RMS equal the variance above. MAV is the mean absolute amplitude, distinct from the signed mean. The discrete sum of squares $E_d=\sum_n x[n]^2$ changes with sample count; if used to approximate a continuous squared integral, it should be multiplied by $\Delta t$, giving units $\mu{\rm V}^2{\rm s}$, not a physical joule without an impedance definition.

For example $x=[-2,0,2,4]\,\mu{\rm V}$ has mean 1, variance 5, RMS $\sqrt6$, and MAV 2. This is an arithmetic illustration of the definitions, not experimental data. Peak-to-peak is 6, but a single large artifact can dominate it.

### 2. Distribution Shape and Robust Statistics

Standardized third and fourth central moments:

$$
g_1=\frac{m_3}{m_2^{3/2}},\qquad
g_2=\frac{m_4}{m_2^2}-3.
$$

Here $g_2$ is excess kurtosis, which is zero for a Gaussian population. Pearson kurtosis does not subtract 3; small-sample bias corrections differ across software. Both are undefined when $m_2=0$. Higher moments are especially dominated by a few large spikes, which may reflect genuine transients or electrode/EMG contamination; high kurtosis cannot automatically be interpreted as a specific neural activity.

Median $m$, interquartile range, and median absolute deviation:

$$
{\rm IQR}=Q_{0.75}-Q_{0.25},\quad
{\rm MAD}=\operatorname{median}_n|x[n]-m|.
$$

Under a Gaussian population assumption, $1.4826\,{\rm MAD}$ can serve as a robust scale estimate of the standard deviation (since $1/\Phi^{-1}(0.75)\approx1.4826$). In non-Gaussian signals this constant does not make MAD equal to the true standard deviation. For tasks containing important rare events, robust statistics may suppress task-relevant information and must be tested with independent task data.

### 3. Waveform Rate of Change, Path Length, and Zero Crossing

Let $d[n]=x[n]-x[n-1]$, $n=1,\ldots,N-1$. The following are common descriptive statistics with explicit computational conventions:

$$
{\rm WL}=\sum_{n=1}^{N-1}|d[n]|,\qquad
{\rm MFD}=\frac{{\rm WL}}{N-1},\qquad
{\rm TVrate}=\frac{{\rm WL}}{(N-1)\Delta t}.
$$

WL (waveform length) has the same units as the original signal; TVrate is total change per unit time, in amplitude/s. Sampling rate, noise bandwidth, and window length all affect path length, so normalization by time or sample count does not guarantee full comparability across sampling rates. Mean absolute difference and difference RMS use L1 and L2 statistics respectively; the latter emphasizes large changes.

The number of zero crossings can be defined as

$$
Z=\sum_{n=1}^{N-1}\mathbb1[(x[n]-b)(x[n-1]-b)<0].
$$

$b$ is an explicit baseline, and samples exactly equal to the baseline need a separate rule. Counting may be triggered only when the amplitude difference exceeds a noise threshold, or hysteresis may be used to avoid repeated triggering by noise. Zero crossing is not an exact dominant-frequency estimate for general random waveforms; DC offset, low-amplitude noise, and multifrequency superposition all change the result. For a noiseless single sinusoid, away from endpoint effects there are about two zero crossings per cycle, which is only a special case.

### 4. Hjorth Parameters and Their Spectral Connections

Hjorth's activity, mobility, and complexity organize time-domain description through variance and derivative variance (Hjorth, 1970, Electroencephalogr Clin Neurophysiol; Vidaurre et al., 2009, Neural Netw).

$$
A(x)=\operatorname{Var}(x),\quad
M(x)=\sqrt{\frac{A(\dot x)}{A(x)}},\quad
C(x)=\frac{M(\dot x)}{M(x)}
=\frac{\sqrt{A(\ddot x)A(x)}}{A(\dot x)}.
$$

If derivatives are computed in seconds, mobility has units $\mathrm{s}^{-1}$ (angular-frequency scale) and complexity is dimensionless. If the code merely uses `diff(x)` without dividing by $\Delta t$, mobility is on a sampling-step scale and cannot be called Hz. Activity is mean-removed fluctuation energy, not raw RMS squared.

For a zero-mean wide-sense stationary continuous process with mean-square derivatives, let the two-sided PSD be $S_x(f)$ and define angular-frequency moments

$$
\mu_{2k}=\int_{-\infty}^{\infty}(2\pi f)^{2k}S_x(f)\,df.
$$

Then $A(x)=\mu_0$, $M^2=\mu_2/\mu_0$, $C^2=\mu_4\mu_0/\mu_2^2$. By Cauchy–Schwarz, in the ideal population $C\ge1$ (with nonzero denominator). A single nonzero-frequency sinusoid over an integer number of cycles or in population average has $M=2\pi f$, $C=1$; multifrequency components generally increase complexity. Finite windows, difference boundaries, and different centering methods may make measured values deviate from this ideal relation and should not be judged as data errors on that basis.

The squared magnitude response of the discrete first difference divided by $\Delta t$ is

$$
|H_1(f)|^2=4f_s^2\sin^2(\pi f/f_s).
$$

At low frequencies it approximates $(2\pi f)^2$; near Nyquist it is no longer equal to a continuous derivative. The squared magnitude response of the second difference is the square of this expression. High-frequency noise is amplified by higher-order differences, so resampling and anti-aliasing must be consistent.

### 5. General Time-Domain Parameters (TDP)

Starting from Hjorth parameters, Vidaurre et al. studied the variance of the raw signal and of derivatives of different orders as EEG BCI features. Their core construction can be expressed as

$$
D_0x=x,\quad D_kx[n]=D_{k-1}x[n]-D_{k-1}x[n-1],\quad
u_k=\log\big(\operatorname{Var}(D_kx)+\epsilon\big).
$$

This uses differences, logs, and a positive floor as an implementable illustration and does not claim that $\epsilon$ or the derivative orders are unified defaults of the original paper. Because different orders weight frequencies differently, TDP can encode changes in spectral distribution without estimating band power one band at a time. When true derivatives are used, units should be recorded; taking the log of a dimensional variance can first divide by a fixed reference variance of the same unit, or fix a numerical unit and state the convention.

TDP is not a synonym for an arbitrary patchwork of hand-crafted statistics. The original study examined classification without target-specific individual data and transfer from no-feedback calibration to feedback; the result cannot be extended to claim that all time-domain features outperform frequency-domain features (Vidaurre et al., 2009, Neural Netw).

### 6. Autocorrelation and Autoregressive Features

Mean and variance ignore temporal order. Let $u[n]=x[n]-\bar x$; one biased sample autocovariance estimate is

$$
\hat\gamma(k)=\frac1N\sum_{n=k}^{N-1}u[n]u[n-k],\qquad
\hat\rho(k)=\frac{\hat\gamma(k)}{\hat\gamma(0)}.
$$

The denominator may also be $N-k$; the convention must be recorded. Autocorrelation peaks can reflect repetitive structure or oscillatory periods, but narrowband filtering itself produces strong autocorrelation. Autocorrelation features of adjacent windows tend to be mutually dependent.

A scalar AR($p$) model predicts the current sample from past samples:

$$
x[n]-\mu=\sum_{k=1}^p a_k(x[n-k]-\mu)+e[n].
$$

The model coefficients $a_k$ and innovation variance $\sigma_e^2$ can serve as features. Under a stable AR process with white innovations, the two-sided PSD per Hz is

$$
S_x(f)=\frac{\sigma_e^2/f_s}{|1-\sum_{k=1}^pa_ke^{-i2\pi fk/f_s}|^2}.
$$

Coefficients can be estimated by least squares, Yule–Walker, or Burg-type methods; differences in method, model order, and stabilization change the result. Multivariate AR further uses the history of different channels; the number of parameters is about $pC^2$ (excluding intercept and noise covariance), prone to overfitting in high-dimensional short windows. Anderson et al.'s mental-task EEG study examined scalar and multivariate AR features; their results support feasibility of this route, not a best model across tasks (Anderson et al., 1998, IEEE TBME).

### 7. Slow Potentials, Slope, and Local Motor Potential

If one wants to preserve waveform direction, a fixed-window mean is more appropriate than variance. The least-squares slope within a window is

$$
\hat\beta=\frac{\sum_n(t_n-\bar t)(x[n]-\bar x)}
{\sum_n(t_n-\bar t)^2}.
$$

The unit is amplitude/s. The slope is a linear approximation within a specified window and cannot identify the full response shape from a single slope. The local motor potential (LMP) uses local time-domain potential information in cortical-surface motor decoding; the study showed it can provide important kinematic information. ECoG results cannot be directly treated as equivalent scalp EEG performance (Schalk et al., 2007, J Neural Eng).

## Implementation Flow and Key Parameters

### 1. From Continuous Signals to Traceable Features

1. Fix channel reference, sampling rate, physical units, and the continuous-data time base; check bad channels, saturation, missing data, and filtering status.
2. Define the prediction time $t$, window width $T_w$, and step $h$ for the use case. A real-time system uses data already arrived within $[t-T_w,t]$; event-locked tasks record event times separately.
3. Split raw trials, sessions, or independent continuous blocks first, then generate overlapping windows; training statistics, spatial filters, and feature selection are fitted within the corresponding training folds.
4. Choose bandwidth, centering, differencing, and robust statistics for the required features, recording endpoints, missing values, and denominator conventions.
5. Combine channels, frequency bands, windows, statistics, and parameters into a fixed feature dictionary; retain validity masks, timestamps, and original units.
6. Select window length, step, and statistic combinations on a development set, then freeze and evaluate on independent test data. Online implementations additionally verify end-to-end latency.

The above is an engineering organization based on time-domain features and single-trial decoding methods, not the complete processing protocol of a specific published study (Vidaurre et al., 2009, Neural Netw; Blankertz et al., 2011, NeuroImage; scikit-learn, 1.9.1, Common pitfalls).

### 2. Parameter Table

| Parameter | Role | Selection and check basis |
| --- | --- | --- |
| $f_s$, effective bandwidth | Actual frequency scale of differencing, zero crossing, and AR | Anti-aliasing, hardware filtering, cross-device consistency |
| $T_w$, $h$ | Information amount, output rate, latency | Task timescale; overlap does not add equal independent information |
| Variance denominator, moment correction | Numerical computation convention | Fixed software version and manual tests |
| Reference and mean removal | Changes amplitude, DC, cross-channel statistics | Distinguish measurement reference from feature standardization |
| Difference order | Degree of high-frequency weighting | Noise sensitivity, development-set evaluation |
| Zero-crossing threshold | Suppress noise triggering | Training/calibration noise statistics |
| AR order $p$ | Model complexity and spectral resolution | Stability, validation of prediction residuals |
| $\epsilon$ | Stability floor for log/division | Determined with fixed units and training data, record degradation ratio |

### 3. Recursion for Sliding Mean and Variance

For a moving window of fixed $N$, one can maintain $S_1=\sum x$ and $S_2=\sum x^2$; after removing $a$ and adding $b$, $S_1'=S_1-a+b$, $S_2'=S_2-a^2+b^2$, mean $S_1'/N$, variance $S_2'/N-(S_1'/N)^2$. The cost is constant per channel per sample, but when a large DC coexists with small fluctuations, the difference of squares can be unstable from floating-point cancellation. Practical engineering can use stable central-moment recursion, double precision, or periodic recomputation. A negative variance beyond floating-point tolerance should be treated as an implementation problem, not ignored after unconditional clipping.

Difference features can maintain a circular buffer of differences, but whether the first and last differences of a window extend outside the original window must be consistent. During initial startup, missing data, and state resets, do not output ordinary features from windows that are not fully valid.

### 4. Window Timing and Feature Stability

Take 250 Hz, a 1 s window, and a 0.1 s step as a pure configuration example: the window contains about 250 samples, output is about 10 times/s, and adjacent windows share about 90% of data. Output frequency is not the frequency of independent observations. If the model needs a full 1 s of evidence, the time to compute a single statistic cannot be taken as the total reaction latency.

For a stationary autocorrelated process, the finite-sample relation for the variance of the mean is

$$
\operatorname{Var}(\bar x)=\frac{\gamma(0)}{N}\left[1+2\sum_{k=1}^{N-1}(1-k/N)\rho(k)\right].
$$

Positive correlation can make the effective sample count far smaller than $N$. This formula follows from summing covariances and is not used to prove stationarity of a particular brain state. Resampling does not create additional independent neural information.

## Performance Evaluation and Quality Control

### 1. Numerical and Measurement Verification

- Use constants, unit sinusoids, gain transforms, impulse noise, and missing data for unit tests; constant signals have zero variance, and undefined quantities such as mobility should be explicitly flagged.
- Compare offline batch processing with online sliding-window implementations, reporting differences at boundaries, warm-up, packet loss, and floating-point precision.
- Check the sensitivity of each feature to different bandwidths, references, units, and window lengths; do not compare only final classification rates.
- Record available references such as eye movement, EMG, and contact state to confirm that feature effects are not task-synchronized artifacts.

### 2. Task Evaluation

For classification, report balanced accuracy, macro F1, confusion matrices, and subject/session-level distributions; for continuous tasks, report correlation coefficients, RMSE, $R^2$, and neural–behavioral time alignment. A correlation coefficient does not penalize all amplitude biases and cannot replace error metrics. Closed-loop tasks must report success rate, selection time, false triggers, control smoothness, and latency.

Comparisons must include at least simple amplitude/variance, band power in the same band, and candidates such as TDP or AR. Fix the data split, time budget, and classifier tuning procedure; if spatial filtering, frequency band, and classifier are changed simultaneously, the entire improvement cannot be attributed to one time statistic. Reference methods should also be allowed fair tuning (Vidaurre et al., 2009, Neural Netw; Blankertz et al., 2011, NeuroImage).

### 3. Generalization and Attribution

Changes from no feedback to feedback, across-day drift, and cross-subject amplitude differences need separate evaluation. Report feature distributions on independent days and model degradation, not random overlapping-window accuracy. If the purpose is to understand neural activity, prediction weights are not directly neural source strength; they must be combined with observation covariance and physiological validation (Haufe et al., 2014, NeuroImage).

## Relationship to Brain-Computer Interfaces

Motor-imagery EEG can use window variance, difference statistics, and AR coefficients to capture rhythm changes; event-related decoding such as P300 can organize spatiotemporal vectors with signed means over predefined time intervals; intracortical LFP and ECoG can use low-frequency local potentials or amplitude statistics processed with specified bandwidths. For resource-constrained real-time devices, recursive statistics can reduce the computation of repeatedly traversing historical windows, but low computational complexity does not mean low end-to-end latency or better control performance. Different paradigms require separate validation (Vidaurre et al., 2009, Neural Netw; Schalk et al., 2007, J Neural Eng; Blankertz et al., 2011, NeuroImage).

## Representative Studies and Reproduction Information

### 1. Hjorth's Time-Domain Description

The 1970 methods paper established the link between time-domain statistics and power-spectrum moments and discussed potential for online measurement. The original journal abstract and publication metadata were verified; the formulas were also cross-checked against public text excerpts from the 2009 TDP paper. Its evidence is a signal-description principle, not a BCI classification performance trial (Hjorth, 1970, Electroencephalogr Clin Neurophysiol).

### 2. TDP vs. Band-Power Comparison

Vidaurre et al.'s 2009 study collected single-day data from 80 healthy BCI novices, excluding 5 due to experimental problems affecting labels. The study distinguished two cases: no calibration data for the target individual and transition from calibration to feedback. The authors report that under the tested spatial-filtering conditions, TDP outperformed the compared band-power features in the first case and showed an advantage in the second. Here the study conditions and directional conclusion are retained; the full per-subject error table was not verified, so no unconfirmed improvement magnitude is filled in (Vidaurre et al., 2009, Neural Netw, Data and Abstract).

### 3. ECoG Kinematic Decoding

Schalk et al. decoded actual two-dimensional movement trajectories using human cortical-surface recordings, and among the features examined LMP provided the richest movement information. This result comes from actual movement data and cannot directly prove the performance of voluntary closed-loop control by paralyzed users. The abstract and publication identity were verified; electrode selection, windows, and full kinematic performance were not independently reproduced (Schalk et al., 2007, J Neural Eng).

### 4. Single-Trial ERP Classification and AR

Blankertz et al. organized low-SNR ERP decoding with linear spatiotemporal patterns, filtering, and classification, illustrating that single-trial feature estimation should be distinguished from average-waveform analysis. Anderson et al. studied AR features of mental-task EEG. The two provide bases for different time-feature routes; insufficient data were obtained to support item-by-item numerical comparison, so accuracies are not merged (Blankertz et al., 2011, NeuroImage; Anderson et al., 1998, IEEE TBME).

## Applicability Limits and Failure Conditions

- Amplitude statistics cannot uniquely determine frequency and temporal structure; distribution moments do not preserve sample order.
- Higher-order differences amplify high-frequency components, including EMG and instrumentation noise; higher moments are easily dominated by outliers.
- Too narrow a window gives unstable estimates, too wide a window mixes nonstationary activity and increases latency.
- Zero-filling invalid signals, unit-conversion errors, reference changes, or noncausal filtering can produce spurious performance.
- AR depends on local stationarity and sufficient samples; increasing parameter dimension can cause instability or overfitting.
- Offline improvement on a single public dataset cannot imply clinical effectiveness; parameters and performance of the listed studies must be reproduced under the original tasks.

The above limits are based on statistical definitions, time-domain method studies, and independent-validation principles. The verification depth of current sources is publication abstracts, partial public full text, and software documentation; original study code was not independently run, and per-subject TDP results and dedicated cross-device validation remain to be added.

## References

| In-text citation | Author/institution, year, title | Journal/release info | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Hjorth, 1970, Electroencephalogr Clin Neurophysiol | Hjorth B (1970). EEG analysis based on time domain properties. | 29:306–310 | https://doi.org/10.1016/0013-4694(70)90143-4 | Original method | Publication abstract; time-domain description and spectral moments |
| Vidaurre et al., 2009, Neural Netw | Vidaurre C, Krämer N, Blankertz B, Schlögl A (2009). Time Domain Parameters as a feature for EEG-based Brain-Computer Interfaces. | 22:1313–1319 | https://doi.org/10.1016/j.neunet.2009.07.020 | Original BCI study | Abstract, Data and Hjorth-parameter excerpts; full error table not checked |
| Anderson et al., 1998, IEEE TBME | Anderson CW, Stolz EA, Shamsunder S (1998). Multivariate autoregressive models for classification of spontaneous electroencephalographic signals during mental tasks. | 45:277–286 | https://doi.org/10.1109/10.661153 | Original study | Abstract; scalar and multivariate AR |
| Schalk et al., 2007, J Neural Eng | Schalk G et al. (2007). Decoding two-dimensional movement trajectories using electrocorticographic signals in humans. | 4:264–275 | https://doi.org/10.1088/1741-2560/4/3/012 | Original study | Abstract; human actual movement and LMP |
| Blankertz et al., 2011, NeuroImage | Blankertz B, Lemm S, Treder M, Haufe S, Müller KR (2011). Single-trial analysis and classification of ERP components — A tutorial. | 56:814–825 | https://doi.org/10.1016/j.neuroimage.2010.06.048 | Methods tutorial | Abstract; single-trial spatiotemporal decoding |
| Haufe et al., 2014, NeuroImage | Haufe S et al. (2014). On the interpretation of weight vectors of linear models in multivariate neuroimaging. | 87:96–110 | https://doi.org/10.1016/j.neuroimage.2013.10.067 | Methods study | Abstract and highlights; limits on interpreting prediction weights |
| scikit-learn, 1.9.1, Common pitfalls | scikit-learn (1.9.1). Common pitfalls and recommended practices. | 12.2 Data leakage, verified 2026-12-08 | https://scikit-learn.org/stable/common\_pitfalls.html | Official documentation | Training-fold fitting and leakage examples |
