---
publish: true
aliases:
  - ERP amplitude and latency features
  - Event-related potential quantification
  - ERP scoring
  - Fractional area latency
  - ERP amplitude and latency
title: Event-Related Potential Amplitude and Latency Features
description: Defines the mean amplitude, peak, area, fractional area and fractional peak latency of event-locked potentials, and analyzes the estimation and validation conditions under baseline, noise, filtering, timing jitter and single-trial decoding.
created: 2026-12-19T06:26:15.054Z
---

# Event-Related Potential Amplitude and Latency Features

> **One-sentence summary:** Event-related potential (ERP) amplitude and latency features quantify the size, temporal location and changes of selected potential components after alignment to stimuli, responses or other events, including fixed-window mean amplitude, peak amplitude, peak latency and fractional area latency; single-trial decoding and group-level waveform measurement require different validation protocols (Clayson et al., 2013, Psychophysiology; Kappenman et al., 2021, NeuroImage; Blankertz et al., 2011, NeuroImage).

## Quick understanding

After a single stimulus, scalp EEG may contain weak stimulus-related potential changes along with spontaneous brain activity and artifacts. Averaging records of the same event type aligned to event time enhances reproducible time-locked components. Amplitude describes the size of a potential over a segment, while latency describes the time at which a specified waveform feature occurs relative to the event. The mean amplitude of a P3 waveform over 300–500 ms and the time of its largest positive peak within that window answer different questions.

A P300 speller usually has to judge signals corresponding to a single or a few stimuli, and need not find a recognizable single-trial P3 peak. Joint classification using multichannel, multi-time-window amplitudes often fits the practical decoding problem better than searching for extrema trial by trial in noise (Blankertz et al., 2011, NeuroImage; Krusienski et al., 2006, J Neural Eng).

## Method objectives and applicability conditions

### 1. Inputs, outputs and knowledge boundaries

Inputs include continuous potentials, event codes, true timestamps of stimuli or responses, recording reference, sampling rate and trial quality. Let the recording of channel $c$ on trial $r$ relative to the event be $x_{rc}(t)$, with $t=0$ the synchronization-verified event time. Outputs are amplitudes (typically in $\mu{\rm V}$), areas ($\mu{\rm V}\cdot{\rm ms}$), latencies (ms) or spatiotemporal feature vectors for specified components, channels or ROIs.

| Measurement target | Operational definition | Interpretation boundary |
| --- | --- | --- |
| Condition-average ERP | Average of trials aligned to the same event type | Not equal to any single trial |
| Difference wave | Difference between ERPs of two specified conditions | Can isolate part of the condition effect, does not guarantee a single pure source |
| Mean amplitude | Signed mean potential within a fixed window | Affected by window width and overlapping components |
| Peak amplitude | Positive/negative extremum within a specified window | Sensitive to noise, filtering and window boundaries |
| Peak latency | Time of the extremum relative to the event | Not equal to component onset time |
| Fractional area/peak latency | Time taken at a preset area or peak fraction | Polarity, integration interval and rule must be declared |
| Single-trial decoding feature | Spatiotemporal observation available for each event | Classification score is not a physiological ERP amplitude |

(Kappenman et al., 2021, NeuroImage; Clayson et al., 2013, Psychophysiology)

An ERP component is an object jointly defined by experimental conditions, time, spatial distribution and prior evidence, and cannot be named solely from a fixed time range. P300 need not appear at exactly 300 ms; lateralized components such as N2pc and LRP usually require specification of ipsilateral/contralateral electrodes and difference waves. This article does not expand on the full cognitive mechanisms of each component.

### 2. Research measurement and online prediction

Research measurement can average many trials of one condition to estimate group or individual components; an online BCI must use only trials that have already occurred at the current decision time. If labels determine whether a trial is assigned to the target or nontarget average, such ground-truth grouping cannot be used directly as input for online classification of unknown targets. One should distinguish target templates used for training from evidence accumulated during testing based on candidate stimulus identity.

## Basic principles

### 1. Event alignment and averaging

For the set of valid trials $\mathcal R_k$ of condition $k$, let $M_k=|\mathcal R_k|$. Under the same reference, channel and time grid,

$$
\bar x_{kc}(t)=\frac1{M_k}\sum_{r\in\mathcal R_k}x_{rc}(t).
$$

