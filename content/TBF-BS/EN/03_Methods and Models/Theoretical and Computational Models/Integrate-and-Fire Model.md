---
publish: true
type: method
title: "Integrate-and-Fire Model"
axis: Methods and Models
category: "Theoretical and Computational Models"
core: false
description: "Integrate-and-fire models describe neuronal firing times and population dynamics at low cost through rules such as membrane-potential integration, leak, threshold triggering, and reset, but do not directly reproduce the ionic-channel processes of the action potential."
aliases:
  - "Integrate-and-Fire Model"
  - "Integrate-and-Fire model"
  - "IF model"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Integrate-and-Fire Model

> **One-sentence introduction:** Integrate-and-fire (IF) models use simplified membrane-potential dynamics and an event rule of "fire at threshold, then reset" to study how inputs are transformed into neuronal spikes and how these spikes give rise to network behavior; they are a family of **effective computational models**, not complete molecular models of the action potential. (Abbott, 1999, Brain Res Bull; Burkitt, 2006a, Biol Cybern)

## Quick Understanding

One can imagine a neuron as **a water container with a slow leak**: excitatory input raises the "water level," inhibitory input lowers it or changes the leak rate; when the membrane potential exceeds threshold, the model registers a spike event and resets the state. The "container" is only a metaphor: the dendrites, conductances, ion channels, and axon initial segment of real neurons have complex structure and cannot be fully replaced by a single water level. (Lapicque, 1907, J Physiol Pathol Gen; Lapicque, 2007, Biol Cybern; Brette, 2013, PLoS Comput Biol)

The most common **leaky integrate-and-fire model** (LIF) lets the membrane potential relax toward an equilibrium value between spikes, forming a combination of linear filtering and threshold triggering. IF is a **model family** and LIF is its basic member; the two should not be treated as strict synonyms. It is often used to understand stimulus–firing transformations, spike variability, excitation–inhibition balance, asynchronous activity, and large spiking neural networks. (Stein, 1965, Biophys J; van Vreeswijk & Sompolinsky, 1996, Science; Brunel, 2000, J Comput Neurosci)

Reading map:

| Question | How IF models can be used to study it | Conclusions that cannot be drawn directly |
| --- | --- | --- |
| Why does the same current sometimes produce a spike and sometimes not? | Analyze leakage, threshold, noise, and refractory period | The ion-channel type cannot be determined by fitting alone |
| Why do some cells show frequency adaptation? | Add an adapting current or dynamic threshold to LIF (AdEx, GLIF) | An "adapting current" in parameters is not equal to a specific single ionic current |
| Why do networks show irregular firing or oscillations? | Adjust E/I, connection strength, and delays and analyze states | A model having a certain dynamics does not mean the brain must contain the same mechanism |
| Which model best fits experimental data? | Compare spike times, membrane potential, and firing statistics on independent stimuli | A single fit score does not mean the model is globally correct |

## Principles and Operational Workflow

### 1. Quantities Modeled and Basic Assumptions

The classic LIF uses an **equivalent membrane potential** $V(t)$ (in V or mV) as its main state variable:

$$
C_m\frac{dV}{dt}=-g_L(V-E_L)+I_{\mathrm{ext}}(t)+I_{\mathrm{syn}}(t).
$$

- $C_m$: equivalent membrane capacitance (F), $g_L$: leak conductance (S), $E_L$: leak reversal potential, $\tau_m=C_m/g_L$: membrane time constant.
- $I_{\mathrm{ext}}$: injected external current; $I_{\mathrm{syn}}$: equivalent synaptic current. **This equation uses the convention that inward depolarizing current is positive.**
- When $V(t^-)$ reaches the threshold $V_{\mathrm{th}}$ from below, the spike time $t_{\mathrm{spk}}$ is recorded and $V(t^+)=V_r$ is set; an absolute refractory period $t_{\mathrm{ref}}$ may be added according to the protocol, during which the membrane potential is held fixed and triggering is paused. This is an artificially constructed **event rule**, not an explicit calculation of Na⁺ or K⁺ channel opening. (Burkitt, 2006a, Biol Cybern; Gerstner et al., 2014, Cambridge UP)

For a constant net input $I$, during intervals without spikes:

$$
V_\infty=E_L+\frac{I}{g_L},\qquad
V(t)=V_\infty+[V(0)-V_\infty]e^{-t/\tau_m}.
$$

Starting from the reset potential $V_r<V_{\mathrm{th}}$, re-crossing threshold in finite time occurs only if $V_\infty>V_{\mathrm{th}}$; the interspike interval (excluding the refractory period) is:

$$
T_{\mathrm{ISI}}=\tau_m\ln\!\left(\frac{V_\infty-V_r}{V_\infty-V_{\mathrm{th}}}\right),
\quad
f(I)=\frac{1}{T_{\mathrm{ISI}}+t_{\mathrm{ref}}}.
$$

If $V_\infty\leq V_{\mathrm{th}}$, no sustained firing occurs in this **deterministic, constant-current, subthreshold-start** case; equality only means asymptotic approach to threshold over infinite time and should not be rounded up to a threshold crossing. This conclusion does not apply to all IF variants with added noise, spiky background input, or dynamic thresholds. (Siegert, 1951, Phys Rev; Burkitt, 2006a, Biol Cybern)

**Reproducible example (teaching parameters, not universal physiological constants):** Let $C_m=200\ \mathrm{pF}$, $g_L=10\ \mathrm{nS}$, $E_L=-70\ \mathrm{mV}$, $V_r=-65\ \mathrm{mV}$, $V_{\mathrm{th}}=-50\ \mathrm{mV}$, $t_{\mathrm{ref}}=2\ \mathrm{ms}$. Then $\tau_m=20\ \mathrm{ms}$; the constant-current threshold $I_\mathrm{crit}=g_L(V_{\mathrm{th}}-E_L)=200\ \mathrm{pA}$. With input $300\ \mathrm{pA}$, $V_\infty=-40\ \mathrm{mV}$, $T_{\mathrm{ISI}}\approx18.326\ \mathrm{ms}$, and firing rate approximately $49.20\ \mathrm{Hz}$. Substituting back into the exponential solution returns $-50\ \mathrm{mV}$ at $t=T_{\mathrm{ISI}}$, which can serve as a program unit test.

