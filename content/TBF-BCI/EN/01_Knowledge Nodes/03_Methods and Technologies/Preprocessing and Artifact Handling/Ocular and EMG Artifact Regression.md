---
publish: true
aliases:
  - Ocular artifact regression
  - EOG regression
  - EMG artifact regression
  - Myogenic artifact regression
  - 眼电回归
title: Ocular and EMG Artifact Regression
description: Propagation models, bidirectional contamination, fixed and adaptive filtering, band-power residualization, and neural-fidelity verification for EEG ocular and EMG reference regression.
created: 2026-12-19T06:26:15.197Z
---

# Ocular and EMG Artifact Regression

> **In one sentence:** Ocular and myogenic artifact regression uses electro-oculography, electromyography, or proxies of the corresponding physiological activity to predict non-target contributions in EEG and reduces contamination through waveform subtraction or feature-level statistical adjustment; its effectiveness depends on the specificity of the reference, the propagation relationship, and the identifiability of the target neural activity (Gratton et al., 1983, Electroencephalogr Clin Neurophysiol; McMenamin et al., 2009, Psychophysiology).

## Quick understanding

Eye rotation, eyelid movement, and contractions of head and facial muscles all generate electric fields that are volume-conducted and superimposed on scalp electroencephalography (EEG). Regression methods use reference signals synchronized with these activities to estimate their contributions in each EEG channel. Unlike blind source separation, regression does not require statistical independence among all sources, but it does require the reference used to adequately explain the corresponding contamination while containing as little target neural signal as possible.

Electro-oculography (EOG) has relatively mature propagation-coefficient regression methods; electromyography (EMG) may arise from multiple independent muscle groups and has a broad spectrum and unstable spatial distribution. EMG regression must distinguish two types of output: regressing directly on the EMG reference waveform can generate a corrected time series; using high-frequency power as a proxy for statistical regression corrects only specific band features or effect estimates and cannot generate a genuine muscle-free waveform (Croft & Barry, 2000, Neurophysiol Clin; McMenamin et al., 2009, Psychophysiology; Mucarquer et al., 2020, IEEE Trans Instrum Meas).

## Method objectives and applicability conditions

### Input, output, and scope

- Input: synchronized multichannel EEG, horizontal EOG (HEOG), vertical EOG (VEOG), or multiple periocular measurements; EMG methods can take surface EMG from head, face, neck, or task-related muscle groups. Eye trackers, video, and movement time markers help identify contamination types but do not necessarily directly measure their voltage waveforms on EEG.
- Waveform-level output: propagation coefficients or time-varying filters for each reference, predicted contamination waveform, corrected EEG, valid data mask, and model fitting information.
- Feature-level output: corrected values of specific band power, conditional effects or statistical residuals, and proxy variables and regression coefficients; not equivalent to sample-by-sample source waveforms.
- Objects: mainly scalp EEG; other electrophysiological recordings can borrow the reference-regression idea, but volume conduction, reference configuration, and contamination strength need re-verification.
- Not covered: the full decomposition of ICA, spatial reconstruction of ASR, and bad-channel interpolation; the responsibilities and failure conditions of these methods are covered in their respective separate nodes.

### Reference conditions and design

| Condition | Meaning | Risk when violated |
| --- | --- | --- |
| Observability | The reference captures the contamination source and its changes | Unrecorded muscle groups or eyelid activity leave residuals |
| Specificity | The target neural contribution in the reference is relatively small | Regression subtracts brain activity as contamination |
| Linear approximation | The propagation relationship is approximately linear for the given reference, position, and state | Saturation, contact changes, and nonlinear movement cause errors |
| Temporal synchronization | EEG, EOG, EMG, and event time markers are aligned | Lag and sampling errors cause amplitude–phase mismatch |
| Representativeness | Calibration activity covers the contamination types of the test period | Coefficients fail across states or sessions |
| Information sufficiency | The reference has sufficient variation and the design matrix is well-conditioned | Collinearity makes coefficients unstable or unidentifiable |

The reference channel is not absolutely pure external ground truth. EOG electrodes also receive brain electric fields, and EMG electrodes may receive activity from neighboring muscle groups, other electric fields, and movement noise; when a task induces eye movements or muscle activity, statistical correlation is not equivalent to contamination propagation. Croft and Barry distinguish errors in the coefficient-estimation stage and the correction stage; Plöchl et al. further demonstrate the difficulty when multiple eye-movement sources mix (Croft & Barry, 2000, Neurophysiol Clin; Plöchl et al., 2012, Front Hum Neurosci).

## Basic principles

### 1. Physiological sources of ocular and EMG contamination

| Source | Main manifestation | Effect on regression design |
| --- | --- | --- |
| Cornea–retina dipole | Gaze-direction changes produce relatively persistent potential changes | Requires HEOG, VEOG, and other directional references; note gaze angle |
| Blinks and eyelid movement | Pronounced frontal transient potentials, spatially propagated differently from pure eye rotation | Blink propagation can be estimated separately or an event-specific model introduced |
| Saccadic spike potential | Rapid extraocular muscle activity forming short broadband components | Low-frequency EOG alone may be insufficient; microsaccades also need attention |
| Temporal, masseter, frontal muscles, etc. | Local or widespread irregular EMG, changing with task and contraction | Multi-muscle references, time-varying filtering, and spectral-specific verification |
| Neck muscles and posture-related activity | Complex contamination with head movement and posture changes | Fixed propagation models may mismatch with posture |
| Electrode/lead movement | Potential jumps, contact changes, possibly synchronized with EMG | Not necessarily linear EMG mixing; requires independent detection |

