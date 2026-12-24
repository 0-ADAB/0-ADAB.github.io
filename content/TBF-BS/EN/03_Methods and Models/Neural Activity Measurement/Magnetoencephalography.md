---
publish: true
type: method
title: "Magnetoencephalography"
axis: Methods and Models
category: "Neural Activity Measurement"
core: false
description: "Using weak neuromagnetic fields outside the head to study the timing and rhythms of population neural electrical activity; spatial source localization and network inference depend on models, noise control, and cross-method validation."
aliases:
  - Magnetoencephalogram
  - Magnetoencephalography
  - MEG
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Magnetoencephalography

> **In one sentence:** Magnetoencephalography (MEG) uses highly sensitive magnetic sensors to non-invasively record the weak magnetic fields generated around the head by currents in neuronal populations; it is suited to studying rapid temporal processes, rhythms, and conditional spatial source estimates of brain activity; what it directly measures is the magnetic field outside the head, not the action potential of a single neuron.

## Quick Understanding

Synaptic inputs to neurons can give rise to currents on dendrites. When large populations of cortical pyramidal cells with relatively aligned orientations are sufficiently synchronous, the magnetic field produced by their net current may be detected outside the head. MEG places magnetic sensors around the head and, like a "highly sensitive electromagnetic stethoscope," records waveforms of the magnetic field changing over time. Even with very fast sampling, one **cannot directly see specific cells, channels, or brain regions from a single magnetic-field trace** (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci).

MEG recording has two main technical routes: superconducting quantum interference devices (SQUIDs) are usually housed in fixed helmet arrays requiring cryogenic cooling; optically pumped magnetometers (OPMs) can be configured close to the scalp and partly move with the head. The latter has potential for improving fit in children and experiments with natural movement, but still depends on magnetic shielding, residual-field nulling, sensor localization, dynamic range, and signal-to-noise conditions; **"wearable" does not mean "recordable in any environment without shielding"** (Boto et al., 2018, Nature; Tierney et al., 2019, Neuroimage; Edgar et al., 2026, Psychophysiology).

A single task can yield evoked fields, spectra, and rhythm changes at the sensors; reconstructing the magnetic field into cortical activity additionally requires structural MRI, head geometry, and a mathematical inverse solution. Clinically, MEG can aid localization of some epileptiform discharges; the magnetic source location, the epileptogenic zone, and the surgical resection margin are not the same concept (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2020, J Clin Neurophysiol).

**Three important layers of evidence:** (1) the magnetic field measured at the sensor is a direct observation; (2) "the magnetic source lies in a certain brain region" is a model-dependent inverse-problem estimate; (3) "that brain region is responsible for a function or causes a disease" requires independent mechanistic and causal evidence.

## Principles and Experimental Workflow

### Origin of Neuromagnetic Fields and Directional Selectivity

Under common cortical conditions, MEG is especially sensitive to dendritic postsynaptic currents of large populations of pyramidal cells aligned in similar orientations and changing coherently in time; this does not mean the MEG signal is contributed by only one neural process, nor that a single action potential can usually be identified independently from outside the head (Hämäläinen et al., 1993, Rev Mod Phys).

Under an ideal spherical head model, the external magnetic field of a strictly radial current dipole is zero, so MEG is relatively biased toward detecting tangential sources; the real head is not strictly spherical and currents from multiple sources mix, so **"MEG cannot see any radial activity at all" does not hold**. EEG differs from MEG in sensitivity to source orientation and conductivity, and the two are complementary (Hämäläinen & Sarvas, 1989, IEEE Trans Biomed Eng; Ahlfors et al., 2010, Brain Topogr).

### Two Types of Sensor Implementations

| Dimension | SQUID-MEG | OPM-MEG | Boundary that must be stated |
| --- | --- | --- | --- |
| Principle | Cryogenic superconducting magnetic sensing, often with magnetometers and gradiometers | Optically pumped atomic magnetometers, configurable close to the scalp | Sensors measure the same kind of magnetic field, but noise, orientation, and calibration differ (Tierney et al., 2019, Neuroimage) |
| Geometry | Fixed helmet; head shape determines brain–sensor distance | Flexible or custom arrays that can conform to the scalp | Closer may improve local signals, but **closer does not always mean better whole-brain spatial localization** (Feys et al., 2022, Radiology) |
| Operating conditions | Requires cooling, magnetic shielding, and long-term calibration | No liquid-helium superconducting cooling, but usually still needs shielding and residual-field compensation | Equipment cost, maintenance, and workspace vary with the specific system (Boto et al., 2018, Nature) |
| Subject movement | Head motion relative to a fixed array changes geometry | Sensors can move with the head, but residual field gradients still produce artifacts | Allowing some natural movement does not guarantee artifact-free recording for any movement (Feys et al., 2022, Radiology) |
| Validation level | Years of accumulated clinical and methodological standards | Prototypes exist, with direct device comparisons in children and adult patients | Similarity to another device's results is not full validation as a clinical gold standard (Ren et al., 2025, Neuroimage) |

### The Mathematical Inverse Problem from Magnetic Fields to Brain Regions

Under a fixed model, the simplified forward expression for multi-channel magnetic fields is:

$$
\mathbf{b}(t)=\mathbf{L}\mathbf{j}(t)+\boldsymbol{\epsilon}(t)
$$

$\mathbf{b}(t)$ is the sensor reading; $\mathbf{j}(t)$ is the parameter vector of candidate neural source currents; the lead-field matrix $\mathbf{L}$ depends on the sources, head geometry, and sensor positions/orientations; and $\boldsymbol{\epsilon}(t)$ is noise and unmodeled error. Computing the magnetic field from a known current source is the **forward problem**, whereas inferring intracranial sources from the magnetic field is an **ill-posed/underdetermined inverse problem**, i.e. multiple internal configurations can explain the same observations (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Mosher et al., 1999, IEEE Trans Biomed Eng).

