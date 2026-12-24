---
publish: true
type: method
title: "Hodgkin-Huxley Model"
axis: Methods and Models
category: "Theoretical and Computational Models"
core: false
description: "A testable biophysical model composed of membrane capacitance, ionic conductances, and voltage-dependent gating kinetics, used to explain and predict the generation, propagation, and excitability changes of action potentials under specified conditions."
aliases:
  - HH model
  - Hodgkin–Huxley model
  - Hodgkin-Huxley model
  - Hodgkin–Huxley Model
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Hodgkin-Huxley Model

> **One-sentence introduction:** The Hodgkin–Huxley (HH) model uses membrane current conservation and the voltage-dependent changes of sodium and potassium ion conductances to quantitatively explain how the neural membrane generates and propagates action potentials; it was first established in the squid giant axon, and generalization to other neurons requires re-examination of channels, morphology, and experimental conditions (Hodgkin & Huxley, 1952d, J Physiol; Clay, 2005, Prog Biophys Mol Biol).

## Quick understanding

Think of the cell membrane as **a capacitor that stores charge**, and the ion channels in the membrane as "variable conductors" that adjust with membrane voltage and time. When stimulation depolarizes the membrane, certain sodium conductances increase rapidly, and the sodium current further drives depolarization, forming positive feedback; subsequently the sodium conductance inactivates and the potassium conductance increases with a delay, repolarizing the membrane and producing a refractory period. This set of processes is not an a posteriori tracing of each discharge curve, but rather a prediction of the post-stimulus voltage trajectory by kinetically estimated equations (Hodgkin & Huxley, 1952a, J Physiol; Hodgkin & Huxley, 1952b, J Physiol; Hodgkin & Huxley, 1952d, J Physiol).

The breakthrough of the HH model was to rewrite "nerve cells fire" into a concrete hypothesis that is computable, intervenable, and comparable with measurements: after changing extracellular ion conditions, applying voltage steps, or current pulses, the model predicts which currents will appear first, which will lag, and when an action potential will occur. The 1939 intracellular recording of the giant axon and the 1949 sodium-dependence experiments are important prehistory for the 1952 conductance model, not different statements of the same paper (Hodgkin & Huxley, 1939, Nature; Hodgkin & Katz, 1949, J Physiol; Hodgkin et al., 1952, J Physiol).

**Three terms must not be conflated:**

1. **The original HH model**: the sodium, potassium, and leak conductance equations fitted to the squid giant axon, specific temperature, and solution conditions of the time.
2. **HH-type / conductance-based model**: retains the form "conductance × driving force + dynamic gating" but may add calcium currents, HCN currents, different Nav/Kv subtypes, and dendritic and axonal compartments; it does not mean the original parameters can be used universally as they are (Pospischil et al., 2008, Biol Cybern; Hay et al., 2011, PLoS Comput Biol).
3. **Voltage clamp**: an experimental technique used to measure voltage-dependent currents, **not** the HH model itself; the HH model used the measurements from such experiments and can also simulate current-clamp experiments (Hodgkin et al., 1952, J Physiol).

## Principles and operating procedure

### 1. Original measurements and sources of evidence

- **Voltage-clamp experiments**: the membrane potential is held at different step values, the current is recorded over time, and the voltage relationship of the total membrane current is estimated; the original study used the squid giant axon with the corresponding electrodes and compensation techniques, and cannot be equated with the experimental configuration of modern whole-cell patch clamp (Hodgkin et al., 1952, J Physiol).
- **Ion separation**: using ion substitution and potential relationships, the early inward current was identified as mainly dependent on Na⁺ and the later outward current as mainly dependent on K⁺; the waveform of the total current alone cannot directly yield the identity of each molecule (Hodgkin & Katz, 1949, J Physiol; Hodgkin & Huxley, 1952a, J Physiol).
- **Kinetic fitting**: different holding potentials, step durations, and recovery protocols were used to estimate the time courses of conductance opening, inactivation, and recovery; for the Na⁺ conductance in particular, fast activation and inactivation must be distinguished (Hodgkin & Huxley, 1952b, J Physiol; Hodgkin & Huxley, 1952c, J Physiol).
- **Independent predictive test**: the conductance descriptions obtained from voltage clamp were substituted into the current balance equation to compute the action potential and its propagation along the axon, and simulations were compared with voltage recordings; this provides stronger cross-protocol constraints than fitting a single action potential waveform, but it is still validation within a specific experimental system (Hodgkin & Huxley, 1952d, J Physiol).

### 2. Core equations (modern commonly used potential sign convention)

The convention is that outward ionic current is positive and injected current is positive; voltage `V` is in mV, time `t` in ms, and current density, capacitance, and conductance should use matching units:

$$
C_m\frac{dV}{dt}=I_{\mathrm{ext}}-I_{\mathrm{Na}}-I_{\mathrm{K}}-I_{\mathrm{L}},
$$

$$
\begin{aligned}
I_{\mathrm{Na}}&=\bar g_{\mathrm{Na}}m^3h(V-E_{\mathrm{Na}}),\\
I_{\mathrm{K}}&=\bar g_{\mathrm{K}}n^4(V-E_{\mathrm{K}}),\\
I_{\mathrm{L}}&=g_{\mathrm{L}}(V-E_{\mathrm{L}}).
\end{aligned}
$$

Here `C_m` is the capacitance per unit membrane area; `\bar g` is the maximum conductance density; `E` is the corresponding reversal potential. `m` represents the effective state of the Na⁺ activation gate, `h` the Na⁺ inactivation gate, and `n` the K⁺ activation gate; in the classical deterministic model they change with voltage according to first-order equations and are usually constrained between 0 and 1 (Hodgkin & Huxley, 1952d, J Physiol).

$$
\frac{dx}{dt}=\alpha_x(V)(1-x)-\beta_x(V)x
=\frac{x_\infty(V)-x}{\tau_x(V)},\qquad x\in\{m,h,n\},
$$

$$
x_\infty(V)=\frac{\alpha_x(V)}{\alpha_x(V)+\beta_x(V)},\qquad
\tau_x(V)=\frac{1}{\alpha_x(V)+\beta_x(V)}.
$$

**Important boundary:** `m³h` and `n⁴` are fittable **phenomenological gating expressions**. The exponents do not automatically prove that channels in all biological species have exactly the same number of mutually independent physical "gates"; nor are `m,h,n` conformational variables read directly from a single protein in real time. Later gating currents, single-channel recordings, and molecular cloning provided evidence at different levels for channel activity, but did not turn the classical independent-gate assumption into a precise molecular-structure law for all channels (Armstrong & Bezanilla, 1973, Nature; Armstrong & Bezanilla, 1974, J Gen Physiol; Neher & Sakmann, 1976, Nature; Noda et al., 1984, Nature; Meunier & Segev, 2002, Trends Neurosci).

