---
publish: true
aliases:
  - threshold crossing
  - threshold crossing count
  - spike thresholding
  - multi-unit threshold crossing
  - TC
title: Threshold-Crossing Counting
description: Reducing band-passed neural signals to a sequence of threshold-crossing times, using the count rate r=N/T as a unit-identity-independent measure of neural activity intensity, with its formal definition, parameter calibration, comparison with sorting/RMS/zero-crossing rate, and failure conditions.
created: 2026-12-19T06:26:15.207Z
---

# Threshold-Crossing Counting

> **In one sentence:** Threshold-crossing counting compresses a band-pass filtered continuous neural signal into a "sequence of times at which a set threshold is crossed," then uses the number of crossings per unit time $r=N/T$ as an index of neural activity intensity; it **does not perform spike sorting and makes no claim of unit identity**, thereby replacing the question "how many neurons are firing" with "how strong is the electrical activity at this site," trading unit-assignment information for extremely low computational power and natural tolerance to waveform drift (Lewicki, 1994, _Neural Comput._).

## Quick understanding

Threshold-crossing counting can be summarized in one sentence: **count events, not cells.**

The voltage recorded by an extracellular microelectrode or an electrocorticography (ECoG) lead is a linear superposition of firing from multiple neurons in the field of view, local field potentials (LFP), far-field activity, and noise. The classical route is to first perform template matching or clustering, separate the superimposed waveforms into several "units," and then bin each unit separately (see [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/Neural Firing Rate and Temporal Binning|Neural Firing Rate and Temporal Binning]]). Threshold-crossing counting skips the separation step: whenever the signal crosses the threshold at some moment, one event is registered; if $N$ events are registered over a period, the count rate $r=N/T$ is obtained. This quantity is sometimes called **multi-unit threshold crossing**, **spike-band event counting**, and in ECoG literature often appears as "high-γ crossing events" (Hochberg et al., 2006, _Nature_; Canolty & Knight, 2010, _Trends Cogn. Sci._).

A complete threshold-crossing pipeline has only four stages, and the absence of any stage changes the meaning of "counting":

1. **Band limitation**: first use band-pass filtering to select the component of interest from the recording. Extracellular spike bands and ECoG high-γ bands differ greatly in value, see [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Preprocessing and Artifact Handling/M-037 Filtering, Referencing and Baseline Processing (Anti-Aliasing, Bandpass Notch, Re-Referencing, Surface Laplacian, Detrending)|M-037 Filtering, Referencing and Baseline Processing (Anti-Aliasing, Bandpass Notch, Re-Referencing, Surface Laplacian, Detrending)]].
2. **Threshold construction**: $\theta=k\hat\sigma$, where $\hat\sigma$ is a robust estimate of noise scale (commonly converted from MAD) and $k$ is a multiplier. The value of $k$ directly determines the definition of "event," so there is no universal default (Quian Quiroga et al., 2004, _Neural Comput._; Ulleberg et al., 2021, _Front. Neuroinform._).
3. **Event determination**: compress "the signal staying above threshold for a long time" into "one event." This is done with hysteresis (Schmitt trigger) and a refractory period/dead zone; otherwise a single wide waveform or a plateau would be counted as many repeated events.
4. **Counting and smoothing**: count events within a window of length $W$, slide with step $s$, obtaining a time series $r_j$; windowing and smoothing are equivalent to rectangular-kernel filtering of the point-event process ([[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Traditional Decoding and Continuous Estimation/Point-Process Neural Decoding|Point-Process Neural Decoding]]).

A useful mental contrast: threshold-crossing counting lies between a "continuous amplitude measure" and a "discrete unit sequence." Compared with root mean square (RMS), it is a nonlinear truncation that sets everything below threshold to zero, making it more robust to the noise floor but more sensitive to amplitude drift; compared with the zero-crossing rate (ZC), it is amplitude-dependent, whereas ZC is nearly invariant under linear gain; compared with sorted unit firing rates, it is "the sum of all detectable firers" and cannot be separated (Lewicki, 1994, _Neural Comput._; De Luca, 1997, _J. Appl. Biomech._).

| Dimension | Threshold-crossing counting | RMS / band power | Zero-crossing rate ZC | Sorted unit firing rate |
| --- | --- | --- | --- | --- |
| Output form | discrete event times + count rate | continuous amplitude/power | discrete count rate | per-unit spike train |
| Claims unit identity | No | No | No | Yes |
| Dependence on amplitude calibration | strong (threshold is an amplitude gate) | medium (square law) | weak (gain invariance) | strong (template amplitude) |
| Computation and memory cost | very low | low | low | high, higher for online sorting |
| Waveform drift tolerance | high | high | medium | low, requires re-sorting |
| Noise/artifact coupling | counted directly | counted smoothly | partly counted | can be rejected by shape |
| Interpretive level | site population intensity | site oscillatory intensity | approximation of site activity frequency | single-cell tuning |

This page covers only the "counting" route itself. Sorting algorithms, similarity metrics, clustering, and identity re-matching are handled by [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Preprocessing and Artifact Handling/Spike Detection and Spike Sorting|Spike Detection and Spike Sorting]]; this page cites it only when comparison is necessary and does not repeat its pipeline.

## Method objectives and applicability conditions

The problem threshold-crossing counting addresses, stated precisely, is: **under the condition that unit identity cannot or need not be obtained, construct a low-dimensional feature that is monotonically related to neural activity intensity, can be computed incrementally in real time, and can be reused across sessions.** Broken down, it has four motivations, each corresponding to a set of applicability conditions.

**Motivation 1: computational and bandwidth constraints.** Online BCI feature extraction typically runs on streams at 30 kS/s with tens to hundreds of channels. Online sorting requires maintaining an active template library, computing feature-space distances, handling new-unit appearance and old-unit disappearance, with complexity growing with unit count and window length; threshold comparison is a constant-time operation per sample, reading one sample and writing one counter. Under such constraints, allocating the computation budget to the decoder rather than feature extraction is an explicit engineering tradeoff (Lewicki, 1994, _Neural Comput._). It should be noted that the specific factor by which "threshold counting saves computation" varies by implementation; it is a **mechanistic inference**, and this page gives no universal percentage.

