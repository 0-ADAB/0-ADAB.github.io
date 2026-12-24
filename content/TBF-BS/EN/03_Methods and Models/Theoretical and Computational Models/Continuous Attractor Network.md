---
publish: true
type: method
title: "Continuous Attractor Network"
axis: Methods and Models
category: "Theoretical and Computational Models"
core: false
description: "Explaining the persistent representation and smooth updating of variables through low-dimensional continuous steady-state manifolds formed by recurrent neural populations, and testing the conditions of applicability via population geometry, perturbation responses, and circuit evidence."
aliases:
  - Continuous attractor neural network
  - Continuous attractor network model
  - continuous attractor network
  - continuous attractor neural network
  - CAN
  - CANN
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Continuous Attractor Network

> **One-sentence introduction:** A continuous attractor network (continuous attractor network, CAN/CANN) is a class of dynamical models that uses recurrent interactions among neurons to maintain and smoothly update quantities such as direction, position, eye position, or internal state on a **low-dimensional, continuous attractor manifold**; it makes testable predictions about neural circuits, but a mathematical attractor, an observed low-dimensional manifold, and a verified synaptic mechanism cannot be directly equated. (Amari, 1977, Biol Cybern; Zhang, 1996, J Neurosci; Khona & Fiete, 2022, Nat Rev Neurosci)

## Quick Understanding

Imagine a "hill" that can move along a circular track: the hill is not a real object in the brain, but **a peak of activity rates in a group of neurons** (activity bump). Each neuron has a preferred direction; when the animal faces a certain direction, neurons with similar preferences are more active. Recurrent interactions allow the bump to persist after external cues temporarily disappear; when rotation of the body to the left or right generates an angular-velocity input, the bump shifts along the coordinate representing direction. This is the typical intuitive picture of a head-direction ring attractor. (Zhang, 1996, J Neurosci; Seelig & Jayaraman, 2015, Nature; Kim et al., 2017, Science)

**"Attraction" and "continuity" describe different properties:**

- **Near-neutral (marginal) along the manifold:** the activity peak representing angle or position can move smoothly; without motion or calibration input, the ideal model can rest at different positions.
- **Transverse stability:** after a small perturbation of the activity shape, population dynamics tend to return to the peak shape or to the set of low-dimensional states.
- **Real networks are not necessarily ideally neutral:** finite neuron numbers, heterogeneous connectivity, noise, and external inputs cause bump drift, pinning, finite precision, and bias. Continuous attractors are therefore often **approximate dynamical hypotheses**, not claims that the brain has infinitely many absolutely stable points. (Seung, 1998, Neural Netw; Kilpatrick & Ermentrout, 2013, SIAM J Appl Dyn Syst; Noorman et al., 2024, Nat Neurosci; Clark et al., 2026, Nat Neurosci)

| Model geometry | Example of encoded quantity | Typical dynamics | What cannot be inferred from this |
| --- | --- | --- | --- |
| **Line attractor** | Horizontal eye position, some continuously variable internal states | Integration and maintenance along a one-dimensional state variable | A low-dimensional trajectory guarantees a continuous stable equilibrium |
| **Ring attractor (ring / S¹)** | Head direction, periodic angles | Activity bump shifts in a phase space joined head-to-tail | Neurons must be anatomically arranged in a ring |
| **Two-dimensional toroidal attractor (torus / T²)** | Two-dimensional periodic phases of grid cells in the same module | Continuous updating of population phase along two independent periodic directions | The torus means the animal's living environment is really a "donut" |
| **Multistable point attractors** | Discrete memories or categories | State falls into a finite number of stable basins | Same concept as a continuous attractor |

Line/ring/torus refer primarily to the **state-space topology of neural population activity**, not to the locations of neuronal somata or the shape of physical space. Point attractors and general low-dimensional manifolds also cannot automatically be classified as continuous attractors. (Seung, 1996, PNAS; Samsonovich & McNaughton, 1997, J Neurosci; Gardner et al., 2022, Nature; Khona & Fiete, 2022, Nat Rev Neurosci)

**Why is it worth studying?** CAN puts seemingly contradictory functions into the same mathematical language: maintaining a memory without immediate decay, responding to small continuous shifts, automatically correcting perturbations in non-target directions, and using landmarks to reduce integration drift. These properties have been verified to differing degrees in eye-movement control, spatial working memory, head direction, and grid cell studies. (Seung, 1996, PNAS; Compte et al., 2000, Cereb Cortex; Hardcastle et al., 2015, Neuron; Khona & Fiete, 2022, Nat Rev Neurosci)

## Principles and Operational Procedures

### 1. From Population Dynamics to Continuous Attractors

The object of modeling is the activity vector of the entire neural population, not merely a single cell's tuning curve. A common **discrete, rate-based schematic model** is:

$$
\tau_i\frac{dr_i(t)}{dt}
=-r_i(t)+\phi_i\!\left(\sum_j W_{ij}r_j(t)+I_i(t)+b_i\right)
+\eta_i(t).
$$

where $r_i$ is the activity variable of the $i$-th unit in the population, $\tau_i$ is the time constant, $W_{ij}$ denotes the effective recurrent connection, $\phi_i$ is the nonlinear input–output relation, $I_i$ is sensory/self-motion input, $b_i$ is bias, and $\eta_i$ is noise. The equation above is an example from a model family, not a unified equation used by all CAN papers; a $W$ fitted from population firing cannot be directly taken as the actual synaptic matrix measured under a microscope. (Wilson & Cowan, 1972, Biophys J; Amari, 1977, Biol Cybern; Wu et al., 2016, F1000Res)

Let $\mathbf r^*(s)$ denote the stable activity pattern corresponding to a continuous variable $s$. An ideal autonomous model satisfies:

$$
\mathbf F\bigl(\mathbf r^*(s)\bigr)=0,\qquad
\mathcal M=\{\mathbf r^*(s):s\in S\}.
$$

If $J(s)=D_{\mathbf r}\mathbf F|_{\mathbf r^*(s)}$ is the Jacobian matrix, then perturbations tangent to the manifold approximately satisfy $J(s)\,\partial_s\mathbf r^*(s)=\mathbf0$, while **the real parts of the eigenvalues relevant to transverse perturbations should be negative**. This yields a more constraining dynamical diagnostic than "population activity looks circular": one must test both tangential updatability and transverse recovery. Real finite networks allow small but nonzero tangential drift, multiple slow modes, and approximate attractors that are not in equilibrium. (Amari, 1977, Biol Cybern; Laing & Chow, 2001, Neural Comput; Khona & Fiete, 2022, Nat Rev Neurosci; Noorman et al., 2024, Nat Neurosci)

**Cautious wording:** "there exists a ring-shaped state space," "there exists a stable activity bump," "the circuit has been proven to have continuous attractor dynamics," and "a particular class of recurrent synapses has been proven to implement it" are progressively stronger conclusions that cannot substitute for one another. (Rybakken et al., 2019, Neural Comput; Chaudhuri et al., 2019, Nat Neurosci; Turner-Evans et al., 2020, Neuron)

### 2. One-Dimensional Ring CAN: Angle, Velocity Updates, and Sensory Calibration

Let $\theta\in[0,2\pi)$ denote a unit's preferred angle and $u(\theta,t)$ the population activity field. The idealized continuum limit can be written as:

$$
\tau \,\partial_tu(\theta,t)=
-u(\theta,t)+
\int_{0}^{2\pi}
w(\theta-\theta')\,\phi[u(\theta',t)]
\,\frac{d\theta'}{2\pi}
+I(\theta,t)+\eta(\theta,t).
$$

A common, **non-unique** example of a rotationally symmetric connectivity kernel is:

$$
w(\theta-\theta')=J_0+J_1\cos(\theta-\theta').
$$

With suitable gain, nonlinearity, and inhibitory background, recurrent interactions can maintain a local bump $u^*(\theta-\psi)$ whose center $\psi$ is the direction internally represented by the model. **One cannot infer from the cosine kernel above, or from a diagram of "near-neighbor excitation, long-range inhibition," that a given species' real connectivity has exactly this form**; biological circuits may use interneurons, disinhibition, or other implementations. (Ben-Yishai et al., 1995, PNAS; Zhang, 1996, J Neurosci; Green et al., 2017, Nature; Turner-Evans et al., 2020, Neuron; Clark et al., 2026, Nat Neurosci)

For motion input, a class of models can add an **asymmetric connection/displacement drive** proportional to angular velocity $\omega(t)$, so that:

$$
\frac{d\psi}{dt}\approx g_{\mathrm{eff}}\,\omega(t)+
\text{sensory calibration term}+\text{noise term}.
$$

This is an effective low-dimensional formulation, where $g_{\mathrm{eff}}$ is a gain estimated according to the model and task protocol; the sign depends on the coordinate convention. Without visual landmarks, integration accumulates error; when landmarks are restored, the internal direction estimate may be recalibrated. Drosophila imaging, cell-specific interventions, and connectomic evidence provide constraints from such functions to specific circuits, but do not prove that updating gains and microcircuits are the same in all species. (Seelig & Jayaraman, 2015, Nature; Turner-Evans et al., 2017, eLife; Green et al., 2017, Nature; Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron)

### 3. Two-Dimensional CAN: Position Phase, Grid Cells, and the Torus

For a periodic two-dimensional population representation, let $s=(s_1,s_2)$ denote two independent **population phase coordinates**, with $s\in\mathbb R^2/\Lambda$ under periodic boundaries, whose topology is a two-dimensional torus $T^2$. The joint state of activity across different grid cells can move along the two phase dimensions; when mapped onto real space, this produces repeated spatial firing fields. Here "torus" refers to the closedness of the **intrinsic phase space**; two different locations in the same open environment may map to nearly the same phase in the periodic representation. (Samsonovich & McNaughton, 1997, J Neurosci; Fuhs & Touretzky, 2006, J Neurosci; Burak & Fiete, 2009, PLoS Comput Biol; Gardner et al., 2022, Nature)

A two-dimensional CAN can update the internal phase using a velocity vector $\mathbf v(t)$:

$$
\dot{\mathbf s}\approx G\,\mathbf v(t)+
\mathbf c_{\rm landmark}(t)+
\boldsymbol\xi(t)
\pmod{\Lambda}.
$$

$G$ describes the conversion from velocity to phase coordinates, $\mathbf c_{\rm landmark}$ represents landmark/boundary error correction, and $\boldsymbol\xi$ is the model residual or noise. **The equation above is not a claim that the grid system always maintains a single global coordinate frame**: grid scales are differentiated by modules, environmental geometry can distort firing fields, and task cues can also prompt local re-anchoring of reference frames. (Stensola et al., 2012, Nature; Krupic et al., 2015, Nature; Hardcastle et al., 2015, Neuron; Campbell et al., 2018, Nat Neurosci; Peng et al., 2025, Nat Neurosci)

### 4. Connectivity Structure: Common Sufficient Schemes ≠ Biologically Unique Necessary Scheme

- **Symmetric or approximately continuous translation-invariant recurrent connectivity** can support a family of translation-related activity bumps; additional asymmetric coupling, velocity-sensitive input, or hierarchical loops can make them move. (Amari, 1977, Biol Cybern; Zhang, 1996, J Neurosci; Burak & Fiete, 2009, PLoS Comput Biol)
- **Excitation–inhibition cooperation** can stabilize bumps of finite width, but effective "local excitation / broad inhibition" need not correspond to monosynaptic excitation and inhibition among cells in a single layer. Studies of inhibitory circuits in entorhinal cortex provide another implementation route. (Couey et al., 2013, Nat Neurosci; Turner-Evans et al., 2020, Neuron)
- **Finite neuron numbers and heterogeneity** break ideal symmetry, producing discrete preferred bump locations, drift, and pinning; mathematical work also shows that small circuits with special fine-tuning can achieve near-continuous behavior, possibly at the cost of sensitivity to noise and weight changes. (Kilpatrick & Ermentrout, 2013, SIAM J Appl Dyn Syst; Noorman et al., 2024, Nat Neurosci)
- **Heterogeneity in real tuning curves need not rule out CAN.** A 2026 modeling study constrained recurrent networks with rodent directional-cell data and showed that apparent disorder and latent symmetric structure can be compatible; this remains a feasibility result constrained by theory and data, not a newly measured rodent synaptic connectivity map. (Clark et al., 2026, Nat Neurosci)

### 5. Recommended Workflow for Using CAN in Neuroscience Research

1. **First specify the continuous variable to be explained and the competing hypotheses:** e.g., head direction, spatial position, eye position, or a continuous internal state. Clarify whether a "continuous stable manifold" is really needed, or whether point attractors, sensory feedforward, or an ordinary state-space model suffices. (Seung, 1996, PNAS; Burgess et al., 2007, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]]; Khona & Fiete, 2022, Nat Rev Neurosci)
2. **Define observables:** multi-unit firing, fluorescence signals, behavioral angle/position, angular velocity, landmarks, and stimulus timing. Population state is an inferred latent variable, whereas brain activity and behavioral measurements are data from different sources; report the temporal resolution of neural signals and the neuron-selection criteria. (Seelig & Jayaraman, 2015, Nature; Yoon et al., 2013, Nat Neurosci; Rybakken et al., 2019, Neural Comput)
3. **Choose the network level:** neural field, finite-neuron rate model, spiking neural network, or hierarchical biophysical model. Be clear about which parameters are fixed assumptions and which are fitted to measured data, and avoid showing "it matches the real brain" through hand-tuning alone. (Laing & Chow, 2001, Neural Comput; Compte et al., 2000, Cereb Cortex; Couey et al., 2013, Nat Neurosci)
4. **Identify the intrinsic manifold:** with training and validation data strictly separated, analyze low-dimensional embeddings, phase relationships, population vectors, or persistent homology; for rings and tori test closedness, alignment across time periods, and sensitivity of metrics to hyperparameters. (Yoon et al., 2013, Nat Neurosci; Chaudhuri et al., 2019, Nat Neurosci; Rybakken et al., 2019, Neural Comput; Gardner et al., 2022, Nature)
5. **Establish dynamics, not merely static tests:** measure stability without motion input, smooth updating with velocity input, diffusion under noise, and recovery after leaving the manifold; simulations and experimental data should use comparable sampling and filtering. (Kilpatrick & Ermentrout, 2013, SIAM J Appl Dyn Syst; Kim et al., 2017, Science; Noorman et al., 2024, Nat Neurosci)
6. **Check environmental calibration and reference-frame switching:** test darkness, landmark rotation, changes in environmental scale, and velocity–visual gain conflicts; distinguish maintenance of intrinsic phase from anchoring of phase in real space. (Taube et al., 1990b, J Neurosci; Krupic et al., 2015, Nature; Campbell et al., 2018, Nat Neurosci; Peng et al., 2025, Nat Neurosci)
7. **Design causal perturbations:** ideally distinguish perturbations along the manifold (changing the encoded state) from transverse perturbations (temporary deviation followed by recovery), and include controls with cell populations not directly participating in the attractor or with ineffective stimuli. (Kim et al., 2017, Science; Vinograd et al., 2024, Nature)
8. **Hold out model comparisons and replication tests:** validate stratified by animal/recording day, test multiple initial values, noise levels, network sizes, alternative feedforward and oscillatory-interference models; a model generating the target phenomenon does not mean it has an exclusive causal explanation in the brain. (Burgess et al., 2007, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]]; Banino et al., 2018, Nature; Khona & Fiete, 2022, Nat Rev Neurosci)

