---
publish: true
type: method
title: "Attractor Network Model"
axis: Methods and Models
category: "Theoretical and Computational Models"
core: false
description: "A dynamics-based framework in which neural population states evolve toward stable or near-stable sets, characterizing associative memory, state maintenance, competitive selection, and continuous-variable representation, with physiological applicability assessed through model testing, population recordings, and causal perturbation."
aliases:
  - Attractor Neural Network
  - Attractor Network
  - Attractor Network Model
  - Attractor Neural Network
  - Attractor Network
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Attractor Network Model

> **One-sentence introduction:** The attractor network model represents a neural population as a dynamical system evolving over time, and studies how the network, through recurrent interactions, forms one or more stable, near-stable, or geometrically structured sets of states, thereby explaining associative memory, pattern completion, competitive selection, and persistent representation; **it is a class of models, not a unified neural mechanism already proven in all brain regions**. (Hopfield, 1982, PNAS; Amari, 1977, Biol Cybern; Inagaki et al., 2019, Nature; Khona & Fiete, 2022, Nat Rev Neurosci)

## Quick understanding

### From "a noisy cue" back to "a remembered state"

Imagine the brain stores two different scenes. When a partial cue is seen, the activity pattern may not fully match either scene; feedback between neurons gradually brings the population activity close to some familiar overall pattern. This mechanism—"different initial states eventually enter the same stable state or its vicinity"—is the intuitive meaning of an **attractor**. "Attraction" describes **the direction of flow in neural state space**, not the physical existence of some device that pulls neurons toward a center. Classical associative memory models formalize this process as content-addressable memory and energy descent. (Little, 1974, Math Biosci; Hopfield, 1982, PNAS; Hopfield, 1984, PNAS)

For a network with multiple stable memory states:

- **Attractor**: a stable set toward which states tend and are maintained in the absence of new drive or under fixed conditions.
- **Basin of attraction**: the region of initial states from which a given attractor can eventually be reached.
- **State transitions and separatrices**: input, noise, internal adaptation, or perturbation may carry the system from one basin into another; the boundary is often related to unstable states or saddle points.
- **Pattern completion**: partial or noisy cues guide the network to recover a previously stored pattern in a given model; being able to complete is a model function and does not automatically prove that all memory reconstruction in the brain is accomplished by the same mechanism. (Amit et al., 1985, Phys Rev A; Treves & Rolls, 1994, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]]; Jezek et al., 2011, Nature)

### Different classes, not all called "continuous attractors"

| Class | Typical form in state space | Phenomena it is suited to explain | Limitations that must be retained |
| --- | --- | --- | --- |
| **Discrete / point attractor** | One or more isolated stable fixed points | Content addressing, binary decisions, category/action preparation states | Fixed points must be tested by local stability or perturbation, not merely asserted by clustering |
| **Continuous attractor** | A family of nearly continuous stable states such as a line, ring, or torus | Head direction, spatial phase, eye position, continuous working memory | Continuous refers to **representational states**, and does not mean an infinite number of neurons or that connections are anatomically arranged in a ring |
| **Metastable / multistable states** | Population activity states with finite dwell time followed by switching | Spontaneous cortical activity, task-related state transitions | A "state" inferred by an HMM does not automatically equal a true dynamical attractor |
| **Limit cycles or attractors with more complex dynamics** | Repeated closed orbits, etc. | Certain mechanisms of oscillatory and rhythmic networks | Not a synonym for classical Hopfield steady-state memory, and a monotonic energy function may not exist |

Attractor networks are a **superordinate model class**; the previously generated "continuous attractor network" belongs to one of its main subclasses. The two nodes should not be merged as synonyms: this article focuses on **discrete associative memory, energy landscapes, and cross-task evidence evaluation**, while the dedicated continuous attractor article focuses on lines, rings, tori, and path integration. (Wilson & Cowan, 1972, Biophys J; Amari, 1977, Biol Cybern; Zhang, 1996, J Neurosci; Khona & Fiete, 2022, Nat Rev Neurosci)

**Three levels of understanding**:

1. **Theoretical existence**: a mathematical network does have stable states under specific parameters. (Hopfield, 1982, PNAS; Amit et al., 1985, Phys Rev A)
2. **Consistency with experimental phenomena**: population activity in the animal brain shows the persistence, drift, hysteresis, or transitions expected by the model. (Wills et al., 2005, Science; Wimmer et al., 2014, Nat Neurosci)
3. **Causal and circuit constraints**: a clear direction of perturbation, recovery after perturbation, and connection structure support a specific mechanism. (Kim et al., 2017, Science; Inagaki et al., 2019, Nature; Turner-Evans et al., 2020, Neuron)

These three levels must be kept separate; one should not claim to have found the real synaptic matrix merely because a network fits behavior.

## Principles and operating procedure

### 1. Minimal definition of a dynamical system

Let $\mathbf{x}(t)\in\mathbb{R}^N$ denote a state vector composed of the membrane states, firing rates, or effective activity of $N$ neural units. A **general form** is:

$$
\dot{\mathbf{x}}=\mathbf{F}(\mathbf{x},\mathbf{u};\boldsymbol{\theta})
+\boldsymbol{\eta}(t).
$$

$\mathbf{u}$ is the stimulus/context input, $\boldsymbol{\theta}$ represents parameters such as connections and time constants, and $\boldsymbol{\eta}$ is noise. The fixed point $\mathbf{x}^{*}$ under zero noise and fixed input $\mathbf{u}_0$ satisfies:

$$
\mathbf{F}(\mathbf{x}^{*},\mathbf{u}_0;\boldsymbol{\theta})=\mathbf{0}.
$$

For continuous-time models, all eigenvalues of the local Jacobian $J=\partial\mathbf{F}/\partial\mathbf{x}\vert_{\mathbf{x}^{*}}$ having negative real parts is a sufficient local criterion for a **hyperbolic stable fixed point**; when the real part is zero, finer nonlinear or manifold analysis is required. For the discrete-time map $\mathbf{x}_{t+1}=f(\mathbf{x}_t)$, the corresponding stability condition is that the Jacobian eigenvalues have modulus less than 1. **The negative-real-part criterion of continuous systems cannot be applied directly to discrete networks.** (Wilson & Cowan, 1972, Biophys J; Sussillo & Barak, 2013, Neural Comput; Khona & Fiete, 2022, Nat Rev Neurosci)

The basin of attraction depends on initial values, input protocol, noise, and parameters, and cannot be judged from a picture of the final state alone. Real networks may have multiple attractors, long transients, near-critical slow points, or non-autonomous input-driven trajectories. (Mante et al., 2013, Nature; Mazzucato et al., 2015, J Neurosci)

### 2. Classical discrete Hopfield network: energy, asynchronous updating, and memory retrieval

Let each unit take a bipolar state $s_i\in\{-1,+1\}$, with symmetric effective connections $w_{ij}=w_{ji}$, no self-connections $w_{ii}=0$, and threshold $\vartheta_i$; the classical energy function can be written as:

$$
E(\mathbf{s})
=-\frac12\sum_{i,j}w_{ij}s_is_j+
\sum_i\vartheta_i s_i.
$$

Select one unit $i$ for **asynchronous updating**:

$$
s_i\leftarrow\operatorname{sgn}
\left(\sum_jw_{ij}s_j-\vartheta_i\right).
$$

