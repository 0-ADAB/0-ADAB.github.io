---
publish: true
type: method
title: Phase and Functional Connectivity Features
description: Constructs phase and functional connectivity features from neural oscillation phase, cross-signal phase difference, and spectral covariance, explaining finite-sample bias, volume conduction, common input, time-frequency resolution, and online BCI evaluation.
aliases:
- Phase features
- Functional connectivity features
- Phase synchronization
- Phase locking value
- PLV
review_status: needs_review
agent: GPT-6.2
---

# Phase and Functional Connectivity Features

> **One-line introduction:** Phase and functional connectivity features quantify the phase of neural oscillations, phase-difference consistency, spectral correlation, and other statistical dependencies through analytic signals or spectral representations, informing neural-state analysis and BCI decoding; statistical connectivity does not equal anatomical connectivity or causal influence (Lachaux et al., 1999, Hum Brain Mapp; Bastos & Schoffelen, 2016, Front Syst Neurosci).

## Quick Understanding

Two EEG segments may maintain a stable relative phase at the same frequency even if their amplitudes differ. If one oscillation always appears about a quarter cycle after the other, the phase differences across multiple observation windows will cluster. The phase locking value (PLV) describes the degree of that clustering, while coherency also considers the spectral amplitude of the signals.

But synchronized oscillations at two electrodes may also come from spatial spread of a single neural source, a common reference, or stimulus drive, and do not indicate that two brain regions are communicating directly. Imaginary coherency, the phase lag index, and their weighted forms are designed to address part of the instantaneous-mixing problem, but they also discard genuine zero-phase synchronization. Predictive performance, statistical reliability of connectivity estimates, and neurophysiological interpretation must be validated separately (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, NeuroImage).

## Method Objectives and Applicability Conditions

### 1. Input-Output and Object Definition

The input is at least one continuous neural signal with a unified time base, or already-estimated complex time-frequency coefficients. It may include EEG, MEG, ECoG, LFP, or region time series obtained from independent source localization; different observation modalities and reference schemes are not directly interchangeable. Channel or source identity, sampling rate, event times, valid data intervals, frequency bands, and reference must be specified.

| Feature object | Main quantity | Meaning and boundary |
| --- | --- | --- |
| Single-signal instantaneous phase | $\phi_i(t,f)$ | Angle under a specified bandwidth and transform, not the unique physiological phase of an arbitrary broadband signal |
| Stimulus-locked phase consistency | ITPC/ITC | Phase stability of the same signal across trials relative to an event |
| Bivariate phase difference | $\phi_i-\phi_j$ | Must be treated circularly; sign depends on channel order |
| PLV, PPC | Degree of phase-difference clustering | Does not distinguish genuine synchronization from instantaneous common source |
| Coherency/coherence | Complex spectral normalized correlation and its magnitude | Contains both amplitude and phase statistics |
| ImC, PLI, wPLI | Lagged correlation or phase-difference asymmetry | Reduces certain instantaneous-mixing effects; discards part of genuine synchronization |
| PAC, AEC | Phase-amplitude or envelope correlation | Different dependency types, not equivalent to phase locking |
| PSI, Granger | Directional statistics or predictive relationship | Depends on model and data assumptions, not equivalent to interventional causality |

(Bastos & Schoffelen, 2016, Front Syst Neurosci; MNE-Connectivity, 0.9.0, spectral\_connectivity\_epochs)

Functional connectivity (FC) is used here in the sense of statistical dependence and does not represent fiber tracts, synapses, or physical information flow. Generative models of effective connectivity, intervention designs, and full causal inference are not developed here. Graph-theoretic network metrics are downstream processing of connectivity matrices; this node only states the necessary boundaries for using them as features.

### 2. The Estimation Axis Must Be Explicit

Let the complex coefficient be $Z_{i,r}(t,f)$, where $r$ indexes trials, independent windows, or other well-defined observational repetitions. One may estimate phase synchronization at the same time-frequency position across trials, or estimate stability over time within a single longer window or across multiple subwindows. The two answer different questions. Multitaper and overlapping windows provide additional spectral estimates but are generally not equivalent independent trials.

Online decoding requires features available at the current decision time; it is not acceptable to estimate connectivity over the complete set of test trials carrying true class labels and then assign the result back to each single trial. Cross-trial statistics suit research on condition-average connectivity; single-trial decoding should use the currently available time window, past observations, or a frozen training template.

## Basic Principles

### 1. Analytic Signal and Instantaneous Phase

For a properly bandpass-filtered real signal $x_f(t)$, the Hilbert transform generates the analytic signal

$$
z_f(t)=x_f(t)+i\mathcal H\{x_f(t)\}=A_f(t)e^{i\phi_f(t)}.
$$

