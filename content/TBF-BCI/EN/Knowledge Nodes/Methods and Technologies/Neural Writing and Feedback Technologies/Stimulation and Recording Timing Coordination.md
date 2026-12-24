---
publish: true
type: method
title: Stimulation and Recording Timing Coordination
description: Coordinates the temporal relationships among neural stimulation, neural electrical signal acquisition, artifact suppression, feature estimation, and feedback control, ensuring effective observation, causality, and closed-loop stability in bidirectional neural interfaces.
aliases:
- Stimulation and recording timing coordination
- Concurrent stimulation and sensing
- Stimulation artifact management
- Stimulation-recording synchronization
- Stimulation artifact timing management
review_status: needs_review
agent: GPT-6.2
---

# Stimulation and Recording Timing Coordination

> **One-sentence introduction:** Stimulation and recording timing coordination obtains neural signals usable for interpretation and control in bidirectional neural interfaces by unifying the time base, protecting the recording front end, managing unusable data intervals, and validating stimulation-artifact suppression and feedback latency (Stanslaski et al., 2012, IEEE TNSRE; Ansó et al., 2022, J Neural Eng).

## Quick Understanding

The electrical signals delivered by a stimulator can be far larger than the neural potentials to be measured, and can couple into the acquisition chain through tissue, electrodes, power supplies, cables, and the recording front end. When stimulation and recording occur simultaneously, the recorded result may contain genuine neural activity, real evoked responses caused by stimulation, non-physiological electrical artifacts, and data loss due to front-end saturation and recovery.

Coordination is therefore not simply "pausing recording during stimulation," nor is it adding a notch filter after the fact. It requires determining when stimulation is generated, when valid recordings are obtained, which data are irrecoverable, and which observations are used for feedback, and incorporating these temporal relationships into closed-loop control validation. Stimulation and recording may be interleaved, or synchronized within validated hardware and signal processing.

## Method Objectives and Applicability

This node addresses system timing design and data quality evaluation when electrical stimulation and electrophysiological recording coexist, and applies to aDBS, intracortical sensory-feedback BCIs, stimulation-evoked potential studies, and brain–spinal cord interfaces. Electrode materials, grounding, electrical stimulation encoding, and specific therapeutic parameters are maintained by other independent nodes. This node does not provide human stimulation procedures, device modifications, protection-circuit bypasses, or clinical programming parameters.

| Stage | Input | Output and main requirements |
| --- | --- | --- |
| Time synchronization | Acquisition clock, stimulation events, behavioral timestamps | Unified time axis and alignment error |
| Recording front end | Neural potentials, stimulation coupling, electrode state | Valid raw waveforms and distortion markers |
| Timing management | Actual output events, front-end recovery state | Usable sampling intervals and invalid-data masks |
| Artifact handling | Unsaturated data, stimulation reference, model | Corrected signal, residual error, and uncertainty |
| Feature estimation | Valid waveforms, time windows, and quality information | Causal features or missing state |
| Closed-loop validation | State estimates, feedback, and output records | Actual latency, false triggers, and control stability |

Stimulating and recording on the same electrode, operating on different electrodes simultaneously, and stimulating/recording across regions have different coupling paths. Artifact-suppression performance from a bench or animal experiment cannot be directly treated as long-term human system performance.

## Basic Principles

### 1. Stimulation Artifacts and Real Evoked Responses

When the front end is unsaturated and approximately linear, the recording can be expressed as:

$$
y_i(t)=s_i(t;u)+a_i(t;u)+n_i(t).
$$

Here $s_i$ is the genuine neural signal (including real physiological responses to stimulation), $u$ is the actual stimulation output, $a_i$ is the electrically coupled artifact, and $n_i$ is other noise. Each term has the same voltage units as $y_i$. A genuine neural response may be tightly locked to the stimulation time; this does not prove it is an artifact.

For multiple stimulation and recording channels, one class of linear coupling model is

$$
a_i(t)=\sum_j(h_{ij}*u_j)(t).
$$