### 6. Minimal Mathematical/Numerical Unit Tests (Research Implementation Advice)

| Property to test | Ideal or expected result | First things to check when it fails |
| --- | --- | --- |
| **Maintenance with zero input** | Activity bumps at different initial phases persist over a reasonable time; quantify drift over time | Dynamical regime of the parameters, numerical discretization, boundary conditions |
| **Angular periodicity** | $\psi$ and $\psi+2\pi$ have equivalent representations | Circular distance, modulo operations, cross-boundary errors from linear averaging |
| **Tangential/normal decomposition** | Tangential near-neutral, normal recovery toward the manifold | Jacobian stability, local embedding curvature, decoder error |
| **Velocity response** | Changing the sign of angular velocity shifts the bump smoothly in the conventionally expected direction | Input sign, gain, velocity delay, asymmetric connectivity |
| **Noise sensitivity** | Report random seeds and drift distributions; increased noise generally increases uncertainty | Uncontrolled random initialization, pinning caused by heterogeneity |
| **Finite size** | Compare different network sizes; do not assume small networks must be discrete or large networks perfect | Inappropriate weight normalization and parameter retuning |
| **Sensory re-anchoring** | Deviation and recovery after landmark changes are determined jointly by experiment and model | Anchoring term too strong, conflation of intrinsic phase with physical coordinates |

Listed here is **the testing logic that should be checked**, not empirical verification that this node has completed each item for every biological model. When simulation code needs to be released, include the full parameters, solver, time step, random seeds, and environment versions. (Kilpatrick & Ermentrout, 2013, SIAM J Appl Dyn Syst; Noorman et al., 2024, Nat Neurosci; Khona & Fiete, 2022, Nat Rev Neurosci)

## What It Can and Cannot Answer

| Question | What CAN can provide | Evidence boundaries that cannot be crossed |
| --- | --- | --- |
| How can continuous memory be maintained after transient input disappears? | Recurrent feedback and a low-dimensional steady-state family provide mechanistic models and predict the direction of recovery after perturbation. (Seung, 1996, PNAS; Compte et al., 2000, Cereb Cortex) | Persistent activity can also arise from other circuits or cellular mechanisms; a successful fit does not guarantee mechanistic uniqueness. |
| How is angular or movement velocity integrated into a direction/position estimate? | Project velocity input onto state transitions along the manifold and evaluate integration error and drift. (Zhang, 1996, J Neurosci; Burak & Fiete, 2009, PLoS Comput Biol) | Model predictions with motion input alone are not a direct measurement of integration weights in the brain. |
| Why might different grid cells maintain stable relative phases? | CAN makes explicit predictions about low-dimensional population constraints and cross-environment covariation. (Yoon et al., 2013, Nat Neurosci; Gardner et al., 2022, Nature) | Phase coordination, low dimensionality, or toroidal shape alone still cannot uniquely determine synaptic structure. |
| How can circles/tori be identified from population data? | Use population decoding, manifold learning, cyclic coordinates, and persistent-homology tests. (Rybakken et al., 2019, Neural Comput; Hermansen et al., 2024, Nat Commun) | A topology recovered by a method does not automatically prove stable attractor dynamics or causal implementation. |
| Can attractors be tested directly with optogenetic perturbation? | Manipulations along/off the manifold and the responses can significantly strengthen causal evidence. (Kim et al., 2017, Science; Vinograd et al., 2024, Nature) | The cells intervened upon, the coverage of the manipulation, and effects outside the network must be verified; cannot be generalized directly across species. |
| Can an exact excitatory/inhibitory connectivity map be inferred from similar firing patterns? | Candidate topologies and functional-connectivity constraints can be proposed. (Couey et al., 2013, Nat Neurosci; Turner-Evans et al., 2020, Neuron) | A unique synaptic matrix or neurotransmitter identity cannot be reverse-engineered from tuning patterns alone. |
| Does a torus mean all grid cells form one unified two-dimensional network? | Applies to analyzing the phase structure of the **same module**. (Stensola et al., 2012, Nature; Gardner et al., 2022, Nature) | Modules of different scales cannot be mixed without verification; relationships between modules need separate analysis. |
| Does grid-like firing during navigation prove CAN is the only mechanism? | Can test whether CAN predicts dynamics and perturbations better than competing models. (Burgess et al., 2007, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]; Banino et al., 2018, Nature) | Similar representations can be formed by non-CAN mechanisms; there is no logic of "similar pattern implies mechanism holds." |
| Does CAN directly predict abstract cognition, consciousness, or disease? | Can serve as a tool for proposing testable low-dimensional state hypotheses. (Khona & Fiete, 2022, Nat Rev Neurosci; Chen et al., 2026, Front Neurosci) | Without measuring the target variable, task validation, or causal evidence, one cannot extrapolate to high-level psychological claims. |

**Relatively stable findings:** Continuous attractors are a class of computable dynamical structures, and neural-population evidence for ring and two-dimensional toroidal coding has accumulated across systems; Drosophila ring systems and some mammalian continuous-state circuits have manipulation evidence beyond static correlation. **Still to be discussed separately:** the precise synaptic implementation in particular species and brain regions, and whether it is the unique necessary mechanism for the target behavior. (Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron; Gardner et al., 2022, Nature; Vinograd et al., 2024, Nature; Khona & Fiete, 2022, Nat Rev Neurosci)

## Spatial and Temporal Scales and Applicable Objects

| Dimension | Range and examples | Limitations and preconditions |
| --- | --- | --- |
| **Mathematical dimension** | A line is a one-dimensional interval or approximately continuous axis; a ring is a one-dimensional periodic variable; the torus of grid modules is a two-dimensional periodic manifold. (Zhang, 1996, J Neurosci; Gardner et al., 2022, Nature) | State-space dimension is not the number of neurons, the anatomical dimension, or the dimension of space an animal can move in. |
| **Neuron count** | Can range from a few model units to large-scale recurrent networks; even small Drosophila systems can approximately implement continuous angle tracking. (Kim et al., 2017, Science; Noorman et al., 2024, Nat Neurosci) | Precision depends on noise and fine-tuning; "continuous" does not mean a single discrete neuron has infinitely many states. |
| **Physiological time** | Unit firing/synaptic activity can change on fast timescales; internal angle, eye position, and memory are maintained or updated over behaviorally relevant windows. (Seung, 1996, PNAS; Seelig & Jayaraman, 2015, Nature) | Time constants must be tested against the specific brain region, recording method, and task duration; no single universal value can be applied. |
| **Spatial representation** | Angle, eye position, two-dimensional grid phase; the network form can also be used for continuous internal states. (Vinograd et al., 2024, Nature; Khona & Fiete, 2022, Nat Rev Neurosci) | Does not mean the whole brain shares one network; grid modules and head-direction systems cannot be merged into a single manifold. |
| **Species** | Classic theory concerns mammalian head-direction and grid systems and the Drosophila central complex; 2024 also brought perturbation validation of internal states in mice. (Peyrache et al., 2015, Nat Neurosci; Turner-Evans et al., 2020, Neuron; Vinograd et al., 2024, Nature) | The same dynamical function may be implemented by different anatomical connectivity; one cannot infer the human brain directly from Drosophila microcircuits. |
| **External input** | Can self-sustain in darkness and without landmarks, and can be calibrated by vision, landmarks, boundaries, and behavioral goals. (Seelig & Jayaraman, 2015, Nature; Hardcastle et al., 2015, Neuron; Peng et al., 2025, Nat Neurosci) | A purely autonomous model cannot fully explain context switching, environmental distortion, and reference-frame re-anchoring. |

