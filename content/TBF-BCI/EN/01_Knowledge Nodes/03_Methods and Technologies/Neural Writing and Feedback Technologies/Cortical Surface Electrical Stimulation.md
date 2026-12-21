---
publish: true
aliases:
  - Cortical surface electrical stimulation
  - Direct cortical stimulation
  - DCS
  - ECoG stimulation
  - 皮层表面直接电刺激
title: Cortical Surface Electrical Stimulation
description: Applying constrained electrical stimulation through electrodes on or near the brain cortical surface to alter local and distributed neural network activity, for functional mapping, artificial sensory feedback, and bidirectional brain-computer interface research.
created: 2026-12-19T06:26:15.090Z
---

# Cortical Surface Electrical Stimulation

> **In one sentence:** Cortical surface electrical stimulation uses electrodes close to the cortical surface to deliver stimulation to tissue in order to observe or modulate neural function; its actual effect depends on the electric field, tissue geometry, and neural networks, and the stimulated contact point cannot be treated as the only location of the activated function (Borchers et al., 2012, Nat Rev Neurosci; ACNS, 2025, J Clin Neurophysiol).

## Quick understanding

Cortical surface electrical stimulation and ECoG recording use similar electrode locations, but the information direction is opposite. ECoG records extracellular potential differences relative to a reference; stimulation actively applies current or voltage, changing the extracellular field and evoking a nervous-system response. Cortical surface stimulation does not require every stimulating contact to penetrate the cortical parenchyma, so it has a different tissue interface, spatial geometry, and neural recruitment conditions from intracortical microstimulation (ICMS).

Clinical direct electrical stimulation (DES) is commonly used for functional mapping; in BCIs, external sensing or control-error information can be encoded into stimulation to evoke sensation or provide feedback. The two have different requirements for output, validation criteria, and risk. A clinical stimulation result localizing a function cannot serve directly as evidence of long-term artificial touch efficacy.

Information chain: **stimulation command → actual electrode output → tissue electric field → axonal and network response → physiological, sensory, or behavioral endpoint.** Each link must be verified independently.

## Method goals and applicable conditions

This node discusses subdural and other stimulation near the cortical surface, focusing on ECoG grids, strips, and high-density surface arrays. Deep SEEG stimulation, transcranial electrical stimulation, transcranial magnetic stimulation, ICMS, and DBS are different methods; the umbrella term direct electrical stimulation also includes some intracranial deep stimulation in clinical literature, so electrode location must be checked when citing.

| Application | Main input | Output and evidence boundary |
| --- | --- | --- |
| Functional mapping | Actual contact points, clinical tasks, and stimulation state | Motor, sensory, speech responses or disruption; for integrated clinical interpretation |
| Artificial sensation | External sensing variables, stimulation encoding, and psychophysical calibration | Subjective sensory region, quality, intensity, and identification results |
| Neural connectivity research | Stimulation events and neural recordings from other channels | Evoked potentials and other network responses; not necessarily monosynaptic connections |
| Neuromodulation research | Specific neural states and research protocols | Changes in neural activity or behavior; clinical efficacy must be verified separately |

The 2025 ACNS "Technical Standards for Electrical Stimulation With Intracranial Electrodes for Functional Mapping and Seizure Induction" covers subdural and stereotactic deep electrodes. It is a professional technical document for a specific clinical use, not a general stimulation-parameter specification for surface sensory BCIs (ACNS, 2025, J Clin Neurophysiol).

This node does not provide human stimulation operating steps, programming combinations, surgical approaches, or safety-threshold prescriptions. Clinical electrical stimulation must be performed by qualified professional teams under approved devices and research protocols.

## Basic principles

### 1. Quasistatic electric field and tissue geometry

Under the quasistatic volume-conductor approximation, which neglects high-frequency electromagnetic propagation effects, the tissue potential $\phi$ produced by applied stimulation can be expressed by the current-continuity equation:

$$
\nabla\cdot(\boldsymbol\sigma\nabla\phi)=0
$$

