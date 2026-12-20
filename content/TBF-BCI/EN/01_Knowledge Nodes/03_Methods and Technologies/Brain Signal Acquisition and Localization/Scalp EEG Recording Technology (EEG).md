---
publish: true
aliases:
  - Electroencephalography
title: Scalp EEG Recording Technology (EEG)
description: Scalp electrodes record population neural potential differences, revealing rapid electrophysiological dynamics and event-related responses; they are not single-neuron firing or a direct readout of thought.
created: 2026-12-19T06:26:15.115Z
---

# Scalp EEG Recording Technology (EEG)

> **One-sentence introduction:** Electroencephalography (EEG) uses multiple electrodes placed on the scalp to record **weak potential differences between the electrodes and a reference point**, to observe rapid electrophysiological dynamics of neural populations, event-related responses, and some clinical abnormalities; it is not a direct readout of single-neuron firing, the "activity level" of a brain region, or thought content. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

## Quick Understanding

In BCI systems, scalp EEG is the input stage with the lowest deployment cost and the easiest repeated measurement; the price is that spatial information is strongly attenuated by low-pass filtering through the skull, and signal-to-noise ratio depends heavily on user state and wearing quality. Imagine many neurons in the cortex forming many small, time-varying current sources with different orientations. Only when enough transmembrane currents form superimposable fields with suitable geometric arrangement and temporal scale can the signal pass through cerebrospinal fluid, skull, and scalp to become a potential difference recordable by electrodes. **What scalp electrodes see is a spatial projection of multiple mixed sources**, not the independent activity of a neuron directly beneath the electrode. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

For BCI users, the advantages of EEG are **noninvasiveness, easy repeated measurement, fast temporal sampling, and the ability to cover long waking and sleep periods**, which makes it the most commonly used input modality for noninvasive systems. It can detect post-stimulus potential changes (ERP), rhythm changes related to sensory and motor tasks, and clinically valuable epileptiform discharges. The history of human EEG traces back to Berger's report of scalp electrical signals, but modern research cannot replace today's biophysical and statistical models with early interpretations from that era. (Berger, 1929, Arch Psychiatr Nervenkr; Picton et al., 2000, Psychophysiology; Peltola et al., 2023, Epilepsia)

**When using EEG results for BCI decoding and evaluation, four things should be remembered above all:**

1. **When using EEG for BCI channel selection and source hypotheses, "there is a signal at the electrode" does not mean "the neural source is directly beneath the electrode."** Tissue volume conduction and the reference electrode alter scalp spatial distributions; source localization is an inverse problem with prior constraints. (Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)
2. **When using EEG for BCI state monitoring and passive paradigms, "power in a frequency band increases" does not mean "that mental ability increases."** Rhythm peaks, aperiodic background, waveform harmonics, eye movements, and EMG can all affect power; in particular, a frequency band cannot be mapped one-to-one to emotion, attention, or consciousness. (Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci; Whitham et al., 2007, Clin Neurophysiol)
3. **When constructing BCI connectivity features, "synchrony between channels" does not mean "direct information transfer between brain regions."** One source can project to multiple electrodes; common input, re-referencing, and volume conduction can produce spurious connectivity metrics. (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)
4. **When using EEG in any BCI scenario involving clinical interpretation, "one normal EEG" does not mean "no epilepsy."** EEG observes only a specific recording time window; the occurrence rate of abnormal discharges depends on the population, seizure type, recording length, and whether sleep is included. (Bouma et al., 2016, Eur J Neurol; Hernandez-Ronquillo et al., 2023, Neurol Clin Pract)

### Common Observables and Research Questions

| EEG Observable | Questions Researchers Often Ask | Interpretation Limits That Must Accompany It |
| --- | --- | --- |
| Raw potential and its scalp distribution | When do transient changes appear? How is voltage distributed across electrodes? | Reference, sensor positions, and volume conduction |
| Event-related potential (ERP) | Is there a reproducible potential change after an event? | Trial alignment, baseline, filtering, phase locking, and overlap |
| Spectral power, instantaneous phase, and time-frequency maps | What are the frequency organization and temporal evolution of activity? | Periodic peaks/aperiodic background, window length, and waveform shape |
| Event-related desynchronization/synchronization (ERD/ERS) | How does power in a frequency range change near a task? | Belongs to a different statistic from ERP; does not directly indicate a decrease or increase in neurons |
| Source localization (EEG source imaging) | Which candidate intracranial sources are more likely to explain scalp signals under the model? | Head model, lead-field spatial sampling, priors, and non-uniqueness of solutions |
| Coherence, phase lag, cross-frequency relationships | Is there a statistical temporal relationship among multiple signals? | Common drive, conduction, mixing, and statistical bias |
| Clinical waveforms and events | Were epileptiform discharges or abnormal rhythms meeting operational criteria recorded? | Requires clinical history, classification, and physician interpretation; cannot "read a figure and self-diagnose" |

For definitions of the relevant observables and their boundaries, see (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Picton et al., 2000, Psychophysiology; Michel & Brunet, 2019, Front Neurol; Kane et al., 2017, Clin Neurophysiol Pract).

## Principles and Operational Workflow

Scalp EEG is the cheapest transduction stage in a BCI system, at the cost of spatial information being low-pass filtered at the skull down to the centimeter scale. It records the potential differences formed at the scalp after volume conduction of synchronized postsynaptic potentials of pyramidal cells; therefore every link in the acquisition chain (reference, impedance, filtering, synchronization) translates directly into signal-to-noise ratio and latency constraints at the decoder. (Buzsáki et al., 2012, Nat Rev Neurosci; Keil et al., 2014, Psychophysiology)

### 1. Direct Measurements and Possible Neural Sources

**Direct measurement:** Along the BCI input chain, the EEG amplifier records the voltage difference between an active electrode and a selected reference, commonly displayed as a time-varying waveform, so reference choice directly changes the feature distribution fed to the decoder. The recorded value can be summarized as `V_channel(t) = V_active(t) − V_reference(t)`; therefore the default assumption that "the reference electrode is at zero potential and has no neural activity" usually does not hold. Ground and reference are also not the same concept. Arbitrary re-referencing is a linear transformation of existing channels and cannot create new physiological information out of thin air. (Buzsáki et al., 2012, Nat Rev Neurosci; Keil et al., 2014, Psychophysiology)

**Biophysical sources:** BCI design must accept a constraint: only the part of the field formed under specific geometric and synchronization conditions is decodable. In many scalp EEG settings, transmembrane currents from cortical neuronal populations with relatively ordered spatial orientation and temporally coordinated activity are important sources, and dendritic postsynaptic currents often play a major role. Action-potential-related currents, other membrane currents, and non-neural physiological sources can also influence the measurement; not all neuronal activity can generate a distinguishable signal at the scalp. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

**Volume conduction and orientation sensitivity:** When determining BCI electrode layout and montage selection, volume conduction must be treated as a fixed physical constraint: current orientation, conductivity properties of head tissues, sensor positions, and cancellation among sources determine the scalp potential map. Deep, relatively enclosed, or unfavorably oriented neural sources may contribute little to scalp EEG. "Where the maximum amplitude is" on a surface potential map cannot directly serve as an intracranial source coordinate. (Michel & Brunet, 2019, Front Neurol; Buzsáki et al., 2012, Nat Rev Neurosci)

### 2. Electrode Systems and Acquisition Configurations

The electrode system is the part of BCI hardware that most directly affects usability: wearing time, impedance stability, and number of leads jointly determine whether the system can be reused outside the laboratory.

