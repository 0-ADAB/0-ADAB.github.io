---
publish: true
type: signal
title: Scalp Electroencephalography (EEG Signal)
description: Explains neural currents and volume conduction sources of scalp potentials, references and source estimation, time–frequency and event-related features, and major noninvasive BCI paradigms.
aliases:
- EEG
- Scalp EEG
- Scalp electroencephalographic signal
- scalp EEG signal
- EEG signal
review_status: needs_review
agent: GPT-6.2
---

# Scalp Electroencephalography (EEG Signal)

> **One-sentence definition:** A scalp electroencephalographic signal (EEG signal) is the potential difference recorded by a scalp electrode relative to a reference, formed by neural-population currents in the brain conducted through head tissues by volume conduction and mixed with other physiological electrical activity and instrument noise; it can be used to observe the timing, spectrum, and spatial distribution of population brain activity. (Buzsáki et al., 2012, Nat Rev Neurosci; Kane et al., 2017, Clin Neurophysiol Pract)

## Quick Understanding

Transmembrane currents of neurons produce potential changes in tissue. When currents from many neurons have suitable spatial alignment and temporal coordination, their summed potentials can be measured at the scalp. EEG records continuous voltages with multiple scalp electrodes and requires no hemodynamic conversion, so rapid brain-activity changes can be observed. However, an electrode is not an independent measurement of brain tissue directly beneath it; head volume conduction, reference scheme, and non-brain sources jointly affect the readings. (Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol)

BCIs can use features obtained from EEG, such as event-related potentials, steady-state evoked responses, or sensorimotor rhythms, to identify a user's target choice or state within a prescribed paradigm. Raw EEG waveforms do not directly contain already-labeled intention categories. (McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

## Signal Sources and Formation Mechanisms

### Neural Currents and Population Summation

The main measurable brain sources of scalp EEG are usually associated with synapse-related transmembrane currents of large groups of neurons. The similar orientation of cortical pyramidal-cell dendrites helps form a net electric field observable at a distance outside the head. Population activity amplitude, synchrony, geometry, and source orientation all affect the observation. Action potentials, active membrane currents, and other processes also contribute to extracellular potentials, but conventional scalp EEG does not have the resolution to directly measure individual neuronal spikes. (Buzsáki et al., 2012, Nat Rev Neurosci)

Skull conductivity and the geometry and conductivity differences of head tissues affect the spatial distribution of potentials. Distant neural sources can contribute to the same electrode, and multiple sources may enhance or cancel each other. Therefore, scalp voltage amplitude has no universal linear relationship with local neuron number or activity strength. (Michel & Brunet, 2019, Front Neurol)

### Forward Model and Reference Dependence

Using a quasi-static conductor model and a discretized source space, the relationship is commonly represented as:

$$
\mathbf v(t)=\mathbf L\mathbf q(t)+\boldsymbol\epsilon(t)
$$

Here $\mathbf v$ is the $M$-channel voltage vector (V) after referencing, $\mathbf q$ is the vector of current dipole moments (A·m) at assumed source locations and orientations, $\mathbf L$ is the lead-field matrix, with units V/(A·m) under the above source parameterization, and $\boldsymbol\epsilon$ is noise and unmodeled components (V). $\mathbf L$ is determined by head structure, conductivity, source configuration, electrode positions, and the reference. (Michel & Brunet, 2019, Front Neurol)

Let the original recording vector be $\mathbf v$; re-referencing can be represented as $\mathbf v'=\mathbf R\mathbf v$. For example, an equal-weight common average reference (CAR) across $M$ channels is:

$$
\mathbf R=\mathbf I-\frac{1}{M}\mathbf 1\mathbf 1^\top
$$

Here $\mathbf I$ is the identity matrix and $\mathbf 1$ is the all-ones column vector. After transformation, each channel is the original voltage minus the mean across channels, and $\mathbf R$ has rank $M-1$. This equation shows that re-referencing changes spatial mixing and data rank; it does not recover absolute potentials independent of the reference. Practical CAR is affected by coverage, bad channels, and electrode distribution. (Michel & Brunet, 2019, Front Neurol; Pesaran et al., 2018, Nat Neurosci)

