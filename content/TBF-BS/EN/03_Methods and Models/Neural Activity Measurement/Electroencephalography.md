---
publish: true
type: method
title: "Electroencephalography"
axis: Methods and Models
category: "Neural Activity Measurement"
core: false
description: "Electroencephalography (EEG) records potential differences related to population neural activity conducted through tissue via scalp electrodes; suitable for studying rapid neural dynamics and some clinical abnormalities, but signal origins, spatial localization, and interpretations of mental processes are limited by volume conduction, referencing, and model assumptions."
aliases:
  - EEG
  - electroencephalography
  - electroencephalogram
  - Scalp electroencephalography
  - Scalp EEG
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Electroencephalography

> **In one sentence:** Electroencephalography (EEG) uses multiple electrodes placed on the scalp to record **tiny potential differences between an electrode and a reference point**, for observing rapid electrophysiological dynamics of neuronal populations, event-related responses, and some clinical abnormalities; it is not a direct readout of single-neuron firing, the "activity level" of a brain region, or the content of thought. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

## Quick Understanding

Imagine many neurons in the cortex forming numerous tiny current sources with different orientations that change over time. Only when enough transmembrane currents superpose at appropriate geometric arrangements and time scales can the signal pass through cerebrospinal fluid, skull, and scalp and become a potential difference recordable by electrodes. **What scalp electrodes see is a spatial projection of mixed sources**, not the independent activity of a single neuron directly beneath the electrode. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

The advantages of EEG are that it is **non-invasive, easily repeatable, fast in temporal sampling, and can cover long periods of wakefulness and sleep**. It can detect post-stimulus potential changes (ERP), rhythm changes related to sensory and motor tasks, and clinically valuable epileptiform discharges. The history of human EEG traces back to Berger's report of scalp electrical signals, but modern research cannot replace today's biophysical and statistical models with those early interpretations. (Berger, 1929, Arch Psychiatr Nervenkr; Picton et al., 2000, Psychophysiology; Peltola et al., 2023, Epilepsia)

**The four things most worth remembering when reading EEG results:**

1. **"A signal at the electrode" does not mean "the neural source is directly beneath the electrode."** Tissue volume conduction and the reference electrode alter the scalp spatial distribution; source localization is an inverse problem with prior constraints. (Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)
2. **"Increased power in a band" does not mean "that mental ability increased."** Rhythmic peaks, aperiodic background, waveform harmonics, eye movements, and muscle activity can all affect power; in particular, no frequency band can be mapped one-to-one onto emotion, attention, or consciousness. (Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci; Whitham et al., 2007, Clin Neurophysiol)
3. **"Synchronization between channels" does not mean "direct information transfer between brain regions."** One source can project to multiple electrodes; common input, re-referencing, and volume conduction can produce spurious connectivity measures. (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)
4. **"A normal EEG on one occasion" does not mean "no epilepsy."** EEG observes only a particular recording time window; the detection rate of abnormal discharges depends on population, seizure type, recording length, and whether sleep is included. (Bouma et al., 2016, Eur J Neurol; Hernandez-Ronquillo et al., 2023, Neurol Clin Pract)

### Common Observables and Research Questions

| EEG observable | Question researchers commonly ask | Interpretive constraints that must be attached |
| --- | --- | --- |
| Raw potentials and their scalp distribution | When do transient changes occur? How is voltage distributed across electrodes? | Reference, sensor positions, and volume conduction |
| Event-related potentials (ERP) | Does a reproducible potential change occur after an event? | Trial alignment, baseline, filtering, phase locking, and overlap |
| Spectral power, instantaneous phase, and time–frequency plots | How is activity organized in frequency and how does it evolve over time? | Periodic peaks/aperiodic background, window length, and waveform shape |
| Event-related desynchronization/synchronization (ERD/ERS) | How does power in a frequency range change around a task? | Different statistic from ERP; does not directly indicate fewer or more neurons firing |
| Source localization (EEG source imaging) | Which candidate brain sources are more likely to explain the scalp signal under a model? | Head model, electrode spatial sampling, priors, and non-uniqueness of the solution |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]], phase lag, cross-frequency relationships | Is there a statistical temporal relationship between signals? | Common drive, conduction, mixing, and statistical bias |
| Clinical waveforms and events | Were epileptiform discharges or abnormal rhythms meeting operational criteria recorded? | Requires clinical history, classification, and clinician interpretation; not "self-diagnosis from the image" |

Definitions and boundaries of related observations are discussed in (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Picton et al., 2000, Psychophysiology; Michel & Brunet, 2019, Front Neurol; Kane et al., 2017, Clin Neurophysiol Pract).

## Principles and Experimental Workflow

### 1. Directly Measured Quantity and Possible Neural Sources

**Direct measurement:** The EEG amplifier records the voltage difference between the active electrode and a chosen reference, typically presented as a waveform changing over time. The recorded value can be summarized as `V_channel(t) = V_active(t) − V_reference(t)`; therefore the default assumption that "the reference electrode is at zero potential and has no neural activity" generally does not hold. Ground and reference are also not the same concept. Arbitrary re-referencing is a linear transformation of existing channels and cannot create new physiological information out of nothing. (Buzsáki et al., 2012, Nat Rev Neurosci; Keil et al., 2014, Psychophysiology)

**Biophysical sources:** In many scalp-EEG contexts, the transmembrane currents of cortical neuronal populations whose spatial orientation is relatively ordered and whose activity is relatively coordinated in time are an important source, with dendritic postsynaptic currents often playing a major role. Action-potential-related currents, other membrane currents, and non-neurophysiological sources can also affect the measurement; not all neuronal activity can generate a distinguishable signal at the scalp. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

**Volume conduction and directional sensitivity:** The orientation of currents, conductivity properties of head tissues, sensor positions, and cancellation among sources determine the scalp potential map. Deep, relatively enclosed, or unfavorably oriented neural sources may contribute little to scalp EEG. "Where the maximum amplitude is on the scalp map" cannot serve directly as the coordinates of the intracranial source. (Michel & Brunet, 2019, Front Neurol; Buzsáki et al., 2012, Nat Rev Neurosci)

### 2. Electrode Systems and Acquisition Configuration

- **Sensor placement:** Human scalp EEG studies often place sensors according to the 10–20 or denser extended systems. Electrode number, true three-dimensional positions, and head circumference/brain morphology affect cross-person comparisons and source localization; clinical and research systems do not have entirely identical goals. (Seeck et al., 2017, Clin Neurophysiol)
- **Electrode–skin interface:** Wet electrodes, dry electrodes, and other approaches each involve noise and wearability trade-offs; contact quality, impedance, cable movement, sweat, and amplifier input impedance jointly affect the signal. Impedance is not a value that uniquely determines quality independently of device and environment. (Kappenman & Luck, 2010, Psychophysiology)
- **Recording chain:** Document sensor identifiers, actual electrode coordinates, reference/ground, amplifier and hardware filtering, sampling rate, event-trigger latency, stimulus/video synchronization, subject state, and environmental conditions. Anti-aliasing and digitization requirements for the intended frequency band must be met. (Keil et al., 2014, Psychophysiology; Peltola et al., 2023, Epilepsia)
- **Research protocols and clinical norms should be used distinctly:** Cognitive ERP studies can refer to specific reporting guidelines; routine clinical/sleep EEG should prioritize the standards of the actual institution and applicable societies. Research-grade high-density equipment, clinical standard montages, and bedside continuous monitoring cannot be treated directly as the same protocol. (Picton et al., 2000, Psychophysiology; Peltola et al., 2023, Epilepsia)

