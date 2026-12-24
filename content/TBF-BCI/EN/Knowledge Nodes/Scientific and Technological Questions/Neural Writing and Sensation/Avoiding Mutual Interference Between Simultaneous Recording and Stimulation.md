---
publish: true
type: question
title: How can simultaneous recording and stimulation avoid mutual interference?
description: Synthesizes the mechanisms of electrical stimulation artifacts, recording front-end saturation, and genuine evoked neural responses in bidirectional brain–computer interfaces, comparing hardware suppression, timing control, signal processing, and decoder co-design, and clarifying verification metrics and boundaries of applicability.
aliases: []
review_status: needs_review
agent: GPT-6.2
---

# How can simultaneous recording and stimulation avoid mutual interference?

> **Core question:** When a brain–computer interface (BCI) simultaneously records neural activity and delivers electrical stimulation, how can interference with recordings, neural features, and motor decoding be reduced? Which forms of interference can be suppressed by electronic systems and algorithms, and which arise from genuine neural activity and must be addressed jointly through stimulation encoding, decoding, and overall device control design?

## Why Does It Matter?

Bidirectional BCIs need to convert movement-related neural activity into device commands while writing sensory information into the nervous system. Electrical signals produced by stimulation may be far larger than the neural activity to be recorded, saturating the recording front-end and causing data distortion or loss during stimulation. (Zhou et al., 2018, Curr Opin Neurobiol; Weiss et al., 2019, J Neural Eng)

However, even after visible electrical stimulation artifacts are removed, stimulation may still alter motor cortex activity through neural connections. Human studies have observed negative effects of such genuine neural responses on motor decoding. (Shelchkova et al., 2023, Nat Commun)

Therefore, the key to simultaneous reading and writing is not to make stimulation completely invisible in recordings, but to reliably preserve target neural information under specified stimulation and recording conditions, identify stimulation-induced genuine neural activity, and verify closed-loop function and safety.

## Scope and Operational Definitions

This node focuses on electrical stimulation and neural electrophysiological recording in implanted bidirectional BCIs, including primary motor cortex (M1) recording and intracortical microstimulation (ICMS) of the primary somatosensory cortex (S1). Same-electrode reading and writing, peripheral nerve, and other central stimulation studies are used to supplement engineering-mechanism evidence.

Non-invasive EEG and transcranial electrical stimulation, magnetic stimulation, and functional electrical stimulation may also produce artifacts when operating simultaneously, but their amplitudes, coupling paths, and target signals differ. This round did not systematically verify those architectures, and the blanking durations or algorithm performance for ICMS cannot be adopted directly.

| Term | Operational definition used in this node |
| --- | --- |
| Stimulation artifact | Manifestation in recordings of non-target neural activity components such as stimulation current, field coupling, or circuit responses |
| Recording front-end | The circuit section that performs input protection, amplification, filtering, and conversion on electrode signals |
| Saturation | Input or output exceeding the circuit's linear operating range, causing signal distortion or clipping |
| Recovery time | Time required for the recording to return to a predefined usable state after stimulation, depending on the evaluation endpoint |
| Blanking | Temporarily ignoring, freezing, or masking recorded values within a specified time window |
| Template subtraction | Estimating recurring artifact waveforms and subtracting them from the recording |
| Evoked neural response | Genuine electrophysiological activity produced by stimulation through neural activation |
| Decoder interference | Decoding errors or reduced control ability caused by stimulation-related changes |
| Simultaneous recording and stimulation | Recording and stimulation in parallel or rapidly alternating during the same use; whether pulse-level data gaps exist must be specified |

Based on Zhou et al., 2018, Curr Opin Neurobiol; Weiss et al., 2019, J Neural Eng; Shelchkova et al., 2023, Nat Commun. Definitions are this node's approach to organizing evidence. "Artifact-free" should correspond to a specified frequency band, amplitude, recording period, and evaluation method, and does not mean that all neural information is completely preserved.

## Current Understanding and Main Explanations

### 1. First distinguish three types of interference

| Interference level | Main sources | Possible consequences | Evaluation focus |
| --- | --- | --- | --- |
| Electrical coupling | Stimulation current enters recordings through tissue, leads, parasitic capacitance, or reference paths | Large transients, slow recovery, common-mode changes across channels | Amplitude, waveform, coupling relationship |
| Acquisition nonlinearity and data loss | Amplifier or analog-to-digital converter overload, protection-circuit responses, blanking | Clipping, recovery delay, loss of genuine neural signals | Saturation range, recovery time, proportion of valid data |
| Physiological interference | Stimulation-evoked local or remote neural responses, network-state changes | Changes in neural feature distributions, intention decoding bias | Evoked responses, task dependence, actual control performance |