This form applies to tissue domains without additional internal primary sources; stimulating electrodes and the return are introduced through boundary current conditions. $\boldsymbol\sigma$ is the conductivity tensor (S/m), $\phi$ is in V, the electric field $\mathbf E=-\nabla\phi$ (V/m), and the conduction current density $\mathbf J=\boldsymbol\sigma\mathbf E$ (A/m²). Real systems must also consider electrode–tissue interface, tissue boundaries, and conductivity inhomogeneity.

If the discrete potential per unit current is expressed as a transfer matrix $G_{\rm stim}$, under fixed geometry and linear conduction:

$$
\boldsymbol\phi(t)=G_{\rm stim}\mathbf i(t).
$$

$\mathbf i$ is the independent stimulation source current vector (A) and $G_{\rm stim}$ the corresponding transfer relation (V/A). Actual output must satisfy the return path and current continuity; matrix columns depend on electrode and reference definitions. The above is a general electric-field model, not a validated field distribution of any specific human electrode.

Cerebrospinal fluid, sulci and gyri, dura, and gray/white matter properties can alter current paths. A surface contact located above a target gyrus does not guarantee the field is confined to that gyrus; tissue inside a sulcus may be hard to cover equally with a surface array. See (Borchers et al., 2012, Nat Rev Neurosci) for the complex spatial distribution of direct stimulation effects.

### 2. Electric field and neural recruitment are not the same quantity

Whether a neuron fires an action potential depends not only on local field magnitude but also on axon orientation, branching, membrane dynamics, stimulation history, and network state. In a simplified straight-cable model, the spatial curvature of external potential along the axonal coordinate $s$

$$
\frac{\partial^2\phi_e}{\partial s^2}
$$

can describe the spatial factor driving membrane polarization (units V/m²). Its sign and proportionality coefficient depend on model conventions; curvature cannot be interpreted directly as membrane voltage or firing probability. Real nerve fibers are not uniform infinite straight lines, and neither local field strength nor curvature alone predicts the recruited neural volume.

Surface stimulation may directly recruit axons and other excitable structures and affect distant brain regions through synaptic transmission. Observing behavioral interruption, evoked movement, or artificial sensation means a network was perturbed under specific tasks and conditions; it does not prove only the tissue directly beneath the electrode was altered, nor that region is irreplaceable across all tasks (Borchers et al., 2012, Nat Rev Neurosci).

### 3. Electrode and return configurations

| Configuration category | Physical meaning | Interpretive limitation |
| --- | --- | --- |
| Local bipolar | Two adjacent or specified contacts form output and return | Field can arise at both ends, between them, and around them, not only between the two points |
| Monopolar-like with distant return | Target contact and a device-specified distant return form the current path | The return is not electrically silent; spatial distribution depends on the whole tissue and device |
| Multi-contact configuration | Multiple contacts jointly change the spatial current distribution | Linear superposition of fields does not equal linear superposition of sensation or neural recruitment |
| High-density surface array | Denser candidate stimulation locations | Contact spacing does not equal functional localization or sensory resolution |

It is necessary to distinguish the **stimulation return**, the **recording reference electrode**, the **recording bias/common-mode control terminal**, and the **protective ground**. Their roles differ; circuit nodes may be shared only when the device's approved design allows it, and they should not be arbitrarily interchanged.

### 4. Waveform, charge, and interface

Stimulation intensity is not determined by a single amplitude number displayed by the device. Constant-current versus constant-voltage output, actual phase waveform, phase charge, contact area, output compliance range, and stimulation timing must be distinguished.

The charge of any stimulation phase is defined as

$$
Q_\phi=\int_\phi i(t)\,dt.
$$

$Q_\phi$ is in C. Normalizing by the exposed geometric area $A_{\rm geo}$ gives the mean geometric phase-charge density $D=|Q_\phi|/A_{\rm geo}$, in C/m² or C/cm². The geometric mean does not represent the true local current density at every point of the contact surface; electrode edges and material surface state can produce nonuniform distribution.