### 2. Synaptic Input, Current Noise, and First-Passage Time

**Current-type synapses** often represent each spike as a superposition of current kernels; **conductance-type synapses** are often written as:

$$
I_{\mathrm{syn}}(t)=\sum_k g_k(t)\,[E_k-V(t)].
$$

Conductance not only drives the membrane potential but also changes total conductance and the effective time constant, so it cannot be simply replaced by a fixed excitatory/inhibitory voltage increment. Some studies use Poisson events, diffusion approximations, or colored noise to examine first-crossing waiting times, firing rates, and coefficients of variation; results change with noise statistics, synaptic time constants, and model threshold rules. (Stein, 1965, Biophys J; Brunel & Latham, 2003, Neural Comput; Burkitt, 2006b, Biol Cybern)

For random input, the problem often becomes a **first-passage time** problem or a Fokker–Planck equation; even with the correct ISI distribution, one cannot uniquely recover the activity of each real synapse or each channel type from it. (Siegert, 1951, Phys Rev; Burkitt, 2006b, Biol Cybern)

### 3. From LIF to Several Common Variants

| Variant | Key change | Better suited for studying | Main limitation |
| --- | --- | --- | --- |
| Perfect (non-leaky) IF | Ignores leakage, approximates direct integration | Idealized temporal integration | Unrealistic persistent memory and return to rest |
| LIF | Linear leak, fixed threshold and reset | Baseline firing, fast network simulation | Hard to fully describe frequency adaptation, bursting, and spike onset |
| QIF (Quadratic IF) | Quadratic dynamics near threshold, e.g. $\tau\dot v=v^2+\eta$ (dimensionless form) | Type I excitability near threshold and phase theory | Need to specify firing/reset convention; not automatically suited to all cells |
| EIF (Exponential IF) | Adds an exponential voltage term near firing | Spike onset and fast input responses | Threshold rise shape determined by effective parameters |
| AdEx | EIF plus a slow adaptation variable | Regular firing, adaptation, and some bursting patterns | Extra parameters and reset rules require fitting |
| GLIF/GIF | Dynamic threshold, after-spike currents, and history effects | Experimental fitting and classification of different cell types | Increased complexity may overfit |
| Stochastic IF | Adds a specified noise process and random events | Variability, distributions, noise dependence | Unexplained residual cannot automatically be treated as intrinsic noise |

These names cover different mathematical traditions: QIF's near-threshold form, EIF's voltage nonlinearity, AdEx's continuous slow variable, and GLIF's spiking-history rules are not mutually equivalent. The Izhikevich model is a related low-dimensional threshold–reset spiking model, with a parametric form distinct from standard LIF. (Ermentrout, 1996, Neural Comput; Brunel & Latham, 2003, Neural Comput; Fourcaud-Trocmé et al., 2003, J Neurosci; Izhikevich, 2003, IEEE Trans Neural Netw; Mihalas & Niebur, 2009, Neural Comput)

A common form of AdEx is:

$$
\begin{aligned}
C_m\dot V&=-g_L(V-E_L)+g_L\Delta_T e^{(V-V_T)/\Delta_T}-w+I_{\mathrm{ext}}+I_{\mathrm{syn}},\\
\tau_w\dot w&=a(V-E_L)-w.
\end{aligned}
$$

When $V$ reaches the high-voltage cutoff $V_{\mathrm{cut}}$ set in the implementation, a spike is recorded and $V\leftarrow V_r,\ w\leftarrow w+b$ is applied. **$V_T$ is the onset-potential parameter of the exponential term and need not equal the recorded-spike cutoff $V_{\mathrm{cut}}$**; these effective parameters should be interpreted together with the fitting protocol. (Brette & Gerstner, 2005, J Neurophysiol; Touboul & Brette, 2008, Biol Cybern; Naud et al., 2008, Biol Cybern)

### 4. Workflow for Linking Modeling to Experimental Data

1. **Fix the question and model level.** If the goal is spike timing, population states, or large-scale network computation, IF/GLIF may be appropriate; if the goal is ion channels, axon initial segment, or dendritic integration, consider HH and multicompartment models. (Brette, 2013, PLoS Comput Biol; Billeh et al., 2020, Neuron)
2. **Measure and preprocess.** Obtain injected current, membrane potential, spike times, stimulus repetitions, and recording metadata from current clamp; note temperature, sampling rate, bridge balance, series resistance, and spike-detection criteria.
3. **Build the simplest baseline.** First estimate resting potential, effective $\tau_m$, resistance/capacitance, and fixed threshold, check subthreshold traces, and avoid overly complex models from the start. (Rauch et al., 2003, J Neurophysiol; Mensi et al., 2012, J Neurophysiol)
4. **Diagnose where the baseline fails.** If adaptation, spike-history effects, or nonlinear onset appear, then compare EIF, AdEx, and GIF/GLIF; dynamic I–V is one route to low-dimensional effective models. (Badel et al., 2008, Biol Cybern; Rossant et al., 2010, Front Neuroinform)
5. **Separate training and test.** Fit parameters on a subset of stimuli and test on unseen noise seeds, amplitudes, temporal structures, and different recording repetitions; report multi-objective results for spikes, subthreshold voltage, and firing rate. (Jolivet et al., 2008, J Neurosci Methods; Pozzorini et al., 2015, PLoS Comput Biol)
6. **Compare parameters, computational cost, and mechanistic scope.** Run sensitivity analyses over optimization initial values, parameter bounds, model complexity, compute budget, and code version; show failure cases rather than only the best fit. (Gerstner & Naud, 2009, Science; Mohácsi et al., 2024, PLoS Comput Biol)

