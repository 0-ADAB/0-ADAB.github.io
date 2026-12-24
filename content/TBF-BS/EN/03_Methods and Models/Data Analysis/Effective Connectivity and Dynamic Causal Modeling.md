---
publish: true
type: method
title: "Effective Connectivity and Dynamic Causal Modeling"
axis: Methods and Models
category: "Data Analysis"
core: false
description: "Effective connectivity analysis characterizes directed influences between neural systems using generative models or other causal hypotheses; dynamic causal modeling (DCM) combines latent neural dynamics, modality-specific measurement models, and Bayesian inference to estimate connectivity and its modulation under explicit candidate models."
aliases:
  - Effective Connectivity
  - Dynamic Causal Modeling
  - DCM
  - Effective Connectivity
  - Dynamic Causal Modelling
  - Dynamic Causal Modeling
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Effective Connectivity and Dynamic Causal Modeling

> **One-sentence introduction:** **Effective connectivity** describes the directed influence of one neural system on the activity of another; **dynamic causal modeling** (DCM) uses a generative model of "how neural states influence one another and how neural activity becomes an observed signal", together with Bayesian model comparison and parameter estimation, to test the direction of action in candidate neural circuits and the possible mechanisms by which it is modulated by task or state—conclusions are always **conditional on the model, measurement, priors, and candidate hypotheses**. (Friston et al., 2003, NeuroImage; Friston, 2011, Brain Connect; Stephan et al., 2010, NeuroImage)

## Quick Understanding

**Functional connectivity** can reveal that the time series of two brain regions often vary together, but cannot directly answer who influences whom. DCM asks a more specific question: if region A acts on B, or a task stimulus changes the A→B connection, can the proposed neural dynamics produce the signals we see in fMRI, EEG, or MEG? And when compared with another candidate network, which explanation has more support in terms of fit and model complexity? (Friston et al., 2003, NeuroImage; Penny et al., 2004, NeuroImage)

It can be thought of as studying a city water supply system: simultaneous pressure fluctuations at two locations are only a statistical correlation. If a dynamic model of pump stations, valves, pipes, and sensors is proposed, and data from different valve-opening conditions are used to compare different connection schemes, more specific directed actions can be estimated. But if an important pump station is missed, or the sensor measurement model is wrongly assumed, even the best of the candidate models may not be the true system. (Penny et al., 2004, NeuroImage; Daunizeau et al., 2011, NeuroImage)

**The four most important distinctions:**

1. **Effective connectivity is the target of inference; DCM is one modeling framework.** Effective connectivity is not a synonym exclusive to DCM; structural equation models, some causal discovery algorithms, and other state-space models can also study directionality, although their assumptions and strength of evidence differ. (Friston, 2011, Brain Connect; Smith et al., 2011, NeuroImage)
2. **"Causality" in a model ≠ causality directly confirmed by randomized intervention.** DCM estimates directed neural influences defined by the model and supported by the data. If the data are only observational recordings, hidden common inputs and incorrect neural or hemodynamic models can still affect identification; external stimulation or independent electrophysiology can add verification strength. (David et al., 2008, PLoS Biol; Daunizeau et al., 2011, NeuroImage)
3. **Task modulation ≠ baseline coupling.** Classic fMRI DCM separately estimates baseline connectivity, modulation of connectivity by the experimental context, and the driving locations of external stimuli; "a connection is positive/negative" also cannot be directly translated into specific glutamate or [[TBF-BS/EN/02_Research Objects and Scales/Molecules and Neurotransmitters/GABA|GABA]] synaptic activity. (Friston et al., 2003, NeuroImage; Zeidman et al., 2019a, NeuroImage)
4. **DCM is not only task-based fMRI.** Resting-state spectral DCM, stochastic DCM, EEG/MEG neural mass models, regression DCM, and group-level PEB differ in their observation targets, noise assumptions, parameter meanings, and applicable network sizes, and their results cannot be interpreted interchangeably. (Daunizeau et al., 2012, NeuroImage; Friston et al., 2014, NeuroImage; Frässle et al., 2017, NeuroImage; Moran et al., 2013, Front Comput Neurosci)

## Principles and Workflow

### 1. Specify the Directed Question and Construct a Reasonable Candidate Network

Start from a testable neuroscience hypothesis and specify the regions / neuronal populations, the allowed connection directions, self-connections, the entry points of external inputs, and which task conditions may modulate connections. Candidate models need to include **scientifically credible competing explanations**, not edges added arbitrarily after the fact based on fit results. Structural imaging or electrophysiological priors can assist model construction, but structural connectivity does not automatically prove that effective connectivity exists under specific conditions. (Penny et al., 2004, NeuroImage; Stephan et al., 2009b, NeuroImage; Stephan et al., 2010, NeuroImage)

Classic task-based fMRI DCM usually targets neural networks of controlled size; for large-scale networks, computationally simplified approaches such as regression DCM can be considered, but their linearization and frequency-domain assumptions cannot be carried over wholesale to all parameter interpretations of classic bilinear DCM. (Frässle et al., 2017, NeuroImage)

### 2. Neural Dynamics: The Three Classes of Parameters A, B, and C

Classic bilinear DCM can be written in the following schematic form:

\[
\frac{d\mathbf z(t)}{dt}
\=\left(\mathbf A+\sum\_{k=1}^{K}u\_k(t)\mathbf B^{(k)}\right)\mathbf z(t)
+\mathbf C\mathbf u(t).
]

