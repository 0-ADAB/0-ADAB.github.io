---
publish: true
type: method
title: "Local Field Potential"
axis: Methods and Models
category: "Neural Activity Measurement"
core: false
description: "The local field potential (LFP) is an extracellular potential difference recorded by electrodes and is used to study the transmembrane currents of neural populations and their temporal structure, but its source range and physiological interpretation depend on geometry, reference scheme, and analysis conditions."
aliases:
  - LFP
  - local field potential
  - local field potentials
  - Local field potential recording
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Local Field Potential

> **One-sentence introduction:** The local field potential (LFP) uses intracranial electrodes to measure **changes over time in the extracellular potential difference** near neural tissue, helping study the input, integration, and rhythmic activity of neural populations; it is a population signal formed by the superposition of transmembrane currents in a conductive medium, not a direct readout of the number of neuronal discharges or of excitatory synaptic current. (Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci)

## Quick Understanding

One can imagine the same piece of brain tissue as many tiny current sources working simultaneously. When neurons receive input, activate membrane conductances, or fire action potentials, they generate transmembrane currents; these currents create a potential distribution in the extracellular medium. The electrode does not "hear the voice of a particular neuron," but records the voltage change after spatial superposition of nearby and more distant sources. (Buzsáki et al., 2012, Nat Rev Neurosci; Herreras, 2016, Front Neural Circuits)

**The intuitive difference from spike (unit action potential) recording**: A spike is closer to the fast output of separable neurons; LFP is often used to observe the input, integration, and current organization of neural populations. But the two are not completely independent — action potentials and afterpotentials can also contribute to the LFP, especially in higher-frequency extracellular signals. (Schomburg et al., 2012, J Neurosci; Ray & Maunsell, 2011, PLoS Biol)

Typical uses of LFP include: characterizing event-related potentials, analyzing spectral structure such as theta / beta / gamma, observing temporal relationships between different layers or brain regions, detecting hippocampal sharp-wave ripple (SWR), and extracting feedback features required for deep brain stimulation (DBS). **These frequency-band names are analysis labels, not a dictionary in which "one frequency band corresponds to one definite mental function."** (Pesaran et al., 2018, Nat Neurosci; Buzsáki, 2002, Neuron; Buzsáki, 2015, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]])

**Three boundaries to keep in mind first:**

1. **Local does not mean a fixed radius.** The contribution range of the signal changes with neuron geometry, stimulation, and population synchrony; different experiments can reach seemingly opposite conclusions that are each supported under their conditions. (Katzner et al., 2009, Neuron; Kajikawa & Schroeder, 2011, Neuron; Lindén et al., 2011, Neuron)
2. **Increased amplitude does not automatically equal "stronger neural activity".** It also relates to current source orientation, synchrony, conduction path, reference electrode, and current cancellation; waveform polarity does not directly mark excitation or inhibition. (Herreras, 2016, Front Neural Circuits; Herreras et al., 2015, Neuroscience)
3. **Synchrony does not mean transmission, still less causality.** Phase locking between two channels may arise from common input, volume conduction, or reference contamination. (Nolte et al., 2004, Clin Neurophysiol; Bastos & Schoffelen, 2016, Front Syst Neurosci)

## Principles and Procedure

### 1. Recording target and physical mechanism

- **Directly measured quantity:** The extracellular potential difference relative to a reference electrode (often presented in microvolts or millivolts); the instrument records a voltage time series, not synaptic current, firing rate, a neurotransmitter concentration, or "information flow." Multi-site signals can be used to construct spatial profiles. (Buzsáki et al., 2012, Nat Rev Neurosci)
- **Physiological origins:** Postsynaptic transmembrane currents are often important, in addition to dendritic voltage-dependent currents, action potentials and afterpotentials, and return components of some currents; neuron morphology, tissue laminar structure, and source-sink cancellation determine whether a field is easily recorded at a distance. (Einevoll et al., 2013, Nat Rev Neurosci; Reimann et al., 2013, Neuron; Schomburg et al., 2012, J Neurosci)
- **Electrical superposition:** In an ideal homogeneous, isotropic, approximately ohmic conductor, the potential can be approximated by the linear superposition of transmembrane current sources. Real tissue may be anisotropic or inhomogeneous, and boundaries, probe geometry, and reference settings all break the simplified claim that "voltage amplitude directly represents the total activity of nearby cells." (Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci)
- **Reference scheme:** Actual recordings approximately satisfy `V_recorded(t) = V_active(t) − V_reference(t)`. If the reference electrode contains neural activity, movement artifacts, or common noise, it changes peaks, phase, correlations, and power estimates; monopolar, bipolar, and common-average references each have different distortion patterns. (Pesaran et al., 2018, Nat Neurosci; Bastos & Schoffelen, 2016, Front Syst Neurosci)

### 2. Basic workflow of a study