- **Sensor placement:** Human scalp EEG studies commonly place sensors according to the 10–20 or denser extended systems. Electrode count, true three-dimensional positions, and head circumference/brain morphology affect cross-person comparisons and source localization; the goals of clinical and research systems are not fully aligned. (Seeck et al., 2017, Clin Neurophysiol)
- **Electrode–skin interface:** Wet electrodes, dry electrodes, and other approaches have different trade-offs between noise and wearing comfort, which is the constraint users notice first when BCI systems are productized; contact quality, impedance, cable movement, sweat, and amplifier input impedance jointly affect the signal. Impedance is not a value that uniquely determines quality apart from equipment and environment. (Kappenman & Luck, 2010, Psychophysiology)
- **Recording chain:** Online closed-loop systems impose higher demands on the recording chain than offline analysis: record sensor identifiers, actual electrode coordinates, reference/ground, amplifier and hardware filtering, sampling rate, event trigger latency, stimulation/video synchronization, participant state, and environmental conditions. Anti-aliasing and digital sampling requirements for the intended frequency band must be guaranteed. (Keil et al., 2014, Psychophysiology; Peltola et al., 2023, Epilepsia)
- **Research protocols and clinical standards should be used separately:** Before setting up a BCI using any protocol, confirm whether it serves research or clinical goals: cognitive ERP research can refer to dedicated reporting guidelines; routine clinical/sleep EEG should be based first on actual institutional and applicable society standards. Research high-density equipment, standard clinical montages, and prolonged bedside monitoring cannot be treated directly as the same protocol. (Picton et al., 2000, Psychophysiology; Peltola et al., 2023, Epilepsia)

### 3. A Suggested Workflow from Raw Recordings to Interpretable Results

In BCI, this workflow corresponds to the construction order of the "acquisition–preprocessing–features–evaluation" chain; offline analysis can be revisited repeatedly, while an online closed loop has only one chance, so every step below must have its parameters fixed in advance in a real-time system.

1. **Define the goal and primary comparison.** Determine in advance whether the aim is ERP, rhythms, sleep staging, clinical discharge identification, source localization, connectivity estimation, or BCI decoding; define electrodes/brain regions, time windows, frequency bands, statistical comparisons, and exclusion criteria for the primary outcomes. (Keil et al., 2014, Psychophysiology)
2. **Acquire continuous raw signals.** Preserve raw broadband data and complete event records as far as possible; check hardware saturation, packet loss, trigger drift, bad electrodes, and reference settings. (Peltola et al., 2023, Epilepsia; Kappenman & Luck, 2010, Psychophysiology)
3. **Mark and check artifacts.** Combine raw waveforms, electrooculography (EOG), video, or electromyography (EMG) to distinguish eye movements, blinks, muscle activity, cardiac activity, unstable contact, sweating, and environmental noise; annotate each category of exclusion or correction. (Jung et al., 2000, Psychophysiology; Whitham et al., 2007, Clin Neurophysiol)
4. **Preprocessing and re-referencing.** Check abnormal channels, apply appropriate interpolation and re-referencing; record filter type, order, cutoff/transition band, phase response, and anti-aliasing before resampling. Standardized processing pipelines may be used, but "software defaults" cannot replace parameter review. (Bigdely-Shamlo et al., 2015, Front Neuroinform; Widmann et al., 2015, J Neurosci Methods)
5. **Optional blind source separation.** ICA can help identify components related to eye movements, EMG, and cardiac signals; automated component classification provides candidate labels rather than ground truth, and the spatial topology, time course, and spectrum must be checked, as well as whether removed data contain brain signals. (Jung et al., 2000, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage)
6. **Construct metrics that match the question.**
   - **ERP:** segmentation, alignment, baseline correction, averaging, or single-trial modeling; note temporal overlap and differing trial counts within participants. (Picton et al., 2000, Psychophysiology)
   - **Time-frequency/rhythms:** use appropriate time-frequency windows; distinguish evoked/non-phase-locked power from time-domain ERP, and test periodic peaks against aperiodic background. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Donoghue et al., 2020, Nat Neurosci)
   - **Source estimation:** determine the head forward model, lead positions, prior constraints, and inverse-solution method, and report uncertainty; use individual MRI and true electrode coordinates when available. (Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)
   - **Connectivity:** first check the influence of mixing, reference, sample length, and common sources, and report multiple metrics when necessary; connectivity strength alone does not establish causality. (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage)
7. **Statistical testing and generalization.** Correctly identify the hierarchy of independent participants, trials, and electrodes; control for the large number of comparisons across time × frequency × electrodes. Permutation cluster tests are generally used to control an overall effect; every point within a cluster should not be interpreted as independently significant, and the first significant sampling point must not automatically be reported as the precise onset of a neural mechanism. (Maris & Oostenveld, 2007, J Neurosci Methods)
8. **Save reproducible artifacts.** Share data where permitted, complete montage and event metadata, exclusion lists, software versions, parameters, and analysis code, and distinguish exploratory from confirmatory analyses. EEG-BIDS can provide a common structure for organizing data; EEGLAB, FieldTrip, and MNE-Python are optional tools, not a guarantee that their results are inherently equivalent. (Pernet et al., 2019, Sci Data; Delorme & Makeig, 2004, J Neurosci Methods; Oostenveld et al., 2011, Comput Intell Neurosci; Gramfort et al., 2013, Front Neurosci)

### 4. Frequency-Band Labels Can Only Serve as Operational Definitions

In BCI, frequency-band boundaries are a question of feature definition rather than physiological classification: the same label must be recalibrated with individual data in different decoders, otherwise cross-subject transfer will fail. The following are **examples of common approximate names in adult research**, not international diagnostic thresholds that are invariant across age, disease, brain region, and device; formal studies must report the actual frequency-band boundaries and individual peak frequencies in the methods.

| Band | Common Example Frequencies (Hz) | Should Be Cautiously Understood As |
| --- | ---: | --- |
| delta (δ) | about 0.5–4 | Slower fluctuations; strongly dependent on sleep, age, and state |
| theta (θ) | about 4–8 | Low-frequency organization related to task and state; not specific to memory |
| alpha (α) | about 8–13 | Related to waking sensory/attentional states; peak frequency varies between individuals |
| beta (β) | about 13–30 | May be related to movement and other tasks; not a single "focus indicator" |
| gamma (γ) | commonly about 30–80 and above in different subranges | High-frequency components may include facial/temporal EMG and show narrowband versus broadband differences |

(For the non-uniqueness of frequency bands and their meanings, see Cohen, 2017, Trends Neurosci; Klimesch, 2012, Trends Cogn Sci; Cole & Voytek, 2017, Trends Cogn Sci; Whitham et al., 2007, Clin Neurophysiol.)

## What Can and Cannot Be Answered?

This section corresponds to the needs-analysis stage of BCI: the questions on the left can be translated directly into design decisions, while the overinterpretations on the right become unfulfillable performance promises in system evaluation.

### Questions That Can Be Answered More Directly or Under Clearly Defined Conditions

- **"What is the time course of potentials after an external stimulus or internal event?"** ERP amplitude, polarity, latency, and scalp distribution are informative, but comparisons across conditions must control physical stimulus differences, reaction time, overlap, and baseline. (Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)
- **"Which frequency features covary with behavior/state?"** Task-related power or phase changes in alpha, mu, beta, etc. can be quantified and tested for relationships with perception/movement according to the individual and experimental design. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Klimesch, 2012, Trends Cogn Sci)
- **"Are abnormal rhythms or epileptiform discharges observed?"** With trained clinical interpretation and appropriate recording conditions, they can provide diagnostic, classification, and risk information; the detection rate depends on recording duration and patient characteristics. (Kane et al., 2017, Clin Neurophysiol Pract; Tatum et al., 2018, Clin Neurophysiol)
- **"How do sleep stages and some related rhythms change?"** EEG is an important component of polysomnography, but complete clinical staging generally also requires EOG, EMG, and other information. (Silber et al., 2007, J Clin Sleep Med; Peltola et al., 2023, Epilepsia)
- **"Can EEG features predict a task label or drive interaction?"** BCI models can be trained under a defined experimental protocol, but performance and calibration drift must be validated across independent sessions/participants. (Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng)

### Questions That Cannot Be Confirmed from Scalp EEG Alone