Plöchl et al., using an eye tracker and 64-channel EEG, analyzed cornea–retina, saccadic spike, and eyelid components, finding these sources can be relatively independent and contribute differently across electrodes, gaze directions, and reference methods. Fitting a single fixed weight from the same EOG channel does not necessarily remove these components simultaneously (Plöchl et al., 2012, Front Hum Neurosci).

EMG is not confined to the so-called "high-frequency artifact." McMenamin et al.'s validation indicates its contamination can enter the alpha (8–13 Hz) band; Whitham et al., comparing recordings before and after neuromuscular blockade in two subjects, found 10–200-fold differences in power above 20 Hz. The latter shows that EMG contribution to high-frequency EEG was substantial under their study conditions; it is not a basis for labeling any arbitrary >20 Hz neural activity as EMG (McMenamin et al., 2009, Psychophysiology; Whitham et al., 2007, Clin Neurophysiol). Extraocular muscle microsaccade-related activity can also cause misjudgment in the gamma band (Hipp & Siegel, 2013, Front Hum Neurosci).

### 2. Multichannel linear regression

Let $Y\in\mathbb R^{T\times C}$ be mean-centered EEG, $R\in\mathbb R^{T\times q}$ the reference channels, and $B\in\mathbb R^{q\times C}$ the propagation-coefficient matrix:

$$
Y=S+RB+E.
$$

$S$ is the sensor-space representation of target neural activity and $E$ is the unmodeled component. Solving simultaneously for all target channels:

$$
\hat B=\arg\min_B\|Y-RB\|_F^2=R^+Y,\qquad
Y_{\rm clean}=Y-R\hat B.
$$

If $R$ has full column rank, $R^+=(R^\top R)^{-1}R^\top$; numerical implementations should use QR, SVD, or a corresponding stable solver and avoid explicit inversion. When EEG and EOG are both in V or μV, the coefficients are dimensionless; if the reference is in degrees (deg) or other units, the coefficients have units such as V/deg. A constant term can be modeled explicitly; whether to subtract the intercept should follow the baseline and output definition. For recordings with DC offset, estimating propagation directly from uncentered matrices may be biased.

With one reference $r$, one target $y$, both centered:

$$
\hat b=\frac{\operatorname{Cov}(r,y)}{\operatorname{Var}(r)}.
$$

Even if the training data are orthogonal to the reference after regression, this is only a mathematical property of OLS, not independent evidence of physiological validity (Croft & Barry, 2000, Neurophysiol Clin).

### 3. Bidirectional contamination, omitted variables, and identification bias

Consider the ideal model $y=s+ba+\epsilon$, with the actual EOG reference $r=a+cs+\nu$, where $a$ is eye-source activity, $s$ is the EEG target, $c$ denotes coupling of neural activity into the reference, and $\nu$ is reference noise. If $a,s,\epsilon,\nu$ are all zero-mean and mutually uncorrelated, the expected OLS coefficient is

$$
b_{\rm OLS}=\frac{b\sigma_a^2+c\sigma_s^2}
{\sigma_a^2+c^2\sigma_s^2+\sigma_\nu^2}.
$$

After subtraction:

$$
y-b_{\rm OLS}r=
(1-cb_{\rm OLS})s+(b-b_{\rm OLS})a+\epsilon-b_{\rm OLS}\nu .
$$

This is a relationship derived from a simplified bidirectional mixing model, showing that coefficient bias can attenuate the neural component, leave residual artifact, or inject reference noise. Even when $c=0$, reference noise can attenuate the coefficient toward zero; if $s$ and $a$ are themselves correlated, the numerator also contains a cross term, and physiological propagation cannot be uniquely identified under the same OLS model.

With fixed reference and electrode layout, neural contributions introduced by the common EEG reference can also correlate with EOG. After changing the reference, propagation coefficients should be recomputed or consistently transformed. Low-pass EOG, event-aligned averaging, and independent calibration aim to reduce these estimation problems but cannot guarantee complete elimination of bidirectional contamination (Croft & Barry, 2000, Neurophysiol Clin; Plöchl et al., 2012, Front Hum Neurosci).

### 4. Multiple-reference joint regression and sequential regression

If horizontal and vertical EOG are $r_h,r_v$, regress simultaneously:

$$
y=b_hr_h+b_vr_v+e.
$$

Let $P_h=r_h(r_h^\top r_h)^+r_h^\top$, and $P_v$ analogously. Sequential removal gives $(I-P_v)(I-P_h)y$, which generally does not equal the joint projection residual $(I-RR^+)y$, where $R=[r_h,r_v]$. When references are correlated with each other, the first subtraction can change the second estimate and even make the final data correlated again with the earlier reference.

If the second reference is first residualized against the first and then entered into regression, an orthogonal subspace equivalent to joint OLS can be constructed under appropriate rank conditions. Croft and Barry's simulation comparison found that the advantage of simultaneous regression over single-channel and multi-stage regression grew as reference correlation increased (Croft & Barry, 2000, Psychophysiology). Therefore multiple EOG or EMG references should not be regressed separately in arbitrary order without documentation.

