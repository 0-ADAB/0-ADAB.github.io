---
publish: true
type: concept
title: Phase and Amplitude
description: "Characterizing the periodic position and strength of oscillatory signals, covering the phase angle and modulus of complex spectra, instantaneous phase and envelope of analytic signals, circular statistics, cross-frequency relationships, and limits of real-time phase estimation."
aliases:
- Phase and amplitude
- Instantaneous phase
- Instantaneous amplitude
- Phase angle
- Instantaneous phase
- Amplitude envelope
review_status: needs_review
agent: GPT-6.2
---

# Phase and Amplitude

> **One-sentence definition:** Phase describes the periodic position of a selected oscillation or frequency component relative to a reference, and amplitude describes its magnitude; in complex representations the two correspond to the phase angle and modulus of the complex coefficient, while for time-varying signals instantaneous phase and instantaneous amplitude can be defined under specific decomposition conditions (SciPy, accessed 2026, Signal Processing; SciPy, accessed 2026, hilbert).

## Quick Understanding

For an ideal sine wave, amplitude denotes the maximum deviation of the waveform from its center line, and phase denotes where in the cycle it is. For example, two 10 Hz cosine signals with the same frequency and amplitude, one at a peak at time zero and the other at a zero crossing, have the same amplitude but different initial phases.

EEG signals are often mixtures of multiple activities and noise. Saying "the current α phase" usually refers to a local oscillatory position estimated under an explicit frequency band, referencing scheme, and mathematical representation, not to the raw broadband signal having a unique observable neural phase. Amplitude may also mean a time-domain peak, the amplitude of a particular Fourier component, the instantaneous envelope of a frequency band, or the root mean square; the convention must be stated first (Zrenner et al., 2020, NeuroImage; SciPy, accessed 2026, hilbert).

## Conceptual Definitions and Boundaries

| Quantity | Mathematical meaning | Unit or range |
| --- | --- | --- |
| Sinusoidal amplitude $A$ | Peak magnitude of the sinusoid relative to its center line | Original signal unit, e.g., µV. |
| Peak-to-peak value | Observed maximum minus minimum | Same unit as the original signal; $2A$ for an ideal sinusoid. |
| RMS | Root mean square | Same unit as the original signal; not the instantaneous envelope. |
| Spectral phase/spectral amplitude | Phase angle / scaled modulus of the complex Fourier coefficient | Phase in rad or °; amplitude unit depends on scaling. |
| Instantaneous amplitude (envelope) | Modulus of the analytic signal or another specified complex representation | Nonnegative, same unit as that signal. |
| Instantaneous phase | Phase angle of the analytic signal or another specified complex representation | Circular variable modulo $2\pi$. |
| Instantaneous frequency | Rate of change over time of the differentiable unwrapped phase | Hz. |
| Power/PSD | Squared quantity or squared quantity per unit bandwidth | e.g., µV², µV²/Hz; not amplitude. |

Basis: (SciPy, accessed 2026, Signal Processing; SciPy, accessed 2026, hilbert).

This node uses the cosine convention, based on the forward Fourier transform with a negative exponent at positive frequencies. Here amplitude does not necessarily mean the peak of the whole waveform, nor is every "amplitude" assumed to be the square root of power. Relative to which reference, which signal, which instant, and which frequency band the phase is defined are all part of the definition.

## Core Principles and Key Properties

### Sine waves and periodic position

A single sinusoid is modeled in cosine form:

$$
x(t)=b+A\cos(2\pi f_0t+\phi_0),\qquad A\ge0.
$$

$b$ is the offset, $A$ the peak amplitude, $f_0$ the frequency (Hz), and $\phi_0$ the initial phase (rad). When $f_0>0$, the period is $T_0=1/f_0$ and the phase is $\phi(t)=2\pi f_0t+\phi_0$. $\phi_0$ and $\phi_0+2\pi k$ give the same waveform for any integer $k$.

With a cosine reference, 0 corresponds to a positive peak, $\pi$ to a negative peak, and $\pi/2$ to the zero crossing from positive to negative. Using a sine reference, reversed signal polarity, or another time origin changes the phase labels; "0°" cannot be taken directly as a universal physiological state across experiments.

If $A$ is zero, the waveform has no identifiable phase of that oscillation. For a zero-mean sinusoid over an integer number of cycles, the mean square is $A^2/2$ and the RMS is $A/\sqrt2$. This does not apply to arbitrary nonsinusoidal, transient, or truncated periodic signals (SciPy, accessed 2026, Signal Processing).

