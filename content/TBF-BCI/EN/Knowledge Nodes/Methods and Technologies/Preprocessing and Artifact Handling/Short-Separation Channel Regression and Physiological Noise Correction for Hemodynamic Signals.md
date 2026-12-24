---
publish: true
aliases:
  - Short-separation regression
  - Short-channel regression
  - SS regression
  - Physiological noise correction in fNIRS
title: Short-Separation Channel Regression and Physiological Noise Correction for Hemodynamic Signals
description: Superficial hemodynamic confounding in functional near-infrared spectroscopy, short-separation channel design, joint generalized linear models, time-lag and dynamic regression, statistical inference, and real-time BCI validation.
created: 2026-12-19T06:26:15.204Z
---

# Short-Separation Channel Regression and Physiological Noise Correction for Hemodynamic Signals

> **In one sentence:** Short-separation regression and physiological noise correction for hemodynamic signals uses short source–detector separation near-infrared measurements and other synchronized physiological references to estimate non-target hemodynamic changes in long-separation fNIRS signals, improving the specificity of estimates of hemodynamic responses related to neural activity (Gagnon et al., 2011, NeuroImage; Yücel et al., 2021, Neurophotonics).

## Quick understanding

Functional near-infrared spectroscopy (fNIRS) infers hemoglobin changes from near-infrared light propagating between scalp-mounted sources and detectors. Light passes through scalp, skull, and brain tissue; standard long-separation channels do not measure cortex alone, and scalp vascular changes with cardiac cycle, respiration, blood pressure, and sympathetic activity also enter the signal. Some changes appear with the task and therefore cannot be removed simply by trial averaging or band-pass filtering.

Short-separation channels (SS) mainly measure hemodynamic changes in superficial tissue. Using them to predict changes shared with long-separation channels (LS) and then distinguishing that predicted portion from the task response can reduce superficial physiological confounding. But the short-separation channel is not absolutely pure scalp ground truth; systemic physiological activity can also genuinely alter cerebral blood flow. The corrected signal is an estimate dependent on the reference and model, not a directly measured pure neural activity (Tachtsidis & Scholkmann, 2016, Neurophotonics).

## Method objectives and applicability conditions

### Objects, input, and output

- Objects: mainly multi-distance scalp measurements from continuous-wave fNIRS (CW-fNIRS), covering concentration changes of HbO (oxyhemoglobin) and HbR (deoxyhemoglobin). The "hemodynamic signals" in the node title are understood as hemodynamic signals; conventional CW-fNIRS does not directly measure absolute cerebral blood flow (CBF).
- Input: light intensity at each wavelength or converted optical density, HbO/HbR concentration changes, source and detector coordinates and pairing relationships for short- and long-separation channels, time stamps, event design, quality masks; optional continuous blood pressure, respiration, photoplethysmography (PPG), ECG, end-tidal CO₂, and acceleration.
- Output: estimated contributions of superficial and other physiological confounds, corrected waveforms, task hemodynamic response functions (HRF), regression coefficients and uncertainty, quality-control records.
- Goals: reduce false positives, false negatives, and estimate variance caused by non-target physiological fluctuations at the specified task, frequency band, and spatial scale, rather than maximally suppressing total signal power.
- Scope: fMRI methods such as RETROICOR, transcranial Doppler, and diffuse correlation spectroscopy blood-flow estimates are related but distinct measurement techniques and do not directly inherit this node's source–detector geometry and concentration model.

### Confounds to distinguish

| Component | Typical source | Effect on regression |
| --- | --- | --- |
| Superficial non-task-locked flow changes | cardiac cycle, respiration, blood pressure, vasomotion | short-separation reference can capture part of the shared changes |
| Superficial task-locked changes | emotion, cognitive load, sympathetic response causing scalp perfusion changes | collinear with HRF, may persist after averaging |
| Brain-internal non-neurally driven flow changes | systemic blood pressure, CO₂, cerebrovascular reactivity | even if the source is inside the brain, it is not neurovascular coupling |
| Genuine task-related HRF | local neural activity changes blood oxygenation via neurovascular coupling | should be preserved; its shape and amplitude are not constant |
| Optical movement artifacts | optode displacement, hair occlusion, contact-pressure changes | can form jumps or saturation; not a stable superficial flow reference |
| Instrument noise | low light intensity, ambient light, detector nonlinearity | confirm data validity first; missing data cannot be recovered by regression |

Basis: (Kirilina et al., 2012, NeuroImage); (Tachtsidis & Scholkmann, 2016, Neurophotonics); (Yücel et al., 2021, Neurophotonics).

### Main assumptions and identifiability

1. SS has sufficient superficial sensitivity and relatively low cortical sensitivity, and can represent the superficial contribution of the target LS.
2. Physiological references and target recordings are time-aligned, and the transfer relationship can be approximated by the chosen linear, lagged, or dynamic model.
3. References are not severely contaminated by independent hardware faults; missing data, clipping, and optode movement are marked.
4. There is sufficient distinguishable information between task and physiological changes. Even if model residuals are small, two fully collinear task and physiological terms cannot be uniquely estimated.
5. For prediction applications, fitting, regressor selection, and dynamic updating conform to the actually available temporal information and training-data range.