"Continuous attractor" can be either a **mechanistic recurrent neural network model** or an **approximate low-dimensional attractor dynamics** inferred from data. The two are not at the same level; when modeling, specify whether the discussion concerns model construction, population-state geometry, or biological circuit implementation. (Khona & Fiete, 2022, Nat Rev Neurosci; Clark et al., 2026, Nat Neurosci)

## Quality Control and Typical Artifacts

### A. Data Acquisition, Decoding, and Topology Inference

| Risk/artifact | Possible misjudgment | Verification method |
| --- | --- | --- |
| **Angle wrapping and linear-averaging errors** | Two directions near $0$ and $2\pi$ are misjudged as far apart, producing spurious drift | Use circular distance/circular mean; check phase unwrapping and re-wrapping. |
| **Uneven behavioral sampling** | The animal visits only limited angles/positions, creating artificial gaps or false topology in embeddings | Match occupancy, speed, and sample duration; repeat embeddings under controlled sampling. |
| **Cell selection and module mixing** | Mixing grid cells of different proportions or scales hides or fabricates two-dimensional structure | Analyze by module, define selection criteria in advance, and perform sensitivity analyses. (Stensola et al., 2012, Nature; Gardner et al., 2022, Nature) |
| **Too few neurons, drift, or mis-sorting** | Artificially reduce dimensionality, create false phase coordination, or make trajectories appear stable | Analyze neuron count, recording days, spike sorting, and cross-day identity consistency; report uncertainty. |
| **Delayed optical signals** | Calcium fluorescence is not perfectly synchronized with real firing, distorting angular-velocity gain and fast perturbation recovery | Estimate indicator dynamics separately and cross-validate against electrophysiology or deconvolution results. (Seelig & Jayaraman, 2015, Nature; Turner-Evans et al., 2017, eLife) |
| **Dimensionality/topology-method hyperparameter dependence** | UMAP or another embedding "draws a circle" without proving real topology | Use multiple embeddings and persistent-homology pipelines, null models, subsample replication, and cross-validation. (Rybakken et al., 2019, Neural Comput; Gardner et al., 2022, Nature; Hermansen et al., 2024, Nat Commun) |
| **Using the same data to validate cross-environment alignment** | Overfitting the alignment, so "conserved phase relationships" are overestimated | Fit and test on independent time periods; keep alignment operations separate from evaluation metrics. (Yoon et al., 2013, Nat Neurosci; Gardner et al., 2022, Nature) |
| **Repeated analyses recorded as independent replications** | Inflating the amount of evidence from different animals or new measurements | Hermansen et al. (2024) rely partly on existing public recordings; distinguish **new acquisition, new analysis, and truly independent replication**. (Hermansen et al., 2024, Nat Commun) |

In particular, distinguish **topological significance** from **dynamical causality**. Even if statistical methods support a ring or toroidal latent space, additional information—perturbations, local recovery speed, input–state transitions, and connectivity mechanisms—is needed to test an "attractor" rather than merely a "manifold." (Chaudhuri et al., 2019, Nat Neurosci; Rybakken et al., 2019, Neural Comput; Vinograd et al., 2024, Nature)

### B. Model and Numerical Implementation Level

1. **Symmetry implicitly built in:** If perfect circular-symmetric weights are set, an output circular bump cannot by itself count as an experimental finding. Test with heterogeneous connectivity, unseen movement trajectories, and different seeds to see whether the target dynamics still appear. (Zhang, 1996, J Neurosci; Noorman et al., 2024, Nat Neurosci; Clark et al., 2026, Nat Neurosci)
2. **Pinning caused by finite size:** Some networks allow only a finite set of preferred bump locations; other small networks can recover near-neutral continuous behavior through fine-tuning. Report the stable parameter region, noise sensitivity, and performance across repeats. (Kilpatrick & Ermentrout, 2013, SIAM J Appl Dyn Syst; Noorman et al., 2024, Nat Neurosci)
3. **Noise-induced bump diffusion:** Do not display only one seemingly stable trajectory; report drift distributions, diffusion, and error depending on observation-window length, rather than counting all offsets as "behavioral errors." (Burak & Fiete, 2009, PLoS Comput Biol; Kilpatrick & Ermentrout, 2013, SIAM J Appl Dyn Syst)
4. **Numerical artifacts:** Overly large time steps, incorrect discrete angle indexing, wrongly written periodic-convolution boundaries, and improper connectivity normalization can all produce unrealistic bursts or freezing. At minimum, perform step-size refinement, diverse initial values, and angular-shift symmetry checks.
5. **Insufficient Jacobian diagnosis:** Computing one zero eigenvalue at a single example state is insufficient to prove a full continuous manifold; examine multiple states and their tangential and transverse perturbations and finite-amplitude responses. (Amari, 1977, Biol Cybern; Khona & Fiete, 2022, Nat Rev Neurosci)
6. **Multiple parameter solutions:** Multiple connectivity kernels and input schemes can produce nearly identical activity bumps and tuning patterns. Make structural priors, sources of constraints, and alternative models explicit; do not write fitted weights as "discovering a certain synapse." (Couey et al., 2013, Nat Neurosci; Clark et al., 2026, Nat Neurosci)
7. **Confusing internal phase with world coordinates:** If landmarks or task goals cause re-anchoring, a change of pattern in world coordinates does not necessarily mean the internal attractor has been destroyed; evaluate internal phase topology and the mapping from phase to physical space separately. (Krupic et al., 2015, Nature; Campbell et al., 2018, Nat Neurosci; Peng et al., 2025, Nat Neurosci)

### C. Key Experimental Design and Causality Level

- **Specify perturbation type and location:** whether the intervention projects tangentially, transversely, or as a mixture onto the manifold, whether there are non-participating neuron controls, and whether only a transient global arousal/behavioral speed change was observed. Drosophila bump rewriting and mouse line-attractor perturbations can serve as design references, but the levels of the two experimental operations are not the same. (Kim et al., 2017, Science; Vinograd et al., 2024, Nature)
- **Test necessity and sufficiency separately:** Rewriting the population representation under specific conditions supports the claim that the circuit can maintain and update that representation; it does not automatically justify claiming the circuit is the only irreplaceable mechanism in all natural behavior. (Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron)
- **Combine connectomics with physiological function:** Structural synapses found by electron microscopy and optical functional connectivity are not the same quantity; a circuit diagram may confirm the functional modules of classical models or contain extra structure they did not predict. (Turner-Evans et al., 2020, Neuron)

## Representative Experiments or Applications

The following is organized by **evidence function**, rather than calling theoretical papers, behavioral recordings, population geometry, and perturbation experiments all "direct proof."