| Method | What is typically obtained | Assumptions and risks |
| --- | --- | --- |
| Equivalent current dipole (ECD) | Location, orientation, and strength of a few dipoles | Sources are preset to be relatively focal; a good fit does not guarantee that only one source really exists (Hämäläinen et al., 1993, Rev Mod Phys) |
| Minimum-norm estimate (MNE) and related | Distributed source time courses and hotspots on a cortical mesh | Regularization, noise covariance, source depth, and orientation constraints change the distribution (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput) |
| LCMV/DICS beamforming | Source time courses, power, or coherence estimates at specific locations | Sensitive to covariance, correlated sources, and source geometry; synchronous sources can cancel each other (Van Veen et al., 1997, IEEE Trans Biomed Eng; Gross et al., 2001, PNAS) |
| MRI cortical constraints and individual head models | Make source estimates better match known anatomical morphology | MRI provides geometry, not direct "ground truth" of neural sources (Dale & Sereno, 1993, J Cogn Neurosci) |
| Source-space connectivity analysis | Statistical dependencies/band coupling among time courses of multiple brain regions | Inverse-solution leakage, common input, and common noise can create spurious connections; correlation is not causality (Schoffelen & Gross, 2009, Hum Brain Mapp; Colclough et al., 2015, Neuroimage) |

### Typical Operational and Analysis Chain

1. **Define the task and hypothesis**: determine whether the focus is on evoked fields (ERF), non-phase-locked band power, resting-state networks, or epileptiform discharges; pre-register analysis windows and evidence levels separately (Gross et al., 2013, Neuroimage).
2. **Subject safety and experimental preparation**: verify magnetic objects, implanted devices, eye movements, muscle activity, stimulators, and the shielded-room environment; clinical work should be approved according to institutional practice norms (Burgess, 2020, J Clin Neurophysiol).
3. **Head shape and sensor localization**: record head-position indicators, head/device coordinates, and MRI registration; for OPM also record each sensor's position and sensitivity direction (Tierney et al., 2019, Neuroimage).
4. **Calibration and raw acquisition**: check empty-room background, bad channels, noise, magnetic-field gradients, sampling rate, trigger latency, ECG/EOG, etc.; preserve raw sensor time series (Burgess, 2020, J Clin Neurophysiol).
5. **Auditable denoising**: assess whether signal space separation (SSS), spatiotemporal SSS, independent component analysis, reference channels, etc. mistakenly remove brain signals (Taulu & Kajola, 2005, J Appl Phys; Taulu & Simola, 2006, Phys Med Biol).
6. **Specify the statistical unit**: distinguish subjects, trials, channels, time windows, and frequency bands; handle multiple comparisons and do not work backward from the "most significant hotspot" to infer the full onset and offset times (Maris & Oostenveld, 2007, J Neurosci Methods).
7. **Perform source reconstruction and connectivity analysis**: disclose the head model, source space, orientation constraints, covariance, regularization, and leakage correction; check the sensitivity of results to parameters (Schoffelen & Gross, 2009, Hum Brain Mapp; Gross et al., 2013, Neuroimage).
8. **Cross-method validation**: combine EEG, MRI, behavior, clinical records, and, when necessary, intracranial electrode data; report the uncertainty of source localization rather than giving only a colored brain map (Baillet, 2017, Nat Neurosci; Bagić et al., 2011, J Clin Neurophysiol).

## What Can and Cannot Be Answered

### Relatively Direct Observations

- **When an event appears in the magnetic field detectable at the sensors**: for example changes in evoked fields after a sound, movement-related oscillatory power changes, and differences in magnetic-response latency between conditions; precision is still affected by triggering, sampling, filtering, trial averaging, and signal-to-noise ratio (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci).
- **How neuronal population rhythms in a certain frequency range change**: task-state or resting-state magnetic-field power or phase statistics can be observed; this is not equivalent to measuring the release of a particular neurotransmitter (Brookes et al., 2011, PNAS).
- **Whether epileptiform magnetic discharges occur during a particular clinical recording**: magnetic events and their spatial topology can be quantified and candidate sources estimated under model conditions (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2011, J Clin Neurophysiol).

### Inferences Requiring Additional Modeling, Controls, or Validation

- **Exactly where the brain source is**: MEG source reconstruction is a non-unique inverse problem requiring a head model, source orientation, and regularization; a source estimate located in a certain cortex is not the same as directly measuring a single "responsible neuron" there (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput).
- **Whether deep or radial sources do not exist**: MEG is sensitive to depth and orientation; a negative recording can be due to unobservability rather than biological silence; conditional detection of deep sources cannot be generalized to equal sensitivity everywhere in the brain (Ahlfors et al., 2010, Brain Topogr).
- **Whether two brain regions are truly connected**: signal mixing, source leakage, and common input can create statistical synchronization without a direct connection. The imaginary part of coherency and orthogonalization methods have their uses but can also ignore genuine partially zero-phase interactions (Nolte et al., 2004, Clin Neurophysiol; Colclough et al., 2015, Neuroimage).
- **The clinical epileptogenic zone / language-critical area**: preoperative MEG can have auxiliary value for localization but should be combined with semiology, EEG, MRI, language tasks, and, when necessary, intracranial recordings; surgical resection margins cannot be decided directly from a single magnetic dipole (Papanicolaou et al., 2004, J Neurosurg; Burgess et al., 2011, J Clin Neurophysiol; Bagić et al., 2020, J Clin Neurophysiol).

### Conclusions That Cannot Be Drawn from MEG Alone

- "Seeing a magnetic-field peak means one action potential of a certain neuron has been recorded."
- "The brightest voxel on the source map is the unique anatomical center of some mental function."
- "High coherence between two regions proves a direct structural connection, directed information flow, or causal influence."
- "The source model of one epileptiform discharge is the complete seizure-onset zone or the optimal surgical resection boundary."
- "SQUID and OPM detect the same events, so all clinical devices are equivalent in all diseases."
- "MEG has high temporal resolution, so spatial localization necessarily reaches the minimum pixel/mesh size displayed on the brain map."

These statements confuse the direct magnetic-field signal, model-derived source distributions, and high-level functional/causal hypotheses (Gross et al., 2013, Neuroimage; Baillet, 2017, Nat Neurosci).

## Spatial and Temporal Scales and Applicable Subjects