Assuming $x_r(t)=s(t)+e_r(t)$, with trial noise zero-mean, mutually independent and of equal variance, $\operatorname{Var}(\bar e(t))=\sigma^2(t)/M$, and the standard deviation decreases as $1/\sqrt M$. This ideal result does not apply to fixed stimulus artifacts, trial dependence, common baseline bias and time-varying neural responses. Alignment averaging enhances reproducible time-locked structure, not automatic removal of all non-neural contamination (Blankertz et al., 2011, NeuroImage).

The difference wave $d_c(t)=\bar x_{Ac}(t)-\bar x_{Bc}(t)$ depends on condition definitions, trial counts, preprocessing consistency and event timing. The contrast direction determines the sign; for lateralized analyses such as N2pc one must also define contralateral-minus-ipsilateral or the opposite convention. Difference waves can reduce common components, but superposition remains when one condition changes multiple components (Kappenman et al., 2021, NeuroImage).

### 2. Baseline correction and reference

Traditional trial baseline correction defines

$$
b_{rc}=\frac1{|\mathcal B|}\sum_{t\in\mathcal B} x_{rc}(t),\quad
y_{rc}(t)=x_{rc}(t)-b_{rc},
$$

where $\mathcal B$ is a prespecified set of baseline samples. It removes the constant bias estimated over that window; if the baseline contains condition differences or a preceding stimulus response, subtracting it also introduces those differences into the entire subsequent waveform. If the baseline estimate is noisy, all corrected samples share the same error.

Alday proposed incorporating baseline amplitude into an extended GLM, schematically

$$
x_r(t)=\beta_0(t)+\beta_1(t)q_r+\beta_b(t)b_r+e_r(t).
$$

$q_r$ is the condition design and $\beta_b$ allows the baseline contribution to be estimated from the data; no correction and the traditional correction with fixed coefficient 1 are special cases in this representation. The study proposes a statistical route to reduce residual variance and does not imply that every BCI should estimate a time-by-time regression online (Alday, 2019, Psychophysiology). Any learned baseline model at online or test time must respect training and temporal causality boundaries.

A change of reference electrode is a spatial linear transformation, not a fixed temporal baseline shift. Both can change ERP waveforms and component amplitudes and must be recorded separately.

### 3. Fixed-window mean amplitude, integration and extrema

Let the determined waveform be $y(t)$, the measurement window $W=[a,b]$ with $L$ equally spaced samples, then

$$
A_{\rm mean}=\frac1L\sum_{t_j\in W}y(t_j).
$$

The fixed-window signed area can be defined as $\int_a^by(t)dt$, computed in practice by trapezoidal or rectangular quadrature with endpoint conventions stated; the mean times the effective window duration approximates the signed area, but with missing or unequal spacing one should weight by time. Area is not a dimensionless transform of mean amplitude.

Introduce component polarity $s\in\{+1,-1\}$ so that the target peak is positive in $u(t)=s\,y(t)$. Define

$$
\hat t_{\rm peak}=\arg\max_{t\in W}u(t),\qquad
A_{\rm peak}=y(\hat t_{\rm peak}).
$$

One should specify tie handling for extrema, local peak criteria and how peaks at window boundaries are treated. If no identifiable peak matching the prespecified component morphology exists, mark it as unmeasurable or low reliability rather than forcing a physiologically meaningful latency out of noise.

Clayson et al. compared scoring methods using real ERP data and simulated added background noise, finding fixed means most robust to noise and providing evidence against peak amplitude; the result is not that all peak measures are useless, but that extrema carry a specific selection bias (Clayson et al., 2013, Psychophysiology).

The extremum bias can be illustrated by a simplified example: if a flat true waveform is summed with $L$ independent zero-mean noise samples, the expectation of $\max_j e_j$ is generally greater than zero (nondegenerate and $L>1$); negative peaks shift analogously toward more negative values. A wider search window or larger noise variance may increase false peaks; correlation in real EEG changes the magnitude but does not eliminate the extremum-search problem. This example is a statistical explanation, not an experimental estimate.

### 4. Fractional area latency

To avoid cancellation of positive and negative areas, under a prespecified component polarity one can use the area of $v(t)=\max(sy(t),0)$. Let

$$
Q(t)=\int_a^t v(u)\,du,\qquad
Q(\hat t_q)=qQ(b),\quad 0<q<1.
$$

With $q=0.5$, the latency splits equal area rather than reaching half the peak amplitude; smaller $q$ can serve as an operational description of early component timing. If $Q(b)=0$ or overlapping components make the integral uninterpretable, no valid latency can be output. Some implementations use signed area with specific polarity options; one must check the exact software definition and not mix reports.