The case where the net input is exactly zero must be defined separately; a common treatment is to keep the original value. If an update actually flips the state, then:

$$
\Delta E=2s_i
\left(\sum_jw_{ij}s_j-\vartheta_i\right)<0.
$$

Here $s_i$ on the right-hand side refers to the state **before the flip**. This shows that under the above conditions of symmetry, no self-connections, and unit-by-unit asynchronous updating, the energy strictly decreases, and within a finite state space the system eventually stops at a state that no longer triggers a flip; the zero-field rule for flat energy must also be specified. **If all units are updated synchronously, weights are asymmetric, input changes over time, or a general spiking/rate-type recurrent model is used, this energy-descent conclusion cannot be applied without proof.** (Hopfield, 1982, PNAS; Hopfield, 1984, PNAS; Amit et al., 1985, Phys Rev A)

A common Hebbian storage scheme defines, for the given $P$ bipolar patterns $\boldsymbol{\xi}^{\mu}$:

$$
w_{ij}=\frac{1}{N}\sum_{\mu=1}^{P}
\xi_i^\mu\xi_j^\mu,\quad i\neq j,
\qquad w_{ii}=0.
$$

The patterns stored in this way are candidate attractors, **not guaranteed to be stable under arbitrary numbers of patterns, degrees of correlation, and noise conditions**. Cross-interference, non-target mixture states, spurious memories, and reduced capacity and retrieval performance may occur in practice; statistical-mechanics conclusions about capacity hold only under their explicit assumptions about random patterns, scale, and updating. (Amit et al., 1985, Phys Rev A; Treves & Rolls, 1994, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]])

> **Pedagogical numerical check:** one should start from multiple patterns with errors, record the energy at each step, the flipping states, and the final recall result; enumerate all initial values for a small network, and distinguish the basins of stored patterns, non-target attractors, and unrecoverable cases. The model weights in the example are not directly measured hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3|CA3]] connections.

### 3. Multistability and competition: selection, hysteresis, noise-driven switching

In nonlinear recurrent networks, different stable points may correspond to different choices or memories. A two-choice system often has two basins of attraction with an unstable boundary between them; as sensory evidence, bias, or background input changes, the network may show selection, noise-driven transitions, and **hysteresis** (changing the input in two directions gives different transition thresholds). Wilson–Cowan-type population dynamical systems, attractor-type decision circuits, and multistable statistical models provide mathematical tools for these predictions. (Wilson & Cowan, 1972, Biophys J; Wang, 2002, Neuron; Wong & Wang, 2006, J Neurosci)

Pay particular attention:

- **Two static peaks ≠ dynamics have proven bistability**. One must examine stable points from multiple initial values under the same input, recovery speed, separatrices, and trajectories.
- **Two activity clusters appearing successively in time ≠ two fixed points necessarily exist**. Input changes, adaptation, or hidden states can all produce similar results.
- **Stochastic jumps ≠ the energy model necessarily holds**. Noise can trigger state changes, but general non-gradient networks cannot automatically define a classical Hopfield potential or a Boltzmann equilibrium distribution. (Mazzucato et al., 2015, J Neurosci; Mante et al., 2013, Nature; Khona & Fiete, 2022, Nat Rev Neurosci)

### 4. Continuous attractors: a special branch within the overall model

If the fixed points are not isolated but form a family $\mathbf{x}^{*}(z)$, then along this family (tangentially) the system can show nearly neutral translation, while perturbations away from the manifold (transversely) tend to be pulled back. **This differs from the Hopfield network problem in which "each stored pattern corresponds to an isolated attractor".** Typical examples include the eye-position line attractor, the head-direction ring attractor, and the two-dimensional torus of grid modules. (Amari, 1977, Biol Cybern; Seung, 1996, PNAS; Zhang, 1996, J Neurosci; Burak & Fiete, 2009, PLoS Comput Biol)

- Computational models can make recurrent connections produce a directional activity peak and use self-motion drive to update an internal angle; the implementation depends on symmetry, input channels, and connection details. (Ben-Yishai et al., 1995, PNAS; Zhang, 1996, J Neurosci)
- The low-dimensional phase relationships of grid cells and subsequent torus-topology studies support predictions in the continuous-attractor direction, but population topology does not uniquely determine the physical synaptic architecture. (Yoon et al., 2013, Nat Neurosci; Gardner et al., 2022, Nature; Hermansen et al., 2024, Nat Commun)
- A 2024 small-scale network study is a reminder that **a limited number of neurons may also exhibit near-continuous coding, but their robustness and fine-tuning conditions must be examined**. A 2026 theoretical study further discusses how connectivity and tuning heterogeneity can still be compatible with latent attractor symmetry; it is not new direct proof from a mammalian connectome. (Noorman et al., 2024, Nat Neurosci; Clark et al., 2026, Nat Neurosci)

The complete continuous neural field kernel, periodic boundaries, velocity-integration errors, and head-direction/grid experiments should use the previous dedicated "continuous attractor network" article as the main entry point; this node retains only the classification and general tests across types.

### 5. Contemporary associative memory: from classical Hopfield to modern Hopfield/attention

The classical Hopfield network illustrates associative memory with symmetric pairwise weights and an energy function; the 2016 **Dense Associative Memory** expanded the class of expressible higher-order interactions, and the 2021 **Modern Hopfield Network** discussed attention-style updates and their storage/retrieval properties under a specific definition. They are important **machine-learning models and mathematical connections**, and do not mean that these same higher-order synapses, Transformer attention, or the same update mechanisms exist in the biological brain. (Krotov & Hopfield, 2016, NeurIPS; Ramsauer et al., 2021, ICLR)

A particularly easily confused pair of terms is: "**continuous-valued Hopfield unit**" means the neuron output can take continuous values; "**continuous attractor network**" means a nearly continuous family of steady states exists in state space. These are two different kinds of "continuous" and cannot be substituted for each other. (Hopfield, 1984, PNAS; Khona & Fiete, 2022, Nat Rev Neurosci)

### 6. Research modeling operating procedure

