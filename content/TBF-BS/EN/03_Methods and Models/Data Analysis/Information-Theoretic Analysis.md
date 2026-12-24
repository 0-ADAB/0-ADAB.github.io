---
publish: true
type: method
title: "Information-Theoretic Analysis"
axis: Methods and Models
category: "Data Analysis"
core: false
description: "Information-theoretic analysis uses entropy, mutual information, conditional mutual information, transfer entropy, and multivariate information decomposition to quantify the statistical information that neural activity carries about stimuli, behavior, or other neural signals, together with its temporal relationships, while requiring explicit treatment of finite-sample bias, nonstationarity, and the boundaries of causal inference."
aliases:
  - Information Theory Analysis
  - Neural Information Theory Analysis
  - Information-Theoretic Analysis
  - Information Theory Analysis
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Information-Theoretic Analysis

> **One-sentence introduction:** Information-theoretic analysis treats stimuli, behavior, neural spikes, and population activity as random variables or stochastic processes, using **entropy** to characterize uncertainty, **mutual information (MI)** to measure the statistical information one variable provides about another, and **conditional mutual information (CMI) and transfer entropy (TE)** to analyze the new predictive information that remains after controlling for other variables or that is added across time; it also studies redundant and synergistic coding in neural populations under an explicitly chosen definition of information decomposition. What it measures is the **statistical relationship under a given variable definition and sampling distribution**; it is not a new kind of neural signal, nor is it a stand-alone causal intervention method. (Shannon, 1948, Bell Syst Tech J; Borst & Theunissen, 1999, Nat Neurosci; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci; Timme & Lapish, 2018, eNeuro)

## Quick Understanding

Imagine an experimenter repeatedly presenting two classes of sounds to an animal while recording auditory cortex neurons. If a neuron's response distributions to the two sound classes overlap heavily, its response alone makes it hard to tell what was just heard; if the response distributions reliably separate the sound classes, then observing this neuron reduces our uncertainty about the sound class. **Mutual information is the quantitative description of this average "uncertainty reduction."** It does not require a linear relationship between neural response and stimulus, so it can sometimes reveal dependencies that ordinary correlation coefficients miss, but it is also harder to estimate. (Shannon, 1948, Bell Syst Tech J; Borst & Theunissen, 1999, Nat Neurosci; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci)

Four different questions about "information" must first be distinguished:

| Question to ask | Corresponding quantity | Intuitive meaning | Must not be misread as |
| --- | --- | --- | --- |
| How uncertain are the possible states of a stimulus/response? | Entropy `H(S)`, `H(R)` | Average uncertainty over multiple possible outcomes | "How much meaningful knowledge is in the brain" |
| After observing the neural response, how much uncertainty about the stimulus remains? | Mutual information `I(S;R)` | Average information the response carries about the stimulus | That the brain necessarily contains the same decoding algorithm |
| After controlling for a third variable, how much information do the two still share? | Conditional mutual information `I(S;R\|Z)` | Statistical relationship conditional on `Z` | That controlling yields a causal effect |
| How much can the source's past additionally predict the target's future? | Transfer entropy `T_{X→Y}` | Directional predictive information beyond the target's own past | That `X` has been shown to make direct synaptic contact onto `Y` |
| What information do two sources provide separately, redundantly, and jointly? | Partial information decomposition (PID) | Redundant, unique, and synergistic information | A single universally accepted, model-free decomposition answer |

**The single most memorable example: exclusive OR (XOR).** Suppose `X` and `Y` are two independent variables that equal 0 or 1 with equal probability, and `Z = X XOR Y`. Then:

- `I(X;Z) = 0 bit`, `I(Y;Z) = 0 bit`;
- but `I((X,Y);Z) = 1 bit`.

These results have been verified by direct computation from the discrete joint probability table. They show that **the absence of information about the target when each source is observed separately does not mean that joint observation carries no information**. For this canonical system, a reasonable PID would describe the joint contribution as synergy; but in real neural data the magnitude of synergy still depends on the definition of variables, the sampling, and the PID rule adopted. (Schneidman et al., 2003, J Neurosci; Williams & Beer, 2010, arXiv; Bertschinger et al., 2014, Entropy; Ince, 2017, Entropy; Kolchinsky, 2024, Entropy)

**Another example corresponding to "correlation is not causation":** suppose a common cause `Z` determines both `X` and `Y`; most simply, set `X=Z` and `Y=Z`. If `Z` is an equiprobable binary variable, then `I(X;Y)=1 bit` but `I(X;Y|Z)=0 bit`. This does not mean that `X` causally drives `Y`. Real experiments must further consider unobserved common causes, inappropriate conditioning on mediators or colliders, and possible feedback. (Schreiber, 2000, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci; Panzeri et al., 2017, Neuron)

## Principles and Workflow

### 1. Specify the Study Variables, Probability Distributions, and Scientific Question

First specify the target and observed variables, rather than opening software and running an MI calculation:

- **Stimulus `S`:** sound class, object identity, stimulus time point, direction, amplitude, and so on. Which stimuli enter the analysis and the presentation probability of each stimulus both affect the final information value.
- **Neural response `R`:** spike counts within a specified time window, precise spike sequences, local field potential (LFP) amplitude/phase, EEG/MEG features, fMRI region or voxel patterns.
- **Behavior `B`:** action choice, reaction time, trajectory, correct/incorrect, position, or subjective report; "carrying stimulus information" and "predicting choice" are different tests.
- **Conditioning variable `Z`:** movement speed, stimulus intensity, trial order, common input, brain state at the previous moment, and other variables that affect both target and source.

The replication hierarchy of the data (subjects, animals, sessions, trials, time windows) and the target population must be stated, and it must be determined whether the aim is to estimate information **within the stimulus set** or to generalize to new stimuli, different animals, or different sessions. When experimental stimuli are deliberately set to equal probability, what is estimated is the mutual information under that design; it cannot be called the coding capacity under a naturalistic stimulus distribution without further justification. (Strong et al., 1998, Phys Rev Lett; Borst & Theunissen, 1999, Nat Neurosci; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci; Panzeri et al., 2017, Neuron)

### 2. Entropy, Conditional Entropy, and Mutual Information: Core Definitions

For a discrete random variable `X`, with logarithm base 2:

$$
H(X)=-\sum_x p(x)\log_2 p(x)
$$

Terms with probability 0 are taken as 0 by the limiting argument. The unit of entropy is the bit; if one binary outcome of `X` is certain to occur, entropy is 0; if the two outcomes are equiprobable, entropy is 1 bit. Conditional entropy is `H(X|Y)`, and mutual information satisfies:

$$
I(X;Y)=H(X)-H(X\mid Y)=H(X)+H(Y)-H(X,Y)
$$