### 5. Numerical Solution and Reproducible Simulation

For constant (or piecewise-constant within each step) **current-type** input, the exact subthreshold LIF update can be used:

$$
V_{n+1}=V_\infty+(V_n-V_\infty)\exp(-\Delta t/\tau_m).
$$

Another common scheme is the Euler update $\Delta V=(\Delta t/C_m)[-g_L(V-E_L)+I]$; but too large a time step shifts spike times, misses near-threshold details, and affects plasticity results sensitive to firing timing. The threshold comparison, across-threshold interpolation, reset order, refractory-period holding rules, synaptic update order, delays, and random-number seeds should all be specified. Exact subthreshold updating does not automatically make all event times, dynamic conductances, and coupled systems exact. (Rotter & Diesmann, 1999, Biol Cybern; Brette, 2006, Neural Comput; Brette et al., 2007, J Comput Neurosci)

Common software includes Brian/Brian 2, NEST-like platforms, and simulation environments that implement point neurons and multicompartment models; the software **does not determine the scientific conclusion**—reproducibility comes from simultaneous disclosure of equations, parameters, versions, random processes, event scheduling, and data. (Goodman & Brette, 2008, Front Neuroinform; Stimberg et al., 2019, eLife)

## What Can and Cannot Be Answered?

| Evidence level | What can reasonably be answered | What cannot be claimed on this basis alone |
| --- | --- | --- |
| Equation derivation | Thresholds, ISI, $f$–$I$, stability, and noise first-passage times under a given set of assumptions | That brain neurons necessarily use this mathematical rule |
| Cellular electrophysiology + fitting | How accurately the model predicts spikes and subthreshold membrane potential under a specified current protocol | That a fitted parameter is the measured conductance of a specific channel |
| Population/network simulation | Which connectivities and E/I combinations can generate asynchronous, oscillatory, or delayed activity | That a single network structure is the unique mechanism of a real brain region |
| Cross-model comparison | When simplified models suffice to reproduce certain output statistics | That point models are fully equivalent to real dendrites and ionic dynamics |
| Specific computational equivalence | IF can approximate or equivalently implement a certain algorithm under specific input distributions | That real neurons therefore generally encode information with that algorithm |

**Main boundaries:**

- **Equivalent fitting is not mechanism identification.** Multiple threshold, adaptation, and filtering mechanisms can give similar spike trains; parameters can be affected by stimulus protocols and objective functions. High predictive power is task-relevant evidence, not evidence of a unique physiological mechanism. (Badel et al., 2008, Biol Cybern; Mensi et al., 2012, J Neurophysiol; Pozzorini et al., 2015, PLoS Comput Biol)
- **Threshold need not be fixed.** The axon initial segment, trans-compartmental currents, and rapid onset can change the observed threshold and spike initiation; a single-compartment fixed threshold is only a conditional approximation. (Naundorf et al., 2006, Nature; Brette, 2013, PLoS Comput Biol)
- **Neurons are not the only determinants of network dynamics.** The same LIF units can form different network states under different connectivity, noise, and delays; theoretical realizability differs from mechanistic necessity. (Amit & Brunel, 1997, Cereb Cortex; Brunel, 2000, J Comput Neurosci; Renart et al., 2010, Science)
- **A theory "being like an algorithm" is not biological causal evidence.** LIF can be mathematically linked to online change-point detection under restricted compound Poisson input; independent physiological experiments are still needed to test its general applicability. (Mani et al., 2025, Neural Comput)

## Spatial and Temporal Scales and Applicable Subjects

| Dimension | Typical range/prerequisite | Points to note |
| --- | --- | --- |
| Space | The simplest model is a single equivalent point neuron; can be extended to multicompartment/multi-unit networks | Dendritic branches, axon initial segment, and local dendritic computation are lost by default |
| Time | Usually millisecond-scale membrane-potential changes and spike events; adaptation variables can span longer times | A single time constant cannot cover all physiological processes |
| Input | Injected current, synthetic Poisson spikes, fluctuating current or conductance stimuli | Constant-current fitting does not automatically guarantee transfer to dynamic synaptic input |
| Recorded subjects | Somatic current-clamp membrane potential, repeated-stimulus spike trains | Recording conditions, cell type, and animal species must be specified |
| Output | Spike times, rates, ISI/CV, synchronization/correlation, network oscillations, and delayed-period states | Does not output reliable action-potential waveforms, ion concentrations, or synaptic currents at every location |
| Computation | Usually lighter than complex multicompartment models, suitable for large numbers of units | Cost still varies with synapses, events, accuracy requirements, and implementation |

Fitting ability observed under somatic current injection may not transfer directly to real synaptic inputs distributed over complex dendrites; questions about local potentials, active dendritic mechanisms, or action-potential initiation sites require spatial and conductance mechanisms. (Rauch et al., 2003, J Neurophysiol; Brette, 2013, PLoS Comput Biol)

The 2023–2024 A-GLIF studies targeting hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1|CA1]] show that rules optimized for constant input can be further extended to better handle time-varying input; simulation validation and independent in vivo neural-mechanism validation should be described separately. (Marasco et al., 2023, Bull Math Biol; Marasco et al., 2024, Math Biosci)

## Quality Control and Typical Artifacts

### Minimal Reproducibility Checklist

