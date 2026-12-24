---
publish: true
aliases:
  - SUA
  - Single-unit activity
  - single-unit activity
  - single-unit discharge
title: Single-Unit Activity (SUA)
description: Describes the extracellular formation, sorting and quality metrics, event representations, and evidence boundaries of single-unit discharges in invasive brain–computer interfaces.
created: 2026-12-18T18:02:18.727Z
---

# Single-Unit Activity (SUA)

> **One-sentence definition:** Single-unit activity (SUA) is a sequence of action-potential events attributed to one separable neural unit, often obtained from extracellular microelectrode spike waveforms through detection, sorting, and quality assessment; unit identity is an attribution based on recording evidence, not a single-neuron identity that can be confirmed merely from an electrode or one threshold crossing. (Buzsáki et al., 2012, Nat Rev Neurosci; Hill et al., 2011, J Neurosci)

## Quick Understanding

When a neuron generates an action potential, transmembrane and surrounding-tissue currents cause transient changes in extracellular potential. Microelectrodes near the neuron can record these changes, but one electrode may simultaneously pick up waveforms from multiple neurons. Under given recording conditions, the same neuron usually has a relatively stable waveform and multichannel spatial distribution, on which researchers base the identification of discharges belonging to the same unit and represent activity as timestamps, interspike intervals, and firing rates. The reliability of single-unit separation must be tested with dedicated metrics. (Rey et al., 2015, Brain Res Bull; Hill et al., 2011, J Neurosci)

This node mainly discusses extracellular SUA in BCI. Intracellular and cell-attached methods can provide more direct single-cell attribution evidence, but their recording modalities differ from conventional chronic extracellular arrays, and their amplitude and performance parameters should not be mixed.

## Signal Sources and Formation Mechanisms

### Action Potentials and Extracellular Spikes

An action potential (AP) is a rapid, regenerative change in neuronal membrane potential accompanied by transmembrane ionic currents and capacitive membrane currents. An extracellular spike is the potential change at the electrode location formed by relevant currents. Its waveform is determined by the spatial configuration of current sources, cell morphology, axonal and dendritic activity, tissue conductivity, and electrode position; its polarity, width, and peak-to-peak amplitude are not a direct copy of intracellular action-potential shape. (Buzsáki et al., 2012, Nat Rev Neurosci; Hill et al., 2011, J Neurosci)

Under the quasi-static point-current-source approximation in a homogeneous, infinite, isotropic conductor, the extracellular potential contribution of a single current source at distance $r$ can be written as:

$$
\phi(r,t)=\frac{I(t)}{4\pi\sigma r}
$$

$I$ is current (A), $\sigma$ is conductivity (S/m), $r$ is distance (m), and $\phi$ is potential (V), relative to a distant reference. Real neurons have multiple current sources and sinks; actual extracellular potential requires consideration of their superposition, tissue boundaries, and the recording reference, and this single-source equation cannot be used to uniquely derive neuronal distance or action-potential amplitude from spike amplitude. (Buzsáki et al., 2012, Nat Rev Neurosci)

### Unit Separation and Signal Attribution

An appropriately band-limited signal on channel $k$ can be approximated as:

$$
v_k(t)=\sum_{j=1}^{J}\sum_i w_{kj}(t-t_{ji})+\eta_k(t)
$$

$J$ is the number of units in the model; $t_{ji}$ is the time (s) of the $i$th discharge of unit $j$; $w_{kj}$ is the spike waveform template (V) of that unit on channel $k$; $\eta_k$ is noise, unmodeled units, and other residual components (V). The model assumes that templates are relatively stable over the analyzed interval and that overlapping discharges add approximately linearly. Drift, discharge-history-dependent waveform changes, and low signal-to-noise ratio can violate these approximations.

Spike sorting attempts to estimate event times and unit attribution from the mixed voltage signal. Multiple channels can record the same unit simultaneously, and one channel can also record multiple units. Independent waveform clusters should be used as SUA only when they have sufficient separation quality and physiological consistency. (Hill et al., 2011, J Neurosci; Rey et al., 2015, Brain Res Bull; Magland et al., 2020, eLife)

