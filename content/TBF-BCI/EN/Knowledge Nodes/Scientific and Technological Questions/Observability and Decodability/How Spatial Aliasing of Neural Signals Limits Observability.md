---
publish: true
title: How Does Spatial Aliasing of Neural Signals Limit Observability?
description: Focusing on noninvasive EEG and MEG recordings, distinguishes spatial mixing, spatial undersampling, signal cancellation, and source-reconstruction leakage, explains the relationships among forward/inverse problems, identifiability, effective spatial resolution, and functional decoding, and organizes corresponding verification evidence.
created: 2026-12-19T06:26:15.736Z
---

# How Does Spatial Aliasing of Neural Signals Limit Observability?

> **Core question:** When a limited number of extracranial electromagnetic sensors record multiple intracerebral active sources, how do spatial propagation, signal superposition, and finite spatial sampling affect the detection, localization, separation among sources, and functional inference of target neural activity? Under what conditions can increasing sensor count or applying brain-source reconstruction alleviate these limitations?

## Why It Matters

In brain–computer interfaces (BCIs), one scalp EEG channel generally does not correspond to one independent intracerebral active source. The same neural activity can influence multiple sensors simultaneously, while a single sensor can record the superposition of multiple brain sources. Source location, orientation, head-tissue conductivity, and sensor configuration jointly determine this spatial relationship (Michel & Brunet, 2019, Front Neurol).

Spatial mixing does not necessarily cause task classification to fail, but it limits the ability to infer the neural origin of activity from classification results. Even if a decoder reliably distinguishes two tasks, this does not mean it has independently measured all neural sources involved in those tasks. Linear decoding weights may also reflect the need to suppress interference rather than directly indicating where the target activity occurs (Haufe et al., 2014, NeuroImage).

Therefore, three questions need to be evaluated separately:

- Does the recording contain detectable information about the target activity?
- Can the location, spatial extent, and independent time course of the target activity be recovered from the observations?
- Can the recorded information be used to predict task state or achieve control?

The first two questions concern the observability and identifiability of neural sources, while the third concerns functional decoding. The three are related but not necessarily equivalent.

## Scope and Operational Definitions

### Objects of Discussion

This node focuses on electromagnetic recordings from human scalp electroencephalography (EEG) and magnetoencephalography (MEG), examining electromagnetic forward models under the quasistatic approximation, finite sensor sampling, and source estimation.

Intracranial EEG and postoperative imaging serve only as references in some studies. This node does not directly generalize scalp EEG conclusions to electrocorticography (ECoG), single-neuron recordings, functional magnetic resonance imaging (fMRI), or functional near-infrared spectroscopy (fNIRS). These modalities also have their own spatial selectivity and information-mixing problems, but their measurement mechanisms differ and require independent verification.

This node does not expand on complete implementations of various inverse-solution algorithms, hardware selection, all functional-connectivity metrics, or clinical surgical localization workflows.

### Terminological Boundaries of "Spatial Aliasing"

The term "spatial aliasing" in the node title is used as a broad, problem-level expression. To avoid conflating different mechanisms, the main text uses the following technical terms:

| Term | Operational meaning | Main stage at which it occurs |
| --- | --- | --- |
| Spatial mixing | Multiple sources jointly affect one sensor, and one source can affect multiple sensors | Electromagnetic propagation and measurement |
| Field spread and volume conduction | Source activity creates nonlocal measurement contributions in space; volume conduction specifically concerns current and potential propagation in conductive media | From intracerebral sources to extracranial sensors |
| Spatial aliasing (strict sense) | Insufficient spatial sampling causes field distributions of different spatial frequencies to be confounded in discrete sampling | Finite spatial sampling of a continuous field |
| Signal cancellation | Signed contributions of multiple sources to the observations sum so that part or all of the amplitude is canceled | Source superposition and spatial projection |
| Spatial leakage / source leakage | Activity of a true source enters reconstruction results at other locations, or an estimate at a given location is influenced by other sources | Brain-source reconstruction |

Spatial mixing can occur even in the absence of strict spatial sampling aliasing; inverse-solution leakage is not confined to low-density recordings. See spatial sampling, source-cancellation, and inverse-resolution studies for the respective mechanisms (Srinivasan et al., 1996, Brain Topogr; Ahlfors et al., 2010, Hum Brain Mapp; Hauk et al., 2011, NeuroImage).