| Check item | Recommended practice | Common pitfalls |
| --- | --- | --- |
| Units and signs | Explicitly state pA, nS, pF, mV, ms, and the positive direction of current | Confusing mV/V or ms/s causes order-of-magnitude errors |
| Threshold logic | Check the $V=V_{\mathrm{th}}$ criterion and across-threshold interpolation | A crossing in one step treated as firing only at the end of the whole step |
| Reset and refractory period | Specify whether the potential is clamped, firing is merely inhibited, or integration continues | Different implementations may differ even with identically named parameters |
| Time-step convergence | Compare spike times, $f$–$I$, and network statistics across multiple $\Delta t$ | Reporting only one sampling rate and mistaking discretization error for biological variability |
| Random input | State Poisson/OU, correlation time, input independence, and seed | Arbitrarily changing diffusion strength with an incorrect noise-amplitude scaling |
| Separate training/test | Test unseen currents, fluctuation timescales, and recording repetitions | Fitting and evaluating on the same noise realization causes data leakage |
| Parameter recovery | Check different initial values and fitting methods; report confidence/identifiability intervals | Similar outputs from multiple parameter sets interpreted as a unique mechanism |
| Multi-objective scoring | Report spike coincidence, subthreshold error, firing rate, and adaptation together | Reporting only mean squared error or spike count masks key failures |
| Network robustness | Vary random seeds, connectivity realizations, network size, and time delays | Interpreting finite-size or single-connectivity samples as universal laws |
| Reproduction materials | Save equations, source code, environment versions, parameters, figures, and original test sets | Treating the software name as proof of reproducibility |

These checks are consistent with classic simulation-accuracy comparisons, unified benchmarks, and parameter-fitting methods, but are not a "certification standard" that can guarantee any network model is truly valid. (Brette et al., 2007, J Comput Neurosci; Jolivet et al., 2008, J Neurosci Methods; Rossant et al., 2010, Front Neuroinform; Mohácsi et al., 2024, PLoS Comput Biol)

### Typical Failure Cases and Counterexamples

1. **A fixed threshold cannot explain responses to rapidly fluctuating input.** The effect of spike-initiation mechanisms on temporal modulation can cause systematic bias in a simple LIF at high input frequencies or on onset curves. (Fourcaud-Trocmé et al., 2003, J Neurosci; Naundorf et al., 2006, Nature)
2. **Adding parameters does not guarantee better test performance.** On the same cell dataset, different GLIF mechanisms improve different prediction dimensions; some extra mechanisms do not independently improve firing prediction. (Teeter et al., 2018, Nat Commun)
3. **Constant-current training does not automatically transfer to complex input.** More recent A-GLIF studies introduced stimulus-dependent rules for this failure mode, but their applicable boundaries remain within their data, control models, and cell types. (Marasco et al., 2024, Math Biosci)
4. **Mistaking theoretical network patterns for experimental causal conclusions.** "The model can produce an asynchronous state / epileptiform firing" only means the corresponding output can be produced under the assumed conditions; pathological mechanisms still require cross-method validation. (Renart et al., 2010, Science; Depannemaecker et al., 2025, J Comput Neurosci)
5. **Mean-field approximations miss within-population heterogeneity.** AdEx populations can be approximated by low-dimensional mean fields, but their theoretical applicability must be checked against network structure, distributions, and dynamical states. (Kusch et al., 2025, Neural Comput)

## Representative Experiments or Applications

| Research line | Representative studies | Evidence obtained | Limitations that must be retained |
| --- | --- | --- | --- |
| Historical electrical-excitation models | (Lapicque, 1907, J Physiol Pathol Gen; Abbott, 1999, Brain Res Bull) | Historical mathematical framework for excitation threshold and temporal integration | Do not describe early threshold models as already possessing all modern LIF reset mechanisms |
| Spike-timing reproducibility | (Mainen & Sejnowski, 1995, Science) | Time-varying input can trigger highly reproducible spike times | The result does not specify a unique IF parametric model |
| Cortical cells with noisy input | (Rauch et al., 2003, J Neurophysiol) | IF can approximate the output of some cortical cells under in-vivo-like random currents | Limited to the cells and current protocols studied |
| Initiation mechanisms and firing diversity | (Brette & Gerstner, 2005, J Neurophysiol; Naud et al., 2008, Biol Cybern) | AdEx describes complex firing patterns with few state variables | Not equivalent to measured ion channels |
| Automatic characterization of cell types | (Mensi et al., 2012, J Neurophysiol; Pozzorini et al., 2015, PLoS Comput Biol; Teeter et al., 2018, Nat Commun) | GIF/GLIF parameters and spike recordings can be used to model and distinguish neuronal types | Classification performance depends on training sets/test stimuli |
| Balanced networks and working memory | (van Vreeswijk & Sompolinsky, 1996, Science; Amit & Brunel, 1997, Cereb Cortex; Brunel, 2000, J Comput Neurosci) | Models can construct irregular firing, attractors, and network states | These are realizability/parameter-dependent results, not the unique explanation of circuits |
| Multiscale cortical models | (Billeh et al., 2020, Neuron) | Under the same network connectivity, point-neuron and detailed-neuron population outputs can be compared | Partial output approximation does not prove all microscopic mechanisms agree |
| Hippocampal cells and dynamic synaptic input | (Marasco et al., 2023, Bull Math Biol; Marasco et al., 2024, Math Biosci) | A-GLIF improvements for constant and fluctuating [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] stimuli | Extrapolation to complex real in vivo input still needs independent validation |
| 2025 theoretical frontiers | (Kusch et al., 2025, Neural Comput; Mani et al., 2025, Neural Comput) | Network mean-field and change-point-detection mathematical frameworks for specific inputs | Neither is a causal experiment directly proving that animals use these algorithms |

This node does not rewrite **"simulating and reproducing a population state"** into **"specific cells or pathways have been proven to cause that state"**; extrapolation across scales and cell types requires independent recording and intervention evidence. (Brunel, 2000, J Comput Neurosci; Billeh et al., 2020, Neuron)

## Relationships with Other Methods