Here, (\mathbf z(t)) is the neural state that cannot be observed directly, and (\mathbf u(t)) is the pre-encoded experimental input; (\mathbf A) represents the baseline intrinsic / inter-regional action given the model, (\mathbf B^{(k)}) represents how the (k)-th context changes this action, and (\mathbf C) represents the way driving inputs enter the network. A complete DCM also has related parameters such as self-connections and regional time constants together with their priors; the formula is a summary of the classic bilinear fMRI version and **is not the unified equation of all DCM variants**. (Friston et al., 2003, NeuroImage; Stephan et al., 2008, NeuroImage; Zeidman et al., 2019a, NeuroImage)

- The magnitude and direction of (\mathbf A\_{ij}) presuppose node and model conventions; not every (\mathbf A\_{ij}) equals a real anatomical synaptic strength.
- (\mathbf B^{(k)}\_{ij}) estimates a modulation effect and should be interpreted together with the specified baseline connection and condition encoding; "positive modulation" does not necessarily mean that the connection is excitatory under all conditions.
- Some DCM variants write self-connections as negative decay that ensures system stability, or as self-inhibition parameterized through a specific transformation; this cannot be directly equated with the sign of inter-regional connections.
- Nonlinear DCM can represent the gating of the connection between two other regions by the activity of one region, but it has more parameters and correspondingly higher requirements for identifiability and convergence. (Stephan et al., 2008, NeuroImage; Zeidman et al., 2019a, NeuroImage)

### 3. Measurement Model: From Latent Variables to Real Recordings

In fMRI, besides neural dynamics, DCM also needs a forward model of hemodynamics / neurovascular coupling to map latent neural states to the BOLD signal. **BOLD is not a direct recording of the direction of synaptic transmission**; if hemodynamic response delays differ across brain regions, predicting neural driving relationships from BOLD peak order or timing alone may be wrong. In animal models with EEG / intracranial recording controls, explicitly modeling hemodynamics helps recover driving locations that are more consistent with electrophysiology. (Friston et al., 2003, NeuroImage; David et al., 2008, PLoS Biol)

In EEG/MEG, the measurement model requires the population dynamics of neural sources and a spatial forward model of head conduction; its inversion is limited by source localization uncertainty, volume conduction, and neural mass model assumptions. Neural mass or cortical microcircuit DCM may estimate layer-specific or synaptic population parameters, but these remain results after model mapping, not direct observation of each synapse. (David et al., 2006, NeuroImage; Moran et al., 2013, Front Comput Neurosci; Friston et al., 2019, NeuroImage)

### 4. Choose the DCM Variant That Matches the Data Question

| Method / variant | Main inputs and goals | Core idea | Main boundaries |
| --- | --- | --- | --- |
| Classic task-based bilinear DCM | fMRI BOLD with clearly specified task conditions and regions | External inputs, baseline connectivity, and task modulation jointly generate observations | Candidate network, stimulus encoding, and BOLD forward model must be reasonable |
| Nonlinear DCM | Task fMRI | Adds gating terms by which neural states affect connections | More complex, higher identifiability requirements |
| Stochastic DCM | Continuous fMRI time series including spontaneous fluctuations | Explicitly adds random perturbations to latent neural states and estimates dynamics | Latent noise and parameter identification depend on model and data |
| Resting-state spectral DCM | Cross-spectra / second-order statistics of resting fMRI | Predicts observed spectra from latent neural fluctuations and hemodynamics | Usually assumes approximate stationarity; does not reconstruct instantaneous information flow at each moment |
| DCM for ERP / induced / CSD | EEG, MEG, ECoG, LFP | Uses neural masses, neural fields, or biophysical networks to generate electromagnetic responses and spectra | Source model, population assumptions, and sensor forward model determine interpretation |
| Regression DCM (rDCM) | Larger-scale or whole-brain fMRI | Improves computability with Bayesian regression within a linearized and frequency-domain framework | Not equivalent to full nonlinear / biophysical DCM |
| PEB + BMR | Multi-subject DCM posteriors and covariances | Estimates group effects and prunes parameter models in a hierarchical Bayesian model | A group inference procedure, not an independent measurement or a "new connectivity type" |

This classification comes from the original method papers and tutorials. (David et al., 2006, NeuroImage; Chen et al., 2008, NeuroImage; Stephan et al., 2008, NeuroImage; Li et al., 2011, NeuroImage; Daunizeau et al., 2012, NeuroImage; Friston et al., 2014, NeuroImage; Frässle et al., 2017, NeuroImage; Zeidman et al., 2019b, NeuroImage)

**A special understanding of spectral DCM:** It does not first compute correlation coefficients through ordinary FC and then add arrows to each correlated edge. It uses a neural generative model to predict the correlation spectra of latent states, obtains BOLD cross-spectra through the measurement model, and then inversely estimates directed parameters that can explain these statistics; thus, under some assumptions, it can infer directed latent actions from undirected observed covariance, but **directionality remains a conclusion supported by the generative model**. (Friston et al., 2014, NeuroImage; Razi et al., 2015, NeuroImage)

### 5. Bayesian Inversion, Model Evidence, and Group Comparison

Given a model (m), data (y), and connectivity parameters (\theta), DCM estimates the posterior (p(\theta\mid y,m)) from priors and the likelihood. Competing models are compared using the marginal likelihood (model evidence):

\[
p(y\mid m)=\int p(y\mid\theta,m)p(\theta\mid m),d\theta .
]

This integral embodies the trade-off between goodness of fit and model complexity; practical algorithms can approximate the log model evidence with variational free energy. The Bayes factor is the **relative evidence of candidate models**; even if a model has the highest posterior, it only means that it is relatively better supported under the specified candidate set and priors, not that its parameters, nodes, or biological mechanisms have been exclusively proven. (Penny et al., 2004, NeuroImage; Stephan et al., 2010, NeuroImage)