Mutual information can also be written as the KL divergence between the true joint distribution and the independent product distribution: `I(X;Y)=D_KL[p(x,y) || p(x)p(y)]`. Under a well-defined population distribution, mutual information is nonnegative and symmetric under exchanging `X/Y`; zero corresponds to independence of the variables, while **nonzero mutual information is only evidence of statistical dependence and does not specify which neural mechanism produces the dependence**. (Shannon, 1948, Bell Syst Tech J; Paninski, 2003, Neural Comput; Timme & Lapish, 2018, eNeuro)

**An important exception for continuous variables:** the continuous case uses probability densities and differential entropy `h(X)`. Differential entropy can be negative, and its value depends on coordinate units and variable transformations, so continuous differential entropy cannot be equated with discrete bit counts without explanation. Mutual information for continuous variables still has a well-defined nonnegative definition (under suitable conditions), but practical estimation depends on the density, sample size, and estimator. Binning spike times, LFP phase, or brain imaging values also introduces additional model choices through the binning scale. (Paninski, 2003, Neural Comput; Kraskov et al., 2004, Phys Rev E; Ince et al., 2017, Hum Brain Mapp)

### 3. Conditional Mutual Information: Distinguishing Added Information from Confounded Relationships

$$
I(X;Y\mid Z)=H(X\mid Z)-H(X\mid Y,Z)
$$

It measures the statistical dependence between `X` and `Y` **conditional on `Z`**; it can be used to ask "after controlling for movement state, does neural activity still provide additional information about stimulus identity?" and "given past brain activity, does a neural signal still provide new predictive information about behavior?"

**Conditioning is not a universal deconfounding tool:** `Z` must be chosen on the basis of the scientific question, temporal order, and an explicit causal structure; it cannot be repeatedly selected on the test set to eliminate or manufacture an effect. Conditioning on a mediator may cut the pathway of a real effect, whereas conditioning on a common consequence (a collider) may itself introduce dependence; hidden common input can still lead to incorrect interpretation. (Schreiber, 2000, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci; Panzeri et al., 2017, Neuron)

### 4. Time Series and Transfer Entropy: Information Direction ≠ Causal Direction

Transfer entropy (TE) expresses "after knowing the target's own past, does the source's past still improve prediction of the target's future?" as an information quantity. One commonly used conceptual form is:

$$
T_{X\rightarrow Y}
=I\!\left(X_{t-1}^{(k)};Y_t\mid Y_{t-1}^{(l)}\right)
$$

`X_{t-1}^{(k)}` and `Y_{t-1}^{(l)}` represent several past states of the source and target respectively; the specific sampling delay, history length, and embedding dimension must be defined separately. TE is not generated automatically by "a single correlation"; measurement interval, time lag, instantaneous mixing, nonstationarity, and unmodeled common drives can change its magnitude and direction. **Multivariate TE**, which appropriately conditions on other related nodes, can alleviate some problems of indirect association but does not guarantee handling of all potential confounds. (Schreiber, 2000, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci; Lindner et al., 2011, BMC Neurosci; Wollstadt et al., 2019, J Open Source Softw)

**Relationship to the Granger causality statistic:** under the **Gaussian variable** conditions specified in the research paper, the two have an exact mathematical correspondence; this is not "TE and linear Granger are equivalent on any nonlinear brain signal," and even less does algorithm output permit direct inference of a physiological causal connection. (Barnett et al., 2009, Phys Rev Lett)

In practice, the history embedding, lag search, common-input control, and the generation method for statistical surrogate data should be reported, and artifacts from short-time data leakage and from convolution/filtering-induced spurious directionality should be verified separately. A TE network constructed from temporal precedence alone is better described as a "directional statistical prediction network." (Lizier, 2014, Front Robot AI; Wollstadt et al., 2019, J Open Source Softw)

### 5. Multi-Neuron Information: Redundancy, Synergy, and Partial Information Decomposition

The total information `I(S;R)` between the population response `R=(R_1,\ldots,R_N)` and the stimulus `S` is not equal to the simple sum of each cell's `I(S;R_i)`. Overlapping content may be **redundancy**, while content readable only from the joint pattern may be **synergy**. Early neural population studies already made clear that the contributions of firing rate, signal correlation, and noise correlation to information cannot be conflated. (Panzeri et al., 1999, Proc Biol Sci; Schneidman et al., 2003, J Neurosci; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci)

For two sources `X_1, X_2` and one target `Y`, the classic PID accounting form is:

$$
I((X_1,X_2);Y)=\mathrm{Red}+\mathrm{Un}_1+\mathrm{Un}_2+\mathrm{Syn}
$$

Here `Red` is the target information redundant between the two, `Un` is the information unique to each source, and `Syn` is the information obtainable only from joint observation. **This algebraic accounting identity does not mean that all PID implementations will compute the same values**; actually computing the four terms also requires choosing redundancy axioms, the target variable, continuous/discrete estimators, and a statistical inference procedure. Interaction information, or simply taking "joint MI minus the sum of individual MI" as synergy, mixes redundancy with synergy and is usually insufficient for a unique interpretation. (Williams & Beer, 2010, arXiv; Bertschinger et al., 2014, Entropy; Ince, 2017, Entropy; Newman et al., 2022, Entropy; Kolchinsky, 2024, Entropy)

**PID** should also be distinguished from **partial entropy decomposition (PED)**: the former usually requires specifying multiple sources and one target, whereas the latter addresses the decomposition of multivariate joint entropy. The two address related questions, but a higher-order component of PED cannot be directly called the PID synergy information for a particular stimulus. (Varley et al., 2023, PNAS; Newman et al., 2022, Entropy; Luppi et al., 2024, Trends Cogn Sci)

### 6. The Finite-Sample Problem: Where Information Estimation Most Easily Goes Wrong

For real neural data, the probability distribution is unknown and the number of trials is limited. Plugging observed frequencies `n(x,y)/N` directly into entropy and mutual information (**plug-in estimation**) often produces downward-biased entropy and upward-biased mutual information; this is especially severe when response combinations are numerous and individual states are observed too few times. The size of the bias depends on the true distribution, number of categories, sample size, response coding, and temporal binning, and a single analytical correction should not be treated as an unconditionally accurate "debiasing" procedure. (Treves & Panzeri, 1995, Neural Comput; Panzeri & Treves, 1996, Network; Paninski, 2003, Neural Comput; Nemenman et al., 2004, Phys Rev E; Panzeri et al., 2007, J Neurophysiol)

| Common estimation route | Typical use and advantages | Necessary assumptions, costs, and diagnostics |
| --- | --- | --- |
| Discrete frequency plug-in | Transparent and easy to recompute when samples are sufficient and states are few | Sparse counts may positively bias MI; state coverage and sample size must be assessed |
| Panzeri–Treves-type analytical correction | Bias handling for low-dimensional discrete spike-count information | Accuracy affected by large/small-sample approximations, response binning, and probability sparsity |
| Bayesian entropy estimation (e.g., NSB) | Research on entropy estimation under undersampling | Priors and model determine results; a single "corrected number" must not be the only report |
| k-nearest-neighbor estimation (e.g., KSG) | MI between continuous variables or multidimensional responses | k, boundary effects, sample density, dimensionality, and dependence structure affect estimates |
| Gaussian copula MI (GCMI) | Continuous or mixed-variable settings such as fMRI, EEG/MEG | After rank transformation it still relies on the Gaussian copula approximation and covariance stability |
| Transfer entropy estimation | Directional information statistics for time series | Lag/embedding choice, nonstationarity, hidden nodes, common input |
| PID/PED | Analysis of redundancy, synergy, unique, or higher-order dependence | Target definition, decomposition axioms, estimation complexity, and definition-dependence of conclusions |

