---
publish: true
type: method
title: Intracortical Microstimulation (ICMS)
description: Delivering electrical stimulation through microelectrodes located in the cortical parenchyma to study electrical activation of cells and networks and artificial sensation, and to provide sensory information input in bidirectional brain-computer interfaces.
aliases:
- Intracortical microstimulation
- ICMS
- 皮层微电刺激
- 皮层内电微刺激
review_status: needs_review
agent: GPT-6.2
---

# Intracortical Microstimulation (ICMS)

> **In one sentence:** Intracortical microstimulation (ICMS) uses microelectrodes within the cortical parenchyma to alter the extracellular electric field around neural structures, recruiting local and distributed neuronal populations under appropriate conditions and evoking behaviorally meaningful artificial sensations (Histed et al., 2009, Neuron; Flesher et al., 2016, Sci Transl Med).

## Quick understanding

ICMS and intracortical extracellular electrical recording are similar in electrode location, but one actively delivers electrical signals while the other passively measures potentials. The "micro" in ICMS describes the electrode and associated stimulation scale; it does not mean only a single cell immediately adjacent to the electrode is activated. Current may first recruit axons, and through axonal propagation and synaptic networks affect other neurons.

In sensory brain-computer interfaces, ICMS can convert a device's contact or force information into artificial touch, giving the user feedback beyond vision. The key is not merely making the user feel the stimulation, but establishing a reliable correspondence between the spatial location, intensity, and quality of the sensation and the external information, and improving control in real behavioral tasks.

It is essential to distinguish: **actual electrode output → electrochemical interface and tissue electric field → direct neural recruitment → network response → subjective sensation → functional effect.** A good result at any one layer cannot replace validation at the others.

## Method goals and applicable conditions

This node centers on animal neural-mechanism research and human primary somatosensory cortex (S1) ICMS, while also covering sensory feedback in bidirectional motor BCIs. Clinical cortical surface stimulation, deep brain stimulation, transcranial electrical stimulation, and optogenetic stimulation are different technical approaches. Microelectrodes can also be used for experiments in other cortical areas, but this node does not generalize S1 sensory results to all brain regions.

| Research level | Input | Output and validation focus |
| --- | --- | --- |
| Stimulation interface | Microelectrodes, output device, actual waveform, return path | Electrical output and interface state |
| Biophysics | Electrode geometry, tissue conductivity, neural structures | Electric field and neural recruitment models, not direct ground truth |
| Neural response | Stimulation events, independent electrophysiological or optical observations | Evoked activity, latency, and spatial distribution |
| Psychophysics | Participant reports, stimulation conditions, and tasks | Detection, projected location, intensity, and discrimination |
| BCI | Sensors, motor decoding, sensory encoding and feedback | Functional task performance and usage burden |
| Long-term safety | Exposure, interface, follow-up, and adverse events | Safety and efficacy evidence with clearly defined observation scope |

Human ICMS involves invasive implantation and direct neural stimulation, requiring ethical, device, clinical professional review, and safety management. This article is a research knowledge node and does not provide human stimulation prescriptions, threshold-search procedures, stimulation waveform parameter combinations, or implantation or programming methods.

## Basic principles

### 1. Microelectrodes and extracellular potential

For an ideal point current source in an infinite, homogeneous, isotropic conductor, with the return sufficiently far away, the potential is approximately

$$
\phi(r)=\frac{I}{4\pi\sigma r}.
$$

$I$ is the source current (A), $\sigma$ is conductivity (S/m), $r$ is the distance from the source (m), and $\phi$ is in V. This expression only shows that ideal point-source potential decays with distance; it does not apply to the singularity near the electrode surface, nor can it describe a real finite contact surface, return electrode, tissue boundaries, and direction dependence. It is especially not a formula for inferring human neural activation radius from current.

For multiple electrodes and finite tissue, a more general quasistatic model solves, in a domain with no additional internal current sources,

$$
\nabla\cdot(\boldsymbol\sigma\nabla\phi)=0
$$

with the output electrode and return described by boundary conditions. $\mathbf E=-\nabla\phi$ is the electric field (V/m). This is a generic volume-conductor physical model; actual ICMS should be validated with independent electrode geometry, material, tissue, and neural models, and ideal models must not directly determine stimulation settings.

### 2. Neural recruitment and the distribution of activation

When extracellular stimulation acts on excitable membrane, local membrane polarization depends on the spatial variation of external potential across neural structures, membrane properties, and the temporal structure of the waveform. In a straight-axon approximation, the activation function is related to the second spatial derivative of the external potential along the axon:

