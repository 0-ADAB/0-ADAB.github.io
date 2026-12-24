---
publish: true
type: method
title: Electrocorticography Recording Technology (ECoG)
description: Uses electrode arrays placed close to the cortical surface to acquire extracellular field potentials and extract the spatiotemporal features of cortical population activity, for clinical assessment, functional research, and brain-computer interfaces.
aliases:
- Electrocorticography
- ECoG
- Cortical electroencephalogram
- Electrocorticogram
review_status: needs_review
agent: GPT-6.2
---

# Electrocorticography Recording Technology (ECoG)

> **One-sentence introduction:** Electrocorticography (ECoG) uses electrodes placed on or adjacent to the cortical surface to record the extracellular potential differences produced by neural population activity, and can be used for cortical function research, clinical electrophysiological assessment, and invasive brain-computer interfaces (Mercier et al., 2022, Neuroimage; Buzsáki et al., 2012, Nat Rev Neurosci).

## Quick Understanding

ECoG does not need to penetrate the cortex in order to record electrical activity. Multiple contact points on a grid or strip can sample adjacent cortical regions in parallel. Compared with scalp EEG, the recording path bypasses the main attenuation and spatial mixing caused by the skull; compared with intracortical microelectrode recording, the contact points of conventional ECoG mainly capture population field potentials rather than isolating the action potentials of individual neurons.

Commonly used neural decoding information includes task-related low-frequency potentials, sensorimotor rhythm changes, broadband high-frequency power, and multichannel spatiotemporal patterns. All of these are features computed from potential differences; one must not treat the power of a frequency band directly as a firing rate, or the position of a contact point directly as a neural source coordinate (Buzsáki et al., 2012, Nat Rev Neurosci; Miller et al., 2009, PLoS Comput Biol).

## Method Goals and Applicable Conditions

This node concerns cortical surface electrical recording, including subdural ECoG, epidural cortical recording, and high-density micro-ECoG (micro-ECoG, μECoG). Although intravascular electrical recording is sometimes called vascular ECoG, its electrodes lie within the vessel lumen, and its recording path and risks differ; see "Intravascular Neural Electrical Recording". The sparse deep sampling of SEEG and the extracellular action potential recording of intracortical microelectrodes are likewise separate methods.

| Item | Definition or requirement |
| --- | --- |
| Acquisition target | Electrical activity in the target cortical region and adjacent tissue |
| Inputs | Array geometry, contact positions, online reference, amplification and sampling system, task events |
| Actual observation | Potential difference of the contact relative to the reference, usually expressed in μV or mV |
| Intermediate data | Re-referenced potentials, event-related responses, time-frequency spectra, band power, and spatial patterns |
| Outputs | Spatiotemporal estimates of cortical activity, statistical effects, task classes, continuous control or communication output |
| Clinical use | Epileptic focus network assessment, intraoperative cortical function-related recording, etc. |
| BCI use | Motor control, switch commands, attempted speech decoding, neurofeedback, etc. |

ECoG data obtained during short-term clinical monitoring are usually constrained by clinical implantation coverage, medication, pathology, and the monitoring time limit. Dedicated long-term BCIs additionally involve packaging, power supply, telemetry, and long-term stability; the two cannot be validated by the same criteria. This node does not provide surgical implantation procedures.

## Basic Principles

### 1. Physical Sources of Electrical Activity and Spatial Mixing

The extracellular electric field is formed by processes such as neuronal transmembrane currents and their return currents. Synaptic-related currents are often an important component of population field potentials, but action potentials, intrinsic membrane currents, and others may also contribute. Different cell morphologies, orientations, and synchronization states will change the degree of summation or cancellation (Buzsáki et al., 2012, Nat Rev Neurosci).

Under a fixed tissue conductivity model and the quasi-static linear approximation, a unified forward relationship can be adopted:

$$
\mathbf v(t)=A G\mathbf q(t)+\boldsymbol\epsilon(t).
$$

$G$ denotes the lead-field matrix from the given neural current source parameters $\mathbf q$ to the potentials at each contact point; $A$ denotes the referencing and channel combination; $\boldsymbol\epsilon$ is noise and model error. When the source parameters are current dipole moments (A·m), the unit of $G$ is V/(A·m), $A$ is dimensionless, and $\mathbf v$ is in V.