Biphasic charge balance means the net charge over the defined complete waveform is close to zero; it does not mean each phase's charge is zero, nor does it prove interface reactions are fully reversible or tissue will not be damaged. Electrode polarization, charge-injection capacity, repetition count, duty cycle, material, and neural tissue condition are all relevant. Cogan et al. note that the commonly used Shannon empirical relation is based on specific macroelectrode tissue-damage studies, does not include all influencing factors, and especially should not be directly extrapolated to microelectrodes (Cogan et al., 2016, J Neural Eng). This node does not convert empirical curves into a human stimulation safety calculator, nor list directly applicable safety limits.

### 5. Causal interpretation of cortical functional mapping

Direct-stimulation mapping typically observes changes in movement, subjective sensation, or task performance during stimulation. The definition of a positive result should be explicit, e.g., a specific behavior evoked, error rate changed, or a predefined task interrupted. Failure to observe a response may result from inadequate coverage, insensitive test tasks, stimulation extent, state differences, or unusable conditions, and does not mean the brain region has no function.

Stimulation can cause afterdischarge (AD) or stimulation-induced seizures. These are both a safety concern and an interpretive confound: behavior changes may relate to propagation of abnormal discharge rather than the local normal function of the stimulated site. The 2025 ACNS technical standard gives clinical practice recommendations for functional mapping and seizure induction. Its specific settings, monitoring, and termination criteria should be managed by the clinical team based on the formal full text; this round verified only formal publication identity and available abstracts, and does not transcribe clinical operating procedures (ACNS, 2025, J Clin Neurophysiol).

### 6. Artificial sensation and subjective reports

Surface stimulation of primary somatosensory cortex (S1) can evoke sensations projected to a location on the body. The projected field (PF) is the body location and extent the participant reports, not the cortical activation volume. Sensations at adjacent contacts may overlap; stimulus sensations can be pressure, tingling, vibration, or other qualities, not necessarily identical to natural touch.

After mapping an external sensory variable $s$ to a stimulation command $u$, subjective sensation can be written as a conditional distribution:

$$
p\sim P(p\mid u,x)
$$

where $x$ includes individual anatomy, electrode state, attention, and prior stimulation. Detection, location discrimination, and relative intensity are estimated through independent psychophysical tasks rather than predicting sensation directly from stimulation amplitude. Human studies by Hiremath et al. and Cronin et al. respectively demonstrated surface-stimulation sensory discrimination and the feasibility of using sensory feedback to adjust behavior (Hiremath et al., 2017, PLoS One; Cronin et al., 2016, IEEE Trans Haptics).

## Implementation flow and key parameters

The following is a research data organization and validation framework, not a clinical stimulation operating protocol.

1. Clarify the purpose (functional mapping, connectivity research, or sensory feedback), and define target endpoints and controls.
2. Save electrode model, contact exposed geometry, actual spatial positions, original imaging, and registration records; distinguish surface from sulcal coverage.
3. Under approved devices and protocols, record stimulation commands and actual output, contact configuration, and device state, and establish a unified neural-recording and behavioral timeline.
4. Record functional responses, psychophysical reports, or evoked potentials; monitor abnormal electrophysiological reactions and adverse events per professional clinical regulations.
5. Distinguish valid, no-response, unevaluable, and safety-terminated data by prespecified criteria; retain all corresponding denominators.
6. Use independent validation for sensory encoding or functional control, and evaluate long-term stability and clinical safety where necessary.

| Category | Must save |
| --- | --- |
| Electrode geometry | Actual contact area, spacing, labels, material, individual anatomical coordinates |
| Output | Constant current/voltage, waveform phases, amplitude and time units, actual delivery records, output limits |
| Return | Stimulation and return configuration, recording reference, channel correspondence |
| Timing | Command and actual output, sampling clocks, task events, blanking and recovery records |
| Sensation/function | PF, subjective quality, detection and discrimination, task conditions, reaction time |
| Clinical monitoring | Professionally judged abnormal discharge, adverse events, unevaluable conditions |
| BCI | Sensors, encoding mapping, actual control output, control conditions, and latency |