### 3. Recommended Workflow from Raw Recordings to Interpretable Results

1. **Define the goal and main contrasts.** Decide in advance whether the focus is ERP, rhythms, sleep staging, clinical discharge detection, source localization, connectivity estimation, or BCI decoding; define electrodes/regions of interest, time windows, frequency bands, statistical comparisons, and exclusion criteria for the primary outcomes. (Keil et al., 2014, Psychophysiology)
2. **Acquire continuous raw signals.** Preserve raw broadband data and complete event records wherever possible; check hardware saturation, dropped samples, trigger drift, bad electrodes, and reference settings. (Peltola et al., 2023, Epilepsia; Kappenman & Luck, 2010, Psychophysiology)
3. **Mark and verify artifacts.** Use raw waveforms, electrooculography (EOG), video, or electromyography (EMG) to distinguish eye movements, blinks, muscle, cardiac, contact instability, sweating, and environmental noise; annotate each type of exclusion or correction. (Jung et al., 2000, Psychophysiology; Whitham et al., 2007, Clin Neurophysiol)
4. **Preprocess and re-reference.** Check abnormal channels, interpolate appropriately, and re-reference; document filter type, order, cutoff/transition band, phase response, and anti-aliasing before resampling. Standardized processing pipelines can be used, but "software defaults" cannot replace parameter review. (Bigdely-Shamlo et al., 2015, Front Neuroinform; Widmann et al., 2015, J Neurosci Methods)
5. **Optional blind source separation.** ICA can help identify eye-movement, muscle, and cardiac-related components; automatic component classification provides candidate labels rather than ground truth, and one must inspect spatial topology, time course, spectra, and whether the removed data contained brain signals. (Jung et al., 2000, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage)
6. **Construct metrics matched to the question.**
   - **ERP:** Epoching, alignment, baseline correction, averaging or single-trial models; note temporal overlap and differing trial counts across subjects. (Picton et al., 2000, Psychophysiology)
   - **Time–frequency/rhythms:** Use appropriate time–frequency windows; distinguish evoked/non-phase-locked power from time-domain ERP, and examine periodic peaks versus aperiodic background. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Donoghue et al., 2020, Nat Neurosci)
   - **Source estimation:** Determine the head forward model, sensor positions, prior constraints, and inverse-solution method, and report uncertainty; use individual MRI and real electrode coordinates where feasible. (Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)
   - **Connectivity:** First examine mixing, reference, sample length, and common-source effects, and report multiple metrics when necessary; do not claim causality from connectivity strength alone. (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage)
7. **Statistical testing and generalization.** Correctly identify the hierarchy of independent subjects, trials, and electrodes; control for the large number of comparisons across time × frequency × electrodes. Permutation cluster tests are commonly used to control overall effects; each point within a cluster should not be interpreted as independently significant, still less should the first significant sample point be automatically reported as the precise onset of a neural mechanism. (Maris & Oostenveld, 2007, J Neurosci Methods)
8. **Save reproducible outputs.** Share permissible data, complete montage and event metadata, exclusion lists, software versions, parameters, analysis code, and a distinction between exploratory and confirmatory analyses. EEG-BIDS can provide a common structure for organizing data; EEGLAB, FieldTrip, and MNE-Python are optional tools, not guarantees that their results are naturally equivalent. (Pernet et al., 2019, Sci Data; Delorme & Makeig, 2004, J Neurosci Methods; Oostenveld et al., 2011, Comput Intell Neurosci; Gramfort et al., 2013, Front Neurosci)

### 4. Frequency-Band Labels Are Operational Definitions Only

The following are **common approximate naming examples in adult research**, not internationally unified diagnostic thresholds invariant across ages, diseases, brain regions, and devices; formal studies must report actual band boundaries and individual peak frequencies in their methods.

| Frequency band | Common example frequencies (Hz) | Should be cautiously understood as |
| --- | ---: | --- |
| delta (δ) | approx. 0.5–4 | Slow fluctuations; strongly dependent on sleep, age, and state |
| theta (θ) | approx. 4–8 | Low-frequency organization related to task and state, not exclusive to memory |
| alpha (α) | approx. 8–13 | Related to waking sensory/attentional state, with individual differences in peak frequency |
| beta (β) | approx. 13–30 | Can be related to movement and other tasks, not a single "attention index" |
| gamma (γ) | commonly approx. 30–80 and above, across different subranges | High-frequency components may be contaminated by facial/temporal muscle EMG, and narrowband versus broadband differences exist |

(Non-uniqueness of frequency bands and meanings: Cohen, 2017, Trends Neurosci; Klimesch, 2012, Trends Cogn Sci; Cole & Voytek, 2017, Trends Cogn Sci; Whitham et al., 2007, Clin Neurophysiol.)

## What Can and Cannot Be Answered

### Questions Answerable More Directly or Under Explicit Conditions

- **"After an external stimulus or internal event, what is the time course of the potential?"** ERP amplitude, polarity, latency, and scalp distribution are valuable, but when comparing conditions one must control physical stimulus differences, reaction time, overlap, and baseline. (Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)
- **"Which frequency features co-vary with behavior/state?"** Task-related power or phase changes in alpha, mu, beta, etc. can be quantified, and their relationships to perception/action tested against individuals and experimental designs. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Klimesch, 2012, Trends Cogn Sci)
- **"Were abnormal rhythms or epileptiform discharges observed?"** Under trained clinical interpretation and appropriate recording conditions, diagnostic, classification, and risk information can be provided; detection rate depends on recording duration and patient characteristics. (Kane et al., 2017, Clin Neurophysiol Pract; Tatum et al., 2018, Clin Neurophysiol)
- **"How do sleep stages and related rhythms change?"** EEG is an important component of polysomnography, but complete clinical staging generally also requires EOG, EMG, and other information. (Silber et al., 2007, J Clin Sleep Med; Peltola et al., 2023, Epilepsia)
- **"Can a task label be predicted from EEG features or used to drive interaction?"** BCI models can be trained under defined experimental protocols, but performance and calibration drift must be validated in independent sessions/subjects. (Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng)

### Questions That Cannot Be Confirmed from Scalp EEG Alone