Here $A_f(t)=|z_f(t)|$ is the envelope and $\phi_f(t)=\arg z_f(t)$ is the phase (rad). If the oscillatory component is sufficiently narrowband and the envelope is nonzero, the phase evolution over time can be interpreted as a cycle position. One definition of instantaneous frequency is

$$
f_{\rm inst}(t)=\frac1{2\pi}\frac{d}{dt}\operatorname{unwrap}\phi_f(t).
$$

This definition requires the phase to be continuously unwrappable and locally reliable; when amplitude approaches zero, multiple frequency components mix, or noise dominates, it may not have a clear physiological meaning. Filter edges and finite-data implementations of the Hilbert transform also affect phase.

Complex Morlet wavelets or other complex time-frequency transforms can likewise generate $Z_i(t,f)$. The number of wavelet cycles, frequency band, filter response, and truncation length determine the time-frequency tradeoff; phase estimates under different transforms cannot be substituted without validation. Offline bidirectional filtering or symmetric wavelets require future data; real-time BCI should use causal approximations or an explicit fixed delay (Lachaux et al., 1999, Hum Brain Mapp; Bastos & Schoffelen, 2016, Front Syst Neurosci).

### 2. Circular Statistics and Phase Representation

Phase belongs to an angular space modulo $2\pi$. If two angles are $179^\circ$ and $-179^\circ$, the ordinary arithmetic mean is $0^\circ$, which is opposite to their actual cyclic positions. Using the unit phasor $e^{i\phi}$:

$$
\bar u=\frac1N\sum_{r=1}^N e^{i\phi_r},\quad
\hat\phi=\arg\bar u,\quad R=|\bar u|.
$$

$R\in[0,1]$; when $R$ approaches zero the mean direction is unstable. Circular variance is often defined as $1-R$. Encoding phase as $(\cos\phi,\sin\phi)$ avoids a discontinuity in the decoder at $\pm\pi$; phases across different cycles should not be linearly interpolated directly. If a task needs direction, store the mean phase difference and concentration separately, not only the absolute value of PLV.

Inter-trial phase coherence (ITPC) for the same channel at event-relative time $t$ and frequency $f$:

$$
{\rm ITPC}(t,f)=\left|\frac1N\sum_r\frac{Z_r(t,f)}{|Z_r(t,f)|}\right|.
$$

It is defined only when the denominator is nonzero. High ITPC can arise from phase resetting, superposition of time-locked evoked responses, or both; ITPC alone cannot determine that an endogenous oscillation was reset. ITPC and cross-electrode PLV are mathematically similar but differ in phase reference and statistical object.

### 3. PLV: Bivariate Phase Consistency

Let $\Delta\phi_r=\arg Z_{i,r}-\arg Z_{j,r}$, then

$$
{\rm PLV}_{ij}=\left|\frac1N\sum_{r=1}^{N}e^{i\Delta\phi_r}\right|.
$$

It is 1 when all phase differences are identical; for uniformly distributed phase differences the population PLV is zero, but finite-sample estimates are usually positive. PLV ignores the amplitude weight of each complex coefficient, yet that does not mean its estimate is independent of signal-to-noise ratio: low amplitude makes phase estimation noisier. Perfect locking at differences of $0$, $\pi/2$, or $\pi$ all give PLV=1; PLV therefore does not encode the direction of the phase difference.

The frequency-specific phase synchronization analysis proposed by Lachaux et al. is the classic source of this method, primarily supporting quantification of phase dependence between neural signals, not providing optimal thresholds for modern BCI (Lachaux et al., 1999, Hum Brain Mapp).

### 4. Finite-Sample Bias and PPC

Let $u_r=e^{i\Delta\phi_r}$, assume $N$ observations are i.i.d., and let $\rho=|\mathbb E[u_r]|$ be the population phase concentration. Expanding the squared modulus,

$$
\begin{aligned}
\mathbb E[\widehat{\rm PLV}^2]
&=\frac{1}{N^2}\mathbb E\left[\sum_{r,s}u_ru_s^*\right]\\
&=\frac1N+\frac{N-1}{N}\rho^2.
\end{aligned}
$$

Even with a completely uniform population phase, the expected squared estimated PLV is $1/N$. For $N=10$ independent observations the expectation is 0.1, for $N=100$ it is 0.01; this is not the expectation of PLV itself. When the number of retained trials differs across conditions, raw PLV comparisons may mix in sample-size differences.

Vinck et al. proposed pairwise phase consistency (PPC) as an unbiased estimate of the population squared phase concentration (under independent observations):

$$
{\rm PPC}=\frac{2}{N(N-1)}
\sum_{r<s}\cos(\Delta\phi_r-\Delta\phi_s)
=\frac{N\widehat{\rm PLV}^2-1}{N-1}.
$$

