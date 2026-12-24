---
publish: true
type: concept
title: Time-Domain and Frequency-Domain Representations
description: Mathematical representations of a signal as a waveform varying over time and as frequency components, covering the Fourier transform, power spectral density, time–frequency localization, and the boundaries of interpreting neural signals.
aliases:
- Time-domain representation
- Frequency-domain representation
- Time and frequency domain representations
- Time-domain representation
- Frequency-domain representation
review_status: needs_review
agent: GPT-6.2
---

# Time-Domain and Frequency-Domain Representations

> **One-sentence definition:** Time-domain and frequency-domain representations are two classes of mathematical expression that describe a signal by its temporal position and by its frequency components, respectively; under appropriate conditions, the complete complex Fourier transform can convert between the two, while statistical representations such as the power spectrum retain only specific information (NumPy, accessed 2026, DFT; SciPy, accessed 2026, Signal Processing).

## Quick Understanding

The same EEG segment can be drawn as a curve of voltage varying over time, or represented as the strength of components at different frequencies. The former is suited to observing how soon after a stimulus a response appears, spike morphology, and transient artifacts; the latter is suited to observing rhythms, band power, and periodic interference. The two are not two independent physiological signals, but different representations of the same observed data.

For example, an ideal 10 Hz sinusoidal signal completes one cycle every 0.1 s in the time domain and has a 10 Hz component in the frequency domain. If only the modulus or power of the spectrum is observed, one cannot tell whether the signal was at a peak or a trough at the start of the recording. If 10 Hz activity appears only briefly, the power spectrum of the entire segment cannot by itself indicate when it occurred; time–frequency representations provide localized time and frequency information. These are mathematical examples, not measured human EEG data (SciPy, accessed 2026, Signal Processing).

## Conceptual Definitions and Boundaries

| Representation | Basic object | Information retained and boundaries |
| --- | --- | --- |
| Time domain | Continuous waveform $x(t)$ or discrete sequence $x[n]$ | Temporal order, amplitude, transients, and morphology. |
| Complex spectrum | Fourier transform $X(f)$ or DFT coefficients $X[k]$ | Magnitude and phase; the full transform is invertible. |
| Amplitude spectrum | Fourier modulus with explicit scaling | Does not retain the phase at each frequency. |
| Power spectral density (PSD) | Mean-square quantity per unit bandwidth or second-order statistic of a random process | Does not retain the original temporal order or the full phase. |
| Energy spectral density (ESD) | Frequency distribution of energy for finite-energy signals | Defined for finite-energy signals; differs from the PSD of a stationary random process. |
| Time–frequency representation (TFR) | Local frequency components varying with time | Has time and frequency blur determined by the analysis window or scale. |

Basis: (SciPy, accessed 2026, Signal Processing; Penn State, accessed 2026, STAT 510-12).

This node maintains signal representations and the relationships between the two domains; it does not cover full implementation of the FFT, filtering, or spectral estimation algorithms, nor does it directly name activity at a particular frequency in the spectrum as an independent neural generator. The definition of phase, lag statistics, and the normalized cross-spectrum relation between two signals are maintained separately by adjacent concept nodes in this batch.

## Core Principles and Key Properties

### Time-domain variables and basic quantities

For a uniformly sampled signal, $x[n]=x(nT_s)$, $T_s=1/f_s$, where $f_s$ is the sampling rate (Hz), $n=0,\ldots,N-1$, and the nominal observation window length is $T=NT_s$ (s). The actual time difference between the first and last samples is $(N-1)T_s$. Taking voltage recording as an example, sample units may be V or µV; sampling rate and neural oscillation frequency are different quantities.

The mean, mean-square value, root mean square (RMS), and central second moment normalized by $N$ of a finite sequence are:

$$
\bar x=\frac1N\sum_n x[n],\quad
M_2=\frac1N\sum_n |x[n]|^2,\quad
x_{\mathrm{RMS}}=\sqrt{M_2},\quad
v_N=M_2-|\bar x|^2.
$$

