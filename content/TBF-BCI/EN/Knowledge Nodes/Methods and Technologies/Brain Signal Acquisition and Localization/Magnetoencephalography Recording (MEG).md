---
publish: true
type: method
title: "Magnetoencephalography Recording (MEG)"
aliases: ["Magnetoencephalography (MEG)", "Magnetoencephalography", "MEG"]
description: "Magnetic sensors non-invasively record the magnetic fields outside the head produced by neural currents; suitable for fast temporal dynamics and conditional source localization, without directly measuring single-neuron action potentials."
review_status: needs_review
agent: [DeepSeek-V4.1-Flash, GPT-6.2]
source: "Copied from Brain Science Forest: forAccess/03_Methods and Model Axis/Neural Activity Measurement/Magnetoencephalography Recording.md (2026-12-07, Phase 2 1:1 correspondence replacement, blueprint entry M-006)"
---

# Magnetoencephalography Recording (MEG)

> **In one sentence:** [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography|Magnetoencephalography]] (MEG) uses extremely sensitive magnetic sensors to non-invasively record the faint magnetic fields around the head produced by neural population currents, making it suitable for studying the fast temporal dynamics, rhythms, and conditional spatial source estimates of brain activity; what it directly measures is the extracranial magnetic field, not the action potential of a single neuron.

## Quick Understanding

In BCI systems, MEG is a transducer option with high temporal precision but low deployment freedom: it can support offline analyses requiring millisecond-scale temporal structure, at the cost of locking the use case to magnetic shielding and fixed geometry. Its mechanism is that neuronal synaptic input can drive currents along dendrites. When large numbers of cortical pyramidal cells with fairly consistent orientation fire in sufficient synchrony, the magnetic fields produced by their combined currents may be detectable outside the head. MEG places magnetic sensors around the head and, like a "highly sensitive electromagnetic stethoscope," records the magnetic field waveform over time. Even with very fast sampling, one **cannot directly see specific cells, channels, or brain regions from a single magnetic-field trace** (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci).

For BCI design, the two technical routes imply different deployment constraints: superconducting quantum interference devices (SQUID) are usually housed in fixed helmet arrays requiring cryogenic cooling; optically pumped magnetometers (OPM) can be configured to sit close to the scalp and partially move with the head. The latter has potential to improve fitting in children and experiments under natural movement, but still depends on magnetic shielding, residual-field nulling, sensor localization, dynamic range, and signal-to-noise conditions; **"wearable" does not mean "recording in any environment without shielding"** (Boto et al., 2018, Nature; Tierney et al., 2019, Neuroimage; Edgar et al., 2026, Psychophysiology).

In a BCI pipeline, a task can output evoked fields, spectra, and rhythmic changes at the sensors, which are observations that can feed directly into a decoder; reconstructing magnetic fields into cortical activity also requires structural MRI, head geometry, and a mathematical inverse solution, a step that introduces model priors into downstream decoding. Clinically, MEG can assist localization of some epileptiform discharges; the location of a magnetic source is not the same concept as the epileptogenic zone or the extent of surgical resection (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2020, J Clin Neurophysiol).

**Three levels of evidence that BCI design must distinguish:** (1) the magnetic field measured by sensors is a direct observation; (2) "a magnetic source lies in a certain brain region" is a model-dependent inverse-problem estimate; (3) "that brain region is responsible for a function or causes a disease" still requires independent mechanistic and causal evidence. Of the three, only the first can enter an online system without additional assumptions.

## Principles and Operational Workflow

This section describes the constraint each link in the BCI transduction and feature-generation chain imposes on downstream performance: source orientation determines which components can be decoded, sensor geometry determines spatial resolvability, and the inverse solution determines whether source-space features can safely enter the decoder.

### Sources of Neuromagnetic Fields and Directional Selectivity

In the BCI transduction stage, source orientation directly determines whether a decodable component exists: under common cortical conditions, MEG is especially sensitive to the postsynaptic currents in dendrites of pyramidal cells that are arranged in large, similarly oriented populations and vary in temporal coordination; this does not mean that MEG signals are contributed by only one kind of neural process, nor does it mean that individual action potentials can usually be independently identified from outside the head (Hämäläinen et al., 1993, Rev Mod Phys).

Under an ideal spherical head model, the extracranial magnetic field of a strictly radial current dipole is zero, so MEG is relatively biased toward detecting tangential sources; this directional selectivity is a prerequisite constraint for BCI paradigm design—an intention dominated by radial sources cannot be assumed nonexistent on MEG just because the signal is absent. Real heads are not strictly spherical, and multiple source currents mix, so **"MEG cannot see any radial activity at all" does not hold**. EEG differs from MEG in its sensitivity to source orientation and conductivity, and the two are complementary (Hämäläinen & Sarvas, 1989, IEEE Trans Biomed Eng; Ahlfors et al., 2010, Brain Topogr).

### Two Types of Sensor Implementations

The two sensor routes correspond to two kinds of BCI deployment constraints: fixed helmets lock the scenario into the laboratory, while on-scalp arrays relax movement freedom but still require magnetic environment control.

| Dimension | SQUID-MEG | OPM-MEG | Boundary that must be stated |
| --- | --- | --- | --- |
| Principle | Cryogenic superconducting magnetic sensing, often with magnetometers and gradiometers | Optically pumped atomic magnetometers, configurable close to the scalp | Sensors measure the same kind of magnetic field, but differ in noise, orientation, and calibration (Tierney et al., 2019, Neuroimage) |
| Geometry | Fixed helmet; head shape determines brain–sensor distance | Flexible or customized arrays that conform to the scalp can be used | Closer may enhance local signals, but **closer does not mean whole-brain spatial localization is always better** (Feys et al., 2022, Radiology) |
| Operating conditions | Requires cooling, magnetic shielding, and long-term calibration | No liquid-helium superconducting cooling needed, but shielding and residual-field compensation are usually still required | Equipment cost, maintenance, and workspace vary with the specific system (Boto et al., 2018, Nature) |
| Subject movement | Movement of the head relative to the fixed array causes geometric changes | Sensors can move with the head, but residual magnetic-field gradients still produce artifacts | Allowing some natural movement is not a guarantee that any movement is artifact-free (Feys et al., 2022, Radiology) |
| Level of validation | Clinical and methodological standards accumulated over many years | Prototypes and direct device comparisons in children and adult patients exist | Similar results to another device do not mean the clinical gold standard has been fully validated (Ren et al., 2025, Neuroimage) |

### The Mathematical Inverse Problem: From Magnetic Fields to Brain Regions

In BCI, this subsection determines whether source-space features can be trusted: inverse solutions are model products, and the errors the downstream decoder inherits share their origin with the inverse-solution priors. Under a fixed model, the simplified forward expression for multichannel magnetic fields is:

$$
\mathbf{b}(t)=\mathbf{L}\mathbf{j}(t)+\boldsymbol{\epsilon}(t)
$$

$\mathbf{b}(t)$ is the sensor reading; $\mathbf{j}(t)$ is the current parameter of candidate neural sources; the lead-field matrix $\mathbf{L}$ depends on the sources, head geometry, and sensor positions/orientations; $\boldsymbol{\epsilon}(t)$ is noise and unmodeled error. Computing magnetic fields from known current sources is the **forward problem**; inferring intracranial sources from magnetic fields is an **ill-posed/underdetermined inverse problem**, meaning multiple internal configurations may explain the same set of observations (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Mosher et al., 1999, IEEE Trans Biomed Eng).

| Method | What it usually yields | Assumptions and risks |
| --- | --- | --- |
| Equivalent current dipole (ECD) | Position, orientation, and strength of a few dipoles | Presumes relatively focal sources; a good fit does not guarantee there is truly only one source (Hämäläinen et al., 1993, Rev Mod Phys) |
| Minimum norm estimates such as MNE | Distributed source time series and hotspots on a cortical grid | Regularization, noise covariance, source depth and orientation constraints change the distribution (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput) |
| LCMV/DICS beamforming | Source time series, power, or coherence estimates at a specific location | Sensitive to covariance, correlated sources, and source geometry; synchronous sources may cancel each other (Van Veen et al., 1997, IEEE Trans Biomed Eng; Gross et al., 2001, PNAS) |
| MRI cortical constraints and individual head models | Make source estimates more consistent with known anatomical morphology | MRI provides geometry, not a direct "ground truth" of neural sources (Dale & Sereno, 1993, J Cogn Neurosci) |
| Source-space connectivity analysis | Statistical dependence/band coupling among time series of multiple brain regions | Inverse-solution leakage, common inputs, and common noise create spurious connectivity; correlation is not causation (Schoffelen & Gross, 2009, Hum Brain Mapp; Colclough et al., 2015, Neuroimage) |

