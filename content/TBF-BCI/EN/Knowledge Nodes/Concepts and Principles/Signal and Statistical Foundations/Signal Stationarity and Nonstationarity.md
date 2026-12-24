---
publish: true
type: concept
title: "Signal Stationarity and Nonstationarity"
description: "This node defines the criteria for strict stationarity, weak stationarity, and nonstationarity of time series, explains the logical boundaries of stationarity tests (unit root tests and stationarity tests), and presents the practical meaning of the concept in EEG signals and brain–computer interfaces: how distributional drift across time periods, sessions, and individuals causes covariate shift and calibration burden."
aliases:
  - stationarity
  - non-stationarity
  - stationarity
  - non-stationarity
  - weak stationarity
  - wide-sense stationarity
  - strict stationarity
review_status: needs_review
agent: DeepSeek-V4.1-Flash
---

# Signal Stationarity and Nonstationarity

> **One-sentence definition:** Stationarity means that the statistical properties of a stochastic process do not change under a shift of the time origin; nonstationarity means that this invariance does not hold—in the context of brain–computer interfaces (BCIs), the most frequently discussed issue is the failure of "weak stationarity" (mean, variance, and autocovariance structure) across time periods, across sessions, and across individuals (Kwiatkowski et al., 1992, J Econometrics; Kaplan et al., 2005, Signal Processing).

## Quick Understanding

- **When to use:** To judge whether a segment of electroencephalography (EEG) can be treated as coming from "the same distribution"; to design cross-session classifiers and calibration procedures; to explain why in-laboratory offline accuracy declines the next day or with a different person; and to provide the prerequisite concept for covariate shift and adaptive methods.
- **When not to use:** ① Treating stationarity tests as a "signal quality certificate"—tests cover only second-order statistical properties, not physiological meaning; ② treating "looking stable within a short window" as proof that the process is stationary; ③ extrapolating the stationarity conclusions of one paradigm (e.g., motor imagery) to all BCI paradigms.
- **Core tension:** Mainstream BCI decoders (CSP, LDA, and their variants) assume during training that the training set and the test set have the same distribution, whereas the statistical properties of EEG change on three scales—within a session, across sessions, and across individuals; the failure of this assumption is not occasional noise but the normal state of EEG (Cecotti et al., 2025, arXiv; Li et al., 2010, IEEE TBME).
- **Most common misconception:** Believing that "nonstationary" means "the signal is unusable." The actual meaning is the opposite—nonstationarity is an inherent property of brain activity, and engineering manages it through piecewise approximations to stationarity, domain alignment, and online adaptation rather than eliminating it (Kaplan et al., 2005, Signal Processing).

## Conceptual Definitions and Boundaries

**1. Definitions at three levels.** Let $\{X_t\}$ be a stochastic process:

- **Strictly stationary:** For any finite-dimensional index set and any time shift $\tau$, the joint distribution satisfies $F(X_{t_1},\dots,X_{t_n}) = F(X_{t_1+\tau},\dots,X_{t_n+\tau})$. This is the strongest condition at the distributional level and is virtually impossible to verify with real data.
- **Weakly / wide-sense stationary (second-order stationary):** The mean $E[X_t]=\mu$ is constant; the variance $\mathrm{Var}(X_t)=\sigma^2<\infty$ is constant; the autocovariance $\gamma(t,s)=\mathrm{Cov}(X_t,X_s)$ depends only on the lag $k=|t-s|$. In the BCI and signal processing literature, "stationary" used without qualification usually refers to this level (Kwiatkowski et al., 1992, J Econometrics).
- **Non-stationary:** Any of the above conditions fails. Common subclasses include mean drift (trend), variance changing over time, autocovariance structure changing over time, and cyclostationarity (statistical properties repeating at a fixed period)—the latter is still nonstationary in the strict sense, but its nonstationary structure is predictable.

**2. Boundary one: stationarity describes the time-shift invariance of statistical properties, not invariance of the signal's appearance.** A process containing a fixed-frequency sinusoidal component may fail to be strictly stationary, but if its phase is randomized, its autocovariance may depend only on lag and thus satisfy weak stationarity; conversely, noise whose appearance is "stationary" may be nonstationary because its variance drifts slowly. Judgment must rest on statistics, not on waveform intuition.

**3. Boundary two: event-related potentials (ERPs) and evoked responses are themselves nonstationary structures.** The stimulus-locked average waveform is a deterministic component locked in time; ERP analysis relies on "ensemble averaging + baseline correction" to separate such nonstationary components from the background rather than assuming the entire recording is stationary. The P300 and SSVEP paradigms in BCI therefore differ in the strength of their stationarity assumptions from the motor imagery (MI) paradigm.