A discrete-time implementation can accumulate trapezoidal area and interpolate within the interval first reaching the target area. If integrating an exactly linear waveform, the cumulative area within an interval is quadratic; linear interpolation of cumulative area is an approximation, and the sampling interval should be stated. Interpolation only increases numerical resolution and does not remove event-clock error or filter distortion.

### 5. Fractional peak and onset latency

Let $u(t)=s y(t)$ and obtain $P>0$ within a specified peak search window. Fractional peak latency searches before the peak for

$$
u(\hat t_\alpha)=\alpha P,\qquad 0<\alpha<1.
$$

The search usually needs to proceed forward from the identified peak to find the crossing connected to that peak; with multiple crossings, noise oscillations, baseline offset or a waveform already above threshold at onset, rules must be prespecified. With linear interpolation between adjacent samples the crossing time is

$$
t_i+(t_{i+1}-t_i)\frac{\alpha P-u_i}{u_{i+1}-u_i}.
$$

This measure depends on peak amplitude, shape, filtering and search range. If the whole waveform is scaled proportionally with no noise and unchanged baseline, the proportional crossing is unchanged; this fails with overlapping components or shape changes. It is an operational proxy for onset, not a direct measurement of when the neural process first started.

Kiesel et al., in simulations of auditory/visual N1, P3, N2pc and other components, found that jackknife combined with relative thresholds or fractional area onsets generally had higher accuracy and statistical power, with no Type I error inflation under their simulation conditions (Kiesel et al., 2008, Psychophysiology).This group-level method cannot be used directly as individual real-time prediction.

### 6. Latency variability and averaged waveform amplitude attenuation

A single-trial model can be written as

$$
x_r(t)=a_r s(t-\tau_r)+e_r(t),
$$

where $a_r$ and $\tau_r$ are latent scale and delay, and $s$ is an assumed shape. If $a_r$ and $\tau_r$ are independent, the expected average is $\mathbb E[a_r](s*p_\tau)(t)$. Thus even if true single-trial amplitude is unchanged, jitter in delay can broaden the average waveform and lower its peak.

Taking an ideal Gaussian pulse $s(t)=A\exp[-t^2/(2w^2)]$ with delays Gaussian of mean zero and standard deviation $\sigma_\tau$, convolution gives the average peak

$$
A_{\rm avg}=A\frac{w}{\sqrt{w^2+\sigma_\tau^2}},
$$

and average width $\sqrt{w^2+\sigma_\tau^2}$. For example with $w=\sigma_\tau$ the peak is about 0.707 of the original. This is a model demonstration, not a measured P3 attenuation rate. Time-shift variation, shape changes and amplitude changes may coexist in real data, and single-trial neural strength cannot be judged from the average peak alone.

Ouyang et al.'s residue iteration decomposition (RIDE) attempts to separate component clusters and estimate delays based on single-trial latency variability; the original work examined the method in a face-priming task. This route still depends on identifiable components, templates and sufficient data, and is not equivalent to a general instant ERP estimator (Ouyang et al., 2011, Psychophysiology).

### 7. Jackknife and individual differences

For average waveforms of $n$ subjects, construct each leave-one-out average $g_{(-i)}$ and compute its latency $L_{(-i)}$. For the classic form of the jackknife standard error:

$$
{\rm SE}_{J}=\sqrt{\frac{n-1}{n}\sum_i(L_{(-i)}-\bar L_{(-\cdot)})^2}.
$$

When comparing two conditions, compute differences on the same leave-out sets and then estimate the standard error. Since leave-one-out waveforms are highly correlated, the $n$ jackknife scores cannot be treated as independent individual scores in an ordinary t-test; use appropriate corrections or pseudo-value methods and follow the original analysis design. This method mainly targets group condition-difference timing and cannot recover each subject's true single ERP latency (Kiesel et al., 2008, Psychophysiology).

### 8. Single-trial templates and linear spatiotemporal features

Under a fixed template $s_\tau$, centered observation vector $x$ and positive-definite noise covariance $\Sigma$, the generalized least-squares amplitude estimate is

$$
\hat a(\tau)=\frac{s_\tau^\top\Sigma^{-1}x}{s_\tau^\top\Sigma^{-1}s_\tau}.
$$