### Typical Operational and Analysis Chain

In a BCI context, this analysis chain is a feature-engineering and validation workflow: each step determines the upper bound of information available to the downstream decoder, rather than merely explaining neural activity. The steps are:

1. **Define the task and hypothesis**: determine whether it is an evoked field (ERF), non-phase-locked band power, a resting-state network, or an epileptiform discharge; pre-register the analysis window and level of evidence for each (Gross et al., 2013, Neuroimage).
2. **Subject safety and experimental preparation**: check magnetic items, implanted devices, eye movements, EMG, stimulators, and shielded-room conditions; clinical procedures should be approved according to institutional practice standards (Burgess, 2020, J Clin Neurophysiol).
3. **Head-shape and sensor localization**: record head-position indicators, head coordinates/device coordinates, and MRI co-registration; OPM also requires recording each sensor's position and sensitive direction (Tierney et al., 2019, Neuroimage).
4. **Calibration and raw acquisition**: check empty-room background, bad channels, noise, magnetic-field gradients, sampling rate, trigger delay, ECG/EOG, etc.; save raw sensor time series (Burgess, 2020, J Clin Neurophysiol).
5. **Auditable denoising**: assess whether signal space separation (SSS), spatiotemporal SSS, independent component analysis, reference channels, etc., mistakenly remove brain signals (Taulu & Kajola, 2005, J Appl Phys; Taulu & Simola, 2006, Phys Med Biol).
6. **Define statistical units explicitly**: distinguish subjects, trials, channels, time windows, and frequency bands; handle multiple comparisons, and do not infer the complete onset and offset times backward from "the most significant hotspot" (Maris & Oostenveld, 2007, J Neurosci Methods).
7. **Perform source reconstruction and connectivity analysis**: report the head model, source space, orientation constraints, covariance, regularization, and leakage correction; check sensitivity of results to parameters (Schoffelen & Gross, 2009, Hum Brain Mapp; Gross et al., 2013, Neuroimage).
8. **Cross-modal validation**: combine EEG, MRI, behavior, clinical records, and, when necessary, intracranial electrode data; report uncertainty of source localization rather than providing only a colorful brain map (Baillet, 2017, Nat Neurosci; Bagić et al., 2011, J Clin Neurophysiol).

## What It Can and Cannot Answer

For BCI designers, this section draws the line between "can be written directly into the decoder" and "must be backed by modeling or validation before deployment": answerable parts correspond to usable features, while unanswerable parts correspond to design decisions that need extra assumptions.

### Relatively Direct Observations

The following three types of observations can directly serve as BCI decoding features, provided that triggering, sampling, and signal-to-noise conditions are fully recorded.

- **When an event appears in the magnetic field detectable by sensors**: for example, evoked-field changes after sound, movement-related oscillatory power changes, and differences in magnetic-response latency between conditions; precision is still limited by triggering, sampling, filtering, trial averaging, and signal-to-noise ratio (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci).
- **How neural population rhythms in a certain frequency range change**: changes in task-state, resting-state magnetic-field power or phase statistics can be observed, but this does not equal measuring the release of a particular neurotransmitter (Brookes et al., 2011, PNAS).
- **Whether epileptiform magnetic discharges occur during a specific clinical recording**: magnetic-field events and their spatial topology can be quantified, and candidate sources can be estimated under model conditions (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2011, J Clin Neurophysiol).

### Inferences Requiring Additional Modeling, Controls, or Validation

If these inferences are to be used in BCI, they must be delivered together with their model assumptions; otherwise the downstream decoder cannot determine whether error comes from the neural signal or from the inverse solution.

- **Where exactly the brain source is**: MEG source reconstruction is a non-unique inverse problem requiring a head model, source orientation, and regularization; a source estimate lying in a cortex does not equal directly measuring a single "responsible neuron" there (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput).
- **Whether deep or radial sources are absent**: MEG is sensitive to depth and orientation; a negative recording may result from unobservability rather than biological silence; conditional detection of deep sources also cannot be generalized to equal sensitivity everywhere in the brain (Ahlfors et al., 2010, Brain Topogr).
- **Whether two brain regions are truly connected**: signal mixing, source leakage, and common input can create statistical synchrony without a direct connection. Methods such as imaginary coherence and orthogonalization have their uses, but can also ignore genuine partially zero-phase interactions (Nolte et al., 2004, Clin Neurophysiol; Colclough et al., 2015, Neuroimage).
- **The clinical epileptogenic zone / eloquent language cortex**: preoperative MEG can aid localization, but should be combined with semiology, EEG, MRI, language tasks, and, when necessary, intracranial recordings; surgical resection margins cannot be decided directly from a single magnetic dipole (Papanicolaou et al., 2004, J Neurosurg; Burgess et al., 2011, J Clin Neurophysiol; Bagić et al., 2020, J Clin Neurophysiol).

### Conclusions That Cannot Be Drawn from MEG Alone

In a BCI context, the following statements amount to conflating the transduction layer, modeling layer, and functional layer; any one of them entering system design will be amplified into a wrong constraint.

- "Seeing a magnetic-field peak means an action potential of some neuron has been recorded."
- "The brightest voxel in a source map is the sole anatomical center of some mental function."
- "High coherence between two regions proves a direct structural connection, directed information flow, or causal influence."
- "The source model of one epileptiform discharge is the complete seizure onset zone or the optimal surgical resection boundary."
- "SQUID and OPM detect the same events, so all clinical devices are equivalent in all diseases."
- "MEG has high temporal resolution, therefore spatial localization must reach the smallest pixel/grid size shown in the brain map."

These statements confuse direct magnetic-field signals, model-derived source distributions, and higher-level functional/causal hypotheses (Gross et al., 2013, Neuroimage; Baillet, 2017, Nat Neurosci).

## Spatial and Temporal Scales and Applicable Populations

These scales directly determine the feasibility of BCI paradigms and the achievable information-transfer ceiling: temporal scales support judgments of feasibility for rapid sequence tasks, spatial scales limit the number of resolvable targets, and the applicable population limits subject recruitment and scenario deployment.

| Dimension | Typical research capability | Important boundaries |
| --- | --- | --- |
| Temporal | Can observe fast evoked fields, ongoing brain oscillations, and task-related rapid changes | The raw sensor sampling interval does not equal the absolute temporal precision of neural source events; stimulus synchronization, filtering, and averaging introduce error (Gross et al., 2013, Neuroimage) |
| Spatial | Multiple sensors around the head acquire magnetic fields; combined with MRI and inverse solutions, some cortical or deep sources can be estimated | Spatial precision does not equal sensor spacing or source-map grid size; head models, orientation, and noise affect localization (Ahlfors et al., 2010, Brain Topogr) |
| Applicable populations | Adults; children and some subjects who find it hard to stay still, when the corresponding equipment/protocol is available | Head-shape matching, behavioral state, movement, and implants limit actual data quality (Feys et al., 2022, Radiology; Edgar et al., 2026, Psychophysiology) |
| Coverage and depth | Whole-head SQUID or multi-sensor OPM arrays, local on-scalp measurement | The local advantage of on-scalp OPM cannot replace missing coverage of brain regions; deep and some oriented sources are weak (Ren et al., 2025, Neuroimage) |
| Main physiological scale | Extracranial magnetic fields generated by synchronous currents of larger neural populations | Cannot be directly interchanged with single-channel currents, membrane voltage, Ca²⁺ fluorescence, or BOLD (Hämäläinen et al., 1993, Rev Mod Phys) |
| Experimental samples | Usable for task experiments in healthy people, studies of brain rhythms, and specific clinical uses | Extrapolation of conclusions depends on sample, instrumentation, and processing pipeline; technical feasibility differs from clinical efficacy evidence (Bagić et al., 2011, J Clin Neurophysiol) |