Based on Zhou et al., 2018, Curr Opin Neurobiol; Culaclii et al., 2018, IEEE TBCAS; Shelchkova et al., 2023, Nat Commun.

The three processes can occur simultaneously. Removal of electrical artifacts does not equal removal of physiological interference; genuine evoked activity is not necessarily an unwanted signal. For example, when studying stimulus-induced neural responses, they themselves may be the measurement object to be preserved.

### 2. The recording model must account for whether information loss occurs

Under non-saturating and approximately linear conditions, the recorded signal can be represented as:

$$
y_j(t)=s_j(t)+a_j(t)+n_j(t)
$$

Here $s_j$ is genuine neural activity (including spontaneous and stimulus-evoked components), $a_j$ is the stimulation-related electrical artifact, and $n_j$ is other noise. For multiple stimulation channels, the linear coupling model can be written as:

$$
a_j(t)\approx\sum_i(h_{ji}*u_i)(t)
$$

Here $u_i$ denotes the stimulation input, $h_{ji}$ is the response function between stimulation and recording channels, and the asterisk denotes convolution. Sadeghi Najafabadi et al. used multi-input multi-output Wiener filtering to estimate the relevant coupling and subtract the artifact. (Sadeghi Najafabadi et al., 2020, Front Neurosci)

This expression is only an approximate model. If the recording is already saturated, clipped, or blanked, the output may no longer correspond one-to-one with the true input, and back-end subtraction cannot guarantee reconstruction of lost neural activity. If the electrode interface, stimulation pattern, or coupling changes over time, the original estimated function may also become invalid.

A distinction must be made among actually acquired data, algorithmically estimated data, and interpolation used only for plotting. A continuous interpolated waveform does not mean that originally missing action potentials have been recovered.

### 3. Front-end and system architecture should first avoid irreversible distortion

Zhou et al. (2018) summarized technical directions for simultaneous reading and writing as system configurations that reduce artifacts, recording front-ends with artifact-resistance capability, and back-end removal algorithms.

| Technical direction | Main objective | Limitations and verification requirements |
| --- | --- | --- |
| Spatial and electrical configuration | Reduce coupling from stimulation channels to recording channels | Cannot guarantee elimination of tissue-propagated or genuine neural responses |
| Reference and return-path design | Reduce potential changes caused by common paths | Effectiveness depends on the specific electrodes, circuitry, and tissue structure |
| High-dynamic-range and fast-recovery front-ends | Reduce saturation and shorten recovery | Must also verify noise, resolution, and target frequency band |
| Front-end artifact cancellation | Reduce non-target input before amplification | Depends on coupling estimation, input range, and circuit stability |
| Synchronous blanking and protection | Prevent pulse transients from disrupting recording state | Target information may be lost during blanking |
| Back-end signal processing | Reduce residual recordable artifacts | Cannot guarantee recovery of already clipped data |

(Zhou et al., 2018, Curr Opin Neurobiol; Culaclii et al., 2018, IEEE TBCAS)

In a given design, separating stimulation electrodes from recording electrodes can be one measure to reduce coupling, but distance is not a sufficient guarantee. Recording and stimulating on the same electrode is a more demanding engineering problem: it must be explicit whether the true input before amplification remains within the recoverable range.

### 4. Blanking has a quantifiable information cost

Under ideal conditions of fixed frequency, identical blanking time for every stimulus, and non-overlapping windows, the proportion of recording time lost can be approximated as:

$$
D_{\mathrm{blank}}=f\,t_{\mathrm{blank}}
$$

Here frequency $f$ is in Hz and time is in seconds. If stimulation windows overlap, calculation should use the actual total duration of the union of windows rather than simply adding them.

This is a time-occupancy derivation by this node, not a physiological information-loss rate: neural activity near stimulation may differ from that in other periods, and losing 10% of time does not necessarily mean losing 10% of target information. Recovery time is also not equal to blanking duration and must be reported separately.

For decoders relying on spike counts, the effective observation duration in the statistical window, handling of missing data, and whether stimulation alters neural features should be specified. For low-frequency field potentials, blanking, interpolation, and filtering may also affect phase and spectrum; acceptance results from spike detection cannot be applied directly.

### 5. Algorithmic artifact removal must preserve target neural activity

Template subtraction is applicable when artifacts are relatively repeatable and estimable; when amplitude, waveform, channels, and overlap relationships vary continuously, a fixed template may be insufficient. Models that take the actual stimulation current as input can accommodate more combinations but require the coupling relationship to be reliably estimated.