| Common over-inference | Why it fails | What is needed additionally |
| --- | --- | --- |
| "Change at electrode Fz = activation of a precise frontal brain region" | The electrode signal is a spatial mixture of multiple sources; the inverse problem is non-unique | Individual head model, precise electrode positions, source estimation, and cross-modal validation |
| "High alpha = necessarily stronger focus/relaxation" | The generation, suppression, and functional correlates of alpha differ across tasks | Task controls, baseline, behavioral measures, and state constraints |
| "Increased gamma = a specific neural circuit is communicating" | EMG, broadband shifts, non-sinusoidal waveforms, and source mixing can all affect high-frequency power | EMG/eye-movement checks, spectral parameterization, local recordings, or intervention |
| "[[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]] between two electrodes = two brain regions transferring information" | Volume conduction, common reference, and a third source can create spurious links | Source-level analysis, lag-sensitive metrics, surrogate models, and intervention |
| "Change in an ERP component = direct reading of a single mental process" | The same waveform component can be affected by multiple perceptual, task, attentional, and behavioral factors | Orthogonal task manipulations, competing explanations, and independent replication |
| "No discharge observed = no epilepsy" | Intermittent abnormalities may not appear in the recording window | History, video EEG, repeat/sleep/ambulatory EEG as indicated |
| "Accurate EEG decoding = the causal coding mechanism of neural information was found" | Predictive models may exploit confounds, data leakage, or highly correlated proxy signals | Appropriate cross-validation, external data, and interventional verification |

These boundaries are jointly supported by source-localization, spectral, connectivity, and clinical studies rather than established by any single study. (Michel & Brunet, 2019, Front Neurol; Donoghue et al., 2020, Nat Neurosci; Haufe et al., 2014, Neuroimage; Bouma et al., 2016, Eur J Neurol)

### Three Sets of Competing Explanations to Keep Side by Side

**1. Is an ERP a newly generated evoked response, or a phase adjustment of an ongoing rhythm?** Classic ERP studies demonstrated stimulus-locked potentials, while the analysis by Makeig et al. suggests that part of the visual ERP can be formed by phase adjustment of ongoing EEG processes. More than one source mechanism may be present in a given dataset, and the two cannot be written as necessarily mutually exclusive. (Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)

**2. Can source localization "solve the poor spatial resolution of EEG"?** High-density electrodes and individual-MRI head models can improve performance on some localization tasks, but the improvement comes from additional measurements and model constraints and cannot make the inverse solution unique. Taking epilepsy surgery cohorts as an example, research samples and outcome-validation methods cannot be generalized unfiltered to healthy subjects or other pathologies. (Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)

**3. Does a significant power change necessarily mean a newly generated neural oscillation?** A change in the slope of the spectral background or harmonics of non-sinusoidal waveforms can produce apparently new band differences. When judging "there is rhythmic activity," genuine narrowband peaks, time-domain waveforms, and aperiodic components should be examined together. (Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci)

## Spatial and Temporal Scales and Applicable Subjects

### Temporal Resolution and Observation Range

- EEG recordings can characterize potential changes on the **millisecond scale**; but final temporal resolution also depends on sampling rate, analog/digital filtering, time windows, stimulus synchronization error, and the observed process itself. Fast temporal sampling does not mean the onset time of the active source can be precisely traced. (Picton et al., 2000, Psychophysiology; Widmann et al., 2015, J Neurosci Methods)
- Single-trial EEG often has low signal-to-noise ratio; ERP averaging helps extract event-related components but can also mask single-trial variability or blur responses with different latencies into broader components. (Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)
- There is a trade-off between frequency resolution and localization of brief events; for overly short data windows one cannot claim to precisely measure the stable phase of a slow rhythm. ERP and event-related band-power analyses also need to be reported separately. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Keil et al., 2014, Psychophysiology)

### Spatial Resolution and the Inverse Problem

- **The number of electrodes is not the number of independent brain sources**, and the physical spacing of electrodes is not directly the actual spatial resolution of brain sources; the skull and other tissues alter signal distribution. (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol)
- Brain-source reconstruction depends on true electrode positions, head conductivity/geometry models, candidate source space, and prior rules. Brodbeck et al.'s prospective study in epilepsy surgery patients showed that dense montages plus individual MRI cannot be equated with template models/sparse montages. (Brodbeck et al., 2011, Brain)
- Even after transforming into source space, connectivity estimates can be affected by source leakage and multiple common sources; a single sensor-level "synchronization map" can hardly prove direct structural connections or causal transmission. (Nolte et al., 2004, Clin Neurophysiol; Bastos & Schoffelen, 2016, Front Syst Neurosci)

### Common Use Scenarios

| Scenario | Why EEG is suitable | Main limitations |
| --- | --- | --- |
| Sensory and cognitive experiments in healthy subjects | High temporal sensitivity to stimuli and responses, repeatable many times | ERP task confounds, artifacts, and component interpretation |
| Non-invasive observation in children, adults, and the elderly | Measurements and longitudinal follow-up can be arranged according to research conditions | Age, cooperation, development, and individual differences |
| Sleep experiments and polysomnography | Continuous monitoring of slow waves, spindle-like rhythms, etc. during sleep | Clinical sleep staging cannot rely on any arbitrary single EEG channel |
| Routine/sleep EEG in epilepsy clinics | Identifies some epileptiform events and aids classification | A single negative recording has limited sensitivity |
| Ambulatory EEG, long-term video EEG | Increases recording windows and captures naturally occurring events | Artifacts, rarity of events, cost, and compliance |
| Continuous EEG in the ICU | Observes specific critical-care EEG backgrounds and electrographic seizures | Waveform terminology, disease context, and intervention decisions require professional integration |
| BCI, neurofeedback, or wearable experiments | Non-invasive, signals can be extracted in real time and interaction iterated | Noise in movement settings, model drift, and external validity |

(The above scenarios are summarized from Peltola et al., 2023, Epilepsia; Silber et al., 2007, J Clin Sleep Med; Hirsch et al., 2021, J Clin Neurophysiol; Lotte et al., 2018, J Neural Eng.)

## Quality Control and Common Artifacts

### Artifact Checklist for Acquisition and Preprocessing

| Artifact or design issue | Common misjudgment | Key control and reporting points |
| --- | --- | --- |
| Eye movements, blinks, periocular muscle activity | Frontal slow waves/event potentials, spurious low-frequency connectivity | Synchronized EOG, video, ICA component review, and condition balancing |
| Temporal/masseter, neck, and scalp EMG | Fake beta/gamma/high-gamma power and task effects | Rest/movement condition controls, EMG recordings, inspection of raw high-frequency spectra |
| Poor electrode contact, sweating, and cable sway | Huge slow drifts, abrupt spikes, fake stimulus responses | Impedance and contact-quality logs, bad-channel handling, behavior/movement markers |
| Reference electrode containing brain activity or noise | Spurious cross-channel synchrony, topology changes | Report the original reference and each re-reference; sensitivity analysis |
| Line noise, lighting/charger, and power interference | Spurious narrowband peaks or harmonics | Inspect raw spectra and equipment wiring; cautious notch filtering and documentation of settings |
| Inappropriate high-pass/low-pass or zero-phase filtering | Spurious peaks, pre-event "pre-responses," false latencies | Show waveforms before and after filtering; report the complete transfer characteristics |
| Unsuitable downsampling and edge handling | Frequency aliasing, time–frequency window edge distortion | Anti-aliasing filtering, reasonable epoching/padding, and edge inspection |
| Excessive ICA/automatic artifact rejection | Deleting genuine brain responses, introducing group-different censoring | Keep each component-rejection decision, inspect components and data-retention rate |
| Periodic/aperiodic not separated, non-sinusoidal waveforms | Mistaking background or harmonic changes for independent oscillations | Check narrowband peaks, aperiodic parameters, time-domain waveforms, and simulation controls |
| Unequal condition or population sample sizes | False positives, statistics treating electrodes/trials as independent subjects | Report independent units, trial counts, SNR, exclusion rates, and confidence intervals |
| BCI training/test set leakage | Inflated cross-validation performance | Separate by subject, session, and task condition; independent external validation |