1. **Pre-register or clarify the question.** First define whether what is needed is event-locked responses, spectral power, laminar current distribution, brain-region interactions, or closed-loop feedback; specify states, trials, observation windows, and primary metrics, avoiding "seeing a frequency band and then looking for a function." (Pesaran et al., 2018, Nat Neurosci)
2. **Choose preparation and electrodes.** Among awake, sleeping, and anesthetized animals, in vitro brain slices, or clinically indicated human intracranial recordings, choose microelectrodes, laminar linear probes, stereotactic EEG depth electrodes, or DBS contacts; record tissue location, contact geometry, and impedance, and combine with histology/imaging localization when necessary. (Einevoll et al., 2013, Nat Rev Neurosci; Herreras et al., 2015, Neuroscience)
3. **Build the recording chain and synchronization.** Check reference/ground, hardware filtering, sampling rate, analog-to-digital dynamic range, animal movement, and stimulus synchronization pulses; retain enough information in raw broadband data to support later separation of LFP and spike components. (Pesaran et al., 2018, Nat Neurosci; Schomburg et al., 2012, J Neurosci)
4. **Process data but preserve the original.** Check saturation, electrode faults, line noise, and stimulus artifacts; record filter passbands, phase characteristics, re-referencing scheme, anti-aliasing before downsampling, rejection rules, and software version. (Pesaran et al., 2018, Nat Neurosci)
5. **Pre-select the analysis quantities:**
   - **Event-related potentials**: Align and average behavioral/sensory events, distinguishing sustained phase-locked responses from non-phase-locked power changes.
   - **Power spectra and time-frequency maps**: Use appropriate Fourier, wavelet, or multitaper estimates; report window length, frequency resolution, smoothing, baseline, and multiple-comparison control. (van Vugt et al., 2007, J Neurosci Methods; Prerau et al., 2017, Physiology)
   - **Periodic and aperiodic components**: Check whether obvious narrowband peaks rise above the `1/f`-like background and cannot be explained by harmonics of non-sinusoidal waveforms. (Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci)
   - **Frequency-band interactions**: [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence|Coherence]], phase locking, and phase–amplitude coupling (PAC) all require explicit handling of common sources, edge effects, and non-stationarity. (Tort et al., 2010, J Neurophysiol; Aru et al., 2015, Curr Opin Neurobiol)
   - **Laminar current source density analysis (CSD)**: Uses spatial potential gradients to estimate net transmembrane current sinks and sources. The classic approximation uses the second spatial derivative of potential, but requires appropriate electrode spacing, tissue conductivity, and boundary assumptions; a "sink" does not automatically equal local excitatory synapses. (Mitzdorf, 1985, Physiol Rev; Einevoll et al., 2013, Nat Rev Neurosci)
6. **Validation and sensitivity analysis.** Analyze spikes, behavior, and state/EMG simultaneously, re-reference across electrodes, vary reasonable filters and band definitions, and test robustness with blank windows, surrogate data, cross-validation, and intervention when necessary. (Pesaran et al., 2018, Nat Neurosci; Bastos & Schoffelen, 2016, Front Syst Neurosci)

### 3. How common results should be stated

| Observation | More appropriate wording | Should not be written directly as |
| --- | --- | --- |
| LFP waveform change after an event | Event-related field potential change under the specified electrode, reference, and conditions | A particular neuronal population was activated |
| theta / beta / gamma power change | Power change under the specified frequency band and analysis conditions | A specific cognitive function was necessarily enhanced or weakened |
| High coherence between two channels | A statistical temporal relationship exists; common input/mixing must be ruled out | A direct and directed causal connection between two brain regions |
| CSD sink/source along laminar depth | Spatial distribution of net transmembrane currents inferred under model conditions | Excitatory or inhibitory cells can be directly labeled |
| Increased high-gamma power | Increased high-frequency activity; may relate to local population firing | Nearby real neurons have already been counted one by one |
| A closed-loop LFP metric predicts symptoms/behavior | Predictive utility exists in the given sample and settings | The metric is the sufficient and necessary cause of the disease itself |

The above is a comprehensive formulation based on the mechanisms of field potential formation, cross-scale methods, and connectivity methods. (Buzsáki et al., 2012, Nat Rev Neurosci; Pesaran et al., 2018, Nat Neurosci; Ray & Maunsell, 2011, PLoS Biol; Bastos & Schoffelen, 2016, Front Syst Neurosci)

## What Can It Answer, and What Can It Not?

### Can answer relatively directly

- **"During a given state or task, how does the potential at the recording site change over time?"** One can obtain observational metrics such as stimulus-locked responses, the timing of transient events, power, and phase, but the electrode and reference must be specified. (Pesaran et al., 2018, Nat Neurosci)
- **"Do field potential timings in different layers and brain regions have statistical relationships?"** With multiple electrodes one can compare latency, phase, power, and spatial profiles; correct interpretation requires controlling for volume conduction, common reference, and common input. (Mitzdorf, 1985, Physiol Rev; Nolte et al., 2004, Clin Neurophysiol)
- **"Are certain identifiable events related to behavior or state?"** One can detect hippocampal SWR, movement-related rhythms, or stimulus responses, then cross-validate with behavior, firing, or imaging. (Buzsáki, 2015, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]]; Miller et al., 2007, J Neurosci)
- **"Which electrophysiological features can be used for online feedback?"** Under special conditions such as clinically implanted electrodes, one can assess predictive relationships between features and symptoms/treatment states and the feasibility of closed-loop control. (Little et al., 2013, Ann Neurol; Oehrn et al., 2024, Nat Med)

### Cannot be determined from LFP alone

- **Single-cell identity, discharge count, or excitatory/inhibitory attribution.** LFP mixes multiple transmembrane currents; high-gamma or sharp transients may contain spike components and cannot replace spike sorting or cell-type identification. (Buzsáki et al., 2012, Nat Rev Neurosci; Schomburg et al., 2012, J Neurosci)
- **A unique signal source location, exact cell count, or universal "recording radius."** Source distribution and current cancellation can make the same electrode observe many different real neural activity patterns, i.e. the inverse problem is ill-posed. (Lindén et al., 2011, Neuron; Herreras, 2016, Front Neural Circuits)
- **Neurotransmitter release amount, receptor activation, or molecular mechanisms of synaptic plasticity.** These require independent measurements and manipulative evidence such as pharmacology, genetics, intracellular recording, or imaging. (Einevoll et al., 2013, Nat Rev Neurosci)
- **A fixed functional mapping between frequency bands.** Band boundaries, species, sleep/wake states, and circuit sources differ; narrowband gamma and broadband high-gamma should not be conflated as one process. (Ray & Maunsell, 2011, PLoS Biol; Donoghue et al., 2020, Nat Neurosci)
- **Direction and causality from correlation or coherence alone.** Imaginary coherence, wPLI, etc. can reduce some volume-conduction biases but do not solve all latent variables or the problem of true near-zero-phase connections. (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)