**4. Boundary three: "piecewise stationarity" in engineering is an approximate convention.** A common practice is to cut a recording into windows of a few seconds and assume weak stationarity within each window in order to estimate spectral density and covariance; the window length is a bias–variance trade-off parameter: shorter windows stay closer to the stationarity assumption, but spectral estimation resolution and statistical stability worsen (Cecotti et al., 2025, arXiv).

## Core Principles and Key Properties

**1. Weak stationarity is a prerequisite for spectral analysis and covariance modeling.** Only under the weak stationarity assumption do the autocovariance sequence and the power spectral density form a Fourier transform pair (the Wiener–Khinchin relation), and classical spectral estimation, coherence analysis, and CSP-type spatial filtering have a clear statistical interpretation. When the assumption fails, spectral estimates are contaminated by time-varying components, and spatial filter weights also drift across sessions (Cecotti et al., 2025, arXiv).

**2. Test methods fall into two classes with opposite null hypotheses.** The null hypothesis of a unit root test (such as the augmented Dickey–Fuller test, ADF) is "a unit root exists, i.e., nonstationarity," and only rejection supports stationarity; the null hypothesis of a stationarity test (such as the KPSS test) is "the process is stationary (trend-stationary or level-stationary)," and only rejection supports nonstationarity (Dickey & Fuller, 1979, JASA; Kwiatkowski et al., 1992, J Econometrics). Conflicting conclusions from the two types of tests are common—this suggests the data lie in the boundary region "near a unit root" or that the trend specification is inappropriate; treating the two as mutually corroborating rather than mutually replacing is a basic discipline in their use.

**3. The scope of application of tests is constrained by sample length and specification.** The power of ADF and KPSS depends on sample size, the choice of lag order, and whether a trend term is included; short recordings (a single BCI trial typically lasts only hundreds of milliseconds to a few seconds) are often insufficient to support reliable conclusions, so in practice drift monitoring of sliding-window statistics (mean, variance, covariance matrix) is used more often than formal tests on each trial (Cecotti et al., 2025, arXiv).

**4. Sources of nonstationarity can be divided into four categories.** Physiological and cognitive fluctuations (fatigue, attention, arousal), inter-individual and intra-individual differences (differences in anatomical and functional organization), electrode and impedance changes (position shifts, contact impedance drift), environmental and artifactual sources (power-line interference, EMG, EOG), as well as learning and adaptation effects (users change strategies with training, and the signal changes accordingly) (Cecotti et al., 2025, arXiv; Li et al., 2010, IEEE TBME). These four categories differ in controllability: electrode and impedance issues can be improved through operating standards, whereas physiological fluctuations can only be absorbed through adaptation or modeling.

**5. Relationship to covariate shift.** When $P(X)$ changes across sessions while $P(Y|X)$ is approximately unchanged, nonstationarity manifests as covariate shift, in which case unsupervised input distribution alignment (such as Euclidean alignment or Riemannian alignment) or importance weighting can be used for correction; if $P(Y|X)$ also changes (concept drift), label-based or semi-supervised updates are needed. Distinguishing these two cases determines whether performance can be restored without relabeling (Li et al., 2010, IEEE TBME).

## Relationship to Brain-Computer Interfaces

**1. The identical-distribution assumption of decoders relies directly on stationarity.** The feature distribution learned by a classifier in a training session is by default applied to subsequent sessions; cross-session mean and covariance drift misaligns the decision boundary, manifesting as decreased accuracy and distorted confidence. This is not a matter of model capacity; adding training data cannot eliminate distribution differences (Cecotti et al., 2025, arXiv).

**2. Calibration burden and usability are direct consequences of the stationarity problem.** Recalibration before each use is essentially re-estimating the parameters of the current distribution with new data; the longer and more frequent the calibration, the lower the actual usability of the system. Cross-individual differences also manifest as some users being unable to produce classifiable features—the proportion of "BCI illiteracy" reported in the literature is about 15%–30% (Saha & Baumert, 2020, Front Comput Neurosci).

**3. Learning effects make "stationarity" a dynamic problem in closed loops.** Users change strategies during training, and neural features change accordingly; this means that even if the device and electrodes remain completely unchanged, the distribution on the participant's side will drift, so closed-loop BCIs need to incorporate "the user is part of the system" into modeling rather than treating the user as a fixed signal source (Cecotti et al., 2025, arXiv).