The right-hand form comes from the squared-modulus expansion of unit phasors and reduces naive pairwise computation to a linear-time complex sum. PPC requires $N>1$ and can be negative in finite samples; a negative value is not negative-directional connectivity but estimation fluctuation around zero. Truncating negative values and then claiming unbiasedness is not valid. Dependence from continuous-time sampling, adjacent frequency bins, shared tapers, and repeated trials violates the independence assumption of the formula (Vinck et al., 2010, NeuroImage).

### 5. Coherency, Coherence, and Their Imaginary Part

At a fixed frequency $f$, let

$$
S_{ij}=\mathbb E[Z_iZ_j^*],\quad S_{ii}=\mathbb E|Z_i|^2,\quad
\Gamma_{ij}=\frac{S_{ij}}{\sqrt{S_{ii}S_{jj}}}.
$$

$\Gamma$ is the complex coherency, lying within the complex unit circle; it is defined when both auto-spectra are positive. The two common coherence definitions are $|\Gamma|$ and $|\Gamma|^2$ (magnitude-squared coherence). Software names are not uniform; when reporting a value, state which is used. For example MNE-Connectivity 0.9.0 `coh` is the magnitude, not its square (MNE-Connectivity, 0.9.0, spectral\_connectivity\_epochs).

Since $Z_iZ_j^*=A_iA_je^{i\Delta\phi}$, the coherency numerator is an amplitude-weighted phasor average; unlike PLV, common amplitude variation participates in the result. If there is only one Fourier observation and both amplitudes are nonzero, substitution gives $|\hat\Gamma|=1$, with no repeated statistical information. A single complex coefficient's normalized product must not be mistaken for a reliable coherence estimate.

Imaginary coherency (ImC) is defined as

$$
{\rm ImC}_{ij}=\operatorname{Im}(\Gamma_{ij}).
$$

Swapping signal order changes the sign; taking the absolute value loses the directional sign; state whether the signed or absolute value is used. It is designed for the zero-imaginary-part property under instantaneous real mixing, but cannot exclude common delayed input, indirect connectivity after real source mixing, or reference errors (Nolte et al., 2004, Clin Neurophysiol).

### 6. PLI, wPLI, and Debiased Square

Define the imaginary cross-spectral part of the $r$-th observation as $b_r=\operatorname{Im}(Z_{i,r}Z_{j,r}^*)$. At nonzero amplitude its sign matches $\sin\Delta\phi_r$. The phase lag index:

$$
{\rm PLI}=\left|\frac1N\sum_r\operatorname{sign}(b_r)\right|.
$$

with $\operatorname{sign}(0)=0$. PLI measures the asymmetry of positive versus negative lags, not the mean lag angle; it is very sensitive to tiny noise near zero, whose sign can flip repeatedly (Stam et al., 2007, Hum Brain Mapp).

Weighted PLI (wPLI):

$$
{\rm wPLI}=\frac{|\sum_r b_r|}{\sum_r|b_r|}.
$$

It relatively down-weights observations with small imaginary parts, reducing the effect of sign flips near zero. It is no longer a pure phase metric since weights also depend on amplitude. If all $b_r=0$, the denominator is zero and the degenerate condition must be flagged; an implementation's zero-fill must not be interpreted as genuine absence of connectivity.

Vinck et al. further proposed a debiased square wPLI estimator:

$$
{\rm dwPLI}^2=
\frac{(\sum_r b_r)^2-\sum_r b_r^2}
{(\sum_r|b_r|)^2-\sum_r b_r^2}.
$$

It removes the self-product terms of the same observation to reduce finite-sample bias; it needs enough nonzero repetitions and a nonzero denominator. The estimate can be negative; it should not be square-rooted and called ordinary wPLI, nor should negative values be truncated to zero without declaration. MNE-Connectivity names this metric `wpli2_debiased`, an estimate of the squared metric rather than wPLI itself (Vinck et al., 2011, NeuroImage; MNE-Connectivity, 0.9.0, spectral\_connectivity\_epochs).

Pure arithmetic example: if $b=[2,1,-0.1,-0.1]$, PLI is 0, wPLI is $2.8/3.2=0.875$, and debiased square is $(7.84-5.02)/(10.24-5.02)\approx0.540$. This shows equal counting and imaginary weighting give different results; it does not represent any real brain-region connectivity strength.

### 7. Mathematical Boundaries of Volume Conduction and Source Leakage

Let the recording be an instantaneous real linear mixture:

$$
\mathbf x(t)=A\mathbf s(t)+\mathbf n(t).
$$

Ignoring noise, the frequency-domain spectral matrix is

$$
S_x(f)=A S_s(f) A^\top.
$$