If $R$ is highly collinear, ridge regression can be used:

$$
\hat B_\lambda=(R^\top R+\lambda I)^{-1}R^\top Y,\quad\lambda>0.
$$

If reference scales are not standardized, the effect of $\lambda$ depends on units; standardization parameters must be saved and estimated from training data only. Ridge regression can reduce numerical instability but does not solve physiological source unidentifiability, nor does it guarantee that regression residuals are exactly orthogonal to the reference.

### 5. Propagation coefficient estimation strategies

#### Continuous-recording fitting

Advantages: simple implementation, many samples. Disadvantage: when the target task and contamination change together, regression coefficients may deviate from physical propagation. Avoid saturated, bad-channel, and severe-movement segments while retaining representative eye-movement activity.

#### Independent calibration or artifact-event fitting

Arrange calibration activities such as blinks, horizontal and vertical saccades, and different gaze directions, and separate fitting from actual testing. Align-average a given artifact-event type to reduce background EEG not locked to that event. The condition is that the average does not systematically contain genuine eye-movement-related brain responses; eye-movement-evoked EEG and visual-input changes can still enter the average template.

Gratton et al.'s classical ERP correction first removed stimulus-locked changes in EEG and EOG to estimate propagation coefficients, distinguished blink from eye-movement propagation coefficients, and then applied them to the original trials (Gratton et al., 1983, Electroencephalogr Clin Neurophysiol). MNE documentation also demonstrates fitting on trials with the evoked average subtracted, then applying the model to original trials; note that the training copy with the evoked response subtracted must not be used as the final ERP (MNE-Python, 1.13.2, Regression tutorial).

Croft and Barry's aligned-artifact average (AAA) study argues that disturbed estimates at low EOG amplitudes can cause apparent changes in propagation coefficients, and that a uniform propagation coefficient can hold under their simulation and experimental conditions. Plöchl et al., on the other hand, provide different evidence on the independence and spatial propagation of different eye-movement sources. The two works address different propagation-estimation conditions and eye-movement sources; neither supports concluding that uniform or type-specific coefficients are optimal for all eye movements (Croft & Barry, 1998, Electroencephalogr Clin Neurophysiol; Plöchl et al., 2012, Front Hum Neurosci).

#### Type-specific, state-specific, or segment-specific coefficients

When blink and saccade propagation patterns are known to differ, coefficients can depend on state $k$:

$$
\hat a_c(t)=\sum_k g_k(t)\boldsymbol r(t)^\top\hat{\boldsymbol b}_{c,k}.
$$

$g_k(t)$ is an indicator or soft weight for the corresponding class. With weighted switching, one must define how overlapping events are combined and check for jumps at switching boundaries. This expression is a general form of type-specific regression, not a specific classic software implementation. Incorrect event classification, lack of representative samples, and simultaneous activity of multiple sources can all invalidate the model.

### 6. Time-lag, frequency-domain, and adaptive regression

A synchronized reference does not mean all recording channels have the same amplitude–phase response. Concatenate $L$ lagged samples of $q$ references into $\boldsymbol r_t$ to build an FIR contamination estimate:

$$
\hat a_c(t)=\sum_{j=1}^q\sum_{\ell=0}^{L-1}b_{cj\ell}r_j(t-\ell).
$$

$L=1$ corresponds to instantaneous regression. If EEG/EOG filtering or synchronization error causes a delay between reference and target, a lagged model may improve prediction; if future samples are needed, it is no longer a non-lookahead online implementation. An overly long FIR can also fit away target components that change together.

For stationary processes, the frequency-domain minimum mean-square estimate takes the form $H(f)=S_{yr}(f)S_{rr}(f)^+$, where $S_{yr}$ is the cross-spectrum of target and reference and $S_{rr}$ the reference spectral matrix; the estimate depends on spectral windows, averaging, and regularization, and coherence at one frequency must not be interpreted directly as a non-neural source (Croft & Barry, 2000, Neurophysiol Clin).

#### Least mean squares (LMS)

For a single target channel, let the error be $e_t=y_t-\boldsymbol w_t^\top\boldsymbol r_t$, updated by the stochastic gradient of squared error:

$$
\boldsymbol w_{t+1}=\boldsymbol w_t+\mu e_t\boldsymbol r_t.
$$

$\mu$ is the step size; with the reference measured in V, $\mu$ has units V$^{-2}$. Reference amplitude, correlation, and step size jointly affect convergence and stability. Normalized LMS replaces the fixed step with $\mu_0/(\delta+\|\boldsymbol r_t\|^2)$, where $\mu_0$ is dimensionless and $\delta>0$ prevents an overly small denominator. These are standard general algorithm formulas; no cross-device universal step size is specified here.

#### Recursive least squares (RLS)

For the exponentially weighted objective

$$
J_t(w)=\sum_{i=1}^t\alpha^{t-i}(y_i-w^\top r_i)^2,\quad 0<\alpha\le1,
$$

the standard recursion is

$$
k_t=\frac{P_{t-1}r_t}{\alpha+r_t^\top P_{t-1}r_t},\quad
w_t=w_{t-1}+k_t(y_t-r_t^\top w_{t-1}),
$$

