---
publish: true
type: method
title: Independent Component Analysis for Artifact Removal (ICA)
description: The mixture model of EEG independent component analysis, identifiability assumptions, decomposition and component classification, selective reconstruction, stability, and verification of neural-signal fidelity.
aliases:
- ICA artifact removal
- ICA-based artifact removal
- Independent component analysis-based artifact correction
review_status: needs_review
agent: GPT-6.2
---

# Independent Component Analysis for Artifact Removal (ICA)

> **In one sentence:** Independent component analysis-based artifact removal estimates the component activities and their spatial projections in multichannel EEG through statistical blind source separation, identifies non-target components, and selectively reconstructs the sensor signals (Jung et al., 2000, Psychophysiology).

## Quick understanding

EEG electrodes record voltage differences formed by the spatial mixing of multiple electrophysiological sources, not direct readings of a single neural source beneath each electrode. Non-target activities such as eye movements, blinks, muscle activity, and cardiac activity can also project onto multiple electrodes. ICA uses the statistical independence of the components to estimate a spatial unmixing matrix. After decomposition one must still judge which components are artifacts; the corresponding components are excluded and the remaining components are projected back into the original channel space.

The three stages of ICA require separate verification: **whether the decomposition is stable, whether component classification is correct, and whether reconstruction preserves the target neural information.** A better decomposition index is not equivalent to accurate artifact classification, and still less to undistorted EEG (Delorme et al., 2012, PLoS One; Pion-Tonachini et al., 2019, NeuroImage).

## Method objectives and applicability conditions

### Input, output, and knowledge boundaries

- Input: multichannel continuous or epoched EEG, channel order and reference, sampling rate, and valid data intervals. Component interpretation usually also requires electrode positions; auxiliary electro-oculography (EOG), electrocardiography (ECG), and electromyography (EMG) can provide external information.
- Output: component time series, mixing and unmixing matrices, spatial projections, component labels, the exclusion set, and the reconstructed EEG. If dimensionality reduction is used, the effective rank actually used and the treatment of the residual subspace should be saved.
- Scope: the main discussion concerns instantaneous linear ICA of scalp EEG and its artifact-removal application. Online recursive ICA is a related extension. ICA does not require a dedicated reference sensor for every artifact type, but external references help independent verification.
- Method boundary: independent component analysis is a decomposition method; component classification and removal are subsequent operations. It differs from direct time-domain epoch rejection, principal component analysis (PCA), reference-signal-based regression, and artifact subspace reconstruction (ASR).

### Main assumptions

| Assumption | Meaning | Effect when violated |
| --- | --- | --- |
| Instantaneous linear mixing | Sensor voltage is a linear combination of latent sources | Nonlinear clipping and complex dynamical coupling cannot be fully expressed by a fixed linear unmixing |
| Relatively stable mixing matrix | Within the fitting range, electrode positions and source projections are approximately invariant | Electrode movement or cross-session changes can produce multiple distinct mixing relationships |
| Sources have distinguishable statistical structure | Classical ICA uses non-Gaussianity or independence; temporal BSS can use autocorrelation differences | Correlated, near-Gaussian, or similar sources may be hard to distinguish |
| Sufficient effective rank and samples | The number of estimable components is limited by observation dimension and rank | Insufficient rank, insufficient samples, or excessive noise can cause unstable decomposition |

The identifiability conditions of classical instantaneous ICA come from the statistical model, not from the premise that the physiological origins of EEG are known. Real EEG usually satisfies these conditions only approximately (Hyvärinen & Oja, 2000, Neural Networks; EEGLAB, online documentation, ICA Background).

## Basic principles

### 1. Mixing model and identifiability

Let $X\in\mathbb R^{C\times T}$ be the voltage matrix of $C$ channels and $T$ samples; after removing each channel's mean $\boldsymbol\mu$:

$$
X_0=X-\boldsymbol\mu\mathbf 1^\top=AS+E.
$$

$A\in\mathbb R^{C\times K}$ is the mixing matrix, $S\in\mathbb R^{K\times T}$ the latent source activity, and $E$ denotes unmodeled noise. The unmixing matrix $W\in\mathbb R^{K\times C}$ produces the estimate $\hat S=WX_0$. In the noiseless, square invertible case, the ideal goal is for $WA$ to equal a permutation and scaling transformation.