| Dimension | Typical research capability | Important boundaries |
| --- | --- | --- |
| Time | Can observe rapid evoked fields, ongoing brain oscillations, and fast task-related changes | Raw sensor sample intervals are not the absolute temporal precision of neural source events; stimulus synchronization, filtering, and averaging introduce error (Gross et al., 2013, Neuroimage) |
| Space | Multiple sensors around the head acquire magnetic fields; combined with MRI and inverse solutions, some cortical or deep sources can be estimated | Spatial precision is not the same as sensor spacing or source-map grid size; head model, orientation, and noise affect localization (Ahlfors et al., 2010, Brain Topogr) |
| Applicable populations | Adults; children and some subjects who cannot remain still when corresponding equipment/protocols are available | Head-shape fit, behavioral state, movement, and implant restrictions affect actual data quality (Feys et al., 2022, Radiology; Edgar et al., 2026, Psychophysiology) |
| Coverage and depth | Whole-head SQUID or multi-sensor OPM arrays, local on-scalp measurements | The local on-scalp OPM advantage cannot replace missing coverage of brain regions; deep and some orientations are weak (Ren et al., 2025, Neuroimage) |
| Main physiological scale | Magnetic fields outside the head generated by synchronized currents of larger neuronal populations | Cannot be directly interchanged with single-channel currents, membrane voltage, Ca²⁺ fluorescence, or BOLD (Hämäläinen et al., 1993, Rev Mod Phys) |
| Experimental samples | Usable for healthy-subject task experiments, brain-rhythm studies, and specific clinical purposes | Generalization depends on sample, instrument, and processing workflow; technical feasibility is different from evidence of clinical efficacy (Bagić et al., 2011, J Clin Neurophysiol) |

**Do not use unconditional claims such as "MEG spatial resolution is fixed at X millimeters" or "temporal resolution necessarily equals the sampling interval."** Classic reviews have estimated the localization achievable for ideal, favorable cortical sources, but such conditional results cannot be turned into a uniform promise for all brain regions, depths, and algorithms (Hämäläinen et al., 1993, Rev Mod Phys; Baillet, 2017, Nat Neurosci).

## Quality Control and Common Artifacts

### 1. Environmental Magnetic Interference, Magnetic Materials, and Device Calibration

Traffic, power supplies, elevators, mobile phones, metal objects, implanted devices, or stimulators can produce strong interference. SQUID systems generally need a magnetically shielded room, background-noise review, and sensor calibration; OPM systems additionally need attention to residual fields, gradients, zero-field control, operating-point drift, and channel crosstalk (Taulu & Kajola, 2005, J Appl Phys; Tierney et al., 2019, Neuroimage; Burgess, 2020, J Clin Neurophysiol).

**Check:** Record empty-room magnetic spectra, bad channels, field nulling, and device status; compare sensor data before and after denoising. Interpreting the ability of hardware to record under movement as "free of any shielded environment" is an unsupported extrapolation.

### 2. Head-Position Changes, Array Geometry, and OPM Movement Artifacts

In a fixed SQUID system, head movement changes the true distance and orientation from source to sensor; in a head-following OPM system, although sensors conform to the head, movement through residual field gradients can still produce movement-related signals. Head position and sensor-orientation errors can both affect lead-field computation and the inverse solution (Boto et al., 2018, Nature; Larson & Taulu, 2017, Brain Topogr; Feys et al., 2022, Radiology).

**Check:** Record head position or a signal from which head motion can be reconstructed throughout the task; report registration errors for MRI, head shape, sensor coordinates and orientations, and perform sensitivity analyses of geometric assumptions when necessary.

### 3. Eye Movements, Cardiomagnetic Signals, Muscle, and High-Frequency False Signals

Blinks, eye rotations, heartbeat, masseter/facial muscle activity, respiration, and stimulation devices can produce time-locked magnetic activity that looks like brain signals; in particular, high-frequency muscle activity should not be interpreted as intracranial γ oscillations without checking (Burgess, 2020, J Clin Neurophysiol).

**Check:** Collect applicable EOG, ECG, or behavioral/eye-tracking data; inspect spectra, time courses, component topology, and blank stimuli; report which independent components were removed, and do not assume ICA automatically provides objective "clean brain signals."

### 4. SSS/tSSS, Projection Denoising, and Overcorrection

Spatial separation methods can suppress distant or nearby noise when sensor geometry and electromagnetic boundary conditions hold, and spatiotemporal extension additionally exploits statistical information; these methods cannot guarantee lossless recovery of genuine brain signals under all arrays, artifacts, and low-SNR conditions (Taulu & Kajola, 2005, J Appl Phys; Taulu & Simola, 2006, Phys Med Biol).

**Check:** Retain waveforms, spectra, and key experimental effects before and after correction. Severely corrupted data should not be regarded as recovered merely because software can compute a clean image.

### 5. Inverse-Solution Bias, Depth Bias, and Multi-Source Mixing

Minimum-norm methods, ECD, and beamformers have different priors; correlated sources can defeat spatial filters, and distant or unfavorably oriented sources tend to be underestimated. Similar hotspots from different algorithms do not mean their error sources are independent (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Van Veen et al., 1997, IEEE Trans Biomed Eng).

**Check:** State the MRI head model, cortical mesh, source orientation and depth weighting, noise covariance, regularization, and experimental task; use simulation/surrogate parameters to report localization uncertainty.

### 6. Zero-Lag Spurious Correlation and Instability in Functional Connectivity

One genuine source may leak into several estimated sources, forming a seemingly connected network graph. The imaginary part of coherency and multivariate symmetric orthogonalization can handle some zero-lag mixing, but their mathematical assumptions may remove genuine zero-phase interactions and cannot eliminate all common causes (Nolte et al., 2004, Clin Neurophysiol; Colclough et al., 2015, Neuroimage).

A study comparing multiple MEG resting-state connectivity metrics on public data found marked differences in test–retest performance among network metrics; some seemingly stable results may contain stable leakage, while some leakage-resistant phase metrics have low reliability (Colclough et al., 2016, Neuroimage).

**Check:** Report brain-region atlases, frequency bands, time windows, spatial-leakage correction, statistical control, and multiple-metric sensitivity; do not infer causal communication from a single connection edge.