**Motivation 2: refusing re-sorting under long-term drift.** After chronic implantation, the electrode–tissue interface undergoes fibrosis and glial encapsulation, spike amplitudes decline, polarity flips, and waveform shapes change (see [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode-Electrolyte Interface|Electrode-Electrolyte Interface]]). If downstream depends on unit identity, clustering must be redone and each unit's tuning relearned every few days; if downstream depends only on a count rate, the entire interface only needs re-estimation of one scale parameter—the threshold itself. This is one of the reasons early human intracortical interfaces chose threshold crossing over sorting (Hochberg et al., 2006, _Nature_).

**Motivation 3: aliasing itself is inseparable.** In high-channel-count probes or low-SNR recordings, waveforms of multiple units at the same site overlap heavily, sorting false-positive rates rise, and boundary-unit assignments are uncertain. Treating the entire spike-band as a single observation avoids the error propagation of "treating uncertain sorting results as certain input" (Pollock et al., 2021, _Neuron_).

**Motivation 4: the task only needs the total.** For many control tasks the relevant neural quantity is itself "population strength" rather than "a particular cell": movement-related γ enhancement on ECoG, activity magnitude monotonically related to force in sEMG, total afferent firing related to stimulus intensity in peripheral nerve. For these tasks, forcing sorting introduces unnecessary modeling assumptions.

**Inapplicable conditions (equally important):**

- Research questions requiring distinction of excitatory from inhibitory neurons, or unit-level tuning curves (direction tuning, frequency tuning). The count rate adds them linearly; if the two classes respond with opposite signs, they cancel to invisibility.
- Need for high temporal resolution of low-firing-rate units (e.g. precise spike-timing codes, spike-timing-dependent analysis). Event counting is temporally equivalent to coarse-grained filtering.
- Situations where the recording noise floor is unstable and no credible $\hat\sigma$ can be given. The threshold then loses meaning; see "Applicability limits and failure conditions."
- Decoding that must attribute contributions of different electrode sites to different cell populations. Counting retains only site-level totals; multichannel combinations recover some spatial information, but recover "which sites are strong" rather than "which cells are strong."

## Basic principles

### Superposition model and "count rate is the sum of weighted firing rates"

Suppose a site records $M$ detectable firers, the $m$-th firing at Poisson or near-Poisson point-process times $\{t_m^i\}$ with rate $\lambda_m$, extracellular waveform $g_m(\cdot)$, peak amplitude $a_m$, and noise $n(t)$. After band-pass:

$x(t)=\sum_{m=1}^{M}\sum_i a_m\,g_m(t-t_m^i)+n(t).$

An "upward-edge crossing" requires the composite waveform peak near that moment to exceed $\theta$. Given one firing of firer $m$, the probability it is counted as an event is approximately

$P_m(\theta)=\Pr\big[\text{the composite peak this firing helps form}\ \ge \theta\ \text{and falls in a valid event window}\big].$

Thus the expected event count satisfies

$\mathbb{E}[N]=T\sum_{m=1}^{M}\lambda_m P_m(\theta),\qquad r=\frac{\mathbb{E}[N]}{T}=\sum_m \lambda_m P_m(\theta).$

This expression is the source of all advantages and all defects of threshold-crossing counting:

- When $P_m(\theta)\approx 1$ for all significant firers (amplitudes far above threshold, and rates not so high as to cause overlap), $r$ is approximately the sum of firing rates at the site $\sum_m\lambda_m$, i.e. the **total multi-unit activity (MUA) rate**. This is the strict meaning of "threshold counting approximately reflects firing rate": it reflects **total activity volume**, not the activity of any single neuron.
- $P_m(\theta)$ is a **function of amplitude**. Therefore amplitude drift (interface degradation, tissue displacement) and firing-rate change (genuine neural modulation) are changes in the **same direction** in $r$ and cannot be distinguished from $r$ alone. This is the cost emphasized repeatedly on this page.
- $P_m(\theta)$ is also affected by **noise**. Noise raises baseline jitter, pushing firings originally below threshold "with help" over it, increasing $P_m$; meanwhile pure-noise pulses are also counted. So $r$ is monotonically increasing in noise variance, fully consistent with the intuition "above threshold means event."
- $P_m$ values are **coupled**: when two firers fire simultaneously the composite peak exceeds either alone (if in phase) or may cancel (if antiphase or opposite polarity). Thus $r$ responds differently to "simultaneous firing" and "staggered firing," constituting an implicit coincidence detection that must be acknowledged in interpretation.

### Threshold amplitude: why MAD rather than standard deviation

The noise scale is commonly estimated with the median absolute deviation (MAD):

$\hat\sigma_{\mathrm{MAD}}=\frac{\mathrm{median}\big\{|x_i-\mathrm{median}(x)|\big\}}{0.6745},\qquad \theta=k\,\hat\sigma_{\mathrm{MAD}}.$

The division by $0.6745$ is because for a standard normal distribution MAD converges to $0.6745\sigma$, so the conversion makes $\hat\sigma_{\mathrm{MAD}}$ comparable to $\sigma$ under Gaussian assumptions. The reason to use MAD rather than sample standard deviation is **robustness**: in extracellular recordings spikes are themselves heavy-tailed components; with standard deviation, larger spikes make the estimated "noise" larger and push the threshold higher by the signal itself, creating self-suppression; MAD depends only on the distribution near the median and is unchanged by a few large samples. Defining detection thresholds with MAD or its variants is common practice in spike-band detection (Quian Quiroga et al., 2004, _Neural Comput._; Ulleberg et al., 2021, _Front. Neuroinform._).

The value of $k$ is unsystematically scattered in the literature: small $k$ (about $3$–$4$ times noise scale) gives high recall but many false events, large $k$ ($5$–$8$) gives fewer false events but drops low-amplitude units and makes $r$ closer to "counting only large units," a hidden form of sorting. Raw broadband recordings and band-passed recordings have different effective noise distributions, so the same $k$ means different things in the two—this is the fundamental reason why citing others' values must also cite their filtering conditions. This page gives no "universal $k$"; specific values must always be read under the original literature's filtering and sampling conditions (see "Implementation pipeline and key parameters").