### Observability and Identifiability

"Observability" in this node means whether target neural activity produces a distinguishable contribution to the observations under specified measurement conditions, and how much information about the target activity can be obtained from the observations. Its meaning is broader than the strict control-theoretic definition of observability for a specified dynamic state-space system.

"Identifiability" focuses on whether different candidate source distributions or parameters can be distinguished on the basis of measurements and explicit assumptions.

| Evaluation target | Question to answer | Metrics or evidence that can be used |
| --- | --- | --- |
| Detection | Does a source's activity produce a sufficiently distinguishable signal? | Signal strength, signal-to-noise ratio, detection rate |
| Localization | Is the estimated activity location close to a known reference? | Localization error, peak shift |
| Source separation | Can multiple simultaneously active sources be estimated separately? | Multi-source simulations, time-series recovery error, crosstalk |
| Source extent estimation | Can the spatial extent of activity be correctly recovered? | Spatial spread, overlap between reconstructed extent and reference |
| Functional decoding | Do the recordings contain information able to predict a specified task variable? | Independent test accuracy, error, online task outcome |

These metrics do not measure the same capability. In particular, a small localization error does not guarantee accurate source-extent estimation or independent recovery of multiple simultaneously active sources (Hauk et al., 2011, NeuroImage).

## Established Understanding and Main Interpretations

### 1. Electromagnetic propagation gives local activity nonlocal observational contributions

In scalp EEG, the conductive properties of brain tissue, cerebrospinal fluid, skull, and scalp shape the spatial distribution of potentials. The relatively low conductivity of the skull makes scalp potentials comparatively smooth. A four-layer spherical head model study described this effect as a spatial low-pass effect and analyzed its relationship with electrode sampling density (Srinivasan et al., 1996, Brain Topogr).

MEG measures extracranial magnetic fields or field gradients generated by intracerebral currents and likewise involves superposition of multiple sources. Its sensitivity to source location, orientation, and depth is not identical to that of EEG. Conclusions about skull spatial filtering for EEG cannot be transferred unchanged to MEG (Ahlfors et al., 2010, Hum Brain Mapp).

Note that the spatial low-pass description concerns spatial variation of the field distribution, not low-pass filtering of the temporal frequency of neural signals. Increasing the temporal sampling rate cannot directly eliminate source mixing caused by spatial propagation.

### 2. The lead-field matrix describes how source activity enters sensors

Under a linear approximation for a given head model, source space, source-orientation parameterization, and sensor configuration, the EEG/MEG forward model can be written as:

$$
\mathbf y(t)=\mathbf L\mathbf j(t)+\boldsymbol\varepsilon(t)
$$

where:

- $\mathbf y(t)\in\mathbb R^{m}$: the observation vector of $m$ measurement channels. For EEG these are potential differences; for MEG they are magnetic fields or field gradients.
- $\mathbf j(t)\in\mathbb R^{n}$: the vector formed by $n$ source parameters. With fixed-orientation equivalent current dipole moments, the parameter unit can be A·m.
- $\mathbf L\in\mathbb R^{m\times n}$: the lead-field matrix, whose each column represents the contribution of the corresponding unit source parameter to all measurement channels. Element dimensions are measurement units divided by the corresponding source-parameter units.
- $\boldsymbol\varepsilon(t)$: measurement noise and unmodeled error, expressed in observation space.

The formula follows the linear electromagnetic source-imaging model (Hauk et al., 2011, NeuroImage; Michel & Brunet, 2019, Front Neurol). For ease of discussion, the following first assumes that the lead field is fixed and known; head movement, head-model error, and electrode-position error further affect actual results.

For two candidate sources with lead-field column vectors $\mathbf l_1$ and $\mathbf l_2$, if the two columns are identical:

$$
\mathbf l_1j_1+\mathbf l_2j_2
=\mathbf l_1(j_1+j_2)
$$

The instantaneous amplitudes of the two independent sources cannot be determined separately from this measurement alone. If the two columns are only approximately identical, they may also be difficult to distinguish in noise. This is a linear-algebra illustration of the forward model, not a measurement result from two specific brain regions.

### 3. Nonuniqueness and noise sensitivity of the inverse problem

For general distributed source models, the number of source parameters to be estimated is usually far larger than the dimension of independent measurements. If there exists a nonzero vector $\mathbf v$ satisfying:

$$
\mathbf L\mathbf v=\mathbf 0
$$