### Controversies and competing explanations

**"How local is the LFP?"** Under a specific stimulation and prediction framework in cat visual cortex, Katzner reported relatively compact spatial sources; Kajikawa and Schroeder's auditory cortex experiments suggested substantial distant contributions; Lindén's biophysical model showed that the spatial extent of correlated activity can change the recording range. These are not evidence from which a universal radius can be derived by picking any one paper. (Katzner et al., 2009, Neuron; Kajikawa & Schroeder, 2011, Neuron; Lindén et al., 2011, Neuron)

**"Does the LFP reflect only postsynaptic currents?"** The classic postsynaptic-current interpretation is useful, but studies of active membrane current models and high-frequency firing contributions show this is not an exclusive definition. (Reimann et al., 2013, Neuron; Schomburg et al., 2012, J Neurosci)

**"Does cross-frequency coupling mean different oscillators are communicating?"** PAC can arise from harmonics of non-sinusoidal waveforms, non-stationary events, and common drive, and even when statistically significant is not proof of mechanism. (Tort et al., 2010, J Neurophysiol; Aru et al., 2015, Curr Opin Neurobiol; Cole & Voytek, 2017, Trends Cogn Sci)

## Spatial and Temporal Scales, and Applicable Subjects

### Temporal scale

- LFP electrode recordings can preserve temporal information on the millisecond scale, clearly faster than typical BOLD hemodynamic responses; but **timestamp precision is not mechanism-attribution precision**, nor does it guarantee that any weak or fast oscillation can be reliably resolved. (Logothetis et al., 2001, Nature; Pesaran et al., 2018, Nat Neurosci)
- There is no device-independent, fixed hard upper cutoff for the "LFP" band; in practice slow waves up to hundreds of Hz are analyzed, and some high-frequency waveforms overlap with spikes. Sampling rate, analog filtering, and anti-aliasing should be designed according to the highest frequency to be studied, rather than treating a fixed filter as the ontological definition of LFP. (Einevoll et al., 2013, Nat Rev Neurosci; Schomburg et al., 2012, J Neurosci)
- The so-called theta, beta, gamma, and SWR frequency ranges are **operational partitions that depend on research context and species**; the methods section must report specific upper and lower limits, center frequency, bandwidth, and event-detection rules. (Buzsáki, 2002, Neuron; Bragin et al., 1995, J Neurosci; Buzsáki, 2015, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]])

### Spatial scale

- Microelectrode LFP can be used for laminar, multi-site, local, and cross-brain-region measurements, but **electrode spacing is not the true effective spatial resolution**. Local potentials can mix in distant sources, and several nearby electrodes may capture the same source. (Kajikawa & Schroeder, 2011, Neuron; Lindén et al., 2011, Neuron)
- Laminar LFP and CSD can identify current sinks/sources and their laminar distribution more finely, but CSD remains a model-dependent spatial transform, and electrode positioning error and inhomogeneous tissue conductivity affect results. (Mitzdorf, 1985, Physiol Rev; Herreras et al., 2015, Neuroscience)

### Applicable subjects and conditions

| Research system | Common uses | Key limitations |
| --- | --- | --- |
| Awake rodents/non-human primates | Task rhythms, hippocampal events, laminar and cross-region temporal relationships | Locomotion state, reference electrode, species, and circuit differences |
| Sleeping/anesthetized animals | Sleep rhythms, state-dependent network activity | Significant effects of anesthesia and sleep stage on spectra |
| In vitro slices | Local circuits under controlled stimulation/pharmacology | Absence of long-range input and intact behavioral state |
| Human clinical intracranial electrodes (sEEG, DBS) | Disease-related rhythms, symptom markers, closed-loop control | Electrodes determined by clinical needs; sample selection bias |
| Cortical surface ECoG | Macroscopic cortical potentials and high-gamma | Geometry and covered area not equivalent to invasive microelectrode LFP |

(Applicable scope synthesized from Buzsáki et al., 2012, Nat Rev Neurosci; Pesaran et al., 2018, Nat Neurosci; Miller et al., 2007, J Neurosci; Oehrn et al., 2024, Nat Med.)

## Quality Control and Typical Artifacts

### Acquisition level: factors to check first

| Artifact/confound | Possible misinterpretation | Necessary checks and feasible controls |
| --- | --- | --- |
| **Line noise, power supply, and grounding** | Pseudo-narrowband peaks, false coherence | Check raw waveforms and reference/ground; apply notch filtering cautiously and report frequency and bandwidth |
| **Reference electrode contains brain activity** | Multi-channel synchrony, polarity reversal, or power differences | Compare monopolar and bipolar/local references; check the reference location |
| **Electrode movement, micro-movement, cable pulling** | Slow drift, false high frequencies, false state transitions | Synchronize behavior video/accelerometer; record impedance and bad channels |
| **Movement EMG and mechanical artifacts** | Abnormal high-gamma or transients | Behavior/EMG covariates, event exclusion, and sensitivity analysis |
| **Stimulus pulses and amplifier saturation** | False sharp waves, phase shifts, or "recovery oscillations" | Check saturation windows and the effects of blanking/interpolation; record stimulus synchronization |
| **Spike leakage into the LFP passband** | Misidentifying population firing as an independent high-frequency rhythm | Compare with spike/MUA, waveforms, and spectra; report filtering and resampling |
| **Filter ringing and non-causal filtering** | False pre-event responses, pseudo-oscillations near sharp waves | View raw waveforms; change filters and parameters, check edges and latency |
| **Non-stationary, non-sinusoidal, 1/f background signals** | Falsely reporting band-specific oscillations or PAC | Examine periodic peaks, waveform shapes, and aperiodic background; run surrogate-data tests |