$M_2,v_N$ have units of the square of the original signal unit, and RMS has the same unit as the original signal. $v_N$ is a descriptive quantity for a finite record and is not identical to the sample variance with an $N-1$ denominator. Peak value, peak-to-peak value, and RMS are not the same metric either. For a sine wave with a zero-mean signal covering full cycles, the peak value is $A$ and the RMS is $A/\sqrt2$. For EEG voltage, "power" typically means signal-analysis power in the sense of voltage squared, not actual dissipated power measured in W (SciPy, accessed 2026, Signal Processing).

### Continuous Fourier transform and complex spectrum

Using frequency $f$ (Hz) and the forward negative-exponent convention:

$$
X(f)=\int_{-\infty}^{\infty}x(t)e^{-i2\pi ft}\,dt,\qquad
x(t)=\int_{-\infty}^{\infty}X(f)e^{i2\pi ft}\,df.
$$

$i^2=-1$. The inverse transform holds under the corresponding existence and convergence conditions; it is not required that every ideal signal be an ordinary absolutely integrable Fourier function. An infinitely persisting pure sinusoid should be understood as a line spectrum or generalized function. If $x$ is in V, this continuous transform has units of V·s. $X(f)=|X(f)|e^{i\phi(f)}$; the modulus and phase angle together determine the full complex coefficient. Real-valued signals satisfy $X(-f)=X(f)^*$, so positive and negative frequencies are conjugate-symmetric; this does not mean that two independently directed physiological oscillations exist in the brain (SciPy, accessed 2026, Signal Processing).

The Fourier series is used for harmonic expansion of periodic functions; the Fourier transform can represent the continuous spectrum of aperiodic signals; the DFT is a transform on finite discrete data. The FFT is a family of algorithms for efficiently computing the DFT, not a different frequency-domain definition.

### Discrete Fourier Transform (DFT)

Using the convention of an unnormalized forward transform and a $1/N$ factor in the inverse (NumPy, accessed 2026, DFT):

$$
X[k]=\sum_{n=0}^{N-1}x[n]e^{-i2\pi kn/N},\qquad
x[n]=\frac1N\sum_{k=0}^{N-1}X[k]e^{i2\pi kn/N}.
$$

The frequency grid spacing is $\Delta f=f_s/N=1/T$. Indices greater than $N/2$ are interpreted as negative frequencies $(k-N)f_s/N$; for even $N$ the Nyquist grid has only one independent real coefficient, whereas for odd $N$ there is no grid point exactly at Nyquist. Raw DFT coefficients have the same dimension as the sample values, but their numerical values vary with the number of samples; unnormalized $|X[k]|$ cannot be treated as a physical amplitude independent of record length.

For a single sinusoid with a rectangular window, an integer number of cycles, and a frequency that is neither DC nor Nyquist, the one-sided positive-frequency peak amplitude is $2|X[k]|/N$; DC and the Nyquist point for even length are not multiplied by 2. With general windows, the coherent gain of the window and errors from frequencies not aligned with the grid should be considered. The above are ideal mathematical relations, not a general calibration rule for spectral peak amplitudes.

### Energy, mean square, and Parseval relations

Under the DFT normalization above:

$$
\sum_n|x[n]|^2=\frac1N\sum_k|X[k]|^2,\qquad
M_2=\frac1{N^2}\sum_k|X[k]|^2.
$$

For continuous finite-energy signals, on the other hand, $\int|x(t)|^2dt=\int|X(f)|^2df$. These are consistency relations for the same mathematical quantity expressed in the two domains. The squared integral of a continuous voltage signal has units V²·s and, without a specified resistive load, is not physical energy in the joule sense (SciPy, accessed 2026, Signal Processing).

### Power spectral density and band power

For the two-sided periodogram of finite data with a rectangular window, define:

$$
\widehat S_{xx}(f_k)=\frac{|X[k]|^2}{f_sN}.
$$

Its unit is V²/Hz (for recording in V, for example), and summing over frequency and multiplying by $\Delta f$ returns the mean-square value. If the signal is demeaned first, the corresponding central second moment is recovered. For a general real-valued window $w[n]$, let $X_w[k]$ be the DFT of the windowed data; a common two-sided density scaling is:

$$
\widehat S_{xx,w}(f_k)=\frac{|X_w[k]|^2}{f_s\sum_nw[n]^2}.
$$