then:

$$
\mathbf L(\mathbf j+\mathbf v)=\mathbf L\mathbf j
$$

Thus, different source distributions can produce identical noise-free observations. Such vectors belong to the null space of the lead field. This is the mathematical expression of the nonuniqueness of the underdetermined electromagnetic inverse problem (Hauk et al., 2011, NeuroImage).

By basic properties of matrix rank:

$$
\operatorname{rank}(\mathbf L)\leq\min(m,n)
$$

$$
\dim\ker(\mathbf L)=n-\operatorname{rank}(\mathbf L)
$$

The rank here is an upper bound on the dimension of distinguishable source-parameter combinations in a fixed linear measurement model, not the number of neurons, the number of intentions, or the system's information-transmission rate. EEG referencing, bad-channel rejection, and other projection operations can further reduce effective measurement dimension.

Even if certain directions do not lie strictly in the null space, they may still be unstable to recover if their observational contributions are far below the noise. Taking source parameters in the same units and measurements after noise whitening as an example, singular value decomposition (SVD) can describe the lead field:

$$
\widetilde{\mathbf L}=\mathbf U\boldsymbol\Sigma\mathbf V^{\mathsf T}
$$

Small nonzero singular values indicate that the corresponding source combinations produce weakly distinguishable information at the defined observation scale. Direct inversion along these directions amplifies noise. This is a mathematical property of linear inverse problems; actual effective dimension depends on noise level, parameter scaling, and the estimation criterion used, and there is no universal singular-value threshold independent of measurement conditions.

Regularization and anatomical, physiological, or statistical priors can constrain the solution, but cannot automatically turn unobserved degrees of freedom into independent measured information (Michel & Brunet, 2019, Front Neurol).

### 4. Spatial undersampling is a separate limitation

To illustrate the principle of spatial sampling, consider an ideal one-dimensional, uniformly sampled, spatially band-limited field with maximum spatial frequency $k_{\max}$ in cycles/m and sampling interval $\Delta x$ in m. The Nyquist sampling condition requires:

$$
\frac{1}{\Delta x}>2k_{\max}
$$

That is, ideally the sampling interval should be less than half the shortest spatial wavelength. The frequency here is the number of cycles per unit spatial distance, not temporal frequency in Hz.

The human scalp is a three-dimensional curved surface, sensor distributions are not necessarily uniform, and field distributions are not strictly one-dimensional band-limited functions. Therefore, the above expression serves only to explain the undersampling mechanism and cannot be directly converted into a uniform inter-electrode spacing or electrode count required for all human EEG.

Increasing electrode density and coverage helps obtain a more complete spatial distribution over the scalp; but adequately describing the scalp field does not equal uniquely recovering its intracerebral generating sources. Spatial sampling studies and clinical source-localization studies verify these two distinct questions respectively (Srinivasan et al., 1996, Brain Topogr; Sohrabpour et al., 2015, Clin Neurophysiol).

### 5. Simultaneously active sources can cancel each other

If different brain sources produce contributions of opposite sign at a channel, the recorded amplitude after superposition may decrease. For multichannel recordings, the degree of cancellation is jointly determined by the lead fields of all channels and the source activities.

Cortical folding changes local source orientation; simultaneous activity on opposing walls of a sulcus or at different positions of a gyrus can form effective contributions in opposite directions. Forward simulations based on anatomical cortical surfaces show that marked cancellation can occur both for locally extended sources and for sources distributed across different regions (Ahlfors et al., 2010, Hum Brain Mapp).

Therefore, a small measured signal does not necessarily mean weak intracerebral activity, and a large measured signal does not necessarily mean a larger active region. Source orientation, spatial extent, activity timing, and recording configuration must be considered.

### 6. Brain-source reconstruction cannot completely eliminate spatial mixing

For a fixed linear inverse operator $\mathbf G\in\mathbb R^{n\times m}$, the reconstruction result is:

$$
\widehat{\mathbf j}(t)=\mathbf G\mathbf y(t)
=\mathbf R\mathbf j(t)+\mathbf G\boldsymbol\varepsilon(t)
$$

$$
\mathbf R=\mathbf G\mathbf L
$$