Control bases are mainly found in (Pesaran et al., 2018, Nat Neurosci; Schomburg et al., 2012, J Neurosci; Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci; Aru et al., 2015, Curr Opin Neurobiol).

### Statistical and reproducibility checks

1. **Clearly distinguish independent units.** Channels, neurons, and trials do not automatically equal independent animals or patients; cross-subject inference should use statistical designs and confidence intervals at the matched level.
2. **Report the acquisition chain.** Electrode type, contact size and spacing, reference, sampling rate, hardware/software filtering, noise rejection, depth localization, task and behavioral state; key raw data segments should be re-checkable. (Pesaran et al., 2018, Nat Neurosci)
3. **Predefine or transparently report frequency bands.** If bands, time windows, PAC parameters, or event-detection thresholds are adjusted post hoc, report the entire search space and multiple-comparison correction; provide robustness analysis. (van Vugt et al., 2007, J Neurosci Methods; Tort et al., 2010, J Neurophysiol)
4. **Avoid methodological errors in time-frequency estimation.** There is a trade-off among window length, number of tapers, and bandwidth; for brief events, do not claim precise phase using low-frequency windows with too few cycles. (Prerau et al., 2017, Physiology)
5. **Test periodic peaks versus aperiodic background.** Distinguish relative baseline power changes from actual narrowband peaks and aperiodic slopes; pay special attention to non-sinusoidal harmonics. (Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci)
6. **Stress-test connectivity metrics against artifacts.** Compare re-referencing schemes, source distances, signal-to-noise ratios, common-input controls, and metrics such as imaginary coherence / wPLI; but these methods are not a guarantee that "all false connections have been eliminated." (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)
7. **Check whether waveforms/events are real.** For brief high-frequency events such as SWR, in addition to band power, review raw waveforms, duration, contamination by spikes or epileptiform discharges, laminar location, and state. (Buzsáki, 2015, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]]; Schomburg et al., 2012, J Neurosci)
8. **Separate prediction from mechanism validation.** Classification or closed-loop performance in pilot trials should be stated separately from independent samples, long-term replication, specificity, and clinical validity. (Little et al., 2013, Ann Neurol; Oehrn et al., 2024, Nat Med)

**[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]] conclusion:** Field potentials, cross-laminar current sinks/sources, and many types of brain rhythms are widely used observational targets across laboratories, but **that any particular frequency band has a fixed meaning in all laboratories, that a single recording can uniquely identify the source, and that any connectivity metric can prove causality** cannot currently be regarded as robust consensus. (Einevoll et al., 2013, Nat Rev Neurosci; Pesaran et al., 2018, Nat Neurosci)

## Representative Experiments or Applications

### A. Neural population rhythms and spatial organization

- **Spatial and cellular-correlated structure of hippocampal gamma.** Bragin et al. combined multi-site electrodes with cell firing in active rats to analyze the spatial distribution and coherence structure of gamma across hippocampal layers; this is an original observation of signal organization, not "gamma directly causes a cognitive process." (Bragin et al., 1995, J Neurosci)
- **Generation and functional models of hippocampal theta.** Buzsáki's review summarized possible contributions from entorhinal input, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3|CA3]] input, and dendritic currents; different models cannot yet be compressed into a single unified generator. (Buzsáki, 2002, Neuron)
- **Relationship between gamma frequency and input pathways.** Colgin et al. reported differential coupling of distinct gamma frequencies to hippocampal-related inputs, providing experimental support for the "frequency-selective routing" hypothesis, but different brain regions/tasks and causal direction need further testing. (Colgin et al., 2009, Nature)
- **Theta-gamma multi-scale coupling.** Belluscio et al. reported phase relationships between hippocampal theta and some gamma components; because PAC/phase-phase metrics can be affected by waveform shape, cross-method verification is important. (Belluscio et al., 2012, J Neurosci; Aru et al., 2015, Curr Opin Neurobiol)
- **Cross-region temporal relationships.** Sirota et al. found in rodents a phase bias between hippocampal theta phase and unit activity and local gamma in multiple cortical areas; interpretations about the specific information-transfer mechanism remain model inferences. (Sirota et al., 2008, Neuron)

### B. From correlation toward intervention

- **Hippocampal SWR and memory.** Jadhav et al. detected and interrupted awake SWR online and observed impaired learning and performance in a specific spatial alternation task, closer to a causal argument than merely reporting a ripple-behavior correlation; the conclusion remains limited by animals, task, and manipulation specificity. (Jadhav et al., 2012, Science; Buzsáki, 2015, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]])
- **Feedback/feedforward activity in the visual system.** van Kerkoerle et al. combined laminar field potentials, cross-region recordings, microstimulation, and pharmacological manipulation in monkey visual cortex, linking different propagation patterns of alpha and gamma to feedback and feedforward; this cannot be generalized to "whole-brain alpha = feedback, gamma = feedforward." (van Kerkoerle et al., 2014, PNAS)

### C. Clinical observations and closed-loop neuromodulation

