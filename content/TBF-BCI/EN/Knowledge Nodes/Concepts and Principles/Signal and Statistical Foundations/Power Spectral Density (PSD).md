---
publish: true
type: concept
title: "Power Spectral Density (PSD)"
description: "Power spectral density represents the power distribution of a random signal by frequency: definitions and units, the relationship between autocorrelation and the Wiener–Khinchin theorem, the bias–variance trade-off of periodogram and Welch/multitaper estimation, windows and frequency resolution, 1/f aperiodic components, and its uses and pitfalls in EEG/BCI band-power features, ERD/ERS, and cross-study comparisons."
aliases:
  - Power Spectral Density
  - PSD
  - Power spectral density
  - Auto-power spectral density
  - Auto-spectral density
  - Power spectrum
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# Power Spectral Density (PSD)

> **One-sentence definition:** Power spectral density (PSD) describes how the power of a random signal is distributed over frequency, with units of "power/frequency" (commonly µV²/Hz in EEG); for a wide-sense stationary signal, it is the Fourier transform of the autocorrelation function, and integrating the PSD over a frequency band gives the power in that band (Wiener, 1930, Acta Math; Khintchine, 1934, Math Ann).

PSD is a "density," not "the power at a certain frequency." Its height has the dimension of power only after multiplying by frequency width: the area under the PSD curve from 8–12 Hz is the power in the α band. This determines how PSD is read, its units, and common errors, and is the key distinction between PSD and the power spectrum or amplitude spectrum.

## Quick Understanding

Imagine the total variance of an EEG segment (equal to total power under zero mean) as a pile of goods that can be packed by frequency. PSD is the packing list: how much power is packed per unit bandwidth near each frequency. The height of the list is a density (µV²/Hz); only by summing the height over a frequency range do we obtain the power in that range (µV²).

Three direct implications:

- **Look at the area, not the height.** Saying "α power is high" means the area under the curve from 8–12 Hz is large, not that the PSD value at some point is large.
- **The wider the band, the greater the power.** At the same PSD height, a 20 Hz-wide band has 5 times the area of a 4 Hz-wide band; comparing bands of different widths requires stating the bandwidth first.
- **Low frequencies are naturally higher.** EEG PSD falls roughly as $1/f$, and absolute power in the δ band is usually much higher than in γ. Comparing absolute power across bands is meaningless, and cross-condition comparisons also need to handle this background first (He, 2014, Trends Cogn Sci).

Arithmetic demonstration: if the average PSD of a channel from 8–12 Hz is 10 µV²/Hz, then the band power is about $10 \times 4 = 40$ µV², corresponding to a root-mean-square amplitude of about $\sqrt{40} \approx 6.3$ µV. This conversion assumes the PSD is approximately flat within the band and is only for illustrating the unit relationship; it does not represent the spectral shape of real EEG.

PSD cannot be "read off" the data directly; it must be estimated. Estimation requires choosing segment length, window function, overlap, and averaging method, and every choice trades off bias against variance—this is the most error-prone area of PSD methodology (Percival & Walden, 1993, Cambridge University Press).

## Conceptual Definitions and Boundaries

### Definition and Applicable Objects

For a wide-sense stationary (WSS) random process $x(t)$, the autocorrelation function is defined as $R_{xx}(\tau)=\mathbb{E}[x(t)x^{*}(t-\tau)]$, and the PSD is defined as its Fourier transform:

$$
S_{xx}(f)=\int_{-\infty}^{\infty}R_{xx}(\tau)e^{-j2\pi f\tau}\,d\tau
$$

Its inverse transform gives the autocorrelation; setting $\tau=0$ yields the total power:

$$
\int_{-\infty}^{\infty}S_{xx}(f)\,df=R_{xx}(0)=\sigma_x^2
$$

This set of relations is usually called the Wiener–Khinchin theorem and is the source of the definition on this page (Wiener, 1930, Acta Math; Khintchine, 1934, Math Ann). It requires the signal to be at least locally stationary with finite variance; for nonstationary signals, a "whole-segment PSD" is only a time-averaged description and cannot represent the spectrum at any particular moment (Percival & Walden, 1993, Cambridge University Press).

Three classes of signals need to be handled separately:

| Signal Type | Appropriate Spectral Description | Unit | Notes |
| --- | --- | --- | --- |
| Wide-sense stationary random signal (background EEG) | Power spectral density | V²/Hz | Continuous spectrum; area is power |
| Finite-energy transient (single evoked potential) | Energy spectral density | J/Hz | Total energy is finite; do not use "power" |
| Deterministic periodic signal (ideal sine, mains frequency) | Line spectrum (δ function) | V² | Power is concentrated at discrete frequency points; no finite density value exists |

Real EEG is a mixture: background is close to a continuous spectrum, mains frequency and SSVEP are close to line spectra, and artifacts fall between the two. Any estimate with finite duration and finite resolution spreads a line spectrum into a peak whose height and width depend on the window and segment length, not on the "true power density at that frequency" (Harris, 1978, Proc IEEE).

### Distinction from Power Spectrum, Amplitude Spectrum, and Energy Spectrum

| Quantity | Unit | Question Answered | Common Misuse |
| --- | --- | --- | --- |
| Power spectral density (PSD) | V²/Hz | How much power per unit bandwidth | Treating height as power and forgetting to multiply by bandwidth |
| Power spectrum | V² | How much power is allocated to each discrete frequency point | Calling it PSD interchangeably; `scaling='spectrum'` in software is actually a squared amplitude spectrum |
| Amplitude spectrum | V | Amplitude of each frequency component (peak can be read as RMS) | Mistaking squared amplitude for power density |
| Energy spectral density | J/Hz | How the total energy of a transient signal is distributed | Applying to a persistent signal, causing "energy" to grow with recording duration |

Software naming is not standardized. In SciPy, for example, `scaling='density'` returns a PSD in V²/Hz, while `scaling='spectrum'` returns a squared amplitude spectrum in V²; their ratio is a constant determined by the window and sampling rate, and the one-sided spectrum also folds negative-frequency energy into positive frequencies (SciPy Developers, 2026, scipy.signal.welch documentation). Before moving values across software, confirm which convention is used.

### Boundaries with Adjacent Concepts

- **Spectral estimation methods** (periodogram, Welch, multitaper, STFT, wavelets) are means to obtain PSD or time-frequency power and belong to method nodes; PSD is the statistic these methods all target. For specific implementations and parameters, see "M-052 Spectral Estimation and Time-Frequency Representations."
- **Band power** is the integral of PSD over a given frequency band, the first step in compressing PSD into features; **ERD/ERS** further expresses band power as a percentage change relative to baseline (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol).
- **Cross-spectrum and coherence** are two-channel extensions of PSD that describe the covariance structure of two signals at different frequencies and are outside the scope of this page.
- **1/f parameterization** is a model-based description of the overall PSD shape (offset, exponent, and peaks), not another spectral estimation method (Donoghue et al., 2020, Nat Neurosci).
- **Sampling and aliasing** determine the effective upper limit of PSD: components above $f_s/2$ fold into the observable band and are recorded as true power; see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Sampling Theorem and Aliasing|Sampling Theorem and Aliasing]]."

## Core Principles and Key Properties

### Periodogram: The Most Direct Estimate

For $N$ equally spaced samples at sampling rate $f_s$, the discrete Fourier transform is $X_k=\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N}$. The one-sided periodogram estimate is:

$$
\hat{S}(f_k)=\frac{2}{f_s N}\left|X_k\right|^2,\qquad 0<k<\frac{N}{2}
$$

Windows other than the rectangular window require division by a window energy normalization factor. The periodogram is an asymptotically unbiased estimate of PSD, but under the Gaussian assumption its variance is approximately $S(f)^2$ and does not decrease with recording length, so it is not a consistent estimator (Percival & Walden, 1993, Cambridge University Press). This property descends from the periodogram method introduced by Schuster when searching for hidden periodicities, and it is the starting point of all later averaging and smoothing methods (Schuster, 1898, Terr Magn).

### Welch Averaging and Multitaper Estimation

The Welch method splits data into overlapping short segments, computes a windowed periodogram for each segment, and averages them:

$$
\hat{S}_{\mathrm{Welch}}(f)=\frac{1}{K}\sum_{k=1}^{K}\hat{S}_k(f)
$$