$\mathbf R\in\mathbb R^{n\times n}$ is the resolution matrix. Assuming true and estimated sources use the same grid and parameter units, its elements are dimensionless. Ideal noise-free, complete recovery corresponds to $\mathbf R=\mathbf I_n$. If $\operatorname{rank}(\mathbf L)<n$, then $\operatorname{rank}(\mathbf R)<n$, and a fixed linear inverse solution cannot achieve this condition for all arbitrary source vectors.

The resolution matrix provides two complementary analyses:

- **Point-spread function (PSF):** column $i$ of $\mathbf R$ describes the distribution produced by the $i$-th unit source at each estimated location.
- **Cross-talk function (CTF):** row $i$ of $\mathbf R$ describes how other true sources jointly influence the $i$-th estimated source.

These respectively evaluate the spread of true activity to other estimated locations and the contributions of other sources to the target estimated location. For a single inverse solution, localization error, spread extent, and crosstalk need to be evaluated separately (Hauk et al., 2011, NeuroImage).

The above matrix analysis applies to fixed linear inverse operators; for data-dependent adaptive spatial filters, nonlinear reconstructions, or time-varying models, resolution must be re-evaluated according to their actual solution conditions, and one cannot directly assume a single fixed matrix valid for all data.

### 7. Spatial mixing affects functional connectivity and task decoding differently

Let $\mathbf C_j$ be the mean-removed true source covariance matrix and $\mathbf C_\varepsilon$ the noise covariance. Under uncorrelated source and noise and fixed linear mixing:

$$
\mathbf C_y=\mathbf L\mathbf C_j\mathbf L^{\mathsf T}
+\mathbf C_\varepsilon
$$

Even if true sources are mutually uncorrelated, different mixed observation channels can still be correlated because they share sources. This is one reason why sensor correlation cannot be directly equated with interaction between brain regions (Nolte et al., 2004, Clin Neurophysiol).

For functional connectivity studies, some metrics reduce the effect of direct instantaneous mixing by ignoring zero-lag correlation. However, genuinely interacting sources can also leak into neighboring reconstructed locations, causing those locations to exhibit spurious nonzero-lag connectivity (Palva et al., 2018, NeuroImage).

For task decoding, accurate prediction from mixed observations does not require first independently recovering all sources. The predictive capability of a model and the spatial physiological interpretation of its features and weights need to be evaluated separately (Haufe et al., 2014, NeuroImage).

## Key Studies and Evidence

### 1. Spatial sampling density and scalp potential smoothing

**Study source:** Srinivasan et al., 1996, Brain Topogr.

The study used a four-layer concentric spherical model composed of brain tissue, cerebrospinal fluid, skull, and scalp to examine the effect of conductive head tissues on the spatial spectrum of scalp potentials, and analyzed the spatial filtering properties of the spline surface Laplacian at different sensor densities.

The authors report that increasing sampling density beyond 128 channels could still yield more detail about the spatial distribution of cortical potentials in simulations.

**Supported scope:** The scalp field has a spatial bandwidth limitation; increasing sampling density and applying spatial differentiation can improve acquisition of certain spatial information.

**Applicability boundary:** 128 channels is neither a minimum configuration for all BCIs nor an estimate of the number of independent intracerebral sources. The result comes from a specific spherical model and simulation conditions.

Verification scope: formal PubMed abstract; tissue conductivities and simulated electrode layouts were not fully verified (Srinivasan et al., 1996, Brain Topogr).

### 2. Multisource cancellation and cortical spatial geometry

**Study source:** Ahlfors et al., 2010, Hum Brain Mapp.

The study used an anatomically constrained cortical-surface forward model to simulate randomly distributed multiple dipole sources and locally extended cortical activity. Simulations showed that marked cancellation can occur in both EEG and MEG even when the number of simultaneously active sources is small; cancellation can also occur when local activity spans cortical surfaces with opposite orientations.

**Supported scope:** Measurable field strength cannot be simply interpreted as the number of active sources or the total neural activity strength.

**Applicability boundary:** This is a forward simulation based on specified activity distributions, not a direct statistic of signal cancellation in actual human tasks; no universally applicable cancellation percentage can be derived from it.

Verification scope: Wiley publisher formal abstract and bibliographic information; cited by the official 2010 volume and issue (Ahlfors et al., 2010, Hum Brain Mapp).

### 3. Increasing electrode count improves localization with diminishing returns

**Study source:** Sohrabpour et al., 2015, Clin Neurophysiol.