In this case the integral corresponds to the window-squared-weighted mean-square quantity, and one cannot unconditionally claim that it equals the mean-square value of the original unwindowed data. For real signals the one-sided PSD combines the contributions of positive and negative frequencies internally, usually multiplying by 2 except at DC and at the Nyquist point when present. The two-sided form must match the integration interval.

The absolute power of the band $[f_1,f_2]$ can be expressed as $P_B=\int_{f_1}^{f_2}S_{xx}^{(1)}(f)\,df$ (one-sided density); a discrete estimate must state the frequency grid, the integration rule, and the band edges. Relative power also requires specifying the denominator frequency range, since changes in other bands can alter its value. The dB representation of a power ratio is $10\log_{10}(P_2/P_1)$, and of an amplitude ratio $20\log_{10}(A_2/A_1)$; both require a nonzero denominator and consistent dimensions (SciPy, accessed 2026, Signal Processing).

### Spectrum and statistical meaning of random processes

For a weakly stationary real-valued process, the demeaned autocovariance $\gamma_{xx}[m]$ depends only on the sample lag $m$. When the spectral density exists and satisfies suitable convergence conditions, the two-sided PSD expressed in Hz is:

$$
S_{xx}(f)=T_s\sum_{m=-\infty}^{\infty}\gamma_{xx}[m]e^{-i2\pi fmT_s},\quad
\gamma_{xx}[m]=\int_{-f_s/2}^{f_s/2}S_{xx}(f)e^{i2\pi fmT_s}df.
$$

Therefore $\gamma_{xx}[0]$ equals the PSD integral over the entire Nyquist interval, that is, the variance. This is the discrete-time form of the Wiener–Khinchin relation (Penn State, accessed 2026, STAT 510-12; the course uses normalized frequency, converted here to Hz). Processes containing deterministic line spectra may require a more general spectral measure. Theoretical spectra differ from finite-sample estimates; the spectral density determines only the second-order autocorrelation structure, not the entire distribution or original waveform of an arbitrary non-Gaussian process.

### Sampling, aliasing, and finite observation windows

The spectrum of uniformly sampled data repeats periodically with period $f_s$. To avoid spectral overlap, band-limited signals must satisfy appropriate Nyquist–Shannon sampling conditions, and the actual acquisition chain must limit the high-frequency content entering the sampler. For example: under ideal sampling at $f_s=100$ Hz, complex exponentials at 70 Hz and −30 Hz produce the same discrete sequence; for a real cosine this appears as aliasing at 30 Hz. This is not an actual change in EEG frequency bands.

Finite observation is equivalent to multiplying the signal by a time window; convolution in the frequency domain causes spectral leakage for components not aligned with the frequency grid. A rectangular window has a relatively narrow main lobe but large sidelobes; windows such as Hann can suppress sidelobes but widen the main lobe. The equivalent noise bandwidth (ENBW) of a window is often expressed in Hz as $f_s\sum w^2/|\sum w|^2$, which differs from the window gain used for amplitude calibration.

| Factor | Quantity changed | Should not be misread as |
| --- | --- | --- |
| Increasing actual window duration | Narrows nominal frequency spacing, changes main-lobe width | Any nonstationary signal can yield a more reliable spectrum |
| Increasing zero-padding length $N_{\mathrm{FFT}}$ | Makes the displayed frequency grid denser | Adding original observational information or true resolving power |
| Using a different window shape | Main lobe, sidelobes, amplitude and noise scaling | Eliminating all leakage |
| Increasing segment averaging | Reduces fluctuations of some estimates | Increasing the frequency resolution for the same short window |

Basis: (SciPy, accessed 2026, Signal Processing). Welch averaging estimates the PSD under segmentation and windowing, trading frequency localization against statistical stability; detailed implementations of the periodogram and Welch estimation belong to the methods node.

### Time–frequency localization

One continuous-time convention for the short-time Fourier transform (STFT) is:

$$
\mathcal X(\tau,f)=\int x(t)w^*(t-\tau)e^{-i2\pi ft}dt.
$$