### 3. A reproducible set of teaching parameters, not universal physiological constants

The common **modern absolute-potential formulation** places the resting point near `−65 mV`:

| Parameter | Teaching example | Meaning and applicable conditions |
| --- | --- | --- |
| `C_m` | `1 μF/cm²` | Membrane capacitance density; related to conversion with membrane area |
| `\bar g_Na` | `120 mS/cm²` | Maximum Na⁺ conductance density |
| `\bar g_K` | `36 mS/cm²` | Maximum K⁺ conductance density |
| `g_L` | `0.3 mS/cm²` | Leak conductance density |
| `E_Na` | `+50 mV` | Example Na⁺ reversal potential |
| `E_K` | `−77 mV` | Example K⁺ reversal potential |
| `E_L` | `about −54.4 mV` | Leak current reversal potential; some software implementations default to `−54.3 mV` |
| Temperature | `about 6.3 °C` | Reference condition for the classical rates; crossing temperatures requires separate calibration |

These values are for **reproducing one classical parameterization**, not default true parameters measured from arbitrary neurons; different textbooks, papers, and simulators may also use resting-potential-relative coordinates, slightly different leak potentials, and temperature corrections. When citing the equations, **the voltage zero point, temperature, units, and current direction** must be transferred as a set and must not be mixed (Hodgkin & Huxley, 1952d, J Physiol; Hines & Carnevale, 1997, Neural Comput).

For the absolute-potential convention above, a commonly used set of gating rate expressions (units `ms⁻¹`) is:

$$
\begin{aligned}
\alpha_m(V)&=\frac{0.1(V+40)}{1-\exp[-(V+40)/10]}, &
\beta_m(V)&=4\exp[-(V+65)/18],\\
\alpha_h(V)&=0.07\exp[-(V+65)/20], &
\beta_h(V)&=\frac{1}{1+\exp[-(V+35)/10]},\\
\alpha_n(V)&=\frac{0.01(V+55)}{1-\exp[-(V+55)/10]}, &
\beta_n(V)&=0.125\exp[-(V+65)/80].
\end{aligned}
$$

At `V = −40 mV` and `V = −55 mV`, `\alpha_m` and `\alpha_n` in the above expressions have **removable singularities**; the limits should be used (respectively `1 ms⁻¹` and `0.1 ms⁻¹`), or implemented with `expm1` / a stable `vtrap` function, to avoid `0/0` in the computer. This is a numerical implementation matter, not a biological discontinuity.

### 4. Operating procedure from data to model

1. **Define the experimental question and minimal complexity**: is the goal to explain the spikes of an isolated axon, the firing patterns of a neuronal soma, or the local computation of branched dendrites? This determines whether to use a single-compartment or multicompartment HH-type model (Pospischil et al., 2008, Biol Cybern; Hay et al., 2011, PLoS Comput Biol).
2. **Organize the electrophysiological protocol**: record species, cell type, temperature, ionic environment, holding potential, step amplitude, sampling frequency, series resistance, and correction methods; use voltage clamp and current clamp together where possible, and clarify which experimental quantities are directly observed (Spruston et al., 1993, J Neurophysiol).
3. **Identify current components and choose equations**: decompose the observable current into ion components with experimental support; when separation experiments are lacking, list channel classes as candidate mechanisms and do not directly name a fitted conductance as a particular gene product (Meunier & Segev, 2002, Trends Neurosci; Clay, 2005, Prog Biophys Mol Biol).
4. **Fit gating and membrane parameters**: preferentially use steady-state activation, inactivation, and time constants at different potentials, then jointly fit the membrane potential response; state the optimization objective, weights, initial values, parameter bounds, and training protocol (Druckmann et al., 2007, Front Neurosci; Van Geit et al., 2008, Biol Cybern).
5. **Numerical integration and unit tests**: choose an ODE solver suited to the time scale; confirm charge-conservation signs, dimensions, initial values, gating bounds, and removable-singularity handling, and check convergence after step-size refinement.
6. **Held-out protocols and cross-method validation**: test predictions with current pulses, noisy currents, different prepulses, and temperature conditions not used in fitting, and compare multiple observables such as threshold, spike count, action potential shape, and refractory period, rather than only the mean squared error of the training waveform (Jolivet et al., 2008, J Neurosci Methods; Gerstner & Naud, 2009, Science).
7. **Assess non-uniqueness and portability**: multi-start optimization, parameter sensitivity, posterior or equivalent parameter sets, ablation experiments, cross-cell tests; similar predictions do not mean the channel parameters are unique or that the mechanism has been discovered (Prinz et al., 2004, Nat Neurosci; Achard & De Schutter, 2006, PLoS Comput Biol; Ori et al., 2018, PNAS; Wells et al., 2024, PRX Life).

## What can and cannot be answered?

| Question or output | Can it be answered | Level of evidence and boundaries of use |
| --- | --- | --- |
| Given a current input and parameters, can membrane potential, near-threshold behavior, and firing be predicted? | **Can be computed** | It is the model's forward prediction; accuracy must be tested under new stimulus conditions (Hodgkin & Huxley, 1952d, J Physiol) |
| Can the relative changes of Na⁺ and K⁺ dynamic conductances explain repolarization and the refractory period? | **Can form a constrained mechanistic explanation** | Strongest is the cross-constraint among ion substitution / voltage clamp / independent current clamp; not merely goodness of fit (Hodgkin & Huxley, 1952a, J Physiol; Hodgkin & Huxley, 1952c, J Physiol) |
| What happens after a drug, channel density, or temperature change? | **Can make conditional predictions** | There must be a corresponding, calibrated site of action in the model; simulated ablation does not equal the results of actual pharmacological or genetic intervention (Clay, 2005, Prog Biophys Mol Biol) |
| Do the model-estimated maximum conductance and inactivation speed equal the true protein expression level or number of subtypes? | **Cannot be directly equated** | They are effective parameters inferred under a given model structure, not molecular counts; compensation and parameter degeneracy exist (Golowasch et al., 2002, J Neurophysiol; Marder & Goaillard, 2006, Nat Rev Neurosci) |
| Does a good fit to one action potential prove that the brain "uses" this specific model? | **No** | Multiple matching mechanisms may exist; new-protocol predictions and independent biophysical evidence are needed (Prinz et al., 2004, Nat Neurosci; Wells et al., 2024, PRX Life) |
| Can the classical three-conductance model directly explain all cortical cells, dendrites, glial cells, or disease states? | **Cannot be directly extrapolated** | Cell morphology, channel repertoire, ion concentrations, synaptic input, and cell type may all differ (Stuart & Sakmann, 1994, Nature; Hu et al., 2009, Nat Neurosci) |
| Can the HH equations independently derive memory, behavior, cognition, or subjective experience? | **No** | A single-cell membrane excitability model cannot skip network connectivity, learning rules, and behavioral measurement; it can only be a component of a larger multiscale model (Markram et al., 2015, Cell) |

