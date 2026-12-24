---
publish: true
aliases:
  - MEG environmental noise suppression
  - MEG interference rejection
  - Magnetic interference suppression in MEG
  - MEG 环境磁干扰抑制
title: MEG Environmental Noise Suppression
description: Distinguishing MEG environmental and sensor noise, magnetic shielding and active compensation, reference denoising, SSP, SSS/tSSS/eSSS, OPM homogeneous field correction, and source-space verification.
created: 2026-12-19T06:26:15.201Z
---

# MEG Environmental Noise Suppression

> **In one sentence:** MEG environmental noise suppression uses magnetic shielding, field compensation, spatial gradiometry, reference sensors, and signal-space models that obey the physical constraints of magnetic fields to reduce external magnetic interference in magnetoencephalography (MEG) recordings while preserving the spatiotemporal information of brain-source fields (Taulu & Kajola, 2005, J Appl Phys; IFCN, 2018, MEG guidelines).

## Quick understanding

MEG measures the weak magnetic fields formed by neural currents. Environmental power grids, vehicles, elevators, ferromagnetic objects, and laboratory equipment can produce interference at the sensors far larger than the brain signal. The first goal of noise suppression is to keep the sensors within a measurable linear operating range; on that basis, software can use the spatial smoothness of distant interference, independent measurements from reference sensors, or field distributions constrained by Maxwell's equations to estimate their contributions.

Different techniques solve different problems: magnetic shielding and active field compensation change the actual environmental field; gradiometers and reference regression reduce common-mode or correlated interference; signal space separation (SSS) uses the spatial sampling of the sensor array to separate internal from external fields; spatiotemporal SSS (tSSS) further exploits the correlation structure of temporal subspaces. Optically pumped magnetometers (OPM) must additionally handle the huge dynamic changes caused by movement through residual magnetic fields.

Suppression of external fields does not mean all physiological artifacts are eliminated, nor that sensor self-noise disappears or brain-source estimates are necessarily accurate (IFCN, 2018, MEG guidelines; Tierney et al., 2021, NeuroImage).

## Method objectives and applicability conditions

### Objects, input, and output

- Objects: superconducting quantum interference device (SQUID) MEG and OPM-MEG, focusing on acquisition and digital suppression of environmental magnetic interference.
- Input: raw magnetometer/gradiometer data, sensor positions and sensitive axes, integration model or calibration information of measurement coils, units, sampling rate, coordinate transforms, bad channels, and event time markers; optional independent reference arrays, empty-room recordings, head tracking, field maps, and compensation-coil states.
- Output: suppressed field or gradient recordings, estimated interference, effective rank, processing operator or its configuration, head-position transforms, and invalid intervals. Hardware-side output also includes measured compensated static field, gradient, and dynamic field changes.
- Goals: protect target MEG bands, transient responses, spatial field patterns, source localization, and downstream decoding validity, while controlling operational latency and sensor-saturation risk.

### Noise sources and adjacent objects

| Type | Typical source | Corresponding methods and boundaries |
| --- | --- | --- |
| External static and slowly varying fields | residual geomagnetism, distant magnetized objects, slow drift | shielding, degaussing, active field compensation; digital methods cannot expand an already overloaded input range |
| External dynamic interference | vehicles, elevators, power supply, experimental apparatus | gradiometers, reference regression, SSP, SSS, eSSS |
| Near-field magnetic contamination | head metal, magnetized particles, equipment close to the array | ordinary external-field models hard to distinguish; consider tSSS, dedicated references, and experimental control |
| Subject-related physiological activity | cardiac magnetic field, eye movement, cranial muscle activity | not the main object of this node; can combine ICA, SSP, or independent physiological references |
| Movement-related environmental fields | sensors moving in a nonzero, nonuniform background field | OPM field nulling, dynamic compensation, field maps, and movement regression |
| Sensor or electronics self-noise | thermal noise, SQUID flux jumps, electronic crosstalk, OPM gain changes | calibration, hardware repair, bad-channel detection, dedicated denoising; should not all be treated as external physical fields |
| Power-line electrical crosstalk | power supply entering acquisition circuitry directly | may not fit a spatial magnetic-field model; check wiring, dedicated time/frequency methods |

Classification basis: (IFCN, 2018, MEG guidelines); (Taulu & Simola, 2006, Phys Med Biol); (Boto et al., 2018, Nature).

The "external" in environmental interference is not defined by a fixed number of centimeters. The mathematical separation of SSS depends on the relative geometry of the field source, the expansion origin, and the source-free region occupied by the sensors; the effective range of a reference array depends on reference positions and the spatial scale of interference. Distance examples in clinical guidelines must not be treated as a uniform boundary for all arrays.

## Basic principles

### 1. Measurement model and units

In the sensor's linear operating range, write the ideal output of the $i$-th magnetometer as

$$
y_i(t)=\boldsymbol n_i^\top
[\boldsymbol B_{\rm brain}(\boldsymbol r_i,t)+\boldsymbol B_{\rm env}(\boldsymbol r_i,t)]
+\epsilon_i(t).
$$

$\boldsymbol r_i$ is the sensor position (m), $\boldsymbol n_i$ the unit sensitive axis, $\boldsymbol B$ the magnetic flux density (T), and $\epsilon_i$ sensor and unmodeled noise. Real SQUID pickup coils have finite area, so output should be defined by the corresponding flux integration and calibration coefficients; gradiometers record spatial differences or converted gradients, with units possibly T/m. Magnetometer and gradiometer values must not be directly pooled into covariance or SVD without scale unification.

MEG processing commonly uses fT for magnetic field and fT/√Hz for amplitude spectral density, with $1$ fT=$10^{-15}$ T and nT=$10^{-9}$ T. Static field, amplitude spectral density, and band RMS are three different quantities. Even when the absolute environmental field is far larger than the brain signal, as long as the sensors are not overloaded and the interference is distinguishable, it is still possible to extract brain signals through spatial or temporal structure (IFCN, 2018, MEG guidelines; Boto et al., 2018, Nature).

### 2. Magnetic shielding and active field compensation

#### Passive shielding