If sources are uncorrelated, $S_s$ is a real diagonal matrix, so $S_x$ is real symmetric. Even independent sources can produce large real coherency when one source mixes into several channels; under this model the imaginary part cannot arise from such mixing of independent sources alone. This is the key theoretical basis for the ImC approach (Nolte et al., 2004, Clin Neurophysiol).

But the converse does not hold: a nonzero imaginary part does not prove a direct connection between the two local brain regions corresponding to the sensors, nor can it exclude common delayed sources; a zero imaginary part does not prove absence of genuine neural interaction. Two real sources may synchronize in-phase or anti-phase and be exactly suppressed by nonzero-lag metrics. Nonzero imaginary parts of real sources also propagate through mixing to other sensor pairs. Source localization can improve anatomical interpretation, but the inverse problem and source-space leakage remain; source connectivity must not be treated as anatomical wiring (Bastos & Schoffelen, 2016, Front Syst Neurosci).

The effect of a common reference can be written $x_i'=x_i-r$, with covariance

$$
\operatorname{Cov}(x_i',x_j')=\operatorname{Cov}(x_i,x_j)
-\operatorname{Cov}(x_i,r)-\operatorname{Cov}(x_j,r)+\operatorname{Var}(r).
$$

When the reference itself fluctuates strongly, a common component can be introduced. Average reference, bipolar derivations, and spatial Laplacian each change the observation space; validation is required, and no reference can be claimed to unconditionally eliminate volume conduction.

### 8. Phase Difference, Time Delay, and Directionality

Let $x_j(t)=x_i(t-\tau)$. Under ideal pure delay, no other mixing, and the $Z_iZ_j^*$ convention,

$$
\arg \Gamma_{ij}(f)=2\pi f\tau \pmod{2\pi}.
$$

A single-frequency phase difference only constrains the delay modulo a period; at 10 Hz one cycle is 100 ms, so $90^\circ$ corresponds to 25 ms plus any integer number of cycles. A single phase difference cannot determine a true neural conduction time.

The basic unnormalized form of phase slope index (PSI) can be written

$$
\Psi_{ij}=\operatorname{Im}\sum_{f\in F}\Gamma_{ij}^*(f)\Gamma_{ij}(f+\delta f).
$$

It uses the phase trend across adjacent frequencies weighted by coherency magnitude; the sign depends on the cross-spectral convention and channel order, and full inference also needs a frequency band and standard-error estimate. With narrowband peaks, multiple paths across frequencies, low SNR, or opposing delays, the phase slope may not uniquely reflect one physical delay. Granger predictive relations compare whether past values of one signal improve prediction of another, depending on stationarity, model order, omitted variables, sampling, and noise; they are not equivalent to causal effects under stimulation intervention (Bastos & Schoffelen, 2016, Front Syst Neurosci).

### 9. Envelope Connectivity and Cross-Frequency Coupling

Amplitude envelope correlation (AEC) can be written

$$
{\rm AEC}_{ij}=\operatorname{Corr}_t(A_i(t),A_j(t)).
$$

If power $A^2$ or log envelope is used instead, the transform must be stated; correlation values generally differ. Envelope smoothing changes the timescale and effective sample count. Source leakage can likewise create spurious AEC; orthogonalization can reduce instantaneous correlation but removes genuine common fluctuations, and asymmetric orthogonalization requires stating the direction and aggregation convention.

Phase-amplitude coupling (PAC) concerns the dependence of low-frequency phase on high-frequency amplitude. Tort et al.'s modulation index bins the phase and normalizes high-frequency envelope means. Let the low-frequency phase be divided into $B$ bins, with mean high-frequency amplitude $a_b$ in bin $b$:

$$
p_b=\frac{a_b}{\sum_ka_k},\quad
{\rm MI}_{\rm PAC}=\frac{\sum_bp_b\log(Bp_b)}{\log B}.
$$

Here $p_b$ is a normalized phase-bin amplitude distribution, not a neural event probability; $B>1$, all phase bins need enough effective samples and the total amplitude must be positive; $0\log0$ is taken as zero in the limit. This MI is a normalized KL divergence from the uniform distribution, not the same statistic as mutual information in general supervised feature selection. Finite samples, high-frequency filter bandwidth, and the number of phase bins all affect the estimate (Tort et al., 2010, J Neurophysiol).

Harmonics of nonsinusoidal waves, common transients, event-locked responses, and nonstationary changes can produce statistical PAC even without interaction between independent oscillations. Waveforms, spectra, phase occupancy, and suitable surrogate data must be checked; significance alone does not establish a cross-frequency mechanism (Aru et al., 2015, Curr Opin Neurobiol).

### 10. From Connectivity Matrices to Decoding Features