**Inference-level note:** what is obtained from voltage clamp is the measured membrane current; `m,h,n` are latent states introduced to explain its time course; "a certain Na⁺ channel subtype causally determines a certain firing pattern" is a further molecular/interventional claim. Moving up levels requires new evidence and cannot skip levels on the strength of a single goodness-of-fit (Noda et al., 1984, Nature; Hu et al., 2009, Nat Neurosci).

## Spatial and temporal scales, and applicable objects

| Dimension | Scope of application | Prerequisites and common misconceptions |
| --- | --- | --- |
| **Time** | The original model focuses on membrane gating and action potentials at sub-millisecond to millisecond scales, and can simulate repetitive firing under longer stimuli | Temperature changes the rates; slow adaptation, metabolism, and ion-homeostasis drift require additional variables (Hodgkin & Huxley, 1952d, J Physiol; Clay, 2005, Prog Biophys Mol Biol) |
| **Space: single compartment** | For electrically compact patches or when the cell is approximated as one isopotential compartment, 4 state variables `V,m,h,n` suffice | This is a modeling approximation; it does not mean real neurons lack dendritic or axonal structure |
| **Space: axon / multicompartment** | Embedding HH-type membrane mechanisms in the cable equation allows study of spike propagation, dendritic backpropagation, and the axon initial segment | Additional definition of cable geometry, axial resistance, compartmentalization, and regional conductances is required; the classical four-variable ODE does not automatically express spatial propagation (Mainen & Sejnowski, 1996, Nature; Kole et al., 2008, Nat Neurosci) |
| **Species and cells** | Originated in the squid giant axon; in principle generalizable to many mammalian excitable cells | The squid's temperature and conductance parameters should not be used directly to represent the human brain; they must be re-constrained with data from the target cell (Pospischil et al., 2008, Biol Cybern) |
| **Microscopic level** | Describes the macroscopic current produced by populations of ion channels | Stochastic switching of single channels and complex Markov states require finer models (Neher & Sakmann, 1976, Nature; Fox, 1997, Biophys J; Goldwyn & Shea-Brown, 2011, PLoS Comput Biol) |
| **Cross-scale networks** | Multiple HH-type neurons plus synapses and connections can form biophysical networks | Network behavior also depends on connectivity rules, synapses, inputs, and cell types not included; it is not determined by single-cell equations alone (Markram et al., 2015, Cell) |

## Quality control and typical artifacts

### A. Electrophysiological measurement level

| Risk | Impact on conclusions | Necessary checks and mitigation |
| --- | --- | --- |
| **Insufficient space clamp** | Distal dendrites or axons do not follow the command potential, and the obtained "current at a single voltage" is contaminated by uncontrolled membrane current | Check cable structure, recording location, and voltage-clamp error; avoid unconditionally asserting distal channel kinetics from somatic measurements (Spruston et al., 1993, J Neurophysiol) |
| **Series resistance, compensation, electrode and capacitive transients** | Current waveform distortion, biased fitted time constants of fast activation | Report electrode and compensation settings, filtering, sampling, and quality thresholds; separate capacitive and leak currents when necessary |
| **Incomplete records of ion substitution, liquid junction potential, and temperature** | Reversal potentials and rates shift, producing protocol differences that "look like channel changes" | Record external/internal solutions, ion concentrations, temperature, and command-potential corrections item by item; avoid mixing different reference potentials in calculations (Hodgkin & Katz, 1949, J Physiol; Clay, 2005, Prog Biophys Mol Biol) |
| **Insufficient current separation** | Mixed currents are mistakenly fitted as a single Na⁺/K⁺ process | Use different steps / ion conditions / specific interventions and external recording for cross-validation; retain the "effective current" formulation for parts that cannot be separated |

### B. Parameter and statistics level

1. **Parameter non-identifiability / "multiple solutions"**: similar firing may correspond to markedly different combinations of ionic conductances. Both existing model analyses and experimental studies show that "the true channel density" cannot be inferred solely from a single waveform fit (Golowasch et al., 2002, J Neurophysiol; Prinz et al., 2004, Nat Neurosci; Achard & De Schutter, 2006, PLoS Comput Biol; Ori et al., 2018, PNAS).
2. **Average parameters may not correspond to an average cell**: in nonlinear models, re-simulating after taking the population mean of each parameter does not necessarily yield the average firing type of any real individual (Golowasch et al., 2002, J Neurophysiol).
3. **Overfitting the training data**: optimizing only a single trace may exaggerate the fit and sacrifice threshold or adaptation behavior; feature weights should be preregistered/explicit, and multi-start results and held-out stimulus performance reported (Druckmann et al., 2007, Front Neurosci; Jolivet et al., 2008, J Neurosci Methods).
4. **Omitted model structure**: misspecifying channel types, merging inactivation processes, or ignoring the axon initial segment can cause parameters to absorb model error through compensation. A 2024 study specifically demonstrated how misspecified/overspecified HH-type structures produce multiple values and correlations in parameter estimation (Wells et al., 2024, PRX Life).
5. **Finite channel number and stochasticity**: deterministic HH describes the average conductance, and one cannot therefore assume that a single spike is entirely noise-free; adding white noise may not faithfully substitute for a Markov channel model (Fox, 1997, Biophys J; Goldwyn & Shea-Brown, 2011, PLoS Comput Biol).
6. **Threshold definition and measurement location**: the somatic action potential onset slope is not fully equivalent to local axonal dynamics; the original observation of the "steepness" of cortical action potential initiation and subsequent compartmental modeling offered different interpretations (Naundorf et al., 2006, Nature; Brette, 2013, PLoS Comput Biol).

### C. Code and reproducibility level

- **Numerical units and sign self-checks**: check `mS/cm² × mV = μA/cm²`, the sign of injected current, and the order of Na⁺/K⁺ reversal potentials; `S/cm²` and `mS/cm²` must not be mixed.
- **Unit tests for removable singularities**: compute the gating rates at `V=−40 mV`, `V=−55 mV`, and their neighborhoods; they must be finite and continuous and must not return `NaN`; check the numerical constraint `0≤m,h,n≤1`.
- **Step size / error control**: compare peak values, onset times, and spike counts after reducing the step size and using different solvers; cross-simulator comparisons must unify the initial state, temperature, and rate formulas (Hines & Carnevale, 1997, Neural Comput; Stimberg et al., 2019, eLife).
- **Traceability of parameters and code**: save the stimulus protocol, initial values, code version, optimization objective, solver, and random seed; structured model exchange can use NeuroML to reduce descriptive ambiguity, but the standard format itself does not guarantee external reproducibility of the experiment (Gleeson et al., 2010, PLoS Comput Biol).
- **Modern automatic differentiation is not "automatic confirmation"**: differentiable simulation greatly expands the scale of parameter optimization, but faster fitting does not mean that identifiability, extrapolability, or biological realism automatically improve (Deistler et al., 2025, Nat Methods).

