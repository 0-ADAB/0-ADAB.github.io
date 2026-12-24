---
publish: true
type: method
title: "Divisive Normalization Model"
axis: Methods and Models
category: "Theoretical and Computational Models"
core: false
description: "A computational framework that describes response gain, competition, and saturation in terms of a neuron's own drive relative to population activity; it can fit data across sensory systems and across attention and decision making, but cannot by itself prove the implementing circuit."
aliases:
  - "Divisive normalization"
  - "Divisive normalization"
  - "Divisive normalization of neural responses"
tags:
  - Type/Method
  - Layer/Observation
review_status: needs_review
agent: "GPT-6"
---

# Divisive Normalization Model

> **In one sentence:** The divisive normalization (DN) model explains how neural responses change with stimulus intensity, surround inputs, and attentional state via "target neural signal ÷ a positive normalization term that includes population drive"; it is first and foremost a **computational model** and does not directly specify which neurons or synapses implement the division. (Heeger, 1992, Vis Neurosci; Carandini & Heeger, 2012, Nat Rev Neurosci)

## Quick Understanding

Faced with the same preferred stimulus, the same neuron may fire strongly when the background is weak; when another stimulus set, a surrounding pattern, or activity in other neural populations increases, the response to the original stimulus may be suppressed. Divisive normalization approximates this situation by keeping the target input in the "numerator" while activity from multiple channels enters the "denominator"; as the denominator grows, the target response becomes relatively smaller. Early work mainly aimed to describe contrast responses, cross-orientation suppression, and multi-stimulus competition in visual cortex. (Heeger, 1992, Vis Neurosci; Carandini et al., 1997, J Neurosci; Busse et al., 2009, Neuron)

**Three key intuitions:**

- **Responses are not merely additive.** When two stimuli are presented together, the output of a neuron or neural population is not always the simple sum of the individual responses. (Heuer & Britten, 2002, J Neurophysiol; Busse et al., 2009, Neuron)
- **Gain depends on context.** The activity pooled in the denominator can change with contrast, spatial location, feature selectivity, and attentional state, so the same target stimulus has different effective gain in different contexts. (Cavanaugh et al., 2002, J Neurophysiol; Reynolds & Heeger, 2009, Neuron; Ni & Maunsell, 2017, J Neurophysiol)
- **Computational similarity does not imply identical circuits.** Normalization-like models or gain phenomena have appeared in vision, Drosophila olfaction, audition, multisensory integration, and value-based choice, but similar response functions may arise from different physiological processes. (Olsen et al., 2010, Neuron; Rabinowitz et al., 2011, Neuron; Ohshiro et al., 2011, Nat Neurosci; Louie et al., 2011, J Neurosci; Carandini & Heeger, 2012, Nat Rev Neurosci)

**Distinction from everyday data "normalization":** Here divisive normalization does not mean rescaling variables into a fixed interval, nor is it equivalent to BatchNorm, LayerNorm, or Softmax in machine learning. It specifically refers to **denominator-based gain control that varies with the neural population or stimulus context**; whether it has a genuine neural mechanism requires further experimental testing.

## Principles and Operational Workflow

### 1. Minimal Mathematical Model and Notation

A static form convenient for experimental fitting is:

\[
\widehat r\_i=b\_i+R\_{\max,i},
\frac{x\_i^{n}}{\sigma\_i^{n}+\sum\_j w\_{ij}x\_j^{n}},\qquad
x\_i\geq0,;\sigma\_i>0,;w\_{ij}\geq0 .
]

- (\widehat r\_i): the predicted output of the (i)-th unit, which may correspond to a baseline-subtracted firing rate, a model unit response, or a proxy variable under a specific definition; different experiments cannot automatically assume the same physical units.
- (x\_i): the **nonnegative drive** obtained from the stimulus through receptive-field filtering, rectification, etc.; it need not equal the spike rate directly measured from another neuron.
- (n): the exponent determining the input–output nonlinearity; (b\_i) and (R\_{{\max},i}) denote the baseline and response scale, respectively.
- (\sigma\_i): the semi-saturation scale term; (w\_{{ij}}) determines which inputs enter the normalization pool and with what weight.
- (\sum\_j w\_{{ij}}x\_j^n): the **normalization pool** underlying competition or shared gain. The pool can reflect space, orientation, frequency, sensory modality, or other structure; it need not correspond one-to-one with an anatomically identified population of inhibitory cells. (Heeger, 1992, Vis Neurosci; Carandini et al., 1997, J Neurosci; Simoncelli & Heeger, 1998, Vision Res; Carandini & Heeger, 2012, Nat Rev Neurosci)

What is written here is a **representative parameterization**, not the only normalization equation used in every paper; some models apply weighting before taking the power, while others explicitly include temporal convolution, nonlinear thresholds, attentional fields, or activity-dependent pool weights. The denominator must remain strictly positive over the fitting domain. If the model does not include sufficiently strong self-normalization, the form above alone cannot guarantee saturation under all conditions.

### 2. A Simple Numerical Example (Constructed, Not Experimental Data)

Let (b=0), (R\_{{\max}}=1), (n=2), (\sigma=1), target drive (x\_i=2), and set its own pool weight to 1. With no other inputs:

\[
\widehat r\_i=\frac{2^2}{1+2^2}=0.800 .
]