| Adjacent model/method | Relationship to the integrate-and-fire model | When complementary |
| --- | --- | --- |
| Hodgkin–Huxley model | IF compresses ion-channel dynamics into threshold events; HH explicitly describes voltage-dependent conductances | Use HH for action-potential waveforms, channel mechanisms, or ionic currents |
| Multicompartment and cable models | Point models aggregate spatial inputs; multicompartment models retain branches and local potentials | Dendritic integration, axon initial segment, and spatial clamp problems |
| Spiking neural networks (SNN) | IF/LIF is a common **single-neuron building block** of SNNs; an SNN is a system of multiple units and their connections | Large-scale information processing, temporal coding, and learning systems |
| Spike-timing-dependent plasticity (STDP) | IF determines firing times; STDP can convert these times into synaptic weight updates | Analyzing the firing–learning loop; STDP should not be regarded as built into LIF |
| Continuous attractor networks (CAN) | IF units can be connected into continuous attractors, but CAN describes network manifolds and recurrent dynamics | Mechanistic modeling of population representations, path integration, and delay memory |
| Reinforcement learning models (RL) | RL reward and value updates and IF membrane-potential equations belong to different algorithmic levels | How reward signals affect plasticity in spiking networks |
| Point-process / GLM | Can directly fit history-dependent firing probabilities, while IF explicitly retains membrane-potential state | Whether the main goal is predicting statistics or explaining subthreshold integration |
| Simulation platforms such as Brian 2 | Tools for executing IF/AdEx/SNN equations, not an independent model class | After fixing equations, compare solution accuracy and resource use |

Which model to use is determined by **the observable to be explained and the required mechanistic granularity**, not by "the more complex the better." Different experiments and network studies also show that point models and detailed models may be close on some statistical outputs but cannot be interchanged in their explanations of currents, spatial voltage distributions, and spike-initiation mechanisms. (Gerstner & Naud, 2009, Science; Brette, 2013, PLoS Comput Biol; Billeh et al., 2020, Neuron)

## Related Nodes

- **Same-axis candidates:** Hodgkin-Huxley model, spiking neural network, spike-timing-dependent plasticity, continuous attractor network, reinforcement learning model.
- **Suggested future splits:** Leaky integrate-and-fire model (LIF), exponential integrate-and-fire model (EIF), adaptive exponential integrate-and-fire model (AdEx), generalized integrate-and-fire model (GLIF/GIF), quadratic integrate-and-fire model (QIF), first-passage-time model, point processes and neural coding, parameter identifiability.
- **Cross-axis candidates:** Membrane time constant, action potential, excitation–inhibition balance, neuronal firing adaptation, dendritic computation, axon initial segment, reproducibility.

## References

**Compilation note:** The main text consistently uses `(author, year, journal abbreviation)`; two papers by the same author in the same year are distinguished by `a/b`; for two authors, both surnames are retained. The table distinguishes **original experiments, model/mathematical theory, method evaluations, reviews, software, and historical literature**, and notes the applicable boundary of each source. The references are a research-oriented **representative selection**, not a systematic literature review. The 2007 Lapicque record is a modern translation of the 1907 paper; the translation year must not be taken as the year the model was originally proposed.