As the number of segments $K$ increases, variance decreases roughly as $1/K$, but shorter segments widen the main lobe and reduce frequency resolution, and windowing and overlap also introduce correlation and additional bias (Welch, 1967, IEEE Trans Audio Electroacoust). This is the core trade-off of PSD estimation: **variance, resolution, and bias cannot all be optimal simultaneously**. Overlapping segments are not independent, so the actual variance reduction is less than $1/K$; the overlap proportion needs to be chosen together with the window type.

The multitaper method applies a set of orthogonal windows separately, then takes a weighted average of the resulting spectral estimates. It concentrates the control of leakage and variance into a single parameter, the time–bandwidth product, which is particularly useful in EEG where narrowband strong interference coexists with broadband background (Thomson, 1982, Proc IEEE). The cost is the need to choose the number of windows and the bandwidth parameter, and the degrees of freedom are limited for short data segments.

### Windows, Leakage, and Frequency Resolution

Finite-duration observation is equivalent to multiplying the signal by a window. The rectangular window has the narrowest main lobe but slow sidelobe decay, so strong low-frequency or strong mains-frequency components "leak" to distant frequency points; windows such as Hann suppress sidelobes at the cost of a wider main lobe and reduced ability to resolve nearby frequencies (Harris, 1978, Proc IEEE). There is no universally optimal window choice; it depends on whether the goal is to resolve nearby peaks or weak peaks.

Frequency resolution is determined by the effective observation duration $T$, on the order of $\Delta f \approx 1/T$. Zero-padding only changes the sampling density of the frequency grid, making the curve look smoother, without increasing true resolution: 1 s of data at 250 Hz has 250 samples and a frequency spacing of 1 Hz; after zero-padding to 1000 points the grid becomes 0.25 Hz, but the smallest resolvable frequency spacing is still about 1 Hz. This is a direct consequence of the Fourier transform, not a limitation that estimation tricks can bypass.

### Bias, Variance, and Uncertainty

PSD estimation error has two sources: bias comes from smoothing due to the window, segment length, and averaging, while variance comes from random fluctuation. Reporting a single PSD curve without uncertainty prevents readers from judging whether differences between two conditions exceed estimation noise. For a general discussion of effect sizes and confidence intervals, see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Effect Size and Confidence Interval|Effect Size and Confidence Interval]]"; at the spectral estimation level, multitaper methods can provide per-frequency confidence intervals, and robust methods further reduce the impact of intermittent large artifacts on interval coverage (Melman & Victor, 2016, J Neurosci Methods).

For EEG containing large artifacts, mean averaging is pulled upward by a few extreme segments; switching to median averaging or using quantile statistics at the estimation stage can significantly reduce this sensitivity (SciPy Developers, 2026, scipy.signal.welch documentation; Melman & Victor, 2016, J Neurosci Methods). The cost is that the estimator is no longer a strict sum of squares, and interpretation and normalization need corresponding adjustment.

### 1/f Background and Aperiodic Components

The PSD of EEG, MEG, and local field potentials generally shows a decline of roughly $1/f$, approximately a straight line on log–log axes:

$$
\log S(f)=\log A-\chi\log f
$$

where $A$ is the offset and $\chi$ is the slope or exponent. This component is called scale-free or aperiodic activity and is superimposed with oscillations having specific center frequencies (α peak, μ peak) (He, 2014, Trends Cogn Sci).

Decomposing PSD into "aperiodic background + several periodic peaks" avoids a common confusion: conventional band power is affected both by peak height and by the background offset and slope. If two studies differ only in 1/f slope, fixed-band power will also differ, yet this need not reflect any oscillatory activity (Donoghue et al., 2020, Nat Neurosci). This distinction is especially important for group comparisons and developmental and aging studies.

### One-Sided Spectrum, Units, and Logarithmic Coordinates

For real signals, negative and positive frequencies are conjugate-symmetric, so often only positive frequencies are retained and negative-frequency energy is folded in to obtain a one-sided spectrum. Except at DC and the Nyquist frequency, positive-frequency components are multiplied by 2 (SciPy Developers, 2026, scipy.signal.welch documentation). Forgetting this step halves the power; conversely, multiplying by 2 again on already one-sided data doubles it.

Unit conversion follows "density × bandwidth = power": µV²/Hz times Hz gives µV², and the square root gives µV (RMS). In dB, the power ratio is usually taken as $10\log_{10}$, which is only for relative comparison; absolute dB values must state the reference quantity, otherwise they are uninterpretable. Textbooks on neural time-series analysis discuss these display and normalization conventions systematically (Cohen, 2014, MIT Press).

