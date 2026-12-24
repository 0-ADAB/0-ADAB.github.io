---
publish: true
aliases:
  - Functional ultrasound
  - Functional ultrasound imaging
  - Functional ultrasound neuroimaging
  - fUS
  - fUSI
title: Functional Ultrasound Imaging (fUS)
description: Uses ultrafast ultrasound and highly sensitive Doppler processing to measure blood-flow-related signals in the brain, estimate changes in cerebral blood volume, and study functional activity and BCI decoding through neurovascular coupling.
created: 2026-12-19T06:26:15.108Z
---

# Functional Ultrasound Imaging (fUS)

> **One-sentence introduction:** Functional ultrasound imaging (functional ultrasound, fUS) detects blood-flow-related changes in the brain through ultrafast pulse-echo imaging and highly sensitive power Doppler analysis, indirectly observing functional brain activity through local blood-volume-related signals (Macé et al., 2011, Nat Methods; Macé et al., 2013, IEEE TUFFC; Montaldo et al., 2022, Annu Rev Neurosci).

## Quick understanding

fUS does not directly record neuronal membrane voltage or action potentials. It transmits ultrasound pulses and receives scattered echoes from tissue and blood, obtains signals mainly from moving blood cells through beamforming and tissue clutter suppression, and then uses power Doppler changes to estimate cerebral blood volume changes related to neurovascular coupling.

Its distinguishing feature is the ability, under suitable acoustic access conditions, to perform high-density imaging over a range and depth of brain tissue and obtain functional maps that vary over time. Its main limitations include attenuation and aberration by the adult skull, motion and physiological confounds, and the delay of hemodynamic responses. Therefore, ultrasound transmit frequency, ultrafast image frame rate, Doppler image update rate, and neural control speed are different metrics.

Information chain:

**Acoustic echoes → ultrafast beamformed image sequences → blood-component separation → power Doppler time series → functional effect inference → decoding and feedback.**

## Method goals and applicability conditions

This node takes ultrafast power Doppler fUS used in neural-function research as its main subject. Conventional B-mode ultrasound, transcranial Doppler velocity measurement (TCD), ultrasound localization microscopy (ULM), and low-intensity transcranial focused ultrasound neuromodulation (tFUS) have different observational or interventional goals; the parameters and evidence of the latter cannot be applied directly to fUS.

| Level | Input or prerequisite | Output |
| --- | --- | --- |
| Acoustic access | Probe, coupling medium, appropriate acoustic window, geometry and acoustic parameters | Radiofrequency echoes or demodulated data |
| Ultrafast imaging | Array geometry, transmit angles, propagation-speed model, received data | Complex IQ or other beamformed image sequences |
| Blood-flow detection | Time series, clutter filtering, and noise control | Doppler power or other blood-flow-related quantities |
| Functional analysis | Baseline, task and physiological markers, registration and statistical model | Relative hemodynamic changes and task-effect maps |
| BCI | Calibration trials, features, independent testing, and online feedback | Validated control variables such as movement-intention classes |

Study subjects may include small animals, non-human primates, humans with clinical acoustic windows, or neonates. Different species, skull thickness, available acoustic windows, probe frequency, and tissue-motion conditions substantially affect acquisition. Imaging after craniotomy in adults or through an implanted artificial acoustic window and imaging through an intact adult skull are different technical conditions and must not all be uniformly called completely non-invasive (Montaldo et al., 2022, Annu Rev Neurosci; Rabut et al., 2024, Sci Transl Med).

This node does not provide protocols for craniotomy, window implantation, acoustic therapy, contrast-agent use, or human ultrasound exposure; these require professional approval, equipment, and clinical conditions.

## Basic principles

### 1. Neurovascular coupling and signal meaning

Local neural activity can change energy demand and vascular regulation, producing changes in cerebral blood flow (CBF), cerebral blood volume (CBV), and oxygenation. fUS commonly uses power Doppler to reflect acoustic scattering from moving blood cells, which under certain conditions correlates with local blood volume (Macé et al., 2013, IEEE TUFFC; Montaldo et al., 2022, Annu Rev Neurosci).

CBF, CBV, flow velocity, and oxygenation are different variables. Power Doppler generally does not directly provide absolute CBV (for example mL/100 g), absolute CBF, or blood oxygen saturation. Blood-cell concentration, velocity distribution, vessel orientation, acoustic transmission, filtering, and tissue motion can all affect echo power.