Methods such as [[TBF-BS/EN/03_Methods and Models/Data Analysis/Independent Component Analysis|Independent Component Analysis]] (ICA) may rely on the separability of artifacts and neural activity. When stimulation evokes synchronized neural activity, these assumptions may not hold, and the estimated components may contain genuine neural responses. (Sadeghi Najafabadi et al., 2020, Front Neurosci)

Therefore, evaluations of algorithms cannot report only smoother output or a reduced spectral peak at the stimulation frequency. They must check whether the algorithm introduces spurious spikes, removes genuine responses, alters event timing, or destroys features required for decoding.

## Key Research and Evidence

### 1. Synchronous blanking and filtering in a human bidirectional BCI

Weiss et al. (2019, published online in 2018) recorded M1 microelectrode activity and stimulated S1 in one participant with spinal cord injury. Their system used stimulus-triggered sample-and-hold blanking and a first-order 750 Hz high-pass Butterworth filter to process residual artifacts.

The authors reported that this method allowed M1 spike detection to recover as early as 740 μs after each stimulation pulse.

(Weiss et al., 2019, J Neural Eng)

This result directly supports the feasibility of synchronous reading and writing in a specific human cortical BCI architecture. However, 740 μs is the spike-detection recovery metric in the original study, not the time by which all channels necessarily recover, nor can it be interpreted as a general blanking setting or as complete absence of distortion in full-band data. High-pass filtering results cannot be extrapolated directly to the fidelity of low-frequency Local Field Potentials (LFPs).

This round verified the abstract and bibliographic information returned by PubMed; directly opening the PubMed page encountered browser verification, so complete data, all stimulation configurations, and supplementary materials were not independently rechecked.

### 2. Same-electrode reading and writing: combined hardware and software processing

Culaclii et al. (2018) proposed a same-electrode stimulation artifact cancellation method combining hardware architecture and software processing, and conducted in vitro and in vivo rodent validation.

The abstract reports that the system could recover neural signals when the stimulation artifact amplitude was 100 dB higher than the target neural signal; in vivo experiments were also compared with recordings from a parallel commercial neural amplifier.

(Culaclii et al., 2018, IEEE TBCAS)

The 100 dB figure describes the magnitude difference between artifact and signal in the experiments and should not be written as proof that 100 dB artifacts can be suppressed under all conditions. An important contribution of the study lies in jointly addressing front-end dynamic range and back-end estimation, rather than merely recovering original activity from already saturated digital recordings.

This round verified the PubMed abstract and bibliographic information. Animal and in vitro results cannot directly prove the usability, reliability, and safety of long-term human same-electrode reading and writing.

### 3. Multichannel prediction and artifact removal

Sadeghi Najafabadi et al. (2020) used the approximately linear relationship between known stimulation currents and recording artifacts to establish a multichannel Wiener filtering method, demonstrating it in an in vitro sciatic nerve preparation and in bilateral cochlear implant and auditory midbrain–cortex recordings.

| Item | Reported in the original study |
| --- | --- |
| Input | Known stimulation current waveforms, which may include multiple channels and varying waveforms |
| Processing | Estimate the linear response between stimulation and recording channels, predict and subtract the artifact |
| Typical improvement | About 25–40 dB; the abstract describes artifact reduction, whereas the main-text introduction describes signal-to-noise ratio improvement |
| Method limitations | Relies on a linear coupling approximation; fixed templates may be insufficient under overlapping, varying-waveform conditions |

(Sadeghi Najafabadi et al., 2020, Front Neurosci)

This round verified the PubMed abstract, publisher methods, and discussion. The 25–40 dB figure is not a percentage increase in clinical control accuracy, nor can it be ranked directly against the dynamic range or input-artifact ratios of other papers. The study included multiple validation contexts but was not a randomized controlled trial of long-term human bidirectional motor BCIs.

### 4. Physiological interference may persist after electrical artifacts are removed

Shelchkova et al. (2023) studied human M1 responses evoked by S1 microstimulation and noted that these responses have spatial organization and task dependence. The object-transport task in the study used automatic grasping and compared the effects of different feedback schemes on movement control.

| Condition | Proportion not completing transport within 10 seconds | Path length (reported in the original paper) |
| --- | ---: | ---: |
| No stimulation | 12% | 1.4 m |
| Linear continuous stimulation feedback | 38% | 4.6 m |
| Biomimetic feedback | 12% | 1.4 m |

Both comparisons of linear continuous stimulation versus no stimulation had P less than 0.001. The comparison of failure proportions between the biomimetic feedback condition and the no-stimulation condition had P = 0.87.

(Shelchkova et al., 2023, Nat Commun, Fig. 7 and Discussion)