For multi-subject studies, fixed-effects or random-effects group model comparison can be used to discuss inter-subject model heterogeneity; parametric empirical Bayes (PEB) and Bayesian model reduction (BMR) can also be used in parameter space to propagate the uncertainty of individual parameters to the group level and test group, behavioral, or condition differences. **Group model comparison, PEB parameter inference, and prediction in independent subjects are not the same kind of test.** (Stephan et al., 2009a, NeuroImage; Friston et al., 2016, NeuroImage; Zeidman et al., 2019b, NeuroImage)

### 6. Interpretation, Sensitivity Checks, and Independent Validation

Reporting is recommended in the order: **scientific hypothesis → ROI / neural sources and experimental conditions → candidate models and priors → preprocessing and model fitting → inversion diagnostics → model / model-family comparison → parameter posteriors and uncertainty → hierarchical group effects → sensitivity analysis of candidate models and priors → validation across sessions, independent samples, or interventions**. Retain the model space definition, code / toolbox versions, and data splits needed for recomputation, rather than publishing only a "winning network diagram" with arrows. (Stephan et al., 2010, NeuroImage; Frässle et al., 2015, NeuroImage; Zeidman et al., 2019a, NeuroImage; Zeidman et al., 2019b, NeuroImage)

## What Can and Cannot Be Answered

**Can answer when the model is identifiable, data quality is sufficient, and alternative explanations have been tested:**

- Under specified neural regions and input conditions, which type of directed network better explains the actual observations; whether certain baseline connections show a meaningful posterior difference from zero / prior. (Friston et al., 2003, NeuroImage; Penny et al., 2004, NeuroImage)
- Whether experimental contexts or stimulus manipulations are related to model parameter changes in certain network connections, including certain inter-regional modulations and local population gains. (Stephan et al., 2008, NeuroImage; Friston et al., 2019, NeuroImage)
- Under theoretically bounded premises, which directed latent network better matches resting-state observed spectra, and whether parameters show reproducible differences between groups / sessions. (Friston et al., 2014, NeuroImage; Razi et al., 2015, NeuroImage; Ma et al., 2024, NeuroImage)
- Whether EEG/MEG neural network or layer-specific frequency-domain features conform to a certain neural mass and forward / feedback network hypothesis. (Bastos et al., 2015, NeuroImage; Jafarian et al., 2024, Hum Brain Mapp)

**Cannot be answered directly by DCM alone:**

1. **"Does this anatomical fiber really exist?"** A DCM edge is a modeled action between latent neural populations, not equal to a bundle of axons confirmed by tracing, and certainly cannot directly imply a specific neurotransmitter. (Stephan et al., 2009b, NeuroImage)
2. **"Is A the only true cause of B?"** Hidden regions, common inputs, untested alternative topologies, and incorrect neural / measurement models can all produce misjudged directions; model selection does not automatically enumerate all possible causal structures. (Smith et al., 2011, NeuroImage; Daunizeau et al., 2011, NeuroImage)
3. **"Are positive and negative connections excitatory / inhibitory synapses?"** Region-level parameters are abstractions of net population dynamics, and values and signs depend on parameterization; only with sufficient microcircuit constraints and independent experimental support can more specific interpretations about receptors or inhibitory populations be proposed. (Moran et al., 2013, Front Comput Neurosci; Friston et al., 2019, NeuroImage)
4. **"Do parameter differences between subject groups necessarily have clinical diagnostic meaning?"** Within-sample group effects and independent prediction in new patients / external clinical validity are different goals; high model evidence is also not high clinical validity. (Frässle & Stephan, 2022, Netw Neurosci; Nara et al., 2025, J Neurosci)
5. **"Is the region reached first by the BOLD curve necessarily upstream in the neural causal chain?"** Hemodynamic lag and regional differences can create apparent directions, which must be modeled at the latent neural level and subjected to independent validation. (David et al., 2008, PLoS Biol)
6. **"Can a Bayesian posterior probability be taken directly as the probability of a true causal relationship independently validated?"** The posterior depends on priors, likelihood, model family, and data; using the same data both to define the model and to claim independent confirmation overstates the evidence. (Penny et al., 2004, NeuroImage; Stephan et al., 2010, NeuroImage)

## Spatial and Temporal Scales and Applicable Subjects

| Modality / data | Main model nodes | Temporal properties | Interpretation and extrapolation limits |
| --- | --- | --- | --- |
| Task fMRI | Latent neural states of ROIs or predefined regions | Observations are generated by a slow BOLD proxy; neural dynamics cannot be read out directly in milliseconds | Depends on task inputs, neurovascular coupling, and candidate topology |
| Resting fMRI / spectral DCM | Predefined regions and their latent neural fluctuations | Uses the statistical structure of time series or cross-spectra | Stationarity / noise spectrum assumptions; long time series and stable measurement are important |
| EEG, MEG, ECoG, LFP | Neural sources, neural populations, and even neural microcircuits | Millisecond-level electrophysiological information, but reliable spectral estimation still requires time / trial counts | Volume conduction, source localization, multi-population dynamics parameters, and prior constraints |
| Neural population / laminar invasive recordings | Neural mass populations within and across layers | Microcircuit dynamics can be measured relatively directly | Species, anesthesia / task state, and electrode coverage limit extrapolation |
| Multi-subject longitudinal / clinical samples | Individual DCM posteriors then group models | Depends on session, disease state, and test-retest interval | Group confounding, sampling scheme, model parameter reliability, and external replication |

These are divisions at the measurement and model level, not a strict dichotomy of "fMRI can only do slow causality / electrophysiology must be true causality". The inverse source problem of EEG/MEG does not disappear because sampling is fast; although fMRI measures slowly, if the input design and model are adequate, it can still make conditional inferences about latent directed actions. (David et al., 2006, NeuroImage; David et al., 2008, PLoS Biol; Moran et al., 2013, Front Comput Neurosci)