A simplified linear model to illustrate the time course of functional responses:

$$
y(\mathbf r,t)=
[h_{\mathbf r}*a_{\mathbf r}](t)+b(\mathbf r,t)+\epsilon(\mathbf r,t).
$$

$a_{\mathbf r}$ is the unobserved neural-activity-related drive, $h_{\mathbf r}$ is the effective hemodynamic response kernel, $b$ is non-target vascular and systemic physiological components, and $y$ may be the normalized power Doppler change. This model is not a fixed physiological law; responses may vary across brain regions, stimuli, disease states, anesthesia, and behavioral conditions. The peak and delay of hemodynamic responses cannot be predicted directly from the ultrasound transmit interval.

### 2. Pulse-echo, propagation distance, and acoustic resolution

In the simplified case of a uniform speed of sound and monostatic pulse-echo, the axial depth of a scatterer and echo round-trip time $t$ are related by

$$
z=\frac{ct}{2}.
$$

$c$ is the speed of sound (m/s) and $z$ is in m. In real brain tissue and the skull, speed of sound and attenuation are nonuniform, and propagation paths may deviate from a simple straight line, causing position and amplitude errors.

Wavelength is $\lambda=c/f_0$, where $f_0$ is the ultrasound center frequency (Hz). For example, taking an approximate soft-tissue speed of sound of 1540 m/s and a center frequency of 15 MHz gives a wavelength of about 0.103 mm. This is only a dimensional example and does not mean that all directions have a true imaging resolution of 0.103 mm. Axial resolution also depends on effective bandwidth and pulse length; lateral and slice-thickness resolution depend on aperture, beamforming, focus, depth, and array geometry.

With a pulse-echo approximation of ideal bandwidth $B$, the axial resolution scale can be written as $\Delta z\sim c/(2B)$. This is a physical scale estimate; the actual point spread function should be verified by phantoms or independent measurements. Pixel-grid spacing is not the spacing of independently resolvable vessels or neural sources.

### 3. Ultrafast plane-wave imaging and coherent compounding

Conventional focused scanning forms images line by line, whereas ultrafast imaging uses wide-field transmissions such as plane waves so that the received data from one transmission can be used to reconstruct a relatively large region. For array received signals $s_m(t)$, a delay-and-sum model can be written as:

$$
u_\theta(\mathbf r)=\sum_{m=1}^{M}
w_m(\mathbf r)\,
s_m\left(\tau_\theta^{tx}(\mathbf r)+\tau_m^{rx}(\mathbf r)\right).
$$

$\theta$ is the transmit direction, $m$ is the receiving-element index, $\tau^{tx}$ and $\tau^{rx}$ are transmit and return times determined by the propagation model (s), and $w_m$ is a weight. Real implementations also involve sampling interpolation, demodulation, dynamic aperture, phase, and device calibration.

Beamformed results from multiple transmit angles can be coherently compounded:

$$
u(\mathbf r)=\sum_{\theta\in\Theta}a_\theta u_\theta(\mathbf r).
$$

Compounding can improve image quality and blood-flow detection sensitivity but requires multiple transmit events. The theoretical study by Macé et al. noted that the sensitivity gain of ultrafast micro-Doppler (μDoppler) is related to multi-angle echo compounding and averaging over many temporal samples (Macé et al., 2013, IEEE TUFFC).

Distinctions are needed among:

- Ultrasound center frequency (MHz): the acoustic carrier frequency.
- Pulse repetition frequency (PRF, Hz): the repetition rate of transmit events.
- Compound frame rate (Hz): the rate of completing one multi-angle image compounding.
- Doppler integration window (s): the time span used to estimate one blood-flow power value.
- Functional-map update rate (Hz): the output rate of successive power Doppler maps.
- Effective functional response time and BCI latency (s): also include blood-flow response, algorithms, feedback, and other processes.

Assuming a PRF of 5000 Hz, five transmits per compound frame, and no other overhead, the compound frame rate is 1000 Hz; if 400 frames are used to estimate one power map, the single integration window is 0.4 s. With no overlap and no gaps, at most about 2.5 maps/s are output. Sliding windows can increase the update rate but cannot provide the same number of independent functional observations. These are calculation examples, not a specific device or study configuration.

### 4. Doppler frequency shift and power Doppler

Under monostatic, low-velocity, and simple propagation conditions, the Doppler shift of a moving scatterer is approximately