A magnetically shielded room (MSR) uses high-permeability materials and other structures to attenuate external fields; conductive layers can also attenuate time-varying fields via eddy currents. Shielding performance varies with frequency, field direction, spatial position, door gaps, structure, and material state. Static residual field and AC shielding factor are different acceptance quantities; good AC attenuation does not necessarily mean the internal static field is small enough.

For a given frequency and measurement point, define the amplitude shielding factor and decibel measure:

$$
SF(f)=\frac{A_{\rm external}(f)}{A_{\rm internal}(f)},\qquad
SF_{\rm dB}(f)=20\log_{10}SF(f).
$$

If power rather than amplitude is used, the decibel convention is $10\log_{10}$. The two are equivalent under the same conditions, but attenuation values from different test bands and points cannot be directly summed. If the internal amplitude is already near the self-noise floor, a measurable lower bound should be reported.

#### Active compensation

Let the current vector of $m$ coils be $\boldsymbol i$ (A), the environmental field measured by reference sensors be $\boldsymbol b$ (T), and the coil calibration matrix $G$ (T/A) map currents to compensation fields at the reference positions. A static or per-time-point simplified objective is

$$
\hat{\boldsymbol i}=\arg\min_{\boldsymbol i}
\|\boldsymbol b+G\boldsymbol i\|_{W}^2+\lambda\|\boldsymbol i\|_2^2.
$$

$W$ is the weight matrix for reference signals and $\lambda$ a regularization parameter compatible with matrix units; if there are current, power, or field-strength limits, real constraints should be added. This is a general engineering expression based on the linear coil-compensation model, not the complete controller of any specific study.

Open-loop static nulling suits relatively stable fields; closed-loop dynamic compensation uses sensor feedback to adapt to drift and changes. Closed-loop bandwidth, latency, gain, sensor self-noise, coil coupling, and stability margin determine real effectiveness. Higher feedback gain is not always better; a closed loop can inject reference noise or control error into the measurement region. With large field gradients, compensating only the three-axis uniform field does not guarantee low-field conditions across the whole head space.

Boto et al. and Holmes et al., in wearable OPM-MEG, compensated static fields and part of the dominant gradients with biplanar coils, demonstrating the importance of reducing movement-related overload (Boto et al., 2018, Nature; Holmes et al., 2018, NeuroImage).

### 3. Gradiometers and synthetic gradiometry

For two measurement points with approximately consistent sensitive axes separated by $d$, the first-order difference along the baseline direction is approximately

$$
g(t)=\frac{B(\boldsymbol r+\tfrac d2\boldsymbol u,t)
-B(\boldsymbol r-\tfrac d2\boldsymbol u,t)}{d}
\approx \boldsymbol u^\top\nabla B(\boldsymbol r,t).
$$

$B$ denotes the field component along the sensitive axis, $d$ in m, and $g$ has units T/m. Some instruments output the undriven magnetic-field difference or other gradient calibration conventions, so the actual units must be checked. If a distant environmental field is approximately equal at the two points, the common-mode part is suppressed; local brain-source fields vary more in space, so their difference can retain some target information.

Real gradiometers have pickup-coil imbalance, sensitive-axis errors, position errors, etc., giving limited common-mode rejection. Higher-order differences can suppress lower-order spatial field variation but also affect brain-source sensitivity and change sensor-noise propagation. Taking two equal-variance independent magnetometers as an example, the noise variance after differencing and dividing by $d$ is $2\sigma^2/d^2$, indicating that reducing the baseline can amplify self-noise in gradient units; this expression does not apply to the coil and readout structures of all real physical gradiometers.

A synthetic gradiometer (SG) combines independent reference magnetometers and brain magnetic sensors in software to reduce environmental fields. Its essence can be expressed as reference-array regression; it does not require perfect hardware differencing at two points; magnetometer arrays, inter-sensor transfer functions, and reference configurations need separate calibration (Sun et al., 2018, Biomed Phys Eng Express).

### 4. Reference sensor regression and time-shift PCA

Let $X\in\mathbb R^{C\times T}$ be brain magnetic sensor recordings and $R\in\mathbb R^{q\times T}$ an independent reference array, both centered and aligned. The static least-squares estimate is

$$
\hat W=XR^\top(RR^\top)^+,\qquad
X_{\rm clean}=X-\hat W R.
$$

The dimensions of $W$ depend on target and reference sensor units. Both target magnetometer and reference in T gives a dimensionless result; a gradient target in T/m requires retaining the corresponding length unit. The reference should be as far as possible from target brain sources while still observing environmental interference; too far may fail to represent near-field interference, too close may subtract brain magnetic information.

If reference and brain-magnetic channels have different frequency responses, an instantaneous $W$ cannot compensate convolution-type amplitude–phase mismatch. de Cheveigné and Simon proposed time-shift PCA (TSPCA), extending the reference with multiple time delays to form a reference time basis:

$$
Z=[R^\top,\ R_{-\ell_1}^\top,\ldots,R_{-\ell_m}^\top]\in\mathbb R^{T\times Q}.
$$

Orthogonalize the column space of $Z$ (e.g. PCA/SVD) to obtain $U_k$ with orthonormal columns. For the transposed fitted data $X^\top$:

$$
\hat X_{\rm env}^{\top}=U_kU_k^\top X^\top,\qquad
X_{\rm clean}^{\top}=(I-U_kU_k^\top)X^\top .
$$

This expresses the core of reference time-space projection, not that code necessarily fixes the same number of delays or dimensions. Its equivalent meaning is learning a finite time filter for each reference–target pair. The original paper emphasized compensation of convolution mismatch in simulation and MEG method validation (de Cheveigné & Simon, 2007, J Neurosci Methods).

The delay dictionary must be built at the same valid time points, recording boundary discards and sampling time markers. Offline use of future reference time shifts introduces look-ahead dependence; real-time applications must limit to causal models or account for buffering latency. If environmental sources change, a fixed model may no longer apply; updates must avoid tracking target neural signals.

### 5. Signal space projection (SSP)