### Distinctions from Adjacent Electrophysiological Representations

| Data object | Definition and boundaries |
| --- | --- |
| Intracellular action potential | Rapid change in the potential difference across the cell membrane; not an equal-amplitude counterpart of an extracellular spike. |
| Raw extracellular voltage | Potential difference between the electrode and reference, containing contributions from multiple current sources. |
| Threshold crossing | Candidate events meeting a detection threshold; may arise from one or more cells or from noise. |
| SUA | A spike sequence attributed to one putative unit after separation and quality evaluation. |
| Multi-unit activity (MUA) | Pooled activity of multiple insufficiently separated neurons; may refer to event counts or an aggregated representation of high-frequency signals, and the definition must be specified. |
| Local field potential (LFP) | Usually low-frequency-processed extracellular voltage containing contributions from multiple transmembrane currents; the division from the spike frequency band is not an absolute physiological boundary. |

(Buzsáki et al., 2012, Nat Rev Neurosci; Rey et al., 2015, Brain Res Bull; Chestek et al., 2011, J Neural Eng)

## Signal Characteristics and Representation

### Amplitude, Duration, and Sampling

Extracellular spike voltage amplitude is usually expressed in μV, and whether it denotes peak, trough, or peak-to-peak amplitude, as well as filtering and reference conditions, should be specified. Unit-activity timestamps are instead expressed in s or ms; the two belong to waveform and event levels, respectively, and must not be confused.

In chronic multi-electrode recordings from awake behaving macaques, Nicolelis et al. reported 421 single-neuron recordings 3–4 weeks after implantation, with a mean peak-to-peak amplitude of $115\pm3$ μV and a signal-to-noise ratio better than 5:1. The error notation of the original abstract is retained here without additionally determining whether it is a standard deviation or standard error. This value belongs to a specific animal, array, and screening condition and is not a general SUA amplitude or acceptance threshold. (Nicolelis et al., 2003, PNAS)

Spike waveforms typically vary on a millisecond scale. Sampling must provide enough analog bandwidth and digital sampling rate to preserve waveform information; timestamp precision is also affected by detection methods, clocks, and noise. A sampling rate of 20–30 kHz, common in extracellular high-frequency recording, is a device and method condition, not the neuron's firing frequency. (Rey et al., 2015, Brain Res Bull; Harris et al., 2016, Nat Neurosci)

### Point Processes, Firing Rate, and Intervals

For an isolated unit, the event times $\{t_i\}$ can be represented as a point process:

$$
s(t)=\sum_i\delta(t-t_i)
$$

$\delta$ is the Dirac δ function; in this representation, $s(t)$ has units of $\mathrm{s}^{-1}$. For a time window $[t,t+\Delta)$, the spike count and mean firing rate are, respectively,

$$
N(t,\Delta)=\int_t^{t+\Delta}s(u)\,du,\qquad
\hat r(t,\Delta)=\frac{N(t,\Delta)}{\Delta}
$$

$N$ is a dimensionless nonnegative integer, $\Delta$ is in s, and $\hat r$ is expressed in spikes/s or Hz. Spike counts can serve directly as BCI features, and firing-rate estimates can also be obtained by smoothing with a normalized kernel. Window length or kernel width determines temporal resolution and estimation variance; the smoothed result is not additional neural events recorded.

The interspike interval (ISI) between adjacent events is

$$
ISI_i=t_{i+1}-t_i
$$

ISI distributions, autocorrelograms, conditional firing rates, and event-aligned peri-event time histograms (PETHs) can describe rhythms, bursting, and task modulation. A peak in a PETH averaged over trials does not mean the same discharge occurs on every trial. Short ISIs can be used to check unit contamination, but thresholds must be set according to cell type, acquisition method, and the detection dead time. (Hill et al., 2011, J Neurosci; Carmena et al., 2003, PLoS Biol)

### Spatial Sources and Recording Scale