## Basic principles

### 1. Optical measurement and two-layer sensitivity

For wavelength $\lambda$, source–detector separation $\rho$, detected light intensity $I_\lambda(t)$, and reference intensity $I_{\lambda,0}>0$, define the change in optical density using the natural logarithm:

$$
\Delta OD_\lambda(t)=-\ln[I_\lambda(t)/I_{\lambda,0}].
$$

Under small changes and approximately stable scattering path, a common form of the modified Beer–Lambert law (MBLL) for concentration is

$$
\begin{bmatrix}\Delta OD_{\lambda_1}\\\Delta OD_{\lambda_2}\end{bmatrix}
=
\begin{bmatrix}
L_{\lambda_1}\epsilon_{\lambda_1,O}&L_{\lambda_1}\epsilon_{\lambda_1,R}\\
L_{\lambda_2}\epsilon_{\lambda_2,O}&L_{\lambda_2}\epsilon_{\lambda_2,R}
\end{bmatrix}
\begin{bmatrix}\Delta c_O\\\Delta c_R\end{bmatrix},
\quad L_\lambda=\rho\,DPF_\lambda.
$$

$DPF$ is the dimensionless differential pathlength factor; if concentration is in mol/L and length in cm, extinction coefficients must use L/(mol·cm) and be consistent with the natural-log convention. When using decimal extinction coefficients, $\ln 10$ must be handled consistently. The output is a concentration change under a given pathlength model, not an accurate local tissue concentration or flow velocity. Different separations, wavelengths, and tissue optical properties affect conversion and sensitivity (Yücel et al., 2021, Neurophotonics).

For a given hemoglobin chromophore, use a two-layer approximation:

$$
\begin{bmatrix}y_L\\y_S\end{bmatrix}
=
\begin{bmatrix}a_{LC}&a_{LE}\\a_{SC}&a_{SE}\end{bmatrix}
\begin{bmatrix}c\\e\end{bmatrix}
+\begin{bmatrix}n_L\\n_S\end{bmatrix}.
$$

$c,e$ are brain and extra-brain hemodynamic representations, and $a$ are corresponding sensitivity weights; real sensitivity is spatially distributed and wavelength-dependent, not a uniform two layer. If there is only one common superficial mode and $a_{SE}\ne0$, the ideal subtraction coefficient $\gamma=a_{LE}/a_{SE}$ gives

$$
y_L-\gamma y_S=(a_{LC}-\gamma a_{SC})c+n_L-\gamma n_S.
$$

This is an algebraic expansion of the two-layer approximation and directly shows two problems: if SS contains cortical contribution, subtraction can attenuate the genuine response; SS noise also propagates into the output. Exact recovery additionally requires the sensitivity matrix to have sufficient rank and parameters to be estimable. Substituting SS/LS correlation for optical sensitivity cannot prove separation between layers. Brigadoi and Cooper's Monte Carlo work used relative brain sensitivity as a design metric rather than defining "purely superficial" by separation alone (Brigadoi & Cooper, 2015, Neurophotonics).

### 2. Two distinct spatial distances

| Concept | Definition | Role |
| --- | --- | --- |
| Source–detector separation within the short-separation channel | distance from SS source to SS detector | controls tissue sampling depth and cortical sensitivity |
| Relative position of SS and LS channels | spatial distance between the midpoints or other definitions of the two channels | determines whether SS can represent superficial vascular changes sampled by LS |
| Source–detector separation within the long-separation channel | distance from LS source to LS detector | affects cortical sensitivity, attenuation, and measurement SNR |

Do not confuse "about 8 mm internal SS separation" with "SS about 15 mm relative to LS".

Yücel et al.'s guidelines give short-separation configurations below 15 mm and an example of about 8 mm in adults. Brigadoi and Cooper, targeting 5% brain sensitivity of SS relative to standard channels, obtained 8.4 mm in a typical adult model and 2.15 mm in a full-term newborn model; the guidelines' rough infant configuration is not identical to that specific simulation criterion. Neither constitutes a hard rule for all head regions, ages, and devices (Brigadoi & Cooper, 2015, Neurophotonics; Yücel et al., 2021, Neurophotonics).

Gagnon et al. showed superficial interference has spatial differences: the farther SS is from the target LS, the smaller the improvement it may provide. Double-ended SS (near the long-channel source end and detector end) is a design direction for further characterizing local superficial confounds (Gagnon et al., 2012, NeuroImage; Gagnon et al., 2014, NeuroImage). Layout should therefore be planned before acquisition, not by placing one SS at an arbitrary location and assuming all long channels can be effectively corrected.

### 3. Timescales of physiological fluctuations and confounding paths