$$
a(s)\propto\frac{\partial^2\phi_e(s)}{\partial s^2}.
$$

Here $a(s)$ denotes only the model concept of spatial drive; the proportionality coefficient, sign, and units must be defined by the specific cable model. It is not a directly measured membrane voltage, firing rate, or human safety metric.

Direct electrical activation must be distinguished from indirect network activation. Directly activated axons can propagate action potentials and affect distant somata or postsynaptic neurons; other neurons may be excited, inhibited, or unresponsive. Using optical observations of animal cortex, Histed et al. found that the cell populations directly activated by microstimulation can have a sparse, distributed spatial structure rather than a neat, expanding solid sphere around the electrode center (Histed et al., 2009, Neuron). This observation limits the interpretation of simple current–distance recruitment models and cannot establish a universal activation extent in human S1.

A 2026 neural-mechanism review further discusses ICMS neural activation, sensory representation, and unresolved mechanistic questions (Hughes et al., 2026, Nat Biomed Eng). Interpretation of artificial sensation should therefore rest on actual human perception and independent neural responses, not on electric field strength alone.

### 3. Electrochemical interface, actual output, and geometric charge

The electrode contact surface and its interface with tissue have frequency-dependent impedance and polarization characteristics. Command values and actually delivered waveforms can differ because of device output limits, interface changes, or channel failure. A verifiable record of actual output should be preserved.

General definition of phase charge:

$$
Q_\phi=\int_\phi i(t)\,dt,\qquad
D_\phi=\frac{|Q_\phi|}{A_{\rm geo}}.
$$

$Q_\phi$ is expressed in C, $A_{\rm geo}$ is the exposed geometric area, and $D_\phi$ is the mean geometric charge density. Microelectrode surface roughness, effective electrochemical area, and local current distribution are not equivalent to the geometric area. Equal mean geometric density does not imply equal electrode polarization or tissue response.

Safety includes at least electrode-material damage, irreversible interface reactions, tissue damage, and clinical adverse reactions. Cogan et al. explicitly note that microelectrodes do not follow the phase-charge and charge-density dependence described by the classical macroelectrode Shannon relation; repetition frequency, duty cycle, size, and other factors also affect damage (Cogan et al., 2016, J Neural Eng). Macroelectrode empirical lines cannot be converted into ICMS safety settings, nor can stimulation be judged safe merely because net charge is zero. This node retains only physical quantities and evidence boundaries, and provides no human dose estimation.

### 4. Roles of stimulating and recording electrodes

In a microelectrode array, the number of physical electrodes, parallel recording channels, stimulatable contact points, electrodes that can evoke sensation, and electrodes that can form independent discriminable sensations are different quantities.

| Metric | Actual meaning |
| --- | --- |
| Number of physical contact points | Contact points in the device geometry |
| Number of effective recording channels | Channels meeting neural-recording quality conditions |
| Number of stimulatable electrodes | Electrodes that can deliver stimulation under approved output and device conditions |
| Number of sensory-effective electrodes | Electrodes evaluable as effective under predefined sensory-detection conditions |
| Independent sensory degrees of freedom | Information dimensions proven by discrimination tasks to be separately expressible |

Being stimulatable does not guarantee evoking sensation; evoking sensation does not mean it is discriminable from the sensation of other electrodes. The effectiveness of a stimulating electrode cannot be directly substituted by the number of recorded spike units. Long-term studies must report these denominators and their changes.

### 5. Spatial organization of S1 artificial sensation

S1 contains multiple anatomical and functional subdivisions; hand and fingertip representations are not simply concentrated on a single two-dimensional plane. The projected field (PF) evoked by ICMS is where the participant reports feeling the stimulation on the body; it is not the range of neurons recruited by the electrode in the brain.

PF can vary with electrode, output conditions, and time. Repeated stimulation of the same electrode may produce a relatively stable location, but sensation quality and intensity still require psychophysical testing. PFs of multiple electrodes can overlap; even when locations differ, the sensation from multielectrode combinations may undergo fusion, masking, or change.

Human studies by Flesher et al. show that S1 ICMS can evoke sensations projecting to the hand and modulate sensory intensity through stimulation changes (Flesher et al., 2016, Sci Transl Med). This supports the feasibility of sensory encoding but does not mean the full receptor repertoire, temporal structure, and proprioceptive information of natural touch can be restored.

### 6. Sensory intensity, frequency, and temporal patterns