SSP uses spatial patterns estimated from empty-room or other representative contaminated data to describe interference. Let noise samples $N\in\mathbb R^{C\times T_0}$ (in an appropriately scaled/whitened common sensor space) have singular-value decomposition

$$
N=U\Sigma V^\top.
$$

Select $k$ orthonormal directions $U_k$ representing contamination and construct

$$
P_{\rm SSP}=I-U_kU_k^\top,\qquad X_{\rm clean}=P_{\rm SSP}X.
$$

This projection is symmetric and idempotent, with rank $C-k$ in the ideal full-rank case. If the data are already low-rank, the actually usable rank must be re-determined. When magnetometers and gradiometers are processed jointly, if a scaling $D$ is defined, the operator in original physical units is $D^{-1}P_{\rm SSP}D$; different units cannot be concatenated for PCA without stating the scaling.

For a brain-source forward model $\boldsymbol x=L\boldsymbol j$, after applying SSP one should use $L'=P_{\rm SSP}L$ (same units and scaling) or have the software apply the projection consistently. The noise covariance should likewise be transformed to $C_n'=P_{\rm SSP}C_nP_{\rm SSP}^\top$. Otherwise source estimation may mistake removed directions for observable information.

SSP does not require the magnetic field to satisfy a specific spatial expansion; it relies on the contamination basis representing actual recordings. Empty-room principal components may not cover later moving interference sources; increasing the number of projections can delete brain signals overlapping contamination directions. Its effect can be assessed via projection loss of brain-source lead fields (Uusitalo & Ilmoniemi, 1997, Med Biol Eng Comput; IFCN, 2018, MEG guidelines).

### 6. Signal space separation (SSS): the physical field model

#### Scalar potential in a source-free region

In MEG quasi-static conditions, with sensors in a region free of free current and with approximately uniform permeability, the field satisfies

$$
\nabla\cdot\boldsymbol B=0,\qquad \nabla\times\boldsymbol B\approx0.
$$

A magnetic scalar potential $\Phi$ can be locally defined so that $\boldsymbol B=-\nabla\Phi$ (using a convention that absorbs permeability into the potential, $\Phi$ in T·m), giving

$$
\nabla^2\Phi=0.
$$

The general multipole expansion of Laplace's equation in spherical coordinates splits into two classes decreasing and increasing with radius. Let $Y_{\ell m}(\Omega)$ be spherical harmonics and $\boldsymbol r$ the position relative to the expansion origin:

$$
\Phi(\boldsymbol r,t)=
\sum_{\ell=1}^{L_{\rm in}}\sum_{m=-\ell}^{\ell}
a_{\ell m}(t)r^{-(\ell+1)}Y_{\ell m}(\Omega)
+\sum_{\ell=1}^{L_{\rm out}}\sum_{m=-\ell}^{\ell}
b_{\ell m}(t)r^\ell Y_{\ell m}(\Omega).
$$

The first term describes fields of sources inside the measurement region (sensors outside them), the second describes external-source fields in the internal source-free region. Taking the gradient of $\Phi$ and sampling according to sensor geometry and coil response forms the internal and external basis matrices. The $\ell=0$ external constant potential produces no magnetic field, and the internal magnetic monopole term is not part of the usual monopole-free MEG field model, so expansion begins at $\ell=1$.

Coefficient units vary with order and basis normalization; $a_{\ell m}$ must not be treated as current strength of a brain region. Expansion validity depends on the source-free region, geometry, truncation order, and sensor calibration; when a near-field source lies in a region poorly represented by internal/external models, truncated expansion can produce leakage. Physical basis: (Taulu & Kajola, 2005, J Appl Phys).

#### Array matrix and separation

Let sensor dimension be $C$, with internal and external bases $S_{\rm in}$, $S_{\rm out}$:

$$
\boldsymbol x(t)=S_{\rm in}\boldsymbol a(t)+S_{\rm out}\boldsymbol b(t)+\boldsymbol\epsilon(t)
=S\boldsymbol c(t),\qquad S=[S_{\rm in}\ S_{\rm out}],
$$

where the last equality abbreviates the noiseless model. Estimate coefficients with an appropriate sensor scaling matrix $D$:

$$
\hat{\boldsymbol c}(t)=(DS)^+D\boldsymbol x(t).
$$

Let $J_{\rm in}$ be the matrix selecting internal coefficients; the operator retaining internal contributions is

$$
P_{\rm SSS}=S_{\rm in}J_{\rm in}(DS)^+D,\qquad
\hat{\boldsymbol x}_{\rm in}=P_{\rm SSS}\boldsymbol x .
$$

This is a general mathematical transcription based on the SSS linear basis model; real implementations include basis normalization, calibration, regularization, and bad-sensor handling. SSS solves jointly over the internal and external field models, not a single ordinary orthogonal projection onto the external basis: internal and external bases need not be orthogonal in sensor space. If matrices are ill-conditioned, internal/external separation becomes unstable and sensor noise or calibration error can be amplified.

At truncation order $L$, the theoretical real spherical-harmonic dimension is

$$
d(L)=\sum_{\ell=1}^L(2\ell+1)=L(L+2).
$$

Common SQUID software examples use $L_{\rm in}=8$, $L_{\rm out}=3$, giving a theoretical 80 internal, 15 external, 95 modes total. Actual rank can be further reduced by regularization, bad channels, sensor geometry, and observation correlation; 80 is not a fixed rank for all MEG data nor a number of localizable brain regions (MNE-Python, 1.13.2, Maxwell filter).

#### Array density, calibration, and movement

SSS requires accurate sensor positions and sensitive axes, and sufficient number and spatial layout to stably estimate the chosen expansion. Orders suited to dense SQUID arrays cannot be transferred unconditionally to sparse few-channel OPM or single-axis arrays. Magnetometer/gradiometer relative scaling, fine calibration, and crosstalk correction affect separation accuracy.

If the head moves within a fixed SQUID array, continuous head-position tracking and corresponding coordinate transforms can be used to estimate internal coefficients and reconstruct them at a specified target head position. This requires true positions and a valid sensor model; it is not equivalent to removing all movement-related physiological activity. Empty room, subject recordings, and noise covariance should use compatible processing and coordinate definitions (IFCN, 2018, MEG guidelines; MNE-Python, 1.13.2, Maxwell filter).

