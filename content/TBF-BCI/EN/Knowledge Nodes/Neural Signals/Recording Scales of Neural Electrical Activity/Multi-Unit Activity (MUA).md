---
publish: true
aliases:
  - MUA
  - Multi-unit activity
  - Multiunit activity
  - multi-unit activity
title: Multi-Unit Activity (MUA)
description: Distinguishes multi-unit spike counts from continuous high-frequency voltage representations and explains neural-population sources, quantification conventions, movement decoding, and long-term stability boundaries.
created: 2026-12-18T18:02:40.448Z
---

# Multi-Unit Activity (MUA)

> **One-sentence definition:** Multi-unit activity (MUA) is an aggregate representation of extracellular electrical activity related to discharges of multiple neurons observed by a microelectrode, often expressed as unsorted spike events or as rectified or root-mean-square high-frequency voltage; operational definitions of MUA differ somewhat across studies. (Stark & Abeles, 2007, J Neurosci; Perel et al., 2015, J Neurophysiol)

## Quick Understanding

One intracortical microelectrode can simultaneously record voltage changes produced by multiple neurons. If the goal is to estimate local neural-population activity rather than identify each neuron, spikes reaching a detection threshold can be counted, or the amplitude envelope of high-frequency voltage can be computed directly. Both representations may carry information related to movement, sensory stimuli, and so on, but their numerical units, noise sensitivity, and physiological meaning differ. MUA does not provide an independent discharge time series for each neuron, nor is it an unbiased average of firing rates of all local neurons. (Stark & Abeles, 2007, J Neurosci; Perel et al., 2015, J Neurophysiol)

## Signal Sources and Formation Mechanisms

### Extracellular Spikes and Population Mixing

Neuronal action potentials are accompanied by transmembrane currents, and currents from multiple cells jointly form extracellular potentials in conductive tissue. After appropriate frequency-band processing, the potential difference between the microelectrode and reference can emphasize rapid spike-related voltage. Electrode sensitivity to each cell varies with distance, morphology, orientation, conductive medium, and contact geometry. The observed population is therefore not uniformly sampled from an anatomical region; sources of larger amplitude or closer proximity may carry greater weight. (Buzsáki et al., 2012, Nat Rev Neurosci)

For channel $k$ after high-frequency filtering, under conditions of stable short-duration waveforms and approximately linear superposition, the signal can be represented as:

$$
x_k(t)=\sum_j\sum_i w_{kj}(t-t_{ji})+\eta_k(t)
$$

$t_{ji}$ is the time (s) of the $i$th discharge of neuron $j$, $w_{kj}$ is its spike waveform (V) on that channel, and $\eta_k$ represents other current contributions and noise. MUA operations usually do not seek the identity of each $j$. High-frequency components may still contain non-spike electrical activity, artifacts, and instrumental noise; frequency selection cannot prove that the signal consists only of action potentials. (Buzsáki et al., 2012, Nat Rev Neurosci; Perel et al., 2015, J Neurophysiol)

### Different Operational Definitions

| Representation | Actual quantity computed | Units and limitations |
| --- | --- | --- |
| Multi-unit spikes (MSP)/threshold crossings (TC) | Candidate events registered when high-frequency filtered signals cross a specified threshold, without assigning unit identity to each event | Event counts, events/s; includes missed events, overlaps, and false detections, and is not the exact total number of action potentials |
| RMS-type MUA | Square-root of the mean squared high-frequency voltage | Voltage units such as μV; depends on spike amplitude and waveform, discharge activity, and noise |
| Rectified MUA (rMUA) | Absolute value of high-frequency voltage, smoothed over a specified time window | Voltage units such as μV; different from RMS and event counts |
| High-frequency power representation | Mean square or power-spectrum integral of band-limited voltage | μV²; related to the square of RMS, depending on the estimator and normalization |

(Stark & Abeles, 2007, J Neurosci; Mineault et al., 2013, Front Comput Neurosci; Perel et al., 2015, J Neurophysiol)

This MUA node broadly includes the above related population representations, but each study is named according to its original definition. A study using RMS must not be described as using “unsorted discharge counts,” and ECoG high-frequency broadband power must not automatically be regarded as intracortical MUA.

## Signal Characteristics and Representation

### Event Counts and Rates

For negative-threshold detection, let $\theta_k<0$ be the channel voltage threshold; events $t_m$ are registered when the specified crossing direction, detection blanking period, and other conditions are met. Define the event count in the half-open time window $[t,t+T)$ as

$$
N_k(t,T)=\sum_m\mathbf{1}_{[t,t+T)}(t_m),\qquad
r_k(t,T)=\frac{N_k(t,T)}{T}
$$

$T$ is window length (s), $N_k$ is a dimensionless integer, and $r_k$ has units of events/s. If $\theta_k=-a\hat\sigma_k$, then $\hat\sigma_k$ is the noise scale (μV) under a specified estimation method and $a$ is a dimensionless threshold multiplier. RMS and robust noise estimates are not the same scale, so the basis of the threshold must be stated. Lowering the threshold may include low-amplitude sources and noise; raising it may miss true spikes. The detection blanking period may also merge closely spaced events or cause missed detections. (Perel et al., 2015, J Neurophysiol; Chestek et al., 2011, J Neural Eng)