$$
P_t=\alpha^{-1}(P_{t-1}-k_t r_t^\top P_{t-1}).
$$

$P$ is an inverse estimate of the weighted reference correlation matrix and needs regularization at initialization. A smaller forgetting factor $\alpha$ generally tracks faster but makes the model more likely to absorb transient target EEG; $\alpha$ near 1 gives a longer memory. He et al. studied adaptive EOG filtering; Mucarquer et al. used an EMG array to provide references for RLS and combined it with EEMD-CCA (He et al., 2004, Med Biol Eng Comput; Mucarquer et al., 2020, IEEE Trans Instrum Meas).

Real-time applications should save calibration initialization, update intervals, freeze conditions, and fault states. Coefficients can be updated only within reliable calibration windows where representative contamination is detected, but that rule's performance must be verified for the specific task. Filter divergence, reference loss, and model drift must not silently output "clean" results.

### 7. EMG reference waveform regression: multiple muscle groups and phase

Multichannel EMG references suit tasks where sensors can be placed near the actual contaminating muscle groups. One must distinguish the raw bipolar EMG waveform from activity intensity after rectification, RMS, or envelope extraction. If the contamination is instantaneous linear voltage superposition, the raw waveform (or an adapted filtered version) preserves sign and phase information; a rectified envelope generally cannot predict the raw signed myoelectric potential at a single sample and is only suitable for explaining power or state.

Let $m_j(t)$ be each muscle-group reference waveform and $h_{cj}$ the propagation filter, so that

$$
y_c(t)=s_c(t)+\sum_j(h_{cj}*m_j)(t)+e_c(t).
$$

Electrode position, muscle contraction state, and reference method determine the identifiability of $h_{cj}$. Statistical independence of muscle groups from target EEG is especially unreliable in movement tasks; if neural activity precedes or drives muscle activity, regression can suppress genuine brain–muscle association. When analyzing corticomuscular coherence, regressing EEG directly on EMG changes the very relationship under study and cannot be a default preprocessing step.

Mucarquer et al. combined ensemble empirical mode decomposition (EEMD), canonical correlation analysis (CCA), and EMG-array RLS filtering to adaptively subtract myoelectric contamination at the CCA-component level. The motivation was to use external muscle-group observations to improve post-decomposition correction specificity, rather than judging all components myogenic solely by high frequency or low autocorrelation. This combination involves three stages—decomposition, reference regression, and reconstruction; this node covers only the regression and verification stages (Mucarquer et al., 2020, IEEE Trans Instrum Meas).

### 8. Feature-level myoelectric power residualization

When no independent EMG waveform reference is available, some methods use EEG high-frequency power where muscle activity is relatively prominent as a proxy, e.g. 70–80 Hz. For trial $i$, let the target-band power be $p_i$, the myoelectric proxy $m_i$, and the task condition $d_i$, giving

$$
g(p_i)=\beta_0+\beta_d d_i+\gamma g_m(m_i)+\epsilon_i .
$$

$g,g_m$ can be log or other explicitly specified transforms. If $p_i$ is integrated band power (V$^2$), the log must specify a reference unit; if dB is used, it corresponds to $10\log_{10}$ of a power ratio. The spectral estimation method, window length, overlap, frequency resolution, filtering, and line-noise influence should be recorded.

Here $\gamma$ describes a statistical power association, not potential propagation. A corrected value such as $g(p_i)-\hat\gamma g_m(m_i)$ can additionally retain a specified intercept or reference power level; if the task effect is desired, use $\hat\beta_d$ from the joint model. The two outputs differ in meaning from a simple residual. If the task genuinely changes high-frequency neural activity, the proxy contains real target information; even if the high frequency is mainly myogenic, the power relationship across frequencies is not constant.

From the waveform additive model $y=s+a$, the spectral power within a window is

$$
P_y(f)=P_s(f)+P_a(f)+2\operatorname{Re}\{S(f)A(f)^*\},
$$

where $S,A$ are frequency-domain coefficients under the same normalization; the cross term is generally nonzero. Even if its expectation is zero, $\log(P_s+P_a)$ is not equal to $\log P_s+\log P_a$. Power residualization is therefore not an exact physical inversion of waveform-level contamination.

McMenamin et al. compared four power-residualization strategies: across subjects, across-subject differences, within-subject by condition, and within-subject by epoch. The within-subject epoch-wise strategy performed best in their scalp-alpha analysis, and they discussed proxies at 45–200 Hz and 70–80 Hz; however, none of the compared regression schemes achieved adequate validity in their LORETA source space. The paper explicitly states that application to higher target bands still needs validation. It cannot serve as a general gamma-band muscle-recovery scheme (McMenamin et al., 2009, Psychophysiology).

### 9. Technical boundaries with other artifact-removal methods

| Method | Main basis | Output and risk |
| --- | --- | --- |
| EOG/EMG waveform regression | External reference time series | Can preserve time series; reference containing EEG and omitted sources causes bias |
| Myoelectric power residualization | Spectral proxy and statistical association | Corrects features or effects, does not restore raw waveforms |
| ICA | Multichannel statistical source separation | Can remove candidate components; mixed components lose neural activity |
| ASR | Deviation from a calibration spatial covariance | Local reconstruction; does not identify specific physiological sources |
| Epoch rejection | Quality criteria and contamination level | Avoids forcing recovery of severely contaminated data; may cause selection bias |