- **Basal ganglia oscillations and dopamine state.** Brown et al. observed dopamine-dependent oscillations in deep recordings related to human Parkinson's disease, providing a basis for disease-related LFP biomarker research, but an observational association is not proof of causation. (Brown et al., 2001, J Neurosci)
- **Early validation of adaptive DBS.** Little et al. used a neural-signal-driven stimulation strategy and demonstrated feasibility in specific clinical scenarios; long-term external validity requires further study. (Little et al., 2013, Ann Neurol)
- **Pilot study of individualized long-term closed-loop.** Oehrn et al. reported a blinded randomized crossover feasibility comparison of adaptive versus conventional continuous DBS in Parkinson's disease patients; the study was limited in size and used individualized neural metrics, so it cannot be generalized into a unified algorithm for all patients. (Oehrn et al., 2024, Nat Med)

### D. Across recording modalities and slow fluctuations

- **Movement-related broadband activity in ECoG.** Miller et al. studied movement-related spectral changes in human cortical surface potentials, showing the utility of population field signals while reminding that ECoG and microelectrode LFP have different geometric sampling. (Miller et al., 2007, J Neurosci)
- **Interhemispheric slow fluctuations in human sensory cortex.** Nir et al. found cross-hemispheric correlations of slow spontaneous activity in human cortical recordings, supporting the study of large-scale common fluctuations, but correlation alone cannot prove unidirectional information transfer or direct connections between cortices. (Nir et al., 2008, Nat Neurosci)

### E. Forming a cross-method evidence chain with fMRI

- **Simultaneous recording and BOLD.** Logothetis et al. compared LFP, unit/multi-unit firing, and BOLD signals in monkey visual cortex, revealing a specific link between BOLD and local field signals. (Logothetis et al., 2001, Nature)
- **Non-simple mapping between bands and BOLD.** Magri et al. further showed that combinations of LFP power at different frequencies relate to BOLD amplitude/timing characteristics; "BOLD corresponds to only one LFP band" is not a universal law. (Magri et al., 2012, J Neurosci)

## Relationship to Other Methods

| Method | Complementary value with LFP | Why they cannot replace each other |
| --- | --- | --- |
| Single-unit/multi-unit electrophysiology (spike/MUA) | Contrast population field activity with neuronal output and spike-field locking | LFP is a mixed transmembrane current field; spike sorting gives the firing times of putative units |
| High-density probes such as Neuropixels | Simultaneously record broadband signals, LFP, and spikes at multiple depths to study laminar structure and brain-region dynamics | Channel density cannot automatically solve the current-source inverse problem; reference and spatial conductivity remain |
| EEG / MEG | Obtain large-scale temporal dynamics non-invasively, allowing mechanistic cross-checks with local electrophysiology | Induction geometry, head volume conduction, and inverse source localization constraints differ |
| ECoG / sEEG | Cover larger spaces clinically for network/pathological rhythm research | Contact scale, coverage, and selection bias differ from experimental microelectrodes |
| CSD | Enhances interpretation of net current sinks/sources through spatial profiles across laminar sites | CSD is a model transform of potential, not an independent synaptic-type measurement |
| fMRI (BOLD) | Links electrical activity to hemodynamic/metabolic proxies across spatial scales | BOLD has a slow time scale and depends on vascular coupling; it cannot replace LFP's millisecond waveforms |
| Calcium/voltage imaging | Provides additional constraints on cellular or local membrane activity with appropriate labeling and sampling | Fluorescence kinetics, cell selectivity, and recording range differ from extracellular voltage |
| Electrical stimulation, pharmacology, genetics, and closed-loop intervention | Tests whether a given band/event has a specific functional causal role | Recording correlated changes alone does not constitute a necessity/sufficiency proof |

(Method-level complementarity and interpretation boundaries are found in Buzsáki et al., 2012, Nat Rev Neurosci; Einevoll et al., 2013, Nat Rev Neurosci; Logothetis et al., 2001, Nature; Magri et al., 2012, J Neurosci; Pesaran et al., 2018, Nat Neurosci.)

**Typical cross-method path:** Record broadband extracellular signals in the same task, extract spikes and LFP separately; use laminar LFP/CSD to constrain possible transmembrane current locations, then test candidate mechanisms with pharmacological or timing-specific interventions, and test replication with another recording or independent cohort. Even so, cellular origins still require independent anatomical or molecular evidence. (Mitzdorf, 1985, Physiol Rev; Reimann et al., 2013, Neuron; Pesaran et al., 2018, Nat Neurosci)

## Related Nodes

| Associated candidate | Reason for association | Suggested items to check |
| --- | --- | --- |
| Neuropixels electrodes | High-density probes can jointly extract LFP and spikes | Verify whether the method node exists and whether publication is planned |
| Functional MRI | LFP—BOLD cross-modal measurement and inference boundaries | Verify published nodes and naming |
| Electrode arrays / depth EEG (sEEG) | Devices, implantation location, and contacts determine observation geometry | Whether an independent method node already exists |
| [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Electroencephalography\|Electroencephalography]] (EEG) / electrocorticography (ECoG) | Cross-scale relationships within extracellular field observation | Whether type and axis assignment are consistent |
| Current source density analysis (CSD) | Takes spatial derivatives of laminar potentials and infers sinks/sources | Suggested as a separate analysis-method node |
| Theta rhythm / Gamma oscillation / Sharp-wave ripple | Common LFP time-frequency phenotypes | Do not treat band labels as a single mechanism |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]] / Phase–amplitude coupling / Volume conduction | Data analysis and causal-inference boundaries | Check whether it belongs to the methods axis or the evidence axis |
| Deep brain stimulation / Adaptive DBS | LFP closed-loop feedback applications | Establish verified links with clinical translation nodes |