Artifacts and handling sources: (Jung et al., 2000, Psychophysiology; Kappenman & Luck, 2010, Psychophysiology; Whitham et al., 2007, Clin Neurophysiol; Widmann et al., 2015, J Neurosci Methods; Tanner et al., 2015, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage; Donoghue et al., 2020, Nat Neurosci).

### Four Analytical Errors That Are Easily Overlooked

**Filtering introduces temporal order that does not exist.** Tanner et al. showed in a language ERP study that inappropriate high-pass filtering can create spurious peaks before the real effect. When discussing processing order in terms of "one component being earlier than another," one must first verify that the filter did not create that time difference. (Tanner et al., 2015, Psychophysiology; Widmann et al., 2015, J Neurosci Methods)

**ICA labels are not real proof of physical sources.** Both traditional ICA and ICLabel can improve artifact-handling efficiency, but components can contain mixed sources and mis-removal affects genuine brain signals. Decisions to remove components should be saved, field patterns and spectra inspected, and automatic classification should not be used as an unreviewed step. (Jung et al., 2000, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage)

**Connectivity metrics cannot "solve all mixing problems."** The imaginary part of coherence and weighted phase-lag indices can reduce one class of zero-lag volume-conduction bias, but they can also reduce detection of genuine near-zero-phase connectivity and cannot automatically eliminate common drive and other confounds. (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)

**Machine-learning accuracy is not a map of neural mechanisms.** BCI cross-session drift, train–test leakage, and interpretation of classifier weights all require independent evaluation; hotspots in classifier weights should not be depicted directly as "brain regions performing a function." (Haufe et al., 2014, Neuroimage; Lotte et al., 2018, J Neural Eng)

### Minimum Reproducibility and Transparency Checklist

1. **Subjects:** Age range, task, state, clinical indications, number of independent samples, trials, and electrodes should be explicitly recorded at distinct levels rather than replacing sample size with "total number of data points." (Keil et al., 2014, Psychophysiology)
2. **Acquisition:** Electrode layout, specific montage coordinates, reference point, impedance/contact strategy, hardware, synchronization error, and raw sampling information should be re-checkable. (Seeck et al., 2017, Clin Neurophysiol; Kappenman & Luck, 2010, Psychophysiology)
3. **Analysis:** Specify filtering, bad channels, interpolation, ICA, epoching, baseline, power estimation, and source-localization parameters, and save exploratory changes. (Bigdely-Shamlo et al., 2015, Front Neuroinform; Widmann et al., 2015, J Neurosci Methods)
4. **Statistics:** Control multiple comparisons; report the actual test level for large spatiotemporal cluster effects and avoid over-precise localization of positions within a cluster. (Maris & Oostenveld, 2007, J Neurosci Methods)
5. **Sharing and recomputation:** Use EEG-BIDS or an equivalent readable structure to save events, electrodes, channels, documentation, and scripts; report analysis software and versions. (Pernet et al., 2019, Sci Data; Delorme & Makeig, 2004, J Neurosci Methods; Oostenveld et al., 2011, Comput Intell Neurosci; Gramfort et al., 2013, Front Neurosci)
6. **Generalization:** Do not declare that an ERP, frequency band, or model replicated in one subject group holds for all ages, disease states, devices, and real-world settings. (Cohen, 2017, Trends Neurosci; Keil et al., 2014, Psychophysiology)
7. **Clinical and neurofeedback:** Report normative recommendations, clinical diagnostic accuracy, pilot interventions, control groups, and blinded results separately; for neurofeedback pay special attention to sham-feedback controls and pre-registration. (Peltola et al., 2023, Epilepsia; Ros et al., 2020, Brain)

**Overall judgment:** The basic method of measuring brain electrical activity by scalp EEG and a large body of waveform phenomena have a solid historical and cross-disciplinary foundation; but cross-level interpretations such as "a specific band universally points to a certain mental process," "a single EEG montage precisely identifies the intracranial cause," or "connectivity metrics prove direct causal information flow" have not thereby automatically become valid. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

## Representative Experiments or Applications

### A. Historical Foundations, Event-Related Potentials, and Cognitive Research

- **Early human scalp recording.** Berger's series of reports pioneered the path of human EEG research; its significance is showing that brain-related electrical activity can be recorded from the scalp, and one cannot simply inherit all of that era's speculations about function. (Berger, 1929, Arch Psychiatr Nervenkr)
- **N400 and semantic incongruity.** In classic experiments in which subjects read sentences, Kutas and Hillyard found that semantically inappropriate endings were associated with changes in the event-related potential, establishing a milestone of language-cognition ERP. The conclusion is an electrophysiological effect under a specific task, not that N400 is generated by only one language brain region. (Kutas & Hillyard, 1980, Science)
- **Different source models of ERP.** Makeig et al.'s analysis of visually evoked responses showed that part of the averaged event-related potential can be contributed by phase adjustment of ongoing EEG processes; this can be kept alongside the traditional evoked-summation view as a mechanism to be identified. (Makeig et al., 2002, Science)
- **The P300 family.** Polich's integrative model discusses the relationship of P3a/P3b to novelty detection, attention, and memory updating; a change in P300 amplitude cannot independently diagnose a particular cognitive ability. (Polich, 2007, Clin Neurophysiol)
- **Auditory mismatch negativity (MMN).** Näätänen et al. summarized MMN evidence related to changes in auditory stimuli, showing that EEG can study auditory change-detection processes while adaptation and acoustic differences must be controlled. (Näätänen et al., 2007, Clin Neurophysiol)

### B. Cortical Rhythms, Sleep, and State Research

- **Sensorimotor ERD/ERS.** Pfurtscheller and Lopes da Silva described task/movement-related band-power changes and ERP as different measures, laying an operational framework for modern time–frequency analysis. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)
- **Alpha and attentional selection.** Klimesch synthesized human alpha research and proposed mechanistic models of inhibition and rhythmic temporal organization; the direction, location, and function of alpha in different tasks must be validated against behavior. (Klimesch, 2012, Trends Cogn Sci)
- **Thalamocortical sleep oscillations.** Steriade et al. brought together cross-scale evidence on cells, circuits, sleep states, and EEG rhythms; mapping a specific human scalp waveform one-to-one onto cellular mechanisms still requires more constraints. (Steriade et al., 1993, Science)
- **Sleep staging and memory.** Silber et al. discussed operational methods for adult sleep staging, and Rasch and Born summarized sleep, rhythm, and memory research; "a sleep waveform correlates with memory" cannot be rewritten from observation into a causal law on observation alone. (Silber et al., 2007, J Clin Sleep Med; Rasch & Born, 2013, Physiol Rev)

