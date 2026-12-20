---
publish: true
aliases:
  - SSVEP frequency-phase coding paradigm
  - SSVEP frequency and phase coding
  - Joint frequency-phase modulation paradigm
  - Joint frequency-phase modulation (JFPM)
title: SSVEP Frequency-Phase Encoding Paradigm
description: Marks candidate targets through the frequency, initial phase, or joint encoding of periodic visual stimuli, and decodes user selection using the spectral and temporal structure of steady-state visually evoked potentials.
created: 2026-12-18T18:33:59.653Z
---

# SSVEP Frequency-Phase Encoding Paradigm

> **In one sentence:** The steady-state visual evoked potential (SSVEP) frequency-phase encoding paradigm assigns frequency and phase markers of periodic visual stimuli to candidate targets and infers the user's choice from the frequency- and phase-related structure of visually evoked EEG. (Norcia et al., 2015, J Vis; Chen et al., 2015, PNAS)

## Quick Understanding

Several selectable targets are presented simultaneously on a display, each changing brightness at a specified frequency and initial phase. The user gazes at the target they wish to select; the system records visually related EEG, compares it with the frequency reference signals or calibration templates of the candidates, and outputs the item with the highest score that meets the decision criteria.

For example, when two targets both flicker at 10 Hz but with different initial phases, comparing 10 Hz power alone cannot reliably distinguish them; the phase difference can be exploited only when stimulus and EEG timing are aligned, the phase representation is stable, and the decoder preserves phase information. Joint frequency-phase encoding can also introduce phase differences between targets at different frequencies, improving template discriminability in short time windows. (Norcia et al., 2015, J Vis; Nakanishi et al., 2015, PLoS One; Chen et al., 2015, PNAS)

## Method Objectives and Applicability

### Inputs, Outputs, and Scope

This node covers frequency encoding, phase encoding, and joint frequency-phase modulation (JFPM), focusing on discrete target selection from scalp electroencephalography (EEG). The complete neural mechanism of the SSVEP signal, visual display specifications, and named speller implementations are maintained by their respective nodes.

| Item | Condition or output |
| --- | --- |
| Stimulus input | Candidate set with each candidate's frequency, phase, brightness waveform, position, and actual presentation time |
| Neural input | EEG synchronized with the stimuli, often emphasizing occipital and parieto-occipital areas |
| Task prerequisite | Participants can identify the targets and perform the selection with the gaze/attention manner required by the protocol |
| Decoding output | Target-related scores, target identity, control commands; rejection or no-selection allowed as needed |
| System prerequisite | Stimulus waveforms reproducible, event timing alignable with EEG; targets sufficiently separable under actual neural responses and noise |

Targets are not required to have unique frequencies; if the same frequency with different phases is used, references and discrimination methods that preserve the phase difference must be adopted. Merely having periodic stimuli or a measurable SSVEP does not mean a usable BCI has been implemented.

### Boundaries with Adjacent Paradigms

| Paradigm | Basis for target discrimination |
| --- | --- |
| SSVEP frequency encoding | Frequency and harmonic structure of periodic visual stimuli |
| SSVEP phase encoding | Differences in phase-locked responses at the same or related frequencies |
| JFPM | Joint assignment of frequency and phase, recognized by a corresponding decoder |
| c-VEP | Broadband temporal structure arising from a code sequence or its time shifts, usually using code-correlation templates |
| P300 stimulus selection | ERP differences between target and non-target events and stimulus-group membership |

The repeating code of c-VEP can itself form a periodic signal and produce discrete spectral lines, so classification cannot be based merely on whether peaks exist in the spectrum. The difference between the two approaches lies mainly in stimulus encoding and the discriminative information used for selection. (Norcia et al., 2015, J Vis; Wei et al., 2016, PLoS One)

## Basic Principles

### Periodic Stimuli, Harmonics, and Phase