Hardware parameters must be bound to the specific electrode and study conditions; do not carry macroelectrode currents, contact areas, or phase widths from other literature as defaults. If the same array is used for stimulation and recording, specify whether simultaneous readout is truly supported and which channels near the stimulator are unobservable.

### Surface arrays and spatial registration

ECoG grids can shift between preoperative imaging and actual position because of implantation and brain-tissue movement. Save post-implantation contact coordinates, registration, and pre/post-correction positions. For cortical functional interpretation, state the accessibility of the gyrus surface and sulci. A single planar location map cannot represent the three-dimensional field distribution.

A 2019 human study comparing a standard grid with mini-ECoG used mini-ECoG with 1.2 mm exposed contact diameter and 3 mm spacing (1 person), and a standard grid with 1.5 mm exposed diameter and 1 cm spacing (1 person). This is a case comparison of two specific configurations and cannot attribute sensory differences entirely to contact spacing (Technical considerations study, 2019, J Clin Neurosci). Because the author field was not fully verified this round, the citation uses a uniquely locating title abbreviation rather than guessing authors.

### Interface with stimulation-recording coordination

Stimulation-related timestamps should mark actual delivery, not only the moment software issued the command. Samples contaminated by saturation, blanking, or recovery periods must be flagged independently. Genuine stimulation-locked evoked potentials may co-occur with electrical artifacts; all locked components cannot simply be subtracted. Detailed methods are maintained in "Stimulation–Recording Timing Coordination."

## Performance evaluation and quality control

### 1. Layered metrics

| Level | Metric | Insufficient to prove |
| --- | --- | --- |
| Electrical output | Waveform error, output compliance, interface state, channel crosstalk | Correct current does not mean target neurons were selectively recruited |
| Spatial | Contact localization, geometry, field-model sensitivity | Spacing does not equal neural activation extent |
| Neural response | Evoked potentials, abnormal discharge, timing, and repeatability | Evoked activity does not equal monosynaptic connection |
| Sensation | Detection, location, quality, intensity, discrimination, and stability | Subjective sensation does not equal natural touch |
| Function | Behavioral tracking, error rate, task success, latency | A case experiment does not equal long-term clinical benefit |
| Safety | Adverse events, unevaluable trials, exposure, and follow-up | No observed serious events does not mean no risk |

If task behavioral accuracy is used, define in advance the denominator of trials, time samples, or state proportions. Continuous trajectory evaluation can use

$$
RMSE=\sqrt{\frac1N\sum_{k=1}^N(\hat y_k-y_k)^2}
$$

with units consistent with the measured behavioral variable. $R^2$, fraction of time within target, task completion rate, and psychophysical discrimination accuracy are not interchangeable metrics.

### 2. Interpretation of negative, positive, and abnormal discharge

Functional mapping should retain task and stimulation conditions, baseline performance, temporal consistency, reproducibility, and abnormal electrophysiological state. Clinical positive or negative results must be judged by professionals in light of pathology, location, and task. Do not record only contacts that successfully evoked sensation while ignoring untested, no-sensation, uncomfortable, or safety-untestable contacts.

Evoked sensation location should preferably retain repeated reports, PF area, and overlap. Two-condition discrimination or a prespecified multiclass task can evaluate whether sensation conveys independent information, rather than counting any different intensity as a discriminable sensory level.

### 3. Controls for sensation and behavior

Control for vision, sound, stimulation cues, experimenter feedback, movement, and practice. For example, in a visual trajectory task, distinguish whether the participant corrected movement through vision or artificial sensation. If a control task's real input is hand movement rather than brain signals, label it explicitly as a sensory-feedback behavioral experiment and do not claim full-chain brain control.

Long-term performance must simultaneously record effective stimulating contacts, changes in sensory mapping, abnormal reactions, and user burden. Experiments during short-term clinical monitoring are difficult to estimate years of implant material change and chronic safety.

## Relationship to brain-computer interfaces