$$
f_D=\frac{2 f_0 v\cos\alpha}{c}.
$$

$v$ is velocity (m/s), $\alpha$ is the angle between the beam direction and motion direction, and $f_D$ is in Hz. The sign of the frequency shift depends on the direction convention; this model can only estimate the velocity component along the beam direction, and flow nearly perpendicular to the beam has a small frequency shift. Multi-angle imaging, complex flow, and scattering distributions make actual interpretation more complicated.

Power Doppler does not directly use frequency shift to calculate velocity; instead it estimates the echo power of the blood-flow component. For the filtered complex IQ signal $u_b(\mathbf r,n)$, one may use

$$
PD(\mathbf r,t)=\frac{1}{N}\sum_{n=1}^{N}
|u_b(\mathbf r,n)|^2.
$$

$N$ is the number of valid frames in the time window; output units depend on IQ calibration and implementation and may be arbitrary power units. Some implementations use summation rather than averaging; if window length varies, the corresponding normalization convention must be maintained. The normalized functional change can be expressed as

$$
\Delta PD(\mathbf r,t)/PD_0(\mathbf r)
=\frac{PD(\mathbf r,t)-PD_0(\mathbf r)}{PD_0(\mathbf r)}.
$$

When blood-cell scattering properties, system gain, acoustic transmission, and sensitivity to the target velocity range are relatively stable, this change can serve as a proxy for CBV changes. Percentage PD cannot be directly equated with the same percentage of neural activity or absolute blood volume. Filtering of low flow velocities, changes in the noise floor, and saturation can break this approximation (Macé et al., 2011, Nat Methods; Macé et al., 2013, IEEE TUFFC).

### 5. Tissue clutter suppression and SVD

Echoes from tissue, skull, and other strong scatterers are usually much stronger than blood-flow echoes from small vessels. Amplitude alone cannot reliably identify blood flow. Conventional temporal high-pass filtering relies on spectral differences between tissue and blood flow; slow flow may overlap with tissue motion.

Demené et al. proposed spatiotemporal singular value decomposition (SVD) clutter filtering for ultrafast data. Arrange spatial pixels and time as a matrix $X\in\mathbb C^{P\times N}$:

$$
X=U\Sigma V^\mathsf H
=\sum_{k=1}^{\min(P,N)}\sigma_k\mathbf u_k\mathbf v_k^\mathsf H.
$$

Strong and highly coherent tissue motion is often concentrated in a subset of large-singular-value components, while blood flow and other components can exhibit different spatiotemporal coherence. Define the retained mode set $\mathcal K$:

$$
X_b=\sum_{k\in\mathcal K}
\sigma_k\mathbf u_k\mathbf v_k^\mathsf H.
$$

Then compute the power map from $X_b$. In practice, the retained range can be determined from the singular-value spectrum, spatial similarity, noise, and motion conditions. Not all low-rank components belong to tissue, and not all intermediate components belong to blood flow; blood flow and tissue motion can overlap spectrally. Overly strong filtering removes slow blood flow, while overly weak filtering leaves clutter. High-rank noise must also be considered.

The flow-phantom results of (Demené et al., 2015, IEEE TMI) reported that under tissue motion of 1–10 mm/s and axial blood flow as low as 2.6 mm/s, SVD filtering improved contrast-to-noise performance relative to conventional filtering. This value is a validation condition for a specific phantom and does not mean that all devices can reliably measure 2.6 mm/s or all cerebral microvessels.

### 6. Functional maps, spatial registration, and statistical inference

Fit a task model for each pixel or region of interest (ROI), for example:

$$
y_t=\sum_j\beta_j x_{j,t}
+\sum_k\gamma_k p_{k,t}+D_t\alpha+e_t.
$$

$x_j$ are task time courses or regressors convolved with a hemodynamic response kernel, $p_k$ are covariates such as respiration, cardiac activity, and motion, and $D$ is a slow-drift term. $\beta_j$ represents the task effect under the specified model, not the local neural firing rate. Temporal correlation, spatial multiple comparisons, and model assumptions must be handled; adjacent pixels in the same brain region are usually not independent biological samples.

Two-dimensional fUS also requires distinguishing in-plane resolution from slice thickness. When multiplane scans reconstruct three-dimensional functional brain maps, planes may be acquired at different times, so synchronous whole-brain observation cannot be assumed. Volumetric imaging technologies such as matrix arrays can change this limitation but should be validated separately according to the actual acquisition and reconstruction configuration.