Wallstrom et al., comparing regression, PCA, and ICA on real and simulated EEG, found adaptive EOG prefiltering improved regression and that ICA in their configuration produced power distortion at 5–20 Hz. Plöchl et al., in an eye-tracker-assisted experiment, obtained better handling of multiple eye-movement components with ICA. The two used different metrics, algorithms, and data, so no task-independent overall ranking can be given (Wallstrom et al., 2004, Int J Psychophysiol; Plöchl et al., 2012, Front Hum Neurosci).

## Implementation pipeline and key parameters

### 1. Acquisition and calibration

1. Clarify whether the target is ERP, motor-imagery ERD, gamma power, corticomuscular coupling, or another task, and determine whether EOG/EMG is contamination, an auxiliary control, or the object of study.
2. Record independent references for horizontal eye movement, vertical eye movement, blinks, and actually active muscle groups; save reference electrode positions, orientation, common reference, units, and signal polarity.
3. Use synchronized acquisition wherever possible; check clock, sampling rate, anti-aliasing, and filter group delay; calibrate eye movements and muscle activity with task time markers.
4. Exclude disconnections, clipping, severe movement, and persistent bad channels in reference and EEG. If the reference fails, do not fill with zeros as if contamination-free.
5. Fit reference propagation coefficients separately in representative calibration or training data; compare joint static, type-specific, lagged, and adaptive models. For power-level methods, specify spectral estimation, hierarchical statistical models, and output use.
6. Apply the model to recordings compatible with fitting conditions, saving each reference's estimated contribution, raw data, correction result, events, and unusability markers.
7. Compare waveforms, bands, spatial distributions, and decoding results on independent tasks or artifact events; where unidentifiable, choose rejection rather than forced regression.

The above is organized as implementation advice from classical regression and validation studies (Croft & Barry, 2000, Neurophysiol Clin; Plöchl et al., 2012, Front Hum Neurosci; Mucarquer et al., 2020, IEEE Trans Instrum Meas).

### 2. Key parameters

| Parameter | Type/unit | Basis for recording and setting |
| --- | --- | --- |
| EOG lead count and layout | electrodes, coordinates, polarity | Distinguish HEOG, VEOG, eyelid, and saccade contamination |
| EMG muscle groups and reference method | muscle, leads, coordinates | Cover actual contamination sources; forearm EMG must not be treated as a proxy for all cranial muscles |
| Sampling rate and synchronization | Hz, ms | Verify against target band and transient spikes |
| Reference/target filtering | Hz, order, phase | Record separately; avoid mistaking delay for propagation change |
| Fitting data and calibration events | s, trial count, type | Represent test-period states, avoid label leakage |
| Regression method | OLS, ridge, joint/type-specific | Check reference correlation, model rank, and held-out error |
| FIR length | samples, ms | Cover transfer delay, control overfitting and buffering |
| LMS step size or RLS forgetting factor | numeric | Check convergence, update, and tracking behavior |
| Power proxy band | Hz | Consider genuine neural activity, line frequency, and device bandwidth |
| Feature transform, hierarchical model | log, dB, hierarchy | Clarify the distinction between statistical effect and waveform recovery |
| Failure state and fallback | mask, threshold | Suppress invalid output on reference loss, clipping, divergence |

Low-pass filtering of EOG can reduce non-target high-frequency neural components in the reference but can also lose genuine contamination reference information such as extraocular muscle spikes. The cutoff must be verified against the artifact type to be removed and the target neural band, not applied unconditionally. Plöchl et al.'s results on saccadic spikes and eyelid components provide a physiological basis for this limit (Plöchl et al., 2012, Front Hum Neurosci).

### 3. Software reproduction entry

MNE-Python 1.13.2's `mne.preprocessing.EOGRegression` provides configuration options such as `picks`, `picks_artifact`, `exclude`, and `proj`, with `fit()` for fitting and `apply()` for application. The official tutorial demonstrates regression on continuous or epoched EEG/EOG data, also showing fitting on a copy with the evoked average subtracted and fitting on artifact events, then applying to original data; re-check the ERP baseline (MNE-Python, 1.13.2, Regression tutorial; MNE-Python, 1.13.2, EOGRegression).

Before application, verify channel selection, projection state, and average-reference compatibility, and save estimated coefficients with the raw data. Designating another reference via `picks_artifact` merely means the software can perform linear regression, not that it has been validated for a specific EMG muscle group, band, or task. This round obtained the official interfaces and tutorial body but did not re-run the examples.

## Performance evaluation and quality control

### 1. Three independent evaluation levels

| Level | Metrics | Interpretation limits |
| --- | --- | --- |
| Artifact attenuation | EOG/EMG event-aligned averages, peak-to-peak, RMS, spectral residuals | Residual reduction can also come from removing target activity |
| Neural fidelity | ERP amplitude and latency, ERD, spectrum and phase, topography, source estimates | With no known ground truth, combine independent tasks or simulation |
| Downstream validity | Independent classification/regression performance, false-trigger rate, cross-session stability | High accuracy may rely on residual eye movement or muscle activity |

For known injected contamination and a contamination-free reference $s$, define