| Fluctuation | Typical frequency order | Analytical implication |
| --- | --- | --- |
| Cardiac cycle | about 1 Hz | observable via pulse/ECG and SS; can alias when undersampled |
| Respiration | about 0.3 Hz | varies with breathing rate; can also cause slow changes via CO₂ |
| Mayer waves | about 0.1 Hz | overlaps typical task HRF in frequency, may have propagation delay |
| Very-low-frequency changes | about 0.01–0.05 Hz | overlaps long-block tasks, resting connectivity, and drift |

These are physiological magnitudes, not universal filter cutoffs. They can change with population, posture, movement, task, and breathing state (Klein, 2024, Front Neuroergon). Filtering out cardiac activity with low-pass does not prove low-frequency components come from the brain; overly strong high-pass can delete block-task responses.

Kirilina et al., using fNIRS, fMRI, MR angiography, and peripheral physiological monitoring, observed in a continuous frontal task that task-related superficial changes spatially co-localized with scalp draining veins, mainly reflecting HbO changes. Their interpretation involves sympathetic vasoconstriction and venous volume changes; this provides experimental evidence of task-locked scalp confounding, not that all tasks necessarily produce flow changes in the same direction (Kirilina et al., 2012, NeuroImage).

### 4. Static regression and joint GLM

Let a single LS concentration series be $\boldsymbol y\in\mathbb R^T$, reference matrix $Z\in\mathbb R^{T\times q}$ with synchronized SS or other references as columns, with mean and drift handled by design. The simplest reference subtraction is

$$
\hat{\boldsymbol\gamma}=Z^+\boldsymbol y,\quad
\boldsymbol y_{\rm reg}=\boldsymbol y-Z\hat{\boldsymbol\gamma}.
$$

$+$ is the Moore–Penrose pseudoinverse. If target and reference are both in μmol/L, coefficients are dimensionless; for references in mmHg, respiratory-band voltage, etc., coefficients have corresponding units. Because $Z^+\boldsymbol y$ also fits task components correlated with the reference, direct residualization risks signal loss.

A more appropriate framework for task inference is the joint generalized linear model (GLM):

$$
\boldsymbol y=H\boldsymbol\beta+Z\boldsymbol\gamma+D\boldsymbol\delta+\boldsymbol\varepsilon
=A\boldsymbol\theta+\boldsymbol\varepsilon,\qquad A=[H\; Z\; D].
$$

$H$ is the task-response design (event sequence convolved with HRF or FIR basis functions), $D$ is intercept, drift, and other terms. For task $k$, with event function $u_k$ and HRF basis $h_j$, $H_{kj}(t)=(u_k*h_j)(t)$. Coefficient units depend on basis normalization. If $H$ uses dimensionless unit-amplitude basis functions, $\beta$ has the same units as concentration.

After joint fitting, distinguish:

- Task response estimate: $H\hat{\boldsymbol\beta}$.
- Time series after removing specified confounds: $\boldsymbol y-Z\hat{\boldsymbol\gamma}-D\hat{\boldsymbol\delta}$ (whether to remove intercept or drift depends on output use).
- GLM residual: $\boldsymbol y-A\hat{\boldsymbol\theta}$, in which the task term has also been removed and cannot be treated as a corrected series preserving the task response.

The above is the mathematical formulation of joint GLM; Gagnon et al. (2011) compared joint dynamic estimation with independent filtering, and Santosa et al. (2020) compared multiple correction strategies (Gagnon et al., 2011, NeuroImage; Santosa et al., 2020, Neurophotonics).

#### Collinearity and the two-stage regression error

Let $N=[Z\;D]$ and $M_N=I-NN^+$. Under ordinary least squares (OLS) with full column rank of the task-residualized design, the Frisch–Waugh–Lovell equivalence gives

$$
\hat{\boldsymbol\beta}=(H^\top M_N H)^{-1}H^\top M_N\boldsymbol y .
$$

That is, only after removing the same confounds from both observations and task design and then fitting is the result equivalent to the task coefficients of joint OLS. Regressing SS on $\boldsymbol y$ alone and then fitting with unresidualized $H$ is generally not equivalent. If $M_N H=0$, the task lies entirely in the confound subspace and task coefficients are unidentifiable; using a pseudoinverse or ridge regression only introduces a particular estimation choice and cannot create separation evidence out of nothing. Report design-matrix singular values, condition number, or variance inflation factor (VIF), not just fitted $R^2$.

### 5. Physiological reference selection: local, multiple references, and spatial heterogeneity

| Scheme | Implementation | Advantages and limitations |
| --- | --- | --- |
| Nearest SS | selected by channel midpoint position | clear locality; may still not cover both ends of the long channel |
| Highest-correlation SS | reference selected in calibration interval | adapts to individuals, but selecting over the whole record may use test information or select task-covarying channels |
| Multiple SS jointly regressed | retain several local and global references | covers multiple spatial patterns; increased dimension and collinearity |
| SS average or PCA | extract common superficial components | convenient dimensionality reduction; loses local differences, number of directions must be verified |
| Double-ended SS | measured separately at source and detector ends | enhances local sampling; increases optical channels and layout burden |
| Joint HbO and HbR references | both concentrations as candidate columns | captures cross-chromophore association; coefficients must not be assumed to have fixed physiological direction |