For a contact point of finite area, one simplified expression is:

$$
v_i(t)=\int_{\Omega_i}w_i(\mathbf r)\phi(\mathbf r,t)dS-\phi_{\mathrm{ref}}(t),
\qquad \int_{\Omega_i}w_i(\mathbf r)dS=1.
$$

$\Omega_i$ is the contact surface, $\phi$ is the potential, and $w_i$ is the normalized spatial weight (m$^{-2}$). An area-averaging approximation is adopted here to illustrate the geometric influence; it is not an exact electromagnetic boundary solution for all electrode interfaces. The actual weights also depend on the electrode interface, cerebrospinal fluid, and surrounding tissue.

Therefore, the ECoG signal contains neural contributions across multiple spatial scales; a nearer source is not necessarily stronger, and far fields and the reference may also participate. The locality of a single contact point must be evaluated empirically according to signal frequency band, stimulation or task, reference, and electrode geometry.

### 2. Electrode Position and Array Design

| Type | Recording position and characteristics | Main interpretive boundaries |
| --- | --- | --- |
| Subdural ECoG | Inside the dura, close to the pial surface of the cortex; strips or grids | Can sample the surface-covered area; it is not a uniform whole-brain observation |
| Epidural recording | Outside the dura | The additional tissue gap alters potential transmission and spatial sensitivity |
| μECoG | Surface arrays with smaller contact points and spacing | Supports dense sampling; single-neuron identification cannot be inferred from the name alone |
| Large-area and high-density arrays | Optimize coverage or sampling density, respectively | A trade-off between coverage and density may exist at the same channel count |

A contact-point diameter of about 2-3 mm for conventional clinical macroelectrodes is a common configuration, not a defining condition of ECoG (Dubey & Ray, 2019, J Neurosci). One must distinguish the exposed contact diameter, the array housing size, and the center-to-center spacing; the same number of contact points may have different effective coverage.

For example, Metzger et al. used a high-density ECoG array with 253 contact points at 3 mm center-to-center spacing. This is the configuration of a specific speech neuroprosthesis system and should not directly become the default specification for other clinical recordings (Metzger et al., 2023, Nature).

### 3. Spatial Sampling Is Not Spatial Resolution

If the spacing of a one-dimensional regular array is $d$, the Nyquist spatial frequency for an ideally band-limited spatial signal is

$$
k_{\mathrm{Nyq}}=\frac{1}{2d}
$$

(cycles/mm, with $d$ in mm). This is only a theoretical upper limit of spatial sampling; the actual ECoG spatial field is affected by tissue conduction, contact area, reference, and source distribution, so the smallest separable source distance usually cannot be computed directly from it. A two-dimensional grid also involves sampling in different directions and edge coverage.

Dubey and Ray used local visual stimulation in primate visual cortex to study the spatial spread of ECoG, emphasizing that electrode recording weights should be estimated under consideration of the spatial extent of tissue activity (Dubey & Ray, 2019, J Neurosci). McCarty et al. characterized the recording range in human intracranial field potentials by the decay of correlation with electrode spacing, pointing out that reference, frequency, and electrode position are all important factors (McCarty et al., 2022, eNeuro). The spatial metrics and subjects of the two studies differ, so neither result should be taken as a universal "millimeter resolution".

### 4. Low-Frequency Rhythms, Event-Related Responses, and Broadband High-Frequency Activity

Commonly used ECoG features can be divided into:

- Event-related potential (ERP): potential waveforms are aligned to events and analyzed; averaging emphasizes time-locked components.
- Narrowband rhythms: activity with spectral peaks and a certain phase structure, such as sensorimotor-related μ/β rhythms.
- Broadband high-frequency activity (BHA): power changes over a relatively wide frequency range, often used to characterize local task-related activity.
- Multichannel spatial patterns: potentials or frequency-domain features of multiple contact points within the same time window.

Miller et al. studied the variation of non-oscillatory broadband power with frequency and its task modulation in human cortical surface potentials. Their results indicate the need to distinguish broadband aperiodic changes from narrow oscillatory peaks, rather than calling all high-frequency activity gamma oscillations (Miller et al., 2009, PLoS Comput Biol).