### Polar form of complex Fourier coefficients

$$
X(f)=a(f)+ib(f)=|X(f)|e^{i\theta(f)},\qquad
|X(f)|=\sqrt{a(f)^2+b(f)^2},\qquad
\theta(f)=\operatorname{atan2}(b(f),a(f)).
$$

$\operatorname{atan2}$ returns the phase angle according to the quadrant indicated by the real and imaginary parts. $\theta$ may take the principal range $(-\pi,\pi]$ or $[0,2\pi)$; phase is undefined when $X(f)=0$.

The modulus of a complex spectral coefficient is not automatically equal to the time-domain peak. For an $N$-point DFT with an unnormalized forward transform and a real cosine over an integer number of cycles on neither the DC nor the Nyquist grid, the single-sided peak amplitude is $2|X[k]|/N$. Time-window gain, off-grid frequencies, and leakage all affect the estimate. The full complex spectrum can reconstruct the original waveform; retaining only the modulus or the phase generally cannot (NumPy, accessed 2026, DFT; SciPy, accessed 2026, Signal Processing).

### Phase difference, time lag, and periodic ambiguity

For two cosines of the same frequency, let the phase difference of $\phi_y-\phi_x$ be $\Delta\phi$. When $y(t)=x(t-\tau)$:

$$
\Delta\phi=-2\pi f_0\tau \pmod {2\pi}.
$$

Thus, given a single frequency and a phase difference, only a relative timing relation modulo one period can be obtained. If $f_0=10$ Hz, an ideal delay of 25 ms corresponds to −90°; 125 ms also produces the same principal-value phase difference. This is a mathematical example, not a neurophysiological latency.