| Common Overinterpretation | Why It Does Not Hold | What Needs to Be Added |
| --- | --- | --- |
| "A change at the Fz electrode = a precise frontal brain region is activated" | The electrode signal is a spatial mixture of multiple sources; the inverse problem is non-unique | Individual head model, precise electrode positions, source estimation, and cross-modal validation |
| "High alpha = focus/relaxation is definitely stronger" | The generation, inhibition, and functional associations of alpha differ across tasks | Task controls, baseline, behavioral measures, and state constraints |
| "Increased gamma = a specific neural circuit is communicating" | EMG, broadband shifts, nonsinusoidal waveforms, and source mixing can all affect high-frequency power | EMG/eye-movement checks, spectral parameterization, local recording, or intervention |
| "Coherence between two electrodes = two brain regions are transmitting information" | Volume conduction, common reference, and third sources can create spurious connectivity | Source-level analysis, lag-sensitive metrics, alternative models, and intervention |
| "A change in an ERP component = a particular psychological process is directly read" | The same waveform component can be affected by multiple perceptual, task, attentional, and behavioral factors | Orthogonal task manipulations, competing explanations, and independent replication |
| "No discharges observed = no epilepsy" | Intermittent abnormalities may not appear within the recording window | History, video EEG, repeated/sleep/ambulatory EEG, etc., selected according to indication |
| "EEG decoding accuracy = a causal neural coding mechanism has been found" | Predictive models may exploit confounds, data leakage, or highly correlated proxy signals | Appropriate cross-validation, external data, and intervention validation |

These boundaries determine what BCI decoders can and cannot claim; they are supported jointly by source-localization, spectral, connectivity, and clinical research rather than established by any single study. (Michel & Brunet, 2019, Front Neurol; Donoghue et al., 2020, Nat Neurosci; Haufe et al., 2014, Neuroimage; Bouma et al., 2016, Eur J Neurol)

### Three Sets of Competing Explanations That Must Be Retained Side by Side

These three disagreements are not purely theoretical debates in BCI: choosing an explanation determines whether features should use time-domain waveforms, source estimates, or spectral parameters, and also determines whether performance can be maintained across participants.

**1. Is an ERP a newly generated evoked response, or a phase adjustment of an ongoing rhythm?** Classical ERP research demonstrated stimulus-locked potentials; analyses by Makeig et al. suggested that some visual ERPs can be formed by phase adjustment of ongoing EEG processes. Specific data may involve more than one source mechanism, and the two cannot be written as a necessary either-or. (Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)

**2. Can source localization "solve the poor spatial resolution of EEG"?** For BCI, source localization improves feature interpretability rather than usable bandwidth: high-density electrodes and individual MRI head models can improve performance on some localization tasks, but the improvement comes from additional measurements and model constraints and cannot make the inverse solution unique. Taking epilepsy surgery cohorts as an example, study samples and result-validation methods cannot be extrapolated unfiltered to healthy participants or other pathologies. (Michel & Brunet, 2019, Front Neurol; Brodbeck et al., 2011, Brain)

**3. Does a significant power change necessarily imply newly generated neural oscillations?** Changes in the slope of the spectral background or harmonics of nonsinusoidal waveforms can by themselves produce frequency-band differences that appear new. When judging "there is rhythmic activity", one should also check genuine narrowband peaks, time-domain waveforms, and aperiodic components. (Donoghue et al., 2020, Nat Neurosci; Cole & Voytek, 2017, Trends Cogn Sci)

## Spatial and Temporal Scales, and Applicable Subjects

This set of scales directly determines the feasibility of a BCI paradigm and the upper bound of information transfer rate: the temporal side determines how long a window a single decision needs, and the spatial side determines how many independently controllable targets can be distinguished.

### Temporal Resolution and Observation Range

- In healthy participants, under offline laboratory recordings, and without restrictions on task type, EEG recording can represent potential changes at the **millisecond scale**; however, the final temporal resolution also depends on sampling rate, analog/digital filtering, time window, stimulus-synchronization error, and the observed process itself, and in an online closed loop processing and transmission delays are added. Fast temporal sampling does not mean that the onset of the active source can be traced precisely. (Picton et al., 2000, Psychophysiology; Widmann et al., 2015, J Neurosci Methods)
- Single-trial EEG often has a low signal-to-noise ratio, which directly limits the reliability of single-trial decisions in BCI; ERP averaging helps extract event-related components but may also obscure single-trial variability or blur responses of different latencies into a broader component. (Picton et al., 2000, Psychophysiology; Makeig et al., 2002, Science)
- There is a trade-off between frequency resolution and localization of brief events; for an overly short data window one cannot claim to measure the stable phase of a slow rhythm precisely. ERP and event-related frequency-band power analyses also need to be reported separately. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Keil et al., 2014, Psychophysiology)

### Spatial Resolution and the Inverse Problem

- When designing BCI electrode layouts, remember that **the number of electrodes is not equal to the number of independent brain sources**, and the physical spacing of electrodes is not directly equal to the actual spatial resolution of brain sources; the skull and other tissues alter the signal distribution. (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol)
- If source estimates are used as decoding features, their model dependence must also be borne: brain-source reconstruction depends on true electrode positions, head conductivity/geometry models, candidate source space, and prior rules. Brodbeck et al.'s prospective study in epilepsy surgery patients showed that dense arrays and individual MRI cannot be treated as equivalent to template models/sparse arrays. (Brodbeck et al., 2011, Brain)
- Even when connectivity estimation is moved to source space, it may still be affected by source leakage and multiple shared sources; a "synchrony map" at a single sensor level can hardly prove direct structural connections or causal transmission, so it should not serve directly as a basis for BCI control variables. (Nolte et al., 2004, Clin Neurophysiol; Bastos & Schoffelen, 2016, Front Syst Neurosci)

### Common Use Scenarios

The table below is organized by "task and user group" and can be used directly to judge whether a type of BCI task has basic feasibility with EEG.

| Scenario | Why It Is Suited to EEG | Main Limitations |
| --- | --- | --- |
| Sensory and cognitive experiments in healthy participants | High temporal sensitivity to stimuli and responses; can be repeated many times | ERP task confounds, artifacts, and component interpretation |
| Noninvasive observation in children, adults, and older adults | Easy to arrange measurements and longitudinal follow-up according to research conditions | Age, cooperation, development, and individual differences |
| Sleep experiments and polysomnography | Continuous monitoring of slow waves, spindle-like rhythms, etc. during sleep | Clinical sleep staging cannot rely on any arbitrary single EEG channel alone |
| Routine/sleep EEG in epilepsy clinics | Identify some epileptiform events and assist classification | A single negative recording has limited sensitivity |
| Ambulatory EEG and long-term video EEG | Increase the recording window and capture naturally occurring events | Artifacts, rarity of events, cost, and adherence |
| Continuous EEG in the ICU | Observe specific critical-care EEG backgrounds and electrographic seizures | Waveform terminology, disease context, and intervention decisions require specialist integration |
| BCI, neurofeedback, or wearable experiments | Noninvasive; signals can be extracted in real time and interaction iterated | Noise in mobile environments, model drift, and external validity |

(The above scenarios are summarized from Peltola et al., 2023, Epilepsia; Silber et al., 2007, J Clin Sleep Med; Hirsch et al., 2021, J Clin Neurophysiol; Lotte et al., 2018, J Neural Eng, among other references.)

## Quality Control and Typical Artifacts

In BCI systems, artifact handling is not just a data-cleaning issue: in an online closed loop there is no time window for manual review, and any artifact that cannot be detected in real time will directly become a false trigger or control jitter, with the cost counted as an erroneous action.

### Acquisition and Preprocessing Artifact Checklist

The table below is organized as "artifact source—decoder misjudgment—control measure" and can serve directly as a monitoring checklist for online systems.

