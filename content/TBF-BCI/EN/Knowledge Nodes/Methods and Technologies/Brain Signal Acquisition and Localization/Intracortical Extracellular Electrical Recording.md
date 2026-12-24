---
publish: true
type: method
title: Intracortical Extracellular Electrical Recording
description: Extracellular potentials recorded with microelectrodes penetrating cortical tissue yield action potential events, neuronal unit activity and local field potentials, used for studies of neural coding and for invasive brain-computer interfaces.
aliases:
- Intracortical extracellular recording
- Intracortical electrophysiology
- Intracortical microelectrode recording
- Intracortical microelectrode recording
review_status: needs_review
agent: GPT-6.2
---

# Intracortical Extracellular Electrical Recording

> **One-sentence introduction:** Intracortical extracellular electrical recording uses microelectrodes positioned within the brain parenchyma to measure extracellular potential differences and, through appropriate temporal, spatial and statistical processing, obtains action potential events, neuronal population activity and local field potentials, providing input for neurophysiological research and high-degree-of-freedom BCIs (Buzsáki et al., 2012, Nat Rev Neurosci; Jun et al., 2017, Nature).

## Quick Understanding

Intracortical microelectrodes sit close to neurons but usually do not enter the membrane of a single cell. They record the extracellular potential formed by the superposition of nearby and more distant neuronal currents. In high-speed recordings, brief waveforms may correspond to neuronal action potentials; lower-frequency components can form the local field potential (LFP). Both arise from the same extracellular electric field, and the division into frequency bands is an analytical device rather than an absolute physiological boundary.

Well-separated action potential waveforms can be used to estimate the firing events of individual neurons; alternatively, without unit sorting, threshold-crossing counts or broadband features per electrode can be used directly. The number of electrodes, the number of detected events, the number of sorted units and the actual number of independent neurons are different quantities (Hill et al., 2011, J Neurosci; Christie et al., 2015, J Neural Eng).

## Method Goals and Applicable Conditions

This node discusses extracellular microelectrode recording that penetrates the cortical parenchyma, covering the shared methodology of single electrodes, silicon probes, penetrating microelectrode arrays and high-density multi-site probes. Extracortical ECoG, macroelectrode SEEG, intracellular recording, patch clamp and optical recording are outside the main scope; the complete hardware implementation of specific vendor devices is not elaborated.

| Item | Content |
| --- | --- |
| Observed input | Extracellular potential, reference, contact geometry and position, amplifier bandwidth and time base |
| Direct recording | Broadband extracellular potential difference, in V or μV |
| Derived signals | Spike waveforms, threshold crossings, multi-unit activity (MUA), LFP, band power |
| Inferred results | Unit identity and firing times, population activity patterns, laminar current source density estimates, task-related representations |
| BCI output | Cursor velocity, target selection, limb/robotic device control, text, etc. |
| Experimental conditions | Animal or approved human research; tissue interface, implantation site, recording duration and ethical-safety constraints |

Acute neurophysiological experiments, long-term animal experiments and chronic human neuroprostheses differ in data stability and tissue response. Invasive implantation must be carried out within the corresponding professional and ethical regulatory framework; this node does not provide surgical protocols.

## Basic Principles

### 1. Extracellular Field and Transmembrane Currents

In an infinite, homogeneous, isotropic and quasi-static conductive medium, neuronal transmembrane currents are approximated as a number of point current sources/sinks:

$$
\phi(\mathbf r,t)=\frac{1}{4\pi\sigma}
\sum_k\frac{I_k(t)}{\|\mathbf r-\mathbf r_k\|}.
$$

$I_k$ is the signed current (A, defined as positive when injected into the extracellular medium); $\sigma$ is the conductivity of the medium (S/m); distance is expressed in m; $\phi$ is in V. A complete neuron model should consider the corresponding return currents, capacitance and ionic currents simultaneously; a single isolated current source without return current must not be taken as the whole neuron.

This formula shows that the spatial sensitivity of an electrode derives from the distance and geometry of the sources; for superposed multiple sources, waveforms may cancel or reinforce one another. Real tissue has boundaries and anisotropy, electrodes have finite area, and real propagation need not satisfy the ideal conditions above (Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci).

The actually acquired value is

$$
v_i(t)=\phi_i(t)-\phi_{\mathrm{ref}}(t)+\epsilon_i(t).
$$

It is not equal to the membrane voltage $V_m=V_{\mathrm{inside}}-V_{\mathrm{outside}}$. The amplitude, polarity and shape of an extracellular spike are affected by recording position, source morphology, propagation direction, filtering and referencing. Polarity or peak width alone cannot unconditionally determine cell type.