ICA cannot uniquely determine the permutation and amplitude scale of the sources: for any nonzero diagonal scaling matrix $D$ and permutation matrix $P$, $A$ and $S$ can be transformed simultaneously without changing $X_0$. Therefore component numbering, signs, and raw activation amplitudes need not be directly comparable across different fits. The classical ICA model of independent non-Gaussian sources generally requires at most one source to be Gaussian; otherwise rotations within the Gaussian-source subspace cannot be uniquely determined by independence (Hyvärinen & Oja, 2000, Neural Networks).

The units of component activity depend on the matrix normalization convention; the component contribution genuinely expressed in V or μV is $\boldsymbol a_i\hat{\boldsymbol s}_i$, the product of the component spatial projection and its time series.

### 2. Independence, mutual information, and whitening

Statistical independence means the joint distribution factorizes into the product of the marginal distributions. For continuous random variables, mutual information can be written as

$$
I(\boldsymbol y)=\sum_{i=1}^K H(y_i)-H(\boldsymbol y),
$$

where $H$ is differential entropy, measured in nats when the logarithm uses the natural base. Ideal independence corresponds to zero mutual information. Practical ICA uses finite samples and non-Gaussian contrast functions for approximate optimization, rather than directly proving that true physiological sources are independent.

Whitening first removes second-order correlation. Let the eigendecomposition of the centered covariance be $C_x=U\Lambda U^\top$; take the $r$ effective directions corresponding to positive eigenvalues:

$$
Z=\Lambda_r^{-1/2}U_r^\top X_0,\qquad
\frac{ZZ^\top}{T-1}=I_r .
$$

Whitening still requires a rotation to obtain higher-order statistical independence. PCA makes components second-order uncorrelated, usually ordered by variance; ICA determines the solution by independence or other source-identification criteria. A principal component with large variance is not thereby necessarily an artifact (Hyvärinen & Oja, 2000, Neural Networks).

### 3. Common decomposition algorithms

| Method | Principle and implementation points | Boundary |
| --- | --- | --- |
| Infomax | Uses a nonlinear transformation and an information-theoretic objective to estimate the unmixing matrix | A fixed nonlinearity corresponds to a specific source-distribution assumption |
| Extended Infomax | Extends the nonlinearity to handle sub-Gaussian and super-Gaussian sources | Still relies on relatively stable mixing and sufficient data |
| FastICA | After whitening, optimizes a non-Gaussian contrast function by fixed-point iteration | Random initialization, nonlinearity, and convergence criteria affect the result |
| Second-order blind identification (SOBI/TDSEP) | Uses the joint structure of covariance at different time delays | Belongs to correlation-based BSS, using temporal structure, not equivalent to higher-order ICA |
| Online recursive ICA (ORICA) | Incrementally updates whitening and unmixing to adapt to new data | Requires stable online component identification and state management |

Basis: (Hyvärinen & Oja, 2000, Neural Networks); (Lee et al., 1999, Neural Comput); (Frølich & Dowding, 2018, Brain Inform); (Hsu et al., 2016, IEEE Trans Neural Syst Rehabil Eng).

Taking FastICA with a unit vector $\boldsymbol w$ as an example, the fixed-point update after whitening can be written as