The relationship between stimulation parameters and sensation is generally not a fixed one-to-one correspondence. It can be expressed as a conditional probability:

$$
P(p\mid u,x)
$$

where $p$ is the sensory report, $u$ the stimulation condition, and $x$ individual, contact-point, history, and state variables. The encoder should be built on independent calibration and validation.

Hughes et al., in two participants with cervical spinal cord injury, studied the effects of amplitude, frequency, and stimulation train duration on perception, finding that amplitude and duration increased sensory intensity under their tested conditions, while frequency effects were electrode-specific and non-monotonic (Hughes et al., 2021, eLife). Stimulation frequency therefore cannot be mechanically interpreted as a linear scale of sensory intensity, nor can higher frequency be assumed to always convey clearer sensation.

Artificial sensation can also exhibit adaptation: perception changes over time under sustained or repeated conditions, with different reports despite the same external physical output. Flesher et al. specifically examined the relationship between pulse rate and cortical sensory adaptation in humans (Flesher et al., 2022, Brain Stimul). Adaptation, electrode hardware degradation, and long-term threshold drift are distinct phenomena; their timescales and mechanisms need separate study.

### 7. Multichannel and spatiotemporal sensory encoding

If the external sensory variable is $\mathbf s(t)$, the encoder output can be abstracted as

$$
\mathbf u(t)=E_\theta(\mathbf s_{\le t},\mathcal C).
$$

$\theta$ represents the individualized mapping obtained in approved experiments, and $\mathcal C$ denotes validated system and safety constraints. This expression only illustrates information flow and does not prescribe a specific output waveform.

Single-electrode detection, single-electrode intensity discrimination, multi-contact location discrimination, cross-electrode dynamic sensation, and complex object recognition each require independent tasks. Study design should state whether what is controlled is external contact location, force, edges, motion, or abstract feedback. The discriminability of multichannel stimulation cannot be obtained by simply adding single-channel detection rates.

### 8. Stimulation-related activity and recording artifacts

ICMS can produce genuine stimulation-locked S1 or other cortical responses, and can also introduce non-physiological electrical interference into recording channels. Simultaneous observations can be abstracted as

$$
y_i(t)=s_i(t;u)+a_i(t;u)+n_i(t),
$$

where $s_i$ is the neural signal containing the genuine evoked response, $a_i$ is the electrical artifact, and $n_i$ is other noise. If the front end saturates, the linear decomposition assumption itself may fail.

Human studies have observed that S1 ICMS evokes task-dependent, spatially patterned neural responses in M1 (see the study with PMID 37949923). This suggests that motor decoders may encounter genuine neural distribution changes after sensory feedback is switched on, not only electronic artifacts; this round verified only that study's abstract and does not attribute all its effects to direct current spread. Detailed simultaneous recording and causal signal processing are covered in "Stimulation–Recording Timing Coordination."

## Implementation flow and key parameters

The following is research evidence organization and an acceptance framework, not an operating protocol for performing human ICMS.

1. Define the specific goal—neural mechanism, sensory transmission, or functional control—and prespecify evaluation endpoints.
2. Save electrode model, individual anatomical location, geometry, material, and actually usable channels; specify stimulation, return, and recording configurations.
3. Under approved devices and clinical protocols, save actual output, status logs, participant sensations, and clinical monitoring information.
4. According to prespecified psychophysical tasks, record stimulation conditions, responses, no-sensation, unevaluable, and adverse reactions; test the mapping with independent data.
5. In a bidirectional BCI, separately verify motor decoding, sensors, sensory encoding, stimulation–recording coordination, and the complete functional chain.
6. Establish longitudinal follow-up, saving electrode function, sensory stability, stimulation exposure, dropouts, and adverse events; do not retain only electrodes that still evoke sensation.

| Parameter category | Data to save |
| --- | --- |
| Electrode | Model, material, exposed geometry, actual location, contact points and channel mapping |
| Output | Command and measured waveform, phase charge, output compliance state, return and device logs |
| Timing | Stimulation events and acquisition clocks, actual execution, valid recording intervals, and feedback timing |
| Sensation | PF, quality descriptions, detection, discrimination, naturalness, and comfort |
| Neural recording | Reference, effective bandwidth, artifacts, genuine evoked activity, and unrecoverable intervals |
| Encoding | External sensing units, calibration data, model version, output mapping, and constraint sources |
| Clinical | Prior sensation, injury condition, follow-up, abnormal reactions, and stop/dropout records |

