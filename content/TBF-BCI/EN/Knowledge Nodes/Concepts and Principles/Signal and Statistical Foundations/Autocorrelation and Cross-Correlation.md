---
publish: true
type: concept
title: Autocorrelation and Cross-Correlation
description: Second-order similarity and covariance structure for one signal and for pairs of signals as functions of time lag, covering definitional conventions, delay interpretation, spectral relations, finite-sample bias, and applications to neural signals.
aliases:
- Autocorrelation
- Cross-correlation
- Autocorrelation function (ACF)
- Cross-correlation function (CCF)
- Autocorrelation function
- Cross-correlation function
review_status: needs_review
agent: GPT-6.2
---

# Autocorrelation and Cross-Correlation

> **One-sentence definition:** Autocorrelation and cross-correlation describe, respectively, the product or normalized statistical association between a signal and a shifted version of itself, and between two signals under a relative time shift; their specific meanings depend on whether they are centered, how they are normalized, and the sign convention for lags (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-8; SciPy, accessed 2026, Signal Processing).

## Quick understanding

Autocorrelation answers “How long does the same signal remain similar to itself?” Cross-correlation answers “At what time offset are two signals most similar?” The former can reveal rhythm, temporal dependence, and persistence; the latter can describe timing relationships among different recording channels, between neural signals and external events, and so on.

An ideal 10 Hz sine wave shifted by 100 ms is in phase with the original signal, while shifting it by 50 ms makes it antiphase. The corresponding centered, normalized autocorrelation has periodic positive and negative peaks. If two waveforms are similar but occur at different times, their cross-correlation may peak at a nonzero lag. However, periodic signals have multiple possible peaks, and common inputs can also produce correlation; the position of a peak does not automatically represent neural information transmission time (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-8; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

## Conceptual definitions and boundaries

| Object | Meaning | Numerical convention |
| --- | --- | --- |
| Deterministic cross-correlation | Integral or sum of the product of two waveforms after a relative shift | Not necessarily centered; no fixed numerical range. |
| Autocorrelation function, ACF | Lagged correlation of a time series with itself | In statistics, often the centered covariance divided by variance. |
| Cross-correlation function, CCF | Lagged association between two time series | Often the centered covariance divided by the product of standard deviations. |
| Autocovariance/cross-covariance | Expectation of the second-order product after mean removal | Has units; not a dimensionless coefficient. |
| Pearson correlation | Linear correlation between two sets of paired observations | Aligned times can be viewed as a special case of zero-lag correlation. |
| Convolution | Integral or sum of the product after shifting and reversing | Different from cross-correlation; complex signals also involve conjugation. |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]] | Frequency-specific normalized cross-spectral relationship | Not obtained simply by transforming the cross-correlation coefficient frequency by frequency. |

Sources: (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-8; SciPy, accessed 2026, Signal Processing; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

Throughout this note, “positive lag of $y$ relative to $x$” is taken as positive: $x(t)^*y(t+\tau)$. Thus, if $y$ is a delayed copy of $x$, the peak may occur at a positive lag. Some statistical software (such as R’s CCF) uses the opposite ordering; the sign convention must be checked against the specific interface definition. The cross-spectrum here consistently uses $X^*Y$, matching the “[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence|Coherence]]” note.

## Core principles and key properties

### Correlation of deterministic signals

For continuous signals with suitably finite energy:

$$
r_{xy}(\tau)=\int_{-\infty}^{\infty}x(t)^*y(t+\tau)dt,\qquad
r_{xx}(\tau)=\int x(t)^*x(t+\tau)dt.
$$

$\tau$ is in seconds; if $x,y$ are in volts, the continuous correlation integral has units of V²·s. For finite discrete sequences, the linear correlation with zeros outside the support is:

$$
r_{xy}[m]=\sum_{n\in\mathbb Z}x[n]^*y[n+m].
$$

$m$ is the integer sample lag, with physical lag $m/f_s$; the discrete sum has units of the product of the two original signal units. The sum here is not an expectation over a random process, and no mean removal or length correction has been applied.

If $\tilde x[n]=x[-n]^*$, then $r_{xy}[m]=(\tilde x*y)[m]$, showing that cross-correlation can be expressed as the convolution of one conjugated, time-reversed signal with the other. The commonly used FFT-accelerated circular correlation assumes periodic extension of the sequence; matching linear correlation requires handling length and boundary effects. A peak whose circular wraparound has not been eliminated must not be interpreted as a physical delay (SciPy, accessed 2026, Signal Processing).

### Random processes: centering and weak stationarity

Let the constant means of complex-valued processes be $\mu_x,\mu_y$, and define:

$$
R_{xy}[m]=E[x[n]^*y[n+m]],\qquad
\gamma_{xy}[m]=E[(x[n]-\mu_x)^*(y[n+m]-\mu_y)].
$$