If another stimulus of the same strength and with the same pool weight of 1 is added, while **keeping the target drive unchanged**:

\[
\widehat r\_i=\frac{2^2}{1+2^2+2^2}\approx0.444 .
]

This comparison only illustrates the logic of "denominator competition": the target response falls from 0.800 to about 0.444; real brain responses also depend on pool extent, input nonlinearity, circuit dynamics, and experimental noise, so this number cannot predict a particular neuron.

### 3. Common Variants and the Questions They Address

| Variant | Operational difference | Question prioritized for testing |
| --- | --- | --- |
| Classical contrast normalization | Stimulus drive with filtering, rectification, and a contrast-dependent population denominator | Saturation, cross-orientation masking, two-stimulus integration (Heeger, 1992, Vis Neurosci; Carandini et al., 1997, J Neurosci) |
| Spatial/feature-tuned normalization | (w\_{{ij}}) varies with distance, orientation, direction of motion, etc. | Whether normalization acts only on "similar" or nearby inputs (Cavanaugh et al., 2002, J Neurophysiol; Heuer & Britten, 2002, J Neurophysiol; Ni et al., 2012, Neuron; Ni & Maunsell, 2017, J Neurophysiol) |
| Attentional normalization | The attentional field modulates the effective stimulus drive and its contribution to the pool | When it appears as contrast gain versus response gain (Reynolds & Heeger, 2009, Neuron; Lee & Maunsell, 2009, PLoS One; Herrmann et al., 2010, Nat Neurosci) |
| Natural-scene/statistical adaptation | Pool weights depend on the statistical dependencies or context of the stimulus | Whether a fixed pool generalizes to natural images (Schwartz & Simoncelli, 2001, Nat Neurosci; Coen-Cagli et al., 2015, Nat Neurosci) |
| Multimodal/value normalization | Inputs replaced by different sensory cues or option values | Whether the same form explains multisensory integration and contextual choice (Ohshiro et al., 2011, Nat Neurosci; Louie et al., 2011, J Neurosci; Louie et al., 2013, PNAS) |
| Dynamics/circuit implementation | Responses generated by excitation–inhibition dynamics or stabilized supralinear networks | The correspondence between the static ratio and real temporal changes and synaptic inputs (Wilson & Cowan, 1972, Biophys J; Rubin et al., 2015, Neuron; Malo et al., 2024, J Nonlinear Sci) |

### 4. Recommended Workflow as a Research Method

1. **Define the dependent variable.** Specify whether mean firing rate, membrane potential, synaptic current, calcium signal, EEG, or behavioral choice is used; do not loosely call these "the neuron's true output".
2. **Design separable stimulus conditions.** Include at least target alone, masker or surround alone, target plus masker together, and multiple contrast levels; where needed, orthogonally manipulate spatial distance, feature difference, and attentional field size. (Heuer & Britten, 2002, J Neurophysiol; Sundberg et al., 2009, Neuron; Herrmann et al., 2010, Nat Neurosci)
3. **Explicitly define the normalization pool.** Give physiological and computational justification for location, feature, or channel weights, and avoid arbitrarily adding large numbers of free weights.
4. **Fit numerator- and denominator-related parameters jointly.** Compare competing models such as static saturation only, linear summation, subtractive inhibition, fixed normalization, tuned normalization, and dynamical circuits.
5. **Make independent predictions rather than relying only on goodness of fit.** Test generalization with masker strengths, natural images, novel locations, new attentional conditions, or new experimental tasks not used for fitting. (Coen-Cagli et al., 2015, Nat Neurosci; Croteau et al., 2024, Cereb Cortex)
6. **Combine with mechanistic experiments.** To claim that a particular class of interneurons, a feedforward pathway, or a synaptic process is responsible for normalization, intracellular recording, pharmacology, optogenetics, or other appropriate interventions are needed, with network compensation addressed. (Olsen & Wilson, 2008, Nature; Adesnik et al., 2012, Nature; Sato et al., 2016, Nat Neurosci)

## What Can It Answer, and What Can It Not Answer?

### What It Can Answer Under Explicit Conditions

- **Description and prediction:** why strong stimuli tend to saturate, competing stimuli lower the target response, the surround changes gain, and which spatial/feature factors influence suppression. (Carandini et al., 1997, J Neurosci; Heuer & Britten, 2002, J Neurophysiol; Busse et al., 2009, Neuron)
- **Generating discriminable experimental predictions:** jointly varying stimulus size and attentional field size to test the predicted change in gain form, or testing the different predictions of fixed versus statistically dependent pools in natural images. (Herrmann et al., 2010, Nat Neurosci; Coen-Cagli et al., 2015, Nat Neurosci)
- **Providing a candidate explanation for efficient coding:** normalization can reduce redundancy and adjust dynamic range under certain natural signal statistics. But "better information transmission" depends on the objective function and environmental distribution, and is not an inevitable consequence for all parameter settings. (Schwartz & Simoncelli, 2001, Nat Neurosci; Mante et al., 2005, Nat Neurosci; Olsen et al., 2010, Neuron)

### What Good Fitting Alone Cannot Answer