### C. Clinical Epilepsy Diagnosis, Monitoring, and Source Localization

- **Detection limits of one routine EEG.** Bouma et al.'s systematic review showed that after a first unprovoked seizure, the diagnostic performance of routine EEG depends on adult/pediatric samples and the specific detection definition; a negative result is not exclusionary evidence. (Bouma et al., 2016, Eur J Neurol)
- **Risk assessment after a first seizure.** The AAN–AES guideline combines epileptiform EEG abnormalities with prior brain injury, imaging findings, etc. for recurrence-risk judgment; a single EEG waveform cannot be turned into a prescription. (Krumholz et al., 2015, Neurology; Tatum et al., 2018, Clin Neurophysiol)
- **Value of different examination durations.** Hernandez-Ronquillo et al. compared first/repeat routine EEG with ambulatory EEG in a prospective cohort after a first single unprovoked seizure; longer ambulatory recordings were more likely to detect some events. That detection advantage cannot be turned directly into a uniform monitoring strategy for all clinical populations. (Hernandez-Ronquillo et al., 2023, Neurol Clin Pract)
- **Standardized language for continuous EEG in critical care.** ACNS terminology provides a common reporting language for periodic/rhythmic patterns and electrographic events; whether different waveforms require treatment must be integrated with the patient's context and clinical judgment. (Hirsch et al., 2021, J Clin Neurophysiol)
- **Preoperative source localization with high-density EEG.** Brodbeck et al. compared source estimates with surgical outcomes in a cohort of epilepsy patients undergoing surgery, validating clinical potential under specific conditions while also reflecting the impact of individual head models and electrode coverage on localization. (Brodbeck et al., 2011, Brain)
- **Seizure classification and EEG observation must be separated.** The ILAE 2025 update concerns clinical epileptic seizure classification, not EEG acquisition standards; "events observed only on the electroencephalogram" cannot be conflated directly with the clinical seizures addressed by that classification. (Beniczky et al., 2025, Epilepsia)

### D. Brain–Computer Interfaces, Prediction, and Neurofeedback

- **EEG for BCI interaction.** Wolpaw et al. reviewed the technical foundations of EEG-driven communication/control; Lotte et al. organized machine-learning classifiers and noted the influence of training data, individual calibration, and environmental changes on performance. A predictable motor-imagery label is not "reading an individual's arbitrary thoughts." (Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng)
- **The control problem in neurofeedback.** Ros et al. proposed the CRED-nf reporting checklist, emphasizing sham feedback, adequate controls, blinding, pre-registration, and tests of specific mechanisms; a consensus protocol is not a conclusion that its clinical efficacy has been proven. (Ros et al., 2020, Brain)

## Relationships with Other Methods

| Adjacent method | How it complements EEG | Why it cannot be simply equated |
| --- | --- | --- |
| **Local field potential (LFP)** | Intracranial local fields and large-scale scalp projections constrain each other and can test some rhythm sources | LFP and scalp EEG differ in electrode geometry, signal mixing, and depth coverage |
| **Neuropixels electrodes / unit firing** | Compare population firing timing, cross-layer fields, and EEG band features | EEG cannot replace spike sorting, cell-type identification, or unit counting |
| **Electrocorticography (ECoG) / stereo EEG (sEEG)** | Under clinical indications, provide electrophysiological evidence closer to cortex or deep structures | Invasive recordings have selection bias and cannot be directly converted to scalp-electrode amplitudes |
| **[[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] (MEG)** | Complement EEG by observing fast electromagnetic fields; with models can constrain source location | The two differ in sensitivity to source orientation, conducting tissue, and sensor geometry |
| **Functional magnetic resonance imaging (fMRI)** | Blood-oxygen dynamics and fast electrical EEG activity form complementary measurements | BOLD is a slow neurovascular proxy, not current/firing |
| **Structural MRI** | Provides individual head tissue geometry and candidate source space, improving some source-estimation constraints | MRI does not provide the instantaneous electrical activity of scalp EEG |
| **Eye tracking/EOG, facial muscle/EMG, video** | Identify oculomotor and muscle artifacts and mark behavioral states | Quality control or multimodal supplement, not a readout of brain sources |
| **Polysomnography (PSG)** | EEG is used together with EOG, EMG, respiration, etc. for sleep analysis | EEG alone usually cannot complete a full sleep-disorder evaluation |
| **Electrical stimulation, TMS, pharmacological and task interventions** | Test candidate causal mechanisms of EEG–function links by manipulating processes | Correlations observed in EEG are not proof of necessity or sufficiency |

The above relationships are a synthesis of cross-method research designs, with references (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol; Steriade et al., 1993, Science; Silber et al., 2007, J Clin Sleep Med).

**A relatively robust cross-method research chain:** Within a pre-defined task/clinical question, first use EEG to define reproducible event or spectral differences, then use eye tracking/EMG, source models, behavior, and independent replication to rule out the main alternative explanations; where feasible use LFP, unit firing, ECoG/MEG, or appropriate interventions to test circuit mechanisms. Each added method only adds a new constraint; it cannot automatically fill every inferential gap between different spatial scales. (Cohen, 2017, Trends Neurosci; Michel & Brunet, 2019, Front Neurol)

## Related Nodes

| Candidate related nodes (currently plain text) | Knowledge association | Suggested manual handling |
| --- | --- | --- |
| Local field potential | Shared biophysical basis; difference in spatial sampling between intracranial and scalp | Verify existing nodes and wikilink target paths |
| Neuropixels electrodes | Joint comparison of LFP, spikes, and scalp signals | Verify whether external release is planned |
| Functional magnetic resonance imaging | Boundary between electrophysiology and the BOLD neurovascular proxy | Verify whether the method node already exists in the Vault |
| Event-related potential (ERP) | Commonly used under EEG but with independent methodological details | Suitable for splitting into a data-analysis or method node |
| Power spectrum analysis / time–frequency analysis | Band power, phase, and aperiodic background | Check existing categories in the Methods axis |
| EEG source localization | Inverse problem, forward head model, electrode coordinates | Suggest a separate method node |
| [[TBF-BS/EN/03_Methods and Models/Neural Activity Measurement/Magnetoencephalography\|Magnetoencephalography]] (MEG) | Non-invasive fast electromagnetic measurement | Check naming and category |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]] / functional connectivity | Correlation, phase, and inference about mixed sources | Separately define association, direction, and causality |
| Independent component analysis (ICA) | EEG artifact processing and decomposition | Distinguish general algorithms from EEG applications |
| Epileptiform discharges / sleep spindles | Common observed phenotypes, not the same thing as acquisition methods | Decide whether they fit better as concept, clinical, or question nodes |
| Brain–computer interface / neurofeedback | Control and translation uses of EEG signals | Verify whether they belong to the Applications and Translation axis |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] | Standards, statistics, and cross-sample validation in EEG research | Check the Vault first to avoid duplication with cross-topic nodes |