Sustained periodic visual stimulation can produce visually evoked responses related to the stimulus period. The response can contain the fundamental frequency and its integer-multiple harmonics; the amplitude and phase of components are affected by the stimulus, the visual system, and measurement conditions; harmonics reflect waveform structure and do not necessarily arise from independent neural sources. (Norcia et al., 2015, J Vis)

For a channel recording while attending to target $k$, an approximate harmonic model can be written as:

$$
x_c(t)=\sum_{h=1}^{H} A_{c,h,k}
\cos(2\pi h f_k t+\theta_{c,h,k})+\varepsilon_c(t)
$$

$f_k$ is the stimulus frequency (Hz), $h$ is the harmonic order, $H$ is the number of orders retained in the model, $t$ is seconds relative to a common stimulus onset, $A$ is EEG amplitude (e.g. μV), $\theta$ is response phase (rad), and $\varepsilon$ represents unmodeled activity and noise. This expression is an approximate model of the steady-state periodic component; it does not require the real response to be stable from stimulus onset nor the amplitude to be strictly constant throughout the trial.

If, near a fixed frequency, the neural and device responses are simplified as a delay $\tau$ (s) and a fixed phase offset $\psi_h$, with stimulus phase $\phi_k$, one can write:

$$
\theta_{c,h,k}\approx h\phi_k-2\pi h f_k\tau+\psi_{c,h,k}\pmod {2\pi}
$$

This is a delay model; real neural systems can exhibit frequency dependence, nonlinearity, and multiple contributing sources. Absolute EEG phase cannot be interpreted directly as a single neural conduction time, nor can latency be uniquely determined from phase difference (there is periodic ambiguity). (Norcia et al., 2015, J Vis; Chen et al., 2015, PNAS)

### Frame Sampling and Frequency-Phase Encoding

Let the display refresh rate be $F_r$ (Hz) and the time of frame $n$ be approximately $n/F_r$. The sampled sinusoidal brightness can be written as:

$$
u_k[n]=\frac12\left[1+\sin\left(2\pi f_k\frac{n}{F_r}+\phi_k\right)\right]
$$

$u_k[n]\in[0,1]$ is the ideal normalized brightness command, $n$ starts from zero, and $\phi_k$ is the initial phase. Sine/cosine forms differ by a fixed phase, which is acceptable as long as calibration and testing are consistent. Actual light intensity also depends on display grayscale transfer, refresh timing, pixel response, and background conditions.

Flicker with a fixed integer-frame period conveniently yields only certain frequencies; sampling a sinusoid frame by frame allows more flexible frequencies within the range permitted by the refresh rate. For example, at $F_r=60$ Hz and $f=8.2$ Hz each sinusoidal cycle is about 7.317 frames, but there is no need to round it to a fixed 7-frame period. The display's actual output is frame-hold/dynamic response, so the waveform still needs to be measured.

In an ideal single-sinusoid setting with uniform sampling, $0<f<F_r/2$ avoids direct sampling aliasing of the fundamental; this does not mean that visual comfort, harmonics, or display devices are unconstrained. EEG sampling rate and display refresh rate are different parameters and cannot substitute for each other. (Chen et al., 2015, PNAS; Nakanishi et al., 2015, PLoS One)

### Encoding Design and Short-Window Separability

JFPM can be set according to the target index $k=0,\ldots,N-1$ as:

$$
f_k=f_0+k\Delta f,\qquad \phi_k=\phi_0+k\Delta\phi\pmod{2\pi}
$$

$\Delta f$ is in Hz and $\Delta\phi$ is in rad. Actual layouts may use different target orders, but the encoding table must correspond one-to-one with screen positions and event labels.

The normalized inner product of two ideal complex sinusoidal references over the observation window $[0,T]$ is:

$$
\frac1T\int_0^T e^{i[2\pi(f_j-f_k)t+\phi_j-\phi_k]}\,dt
=e^{i[\pi(f_j-f_k)T+\phi_j-\phi_k]}
\operatorname{sinc}((f_j-f_k)T)
$$