- **It cannot prove that the brain explicitly computes this division.** Physiological circuits may produce similar input–output relations through feedforward saturation, reduced excitation, inhibitory stabilization, or multiple parallel pathways. (Freeman et al., 2002, Neuron; Priebe & Ferster, 2006, Nat Neurosci; Ozeki et al., 2009, Neuron; Sato et al., 2016, Nat Neurosci)
- **It cannot infer a unique population of inhibitory neurons or neurotransmitter from a single denominator.** Studies show that different species and different types of surround suppression involve different circuits; the effectiveness of one circuit manipulation does not imply applicability in all contexts. (Olsen & Wilson, 2008, Nature; Adesnik et al., 2012, Nature; Sato et al., 2016, Nat Neurosci)
- **It cannot treat behavioral/fMRI model parameters as directly measured synaptic strengths.** Behavior and population imaging are indirect readouts that involve additional assumptions about decision rules, noise, and hemodynamic coupling. (Herrmann et al., 2010, Nat Neurosci; Louie et al., 2013, PNAS)
- **It cannot claim that a "universal law has been settled".** "Canonical neural computation" is a research proposition with fairly broad support, but similar functions across tasks and brain regions do not imply isomorphic mechanisms. (Carandini & Heeger, 2012, Nat Rev Neurosci; Rabinowitz et al., 2011, Neuron; Ohshiro et al., 2011, Nat Neurosci)

**In particular, distinguish:** observing a response decrease (phenomenon) → a normalization equation can fit it (computational description) → a circuit manipulation changes the phenomenon (mechanistic evidence) → necessity and sufficiency of that circuit have been demonstrated (a stronger causal conclusion). These four levels cannot be jumped through directly.

## Spatial and Temporal Scales and Applicable Objects

| Scale/system | Common observations and tasks | Applicability and limitations |
| --- | --- | --- |
| Visual cortex V1/MT/V4 | Unit firing, population activity; contrast responses, masking, center–surround effects, attention | Relatively rich foundational evidence; pool parameters need not be shared across cortical areas and stimulus settings (Carandini et al., 1997, J Neurosci; Busse et al., 2009, Neuron; Sundberg et al., 2009, Neuron) |
| Sensory neural circuits | Olfactory receptor and projection neuron activity in the Drosophila antennal lobe; contrast adaptation in mammalian auditory cortex | Cross-modal value; circuits, neurotransmitters, and input dynamics cannot be directly carried over (Olsen & Wilson, 2008, Nature; Olsen et al., 2010, Neuron; Rabinowitz et al., 2011, Neuron) |
| Multisensory integration | Cue strength, reliability, and spatial correspondence from different modalities | Most conclusions emphasize mathematical description, unit responses, or model comparison; causal mechanisms need separate evidence (Ohshiro et al., 2011, Nat Neurosci) |
| Value-based decision making and number perception | Value coding and contextual choice, number-sense behavior, EEG timing | Depends on behavioral readout rules and proxy measures of brain signals; do not equate abstract normalization directly with local synaptic operations (Louie et al., 2011, J Neurosci; Louie et al., 2013, PNAS; Park & Huber, 2022, eLife; Croteau et al., 2024, Cereb Cortex) |
| Dynamical circuit models | Firing rates over time, recurrent excitation and inhibition, stable states | Can analyze temporal processes and stability; static normalization can only be an approximation or steady state of certain dynamical systems (Wilson & Cowan, 1972, Biophys J; Rubin et al., 2015, Neuron; Malo et al., 2024, J Nonlinear Sci) |

**Timescale is not a fixed parameter.** Static models usually fit a predetermined stimulus or trial response window; to study transient responses after stimulus onset, adaptation, and time dependence, the time window, latency, history dependence, and dynamical equations must be modeled explicitly. True synaptic dynamical time constants cannot be derived from static (\sigma) or (w\_{{ij}}). (Olsen et al., 2010, Neuron; Rabinowitz et al., 2011, Neuron; Malo et al., 2024, J Nonlinear Sci)

**Cross-species extrapolation** must be cautious: presynaptic lateral inhibition in Drosophila olfaction has relatively direct local mechanistic evidence, but it does not represent all sources of normalization in cat, mouse, or macaque visual cortex. (Olsen & Wilson, 2008, Nature; Priebe & Ferster, 2006, Nat Neurosci; Sato et al., 2016, Nat Neurosci)

## Quality Control and Common Artifacts

### 1. Quality Control That Should at Least Be Completed