**Subjects and research scenarios:** Human task, resting, clinical observation, and stimulation studies as well as animal electrophysiology can all use appropriate DCM variants; validation in animal epilepsy circuits cannot be directly extrapolated to universal causal confirmation of every cortical network in humans. (David et al., 2008, PLoS Biol; Czime Litwińczuk et al., 2025, NeuroImage Rep; Gjini et al., 2026, Epilepsy Behav)

## Quality Control and Typical Artifacts

| Risk/misconception | Why it changes conclusions | Suggested checks |
| --- | --- | --- |
| Incomplete ROIs and candidate models | Missing common drivers or direct connections leads to wrong direction assignment | Predefine ROIs, reasonably expand competing models and structural priors, compare sensitivity |
| Model space too narrow | "Optimal" is only relatively optimal among the chosen candidates | Publish candidate models / families, test key alternative paths, and report model uncertainty |
| Hemodynamic differences | Neural order and BOLD order are inconsistent | Check signal quality, regional HRF / vascular confounds, model parameters, and alternative forward models |
| Volume conduction and source leakage in EEG/MEG | Sensor correlations and source parameters may be caused by mixing | Report source localization, sensor forward models, and source-space robustness analyses |
| Priors and parameters not identifiable | Different parameter combinations fit the same data; posteriors are dominated by priors | Check posterior variance / correlation, prior sensitivity, parameter recovery, and model diagnostics |
| Optimization local optima and software versions | Results for the same data can change with the inversion algorithm or default priors | Multiple initializations / re-inversion, software versions, checks of anomalous parameters and fit residuals |
| Head motion, respiration, arousal, and task common drivers | Artifacts influence neural parameters through the observation model | Complete preprocessing QC, independent trials, and appropriate confound models |
| Group-level parameters and group covariates | Age, motion, scanner, and data length affect so-called disease effects | Include appropriate covariates in the PEB design matrix; check group imbalance and cross-site validation |
| Insufficient test-retest reliability and data volume | Network topology may be stable while individual parameters are not | Split-half / cross-session retest, data-duration sensitivity, and priority to recoverable parameters |
| Post hoc selection of connections and results | Double use of data makes model posteriors and predictive performance optimistic | Preregister the model space, independent confirmation, cross-validation, and external samples |

**Main methodological controversies and evidence:**

**① Model identification and prior dependence.** DCM output is not a causal direction "read out automatically" from the input data. The 2004 model comparison study already made clear that structural assumptions determine which kinds of conclusions can be tested; a 2015 fMRI test-retest study further observed that different software default priors and inversion settings markedly affect parameter reliability. This does not mean DCM is invalid, but that reporting tool versions and posterior diagnostics is part of the research result. (Penny et al., 2004, NeuroImage; Daunizeau et al., 2011, NeuroImage; Frässle et al., 2015, NeuroImage)

**② Test-retest results depend on what is being evaluated.** A 2022 whole-brain rDCM study found that group-level edge weights can be stable, but if all edges are averaged, within-subject reliability for single edges remains limited; stronger connections usually have higher reliability. A 2024 resting fMRI study showed that longer scans and larger samples improve agreement with long-scan reference results, but "how many minutes / participants are enough" is a result under that paper's specific data, connections, and criteria and cannot become a universal minimum standard. (Frässle & Stephan, 2022, Netw Neurosci; Ma et al., 2024, NeuroImage)

**③ Test-retest across different measurement modalities cannot be conflated.** A 2024 resting-state MEG study of conductance-based neural mass DCM reported that, in comparisons of scan segments and sessions under similar conditions, most parameters lacked evidence of change; this depends on its Bayesian hierarchical framework and assumptions and cannot be simply equated with "the classic ICC of every DCM edge is near perfect". (Jafarian et al., 2024, Hum Brain Mapp)

**④ A directed posterior is not the same as intervention-confirmed.** A 2008 animal epilepsy model used cross-validation between electrophysiology and fMRI, providing valuable external validation for a directed model that explicitly considers hemodynamics; a 2025 small-sample, sham-controlled tDCS study could link exogenous manipulation with DCM changes, but did not find that all prespecified modulated edges changed with stimulation, so the "reorganization" in its title cannot be expanded into an inevitable change in all individuals or all connections. (David et al., 2008, PLoS Biol; Czime Litwińczuk et al., 2025, NeuroImage Rep)

**⑤ Uncertainty in clinical translation and model selection.** Recent DCM results on abnormal pain, placebo response, and epilepsy-related signals provide concrete testable circuit hypotheses, but cross-sample generalization and independent intervention evidence still need to be checked; even when correlated with symptoms, they have not become a validated single biomarker for clinical diagnosis. (Nara et al., 2025, J Neurosci; Gjini et al., 2026, Epilepsy Behav)

## Representative Experiments or Applications

### 1. Proposal of Dynamic Causal Modeling and Classic Task Connectivity Comparison (original method research)

The 2003 DCM study combined a neural state model with a BOLD forward model and discussed regional baseline action, driving inputs, and modulation under controlled task conditions; the 2004 model comparison paper compared several neural network structures and input modulation hypotheses on the same observed data, establishing the basic paradigm of using marginal likelihood to handle the trade-off between fit and complexity. (Friston et al., 2003, NeuroImage; Penny et al., 2004, NeuroImage)

**Scope of support:** Relative model comparison can be performed for clearly defined connectivity hypotheses; it does not prove that unconsidered candidate networks are necessarily worse.

### 2. Epilepsy Network Drivers: fMRI Inference and Electrophysiological Cross-Validation

