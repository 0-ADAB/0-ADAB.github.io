---
publish: true
aliases:
  - functional ultrasound signal
  - fUS signal
  - Functional ultrasound signal
  - fUSI signal
title: Functional Ultrasound Cerebral Blood Flow and Blood Volume Signals
description: Describes blood scattering, Doppler power, and relative cerebral blood volume representations in functional ultrasound, together with its neurovascular coupling, movement-intention decoding, and limitations of the human acoustic window.
created: 2026-12-18T17:59:23.755Z
---

# Functional Ultrasound Cerebral Blood Flow and Blood Volume Signals

> **One-sentence definition:** Functional ultrasound cerebral blood flow and blood volume signals are cerebral hemodynamic signals obtained by functional ultrasound imaging (fUS/fUSI) through Doppler processing of ultrasound echoes scattered by moving blood cells. Conventional power Doppler fUS mainly characterizes relative changes in cerebral blood volume and is an indirect observation of neural activity. (Macé et al., 2011, Nat Methods; Montaldo et al., 2022, Annu Rev Neurosci)

## Quick Understanding

An ultrasound probe transmits sound waves and records scattered echoes from brain tissue and blood. Tissue echoes are usually stronger than blood echoes; in ultrafast ultrasound imaging, continuous acquisition and separation of tissue-motion components make it possible to obtain images that reflect blood cell motion. When a task evokes a local vascular response, the Doppler power in the relevant region of the image changes. For conventional fUS under fixed acoustic conditions, this change is usually used to estimate relative changes in local blood volume rather than to directly record neural electrical activity or quantitatively measure absolute perfusion. (Macé et al., 2011, Nat Methods; Macé et al., 2013, IEEE Trans Ultrason Ferroelectr Freq Control; Edelman & Macé, 2021, Curr Opin Biomed Eng)

## Signal Sources and Formation Mechanisms

### Neurovascular Coupling and Cerebral Hemodynamics

Neural activity can alter vessel diameter, local cerebral blood flow (CBF), and cerebral blood volume (CBV) through neurovascular coupling. CBF is the volume of blood passing through a given tissue mass or volume per unit time, whereas CBV is the volume of blood contained in a given tissue; they are not the same physical quantity. The dynamics of the vascular response, physiological state, and vascular architecture all affect the relationship between fUS signals and neural activity. (Montaldo et al., 2022, Annu Rev Neurosci; Hillman, 2014, Annu Rev Neurosci)

### Ultrasound Echoes from Moving Blood Cells

Pulse-echo ultrasound records scattered signals at different spatial positions; blood echoes come mainly from moving blood cells. Under ideal monostatic transmission and reception and low-speed scattering conditions, the Doppler shift approximately satisfies the following relation with the velocity component along the acoustic beam:

$$
f_D=\frac{2 f_0 v\cos\theta}{c}
$$

$f_D$ is the Doppler shift (Hz), $f_0$ is the transmitted center frequency (Hz), $v$ is the scatterer speed (m/s), $\theta$ is the angle between flow direction and the beam axis, and $c$ is the speed of sound in tissue (m/s). The sign of the frequency shift is set by the convention for velocity direction. A single-angle frequency shift cannot determine three-dimensional velocity on its own, much less directly yield tissue perfusion.

Ultrafast plane-wave transmission with coherent compounding improves the detectability of blood echoes, and consecutive frames provide enough temporal samples to separate tissue clutter from blood scattering. Power Doppler (PD) forms images from the echo power of the blood-flow component; the pixel values are not the Doppler shift or velocity directly. (Macé et al., 2011, Nat Methods; Macé et al., 2013, IEEE Trans Ultrason Ferroelectr Freq Control)

### Relationship Between Power Doppler and Blood Volume

Let $z_b(\mathbf r,k)$ denote the clutter-suppressed complex echo; the average power within a time window can be expressed by the following simplified definition:

$$
P_D(\mathbf r,t)=\frac{1}{N}\sum_{k=1}^{N}|z_b(\mathbf r,k)|^2
$$

Here $\mathbf r$ is the image location, $N$ is the number of frames in the ensemble, and $t$ is the time corresponding to that ensemble. Practical systems may also use an unnormalized sum. If gain, scattering conditions, effective blood-cell concentration, and blood-flow detection conditions are stable, PD is approximately proportional to the detected blood volume. Which low-speed blood flow is removed by filtering, the beam geometry, blood-cell scattering strength, and tissue attenuation all affect this approximation. (Macé et al., 2013, IEEE Trans Ultrason Ferroelectr Freq Control; Edelman & Macé, 2021, Curr Opin Biomed Eng)

