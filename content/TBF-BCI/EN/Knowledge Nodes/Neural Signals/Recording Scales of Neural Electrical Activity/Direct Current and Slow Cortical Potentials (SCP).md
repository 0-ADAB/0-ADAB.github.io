---
publish: true
aliases:
  - SCP
  - Slow cortical potential
  - Slow cortical potentials
  - DC-EEG
  - DC EEG
title: Direct Current and Slow Cortical Potentials (SCP)
description: Distinguishes DC coupling from slow cortical potentials and explains cortical currents, non-neural DC offsets, low-frequency measurement distortion, and evidence from SCP communication and movement detection.
created: 2026-12-18T18:04:46.548Z
---

# Direct Current and Slow Cortical Potentials (SCP)

> **One-sentence definition:** Direct-current EEG (direct-current EEG, DC-EEG) is an EEG recording form that preserves direct-current and extremely low-frequency potential changes; the slow cortical potential (slow cortical potential, SCP) is a slow positive or negative change in EEG or cortical surface potentials lasting from hundreds of milliseconds to seconds or longer, which can reflect sustained cortical population currents and processes related to excitability, although the observed value may also include non-neural DC offsets. (Birbaumer et al., 1990, Physiol Rev; Tallgren et al., 2005, Clin Neurophysiol; Voipio et al., 2003, J Neurophysiol)

## Quick Understanding