$$
NRMSE=\frac{\|\hat s-s\|_2}{\|s\|_2},\qquad
\Delta P(f)=10\log_{10}\frac{P_{\hat s}(f)}{P_s(f)} .
$$

The denominator must be nonzero, power positive, and the same window, units, and reference used. The former reflects overall waveform error, the latter frequency-specific distortion. Contamination peak amplitude attenuation can also be estimated from independent reference events:

$$
A_{\rm dB}=20\log_{10}(A_{\rm before}/A_{\rm after}).
$$

This value must not be conflated with a neural-fidelity error metric. If the output is already at the noise floor or masked, record the measurement limit.

### 2. Avoiding validation loops

A training-period OLS residual being uncorrelated with the reference is a definitional result; to evaluate model generalization, use events, sessions, or recordings not involved in weight estimation. If EOG prediction or EMG power is used as the correction basis and the reduction of correlation in the same training variable is then used as the sole evaluation, that is effectively re-evaluating the fitting objective.

Controlled experiments should vary neural and non-neural factors independently, e.g. crossing an alpha-block condition with muscle-relaxation/contraction conditions, checking whether reducing the myogenic main effect preserves the neural main effect and interaction. McMenamin et al. used such a factorial design to compare myogenic regression with subsequent ICA correction, showing that scalp and source-space validation cannot substitute for each other (McMenamin et al., 2009, Psychophysiology; McMenamin et al., 2010, NeuroImage).

### 3. Source localization and statistical inference

If waveform regression is written as $Y_{\rm clean}=Y-R\hat B$, its effect depends on the common generative relationship between reference and target; if the reference is linearly constructed from the same sensor data, it can act as a fixed spatial projection and change data rank, covariance, and forward-model compatibility. If it is an external time-series reference, EEG rank should not simply be assumed to drop by $q$; on the contrary, external noise may be injected. Actual singular values, covariance, and effective data coverage should be measured.

Direct source localization after power residualization requires particular caution: source estimation is an inverse problem with spatial and statistical assumptions, and sensor-space residuals do not necessarily correspond to physically realizable neural source activity. McMenamin et al.'s LORETA validation result is an empirical limit of this problem, not proof that all other inverse algorithms must fail (McMenamin et al., 2009, Psychophysiology).

## Relationship to brain–computer interfaces

In EEG BCIs, eye movements and EMG can be contamination or intentional control signals in hybrid BCIs. For a system claimed to be controlled by brain activity, the independent decodability of non-target EMG and eye movements should be part of validation. In motor imagery in particular, slight actual contractions can correlate with class; in visual BCIs, saccade direction, gaze strategy, or blinks can also carry label information.

A recommended comparison uses the same data split: decoding raw EEG, decoding corrected EEG, decoding EOG/EMG only, and appropriate controlled-task comparisons. When high accuracy can be obtained from auxiliary physiological signals alone, EEG classification success alone cannot prove use of target neural signals; conversely, a drop in accuracy after artifact removal does not necessarily prove the method wrong—it may mean the original decoding relied on contamination.

Fixed-coefficient regression and causal adaptive filtering are computationally applicable to real-time processing. Schlögl et al.'s automatic EOG regression work provides validation of automatic correction on continuous recordings, but the proportion of artifact periods in blind review is not BCI accuracy. Mucarquer et al.'s EMG-array study mainly evaluated reconstruction performance in contamination simulation; its low computational load is not equivalent to a measured full BCI closed-loop latency (Schlögl et al., 2007, Clin Neurophysiol; Mucarquer et al., 2020, IEEE Trans Instrum Meas).

## Representative studies and reproduction information

### Gratton, Coles, and Donchin (1983): ERP ocular regression

Estimated propagation factors from experimental-trial EEG/EOG, removed stimulus-locked variation before estimation, computed coefficients separately for blinks and eye movements, and then applied them to the original trials. The study established the classical approach of protecting evoked responses while correcting eye-source contamination. Verification scope: PubMed and publisher abstracts; original specific event-detection and coefficient-selection details await full-text review (Gratton et al., 1983, Electroencephalogr Clin Neurophysiol).

### Croft and Barry: regression strategies and error sources

- Aligned-artifact average study: through interference manipulation in real data and computer simulation, examined propagation-factor disturbance, eye-movement amplitude, and neural-activity propagation effects, proposing an aligned-average scheme (Croft & Barry, 1998, Electroencephalogr Clin Neurophysiol).
- Simultaneous regression comparison: varied HEOG–VEOG correlation in simulation and measured recovery quality by the correlation of corrected results with contamination-free EEG; simultaneous regression outperformed the compared single-channel and multi-stage methods, with the advantage growing with reference correlation (Croft & Barry, 2000, Psychophysiology).
- Review: systematically discussed calibration, regression domain, number of EOG channels, coefficient-estimation error, and correction error. Verification scope above is mainly complete abstracts; simulation conclusions are not extended to all eye-movement sources (Croft & Barry, 2000, Neurophysiol Clin).

### Schlögl et al. (2007): automatic ocular correction

18 recordings of about 6 min each, 22 channels; two experts blindly rated raw and corrected data. About 5.9% ocular contamination was identified in raw data and about 4.7% of data corrected; after correction, a further 1.9% of data were identified by experts as previously unrecognized ocular contamination. The numbers are the paper's recording-period accounting, not neural-recovery accuracy or artifact-detection recall. Verification: publisher abstract and PubMed record (Schlögl et al., 2007, Clin Neurophysiol).