Wyser et al. found scalp hemodynamics is not fully spatially uniform, and local and frequency-specific reference combinations performed better in their hand-grasp and simulation data. Santosa et al.'s breath-hold background-injection comparison showed all available SS and both hemoglobin species as confound variables improved performance under their tested conditions; this does not conflict with the possibility that too many uninformative variables can cause instability (Wyser et al., 2020, Neurophotonics; Santosa et al., 2020, Neurophotonics).

In recordings without SS, one can consider spatial PCA on an independent baseline, global signal, auxiliary physiological regression, etc., but their superficial specificity is not equivalent to direct multi-distance measurement. Especially for resting functional connectivity, removing global signal can change correlation structure, and post-regression negative correlations must not be interpreted directly as genuine antagonism.

### 6. Lagged regression and temporally embedded CCA

The static model $y(t)\sim z(t)$ implies an instantaneous relationship. When flow fluctuations propagate across regions or sensors/filters introduce delays, the reference can be expanded into a FIR lag dictionary:

$$
Z_{\rm lag}(t,:)=[z_1(t-\ell_1),\ldots,z_q(t-\ell_m)].
$$

$\ell$ is in samples or seconds, converted by sampling rate. This model allows each reference to influence LS through a different temporal kernel; longer dictionaries increase dimension, boundary loss, and overfitting. Online mode only allows samples that have actually arrived; if negative lags (future references) are used, a corresponding buffering delay must be introduced or the implementation marked offline.

Temporally embedded canonical correlation analysis (tCCA) extracts confound regressors by finding linear combinations with high correlation between the auxiliary reference lag matrix $Z_{\rm lag}$ and training-period target data $Y$. With covariance matrices $C_{ZZ},C_{YY},C_{ZY}$, one form of regularized CCA objective is

$$
\max_{u,v}\frac{u^\top C_{ZY}v}
{\sqrt{u^\top(C_{ZZ}+\lambda_Z I)u}\sqrt{v^\top(C_{YY}+\lambda_Y I)v}} .
$$

Then $Z_{\rm lag}u$ is used as candidate confound terms. This expression is an illustrative form of general ridge-regularized CCA, not a line-by-line transcription of all implementation details in the original; in practice one must record regularization method, temporal embedding window, sampling rate, retained-component threshold, and fitting data.

von Lühmann et al. integrated short-separation, blood pressure, respiration, PPG, and motion auxiliary signals into tCCA-GLM, handling non-instantaneous coupling via the lag structure. Correlation thresholds help limit useless dimensions. A correlated direction is not automatically physiological noise: if CCA learns from target data related to task labels, it may treat genuine neural responses as confounds, so independent resting training and held-out testing are especially important (von Lühmann et al., 2020, NeuroImage).

### 7. Dynamic regression and Kalman filtering

SS–LS coupling can change with vascular state or optode contact. A general linear state-space model can be written

$$
\boldsymbol\theta_t=F\boldsymbol\theta_{t-1}+\boldsymbol w_t,\qquad
y_t=\boldsymbol a_t^\top\boldsymbol\theta_t+v_t,
$$

where the state can include physiological regression weights and HRF representations, $\boldsymbol a_t$ is the currently available design, $Q=\operatorname{Cov}(w_t)$, $R=\operatorname{Var}(v_t)$. For scalar observations, the standard Kalman recursion is

$$
\hat\theta_t^- =F\hat\theta_{t-1},\quad P_t^-=FP_{t-1}F^\top+Q,
$$

$$
K_t=P_t^-\boldsymbol a_t(\boldsymbol a_t^\top P_t^-\boldsymbol a_t+R)^{-1},
$$

$$
\hat\theta_t=\hat\theta_t^-+K_t(y_t-\boldsymbol a_t^\top\hat\theta_t^-),\quad
P_t=(I-K_t\boldsymbol a_t^\top)P_t^- .
$$

$P$ is the state-estimation error covariance and $K$ the gain. Large $Q$ generally allows faster state changes, possibly absorbing the target response into confound terms; small $Q$ may fail to track drift. $R$ affects observation weighting. State initialization and covariance determine the startup transition. These formulas are a general form for explaining dynamic estimation; actual state construction and tuning follow the paper's implementation.

Gagnon et al. jointly estimated HRF and dynamic superficial interference; Ortega-Martinez et al. combined tCCA with multivariate Kalman regression for a real-time classification pipeline (Gagnon et al., 2011, NeuroImage; Ortega-Martinez et al., 2022, Neurophotonics).

### 8. Autocorrelation, robust statistics, and significance

fNIRS residuals are temporally correlated; even if OLS coefficients are unbiased under certain exogeneity conditions, standard errors under the i.i.d. error assumption can be wrong. Let $\operatorname{Cov}(\varepsilon)=\Sigma$; when positive definite, generalized least squares is