Spike detection range depends on electrode position, tissue, current sources, noise, and waveform-identification methods; there is no fixed recording radius applicable to all probes. Multi-contact arrays help separate units using spatial waveforms, but the numbers of channels, detected spikes, and qualified units are not in one-to-one correspondence.

Estimating the location of a recorded unit depends on probe geometry and models of extracellular waveform propagation. A unit label does not automatically provide cell type, precise soma coordinates, or cross-day identity. (Buzsáki et al., 2012, Nat Rev Neurosci; Rey et al., 2015, Brain Res Bull)

## Observation Conditions and Confounders

### Recording and Quality Assessment

Extracellular SUA is often obtained with microwires, tetrodes, silicon probes, or intracortical arrays. Electrode structure, recording reference, sampling rate, filtering, gain, spike-detection and sorting methods, recording duration, and inclusion criteria should be specified.

Unit quality should be evaluated comprehensively rather than relying on a single fixed signal-to-noise ratio or refractory-period threshold:

| Evaluation metric | Main use and limitations |
| --- | --- |
| Waveform consistency and peak-to-peak amplitude | Checks spike morphology and amplitude drift; consistent waveforms do not necessarily come from the same neuron. |
| Signal-to-noise ratio | Describes waveform scale relative to noise; different definitions (peak/RMS, etc.) cannot be compared directly. |
| Cluster separation and overlap | Evaluates the risk of other units' events being misassigned and this unit's events being missed. |
| ISI refractory-period violations | Short-interval events can indicate contamination; low firing rates and detection dead time may make the violation fraction artificially low. |
| Amplitude distribution near the detection threshold | Indicates risk of missing low-amplitude spikes; the number truly undetected still requires model or paired-reference estimation. |
| Waveforms and event rates across periods | Checks recording drift, cluster changes, and physiological-state changes; a stable rate alone cannot prove identity stability. |

(Hill et al., 2011, J Neurosci; Rey et al., 2015, Brain Res Bull)

Hill et al.'s refractory-contamination estimate explicitly introduces assumptions such as independence of true and contaminating events. For example, letting $r$ be the number of violations, $N$ the total number of events, $T$ the recording duration, $\tau_R$ the assumed refractory period, and $\tau_C$ the detection blanking period, their model gives the expected number of violations as

$$
r \approx \frac{2(\tau_R-\tau_C)N^2(1-f)f}{T}
$$

$f$ is the fraction of contaminating events, and time quantities must all be expressed in seconds; the expression requires $\tau_R>\tau_C$. This equation is a contamination estimate under specific assumptions and should not interpret an observed violation proportion directly as the true false-positive rate. Correlated source firing, detection dead time, and the choice of refractory period all affect the estimate. (Hill et al., 2011, J Neurosci)

### Main Interferences and Distortions

| Source | Possible consequence |
| --- | --- |
| Background neural activity and electronic noise | Weak spikes may be missed or noise mistaken for spikes. |
| Micromotion of electrodes, tissue reaction, and long-term interface changes | Waveform amplitude and spatial distribution change, units are lost, or events are misassociated. |
| Simultaneous or closely spaced discharges | Waveforms superimpose, causing sorting errors or missed dual events. |
| Similar waveforms from different units | Incorrect merging; waveforms of the same unit may also change with state and be incorrectly split. |
| Electrical stimulation, movement, or external electrical interference | Large artifacts, saturation, and missing data during recovery. |
| Filtering and detection strategies | Alter waveforms and event counts; improper online filtering may introduce delay or edge distortion. |

(Hill et al., 2011, J Neurosci; Rey et al., 2015, Brain Res Bull; Chestek et al., 2011, J Neural Eng)

Paired intracellular or cell-attached recordings can provide a reference for a unit's true discharges. Benchmark projects such as SpikeForest test sorting algorithms with real paired recordings and simulated data, but performance on one benchmark does not guarantee the same reliability in other brain regions, probes, and chronic-drift conditions. (Harris et al., 2000, J Neurophysiol; Magland et al., 2020, eLife)

## Relationship to Brain–Computer Interfaces

### Population Discharges as Control Input