1. **Determine the question and candidate mechanisms**: is it associative memory completion, spatial working memory, binary decision, spontaneous cortical state switching, or direction/grid continuous representation? List non-attractor alternative mechanisms for each hypothesis. (Treves & Rolls, 1994, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]]; Mongillo et al., 2008, Science; Stokes, 2015, Trends Cogn Sci)
2. **Clarify observables**: choose single-neuron/population firing, calcium fluorescence, neurobehavioral trials, environmental cues, intervention labels, reaction times, etc.; distinguish experimental variables from implicit neural state coordinates. (Wills et al., 2005, Science; Wimmer et al., 2014, Nat Neurosci)
3. **Choose an appropriate model class**: binary Hopfield, rate-type recurrent network, neural field, spiking neural network, RNN state-space model, etc. Do not use properties demonstrated in one model to make unconditional guarantees for another. (Hopfield, 1982, PNAS; Compte et al., 2000, Cereb Cortex; Sussillo & Barak, 2013, Neural Comput)
4. **Write out the mathematical and implementation conditions**: connection symmetry, thresholds, update order, input time course, noise distribution, neuron dynamics, parameter priors, stopping criteria, boundaries, and stability diagnostics. (Hopfield, 1984, PNAS; Sussillo & Barak, 2013, Neural Comput)
5. **Fit and compare**: on the same training data, compare attractor models with feedforward, short-term synaptic, and dynamical-trajectory/state-space models; use independent trials/animals/conditions for prediction, and do not rely on an energy landscape drawn after observation. (Mante et al., 2013, Nature; Mongillo et al., 2008, Science)
6. **Test structural predictions**: measure convergence from multiple initial values under fixed input, error correction, basin size, hysteresis, recovery time, noise-induced transitions, and consistency with real behavior. (Wills et al., 2005, Science; Leutgeb et al., 2005, Neuron; Jezek et al., 2011, Nature)
7. **Perform targeted perturbations**: as far as possible distinguish displacement along the basin/manifold, perturbation away from the manifold, global network suppression, and non-participating cell controls; test whether the state recovers, shifts to another attractor, or is lost. (Li et al., 2016, Nature; Kim et al., 2017, Science; Inagaki et al., 2019, Nature; Vinograd et al., 2024, Nature)
8. **Incorporate anatomical and plasticity constraints**: use identified cell types, optogenetics, electron microscopy, connectivity, and pharmacological manipulation where possible; never claim directly from mathematical fitting that the weights are actual synaptic connections. (Turner-Evans et al., 2020, Neuron)
9. **Reproduce and extrapolate**: provide model parameters, code, version, random seed, data partitioning, and failure conditions, and evaluate across animals, stimulus intensities, and network sizes; state separately which parts are experiments and which are only model predictions. (Khona & Fiete, 2022, Nat Rev Neurosci; Clark et al., 2026, Nat Rev Neurosci)

### 7. Suggested minimal verification

| Verification object | Test input | Expected / criterion |
| --- | --- | --- |
| Classical Hopfield energy | Symmetric weights without self-connections, asynchronous flipping from multiple initial states | Energy **does not increase** at each update; decreases on a strict flip |
| Memory completion | Stored patterns and cues with several bits deliberately flipped | Statistics of success rate, false recall, and landing points from different initial values |
| Unstable/mixed memories | Interfering stored patterns, multiple initializations | Search for non-target stable states; do not report only successful cases |
| Synchronous update boundary | The same weights with synchronous rather than asynchronous updating | Do not force the asynchronous energy monotonicity theorem to apply |
| Local stability of fixed points | Continuous-model Jacobian and numerical integration from multiple initial values | Verify that eigenvalues agree with actual recovery under small perturbations |
| Local stability of discrete updates | Jacobian eigenvalues of a nonlinear discrete map | Use modulus less than 1, rather than reusing the continuous-time criterion |
| Noise and parameter perturbation | Vary noise amplitude, network size, and connection rules | Measure the distribution of basins, spurious memories, and recovery times |
| Population experimental validation | Decoding across time periods, animals, and independent conditions | Structural and dynamical predictions hold; avoid fitting and validating on the same data |
| Causal intervention | Targeted and non-targeted perturbation and controls | Test the recovery, rewriting, transition, and behavioral correspondence predicted by attractors |

These are **quality-control suggestions during model development**, not facts that come with the uploaded template, nor a claim that this work has completed a full experimental replication of any real animal circuit.

## What can and cannot be answered?

| Question | Explanation / testable prediction the model can give | Conclusion that is not allowed to be drawn directly |
| --- | --- | --- |
| Why can incomplete information be recovered into a complete memory? | Through basins of attraction and recurrent updating, shows the mathematical feasibility of pattern completion. (Hopfield, 1982, PNAS; Amit et al., 1985, Phys Rev A) | All recall in the brain depends on the same Hebbian matrix or energy function. |
| Can the network have multiple long-term stable states? | Predicts multiple stable endpoints, hysteresis, basins, and state transitions under fixed input. (Wilson & Cowan, 1972, Biophys J; Inagaki et al., 2019, Nature) | Clustering fMRI/electrophysiological activity into two classes proves that two stable fixed points exist. |
| Does working memory require persistent firing? | Some recurrent networks can maintain activity peaks, and the study of single-trial drift and memory errors. (Compte et al., 2000, Cereb Cortex; Wimmer et al., 2014, Nat Neurosci) | All working memory must depend on persistent firing; synaptic-silent or dynamic coding schemes have been excluded. (Mongillo et al., 2008, Science; Stokes, 2015, Trends Cogn Sci) |
| Does the hippocampus perform pattern completion/map switching? | Studies environmental deformation, basins, map switching, and history effects. (Wills et al., 2005, Science; Jezek et al., 2011, Nature) | Abrupt results in one experiment can summarize all environments and all [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3\|CA3]]/[[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]] changes; gradual changes also exist. (Leutgeb et al., 2005, Neuron) |
| Why do decisions show competition and stochastic reaction times? | Bistable and critical-boundary models can link evidence accumulation, choice, and reaction time. (Wang, 2002, Neuron; Wong & Wang, 2006, J Neurosci) | A behavioral binary choice proves that two energy minima exist in a specific brain region. |
| How are head-direction and grid variables continuously encoded? | Continuous attractor models can predict phase maintenance, drift, calibration, and recovery after perturbation. (Zhang, 1996, J Neurosci; Gardner et al., 2022, Nature) | Observing a ring/torus manifold uniquely determines the synaptic topology. |
| Can attractors be proven by perturbation? | Recovery/rewriting observed in a specific circuit is stronger than mere correlation. (Kim et al., 2017, Science; Inagaki et al., 2019, Nature; Vinograd et al., 2024, Nature) | A successful perturbation automatically proves unique necessity in all behaviors, or can be unconditionally extrapolated across species. |
| Is the energy landscape a direct measurement of brain activity? | Local minima and barriers can be computed in **explicit mathematical models with an energy function**. (Hopfield, 1982, PNAS; Hopfield, 1984, PNAS) | General asymmetric, strongly time-varying, or non-equilibrium brain circuits necessarily have the same global energy function. |
| Does modern Hopfield prove that the Transformer is a brain model? | Explains the mathematical connection between a specified machine-learning update and associative memory. (Krotov & Hopfield, 2016, NeurIPS; Ramsauer et al., 2021, ICLR) | Biological neurons implement Transformer attention or its higher-order connections. |

**Overall boundary:** an attractor is a testable hypothesis about **dynamical structure**, not a metaphorical substitute for "stable thought states", nor a single specific algorithm. Having low-dimensional representations, persistent firing, discrete state clustering, and causal recovery of basins are evidence of different strengths. (Sussillo & Barak, 2013, Neural Comput; Khona & Fiete, 2022, Nat Rev Neurosci)

## Spatial and temporal scales, and applicable objects