For methodological theory and software entry points, see (Paninski, 2003, Neural Comput; Kraskov et al., 2004, Phys Rev E; Nemenman et al., 2004, Phys Rev E; Panzeri et al., 2007, J Neurophysiol; Ince et al., 2017, Hum Brain Mapp; Magri et al., 2009, BMC Neurosci; Lizier, 2014, Front Robot AI; Wollstadt et al., 2019, J Open Source Softw).

**Do not report only the debiased MI.** Present uncorrected and corrected estimates together, sampling fluctuations, confidence intervals from resampling or at an appropriate hierarchical level, null distributions from negative controls, sensitivity to binning/k values, sample-size learning curves, and independent replication. Slightly negative estimates that appear after bias correction usually do not mean the true population mutual information is negative; they reflect estimation error or the correction procedure. (Paninski, 2003, Neural Comput; Panzeri et al., 2007, J Neurophysiol)

### 7. Choosing Temporal Resolution, Normalization, and Units

**The bit is a unit of information, not a fixed spike count.** One may report:

- `bits/trial`: information within a defined trial and observation window;
- `bits/s`: information rate per unit time under a specified stimulus process and response observation scheme;
- `bits/spike`: a measure normalized by an appropriate spike count, to be interpreted cautiously when firing is sparse or silent.

These three are not equivalent and suit different scientific questions. For coding by precise spike sequences, shortening the time bin creates more sparse response patterns and makes severe undersampling more likely; for LFP or brain imaging, changing the filter bandwidth, phase definition, and time window changes the observed variable itself. Any claim that "millisecond-scale neural information begins to appear" must distinguish true physiological precision, sliding-window smoothing, and the localization precision of statistical multiple testing. (Strong et al., 1998, Phys Rev Lett; Borst & Theunissen, 1999, Nat Neurosci; Montemurro et al., 2008, Curr Biol; Panzeri et al., 2010, Trends Neurosci)

### 8. Significance Testing, Multiple Comparisons, and Independent Validation

Studies usually scan many neurons, brain regions, time points, frequencies, and stimulus features simultaneously. Centering on a predefined scientific question is recommended:

1. **Define the test family first.** For example, neuron × time window × stimulus feature, or all candidate directions of a TE network; avoid arbitrarily narrowing the family after seeing the results.
2. **Construct an appropriate null model.** Random shuffling of stimulus labels, within-condition label exchange at the trial level, temporal surrogates that preserve autocorrelation and marginal distribution features, and so on must be chosen according to the experimental design; frame-by-frame observations of data with strong temporal dependence cannot be arbitrarily shuffled.
3. **Distinguish the null hypothesis from a point estimate of "zero information."** A positive single estimate is not the same as statistical significance; it must be compared with a null distribution that preserves the necessary data structure.
4. **Apply the corresponding multiple-comparison correction.** Explicitly state whether FWER, FDR, or a cluster statistic with a clear meaning is used; distinguish overall cluster significance from significance of each time point/pathway.
5. **Perform out-of-sample validation.** Tuning of neural response preprocessing, binning, state selection, lags, and model hyperparameters must not use the evaluation set; when generalizing across animals/subjects/sessions, the hierarchical structure of the experiment must be respected.

For dynamic analysis, TRENTOOL, JIDT, and IDTxl provide implementations and surrogate-data tools, but **a software name cannot substitute for valid test conditions**. (Lindner et al., 2011, BMC Neurosci; Lizier, 2014, Front Robot AI; Wollstadt et al., 2019, J Open Source Softw; Timme & Lapish, 2018, eNeuro)

### 9. Minimum Requirements for Reporting Results

Reports should include at minimum: the study variables and their possible states, stimulus priors/class balance; neural recording modality and preprocessing; time window/bin width, spatial unit, and effective trials; estimator, parameters, and software version; treatment of discrete/continuous variables; bias and uncertainty estimates; permutation or surrogate-data strategy; significance and multiple-comparison scheme; choice of conditioning variables; out-of-sample or cross-session results; negative controls, failed settings, and open data/code. For TE and PID, additionally report **lag/embedding and common-input control** and **the specific definition and solution method of the PID**. (Paninski, 2003, Neural Comput; Panzeri et al., 2007, J Neurophysiol; Ince et al., 2017, Hum Brain Mapp; Timme & Lapish, 2018, eNeuro; Luppi et al., 2024, Trends Cogn Sci)

## What Can It Answer, and What Can It Not Answer?

**Can be answered when the design is adequate and estimation is valid:**

1. How much statistical information a given neural response contains about a **specified stimulus set and distribution**, and comparison of representation schemes such as spike count, precise timing, and phase. (Strong et al., 1998, Phys Rev Lett; Montemurro et al., 2008, Curr Biol; Kayser et al., 2009, Neuron)
2. Whether the joint activity of multiple neurons carries more, redundant, or different types of target information than observing each neuron independently. Strictly distinguishing redundancy from synergy requires an additional PID definition. (Panzeri et al., 1999, Proc Biol Sci; Schneidman et al., 2003, J Neurosci; Bertschinger et al., 2014, Entropy)
3. Whether an additional statistical dependence between neural activity and behavior or other signals remains after excluding certain measured conditioning variables. (Ince et al., 2017, Hum Brain Mapp; Timme & Lapish, 2018, eNeuro)
4. Whether the past of one neural time series provides additional predictive information given the history of another series, and whether the directionality changes with state. (Schreiber, 2000, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci)
5. Comparison of **information estimates and their uncertainty** across different codes, brain regions, or states, with analysis choices and statistical units fixed in advance. (Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci; Panzeri et al., 2017, Neuron)

**Cannot be answered from information-theoretic measures alone:**