A simplified representation used to illustrate spectral composition:

$$
S(f)=B f^{-\chi}+S_{\mathrm{osc}}(f)+S_{\mathrm{noise}}(f).
$$

$S$ is the power spectral density (μV²/Hz), $B$ is the corresponding scaling factor, $\chi$ is the spectral exponent, and $S_{\mathrm{osc}}$ is the periodic component. This equation is used only to express the distinction among aperiodic, periodic, and noise components; it is not a complete reproduction of the algorithm in Miller et al., nor does it guarantee that the three can be uniquely separated.

For a frequency band $[f_1,f_2]$, one can define

$$
P_{i,B}(t)=\int_{f_1}^{f_2}S_{ii}(f,t)df,\qquad
b_{i,B}(t)=10\log_{10}\frac{P_{i,B}(t)}{P_{i,B,0}}.
$$

$P$ is in μV² and $b$ is the power relative to baseline (dB). The analytic signal after band-pass filtering can also be used:

$$
z_i(t)=x_{i,B}(t)+j\mathcal H[x_{i,B}](t),\qquad p_i(t)=|z_i(t)|^2.
$$

$\mathcal H$ denotes the Hilbert transform. Instantaneous squared amplitude and windowed power estimated by PSD integration should not be used interchangeably when filtering and normalization conditions differ. Averaging after standardizing multiple sub-bands is also not necessarily equal to the original total power of the entire continuous band.

Definitions of the research band for high gamma are not fully consistent; the upper and lower limits, the way line noise and harmonics are avoided, the filter order, the envelope smoothing window, and the baseline must be reported. Macroelectrode high-frequency power is related to local population activity, but it does not directly give the spike count of a single neuron.

### 5. Reference and Electrode Interface

ECoG is a differential potential recording. A common reference can introduce brain activity or artifacts at the reference end into multiple channels; common average and local differential referencing can suppress some shared components while changing the spatial representation. A two-dimensional local Laplacian can be used to emphasize local changes, but its edges, missing neighbors, and irregular geometry require separate handling. The complete reference model and safety grounding principles are maintained by the "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Neural Recording Reference and Grounding Strategies|Neural Recording Reference and Grounding Strategies]]" node.

The electrode-electrolyte interface produces frequency-dependent impedance, polarization, and noise; the amplifier input impedance and effective input range affect the recording. Reporting contact impedance must include the test frequency and method, and the uniform kΩ threshold used for scalp EEG cannot be carried over. Information removed by saturation or by hardware high-pass filtering cannot be recovered by offline re-referencing (Mercier et al., 2022, Neuroimage, §1.3).

## Implementation Workflow and Key Parameters

### Acquisition and Spatial Registration

1. Define the research task, functional regions, clinical constraints, and coverage assumptions.
2. Record the array model, contact material and exposed area, center-to-center spacing, grid/strip arrangement, and contact indices.
3. Establish the correspondence between image coordinates and electrode labels; for subdural grids, consider post-implantation cortical deformation and the positional deviation of electrodes relative to preoperative images, and do not treat uncorrected CT points directly as precise cortical coordinates.
4. Determine the amplifier range, reference, ground, analog bandwidth, anti-aliasing, and sampling rate; preserve the raw data.
5. Synchronize behavioral, stimulus, audio, movement, and feedback events; quantify synchronization error. The clocks of clinical recording and research systems are not necessarily consistent and require independent verification.

For image localization and clinical constraints, see (Mercier et al., 2022, Neuroimage, §§1-2); for detailed spatial registration, see also "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Electrode Localization and Image Registration|Electrode Localization and Image Registration]]".

### Processing and Decoding