| Scale | Common objects and examples | Scope / limitations |
| --- | --- | --- |
| **Theoretical state space** | Finite states of discrete binary networks, $\mathbb{R}^N$ of continuous rate networks, low-dimensional manifolds | The dimension is the number of internal model states, not the dimension of real anatomical space |
| **Cell–microcircuit** | Excitatory–inhibitory recurrent networks, cortical working memory, inhibition balance, and local states | Requires constraints on somata, synapses, and input time course; cannot be uniquely inverted from statistical states. (Wilson & Cowan, 1972, Biophys J; Compte et al., 2000, Cereb Cortex) |
| **Population–brain region** | Hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3\|CA3]]/[[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA1\|CA1]], frontal premotor networks, entorhinal grid, head-direction circuits | Different circuits have different natures of evidence and cannot be pooled into one "cross-region attractor proven". (Wills et al., 2005, Science; Inagaki et al., 2019, Nature; Gardner et al., 2022, Nature) |
| **Behavioral time** | Short-term sensory evidence integration, delay-period preparation, persistent spatial-direction representation, and state transitions | The true scale of dwell times and slow dynamics varies with task and stimulus; a whole-brain universal number of seconds should not be assumed. (Wang, 2002, Neuron; Mazzucato et al., 2015, J Neurosci) |
| **Computational time / numerical scale** | Single asynchronous update, numerical step of continuous equations, stochastic network simulation time | Numerical integration accuracy, update order, and the actual physiological clock are not the same. (Hopfield, 1982, PNAS; Sussillo & Barak, 2013, Neural Comput) |
| **Species and experimental platforms** | Rodents, primates, Drosophila, and artificial neural networks | Functions may be analogous, but cell types and connection mechanisms may differ. (Wimmer et al., 2014, Nat Neurosci; Kim et al., 2017, Science; Vinograd et al., 2024, Nature) |
| **Artificial machine learning** | Dense Associative Memory, Modern Hopfield, attention-like networks | They are computational models and applications, and do not constitute animal-experiment replication. (Krotov & Hopfield, 2016, NeurIPS; Ramsauer et al., 2021, ICLR) |

For "whether an attractor truly exists", statistically recoverable low-dimensional trajectories and dynamically recoverable stable sets must be proven separately. For "how a circuit implements it", information about stimuli, cells, connections, and interventions is also needed. (Chaudhuri et al., 2019, Nat Neurosci; Turner-Evans et al., 2020, Neuron)

## Quality control and typical artifacts

### A. Mathematical implementation and numerical stability

| Risk | Possible spurious conclusion | Response |
| --- | --- | --- |
| **Treating synchronous updates as asynchronous** | Claiming that Hopfield energy does not increase at every update | Specify the update order and check against the theoretical conditions for unit-by-unit flipping. (Hopfield, 1982, PNAS) |
| **Asymmetric weights / self-connections included** | Applying the convergence proof of a symmetric energy function | Numerically check symmetry, diagonal, thresholds, and weight signs. |
| **Unclear sign at zero net input** | Different languages/versions produce different trajectories at flat energy | Define and publish the convention of tie-keeping, random breaking, or a fixed rule. |
| **Showing only successful pattern retrieval** | Ignoring spurious attractors, mixture states, and capacity collapse | Enumerate initial values of small networks; evaluate basins and false recall with multiple seeds in large networks. (Amit et al., 1985, Phys Rev A) |
| **Searching only stable points, not slow points and saddles** | Mistaking a slowly traversed unstable state for an attractor | Compute Jacobians, slow points, perturbed trajectories, and possible separatrices. (Sussillo & Barak, 2013, Neural Comput) |
| **Extending the energy-gradient model to general recurrent networks** | Inventing an energy landscape for brain circuits with asymmetric connections and time-varying drive | First prove that a Lyapunov function exists; otherwise describe only the flow in state space. |
| **Dependence on time step, noise, and initial-value choice** | False convergence, artificial transitions, and non-robust memory | Report step-size convergence, multiple initial values, noise, and parameter sensitivity. |

### B. Confounds in neural experiments

1. **Neural state clustering is not attractor dynamics itself**: HMMs, clustering, or low-dimensional dimensionality reduction may identify recurring states, but without fixed conditions, multiple initial values, and recovery after perturbation, one cannot assert that a stable endpoint has been identified. (Mazzucato et al., 2015, J Neurosci; Sussillo & Barak, 2013, Neural Comput)
2. **Input and behavior push the trajectory**: apparently stable activity may be caused by sustained sensory drive, common input, behavioral speed, or motor preparation states; input/behavior must be controlled and feedback modeled. (Mante et al., 2013, Nature; Wimmer et al., 2014, Nat Neurosci)
3. **Anatomical and time-course differences across tasks**: the Drosophila ring circuit, rodent frontal bistability, and hypothalamic line attractor involve different species, tasks, and cell populations, and cannot be collectively called three replications of the same circuit. (Kim et al., 2017, Science; Inagaki et al., 2019, Nature; Vinograd et al., 2024, Nature)
4. **Hippocampal experiments contain genuine competing evidence**: Wills et al. (2005) observed map changes supporting attractor predictions, while Leutgeb et al. (2005) found gradual, non-synchronous changes and hysteresis within the same broad class of problems; environmental deformation, cue control, recording region, and prior learning history should be compared rather than erasing the differences. (Wills et al., 2005, Science; Leutgeb et al., 2005, Neuron)
5. **Correlation, topology, and intervention belong to different levels**: phase coordination, population manifolds, optogenetic rewriting, and connectomes are complementary evidence; a topological map cannot be inverted into a synaptic matrix, nor does a connectome directly give the dynamical gain of state transitions. (Yoon et al., 2013, Nat Neurosci; Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron; Gardner et al., 2022, Nature)
6. **Perturbation must check target and bypass effects**: local activity recovery may depend on contralateral or external input, and cannot be attributed to independent self-recovery of the suppressed side's circuit; the bilateral coupling evidence of Li et al. (2016) can be taken as a counterexample. (Li et al., 2016, Nature)
7. **Reanalysis of existing data is not a new animal sample**: some population-manifold or topology work used public recordings or reanalyzed trials; the literature table should clearly distinguish new collection, secondary analysis, and genuinely independent replication. (Yoon et al., 2013, Nat Neurosci; Hermansen et al., 2024, Nat Commun)
8. **Negative results also require caution**: failure to see discrete jumps does not necessarily exclude all forms of attractors; it may also be because the basins are shallow, the system is externally driven, states are quasi-continuous, or the measurement's temporal resolution is insufficient. (Leutgeb et al., 2005, Neuron; Khona & Fiete, 2022, Nat Rev Neurosci)

### C. Recommended minimum reproducibility record

- Model: code, neuron model, connectivity-matrix construction, symmetry/diagonal checks, thresholds, update strategy, input sequence, noise, random seed.
- Analysis: independent initialization of each model, stable-state search, basin metrics, conditions of applicability of the energy or Lyapunov function, local eigenvalues of fixed points.
- Data: animal/cell/trial counts, screening and preprocessing, decoder training/test split, stimuli, behavioral conditions, and recording duration.
- Intervention: target cells and states, time course, intensity, equal-input ineffective controls, trajectories and behavioral results after perturbation.
- Comparison: competing models, parameter recovery, out-of-data prediction, failure cases, and whether conclusions are stable after changing the analysis pipeline.

These requirements apply to treating attractor models as **rigorous research tools**, not a unified standard that all original papers have already met.

## Representative experiments or applications

### Evidence routes and main conclusions

