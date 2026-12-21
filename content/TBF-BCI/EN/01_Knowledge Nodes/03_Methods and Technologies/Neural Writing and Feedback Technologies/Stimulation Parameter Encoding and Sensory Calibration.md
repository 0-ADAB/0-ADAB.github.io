---
publish: true
aliases:
  - Stimulation parameter encoding
  - Sensory calibration
  - Sensory feedback encoding
  - Psychophysical calibration
  - 感觉反馈刺激编码
title: Stimulation Parameter Encoding and Sensory Calibration
description: Mapping external sensory or feedback variables into constrained neural electrical stimulation parameters, and calibrating the location, intensity, quality, discriminability, and stability of evoked sensations through psychophysical measurement and functional tasks.
created: 2026-12-19T06:26:15.085Z
---

# Stimulation Parameter Encoding and Sensory Calibration

> **In one sentence:** Stimulation parameter encoding and sensory calibration use the spatial and temporal parameters of neural stimulation to express external sensory information, and establish a mapping between stimulation and evoked sensation through individualized psychophysical validation, providing interpretable and discriminable sensory feedback for bidirectional BCI (Graczyk et al., 2016, Sci Transl Med; Flesher et al., 2016, Sci Transl Med; Hughes et al., 2021, eLife).

## Quick understanding

Motor decoding converts neural activity into control of an external device; sensory encoding converts a device's sensor information into stimulation the nervous system can receive. For example, the contact location and pressure of a robotic hand can be associated with different stimulation locations and intensities, respectively. But electrical stimulation does not naturally produce normal touch: the same physical output can evoke completely different sensations at different electrodes, in different participants, and across different sessions.

Sensory calibration addresses "what sensation stimulation can evoke, whether that sensation is reliable, and whether different information can be distinguished." It is distinct from the electrical output calibration of a stimulation device, and distinct from the decoder training of a motor BCI. Physical stimulation parameters, neural recruitment, subjective sensation, and actual functional benefit must be validated in layers.

## Method goals and applicable conditions

This node focuses primarily on encoding artificial somatosensation produced by electrical stimulation, covering the common methods and distinct evidence boundaries of peripheral nerve stimulation and intracortical microstimulation (ICMS) in primary somatosensory cortex (S1). Visual and auditory neuroprostheses have other sensory organization and encoding constraints, and this node does not directly generalize tactile evidence to them. Biomarker feedback in therapeutic DBS and movement-related spinal cord stimulation are not synonymous methods of subjective sensory calibration.

| Level | Input | Output and validation target |
| --- | --- | --- |
| External sensing | Robotic hand contact, force, position, slip, and other measurements | Physical sensory proxy variables; requires sensor calibration |
| Stimulation encoding | External variables, channel mapping, and the allowed output set | Stimulation commands constrained by device and safety limits |
| Stimulation delivery | Approved neural stimulation device | Actually delivered current/voltage waveform |
| Neural response | Nerve fibers, local and network activity | Neural recruitment and conduction, not directly equal to sensation |
| Psychophysics | Stimulation conditions and participant reports | Detection, sensation location, intensity, quality, discrimination |
| Functional task | Sensory feedback, motor decoding, and behavior | Object manipulation, discrimination ability, or task completion performance |

Stimulation methods must comply with the corresponding device, tissue, clinical research protocol, and professional safety review. The following is knowledge organization and an analysis framework; it does not provide a protocol for self-administered human electrical stimulation, individual threshold search, stimulation electrode implantation, or programming.

## Basic principles

### 1. From physical stimulation to sensation: three mappings

Let $s(t)$ denote an external sensory variable (such as calibrated contact force), $u(t)$ the stimulation command, $n(t)$ the neural response, and $p$ the sensory report; we can write:

$$
u(t)=E_\theta(s_{\le t}),\quad
n(t)=G(u_{\le t},x),\quad
p\sim P(p\mid n_{\le t},x).
$$

$E_\theta$ is the encoder, $G$ denotes the nervous system response, and $x$ includes electrode state, tissue, attention, prior stimulation, fatigue, and other conditions. The sensory report is an observation with trial-to-trial variability, not a physical quantity uniquely determined by stimulation amplitude.

Writing sensory calibration as the probabilistic conditional model $P(p\mid u,x)$ helps distinguish deterministic commands from uncertain sensory output. This expression is a formal organization of sensory encoding research, not a validated predictive model of any particular device.

### 2. Stimulation parameters and their different physical quantities