$E$ denotes the population expectation; $R_{xy}[m]=\gamma_{xy}[m]+\mu_x^*\mu_y$. For real-valued processes, conjugation can be omitted. A nonzero mean leaves a baseline in the uncentered correlation at long lags, so correlation and covariance must not be conflated.

Weak stationarity requires a constant mean, finite second moments, and a covariance that depends only on lag. Two processes also require the corresponding joint second-order stationarity conditions before the cross-covariance can be summarized by a single-variable lag function. If means or coupling change with event time, the time dependence of $\gamma_{xy}(n,m)$ cannot be unconditionally compressed into one global CCF (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-8).

For processes with nonzero variance, the centered normalized correlation is:

$$
\rho_{xy}[m]=\frac{\gamma_{xy}[m]}{\sqrt{\gamma_{xx}[0]\gamma_{yy}[0]}},\qquad
\rho_{xx}[m]=\frac{\gamma_{xx}[m]}{\gamma_{xx}[0]}.
$$

Real-valued coefficients lie between −1 and 1; the modulus of a complex-valued coefficient does not exceed 1. This follows from the Cauchy–Schwarz inequality. Normalization is undefined when the variance is zero and should not automatically be filled in as 0. The expressions above are population quantities, not the only estimator that any software may call “normalized correlation.”

### Symmetry and zero lag

Under the convention above, $\gamma_{yx}[m]=\gamma_{xy}[-m]^*$; a real-valued ACF is an even function, and a complex-valued ACF has Hermitian symmetry. For a nondegenerate process, $\rho_{xx}[0]=1$; the zero-lag autocovariance is the variance. Zero-lag cross-correlation represents the second-order relationship at the same instant, but a cross-correlation curve is generally not an even function.

The autocorrelation matrix is positive semidefinite: for any finite linear combination of the vector, the variance is nonnegative. This property makes the spectrum of a valid autocovariance function nonnegative; finite-sample estimates that use different denominators at large lags do not necessarily preserve this property (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-12).

### Ideal models and intuitive meanings

| Theoretical model (not measured data) | Centered, normalized ACF or characteristic | Conditions |
| --- | --- | --- |
| White noise | 1 at $m=0$, 0 elsewhere | Finite, nonzero variance; second-order white noise. |
| A single sinusoid with random uniform initial phase | $\cos(2\pi f_0mT_s)$ | Uniform initial phase, fixed amplitude and frequency; or time averaging over whole cycles. |
| Stationary AR(1) | $\rho[m]=a^{\lvert m\rvert}$ | $x[n]=ax[n-1]+\epsilon[n]$, real $\lvert a\rvert<1$, innovations are white noise and uncorrelated with the past. |
| Delayed copy | $\gamma_{xy}[m]=b\gamma_{xx}[m-d]$ | $y[n]=b x[n-d]+\eta[n]$, real $b$, noise uncorrelated with $x$ at every lag. |

The exponential decay of AR(1) is not a timescale model for all brain signals; a negative $a$ produces alternating signs. Second-order uncorrelatedness of white noise does not necessarily imply statistical independence unless additional conditions hold (for example, joint Gaussianity). The delayed-copy model shows that if the original signal has a unique maximum autocorrelation peak and $b>0$, a positive CCF peak may correspond to $d$; if the original signal is periodic, multiple equivalent or near-equivalent peaks will appear. Sources: (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-8; SciPy, accessed 2026, Signal Processing).

### Finite-sample estimation and differences in normalization

Let $x,y$ both have length $N$, and center them as $u[n]=x[n]-\bar x$, $v[n]=y[n]-\bar y$. Let the valid index set be $I_m=\{n:0\le n<N,\ 0\le n+m<N\}$, whose size is $N-|m|$ ($|m|<N$). Two common covariance estimators are:

$$
\widehat\gamma^{(N)}_{xy}[m]=\frac1N\sum_{n\in I_m}u[n]^*v[n+m],\qquad
\widehat\gamma^{(N-|m|)}_{xy}[m]=\frac1{N-|m|}\sum_{n\in I_m}u[n]^*v[n+m].
$$

The former has a finite-length triangular decay factor under stationarity with a known mean, whereas the latter corrects for the number of pairs; however, after replacing the true mean with the sample mean, the latter cannot simply be called fully unbiased. At large lags the number of valid pairs decreases and estimation variance increases. With a common global zero-lag variance normalization and a fixed $N$ denominator, the correlation modulus does not exceed 1, whereas an estimator corrected by the number of valid pairs does not necessarily satisfy that bound.