### 7. Spatiotemporal signal space separation (tSSS)

SSS internal and external estimates can both contain near-field contamination. tSSS builds temporal subspaces from the two spatially separated signals within the same time window, finds highly correlated temporal directions, and excludes the corresponding contributions from the internal signal.

Let the window length be $T_w$, with row spaces of internal and external coefficient matrices represented by temporal orthonormal bases $Q_{\rm in},Q_{\rm out}$ (each column length $T_w$). Using singular-value decomposition

$$
Q_{\rm in}^\top Q_{\rm out}=U\operatorname{diag}(\sigma_i)V^\top.
$$

$\sigma_i\in[0,1]$ are canonical correlation coefficients of the two subspaces. For directions exceeding a specified correlation threshold, construct $Q_{\rm corr}=Q_{\rm in}U_{\rm selected}$ and conceptually apply to the internal matrix $A_{\rm in}$

$$
A_{\rm in,clean}=A_{\rm in}(I-Q_{\rm corr}Q_{\rm corr}^\top).
$$

This is a mathematical explanation based on temporal-subspace overlap; different software may choose equivalent or different implementation details, including projection-basis selection, rank tolerance, window overlap, and movement-correction order. Taulu and Simola's method reduces near-field artifacts that ordinary SSS cannot handle via the temporal relationship of internal and external fields, with validation on artificial current dipoles and patient recordings (Taulu & Simola, 2006, Phys Med Biol).

Key tradeoffs:

- A lower threshold usually removes more shared temporal patterns but may delete brain activity coincidentally correlated with external patterns or synchronized with the task.
- Too short a window makes temporal-subspace overlap arise from insufficient samples; too long a window may not adapt to changing contamination states.
- Window processing and drift removal can affect low-frequency activity and must be checked against the actual software and target band.
- tSSS that waits for future samples in a window is not equivalent to sample-by-sample zero-latency processing; real-time implementations must measure end-to-end latency.
- tSSS cannot guarantee separation of all head-metal, eye-muscle, or cardiac-magnetic signals, since these may appear together with brain signals in the internal model.

### 8. Extended SSS (eSSS)

Traditional SSP bases on empirical contamination patterns; SSS bases on a geometric magnetic-field model. Extended signal-space separation (eSSS) adds or extends independently estimated interference patterns into the external spatial model. Conceptually,

$$
S_{\rm ext}^{*}=[S_{\rm out}\ U_{\rm noise}],\qquad
S^{*}=[S_{\rm in}\ S_{\rm ext}^{*}].
$$

Internal coefficients are then estimated under appropriate orthogonalization, rank control, and regularization. This expression only represents the model-extension idea, not a complete reproduction of every numerical step of Helle et al.'s algorithm. Empirical patterns should come from appropriate independent contamination recordings and must avoid containing target brain sources; otherwise internal signal directions become hard to distinguish from the extended external model.

Helle et al. combined a physical field model with a statistical interference model, reporting in simulation and real MEG that eSSS suppressed tested interference better than the compared SSP and SSS, with no position or amplitude bias in their dipole simulation. That result does not prove arbitrary contamination bases and arbitrary arrays are free of source-localization bias (Helle et al., 2021, IEEE Trans Biomed Eng).

### 9. Special issue for OPM-MEG: movement in residual fields

When an OPM is worn on the scalp, sensor position and orientation change with the head. Let the background field in laboratory coordinates be $\boldsymbol B_0(\boldsymbol r,t)$, with small pre/post-movement position and axis changes $\delta\boldsymbol r,\delta\boldsymbol n$. The first-order approximation is

$$
\delta y\simeq
\boldsymbol n^\top J_B\delta\boldsymbol r+
\delta\boldsymbol n^\top\boldsymbol B_0+
\boldsymbol n^\top\delta\boldsymbol B_0,
$$

where $J_B$ is the background-field spatial-gradient matrix (T/m) and $\delta\boldsymbol B_0$ denotes field change over time. The three terms describe translation through a gradient, rotation changing the background-field projection, and background-field change itself.

This explains why even when head-mounted sensors are stable relative to brain sources, movement can produce enormous environmental artifacts. Head motion can also change OPM gain and effective sensitive axis; once beyond the linear range or saturated, subsequent regression cannot recover lost data (Boto et al., 2018, Nature; Mellor et al., 2023, NeuroImage).

#### Homogeneous field correction (HFC)

Assume distant interference is approximately a uniform three-dimensional magnetic field $\boldsymbol b(t)$ over the head. Construct the sensitive-axis matrix

$$
N=\begin{bmatrix}\boldsymbol n_1^\top\\\vdots\\\boldsymbol n_C^\top\end{bmatrix}\in\mathbb R^{C\times3}.
$$

The interference model is $\boldsymbol x_{\rm env}=N\boldsymbol b$, and under equal-weight least squares

$$
\hat{\boldsymbol b}=N^+\boldsymbol x,\qquad
P_{\rm HFC}=I-NN^+,\qquad
\boldsymbol x_{\rm clean}=P_{\rm HFC}\boldsymbol x .
$$

Ideally at most 3 dimensions are removed. If axes are nearly parallel, $N$ has insufficient rank or conditioning and the three-axis field cannot be stably estimated; multiaxis recording helps distinguish field patterns. For an accurate array rigidly fixed to one body, HFC does not require absolute sensor positions; if spatial-gradient extension is used, positions are needed. Weighting, scaling, or calibration errors change the actual projection.

Tierney et al. proposed and validated HFC, reporting roughly 3-fold sensor-level SNR improvement on binaural auditory evoked-response data and providing a framework for assessing brain-signal loss. Its low rank does not mean absolutely lossless, and sparse, single-axis array target-field patterns may overlap the uniform-field space (Tierney et al., 2021, NeuroImage).

HFC can be viewed as the first-order uniform-field model of the external scalar potential, but its direct projection is not equivalent to the joint internal/external SSS solve. To further represent first-order spatial gradients in a source-free region,