| Artifact or Design Problem | Common Misjudgment | Key Control and Reporting Points |
| --- | --- | --- |
| Eye movements, blinks, periocular muscle activity | Frontal slow waves/event potentials, spurious low-frequency connectivity | Synchronized EOG, video, ICA component review, and condition balancing |
| Temporal, masseter, neck, and scalp EMG | Spurious beta/gamma/high-gamma power and task effects | Control of rest/action conditions, EMG recording, and raw high-frequency spectrum inspection |
| Poor electrode contact, sweating, and cable sway | Very large slow drift, sudden spikes, spurious stimulus responses | Impedance and contact-quality logs, handling of bad leads, and behavioral/movement markers |
| Reference electrode containing brain activity or noise | Spurious cross-lead synchrony and topological changes | Report the original reference and each re-reference; sensitivity analysis |
| Power-line, lighting/charger, and power-supply interference | Spurious narrowband peaks or their harmonics | Checks of raw spectra and equipment wiring; cautious use of notch filtering and recording settings |
| Inappropriate high-pass/low-pass or zero-phase filtering | Spurious peaks, pre-event "pre-responses", and false latencies | Display waveforms before and after filtering; report full transfer characteristics |
| Inappropriate downsampling and edge handling | Frequency aliasing and edge distortion of time-frequency windows | Anti-aliasing filtering, appropriate segmentation/padding, and edge checks |
| Excessive ICA/automated artifact rejection | Removal of genuine brain responses and different censoring across groups | Retain every component-removal decision; check components and data-retention rate |
| Failure to separate periodic/aperiodic components; nonsinusoidal waveforms | Mistaking background or harmonic changes for independent oscillations | Check narrowband peaks, aperiodic parameters, time-domain waveforms, and simulation controls |
| Imbalanced sample sizes across conditions or populations | False positives; statistics treating electrodes/trials as independent participants | Report independent units, trial counts, signal-to-noise ratio, rejection rates, and confidence intervals |
| Leakage between BCI training and test sets | Artificially inflated cross-validation performance | Separate by participant, session, and task condition; independent external validation |

Basis for artifacts and handling: (Jung et al., 2000, Psychophysiology; Kappenman & Luck, 2010, Psychophysiology; Whitham et al., 2007, Clin Neurophysiol; Widmann et al., 2015, J Neurosci Methods; Tanner et al., 2015, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage; Donoghue et al., 2020, Nat Neurosci).

### Four Kinds of Analysis Error That Are Especially Easy to Overlook

These four errors share a common feature: in offline analysis they are merely numerical biases, but in online BCI they become erroneous actions perceived by the user or a sudden drop in performance.

**Filtering introduces a temporal order that does not exist.** If component order is taken as a basis for control timing, spurious timing caused by filtering directly contaminates decisions: Tanner et al. showed in language ERP research that inappropriate high-pass filtering can create spurious peaks before the true effect. To discuss processing order in terms of "one component is earlier than another", one must first verify that the filter has not manufactured that temporal difference. (Tanner et al., 2015, Psychophysiology; Widmann et al., 2015, J Neurosci Methods)

**ICA labels are not genuine proof of physical sources.** In BCI preprocessing pipelines, the cost of mistakenly deleting a component is a persistent loss of control signal: traditional ICA and ICLabel can both improve artifact-handling efficiency, but components may contain mixed sources, and erroneous deletion affects genuine brain signals. Require retention of removal decisions and inspection of topographies and spectra; automated discrimination is not recommended as an unreviewed step. (Jung et al., 2000, Psychophysiology; Pion-Tonachini et al., 2019, Neuroimage)

**Connectivity metrics cannot "solve all mixing problems".** If connectivity features are intended to drive control, alternative explanations must first be excluded: imaginary-part coherence and weighted phase-lag metrics can reduce one class of zero-lag volume-conduction bias, but may also reduce detection of true zero-phase connectivity, and cannot automatically eliminate common drive and other confounds. (Nolte et al., 2004, Clin Neurophysiol; Vinck et al., 2011, Neuroimage; Bastos & Schoffelen, 2016, Front Syst Neurosci)

**Machine-learning accuracy is not a map of neural mechanisms.** This point is most critical for BCI evaluation: cross-session drift, train–test leakage, and interpretation of classification weights all require independent assessment, and weight hotspots of a classifier should not be depicted directly as "the brain region performing a function". (Haufe et al., 2014, Neuroimage; Lotte et al., 2018, J Neural Eng)

### Minimum Reproducibility and Transparency Checklist

In BCI, these seven items are simultaneously the minimum requirements for cross-session reproduction and regulatory documentation.

1. **Subjects:** Clearly and hierarchically record age range, tasks, state, clinical indications, number of independent samples, and number of trials and electrodes, rather than replacing sample size with the "total number of data points". (Keil et al., 2014, Psychophysiology)
2. **Acquisition:** Electrode layout, specific lead coordinates, reference points, impedance/contact strategy, hardware, synchronization error, and raw sampling information can be reviewed. (Seeck et al., 2017, Clin Neurophysiol; Kappenman & Luck, 2010, Psychophysiology)
3. **Analysis:** Specify filtering, bad leads, interpolation, ICA, segmentation, baseline, power estimation, and source-localization parameters; save exploratory changes. (Bigdely-Shamlo et al., 2015, Front Neuroinform; Widmann et al., 2015, J Neurosci Methods)
4. **Statistics:** Control multiple comparisons; report actual test levels for large-scale spatiotemporal cluster-significant effects, and avoid overly precise localization of spatiotemporal positions within clusters. (Maris & Oostenveld, 2007, J Neurosci Methods)
5. **Sharing and recomputation:** Use EEG-BIDS or an equivalent readable structure to save events, electrodes, channels, documentation, and scripts; report analysis software and versions. (Pernet et al., 2019, Sci Data; Delorme & Makeig, 2004, J Neurosci Methods; Oostenveld et al., 2011, Comput Intell Neurosci; Gramfort et al., 2013, Front Neurosci)
6. **Extrapolation:** Do not claim that the reproducibility of a particular ERP, frequency band, or model in one participant group holds for all ages, disease states, devices, and real-world environments. (Cohen, 2017, Trends Neurosci; Keil et al., 2014, Psychophysiology)
7. **Clinical and neurofeedback:** Report normative recommendations, clinical diagnostic accuracy, pilot interventions, control groups, and blinded results separately; for neurofeedback, pay particular attention to sham-feedback controls and preregistration. (Peltola et al., 2023, Epilepsia; Ros et al., 2020, Brain)

**Overall judgment:** For BCI design, what can be inherited is the acquisition method and a large body of waveform phenomena themselves; what cannot be inherited is cross-level interpretation. The basic method of scalp EEG measuring brain electrical activity, and a large number of waveform phenomena, have a solid history and cross-disciplinary accumulation; but cross-level interpretations such as "a specific frequency band universally points to a certain psychological process", "a single EEG map precisely identifies an intracranial cause", and "connectivity metrics prove direct causal information flow" do not automatically hold on that basis. (Buzsáki et al., 2012, Nat Rev Neurosci; Cohen, 2017, Trends Neurosci)

## Representative Experiments or Applications

The evidence below is listed hierarchically by "participant type—recording conditions—task", to help judge which results directly support BCI design decisions and which can only serve as background knowledge.

### A. Historical Foundations, Event-Related Potentials, and Cognitive Research

- **Early human scalp recordings.** The Berger series of reports opened the research path of human EEG; its significance was demonstrating that brain-related electrical activity can be recorded at the scalp, and it does not simply validate all of that era's functional speculations. (Berger, 1929, Arch Psychiatr Nervenkr)
- **N400 and semantic incongruity.** In their classic sentence-reading experiment, Kutas and Hillyard found that semantically inappropriate endings were associated with event-related potential changes, establishing a milestone in language-cognition ERP. The conclusion is an electrophysiological effect under a specific task, not that N400 is produced by only one language brain region. (Kutas & Hillyard, 1980, Science)
- **Different source models for ERP.** Makeig et al. analyzed visually evoked responses, showing that some averaged event potentials can be contributed by phase adjustment of ongoing EEG processes; this can stand alongside the traditional evoked-superposition view as a mechanism to be identified. (Makeig et al., 2002, Science)
- **The P300 family.** Polich's integrative model discusses the relationships of P3a/P3b to novelty detection, attention, and memory updating; one cannot independently diagnose a cognitive ability from P300 amplitude changes alone. (Polich, 2007, Clin Neurophysiol)
- **Auditory mismatch negativity (MMN).** Näätänen et al. summarized MMN evidence related to auditory stimulus change, showing that EEG can study auditory change-detection processes while adaptation and acoustic differences must be controlled. (Näätänen et al., 2007, Clin Neurophysiol)