| Parameter | Physical meaning | Relationship to sensation and its boundary |
| --- | --- | --- |
| Contact point and channel | Spatial distribution of the electric field relative to neural structures | May change the location, extent, and quality of evoked sensation |
| Amplitude | Magnitude of current (A) or voltage (V) | Affects neural recruitment; not a subjective intensity scale unified across electrodes |
| Phase width | Duration of a single pulse phase (s) | Affects charge and excitability; cannot be compared apart from the waveform |
| Pulse frequency | Number of pulses per unit time (Hz) | Affects the temporal structure of neural activity; sensory intensity need not increase monotonically |
| Train duration | Time the train is maintained (s) | Affects sensation duration, accumulation, adaptation, and temporal discrimination |
| Timing/pattern | Pulse interval, contact order, and envelope | May express contact change, texture, or movement direction |
| Multichannel combination | Joint action of multiple electric fields and neural recruitment | Sensations are not guaranteed to add linearly; must be validated separately |

For any current phase, the phase charge can be defined as

$$
Q_\phi=\int_{\phi}i(t)\,dt.
$$

Its unit is C; for a rectangular constant-current phase it is the product of current and phase width. If normalized by the exposed geometric area $A_{\rm geo}$, the mean geometric charge density is $D_\phi=|Q_\phi|/A_{\rm geo}$, with units that may be C/cm². The geometric average does not represent the current density at every point of the real interface, and the effective electrochemical area of a material also differs from its geometric area.

Under ideal charge balance, the net charge of a biphasic waveform is $\sum_\phi Q_\phi=0$; this does not mean the charge of each phase is zero, nor does it alone guarantee that the electrode undergoes no irreversible reactions or that neural tissue is undamaged. Cogan's review discusses the applicability boundaries of electrode materials, polarization, charge injection, and damage models (Cogan, 2008, Annu Rev Biomed Eng; Cogan et al., 2016, J Neural Eng). Historical macroelectrode safety lines must not be applied directly to all microelectrodes, pulse waveforms, and target tissues.

### 3. Neural recruitment and sensation location

Electrical stimulation of peripheral nerves may produce referred sensation in a missing limb or an area of sensory loss by recruiting the corresponding sensory afferent fibers. S1 ICMS recruits local and connected neural structures via the electric field and may evoke sensation in the corresponding body region. Neither is equivalent to a simple spherical activation zone made of cells surrounding the stimulation contact.

Animal cortical microstimulation experiments by Histed et al. found that directly activated neurons can be sparsely distributed over a large range; axonal and network connections mean that geometric distance cannot adequately predict actual recruitment (Histed et al., 2009, Neuron). That result is mechanistic evidence from animal microstimulation and does not directly give the sensory extent in human S1.

The projected field (PF) is the subjective location and extent where the participant feels the stimulation comes from on the body, not the actual activation volume of the electrode in cortex. Multiple electrodes can produce overlapping PFs; a single electrode can also produce a sensation with a distributed or complex quality. Human S1 microstimulation experiments by Flesher et al. showed that tactile sensations projecting to specific hand locations can be produced, and that amplitude can modulate sensory intensity under research conditions (Flesher et al., 2016, Sci Transl Med).

### 4. Intensity encoding and non-monotonic relationships

In peripheral nerve research, pulse phase width affects fiber recruitment and frequency affects their temporal activity; together they can change sensory intensity. Graczyk et al. proposed activation charge rate (ACR) to describe the combination of effective charge above sensory threshold and frequency, and studied its relationship with sensory intensity in two amputee participants (Graczyk et al., 2016, Sci Transl Med). ACR is an empirical model of a specific study, not a general neural dose or a standard directly usable for cortical stimulation.

Hughes et al., in two participants with cervical spinal cord injury, found that increasing amplitude and train duration both raised subjective intensity at the tested electrodes, but the effect of frequency depended on the electrode; at some electrodes a higher frequency instead weakened the sensation. This directly refutes the general mapping assumption that "higher frequency always means stronger sensation" (Hughes et al., 2021, eLife, Fig. 1). The encoder should therefore rely on a validated individualized mapping rather than linearly converting contact force into arbitrary stimulation parameters.

### 5. Static encoding and dynamic encoding

| Encoding approach | Information representation | Validation requirement |
| --- | --- | --- |
| Spatial mapping | Contact location corresponds to projected sensation location | Distinguish adjacent sensation locations and multichannel confusion |
| Intensity mapping | Force or pressure correlates with subjective intensity | Estimate detection, discrimination, non-monotonicity, and saturation |
| Event encoding | Events such as contact onset, release, or slip | Temporal discrimination, false alarms, latency, and perceptual continuity |
| Dynamic/biomimetic encoding | Temporal envelopes and spatial combinations that change with sensory input | Compare naturalness, identification, and real function against a matched non-biomimetic control |
| Multisensory synergy | Touch with vision, proprioception, or other feedback | Control the information available in each modality to avoid misattributing mixed results |