One can select among a finite set of candidate delays the one with the smallest residual or highest matching score, but scanning multiple candidates introduces selection bias; templates, noise covariance and delay range must be determined on training data. This expression is a linear-model derivation, not a restatement of any particular RIDE implementation. At low signal-to-noise ratio, even a numerically fitted delay may lack identifiability.

A more common BCI feature concatenates, for each channel, the means or downsampled potentials of several predefined time subwindows into $z\in\mathbb R^{CB}$, and uses a linear discriminant score

$$
g(z)=w^\top z+b
$$

to predict target probability or class. With shared within-class covariance LDA gives $w=\Sigma^{-1}(\mu_1-\mu_0)$; with small samples a shrunk covariance can be used. The classifier uses waveform timing and spatial information jointly and does not require finding a clear P3 peak on every trial (Blankertz et al., 2011, NeuroImage; Krusienski et al., 2006, J Neural Eng).

## Implementation workflow and key parameters

### 1. Events, preprocessing and measurement workflow

1. Verify actual stimulus presentation time, triggers and EEG clock; use photoelectric or acoustic sensors to validate physical event time when needed.
2. Define event codes, conditions, epoch range, reference, filtering and artifact rules; retain the count of valid trials per condition.
3. Set channel/ROI, component polarity, measurement window, baseline and scoring rules based on scientific hypotheses, prior experiments or training data.
4. Compute per-condition averages and necessary difference waves; after checking waveforms and uncertainty, quantify by fixed rules.
5. For online decoding, split data at the raw trial/selection level, train spatiotemporal features and classifier, and test using only data available at that time.
6. Record software versions, parameters, handling of unmeasurable components and quality assessment. Avoid reselecting peaks, channels and windows based on final condition-difference magnitude.

(Kappenman et al., 2021, NeuroImage; Blankertz et al., 2011, NeuroImage)

### 2. Parameters and quality-control table

| Parameter | Meaning | Must check |
| --- | --- | --- |
| Event zero point | Actual stimulus occurrence or response time | Fixed delay, random jitter, missing events |
| Reference and ROI | Spatial mixing and polarity | Cross-condition consistency, lateralized difference direction |
| Epoch and baseline | Observation and correction intervals | Preceding-stimulus overlap, anticipatory signals, drift |
| High/low pass and phase | Changes amplitude, edges and latency | Impulse response, causality, edge padding |
| Measurement window $W$ | Part of the component definition | Source, width, boundary peaks |
| $q$, $\alpha$ | Area fraction, peak fraction | Definition, polarity and crossing selection |
| Trial count and averaging method | Estimation precision, decision time | Rejection rate and class imbalance |
| Template and covariance regularization | Single-trial estimation stability | Independent training, rank and noise model |

### 3. Filtering and overlapping responses

Tanner et al., in language ERP experiments, found that the high-pass settings used, at 0.3 Hz and above, could produce artifactual effects of opposite polarity preceding the real effect (N400/P600-related conditions). This is an empirical result under their filter settings and task and should not be rewritten as a universal 0.3 Hz ban threshold for all filters. Compare different reasonable cutoffs and impulse responses and check whether latency changes with filtering (Tanner et al., 2015, Psychophysiology).

Offline zero-phase filtering uses bidirectional information and can spread post-event waveform to before the event; online causal filtering produces group delay and transients and must be validated separately. At 250 Hz sampling, for example, the raw time grid spacing is 4 ms; even if subsample interpolation outputs 0.1 ms precision, one cannot claim true latency accurate to 0.1 ms.

In rapid stimulus paradigms, responses to preceding and following events may overlap. Study this by varying interstimulus interval, designing controls or explicitly using a linear superposition regression model; one must not assume overlap negligible without testing. Selecting averages of future trials cannot become a real-time feature.

## Performance evaluation and quality control

### 1. Standardized measurement error (SME)

Luck et al. proposed standardized measurement error (SME) to directly assess the measurement precision of an ERP score for one subject, rather than relying only on generic waveform noise (Luck et al., 2021, Psychophysiology).

If the score is a linear statistic such as a fixed-window mean, with per-trial score $a_r$ under i.i.d. assumptions,

$$
{\rm SME}_{\rm mean}=\frac{s_a}{\sqrt M},\qquad
s_a^2=\frac1{M-1}\sum_r(a_r-\bar a)^2.
$$