$\tau$ is the window-center time and $w$ is the analysis window; the spectrogram is usually formed from $|\mathcal X|^2$ with the corresponding scaling. A fixed-window STFT uses the same time scale at different frequencies, whereas wavelet analysis can produce frequency-dependent time support through scale variation. A longer window helps distinguish nearby frequencies but blurs the onset and offset times of activity; a shorter window does the opposite. Dense output along the time axis does not mean that the actual temporal resolution is high. The edges of a time–frequency plot may also contain zero-padding and window-truncation effects (SciPy, accessed 2026, Signal Processing).

### Transforms between the two domains and linear systems

If $y(t)=h*x(t)$ is the response of a linear time-invariant system, then $Y(f)=H(f)X(f)$. The magnitude-frequency response of a filter changes the moduli of frequency components, and the complex phase response changes the temporal structure. An ideal delay $y(t)=x(t-\tau_0)$ corresponds to $Y(f)=e^{-i2\pi f\tau_0}X(f)$, with unchanged modulus but changed phase. This shows that exactly the same amplitude spectrum can correspond to different time-domain waveforms (SciPy, accessed 2026, Signal Processing). For the conditions linking phase and actual time delay, see "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Phase and Amplitude|Phase and Amplitude]]" in this batch.

## Relationship to Brain–Computer Interfaces

| Signal or task | Time-domain / frequency-domain focus | Boundaries of interpretation |
| --- | --- | --- |
| Event-related potential (ERP) | Waveform, peaks, latency, trial time alignment | Activity that disappears after averaging is not necessarily absent. |
| Motor imagery and motor attempt | Sensorimotor rhythms and band power changing with task | Power changes are not a direct measure of neuron number or motor intention. |
| SSVEP | Stimulus frequency, harmonics, and their phase relationships | Spectral peaks may be mixed with external optical or electrical interference. |
| Intracortical / cortical surface recordings | Spike timing, LFP, and broadband activity | Different recording bandwidths, spatial scales, and references change the spectrum. |
| Closed-loop decoding | Effective information in the time window, estimation variance, and available time | Offline centered windows cannot be used unconditionally in real-time systems. |

For the distinction between ERP and band-specific ERD/ERS, see Pfurtscheller & Lopes da Silva (1999); for joint frequency–phase coding in SSVEP, see Wang et al. (2017). Whether time-domain and frequency-domain features are usable for a given BCI must be validated on the specific task and on independent evaluation data.

## Key Research and Evidence

### Two representations of event-related responses

Pfurtscheller and Lopes da Silva (1999, Clin. Neurophysiol.), in a review, distinguished event-locked ERPs from band-specific ERD/ERS that is not necessarily phase-locked, and organized spatiotemporal changes in motor experiments. The significance is that trial waveform averaging and power statistics are not interchangeable. Here the paper abstract was verified; no unverified experimental values are added.

### Periodic activity and the aperiodic spectral background

Donoghue et al. (2020, Nat. Neurosci.) showed through simulations and analysis of existing electrophysiological data that fixed-band power may mix changes in periodic peaks and in the aperiodic background. Extended Data Figure 1 further uses simulations to show that even without a true periodic peak, narrowband filtering can produce an oscillation-like appearance; a change in the aperiodic slope can also appear as a change in band power. This result supports interpreting spectral peaks and background separately; it does not prove that a fitted component has a unique neural mechanism.

### Joint frequency and phase coding in SSVEP

The dataset of Wang et al. (2017, IEEE TNSRE) includes 35 healthy participants, 64-channel EEG, and 40 visual targets. The frequency range is 8–15.8 Hz with 0.2 Hz spacing, and each trial is stimulated for 5 s. This task demonstrates that frequency and phase are distinct dimensions usable for stimulus and decoding representation; the 0.2 Hz stimulus spacing is not a resolution achievable by all short-window algorithms, let alone evidence of clinical communication effectiveness (abstract verified).

## Limitations of Applicability and Uncertainties