If $u_j$ denotes current, the frequency-domain transfer function $H_{ij}(f)$ has units of V/A. This model assumes coupling is approximately linear and stable within a specified interval. Electrode-interface polarization, impedance changes, stimulation output limits, reference mismatch, front-end saturation, and switching transients can all violate the assumption. Linear transfer-function estimation is one of the published artifact-analysis methods (Chernyy et al., 2008, IEEE EMBC; Chernyy et al., 2009, IEEE EMBC).

Three kinds of signal must be distinguished:

- **Stimulation artifact:** the non-target measurement component produced when stimulation electrical signals enter the recording system.
- **Real evoked response:** electrical activity generated by the nervous system in response to stimulation, which may be time-locked to the stimulus.
- **Distortion or loss:** samples that cannot be reliably obtained during saturation, protection switching, and recovery.

Artifact-removal algorithms must preserve the real evoked responses required by the study; for short-latency responses, the effective observation time of the recording front end is especially important.

### 2. Recording-Chain Dynamic Range and Irrecoverable Information

Let $x(t)$ be the total differential input arriving at the front end, $g$ the linear gain, and $V_{\max}$ the corresponding range. A simplified clipping model is:

$$
y(t)=\operatorname{clip}\big(gx(t),-V_{\max},V_{\max}\big).
$$

When multiple distinct inputs map to the same range endpoint, the original input can no longer be uniquely recovered. Real saturation may also be accompanied by circuit recovery, baseline drift, filter-state changes, and channel crosstalk; it is not merely the loss of one peak sample. Digital template subtraction cannot recover detail already lost before or within the ADC.

Culaclii et al. used an animal experiment with same-electrode stimulation and recording to compare an ordinary recording front end with a dedicated hybrid hardware/software artifact-suppression method. Their study shows that large stimulation coupling can drive an ordinary front end into saturation and produce a recovery period, so reliable observation must be ensured before digital residual processing can be discussed (Culaclii et al., 2018, IEEE TBCAS).

### 3. Electrode Geometry, Reference, and Common-Mode Interference

If the voltages coupled to the two ends of the differential input are $a_+$ and $a_-$, the differential-mode residual is $a_d=a_+-a_-$. Even when both ends receive similar common-mode interference, imbalance in electrode-interface impedance and differences in tissue propagation can produce a significant differential-mode component.

Stanslaski et al. note that tissue–electrode impedance mismatch and therapeutic stimulation conditions are important interference factors in simultaneous-recording stimulation systems; Ansó et al. summarize the constraints of joint optimization of recording geometry, impedance, hardware, and software (Stanslaski et al., 2012, IEEE TNSRE; Ansó et al., 2022, J Neural Eng).

Therefore the stimulation electrode, recording electrode, reference, and common-mode control terminal must be recorded separately, and the coupling path evaluated under approved device configurations. The stimulation return path must not be arbitrarily used as the neural-recording reference, and artifacts must not be addressed by altering human grounding or disabling safety protections. Complete differential and grounding theory is covered in "[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Neural Recording Reference and Grounding Strategies|Neural Recording Reference and Grounding Strategies]]."

### 4. Time Interleaving, Hardware Blanking, and Algorithmic Blanking

| Method | Core idea | Main boundary |
| --- | --- | --- |
| Time interleaving | Stimulation and sensing recordings are distributed in different time segments | Neural dynamics during stimulation may be lost; state mismatch exists |
| Hardware blanking | Protects the recording front end or shields the input near specific stimulation events | The interval may contain no valid signal; it cannot be interpreted as neural silence |
| Digital sample masking | Marks unusable samples as missing | Does not prevent hardware saturation; missingness may vary with stimulation conditions |
| Algorithmic locking | Does not update state estimates during times contaminated by stimulation transition transients | Distinct from hardware blanking; may increase closed-loop latency |
| Concurrent stimulation and recording | Maintains valid acquisition through system-level front-end design and artifact suppression | Must demonstrate the target signal remains observable under actual output conditions |

Ansó et al.'s design framework explicitly includes clock synchronization and algorithmic-layer blanking (a post-stimulation lockout period) (Ansó et al., 2022, J Neural Eng). These methods can be combined and are not mutually exclusive. The state and time ranges of hardware blanking and algorithmic freezing must be recorded separately.