| Research stage/object | Representative sources | Actual contribution | Evidence boundary |
| --- | --- | --- | --- |
| **Formation of neural field theory** | (Wilson & Cowan, 1972, Biophys J; Amari, 1977, Biol Cybern) | Analytic local population dynamics, activity bumps, and stability | Theory, not a neural circuit measurement |
| **Directional and working-memory CAN** | (Ben-Yishai et al., 1995, PNAS; Zhang, 1996, J Neurosci; Seung, 1996, PNAS; Compte et al., 2000, Cereb Cortex) | Recurrent implementations of orientation, eye position, and prefrontal persistent activity | Mechanistic candidates with differing degrees of physiological constraint |
| **Spatial path-integration modeling** | (Samsonovich & McNaughton, 1997, J Neurosci; Fuhs & Touretzky, 2006, J Neurosci; Burak & Fiete, 2009, PLoS Comput Biol) | Linking two-dimensional activity bumps to self-motion updating | Successful simulation does not automatically mean the brain uses that architecture |
| **Phenomenological discovery of head direction** | (Taube et al., 1990a, J Neurosci; Taube et al., 1990b, J Neurosci) | Observed directional tuning and environmental-cue effects | Single-cell data are not proof of a ring attractor |
| **Grid cells and modules** | (Hafting et al., 2005, Nature; Stensola et al., 2012, Nature) | Discovery of periodic firing and modular structure | Patterns and grouping are insufficient to determine the generative mechanism |
| **Grid-cell population constraints** | (Yoon et al., 2013, Nat Neurosci; Gardner et al., 2022, Nature) | Phase coordination, low-dimensional dynamics, and within-module toroidal topology | Population correlation/topology is stronger than single-cell patterns, but still not a unique synaptic explanation |
| **Spatial cues and error** | (Krupic et al., 2015, Nature; Hardcastle et al., 2015, Neuron; Campbell et al., 2018, Nat Neurosci; Peng et al., 2025, Nat Neurosci) | Observed boundaries, visual gain, local reference frames, and drift | Against an isolated, permanently fixed global grid model |
| **Rodent head-direction endogenous dynamics** | (Peyrache et al., 2015, Nat Neurosci; Chaudhuri et al., 2019, Nat Neurosci) | Population coordination and intrinsic manifolds during wake and sleep | Mostly population dynamics rather than a complete mammalian connectivity map |
| **Drosophila ring dynamics and perturbation** | (Seelig & Jayaraman, 2015, Nature; Kim et al., 2017, Science; Green et al., 2017, Nature; Turner-Evans et al., 2017, eLife) | Head-direction bumps, velocity-displacement circuitry, and optogenetic rewriting | Directly supports the Drosophila ring network; must be revalidated across species |
| **Drosophila structure–function combination** | (Turner-Evans et al., 2020, Neuron) | EM, molecular, and functional evidence identifying the core ring-attractor structure | Circuit more complex than the minimal diagram; the original paper has a later erratum |
| **Extension of topological methods** | (Rybakken et al., 2019, Neural Comput; Hermansen et al., 2024, Nat Commun) | Recovering circle/torus latent spaces under complex or constrained behavior | Method replication is not new independent animal causal evidence |
| **Continuous precision in small circuits** | (Noorman et al., 2024, Nat Neurosci) | Mathematics and imaging reanalysis show small networks can approximate continuity | Fine-tuning sensitivity limits generalization |
| **Intervention on a mammalian line attractor** | (Vinograd et al., 2024, Nature) | Comparing tangential/off-manifold optogenetic perturbations in a specific hypothalamic circuit | Not brain-wide universal, nor a unified model of all affective behaviors |
| **2026 extension with heterogeneous connectivity** | (Clark et al., 2026, Nat Neurosci) | Data-constrained disordered networks can implement quasi-continuous attractors | A framework for theoretical feasibility and circuit inference, not new connectomic measurement |

**Representative application pathways:**

- **Neural compass:** Ring CAN links head-direction peaks, angular velocity, and visual landmarks; evidence from rodents and Drosophila can test similar computational demands, but anatomical homology cannot be inferred from functional similarity. (Zhang, 1996, J Neurosci; Seelig & Jayaraman, 2015, Nature; Chaudhuri et al., 2019, Nat Neurosci)
- **Grid/position coding:** Two-dimensional CAN provides a scheme for periodic grid phases and path integration; the 2022 toroidal-topology discovery strengthened the network-dynamics view, but the 2025 local-reference-frame switching results require models to explain re-anchoring more flexibly. (Burak & Fiete, 2009, PLoS Comput Biol; Gardner et al., 2022, Nature; Peng et al., 2025, Nat Neurosci)
- **Eye position and spatial working memory:** Line or near-continuous recurrent states can simulate eye-position maintenance and position-memory bumps, but real systems are influenced by noise, synaptic time constants, inhibitory circuits, and input control. (Seung, 1996, PNAS; Seung, 1998, Neural Netw; Compte et al., 2000, Cereb Cortex; Laing & Chow, 2001, Neural Comput)
- **Continuous internal-state coding:** Mouse hypothalamic studies provide important causal support for approximate line attractors in certain state variables; this should not be extended into a claim that any emotional, motivational, or personality dimension is a line attractor. (Vinograd et al., 2024, Nature)

## Relationship to Other Methods

| Related theory or method | Relation to CAN | How to mutually validate/distinguish them |
| --- | --- | --- |
| **Hodgkin–Huxley and other conductance models** | Can serve as the biophysical implementation of single neurons in CAN; CAN focuses on population slow variables and recurrent dynamics. | Whether HH-type units constitute a CAN depends on connectivity, drive, and transverse stability, not on whether they generate action potentials. (Laing & Chow, 2001, Neural Comput; Compte et al., 2000, Cereb Cortex) |
| **Wilson–Cowan/neural field models** | Provide a general mathematical framework for rate population dynamics, suited to continuous spatial kernels and bump analysis. | Local excitation/inhibition does not necessarily imply a continuous attractor; a continuous steady-state family must be further demonstrated. (Wilson & Cowan, 1972, Biophys J; Amari, 1977, Biol Cybern) |
| **Point attractors/Hopfield-type associative memory** | Share recurrent feedback and stable-memory principles, but point attractors encode finite discrete states. | Continuous CAN emphasizes near-neutrality along the manifold and transverse stability; cannot be judged from persistent activity alone. (Khona & Fiete, 2022, Nat Rev Neurosci) |
| **Oscillatory-interference grid models** | Can generate grid-like firing under different microscopic assumptions, an important competing explanation. | Compare population phase stability, cross-environment distortion, sleep/darkness states, and perturbation dynamics, not only single-cell grid scores. (Burgess et al., 2007, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]]; Yoon et al., 2013, Nat Neurosci; Gardner et al., 2022, Nature) |
| **Task-trained RNN/AI models** | Training objectives can induce grid-like representations without prespecifying CAN weights. | Need further analysis of whether they truly produce near-neutral attractor manifolds and what connectivity implements them; cannot reverse-infer from grid-like representations. (Banino et al., 2018, Nature) |
| **Dimensionality reduction, manifold learning, and topological data analysis** | Recovering latent circles/tori from observed data is an important tool for testing CAN predictions. | Must further test dynamical stability, velocity responses, interventions, and model comparisons; data geometry is not a causal mechanism. (Rybakken et al., 2019, Neural Comput; Chaudhuri et al., 2019, Nat Neurosci; Gardner et al., 2022, Nature) |
| **Optogenetic intervention and connectomics** | Provide evidence moving from population correlation to circuit causality and structural constraints. | Intervention specificity, pathway redundancy, structure–function mapping, and cross-species boundaries must be tested separately. (Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron; Vinograd et al., 2024, Nature) |
| **Reinforcement learning, state-space, and navigation-control models** | CAN can represent hidden states of a navigation system but cannot itself specify reward, policy, or learning objectives. | Reinforcement learning provides an account at the decision/optimization level; CAN provides part of the state-maintenance and updating mechanism; they can be combined but are not the same theory. (McNaughton et al., 2006, Nat Rev Neurosci; Banino et al., 2018, Nature) |