$$
\boldsymbol B(\boldsymbol r)=\boldsymbol b+G(\boldsymbol r-\boldsymbol r_0).
$$

Under Maxwell constraints $G$ is approximately symmetric (curl-free) and traceless (divergence-free), with five independent parameters, giving eight spatial modes together with the three-axis uniform field. This is a direct derivation from physical constraints; which gradient directions are actually used depends on sensor sampling, field maps, and coil configuration. Adding modes can improve nonuniform background suppression but may also increase brain-magnetic signal projection loss.

#### Digital HFC versus real-time physical compensation

Digital HFC estimates and subtracts the uniform field after acquisition and cannot prevent sensor saturation. Mellor et al. used a real-time estimated background field to drive OPM onboard coils, physically compensating the field and thereby expanding the usable movement range; their study updated the background-field model every 10 ms. Though sharing the uniform-field modeling idea, the two act at different stages, with performance metrics respectively involving residual noise and sensor operating range (Mellor et al., 2023, NeuroImage).

### 10. Power-line, non-physical coupling, and hybrid strategies

Environmental magnetic-field models may not characterize direct crosstalk from electronics, single-sensor anomalies, or all power-line components. After checking sources and acquisition quality, narrowband notch, periodic templates, or reference filtering can be used, but these affect neural activity at the same frequency and transient phase, and overall performance must not be judged solely by the drop in power-line spectral peaks.

Clinical guidelines recommend choosing reference sensors, SSP, SSS/tSSS, and other methods according to noise-source type rather than a single pipeline for all artifacts. Ensuring physical dynamic range and acquisition quality first, then choosing digital methods, is the basic engineering order for avoiding irreversible distortion (IFCN, 2018, MEG guidelines).

## Implementation pipeline and key parameters

### 1. Acquisition-side pipeline

1. Clarify target brain magnetic signals, target frequency bands, spatial source-localization requirements, and real-time budget; assess nearby equipment, building environment, and possible moving magnetic sources.
2. Record empty-room and sensor noise floors; keep the same acquisition equipment and environmental configuration as the real task where possible. Empty-room data cannot reflect all subject-related contamination.
3. Record each sensor type, position, sensitive axis, gain, coil response, units, sampling rate, fine calibration, and crosstalk information.
4. For OPM, measure static residual field, gradients, and effective movement range; if active compensation is present, record coil calibration matrix, control bandwidth, saturation, and safety constraints. Ensure compensation does not push sensors outside operating conditions.
5. Check bad channels, saturation, flux jumps, gain changes, clock, and head-tracking quality, explicitly marking unusable intervals.
6. Choose reference regression, SSP, SSS, tSSS, eSSS, or HFC based on actual noise spatial structure; record whether each process uses full data, empty room, calibration, or future samples.
7. Compare pre/post noise, brain magnetic patterns, source space, and downstream task results on the same retained channels and time windows; reject irrecoverable intervals where necessary.
8. Export parameters, actual operators/models, effective rank, bad channels and head-position transforms, output time markers, and exception-handling records.

The above is an engineering pipeline organized from physical methods, clinical guidelines, and OPM studies, not an operating-safety specification for a specific device (IFCN, 2018, MEG guidelines; Hill et al., 2022, NeuroImage).

### 2. MNE Maxwell filter implementation conventions

The consulted MNE-Python 1.13.2 `mne.preprocessing.maxwell_filter` documentation includes the following key options. Lock the actual software version, device, and parameters; defaults serve to explain the interface, not as universal recommendations.

| Parameter | Unit/type | Documentation meaning and effect |
| --- | --- | --- |
| `origin` | m, 3D coordinate or `auto` | internal/external multipole expansion origin; affected by coordinate frame and head-shape fitting |
| `int_order` | integer | example default 8; internal expansion order |
| `ext_order` | integer | example default 3; external expansion order |
| `calibration` | file/config | device fine calibration; files from other systems must not be borrowed |
| `cross_talk` | file/config | sensor crosstalk correction for the corresponding system |
| `st_duration` | s or `None` | tSSS time buffer length; `None` means no tSSS |
| `st_correlation` | 0–1 | example default 0.98; internal/external temporal-subspace overlap threshold |
| `coord_frame` | head or meg | expansion coordinate frame; empty-room and other records must check the applicable frame |
| `destination` | head-position transform | specified target head position for reconstruction |
| `regularize` | mode | controls retained internal modes and numerical stability |
| `head_pos` | head-position time-series array | used for movement compensation when valid |
| `st_fixed` | boolean | documentation default True; uses a corresponding median head position in tSSS windows |
| `st_only` | boolean | applies only the temporal projection selection, without full SSS reconstruction |
| `extended_proj` | projection list | implementation entry for extending the external interference model |
| `bad_condition` | enum | handling strategy for ill-conditioned matrices |

Source: (MNE-Python, 1.13.2, Maxwell filter). The documentation requires bad channels to be accurately marked in advance to prevent contamination spread, and can combine `find_bad_channels_maxwell()`. For devices lacking required calibration, geometry, or sufficient rank, output should not be forced merely by disabling ill-conditioned-matrix errors.

This round verified the API description and obtained interface excerpts, but did not re-run Maxwell filter, lock device calibration files, or verify a specific device's support for all parameters.

### 3. Configuration of other methods

| Parameter group | Key records | Verification focus |
| --- | --- | --- |
| MSR | frequency, test direction, measurement points, static residual field | measured attenuation vs system noise floor, avoid mixed conventions |
| Active compensation | coil matrix, feedback rate, control range, reference positions | field stability, gradient, saturation, and control noise |
| Reference regression/SG | reference channels, gain, position, filtering, training window | missed near-field contamination, reference brain-source leakage |
| TSPCA | time shifts, orthogonalization, retained dimensions | causality, overfitting, convolution matching |
| SSP | empty-room recording, basis-estimation method, projection count | brain-source lead-field loss, rank |
| SSS/eSSS | internal/external orders, coordinates, calibration, extra noise basis | condition number, effective rank, residual external field |
| tSSS | window, threshold, boundary handling, head position | preservation of low-frequency and evoked waveforms, online latency |
| HFC | sensor sensitive axes, axis calibration, field-model order | brain-source projection loss, near-field and gradient residuals |
| Temporal filtering | passband, notch, phase, boundaries | overlap with target band, phase and transient distortion |