| Line of research | Representative studies | What evidence it provides | What it is insufficient to prove |
| --- | --- | --- | --- |
| **Starting point of associative memory** | (Marr, 1971, Philos Trans R Soc Lond B; Little, 1974, Math Biosci; Hopfield, 1982, PNAS; Hopfield, 1984, PNAS; Amit et al., 1985, Phys Rev A) | Formal theory of memory stable states, energy landscapes, pattern completion, and capacity dependence | Directly determining the real connection weights of the hippocampus or neocortex |
| **Population dynamics and activity peaks** | (Wilson & Cowan, 1972, Biophys J; Amari, 1977, Biol Cybern; Ben-Yishai et al., 1995, PNAS; Seung, 1996, PNAS; Zhang, 1996, J Neurosci) | Mechanistic feasibility of excitation–inhibition, multistability, and continuous-variable maintenance | All species using the same connection kernel |
| **Cortical working memory/decision** | (Wang, 1999, J Neurosci; Compte et al., 2000, Cereb Cortex; Wang, 2002, Neuron; Wong & Wang, 2006, J Neurosci) | Biophysical candidate mechanisms for persistent activity and competitive selection | Every relevant brain region being proven to contain the hypothesized fixed points |
| **Two classes of hippocampal environmental deformation results** | (Wills et al., 2005, Science; Leutgeb et al., 2005, Neuron) | Original experiments supporting and limiting discrete map attractor theory, presented side by side | One set of experiments representing universal consensus or the other set completely refuting attractors |
| **Rapid switching of hippocampal maps** | (Treves & Rolls, 1994, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]; Jezek et al., 2011, Nature) | [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3\|CA3]]-related associative memory theory and theta-scale map switching | Completed full causal identification of specific recurrent synapses |
| **Competing working-memory mechanisms** | (Mongillo et al., 2008, Science; Stokes, 2015, Trends Cogn Sci) | Synaptic states and dynamic coding can explain part of memory maintenance | Excluding all alternative mechanisms merely because activity exists during the delay period |
| **Data analysis of attractors and manifolds** | (Sussillo & Barak, 2013, Neural Comput; Mante et al., 2013, Nature; Yoon et al., 2013, Nat Neurosci; Wimmer et al., 2014, Nat Neurosci; Chaudhuri et al., 2019, Nat Neurosci) | Low-dimensional structure and predictive relationships in neural populations and computational RNNs | A statistical manifold shape uniquely pointing to a certain class of connection graph |
| **Natural cortical metastability** | (Mazzucato et al., 2015, J Neurosci) | State transitions and model coupling in spontaneous/evoked activity | Short-term clustering being in all cases long-lived fixed-point attractors |
| **Drosophila ring system** | (Seelig & Jayaraman, 2015, Nature; Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron) | Progressive imaging, causal rewriting, and structure–function evidence | Directly generalizing the Drosophila microcircuit to the human brain |
| **Mouse motor preparation and discrete attractors** | (Li et al., 2016, Nature; Inagaki et al., 2019, Nature) | Recovery after perturbation and discrete endpoint dynamics in the frontal cortex | All planning tasks and all preparatory-period neurons using bistability |
| **Two-dimensional continuous grid representation** | (Burak & Fiete, 2009, PLoS Comput Biol; Gardner et al., 2022, Nature; Hermansen et al., 2024, Nat Commun) | Theoretical integration, torus topology, and analysis under restricted behavior | The torus equaling the anatomical shape, or proving exact synaptic weights |
| **Boundary extension of continuous mechanisms, 2024–2026** | (Noorman et al., 2024, Nat Neurosci; Vinograd et al., 2024, Nature; Clark et al., 2026, Nat Neurosci) | Small-network fine-tuning, line-attractor intervention in a specific mammal, heterogeneous circuit theory | All physiological networks possessing robust, identically formed continuous attractors |
| **Modern artificial associative memory** | (Krotov & Hopfield, 2016, NeurIPS; Ramsauer et al., 2021, ICLR) | Machine-learning theory of higher-order and attention-related updates | Biological neural networks implementing the same higher-order pattern storage or Transformer algorithm |
| **Integration of theoretical evidence** | (Khona & Fiete, 2022, Nat Rev Neurosci) | A cross-system evidence map and conditions of applicability for attractors/integrators | Adding a new independent replicated experimental dataset |

### How to read differences among studies

**The hippocampal map is an important example of controversy.** The deformation-cue results of Wills et al. (2005) fit the prediction that the attractor map changes from one end to the other; Leutgeb et al. (2005) observed gradual, non-synchronous map transformations under different environments and experience conditions, and also reported history dependence and hysteresis. Together they suggest that **"the hippocampus has state preferences" does not equal "all continuous changes in input must produce an all-neuron synchronous step change"**. (Wills et al., 2005, Science; Leutgeb et al., 2005, Neuron)

**Cortical dynamical evidence is no longer limited to simple model fitting.** Monkey prefrontal working-memory data are related to model predictions of activity-peak drift, recovery after perturbation exists during action preparation in mice, and later studies described mouse frontal delay activity as tending toward discrete endpoints. However, each step must check input, contralateral circuits, recorded cells, single trials, and the coverage of the intervention. (Wimmer et al., 2014, Nat Neurosci; Li et al., 2016, Nature; Inagaki et al., 2019, Nature)

**Continuous attractors are a special case and cannot be "stamped" by a single topology plot.** The Drosophila ring interventions and electron-microscopy structural work of 2017–2020, the 2022 grid-cell torus study, and the 2024 holographic optogenetic perturbation of the hypothalamic line attractor provided constraints at different levels; population geometry, structural connectivity, and causal recovery should be recorded separately. (Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron; Gardner et al., 2022, Nature; Vinograd et al., 2024, Nature)

## Relations to other methods

| Adjacent method / concept | Main relation | Priority for comparison or division of labor |
| --- | --- | --- |
| **Continuous attractor network** | Is a **subclass** of attractor networks, emphasizing tangential near-neutrality, transverse stability, and continuous-variable updating. (Amari, 1977, Biol Cybern; Khona & Fiete, 2022, Nat Rev Neurosci) | Details of lines/rings/tori, head direction, and grids go into the dedicated continuous attractor article; this article retains the overall classification, discrete memory, and multistability. |
| **Hopfield network / modern Hopfield network** | Classical Hopfield is a discrete point-attractor model with a specific energy and update structure; modern Hopfield is a related but non-equivalent machine-learning extension. (Hopfield, 1982, PNAS; Ramsauer et al., 2021, ICLR) | Do not treat the attention update of Modern Hopfield directly as validation of biological neural networks. |
| **Hodgkin–Huxley model** | HH explains single-cell ionic conductance and action potential waveforms; attractors describe **population-level** stable states; conductance models can be used as units of recurrent networks. (Wang, 1999, J Neurosci; Compte et al., 2000, Cereb Cortex) | Membrane channel questions preferentially use HH; memory basins or perturbation recovery require network models and population recordings. |
| **Spiking neural network (SNN)** | SNN describes spiking units and event propagation; some of these networks may have attractors, and some may not. (Khona & Fiete, 2022, Nat Rev Neurosci) | Attractors require proof of dynamical properties; one cannot claim their existence merely from spikes and feedback. |
| **STDP / synaptic plasticity** | Can propose or train update mechanisms for recurrent weights, but a single temporal learning rule does not automatically form stable attractors. (Treves & Rolls, 1994, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]; Khona & Fiete, 2022, Nat Rev Neurosci) | Report separately "how the weights are learned" and "what dynamics arise once the weights are fixed". |
| **Reinforcement learning models** | Reinforcement learning gives learning objectives for reward, value, and policy; attractors can serve as state-maintenance/decision network mechanisms. (Wang, 2002, Neuron; Wong & Wang, 2006, J Neurosci) | A model having two decision attractors does not mean it has explained reward-driven policy optimization. |
| **Wilson–Cowan and neural field models** | Can construct recurrent neural population systems, but do not guarantee that all parameters have stable attractors. (Wilson & Cowan, 1972, Biophys J; Amari, 1977, Biol Cybern) | Solve for fixed points, Jacobians, and parameter bifurcations, rather than judging by model name. |
| **RNN, manifold learning, and state-space methods** | Find fixed points, slow points, and trajectories from high-dimensional recordings or trained RNNs; statistical manifolds are the entry point for evidence. (Sussillo & Barak, 2013, Neural Comput; Mante et al., 2013, Nature) | Combine dynamics and intervention to prevent inferring attractors from low-dimensional embeddings alone. |
| **Short-term synaptic / activity-silent working memory** | Can provide memory-maintenance mechanisms other than persistent firing under some conditions, and is an important competing line. (Mongillo et al., 2008, Science; Stokes, 2015, Trends Cogn Sci) | Compare perturbations, delay-period activity, reactivation, and prediction differences across tasks. |
| **Causal intervention and connectomics** | Can constrain whether a network mechanism is necessary, sufficient, and what connections could implement it. (Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron; Vinograd et al., 2024, Nature) | Structure, function, dynamics, and behavior each have their own objects of validation. |