| In-text citation | Authors and paper title | Journal / volume/pages | DOI/permanent link | Source type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Lapicque, 1907, J Physiol Pathol Gen)` | Lapicque L. _Recherches quantitatives sur l'excitation électrique des nerfs traitée comme une polarisation_ | J Physiol Pathol Gen 9:620–635 (1907) | [Historical original](https://fr.wikisource.org/wiki/Recherches_quantitatives_sur_l%27excitation_%C3%A9lectrique_des_nerfs_trait%C3%A9e_comme_une_polarisation) | Historical original paper | Historical source of electrical excitation and time-constant ideas; not a modern complete LIF software implementation; no DOI in the original, so a digitized original entry is provided |
| `(Abbott, 1999, Brain Res Bull)` | Abbott LF. _Lapicque's introduction of the integrate-and-fire model neuron (1907)_ | Brain Res Bull 50:303–304 (1999) | [10.1016/S0361-9230(99)00161-6](https://doi.org/10.1016/S0361-9230\(99\)00161-6) | Historical review | Explained the relationship between Lapicque and the IF model; a later historical interpretation rather than a new experiment |
| `(Lapicque, 2007, Biol Cybern)` | Lapicque L. _Quantitative investigations of electrical nerve excitation treated as polarization_ (translated by Brunel and van Rossum) | Biol Cybern 97:341–349 (2007; original 1907) | [10.1007/s00422-007-0189-6](https://doi.org/10.1007/s00422-007-0189-6) | Translated historical literature | Can be used to check the early model text; the publication year is the translation year and must not be misreported as the model being proposed in 2007 |
| `(Siegert, 1951, Phys Rev)` | Siegert AJF. _On the First Passage Time Probability Problem_ | Phys Rev 81:617–623 (1951) | [10.1103/PhysRev.81.617](https://doi.org/10.1103/PhysRev.81.617) | Mathematical theory | An important source of first-passage-time tools; not a neuron experiment |
| `(Stein, 1965, Biophys J)` | Stein RB. _A Theoretical Analysis of Neuronal Variability_ | Biophys J 5:173–194 (1965) | [10.1016/S0006-3495(65)86709-1](https://doi.org/10.1016/S0006-3495\(65\)86709-1) | Stochastic models and theoretical comparison | Analyzed firing statistics caused by random excitatory and inhibitory inputs; not equal to directly measuring all real synaptic events |
| `(Mainen & Sejnowski, 1995, Science)` | Mainen ZF, Sejnowski TJ. _[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] of Spike Timing in Neocortical Neurons_ | Science 268:1503–1506 (1995) | [10.1126/science.7770778](https://doi.org/10.1126/science.7770778) | Original slice electrophysiology | Time-varying currents can produce highly reproducible spike times; not proof of LIF microscopic mechanisms |
| `(van Vreeswijk & Sompolinsky, 1996, Science)` | van Vreeswijk C, Sompolinsky H. _Chaos in Neuronal Networks with Balanced Excitatory and Inhibitory Activity_ | Science 274:1724–1726 (1996) | [10.1126/science.274.5293.1724](https://doi.org/10.1126/science.274.5293.1724) | Network theory | Theoretical link between excitation–inhibition balance and irregular activity; not all cortical circuits are in this dynamical state |
| `(Ermentrout, 1996, Neural Comput)` | Ermentrout B. _Type I Membranes, Phase Resetting Curves, and Synchrony_ | Neural Comput 8:979–1001 (1996) | [10.1162/neco.1996.8.5.979](https://doi.org/10.1162/neco.1996.8.5.979) | Dynamical systems theory | Distinguished Type I excitability and phase response; true bifurcation mechanisms cannot be inferred from a simple IF fit alone |
| `(Amit & Brunel, 1997, Cereb Cortex)` | Amit DJ, Brunel N. _Model of Global Spontaneous Activity and Local Structured Activity During Delay Periods in the Cerebral Cortex_ | Cereb Cortex 7:237–252 (1997) | [10.1093/cercor/7.3.237](https://doi.org/10.1093/cercor/7.3.237) | Network theoretical model | IF networks can form model-internal delayed-period activity/attractors; simulation alone cannot prove biological circuits use the same connectivity |
| `(Rotter & Diesmann, 1999, Biol Cybern)` | Rotter S, Diesmann M. _Exact Digital Simulation of Time-Invariant Linear Systems with Applications to Neuronal Modeling_ | Biol Cybern 81:381–402 (1999) | [10.1007/s004220050570](https://doi.org/10.1007/s004220050570) | Numerical methods | Exact propagation of linear subthreshold dynamics; event conditions and nonlinear extensions still require additional treatment |
| `(Brunel, 2000, J Comput Neurosci)` | Brunel N. _Dynamics of Sparsely Connected Networks of Excitatory and Inhibitory Spiking Neurons_ | J Comput Neurosci 8:183–208 (2000) | [10.1023/A:1008925309027](https://doi.org/10.1023/A:1008925309027) | Network theory and analysis | Asynchronous, synchronous, and oscillatory states of sparse E/I IF networks; depends on model parameters and topological assumptions |
| `(Rauch et al., 2003, J Neurophysiol)` | Rauch A, La Camera G, Lüscher HR, Senn W, Fusi S. _Neocortical Pyramidal Cells Respond as Integrate-and-Fire Neurons to In Vivo-Like Input Currents_ | J Neurophysiol 90:1598–1612 (2003) | [10.1152/jn.00293.2003](https://doi.org/10.1152/jn.00293.2003) | Original electrophysiology and model comparison | Validity of IF approximation under specific noisy current protocols; cannot be extended to all inputs and cells |
| `(Brunel & Latham, 2003, Neural Comput)` | Brunel N, Latham PE. _Firing Rate of the Noisy Quadratic Integrate-and-Fire Neuron_ | Neural Comput 15:2281–2306 (2003) | [10.1162/089976603322362365](https://doi.org/10.1162/089976603322362365) | Stochastic dynamics theory | Firing rate of QIF under colored noise; not a general closed-form LIF formula |
| `(Fourcaud-Trocmé et al., 2003, J Neurosci)` | Fourcaud-Trocmé N, Hansel D, van Vreeswijk C, Brunel N. _How Spike Generation Mechanisms Determine the Neuronal Response to Fluctuating Inputs_ | J Neurosci 23:11628–11640 (2003) | [10.1523/JNEUROSCI.23-37-11628.2003](https://doi.org/10.1523/JNEUROSCI.23-37-11628.2003) | Model comparison and theory | Spike-initiation mechanisms affect fast input responses; fixed-threshold LIF is not suitable for all frequency bands |
| `(Izhikevich, 2003, IEEE Trans Neural Netw)` | Izhikevich EM. _Simple Model of Spiking Neurons_ | IEEE Trans Neural Netw 14:1569–1572 (2003) | [10.1109/TNN.2003.820440](https://doi.org/10.1109/TNN.2003.820440) | Adjacent low-dimensional model | Low-cost simulation of diverse firing patterns; not a synonym for standard LIF |
| `(Brette & Gerstner, 2005, J Neurophysiol)` | Brette R, Gerstner W. _Adaptive Exponential Integrate-and-Fire Model as an Effective Description of Neuronal Activity_ | J Neurophysiol 94:3637–3642 (2005) | [10.1152/jn.00686.2005](https://doi.org/10.1152/jn.00686.2005) | Model proposal and simulation validation | AdEx exponential onset and adaptation; reported accuracy limited to its detailed model and stimulus settings |
| `(Burkitt, 2006a, Biol Cybern)` | Burkitt AN. _A Review of the Integrate-and-Fire Neuron Model: I. Homogeneous Synaptic Input_ | Biol Cybern 95:1–19 (2006) | [10.1007/s00422-006-0068-6](https://doi.org/10.1007/s00422-006-0068-6) | Methods review | Constant/uniform input, first-passage time, and basic statistics; a review, not an independent experiment |
| `(Burkitt, 2006b, Biol Cybern)` | Burkitt AN. _A Review of the Integrate-and-Fire Neuron Model: II. Inhomogeneous Synaptic Input and Network Properties_ | Biol Cybern 95:97–112 (2006) | [10.1007/s00422-006-0082-8](https://doi.org/10.1007/s00422-006-0082-8) | Methods review | Time-varying input, network properties, and statistical tools; conclusions depend on input-process assumptions |
| `(Brette, 2006, Neural Comput)` | Brette R. _Exact Simulation of Integrate-and-Fire Models with Synaptic Conductances_ | Neural Comput 18:2004–2027 (2006) | [10.1162/neco.2006.18.8.2004](https://doi.org/10.1162/neco.2006.18.8.2004) | Numerical algorithm paper | Some conductance-synapse IF models can be simulated exactly event-driven; does not mean all IF variants are exactly solvable |
| `(Naundorf et al., 2006, Nature)` | Naundorf B, Wolf F, Volgushev M. _Unique Features of [[TBF-BCI/EN/Knowledge Nodes/Concepts and Principles/Neural Cells and Electrophysiology/Action Potential\|Action Potential]] Initiation in Cortical Neurons_ | Nature 440:1060–1063 (2006) | [10.1038/nature04610](https://doi.org/10.1038/nature04610) | Experiment and mechanism comparison | Spike initiation near threshold has complex features; cannot be fully explained by a fixed threshold |
| `(Brette et al., 2007, J Comput Neurosci)` | Brette R et al. _Simulation of Networks of Spiking Neurons: A Review of Tools and Strategies_ | J Comput Neurosci 23:349–398 (2007) | [10.1007/s10827-007-0038-6](https://doi.org/10.1007/s10827-007-0038-6) | Methodological review and benchmark | Discrete/event-driven simulation and accuracy costs; tool comparisons depend on versions and configurations |
| `(Jolivet et al., 2008, J Neurosci Methods)` | Jolivet R, Kobayashi R, Rauch A, Naud R, Shinomoto S, Gerstner W. _A Benchmark Test for a Quantitative Assessment of Simple Neuron Models_ | J Neurosci Methods 169:417–424 (2008) | [10.1016/j.jneumeth.2007.11.006](https://doi.org/10.1016/j.jneumeth.2007.11.006) | Model evaluation method | Importance of open unified data and evaluation criteria; metrics are not the only biological validity standard |
| `(Naud et al., 2008, Biol Cybern)` | Naud R, Marcille N, Clopath C, Gerstner W. _Firing Patterns in the Adaptive Exponential Integrate-and-Fire Model_ | Biol Cybern 99:335–347 (2008) | [10.1007/s00422-008-0264-7](https://doi.org/10.1007/s00422-008-0264-7) | Theory and parameter fitting | AdEx can simulate multiple firing patterns; parameter regions and stimulus dependence exist |
| `(Badel et al., 2008, Biol Cybern)` | Badel L, Lefort S, Berger TK, Petersen CCH, Gerstner W, Richardson MJE. _Extracting Non-linear Integrate-and-Fire Models from Experimental Data Using Dynamic I–V Curves_ | Biol Cybern 99:361–370 (2008) | [10.1007/s00422-008-0259-4](https://doi.org/10.1007/s00422-008-0259-4) | Model estimation and original electrophysiology | Dynamic I–V extraction can yield effective low-dimensional models; model parameters do not map uniquely to channel molecules |
| `(Touboul & Brette, 2008, Biol Cybern)` | Touboul J, Brette R. _Dynamics and Bifurcations of the Adaptive Exponential Integrate-and-Fire Model_ | Biol Cybern 99:319–334 (2008) | [10.1007/s00422-008-0267-4](https://doi.org/10.1007/s00422-008-0267-4) | Dynamical systems theory | AdEx bifurcations and firing-type explanations; theoretical results for specific equations |
| `(Goodman & Brette, 2008, Front Neuroinform)` | Goodman D, Brette R. _Brian: A Simulator for Spiking Neural Networks in Python_ | Front Neuroinform 2:5 (2008) | [10.3389/neuro.11.005.2008](https://doi.org/10.3389/neuro.11.005.2008) | Software methods paper | Spiking network implementation and reproducible simulation; not confirmation of real neural mechanisms |
| `(Mihalas & Niebur, 2009, Neural Comput)` | Mihalas S, Niebur E. _A Generalized Linear Integrate-and-Fire Neural Model Produces Diverse Spiking Behaviors_ | Neural Comput 21:704–718 (2009) | [10.1162/neco.2008.12-07-680](https://doi.org/10.1162/neco.2008.12-07-680) | Model extension | Dynamic threshold and after-spike currents extend firing types; still effective models |
| `(Gerstner & Naud, 2009, Science)` | Gerstner W, Naud R. _How Good Are Neuron Models?_ | Science 326:379–380 (2009) | [10.1126/science.1181936](https://doi.org/10.1126/science.1181936) | Perspective/method commentary | Evaluation should correspond to the target prediction task; not a systematic review or new experiment |
| `(Renart et al., 2010, Science)` | Renart A et al. _The Asynchronous State in Cortical Circuits_ | Science 327:587–590 (2010) | [10.1126/science.1179850](https://doi.org/10.1126/science.1179850) | Network theory linked to experiment | Provides a mechanistic framework for low-correlation asynchronous states; cannot prove every brain region is asynchronous |
| `(Rossant et al., 2010, Front Neuroinform)` | Rossant C, Goodman DFM, Platkiewicz J, Brette R. _Automatic Fitting of Spiking Neuron Models to Electrophysiological Recordings_ | Front Neuroinform 4:2 (2010) | [10.3389/neuro.11.002.2010](https://doi.org/10.3389/neuro.11.002.2010) | Parameter-fitting method | Practice of automatically fitting threshold models; optimization success does not imply unique parameters |
| `(Mensi et al., 2012, J Neurophysiol)` | Mensi S, Naud R, Pozzorini C, Avermann M, Petersen CCH, Gerstner W. _Parameter Extraction and Classification of Three Cortical Neuron Types Reveals Two Distinct Adaptation Mechanisms_ | J Neurophysiol 107:1756–1775 (2012) | [10.1152/jn.00408.2011](https://doi.org/10.1152/jn.00408.2011) | Experimental recording and parameter extraction | Adaptation mechanisms differ by cell type; fitted effective currents are not equal to a single ion channel |
| `(Brette, 2013, PLoS Comput Biol)` | Brette R. _Sharpness of Spike Initiation in Neurons Explained by Compartmentalization_ | PLoS Comput Biol 9:e1003338 (2013) | [10.1371/journal.pcbi.1003338](https://doi.org/10.1371/journal.pcbi.1003338) | Biophysical modeling | Axon initial segment spatial structure may affect spike initiation; model argument is not confirmation of a unique mechanism |
| `(Gerstner et al., 2014, Cambridge UP)` | Gerstner W, Kistler WM, Naud R, Paninski L. _Neuronal Dynamics: From Single Neurons to Networks and Models of Cognition_ | Cambridge University Press (monograph, 2014) | [10.1017/CBO9781107447615](https://doi.org/10.1017/CBO9781107447615) | Textbook/theoretical integration | Systematic derivation of IF, GIF, networks, and population rates; not treated as independent validation |
| `(Pozzorini et al., 2015, PLoS Comput Biol)` | Pozzorini C, Mensi S, Hagens O, Naud R, Koch C, Gerstner W. _Automated High-Throughput Characterization of Single Neurons by Means of Simplified Spiking Models_ | PLoS Comput Biol 11:e1004275 (2015) | [10.1371/journal.pcbi.1004275](https://doi.org/10.1371/journal.pcbi.1004275) | Methodology/experimental fitting | Automated GIF fitting accounts for both spikes and subthreshold voltage; depends on training and testing protocols |
| `(Teeter et al., 2018, Nat Commun)` | Teeter C et al. _Generalized Leaky Integrate-and-Fire Models Classify Multiple Neuron Types_ | Nat Commun 9:709 (2018) | [10.1038/s41467-017-02717-4](https://doi.org/10.1038/s41467-017-02717-4) | Large-scale experiment and model benchmark | GLIF complexity affects prediction and classification; increased complexity cannot be assumed to always improve |
| `(Stimberg et al., 2019, eLife)` | Stimberg M, Brette R, Goodman DFM. _Brian 2, an Intuitive and Efficient Neural Simulator_ | eLife 8:e47314 (2019) | [10.7554/eLife.47314](https://doi.org/10.7554/eLife.47314) | Software methods and examples | Defines equations for reproducible simulation; does not replace model validation |
| `(Billeh et al., 2020, Neuron)` | Billeh YN et al. _Systematic Integration of Structural and Functional Data into Multi-scale Models of Mouse [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Primary Visual Cortex\|Primary Visual Cortex]]_ | Neuron 106:388–403.e18 (2020) | [10.1016/j.neuron.2020.01.040](https://doi.org/10.1016/j.neuron.2020.01.040) | Multiscale data integration and simulation | Point-neuron and multicompartment models can be close on some population metrics; cannot infer equivalence of single-cell details |
| `(Marasco et al., 2023, Bull Math Biol)` | Marasco A, Spera E, De Falco V, Iuorio A, Lupascu CA, Solinas S, Migliore M. _An Adaptive Generalized Leaky Integrate-and-Fire Model for Hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] [[TBF-BS/EN/02_Research Objects and Scales/Cell Types/Pyramidal Neurons\|Pyramidal Neurons]] and Interneurons_ | Bull Math Biol 85:109 (2023) | [10.1007/s11538-023-01206-8](https://doi.org/10.1007/s11538-023-01206-8) | Mathematical model / recording fitting | A-GLIF's adaptive improvement for constant current input in hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]]; not equal to validated for all dynamic inputs |
| `(Marasco et al., 2024, Math Biosci)` | Marasco A, Tribuzi C, Lupascu CA, Migliore M. _Modeling Realistic Synaptic Inputs of [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] Hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Cell Types/Pyramidal Neurons\|Pyramidal Neurons]] and Interneurons via Adaptive Generalized Leaky Integrate-and-Fire Models_ | Math Biosci 372:109192 (2024) | [10.1016/j.mbs.2024.109192](https://doi.org/10.1016/j.mbs.2024.109192) | Model improvement / biophysical simulation comparison | Assessed transfer between constant and fluctuating inputs; core validation reference included detailed models, not a cross-laboratory causal proof in real circuits |
| `(Mohácsi et al., 2024, PLoS Comput Biol)` | Mohácsi M, Török MP, Sáray S, Tar L, Farkas G, Káli S. _Evaluation and Comparison of Methods for Neuronal Parameter Optimization Using the Neuroptimus Software Framework_ | PLoS Comput Biol 20:e1012039 (2024) | [10.1371/journal.pcbi.1012039](https://doi.org/10.1371/journal.pcbi.1012039) | Fitting algorithm comparison / tool | Includes optimization examples such as AdEx; algorithm winning depends on task, objective function, and budget |
| `(Depannemaecker et al., 2025, J Comput Neurosci)` | Depannemaecker D, Tesler F, Desroches M, Jirsa V, Destexhe A. _Modeling Impairment of Ionic Regulation with Extended Adaptive Exponential Integrate-and-Fire Models_ | J Comput Neurosci 53:1–8 (2025) | [10.1007/s10827-025-00893-7](https://doi.org/10.1007/s10827-025-00893-7) | Extended model / network simulation | Slow ionic regulation variables can affect simulated network firing; should not be used to diagnose real epileptic pathology |
| `(Kusch et al., 2025, Neural Comput)` | Kusch L, Depannemaecker D, Destexhe A. _Dynamics and Bifurcation Structure of a Mean-Field Model of Adaptive Exponential Integrate-and-Fire Networks_ | Neural Comput 37:1102–1123 (2025) | [10.1162/neco\_a\_01758](https://doi.org/10.1162/neco_a_01758) | Mean-field theory and bifurcation analysis | Macroscopic reduction and dynamical regimes of AdEx networks; model mean assumptions do not apply to all heterogeneous networks |
| `(Mani et al., 2025, Neural Comput)` | Mani S, Hurley P, van Schaik A, Monk T. _The Leaky Integrate-and-Fire Neuron Is a Change-Point Detector for Compound Poisson Processes_ | Neural Comput 37:926–956 (2025) | [10.1162/neco\_a\_01750](https://doi.org/10.1162/neco_a_01750) | Computational theory / network simulation | Mathematical correspondence to change-point detection under specific compound Poisson inputs; not empirical proof that nervous systems generally run this algorithm |