1. **Contrast/luminance control:** manipulate mean luminance, contrast, stimulus size, and temporal history separately, to avoid adaptation or luminance changes masquerading as divisive effects. (Mante et al., 2005, Nat Neurosci; Heuer & Britten, 2002, J Neurophysiol)
2. **Complete center, masker, and surround conditions:** include a masker-alone condition; otherwise one cannot determine whether the effect is cross-input competition, the masker's own drive, or nonlinear saturation.
3. **Confirm the definition of input terms:** distinguish linearly filtered responses, rectified drive, estimated population activity, and true firing rate; avoid mixing uncalibrated quantities in the numerator and denominator. (Simoncelli & Heeger, 1998, Vision Res; Schwartz & Simoncelli, 2001, Nat Neurosci)
4. **Check denominator positivity and numerical stability:** (\sigma>0) or use alternative forms that guarantee positivity; test all-zero inputs, high intensities, multi-pool units, and extreme weight conditions.
5. **Parameter identifiability:** (n), (\sigma), (R\_{{\max}}), and weight scale may compensate for one another. Report interval estimates, parameter recovery, different initial values, and profile likelihood rather than only point estimates of the optimum.
6. **Model competition and data held out:** compare additive, subtractive, saturating nonlinear, fixed-pool, tuned-pool, and dynamical-circuit models using the same train/test splits; apply complexity corrections to complex models.
7. **Cross-stimulus generalization:** if a model works only with sinusoidal gratings, repeat tests with natural images or unseen stimuli; natural statistics often induce changes that fixed-surround models do not predict. (Coen-Cagli et al., 2015, Nat Neurosci)
8. **Control eye movements, attention, and selection bias:** free viewing, task rewards, and attentional field size change the data distribution; behavioral effects in humans must also be separated from inferences about neural responses. (Reynolds & Heeger, 2009, Neuron; Herrmann et al., 2010, Nat Neurosci)
9. **Negative controls for mechanistic validation:** measure baseline, excitatory/inhibitory inputs, and downstream effects before and after intervention; network-level effects of optogenetic manipulation cannot simply be attributed to a single direct action on the illuminated cells. (Ozeki et al., 2009, Neuron; Adesnik et al., 2012, Nature; Sato et al., 2016, Nat Neurosci)
10. **Transparent reporting:** preserve preprocessing, stimulus conditions, parameterization, pool definition, fitting algorithm, seeds, residual plots, and code for reproducing the experiment, so that independent researchers can recompute as far as possible.

### 2. Four Situations Prone to Misjudgment

| Observed phenomenon | Conclusion that should not be drawn directly | Additional checks needed |
| --- | --- | --- |
| Response saturates with intensity | "There must be a shared normalization pool" | Compare with input-level saturation/firing-ceiling models; add masker-competition conditions (Priebe & Ferster, 2006, Nat Neurosci) |
| Response decreases after adding a masker | "It must be due to stronger local inhibitory synapses" | Separate feedforward, excitatory, and inhibitory currents; consider thalamic and network stabilization (Freeman et al., 2002, Neuron; Ozeki et al., 2009, Neuron) |
| Model fits well on multisensory or value tasks | "All brain regions share the same computational microcircuit" | Cross-species and cross-task tests, independent predictions, and circuit interventions (Ohshiro et al., 2011, Nat Neurosci; Louie et al., 2013, PNAS) |
| The same equation explains multiple gain forms of attention | "Attention operates solely through normalization" | Vary attentional field size, record neural populations, and independently manipulate candidate circuits (Lee & Maunsell, 2009, PLoS One; Reynolds & Heeger, 2009, Neuron; Herrmann et al., 2010, Nat Neurosci) |

## Representative Experiments or Applications

| Research thread | Core design and results | Evidence level / what cannot be inferred |
| --- | --- | --- |
| Establishing visual cortex models | Nonlinear responses in cat V1 led researchers to add population contrast normalization to classical filtering models; macaque V1 data later provided a physiological comparison (Heeger, 1992, Vis Neurosci; Carandini et al., 1997, J Neurosci) | Original computational proposal plus electrophysiological fitting; cannot identify a unique circuit. |
| MT and multi-stimulus coding | Systematic manipulation of two-stimulus location and contrast in MT, and modeling of V1 population responses to two stimuli, revealed context-dependent integration (Heuer & Britten, 2002, J Neurophysiol; Busse et al., 2009, Neuron) | Original unit/population recordings; model weights and scope of action vary with stimulation. |
| Counterevidence on cross-orientation masking | High-temporal-frequency masking and intracellular recordings showed that suppression need not require increased intracortical inhibitory input (Freeman et al., 2002, Neuron; Priebe & Ferster, 2006, Nat Neurosci) | Direct challenge to "normalization = more inhibitory synaptic input"; not a denial of all normalization models. |
| Drosophila olfactory circuit | Input and lateral-loop manipulations revealed presynaptic inhibition and normalization of olfactory responses related to population input (Olsen & Wilson, 2008, Nature; Olsen et al., 2010, Neuron) | Relatively tight correspondence between mechanism and model, but specific to the Drosophila antennal lobe. |
| Stabilized network in cat V1 | Visual surround suppression accompanied by simultaneous decreases in both excitatory and inhibitory inputs, explained with an inhibitory-stabilization network (Ozeki et al., 2009, Neuron) | Provides a competing dynamical mechanism; this result cannot exclusively account for all visual normalization. |
| Independent tests of attentional models | The relative size of the attentional field and stimulus affects apparent contrast gain or response gain; normalization tuning of different MT neurons relates to the strength of attentional effects (Lee & Maunsell, 2009, PLoS One; Reynolds & Heeger, 2009, Neuron; Herrmann et al., 2010, Nat Neurosci; Ni et al., 2012, Neuron; Ni & Maunsell, 2017, J Neurophysiol) | Computational models, unit recordings, and psychophysics are complementary; cannot prove this is the only mechanism of attention. |
| Neural circuits of the visual surround | Manipulation of specific interneurons in mouse V1 related to surround modulation; another study observed normalization-like effects accompanied by reduced excitatory input (Adesnik et al., 2012, Nature; Sato et al., 2016, Nat Neurosci) | Optogenetic and intracellular evidence; species, layers, and stimulation paradigms differ. |
| Natural images and efficient coding | Studies of neural and natural signal statistics revealed the functional value of adjustable gain and the inadequacy of fixed-surround modulation models (Schwartz & Simoncelli, 2001, Nat Neurosci; Mante et al., 2005, Nat Neurosci; Coen-Cagli et al., 2015, Nat Neurosci) | Theory plus original physiology; efficiency explanations and real neural implementation must be treated at separate levels. |
| Multimodal and value tasks | Models can reproduce several empirical regularities of multisensory integration; parietal value-related activity and human contextual choice can also be expressed in normalization form (Ohshiro et al., 2011, Nat Neurosci; Louie et al., 2011, J Neurosci; Louie et al., 2013, PNAS) | Supporting evidence for cross-domain extrapolation; does not imply identical structure or causal mechanisms. |
| Testable predictions for number perception | A normalization-based visual filtering network proposed in 2022; a 2024 study used psychophysics and EEG to test numerical underestimation caused by different types of heterogeneity and its spatiotemporal differences (Park & Huber, 2022, eLife; Croteau et al., 2024, Cereb Cortex) | The model generated falsifiable predictions that were supported; EEG remains a population-level proxy. |
| Dynamical circuit explanations | Stabilized supralinear networks and the Wilson–Cowan framework offer candidate dynamical generators of static normalization functions (Wilson & Cowan, 1972, Biophys J; Rubin et al., 2015, Neuron; Malo et al., 2024, J Nonlinear Sci) | Candidate mathematical mechanisms; one-to-one mapping to specific neural circuits still requires experiments. |