- **Cannot prove that the brain actually "uses" the estimated information.** That a stimulus and a neural response have MI does not mean these features drive perceptual choice; behavioral relevance, readout mechanisms, and appropriate manipulation evidence are also needed. (Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci; Panzeri et al., 2017, Neuron)
- **Cannot treat TE as a direct causal wiring diagram.** Common drives, unrecorded brain regions, nonstationarity, volume conduction, reference electrode mixing, or neuro-hemodynamic delays can all produce directional predictive relationships. (Schreiber, 2000, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci; Barnett et al., 2009, Phys Rev Lett)
- **Cannot directly interpret information entropy as a single scale for consciousness, complexity, clinical function, or semantic content.** Higher signal entropy means neither greater "intelligence" nor more task-relevant information. (Shannon, 1948, Bell Syst Tech J; Luppi et al., 2024, Trends Cogn Sci)
- **Cannot claim discovery of information from a positive MI in finite samples.** Even between statistically independent neurons and stimuli, plug-in estimates from limited trials are often positive. (Treves & Panzeri, 1995, Neural Comput; Paninski, 2003, Neural Comput; Panzeri et al., 2007, J Neurophysiol)
- **Cannot assume PID has a unique true decomposition.** Redundancy, unique, and synergistic components can differ with the specific axioms and estimation method, and PED and PID are not the same kind of decomposition. (Bertschinger et al., 2014, Entropy; Ince, 2017, Entropy; Kolchinsky, 2024, Entropy; Varley et al., 2023, PNAS)
- **Cannot use MI as a substitute for specific prediction error costs.** MI quantifies statistical dependence; a decoder's error rate, reaction-time loss, or behavioral cost also requires a specified loss function and evaluation set. (Schneidman et al., 2003, J Neurosci; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci)
- **Cannot identify the molecular mechanism of a single cell type from overall differences in large-scale atlases alone.** Cross-species fMRI and pharmacological manipulations can narrow mechanistic interpretations, but measurement scales and additional model assumptions must still be distinguished. (Luppi et al., 2026, Nat Hum Behav)

## Spatial and Temporal Scales and Applicable Objects

The scope of information-theoretic analysis is determined by **how variables are sampled, the number of repeated measurements, and the neural signal itself**; it has no independent fixed spatial or temporal resolution.

| Data/object | Information variables that can be defined | Typical advantages | Must note |
| --- | --- | --- | --- |
| Single-neuron spikes and multi-electrode arrays | Stimulus–spike count, spike time, population response pattern | Can directly compare different neural coding schemes | Insufficient trials, neuron sampling, history dependence, dimensionality explosion |
| LFP and intracranial electrophysiology | Phase, power, cross-frequency patterns, regional signals | Can study temporal phase and composite coding | Common reference, electrophysiological aliasing, band selection, and trial synchronization |
| EEG/MEG | Electrode or source-space activity, time–frequency representations | Fine temporal scale; allows dynamic MI/TE | Volume conduction, source mixing, filter delays, and extensive multiple comparisons |
| fMRI/cortical surface signals | Voxel patterns, regional signals, condition or network states | Covers large-scale brain networks | Hemodynamic lag, spatial smoothing, and inter-regional delays affect TE |
| Calcium imaging and long-duration population recordings | Estimated neural events, behavioral states, population patterns | Can track many neurons and longer-term changes | Calcium dynamics convolution, event deconvolution error, cell identity matching |
| Computational models/artificial neural networks | Model layer responses, hidden states, output classes | Allows intervention and quantitative comparison inside a known model | MI in a model does not directly prove the same mechanism as the real brain |
| Multi-region networks/consciousness state studies | Multivariate time series, time-lagged information, and decomposition components | Can analyze overall redundancy, synergy, and state differences | Depends on parcellation, decomposition definitions, and neuroimaging proxy measures |

The above applicability is supported by classic spike experiments, primary sensory cortex recordings, neuroimaging estimation papers, and network studies. (Strong et al., 1998, Phys Rev Lett; Montemurro et al., 2008, Curr Biol; Kayser et al., 2009, Neuron; Ince et al., 2017, Hum Brain Mapp; Varley et al., 2023, PNAS; Luppi et al., 2026, Nat Hum Behav)

**The basic trade-off in scale selection:** finer temporal binning can express more event order, but the number of response states grows rapidly with dimensionality; larger time windows and coarser spatial parcellation are easier to estimate but may mix different neural processes. Before comparing across brain regions, species, or measurement modalities, the scientific object should be unified or explicit comparability conditions established; it is inappropriate to claim stronger neural coding merely because one set of studies reports larger MI values than another. (Borst & Theunissen, 1999, Nat Neurosci; Panzeri et al., 2007, J Neurophysiol; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci)

## Quality Control and Typical Artifacts

1. **Finite-sample upward bias.** Plug-in bias in entropy and MI can worsen as the number of states grows. Learning curves, subsample analyses, analytical or Bayesian corrections, and reasonable confidence intervals should be used; check whether the corrected values remain stable. (Treves & Panzeri, 1995, Neural Comput; Panzeri & Treves, 1996, Network; Paninski, 2003, Neural Comput; Nemenman et al., 2004, Phys Rev E; Panzeri et al., 2007, J Neurophysiol)
2. **Researcher degrees of freedom in binning or time windows.** Bin width, thresholds, phase bands, lags, correlation windows, and stimulus category boundaries can all change results; parameters should be selected on training data and then evaluated independently on test data. (Strong et al., 1998, Phys Rev Lett; Borst & Theunissen, 1999, Nat Neurosci; Montemurro et al., 2008, Curr Biol)
3. **Dimensional explosion of the state space.** Encoding many neurons simultaneously or long spike words makes the number of observable states far exceed repeated trials; standard estimators may not apply, so assumptions should be reduced, continuous estimation or stronger models considered, and generalization claims downgraded. (Paninski, 2003, Neural Comput; Kraskov et al., 2004, Phys Rev E; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci)
4. **Ignoring stimulus priors.** Balancing stimulus classes by experimental design and observing a naturalistic stimulus distribution may yield different MI; the stimulus sampling mechanism should be stated, and different priors compared when necessary. (Shannon, 1948, Bell Syst Tech J; Borst & Theunissen, 1999, Nat Neurosci)
5. **Ignoring nonstationarity.** Firing-rate drift, attention, arousal, learning, equipment noise, and drug state changes make probability distributions vary over time and thereby inflate MI, CMI, or TE; blocking, time alignment, and state-wise analysis must be considered. (Timme & Lapish, 2018, eNeuro; Lindner et al., 2011, BMC Neurosci)
6. **Inappropriate permutation tests.** Shuffling strongly autocorrelated time series point by point destroys the true null structure; exchangeability of trial labels does not imply exchangeability of time frames, and surrogate data should be designed to respect pairing, animal, and temporal dependence. (Lindner et al., 2011, BMC Neurosci; Wollstadt et al., 2019, J Open Source Softw)
7. **Confusing noise correlation with signal correlation.** Shared stimulus tuning across neurons differs from trial-by-trial noise correlation under the same stimulus, and their interaction can produce either redundancy or synergy in total information. (Panzeri et al., 1999, Proc Biol Sci; Schneidman et al., 2003, J Neurosci)
8. **Spurious information flow from latent variables or common input.** TE, CMI, and functional connectivity can all show indirect relationships due to common causes; cross-validate with conditioning, intervention, or better experimental design. (Schreiber, 2000, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci)
9. **Mistaking temporal precedence for physiological conduction direction.** Sensor mixing, source localization error, different filter phases, BOLD delays, and inconsistent sampling produce apparent directionality; "synaptic arrows" cannot be drawn directly from it. (Barnett et al., 2009, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci; Ince et al., 2017, Hum Brain Mapp)
10. **Mixing continuous and discrete entropy.** Differential entropy values are affected by unit transformations; binned discrete entropy cannot be treated as the information capacity of a continuous signal without stating the bin width. (Shannon, 1948, Bell Syst Tech J; Paninski, 2003, Neural Comput)
11. **Treating MI, decoding, and correlation coefficients as interchangeable measures.** Nonlinear dependence can yield nonzero MI with zero linear correlation; conversely, MI upper bounds, decoding error, and behavioral correlation are based on different targets. (Schneidman et al., 2003, J Neurosci; Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci)
12. **Confounded PID implementations.** Reporting "the synergistic information of regions A and B" without stating the PID definition, variable roles, parcellation, and estimator is usually not reproducible. (Bertschinger et al., 2014, Entropy; Ince, 2017, Entropy; Newman et al., 2022, Entropy; Kolchinsky, 2024, Entropy)
13. **Pseudo-replication and leakage in population statistics.** Many neurons from the same animal or highly overlapping windows cannot be treated as independent animal samples; parameter tuning, feature selection, and model selection should be nested within the training split.
14. **Batch scans that omit multiple comparisons.** Computing TE/MI for all brain regions, time windows, frequencies, or network directions requires explicit statement of the test family, correction target, and negative results; cluster significance does not automatically prove that every interior point is significant.
15. **Tool output mistaken for methodological proof.** Implementations such as `ibTB`, `TRENTOOL`, `JIDT`, `IDTxl`, and GCMI lower the computational barrier but do not automatically solve problems of causality, undersampling, and complexity. (Magri et al., 2009, BMC Neurosci; Lindner et al., 2011, BMC Neurosci; Lizier, 2014, Front Robot AI; Ince et al., 2017, Hum Brain Mapp; Wollstadt et al., 2019, J Open Source Softw)