This indicates that even when artifact handling allows neural data to be recorded, genuine evoked activity may still affect decoding. The authors reduced interference in a specific task through biomimetic feedback that delivered more pronounced transient stimulation at contact onset and offset while using weaker stimulation during the maintenance phase.

The study did not prove that the biomimetic scheme and the no-stimulation condition were statistically equivalent; P = 0.87 only indicates that no significant difference was detected in that comparison. Because the task used automatic grasping, sensory information itself could not be used to correct grasping online, so it cannot be concluded that sensory feedback provides no direct functional benefit in all tasks.

This round verified the publisher main text and PMC results excerpts; trial counts or electrode counts are not treated as the number of independent patients.

### 5. FDA requirements context for whole-device testing

The FDA 2021 guidance on implanted BCIs treats recording, signal processing, stimulation output, actuators, and feedback sensors as possible system components and requires the specific configuration to be clarified; the non-clinical testing chapter also includes stimulation output measurement, stimulation safety, and system-level testing. (FDA, 2021, Implanted BCI Guidance)

This round verified the official PDF table of contents, scope, device description, and the original page images of printed pages 22 and 26. This document provides regulatory context for device-specific validation and does not prescribe a unified artifact-removal algorithm, blanking duration, signal-to-noise ratio, or bidirectional control latency threshold.

### 6. How can simultaneous read/write systems be validated?

The following is a synthesis of engineering and clinical evidence review, not a validated unified test protocol.

| Validation level | Evidence to be specified | Misjudgment to avoid |
| --- | --- | --- |
| Input and output | Measured stimulation waveform, channels, timestamps, load, and configuration | Assuming software-set values necessarily equal actual output |
| Front-end usability | Saturation, recovery, clipping, noise, and proportion of valid data | Assuming smooth back-end waveforms mean original information is intact |
| Artifact suppression | Suppression amount under the same definition, residual waveform, and condition changes | Directly ranking dB values across different studies |
| Neural information fidelity | Spike detection, features, spectrum, or preservation of genuine evoked activity | Assuming no visible artifacts means no loss of target information |
| Timing and synchronization | Stimulus triggering, acquisition gaps, data flags, and latency | Assuming complete data timestamps mean no missing data |
| Decoding validation | Independent testing with and without stimulation and across stimulation conditions | Assuming performance trained without stimulation directly represents performance during stimulation |
| Closed-loop tasks | Success rate, trajectory, time, force control, and abnormal behavior | Assuming improved artifact suppression means improved clinical function |
| Long-term and abnormal conditions | Coupling drift, channel anomalies, version changes, and safety handling | Assuming one initial calibration remains valid long-term |

Based on: Zhou et al., 2018, Curr Opin Neurobiol; Weiss et al., 2019, J Neural Eng; Culaclii et al., 2018, IEEE TBCAS; Sadeghi Najafabadi et al., 2020, Front Neurosci; Shelchkova et al., 2023, Nat Commun; FDA, 2021, Implanted BCI Guidance.

Validation should specify whether the reference signal is a known in vitro input, an unstimulated recording, a distinguishable neural event, or a behavioral task. Stimulation may alter genuine neural state, so unstimulated recordings cannot be treated unconditionally as ground truth for neural activity during stimulation. Layered evidence is needed to validate the recovery capability of the electronic system separately from genuine physiological changes.

In safety-related systems, when signals cannot be reliably distinguished or recording quality confirmed, it is inappropriate to continue treating untrustworthy output as valid user commands. Specific anomaly detection, fallback, or stopping states must be independently justified according to device risk management, while preserving continuity of functions on which the patient depends.

## Current Best-Supported Answer

1. **Simultaneous reading and writing requires addressing electrical coupling, front-end distortion, and genuine neural responses together.** Not all stimulation-related activity should be classified as artifact.
2. **Avoid irreversible information loss first.** Sound system configuration, the recording front-end, and synchronous control should be designed together with back-end algorithms; information lost to clipping or blanking cannot be guaranteed to be recovered by interpolation.
3. **Different artifact-removal methods rely on different assumptions.** Fixed templates suit relatively stable waveforms, whereas multichannel prediction can handle more varying conditions but still requires validation of the coupling model and neural-activity fidelity.
4. **Removing electrical artifacts is not a sufficient condition for reliable motor decoding.** Human studies show that genuine stimulation-evoked activity may still interfere with control; biomimetic feedback and adaptive decoding are directions worth testing.
5. **Final acceptance should be based on the specific system's neural information, closed-loop tasks, and safety performance.** Unified cross-device blanking durations, suppression dB values, or stimulation frequencies should not be used as sufficient acceptance criteria.