| Observed or derived object | Meaning and limitations |
| --- | --- |
| Raw ultrasound echo | Contains both tissue and blood scattering; not neural activity |
| Doppler shift/velocity estimate | Velocity component obtained under a given acoustic model |
| Power Doppler image | Intensity of detected echoes from moving blood; can serve as a relative CBV index under fixed conditions |
| CBF or absolute perfusion | Requires corresponding velocity, geometry, calibration, or another quantitative scheme; cannot be obtained directly from ordinary PD values |
| Functional activity map | Statistical characterization of the relationship between hemodynamic images and tasks/time series |

These distinctions also differentiate fUS from BOLD fMRI: the blood-scattering signal in conventional fUS does not directly exploit the magnetic susceptibility of deoxyhemoglobin. (Macé et al., 2013, IEEE Trans Ultrason Ferroelectr Freq Control; Kim & Ogawa, 2012, J Cereb Blood Flow Metab)

## Signal Characteristics and Representation

### Amplitude and Normalization

The raw PD amplitude is in arbitrary power units that depend on system gain, compounding, and processing methods. A commonly used relative change is:

$$
\Delta PD(t)=100\frac{P_D(t)-P_{D,0}}{P_{D,0}}\%
$$

Here $P_{D,0}$ is the specified baseline average power at the same location and under the same acquisition and processing conditions. This quantity is a dimensionless percentage; when the proportionality assumption above holds, it can be approximately interpreted as a relative CBV change. Caution is needed when the baseline is weak or blood flow is below the detection threshold. (Macé et al., 2011, Nat Methods; Macé et al., 2013, IEEE Trans Ultrason Ferroelectr Freq Control)

### Temporal Characteristics

One should distinguish the raw acoustic frame rate, the ensemble length used for power estimation, the final functional image refresh rate, and the physiological bandwidth of neurovascular coupling. A higher acoustic sampling rate is used to detect blood flow and improve clutter separation; it does not mean that neural activity can be reliably recovered at the same rate.

In simultaneous fUS and Neuropixels recordings in awake mice, fUS was strongly related to slow fluctuations in local firing rate (below 0.3 Hz); the optimal smoothing filter width was about 3 s. These data show that, in specific brain regions and experimental conditions, faster firing changes become slower observed signals after passing through the vascular response; they do not provide a cutoff frequency applicable to all fUS experiments. (Nunez-Elizalde et al., 2022, Neuron)

### Spatial Characteristics

Spatial characteristics are determined by transmission frequency, focal zone of the acoustic beam, acoustic aperture, depth, image reconstruction, and vascular architecture. A two-dimensional section has nonzero thickness, and the in-plane pixel spacing is not equal to the spatial resolution in all three directions; multi-slice or volumetric imaging also requires attention to the acquisition time at each location.

In the 2021 nonhuman primate movement-intention study, a single image corresponded to a slice volume of about 12.8 × 13 × 0.4 mm; this describes the field of view and slice thickness of that device, not its general spatial resolution. The 2024 human acoustic-window study reported an example with 200 μm resolution, which cannot be regarded as performance for recording through an intact adult skull. (Norman et al., 2021, Neuron; Rabut et al., 2024, Sci Transl Med)

### Functional Representation

Common representations include single-pixel or brain-region PD time series, percentage changes from baseline, task-related statistical maps, vascular architecture maps, and multi-region temporal features. Decoding models use these quantities to estimate behavioral categories or task states, rather than directly obtaining action potential sequences. (Montaldo et al., 2022, Annu Rev Neurosci; Norman et al., 2021, Neuron)

## Observation Conditions and Confounders

Acoustic attenuation, scattering, and phase distortion by the adult skull are major limitations. Studies can acquire through the thinner skull of rodents or through an acoustic window; some nonhuman primate and human studies rely on a craniectomy region or acoustically transparent skull-replacement materials. A distinction must be made between the probe itself not penetrating brain tissue and the surgery needed to establish an acoustic pathway. Recordings in humans with an existing acoustic window are not equivalent to noninvasive recordings through an intact skull. (Montaldo et al., 2022, Annu Rev Neurosci; Rabut et al., 2024, Sci Transl Med)