**Three propositions not to conflate:** "There exist two-dimensional neural latent variables" is a representation-level claim; "this variable updates along stable toroidal dynamics" is a dynamical-level claim; "a particular set of recurrent synapses implements this dynamics" is a circuit-causal-level claim. The 2022 and 2024 population torus studies, the 2017–2020 Drosophila studies, and the 2024 mouse line-attractor intervention provide evidence of differing strength for these different levels. (Gardner et al., 2022, Nature; Hermansen et al., 2024, Nat Commun; Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron; Vinograd et al., 2024, Nature)

## Related Nodes

- **Theoretical and computational models:** Hodgkin–Huxley model, reinforcement learning models, Wilson–Cowan model, neural field models, Hopfield networks, oscillatory-interference models, recurrent neural networks, state-space models, dynamical systems theory, parameter identifiability.
- **Functional neuronal populations:** head-direction cells, grid cells, place cells, boundary cells, speed cells.
- **Mechanisms/scientific questions:** path integration, spatial navigation, spatial working memory, neural integrators, predictive state updating, landmark re-anchoring, neural population representation, attractor dynamics.
- **Methods:** in vivo multi-unit electrophysiology, two-photon calcium imaging, optogenetic interventions, electron-microscopy connectomics, topological data analysis, persistent homology, manifold learning, Bayesian/model comparison.
- **Directions for relating to existing nodes:** The Hodgkin–Huxley model is the implementation level for neuron-level computation; reinforcement learning models involve the algorithmic level of using internal states for decisions; boundary cells involve external environmental geometry and grid-code correction; for other candidates, first check whether the Vault contains a file with the same or a synonymous name.

## References

The following is a **tiered selection of representative original research, methods papers, and reviews**, not a systematic review or a formal meta-analysis. The main text uses an "author—year—journal abbreviation" format; the reference table not only gives DOIs but also records what each study can and cannot support. "Original" and "replication" in the references should be judged by data and experimental independence; reanalysis of the same dataset must not automatically be counted as an independent replication.