### 7. Multiple Comparisons, Post Hoc Peak Selection, and Independent Sample Hierarchy

MEG covers channels, time, and frequency simultaneously, making large numbers of statistical tests likely. Cluster permutation tests can control multiple comparisons under appropriate designs, exchangeability assumptions, and statistical implementation; but the boundary of a significant cluster is not the precise onset/offset time or brain-region boundary of the true effect (Maris & Oostenveld, 2007, J Neurosci Methods).

**Check:** Report the hierarchy of trials and subjects, criteria for rejecting bad trials, rules for pre-defining analysis windows, and an independent validation set; avoid treating trials as independent participants and selecting significant time windows post hoc.

### 8. Diagnostic Controls and Erroneous Equivalence in Cross-Device Evaluation

A 2022 small pediatric study of OPM versus SQUID differed in sensor coverage, brain–sensor distance, and head movement, so amplitude, signal-to-noise ratio, and clinical localization capability cannot be merged into a single "better" score (Feys et al., 2022, Radiology).

A 2025 patient comparison observed similar detection and source localization of interictal epileptiform discharges, with some measurement performance better for OPM in its configuration; but **agreement with SQUID is not an independent intracranial-localization/postoperative-outcome gold standard**, and manufacturer conflicts of interest and the range of populations and devices must be assessed (Ren et al., 2025, Neuroimage).

### Minimum Auditable Data Package

Retain raw continuous sensor data, stimulus and synchronization timestamps, instrument and sensor configuration, empty-room noise, coordinate registration, head position, bad channels, artifact markers, SSS/ICA settings, filtering and sampling parameters, raw and corrected traces, individual anatomical models, source estimates and regularization parameters, analysis-script versions, numbers of subjects and trials, and exclusion rules. Software platforms provide convenience but do not automatically provide reproducibility (Oostenveld et al., 2011, Comput Intell Neurosci; Tadel et al., 2011, Comput Intell Neurosci; Gramfort et al., 2014, Neuroimage; Niso et al., 2018, Sci Data).

## Representative Experiments or Applications

### 1. Early Direct Recording of Neuromagnetic Signals

Cohen recorded magnetic signals related to spontaneous human brain activity using a superconducting magnetic sensor, demonstrating the feasibility of highly sensitive non-invasive neuromagnetic recording; subsequent electromagnetic field theory and multi-channel arrays formed the basis of SQUID-MEG research (Cohen, 1972, Science; Hämäläinen et al., 1993, Rev Mod Phys).

**Evidence boundary:** Measurable magnetic fields do not mean modern whole-brain source localization was available at the time, nor that the signal could be decomposed directly into the firing of specific cells.

### 2. Joint Constraints from EEG, MEG, and MRI

Early studies based on MRI cortical geometry and current-source models proposed using anatomical information to constrain electromagnetic sources; minimum-norm and beamforming further advanced modeling from sensor waveforms to candidate cortical locations (Dale & Sereno, 1993, J Cogn Neurosci; Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Van Veen et al., 1997, IEEE Trans Biomed Eng).

**Evidence boundary:** Forward models and regularization add extra assumptions to the inverse problem; they are not "proof that the source really lies in a certain bright pixel."

### 3. Oscillatory Power, Dynamic Coherence, and Resting-State Networks

DICS combined source-space beamforming with rhythmic coherence analysis. Later MEG-based resting-state network studies showed spatial organization similar to some fMRI networks and provided observations on an independent time scale for neuroelectromagnetic rhythms and brain-network dynamics (Gross et al., 2001, PNAS; Brookes et al., 2011, PNAS; Hipp et al., 2012, Nat Neurosci).

**Evidence boundary:** Similar network patterns do not mean identical physical signals or information-flow directions; source leakage can bias seemingly strongly connected networks (Colclough et al., 2015, Neuroimage; Colclough et al., 2016, Neuroimage).

### 4. Epileptic Discharges and Preoperative Auxiliary Source Localization

Sutherling et al. compared MEG with intracranial recordings or other localization evidence in some clinical epilepsy cases, showing the potential clinical value of magnetic source measurements; clinical societies subsequently formed standards for recording spontaneous cerebral activity, presurgical functional localization, and reporting (Sutherling et al., 1987, Ann Neurol; Bagić et al., 2011, J Clin Neurophysiol; Burgess et al., 2011, J Clin Neurophysiol).

Clinical compilations list a variety of presurgical scenarios in which MEG may be considered, but this is a synthesis of guideline/case-based evidence, not a randomized-trial conclusion that MEG improves outcomes in all epilepsy cases (Bagić et al., 2020, J Clin Neurophysiol).

**Evidence boundary:** A cluster of magnetic dipoles for epileptiform discharges is not necessarily the seizure-onset zone or the optimal resection boundary.

### 5. Language-Task-Related Cortical Localization

Researchers used MEG language tasks to assess language dominance in some patients and compared them with other clinical localization methods, providing complementary information for presurgical planning related to epilepsy or brain injury (Papanicolaou et al., 2004, J Neurosurg; Burgess et al., 2011, J Clin Neurophysiol).

**Evidence boundary:** Task-related activity location, language dominance, and functional necessity indicated by direct electrical stimulation are different concepts; resection margins cannot be decided directly from an MEG activation map.

### 6. OPM-MEG Extending Recording Under Natural Movement Conditions

Wearable sensors combined with residual-field compensation allowed subjects to make some natural head movements while interpretable neuromagnetic signals were still observed, demonstrating an experimental alternative to the fixed SQUID helmet (Boto et al., 2018, Nature; Tierney et al., 2019, Neuroimage).

**Evidence boundary:** This technical demonstration took place under specific equipment and magnetically controlled environments; it cannot be generalized to unconstrained use in arbitrary outdoor or high-magnetic-noise settings.

### 7. Direct Comparison of Pediatric OPM and Mature SQUID Systems

A 2022 single-center clinical feasibility study compared OPM and SQUID detection and estimated sources of interictal epileptiform discharges in **five school-aged children with epilepsy**. The two were broadly similar in this small sample, but sensor number/coverage, brain–sensor distance, and head-movement conditions differed (Feys et al., 2022, Radiology).