**Do not use unconditional claims such as "MEG spatial resolution is fixed at X millimeters" or "temporal resolution necessarily equals the sampling interval"**. Classic reviews have estimated the localization capability achievable for ideal, favorable cortical sources, but such conditional results cannot be turned into a uniform promise applicable to all brain regions, depths, and algorithms (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci).

## Quality Control and Typical Artifacts

In an online closed-loop BCI, the cost of artifacts is not "dirty data" but "a contaminated control law": the closer to real time, the less room for retrospective rejection, so the artifact types below are addressed in order of their severity of disruption to the closed loop.

### 1. Environmental Magnetic Interference, Magnetic Materials, and Device Calibration

Environmental magnetic interference is the first constraint encountered at the BCI deployment stage: traffic, power lines, elevators, mobile phones, metal objects, implanted devices, or stimulators can produce strong interference. SQUID systems usually require a magnetically shielded room, background-noise auditing, and sensor calibration; OPM also needs attention to residual magnetic fields, gradients, zero-field control, operating-point drift, and channel crosstalk (Taulu & Kajola, 2005, J Appl Phys; Tierney et al., 2019, Neuroimage; Burgess, 2020, J Clin Neurophysiol).

**Check**: record the empty-room magnetic-field spectrum, bad channels, magnetic-field nulling, and device status; compare sensor data before and after denoising. Treating "the hardware can record under motion" as "it can already detach from any shielded environment" is an unsupported extrapolation.

### 2. Head-Position Changes, Array Geometry, and OPM Motion Artifacts

Head-position drift in an online BCI simultaneously changes the decoder's input distribution and the lead-field, making it one of the hardest drifts to compensate in closed loop: in a fixed SQUID system, head motion changes the true source-to-sensor distance and orientation; in a head-following OPM system, although sensors stay close to the head, they may still generate motion-related signals by crossing residual field gradients. Head position and sensor-orientation errors can both affect lead-field computation and the inverse solution (Boto et al., 2018, Nature; Larson & Taulu, 2017, Brain Topogr; Feys et al., 2022, Radiology).

**Check**: record head position or signals from which head motion can be reconstructed throughout the task; report co-registration error of MRI, head shape, sensor coordinates, and orientation, and perform sensitivity analysis of geometric assumptions when necessary.

### 3. Eye Movements, Magnetocardiograms, Muscle, and High-Frequency Spurious Signals

The most dangerous aspect of these artifacts in BCI is that they are time-locked to the task and can be learned by the decoder as "intention": blinking, eye movements, heartbeat, masseter/facial muscle activity, respiration, and stimulation devices can produce time-locked magnetic activity that looks like brain signals; in particular, high-frequency muscle activity should not be interpreted as intracranial γ oscillations without checking (Burgess, 2020, J Clin Neurophysiol).

**Check**: collect applicable EOG, ECG, or behavioral/eye-tracking data; inspect spectra, time series, component topographies, and blank stimuli; report which independent components were removed; do not assume ICA automatically provides an objective "clean brain signal".

### 4. SSS/tSSS, Projection Denoising, and Over-Correction

In BCI, denoising is a processing step that changes the feature distribution, and over-correction can remove usable information along with the artifacts: spatial separation methods can suppress distant or nearby noise when sensor geometry and electromagnetic boundary conditions hold, and the spatiotemporal extension also exploits statistical information; these methods cannot guarantee lossless recovery of true brain signals across all arrays, artifacts, and low-SNR conditions (Taulu & Kajola, 2005, J Appl Phys; Taulu & Simola, 2006, Phys Med Biol).

**Check**: retain waveforms, spectra, and key experimental effects before and after correction. Severe artifacts should not be considered recovered merely because software can compute a clean-looking image.

### 5. Inverse-Solution Bias, Depth Bias, and Multi-Source Mixing

This class of bias turns directly into systematic decoder error and cannot be eliminated by adding more trials: minimum-norm methods, ECDs, and beamformers have different priors; correlated sources can make spatial filters fail, and distant or unfavorably oriented sources are easily underestimated. Similar hotspots from different algorithms do not mean their error sources are independent (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Van Veen et al., 1997, IEEE Trans Biomed Eng).

**Check**: state the MRI head model, cortical grid, source orientation and depth weighting, noise covariance, regularization, and experimental task; report localization uncertainty using simulations or alternative parameters.

### 6. Zero-Lag Spurious Correlation and Fragility of Functional Connectivity

If connectivity features are used as control variables in a BCI, zero-lag leakage will mistake "a copy of the same source" for "coordination of two brain regions": the same true source may leak into multiple estimated sources, forming a seemingly connected network graph. Imaginary coherence and multivariate symmetric orthogonalization can handle some zero-lag mixing, but their mathematical assumptions may remove genuine zero-phase interactions and cannot eliminate all common causes (Nolte et al., 2004, Clin Neurophysiol; Colclough et al., 2015, Neuroimage).

A study comparing several MEG resting-state connectivity metrics in public data found pronounced differences in the test–retest performance of network metrics; some apparently stable results may contain stable leakage, while some phase metrics designed to guard against leakage have low reliability (Colclough et al., 2016, Neuroimage).

**Check**: report the brain atlas, frequency band, time window, spatial leakage correction, statistical control, and sensitivity to multiple metrics; a single thick connectivity edge cannot be used to infer causal communication.

### 7. Multiple Comparisons, Post Hoc Peak Selection, and Level of Independent Samples

In BCI evaluation, this point determines whether offline metrics can represent online performance: MEG covers channels, time, and frequency simultaneously, making large numbers of statistical tests likely. Cluster permutation tests can control multiple comparisons under appropriate design, exchangeability assumptions, and statistical implementation; however, the boundary of a significant cluster is not the exact onset/offset time or brain-region boundary where the effect truly occurs (Maris & Oostenveld, 2007, J Neurosci Methods).

**Check**: report the hierarchy of trials and subjects, bad-trial exclusion criteria, pre-specified analysis-window rules, and an independent validation set; avoid treating trials as independent participants and selecting significant time windows post hoc.

### 8. Diagnostic Controls and False Equivalence in Cross-Device Evaluation

Device-comparison conclusions are the most easily misused in BCI device selection, so they must be read together with the subjects and recording conditions: the 2022 small-sample pediatric study of OPM and SQUID differed in sensor coverage, brain–sensor distance, and head-motion conditions, so amplitude, signal-to-noise ratio, and clinical localization capability cannot be collapsed into one "better" score (Feys et al., 2022, Radiology).

A 2025 patient comparison study observed similar interictal epileptiform discharge detection and source localization, with OPM showing better performance on some measures in its configuration; however, **agreement with SQUID is not an independent intracranial localization/postoperative outcome gold standard**, and manufacturer conflicts of interest as well as the population and device scope must be assessed (Ren et al., 2025, Neuroimage).

### Minimum Auditable Data Package

What enables a BCI system to reproduce an online result is precisely this set of records rather than the software itself: raw continuous sensor data, stimulus and synchronization timestamps, instrument and sensor configuration, empty-room noise, coordinate co-registration, head position, bad channels, artifact annotations, SSS/ICA settings, filtering and sampling parameters, raw and corrected traces, individual anatomical models, source estimates and regularization parameters, analysis-script versions, numbers of subjects and trials, and exclusion rules. Software platforms provide convenience, not automatic reproducibility (Oostenveld et al., 2011, Comput Intell Neurosci; Tadel et al., 2011, Comput Intell Neurosci; Gramfort et al., 2014, Neuroimage; Niso et al., 2018, Sci Data).

## Representative Experiments or Applications

The following evidence determines the extent to which BCI can cite MEG: each item notes subject type, recording conditions, and task, because BCI design can inherit only the conclusions that match its own conditions.

### 1. Early Direct Recording of Neuromagnetic Signals

From a BCI perspective, this evidence shows only that transduction is feasible, not that decoding is: Cohen used superconducting magnetic sensors to record magnetic signals related to spontaneous human brain activity, demonstrating that highly sensitive non-invasive neuromagnetic recording is feasible; subsequent electromagnetic field theory and multichannel array development formed the basis of SQUID-MEG research (Cohen, 1972, Science; Hämäläinen et al., 1993, Rev Mod Phys).