Based on: Weiss et al., 2019, J Neural Eng; Culaclii et al., 2018, IEEE TBCAS; Sadeghi Najafabadi et al., 2020, Front Neurosci; Shelchkova et al., 2023, Nat Commun.

## Evidence Quality and Limits of Inference

- The Weiss study provides direct engineering evidence from a specific human bidirectional cortical architecture; this round obtained the abstract rather than complete raw data.
- The Culaclii study includes in vitro and animal experiments and cannot be extrapolated directly to the long-term performance of human implanted devices.
- The Sadeghi Najafabadi study provides a model and multiple experimental validations but does not equal clinical validation of long-term bidirectional motor BCIs.
- The Shelchkova study provides direct human mechanistic and task evidence; failure proportions under specific experimental conditions cannot be taken as general interference risk for other BCI systems.
- Zhou is an engineering review, not a unified benchmark comparison of different algorithms; the FDA document provides regulatory recommendations rather than clinical measurement results.
- Transcranial stimulation with EEG, FES electromyographic artifacts, other neural sites, and all current electrical safety standards were not systematically verified. No clinical stimulation parameter prescriptions are provided.
- Verification date: 2026-12-08. This round used a targeted search, not a systematic review. Not all original data, code, and supplementary materials of all studies were independently rechecked.

## Open Questions

- How can artifact models be continuously validated under long-term implantation, changing coupling, and multichannel stimulation conditions?
- How can target neural features be recovered without mistakenly deleting genuine evoked neural activity?
- Which neural responses are most likely to affect different types of decoders, and how can this effect be quantified independently?
- How can device-specific comprehensive evaluation be conducted among functional benefit, stimulation burden, recording gaps, and control reliability?
- Can consistent definitions of recovery time, signal fidelity, and closed-loop performance tests be established across devices and studies?

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Zhou et al., 2018, Curr Opin Neurobiol) | Zhou A, Johnson BC, Muller R. Toward true closed-loop neuromodulation: artifact-free recording during stimulation | Current Opinion in Neurobiology 50, 119–127 | https://doi.org/10.1016/j.conb.2018.01.012 | Engineering review | Abstract and publication page; joint suppression by system configuration, front-end, and back-end |
| (Weiss et al., 2019, J Neural Eng) | Weiss JM, Flesher SN, Franklin R, Collinger JL, Gaunt RA. Artifact-free recordings in human bidirectional brain-computer interfaces | Journal of Neural Engineering 16(1), 016002; online 2018-11-16 | https://doi.org/10.1088/1741-2552/aae748 | Human engineering validation | PubMed abstract; synchronous blanking and filtering, 740 μs spike-detection recovery |
| (Culaclii et al., 2018, IEEE TBCAS) | Culaclii S, Kim B, Lo YK, Li L, Liu W. Online Artifact Cancelation in Same-Electrode Neural Stimulation and Recording Using a Combined Hardware and Software Architecture | IEEE Transactions on Biomedical Circuits and Systems 12(3), 601–613 | https://doi.org/10.1109/TBCAS.2018.2816464 | In vitro and animal engineering validation | PubMed abstract; same-electrode reading and writing and combined hardware–software cancellation |
| (Sadeghi Najafabadi et al., 2020, Front Neurosci) | Sadeghi Najafabadi M, Chen L, Dutta K, et al. Optimal Multichannel Artifact Prediction and Removal for Neural Stimulation and Brain Machine Interfaces | Frontiers in Neuroscience 14, 709 | https://doi.org/10.3389/fnins.2020.00709 | Original methods study | Abstract, methods, and discussion; multichannel linear prediction and applicability assumptions |
| (Shelchkova et al., 2023, Nat Commun) | Shelchkova ND, Downey JE, Greenspon CM, et al. [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Microstimulation\|Microstimulation]] of human somatosensory cortex evokes task-dependent, spatially patterned responses in motor cortex | Nature Communications 14, 2023 | https://doi.org/10.1038/s41467-023-43140-2 | Human mechanism and task study | Results related to Fig. 7 in the main text; genuine neural interference and biomimetic feedback |
| (FDA, 2021, Implanted BCI Guidance) | FDA. Implanted [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Domain Boundaries and Classification/Brain-Computer Interface (BCI)\|Brain-Computer Interface (BCI)]] Devices for Patients with Paralysis or Amputation – Non-clinical Testing and Clinical Considerations | Final guidance, 2021-05-20, FDA-2014-N-1130 | https://www.fda.gov/media/120362/download | Regulatory guidance | Scope, III.L(4–5), III.N; checked page images of printed pages 22 and 26; non-binding recommendations |