### Current Evidence Boundaries That Can Be Distilled

- **Relatively robust:** divisive normalization and its variants can describe saturation, competition, and gain changes in a variety of sensory neural responses; this computational form has important cross-system explanatory power. (Carandini & Heeger, 2012, Nat Rev Neurosci; Carandini et al., 1997, J Neurosci; Olsen et al., 2010, Neuron; Rabinowitz et al., 2011, Neuron)
- **Mechanistic diversity:** visual surround suppression, cross-orientation masking, Drosophila olfactory lateral inhibition, and attentional modulation can all show normalization-like effects, but their physiological sources cannot be regarded as a single pathway. (Freeman et al., 2002, Neuron; Priebe & Ferster, 2006, Nat Neurosci; Olsen & Wilson, 2008, Nature; Ozeki et al., 2009, Neuron; Adesnik et al., 2012, Nature; Sato et al., 2016, Nat Neurosci)
- **Still to be tested:** whether a fixed normalization pool adequately predicts natural scenes, whether different brain regions use the same dynamical implementation, and whether neural–behavioral mapping has mechanistic specificity. (Coen-Cagli et al., 2015, Nat Neurosci; Rubin et al., 2015, Neuron; Croteau et al., 2024, Cereb Cortex)

## Relationship to Other Methods

| Comparison | Relationship to divisive normalization | How to distinguish |
| --- | --- | --- |
| Linear filtering/linear summation | Often serves as the stimulus drive in the numerator; contains no cross-input-dependent denominator | Test whether joint presentation matches the sum of individual presentations (Simoncelli & Heeger, 1998, Vision Res; Busse et al., 2009, Neuron) |
| Subtractive inhibition | Subtracts another signal from the drive; may fit similarly over a limited input range | Jointly compare intensity dependence, near-threshold behavior, masker strength, and response dynamics |
| Contrast adaptation/gain control | Conceptual overlap, but adaptation may also have a pronounced temporal history and independent mechanisms | Manipulate instantaneous input and stimulus history separately, and measure recovery (Mante et al., 2005, Nat Neurosci; Rabinowitz et al., 2011, Neuron) |
| Efficient coding and natural-statistics models | Can provide a normative objective for denominator design, but do not specify neural implementation | Test generalization across different natural-signal distributions (Schwartz & Simoncelli, 2001, Nat Neurosci; Coen-Cagli et al., 2015, Nat Neurosci) |
| Wilson–Cowan population dynamics / stabilized supralinear networks | Provide candidate dynamical circuits that generate similar static responses | Fit firing rates, time courses, recovery from perturbation, and excitatory/inhibitory inputs jointly (Wilson & Cowan, 1972, Biophys J; Rubin et al., 2015, Neuron; Malo et al., 2024, J Nonlinear Sci) |
| Bayesian contextual inference | Can dynamically adjust the weights of surround inputs via statistical dependencies | Use changes in the contextual statistics of natural images to compare fixed versus conditional weights (Coen-Cagli et al., 2015, Nat Neurosci) |
| Reinforcement learning models | RL describes how values are updated through experience; normalization mainly describes relative coding and competition for a given input | Design tasks that independently manipulate learning history and the current option set (Louie et al., 2011, J Neurosci; Louie et al., 2013, PNAS) |

**Basic principles for combined research:** use neural recordings to test functions, natural stimuli to test generalization, circuit manipulations to test causality, and model recovery to test whether parameters and comparison methods are effective. Do not substitute a single fit metric for the entire evidence chain.

## Related Nodes

- **Suggested nodes to create or check later:** contrast gain control, response gain, receptive-field center–surround antagonism, cross-orientation suppression, inhibitory stabilization networks, Wilson–Cowan model, stabilized supralinear networks, efficient coding hypothesis, predictive coding, Bayesian inference, visual attention, normalization pool, neural model comparison.