### Continuous High-Frequency Amplitude

For $N$ band-pass-filtered samples $x_k[n]$ in a window, a simplified RMS definition is

$$
A_k(t)=\sqrt{\frac{1}{N}\sum_{n=1}^{N}x_k[n]^2}
$$

$A_k$ has the same units as $x_k$; its square is the mean squared voltage under the same computational conditions. The rectified mean is $N^{-1}\sum_n|x_k[n]|$. If high-frequency waveforms from different sources are approximately uncorrelated in a statistical sense, the mean square can be approximately decomposed into the sum of each source's power and noise power; correlated or overlapping waveforms introduce cross terms. Even under the uncorrelated approximation, power is weighted by each source's waveform energy and cannot be directly converted to spikes/s.

In Stark and Abeles's experiment, 300–6000 Hz voltage was clipped, squared, low-pass filtered at 100 Hz, downsampled to 500 Hz, and then square-rooted to obtain continuous MUA. Mineault et al. used a 750–3500 Hz band-pass followed by full-wave rectification for some analyses. These parameters illustrate that high-frequency selection and envelope definitions for MUA depend on study design rather than a unified physiological band boundary. (Stark & Abeles, 2007, J Neurosci; Mineault et al., 2013, Front Comput Neurosci)

### Temporal and Spatial Characteristics

Raw spike-related voltage changes occur on a millisecond scale; an illustrative example in Fig. 1 of Stark and Abeles gives a relatively large spike of about 1 ms and about 100 μV. The update rate of continuous MUA depends on filtering and smoothing windows, whereas the temporal resolution of event-based MUA depends on detection, binning, and analysis. The high-frequency carrier cannot be equated with population firing rate or real-time command-update rate. (Stark & Abeles, 2007, J Neurosci)

MUA generally depends more on detectable high-frequency sources near the electrode than low-frequency field potentials do, but there is no recording radius universal across probes, thresholds, and brain regions. Adjacent channels may contain contributions from the same neurons; the total number of cross-channel events without deduplication is not the number of independent cells' total discharges. (Buzsáki et al., 2012, Nat Rev Neurosci; Perel et al., 2015, J Neurophysiol)

## Observation Conditions and Confounders

The electrode location and contacts, reference scheme, analog and digital bandwidth, sampling rate, gain, threshold estimation, event blanking period, clipping, smoothing, and feature-update convention should be recorded. Computing RMS directly from high-frequency voltage requires adequate anti-aliasing conditions; forming the envelope at the device front end and then outputting at a low rate is not equivalent to first sampling raw spikes at low speed. (Stark & Abeles, 2007, J Neurosci)

| Factor | Effect on event-based/continuous MUA |
| --- | --- |
| Electrode drift and interface changes | Spike amplitude or source weight changes; count changes at a fixed threshold may not represent true discharge changes |
| Electronic noise and background activity | Increase false-detection rates and high-frequency power baseline, masking weak sources |
| Simultaneous discharges | Multiple events may merge into one threshold-crossing event; continuous power may also be affected by waveform cross terms |
| Power-line frequency and harmonics, movement, electrical stimulation | May produce false spikes, elevated power, amplifier saturation, or missing data |
| Adaptive thresholds and normalization | May improve usability under amplitude drift but alter the cross-session feature definition |
| Time windows and clipping | Affect estimation variance, latency, and extreme-amplitude contributions; differences between offline and online implementations must not be ignored |

(Buzsáki et al., 2012, Nat Rev Neurosci; Stark & Abeles, 2007, J Neurosci; Chestek et al., 2011, J Neural Eng; Perel et al., 2015, J Neurophysiol)

## Relationship to Brain–Computer Interfaces

### Decoding Input

In motor brain–computer interfaces, MUA from multiple intracortical channels can form a population feature vector for estimating discrete grip categories, movement direction, or continuous movement variables. Compared with single-unit sorting, directly using threshold-crossing counts or high-frequency envelopes can reduce unit-identity maintenance requirements, but still requires channel quality control, calibration, and cross-period performance evaluation. (Stark & Abeles, 2007, J Neurosci; Chestek et al., 2011, J Neural Eng)

In monkey grasping and continuous-trajectory tasks, Stark and Abeles compared several intracortical signals; their RMS-type MUA showed better movement-prediction performance than the spike and LFP features compared in that experiment. This is prediction evidence under the same experimental conditions and should not be extrapolated to conclude that MUA is optimal in every task, dataset, or online system.

Perel et al. further found that TC was not equivalent to SUA in their motor-cortex data, and single-channel TC had movement-encoding features more similar to 100–300 Hz LFP; spatial aggregation and movement-variable representation differed among signals. Their results indicate that unsorted population signals may provide useful information, while TC also cannot replace cell-specific encoding analysis. (Perel et al., 2015, J Neurophysiol)

### Long-Term Closed Loop and Stability