### 2. Broadband Potential, Spikes and LFP

| Representation | Operational definition | Main information and limitations |
| --- | --- | --- |
| Broadband signal | Potential time series retained by the analog front end and ADC | Contains multiple neural processes and non-neural interference simultaneously |
| Spike band | High-frequency band selected to detect fast action potential waveforms | High-frequency content of the band does not necessarily all come from independent neurons |
| Single-unit activity (SUA) | Set of events considered, after sorting, to come from a single neuron | Cell identity is a statistical inference and requires quality control |
| Multi-unit activity (MUA) | Combined activity of multiple neurons or a proxy feature thereof | May include different definitions such as threshold crossings and rectified envelopes |
| LFP | Lower-frequency extracellular field potential component, analyzed up to several hundred Hz in many studies | Sources are not limited to local synapses; far fields, return currents and spike components may also contribute |

The "local" in LFP is not a fixed radius. Einevoll et al. discuss its multiple sources and model dependence; low frequency cannot be equated directly with synaptic input, nor high frequency directly with neuronal output (Einevoll et al., 2013, Nat Rev Neurosci).

Sampling of high-frequency action potentials must be sufficient to retain millisecond-scale waveform morphology; LFP can be low-pass filtered and downsampled, but anti-aliasing conditions must be met first. Commonly used processing bands and sampling rates are device and algorithm settings; there is no universal boundary applicable to all cells and studies.

### 3. Electrode Sites and Multichannel Measurement

| Geometric scheme | Main purpose | Points to note |
| --- | --- | --- |
| Single microelectrode | Local recording at a specific depth | Difficult to separate overlapping waveforms with a single channel alone |
| Multifilar/tetrode | Use waveform differences across several adjacent sites to assist sorting | A unit may be recorded simultaneously by multiple sites |
| Penetrating cortical array | Population sampling at multiple local cortical positions | Channel spacing, implantation depth and functional coverage all affect results |
| Multi-site silicon probe | Dense sampling along depth, supporting laminar activity studies | The number of sites is not the number of simultaneously readable channels; spatial duplication and drift must be handled |

The Neuropixels probe reported by Jun et al. in 2017 has 960 selectable recording sites, 384 parallel recording channels, a 10 mm long shank with a 70 × 20 μm cross-section. This shows that multi-site multiplexing and integrated electronics can extend neurophysiological sampling in animals. The 960 sites must not be misdescribed as 960 simultaneously independent signals, nor should the specifications of this animal-research device be taken directly as safety evidence for long-term human BCIs (Jun et al., 2017, Nature).

Electrode impedance must be stated together with frequency. Smaller contact sites generally imply greater potential for local sampling but may also increase interface impedance; noise, parasitic capacitance and input impedance affect the actual bandwidth. Single-frequency impedance cannot fully describe the electrode transfer function; the tissue state and potential amplitude of the same electrode can change over time.

### 4. Spike Detection and Threshold Crossing

Taking the band-pass filtered, zero-centered waveform $x_i(t)$ as an example, a robust noise-scale estimate can be used:

$$
\hat\sigma_i=\frac{\operatorname{median}_t|x_i(t)-\operatorname{median}(x_i)|}{0.67449}.
$$

The denominator derives from the median absolute deviation of a normal distribution; it can serve as a noise standard deviation proxy only when the signal is approximately stationary and this statistic mainly reflects noise. To detect negative-going events, an example threshold is $T_i=-k\hat\sigma_i$. $k$ is a dimensionless configuration item, and its basis of selection, polarity, whether the threshold is adaptive and the refractory locking time should be recorded; no universal optimal multiple is prescribed.

Threshold-crossing detection should identify event edges and avoid repeatedly counting multiple samples of the same waveform. If $n_i$ events are detected on the same electrode within a window $\Delta t$:

$$
\hat r_i(t)=\frac{n_i(t,t+\Delta t)}{\Delta t}.
$$

The output unit is events/s (Hz). Without reliable sorting, this should be called an event rate or multi-unit threshold-crossing rate, not the true firing rate of a specific neuron. Overlap of multiple neurons, missed detections, noise events and amplitude drift all change this statistic.

### 5. Neuronal Unit Sorting (Spike Sorting)

The basic idea is to exploit the relative consistency of waveform shape, spatial footprint and temporal structure that the same neuron exhibits across several nearby sites, assigning detected events to candidate units. A common pipeline:

1. Appropriate filtering and removal of bad channels and shared artifacts.
2. Detection of candidate spikes and extraction of aligned short waveforms.
3. Extraction of spatiotemporal features (such as principal components), or construction of multichannel waveform templates.
4. Clustering or template matching, decomposition of overlapping events, handling of drift.
5. Checking unit quality, merging duplicate units or splitting mixed units, and retaining records of manual modifications.

Modern high-density sorting often combines event detection with template inference and need not strictly follow the serial steps above. SpikeInterface provides a unified interface for different readers, preprocessing, sorters and comparison tools, supporting benchmark evaluation and maintainable workflows (Buccino et al., 2020, eLife).

Unit identity may be wrong: one neuron may be split into several clusters, and several neurons may be merged into one cluster; the same event on adjacent electrodes may also be counted twice. Sorting yields estimated firing time series, not direct observation of neuronal identity.

### 6. LFP and Laminar Current Source Density (CSD)

The spectrum and phase of the LFP can describe population activity, but a single-point potential cannot uniquely localize transmembrane currents. For a homogeneous isotropic medium, one definition of current source density (CSD) is

$$
J_{\mathrm{CSD}}(\mathbf r,t)=-\sigma\nabla^2\phi(\mathbf r,t).
$$

The unit is A/m³; positive values indicate a net current source and negative values a sink. Under the conditions of a regular laminar probe and negligible lateral variation, a one-dimensional second-order finite difference can be used:

$$
J_{\mathrm{CSD},i}\approx
-\sigma\frac{\phi_{i+1}-2\phi_i+\phi_{i-1}}{d^2}.
$$

$d$ is the site spacing (m). This expression is an approximation under special geometric assumptions; edges, non-uniform spacing, changes in tissue conductivity and lateral currents all affect the estimate. CSD sources/sinks are not directly equivalent to excitation/inhibition; return currents and cell morphology must be interpreted together with biophysical models (Einevoll et al., 2013, Nat Rev Neurosci).

## Implementation Workflow and Key Parameters

### Acquisition and Raw Data

1. Specify the target brain region, spatial coverage, acute or chronic recording, and the task synchronization scheme.
2. Save microelectrode geometry, site/channel mapping, the actual reference and ground, device gain, range, analog filtering and sampling rate.
3. Check input saturation, baseline noise, bad channels and interface impedance; record the test frequency and hardware state.
4. Retain broadband raw data, or explicitly record the saved bandwidth, quantization format and conversions before and after processing; if the device saves only events, it must be stated that the raw waveforms may be unrecoverable.
5. Record behavior, stimulation, feedback and other independent time bases, and verify timestamps, dropped frames and synchronization error.

### Processing Branches

| Stage | Spike route | LFP route |
| --- | --- | --- |
| Reference | Choose a scheme that does not excessively attenuate local waveforms; exclude bad channels | Preserve low-frequency spatial information and assess far-field contamination |
| Filtering | Set high-pass and low-pass according to the target waveform; avoid ringing that creates false spikes | Low-pass then downsample appropriately; preserve the required slow changes |
| Features | Threshold crossings, sorted-unit event rates, spike-band power | Time-domain waveform, spectral power, phase, CSD |
| Time window | Event locking, counting windows and smoothing | Welch, multitaper, time-frequency windows, etc. |
| Online output | Causal detection, counting, normalization and decoding | Causal filtering, feature accumulation and decision-making |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] parameters | Threshold algorithm, sorter version, templates, drift correction, quality control | Filtering, frequency bands, baseline, spectral estimation and reference |

For SpikeInterface methods and quality assessment see (Buccino et al., 2020, eLife; SpikeInterface, Quality Metrics). Record the recording software and sorter versions, random seeds, manual revisions and reasons for unit exclusion. Do not assume that all raw broadband features can be recomputed simply because sorted events were saved.

### Time, Data Rate and Resources

The uncompressed single-stream data rate can be estimated as

$$
R=M f_s b,
$$

$M$ is the number of simultaneously sampled channels, $f_s$ is in Hz, $b$ is the number of bits per sample, and $R$ is in bit/s. For example, assuming 96 channels, 30 kHz and 16 bit, the raw sample payload is 46.08 Mbit/s (5.76 MB/s, about 20.74 GB/h, decimal). This excludes synchronization, framing, indexing and protocol overhead, and is not a specification of any particular device. Event transmission or local feature extraction can reduce bandwidth but sacrifices some information for post-hoc analysis; implanted systems must also consider power consumption, heat and reliability.