Another approach recomputes the mean and standard deviation within each overlapping interval, yielding the Pearson correlation for that interval; this differs from the global ACF/CCF in both its denominator and its statistical object, and can give misleadingly high values, especially for very short overlapping intervals. Reports of correlation results should state whether detrending and centering were performed, which denominator was used, whether the lag range was restricted, and how missing values were handled (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-8; SciPy, accessed 2026, Signal Processing).

### Fourier relationships with autospectra and cross-spectra

With sampling interval $T_s$ and frequency $f$ (Hz), under joint second-order stationarity, existence of the relevant spectral densities, and convergence of the series:

$$
S_{xy}(f)=T_s\sum_m\gamma_{xy}[m]e^{-i2\pi fmT_s},\qquad
\gamma_{xy}[m]=\int_{-f_s/2}^{f_s/2}S_{xy}(f)e^{i2\pi fmT_s}df.
$$

If $x=y$, this is the Wiener–Khinchin relation. For the linear correlation of deterministic finite sequences, its Fourier transform corresponds to $X(f)^*Y(f)$ (with consistent scaling and transforms). The cross-spectrum is generally complex-valued, with the real and imaginary parts carrying different information; the cross-correlation function is the synthesis of the complex cross-spectra across frequencies. For the normalized definition of the cross-spectrum, see “[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence|Coherence]]” in this batch. Sources: (Penn State, accessed 2026, STAT 510-12; SciPy, accessed 2026, Signal Processing).

### Peaks, lags, and delay estimation

The CCF can be used to test a hypothesis about a waveform delay, but peak width is also affected by bandwidth, autocorrelation length, filtering, and sampling; peak height depends on normalization and signal-to-noise ratio. Converting the sample peak $m_{\max}$ to $m_{\max}/f_s$ gives only an estimated lag in the recorded signals and may be affected by true clock offsets or processing delays. Interpolation can provide subsample-interval values but does not independently guarantee accuracy.