| Stage | Parameters and implementation requirements |
| --- | --- |
| Channel inspection | Bad channels, detachment, bridging, saturation, line noise, pathological activity; preserve exclusion criteria and time segments |
| Re-referencing | Original reference, choice of CAR/local average/bipolar, etc., reference set, and channel mapping |
| Band processing | Sampling rate, filter type, upper and lower limits, order, phase characteristics, line-noise harmonic handling |
| ERP | Event definition, baseline interval, trial rejection, averaging, and confidence intervals |
| High-frequency envelope | Sub-bands, Hilbert or spectral method, power/amplitude, smoothing, downsampling, and normalization |
| Feature model | Feature window, spatial coverage, selection method, training split, and model version |
| Online control | Causal window, update rate, rejection/timeout, control mapping, feedback, and end-to-end latency |

The sampling frequency $f_s$ must match the analog anti-aliasing bandwidth and the target features; even if $f_s/2$ is above the highest analysis frequency, a real filter still needs a transition band. Research high-frequency bands and hardware frequency response must not be conflated. Miller et al. used 10 kHz sampling to study the broadband spectral shape, which is not a necessary condition for ordinary ECoG BCIs (Miller et al., 2009, PLoS Comput Biol).

### Data and Metadata Maintenance

iEEG-BIDS explicitly distinguishes actual electrodes from recording channels. It is recommended to retain `_channels.tsv`, `_electrodes.tsv`, the coordinate-system JSON, task events, and reference/grounding information; if the data have been re-referenced, the mapping from original channels to new channels should be recorded in the derived data. For versioned definitions, see (BIDS, v1.4.0, iEEG Specification). Clinical de-identification and image privacy must be handled separately.

## Performance Evaluation and Quality Control

### 1. Hardware and Signal Quality

| Level | Object of evaluation | Not sufficient to prove |
| --- | --- | --- |
| Electrode and front end | Impedance spectrum, input noise, dynamic range, failed channels, and drift | Low impedance does not automatically mean a good neural signal |
| Time measurement | Timestamps, effective bandwidth, stimulus synchronization, and filter delay | The sampling period is not the effective decoding latency |
| Spatial measurement | Electrode registration error, contact geometry, distance decay, and coverage | Spacing is not spatial resolution |
| Functional interpretation | Reproducible responses, control tasks, artifacts, and reference sensitivity | A high-gamma increase is not directly a unit firing rate |
| BCI | Independent testing, cross-session, false triggers, rejection, latency | High offline accuracy is not clinical benefit |

Signal-to-noise ratio must state the definitions of signal and noise. If $P_s$ is the estimated signal power and $P_n$ is the independently estimated noise power, $SNR_{\mathrm{dB}}=10\log_{10}(P_s/P_n)$. If other definitions such as ERP peak, baseline RMS, or trial repeatability are used, the values cannot be compared directly.

### 2. Physiological Artifacts, Pathology, and Spatial Validation

Eye movements, orofacial EMG, movement, and cable interference may contaminate intracranial data, especially in tasks such as speech and facial movement. Independent behavioral or EMG signals should be recorded, and control tasks, temporal and spatial distributions should be used to verify the source of high-frequency features; one must not assume that all high-frequency activity is cortical simply because the electrodes are intracranial. Pathological spikes and seizure-related high-frequency activity should be independently annotated and handled according to the research goals (Mercier et al., 2022, Neuroimage, §3).

Spatial specificity evaluation should distinguish response distributions under known stimuli, correlation decay, true source spread, and electrode localization error. High correlation between adjacent channels may reflect true synchronization or may arise from a common reference or volume conduction. Predefined reference-sensitivity analyses and matched controls of different densities can be performed.

### 3. Decoding Validation and Long-Term Stability

Training, validation, and testing must be split at the level of independent trials or sessions. Standardization, channel selection, band selection, and network hyperparameters can only be fitted during the training or calibration stage. For attempted speech tasks, repetition of sentences or sentence templates may also create information leakage; the vocabulary, training/test sentences, and language model constraints should be stated.

Long-term stability should record the proportion of usable channels, the signal characteristics of each channel, the calibration frequency, the actual duration of home use, and system failures. A single experiment or a few days cannot prove stable use over many years; decoder adaptability must not be misdescribed as the hardware signal being entirely unchanged.

## Relationship to Brain-Computer Interfaces

### Motor and Switch Control