## Relationship to Brain-Computer Interfaces

### Band-Power Features

Classical features of motor-imagery BCI come from power changes in the μ (about 8–13 Hz) and β (about 13–30 Hz) bands. Integrating PSD over a target band yields a scalar feature for each channel and band, which is then fed to a classifier; this is the most common spectral feature pipeline. Herman et al. compared PSD, atomic decomposition, time-frequency energy distributions, continuous/discrete wavelets, and other spectral representations; on left/right-hand motor-imagery data from 11 subjects and two sessions, PSD-type methods showed the most consistent robustness and effectiveness (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng).

This result shows that "simple band power" is a strong baseline for motor-imagery tasks, but it does not mean PSD is superior to time-frequency methods in all paradigms and all bands; the study was an offline analysis with fixed task and electrode configuration, and extrapolation requires new validation.

### Quantification of ERD/ERS

Event-related desynchronization (ERD) and synchronization (ERS) express the power in a frequency band as a percentage change relative to a baseline period. The review by Pfurtscheller and Lopes da Silva points out that such changes are band-specific, non-phase-locked, and can coexist in different cortical regions at the same moment (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol). This means ERD/ERS values depend on baseline choice, band boundaries, and spectral estimation parameters; "β power decreased by 30%" reported in two studies cannot be directly compared if they used different window lengths and baselines.

### 1/f Confounding and Spectral Parameterization

In cross-subject, cross-group, or cross-session decoding, the overall slope of PSD may vary with age, task demands, and cognitive state. Fixed-band power features may misread these aperiodic changes as oscillatory changes, while decoders may learn to exploit these differences that are unrelated to the task but stably correlated with it (Donoghue et al., 2020, Nat Neurosci; He, 2014, Trends Cogn Sci).

There are two types of countermeasures: first, use relative power, baseline normalization, or log transformation to weaken the influence of absolute amplitude and slope; second, explicitly fit aperiodic components and periodic peaks and use peak parameters as features. The second type trades off model assumptions; fitting failure or inappropriate band selection can introduce new bias, and it cannot be assumed superior to simple band power.

### Artifacts, Robust Estimation, and Preprocessing Order

EMG, eye movements, electrode pop-off, and motion artifacts appear in PSD as broadband elevation or large low-frequency peaks. Because PSD is a squared quantity, a few large-artifact segments affect the mean far more than they affect the time-domain waveform. Melman and Victor, building on multitaper methods, replaced summation with quantile estimation and used Bayesian methods to provide confidence intervals, reducing the impact of large intermittent outliers on spectral shape and interval coverage in simulations and human EEG (Melman & Victor, 2016, J Neurosci Methods).

This suggests a workflow point: PSD estimation and artifact handling are not two independent steps. Robust estimation before rejection versus rejection before estimation yields different spectra; reports should state the order and parameters.

### Cross-Study, Cross-Device, and Cross-Subject Comparability

Absolute PSD values are jointly affected by referencing, electrode impedance, amplifier bandwidth and filtering, sampling rate, window length, overlap, normalization, and one-/two-sided conventions. Bigdely-Shamlo et al. integrated EEG data from 6 sites and 18 studies and found that channel-level and source-level spectral and amplitude features are comparable only when metadata are consistent (Bigdely-Shamlo et al., 2020, NeuroImage).

The reporting guidelines for frequency-domain and time-frequency-domain analysis by Keil et al. also point out that published literature varies greatly in implementation and reporting, and recommend explicitly documenting window, segment length, overlap, normalization, band definitions, and statistical methods (Keil et al., 2022, Psychophysiology). Therefore, "α power" is not a quantity that can be directly added across studies; before comparison, conventions must be aligned at the parameter level.

### Online Computation and Parameter Selection

Online BCI must trade off latency against spectral resolution. The frequency resolution of a sliding-window PSD is about $1/T$: a 0.5 s window corresponds to about 2 Hz, a 1 s window to about 1 Hz, and a 2 s window to about 0.5 Hz; longer windows give finer frequency resolution but slower updates and make it harder to track rapidly changing states. SSVEP must distinguish adjacent stimulation frequencies separated by $\Delta f$, requiring a window length of at least about $1/\Delta f$ (for example, about 5 s for a 0.2 Hz spacing); motor imagery is more concerned with the temporal course of mu/beta power and commonly uses 0.5–2 s sliding windows. For specific implementations and alternatives, see "M-052 Spectral Estimation and Time-Frequency Representations."