## Performance Evaluation and Quality Control

### 1. Unit Quality and Identification of Real Neurons

Unit sorting cannot be judged from cluster plots alone. Hill et al. proposed that unit activity reports should be accompanied by false-positive, false-negative and quality estimates; SpikeInterface provides interfaces to a variety of quality metrics (Hill et al., 2011, J Neurosci; SpikeInterface, Quality Metrics).

| Metric | Definition or focus | Interpretation boundary |
| --- | --- | --- |
| Waveform SNR | Ratio of a specified template amplitude to the noise scale | Peak-to-peak/noise and peak/noise conventions differ |
| Refractory period violation | Events with ISI below a pre-specified physiological/detection threshold | Affected by duplicate detection, locking, true firing patterns and recording duration |
| Waveform/template stability | Changes in shape, amplitude and spatial footprint across time segments | A stable template does not automatically prove the same cell identity |
| Cluster separation | Overlap of neighboring clusters, isolation distance or nearest-neighbor hit rate | Depends on feature space, event count and algorithm |
| Presence ratio | Proportion of recording-time bins in which events appear | Mechanical thresholding is unsuitable for low-firing-rate or task-selective cells |
| Missed-detection estimate | Amplitude truncation, simulated ground truth or independent recordings | The estimate depends on the noise model and amplitude distribution |

If independent true event times for the same neuron are available, matching can be performed with a pre-specified time tolerance to compute precision $TP/(TP+FP)$, recall $TP/(TP+FN)$, and $F_1=2PR/(P+R)$. Without independent ground truth, these cannot be directly replaced by a sorter's self-reported scores. Simulated data should distinguish synthetic ideal waveforms, mixtures with real noise, and independent experimental ground truth.

### 2. Chronic Stability and Drift

The following must be evaluated separately:

- Hardware stability: impedance, noise, broken wires, saturation and available channels.
- Neural recording stability: action potential amplitude, detected event rate and unit separability.
- Representation stability: task modulation, feature statistics and predictive information in the neural population.
- Decoding stability: cross-session performance of fixed or adaptive decoders, calibration cost and control failure rate.

Changes in the relative position of electrode sites and neurons, interface tissue responses and device degradation can all alter recordings. The same channel number does not guarantee recording the same neuron across days. Stable decoding may also arise from population feature redundancy or recalibration rather than from complete stability of every unit.

Chestek et al. analyzed recording changes in 4 intracortical arrays in 3 rhesus macaques over 382 days; the abstract states that with simple threshold crossings, offline decoding performance showed no decline corresponding to the changes in action potentials (Chestek et al., 2011, J Neural Eng). This observation supports distinguishing unit stability from decoding stability, and does not prove that all chronic human systems require no recalibration.

### 3. BCI Performance and Generalization

For continuous movement, target acquisition rate, trajectory error, time to target and control throughput can be evaluated; for text, raw character error rate, error rate after language-model assistance, speed, and the actual online/offline conditions must be distinguished.

Training and testing should be separated by session or trial. Adjusting thresholds, channels, sorters and models on the same data before reporting test results introduces selection bias; fixed decoders, daily calibration and online adaptation are different conditions and must be recorded separately. Comparing only the SNR of task-related features also cannot replace actual closed-loop usability.

## Relationship to Brain-Computer Interfaces

### Population Movement Decoding

Intracortical arrays can measure the multidimensional activity of movement-related neural populations. The input may consist of sorted units or electrode-level event rates, and the output may be movement intention, velocity, discrete switches or robotic joint control.

An example mapping from linear features to movement variables:

$$
\hat{\mathbf u}_t=B\mathbf r_t+\mathbf a.
$$

$\mathbf r_t$ is the neural event-rate vector in the same time window, $B$ and $\mathbf a$ are estimated from calibration data, and the units of $\hat{\mathbf u}_t$ are determined by the target, for example cursor velocity in cm/s or normalized control units. This is not an algorithmic prescription for all movement BCIs; practical methods may use Kalman filtering, recurrent neural networks and so on.

(Hochberg et al., 2006, Nature) demonstrated that after severe spinal cord injury, subjects could still record neural population modulation in motor cortex related to intended movement and use it for device control.

### Trade-off Between Threshold Crossings and Sorted Units

For research requiring single-cell coding interpretations, unit sorting is very important. For direct control tasks, electrode-level threshold-crossing rates and spike-band power can reduce the complexity of real-time sorting; their feasibility and relative performance must be compared on the same data and control task (Christie et al., 2015, J Neural Eng).