### B. Cortical Rhythms, Sleep, and State Research

- **Sensory–motor ERD/ERS.** Pfurtscheller and Lopes da Silva described task/movement-related frequency-band power changes and ERP as distinct metrics, laying the operational framework for modern time-frequency analysis. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)
- **Alpha and attentional selection.** Klimesch's synthesis of human alpha research proposed a mechanistic model of inhibition and temporal organization of rhythms; the direction, location, and function of alpha across tasks must be validated together with behavior. (Klimesch, 2012, Trends Cogn Sci)
- **Thalamocortical sleep oscillations.** Steriade et al. synthesized cross-scale evidence on cells, circuits, sleep states, and EEG rhythms; mapping specific human scalp waveforms one-to-one onto cellular mechanisms still requires more constraints. (Steriade et al., 1993, Science)
- **Sleep staging and memory.** Silber et al. discussed operational methods for adult sleep staging, and Rasch and Born synthesized research on sleep, rhythms, and memory; "a particular sleep waveform correlates with memory" cannot, from observation alone, be rewritten as a causal law. (Silber et al., 2007, J Clin Sleep Med; Rasch & Born, 2013, Physiol Rev)

### C. Clinical Epilepsy Diagnosis, Monitoring, and Source Localization

- **Detection limits of a single routine EEG.** Bouma et al.'s systematic review indicated that after a first unprovoked seizure, the diagnostic performance of routine EEG depends on adult/child samples and the specific detection definition; a negative result is not exclusionary evidence. (Bouma et al., 2016, Eur J Neurol)
- **Risk assessment after a first seizure.** The AAN–AES guideline combines epileptiform EEG abnormalities with prior brain injury, imaging findings, etc. for recurrence-risk judgment; a single EEG waveform cannot be turned into a prescription. (Krumholz et al., 2015, Neurology; Tatum et al., 2018, Clin Neurophysiol)
- **Value of different study durations.** Hernandez-Ronquillo et al. compared first/repeat routine EEG with ambulatory EEG in a prospective cohort after a first single unprovoked seizure; longer ambulatory recordings were more likely to detect certain events. The detection advantage of that study cannot be translated directly into a uniform monitoring strategy for all clinical populations. (Hernandez-Ronquillo et al., 2023, Neurol Clin Pract)
- **Standardized terminology for continuous ICU EEG.** ACNS terminology provides a common reporting language for periodic/rhythmic patterns and electrographic events; whether different waveforms require treatment must integrate patient context and clinical judgment. (Hirsch et al., 2021, J Clin Neurophysiol)
- **High-density EEG for preoperative source localization.** Brodbeck et al. compared source estimates with surgical outcomes in a cohort of epilepsy patients undergoing surgery, validating clinical potential under specific conditions while also showing the influence of individual head models and electrode coverage on localization. (Brodbeck et al., 2011, Brain)
- **Seizure classification and EEG observation need to be kept separate.** What ILAE updated in 2025 is the clinical seizure classification, not EEG acquisition standards; "events observed only on electrography" cannot be directly equated with the clinical seizure objects of that classification. (Beniczky et al., 2025, Epilepsia)

### D. Brain–Computer Interfaces, Prediction, and Neurofeedback

- **EEG for BCI interaction.** Wolpaw et al. reviewed the technical foundations of EEG-driven communication/control; Lotte et al. organized machine-learning classifiers and noted the effects of training data, individual calibration, and environmental change on performance. Predictable motor-imagery labels do not equal "reading any arbitrary thought of an individual". (Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng)
- **The control problem in neurofeedback.** Ros et al. proposed the CRED-nf experimental reporting checklist, emphasizing sham feedback, reasonable controls, blinding, preregistration, and tests of specific mechanisms; a consensus specification is not a conclusion that its clinical efficacy has been proven. (Ros et al., 2020, Brain)

## Relationships to Other Methods

Modality selection is the first decision in BCI design; the table below is organized by "what EEG is complementary with, and whether they are interchangeable", to judge when it is worth paying the extra cost for another modality.

| Related Method | Complementary Role with EEG | Why They Cannot Simply Be Equated |
| --- | --- | --- |
| **Extracellular Local Field Potential (LFP)** | Provides mutual constraints between intracranial local electric fields and large-scale scalp projections; can test the origin of some rhythms | LFP and scalp EEG differ in electrode geometry, signal mixing, and depth of coverage |
| **Neuropixels probes / unit firing** | Compare population firing timing, laminar electric fields, and EEG band features | EEG cannot replace spike sorting, cell-type identification, or unit counting |
| **Electrocorticography (ECoG) / stereoelectroencephalography (sEEG)** | Provide electrophysiological evidence closer to the cortex or deep structures under clinical indications | Invasive recordings have selection bias and cannot be converted directly into scalp-electrode amplitudes |
| **Magnetoencephalography (MEG)** | Complements EEG by observing rapid electromagnetic fields; combined with models, can constrain source locations | The two differ in sensitivity to source orientation, conductive tissues, and sensor geometry |
| **Functional Magnetic Resonance Imaging (fMRI)** | Oxygenation hemodynamics and EEG's rapid electrical activity form complementary measurements | BOLD is a slow neurovascular coupling proxy and cannot be treated as current/firing |
| **Structural Magnetic Resonance Imaging (MRI)** | Provides individual head-tissue geometry and candidate source spaces, improving constraints on some source estimates | MRI does not provide the instantaneous electrical activity of scalp EEG |
| **Eye tracking/EOG, facial muscles/EMG, video** | Identify eye-movement and EMG artifacts and label behavioral states | These are quality control or multimodal supplements, not brain-source readings |
| **Polysomnography (PSG)** | EEG is used together with EOG, EMG, respiration, etc. for sleep analysis | EEG alone usually cannot complete a full sleep-disorder evaluation |
| **Electrical stimulation, TMS, pharmacology, and task interventions** | Manipulate processes to test candidate causal mechanisms linking EEG and function | EEG-observed correlations do not equal proof of necessity or sufficiency |

The above relationships are a synthesis of cross-method research designs, with reference to (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol; Steriade et al., 1993, Science; Silber et al., 2007, J Clin Sleep Med).

**A more robust cross-method research chain:** To use an EEG conclusion for BCI design, one can follow the same chain to strengthen it step by step: within a predefined task/clinical question, first use EEG to define a reproducible event or spectral difference, then use eye-movement/EMG, source models, behavior, and independent replication to eliminate major alternative explanations; where available, use LFP, unit firing, ECoG/MEG, or appropriate interventions to test circuit mechanisms. Each added method only adds new constraints and cannot automatically close all inferential gaps between spatial scales. (Cohen, 2017, Trends Neurosci; Michel & Brunet, 2019, Front Neurol)

## Relationship to Brain–Computer Interfaces

Scalp EEG is the input-side transduction stage of a BCI system: it converts cortical population-synchronous postsynaptic potentials into scalp potential differences and hands them to the decoder; it does not itself produce a control variable. It leaves three constraints for downstream: spatially, it is a multi-source mixed projection with a non-unique inverse problem, the number of independently controllable targets is limited, and source estimates can only serve as features under model assumptions (Michel & Brunet, 2019, Front Neurol); temporally, millisecond-scale sampling does not equal millisecond-scale decidability, and single-trial signal-to-noise ratio and window length limit the upper bound of information transfer rate; in an online closed loop, reference, impedance, and artifacts have no window for manual review. What can be extrapolated are acquisition standards and artifact mechanisms; what cannot be extrapolated are accuracy and source-localization precision in healthy participants under offline conditions, and cross-session drift can rewrite these numbers (Wolpaw et al., 2002, Clin Neurophysiol; Lotte et al., 2018, J Neural Eng).

## Related Nodes