- Participants: 5 children with drug-refractory focal epilepsy.
- Method: Interictal spikes from 128-channel scalp EEG were used to compare source localization under 32-, 64-, 96-, and 128-electrode configurations; surgical resection areas and available intracranial recordings served as references, alongside individualized boundary element model (BEM) simulations.
- Results: Localization error overall decreased as electrode count increased, but the magnitude of improvement gradually diminished. In comparisons using the seizure onset zone determined by intracranial recordings as reference, the difference between 96- and 128-electrode configurations did not reach statistical significance. Simulations also showed that localization improvement for both deep and superficial sources tended to plateau.

**Supported scope:** More effective spatial observations can improve source localization, but doubling channel count cannot be assumed to bring a proportional improvement in localization.

**Applicability boundary:** The study addressed pathological spikes using specific source models and clinical references; the resection area and seizure onset zone are not complete measurements of the true instantaneous current distribution. Failure to detect a significant difference between 96 and 128 electrodes is not equivalent to proving general equivalence of the two.

Verification location: PMC full text Abstract, Introduction, and descriptions related to Figures 4–6 in Results; official University of Minnesota research archive (Sohrabpour et al., 2015, Clin Neurophysiol).

### 4. Localization error and source-separation capability cannot be represented by one number

**Study source:** Hauk et al., 2011, NeuroImage.

The study used the 306-channel MEG experimental configuration, individual head geometry, and noise covariance from 17 participants to compare the linear inverse operators of minimum norm estimation (MNE), dynamic statistical parametric mapping (dSPM), and standardized low-resolution brain electromagnetic tomography (sLORETA).

The authors separately evaluated PSF and CTF localization errors, spatial spread, and amplitude. Results showed that noise normalization improved some PSF localization properties but did not change CTF shape; unnormalized MNE generally had smaller spatial spread.

**Supported scope:** Improvement in peak localization for a single source cannot serve as evidence of overall improvement in multisource separation capability.

**Applicability boundary:** This is a resolution analysis of inverse operators built from an actual recording configuration, not a point-by-point direct verification of all real brain sources. Its conclusions do not constitute an overall ranking of the three algorithms for arbitrary BCI tasks.

Verification location: PMC full text Abstract, Research Highlights, resolution-matrix and normalization derivations in Theory, and descriptions related to Figures 2–3 in Results (Hauk et al., 2011, NeuroImage).

### 5. Functional connectivity methods suppressing direct mixing still have inferential boundaries

#### Imaginary part of coherency

**Study source:** Nolte et al., 2004, Clin Neurophysiol.

Starting from conditions of linear instantaneous mixing, the authors showed that uncorrelated sources after such mixing do not systematically produce a nonzero imaginary part of the complex coherency coefficient. Therefore, using this imaginary part reduces the influence of direct volume conduction on the interpretation of coherency.

**Applicability boundary:** The method discards information contained in zero-lag correlation; a nonzero imaginary part is not sufficient evidence for determining direct anatomical connectivity, the location of interacting sources, or causal direction.

Verification scope: PubMed, searchable formal abstract at the publisher, and DOI; page revisit was restricted, and no quantitative results from the original human movement experiment are cited (Nolte et al., 2004, Clin Neurophysiol).

#### Secondary leakage and spurious connectivity

**Study source:** Palva et al., 2018, NeuroImage.

Through simulation analysis of the effect of instantaneous spatial mixing on source-space functional connectivity estimates, the study found that metrics insensitive to zero-lag correlation, such as the imaginary part of coherency and orthogonalized amplitude correlation, can still show spurious connectivity near genuinely interacting sources.

**Supported scope:** Removing the effect of direct instantaneous mixing does not guarantee recovery of the full connectivity topology of the true network.

**Applicability boundary:** The study does not negate the role of the above metrics in reducing direct mixing effects; rather, it demonstrates their limitation with respect to secondary leakage. This node does not cite unverified simulated false-positive proportions.

Verification scope: formal PubMed abstract (Palva et al., 2018, NeuroImage).

### 6. Decoder weights are not equal to the distribution of active sources

**Study source:** Haufe et al., 2014, NeuroImage.

The authors distinguish linear forward statistical models that describe how measurements change with the target process from linear backward models (such as classifiers) that extract target information from measurements. The study shows that a backward model can have nonzero weights on channels statistically independent of the target activity, and provides a corresponding linear-model transformation method.

**Supported scope:** High predictive weight does not necessarily mean the channel is a direct source of target brain activity.