where $\operatorname{sinc}(a)=\sin(\pi a)/(\pi a)$, with the continuous limit 1 at zero. After taking the modulus, the result is independent of the initial phase difference. Therefore, if the decoder uses only the phase-invariant correlation magnitude, the extra phase does not necessarily confer separability. Only if signed temporal correlation structure or appropriate phase constraints are retained can the phase difference affect discrimination.

This formula is a direct integration of ideal reference signals, not a model of EEG classification accuracy; harmonics, nonlinearity, spatial features, and noise of real EEG are not included. Taking $\Delta f=0.2$ Hz and $T=0.5$ s as an example, $|\operatorname{sinc}(0.1)|\approx0.984$, indicating that pure frequency references over such a short window are highly correlated. This does not justify asserting that a model with known frequencies cannot identify targets in short windows, nor can the FFT $1/T$ grid spacing be used as the absolute frequency-resolution limit for all decoding methods. (Chen et al., 2015, PNAS; Nakanishi et al., 2015, PLoS One)

### Why Standard CCA Alone Cannot Distinguish Same-Frequency Phase

The frequency references for canonical correlation analysis (CCA) can be constructed from sine–cosine pairs:

$$
Y_k=\begin{bmatrix}
\sin(2\pi f_k t_1)&\cdots&\sin(2\pi f_k t_T)\\
\cos(2\pi f_k t_1)&\cdots&\cos(2\pi f_k t_T)\\
\vdots&&\vdots\\
\sin(2\pi H f_k t_1)&\cdots&\sin(2\pi H f_k t_T)\\
\cos(2\pi H f_k t_1)&\cdots&\cos(2\pi H f_k t_T)
\end{bmatrix}
$$

In this expression the subscript $T$ denotes the total number of sample points (distinct from the observation duration in seconds in the previous section); $X\in\mathbb R^{C\times T}$ is the EEG in the same window, and the reference matrix has dimensions $2H\times T$. After mean removal, CCA computes:

$$
\rho_k=\max_{w,v}\frac{w^\top XY_k^\top v}
{\sqrt{w^\top XX^\top w}\sqrt{v^\top Y_kY_k^\top v}}
$$

With nonzero variance and, typically, no additional constraints on the reference coefficients, $\rho_k$ is the maximum canonical correlation coefficient; frequency classification can take $\arg\max_k\rho_k$. (Nakanishi et al., 2015, PLoS One)

If the same phase $\alpha$ is added to each sine–cosine pair at the same frequency:

$$
\begin{bmatrix}\sin(\omega t+\alpha)\\ \cos(\omega t+\alpha)\end{bmatrix}
=
\begin{bmatrix}\cos\alpha&\sin\alpha\\-\sin\alpha&\cos\alpha\end{bmatrix}
\begin{bmatrix}\sin(\omega t)\\ \cos(\omega t)\end{bmatrix}
$$

This transformation is an invertible orthogonal rotation that does not change the reference row space. The CCA reference coefficients can absorb this rotation; the same applies to each harmonic order. Therefore, complete sine–cosine references with the same frequency and same set of harmonics but differing only in phase yield the same maximum correlation score under standard unconstrained CCA (apart from numerical error). Even inserting the phase parameter directly into a standard CCA reference does not solve this problem.

This is a mathematical invariance following from the definition of standard CCA, not a denial of all phase-constrained CCA, template CCA, or time-domain correlation methods. The comparison by Nakanishi et al. explicitly notes that the combined method uses correlation analysis between test data and individual templates after CCA to exploit the phase difference. (Nakanishi et al., 2015, PLoS One)

### Phase-Sensitive Templates and Other Recognition Methods

Multiple EEG recordings are calibrated for each target to form a template $\bar X_k$. Taking a fixed spatial filter $w$ as an example, the signed correlation after mean removal can be computed as:

$$
r_k=\operatorname{corr}(w^\top X,w^\top\bar X_k)
$$