## Performance evaluation and quality control

### 1. Noise spectrum, shielding amount, and dynamic range

Let the magnetic-field power spectral density be $S_{BB}(f)$, in T$^2$/Hz. The amplitude spectral density is

$$
ASD(f)=\sqrt{S_{BB}(f)}
$$

in T/√Hz; the RMS over a specified band is

$$
B_{\rm rms}=\sqrt{\int_{f_1}^{f_2}S_{BB}(f)df}.
$$

Gradiometer units are correspondingly T/m or (T/m)/√Hz. Spectral estimation requires consistent sampling, window function, window length, overlap, and one-sided/two-sided definition. Attenuation can be written as

$$
A_{\rm dB}(f)=20\log_{10}
\frac{ASD_{\rm pre}(f)}{ASD_{\rm post}(f)}
=10\log_{10}\frac{S_{\rm pre}(f)}{S_{\rm post}(f)}.
$$

Static field (nT), gradient (nT/m), actual saturation, and failed-channel fraction should be reported separately. A 50-fold static-field drop does not mean a 50-fold neural SNR increase; low-frequency noise suppression cannot be directly converted to performance across the whole target band. When noise is below the system floor, suppression can only be reported as a noise-floor-limited estimate.

### 2. Brain-source signal fidelity and forward-model consistency

For a fixed linear process $P$ and a brain-source-direction lead field $\boldsymbol l$, define retention at a specified common scale

$$
q(\boldsymbol l)=\frac{\|P\boldsymbol l\|_2}{\|\boldsymbol l\|_2}.
$$

For an orthogonal projection $0\le q\le1$; for a general non-orthogonal SSS operator, $q$ may exceed 1 and cannot be interpreted as a genuine brain-signal amplification gain. Field-pattern correlation, amplitude bias, dipole-position error, and noise amplification must also be checked.

Source reconstruction must ensure data, lead field, and noise covariance are in compatible spaces; fixed-projection covariance propagation is $C_n'=PC_nP^\top$. SSP/HFC projections should be applied consistently; SSS may reconstruct to a standard target position by software, so the forward model and post-processing covariance must follow the actual reconstruction pipeline rather than mechanically reapplying the projection. Covariance whitening and inversion of low-rank data require correct effective-rank settings.

For tSSS's time-dependent projection, window processing, and movement compensation, a single fixed $P$ may not fully describe all data changes. Fidelity should be evaluated using the complete pipeline on simulated sources, physical phantoms, or known events.

### 3. Layered validation design

| Level | Metrics | Limits |
| --- | --- | --- |
| Empty room | target-band ASD, power-line and low-frequency drift | contains no subject or brain signal, cannot independently prove fidelity |
| Known field source/phantom | attenuation, known dipole amplitude and position error | limited environment and real physiological complexity |
| Real evoked activity | AEF/VEF amplitude, latency, field pattern, reproducibility | no sample-by-sample neural ground truth |
| Source space | localization bias, amplitude error, covariance and rank | depends on forward model, registration, and inverse setup |
| Movement recordings | trajectory, saturation rate, valid trials, background field | movement state and genuine neural activity can also change together |
| BCI | independent-trial and session performance, false triggers, latency | should not rely on decoding external stimulus devices or movement-related fields |

For SSP/eSSS or reference models fitted on empty room, generalization to changing interference must be validated at other times. For neural fidelity, combine artificial dipole superposition, real stimulus responses, and source-localization consistency with independent methods. Different studies vary in bands, sensor types, shielded rooms, and target functions, so ranking directly by dB values is inappropriate.

## Relationship to brain–computer interfaces

MEG BCIs decode intention from temporal, spectral, or spatial features of neural magnetic fields. Environmental interference can be time-locked to behavioral tasks, cue devices, or executed actions, making the model rely on non-neural information. For real-time systems, sensor overload, field-compensation failure, head-tracking anomalies, or excessive digital deletion can make output untrustworthy.

Bu et al. (2023), in a hand-gesture decoding study, used MaxFilter/SSS in single-trial MEG preprocessing to reduce external magnetic interference and ICA for residual eye-movement and cardiac-magnetic components. This supports the practical use of SSS in an MEG decoding chain, but overall decoding performance cannot be attributed to a single denoising step, nor treated as proof of tSSS real-time closed-loop performance (Bu et al., 2023, Cereb Cortex).

Wearable OPM-MEG reduces sensor failure during movement through physical field control, providing measurement conditions for freer experiments and potential mobile BCIs; Boto, Hill, and Mellor et al. demonstrated corresponding movement, brain-magnetic responses, and field-suppression validation, not completed clinical translation of an actual movement-assist BCI (Boto et al., 2018, Nature; Hill et al., 2022, NeuroImage; Mellor et al., 2023, NeuroImage).

BCI evaluation recommendations:

- Train negative-control decoders separately on environmental references, head-position trajectories, task-device time markers, and auxiliary EMG to check for label leakage from non-brain signals.
- Learn or select denoising parameters within independent trial/session splits; record empty-room data usage and actual real-time update rules.
- Measure the latency of fixed spatial operators, tSSS buffers, online head-position processing, field-compensation feedback, feature windows, and classification separately.
- Keep quality flags on unreliable intervals and set rejection or safe-fallback outputs rather than defaulting to filling in reliable brain magnetic features.

## Representative studies and reproduction information

### Taulu & Kajola (2005): SSS field basis

Established a magnetic-field linear basis composed of two classes of harmonic expansions, using array geometry and Maxwell's equations in a source-free region to separate internal from external fields. This original method supports the theoretical basis of multipole expansion and spatial separation. Current verification scope is the paper bibliography and excerpts of an institutional open original index; the original numerical results have not been recomputed for a specific array (Taulu & Kajola, 2005, J Appl Phys).

### Taulu & Simola (2006): tSSS for near-field contamination