### Hysteresis, refractory period, and event deduplication

A simple "upward-edge comparison" produces repeated triggering on real signals: a noise jitter superimposed on a spike's falling limb may cross the threshold repeatedly; a wide waveform or plateau (e.g. EMG burst, post-stimulus ringing) can contribute many events. Two standard suppression mechanisms:

**Hysteresis (dual threshold / Schmitt trigger).** Let $\theta_{\mathrm{on}}>\theta_{\mathrm{off}}$. An event is registered and a "triggered" flag set only when $x$ crosses $\theta_{\mathrm{on}}$ from below; re-arming requires falling below $\theta_{\mathrm{off}}$. The effect is that "one supra-threshold excursion" is counted as one event rather than counting every up/down edge within the excursion.

**Refractory period / dead zone $\Delta t_{\mathrm{ref}}$.** After registering an event, subsequent crossings within $\Delta t_{\mathrm{ref}}$ are ignored. $\Delta t_{\mathrm{ref}}$ has two completely different uses; mixing them causes systematic bias and they must be distinguished:

- **Waveform-width deduplication**: $\Delta t_{\mathrm{ref}}$ on the order of the filtered peak width (milliseconds), to eliminate jitter within one firing. This is purely engineering.
- **Physiological refractory truncation**: if $\Delta t_{\mathrm{ref}}\approx 2\ \mathrm{ms}$ is intentionally used as a minimum interspike interval, the operation is equivalent to "erasing all true pulse pairs with ISI shorter than $\Delta t_{\mathrm{ref}}$." This **hard-imposes an upper bound $1/\Delta t_{\mathrm{ref}}$ on $r$**, saturating counts in high-rate intervals and making the distribution of $r$ no longer approximately Poisson.

The second point is often overlooked but is one of the most dangerous hidden assumptions when a "count rate" is used directly as a "firing rate." It should be noted that "$\Delta t_{\mathrm{ref}}$ setting causing high-rate saturation" is directly derivable mechanistically, but this round found no primary study quantitatively giving that saturation curve for human BCI data, so it is marked here as a **mechanistic inference**.

### Time quantization and interpolation

In digital implementations crossing times are quantized to the sample grid. With sampling interval $\Delta_s=1/f_s$, if one directly takes "the index of the first sample satisfying $x\ge\theta$," the timing error can reach $\pm\Delta_s/2$. Negligible for $f_s=30\ \mathrm{kS/s}$; for the common ECoG $f_s=1\ \mathrm{kS/s}$ or downsampled data, $0.5\ \mathrm{ms}$ quantization jitter introduces event-clustering error in short-window counts. An improvement is linear interpolation between the two crossing samples, or three-point parabolic fitting to locate the peak time. If downstream needs only count rate and not spike timing, quantization error is generally acceptable after averaging—this is a **mechanistic inference**, and this page gives no error magnitude.

### Analytic relations with RMS and zero-crossing rate

**RMS / band power.** $\mathrm{RMS}(t)=\sqrt{\tfrac1W\int_{t-W}^{t}x^2(\tau)\,\mathrm d\tau}$. It is a **smooth, amplitude-square-law** intensity measure; threshold counting is a **discrete-pulse, amplitude-gated** intensity measure. The two are interchangeable in the sense of "monotonically reflecting activity intensity," but response curves differ: RMS responds linearly to small signals (weak activity is measurable), threshold counting is identically 0 when weak activity is below the gate (dead zone) and saturates when strong activity exceeds "every sample above threshold" (bounded by $1/\Delta t_{\mathrm{ref}}$). Therefore threshold counting has a narrow dynamic range but strong noise-floor resistance; band power has a wide dynamic range but the noise floor adds directly into power. The choice depends on the task's amplitude distribution and noise level, not on "which is more accurate." Estimation methods for band power itself are covered in [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/M-052 Spectral Estimation and Time-Frequency Representations (FFT-Welch, STFT, Wavelets, Band Power)|M-052 Spectral Estimation and Time-Frequency Representations (FFT-Welch, STFT, Wavelets, Band Power)]].

**Zero-crossing rate ZC.** ZC counts sign changes within a window and is independent of amplitude gating. For a zero-mean stationary Gaussian process, Rice's formula gives the expected crossing rate $\nu_0=\frac{1}{2\pi}\sqrt{m_2/m_0}$, where $m_0,m_2$ are the zeroth and second spectral moments; ZC thus depends on the signal's **spectral centroid**, not total amplitude, and is invariant to linear gain. This complements threshold counting: ZC is gain-insensitive and therefore "looks robust" to amplitude drift, but is consequently insensitive to amplitude changes and cannot use amplitude information; threshold counting is the opposite. In sEMG, ZC and RMS are both classic time-domain features, and ZC behavior is **non-monotonic**—as contraction level rises, MUP amplitudes grow and detection probability increases so ZC first rises; but as amplitude continues rising, motor-unit action potentials overlap and undergo amplitude cancellation, composite waveforms slow, and ZC falls, forming an inverted-U relationship (or U-shaped in the error sense); ZC also correlates with the number of recruited motor units. Therefore in sEMG ZC and force are not a single-valued mapping and must be jointly used with RMS (De Luca, 1997, _J. Appl. Biomech._; Hermens et al., 2000, _J. Electromyogr. Kinesiol._). It should be clear that the above non-monotonicity of ZC results from the **joint action of amplitude, recruitment rate, and cancellation**, and cannot be attributed to any one alone.

**Why the three often give highly correlated results in extracellular spike-band.** If firing rates are moderate, waveforms similar, and the noise floor stable, one firing simultaneously raises $x^2$, produces one threshold crossing, and causes two zero crossings; the three metrics respond to the same event set, so correlation is naturally high. This explains the empirical observation that "threshold counting and band power perform similarly on many tasks"; but the three have **non-overlapping failure modes**, so using all three exposes problems better than choosing any one (mechanistic inference).