### Currently Relatively Stable Knowledge, Controversies, and Evidence Boundaries

**Relatively stable mathematical conclusions:** Shannon entropy, population mutual information, conditional mutual information, and the corresponding chain rules have clear probabilistic definitions; finite-sample estimation carries bias risk; data-driven directional predictive relationships are not equivalent to causal relationships established by intervention alone. (Shannon, 1948, Bell Syst Tech J; Paninski, 2003, Neural Comput; Schreiber, 2000, Phys Rev Lett)

**Supported across methods but experiment-dependent:** different features of neural activity (spike count, timing, LFP phase) can carry complementary information in specific sensory tasks; this does not mean that phase codes, temporal codes, or their advantages hold universally across animals, sensory modalities, and tasks. (Strong et al., 1998, Phys Rev Lett; Montemurro et al., 2008, Curr Biol; Kayser et al., 2009, Neuron; Panzeri et al., 2010, Trends Neurosci)

**Remaining methodological disagreement:** estimator choice for complex continuous data, state-space undersampling, and the definition of PID redundancy and synergy still have competing proposals; no single estimator or PID definition can be called the consensus standard for all studies. (Kraskov et al., 2004, Phys Rev E; Ince et al., 2017, Hum Brain Mapp; Ince, 2017, Entropy; Kolchinsky, 2024, Entropy)

**Conclusions with recent multimodal evidence that should not be overextended:** cross-species anesthesia studies can combine information integration indices, arousal, and some intervention evidence, but this does not mean that a single "information integration value" has become an accepted measure of consciousness itself, nor can observed associations directly replace mechanistic identification. (Luppi et al., 2024, Trends Cogn Sci; Luppi et al., 2026, Nat Hum Behav)

## Representative Experiments or Applications

### 1. Fly Motion Vision: Information Content and Temporal Precision of Spike Trains

Using motion-sensitive visual neurons in insects, Strong et al. compared response entropy, noise entropy, and extractable stimulus information from spike trains under repeated stimulation, showing that the statistical information in the full spike-timing pattern can exceed what is captured by understanding neural responses in terms of mean firing rate alone. This is a landmark primary study applying information theory to real spike trains, but the estimable information is limited by repeated stimulation, the time window, finite-sample correction, and the specific sensory system. (Strong et al., 1998, Phys Rev Lett; Borst & Theunissen, 1999, Nat Neurosci)

### 2. Visual Cortex: Spike Phase Provides Stimulus Information Beyond Spike Count

Montemurro et al. presented natural movies to the primary visual cortex of anesthetized macaques and, combining LFP phase with spike recordings, found that joint coding by specific low-frequency phases and spikes can provide information not adequately obtained from spike count alone. This demonstrates that, under their data conditions, the statistical information of the neural code is not limited to "how many spikes per second"; but it cannot independently prove that downstream networks necessarily use this phase tag in behavior. (Montemurro et al., 2008, Curr Biol)

### 3. Auditory Cortex: Complementary Coding by Timing, Spatial Population, and Phase

Kayser et al. studied neural responses to natural sounds in awake animals, comparing the information contributions of temporal structure, population responses, and the spike phase of slow rhythms, supporting that multiple information channels can be complementary under their stimulation and recording setup. Compared with the V1 study above, this is supplementary evidence from a different sensory system and experimental paradigm and still cannot be regarded as a direct replication of the same conclusion under identical conditions. (Kayser et al., 2009, Neuron; Panzeri et al., 2010, Trends Neurosci)

### 4. Neural Populations: Redundancy and Synergy Cannot Be Judged from Simple Correlation Alone

Panzeri et al. used a mathematical framework to analyze the information contributions of firing rate and correlation structure; Schneidman et al. further clarified that activity independence, conditional independence given the stimulus, and information independence are distinct concepts. Both remind researchers that high correlation in a neural population does not necessarily mean redundancy, and low pairwise correlation does not necessarily mean information independence; the specific target, conditional distributions, and joint probability structure are needed. (Panzeri et al., 1999, Proc Biol Sci; Schneidman et al., 2003, J Neurosci)

### 5. Directional Networks: Proposal of TE, Controls, and Tool Implementations

Schreiber proposed transfer entropy to characterize conditional predictive information in time series; Vicente et al. discussed its potential for effective connectivity research in a neuroscience context, Barnett et al. provided the mathematical equivalence result for the Gaussian case with the Granger statistic; TRENTOOL, JIDT, and IDTxl provide estimation and testing toolchains. This body of evidence shows that TE is a mature **family of statistical methods**; it does not show that its output has genuine physiological causality without common-input control and interventional validation. (Schreiber, 2000, Phys Rev Lett; Barnett et al., 2009, Phys Rev Lett; Vicente et al., 2011, J Comput Neurosci; Lindner et al., 2011, BMC Neurosci; Lizier, 2014, Front Robot AI; Wollstadt et al., 2019, J Open Source Softw)

### 6. Higher-Order Dependence in fMRI: Adjacent but Distinct Uses of PID and PED

