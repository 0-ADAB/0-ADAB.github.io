---
publish: true
type: concept
title: Coherence
description: The normalized cross-spectral relationship between two signals at each frequency, covering complex coherency, magnitude-squared coherence, phase and amplitude weighting, statistical estimation, and the interpretational limits of neural functional connectivity.
aliases:
- Coherence
- Spectral coherence
- Magnitude-squared coherence
- MSC
- Spectral-domain coherence
- Frequency-domain coherence
review_status: needs_review
agent: GPT-6.2
---

# Coherence

> **One-sentence definition:** Coherence is a frequency-domain measure that uses the cross-spectrum of two signals and their respective autospectra to quantify their second-order linear association. Its commonly used form is magnitude-squared coherence (MSC), whose theoretical value lies between 0 and 1 at frequencies where both autospectra are positive (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.; SciPy, accessed 2026, coherence).

## Quick understanding

Two neural signals may not look similar in their overall waveforms, yet have a relatively stable relationship at a particular frequency. For example, if both signals contain a 20 Hz component and their phase difference is fairly consistent across multiple observation windows, they may show high coherence at 20 Hz. If the phase difference varies randomly across observation windows, the average of the complex cross-spectrum may be small even when both signals individually have substantial 20 Hz power.

Coherence answers the question, “At which frequencies is there a reproducible linear relationship?” It does not measure how much power both signals have, nor does it directly answer who causes whom. In scalp EEG, the electric field of the same neural source can project simultaneously to multiple electrodes, producing high coherence between two measured channels; this does not require actual interaction between two independent neural populations (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

## Conceptual definitions and boundaries

The term coherence is used with some terminological variation in the literature: some publications call the modulus of the complex normalized cross-spectrum coherence, whereas others define it as its squared modulus. This note explicitly distinguishes complex coherency, magnitude coherence, and magnitude-squared coherence (MSC). Unless otherwise specified, values should not be compared directly across publications. For example, a magnitude coherence of 0.8 corresponds to an MSC of 0.64, not an MSC of 0.8.

| Quantity | What it describes | Distinction |
| --- | --- | --- |
| Cross-spectral density (CSD) | Frequency-specific complex second-order association | Has units; has not been scaled by the autospectra. |
| Complex coherency | Complex form of the normalized cross-spectrum | Preserves the angle and modulus of the average complex relationship. |
| MSC | Squared modulus of coherency | Dimensionless; does not directly provide phase or direction. |
| Phase-locking value (PLV) | Concentration of phase differences across observations | Gives equal weight to unit phase-difference vectors; unlike the amplitude weighting of coherence. |
| Amplitude-envelope correlation | Statistical correlation between two band envelopes | Does not require carrier phase differences to remain consistent. |
| Causal and directed measures | Predictive or temporal relationships under a specific model or assumptions | Ordinary coherence is not directed and is not a criterion for causality. |

Sources: (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.; SciPy, accessed 2026, coherence; SciPy, accessed 2026, csd).

This note is limited to spectral coherence within the signal and statistical foundations; optical coherence, quantum coherence, and similar concepts are not included in the same knowledge object, nor does this note elaborate the implementation of full neural functional connectivity or causal models.

## Core principles and key properties

### Autospectra, cross-spectra, and a consistent conjugation convention

Let $x[n],y[n]$ be zero-mean signals from jointly second-order stationary processes. Using sampling interval $T_s=1/f_s$ (s) and frequency $f$ (Hz), define the cross-covariance as $\gamma_{xy}[m]=E[x[n]^*y[n+m]]$. When the corresponding spectral densities exist:

$$
S_{xy}(f)=T_s\sum_m\gamma_{xy}[m]e^{-i2\pi fmT_s}.
$$

If segmented Fourier coefficients $X_j(f),Y_j(f)$ are used, the cross-spectrum estimate is formed by the complex average of $X_j(f)^*Y_j(f)$ after applying the same window and density scaling. $S_{xx},S_{yy}$ are the corresponding autospectra and are nonnegative real-valued; $S_{yx}=S_{xy}^*$. If both recordings are voltages, the cross-spectral density has units of V²/Hz; if one is a magnetic field and the other a voltage, the cross-spectrum may have units of T·V/Hz.

The conjugation convention here is consistent with SciPy CSD and with this batch’s “[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Autocorrelation and Cross-Correlation|Autocorrelation and Cross-Correlation]]” note; some papers use $XY^*$, which reverses the sign of the phase and imaginary part of complex coherency but does not change its squared modulus. Sources: (SciPy, accessed 2026, csd; Penn State, accessed 2026, STAT 510-12).