Waveforms, intensities, durations, and their allowed combinations are determined by the specific approved protocol and cannot be replaced with values from other studies. Long-term electrode health cannot be assessed solely by single-frequency impedance or whether a single stimulation can be detected.

## Performance evaluation and quality control

### 1. Layered validation and signal fidelity

| Level | Main metrics | Insufficient to prove |
| --- | --- | --- |
| Electrical | Actual output, compliance, waveform error, impedance spectrum, and electrode health | Normal electrical output does not mean no neural tissue damage |
| Neural | Evoked activity, timing, distribution, and independent controls | A recorded response does not equal perception |
| Sensory detection | Hits, false alarms, psychometric curves | Having a sensation does not mean multiple locations or intensities can be distinguished |
| Sensory expression | PF, intensity, quality, adaptation, combination discrimination | Naturalness does not equal real control benefit |
| BCI | Independent task success, time, errors, false triggers, and latency | A single-case experiment does not represent population efficacy |
| Long-term safety | Exposure, events, severity, timing, and fraction of effective electrodes | No serious events does not mean no adverse events |

For stimulation-locked recordings, sample validity must be determined first, then the preservation of genuine neural activity evaluated; a small residual artifact amplitude cannot be used to infer that post-stimulation neural responses are completely genuine or intact.

### 2. Sensory psychophysics

For prespecified approved detection tasks, report chance level, no-stimulation conditions, and response bias; a threshold is a stimulation condition defined by a specified probability criterion, not an axonal excitation threshold. For two-class discrimination tasks, the confusion matrix and balanced accuracy can be reported:

$$
BA=\frac12\left(\frac{TP}{TP+FN}+\frac{TN}{TN+FP}\right).
$$

Classes and independent-trial divisions must be specified. Repeated reports by the same participant in multielectrode testing do not equal independent clinical samples. For PF maps, retain the actual body map, region area, repeated measurements, across-session overlap, and indeterminate portions; do not report only the clearest sensation examples.

### 3. Longitudinal data, censoring, and denominators

For each time period, the fraction of effective electrodes under a prespecified criterion can be defined as

$$
p_{\rm func}(t)=\frac{N_{\rm functional}(t)}{N_{\rm denominator}(t)}.
$$

The denominator should be specified as initially implanted electrodes, still-connected electrodes, electrodes tested in that period, or another predefined set; if an electrode was not measured or a threshold could not be confirmed because of a safety ceiling, its missing/censored status should be retained. Fitting long-term trends only to electrodes with complete threshold records may underestimate failure.

A 2026 formal study reported that perception thresholds rose slowly over time while some electrodes long remained able to evoke sensation (Greenspon et al., 2026, Sci Transl Med). Perceptual capacity, hardware state, and adverse events should all be retained; no single item's long-term performance should replace the full clinical safety result.

### 4. Functional effects and controls

Functional tasks should match the motor decoder, visual conditions, targets, control device, training, and success/failure definitions as much as possible, changing only the approved sensory-feedback condition. Even if a feedback group completes successful trials faster, failed trials and accuracy, user burden, and other metrics must be examined.

For skewed distributions such as completion time, raw medians and quartiles are often more informative than reporting only the mean; within-participant trial statistics and patient-level statistics must be separated. For the temporal performance of sensory encoding, record actual contact, feedback trigger, stimulation execution, and user response, not only algorithm runtime.

## Relationship to brain-computer interfaces

ICMS is a candidate method for feeding information into the brain in a bidirectional neural interface. A typical chain is: motor cortex signals drive a robotic arm or other effector, external sensors detect contact state, an encoder drives S1 stimulation, and the user adjusts movement based on artificial sensation. This process can form a user-involved sensory–motor closed loop and does not require the post-stimulation neural response to serve as a feedback variable for an automatic controller.

Different tasks require different sensory information: contact detection may need only reliable event information; multi-site manipulation requires discriminable locations; fine force control requires dynamic intensity information; texture or motion perception may also depend on temporal structure. The required sensory dimensions should be determined by the actual task, not by presetting functional degrees of freedom from the electrode count.

Compared with cortical surface stimulation, ICMS is located closer to intracortical neural structures, but the two differ in sensory specificity, stimulation current, electrode area, long-term risk, and coverage. ICMS cannot be judged safer merely because it uses smaller currents, nor is a smaller electrode assumed to necessarily produce more natural sensation.

## Representative studies and reproduction information

### 1. Animal mechanism: sparse distributed activation