In a rat absence epilepsy model, researchers measured fMRI, EEG, and intracranial electrophysiology simultaneously or separately, and compared fMRI connectivity analysis with driver locations derived directly from electrophysiology. Methods that directly use BOLD timing are misled by regional hemodynamic differences; after modeling latent neural states, the results are closer to electrophysiological evidence. DCM applications combining EEG–fMRI to study epileptic propagation pathways have also appeared since. (David et al., 2008, PLoS Biol; Murta et al., 2012, NeuroImage)

**Scope of support:** This is an important cross-method validation for a specific model and pathophysiological system, and cannot guarantee the same correctness for all human resting networks.

### 3. Construction and Testing of Resting-State Spectral DCM

The original spectral DCM estimated latent network parameters by predicting BOLD cross-spectra; subsequent studies compared spectral DCM with stochastic DCM using simulations and empirical data, providing construct validation and advantages in model efficiency / performance under the evaluated conditions. (Friston et al., 2014, NeuroImage; Razi et al., 2015, NeuroImage)

**Scope of support:** Supports the validity of this model in specific simulations and data settings; it cannot be claimed that it has obtained external gold-standard validation for all resting-state models and true causal structures.

### 4. Neural Masses and Cortical Hierarchy Hypotheses in EEG/MEG

Early DCM linked event-related potentials/fields with neural population models; a study of macaque visual cortex ECoG used model comparison to examine spectral asymmetries of feedforward and feedback actions; studies combining laminar recordings with optogenetic manipulation further applied neural mass models to finer cortical hierarchy interpretations. (David et al., 2006, NeuroImage; Chen et al., 2008, NeuroImage; Bastos et al., 2015, NeuroImage; Pinotsis et al., 2017, NeuroImage)

**Scope of support:** The correspondence between spectra and hierarchical actions depends on the model and the specific recording site; it does not mean that γ in every brain region is feedforward and α/β are feedback.

### 5. Whole-Brain DCM, Hierarchical PEB, and Reproducibility

Regression DCM provides an algorithmic route that is easier to scale to the whole brain; hierarchical PEB and BMR make parameter inference and model reduction for multi-subject data more practical; their tutorials include data and operational instructions for reconstructing the analysis pipeline. Subsequent rDCM test-retest analyses showed that the reliability of group networks, single edges, and individual fingerprints differs. (Frässle et al., 2017, NeuroImage; Friston et al., 2016, NeuroImage; Zeidman et al., 2019a, NeuroImage; Zeidman et al., 2019b, NeuroImage; Frässle & Stephan, 2022, Netw Neurosci)

**Scope of support:** Larger networks and more subjects do not automatically eliminate direction identification and prior dependence.

### 6. 2024–2026: Duration, Cross-Session, and Translational Research

A 2024 fMRI study systematically examined the influence of data duration and sample size on resting DCM consistency, and another MEG study directly discussed the cross-period and cross-session reliability of neural mass DCM. A 2025 tDCS study combined stimulation manipulation with working memory DCM, establishing an analyzable paradigm for "exogenous intervention—latent connectivity change", but some expected modulation results were negative. A 2026 EEG study of juvenile myoclonic epilepsy used DCM and PEB to compare auditory deviance processing networks, proposing new directional hypotheses for a specific clinical population. (Ma et al., 2024, NeuroImage; Jafarian et al., 2024, Hum Brain Mapp; Czime Litwińczuk et al., 2025, NeuroImage Rep; Gjini et al., 2026, Epilepsy Behav)

**Scope of support:** Recent studies differ in modality, sample size, and validation method, and cannot be merged into one conclusion that "DCM can already generally diagnose disease".

## Relationship to Other Methods

| Method | Intersection with DCM | Key differences and usage recommendations |
| --- | --- | --- |
| Functional connectivity analysis (FC) | Both can study large-scale brain networks and state differences | FC mostly estimates statistical dependence; DCM tests directed actions within a generative model; resting spectral DCM is not simply changing FC coefficients into arrows |
| Structural connectivity / dMRI / tracing | Provides biological anatomical constraints for candidate directed networks | Anatomical pathways constrain possibilities but do not automatically specify dynamic gains and task modulation |
| Granger causality / VAR | Both can discuss temporal relationships and direction | Based on predictive order of observable time series, not equivalent to DCM modeling latent neural states and hemodynamics |
| Structural equation models / other causal graph methods | Both can express candidate dependencies and direction hypotheses | Classic DCM particularly emphasizes neural dynamics and measurement forward models; each method relies on different identification assumptions |
| Psychophysiological interaction (PPI) | Can likewise ask whether an experimental condition modulates cross-region statistical relationships | PPI is a statistical model of interaction / connectivity effects; standard PPI does not identify unidirectional neural influences |
| TMS, tDCS, optogenetics, lesions | Provide exogenous manipulation or constraints closer to intervention for directional mechanisms | Intervention itself has limits in stimulation extent and network propagation; DCM can serve as a mechanistic model but cannot replace experimental design |
| Brain network graph theory | Summarizes modules and centrality of directed or undirected networks | Graph direction comes from the input estimator; centrality cannot prove the physiological correctness of an edge |
| Bayesian model comparison / PEB | An important component of DCM inference about parameters, models, and group uncertainty | Bayesian methods themselves are not neural causal experiments |
| Multiple comparison correction | Provides error-rate control for exploratory group effects, multiple connections, or non-Bayesian tests | Significance correction cannot solve model space omission, prior dependence, and parameter non-identifiability |
| Representational similarity analysis (RSA) | Can compare regional activity patterns and computational models within the same experiment | RSA mainly asks about condition representational geometry; DCM asks about latent network dynamics, and RDM correlations cannot be used to infer connection direction |