$$
\hat\theta_{\rm GLS}=(A^\top\Sigma^{-1}A)^{-1}A^\top\Sigma^{-1}\boldsymbol y.
$$

Via a prewhitening operator $L$ with $L\Sigma L^\top\approx I$, both observations and design must be transformed, not the original design used with whitened observations only. With an AR($p$) model,

$$
\varepsilon_t=\sum_{j=1}^p\phi_j\varepsilon_{t-j}+\eta_t.
$$

Robust iteratively reweighted least squares (IRLS) adjusts sample weights after whitening according to residual scale, limiting the influence of transient anomalies. Barker et al. combined AR prewhitening and robust regression and found in pediatric real-background-noise injection validation that the nominal 0.05 threshold of ordinary OLS corresponded to a false-positive rate up to 37%, while their method gave about 5–9% (Barker et al., 2013, Biomed Opt Express). That value depends on the study data and design, not a universal false-alarm rate for all data.

Prewhitening addresses error temporal correlation and inference calibration, not the tissue-depth information of SS. Contrasts $\boldsymbol c^\top\hat\theta$ require matching covariance estimates; simultaneous multichannel tests require multiple-comparison control. Good residual whitening does not imply absence of task-locked systematic bias.

## Implementation pipeline and key parameters

### 1. Acquisition and quality control

1. Define the target: single-trial HRF, block response, resting connectivity, or real-time decoding; specify frequencies, spatial regions, and response delays to preserve.
2. Plan LS/SS by population and head region; save actual coordinates, source–detector separations, optode pairing, wavelengths, gain, and sampling rate. Adult schemes cannot be applied directly to neonates.
3. Check light intensity, saturation, low signal, wavelength synchronization, and contact state. If SS itself is low quality, saturated, or moved, mark it invalid; do not assume it is reliable merely because it is a reference.
4. Synchronize task events and auxiliary sensors, correcting clock offset and drift; when resampling, record filtering and edge effects.
5. Mark motion anomalies and missing data. Perform appropriate OD, motion correction, and concentration conversion on each wavelength's intensity, recording processing order; log-intensity conversion is nonlinear, so intensity-domain and concentration-domain regression cannot be assumed equivalent.
6. Choose local SS, multiple references, or tCCA; first check predictability, condition number, and overfitting in training/calibration data; build a joint design of task, confounds, and drift.
7. Run OLS, GLS/AR-IRLS, or dynamic filtering, exporting estimated task response, confound contributions, and residuals separately.
8. Compare no-SS, single-SS, multiple-SS, and dynamic/lagged schemes on the same held-out data, saving models and full quality reports.

The above is implementation advice organized from guidelines and methods research (Yücel et al., 2021, Neurophotonics; Barker et al., 2013, Biomed Opt Express; von Lühmann et al., 2020, NeuroImage).

### 2. Parameter and configuration records

| Parameter | Unit/type | Selection basis |
| --- | --- | --- |
| SS, LS internal separation | mm | tissue sensitivity, light intensity, age, region; distinguish design vs actual values |
| SS–LS relative position | mm, coordinate definition | local superficial coverage; record whether midpoint or other distance is used |
| Sampling and synchronization error | Hz, ms | prevent high-frequency aliasing, ensure reference phase consistency |
| Extinction coefficients, DPF | corresponding units, dimensionless | record wavelength, log convention, concentration conversion |
| Reference selection and chromophores | channel list, HbO/HbR | compare local, global, multichannel; record missing-data fallback |
| HRF basis functions and length | s, number of bases | avoid overly strong shape constraints; distinguish FIR from fixed shape |
| Drift terms | order, cutoff frequency | should not heavily overlap slow tasks or resting targets |
| Lag dictionary | s, samples, step | estimated in training period; record whether future samples are used |
| tCCA dimension, regularization | threshold, coefficients | control overfitting and check target retention |
| AR order, robust weights | integer, weight function | verify against residual correlation, model, and software configuration |
| Kalman state, Q/R | matrices and units | trade off state calibration, tracking speed, and genuine HRF loss |
| Online latency, validity rate | ms or s, proportion | include filtering, buffering, computation, and classification waiting time |

### 3. Software implementation and reproducible interfaces

Homer3's `hmrR_GLM` reference code provides HRF basis functions, short-separation distance threshold `rhoSD_ssThresh`, drift order, and auxiliary regressor `Aaux`. In the consulted `master` source, the `flagNuisanceRMethod` notes and branches are: 0 nearest SS, 1 highest-correlation SS, 2 average of all valid SS, 3 auxiliary regressors using tCCA; short-separation determination computes distance from coordinates, and the threshold must share the coordinate units. When no qualified SS is found, the source enters the ordinary deconvolution path, so a log is needed to confirm SS regression actually took effect (Homer3, online code, hmrR\_GLM).