With a common trend, strong low-frequency components, or two signals filtered through the same narrow band, the cross-correlation may exhibit a broad peak or multiple peaks. Penn State’s time-series course uses the CCF to search for candidate lag structures for regression and discusses the idea of prewhitening; a temporal lead in prediction still does not equal a causal effect. Common sources, a shared reference, and volume conduction in neural data can also alter correlation (Penn State, accessed 2026, STAT 510-8; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

### Significance, effective sample size, and point-process boundaries

A correlation coefficient is an effect size; significance must match the null hypothesis, sample dependence, and search range. The approximate standard error $1/\sqrt N$ of the classical ACF for independent white noise applies only under a specific null hypothesis and large-sample conditions; it cannot be used directly for autocorrelated EEG, multiple overlapping windows, or tests that select the maximum across multiple lags. Repeated trials, participants, and time samples are not equivalent statistical units. If surrogate data or permutations are used, the temporal structure they preserve and the exchangeability conditions that apply must be made explicit (Penn State, accessed 2026, STAT 510-1; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

Neural spike timestamps are point processes; autocorrelograms and cross-correlograms can be constructed from event time differences, counts, or binned sequences. Event counts, conditional firing rates, and correlation coefficients of continuous waveforms have different units, and for point processes it must be specified separately whether a zero-lag self-event is included. The analysis of mixed continuous signals and point processes has a dedicated theoretical framework; finite-sequence normalization of voltage waveforms cannot simply be treated as the unique standard for point processes (Halliday et al., 1995, Prog. Biophys. Mol. Biol.; only the scope of the source study was verified here).

## Relationship to brain–computer interfaces

| Scenario | Role of the relevant concept | Necessary boundaries |
| --- | --- | --- |
| Neural rhythms and state features | The ACF describes short-term temporal dependence and repetitive structure | Periodicity may be generated by stimulation, power-line interference, or filtering. |
| Neural recordings and behavioral signals | The CCF describes temporal alignment of potentials, movement, or EMG | Shared stimuli, feedback loops, and synchronization errors can confound it. |
| Correlated structure of neural populations | Multichannel lagged covariance reflects second-order association | Not equivalent to anatomical synapses between neurons. |
| Template matching and event detection | Waveform correlation can describe the degree of matching | Normalization, template source, and noise determine performance. |
| Spike analysis | Autocorrelograms/cross-correlograms describe the distribution of time differences | Counts, unit identity, and common input require separate verification. |

Correlation structure can be used both for research interpretation and as a candidate decoding feature; the latter use must be validated through task adaptation and independent data. Offline maximum correlation coefficients cannot substitute for online accuracy, real-time latency, or functional benefit.

## Key studies and evidence

Conway et al. (1995, J. Physiol.) simultaneously recorded human MEG and hand EMG during a sustained voluntary contraction task and reported that significant frequency-specific coherence was associated with time-domain synchronization. This human study is an example of the two domains describing physiological coordination; it does not imply that cross-correlation peaks can independently identify the direction of descending conduction, nor does it prove that all motor tasks share the same temporal structure (abstract verified). The frequency range and coherence results of this study are covered in detail in the “[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence|Coherence]]” note.

Bastos & Schoffelen (2016, Front. Syst. Neurosci.) discuss common reference, volume conduction, common input, signal-to-noise ratio, and sample bias through a methods review and simulations. These issues likewise constrain neural interpretations based on multichannel temporal correlation. Their simulations are intended to reveal confounding mechanisms, not to provide clinical validation of the effectiveness of particular BCI-related features.

## Limitations of applicability and uncertainties

- Nonstationarity, trends, common event locking, and periodicity in time series may alter the correlation structure over the whole recording; within-condition statistics should be distinguished from between-condition differences.
- The lag order of the two signals, conjugation position, denominator, and actual timestamps must be explicit; peaks of same-named functions in different software are not guaranteed to have the same sign.
- Zero correlation excludes only the corresponding second-order linear relationship, not nonlinear or other forms of statistical dependence.
- The existence of a correlation peak does not prove direct causality, a neural conduction pathway, or a single common source; superposition of different frequency components can also cause peaks from multiple physiological processes to cancel one another.
- Selecting maxima over multiple lags, channels, or frequency bands involves multiple comparisons; ignoring temporal dependence or overlap across windows exaggerates evidence.
- Reference choice, filter phase, EMG and movement artifacts, and device clock drift must be distinguished from physiological timing.

Sources: (Penn State, accessed 2026, STAT 510-1; Penn State, accessed 2026, STAT 510-8; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

## Related notes

Related notes in this batch: [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Time-Domain and Frequency-Domain Representations|Time-Domain and Frequency-Domain Representations]]; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence|Coherence]]; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Phase and Amplitude|Phase and Amplitude]]. Related topics such as spike correlograms, functional connectivity, and causal inference also exist; their formal node names and existing maintenance sources remain to be verified across the vault.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Penn State, accessed 2026, STAT 510-1 | Pennsylvania State University. Time Series Basics | STAT 510, Lesson 1 | https://online.stat.psu.edu/stat510/Lesson01 | University course | Weak stationarity, ACF, AR(1); fundamentals of real-valued time series. |
| Penn State, accessed 2026, STAT 510-8 | Pennsylvania State University. Regression with ARIMA errors, Cross correlation functions, and Relationships between 2 Time Series | STAT 510, Lesson 8 | https://online.stat.psu.edu/stat510/Lesson08 | University course | CCF and lagged regression; uses R’s lag sign convention, while the main text explicitly adopts another convention. |
| Penn State, accessed 2026, STAT 510-12 | Pennsylvania State University. Spectral Analysis | STAT 510, Lesson 12 | https://online.stat.psu.edu/stat510/Lesson12 | University course | Fourier relationships, integrals, and variance for autocovariance and spectral density; frequency is in cycles/sample, converted to Hz in the main text. |
| SciPy, accessed 2026, Signal Processing | SciPy. Signal Processing (scipy.signal) | SciPy v1.18.0 Manual (page version at time of access) | https://docs.scipy.org/doc/scipy/tutorial/signal.html | Official technical tutorial | Correlation, Spectral Analysis, and STFT sections; mathematical definitions, windows, spectral scaling, and estimation conditions. |
| Bastos & Schoffelen, 2016, Front. Syst. Neurosci. | Bastos AM, Schoffelen JM (2016). A Tutorial Review of [[TBF-BS/EN/03_Methods and Models/Data Analysis/Functional Connectivity Analysis\|Functional Connectivity Analysis]] Methods and Their Interpretational Pitfalls | 9:175; published 2016-01-08 | https://doi.org/10.3389/fnsys.2015.00175 | Methods review and simulations | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]], phase synchronization, and interpretational pitfalls; does not support inferring causality directly from functional connectivity. |
| Halliday et al., 1995, Prog. Biophys. Mol. Biol. | Halliday DM et al. (1995). A framework for the analysis of mixed time series/point process data--theory and application to the study of physiological tremor, single motor unit discharges and electromyograms | 64(2–3):237–278 | https://doi.org/10.1016/S0079-6107(96)00009-0 | Theoretical and applied review (bibliographic information verified) | Scope of mixed continuous time-series and point-process analysis; specific unverified formulas and results are not cited. |
| Conway et al., 1995, J. Physiol. | Conway BA et al. (1995). Synchronization between motor cortex and spinal motoneuronal pool during the performance of a maintained motor task in man | 489(Pt 3):917–924 | https://doi.org/10.1113/jphysiol.1995.sp021104 | Original human study (abstract verified) | MEG–EMG coherence and time-domain synchronization during a maintained contraction task; not a universal law of movement. |