## Implementation workflow and key parameters

### 1. Acquisition design and acoustic access

1. Specify the target brain region, experimental subject, acoustic access conditions, task, and independent controls. Check whether the premises differ: intact skull, thin skull, clinical craniotomy, artificial acoustic window, or neonatal natural fontanelle.
2. Select the array and imaging mode according to a validated system; save probe position, orientation, imaging range, and acoustic parameters.
3. Register the acquisition plane or volume with individual anatomy, vascular maps, and necessary imaging; save cross-session coordinates and plane relocalization records.
4. Synchronize ultrasound transmission, image timestamps, task, actual behavior, respiration, and cardiovascular information. Check for desynchronization, dropped frames, acoustic coupling, and relative probe motion.
5. Save raw RF/IQ (if the system allows), pre- and post-processing images, filter parameters, and task annotations; if only PD maps are saved, explicitly state which processing steps cannot be recomputed.

### 2. Key acquisition parameters and units

| Category | Information to record |
| --- | --- |
| Probe | Type, element count, center frequency (MHz), bandwidth, array geometry |
| Acoustic access | Coupling conditions, skull/window status, imaging depth and orientation |
| Transmission | PRF (Hz), angles and count, pulses and actual acoustic exposure parameters |
| Beamforming | Speed-of-sound model, receive weights, aperture, grid, compounding method |
| Spatial measurement | Field of view (mm), pixel scale, actual resolution validation, slice thickness |
| Doppler | IQ frame rate, time window, window overlap, SVD order/selection rule, noise handling |
| Functional statistics | PD baseline, regression model, task timing, ROI, synchronization and motion handling |
| BCI | Calibration and test separation, image update rate, window, classifier, feedback and latency |

A 15 MHz probe or 100 μm grid used in another study cannot be adopted directly as a setting for intact adult skull conditions. Frequency, penetration, resolution, blood-flow sensitivity, and acoustic exposure involve condition-dependent trade-offs. Specific human MI, TI, acoustic pressure, and thermal safety parameters require equipment, applicable standards, and complete exposure assessment; the full standards were not verified in this round, so no unverified limits are provided.

### 3. Functional data processing workflow

| Step | Key points |
| --- | --- |
| Beamforming | Specify RF/IQ and coordinate conventions; retain velocity model and transmit sequence |
| Motion and clutter | Identify tissue/probe motion; perform SVD or other filtering according to actual conditions; record excluded segments |
| PD computation | Save integration window, power normalization, and noise-floor estimate |
| Baseline and drift | Record baseline timing; avoid abnormal percentage changes caused by a low baseline |
| Spatial alignment | Align functional maps, anatomy, and cross-session images; retain transforms and valid overlap regions |
| Functional validation | Control tasks, independent physiological data, statistical significance, and repeatability |
| Online decoding | Use causal windows and real-time processing; fix the model or update it according to training rules |

Ultrasound image motion correction, SVD, and sliding windows may all use data from adjacent time points. When offline analysis uses whole-recording decomposition or bidirectional filtering, a causal implementation must be revalidated before claiming online performance.

## Performance evaluation and quality control

### 1. Distinguish physical resolution, functional resolution, and control speed

| Level | Metrics | Not sufficient to prove |
| --- | --- | --- |
| Acoustic image | Axial/lateral/slice-thickness point spread function, grid, depth | Neural-source localization accuracy |
| Blood-flow detection | Minimum detectable flow velocity, contrast-to-noise, stability and residual clutter | Absolute CBV or neural firing rate |
| Functional imaging | PD task effect, response timing, independent validation, repeatability | Unique causal attribution to neural activity |
| BCI | Independent-trial classification, target selection, latency, false triggers, cross-session | An equal number of independent continuous control degrees of freedom |
| Translation | Acoustic-window applicability, long-term safety, available time, user burden | Proven clinical effectiveness |

For example, if contrast-to-noise ratio (CNR) is reported, the definitions of target and background regions, the means and noise variances used, and the linear/dB convention must be specified. For blood-flow phantoms, the true velocity, blood-mimicking medium, probe frequency, and tissue motion should also be recorded; a single smallest visible vessel is not the resolution limit under all conditions.

### 2. Validation of neurovascular coupling and physiological confounds