## Implementation pipeline and key parameters

Below is a reproducible implementation order. Each step notes "what must be reported," because the results of threshold-crossing counting are almost entirely determined by these parameters.

**Step 1: determine the observation and frequency band.** First clarify what you are counting: extracellular spikes, spike-band leakage into high-γ on ECoG, or the MUP train of sEMG. Band choice determines waveform width, noise magnitude, and threshold meaning.

| Application | Typical band-pass range | Physical meaning of event | Notes |
| --- | --- | --- | --- |
| Intracortical microwire/dense microelectrode spike-band | about $300$–$6000\ \mathrm{Hz}$, wider in some systems | superposition of detectable firings in the field of view | too-low lower bound brings in LFP slow components, raising false crossings |
| Direct detection from high-rate-sampled raw recording | unfiltered or wideband (e.g. $0.1$–$10\ \mathrm{kHz}$) | negative or absolute-value peak | noise scale not comparable to band-passed, $k$ cannot be copied directly |
| ECoG / cortical-surface high-γ events | about $70$–$150\ \mathrm{Hz}$ (or $76$–$150\ \mathrm{Hz}$) | mixture of spike-band energy and γ oscillation | the contribution ratio of high-γ to spikes is not fixed in human ECoG (Canolty & Knight, 2010, _Trends Cogn. Sci._) |
| sEMG time-domain features | about $20$–$450\ \mathrm{Hz}$ (band-pass, standard-dependent) | MUP train | must be separated from skin potential and mains interference ([[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)\|G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)]]) |
| Peripheral nerve bundle/cuff recording | depends on conduction velocity and electrode geometry, often hundreds of Hz to several kHz | compound action potentials and single-fiber events in the bundle | very small amplitudes, artifact-sensitive (Navarro et al., 2005, _J. Peripher. Nerv. Syst._) |

Other in-band components (δ/θ/α/μ/β/γ oscillations, mains, stimulation artifacts) must be handled upstream, see [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Preprocessing and Artifact Handling/M-037 Filtering, Referencing and Baseline Processing (Anti-Aliasing, Bandpass Notch, Re-Referencing, Surface Laplacian, Detrending)|M-037 Filtering, Referencing and Baseline Processing (Anti-Aliasing, Bandpass Notch, Re-Referencing, Surface Laplacian, Detrending)]], [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-038 Physiological and Electromagnetic Interference Signals (Respiration, Cardiovascular, Mains, Stimulation Artifacts)|G-038 Physiological and Electromagnetic Interference Signals (Respiration, Cardiovascular, Mains, Stimulation Artifacts)]], [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Rhythms and Frequency Bands/G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)|G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)]].

**Step 2: estimate the noise scale $\hat\sigma$.** Use a MAD-type robust estimate and specify the estimation window: whole record, resting segment, or sliding window. **Must report**: the data segment used for estimation (whether task activity included), window length, and whether estimated after downsampling. Mixing task-period activity into noise estimation raises the threshold and suppresses events—a common silent error. Safer practice is to estimate only from an explicit baseline segment, or from adjacent-sample differences (a high-pass residual insensitive to spikes).

**Step 3: set $\theta=k\hat\sigma$ and hysteresis.** Record $k$, the ratio of $\theta_{\mathrm{on}}$ to $\theta_{\mathrm{off}}$ (e.g. $\theta_{\mathrm{off}}=0.75\,\theta_{\mathrm{on}}$), and detection polarity (negative, positive, absolute value). Absolute-value detection is equivalent to halving the threshold in loosening the event definition and is not comparable to single-polarity detection.

**Step 4: set the refractory/deduplication window $\Delta t_{\mathrm{ref}}$ and state its nature.** Report the value and rationale (waveform-width deduplication or physiological refractory). If hysteresis and refractory are used together, report which triggers first—most implementations are a series of "hysteresis arm + refractory mask."

**Step 5: obtain the event-time sequence $\{t_i\}$.** Report the time-quantization method (sample alignment / linear interpolation / parabolic fitting) and effective temporal resolution.

**Step 6: count, bin, and smooth.** Count window $W$, sliding step $s$ ($s$ is the feature update rate, directly determining closed-loop bandwidth), kernel shape (rectangular window equals convolving the event sequence with a rectangular kernel). Report whether $W$ and $s$ cross trial boundaries and whether the online window has latency (latency = window length − arrived samples, an important component of end-to-end delay). General discussion of binning and rate construction is in [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/Neural Firing Rate and Temporal Binning|Neural Firing Rate and Temporal Binning]].

**Step 7: cross-channel and cross-session normalization.** Site amplitude differences can reach orders of magnitude; absolute thresholds are not comparable across channels. Two approaches: per-channel own $\theta$ (keeps event-count meaning consistent across channels but absorbs inter-channel gain differences), or global $\theta$ (preserves amplitude comparison but systematically ignores noisier channels). Cross-session recalibration must report: whether $\hat\sigma$ is re-estimated each time, and whether channels used for decoding are reselected.

### Nature of parameter values

The numbers in the table and steps above are, for the most part, choices of specific studies or systems under their own filtering/sampling/electrode conditions and do not constitute universal defaults. This page deliberately avoids statements like "recommended $k$" or "recommended $W$" because parameters of threshold-crossing counting are strongly coupled: $f_s$ determines time quantization, band-pass determines peak width and noise, peak width determines $\Delta t_{\mathrm{ref}}$, $\Delta t_{\mathrm{ref}}$ determines the upper bound of $r$, and that upper bound in turn constrains usable $W$. Isolated recommendations of any single parameter can mislead. The minimal reproducible reporting set is: `fs, band-pass (order/type), detection polarity, noise-estimation method and data segment, k, θ_on/θ_off, Δt_ref, time-quantization method, W, s, kernel shape, normalization method, cross-session recalibration protocol`.

### Adaptive threshold with noise

The goal of an adaptive threshold is to keep the "false-event rate" constant over time. Common approaches and cautions:

- **Sliding MAD**: re-estimate $\hat\sigma$ from a recent window every few seconds. Risk is task activity entering the estimation window, forming a negative feedback of "more activity → higher threshold → smaller count" that directly flattens genuine firing-rate modulation. Avoid with high-pass residuals or quantile estimates, or by taking only "the quietest segment within this window."
- **Quantile threshold**: without assuming a noise distribution, take a high quantile of the sample distribution directly. Equivalent to defining the threshold by a fixed false-event rate, with clear physical meaning, but event-count meaning changes with the shape of the signal distribution.
- **Constant-false-alarm-rate calibration**: on task-free/resting segments, tune $k$ so the resting event rate falls below a ceiling, then fix $k$ for the whole record. This anchors the "event definition" to a statistical property rather than physical amplitude, giving better cross-session stability, but assumes the noise-distribution shape is unchanged.
- **Multiple thresholds in parallel**: output three count sets at $\theta\in\{3,4,6\}\hat\sigma$ as three-channel features, letting the decoder weight them. Advantage: no need to decide $k$ in advance; disadvantage: feature dimension multiplies and the three counts are highly collinear, making cross-session weights unstable.

The relative merits of these schemes are currently supported mainly by local implementation experience, with no primary study systematically comparing $k$—false-event rate—decoding performance on a unified dataset; this round found no such controlled study, constituting an explicit information gap.

## Performance evaluation and quality control

The "goodness" of threshold-crossing counting cannot be judged only by decoding performance; feature quality and downstream performance must be evaluated separately.

### Feature-level metrics

- **Consistency with sorted firing rate.** On the same dataset first perform high-quality offline sorting, sum each unit's firing rate as a reference, and compare its time-series correlation (Pearson/Spearman) and transfer function (regression slope, saturation point) with $r$. This is the only evaluation that directly tests "to what extent $r\approx\sum_m\lambda_m P_m$ holds." It must be emphasized that sorting itself is not ground truth; when the two disagree, counting cannot be simply judged wrong (see the validation discussion in [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Preprocessing and Artifact Handling/Spike Detection and Spike Sorting|Spike Detection and Spike Sorting]]).
- **False-event rate.** Count events on control segments with no anchored neural activity (e.g. recordings containing only stimulation artifacts, only noise, or silent segments with artificially injected noise). If not constructible, fall back to estimating "the fraction of candidate events erased within the refractory period" as a sensitivity indicator.
- **Event timing precision.** Compare timing-deviation distributions with offline high-precision detection results.
- **Cross-session reproducibility.** Consistency of $r$ amplitude and temporal shape across sessions under the same behavioral conditions; a direct test of whether the recalibration protocol is adequate.

### Behavioral/physiological association metrics

- **Correlation with behavioral quantities.** In motor tasks with force magnitude, speed, displacement amplitude, grip force, etc.; in sEMG with muscle force or joint angular velocity. This is the most classic validation of threshold crossing, but correlation does not imply monotonicity: the non-monotonic behavior of RMS and ZC at high contraction levels applies to threshold counting as well (De Luca, 1997, _J. Appl. Biomech._).
- **Information content / tuning width.** Treat $r$ as a one-dimensional feature and evaluate its discriminability for the target variable; when comparing with the discriminability of a sorted unit set, training data volume and regularization must be fixed, otherwise one is comparing "sample count" rather than "feature type."
- **Online control metrics.** completion/accuracy rate, transfer rate per second (bit/min or ITR), time-to-target, and trajectory error in continuous control. Online metrics are affected by the whole chain and cannot be attributed to the counting feature alone ([[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction|M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction]]).

### Quality-control protocol essentials

1. **Noise-floor monitoring.** Periodically record $\hat\sigma$ of resting segments and its distribution shape; rising $\hat\sigma$ raises $r$ without neural change. The noise floor is directly related to [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode Impedance|Electrode Impedance]] and [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode-Electrolyte Interface|Electrode-Electrolyte Interface]]; this page does not repeat their measurement methods, only stresses that "impedance rising" and "count rising" can co-occur as a mutually causal-looking illusion. See [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Signal and Statistical Foundations/Signal-to-Noise Ratio (SNR)|Signal-to-Noise Ratio (SNR)]], [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode Impedance|Electrode Impedance]], [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode-Electrolyte Interface|Electrode-Electrolyte Interface]].
2. **Artifact marking and event rejection.** High-amplitude transients from stimulation artifacts, ECG/pulse, respiration, and movement artifacts are indiscriminately counted into $r$. Artifact-marker channels ([[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)|G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)]]) must be aligned with event timestamps, subtracting events within artifact windows or discarding whole segments. This is especially critical in FES closed loops ([[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Output Mapping and Assistive Execution/Functional Electrical Stimulation (FES) Command Mapping|Functional Electrical Stimulation (FES) Command Mapping]]).
3. **Saturation check.** Report whether event counts hit the $1/\Delta t_{\mathrm{ref}}$ ceiling; near the ceiling the feature is compressively distorted and downstream regression underestimates strong activity.
4. **Dual-track parallelism.** Compute both "threshold count" and "band power/RMS" during deployment; their diverging amplification is an early sign of recording-quality degradation.
5. **Recalibration discipline.** Specify trigger conditions (noise floor change beyond a threshold, resting event rate exceeding a limit, or fixed period) and data-volume requirements for recalibration; after recalibration always re-run a known benchmark task to prevent the hidden drift of "noise changed but counts look unchanged."
6. **Statistical validation.** Event counts are discrete, nonnegative, often over/under-dispersed count data. Comparing inter-session $r$ with a Gaussian t-test easily yields false positives; model as count data or apply a variance-stabilizing transform first. Statistical design for binning and comparison is in [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)|M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)]].

## Relationship to brain–computer interfaces

### Intracortical interfaces: retreating from "cells" to "sites"

One key design choice in early invasive motor interfaces was not to maintain unit identity but to use spike-band events directly as control input. In classic demonstrations with high-level tetraplegic subjects, movement-related electrical activity in precentral gyrus drove cursors and functional electrical stimulation systems in this form (Hochberg et al., 2006, _Nature_). The engineering implication is concrete: subjects need not relearn daily "which cell does what," and the decoder only adapts to a scale change; system time-to-online shrinks from "sorting + unit re-matching" to "re-estimating noise scale."