**Applicability boundary:** Statistical activation patterns and electromagnetic lead fields are different concepts; transformed statistical patterns remain conditioned on the given measurements and cannot automatically become a unique intracerebral current distribution or causal localization map.

Verification scope: formal PubMed abstract and publisher bibliographic information (Haufe et al., 2014, NeuroImage).

## Current Defensible Answer

**Spatial mixing makes extracranial observations reflect a combination of multiple neural sources rather than independent measurements of each brain source. Finite spatial sampling, cancellation of source contributions, and inverse-solution leakage further limit the detection, localization, and separation of neural activity. Increasing sensors and improving source estimation can alleviate some limitations, but cannot guarantee recovery of arbitrary true source distributions without additional constraints or independent information.**

Existing evidence supports the following independent points:

| Source of limitation | Effect on observability | Technical or evaluation directions available |
| --- | --- | --- |
| Volume conduction and field spread | Contributions of multiple sources overlap; observations lack direct spatial specificity | Build forward models from head anatomy and sensor configuration (Michel & Brunet, 2019, Front Neurol) |
| Finite spatial sampling | Cannot fully describe some spatial variations over the scalp | Increase effective sensor density and coverage; evaluate spatial sampling error (Srinivasan et al., 1996, Brain Topogr; Sohrabpour et al., 2015, Clin Neurophysiol) |
| Source contribution cancellation | Some true activity combinations form weak or indistinguishable fields | Preserve source location, orientation, and simultaneous-activity conditions in simulations (Ahlfors et al., 2010, Hum Brain Mapp) |
| Underdetermined inverse problem and spatial leakage | Different candidate source distributions are hard to distinguish; reconstructed locations influence one another | Specify inverse priors; evaluate PSF, CTF, and localization error separately (Hauk et al., 2011, NeuroImage) |
| Functional connectivity confounding | Shared sources and secondary leakage can produce spurious connectivity | Compare connectivity metrics; test leakage and multisource interaction simulations (Nolte et al., 2004, Clin Neurophysiol; Palva et al., 2018, NeuroImage) |
| Ambiguity in decoding interpretation | Models can exploit mixed information, but their weights need not reflect target source locations | Independently evaluate predictive performance and physiological spatial interpretation (Haufe et al., 2014, NeuroImage) |

### Recommended Verification Conditions

For a specific BCI system, verification conditions should be selected according to the research objective rather than summarizing all capabilities with a single uniform "spatial resolution" number. The following is a synthesis of the methods in the studies above, not a standard protocol validated as a whole.

| Verification target | Recommended content to report |
| --- | --- |
| Acquisition configuration | Effective sensor count, spatial layout, coverage, referencing scheme, relative sensor–head positions |
| Forward model | Individual or template anatomy, tissue conductivity parameters, source space, source orientation, model version |
| Spatial sensitivity | Sensor responses and noise conditions for different target sources |
| Brain-source estimation | Inverse method, regularization and priors, localization error, PSF, CTF |
| Multisource separation | Simulations varying source spacing, orientation, depth, relative amplitude, correlation, and signal-to-noise ratio; comparison with independent references where needed |
| Task decoding | Task prediction performance on independent tests; if a brain-region attribution is claimed, separately verify its spatial interpretation |
| Application validation (as needed) | If the goal is online control, separately evaluate real-time task performance and do not substitute source-reconstruction maps for control evidence |

This node did not identify a uniform minimum resolvable source spacing or effective number of independent sources applicable to all EEG/MEG systems, and therefore provides no fixed threshold detached from task and measurement conditions.

## Evidence Quality and Inference Boundaries

### 1. Sensor spacing, reconstruction grid spacing, and effective spatial resolution are not the same metric

Electrode spacing describes measurement layout, and source grid spacing describes the parameterization of the estimation model. Effective spatial resolution requires specifying whether the evaluation concerns detection, localization, extent estimation, or separation of simultaneously active sources.

Refining the source grid increases candidate estimation locations but does not increase the number of independent sensor observations. For the same fixed linear model, a source-reconstruction map with more vertices does not imply an equal number of independent source time series. Judgments should be based on actual resolution and crosstalk analysis (Hauk et al., 2011, NeuroImage).

### 2. In-model resolution is not equal to recovery accuracy for real brain activity

PSF and CTF directly analyze properties of a specified forward and inverse model, but results depend on the head model, source orientation, noise covariance, and solution method.