Motor tasks may simultaneously change brain activity, heart rate, blood pressure, respiration, and tissue position; systemic physiological changes can produce task-synchronized blood-flow maps. Cerebrovascular disease, abnormal neurovascular coupling, and anesthesia may also alter response amplitude and timing.

Behavioral and physiological monitoring information should be saved, and neural interpretation should be evaluated using control tasks, region-specific responses, and independent electrophysiological or other functional evidence. Prominent vascular structure does not mean that the corresponding pixel undergoes neural activation; vascular drainage and dilation may also cause functional responses to deviate from the neural source location. Correlations arising from shared blood flow or systemic physiological changes cannot be directly interpreted as neural functional connectivity.

### 3. Independent evaluation of BCI

Task labels from offline data can be used for training, but the target direction or correct answer must not leak during online control. If image windows of different trials overlap, share baselines, or are strongly correlated within the same session, appropriate session- or trial-level validation should be used.

The chance level, class distribution, actual success rate, errors/timeouts, number of training trials, feedback rules, and end-to-end latency should be reported together. With eight balanced discrete directions and no rejection, random guessing accuracy is 12.5%; this is not an error metric for continuous two-dimensional movement, nor does it represent eight continuous control degrees of freedom.

Total online latency can be decomposed as

$$
T_{\rm total}=T_{\rm physiological}
+T_{\rm acquisition}+T_{\rm processing}
+T_{\rm decision}+T_{\rm feedback}.
$$

Steps may partially overlap and should be measured directly on a common clock. Hemodynamic delay, power-map integration window, and image transmission/processing time cannot be double-counted, nor should only the fastest component be reported.

## Relationship to brain–computer interfaces

### Single-trial decoding and online closed loop

fUS can provide spatially distributed hemodynamic features supporting classification of movement plans, directions, or task states. For functional regions such as posterior parietal cortex, relative PD or low-dimensional representations of image pixels/ROIs can serve as inputs and be mapped by a classifier to discrete commands:

$$
\hat c_t=f_\theta(\mathbf z_t).
$$

$\mathbf z_t$ is the image feature available at decision time, and $\theta$ are calibrated model parameters. Task-effect localization, offline classification, online feedback control, and daily assistive function are four distinct levels of evidence.

The 2021 study by Norman et al. provided evidence for single-trial movement-intention decoding; Griggs, Norman, et al. in 2024 further achieved online closed-loop control in non-human primates, supporting control of up to eight discrete movement directions (Norman et al., 2021, Neuron; Griggs et al., 2024, Nat Neurosci).

### Cross-session stability

fUS functional maps have spatial structure, so cross-session image registration may allow an existing decoder to be applied to subsequent recordings. Vascular anatomy stability, imaging-plane repeatability, neurovascular coupling stability, feature-distribution stability, and decoder stability should be distinguished. Griggs et al. reported that image alignment supported cross-session pretrained decoding; this cannot be directly generalized to all subjects or different acoustic windows.

### Human translation

Human fUS through acoustic windows already has imaging and task-study evidence, but using an artificial cranial window itself involves an existing or newly performed clinical intervention. Scanning through a window from outside the skin is not the same as non-invasive BCI through an intact skull. Animal closed-loop results, human functional imaging, and long-term human assistive-control efficacy must be verified separately.

## Representative studies and reproduction information

### 1. Establishment of fUS and signal mechanisms

(Macé et al., 2011, Nat Methods) proposed detecting instantaneous cerebral blood volume changes with ultrafast plane-wave ultrasound, demonstrating whisker-stimulation-related cortical and thalamic responses and images related to epileptiform activity propagation in rats. A specific supplementary video presented by the publisher used fUS acquisition once every 3 s; that timing belongs to the experiment shown and is not an inherent update rate of all fUS imaging.

(Macé et al., 2013, IEEE TUFFC) further described the theoretical mechanism of highly sensitive μDoppler, including contributions of coherent compounding and temporal averaging. The official abstracts and accessible experimental descriptions of the two papers were verified; the complete acoustic model was not recomputed, nor were all 2011 spatial/temporal resolution parameters checked item by item.

### 2. Original SVD filtering method

(Demené et al., 2015, IEEE TMI) exploited differences in spatiotemporal coherence between tissue and blood motion to study SVD clutter suppression and phantom validation. This supports the SVD method and phantom velocity conditions in this node; all experimental CNR values were not verified item by item, and no claim is made that it outperforms temporal high-pass filtering in every situation.