Let $\mathcal T$ be the observation interval and $\mathcal B_k$ the unusable interval associated with the $k$-th stimulation; the valid-data fraction is defined as

$$
D_{\rm valid}=1-\frac{\left|\bigcup_k\mathcal B_k\cap\mathcal T\right|}{|\mathcal T|}.
$$

$|\cdot|$ denotes the total interval duration. The union of intervals must be taken, and overlapping invalid time must not be counted twice. For the special case of regular stimulation with fixed missing time per cycle and non-overlapping windows, the missing fraction can be expressed as the proportion of the cycle occupied by invalid windows. This is a definition of recording availability; it does not provide actual human blanking durations or stimulation scheduling settings.

The valid fraction should also be reported separately by channel, stimulation state, session, and target-response time window. Even if the overall valid fraction is high, if all critical early evoked responses fall in unusable intervals, the scientific question still cannot be answered.

### 5. Synchronization Error, Clock Drift, and Timestamps

Stimulation command time is not the same as actual output time. Acquisition devices, the control computer, and the stimulator may have independent clocks, with fixed latency, clock drift, and irregular transmission delay. A simplified mapping between two device clocks is

$$
t_B=a t_A+b+\epsilon(t_A).
$$

Here $a$ is the relative clock scale, $b$ the time offset, and $\epsilon$ the residual jitter or nonlinear drift. If $t$ is in seconds, $a$ is dimensionless while $b$ and $\epsilon$ are in seconds. Correcting only the start time cannot eliminate subsequent relative clock drift.

Stimulation commands, device actual-output markers, ADC sampling instants, data receipt times, decoding completion, and feedback delivery must be distinguished. Software-log arrival time is not the precise physical event time. Where applicable, a system-validated common timestamp or independent synchronization recording should be used, and the error measured over the entire session; one must not assume samples are strictly aligned merely because two devices are specified at the same sampling rate.

When analyzing neural oscillation phase, the phase error for frequency $f$ due to a time error $\Delta t$ is approximately

$$
\Delta\varphi=2\pi f\Delta t.
$$

This quantity is in radians and can be converted to degrees. At higher frequencies, the same time error corresponds to a larger phase deviation. Therefore the synchronization accuracy required for phase-locked control differs from that for slow-band power control. Actual phase prediction is also affected by the non-stationarity of physiological oscillations and algorithmic latency.

### 6. Stimulation Spectrum, Harmonics, and Aliasing

Regular pulse trains can produce a fundamental frequency and its harmonics; amplitude variation, switching transients, and nonlinearity also generate sidebands or other frequency components. If analog anti-aliasing is insufficient, interference at frequency $f$ can map into the Nyquist range at sampling rate $f_s$:

$$
f_{\rm alias}=\min_{k\in\mathbb Z}|f-kf_s|.
$$

Frequencies are in Hz, and $f_{\rm alias}$ lies between 0 and $f_s/2$. This expression is general sampling theory and is not used to specify stimulation frequencies or device settings.

In sampled data, aliased artifacts falling in the target band may be indistinguishable from neural features. Notching at the original stimulation frequency after the fact cannot remove interference already folded down to low frequencies. Analog anti-aliasing, the actual effective sampling rate, device clock relationships, and the time–frequency spectrum around output changes must be checked. The work of Stanslaski and Ansó supports joint design at the signal-chain level rather than relying solely on digital post-processing.

### 7. Template Subtraction and Its Assumptions

When the signal is unsaturated and stimulation-event alignment is reliable, an artifact template can be estimated from repeated stimulation-related waveforms. Let the recording near the $k$-th event be

$$
y_k(\tau)=a_k(\tau)+s_k(\tau)+n_k(\tau).
$$

If the artifact approximately repeats under matched conditions, a template $\hat a(\tau)$ can be estimated and the residual formed as $r_k(\tau)=y_k(\tau)-\hat a(\tau)$. An averaged template is appropriate only if the true target neural signal is not absorbed by the same template, among other conditions.

Hashimoto et al. applied offline template subtraction to a high-frequency DBS study in non-human primates (Hashimoto et al., 2002, J Neurosci Methods). Method limitations include:

- Changes in stimulation waveform, impedance, and coupling make old templates mismatch.
- Alignment error causes sharp artifacts to produce double peaks or residuals.
- Stimulation-locked genuine evoked potentials may enter the averaged template and be incorrectly removed.
- For saturated or hardware-blanked samples, template subtraction cannot recover the original genuine neural activity.
- Offline processing that builds a template from future events cannot be directly treated as an online causal implementation.

When analyzing evoked potentials, independent controls, artificially added known test signals, or other recording routes should be used to check that neural responses are preserved, rather than taking a reduced residual as the success criterion.

### 8. Transfer-Function-Based and Joint Hardware/Software Methods

Under approximately linear conditions, known stimulation current and a coupling model can predict the artifact. In the frequency domain:

$$
\hat A_i(f)=\sum_j\hat H_{ij}(f)U_j(f).
$$

$U_j$ is the stimulation input spectrum and $\hat H_{ij}$ the estimated coupling transfer function. Validation should focus on prediction residuals, parameter drift, preservation of the target band, and data independence.

Chernyy et al. studied stimulation–recording artifact transfer functions and their temporal variation with multi-taper spectral estimation. These studies support testing the fit and stability of linear models rather than assuming coupling is permanently constant (Chernyy et al., 2008, IEEE EMBC; Chernyy et al., 2009, IEEE EMBC).

The work of Culaclii et al. emphasizes combining analog- and digital-domain processing in same-electrode recording so that large artifacts do not completely swamp the neural signal (Culaclii et al., 2018, IEEE TBCAS). This node organizes only their design principles and validation results; it does not expand on circuit implementations that could be directly connected to humans.

## Implementation Workflow and Key Parameters

### 1. Research Design and Quality-Management Workflow

The following is an engineering-research and data-acceptance framework; specific electrical settings and human stimulation procedures must be managed by approved equipment, clinical protocols, and professionals.

1. Define the target signal: spontaneous LFP, event-related potential, evoked response, action potential, or control feature, together with the acceptable time scale of missingness.
2. Establish the system topology for stimulation, recording, reference, and auxiliary sensors, and preserve all time bases and actual output markers.
3. In approved phantom or bench validation, evaluate dynamic range, coupling, recovery time, and data loss, and confirm whether the target signal has reliable observation conditions.
4. Predefine recording-availability criteria, event alignment, masks, and artifact-processing models; retain unprocessed raw recordings and stimulation events.
5. Evaluate preservation of target waveforms, spectra, and real evoked responses using independent data, and record failure modes.
6. Evaluate causal processing, feature updating, output feedback, and abnormal-state handling in actual closed-loop tests; do not apply offline results directly to clinical control.

### 2. Time and Signal Parameters to Preserve

| Parameter | Content to record |
| --- | --- |
| Stimulation events | Command time, actual output time, channel, output state, and parameter version |
| Recording clock | Sampling rate, ADC instants, clock source, sample loss, and synchronization correction |
| Hardware availability | Saturation, protection switching, recovery criteria, invalid channels, and intervals |
| Digital masks | Missing intervals, trigger causes, and correspondence to hardware state |
| Template/model | Training data, output conditions, reference, timing, model version, and residuals |
| Spectrum | Anti-aliasing, analysis bandwidth, harmonics, spectral windows, and artifact evaluation |
| Algorithm timing | Feature window, valid-sample threshold, causality, update period, and lockout state |
| Closed-loop output | Actual output, state estimates, failure events, end-to-end latency, and jitter |

It is not sufficient to record a single value named "blanking" while omitting the hardware or software layer on which it acts. All time quantities must state their start and end events and the time base.

### 3. Missing Data and Feature Estimation

Let $m_i[n]\in\{0,1\}$ denote the valid-sample mask. The time average can be computed over the actually valid samples:

$$
\bar y_i=\frac{\sum_n m_i[n]y_i[n]}{\sum_n m_i[n]},
$$

when the denominator is zero, the feature is undefined. Even when the number of valid samples is sufficient, if missingness is determined by stimulation state and correlated with genuine neural activity, this average may deviate from the full-window average. Blanked samples must not be zero-filled and then treated as genuine low-activity values.