SUA can serve as input for invasive brain–computer interfaces: spike counts or firing rates of multiple units in a fixed time window are used to build a population feature vector $\mathbf r(t)$, and direction of movement, speed, grip force, or other predefined variables are estimated from calibration data. The model output is an estimate of behavior or control intention, not physical velocity or force values inherently carried by spike waveforms. (Carmena et al., 2003, PLoS Biol)

In a primate closed-loop robotic-arm task, Carmena et al. used a 100 ms firing-rate window and information from the preceding 10 windows to predict movement parameters, illustrating that SUA's millisecond-scale event recording capability and a decoder's time window and output latency are different metrics. The study also compared the decoding contributions of single units and multi-units: under its recording and linear-model conditions, single-unit features showed better partial prediction performance, while increasing the number of multi-units could compensate for some of the difference; SUA cannot therefore be presumed necessary for arbitrary BCI. (Carmena et al., 2003, PLoS Biol)

Hochberg et al. reported in 2006 that an individual with tetraplegia used intracortical neural population recordings to control external devices, including opening and closing a prosthetic hand and preliminary robotic-arm operation. This is a human proof of concept for invasive neural-population control, not evidence that a single neuron independently controls all movements. (Hochberg et al., 2006, Nature)

### Engineering Tradeoffs Between SUA and Unsorted Input

Strict sorting helps study coding by specific neural units and population dynamics, but real-time BCI also cares about control stability, latency, automation, and recalibration burden. Threshold-crossing counts avoid assigning unit identity to every event and may reduce sorting maintenance, but they are not SUA. Long-term macaque recordings by Chestek et al. showed that decoding with threshold-crossing events can maintain performance under multi-year recording conditions. This result supports the practicality of unsorted input; it does not prove that the identity of the same single neurons remains unchanged over years, nor that unsorted input always outperforms SUA in all tasks. (Chestek et al., 2011, J Neural Eng)

Cross-day validation should separately evaluate recorded signals, unit identity, feature distributions, and control-task performance. Even stable decoding performance cannot confirm a stable unit composition; conversely, changes in some units do not necessarily cause complete control failure.

## Key Studies and Evidence

| Study | Subjects and conditions | Main results and limitations |
| --- | --- | --- |
| (Harris et al., 2000, J Neurophysiol) | Intracellular recordings from the same neurons and tetrode extracellular recordings | Directly compares spike sorting with reference discharges and quantifies misassignment risk; does not represent sorting error for all modern probes. |
| (Nicolelis et al., 2003, PNAS) | Chronic multi-electrode recording in awake macaques, 3–4 weeks after implantation | Reports 421 single neurons and a mean peak-to-peak amplitude of 115±3 μV; recording scale depends on the specific array and screening. |
| (Carmena et al., 2003, PLoS Biol) | Primate frontal–parietal neural population activity, closed-loop reaching and grasping with a robotic arm | Demonstrates that population discharges can control multiple movement parameters and compares SUA/MUA. Not a human clinical study. |
| (Hochberg et al., 2006, Nature) | Intracortical recording in an individual with tetraplegia, external-device control | Human neural-population control proof of concept; does not establish long-term benefit for independent living. |
| (Chestek et al., 2011, J Neural Eng) | Long-term recordings with silicon arrays in macaque motor cortex | Threshold-crossing input can support long-term decoding; not evidence of stable strict SUA identity. |
| (Magland et al., 2020, eLife) | Automated-sorting benchmark across probes, brain regions, and real/simulated reference data | Supports reproducible algorithm comparisons; cannot eliminate all in vivo unit-attribution uncertainty. |

## Applicability Limits and Interpretive Boundaries