Surface arrays can provide a potential sensory output path for ECoG-based bidirectional neural interfaces. Motor decoding and sensory encoding are separate links: motor cortex recordings can control a device; device contact state is encoded to drive S1 stimulation; the participant adjusts behavior based on sensation and other feedback.

The advantage of surface stimulation cannot be inferred merely from "fewer penetrations." Surface arrays differ from ICMS in current propagation paths, sulcal coverage, and sensory specificity; whether reliable sensation and recording can be achieved with the same implanted array, whether more contacts are needed, and long-term device risk all require independent verification.

In functional mapping, stimulation can also help study which cortical regions relate to specific sensory or motor functions, but it is not a necessary step for training a motor decoder and cannot directly prove that recordings there have optimal BCI decoding performance.

## Representative studies and reproduction information

### 1. Interpretive framework and formal technical standard for clinical direct stimulation

(Borchers et al., 2012, Nat Rev Neurosci) discusses the biophysical and causal-interpretation limits of clinical direct electrical stimulation as a functional mapping method, arguing against simply localizing complex network interventions to a single functional point.

(ACNS, 2025, J Clin Neurophysiol) was formally published March 2025, 42(3):190–200, explicitly covering subdural and stereotactic deep electrodes for functional mapping and seizure induction. The association catalog, PubMed, and publisher abstract were verified; the complete formal clauses were not obtained, the 2024 draft is not passed off as final, and unverified clinical limits are not excerpted.

### 2. 28-day human cortical-surface artificial sensation study

(Hiremath et al., 2017, PLoS One): A participant with upper-limb paralysis from brachial plexus injury underwent a 28-day cortical-surface stimulation sensory study. A high-density subdural grid covering arm/hand-related areas of the right pre- and postcentral gyri was used, with 60 electrodes arranged in a 4 cm × 4 cm grid. The study included sensory location and stimulation amplitude/frequency discrimination tasks.

This information supports that surface arrays can be used for individualized sensory calibration; 28 days is the study duration, not continuous stimulation for 28 days, and 60 electrodes do not all produce independent sensations. The public abstract, searchable Methods excerpts, and device configuration were verified; all sensory thresholds and discrimination results were not checked table by table, and the analysis was not run.

### 3. Adjusting movement through surface sensory feedback

(Cronin et al., 2016, IEEE Trans Haptics) studied participants continuously adjusting motor behavior using sensory feedback provided by S1 surface electrical stimulation. The abstract reports one participant achieved above-chance performance, with best $R^2=0.93$ and accuracy 0.76 (expressed on a 1-point scale in the original).

This best value is a task/individual-specific result, not the mean of all participants, nor the decoding accuracy of brain signals controlling a robotic arm. Searchable text also shows two trajectory examples for participant 2: accuracy 0.6145, $R^2=0.8194$; another example 0.4023, $R^2=0.1001$. This indicates clear trial-to-trial variation in continuous-task results. The abstract and accessible figure captions were verified; accuracy time denominators, all task statistics, and all participant results were not recomputed.

### 4. Array geometry and sensory coverage

(Technical considerations study, 2019, J Clin Neurosci) compared the ability of standard and mini-ECoG surface arrays to produce sensation, also referencing prior microelectrode sensory studies. One participant per array type; this is not a matched-population randomized geometric comparison. The abstract, searchable original text, and DOI were verified.

(Sulcal percepts study, 2021, Brain Stimul) compared high-density ECoG on the gyrus surface with sulcal SEEG stimulation in two participants with drug-resistant epilepsy, reporting that sulcal stimulation evoked more focal fingertip sensations. The value of this study is to illustrate the anatomical relationship between surface coverage and sulcal S1 representation; it is not evidence that surface arrays have already achieved independent feedback for all fingertips. The formal abstract and public method excerpts were verified; author fields and per-contact PF data await full checking.

### 5. Reproduction data requirements

This round did not obtain versioned download manifests of all raw stimulation time series, sensory maps, and behavioral data for the above studies. Future reproduction materials should at least include raw electrode coordinates, actual output logs, trial-by-trial behavioral and sensory reports, unevaluable markers, task definitions, and analysis code. Without these inputs, do not claim sensory thresholds or spatial resolution have been reproduced.