## Related nodes

- **Closely related node names already discussed:** continuous attractor network, spiking neural network, Hodgkin–Huxley model, reinforcement learning model, spike-timing-dependent plasticity.
- **Theoretical nodes awaiting verification:** Hopfield network, energy landscape, associative memory, pattern completion, neural field model, Wilson–Cowan model, multistable network, metastability, neural dynamical system, manifold learning, fixed-point analysis, mixture states and spurious memory.
- **Research objects/circuits awaiting verification:** hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3|CA3]], place cell, head-direction cell, grid cell, prefrontal working-memory neurons, central executive network.
- **Scientific questions awaiting verification:** working-memory maintenance, memory retrieval, abrupt versus gradual representational change, neural state transitions, evidence accumulation, path integration, stability of cortical states.
- **Potential cross-axis associations:** neural correlation and causal inference, reproducibility, model identifiability, perturbation design, and competing explanations.

## References

**Literature strategy:** classical theory, original experiments, intervention evidence, competing models, cross-system reviews, and recent theory are presented in layers. This is a **representative literature selection** for a research-oriented knowledge node, not a systematic review or quantitative meta-analysis. The main text uses `(Author et al., Year, Journal abbreviation)`, retaining both surnames for two authors; at the end, the full title, publication information, DOI or stable paper entry, nature of evidence, and inference limitations are recorded item by item. No unconfirmed DOI is fabricated.