### Complex coherency, magnitude, and squared magnitude

When $S_{xx}(f)>0,S_{yy}(f)>0$:

$$
\kappa_{xy}(f)=\frac{S_{xy}(f)}{\sqrt{S_{xx}(f)S_{yy}(f)}},\qquad
C_{xy}(f)=|\kappa_{xy}(f)|^2
=\frac{|S_{xy}(f)|^2}{S_{xx}(f)S_{yy}(f)}.
$$

$\kappa$ is complex and $C$ is a dimensionless real number. By the Cauchy–Schwarz inequality, $|S_{xy}|^2\le S_{xx}S_{yy}$, so $0\le C\le1$. The quantity is undefined when an autospectrum is zero; finite-sample estimates may also be unstable when autospectra are near zero.

Complex coherency can be written as $\kappa=|\kappa|e^{i\theta}$, where $\theta=\arg S_{xy}$ is the phase angle of the complex cross-spectrum. $\theta$ is interpretable only when the cross-spectrum is nonzero and estimated with sufficient precision. Reversing the signal order gives $C_{yx}=C_{xy}$, but reverses the sign of $\theta$. Multiplying each signal by a nonzero constant leaves MSC unchanged; this does not mean that MSC remains unchanged after adding independent noise, mixing in other signals, or changing the reference (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.; SciPy, accessed 2026, coherence).

### Why coherence requires averaging

For $K$ observation windows or trials with the same scaling, at a given frequency:

$$
\widehat C_{xy}=
\frac{\left|\sum_{j=1}^K X_j^*Y_j\right|^2}
{\left(\sum_{j=1}^K|X_j|^2\right)
 \left(\sum_{j=1}^K|Y_j|^2\right)}.
$$

The common averaging factor cancels in the formula. If $K=1$ and both coefficients are nonzero, this ratio is identically 1, regardless of whether the two original signals truly interact. This is an algebraic property of the definition, showing that one cannot simply divide unsmoothed Fourier coefficients from a single observation and treat the result as a statistically meaningful coherence estimate.