Over multiple frequencies, a pure delay makes spectral phase vary linearly with frequency; for general linear filters, phase delay and group delay may depend on frequency. Let the response be $H(f)=|H(f)|e^{i\theta_H(f)}$; under the corresponding differentiability conditions, the group delay is $-(2\pi)^{-1}d\theta_H/df$. An arbitrary phase-angle difference in a complex multi-source system cannot be converted directly into neural conduction velocity (SciPy, accessed 2026, Signal Processing; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

### The Hilbert transform and the analytic signal

For a suitable real-valued signal $x(t)$, the Hilbert transform can be written as a Cauchy principal-value integral:

$$
\mathcal H\{x\}(t)=\frac1\pi\operatorname{PV}\int_{-\infty}^{\infty}
\frac{x(u)}{t-u}du.
$$

Under this node's Fourier convention, its frequency-domain multiplier is $-i\,\operatorname{sgn}(f)$. The analytic signal is defined as:

$$
z(t)=x(t)+i\mathcal H\{x\}(t)=A(t)e^{i\phi(t)}.
$$

Therefore:

$$
A(t)=|z(t)|=\sqrt{x(t)^2+\mathcal H\{x\}(t)^2},
\qquad
\phi(t)=\arg z(t).
$$

If the signal unit is µV, then $A(t)$ is also in µV and the phase unit is rad. The analytic signal retains only nonnegative frequencies, doubling positive-frequency components accordingly; DC and the Nyquist point for even discrete length must be handled according to the definition. When $A(t)>0$ and the phase is unwrappable and differentiable:

$$
f_{\mathrm{inst}}(t)=\frac1{2\pi}\frac{d\phi_{\mathrm{unwrap}}(t)}{dt}.
$$

This definition describes the rate of change of the phase angle of the chosen complex signal; it does not guarantee that this equals the oscillation frequency of some real neural source. Phase unwrapping only removes artificial $2\pi$ jumps; at low amplitude, noise transients, or multicomponent mixtures, the phase and its derivative may still be unreliable (SciPy, accessed 2026, hilbert; Zrenner et al., 2020, NeuroImage).

### Amplitude modulation, scale separation, and multi-component signals

For an ideal amplitude-modulated model $x(t)=a(t)\cos(2\pi f_ct+\phi_0)$, if $a(t)$ is nonnegative and the modulation spectrum and carrier satisfy an appropriate scale separation, the analytic signal can correspond to $a(t)e^{i(2\pi f_ct+\phi_0)}$. Here the analytic modulus can be interpreted as the amplitude-modulation envelope.

But the sum of two nearby frequencies can manifest as beats. In the analytic domain, adding two complex vectors can cancel and make the total modulus very small, and cause rapid changes in phase angle; this need not mean that an independent oscillator suddenly changed phase or stopped activity. Real neural signals may have multiple components as well as brief aperiodic transients. Computing envelope and phase for a particular frequency band requires specifying that band and the purpose of the analysis, and "it looks like an oscillation after filtering" is not sufficient proof of genuine periodic activity (SciPy, accessed 2026, hilbert; Donoghue et al., 2020, Nat. Neurosci.).

The short-time Fourier transform and complex wavelets can also produce complex coefficients in time and frequency or scale, thereby defining local modulus and phase angle; these local phases are not strictly identical to an arbitrary Hilbert representation. Center frequency, bandwidth, phase convention, normalization, and time-support range all affect the result.

### Circular statistics and phase consistency

Phase is a circular variable, and directly using the linear mean may be wrong. For example, the linear average of 359° and 1° is 180°, while the circular mean is near 0°. For $K$ phase observations:

$$
\bar u=\frac1K\sum_{j=1}^K e^{i\phi_j},\quad
\bar\phi=\arg\bar u,\quad R=|\bar u|.
$$

$R$ is the mean resultant vector length, between 0 and 1. If $R=0$, the mean direction is undefined. Circular variance is commonly expressed as $1-R$. For phase across trials at the same time–frequency point, $R$ can represent inter-trial phase consistency (ITPC); for the phase difference between two signals $\phi_{y,j}-\phi_{x,j}$, the corresponding quantity is PLV. For the latter, see the distinction from amplitude-weighted coherence under "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence|Coherence]]" in this batch (Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

These quantities describe only the degree of phase concentration and do not measure the absolute amplitude of neural activity. With small trial samples, nonzero concentration may still be sampling bias, and a uniform numerical threshold should not be used to infer phase locking.

### Amplitude envelope, power, and baseline

If $z(t)$ is the analytic signal, $|z(t)|^2=A(t)^2$ can serve as the instantaneous squared quantity of the corresponding complex representation; for a real cosine with a slowly varying envelope, under an approximate local full-cycle average, the mean power of the real signal is approximately $A(t)^2/2$. Different software may report power as the squared modulus of complex coefficients, window-calibrated local power, or band PSD integrals, and the numerical ratios need not be the same.

Common relative-power representations can be written as:

$$
\Delta P_{\%}=100\frac{P-P_{\mathrm{base}}}{P_{\mathrm{base}}},\qquad
P_{\mathrm{dB}}=10\log_{10}\frac{P}{P_{\mathrm{base}}}.
$$

$P_{\mathrm{base}}>0$ and is baseline power on the same scale. Percentage changes of amplitude cannot be directly equated with percentage changes of power; the state during the baseline window itself also affects relative indices. Opposite percentage-sign conventions can exist in the motor ERD/ERS literature and should be reported according to the original definition (Pfurtscheller & Lopes da Silva, 1999, Clin. Neurophysiol.; SciPy, accessed 2026, Signal Processing).

### Nonsinusoidal waveforms and cross-frequency relationships

Nonsinusoidal periodic waves can contain a fundamental frequency and its integer-multiple harmonics. Even when only the same periodic process occurs, waveform asymmetry, sharp edges, or duty-cycle variation produce multi-frequency structure. Cole & Voytek (2017, Trends Cogn. Sci.) review neural oscillation waveform shape; therefore one should not assert multiple independent oscillators from multiple spectral peaks alone.

Cross-frequency coupling (CFC) includes the statistical relationship between low-frequency phase and high-frequency amplitude (phase-amplitude coupling, PAC), phase–phase relationships, and amplitude–amplitude relationships. PAC describes how the distribution of the high-frequency envelope changes with low-frequency phase, and cannot automatically be seen as causal modulation of a high-frequency process by a low-frequency neural process. Tort et al. (2010, J. Neurophysiol.) discuss the quantification of PAC; Aru et al. (2015, Curr. Opin. Neurobiol.) take interpretive issues of cross-frequency coupling as their theme.

In particular, harmonics of the same nonsinusoidal periodic wave, common event locking, and broadband transients can produce cross-frequency-looking phase and amplitude relationships. Here one must verify whether independent periodic components exist and whether the corresponding statistical null hypothesis matches the research question. This node maintains only the two basic classes of variables and their relations, and does not define a complete cross-frequency coupling method through a single PAC estimator.

## Relationship to Brain–Computer Interfaces

| Scenario | Role of phase/amplitude | Boundaries |
| --- | --- | --- |
| SSVEP | Frequency, harmonic amplitude, and phase can carry stimulus-target information | Stimulus onset timing, display delay, and individual visual latency affect phase. |
| Motor imagery/motor attempt | Amplitude or power changes of sensorimotor rhythms can form state features | Signal amplitude changes are not directly equivalent to neural excitability or motor output. |
| ERP | Event-aligned potential amplitude and latency | Different from the instantaneous phase of a specific oscillation; averaging favors stably timed components. |
| Invasive recordings | LFP phase, band amplitude, and broadband activity can be used for feature research | High-frequency power need not be narrowband periodic oscillation; reference and artifacts must be stated. |
| Phase-dependent closed-loop stimulation | Estimate local rhythm state and study its relation to stimulus responses | Must evaluate online latency, phase uncertainty, and independent evidence of safety and efficacy. |

Basis: (Wang et al., 2017, IEEE TNSRE; Pfurtscheller & Lopes da Silva, 1999, Clin. Neurophysiol.; Zrenner et al., 2020, NeuroImage; Donoghue et al., 2020, Nat. Neurosci.).

## Key Research and Evidence

### Joint frequency–phase coding in SSVEP

Wang et al. (2017, IEEE TNSRE) report a 40-target dataset from 35 healthy participants, 64-channel EEG, stimulation frequencies 8–15.8 Hz with 0.2 Hz spacing, and 5 s of stimulation per trial. Joint frequency and phase coding demonstrates the independent use of phase information, but does not guarantee that phase can be directly reused across display devices, signal references, and trial windows. This verification examined the original paper's abstract and does not add phase steps not fully shown in the abstract.

### Estimability of instantaneous phase

Zrenner et al. (2020, NeuroImage) combined simulated EEG with known synthetic phase and real EEG to analyze the influence of SNR and instantaneous amplitude on phase error, and provide sensorimotor-rhythm data from 140 participants for algorithm calibration and benchmark evaluation. The study shows that phase-estimation uncertainty increases at low amplitude and low SNR, and illustrates the relationship between phase and motor evoked potentials by retrospectively grouping TMS trials by pre-stimulus μ-rhythm phase. Here retroactive sorting is not equated with prospective online triggering performance, nor are stimulation parameters proposed on that basis.

### Narrowband appearance versus genuine periodic components

Donoghue et al. (2020, Nat. Neurosci., Extended Data Fig. 1) use simulations and spectral constructions to show that aperiodic background changes can cause apparent narrowband amplitude changes, and that filtered fluctuations may also come from noise without a periodic peak. This evidence supports checking the periodic components of a signal before interpreting phase or amplitude; it does not imply that all low-SNR neural rhythms do not exist.

## Limitations of Applicability and Uncertainties

- Phase is defined by the complex representation and the reference; polarity inversion can change phase by about $\pi$, and changing the time reference can rotate spectral phase.
- Low amplitude, low SNR, and cancellation of multiple components make the phase angle unstable; phase is undefined where the complex coefficient is zero.
- For nonsinusoidal rhythms, a single analytic phase may not correspond to the cycle position of every physiological event in the waveform. Different definitions (e.g., peak/trough markers, analytic phase) need not agree.
- Offline bidirectional filtering and the full Hilbert transform can use future samples; real-time closed loops can use only information already available at that moment plus explicit prediction assumptions. Stimulation artifacts may interrupt the data needed for phase estimation.
- Filter bandwidth, window boundaries, short recordings, and transients affect envelope and phase; phase unwrapping cannot eliminate all errors.
- Power, amplitude, envelope, and phase consistency are different quantities; no single one can substitute for the full neural state.
- Cross-frequency correlation or a larger evoked response at a certain phase does not alone prove a general causal mechanism or clinical effect.

Basis: (Zrenner et al., 2020, NeuroImage; Donoghue et al., 2020, Nat. Neurosci.; Bastos & Schoffelen, 2016, Front. Syst. Neurosci.).

## Related Nodes

Related nodes in this batch: [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Time-Domain and Frequency-Domain Representations|Time-Domain and Frequency-Domain Representations]]; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Autocorrelation and Cross-Correlation|Autocorrelation and Cross-Correlation]]; [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence|Coherence]]. Formal independent nodes on topics such as phase synchronization, cross-frequency coupling, and neural oscillation waveform analysis await verification.