Under conditions of time alignment, spatial filtering, and consistent polarity, not taking the absolute value or an arbitrary maximum over time shifts preserves phase-discriminative information; if the best circular shift is searched for arbitrarily, the difference used for encoding may be eliminated. Practical implementations can use multiple spatial filters, multiple correlation features, harmonic constraints, or filter-bank scoring; correlation coefficients do not automatically carry posterior-probability meaning.

| Method | Main information | Notes |
| --- | --- | --- |
| Power spectrum / FFT | Fundamental and harmonic power | Does not preserve absolute phase |
| Standard CCA | Frequency–harmonic subspace | Unconstrained sine–cosine pairs cannot directly distinguish same-frequency phase |
| Individual-template CCA and combined correlation | Calibrated responses, spatial and temporal structure | Whether phase is preserved depends on the scoring method |
| Phase-constrained references | Known stimulus and estimated neural phase | Dependence on delay, clock, and calibration |
| Filter-bank / multi-harmonic methods | Fusion of evidence across frequency bands | Weights, harmonic upper limit, and target conflicts must be validated |

(Nakanishi et al., 2015, PLoS One; Chen et al., 2015, PNAS)

## Implementation Workflow and Key Parameters

### Stimulus and Data Acquisition

1. Define the number of candidates, target positions, and frequency–phase mapping; save the complete encoding table and index.
2. Generate the frame sequence according to the actual device refresh rate, controlling brightness range, contrast, area, spacing, and stimulus duration.
3. Verify actual light output and trigger timing. Independent measurements such as a photodiode are recommended to detect first-frame delay, dropped frames, and timing differences between screen regions.
4. Acquire EEG and events synchronously. Prioritize visually related channels, and save sampling, reference, bad channels, filtering, and stimulus clock; record EOG or eye tracking as needed.
5. Calibrate with known targets; if calibration-free frequency identification is used, specify how references are generated and whether phase information is actually used.
6. Select the analysis window relative to stimulus onset; if visual latency is considered, use the same rule for training and testing, and never select the window based on test ground truth.
7. Compute scores for all candidates and output; online systems additionally set up stopping, idle, rejection, and error-correction mechanisms, and record actual selection time.

(Chen et al., 2015, PNAS; Nakanishi et al., 2015, PLoS One)

### Timing Synchronization Error and Phase Budget

If there is a time offset $\delta t$ in the trigger or analysis window, the phase deviation at the ideal frequency $hf$ is:

$$
|\delta\theta|=2\pi h f|\delta t|
$$

For example, a 15 Hz fundamental with a 10 ms time offset corresponds to $0.3\pi$ rad (54°); the second harmonic corresponds to 108°. This is a mathematical conversion, not measured jitter of any device. For a 60 Hz display, one frame is about 16.67 ms; a dropped frame may change the entire stimulus sequence rather than merely adding a fixed phase. Fixed delay, random jitter, drift, and lost frames need to be recorded separately.

If the frequency is the same and the phase interval is $\Delta\phi$, the boundary for ideal nearest-phase classification is at the midpoint between adjacent phases; even without noise, an uncorrected phase deviation exceeding half the interval can change the decision. The real usable error budget also depends on the model, amplitude, noise, and harmonics, and the half-interval should not be taken directly as a clinical safety threshold.

### Parameters and Their Roles

| Parameter | Units and recording requirement | Main trade-off |
| --- | --- | --- |
| Refresh rate and frame sequence | Hz, frame numbers, actual presentation times | Frequency implementation and phase stability |
| Stimulus frequency and spacing | Hz | SSVEP strength, neighboring-target discrimination, and harmonic overlap |
| Initial phase and spacing | rad or degrees, common phase origin | Same-frequency or short-window joint discrimination; timing-synchronization requirements |
| Visual attributes | Brightness, contrast, visual angle, spacing, color | Response quality, adjacent interference, and comfort |
| Recording and analysis window | EEG sampling Hz, start/duration s | Signal-to-noise ratio, waiting time |
| Harmonics and sub-bands | Harmonic orders, frequency bands Hz | Retained information versus noise and aliasing |
| Calibration and feedback | Trials per class, sessions, actual selection time | Accuracy, operating cost, and cross-day applicability |