| Source | Effect and interpretation |
| --- | --- |
| Movement of the probe relative to the skull | Changes image registration, acoustic coupling, and field of view |
| Brain-tissue motion, cardiac cycle, and respiration | Clutter or real hemodynamic changes that may be behavior-related |
| Systemic blood pressure, vascular state, and carbon dioxide changes | Alter blood flow and baseline; may not originate from local target neural activity |
| Skull and other media | Echo attenuation, phase distortion, and spatial sensitivity differences |
| Clutter suppression (e.g., singular value decomposition, SVD) | May retain residual tissue or mistakenly remove slow blood flow; power depends on processing choices |
| Frame ensembles, averaging, and registration | Affect noise, temporal window, and spatial representation; may alter single-trial features |

Stable images after processing do not mean that physiological confounds have been completely removed. Mobile scenarios also require testing probe fixation and cross-session positional consistency. (Macé et al., 2013, IEEE Trans Ultrason Ferroelectr Freq Control; Griggs et al., 2024, Nat Neurosci; Soloukey et al., 2025, Sci Adv; Hillman, 2014, Annu Rev Neurosci)

Safety conditions such as acoustic output, tissue absorption, and thermal effects are objects of evaluation for a specific imaging protocol; the safety of acoustic exposure cannot be judged from the amplitude of the received signal, and this node does not provide safety thresholds applicable across devices.

## Relationship to Brain–Computer Interfaces

### Information That Can Be Used

Regional hemodynamic patterns in movement-planning-related brain areas can be used to estimate predefined behavioral categories such as eye movements or reaching; multi-pixel images provide richer spatial features than a single regional average. Movement-intention decoding must use calibration data with behavioral labels and distinguish task-related signals before actual movement, movement execution, and accompanying physiological changes. (Norman et al., 2021, Neuron)

### From Decoding to Closed-Loop Control

Offline single-trial classification only shows that information related to the labels exists in the recorded data; online closed-loop control requires obtaining images in real time, outputting predictions, and changing task feedback accordingly. In recordings related to the posterior parietal cortex of two monkeys, Griggs et al. achieved closed-loop control in a memory-guided eye-movement task, using a 15.6 MHz probe and a 2 Hz functional image stream; after training, up to eight discrete directions could be controlled. A 2 Hz image update rate is not equivalent to two reliable intention commands per second, nor is it the temporal resolution of neural activity. (Griggs et al., 2024, Nat Neurosci)

Practical BCI requires considering window length, hemodynamic delay, classification errors, day-to-day variability, acoustic-window conditions, and user training. The above animal evidence has not validated long-term assistive communication in humans or everyday replacement of movement.

## Key Studies and Evidence

| Study | Experimental subjects and recording conditions | Results and evidence boundaries |
| --- | --- | --- |
| (Macé et al., 2011, Nat Methods) | Rat brain, ultrafast plane-wave fUS; whisker stimulation and induced epileptic activity | Imaging revealed cortical and thalamic blood-volume responses and seizure propagation; not online intention control. |
| (Nunez-Elizalde et al., 2022, Neuron) | Awake mice, simultaneous fUS and Neuropixels measurements | Slow firing-rate fluctuations correlated with fUS, with a smoothing width of about 3 s; under specific recording conditions, the correlation was stronger with putative inhibitory-cell activity, which does not mean that fUS can selectively record inhibitory neurons. |
| (Norman et al., 2021, Neuron) | Nonhuman primates, posterior parietal cortex; movement-planning task | Single-trial movement-intention decoding; task-related information could be detected before movement onset; preliminary validation for closed-loop research. |
| (Griggs et al., 2024, Nat Neurosci) | Two monkeys, acoustic pathway through a craniectomy region, real-time fUS; memory-guided eye movements | Online closed-loop control, with up to eight-direction control after training; not equivalent to a human BCI through an intact skull. |
| (Rabut et al., 2024, Sci Transl Med) | One adult who underwent skull reconstruction after traumatic brain injury, recorded through a PMMA acoustic window | Functional mapping and decoding related to a connect-the-dots game, and recorded activity during a guitar-playing task; single-case proof of concept. |
| (Soloukey et al., 2025, Sci Adv) | One adult with an existing acoustically transparent skull implant, recorded with a custom helmet during walking and other behaviors | Reported consistent functional signals across 20 months and the feasibility of mobile recording; not a long-term closed-loop control efficacy trial. |

## Applicability Limits and Interpretive Boundaries