### 3. Single-trial decoding in non-human primates

(Norman et al., 2021, Neuron): the study used fUS to record non-human primate brain activity during motor tasks and explored single-trial movement-intention decoding from task-related regions such as posterior parietal cortex, including left/right direction, hand/eye effectors, and task state. The study is an important prerequisite toward closed-loop control and cannot have all its results renamed as actual online neural control.

Official abstracts, searchable author manuscripts, and descriptions related to Fig. 5 were verified; sample denominators across tasks and effectors, trial-by-trial accuracy, and training timing still require full review, and no unverified unified accuracy is reported.

### 4. Online closed-loop ultrasound BCI in macaques

(Griggs et al., 2024, Nat Neurosci): published online in 2023 and in the 2024 volume/issue; two rhesus macaques, posterior parietal fUS data streams, including eye and hand movement tasks. Online closed-loop experiments achieved control of up to eight movement directions and tested cross-session pretrained decoding.

| Parameter or result | Experimental condition reported in the original |
| --- | --- |
| Imaging field of view | 12.8 mm wide, 16 mm deep |
| Imaging spatial metrics | 100×100 μm in plane, slice thickness about 400 μm |
| Real-time functional-map system | 2 Hz |
| Partial system latency | About 800 ms from the end of the ultrasound pulse sequence to arrival of the beamformed image in MATLAB |
| Control tasks | Two-direction discrete tasks and extension to eight directions |
| Online two-direction evidence | The paper reports that cumulative accuracy at the end of online closed-loop recording sessions reached one-sided binomial-test significance (P<0.05) for monkey P 2/2 and monkey L 1/1; this is not equivalent to success rate across all eight-direction sessions |

The 800 ms is a partial latency in a specific system processing chain and excludes the full physiological response and user-control process. The 100×100 μm is the in-plane spatial metric reported in the article and cannot be interpreted as an equivalent neural-source localization error. Eight-direction control consists of discrete classes, not eight independent continuous degrees of freedom.

The official Nature Neuroscience abstract and searchable full text (Methods, Results, and relevant figures/results) were verified. All session results, confidence intervals, and pretrained model configurations were not recomputed item by item. Original entry: <https://doi.org/10.1038/s41593-023-01500-7>; specific data and code versions require further checking, and independent reproduction is not claimed.

### 5. Intraoperative human functional imaging

(Imbault et al., 2017, Sci Rep) used acoustic access created by clinical surgery to perform functional ultrasound imaging in adult brain tissue after craniotomy and dural opening. The study supports human functional mapping and intraoperative mapping potential; it is not non-invasive imaging through an intact skull or a long-term BCI trial. The official abstract and accessible full-text Methods were verified; patient-by-patient tasks, errors relative to electrical-stimulation mapping, and all statistics are as given in the original text.

### 6. Human artificial acoustic windows and public data

(Rabut et al., 2024, Sci Transl Med): in one adult requiring cranial reconstruction after trauma, an experimentally evaluated acoustically transparent polymer cranial window was used to perform functional ultrasound through the window. The official abstract reports high-resolution imaging of about 200 μm; this is a single-case proof of concept under an artificial window and does not mean that imaging through an intact skull has the same performance.

The authors' data repository <https://data.caltech.edu/records/f3y3k-em558> provides a data entry point for the project and describes cortical mapping and decoding related to finger movement. The official paper identity, abstract, and authors' data repository were verified; the data were not downloaded, nor was the correspondence of all parameters between the final published version and the older-title version used by the repository verified. Specific classification accuracy, long-term window safety, free-movement conditions, and complete clinical follow-up are not filled in with unverified values in this node.

## Applicability limits and failure conditions

- **Acoustic access:** Adult skull attenuation and aberrations caused by nonuniform speed of sound limit high-frequency ultrasound. Different acoustic-window conditions must not be conflated; avoid describing a procedure that requires no direct puncture of brain parenchyma as completely non-invasive.
- **Indirect physiological observation:** fUS measures blood-flow-related echoes; task responses are affected by neurovascular coupling, vascular structure, systemic physiology, and pathology, and are not instantaneous electrophysiological recordings.
- **Clutter and motion:** Tissue motion and slow blood-flow components may overlap; inappropriate SVD order, signal saturation, loss of acoustic coupling, or focal-plane movement can make functional maps unreliable.
- **Spatiotemporal trade-offs:** Increasing the number of angles, power-estimation window length, or volume coverage may increase data and processing burden; ultrafast beamforming cannot eliminate physiological time delays.
- **Spatial attribution:** Vascular distribution, drainage, finite slice thickness, and spatial registration errors limit interpretation of neural-source locations.
- **BCI evidence:** Offline decoding, macaque closed loop, and human artificial-window functional imaging cannot yet substitute for one another; no single animal or single-person experiment is used to claim general human clinical efficacy.
- **Safety:** Absence of obvious immediate imaging abnormalities does not demonstrate the safety of long-term acoustic exposure or of an acoustic window; device- and clinically specific validation is required.