Nonlinear scores such as peak latency usually cannot use the standard error of per-trial peaks in place of the average-waveform score error; resample trials with bootstrap, recompute the average waveform and the same score repeatedly, then take the standard deviation of the score. Trial dependence must be considered, resampling by independent blocks when necessary. SME has the same units as the measurement; one cannot directly compare an SME in microvolts with one in milliseconds. SME describes precision, not systematic bias — for example a constant trigger delay can make a score precise but inaccurate.

### 2. Scoring reliability and measurement error

For simulations with known templates, noise, amplitudes and delays, evaluate bias, RMSE and the proportion of failed estimates; on real repeated recordings report trial counts, individual SME, retest reliability and confidence intervals for condition differences. State the ICC model, average/single measurement and agreement definition used. If peak scoring is used, report peaks at window boundaries and multimodal cases.

### 3. BCI classification and online validation

Use independent selection-, trial-, session- or subject-level splits; all repeated stimuli comprising one target selection must be split according to their actual dependence structure. Target and nontarget stimuli are often imbalanced; besides accuracy report AUROC, balanced accuracy and final character/command selection accuracy. Measure online duration per selection, number of repeated stimuli, false selections and user fatigue. Model scores, P3 amplitude and final character error rate are metrics at different levels.

Fixed-window means, downsampled spatiotemporal vectors and peak/template features can be ablated on the same data and time budget; one must not compare full-trial posterior features with strictly short-latency models without explanation.

## Relationship to brain-computer interfaces

Farwell and Donchin's P300 communication system is early direct evidence for the application of ERP features. Time-locked information evoked by target stimuli can be decoded for spelling and selection; other ERPs such as error-related potentials can serve as candidate information for feedback error monitoring. The specific components depend on paradigm and task, and the signals used by the classifier may include multiple ERP components or visual information; correct classification cannot assert that only P300 was recognized (Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol; Blankertz et al., 2011, NeuroImage).

The sensitivity of amplitude and latency to user state, attention and task design makes them useful for analyzing calibration and cross-session changes, but low amplitude may arise from jitter, noise and recording differences. One cannot diagnose cognitive function from a single latency or amplitude measurement, nor use group ERP CORE norms to directly set clinical individual thresholds.

## Representative studies and reproduction information

### 1. ERP CORE

Kappenman et al. published a resource covering 40 neurotypical young adults, six tasks and seven ERP components (N170, MMN, N2pc, N400, P3, LRP, ERN). Its methods include averaging and peak amplitude, peak and 50% area latency, and fractional-peak onset, with experimental scripts and processing pipelines. Component-specific measuring electrodes and windows are in Tables 1 and 2 of the original paper. Project entry: https://github.com/lucklab/ERP\_CORE . Published indices disagree on the filter roll-off value; this node does not give that value without version verification, and reproduction should follow the final official version and scripts. The resource is not an online BCI performance benchmark (Kappenman et al., 2021, NeuroImage; Luck Lab, 2021, ERP CORE).

### 2. Noise, latency and filtering studies

Clayson et al. compared several amplitude and latency scores, reporting mean amplitude most robust to added background noise and peak amplitude without advantage; for latency, peak and centroid involved a trade-off between bias and efficiency. Kiesel et al. simulated onset differences across components, supporting group estimation with jackknife combined with relative criteria or fractional area. Tanner et al. found inappropriate high-pass could create spurious components. The three address noise, group timing estimation and filter distortion respectively, and different simulation conditions cannot be merged into one optimal parameter (Clayson et al., 2013, Psychophysiology; Kiesel et al., 2008, Psychophysiology; Tanner et al., 2015, Psychophysiology).

### 3. P300 speller classification comparison

Krusienski et al. compared Pearson correlation, Fisher LDA, stepwise LDA, linear SVM and Gaussian kernel SVM on offline P300 Speller data from 8 users. The authors considered SWLDA and FLD to have better overall performance and implementation characteristics. This evidence comes from an offline classifier comparison, not a direct ranking of single-trial peak amplitude or latency estimation methods; nor should it be extrapolated as the inferiority of all deep or modern ERP models (Krusienski et al., 2006, J Neural Eng).

### 4. RIDE and SME

The original RIDE study demonstrated decomposition of components by latency variability in a face-priming experiment; the SME methods paper proposed evaluating data quality using the standard error of a specific ERP score. The two address different problems, the former being latent component estimation and the latter precision quantification. Only abstracts and public method excerpts were verified; the original code was not independently reproduced (Ouyang et al., 2011, Psychophysiology; Luck et al., 2021, Psychophysiology).

## Applicability limits and failure conditions