### Two Different JFPM Configurations

| Parameter | Chen et al. 2015 high-speed spelling | Wang et al. 2017 Benchmark |
| --- | --- | --- |
| Number of targets | 40 | 40 |
| Frequencies | 8–15.8 Hz, spacing 0.2 Hz | 8–15.8 Hz, spacing 0.2 Hz |
| Phase spacing | 0.35π rad | 0.5π rad |
| Stimulus duration | 0.5 s in the high-speed task | 5 s per trial |
| Display | 60 Hz LCD | 60 Hz LCD as documented in the data |
| Data use | Individual calibration and actual high-speed spelling validation | Offline benchmark data from 35 healthy participants |

(Chen et al., 2015, PNAS; Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng; NEMAR, 2026, nm000126)

Note in particular: the two studies share the 40-target frequency range, but differ in phase spacing and trial length. When reproducing the Benchmark, read its actual frequency/phase table rather than writing the 2015 value of 0.35π into the Benchmark.

## Performance Evaluation and Quality Control

### Physiological Response and Selection Performance

Stimulus output, neural response, and target identification should be evaluated separately. The spectral signal-to-noise ratio can be defined as the ratio of the power at a target frequency to the average power at specified neighboring noise frequencies; if the power definition is used, the dB value is $10\log_{10}(P_s/P_n)$. The noise band, FFT window function, and harmonic exclusion rule should be reported. Phase stability can be assessed by computing the phase-locking value across repeated trials:

$$
PLV=\left|\frac1M\sum_{m=1}^M e^{i\theta_m}\right|
$$

$M$ is the number of valid trials, $\theta_m$ is the phase of the same-frequency component relative to the same stimulus reference, and PLV ranges 0–1; it is not selection accuracy and cannot by itself distinguish fixed device artifacts from genuine VEPs. The above are explicit metric-computation definitions.

Target selection accuracy is $P=n_{\rm correct}/n_{\rm selections}$. In addition to overall accuracy, reporting a confusion matrix is recommended to examine errors related to neighboring frequencies, same-frequency different-phase, harmonic overlap, and position. If the model always forces selection of one target, false triggering when the user is not gazing or when no selection is intended should be tested separately.

### Information Transfer Rate and Actual Input Speed

The classical information transfer rate (ITR) for discrete selection is:

$$
B=\log_2N+P\log_2P+(1-P)\log_2\frac{1-P}{N-1}
$$

$$
ITR=\frac{60B}{T_{\rm sel}}
$$

$N>1$ is the number of candidates, $P$ is accuracy (0–1), $T_{\rm sel}$ is the average selection time (s), and the result is in bit/min. At the boundaries, $0\log 0=0$ is used. This formula rests on assumptions such as equiprobable targets and uniformly distributed errors, and does not automatically represent the mutual information of actual free input, speed including error correction, or effective communication ability. (Chen et al., 2015, PNAS; Nakanishi et al., 2015, PLoS One)

For example, with 40 candidates, 90% accuracy, and a complete selection time of 1 s, the calculation gives about 259.5 bit/min; if the complete time becomes 2 s, about 129.8 bit/min. Both are formula examples, not experimental results. The complete time should state whether it includes shifting gaze, waiting for stimulus onset, terminal sampling, computation, feedback, pauses, and error correction. A fixed 0.5 s EEG window does not mean each selection takes only 0.5 s.

### Training, Testing, and Ablation