In spectral analysis, a periodic mask corresponds to multiplication in the time domain, and its frequency-domain result is convolved with the mask spectrum, which can produce spectral leakage or pseudo-periodic structure. Interpolation can support some analyses, but the reconstructed values are estimates rather than observations; they may remove spikes or create smooth spurious waveforms. It should be stated whether spectral estimation handles irregular/missing samples, and controls should be run under the same mask. When missingness is excessive or the target interval is entirely unavailable, the feature should be reported as invalid.

## Performance Evaluation and Quality Control

### 1. Layered Metrics

| Level | Metric | Boundary that must be stated |
| --- | --- | --- |
| Time synchronization | Offset, drift, jitter, event-match rate | Distinguish command from actual output time |
| Front end | Saturation fraction, recovery time, usable window | Signals after saturation cannot be directly recovered |
| Artifact | Residual RMS, peak-to-peak, spectrum, cross-channel crosstalk | Small residual does not mean neural signals are preserved |
| Signal fidelity | Known-input waveform error, frequency response, phase, event detection | State independent ground truth and bandwidth |
| Feature | Band-power bias, state recognition, valid-feature fraction | Account for condition-dependent missingness and model leakage |
| Closed loop | False triggers, feedback latency, stability, failure state | Bench or offline performance is not clinical safety |

If independently estimated pre- and post-processing artifact RMS amplitudes $A_{\rm before},A_{\rm after}$ are available, the amplitude suppression ratio can be defined as

$$
R_{\rm dB}=20\log_{10}\frac{A_{\rm before}}{A_{\rm after}}.
$$

When using power, $10\log_{10}$ is used. The bandwidth, whether blanked segments are excluded, the noise floor, and the estimation method must be stated. If the signal was already saturated before processing, the acquired waveform amplitude is not the actual input artifact amplitude, and this formula cannot directly evaluate true system suppression performance.

Culaclii et al. report that their dedicated system can recover neural recordings under stimulation artifacts roughly 100 dB larger than the target signal amplitude (Culaclii et al., 2018, IEEE TBCAS). This 100 dB describes the order of magnitude of the artifact-to-signal amplitude difference in the experiment; it is not a digital-algorithm suppression ratio for all devices, nor a clinical performance guarantee in humans.

### 2. Fidelity Validation of Genuine Neural Activity

An independent reference or a known simulated neural signal should be used as a control, verifying separately:

- Whether input and output preserve target amplitude, frequency, and phase.
- Whether spike and evoked-response detection shows false positives, false negatives, or latency bias.
- The degree of preservation of stimulation-locked genuine neural responses.
- Residual model error across stimulation states, sessions, and electrode states.
- Whether feature comparisons between stimulation conditions remain interpretable when the same processing and masks are applied.

Simply reducing the stimulation-frequency line in the recording is not enough to prove all neural signals are usable. In particular, an entire removed evoked-response interval must not be described as a continuous artifact-free neural recording.

### 3. Closed-Loop Self-Excitation and Confounding Validation

Closed-loop stimulation can change genuine physiological activity while also changing recording artifacts. If the controller uses features contaminated by its own output as feedback, non-physiological output changes can occur. Feedback paths of the form "output changes—artifact changes—retriggering" should be identified through independent observation and approved bench validation. Observation quality during control-state transitions must be validated separately.

When comparing fixed and adaptive artifact models, model fitting, threshold selection, and feature selection should use independent calibration data; one must not repeatedly adjust on the final test set based on performance and then report independent accuracy.

### 4. Latency Measurement

Decompose the causal timing chain into acquisition and buffering, waiting for valid observation, feature processing, decision, communication, output execution, and physiological response. Some stages may run in parallel, so the sum of their individual maximum durations does not necessarily represent actual latency. End-to-end measurement should use a unified event definition:

$$
T_{\rm end}=t_{\rm actual\ output}-t_{\rm reference\ event}.
$$