This is not the parameter interface of every Homer version. Older versions may use different parameter names and return values; save the actual commit, call configuration, source–detector coordinate units, and generated design matrix. In particular, do not confuse `ynew`, which contains only HRF and residuals, with the full-model residual `yresid`. This round only verified public code snippets and did not run Homer3 or lock a commit hash.

## Performance evaluation and quality control

### 1. Layered evaluation rather than only smoothness

| Level | Metrics | Interpretation boundary |
| --- | --- | --- |
| Raw optical quality | valid intensity per wavelength, saturation rate, motion mask, usable channels | regression cannot repair unmeasured signal |
| Superficial prediction | error on held-out resting intervals, SS–LS correlation and phase | high correlation may contain genuine task information |
| Physiological residual | cardiac/respiratory/Mayer-band power, coherence with independent references | neural signals at the same frequency may also be attenuated |
| HRF fidelity | peak, time-to-peak, area, HbO/HbR, spatial distribution | typical response shape is not independent ground truth |
| Known ground truth | MSE, correlation, detection ROC for injected synthetic HRF | synthetic responses may not model real neural–physiological dependence |
| Statistical inference | false-positive rate, confidence-interval coverage, residual autocorrelation | low p-values alone cannot prove neural activation |
| BCI | independent-trial/session accuracy, balanced accuracy, decision latency | must check whether SS/peripheral physiology alone can predict labels |

Using the same window and units, define the error for a known injected response $h$:

$$
MSE=\frac1T\sum_t(\hat h_t-h_t)^2,\qquad
NRMSE=\frac{\|\hat h-h\|_2}{\|h\|_2}.
$$

MSE has units of concentration squared; NRMSE is dimensionless and requires a nonzero denominator. CNR can be defined as the ratio of target-response amplitude to background-noise standard deviation; different literature defines signal amplitude and noise intervals differently, so reproduction must retain the original convention and not directly merge CNR ratios across papers.

If pre/post power in the same band is $P_{\rm pre},P_{\rm post}$, attenuation is $10\log_{10}(P_{\rm pre}/P_{\rm post})$ dB. Power reduction alone cannot prove neural recovery. Residual orthogonality computed with the same reference used in fitting is a model property, not independent validation.

### 2. Task confounding and predictive data leakage

- Use peripheral physiology and SS alone for classification as a negative control. If it is above chance, long-separation classification may partly rely on non-target physiology.
- Calibration intervals, regularization, channel selection, tCCA, and classifier parameters all belong in the training/validation hierarchy. Overlapping sliding windows must be grouped by original trial or session.
- For states allowing real-time updating on test recordings, fix the update rule and use only past and currently available data; never future labels. Report offline full-record fitting separately from strict online evaluation.
- For task-locked confounds, check whether the residualized task design still has sufficient independent energy; with severe collinearity, report unidentifiability or modify the experimental design rather than increasing subtraction strength.
- For cross-session use, check cap placement changes, superficial state, reference quality, and model drift; do not assume long-term stability from a single accuracy improvement after calibration.

## Relationship to brain–computer interfaces

fNIRS BCIs use hemodynamic proxies related to neural activity and do not have electrophysiological millisecond direct observation timing. The main value of short-separation regression is reducing the risk that the decoder accomplishes the task using scalp, autonomic, respiratory, or movement cues, not merely improving accuracy.

von Lühmann et al. (2020), in classification validation with synthetic HRF added to resting background, reported an average accuracy improvement of 7.4% for joint GLM/physiological regression over conventional processing (paper abstract convention, across subjects and feature types), supporting the technical potential of single-trial modeling but not a long-term online gain for independent real BCI users (von Lühmann et al., 2020, Front Hum Neurosci).

Ortega-Martinez et al. proposed three stages—resting calibration, classifier training, and working operation—with about 5 min of resting data for tCCA and Kalman parameter tuning; they tested left/right classification on existing finger-tapping data. The paper supports computational feasibility of a real-time pipeline, not validated long-term closed-loop use. A real system must measure HRF physiological delay, feature window, look-ahead buffer, and computation latency separately (Ortega-Martinez et al., 2022, Neurophotonics).

## Representative studies and reproduction information

### Gagnon et al. (2011): static and dynamic superficial interference estimation

- Objects: known simulated HRF injected into 6-subject resting diffuse optical recordings; the paper discusses about 1 cm SS and 3 cm LS.
- Comparisons: standard GLM, static estimation, conventional adaptive filtering, and Kalman dynamic joint estimation.
- Metrics: Pearson correlation squared and MSE of HRF.
- Results: dynamic estimation improved recovery of HbO and HbR in this simulation design, with paired tests p<0.05 versus related comparisons.
- Limitations: injected HRF provides known ground truth but is not a simultaneously recorded genuine cortex response free of superficial contamination. Source: publisher abstract and discussion excerpts (Gagnon et al., 2011, NeuroImage).

### Gagnon et al. (2012): relative position of SS

