---
publish: true
type: signal
title: Event-Related Desynchronization and Synchronization (ERD and ERS)
description: Describes the definition, baseline and sign conventions, spatiotemporal characteristics, and sensorimotor rhythm brain–computer interface evidence of event-related oscillatory power changes.
aliases:
- ERD
- ERS
- ERD/ERS
- Event-related desynchronization
- Event-related synchronization
- Event-related desynchronization
- Event-related synchronization
review_status: needs_review
agent: GPT-6.2
---

# Event-Related Desynchronization and Synchronization (ERD and ERS)

> **One-sentence definition:** Event-related desynchronization (event-related desynchronization, ERD) and event-related synchronization (event-related synchronization, ERS) are phenomena in which event-related EEG or MEG oscillations decrease or increase in power, respectively, within a specific frequency band relative to a specified reference period; they are also quantitatively computable derived signal features rather than independent raw physical signals. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

## Quick Understanding

When a person prepares for, executes, or imagines a movement, the power of certain rhythms in sensorimotor areas often changes. Taking a motor task as an example, μ and β rhythms over central regions may decrease before and during movement, and after movement ends β power may temporarily exceed the reference level. ERD/ERS describes changes in power in a specific frequency band relative to a reference state; their direction, location, and timing depend on the task, frequency band, individual, and recording conditions. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res)

Accordingly, in this node ERD/ERS is organized as a derived representation of neural signals under the `signal` template; it does not define a separate acquisition modality, nor does it restrict all rhythmic changes to motor paradigms.

## Signal Sources and Generation Mechanisms

### Population Oscillations and Power Changes

Rhythms in scalp electroencephalography (electroencephalography, EEG) or magnetoencephalography (magnetoencephalography, MEG) arise from neural population currents and their spatiotemporal organization. Events can alter the amplitude of population oscillations, the number of participating cells, temporal synchrony, and the spatial configuration of sources, thereby changing the observed power in the corresponding frequency band. The terminology of ERD and ERS originated in connection with the degree of neural population synchrony, but power changes in macroscopic recordings cannot uniquely determine the phase relationships between cells. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Buzsáki et al., 2012, Nat Rev Neurosci)

In sensorimotor areas, ERD in the μ and β bands is often associated with motor preparation, execution, imagery, and other sensorimotor processing. The post-movement β enhancement is called post-movement β rebound (post-movement beta rebound, PMBR). Early studies interpreted certain ERD/ERS phenomena as correlates of increased or decreased network activity, but these interpretations are tied to frequency band and task conditions and do not imply that all ERD reflects excitation or all ERS reflects inhibition. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res; Pfurtscheller et al., 1996, Electroencephalogr Clin Neurophysiol)

### Distinction from Other Derived Representations

| Representation | Main computed quantity | What cannot be directly inferred |
| --- | --- | --- |
| ERD/ERS | Change in power in a specified frequency band relative to reference power | Neuronal firing rate; the sole mechanism of intercellular synchrony |
| Event-related potential (event-related potential, ERP) / evoked magnetic field | Mean potential/magnetic field time-locked to the event | All non-phase-locked oscillations |
| Inter-trial phase consistency | Phase distribution across trials at the same time–frequency point | That oscillatory power changes necessarily exist |
| [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Coherence\|Coherence]] or phase synchronization indices | Frequency or phase relationship between two recorded signals | Direct anatomical connectivity or causal direction |

ERD/ERS can include non-phase-locked activity; therefore it is usually not valid to average the raw waveform first and then treat its band power as the total event-related power: averaging waveforms across trials may cancel out oscillations at different phases. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

## Signal Characteristics and Representation

### Band Power and Normalized Definitions

Let the band-pass filtered signal of the $i$-th trial be $x_i^{(B)}(t)$. One power estimate obtained by squaring and averaging within a time window $W_t$ is:

$$
P_i(t,B)=\frac{1}{|W_t|}\int_{W_t}\left[x_i^{(B)}(u)\right]^2du
$$