## References

The table below is grouped as **biophysical and measurement foundations → signal processing and statistics → neural circuit original experiments → cross-method and clinical applications**. The main text uses the English citation form "(author, year, journal abbreviation)", e.g. `(Buzsáki et al., 2012, Nat Rev Neurosci)`; two authors retain both surnames. DOI permanent links are given preferentially.

### A. Biophysical foundations, signal sources, and spatial interpretation

| In-text citation | Authors, year, and title | Journal, volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Buzsáki et al., 2012, Nat Rev Neurosci) | Buzsáki G, Anastassiou CA, Koch C (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | [DOI](https://doi.org/10.1038/nrn3241) | Theoretical review | Organizes transmembrane currents, geometric configurations, and synchrony; does not support equating LFP with a single synaptic process. |
| (Einevoll et al., 2013, Nat Rev Neurosci) | Einevoll GT, Kayser C, Logothetis NK, Panzeri S (2013). Modelling and analysis of local field potentials for studying the function of cortical circuits. | Nat Rev Neurosci 14:770–785 | [DOI](https://doi.org/10.1038/nrn3599) | Methods and models review | Summarizes forward models, signal analysis, and circuit interpretation; inference depends on model parameters. |
| (Pesaran et al., 2018, Nat Neurosci) | Pesaran B, Vinck M, Einevoll GT, et al. (2018). Investigating large-scale brain dynamics using field potential recordings: analysis and interpretation. | Nat Neurosci 21:903–919 | [DOI](https://doi.org/10.1038/s41593-018-0171-8) | Cross-scale methods review | Analyzes interpretation conditions for field potentials, large-scale networks, and connectivity metrics; not a single experimental conclusion. |
| (Herreras, 2016, Front Neural Circuits) | Herreras O (2016). Local Field Potentials: Myths and Misunderstandings. | Front Neural Circuits 10:101 | [DOI](https://doi.org/10.3389/fncir.2016.00101) | Critical methods review | Clarifies far-field, polarity, and geometric factors; its discussion is methodological and cannot be used to deny all local sources. |
| (Herreras et al., 2015, Neuroscience) | Herreras O, Makarova J, Makarov VA (2015). New uses of LFPs: Pathway-specific threads obtained through spatial discrimination. | Neuroscience 310:486–503 | [DOI](https://doi.org/10.1016/j.neuroscience.2015.09.054) | Methods review | Discusses distinguishing different input pathways via spatial profiles; identification ability depends on electrode density and models. |
| (Mitzdorf, 1985, Physiol Rev) | Mitzdorf U (1985). Current source-density method and application in cat cerebral cortex: investigation of evoked potentials and EEG phenomena. | Physiol Rev 65:37–100 | [DOI](https://doi.org/10.1152/physrev.1985.65.1.37) | Classic methods review | Clarifies the CSD framework and assumptions for laminar recordings; does not allow directly translating sink/source into excitation/inhibition. |
| (Kajikawa & Schroeder, 2011, Neuron) | Kajikawa Y, Schroeder CE (2011). How local is the local field potential? | Neuron 72:847–858 | [DOI](https://doi.org/10.1016/j.neuron.2011.09.029) | Original experiment | Multi-electrode experiments show far-field contributions cannot be ignored; cannot be extrapolated to all LFPs being non-local. |
| (Lindén et al., 2011, Neuron) | Lindén H, Tetzlaff T, Potjans TC, et al. (2011). Modeling the spatial reach of the LFP. | Neuron 72:859–872 | [DOI](https://doi.org/10.1016/j.neuron.2011.11.006) | Biophysical modeling | Source range is affected by morphology, synaptic distribution, and correlation; the range is not a universal constant across experiments. |
| (Katzner et al., 2009, Neuron) | Katzner S, Nauhaus I, Benucci A, et al. (2009). Local origin of field potentials in visual cortex. | Neuron 61:35–41 | [DOI](https://doi.org/10.1016/j.neuron.2008.11.016) | Original experiment | Supports relatively local sources under specific visual cortex stimulation and analysis conditions; not representative of all brain regions and frequency bands. |
| (Reimann et al., 2013, Neuron) | Reimann MW, Anastassiou CA, Perin R, et al. (2013). A biophysically detailed model of neocortical local field potentials predicts the critical role of active membrane currents. | Neuron 79:375–390 | [DOI](https://doi.org/10.1016/j.neuron.2013.05.023) | Biophysical model | Shows active membrane currents can contribute significantly to field potentials; still constrained by model construction assumptions. |

### B. Cross-modal evidence with BOLD measurement

| In-text citation | Authors, year, and title | Journal, volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Logothetis et al., 2001, Nature) | Logothetis NK, Pauls J, Augath M, et al. (2001). Neurophysiological investigation of the basis of the fMRI signal. | Nature 412:150–157 | [DOI](https://doi.org/10.1038/35084005) | Cross-modal original experiment | Simultaneous LFP, firing, and BOLD in monkey visual cortex; the relationship depends on region and experimental conditions. |
| (Magri et al., 2012, J Neurosci) | Magri C, Schridde U, Murayama Y, et al. (2012). The amplitude and timing of the BOLD signal reflects the relationship between local field potential power at different frequencies. | J Neurosci 32:1395–1407 | [DOI](https://doi.org/10.1523/JNEUROSCI.3985-11.2012) | Cross-modal original experiment | Compared relationships between different LFP bands and BOLD; a specific band cannot be converted into a universal BOLD scale. |

### C. High-frequency components and signal processing

| In-text citation | Authors, year, and title | Journal, volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Schomburg et al., 2012, J Neurosci) | Schomburg EW, Anastassiou CA, Buzsáki G, Koch C (2012). The Spiking Component of Oscillatory Extracellular Potentials in the Rat [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]. | J Neurosci 32:11798–11811 | [DOI](https://doi.org/10.1523/JNEUROSCI.0656-12.2012) | Original experiment and modeling | Confirmed high-frequency extracellular oscillations can contain significant spike components; high-frequency power is not all pure synaptic input. |
| (Ray & Maunsell, 2011, PLoS Biol) | Ray S, Maunsell JHR (2011). Different Origins of Gamma Rhythm and High-Gamma Activity in Macaque [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Brain Regions and Functional Organization/Visual Cortex\|Visual Cortex]]. | PLoS Biol 9:e1000610 | [DOI](https://doi.org/10.1371/journal.pbio.1000610) | Original experiment | Distinguished narrowband gamma rhythm from broadband high-gamma; the two cannot be called the same mechanism. |
| (van Vugt et al., 2007, J Neurosci Methods) | van Vugt MK, Sederberg PB, Kahana MJ (2007). Comparison of spectral analysis methods for characterizing brain oscillations. | J Neurosci Methods 162:49–63 | [DOI](https://doi.org/10.1016/j.jneumeth.2006.12.004) | Method comparison and simulation | Different spectral methods have time-frequency resolution and detection biases; there is no universally optimal algorithm. |
| (Prerau et al., 2017, Physiology) | Prerau MJ, Brown RE, Bianchi MT, et al. (2017). Sleep Neurophysiological Dynamics Through the Lens of Multitaper Spectral Analysis. | Physiology 32:60–92 | [DOI](https://doi.org/10.1152/physiol.00062.2015) | Signal processing review | Clarifies multitaper spectral estimation and bias/variance trade-offs; demonstrations are mainly based on sleep EEG. |
| (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, Haller M, Peterson EJ, et al. (2020). Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci 23:1655–1665 | [DOI](https://doi.org/10.1038/s41593-020-00744-x) | Methods research | Periodic peaks and aperiodic background can be confounded; parameterization results are limited by model fit and signal quality. |
| (Cole & Voytek, 2017, Trends Cogn Sci) | Cole SR, Voytek B (2017). Brain Oscillations and the Importance of Waveform Shape. | Trends Cogn Sci 21:137–149 | [DOI](https://doi.org/10.1016/j.tics.2016.12.008) | Methods review | Non-sinusoidal waveforms can cause harmonics and spurious coupling; an independent oscillator cannot be inferred from a single peak. |
| (Tort et al., 2010, J Neurophysiol) | Tort ABL, Komorowski R, Eichenbaum H, Kopell N (2010). Measuring [[TBF-BS/EN/03_Methods and Models/Data Analysis/Phase-Amplitude Coupling\|Phase-Amplitude Coupling]] Between Neuronal Oscillations of Different Frequencies. | J Neurophysiol 104:1195–1210 | [DOI](https://doi.org/10.1152/jn.00106.2010) | Signal analysis method | Proposed and evaluated methods for quantifying phase–amplitude coupling; significant PAC does not directly prove network causal roles. |
| (Aru et al., 2015, Curr Opin Neurobiol) | Aru J, Aru J, Priesemann V, et al. (2015). Untangling cross-frequency coupling in neuroscience. | Curr Opin Neurobiol 31:51–61 | [DOI](https://doi.org/10.1016/j.conb.2014.08.002) | Critical methods review | Demonstrates non-stationarity, waveforms, etc. causing spurious cross-frequency coupling; requires alternative hypotheses and control analyses. |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, et al. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clin Neurophysiol 115:2292–2307 | [DOI](https://doi.org/10.1016/j.clinph.2004.04.029) | Connectivity analysis method | Imaginary coherence reduces certain instantaneous-mixture false connections; it may also miss true near-zero-phase coupling. |
| (Vinck et al., 2011, Neuroimage) | Vinck M, Oostenveld R, van Wingerden M, et al. (2011). An improved index of phase-synchronization for electrophysiological data in the presence of volume-conduction, noise and sample-size bias. | Neuroimage 55:1548–1565 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.01.055) | Connectivity analysis method | Proposed weighted PLI and discussed biases; causal direction cannot be inferred from this metric alone. |
| (Bastos & Schoffelen, 2016, Front Syst Neurosci) | Bastos AM, Schoffelen JM (2016). A Tutorial Review of [[TBF-BS/EN/03_Methods and Models/Data Analysis/Functional Connectivity Analysis\|Functional Connectivity Analysis]] Methods and Their Interpretational Pitfalls. | Front Syst Neurosci 9:175 | [DOI](https://doi.org/10.3389/fnsys.2015.00175) | Methods tutorial review | Explains pitfalls of reference, volume conduction, common drive, and direction inference; not experimental causal proof. |

### D. Circuit rhythms, behavior, and intervention

| In-text citation | Authors, year, and title | Journal, volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bragin et al., 1995, J Neurosci) | Bragin A, Jandó G, Nádasdy Z, et al. (1995). Gamma (40–100 Hz) Oscillation in the [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]] of the Behaving Rat. | J Neurosci 15:47–60 | [DOI](https://doi.org/10.1523/JNEUROSCI.15-01-00047.1995) | Classic original experiment | Analyzed laminar distribution and cellular relationships of hippocampal gamma with multi-site electrodes; limited to corresponding animals and recording states. |
| (Buzsáki, 2002, Neuron) | Buzsáki G (2002). Theta Oscillations in the [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]. | Neuron 33:325–340 | [DOI](https://doi.org/10.1016/S0896-6273\(02\)00586-X) | Mechanism review | Organized candidate circuits and cognitive roles of hippocampal theta; specific functional models remain debated. |
| (Colgin et al., 2009, Nature) | Colgin LL, Denninger T, Fyhn M, et al. (2009). Frequency of gamma oscillations routes flow of information in the hippocampus. | Nature 462:353–357 | [DOI](https://doi.org/10.1038/nature08573) | Original experiment | Showed different hippocampal gamma frequencies couple to different input networks; not all information flow is determined by frequency. |
| (Belluscio et al., 2012, J Neurosci) | Belluscio MA, Mizuseki K, Schmidt R, et al. (2012). Cross-Frequency Phase–Phase Coupling between Theta and Gamma Oscillations in the [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]. | J Neurosci 32:423–435 | [DOI](https://doi.org/10.1523/JNEUROSCI.4122-11.2012) | Original experiment and analysis | Presented theta-gamma phase relationships; must handle harmonics, waveform, and statistical control issues. |
| (Sirota et al., 2008, Neuron) | Sirota A, Montgomery S, Fujisawa S, et al. (2008). Entrainment of Neocortical Neurons and Gamma Oscillations by the Hippocampal Theta Rhythm. | Neuron 60:683–697 | [DOI](https://doi.org/10.1016/j.neuron.2008.09.014) | Cross-region original experiment | Found phase biases between hippocampal theta and cortical neurons and gamma activity; some mechanistic interpretations remain inference. |
| (Jadhav et al., 2012, Science) | Jadhav SP, Kemere C, German PW, Frank LM (2012). Awake hippocampal sharp-wave ripples support spatial memory. | Science 336:1454–1458 | [DOI](https://doi.org/10.1126/science.1217230) | Closed-loop intervention original experiment | Interrupting awake SWR impaired specific spatial task performance; cannot be generalized to all memory types. |
| (Buzsáki, 2015, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]) | Buzsáki G (2015). Hippocampal sharp wave-ripple: A cognitive biomarker for episodic memory and planning. | [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]] 25:1073–1188 | [DOI](https://doi.org/10.1002/hipo.22488) | Large-scale research review | Summarized links between SWR and memory/planning; as a review it does not mean clinical biomarkers have been validated. |
| (van Kerkoerle et al., 2014, PNAS) | van Kerkoerle T, Self MW, Dagnino B, et al. (2014). Alpha and gamma oscillations characterize feedback and feedforward processing in monkey visual cortex. | PNAS 111:14332–14341 | [DOI](https://doi.org/10.1073/pnas.1402773111) | Recording combined with intervention experiment | Studied feedback/feedforward in the monkey visual system with laminar recording, stimulation, and pharmacology; cannot be unconditionally generalized to the whole brain. |

### E. Clinical and human cortical electrophysiology

| In-text citation | Authors, year, and title | Journal, volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Brown et al., 2001, J Neurosci) | Brown P, Oliviero A, Mazzone P, et al. (2001). [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/Dopamine\|Dopamine]] dependency of oscillations between subthalamic nucleus and pallidum in Parkinson's disease. | J Neurosci 21:1033–1038 | [DOI](https://doi.org/10.1523/JNEUROSCI.21-03-01033.2001) | Original human patient observation | Found basal ganglia oscillations in Parkinson's disease related to dopamine state; cannot independently prove oscillation is the cause. |
| (Little et al., 2013, Ann Neurol) | Little S, Pogosyan A, Neal S, et al. (2013). Adaptive deep brain stimulation in advanced Parkinson disease. | Ann Neurol 74:449–457 | [DOI](https://doi.org/10.1002/ana.23951) | Early clinical intervention experiment | Explored feasibility of pathology-rhythm-driven adaptive stimulation; limited support for long-term universal effectiveness. |
| (Oehrn et al., 2024, Nat Med) | Oehrn CR, Cernera S, Hammer LH, et al. (2024). Chronic adaptive deep brain stimulation versus conventional stimulation in Parkinson’s disease: a blinded randomized feasibility trial. | Nat Med 30:3345–3356 | [DOI](https://doi.org/10.1038/s41591-024-03196-z) | Randomized crossover feasibility trial | Provides pilot interventional evidence for individualized closed-loop DBS; small sample and individualized metrics cannot claim universal replacement of conventional DBS. |
| (Miller et al., 2007, J Neurosci) | Miller KJ, Leuthardt EC, Schalk G, et al. (2007). Spectral Changes in Cortical Surface Potentials during Motor Movement. | J Neurosci 27:2424–2432 | [DOI](https://doi.org/10.1523/JNEUROSCI.3886-06.2007) | Human cortical surface recording | Showed movement-related cortical surface spectral changes; ECoG and microelectrode LFP are not the same geometric scale. |
| (Nir et al., 2008, Nat Neurosci) | Nir Y, Mukamel R, Dinstein I, et al. (2008). Interhemispheric correlations of slow spontaneous neuronal fluctuations revealed in human sensory cortex. | Nat Neurosci 11:1100–1108 | [DOI](https://doi.org/10.1038/nn.2177) | Human intracranial electrophysiological observation | Supports correlation structure of interhemispheric slow fluctuations; correlation does not determine propagation direction or direct connections. |

- **Evidence level:** Experimental papers, modeling studies, reviews, and pilot clinical trials are listed side by side, but their causal proof strength cannot be interchanged. In particular, SWR manipulation, visual-system microstimulation/pharmacology, and observational studies with only coherence/power changes are different.
- **Source verification:** The above DOIs and main metadata were verified against journal pages or PubMed/PMC entries; the reference tables are not systematic reviews, nor exhaustive searches of all subsequent research.