$t_{\rm reference\ event}$ can be an independently markable task event, a device sensor event, or another validated state transition; if the moment of genuine neural intent is unobservable, the proxy used must be stated. Report the median, tail latency, failure or timeout fraction, and jitter, not only the fastest processing time.

## Relationship to Brain–Computer Interfaces

aDBS needs to reliably estimate neural state while stimulation effects and recording artifacts coexist; bidirectional tactile BCIs need to coordinate sensory stimulation with motor decoding so the decoder does not use stimulation electrical artifacts as motor information; brain-triggered spinal cord stimulation needs to coordinate cortical intent, spinal stimulation output, and muscle and gait responses. The three systems have different time scales and cannot directly share a blanking setting, a filtering method, or the same latency target.

The core of a closed-loop system is not merely being able to output and read data simultaneously, but being able to demonstrate that the features used for control remain valid observations, and that the system maintains validated safe behavior under signal loss, increased artifacts, and communication anomalies. Therapeutic and assistive systems should be validated separately according to their specific risks and uses.

## Representative Studies and Reproduction Information

### 1. Offline High-Frequency DBS Artifact Template Subtraction

(Hashimoto et al., 2002, J Neurosci Methods) developed offline stimulation template subtraction in a non-human-primate extracellular recording study, providing a method to study neural responses under high-frequency stimulation. The PubMed abstract and publisher's method summary were checked; the full filtering, template-window, and waveform-validation results needed for item-by-item verification were not obtained. An offline method cannot automatically be generalized to real-time human processing.

### 2. Transfer-Function Estimation and Drift

(Chernyy et al., 2008, IEEE EMBC) used multi-taper spectral estimation to characterize the transfer function between stimulation current and recording artifacts, studying low-frequency electric-field stimulation in the context of chronic animal recordings. A subsequent study (Chernyy et al., 2009, IEEE EMBC) specifically evaluated the time dependence of transfer-function estimates. The formal abstracts and a publicly available manuscript fragment of the latter were checked; the original transfer functions were not recomputed and no general update period was obtained. Both are methods research and conference papers, not clinical validation of high-frequency human DBS.

### 3. Chronic Concurrent-Sensing-and-Stimulation Research Device

(Stanslaski et al., 2012, IEEE TNSRE) introduced the design and validation of an implantable closed-loop neuromodulation research device, explained the important impact of tissue–electrode impedance mismatch on concurrent recording, and reported an engineering demonstration of adjusting output after detecting epilepsy-related markers during stimulation. The formal abstract and bibliographic identity were checked; not all hardware frequency response, noise, and animal data were verified. This demonstration does not constitute a clinical efficacy conclusion for epilepsy or PD.

### 4. Hybrid Cancellation Architecture for Concurrent Same-Electrode Recording

(Culaclii et al., 2018, IEEE TBCAS) validated in vitro and in vivo the difficulty of simultaneous stimulation and recording on the same electrode, combining hardware and software processing to handle large stimulation coupling. The paper reports recovery of neural recordings under test conditions where artifact and neural signal amplitudes differ by about 100 dB. The formal abstract, institutional publication record, and searchable PMC experimental description were checked; not all signal-injection conditions, frequency bands, raw waveforms, and front-end recovery statistics were examined item by item, and the value is not treated as a universal suppression ratio.

### 5. Multi-Site Experience in Bidirectional Brain Interfaces

(Ansó et al., 2022, J Neural Eng) organized a design framework for concurrent stimulation and recording from multi-site translational research experience, emphasizing electrode impedance, recording geometry, signal chain, clock synchronization, and algorithmic blanking. Formal paper: <https://pmc.ncbi.nlm.nih.gov/articles/PMC9095704/>. The abstract, searchable fragments of the public text, and design-checklist information were checked in this round; individual case parameters and all figures were not fully re-verified.

None of the above work was independently executed in this round. Proprietary firmware, clinical safety test files, and all public raw waveforms were not obtained; complete reproduction of a simultaneous stimulation-and-recording system is not claimed.

## Applicability Limits and Failure Conditions