Ince et al. provided a Gaussian-copula-based MI estimation method for neuroimaging to improve practicality in multimodal data; Varley et al. used partial entropy decomposition to study higher-order information structure in human brain activity, suggesting that purely pairwise connectivity may miss population dependence. The latter is PED and should not be conflated with PID for an arbitrary target variable. The 2024 review by Luppi et al. discusses these methods within the redundancy–synergy structure of brain function, but specific estimates still depend on the decomposition definition. (Ince et al., 2017, Hum Brain Mapp; Varley et al., 2023, PNAS; Luppi et al., 2024, Trends Cogn Sci)

### 7. Cross-Species Anesthesia and Arousal: Combining Statistical Information Structure with Actual Intervention

In 2026, Luppi et al. studied state changes in information integration using multi-species fMRI and anesthesia data from humans, macaques, marmosets, and mice, and further combined macaque thalamic deep brain stimulation–induced reawakening and computational models, forming composite evidence that goes beyond simple functional connectivity correlation. It supports a systematic relationship between multiple anesthetic states and brain functional dynamics under the information integration index defined in the study; **this cannot be used to equate arbitrary information-theoretic measures, integrated information decomposition, scales of consciousness, and causal synaptic networks**. (Luppi et al., 2026, Nat Hum Behav)

### 8. Methodological Counterexample: Zero Mutual Information Does Not Exclude Joint Information

The XOR system above provides a standard counterexample that can be verified by exhaustive enumeration: the two single-source values `I(X;Z)` and `I(Y;Z)` are both zero, while the joint `I((X,Y);Z)` is one bit. This is not measured neural data but a **theoretical synthetic example** used to test information-analysis algorithms and interpretation schemes; if any method concludes from "both univariate MIs are zero" that their joint activity cannot encode the target, that inference should be judged flawed. (Williams & Beer, 2010, arXiv; Bertschinger et al., 2014, Entropy; Kolchinsky, 2024, Entropy)

## Relationship to Other Methods

| Adjacent method | Complementary relationship with information-theoretic analysis | Applicable scenarios and points not to be conflated |
| --- | --- | --- |
| Neural signal decoding/MVPA | MI measures information dependence; a decoder is concerned with whether the target can be read out under a given prediction rule while controlling specific error costs | Used together they can compare readable information and task-relevant prediction, but decoding accuracy is not MI |
| Population vector analysis | A population vector constructs a multicell activity or specific-direction readout, and information theory can test its statistical information about stimulus/behavior | Vector length is not automatically equal to bits, and readout success does not prove the actual neural computation route |
| Representational similarity analysis (RSA) | RSA compares representational dissimilarity matrices across conditions; MI compares statistical dependence between variables | Second-order geometric agreement and stimulus–response MI are different statistical propositions |
| Encoding models/GLM | Explicitly models how neural responses depend on external factors; MI can serve as a supplementary analysis of model predictions or residuals | Encoding goodness of fit and MI are not simply convertible, and neither alone determines causal mechanisms |
| Correlation, partial correlation, functional connectivity | Captures covariance or linear dependence; MI can express more general dependence structures | Stable estimation of general nonlinear MI requires more samples and is not necessarily better than a simple linear model matched to the task |
| Granger causality statistics | Both it and TE ask whether past signals improve prediction; there is a mathematical correspondence under Gaussian conditions | Nonparametric TE estimation and linear Granger cannot be interchanged on arbitrary data; neither equals interventional causation |
| Permutation tests and multiple-comparison correction | Provide single-test/family-wise error control that complements MI/TE point estimates | Sparse-sampling bias cannot be solved by adjusting significance thresholds alone |
| PID/PED/complex network analysis | PID and PED address different higher-order information decomposition problems; network statistics usually concern edges or overall structure | Conflating information decomposition with pairwise correlation networks or IIT's integrated information damages interpretation |
| Causal intervention/optogenetics/DBS | Information-theoretic measures describe observed dependence; intervention can test whether certain activity components are used in behavior | Mechanistic claims require identifiable manipulations, temporal order, and appropriate controls |
| [[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility\|Reproducibility]] and open science | Public disclosure of binning, estimators, sample size, variables, and conditioning sets determines whether results are verifiable | "MI is significant" is not "the result has been independently replicated" |

Main sources: (Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci; Barnett et al., 2009, Phys Rev Lett; Panzeri et al., 2017, Neuron; Timme & Lapish, 2018, eNeuro; Luppi et al., 2024, Trends Cogn Sci; Luppi et al., 2026, Nat Hum Behav)

## Related Nodes

- **Multiple comparisons correction:** error-rate control across many time points, brain regions, neurons, and directed TE edges.
- **Population vector analysis:** statistical information between high-dimensional neural activity vectors and stimulus/behavior.
- **Representational similarity analysis:** relationship between cross-condition representational geometry and information content, though the two are not equivalent measures.
- **Neural signal decoding, multivariate pattern analysis (MVPA), encoding models:** complementary tests of neural coding and readability.
- **[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reproducibility|Reproducibility]]:** sample sufficiency, binning schemes, estimator choice, stimulus priors, and cross-session validation.
- **Place cells, boundary cells, central executive network:** neural objects to which information theory may later be applied under specific hypotheses; there is currently no evidence to claim established information-theoretic conclusions on this basis.
- **Shannon entropy, mutual information, conditional mutual information, KL divergence, transfer entropy, Granger causality, partial information decomposition (PID), partial entropy decomposition (PED), redundancy, synergy, probabilistic population coding, brain network analysis, functional connectivity, consciousness science:** candidates that may develop into independent term or method nodes.

## References

**Editorial note:** In-text citations use `(Author et al., Year, Journal)`; two authors are joined with `&`, and a single author is given by surname. The bibliography includes the in-text citation, complete bibliographic identifying information, volume and pages, DOI/permanent entry, nature of evidence, and support and limitations. Ordering follows **formal publication year from earliest to latest, with alphabetical order by first author within the same year**; early theoretical preprints not formally published in a journal are marked separately; for the same author in the same year in different journals, the journal distinguishes them. Article years follow the formal journal volume and issue (for example, a 2026 paper whose DOI string contains `025` should not be mislabeled as 2025). Key information has been cross-checked against public verification entry points such as publisher, journal, PubMed, author institutional pages, or arXiv; **verifying bibliographic information/abstracts is not the same as reading every full text, auditing code, or recomputing the raw data**.