Biomimetic stimulation is not naturally more natural than static encoding. Sensory feedback tasks can exploit non-natural but stable mappings through user learning; naturalness, information content, and functional benefit are three different endpoints. The studies by Graczyk, Hughes, and Flesher and colleagues support evaluating according to sensation quality and real function rather than defining sensory quality by the stimulation parameters themselves.

### 6. Statistical expression of psychophysical calibration

**Detection threshold.** Sensory detection is a probabilistic process. Representing the change in stimulation by a scalar index $z$ of the stimulation condition (not necessarily current amplitude), the general form of the psychometric function is:

$$
P_{\rm correct}(z)=
\gamma+(1-\gamma-\lambda)F\left(\frac{z-\mu}{\sigma}\right).
$$

$F$ is the cumulative distribution function, $\gamma$ is the chance level, $\lambda$ is the lapse rate, and $\mu$ and $\sigma$ denote location and slope scale, respectively. For two-interval forced choice (2IFC) with balanced conditions the chance level is 0.5; if yes/no reports are used, false alarms and hits must be combined and the same chance level cannot be used directly.

A threshold is a location defined by a prespecified criterion of correct rate or probability, not an absolute physiological excitation threshold. Fitting must report the model, criterion, confidence interval, number of trials, and range; when no detection occurs within the tested range, the maximum tested condition cannot be substituted for the true threshold.

**Intensity discrimination.** With a fixed comparison standard, the participant's judgment of relative intensity is evaluated in randomly ordered stimulus pairs; a comparison psychometric function can be fitted to estimate the just noticeable difference (JND) and the point of subjective equality (PSE). If JND is defined as half the difference between the 25% and 75% quantiles of the fitted curve, it should be stated that the curve's response is the probability of "comparison stimulus is stronger," not 2IFC accuracy.

**Subjective intensity matching.** Magnitude estimation can evaluate how sensory intensity relates to conditions; cross-modal/natural-sensation matching can test the relative scale of artificial versus natural sensation. Subjective ratings do not automatically have equal-interval, cross-participant-comparable properties, and normalization rules can change the result. Graczyk et al. combined three classes of task: intensity discrimination, magnitude estimation, and matching to natural skin stimulation (Graczyk et al., 2016, Sci Transl Med).

## Implementation flow and key parameters

The following is a data design, calibration, and acceptance framework for ethically and professionally approved research, not a human stimulation operating procedure. The human stimulation range, escalation/stop rules, and device settings are controlled by the research or clinical protocol; this article provides no numerical recipe.

1. Define the sensory information to be conveyed and the task goals, and calibrate the external sensors.
2. Specify the stimulation channels and electrode locations, and save the device's actual output and effective safety constraints.
3. Record sensation location, intensity, quality, comfort, and unacceptable reactions according to the approved experiment; retain conditions that could not be evoked or could not be distinguished.
4. Obtain independent trial data for the prespecified psychophysical tasks, and estimate detection, discrimination, and mapping uncertainty.
5. Evaluate the encoder with independent validation data; for multichannel or dynamic mappings separately confirm combination effects.
6. Evaluate real closed-loop feedback in functional tasks, recording visual conditions, controls, user learning, and long-term stability.

| Parameter category | Information to save |
| --- | --- |
| Sensory target | Limb, sensory type, residual sensory state, task definition |
| Stimulation | Device, actual electrodes, waveform parameters and units, source of constraints, timestamp of stimulation state |
| Sensing | Measurement site, physical units, calibration range, dynamic response |
| Psychophysics | Task, stimulation condition identifiers, randomization, blinding, ratings, valid trials |
| Mapping | Channels and PF, encoder version, normalization, fitting data, discrimination and uncertainty |
| Feedback | Stimulation trigger, actual output, behavior synchronization, end-to-end latency |
| Safety | Prespecified stop rules, monitoring and adverse events, device state and failure records |

When current or voltage parameters are involved, note constant-current versus constant-voltage output, whether delivered and commanded values agree, and the device's compliance range. Recording software should not save only a dimensionless "stimulation intensity" number.

## Performance evaluation and quality control

### 1. From electrical quality to sensory quality