A 2025 comparison study in **46 patients with epilepsy** found overall agreement between two device sets in detecting interictal epileptiform discharges and sublobar source localization, with higher partial amplitude and signal-to-noise performance for OPM in that specific device configuration (Ren et al., 2025, Neuroimage).

**Evidence boundary:** The latter study is a patient device comparison, not an independent gold standard of intracranial electrodes or postoperative outcomes. The personnel, equipment, coverage, and statistical designs of the two studies differ, so they cannot be merged into a single clinical accuracy figure.

### 8. New Developments in 2026: Pediatric Outlook and Simultaneous OPM–fNIRS Recording

A 2026 pediatric research group set out development directions for the strengths and weaknesses of SQUID and OPM, adaptation to head shapes at different ages, and source-localization standards. This is an **expert forward-looking review** and must not be misrepresented as a completed independent clinical trial (Edgar et al., 2026, Psychophysiology).

The same year saw an original engineering and human experiment showing that, through magnetically compatible design, OPM-MEG and fiberless fNIRS sensory-evoked responses can be acquired simultaneously, allowing comparison of neuromagnetic activity and hemodynamic measures under a shared task (Yang et al., 2026, Neuroimage).

**Evidence boundary:** This simultaneous observation demonstrates the feasibility of system integration; it does not mean magnetic and hemodynamic signals are equivalent, still less that simultaneous recording determines the causal direction of neurovascular coupling.

## Relationships with Other Methods

| Related method | Complementarity | Levels that cannot be directly interchanged |
| --- | --- | --- |
| EEG (electroencephalography) | Both are non-invasive electromagnetic-field measurements and can complement each other in sensitivity to source orientation (Ahlfors et al., 2010, Brain Topogr) | EEG measures scalp potentials, MEG measures magnetic fields outside the head; one cannot simply say one is always more accurate |
| Structural MRI | Provides constraints for individual head models, cortical meshes, sensor registration, and anatomical interpretation (Dale & Sereno, 1993, J Cogn Neurosci) | MRI anatomical images cannot independently determine the truth of a MEG source solution |
| fMRI (functional magnetic resonance imaging) | Complementary in spatial networks and temporal rhythms; can test macroscale functional maps (Brookes et al., 2011, PNAS) | BOLD is a blood-oxygen-related measure, MEG is a neuromagnetic field; they cannot be directly interchanged or converted without models |
| fNIRS (functional near-infrared spectroscopy) | Magnetically compatible equipment allows simultaneous OPM-MEG and local blood-flow-related measurements (Yang et al., 2026, Neuroimage) | Simultaneous change does not mean shared mechanism or causal direction |
| Intracranial EEG / ECoG / SEEG | Where coverage permits, can cross-validate localization of candidate epileptogenic sources (Sutherling et al., 1987, Ann Neurol) | Invasive recordings have their own coverage bias and cannot be a complete whole-brain gold standard |
| Voltage clamp / patch clamp | Measure currents or potentials at the cellular level, helping explain possible physiological sources of MEG | MEG cannot directly infer single-channel conductance, receptor subunits, or single-cell thresholds |
| Calcium imaging | Can observe neuronal/local-population calcium signals from another scale | Calcium fluorescence is an optical readout related to ion concentration, not an external neuromagnetic field |
| Transcranial magnetic stimulation (TMS) or electrical stimulation | Manipulating specific neural processes can supplement some causal tests | MEG-correlated sources during a task are not proof that the source has been shown to be necessary |
| FieldTrip, MNE, Brainstorm | Provide implementations of analysis and reproducible workflows (Oostenveld et al., 2011, Comput Intell Neurosci; Tadel et al., 2011, Comput Intell Neurosci; Gramfort et al., 2014, Neuroimage) | Different algorithms/parameters can change conclusions; using software is not equivalent to obtaining independent validation |

## Related Nodes

- **Measurement methods:** [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography|Electroencephalography]], optically pumped magnetometer, SQUID, functional magnetic resonance imaging, functional near-infrared spectroscopy, voltage clamp, calcium imaging, patch clamp, intracranial electroencephalography.
- **Signals and physiology:** Postsynaptic currents, pyramidal cells, neural oscillations, event-related fields, α/β/γ bands, epileptiform discharges, neuromagnetic fields.
- **Models and analysis:** Current dipole, MEG forward problem, brain electromagnetic inverse problem, MNE, LCMV, DICS, signal space separation, spatial leakage, functional connectivity, source localization, reproducibility.
- **Applications and networks:** Presurgical epilepsy evaluation, language localization, resting-state brain networks, central executive network.

## References

The main text uses `(author et al., year, journal abbreviation)`; two authors are joined by `&`. The reference table contains full titles, journal volumes and pages, DOIs, evidence nature, and support boundaries. **Original recordings, computational methods, peer review, practice guidelines, and commentaries/outlooks are different evidence levels**, indicated separately in the table.