- Split data by independent runs/sessions; multiple short windows from the same trial must not cross the training/test boundary. If a test short window is cut from a template calibrated using the full trial, leakage will result.
- Comparisons of the contributions of frequency and phase encoding should keep the number of candidates, observation window, amount of training, and scoring convention consistent. One can compare standard CCA, phase-sensitive templates, and performance after removing phase information.
- In cross-day evaluation, fix the stimulus phase definition and display device, and check trigger offsets and template mismatch; if recalibration or adaptation with test data is used, report the amount of data required.
- Record each participant's performance, failure rate, comfort, and dropped frames; do not use the mean ITR to mask individual cases of unusability.
- Distinguish offline replay simulated ITR from real online ITR; different accuracies, durations, and target counts within the same study cannot be arbitrarily combined into a new result.

## Relationship to Brain–Computer Interfaces

SSVEP frequency-phase encoding is mainly suited to discrete selection: spelling, menu access, confirmation, and other command interfaces. Target mapping, stopping rules, and the visual interface are application design choices, not inherent properties of the SSVEP neural signal.

Chen et al. demonstrated high-speed noninvasive spelling using individual templates and short visual stimuli; Nakanishi et al. compared methods using calibration data, showing the value of individual temporal structure for target recognition. (Chen et al., 2015, PNAS; Nakanishi et al., 2015, PLoS One)

Such studies cannot prove that users require no gaze control. Traditional direct-gaze systems require the ability to direct visual attention or gaze effectively at the target; for users who cannot gaze stably, dedicated design and validation are needed, and applicability should not be inferred directly from healthy users' spelling accuracy.

## Representative Studies and Replication Information

### Joint Frequency-Phase High-Speed Spelling

(Chen et al., 2015, PNAS) proposed high-speed spelling with 40-character JFPM, individually calibrated target recognition, and 0.5 s stimulation. Using a 60 Hz LCD, the original paper reported a mean accuracy of 91.04±6.73% in test sessions and a mean information transfer rate of 4.45±0.58 bit/s (about 267±34.8 bit/min converted). The paper reported cued spelling at 60 characters/min and free spelling at about 50 characters/min; these belong to a specific task and system configuration and cannot be taken directly as the performance or correct-character rate of all 40-target systems.

Verification scope: the PubMed abstract and available PMC full-text excerpts; the full-text page presented an access verification when opened directly in this round. Insufficiently confirmed participant groups, all channels, and filtering parameters were not supplemented.

### CCA Method Comparison

(Nakanishi et al., 2015, PLoS One) used 10 participants with 12-class simulated online data, frequencies 9.25–14.75 Hz in 0.5 Hz steps, and initial phases increasing by 0.5π. The paper compared seven CCA-related methods; the calibrated-template approach performed better than standard CCA, and the method combining standard CCA with individual templates was best in that comparison. The evaluation included accuracy and simulated ITR, not separate real online clinical trials of the seven algorithms.