The EEG inverse problem is generally non-unique. Equivalent dipoles or distributed source estimates depend on the head model, priors, and regularization constraints, and the unique active brain region cannot be judged merely from the point of maximum scalp voltage.

## Signal Characteristics and Representation

### Amplitude and Units

Conventional scalp EEG is usually expressed in μV. The amplitude must be identified as peak, peak-to-peak, RMS, power in a frequency band, or a specified ERP component; amplitudes under different references and filtering conditions cannot be directly interchanged. EEG signals are often on scales from microvolts to tens of microvolts, and some EEG components can be larger; this description is for order-of-magnitude understanding, not a fixed threshold for distinguishing normal from abnormal. (Kane et al., 2017, Clin Neurophysiol Pract; Buzsáki et al., 2012, Nat Rev Neurosci)

### Frequency Bands and Rhythms

Common research frequency bands are illustrated below; actual boundaries must follow the study protocol:

| Band | Common research range | Typical related phenomena and limitations |
| --- | --- | --- |
| δ (delta) | About 0.5–4 Hz | Related to slow waves and sleep states, etc.; movement and drift may also contribute. |
| θ (theta) | About 4–8 Hz | Related to various cognitive tasks, alertness, and sleep changes. |
| α (alpha) | About 8–13 Hz | Posterior dominant rhythm is often more prominent with eyes closed; not a unified cognitive index. |
| μ (mu) | About 8–13 Hz | Central sensorimotor rhythm; must be distinguished from occipital α by topography and task responses. |
| β (beta) | About 13–30 Hz | Sensorimotor rhythm and other activity; movement-related changes can be used in BCI. |
| γ (gamma) | Research band above about 30 Hz | Upper limit must be specified, especially given high-frequency scalp EMG contamination. |

(Kane et al., 2017, Clin Neurophysiol Pract; Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Muthukumaraswamy, 2013, Front Hum Neurosci)

These bands are descriptive and analytical conventions. Spectral changes may arise from oscillatory peaks or changes in broadband background; each band cannot be mapped to one unique psychological process.

### Power and Time-Domain Representation

Let $S_{vv}(f)$ be the one-sided power spectral density (μV²/Hz); then band power is

$$
P_B=\int_{f_1}^{f_2}S_{vv}(f)\,df
$$

in μV². If window-averaged squared amplitude, spectral averaging, logarithmic power, or relative power is used, the computation and units must be specified. With $P_0$ as the specified baseline power, the signed event-related power change is

$$
D=100\frac{P_B-P_0}{P_0}\%
$$

Under this convention, negative values indicate event-related desynchronization (ERD) and positive values indicate event-related synchronization (ERS). Some literature uses the opposite numerator order; symbol conventions must be checked before cross-study comparison. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

For $N$ event-aligned trials $v_i(t)$, a common estimate of the event-related potential (ERP) is

$$
\bar v(t)=\frac{1}{N}\sum_{i=1}^{N}v_i(t)
$$

It has the same units as the input, usually μV. Averaging enhances the visibility of time-locked, repeatable responses; activity with varying phase across trials may cancel. Evoked-potential averaging, single-trial signals, and non-phase-locked power representations are distinct analysis objects. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

### Temporal and Spatial Characteristics

EEG can observe millisecond-scale electrical activity, but digital sampling precision, filtering, and feature windows jointly limit effective temporal resolution. For example, samples at 256 Hz are spaced about 3.906 ms apart; the 2023 IFCN and ILAE guidelines list 256 Hz as the minimum sampling recommendation for routine and sleep clinical EEG. That specific standard is not a minimum sufficient condition for all BCIs or high-frequency research; required bandwidth and sampling rate must be determined by the task. (Peltola et al., 2023, Clin Neurophysiol)

Spatial representations include scalp potential topography, multichannel spectral patterns, and model-estimated source distributions. Electrode number and arrangement, reference, and head model affect identifiability. High-density EEG can improve spatial sampling and source-estimation conditions but cannot remove the non-uniqueness of the inverse problem. (Michel & Brunet, 2019, Front Neurol)