- Event synchronization bias, stimulus/response confusion and timing jitter change latency and mean amplitude.
- Low signal-to-noise ratio, overlapping components, nonstationary baseline and peak-search boundaries create unidentifiable peaks; unmeasurable and genuinely absent responses should be distinguished.
- Using final test labels, whole-test averages or future data to extract features distorts online evaluation.
- Traditional baseline and filtering are not necessarily fidelity-preserving; compare different reasonable processing configurations.
- Jackknife group timing estimates, single-trial templates and online character classification are not interchangeable.
- Verification so far consists mainly of journal abstracts and some formal full text; ERP CORE, RIDE and the original speller code have not been independently run, and unverified effect sizes and clinical thresholds are not filled in.

## References

| Citation in text | Author/institution, year and title | Journal/release information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| Clayson et al., 2013, Psychophysiology | Clayson PE, Baldwin SA, Larson MJ (2013). How does noise affect amplitude and latency measurement of event-related potentials (ERPs)? A methodological critique and simulation study. | 50:174–186 | https://doi.org/10.1111/psyp.12001 | Simulation and empirical methods study | Abstract; noise sensitivity of mean, extremum and centroid |
| Kiesel et al., 2008, Psychophysiology | Kiesel A, Miller J, Jolicœur P, Brisson B (2008). Measurement of ERP latency differences: A comparison of single-participant and jackknife-based scoring methods. | 45:250–274 | https://doi.org/10.1111/j.1469-8986.2007.00618.x | Simulation study | Abstract; relative threshold, fractional area, jackknife |
| Kappenman et al., 2021, NeuroImage | Kappenman ES, Farrens JL, Zhang W, Stewart AX, Luck SJ (2021). ERP CORE: An open resource for human event-related potential research. | 225:117465 | https://doi.org/10.1016/j.neuroimage.2020.117465 | Open methods resource | Abstract and amplitude and latency measures; seven components, 40 participants |
| Luck Lab, 2021, ERP CORE | Luck Lab. ERP CORE. | Project repository; verified 2026-12-08 | https://github.com/lucklab/ERP\_CORE | Public code and data entry | Tasks and scripts; not independently run |
| Alday, 2019, Psychophysiology | Alday PM (2019). How much baseline correction do we need in ERP research? Extended GLM model can replace baseline correction while lifting its limits. | 56:e13451 | https://doi.org/10.1111/psyp.13451 | Methods study | Abstract; baseline as a covariate |
| Tanner et al., 2015, Psychophysiology | Tanner D, Morgan-Short K, Luck SJ (2015). How inappropriate high-pass filters can produce artifactual effects and incorrect conclusions in ERP studies of language and cognition. | 52:997–1009 | https://doi.org/10.1111/psyp.12437 | Empirical study | Author-institution abstract and journal identity; high-pass artifact under specific configuration |
| Ouyang et al., 2011, Psychophysiology | Ouyang G, Herzmann G, Zhou C, Sommer W (2011). Residue iteration decomposition (RIDE): A new method to separate ERP components on the basis of latency variability in single trials. | 48:1631–1647 | https://doi.org/10.1111/j.1469-8986.2011.01269.x | Original method | Abstract; latency variability and component separation |
| Luck et al., 2021, Psychophysiology | Luck SJ, Stewart AX, Simmons AM, Rhemtulla M (2021). Standardized measurement error: A universal metric of data quality for averaged event-related potentials. | 58:e13793 | https://doi.org/10.1111/psyp.13793 | Methods study | Abstract; score-specific measurement precision |
| Blankertz et al., 2011, NeuroImage | Blankertz B, Lemm S, Treder M, Haufe S, Müller KR (2011). Single-trial analysis and classification of ERP components — A tutorial. | 56:814–825 | https://doi.org/10.1016/j.neuroimage.2010.06.048 | Methods tutorial | Abstract; linear spatiotemporal decoding |
| Krusienski et al., 2006, J Neural Eng | Krusienski DJ et al. (2006). A comparison of classification techniques for the P300 Speller. | 3:299–305 | https://doi.org/10.1088/1741-2560/3/4/007 | Original BCI study | Abstract; five-algorithm comparison in 8 users |
| Farwell & Donchin, 1988, Electroencephalogr Clin Neurophysiol | Farwell LA, Donchin E (1988). Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials. | 70:510–523 | https://doi.org/10.1016/0013-4694(88)90149-6 | Original BCI study | Abstract; P300 communication system |