| Related Node | Knowledge Connection |
| --- | --- |
| [[TBF-BCI/EN/01_Knowledge Nodes/02_Signals/Recording Scales of Neural Electrical Activity/Extracellular Local Field Potential (LFP)\|Extracellular Local Field Potential (LFP)]] | Shared biophysical basis; difference between intracranial and scalp spatial sampling |
| [[TBF-BCI/EN/01_Knowledge Nodes/04_Devices and Hardware/Implanted and Endovascular Devices/Neuropixels Neural Probes\|Neuropixels Neural Probes]] | Joint comparison of LFP, spike, and scalp signals |
| [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Functional Magnetic Resonance Imaging (fMRI)\|Functional Magnetic Resonance Imaging (fMRI)]] | Boundaries between electrophysiology and BOLD neurovascular proxies |
| [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/Event-Related Potential Amplitude and Latency Features\|Event-Related Potential Amplitude and Latency Features]] | Commonly used with EEG but with independent methodological details |
| [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/M-052 Spectral Estimation and Time-Frequency Representations (FFT-Welch, STFT, Wavelets, Band Power)\|M-052 Spectral Estimation and Time-Frequency Representations (FFT-Welch, STFT, Wavelets, Band Power)]] | Band power, phase, and aperiodic background |
| [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Signal and Statistical Foundations/Power Spectral Density (PSD)\|Power Spectral Density (PSD)]] | Estimation conventions and parameter dependence of band power |
| [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/EEG Source Localization\|EEG Source Localization]] | Inverse problem, forward head model, and electrode coordinates |
| [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Brain Signal Acquisition and Localization/Magnetoencephalography Recording (MEG)\|Magnetoencephalography Recording (MEG)]] | Noninvasive rapid electromagnetic measurement |
| [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]] | Correlation, phase, and inference about mixed sources |
| [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Feature Extraction and Representation/Phase and Functional Connectivity Features\|Phase and Functional Connectivity Features]] | Separately define association, direction, and causation |
| [[TBF-BCI/EN/01_Knowledge Nodes/03_Methods and Technologies/Preprocessing and Artifact Handling/Independent Component Analysis for Artifact Removal (ICA)\|Independent Component Analysis for Artifact Removal (ICA)]] | EEG artifact handling and decomposition |
| Epileptiform discharges / Sleep spindles | Common observational phenotypes, not conflated with acquisition methods |
| [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] | Control and translation uses of EEG signals |
| [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Control and Interaction Foundations/Neurofeedback\|Neurofeedback]] | EEG-based self-regulation training and control requirements |
| [[TBF-BCI/EN/01_Knowledge Nodes/01_Concepts and Principles/Domain Boundaries and Classification/Classification of BCI by Signal Modality\|Classification of BCI by Signal Modality]] | Position of EEG among noninvasive modalities |
| Reproducibility | Standards, statistics, and cross-sample validation of EEG research |

> The remaining candidate terms in this section do not yet have pages in this library and are retained as plain text.

## References

The main text uses the format `(Author et al., year, journal abbreviation)`; for two authors both surnames are retained, for example `(Michel & Brunet, 2019, Front Neurol)`. The table below distinguishes **original studies, prospective clinical studies, systematic reviews, normative guidelines, theoretical reviews, and algorithmic tools**, and states the scope of evidence each source supports. Unless otherwise noted, the DOI is the persistent entry point for the publication and does not mean that the full text is freely accessible.

### A. Biophysics, Source Localization, and Recording Standards