### Wallstrom et al. (2004): algorithm comparison on real and simulated recordings

Compared regression, PCA, and ICA, evaluated spectral metrics across epoch lengths, and proposed an improvement using Bayesian adaptive regression splines to prefilter EOG. The abstract reports that this filtering improved regression, shorter epochs improved alpha/beta power estimates but harmed theta and some time-domain features, and ICA had 5–20 Hz power distortion in their comparison. Verification: PubMed abstract; specific implementation parameters not fully obtained (Wallstrom et al., 2004, Int J Psychophysiol).

### Plöchl et al. (2012): eye tracker, EOG, and multiple-source contamination

Used synchronized eye tracking and 64-channel EEG with a guided eye-movement paradigm. Compared two- and three-spatial-component regression models and ICA. Figure 9 in the original shows regression did not fully eliminate blink and eye-movement offsets; some posterior channels showed blink over-correction and saccade under-correction; an additional axial EOG reference could introduce correlated neural activity. The study proposed using differences in component activation between saccade and fixation periods to identify ICA artifact components, with expert-classification ROC AUC above 0.99—a component-discrimination metric, not sample-by-sample recovery accuracy. Verification: Frontiers open full text "Artifact correction", Figure 9, PubMed abstract (Plöchl et al., 2012, Front Hum Neurosci).

### McMenamin et al. (2009, 2010): limits of scalp and source-space myogenic correction

The 2009 study recorded 17 subjects with a factorial design of neural and myogenic activity, testing sensitivity and specificity of four power-residualization methods. The within-subject epoch-wise method performed better in scalp-alpha correction, but none of the compared regression methods achieved adequate results in LORETA source space. The body discusses the applicability of 45–200 Hz or 70–80 Hz proxies and notes gamma correction still needs study (McMenamin et al., 2009, Psychophysiology).

The 2010 ICA validation likewise used neural and myogenic manipulation in 17 subjects; some ICA schemes outperformed existing regression methods on the scalp, but source-space validity remained low, with removed EEG variance reaching roughly one-third to three-quarters. Removed variance must not be interpreted as accurately identified contamination. Verification scope: 2009 abstract and discussion index; 2010 PubMed abstract (McMenamin et al., 2010, NeuroImage).

### Whitham et al. (2007): independent physiological reference of EMG contamination

Two subjects performed a related task with and without neuromuscular blockade, with 10–200-fold differences in power above 20 Hz. The study provides evidence that myogenic contribution can be very substantial, but the sample and experimental conditions are special; it is not a recommendation to perform neuromuscular blockade to calibrate a BCI, nor does it establish a cross-individual high-frequency rejection criterion. Verification scope: full PubMed abstract (Whitham et al., 2007, Clin Neurophysiol).

### Mucarquer et al. (2020): EMG-array-enhanced adaptive regression

Constructed multiple linear contamination simulations from real and synthetic EEG/EMG and applied EMG-array RLS filtering to components after EEMD-CCA. Comparing different reference counts, performance improved markedly from 2 to 16 EMG channels, with no significant additional gain up to 128. This is a reference-count experiment under simulation, not a conclusion that humans should have 128 electrodes, or that 16 electrodes guarantee validity. Verification scope: full PubMed abstract and institutional bibliography; complete electrode layout, filtering parameters, and computation time await full-text reproduction (Mucarquer et al., 2020, IEEE Trans Instrum Meas).

## Applicability limits and failure conditions

- When the reference correlates with genuine neural activity, contains brain electric fields, or is driven by the same task, regression cannot guarantee selective removal of non-neural contributions.
- A single reference cannot represent multiple independent eye-movement sources or all muscle groups; EMG has broad frequency and spatial heterogeneity and cannot be identified by a high-frequency threshold alone.
- Waveform regression, power residualization, and source-space correction have different targets and cannot substitute for each other or turn feature residuals into recovered EEG.
- When propagation coefficients change with eye-movement type, head position, electrode reference, or contact, a fixed model may under- or over-correct; adaptive updates can also over-track genuine EEG.
- Saturation, disconnection, and severe electrode movement beyond the linear superposition model require explicitly marking unusable data.
- For eye-movement-related cognitive processes, corticomuscular coherence, movement execution, and hybrid BCIs, auxiliary activity may be the research target or intentional control channel; direct regression changes the research question.
- Scalp metrics of existing methods cannot replace independent validation of source space, task decoding, and actual closed loop. This node provides no unified filtering frequency, propagation coefficient, or adaptive parameter.
- This round did not run algorithms or complete cross-session independent reproduction; some sources were verified only by abstract and body index, and a draft remains pending further review.

## Related nodes

- **Independent component analysis for artifact removal (ICA)**: component identification and selective reconstruction based on statistical decomposition.
- **Artifact subspace reconstruction (ASR)**: detection and estimated reconstruction of short high-amplitude abnormal subspaces.
- **Bad-channel interpolation and epoch rejection**: handling unusable channels and data intervals not suited to regression.
- **Stimulus artifact suppression**: different contamination scenarios related to stimulus references and spatial regression.