The relevant distinctions are supported by classic comparisons and topical reviews. (Friston, 2011, Brain Connect; Smith et al., 2011, NeuroImage; Daunizeau et al., 2011, NeuroImage; Stephan et al., 2009b, NeuroImage; Czime Litwińczuk et al., 2025, NeuroImage Rep)

## Related Nodes

- **[[TBF-BS/EN/03_Methods and Models/03_Methods and Models|03_Methods and Models]] Axis / Data Analysis:** functional connectivity analysis, multiple comparison correction, representational similarity analysis, structural equation modeling, psychophysiological interaction analysis, Granger causality analysis, Bayesian model comparison, parametric empirical Bayes, neural mass modeling, state-space models, causal discovery methods.
- **[[TBF-BS/EN/03_Methods and Models/03_Methods and Models|03_Methods and Models]] Axis / Measurement and Intervention:** functional MRI, electroencephalography, magnetoencephalography, intracranial EEG, transcranial magnetic stimulation, transcranial direct current stimulation, optogenetics, diffusion MRI.
- **[[TBF-BS/EN/02_Research Objects and Scales/02_Research Objects and Scales|02_Research Objects and Scales]] Axis:** central executive network, default mode network, salience network, thalamo–cortical loop, frontoparietal control network.
- **[[TBF-BS/EN/04_Evidence and Reasoning/04_Evidence and Reasoning|04_Evidence and Reasoning]] Axis:** causal inference, reproducibility, parameter identifiability, model misspecification, measurement reliability, external validation, prior sensitivity.

## References

**Organization notes:** The main text uniformly uses "author—year—journal abbreviation", e.g. `(Friston et al., 2003, NeuroImage)`; two authors use `&`. When the same first author has multiple papers in the same year and the same journal, `a`, `b` are used to ensure a one-to-one mapping, e.g. `(Zeidman et al., 2019a, NeuroImage)`. The table below is in ascending order of publication year, with the same year ordered by first author and title. **Method original papers, simulations, cross-modal comparisons, empirical applications, methodological reviews, and test-retest validations** in the literature are labeled separately; they cannot be regarded as independent replications merely because they are all "DCM studies".