Replication resources: [Original paper and data statement](https://doi.org/10.1371/journal.pone.0140703), [NEMAR data entry](https://www.nemar.org/dataset/nm000118). This paper did not re-run the benchmark.

### Benchmark Dataset

(Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) collected 64-channel EEG from 35 healthy participants (8 experienced, 27 inexperienced). Each person completed 6 blocks, each with 40 target trials in random order and 5 s per stimulus, for 240 trials per person. The frequency–phase table, actual EEG data dimensions, and samples before/after cues must follow the original files and version notes; the preprocessed sampling rate must not be conflated with the original sampling rate.

Replication entry: [Paper record](https://pubmed.ncbi.nlm.nih.gov/27849543/), [NEMAR dataset](https://www.nemar.org/dataset/nm000126?v=v1.0.3). For offline comparison, it is recommended to hold out entire blocks and unify stimulus-onset offset, observation time, harmonics, and calibration data volume. The dataset is not the same batch of online recordings as the 2015 free-spelling experiment.

## Applicability Limits and Failure Conditions

- **Phase unidentifiability:** Standard frequency CCA that does not preserve phase information cannot discriminate relying solely on same-frequency phase labels; phase-sensitive decoding also requires sufficiently stable temporal alignment.
- **Short windows and encoding conflicts:** Neighboring frequency references are highly correlated, and harmonic overlap can affect recognition. Encoding optimization must take actual responses into account rather than optimizing only ideal signals.
- **Stimulus implementation distortion:** Dropped frames, clock drift, brightness nonlinearity, display-position timing, and actual device delay affect template matching.
- **Physiological variability:** Amplitude, phase, attention, and eye movement can vary across time periods, and the average performance of healthy participants cannot represent all users.
- **Safety and acceptability:** Flicker can cause visual discomfort and poses a risk to photosensitive individuals; the study protocol needs screening, rest, and exit conditions. No clinical safety guarantee is given based on the frequency ranges here.
- **Asynchronous control:** A forced-choice outcome does not indicate that a genuine selection intention exists; no-control periods and false actions need separate evaluation, especially in device-control applications.

No evidence supports taking 0.2 Hz, 0.35π, or 0.5π as optimal values for all target layouts, device refresh rates, and populations. Actual validation should be performed under a unified evaluation convention.

## Related Nodes

Related topics (filenames and double links to be verified): steady-state visually evoked potential, canonical correlation analysis, filter-bank canonical correlation analysis, visual stimulus timing, information transfer rate, code-modulated visually evoked potential paradigm (c-VEP), P300 stimulus selection paradigm.

## References

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Norcia et al., 2015, J Vis) | A. M. Norcia; L. G. Appelbaum; J. M. Ales; B. R. Cottereau; B. Rossion. 2015. The steady-state visual evoked potential in vision research: A review | Journal of Vision, 15(6), 4 | [DOI](https://doi.org/10.1167/15.6.4) | Review; abstract and figure/text descriptions | Periodic stimuli, harmonics, amplitude-phase representation; not a spelling performance study |
| (Chen et al., 2015, PNAS) | X. Chen et al. 2015. High-speed spelling with a noninvasive brain-computer interface | PNAS, 112(44), E6058–E6067 | [DOI](https://doi.org/10.1073/pnas.1508080112) · [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4640776/) | Original research; abstract and text excerpts, full-text opening restricted | 40 targets, JFPM, short windows, online results; unverified details not supplemented |
| (Nakanishi et al., 2015, PLoS One) | M. Nakanishi; Y. Wang; Y.-T. Wang; T.-P. Jung. 2015. A Comparison Study of Canonical Correlation Analysis Based Methods for Detecting Steady-State Visual Evoked Potentials | PLOS ONE, 10(10), e0140703 | [DOI](https://doi.org/10.1371/journal.pone.0140703) | Original methods research; relevant full-text sections | Methods, Results, Discussion; standard CCA, individual templates, and simulated evaluation |
| (Wang et al., 2017, IEEE Trans Neural Syst Rehabil Eng) | Y. Wang; X. Chen; X. Gao; S. Gao. 2017. A Benchmark Dataset for SSVEP-Based Brain-Computer Interfaces | IEEE Transactions on Neural Systems and Rehabilitation Engineering, 25(10), 1746–1752 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/27849543/) | Original data paper; abstract and data archive description | 35 people, 40 classes, 6 blocks, 5 s stimuli |
| (NEMAR, 2026, nm000126) | NEMAR. SSVEP Wang 2016 dataset, v1.0.3 | Data archive; verified 2026-12-09 | [Version page](https://www.nemar.org/dataset/nm000126?v=v1.0.3) | Data archive description; page | Original study mapping, phase step, and display conditions; not an independent experiment |
| (Wei et al., 2016, PLoS One) | Q. Wei; S. Feng; Z. Lu. 2016. Stimulus Specificity of Brain-Computer Interfaces Based on Code Modulation Visual Evoked Potentials | PLOS ONE, 11(5), e0156416 | [DOI](https://doi.org/10.1371/journal.pone.0156416) | Original research; relevant full-text sections | Operational distinction between frequency modulation and code modulation |