- Hardware saturation, ADC clipping, and fully blanked intervals contain no uniquely recoverable neural information.
- Stimulation artifacts and real evoked responses may have the same temporal structure; templates or filters may delete the scientific target.
- Changes in impedance, geometry, clocks, and output conditions can break a fixed artifact model.
- Stimulation-related missingness is condition-dependent; simple zero-filling or interpolation can create spurious spectra and decoding information.
- Non-causal offline filtering and templates using future stimulation events cannot be directly used for real-time control.
- Low residual, high classification accuracy, or short computation time cannot substitute for neural signal fidelity, end-to-end validation, and clinical safety evaluation.

To be supplemented: quantitative comparison of methods under matched conditions in independent ground-truth benchmarks; public data on long-term concurrent stimulation and recording in humans; complete testing of different device protection and recovery states; applicable electrical safety standards and clinical software validation clauses. This node does not provide blanking durations, stimulation configurations, or electrical modification schemes that can be directly applied to humans.

## Related Nodes

[[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Neural Recording Reference and Grounding Strategies|Neural Recording Reference and Grounding Strategies]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Brain Signal Acquisition and Localization/Intracortical Extracellular Electrical Recording|Intracortical Extracellular Electrical Recording]]; Electrocorticography (ECoG) Recording Techniques; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Closed-Loop Deep Brain Stimulation (aDBS)|Closed-Loop Deep Brain Stimulation (aDBS)]]; [[TBF-BCI/EN/Knowledge Nodes/Methods and Technologies/Neural Writing and Feedback Technologies/Stimulation Parameter Encoding and Sensory Calibration|Stimulation Parameter Encoding and Sensory Calibration]]; Brain-Triggered Spinal Cord Electrical Stimulation. Actual archive paths in the knowledge base have not been verified; plain-text associations are used for now.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Stanslaski et al., 2012, IEEE TNSRE) | Stanslaski S et al. Design and validation of a fully implantable, chronic, closed-loop neuromodulation device with concurrent sensing and stimulation | 2012 | <https://doi.org/10.1109/TNSRE.2012.2183617> | Original engineering study | Abstract and formal bibliographic identity; concurrent sensing, impedance mismatch, and closed-loop demonstration |
| (Ansó et al., 2022, J Neural Eng) | Ansó J et al. Concurrent stimulation and sensing in bi-directional brain interfaces: a multi-site translational experience | 19:026025 | <https://doi.org/10.1088/1741-2552/ac59a3> | Engineering methods study | Abstract, public text fragments, and design checklist; synchronization, artifacts, and algorithmic blanking |
| (Chernyy et al., 2008, IEEE EMBC) | Chernyy N, Schiff SJ, Gluckman BJ. Multi-taper transfer function estimation for stimulation artifact removal from neural recordings | 2008 IEEE EMBC conference | <https://doi.org/10.1109/IEMBS.2008.4649777> | Conference methods study | Formal abstract; low-frequency electric-field recording and linear transfer-function estimation |
| (Chernyy et al., 2009, IEEE EMBC) | Chernyy N et al. Time dependence of stimulation/recording-artifact transfer function estimates for neural interface systems | 2009:1380–1383 | <https://doi.org/10.1109/IEMBS.2009.5334297> | Conference methods study | Abstract and public manuscript <https://pmc.ncbi.nlm.nih.gov/articles/PMC5502111/> fragment; model varies over time |
| (Hashimoto et al., 2002, J Neurosci Methods) | Hashimoto T, Elder CM, Vitek JL. A template subtraction method for stimulus artifact removal in high-frequency deep brain stimulation | 2002 | <https://pubmed.ncbi.nlm.nih.gov/11772439/> | Original animal methods study | Abstract and publisher description; offline template subtraction |
| (Culaclii et al., 2018, IEEE TBCAS) | Culaclii S, Kim B, Lo YK, Li L, Liu W. Online Artifact Cancelation in Same-Electrode Neural Stimulation and Recording Using a Combined Hardware and Software Architecture | 12:601–613 | <https://doi.org/10.1109/TBCAS.2018.2816464> | Original in vitro and animal engineering study | Formal abstract, institutional publication record, and PMC <https://pmc.ncbi.nlm.nih.gov/articles/PMC6299268/> fragment; conditional validation of ~100 dB amplitude difference |