## Observation Conditions and Confounders

### Electrodes and Recording Configuration

The international 10–20 system and its extensions define electrode positions by anatomical landmarks and proportional distances; position labels (such as C3, C4, Pz, Oz) denote scalp recording sites, not precise cortical source coordinates. Recording may use wet electrodes, dry electrodes, and other configurations; electrode contact, reference and ground electrodes, channel layout, sampling rate, filtering, and impedance or other quality metrics should be specified. The electrical function of the ground electrode depends on amplifier design and is not necessarily the reference terminal of every EEG channel. (Seeck et al., 2017, Clin Neurophysiol; Peltola et al., 2023, Clin Neurophysiol; McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

| Confounder | Effect and control boundaries |
| --- | --- |
| Eye movements, blinks, and electrooculography (EOG) | Large low-frequency changes and saccade-related fast components; may co-vary with visual selection categories. |
| Facial, neck, and scalp electromyography (EMG) | Broadband activity can enter β, γ, and other bands, especially affecting high-frequency analyses. |
| Electrocardiogram, pulse, and respiration | Produce non-brain electrical signals, periodic changes, or probe motion. |
| Poor electrode contact, sweating, and wire movement | Slow drift, step changes, and broadband artifacts; dry-electrode movement conditions require particular validation. |
| Power-line and equipment interference | Narrowband and harmonic contributions that may affect a specific stimulation frequency or band. |
| [[TBF-BS/EN/02_Research Objects and Scales/Whole-Brain States and Physiological Processes/Arousal\|Arousal]], fatigue, medication, and task state | Alter genuine EEG baseline and task-related activity; not necessarily artifacts. |
| Reference, filtering, ICA, and spatial filtering | Change signal rank, temporal responses, and spatial representations; may mistakenly remove true neural components. |

(Kane et al., 2017, Clin Neurophysiol Pract; Peltola et al., 2023, Clin Neurophysiol; Muthukumaraswamy, 2013, Front Hum Neurosci; Pesaran et al., 2018, Nat Neurosci)

Whitham et al. compared scalp EEG before and after neuromuscular blockade and, under their study conditions, observed significant differences in power above 20 Hz, supporting high-frequency scalp EEG's susceptibility to EMG contamination. This evidence does not mean that all components above 20 Hz are EMG. Claims of high-frequency brain sources should have appropriate EMG monitoring, task control, and other supporting evidence. (Whitham et al., 2007, Clin Neurophysiol; Muthukumaraswamy, 2013, Front Hum Neurosci)

## Relationship to Brain–Computer Interfaces

### Main Usable Signal Representations

| Representation | Information and typical BCI task | Applicability boundaries |
| --- | --- | --- |
| Sensorimotor rhythm (SMR) | μ/β power changes produced by motor execution, imagery, or training, mappable to selection or continuous cursor control | Depends on individual rhythm, training, and spatial features; not a direct measurement of muscle force or velocity |
| ERP such as P300 | Time-locked potentials evoked by task-relevant stimuli for character or target selection | Latency and amplitude vary by task; not every response is fixed at 300 ms |
| Steady-state visual evoked potential (SSVEP) | Frequency, harmonic, and phase features related to periodic visual stimulation, used for multi-target selection | Common implementations depend on visual gaze and attention; EOG, visual responses, and user choice must be distinguished |
| Slow cortical potential (SCP) | Voluntary regulation of slow potentials, usable for trained binary control | Susceptible to baseline drift and low-frequency recording conditions |

(McFarland & Wolpaw, 2017, Curr Opin Biomed Eng; Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol; Wolpaw & McFarland, 2004, PNAS; Chen et al., 2015, PNAS)

### Online Systems and Performance Interpretation

EEG BCI converts multichannel potentials into spectral, temporal, or spatial features, and a decoder then estimates a target label or continuous control quantity. Model classification accuracy is a result under a particular task and data split. Online performance also depends on feature windows, feedback updates, state identification, error handling, and user adaptation.

Wolpaw and McFarland's 2004 work achieved noninvasive two-dimensional cursor control in humans via central sensorimotor rhythms, demonstrating that EEG power can support continuous control tasks; it cannot be inferred from this that all users can control arbitrary two-dimensional movements without training.

In the 2015 SSVEP spelling study by Chen et al., target recognition used 40 characters, a 0.5 s stimulation window, and individually calibrated templates; the highest reported information transfer rate was 5.32 bit/s, and online spelling speed reached up to about 60 characters/min. These values are reported maxima under the specific stimulation, selection, and feedback system, not average performance of all subjects, long-term home-use effective speed, or the intrinsic bandwidth of EEG. (Wolpaw & McFarland, 2004, PNAS; Chen et al., 2015, PNAS)

### Independent Brain-Source Control and Translational Evaluation

When the research goal is explicitly brain-source control, it must be checked whether eye movements, muscles, and task-related external signals can explain classification performance. If the task requires gaze selection, gaze dependence should be reported honestly rather than describing every visual BCI as communication completely independent of eye movements. Models should be validated on independent data or in online tasks, and actual target selection, false triggering, usage burden, and target-user performance should be evaluated. (McFarland & Wolpaw, 2017, Curr Opin Biomed Eng; Chen et al., 2015, PNAS)

## Key Studies and Evidence

| Study | Subjects and conditions | Main support and boundaries |
| --- | --- | --- |
| (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol) | Human P300 target selection and character-communication paradigm | Demonstrates that task-relevant ERP can be used for computer communication; not free semantic reading. |
| (Wolpaw & McFarland, 2004, PNAS) | Human central sensorimotor rhythm and two-dimensional cursor closed loop | Feasibility of noninvasive continuous control; training and individual differences matter. |
| (Whitham et al., 2007, Clin Neurophysiol) | EEG comparison before and after neuromuscular blockade | Evidence of EMG contamination above 20 Hz; cannot generally exclude brain-source high frequencies. |
| (Chen et al., 2015, PNAS) | Human 40-target SSVEP spelling, 0.5 s stimulation, individual calibration | Maximum 5.32 bit/s and about 60 characters/min; paradigm- and system-dependent. |
| (Michel & Brunet, 2019, Front Neurol) | Review of EEG source-imaging methods | Requirements of head models, lead fields, and inverse solutions; not source localization measured directly by electrodes. |
| (Peltola et al., 2023, Clin Neurophysiol) | IFCN/ILAE guidelines for routine and sleep clinical EEG recording | Recording quality and minimum sampling standards; cannot serve as universally sufficient standards for all BCIs. |

## Applicability Limits and Interpretive Boundaries

- EEG is a reference-dependent population potential signal; it does not directly measure single-neuron discharges, synaptic input, or absolute local current density.
- Scalp spatial distributions do not correspond one-to-one with brain sources; high-density acquisition cannot eliminate model dependence.
- ERP, band power, coherence, and classification labels are different derived representations; statistical correlation cannot directly prove neural connectivity or causation.
- Eye movements, EMG, and task-accompanying activity may carry category information; successful decoding does not automatically prove that target brain sources were used.
- Laboratory classification and closed-loop feasibility do not equal long-term independent use, patient functional benefit, or clinical effectiveness in all populations.

(Buzsáki et al., 2012, Nat Rev Neurosci; Michel & Brunet, 2019, Front Neurol; Muthukumaraswamy, 2013, Front Hum Neurosci; McFarland & Wolpaw, 2017, Curr Opin Biomed Eng)

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki, Anastassiou, Koch (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | Review | Journal-page abstract and main-text excerpts; multiple sources of extracellular currents, volume conduction, and different recording scales. |
| Pesaran et al., 2018, Nat Neurosci | Pesaran et al. (2018). Investigating large-scale brain dynamics using field potential recordings: analysis and interpretation. | Nat Neurosci 21:903–919 | https://doi.org/10.1038/s41593-018-0171-8 | Methods review | Journal abstract and main-text excerpts; field-potential analysis and inference boundaries. |
| Kane et al., 2017, Clin Neurophysiol Pract | Kane et al. (2017). A revised glossary of terms most commonly used by clinical electroencephalographers and updated proposal for the report format of the EEG findings. Revision 2017. | Clin Neurophysiol Pract 2:170–185 | https://pmc.ncbi.nlm.nih.gov/articles/PMC6123891/ | Terminology and reporting standard | Relevant main-text excerpts from the open-access article; terms for bands, amplitude, and artifacts; a later erratum exists, and specific provisions addressed by the erratum were not relied upon. |
| Michel & Brunet, 2019, Front Neurol | Michel & Brunet (2019). EEG Source Imaging: A Practical Review of the Analysis Steps. | Front Neurol 10:325 | https://doi.org/10.3389/fneur.2019.00325 | Review | Main-text excerpts and abstract; head model, lead field, inverse solution, and spatial interpretation. |
| McFarland & Wolpaw, 2017, Curr Opin Biomed Eng | McFarland & Wolpaw (2017). EEG-based brain-computer interfaces. | Curr Opin Biomed Eng | https://doi.org/10.1016/j.cobme.2017.11.004 | Review | Abstract and PMC main-text excerpts; major BCI paradigms, online adaptation, and recording conditions. |
| Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol | Pfurtscheller & Lopes da Silva (1999). Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol 110:1842–1857 | https://pubmed.ncbi.nlm.nih.gov/10576479/ | Review | Abstract and published main-text excerpts; distinction between ERD/ERS and ERP. |
| Muthukumaraswamy, 2013, Front Hum Neurosci | Muthukumaraswamy (2013). High-frequency brain activity and muscle artifacts in MEG/EEG: a review and recommendations. | Front Hum Neurosci | https://pmc.ncbi.nlm.nih.gov/articles/PMC3625857/ | Review | Open-access main-text excerpts; spectral overlap of EMG and high-frequency brain activity. |
| Whitham et al., 2007, Clin Neurophysiol | Whitham et al. (2007). Scalp electrical recording during paralysis: quantitative evidence that EEG frequencies above 20 Hz are contaminated by EMG. | Clin Neurophysiol 118:1877–1888 | https://pubmed.ncbi.nlm.nih.gov/17574912/ | Original research | PubMed abstract and published-page excerpts; high-frequency differences before and after blockade, not evidence that all high frequencies are EMG. |
| Seeck et al., 2017, Clin Neurophysiol | Seeck et al. (2017). The standardized EEG electrode array of the IFCN. | Clin Neurophysiol 128:2070–2077 | https://www.sciencedirect.com/science/article/pii/S1388245717304832 | Professional guideline | Published abstract; standardized electrode placement and nomenclature. |
| Peltola et al., 2023, Clin Neurophysiol | Peltola et al. (2023). Routine and sleep EEG: Minimum recording standards of the International Federation of Clinical Neurophysiology and the International League Against Epilepsy. | Clin Neurophysiol 147:108–120 | https://doi.org/10.1016/j.clinph.2023.01.002 | Professional guideline | Abstract and journal table excerpts; 256 Hz minimum recommendation applies only within the scope of these guidelines. |
| Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol | Farwell & Donchin (1988). Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. | Electroencephalogr Clin Neurophysiol 70 | https://pubmed.ncbi.nlm.nih.gov/2461285/ | Original research | PubMed and journal abstracts; P300 communication paradigm. |
| Wolpaw & McFarland, 2004, PNAS | Wolpaw & McFarland (2004). Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans. | PNAS 101:17849–17854 | https://pubmed.ncbi.nlm.nih.gov/15585584/ | Original research | PubMed abstract and PMC main-text excerpts; two-dimensional closed-loop control. |
| Chen et al., 2015, PNAS | Chen et al. (2015). High-speed spelling with a noninvasive brain-computer interface. | PNAS 112:E6058–E6067 | https://pubmed.ncbi.nlm.nih.gov/26483479/ | Original research | PubMed abstract and PMC main-text excerpts; 40 targets, 0.5 s stimulation, and reported maximum performance. |