Arithmetic demonstration: with 4 s of data at 250 Hz sampling and no overlap, 1 s segments yield 4 segments with 1 Hz frequency spacing; 0.5 s segments yield 8 segments with 2 Hz frequency spacing. Doubling the number of segments reduces variance but halves frequency resolution—a trade-off that cannot be eliminated simultaneously on the same data.

### Common Misuse Checklist

| Misuse | Consequence | Better Approach |
| --- | --- | --- |
| Treating PSD height as band power | Forgetting to multiply by bandwidth; power is systematically underestimated | Integrate over the band or use normalized band power |
| Directly comparing PSD from different segment lengths/windows | Resolution and bias differ; differences may come from parameters | Fix segment length, window, overlap, and normalization before comparing |
| Comparing absolute power across bands | 1/f background dominates; γ is usually lower than δ | Use relative power, baseline normalization, or parameterized peak parameters |
| Ignoring one-/two-sided and window normalization | Power errors by a factor of 2 or a window factor | Clarify software conventions; check units and one-sided convention |
| Mean averaging data with large artifacts | A few segments dominate spectral shape | Reject, use robust estimation, or median averaging |
| Computing whole-segment PSD on clearly nonstationary segments | Spectrum is flattened by time averaging, masking state changes | Sliding-window/time-frequency analysis, and report window length |

## Key Studies and Evidence

| Study | Object and Method | Key Result | Interpretation Limit |
| --- | --- | --- | --- |
| Schuster, 1898 | Hidden periodicity in meteorological and geophysical time series | Introduced the periodogram to find periodic components using sums of squared Fourier coefficients | Historical methods paper; does not address bias and variance theory of modern spectral estimation |
| Welch, 1967 | FFT-accelerated segment-averaged periodogram | Windowing short segments, overlapping, and averaging can trade variance against resolution | Methods paper; does not provide optimal segment length or overlap ratio for EEG |
| Harris, 1978 | Comparison of window functions in discrete Fourier analysis | Systematic trade-off between main-lobe width and sidelobe suppression; windows should be chosen by purpose | Review; no recommended window type for neural signals |
| Thomson, 1982 | Multitaper spectral estimation and harmonic analysis | Weighted averaging with a set of orthogonal windows controls leakage and variance; time–bandwidth product is the core parameter | Methods paper; number of windows and bandwidth still depend on the specific problem |
| Percival & Walden, 1993 | Systematic treatment of nonparametric spectral estimation | Periodogram is inconsistent and needs smoothing or averaging; the bias–variance trade-off is the core structure of estimation | Monograph; not EEG-specific, no EEG parameter recommendations |
| He, 2014 | Review of scale-free brain activity | Brain signals across multiple spatial scales show 1/f-like power spectra, coexisting with but distinct in nature from oscillatory activity | Review; generative mechanisms of 1/f remain debated |
| Donoghue et al., 2020 | Periodic/aperiodic parameterization of neural power spectra | Conventional band analysis confounds periodic parameters (center frequency, power, bandwidth) with aperiodic parameters (offset, exponent); proposes a parameterization algorithm requiring no preset bands | Algorithm validated on simulations and example data; model assumptions and fitting stability need checking per dataset |
| Melman & Victor, 2016 | Multitaper-based quantile spectral estimation and Bayesian confidence intervals | Spectral shape and interval coverage better than standard methods in simulations with large intermittent outliers and in human EEG | Methodological study; normalization and interpretation of robust estimation need corresponding adjustment |
| Herman et al., 2008 | Offline classification of left/right-hand motor imagery from 11 subjects over two sessions | PSD-type spectral representations outperformed atomic decomposition, time-frequency energy distributions, and wavelet methods in consistency and effectiveness | Offline analysis; task, channels, and preprocessing fixed; cannot extrapolate to all BCI paradigms |
| Bigdely-Shamlo et al., 2020 | Integrated EEG analysis across 6 sites and 18 studies | Channel-level and source-level spectral and amplitude features are comparable only when metadata are consistent | Observational integration; cannot provide a single normalization standard |
| Keil et al., 2022 | Reporting guidelines for frequency-domain and time-frequency-domain analysis | Literature varies greatly in implementation and reporting; recommends explicitly documenting window, segment length, overlap, normalization, and band definitions | Consensus/guideline; does not provide specific parameter values or judge the merits of a particular implementation |