| Main-text citation | Authors, year, and paper title | Journal / publication information | DOI / permanent link | Nature of material | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Marr, 1971, Philos Trans R Soc Lond B)` | Marr, D. (1971). Simple memory: a theory for archicortex. | Philos Trans R Soc Lond B 262(841):23–81 | [DOI](https://doi.org/10.1098/rstb.1971.0078) | Early neural memory theory | Proposes a computational hypothesis of hippocampal memory; not equivalent to empirically confirming a specific attractor circuit. |
| `(Wilson & Cowan, 1972, Biophys J)` | Wilson, H. R. & Cowan, J. D. (1972). Excitatory and inhibitory interactions in localized populations of model neurons. | Biophys J 12(1):1–24 | [DOI](https://doi.org/10.1016/S0006-3495%2872%2986068-5) | Theory / population dynamics | Demonstrates conditions for multistability, hysteresis, and limit cycles in excitatory–inhibitory systems; not all recurrent populations must be attractor memories. |
| `(Little, 1974, Math Biosci)` | Little, W. A. (1974). The existence of persistent states in the brain. | Math Biosci 19(1–2):101–120 | [DOI](https://doi.org/10.1016/0025-5564%2874%2990031-5) | Theory / statistical mechanics | Discusses persistent states in neural networks and the statistical-physics analogy; arguments for biological realism depend on model assumptions. |
| `(Amari, 1977, Biol Cybern)` | Amari, S. (1977). Dynamics of pattern formation in lateral-inhibition type neural fields. | Biol Cybern 27(2):77–87 | [DOI](https://doi.org/10.1007/BF00337259) | Theory / neural field | Studies the stability of local activity peaks and pattern formation; continuous fields and connection structure are assumptions. |
| `(Hopfield, 1982, PNAS)` | Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. | PNAS 79(8):2554–2558 | [DOI](https://doi.org/10.1073/pnas.79.8.2554) | Original theory / discrete associative memory | Proposes the energy landscape and content-addressable memory; the mathematical structure does not constitute measured neural synaptic weights. |
| `(Hopfield, 1984, PNAS)` | Hopfield, J. J. (1984). Neurons with graded response have collective computational properties like those of two-state neurons. | PNAS 81(10):3088–3092 | [DOI](https://doi.org/10.1073/pnas.81.10.3088) | Theory / continuous-response network | Extends to continuous-valued neural units; should not be conflated with continuous attractor manifolds. |
| `(Amit et al., 1985, Phys Rev A)` | Amit, D. J., Gutfreund, H. & Sompolinsky, H. (1985). Spin-glass models of neural networks. | Phys Rev A 32(2):1007–1018 | [DOI](https://doi.org/10.1103/PhysRevA.32.1007) | Statistical mechanics theory | Analyzes memory stable states, mixture states, and spin-glass-like behavior; capacity conclusions have pattern and limit conditions. |
| `(Treves & Rolls, 1994, Hippocampus)` | Treves, A. & Rolls, E. T. (1994). Computational analysis of the role of the hippocampus in memory. | [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]] 4(3):374–391 | [DOI](https://doi.org/10.1002/hipo.450040319) | Theoretical integration / review | Discusses associative mechanisms of hippocampal storage and recall; not a single causal proof of the hippocampal [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/CA3\|CA3]] attractor microcircuit. |
| `(Ben-Yishai et al., 1995, PNAS)` | Ben-Yishai, R., Bar-Or, R. L. & Sompolinsky, H. (1995). Theory of orientation tuning in visual cortex. | PNAS 92(9):3844–3848 | [DOI](https://doi.org/10.1073/pnas.92.9.3844) | Theory / ring network | Shows that rotationally symmetric recurrent interactions can generate orientation selectivity; not a direct measurement of cortical ring connections. |
| `(Seung, 1996, PNAS)` | Seung, H. S. (1996). How the brain keeps the eyes still. | PNAS 93(23):13339–13344 | [DOI](https://doi.org/10.1073/pnas.93.23.13339) | Theory / neural integrator | A line attractor model explains persistent eye-position coding; separate testing of feedback fine-tuning and the actual circuit is required. |
| `(Zhang, 1996, J Neurosci)` | Zhang, K. (1996). Representation of spatial orientation by the intrinsic dynamics of the head-direction cell ensemble: a theory. | J Neurosci 16(6):2112–2126 | [DOI](https://doi.org/10.1523/JNEUROSCI.16-06-02112.1996) | Theory / ring attractor | Proposes head-direction state maintenance and angular-velocity updating mechanisms; proposing a model does not equal connections having been directly discovered. |
| `(Wang, 1999, J Neurosci)` | Wang, X.-J. (1999). Synaptic basis of cortical persistent activity: the importance of NMDA receptors to working memory. | J Neurosci 19(21):9587–9603 | [DOI](https://doi.org/10.1523/JNEUROSCI.19-21-09587.1999) | Biophysical computational model | Gives mechanistic conditions for NMDA-mediated recurrent persistent activity; not a pharmacological measurement of all working-memory cells. |
| `(Compte et al., 2000, Cereb Cortex)` | Compte, A., Brunel, N., Goldman-Rakic, P. S. & Wang, X.-J. (2000). Synaptic mechanisms and network dynamics underlying spatial working memory in a cortical network model. | Cereb Cortex 10(9):910–923 | [DOI](https://doi.org/10.1093/cercor/10.9.910) | Theory / biophysical network | Simulates spatial working-memory activity peaks and their drift; not yet the unique physiological implementation. |
| `(Wang, 2002, Neuron)` | Wang, X.-J. (2002). Probabilistic decision making by slow reverberation in cortical circuits. | Neuron 36(5):955–968 | [DOI](https://doi.org/10.1016/S0896-6273%2802%2901092-9) | Theory / neural decision circuit | Proposes slow NMDA recurrent reverberation implementing evidence accumulation and choice; depends on network and task assumptions. |
| `(Wills et al., 2005, Science)` | Wills, T. J., Lever, C., Cacucci, F., Burgess, N. & O’Keefe, J. (2005). Attractor dynamics in the hippocampal representation of the local environment. | Science 308(5723):873–876 | [DOI](https://doi.org/10.1126/science.1108905) | Original hippocampal environmental deformation experiment | Under the conditions, transitions toward different spatial maps exist; synaptic connections were not directly identified. |
| `(Leutgeb et al., 2005, Neuron)` | Leutgeb, J. K. et al. (2005). Progressive transformation of hippocampal neuronal representations in 'morphed' environments. | Neuron 48(2):345–358 | [DOI](https://doi.org/10.1016/j.neuron.2005.09.007) | Original hippocampal environmental deformation experiment / competing evidence | Observes gradual, non-synchronous map transformations and hysteresis; does not support "all deformations must produce instantaneous discrete jumps". |
| `(Wong & Wang, 2006, J Neurosci)` | Wong, K.-F. & Wang, X.-J. (2006). A recurrent network mechanism of time integration in perceptual decisions. | J Neurosci 26(4):1314–1328 | [DOI](https://doi.org/10.1523/JNEUROSCI.3733-05.2006) | Theory / decision dynamics | Analyzes bistability, saddle points, and sensory evidence integration; distinguishes decision transients from long-lived fixed attractors. |
| `(Mongillo et al., 2008, Science)` | Mongillo, G., Barak, O. & Tsodyks, M. (2008). Synaptic theory of working memory. | Science 319(5869):1543–1546 | [DOI](https://doi.org/10.1126/science.1150769) | Alternative theory / short-term synaptic dynamics | Proposes an activity-silent synaptic memory scheme; persistent firing is not the only possible mechanism for maintaining memory. |
| `(Burak & Fiete, 2009, PLoS Comput Biol)` | Burak, Y. & Fiete, I. R. (2009). Accurate path integration in continuous attractor network models of grid cells. | PLoS Comput Biol 5(2):e1000291 | [DOI](https://doi.org/10.1371/journal.pcbi.1000291) | Theory / two-dimensional CAN simulation | Argues for path-integration accuracy under specific noise and boundary conditions; theoretical feasibility does not equal having proven the real grid circuit. |
| `(Jezek et al., 2011, Nature)` | Jezek, K., Henriksen, E. J., Treves, A., Moser, E. I. & Moser, M.-B. (2011). Theta-paced flickering between place-cell maps in the hippocampus. | Nature 478:246–249 | [DOI](https://doi.org/10.1038/nature10439) | Original hippocampal population electrophysiology | Discovers map competition and theta-timescale switching; cannot be used to invert a unique synaptic weight matrix. |
| `(Sussillo & Barak, 2013, Neural Comput)` | Sussillo, D. & Barak, O. (2013). Opening the black box: low-dimensional dynamics in high-dimensional recurrent neural networks. | Neural Comput 25(3):626–649 | [DOI](https://doi.org/10.1162/NECO_a_00409) | Model analysis method | Proposes searching RNN fixed points, slow points, and local linearization; the low-dimensionality of trained networks cannot automatically explain biological mechanisms. |
| `(Mante et al., 2013, Nature)` | Mante, V., Sussillo, D., Shenoy, K. V. & Newsome, W. T. (2013). Context-dependent computation by recurrent dynamics in prefrontal cortex. | Nature 503:78–84 | [DOI](https://doi.org/10.1038/nature12742) | Original primate recording + computational model | Complex task population trajectories can be explained by RNN dynamics; does not prove that the main computation is a discrete fixed-point attractor. |
| `(Yoon et al., 2013, Nat Neurosci)` | Yoon, K. et al. (2013). Specific evidence of low-dimensional continuous attractor dynamics in grid cells. | Nat Neurosci 16:1077–1084 | [DOI](https://doi.org/10.1038/nn.3450) | Original / secondary population recording analysis | Phase relationships within the same module support a low-dimensional continuous model; partly uses public data, and synaptic mechanisms were not directly measured. |
| `(Wimmer et al., 2014, Nat Neurosci)` | Wimmer, K., Nykamp, D. Q., Constantinidis, C. & Compte, A. (2014). Bump attractor dynamics in prefrontal cortex explains behavioral precision in spatial working memory. | Nat Neurosci 17:431–439 | [DOI](https://doi.org/10.1038/nn.3645) | Primate population data / model prediction | Tests the single-trial relationship between activity-peak drift and working-memory precision; still model support rather than synaptic causal proof. |
| `(Mazzucato et al., 2015, J Neurosci)` | Mazzucato, L., Fontanini, A. & La Camera, G. (2015). Dynamics of multistable states during ongoing and evoked cortical activity. | J Neurosci 35(21):8214–8231 | [DOI](https://doi.org/10.1523/JNEUROSCI.4819-14.2015) | Population recording + model / hidden-state analysis | Cortical spontaneous and stimulus activity can show multistate metastability; hidden states need not be strictly infinite-lifetime fixed points. |
| `(Seelig & Jayaraman, 2015, Nature)` | Seelig, J. D. & Jayaraman, V. (2015). Neural dynamics for landmark orientation and angular path integration. | Nature 521:186–191 | [DOI](https://doi.org/10.1038/nature14446) | Drosophila two-photon imaging | Observes neural direction activity peaks and landmark calibration/self-motion updating; an evidence layer independent of optogenetic rewriting. |
| `(Stokes, 2015, Trends Cogn Sci)` | Stokes, M. G. (2015). 'Activity-silent' working memory in prefrontal cortex: a dynamic coding framework. | Trends Cogn Sci 19(7):394–405 | [DOI](https://doi.org/10.1016/j.tics.2015.05.004) | Competing theoretical review | Reviews dynamic coding and activity-silent working memory; argues against equating all memory maintenance with persistent steady-state firing. |
| `(Li et al., 2016, Nature)` | Li, N., Daie, K., Svoboda, K. & Druckmann, S. (2016). Robust neuronal dynamics in premotor cortex during motor planning. | Nature 532:459–464 (with 2016 correction) | [DOI](https://doi.org/10.1038/nature17643) | Mouse electrophysiology / optogenetic perturbation + model | Demonstrates recovery after perturbation of motor-preparation activity and cross-hemisphere dependence; does not guarantee that every state corresponds to a strict point attractor. |
| `(Krotov & Hopfield, 2016, NeurIPS)` | Krotov, D. & Hopfield, J. J. (2016). Dense Associative Memory for Pattern Recognition. | Adv Neural Inf Process Syst 29, conference paper | [Permanent paper entry](https://papers.neurips.cc/paper_files/paper/2016/hash/eaae339c4d89fc102edd9dbdb6a28915-Abstract.html) | Machine-learning theory / original conference paper | Extends higher-order associative memory and pattern recognition; does not equal discovering that real neural networks possess these higher-order weights. |
| `(Kim et al., 2017, Science)` | Kim, S. S., Rouault, H., Druckmann, S. & Jayaraman, V. (2017). Ring attractor dynamics in the Drosophila central brain. | Science 356(6340):849–853 | [DOI](https://doi.org/10.1126/science.aal4835) | Two-photon imaging / optogenetic causal intervention | Rewrites the Drosophila heading activity peak and detects persistence and updating; cannot be automatically extrapolated to all mammalian circuits. |
| `(Inagaki et al., 2019, Nature)` | Inagaki, H. K., Fontolan, L., Romani, S. & Svoboda, K. (2019). Discrete attractor dynamics underlies persistent activity in the frontal cortex. | Nature 566:212–217 | [DOI](https://doi.org/10.1038/s41586-019-0919-7) | Mouse frontal recording / optogenetics / model | Delay-period populations tend toward action-related discrete endpoints, supporting bistable dynamics; limited to this task and circuit. |
| `(Chaudhuri et al., 2019, Nat Neurosci)` | Chaudhuri, R. et al. (2019). The intrinsic attractor manifold and population dynamics of a canonical cognitive circuit across waking and sleep. | Nat Neurosci 22:1512–1520 | [DOI](https://doi.org/10.1038/s41593-019-0460-x) | Rodent population recording / geometric model | The head-direction population ring manifold is preserved across states; circuit-level intervention is still needed to identify connections. |
| `(Turner-Evans et al., 2020, Neuron)` | Turner-Evans, D. B. et al. (2020). The neuroanatomical ultrastructure and function of a biological ring attractor. | Neuron 108(1):145–163.e10 (with subsequent erratum) | [DOI](https://doi.org/10.1016/j.neuron.2020.08.006) | Drosophila electron-microscopy connectome + functional experiments | Links structure–function evidence for direction coding; the precise microcircuit cannot be directly transplanted to other species. |
| `(Ramsauer et al., 2021, ICLR)` | Ramsauer, H. et al. (2021). Hopfield Networks Is All You Need. | International Conference on Learning Representations (ICLR 2021) | [Permanent paper entry](https://mlanthology.org/iclr/2021/ramsauer2021iclr-hopfield/) | Machine-learning theory / conference paper | Mathematical connection between modern Hopfield updates and attention; machine-learning-level results do not constitute neurobiological evidence; this entry has no verified DOI. |
| `(Gardner et al., 2022, Nature)` | Gardner, R. J. et al. (2022). Toroidal topology of population activity in grid cells. | Nature 602:123–128 | [DOI](https://doi.org/10.1038/s41586-021-04268-7) | Original population recording / topological analysis | The same grid module shows a torus neural-state structure; topology alone cannot be inverted into actual synaptic weights. |
| `(Khona & Fiete, 2022, Nat Rev Neurosci)` | Khona, M. & Fiete, I. R. (2022). Attractor and integrator networks in the brain. | Nat Rev Neurosci 23:744–766 | [DOI](https://doi.org/10.1038/s41583-022-00642-0) | Systematic field review / critical integration | Summarizes point and continuous attractors and their levels of evidence; not independent original replication or quantitative meta-analysis. |
| `(Hermansen et al., 2024, Nat Commun)` | Hermansen, E., Klindt, D. A. & Dunn, B. A. (2024). Uncovering 2-D toroidal representations in grid cell ensemble activity during 1-D behavior. | Nat Commun 15:5429 | [DOI](https://doi.org/10.1038/s41467-024-49703-1) | Topological data analysis / partial reanalysis of old data | Recovers a two-dimensional torus under restricted behavioral conditions; not all newly collected independent replication. |
| `(Noorman et al., 2024, Nat Neurosci)` | Noorman, M., Hulse, B. K., Jayaraman, V., Romani, S. & Hermundstad, A. M. (2024). Maintaining and updating accurate internal representations of continuous variables with a handful of neurons. | Nat Neurosci 27:2207–2217 | [DOI](https://doi.org/10.1038/s41593-024-01766-5) | Computational theory / population data analysis | Small networks can approximate continuous computation under specific conditions; fine-tuning and noise sensitivity cannot be ignored. |
| `(Vinograd et al., 2024, Nature)` | Vinograd, A., Nair, A., Kim, J. H., Linderman, S. W. & Anderson, D. J. (2024). Causal evidence of a line attractor encoding an affective state. | Nature 634:910–918 | [DOI](https://doi.org/10.1038/s41586-024-07915-x) | Mouse holographic optogenetics / calcium imaging causal intervention | Provides causal support for line-attractor states and perturbation recovery in a specific hypothalamic population; cannot be generalized into a mechanism for all emotional variables. |
| `(Clark et al., 2026, Nat Neurosci)` | Clark, D. G., Abbott, L. F. & Sompolinsky, H. (2026). Symmetries and continuous attractors in disordered neural circuits. | Nat Neurosci, published online 14 October 2026 | [DOI](https://doi.org/10.1038/s41593-026-02452-4) | Recent theory / data-constrained network modeling | Shows that apparent connectivity disorder can coexist with latent continuous attractor symmetry; theoretical feasibility, not a new causal measurement of brain synapses. |

- **Relatively stable mathematical conclusions:** the classical Hopfield network with symmetric weights and no self-connections has a provable energy decrease under specific asynchronous update rules; other attractor networks require independent establishment of stability and convergence arguments. (Hopfield, 1982, PNAS; Hopfield, 1984, PNAS; Sussillo & Barak, 2013, Neural Comput)
- **Stronger physiological evidence:** specific hippocampal map transitions, causal rewriting of the Drosophila ring circuit, discrete endpoints in mouse frontal cortex, and targeted perturbation of the hypothalamic line attractor provide different strengths of support for different forms of attractor dynamics. (Wills et al., 2005, Science; Kim et al., 2017, Science; Inagaki et al., 2019, Nature; Vinograd et al., 2024, Nature)
- **Counterexamples or important competing mechanisms:** gradual non-synchronous map deformation, activity-silent short-term memory, and non-fixed-point neural population trajectories all do not support unifying all neural computation into a single steady-state attractor model. (Leutgeb et al., 2005, Neuron; Mongillo et al., 2008, Science; Mante et al., 2013, Nature; Stokes, 2015, Trends Cogn Sci)
- **Still requiring independent verification:** whether general brain circuits have a global energy function, specific cell and synaptic matrices, cross-species generality, the necessity for specific memory behaviors, and the correspondence between modern Hopfield mathematical structures and biological synapses. (Turner-Evans et al., 2020, Neuron; Ramsauer et al., 2021, ICLR; Clark et al., 2026, Nat Rev Neurosci)