- **Unit identity:** A sorted cluster is a putative neural unit, not an unconditionally confirmed biological single neuron. A single electrode, channel number, or threshold-event count is not a count of units.
- **Physiological meaning:** SUA reflects detectable discharges, not direct recording of subthreshold membrane potential or all synaptic inputs. Spike polarity or width alone cannot determine excitatory/inhibitory cell identity.
- **Sampling bias:** Undetected spikes may result from low amplitude, masking, or sorting errors; recorded units do not represent all local neurons.
- **[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Correlation and Causation|Correlation and causation]]:** Modulation of a behavioral variable by a unit, or its contribution to decoding, does not prove that the unit is a necessary cause of the behavior.
- **Stability and application:** Cross-day unit identity, long-term signal quality, and closed-loop performance should be verified separately. Animal or human proof of concept is not the same as long-term clinical effectiveness.

(Buzsáki et al., 2012, Nat Rev Neurosci; Hill et al., 2011, J Neurosci; Magland et al., 2020, eLife; Carmena et al., 2003, PLoS Biol; Chestek et al., 2011, J Neural Eng)

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki, Anastassiou, Koch (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | Review | Extracellular currents, potentials, and spike origins; relevant excerpts from open-access main text, point-source equation is a simplified model. |
| Hill et al., 2011, J Neurosci | Hill, Mehta, Kleinfeld (2011). Quality metrics to accompany spike sorting of extracellular signals. | J Neurosci | https://pmc.ncbi.nlm.nih.gov/articles/PMC3123734/ | Methods research | Waveform checks, refractory period, and contamination estimation, Quality metrics section; open-access main text. |
| Rey et al., 2015, Brain Res Bull | Rey, Pedreira, Quian Quiroga (2015). Past, present and future of spike sorting techniques. | Brain Res Bull | https://pmc.ncbi.nlm.nih.gov/articles/PMC4674014/ | Review | Unit sorting, recording, and error sources; relevant excerpts from open-access main text. |
| Harris et al., 2016, Nat Neurosci | Harris et al. (2016). Improving data quality in neuronal population recordings. | Nat Neurosci | https://pmc.ncbi.nlm.nih.gov/articles/PMC5244825/ | Review | 20–30 kHz sampling, millisecond spikes, and sorting; relevant main-text excerpts. |
| Harris et al., 2000, J Neurophysiol | Harris et al. (2000). Accuracy of tetrode spike separation as determined by simultaneous intracellular and extracellular measurements. | J Neurophysiol 84:401–414 | https://doi.org/10.1152/jn.2000.84.1.401 | Original research | Paired recordings from the same cells and sorting error; abstract and relevant main-text excerpts. |
| Nicolelis et al., 2003, PNAS | Nicolelis et al. (2003). Chronic, multisite, multielectrode recordings in macaque monkeys. | PNAS 100:11041–11046 | https://doi.org/10.1073/pnas.1934665100 | Original research | Recorded-unit count 3–4 weeks after implantation and peak-to-peak amplitude; abstract and relevant excerpts from open-access main text. |
| Magland et al., 2020, eLife | Magland et al. (2020). SpikeForest, reproducible web-facing ground-truth validation of automated neural spike sorters. | eLife 9:e55167 | https://doi.org/10.7554/eLife.55167 | Benchmark study | Paired and simulated references and algorithm evaluation; relevant excerpts from published main text. |
| Carmena et al., 2003, PLoS Biol | Carmena et al. (2003). Learning to control a brain–machine interface for reaching and grasping by primates. | PLoS Biol 1:e42 | https://doi.org/10.1371/journal.pbio.0000042 | Original research | SUA/MUA and 100 ms count window in Fig. 2 and Materials and Methods; open-access main text. |
| Hochberg et al., 2006, Nature | Hochberg et al. (2006). Neuronal ensemble control of prosthetic devices by a human with tetraplegia. | Nature 442:164–171 | https://doi.org/10.1038/nature04970 | Original research | Human external-device control; abstract, without adding unretrieved unit-level parameters. |
| Chestek et al., 2011, J Neural Eng | Chestek et al. (2011). Long-term stability of neural prosthetic control signals from silicon cortical arrays in rhesus macaque motor cortex. | J Neural Eng 8:045005 | https://doi.org/10.1088/1741-2560/8/4/045005 | Original research | Long-term recording, threshold-crossing input, and decoding; abstract and relevant main-text excerpts. |