Welch segment averaging, averaging across trials, or multitaper spectral estimation provides multiple complex spectral observations. The cross terms must be averaged before taking the squared modulus; one cannot first take the absolute value of each segment’s cross term, average those values, and claim the result is equivalent to MSC. Overlapping time-domain segments and correlations among tapers also mean that the nominal number of observations is not the number of effectively independent observations (SciPy, accessed 2026, coherence; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

### Phase-difference consistency and amplitude weighting

In polar coordinates:

$$
X_j=A_j e^{i\phi_{x,j}},\quad
Y_j=B_j e^{i\phi_{y,j}},\quad
X_j^*Y_j=A_jB_j e^{i(\phi_{y,j}-\phi_{x,j})}.
$$

Thus coherence depends both on how the phase-difference vectors combine and on the amplitudes of individual observations and their correspondence across the two signals. High-amplitude observations contribute more to the complex cross-spectral sum; this amplitude weighting is not defined by the “importance” of a neural population.

By contrast, for observations with nonzero amplitude, PLV can be written as:

$$
\mathrm{PLV}=\left|\frac1K\sum_{j=1}^K
e^{i(\phi_{y,j}-\phi_{x,j})}\right|.
$$

PLV gives equal weight to each observation’s unit phase-difference vector. A constant phase difference does not guarantee an MSC of 1: if the ratio of the two signals’ amplitudes varies across observations, MSC can still decrease. Conversely, a small amount of strong shared activity may increase amplitude-weighted coherence. The two are not interchangeable measures of neural synchronization strength (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

### Linear systems, independent noise, and frequency specificity

In the ideal model $y=h*x+\eta$, $H(f)$ is the linear time-invariant transfer function and $\eta$ is uncorrelated with $x$ at all lags. From the autospectral and cross-spectral relations:

$$
S_{xy}=HS_{xx},\quad S_{yy}=|H|^2S_{xx}+S_{\eta\eta},
\qquad
C_{xy}=\frac{|H|^2S_{xx}}{|H|^2S_{xx}+S_{\eta\eta}}.
$$

Here the denominator is assumed positive at the frequencies concerned. This standard linear model shows that, without additional uncorrelated noise, coherence can be complete at frequencies where the output is linearly determined by the input; even if the transfer mechanism is unchanged, a change in signal-to-noise ratio can change coherence. Under the model assumptions, this ratio can be understood as the fraction of output power at a frequency that is linearly explained by the input; it must not be generalized into a causal explained-variance fraction for arbitrary real neural networks (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.; SciPy, accessed 2026, Signal Processing).

Example: if transmitted signal power equals uncorrelated noise power at a frequency, the model’s MSC is 0.5. This is a value from an ideal model, not an EEG connectivity threshold.

### Complex coherency phase angle and time delay

If $y(t)=x(t-\tau_0)$, then $Y(f)=X(f)e^{-i2\pi f\tau_0}$. Under the $X^*Y$ convention used here, the cross-spectral phase angle is $\theta(f)=-2\pi f\tau_0$ (modulo $2\pi$). If there is a sufficiently continuous frequency range, the phase can be reasonably unwrapped, and a pure-delay model applies, then the slope satisfies:

$$
\tau_0=-\frac1{2\pi}\frac{d\theta(f)}{df}.
$$

A single-frequency phase angle cannot uniquely determine a time difference, because delays differing by whole cycles produce the same angle. Mixtures of multiple sources, bidirectional interactions, frequency-dependent filtering, and common inputs can all cause the phase-angle slope to depart from a single-delay model. Coherence magnitude itself contains no information about the sign of a delay. Directed measures such as the phase-slope index have additional definitions and limitations and should not be conflated with ordinary coherence (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

### Imaginary-part coherency and the boundaries of other connectivity measures

For complex coherency:

$$
\operatorname{Im}\kappa=|\kappa|\sin\theta.
$$

Under an ideal instantaneous real-valued linear mixture with uncorrelated sources, the cross-spectral contribution of a purely common source is real. Imaginary-part coherency can therefore reduce spurious connectivity caused by such zero-phase mixing. Nolte et al. (2004, Clin. Neurophysiol.) took this problem as their starting point; Bastos & Schoffelen (2016, Front. Syst. Neurosci.) further discuss the boundaries of applicability.

| Quantity | Information retained | Specific limitations |
| --- | --- | --- |
| Ordinary MSC | Squared modulus of the complex coherency vector | Can be affected by zero-phase common sources, the reference, and signal-to-noise ratio. |
| Imaginary-part coherency | Projection of complex coherency onto the imaginary axis | Also insensitive to genuine zero-phase or antiphase interactions. |
| PLI/wPLI | Consistency of the direction of nonzero-lag phase differences; wPLI weights by imaginary-part magnitude | Near-zero phase relationships and noise still require caution; not a causal measure. |
| PPC (pairwise phase consistency) | Consistency of phase differences across observations | Can reduce sample-size bias with independent observations, but does not remove all measurement confounds. |
| Partial coherence | Association after accounting for other observed signals in a second-order spectral model | Unobserved common inputs, ill-conditioned spectral matrices, and model misspecification may still be present. |

Sources: (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.; Nolte et al., 2004, Clin. Neurophysiol.; Vinck et al., 2011, NeuroImage). These are related but distinct measures and are not treated as synonyms for MSC. Complete algorithms are not given separately here, so as not to exceed the boundary of a concept note.

### Finite-sample bias, smoothing, and significance

Because coherence is nonnegative, finite-sample estimates may be greater than zero even under the null hypothesis of independent signals, and bias and variance generally increase as the number of observations decreases. Bastos & Schoffelen (2016, Front. Syst. Neurosci., Figure 10) illustrate this effect in model simulations with 5, 10, 50, 100, and 500 trials, using 100 simulations for each condition. No single value (such as 0.5) can serve as a statistical significance threshold for all coherence analyses.

Spectral estimation window length, window shape, overlap, frequency smoothing, and effective degrees of freedom jointly determine estimation precision. Group comparisons must also consider whether the number of observations remains consistent after bad-segment rejection. Significance can be assessed using theoretical distributions matched to the estimator, resampling, or surrogate data; large numbers of tests across time, frequency, and channels require multiple-comparison control. Surrogates should preserve the autospectra and temporal structure required by the null hypothesis, and simply shuffling trials in a way that destroys the common reference should not be taken as proof that volume conduction has been eliminated.

### Reportable specifications

| Field | Necessary information |
| --- | --- |
| Coherence definition | Complex coherency, magnitude, or squared magnitude; whether the imaginary part is used. |
| Observation domain | Sensor or source-space signals, original units, and reference. |
| Frequency scale | Sampling rate, estimated frequencies, one-/two-sided representation, segmentation, and smoothing. |
| Statistical observations | Number of trials and windows and their dependence; bad-segment rejection. |
| Estimation uncertainty | Null hypothesis, confidence intervals, significance, and multiple-testing handling. |
| Comparison conditions | Behavioral state, power, noise, sample size, and mixing differences. |

## Relationship to brain–computer interfaces

- Frequency-specific coordinated activity across multichannel EEG, MEG, ECoG, and LFP can be characterized by coherence, but this quantity is a statistical relationship between measured signals, not equivalent to the strength of actual connections between brain regions.
- In brain–muscle interface research, cortical–muscle coherence offers a research clue to neuromuscular coordination; sensory feedback and shared movement-related input during closed-loop tasks may also contribute to this relationship.
- Coherence can serve as a candidate state feature or cross-modal relationship feature, but using it as a real-time decoding input requires a sufficiently causal time window and stability over time; higher coherence does not necessarily improve classification or reduce control latency.
- In bidirectional neural interfaces, stimulation-locked artifacts may enter multiple recording channels simultaneously and increase coherence; independent evidence is needed to support a physiological interpretation.

Sources: (Conway et al., 1995, J. Physiol.; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

## Key studies and evidence

### Human cortical–muscle coordination

Conway et al. (1995, J. Physiol.) simultaneously recorded MEG and bilateral first dorsal interosseous EMG during maintained voluntary contraction. The abstract reports that coherence peaks between contralateral EMG and sensorimotor-cortex MEG were mainly in the β range of 13–35 Hz, whereas ipsilateral EMG showed no corresponding correlation; prominent cortical activity at 10 Hz and 40–50 Hz did not show the same relationship to motor output in this experiment. This result supports the ability of coherence to distinguish “having power” from “acting in concert with another signal.” It does not independently establish unidirectional causality or BCI functional benefit through coherence (abstract verified).

### Volume conduction and nonzero-lag connectivity

Nolte et al. (2004, Clin. Neurophysiol.) addressed the problem that a single source can be observed simultaneously across multiple EEG/MEG channels and proposed using the imaginary part of complex coherency. Vinck et al. (2011, NeuroImage) further investigated field spread, noise, and sample-size bias in phase-synchronization estimation. Both measures must be interpreted under explicit generative and measurement models; neither is an unconditional guarantee of “detecting true connectivity.” Here, only the original paper abstracts and the relevant review sections of Bastos & Schoffelen (2016) were verified; sample sizes and effect values from the original experiments were not supplied.

## Limitations of applicability and uncertainties

- Changes in power, signal-to-noise ratio, and trial count can change coherence estimates while true coupling remains unchanged. Zero coherence does not rule out nonlinear, cross-frequency, or transient relationships.
- Volume conduction, common reference, common input, and stimulation artifacts can produce noncausal shared spectral structure; source reconstruction or removal of zero-phase components also carries its own assumptions.
- The theoretical range of coherence does not imply that arbitrary finite-sample estimators have the same statistical properties; very small autospectra, mismatched smoothing, and inconsistent normalization should be checked separately.
- Locally nonstationary relationships may be masked by global averaging. Data from different time periods or behavioral stages cannot be combined into one fixed connectivity estimate without explicit assumptions.
- Phase angle, directionality, effective connectivity, and anatomical connectivity are distinct concepts. No single coherence measure is sufficient to establish neural causality.
- The statistical significance, physiological meaning, and practical value of a result as a BCI decoding feature must be validated separately.

Sources: (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.; SciPy, accessed 2026, coherence).

## Related notes

Related notes in this batch: [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Autocorrelation and Cross-Correlation|Autocorrelation and Cross-Correlation]] (cross-covariance); [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Time-Domain and Frequency-Domain Representations|Time-Domain and Frequency-Domain Representations]] (autospectra and cross-spectra); [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Phase and Amplitude|Phase and Amplitude]] (phase difference and amplitude weighting). The formal maintenance sources for independent topics such as functional connectivity, directed measures, and phase synchronization remain to be confirmed.

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Bastos & Schoffelen, 2016, Front. Syst. Neurosci. | Bastos AM, Schoffelen JM (2016). A Tutorial Review of [[TBF-BS/EN/03_Methods and Models/Data Analysis/Functional Connectivity Analysis\|Functional Connectivity Analysis]] Methods and Their Interpretational Pitfalls | 9:175; published 2016-01-08 | https://doi.org/10.3389/fnsys.2015.00175 | Methods review and simulations | Coherence, phase synchronization, and interpretational pitfalls; does not support inferring causality directly from functional connectivity. |
| SciPy, accessed 2026, coherence | SciPy. scipy.signal.coherence | SciPy v1.18.0 Manual (page version at time of access) | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.coherence.html | Official technical documentation | Definition of magnitude-squared coherence and Welch estimation. |
| SciPy, accessed 2026, csd | SciPy. scipy.signal.csd | SciPy v1.18.0 Manual (page version at time of access) | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.csd.html | Official technical documentation | Cross-spectral scaling and conjugation convention; estimation settings. |
| Penn State, accessed 2026, STAT 510-12 | Pennsylvania State University. Spectral Analysis | STAT 510, Lesson 12 | https://online.stat.psu.edu/stat510/Lesson12 | University course | Fourier relationships, integrals, and variance for autocovariance and spectral density; frequency is in cycles/sample, converted to Hz in the main text. |
| SciPy, accessed 2026, Signal Processing | SciPy. Signal Processing (scipy.signal) | SciPy v1.18.0 Manual (page version at time of access) | https://docs.scipy.org/doc/scipy/tutorial/signal.html | Official technical tutorial | Correlation, Spectral Analysis, and STFT sections; mathematical definitions, windows, spectral scaling, and estimation conditions. |
| Nolte et al., 2004, Clin. Neurophysiol. | Nolte G et al. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency | 115(10):2292–2307 | https://doi.org/10.1016/j.clinph.2004.04.029 | Original methods study (abstract verified; definition additionally supported by review) | Research motivation concerning instantaneous mixing and imaginary-part coherency; makes no universal causal guarantee. |
| Vinck et al., 2011, NeuroImage | Vinck M et al. (2011). An improved index of phase-synchronization for electrophysiological data in the presence of volume-conduction, noise and sample-size bias | 55(4):1548–1565 | https://doi.org/10.1016/j.neuroimage.2011.01.055 | Original methods study (abstract verified; distinction between measures additionally supported by review) | wPLI and sample-size bias; not an absolute method for removing mixing. |
| Conway et al., 1995, J. Physiol. | Conway BA et al. (1995). Synchronization between motor cortex and spinal motoneuronal pool during the performance of a maintained motor task in man | 489(Pt 3):917–924 | https://doi.org/10.1113/jphysiol.1995.sp021104 | Original human study (abstract verified) | MEG–EMG coherence and time-domain synchronization during a maintained contraction task; not a universal law of movement. |