6 subjects with resting and finger-tapping recordings; SS–LS relative distance evaluated via synthetic response injection and real task. The study reports useful improvements for SS configurations within about 1.5 cm: relative to standard GLM without SS, CNR improvements up to 50% for HbO and 100% for HbR; configurations beyond 2 cm showed slight or no improvement. This distance is not the SS internal source–detector separation, and the percentages are not average clinical benefits for all populations. Verification: PubMed abstract and institutional bibliography (Gagnon et al., 2012, NeuroImage).

### Gagnon et al. (2014): double short-separation measurement

The paper studied adding two short-separation references near both ends of the LS to further reduce superficial contamination. Only publisher abstract excerpts and the author-institution bibliography were obtained this round; the specific two-channel parameters, quantitative improvements, and experimental details have not been fully verified in the full text, so unobtained values are not listed (Gagnon et al., 2014, NeuroImage).

### Brigadoi & Cooper (2015): photon propagation simulation

Monte Carlo light-propagation simulation based on layered anatomical models of adults and newborns; optimal separation determined at 5% brain sensitivity of SS relative to standard channels. Typical adult 8.4 mm, full-term newborn 2.15 mm, with results varying by scalp region. This is an optical-sensitivity prediction for the specified model and evaluation convention, not a fixed parameter validated in all infant actual recordings. Verification scope: full abstract (Brigadoi & Cooper, 2015, Neurophotonics).

### Wyser et al. (2020): heterogeneous scalp hemodynamics and Mayer waves

5 subjects, 16 optodes over sensorimotor area (including 8 channels at 8 mm), 180 hand-grasp trials and 270 simulated trials; five SS regression combinations compared. The study observed a globally shared fluctuation (correlation about 0.69–0.92) with local heterogeneity on top; adding multiple references and phase-shifted Mayer-wave information improved estimation in that data. Verification scope: abstract, discussion index, and corresponding method descriptions. Small sample and simulated trials limit generalization (Wyser et al., 2020, Neurophotonics).

### Santosa et al. (2020): multi-method ROC comparison

Using real breath-hold task background recordings with synthetic brain responses of varying strength added, ROC compared temporal/spatial filtering, regression, and decomposition methods. Among the compared methods, robust iterative prewhitening GLM with all available SS (including both hemoglobin species) as confound variables performed better; without SS, PCA on an independent baseline was the better alternative in their study. This conclusion cannot be generalized to mean that unconstrained addition of regressors in arbitrary data necessarily improves performance. Source: PubMed abstract and bibliography (Santosa et al., 2020, Neurophotonics).

### von Lühmann et al. (2020): multimodal tCCA-GLM

Confound information from auxiliary signals was extracted via temporal embedding and canonical correlation, with synthetic known HRF and real measured backgrounds evaluating MSE, correlation, and F-score. The open index shows their Homer2 comparison configuration used HRF range −2 to 17 s, Gaussian basis parameter \[0.5, 0.5], third-order drift, and SS threshold 15 (separation convention per original implementation). These are research configurations, not defaults for Homer3 or all tasks. The paper's specific regularization search, component thresholds, and full results still need checking at reproduction (von Lühmann et al., 2020, NeuroImage).

### Ortega-Martinez et al. (2022): real-time multivariate Kalman regression

Processing throughput on 24-channel data reached 400 samples per second per channel, cardiac power selectively dropped by about two orders of magnitude, and CNR improved up to about 6-fold (relative to unregressed signal). These are the paper's processing and signal-evaluation conventions; 400 samples/s is not necessarily the sampling rate of real fNIRS devices, and the maximum CNR value cannot be interpreted as a 6-fold accuracy increase. Verification scope: PubMed abstract and open full-text pipeline index (Ortega-Martinez et al., 2022, Neurophotonics).

## Applicability limits and failure conditions