For $C$ nodes and $F$ bands, using a symmetric undirected matrix excluding the diagonal, the number of stored edges is

$$
p=F\frac{C(C-1)}{2}.
$$

For 64 channels and 5 bands this is 10080 dimensions; this is a combinatorial calculation, not a particular BCI configuration. Retaining directed edges can reach $FC(C-1)$. One may predefined anatomical or task-relevant edges, perform supervised selection on training folds, use regularization, or adopt graph-structure models. Thresholding, node degree, and network density depend on edge-weight definitions and thresholds; cross-condition comparisons must check whether density changes dominate the result.

Arbitrary symmetric PLV, wPLI, or graph adjacency matrices must not be fed to Riemannian SPD algorithms as strictly positive-definite covariance matrices; if matrix geometry is needed, first prove the properties of the chosen matrix and report the effect of positive-definitization. Circular statistics should be used for circular phase, not ordinary z-scores of phase angles as the sole representation.

## Implementation Flow and Key Parameters

### 1. Reproducible Computation Chain

1. Confirm device synchronization, sampling rate, reference, bad channels, EMG and stimulus artifacts; the connectivity pair must have a common valid time.
2. Define the task and estimation axis first: cross-trial connectivity, single-trial time-window connectivity, stimulus-phase identification, or online historical connectivity; determine independent training/validation/test units.
3. Choose filtering/Hilbert, wavelet, or Fourier/multitaper methods, recording window length, step, frequency grid, tapers, and edge handling.
4. Compute complex coefficients and cross-spectra for each repetition; form the required averages over the same observation set, saving the effective repetition count and denominator state.
5. Compute the specified metric and usability mask, distinguishing magnitude, square, signed, absolute, and debiased versions.
6. Perform edge selection, band selection, scaling, and classifier fitting on training folds; deploy a frozen input dictionary and causal computation rules.
7. Evaluate statistical reliability, traditional feature baselines, cross-session generalization, and real-time latency on independent data.

(Bastos & Schoffelen, 2016, Front Syst Neurosci; MNE-Connectivity, 0.9.0, spectral\_connectivity\_epochs)

### 2. Parameters and Reproduction Records

| Parameter | Role | Check principle |
| --- | --- | --- |
| Signal reference and source model | Determines mixing, leakage, and polarity | Consistent within the same control; source space is not leakage-free |
| Frequency band and filter | Defines phase and envelope | Check amplitude-phase response, edges, narrowband assumption |
| Window width $T$, step $h$ | Frequency resolution, update rate | Effective cycle count, delay, overlap dependence |
| Taper/wavelet cycles | Smoothing and time-frequency tradeoff | Record actual degrees of freedom, bandwidth, time support |
| Repetition count $N$ | Estimate variance and bias | Clarify trials, subwindows, tapers; report effective count |
| Metric and denominator rule | Defines value range and degenerate state | PLV/PPC, coh/coh², wPLI/dwPLI² |
| Edge selection and band aggregation | Controls dimensionality | Fitted on training folds; state averaging order |
| Low-amplitude phase exclusion rule | Reduces unreliable phase | Predetermined; check conditional missingness |
| Causality and output timestamp | Determines actually available online information | No future samples; measure total latency |

### 3. Realistic Constraints on Temporal Resolution

A length-$T$ Fourier window without zero padding has frequency spacing $1/T$ Hz; zero padding makes the spectral grid denser but does not create independent frequency resolution. In a 1 s window a 4 Hz oscillation has about 4 cycles while a 40 Hz oscillation has about 40. The same length carries unequal statistical information across bands. This example must not be written as a universal standard for a minimum reliable cycle count.

A real-time system can use complex coefficients of a fixed past window and build connectivity through sliding updates; if repeated subwindows overlap heavily, the update rate can be high, but effective independent observations do not increase with the output rate. Time window, filter group delay, buffering, and classifier computation jointly determine system latency. If symmetric filtering is used to obtain a more stable current-time phase, its future-data use or fixed delay must be stated.

### 4. MNE-Connectivity Implementation and Pitfalls

In official 0.9.0 docs, `spectral_connectivity_epochs` uses epochs as repetitions, assuming the spectral structure estimated within each epoch is correspondingly stationary. Single-epoch cross-epoch metrics are unreliable or degenerate. Its modes include multitaper, Fourier, and Morlet, supporting `coh`, `cohy`, `imcoh`, `plv`, `ppc`, `pli`, `wpli`, `wpli2_debiased`, etc. If the task is single-trial time-varying connectivity, an appropriate time-dimension estimation scheme should be used explicitly, rather than treating the whole set of test epochs as real-time-accessible input.

Illustrative interface (not independently executed):