| Level | Evaluation metric | Conclusion it cannot replace |
| --- | --- | --- |
| Device | Output consistency, waveform, channel crosstalk, interface state, failure | Accurate physical output does not guarantee accurate sensation |
| Detection | Psychometric curve, false alarms, misses, threshold and interval | Having a sensation does not mean multiple levels can be distinguished |
| Spatial | PF location and area, overlap, location-discrimination confusion matrix | PF location is not the precise neural-source coordinate |
| Intensity | JND, PSE, dynamic range, repeatability | More settable parameters do not mean more distinguishable levels |
| Quality | Naturalness, descriptions such as pressure/vibration, comfort | Subjective naturalness does not guarantee control benefit |
| Function | Object recognition, manipulation speed, success rate, failures and user burden | A single experiment does not equal long-term clinical efficacy |

The correct rate in discrimination trials should be interpreted with respect to chance level and the number of categories; participant learning, presentation order, adaptation, and expectation must be considered. For repeated trials across multiple electrodes, electrodes and trials are not independent participants. Statistical analysis should preserve the nested relationship of participant, electrode, session, and stimulation condition to avoid pseudoreplication.

### 2. Timing and confounds

Sensory feedback may affect both motor cortex recordings and behavioral performance, so it must be checked whether stimulation artifacts enter the motor decoder. A mismatch between stimulation triggering and actual output affects psychophysical results; especially in dynamic sensory tasks, delay and jitter can make contact feedback inconsistent with actual touch.

For functional comparisons, the motor decoder, visual conditions, task difficulty, practice, and assisted manipulation must be matched, and the sensory-feedback on/off comparison periods made explicit. If the motor algorithm and sensory encoding are changed at the same time, the overall improvement cannot be attributed to stimulation sensation.

### 3. Long-term stability

Longitudinally record changes in PF, detection conditions, usable electrodes, subjective intensity, quality, and comfort, and preserve thresholds that could not be measured because of safety limits. Statistics limited to electrodes still detectable produce survivorship bias. Compare performance with a fixed mapping and after recalibration; an improvement from recalibration cannot be interpreted as the neural interface being completely unchanged.

## Relationship to brain-computer interfaces

A bidirectional BCI can form the following perception–action loop: decoding of motor intent → movement of an external limb → contact sensor → sensory encoder → neural stimulation → participant sensation and motor correction. The sensory feedback here is additional information available to the user, not necessarily an automatic closed loop in which the neural activity after stimulation is measured again by the controller.

For robotic arm control with visual feedback, added touch can especially help determine whether an object is contacted and whether the grasp is stable; but the actual improvement must be verified with control conditions. The single-participant bidirectional BCI study by Flesher et al. in 2021 provides primary evidence for this. Fine hand-function improvement cannot be inferred directly from sensory detection results.

The difference between encoding neural sensory feedback and therapeutic aDBS is that the former aims to convey perceivable information, while the latter usually aims at symptom control and the patient need not feel the stimulation. Sensory calibration cannot replace electrical or clinical safety validation of stimulation.

## Representative studies and reproduction information

### 1. Artificial tactile intensity in peripheral nerve

(Graczyk et al., 2016, Sci Transl Med): Two amputee participants with chronically implanted peripheral nerve electrodes; the effects of pulse phase width and frequency on artificial touch were studied through intensity discrimination, magnitude estimation, and sensation matching. The authors reported that both parameter classes had a systematic joint effect on sensory intensity, and proposed the empirical ACR descriptor. The formal abstract and searchable public text were verified; electrode-by-electrode fitting coefficients, complete thresholds, and statistical tables were not checked item by item, and the empirical model is not applied to other stimulation targets. Public manuscript: <https://pmc.ncbi.nlm.nih.gov/articles/PMC5713478/>.

### 2. Human S1 intracortical microstimulation

(Flesher et al., 2016, Sci Transl Med): Human S1 microstimulation evoked tactile sensations projecting to different hand locations and demonstrated the possibility of modulating subjective sensory intensity with amplitude. The formal PubMed abstract was verified; full-text access was restricted; individual electrode maps, thresholds, proportions of sensation descriptions, and long-term drift data were not checked item by item.

### 3. Non-monotonic frequency–intensity relationship

(Hughes et al., 2021, eLife): Two participants with cervical spinal cord injury; ICMS amplitude, frequency, and train duration were examined separately. The abstract and Fig. 1 results show that at more than half of the tested electrodes the strongest sensation was produced at lower frequencies (20–100 Hz), with intensity falling at higher frequencies. This frequency band is an observation condition described in the paper, not a recommended stimulation setting. The positive relationships of amplitude and train duration also apply only to the tested conditions.