| In-text citation | Authors, year, and article title | Journal/volume/pages | DOI/permanent entry | Nature of evidence | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Shannon, 1948, Bell Syst Tech J) | Shannon CE (1948). A mathematical theory of communication | Bell Syst Tech J 27(3):379–423 | [Original entry/permanent entry](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x) | Original foundational theory paper | Defines information entropy and the communication framework; statistical information is not semantic content, conscious content, or a physiological causal mechanism |
| (Treves & Panzeri, 1995, Neural Comput) | Treves A; Panzeri S (1995). The upward bias in measures of information derived from limited data samples | Neural Comput 7(2):399–407 | [Original entry/permanent entry](https://doi.org/10.1162/neco.1995.7.2.399) | Finite-sample theory/simulation | Analyzes the upward bias of finite-sample information estimates; approximate corrections have conditions of applicability |
| (Panzeri & Treves, 1996, Network) | Panzeri S; Treves A (1996). Analytical estimates of limited sampling biases in different information measures | Network 7(1):87–107 | [Original entry/permanent entry](https://doi.org/10.1080/0954898X.1996.11978656) | Bias-correction methods paper | Gives finite-sample bias terms for several information measures; depends on regularization and approximation conditions |
| (Strong et al., 1998, Phys Rev Lett) | Strong SP; Koberle R; de Ruyter van Steveninck RR; Bialek W (1998). Entropy and information in neural spike trains | Phys Rev Lett 80(1):197–200 | [Original entry/permanent entry](https://doi.org/10.1103/PhysRevLett.80.197) | Original insect visual neuroscience experiment/analysis method | Measures spike-train information and temporal precision empirically; results are limited to the fly visual paradigm |
| (Borst & Theunissen, 1999, Nat Neurosci) | Borst A; Theunissen FE (1999). Information theory and neural coding | Nat Neurosci 2(11):947–957 | [Original entry/permanent entry](https://doi.org/10.1038/14731) | Review of neural coding methods | Discusses entropy, mutual information, and temporal coding; not a new independent primary recording |
| (Panzeri et al., 1999, Proc Biol Sci) | Panzeri S; Schultz SR; Treves A; Rolls ET (1999). Correlations and the encoding of information in the nervous system | Proc Biol Sci 266(1423):1001–1012 | [Original entry/permanent entry](https://doi.org/10.1098/rspb.1999.0736) | Mathematical derivation and neural coding methods | Analyzes the coding contribution of firing rate and correlations within short time windows; conclusions are limited by the model and time scale |
| (Schreiber, 2000, Phys Rev Lett) | Schreiber T (2000). Measuring information transfer | Phys Rev Lett 85(2):461–464 | [Original entry/permanent entry](https://doi.org/10.1103/PhysRevLett.85.461) | Original transfer entropy methods paper | Introduces a directional predictive information measure conditioned on the target's past; TE alone cannot establish causation |
| (Paninski, 2003, Neural Comput) | Paninski L (2003). Estimation of entropy and mutual information | Neural Comput 15(6):1191–1253 | [Original entry/permanent entry](https://doi.org/10.1162/089976603321780272) | Estimation theory, simulation, and examples | Points out plug-in bias and distortion of confidence intervals; no estimator is reliable for every dataset |
| (Schneidman et al., 2003, J Neurosci) | Schneidman E; Bialek W; Berry MJ II (2003). Synergy, redundancy, and independence in population codes | J Neurosci 23(37):11539–11553 | [Original entry/permanent entry](https://doi.org/10.1523/JNEUROSCI.23-37-11539.2003) | Neural population theory/empirical analysis | Distinguishes activity independence, conditional independence, and information independence; decoding loss depends on the specific readout |
| (Kraskov et al., 2004, Phys Rev E) | Kraskov A; Stögbauer H; Grassberger P (2004). Estimating mutual information | Phys Rev E 69(6):066138 | [Original entry/permanent entry](https://doi.org/10.1103/PhysRevE.69.066138) | Continuous-variable estimation methods and simulation | KSG k-nearest-neighbor mutual information estimation; high-dimensional, sparse, and nonstationary data remain difficult; a formal erratum exists |
| (Nemenman et al., 2004, Phys Rev E) | Nemenman I; Bialek W; de Ruyter van Steveninck R (2004). Entropy and information in neural spike trains: Progress on the sampling problem | Phys Rev E 69(5):056111 | [Original entry/permanent entry](https://doi.org/10.1103/PhysRevE.69.056111) | Bayesian estimation methods with simulation/empirical data | Proposes an entropy estimation scheme for undersampled regimes; priors and sample coverage still require diagnosis |
| (Panzeri et al., 2007, J Neurophysiol) | Panzeri S; Senatore R; Montemurro MA; Petersen RS (2007). Correcting for the sampling bias problem in spike train information measures | J Neurophysiol 98(3):1064–1072 | [Original entry/permanent entry](https://doi.org/10.1152/jn.00559.2007) | Comparison of bias-correction methods | Introduces choices of finite-sample corrections; bias correction does not mean estimation variance disappears |
| (Montemurro et al., 2008, Curr Biol) | Montemurro MA; Rasch MJ; Murayama Y; Logothetis NK; Panzeri S (2008). Phase-of-firing coding of natural visual stimuli in primary visual cortex | Curr Biol 18(5):375–380 | [Original entry/permanent entry](https://doi.org/10.1016/j.cub.2008.02.023) | Primary recordings in anesthetized macaque V1 | Spikes tagged by low-frequency LFP phase carry additional stimulus information; limited by the stimulus and anesthesia paradigm |
| (Barnett et al., 2009, Phys Rev Lett) | Barnett L; Barrett AB; Seth AK (2009). Granger causality and transfer entropy are equivalent for Gaussian variables | Phys Rev Lett 103(23):238701 | [Original entry/permanent entry](https://doi.org/10.1103/PhysRevLett.103.238701) | Statistical theory proof | Under Gaussian variables TE corresponds to the Granger causality statistic; not equivalent to interventional causation |
| (Kayser et al., 2009, Neuron) | Kayser C; Montemurro MA; Logothetis NK; Panzeri S (2009). Spike-phase coding boosts and stabilizes information carried by spatial and temporal spike patterns | Neuron 61(4):597–608 | [Original entry/permanent entry](https://doi.org/10.1016/j.neuron.2009.01.008) | Primary experiment in awake animal auditory cortex | Phase and firing patterns jointly carry natural sound information; the effect depends on task and sampling conditions |
| (Magri et al., 2009, BMC Neurosci) | Magri C; Whittingstall K; Singh V; Logothetis NK; Panzeri S (2009). A toolbox for the fast information analysis of multiple-site LFP, EEG and spike train recordings | BMC Neurosci 10:81 | [Original entry/permanent entry](https://doi.org/10.1186/1471-2202-10-81) | Neural information analysis software/tutorial | Implements multimodal information estimation and bias handling; tools cannot replace a validated experimental design |
| (Quian Quiroga & Panzeri, 2009, Nat Rev Neurosci) | Quian Quiroga R; Panzeri S (2009). Extracting information from neuronal populations: information theory and decoding approaches | Nat Rev Neurosci 10(3):173–185 | [Original entry/permanent entry](https://doi.org/10.1038/nrn2578) | Integrated review of information theory and decoding | Distinguishes total encoded information from readout by a specific decoder; a review is not an independent replication |
| (Panzeri et al., 2010, Trends Neurosci) | Panzeri S; Brunel N; Logothetis NK; Kayser C (2010). Sensory neural codes using multiplexed temporal scales | Trends Neurosci 33(3):111–120 | [Original entry/permanent entry](https://doi.org/10.1016/j.tins.2009.12.001) | Review of temporal multiplexing | Summarizes the coexistence of rate, timing, and phase information; conclusions from different brain regions are not directly equivalent |
| (Williams & Beer, 2010, arXiv) | Williams PL; Beer RD (2010). Nonnegative decomposition of multivariate information | arXiv arXiv:1004.2515 | [Original entry/permanent entry](https://arxiv.org/abs/1004.2515) | Theoretical preprint (not treated as a formal journal article) | Proposes an early PID/redundancy lattice framework; the redundancy definition is not unique and this source is a preprint |
| (Lindner et al., 2011, BMC Neurosci) | Lindner M; Vicente R; Priesemann V; Wibral M (2011). TRENTOOL: a Matlab open source toolbox to analyse information flow in time series data with transfer entropy | BMC Neurosci 12:119 | [Original entry/permanent entry](https://doi.org/10.1186/1471-2202-12-119) | Software method and validation framework | Implements TE and nonparametric tests; algorithm output is not evidence of causal wiring |
| (Vicente et al., 2011, J Comput Neurosci) | Vicente R; Wibral M; Lindner M; Pipa G (2011). Transfer entropy—a model-free measure of effective connectivity for the neurosciences | J Comput Neurosci 30(1):45–67 | [Original entry/permanent entry](https://doi.org/10.1007/s10827-010-0262-3) | Neural information flow methods paper/simulation | Discusses TE for detecting directed dependence; latent variables, common causes, and measurement mixing can still mislead |
| (Bertschinger et al., 2014, Entropy) | Bertschinger N; Rauh J; Olbrich E; Jost J; Ay N (2014). Quantifying unique information | Entropy 16(4):2161–2183 | [Original entry/permanent entry](https://doi.org/10.3390/e16042161) | Mathematical definition and comparison of PID | Proposes one unique/shared information scheme; PID axioms and solutions are not fully unified |
| (Lizier, 2014, Front Robot AI) | Lizier JT (2014). JIDT: An information-theoretic toolkit for studying the dynamics of complex systems | Front Robot AI 1:11 | [Original entry/permanent entry](https://doi.org/10.3389/frobt.2014.00011) | Software and dynamical information analysis methods | JIDT implements several estimators; version, embedding dimension, and null model must be specified |
| (Ince, 2017, Entropy) | Ince RAA (2017). Measuring multivariate redundant information with pointwise common change in surprisal | Entropy 19(7):318 | [Original entry/permanent entry](https://doi.org/10.3390/e19070318) | Definition and simulation of PID redundancy estimation | Proposes a redundancy definition different from earlier frameworks; conclusions depend on the PID choice |
| (Ince et al., 2017, Hum Brain Mapp) | Ince RAA; Giordano BL; Kayser C; Rousselet GA; Gross J; Schyns PG (2017). A statistical framework for neuroimaging data analysis based on mutual information estimated via a gaussian copula | Hum Brain Mapp 38(3):1541–1573 | [Original entry/permanent entry](https://doi.org/10.1002/hbm.23471) | Estimation method with empirical neuroimaging examples | The Gaussian copula approximation can unify continuous and discrete analyses; it is not unbiased for arbitrary data |
| (Panzeri et al., 2017, Neuron) | Panzeri S; Harvey CD; Piasini E; Latham PE; Fellin T (2017). Cracking the neural code for sensory perception by combining statistics, intervention, and behavior | Neuron 93(3):491–507 | [Original entry/permanent entry](https://doi.org/10.1016/j.neuron.2016.12.036) | Methodological perspective review | Proposes combining neural information, behavior, and intervention; correlated coding is not causal use by behavior |
| (Timme & Lapish, 2018, eNeuro) | Timme NM; Lapish C (2018). A tutorial for information theory in neuroscience | eNeuro 5(3):ENEURO.0052-18.2018 | [Original entry/permanent entry](https://doi.org/10.1523/ENEURO.0052-18.2018) | Systematic tutorial/model demonstration | Covers entropy, mutual information, TE, PID, and bias; examples are not independent causal validation |
| (Wollstadt et al., 2019, J Open Source Softw) | Wollstadt P; Lizier JT; Vicente R; Finn C; Martinez-Zarzuela M; Mediano P; Novelli L; Wibral M (2019). IDTxl: The Information Dynamics Toolkit xl: a Python package for the efficient analysis of multivariate information dynamics in networks | J Open Source Softw 4(34):1081 | [Original entry/permanent entry](https://doi.org/10.21105/joss.01081) | Open-source software method | Provides multivariate TE and other network analyses; conditioning sets, permutations, and software version determine credibility |
| (Newman et al., 2022, Entropy) | Newman EL; Varley TF; Parakkattu VK; Sherrill SP; Beggs JM (2022). Revealing the dynamics of neural information processing with multivariate information decomposition | Entropy 24(7):930 | [Original entry/permanent entry](https://doi.org/10.3390/e24070930) | PID review/methodological explanation | Organizes evidence on higher-order redundancy and synergy; depends on the decomposition definition used |
| (Varley et al., 2023, PNAS) | Varley TF; Pope M; Puxeddu MG; Faskowitz J; Sporns O (2023). Partial entropy decomposition reveals higher-order information structures in human brain activity | PNAS 120(30):e2300888120 | [Original entry/permanent entry](https://doi.org/10.1073/pnas.2300888120) | Primary analysis of human fMRI network data | Finds higher-order statistical dependence structure; PED and PID have different targets, and inference is based on observed fMRI |
| (Kolchinsky, 2024, Entropy) | Kolchinsky A (2024). Partial information decomposition: redundancy as information bottleneck | Entropy 26(7):546 | [Original entry/permanent entry](https://doi.org/10.3390/e26070546) | New theoretical PID definition | Frames redundancy as an information bottleneck problem; does not prove that one PID definition is uniformly accepted |
| (Luppi et al., 2024, Trends Cogn Sci) | Luppi AI; Rosas FE; Mediano PAM; Menon DK; Stamatakis EA (2024). Information decomposition and the informational architecture of the brain | Trends Cogn Sci 28(4):352–368 | [Original entry/permanent entry](https://doi.org/10.1016/j.tics.2023.11.005) | Integrated review of methods and brain networks | Discusses redundancy and synergy in brain functional integration; a review cannot independently establish causal mechanisms of consciousness |
| (Luppi et al., 2026, Nat Hum Behav) | Luppi AI; Uhrig L; Tasserie J; Mediano PAM; et al. (2026). Convergent transcriptomic and connectomic controllers of information integration and its anaesthetic breakdown across mammalian brains | Nat Hum Behav 10(4):777–802 | [Original entry/permanent entry](https://doi.org/10.1038/s41562-025-02381-5) | Primary study across species using imaging, anesthesia, DBS, and computational modeling | Multiple anesthetics and integration indices change, with macaque thalamic stimulation evidence; must not be generalized to claim information decomposition can independently prove consciousness or causal pathways |

4. **Preprints and recent studies:** Williams & Beer (2010, arXiv) are explicitly listed as a theoretical preprint and must not be treated as a journal peer-reviewed independent replication. The cross-species results of Luppi et al. (2026) should be treated as recent applied research and must not be miswritten as a final consensus on consciousness and integrated information.