**Evidence boundary**: that magnetic fields are measurable does not mean modern whole-brain source localization capability existed at the time, nor can the signal be directly decomposed into discharges of specific cells.

### 2. Joint Constraints of EEG, MEG, and MRI

For BCI decoders, this item means source-space features must first be tied to individual anatomy: early studies based on MRI cortical geometry and current-source models proposed constraining electromagnetic sources with anatomical information; minimum-norm and beamforming further advanced modeling from sensor waveforms to candidate cortical locations (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Van Veen et al., 1997, IEEE Trans Biomed Eng).

**Evidence boundary**: forward models and regularization make additional assumptions about the inverse problem; they are not "proof that the source truly lies at some highlighted pixel".

### 3. Oscillatory Power, Dynamic Coherence, and Resting-State Networks

Rhythmic power and source-space coherence are quantities that can enter a BCI feature set, but they come from offline modeling rather than online control: DICS combines source-space beamforming with rhythm coherence analysis. Subsequent MEG resting-state network studies showed spatial organization similar to some fMRI networks, and provided observations at an independent temporal scale for studying neuromagnetic rhythms and brain-network dynamics (Gross et al., 2001, PNAS; Brookes et al., 2011, PNAS; Hipp et al., 2012, Nat Neurosci).

**Evidence boundary**: similar network patterns do not mean the same physical signals or direction of information flow; source leakage may bias seemingly strongly connected networks (Colclough et al., 2015, Neuroimage; Colclough et al., 2016, Neuroimage).

### 4. Epileptic Discharges and Preoperative Adjunctive Source Localization

The significance of this clinical evidence line for BCI is "source localization is usable but not a gold standard," and it constrains the validation standard of clinical BCI: Sutherling et al. compared MEG with intracranial recordings or other localization evidence in some clinical epilepsy cases, showing the potential clinical value of magnetic source measurement; clinical societies subsequently developed standards for spontaneous brain activity recording, preoperative functional mapping, and reporting (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2011, J Clin Neurophysiol; Burgess et al., 2011, J Clin Neurophysiol).

Clinical compendia list several preoperative situations in which MEG may appropriately be considered, but they are guideline-level/case-based evidence syntheses, not the conclusion of a randomized trial that "MEG improves outcomes in all epilepsy cases" (Bagić et al., 2020, J Clin Neurophysiol).

**Evidence boundary**: a magnetic dipole cluster of an epileptiform discharge does not necessarily equal the seizure onset zone or the optimal resection boundary.

### 5. Language Task-Related Cortical Mapping

If language BCI cites MEG, it can cite only the level "task-related activity can be localized," not "functional necessity": researchers used MEG language tasks to assess language-dominant hemisphere in some patients and compared the results with other clinical localization methods, providing supplementary information for preoperative planning related to epilepsy or brain injury (Papanicolaou et al., 2004, J Neurosurg; Burgess et al., 2011, J Clin Neurophysiol).

**Evidence boundary**: the location of task-related activity, language dominance, and functional necessity suggested by direct electrical stimulation are distinct concepts; MEG activation maps cannot be used directly to determine resection margins.

### 6. OPM-MEG Extends Recording under Natural Movement Conditions

This route is the most relevant advance for bringing MEG into BCI scenarios, but what it relaxes is the movement constraint, not the environmental constraint: combining wearable sensors with residual-field compensation allowed interpretable neuromagnetic signals to be observed while subjects made natural head movements of some amplitude, demonstrating an experimental protocol different from fixed SQUID helmets (Boto et al., 2018, Nature; Tierney et al., 2019, Neuroimage).

**Evidence boundary**: this technical demonstration took place in a specific facility and environment with magnetic-field control; it cannot be generalized to unconstrained use in any outdoor or high-magnetic-noise environment.

### 7. Empirical Comparison of OPM and Established SQUID in Children

For BCI device selection, these two studies provide "comparability in a specific patient sample and a specific configuration," not general equivalence: a 2022 single-center clinical feasibility study compared OPM and SQUID for detecting interictal epileptiform discharges and estimating sources in **five school-aged children with epilepsy**. The results of the two were generally similar in this small sample, but sensor number/coverage, brain–sensor distance, and head-motion conditions differed (Feys et al., 2022, Radiology).

A separate 2025 comparison study in **46 patients with epilepsy** showed that the two devices were generally consistent in detecting interictal epileptiform discharges and in sublobar-level source localization, with OPM showing higher amplitude and signal-to-noise performance on some measures in that specific equipment configuration (Ren et al., 2025, Neuroimage).

**Evidence boundary**: the latter study is a patient device comparison, not an independent gold standard of intracranial electrodes/postoperative outcomes. The two studies differ in personnel, equipment, coverage, and statistical design, and cannot be directly combined into a single clinical accuracy.

### 8. New Developments in 2026: Pediatric Outlook and Simultaneous OPM–fNIRS Recording

Two developments in 2026 correspond to the two BCI design threads of applicable population and multimodal integration: the 2026 pediatric research community proposed directions for the advantages and disadvantages of SQUID versus OPM, fitting across head shapes of different ages, and source-localization standards. This is an **expert prospective review**, and must not be misreported as a completed independent clinical trial (Edgar et al., 2026, Psychophysiology).

In the same year, another original engineering and human study demonstrated that magnetically compatible design allows simultaneous acquisition of OPM-MEG and fiberless fNIRS sensory-evoked responses, facilitating comparison of neuromagnetic activity and hemodynamic measures within a shared task (Yang et al., 2026, Neuroimage).

**Evidence boundary**: this simultaneous observation proves the feasibility of system integration; it does not mean that neuromagnetic and hemodynamic signals are equivalent to each other, much less that a neural-vascular coupling causal direction can be determined merely from recording them together.

## Relation to Other Methods

In BCI modality selection, MEG rarely appears as the sole modality; it more often plays the role of "a high temporal precision reference and cross-validation," forming a division of labor rather than a substitute relationship with other modalities.

| Related method | Complementarity | Level at which they cannot be directly interchanged |
| --- | --- | --- |
| EEG (electroencephalography) | Both are non-invasive electromagnetic measurements, and can be complementary in source-orientation sensitivity (Ahlfors et al., 2010, Brain Topogr) | EEG measures scalp potentials, MEG measures extracranial magnetic fields; one cannot simply be said to always be more accurate |
| Structural MRI | Provides constraints for individual head models, cortical grids, sensor co-registration, and anatomical interpretation (Dale & Sereno, 1993, J Cogn Neurosci) | MRI anatomical images cannot independently establish the truth of an MEG source solution |
| fMRI (functional magnetic resonance imaging) | Complementary in spatial networks and temporal rhythms; can test macroscopic functional maps (Brookes et al., 2011, PNAS) | BOLD is a blood-oxygenation-related measure, MEG is a neuromagnetic field; they cannot be directly interchanged or converted without a model |
| fNIRS (functional near-infrared spectroscopy) | Magnetically compatible equipment allows simultaneous OPM-MEG and local hemodynamic-related measurement (Yang et al., 2026, Neuroimage) | Simultaneous changes do not imply a shared mechanism or causal direction |
| Intracranial EEG/electrocorticography/SEEG | Can cross-validate candidate epileptogenic source localization when coverage permits (Sutherling et al., 1987, Ann Neurol) | Invasive recording itself has coverage bias and cannot be a complete whole-brain gold standard |
| Voltage clamp/patch clamp | Measure currents or potentials at the cellular level; help explain the possible physiological sources of MEG | MEG cannot directly infer single-channel conductance, receptor subunits, or single-cell thresholds |
| Calcium imaging | Can observe neuronal/local population calcium signals at another scale | Calcium fluorescence is an optical readout related to ion concentration, not an extracranial neuromagnetic field |
| Transcranial magnetic stimulation (TMS) or electrical stimulation | Intervening in specific neural processes can supply some causal tests | A task-related MEG source does not mean that source has been proven necessary |
| FieldTrip, MNE, Brainstorm | Provide tool implementations for analysis and reproducible workflows (Oostenveld et al., 2011, Comput Intell Neurosci; Tadel et al., 2011, Comput Intell Neurosci; Gramfort et al., 2014, Neuroimage) | Different algorithms/parameters can change conclusions; using software does not equal obtaining independent validation |