**Minimal computational self-check (programmatic verification of this node's formulas, not a replication of animal experiments):** for the teaching rates above, at `V=−65 mV` the computation gives `m∞≈0.05293`, `h∞≈0.59612`, `n∞≈0.31768`; the limit of `αm` at `V=−40 mV` is `1 ms⁻¹`, and the limit of `αn` at `V=−55 mV` is `0.1 ms⁻¹`. With the initial state near `−65 mV`, zero injected current essentially maintains rest; solving for a step current yields an action potential. The above is only for checking **code and mathematical self-consistency**, and cannot serve as evidence that the model parameters have been validated in other species.

## Representative experiments or applications

### 1. From membrane potential observations to a testable conductance model (1939–1952)

- The intracellular recordings of Hodgkin and Huxley demonstrated that the potential difference across the giant axon membrane can be observed directly, while the sodium-substitution study of Hodgkin and Katz supported the ionic interpretation of the rising phase of the action potential (Hodgkin & Huxley, 1939, Nature; Hodgkin & Katz, 1949, J Physiol).
- In 1952, the voltage-clamp study by Hodgkin, Huxley, and Katz, together with subsequent current-separation and gating-kinetics studies, formed a series; the last paper gave a quantitative model of membrane current and calculations of excitation propagation. Each paper in the series bears a different evidential link and should be cited separately (Hodgkin et al., 1952, J Physiol; Hodgkin & Huxley, 1952a, J Physiol; Hodgkin & Huxley, 1952b, J Physiol; Hodgkin & Huxley, 1952c, J Physiol; Hodgkin & Huxley, 1952d, J Physiol).

### 2. How molecular and single-channel experiments support and revise the model

- Experimental recordings of Na⁺ gating currents provided evidence for the movement of voltage-sensing structures, but their object of observation is still different from the abstract `m,h,n`; single-channel current recordings established the measurability of discrete channel activity, and Na⁺ channel cloning made molecular-level study possible (Armstrong & Bezanilla, 1973, Nature; Armstrong & Bezanilla, 1974, J Gen Physiol; Neher & Sakmann, 1976, Nature; Noda et al., 1984, Nature).
- Later studies pointed out that even in the original squid axon, the classical gating kinetics are not an unrevised final description; "successfully explaining the core excitability processes" should be separated from "all channel kinetics being completely accurate" (Clay, 2005, Prog Biophys Mol Biol; Meunier & Segev, 2002, Trends Neurosci).

### 3. Extension to mammalian cortex, dendrites, and the axon initial segment

- Dendritic patch-clamp and morphologically reconstructed models showed that active dendritic conductances and geometry affect action potential backpropagation and firing type, which is not directly determined by the original isopotential giant-axon parameters (Stuart & Sakmann, 1994, Nature; Mainen & Sejnowski, 1996, Nature).
- Cortical experiments with repeated current stimulation measured spike-time reliability that strongly depends on input fluctuations; this indicates that comparing models requires specifying the test stimulus, rather than broadly claiming that a model "accurately predicts neurons" (Mainen & Sejnowski, 1995, Science).
- The high Na⁺ channel density and Nav subtype distribution of the axon initial segment are supported by combining physiology, staining, and modeling, extending the spatial non-uniformity that HH-type models need to consider (Kole et al., 2008, Nat Neurosci; Hu et al., 2009, Nat Neurosci).
- Detailed cortical pyramidal cell models introduce dendritic Ca²⁺ spikes, backpropagation, and compartmental channel mechanisms; this is a data-constrained HH **extension**, not the 1952 four-variable equations predicting cortical cell behavior as they stand (Hay et al., 2011, PLoS Comput Biol).

### 4. Dimensionality reduction, surrogate models, and theoretical applicability

- FitzHugh's two-dimensional excitability model and the Morris–Lecar model show, respectively, that when studying phase planes, excitation, and oscillations, models with different complexity and different ionic mechanisms from the original HH can be used (FitzHugh, 1961, Biophys J; Morris & Lecar, 1981, Biophys J).
- The Izhikevich model and the adaptive exponential integrate-and-fire model are useful for network-scale and parameter economy, but they do not report Na⁺/K⁺ gating currents item by item. Choosing them is a **trade-off between research purpose and computational cost**, and they cannot be ranked solely by "which is more biologically realistic" (Izhikevich, 2003, IEEE Trans Neural Netw; Brette & Gerstner, 2005, J Neurophysiol; Gerstner & Naud, 2009, Science).
- Minimal HH-type models for cortical and thalamic cells show that, retaining appropriate ionic currents, multiple firing patterns can be described while simplifying complexity; however, "minimal" is still relative to the specific experiment and the preset prediction goal (Pospischil et al., 2008, Biol Cybern).

### 5. Multi-parameter solutions, model error, and modern fitting

- Population means of conductance parameters may not represent a typical neuron; parameter sweeps of crustacean central pattern generator networks demonstrated different parameter combinations achieving similar network output. These are clear warnings against "uniquely determining microscopic mechanism from output", but do not mean that all HH parameters are forever unidentifiable (Golowasch et al., 2002, J Neurophysiol; Prinz et al., 2004, Nat Neurosci; Marder & Goaillard, 2006, Nat Rev Neurosci).
- Reviews of multi-objective optimization, complex parameter-space analysis, and automated optimization established technical tools for reproducible fitting; a 2018 study of classical HH parameter perturbations further described the sensitivity of excitability to parameter combinations (Achard & De Schutter, 2006, PLoS Comput Biol; Druckmann et al., 2007, Front Neurosci; Van Geit et al., 2008, Biol Cybern; Ori et al., 2018, PNAS).
- A 2024 data-assimilation study explicitly distinguished **the recoverability of ionic current waveforms** from **the recoverability of model parameters**, warning in particular against over-interpreting best-fit parameters when the model structure is misspecified (Wells et al., 2024, PRX Life).
- A 2025 Jaxley study demonstrated the use of automatic differentiation and hardware acceleration to optimize multicompartment biophysical models, providing a tool for large-scale model fitting; these computational performance and demonstration-task results cannot directly prove that the optimized parameters are the unique physiological mechanism, nor can they be conflated with independent external animal experiments (Deistler et al., 2025, Nat Methods).

### 6. Software and network simulation

NEURON provides a simulation environment for multicompartment membrane current models; NeuroML provides a specification for model description and exchange; Brian 2 supports flexible definition of kinetic equations and network experiments. Large-scale cortical microcircuit reconstructions demonstrated the possibility of combining complex models under physiological and anatomical constraints, while also emphasizing that network output depends on many conditions beyond single-cell HH mechanisms (Hines & Carnevale, 1997, Neural Comput; Gleeson et al., 2010, PLoS Comput Biol; Markram et al., 2015, Cell; Stimberg et al., 2019, eLife).

## Relations to other methods

| Method / model | Complementary relation to HH | Selection advice and limitations |
| --- | --- | --- |
| **Voltage clamp / current clamp, patch clamp** | Directly provides ionic current / membrane potential observations; HH is used for fitting, interpretation, and prediction | Data quality first; experimental measurement and computational interpretation must be kept separate (Hodgkin et al., 1952, J Physiol; Neher & Sakmann, 1976, Nature) |
| **Single-channel Markov models / stochastic HH** | Handles single-channel stochastic events and finite-channel-number noise | An arbitrary Gaussian noise term must not be equated with correct channel fluctuations (Fox, 1997, Biophys J; Goldwyn & Shea-Brown, 2011, PLoS Comput Biol) |
| **FitzHugh–Nagumo, Morris–Lecar** | Low-dimensional dynamical systems or fewer ionic mechanisms, convenient for studying bifurcations, thresholds, and oscillations | Channel interpretation cannot be equated item by item with full HH (FitzHugh, 1961, Biophys J; Morris & Lecar, 1981, Biophys J) |
| **Integrate-and-fire, Izhikevich, AdEx** | Efficient description of spike timing and population dynamics | Suitable for tasks where timing and computational cost are prioritized, with less direct correspondence to channel gating (Izhikevich, 2003, IEEE Trans Neural Netw; Brette & Gerstner, 2005, J Neurophysiol) |
| **Multicompartment cable models** | Place HH-type local membrane dynamics into complex neuron morphology | Morphology, axial resistance, and non-uniform distribution must be provided; distal parameters are under-constrained (Mainen & Sejnowski, 1996, Nature; Hay et al., 2011, PLoS Comput Biol) |
| **Automated optimization / Bayesian or data assimilation** | Fits and quantifies parameter uncertainty, studies the identifiability of different hypotheses | More complex optimizers do not eliminate model-structure errors (Druckmann et al., 2007, Front Neurosci; Wells et al., 2024, PRX Life; Deistler et al., 2025, Nat Methods) |
| **Morphology, biochemistry, proteomics, and genetic intervention** | Independently verifies the spatial location, molecular identity, and causal role of conductances | Parameter inversion and molecular evidence require cross-validation and cannot substitute for each other (Noda et al., 1984, Nature; Hu et al., 2009, Nat Neurosci) |

## Related nodes

- **Experimental techniques**: voltage clamp, current clamp, patch clamp, giant axon preparation, action potential recording, dynamic clamp.
- **Models and computation**: cable theory, multicompartment models, FitzHugh–Nagumo model, Morris–Lecar model, integrate-and-fire model, Izhikevich model, neuronal parameter estimation, Bayesian inference, numerical integration and sensitivity analysis.
- **Molecules, cells, and mechanisms**: action potential, voltage-gated sodium channel, voltage-gated potassium channel, Nav1.2/Nav1.6, axon initial segment, dendritic backpropagation, membrane potential, reversal potential, gating current, ion channel stochasticity.
- **Cross-topic connections**: excitability and threshold, neural coding, reproducibility, model identifiability, evidence and causal inference.

## References

> **Citation convention:** The main text uniformly uses `(Author, Year, Journal abbreviation)`; the four 1952 _J Physiol_ studies by the same author combination are labeled `1952a–1952d` in the order of the table in this article, to avoid confusing the four. The literature table marks "nature of the material" and "main support/limitations"; material type is not a ranking of evidence strength. This table is not a systematic review or an exhaustive search of all years.

| Main-text citation | Authors, year, and full title | Journal, volume, and pages | DOI / permanent link | Nature of material | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Hodgkin & Huxley, 1939, Nature)` | A. L. Hodgkin; A. F. Huxley (1939). _Action Potentials Recorded from Inside a Nerve Fibre_ | Nature 144: 710–711 | [doi:10.1038/144710a0](https://doi.org/10.1038/144710a0) | Original electrophysiological experiment | Demonstrated that action potentials can be recorded from inside the giant axon; did not give the later conductance gating equations. |
| `(Hodgkin & Katz, 1949, J Physiol)` | A. L. Hodgkin; B. Katz (1949). _The effect of sodium ions on the electrical activity of the giant axon of the squid_ | J Physiol 108(1): 37–77 | [doi:10.1113/jphysiol.1949.sp004310](https://doi.org/10.1113/jphysiol.1949.sp004310) | Original ion-manipulation experiment | Supports the dependence of the action potential on extracellular Na⁺; does not directly measure the molecular structure of each channel. |
| `(Hodgkin et al., 1952, J Physiol)` | A. L. Hodgkin; A. F. Huxley; B. Katz (1952). _Measurement of current-voltage relations in the membrane of the giant axon of Loligo_ | J Physiol 116(4): 424–448 | [doi:10.1113/jphysiol.1952.sp004716](https://doi.org/10.1113/jphysiol.1952.sp004716) | Original voltage-clamp method / experiment | Measures the current–voltage relationship of the giant axon; constrained by the space control and experimental conditions of the time. |
| `(Hodgkin & Huxley, 1952a, J Physiol)` | A. L. Hodgkin; A. F. Huxley (1952). _Currents carried by sodium and potassium ions through the membrane of the giant axon of Loligo_ | J Physiol 116(4): 449–472 | [doi:10.1113/jphysiol.1952.sp004717](https://doi.org/10.1113/jphysiol.1952.sp004717) | Original experiment | Separates Na⁺- and K⁺-related currents; not equivalent to complete molecular channel identification. |
| `(Hodgkin & Huxley, 1952b, J Physiol)` | A. L. Hodgkin; A. F. Huxley (1952). _The components of membrane conductance in the giant axon of Loligo_ | J Physiol 116(4): 473–496 | [doi:10.1113/jphysiol.1952.sp004718](https://doi.org/10.1113/jphysiol.1952.sp004718) | Original experiment and parameterization | Characterizes different kinetic components of membrane conductance; fitted relationships depend on voltage and conditions. |
| `(Hodgkin & Huxley, 1952c, J Physiol)` | A. L. Hodgkin; A. F. Huxley (1952). _The dual effect of membrane potential on sodium conductance in the giant axon of Loligo_ | J Physiol 116(4): 497–506 | [doi:10.1113/jphysiol.1952.sp004719](https://doi.org/10.1113/jphysiol.1952.sp004719) | Original experiment | Distinguishes sodium conductance activation and inactivation; does not directly identify channel protein conformation. |
| `(Hodgkin & Huxley, 1952d, J Physiol)` | A. L. Hodgkin; A. F. Huxley (1952). _A quantitative description of membrane current and its application to conduction and excitation in nerve_ | J Physiol 117(4): 500–544 | [doi:10.1113/jphysiol.1952.sp004764](https://doi.org/10.1113/jphysiol.1952.sp004764) | Foundational experimentally constrained mathematical model | Gives the current balance and m/h/n gating equations and computes excitation and propagation; original parameters have preparation and temperature limits. |
| `(FitzHugh, 1961, Biophys J)` | R. FitzHugh (1961). _Impulses and Physiological States in Theoretical Models of Nerve Membrane_ | Biophys J 1(6): 445–466 | [doi:10.1016/S0006-3495(61)86902-6](https://doi.org/10.1016/S0006-3495\(61\)86902-6) | Theoretical / reduced model | Uses a low-dimensional phase plane to explain excitation and refractoriness; not a channel-by-channel replacement for the original HH. |
| `(Armstrong & Bezanilla, 1973, Nature)` | C. M. Armstrong; F. Bezanilla (1973). _Currents Related to Movement of the Gating Particles of the Sodium Channels_ | Nature 242: 459–461 | [doi:10.1038/242459a0](https://doi.org/10.1038/242459a0) | Original gating-current experiment | Discovers weak currents related to voltage gating of the Na⁺ channel; does not correspond one-to-one to m, h, n. |
| `(Armstrong & Bezanilla, 1974, J Gen Physiol)` | C. M. Armstrong; F. Bezanilla (1974). _Charge movement associated with the opening and closing of the activation gates of the Na channels_ | J Gen Physiol 63(5): 533–552 | [doi:10.1085/jgp.63.5.533](https://doi.org/10.1085/jgp.63.5.533) | Original gating-current experiment | Quantifies charge movement associated with Na⁺ channel opening/closing; not the final confirmation of all gating hypotheses. |
| `(Neher & Sakmann, 1976, Nature)` | E. Neher; B. Sakmann (1976). _Single-channel currents recorded from membrane of denervated frog muscle fibres_ | Nature 260: 799–802 | [doi:10.1038/260799a0](https://doi.org/10.1038/260799a0) | Original single-channel experiment | Directly records single-channel currents, supporting that macroscopic conductance arises from discrete channel activity; the object is frog muscle ACh-related channels, not an independent replication of squid Na⁺ channels. |
| `(Morris & Lecar, 1981, Biophys J)` | C. Morris; H. Lecar (1981). _Voltage oscillations in the barnacle giant muscle fiber_ | Biophys J 35(1): 193–213 | [doi:10.1016/S0006-3495(81)84782-0](https://doi.org/10.1016/S0006-3495\(81\)84782-0) | Original experiment and alternative conductance model | Demonstrates oscillatory dynamics of calcium and potassium conductance systems; different from the original HH Na⁺/K⁺ channel combination. |
| `(Noda et al., 1984, Nature)` | M. Noda; S. Shimizu; T. Tanabe; et al. (1984). _Primary structure of Electrophorus electricus sodium channel deduced from cDNA sequence_ | Nature 312: 121–127 | [doi:10.1038/312121a0](https://doi.org/10.1038/312121a0) | Original molecular cloning study | Establishes molecular sequence evidence for the voltage-gated Na⁺ channel; different from directly measuring protein amount by fitting effective conductance. |
| `(Spruston et al., 1993, J Neurophysiol)` | N. Spruston; D. B. Jaffe; S. H. Williams; D. Johnston (1993). _Voltage- and space-clamp errors associated with the measurement of electrotonically remote synaptic events_ | J Neurophysiol 70(2): 781–802 | [doi:10.1152/jn.1993.70.2.781](https://doi.org/10.1152/jn.1993.70.2.781) | Methodological analysis and model | Studies voltage- and space-clamp errors in measuring distal events; the object is dendritic synaptic events and cannot directly replace error calibration for every ion channel. |
| `(Stuart & Sakmann, 1994, Nature)` | G. J. Stuart; B. Sakmann (1994). _Active propagation of somatic action potentials into neocortical pyramidal cell dendrites_ | Nature 367: 69–72 | [doi:10.1038/367069a0](https://doi.org/10.1038/367069a0) | Original dendritic electrophysiological experiment | Demonstrates the importance of active dendritic conduction; suggests the necessity of spatial structure and active channels for models. |
| `(Mainen & Sejnowski, 1995, Science)` | Z. F. Mainen; T. J. Sejnowski (1995). _[[TBF-BS/EN/04_Evidence and Reasoning/Evidence Quality/Reliability\|Reliability]] of spike timing in neocortical neurons_ | Science 268(5216): 1503–1506 | [doi:10.1126/science.7770778](https://doi.org/10.1126/science.7770778) | Original electrophysiological experiment | Spike-time precision depends on input temporal structure; does not prove that a given model is accurate for all inputs. |
| `(Mainen & Sejnowski, 1996, Nature)` | Z. F. Mainen; T. J. Sejnowski (1996). _Influence of dendritic structure on firing pattern in model neocortical neurons_ | Nature 382: 363–366 | [doi:10.1038/382363a0](https://doi.org/10.1038/382363a0) | Multicompartment computational study | Different dendritic geometries can affect firing patterns; computational conclusions must be judged together with physiological data. |
| `(Fox, 1997, Biophys J)` | R. F. Fox (1997). _Stochastic versions of the Hodgkin-Huxley equations_ | Biophys J 72(5): 2068–2074 | [doi:10.1016/S0006-3495(97)78850-7](https://doi.org/10.1016/S0006-3495\(97\)78850-7) | Stochastic simulation methods paper | Proposes HH-type noise approximations; error depends on the true channel stochastic dynamics model. |
| `(Hines & Carnevale, 1997, Neural Comput)` | M. L. Hines; N. T. Carnevale (1997). _The NEURON simulation environment_ | Neural Comput 9(6): 1179–1209 | [doi:10.1162/neco.1997.9.6.1179](https://doi.org/10.1162/neco.1997.9.6.1179) | Simulation software and numerical methods | Provides a compartmental and numerical solving environment; software running does not mean any model has passed biological validation. |
| `(Meunier & Segev, 2002, Trends Neurosci)` | C. Meunier; I. Segev (2002). _Playing the Devil's advocate: is the Hodgkin–Huxley model useful?_ | Trends Neurosci 25(11): 558–563 | [doi:10.1016/S0166-2236(02)02278-6](https://doi.org/10.1016/S0166-2236\(02\)02278-6) | Critical review | Analyzes the channel number, stochasticity, and scope of the original model; an opinion paper, not a new experimental replication. |
| `(Golowasch et al., 2002, J Neurophysiol)` | J. Golowasch; M. S. Goldman; L. F. Abbott; E. Marder (2002). _Failure of Averaging in the Construction of a Conductance-Based Neuron Model_ | J Neurophysiol 87(2): 1129–1131 | [doi:10.1152/jn.00412.2001](https://doi.org/10.1152/jn.00412.2001) | Computational and methodological analysis | Reveals the risk of simple parameter averaging in nonlinear conductance models; does not show that all averaging strategies fail. |
| `(Izhikevich, 2003, IEEE Trans Neural Netw)` | E. M. Izhikevich (2003). _Simple model of spiking neurons_ | IEEE Trans Neural Netw 14(6): 1569–1572 | [doi:10.1109/TNN.2003.820440](https://doi.org/10.1109/TNN.2003.820440) | Simplified spiking model method | Low computational cost and able to simulate multiple firing classes; lacks the same ionic kinetic explanation as HH. |
| `(Prinz et al., 2004, Nat Neurosci)` | A. A. Prinz; D. Bucher; E. Marder (2004). _Similar network activity from disparate circuit parameters_ | Nat Neurosci 7(12): 1345–1352 | [doi:10.1038/nn1352](https://doi.org/10.1038/nn1352) | Large-scale computational model study | Multiple parameter combinations produce similar network activity; proves parameter degeneracy in a specific model, not that identification is impossible in all cases. |
| `(Clay, 2005, Prog Biophys Mol Biol)` | J. R. Clay (2005). _Axonal excitability revisited_ | Prog Biophys Mol Biol 88(1): 59–90 | [doi:10.1016/j.pbiomolbio.2003.12.004](https://doi.org/10.1016/j.pbiomolbio.2003.12.004) | Critical review of mechanism/model | Summarizes the applicability of classical HH to the squid giant axon and revisions of gating mechanisms; not a single new experiment. |
| `(Brette & Gerstner, 2005, J Neurophysiol)` | R. Brette; W. Gerstner (2005). _Adaptive Exponential [[TBF-BS/EN/03_Methods and Models/Theoretical and Computational Models/Integrate-and-Fire Model\|Integrate-and-Fire Model]] as an Effective Description of Neuronal Activity_ | J Neurophysiol 94(5): 3637–3642 | [doi:10.1152/jn.00686.2005](https://doi.org/10.1152/jn.00686.2005) | Simplified model and fitting study | Provides an alternative route for spike-timing models and parameter estimation; not equivalent to a true gating biophysical model. |
| `(Achard & De Schutter, 2006, PLoS Comput Biol)` | P. Achard; E. De Schutter (2006). _Complex Parameter Landscape for a Complex Neuron Model_ | PLoS Comput Biol 2(7): e94 | [doi:10.1371/journal.pcbi.0020094](https://doi.org/10.1371/journal.pcbi.0020094) | Complex parameter-space computational study | Shows multiple feasible parameter regions and model identifiability issues; results depend on the model and the evaluation function. |
| `(Naundorf et al., 2006, Nature)` | B. Naundorf; F. Wolf; M. Volgushev (2006). _Unique features of action potential initiation in cortical neurons_ | Nature 440: 1060–1063 | [doi:10.1038/nature04610](https://doi.org/10.1038/nature04610) | Experimental and modeling study | Proposes the peculiarity of cortical action potential initiation dynamics and its explanation; competing explanations such as compartmental models exist subsequently. |
| `(Marder & Goaillard, 2006, Nat Rev Neurosci)` | E. Marder; J.-M. Goaillard (2006). _Variability, compensation and homeostasis in neuron and network function_ | Nat Rev Neurosci 7: 563–574 | [doi:10.1038/nrn1949](https://doi.org/10.1038/nrn1949) | Review and convergence of evidence | Summarizes neuronal parameter variability, compensation, and functional homeostasis; does not mean that arbitrary parameter changes have no effect on function. |
| `(Druckmann et al., 2007, Front Neurosci)` | S. Druckmann; Y. Banitt; A. Gidon; F. Schürmann; H. Markram; I. Segev (2007). _A novel multiple objective optimization framework for constraining conductance-based neuron models by experimental data_ | Front Neurosci 1(1): 7–18 | [doi:10.3389/neuro.01.1.1.001.2007](https://doi.org/10.3389/neuro.01.1.1.001.2007) | Original multi-objective optimization method study | Multiple electrophysiological features jointly constrain parameters; depends on feature selection, data quality, and model specification. |
| `(Kole et al., 2008, Nat Neurosci)` | M. H. P. Kole; S. U. Ilschner; B. M. Kampa; et al. (2008). _Action potential generation requires a high sodium channel density in the axon initial segment_ | Nat Neurosci 11: 178–186 | [doi:10.1038/nn2040](https://doi.org/10.1038/nn2040) | Cross-study of experiment, staining, and computation | Constrains the spatial distribution of Na⁺ channels in the cortical axon initial segment; a specific cell type cannot be directly generalized to all brain regions. |
| `(Pospischil et al., 2008, Biol Cybern)` | M. Pospischil; M. Toledo-Rodriguez; C. Monier; et al. (2008). _Minimal Hodgkin-Huxley type models for different classes of cortical and thalamic neurons_ | Biol Cybern 99(4–5): 427–441 | [doi:10.1007/s00422-008-0263-8](https://doi.org/10.1007/s00422-008-0263-8) | Model construction from cross-experimental data / review | Demonstrates simplified HH-type fitting of multiple cortical and thalamic firing features; the model is still bounded by the training data and selected channels. |
| `(Van Geit et al., 2008, Biol Cybern)` | W. Van Geit; E. De Schutter; P. Achard (2008). _Automated neuron model optimization techniques: a review_ | Biol Cybern 99(4–5): 241–251 | [doi:10.1007/s00422-008-0257-6](https://doi.org/10.1007/s00422-008-0257-6) | Review of model optimization methods | Systematically discusses error functions and search algorithms; methodological recommendations are not experimental validation. |
| `(Jolivet et al., 2008, J Neurosci Methods)` | R. Jolivet; R. Kobayashi; A. Rauch; R. Naud; S. Shinomoto; W. Gerstner (2008). _A benchmark test for a quantitative assessment of simple neuron models_ | J Neurosci Methods 169(2): 417–424 | [doi:10.1016/j.jneumeth.2007.11.006](https://doi.org/10.1016/j.jneumeth.2007.11.006) | Model-evaluation benchmark methods study | Emphasizes quantitative comparison with unified data and held-out tests; mainly aimed at simplified neuron models. |
| `(Hu et al., 2009, Nat Neurosci)` | W. Hu; C. Tian; T. Li; et al. (2009). _Distinct contributions of Na(v)1.6 and Na(v)1.2 in action potential initiation and backpropagation_ | Nat Neurosci 12: 996–1002 | [doi:10.1038/nn.2359](https://doi.org/10.1038/nn.2359) | Cross-study of electrophysiology, molecules, and modeling | Supports functional division of AIS Nav subtypes in specific cortical pyramidal neurons; does not mean the same for all neurons. |
| `(Gerstner & Naud, 2009, Science)` | W. Gerstner; R. Naud (2009). _Neuroscience. How good are neuron models?_ | Science 326(5951): 379–380 | [doi:10.1126/science.1181936](https://doi.org/10.1126/science.1181936) | Commentary / methodological viewpoint | Emphasizes evaluating models by data extrapolation and research goals; a commentary does not provide new independent experimental replication. |
| `(Gleeson et al., 2010, PLoS Comput Biol)` | P. Gleeson; S. Crook; R. C. Cannon; et al. (2010). _NeuroML: A Language for Describing Data Driven Models of Neurons and Networks with a High Degree of Biological Detail_ | PLoS Comput Biol 6(6): e1000815 | [doi:10.1371/journal.pcbi.1000815](https://doi.org/10.1371/journal.pcbi.1000815) | Model exchange and specification method | Supports structured description and cross-tool model exchange; format compatibility does not mean strictly identical output across engines. |
| `(Goldwyn & Shea-Brown, 2011, PLoS Comput Biol)` | J. H. Goldwyn; E. Shea-Brown (2011). _The What and Where of Adding Channel Noise to the Hodgkin-Huxley Equations_ | PLoS Comput Biol 7(11): e1002247 | [doi:10.1371/journal.pcbi.1002247](https://doi.org/10.1371/journal.pcbi.1002247) | Review of stochastic channel modeling methods | Points out applicable conditions and quantitative errors of stochastic HH approximations; a review does not mean any noise model is valid. |
| `(Hay et al., 2011, PLoS Comput Biol)` | E. Hay; S. Hill; F. Schürmann; H. Markram; I. Segev (2011). _Models of neocortical layer 5b pyramidal cells capturing a wide range of dendritic and perisomatic active properties_ | PLoS Comput Biol 7(7): e1002107 | [doi:10.1371/journal.pcbi.1002107](https://doi.org/10.1371/journal.pcbi.1002107) | Experimentally constrained multicompartment computational model | Simultaneously fits multiple dendritic and somatic active properties; parameters are not unique and do not cover all cell types. |
| `(Brette, 2013, PLoS Comput Biol)` | R. Brette (2013). _Sharpness of Spike Initiation in Neurons Explained by Compartmentalization_ | PLoS Comput Biol 9(12): e1003338 | [doi:10.1371/journal.pcbi.1003338](https://doi.org/10.1371/journal.pcbi.1003338) | Competing computational explanation | Uses compartmentalization to explain the steepness of somatic spike initiation; a model explanation does not by itself refute all molecular-cooperation hypotheses. |
| `(Markram et al., 2015, Cell)` | H. Markram; E. Muller; S. Ramaswamy; et al. (2015). _Reconstruction and Simulation of Neocortical Microcircuitry_ | Cell 163(2): 456–492 | [doi:10.1016/j.cell.2015.09.029](https://doi.org/10.1016/j.cell.2015.09.029) | Large-scale digital reconstruction / network simulation | Demonstrates a model example integrating multiple neuron and synapse parameters; network predictions depend on many additional assumptions and calibration. |
| `(Ori et al., 2018, PNAS)` | H. Ori; E. Marder; S. Marom (2018). _Cellular function given parametric variation in the Hodgkin and Huxley model of excitability_ | PNAS 115(35): E8211–E8218 | [doi:10.1073/pnas.1808552115](https://doi.org/10.1073/pnas.1808552115) | Parameter sensitivity and modeling study | Provides an analysis of how structure and dynamics jointly affect excitability; not direct experimental validation of all cellular parameter compensation. |
| `(Stimberg et al., 2019, eLife)` | M. Stimberg; R. Brette; D. F. M. Goodman (2019). _Brian 2, an intuitive and efficient neural simulator_ | eLife 8: e47314 | [doi:10.7554/eLife.47314](https://doi.org/10.7554/eLife.47314) | Simulation software methods paper | Supports flexible simulation of conductances and network dynamics; software capability cannot replace external validation of the model itself. |
| `(Wells et al., 2024, PRX Life)` | S. A. Wells; J. D. Taylor; P. G. Morris; A. Nogaret (2024). _Inferring the Dynamics of Ionic Currents from Recursive Piecewise Data Assimilation of Approximate Neuron Models_ | PRX Life 2: 023007 | [doi:10.1103/PRXLife.2.023007](https://doi.org/10.1103/PRXLife.2.023007) | Original study of model misspecification / data assimilation | Shows that current trajectories and parameter inference differ in reliability under structural misspecification; conclusions are limited to the study's simulation and biological recording design. |
| `(Deistler et al., 2025, Nat Methods)` | M. Deistler; K. L. Kadhim; M. Pals; et al. (2025). _Jaxley: differentiable simulation enables large-scale training of detailed biophysical models of neural dynamics_ | Nat Methods 22: 2649–2657 | [doi:10.1038/s41592-025-02895-w](https://doi.org/10.1038/s41592-025-02895-w) | Original method for new simulation / differentiable optimization | Accelerates training of large numbers of biophysical parameters and network models; computational examples cannot prove unique mechanism or external reproducibility. |

- **Relatively stable knowledge**: classical Na⁺/K⁺ conductance changes can explain a set of main features of the squid giant axon action potential; voltage-dependent gating and discrete ion channel activity are supported across techniques. But the original parameters, gating rates, and voltage sign conventions must remain conditional (Hodgkin & Huxley, 1952d, J Physiol; Armstrong & Bezanilla, 1973, Nature; Neher & Sakmann, 1976, Nature).
- **Important limitations or counterexamples**: the original HH does not include the channel types, morphology, and noise of many mammalian neurons; different parameters can produce similar output, and especially when the model structure is inaccurately specified, the fitted solution cannot be taken as the unique channel mechanism (Meunier & Segev, 2002, Trends Neurosci; Prinz et al., 2004, Nat Neurosci; Wells et al., 2024, PRX Life).
- **Competing explanations**: the seemingly steep cortical action potential initiation can be explained by different modeling hypotheses; a specific molecular cooperation mechanism cannot be asserted on the basis of a single waveform feature (Naundorf et al., 2006, Nature; Brette, 2013, PLoS Comput Biol).