| In-text citation | Authors, year, and paper title | Journal / volume-pages | DOI / permanent entry | Nature of evidence | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Friston et al., 2003, NeuroImage) | Friston KJ; Harrison L; Penny W (2003). Dynamic causal modelling | NeuroImage 19(4):1273–1302 | [DOI](https://doi.org/10.1016/S1053-8119\(03\)00202-7) | Classic method original paper | Proposed the task fMRI bilinear neural state model and measurement forward model; does not prove the candidate network exhausts the truth |
| (Penny et al., 2004, NeuroImage) | Penny WD; Stephan KE; Mechelli A; Friston KJ (2004). Comparing dynamic causal models | NeuroImage 22(3):1157–1172 | [DOI](https://doi.org/10.1016/j.neuroimage.2004.03.026) | Bayesian model comparison method and application | Demonstrated that candidate DCM structure / modulation hypotheses can be compared using model evidence; results depend on the prespecified model space |
| (David et al., 2006, NeuroImage) | David O; Kiebel SJ; Harrison LM; Mattout J; Kilner JM; Friston KJ (2006). Dynamic causal modeling of evoked responses in EEG and MEG | NeuroImage 30(4):1255–1272 | [DOI](https://doi.org/10.1016/j.neuroimage.2005.10.045) | EEG/MEG generative model original paper | Proposed neural mass and electromagnetic forward models; source localization and model parameters carry uncertainty |
| (Chen et al., 2008, NeuroImage) | Chen CC; Kiebel SJ; Friston KJ (2008). Dynamic causal modelling of induced responses | NeuroImage 41(4):1293–1312 | [DOI](https://doi.org/10.1016/j.neuroimage.2008.03.026) | Original method for evoked / induced spectral DCM | Models band power and cross-frequency coupling; based on the specified spectral perturbations and generative model |
| (David et al., 2008, PLoS Biol) | David O; Guillemain I; Saillet S; et al. (2008). Identifying neural drivers with functional MRI: an electrophysiological validation | PLoS Biol 6(12):e315 | [DOI](https://doi.org/10.1371/journal.pbio.0060315) | Animal electrophysiology—fMRI cross-validation | Supports latent neural / hemodynamic modeling in a specific rat epilepsy system; species and network extrapolation are limited |
| (Stephan et al., 2008, NeuroImage) | Stephan KE; Kasper L; Harrison LM; et al. (2008). Nonlinear dynamic causal models for fMRI | NeuroImage 42(2):649–662 | [DOI](https://doi.org/10.1016/j.neuroimage.2008.04.262) | Nonlinear DCM method and simulation | Introduced model terms in which neural activity gates connections; more parameters and dependent on identifiability |
| (Stephan et al., 2009a, NeuroImage) | Stephan KE; Penny WD; Daunizeau J; Moran RJ; Friston KJ (2009). Bayesian model selection for group studies | NeuroImage 46(4):1004–1017 | [DOI](https://doi.org/10.1016/j.neuroimage.2009.03.025) | Group Bayesian model selection method | Compared fixed / random effects model selection and group heterogeneity; not clinical predictive validation |
| (Stephan et al., 2009b, NeuroImage) | Stephan KE; Tittgemeyer M; Knösche TR; Moran RJ; Friston KJ (2009). Tractography-based priors for dynamic causal models | NeuroImage 47(4):1628–1638 | [DOI](https://doi.org/10.1016/j.neuroimage.2009.05.096) | Structural priors and DCM method research | Demonstrated tractography-constrained effective connectivity models; dMRI structural estimates are not a gold standard for real synapses |
| (Stephan et al., 2010, NeuroImage) | Stephan KE; Penny WD; Moran RJ; den Ouden HEM; Daunizeau J; Friston KJ (2010). Ten simple rules for dynamic causal modeling | NeuroImage 49(4):3099–3109 | [DOI](https://doi.org/10.1016/j.neuroimage.2009.11.015) | Research implementation recommendations and methodological review | Discussed priors, model space, interpretability, and inference pitfalls; guiding principles are not independent validation |
| (Daunizeau et al., 2011, NeuroImage) | Daunizeau J; David O; Stephan KE (2011). Dynamic causal modelling: a critical review of the biophysical and statistical foundations | NeuroImage 58(2):312–322 | [DOI](https://doi.org/10.1016/j.neuroimage.2009.11.062) | Critical methodological review | Examined the realism of neural models, robustness of model inversion, and identifiability; a review is not an original replication |
| (Friston, 2011, Brain Connect) | Friston KJ (2011). Functional and effective connectivity: a review | Brain Connect 1(1):13–36 | [DOI](https://doi.org/10.1089/brain.2011.0008) | Review of functional / effective connectivity concepts | Clarified the theoretical boundaries between statistical dependence and directed model influence; does not directly provide new external validation |
| (Li et al., 2011, NeuroImage) | Li B; Daunizeau J; Stephan KE; Penny W; Hu D; Friston K (2011). Generalised filtering and stochastic DCM for fMRI | NeuroImage 58(2):442–457 | [DOI](https://doi.org/10.1016/j.neuroimage.2011.01.085) | Stochastic inversion method and simulation | Incorporated latent neural noise into model inversion; additional assumptions do not guarantee universal identification |
| (Smith et al., 2011, NeuroImage) | Smith SM; Miller KL; Salimi-Khorshidi G; et al. (2011). Network modelling methods for FMRI | NeuroImage 54(2):875–891 | [DOI](https://doi.org/10.1016/j.neuroimage.2010.08.063) | Benchmark study of network inference algorithms | Compared different network modeling methods and assumptions; specific simulations and data cannot define a universal winner |
| (Daunizeau et al., 2012, NeuroImage) | Daunizeau J; Stephan KE; Friston KJ (2012). Stochastic dynamic causal modelling of fMRI data: should we care about neural noise? | NeuroImage 62(1):464–481 | [DOI](https://doi.org/10.1016/j.neuroimage.2012.04.061) | Simulation / example comparison of stochastic and deterministic DCM | Neural noise aids identification of some networks; cannot conclude that stochastic models always outperform deterministic ones |
| (Murta et al., 2012, NeuroImage) | Murta T; Leal A; Garrido MI; Figueiredo P (2012). Dynamic causal modelling of epileptic seizure propagation pathways: a combined EEG-fMRI study | NeuroImage 62(3):1634–1642 | [DOI](https://doi.org/10.1016/j.neuroimage.2012.05.053) | Empirical EEG-fMRI study of clinical pathological circuits | Model-based explanation exploring epileptic propagation pathways; clinical sample and model limit extrapolation |
| (Moran et al., 2013, Front Comput Neurosci) | Moran R; Pinotsis DA; Friston K (2013). Neural masses and fields in dynamic causal modeling | Front Comput Neurosci 7:57 | [DOI](https://doi.org/10.3389/fncom.2013.00057) | Review of neural mass / neural field DCM methods | Distinguished cortical microcircuit, biophysical, and spatial field generative models; interpretation depends on the chosen model family |
| (Friston et al., 2014, NeuroImage) | Friston KJ; Kahan J; Biswal B; Razi A (2014). A DCM for resting state fMRI | NeuroImage 94:396–407 | [DOI](https://doi.org/10.1016/j.neuroimage.2013.12.009) | Resting-state spectral DCM original method paper | Predicts latent directed networks from BOLD cross-spectra; the paper mainly establishes the method and face validity |
| (Bastos et al., 2015, NeuroImage) | Bastos AM; Litvak V; Moran R; Bosman CA; Fries P; Friston KJ (2015). A DCM study of spectral asymmetries in feedforward and feedback connections between visual areas V1 and V4 in the monkey | NeuroImage 108:460–475 | [DOI](https://doi.org/10.1016/j.neuroimage.2014.12.081) | Primate ECoG original experiment and model comparison | Supports a spectrally specific feedforward / feedback interpretation of V1–V4; not a general rule for all cortical pathways |
| (Frässle et al., 2015, NeuroImage) | Frässle S; Stephan KE; Friston KJ; et al. (2015). Test-retest reliability of dynamic causal modeling for fMRI | NeuroImage 117:56–66 | [DOI](https://doi.org/10.1016/j.neuroimage.2015.05.040) | Empirical test-retest reliability of software / priors | Model evidence and connectivity parameter reliability change with default priors and software versions; the study covers a specific task and sample |
| (Razi et al., 2015, NeuroImage) | Razi A; Kahan J; Rees G; Friston KJ (2015). Construct validation of a DCM for resting state fMRI | NeuroImage 106:1–14 | [DOI](https://doi.org/10.1016/j.neuroimage.2014.11.027) | Spectral DCM construct validation / simulation | Compared estimation performance with stochastic DCM; direct causal gold standards were not obtained in all real brain regions |
| (Friston et al., 2016, NeuroImage) | Friston KJ; Litvak V; Oswal A; et al. (2016). Bayesian model reduction and empirical Bayes for group (DCM) studies | NeuroImage 128:413–431 | [DOI](https://doi.org/10.1016/j.neuroimage.2015.11.015) | PEB/BMR hierarchical inference method | Provides a computational scheme for group modeling and model reduction; depends on priors and the quality of first-level models |
| (Frässle et al., 2017, NeuroImage) | Frässle S; Lomakina EI; Razi A; Friston KJ; Buhmann JM; Stephan KE (2017). Regression DCM for fMRI | NeuroImage 155:406–421 | [DOI](https://doi.org/10.1016/j.neuroimage.2017.02.090) | Regression DCM original method and testing | Bayesian regression for large networks is easier to compute; the simplified model lacks all mechanistic detail of classic DCM |
| (Pinotsis et al., 2017, NeuroImage) | Pinotsis DA; Geerts JP; Pinto L; et al. (2017). Linking canonical microcircuits and neuronal activity: dynamic causal modelling of laminar recordings | NeuroImage 146:355–366 | [DOI](https://doi.org/10.1016/j.neuroimage.2016.11.041) | Laminar recordings and optogenetic context modeling | Uses laminar data and exogenous manipulation to constrain microcircuits; species / visual cortex specific |
| (Friston et al., 2019, NeuroImage) | Friston KJ; Preller KH; Mathys C; et al. (2019). Dynamic causal modelling revisited | NeuroImage 199:730–744 | [DOI](https://doi.org/10.1016/j.neuroimage.2017.02.045) | Theory and method of neural microcircuit DCM | Improved neural models with canonical microcircuits and discussed multimodal mapping; full identification still depends on observed data and assumptions |
| (Zeidman et al., 2019a, NeuroImage) | Zeidman P; Jafarian A; Corbin N; et al. (2019). A guide to group effective connectivity analysis, part 1: first level analysis with DCM for fMRI | NeuroImage 200:174–190 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.06.031) | Reproducible practical tutorial for fMRI DCM | Explained A/B/C, priors, and first-level inversion; a tutorial is not independent validation of truth |
| (Zeidman et al., 2019b, NeuroImage) | Zeidman P; Jafarian A; Seghier ML; et al. (2019). A guide to group effective connectivity analysis, part 2: second level analysis with PEB | NeuroImage 200:12–25 | [DOI](https://doi.org/10.1016/j.neuroimage.2019.06.032) | Reproducible practical tutorial for group PEB | Demonstrated second-level GLM propagation of posterior uncertainty; study design and prespecified models must be validated |
| (Frässle & Stephan, 2022, Netw Neurosci) | Frässle S; Stephan KE (2022). Test-retest reliability of regression dynamic causal modeling | Netw Neurosci 6(1):135–160 | [DOI](https://doi.org/10.1162/netn_a_00215) | Multi-paradigm test-retest study of whole-brain rDCM | Strong connections are more reliable; overall single-edge average reliability is limited, differing from group network stability |
| (Jafarian et al., 2024, Hum Brain Mapp) | Jafarian A; Karadag Assem M; Kocagoncu E; et al. (2024). [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] of dynamic causal modelling of resting-state magnetoencephalography | Hum Brain Mapp 45(10):e26782 | [DOI](https://doi.org/10.1002/hbm.26782) | MEG parameter stability and hierarchical analysis | Stability of estimates across time and sessions depends on model and PEB definitions; differs from general edge-level ICC |
| (Ma et al., 2024, NeuroImage) | Ma L; Braun SE; Steinberg JL; et al. (2024). Effect of scanning duration and sample size on reliability in resting state fMRI dynamic causal modeling analysis | NeuroImage 292:120604 | [DOI](https://doi.org/10.1016/j.neuroimage.2024.120604) | Test-retest benchmark of data duration / sample size | Used long scans and large samples as reference to test agreement; the thresholds used cannot be generalized |
| (Czime Litwińczuk et al., 2025, NeuroImage Rep) | Czime Litwińczuk M; Garg S; Williams SR; Green J; Lea-Carnall C; Trujillo-Barreto NJ (2025). Non-invasive brain stimulation reorganises effective connectivity during a working memory task in individuals with Neurofibromatosis Type 1 | NeuroImage Rep 5(2):100258 | [DOI](https://doi.org/10.1016/j.ynirp.2025.100258) | Sham-controlled crossover stimulation and DCM application | Small-sample stimulation study in adolescents with NF1; some prespecified task-modulated connections did not change significantly |
| (Nara et al., 2025, J Neurosci) | Nara S; Baliki MN; Friston KJ; Ray D (2025). The functional anatomy of nociception: effective connectivity in chronic pain and placebo response | J Neurosci 45(25):e1447242025 | [DOI](https://doi.org/10.1523/JNEUROSCI.1447-24.2025) | Empirical modeling of pain / placebo clinical correlates | Proposed directed network differences under pain and placebo conditions; cannot independently validate clinical treatment mechanisms |
| (Gjini et al., 2026, Epilepsy Behav) | Gjini K; Vogel J; Almane D; et al. (2026). Dynamic causal modeling of effective connectivity generating a reduced auditory deviance detection in juvenile myoclonic epilepsy | Epilepsy Behav 181:111074 | [DOI](https://doi.org/10.1016/j.yebeh.2026.111074) | Original high-density EEG + PEB study comparing disease groups | Revealed group-level connectivity differences in the specified auditory deviance network; cannot establish a single-subject diagnostic biomarker on this basis |

3. **Note on model comparison:** Comparisons of candidate fMRI DCMs within the same modality should check whether the observed data are consistent, and models with "different numbers of nodes" cannot be compared on the same footing as standard fMRI model evidence without restriction; free-energy convergence, conditional priors, model families, the basis for node selection, and version information should be recorded.
4. **Scope of literature verification:** The titles, authors, years, journals, and DOIs of the literature have been checked against retrievable publication pages / PubMed / PMC and other external records, and key results were verified based on their abstracts, method descriptions, or open full texts; **no paper was read in full one by one, no raw data were independently recomputed, and no comprehensive screening of all literature up to today was performed**. For fine details of model parameter definitions and version differences, it is advisable to recheck against the SPM/DCM version used before formal release.