But two things must be strictly distinguished: (a) **in early demonstrations, count features were feasible and sufficient under the conditions of the time**; (b) **the absolute performance ceiling of count features is lower than a well-sorted unit set.** Their evidence bases differ, with (b) supported mainly by contemporary studies after high channel counts and improved signal quality (Michelson et al., 2023, _eLife_; Takei et al., 2021, _eNeuro_), and by decoding studies directly comparing signal types (Serruya et al., 2022, _eLife_). Confusing these turns "long-term robustness" into an untested default assumption.

### ECoG and intracranial high-γ

The intensity of ECoG high-γ activity is positively correlated with the number of locally firing neurons, the basis for high-γ as a motor-interface feature (Canolty & Knight, 2010, _Trends Cogn. Sci._). When spike-band components are not separated from the γ band, "high-γ power" and "high-γ threshold-crossing count" are largely two measurement paths of the same event set, so both give similar motor tuning on many tasks ([[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Signal and Statistical Foundations/Phase and Amplitude|Phase and Amplitude]]). In engineering, ECoG channel amplitude differences are huge and absolute thresholds nearly unusable; real systems mostly use per-channel relative thresholds or band power instead; when amplitude scale itself carries information (e.g. electrode-contact state changes), separation of power and count becomes a diagnostic tool.

### Peripheral nerve interfaces and FES

Bundle activity recorded by cuff, sieve, and penetrating peripheral electrodes has far smaller amplitude than central extracellular recordings, with SNR and artifacts the dominant issues ([[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-038 Physiological and Electromagnetic Interference Signals (Respiration, Cardiovascular, Mains, Stimulation Artifacts)|G-038 Physiological and Electromagnetic Interference Signals (Respiration, Cardiovascular, Mains, Stimulation Artifacts)]]). Thresholding here serves an **event-readout** function: extracting from compound neural activity an event rate related to muscle recruitment or afferent intensity, then mapping it to stimulation parameters ([[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Output Mapping and Assistive Execution/Functional Electrical Stimulation (FES) Command Mapping|Functional Electrical Stimulation (FES) Command Mapping]]). Long-term interface degradation and changed conduction properties in peripheral recordings also directly alter amplitude distribution, so "counting does not depend on waveform shape" is both an advantage and a risk in peripheral scenarios: shape-based discrimination cannot separate afferent from efferent fibers, or neural events from EMG crosstalk (Navarro et al., 2005, _J. Peripher. Nerv. Syst._).

### sEMG and prosthetic hand control

In the family of surface-EMG time-domain features (mean after rectification, RMS, ZC, waveform length, slope-sign sequence), ZC and threshold-type features have long held basic positions, and their relations to muscle force, fatigue, and electrode location have been extensively characterized (De Luca, 1997, _J. Appl. Biomech._; Hermens et al., 2000, _J. Electromyogr. Kinesiol._). Clinically usable myoelectric prostheses have long used "rectification + threshold/time-domain features + simple decision" as the minimal viable system, with low latency, short calibration, and stable operation on resource-constrained embedded hardware; the cost is that electrode displacement, subcutaneous impedance changes, and sweat all alter amplitude scale and thus directly change threshold-feature readings—a recurrent source of failure in clinical prosthesis use (Farina et al., 2014, _J. Rehabil. Res. Dev._). sEMG acquisition standardization (electrode position, reference, filtering, gain) is given by norms such as SENIAM, but these specify **acquisition conditions**, not feature parameters; the two must not be mixed.

### Thresholding of motor-imagery rhythms

The standard feature of sensorimotor rhythm (μ/β desynchronization) is band power, not threshold crossing. Treating "envelope exceeds threshold" as an event (for feedback, timing localization, or simplified decisions) is conceptually feasible, but the threshold is then an **amplitude/power** threshold rather than a spike-band voltage threshold, and noise scale should come from the envelope distribution rather than the raw waveform; equating it with this page's method is inaccurate ([[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Rhythms and Frequency Bands/G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)|G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)]]). This is a common confusion point the page deliberately flags.

### Distinguishing lab demonstration from practical usability

Going from demonstration to usability additionally requires: noise floor automatically re-estimable without intervention; artifacts (especially those co-sourced with stimulation) reliably removable; cross-session normalization without data leakage; an explicit system-latency budget; and actionable failure detection with a degradation path. These requirements are rarely evaluated systematically together with the "threshold count" feature in the literature, forming the page's second explicit gap.

## Representative studies and reproduction information

The table below records only what each literature actually reports; cross-study results are not merged or extrapolated into a unified conclusion. The "feature comparison" column is filled only where the original actually performed a side-by-side comparison.