(Histed et al., 2009, Neuron): Animal cortical imaging was used to study neuronal activity evoked by electrical microstimulation, showing that directly activated cells can be sparsely distributed over a relatively wide range. This supports the importance of axonal and network mechanisms. The PubMed abstract and searchable public text excerpts were verified <https://pmc.ncbi.nlm.nih.gov/articles/PMC2874753/>; cell distances, each electrode condition, and optical detection thresholds were not recomputed; no fixed human activation radius is reported.

### 2. Human S1 artificial touch

(Flesher et al., 2016, Sci Transl Med): Human S1 microelectrode stimulation can produce body-located artificial touch, providing early evidence for a sensory neuroprosthesis. The formal paper abstract and DOI were verified; complete stimulation maps, per-electrode thresholds, and all reported qualities were not checked table by table, and the paper is not used as a universal human parameter prescription.

### 3. Frequency effects and adaptation

(Hughes et al., 2021, eLife): Two participants with cervical spinal cord injury. The paper reports that the effect of frequency on subjective intensity depended on the electrode, with more than half of the tested electrodes showing the strongest sensation at lower frequency conditions; not all frequency changes produced monotonic increases. The formal paper provides source data and figures: <https://elifesciences.org/articles/65128/figures>. The model was not rerun and per-electrode statistics were not recomputed.

(Flesher et al., 2022, Brain Stimul) further studied stimulation rate and sensory adaptation. The PubMed abstract and DOI were verified; complete experimental groupings, scales, and effect sizes for each condition were not checked; no default time constants or recommended stimulation frequencies are filled in.

### 4. Tactile feedback improving robotic upper-limb control

(Flesher et al., 2021, Science): One participant with tetraplegia controlled a robotic upper limb using motor cortex recordings and received tactile feedback through S1 ICMS. Among successful trials of a clinical upper-limb assessment, median completion time fell from 20.9 s without tactile feedback to 10.2 s with feedback, a reduction of about 51.2%.

This is a within-participant result for a specific task in one person, not the average efficacy for all patients, nor a hand-sensory detection rate or a proportion of restored voluntary upper-limb movement. The formal abstract, public manuscript, and searchable original-text results were verified; all failed trials and detailed assessment tables were not independently recomputed. Public manuscript: <https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/>.

### 5. Long-term safety and sensory efficacy: formal publication in 2026

(Greenspon et al., 2026, Sci Transl Med) was published 2026-07-15, 18(858):eaec3728. Five participants with spinal cord injury each received two S1 microelectrode arrays, with follow-up spanning roughly 2–10 years of implantation. The formal-version abstract and searchable public text were used rather than the differing numbers of the 2025 preprint.

| Study metric | 2026 formal report |
| --- | --- |
| Participants | 5 |
| Cumulative implant duration | Cumulative implant duration on the order of 27 person-years (original abstract: combined implant duration 27 years) |
| Total ICMS pulses | More than 168 million |
| Serious adverse events | Authors report no serious adverse events; this does not mean no adverse events of any kind |
| ICMS-related adverse events | 53, all sensations persisting after the stimulation train ended; 3–25 per person |
| Longitudinal threshold change | About +3.5 μA/year (observed value of the study, not a tuning recommendation) |
| Sensory-effective electrodes | 64% ± 13%, a decline of about 21% relative to the number of functional electrodes (abstract wording) |
| Longest-duration case | One participant still had 60% of electrodes reliably evoking touch after 10 years of implantation |

27 years is a cumulative duration across participants, not one person implanted for 27 years; the total pulse count is cumulative exposure, not an independent human sample. Complete statistical denominators, dispersion conventions, and censoring handling for threshold change and effective-electrode fraction still need checking against the full-text figures and tables. The formal version's cumulative duration and effective fraction differ from the preprint's 24 years and 62% ± 15% conventions and cannot be spliced together. The reported persistent-sensation adverse events indicate that "no serious events" is strictly different from "no adverse events of any kind."

The formal DOI, PubMed abstract, and searchable PMC text excerpts were verified; direct webpage access was partly restricted. The authors' public reproduction repository is <https://github.com/CorticalBionics/ICMS_Safety>; the commit version was not locked, data not downloaded, and code not executed. This small early feasibility study provides important support for chronic ICMS but cannot establish rare risks, population safety ceilings, or long-term effects across all brain regions.

### 6. Contemporary mechanism review

(Hughes et al., 2026, Nat Biomed Eng) reviews ICMS activation mechanisms and their uncertainties in sensory restoration. The publisher webpage and title were verified; the DOI contains a 2025 registration string, which is not used in place of the formal publication year. It is an interpretive framework, not an independent clinical efficacy study.