If the same forward model is used to generate simulated data and to compute the inverse solution, the result may not represent recording conditions with real anatomical or sensor-position errors. It should be stated which conditions were controlled in the simulation and which real model deviations were not tested.

The methodological review by Michel & Brunet (2019, Front Neurol) notes that source estimation depends on head modeling and prior assumptions. This node therefore records simulated resolution and real experimental reference evidence separately.

### 3. A unique estimate produced by regularization is not equal to uniqueness of the physiological truth

A solver can select, among multiple candidate source distributions consistent with the observations, the one satisfying its optimization criterion. However, uniqueness of the solution arises from the combination of observations and constraints; it cannot be used to conclude that the true brain sources have been uniquely determined by the sensor data.

Likewise, a low sensor-fit residual only means that the estimate can explain the observations under the model used, and is insufficient on its own to prove that source location, activity extent, or inter-source connectivity is correct.

### 4. Increasing channel count has conditional benefits

Sohrabpour et al. (2015, Clin Neurophysiol) support the view that high-density recording can improve specific source-localization tasks, while also finding diminishing returns. Their result does not mean fewer channels are better, nor does it support equal benefits from arbitrarily adding channels.

Whether new channels bring valuable information depends jointly on new locations, noise, and dependence on existing measurements. System observability cannot be evaluated solely from the nominal channel count of a device.

### 5. Inferential limits of undetected signals, found correlations, and successful classification

| Observation | Conclusion that cannot be drawn directly |
| --- | --- |
| No obvious extracranial signal over the target region | No neural activity in the target region |
| Two sensor time series are correlated | The corresponding two brain regions have direct functional connectivity |
| A source map shows two distinct spatial peaks | Two simultaneously active true sources have been independently recovered |
| Single-source peak localization error is small | The method's inter-source crosstalk and extent-estimation errors are also small |
| Decoding accuracy is high | The model has independently identified all target brain sources |
| A channel or estimated brain region has a large decoding weight | That location is the unique source or causally necessary site of the target function |

These limitations come respectively from source cancellation, resolution matrix, connectivity confounding, and decoding-interpretation studies (Ahlfors et al., 2010, Hum Brain Mapp; Hauk et al., 2011, NeuroImage; Palva et al., 2018, NeuroImage; Haufe et al., 2014, NeuroImage).

### 6. Evidence objects and extrapolation scope

The evidence used in this node includes mathematical properties, forward simulations, inverse-resolution analyses, clinical reference studies, and methodological studies. Mathematical results hold under their corresponding assumptions; quantitative simulation performance depends on model settings; clinical epilepsy localization results cannot directly replace validation of multisource decoding in healthy BCI tasks.

This round did not perform a systematic review, raw-data reanalysis, or independent replication, nor did it establish a unified resolution benchmark across devices. Only formal abstracts were obtained for some original studies, and their statements are correspondingly restricted.

## Unresolved Questions

The selected evidence in this node cannot yet provide a unified quantitative answer to the following questions:

- For a specified task, individual, and recording configuration, how many independent source activities can be stably separated at a given noise level? This number must be defined jointly with the source model and evaluation criterion.
- When multiple sources have similar spatial projections, correlated time courses, and different strengths, what is the actual minimum resolvable spacing? This needs verification for specific source configurations.
- When different spatial priors improve reconstruction performance, how much of the improvement comes from genuinely new observational constraints and how much depends on the prior restricting candidate solutions?
- To what extent do specific spatial mixing conditions limit task generalization and online control performance in practical BCIs? Independent experimental results are needed combining task, training, and control conditions.

The above are the evidence-based answer boundaries of this node, not assertions that no relevant research exists in the field as a whole. This round did not specifically verify the latest performance of high-density wearable MEG, joint EEG–MEG inverse solutions, deep-learning source imaging, or invasive recordings, and does not thereby deny the improvements these techniques may achieve.

## References

Verification date: 2026-12-07. The following records state the actual sources obtained and used in the main text. Works for which only an abstract was obtained are not considered fully verified against the full text.