- SS has brain-internal sensitivity, noise, and individual geometry differences; the corrected waveform is not a direct observation of pure cortex.
- Non-neurally driven cerebral blood flow changes are not necessarily predicted by superficial references; physiological variables such as end-tidal CO₂ are only correlated proxies, and causality cannot be inferred from regression without experimental identifiability.
- When task-locked superficial changes are fully or highly collinear with neural HRF, statistical regression may not reliably distinguish them; changing the experimental design or adding independent references matters more than simply increasing model order.
- Unstable reference lags, transfer relationships, and acquisition states can produce residual or spurious waveforms. Lag search, PCA, tCCA, and dynamic models have selection bias and overfitting.
- Optical contact loss, saturation, severe motion, and sampling aliasing cannot be repaired by regression to recover original observations; missing data must be explicitly marked.
- Filtering, regression, and statistical prewhitening solve different problems; one step cannot replace validation of another step's effectiveness.
- Evidence is concentrated on specific CW-fNIRS experiments and simulation designs. Optimal parameters for high-density diffuse tomography, children, clinical abnormal vascular responses, and cross-session BCI require independent validation.
- This node has not completed software-run reproduction, full-library deduplication, or TBF-specific evidence-admission checks; some literature was obtained only as abstracts or body-index excerpts, and draft status is retained.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Gagnon et al., 2011, NeuroImage) | Gagnon L et al. 2011. Improved recovery of the hemodynamic response in diffuse optical imaging using short optode separations and state-space modeling | 56(3):1362–1371 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.03.001) | original method | abstract and discussion excerpts; static and dynamic joint estimation |
| (Yücel et al., 2021, Neurophotonics) | Yücel MA et al. 2021. Best practices for fNIRS publications | 8(1):012101 | [DOI](https://doi.org/10.1117/1.NPh.8.1.012101) | professional guideline | Section 3.5; geometry, physiological confounds, reporting requirements |
| (Tachtsidis & Scholkmann, 2016, Neurophotonics) | Tachtsidis I, Scholkmann F. 2016. False positives and false negatives in functional near-infrared spectroscopy: issues, challenges, and the way forward | Neurophotonics | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4791590/) | review | Section 2; brain-internal and external systemic confounds |
| (Kirilina et al., 2012, NeuroImage) | Kirilina E et al. 2012. The physiological origin of task-evoked systemic artefacts in functional near infrared spectroscopy | 61(1):70–81 | [DOI](https://doi.org/10.1016/j.neuroimage.2012.02.074) | original study | full abstract; task-locked scalp confounding |
| (Brigadoi & Cooper, 2015, Neurophotonics) | Brigadoi S, Cooper RJ. 2015. How short is short? Optimum source-detector distance for short-separation channels in functional near-infrared spectroscopy | Neurophotonics | [PubMed](https://pubmed.ncbi.nlm.nih.gov/26158009/) | simulation study | abstract; relative brain sensitivity and population differences |
| (Gagnon et al., 2012, NeuroImage) | Gagnon L et al. 2012. Short separation channel location impacts the performance of short channel regression in NIRS | 59(3):2518–2528 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.08.095) | original validation | abstract; distance and CNR |
| (Gagnon et al., 2014, NeuroImage) | Gagnon L, Yücel MA, Boas DA, Cooper RJ. 2014. Further improvement in reducing superficial contamination in NIRS using double short separation measurements | 85 Pt 1:127–135 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.01.073) | original method | abstract excerpt and institutional bibliography; full quantitative results pending verification |
| (Klein, 2024, Front Neuroergon) | Klein F. 2024. Optimizing spatial specificity and signal quality in fNIRS: an overview of potential challenges and possible options for improving the reliability of real-time applications | 5:1286586 | [DOI](https://doi.org/10.3389/fnrgo.2024.1286586) | review | body index; physiological frequency magnitudes, not fixed parameters |
| (Wyser et al., 2020, Neurophotonics) | Wyser D et al. 2020. Short-channel regression in functional near-infrared spectroscopy is more effective when considering heterogeneous scalp hemodynamics | Neurophotonics | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7523733/) | original validation | abstract and discussion; spatial and temporal heterogeneity |
| (Santosa et al., 2020, Neurophotonics) | Santosa H et al. 2020. Quantitative comparison of correction techniques for removing systemic physiological signal in functional near-infrared spectroscopy studies | 7(3):035009 | [DOI](https://doi.org/10.1117/1.NPh.7.3.035009) | comparison study | abstract; simulated-injection ROC, multiple SS |
| (von Lühmann et al., 2020, NeuroImage) | von Lühmann A et al. 2020. Improved physiological noise regression in fNIRS: A multimodal extension of the General Linear Model using temporally embedded Canonical Correlation Analysis | 208:116472 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.116472) | original method | abstract and method index; tCCA, lags, auxiliary references |
| (Barker et al., 2013, Biomed Opt Express) | Barker JW, Aarabi A, Huppert TJ. 2013. Autoregressive model based algorithm for correcting motion and serially correlated errors in fNIRS | 4:1366 | [DOI](https://doi.org/10.1364/BOE.4.001366) | method validation | abstract and body excerpts; AR-IRLS, false alarms |
| (Homer3, online code, hmrR\_GLM) | BUNPC/Homer3. hmrR\_GLM.m | master; verified 2026-12-08, commit not locked | [source code](https://github.com/BUNPC/Homer3/blob/master/FuncRegistry/UserFunctions/hmrR_GLM.m) | public implementation | function notes and short-selection branches; not executed |
| (von Lühmann et al., 2020, Front Hum Neurosci) | von Lühmann A et al. 2020. Using the General Linear Model to Improve Performance in fNIRS Single Trial Analysis and Classification: A Perspective | 14:30 | [PubMed](https://pubmed.ncbi.nlm.nih.gov/32132909/) | method and simulation evaluation | abstract; single-trial classification |
| (Ortega-Martinez et al., 2022, Neurophotonics) | Ortega-Martinez A et al. 2022. Multivariate Kalman filter regression of confounding physiological signals for real-time classification of fNIRS data | 9(2):025003 | [DOI](https://doi.org/10.1117/1.NPh.9.2.025003) | original method | abstract and pipeline index; real-time throughput, CNR, staged calibration |