| In-text citation | Authors, year, and paper/material title | Journal, volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Cohen, 1972, Science) | Cohen D. (1972). Magnetoencephalography: detection of the brain's electrical activity with a superconducting magnetometer. | Science 175(4022):664–666 | [DOI/Original entry](https://doi.org/10.1126/science.175.4022.664) | Classic original recording | Validated non-invasive measurement of human brain magnetic fields with a superconducting magnetic sensor; not validation of modern whole-head source localization. |
| (Sutherling et al., 1987, Ann Neurol) | Sutherling WW, Crandall PH, Engel J Jr, Darcey TM, Cahan LD, Barth DS. (1987). The magnetic field of complex partial seizures agrees with intracranial localizations. | Ann Neurol 21(6):548–558 | [DOI/Original entry](https://doi.org/10.1002/ana.410210605) | Original clinical study / limited cases | Compared MEG with intracranial or other localization evidence during seizures; few cases and cannot be generalized to all surgical decisions. |
| (Hämäläinen & Sarvas, 1989, IEEE Trans Biomed Eng) | Hämäläinen MS, Sarvas J. (1989). Realistic conductivity geometry model of the human head for interpretation of neuromagnetic data. | IEEE Trans Biomed Eng 36(2):165–171 | [DOI/Original entry](https://doi.org/10.1109/10.16463) | Forward modeling / numerical validation | Effect of realistic head conductivity geometry on external field computation; validation under model assumptions. |
| (Dale & Sereno, 1993, J Cogn Neurosci) | Dale AM, Sereno MI. (1993). Improved Localization of Cortical Activity by Combining EEG and MEG with MRI Cortical Surface Reconstruction: A Linear Approach. | J Cogn Neurosci 5(2):162–176 | [DOI/Original entry](https://doi.org/10.1162/jocn.1993.5.2.162) | Anatomically constrained source-modeling method | MRI cortical reconstruction aids electromagnetic inverse solutions; imaging constraints do not turn source estimates into direct observations. |
| (Hämäläinen et al., 1993, Rev Mod Phys) | Hämäläinen M, Hari R, Ilmoniemi RJ, Knuutila J, Lounasmaa OV. (1993). Magnetoencephalography—theory, instrumentation, and applications to noninvasive studies of the working human brain. | Rev Mod Phys 65(2):413–497 | [DOI/Original entry](https://doi.org/10.1103/RevModPhys.65.413) | Classic physics and methods review | Origins of neuromagnetic fields, sensors, forward/inverse problems, and applications; the ideal localization precision described is conditional. |
| (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput) | Hämäläinen MS, Ilmoniemi RJ. (1994). Interpreting magnetic fields of the brain: minimum norm estimates. | Med Biol Eng Comput 32(1):35–42 | [DOI/Original entry](https://doi.org/10.1007/BF02512476) | Original algorithm study / simulation validation | Minimum-norm estimates for distributed sources and regularization; no unique true solution for neural-source location. |
| (Van Veen et al., 1997, IEEE Trans Biomed Eng) | Van Veen BD, van Drongelen W, Yuchtman M, Suzuki A. (1997). Localization of brain electrical activity via linearly constrained minimum variance spatial filtering. | IEEE Trans Biomed Eng 44(9):867–880 | [DOI/Original entry](https://doi.org/10.1109/10.623056) | Original spatial-filtering method | Basic framework of LCMV beamforming; strongly correlated sources can limit its performance. |
| (Mosher et al., 1999, IEEE Trans Biomed Eng) | Mosher JC, Leahy RM, Lewis PS. (1999). EEG and MEG: forward solutions for inverse methods. | IEEE Trans Biomed Eng 46(3):245–259 | [DOI/Original entry](https://doi.org/10.1109/10.748978) | Forward-model algorithm / comparative validation | Forward solutions for MEG/EEG source models; head models and conductivity assumptions affect the inverse solution. |
| (Gross et al., 2001, PNAS) | Gross J, Kujala J, Hämäläinen M, Timmermann L, Schnitzler A, Salmelin R. (2001). Dynamic imaging of coherent sources: studying neural interactions in the human brain. | PNAS 98(2):694–699 | [DOI/Original entry](https://doi.org/10.1073/pnas.98.2.694) | Frequency-domain spatial filtering / original study | DICS method for locating rhythmic coupling among brain regions; coherence does not prove direct causal transfer. |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, Mari Z, Vorbach S, Hallett M. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clin Neurophysiol 115(10):2292–2307 | [DOI/Original entry](https://doi.org/10.1016/j.clinph.2004.04.029) | Computational theory / original EEG example | The imaginary part of coherency suppresses some spurious connections from instantaneous mixing; the empirical demonstration is mainly in EEG and cannot be claimed to remove all MEG bias. |
| (Papanicolaou et al., 2004, J Neurosurg) | Papanicolaou AC, Simos PG, Castillo EM, et al. (2004). Magnetocephalography: a noninvasive alternative to the Wada procedure. | J Neurosurg 100(5):867–876 | [DOI/Original entry](https://doi.org/10.3171/jns.2004.100.5.0867) | Controlled study of preoperative language localization | Compared MEG language dominance with Wada in specific patients; does not replace all language-impairment risk assessment. |
| (Taulu & Kajola, 2005, J Appl Phys) | Taulu S, Kajola M. (2005). Presentation of electromagnetic multichannel data: the signal space separation method. | J Appl Phys 97(12):124905 | [DOI/Original entry](https://doi.org/10.1063/1.1935742) | Electromagnetic spatial-separation algorithm | SSS represents internal and external spatial fields as different bases; depends on array geometry and mathematical assumptions. |
| (Taulu & Simola, 2006, Phys Med Biol) | Taulu S, Simola J. (2006). Spatiotemporal signal space separation method for rejecting nearby interference in MEG measurements. | Phys Med Biol 51(7):1759–1768 | [DOI/Original entry](https://doi.org/10.1088/0031-9155/51/7/008) | Original denoising method / experimental demonstration | Interference suppression by spatiotemporal SSS; effects on genuine neural signals must be checked. |
| (Maris & Oostenveld, 2007, J Neurosci Methods) | Maris E, Oostenveld R. (2007). Nonparametric statistical testing of EEG- and MEG-data. | J Neurosci Methods 164(1):177–190 | [DOI/Original entry](https://doi.org/10.1016/j.jneumeth.2007.03.024) | Nonparametric statistical method | Cluster permutation and multiple-comparison control; significant-cluster boundaries should not be interpreted as precise effect ranges. |
| (Schoffelen & Gross, 2009, Hum Brain Mapp) | Schoffelen JM, Gross J. (2009). Source connectivity analysis with MEG and EEG. | Hum Brain Mapp 30(6):1857–1865 | [DOI/Original entry](https://doi.org/10.1002/hbm.20745) | Review of source-connectivity methods | Explains electromagnetic source-connectivity inference and spatial-mixing problems; not direct observation of network structure. |
| (Ahlfors et al., 2010, Brain Topogr) | Ahlfors SP, Han J, Belliveau JW, Hämäläinen MS. (2010). Sensitivity of MEG and EEG to source orientation. | Brain Topogr 23(3):227–232 | [DOI/Original entry](https://doi.org/10.1007/s10548-010-0154-x) | Quantitative simulation with realistic head models | Different sensitivities of MEG and EEG to source orientation; not a fixed threshold shared by all brain regions. |
| (Bagić et al., 2011, J Clin Neurophysiol) | Bagić AI, Knowlton RC, Rose DF, Ebersole JS. (2011). American Clinical Magnetoencephalography Society Clinical Practice Guideline 1: recording and analysis of spontaneous cerebral activity. | J Clin Neurophysiol 28(4):348–354 | [DOI/Original entry](https://doi.org/10.1097/WNP.0b013e3182272fed) | Society clinical practice guideline | Recommendations for recording and analyzing spontaneous MEG; a norm, not a causal trial across all clinical patients. |
| (Brookes et al., 2011, PNAS) | Brookes MJ, Woolrich M, Luckhoo H, et al. (2011). Investigating the electrophysiological basis of resting state networks using magnetoencephalography. | PNAS 108(40):16783–16788 | [DOI/Original entry](https://doi.org/10.1073/pnas.1112685108) | Original electromagnetic resting-network study | Shows magnetic-amplitude networks resembling some macroscale network organization; connectivity is not structural or causal evidence. |
| (Burgess et al., 2011, J Clin Neurophysiol) | Burgess RC, Funke ME, Bowyer SM, Lewine JD, Kirsch HE, Bagić AI. (2011). American Clinical Magnetoencephalography Society Clinical Practice Guideline 2: presurgical functional brain mapping using magnetic evoked fields. | J Clin Neurophysiol 28(4):355–361 | [DOI/Original entry](https://doi.org/10.1097/WNP.0b013e3182272ffe) | Society clinical practice guideline | Operational recommendations for presurgical functional mapping with magnetic evoked fields; must be combined with individual clinical evidence. |
| (Oostenveld et al., 2011, Comput Intell Neurosci) | Oostenveld R, Fries P, Maris E, Schoffelen JM. (2011). FieldTrip: open source software for advanced analysis of MEG, EEG, and invasive electrophysiological data. | Comput Intell Neurosci 2011:156869 | [DOI/Original entry](https://doi.org/10.1155/2011/156869) | Open analysis software / workflow paper | Time–frequency, source-estimation, and statistical tools; using tools does not guarantee that a particular inference is trustworthy. |
| (Tadel et al., 2011, Comput Intell Neurosci) | Tadel F, Baillet S, Mosher JC, Pantazis D, Leahy RM. (2011). Brainstorm: a user-friendly application for MEG/EEG analysis. | Comput Intell Neurosci 2011:879716 | [DOI/Original entry](https://doi.org/10.1155/2011/879716) | Open analysis software / workflow paper | Joint MEG/EEG and MRI visualization of source modeling; algorithm parameters should be saved for review. |
| (Hipp et al., 2012, Nat Neurosci) | Hipp JF, Hawellek DJ, Corbetta M, Siegel M, Engel AK. (2012). Large-scale cortical correlation structure of spontaneous oscillatory activity. | Nat Neurosci 15:884–890 | [DOI/Original entry](https://doi.org/10.1038/nn.3101) | Original source-space experiment with orthogonalization method | Shows band-specific spatial statistical correlations in resting state; orthogonalization excludes some zero-lag interactions. |
| (Gross et al., 2013, Neuroimage) | Gross J, Baillet S, Barnes GR, et al. (2013). Good practice for conducting and reporting MEG research. | Neuroimage 65:349–363 | [DOI/Original entry](https://doi.org/10.1016/j.neuroimage.2012.10.001) | Reporting standard / expert consensus | Experimental design, analysis quality, and reporting recommendations; does not replace independent validation of experimental results. |
| (Gramfort et al., 2014, Neuroimage) | Gramfort A, Luessi M, Larson E, et al. (2014). MNE software for processing MEG and EEG data. | Neuroimage 86:446–460 | [DOI/Original entry](https://doi.org/10.1016/j.neuroimage.2013.10.027) | Original paper on analysis software and workflow | Open-source modeling, visualization, and signal processing; software versions and data choices still affect conclusions. |
| (Colclough et al., 2015, Neuroimage) | Colclough GL, Brookes MJ, Smith SM, Woolrich MW. (2015). A symmetric multivariate leakage correction for MEG connectomes. | Neuroimage 117:439–448 | [DOI/Original entry](https://doi.org/10.1016/j.neuroimage.2015.03.071) | Numerical simulation plus real-data method testing | Multivariate symmetric orthogonalization mitigates some source leakage; genuine zero-phase interactions may be damaged. |
| (Colclough et al., 2016, Neuroimage) | Colclough GL, Woolrich MW, Tewarie PK, Brookes MJ, Quinn AJ, Smith SM. (2016). How reliable are MEG resting-state connectivity metrics? | Neuroimage 138:284–293 | [DOI/Original entry](https://doi.org/10.1016/j.neuroimage.2016.05.070) | Public-data test–retest benchmark | [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] and source-leakage limits of multiple connectivity metrics; depends on metrics, data, and models. |
| (Baillet, 2017, Nat Neurosci) | Baillet S. (2017). Magnetoencephalography for brain electrophysiology and imaging. | Nat Neurosci 20:327–339 | [DOI/Original entry](https://doi.org/10.1038/nn.4504) | Modern methods review | Summarizes source time courses, spatial localization, oscillatory networks, and technical challenges; cannot replace specific experiments. |
| (Larson & Taulu, 2017, Brain Topogr) | Larson E, Taulu S. (2017). The Importance of Properly Compensating for Head Movements During MEG Acquisition Across Different Age Groups. | Brain Topogr 30(2):172–181 | [DOI/Original entry](https://doi.org/10.1007/s10548-016-0523-1) | Methodological study of head-movement effects | Head movement and the importance of compensation across ages; no single compensation scheme repairs all displacement. |
| (Boto et al., 2018, Nature) | Boto E, Holmes N, Leggett J, et al. (2018). Moving magnetoencephalography towards real-world applications with a wearable system. | Nature 555:657–661 | [DOI/Original entry](https://doi.org/10.1038/nature26147) | Original wearable OPM human experiment | Feasibility of natural head movement and neuromagnetic recording with field nulling; not validation of shielding-free recording in arbitrary environments. |
| (Niso et al., 2018, Sci Data) | Niso G, Gorgolewski KJ, Bock E, et al. (2018). MEG-BIDS, the brain imaging data structure extended to magnetoencephalography. | Sci Data 5:180110 | [DOI/Original entry](https://doi.org/10.1038/sdata.2018.110) | Data-structure standard / research infrastructure | Standard for organizing and sharing MEG data and metadata; a unified format cannot replace data quality control. |
| (Tierney et al., 2019, Neuroimage) | Tierney TM, Holmes N, Mellor S, et al. (2019). Optically pumped magnetometers: from quantum origins to multi-channel magnetoencephalography. | Neuroimage 199:598–608 | [DOI/Original entry](https://doi.org/10.1016/j.neuroimage.2019.05.063) | Review of sensor physics and systems | OPM bandwidth, cross-coupling, sensitivity, and system trade-offs; a hardware review is not a large-scale clinical replication. |
| (Bagić et al., 2020, J Clin Neurophysiol) | Bagić AI, Funke ME, Kirsch HE, Tenney JR, Zillgitt AJ, Burgess RC. (2020). The 10 Common Evidence-Supported Indications for MEG in Epilepsy Surgery: An Illustrated Compendium. | J Clin Neurophysiol 37(6):483–497 | [DOI/Original entry](https://doi.org/10.1097/WNP.0000000000000726) | Invited review / case and practice illustrations | Ten clinical scenarios in which presurgical MEG may be considered; not a single diagnostic accuracy or outcome randomized trial. |
| (Burgess, 2020, J Clin Neurophysiol) | Burgess RC. (2020). Recognizing and Correcting MEG Artifacts. | J Clin Neurophysiol 37(6):508–517 | [DOI/Original entry](https://doi.org/10.1097/WNP.0000000000000699) | Review of clinical methods | Handling external, human, cardiomagnetic, eye-movement, and device interference; no universal filter guarantees lossless recovery. |
| (Feys et al., 2022, Radiology) | Feys O, Corvilain P, Aeby A, et al. (2022). On-Scalp Optically Pumped Magnetometers versus Cryogenic Magnetoencephalography for Diagnostic Evaluation of Epilepsy in School-aged Children. | Radiology 304(2):429–434 | [DOI/Original entry](https://doi.org/10.1148/radiol.212453) | Single-center prospective pediatric device comparison | Comparison of epileptiform discharges and source localization in five children; small size, inconsistent coverage and movement conditions. |
| (Ren et al., 2025, Neuroimage) | Ren J, Ding M, Peng Y, et al. (2025). A comparative study on the detection and localization of interictal epileptiform discharges in magnetoencephalography using optically pumped magnetometers versus superconducting quantum interference devices. | Neuroimage 312:121232 | [DOI/Original entry](https://doi.org/10.1016/j.neuroimage.2025.121232) | Direct device comparison in patient groups | OPM/SQUID detection and localization broadly similar in 46 patients; cross-instrument agreement is not an independent clinical gold standard. |
| (Edgar et al., 2026, Psychophysiology) | Edgar JC, Wilson TW, Taulu S, et al. (2026). Revolutionizing Pediatric Neurophysiology With Magnetoencephalography. | Psychophysiology 63(4):e70262 | [DOI/Original entry](https://doi.org/10.1111/psyp.70262) | Cross-team expert forward-looking pediatric review | Potential and technical agenda for pediatric SQUID/OPM research; no new patient data generated. |
| (Yang et al., 2026, Neuroimage) | Yang R, Ru X, Song J, Zhao Y, Fan B, Na S, Gao JH. (2026). Magnetically compatible and fiberless fNIRS enables simultaneous multimodal imaging with optically pumped magnetometer MEG. | Neuroimage 338:122133 | [DOI/Original entry](https://doi.org/10.1016/j.neuroimage.2026.122133) | Magnetically compatible engineering and original human measurement | Feasibility of simultaneous OPM-MEG and fiberless fNIRS sensory tasks; not full validation of causal neurovascular coupling mechanisms. |

### Levels of Evidence and Open Problems

- **Highly robust basic measurement principles:** SQUID or OPM can measure magnetic fields around the head arising from currents in neuronal populations; the electromagnetic basis and temporal-dynamics advantages of MEG have sustained physical, instrumental, and original-experimental support (Cohen, 1972, Science; Hämäläinen et al., 1993, Rev Mod Phys; Boto et al., 2018, Nature).

- **Model-dependent estimates with strong methodological theory:** Head models, dipoles, MNE, and beamformers can yield interpretable candidate sources, but solutions are non-unique and orientation, depth, and source correlation affect error (Hämäläinen & Ilmoniemi, 1994, Med Biol Eng Comput; Ahlfors et al., 2010, Brain Topogr).

- **Network evidence that must not treat correlation as causality:** Source leakage can create spurious connectivity, and connectivity metrics have inconsistent test–retest reliability; leakage correction and counterexamples must be disclosed (Colclough et al., 2015, Neuroimage; Colclough et al., 2016, Neuroimage).

- **Clinically meaningful but limited in generalization:** For some epilepsy patients, MEG source localization can aid multidisciplinary presurgical evaluation; normative opinions and patient comparison studies do not mean all patients obtain direct surgical benefit (Bagić et al., 2020, J Clin Neurophysiol; Ren et al., 2025, Neuroimage).

- **The OPM route has moved into patient comparison studies, but standardization still varies:** The 2018 wearable human demonstration, 2022 small pediatric study, 2025 larger patient cohort, and 2026 new multimodal integration respectively support the **different** propositions "feasible under movement," "good pediatric fit," "clinical device agreement," and "cross-modal simultaneous recording"; they cannot be counted repeatedly as the same independent clinical validation (Boto et al., 2018, Nature; Feys et al., 2022, Radiology; Ren et al., 2025, Neuroimage; Yang et al., 2026, Neuroimage).

- [ ] Have clinical paragraphs confirmed by professionals: the inferential hierarchy among epileptiform magnetic sources, estimated epileptogenic zones, and clinical decisions; this draft does not provide individual medical advice.

- [ ] Verify manufacturer conflict-of-interest disclosures for the 2025 device comparison and the formal volume/issue of the 2026 study; the above DOIs can be used directly for permanent verification.