| Main-Text Citation | Authors, Year, and Paper Title | Journal Information | DOI / Permanent Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Berger, 1929, Arch Psychiatr Nervenkr) | Berger H (1929). Über das Elektrenkephalogramm des Menschen. | Arch Psychiatr Nervenkr 87:527–570 | [DOI](https://doi.org/10.1007/BF01797193) | Historical original report | Early classic report of human scalp EEG; it does not mean modern signal-source models have been established. |
| (Buzsáki et al., 2012, Nat Rev Neurosci) | Buzsáki G, Anastassiou CA, Koch C (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | [DOI](https://doi.org/10.1038/nrn3241) | Cross-scale biophysics review | Explains the effects of transmembrane currents, synchrony, and geometry on EEG; it cannot uniquely decompose the signal source of every channel. |
| (Cohen, 2017, Trends Neurosci) | Cohen MX (2017). Where Does EEG Come From and What Does It Mean? | Trends Neurosci 40:208–218 | [DOI](https://doi.org/10.1016/j.tins.2017.02.004) | Mechanistic and interpretive commentary | Emphasizes that a gap remains between EEG features and microcircuit mechanisms; this is the researchers' synthesis rather than proof from a single experiment. |
| (Seeck et al., 2017, Clin Neurophysiol) | Seeck M, Koessler L, Bast T, et al. (2017). The standardized EEG electrode array of the IFCN. | Clin Neurophysiol 128:2070–2077 | [DOI](https://doi.org/10.1016/j.clinph.2017.06.254) | IFCN technical standard | Provides a basis for standardizing electrode arrays; standards do not guarantee individual source-localization accuracy. |
| (Peltola et al., 2023, Epilepsia) | Peltola ME, Leitinger M, Halford JJ, et al. (2023). Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy. | Epilepsia 64:602–618 | [DOI](https://doi.org/10.1111/epi.17448) | IFCN–ILAE guideline | Gives minimum recording recommendations for routine and sleep EEG; these are normative recommendations within their scope, not proof of disease diagnosis. |
| (Kane et al., 2017, Clin Neurophysiol Pract) | Kane N, Acharya J, Beniczky S, et al. (2017). A revised glossary of terms most commonly used by clinical electroencephalographers and updated proposal for the report format of the EEG findings. Revision 2017. | Clin Neurophysiol Pract 2:170–185 | [DOI](https://doi.org/10.1016/j.cnp.2017.07.002) | Clinical terminology and reporting specification | Reduces ambiguity in describing EEG waveforms; standardized terminology does not mean that any waveform has a definite etiology. |
| (Keil et al., 2014, Psychophysiology) | Keil A, Debener S, Gratton G, et al. (2014). Committee report: Publication guidelines and recommendations for studies using electroencephalography and magnetoencephalography. | Psychophysiology 51:1–21 | [DOI](https://doi.org/10.1111/psyp.12147) | Society committee report | Specifies acquisition, analysis, and reporting transparency; its recommendations need to be combined with the specific design. |
| (Picton et al., 2000, Psychophysiology) | Picton TW, Bentin S, Berg P, et al. (2000). Guidelines for using human event-related potentials to study cognition: recording standards and publication criteria. | Psychophysiology 37:127–152 | [DOI](https://doi.org/10.1111/1469-8986.3720127) | ERP committee guidelines | ERP recording and reporting standards; different components still require specific experimental operational definitions. |
| (Kappenman & Luck, 2010, Psychophysiology) | Kappenman ES, Luck SJ (2010). The effects of electrode impedance on data quality and statistical significance in ERP recordings. | Psychophysiology 47:888–904 | [DOI](https://doi.org/10.1111/j.1469-8986.2010.01009.x) | Original experiment | Shows that the relationship between impedance and noise depends on acquisition conditions and the amplifier; no one-size-fits-all impedance threshold across devices can be set. |
| (Michel & Brunet, 2019, Front Neurol) | Michel CM, Brunet D (2019). EEG Source Imaging: A Practical Review of the Analysis Steps. | Front Neurol 10:325 | [DOI](https://doi.org/10.3389/fneur.2019.00325) | Source-localization methods review | Explains head models, sensor geometry, and inverse-solution steps; brain-source estimation relies on assumptions rather than direct visualization. |
| (Brodbeck et al., 2011, Brain) | Brodbeck V, Spinelli L, Lascano AM, et al. (2011). Electroencephalographic source imaging: a prospective study of 152 operated epileptic patients. | Brain 134:2887–2897 | [DOI](https://doi.org/10.1093/brain/awr243) | Prospective clinical validation | Provides preoperative evidence for source localization; results depend on high-density electrodes, individual head models, and a specific surgical patient sample. |

### B. Preprocessing, Spectral Analysis, Statistics, Connectivity, and Reproducibility Tools

| Main-Text Citation | Authors, Year, and Paper Title | Journal Information | DOI / Permanent Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Delorme & Makeig, 2004, J Neurosci Methods) | Delorme A, Makeig S (2004). EEGLAB: an open source toolbox for analysis of single-trial EEG dynamics including independent component analysis. | J Neurosci Methods 134:9–21 | [DOI](https://doi.org/10.1016/j.jneumeth.2003.10.009) | Software and analytical method | EEGLAB provides tools for single-trial processing, ICA, etc.; software output does not automatically prove that components are genuine neuronal sources. |
| (Jung et al., 2000, Psychophysiology) | Jung TP, Makeig S, Humphries C, et al. (2000). Removing electroencephalographic artifacts by blind source separation. | Psychophysiology 37:163–178 | [DOI](https://doi.org/10.1111/1469-8986.3720163) | Original method evaluation | Demonstrates the potential of ICA to remove eye-movement and other artifacts; excessive removal may delete brain signals. |
| (Bigdely-Shamlo et al., 2015, Front Neuroinform) | Bigdely-Shamlo N, Mullen T, Kothe C, et al. (2015). The PREP pipeline: standardized preprocessing for large-scale EEG analysis. | Front Neuroinform 9:16 | [DOI](https://doi.org/10.3389/fninf.2015.00016) | Pipeline and standardization method | Proposes a reusable preprocessing pipeline; applicability depends on electrode layout and experimental conditions. |
| (Pion-Tonachini et al., 2019, Neuroimage) | Pion-Tonachini L, Kreutz-Delgado K, Makeig S (2019). ICLabel: An automated electroencephalographic independent component classifier, dataset, and website. | Neuroimage 198:181–197 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.05.026) | Dataset and classification tool | Assigns labels to ICA components; classification labels are predictions and require human review. |
| (Widmann et al., 2015, J Neurosci Methods) | Widmann A, Schröger E, Maess B (2015). Digital filter design for electrophysiological data – a practical approach. | J Neurosci Methods 250:34–46 | [DOI](https://doi.org/10.1016/j.jneumeth.2014.08.002) | Digital filtering method | Explains filter distortion, phase, and transition bands; different studies cannot copy a single set of parameters. |
| (Tanner et al., 2015, Psychophysiology) | Tanner D, Morgan-Short K, Luck SJ (2015). How inappropriate high-pass filters can produce artifactual effects and incorrect conclusions in ERP studies of language and cognition. | Psychophysiology 52:997–1009 | [DOI](https://doi.org/10.1111/psyp.12437) | Experiment and filter sensitivity analysis | Demonstrates that some overly strong high-pass filters introduce spurious ERP waveforms; the conclusion depends on the signal and filter settings. |
| (Donoghue et al., 2020, Nat Neurosci) | Donoghue T, Haller M, Peterson EJ, et al. (2020). Parameterizing neural power spectra into periodic and aperiodic components. | Nat Neurosci 23:1655–1665 | [DOI](https://doi.org/10.1038/s41593-020-00744-x) | Methodological study | Periodic peaks and aperiodic background need to be distinguished; fitting accuracy depends on the signal and model assumptions. |
| (Cole & Voytek, 2017, Trends Cogn Sci) | Cole SR, Voytek B (2017). Brain Oscillations and the Importance of Waveform Shape. | Trends Cogn Sci 21:137–149 | [DOI](https://doi.org/10.1016/j.tics.2016.12.008) | Analytical methods review | Nonsinusoidal waveforms can produce harmonics and spurious coupling; not every spectral peak should be treated as an independent oscillator. |
| (Maris & Oostenveld, 2007, J Neurosci Methods) | Maris E, Oostenveld R (2007). Nonparametric statistical testing of EEG- and MEG-data. | J Neurosci Methods 164:177–190 | [DOI](https://doi.org/10.1016/j.jneumeth.2007.03.024) | Statistical methods paper | Explains permutation-based cluster-level testing; a significant cluster does not mean that every sample point is independently significant. |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, et al. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clin Neurophysiol 115:2292–2307 | [DOI](https://doi.org/10.1016/j.clinph.2004.04.029) | Connectivity estimation method | Suppresses one class of spurious connectivity caused by zero-lag mixing; may simultaneously discard genuine near-zero-lag relationships. |
| (Vinck et al., 2011, Neuroimage) | Vinck M, Oostenveld R, van Wingerden M, et al. (2011). An improved index of phase-synchronization for electrophysiological data in the presence of volume-conduction, noise and sample-size bias. | Neuroimage 55:1548–1565 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.01.055) | Connectivity analysis method | Proposes weighted phase-lag-type metrics and analyzes their bias; it is not a causal connectivity test. |
| (Bastos & Schoffelen, 2016, Front Syst Neurosci) | Bastos AM, Schoffelen JM (2016). A Tutorial Review of Functional Connectivity Analysis Methods and Their Interpretational Pitfalls. | Front Syst Neurosci 9:175 | [DOI](https://doi.org/10.3389/fnsys.2015.00175) | Tutorial review of connectivity analysis | Highlights the pitfalls of volume conduction, common drive, and reference mixing; synchrony cannot be treated directly as information flow. |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Pfurtscheller G, Lopes da Silva FH (1999). Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol 110:1842–1857 | [DOI](https://doi.org/10.1016/S1388-2457\(99\)00141-8) | Event-related spectral review | Distinguishes ERP from event-related desynchronization/synchronization (ERD/ERS); the two types of measurement are not synonymous. |
| (Gramfort et al., 2013, Front Neurosci) | Gramfort A, Luessi M, Larson E, et al. (2013). MEG and EEG data analysis with MNE-Python. | Front Neurosci 7:267 | [DOI](https://doi.org/10.3389/fnins.2013.00267) | Open-source software and methods | Provides EEG/MEG data-processing and source-estimation tools; versions and parameters need to be reported. |
| (Oostenveld et al., 2011, Comput Intell Neurosci) | Oostenveld R, Fries P, Maris E, Schoffelen JM (2011). FieldTrip: Open Source Software for Advanced Analysis of MEG, EEG, and Invasive Electrophysiological Data. | Comput Intell Neurosci 2011:156869 | [DOI](https://doi.org/10.1155/2011/156869) | Open-source software and methods | Provides time-frequency, source, and statistical tools; different pipelines may produce different estimates. |
| (Pernet et al., 2019, Sci Data) | Pernet CR, Appelhoff S, Gorgolewski KJ, et al. (2019). EEG-BIDS, an extension to the brain imaging data structure for electroencephalography. | Sci Data 6:103 | [DOI](https://doi.org/10.1038/s41597-019-0104-8) | Data-organization standard | Specifies EEG sharing metadata and naming; BIDS compliance does not mean raw data quality is acceptable. |
| (Haufe et al., 2014, Neuroimage) | Haufe S, Meinecke F, Görgen K, et al. (2014). On the interpretation of weight vectors of linear models in multivariate neuroimaging. | Neuroimage 87:96–110 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.10.067) | Machine-learning interpretation method | Classifier weights cannot be interpreted directly as neural contributions; generalization performance and interpretability should be validated separately. |
| (Whitham et al., 2007, Clin Neurophysiol) | Whitham EM, Pope KJ, Fitzgibbon SP, et al. (2007). Scalp electrical recording during paralysis: quantitative evidence that EEG frequencies above 20 Hz are contaminated by EMG. | Clin Neurophysiol 118:1877–1888 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.027) | Physiological artifact control experiment | Demonstrates that scalp high-frequency EEG can be affected by EMG; one cannot assert that all high-frequency activity is EMG. |

### C. Cognitive ERP, Brain Rhythms, and Sleep

| Main-Text Citation | Authors, Year, and Paper Title | Journal Information | DOI / Permanent Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Kutas & Hillyard, 1980, Science) | Kutas M, Hillyard SA (1980). Reading senseless sentences: brain potentials reflect semantic incongruity. | Science 207:203–205 | [DOI](https://doi.org/10.1126/science.7350657) | Original cognitive ERP experiment | Classic N400 semantic-incongruity effect; it does not mean that N400 uniquely reflects semantic processing. |
| (Makeig et al., 2002, Science) | Makeig S, Westerfield M, Jung TP, et al. (2002). Dynamic brain sources of visual evoked responses. | Science 295:690–694 | [DOI](https://doi.org/10.1126/science.1066168) | Original EEG analysis experiment | Supports that some ERPs are formed by phase adjustment of ongoing activity; all ERPs cannot be attributed to a single route. |
| (Polich, 2007, Clin Neurophysiol) | Polich J (2007). Updating P300: an integrative theory of P3a and P3b. | Clin Neurophysiol 118:2128–2148 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.019) | P300 theoretical review | Distinguishes the associations and candidate mechanisms of P3a/P3b; it is not a standalone attention or memory meter. |
| (Näätänen et al., 2007, Clin Neurophysiol) | Näätänen R, Paavilainen P, Rinne T, Alho K (2007). The mismatch negativity (MMN) in basic research of central auditory processing: a review. | Clin Neurophysiol 118:2544–2590 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.026) | Auditory ERP review | Summarizes MMN experiments on change detection; stimulus adaptation and paradigm confounds need to be checked. |
| (Klimesch, 2012, Trends Cogn Sci) | Klimesch W (2012). α-band oscillations, attention, and controlled access to stored information. | Trends Cogn Sci 16:606–617 | [DOI](https://doi.org/10.1016/j.tics.2012.10.007) | Cognitive-rhythm theoretical review | Explains theoretical links of alpha to attention and inhibition; alpha amplitude cannot be directly equated with cognitive ability. |
| (Steriade et al., 1993, Science) | Steriade M, McCormick DA, Sejnowski TJ (1993). Thalamocortical oscillations in the sleeping and aroused brain. | Science 262:679–685 | [DOI](https://doi.org/10.1126/science.8235588) | Cross-scale mechanisms review | Synthesizes thalamocortical sleep-rhythm mechanisms; linking human scalp EEG to cellular mechanisms still requires cross-method evidence. |
| (Silber et al., 2007, J Clin Sleep Med) | Silber MH, Ancoli-Israel S, Bonnet MH, et al. (2007). The visual scoring of sleep in adults. | J Clin Sleep Med 3:121–131 | [DOI](https://doi.org/10.5664/jcsm.26814) | Sleep-staging methods review | Describes sleep staging and polysomnographic structure; all clinical staging cannot be completed from any one EEG channel alone. |
| (Rasch & Born, 2013, Physiol Rev) | Rasch B, Born J (2013). About sleep's role in memory. | Physiol Rev 93:681–766 | [DOI](https://doi.org/10.1152/physrev.00032.2012) | Sleep and memory review | Synthesizes sleep-activity and memory research; a correlated sleep spindle does not automatically prove individual memory improvement. |

### D. Clinical Epilepsy, Brain–Computer Interfaces, and Translational Applications

| Main-Text Citation | Authors, Year, and Paper Title | Journal Information | DOI / Permanent Link | Source Type | Main Support and Limitations |
| --- | --- | --- | --- | --- | --- |
| (Bouma et al., 2016, Eur J Neurol) | Bouma HK, Labos C, Gore GC, et al. (2016). The diagnostic accuracy of routine electroencephalography after a first unprovoked seizure. | Eur J Neurol 23:455–463 | [DOI](https://doi.org/10.1111/ene.12739) | Systematic review and meta-analysis | Routine EEG diagnostic performance differs across age groups; a normal result does not exclude epilepsy. |
| (Krumholz et al., 2015, Neurology) | Krumholz A, Wiebe S, Gronseth GS, et al. (2015). Evidence-based guideline: Management of an unprovoked first seizure in adults. | Neurology 84:1705–1713 | [DOI](https://doi.org/10.1212/WNL.0000000000001487) | AAN–AES evidence-based guideline | Epileptiform EEG abnormalities are one piece of recurrence-risk information; they should not replace history, imaging, and individualized risk decisions. |
| (Tatum et al., 2018, Clin Neurophysiol) | Tatum WO, Rubboli G, Kaplan PW, et al. (2018). Clinical utility of EEG in diagnosing and monitoring epilepsy in adults. | Clin Neurophysiol 129:1056–1082 | [DOI](https://doi.org/10.1016/j.clinph.2018.01.019) | Clinical practice and evidence review | Discusses the scope of EEG in adult epilepsy diagnosis and monitoring; interpretation depends on clinical context. |
| (Hirsch et al., 2021, J Clin Neurophysiol) | Hirsch LJ, Fong MWK, Leitinger M, et al. (2021). American Clinical Neurophysiology Society's Standardized Critical Care EEG Terminology: 2021 Version. | J Clin Neurophysiol 38:1–29 | [DOI](https://doi.org/10.1097/WNP.0000000000000806) | ACNS critical-care terminology standard | Standardizes descriptions of periodic/rhythmic patterns and electrographic seizures; the terminology classification itself is not a treatment instruction. |
| (Hernandez-Ronquillo et al., 2023, Neurol Clin Pract) | Hernandez-Ronquillo L, Thorpe L, Feng C, et al. (2023). Diagnostic Accuracy of Ambulatory EEG vs Routine EEG in Patients With First Single Unprovoked Seizure. | Neurol Clin Pract 13:e200160 | [DOI](https://doi.org/10.1212/CPJ.0000000000200160) | Prospective examination comparison | Ambulatory EEG had higher detection sensitivity in patients with a first unprovoked seizure; the study does not support universal long-term EEG for everyone. |
| (Beniczky et al., 2025, Epilepsia) | Beniczky S, Trinka E, Wirrell E, et al. (2025). Updated classification of epileptic seizures: Position paper of the International League Against Epilepsy. | Epilepsia 66:1804–1823 | [DOI](https://doi.org/10.1111/epi.18338) | ILAE seizure-classification position paper | Standardizes clinical seizure classification; it is not an EEG acquisition guideline and does not cover electrographic events identified only by EEG. |
| (Wolpaw et al., 2002, Clin Neurophysiol) | Wolpaw JR, Birbaumer N, McFarland DJ, et al. (2002). Brain-computer interfaces for communication and control. | Clin Neurophysiol 113:767–791 | [DOI](https://doi.org/10.1016/S1388-2457\(02\)00057-3) | BCI foundations review | Explains that EEG can be used for interactive control; it is not a direct readout of arbitrary thoughts or cognitive content. |
| (Lotte et al., 2018, J Neural Eng) | Lotte F, Bougrain L, Cichocki A, et al. (2018). A review of classification algorithms for EEG-based brain–computer interfaces: a 10 year update. | J Neural Eng 15:031005 | [DOI](https://doi.org/10.1088/1741-2552/aab2f2) | BCI algorithms review | Compares classification/decoding methods; results depend on experimental protocol, day-to-day drift, and external validation. |
| (Ros et al., 2020, Brain) | Ros T, Enriquez-Geppert S, Zotev V, et al. (2020). Consensus on the reporting and experimental design of clinical and cognitive-behavioural neurofeedback studies (CRED-nf checklist). | Brain 143:1674–1685 | [DOI](https://doi.org/10.1093/brain/awaa009) | Neurofeedback experimental-design consensus | Requires controls, preregistration, blinding, and outcome reporting; the guideline is not evidence that neurofeedback is effective for all diseases. |

### Literature Selection and Review Notes

- **Source scope:** This table is a hierarchically selected key literature set for one method node, not a systematic review of the entire field or a complete compilation of the latest research. Formal publication years govern; a DOI verifies paper identity, but conclusions of a single paper are still limited by experimental design and population.
- **Normative documents and empirical evidence are used separately:** The 2017 IFCN electrode standard, the 2023 IFCN–ILAE routine/sleep EEG standard, the 2021 ACNS critical-care terminology, and the 2025 ILAE clinical seizure classification address different objects and cannot substitute for one another.

## Library Placement and Provenance

- The main text of this page was copied in full from the Brain Science Forest (TBF) page: `forAccess/03_Methods and Models Axis/Neural Activity Measurement/Electroencephalogram.md` (2026-12-07, phase-two 1:1 correspondence replacement, blueprint entry `M-001`).
- Judgment and handling records are in: Help Documentation/Phase Two⟲Overlap Verification Ledger.md.