```python
from mne_connectivity import spectral_connectivity_epochs
conn = spectral_connectivity_epochs(
    train_epochs, method=["plv", "ppc", "wpli", "wpli2_debiased"],
    mode="multitaper", fmin=8, fmax=12,
    faverage=False, indices=(seed_indices, target_indices)
)
```

8–12 Hz is only a demonstration band. This segment computes population connectivity over training epochs and does not produce independent online features per epoch. For per-window features, organize independent repeated subwindows or time-frequency estimates separately. Check the local version, node indices, and `get_data()` dimensions; note that averaging metrics within a band differs from averaging complex spectra before computing the metric (MNE-Connectivity, 0.9.0, spectral\_connectivity\_epochs).

## Performance Evaluation and Quality Control

### 1. Known Models and Negative Controls

Construct several independently controllable simulations: independent sources with common instantaneous mixing, genuine nonzero-lag sources, genuine zero-lag synchronization, different SNRs, and common stimulus drive. For each condition vary sample size, window length, and band, comparing bias, variance, misses, and false positives of PLV, PPC, ImC, and wPLI. Retain a control with genuine zero-lag synchronization; do not simulate only spurious common sources and claim zero-phase-suppressing metrics are universally superior.

For real data use independent rest, artifact references, random events, or matched-trial surrogate data. Shuffling trials can break specific cross-signal pairings but common event-locked components may remain; circular shifts must consider nonstationarity and boundaries; phase randomization should preserve appropriate spectral structure under the null hypothesis. Different permutation strategies test different null hypotheses. All time samples must not be treated as independent exchangeable samples (Bastos & Schoffelen, 2016, Front Syst Neurosci; Aru et al., 2015, Curr Opin Neurobiol).

### 2. Sample Size, Reliability, and Multiple Comparisons

Report raw and effective independent repetition counts per condition, compare the same duration, repetition count, and quality; when necessary use matched-size resampling or appropriate debiased metrics. Edge-level confidence intervals can bootstrap over independent trials, recording blocks, or subjects; window dependence must be preserved in resampling. Scientific inference over many edges, frequencies, and time points requires a predefined multiple-comparison strategy (e.g., FDR control or appropriate permutation max-statistic), checking dependence and exchangeability conditions. Selecting significant connections and then reporting unbiased predictive performance on the same data introduces selection bias.

Test-retest reliability can assess edge-weight repeatability, network-metric stability, and cross-session feature distributions under the same band, reference, and windows. Statistical reliability is not physiological validity: high connectivity from a common reference can also be very stable.

### 3. BCI Task Evaluation

Compare against traditional log band power, CSP, spatiotemporal amplitude, or single-channel/spatial-filter baselines at the same band, time budget, and data split. Design ablations of connectivity-only, amplitude-only, both combined, and different debiasing metrics. Report balanced accuracy, kappa, macro F1, cross-session performance, feature computation time, and online control metrics. If connectivity features only win in random window splits but do not generalize across days, improved long-term stability cannot be claimed.

Distinguish SSVEP classification using stimulus-reference phase, inter-sensor connectivity classification, and neural-source network mechanisms; they may all use complex spectra but are not the same evaluation task. ITR depends on class count, accuracy, and actual selection duration, and cannot be inferred from the feature-computation cycle alone.

## Relationship to Brain-Computer Interfaces

- MI-BCI: phase synchronization and functional connectivity can be candidate discriminative information for sensorimotor network states and must be compared with power/CSP baselines. Online phase-synchronization control studies exist, as do results where connectivity features show no clear advantage over traditional features (Brunner et al., 2006, IEEE TBME; Delavari & Santaniello, 2024, IEEE EMBC).
- SSVEP-BCI: stimulus frequency and phase coding and template similarity can be used for target identification, but the phase relationship between EEG and the stimulus template is not inter-brain-region FC. Standard CCA with sin/cos references has subspace adaptability to unknown phase; fixed individual templates can also introduce actual phase and spatial information (Nakanishi et al., 2015, PLoS One).
- ECoG, LFP, and MEG: connectivity, envelope, and PAC can inform population-network analysis, but closed-loop control requires causal feature computation, quality gating, and independent functional validation.
- Long-term operation: phase features can sometimes reduce sensitivity to a common gain, but low amplitude, frequency drift, reference changes, or device synchronization problems still alter estimates. Mathematical amplitude normalization must not be equated with across-day invariance.

## Representative Studies and Reproduction Information

### 1. Foundational Work on PLV and ImC