Sensorimotor cortex activity can produce potentials, rhythms, or broadband power that are modulable through attempted movement. Features can be mapped to switches, cursor velocity, robot control variables, and so on. Vansteensel et al. used a long-term implanted system to use cortical signals related to attempted hand movement for scanning-based character selection, showing that ECoG can support switch control without direct muscle movement (Vansteensel et al., 2016, N Engl J Med).

### Speech Decoding

High-density ECoG can simultaneously sample activity in speech-related sensorimotor cortex. Attempted speech decoding can use mappings from neural feature sequences to phonemes, text, acoustic features, or facial movement parameters, combined with a language model or synthesizer. Text accuracy, audio intelligibility, and avatar performance each require independent evaluation (Metzger et al., 2023, Nature).

The text character error rate must specify whether the edit distance is defined over words or characters. Taking word error rate as an example:

$$
WER=\frac{S+D+I}{N},
$$

where $S,D,I$ are the numbers of substituted, deleted, and inserted words relative to the reference text, and $N$ is the number of reference words. Because of insertions, WER can exceed 100%. The time denominator of WPM (words/minute) and the WER must be reported together, and output assisted by a language model should not be regarded directly as the recognition accuracy of the pure neural signal.

## Representative Studies and Reproduction Information

### 1. Long-Term Fully Implanted Communication BCI

(Vansteensel et al., 2016, N Engl J Med): A patient in a locked-in state due to ALS used a fully implanted ECoG neural control system. At 28 weeks after implantation, the patient could independently control computer typing by attempting contralateral hand movement, at a speed equivalent to about 2 letters per minute. This result is the functional communication performance of a specific scanning selection system, not a continuous speech decoding speed.

Verify the PubMed abstract and the journal page; the complete electrode configuration, feedback algorithm, duration of home use, and subsequent follow-up require separate verification, and long-term efficacy in all ALS patients should not be generalized from this.

### 2. High-Density ECoG Speech and Avatar Control

(Metzger et al., 2023, Nature): A participant with severe speech and limb impairment after brainstem stroke, with 253 ECoG contact points at 3 mm center-to-center spacing. Attempted speech neural signals were used for text, speech synthesis, and avatar control. The formal abstract reports a median text decoding speed of 78 WPM and a median WER of 25%.

These are median metrics reported in the same study, not an average of two different subjects; they are not equivalent to a 75% independent word classification accuracy, nor do they represent normal everyday free conversation speed. Verify the Nature abstract and the retrievable array method passages; further access to the PMC full text is restricted. This round did not check item by item the training corpus, all settings of vocabulary size, hardware frequency band, and model hyperparameters, so these details are not filled in as general parameters.

### 3. Spectral Mechanism Research

(Miller et al., 2009, PLoS Comput Biol): Using human subdural ECoG, a relatively high sampling rate was used to study the broadband spectral shape. This study provides a basis for understanding aperiodic broadband activity and local task modulation; it is not a closed-loop communication trial. The original article and its figures are accessible at: <https://doi.org/10.1371/journal.pcbi.1000609>; this round did not re-fit the spectral exponent.

### 4. Public Decoding Data

(BCI Competition, 2008, IV Dataset 4): Provides an ECoG finger movement decoding task; the official catalog lists 3 participants, 48-64 ECoG channels, 1000 Hz sampling, a 0.15-200 Hz recording band, and five finger classes. Entry point: <https://www.bbci.de/competition/iv/>. It is suitable for studying the correlation between cortical potentials and continuous finger movement; the training/test data should follow the dataset description, rather than misinterpreting the five classes as meaning that all data are evaluated by ordinary five-class accuracy. Not downloaded or re-run; the complete scoring protocol remains to be verified.

## Applicable Limitations and Failure Conditions

- **Invasiveness and coverage:** Surface arrays still require invasive placement; limited coverage cannot account for unsampled brain regions. The risks of short-term clinical studies differ from those of dedicated chronic implants.
- **Spatial mixing:** Contact spacing, localization accuracy, and signal spread differ; reference, tissue conduction, and source synchronization can produce mixing.
- **Signal meaning:** Conventional ECoG does not directly isolate single neurons, and broadband power is not a precise firing rate; features in different frequency bands have different spatial and temporal scales.
- **Pathology and artifacts:** Clinical pathological activity and task-related orofacial EMG may alter the recording, and their contribution to decoding must be controlled.
- **Generalization:** High-performance individual cases are not equivalent to population-level clinical effectiveness; cross-subject, cross-session, and home use require separate validation.