## References

> **Editorial note:** The main text uses `(Author, Year, journal abbreviation)` citations; for two authors both surnames are retained, and for three or more authors `et al.` is used. The following is a **representative compilation of research materials, not a preregistered systematic review**. The "material type" and "support/limitations" columns are intended to prevent conflating theoretical fitting, observational correlation, and causal mechanisms. The references below are ordered by publication year.

| In-text citation | Authors, year, and full paper title | Journal/volume/pages | DOI/permanent link | Material type | Main support and limitations |
| --- | --- | --- | --- | --- | --- |
| (Wilson & Cowan, 1972, Biophys J) | Wilson, H. R.; Cowan, J. D. (1972). _Excitatory and inhibitory interactions in localized populations of model neurons._ | Biophys J 12(1):1–24 | [10.1016/S0006-3495(72)86068-5](https://doi.org/10.1016/S0006-3495\(72\)86068-5) | Dynamical theory | Proposed excitatory–inhibitory population dynamics; did not directly demonstrate a divisive normalization circuit. |
| (Heeger, 1992, Vis Neurosci) | Heeger, D. J. (1992). _Normalization of cell responses in cat striate cortex._ | Vis Neurosci 9(2):181–197 | [10.1017/S0952523800009640](https://doi.org/10.1017/S0952523800009640) | Foundational model | Proposed a contrast-dependent normalization framework; a computational explanation, not a circuit proof. |
| (Carandini et al., 1997, J Neurosci) | Carandini, M.; Heeger, D. J.; Movshon, J. A. (1997). _Linearity and normalization in simple cells of the macaque primary visual cortex._ | J Neurosci 17(21):8621–8644 | [10.1523/JNEUROSCI.17-21-08621.1997](https://doi.org/10.1523/JNEUROSCI.17-21-08621.1997) | Original electrophysiology | Linear filtering and normalization in macaque V1 simple cells; does not lock in a specific synaptic mechanism. |
| (Simoncelli & Heeger, 1998, Vision Res) | Simoncelli, E. P.; Heeger, D. J. (1998). _A model of neuronal responses in visual area MT._ | Vision Res 38(5):743–761 | [10.1016/S0042-6989(97)00183-1](https://doi.org/10.1016/S0042-6989\(97\)00183-1) | Visual system model | Modeled V1–MT with linear integration, rectification, and normalization; not yet causal validation. |
| (Schwartz & Simoncelli, 2001, Nat Neurosci) | Schwartz, O.; Simoncelli, E. P. (2001). _Natural signal statistics and sensory gain control._ | Nat Neurosci 4(8):819–825 | [10.1038/90526](https://doi.org/10.1038/90526) | Theory and natural statistics | Linked normalization to efficient coding; a normative explanation does not imply a unique physiological mechanism. |
| (Cavanaugh et al., 2002, J Neurophysiol) | Cavanaugh, J. R.; Bair, W.; Movshon, J. A. (2002). _Nature and interaction of signals from the receptive field center and surround in macaque V1 neurons._ | J Neurophysiol 88(5):2530–2546 | [10.1152/jn.00692.2001](https://doi.org/10.1152/jn.00692.2001) | Original electrophysiology | Studied center–surround modulation; surround suppression should not automatically be assigned to the same normalization pool. |
| (Freeman et al., 2002, Neuron) | Freeman, T. C. B.; Durand, S.; Kiper, D. C.; Carandini, M. (2002). _Suppression without inhibition in visual cortex._ | Neuron 35(4):759–771 | [10.1016/S0896-6273(02)00819-X](https://doi.org/10.1016/S0896-6273\(02\)00819-X) | Mechanistic counterexample | Cross-orientation suppression need not arise from increased intracortical inhibition; emphasizes potential feedforward sources. |
| (Heuer & Britten, 2002, J Neurophysiol) | Heuer, H. W.; Britten, K. H. (2002). _Contrast dependence of response normalization in area MT of the rhesus macaque._ | J Neurophysiol 88(6):3398–3408 | [10.1152/jn.00255.2002](https://doi.org/10.1152/jn.00255.2002) | Original electrophysiology | Examined two-stimulus and contrast interactions in MT; strong condition dependence. |
| (Mante et al., 2005, Nat Neurosci) | Mante, V.; Frazor, R. A.; Bonin, V.; Geisler, W. S.; Carandini, M. (2005). _Independence of luminance and contrast in natural scenes and in the early visual system._ | Nat Neurosci 8(12):1690–1697 | [10.1038/nn1556](https://doi.org/10.1038/nn1556) | Natural stimuli/physiology | Distinguished luminance from contrast adaptation; related to static normalization but not simply equivalent. |
| (Priebe & Ferster, 2006, Nat Neurosci) | Priebe, N. J.; Ferster, D. (2006). _Mechanisms underlying cross-orientation suppression in cat visual cortex._ | Nat Neurosci 9(4):552–561 | [10.1038/nn1660](https://doi.org/10.1038/nn1660) | Intracellular electrophysiology | Showed that feedforward saturation and rectification can explain part of masking; argues against a single inhibitory mechanism. |
| (Olsen & Wilson, 2008, Nature) | Olsen, S. R.; Wilson, R. I. (2008). _Lateral presynaptic inhibition mediates gain control in an olfactory circuit._ | Nature 452(7190):956–960 | [10.1038/nature06864](https://doi.org/10.1038/nature06864) | Original circuit intervention | Evidence for lateral presynaptic inhibition in Drosophila olfaction; cannot be directly extrapolated to mammalian V1. |
| (Busse et al., 2009, Neuron) | Busse, L.; Wade, A. R.; Carandini, M. (2009). _Representation of concurrent stimuli by population activity in visual cortex._ | Neuron 64(6):931–942 | [10.1016/j.neuron.2009.11.004](https://doi.org/10.1016/j.neuron.2009.11.004) | Neural population recording | Population integration of two stimuli is not simple linear summation; interpretation depends on stimulus design. |
| (Lee & Maunsell, 2009, PLoS One) | Lee, J.; Maunsell, J. H. R. (2009). _A normalization model of attentional modulation of single unit responses._ | PLoS One 4(2):e4651 | [10.1371/journal.pone.0004651](https://doi.org/10.1371/journal.pone.0004651) | Model and electrophysiological fitting | Related attentional modulation to normalization; similar fits can be seen with different model variants. |
| (Ozeki et al., 2009, Neuron) | Ozeki, H.; Finn, I. M.; Schaffer, E. S.; Miller, K. D.; Ferster, D. (2009). _Inhibitory stabilization of the cortical network underlies visual surround suppression._ | Neuron 62(4):578–592 | [10.1016/j.neuron.2009.03.028](https://doi.org/10.1016/j.neuron.2009.03.028) | Intracellular recording plus model | Under surround suppression, excitatory and inhibitory inputs can decrease together; supports a stabilizing-circuit explanation. |
| (Reynolds & Heeger, 2009, Neuron) | Reynolds, J. H.; Heeger, D. J. (2009). _The normalization model of attention._ | Neuron 61(2):168–185 | [10.1016/j.neuron.2009.01.002](https://doi.org/10.1016/j.neuron.2009.01.002) | Computational theory of attention | Explains the influence of stimulus and attentional-field geometry on gain; not a causal proof of a particular attentional circuit. |
| (Sundberg et al., 2009, Neuron) | Sundberg, K. A.; Mitchell, J. F.; Reynolds, J. H. (2009). _Spatial attention modulates center-surround interactions in macaque visual area V4._ | Neuron 61(6):952–963 | [10.1016/j.neuron.2009.02.023](https://doi.org/10.1016/j.neuron.2009.02.023) | Attentional electrophysiology | Showed interaction of attention and surround effects in V4; cannot uniquely infer the equation form. |
| (Herrmann et al., 2010, Nat Neurosci) | Herrmann, K.; Montaser-Kouhsari, L.; Carrasco, M.; Heeger, D. J. (2010). _When size matters: attention affects performance by contrast or response gain._ | Nat Neurosci 13(12):1554–1559 | [10.1038/nn.2669](https://doi.org/10.1038/nn.2669) | Human psychophysics plus fMRI | Tested predictions of attentional field size and gain form; cannot identify microcircuits from this. |
| (Olsen et al., 2010, Neuron) | Olsen, S. R.; Bhandawat, V.; Wilson, R. I. (2010). _Divisive normalization in olfactory population codes._ | Neuron 66(2):287–299 | [10.1016/j.neuron.2010.04.009](https://doi.org/10.1016/j.neuron.2010.04.009) | Olfactory experiment plus model | Linked Drosophila olfactory projection neuron responses to total input; supported by local circuitry. |
| (Louie et al., 2011, J Neurosci) | Louie, K.; Grattan, L. E.; Glimcher, P. W. (2011). _Reward value-based gain control: divisive normalization in parietal cortex._ | J Neurosci 31(29):10627–10639 | [10.1523/JNEUROSCI.1237-11.2011](https://doi.org/10.1523/JNEUROSCI.1237-11.2011) | Value neurophysiology | Observed normalization-like modulation of parietal value-related activity; did not establish a general decision algorithm. |
| (Ohshiro et al., 2011, Nat Neurosci) | Ohshiro, T.; Angelaki, D. E.; DeAngelis, G. C. (2011). _A normalization model of multisensory integration._ | Nat Neurosci 14(6):775–782 | [10.1038/nn.2815](https://doi.org/10.1038/nn.2815) | Multisensory computational model | Explains several empirical regularities of multisensory integration; evidence emphasizes model predictions. |
| (Rabinowitz et al., 2011, Neuron) | Rabinowitz, N. C.; Willmore, B. D. B.; Schnupp, J. W. H.; King, A. J. (2011). _Contrast gain control in auditory cortex._ | Neuron 70(6):1178–1191 | [10.1016/j.neuron.2011.04.030](https://doi.org/10.1016/j.neuron.2011.04.030) | Auditory cortex experiment | Supports gain regulation by ambient contrast; does not directly demonstrate the same normalization pool as in vision. |
| (Adesnik et al., 2012, Nature) | Adesnik, H.; Bruns, W.; Taniguchi, H.; Huang, Z. J.; Scanziani, M. (2012). _A neural circuit for spatial summation in visual cortex._ | Nature 490(7419):226–231 | [10.1038/nature11526](https://doi.org/10.1038/nature11526) | Optogenetic/circuit experiment | Revealed involvement of mouse V1 SOM interneurons in surround effects; cannot cover all forms of normalization. |
| (Carandini & Heeger, 2012, Nat Rev Neurosci) | Carandini, M.; Heeger, D. J. (2012). _Normalization as a canonical neural computation._ | Nat Rev Neurosci 13(1):51–62 | [10.1038/nrn3136](https://doi.org/10.1038/nrn3136) | Cross-domain review | Synthesized evidence across brain regions and modalities; "canonical computation" is an argument, not a whole-brain law. |
| (Ni et al., 2012, Neuron) | Ni, A. M.; Ray, S.; Maunsell, J. H. R. (2012). _Tuned normalization explains the size of attention modulations._ | Neuron 73(4):803–813 | [10.1016/j.neuron.2012.01.006](https://doi.org/10.1016/j.neuron.2012.01.006) | Attentional electrophysiology plus fitting | Tuned normalization explains differences in MT attentional effects; the model explanation is not unique. |
| (Louie et al., 2013, PNAS) | Louie, K.; Khaw, M. W.; Glimcher, P. W. (2013). _Normalization is a general neural mechanism for context-dependent decision making._ | PNAS 110(15):6139–6144 | [10.1073/pnas.1217854110](https://doi.org/10.1073/pnas.1217854110) | Decision behavior plus computational model | Illustrated a normalization account of contextual decision making; cross-task causal generality remains to be tested. |
| (Coen-Cagli et al., 2015, Nat Neurosci) | Coen-Cagli, R.; Kohn, A.; Schwartz, O. (2015). _Flexible gating of contextual influences in natural vision._ | Nat Neurosci 18(11):1648–1655 | [10.1038/nn.4128](https://doi.org/10.1038/nn.4128) | Natural-image electrophysiology plus model | In natural scenes, surround effects vary with statistical dependencies; simple fixed-pool models are insufficient. |
| (Rubin et al., 2015, Neuron) | Rubin, D. B.; Van Hooser, S. D.; Miller, K. D. (2015). _The stabilized supralinear network: a unifying circuit motif underlying multi-input integration in sensory cortex._ | Neuron 85(2):402–417 | [10.1016/j.neuron.2014.12.026](https://doi.org/10.1016/j.neuron.2014.12.026) | Competing circuit theory | Stabilized supralinear networks can produce similar interactions; a testable mechanistic framework. |
| (Sato et al., 2016, Nat Neurosci) | Sato, T. K.; Haider, B.; Häusser, M.; Carandini, M. (2016). _An excitatory basis for divisive normalization in visual cortex._ | Nat Neurosci 19(4):568–570 | [10.1038/nn.4249](https://doi.org/10.1038/nn.4249) | [[TBF-BS/EN/03_Methods and Models/Causal Interventions/Optogenetics\|Optogenetics]] plus intracellular recording | In this experiment normalization was associated with reduced excitatory input; this cannot deny other inhibitory mechanisms. |
| (Ni & Maunsell, 2017, J Neurophysiol) | Ni, A. M.; Maunsell, J. H. R. (2017). _Spatially tuned normalization explains attention modulation variance within neurons._ | J Neurophysiol 118(3):1903–1913 | [10.1152/jn.00218.2017](https://doi.org/10.1152/jn.00218.2017) | Attentional electrophysiology plus model | Emphasized spatial heterogeneity of the normalization pool; did not provide a unified set of spatial weights. |
| (Park & Huber, 2022, eLife) | Park, J.; Huber, D. E. (2022). _A visual sense of number emerges from divisive normalization in a simple center-surround convolutional network._ | eLife 11:e80990 | [10.7554/eLife.80990](https://doi.org/10.7554/eLife.80990) | Computational model/behavioral correlation | Number sense can emerge from a normalization filtering network; does not prove that dedicated number neurons do not exist. |
| (Croteau et al., 2024, Cereb Cortex) | Croteau, J.; Fornaciai, M.; Huber, D. E.; Park, J. (2024). _The divisive normalization model of visual number sense: model predictions and experimental confirmation._ | Cereb Cortex 34(10):bhae418 | [10.1093/cercor/bhae418](https://doi.org/10.1093/cercor/bhae418) | Psychophysics plus EEG plus model | Verified temporal predictions of a number-sense model for different stimulus attributes; EEG is not direct microcircuit evidence. |
| (Malo et al., 2024, J Nonlinear Sci) | Malo, J.; Esteve-Taboada, J. J.; Bertalmío, M. (2024). _Cortical divisive normalization from Wilson–Cowan neural dynamics._ | J Nonlinear Sci 34:35 | [10.1007/s00332-023-10009-z](https://doi.org/10.1007/s00332-023-10009-z) | Mathematical theory | Derived a correspondence between static normalization and dynamical equilibrium states; depends on the chosen system and assumptions. |

### Manual Review and Publication Safety

- **Evidence verification:** confirm paper by paper the DOI-matched version, experimental species, stimulus conditions, and scope of support; pay particular attention to the boundaries of circuit causal conclusions and behavioral/neural proxies.
- **Matters for deeper work:** one could further systematically review model failure cases across visual cortical areas and under natural images, as well as direct tests of the necessity/sufficiency of specific circuits; this draft does not judge these to have reached field consensus.