**4. Levels of engineering response.** By locus of intervention, these can be divided into: signal level (filtering, artifact removal, normalization), feature level (CSP variants, Euclidean/Riemannian alignment), model level (adaptive classifiers, online updates, transfer learning), and protocol level (shorter sessions, fixed electrode positions, standardized impedance checks). The costs differ by level: the signal level does not change label requirements, the model level may require pseudo-labels, and the protocol level changes the experimental design.

## Key Studies and Evidence

**1. Methodological argument for the nonstationarity of EEG/MEG.** Kaplan et al. (2005, Signal Processing) systematically argue that the nonstationarity of EEG and MEG activity is an essential feature of brain function rather than noise that can be averaged away with longer recordings; they point out that treating nonstationary signals as stationary processes introduces systematic distortions in spectral estimation and structural analysis, and propose that "nonstationarity" should conceptually be taken as the default premise. This paper is methodological literature rather than a quantitative experiment; its value lies in establishing the problem framework and it does not provide extrapolatable numerical conclusions (Kaplan et al., 2005, Signal Processing).

**2. Specific causes of cross-session nonstationarity and covariate shift correction.** Li et al. (2010, IEEE TBME), in addressing the problem of inter-session transfer in BCI, report that nonstationarity can be caused by changes in user fatigue and attention level, differences in electrode position, impedance changes, and other factors, and verify that covariate shift adaptation techniques can improve cross-session classification performance. This study provides a "cause–method" mapping and is an early representative work on the application of covariate shift in BCI (Li et al., 2010, IEEE TBME).

**3. Review evidence on intra-individual and inter-individual variability.** Saha and Baumert (2020, Front Comput Neurosci) review intra-individual and inter-individual variability in sensorimotor rhythm (SMR)-based BCIs, reporting that about 15%–30% of users are essentially unable to produce sufficiently robust task-related features ("BCI illiteracy"), and identify transfer learning as the main technical route for reducing calibration burden. The review covers motor imagery and motor execution paradigms, and its conclusions should be extrapolated to other paradigms with caution (Saha & Baumert, 2020, Front Comput Neurosci).