- **Measurement object:** PD mainly reflects the detected echo power from moving blood, not absolute blood flow, blood oxygen saturation, or membrane potential.
- **Physiological correspondence:** Neurovascular coupling makes fUS delayed, smoothed, and possibly brain-region-dependent; firing timing or neuron type cannot be inferred from a single image frame.
- **Spatial correspondence:** The extent of the vascular response and slice thickness limit neural-source localization; small image pixels are not evidence of single-cell recording.
- **Application correspondence:** Animal closed-loop control, human task decoding, and mobile recording support feasibility at different levels; they cannot substitute for one another, much less demonstrate clinical functional benefit in patients.
- **Unresolved application questions:** Stable decoding across participants and over long-term use, across different acoustic pathways, and actual functional benefit must each be validated by appropriate studies.

(Montaldo et al., 2022, Annu Rev Neurosci; Nunez-Elizalde et al., 2022, Neuron; Griggs et al., 2024, Nat Neurosci; Rabut et al., 2024, Sci Transl Med; Soloukey et al., 2025, Sci Adv)

## References

| In-text citation | Authors/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Macé et al., 2011, Nat Methods | Macé et al. (2011). Functional ultrasound imaging of the brain. | Nat Methods 8:662–664 | https://doi.org/10.1038/nmeth.1641 | Original research | Ultrafast fUS and functional mapping in animals; abstract and supplementary video description. |
| Macé et al., 2013, IEEE Trans Ultrason Ferroelectr Freq Control | Macé et al. (2013). Functional ultrasound imaging of the brain: theory and basic principles. | IEEE Trans Ultrason Ferroelectr Freq Control | https://pubmed.ncbi.nlm.nih.gov/23475916/ | Methodological research | Micro-Doppler and ultrafast compounding, signal averaging; abstract and method description. |
| Montaldo et al., 2022, Annu Rev Neurosci | Montaldo, Urban, Macé (2022). Functional ultrasound neuroimaging. | Annu Rev Neurosci | https://doi.org/10.1146/annurev-neuro-111020-100706 | Review | Relative CBV, indirect neural readout, and imaging coverage; abstract. |
| Edelman & Macé, 2021, Curr Opin Biomed Eng | Edelman & Macé (2021). Functional ultrasound brain imaging: Bridging networks, neurons, and behavior. | Curr Opin Biomed Eng 18:100286 | https://doi.org/10.1016/j.cobme.2021.100286 | Review | PD and relative CBV; relevant journal main text. |
| Hillman, 2014, Annu Rev Neurosci | Hillman (2014). Coupling mechanism and significance of the BOLD signal: a status report. | Annu Rev Neurosci 37:161–181 | https://doi.org/10.1146/annurev-neuro-071013-014111 | Review | Neurovascular coupling and vascular confounds; not used to estimate fUS performance. |
| Kim & Ogawa, 2012, J Cereb Blood Flow Metab | Kim & Ogawa (2012). Biophysical and physiological origins of blood oxygenation level-dependent fMRI signals. | J Cereb Blood Flow Metab 32:1188–1206 | https://doi.org/10.1038/jcbfm.2012.23 | Review | Source of BOLD contrast; used to delineate physical differences from fUS. |
| Nunez-Elizalde et al., 2022, Neuron | Nunez-Elizalde et al. (2022). Neural correlates of blood flow measured by ultrasound. | Neuron | https://pmc.ncbi.nlm.nih.gov/articles/PMC9235295/ | Original research | Simultaneous recordings in awake mice, low-frequency firing rate and smoothing width; abstract and relevant main text. |
| Norman et al., 2021, Neuron | Norman et al. (2021). Single-trial decoding of movement intentions using functional ultrasound neuroimaging. | Neuron | https://doi.org/10.1016/j.neuron.2021.03.003 | Original research | Single-trial movement intention and slice coverage; abstract and relevant main text. |
| Griggs et al., 2024, Nat Neurosci | Griggs, Norman, et al. (2024; online 2023). Decoding motor plans using a closed-loop ultrasonic brain–machine interface. | Nat Neurosci 27:196–207 | https://doi.org/10.1038/s41593-023-01500-7 | Original research | Figures 1–3, online closed-loop control, image updates, and training; abstract and relevant main text. |
| Rabut et al., 2024, Sci Transl Med | Rabut et al. (2024). Functional ultrasound imaging of human brain activity through an acoustically transparent cranial window. | Sci Transl Med | https://doi.org/10.1126/scitranslmed.adj3143 | Original research | Adult PMMA acoustic window, task mapping and decoding; abstract and Caltech institutional record. |
| Soloukey et al., 2025, Sci Adv | Soloukey et al. (2025). Mobile human brain imaging using functional ultrasound. | Sci Adv 11:adu9133 | https://doi.org/10.1126/sciadv.adu9133 | Original research | Single-case mobile recording and consistency across months; abstract and official institutional record. |