To be supplemented: independent imaging benchmarks and correction methods under intact adult skull conditions, specific version clauses of acoustic-exposure standards, quantitative calibration of neurovascular coupling across populations, complete reproduction of real-time closed-loop sessions, and long-term human functional control. The search also found a 2026 preprint on motor-effector mapping through a human acoustic window (<https://pubmed.ncbi.nlm.nih.gov/42465470/>); its formal publication status and complete methods have not been verified and it is not used for definitive performance claims.

## Related nodes

Functional near-infrared spectroscopy (both involve neurovascular coupling, but the actual observables differ); calcium imaging and optical voltage recording (optical observations related to cellular activity and voltage); electrode localization and image registration (conceptually related to spatial alignment); EEG source localization (an electrophysiological inverse problem, different from hemodynamic functional maps). Archive names and whole-library links are unconfirmed, so plain-text associations are retained for now.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Macé et al., 2011, Nat Methods) | Macé E et al. Functional ultrasound imaging of the brain | 8:662–664 | <https://doi.org/10.1038/nmeth.1641> | Original research | Publisher abstract and supplementary video description; rat functional imaging and blood-volume changes |
| (Macé et al., 2013, IEEE TUFFC) | Macé E et al. Functional ultrasound imaging of the brain: theory and basic principles | 2013 | <https://doi.org/10.1109/TUFFC.2013.2592> | Method and theory research | Abstract; ultrafast compounding, signal averaging, and micro-Doppler sensitivity; not recomputed |
| (Montaldo et al., 2022, Annu Rev Neurosci) | Montaldo G, Urban A, Macé E. Functional Ultrasound Neuroimaging | 45, 2022 | <https://doi.org/10.1146/annurev-neuro-111020-100706> | Professional review | Abstract and publisher-accessible content; CBV proxy, species, and application scope |
| (Demené et al., 2015, IEEE TMI) | Demené C et al. Spatiotemporal Clutter Filtering of Ultrafast Ultrasound Data Highly Increases Doppler and fUltrasound Sensitivity | 34, 2015 | <https://doi.org/10.1109/TMI.2015.2428634> | Original method study | Abstract; SVD, phantom velocities, and contrast-to-noise; not a universal sensitivity threshold |
| (Norman et al., 2021, Neuron) | Norman SL et al. Single-trial decoding of movement intentions using functional ultrasound neuroimaging | 109:1554–1566.e4 | <https://doi.org/10.1016/j.neuron.2021.03.003> | Original non-human primate study | Abstract and searchable full text/manuscript; single-trial movement intention, not complete closed-loop validation |
| (Griggs et al., 2024, Nat Neurosci) | Griggs WS, Norman SL, Deffieux T et al. Decoding motor plans using a closed-loop ultrasonic brain–machine interface | 27:196–207; published online 2023 | <https://doi.org/10.1038/s41593-023-01500-7> | Original non-human primate closed-loop study | Abstract and searchable Methods/Results; two macaques, field of view, 2 Hz, partial latency, eight directions |
| (Imbault et al., 2017, Sci Rep) | Imbault M, Chauvet D, Gennisson JL, Capelle L, Tanter M. Intraoperative Functional Ultrasound Imaging of Human Brain Activity | 2017 | <https://doi.org/10.1038/s41598-017-06474-8> | Original human study | Abstract and searchable Methods; intraoperative craniotomy window conditions, not chronic control |
| (Rabut et al., 2024, Sci Transl Med) | Rabut C et al. Functional ultrasound imaging of human brain activity through an acoustically transparent cranial window | 16(749):eadj3143 | <https://doi.org/10.1126/scitranslmed.adj3143> | Original human proof-of-concept study | Official abstract and authors' data repository; one patient with cranial reconstruction, about 200 μm imaging; not rerun |