## Applicability limits and failure conditions

- Surface arrays are constrained by gyri, sulci, and tissue conduction; no direct penetration does not mean no invasive risk.
- Surface stimulation can evoke local and distant network responses; functional-mapping conclusions depend on task and clinical conditions.
- Afterdischarge, induced seizures, discomfort, and other abnormal responses are both safety risks and can invalidate functional interpretation.
- Charge balance or a macroelectrode empirical limit alone cannot prove chronic tissue safety; it must not be transferred to ICMS.
- Sensory location, intensity, and naturalness vary across individuals; no observed sensation is not equivalent to no neural effect.
- Behavioral feedback studies in short-term clinical recordings do not equal long-term independent bidirectional BCI clinical efficacy.

To be supplemented: item-by-item checking of the ACNS 2025 formal full text; independent quantitative validation of three-dimensional fields and human sensory maps for cortical surface stimulation; same-participant matched comparisons of high-density arrays and ICMS; functional and safety evidence for long-term chronic surface sensory interfaces; raw data and code versions. Some sources were verified only by abstract or search excerpts, as noted in References; no unverified stimulation safety thresholds are filled in.

## Related nodes

Electrocorticography (ECoG); intracortical microstimulation (ICMS); stimulation parameter encoding and sensory calibration; stimulation–recording timing coordination; electrode localization and image registration; electromagnetic compatibility and electrical safety testing. Actual archive and double-link targets are unconfirmed; plain-text associations are retained.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source nature | Main support and limitation |
| --- | --- | --- | --- | --- | --- |
| (Borchers et al., 2012, Nat Rev Neurosci) | Borchers S et al. Direct electrical stimulation of human cortex — the gold standard for mapping brain functions? | 13:63–70 | <https://doi.org/10.1038/nrn3140> | Methods review | Abstract and publisher-accessible content; complex fields and causal interpretation |
| (ACNS, 2025, J Clin Neurophysiol) | American Clinical Neurophysiology Society. Technical Standards for Electrical Stimulation With Intracranial Electrodes for Functional Brain Mapping and Seizure Induction | 42(3):190–200 | <https://doi.org/10.1097/WNP.0000000000001149> | Formal professional technical standard | Association catalog and formal abstract; full text not obtained, draft clauses not used |
| (Cogan et al., 2016, J Neural Eng) | Cogan SF et al. Tissue damage thresholds during therapeutic electrical stimulation | 13:021001 | <https://pubmed.ncbi.nlm.nih.gov/26792176/> | Safety review | Abstract; macro/microelectrode damage model limits |
| (Hiremath et al., 2017, PLoS One) | Hiremath SV et al. Human perception of electrical stimulation on the surface of somatosensory cortex | 12:e0176020 | <https://doi.org/10.1371/journal.pone.0176020> | Human primary study | Abstract and method excerpts; 28 days, single person, 60-electrode grid |
| (Cronin et al., 2016, IEEE Trans Haptics) | Cronin JA et al. Task-Specific Somatosensory Feedback via Cortical Stimulation in Humans | 2016 Oct–Dec | <https://doi.org/10.1109/TOH.2016.2591952> | Human primary study | Abstract and accessible figure captions; behavioral feedback and individual best values |
| (Technical considerations study, 2019, J Clin Neurosci) | Technical considerations for generating somatosensation via cortical stimulation in a closed-loop sensory/motor brain-computer interface system in humans | 2019 | <https://doi.org/10.1016/j.jocn.2019.01.027> | Human methods study | Abstract; two grid configurations; author field to be checked |
| (Sulcal percepts study, 2021, Brain Stimul) | Evoking highly focal percepts in the fingertips through targeted stimulation of sulcal regions of the brain for sensory restoration | 2021 | <https://doi.org/10.1016/j.brs.2021.07.009> | Human primary study | Abstract; two participants, gyrus and sulcus stimulation; author field to be checked |