| Study | Subjects and task | Recording conditions | Feature comparison content | Reported results | Time span |
| --- | --- | --- | --- | --- | --- |
| Lewicki, 1994, _Neural Comput._ | methods review (no own experiment) | multichannel extracellular | systematic comparison of detection (incl. threshold) and sorting | gives statistical detection and classification frameworks, identifies error sources of detection and sorting | not applicable |
| Quian Quiroga et al., 2004, _Neural Comput._ | simulated and real extracellular data | wideband/band-pass | threshold set by noise-scale multiple + wavelet features for automatic sorting | shows threshold in noise-scale units, fully automatic processing | not applicable |
| Ulleberg et al., 2021, _Front. Neuroinform._ | public and custom extracellular data | extracellular spike-band | automatic threshold-detection performance | reports detection sensitivity/false-positive metrics and cross-dataset performance | not applicable |
| Pollock et al., 2021, _Neuron_ | anesthetized/low-SNR population recordings | multichannel extracellular | sorting vs multi-unit activity (MUA) | at low SNR MUA retains main single-cell features; sorting unreliable under these conditions | not applicable |
| Hochberg et al., 2006, _Nature_ | high-level tetraplegic subjects, cursor and FES control | M1 microelectrode array | population spike-band events as control input | achieved 2D cursor control and FES arm movement; recordings could last a relatively long time | on the order of about 1 year (per original) |
| Jarosiewicz et al., 2012, _J. Neurosci._ | nonhuman primate M1 long-term recordings | dense microelectrodes | time relation of unit recordability and session performance | detectable unit count and performance declined over recording; maintaining sorting required extra handling | months to years (per original) |
| Takei et al., 2021, _eNeuro_ | human M1 long-term recordings | microelectrode array | long-term unit stability | single cells repeatedly identifiable and discriminable over long periods | years (per original) |
| Michelson et al., 2023, _eLife_ | human M1 long-term BMI | microelectrode array | control performance of sorted units vs population features | stably sorted single cells supported high-performance control over long periods | years (per original) |
| Serruya et al., 2022, _eLife_ | human M1, high-speed point-and-click task | microelectrode array | event/unit vs filtered field-potential decoding performance | gives quantitative performance differences of signal types on the same task | multiple sessions (per original) |
| De Luca, 1997, _J. Appl. Biomech._ | surface-EMG methods review | sEMG | interpretation of time-domain features (RMS, ZC, etc.) | explains relations and limits of time-domain features with amplitude, recruitment, cancellation | not applicable |
| Hermens et al., 2000, _J. Electromyogr. Kinesiol._ | sEMG standardization norms | sEMG | acquisition and processing conditions | gives recommendations for electrode placement, filtering, normalization, prerequisites for feature comparability | not applicable |
| Farina et al., 2014, _J. Rehabil. Res. Dev._ | myoelectric prosthesis pattern-recognition review | sEMG | clinical usability comparison of feature sets | summarizes sources of lab–clinical gap for time/frequency/decomposition features | not applicable |
| Navarro et al., 2005, _J. Peripher. Nerv. Syst._ | peripheral nerve interface review | cuff/penetrating electrodes | recording quality and selectivity of interface types | notes amplitude, noise, and selectivity limits of peripheral recordings | not applicable |
| Canolty & Knight, 2010, _Trends Cogn. Sci._ | human ECoG high-γ review | ECoG | high-γ relation to local firing/cognitive function | argues high-γ intensity links to local population activation | not applicable |

**Reproduction essentials.** To reproduce the "threshold count" baseline on your own data, the minimal configuration is: fixed band-pass → estimate MAD on resting segment → $\theta=k\hat\sigma$ → hysteresis + deduplication → count window → compare correlation with summed sorted firing rates. Missing any step makes results incomparable with others. All comparative conclusions must write "whether the same data split and same decoder were used" into the protocol, otherwise what is compared is the feature-extraction pipeline rather than the feature itself ([[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)|M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)]], [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction|M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction]]).

## Applicability limits and failure conditions

### Noise elevation directly raises counts

$r$ is monotonically increasing in noise variance—a definitional property, not an engineering defect. Any factor raising the noise floor—electrode impedance rise, interface degradation, mechanical noise, mains coupling, nearby muscle activity—raises counts without neural change. The division of labor with [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode Impedance|Electrode Impedance]] and [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode-Electrolyte Interface|Electrode-Electrolyte Interface]] is: those nodes **measure and diagnose interface state** (impedance spectrum, polarization, charge injection), this page **explains how interface state nonlinearly contaminates an amplitude-gated feature**. Their intersection: if you can only observe a long-term implant through count rate, then "count dropping" may be either genuinely reduced activity or amplitude decaying below threshold, indistinguishable; conversely "count rising" may be stronger activity or larger noise. This is why a count-only long-term system must introduce a second independent channel (e.g. low-frequency power, artifact-marker channel, or behavioral baseline task) to break the degeneracy. Background: [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Intracortical Extracellular Electrical Recording|Intracortical Extracellular Electrical Recording]], [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Electrocorticography Recording Technology (ECoG)|Electrocorticography Recording Technology (ECoG)]].

### Stimulation artifact contamination

In closed-loop FES/cortical-stimulation systems, stimulation artifacts overlap heavily with spike-band in frequency and are far larger than neural events in time. Any amplitude-based threshold under these conditions counts the artifact itself as an event and its ringing as a train. If artifact shape is stable, sorting can reject by shape; threshold counting **lacks this ability** and must rely on external artifact markers and temporal masking. This is the primary failure mode of threshold counting in integrated stimulation–recording systems.

### Saturation, waveform overlap, and refractory truncation

When firing rates rise so composite waveforms overlap, three biases act simultaneously: a single firing no longer independently produces a peak (composite peaks can exceed linear superposition or fall below it via phase cancellation); the refractory/deduplication window erases pulses with too-short ISI; the event rate is hard-limited below $1/\Delta t_{\mathrm{ref}}$. The result is that the relation of $r$ to $\sum_m\lambda_m$ compresses or even turns back at the high-rate end. This mechanism is key to understanding "why counts stop being monotonic in high-activity tasks" (mechanistic inference).

### "Insensitive to amplitude drift" is actually false

A widespread claim is that threshold counting, because it ignores shape, is unaffected by amplitude drift. Strictly the opposite is true: **threshold counting is highly sensitive to amplitude drift**, with sensitivity targeted at "detection probability $P_m(\theta)$" rather than "waveform shape." The correct statement is: sorting is sensitive to amplitude drift because **template matching fails and unit identity is lost**, while threshold counting is sensitive because **events are directly erased** and the loss cannot be attributed to a specific unit. These are failures of different nature, the latter more insidious because there is no observable alarm like "unit lost." This is the most important clarification on this page.

### Unit conflation and opposite-sign cancellation

Excitatory and inhibitory neurons, or neurons with opposite tuning directions, at the same site contribute to $r$ additively in the same direction. If the target variable makes the two classes respond with opposite signs, the net change in count rate can approach zero, whereas their SNR would be resolvable at the unit level. This failure cannot be fixed by lowering the threshold (which introduces more noise events) and can only be mitigated by increased spatial sampling and multichannel combination.

### Counting assumptions and statistical misuse