- Analog filtering, digital filtering, missing samples, referencing, and physical timestamps in the acquisition chain affect results in both domains; a single digital sampling rate is not sufficient to prove the actual recording bandwidth.
- Mean-square quantities within a finite time window, the PSD of a random process, and time–frequency power must be distinguished; statistical interpretation of the PSD depends on stationarity or an explicit locally stationary approximation.
- FFT amplitude, PSD, power per bin, and band power must not be mixed. One-sided/two-sided form, window, units, bandwidth, and normalization should be reported.
- Band labels are not sufficient evidence of physiological mechanism; broadband transients, nonsinusoidal harmonics, and the aperiodic background can all produce in-band power.
- The spectrum does not retain all temporal information; spectrogram localization is also constrained by window width and signal edges. Filtering, baseline correction, or rereferencing may change the actually observed quantity.
- Trial overlap, recording duration, and data dependence affect spectral-estimation confidence intervals and machine-learning evaluation. Using future samples or test-set statistics in feature generation yields evaluation that does not correspond to online conditions.

Basis: (SciPy, accessed 2026, Signal Processing; Donoghue et al., 2020, Nat. Neurosci.; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

## Related Nodes

Related nodes in this batch: autocorrelation and cross-correlation (correspondence of second-order statistics between the two domains); coherence (normalized cross-spectrum); phase and amplitude (complex coefficients and instantaneous quantities). After the files are imported into the knowledge base, bidirectional links can be created using the actual formal file names.

## References

| In-text citation | Authors/institutions, year, and title | Journal/publication information | DOI/stable link | Nature of the source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| NumPy, accessed 2026, DFT | NumPy. Discrete Fourier Transform | NumPy v2.5 Manual (version of the page at the time of access) | https://numpy.org/doc/stable/reference/routines.fft.html | Official technical documentation | DFT, inverse transform, frequency ordering, and normalization; not neurophysiological evidence. |
| SciPy, accessed 2026, Signal Processing | SciPy. Signal Processing (scipy.signal) | SciPy v1.18.0 Manual (version of the page at the time of access) | https://docs.scipy.org/doc/scipy/tutorial/signal.html | Official technical tutorial | Correlation, Spectral Analysis, and STFT sections; mathematical definitions, windows, spectral scaling, and estimation conditions. |
| Penn State, accessed 2026, STAT 510-12 | Pennsylvania State University. Spectral Analysis | STAT 510, Lesson 12 | https://online.stat.psu.edu/stat510/Lesson12 | University course | Fourier relationship between autocovariance and spectral density, integrals and variance; frequency is in cycles/sample, converted to Hz in the main text. |
| Donoghue et al., 2020, Nat. Neurosci. | Donoghue T et al. (2020). Parameterizing neural power spectra into periodic and aperiodic components | 23:1655–1665 | https://doi.org/10.1038/s41593-020-00744-x | Methods study; simulations and analysis of existing data | Confounding of periodic and aperiodic spectral components, counterexample in Extended Data Figure 1; model fitting is not neural-source validation. |
| Pfurtscheller & Lopes da Silva, 1999, Clin. Neurophysiol. | Pfurtscheller G, Lopes da Silva FH (1999). Event-related EEG/MEG synchronization and desynchronization: basic principles | 110(11):1842–1857 | https://doi.org/10.1016/S1388-2457(99)00141-8 | Review (abstract verified) | Distinction between ERP and ERD/ERS, band specificity, and motor experiments; no specific effect sizes are added from the abstract. |
| Wang et al., 2017, IEEE TNSRE | Wang Y, Chen X, Gao X, Gao S (2017). A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces | 25(10):1746–1752; online 2016 | https://doi.org/10.1109/TNSRE.2016.2627556 | Human dataset paper (abstract verified) | 35 participants, 40 targets, joint frequency and phase coding; not online clinical efficacy. |
| Bastos & Schoffelen, 2016, Front. Syst. Neurosci. | Bastos AM, Schoffelen JM (2016). A Tutorial Review of [[TBF-BS/EN/03_Methods and Models/Data Analysis/Functional Connectivity Analysis\|Functional Connectivity Analysis]] Methods and Their Interpretational Pitfalls | 9:175; published 2016-01-08 | https://doi.org/10.3389/fnsys.2015.00175 | Methods review and simulations | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]], phase synchronization, and interpretational pitfalls; does not support directly inferring causation from functional connectivity. |