Threshold crossing should not be understood as "low-quality spike sorting", nor should isolated decoding results be used to claim that unit sorting has no scientific value. The two address different problems.

### Neural Text and Speech

Attempted handwriting or speech can produce cortical population activity that varies over time. Through models mapping neural sequences to characters, phonemes or movement representations, neural communication systems can be built. The electrophysiological acquisition of the input, feature selection, language models and online feedback belong to different technical levels; the final output accuracy is a result of the whole system, not merely the measurement precision of the microelectrodes (Willett et al., 2021, Nature).

## Representative Studies and Reproduction Information

### 1. High-Density Silicon Probe Animal Experiments

(Jun et al., 2017, Nature) publicly reported the design of the Neuropixels probe and its validation in animal recordings: 384 parallel channels can select 960 sites, demonstrating simultaneous recording of neural populations in multiple structures in freely moving animals. The parallel-channel and site specifications in the paper are explicit; this round verified the publisher abstract and figure/text excerpts, and does not report unit-count distributions, specific AP/LFP hardware frequency responses or input noise values that were not checked item by item. It constitutes evidence for a high-density neurophysiological method, not a human assistive-control trial.

### 2. Human Motor Cortex Population Control

(Hochberg et al., 2006, Nature) used a 96-microelectrode array implanted in the primary motor cortex to record neural modulation of intended hand movement in a tetraplegic subject about 3 years after spinal cord injury, supporting cursor and assistive-device control. PubMed and Nature abstracts were verified. The initial functional tasks were not a validation of long-term unsupervised home use; the number of trials per item, accuracy and all control parameters remain to be reviewed.

### 3. Point-and-Click Control About 1000 Days After Implantation

(Simeral et al., 2011, J Neural Eng) reported cursor point-and-click experiments over 5 consecutive days in a tetraplegic subject about 1000 days after implantation; 41 of 96 electrodes yielded spiking signals during this experimental period, with a mean correct target acquisition rate of 91.3% ± 0.1% (the original abstract reports mean ± s.d.).

The 41/96 figure is the proportion of electrodes with spiking signals during that five-day recording period; it is not 41 single neurons isolated simultaneously, nor does it prove that the remaining contacts permanently failed. The accuracy refers to a specific target acquisition task, not the overall success rate of long-duration free control. The original abstract and retrievable full text were verified; the complete error definition and day-by-day results were not recomputed.

### 4. Real-Time Brain-to-Text from Attempted Handwriting

(Willett et al., 2021, Nature) used intracortical arrays in motor cortex to record neural activity in a participant with hand paralysis after spinal cord injury, and decoded the temporal patterns of attempted handwriting with a two-layer GRU recurrent network; the input neural rate vectors were binned at 20 ms and smoothed. Online speed reached 90 characters per minute with a raw online accuracy of 94.1%; offline results using a general-purpose autocorrect exceeded 99% accuracy. Raw online and assisted offline results must be kept separate.

The authors released data and offline reproduction code:

- Data: <https://doi.org/10.5061/dryad.wh70rxwmv>.
- Code: <https://github.com/fwillett/handwritingBCI>.

The Nature abstract, network architecture description and data/code entry points were verified; the code commit has not been pinned, the full dataset has not been downloaded, and no independent execution has been performed. This reproduction project provides a path to offline reproduction of the main decoding conclusions and is not equivalent to a complete online implanted system.

### 5. Direct Method Comparison of Sorting and Threshold Crossing

(Christie et al., 2015, J Neural Eng) compared motor BMI decoding performance based on threshold-crossing events with that based on sorted action potentials, with the sorting scheme using waveform principal components and Gaussian mixture clustering. This study can be used to design fair feature comparisons; the result tables for each task/animal have not been fully checked, and no unified percentage difference is supplied. Original paper entry: <https://doi.org/10.1088/1741-2560/12/1/016009>.

## Applicable Limitations and Failure Conditions

- **Invasiveness and local coverage:** Microelectrodes enter the parenchyma and may affect tissue and the long-term interface; local high density does not mean broad coverage.
- **Uncertainty of unit identification:** Missed detections, merging, splitting, duplicate events from the same source and drift all affect cell-level interpretation.
- **Non-uniqueness of LFP:** Low-frequency field potentials have multiple sources and far-field contributions, and laminar CSD also depends on geometry, conductivity and boundary conditions.
- **Long-term recording:** Stable control performance, stable electrode hardware and stable single-neuron identity are different evaluation targets.
- **Real-time constraints:** Non-causal filtering, retrospective sorting and offline error correction cannot be taken directly as online system performance.
- **Applicability across populations:** Individual case studies or animal experiments cannot directly prove long-term clinical benefit for all patients.