## Applicability limits and failure conditions

- Microelectrode distance, material, and tissue electric field cannot alone determine actual neural recruitment; direct and network responses may be mixed.
- PF is a subjective location of sensation and cannot be treated as cortical activation volume; sensations from different electrodes and combinations may fuse or mask.
- Stimulation frequency, amplitude, and sensory intensity are not a population-wide one-to-one mapping; adaptation, state, and long-term drift need evaluation.
- Charge balance, low current, or good electrode health does not automatically prove neural tissue safety; macroelectrode empirical damage models cannot be directly transferred.
- Saturation caused by stimulation and genuine evoked responses may affect motor decoding and must be verified separately.
- Single-case or five-person long-term feasibility studies cannot derive safety for all participants, overall clinical efficacy, or regulatory approval.

To be supplemented: full data and code reproduction of the 2026 formal study, threshold censoring and detailed long-term adverse-event tables; condition-by-condition primary validation of multielectrode complex sensory encoding; matched chronic experimental evidence for microelectrode electrochemistry and tissue damage; independent long-term studies in different locations and patient groups. This node uses no safety values that have not been device- and clinically validated.

## Related nodes

Intracortical extracellular electrical recording; cortical surface electrical stimulation; stimulation parameter encoding and sensory calibration; stimulation–recording timing coordination; closed-loop online tuning; electromagnetic compatibility and electrical safety testing. Archive paths and double-link targets have not been verified; plain text is used for now.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| (Histed et al., 2009, Neuron) | Histed MH, Bonin V, Reid RC. Direct activation of sparse, distributed populations of cortical neurons by electrical microstimulation | 63:508–522 | <https://doi.org/10.1016/j.neuron.2009.07.016> | Animal-mechanism primary study | Formal abstract and public text excerpts; not a human activation radius |
| (Flesher et al., 2016, Sci Transl Med) | Flesher SN et al. Intracortical microstimulation of human somatosensory cortex | 2016-10-19 | <https://doi.org/10.1126/scitranslmed.aaf8083> | Human primary study | Formal abstract; feasibility of sensory restoration |
| (Cogan et al., 2016, J Neural Eng) | Cogan SF et al. Tissue damage thresholds during therapeutic electrical stimulation | 13:021001 | <https://pubmed.ncbi.nlm.nih.gov/26792176/> | Safety review | Abstract and public text excerpts; macro/microelectrode damage relations differ |
| (Hughes et al., 2021, eLife) | Hughes CL et al. Perception of microstimulation frequency in human somatosensory cortex | 10:e65128 | <https://doi.org/10.7554/eLife.65128> | Human primary study | Formal paper webpage, figures, and data entry; two participants, non-monotonic frequency effect |
| (Flesher et al., 2022, Brain Stimul) | Flesher SN et al. Effects of stimulus pulse rate on somatosensory adaptation in the human cortex | 2022 | <https://doi.org/10.1016/j.brs.2022.05.021> | Human primary study | Formal abstract; sensory adaptation, not all effect sizes checked |
| (PMID 37949923) | [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Microstimulation\|Microstimulation]] of human somatosensory cortex evokes task-dependent, spatially patterned responses in motor cortex | 2023 online record | <https://pubmed.ncbi.nlm.nih.gov/37949923/> | Human primary study | Abstract; three people, S1 stimulation and M1 responses; authors and volume/issue to be checked |
| (Flesher et al., 2021, Science) | Flesher SN et al. A brain-computer interface that evokes tactile sensations improves robotic arm control | 2021 | <https://doi.org/10.1126/science.abd0380> | Human bidirectional BCI primary study | Abstract and public manuscript results; successful-trial time |
| (Greenspon et al., 2026, Sci Transl Med) | Greenspon CM et al. Long-term safety and efficacy of intracortical microstimulation in humans | 18(858):eaec3728, 2026-07-15 | <https://doi.org/10.1126/scitranslmed.aec3728> | Human long-term early feasibility study | Formal abstract and PMC <https://pmc.ncbi.nlm.nih.gov/articles/PMC13633572/> excerpts; 27 years, effective electrodes and events; distinct from preprint |
| (Hughes et al., 2026, Nat Biomed Eng) | Hughes C et al. Neural mechanisms underlying intracortical microstimulation for sensory restoration | 2026 | <https://doi.org/10.1038/s41551-025-01583-6> | Mechanism review | Publisher webpage and abstract; mechanism and interpretive boundaries |