Lachaux et al.'s 1999 study proposed a method to quantify frequency-specific instantaneous phase synchronization between two neural electrical signals. Nolte et al.'s 2004 study examined the imaginary part of coherency under instantaneous mixing and demonstrated it with voluntary finger-movement EEG, reporting weaker ~20 Hz interaction between left and right motor areas before to around movement onset, and stronger, direction-reversed interaction about 2–4 s after the movement. The task and time-frequency conditions reported by the authors are retained; the result is evidence of statistical interaction and does not independently prove a direct neural causal pathway (Lachaux et al., 1999, Hum Brain Mapp; Nolte et al., 2004, Clin Neurophysiol).

### 2. PLI, wPLI, and PPC

Stam et al.'s PLI work addressed common-source bias from volume conduction and active references. Vinck et al. studied the finite-sample bias of PPC and the noise sensitivity and sample-size bias improvement of wPLI, respectively. The three works target different estimation goals: PPC corrects squared phase-concentration estimation, wPLI handles imaginary-part weighting, and debiased squared wPLI further handles self-product terms with finite repetitions. The three cannot be merged into one unbiased, mixing-free connectivity metric. Formulas and software definitions were cross-checked against official MNE docs; the original papers' simulation and data figures were not independently reproduced (Stam et al., 2007, Hum Brain Mapp; Vinck et al., 2010, NeuroImage; Vinck et al., 2011, NeuroImage).

### 3. Online Phase-Synchronization BCI

Brunner et al. published in 2006 a study using phase synchronization to control a BCI online, providing direct literature evidence that such features can be used for real online control. Publication metadata and an abstract excerpt were obtained; the complete online sample, precise task configuration, and performance table were not verified, so unverified accuracy or improvement-over-power values are not filled in (Brunner et al., 2006, IEEE TBME).

### 4. Counter-Evidence on MI Connectivity Features

Delavari and Santaniello's 2024 IEEE EMBC paper compared connectivity features such as PLV, Granger, and wPLI with traditional CSP routes. Its abstract reports that sensor-space PLV had the highest accuracy among the compared connectivity metrics but was close to traditional features; after transformation to source space, connectivity features' mean accuracy declined. The study also reports similar network topology for two hand-MI classes, with important nodes partly overlapping CSP-important channels. The abstract writes the dataset name as "BCI Competition VI Dataset 2a"; a complete protocol sufficient to verify that name was not obtained this round, so it is not rewritten to IV, and unverified scores or sample sizes are not filled in. The result shows that advantages of source localization and connectivity estimation for physiological interpretation do not necessarily translate into predictive advantages (Delavari & Santaniello, 2024, IEEE EMBC).

### 5. SSVEP Phase and Individual Templates

Nakanishi et al. compared CCA-based SSVEP detection methods in a simulated online experiment with 10 participants and 12 classes, evaluating accuracy and ITR, and reported that combining standard CCA with individual-template CCA performed best and individual calibration improved detection. This evidence belongs to stimulus-locked template matching rather than inter-brain-region functional connectivity, nor is it real-time closed-loop clinical validation in a population (Nakanishi et al., 2015, PLoS One).

### 6. Reproducible Resources and Interpretation Limits

Bastos and Schoffelen's tutorial provides simulations of coherence, phase synchronization, PSI, Granger, and common reference, SNR, volume conduction, common input, and sample-size bias, suitable for building algorithmic negative controls. MNE-Connectivity 0.9.0's official interface provides definitions of the major frequency-domain metrics. PAC methods and reviews provide bases for the modulation index and nonstationary confounds; this article does not treat unverified software outputs or simulation figures as reproduced results (Bastos & Schoffelen, 2016, Front Syst Neurosci; Tort et al., 2010, J Neurophysiol; Aru et al., 2015, Curr Opin Neurobiol; MNE-Connectivity, 0.9.0, spectral\_connectivity\_epochs).

## Applicability Limits and Failure Conditions

- Instantaneous phase can be unreliable under nonoscillatory, low-amplitude, mixed-frequency, or heavily noisy conditions; filter ringing and edge effects can create phase structure.
- PLV, coherence, and AEC are sensitive to common sources and reference; ImC, PLI, and wPLI cannot eliminate all leakage and may lose genuine in-phase or anti-phase synchronization.
- Finite repetitions, dependent sampling, and unbalanced trials produce estimation bias; debiasing formulas have their own independence and nondegeneracy requirements.
- Spectral phase lead, PSI, or Granger direction is not an anatomical pathway or interventional causality.
- Too-short online windows cannot provide enough low-frequency cycles; noncausal phase estimation overestimates actual availability.
- Connectivity matrices are high-dimensional; feature screening and multiple testing on the test set inflate performance.
- PAC can arise from nonsinusoidal waves, harmonics, or common transients; significance does not prove physiological coupling between two independent oscillations.
- Current evidence comes mainly from abstracts of methods papers, public full text, and software interfaces; complete scores of original online phase-synchronization studies and specific protocols of recent connectivity-decoding experiments remain to be rechecked. Algorithms were not independently reproduced nor systematically reviewed, and no general performance ranking is made.