The above names correspond to provided node titles; actual knowledge-base file names have not been verified, so plain text is used and no unconfirmed wikilinks are created.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Gratton et al., 1983, Electroencephalogr Clin Neurophysiol) | Gratton G, Coles MG, Donchin E. 1983. A new method for off-line removal of ocular artifact | 55(4):468–484 | [DOI](https://doi.org/10.1016/0013-4694\(83\)90135-9) | classical method | abstract; removing stimulus-locked variation and classified propagation coefficients |
| (Croft & Barry, 2000, Neurophysiol Clin) | Croft RJ, Barry RJ. 2000. Removal of ocular artifact from the EEG: a review | Neurophysiol Clin | [PubMed](https://pubmed.ncbi.nlm.nih.gov/10740792/) | review | abstract; regression methods and error layering |
| (Croft & Barry, 2000, Psychophysiology) | Croft RJ, Barry RJ. 2000. EOG correction: which regression should we use? | 37(1):123–125 | [DOI](https://doi.org/10.1111/1469-8986.3710123) | simulation comparison | abstract; simultaneous regression and reference collinearity |
| (Croft & Barry, 1998, Electroencephalogr Clin Neurophysiol) | Croft RJ, Barry RJ. 1998. EOG correction: a new aligned-artifact average solution | 107(6):395–401 | [DOI](https://doi.org/10.1016/S0013-4694\(98\)00087-X) | method validation | abstract; aligned averaging and propagation coefficients |
| (Plöchl et al., 2012, Front Hum Neurosci) | Plöchl M, Ossandón JP, König P. 2012. Combining EEG and eye tracking: identification, characterization, and correction of eye movement artifacts in electroencephalographic data | 6:278 | [DOI](https://doi.org/10.3389/fnhum.2012.00278) | original validation | open full text and Figure 9; multiple eye-movement sources, regression distortion |
| (McMenamin et al., 2009, Psychophysiology) | McMenamin BW, Shackman AJ, Maxwell JS, Greischar LL, Davidson RJ. 2009. Validation of regression-based myogenic correction techniques for scalp and source-localized EEG | 46:578–592 | [DOI](https://doi.org/10.1111/j.1469-8986.2009.00787.x) | original validation | abstract, body discussion; power regression and source-space failure |
| (McMenamin et al., 2010, NeuroImage) | McMenamin BW et al. 2010. Validation of ICA-based myogenic artifact correction for scalp and source-localized EEG | NeuroImage | [PubMed](https://pubmed.ncbi.nlm.nih.gov/19833218/) | original validation | abstract; limits of ICA myogenic correction |
| (Whitham et al., 2007, Clin Neurophysiol) | Whitham EM et al. 2007. Scalp electrical recording during paralysis: quantitative evidence that EEG frequencies above 20 Hz are contaminated by EMG | 118(8):1877–1888 | [DOI](https://doi.org/10.1016/j.clinph.2007.04.027) | original physiological study | abstract; neuromuscular-blockade comparison, 2 subjects |
| (Hipp & Siegel, 2013, Front Hum Neurosci) | Hipp JF, Siegel M. 2013. Dissociating neuronal gamma-band activity from cranial and ocular muscle activity in EEG | 7:338 | [DOI](https://doi.org/10.3389/fnhum.2013.00338) | original study | abstract excerpt; cranial muscle and microsaccade contamination |
| (He et al., 2004, Med Biol Eng Comput) | He P, Wilson G, Russell C. 2004. Removal of ocular artifacts from electro-encephalogram by adaptive filtering | 42(3):407–412 | [DOI](https://doi.org/10.1007/BF02344717) | method study | bibliography and abstract excerpt; adaptive regression, full parameters not verified |
| (Mucarquer et al., 2020, IEEE Trans Instrum Meas) | Mucarquer JA, Prado P, Escobar MJ, El-Deredy W, Zañartu M. 2020. Improving EEG Muscle Artifact Removal With an EMG Array | 69(3):815–824 | [DOI](https://doi.org/10.1109/TIM.2019.2906967) | method and simulation validation | full abstract; EEMD-CCA, EMG RLS |
| (Schlögl et al., 2007, Clin Neurophysiol) | Schlögl A et al. 2007. A fully automated correction method of EOG artifacts in EEG recordings | 118(1):98–104 | [DOI](https://doi.org/10.1016/j.clinph.2006.09.003) | original validation | publisher abstract; blind-reviewed automatic correction |
| (Wallstrom et al., 2004, Int J Psychophysiol) | Wallstrom GL et al. 2004. Automatic correction of ocular artifacts in the EEG: a comparison of regression-based and component-based methods | Int J Psychophysiol | [PubMed](https://pubmed.ncbi.nlm.nih.gov/15210288/) | comparison study | abstract; spectral and epoch-length effects |
| (MNE-Python, 1.13.2, Regression tutorial) | MNE-Python. Repairing artifacts with regression | 1.13.2; verified 2026-12-08 | [Official tutorial](https://mne.tools/stable/auto_tutorials/preprocessing/35_artifact_correction_regression.html) | official documentation | fit/apply and ERP baseline; not executed |
| (MNE-Python, 1.13.2, EOGRegression) | MNE-Python. mne.preprocessing.EOGRegression | 1.13.2; verified 2026-12-08 | [API](https://mne.tools/stable/generated/mne.preprocessing.EOGRegression.html) | official documentation | reference selection and configuration |