To be supplemented: device-level parameters of the extracellular microelectrode equivalent circuit; quantitative independent evidence on various chronic interface tissue responses; a 2026 comprehensive study of long-term human arrays (<https://doi.org/10.1038/s41591-026-04530-3>) has been identified, but the complete author list, samples and methods tables have not been verified, and its specific statistics are not used; public ground-truth benchmarks for different sorters and online cross-session validation require dedicated supplementation.

## Related Nodes

Electrocorticography (ECoG) (surface population field potentials); stereoelectroencephalography (SEEG) (deep macroelectrode sampling); neural recording reference and grounding strategies (differential potentials and interference control); brain source localization (electromagnetic forward and inverse models, which cannot replace microelectrode observation). The archive path remains to be checked; plain-text associations are used.

## References

| In-text citation | Authors/institution, year and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Buzsáki et al., 2012, Nat Rev Neurosci)|Buzsáki G, Anastassiou CA, Koch C. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes|13:407–420|<https://doi.org/10.1038/nrn3241>|Biophysical review|Abstract and retrievable full text; transmembrane currents, extracellular fields and scales |
| (Einevoll et al., 2013, Nat Rev Neurosci)|Einevoll GT et al. Modelling and analysis of local field potentials for studying the function of cortical circuits|14:770–785|<https://doi.org/10.1038/nrn3599>|Biophysical review|Abstract and relevant publisher text excerpts; LFP, source contributions, CSD |
| (Jun et al., 2017, Nature)|Jun JJ et al. Fully integrated silicon probes for high-density recording of neural activity|551:232–236|<https://doi.org/10.1038/nature24636>|Device and animal primary research|Abstract and figure/text excerpts; 384 channels, 960 sites and shank geometry |
| (Hill et al., 2011, J Neurosci)|Hill DN, Mehta SB, Kleinfeld D. Quality metrics to accompany spike sorting of extracellular signals|31:8699–8705|<https://pubmed.ncbi.nlm.nih.gov/21677152/>|Methods research|Abstract and retrievable full text; sorting quality and errors |
| (Buccino et al., 2020, eLife)|Buccino AP et al. SpikeInterface, a unified framework for spike sorting|9:e61834|<https://doi.org/10.7554/eLife.61834>|Methods and software paper|Abstract and accessible full text; unified workflows, sorter comparison |
| (SpikeInterface, Quality Metrics)|SpikeInterface contributors. Quality Metrics module|Online documentation, retrieved 2026-12-08|<https://spikeinterface.readthedocs.io/en/latest/modules/metrics/quality_metrics.html>|Official technical documentation|Quality metrics; definitions may change across software versions, not run in this round |
| (Chestek et al., 2011, J Neural Eng)|Chestek CA et al. Long-term stability of neural prosthetic control signals from silicon cortical arrays in rhesus macaque motor cortex|8:045005|<https://pubmed.ncbi.nlm.nih.gov/21775782/>|Animal primary research|Abstract; 382 days, 4 arrays, 3 animals and offline decoding |
| (Christie et al., 2015, J Neural Eng)|Christie BP et al. Comparison of spike sorting and thresholding of voltage waveforms for intracortical brain-machine interface performance|12:016009|<https://doi.org/10.1088/1741-2560/12/1/016009>|Methods primary research|Abstract and retrievable methods; threshold versus sorting comparison, full results not checked |
| (Hochberg et al., 2006, Nature)|Hochberg LR et al. Neuronal ensemble control of prosthetic devices by a human with tetraplegia|442:164–171|<https://doi.org/10.1038/nature04970>|Human primary research|Abstract; 96 electrodes, intended movement and assistive control |
| (Simeral et al., 2011, J Neural Eng)|Simeral JD et al. Neural control of cursor trajectory and click by a human with tetraplegia 1000 days after implant of an intracortical microelectrode array|8:025027|<https://doi.org/10.1088/1741-2560/8/2/025027>|Human primary research|Abstract and retrievable full text; five days, 41/96 and target acquisition |
| (Willett et al., 2021, Nature)|Willett FR et al. High-performance brain-to-text communication via handwriting|593:249–254|<https://doi.org/10.1038/s41586-021-03506-2>|Human primary research|Publisher abstract, network description and author data/code links; online and offline metrics |