**4. Systematic review of methods for handling nonstationarity (preprint).** Cecotti et al. (2025, arXiv) organize their review by "cause–consequence–method": nonstationarity appears on three scales—within a session, across sessions, and across individuals—with consequences including declines in accuracy, reliability, and long-term robustness; methods cover CSP and its stationary variants, Euclidean alignment and Riemannian alignment, and adaptive classifiers (online recursive ICA, unsupervised LDA updates, etc.); they also compile public datasets usable for studying this problem (e.g., BNCI Horizon 2020's 001-2014 and 004-2015, EPFL-BCI, UAM P300). This paper is a preprint that has not yet undergone peer review, and its evidence level should be noted when citing it (Cecotti et al., 2025, arXiv).

**5. Original literature on the test tools.** The ADF test is used to test the null hypothesis of a unit root (nonstationarity) (Dickey & Fuller, 1979, JASA); the KPSS test is used to test the null hypothesis of stationarity, and the two form a complementary pair of tests (Kwiatkowski et al., 1992, J Econometrics). In BCI research, these two types of tests are used more for offline data exploration and artifact/drift diagnosis than for online decision-making.

## Limitations and Uncertainties

**1. Test conclusions do not equal process properties.** Any stationarity test is a statistical judgment under a given sample and a given model specification (whether a trend is included, lag order); power is very low when the sample length is insufficient; "failure to reject stationarity" cannot prove stationarity, and "rejecting stationarity" only indicates incompatibility with the null hypothesis under the specification. BCI single trials are short, so trial-by-trial testing is usually infeasible (Cecotti et al., 2025, arXiv).

**2. Tests cover only second-order statistical properties.** Weak stationarity tests cannot rule out temporal changes in higher-order structure (such as nonlinear dependence or intermittent bursting); many nonstationary phenomena in EEG (state switching, transient events) may not be evident in second-order moments.

**3. There is no universally optimal "piecewise stationarity" window length.** Window length must be traded off among spectral resolution, stability of covariance estimation, and validity of the stationarity assumption; the optimum depends on the task, sampling rate, and signal bandwidth, and cannot be directly transplanted across studies.

**4. The evidence distribution is skewed.** Existing evidence on BCI nonstationarity mostly comes from motor imagery and P300/SSVEP paradigms, healthy participants, and a small number of clinical cohorts; the long-term nonstationarity of implanted BCIs (signal attenuation due to electrode degradation and glial reactions) has a different mechanism from scalp EEG, and this node does not extrapolate scalp conclusions to implanted scenarios.

**5. Mixed use of terminology.** In the literature, "nonstationary" sometimes refers to changes in statistical properties and sometimes broadly to "the signal changing with state"; confusing the two leads to wrong method choices; when citing, the intended level (distribution, second-order moments, or specific features) should be made explicit.

## Related Nodes

- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Covariate Shift and Concept Drift|Covariate Shift and Concept Drift]]: A dedicated elaboration of the two types of shift mentioned in point 5 of this node, which determines whether label-free repair is possible.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Time-Domain and Frequency-Domain Representations|Time-Domain and Frequency-Domain Representations]]: The relationship between spectral estimation and autocovariance under the weak stationarity assumption is elaborated in this node.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Autocorrelation and Cross-Correlation|Autocorrelation and Cross-Correlation]]: The direct source of the condition that autocovariance depends only on lag.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Signal and Statistical Foundations/Bias-Variance Trade-off|Bias-Variance Trade-off]]: The trade-off involved in choosing the length of piecewise windows is treated in general form in this node.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/State-Space Model|State-Space Model]]: An alternative route that explicitly models time-varying parameters as latent states.
- [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Control and Interaction Foundations/Latency and Closed-Loop Bandwidth|Latency and Closed-Loop Bandwidth]]: The mutual constraints between adaptive update rate and latency in closed-loop systems.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Kwiatkowski et al., 1992, J Econometrics) | Kwiatkowski D; Phillips PCB; Schmidt P; Shin Y (1992). Testing the null hypothesis of stationarity against the alternative of a unit root. | J Econometrics 54(1-3):159-178 | [Original entry](https://doi.org/10.1016/0304-4076\(92\)90104-Y) | Peer-reviewed methodological primary literature | Provides a test framework with stationarity as the null hypothesis and gives the statistical formulation of weak stationarity; does not involve EEG data |
| (Dickey & Fuller, 1979, JASA) | Dickey DA; Fuller WA (1979). Distribution of the Estimators for Autoregressive Time Series with a Unit Root. | JASA 74(366):427-431 | [Original entry](https://doi.org/10.1080/01621459.1979.10482531) | Peer-reviewed methodological primary literature | Provides distribution theory for the unit root (nonstationarity) test; the null hypothesis is opposite in direction to KPSS, and the two are used in a complementary manner |
| (Kaplan et al., 2005, Signal Processing) | Kaplan AY; Fingelkurts AA; Fingelkurts AA; Borisov SV; Darkhovsky BS (2005). Nonstationary nature of the brain activity as revealed by EEG/MEG: Methodological, practical and conceptual challenges. | Signal Processing 85(11):2190-2212 | [Original entry](https://doi.org/10.1016/j.sigpro.2005.07.010) | Peer-reviewed methodological review | Argues that EEG/MEG nonstationarity is an essential feature of brain activity and that stationary treatment introduces systematic distortions; does not provide extrapolatable quantitative conclusions |
| (Li et al., 2010, IEEE TBME) | Li Y; Kambara H; Koike Y; Sugiyama M (2010). Application of Covariate Shift Adaptation Techniques in Brain-Computer Interfaces. | IEEE Trans Biomed Eng 57(6):1318-1324 | [Original entry](https://doi.org/10.1109/TBME.2009.2039997) | Peer-reviewed original research | Reports causes of cross-session nonstationarity (fatigue, attention, electrode position, impedance) and verifies the improvement from covariate shift adaptation; the paradigms and participant scope are limited |
| (Saha & Baumert, 2020, Front Comput Neurosci) | Saha S; Baumert M (2020). Intra- and Inter-subject Variability in EEG-Based Sensorimotor Brain Computer Interface: A Review. | Front Comput Neurosci 13:87 | [Original entry](https://doi.org/10.3389/fncom.2019.00087) | Peer-reviewed review (PMC6985367, PMID 32038208) | Reviews intra-individual and inter-individual variability in SMR-BCI, reporting that 15%–30% of users cannot produce classifiable features; mainly covers motor imagery/execution paradigms |
| (Cecotti et al., 2025, arXiv) | Cecotti H; Shah RM; Jagadish R; Tanaka T (2025). Non-Stationarity in Brain-Computer Interfaces: An Analytical Perspective. | arXiv:2512.15941 \[cs.HC] | [Original entry](https://arxiv.org/abs/2512.15941) | Preprint review (not peer-reviewed) | Systematically organizes the three scales, consequences, causes, and handling methods of nonstationarity (alignment, adaptation, transfer learning) and public datasets; the evidence level must be noted as a preprint |