| In-text citation | Authors, year, and paper title | Journal information | DOI/permanent link | Nature of source | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| `(Wilson & Cowan, 1972, Biophys J)` | Wilson, H. R. & Cowan, J. D. (1972). Excitatory and inhibitory interactions in localized populations of model neurons. | Biophys J 12(1):1–24 | [DOI](https://doi.org/10.1016/S0006-3495%2872%2986068-5) | Theory/dynamical systems | Provided the basis of excitation–inhibition population dynamics; not direct physiological proof of a continuous attractor circuit. |
| `(Amari, 1977, Biol Cybern)` | Amari, S. (1977). Dynamics of pattern formation in lateral-inhibition type neural fields. | Biol Cybern 27:77–87 | [DOI](https://doi.org/10.1007/BF00337259) | Theory/neural fields | Analyzed local activity bumps and their stability; the model's homogeneity and connectivity assumptions need separate testing. |
| `(Taube et al., 1990a, J Neurosci)` | Taube, J. S., Muller, R. U. & Ranck, J. B. Jr. (1990). Head-direction cells recorded from the postsubiculum in freely moving rats. I. Description and quantitative analysis. | J Neurosci 10(2):420–435 | [DOI](https://doi.org/10.1523/JNEUROSCI.10-02-00420.1990) | Original electrophysiology | Described head-direction tuning; single-cell tuning is insufficient to prove a ring attractor. |
| `(Taube et al., 1990b, J Neurosci)` | Taube, J. S., Muller, R. U. & Ranck, J. B. Jr. (1990). Head-direction cells recorded from the postsubiculum in freely moving rats. II. Effects of environmental manipulations. | J Neurosci 10(2):436–447 | [DOI](https://doi.org/10.1523/JNEUROSCI.10-02-00436.1990) | Original electrophysiology/environmental manipulation | The visual environment can calibrate directional coding; the recurrent synaptic mechanism was not directly identified. |
| `(Ben-Yishai et al., 1995, PNAS)` | Ben-Yishai, R., Bar-Or, R. L. & Sompolinsky, H. (1995). Theory of orientation tuning in visual cortex. | PNAS 92(9):3844–3848 | [DOI](https://doi.org/10.1073/pnas.92.9.3844) | Theory/ring networks | Rotationally symmetric interconnections can shape orientation tuning; the model architecture is not a measured connectivity map of visual cortex. |
| `(Seung, 1996, PNAS)` | Seung, H. S. (1996). How the brain keeps the eyes still. | PNAS 93(23):13339–13344 | [DOI](https://doi.org/10.1073/pnas.93.23.13339) | Theory/oculomotor integrator | Proposed a line-attractor account of eye-position memory; precise integration requires feedback constraints. |
| `(Zhang, 1996, J Neurosci)` | Zhang, K. (1996). Representation of spatial orientation by the intrinsic dynamics of the head-direction cell ensemble: a theory. | J Neurosci 16(6):2112–2126 | [DOI](https://doi.org/10.1523/JNEUROSCI.16-06-02112.1996) | Theory/ring attractor | Provided a mechanistic model of direction-bump maintenance and angular-velocity updating; not equivalent to a circuit proof at the time. |
| `(Samsonovich & McNaughton, 1997, J Neurosci)` | Samsonovich, A. & McNaughton, B. L. (1997). Path integration and cognitive mapping in a continuous attractor neural network model. | J Neurosci 17(15):5900–5920 | [DOI](https://doi.org/10.1523/JNEUROSCI.17-15-05900.1997) | Theory/computational simulation | A continuous-attractor scheme for two-dimensional spatial position and path integration; not a measurement of real grid circuits. |
| `(Seung, 1998, Neural Netw)` | Seung, H. S. (1998). Continuous attractors and oculomotor control. | Neural Netw 11(7–8):1253–1258 | [DOI](https://doi.org/10.1016/S0893-6080%2898%2900064-1) | Theory/review | Reviewed continuous steady states and fine-tuning fragility in oculomotor integrators; not an independent experimental replication. |
| `(Compte et al., 2000, Cereb Cortex)` | Compte, A., Brunel, N., Goldman-Rakic, P. S. & Wang, X.-J. (2000). Synaptic mechanisms and network dynamics underlying spatial working memory in a cortical network model. | Cereb Cortex 10(9):910–923 | [DOI](https://doi.org/10.1093/cercor/10.9.910) | Theory/biophysical networks | Showed that recurrent networks can maintain spatial working-memory bumps; model predictions do not uniquely correspond to real prefrontal mechanisms. |
| `(Laing & Chow, 2001, Neural Comput)` | Laing, C. R. & Chow, C. C. (2001). Stationary bumps in networks of spiking neurons. | Neural Comput 13(7):1473–1494 | [DOI](https://doi.org/10.1162/089976601750264974) | Theory/spiking networks | Analyzed steady activity bumps in spiking neuron populations; stability is not guaranteed outside the parameter domain. |
| `(Hafting et al., 2005, Nature)` | Hafting, T., Fyhn, M., Molden, S., Moser, M.-B. & Moser, E. I. (2005). Microstructure of a spatial map in the entorhinal cortex. | Nature 436:801–806 | [DOI](https://doi.org/10.1038/nature03721) | Original electrophysiology | Discovered periodic spatial firing of grid cells; periodic patterns alone do not distinguish the generative mechanism. |
| `(Fuhs & Touretzky, 2006, J Neurosci)` | Fuhs, M. C. & Touretzky, D. S. (2006). A spin glass model of path integration in rat medial entorhinal cortex. | J Neurosci 26(16):4266–4276 | [DOI](https://doi.org/10.1523/JNEUROSCI.4353-05.2006) | Theory/computational simulation | An early attempt to link recurrent-network mechanisms to grid-like activity; predictions need comparison with real data. |
| `(McNaughton et al., 2006, Nat Rev Neurosci)` | McNaughton, B. L., Battaglia, F. P., Jensen, O., Moser, E. I. & Moser, M.-B. (2006). Path integration and the neural basis of the 'cognitive map'. | Nat Rev Neurosci 7:663–678 | [DOI](https://doi.org/10.1038/nrn1932) | Review/theoretical integration | Reviewed spatial navigation and path-integration hypotheses; cannot be treated as original causal validation. |
| `(Burgess et al., 2007, Hippocampus)` | Burgess, N., Barry, C. & O'Keefe, J. (2007). An oscillatory interference model of grid cell firing. | [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus\|Hippocampus]] 17(9):801–812 | [DOI](https://doi.org/10.1002/hipo.20327) | Competing computational model | Proposed a mechanism by which oscillatory interference generates grid-like firing; provides a theoretical competitor to CAN. |
| `(Burak & Fiete, 2009, PLoS Comput Biol)` | Burak, Y. & Fiete, I. R. (2009). Accurate path integration in continuous attractor network models of grid cells. | PLoS Comput Biol 5(2):e1000291 | [DOI](https://doi.org/10.1371/journal.pcbi.1000291) | Theory/numerical validation | Computed path-integration accuracy and noise limits for two-dimensional CAN; simulation cannot replace physiological validation. |
| `(Stensola et al., 2012, Nature)` | Stensola, H., Stensola, T., Solstad, T., Frøland, K., Moser, M.-B. & Moser, E. I. (2012). The entorhinal grid map is discretized. | Nature 492:72–78 | [DOI](https://doi.org/10.1038/nature11649) | Original large-scale electrophysiology | Revealed discrete scale grouping of grid-cell modules; modules do not mean neural states can only take discrete values. |
| `(Kilpatrick & Ermentrout, 2013, SIAM J Appl Dyn Syst)` | Kilpatrick, Z. P. & Ermentrout, B. (2013). Wandering bumps in stochastic neural fields. | SIAM J Appl Dyn Syst 12(1):61–94 | [DOI](https://doi.org/10.1137/120877106) | Mathematical theory/stochastic dynamics | Derived noise-induced bump diffusion and pinning by heterogeneous input; not a direct measurement of biological networks. |
| `(Couey et al., 2013, Nat Neurosci)` | Couey, J. J. et al. (2013). Recurrent inhibitory circuitry as a mechanism for grid formation. | Nat Neurosci 16:318–324 | [DOI](https://doi.org/10.1038/nn.3310) | Cellular-connectivity experiment + computational model | Supports a scheme in which entorhinal inhibitory circuits can implement grid formation; does not prove a unique connectivity pattern. |
| `(Yoon et al., 2013, Nat Neurosci)` | Yoon, K. et al. (2013). Specific evidence of low-dimensional continuous attractor dynamics in grid cells. | Nat Neurosci 16:1077–1084 | [DOI](https://doi.org/10.1038/nn.3450) | Population electrophysiology/model testing | Relative grid phases and two-dimensional low-dimensional structure fit CAN predictions; still relies on recordings and model contrasts. |
| `(Krupic et al., 2015, Nature)` | Krupic, J., Bauza, M., Burton, S., Barry, C. & O'Keefe, J. (2015). Grid cell symmetry is shaped by environmental geometry. | Nature 518:232–235 | [DOI](https://doi.org/10.1038/nature14153) | Original electrophysiology/environmental manipulation | Environmental shape alters grid symmetry and arrangement; argues against an invariant-grid hypothesis fully detached from external cues. |
| `(Hardcastle et al., 2015, Neuron)` | Hardcastle, K., Ganguli, S. & Giocomo, L. M. (2015). Environmental boundaries as an error correction mechanism for grid cells. | Neuron 86(3):827–839 | [DOI](https://doi.org/10.1016/j.neuron.2015.03.039) | Original recording + model analysis | Boundary cues can reduce path-integration error; correlation and model mechanisms alone cannot prove necessity. |
| `(Peyrache et al., 2015, Nat Neurosci)` | Peyrache, A., Lacroix, M. M., Petersen, P. C. & Buzsáki, G. (2015). Internally organized mechanisms of the head direction sense. | Nat Neurosci 18:569–575 | [DOI](https://doi.org/10.1038/nn.3968) | Original population electrophysiology | Coordinated head-direction population activity during sleep and wake supports endogenous network dynamics; did not directly map circuit connectivity. |
| `(Seelig & Jayaraman, 2015, Nature)` | Seelig, J. D. & Jayaraman, V. (2015). Neural dynamics for landmark orientation and angular path integration. | Nature 521:186–191 | [DOI](https://doi.org/10.1038/nature14446) | Drosophila two-photon imaging | Observed direction bumps updating with visual landmarks and angular velocity; optical signals are not a direct measurement of synaptic connectivity. |
| `(Wu et al., 2016, F1000Res)` | Wu, S., Wong, K. Y. M., Fung, C. C. A., Mi, Y. & Zhang, W. (2016). Continuous Attractor Neural Networks: Candidate of a Canonical Model for Neural Information Representation. | F1000Res 5:156 | [DOI](https://doi.org/10.12688/f1000research.7387.1) | Review | Summarized CAN representation and computational uses; some applications remain theoretical candidates. |
| `(Kim et al., 2017, Science)` | Kim, S. S., Rouault, H., Druckmann, S. & Jayaraman, V. (2017). Ring attractor dynamics in the Drosophila central brain. | Science 356(6340):849–853 | [DOI](https://doi.org/10.1126/science.aal4835) | Population imaging/optogenetic causal intervention | Rewrote Drosophila orientation bumps and observed their persistence, strongly supporting a ring attractor; not automatically generalizable to mammals. |
| `(Green et al., 2017, Nature)` | Green, J. et al. (2017). A neural circuit architecture for angular integration in Drosophila. | Nature 546:101–106 | [DOI](https://doi.org/10.1038/nature22343) | Circuit/electrophysiology | Identified displacement neurons related to direction updating; one cannot say all species use the same microcircuit. |
| `(Turner-Evans et al., 2017, eLife)` | Turner-Evans, D. et al. (2017). Angular velocity integration in a fly heading circuit. | eLife 6:e23496 | [DOI](https://doi.org/10.7554/eLife.23496) | Imaging/electrophysiology/model | Joint tuning for direction and angular velocity provides circuit constraints for path updating; recording and model must be distinguished. |
| `(Campbell et al., 2018, Nat Neurosci)` | Campbell, M. G. et al. (2018). Principles governing the integration of landmark and self-motion cues in entorhinal cortical codes for navigation. | Nat Neurosci 21:1096–1106 | [DOI](https://doi.org/10.1038/s41593-018-0189-y) | Virtual reality/cue manipulation | Integration of grid and speed information with landmark/self-motion gain depends on context; does not support a single fixed input weight. |
| `(Banino et al., 2018, Nature)` | Banino, A. et al. (2018). Vector-based navigation using grid-like representations in artificial agents. | Nature 557:429–433 | [DOI](https://doi.org/10.1038/s41586-018-0102-6) | Artificial neural networks/task learning | Task training can produce grid-like representations; not proof of a biological CAN microcircuit. |
| `(Chaudhuri et al., 2019, Nat Neurosci)` | Chaudhuri, R., Gerçek, B., Pandey, B., Peyrache, A. & Fiete, I. (2019). The intrinsic attractor manifold and population dynamics of a canonical cognitive circuit across waking and sleep. | Nat Neurosci 22:1512–1520 | [DOI](https://doi.org/10.1038/s41593-019-0460-x) | Rodent population recording/geometric analysis | Tested ring manifolds and dynamics from head-direction population data; implicit connectivity cannot be uniquely reverse-inferred from the manifold alone. |
| `(Rybakken et al., 2019, Neural Comput)` | Rybakken, E., Baas, N. A. & Dunn, B. A. (2019). Decoding of Neural Data Using Cohomological Feature Extraction. | Neural Comput 31(1):68–93 | [DOI](https://doi.org/10.1162/neco_a_01150) | Topological data-analysis method | Demonstrated recovery of a circular latent variable from population recordings; a circular representation is not equivalent to an attractor causal mechanism. |
| `(Turner-Evans et al., 2020, Neuron)` | Turner-Evans, D. B. et al. (2020). The Neuroanatomical Ultrastructure and Function of a Biological Ring Attractor. | Neuron 108(1):145–163.e10 | [DOI](https://doi.org/10.1016/j.neuron.2020.08.006) | EM connectomics/physiological function | Verified key circuit structure of the Drosophila ring attractor while finding connectivity beyond the minimal model; the paper has a 2021 erratum. |
| `(Gardner et al., 2022, Nature)` | Gardner, R. J. et al. (2022). Toroidal topology of population activity in grid cells. | Nature 602:123–128 | [DOI](https://doi.org/10.1038/s41586-021-04268-7) | Large-scale population recording/topological analysis | Same-module grid cells show toroidal structure maintained across states; topology does not uniquely imply precise synaptic weights. |
| `(Khona & Fiete, 2022, Nat Rev Neurosci)` | Khona, M. & Fiete, I. R. (2022). Attractor and integrator networks in the brain. | Nat Rev Neurosci 23:744–766 | [DOI](https://doi.org/10.1038/s41583-022-00642-0) | High-quality review | Synthesized the evidence hierarchy for line, ring, and toroidal attractors; not counted as an independent original replication. |
| `(Hermansen et al., 2024, Nat Commun)` | Hermansen, E., Klindt, D. A. & Dunn, B. A. (2024). Uncovering 2-D toroidal representations in grid cell ensemble activity during 1-D behavior. | Nat Commun 15:5429 | [DOI](https://doi.org/10.1038/s41467-024-49703-1) | Secondary data analysis/methodology | Recovered grid tori during one-dimensional behavior or sleep; partly uses existing public data and cannot all be called independent new-acquisition replications. |
| `(Noorman et al., 2024, Nat Neurosci)` | Noorman, M., Hulse, B. K., Jayaraman, V., Romani, S. & Hermundstad, A. M. (2024). Maintaining and updating accurate internal representations of continuous variables with a handful of neurons. | Nat Neurosci 27:18 | [DOI](https://doi.org/10.1038/s41593-024-01766-5) | Imaging reanalysis/mathematical model | Showed that small networks can implement continuous representations via fine-tuning but are sensitive to noise and perturbation; not proof of general robustness. |
| `(Vinograd et al., 2024, Nature)` | Vinograd, A., Nair, A., Kim, J. H., Linderman, S. W. & Anderson, D. J. (2024). Causal evidence of a line attractor encoding an affective state. | Nature 634:910–918 | [DOI](https://doi.org/10.1038/s41586-024-07915-x) | Mouse imaging/holographic optogenetic causal intervention | Specifically perturbed cells participating in the line attractor and distinguished state-vector movement from return; limited to specific hypothalamic activity states. |
| `(Peng et al., 2025, Nat Neurosci)` | Peng, J.-J. et al. (2025). Grid cells accurately track movement during path integration-based navigation despite switching reference frames. | Nat Neurosci 28:2092–2105 | [DOI](https://doi.org/10.1038/s41593-025-02054-6) | Mouse path-integration task/electrophysiology | Re-anchoring and drift across different local reference frames within a single task limit a single global-coordinate interpretation. |
| `(Chen et al., 2026, Front Neurosci)` | Chen, Y., Hua, M., Sun, X. & Peng, J. (2026). Continuous attractor dynamics in spatial navigation: from population geometry to flexible computation. | Front Neurosci 20:1788255 | [DOI](https://doi.org/10.3389/fnins.2026.1788255) | Review | Integrated population geometry, path integration, anchoring, and remapping; does not constitute new independent experiments. |
| `(Clark et al., 2026, Nat Neurosci)` | Clark, D. G., Abbott, L. F. & Sompolinsky, H. (2026). Symmetries and continuous attractors in disordered neural circuits. | Nat Neurosci, published online 14 October 2026 | [DOI](https://doi.org/10.1038/s41593-026-02452-4) | Theory/data-constrained modeling | Showed that heterogeneous tuning and apparently disordered connectivity can be compatible with quasi-continuous attractors; not new mammalian connectomic causal experimental proof. |

- **Stronger model-level understanding:** Under stated connectivity, nonlinearity, and input conditions, low-dimensional continuous or near-continuous attractors can support persistent activity, smooth updating, and some forms of error correction; mathematical existence does not equal physiological universality. (Amari, 1977, Biol Cybern; Burak & Fiete, 2009, PLoS Comput Biol; Khona & Fiete, 2022, Nat Rev Neurosci)
- **Stronger observation/intervention evidence:** Drosophila orientation circuits have optogenetic and structure–function evidence; same-module grid cells show toroidal population activity; specific mouse hypothalamic circuits show approximate line-attractor dynamics supported by intervention. (Kim et al., 2017, Science; Turner-Evans et al., 2020, Neuron; Gardner et al., 2022, Nature; Vinograd et al., 2024, Nature)
- **Still controversial or method-dependent:** the exact recurrent weights of various mammalian CANs, all grid-cell generation mechanisms, whether a unique global reference frame exists, whether small networks remain reliable long-term, and how uniform symmetry in theoretical models maps onto heterogeneous real circuits. (Burgess et al., 2007, [[TBF-BS/EN/02_Research Objects and Scales/Brain Regions and Nuclei/Hippocampus|Hippocampus]]; Noorman et al., 2024, Nat Neurosci; Peng et al., 2025, Nat Neurosci; Clark et al., 2026, Nat Neurosci)
- **Claims that cannot be made on this basis:** finding a circle/torus latent space already proves that the corresponding neurons' synapses form a ring/torus; a single simulation fit confirms the unique algorithm implemented by the brain; Drosophila circuit results automatically cover all mammals and humans.