The authors provide source data and a code entry for Fig. 1/2 at <https://github.com/chughes003r/FrequencyPaper>; the formal article lists an archived version. The paper webpage, figure captions, and data/code entry were verified; the code was not run and per-electrode statistics were not recomputed.

### 4. Tactile feedback assisting robotic arm control

(Flesher et al., 2021, Science): A bidirectional BCI in one participant with tetraplegia; robotic arm sensor information produced artificial touch through S1 ICMS and formed a sensory–motor loop with motor neural decoding. The authors reported that the median time to complete successful trials in a clinical upper-limb function task fell from 20.9 s without tactile feedback to 10.2 s with feedback. This roughly halved time is a result for a specific functional task, not an average rehabilitation effect for independent patients, and does not mean that the success rate of all trials doubled.

The formal abstract and searchable manuscript results were verified. Not all tasks, failed trials, visual feedback, and per-channel parameters in the original text were fully checked; public manuscript: <https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/>. There may be participant overlap with the earlier human ICMS study, so the numbers of participants in the papers are not added together as an independent sample.

## Applicability limits and failure conditions

- Sensory mappings may differ greatly between individuals and electrodes; physical stimulation parameters do not uniquely determine sensation quality.
- Multichannel stimulation may produce fusion, masking, or new sensations; combination effects cannot be inferred directly from single-channel maps.
- Psychophysical thresholds are affected by attention, fatigue, trial order, adaptation, and reporting method; non-detection cannot be treated as absence of any neural activity.
- Charge balance, normal device output, and short-term absence of discomfort do not constitute long-term safety guarantees.
- Naturalness, level of identification, and functional benefit must be tested separately; animal recruitment mechanisms and human case reports cannot prove general clinical efficacy.
- Cortical and peripheral nerve stimulation have different safety and sensory-encoding conditions; stimulation values must not be transferred between them.

To be supplemented: independent psychophysical validation of combined multielectrode stimulation; the latest primary full texts of biomimetic encoding with matched controls; formal publication and censored statistics of long-term human ICMS threshold and safety studies; independent validation of cross-modal sensory encoding. Original data were not recomputed, and this article provides no unified safety ceiling or stimulation settings directly usable in humans.

## Related nodes

Extracellular cortical recording; electrocorticography (ECoG); stimulation–recording timing coordination; closed-loop deep brain stimulation (aDBS); brain-triggered spinal cord stimulation. Actual knowledge-base archive paths have not been verified; plain text is used for now.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| (Graczyk et al., 2016, Sci Transl Med) | Graczyk EL et al. The neural basis of perceived intensity in natural and artificial touch | 8:362ra142 | <https://doi.org/10.1126/scitranslmed.aaf5187> | Human psychophysical primary study | Abstract and public text excerpts; two people, intensity discrimination and ACR |
| (Flesher et al., 2016, Sci Transl Med) | Flesher SN et al. Intracortical microstimulation of human somatosensory cortex | 2016 | <https://doi.org/10.1126/scitranslmed.aaf8083> | Human primary study | PubMed abstract; hand projected sensation and amplitude modulation, full text restricted |
| (Hughes et al., 2021, eLife) | Hughes CL et al. Perception of microstimulation frequency in human somatosensory cortex | 10:e65128 | <https://doi.org/10.7554/eLife.65128> | Human psychophysical primary study | Abstract, Fig. 1/2 captions and data entry; two people and non-monotonic frequency relationship |
| (Cogan, 2008, Annu Rev Biomed Eng) | Cogan SF. Neural stimulation and recording electrodes | 10:275–309 | <https://doi.org/10.1146/annurev.bioeng.10.061807.160518> | Engineering review | Abstract and publisher information; interface and reversible charge injection |
| (Cogan et al., 2016, J Neural Eng) | Cogan SF et al. Tissue damage thresholds during therapeutic electrical stimulation | 13:021001 | <https://doi.org/10.1088/1741-2560/13/2/021001> | Safety review | Abstract and public text excerpts; macro/microelectrode damage model boundaries |
| (Histed et al., 2009, Neuron) | Histed MH, Bonin V, Reid RC. Direct activation of sparse, distributed populations of cortical neurons by electrical microstimulation | 63:508–522 | <https://doi.org/10.1016/j.neuron.2009.07.016> | Animal primary study | Abstract and text excerpts; sparse distributed recruitment, not a human sensory map |
| (Flesher et al., 2021, Science) | Flesher SN et al. A brain-computer interface that evokes tactile sensations improves robotic arm control | 2021 | <https://doi.org/10.1126/science.abd0380> | Human bidirectional BCI primary study | Abstract and public manuscript results; successful-trial median time 20.9/10.2 s |