## Relation to Brain–Computer Interfaces

MEG corresponds to the front-end signal acquisition stage in a BCI system: it provides millisecond-scale neural activity recordings that can be localized to candidate cortical sources, so it mainly serves as an offline reference for decoder design and feature selection rather than an actual input to an online control loop (Baillet, 2017, Nat Neurosci; Hämäläinen et al., 1993, Rev Mod Phys). The constraints it imposes on downstream design concentrate on recording conditions: subjects need to keep their head stable in a magnetically shielded environment, and head motion must be monitored and compensated; the OPM route relaxes movement restrictions but does not remove environmental requirements (Larson & Taulu, 2017, Brain Topogr; Boto et al., 2018, Nature).

What can be extrapolated to BCI is the conclusions concerning temporal time courses, band power, and evoked responses; such features already have reproducible methodological support in offline analysis (Gross et al., 2013, Neuroimage). What cannot be extrapolated is the inference level of inter-source connectivity direction and clinical epileptogenic-zone localization: the former is limited by spatial leakage and metric reliability, while the latter depends on the patient sample and equipment configuration; existing OPM versus SQUID comparisons report only agreement in small samples or specific configurations, and do not constitute performance evidence for online closed-loop BCI (Colclough et al., 2016, Neuroimage; Feys et al., 2022, Radiology; Ren et al., 2025, Neuroimage).

## Related Nodes

- **Measurement methods**: [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Scalp EEG Recording Technology (EEG)|Scalp EEG Recording Technology (EEG)]], [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Non-electrophysiological Sensors/Optically Pumped Magnetometers (OPM)|Optically Pumped Magnetometers (OPM)]], [[TBF-BCI/EN/Knowledge Nodes/Devices and Hardware/Non-electrophysiological Sensors/SQUID Magnetometers|SQUID Magnetometers]], [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Functional Magnetic Resonance Imaging (fMRI)|Functional Magnetic Resonance Imaging (fMRI)]], [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Functional Near-Infrared Spectroscopy (fNIRS)|Functional Near-Infrared Spectroscopy (fNIRS)]], voltage clamp, [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Calcium Imaging and Optical Voltage Recording|Calcium Imaging and Optical Voltage Recording]], patch clamp, intracranial EEG.
- **Signals and physiology**: postsynaptic currents, pyramidal cells, [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Neural Oscillations|Neural Oscillations]], event-related fields, [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Rhythms and Frequency Bands/G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)|G-009 Neural Oscillation Frequency Bands (Delta, Theta, Alpha, Mu, Beta, Gamma, High Gamma)]], epileptiform discharges, [[TBF-BCI/EN/Knowledge Nodes/Neural Signals/Magnetic, Hemodynamic, and Optical Signals/Magnetoencephalographic (MEG) Signals|Magnetoencephalographic (MEG) Signals]].
- **Models and analysis**: current dipoles, MEG forward problem, brain electromagnetic inverse problem, [[TBF-BCI/EN/Knowledge Nodes/Systems and Products/Non-invasive and Software Platforms/MNE-Python Neural Signal Analysis Platform|MNE-Python Neural Signal Analysis Platform]], LCMV, DICS, signal space separation, spatial leakage, [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Feature Extraction and Representation/Phase and Functional Connectivity Features|Phase and Functional Connectivity Features]], [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/EEG Source Localization|EEG Source Localization]], reproducibility.
- **Applications and networks**: presurgical epilepsy evaluation, language mapping, resting-state brain networks, central executive network.

> The remaining candidate terms in this section do not yet have pages in this library and are kept as plain text.

- EEG source localization: shares the electromagnetic forward/inverse problem framework, but EEG and MEG differ in observables and lead-field matrices.
- Electrode localization and image co-registration: fundamental methods for aligning spatial coordinates with individual anatomy.
  Formal knowledge-base link targets have not yet been confirmed; these are recorded by topic name for now.

## References

The main text uses `(author et al., year, journal abbreviation)`; two authors use `&`. The reference table includes full titles, journal volumes/pages, DOIs, evidence type, and support boundaries. **Original records, computational methods, peer review, practice guidelines, and commentaries/prospects are different levels of evidence**, each noted separately in the table.