Conventional EEG analysis often focuses on oscillations and faster event responses; SCP focuses on processes that rise or fall slowly near the voltage baseline. For example, motor preparation and anticipation tasks can be accompanied by negative slow potentials. Through real-time feedback, some users can learn to regulate the slow potential of a specified scalp channel and map this regulation to a binary choice. (Birbaumer et al., 1990, Physiol Rev; Shibasaki & Hallett, 2006, Clin Neurophysiol; Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

SCP and DC are not entirely synonymous. DC describes whether the measurement system can preserve zero-frequency and extremely slow changes, and can also refer to a sustained voltage offset; SCP describes a slow potential component with a certain physiological or task-related meaning. DC coupling can preserve genuine extremely slow changes, but also preserves electrode polarization, skin potentials, and other slow non-neural changes. Therefore, recording a DC offset does not automatically confirm that it is cortical neural activity. (Tallgren et al., 2005, Clin Neurophysiol; Voipio et al., 2003, J Neurophysiol)

This node centers on the physiological meaning of slow voltage changes and their observational conditions, while also covering the BCI uses of SCP self-regulation and movement-related slow potentials; specific neurofeedback training protocols, clinical treatment, and amplifier design are not fully elaborated here.

## Signal Sources and Generation Mechanisms

### Sustained Transmembrane Currents and Surface Slow Potentials

Sustained synaptic activity and other membrane currents of cortical neurons can form sustained current sources and sinks in extracellular tissue. When the dendrites of a population of pyramidal cells have appropriate spatial arrangement and activity organization, their net electric field can produce slow potential changes at the cortical surface or scalp.

The classic physiological model of SCP holds that sustained dendritic depolarization caused by superficial synaptic input can, under certain source configurations, produce a negative potential at the cortical surface and is associated with a state in which the local network is more readily activated. Other deep inputs, membrane currents, and current-return configurations can also produce surface potentials of different polarity. Therefore, the relationship between cortical excitability and SCP polarity is model- and recording-condition-dependent and cannot be reduced to the claim that all negative waves indicate excitation and all positive waves indicate inhibition. (Birbaumer et al., 1990, Physiol Rev; He & Raichle, 2009, Trends Cogn Sci; Buzsáki et al., 2012, Nat Rev Neurosci)

Excitability refers to the tendency of a neuron or network to respond to input under given conditions, not to the action potential frequency at the same instant. Slow potentials may be related to this tendency but are not a direct calibration of the neuronal firing threshold (mV), synaptic input quantity, or population firing rate.

### Polarity Is Jointly Determined by Sources and Reference

The direct physical quantity of a scalp channel is

$$
v_k(t)=\phi(\mathbf r_k,t)-\phi(\mathbf r_{\mathrm{ref}},t).
$$

$\phi$ is the extracellular potential (V) at the corresponding location, and $\mathbf r_k$ and $\mathbf r_{\mathrm{ref}}$ are the recording and reference locations, respectively. A negative SCP means a voltage decrease relative to the reference period under the defined order of subtraction, not necessarily that the intracellular membrane potential of neurons is more negative. Reversing the reference, changes in source orientation, volume conduction through the head, and superposition of multiple current sources can all change polarity. (Buzsáki et al., 2012, Nat Rev Neurosci; He & Raichle, 2009, Trends Cogn Sci)

The display direction of the figure (negative upward or downward), the voltage definition, and the control mapping should be labeled separately. A curve going upward in a figure is not necessarily a positive potential, nor is an upward cursor movement necessarily mapped to a positive SCP.

### Non-neural DC Potentials and Pathological Slow Shifts

Scalp DC readings contain more than synaptic-related cortical activity. The electrochemical potential difference between blood and brain tissue/cerebrospinal fluid and its changes with acid–base and gas status may form a DC component of non-neural origin. In human experiments, Voipio et al. recorded a negative shift at Cz relative to a temporal reference under hyperventilation, reaching up to about −2 mV; when respiratory conditions that avoided marked hypocapnia were used, this negative shift nearly disappeared. On this basis, the authors proposed a non-neural mechanism related to the blood–brain barrier. This experiment supports respiration and CO₂ as important confounds of DC-EEG, but does not imply that all slow potentials are generated by the blood–brain barrier. (Voipio et al., 2003, J Neurophysiol)

In neurocritical care monitoring, spreading depolarization (spreading depolarization, SD) can manifest as a large, slow negative DC shift at the cortical surface that appears sequentially at adjacent recording sites; its physiological background involves large-scale membrane depolarization and disruption of ionic homeostasis, and differs from task-related SCP voluntarily regulated by healthy individuals. The COSBID research group uses the preservation of extremely low-frequency signals and the identification of propagation patterns for related clinical interpretation. Such pathological DC shifts cannot be interpreted as ordinary cognitive preparation or learned cortical activation. (Dreier et al., 2017, J Cereb Blood Flow Metab)

### Distinction from Adjacent Signals

| Object | Meaning and boundaries |
| --- | --- |
| DC-EEG | A recording approach that preserves DC and extremely low-frequency components; includes neural and non-neural components. |
| SCP | Slow potential changes relative to baseline, emphasizing cortical physiological or task-related meaning; requires appropriate evidence about the source. |
| Infraslow activity | Emphasizes the frequency scale of low-frequency dynamics; may include spontaneous oscillations or aperiodic slow changes, and is not equivalent to a specific event-related SCP. |
| Movement-related cortical potential (movement-related cortical potential, MRCP) | Slow potential processes related to motor preparation, execution, and subsequent events, described according to task and event alignment. |
| Bereitschaftspotential (Bereitschaftspotential, BP) | The characteristic slow potential preceding voluntary movement; usually obtained by averaging time-locked to movement onset across many movements. |
| Contingent negative variation (contingent negative variation, CNV) | A negative slow potential between a warning stimulus and a subsequent instruction/event, involving processes such as anticipation and preparation. |
| ERD/ERS | Changes in band power relative to a reference, not signed voltage shifts. |

(Birbaumer et al., 1990, Physiol Rev; Shibasaki & Hallett, 2006, Clin Neurophysiol; He & Raichle, 2009, Trends Cogn Sci)

## Signal Characteristics and Representation

### Amplitude and Computational Conventions

SCP is often expressed in μV as the mean potential change relative to a specified baseline, rather than as power. For a reference period $B$ and a target period $W$, one direct computational definition is:

$$
\bar v_B=\frac{1}{|B|}\int_B v(t)dt,\quad
\bar v_W=\frac{1}{|W|}\int_W v(t)dt,\quad
\Delta V_{\mathrm{SCP}}=\bar v_W-\bar v_B.
$$

$|B|$ and $|W|$ are durations (s), and the voltage quantities are in consistent units, such as μV; for discrete uniformly sampled data, the arithmetic mean of the samples in each window can replace the integral. A negative value indicates a voltage decrease relative to the reference period. This equation is a computational convention for making the baseline and sign explicit, not the only standard; studies may also use peak values, slopes (μV/s), areas (μV·s), or continuous time series. Inter-trial baseline, carryover from the preceding trial, and feedback duration affect the values. (Birbaumer et al., 1990, Physiol Rev; Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

Cortical task slow potentials are usually on the microvolt scale, as is scalp EEG; under special physiological manipulations, pathological processes, or interface drift, offsets much larger than task responses can also occur. The millivolt-level DC changes reported by Voipio et al. cannot be taken as typical amplitudes of cognitive SCP. Across studies, there is no fixed SCP control threshold independent of task and recording conditions. (Voipio et al., 2003, J Neurophysiol)

### Temporal Scale and the Low-frequency Boundary

SCP traditionally describes potential shifts of roughly hundreds of milliseconds to several seconds or slower. Duration and frequency are not in strict one-to-one correspondence: a finite-duration aperiodic voltage shift can contain multiple frequency components simultaneously. One cannot conclude that all activity within a band is SCP merely because the analysis band is set to 0–1 Hz or 0.05–2 Hz.

For BP, the review by Shibasaki and Hallett distinguishes an early slow negative change from a steeper negative change closer to movement onset; the spatial distribution and possible sources of the former and the latter differ. The mean onset time of BP across trials is not equivalent to the existence of a precisely detectable conscious decision moment in every movement, nor does it alone constitute proof of a causal mechanism of voluntary will. (Shibasaki & Hallett, 2006, Clin Neurophysiol)

### Mathematical Differences Between DC and AC Coupling

An ideal DC-coupled system still has a finite, nonzero gain at zero frequency; conventional AC coupling usually suppresses DC. A simplified first-order high-pass model represents the latter as:

$$
H(s)=\frac{s\tau}{1+s\tau},\qquad
f_c=\frac{1}{2\pi\tau}.
$$

$s$ is the Laplace complex frequency (s⁻¹), $\tau$ is the time constant (s), and $f_c$ is the −3 dB cutoff frequency (Hz). For an ideal step input $A\,u(t)$ starting in steady state, the output is

$$
y(t)=A e^{-t/\tau}u(t).
$$

$A$ is the voltage step amplitude (V or μV), and $u(t)$ is the unit step. A sustained offset gradually decays in the high-pass output, and a reverse transient may appear at the end. The above is a mathematical derivation for a linear first-order model, intended to aid understanding of the low-frequency distortion that actual recording systems need to measure; not all devices use first-order filtering.

For example, if $\tau=10$ s, then $f_c\approx0.0159$ Hz, and a step lasting 5 s retains $e^{-0.5}\approx60.7\%$ of its initial output before the end. This is a theoretical calculation example, not an SCP experimental amplitude. Longer time constants help preserve slow responses but still cannot recover true static DC and may make drift more difficult to handle. Information already suppressed or lost to saturation by hardware generally cannot be reliably recovered by post-processing. (Tallgren et al., 2005, Clin Neurophysiol)

### Spatial and Trial-level Representation

SCP can be recorded from scalp EEG or the cortical surface. Classic self-regulation training often focuses on the central vertex region (Cz) and its reference potential; this does not mean that the physiological source is limited to the area beneath that electrode. BP, CNV, and so on can have different spatial distributions, depending on task phase, source orientation, and recording reference. Scalp topography, source-model estimates, and feedback control channels are not at the same level. (Birbaumer et al., 1990, Physiol Rev; Shibasaki & Hallett, 2006, Clin Neurophysiol; Kübler & Birbaumer, 2008, Clin Neurophysiol)

Averaging aligned across many trials can improve the visibility of reproducible slow potentials, but does not directly improve the signal-to-noise ratio of a single online reading itself. A BCI must be validated using single-trial or continuous features that are actually available.

## Observational Conditions and Confounding Factors

### Electrode Interface, Recording Chain, and Dynamic Range

During DC recording, half-cell potentials generated at the electrode–electrolyte–skin interface, polarization, slow drift, and contact noise may be far larger than the target SCP. The recording chain requires sufficient input dynamic range, high input impedance, and an appropriate low-frequency response to prevent sustained offsets from causing saturation. A high sampling rate alone does not guarantee fidelity of low-frequency or DC signals.

Tallgren et al. compared six classes of reusable electrodes, six disposable Ag/AgCl electrodes, and nine gels/pastes, showing that the choice of electrode and gel is critical for DC or long-time-constant recording; different materials differ in polarization, drift, and low-frequency noise. This experiment serves to constrain electrode interface selection and does not provide a uniform SCP quality threshold across devices. (Tallgren et al., 2005, Clin Neurophysiol)

Electrode material and contact method, reference, input range, analog coupling, time constant or actual low-frequency response, digital high-pass filtering, baseline reset, sampling, and drift handling should be reported. For online feedback, it should also be stated whether filtering is causal and what the actual delay is.

### Sources of Non-target Potentials

| Factor | Effects and boundaries of control |
| --- | --- |
| Skin potentials and sweating | Sweat glands and the skin interface generate slow potential changes; these may be synchronized with task load, emotion, and feedback. |
| Electrode polarization and gel changes | Produce low-frequency drift, steps, and baseline instability; interface quality monitoring is required. |
| Eye movements and blinks | Changes in the ocular dipole can form very strong slow potentials; fixation does not prove the absence of electrooculographic contamination. |
| Respiration, CO₂, and blood–brain-barrier-related potentials | Produce genuine non-neural DC changes; breathing patterns may change with the task. |
| Head, lead-wire, and muscle activity | Can produce contact and electrical artifacts; motor tasks in particular require independent monitoring. |
| Preceding trial activity and slow drift | Contaminate the reference window and create spurious directional regulation or cross-trial dependence. |
| Detrending, high-pass filtering, and baseline resetting | May remove genuine sustained slow potentials or introduce reversed waveforms; the processing configuration must be stated explicitly. |
| Alertness, disease, and medication | Affect genuine neural activity and trainability; these are not merely instrument noise. |

(Tallgren et al., 2005, Clin Neurophysiol; Voipio et al., 2003, J Neurophysiol; Birbaumer et al., 1990, Physiol Rev; Kübler & Birbaumer, 2008, Clin Neurophysiol)

### Quality Verification and Causal Real-time Operation

SCP studies may use auxiliary recordings of electrooculography, electromyography, respiration, and, where necessary, skin physiology to check whether task labels co-vary with non-target potentials. After auxiliary regression, residuals still need to be interpreted in light of spatial topography, control tasks, and reproducibility; the authenticity of the brain source cannot be judged solely from a denoising procedure.

If an offline model for movement-related detection uses zero-phase filtering, post-movement data, or a complete window centered on a known movement onset, it may introduce information into the analysis that is unavailable online. When real-time pre-movement warning is claimed, the causal time window, the definition of detection time relative to an independent movement onset, and false alarms during no-movement periods should be examined; these are validation requirements, not default descriptions of the implementation details of any particular study.

## Relationship to Brain–Computer Interfaces

### Voluntary Regulation and Binary Communication

The classic application of the SCP BCI is the thought translation device (thought translation device, TTD). Through operant conditioning and real-time feedback, users learn to produce positive or negative SCP changes relative to a target. Once specified control criteria are met, two states can be used to select or reject items, enabling step-by-step selection of letters, words, or icons in a language program. (Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

The control rule can be abstracted as deriving a discrete action from the mean voltage $d=\Delta V_{\mathrm{SCP}}$ within a window: if $d<-\theta_-$, one command is output; if $d>\theta_+$, another command is output; otherwise no output is maintained. $\theta_-,\theta_+>0$ and $d$ use the same voltage units. This is a generic illustration of thresholds and a rejection state, not the actual decision rule of any particular TTD version; polarity and commands may be swapped according to the system's convention.

Kübler et al. reported in 1998 that two patients with near-complete motor paralysis learned bidirectional SCP regulation. After four further months of training, one produced positive shifts on command with an accuracy of about 95%. This value refers specifically to that patient, training stage, and target polarity of control, not to overall character-selection accuracy or average performance across all users. (Kübler et al., 1998, Neurosci Lett)

Birbaumer et al. reported in 1999 an electronic spelling device driven by SCP, and in their 2000 TTD study described the transition from regulation learning to a language-support program. Such evidence shows that SCP can serve as a trained communication control variable; it does not automatically translate inner language into text. (Birbaumer et al., 1999, Nature; Birbaumer et al., 2000, IEEE Trans Rehabil Eng)

### Motor Preparation and Asynchronous Triggering

Unlike the paradigm of actively regulating SCP described above, movement-related cortical potentials (MRCP) can be used to estimate the onset of spontaneous or attempted movements. In self-paced tasks in healthy participants and stroke patients, Niazi et al. extracted MRCP initial negative phases from multi-channel scalp EEG to detect movement execution or imagery, supporting its feasibility as an asynchronous BCI input. (Niazi et al., 2011, J Neural Eng)

In evaluating such detection, at least the following should be distinguished:

- True positive rate: the proportion of target movement events successfully detected, with the matching time window specified.
- False triggers: erroneous detections in the absence of a target event, for which metrics such as false alarms per minute can be used.
- Detection latency: relative to movement onset as defined by electromyography, motion sensors, or the experiment, distinguishing advance from lag.
- Actual control outcome: the functional performance produced after the detected signal is used to drive a stimulator or external device.

These metrics address different questions; an averaged pre-movement negative waveform does not guarantee that every single trial can be detected in advance. Closed-loop triggering of a rehabilitation device is also not equivalent to demonstrated long-term clinical improvement.

### Negative Evidence in Translation

In their 2008 summary of BCI performance in paralyzed patients, Kübler and Birbaumer focused mainly on self-regulation-type signals and reported cases in which communication could not be established in patients in a completely locked-in state (completely locked-in state, CLIS). This result suggests that factors such as advanced disease stage, training adaptation, and available cognitive control may limit success rates; the "completely paralyzed" wording in early paper titles cannot automatically be equated with clinically strictly defined CLIS. The mechanistic explanations proposed by the research should not be regarded as proven claims that CLIS patients have lost intention or consciousness, nor can a lack of cognitive activity be inferred from one or more BCI failures. (Kübler & Birbaumer, 2008, Clin Neurophysiol)

## Key Studies and Evidence

| Study | Subjects, conditions, and measurements | Results and limitations |
| --- | --- | --- |
| (Birbaumer et al., 1990, Physiol Rev) | Review of physiological studies of cortical slow potentials and behavior | Established the classic physiological, regulation, and behavioral framework of slow potentials; does not imply that all DC sources are neuronal. |
| (Kübler et al., 1998, Neurosci Lett) | Two patients with near-complete motor paralysis; bidirectional SCP feedback training over the vertex | One patient achieved about 95% positive regulation after four further months of training; not spelling accuracy. |
| (Birbaumer et al., 1999, Nature) | SCP-driven electronic spelling | Supports proof of concept for communication by paralyzed patients; does not prove that all CLIS patients can use it. |
| (Voipio et al., 2003, J Neurophysiol) | Human respiration and CO₂ conditions varied; scalp DC-EEG | Negative shift at Cz relative to a temporal reference reached about −2 mV; supports a non-neuronal generator, not an ordinary task amplitude. |
| (Tallgren et al., 2005, Clin Neurophysiol) | Slow EEG performance testing of multiple electrodes and gels | Recording materials and polarization drift affect DC fidelity; not a clinical BCI study. |
| (Kübler & Birbaumer, 2008, Clin Neurophysiol) | BCI usage data from patients with various forms of paralysis | Includes evidence of failed communication in CLIS; cannot prove that failure arises from a lack of consciousness or intention. |
| (Niazi et al., 2011, J Neural Eng) | Healthy participants and stroke patients; self-paced movement execution/imagery; single-trial MRCP | Supports the direction of movement detection; cannot be equated with actual rehabilitation efficacy. |
| (Dreier et al., 2017, J Cereb Blood Flow Metab) | Study of spreading depolarization in neurocritical care and COSBID recording recommendations | Distinguishes pathological DC shifts from ordinary task slow potentials; not an SCP self-regulation study. |

## Applicability Limits and Boundaries of Interpretation

- **DC and SCP:** DC coupling is a recording characteristic, while SCP is a representation of slow potentials related to physiology or tasks. Not all DC changes are generated by cortical neurons.
- **Voltage polarity:** A negative slow potential does not directly indicate single-cell membrane hyperpolarization or depolarization, nor does it uniformly correspond to increased excitability; the same applies to positive potentials.
- **Slow waves and frequency bands:** Low-frequency components preserved by filtering are not equivalent to isolated SCP; time constants, reference, and baseline jointly determine the measured morphology.
- **Physiological confounds:** Skin potentials, respiration, and CO₂ can co-vary with the task; even if decoding is correct, the target brain source still needs to be verified.
- **Timing and intention:** The averaged pre-movement BP cannot determine the timing of conscious decisions on individual trials or directly prove a particular causal mechanism.
- **Translation boundaries:** Being able to regulate potentials, achieve symbol selection, maintain home communication, and improve clinical function require separate validation; communication failure in CLIS patients cannot be interpreted as absence of consciousness.

(Birbaumer et al., 1990, Physiol Rev; Voipio et al., 2003, J Neurophysiol; Shibasaki & Hallett, 2006, Clin Neurophysiol; Kübler & Birbaumer, 2008, Clin Neurophysiol)

## References

| In-text citation | Authors/Institutions, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Buzsáki et al., 2012, Nat Rev Neurosci | Buzsáki, Anastassiou, Koch (2012). The origin of extracellular fields and currents — EEG, ECoG, LFP and spikes. | Nat Rev Neurosci 13:407–420 | https://doi.org/10.1038/nrn3241 | Review | Publisher abstract and indexed main-text excerpts (current sources, recording forms, and locality); full text not reviewed page by page. |
| Birbaumer et al., 1990, Physiol Rev | Birbaumer, Elbert, Canavan, Rockstroh (1990). Slow potentials of the cerebral cortex and behavior. | Physiol Rev 70:1–41 | https://pubmed.ncbi.nlm.nih.gov/2404287/ | Classic review | PubMed bibliographic information; content on classical mechanisms was cross-checked through the He & Raichle review and abstracts of subsequent studies; the original review was not obtained page by page. |
| He & Raichle, 2009, Trends Cogn Sci | He & Raichle (2009). The fMRI signal, slow cortical potential and consciousness. | Trends Cogn Sci | https://doi.org/10.1016/j.tics.2009.04.004 | Review and research perspective | Abstract and indexed excerpts on physiological mechanisms and surface-polarity illustrations from PMC; its views on mechanisms of consciousness are not treated as settled conclusions. |
| Tallgren et al., 2005, Clin Neurophysiol | Tallgren, Vanhatalo, Kaila, Voipio (2005). Evaluation of commercially available electrodes and gels for recording of slow EEG potentials. | Clin Neurophysiol 116:799–806 | https://pubmed.ncbi.nlm.nih.gov/15792889/ | Original methodological study | PubMed abstract and indexed publisher main-text excerpts; electrodes, gels, drift, and DC conditions. |
| Voipio et al., 2003, J Neurophysiol | Voipio et al. (2003). Millivolt-scale DC shifts in the human scalp EEG: evidence for a nonneuronal generator. | J Neurophysiol | https://doi.org/10.1152/jn.00915.2002 | Original research | PubMed abstract and indexed publisher main-text excerpts; CO₂ manipulation, −2 mV conditions, and the non-neural interpretation. |
| Shibasaki & Hallett, 2006, Clin Neurophysiol | Shibasaki & Hallett (2006). What is the Bereitschaftspotential? | Clin Neurophysiol | https://pubmed.ncbi.nlm.nih.gov/16876476/ | Review | PubMed abstract and indexed publisher excerpts; BP temporal and spatial components, distinction from ERD, and interpretation. |
| Kübler et al., 1998, Neurosci Lett | Kübler et al. (1998). Self-regulation of slow cortical potentials in completely paralyzed human patients. | Neurosci Lett | https://doi.org/10.1016/S0304-3940(98)00570-9 | Original research | PubMed and publisher abstract; two patients with near-complete paralysis, four months of continued training, and about 95% positive control. |
| Birbaumer et al., 1999, Nature | Birbaumer et al. (1999). A spelling device for the paralysed. | Nature 398:297–298 | https://doi.org/10.1038/18581 | Original research | Publisher abstract and PubMed bibliographic information; SCP spelling demonstration, full-text details not obtained. |
| Birbaumer et al., 2000, IEEE Trans Rehabil Eng | Birbaumer et al. (2000). The thought translation device (TTD) for completely paralyzed patients. | IEEE Trans Rehabil Eng | https://doi.org/10.1109/86.847812 | Systems study | PubMed abstract; operant learning and language-program selection. |
| Kübler & Birbaumer, 2008, Clin Neurophysiol | Kübler & Birbaumer (2008). Brain-computer interfaces and communication in paralysis: extinction of goal directed thinking in completely paralysed patients? | Clin Neurophysiol | https://pubmed.ncbi.nlm.nih.gov/18824406/ | Research data synthesis | Abstract and indexed PMC main-text excerpts; CLIS failures and participant stratification; mechanistic questions raised in the title are not accepted as settled conclusions. |
| Niazi et al., 2011, J Neural Eng | Niazi et al. (2011). Detection of movement intention from single-trial movement-related cortical potentials. | J Neural Eng 8:066009 | https://doi.org/10.1088/1741-2560/8/6/066009 | Original research | PubMed and publisher abstracts; self-paced movement and imagery detection; unverified performance figures were not supplied. |
| Dreier et al., 2017, J Cereb Blood Flow Metab | Dreier et al. (2017; online 2016). Recording, analysis, and interpretation of spreading depolarizations in neurointensive care: Review and recommendations of the COSBID research group. | J Cereb Blood Flow Metab | https://doi.org/10.1177/0271678X16654496 | Review and professional recommendations | Indexed excerpts from the publisher's main text; slow negative shifts and propagation in DC-ECoG; used for pathological boundaries. |