## References

| In-text citation | Author/institution, year, title | Journal/release info | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Lachaux et al., 1999, Hum Brain Mapp | Lachaux JP, Rodriguez E, Martinerie J, Varela FJ (1999). Measuring phase synchrony in brain signals. | 8:194–208 | https://pubmed.ncbi.nlm.nih.gov/10619414/ | Original method | Abstract and PMC full-text entry; frequency-specific phase synchronization |
| Nolte et al., 2004, Clin Neurophysiol | Nolte G et al. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | 115:2292–2307 | https://doi.org/10.1016/j.clinph.2004.04.029 | Original method and human study | Abstract; real mixing, ~20 Hz finger-movement result |
| Stam et al., 2007, Hum Brain Mapp | Stam CJ, Nolte G, Daffertshofer A (2007). Phase lag index: assessment of functional connectivity from multi channel EEG and MEG with diminished bias from common sources. | 28:1178–1193 | https://doi.org/10.1002/hbm.20346 | Original method | Abstract; PLI and common-source problem |
| Vinck et al., 2010, NeuroImage | Vinck M, van Wingerden M, Womelsdorf T, Fries P, Pennartz CMA (2010). The pairwise phase consistency: a bias-free measure of rhythmic neuronal synchronization. | 51:112–122 | https://doi.org/10.1016/j.neuroimage.2010.01.073 | Original method | Abstract and official formulas cross-checked; PPC |
| Vinck et al., 2011, NeuroImage | Vinck M, Oostenveld R, van Wingerden M, Battaglia F, Pennartz CMA (2011). An improved index of phase-synchronization for electrophysiological data in the presence of volume-conduction, noise and sample-size bias. | 55:1548–1565 | https://doi.org/10.1016/j.neuroimage.2011.01.055 | Original method | Abstract and official interface; wPLI, debiased square |
| Bastos & Schoffelen, 2016, Front Syst Neurosci | Bastos AM, Schoffelen JM (2016). A Tutorial Review of [[TBF-BS/EN/03_Methods and Models/Data Analysis/Functional Connectivity Analysis\|Functional Connectivity Analysis]] Methods and Their Interpretational Pitfalls. | 9:175; published 2016-01-08 | https://doi.org/10.3389/fnsys.2015.00175 | Tutorial review | Public full text and abstract; connectivity definitions, simulations, confounds |
| MNE-Connectivity, 0.9.0, spectral\_connectivity\_epochs | MNE-Connectivity (0.9.0). spectral\_connectivity\_epochs. | Official API; verified 2026-12-08 | https://mne.tools/mne-connectivity/stable/generated/mne\_connectivity.spectral\_connectivity\_epochs.html | Official documentation | Metric formulas, epoch estimation axis, limitations; not run |
| Tort et al., 2010, J Neurophysiol | Tort ABL, Komorowski R, Eichenbaum H, Kopell N (2010). Measuring phase-amplitude coupling between neuronal oscillations of different frequencies. | 104:1195–1210 | https://doi.org/10.1152/jn.00106.2010 | Original method | Abstract and journal entry; PAC modulation index; page marked with erratum, full details need checking |
| Aru et al., 2015, Curr Opin Neurobiol | Aru J et al. (2015). Untangling cross-frequency coupling in neuroscience. | 31:51–61 | https://doi.org/10.1016/j.conb.2014.08.002 | Methods review | Abstract and highlights; nonstationary and spurious CFC |
| Brunner et al., 2006, IEEE TBME | Brunner C, Scherer R, Graimann B, Supp G, Pfurtscheller G (2006). Online control of a brain-computer interface using phase synchronization. | 53:2501–2506 | https://doi.org/10.1109/TBME.2006.881775 | Original online BCI study | Metadata and abstract excerpt; specific scores unverified |
| Delavari & Santaniello, 2024, IEEE EMBC | Delavari F, Santaniello S (2024). Role of Scalp EEG Brain Connectivity in [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Representation and Cognitive Behavior/Motor Imagery\|Motor Imagery]] Decoding for BCI Applications. | 2024:1–4 | https://doi.org/10.1109/EMBC53108.2024.10781532 | Original BCI study | Abstract; connectivity vs traditional features; dataset naming to be rechecked |
| Nakanishi et al., 2015, PLoS One | Nakanishi M, Wang Y, Wang YT, Jung TP (2015). A Comparison Study of Canonical Correlation Analysis Based Methods for Detecting Steady-State Visual Evoked Potentials. | 10:e0140703 | https://doi.org/10.1371/journal.pone.0140703 | Original BCI study | Abstract; 10 people, 12 classes simulated online, stimulus template not FC |