| In-text citation | Authors, year, and paper/material title | Journal, volume, pages | DOI/permanent link | Nature of material | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cohen, 1972, Science) | Cohen D. (1972). [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]]: detection of the brain's electrical activity with a superconducting magnetometer. | Science 175(4022):664–666 | [DOI original](https://doi.org/10.1126/science.175.4022.664) | Classic original record | Validates that superconducting magnetic sensors can non-invasively measure human brain magnetic fields; not a validation of modern whole-head source localization capability. |
| (Sutherling et al., 1987, Ann Neurol) | Sutherling WW, Crandall PH, Engel J Jr, Darcey TM, Cahan LD, Barth DS. (1987). The magnetic field of complex partial seizures agrees with intracranial localizations. | Ann Neurol 21(6):548–558 | [DOI original](https://doi.org/10.1002/ana.410210605) | Clinical original study / limited cases | Compares MEG during seizures with intracranial or other localization evidence; small case count, cannot be generalized to all surgical decisions. |
| (Hämäläinen & Sarvas, 1989, IEEE Trans Biomed Eng) | Hämäläinen MS, Sarvas J. (1989). Realistic conductivity geometry model of the human head for interpretation of neuromagnetic data. | IEEE Trans Biomed Eng 36(2):165–171 | [DOI original](https://doi.org/10.1109/10.16463) | Forward modeling / numerical validation | Impact of realistic head conductivity geometry on external magnetic-field computation; a validation under model assumptions. |
| (Dale & Sereno, 1993, J Cogn Neurosci) | Dale AM, Sereno MI. (1993). Improved Localization of Cortical Activity by Combining EEG and MEG with MRI Cortical Surface Reconstruction: A Linear Approach. | J Cogn Neurosci 5(2):162–176 | [DOI original](https://doi.org/10.1162/jocn.1993.5.2.162) | Source modeling method with anatomical constraints | MRI cortical reconstruction aids electromagnetic inverse solutions; imaging constraints do not turn source estimates into direct observations. |
| (Hämäläinen et al., 1993, Rev Mod Phys) | Hämäläinen M, Hari R, Ilmoniemi RJ, Knuutila J, Lounasmaa OV. (1993). [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]]—theory, instrumentation, and applications to noninvasive studies of the working human brain. | Rev Mod Phys 65(2):413–497 | [DOI original](https://doi.org/10.1103/RevModPhys.65.413) | Classic physics and methods review | Neuromagnetic field origins, sensors, forward/inverse problems, and applications; the idealized localization precision therein is conditional. |
| (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput) | Hämäläinen MS, Ilmoniemi RJ. (1994). Interpreting magnetic fields of the brain: minimum norm estimates. | Med Biol Eng Comput 32(1):35–42 | [DOI original](https://doi.org/10.1007/BF02512476) | Original algorithm study / simulation validation | Distributed-source minimum-norm estimation and regularization; there is no unique true neural source location. |
| (Van Veen et al., 1997, IEEE Trans Biomed Eng) | Van Veen BD, van Drongelen W, Yuchtman M, Suzuki A. (1997). Localization of brain electrical activity via linearly constrained minimum variance spatial filtering. | IEEE Trans Biomed Eng 44(9):867–880 | [DOI original](https://doi.org/10.1109/10.623056) | Original spatial filtering method | Basic LCMV beamforming framework; strongly correlated sources can limit its performance. |
| (Mosher et al., 1999, IEEE Trans Biomed Eng) | Mosher JC, Leahy RM, Lewis PS. (1999). EEG and MEG: forward solutions for inverse methods. | IEEE Trans Biomed Eng 46(3):245–259 | [DOI original](https://doi.org/10.1109/10.748978) | Forward-model algorithm / comparative validation | Forward solution of MEG/EEG source models; head model and conductivity assumptions affect the inverse solution. |
| (Gross et al., 2001, PNAS) | Gross J, Kujala J, Hämäläinen M, Timmermann L, Schnitzler A, Salmelin R. (2001). Dynamic imaging of coherent sources: studying neural interactions in the human brain. | PNAS 98(2):694–699 | [DOI original](https://doi.org/10.1073/pnas.98.2.694) | Frequency-domain spatial filtering / original study | DICS method for localizing rhythmic coupling in brain regions; coherence does not prove direct causal transmission. |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, Mari Z, Vorbach S, Hallett M. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clin Neurophysiol 115(10):2292–2307 | [DOI original](https://doi.org/10.1016/j.clinph.2004.04.029) | Computational theory / original EEG example | Imaginary coherence suppresses some spurious connections caused by instantaneous mixing; empirical demonstrations are mainly in EEG and cannot claim to eliminate all MEG bias. |
| (Papanicolaou et al., 2004, J Neurosurg) | Papanicolaou AC, Simos PG, Castillo EM, et al. (2004). Magnetocephalography: a noninvasive alternative to the Wada procedure. | J Neurosurg 100(5):867–876 | [DOI original](https://doi.org/10.3171/jns.2004.100.5.0867) | Preoperative language localization comparison study | Compares MEG language-dominant hemisphere with the Wada test in specific patients; does not replace full assessment of language-function injury risk. |
| (Taulu & Kajola, 2005, J Appl Phys) | Taulu S, Kajola M. (2005). Presentation of electromagnetic multichannel data: the signal space separation method. | J Appl Phys 97(12):124905 | [DOI original](https://doi.org/10.1063/1.1935742) | Electromagnetic spatial separation algorithm | SSS expresses internal and external spatial fields in different bases; depends on array geometry and mathematical assumptions. |
| (Taulu & Simola, 2006, Phys Med Biol) | Taulu S, Simola J. (2006). Spatiotemporal signal space separation method for rejecting nearby interference in MEG measurements. | Phys Med Biol 51(7):1759–1768 | [DOI original](https://doi.org/10.1088/0031-9155/51/7/008) | Original denoising method / experimental demonstration | Interference suppression by spatiotemporal SSS; effects on genuine neural signals must be examined. |
| (Maris & Oostenveld, 2007, J Neurosci Methods) | Maris E, Oostenveld R. (2007). Nonparametric statistical testing of EEG- and MEG-data. | J Neurosci Methods 164(1):177–190 | [DOI original](https://doi.org/10.1016/j.jneumeth.2007.03.024) | Nonparametric statistical method | Cluster permutation and multiple-comparison control; significant cluster boundaries should not be directly interpreted as the precise effect extent. |
| (Schoffelen & Gross, 2009, Hum Brain Mapp) | Schoffelen JM, Gross J. (2009). Source connectivity analysis with MEG and EEG. | Hum Brain Mapp 30(6):1857–1865 | [DOI original](https://doi.org/10.1002/hbm.20745) | Review of source-connectivity methods | Explains electromagnetic source-connectivity inference and spatial mixing issues; not a direct observation of network structure. |
| (Ahlfors et al., 2010, Brain Topogr) | Ahlfors SP, Han J, Belliveau JW, Hämäläinen MS. (2010). Sensitivity of MEG and EEG to source orientation. | Brain Topogr 23(3):227–232 | [DOI original](https://doi.org/10.1007/s10548-010-0154-x) | Quantitative simulation with realistic head model | Different sensitivity of MEG and EEG to source orientation; not a fixed threshold identical across all brain regions. |
| (Bagić et al., 2011, J Clin Neurophysiol) | Bagić AI, Knowlton RC, Rose DF, Ebersole JS. (2011). American Clinical [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] Society Clinical Practice Guideline 1: recording and analysis of spontaneous cerebral activity. | J Clin Neurophysiol 28(4):348–354 | [DOI original](https://doi.org/10.1097/WNP.0b013e3182272fed) | Clinical society practice guideline | Recommendations for recording and analyzing spontaneous MEG; a standard, not a causal trial in all clinical patients. |
| (Brookes et al., 2011, PNAS) | Brookes MJ, Woolrich M, Luckhoo H, et al. (2011). Investigating the electrophysiological basis of resting state networks using magnetoencephalography. | PNAS 108(40):16783–16788 | [DOI original](https://doi.org/10.1073/pnas.1112685108) | Original electromagnetic study of resting-state networks | Shows magnetic-field amplitude networks similar to some macroscopic network organization; connectivity is not structural or causal evidence. |
| (Burgess et al., 2011, J Clin Neurophysiol) | Burgess RC, Funke ME, Bowyer SM, Lewine JD, Kirsch HE, Bagić AI. (2011). American Clinical [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] Society Clinical Practice Guideline 2: presurgical functional brain mapping using magnetic evoked fields. | J Clin Neurophysiol 28(4):355–361 | [DOI original](https://doi.org/10.1097/WNP.0b013e3182272ffe) | Clinical society practice guideline | Operational recommendations for presurgical functional mapping with magnetic evoked fields; must be combined with individual clinical evidence. |
| (Oostenveld et al., 2011, Comput Intell Neurosci) | Oostenveld R, Fries P, Maris E, Schoffelen JM. (2011). FieldTrip: open source software for advanced analysis of MEG, EEG, and invasive electrophysiological data. | Comput Intell Neurosci 2011:156869 | [DOI original](https://doi.org/10.1155/2011/156869) | Open analysis software / workflow paper | Time-frequency, source estimation, and statistical tools; using the tools does not guarantee a particular inference is trustworthy. |
| (Tadel et al., 2011, Comput Intell Neurosci) | Tadel F, Baillet S, Mosher JC, Pantazis D, Leahy RM. (2011). Brainstorm: a user-friendly application for MEG/EEG analysis. | Comput Intell Neurosci 2011:879716 | [DOI original](https://doi.org/10.1155/2011/879716) | Open analysis software / workflow paper | Joint visualization and source modeling of MEG/EEG and MRI; algorithm parameters should be saved for review. |
| (Hipp et al., 2012, Nat Neurosci) | Hipp JF, Hawellek DJ, Corbetta M, Siegel M, Engel AK. (2012). Large-scale cortical correlation structure of spontaneous oscillatory activity. | Nat Neurosci 15:884–890 | [DOI original](https://doi.org/10.1038/nn.3101) | Original source-space experiment and orthogonalization method | Shows band-specific spatial statistical correlations in resting state; orthogonalization excludes some zero-lag interactions. |
| (Gross et al., 2013, Neuroimage) | Gross J, Baillet S, Barnes GR, et al. (2013). Good practice for conducting and reporting MEG research. | Neuroimage 65:349–363 | [DOI original](https://doi.org/10.1016/j.neuroimage.2012.10.001) | Research reporting standards / expert consensus | Recommendations for experimental design, analysis quality, and reporting; do not replace independent validation of experimental results. |
| (Gramfort et al., 2014, Neuroimage) | Gramfort A, Luessi M, Larson E, et al. (2014). MNE software for processing MEG and EEG data. | Neuroimage 86:446–460 | [DOI original](https://doi.org/10.1016/j.neuroimage.2013.10.027) | Original paper on analysis software and workflows | Open-source modeling, visualization, and signal processing; software version and data selection still affect conclusions. |
| (Colclough et al., 2015, Neuroimage) | Colclough GL, Brookes MJ, Smith SM, Woolrich MW. (2015). A symmetric multivariate leakage correction for MEG connectomes. | Neuroimage 117:439–448 | [DOI original](https://doi.org/10.1016/j.neuroimage.2015.03.071) | Numerical simulation + method testing on real data | Multivariate symmetric orthogonalization reduces some source leakage; genuine zero-phase interactions may be harmed. |
| (Colclough et al., 2016, Neuroimage) | Colclough GL, Woolrich MW, Tewarie PK, Brookes MJ, Quinn AJ, Smith SM. (2016). How reliable are MEG resting-state connectivity metrics? | Neuroimage 138:284–293 | [DOI original](https://doi.org/10.1016/j.neuroimage.2016.05.070) | Public-data test–retest benchmark | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] of multiple connectivity metrics and source-leakage limitations; depends on metric, data, and model. |
| (Baillet, 2017, Nat Neurosci) | Baillet S. (2017). [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] for brain electrophysiology and imaging. | Nat Neurosci 20:327–339 | [DOI original](https://doi.org/10.1038/nn.4504) | Review of modern methods | Summarizes source time series, spatial localization, oscillatory networks, and technical challenges; cannot replace specific experiments. |
| (Larson & Taulu, 2017, Brain Topogr) | Larson E, Taulu S. (2017). The Importance of Properly Compensating for Head Movements During MEG Acquisition Across Different Age Groups. | Brain Topogr 30(2):172–181 | [DOI original](https://doi.org/10.1007/s10548-016-0523-1) | Methodological study of head-motion effects | Head motion in subjects of different ages and the importance of compensation; no single compensation scheme can fix all displacements. |
| (Boto et al., 2018, Nature) | Boto E, Holmes N, Leggett J, et al. (2018). Moving magnetoencephalography towards real-world applications with a wearable system. | Nature 555:657–661 | [DOI original](https://doi.org/10.1038/nature26147) | Original human study of wearable OPM | Feasibility of natural head movement and neuromagnetic recording under magnetic-field nulling; not a validation of shielding-free use in arbitrary environments. |
| (Niso et al., 2018, Sci Data) | Niso G, Gorgolewski KJ, Bock E, et al. (2018). MEG-BIDS, the brain imaging data structure extended to magnetoencephalography. | Sci Data 5:180110 | [DOI original](https://doi.org/10.1038/sdata.2018.110) | Data structure standard / research infrastructure | Standards for organizing and sharing MEG data and metadata; a uniform format cannot replace data quality control. |
| (Tierney et al., 2019, Neuroimage) | Tierney TM, Holmes N, Mellor S, et al. (2019). Optically pumped magnetometers: from quantum origins to multi-channel magnetoencephalography. | Neuroimage 199:598–608 | [DOI original](https://doi.org/10.1016/j.neuroimage.2019.05.063) | Review of sensor physics and systems | OPM bandwidth, cross-talk, sensitivity, and system trade-offs; a hardware review is not a large-scale clinical replication. |
| (Bagić et al., 2020, J Clin Neurophysiol) | Bagić AI, Funke ME, Kirsch HE, Tenney JR, Zillgitt AJ, Burgess RC. (2020). The 10 Common Evidence-Supported Indications for MEG in Epilepsy Surgery: An Illustrated Compendium. | J Clin Neurophysiol 37(6):483–497 | [DOI original](https://doi.org/10.1097/WNP.0000000000000726) | Invited review / case and practice illustration | Ten clinical situations in which preoperative MEG may be considered; not a single diagnostic accuracy figure or randomized outcome trial. |
| (Burgess, 2020, J Clin Neurophysiol) | Burgess RC. (2020). Recognizing and Correcting MEG Artifacts. | J Clin Neurophysiol 37(6):508–517 | [DOI original](https://doi.org/10.1097/WNP.0000000000000699) | Clinical methods review | Handling environmental, man-made, cardiac, ocular, and equipment interference; no universal filtering method guarantees losslessness. |
| (Feys et al., 2022, Radiology) | Feys O, Corvilain P, Aeby A, et al. (2022). On-Scalp Optically Pumped Magnetometers versus Cryogenic [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] for Diagnostic Evaluation of Epilepsy in School-aged Children. | Radiology 304(2):429–434 | [DOI original](https://doi.org/10.1148/radiol.212453) | Single-center prospective pediatric device comparison | Comparison of epileptiform discharges and source localization in 5 children; small scale, with inconsistent coverage and movement conditions. |
| (Ren et al., 2025, Neuroimage) | Ren J, Ding M, Peng Y, et al. (2025). A comparative study on the detection and localization of interictal epileptiform discharges in magnetoencephalography using optically pumped magnetometers versus superconducting quantum interference devices. | Neuroimage 312:121232 | [DOI original](https://doi.org/10.1016/j.neuroimage.2025.121232) | Direct device comparison in a patient group | OPM/SQUID detection and localization generally similar in 46 patients; cross-device agreement does not equal an independent clinical gold standard. |
| (Edgar et al., 2026, Psychophysiology) | Edgar JC, Wilson TW, Taulu S, et al. (2026). Revolutionizing Pediatric Neurophysiology With [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]]. | Psychophysiology 63(4):e70262 | [DOI original](https://doi.org/10.1111/psyp.70262) | Cross-team pediatric expert prospective review | Potential and technical agenda for pediatric SQUID/OPM research; generated no new patient data. |
| (Yang et al., 2026, Neuroimage) | Yang R, Ru X, Song J, Zhao Y, Fan B, Na S, Gao JH. (2026). Magnetically compatible and fiberless fNIRS enables simultaneous multimodal imaging with optically pumped magnetometer MEG. | Neuroimage 338:122133 | [DOI original](https://doi.org/10.1016/j.neuroimage.2026.122133) | Magnetically compatible engineering and original human measurements | Simultaneous OPM-MEG and fiberless fNIRS during a sensory task is feasible; not a complete validation of the causal neurovascular coupling mechanism. |
| (Hari et al., 2018, Clin Neurophysiol) | Hari R et al. IFCN-endorsed practical guidelines for clinical magnetoencephalography (MEG) | 129(8):1720–1747 | <https://doi.org/10.1016/j.clinph.2018.03.042> | Professional guideline | Abstract and searchable full-text excerpts; observables, SQUID, gradiometers, and head-position control; not verified section by section |
| (Michel & Brunet, 2019, Front Neurol) | Michel CM, Brunet D. EEG Source Imaging: A Practical Review of the Analysis Steps | 10:325 | <https://doi.org/10.3389/fneur.2019.00325> | Methods review | Verified main text; electromagnetic inverse problem and estimation boundaries |
| (Mellinger et al., 2007, Neuroimage) | Mellinger J et al. An MEG-based brain-computer interface (BCI) | 36(3):581–593 | <https://doi.org/10.1016/j.neuroimage.2007.03.019> | Original study | [Author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC2017111/) searchable full-text excerpts; control-related rhythms and source interpretation; full experiment to be verified |
| (Boto et al., 2018, Nature) | Boto E et al. Moving magnetoencephalography towards real-world applications with a wearable system | 555:657–661 | <https://doi.org/10.1038/nature26147> | Original study | Publisher abstract and supplementary-material list; wearable OPM and background-field control |

### Levels of Evidence and Open Questions

- **Highly robust basic measurement principles**: SQUID or OPM can measure magnetic fields around the head arising from neural population currents; the electromagnetic basis and temporal-dynamic advantages of MEG have sustained physical, instrumental, and original experimental support (Cohen, 1972, Science; Hämäläinen et al., 1993, Rev Mod Phys; Boto et al., 2018, Nature).

- **Estimates with strong methodological-theoretical support but model dependence**: head models, dipoles, MNE, and beamforming can yield interpretable candidate sources, but the solution is not unique, and orientation, depth, and source correlation affect error (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Ahlfors et al., 2010, Brain Topogr).

- **Network evidence that cannot treat correlation as causation**: source leakage can create spurious connectivity, and repeatability of connectivity metrics is inconsistent; leakage correction and counterexamples must be disclosed (Colclough et al., 2015, Neuroimage; Colclough et al., 2016, Neuroimage).

- **Clinical significance established but extrapolation limited**: MEG source localization in some epilepsy patients can aid multidisciplinary preoperative evaluation; guideline opinions and patient comparison studies do not mean all patients derive direct surgical benefit (Bagić et al., 2020, J Clin Neurophysiol; Ren et al., 2025, Neuroimage).

- **The new OPM route has reached patient comparison studies, but standardization still varies**: the 2018 human wearable technology demonstration, the 2022 small pediatric study, the 2025 larger patient cohort, and the 2026 new multimodal integration respectively support the **different** propositions of "feasible during movement, fitting in children, clinical device agreement, and cross-modal co-recording"; they cannot be double-counted as the same independent clinical validation (Boto et al., 2018, Nature; Feys et al., 2022, Radiology; Ren et al., 2025, Neuroimage; Yang et al., 2026, Neuroimage).

- [ ] Have professionals confirm the clinical passages: the inference hierarchy among epileptiform magnetic sources, estimated epileptogenic zones, and clinical decisions; this draft does not provide individual medical advice.

- [ ] Verify manufacturer conflict-of-interest disclosures for the 2025 device comparison and the formal volume/issue of the 2026 study; the DOIs above can be used directly for permanent verification.

## Position Within the Library and Sources

- The entire main text of this page was copied from the Brain Science Forest (TBF) page: `forAccess/03_方法与模型轴/神经活动测量/脑磁图.md` (2026-12-07, Phase 2 1:1 correspondence replacement, blueprint entry `M-006`).
- Determination and handling records are in: 帮助文档/二阶段⟲重叠核对台账.md.

---

> ## Incremental Supplement (originally the "Magnetoencephalography Recording (MEG)\_Delivered" file, agent: GPT-6.2)
>
> This section is an independent write-up of another version; the parts shared with the text above corroborate each other, while differences are retained side by side for cross-checking.

> **In one sentence:** [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography|Magnetoencephalography]] (MEG) records the faint magnetic fields outside the head produced by activity related to neural currents in the brain, providing non-invasive measurements for millisecond-scale brain activity research and brain-source estimation (Hari et al., 2018, Clin Neurophysiol).

## Quick Understanding

MEG sensors do not primarily work by measuring scalp potential differences; they measure magnetic fields or spatial variations of magnetic fields. They can record evoked responses, spontaneous rhythms, and task-related activity. Similar to EEG, MEG sensor data cannot directly tell researchers the true current in each brain region; source localization requires anatomical information and electromagnetic models (Hari et al., 2018, Clin Neurophysiol; Michel & Brunet, 2019, Front Neurol).

## Method Goals and Applicable Conditions

Inputs are data acquired by the magnetic sensor array, device geometry and calibration information, head position, and event time markers; anatomical source estimation also requires individual structural MRI or an explicitly stated alternative head model. Outputs are magnetic-field or gradient time series, evoked responses, frequency-domain features, and source estimates when requested.

This node is based on conventional superconducting quantum interference device (SQUID) MEG while also describing the optically pumped magnetometer (OPM) route. Device implementations differ, but both take magnetic-field-related quantities as the observable (Hari et al., 2018, Clin Neurophysiol; Boto et al., 2018, Nature).

## Basic Principles

### Magnetic Fields and Neural Currents

MEG signals are related to the intracranial current distribution and the head's electromagnetic geometry. For a fixed head position, a given source space, and a linear forward model, a unified matrix representation can be used:

$$
\mathbf b(t)=G_{\mathrm{MEG}}\mathbf q(t)+\boldsymbol\eta(t)
$$

where $\mathbf b(t)$ is the sensor observation vector, $\mathbf q(t)$ is the current dipole-moment coefficient under the chosen source model (with units A·m when using dipole moments), $G_{\mathrm{MEG}}$ is the magnetic lead-field matrix, and $\boldsymbol\eta$ is noise and unmodeled components.

The physical quantity of magnetometer channels is usually T, which may be expressed in fT; the magnetic-field gradient defined per unit length is T/m, which may be expressed in fT/cm, etc. The specific data convention of gradiometers depends on device calibration and sensor structure; amplitudes in different units cannot be mixed directly.

The source distribution is a model estimate rather than a direct sensor reading. Different source distributions may produce identical or hard-to-distinguish external fields, so source localization must introduce constraints (Michel & Brunet, 2019, Front Neurol).

### Sensors and Device Forms

Conventional SQUID MEG uses magnetically sensitive devices operating at cryogenic temperatures, and may be equipped with magnetometers, axial or planar gradiometers. The system needs to control environmental magnetic interference and record the relative positions of the head and sensor array (Hari et al., 2018, Clin Neurophysiol).

The OPM route can bring magnetic sensors close to the head surface and form wearable arrays. Boto et al. demonstrated a wearable experimental system with background magnetic-field control; this does not mean all OPM devices can record without constraints in ordinary environments (Boto et al., 2018, Nature).

## Implementation Workflow and Key Parameters

The following recording workflow is organized based on the IFCN guidelines and OPM research:

1. Configure sensors and event synchronization according to the task, target region, and device type.
2. Check environmental magnetic interference, sensor status, and head position.
3. Acquire raw MEG data, synchronizing EOG, ECG, behavioral, or stimulus information as needed.
4. Identify bad channels, external magnetic interference, and physiological artifacts, and record the denoising methods used.
5. Extract evoked responses, band activity, or task features; when anatomical localization is needed, perform head-position and MRI co-registration and forward/inverse computation.
6. Save the correspondence among acquisition configuration, processing parameters, data quality, and results.

| Parameter | Unit or recording requirement |
| --- | --- |
| Sensors | SQUID/OPM; type, count, position, orientation |
| Recorded quantity | Magnetic field (T, fT) or gradient quantity as defined by calibration |
| Sampling and bandwidth | Hz; sampling rate, anti-aliasing, and analysis band |
| Environmental control | Shielding, background magnetic-field control, and denoising scheme |
| Head position | Head coordinates, sensor coordinates, and co-registration transform |
| Task and synchronization | Event timestamps, synchronization error, and trial conditions |
| Source analysis (as needed) | Head model, lead-field matrix, inverse method, and regularization |

No uniform thresholds for sensor noise, head-position movement, or sampling rate are prescribed; specific values must correspond to the device and task validation conditions.

## Performance Evaluation and Quality Control

Quality checks should cover environmental magnetic interference, sensor anomalies, head motion, ECG, and eye movements—components unrelated to the target. For systems sensitive to head-position changes, the relative position of the head and array during recording needs to be checked, and the corresponding correction information saved.

It is recommended to report usable sensors, effective trial count, baseline noise, target-signal signal-to-noise ratio, and repeatability separately. Source estimation should also examine model fit and independent validation conditions; a good magnetic-field fit alone cannot prove that the brain-source location is uniquely correct.

MEG magnetometer and gradiometer channels differ in dimensions and noise characteristics, so raw amplitudes cannot be compared during evaluation without conversion. For related recording and head-position control, see the Hari et al. guideline; uniform quality thresholds across devices were not verified in this round.

## Relation to Brain–Computer Interfaces

MEG can use magnetic-field features such as modulatable sensorimotor rhythms for control. Mellinger et al. studied MEG as a BCI input and analyzed the spatial sources of modulated sensorimotor-related signals (Mellinger et al., 2007, Neuroimage).

MEG can serve as an experimental platform for studying non-invasive neural decoding and spatial representation. The requirements of conventional systems for equipment, environment, and head-position conditions, as well as the background magnetic-field control needs of OPM systems, must be considered at deployment; a wearable imaging experiment itself is not equivalent to an already validated everyday BCI system.

## Representative Studies and Reproduction Information

### MEG Brain–Computer Interface

Mellinger et al. published the original MEG BCI study in 2007. Searchable full-text excerpts of the paper report that the study performed source analysis of task-modulated sensorimotor rhythms, with estimated locations in the precentral gyrus for some participants, while other participants' precentral and postcentral gyri could not be distinguished at the available localization precision (Mellinger et al., 2007, Neuroimage).

This record shows that control-related magnetic signals and source interpretation can be combined, but does not mean all participants share the same brain sources. This round did not verify the total sample size, online hit rate, training duration, or the complete feedback protocol item by item, so the related values are left unreported for now.

### Wearable OPM MEG

Boto et al. reported a wearable magnetic measurement system in 2018, using background magnetic-field control to support brain-function recording while subjects engage in certain activities (Boto et al., 2018, Nature). This round verified the publisher abstract and supplementary-material list; the specific movement range, magnetic-field compensation performance, and device reproduction parameters remain to be verified.

This study provides original evidence for the technical route of movable MEG; it is not a dedicated closed-loop BCI clinical trial.

## Applicability Limits and Failure Conditions

Magnetic interference, head motion, and incorrect co-registration may corrupt recordings or source interpretation; sensor type and position affect observational sensitivity. Absence of a detectable magnetic response does not mean the corresponding brain region has no neural activity.

MEG source estimation remains limited by the non-uniqueness of the inverse problem, noise, and head-model error (Hari et al., 2018, Clin Neurophysiol; Michel & Brunet, 2019, Front Neurol). This round did not systematically verify the current specifications, quantitative spatial resolution, or long-term BCI application evidence of new OPM systems, and no cross-system performance ranking is given.

## Related Nodes

- EEG source localization: shares the electromagnetic forward/inverse problem framework, but EEG and MEG differ in observables and lead-field matrices.
- Electrode localization and image co-registration: fundamental methods for aligning spatial coordinates with individual anatomy.

Formal knowledge-base link targets have not yet been confirmed; these are recorded by topic name for now.