Chestek et al. studied chronically implanted arrays in macaques and found that using threshold-crossing events could sustain decoding performance over multi-year scales; action-potential amplitude nevertheless declined over different long-term recording periods in three animals. Flint et al. used a fixed decoder in a monkey real-time cursor task to compare LFP with MSP; both inputs supported stable or improved control across months. (Chestek et al., 2011, J Neural Eng; Flint et al., 2013, J Neural Eng)

Long-term decoding stability, channel waveform stability, cell identity stability, and clinical functional benefit must be evaluated separately. Unsorted input reduces identity-tracking requirements, but does not mean recalibration is unnecessary, nor does it demonstrate the long-term safety of implants.

## Key Studies and Evidence

| Study | Subjects, conditions, and measurement | Results and boundaries |
| --- | --- | --- |
| (Stark & Abeles, 2007, J Neurosci) | Motor-cortex microelectrodes in monkeys, grasping or trajectory tasks; 300–6000 Hz RMS representation | Multichannel MUA can predict movement parameters; original prediction comparison, not human clinical validation. |
| (Mineault et al., 2013, Front Comput Neurosci) | Primate V4, visual stimuli; some analyses used 750–3500 Hz rectified MUA | MUA and LFP local and wide-field components have different relationships; spatial scales cannot be extrapolated to all brain regions. |
| (Chestek et al., 2011, J Neural Eng) | Three macaques, four intracortical arrays, varying post-implant periods | Threshold-crossing decoding can maintain long-term performance even as spike amplitude declines; not long-term tracking of unit identity. |
| (Flint et al., 2013, J Neural Eng) | Monkey online cursor control; fixed decoder using MSP or LFP separately | Control performance remained stable or improved over months; animal closed loop, not evidence of patient functional recovery. |
| (Perel et al., 2015, J Neurophysiol) | Within-experiment comparison of motor-cortex SUA, TC, LFP, and reaching kinematics | TC is not an equivalent proxy for SUA; different frequency bands and inputs have different encoding properties. |

## Applicability Limits and Interpretive Boundaries

- **Definition dependence:** Unsorted events, rectified amplitude, RMS, and high-frequency power must not be mixed in units or compared numerically without qualification.
- **Sampling and mixing:** MUA cannot provide each cell's discharges or directly estimate the number of neurons within a fixed tissue volume.
- **Amplitude and physiological quantity:** Enhanced MUA may be associated with increased discharge activity, but may also arise from waveform changes, altered source composition, noise, or changed processing conditions.
- **Causality:** Movement-related prediction and closed-loop control do not prove that the recorded population is necessary for the behavior.
- **Long-term application:** Animal data spanning months or years cannot directly establish long-term reliability of all human BCIs; this node does not derive universal implant-lifetime or clinical-efficacy conclusions from them.

(Buzsáki et al., 2012, Nat Rev Neurosci; Perel et al., 2015, J Neurophysiol; Chestek et al., 2011, J Neural Eng; Flint et al., 2013, J Neural Eng)

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki, Anastassiou, Koch (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | Review | Journal-page abstract and main-text excerpts; multiple sources of extracellular currents, volume conduction, and different recording scales. |
| Stark & Abeles, 2007, J Neurosci | Stark & Abeles (2007). Predicting movement from multiunit activity. | J Neurosci 27:8387–8394 | https://doi.org/10.1523/JNEUROSCI.1321-07.2007 | Original research | PubMed abstract, Fig. 1–2 legends, and PMC methods excerpts; RMS-type MUA and animal movement prediction. |
| Mineault et al., 2013, Front Comput Neurosci | Mineault, Zanos, Pack (2013). Local field potentials reflect multiple spatial scales in V4. | Front Comput Neurosci 7:21 | https://doi.org/10.3389/fncom.2013.00021 | Original research | Abstract and journal methods excerpts; comparison of rectified MUA with multi-scale LFP. |
| Chestek et al., 2011, J Neural Eng | Chestek et al. (2011). Long-term stability of neural prosthetic control signals from silicon cortical arrays in rhesus macaque motor cortex. | J Neural Eng 8:045005 | https://pubmed.ncbi.nlm.nih.gov/21775782/ | Original research | PubMed abstract and PMC main-text excerpts; threshold-crossing events and long-term recording, not unit-identity tracking. |
| Perel et al., 2015, J Neurophysiol | Perel et al. (2015). Single-unit activity, threshold crossings, and local field potentials in motor cortex differentially encode reach kinematics. | J Neurophysiol 114 | https://doi.org/10.1152/jn.00293.2014 | Original research | Abstract and relevant journal main-text excerpts; differences in movement information among SUA, TC, and LFP. |
| Flint et al., 2013, J Neural Eng | Flint, Wright, Scheid, Slutzky (2013). Long term, stable brain machine interface performance using local field potentials and multiunit spikes. | J Neural Eng 10:056005 | https://doi.org/10.1088/1741-2560/10/5/056005 | Original research | Abstract and PMC main-text excerpts; monkey stationary decoder, online control, and multi-month stability. |