To be supplemented: complete quantitative human comparisons of different subdural and epidural arrays under matched contact geometry; long-term material and packaging evidence for high-density arrays; complete training conditions and independent reproduction of the above speech systems; clinical complication data stratified by indication and implantation method. At this stage, no unified localization accuracy, risk rate, or cross-technology performance ranking is provided.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Electrode Localization and Image Registration|Electrode Localization and Image Registration]] (array spatial registration); Stereotactic [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]] (SEEG) (sampling with different geometry); [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Intracortical Extracellular Electrical Recording|Intracortical Extracellular Electrical Recording]] (microelectrode field potentials and action potentials); [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Neural Recording Reference and Grounding Strategies|Neural Recording Reference and Grounding Strategies]] (differential recording and spatial filtering); Intravascular Neural Electrical Recording (intravascular potential sampling). The actual knowledge-base archive path has not been confirmed, so no bidirectional links are generated for now.

## References

| In-text citation | Authors/institution, year and title | Journal/publication information | DOI/stable link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Mercier et al., 2022, Neuroimage)|Mercier MR et al. Advances in human intracranial electroencephalography research, guidelines and good practices|2022:119438|<https://doi.org/10.1016/j.neuroimage.2022.119438>|Methodological review and recommendations|Accessible body text §§1.3, 2, 3; acquisition, localization, reference, and artifacts |
| (Buzsáki et al., 2012, Nat Rev Neurosci)|Buzsáki G, Anastassiou CA, Koch C. The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes|13:407–420|<https://doi.org/10.1038/nrn3241>|Biophysical review|Abstract and retrievable body text; origins of extracellular fields and different scales |
| (Dubey & Ray, 2019, J Neurosci)|Dubey A, Ray S. Cortical Electrocorticogram (ECoG) Is a Local Signal|2019|<https://pubmed.ncbi.nlm.nih.gov/30914446/>|Original research|Abstract and method passages; electrode scale and estimates of spatial spread in visual cortex |
| (McCarty et al., 2022, eNeuro)|McCarty MJ et al. The Listening Zone of Human Electrocorticographic Field Potential Recordings|9(2)|<https://doi.org/10.1523/ENEURO.0492-21.2022>|Original research|Retrievable body text passages; effects of electrode position, reference, and frequency; not all values re-checked |
| (Miller et al., 2009, PLoS Comput Biol)|Miller KJ, Sorensen LB, Ojemann JG, den Nijs M. Power-Law Scaling in the Brain Surface Electric Potential|5:e1000609|<https://doi.org/10.1371/journal.pcbi.1000609>|Original research|Abstract and publisher-accessible content; broadband spectrum and 10 kHz research configuration |
| (Vansteensel et al., 2016, N Engl J Med)|Vansteensel MJ et al. Fully Implanted Brain–Computer Interface in a Locked-In Patient with ALS|2016|<https://doi.org/10.1056/NEJMoa1608085>|Original human study|Abstract and publisher page; fully implanted communication, 28 weeks, and about 2 letters/minute |
| (Metzger et al., 2023, Nature)|Metzger SL et al. A high-performance neuroprosthesis for speech decoding and avatar control|620:1037–1046|<https://doi.org/10.1038/s41586-023-06443-4>|Original human study|Abstract and retrievable array methods; median speed, WER; full-text review restricted |
| (BIDS, v1.4.0, iEEG Specification)|Brain Imaging Data Structure contributors. Intracranial [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]]|v1.4.0|<https://bids-specification.readthedocs.io/en/v1.4.0/04-modality-specific-files/04-intracranial-electroencephalography.html>|Official data specification|Versioned electrode, channel, coordinate, and reference metadata |
| (BCI Competition, 2008, IV Dataset 4)|BCI Competition IV. Data set 4: finger movements in ECoG|Official competition catalog|<https://www.bbci.de/competition/iv/>|Public data description|Catalog configuration and task; not downloaded, re-run, or item-by-item verified for the scoring protocol |