The original notes that traditional reference arrays poorly suppress near-field contamination located inside the reference array; it proposes extracting near-field interference after SSS via internal/external temporal correlation, validated with artificial current dipoles and patient-record examples. The authors report contamination reduction with preserved brain magnetic patterns in their examples; this cannot be generalized to lossless removal of all near-field contamination. Verification scope: IOP publisher full abstract; complete window lengths, thresholds, and per-example performance await full-text review (Taulu & Simola, 2006, Phys Med Biol).

### de Cheveigné & Simon (2007): TSPCA

Used delayed copies of reference magnetometer recordings and an orthogonal basis to predict environmental noise in brain-magnetic channels. Simulation supported small brain-signal distortion, and the method compensates convolution-type response mismatch between reference and target sensors better than instantaneous regression. Verification scope: PubMed bibliography, full abstract, and PMC method index; not all quantitative results could be obtained for item-by-item citation, so no speculative suppression dB values are filled in (de Cheveigné & Simon, 2007, J Neurosci Methods).

### Sun et al. (2018): combined denoising for hospital-environment babyMEG

375-channel dual-layer magnetometer array, closed-cycle helium recovery, lightweight magnetic shield, and active external-field shielding; SSP and synthetic gradiometers for online denoising and display. The abstract reports 36 dB passive shielding, 12 dB active shielding, 40 dB SSP, 40 dB SG, and a combined maximum about 90 dB (0.1 Hz). Individual values cannot be simply summed to obtain combined shielding; effects depend on the specific system and frequency. Verification scope: full PubMed abstract and bibliography (Sun et al., 2018, Biomed Phys Eng Express).

### Boto et al. (2018) and Holmes et al. (2018): wearable OPM field compensation

Boto et al. configured 13 scalp OPMs and 4 reference OPMs at 1000 Hz; residual field in the shielded room about 25 nT, with OPM operating range about ±1.5 nT. Biplanar coils compensated uniform three-axis fields and part of the gradients; the study reports residual field reduced about 50-fold and dominant gradients about 35-fold. The ~7 cm head-movement example in Figure 3c shows sensor saturation before compensation and recordable data after. This shows physical field control and digital denoising are not interchangeable, and does not mean other OPM models have the same dynamic range.

Holmes et al. subsequently reported in detail the biplanar nulling-coil design and movable brain-magnetic recordings, including a retinotopy measurement example. Verification scope: Boto's PMC body methods and Figure 3 description; Holmes's publisher abstract and research highlights, coil design not recomputed (Boto et al., 2018, Nature; Holmes et al., 2018, NeuroImage).

### Tierney et al. (2021): HFC

Approximated OPM environmental interference as a three-dimensional uniform field, building a low-rank spatial model from sensor axes to estimate that order of uniform field without accurate sensor positions. Binaural auditory evoked-response validation reports about 3-fold sensor SNR improvement; the paper also discusses multiaxis measurement reducing brain-source projection loss. This result corresponds to the experimental array, task, and the paper's SNR definition, not a suppression factor for all environments. Verification scope: full publisher abstract (Tierney et al., 2021, NeuroImage).

### Helle et al. (2021): eSSS

Combined an empirical interference basis with the physical SSS basis, comparing SSP, SSS, and eSSS via simulation and real data; the authors report eSSS improved interference suppression under tested conditions, introduced no position or amplitude bias in dipole-model validation, and showed potential for automated epilepsy data analysis. This result still needs reproduction on specific data and noise bases; denoising-to-sensor-floor examples cannot be interpreted as identical performance in all environments. Verification scope: full PubMed abstract (Helle et al., 2021, IEEE Trans Biomed Eng).

### Hill et al. (2022): cross-site validation of OPM-MEG in contrasting environments

Two approximate OPM systems differed in static background field by about 25-fold and low-frequency drift by about 30-fold. Combining dynamic nulling and HFC, the study reports noise floors of about 16 and 10 fT/√Hz at the two sites; repeated measurements on the same subject showed visual–motor beta/gamma modulation and face-evoked responses, with cross-site source-localization differences on the order of 10 mm. This is not large-scale cross-subject clinical validation, and the noise-floor difference cannot be directly interpreted as an SNR difference across all bands. Verification: PMC open full-text discussion and methods (Hill et al., 2022, NeuroImage).

### Mellor et al. (2023): real-time model-based field compensation

Estimated the uniform background field from a whole-head OPM array and drove each sensor's onboard compensation coil, updating every 10 ms. Very-low-frequency noise improved about 24 dB in stationary empty-room recordings; in an auditory paradigm with ~1.5–2 m movement inside the shielded room, compensation raised the fraction of non-saturated trials away from the optimal shielding center (the fraction beyond a 50 cm center radius more than doubled). Results target this OPM, feedback model, and shielded-room configuration and cannot guarantee other devices run unshielded. Verification scope: publisher abstract and PMC body index; full feedback-control parameters and statistics await reproduction (Mellor et al., 2023, NeuroImage).

### Reproduction and data-recording entry