These lines of evidence fall into three layers: theory (inconsistency of the periodogram, properties of windows and multitaper), method (parameterization and robust estimation), and application (motor-imagery features and cross-study comparability). Conclusions from the three layers cannot substitute for one another—for example, "PSD features are robust in motor imagery" does not prove "any PSD parameter choice is reasonable."

## Applicability Limits and Uncertainties

**The stationarity assumption is often violated.** PSD describes the average spectrum of a wide-sense stationary process; EEG can change state within seconds. Whole-segment PSD is a time average, and sliding-window PSD is only a local approximation. Window-length choice itself changes the spectrum seen, so window length and overlap should both be reported.

**Bias and variance cannot be eliminated simultaneously.** The periodogram has large variance, Welch averaging reduces variance but loses resolution, multitaper trades parameters between leakage and variance, and robust estimation changes the properties of the estimator. No single set of parameters suits all tasks; parameters must be chosen together with downstream features, classifier, and latency requirements (Percival & Walden, 1993, Cambridge University Press).

**1/f parameterization is not a panacea.** Parametric models assume the spectral shape can be described by "background + several peaks"; when the spectrum is complex, peaks overlap, or data quality is poor, fitting may be unstable, and peak parameters may absorb curvature of the background (Donoghue et al., 2020, Nat Neurosci). Treat it as an exploratory tool rather than absolute truth.

**Cross-study comparability of absolute PSD is limited.** Reference, impedance, filtering, sampling rate, and estimation parameters all change values; comparison is conditional only after metadata are aligned (Bigdely-Shamlo et al., 2020, NeuroImage). "α power 10 µV²/Hz" has no independent meaning apart from device and pipeline.

**Samples and tasks of applied evidence are limited.** Herman et al.'s conclusions come from offline motor-imagery data from 11 subjects and two sessions (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng); they support PSD as a strong baseline, not "PSD is optimal in all paradigms." Online closed loop, patient populations, and long-term use require independent validation.

**Software conventions change with version.** Default segment length, window, overlap, detrending, and one-sided handling may differ across versions and software; SciPy behavior cited on this page follows the 1.18.0 documentation, and other versions need re-checking (SciPy Developers, 2026, scipy.signal.welch documentation).

**Items not verified on this page.** The default PSD parameters and normalization of various EEG software (EEGLAB, FieldTrip, MNE, Brainstorm) were not checked one by one; controlled experiments on "the impact of different PSD parameters on online BCI accuracy" were not systematically searched; generative mechanisms of 1/f and cross-dataset robustness of parameterization algorithms remain active research. These gaps remain marked as pending verification and are not filled by inference.

## Related Nodes

- [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Rhythms and Frequency Bands/G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)|G-009 Neural Oscillation Frequency Bands]]: boundaries and meanings of α, μ, β, γ, and other bands, which are the basis for band-power integration.
- [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Feature Extraction and Representation/M-052 Spectral Estimation and Time-Frequency Representations (FFT-Welch, STFT, Wavelets, Band Power)|M-052 Spectral Estimation and Time-Frequency Representations]]: specific implementations and parameters of periodogram, Welch, STFT, wavelets, and band power.
- [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Preprocessing and Artifact Handling/M-037 Filtering, Referencing and Baseline Processing (Anti-Aliasing, Bandpass Notch, Re-Referencing, Surface Laplacian, Detrending)|M-037 Filtering, Referencing, and Baseline Processing]]: how filtering and referencing change the low- and high-frequency ends of PSD.
- [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Auxiliary Physiological and Interference Signals/G-038 Physiological and Electromagnetic Interference Signals (Respiration, Cardiovascular, Mains, Stimulation Artifacts)|G-038 Physiological and Electromagnetic Interference Signals]]: the appearance of mains-frequency and physiological interference in the spectrum.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Sampling Theorem and Aliasing|Sampling Theorem and Aliasing]]: sampling rate and anti-aliasing determine the effective upper frequency limit of PSD.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Effect Size and Confidence Interval|Effect Size and Confidence Interval]]: statistical expression of spectral estimation uncertainty and between-condition differences.