Here $B$ is the frequency band in Hz, $|W_t|$ is the window length (s), and $P_i$ has units of the square of the original amplitude, such as μV² for EEG or fT² for MEG magnetometers. One may also integrate the power spectral density (power spectral density, PSD) over the specified band or estimate it by a time–frequency transform; the normalization and units of the transform must be stated. (Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol; Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

Let $P(t,B)$ be a specified aggregation of power across trials and $R(B)>0$ be the mean power in a predefined reference period. A commonly used signed percentage change is

$$
D(t,B)=100\frac{P(t,B)-R(B)}{R(B)}\%
$$

This node adopts $D<0$ for ERD and $D>0$ for ERS. In the classic literature, $100(R-P)/R$ is also commonly used for the ERD percentage, in which case desynchronization corresponds to a positive value. When comparing numerical values, the order of the numerator must be made explicit. One may also define the decibel change $D_{\mathrm{dB}}=10\log_{10}(P/R)$; dB and percentage must not be mixed directly.

Example (for calculation illustration only, not research data): if the reference power is 10 μV² and the task-period power is 6 μV², then $D=-40\%$, i.e., a 40% power decrease; if the task-period power is 15 μV², then $D=+50\%$. When reference power is too small or unstable, percentages may be distorted. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

### Temporal and Frequency Characteristics

The μ rhythm is often studied at approximately 8–13 Hz and β at approximately 13–30 Hz; actual band boundaries and individual peak frequencies are not uniform. The sensorimotor μ rhythm and the occipital α rhythm may occupy similar frequency ranges, but should be distinguished by their spatial distribution and functional responses. ERD/ERS can also occur in other frequency bands and in sensory and cognitive tasks. (Neuper et al., 2006, Prog Brain Res; Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol)

Temporally, pre-event, during-event, and post-event responses are often distinguished. Actual estimates depend on the analysis window, filtering, and temporal alignment. Longer time windows usually improve the stability of narrowband power estimates but reduce temporal localization. The cue indicating the start of motor imagery, the actual movement onset, and the movement end are not the same event; the alignment reference should be specified, and conclusions about their time courses must not be conflated.

### Spatial Representation and Trial Aggregation

Rhythms related to hand movement often show ERD in the contralateral sensorimotor area and may also involve ipsilateral or bilateral networks. The patterns for foot, tongue, and hand imagery are not the same. Pfurtscheller et al. (2006) observed that hand imagery was accompanied by attenuation of μ rhythm in the hand area, whereas during foot or tongue imagery most participants showed μ enhancement in the hand area. This indicates that a single brain region may exhibit power changes in different directions for different tasks. (Pfurtscheller et al., 2006, NeuroImage)

Sensor-level power topographies should be distinguished from source-space estimates. For EEG, the reference electrode and spatial filtering affect the power distribution; scalp electrode positions cannot be directly equated with cortical activity sources. (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Buzsáki et al., 2012, Nat Rev Neurosci)

Normalizing power for each trial before averaging and then averaging is generally not the same as averaging power first and then normalizing. The reference period, trial aggregation, rejection criteria, and method of frequency selection should be reported. A significant ERD at the group level does not guarantee a discriminative feature in every individual or every trial.

## Observational Conditions and Confounding Factors

| Factor | Effects and points to note |
| --- | --- |
| Eye movements, blinks, and facial/neck electromyography | Can alter power in specific frequency bands; in particular, movement-related electromyography must be prevented from being exploited by the classifier. |
| Movement, contact, or head-position changes | Can cause non-neural voltage or magnetic field changes. |
| Alertness, visual conditions, and attention | Alter baseline oscillations and task-evoked responses. |
| Reference period | Carryover from the preceding task, post-movement rebound, or differences in baseline state can change the direction or magnitude of ERD/ERS. |
| Filtering, time–frequency windows, and edge effects | Alter temporal localization and spectral leakage; offline non-causal processing may use data after the event. |
| Electrode reference, spatial filtering, and source mixing | Alter oscillatory power and scalp topography; do not guarantee more accurate source localization. |
| Post hoc selection of frequency bands and channels | Optimizing features using test data can lead to overestimation of decoding performance. |

(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res; Wolpaw & McFarland, 2004, PNAS)

For BCI validation, it is recommended that actual movement, motor imagery, and resting states be distinguished at the design stage, and that electromyography (EMG) and electrooculography (EOG) be recorded as needed by the task; report the feature-selection rules within the training set and the independent test conditions. These are validation requirements addressing known confounds and the risks of data splitting; they do not imply that all studies use the same protocol.

## Relationship to Brain–Computer Interfaces

### Sensorimotor Rhythm Control

ERD/ERS is a common interpretable feature of sensorimotor rhythm (sensorimotor rhythm, SMR) BCIs. An online system can extract band power over the left and right central regions, map different spatial patterns to discrete selections, or map continuous power changes to cursor movement. Some systems use features such as raw log power and do not need to explicitly compute ERD percentages relative to baseline. Therefore, SMR BCI and explicit ERD/ERS classification are not entirely identical concepts. (Wolpaw & McFarland, 2004, PNAS; Pfurtscheller et al., 2006, NeuroImage)

Pfurtscheller et al. (2006) found that in single-trial classification of four motor imagery tasks, combining the ERS and ERD elicited by at least some tasks improved class discrimination. This conclusion depends on their tasks and participants; it does not mean that all multi-class BCIs should adopt the same frequency bands or feature combinations. (Pfurtscheller et al., 2006, NeuroImage)

### Online and Asynchronous Use

Offline averaged responses aligned to cues are a physiological representation; online systems must also obtain reliable features from single trials or continuous data streams. Delays caused by analysis windows, state transitions, false triggers, feedback learning, and day-to-day variability all affect actual control. Classification accuracy in a synchronous paradigm does not automatically represent the false-trigger rate or user experience of an asynchronous system. (Wolpaw & McFarland, 2004, PNAS)

## Key Studies and Evidence

| Study | Subjects and conditions | Main results and limitations |
| --- | --- | --- |
| (Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol) | Scalp EEG band-power measurement | Established the power-based description of event-related desynchronization; does not provide general decoding performance. |
| (Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol) | Review of EEG/MEG oscillations and event-related studies | Systematically distinguished ERD/ERS from evoked activity and described their physiological and computational bases. |
| (Pfurtscheller et al., 1996, Electroencephalogr Clin Neurophysiol) | Study of β power changes after movement end | Reported post-movement β synchronization and proposed an interpretation related to the state of motor areas; the interpretation cannot be generalized to all ERS. |
| (Pfurtscheller et al., 2006, NeuroImage) | Four classes of motor imagery in humans; single-trial EEG classification | ERS in some tasks helps discriminate spatial patterns distinct from ERD. |
| (Wolpaw & McFarland, 2004, PNAS) | Sensorimotor rhythm training in humans; central-region EEG | Demonstrated noninvasive two-dimensional cursor control, improving with training and adaptive weights; not all participants or tasks achieve the same performance. |

## Applicability Limits and Boundaries of Interpretation

- ERD/ERS is a derived power quantity that depends on the baseline, frequency band, and estimation method; it is not a direct measure of the degree of synchronization between neurons.
- ERD does not prove increased firing of excitatory cells; ERS does not prove neural inhibition or behavioral quiescence.
- Percentages obtained with different reference periods, frequency bands, tasks, and channels cannot be compared unconditionally; the sign convention must be unified.
- Task-related topography, statistical significance, and single-trial control performance belong to different levels of evidence.
- Motor imagery and other tasks can produce similar rhythmic changes; power features cannot directly read out arbitrary movement intentions.

(Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol; Neuper et al., 2006, Prog Brain Res; Wolpaw & McFarland, 2004, PNAS)

## References

| In-text citation | Authors/Institutions, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Pfurtscheller & Lopes da Silva, 1999, Clin Neurophysiol | Pfurtscheller & Lopes da Silva (1999). Event-related EEG/MEG synchronization and desynchronization: basic principles. | Clin Neurophysiol 110:1842–1857 | https://doi.org/10.1016/S1388-2457(99)00141-8 | Review | Definitions, computations, and physiological boundaries; abstract and relevant published content. |
| Pfurtscheller & Aranibar, 1977, Electroencephalogr Clin Neurophysiol | Pfurtscheller & Aranibar (1977). Event-related cortical desynchronization detected by power measurements of scalp EEG. | Electroencephalogr Clin Neurophysiol 42:817–826 | https://pubmed.ncbi.nlm.nih.gov/67933/ | Original research | Scalp EEG power method; title, bibliographic record, and abstract access point. |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki, Anastassiou, Koch (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | Review | Sources of population field potentials and spatial interpretation; relevant excerpts from the open main text. |
| Neuper et al., 2006, Prog Brain Res | Neuper, Wörtz, Pfurtscheller (2006). ERD/ERS patterns reflecting sensorimotor activation and deactivation. | Prog Brain Res 159:211–222 | https://doi.org/10.1016/S0079-6123(06)59014-4 | Review | Sensorimotor rhythms and condition-dependent interpretation; abstract and relevant main-text excerpts. |
| Pfurtscheller et al., 1996, Electroencephalogr Clin Neurophysiol | Pfurtscheller et al. (1996). Post-movement beta synchronization. A correlate of an idling motor area? | Electroencephalogr Clin Neurophysiol 98:281–293 | https://www.sciencedirect.com/science/article/pii/0013469495002588 | Original research | Post-movement β synchronization and the authors' interpretation; abstract. |
| Pfurtscheller et al., 2006, NeuroImage | Pfurtscheller et al. (2006). Mu rhythm (de)synchronization and EEG single-trial classification of different motor imagery tasks. | NeuroImage | https://doi.org/10.1016/j.neuroimage.2005.12.003 | Original research | Four classes of motor imagery and the classification value of ERS; abstract. |
| Wolpaw & McFarland, 2004, PNAS | Wolpaw & McFarland (2004). Control of a two-dimensional movement signal by a noninvasive brain-computer interface in humans. | PNAS 101:17849–17854 | https://pmc.ncbi.nlm.nih.gov/articles/PMC535103/ | Original research | Two-dimensional sensorimotor rhythm control, training, and adaptation; relevant excerpts from the open main text. |