## References

| In-text citation | Authors/institutions, year, and title | Journal/publication information | DOI/stable link | Nature of the source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| NumPy, accessed 2026, DFT | NumPy. Discrete Fourier Transform | NumPy v2.5 Manual (version of the page at the time of access) | https://numpy.org/doc/stable/reference/routines.fft.html | Official technical documentation | DFT, inverse transform, frequency ordering, and normalization; not neurophysiological evidence. |
| SciPy, accessed 2026, Signal Processing | SciPy. Signal Processing (scipy.signal) | SciPy v1.18.0 Manual (version of the page at the time of access) | https://docs.scipy.org/doc/scipy/tutorial/signal.html | Official technical tutorial | Correlation, Spectral Analysis, and STFT sections; mathematical definitions, windows, spectral scaling, and estimation conditions. |
| SciPy, accessed 2026, hilbert | SciPy. scipy.signal.hilbert | SciPy v1.18.0 Manual (version of the page at the time of access) | https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.hilbert.html | Official technical documentation | Analytic signal, Hilbert transform, and instantaneous amplitude/phase/frequency. |
| Bastos & Schoffelen, 2016, Front. Syst. Neurosci. | Bastos AM, Schoffelen JM (2016). A Tutorial Review of [[TBF-BS/EN/03_Methods and Models/Data Analysis/Functional Connectivity Analysis\|Functional Connectivity Analysis]] Methods and Their Interpretational Pitfalls | 9:175; published 2016-01-08 | https://doi.org/10.3389/fnsys.2015.00175 | Methods review and simulations | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]], phase synchronization, and interpretive pitfalls; does not support direct causal inference from functional connectivity. |
| Zrenner et al., 2020, NeuroImage | Zrenner C et al. (2020). The shaky ground truth of real-time phase estimation | 214:116761 | https://doi.org/10.1016/j.neuroimage.2020.116761 | Methods and human-data study (abstract and public full-text excerpts verified) | 140-participant data, phase uncertainty at low amplitude and low SNR, and boundaries of causal estimation. |
| Cole & Voytek, 2017, Trends Cogn. Sci. | Cole SR, Voytek B (2017). Brain Oscillations and the Importance of Waveform Shape | 21(2):137–149 | https://doi.org/10.1016/j.tics.2016.12.008 | Review (bibliographic details and research topic verified) | Nonsinusoidal waveform shape as an independent research topic; no specific measured values that were not verified are cited. |
| Tort et al., 2010, J. Neurophysiol. | Tort ABL et al. (2010). Measuring phase-amplitude coupling between neuronal oscillations of different frequencies | 104(2):1195–1210 | https://doi.org/10.1152/jn.00106.2010 | Original methods study (abstract verified; journal notes an erratum) | Definition and scope of PAC research; specific experimental values from the unverified erratum content are not used here. |
| Aru et al., 2015, Curr. Opin. Neurobiol. | Aru J et al. (2015). Untangling cross-frequency coupling in neuroscience | 31:51–61 | https://doi.org/10.1016/j.conb.2014.08.002 | Review (bibliographic details and research topic verified) | Interpretive issues of cross-frequency coupling; specific counterexamples are bounded separately by verified spectral studies and mathematical relations. |
| Donoghue et al., 2020, Nat. Neurosci. | Donoghue T et al. (2020). Parameterizing neural power spectra into periodic and aperiodic components | 23:1655–1665 | https://doi.org/10.1038/s41593-020-00744-x | Methods study; simulations and analysis of existing data | Confounding of periodic and aperiodic spectral components, counterexample in Extended Data Fig. 1; model fitting is not neural-source validation. |
| Pfurtscheller & Lopes da Silva, 1999, Clin. Neurophysiol. | Pfurtscheller G, Lopes da Silva FH (1999). Event-related EEG/MEG synchronization and desynchronization: basic principles | 110(11):1842–1857 | https://doi.org/10.1016/S1388-2457(99)00141-8 | Review (abstract verified) | Distinction between ERP and ERD/ERS, band specificity, and motor experiments; specific effect sizes are not added from the abstract. |
| Wang et al., 2017, IEEE TNSRE | Wang Y, Chen X, Gao X, Gao S (2017). A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces | 25(10):1746–1752; online 2016 | https://doi.org/10.1109/TNSRE.2016.2627556 | Human dataset paper (abstract verified) | 35 participants, 40 targets, joint frequency and phase coding; not online clinical efficacy. |