| In-text citation | Author/institution, year, and title | Journal/publication information | DOI/stable link | Source nature | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Srinivasan et al., 1996, Brain Topogr) | Srinivasan R, Nunez PL, Tucker DM, Silberstein RB, Cadusch PJ. (1996). Spatial sampling and filtering of EEG with spline laplacians to estimate cortical potentials. | Brain Topography, 8(4), 355–366. | [DOI](https://doi.org/10.1007/BF01186911)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/8813415/) | Spatial sampling theory and simulation study | Verified formal abstract: four-layer spherical model, spatial filtering, simulated information gain beyond 128 channels; not a universal electrode-count standard. |
| (Ahlfors et al., 2010, Hum Brain Mapp) | Ahlfors SP, Han J, Lin FH, Witzel T, Belliveau JW, Hämäläinen MS, Halgren E. (2010). Cancellation of EEG and MEG signals generated by extended and distributed sources. | Human Brain Mapping, 31(1), 140–149. | [DOI／publisher abstract](https://doi.org/10.1002/hbm.20851)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/19639553/) | Anatomically constrained forward simulation study | Verified publisher formal abstract: cancellation from extended and distributed sources; complete quantitative simulation results not verified. |
| (Hauk et al., 2011, NeuroImage) | Hauk O, Wakeman DG, Henson R. (2011). Comparison of noise-normalized minimum norm estimates for MEG analysis using multiple resolution metrics. | NeuroImage, 54(3), 1966–1974. | [DOI](https://doi.org/10.1016/j.neuroimage.2010.09.053)；[PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3018574/) | Linear inverse theory and resolution comparison | Verified body Equations 1–9, Abstract, Research Highlights, and text related to Results Figures 2–3: nonuniqueness, PSF/CTF, normalization and spread; model resolution is not actual task decoding performance. |
| (Sohrabpour et al., 2015, Clin Neurophysiol) | Sohrabpour A, Lu Y, Kankirawatana P, Blount J, Kim H, He B. (2015). Effect of EEG electrode number on epileptic source localization in pediatric patients. | Clinical Neurophysiology, 126(3), 472–480. | [DOI](https://doi.org/10.1016/j.clinph.2014.05.038)；[PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4289666/) | Human clinical reference and simulation study | Verified Abstract, Introduction, text related to Results Figures 4–6, and author-institution archive: 5 participants, 32–128 electrodes, diminishing localization gains; not a healthy-subject multisource separation experiment. |
| (Nolte et al., 2004, Clin Neurophysiol) | Nolte G, Bai O, Wheaton L, Mari Z, Vorbach S, Hallett M. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency. | Clinical Neurophysiology, 115(10), 2292–2307. | [DOI](https://doi.org/10.1016/j.clinph.2004.04.029)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/15351371/) | Methodological theory and experimental study | Verified searchable formal abstract text: imaginary part of coherency and direct instantaneous mixing; page revisit restricted, unverified experimental details not used. |
| (Palva et al., 2018, NeuroImage) | Palva JM, Wang SH, Palva S, Zhigalov A, Monto S, Brookes MJ, Schoffelen JM, Jerbi K. (2018). Ghost interactions in MEG/EEG source space: A note of caution on inter-areal coupling measures. | NeuroImage, 173, 632–643. | [DOI](https://doi.org/10.1016/j.neuroimage.2018.02.032)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/29477441/) | Functional connectivity methodology and simulation study | Verified formal abstract: zero-lag-insensitive metrics can still show spurious connectivity from secondary leakage; complete simulation parameters and proportions not verified. |
| (Haufe et al., 2014, NeuroImage) | Haufe S, Meinecke F, Görgen K, Dähne S, Haynes JD, Blankertz B, Bießmann F. (2014). On the interpretation of weight vectors of linear models in multivariate neuroimaging. | NeuroImage, 87, 96–110. | [DOI](https://doi.org/10.1016/j.neuroimage.2013.10.067)；[PubMed](https://pubmed.ncbi.nlm.nih.gov/24239590/) | Statistical model interpretation methodology study | Verified formal abstract: distinction between forward statistical patterns and backward decoding weights; provides no source-localization accuracy or online control evidence. |
| (Michel & Brunet, 2019, Front Neurol) | Michel CM, Brunet D. (2019). EEG Source Imaging: A Practical Review of the Analysis Steps. | Frontiers in Neurology, 10, 325. | [DOI](https://doi.org/10.3389/fneur.2019.00325)；[PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6458265/) | EEG source-imaging methodological review | Verified Introduction, Head Model, Calculating the Lead Field, and body text on inverse solutions and clinical evaluation: propagation, head model, nonuniqueness, priors and regularization; no universal resolution threshold. |