The following topics are directly related to this page, but the knowledge base currently has only empty templates or has not yet been built, and they are listed as pending construction: signal-to-noise ratio (SNR), signal stationarity and nonstationarity, event-related desynchronization/synchronization (ERD/ERS), coherence and phase synchronization, cross-spectrum, spectral parameterization (1/f and peak fitting), and implementation of multitaper spectral estimation.

## References

| In-text Citation | Author/Institution, Year, and Title | Journal/Publication Information | DOI/Stable Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Schuster, 1898, Terr Magn) | Schuster A. On the investigation of hidden periodicities with application to a supposed 26 day period of meteorological phenomena. | Terrestrial Magnetism. 1898;3(1):13-41. | https://doi.org/10.1029/TM003i001p00013 | Original theoretical literature | Crossref metadata verified. Support: historical origin of the periodogram method. Limitation: does not contain modern bias–variance analysis; this page uses it only for methodological provenance. |
| (Wiener, 1930, Acta Math) | Wiener N. Generalized harmonic analysis. | Acta Mathematica. 1930;55:117-258. | https://doi.org/10.1007/BF02546511 | Original theoretical literature | Crossref metadata verified. Support: generalized harmonic analysis framework, one theoretical source for the PSD–autocorrelation relationship. Limitation: mathematical literature, does not address finite-sample estimation. |
| (Khintchine, 1934, Math Ann) | Khintchine A. Korrelationstheorie der stationären stochastischen Prozesse. | Mathematische Annalen. 1934;109(1):604-615. | https://doi.org/10.1007/BF01449156 | Original theoretical literature | Crossref metadata verified. Support: correlation theory of stationary processes, which together with Wiener's work forms the Wiener–Khinchin relation. Limitation: theoretical literature, does not discuss estimation or windows. |
| (Welch, 1967, IEEE Trans Audio Electroacoust) | Welch PD. The use of fast Fourier transform for the estimation of power spectra: a method based on time averaging over short, modified periodograms. | IEEE Trans Audio Electroacoust. 1967;15(2):70-73. | https://doi.org/10.1109/TAU.1967.1161901 | Original research (method) | Crossref metadata verified. Support: estimation framework of segmentation, windowing, overlap, and averaging, and the variance–resolution trade-off. Limitation: methods paper, does not provide EEG parameter recommendations. |
| (Harris, 1978, Proc IEEE) | Harris FJ. On the use of windows for harmonic analysis with the discrete Fourier transform. | Proc IEEE. 1978;66(1):51-83. | https://doi.org/10.1109/PROC.1978.10837 | Review | Crossref metadata verified. Support: trade-off between main-lobe width and sidelobe suppression, basis for window selection. Limitation: no recommendations specific to neural signals. |
| (Thomson, 1982, Proc IEEE) | Thomson DJ. Spectrum estimation and harmonic analysis. | Proc IEEE. 1982;70(9):1055-1096. | https://doi.org/10.1109/PROC.1982.12433 | Original research (method) | Crossref metadata verified. Support: multitaper spectral estimation, orthogonal-window weighting, and time–bandwidth product control. Limitation: number of windows and bandwidth parameters still need to be chosen for the problem. |
| (Percival & Walden, 1993, Cambridge University Press) | Percival DB, Walden AT. Spectral Analysis for Physical Applications. | Cambridge University Press; 1993 (Chapter 9 Nonparametric Spectral Estimation, pp. 187-330). | https://doi.org/10.1017/CBO9780511622762 | Monograph | Crossref book and chapter metadata verified. Support: periodogram inconsistency, bias–variance trade-off, and nonparametric spectral estimation framework. Limitation: not EEG-specific; no EEG parameter recommendations. |
| (Cohen, 2014, MIT Press) | Cohen MX. Analyzing Neural Time Series Data: Theory and Practice. | MIT Press; 2014. | https://doi.org/10.7551/mitpress/9609.001.0001 | Textbook | Crossref metadata verified. Support: practical framework and common conventions for spectral analysis of neural time series. Limitation: textbook, not original experimental evidence; chapters not checked individually. |
| (He, 2014, Trends Cogn Sci) | He BJ. Scale-free brain activity: past, present, and future. | Trends Cogn Sci. 2014;18(9):480-487. | https://doi.org/10.1016/j.tics.2014.04.003 | Review | PubMed abstract verified. Support: EEG/MEG/LFP and other scales show 1/f-like spectra; scale-free activity coexists with oscillatory activity. Limitation: generative mechanisms remain debated; no unified parameterization method provided. |
| (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, Haller M, Peterson EJ, Varma P, Sebastian P, Gao R, Noto T, Lara AH, Wallis JD, Knight RT, Shestyuk A, Voytek B. Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci. 2020;23(12):1655-1665. | https://doi.org/10.1038/s41593-020-00744-x | Original research (method) | PubMed abstract verified. Support: conventional band analysis confounds periodic and aperiodic parameters; proposes a parameterization algorithm without preset bands and validates it on simulations and example data. Limitation: model assumptions and fitting stability need per-dataset checks; cannot support universal applicability to all spectral shapes. |
| (Melman & Victor, 2016, J Neurosci Methods) | Melman T, Victor JD. Robust power spectral estimation for EEG data. | J Neurosci Methods. 2016;268:14-22. | https://doi.org/10.1016/j.jneumeth.2016.04.015 | Original research (method) | PubMed abstract verified. Support: multitaper-based quantile estimation and Bayesian confidence intervals reduce the influence of large intermittent outliers in simulations and human data. Limitation: normalization and interpretation of robust estimation need adjustment; no online BCI validation. |
| (Herman et al., 2008, IEEE Trans Neural Syst Rehabil Eng) | Herman P, Prasad G, McGinnity TM, Coyle D. Comparative analysis of spectral approaches to feature extraction for EEG-based motor imagery classification. | IEEE Trans Neural Syst Rehabil Eng. 2008;16(4):317-326. | https://doi.org/10.1109/TNSRE.2008.926694 | Original research (comparative evaluation) | PubMed abstract verified. Support: on left/right-hand motor imagery from 11 subjects over two sessions, PSD-type methods were the most consistently robust; time-frequency and wavelet methods showed no advantage. Limitation: offline analysis; task and preprocessing fixed; cannot extrapolate to all paradigms. |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH. Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol. 1999;110(11):1842-1857. | https://doi.org/10.1016/S1388-2457(99)00141-8 | Theoretical review | Crossref metadata and existing excerpts verified. Support: band specificity, non-phase-locking, and spatial coexistence of ERD/ERS. Limitation: review; specific percentages depend on baseline and estimation parameters. |
| (Bigdely-Shamlo et al., 2020, NeuroImage) | Bigdely-Shamlo N, Touryan J, Ojeda A, Kothe C, Mullen T, Robbins K. Automated EEG mega-analysis I: Spectral and amplitude characteristics across studies. | NeuroImage. 2020;207:116361. | https://doi.org/10.1016/j.neuroimage.2019.116361 | Original research (integrated analysis) | Abstract-level verification: 6 sites, 18 studies. Support: channel-level and source-level spectral/amplitude features are comparable only when metadata are consistent. Limitation: observational integration; cannot provide a single normalization standard. |
| (Keil et al., 2022, Psychophysiology) | Keil A, Bernat EM, Cohen MX, Ding M, Fabiani M, Gratton G, Kappenman ES, Maris E, Mathewson KE, Ward RT, Weisz N. Recommendations and publication guidelines for studies using frequency domain and time-frequency domain analyses of neural time series. | Psychophysiology. 2022;59(5):e14052. | https://doi.org/10.1111/psyp.14052 | Consensus/guideline | Abstract-level verification: notes large differences in implementation and reporting and gives reporting recommendations. Support: window, segment length, overlap, normalization, and band definitions should be explicitly documented. Limitation: does not provide specific parameter values or evaluate the merits of a particular implementation. |
| (SciPy Developers, 2026, scipy.signal.welch documentation) | SciPy Developers. scipy.signal.welch — SciPy v1.18.0 Manual. | Online documentation, accessed 2026-12-08; version 1.18.0. | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.welch.html | Software documentation | Full text verified. Support: density (V²/Hz) and spectrum (V²) scalings, one-sided spectrum folding negative frequencies into positive, default segment length 256 and 50% overlap, and median averaging robustness to outliers. Limitation: defaults are not methodological recommendations; documentation does not evaluate parameter trade-offs in specific BCI tasks. |