$r$ is often treated as a continuous Gaussian variable in regression and hypothesis testing, but it is a bounded, discrete, saturating count. In low-count windows variance is strongly tied to mean, and cross-condition comparison is distorted by heteroscedasticity. Moreover, the event-count process deviates from Poisson due to refractory and waveform overlap, so using a Poisson model for confidence intervals underestimates uncertainty.

### Controversy: does avoiding sorting equal greater robustness?

Two positions coexist in the literature; this page presents both without adjudication.

**Pro-counting (count route more robust) arguments:** interface degradation makes the detectable unit set continuously change, and any identity-dependent interface pays a re-matching and relearning cost; count features depend on only one scale parameter, shortening calibration and recovery; under low SNR or heavily overlapping waveforms, the uncertainty of sorting output itself propagates to the decoder, whereas treating spike-band as a whole observation avoids this propagation (Pollock et al., 2021, _Neuron_; Hochberg et al., 2006, _Nature_; Jarosiewicz et al., 2012, _J. Neurosci._).

**Skeptics (stable sorting is equally feasible, sorting is not intractable) arguments:** in long-term human M1 recordings, single-cell responses can be repeatedly identified and discriminated over years, and sorting results are not inherently unstable; further, BMIs using stably sorted units as input can maintain high-performance control over long periods (Takei et al., 2021, _eNeuro_; Michelson et al., 2023, _eLife_). It should also be noted that comparative studies "field-potential/population features outperform units" themselves suggest that what determines the performance ceiling may be the combination of signal type and decoding algorithm, not the binary choice of "sort vs not sort" (Serruya et al., 2022, _eLife_).

**Comment (not a conclusion):** the disagreement largely arises from condition differences—electrode type and channel count, task-duration requirements, whether daily calibration is allowed, and whether the evaluation concerns "peak performance" or "maintainability without intervention." Studies fixing these variables in one comparison framework are still insufficient; therefore this page records "whether avoiding sorting is more robust" as an **open, condition-dependent question**, not a universal answer.

### Known gaps

1. Lack of parameter-sensitivity studies systematically scanning $k$, band-pass range, $\Delta t_{\mathrm{ref}}$, and $W$ on a unified dataset while reporting both false-event rate and decoding performance.
2. Lack of public studies doing a three-way side-by-side comparison of "threshold-crossing counting," "spike-band band power," and "ECoG high-γ power" under identical electrodes, tasks, and decoders.
3. Lack of studies quantitatively mapping "count-rate decline with interface degradation" to "measurable interface metrics (impedance, stimulation threshold)"; currently only qualitative statements are possible.
4. No verifiable source was found for definitions and acceptance conditions of threshold-crossing-type features in Chinese standards or industry norms; recorded as a gap.

## Related nodes

- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Preprocessing and Artifact Handling/Spike Detection and Spike Sorting|Spike Detection and Spike Sorting]]: the contrast route to this page; sorting algorithms and validation are not developed here.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Preprocessing and Artifact Handling/M-037 Filtering, Referencing and Baseline Processing (Anti-Aliasing, Bandpass Notch, Re-Referencing, Surface Laplacian, Detrending)|M-037 Filtering, Referencing and Baseline Processing (Anti-Aliasing, Bandpass Notch, Re-Referencing, Surface Laplacian, Detrending)]]: determines spike-band and high-γ bands, determines validity of noise-scale estimation.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/Neural Firing Rate and Temporal Binning|Neural Firing Rate and Temporal Binning]]: general methodology for turning event sequences into rate sequences.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Traditional Decoding and Continuous Estimation/Point-Process Neural Decoding|Point-Process Neural Decoding]]: decoding route modeling spike/event sets directly.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Intracortical Extracellular Electrical Recording|Intracortical Extracellular Electrical Recording]], [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Electrocorticography Recording Technology (ECoG)|Electrocorticography Recording Technology (ECoG)]]: the two main data sources.
- [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Rhythms and Frequency Bands/G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)|G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)]], [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Signal and Statistical Foundations/Phase and Amplitude|Phase and Amplitude]]: oscillatory features parallel to or confused with threshold counting.
- [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-038 Physiological and Electromagnetic Interference Signals (Respiration, Cardiovascular, Mains, Stimulation Artifacts)|G-038 Physiological and Electromagnetic Interference Signals (Respiration, Cardiovascular, Mains, Stimulation Artifacts)]], [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Auxiliary Physiological and Interference Signals/G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)|G-034 Auxiliary Physiological Signals (EOG, EMG, ECG, Inertial Motion)]]: main sources of false events and means of marking.
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Measurement Physics and Materials/Electrode Impedance|Electrode Impedance]], [[TBF-BCI/EN/01_Concepts and Principles/Measurement Physics and Materials/Electrode-Electrolyte Interface|Electrode-Electrolyte Interface]]: how interface state affects counting via amplitude (division of labor in body text).
- [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Signal and Statistical Foundations/Signal-to-Noise Ratio (SNR)|Signal-to-Noise Ratio (SNR)]]: the relation of threshold to noise scale is its concrete instantiation.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/M-052 Spectral Estimation and Time-Frequency Representations (FFT-Welch, STFT, Wavelets, Band Power)|M-052 Spectral Estimation and Time-Frequency Representations (FFT-Welch, STFT, Wavelets, Band Power)]]: the family of intensity features interchangeable with counting.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Output Mapping and Assistive Execution/Functional Electrical Stimulation (FES) Command Mapping|Functional Electrical Stimulation (FES) Command Mapping]]: one major downstream use of count features, and a source of artifact contamination.
- [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)|M-137 Dataset Splitting and Statistical Validation (Cross-Validation, Cross-Subject, Data Leakage, Permutation Testing)]], [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Experiments, Benchmarks and Clinical Evaluation/M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction|M-142 Offline Evaluation, Online Closed-Loop Evaluation and Reproduction]]: methodological prerequisites for comparative conclusions.
- Built: [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Recording Scales of Neural Electrical Activity/Multi-Unit Activity (MUA)|Multi-Unit Activity (MUA)]]; pending (plain-text placeholders, nodes not yet established): amplitude cancellation, high-γ power–spike coupling, Schmitt trigger and hysteresis deduplication, count-data regression models.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