- [MNE-Python Maxwell filter API](https://mne.tools/stable/generated/mne.preprocessing.maxwell_filter.html): public SSS/tSSS, movement compensation, and extended projection interfaces; actual runs must save version, configuration, calibration files, and applicable device.
- Reproducing SSS, tSSS, eSSS, and HFC should first build a controllable model with sensor geometry, noise covariance, known source fields, and known external fields; then test noise and fidelity with empty room and real tasks respectively.
- Active compensation requires specific hardware, coil calibration, and feedback-state records; pure digital signal simulation does not constitute physical field-control validation.
- This round did not actually run paper algorithms, reconstruct phantoms, or reproduce hardware performance; literature results are not presented as independent validation of this node.

## Applicability limits and failure conditions

1. Information loss from sensor saturation, severe gain changes, or flux jumps cannot be reliably recovered by subsequent linear denoising.
2. Empty room, reference sensors, and spatial bases only characterize the interference they actually capture. Near-field magnetic sources, non-physical electronic crosstalk, and reference brain-source leakage can corrupt estimates.
3. SSS requires accurate array geometry and calibration, sufficiently separable internal/external bases, and adequate observation dimension; low-channel OPM cannot unconditionally adopt dense SQUID expansion orders.
4. tSSS separates by temporal-subspace covariance rather than true physiological identity and can delete brain activity correlated with interference; short windows, boundaries, and look-ahead latency need separate validation.
5. Projections such as SSP and HFC change effective rank, field patterns, and noise covariance; they must be handled consistently with source-space models and decoding features.
6. The HFC uniform-field assumption fails at close range or in strong-gradient environments; active field compensation must independently consider feedback stability, hardware operating range, and control noise.
7. Empty-room noise reduction, sensor validity improvement, evoked-field SNR improvement, source localization, and BCI function are different validation levels.
8. Some original literature for this node was verified only by abstract and body index; hardware parameters, complete reproduction, full-library deduplication, and TBF evidence admission await further checking; draft status retained.

## Related nodes

- **Independent component analysis for artifact removal (ICA)**: statistical separation of eye movement, cardiac-magnetic, and other residual contamination; distinct from physical field models.
- **Bad-channel interpolation and epoch rejection**: explicit marking and repair of unusable recordings; MEG interpolation requires an appropriate magnetic-field model, not direct use of EEG spherical splines.
- **Stimulus artifact suppression**: electromagnetic contamination from synchronous stimulus devices and front-end overload boundaries.

The above associations are based on provided node titles; actual full-library file names remain to be checked, so plain text is used.

## References

| In-text citation | Author/institution, year, and title | Journal/release information | DOI/stable link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Taulu & Kajola, 2005, J Appl Phys) | Taulu S, Kajola M. 2005. Presentation of electromagnetic multichannel data: The signal space separation method | 97:124905 | [Institutional original entry](https://imaging.mrc-cbu.cam.ac.uk/meg/maxintro?action=AttachFile\&do=get\&target=Taulu_JAP_05.pdf) | original method | bibliography and original index; source-free region, multipole basis |
| (IFCN, 2018, MEG guidelines) | 2018. IFCN-endorsed practical guidelines for clinical magnetoencephalography (MEG) | Clin Neurophysiol; IFCN guidelines | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6045462/) | professional guideline | environmental noise categories, SSP/SSS/tSSS, empty room and head position |
| (Tierney et al., 2021, NeuroImage) | Tierney TM et al. 2021. Modelling optically pumped magnetometer interference in MEG as a spatially homogeneous magnetic field | NeuroImage:118484 | [DOI](https://doi.org/10.1016/j.neuroimage.2021.118484) | original method | abstract; HFC, low rank, and SNR |
| (Taulu & Simola, 2006, Phys Med Biol) | Taulu S, Simola J. 2006. Spatiotemporal signal space separation method for rejecting nearby interference in MEG measurements | 51:1759 | [DOI](https://doi.org/10.1088/0031-9155/51/7/008) | original method | abstract; temporal-subspace overlap, near-field validation |
| (Boto et al., 2018, Nature) | Boto E et al. 2018. Moving magnetoencephalography towards real-world applications with a wearable system | Nature | [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6063354/) | original system study | Figure 3 and methods; OPM field control and movement |
| (Holmes et al., 2018, NeuroImage) | Holmes N et al. 2018. A bi-planar coil system for nulling background magnetic fields in scalp mounted magnetoencephalography | 181:760–774 | [Publisher](https://www.sciencedirect.com/science/article/pii/S1053811918306438) | original technical study | abstract and highlights; biplanar coils, movement recordings |
| (Sun et al., 2018, Biomed Phys Eng Express) | Sun L, Hämäläinen MS, Okada Y. 2018. Noise cancellation for a whole-head magnetometer-based MEG system in hospital environment | 4(5) | [DOI](https://doi.org/10.1088/2057-1976/aad627) | system validation | abstract; combined shielding, SSP and SG |
| (de Cheveigné & Simon, 2007, J Neurosci Methods) | de Cheveigné A, Simon JZ. 2007. Denoising based on time-shift PCA | 165(2):297–305 | [DOI](https://doi.org/10.1016/j.jneumeth.2007.06.003) | original method | abstract and method index; reference delays and convolution matching |
| (Uusitalo & Ilmoniemi, 1997, Med Biol Eng Comput) | Uusitalo MA, Ilmoniemi RJ. 1997. Signal-space projection method for separating MEG or EEG into components | 35(2):135–140 | [DOI](https://doi.org/10.1007/BF02534144) | classical method | bibliography; spatial-projection principle also supported by IFCN guidelines |
| (MNE-Python, 1.13.2, Maxwell filter) | MNE-Python. mne.preprocessing.maxwell\_filter | 1.13.2; verified 2026-12-08 | [API](https://mne.tools/stable/generated/mne.preprocessing.maxwell_filter.html) | official technical documentation | parameters and processing logic; not executed |
| (Helle et al., 2021, IEEE Trans Biomed Eng) | Helle L, Nenonen J, Larson E, Simola J, Parkkonen L, Taulu S. 2021. Extended Signal-Space Separation Method for Improved Interference Suppression in MEG | 68(7):2211–2221 | [DOI](https://doi.org/10.1109/TBME.2020.3040373) | original method and validation | full abstract; physical and empirical noise bases, dipole evaluation |
| (Mellor et al., 2023, NeuroImage) | Mellor S et al. 2023. Real-time, model-based magnetic field correction for moving, wearable MEG | 278:120252 | [DOI](https://doi.org/10.1016/j.neuroimage.2023.120252) | real-time technical validation | abstract and body index; field compensation and saturation rate |
| (Hill et al., 2022, NeuroImage) | Hill RM et al. 2022. Using OPM-MEG in contrasting magnetic environments | 253:119084 | [DOI](https://doi.org/10.1016/j.neuroimage.2022.119084) | cross-site validation | PMC open full text; field environment, noise floor, and source localization |
| (Bu et al., 2023, Cereb Cortex) | Bu Y et al. 2023. Magnetoencephalogram-based brain-computer interface for hand-gesture decoding using deep learning | 33(14):8942–8955 | [DOI](https://doi.org/10.1093/cercor/bhad173) | original BCI study | publisher preprocessing section and PubMed bibliography; SSS use |