$$
\boldsymbol w_{\rm new}=
E[Zg(\boldsymbol w^\top Z)]-
E[g'(\boldsymbol w^\top Z)]\boldsymbol w,\quad
\boldsymbol w\leftarrow
\frac{\boldsymbol w_{\rm new}}{\|\boldsymbol w_{\rm new}\|_2}.
$$

$Z$ denotes a whitened sample in the expectation, $g$ is the derivative of the chosen contrast function, e.g. $\tanh$; multi-component estimation additionally requires decorrelation or orthogonalization steps. This standard form is used to explain the FastICA update and is not the implementation of all ICA software (Hyvärinen & Oja, 2000, Neural Networks).

### 4. Selective reconstruction and rank

Let $D_{\rm keep}$ be a diagonal matrix with 1 for retained components and 0 for removed ones. If $\hat S$ is estimated in the full effective-rank space and $\hat A=W^+$, then:

$$
\hat X_{\rm clean}=\boldsymbol\mu\mathbf1^\top+\hat A D_{\rm keep}\hat S .
$$

Equivalently, within the same reconstruction subspace one can subtract the sensor projection of the excluded components from the original data. If $W$ acts only on part of the PCA directions, whether to restore the remaining PCA residuals is an implementation choice; for example, MNE's default reconstruction retains the PCA residuals not fed into ICA, so `n_components` is not identical to the final reconstruction rank (MNE-Python, 1.8, ICA Tutorial).

The average-reference transform $R=I_C-\mathbf1\mathbf1^\top/C$ has rank $C-1$. Fixed linear bad-channel interpolation likewise cannot increase the independent dimension; when other rank losses already exist, the losses cannot necessarily be simply added, and rank should be determined jointly from the effective singular values and the known processing history. After component removal, the reconstruction matrix may incur additional rank loss. Covariance inversion, whitening, spatial filtering, and source localization all need to account for this change.

### 5. Component identification: from statistical decomposition to physiological interpretation

| Type | Common interpretive cues | Easily confused situations |
| --- | --- | --- |
| Eye movements and blinks | frontal projection, slow large-amplitude waveforms, consistency with EOG events | frontal neural activity, eye-movement-task-related EEG |
| Muscle activity | peripheral or local projection, irregular broadband high-frequency activity | neural β/γ activity; muscle activity can also contaminate low frequencies |
| Cardiac activity | periodic waveform, aligned with the ECG R peak | genuine heartbeat-evoked potentials |
| Line noise | narrow spectral peak matching the power-grid frequency | target band near the line frequency or non-stationary contamination |
| Channel noise | local spatial projection, jumps, or abnormal waveforms | focal brain activity, multi-component abnormalities caused by a bad electrode |

These are auxiliary criteria, not sufficient conditions. In particular muscle activity and neural sources may be mixed in the same component; frequency or spatial location alone is insufficient to prove origin (Jung et al., 2000, Psychophysiology; Frølich & Dowding, 2018, Brain Inform; McMenamin et al., 2010, NeuroImage).

ICLabel provides a compositional classification output for seven component classes: brain, muscle, eye, heart, line noise, channel noise, and other. MARA (Multiple Artifact Rejection Algorithm) is an automatic component-adjudication method whose training relies on manual labeling. SASICA (Semi-Automated Selection of Independent Components of the electroencephalogram for Artifact correction) provides component-evaluation metrics and human–machine-assisted judgment. The label predictions of these methods are all not independent physiological ground truth (Winkler et al., 2011, Behav Brain Funct; Pion-Tonachini et al., 2019, NeuroImage; Chaumon et al., 2015, J Neurosci Methods).

## Implementation pipeline and key parameters

### 1. Data preparation and rank check

- Check for flatlines, clipping, invalid samples, severe electrode movement, and persistent bad channels. Prioritize removing data unsuitable for fitting a stable unmixing model, while retaining valid samples that represent the contamination types to be separated.
- Record the referencing method and valid channels; if average referencing, interpolation, or spatial projection has been applied, clarify the corresponding rank change. Do not force estimation of a number of components equal to the number of original channels when rank is insufficient.
- Ensure all channels participating in the fit share a consistent time base. Whether auxiliary EOG/ECG participates in the ICA fit should be decided according to the reference and mixing conditions; sensors unsuitable for mixing modeling can be used for identification only.

### 2. Filtering, data length, and fitting

Low-frequency drift and very slow non-stationary trends affect ICA decomposition. Winkler et al., on auditory oddball ERP data, found that applying a 1–2 Hz high-pass before fitting gave better SNR, single-trial classification, and near-dipolar component metrics. This is not a basis for asserting that final ERP analysis must use a 1–2 Hz high-pass (Winkler et al., 2015, EMBC).

For tasks requiring preservation of slow waves or low-frequency ERPs, one can fit on a higher-high-pass copy of the same recording and then apply the spatial unmixing to lower-high-pass data compatible with it in channels, reference, effective rank, and mixing relationship. The principle is that a fixed spatial linear transform can be reused across differently time-filtered versions; preservation of low-frequency target information must still be verified. It is forbidden to directly treat matrices from different sessions, different electrode layouts, or different references as interchangeable (EEGLAB, online documentation, RunICA; MNE-Python, 1.8, ICA Tutorial).

EEGLAB's rule of thumb measures data volume as $kC^2$ samples per channel, with $k$ adjusted to dimensionality and data nature. This is not a mathematical guarantee. Reporting should also consider effective data length, autocorrelation between samples, and the states included. Simply raising the sampling rate does not guarantee a proportionally equal increase in independent statistical information (EEGLAB, online documentation, ICA Background).

### 3. Component screening and reconstruction

1. Save the ICA algorithm, initialization, seed, convergence parameters, whitening, and dimensionality-reduction configuration, then perform the decomposition.
2. Inspect the retained components' time series, scalp maps, spectra, abnormal values, and convergence status; if necessary, re-run and compare component stability.
3. Use EOG/ECG, event markers, automatic classification, and expert judgment together to form the exclusion basis. Keep manual review for mixed or low-confidence components.
4. After the exclusion list is finalized, perform reconstruction and compare pre/post waveforms, target event-related features, and reference contamination levels.
5. Save the fitted object or matrices, the actually retained/removed component numbers, model labels and probabilities, exclusion reasons, and software version.

### Key parameter table

| Parameter | Type or unit | Setting and verification |
| --- | --- | --- |
| Fitting channels, reference | names, matrix | compatible with the final application data |
| Effective rank and ICA dimension | integer | determined from singular values and actual preprocessing history |
| Fitting duration, data sampling | s, Hz, points | covers target activity and artifact states; record effective data volume |
| High-pass/low-pass, line-noise handling | Hz, filter and phase | record fitting copy and final analysis data separately |
| Fitting algorithm | method, implementation version | independently verified under different objectives and data dimensions |
| Iterations, tolerance, random state | numeric | check convergence and repeat stability |
| Classifier, component threshold | version, 0–1 | adapted to target population, task, and error cost |
| PCA residual reconstruction | dimension, mode | clarify final dimensionality, avoid unintentional rank reduction |
| Excluded components | number, category, and reason | retain a per-component audit record |

In MNE-Python 1.8, `ICA.fit()` and `ICA.apply()` handle fitting and reconstruction respectively; `n_components` and `n_pca_components` should be distinguished. EEGLAB's `runica`/`pop_runica` provide ICA decomposition and related parameters. Specific API parameters and default behavior must follow the locked software version.

## Performance evaluation and quality control

### Decomposition quality and stability

- Mutual-information reduction: assesses whether statistical dependence decreases, but the estimation method and data volume affect the value.
- Dipolarity: measures the degree of spatial explanation by the residual variance of an equivalent-current dipole fit to the scalp map. Near-dipolar components are not necessarily target neural sources, nor does it guarantee that all neural components are near-dipolar.
- Split-half or repeated fitting: align two solutions by scalp maps, component time series, or other matching metrics, accounting for permutation and sign ambiguity, and check whether key components reproduce (Delorme et al., 2012, PLoS One; Groppe et al., 2009, NeuroImage).

### Classification quality

With independent manual labels or controlled ground truth available, report per-class confusion matrices, precision, recall, and balanced accuracy:

$$
BA=\frac1L\sum_{\ell=1}^L\frac{TP_\ell}{TP_\ell+FN_\ell}.
$$

$L$ is the number of classes and each class denominator is required to be nonzero. The ICLabel paper's Appendix A uses such evaluation metrics. Manual labels can also have inter-expert disagreement; a model's 0.9 class score cannot be read directly as proof that a component's true physiological source has been established (Pion-Tonachini et al., 2019, NeuroImage).

### Neural-signal fidelity and downstream tasks

- Verify contamination reduction by EOG/ECG-aligned average waveforms, auxiliary-sensor association, controlled muscle actions, etc. Do not train and validate with the same criterion.
- Inspect event-related potential (ERP) amplitude and latency, event-related desynchronization (ERD), target-band power, and spatial distribution, to prevent deletion of genuine activity synchronized with the contamination.
- If reference data exist, compute $NRMSE=\|\hat X-X_{\rm ref}\|_F/\|X_{\rm ref}\|_F$; identical sample points, reference, channels, and units are required, with a nonzero denominator. Real EEG often lacks exact contamination-free ground truth.
- Report the number of excluded components, the actual sensor contribution removed, the effective-rank change, and the length of rejected recordings. Because ICA component projections in sensor space are not necessarily mutually orthogonal, the projection variance of each component should not be mechanically interpreted as independently additive contributions.
- For BCI decoding use independent train/validation/test splits. If the test set was used when fitting ICA, setting automatic classification thresholds, or selecting components, it must be declared as the corresponding offline or transductive setting and must not be passed off as strictly independent prediction.

The above are quality-control recommendations based on decomposition and validation principles. Myogenic correction studies show that improved scalp-space appearance does not guarantee accurate source-space estimates (McMenamin et al., 2010, NeuroImage).

## Relationship to brain–computer interfaces

In EEG BCIs, eye movements and muscle activity can contaminate features such as motor intention, ERP, or steady-state visual evoked responses; when contamination correlates with class labels, it can also lead the decoder to exploit non-target signals. ICA can be used for offline cleaning or as a pre-fitted fixed spatial transform, but whether it improves target decoding must be verified within the task.

Hsu et al. proposed online recursive ICA (ORICA), performing real-time high-density EEG source separation through recursive-least-squares whitening and incremental updating. The ICLabel paper also discusses component adjudication in a near-real-time REST toolchain (Hsu et al., 2016, IEEE Trans Neural Syst Rehabil Eng; Pion-Tonachini et al., 2019, NeuroImage). Online decomposition must additionally handle component-order changes, label updates, model-adaptation phases, and latency; ICA results on offline complete recordings cannot be directly regarded as online-system performance.

## Representative studies and reproduction information

### Jung et al. (2000): the classical artifact-removal method

Proposed using ICA to separate multiple contamination types in EEG, addressing the problem that traditional regression lacks corresponding independent reference channels and may subtract neural contributions. A concurrent visual-ERP study further reported that, under its conditions, ERP contributions at each channel and trial could be preserved through component processing even without complete artifact-free single trials (Jung et al., 2000, Clin Neurophysiol). This does not mean that arbitrary severe contamination can be losslessly recovered. Verification scope: PubMed/publisher abstracts of the two papers.

### Delorme et al. (2012): decomposition-algorithm comparison

13 datasets of 71-channel scalp EEG, comparing 22 ICA/BSS algorithms on mutual-information reduction, residual dependence between components, and dipolarity. The results provide a decomposition-level basis for ICA algorithm selection; it is not a complete artifact-removal evaluation with known neural ground truth. Source: PubMed abstract and excerpts of an institutional open-repository full text.

### Winkler et al. (2015): high-pass condition before fitting

21 participants, auditory oddball ERP, using MARA to identify artifact components. The 1–2 Hz high-pass condition gave better SNR, single-trial classification, and near-dipolar metrics in that study; relative to no artifact removal, ICA improved SNR and classification accuracy, whereas the compared ocular regression did not show the same improvement. This result depends on the task and classifier used and is not a filtering default for all EEG analyses. Verification scope: full PubMed abstract.

### McMenamin et al. (2010): limits of myogenic correction

17 participants, with neural and muscle activity varied separately to evaluate correction effectiveness. Different component-exclusion schemes removed roughly one-third to three-quarters of EEG variance; some schemes appeared appropriate in scalp space, but the study found lower validity of intracranial source-space estimates, possibly because neural and muscle sources were not sufficiently separated. This shows that large reduction of contamination variance does not by itself prove recovery of neural sources (full PubMed abstract).

### Frølich & Dowding (2018): movement-related muscle activity

18 participants performed self-paced foot movements; correction was evaluated using the opposite changes of movement-related ERD and increased muscle-power. The study compared Extended Infomax, FastICA, TDSEP, Fourier-ICA, and SSD, finding that all five methods markedly reduced contamination and that the importance of high-pass before fitting exceeded the differences between the compared methods, with Extended Infomax performing best on that dataset. Source: open full text, Sections 1–4 and abstract. Its ERD is a physiological proxy evaluation, not known sample-by-sample neural ground truth.

### MARA and ICLabel: automatic classification

Winkler et al. (2011)'s MARA provided training data and an implementation for automatic artifact adjudication. Pion-Tonachini et al. (2019)'s ICLabel database contains over 200,000 component features from more than 6,000 EEG recordings, of which more than 6,000 components have corresponding labels; an independent expert test set contains 130 components from another 10 recordings, labeled by 6 experts. The classifier expresses adjudication as a seven-class compositional output. Independent component testing must not be interpreted as sample-by-sample neural ground truth or downstream BCI accuracy. Reproduction entry: the original papers and their data and classifier projects; training and testing were not re-run in this round.

### Reproduction entry and record requirements

- [EEGLAB ICA implementation tutorial](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html): decomposition, rank check, component inspection.
- [MNE-Python 1.8 ICA tutorial](https://mne.tools/1.8/auto_tutorials/preprocessing/40_artifact_correction_ica.html): fitting, PCA residuals, selective reconstruction.
- Split-half stability evaluation can follow the decomposition-matching method of Groppe et al. (2009). Reproduction experiments must lock version, channels, data interval, initialization, filtering, rank, classifier, and exclusion threshold, and save a complete reconstruction record.

## Applicability limits and failure conditions

- ICA components are not anatomically validated independent neurons or brain-region activities; the model estimates only distinguishable statistical components from the data.
- When neural and non-neural activities are synchronized or spatially mixed similarly, a component may contain both. Removing a mixed component causes loss of target information.
- Electrode/lead movement, non-stationary spatial projections, transient high-amplitude contamination, and severe saturation are not suited to relying solely on fixed ICA.
- Fitting dimension greater than effective rank, insufficient samples, or excessive dimensionality reduction affect stability and separability. Component removal can also change the spatial covariance structure.
- Automatic classification is affected by training data, population, reference, and component quality. The SASICA study suggests automatic criteria should serve as aids rather than unsupervised guarantees (Chaumon et al., 2015, J Neurosci Methods).
- For myogenic correction, improvement in scalp waveforms or high-frequency power alone cannot prove the source-space signal is contamination-free.
- Decomposition quality and final task outcome should be evaluated separately; no unified best ICA algorithm or removal threshold is proven by these studies.

This round verified classical-study abstracts, several controlled validations, relevant sections of open papers, and formal software documentation; full texts of some classical papers and complete test figures of automatic classifiers have not been verified item by item, and no software-run reproduction was performed.

## 关键文献与资料

| 正文引用 | 作者、年份与论文题名 | 期刊／卷页 | DOI／永久入口 | 证据性质 | 主要支持及限制 |
| --- | --- | --- | --- | --- | --- |
| (Hyvärinen & Oja, 2000, Neural Networks) | Hyvärinen A, Oja E. 2000. Independent component analysis: algorithms and applications | 13(4–5):411–430 | [PMID 10946390](https://pubmed.ncbi.nlm.nih.gov/10946390/)；[Author method entry](https://www.cs.helsinki.fi/u/ahyvarin/papers/fastica.shtml) | methods review | publisher full-text excerpts, author bibliography; ICA identifiability, whitening, FastICA standard model |
| (Lee et al., 1999, Neural Comput) | Lee TW, Girolami M, Sejnowski TJ. 1999. Independent component analysis using an extended infomax algorithm for mixed subgaussian and supergaussian sources | Neural Computation | [PMID 9950738](https://pubmed.ncbi.nlm.nih.gov/9950738/) | original method | abstract; Extended Infomax handling of source distributions |
| (Jung et al., 2000, Psychophysiology) | Jung TP, Makeig S, Humphries C, Lee TW, McKeown MJ, Iragui V, Sejnowski TJ. 2000. Removing electroencephalographic artifacts by blind source separation | 37:163–178 | [10.1111/1469-8986.3720163](https://doi.org/10.1111/1469-8986.3720163) | original study | abstract and publisher record; multi-class EEG artifact removal |
| (Jung et al., 2000, Clin Neurophysiol) | Jung TP et al. 2000. Removal of eye activity artifacts from visual event-related potentials in normal and clinical subjects | Clinical Neurophysiology | [PMID 11018488](https://pubmed.ncbi.nlm.nih.gov/11018488/) | original study | abstract; visual ERP and trial retention, not a universal guarantee |
| (Delorme et al., 2012, PLoS One) | Delorme A, Palmer J, Onton J, Oostenveld R, Makeig S. 2012. Independent EEG sources are dipolar | 7(2):e30135 | [10.1371/journal.pone.0030135](https://doi.org/10.1371/journal.pone.0030135)；[open repository](https://escholarship.org/uc/item/2sq5459r) | original comparison study | abstract and full-text excerpts; 22 algorithms, 13 71-channel recordings, decomposition metrics |
| (Winkler et al., 2015, EMBC) | Winkler I, Debener S, Müller KR, Tangermann M. 2015. On the influence of high-pass filtering on ICA-based artifact reduction in EEG-ERP | IEEE EMBC:4101–4105 | [10.1109/EMBC.2015.7319296](https://doi.org/10.1109/EMBC.2015.7319296) | conference original study | full abstract; 21 participants, oddball, 1–2 Hz fitting high-pass |
| (McMenamin et al., 2010, NeuroImage) | McMenamin BW et al. 2010. Validation of ICA-based myogenic artifact correction for scalp and source-localized EEG | 49(3):2416–2432 | [10.1016/j.neuroimage.2009.10.010](https://doi.org/10.1016/j.neuroimage.2009.10.010) | original validation study | full abstract; 17 participants, scalp/source-space limits of myogenic correction |
| (Frølich & Dowding, 2018, Brain Inform) | Frølich L, Dowding I. 2018. Removal of muscular artifacts in EEG signals: a comparison of linear decomposition methods | 5:13–22 | [10.1007/s40708-017-0074-6](https://doi.org/10.1007/s40708-017-0074-6) | open original study | abstract and relevant excerpts from Sections 1–4; 18 participants, foot movement and decomposition comparison |
| (Winkler et al., 2011, Behav Brain Funct) | Winkler I, Haufe S, Tangermann M. 2011. Automatic classification of artifactual ICA-components for artifact removal in EEG signals | 7:30 | [10.1186/1744-9081-7-30](https://doi.org/10.1186/1744-9081-7-30) | original method | open full-text excerpts; MARA, training and labeling materials |
| (Pion-Tonachini et al., 2019, NeuroImage) | Pion-Tonachini L, Kreutz-Delgado K, Makeig S. 2019. ICLabel: An automated electroencephalographic independent component classifier, dataset, and website | NeuroImage | [10.1016/j.neuroimage.2019.05.026](https://doi.org/10.1016/j.neuroimage.2019.05.026)；[open repository](https://escholarship.org/uc/item/3zq17537) | original method | abstract, available excerpts from Section 3.2 and Appendix A; classification classes, data scale, expert testing |
| (Chaumon et al., 2015, J Neurosci Methods) | Chaumon M et al. 2015. A practical guide to the selection of independent components of the electroencephalogram for artifact correction | Journal of Neuroscience Methods | [PMID 25791012](https://pubmed.ncbi.nlm.nih.gov/25791012/) | method and validation | abstract; SASICA-assisted component selection and supervision limits |
| (Groppe et al., 2009, NeuroImage) | Groppe DM, Makeig S, Kutas M. 2009. Identifying reliable independent components via split-half comparisons | 45(4):1199–1211 | [10.1016/j.neuroimage.2008.12.038](https://doi.org/10.1016/j.neuroimage.2008.12.038) | original validation method | abstract and body index; split-half stability |
| (Hsu et al., 2016, IEEE Trans Neural Syst Rehabil Eng) | Hsu SH et al. 2016. Real-Time Adaptive EEG Source Separation Using Online Recursive [[TBF-BS/EN/03_Methods and Models/Data Analysis/Independent Component Analysis\|Independent Component Analysis]] | 24(3) | [10.1109/TNSRE.2015.2508759](https://doi.org/10.1109/TNSRE.2015.2508759) | original method | abstract and open repository; recursive whitening and incremental decomposition |
| (EEGLAB, online documentation, ICA Background) | EEGLAB. [[TBF-BS/EN/03_Methods and Models/Data Analysis/Independent Component Analysis\|Independent Component Analysis]]: background and theory | online documentation, verified 2026-12-08 | [ICA Background](https://eeglab.org/tutorials/ConceptsGuide/ICA_background.html) | official documentation | sample-size rule of thumb, source mixing and algorithm practice; version not locked |
| (EEGLAB, online documentation, RunICA) | EEGLAB. [[TBF-BS/EN/03_Methods and Models/Data Analysis/Independent Component Analysis\|Independent Component Analysis]] | online documentation, verified 2026-12-08 | [RunICA](https://eeglab.org/tutorials/06_RejectArtifacts/RunICA.html) | official documentation | preprocessing, rank, and fitting; version not locked |
| (MNE-Python, 1.8, ICA Tutorial) | MNE-Python. Repairing artifacts with ICA | 1.8.0 documentation | [ICA Tutorial](https://mne.tools/1.8/auto_tutorials/preprocessing/40_artifact_correction_ica.html) | versioned official documentation | fitting, whitening, selective reconstruction, PCA residuals; not run |