## References

The main text uses the format `(author et al., year, journal abbreviation)`; for two authors both surnames are retained, e.g. `(Michel & Brunet, 2019, Front Neurol)`. The tables below distinguish **original research, prospective clinical studies, systematic reviews, normative guidelines, theoretical reviews, and algorithmic tools**, and state the evidence-support scope of each item. Unless otherwise noted, the DOI is the permanent entry for the paper and does not mean the full text is freely accessible.

### A. Biophysics, Source Localization, and Recording Standards

| In-text citation | Authors, year, and paper title | Journal information | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Berger, 1929, Arch Psychiatr Nervenkr) | Berger H (1929). Über das Elektrenkephalogramm des Menschen. | Arch Psychiatr Nervenkr 87:527–570 | [DOI](https://doi.org/10.1007/BF01797193) | Historical original report | Early classic report of human scalp EEG; does not represent an established modern signal-source model. |
| (Buzsáki et al., 2012, Nat Rev Neurosci) | Buzsáki G, Anastassiou CA, Koch C (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | [DOI](https://doi.org/10.1038/nrn3241) | Cross-scale biophysical review | Explains the effects of transmembrane currents, synchrony, and geometry on EEG; cannot uniquely decompose the sources of each channel on this basis. |
| (Cohen, 2017, Trends Neurosci) | Cohen MX (2017). Where Does EEG Come From and What Does It Mean? | Trends Neurosci 40:208–218 | [DOI](https://doi.org/10.1016/j.tins.2017.02.004) | Mechanistic and interpretive commentary | Emphasizes that a distance remains between EEG features and microcircuit mechanisms; a researcher's synthesis rather than proof by a single experiment. |
| (Seeck et al., 2017, Clin Neurophysiol) | Seeck M, Koessler L, Bast T, et al. (2017). The standardized EEG electrode array of the IFCN. | Clin Neurophysiol 128:2070–2077 | [DOI](https://doi.org/10.1016/j.clinph.2017.06.254) | IFCN technical standard | Provides a basis for electrode-array standardization; the standard does not guarantee individual source-localization accuracy. |
| (Peltola et al., 2023, Epilepsia) | Peltola ME, Leitinger M, Halford JJ, et al. (2023). Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy. | Epilepsia 64:602–618 | [DOI](https://doi.org/10.1111/epi.17448) | IFCN–ILAE guideline | Gives minimum recording recommendations for routine and sleep EEG; normative recommendations within scope, not proof of disease diagnosis. |
| (Kane et al., 2017, Clin Neurophysiol Pract) | Kane N, Acharya J, Beniczky S, et al. (2017). A revised glossary of terms most commonly used by clinical electroencephalographers and updated proposal for the report format of the EEG findings. Revision 2017. | Clin Neurophysiol Pract 2:170–185 | [DOI](https://doi.org/10.1016/j.cnp.2017.07.002) | Clinical terminology and reporting standard | Reduces ambiguity in EEG waveform descriptions; standardized terminology does not mean any waveform has a definite etiology. |
| (Keil et al., 2014, Psychophysiology) | Keil A, Debener S, Gratton G, et al. (2014). Committee report: Publication guidelines and recommendations for studies using electroencephalography and magnetoencephalography. | Psychophysiology 51:1–21 | [DOI](https://doi.org/10.1111/psyp.12147) | Society committee report | Specifies transparency in acquisition, analysis, and reporting; its recommendations need to be combined with the specific design. |
| (Picton et al., 2000, Psychophysiology) | Picton TW, Bentin S, Berg P, et al. (2000). Guidelines for using human event-related potentials to study cognition: recording standards and publication criteria. | Psychophysiology 37:127–152 | [DOI](https://doi.org/10.1111/1469-8986.3720127) | ERP committee guideline | ERP recording and reporting standards; different components still require specific experimental operational definitions. |
| (Kappenman & Luck, 2010, Psychophysiology) | Kappenman ES, Luck SJ (2010). The effects of electrode impedance on data quality and statistical significance in ERP recordings. | Psychophysiology 47:888–904 | [DOI](https://doi.org/10.1111/j.1469-8986.2010.01009.x) | Original experiment | Shows that the relationship between impedance and noise depends on acquisition conditions and amplifier; no cross-device one-size-fits-all impedance threshold can be set. |
| (Michel & Brunet, 2019, Front Neurol) | Michel CM, Brunet D (2019). EEG Source Imaging: A Practical Review of the Analysis Steps. | Front Neurol 10:325 | [DOI](https://doi.org/10.3389/fneur.2019.00325) | Review of source-localization methods | Describes head models, sensor geometry, and inverse-solution steps; brain-source estimation depends on assumptions rather than direct visualization. |
| (Brodbeck et al., 2011, Brain) | Brodbeck V, Spinelli L, Lascano AM, et al. (2011). Electroencephalographic source imaging: a prospective study of 152 operated epileptic patients. | Brain 134:2887–2897 | [DOI](https://doi.org/10.1093/brain/awr243) | Prospective clinical validation | Provides preoperative evidence for source localization; results depend on high-density electrodes, individual head models, and a specific surgical patient sample. |

### B. Preprocessing, Spectral, Statistical, Connectivity, and Reproducibility Tools

| In-text citation | Authors, year, and paper title | Journal information | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Delorme & Makeig, 2004, J Neurosci Methods) | Delorme A, Makeig S (2004). EEGLAB: an open source toolbox for analysis of single-trial EEG dynamics including independent component analysis. | J Neurosci Methods 134:9–21 | [DOI](https://doi.org/10.1016/j.jneumeth.2003.10.009) | Software and analysis method | EEGLAB provides single-trial and ICA processing tools; software output does not automatically prove that a component is a real neuronal source. |
| (Jung et al., 2000, Psychophysiology) | Jung TP, Makeig S, Humphries C, et al. (2000). Removing electroencephalographic artifacts by blind source separation. | Psychophysiology 37:163–178 | [DOI](https://doi.org/10.1111/1469-8986.3720163) | Original method evaluation | Demonstrates the potential of ICA to remove eye-movement and other artifacts; excessive removal can delete brain signals. |
| (Bigdely-Shamlo et al., 2015, Front Neuroinform) | Bigdely-Shamlo N, Mullen T, Kothe C, et al. (2015). The PREP pipeline: standardized preprocessing for large-scale EEG analysis. | Front Neuroinform 9:16 | [DOI](https://doi.org/10.3389/fninf.2015.00016) | Pipeline and standardization method | Proposes a reusable preprocessing pipeline; applicability depends on electrode layout and experimental conditions. |
| (Pion-Tonachini et al., 2019, Neuroimage) | Pion-Tonachini L, Kreutz-Delgado K, Makeig S (2019). ICLabel: An automated electroencephalographic independent component classifier, dataset, and website. | Neuroimage 198:181–197 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.05.026) | Dataset and classification tool | Assigns labels to ICA components; classification labels are predictions requiring human review. |
| (Widmann et al., 2015, J Neurosci Methods) | Widmann A, Schröger E, Maess B (2015). Digital filter design for electrophysiological data – a practical approach. | J Neurosci Methods 250:34–46 | [DOI](https://doi.org/10.1016/j.jneumeth.2014.08.002) | Digital filtering method | Explains filter distortion, phase, and transition bands; different studies cannot copy a single parameter set. |
| (Tanner et al., 2015, Psychophysiology) | Tanner D, Morgan-Short K, Luck SJ (2015). How inappropriate high-pass filters can produce artifactual effects and incorrect conclusions in ERP studies of language and cognition. | Psychophysiology 52:997–1009 | [DOI](https://doi.org/10.1111/psyp.12437) | Experiment and filter-sensitivity analysis | Shows that some overly strong high-pass filtering introduces spurious ERP waveforms; conclusions depend on signals and filter settings. |
| (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, Haller M, Peterson EJ, et al. (2020). Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci 23:1655–1665 | [DOI](https://doi.org/10.1038/s41593-020-00744-x) | Method study | Periodic peaks and aperiodic background must be distinguished; correctness of fitting depends on signals and model assumptions. |
| (Cole & Voytek, 2017, Trends Cogn Sci) | Cole SR, Voytek B (2017). Brain Oscillations and the Importance of Waveform Shape. | Trends Cogn Sci 21:137–149 | [DOI](https://doi.org/10.1016/j.tics.2016.12.008) | Review of analysis methods | Non-sinusoidal waveforms can bring harmonics and spurious coupling; not every spectral peak should be treated as an independent oscillator. |
| (Maris & Oostenveld, 2007, J Neurosci Methods) | Maris E, Oostenveld R (2007). Nonparametric statistical testing of EEG- and MEG-data. | J Neurosci Methods 164:177–190 | [DOI](https://doi.org/10.1016/j.jneumeth.2007.03.024) | Statistical method paper | Describes permutation-based cluster-level tests; cluster significance does not mean every sample point is independently significant. |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, et al. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clin Neurophysiol 115:2292–2307 | [DOI](https://doi.org/10.1016/j.clinph.2004.04.029) | Connectivity estimation method | Suppresses one class of spurious connections caused by zero-lag mixing; may also discard genuine near-zero-lag relationships. |
| (Vinck et al., 2011, Neuroimage) | Vinck M, Oostenveld R, van Wingerden M, et al. (2011). An improved index of phase-synchronization for electrophysiological data in the presence of volume-conduction, noise and sample-size bias. | Neuroimage 55:1548–1565 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.01.055) | Connectivity analysis method | Proposes weighted phase-lag-type indices and analyzes bias; not a test of causal connectivity. |
| (Bastos & Schoffelen, 2016, Front Syst Neurosci) | Bastos AM, Schoffelen JM (2016). A Tutorial Review of [[TBF-BS/EN/03_Methods and Models/Data Analysis/Functional Connectivity Analysis\|Functional Connectivity Analysis]] Methods and Their Interpretational Pitfalls. | Front Syst Neurosci 9:175 | [DOI](https://doi.org/10.3389/fnsys.2015.00175) | Tutorial review of connectivity analysis | Reveals pitfalls of volume conduction, common drive, and reference mixing; synchronization cannot be viewed directly as information flow. |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH (1999). Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol 110:1842–1857 | [DOI](https://doi.org/10.1016/S1388-2457\(99\)00141-8) | Review of event-related spectra | Distinguishes ERP from event-related desynchronization/synchronization (ERD/ERS); the two types of measurement are not synonymous. |
| (Gramfort et al., 2013, Front Neurosci) | Gramfort A, Luessi M, Larson E, et al. (2013). MEG and EEG data analysis with MNE-Python. | Front Neurosci 7:267 | [DOI](https://doi.org/10.3389/fnins.2013.00267) | Open software and methods | Provides EEG/MEG processing and source-estimation tools; versions and parameters must be reported. |
| (Oostenveld et al., 2011, Comput Intell Neurosci) | Oostenveld R, Fries P, Maris E, Schoffelen JM (2011). FieldTrip: Open Source Software for Advanced Analysis of MEG, EEG, and Invasive Electrophysiological Data. | Comput Intell Neurosci 2011:156869 | [DOI](https://doi.org/10.1155/2011/156869) | Open software and methods | Provides time–frequency, source, and statistical tools; different pipelines can produce different estimates. |
| (Pernet et al., 2019, Sci Data) | Pernet CR, Appelhoff S, Gorgolewski KJ, et al. (2019). EEG-BIDS, an extension to the brain imaging data structure for electroencephalography. | Sci Data 6:103 | [DOI](https://doi.org/10.1038/s41597-019-0104-8) | Data organization standard | Specifies EEG-sharing metadata and naming; BIDS compliance does not mean raw data quality is acceptable. |
| (Haufe et al., 2014, Neuroimage) | Haufe S, Meinecke F, Görgen K, et al. (2014). On the interpretation of weight vectors of linear models in multivariate neuroimaging. | Neuroimage 87:96–110 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.10.067) | Machine-learning interpretation method | Classifier weights cannot be interpreted directly as neural contributions; generalization performance and interpretability should be validated separately. |
| (Whitham et al., 2007, Clin Neurophysiol) | Whitham EM, Pope KJ, Fitzgibbon SP, et al. (2007). Scalp electrical recording during paralysis: quantitative evidence that EEG frequencies above 20 Hz are contaminated by EMG. | Clin Neurophysiol 118:1877–1888 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.027) | Physiological artifact control experiment | Confirms that high-frequency scalp EEG can be affected by muscle activity; one cannot assert that all high-frequency activity is muscle. |

### C. Cognitive ERP, Brain Rhythms, and Sleep

| In-text citation | Authors, year, and paper title | Journal information | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Kutas & Hillyard, 1980, Science) | Kutas M, Hillyard SA (1980). Reading senseless sentences: brain potentials reflect semantic incongruity. | Science 207:203–205 | [DOI](https://doi.org/10.1126/science.7350657) | Original cognitive ERP experiment | Classic N400 semantic-incongruity effect; not equivalent to N400 reflecting only semantic processing. |
| (Makeig et al., 2002, Science) | Makeig S, Westerfield M, Jung TP, et al. (2002). Dynamic brain sources of visual evoked responses. | Science 295:690–694 | [DOI](https://doi.org/10.1126/science.1066168) | Original EEG analysis experiment | Supports the view that part of ERP is formed by phase adjustment of ongoing activity; all ERP cannot be attributed to a single route. |
| (Polich, 2007, Clin Neurophysiol) | Polich J (2007). Updating P300: an integrative theory of P3a and P3b. | Clin Neurophysiol 118:2128–2148 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.019) | P300 theoretical review | Distinguishes the associations and candidate mechanisms of P3a/P3b; not a standalone meter of attention or memory. |
| (Näätänen et al., 2007, Clin Neurophysiol) | Näätänen R, Paavilainen P, Rinne T, Alho K (2007). The mismatch negativity (MMN) in basic research of central auditory processing: a review. | Clin Neurophysiol 118:2544–2590 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.026) | Auditory ERP review | Summarizes MMN experiments on change detection; stimulus adaptation and paradigm confounds must be checked. |
| (Klimesch, 2012, Trends Cogn Sci) | Klimesch W (2012). α-band oscillations, attention, and controlled access to stored information. | Trends Cogn Sci 16:606–617 | [DOI](https://doi.org/10.1016/j.tics.2012.10.007) | Theoretical review of cognitive rhythms | Explains theoretical links between alpha, attention, and inhibition; alpha amplitude cannot be equated directly with cognitive ability. |
| (Steriade et al., 1993, Science) | Steriade M, McCormick DA, Sejnowski TJ (1993). Thalamocortical oscillations in the sleeping and aroused brain. | Science 262:679–685 | [DOI](https://doi.org/10.1126/science.8235588) | Cross-scale mechanistic review | Synthesizes mechanisms of thalamocortical sleep rhythms; human scalp EEG still needs cross-method evidence for cellular mechanisms. |
| (Silber et al., 2007, J Clin Sleep Med) | Silber MH, Ancoli-Israel S, Bonnet MH, et al. (2007). The visual scoring of sleep in adults. | J Clin Sleep Med 3:121–131 | [DOI](https://doi.org/10.5664/jcsm.26814) | Review of sleep-staging methods | Describes sleep staging and polysomnographic structure; all clinical staging cannot be done from any single EEG channel. |
| (Rasch & Born, 2013, Physiol Rev) | Rasch B, Born J (2013). About sleep's role in memory. | Physiol Rev 93:681–766 | [DOI](https://doi.org/10.1152/physrev.00032.2012) | Review of sleep and memory | Synthesizes sleep activity and memory research; correlated sleep spindles do not automatically prove individual memory improvement. |

### D. Clinical Epilepsy, Brain–Computer Interfaces, and Translational Applications

| In-text citation | Authors, year, and paper title | Journal information | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Bouma et al., 2016, Eur J Neurol) | Bouma HK, Labos C, Gore GC, et al. (2016). The diagnostic accuracy of routine electroencephalography after a first unprovoked seizure. | Eur J Neurol 23:455–463 | [DOI](https://doi.org/10.1111/ene.12739) | Systematic review and meta-analysis | Diagnostic performance of routine EEG differs across age groups; a normal result cannot exclude epilepsy. |
| (Krumholz et al., 2015, Neurology) | Krumholz A, Wiebe S, Gronseth GS, et al. (2015). Evidence-based guideline: Management of an unprovoked first seizure in adults. | Neurology 84:1705–1713 | [DOI](https://doi.org/10.1212/WNL.0000000000001487) | AAN–AES evidence-based guideline | Epileptiform EEG abnormality is one piece of recurrence-risk information; should not replace history, imaging, and individual risk decisions. |
| (Tatum et al., 2018, Clin Neurophysiol) | Tatum WO, Rubboli G, Kaplan PW, et al. (2018). Clinical utility of EEG in diagnosing and monitoring epilepsy in adults. | Clin Neurophysiol 129:1056–1082 | [DOI](https://doi.org/10.1016/j.clinph.2018.01.019) | Review of clinical practice and evidence | Discusses the scope of EEG in adult epilepsy diagnosis and monitoring; judgment depends on clinical context. |
| (Hirsch et al., 2021, J Clin Neurophysiol) | Hirsch LJ, Fong MWK, Leitinger M, et al. (2021). American Clinical Neurophysiology Society's Standardized Critical Care EEG Terminology: 2021 Version. | J Clin Neurophysiol 38:1–29 | [DOI](https://doi.org/10.1097/WNP.0000000000000806) | ACNS critical-care terminology standard | Standardizes descriptions of periodic/rhythmic patterns and electrographic seizures; the terminology classification is not itself a treatment instruction. |
| (Hernandez-Ronquillo et al., 2023, Neurol Clin Pract) | Hernandez-Ronquillo L, Thorpe L, Feng C, et al. (2023). Diagnostic Accuracy of Ambulatory EEG vs Routine EEG in Patients With First Single Unprovoked Seizure. | Neurol Clin Pract 13:e200160 | [DOI](https://doi.org/10.1212/CPJ.0000000000200160) | Prospective examination comparison | Ambulatory EEG had higher detection sensitivity in patients with a first unprovoked seizure; the study does not support long-term EEG for everyone universally. |
| (Beniczky et al., 2025, Epilepsia) | Beniczky S, Trinka E, Wirrell E, et al. (2025). Updated classification of epileptic seizures: Position paper of the International League Against Epilepsy. | Epilepsia 66:1804–1823 | [DOI](https://doi.org/10.1111/epi.18338) | ILAE seizure-classification position paper | Standardizes clinical seizure classification; not an EEG acquisition guideline and does not cover electrographic events identified only by EEG. |
| (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw JR, Birbaumer N, McFarland DJ, et al. (2002). Brain-computer interfaces for communication and control. | Clin Neurophysiol 113:767–791 | [DOI](https://doi.org/10.1016/S1388-2457\(02\)00057-3) | Foundational BCI review | Shows EEG can be used for interactive control; not a direct reading of arbitrary thoughts or cognitive content. |
| (Lotte et al., 2018, J Neural Eng) | Lotte F, Bougrain L, Cichocki A, et al. (2018). A review of classification algorithms for EEG-based brain–computer interfaces: a 10 year update. | J Neural Eng 15:031005 | [DOI](https://doi.org/10.1088/1741-2552/aab2f2) | BCI algorithm review | Compares classification/decoding methods; results depend on experimental protocols, cross-day drift, and external validation. |
| (Ros et al., 2020, Brain) | Ros T, Enriquez-Geppert S, Zotev V, et al. (2020). Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist). | Brain 143:1674–1685 | [DOI](https://doi.org/10.1093/brain/awaa009) | [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] experimental-design consensus | Requires controls, pre-registration, blinding, and outcome reporting; the guideline is not evidence that neurofeedback is effective for all diseases. |

### Literature Selection and Review Notes

- **Source boundary:** This table is a layered set of key readings for one method node, not a systematic review of the whole field or a complete compilation of the latest research. The formal publication year is used; a DOI verifies the identity of a paper, but conclusions of individual papers remain limited by experimental design and population.
- **Normative documents and empirical evidence should be used separately:** The 2017 IFCN electrode standard, the 2023 IFCN–ILAE routine/sleep EEG standard, the 2021 ACNS critical-care terminology, and the 2025 ILAE clinical seizure classification address different objects and cannot substitute for one another.
